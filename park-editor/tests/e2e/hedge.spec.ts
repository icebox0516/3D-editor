import { expect, test, type Page } from '@playwright/test';

/**
 * 计划 Task 8 Step 3 定向 e2e（T8b 实现段）：绿篱两预设。
 * - 绘制携带类别＋预设（draw-path 选绿篱/预设，完成落 hedge 类别 ParkPath 与
 *   配方默认参数）；hedge 独立 owner `path-network:hedge:<id>` 就绪；
 * - formal-hedge 单构造 artifact（落地/高度/厚度）；属性面（高度/厚度/密度）
 *   可调且撤销恢复；预设切换原位重算（organic-band 实例经分块池落地）；
 * - 绿篱不参与路网：与围墙并存互不干扰（缓存多 owner 并存）；
 * - 截图归档（formal 中近景、有机带近景、与围墙并排差分）供人工判读。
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
    density?: number;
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
        density: entry.params.density, points: entry.points,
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

async function waitForRenderedFrame(page: Page): Promise<void> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
}

/**
 * 绘制一条绿篱并携带指定预设（计划 Task 8 绘制中可选类别＋预设）：
 * 激活绘制 → 落首点（草稿在场，类别/预设下拉出现）→ 选类别绿篱＋预设 →
 * 落其余点 → Enter 完成（category/preset＋配方默认参数写入 ParkPath）。
 */
async function drawHedgeWithPreset(
  page: Page, preset: string, points: ReadonlyArray<[number, number]>,
) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  const [firstX, firstY] = points[0]!;
  const firstScreen = await groundToScreen(page, firstX, firstY);
  await page.mouse.click(firstScreen.clientX, firstScreen.clientY);
  await page.getByRole('combobox', { name: '绘制路径类别' }).selectOption('hedge');
  await page.getByRole('combobox', { name: '绘制绿篱预设' }).selectOption(preset);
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

/** owner 快照内实例矩阵总数（分块池 InstancedMesh 逐子统计）。 */
function instanceCountOf(snapshot: SceneSnapshot): number {
  return snapshot.children.reduce((sum, child) => sum + child.instanceMatrix.length / 16, 0);
}

test('formal hedge draws with recipe defaults; height/density params and undo recompute in place', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  // 默认绘制类别＝道路；切绿篱后默认预设＝连续修剪绿篱。
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  const firstScreen = await groundToScreen(page, -10, 0);
  await page.mouse.click(firstScreen.clientX, firstScreen.clientY);
  await expect(page.getByRole('combobox', { name: '绘制路径类别' })).toHaveValue('road');
  await page.getByRole('combobox', { name: '绘制路径类别' }).selectOption('hedge');
  await expect(page.getByRole('combobox', { name: '绘制绿篱预设' })).toHaveValue('formal-hedge');
  const secondScreen = await groundToScreen(page, 10, 0);
  await page.mouse.click(secondScreen.clientX, secondScreen.clientY);
  await page.keyboard.press('Enter');

  let settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  let store = await readStore(page);
  expect(store.paths).toHaveLength(1);
  expect(store.paths[0]!.category).toBe('hedge');
  expect(store.paths[0]!.preset).toBe('formal-hedge');
  expect(store.paths[0]!.width).toBeCloseTo(0.5, 5);
  expect(store.paths[0]!.height).toBeCloseTo(0.9, 5);
  expect(store.paths[0]!.density).toBeCloseTo(1, 5);
  const hedgeOwner = `path-network:hedge:${store.paths[0]!.id}`;
  expect(store.generation[hedgeOwner]?.status).toBe('ready');

  // 独立 owner：单构造 artifact，落地且高度 0.9 噪声带内（顶面卡尖出挑余量）。
  let snapshot = await ownerSnapshot(page, hedgeOwner);
  expect(snapshot).not.toBeNull();
  expect(snapshot!.children).toHaveLength(1);
  expect(snapshot!.children[0]!.bounds![1]).toBeCloseTo(0, 3);
  expect(snapshot!.children[0]!.bounds![4]).toBeGreaterThan(0.9 * 0.95);
  expect(snapshot!.children[0]!.bounds![4]).toBeLessThan(0.9 * 1.05 + 0.1);
  expect(await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys())).toEqual([hedgeOwner]);
  await focusAndShoot(page, [-12, 0, -1.2], [12, 1.4, 1.2], 'docs/acceptance/stage2/task-8-hedge-formal.png');
  await focusAndShoot(page, [1, 0, -1.2], [7, 1.2, 1.2], 'docs/acceptance/stage2/task-8-hedge-formal-closeup.png');

  // 点选中性折线 → 绿篱属性面：预设下拉、高度/厚度/密度在位。
  await selectPathAt(page, 5, 0);
  const presetSelect = page.getByRole('combobox', { name: '绿篱预设' });
  await expect(presetSelect).toHaveValue('formal-hedge');
  const heightField = page.getByRole('spinbutton', { name: '绿篱高度' });
  await expect(heightField).toHaveValue('0.9');
  await expect(page.getByRole('spinbutton', { name: '绿篱厚度' })).toHaveValue('0.5');
  await expect(page.getByRole('spinbutton', { name: '绿篱密度' })).toHaveValue('1');

  // 高度可调：0.6 → 原位重算（bounds 顶＝0.6 带内）；撤销恢复 0.9。
  await heightField.fill('0.6');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.height).toBeCloseTo(0.6, 5);
  snapshot = await ownerSnapshot(page, hedgeOwner);
  expect(snapshot!.children[0]!.bounds![4]).toBeGreaterThan(0.6 * 0.95);
  expect(snapshot!.children[0]!.bounds![4]).toBeLessThan(0.6 * 1.05 + 0.1);

  await heightField.blur();
  await page.keyboard.press('Control+z');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.height).toBeCloseTo(0.9, 5);
  snapshot = await ownerSnapshot(page, hedgeOwner);
  expect(snapshot!.children[0]!.bounds![4]).toBeGreaterThan(0.9 * 0.95);

  // 密度可调：2 → 同 owner 重算 ready（叶卡密度放大归 unit 锁定；e2e 锁链路）。
  const densityField = page.getByRole('spinbutton', { name: '绿篱密度' });
  await densityField.fill('2');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[0]!.density).toBeCloseTo(2, 5);
  expect(store.generation[hedgeOwner]?.status).toBe('ready');

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('organic band instances land via chunk pool; preset switch recomputes in place; hedges never join road network', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  // 先建道路（默认类别/预设）：路网 owner 基线指纹。
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  for (const [x, y] of [[-14, 8], [14, 8]] as const) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
  let settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  let store = await readStore(page);
  expect(store.paths[0]!.category).toBe('road');
  const [roadOwner] = await roadOwnerKeys(page);
  const roadFingerprint = (await ownerSnapshot(page, roadOwner))!.children.map((child) => ({
    type: child.type, bounds: child.bounds,
  }));

  // 再画有机绿篱带（20m × 1.2 株/m → 24 实例）。
  await drawHedgeWithPreset(page, 'organic-band', [[-10, -4], [10, -4]]);
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths).toHaveLength(2);
  const band = store.paths[1]!;
  expect(band.category).toBe('hedge');
  expect(band.preset).toBe('organic-band');
  expect(band.width).toBeCloseTo(0.8, 5);
  expect(band.height).toBeCloseTo(1.1, 5);
  expect(band.density).toBeCloseTo(1.2, 5);
  const hedgeOwner = `path-network:hedge:${band.id}`;
  expect(store.generation[hedgeOwner]?.status).toBe('ready');

  // 不参与路网：道路 owner 几何指纹恒等；两 owner 缓存并存。
  const roadAfter = (await ownerSnapshot(page, roadOwner))!.children.map((child) => ({
    type: child.type, bounds: child.bounds,
  }));
  expect(roadAfter).toEqual(roadFingerprint);
  expect((await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys())).sort())
    .toEqual([hedgeOwner, roadOwner].sort());

  // 实例经分块池落地：实例化子对象在场（three r187 起 type 恒报 'Mesh'，
  // 判别＝instanceMatrix 非空）、实例矩阵总数＝24、全部落地。
  let snapshot = await ownerSnapshot(page, hedgeOwner);
  expect(snapshot).not.toBeNull();
  expect(snapshot!.children.length).toBeGreaterThan(0);
  expect(snapshot!.children.every((child) => child.instanceMatrix.length > 0)).toBe(true);
  expect(instanceCountOf(snapshot!)).toBe(24);
  // 列主序矩阵第四列（elements[12..14]＝平移 x/y/z）：全部实例落地 y=0。
  const matrices = snapshot!.children.flatMap((child) => child.instanceMatrix);
  for (let offset = 0; offset + 16 <= matrices.length; offset += 16) {
    expect(matrices[offset + 13]!).toBeCloseTo(0, 6);
  }
  // 带位设计 y=-4 → 世界 z=+4（设计 (x,y) → 世界 (x,h,-y)）。
  await focusAndShoot(page, [-12, 0, 1], [12, 2.2, 7], 'docs/acceptance/stage2/task-8-hedge-band.png');
  await focusAndShoot(page, [-3, 0, 1], [4, 1.8, 7], 'docs/acceptance/stage2/task-8-hedge-band-closeup.png');

  // 预设切换＝单命令同改配方默认＋同 owner 原位重算：实例组 → 单构造体。
  await selectPathAt(page, 0, -4);
  const presetSelect = page.getByRole('combobox', { name: '绿篱预设' });
  await presetSelect.selectOption('formal-hedge');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths[1]!.preset).toBe('formal-hedge');
  expect(store.paths[1]!.width).toBeCloseTo(0.5, 5);
  expect(store.paths[1]!.density).toBeCloseTo(1, 5);
  expect(store.generation[hedgeOwner]?.status).toBe('ready');
  snapshot = await ownerSnapshot(page, hedgeOwner);
  expect(snapshot!.children).toHaveLength(1);
  // 单构造体（非实例化：instanceMatrix 空；type 在 three r187 恒报 'Mesh'）。
  expect(snapshot!.children[0]!.instanceMatrix).toEqual([]);
  const thickness = snapshot!.children[0]!.bounds![5] - snapshot!.children[0]!.bounds![2];
  expect(thickness).toBeGreaterThan(0.5 * 0.9);
  expect(thickness).toBeLessThan(0.5 * 1.1 + 0.12);

  // 与围墙并排差分截图：同区域先画一道实体围墙，中距对照（绿篱 vs 围墙读向）。
  // 先把取景范围放宽到绿篱带（世界 z≈4）与墙位（世界 z≈8）同框。
  await page.evaluate(() => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds([-12, 0, 1.5], [12, 2.4, 10]);
  });
  await waitForRenderedFrame(page);
  await page.getByRole('button', { name: '选择', exact: true }).click();
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  const wallFirst = await groundToScreen(page, -10, -8);
  await page.mouse.click(wallFirst.clientX, wallFirst.clientY);
  await page.getByRole('combobox', { name: '绘制路径类别' }).selectOption('wall');
  await expect(page.getByRole('combobox', { name: '绘制围墙预设' })).toHaveValue('solid-wall');
  const wallSecond = await groundToScreen(page, 10, -8);
  await page.mouse.click(wallSecond.clientX, wallSecond.clientY);
  await page.keyboard.press('Enter');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  await focusAndShoot(page, [-12, 0, 1.5], [12, 2.4, 10], 'docs/acceptance/stage2/task-8-hedge-vs-wall.png');

  // 删除绿篱：道路/围墙不受影响，绿篱 owner 清理（缓存/场景）。
  await selectPathAt(page, 0, -4);
  await page.keyboard.press('Delete');
  settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths.map((entry) => entry.category).sort()).toEqual(['road', 'wall']);
  expect(await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys())).not.toContain(hedgeOwner);
  expect(await ownerSnapshot(page, hedgeOwner)).toBeNull();
  expect((await ownerSnapshot(page, roadOwner))!.children.map((child) => ({
    type: child.type, bounds: child.bounds,
  }))).toEqual(roadFingerprint);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
