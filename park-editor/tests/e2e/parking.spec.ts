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
  waitForFrame(): void;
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

/** 画一个 30×20 停车场区域并选择 parking 类别（选类别即生成——默认沥青划线）。 */
async function drawParkingRegion(page: Page) {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-15, -10], [15, -10], [15, 10], [-15, 10]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('parking');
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

async function waitForRenderedFrame(page: Page): Promise<void> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
}

test('parking generates asphalt markings by default, paving-only disables them, params drive stats, degrade hint appears, undo/redo covers preset', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  const { ownerKey } = await drawParkingRegion(page);

  // 选类别即生成：默认预设 asphalt-marked＝铺装面（支撑面）＋白色标线（非支撑）。
  await waitForSettled(page);
  const store = await readStore(page);
  expect(store.category).toBe('parking');
  expect(store.preset).toBe('asphalt-marked');
  expect(store.generation[ownerKey]?.status).toBe('ready');
  const markedSnapshot = await ownerSnapshot(page, ownerKey);
  expect(markedSnapshot).not.toBeNull();
  expect(markedSnapshot!.children).toHaveLength(2);
  expect(markedSnapshot!.children.every((child) => child.type === 'Mesh')).toBe(true);
  const supportChildren = markedSnapshot!.children.filter((child) => child.supportSurface);
  expect(supportChildren).toHaveLength(1);

  // 渐进点亮：类别下拉含停车场（五类全量点亮，Task 11）。
  const options = await page.getByRole('combobox', { name: '区域类别' })
    .locator('option').evaluateAll((elements) => elements.map((option) => (option as HTMLOptionElement).value));
  expect(options).toContain('parking');

  // 车位统计面板（主线程纯函数推导，与 Worker 同源）：30×20 默认边距 0.5
  // → 内缩 29×19 → 90° 双排模块 17m → 1 模块；29/2.5＝11.6 → 每排 11 位。
  await expect(page.getByTestId('parking-stats-stalls')).toHaveText('22');
  await expect(page.getByTestId('parking-stats-rows')).toHaveText('2');
  await expect(page.getByTestId('parking-stats-aisles')).toHaveText('1');
  await expect(page.getByTestId('parking-stats-hint')).toHaveCount(0);

  // 沥青划线近景截图留档（固定机位对焦区域范围）。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  await page.evaluate(({ min, max }) => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds(min, max);
  }, {
    min: [-15.5, 0, -10.5] as [number, number, number],
    max: [15.5, 0.3, 10.5] as [number, number, number],
  });
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage2/task-11-parking-marked.png', animations: 'disabled' });

  // 切仅铺装：标线关闭（只余铺装面），原位重算。
  await page.getByRole('combobox', { name: '区域预设' }).selectOption('paving-only');
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).preset).toBe('paving-only');
  const pavingSnapshot = await ownerSnapshot(page, ownerKey);
  expect(pavingSnapshot!.children).toHaveLength(1);
  expect(pavingSnapshot!.children[0]!.supportSurface).toBe(true);
  // 统计不变（布局与预设无关）。
  await expect(page.getByTestId('parking-stats-stalls')).toHaveText('22');
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage2/task-11-parking-paving-only.png', animations: 'disabled' });

  // 撤销回沥青划线：标线恢复（撤销覆盖预设变更）。
  await page.getByRole('combobox', { name: '区域预设' }).blur();
  await page.keyboard.press('Control+z');
  const undone = await waitForSettled(page);
  for (const entry of undone) expect(entry.status).not.toBe('failed');
  expect((await ownerSnapshot(page, ownerKey))!.children).toHaveLength(2);

  // 调角度 60°：双排模块 2×6.0131+6＝18.03m ≤ 19 → 1 模块；29/4.915＝5.9 →
  // 每排 5 位＝10 位；统计随参数即时变化。
  await page.getByRole('combobox', { name: '停车角度' }).selectOption('60');
  await expect(page.getByTestId('parking-stats-stalls')).toHaveText('10');
  const angleSettled = await waitForSettled(page);
  for (const entry of angleSettled) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).params.parkingAngle).toBe(60);
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage2/task-11-parking-60deg.png', animations: 'disabled' });

  // 切单排：模块 6.0131+6＝12.01m → 1 模块 1 排＝5 位。
  await page.getByRole('combobox', { name: '停车排布' }).selectOption('1');
  await expect(page.getByTestId('parking-stats-stalls')).toHaveText('5');
  await expect(page.getByTestId('parking-stats-rows')).toHaveText('1');
  const rowsSettled = await waitForSettled(page);
  for (const entry of rowsSettled) expect(entry.status).not.toBe('failed');
  expect((await readStore(page)).params.parkingRows).toBe(1);

  // 降级提示：通道宽 10m → 双排要求 22.03m＞19m 放不下 → 零车位＋提示出现。
  await page.getByRole('combobox', { name: '停车排布' }).selectOption('2');
  await page.getByRole('spinbutton', { name: '通道宽' }).fill('10');
  await expect(page.getByTestId('parking-stats-stalls')).toHaveText('0');
  await expect(page.getByTestId('parking-stats-hint')).toBeVisible();
  expect((await readStore(page)).params.aisleWidth).toBeCloseTo(10, 10);
  const degradeSettled = await waitForSettled(page);
  for (const entry of degradeSettled) expect(entry.status).not.toBe('failed');
  // 零车位时标线空集：场景侧 asphalt-marked 也只余铺装面单件（评审处置④）。
  const degradedSnapshot = await ownerSnapshot(page, ownerKey);
  expect(degradedSnapshot!.children).toHaveLength(1);
  expect(degradedSnapshot!.children[0]!.supportSurface).toBe(true);
  // 折叠底部资产库，让提示与统计进入截图视口后留档。
  await page.getByRole('button', { name: '收起资产库' }).click();
  await page.getByTestId('parking-stats-hint').scrollIntoViewIfNeeded();
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage2/task-11-parking-degraded.png', animations: 'disabled' });

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('parking near view screenshot of angled stalls for acceptance archive', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  const { ownerKey } = await drawParkingRegion(page);
  await waitForSettled(page);
  expect((await readStore(page)).generation[ownerKey]?.status).toBe('ready');

  // 平行停车近景（默认 30×20 双排平行＝10 位）留档。
  await page.getByRole('combobox', { name: '停车角度' }).selectOption('0');
  await expect(page.getByTestId('parking-stats-stalls')).toHaveText('10');
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  await page.getByRole('button', { name: '选择', exact: true }).click();
  await page.evaluate(({ min, max }) => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds(min, max);
  }, {
    min: [-15.5, 0, -10.5] as [number, number, number],
    max: [15.5, 0.3, 10.5] as [number, number, number],
  });
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage2/task-11-parking-parallel.png', animations: 'disabled' });

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
