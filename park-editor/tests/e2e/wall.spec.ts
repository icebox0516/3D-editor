import { expect, test, type Page } from '@playwright/test';

/**
 * 计划 Task 7 Step 3 定向 e2e：围墙（实体围墙＋铁艺围栏）。
 * - 绘制携带类别＋预设（draw-path 选围墙/预设，完成落 wall 类别 ParkPath 与
 *   配方默认参数）；wall 独立 owner `path-network:wall:<id>` 就绪；
 * - 属性面（高度/厚度/柱距）可调且撤销/重做覆盖；预设切换原位重算
 *   （铁艺出现柱距字段、几何 bounds 随配方变化）；
 * - 围墙不参与路网：加墙前后道路 owner 几何指纹恒等、缓存多 owner 并存；
 * - 截图归档（直线/端头近景/L 形铁艺/转角近景）供人工判读：分段连续、端头
 *   封边、转角连接自然。
 */

type GenerationLogEntry = {
  taskId: string;
  owner: { kind: string; id: string };
  sourceRevision: number;
  status: 'ready' | 'failed' | 'ignored';
  elapsedMs: number;
  feedbackMs: number;
  message?: string;
};

type SceneSnapshot = {
  groupUuid: string;
  children: Array<{
    uuid: string;
    type: string;
    geometryUuid: string;
    bounds: [number, number, number, number, number, number] | null;
    instanceMatrix: number[];
    supportSurface: boolean;
  }>;
};

type ParkDev = {
  generationLog(): GenerationLogEntry[];
  ownerSnapshot(ownerKey: string): SceneSnapshot | null;
  cacheKeys(): string[];
};

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
  waitForFrame(): Promise<number>;
};

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

type StoreSnapshot = {
  paths: Array<{
    id: string;
    category: string;
    preset: string;
    width: number;
    height?: number;
    postSpacing?: number;
    points: Array<{ x: number; y: number }>;
  }>;
  drawingPathCategory: string;
  drawingPathPreset: string;
  generation: Record<string, { status: string; message?: string; elapsedMs?: number }>;
  selection: { kind: string; id: string } | null;
};

const storeModulePath = '/src/state/editorStore.ts';
const roadNetworkModulePath = '/src/generation/roadNetwork.ts';

/** 当前项目道路连通分量 owner 键（Task 9：成员道路 ID 排序确定性推导，多例化）。 */
async function roadOwnerKeys(page: Page): Promise<string[]> {
  return page.evaluate(async ({ networkPath, storePath }) => {
    const { partitionRoadNetworks, roadNetworkOwnerId } = await import(/* @vite-ignore */ networkPath) as typeof import('../../src/generation/roadNetwork');
    const { useEditorStore } = await import(/* @vite-ignore */ storePath) as typeof import('../../src/state/editorStore');
    return partitionRoadNetworks(useEditorStore.getState().project.paths)
      .map((component) => `path-network:${roadNetworkOwnerId(component.map((path) => path.id))}`);
  }, { networkPath: roadNetworkModulePath, storePath: storeModulePath });
}

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      paths: state.project.paths.map((entry) => ({
        id: entry.id, category: entry.category, preset: entry.preset,
        width: entry.params.width, height: entry.params.height,
        postSpacing: entry.params.postSpacing, points: entry.points,
      })),
      drawingPathCategory: state.drawingPathCategory,
      drawingPathPreset: state.drawingPathPreset,
      generation: state.generation,
      selection: state.selection,
    };
  }, storeModulePath);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!((window as TestWindow).__parkDev)).catch(() => false),
    { timeout: 60_000 },
  ).toBe(true);
}

async function generationLog(page: Page): Promise<GenerationLogEntry[]> {
  return page.evaluate(() => (window as TestWindow).__parkDev!.generationLog());
}

async function ownerSnapshot(page: Page, ownerKey: string): Promise<SceneSnapshot | null> {
  return page.evaluate((key) => (window as TestWindow).__parkDev!.ownerSnapshot(key), ownerKey);
}

async function groundToScreen(page: Page, x: number, y: number) {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `设计点 (${x}, ${y}) 必须投影进取景口`).not.toBeNull();
  return screen!;
}

/** 等待生成链稳定：无 pending 且日志长度连续两轮不变。 */
async function waitForSettled(page: Page, timeout = 30_000): Promise<GenerationLogEntry[]> {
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

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

function contentFingerprint(snapshot: SceneSnapshot): Array<{
  type: string;
  bounds: [number, number, number, number, number, number] | null;
  supportSurface: boolean;
}> {
  return snapshot.children.map((child) => ({
    type: child.type,
    bounds: child.bounds,
    supportSurface: child.supportSurface,
  }));
}

async function waitForRenderedFrame(page: Page): Promise<void> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
}

/**
 * 绘制一条围墙并携带指定预设（计划 Task 7 绘制中可选类别＋预设）：
 * 激活绘制 → 落首点（草稿在场，类别/预设下拉出现）→ 选类别围墙＋预设 →
 * 落其余点 → Enter 完成（category/preset＋配方默认参数写入 ParkPath）。
 */
async function drawWallWithPreset(
  page: Page, preset: string, points: ReadonlyArray<[number, number]>,
) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  const [firstX, firstY] = points[0]!;
  const firstScreen = await groundToScreen(page, firstX, firstY);
  await page.mouse.click(firstScreen.clientX, firstScreen.clientY);
  await page.getByRole('combobox', { name: '绘制路径类别' }).selectOption('wall');
  await page.getByRole('combobox', { name: '绘制围墙预设' }).selectOption(preset);
  for (const [x, y] of points.slice(1)) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
}

async function selectPathAt(page: Page, x: number, y: number) {
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const screen = await groundToScreen(page, x, y);
  await page.mouse.click(screen.clientX, screen.clientY);
}

async function focusAndShoot(
  page: Page, min: [number, number, number], max: [number, number, number], path: string,
) {
  await page.evaluate(({ min: lo, max: hi }) => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds(lo, hi);
  }, { min, max });
  await waitForRenderedFrame(page);
  await page.screenshot({ path, animations: 'disabled' });
}

test('solid wall draws with recipe defaults; height param, preset switch and undo/redo recompute in place', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  // 默认绘制类别＝道路；切围墙后默认预设＝实体围墙。
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  await groundToScreen(page, -10, 0).then(async (screen) => page.mouse.click(screen.clientX, screen.clientY));
  await expect(page.getByRole('combobox', { name: '绘制路径类别' })).toHaveValue('road');
  await page.getByRole('combobox', { name: '绘制路径类别' }).selectOption('wall');
  await expect(page.getByRole('combobox', { name: '绘制围墙预设' })).toHaveValue('solid-wall');
  await groundToScreen(page, 10, 0).then(async (screen) => page.mouse.click(screen.clientX, screen.clientY));
  await page.keyboard.press('Enter');

  let settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  let store = await readStore(page);
  expect(store.paths).toHaveLength(1);
  expect(store.paths[0]!.category).toBe('wall');
  expect(store.paths[0]!.preset).toBe('solid-wall');
  expect(store.paths[0]!.width).toBeCloseTo(0.24, 5);
  expect(store.paths[0]!.height).toBeCloseTo(2.2, 5);
  expect(store.paths[0]!.postSpacing).toBeUndefined();
  const wallOwner = `path-network:wall:${store.paths[0]!.id}`;
  expect(store.generation[wallOwner]?.status).toBe('ready');

  // 独立 owner：单构造 artifact，落地且墙高 2.2。
  let snapshot = await ownerSnapshot(page, wallOwner);
  expect(snapshot).not.toBeNull();
  expect(snapshot!.children).toHaveLength(1);
  expect(snapshot!.children[0]!.bounds![1]).toBeCloseTo(0, 3);
  expect(snapshot!.children[0]!.bounds![4]).toBeCloseTo(2.2, 2);
  expect(await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys())).toEqual([wallOwner]);
  await focusAndShoot(page, [-13, 0, -1.5], [13, 3.2, 1.5], 'docs/acceptance/stage2/task-7-wall-straight.png');
  await focusAndShoot(page, [-11.5, 0, -1.5], [-5.5, 3.2, 1.5], 'docs/acceptance/stage2/task-7-wall-end-closeup.png');

  // 点选中性折线 → 围墙属性面：预设下拉、高度/厚度在位；实体围墙无柱距字段。
  await selectPathAt(page, 5, 0);
  const presetSelect = page.getByRole('combobox', { name: '围墙预设' });
  await expect(presetSelect).toHaveValue('solid-wall');
  const heightField = page.getByRole('spinbutton', { name: '围墙高度' });
  await expect(heightField).toHaveValue('2.2');
  await expect(page.getByRole('spinbutton', { name: '围墙厚度' })).toHaveValue('0.24');
  await expect(page.getByRole('spinbutton', { name: '围墙柱距' })).toHaveCount(0);

  // 高度可调：1.2 → 原位重算（bounds 顶＝1.2）；撤销恢复 2.2。
  await heightField.fill('1.2');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.height).toBeCloseTo(1.2, 5);
  snapshot = await ownerSnapshot(page, wallOwner);
  expect(snapshot!.children[0]!.bounds![4]).toBeCloseTo(1.2, 2);

  await heightField.blur();
  await page.keyboard.press('Control+z');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.height).toBeCloseTo(2.2, 5);
  snapshot = await ownerSnapshot(page, wallOwner);
  expect(snapshot!.children[0]!.bounds![4]).toBeCloseTo(2.2, 2);

  // 预设切换＝单命令同改配方默认：铁艺（厚度 0.09/高 1.6/柱距 2.5，柱头 1.65）。
  await presetSelect.selectOption('iron-fence');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.preset).toBe('iron-fence');
  expect(store.paths[0]!.width).toBeCloseTo(0.09, 5);
  expect(store.paths[0]!.height).toBeCloseTo(1.6, 5);
  expect(store.paths[0]!.postSpacing).toBeCloseTo(2.5, 5);
  snapshot = await ownerSnapshot(page, wallOwner);
  expect(snapshot!.children).toHaveLength(1);
  expect(snapshot!.children[0]!.bounds![4]).toBeCloseTo(1.65, 2);
  expect(snapshot!.children[0]!.bounds![5] - snapshot!.children[0]!.bounds![2]).toBeCloseTo(0.09, 2);
  await expect(page.getByRole('spinbutton', { name: '围墙柱距' })).toHaveValue('2.5');
  await focusAndShoot(page, [-6, 0, -1.5], [6, 2.2, 1.5], 'docs/acceptance/stage2/task-7-iron-fence.png');

  // 撤销一次＝回实体围墙全套配方（预设＋厚度/高度，postSpacing 键移除）。
  await presetSelect.blur();
  await page.keyboard.press('Control+z');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.preset).toBe('solid-wall');
  expect(store.paths[0]!.height).toBeCloseTo(2.2, 5);
  expect(store.paths[0]!.width).toBeCloseTo(0.24, 5);
  expect(store.paths[0]!.postSpacing).toBeUndefined();
  snapshot = await ownerSnapshot(page, wallOwner);
  expect(snapshot!.children[0]!.bounds![4]).toBeCloseTo(2.2, 2);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('L-shaped iron fence follows polyline; walls never join the road network', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  // 先建道路（默认类别/预设）：路网 owner 基线指纹。
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  for (const [x, y] of [[-14, 6], [14, 6]] as const) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
  let settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  let store = await readStore(page);
  expect(store.paths[0]!.category).toBe('road');
  const [ROAD_OWNER] = await roadOwnerKeys(page);
  const roadFingerprint = contentFingerprint((await ownerSnapshot(page, ROAD_OWNER))!);

  // 再建 L 形铁艺围栏（跨内含转角；铁艺柱头/栏板沿折线跟随）。
  await drawWallWithPreset(page, 'iron-fence', [[-8, -6], [8, -6], [8, 8]]);
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths).toHaveLength(2);
  const wall = store.paths[1]!;
  expect(wall.category).toBe('wall');
  expect(wall.preset).toBe('iron-fence');
  const wallOwner = `path-network:wall:${wall.id}`;
  expect(store.generation[wallOwner]?.status).toBe('ready');

  // 不参与路网：道路 owner 几何指纹恒等；两 owner 缓存并存。
  expect(contentFingerprint((await ownerSnapshot(page, ROAD_OWNER))!)).toEqual(roadFingerprint);
  expect((await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys())).sort())
    .toEqual([ROAD_OWNER, wallOwner].sort());

  // L 形围墙单 artifact 成相：贴地、柱头高 1.65、折线范围完整（转角外角闭合）。
  const snapshot = await ownerSnapshot(page, wallOwner);
  expect(snapshot!.children).toHaveLength(1);
  const bounds = snapshot!.children[0]!.bounds!;
  expect(bounds[1]).toBeCloseTo(0, 3);
  expect(bounds[4]).toBeCloseTo(1.65, 2);
  expect(bounds[0]).toBeCloseTo(-8 - 0.045, 1);
  expect(bounds[3]).toBeCloseTo(8 + 0.045, 1);
  expect(bounds[2]).toBeCloseTo(-8 - 0.045, 1);
  expect(bounds[5]).toBeCloseTo(6 + 0.045, 1);

  // 截图归档：L 形整体＋转角近景（人工判读：转角连接自然、栏板连续、端柱在位）。
  await focusAndShoot(page, [-11, 0, -11], [11, 2.6, 9], 'docs/acceptance/stage2/task-7-wall-l-iron.png');
  // 转角＝设计 (8, -6) → 世界 (8, z=6)。
  await focusAndShoot(page, [4.5, 0, 2.5], [11.5, 2.2, 9.5], 'docs/acceptance/stage2/task-7-wall-corner-closeup.png');

  // 删除围墙：道路不受影响，墙 owner 清理（缓存/场景）。
  await selectPathAt(page, 0, -6);
  await page.keyboard.press('Delete');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths.map((entry) => entry.category)).toEqual(['road']);
  expect(await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys())).toEqual([ROAD_OWNER]);
  expect(contentFingerprint((await ownerSnapshot(page, ROAD_OWNER))!)).toEqual(roadFingerprint);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
