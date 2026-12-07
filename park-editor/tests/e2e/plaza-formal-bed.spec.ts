import { expect, test, type Page } from '@playwright/test';

/**
 * 计划 Task 5 Step 4 定向 e2e：广场四预设切换原位重算；formal-bed 与
 * natural-mixed 并排差分截图；两新资产（萱草/麦冬，Task 5a 迁移）卡片放置/
 * 变换（消费 Task 2 既有卡片基建）。广场铺装格线在 shader 内程序化生成
 * （格线入 shader、UV 按世界坐标）——GLSL 编译失败会以 console error 暴露，
 * 由本 spec 的零 console 错误断言承接；各预设近景截图归档供人工判读。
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
};

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
  waitForFrame(): void;
};

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

const storeModulePath = '/src/state/editorStore.ts';

type StoreSnapshot = {
  regionIds: string[];
  category: string | null;
  preset: string | null;
  params: Record<string, number | undefined>;
  paramsById: Record<string, Record<string, number | undefined>>;
  assets: Array<{ id: string; assetId: string; preset: string; position: [number, number, number] }>;
  generation: Record<string, { status: string; message?: string; elapsedMs?: number }>;
};

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    const region = state.project.regions[0];
    const paramsById: Record<string, Record<string, number | undefined>> = {};
    for (const entry of state.project.regions) {
      paramsById[entry.id] = entry.params as Record<string, number | undefined>;
    }
    return {
      regionIds: state.project.regions.map((entry) => entry.id),
      category: region?.category ?? null,
      preset: region?.preset ?? null,
      params: (region?.params ?? {}) as Record<string, number | undefined>,
      paramsById,
      assets: state.project.assets.map((asset) => ({
        id: asset.id, assetId: asset.assetId, preset: asset.preset, position: asset.position,
      })),
      generation: state.generation,
    };
  }, storeModulePath);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!(window as TestWindow).__parkDev),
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

async function drawRegionByClicks(page: Page, points: ReadonlyArray<[number, number]>) {
  for (const point of points.slice(0, -1)) {
    const screen = await groundToScreen(page, point[0], point[1]);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = points[points.length - 1]!;
  const screen = await groundToScreen(page, last[0], last[1]);
  await page.mouse.dblclick(screen.clientX, screen.clientY);
}

/** 画一个 12×8 区域并选择给定类别（选类别即生成——预设自动取目录默认）。 */
async function drawRegionAsCategory(page: Page, category: 'plaza' | 'flowerbed') {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption(category);
  await expect.poll(async () => (await generationLog(page)).length, { timeout: 60_000 })
    .toBeGreaterThanOrEqual(1);
  const store = await readStore(page);
  expect(store.regionIds).toHaveLength(1);
  return { ownerKey: `region:${store.regionIds[0]}` };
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

/** 内容指纹（确定性生成下同源快照逐位一致；uuid 不参与比较）。 */
function contentFingerprint(snapshot: SceneSnapshot): Array<{ type: string; supportSurface: boolean; instanceMatrix: number[] }> {
  return snapshot.children.map((child) => ({
    type: child.type,
    supportSurface: child.supportSurface,
    instanceMatrix: child.instanceMatrix,
  }));
}

async function waitForRenderedFrame(page: Page): Promise<void> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
}

test('plaza generates paving plus curb, four presets recompute in place, undo covers preset change, near screenshots', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  const { ownerKey } = await drawRegionAsCategory(page, 'plaza');

  // 选类别即生成：默认预设 concrete（混凝土），铺装 Mesh 是支撑面、收边不是。
  await waitForSettled(page);
  const store = await readStore(page);
  expect(store.category).toBe('plaza');
  expect(store.preset).toBe('concrete');
  expect(store.generation[ownerKey]?.status).toBe('ready');
  const snapshot = await ownerSnapshot(page, ownerKey);
  expect(snapshot).not.toBeNull();
  expect(snapshot!.children).toHaveLength(2);
  expect(snapshot!.children.every((child) => child.type === 'Mesh')).toBe(true);
  expect(snapshot!.children.filter((child) => child.supportSurface)).toHaveLength(1);

  // 混凝土近景截图（格线入 shader——近景判读 3m 大格分格与收边）。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const focusCorner = async () => {
    await page.evaluate(() => {
      (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds([2.2, 0, 0.4], [6.6, 0.5, 4.6]);
    });
    await waitForRenderedFrame(page);
  };
  await focusCorner();
  await page.screenshot({ path: 'docs/acceptance/stage2/task-5-plaza-concrete.png', animations: 'disabled' });

  // 四预设切换原位重算：铺装几何同构（预设差异在材质 shader），每档 ready 无失败。
  // 材质差异以截图归档（快照指纹只含几何/实例，跨预设恒等是预期）。
  const presetShots: ReadonlyArray<[string, string]> = [
    ['permeable-brick', 'task-5-plaza-permeable-brick.png'],
    ['stone', 'task-5-plaza-stone.png'],
    ['asphalt', 'task-5-plaza-asphalt.png'],
  ];
  for (const [preset, shot] of presetShots) {
    await page.getByRole('combobox', { name: '区域预设' }).selectOption(preset);
    const settled = await waitForSettled(page);
    for (const entry of settled) expect(entry.status).not.toBe('failed');
    expect((await readStore(page)).preset).toBe(preset);
    expect((await readStore(page)).generation[ownerKey]?.status).toBe('ready');
    expect(contentFingerprint((await ownerSnapshot(page, ownerKey))!))
      .toEqual(contentFingerprint(snapshot!));
    await focusCorner();
    await page.screenshot({ path: `docs/acceptance/stage2/${shot}`, animations: 'disabled' });
  }

  // 撤销覆盖预设变更：一路撤销回 concrete（首档），画面与基线逐位一致。
  await page.getByRole('combobox', { name: '区域预设' }).blur();
  for (let step = 0; step < presetShots.length; step += 1) await page.keyboard.press('Control+z');
  const undone = await waitForSettled(page);
  for (const entry of undone) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).preset).toBe('concrete');
  expect(contentFingerprint((await ownerSnapshot(page, ownerKey))!))
    .toEqual(contentFingerprint(snapshot!));

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('formal-bed rows differ from natural-mixed, row spacing param recomputes, side-by-side screenshots', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);

  // 左：自然混植（花坛默认预设）。
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-13, -4], [-1, -4], [-1, 4], [-13, 4]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
  await expect.poll(async () => (await generationLog(page)).length, { timeout: 60_000 })
    .toBeGreaterThanOrEqual(1);
  const naturalOwner = (await readStore(page)).regionIds[0]!;

  // 右：规则花坛（formal-bed——萱草行列＋麦冬镶边＋硬质石缘）。
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[1, -4], [13, -4], [13, 4], [1, 4]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
  await expect.poll(async () => (await generationLog(page)).length, { timeout: 60_000 })
    .toBeGreaterThanOrEqual(2);
  await page.getByRole('combobox', { name: '区域预设' }).selectOption('formal-bed');
  const formalKey = `region:${(await readStore(page)).regionIds[1]!}`;
  const naturalKey = `region:${naturalOwner}`;

  await waitForSettled(page);
  const store = await readStore(page);
  expect(store.generation[naturalKey]?.status).toBe('ready');
  expect(store.generation[formalKey]?.status).toBe('ready');

  // 散布形态互异：规则行列 vs 自然散布（实例矩阵指纹不同）。
  const plantFingerprint = (snapshot: SceneSnapshot | null) => (snapshot?.children ?? [])
    .filter((child) => child.instanceMatrix.length > 0)
    .map((child) => child.instanceMatrix);
  expect(plantFingerprint(await ownerSnapshot(page, formalKey)))
    .not.toEqual(plantFingerprint(await ownerSnapshot(page, naturalKey)));

  // 并排差分截图（同一取景框内对比：自然散布＋土缘 vs 规则行列＋硬质石缘）。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  await page.evaluate(() => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds([-14, 0, -5], [14, 0.8, 5]);
  });
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage2/task-5-formal-vs-natural.png', animations: 'disabled' });

  // formal-bed 近景（行列＋镶边＋定档石缘判读）。
  await page.evaluate(() => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds([8.2, 0, 0.6], [13.4, 0.7, 4.4]);
  });
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage2/task-5-formal-near.png', animations: 'disabled' });

  // 行距参数可调：0.7 触发原位重算且画面变化（行列更疏）。
  await page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    useEditorStore.getState().setSelection({
      kind: 'region', id: useEditorStore.getState().project.regions[1]!.id,
    });
  }, storeModulePath);
  const beforeSpacing = await ownerSnapshot(page, formalKey);
  await page.getByRole('spinbutton', { name: '花坛行距' }).fill('0.7');
  const spacingSettled = await waitForSettled(page);
  for (const entry of spacingSettled) expect(entry.status).not.toBe('failed');
  const spacedStore = await readStore(page);
  expect(spacedStore.paramsById[spacedStore.regionIds[1]!]!.rowSpacing).toBeCloseTo(0.7, 10);
  expect(spacedStore.generation[formalKey]?.status).toBe('ready');
  expect(plantFingerprint(await ownerSnapshot(page, formalKey)))
    .not.toEqual(plantFingerprint(beforeSpacing));

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('new herb assets (hemerocallis/ophiopogon) place from library cards onto plaza paving and transform', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  const { ownerKey } = await drawRegionAsCategory(page, 'plaza');
  await waitForSettled(page);
  expect((await readStore(page)).generation[ownerKey]?.status).toBe('ready');

  // 两新资产卡片在库（Task 2 卡片基建消费 catalog——萱草/麦冬三档声明）。
  const drawer = page.getByTestId('asset-drawer');
  await expect(drawer.getByRole('button', { name: '萱草', exact: true })).toBeVisible();
  await expect(drawer.getByRole('button', { name: '麦冬', exact: true })).toBeVisible();

  // 卡上选 foliage 预设 → 点卡片进入放置工具（携带所选预设）。
  await drawer.getByTestId('asset-preset-asset_herb_hemerocallis').selectOption('foliage');
  await drawer.getByRole('button', { name: '萱草', exact: true }).click();
  const placing = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return { tool: state.tool, assetId: state.placingAssetId, preset: state.placingAssetPreset };
  }, storeModulePath);
  expect(placing.tool).toBe('place-asset');
  expect(placing.assetId).toBe('asset_herb_hemerocallis');
  expect(placing.preset).toBe('foliage');

  // 视口单击广场中心放置：落点在铺装支撑面（y＝铺装顶面 0.06）。
  const spot = await groundToScreen(page, 0, 0);
  await page.mouse.move(spot.clientX, spot.clientY);
  await page.mouse.click(spot.clientX, spot.clientY);
  await expect.poll(async () => {
    const store = await readStore(page);
    return store.assets.length === 1 ? 'placed' : 'pending';
  }, { timeout: 60_000 }).toBe('placed');
  let store = await readStore(page);
  expect(store.assets[0]!.assetId).toBe('asset_herb_hemerocallis');
  expect(store.assets[0]!.preset).toBe('foliage');
  expect(store.assets[0]!.position[1]).toBeCloseTo(0.06, 5);
  // 放置落点＝拾取射线命中点（屏幕投影回投，允许亚米级偏差）。
  const placedX = store.assets[0]!.position[0];
  expect(Math.abs(placedX)).toBeLessThan(0.5);

  // 资产 owner 生成收口（三档 lods 单 artifact）。
  await expect.poll(async () => {
    const latest = await readStore(page);
    const entries = Object.entries(latest.generation).filter(([key]) => key.startsWith('asset:'));
    return entries.length === 1 && entries[0]![1].status === 'ready' ? 'ready' : 'pending';
  }, { timeout: 60_000 }).toBe('ready');

  // 变换：属性面位置 X 调整 → 独立资产移动（撤销恢复）。
  await page.getByRole('spinbutton', { name: '资产位置 X' }).fill('1.5');
  store = await readStore(page);
  expect(store.assets[0]!.position[0]).toBeCloseTo(1.5, 5);
  await page.getByRole('spinbutton', { name: '资产位置 X' }).blur();
  await page.keyboard.press('Control+z');
  store = await readStore(page);
  expect(store.assets[0]!.position[0]).toBeCloseTo(placedX, 5);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
