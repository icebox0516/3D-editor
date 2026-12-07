import { expect, test, type Page } from '@playwright/test';

/**
 * 计划 Task 10 Step 3 定向 e2e：轮廓边线转路径快照。
 * - 交互链路：区域选中 →「边线转围墙/绿篱」入口 → 点选起止边 → 偏移/开口
 *   滑杆实时预览 → 确认建独立可编辑路径快照；
 * - 预览态不改设计源（paths 空、revision 不动、区域轮廓不变）；
 * - 确认才建路径：全外环→闭合围墙（首尾相接）、局部边链→开放绿篱；开口切分
 *   多段＝一条命令一次可撤销；
 * - 源区域不变、源轮廓后续修改（顶点拖动）不联动快照；
 * - Esc/取消清态无命令；截图归档（预览/开口/成相）供人工判读。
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

type TestWindow = Window & {
  __PARK_EDITOR_DEV__?: {
    groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
    focusBounds(min: [number, number, number], max: [number, number, number]): void;
    waitForFrame(): Promise<number>;
  };
  __parkDev?: {
    generationLog(): GenerationLogEntry[];
    ownerSnapshot(ownerKey: string): { groupUuid: string; children: unknown[] } | null;
    cacheKeys(): string[];
  };
};

const storeModulePath = '/src/state/editorStore.ts';

type StoreSnapshot = {
  revision: number;
  undoCount: number;
  regions: Array<{ id: string; outline: Array<{ x: number; y: number }> }>;
  paths: Array<{
    id: string;
    category: string;
    preset: string;
    width: number;
    height?: number;
    density?: number;
    points: Array<{ x: number; y: number }>;
  }>;
  edgeReuse: unknown;
};

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      revision: state.revision,
      undoCount: state.undoStack.length,
      regions: state.project.regions.map((region) => ({ id: region.id, outline: region.outline })),
      paths: state.project.paths.map((entry) => ({
        id: entry.id, category: entry.category, preset: entry.preset,
        width: entry.params.width, height: entry.params.height, density: entry.params.density,
        points: entry.points,
      })),
      edgeReuse: state.edgeReuse,
    };
  }, storeModulePath);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => Boolean((window as TestWindow).__parkDev)).catch(() => false),
    { timeout: 60_000 },
  ).toBe(true);
}

async function groundToScreen(page: Page, x: number, y: number) {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `设计点 (${x}, ${y}) 必须投影进取景口`).not.toBeNull();
  return screen!;
}

async function waitForRenderedFrame(page: Page): Promise<void> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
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
  return page.evaluate(() => (window as TestWindow).__parkDev!.generationLog());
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

async function focusAndShoot(
  page: Page, min: [number, number, number], max: [number, number, number], path: string,
) {
  await page.evaluate(({ min: lo, max: hi }) => {
    (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds(lo, hi);
  }, { min, max });
  await waitForRenderedFrame(page);
  await page.screenshot({ path, animations: 'disabled' });
}

/** React 受控 range 滑杆设值（原生 setter ＋ input 事件触发 onChange）。 */
async function setRangeValue(page: Page, label: string, value: number): Promise<void> {
  await page.evaluate(({ label: name, value: next }) => {
    const input = document.querySelector(`input[aria-label="${name}"]`) as HTMLInputElement | null;
    if (!input) throw new Error(`滑杆不存在：${name}`);
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
    setter.call(input, String(next));
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }, { label, value });
}

/** 绘制矩形区域（四角点＋Enter），完成后自动选中新区域。 */
async function drawRectangleRegion(page: Page, corners: ReadonlyArray<[number, number]>): Promise<void> {
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  for (const [x, y] of corners) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
}

/** 视口点选区域内部选中区域（回选择工具后点击）。 */
async function selectRegionAt(page: Page, x: number, y: number): Promise<void> {
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const screen = await groundToScreen(page, x, y);
  await page.mouse.click(screen.clientX, screen.clientY);
}

/** 点击轮廓边中点（边 i 起点→终点）。 */
async function clickEdgeMidpoint(page: Page, a: [number, number], b: [number, number]): Promise<void> {
  const screen = await groundToScreen(page, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  await page.mouse.click(screen.clientX, screen.clientY);
}

/** 拖动区域顶点手柄 from → to（真实鼠标手势提交顶点命令）。 */
async function dragVertex(page: Page, from: [number, number], to: [number, number]): Promise<void> {
  const a = await groundToScreen(page, from[0], from[1]);
  const b = await groundToScreen(page, to[0], to[1]);
  await page.mouse.move(a.clientX, a.clientY);
  await page.mouse.down();
  await page.mouse.move(b.clientX, b.clientY, { steps: 6 });
  await page.mouse.up();
}

const SQUARE: ReadonlyArray<[number, number]> = [[-6, -4], [6, -4], [6, 4], [-6, 4]];

test('full outer ring becomes a closed wall snapshot; preview keeps the design source untouched; undo/redo; source outline edits never sync', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  // 矩形区域（12×8）→ 自动选中 → 区域属性面出现「边线转路径」入口。
  await drawRectangleRegion(page, SQUARE);
  await expect(page.getByTestId('region-fields')).toBeVisible();
  await page.getByTestId('edge-reuse-wall').click();
  await expect(page.getByTestId('edge-reuse-fields')).toBeVisible();
  await expect(page.getByTestId('edge-reuse-status')).toHaveText('全外环（闭合）');

  // Esc 取消清态无命令；区域保持选中可再次进入。
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('edge-reuse-fields')).toHaveCount(0);
  let store = await readStore(page);
  expect(store.paths).toHaveLength(0);
  expect(store.undoCount).toBe(1); // 仅绘制区域本身
  await page.getByTestId('edge-reuse-wall').click();
  await expect(page.getByTestId('edge-reuse-fields')).toBeVisible();

  // 预览态纯度基线：滑杆调整偏移/开口后设计源零变化（paths 空、revision 不动）。
  const baseline = await readStore(page);
  await setRangeValue(page, '偏移距离', 1);
  await setRangeValue(page, '开口宽度', 0);
  await waitForRenderedFrame(page);
  store = await readStore(page);
  expect(store.paths).toHaveLength(0);
  expect(store.undoCount).toBe(baseline.undoCount);
  expect(store.revision).toBe(baseline.revision);
  expect(store.regions[0]!.outline).toEqual(baseline.regions[0]!.outline);
  await focusAndShoot(page, [-9, 0, -7], [9, 3.5, 7], 'docs/acceptance/stage2/task-10-preview-ring-offset.png');

  // 确认＝1 条闭合围墙路径（全外环内缩 1 → ±5/±3 环、首尾相接）＋墙体生成。
  await page.getByTestId('edge-reuse-confirm').click();
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths).toHaveLength(1);
  expect(store.edgeReuse).toBeNull();
  expect(store.undoCount).toBe(baseline.undoCount + 1);
  const wall = store.paths[0]!;
  expect(wall.category).toBe('wall');
  expect(wall.preset).toBe('solid-wall');
  expect(wall.points.length).toBeGreaterThanOrEqual(5);
  const first = wall.points[0]!;
  const last = wall.points[wall.points.length - 1]!;
  expect(last).toEqual(first);
  const xs = wall.points.map((point) => point.x);
  const ys = wall.points.map((point) => point.y);
  expect(Math.min(...xs)).toBeCloseTo(-5, 2);
  expect(Math.max(...xs)).toBeCloseTo(5, 2);
  expect(Math.min(...ys)).toBeCloseTo(-3, 2);
  expect(Math.max(...ys)).toBeCloseTo(3, 2);
  const wallOwner = `path-network:wall:${wall.id}`;
  const snapshot = await page.evaluate(
    (key) => (window as TestWindow).__parkDev!.ownerSnapshot(key), wallOwner,
  );
  expect(snapshot).not.toBeNull();
  await focusAndShoot(page, [-9, 0, -7], [9, 3.5, 7], 'docs/acceptance/stage2/task-10-wall-closed.png');

  // 撤销一次＝路径消失、区域原样；重做＝路径回来且生成恢复。
  await page.keyboard.press('Control+z');
  store = await readStore(page);
  expect(store.paths).toHaveLength(0);
  expect(store.regions[0]!.outline).toEqual(baseline.regions[0]!.outline);
  await page.keyboard.press('Control+y');
  await waitForSettled(page);
  store = await readStore(page);
  expect(store.paths).toHaveLength(1);
  const snapshotPoints = JSON.stringify(store.paths[0]!.points);

  // 源轮廓后续修改（拖动顶点 (6,4)→(8,6)）不联动快照：区域变、路径点恒等。
  await selectRegionAt(page, 0, 0);
  await expect(page.getByTestId('region-fields')).toBeVisible();
  await dragVertex(page, [6, 4], [8, 6]);
  store = await readStore(page);
  expect(JSON.stringify(store.paths[0]!.points)).toBe(snapshotPoints);
  // 顶点拖动与绘制落点均有射线投影亚毫米噪声：按分量断言（其余顶点原位）。
  const outline = store.regions[0]!.outline;
  expect(outline.length).toBe(4);
  expect(outline[2]!.x).toBeCloseTo(8, 3);
  expect(outline[2]!.y).toBeCloseTo(6, 3);
  expect(outline[0]!.x).toBeCloseTo(-6, 3);
  expect(outline[1]!.y).toBeCloseTo(-4, 3);
  expect(outline[3]!.y).toBeCloseTo(4, 3);
  await focusAndShoot(page, [-10, 0, -8], [10, 3.5, 8], 'docs/acceptance/stage2/task-10-source-edit-no-sync.png');

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('partial edge chain with outer offset and one opening becomes two hedge paths in a single undoable command', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  await drawRectangleRegion(page, SQUARE);
  await selectRegionAt(page, 0, 0);
  await expect(page.getByTestId('region-fields')).toBeVisible();
  await page.getByTestId('edge-reuse-hedge').click();
  await expect(page.getByTestId('edge-reuse-fields')).toBeVisible();

  // 点选起止边：边 0（底边）→ 边 1（右边）＝L 形开放链。
  await clickEdgeMidpoint(page, SQUARE[0]!, SQUARE[1]!);
  await expect(page.getByTestId('edge-reuse-status')).toContainText('边 0');
  await clickEdgeMidpoint(page, SQUARE[1]!, SQUARE[2]!);
  await expect(page.getByTestId('edge-reuse-status')).toContainText('边 1');

  // 偏移侧＝外侧、偏移 0.5、开口宽 3（位置 50%）：预览期设计源零变化。
  const baseline = await readStore(page);
  await page.getByRole('combobox', { name: '偏移侧' }).selectOption('outer');
  await setRangeValue(page, '偏移距离', 0.5);
  await setRangeValue(page, '开口宽度', 3);
  await setRangeValue(page, '开口位置', 50);
  await waitForRenderedFrame(page);
  let store = await readStore(page);
  expect(store.paths).toHaveLength(0);
  expect(store.revision).toBe(baseline.revision);
  await focusAndShoot(page, [-9, 0, -7], [10, 3.5, 8], 'docs/acceptance/stage2/task-10-preview-chain-opening.png');

  // 确认＝2 条开放绿篱路径（开口切分）、同一条命令；两绿篱 owner 均就绪。
  await page.getByTestId('edge-reuse-confirm').click();
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  store = await readStore(page);
  expect(store.paths).toHaveLength(2);
  expect(store.undoCount).toBe(baseline.undoCount + 1);
  for (const path of store.paths) {
    expect(path.category).toBe('hedge');
    expect(path.preset).toBe('formal-hedge');
    expect(path.points[0]!).not.toEqual(path.points[path.points.length - 1]!);
  }
  const owners = store.paths.map((path) => `path-network:hedge:${path.id}`).sort();
  const cache = (await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys())).sort();
  expect(cache).toEqual(expect.arrayContaining(owners));
  await focusAndShoot(page, [-9, 0, -7], [10, 2.5, 8], 'docs/acceptance/stage2/task-10-hedge-open-split.png');

  // 撤销一次＝两段同时消失（一条命令）；区域不变；重做恢复两段。
  await page.keyboard.press('Control+z');
  store = await readStore(page);
  expect(store.paths).toHaveLength(0);
  expect(store.regions).toHaveLength(1);
  await page.keyboard.press('Control+y');
  await waitForSettled(page);
  store = await readStore(page);
  expect(store.paths).toHaveLength(2);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
