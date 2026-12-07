import { execFile, spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import http from 'node:http';
import net from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { unzipSync } from 'fflate';
import type { ParkProject } from '../../src/domain/project';

/**
 * 计划 Task 14 Step 3（2026-11-20 黄金路径双文件裁定）：阶段 2 全链黄金路径。
 * 一次用户顺序贯通：空白底座 → 草地/水面/广场/停车场各一 → 花坛两预设 →
 * 道路四预设与 T 字/拐角 → 围墙/绿篱 → 边线转路径 → 放树与资产库新资产 →
 * 整体变换 → 脱离 → 底图描摹 → 保存/恢复 → 导出查看器（分块+LOD 同机位对照、
 * 视图复位、图层显隐）；撤销/重做穿插全程（道路预设、边线转路径、整体变换、
 * 脱离各一轮）。`stage1-golden-path.spec.ts` 原样保留作既有功能回归（不改写）。
 *
 * 本 spec 路由进 heavy project（playwright.config.ts testMatch）：导出查看器段
 * 含临时目录 npm ci＋查看器运行时，与 viewer-export/local-regeneration 同类重载，
 * 需 workers:1 串行错峰。查看器独立安装/typecheck/build 门仍由 viewer-export.spec
 * 承接；本 spec 消费导出产物运行查看器（复位/图层/LOD 帧均运行时断言）。
 * 全程控制台零错误（含 WebGL shader）。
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
  cacheKeys(): string[];
};

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  worldToScreen(x: number, y: number, z: number): { clientX: number; clientY: number } | null;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
  waitForFrame(): Promise<number>;
  setMaterialTime(seconds: number | null): void;
  getCameraPose(): { position: number[]; target: number[] };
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
  project: ParkProject;
  revision: number;
  undoCount: number;
  redoCount: number;
  generation: Record<string, { status: string; message?: string }>;
  selection: { kind: string; id: string } | null;
};

const storeModulePath = '/src/state/editorStore.ts';
const roadNetworkModulePath = '/src/generation/roadNetwork.ts';
const fixturePath = fileURLToPath(new URL('../fixtures/reference.png', import.meta.url));
const acceptanceDir = fileURLToPath(new URL('../../docs/acceptance/stage2', import.meta.url));
// Windows 上 Node 禁止 execFile 直接执行 .cmd（spawn EINVAL）——经 cmd /c 调 npm。
const npmInvocation = process.platform === 'win32'
  ? { command: 'cmd', prefix: ['/c', 'npm'] }
  : { command: 'npm', prefix: [] as string[] };

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      project: state.project,
      revision: state.revision,
      undoCount: state.undoStack.length,
      redoCount: state.redoStack.length,
      generation: state.generation,
      selection: state.selection,
    };
  }, storeModulePath);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!(window as TestWindow).__parkDev).catch(() => false),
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

async function worldToScreen(page: Page, x: number, y: number, z: number) {
  const screen = await page.evaluate(({ x: wx, y: wy, z: wz }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.worldToScreen(wx, wy, wz) ?? null;
  }, { x, y, z });
  expect(screen, `世界点 (${x}, ${y}, ${z}) 必须投影进取景口`).not.toBeNull();
  return screen!;
}

/** 等待生成链稳定：无 pending 且日志长度连续两轮采样不变。 */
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
  return page.evaluate(() => (window as TestWindow).__parkDev!.generationLog());
}

/** 断言全部生成 owner ready 且日志无失败条目。 */
async function expectAllOwnersReady(page: Page): Promise<void> {
  const state = await readStore(page);
  const owners = Object.keys(state.generation);
  expect(owners.length).toBeGreaterThan(0);
  for (const owner of owners) {
    expect(state.generation[owner]!.status, `owner ${owner}`).toBe('ready');
  }
  const log = await page.evaluate(() => (window as TestWindow).__parkDev!.generationLog());
  for (const entry of log) {
    expect(entry.status, entry.message ?? 'generation entry').not.toBe('failed');
  }
}

async function ownerSnapshot(page: Page, ownerKey: string): Promise<SceneSnapshot | null> {
  return page.evaluate((key) => (window as TestWindow).__parkDev!.ownerSnapshot(key), ownerKey);
}

async function focusBounds(
  page: Page, min: [number, number, number], max: [number, number, number],
): Promise<void> {
  await page.evaluate(({ min: lo, max: hi }) => {
    (window as TestWindow).__PARK_EDITOR_DEV__!.focusBounds(lo, hi);
  }, { min, max });
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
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

/** 查看器页没有测试桥、固定连续渲染：等页面自己出满 2 个动画帧再截图（软件渲染约 1.4–1.8 s/帧，固定 200 ms 不到一帧）。 */
async function waitForViewerFrames(page: Page): Promise<void> {
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
}

/** 前三点单击、末点双击完成区域绘制（完成后自动选中新区域）。 */
async function drawRegionByClicks(page: Page, points: ReadonlyArray<[number, number]>) {
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  for (const point of points.slice(0, -1)) {
    const screen = await groundToScreen(page, point[0], point[1]);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = points[points.length - 1]!;
  const screen = await groundToScreen(page, last[0], last[1]);
  await page.mouse.dblclick(screen.clientX, screen.clientY);
}

/** 画一个区域并选择类别（选类别即生成——预设自动取目录默认）。返回区域索引。 */
async function drawRegionAsCategory(
  page: Page, category: string, points: ReadonlyArray<[number, number]>,
): Promise<number> {
  await drawRegionByClicks(page, points);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption(category);
  const index = (await readStore(page)).project.regions.length - 1;
  await waitForSettled(page);
  return index;
}

/** 激活绘制 → 落首点 → 选路径类别＋预设 → 落其余点 → Enter 完成。 */
async function drawPathWithPreset(
  page: Page, category: 'road' | 'wall' | 'hedge', preset: string | null,
  points: ReadonlyArray<[number, number]>,
) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  const [firstX, firstY] = points[0]!;
  const firstScreen = await groundToScreen(page, firstX, firstY);
  await page.mouse.click(firstScreen.clientX, firstScreen.clientY);
  if (category !== 'road') {
    await page.getByRole('combobox', { name: '绘制路径类别' }).selectOption(category);
  }
  if (preset !== null) {
    const label = category === 'wall' ? '绘制围墙预设'
      : category === 'hedge' ? '绘制绿篱预设' : '绘制道路预设';
    await page.getByRole('combobox', { name: label }).selectOption(preset);
  }
  for (const [x, y] of points.slice(1)) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
}

/** 回选择工具后点设计点拾取对象。 */
async function selectObjectAt(page: Page, x: number, y: number) {
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const screen = await groundToScreen(page, x, y);
  await page.mouse.click(screen.clientX, screen.clientY);
}

/** 当前项目道路连通分量 owner 键（Task 9：成员道路 ID 排序确定性推导）。 */
async function roadOwnerKeys(page: Page): Promise<string[]> {
  return page.evaluate(async ({ networkPath, storePath }) => {
    const { partitionRoadNetworks, roadNetworkOwnerId } = await import(/* @vite-ignore */ networkPath) as typeof import('../../src/generation/roadNetwork');
    const { useEditorStore } = await import(/* @vite-ignore */ storePath) as typeof import('../../src/state/editorStore');
    return partitionRoadNetworks(useEditorStore.getState().project.paths)
      .map((component) => `path-network:${roadNetworkOwnerId(component.map((entry) => entry.id))}`);
  }, { networkPath: roadNetworkModulePath, storePath: storeModulePath });
}

/** 页内真实检测器输出当前项目的 junction 分类（不重复实现检测规则）。 */
async function junctionKinds(page: Page): Promise<Array<{ x: number; y: number; kind: string }>> {
  return page.evaluate(async ({ networkPath, storePath }) => {
    const { detectRoadJunctions } = await import(/* @vite-ignore */ networkPath) as typeof import('../../src/generation/roadNetwork');
    const { useEditorStore } = await import(/* @vite-ignore */ storePath) as typeof import('../../src/state/editorStore');
    return detectRoadJunctions(useEditorStore.getState().project.paths)
      .map((junction) => ({ x: junction.x, y: junction.y, kind: junction.kind }));
  }, { networkPath: roadNetworkModulePath, storePath: storeModulePath });
}

function runLogged(npmArgs: string[], cwd: string, logPath: string): Promise<void> {
  const { command, prefix } = npmInvocation;
  const args = [...prefix, ...npmArgs];
  return new Promise((resolve, reject) => {
    execFile(command, args, { cwd, timeout: 300_000, windowsHide: true }, (error, stdout, stderr) => {
      const text = [`$ npm ${npmArgs.join(' ')}\n`, stdout.toString(), stderr.toString(),
        error ? `\n[exit ${error.code ?? 'signal'}] ${error.message}\n` : '\n[ok]\n'].join('');
      void writeFile(logPath, text).catch(() => {});
      if (error) reject(new Error(`npm ${npmArgs.join(' ')} 失败：${error.message}\n${stderr.toString().slice(-2000)}`));
      else resolve();
    });
  });
}

function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      const port = typeof address === 'object' && address !== null ? address.port : -1;
      server.close(() => resolve(port));
    });
  });
}

function waitForHttp(url: string, timeoutMs = 60_000): Promise<void> {
  const startedAt = Date.now();
  return new Promise((resolve, reject) => {
    const attempt = () => {
      const request = http.get(url, (response) => {
        response.resume();
        if (response.statusCode !== undefined && response.statusCode < 500) resolve();
        else retry();
      });
      request.on('error', retry);
    };
    const retry = () => {
      if (Date.now() - startedAt > timeoutMs) reject(new Error(`waitForHttp 超时：${url}`));
      else setTimeout(attempt, 250);
    };
    attempt();
  });
}

/** owner 快照内实例矩阵总数（分块池 InstancedMesh 逐子统计）。 */
function instanceCountOf(snapshot: SceneSnapshot): number {
  return snapshot.children.reduce((sum, child) => sum + child.instanceMatrix.length / 16, 0);
}

test('阶段 2 黄金路径：五类区域两预设道路路口围墙绿篱边线转路径新资产整体变换脱离描摹保存恢复导出查看器全链', async ({ page }) => {
  test.setTimeout(1_200_000);
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  const confirmMessages: string[] = [];
  page.on('dialog', async (dialog) => {
    confirmMessages.push(dialog.message());
    await dialog.accept();
  });
  await mkdir(acceptanceDir, { recursive: true });

  // ① 空白默认底座。
  await page.goto('/?parkTestMode=1');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await expect(page.locator('#viewport canvas')).toBeVisible();
  let state = await readStore(page);
  expect(state.project.regions).toHaveLength(0);
  expect(state.project.paths).toHaveLength(0);
  expect(state.project.assets).toHaveLength(0);
  expect(state.selection).toBeNull();
  // 空闲全局属性面命名项目（单一上下文，Task 1）。
  await page.getByRole('textbox', { name: '项目名称' }).fill('阶段二黄金路径园区');
  // 取景覆盖全部作业区（确定性机位，后续设计点均投影进取景口）。
  await focusBounds(page, [-34, 0, -36], [34, 18, 30]);

  // ② 草地/水面/广场/停车场各一（选类别即生成，预设自动取目录默认）。
  const grassIndex = await drawRegionAsCategory(page, 'grass', [[-28, -24], [-12, -24], [-12, -16], [-28, -16]]);
  const waterIndex = await drawRegionAsCategory(page, 'water', [[-28, -10], [-12, -10], [-12, -2], [-28, -2]]);
  const plazaIndex = await drawRegionAsCategory(page, 'plaza', [[-28, 2], [-12, 2], [-12, 10], [-28, 10]]);
  const parkingIndex = await drawRegionAsCategory(page, 'parking', [[-28, 14], [-8, 14], [-8, 34], [-28, 34]]);
  state = await readStore(page);
  expect(state.project.regions.map((region) => region.category))
    .toEqual(['grass', 'water', 'plaza', 'parking']);
  // 渐进点亮：类别下拉＝已注册类别全量。
  const categoryOptions = await page.getByRole('combobox', { name: '区域类别' })
    .locator('option').evaluateAll((elements) => elements.map((option) => (option as HTMLOptionElement).value));
  expect(categoryOptions).toEqual(['', 'grass', 'flowerbed', 'water', 'plaza', 'parking']);
  // 生成语义抽查：草地＝支撑面单 Mesh；水面＝盆体+水面两 Mesh 均非支撑；广场＝铺装+收边。
  const grassKey = `region:${state.project.regions[grassIndex]!.id}`;
  const waterKey = `region:${state.project.regions[waterIndex]!.id}`;
  const plazaKey = `region:${state.project.regions[plazaIndex]!.id}`;
  const parkingKey = `region:${state.project.regions[parkingIndex]!.id}`;
  const grassSnapshot = await ownerSnapshot(page, grassKey);
  expect(grassSnapshot!.children).toHaveLength(1);
  expect(grassSnapshot!.children[0]!.supportSurface).toBe(true);
  const waterSnapshot = await ownerSnapshot(page, waterKey);
  expect(waterSnapshot!.children).toHaveLength(2);
  expect(waterSnapshot!.children.every((child) => !child.supportSurface)).toBe(true);
  const plazaSnapshot = await ownerSnapshot(page, plazaKey);
  expect(plazaSnapshot!.children.filter((child) => child.supportSurface)).toHaveLength(1);
  // 停车场：默认沥青划线（铺装+标线）且车位统计非零。
  const parkingSnapshot = await ownerSnapshot(page, parkingKey);
  expect(parkingSnapshot!.children).toHaveLength(2);
  await expect(page.getByTestId('parking-stats-stalls')).not.toHaveText('0');
  await expectAllOwnersReady(page);

  // ③ 花坛两预设：自然混植（默认）＋规则花坛（萱草行列＋麦冬镶边，Task 5）。
  const naturalIndex = await drawRegionAsCategory(page, 'flowerbed', [[-8, -24], [6, -24], [6, -16], [-8, -16]]);
  state = await readStore(page);
  expect(state.project.regions[naturalIndex]!.preset).toBe('natural-mixed');
  const formalIndex = await drawRegionAsCategory(page, 'flowerbed', [[-8, -10], [6, -10], [6, -2], [-8, -2]]);
  await page.getByRole('combobox', { name: '区域预设' }).selectOption('formal-bed');
  await waitForSettled(page);
  state = await readStore(page);
  expect(state.project.regions[formalIndex]!.preset).toBe('formal-bed');
  await expect(page.getByRole('spinbutton', { name: '花坛行距' })).toBeVisible();
  const naturalKey = `region:${state.project.regions[naturalIndex]!.id}`;
  const formalKey = `region:${state.project.regions[formalIndex]!.id}`;
  // 两预设散布形态互异（实例矩阵指纹不同）。
  const scatterOf = (snapshot: SceneSnapshot | null) => (snapshot?.children ?? [])
    .filter((child) => child.instanceMatrix.length > 0).map((child) => child.instanceMatrix);
  expect(scatterOf(await ownerSnapshot(page, formalKey)))
    .not.toEqual(scatterOf(await ownerSnapshot(page, naturalKey)));
  await expectAllOwnersReady(page);

  // ④ 道路四预设与 T 字/拐角：干线车行＋支线步行（T 字）＋拐角腿步行（拐角）。
  await drawPathWithPreset(page, 'road', 'asphalt-vehicle', [[10, -26], [10, 26]]);
  await waitForSettled(page);
  await drawPathWithPreset(page, 'road', 'concrete-pedestrian', [[10, -2], [26, -2]]);
  await waitForSettled(page);
  await drawPathWithPreset(page, 'road', 'permeable-paver', [[26, -2], [26, -18]]);
  await waitForSettled(page);
  state = await readStore(page);
  const roads = state.project.paths.filter((entry) => entry.category === 'road');
  expect(roads.map((entry) => entry.preset)).toEqual(
    ['asphalt-vehicle', 'concrete-pedestrian', 'permeable-paver'],
  );
  // T 字与拐角各一（页内真实检测器分类）。
  const junctions = await junctionKinds(page);
  expect(junctions.map((junction) => junction.kind).sort()).toEqual(['corner', 'tee']);
  const tee = junctions.find((junction) => junction.kind === 'tee')!;
  expect(tee.x).toBeCloseTo(10, 1);
  expect(tee.y).toBeCloseTo(-2, 1);
  const corner = junctions.find((junction) => junction.kind === 'corner')!;
  expect(corner.x).toBeCloseTo(26, 1);
  expect(corner.y).toBeCloseTo(-2, 1);
  // 三路连通＝单一分量网络 owner，就绪。
  const ownerKeys = await roadOwnerKeys(page);
  expect(ownerKeys).toHaveLength(1);
  const ROAD_OWNER = ownerKeys[0]!;
  expect(state.generation[ROAD_OWNER]?.status).toBe('ready');
  // 第四预设（混凝土车行）：选中干线切换＋撤销/重做一轮，末态回沥青车行。
  await selectObjectAt(page, 10, 10);
  state = await readStore(page);
  expect(state.selection?.kind).toBe('path');
  const trunkId = state.selection!.id;
  const presetSelect = page.getByRole('combobox', { name: '道路预设' });
  await expect(presetSelect).toHaveValue('asphalt-vehicle');
  await presetSelect.selectOption('concrete-vehicle');
  await waitForSettled(page);
  state = await readStore(page);
  expect(state.project.paths.find((entry) => entry.id === trunkId)!.preset).toBe('concrete-vehicle');
  expect(state.project.paths.find((entry) => entry.id === trunkId)!.params.width).toBeCloseTo(6, 5);
  await presetSelect.blur();
  await page.keyboard.press('Control+z');
  await waitForSettled(page);
  await page.keyboard.press('Control+y');
  await waitForSettled(page);
  await page.keyboard.press('Control+z');
  await waitForSettled(page);
  state = await readStore(page);
  expect(state.project.paths.find((entry) => entry.id === trunkId)!.preset).toBe('asphalt-vehicle');
  await expectAllOwnersReady(page);

  // ⑤ 围墙/绿篱：实体围墙（构造体）＋有机绿篱带（实例经分块池落地，Task 7/8）。
  await drawPathWithPreset(page, 'wall', 'solid-wall', [[12, 12], [26, 12]]);
  await waitForSettled(page);
  await drawPathWithPreset(page, 'hedge', 'organic-band', [[12, 6], [26, 6]]);
  await waitForSettled(page);
  state = await readStore(page);
  const wallPath = state.project.paths.find((entry) => entry.category === 'wall')!;
  const bandPath = state.project.paths.find((entry) => entry.category === 'hedge')!;
  expect(wallPath.preset).toBe('solid-wall');
  expect(bandPath.preset).toBe('organic-band');
  const wallOwner = `path-network:wall:${wallPath.id}`;
  const bandOwner = `path-network:hedge:${bandPath.id}`;
  expect(state.generation[wallOwner]?.status).toBe('ready');
  expect(state.generation[bandOwner]?.status).toBe('ready');
  const wallSnapshot = await ownerSnapshot(page, wallOwner);
  expect(wallSnapshot!.children).toHaveLength(1);
  expect(wallSnapshot!.children[0]!.bounds![4]).toBeCloseTo(2.2, 2);
  const bandSnapshot = await ownerSnapshot(page, bandOwner);
  expect(instanceCountOf(bandSnapshot!)).toBeGreaterThan(0);
  await expectAllOwnersReady(page);

  // ⑥ 边线转路径（Task 10）：规则花坛 L 形边链 → 开放绿篱快照；撤销/重做一轮。
  await selectObjectAt(page, -1, -6);
  state = await readStore(page);
  expect(state.selection).toEqual({ kind: 'region', id: state.project.regions[formalIndex]!.id });
  const pathsBeforeEdgeReuse = state.project.paths.length;
  await page.getByTestId('edge-reuse-hedge').click();
  await expect(page.getByTestId('edge-reuse-fields')).toBeVisible();
  // 点选边 0（底边）→ 边 1（右边）＝L 形开放链（默认内缩 0/无开口）。
  const formalOutline = state.project.regions[formalIndex]!.outline;
  for (const [a, b] of [[formalOutline[0]!, formalOutline[1]!], [formalOutline[1]!, formalOutline[2]!]] as const) {
    const screen = await groundToScreen(page, (a.x + b.x) / 2, (a.y + b.y) / 2);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.getByTestId('edge-reuse-confirm').click();
  await waitForSettled(page);
  state = await readStore(page);
  expect(state.project.paths).toHaveLength(pathsBeforeEdgeReuse + 1);
  const reusedHedge = state.project.paths[state.project.paths.length - 1]!;
  expect(reusedHedge.category).toBe('hedge');
  expect(reusedHedge.preset).toBe('formal-hedge');
  expect(reusedHedge.points[0]!).not.toEqual(reusedHedge.points[reusedHedge.points.length - 1]!);
  expect(state.generation[`path-network:hedge:${reusedHedge.id}`]?.status).toBe('ready');
  // 撤销＝快照路径消失；重做＝回来且 owner 恢复。
  await page.keyboard.press('Control+z');
  await waitForSettled(page);
  expect((await readStore(page)).project.paths).toHaveLength(pathsBeforeEdgeReuse);
  await page.keyboard.press('Control+y');
  await waitForSettled(page);
  expect((await readStore(page)).project.paths).toHaveLength(pathsBeforeEdgeReuse + 1);

  // ⑦ 放树与资产库新资产：香樟＋萱草(foliage)＋麦冬＋冬青卫矛（T5/T8 迁移资产）。
  const drawer = page.getByTestId('asset-drawer');
  await drawer.getByTestId('asset-preset-asset_herb_hemerocallis').selectOption('foliage');
  await drawer.getByRole('button', { name: '萱草', exact: true }).click();
  const hemerocallisSpot = await groundToScreen(page, 0, 8);
  await page.mouse.click(hemerocallisSpot.clientX, hemerocallisSpot.clientY);
  await drawer.getByRole('button', { name: '麦冬', exact: true }).click();
  const ophiopogonSpot = await groundToScreen(page, -5, 8);
  await page.mouse.click(ophiopogonSpot.clientX, ophiopogonSpot.clientY);
  await drawer.getByRole('button', { name: '冬青卫矛', exact: true }).click();
  const euonymusSpot = await groundToScreen(page, 14, 9);
  await page.mouse.click(euonymusSpot.clientX, euonymusSpot.clientY);
  await drawer.getByRole('button', { name: '香樟', exact: true }).click();
  const camphorSpot = await groundToScreen(page, -2, 6);
  await page.mouse.click(camphorSpot.clientX, camphorSpot.clientY);
  await expect.poll(async () => (await readStore(page)).project.assets.length, { timeout: 60_000 }).toBe(4);
  state = await readStore(page);
  const placedAssets = state.project.assets.map((asset) => ({ id: asset.id, assetId: asset.assetId, preset: asset.preset }));
  expect(placedAssets.map((asset) => asset.assetId).sort()).toEqual([
    'asset_herb_hemerocallis', 'asset_herb_ophiopogon', 'asset_shrub_euonymus', 'asset_tree_camphor',
  ].sort());
  expect(state.project.assets.find((asset) => asset.assetId === 'asset_herb_hemerocallis')!.preset).toBe('foliage');
  await expectAllOwnersReady(page);

  // ⑧ 整体变换（Task 2 gizmo）：自然混植花坛 W 移动 X −3m，松手重算；撤销恢复。
  // 近距离取景花坛带（缩小 gizmo 世界尺度，降低手柄偏移补偿的误差放大）。
  await focusBounds(page, [-14, 0, 12], [12, 12, 28]);
  await page.keyboard.press('q');
  const bedCenter = await groundToScreen(page, -1, -20);
  await page.mouse.click(bedCenter.clientX, bedCenter.clientY);
  state = await readStore(page);
  expect(state.selection).toEqual({ kind: 'region', id: state.project.regions[naturalIndex]!.id });
  const drawnOutline = state.project.regions[naturalIndex]!.outline.map((point) => ({ x: point.x, y: point.y }));
  await page.keyboard.press('w');
  const gizmo = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getGizmoState());
  expect(gizmo.active).toBe(true);
  expect(gizmo.mode).toBe('translate');
  const xAxis = gizmo.handles.find((handle) => handle.name === 'X')!;
  // 轴拖拽位移＝鼠标平面点−手柄起点：目标落点＝锚点＋位移＋0.25u 手柄偏移
  //（与位移方向无关，补偿恒为「+」——首跑曾按方向反号导致 −14.79m 过冲）。
  const dragTarget = await worldToScreen(page, -1 - 3 + gizmo.unit * 0.25, 0, 20);
  await page.mouse.move(xAxis.clientX, xAxis.clientY);
  await page.mouse.down();
  await page.mouse.move(dragTarget.clientX, dragTarget.clientY, { steps: 12 });
  await page.mouse.up();
  await waitForSettled(page);
  state = await readStore(page);
  expect(state.project.regions[naturalIndex]!.outline[0]!.x).toBeCloseTo(drawnOutline[0]!.x - 3, 0);
  expect(state.project.regions[naturalIndex]!.outline[0]!.y).toBeCloseTo(drawnOutline[0]!.y, 5);
  await page.keyboard.press('Control+z');
  await waitForSettled(page);
  state = await readStore(page);
  const restoredOutline = state.project.regions[naturalIndex]!.outline;
  for (const [index, point] of restoredOutline.entries()) {
    expect(point.x).toBeCloseTo(drawnOutline[index]!.x, 5);
    expect(point.y).toBeCloseTo(drawnOutline[index]!.y, 5);
  }
  await expectAllOwnersReady(page);

  // ⑨ 脱离（Task 12）：自然混植花坛派生植物整体转独立资产；撤销恢复派生；重做复用 ID。
  await selectObjectAt(page, -1, -20);
  state = await readStore(page);
  expect(state.selection).toEqual({ kind: 'region', id: state.project.regions[naturalIndex]!.id });
  const undoBeforeDetach = state.undoCount;
  const assetsBeforeDetach = state.project.assets.map((asset) => asset.id);
  const derivedSnapshot = await ownerSnapshot(page, naturalKey);
  expect(derivedSnapshot!.children.some((child) => child.instanceMatrix.length > 16)).toBe(true);
  await page.getByTestId('detach-asset-layer').click();
  expect(confirmMessages).toHaveLength(1);
  expect(confirmMessages[0]).toContain('株派生植物转为独立资产');
  await expect.poll(async () => (await readStore(page)).project.regions[naturalIndex]!.assetsDetached, { timeout: 30_000 })
    .toBe(true);
  await waitForSettled(page);
  state = await readStore(page);
  const detachedIds = state.project.assets.map((asset) => asset.id)
    .filter((id) => !assetsBeforeDetach.includes(id));
  expect(detachedIds.length).toBeGreaterThan(0);
  expect(state.undoCount).toBe(undoBeforeDetach + 1);
  // 区域只重算表面构造（散布实例消失），脱离资产逐个 asset owner 生成。
  const surfaceOnly = await ownerSnapshot(page, naturalKey);
  expect(surfaceOnly!.children.every((child) => child.instanceMatrix.length === 0)).toBe(true);
  await expectAllOwnersReady(page);
  // 撤销＝派生关系恢复（区域整体重算出散布植物）；重做＝脱离复用原 ID。
  await page.keyboard.press('Control+z');
  await waitForSettled(page);
  state = await readStore(page);
  // 撤销恢复派生关系＝标记键回到缺席态（undefined），资产表回放置的 4 株。
  expect(state.project.regions[naturalIndex]!.assetsDetached).toBeUndefined();
  expect(state.project.assets.map((asset) => asset.id)).toEqual(assetsBeforeDetach);
  expect((await ownerSnapshot(page, naturalKey))!.children.some((child) => child.instanceMatrix.length > 16)).toBe(true);
  await page.keyboard.press('Control+y');
  await waitForSettled(page);
  state = await readStore(page);
  expect(state.project.regions[naturalIndex]!.assetsDetached).toBe(true);
  expect(state.project.assets.map((asset) => asset.id).filter((id) => !assetsBeforeDetach.includes(id)))
    .toEqual(detachedIds);
  await expectAllOwnersReady(page);

  // ⑩ 底图描摹：导入底图 → 场景树选底图经属性面移位（单一上下文）→
  // 绘制期自动锁定 → 底图正上方描摹草地区域。
  //（⑧ 近景后回全场景取景——描摹目标区在北带 world z −18..−24。）
  await focusBounds(page, [-34, 0, -36], [34, 18, 30]);
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '导入参考底图' }).click();
  await (await chooser).setFiles(fixturePath);
  await expect.poll(async () => (await readStore(page)).project.referenceImage?.name)
    .toBe('reference.png');
  // 底图 20×15 默认居中（design y −7.5..7.5 已被花坛/树占用）——移到北带空区
  // 中心 design (0,21)（world z −21），描摹区落在底图正上方。
  await page.getByTestId('tree-node-reference-image').click();
  await expect(page.getByTestId('reference-fields')).toBeVisible();
  await page.getByRole('spinbutton', { name: '底图位置 X' }).fill('0');
  await page.getByRole('spinbutton', { name: '底图位置 Z' }).fill('-21');
  await page.keyboard.press('Escape');
  await drawRegionByClicks(page, [[-4, 18], [4, 18], [4, 24], [-4, 24]]);
  state = await readStore(page);
  expect(state.project.referenceImage?.locked).toBe(true);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('grass');
  const tracedIndex = state.project.regions.length - 1;
  await waitForSettled(page);
  state = await readStore(page);
  expect(state.project.regions[tracedIndex]!.category).toBe('grass');
  expect(state.project.regions[tracedIndex]!.preset).toBe('maintained-lawn');
  await expectAllOwnersReady(page);

  // ⑪ 保存/恢复：下载 .park.json → 刷新触发恢复对话框 → 恢复编辑内容。
  const before = await readStore(page);
  expect(before.project.regions).toHaveLength(7);
  expect(before.project.paths).toHaveLength(6);
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '保存项目', exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('阶段二黄金路径园区.park.json');
  await expect(page.getByTestId('file-status')).toContainText('已保存 阶段二黄金路径园区.park.json');
  const savedPath = await download.path();
  const saved: ParkProject = JSON.parse(await readFile(savedPath!, 'utf8'));
  expect(saved.regions).toEqual(before.project.regions);
  expect(saved.paths).toEqual(before.project.paths);
  expect(saved.assets).toEqual(before.project.assets);
  expect(saved.referenceImage?.dataUrl).toBe(before.project.referenceImage?.dataUrl);
  await page.reload();
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await expect(page.getByTestId('recovery-dialog')).toBeVisible({ timeout: 10_000 });
  await page.getByTestId('recovery-restore').click();
  await expect(page.getByTestId('recovery-dialog')).toHaveCount(0);
  await waitForSettled(page);
  state = await readStore(page);
  expect(state.project.name).toBe('阶段二黄金路径园区');
  expect(state.project.regions).toHaveLength(7);
  expect(state.project.paths).toHaveLength(6);
  expect(state.project.regions[naturalIndex]!.assetsDetached).toBe(true);
  expect(state.project.assets.map((asset) => asset.id)).toEqual(before.project.assets.map((asset) => asset.id));
  expect(state.project.referenceImage?.name).toBe('reference.png');
  await expectAllOwnersReady(page);

  // ⑫ 导出查看器（分块+LOD 同机位对照、视图复位、图层显隐）。
  // 编辑器参考帧：退出选择、隐藏底图层（查看器不含底图——对照取同可见域）、
  // 固定机位（导出固化此机位进 manifest.camera）＋冻结 uTime=0。
  await page.keyboard.press('Escape');
  await page.getByTestId('layer-toggle-layer-reference').click();
  await focusBounds(page, [-34, 0, -36], [34, 18, 30]);
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.setMaterialTime(0));
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
  const editorPose = await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.getCameraPose());
  await page.locator('#viewport canvas').screenshot({ path: path.join(acceptanceDir, 'task-14b-editor-frame.png') });
  await page.getByRole('button', { name: '文件', exact: true }).click();
  const exportButton = page.getByTestId('export-viewer');
  await expect(exportButton).toBeVisible();
  await expect(exportButton).toHaveAttribute('aria-disabled', 'false');
  const zipDownloadPromise = page.waitForEvent('download');
  await exportButton.click();
  const zipDownload = await zipDownloadPromise;
  expect(zipDownload.suggestedFilename()).toBe('阶段二黄金路径园区-viewer.zip');
  await expect(page.getByTestId('file-status')).toContainText('已导出 阶段二黄金路径园区-viewer.zip');
  const zipBytes = new Uint8Array(await readFile((await zipDownload.path())!));

  // 分块+LOD 入 manifest：规则花坛/有机绿篱带散布走 chunks（多档 lods 载荷）；
  // 脱离资产与放置资产走独立 asset batch；底图绝不进入查看器工程。
  const entries = unzipSync(zipBytes);
  const manifestText = new TextDecoder().decode(entries['public/snapshot/manifest.json']!);
  expect(manifestText).not.toContain('data:image');
  expect(manifestText).not.toContain('referenceImage');
  const manifest = JSON.parse(manifestText) as {
    batches: Array<{ id: string }>;
    chunks: Array<{ id: string; sources: Array<{ levels: Array<{ level: string }> }> }>;
    lodStrategy: { levelEnterDistances: Record<string, number> };
    camera: { position: number[]; target: number[] };
  };
  // 同机位对照机制承证：导出固化机位＝编辑器导出时机位（position/target 逐位）。
  expect(manifest.camera.position).toEqual(editorPose.position);
  expect(manifest.camera.target).toEqual(editorPose.target);
  expect(manifest.chunks.length).toBeGreaterThan(0);
  expect(manifest.chunks.some((chunk) => chunk.sources.some((source) => source.levels.length >= 2))).toBe(true);
  expect(manifest.lodStrategy.levelEnterDistances).toHaveProperty('high');
  expect(manifest.lodStrategy.levelEnterDistances).toHaveProperty('mid');
  const assetBatchIds = manifest.batches.filter((batch) => batch.id.startsWith('asset:'));
  expect(assetBatchIds).toHaveLength(state.project.assets.length);

  // 空目录独立安装并运行查看器（typecheck/build 门由 viewer-export.spec 承接）。
  const viewerDir = await mkdtemp(path.join(tmpdir(), 'park-viewer-golden2-'));
  const viteProcess = { current: null as ReturnType<typeof spawn> | null };
  try {
    for (const [name, data] of Object.entries(entries)) {
      const target = path.join(viewerDir, ...name.split('/'));
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, data);
    }
    // 日志后缀 .txt（评审处置①）：.gitignore *.log 会吞 .log 工件，证据集须入库。
    await runLogged(['ci'], viewerDir, path.join(acceptanceDir, 'task-14b-viewer-install.txt'));
    const port = await getFreePort();
    viteProcess.current = spawn(process.execPath, [
      path.join(viewerDir, 'node_modules', 'vite', 'bin', 'vite.js'),
      '--host', '127.0.0.1', '--port', String(port), '--strictPort',
    ], { cwd: viewerDir, stdio: 'pipe' });
    const viewerUrl = `http://127.0.0.1:${port}/`;
    await waitForHttp(viewerUrl);

    await page.goto(`${viewerUrl}?freezeTime=0`);
    await expect(page.locator('[data-viewer-ready="true"]')).toBeVisible({ timeout: 30_000 });
    await expect(page.locator('canvas')).toBeVisible();
    await expect(page.locator('#viewer-error')).toBeHidden();
    // 查看器页连续渲染（软件渲染约 0.7 帧/秒），主线程一直被占着：像素比较放到同上下文的一个空白页里做。
    const frameLab = await page.context().newPage();
    await frameLab.goto('about:blank');
    // 同机位对照帧：查看器初始相机＝导出固化机位（与编辑器参考帧同条件留档人工判读）。
    const canvas = page.locator('canvas');
    const initialShot = await canvas.screenshot();
    await writeFile(path.join(acceptanceDir, 'task-14b-viewer-frame.png'), initialShot);

    // 图层显隐：四层初始可见；取消「区域」后画面必须变化。
    const layers = page.locator('#viewer-layers input[type="checkbox"]');
    await expect(layers).toHaveCount(4);
    for (let index = 0; index < 4; index += 1) {
      await expect(layers.nth(index)).toBeChecked();
    }
    expect(page.locator('#viewer-layers label').filter({ hasText: '参考底图' })).toHaveCount(0);
    await page.locator('#viewer-layers label').filter({ hasText: '区域' }).locator('input').uncheck();
    await waitForViewerFrames(page);
    const layersShot = await canvas.screenshot();
    expect(visiblyDifferent(await frameDifference(frameLab, layersShot, initialShot)), '取消「区域」图层后画面必须变化').toBe(true);
    await page.locator('#viewer-layers label').filter({ hasText: '区域' }).locator('input').check();
    await waitForViewerFrames(page);

    // 视图复位：拖动相机后画面变化，「复位视图」精确恢复初始画面。
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    const centerX = box!.x + box!.width / 2;
    const centerY = box!.y + box!.height / 2;
    await page.mouse.move(centerX, centerY);
    await page.mouse.down();
    await page.mouse.move(centerX + 180, centerY - 90, { steps: 4 });
    await page.mouse.up();
    await waitForViewerFrames(page);
    const movedShot = await canvas.screenshot();
    expect(visiblyDifferent(await frameDifference(frameLab, movedShot, initialShot)), '拖动相机后画面必须变化').toBe(true);
    await page.getByRole('button', { name: '复位视图' }).click();
    await waitForViewerFrames(page);
    const resetShot = await canvas.screenshot();
    expect(visiblyEqual(await frameDifference(frameLab, resetShot, initialShot)), '复位视图必须精确恢复初始相机画面').toBe(true);

    // 远距 LOD 帧（视觉留档）：拉远越过 mid 进入 low 带，散布植物按 lodStrategy 降档。
    await page.mouse.move(centerX, centerY);
    for (let zoomStep = 0; zoomStep < 2; zoomStep += 1) {
      await page.mouse.wheel(0, 1560);
    }
    await waitForViewerFrames(page);
    await canvas.screenshot({ path: path.join(acceptanceDir, 'task-14b-viewer-far-lod.png') });
    await page.getByRole('button', { name: '复位视图' }).click();
    await waitForViewerFrames(page);
    await frameLab.close();
  } finally {
    if (viteProcess.current && viteProcess.current.exitCode === null) {
      viteProcess.current.kill();
      await once(viteProcess.current, 'exit').catch(() => {});
    }
    await rm(viewerDir, { recursive: true, force: true }).catch(() => {});
  }

  // 全程零控制台错误（含 WebGL shader 错误）。
  const shaderErrors = consoleErrors.filter((text) => /shader|glsl|webgl/i.test(text));
  expect(shaderErrors, `WebGL shader 错误：${shaderErrors.join(' | ')}`).toHaveLength(0);
  expect(consoleErrors, `控制台错误：${consoleErrors.join(' | ')}`).toHaveLength(0);
});
