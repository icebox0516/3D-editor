import { expect, test, type Download, type Page } from '@playwright/test';
import type { ParkProject } from '../../src/domain/project';

/**
 * IndexedDB 原子恢复点与显式文件保护（计划 Task 10）：
 * 1. 完整命令 + 400ms 防抖 + 事务完成后刷新 → 恢复对话框 → 恢复得到新修订；
 * 2. rev1 完整写入后触发 rev2，但 400ms 防抖窗口内刷新 → 只能读到 rev1，绝无半份 rev2；
 * 3. 显式下载 `.park.json` 后触发自动保存 → 下载文件内容保持不变；恢复/忽略均不写文件；
 * 4. put 抛错与事务 abort → 上一份恢复点仍可读取，状态栏显示失败。
 */

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
};

type ParkDev = { generationLog(): unknown[] };

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

const storeModulePath = '/src/state/editorStore.ts';

/** IndexedDB 中读到的恢复记录形态（结构化克隆产物）。 */
interface RecoveryRow {
  project: ParkProject;
  revision: number;
  savedAt: number;
  formatVersion: number;
}

interface StateSnapshot {
  project: ParkProject;
  revision: number;
  undoCount: number;
  generation: Record<string, { status: string; message?: string }>;
}

async function readProjectState(page: Page): Promise<StateSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      project: state.project,
      revision: state.revision,
      undoCount: state.undoStack.length,
      generation: state.generation,
    };
  }, storeModulePath);
}

/** 直接读 `park-editor-recovery` 的 `records` store（测试自身的取证通道）。 */
async function readRecoveryRecords(page: Page): Promise<RecoveryRow[]> {
  return page.evaluate(() => new Promise<RecoveryRow[]>((resolve, reject) => {
    const open = indexedDB.open('park-editor-recovery');
    open.onerror = () => reject(new Error(open.error?.message ?? '打开恢复数据库失败'));
    open.onsuccess = () => {
      const db = open.result;
      if (!db.objectStoreNames.contains('records')) {
        resolve([]);
        db.close();
        return;
      }
      const tx = db.transaction('records', 'readonly');
      const request = tx.objectStore('records').getAll();
      request.onsuccess = () => {
        resolve(request.result as RecoveryRow[]);
        db.close();
      };
      request.onerror = () => reject(new Error(request.error?.message ?? '读取恢复点失败'));
    };
  }));
}

/** 等指定名字的恢复点真正落盘（取代刷新前的固定时长等待）：主线程被按需出帧占住时，400ms 防抖要 4–10 s 后才落盘。 */
async function waitForRecoveryRecord(page: Page, name: string): Promise<void> {
  await expect.poll(
    async () => (await readRecoveryRecords(page)).some((row) => row.project.name === name),
    { timeout: 60_000, message: `自动保存记录应已落盘为「${name}」` },
  ).toBe(true);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!((window as TestWindow).__parkDev)),
    { timeout: 60_000 },
  ).toBe(true);
}

/** 等待生成链稳定：单次 evaluate 原子读「无 pending + 日志长度」，连续两轮采样长度不变（Task 13 消除两读竞态）。 */
async function waitForSettled(page: Page, timeout = 60_000): Promise<void> {
  const readSnapshot = () => page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const generation = useEditorStore.getState().generation;
    const pending = Object.values(generation).some((entry) => entry.status === 'pending');
    return { pending, logLength: (window as TestWindow).__parkDev!.generationLog().length };
  }, storeModulePath);
  await expect.poll(async () => {
    const snapshot = await readSnapshot();
    return snapshot.pending || snapshot.logLength === 0 ? -1 : snapshot.logLength;
  }, { timeout }).toBeGreaterThan(0);
  let previous = -1;
  await expect.poll(async () => {
    const { logLength } = await readSnapshot();
    const stable = logLength === previous;
    previous = logLength;
    return stable ? logLength : -1;
  }, { timeout }).toBeGreaterThan(0);
}

async function groundToScreen(page: Page, x: number, y: number) {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
}

async function drawRegionByClicks(page: Page, points: ReadonlyArray<[number, number]>) {
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  for (const point of points.slice(0, -1)) {
    const screen = await groundToScreen(page, point[0], point[1]);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = points[points.length - 1]!;
  const screen = await groundToScreen(page, last[0], last[1]);
  await page.mouse.dblclick(screen.clientX, screen.clientY);
}

/** 400ms 防抖 + IndexedDB 事务 + 余量。 */
const DEBOUNCE_SETTLE_MS = 1_000;

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

async function readyForInteraction(page: Page): Promise<void> {
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
}

test('debounced recovery point survives reload and restores as a new revision', async ({ page }) => {
  test.setTimeout(300_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await readyForInteraction(page);

  // 完整命令链：画一个花坛区域 + 改名（内容与名称都要能被恢复）。
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
  // 单一上下文（Task 1）：改名走空闲全局属性面——先点空白地面清空选择。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const emptyGround = await groundToScreen(page, 30, 30);
  await page.mouse.click(emptyGround.clientX, emptyGround.clientY);
  await page.getByRole('textbox', { name: '项目名称' }).fill('恢复园区');
  const before = await readProjectState(page);
  const recoveredId = before.project.id;
  expect(before.project.regions).toHaveLength(1);
  await waitForSettled(page);

  // 等待 400ms 防抖与写事务完成后再刷新。
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  const persisted = await readRecoveryRecords(page);
  expect(persisted).toHaveLength(1);
  expect(persisted[0]!.project.name).toBe('恢复园区');

  await page.reload();
  await readyForInteraction(page);

  // 刷新后是全新默认项目（新 ID），仍必须发现上一份恢复点并弹对话框。
  const fresh = await readProjectState(page);
  expect(fresh.project.id).not.toBe(recoveredId);
  const dialog = page.getByTestId('recovery-dialog');
  await expect(dialog).toBeVisible({ timeout: 10_000 });
  await expect(page.getByTestId('recovery-project-name')).toHaveText('恢复园区');
  await expect(page.getByTestId('recovery-saved-at')).not.toBeEmpty();

  // 对话框按钮支持键盘焦点：初始焦点在「恢复」，Esc 不代替用户选择。
  const restoreButton = page.getByTestId('recovery-restore');
  const ignoreButton = page.getByTestId('recovery-ignore');
  await expect(restoreButton).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(ignoreButton).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(restoreButton).toBeFocused();

  // Enter 触发聚焦的「恢复」。
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();

  const restored = await readProjectState(page);
  expect(restored.project.id).toBe(recoveredId);
  expect(restored.project.name).toBe('恢复园区');
  expect(restored.project.regions).toEqual(before.project.regions);
  expect(restored.undoCount).toBe(0);

  // 恢复不是只读还原：生成链全量重算 + 继续编辑得到新修订。
  // （全量重门修复：settled 后重读再断言——restored 是恢复对话框关闭瞬间的快照，
  //  其 generation 可能仍是 pending（重算在途），断言陈旧快照属两读竞态〔仓内
  //  Task 13 同型修复先例〕； waitForSettled 已证链路随后收口 ready。）
  await waitForSettled(page);
  const settled = await readProjectState(page);
  for (const entry of Object.values(settled.generation)) expect(entry.status).toBe('ready');
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '网格', exact: true }).click();
  const afterEdit = await readProjectState(page);
  expect(afterEdit.revision).toBe(1);
  expect(afterEdit.project.grid.visible).toBe(!before.project.grid.visible);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('reload inside the debounce window keeps only the fully written rev1', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await readyForInteraction(page);

  // rev1：完整写入（防抖 + 事务完成后取证）。
  await page.getByRole('textbox', { name: '项目名称' }).fill('第一步');
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  const rev1 = await readRecoveryRecords(page);
  expect(rev1).toHaveLength(1);
  expect(rev1[0]!.revision).toBeGreaterThanOrEqual(1);
  expect(rev1[0]!.project.name).toBe('第一步');

  // rev2：触发后在 400ms 防抖窗口内立刻刷新，rev2 不得落盘。
  await page.getByRole('textbox', { name: '项目名称' }).fill('第二步');
  await page.reload();
  await readyForInteraction(page);

  const records = await readRecoveryRecords(page);
  expect(records).toHaveLength(1);
  expect(records[0]!.revision).toBe(rev1[0]!.revision);
  expect(records[0]!.project.name).toBe('第一步');
  expect(records[0]!.formatVersion).toBe(1);

  // 启动对话框读到的也必须是 rev1，而不是半份 rev2。
  await expect(page.getByTestId('recovery-dialog')).toBeVisible({ timeout: 10_000 });
  await expect(page.getByTestId('recovery-project-name')).toHaveText('第一步');

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('explicit download stays untouched by autosave; restore and ignore write no files', async ({ page }) => {
  test.setTimeout(300_000);
  const browser = monitorBrowser(page);
  const downloads: Download[] = [];
  page.on('download', (entry) => downloads.push(entry));
  await page.goto('/');
  await readyForInteraction(page);

  // 显式保存：下载文件内容 = 此刻的设计源。
  await page.getByRole('textbox', { name: '项目名称' }).fill('显式保护园区');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '保存项目', exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('显式保护园区.park.json');
  const savedPath = await download.path();
  const explicitBefore = await (await import('node:fs/promises')).readFile(savedPath!, 'utf8');
  const explicitProject: ParkProject = JSON.parse(explicitBefore);
  expect(explicitProject.name).toBe('显式保护园区');

  // 之后触发自动保存（防抖落盘），已下载文件必须保持不变。
  await page.getByRole('textbox', { name: '项目名称' }).fill('自动保存改动');
  await waitForRecoveryRecord(page, '自动保存改动');
  const explicitAfter = await (await import('node:fs/promises')).readFile(savedPath!, 'utf8');
  expect(explicitAfter).toBe(explicitBefore);

  // 「恢复」：回到自动保存内容，不产生任何新下载；恢复点被消费删除。
  await page.reload();
  await readyForInteraction(page);
  await expect(page.getByTestId('recovery-dialog')).toBeVisible({ timeout: 10_000 });
  await page.getByTestId('recovery-restore').click();
  await expect(page.getByTestId('recovery-dialog')).toBeHidden();
  const restored = await readProjectState(page);
  expect(restored.project.name).toBe('自动保存改动');
  expect(downloads).toHaveLength(1);
  expect(await readRecoveryRecords(page)).toHaveLength(0);

  // 「忽略」：只删除该记录，同样不写文件。
  await page.getByRole('textbox', { name: '项目名称' }).fill('恢复后再改');
  await waitForRecoveryRecord(page, '恢复后再改');
  await page.reload();
  await readyForInteraction(page);
  await expect(page.getByTestId('recovery-dialog')).toBeVisible({ timeout: 10_000 });
  await expect(page.getByTestId('recovery-project-name')).toHaveText('恢复后再改');
  await page.getByTestId('recovery-ignore').click();
  await expect(page.getByTestId('recovery-dialog')).toBeHidden();
  expect(await readRecoveryRecords(page)).toHaveLength(0);
  expect(downloads).toHaveLength(1);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('replacing the project consumes the replaced project recovery point (multi-project isolation)', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  page.on('dialog', (dialog) => dialog.accept());
  await page.goto('/');
  await readyForInteraction(page);

  // 项目 A（旧园区）编辑落盘恢复点。
  await page.getByRole('textbox', { name: '项目名称' }).fill('旧园区');
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  const recordsA = await readRecoveryRecords(page);
  expect(recordsA).toHaveLength(1);
  expect(recordsA[0]!.project.name).toBe('旧园区');
  const replacedId = recordsA[0]!.project.id;

  // 新建项目替换之：A 的库内恢复点必须被消费（按项目 ID 删除）。
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '新建', exact: true }).click();
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  expect(await readRecoveryRecords(page), '新建项目不得残留被替换项目的恢复点').toHaveLength(0);

  // 防抖窗口内替换：pending 不得迟到落盘复活被替换项目。
  await page.getByRole('textbox', { name: '项目名称' }).fill('防抖中园区');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '新建', exact: true }).click();
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  expect(await readRecoveryRecords(page), 'pending 恢复点随项目替换一并取消').toHaveLength(0);

  // 新项目自己的恢复点照常工作（按项目 ID 隔离——记录键为新项目 ID）。
  await page.getByRole('textbox', { name: '项目名称' }).fill('新园区');
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  const recordsNew = await readRecoveryRecords(page);
  expect(recordsNew).toHaveLength(1);
  expect(recordsNew[0]!.project.name).toBe('新园区');
  expect(recordsNew[0]!.project.id).not.toBe(replacedId);

  // 刷新：启动只发现当前编辑过项目的恢复点，不提示被替换项目。
  await page.reload();
  await readyForInteraction(page);
  const dialog = page.getByTestId('recovery-dialog');
  await expect(dialog).toBeVisible({ timeout: 10_000 });
  await expect(page.getByTestId('recovery-project-name')).toHaveText('新园区');

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('put failure and transaction abort keep the previous record and surface an error', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await readyForInteraction(page);

  // rev1 正常落盘。
  await page.getByRole('textbox', { name: '项目名称' }).fill('基线修订');
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  const baseline = await readRecoveryRecords(page);
  expect(baseline).toHaveLength(1);

  // 注入 1：put 同步抛错。
  await page.evaluate(() => {
    const original = IDBObjectStore.prototype.put;
    (window as unknown as { __originalPut: typeof IDBObjectStore.prototype.put }).__originalPut = original;
    IDBObjectStore.prototype.put = function throws() {
      throw new Error('模拟 put 失败');
    };
  });
  await page.getByRole('textbox', { name: '项目名称' }).fill('写入失败一');
  await expect(page.getByTestId('file-status')).toContainText('自动保存失败', { timeout: 10_000 });
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  const afterPutThrow = await readRecoveryRecords(page);
  expect(afterPutThrow).toHaveLength(1);
  expect(afterPutThrow[0]!.project.name).toBe('基线修订');
  expect(afterPutThrow[0]!.revision).toBe(baseline[0]!.revision);

  // 注入 2：put 成功后事务被 abort。
  await page.evaluate(() => {
    const win = window as unknown as { __originalPut: typeof IDBObjectStore.prototype.put };
    const original = win.__originalPut;
    IDBObjectStore.prototype.put = function abortAfterPut(
      this: IDBObjectStore,
      value: unknown,
      key?: IDBValidKey,
    ) {
      const request = original.call(this, value as never, key);
      request.addEventListener('success', () => {
        try {
          this.transaction.abort();
        } catch {
          // 事务已非 active 时忽略——测试注入只需覆盖正常路径。
        }
      });
      return request;
    };
  });
  await page.getByRole('textbox', { name: '项目名称' }).fill('写入失败二');
  await expect(page.getByTestId('file-status')).toContainText('自动保存失败', { timeout: 10_000 });
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  const afterAbort = await readRecoveryRecords(page);
  expect(afterAbort).toHaveLength(1);
  expect(afterAbort[0]!.project.name).toBe('基线修订');
  expect(afterAbort[0]!.revision).toBe(baseline[0]!.revision);

  // 解除注入后下一次防抖写入自愈，恢复点前进到最新修订。
  await page.evaluate(() => {
    const win = window as unknown as { __originalPut: typeof IDBObjectStore.prototype.put };
    IDBObjectStore.prototype.put = win.__originalPut;
  });
  await page.getByRole('textbox', { name: '项目名称' }).fill('自愈修订');
  await page.waitForTimeout(DEBOUNCE_SETTLE_MS);
  const healed = await readRecoveryRecords(page);
  expect(healed).toHaveLength(1);
  expect(healed[0]!.project.name).toBe('自愈修订');
  expect(healed[0]!.revision).toBeGreaterThan(baseline[0]!.revision);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
