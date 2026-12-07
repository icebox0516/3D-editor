import { expect, test, type Download, type FileChooser, type Page } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { CameraPose, ParkProject } from '../../src/domain/project';

type GenerationLogEntry = {
  taskId: string;
  owner: { kind: string; id: string };
  sourceRevision: number;
  status: 'ready' | 'failed' | 'ignored';
  elapsedMs: number;
  feedbackMs: number;
  message?: string;
};

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  getCameraPose(): CameraPose;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
};

type ParkDev = { generationLog(): GenerationLogEntry[] };

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

const storeModulePath = '/src/state/editorStore.ts';
const runtimeModulePath = '/src/runtime/editorRuntime.ts';
const fixturePath = fileURLToPath(new URL('../fixtures/reference.png', import.meta.url));

interface StateSnapshot {
  project: ParkProject;
  undoCount: number;
  generation: Record<string, { status: string; message?: string }>;
}

async function readProjectState(page: Page): Promise<StateSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      project: state.project,
      undoCount: state.undoStack.length,
      generation: state.generation,
    };
  }, storeModulePath);
}

async function groundToScreen(page: Page, x: number, y: number) {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!((window as TestWindow).__parkDev)),
    { timeout: 60_000 },
  ).toBe(true);
}

async function generationLog(page: Page): Promise<GenerationLogEntry[]> {
  return page.evaluate(() => (window as TestWindow).__parkDev!.generationLog());
}

/** 等待生成链稳定：单次 evaluate 原子读「无 pending + 日志长度」，连续两轮采样长度不变（Task 13 消除两读竞态）。 */
async function waitForSettled(page: Page, timeout = 60_000): Promise<GenerationLogEntry[]> {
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
  return generationLog(page);
}

async function drawRegionByClicks(page: Page, points: ReadonlyArray<[number, number]>) {
  for (const point of points.slice(0, -1)) {
    const screen = await groundToScreen(page, point[0], point[1]);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = points[points.length - 1]!;
  const screen = await groundToScreen(page, last[0], last[1]);
  await page.mouse.dblclick(screen.clientX, screen.clientY);
}

async function drawPathByEnter(page: Page, points: ReadonlyArray<[number, number]>) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  for (const [x, y] of points) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
}

async function importReference(page: Page, files: Parameters<FileChooser['setFiles']>[0]) {
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '导入参考底图' }).click();
  const picker = await chooser;
  await picker.setFiles(files);
}

/** 文件菜单 → 打开项目 → 选择给定文件。 */
async function openProject(page: Page, files: Parameters<FileChooser['setFiles']>[0]) {
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '打开项目' }).click();
  const picker = await chooser;
  await picker.setFiles(files);
}

/** Task 10：编辑过（revision>0）的页面刷新后会弹恢复对话框（全屏模态）——「忽略」后再继续原断言。 */
async function dismissRecoveryDialogIfPresent(page: Page): Promise<void> {
  const dialog = page.getByTestId('recovery-dialog');
  try {
    await dialog.waitFor({ state: 'visible', timeout: 3_000 });
  } catch {
    return;
  }
  await page.getByTestId('recovery-ignore').click();
  await dialog.waitFor({ state: 'hidden', timeout: 5_000 });
}

/** 建立完整薄链路内容：花坛 + 十字路口 + 香樟 + 参考底图（计划 Task 9 Step 4）。 */
async function buildFullScene(page: Page): Promise<void> {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  // 单一上下文（Task 1）：改名走空闲全局属性面——建场景前先命名。
  await page.getByRole('textbox', { name: '项目名称' }).fill('验收园区');

  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');

  await drawPathByEnter(page, [[-10, 0], [0, 0], [10, 0]]);
  await drawPathByEnter(page, [[0, -10], [0, 10]]);

  // 底部资产库默认展开停靠（Task 1）：直接选择香樟。
  await page.getByTestId('asset-drawer').getByRole('button', { name: '香樟', exact: true }).click();
  const spot = await groundToScreen(page, -12, -8);
  await page.mouse.click(spot.clientX, spot.clientY);

  await importReference(page, fixturePath);
  await expect.poll(async () => (await readProjectState(page)).project.referenceImage?.name)
    .toBe('reference.png');

  await waitForSettled(page);
}

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

test('save a full scene, reload, reopen the file and continue editing it', async ({ page }) => {
  test.setTimeout(300_000);
  const browser = monitorBrowser(page);
  await buildFullScene(page);

  // 放置香樟后选中资产，按 F 聚焦——相机变化不经手势命令，
  // 只能靠显式保存前的 captureInitialCamera 固化进设计源。
  await page.keyboard.press('f');
  const before = await readProjectState(page);

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '保存项目', exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('验收园区.park.json');
  await expect(page.getByTestId('file-status')).toContainText('已保存 验收园区.park.json');

  const savedPath = await download.path();
  const saved: ParkProject = JSON.parse(await readFile(savedPath!, 'utf8'));
  expect(saved.regions).toEqual(before.project.regions);
  expect(saved.paths).toEqual(before.project.paths);
  expect(saved.assets).toEqual(before.project.assets);
  expect(saved.referenceImage?.dataUrl).toBe(before.project.referenceImage?.dataUrl);
  expect(saved.layers).toEqual(before.project.layers);
  // F 聚焦后的相机位姿被 captureInitialCamera 固化（保存前 store 里的 camera 仍是旧值）。
  expect(saved.camera).not.toEqual(before.project.camera);

  // 刷新后是全新的空项目（新默认 ID），再上传刚下载的文件。
  await page.reload();
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  // 本用例关注显式文件链路：自动保存的恢复点选「忽略」。
  await dismissRecoveryDialogIfPresent(page);
  const fresh = await readProjectState(page);
  expect(fresh.project.regions).toHaveLength(0);
  expect(fresh.project.id).not.toBe(saved.id);

  await openProject(page, savedPath!);
  await expect(page.getByTestId('file-status')).toContainText('已打开项目 验收园区');
  await waitForSettled(page);

  const reopened = await readProjectState(page);
  expect(reopened.project.id).toBe(saved.id);
  expect(reopened.project.name).toBe('验收园区');
  // 数量、seed、变换、底图 Data URL、图层逐位一致。
  expect(reopened.project.regions).toEqual(saved.regions);
  expect(reopened.project.paths).toEqual(saved.paths);
  expect(reopened.project.assets).toEqual(saved.assets);
  expect(reopened.project.referenceImage?.dataUrl).toBe(saved.referenceImage?.dataUrl);
  expect(reopened.project.layers).toEqual(saved.layers);
  // 打开后相机回到保存时固化的位姿，并已应用到视口。
  expect(reopened.project.camera).toEqual(saved.camera);
  const pose = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__?.getCameraPose());
  expect(pose).not.toBeNull();
  for (const axis of [0, 1, 2] as const) {
    expect(pose!.position[axis]).toBeCloseTo(saved.camera.position[axis], 3);
    expect(pose!.target[axis]).toBeCloseTo(saved.camera.target[axis], 3);
  }
  // 所有生成 owner 均按当前生成器重算完成。
  const generation = Object.values(reopened.generation);
  expect(generation.length).toBeGreaterThanOrEqual(3);
  for (const entry of generation) expect(entry.status).toBe('ready');
  // 打开是项目替换：撤销栈为空。
  expect(reopened.undoCount).toBe(0);

  // 继续编辑：拖动花坛顶点后再次保存，证明打开的不是只读还原。
  // 打开后相机回到保存时 F 聚焦香樟的位姿，先聚焦花坛包围盒再拖动。
  await page.evaluate(() => {
    (window as TestWindow).__PARK_EDITOR_DEV__!.focusBounds([-8, 0, -6], [8, 2, 6]);
  });
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const center = await groundToScreen(page, 0, 0);
  await page.mouse.click(center.clientX, center.clientY);
  const start = await groundToScreen(page, 6, 4);
  const end = await groundToScreen(page, 9, 6);
  await page.mouse.move(start.clientX, start.clientY);
  await page.mouse.down();
  await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
  await page.mouse.up();
  const edited = await readProjectState(page);
  expect(edited.project.regions[0]!.outline[2]!.x).toBeCloseTo(9, 1);

  const secondDownloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '保存项目', exact: true }).click();
  const secondDownload = await secondDownloadPromise;
  expect(secondDownload.suggestedFilename()).toBe('验收园区.park.json');
  const secondSaved: ParkProject = JSON.parse(await readFile((await secondDownload.path())!, 'utf8'));
  expect(secondSaved.regions[0]!.outline[2]!.x).toBeCloseTo(9, 1);
  expect(secondSaved.regions[0]!.outline).not.toEqual(saved.regions[0]!.outline);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('save and save-as produce two downloads with sanitized suggested names; cancel writes nothing', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await page.getByRole('textbox', { name: '项目名称' }).fill('园区A');

  // 保存项目：直接使用当前安全项目名。
  const first = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '保存项目', exact: true }).click();
  expect((await first).suggestedFilename()).toBe('园区A.park.json');

  // 另存为：新名称只影响本次下载文件名，路径分隔符被清理。
  // window.prompt 阻塞页面主线程：click 不能先行 await（会与 dialog.accept 死锁）。
  const prompt = page.waitForEvent('dialog');
  const second = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  const clickAs = page.getByRole('button', { name: '另存为', exact: true }).click();
  const dialog = await prompt;
  expect(dialog.type()).toBe('prompt');
  expect(dialog.defaultValue()).toBe('园区A');
  await dialog.accept('园区B/存档');
  await clickAs;
  expect((await second).suggestedFilename()).toBe('园区B存档.park.json');

  // 另存为不修改项目名。
  expect((await readProjectState(page)).project.name).toBe('园区A');

  // 取消另存为：不写文件、不改项目。
  const downloads: Download[] = [];
  page.on('download', (entry) => downloads.push(entry));
  const cancelled = page.waitForEvent('dialog');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  const clickCancel = page.getByRole('button', { name: '另存为', exact: true }).click();
  await (await cancelled).dismiss();
  await clickCancel;
  await page.waitForTimeout(500);
  expect(downloads).toHaveLength(0);
  expect((await readProjectState(page)).project.name).toBe('园区A');

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('Ctrl+S saves from a focused name input without browser dialogs and without concurrent downloads', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  // 注入受控的保存前挂点（Task 10 flush 的同一挂点），把保存动作拦在“进行中”。
  await page.evaluate(async (path) => {
    const mod = await import(/* @vite-ignore */ path) as typeof import('../../src/runtime/editorRuntime');
    let release!: () => void;
    const gate = new Promise<void>((resolve) => { release = resolve; });
    mod.setBeforeProjectSave(() => gate);
    (window as unknown as { __releaseProjectSave: () => void }).__releaseProjectSave = release;
  }, runtimeModulePath);

  const dialogs: string[] = [];
  page.on('dialog', (dialog) => dialogs.push(dialog.type()));
  const downloads: Download[] = [];
  page.on('download', (entry) => downloads.push(entry));

  // 项目名称输入框聚焦时按 Ctrl+S：仍执行项目保存，不弹浏览器对话框。
  await page.getByRole('textbox', { name: '项目名称' }).fill('快捷键园区');
  await page.keyboard.press('Control+s');
  // 保存进行中重复按键：不得并发下载。
  await page.keyboard.press('Control+s');
  await page.keyboard.press('Control+s');
  // 释放 gate：挂起的那次保存完成下载，被挡的两次不产生文件。
  await page.evaluate(() => {
    (window as unknown as { __releaseProjectSave: () => void }).__releaseProjectSave();
  });
  await page.waitForTimeout(500);

  expect(downloads).toHaveLength(1);
  expect(downloads[0]!.suggestedFilename()).toBe('快捷键园区.park.json');
  await expect(page.getByTestId('file-status')).toContainText('已保存 快捷键园区.park.json');
  expect(dialogs).toEqual([]);
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('a corrupt project file is rejected with a visible error and keeps the current project id', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  const before = await readProjectState(page);

  await openProject(page, { name: 'broken.park.json', mimeType: 'application/json', buffer: Buffer.from('{') });
  await expect(page.getByTestId('file-status')).toContainText('打开失败：项目文件不是有效 JSON');

  const after = await readProjectState(page);
  expect(after.project.id).toBe(before.project.id);
  expect(after.project).toEqual(before.project);
  expect(after.undoCount).toBe(before.undoCount);

  // 未知格式版本同样被拒绝。
  const versioned = JSON.stringify({ ...before.project, version: 99 });
  await openProject(page, { name: 'v99.park.json', mimeType: 'application/json', buffer: Buffer.from(versioned) });
  await expect(page.getByTestId('file-status')).toContainText('打开失败：不支持的项目格式版本');
  expect((await readProjectState(page)).project.id).toBe(before.project.id);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
