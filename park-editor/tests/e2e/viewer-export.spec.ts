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
import type { CameraPose, ParkProject } from '../../src/domain/project';

/**
 * 计划 Task 12 Step 4：导出的 ZIP 在第二个空目录独立安装、构建和运行。
 * 只清理本测试创建的进程（保存的 vite PID）与 mkdtemp 目录；
 * 编辑器页面由 Playwright 自己的 webServer 提供。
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
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  getCameraPose(): CameraPose;
  setMaterialTime(seconds: number | null): void;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
  waitForFrame(): Promise<number>;
};

type ParkDev = {
  generationLog(): GenerationLogEntry[];
  failNextGeneration(): void;
};

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

const storeModulePath = '/src/state/editorStore.ts';
const fixturePath = fileURLToPath(new URL('../fixtures/reference.png', import.meta.url));
const acceptanceDir = fileURLToPath(new URL('../../docs/acceptance/stage1', import.meta.url));
// Task 3 Step 7 同机位对照截图（编辑器 vs 查看器）与查看器远距 LOD 帧留档目录。
const stage2Dir = fileURLToPath(new URL('../../docs/acceptance/stage2', import.meta.url));
// Windows 上 Node 禁止 execFile 直接执行 .cmd（spawn EINVAL）——经 cmd /c 调 npm。
const npmInvocation = process.platform === 'win32'
  ? { command: 'cmd', prefix: ['/c', 'npm'] }
  : { command: 'npm', prefix: [] as string[] };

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

/** 近距取景（C5）：经测试桥把相机聚焦到包围盒，再等那一帧出完；只改运行时机位，不写 store。 */
async function focusBounds(page: Page, min: [number, number, number], max: [number, number, number]): Promise<void> {
  await page.evaluate(({ min: minBound, max: maxBound }) => {
    (window as TestWindow).__PARK_EDITOR_DEV__!.focusBounds(minBound, maxBound);
  }, { min, max });
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!(window as TestWindow).__parkDev),
    { timeout: 60_000 },
  ).toBe(true);
}

async function readProjectState(page: Page): Promise<{ project: ParkProject; generation: Record<string, { status: string; message?: string }> }> {
  return page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return { project: state.project, generation: state.generation };
  }, storeModulePath);
}

async function groundToScreen(page: Page, x: number, y: number) {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
}

/** 等待生成链稳定：单次 evaluate 原子读「无 pending + 日志长度」，连续两轮采样长度不变（Task 13 消除两读竞态）。 */
async function waitForSettled(page: Page, timeout = 60_000): Promise<void> {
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

/** 建立导出场景：花坛 + 十字路口 + 香樟 + 参考底图（底图必须被排除在 ZIP 外）。 */
async function buildExportScene(page: Page): Promise<void> {
  await page.goto('/?parkTestMode=1');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  // 近距取景开场（C5/R6）：默认机位在 606 m 外，作业区只有十几个像素。聚焦作业区
  // （花坛 ±6、道路 ±10、香樟 (-12,-8) 含树冠）后相机离作业区中心约 56 m；导出时
  // captureInitialCamera 把这个机位固化进 manifest.camera，查看器的初始/复位机位随之近距。
  await focusBounds(page, [-18, 0, -12], [14, 12, 14]);
  // 单一上下文（Task 1）：改名走空闲全局属性面——建场景前先命名。
  await page.getByRole('textbox', { name: '项目名称' }).fill('导出验收园区');

  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');

  await drawPathByEnter(page, [[-10, 0], [0, 0], [10, 0]]);
  await drawPathByEnter(page, [[0, -10], [0, 10]]);

  await page.getByTestId('asset-drawer').getByRole('button', { name: '香樟', exact: true }).click();
  const spot = await groundToScreen(page, -12, -8);
  await page.mouse.click(spot.clientX, spot.clientY);

  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '导入参考底图' }).click();
  await (await chooser).setFiles(fixturePath);
  await expect.poll(async () => (await readProjectState(page)).project.referenceImage?.name)
    .toBe('reference.png');

  await waitForSettled(page);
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

/** net.createServer().listen(0,'127.0.0.1') 获取空闲端口（计划 Task 12 Step 4）。 */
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

test('导出的查看器 ZIP 在空目录独立安装、构建并运行', async ({ page }) => {
  test.setTimeout(1_200_000);
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await buildExportScene(page);

  // 选中花坛读初始密度（导出暂停验证后回填，保证编辑器参考帧与导出画面同源）。
  const regionCenter = await groundToScreen(page, 0, 0);
  await page.getByRole('button', { name: '选择', exact: true }).click();
  await page.mouse.click(regionCenter.clientX, regionCenter.clientY);
  const initialDensity = (await readProjectState(page)).project.regions[0]!.params.density;
  const densityField = page.getByRole('spinbutton', { name: '区域密度' });

  // 导出暂停（failed 生成）：注入下一次生成失败并触发重算。
  await page.evaluate(() => (window as TestWindow).__parkDev!.failNextGeneration());
  await densityField.fill('2');
  await expect.poll(async () => {
    const state = await readProjectState(page);
    return Object.values(state.generation).some((entry) => entry.status === 'failed');
  }, { timeout: 60_000 }).toBe(true);
  await page.getByRole('button', { name: '文件', exact: true }).click();
  const exportButton = page.getByTestId('export-viewer');
  await expect(exportButton).toBeVisible();
  await expect(exportButton).toHaveAttribute('aria-disabled', 'true');
  await page.keyboard.press('Escape');

  // 脱离失败态：源必须偏离当前画面对应的旧源才会重算——先换中间值再回填初始值，
  // 两次重算均成功后所有 owner 恢复 ready。
  await densityField.fill('2.5');
  await waitForSettled(page);
  await densityField.fill(String(initialDensity));
  await waitForSettled(page);

  // 同机位、同 seed、同时间的编辑器参考帧：最终态冻结 uTime=0 后截 canvas。
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.setMaterialTime(0));
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
  await mkdir(acceptanceDir, { recursive: true });
  await page.locator('canvas').screenshot({ path: path.join(acceptanceDir, 'editor-view.png') });
  // Task 3 Step 7：同一帧另存 stage2（导出时 captureInitialCamera 固化此机位进 manifest）。
  await mkdir(stage2Dir, { recursive: true });
  await page.locator('canvas').screenshot({ path: path.join(stage2Dir, 'task-3d-editor-frame.png') });

  await expect.poll(async () => {
    const state = await readProjectState(page);
    return Object.values(state.generation).every((entry) => entry.status === 'ready');
  }, { timeout: 60_000 }).toBe(true);
  await expect.poll(async () => {
    const state = await readProjectState(page);
    return Object.values(state.generation).every((entry) => entry.status === 'ready');
  }, { timeout: 60_000 }).toBe(true);
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await expect(exportButton).toHaveAttribute('aria-disabled', 'false');

  const downloadPromise = page.waitForEvent('download');
  await exportButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('导出验收园区-viewer.zip');
  await expect(page.getByTestId('file-status')).toContainText('已导出 导出验收园区-viewer.zip');
  const zipBytes = new Uint8Array(await readFile((await download.path())!));

  // 第二个空目录：解压并独立安装构建。
  const viewerDir = await mkdtemp(path.join(tmpdir(), 'park-viewer-'));
  const viteProcess = { current: null as ReturnType<typeof spawn> | null };
  try {
    const entries = unzipSync(zipBytes);
    for (const [name, data] of Object.entries(entries)) {
      const target = path.join(viewerDir, ...name.split('/'));
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, data);
    }

    // 底图绝不进入查看器工程（Task 8/12 边界）。
    const manifestText = new TextDecoder().decode(entries['public/snapshot/manifest.json']!);
    expect(manifestText).not.toContain('data:image');
    expect(manifestText).not.toContain('referenceImage');

    await runLogged(['ci'], viewerDir, path.join(acceptanceDir, 'viewer-install.log'));
    await runLogged(['run', 'typecheck'], viewerDir, path.join(acceptanceDir, 'viewer-typecheck.log'));
    await runLogged(['run', 'build'], viewerDir, path.join(acceptanceDir, 'viewer-build.log'));

    // 直接启动查看器的 Vite Node 入口（不经 npm 子进程链）。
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

    // 项目底座、天空、光照、材质、图层和初始相机都在（人工判读帧 + 交互断言）。
    const layers = page.locator('#viewer-layers input[type="checkbox"]');
    await expect(layers).toHaveCount(4);
    // manifest 四层（地面/区域/道路/资产）初始均可见。
    for (let index = 0; index < 4; index += 1) {
      await expect(layers.nth(index)).toBeChecked();
    }
    await expect(page.locator('#viewer-layers')).toContainText('地面');
    await expect(page.locator('#viewer-layers')).toContainText('区域');
    await expect(page.locator('#viewer-layers')).toContainText('道路');
    await expect(page.locator('#viewer-layers')).toContainText('资产');
    expect(page.locator('#viewer-layers label').filter({ hasText: '参考底图' })).toHaveCount(0);

    // 查看器页连续渲染（软件渲染约 0.7 帧/秒），主线程一直被占着：像素比较放到同上下文的一个空白页里做。
    const frameLab = await page.context().newPage();
    await frameLab.goto('about:blank');
    const viewerViewPath = path.join(acceptanceDir, 'viewer-view.png');
    await page.locator('canvas').screenshot({ path: viewerViewPath });
    const initialShot = await readFile(viewerViewPath);

    // 图层显隐：取消「区域」后画面必须变化。
    await page.locator('#viewer-layers label').filter({ hasText: '区域' }).locator('input').uncheck();
    await waitForViewerFrames(page);
    const layersShotPath = path.join(acceptanceDir, 'viewer-layers.png');
    await page.locator('canvas').screenshot({ path: layersShotPath });
    const layersShot = await readFile(layersShotPath);
    expect(visiblyDifferent(await frameDifference(frameLab, layersShot, initialShot)), '取消「区域」图层后画面必须变化').toBe(true);

    // 恢复图层 → 拖动相机 → 「复位视图」回到初始画面（freezeTime=0 确定性渲染）。
    await page.locator('#viewer-layers label').filter({ hasText: '区域' }).locator('input').check();
    await waitForViewerFrames(page);
    const canvas = page.locator('canvas');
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

    // Task 3 Step 7 同机位对照：查看器初始相机帧（＝manifest.camera＝导出时编辑器
    // 机位〔近距取景，约 56m〕，freezeTime=0 与编辑器参考帧同条件）留档 stage2；
    // 上一条断言已证复位帧＝初始帧，同一画面直接写盘，不再另截一张。
    await writeFile(path.join(stage2Dir, 'task-3d-viewer-frame.png'), resetShot);
    // 远距 LOD 帧（视觉留档）：花坛散布源实含声明全档（重门评审处置②），相机拉远
    // 越过 mid 进入带×1.2（80×1.2=96m）后散布植物按 manifest lodStrategy 渲染 low
    // 档。页面无档位激活探针（查看器模板不带 dev bridge）——切档发生由机制承证
    // （lodStrategy 消费＋resolveViewerLevel 回退语义＋全链单测同距离序列断言），
    // 本帧只作对照留档，不作档位激活断言。初始相机＝导出时的近距取景机位（约 56m）；
    // OrbitControls 的缩放量只看滚轮 deltaY 总量（0.95^(zoomSpeed·|Δ|·0.01)），
    // 2×1560 与旧 26×120 的总缩放同为 ×4.95 → 约 280m（低档带内）。距离裁剪的半径按
    // 场地写进 manifest（lodStrategy.cullDistance＝siteCullDistance(场地)，500×500
    // 约 1886m），查看器运行时另带随相机的保底——作业区在原点附近，280m 处不会被裁。
    await page.mouse.move(centerX, centerY);
    for (let zoomStep = 0; zoomStep < 2; zoomStep += 1) {
      await page.mouse.wheel(0, 1560);
    }
    await waitForViewerFrames(page);
    await canvas.screenshot({ path: path.join(stage2Dir, 'task-3d-viewer-far-lod.png') });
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

  expect(consoleErrors, `控制台错误：${consoleErrors.join(' | ')}`).toHaveLength(0);
});
