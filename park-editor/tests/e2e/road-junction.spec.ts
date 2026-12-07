import { expect, test, type Page } from '@playwright/test';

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

const storeModulePath = '/src/state/editorStore.ts';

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
    // Vite dev 首次发现新依赖（clipper-lib）会优化并整页 reload：容忍执行上下文销毁后重试。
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
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
}

/** 激活「绘制道路」，单击一系列设计点后按 Enter 完成（计划：两个以上点，Enter 完成）。 */
async function drawPathByEnter(page: Page, points: ReadonlyArray<[number, number]>) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  for (const [x, y] of points) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
}

/** 等待道路网络生成链稳定：单次 evaluate 原子读「无 pending + 日志长度」，连续两轮采样长度不变（Task 13 消除两读竞态）。 */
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

/** 内容指纹：确定性生成下同源快照逐位一致；uuid 每次重建必变，不参与比较。 */
function contentFingerprint(snapshot: SceneSnapshot): Array<{ type: string; supportSurface: boolean; instanceMatrix: number[] }> {
  return snapshot.children.map((child) => ({
    type: child.type,
    supportSurface: child.supportSurface,
    instanceMatrix: child.instanceMatrix,
  }));
}

/** 断言单一连续路面：恰一个 paving（支撑面）+ 恰一个 curb，无内部路缘或叠面。 */
function expectSingleContinuousSurface(snapshot: SceneSnapshot) {
  expect(snapshot.children, 'road network renders exactly paving + curb').toHaveLength(2);
  const support = snapshot.children.filter((child) => child.supportSurface);
  expect(support, 'exactly one continuous paving surface').toHaveLength(1);
  const curb = snapshot.children.filter((child) => !child.supportSurface);
  expect(curb, 'exactly one curb mesh along the union boundary').toHaveLength(1);
}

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

async function drawCross(page: Page) {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  // 水平路以 (0,0) 为中间顶点：交点处存在可拖动的设计节点。
  await drawPathByEnter(page, [[-10, 0], [0, 0], [10, 0]]);
  await drawPathByEnter(page, [[0, -10], [0, 10]]);
  await waitForSettled(page);
}

test('cross junction renders one continuous surface and survives junction vertex drag', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await drawCross(page);

  const store = await readStore(page);
  expect(store.paths).toHaveLength(2);
  for (const path of store.paths) {
    expect(path.category).toBe('road');
    expect(path.preset).toBe('permeable-paver');
    expect(path.width).toBeCloseTo(2, 5);
  }
  // 两路相交＝单一连通分量：owner id＝成员道路 ID 排序推导（Task 9）。
  const ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(1);
  const ROAD_OWNER = ownerKeys[0]!;
  expect(store.generation[ROAD_OWNER]?.status).toBe('ready');

  const baseline = await ownerSnapshot(page, ROAD_OWNER);
  expect(baseline).not.toBeNull();
  expectSingleContinuousSurface(baseline!);

  // 选中水平路（点击其折线），出现顶点手柄。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const onLine = await groundToScreen(page, 5, 0);
  await page.mouse.click(onLine.clientX, onLine.clientY);
  const picked = await readStore(page);
  expect(picked.selection?.kind).toBe('path');
  expect(picked.selection?.id).toBe(store.paths[0]!.id);

  // 状态栏显示选中道路相邻设计点欧氏距离之和（20m）。
  await expect(page.getByTestId('status-length')).toHaveText('长度 20.00 m');

  // 拖动交点节点 (0,0) → (1.5, 1.5)：仍无内部路缘或叠面。
  const start = await groundToScreen(page, 0, 0);
  const end = await groundToScreen(page, 1.5, 1.5);
  await page.mouse.move(start.clientX, start.clientY);
  await page.mouse.down();
  await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
  await page.mouse.up();
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');

  const dragged = await ownerSnapshot(page, ROAD_OWNER);
  expectSingleContinuousSurface(dragged!);
  expect(dragged!.children.map((child) => child.geometryUuid))
    .not.toEqual(baseline!.children.map((child) => child.geometryUuid));

  // 撤销：画面回到拖动前内容；重做：回到拖动后内容。
  await page.keyboard.press('Control+z');
  await waitForSettled(page);
  const undone = await ownerSnapshot(page, ROAD_OWNER);
  expect(contentFingerprint(undone!)).toEqual(contentFingerprint(baseline!));
  await page.keyboard.press('Control+y');
  await waitForSettled(page);
  const redone = await ownerSnapshot(page, ROAD_OWNER);
  expect(contentFingerprint(redone!)).toEqual(contentFingerprint(dragged!));

  // 道路连通网络是唯一生成 owner：没有区域被连带重算。
  expect(await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys())).toEqual([ROAD_OWNER]);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('width edit recomputes the network and near/mid screenshots capture the crossing', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await drawCross(page);

  // 选中水平路后在右栏编辑宽度：2 → 3，路网整体重算。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const onLine = await groundToScreen(page, 5, 0);
  await page.mouse.click(onLine.clientX, onLine.clientY);
  const widthField = page.getByRole('spinbutton', { name: '道路宽度' });
  await expect(widthField).toHaveValue('2');
  const [ROAD_OWNER] = await roadOwnerKeys(page);
  const before = await ownerSnapshot(page, ROAD_OWNER);
  await widthField.fill('3');
  const settled = await waitForSettled(page);
  const last = settled[settled.length - 1]!;
  expect(`${last.owner.kind}:${last.owner.id}`).toBe(ROAD_OWNER);
  expect(last.status).toBe('ready');
  const after = await ownerSnapshot(page, ROAD_OWNER);
  expect(after!.children.map((child) => child.geometryUuid))
    .not.toEqual(before!.children.map((child) => child.geometryUuid));
  expectSingleContinuousSurface(after!);

  // 恢复 2m 并截图（近景/中景）。
  await widthField.fill('2');
  await waitForSettled(page);
  const focus = async (min: [number, number, number], max: [number, number, number]) => {
    await page.evaluate(({ min: lo, max: hi }) => {
      (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds(lo, hi);
    }, { min, max });
    await page.waitForTimeout(800);
  };
  await focus([-11, 0, -11], [11, 1, 11]);
  await page.screenshot({ path: 'docs/acceptance/stage1/road-cross-near.png', animations: 'disabled' });
  await focus([-30, 0, -26], [30, 4, 26]);
  await page.screenshot({ path: 'docs/acceptance/stage1/road-cross-mid.png', animations: 'disabled' });

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
