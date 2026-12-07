import { expect, test, type Page } from '@playwright/test';
import type { Vec2 } from '../../src/domain/project';

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  screenToGround(clientX: number, clientY: number): { x: number; y: number } | null;
  /** on-demand 渲染下显式请求一帧并等待其落帧（pointercancel 回滚取证）。 */
  requestFrame(): void;
  waitForFrame(): Promise<number>;
};
type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge };

const storeModulePath = '/src/state/editorStore.ts';

interface RegionStateSnapshot {
  regionCount: number;
  region: {
    id: string; name: string; category: string | null; preset: string | null;
    outline: Vec2[]; params: { density: number; height: number }; layerId: string;
  } | null;
  selection: { kind: string; id: string } | null;
  draft: { points: Vec2[]; errors: string[] } | null;
  undoCount: number;
  /** 命令计数（execute／undo／redo 各加一）：幻影手柄用例据此断言「没有产生命令」。 */
  revision: number;
  tool: string;
}

async function readRegionState(page: Page): Promise<RegionStateSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      regionCount: state.project.regions.length,
      region: state.project.regions[0] ?? null,
      selection: state.selection,
      draft: state.draft,
      undoCount: state.undoStack.length,
      revision: state.revision,
      tool: state.tool,
    };
  }, storeModulePath);
}

async function groundToScreen(page: Page, x: number, y: number): Promise<{ clientX: number; clientY: number }> {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
}

function expectOutline(outline: Vec2[] | undefined, expected: ReadonlyArray<[number, number]>) {
  const actual = outline ?? [];
  expect(actual, 'outline vertex count').toHaveLength(expected.length);
  for (const [index, [x, y]] of expected.entries()) {
    expect(actual[index]!.x).toBeCloseTo(x, 1);
    expect(actual[index]!.y).toBeCloseTo(y, 1);
  }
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

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

// ── 逐像素比较（全仓统一做法·核心块）──────────────────────────────────────────
// 无头 SwiftShader 上确定性大气形态的云通道逐帧不逐位可复现：同机位相邻帧实测差 ≤208 像素、
// 通道差 ≤4，集中在地平线一带（真显卡 0 像素）。整帧 Buffer.equals 在软件渲染下既会误判
// 「不相等」，也让「不相等」靠噪声空过，所以统一按通道差比较。
//   强差异像素＝通道差 > FRAME_NOISE_LEVELS 的像素（实测噪声最大通道差 4，取 2 倍）。
// 实测同状态帧对的强差异像素恒为 0；最小的真实变化是 25 像素／通道差 46（选中区域的顶点预览与轮廓）。
const FRAME_NOISE_LEVELS = 8;

type FrameDifference = { pixels: number; differing: number; strong: number; maxDelta: number };
interface FrameLab {
  difference(urlA: string, urlB: string, noiseLevels: number): Promise<FrameDifference>;
  /** 手势三帧：预览像素＝手势中相对手势前的强差异像素；restored＝其中取消后逐字节回到手势前的个数。 */
  rollback(urlBefore: string, urlDragging: string, urlAfter: string, noiseLevels: number): Promise<{
    previewPixels: number; previewRestored: number; drag: FrameDifference; after: FrameDifference;
  }>;
}
type FrameLabWindow = Window & { __frameLab?: FrameLab };

/** 在给定页面里装一次解码/比较器（createImageBitmap＋OffscreenCanvas，写法同 detach.spec.ts 的 pixelDiff，无新依赖）。 */
async function installFrameLab(page: Page): Promise<void> {
  await page.evaluate(() => {
    const win = window as FrameLabWindow;
    if (win.__frameLab) return;
    const decode = async (url: string) => {
      const bitmap = await createImageBitmap(await (await fetch(url)).blob());
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      const context = canvas.getContext('2d')!;
      context.drawImage(bitmap, 0, 0);
      return context.getImageData(0, 0, bitmap.width, bitmap.height);
    };
    const sameSize = (a: ImageData, b: ImageData) => {
      if (a.width !== b.width || a.height !== b.height) {
        throw new Error(`截图尺寸不一致：${a.width}×${a.height} vs ${b.width}×${b.height}`);
      }
    };
    const deltaAt = (a: ImageData, b: ImageData, index: number) => Math.max(
      Math.abs(a.data[index]! - b.data[index]!),
      Math.abs(a.data[index + 1]! - b.data[index + 1]!),
      Math.abs(a.data[index + 2]! - b.data[index + 2]!),
    );
    const differenceOf = (a: ImageData, b: ImageData, noiseLevels: number): FrameDifference => {
      sameSize(a, b);
      let differing = 0;
      let strong = 0;
      let maxDelta = 0;
      for (let index = 0; index < a.data.length; index += 4) {
        const delta = deltaAt(a, b, index);
        if (delta === 0) continue;
        differing += 1;
        if (delta > noiseLevels) strong += 1;
        if (delta > maxDelta) maxDelta = delta;
      }
      return { pixels: a.width * a.height, differing, strong, maxDelta };
    };
    win.__frameLab = {
      difference: async (urlA, urlB, noiseLevels) => differenceOf(await decode(urlA), await decode(urlB), noiseLevels),
      rollback: async (urlBefore, urlDragging, urlAfter, noiseLevels) => {
        const before = await decode(urlBefore);
        const dragging = await decode(urlDragging);
        const after = await decode(urlAfter);
        sameSize(before, dragging);
        sameSize(before, after);
        // 预览像素的分类单独用噪声级 6：差 > 5 才算预览像素；整帧相等／不同的判定仍用 noiseLevels（8）。
        const previewNoiseLevels = 5;
        let previewPixels = 0;
        let previewRestored = 0;
        for (let index = 0; index < before.data.length; index += 4) {
          if (deltaAt(before, dragging, index) <= previewNoiseLevels) continue;
          previewPixels += 1;
          if (deltaAt(before, after, index) === 0) previewRestored += 1;
        }
        return {
          previewPixels, previewRestored,
          drag: differenceOf(before, dragging, noiseLevels),
          after: differenceOf(before, after, noiseLevels),
        };
      },
    };
  });
}

const pngDataUrl = (png: Buffer): string => `data:image/png;base64,${png.toString('base64')}`;

/** 比较两张截图。page 选主线程空闲的页面：编辑器页（按需出帧、空闲不出帧）或另开的一个空白页。 */
async function frameDifference(page: Page, left: Buffer, right: Buffer): Promise<FrameDifference> {
  await installFrameLab(page);
  return page.evaluate(async ([a, b, noise]) => (window as FrameLabWindow).__frameLab!.difference(a, b, noise),
    [pngDataUrl(left), pngDataUrl(right), FRAME_NOISE_LEVELS] as const);
}

// ── 逐像素比较·谓词「相等」（用到才放；tsc 的 noUnusedLocals 不允许放着不用）──────────
// 差异像素上限：实测噪声最多 208 像素（604,992 的 0.03%），取约 5 倍。
const FRAME_NOISE_PIXELS = 1000;
/** 相等：没有强差异像素，且差异像素不超过 FRAME_NOISE_PIXELS。 */
const visiblyEqual = (difference: FrameDifference): boolean =>
  difference.strong === 0 && difference.differing <= FRAME_NOISE_PIXELS;

// ── 逐像素比较·谓词「不同」（用到才放；tsc 的 noUnusedLocals 不允许放着不用）──────────
// 「画面必须变化」的最低要求：至少 8 个强差异像素（最小的真实变化 25 像素）且最大通道差 ≥ 16（噪声最大 4，真实变化最小 46）。
const FRAME_MIN_VISIBLE_PIXELS = 8;
const FRAME_MIN_VISIBLE_LEVELS = 16;
/** 不同：强差异像素 ≥ FRAME_MIN_VISIBLE_PIXELS 且最大通道差 ≥ FRAME_MIN_VISIBLE_LEVELS。 */
const visiblyDifferent = (difference: FrameDifference): boolean =>
  difference.strong >= FRAME_MIN_VISIBLE_PIXELS && difference.maxDelta >= FRAME_MIN_VISIBLE_LEVELS;

// ── 逐像素比较·手势三帧（只在「取消回滚」类用例里放）──────────────────────────────────
/** 预览像素（手势中相对手势前的强差异像素）在取消后必须逐字节回到手势前。 */
async function previewRollback(page: Page, before: Buffer, dragging: Buffer, after: Buffer) {
  await installFrameLab(page);
  return page.evaluate(async ([b, d, a, noise]) => (window as FrameLabWindow).__frameLab!.rollback(b, d, a, noise),
    [pngDataUrl(before), pngDataUrl(dragging), pngDataUrl(after), FRAME_NOISE_LEVELS] as const);
}

test('four clicks plus double-click create a neutral region that stays category-less', async ({ page }) => {
  test.setTimeout(90_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toBeVisible();
  const emptyFrame = await canvas.screenshot();

  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await expect(page.getByRole('button', { name: '绘制区域', exact: true })).toHaveAttribute('aria-pressed', 'true');

  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);

  const state = await readRegionState(page);
  expect(state.regionCount).toBe(1);
  expect(state.region?.name).toBe('未分类区域');
  expect(state.region?.category).toBeNull();
  expect(state.region?.preset).toBeNull();
  expect(state.region?.layerId).toBe('layer-regions');
  expect(state.region?.params).toEqual({ density: 1, height: 0.18 });
  expectOutline(state.region?.outline, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  expect(state.selection).toEqual({ kind: 'region', id: state.region?.id });
  expect(state.draft).toBeNull();
  expect(state.undoCount).toBe(1);

  await expect(page.getByTestId('status-area')).toContainText(/^面积 9[56]\.\d{2} m²$/);
  await expect(page.getByTestId('status-selection')).toHaveText('已选 1');
  await expect(page.getByRole('combobox', { name: '区域类别' })).toHaveValue('');
  await expect.poll(
    async () => visiblyDifferent(await frameDifference(page, emptyFrame, await canvas.screenshot())),
    'the neutral outline must become visible in the canvas',
  ).toBe(true);

  await page.screenshot({ path: 'docs/acceptance/stage1/region-neutral.png', animations: 'disabled' });
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('self-intersecting drafts stay visible for repair, create nothing and Escape cancels', async ({ page }) => {
  test.setTimeout(90_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();

  await drawRegionByClicks(page, [[-4, -3], [4, 3], [4, -3], [-4, 3]]);

  const invalid = await readRegionState(page);
  expect(invalid.regionCount).toBe(0);
  expect(invalid.undoCount).toBe(0);
  expect(invalid.draft?.errors).toContain('轮廓不能自交');
  expectOutline(invalid.draft?.points, [[-4, -3], [4, 3], [4, -3], [-4, 3]]);
  await expect(page.getByTestId('status-draft-error')).toContainText('轮廓不能自交');

  await page.keyboard.press('Escape');
  const cancelled = await readRegionState(page);
  expect(cancelled.draft).toBeNull();
  expect(cancelled.regionCount).toBe(0);
  expect(cancelled.undoCount).toBe(0);
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('flowerbed choice reveals density params and one vertex drag is one undoable command', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  const created = await readRegionState(page);
  expect(created.regionCount).toBe(1);
  await expect(page.getByRole('spinbutton', { name: '区域密度' })).toHaveCount(0);

  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
  const categorized = await readRegionState(page);
  expect(categorized.region?.category).toBe('flowerbed');
  expect(categorized.region?.preset).toBe('natural-mixed');
  await expect(page.getByRole('combobox', { name: '区域预设' })).toHaveValue('natural-mixed');
  await expect(page.getByRole('spinbutton', { name: '区域密度' })).toBeVisible();
  await expect(page.getByRole('spinbutton', { name: '区域高度' })).toBeVisible();

  await page.getByRole('button', { name: '选择', exact: true }).click();
  const start = await groundToScreen(page, 6, 4);
  const end = await groundToScreen(page, 9, 6);
  await page.mouse.move(start.clientX, start.clientY);
  await page.mouse.down();
  await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
  await page.mouse.up();

  const dragged = await readRegionState(page);
  expect(dragged.region?.outline).toHaveLength(4);
  expect(dragged.region?.outline[2]!.x).toBeCloseTo(9, 1);
  expect(dragged.region?.outline[2]!.y).toBeCloseTo(6, 1);
  expect(dragged.undoCount).toBe(created.undoCount + 2);

  await page.keyboard.press('Control+z');
  const undone = await readRegionState(page);
  expect(undone.region?.outline[2]!.x).toBeCloseTo(6, 1);
  expect(undone.region?.outline[2]!.y).toBeCloseTo(4, 1);
  await expect(page.getByTestId('status-area')).toContainText(/^面积 9[56]\.\d{2} m²$/);

  await page.screenshot({ path: 'docs/acceptance/stage1/region-selected.png', animations: 'disabled' });
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('pointercancel during vertex drag rolls the preview back with no half-committed state', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  // 选中区域使顶点手柄出现（手柄只在选中时渲染）。
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  const created = await readRegionState(page);
  expect(created.undoCount).toBe(1);
  await page.getByRole('button', { name: '选择', exact: true }).click();

  const canvas = page.locator('#viewport canvas');
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.requestFrame());
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
  const beforeFrame = await canvas.screenshot();

  // 顶点 (6,4) 拖向 (9,6)：预览只改可视化几何，设计源不动（半提交态的来源）。
  const start = await groundToScreen(page, 6, 4);
  const end = await groundToScreen(page, 9, 6);
  await page.mouse.move(start.clientX, start.clientY);
  await page.mouse.down();
  await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.requestFrame());
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
  const draggingFrame = await canvas.screenshot();
  const dragDifference = await frameDifference(page, beforeFrame, draggingFrame);
  expect(visiblyDifferent(dragDifference), `drag preview must be visible before the cancel（强差异像素 ${dragDifference.strong}，最大通道差 ${dragDifference.maxDelta}）`).toBe(true);

  // 注入 pointercancel（浏览器打断手势的等价事件）：预览必须回滚到手势前。
  await page.evaluate(() => {
    window.dispatchEvent(new PointerEvent('pointercancel', { pointerId: 1, pointerType: 'mouse' }));
  });
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.requestFrame());
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
  const afterCancelFrame = await canvas.screenshot();
  const rollback = await previewRollback(page, beforeFrame, draggingFrame, afterCancelFrame);
  expect(
    rollback.previewPixels > 0 && rollback.previewRestored === rollback.previewPixels && visiblyEqual(rollback.after),
    `canvas must return to the pre-gesture frame（预览像素 ${rollback.previewPixels}，已复原 ${rollback.previewRestored}，取消后强差异像素 ${rollback.after.strong}，差异像素 ${rollback.after.differing}）`,
  ).toBe(true);

  // 无残留半提交状态：设计源顶点未动、撤销栈零新增；迟到的 pointerup 不提交任何命令。
  await page.mouse.up();
  const cancelled = await readRegionState(page);
  expectOutline(cancelled.region?.outline, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  expect(cancelled.undoCount).toBe(1);
  await expect(page.getByTestId('status-area')).toContainText(/^面积 9[56]\.\d{2} m²$/);

  // 取消后再正常拖动一次仍可提交（回滚没有破坏后续手势）。
  await page.mouse.move(start.clientX, start.clientY);
  await page.mouse.down();
  await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
  await page.mouse.up();
  const committed = await readRegionState(page);
  expectOutline(committed.region?.outline, [[-6, -4], [6, -4], [9, 6], [-6, 4]]);
  expect(committed.undoCount).toBe(2);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('幻影手柄：选中后手柄就位前点击别处不拖走顶点，渲染后手柄照常可拖', async ({ page }) => {
  // 软件渲染下每个触发出帧的指针动作都要等上一帧（实测单个动作约 1.5 s，机器忙时整条用例用过 98 s）；
  // 这里给足时间预算，断言语义不变。
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  // 区域 (2,2)–(14,10)：离原点最近的真实手柄在 (2,2)，离地面原点 2.83 m。
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[2, 2], [14, 2], [14, 10], [2, 10]]);
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const created = await readRegionState(page);
  expectOutline(created.region?.outline, [[2, 2], [14, 2], [14, 10], [2, 10]]);

  // ① 同一个同步任务里（中间不可能出帧）：先点区域中心——选中让顶点手柄整组重建，下一帧渲染前
  //    新手柄的世界矩阵还是单位阵（全在原点）；紧接着在地面原点按下并抬起。原点离任何真实手柄
  //    都远（最近 2.83 m），按下去只该是「点到空地」，不得起手拖动任何顶点。
  const phantom = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const bridge = (window as TestWindow).__PARK_EDITOR_DEV__!;
    const canvas = document.querySelector('#viewport canvas')!;
    const outline = () => useEditorStore.getState().project.regions[0]!.outline
      .map((point) => [point.x, point.y]);
    const press = (x: number, y: number) => {
      const screen = bridge.groundToScreen(x, y)!;
      const init: PointerEventInit = {
        clientX: screen.clientX, clientY: screen.clientY, button: 0, pointerId: 1, pointerType: 'mouse',
        isPrimary: true, bubbles: true, cancelable: true,
      };
      canvas.dispatchEvent(new PointerEvent('pointerdown', { ...init, buttons: 1 }));
      canvas.dispatchEvent(new PointerEvent('pointerup', { ...init, buttons: 0 }));
    };
    const before = { outline: outline(), revision: useEditorStore.getState().revision };
    press(8, 6);
    const selected = useEditorStore.getState().selection?.kind === 'region';
    press(0, 0);
    return { before, selected, after: { outline: outline(), revision: useEditorStore.getState().revision } };
  }, storeModulePath);
  expect(phantom.selected, 'the centre click must select the region (handle rebuild)').toBe(true);
  expect(phantom.after.outline, 'a click far from every handle must not move a vertex').toEqual(phantom.before.outline);
  expect(phantom.after.revision, 'a click far from every handle must not produce a command')
    .toBe(phantom.before.revision);

  // ② 等两帧（手柄已随渲染就位）后按住真实手柄正常拖动：顶点跟着动，且恰好是一条命令。
  const centre = await groundToScreen(page, 8, 6);
  await page.mouse.click(centre.clientX, centre.clientY);
  await expect.poll(async () => (await readRegionState(page)).selection?.kind).toBe('region');
  for (let frame = 0; frame < 2; frame += 1) {
    await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.requestFrame());
    await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
  }
  const start = await groundToScreen(page, 2, 2);
  const end = await groundToScreen(page, 3, 3);
  await page.mouse.move(start.clientX, start.clientY);
  await page.mouse.down();
  await page.mouse.move(end.clientX, end.clientY);
  await page.mouse.up();
  const dragged = await readRegionState(page);
  expectOutline(dragged.region?.outline, [[3, 3], [14, 2], [14, 10], [2, 10]]);
  expect(dragged.revision).toBe(phantom.after.revision + 1);
  expect(dragged.undoCount).toBe(created.undoCount + 1);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('区域可视化就位：重做新建的区域可视化在首帧渲染前不会被远处的点击选中，渲染后照常可选', async ({ page }) => {
  // 软件渲染下每帧一秒多：这里等四帧，给足时间预算，断言语义不变。
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  // 区域 (2,2)–(14,10)（同幻影手柄用例）。选择工具下会「凭空新建区域可视化」的现实路径是撤销／重做
  // （如重做一次「绘制区域」、撤销一次「删除区域」）。
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[2, 2], [14, 2], [14, 10], [2, 10]]);
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const created = await readRegionState(page);
  expectOutline(created.region?.outline, [[2, 2], [14, 2], [14, 10], [2, 10]]);

  // ① 同一个同步任务里（中间不可能出帧）：撤销（区域移除、可视化销毁）→ 等两帧 → 重做。重做让区域可视化新建并加进
  //    场景：它的 fill 绕 x 轴转 −90°、抬高 0.05 m，世界矩阵要到下一帧渲染才更新，在那之前它是一块立在 z=0 平面里
  //    的竖面（设计 x→世界 x、设计 y→世界 y：x∈[2,14]、y∈[2,10]）。紧接着在远离区域的设计点 (-8,20) 按下并抬起：
  //    默认机位下经该地面点的视线在 z=0 平面处穿过 (7.8, 5.2)，正落在这块竖面里——可视化就位前点这里只该是
  //    「点到空地」，不得选中区域，也不得改动设计源。
  const result = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const bridge = (window as TestWindow).__PARK_EDITOR_DEV__!;
    const canvas = document.querySelector('#viewport canvas')!;
    const state = () => useEditorStore.getState();
    const outline = () => state().project.regions[0]?.outline.map((point) => [point.x, point.y]);
    const press = (x: number, y: number) => {
      const screen = bridge.groundToScreen(x, y)!;
      const init: PointerEventInit = {
        clientX: screen.clientX, clientY: screen.clientY, button: 0, pointerId: 1, pointerType: 'mouse',
        isPrimary: true, bubbles: true, cancelable: true,
      };
      canvas.dispatchEvent(new PointerEvent('pointerdown', { ...init, buttons: 1 }));
      canvas.dispatchEvent(new PointerEvent('pointerup', { ...init, buttons: 0 }));
    };
    const settle = async () => {
      bridge.requestFrame();
      await bridge.waitForFrame();
    };
    const tool = state().tool;
    const before = { outline: outline(), revision: state().revision };
    state().undo();
    const regionsAfterUndo = state().project.regions.length;
    await settle();
    await settle();
    state().redo();
    const regionsAfterRedo = state().project.regions.length;
    // 重做之后、首帧渲染之前：清掉选择，在 (-8,20) 按下并抬起。
    state().setSelection(null);
    press(-8, 20);
    const beforeFrame = { selection: state().selection, revision: state().revision, outline: outline() };

    // ② 等两帧（可视化已随渲染就位）后点同一点：仍是点到空地。
    await settle();
    await settle();
    state().setSelection(null);
    press(-8, 20);
    const afterFrame = { selection: state().selection, revision: state().revision };
    // 对照：点区域中心 (8,6)——可视化在它真正的位置上照常可选。
    press(8, 6);
    const centre = { selection: state().selection, revision: state().revision };
    return { tool, before, regionsAfterUndo, regionsAfterRedo, beforeFrame, afterFrame, centre };
  }, storeModulePath);

  expect(result.tool).toBe('select');
  expect(result.regionsAfterUndo).toBe(0);
  expect(result.regionsAfterRedo, 'redo must bring the region back (its visual is rebuilt)').toBe(1);
  expect(result.beforeFrame.selection,
    'a click far from the region must not select it before the rebuilt visual has rendered').toBeNull();
  expect(result.beforeFrame.outline, 'the far click must not move a vertex').toEqual(result.before.outline);
  expect(result.beforeFrame.revision, 'the far click must not produce a command (only undo and redo did)')
    .toBe(result.before.revision + 2);
  expect(result.afterFrame.selection, 'after rendering the same far click must still select nothing').toBeNull();
  expect(result.afterFrame.revision).toBe(result.beforeFrame.revision);
  expect(result.centre.selection, 'the region must stay selectable where it really is')
    .toEqual({ kind: 'region', id: created.region?.id });
  expect(result.centre.revision, 'selecting produces no command').toBe(result.beforeFrame.revision);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
