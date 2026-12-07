import { expect, test, type Page } from '@playwright/test';
import * as THREE from 'three';
import { morphSeedOf } from '../../src/assets/catalog';
import type { Vec3Tuple } from '../../src/domain/project';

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
  generationLog(): GenerationLogEntry[];
  ownerSnapshot(ownerKey: string): SceneSnapshot | null;
  cacheKeys(): string[];
};

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  worldToScreen(x: number, y: number, z: number): { clientX: number; clientY: number } | null;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
  getCameraPose(): { position: number[]; target: number[] };
  setMaterialTime(seconds: number | null): void;
  getGizmoState(): {
    active: boolean;
    mode: string | null;
    target: { kind: string; id?: string } | null;
    unit: number;
    handles: Array<{ name: string; clientX: number; clientY: number }>;
  };
};

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

/**
 * 页内采样等待（Task 3 Step 5，阶段 1 遗留④替换轮询）：在途帧等其落帧、
 * 空闲立即返回——截图/画面断言据此替代固定时长 waitForTimeout。
 */
async function waitForRenderedFrame(page: Page): Promise<void> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
}

type StoreSnapshot = {
  assets: Array<{
    id: string;
    assetId: string;
    name: string;
    seed: number;
    preset: string;
    layerId: string;
    position: Vec3Tuple;
    rotationY: number;
    scale: number;
  }>;
  selection: { kind: string; id: string } | null;
  tool: string;
  placingAssetId: string | null;
  generation: Record<string, { status: string; message?: string; elapsedMs?: number }>;
  undoCount: number;
  undoStack: Array<{ id: string; label: string; patches: Array<{ path: unknown[]; before: unknown; after: unknown }> }>;
};

const storeModulePath = '/src/state/editorStore.ts';

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      assets: state.project.assets.map((asset) => ({
        id: asset.id, assetId: asset.assetId, name: asset.name, seed: asset.seed,
        preset: asset.preset, layerId: asset.layerId, position: asset.position,
        rotationY: asset.rotationY, scale: asset.scale,
      })),
      selection: state.selection,
      tool: state.tool,
      placingAssetId: state.placingAssetId ?? null,
      generation: state.generation,
      undoCount: state.undoStack.length,
      undoStack: state.undoStack.map((command) => ({
        id: command.id, label: command.label,
        patches: command.patches.map((patch) => ({
          path: [...patch.path] as unknown[], before: patch.before, after: patch.after,
        })),
      })),
    };
  }, storeModulePath);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!((window as TestWindow).__parkDev)).catch(() => false),
    { timeout: 60_000 },
  ).toBe(true);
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

async function worldToScreen(page: Page, x: number, y: number, z: number) {
  const screen = await page.evaluate(({ x: wx, y: wy, z: wz }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.worldToScreen(wx, wy, wz) ?? null;
  }, { x, y, z });
  expect(screen, `world point (${x}, ${y}, ${z}) must project into the viewport`).not.toBeNull();
  return screen!;
}

/** gizmo 挂接态（Task 2）：active/mode/target/handles（手柄屏幕取点）。 */
async function gizmoState(page: Page) {
  const state = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getGizmoState());
  expect(state.active, 'gizmo must be attached').toBe(true);
  return state;
}

/** 从指定手柄屏幕点拖到目标屏幕点（gizmo 手势驱动）。 */
async function dragGizmoHandle(
  page: Page,
  handle: { clientX: number; clientY: number },
  target: { clientX: number; clientY: number },
  steps = 8,
) {
  await page.mouse.move(handle.clientX, handle.clientY);
  await page.mouse.down();
  await page.mouse.move(target.clientX, target.clientY, { steps });
  await page.mouse.up();
  await waitForRenderedFrame(page);
}

async function generationLog(page: Page): Promise<GenerationLogEntry[]> {
  return page.evaluate(() => (window as TestWindow).__parkDev!.generationLog());
}

/** 等待生成链稳定：单次 evaluate 原子读「无 pending + 日志长度」，连续两轮采样长度不变（Task 13 消除两读竞态）。 */
async function waitForSettled(page: Page, timeout = 60_000): Promise<GenerationLogEntry[]> {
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
  const settled = await generationLog(page);
  for (const entry of settled) expect(entry.status, entry.message ?? 'generation entry').not.toBe('failed');
  return settled;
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

// ── 逐像素比较·谓词「不同」（用到才放；tsc 的 noUnusedLocals 不允许放着不用）──────────
// 「画面必须变化」的最低要求：至少 8 个强差异像素（最小的真实变化 25 像素）且最大通道差 ≥ 16（噪声最大 4，真实变化最小 46）。
const FRAME_MIN_VISIBLE_PIXELS = 8;
const FRAME_MIN_VISIBLE_LEVELS = 16;
/** 不同：强差异像素 ≥ FRAME_MIN_VISIBLE_PIXELS 且最大通道差 ≥ FRAME_MIN_VISIBLE_LEVELS。 */
const visiblyDifferent = (difference: FrameDifference): boolean =>
  difference.strong >= FRAME_MIN_VISIBLE_PIXELS && difference.maxDelta >= FRAME_MIN_VISIBLE_LEVELS;

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

async function drawRegionRectangle(page: Page, points: ReadonlyArray<[number, number]>) {
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  for (const point of points.slice(0, -1)) {
    const screen = await groundToScreen(page, point[0], point[1]);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = points[points.length - 1]!;
  const screen = await groundToScreen(page, last[0], last[1]);
  await page.mouse.dblclick(screen.clientX, screen.clientY);
}

async function drawRoadByEnter(page: Page, points: ReadonlyArray<[number, number]>) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  for (const [x, y] of points) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
}

/** 选中香樟进入放置：底部资产库默认展开停靠（Task 1）、工具进入 place-asset。 */
async function armCamphorPlacement(page: Page) {
  const drawer = page.getByTestId('asset-drawer');
  await expect(drawer).toBeVisible();
  await drawer.getByRole('button', { name: '香樟', exact: true }).click();
  await expect(drawer).toBeVisible();
  const store = await readStore(page);
  expect(store.tool).toBe('place-asset');
  expect(store.placingAssetId).toBe('asset_tree_camphor');
}

/**
 * 在设计点 (x, y) 单击放置，屏幕点按支撑面高度取：落在抬高支撑面上的点传 supportY（路面 0.06、
 * 花坛土面 0.18），落在地面的用缺省 0。产品放置取的是点击射线与支撑面的交点（无吸附），默认机位的
 * 射线俯角很低，按地面 y=0 投影再点击会偏 h/tan(俯角)；worldToScreen(x, 0, -y) 与
 * groundToScreen(x, y) 是同一个投影式，supportY＝0 时取点不变。
 */
async function placeTreeAt(page: Page, x: number, y: number, supportY = 0) {
  const screen = await worldToScreen(page, x, supportY, -y);
  await page.mouse.move(screen.clientX, screen.clientY);
  await page.mouse.click(screen.clientX, screen.clientY);
}

/** 期望的资产实例矩阵（与设计源投影同一公式）。 */
function expectedMatrix(asset: { position: Vec3Tuple; rotationY: number; scale: number }): number[] {
  const matrix = new THREE.Matrix4().compose(
    new THREE.Vector3(...asset.position),
    new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), asset.rotationY),
    new THREE.Vector3(asset.scale, asset.scale, asset.scale),
  );
  return Array.from(matrix.elements);
}

function expectMatrixMatches(actual: number[], asset: { position: Vec3Tuple; rotationY: number; scale: number }) {
  const expected = expectedMatrix(asset);
  expect(actual).toHaveLength(16);
  for (const [index, value] of expected.entries()) {
    expect(actual[index], `matrix element ${index}`).toBeCloseTo(value, 4);
  }
}

async function assetSnapshot(page: Page, assetId: string) {
  const snapshot = await ownerSnapshot(page, `asset:${assetId}`);
  expect(snapshot, 'asset owner group must exist').not.toBeNull();
  return snapshot!;
}

test('drawer places camphor on soil, road and ground; gestures and numeric inputs share transforms', async ({ page }) => {
  // Task 13：长链路（放置+数值+三组手势）在高负载/隔离副本下实测可超 240s；预算校准，断言语义不变。
  // 2026-12-03 再校准 420 s → 900 s（用例级墙钟预算，不是性能断言；主会话裁决并入 R4）：当日 10:45–11:09
  // 单 worker 三次实测 350–382 s，按 2 worker 放大 ×1.47 推算 515–560 s，原 420 s 余量不足。对照：12-01 单跑
  // 121–124 s、12-02 两 worker 179 s、当日 11:17 同一代码单跑 137.8 s——那个时段环境慢约 2.7–3 倍，原因未查明。
  test.setTimeout(900_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  // 场地准备：一个花坛（土壤顶 0.18）+ 一条南北路（路面 0.06）。
  await drawRegionRectangle(page, [[-14, -10], [-6, -10], [-6, -2], [-14, -2]]);
  await page.getByLabel('区域类别').selectOption('flowerbed');
  await waitForSettled(page);
  await drawRoadByEnter(page, [[2, -8], [2, 8]]);
  await waitForSettled(page);

  // 从资产抽屉选择香樟且抽屉保持展开；R 两次旋转预览 30°，单击放置。
  await armCamphorPlacement(page);
  // 按花坛土面高度取点（设计点 (-10,-6) → 世界 (-10, 0.18, 6)）：点哪落哪，落点就是土面上的这一点。
  const soilPoint = await worldToScreen(page, -10, 0.18, 6);
  await page.mouse.move(soilPoint.clientX, soilPoint.clientY);
  await page.keyboard.press('r');
  await page.keyboard.press('r');
  await page.mouse.click(soilPoint.clientX, soilPoint.clientY);
  await waitForSettled(page);

  let store = await readStore(page);
  expect(store.assets).toHaveLength(1);
  const tree1 = store.assets[0]!;
  expect(tree1.assetId).toBe('asset_tree_camphor');
  expect(tree1.name).toBe('香樟');
  expect(tree1.preset).toBe('default');
  expect(tree1.layerId).toBe('layer-assets');
  expect(tree1.seed).toBe(morphSeedOf('asset_tree_camphor', 0));
  expect(tree1.position[0]).toBeCloseTo(-10, 0);
  expect(tree1.position[1]).toBeCloseTo(0.18, 3);
  expect(tree1.position[2]).toBeCloseTo(6, 0);
  expect(tree1.rotationY).toBeCloseTo(Math.PI / 6, 3);
  expect(tree1.scale).toBe(1);

  // 预览旋转在放置后复位：道路上的第二棵、空地面第三棵。
  await placeTreeAt(page, 2, 0, 0.06); // 路面 0.06
  await waitForSettled(page);
  await placeTreeAt(page, 14, 8);
  await waitForSettled(page);
  store = await readStore(page);
  expect(store.assets).toHaveLength(3);
  const [onSoil, onRoad, onGround] = store.assets;
  expect(onSoil!.position[1]).toBeCloseTo(0.18, 3);
  expect(onRoad!.position[1]).toBeCloseTo(0.06, 3);
  expect(onRoad!.rotationY).toBeCloseTo(0, 6);
  expect(onRoad!.seed).toBe(morphSeedOf('asset_tree_camphor', 1));
  expect(onGround!.position[1]).toBeCloseTo(0, 6);
  expect(onGround!.seed).toBe(morphSeedOf('asset_tree_camphor', 2));

  // W 移动（gizmo X 轴手柄，Task 2）：拖到道路上方，落点 Y 随支撑面吸附为 0.06，
  // X 轴约束下 z 保持不变（一次拖拽一条撤销）。
  const historyBeforeTransform = store.undoCount;
  await page.keyboard.press('q');
  // 场景树节点选择（确定性）：视口点击可能穿过细树干落到花坛面。
  await page.getByTestId(`tree-node-${tree1.id}`).click();
  store = await readStore(page);
  expect(store.selection).toEqual({ kind: 'asset', id: tree1.id });
  await page.keyboard.press('w');
  expect((await readStore(page)).tool).toBe('move');
  const moveGizmo = await gizmoState(page);
  expect(moveGizmo.mode).toBe('translate');
  expect(moveGizmo.target).toEqual({ kind: 'asset', id: tree1.id });
  const xAxisHandle = moveGizmo.handles.find((handle) => handle.name === 'X')!;
  // 轴拖拽位移＝鼠标平面点−手柄起点：目标落点加回 0.25u 手柄偏移。
  const moveTarget = await worldToScreen(
    page, 2 + moveGizmo.unit * 0.25, tree1.position[1], tree1.position[2],
  );
  await dragGizmoHandle(page, xAxisHandle, moveTarget, 12);
  store = await readStore(page);
  expect(store.undoCount).toBe(historyBeforeTransform + 1);
  const moved = store.assets[0]!;
  expect(moved.position[0]).toBeCloseTo(2, 0);
  expect(moved.position[1]).toBeCloseTo(0.06, 3);
  expect(moved.position[2]).toBeCloseTo(6, 0);
  expect(moved.rotationY).toBeCloseTo(Math.PI / 6, 3);

  // E 旋转（gizmo Y 旋转环）：按 TransformControls 旋转公式（angle＝弦·切向×20/d）
  // 从环上东点沿世界切向拖出确定性 90°。
  await page.keyboard.press('e');
  expect((await readStore(page)).tool).toBe('rotate');
  const rotateGizmo = await gizmoState(page);
  expect(rotateGizmo.mode).toBe('rotate');
  const ringHandle = rotateGizmo.handles.find((handle) => handle.name === 'Y')!;
  const anchorWorld: [number, number, number] = [moved.position[0], moved.position[1], moved.position[2]];
  const pose = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  const cam = [pose.position[0], pose.position[1], pose.position[2]];
  const eyeV = [cam[0] - anchorWorld[0], cam[1] - anchorWorld[1], cam[2] - anchorWorld[2]];
  const d = Math.hypot(eyeV[0], eyeV[1], eyeV[2]);
  // 旋转平面是相机朝向平面（法向＝视线方向 cam−target），不是朝向锚点的 eye。
  const n = [cam[0] - pose.target[0], cam[1] - pose.target[1], cam[2] - pose.target[2]];
  const nLen = Math.hypot(n[0], n[1], n[2]);
  n[0] /= nLen; n[1] /= nLen; n[2] /= nLen;
  // 环上东点 E（世界）→ 抓取射线 C→E 与旋转平面（过锚点、法向 n）的交点 E'。
  const ringEast = [anchorWorld[0] + rotateGizmo.unit * 0.5, anchorWorld[1], anchorWorld[2]];
  const ray = [ringEast[0] - cam[0], ringEast[1] - cam[1], ringEast[2] - cam[2]];
  const denom = ray[0] * n[0] + ray[1] * n[1] + ray[2] * n[2];
  const mu = -((cam[0] - anchorWorld[0]) * n[0] + (cam[1] - anchorWorld[1]) * n[1]
    + (cam[2] - anchorWorld[2]) * n[2]) / denom;
  const grabPoint = [cam[0] + ray[0] * mu, cam[1] + ray[1] * mu, cam[2] + ray[2] * mu];
  // 角公式切向 t = normalize(unitY × eye)（eye 朝锚点）；angle = 弦·t × 20/d。
  const tangentLen = Math.hypot(eyeV[2], eyeV[0]);
  const tangent = [eyeV[2] / tangentLen, 0, -eyeV[0] / tangentLen];
  const sweep = (Math.PI / 2) * d / 20;
  // 目标点须在旋转平面内：t 投影回平面后取 k＝sweep/sin²φ，保证 (P−E')·t＝sweep。
  const cosPhi = tangent[0] * n[0] + tangent[1] * n[1] + tangent[2] * n[2];
  const sinSq = 1 - cosPhi * cosPhi;
  const inPlane = [
    tangent[0] - cosPhi * n[0], tangent[1] - cosPhi * n[1], tangent[2] - cosPhi * n[2],
  ];
  const k = sweep / sinSq;
  const ringTarget = await worldToScreen(
    page,
    grabPoint[0] + inPlane[0] * k,
    grabPoint[1] + inPlane[1] * k,
    grabPoint[2] + inPlane[2] * k,
  );
  await dragGizmoHandle(page, ringHandle, ringTarget, 12);
  store = await readStore(page);
  // 精确平面交点解算 90°，残差为浮点级；容 0.5°。
  expect(store.assets[0]!.rotationY).toBeCloseTo(Math.PI / 6 + Math.PI / 2, 2);

  // R 等比缩放（gizmo 统一模式）：抓 X 轴手柄沿轴 0.25u → 0.5u = ×2。
  await page.keyboard.press('r');
  expect((await readStore(page)).tool).toBe('scale');
  const scaleGizmo = await gizmoState(page);
  expect(scaleGizmo.mode).toBe('scale');
  const scaleHandle = scaleGizmo.handles.find((handle) => handle.name === 'X')!;
  const scaleTarget = await worldToScreen(
    page,
    moved.position[0] + scaleGizmo.unit * 0.5,
    moved.position[1],
    moved.position[2],
  );
  await dragGizmoHandle(page, scaleHandle, scaleTarget, 12);
  store = await readStore(page);
  const gestured = store.assets[0]!;
  expect(gestured.scale).toBeCloseTo(2, 1);

  // 缓存实例矩阵与设计源变换一致（画面与导出同源）。
  const snapshot = await assetSnapshot(page, tree1.id);
  expect(snapshot.children).toHaveLength(1);
  expect(snapshot.children[0]!.geometryUuid).toBeTruthy();
  expectMatrixMatches(snapshot.children[0]!.instanceMatrix, gestured);

  // 右侧数值输入与拖动得到相同 transform。
  await page.getByLabel('资产位置 X').fill('6');
  await page.getByLabel('资产旋转').fill('90');
  await page.getByLabel('资产缩放').fill('2.5');
  store = await readStore(page);
  const edited = store.assets[0]!;
  expect(edited.position[0]).toBeCloseTo(6, 6);
  expect(edited.rotationY).toBeCloseTo(Math.PI / 2, 3);
  expect(edited.scale).toBeCloseTo(2.5, 6);
  const editedSnapshot = await assetSnapshot(page, tree1.id);
  expectMatrixMatches(editedSnapshot.children[0]!.instanceMatrix, edited);

  // F 用包围盒聚焦选中资产（输入控件持有焦点时不消费快捷键，先 blur）。
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  const poseBefore = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  await page.keyboard.press('f');
  await waitForRenderedFrame(page);
  const poseAfter = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  // F 聚焦包围盒中心：旋转/缩放后的不对称树冠允许中心偏离锚点数米，
  // 阈值仍远小于「未聚焦」（target 停在 (0,0,0)，距树 >6m）。
  expect(Math.abs(poseAfter.target[0] - 6)).toBeLessThan(4.5);
  expect(Math.abs(poseAfter.target[2] - 1)).toBeLessThan(4.5);
  expect(poseAfter.target).not.toEqual(poseBefore.target);

  // 数值输入 clamp：缩放只接受 0.1–10；随后恢复 2，并把机位切到近距取景 (32,28,32)→(0,0,0) 再做删除段。
  // 这是一次显式的近距取景，不是「回到默认视角」：产品默认机位由 computeSiteCameraPose 按场地尺寸算
  // （500×500 时在数百米外），(32,28,32)→(0,0,0) 是改造前默认机位的字面量，离作业区近。F 聚焦只改
  // 运行时机位、不写回 store，所以这条相机命令会真正生效，并在删除段读 historyBeforeDelete 之前入栈。
  await page.getByLabel('资产缩放').fill('15');
  store = await readStore(page);
  expect(store.assets[0]!.scale).toBeCloseTo(10, 6);
  await page.getByLabel('资产缩放').fill('0.02');
  store = await readStore(page);
  expect(store.assets[0]!.scale).toBeCloseTo(0.1, 6);
  await page.getByLabel('资产缩放').fill('2');
  store = await readStore(page);
  expect(store.assets[0]!.scale).toBeCloseTo(2, 6);
  await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const { position, target } = useEditorStore.getState().project.camera;
    useEditorStore.getState().recordCameraGesture({ position, target }, { position: [32, 28, 32], target: [0, 0, 0] });
  }, storeModulePath);
  await waitForRenderedFrame(page);

  // Delete 删除选中资产，撤销/重做完整恢复（tree1 经真实点击选中后一直保持选中；
  // 输入控件持有焦点时不消费快捷键，先 blur 再按 Delete）。
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await page.keyboard.press('q');
  store = await readStore(page);
  expect(store.selection).toEqual({ kind: 'asset', id: tree1.id });
  const historyBeforeDelete = store.undoCount;
  await page.keyboard.press('Delete');
  store = await readStore(page);
  expect(store.assets).toHaveLength(2);
  expect(store.selection).toBeNull();
  const deleteCommand = store.undoStack[historyBeforeDelete];
  expect(deleteCommand?.patches).toHaveLength(1);
  expect(deleteCommand?.patches[0]!.after).toBeUndefined();
  await page.keyboard.press('Control+z');
  store = await readStore(page);
  expect(store.assets).toHaveLength(3);
  expect(store.assets[0]!.id).toBe(tree1.id);
  await page.keyboard.press('Control+y');
  store = await readStore(page);
  expect(store.assets).toHaveLength(2);

  // 删除后新增复用形态槽：同种剩余 2 棵 → 新 seed = slot 2。
  await page.getByTestId('asset-drawer').getByRole('button', { name: '香樟', exact: true }).click();
  await placeTreeAt(page, 18, 4);
  await waitForSettled(page);
  store = await readStore(page);
  expect(store.assets).toHaveLength(3);
  expect(store.assets[2]!.seed).toBe(morphSeedOf('asset_tree_camphor', 2));

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('flowerbed recompute leaves unrelated trees untouched', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  await drawRegionRectangle(page, [[-12, -8], [-4, -8], [-4, 0], [-12, 0]]);
  await page.getByLabel('区域类别').selectOption('flowerbed');
  await waitForSettled(page);

  await armCamphorPlacement(page);
  await placeTreeAt(page, 12, 6);
  await waitForSettled(page);

  const store = await readStore(page);
  const tree = store.assets[0]!;
  const before = await assetSnapshot(page, tree.id);

  // 重算花坛：密度 1 → 2 只重算区域 owner。
  await page.keyboard.press('q');
  const regionPoint = await groundToScreen(page, -8, -4);
  await page.mouse.click(regionPoint.clientX, regionPoint.clientY);
  await page.getByLabel('区域密度').fill('2');
  await waitForSettled(page);

  const after = await assetSnapshot(page, tree.id);
  expect(after.children[0]!.geometryUuid).toBe(before.children[0]!.geometryUuid);
  expect(after.children[0]!.instanceMatrix).toEqual(before.children[0]!.instanceMatrix);
  const storeAfter = await readStore(page);
  const treeAfter = storeAfter.assets[0]!;
  expect(treeAfter.seed).toBe(tree.seed);
  expect(treeAfter.position).toEqual(tree.position);
  expect(treeAfter.rotationY).toBe(tree.rotationY);
  expect(treeAfter.scale).toBe(tree.scale);

  const keys = await page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys());
  expect(keys).toContain(`asset:${tree.id}`);
  expect(keys.some((key) => key.startsWith('region:'))).toBe(true);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('camphor materials render wind and contact shadow without shader errors', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  await armCamphorPlacement(page);
  await placeTreeAt(page, 0, 0);
  await waitForSettled(page);

  // 选中并按 F 聚焦。
  await page.keyboard.press('q');
  const placedTree = (await readStore(page)).assets[0]!;
  const treeScreen = await groundToScreen(page, placedTree.position[0], -placedTree.position[2]);
  await page.mouse.click(treeScreen.clientX, treeScreen.clientY);
  await page.keyboard.press('f');
  await waitForRenderedFrame(page);

  // 冻结 uTime=0 截图；uTime=1 验证风动变化（页内采样等待落帧，替换固定时长轮询）。
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.setMaterialTime(0));
  await waitForRenderedFrame(page);
  // 留档图取整页（取图时机不变）；像素比较只截视口画布（#viewport 里唯一的一张画布；资产库缩略图是
  // <img>，不在其内）。整页截图里混有与风动无关的异步界面变化：底部资产库卡片的缩略图是空闲分帧、
  // 先占位后填充的，实测单凭它就能让 visiblyDifferent 成立，不能拿来证明「风动变了」。
  await page.screenshot({ path: 'docs/acceptance/stage1/tree-near.png', animations: 'disabled' });
  const viewportCanvas = page.locator('#viewport canvas');
  const frozen = await viewportCanvas.screenshot({ animations: 'disabled' });
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.setMaterialTime(1));
  await waitForRenderedFrame(page);
  const windy = await viewportCanvas.screenshot({ animations: 'disabled' });
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.setMaterialTime(0));
  await waitForRenderedFrame(page);
  const restored = await viewportCanvas.screenshot({ animations: 'disabled' });
  // 先证「同状态不不同」：uTime 回到 0 后与 frozen 是同一状态，不得被判成不同——否则下一条的「不同」
  // 可能来自与风动无关的画面变化。再证「异状态不同」。
  expect(visiblyDifferent(await frameDifference(page, frozen, restored)),
    'same state (uTime back to 0) must not read as a visible change').toBe(false);
  expect(visiblyDifferent(await frameDifference(page, frozen, windy)), 'uTime=1 must change the rendered wind displacement').toBe(true);

  // 接触阴影视角：太阳位于世界 (+x,−z) 象限，影子落向 (−x,+z)——从 (+x,+z) 一侧低位取景。
  await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const { position, target } = useEditorStore.getState().project.camera;
    useEditorStore.getState().recordCameraGesture(
      { position, target },
      { position: [13, 4.2, 15], target: [-0.5, 2.4, 1.5] },
    );
  }, storeModulePath);
  await waitForRenderedFrame(page);
  await page.screenshot({ path: 'docs/acceptance/stage1/tree-shadow.png', animations: 'disabled' });
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.setMaterialTime(null));

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
