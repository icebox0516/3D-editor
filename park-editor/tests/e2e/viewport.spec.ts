import { expect, test, type Page } from '@playwright/test';
import { computeSiteCameraPose, DEFAULT_SITE, type CameraPose } from '../../src/domain/project';
import type { ViewportRuntime } from '../../src/runtime/viewportRuntime';

test.use({ trace: 'off' });

type ViewportTestWindow = Window & {
  __viewportRuntimeTest?: { runtime: ViewportRuntime; host: HTMLDivElement };
  __viewportRender?: () => void;
  __viewportRoot?: { unmount(): void };
  __viewportPendingRafs?: Set<number>;
  __viewportActiveObservers?: Set<ResizeObserver>;
};

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

function expectNoBrowserErrors(browser: ReturnType<typeof monitorBrowser>) {
  expect(browser.consoleErrors, 'browser console errors').toEqual([]);
  expect(browser.pageErrors, 'browser page errors').toEqual([]);
}

function expectCameraPose(actual: CameraPose, expected: CameraPose) {
  for (const key of ['position', 'target'] as const) {
    for (let axis = 0; axis < 3; axis += 1) {
      expect(actual[key][axis]).toBeCloseTo(expected[key][axis], 10);
    }
  }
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
        let previewPixels = 0;
        let previewRestored = 0;
        for (let index = 0; index < before.data.length; index += 4) {
          if (deltaAt(before, dragging, index) <= noiseLevels) continue;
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

/**
 * 判定的同时把实测数字记进测试输出（只记录、不参与判定）：expect.poll 失败时只打印真假，
 * 留着数字才看得出离阈值多远。
 */
function judge(difference: FrameDifference, pair: string, verdict: (difference: FrameDifference) => boolean): boolean {
  console.log(`[viewport-frames] ${pair} → ${verdict.name} ${JSON.stringify(difference)}`);
  return verdict(difference);
}

async function setViewportState(page: Page, gridVisible: boolean, tool: 'select' | 'draw-region' = 'select') {
  const storeModulePath = '/src/state/editorStore.ts';
  await page.evaluate(async ({ path, nextTool, nextGridVisible }) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    if (state.tool !== nextTool) state.setTool(nextTool);
    if (state.project.grid.visible !== nextGridVisible) state.toggleGrid();
  }, { path: storeModulePath, nextTool: tool, nextGridVisible: gridVisible });
}

/**
 * 状态变化后、截图之前先等在途帧落帧（按需出帧模式下画面要等下一个动画帧才更新；空闲时立即返回）。
 * 只保证「已经请求的帧画完了」，不保证大气就绪——就绪另由 base-ready 闸门保证。
 */
async function waitForViewportFrame(page: Page): Promise<void> {
  await page.evaluate(() => window.__PARK_EDITOR_DEV__!.waitForFrame());
}

/**
 * 场地中心 80×80 米的花坛（与产品侧取证探针 cull-shot.probe.ts 的中心花坛相同）。距离裁剪只作用于实例池里的
 * 散布植物（花坛、绿篱带）；单独摆放的资产不进实例池、本来就不受影响，所以这条用例要放花坛。设计坐标 y 对应
 * 世界 z 的相反数，场地以原点为中心。
 */
const CENTER_FLOWERBED = { id: 'region-center-flowerbed', x0: -40, y0: -40, size: 80 } as const;

/** 经 store 在场地中心放一块自然散布的花坛（密度 2、土面高 0.18）。 */
async function placeCenterFlowerbed(page: Page): Promise<void> {
  const storeModulePath = '/src/state/editorStore.ts';
  await page.evaluate(async ({ path, bed }) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    const region = {
      id: bed.id, kind: 'region' as const, name: '中心花坛',
      outline: [
        { x: bed.x0, y: bed.y0 },
        { x: bed.x0 + bed.size, y: bed.y0 },
        { x: bed.x0 + bed.size, y: bed.y0 + bed.size },
        { x: bed.x0, y: bed.y0 + bed.size },
      ],
      category: 'flowerbed' as const, preset: 'natural-mixed',
      params: { density: 2, height: 0.18 },
      seed: 11, layerId: 'layer-regions',
    };
    useEditorStore.setState({ project: { ...state.project, regions: [region] } });
  }, { path: storeModulePath, bed: CENTER_FLOWERBED });
}

/** 等某个 owner 的生成落定：生成态为 ready（此时画面已应用）且没有在途任务，日志里没有失败的生成。 */
async function waitForGenerationReady(page: Page, ownerKey: string): Promise<void> {
  const storeModulePath = '/src/state/editorStore.ts';
  await expect.poll(async () => page.evaluate(async ({ path, key }) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const generation = useEditorStore.getState().generation;
    return {
      status: generation[key]?.status ?? '(none)',
      pending: Object.values(generation).some((entry) => entry.status === 'pending'),
    };
  }, { path: storeModulePath, key: ownerKey }), { timeout: 120_000 }).toEqual({ status: 'ready', pending: false });
  const failed = await page.evaluate(() =>
    window.__parkDev!.generationLog().filter((entry) => entry.status === 'failed'));
  expect(failed, 'generation must not fail').toEqual([]);
}

/**
 * 页内读某个区域已入池的植物（散布实例）：实例网格数、其中连祖先一起算仍看得见的个数、实例数、实例到相机
 * 最近与最远距离。土面与边缘是普通网格，不计入。块级距离裁剪落在块组的 visible 上，每帧按当前相机重算。
 */
async function readRegionPlants(page: Page, regionId: string): Promise<{
  meshes: number; visibleMeshes: number; instances: number; nearest: number | null; farthest: number | null;
}> {
  const editorRuntimeModulePath = '/src/runtime/editorRuntime.ts';
  return page.evaluate(async ({ path, id }) => {
    const { getEditorRuntime } = await import(/* @vite-ignore */ path) as typeof import('../../src/runtime/editorRuntime');
    type SceneNode = {
      name: string; visible: boolean; parent?: SceneNode | null; isInstancedMesh?: boolean;
      instanceMatrix?: { array: ArrayLike<number> };
      getObjectByName(name: string): SceneNode | undefined;
      traverse(visitor: (node: SceneNode) => void): void;
    };
    const scene = (getEditorRuntime()!.viewport as ViewportRuntime).getScene() as unknown as SceneNode;
    const camera = window.__PARK_EDITOR_DEV__!.getCameraPose().position;
    const shown = (node: SceneNode): boolean => node.visible && (node.parent == null || shown(node.parent));
    const group = scene.getObjectByName(`generated:region:${id}`);
    let meshes = 0;
    let visibleMeshes = 0;
    let instances = 0;
    let nearest = Infinity;
    let farthest = 0;
    group?.traverse((node) => {
      const array = node.isInstancedMesh ? node.instanceMatrix?.array : undefined;
      if (!array) return;
      meshes += 1;
      if (shown(node)) visibleMeshes += 1;
      for (let offset = 0; offset + 15 < array.length; offset += 16) {
        const distance = Math.hypot(array[offset + 12]! - camera[0], array[offset + 13]! - camera[1], array[offset + 14]! - camera[2]);
        instances += 1;
        nearest = Math.min(nearest, distance);
        farthest = Math.max(farthest, distance);
      }
    });
    return {
      meshes, visibleMeshes, instances,
      nearest: instances > 0 ? nearest : null,
      farthest: instances > 0 ? farthest : null,
    };
  }, { path: editorRuntimeModulePath, id: regionId });
}

/** Task 10：编辑过（revision>0）的页面刷新后会弹恢复对话框（全屏模态）——「忽略」后再继续原断言。 */
async function dismissRecoveryDialogIfPresent(page: Page): Promise<void> {
  const dialog = page.getByTestId('recovery-dialog');
  try {
    await dialog.waitFor({ state: 'visible', timeout: 3_000 });
  } catch {
    return;
  }
  await page.getByTestId('recovery-ignore').click();
  await dialog.waitFor({ state: 'hidden', timeout: 5_000 });
}

async function dragCanvas(
  page: Page,
  options: { button?: 'left' | 'middle'; modifiers?: string[]; selector?: string } = {},
) {
  const { button = 'middle', modifiers = [], selector = '#viewport canvas' } = options;
  const bounds = await page.locator(selector).boundingBox();
  if (!bounds) throw new Error(`No bounds for ${selector}`);
  const startX = bounds.x + bounds.width * 0.55;
  const startY = bounds.y + bounds.height * 0.45;
  // mouse.down() 不接收 modifiers：修饰键经 keyboard 按下/抬起（与窗口级
  // Shift/Ctrl 监听同一路径切换按钮映射）。
  for (const modifier of modifiers) await page.keyboard.down(modifier);
  await page.mouse.move(startX, startY);
  await page.mouse.down({ button });
  await page.mouse.move(startX + 72, startY + 28, { steps: 8 });
  await page.mouse.up({ button });
  for (const modifier of modifiers) await page.keyboard.up(modifier);
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
}

async function remountApp(page: Page) {
  await page.evaluate(() => {
    const browserWindow = window as ViewportTestWindow;
    if (!browserWindow.__viewportRender) throw new Error('Missing test mount instrumentation');
    browserWindow.__viewportRender();
  });
  await expect(page.locator('#viewport canvas')).toHaveCount(1);
  await expect(page.locator('#viewport canvas')).toBeVisible();
  // 重挂完成＝首帧已出且加载层已撤掉（在此之前画布上还盖着启动加载层，截不到画面）。
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
}

async function unmountApp(page: Page) {
  await page.evaluate(() => {
    const browserWindow = window as ViewportTestWindow;
    if (!browserWindow.__viewportRoot) throw new Error('Missing test root instrumentation');
    browserWindow.__viewportRoot.unmount();
  });
  await expect(page.locator('#viewport canvas')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => {
    const browserWindow = window as ViewportTestWindow;
    return {
      observers: browserWindow.__viewportActiveObservers?.size,
      rafs: browserWindow.__viewportPendingRafs?.size,
    };
  })).toEqual({ observers: 0, rafs: 0 });
}

test('mounts a WebGL2 canvas, follows container size and supports grid toggle', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toBeVisible();
  const webgl2 = await canvas.evaluate((node) => Boolean((node as HTMLCanvasElement).getContext('webgl2')));
  expect(webgl2).toBe(true);
  const initial = await canvas.evaluate((node) => ({ width: (node as HTMLCanvasElement).width, height: (node as HTMLCanvasElement).height }));
  await page.setViewportSize({ width: 1100, height: 700 });
  await expect.poll(() => canvas.evaluate((node) => (node as HTMLCanvasElement).width)).not.toBe(initial.width);
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '网格', exact: true }).click();
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await expect(page.getByRole('button', { name: '网格', exact: true })).toHaveAttribute('aria-pressed', 'false');
  expect(errors).toEqual([]);
});

test('standalone runtime gets and sets camera poses and applies navigation gestures', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.goto('/');
  const runtimeModulePath = '/src/runtime/viewportRuntime.ts';
  await page.evaluate(async (path) => {
    const { createViewportRuntime } = await import(/* @vite-ignore */ path) as typeof import('../../src/runtime/viewportRuntime');
    const host = document.createElement('div');
    host.id = 'runtime-api-test';
    Object.assign(host.style, {
      position: 'fixed', inset: '0 auto auto 0', width: '360px', height: '260px',
      zIndex: '1000', background: '#171d19',
    });
    document.body.append(host);
    const runtime = createViewportRuntime(host);
    (window as ViewportTestWindow).__viewportRuntimeTest = { runtime, host };
  }, runtimeModulePath);

  try {
    const canvas = page.locator('#runtime-api-test canvas');
    // 独立运行时是连续渲染：启动后主线程被首帧前的长任务占着，画布 8 秒多才可见（软件渲染实测），不用默认 10 秒。
    await expect(canvas).toBeVisible({ timeout: 60_000 });
    const initial = await page.evaluate(() => (window as ViewportTestWindow).__viewportRuntimeTest!.runtime.getCameraPose());
    // 初始机位＝新项目的默认机位（与 viewportRuntime 同源：computeSiteCameraPose(DEFAULT_SITE)）；具体数值由
    // 单测 tests/unit/project.test.ts 钉，这里不写字面量，免得默认机位一改就过期。
    expectCameraPose(initial, computeSiteCameraPose(DEFAULT_SITE));

    const requestedPose: CameraPose = { position: [12, 10, 8], target: [1, 2, 3] };
    const updated = await page.evaluate((pose) => {
      const runtime = (window as ViewportTestWindow).__viewportRuntimeTest!.runtime;
      runtime.setCameraPose(pose);
      return runtime.getCameraPose();
    }, requestedPose);
    expectCameraPose(updated, requestedPose);

    // 中键拖拽＝环绕（Task 2 Step 3）：机位变化、注视点不变。
    await dragCanvas(page, { selector: '#runtime-api-test canvas' });
    const rotated = await page.evaluate(() => (window as ViewportTestWindow).__viewportRuntimeTest!.runtime.getCameraPose());
    expect(rotated.target).toEqual(updated.target);
    expect(rotated.position).not.toEqual(updated.position);

    // Shift＋中键＝平移：机位与注视点同向平移。
    await dragCanvas(page, { selector: '#runtime-api-test canvas', modifiers: ['Shift'] });
    const panned = await page.evaluate(() => (window as ViewportTestWindow).__viewportRuntimeTest!.runtime.getCameraPose());
    expect(panned.target).not.toEqual(rotated.target);
    expect(panned.position).not.toEqual(rotated.position);
  } finally {
    await page.evaluate(() => {
      const browserWindow = window as ViewportTestWindow;
      browserWindow.__viewportRuntimeTest?.runtime.dispose();
      browserWindow.__viewportRuntimeTest?.host.remove();
      delete browserWindow.__viewportRuntimeTest;
    });
  }
  await expect(page.locator('#runtime-api-test canvas')).toHaveCount(0);
  expectNoBrowserErrors(browser);
});

test('store updates change rendered grid pixels and navigation gestures move the camera', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toBeVisible();
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
  const gridVisible = await canvas.screenshot();
  await page.screenshot({ path: 'docs/acceptance/stage0/viewport-webgl2.png' });

  await setViewportState(page, false);
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await expect(page.getByRole('button', { name: '网格', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await expect.poll(async () => judge(
    await frameDifference(page, gridVisible, await canvas.screenshot()),
    'hidden grid vs baseline', visiblyDifferent,
  ), 'hiding the grid must change the rendered pixels').toBe(true);

  // 恢复后的帧与基线帧不要求逐字节相等：无头 SwiftShader 上云通道逐帧有地平线一带的少量像素不同（通道差 ≤4），
  // 但不允许任何看得见的差异（强差异像素必须为 0，差异像素不超过千分之一点六）。
  await setViewportState(page, true);
  await expect.poll(async () => judge(
    await frameDifference(page, gridVisible, await canvas.screenshot()),
    'restored grid vs baseline', visiblyEqual,
  ), 'restoring the grid must return to the baseline frame').toBe(true);

  // 刷新后先过就绪闸门再关恢复对话框：对话框要等被首帧占住的主线程空闲才读得出恢复点（软件渲染下 4.6–4.8 秒），
  // 就绪之后主线程空着，助手里的 3 秒等待才够用；对话框没关掉会盖在画布上吞掉拖拽。
  await page.reload();
  await expect(canvas).toBeVisible();
  // 刷新后加载层重新出现：取画布帧之前先等它撤掉（base-ready＝首帧已出且加载层已移除）。
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await dismissRecoveryDialogIfPresent(page);
  await dragCanvas(page);
  const orbitFrame = await canvas.screenshot();

  await page.reload();
  await expect(canvas).toBeVisible();
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await dismissRecoveryDialogIfPresent(page);
  await dragCanvas(page, { modifiers: ['Shift'] });
  const panFrame = await canvas.screenshot();
  expect(judge(await frameDifference(page, orbitFrame, panFrame), 'pan vs orbit', visiblyDifferent), 'pan and orbit gestures must produce different rendered frames').toBe(true);
  expectNoBrowserErrors(browser);
});

test('initialization failure shows role=alert with explicit expected WebGL console errors', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
      apply(target, thisArg, argumentsList) {
        if (argumentsList[0] === 'webgl2') return null;
        return Reflect.apply(target, thisArg, argumentsList);
      },
    });
  });
  await page.goto('/');
  const alert = page.getByRole('alert');
  await expect(alert).toBeVisible();
  await expect(alert).toContainText('三维视口初始化失败');
  await expect(alert).toContainText('WebGL');
  await expect(page.locator('#viewport canvas')).toHaveCount(0);
  expect(browser.pageErrors, 'caught initialization failure must not escape as a page error').toEqual([]);
  expect(browser.consoleErrors.length, 'WebGL initialization failure is expected to log console errors').toBeGreaterThan(0);
  for (const error of browser.consoleErrors) expect(error).toContain('WebGL');
});

test('two React root remount cycles preserve state and clean canvas, RAF and observer resources', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await page.addInitScript(() => {
    const browserWindow = window as ViewportTestWindow;
    const nativeRequestAnimationFrame = window.requestAnimationFrame.bind(window);
    const nativeCancelAnimationFrame = window.cancelAnimationFrame.bind(window);
    const pendingRafs = new Set<number>();
    browserWindow.__viewportPendingRafs = pendingRafs;
    window.requestAnimationFrame = (callback) => {
      const id = nativeRequestAnimationFrame((time) => {
        pendingRafs.delete(id);
        callback(time);
      });
      pendingRafs.add(id);
      return id;
    };
    window.cancelAnimationFrame = (id) => {
      pendingRafs.delete(id);
      nativeCancelAnimationFrame(id);
    };

    const NativeResizeObserver = window.ResizeObserver;
    const activeObservers = new Set<ResizeObserver>();
    browserWindow.__viewportActiveObservers = activeObservers;
    window.ResizeObserver = class extends NativeResizeObserver {
      override observe(target: Element, options?: ResizeObserverOptions) {
        activeObservers.add(this);
        super.observe(target, options);
      }
      override disconnect() {
        activeObservers.delete(this);
        super.disconnect();
      }
    };
  });
  await page.route('**/src/main.tsx', async (route) => {
    const response = await route.fetch();
    const source = await response.text();
    const mountCall = /createRoot\(document\.getElementById\(["']root["']\)\)\.render\(/;
    if (!mountCall.test(source)) throw new Error('Unable to instrument the real React root');
    const instrumented = source.replace(mountCall,
      'window.__viewportRender = () => { window.__viewportRoot = createRoot(document.getElementById("root")); return window.__viewportRoot.render(',
    ) + '\n};window.__viewportRender();';
    await route.fulfill({ response, body: instrumented });
  });
  await page.goto('/');
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toHaveCount(1);
  // 截画布之前先等启动加载层撤掉（base-ready＝首帧已出且加载层已移除）。
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  // 在途 rAF 断言随渲染模式（Task 3 Step 5 e2e 降载开关）：连续渲染空闲恒
  // 挂 1 个循环帧；测试模式挂起连续渲染，空闲时 0 个（observer 资源语义不变）。
  const expectedIdleRafs = await page.evaluate(() =>
    (window.localStorage.getItem('parkTestMode') === '1' ? 0 : 1));
  await expect.poll(() => page.evaluate(() => {
    const browserWindow = window as ViewportTestWindow;
    return {
      observers: browserWindow.__viewportActiveObservers?.size,
      rafs: browserWindow.__viewportPendingRafs?.size,
    };
  })).toEqual({ observers: 1, rafs: expectedIdleRafs });

  await dragCanvas(page);
  const orbitFrame = await canvas.screenshot();
  await setViewportState(page, false, 'draw-region');
  await expect.poll(async () => judge(
    await frameDifference(page, orbitFrame, await canvas.screenshot()),
    'hidden grid vs orbit frame', visiblyDifferent,
  ), 'hiding the grid must change the rendered pixels').toBe(true);
  const hiddenGridFrame = await canvas.screenshot();

  // remountApp 末尾已过就绪闸门（base-ready＝首帧已出且加载层已撤）：就绪之后主线程空着，
  // 顶栏才读得出恢复点、弹出恢复对话框，助手里的 3 秒等待才够用。
  await unmountApp(page);
  await remountApp(page);
  await dismissRecoveryDialogIfPresent(page);
  await expect(page.getByRole('button', { name: '绘制区域', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await expect(page.getByRole('button', { name: '网格', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await waitForViewportFrame(page);
  expect(judge(await frameDifference(page, hiddenGridFrame, await canvas.screenshot()), 'after remount#1 vs hidden grid frame', visiblyEqual), 'remount must preserve the hidden grid').toBe(true);

  await setViewportState(page, true);
  await expect.poll(async () => judge(
    await frameDifference(page, hiddenGridFrame, await canvas.screenshot()),
    'shown grid vs hidden grid frame', visiblyDifferent,
  ), 'showing the grid must change the rendered pixels').toBe(true);
  await dragCanvas(page, { modifiers: ['Shift'] });
  const panFrame = await canvas.screenshot();
  expect(judge(await frameDifference(page, orbitFrame, panFrame), 'pan vs orbit (after remount#1)', visiblyDifferent), 'remount must keep navigation gestures moving the camera').toBe(true);

  await unmountApp(page);
  await remountApp(page);
  await dismissRecoveryDialogIfPresent(page);
  await waitForViewportFrame(page);
  expect(judge(await frameDifference(page, panFrame, await canvas.screenshot()), 'after remount#2 vs pan frame', visiblyEqual), 'second remount must restore the preserved camera and visible grid').toBe(true);
  await dragCanvas(page);
  expect(judge(await frameDifference(page, panFrame, await canvas.screenshot()), 'further orbit vs pan frame', visiblyDifferent), 'a further orbit gesture must move the restored camera').toBe(true);
  await unmountApp(page);
  expectNoBrowserErrors(browser);
});

test('默认机位下场地中央的植物不被距离裁掉', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await expect.poll(() => page.evaluate(() => !!window.__parkDev), { timeout: 60_000 }).toBe(true);
  const canvas = page.locator('#viewport canvas');
  // 前提：机位就是新项目的默认机位（500×500 场地下离原点约 613 米，比修前的 400 米裁剪半径远）。
  expectCameraPose(
    await page.evaluate(() => window.__PARK_EDITOR_DEV__!.getCameraPose()),
    computeSiteCameraPose(DEFAULT_SITE),
  );

  await placeCenterFlowerbed(page);
  await waitForGenerationReady(page, `region:${CENTER_FLOWERBED.id}`);
  await waitForViewportFrame(page);
  const withFlowerbed = await canvas.screenshot();

  // 修前的缺陷：实例池的块级距离裁剪半径写死 400 米，默认机位 600 米外，场地中央的植物整块不画（土面与边缘不是
  // 实例，照画）。花坛的土面、边缘与植物同在「区域」图层，光比「图层开关前后的画面」分不出植物有没有画出来，
  // 所以直接断言这些植物：一个实例网格都不能被裁掉（裁剪落在块组的 visible 上，连祖先一起算），而且这些实例
  // 确实都在 400 米之外——不然这条断言什么也没证明。
  const plants = await readRegionPlants(page, CENTER_FLOWERBED.id);
  console.log('[viewport-cull] center flowerbed plants at the default camera', JSON.stringify(plants));
  expect(plants.instances, 'the center flowerbed must grow plants').toBeGreaterThan(0);
  expect(plants.nearest!, 'the plants must sit beyond the former 400 m cull radius for this check to mean anything').toBeGreaterThan(400);
  expect(plants.visibleMeshes, 'center flowerbed plants must not be distance-culled at the default camera').toBe(plants.meshes);

  // 画面证据：默认机位下花坛在画面里——「区域」图层不可见后画面必须明显变化。
  await page.getByRole('button', { name: '切换区域图层' }).click();
  await expect.poll(() => page.evaluate(() => window.__PARK_EDITOR_DEV__!.isLayerVisible('layer-regions'))).toBe(false);
  await waitForViewportFrame(page);
  const withoutRegions = await canvas.screenshot();
  expect(judge(await frameDifference(page, withFlowerbed, withoutRegions), 'regions layer on vs off', visiblyDifferent), 'the center flowerbed must be visible at the default camera').toBe(true);
  expectNoBrowserErrors(browser);
});
