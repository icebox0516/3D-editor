import { expect, test, type Page } from '@playwright/test';

/**
 * 计划 Task 6 Step 3 定向 e2e：道路四预设差异化。
 * - 绘制携带预设（draw-path 中选类别＋预设，完成落 preset＋默认宽度）；
 * - 选中道路预设下拉激活（替换静态文本）：四预设切换原位重算（人行道随车行
 *   预设出现/消失、宽度随配方重置）、撤销/重做一次覆盖预设＋宽度；
 * - 混合等级相交：路口铺装归车行（步行预设切换不改变车行几何），整体重算；
 *   路口近景差分截图归档（task-6-junction-*.png）供人工判读无叠面。
 * 道路铺装格线入 shader——GLSL 编译失败以 console error 暴露，由零 console
 * 错误断言承接。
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
    preset: string;
    width: number;
    points: Array<{ x: number; y: number }>;
  }>;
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
        id: entry.id, preset: entry.preset, width: entry.params.width, points: entry.points,
      })),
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

/** 等待生成链稳定：单次 evaluate 原子读「无 pending + 日志长度」，连续两轮采样不变。 */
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

/** 内容指纹：几何包围盒＋支撑面标记（确定性生成下同源逐位一致；uuid 不参与）。 */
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
 * 绘制一条道路并携带指定预设（计划 Task 6 绘制中可选类别＋预设）：
 * 激活「绘制道路」→ 落首点（草稿在场，绘制预设下拉出现）→ 选预设 → 落其余点
 * → Enter 完成（preset＋默认宽度写入 ParkPath）。
 */
async function drawPathWithPreset(
  page: Page, preset: string, points: ReadonlyArray<[number, number]>,
) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  const [firstX, firstY] = points[0]!;
  const firstScreen = await groundToScreen(page, firstX, firstY);
  await page.mouse.click(firstScreen.clientX, firstScreen.clientY);
  await page.getByRole('combobox', { name: '绘制道路预设' }).selectOption(preset);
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

test('four presets recompute in place with sidewalk/width recipes; undo/redo covers preset change', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  // 默认绘制＝透水砖步行 2m：路面＋路缘两件，无独立人行道。
  await drawPathWithPreset(page, 'permeable-paver', [[-10, 0], [10, 0]]);
  await waitForSettled(page);
  let store = await readStore(page);
  expect(store.paths).toHaveLength(1);
  expect(store.paths[0]!.preset).toBe('permeable-paver');
  expect(store.paths[0]!.width).toBeCloseTo(2, 5);
  const ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(1);
  const ROAD_OWNER = ownerKeys[0]!;
  expect(store.generation[ROAD_OWNER]?.status).toBe('ready');
  let snapshot = await ownerSnapshot(page, ROAD_OWNER);
  expect(snapshot).not.toBeNull();
  expect(snapshot!.children).toHaveLength(2);
  expect(snapshot!.children.filter((child) => child.supportSurface)).toHaveLength(1);
  const walkBaseline = contentFingerprint(snapshot!);

  // 选中道路：预设下拉激活（四选项），当前值＝透水砖步行。
  await selectPathAt(page, 5, 0);
  const presetSelect = page.getByRole('combobox', { name: '道路预设' });
  await expect(presetSelect).toHaveValue('permeable-paver');
  await expect(presetSelect.getByRole('option')).toHaveCount(4);

  // 换混凝土步行（同级）：原位重算，宽度保持 2，几何同构（材质差异入截图）。
  await presetSelect.selectOption('concrete-pedestrian');
  let settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.preset).toBe('concrete-pedestrian');
  expect(store.paths[0]!.width).toBeCloseTo(2, 5);
  snapshot = await ownerSnapshot(page, ROAD_OWNER);
  expect(snapshot!.children).toHaveLength(2);
  expect(contentFingerprint(snapshot!)).toEqual(walkBaseline);
  await focusAndShoot(page, [-8, 0, -3], [12, 0.8, 3], 'docs/acceptance/stage2/task-6-concrete-pedestrian.png');

  // 换沥青车行：宽度重置 6、人行道出现（children 3：路面/路缘/人行道）。
  await presetSelect.selectOption('asphalt-vehicle');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.preset).toBe('asphalt-vehicle');
  expect(store.paths[0]!.width).toBeCloseTo(6, 5);
  snapshot = await ownerSnapshot(page, ROAD_OWNER);
  expect(snapshot!.children).toHaveLength(3);
  expect(snapshot!.children.filter((child) => child.supportSurface)).toHaveLength(2);
  // 人行道外沿＝半幅 3＋路缘 0.15＋人行道 1.5＝4.65；沿路包过端头 10+1.65。
  const sidewalk = snapshot!.children.find(
    (child) => child.supportSurface && child.bounds
      && Math.abs(child.bounds[5]! - 4.65) < 0.05,
  );
  expect(sidewalk, '车行双侧人行道带在 4.65m 外沿').toBeDefined();
  const asphaltFingerprint = contentFingerprint(snapshot!);
  await focusAndShoot(page, [-12, 0, -5.2], [12, 0.8, 5.2], 'docs/acceptance/stage2/task-6-asphalt-vehicle.png');

  // 换混凝土车行：同配方族成相（宽度 6、人行道在）。
  await presetSelect.selectOption('concrete-vehicle');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.preset).toBe('concrete-vehicle');
  expect(store.paths[0]!.width).toBeCloseTo(6, 5);
  await focusAndShoot(page, [-8, 0, -5.2], [8, 0.8, 5.2], 'docs/acceptance/stage2/task-6-concrete-vehicle.png');

  // 撤销一次＝回沥青车行（预设＋宽度一条命令覆盖）；重做＝回混凝土车行；
  // 再连续撤销回混凝土步行、透水砖步行（人行道消失、宽度 2 恢复）。
  await presetSelect.blur();
  await page.keyboard.press('Control+z');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.preset).toBe('asphalt-vehicle');
  expect(store.paths[0]!.width).toBeCloseTo(6, 5);
  expect(contentFingerprint((await ownerSnapshot(page, ROAD_OWNER))!)).toEqual(asphaltFingerprint);

  await page.keyboard.press('Control+y');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).paths[0]!.preset).toBe('concrete-vehicle');

  await page.keyboard.press('Control+z');
  await page.keyboard.press('Control+z');
  await page.keyboard.press('Control+z');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.preset).toBe('permeable-paver');
  expect(store.paths[0]!.width).toBeCloseTo(2, 5);
  snapshot = await ownerSnapshot(page, ROAD_OWNER);
  expect(snapshot!.children).toHaveLength(2);
  expect(contentFingerprint(snapshot!)).toEqual(walkBaseline);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('mixed-tier junction attributes paving to vehicle tier; pedestrian preset switch keeps vehicle geometry', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  // 先建沥青车行（横），后建透水砖步行（纵，先选人行预设再落点）——路口应归车行。
  await drawPathWithPreset(page, 'asphalt-vehicle', [[-12, 0], [12, 0]]);
  await waitForSettled(page);
  await drawPathWithPreset(page, 'permeable-paver', [[0, -10], [0, 10]]);
  await waitForSettled(page);

  let store = await readStore(page);
  expect(store.paths.map((path) => path.preset)).toEqual(['asphalt-vehicle', 'permeable-paver']);
  expect(store.paths[0]!.width).toBeCloseTo(6, 5);
  expect(store.paths[1]!.width).toBeCloseTo(2, 5);
  const ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(1);
  const ROAD_OWNER = ownerKeys[0]!;
  expect(store.generation[ROAD_OWNER]?.status).toBe('ready');

  // 混合网络：三条铺装面（车行/步行/人行道）＋一条路缘；步行面在路口被车行占据
  //（归属规则），人行道带在穿越处开口（unit 面积级断言，e2e 以结构＋截图承接）。
  let snapshot = await ownerSnapshot(page, ROAD_OWNER);
  expect(snapshot).not.toBeNull();
  expect(snapshot!.children).toHaveLength(4);
  expect(snapshot!.children.filter((child) => child.supportSurface)).toHaveLength(3);
  const mixedFingerprint = contentFingerprint(snapshot!);
  // 三条铺装面按 max-z 升序：车行（半幅 3）＜人行道（外沿 4.65）＜步行
  //（纵贯 ±10）；步行面 x 半幅 1、车行 x 半幅 12——路口份额归车行（6m 全幅）。
  const pavingBounds = snapshot!.children
    .filter((child) => child.supportSurface && child.bounds)
    .map((child) => child.bounds!)
    .sort((a, b) => a[5]! - b[5]!);
  expect(pavingBounds[0]![5]).toBeCloseTo(3, 1); // 车行半幅
  expect(pavingBounds[0]![3]).toBeCloseTo(12, 0); // 车行沿路全幅
  expect(pavingBounds[1]![5]).toBeCloseTo(4.65, 1); // 人行道外沿
  expect(pavingBounds[2]![5]).toBeCloseTo(10, 0); // 步行纵贯
  expect(pavingBounds[2]![3]).toBeCloseTo(1, 1); // 步行半幅 1m

  // 路口近景截图（差分基线：车行沥青占据路口、步行砖面接续、人行道开口）。
  await focusAndShoot(page, [-7, 0, -5.2], [7, 1, 5.2], 'docs/acceptance/stage2/task-6-junction-mixed.png');

  // 步行预设切换（透水砖→混凝土步行）：只改步行层材质，车行/路缘/人行道几何
  // 与整体 bounds 恒等（路口归车行——步行预设变化不触碰车行份额）。
  await selectPathAt(page, 0, 6);
  await page.getByRole('combobox', { name: '道路预设' }).selectOption('concrete-pedestrian');
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[1]!.preset).toBe('concrete-pedestrian');
  expect(store.paths[1]!.width).toBeCloseTo(2, 5);
  snapshot = await ownerSnapshot(page, ROAD_OWNER);
  expect(contentFingerprint(snapshot!)).toEqual(mixedFingerprint);
  await focusAndShoot(page, [-7, 0, -5.2], [7, 1, 5.2], 'docs/acceptance/stage2/task-6-junction-mixed-after.png');

  // 撤销：步行预设回透水砖（宽度同恢复）。
  await page.keyboard.press('Control+z');
  await waitForSettled(page);
  store = await readStore(page);
  expect(store.paths[1]!.preset).toBe('permeable-paver');

  // 道路网络仍是唯一生成 owner。
  expect(await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys())).toEqual([ROAD_OWNER]);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
