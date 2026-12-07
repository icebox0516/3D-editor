import { expect, test, type Page } from '@playwright/test';

/**
 * 计划 Task 9（2026-11-20 两轮裁定）：T 字与端点连接、连通网络局部重算与撤销。
 * - T 字/拐角/端点对接各自归类正确，近距不误判多 kind（分类经页内真实检测器）；
 * - 三类路口路面/路缘重算且近景截图无叠面（单一连续路面）；
 * - 拖动任一相关路径节点→仅其所属连通网络重算→撤销/重做恢复（spec §10 路口验收）；
 * - 连通关系变化（拖离）→ 网络分离、分量 ID 更新、旧分量 Owner 缓存与场景清除。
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
  failNextGeneration(): void;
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
    points: Array<{ x: number; y: number }>;
  }>;
  generation: Record<string, { status: string; message?: string; elapsedMs?: number }>;
  selection: { kind: string; id: string } | null;
};

type JunctionReport = Array<{ x: number; y: number; kind: string; pathIds: string[] }>;

const storeModulePath = '/src/state/editorStore.ts';
const roadNetworkModulePath = '/src/generation/roadNetwork.ts';

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      paths: state.project.paths.map((path) => ({
        id: path.id, category: path.category, preset: path.preset,
        width: path.params.width, points: path.points,
      })),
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
  expect(screen, `设计点 (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
}

/** 当前项目道路连通分量 owner 键（Task 9：成员道路 ID 排序确定性推导，多例化）。 */
async function roadOwnerKeys(page: Page): Promise<string[]> {
  return page.evaluate(async ({ networkPath, storePath }) => {
    const { partitionRoadNetworks, roadNetworkOwnerId } = await import(/* @vite-ignore */ networkPath) as typeof import('../../src/generation/roadNetwork');
    const { useEditorStore } = await import(/* @vite-ignore */ storePath) as typeof import('../../src/state/editorStore');
    return partitionRoadNetworks(useEditorStore.getState().project.paths)
      .map((component) => `path-network:${roadNetworkOwnerId(component.map((path) => path.id))}`);
  }, { networkPath: roadNetworkModulePath, storePath: storeModulePath });
}

/** 页内真实检测器输出当前项目的 junction 分类（不重复实现检测规则）。 */
async function junctionKinds(page: Page): Promise<JunctionReport> {
  return page.evaluate(async ({ networkPath, storePath }) => {
    const { detectRoadJunctions } = await import(/* @vite-ignore */ networkPath) as typeof import('../../src/generation/roadNetwork');
    const { useEditorStore } = await import(/* @vite-ignore */ storePath) as typeof import('../../src/state/editorStore');
    return detectRoadJunctions(useEditorStore.getState().project.paths)
      .map((junction) => ({ x: junction.x, y: junction.y, kind: junction.kind, pathIds: junction.pathIds }));
  }, { networkPath: roadNetworkModulePath, storePath: storeModulePath });
}

/** 激活「绘制道路」（默认预设），单击设计点序列后 Enter 完成。 */
async function drawRoad(page: Page, points: ReadonlyArray<[number, number]>) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  for (const [x, y] of points) {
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

/** 把选中路径的顶点手柄从设计点 (fromX,fromY) 拖到 (toX,toY)（一次拖动一条撤销）。 */
async function dragVertex(page: Page, fromX: number, fromY: number, toX: number, toY: number) {
  const start = await groundToScreen(page, fromX, fromY);
  const end = await groundToScreen(page, toX, toY);
  await page.mouse.move(start.clientX, start.clientY);
  await page.mouse.down();
  await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
  await page.mouse.up();
}

/** 等待生成链稳定：无 pending 且日志长度连续两轮采样不变。 */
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

async function focusAndShoot(
  page: Page, min: [number, number, number], max: [number, number, number], path: string,
) {
  await page.evaluate(({ min: lo, max: hi }) => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds(lo, hi);
  }, { min, max });
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
  await page.screenshot({ path, animations: 'disabled' });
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

/** 内容指纹：确定性生成下同源快照逐位一致；uuid 每次重建必变，不参与比较。 */
function contentFingerprint(snapshot: SceneSnapshot) {
  return snapshot.children.map((child) => ({
    type: child.type,
    bounds: child.bounds,
    supportSurface: child.supportSurface,
    instanceMatrix: child.instanceMatrix,
  }));
}

/** 断言单一连续路面：恰一个 paving（支撑面）+ 恰一个 curb，无内部路缘或叠面。 */
function expectSingleContinuousSurface(snapshot: SceneSnapshot) {
  expect(snapshot.children, 'road network renders exactly paving + curb').toHaveLength(2);
  expect(snapshot.children.filter((child) => child.supportSurface)).toHaveLength(1);
  expect(snapshot.children.filter((child) => !child.supportSurface)).toHaveLength(1);
}

async function bootstrap(page: Page) {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
}

test('tee junction classifies by endpoint-in-segment tolerance and renders one continuous surface', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await bootstrap(page);

  // 干线 + 支线：支线端点落于干线段内（容差内落点），T 字网络。
  await drawRoad(page, [[-10, 0], [10, 0]]);
  await waitForSettled(page);
  await drawRoad(page, [[0, -8], [0, 0]]);
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');

  const junctions = await junctionKinds(page);
  expect(junctions).toHaveLength(1);
  expect(junctions[0]!.kind).toBe('tee');
  expect(junctions[0]!.x).toBeCloseTo(0, 1);
  expect(junctions[0]!.y).toBeCloseTo(0, 1);
  expect(junctions[0]!.pathIds).toHaveLength(2);

  // 两路连通＝单一连通网络：恰一个分量 owner，路面+路缘无叠面。
  const ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(1);
  const store = await readStore(page);
  expect(store.generation[ownerKeys[0]!]?.status).toBe('ready');
  expect(ownerKeys[0]).toContain(store.paths[0]!.id);
  expect(ownerKeys[0]).toContain(store.paths[1]!.id);
  expectSingleContinuousSurface((await ownerSnapshot(page, ownerKeys[0]!))!);

  await focusAndShoot(page, [-4, 0, -4], [4, 1, 4], 'docs/acceptance/stage2/task-9-tee-near.png');
  await focusAndShoot(page, [-14, 0, -12], [14, 2, 12], 'docs/acceptance/stage2/task-9-tee-mid.png');

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('corner and end joints classify by endpoint-to-endpoint geometry', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await bootstrap(page);

  // 拐角：两路端点相接成折角（L 形）。
  await drawRoad(page, [[0, 0], [10, 0]]);
  await waitForSettled(page);
  await drawRoad(page, [[0, 0], [0, 10]]);
  await waitForSettled(page);

  // 端点对接：两段共线顺接（端点接端点、方向连续）。
  await drawRoad(page, [[-14, 4], [-8, 4]]);
  await waitForSettled(page);
  await drawRoad(page, [[-8, 4], [-2, 4]]);
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');

  const junctions = await junctionKinds(page);
  expect(junctions.map((junction) => junction.kind).sort()).toEqual(['corner', 'end']);
  const corner = junctions.find((junction) => junction.kind === 'corner')!;
  expect(corner.x).toBeCloseTo(0, 1);
  expect(corner.y).toBeCloseTo(0, 1);
  const end = junctions.find((junction) => junction.kind === 'end')!;
  expect(end.x).toBeCloseTo(-8, 1);
  expect(end.y).toBeCloseTo(4, 1);

  // 两个互不连通网络（拐角对＋顺接对）各一个分量 owner，各自单一连续路面。
  const ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(2);
  const store = await readStore(page);
  for (const key of ownerKeys) {
    expect(store.generation[key]?.status).toBe('ready');
    expectSingleContinuousSurface((await ownerSnapshot(page, key))!);
  }

  // 设计 (x,y) → 世界 (x, 0, -y)：拐角近景含 (0,0) 折角；顺接近景含 (-8,4) 对接缝。
  await focusAndShoot(page, [-2, 0, -12], [12, 1, 2], 'docs/acceptance/stage2/task-9-corner-near.png');
  await focusAndShoot(page, [-15, 0, 2], [-1, 1, 6], 'docs/acceptance/stage2/task-9-end-near.png');

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('node drag recomputes only its network; dragging away splits networks; undo/redo restores', async ({ page }) => {
  test.setTimeout(300_000);
  const browser = monitorBrowser(page);
  await bootstrap(page);

  // 网络 A＝干线+支线（tee）；网络 B＝独立道路（y=8，与 A 不连通）。
  await drawRoad(page, [[-10, 0], [10, 0]]);
  await waitForSettled(page);
  await drawRoad(page, [[0, -8], [0, 0]]);
  await waitForSettled(page);
  await drawRoad(page, [[-14, 8], [14, 8]]);
  await waitForSettled(page);

  const store = await readStore(page);
  expect(store.paths.map((path) => path.category)).toEqual(['road', 'road', 'road']);
  const [trunkId, stemId] = [store.paths[0]!.id, store.paths[1]!.id];
  let ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(2);
  const mergedKey = ownerKeys.find((key) => key.includes(trunkId) && key.includes(stemId))!;
  const isolatedKey = ownerKeys.find((key) => !key.includes(trunkId) && !key.includes(stemId))!;
  expect(mergedKey).toContain('+');
  expect(isolatedKey).not.toContain('+');

  const baselineMerged = (await ownerSnapshot(page, mergedKey))!;
  const baselineIsolated = (await ownerSnapshot(page, isolatedKey))!;
  const logLengthBefore = (await generationLog(page)).length;

  // 拖动网络 A 的支线远端节点（(0,-8)→(2,-8)，tee 连接保持）：只有网络 A 重算，
  // 网络 B 零重生成（无新任务、场景子对象未重建）。
  await selectPathAt(page, 0, -4);
  const picked = await readStore(page);
  expect(picked.selection).toEqual({ kind: 'path', id: stemId });
  await dragVertex(page, 0, -8, 2, -8);
  const settledDrag = await waitForSettled(page);
  for (const entry of settledDrag) expect(entry.status).not.toBe('failed');
  const newEntries = settledDrag.slice(logLengthBefore);
  expect(newEntries.length).toBeGreaterThan(0);
  for (const entry of newEntries) {
    expect(`${entry.owner.kind}:${entry.owner.id}`).toBe(mergedKey);
  }
  expect(contentFingerprint((await ownerSnapshot(page, isolatedKey))!))
    .toEqual(contentFingerprint(baselineIsolated));
  expect(contentFingerprint((await ownerSnapshot(page, mergedKey))!))
    .not.toEqual(contentFingerprint(baselineMerged));

  // 撤销：网络 A 回到拖动前内容。
  await page.keyboard.press('Control+z');
  await waitForSettled(page);
  expect(contentFingerprint((await ownerSnapshot(page, mergedKey))!))
    .toEqual(contentFingerprint(baselineMerged));

  // 拖离 tee 端点（(0,0)→(0,-4)，超出吸附距离）：网络 A 分离成两个独立分量，
  // 旧合并分量 Owner 缓存与场景几何清除（快照为 null、cacheKeys 不含）。
  await dragVertex(page, 0, 0, 0, -4);
  const settledSplit = await waitForSettled(page);
  for (const entry of settledSplit) expect(entry.status).not.toBe('failed');
  ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(3);
  const splitTrunkKey = ownerKeys.find((key) => key.includes(trunkId) && !key.includes('+'))!;
  const splitStemKey = ownerKeys.find((key) => key.includes(stemId) && !key.includes('+'))!;
  expect(splitTrunkKey).not.toBe(splitStemKey);
  const cacheKeys = await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys());
  expect(cacheKeys.sort()).toEqual([splitTrunkKey, splitStemKey, isolatedKey].sort());
  expect(await ownerSnapshot(page, mergedKey)).toBeNull();

  // 撤销分离：合并分量（同 ID）恢复，内容与基线一致；重做：再次分离。
  await page.keyboard.press('Control+z');
  await waitForSettled(page);
  ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(2);
  expect(contentFingerprint((await ownerSnapshot(page, mergedKey))!))
    .toEqual(contentFingerprint(baselineMerged));
  await page.keyboard.press('Control+y');
  await waitForSettled(page);
  ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(3);
  expect(await ownerSnapshot(page, mergedKey)).toBeNull();

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
