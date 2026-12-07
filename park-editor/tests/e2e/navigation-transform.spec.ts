import { expect, test, type Page } from '@playwright/test';

/**
 * 计划 Task 2 Step 3/4 定向 e2e：相机导航手势（中键环绕/Shift＋中键平移/滚轮缩放/
 * Ctrl＋左键兜底、左键只留选择）、工具取消（Esc/右键回选择）、Q/W/E/R 变换 gizmo
 * （区域代理整体变换＋一次拖拽一条撤销＋松手重算、统一等比模式、锚点＝包围盒底面中心）、
 * 参考底图 locked 手势禁用但导航可用。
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

type ParkDev = {
  generationLog(): GenerationLogEntry[];
};

type DevBridge = {
  getCameraPose(): { position: number[]; target: number[] };
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  worldToScreen(x: number, y: number, z: number): { clientX: number; clientY: number } | null;
  getGizmoState(): {
    active: boolean;
    mode: string | null;
    target: { kind: string; id?: string } | null;
    unit: number;
    handles: Array<{ name: string; clientX: number; clientY: number }>;
  };
};

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

type StoreSnapshot = {
  tool: string;
  selection: { kind: string; id: string } | null;
  draft: { points: Array<{ x: number; y: number }> } | null;
  regions: Array<{ id: string; outline: Array<{ x: number; y: number }> }>;
  referenceImage: { locked: boolean } | null;
  generation: Record<string, { status: string }>;
  undoCount: number;
};

const storeModulePath = '/src/state/editorStore.ts';

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      tool: state.tool,
      selection: state.selection,
      draft: state.draft,
      regions: state.project.regions.map((region) => ({ id: region.id, outline: region.outline })),
      referenceImage: state.project.referenceImage
        ? { locked: state.project.referenceImage.locked } : null,
      generation: state.generation,
      undoCount: state.undoStack.length,
    };
  }, storeModulePath);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!((window as TestWindow).__parkDev)).catch(() => false),
    { timeout: 60_000 },
  ).toBe(true);
}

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
  const settled = await page.evaluate(() => (window as TestWindow).__parkDev!.generationLog());
  for (const entry of settled) expect(entry.status, entry.message ?? 'generation entry').not.toBe('failed');
  return settled;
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

async function gizmoState(page: Page) {
  return page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getGizmoState());
}

async function dragGizmoHandle(
  page: Page,
  handle: { clientX: number; clientY: number },
  target: { clientX: number; clientY: number },
  steps = 12,
) {
  await page.mouse.move(handle.clientX, handle.clientY);
  await page.mouse.down();
  await page.mouse.move(target.clientX, target.clientY, { steps });
  await page.mouse.up();
  await page.waitForTimeout(120);
}

/** 区域轮廓设计面包围盒（宽×高）。 */
function outlineBox(outline: Array<{ x: number; y: number }>) {
  const box = outline.reduce(
    (acc, point) => ({
      minX: Math.min(acc.minX, point.x), maxX: Math.max(acc.maxX, point.x),
      minY: Math.min(acc.minY, point.y), maxY: Math.max(acc.maxY, point.y),
    }),
    { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity },
  );
  return { width: box.maxX - box.minX, height: box.maxY - box.minY };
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

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

async function dragCanvasMiddle(page: Page, shift = false) {
  const bounds = await page.locator('#viewport canvas').boundingBox();
  expect(bounds).not.toBeNull();
  const startX = bounds!.x + bounds!.width * 0.55;
  const startY = bounds!.y + bounds!.height * 0.45;
  if (shift) await page.keyboard.down('Shift');
  await page.mouse.move(startX, startY);
  await page.mouse.down({ button: 'middle' });
  await page.mouse.move(startX + 90, startY + 40, { steps: 8 });
  await page.mouse.up({ button: 'middle' });
  if (shift) await page.keyboard.up('Shift');
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
}

const vecJson = (values: number[]) => JSON.stringify(values.map((value) => value.toFixed(4)));

test('中键环绕、Shift＋中键平移、滚轮缩放；左键只留选择不再旋转相机', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  const initial = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());

  // 左键拖拽（选择工具）：相机不动。
  const bounds = await page.locator('#viewport canvas').boundingBox();
  expect(bounds).not.toBeNull();
  await page.mouse.move(bounds!.x + bounds!.width / 2, bounds!.y + bounds!.height / 2);
  await page.mouse.down();
  await page.mouse.move(bounds!.x + bounds!.width / 2 + 120, bounds!.y + bounds!.height / 2 - 60, { steps: 8 });
  await page.mouse.up();
  const afterLeft = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  expect(vecJson(afterLeft.position)).toBe(vecJson(initial.position));
  expect(vecJson(afterLeft.target)).toBe(vecJson(initial.target));

  // 中键拖拽＝环绕：机位变化、注视点不动。
  await dragCanvasMiddle(page);
  const afterOrbit = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  expect(afterOrbit.target).toEqual(initial.target);
  expect(vecJson(afterOrbit.position)).not.toBe(vecJson(initial.position));

  // Shift＋中键＝平移：机位与注视点同向变化。
  await dragCanvasMiddle(page, true);
  const afterPan = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  expect(vecJson(afterPan.target)).not.toBe(vecJson(afterOrbit.target));
  expect(vecJson(afterPan.position)).not.toBe(vecJson(afterOrbit.position));

  // 滚轮＝缩放：机位沿视线靠近，注视点不动。
  await page.mouse.move(bounds!.x + bounds!.width / 2, bounds!.y + bounds!.height / 2);
  await page.mouse.wheel(0, -240);
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
  const afterZoom = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  expect(vecJson(afterZoom.target)).toBe(vecJson(afterPan.target));
  expect(vecJson(afterZoom.position)).not.toBe(vecJson(afterPan.position));

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('无中键时 Ctrl＋左键平移兜底（仅选择工具）', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  const initial = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());

  const bounds = await page.locator('#viewport canvas').boundingBox();
  expect(bounds).not.toBeNull();
  await page.keyboard.down('Control');
  await page.mouse.move(bounds!.x + bounds!.width / 2, bounds!.y + bounds!.height / 2);
  await page.mouse.down();
  await page.mouse.move(bounds!.x + bounds!.width / 2 + 100, bounds!.y + bounds!.height / 2 + 40, { steps: 8 });
  await page.mouse.up();
  await page.keyboard.up('Control');
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
  const panned = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  expect(panned.target).not.toEqual(initial.target);
  expect(panned.position).not.toEqual(initial.position);

  // Ctrl+左键拖拽不产生点击选择（平移兜底专用）。
  const store = await readStore(page);
  expect(store.selection).toBeNull();

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('「平移」工具已删；工具/绘制激活时 Esc 与右键取消回选择', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await expect(page.getByRole('button', { name: '平移', exact: true })).toHaveCount(0);

  // 绘制区域 → 右键取消：清草稿并回选择。
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  const first = await groundToScreen(page, -10, -6);
  await page.mouse.click(first.clientX, first.clientY);
  let store = await readStore(page);
  expect(store.tool).toBe('draw-region');
  expect(store.draft?.points).toHaveLength(1);
  await page.mouse.click(
    (await page.locator('#viewport canvas').boundingBox())!.x + 40,
    (await page.locator('#viewport canvas').boundingBox())!.y + 40,
    { button: 'right' },
  );
  store = await readStore(page);
  expect(store.tool).toBe('select');
  expect(store.draft).toBeNull();

  // 绘制道路 → Esc 取消。
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  await page.keyboard.press('Escape');
  store = await readStore(page);
  expect(store.tool).toBe('select');

  // 放置工具 → Esc 取消（放置目标清空）。
  await page.getByTestId('asset-drawer').getByRole('button', { name: '香樟', exact: true }).click();
  store = await readStore(page);
  expect(store.tool).toBe('place-asset');
  await page.keyboard.press('Escape');
  store = await readStore(page);
  expect(store.tool).toBe('select');

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('区域 W 整体移动：gizmo 代理一次拖拽一条撤销、松手按当前预设重算、撤销恢复', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  // 非方形花坛（10×4）：包围盒中心＝设计 (-9, -8) → 世界锚点 (-9, 0, 8)。
  const intendedOutline: ReadonlyArray<[number, number]> = [[-14, -10], [-4, -10], [-4, -6], [-14, -6]];
  await drawRegionRectangle(page, intendedOutline);
  await page.getByLabel('区域类别').selectOption('flowerbed');
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  const settledBefore = await waitForSettled(page);
  const regionReadyCount = settledBefore.filter((entry) => entry.owner.kind === 'region').length;
  expect(regionReadyCount).toBeGreaterThan(0);

  // 绘制拾取存在亚毫米浮点误差：以绘制后的轮廓快照为撤销对比基线。
  const drawnOutline = (await readStore(page)).regions[0]!.outline.map(
    (point) => ({ x: point.x, y: point.y }),
  );
  // 「轮廓画在设计位置」在这里显式核对（半毫米）：绘制点击的指针坐标被浏览器输入链路舍入到
  // float32，换算到地面的误差随视距放大，所以「y 不动」下面改为相对这份快照，而不是绝对坐标。
  expect(drawnOutline).toHaveLength(intendedOutline.length);
  for (const [index, point] of drawnOutline.entries()) {
    expect(point.x, `drawn[${index}].x`).toBeCloseTo(intendedOutline[index]![0], 3);
    expect(point.y, `drawn[${index}].y`).toBeCloseTo(intendedOutline[index]![1], 3);
  }
  // 回选择工具（绘制完成后仍在 draw-region），点击中心选中区域 → W 进入移动 gizmo。
  await page.keyboard.press('q');
  const center = await groundToScreen(page, -9, -8);
  await page.mouse.click(center.clientX, center.clientY);
  let store = await readStore(page);
  expect(store.selection?.kind).toBe('region');
  await page.keyboard.press('w');
  expect((await readStore(page)).tool).toBe('move');
  const gizmo = await gizmoState(page);
  expect(gizmo.active).toBe(true);
  expect(gizmo.mode).toBe('translate');
  expect(gizmo.target).toEqual({ kind: 'region', id: store.selection!.id });

  // X 轴手柄沿世界 +x 拖 4m：轮廓整体 +4（设计 x），y 不动。
  // 轴拖拽位移＝鼠标平面点−手柄起点，目标落点需加回 0.25u 手柄偏移。
  const undoBefore = store.undoCount;
  const xAxis = gizmo.handles.find((handle) => handle.name === 'X')!;
  const target = await worldToScreen(page, -9 + 4 + gizmo.unit * 0.25, 0, 8);
  await dragGizmoHandle(page, xAxis, target);
  store = await readStore(page);
  expect(store.undoCount).toBe(undoBefore + 1);
  const moved = store.regions[0]!.outline;
  expect(moved[0]!.x).toBeCloseTo(-10, 0);
  expect(moved[0]!.y).toBeCloseTo(drawnOutline[0]!.y, 6);
  expect(moved[2]!.x).toBeCloseTo(0, 0);
  expect(moved[2]!.y).toBeCloseTo(drawnOutline[2]!.y, 6);

  // 松手重算：region owner 按当前预设重新请求（携新轮廓）。
  const settledAfter = await waitForSettled(page);
  const regionAfter = settledAfter.filter((entry) => entry.owner.kind === 'region').length;
  expect(regionAfter).toBeGreaterThan(regionReadyCount);

  // 撤销一次恢复变换前。
  await page.keyboard.press('Control+z');
  store = await readStore(page);
  const restored = store.regions[0]!.outline;
  for (const [index, point] of restored.entries()) {
    expect(point.x).toBeCloseTo(drawnOutline[index]!.x, 6);
    expect(point.y).toBeCloseTo(drawnOutline[index]!.y, 6);
  }
  await waitForSettled(page);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('区域 R 缩放为统一等比模式：抓 X 轴手柄结果仍等比（非等比不可达）', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  await drawRegionRectangle(page, [[-14, -10], [-4, -10], [-4, -6], [-14, -6]]);
  await page.getByLabel('区域类别').selectOption('flowerbed');
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await waitForSettled(page);

  await page.keyboard.press('q');
  const center = await groundToScreen(page, -9, -8);
  await page.mouse.click(center.clientX, center.clientY);
  await page.keyboard.press('r');
  expect((await readStore(page)).tool).toBe('scale');
  const gizmo = await gizmoState(page);
  expect(gizmo.mode).toBe('scale');

  // 抓 X 轴手柄（轴手柄名义上逐轴）：沿轴 0.25u → 0.5u = ×2，结果必须等比。
  const xAxis = gizmo.handles.find((handle) => handle.name === 'X')!;
  const target = await worldToScreen(page, -9 + gizmo.unit * 0.5, 0, 8);
  await dragGizmoHandle(page, xAxis, target);
  const store = await readStore(page);
  const box = outlineBox(store.regions[0]!.outline);
  expect(box.width).toBeCloseTo(20, 0);
  expect(box.height).toBeCloseTo(8, 0);
  // 等比：宽高同倍率（纵横比 10/4 保持）。
  expect(box.width / box.height).toBeCloseTo(10 / 4, 1);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('区域 E 旋转：绕包围盒底面中心的世界 Y 旋转', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  await drawRegionRectangle(page, [[-14, -10], [-4, -10], [-4, -6], [-14, -6]]);
  await page.getByLabel('区域类别').selectOption('flowerbed');
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await waitForSettled(page);

  await page.keyboard.press('q');
  const center = await groundToScreen(page, -9, -8);
  await page.mouse.click(center.clientX, center.clientY);
  await page.keyboard.press('e');
  expect((await readStore(page)).tool).toBe('rotate');
  const gizmo = await gizmoState(page);
  expect(gizmo.mode).toBe('rotate');

  // Y 旋转环：按 TransformControls 旋转公式解算切向拖拽距离（angle＝弦·切向×20/d），
  // 从环上东点沿世界切向拖出确定性 90°。锚点＝轮廓包围盒底面中心＝设计 (-9,-8)。
  const ring = gizmo.handles.find((handle) => handle.name === 'Y')!;
  const anchorWorld: [number, number, number] = [-9, 0, 8];
  const pose = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  const cam = [pose.position[0], pose.position[1], pose.position[2]];
  const eyeV = [cam[0] - anchorWorld[0], cam[1] - anchorWorld[1], cam[2] - anchorWorld[2]];
  const d = Math.hypot(eyeV[0], eyeV[1], eyeV[2]);
  // 旋转平面是相机朝向平面（法向＝视线方向 cam−target），不是朝向锚点的 eye。
  const n = [cam[0] - pose.target[0], cam[1] - pose.target[1], cam[2] - pose.target[2]];
  const nLen = Math.hypot(n[0], n[1], n[2]);
  n[0] /= nLen; n[1] /= nLen; n[2] /= nLen;
  // 环上东点 E（世界）→ 抓取射线 C→E 与旋转平面（过锚点、法向 n）的交点 E'。
  const ringEast = [anchorWorld[0] + gizmo.unit * 0.5, anchorWorld[1], anchorWorld[2]];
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
  await dragGizmoHandle(page, ring, ringTarget);
  const store = await readStore(page);
  const outline = store.regions[0]!.outline;
  // 刚体旋转：顶点到锚点（包围盒底面中心＝设计 (-9,-8)）距离不变，且顶点离开原位。
  const first = outline[0]!;
  expect(Math.hypot(first.x + 9, first.y + 8)).toBeCloseTo(Math.hypot(-5, -2), 1);
  expect(first.x).not.toBeCloseTo(-14, 1);
  // 旋转角：首边向量（绘制时 ≈ 世界 +x）旋转后 ≈ ±90°（容 15° 投影残差）。
  const edge = { x: outline[1]!.x - outline[0]!.x, y: outline[1]!.y - outline[0]!.y };
  const edgeAngle = Math.atan2(edge.y, edge.x);
  expect(Math.abs(Math.abs(edgeAngle) - Math.PI / 2)).toBeLessThan(Math.PI / 12);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('参考底图 locked：底图手势全禁（gizmo 不挂接）但导航可用；解锁后恢复', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  // 注入锁定底图并选中（场景树底图节点 id 固定 reference-image）。
  await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const project = useEditorStore.getState().project;
    useEditorStore.setState({
      project: {
        ...project,
        referenceImage: {
          dataUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
          name: 'locked.png', aspectRatio: 1, position: [0, 0], rotation: 0, scale: 1,
          opacity: 0.55, visible: true, locked: true,
        },
      },
      selection: { kind: 'reference-image', id: 'reference-image' },
    });
  }, storeModulePath);

  // W/E/R 对锁定底图不进入变换工具（底图手势全禁）。
  for (const key of ['w', 'e', 'r']) {
    await page.keyboard.press(key);
    expect((await readStore(page)).tool, `locked reference + ${key}`).toBe('select');
  }
  expect((await gizmoState(page)).active).toBe(false);

  // 导航可用：中键环绕仍改变机位。
  const before = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  await dragCanvasMiddle(page);
  const after = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  expect(vecJson(after.position)).not.toBe(vecJson(before.position));

  // 解锁：W 挂接底图 gizmo（底图手势恢复）。
  await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    useEditorStore.getState().updateReferenceImage({ locked: false }, { label: '解锁底图' });
  }, storeModulePath);
  await page.keyboard.press('w');
  expect((await readStore(page)).tool).toBe('move');
  const gizmo = await gizmoState(page);
  expect(gizmo.active).toBe(true);
  expect(gizmo.target).toEqual({ kind: 'reference-image' });

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('独立资产 gizmo 移动：一次拖拽一条撤销、矩阵与设计源一致', async ({ page }) => {
  test.setTimeout(240_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);

  await page.getByTestId('asset-drawer').getByRole('button', { name: '香樟', exact: true }).click();
  const spot = await groundToScreen(page, 6, -4);
  await page.mouse.move(spot.clientX, spot.clientY);
  await page.mouse.click(spot.clientX, spot.clientY);
  await waitForSettled(page);

  await page.keyboard.press('q');
  const treeScreen = await groundToScreen(page, 6, -4);
  await page.mouse.click(treeScreen.clientX, treeScreen.clientY);
  const selected = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    return useEditorStore.getState().selection;
  }, storeModulePath);
  expect(selected?.kind).toBe('asset');

  await page.keyboard.press('w');
  const gizmo = await gizmoState(page);
  expect(gizmo.mode).toBe('translate');
  expect(gizmo.target).toEqual({ kind: 'asset', id: selected!.id });
  const xAxis = gizmo.handles.find((handle) => handle.name === 'X')!;
  const before = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const asset = useEditorStore.getState().project.assets[0]!;
    return { position: asset.position, undo: useEditorStore.getState().undoStack.length };
  }, storeModulePath);
  const target = await worldToScreen(
    page, before.position[0] + 6 + gizmo.unit * 0.25, before.position[1], before.position[2],
  );
  await dragGizmoHandle(page, xAxis, target);
  const after = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const asset = useEditorStore.getState().project.assets[0]!;
    return { position: asset.position, undo: useEditorStore.getState().undoStack.length };
  }, storeModulePath);
  expect(after.position[0]).toBeCloseTo(before.position[0] + 6, 0);
  expect(after.position[2]).toBeCloseTo(before.position[2], 0);
  expect(after.undo).toBe(before.undo + 1);

  // 撤销一次恢复。
  await page.keyboard.press('Control+z');
  const undone = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    return useEditorStore.getState().project.assets[0]!.position;
  }, storeModulePath);
  expect(undone[0]).toBeCloseTo(before.position[0], 5);
  expect(undone[2]).toBeCloseTo(before.position[2], 5);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
