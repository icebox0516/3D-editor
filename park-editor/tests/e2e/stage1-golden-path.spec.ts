import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { unzipSync } from 'fflate';
import type { CameraPose, ParkProject } from '../../src/domain/project';

/**
 * 计划 Task 13 Step 1 + Step 3：阶段 1 完整黄金路径 + 近中远视觉证据。
 * 按用户顺序一次完成：空白底座 → 导入底图 → 描摹花坛 → 自然混植 → 调密度 →
 * 编辑顶点 → 两条交叉园路 → 放香樟并移动/旋转/缩放 → 撤销/重做 → 图层开关 →
 * 保存 → 刷新恢复 → 打开文件继续编辑 → 导出查看器 ZIP。
 * 每步断言状态栏、选中对象与生成 ready；全程控制台零错误（含 WebGL shader）。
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

type DevBridge = {
  isLayerVisible(id: string): boolean;
  getCameraPose(): CameraPose;
  setMaterialTime(seconds: number | null): void;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
};

type ParkDev = { generationLog(): GenerationLogEntry[] };

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

/**
 * 页内采样等待（Task 3 Step 5，阶段 1 遗留④替换轮询）：在途帧等其落帧、
 * 空闲立即返回——截图/画面断言据此替代固定时长 waitForTimeout。
 */
async function waitForRenderedFrame(page: Page): Promise<void> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
}

const storeModulePath = '/src/state/editorStore.ts';
const fixturePath = fileURLToPath(new URL('../fixtures/reference.png', import.meta.url));
const acceptanceDir = fileURLToPath(new URL('../../docs/acceptance/stage1', import.meta.url));

interface StateSnapshot {
  project: ParkProject;
  generation: Record<string, { status: string; message?: string }>;
  undoCount: number;
  redoCount: number;
  selection: { kind: string; id: string } | null;
}

async function readProjectState(page: Page): Promise<StateSnapshot> {
  return page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      project: state.project,
      generation: state.generation,
      undoCount: state.undoStack.length,
      redoCount: state.redoStack.length,
      selection: state.selection,
    };
  }, storeModulePath);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!(window as TestWindow).__parkDev),
    { timeout: 60_000 },
  ).toBe(true);
}

async function groundToScreen(page: Page, x: number, y: number) {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
}

/** 等待生成链稳定并断言全部 owner ready（单次 evaluate 原子读，连续两轮采样日志长度不变）。 */
async function expectAllReady(page: Page, timeout = 60_000): Promise<void> {
  const readSnapshot = () => page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const generation = useEditorStore.getState().generation;
    const owners = Object.keys(generation);
    const allReady = owners.length > 0 && owners.every((owner) => generation[owner]?.status === 'ready');
    return { allReady, logLength: (window as TestWindow).__parkDev!.generationLog().length };
  }, storeModulePath);
  await expect.poll(async () => (await readSnapshot()).allReady, { timeout }).toBe(true);
  let previous = -1;
  await expect.poll(async () => {
    const { logLength } = await readSnapshot();
    const stable = logLength === previous;
    previous = logLength;
    return stable ? logLength : -1;
  }, { timeout: 30_000 }).toBeGreaterThan(0);
  await expect(page.getByTestId('generation-status')).toHaveCount(0);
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

async function drawPathByEnter(page: Page, points: ReadonlyArray<[number, number]>) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  for (const [x, y] of points) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
}

/** 三档机位截图（计划 Step 3）：固定 seed/环境 + uTime=0，focusBounds 确定性取景。 */
async function captureEvidenceShot(
  page: Page,
  name: string,
  bounds: [[number, number, number], [number, number, number]],
): Promise<void> {
  await page.evaluate((box) => {
    (window as TestWindow).__PARK_EDITOR_DEV__!.focusBounds(box[0], box[1]);
  }, bounds);
  await waitForRenderedFrame(page);
  await page.locator('#viewport canvas').screenshot({ path: path.join(acceptanceDir, name) });
}

test('阶段 1 黄金路径：从空白底座到查看器导出的完整用户顺序', async ({ page }) => {
  test.setTimeout(600_000);
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  await mkdir(acceptanceDir, { recursive: true });

  // ① 空白默认底座。
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await expect(page.locator('#viewport canvas')).toBeVisible();
  let state = await readProjectState(page);
  expect(state.project.regions).toHaveLength(0);
  expect(state.project.paths).toHaveLength(0);
  expect(state.project.assets).toHaveLength(0);
  expect(state.selection).toBeNull();
  await expect(page.getByTestId('status-selection')).toHaveText('已选 0');
  await expect(page.getByTestId('status-cursor')).toContainText('X 0.00 Y 0.00');
  // ①′ 空闲全局属性面命名项目（单一上下文〔Task 1〕：⑪ 保存前不再有并行属性面）。
  await page.getByRole('textbox', { name: '项目名称' }).fill('黄金路径园区');

  // ② 导入底图。
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '导入参考底图' }).click();
  await (await chooser).setFiles(fixturePath);
  await expect.poll(async () => (await readProjectState(page)).project.referenceImage?.name)
    .toBe('reference.png');

  // ③ 描摹花坛：绘制区域 → 类别 → 自然混植预设（默认值）。
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  state = await readProjectState(page);
  expect(state.project.regions).toHaveLength(1);
  expect(state.selection).toEqual({ kind: 'region', id: state.project.regions[0]!.id });
  await expect(page.getByTestId('status-selection')).toHaveText('已选 1');
  await expect(page.getByTestId('status-area')).toContainText(/^面积 9[56]\.\d{2} m²$/);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
  await expect(page.getByRole('combobox', { name: '区域预设' })).toHaveValue('natural-mixed');
  await expect(page.getByRole('spinbutton', { name: '区域密度' })).toBeVisible();
  await expectAllReady(page);

  // ④ 调密度。
  await page.getByRole('spinbutton', { name: '区域密度' }).fill('2');
  await expectAllReady(page);
  state = await readProjectState(page);
  expect(state.project.regions[0]!.params.density).toBe(2);

  // ⑤ 编辑顶点：拖 (6,4) → (9,6)（选中花坛后顶点手柄可见；(-3,-2) 避开十字路占位）。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const regionCenter = await groundToScreen(page, -3, -2);
  await page.mouse.click(regionCenter.clientX, regionCenter.clientY);
  const areaBeforeDrag = await page.getByTestId('status-area').textContent();
  const vertexStart = await groundToScreen(page, 6, 4);
  const vertexEnd = await groundToScreen(page, 9, 6);
  await page.mouse.move(vertexStart.clientX, vertexStart.clientY);
  await page.mouse.down();
  await page.mouse.move(vertexEnd.clientX, vertexEnd.clientY, { steps: 6 });
  await page.mouse.up();
  state = await readProjectState(page);
  expect(state.project.regions[0]!.outline[2]!.x).toBeCloseTo(9, 1);
  expect(state.project.regions[0]!.outline[2]!.y).toBeCloseTo(6, 1);
  const areaAfterDrag = await page.getByTestId('status-area').textContent();
  expect(areaAfterDrag, '顶点编辑后状态栏面积必须更新').not.toBe(areaBeforeDrag);
  await expectAllReady(page);

  // ⑥ 两条交叉园路（共享路网 owner，路口并集）。
  await drawPathByEnter(page, [[-10, 0], [0, 0], [10, 0]]);
  await drawPathByEnter(page, [[0, -10], [0, 10]]);
  state = await readProjectState(page);
  expect(state.project.paths).toHaveLength(2);
  // 地面拾取存在亚毫米级 raycast 浮点误差，逐点近似断言。
  const expectedPaths: ReadonlyArray<[number, number]>[] = [
    [[-10, 0], [0, 0], [10, 0]],
    [[0, -10], [0, 10]],
  ];
  for (const [pathIndex, expected] of expectedPaths.entries()) {
    expect(state.project.paths[pathIndex]!.points).toHaveLength(expected.length);
    for (const [pointIndex, [x, y]] of expected.entries()) {
      expect(state.project.paths[pathIndex]!.points[pointIndex]!.x).toBeCloseTo(x, 2);
      expect(state.project.paths[pathIndex]!.points[pointIndex]!.y).toBeCloseTo(y, 2);
    }
  }
  await expectAllReady(page);

  // ⑦ 放香樟并移动/旋转/缩放（底部资产库默认展开停靠，Task 1）。
  await page.getByTestId('asset-drawer').getByRole('button', { name: '香樟', exact: true }).click();
  const spot = await groundToScreen(page, -12, -8);
  await page.mouse.click(spot.clientX, spot.clientY);
  state = await readProjectState(page);
  expect(state.project.assets).toHaveLength(1);
  expect(state.project.assets[0]!.position[0]).toBeCloseTo(-12, 1);
  expect(state.project.assets[0]!.position[2]).toBeCloseTo(8, 1);
  expect(state.project.assets[0]!.assetId).toBe('asset_tree_camphor');
  // seed 取形态槽确定性哈希（非随机）：整数；后续恢复/打开文件步骤再断言逐位一致。
  expect(Number.isInteger(state.project.assets[0]!.seed)).toBe(true);
  await expectAllReady(page);
  // 选中香樟后在属性面板用数值输入移动/旋转/缩放。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const treeSpot = await groundToScreen(page, -12, -8);
  await page.mouse.click(treeSpot.clientX, treeSpot.clientY);
  state = await readProjectState(page);
  expect(state.selection).toEqual({ kind: 'asset', id: state.project.assets[0]!.id });
  await expect(page.getByRole('group', { name: '资产属性' })).toBeVisible();
  await page.getByRole('spinbutton', { name: '资产位置 X' }).fill('-14');
  await page.getByRole('spinbutton', { name: '资产旋转' }).fill('90');
  await page.getByRole('spinbutton', { name: '资产缩放' }).fill('1.5');
  state = await readProjectState(page);
  expect(state.project.assets[0]!.position[0]).toBeCloseTo(-14, 1);
  expect(state.project.assets[0]!.rotationY).toBeCloseTo(Math.PI / 2, 3);
  expect(state.project.assets[0]!.scale).toBeCloseTo(1.5, 2);
  await expect(page.getByTestId('status-selection')).toHaveText('已选 1');
  await page.locator('h1').click();

  // ⑧ 撤销/重做：三条变换命令整体回退与恢复。
  await page.keyboard.press('Control+z');
  await page.keyboard.press('Control+z');
  await page.keyboard.press('Control+z');
  state = await readProjectState(page);
  expect(state.project.assets[0]!.scale).toBeCloseTo(1, 5);
  expect(state.project.assets[0]!.rotationY).toBeCloseTo(0, 5);
  expect(state.project.assets[0]!.position[0]).toBeCloseTo(-12, 1);
  expect(state.redoCount).toBe(3);
  await page.keyboard.press('Control+y');
  await page.keyboard.press('Control+y');
  await page.keyboard.press('Control+y');
  state = await readProjectState(page);
  expect(state.project.assets[0]!.scale).toBeCloseTo(1.5, 2);
  expect(state.project.assets[0]!.rotationY).toBeCloseTo(Math.PI / 2, 3);
  expect(state.project.assets[0]!.position[0]).toBeCloseTo(-14, 1);

  // ⑨ 图层开关：关闭/恢复道路层（图层开关收进右栏场景树顶部，Task 1）。
  const pathsToggle = page.getByTestId('layer-toggle-layer-paths');
  await expect(pathsToggle).toHaveAttribute('aria-pressed', 'true');
  await pathsToggle.click();
  state = await readProjectState(page);
  const pathsLayer = state.project.layers.find((layer) => layer.id === 'layer-paths')!;
  expect(pathsLayer.visible).toBe(false);
  expect(await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.isLayerVisible('layer-paths')))
    .toBe(false);
  await pathsToggle.click();
  state = await readProjectState(page);
  expect(state.project.layers.find((layer) => layer.id === 'layer-paths')!.visible).toBe(true);
  await page.keyboard.press('Escape');
  await expectAllReady(page);

  // ⑩ Step 3 视觉证据：固定 seed/环境 + uTime=0，三档总览与三处特写。
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.setMaterialTime(0));
  await page.waitForTimeout(300);
  await captureEvidenceShot(page, 'overview-far.png', [[-55, 0, -40], [55, 18, 40]]);
  await captureEvidenceShot(page, 'overview-mid.png', [[-22, 0, -16], [22, 14, 16]]);
  await captureEvidenceShot(page, 'overview-near.png', [[-12, 0, -9], [12, 10, 9]]);
  await captureEvidenceShot(page, 'junction-detail.png', [[-3, 0, -3], [3, 8, 3]]);
  await captureEvidenceShot(page, 'flowerbed-detail.png', [[-7, 0, -5], [10, 4, 7]]);
  // 香樟在设计 (-14,-8)（three z = +8）；树高 12m 级取景框。
  await captureEvidenceShot(page, 'tree-detail.png', [[-18, 0, 5], [-10, 12, 11]]);
  // 视图复位检查：中键环绕改变机位后（Task 2 后左键只留选择），F 聚焦把相机带回选中对象。
  state = await readProjectState(page);
  expect(state.selection).toEqual({ kind: 'asset', id: state.project.assets[0]!.id });
  const poseBefore = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  const canvas = page.locator('#viewport canvas');
  const box = await canvas.boundingBox();
  expect(box).not.toBeNull();
  await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await page.mouse.down({ button: 'middle' });
  await page.mouse.move(box!.x + box!.width / 2 + 200, box!.y + box!.height / 2 - 100, { steps: 12 });
  await page.mouse.up({ button: 'middle' });
  await page.waitForTimeout(200);
  const poseDragged = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  expect(JSON.stringify(poseDragged)).not.toBe(JSON.stringify(poseBefore));
  await page.keyboard.press('f');
  await page.waitForTimeout(200);
  const poseFocused = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  expect(JSON.stringify(poseFocused)).not.toBe(JSON.stringify(poseDragged));
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.setMaterialTime(null));

  // ⑪ 保存 .park.json（项目名已在 ①′ 空闲态命名——单一上下文〔Task 1〕无并行属性面）。
  const before = await readProjectState(page);
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '保存项目', exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('黄金路径园区.park.json');
  await expect(page.getByTestId('file-status')).toContainText('已保存 黄金路径园区.park.json');
  const savedPath = await download.path();
  const saved: ParkProject = JSON.parse(await readFile(savedPath!, 'utf8'));
  expect(saved.regions).toEqual(before.project.regions);
  expect(saved.paths).toEqual(before.project.paths);
  expect(saved.assets).toEqual(before.project.assets);
  expect(saved.referenceImage?.dataUrl).toBe(before.project.referenceImage?.dataUrl);

  // ⑫ 刷新触发恢复：恢复对话框出现，选择「恢复」回到编辑内容。
  await page.reload();
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await expect(page.getByTestId('recovery-dialog')).toBeVisible({ timeout: 10_000 });
  await page.getByTestId('recovery-restore').click();
  await expect(page.getByTestId('recovery-dialog')).toHaveCount(0);
  await expectAllReady(page);
  state = await readProjectState(page);
  expect(state.project.name).toBe('黄金路径园区');
  expect(state.project.regions).toHaveLength(1);
  expect(state.project.paths).toHaveLength(2);
  expect(state.project.assets).toHaveLength(1);
  expect(state.project.regions[0]!.params.density).toBe(2);
  expect(state.project.assets[0]!.scale).toBeCloseTo(1.5, 2);

  // ⑬ 打开保存文件继续编辑。
  const openChooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '打开项目' }).click();
  await (await openChooser).setFiles(savedPath!);
  await expect(page.getByTestId('file-status')).toContainText('已打开项目 黄金路径园区');
  await expectAllReady(page);
  state = await readProjectState(page);
  expect(state.project.id).toBe(saved.id);
  expect(state.project.regions).toEqual(saved.regions);
  expect(state.project.assets).toEqual(saved.assets);
  // 继续编辑：密度 2 → 2.2。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const center = await groundToScreen(page, -3, -2);
  await page.mouse.click(center.clientX, center.clientY);
  await expect(page.getByRole('spinbutton', { name: '区域密度' })).toBeVisible();
  await page.getByRole('spinbutton', { name: '区域密度' }).fill('2.2');
  await expectAllReady(page);
  state = await readProjectState(page);
  expect(state.project.regions[0]!.params.density).toBe(2.2);

  // ⑭ 导出查看器 ZIP（底图不得进入查看器工程）。
  await page.getByRole('button', { name: '文件', exact: true }).click();
  const exportButton = page.getByTestId('export-viewer');
  await expect(exportButton).toBeVisible();
  await expect(exportButton).toHaveAttribute('aria-disabled', 'false');
  const zipDownloadPromise = page.waitForEvent('download');
  await exportButton.click();
  const zipDownload = await zipDownloadPromise;
  expect(zipDownload.suggestedFilename()).toBe('黄金路径园区-viewer.zip');
  await expect(page.getByTestId('file-status')).toContainText('已导出 黄金路径园区-viewer.zip');
  const zipBytes = new Uint8Array(await readFile((await zipDownload.path())!));
  const entries = unzipSync(zipBytes);
  const manifestText = new TextDecoder().decode(entries['public/snapshot/manifest.json']!);
  expect(manifestText).not.toContain('data:image');
  expect(manifestText).not.toContain('referenceImage');

  // 全程零控制台错误（含 WebGL shader 错误）。
  const shaderErrors = consoleErrors.filter((text) => /shader|glsl|webgl/i.test(text));
  expect(shaderErrors, `WebGL shader 错误：${shaderErrors.join(' | ')}`).toHaveLength(0);
  expect(consoleErrors, `控制台错误：${consoleErrors.join(' | ')}`).toHaveLength(0);
});
