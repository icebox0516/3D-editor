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
};

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

const storeModulePath = '/src/state/editorStore.ts';

type StoreSnapshot = {
  regionId: string | null;
  category: string | null;
  preset: string | null;
  params: Record<string, number | undefined>;
  generation: Record<string, { status: string; message?: string; elapsedMs?: number }>;
};

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    const region = state.project.regions[0];
    return {
      regionId: region?.id ?? null,
      category: region?.category ?? null,
      preset: region?.preset ?? null,
      params: region?.params as Record<string, number | undefined>,
      generation: state.generation,
    };
  }, storeModulePath);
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
async function drawRegionAsCategory(page: Page, category: 'grass' | 'water') {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption(category);
  await expect.poll(async () => (await generationLog(page)).length, { timeout: 60_000 })
    .toBeGreaterThanOrEqual(1);
  const store = await readStore(page);
  expect(store.regionId).not.toBeNull();
  return { ownerKey: `region:${store.regionId}` };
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

/**
 * 内容指纹：确定性生成下同源快照逐位一致；uuid 每次重建必变不参与比较，
 * 几何内容以包围盒承载（预设/参数差异反映在几何形状上）。
 */
function contentFingerprint(snapshot: SceneSnapshot): Array<{ type: string; supportSurface: boolean; bounds: string }> {
  return snapshot.children.map((child) => ({
    type: child.type,
    supportSurface: child.supportSurface,
    bounds: (child.bounds ?? [0, 0, 0, 0, 0, 0]).map((value) => value.toFixed(5)).join(','),
  }));
}

async function waitForRenderedFrame(page: Page): Promise<void> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
}

test('grass generates immediately on category select, presets recompute in place, undulation adjustable, undo/redo covers preset change', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  const { ownerKey } = await drawRegionAsCategory(page, 'grass');

  // 选类别即生成：默认预设 maintained-lawn，草皮 Mesh 是支撑面。
  await waitForSettled(page);
  const store = await readStore(page);
  expect(store.category).toBe('grass');
  expect(store.preset).toBe('maintained-lawn');
  expect(store.generation[ownerKey]?.status).toBe('ready');
  const snapshot = await ownerSnapshot(page, ownerKey);
  expect(snapshot).not.toBeNull();
  expect(snapshot!.children).toHaveLength(1);
  expect(snapshot!.children[0]!.type).toBe('Mesh');
  expect(snapshot!.children[0]!.supportSurface).toBe(true);

  // 渐进点亮：类别下拉只含已注册类别（未分类＋草地/花坛/水面/广场〔Task 5〕＋停车场〔Task 11〕）。
  const options = await page.getByRole('combobox', { name: '区域类别' })
    .locator('option').evaluateAll((elements) => elements.map((option) => (option as HTMLOptionElement).value));
  expect(options).toEqual(['', 'grass', 'flowerbed', 'water', 'plaza', 'parking']);

  // 换预设原位重算：自然草地（默认起伏 0.05）与养护草坪（0.02）画面不同。
  await page.getByRole('combobox', { name: '区域预设' }).selectOption('natural-meadow');
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).preset).toBe('natural-meadow');
  const naturalSnapshot = await ownerSnapshot(page, ownerKey);
  expect(contentFingerprint(naturalSnapshot!)).not.toEqual(contentFingerprint(snapshot!));
  expect((await readStore(page)).generation[ownerKey]?.status).toBe('ready');

  // 撤销/重做覆盖预设变更：撤销回到养护草坪（画面与基线逐位一致），重做回到自然草地。
  await page.getByRole('combobox', { name: '区域预设' }).blur();
  await page.keyboard.press('Control+z');
  const undone = await waitForSettled(page);
  for (const entry of undone) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).preset).toBe('maintained-lawn');
  expect(contentFingerprint((await ownerSnapshot(page, ownerKey))!))
    .toEqual(contentFingerprint(snapshot!));
  await page.keyboard.press('Control+y');
  const redone = await waitForSettled(page);
  for (const entry of redone) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).preset).toBe('natural-meadow');
  expect(contentFingerprint((await ownerSnapshot(page, ownerKey))!))
    .toEqual(contentFingerprint(naturalSnapshot!));

  // 起伏参数可调：0.03 触发原位重算，画面变化且 ready。
  await page.getByRole('spinbutton', { name: '草地起伏' }).fill('0.03');
  const paramSettled = await waitForSettled(page);
  for (const entry of paramSettled) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).params.undulation).toBeCloseTo(0.03, 10);
  expect(contentFingerprint((await ownerSnapshot(page, ownerKey))!))
    .not.toEqual(contentFingerprint(naturalSnapshot!));

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('water generates basin plus surface, hard shoreline preset and depth param recompute, near view screenshot', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  const { ownerKey } = await drawRegionAsCategory(page, 'water');

  // 自然驳岸默认：盆体 Mesh＋水面 Mesh，均非支撑面（水面不可落资产）。
  await waitForSettled(page);
  const store = await readStore(page);
  expect(store.category).toBe('water');
  expect(store.preset).toBe('natural-shoreline');
  expect(store.generation[ownerKey]?.status).toBe('ready');
  const snapshot = await ownerSnapshot(page, ownerKey);
  expect(snapshot).not.toBeNull();
  expect(snapshot!.children).toHaveLength(2);
  expect(snapshot!.children.every((child) => child.type === 'Mesh')).toBe(true);
  expect(snapshot!.children.filter((child) => child.supportSurface)).toHaveLength(0);

  // 换硬质驳岸：直壁收边，画面重算。
  await page.getByRole('combobox', { name: '区域预设' }).selectOption('hard-shoreline');
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).preset).toBe('hard-shoreline');
  const hardSnapshot = await ownerSnapshot(page, ownerKey);
  expect(contentFingerprint(hardSnapshot!)).not.toEqual(contentFingerprint(snapshot!));

  // 撤销回自然驳岸：画面恢复（撤销覆盖预设变更）。
  await page.getByRole('combobox', { name: '区域预设' }).blur();
  await page.keyboard.press('Control+z');
  const undone = await waitForSettled(page);
  for (const entry of undone) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).preset).toBe('natural-shoreline');
  expect(contentFingerprint((await ownerSnapshot(page, ownerKey))!))
    .toEqual(contentFingerprint(snapshot!));

  // 下沉深度可调：0.5 触发原位重算且 ready。
  await page.getByRole('spinbutton', { name: '水面下沉深度' }).fill('0.5');
  const paramSettled = await waitForSettled(page);
  for (const entry of paramSettled) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).params.depth).toBeCloseTo(0.5, 10);
  expect((await readStore(page)).generation[ownerKey]?.status).toBe('ready');
  expect(contentFingerprint((await ownerSnapshot(page, ownerKey))!))
    .not.toEqual(contentFingerprint(snapshot!));

  // 水面近景截图留档（固定机位对焦盆体范围）。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const waterMin: [number, number, number] = [-6.5, -0.6, -4.5];
  const waterMax: [number, number, number] = [6.5, 0.4, 4.5];
  await page.evaluate(({ min, max }) => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds(min, max);
  }, { min: waterMin, max: waterMax });
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage2/task-4-water-near.png', animations: 'disabled' });

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('grass near view screenshot for acceptance archive', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  const { ownerKey } = await drawRegionAsCategory(page, 'grass');
  await waitForSettled(page);
  expect((await readStore(page)).generation[ownerKey]?.status).toBe('ready');

  await page.getByRole('button', { name: '选择', exact: true }).click();
  const grassMin: [number, number, number] = [-6.5, 0, -4.5];
  const grassMax: [number, number, number] = [6.5, 0.4, 4.5];
  await page.evaluate(({ min, max }) => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds(min, max);
  }, { min: grassMin, max: grassMax });
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage2/task-4-grass-near.png', animations: 'disabled' });

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
