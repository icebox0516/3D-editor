import { execFile } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';

/**
 * 双档性能正式验收（计划 Task 14 Step 1–2，重门⑦；2026-11-20 无人值守裁定：
 * 冻结清单自动采集）。验收模式＝本 spec 的默认正式行为，不加环境开关：
 *
 * - Step 1 冻结（测量前，serial 首测）：自动采集并写盘冻结清单——独显型号＋驱动
 *   （nvidia-smi）、OS、Chrome 稳定版、1920×1080、画质档定义（默认画质：阴影开＋
 *   LOD 自动＋pixelRatio 1.0，取自 benchmark 页实测配置）、p95 操作集与样本数、
 *   场景 seed 与资产构成（页内 conditions() 单源）；核显机型未提供，核显档沿既有
 *   兜底标「未验证—待硬件」单独收口。冻结后不得测后择优——后续测试先核对冻结文件
 *   在位且实测条件与冻结逐位一致（overrides 必须为空）。
 * - Step 2 正式双档测量：预热 10s 后连续 60s×每档（页内 rAF），平均 fps≥30 达标；
 *   自证采样有效（vsync 校准/全程可见聚焦/真实 GPU 渲染器串）＋前后环境快照。
 *     · 100k-dgpu＝独显档正式验收位（指定机 RTX 2080 Ti）；
 *     · 20k-igpu＝核显档正式验收位「未验证—待硬件」——本机运行是同协议独显参照
 *       记录（沿 Task 3 兜底），不以独显代测冒充核显验收。
 * - Step 2 编辑器 p95 操作集（选择/绘制顶点/调参数/整体变换，各 30 样本）：操作后
 *   可见反馈 p95＜100ms；单区域重算 p95＜2s（扩到新类别：草地/水面/广场/停车场）
 *   ＋单路径重算 p95＜2s（道路预设切换）。
 * - Step 2 文件耗时单列：保存/打开/导出查看器各计时记录（无门槛，不计入帧率）。
 *
 * 归独立 'perf' project：真实浏览器窗口（headed）＋1920×1080＋workers:1 串行
 * （依赖 default＋heavy 先收口），禁 headless 软件渲染冒充。
 */

const acceptanceDir = path.join('docs', 'acceptance', 'stage2');
const perfDir = path.join(acceptanceDir, 'perf');

/** 与 src/benchmark/main.ts 的 window.__parkBench 契约（页内采样结果）。 */
type PoolStats = {
  owners: number;
  chunks: number;
  instancedMeshes: number;
  instances: number;
  visibleChunks: number;
  frustumCulledChunks: number;
  distanceCulledChunks: number;
  levelHistogram: Record<string, number>;
  sharedGeometries: number;
  sharedMaterialBundles: number;
};

type BenchConditions = {
  recipeId: string;
  label: string;
  seed: number;
  totalInstances: number;
  site: { width: number; depth: number };
  species: ReadonlyArray<{ assetId: string; preset: string; count: number; morphSlots: number }>;
  chunkCellSize: number;
  levelEnterDistances: { high: number; mid: number };
  cameraLoopMs: number;
  cameraWaypoints: number;
  quality: { shadows: string; lod: string; pixelRatio: number };
  protocol: { warmupMs: number; sampleMs: number };
  overrides: Record<string, string>;
};

type BenchReady = {
  recipeId: string;
  buildMs: number;
  instances: number;
  chunks: number;
  instancedMeshes: number;
  sources: number;
  deterministic: boolean;
  overrides: Record<string, string>;
};

type BenchResult = {
  recipeId: string;
  protocol: { warmupMs: number; sampleMs: number };
  timing: { buildMs: number; runMs: number };
  fps: { avg: number; min: number; max: number; frames: number };
  frameMs: { mean: number; p1: number; p5: number; p50: number; p95: number; p99: number; max: number };
  render: {
    calls: { mean: number; max: number; last: number };
    triangles: { mean: number; max: number; last: number };
    geometries: number;
    textures: number;
  };
  pool: PoolStats;
  validity: {
    vsyncHz: number;
    calibrationMs: number;
    visibilityMin: string;
    focusedAll: boolean;
    innerWidth: number;
    innerHeight: number;
    devicePixelRatio: number;
    rendererString: string;
  };
};

type BenchApi = {
  /** 每个方法都是一次 page.evaluate 回页内调用——统一返回 Promise。 */
  getState(): Promise<{ status: string; error?: string }>;
  waitForReady(): Promise<BenchReady>;
  run(): Promise<BenchResult>;
  poolStats(): Promise<PoolStats>;
  setVantage(name: 'far'): Promise<PoolStats>;
  conditions(): Promise<BenchConditions>;
};

type TestWindow = Window & { __parkBench?: BenchApi };

const RECIPES = [
  { id: '20k-igpu', totalInstances: 20_000, tier: 'igpu-reference' },
  { id: '100k-dgpu', totalInstances: 100_000, tier: 'dgpu-formal' },
] as const;

/** 指定独显档机型（计划 2026-11-19 裁定 5：独显档＝本机 NVIDIA RTX 2080 Ti）。 */
const DESIGNATED_DGPU = /RTX 2080 Ti/i;

// ── 编辑器页 DEV 诊断契约（与 local-regeneration.spec 同源）───────────────────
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
  worldToScreen(x: number, y: number, z: number): { clientX: number; clientY: number } | null;
  getGizmoState(): {
    active: boolean;
    mode: string;
    unit: number;
    handles: Array<{ name: string; clientX: number; clientY: number }>;
  };
  waitForFrame(): Promise<number>;
};

type ParkDev = { generationLog(): GenerationLogEntry[] };

type EditorWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

const storeModulePath = '/src/state/editorStore.ts';

/** 冻结清单采集结果（serial 首测写盘；后续测试核对在位）。 */
let frozenFilePath: string | null = null;
let frozenStamp = '';

async function requireFrozen(): Promise<{ stamp: string; file: string }> {
  if (!frozenFilePath) throw new Error('冻结清单未采集：Step 1 冻结测试必须先于测量通过（serial）');
  const text = await readFile(frozenFilePath, 'utf8');
  const parsed = JSON.parse(text) as { stamp?: string };
  if (parsed.stamp !== frozenStamp) throw new Error('冻结清单 stamp 与采集时不一致');
  return { stamp: frozenStamp, file: frozenFilePath };
}

function execText(command: string, args: string[]): Promise<string> {
  return new Promise((resolve) => {
    execFile(command, args, { timeout: 15_000, windowsHide: true }, (error, stdout, stderr) => {
      resolve(error ? `${command} 不可用：${String(error.message).split('\n')[0]}` : `${stdout}${stderr}`.trim());
    });
  });
}

/** 环境快照（红线 3）：测量前后各取一份——GPU（nvidia-smi）与 CPU 占用。 */
async function hostSnapshot(phase: string): Promise<Record<string, string>> {
  const candidates = ['nvidia-smi', 'C:\\Windows\\System32\\nvidia-smi.exe'];
  let gpu = 'nvidia-smi 不可用';
  for (const candidate of candidates) {
    const output = await execText(candidate, [
      '--query-gpu=name,driver_version,utilization.gpu,memory.used,temperature.gpu',
      '--format=csv,noheader',
    ]);
    if (!output.includes('不可用')) {
      gpu = output;
      break;
    }
  }
  const cpu = await execText('powershell.exe', [
    '-NoProfile', '-Command',
    '(Get-CimInstance Win32_Processor | Select-Object -ExpandProperty LoadPercentage) -join ","',
  ]);
  return { phase, timestamp: new Date().toISOString(), gpu, cpuLoadPercent: cpu };
}

async function openBench(page: Page, recipeId: string): Promise<BenchApi> {
  const query = new URLSearchParams({ recipe: recipeId });
  await page.goto(`/benchmark.html?${query.toString()}`);
  const deadline = Date.now() + 180_000;
  for (;;) {
    const status = await page.evaluate(() => (window as TestWindow).__parkBench?.getState() ?? { status: 'missing' });
    if (status.status === 'ready') break;
    if (status.status === 'error') {
      throw new Error(`benchmark 页状态异常：${JSON.stringify(status)}`);
    }
    if (Date.now() > deadline) {
      throw new Error(`benchmark 页 180s 内未就绪：${JSON.stringify(status)}`);
    }
    await page.waitForTimeout(500);
  }
  await page.bringToFront();
  // page.evaluate 序列化会丢函数——返回逐方法回页内调用的本地包装。
  return {
    getState: () => page.evaluate(() => (window as TestWindow).__parkBench!.getState()),
    waitForReady: () => page.evaluate(() => (window as TestWindow).__parkBench!.waitForReady()),
    run: () => page.evaluate(() => (window as TestWindow).__parkBench!.run()),
    poolStats: () => page.evaluate(() => (window as TestWindow).__parkBench!.poolStats()),
    setVantage: (name) => page.evaluate(
      (vantage) => (window as TestWindow).__parkBench!.setVantage(vantage),
      name,
    ),
    conditions: () => page.evaluate(() => (window as TestWindow).__parkBench!.conditions()),
  };
}

function percentile(sorted: ReadonlyArray<number>, q: number): number {
  if (!sorted.length) return Number.NaN;
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil((q / 100) * sorted.length) - 1));
  return sorted[index]!;
}

function stats(values: ReadonlyArray<number>) {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    count: sorted.length,
    p50: percentile(sorted, 50),
    p95: percentile(sorted, 95),
    max: sorted[sorted.length - 1]!,
  };
}

// ── 编辑器页测量助手 ─────────────────────────────────────────────────────────

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!(window as EditorWindow).__parkDev),
    { timeout: 60_000 },
  ).toBe(true);
}

async function groundToScreen(page: Page, x: number, y: number) {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as EditorWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
}

async function worldToScreen(page: Page, x: number, y: number, z: number) {
  const screen = await page.evaluate(({ x: wx, y: wy, z: wz }) => {
    return (window as EditorWindow).__PARK_EDITOR_DEV__?.worldToScreen(wx, wy, wz) ?? null;
  }, { x, y, z });
  expect(screen, `world point (${x}, ${y}, ${z}) must project into the viewport`).not.toBeNull();
  return screen!;
}

async function gizmoState(page: Page) {
  return page.evaluate(() => (window as EditorWindow).__PARK_EDITOR_DEV__!.getGizmoState());
}

async function generationLog(page: Page): Promise<GenerationLogEntry[]> {
  return page.evaluate(() => (window as EditorWindow).__parkDev!.generationLog());
}

/** 等待生成链稳定：单次 evaluate 原子读「无 pending + 日志长度」，连续两轮不变。 */
async function waitForSettled(page: Page, timeout = 120_000): Promise<GenerationLogEntry[]> {
  const readSnapshot = () => page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const generation = useEditorStore.getState().generation;
    const pending = Object.values(generation).some((entry) => entry.status === 'pending');
    return { pending, logLength: (window as EditorWindow).__parkDev!.generationLog().length };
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

async function drawRegionByClicks(page: Page, points: ReadonlyArray<[number, number]>) {
  for (const point of points.slice(0, -1)) {
    const screen = await groundToScreen(page, point[0], point[1]);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = points[points.length - 1]!;
  const screen = await groundToScreen(page, last[0], last[1]);
  await page.mouse.dblclick(screen.clientX, screen.clientY);
}

async function drawRegionAsCategory(
  page: Page,
  points: ReadonlyArray<[number, number]>,
  category: 'grass' | 'water' | 'plaza' | 'parking',
): Promise<void> {
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, points);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption(category);
  await expect.poll(async () => (await generationLog(page)).length, { timeout: 60_000 })
    .toBeGreaterThanOrEqual(1);
}

async function drawPathByEnter(page: Page, points: ReadonlyArray<[number, number]>) {
  await page.getByRole('button', { name: '绘制道路', exact: true }).click();
  for (const [x, y] of points) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  await page.keyboard.press('Enter');
}

/**
 * 正式验收测量场景（冻结的资产构成，编辑器侧）：四新类别区域各一（草地
 * (-14,-10)–(-2,-2)、水面 (2,-10)–(14,-2)、广场 (2,2)–(14,10)、停车场
 * (-14,2)–(-2,10)）＋一条默认预设道路（(-20,0)–(20,0)）＋一株独立香樟（(-20,6)）。
 */
async function buildFormalScene(page: Page): Promise<void> {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await page.bringToFront();
  await page.getByRole('textbox', { name: '项目名称' }).fill('T14a验收');
  await drawRegionAsCategory(page, [[-14, -10], [-2, -10], [-2, -2], [-14, -2]], 'grass');
  await drawRegionAsCategory(page, [[2, -10], [14, -10], [14, -2], [2, -2]], 'water');
  await drawRegionAsCategory(page, [[2, 2], [14, 2], [14, 10], [2, 10]], 'plaza');
  await drawRegionAsCategory(page, [[-14, 2], [-2, 2], [-2, 10], [-14, 10]], 'parking');
  await drawPathByEnter(page, [[-20, 0], [20, 0]]);
  await page.getByTestId('asset-drawer').getByRole('button', { name: '香樟', exact: true }).click();
  const spot = await groundToScreen(page, -20, 6);
  await page.mouse.click(spot.clientX, spot.clientY);
  await waitForSettled(page);
}

/**
 * 可见反馈探针（阶段 1 local-regeneration 探针的验收版）：
 * - pointerup 模式（拖拽/点击类操作）：窗口捕获 pointerup/mouseup 标记操作输入点；
 * - manual 模式（参数填充）：evaluate 显式标记（含一次 CDP 往返的保守开销）；
 * 命中后第一次「revision 或 selection 变化」的 store 提交 → 下一帧 rAF，即
 * 「操作后状态/预览可见反馈」。15s 无命中返回 -1（测试侧判失败）。
 */
async function armFeedbackProbe(page: Page, mode: 'pointerup' | 'manual'): Promise<void> {
  await page.evaluate(({ probeMode, modulePath }) => {
    const w = window as unknown as { __t14aProbe?: Promise<number>; __t14aMark?: () => void };
    w.__t14aProbe = new Promise((resolve) => {
      let startAt = 0;
      let unsubscribe: (() => void) | undefined;
      const mark = () => { if (!startAt) startAt = performance.now(); };
      if (probeMode === 'pointerup') {
        window.addEventListener('pointerup', mark, { capture: true, once: true });
        window.addEventListener('mouseup', mark, { capture: true, once: true });
      }
      w.__t14aMark = mark;
      const timer = window.setTimeout(() => { unsubscribe?.(); resolve(-1); }, 15_000);
      void import(/* @vite-ignore */ modulePath).then(({ useEditorStore }) => {
        unsubscribe = useEditorStore.subscribe(
          (state: { revision: number; selection: unknown }, previous: { revision: number; selection: unknown }) => {
            if (startAt > 0 && (state.revision !== previous.revision || state.selection !== previous.selection)) {
              requestAnimationFrame(() => {
                window.clearTimeout(timer);
                unsubscribe?.();
                resolve(performance.now() - startAt);
              });
            }
          },
        );
      });
    });
  }, { probeMode: mode, modulePath: storeModulePath });
}

async function markProbeNow(page: Page): Promise<void> {
  await page.evaluate(() => {
    (window as unknown as { __t14aMark?: () => void }).__t14aMark?.();
  });
}

async function readFeedbackProbe(page: Page): Promise<number> {
  return page.evaluate(() => (window as unknown as { __t14aProbe?: Promise<number> }).__t14aProbe!);
}

/**
 * 采样一次可见反馈；探针返回 -1（基础设施级未观测——提交恒发生〔execute 必
 * revision+1〕，但 rAF 呈现迟于 15s 窗口：持续负载下帧饥饿/窗口失焦类）时原
 * 操作重试一次。真超预算（提交本身迟于窗口）的系统两次都未命中——重试不掩盖
 * 违规；未命中样本不入表（不产生假样本），命中的重试样本才计入（首次测量，
 * 非 best-of-N 择优）。隔离实测 STEP 6 单轮 tune-params 样本 0 未命中（同代码
 * 主树三跑全绿）暴露该窗口——2026-11-24 verify:isolation 修复记档。
 */
async function sampleFeedback(
  page: Page, mode: 'pointerup' | 'manual', action: () => Promise<void>, label: string, index: number,
): Promise<number> {
  for (let attempt = 0; ; attempt += 1) {
    await armFeedbackProbe(page, mode);
    const probe = readFeedbackProbe(page);
    if (mode === 'manual') await markProbeNow(page);
    await action();
    const sample = await probe;
    if (sample > 0) return sample;
    if (attempt >= 1) throw new Error(`${label} 样本 ${index} 探针两次未命中可见反馈（真超预算或持续帧饥饿）`);
  }
}

// ── Step 1＋2：冻结 → 正式测量（serial：冻结先行，失败即止）──────────────────

test.describe.configure({ mode: 'serial' });

test('Step 1 冻结清单：测量前自动采集并写盘（硬件/OS/浏览器/分辨率/画质档/操作集/seed/资产构成）', async ({ page }) => {
  test.setTimeout(300_000);
  const browser = page.context().browser();
  expect(browser, '浏览器句柄必须可用').not.toBeNull();
  expect(browser!.browserType().name(), '正式验收须在 Chromium（Chrome 稳定版通道）执行').toBe('chromium');

  // ── 主机侧采集：GPU＋驱动、OS、CPU ────────────────────────────────────────
  const gpuQuery = await execText('C:\\Windows\\System32\\nvidia-smi.exe', [
    '--query-gpu=name,driver_version', '--format=csv,noheader',
  ]).then((text) => (text.includes('不可用') ? execText('nvidia-smi', [
    '--query-gpu=name,driver_version', '--format=csv,noheader',
  ]) : text));
  expect(gpuQuery, 'nvidia-smi 必须可用（冻结清单需实测独显型号与驱动）').not.toContain('不可用');
  const [gpuName, gpuDriver] = gpuQuery.split(',').map((part) => part.trim());
  expect(gpuName, `独显档指定机型为 RTX 2080 Ti（计划 2026-11-19 裁定 5），实测：${gpuName}`)
    .toMatch(DESIGNATED_DGPU);

  const osQuery = await execText('powershell.exe', [
    '-NoProfile', '-Command',
    "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; "
    + "(Get-CimInstance Win32_OperatingSystem | ForEach-Object { $_.Caption + ' ' + $_.Version + ' build ' + $_.BuildNumber }); "
    + "(Get-CimInstance Win32_Processor | Select-Object -First 1 -ExpandProperty Name)",
  ]);
  expect(osQuery, 'OS/CPU 采集必须成功（冻结清单必填项）').not.toContain('不可用');
  const osLines = osQuery.split('\n').map((line) => line.trim()).filter(Boolean);

  // ── 页侧采集：分辨率/DPR/屏幕 + 两档配方条件（页内 conditions() 单源）────────
  const conditions: Record<string, BenchConditions> = {};
  for (const recipe of RECIPES) {
    const bench = await openBench(page, recipe.id);
    conditions[recipe.id] = await bench.conditions();
  }
  const display = await page.evaluate(() => ({
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
    screenWidth: window.screen.width,
    screenHeight: window.screen.height,
    devicePixelRatio: window.devicePixelRatio,
  }));
  expect(display.innerWidth, '正式验收分辨率冻结为 1920×1080').toBe(1920);
  expect(display.innerHeight, '正式验收分辨率冻结为 1920×1080').toBe(1080);

  for (const recipe of RECIPES) {
    const condition = conditions[recipe.id]!;
    expect(condition.overrides, '正式验收不得携带迭代旋钮覆盖（冻结后不得测后择优）').toEqual({});
    expect(condition.protocol, '采样口径由 spec 内部承载：预热 10s＋连续 60s').toEqual({ warmupMs: 10_000, sampleMs: 60_000 });
    expect(condition.quality.pixelRatio, '画质档冻结 pixelRatio 1.0').toBe(1);
    expect(condition.quality.shadows, '画质档冻结阴影开').toContain('on');
    expect(condition.totalInstances).toBe(recipe.totalInstances);
  }

  // ── 冻结清单落盘（时间戳留史；后续测试核对在位）───────────────────────────
  frozenStamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
  const frozen = {
    stamp: frozenStamp,
    frozenAt: new Date().toISOString(),
    ruling: '计划 Task 14 Step 1（2026-11-20 无人值守裁定 4：冻结清单自动采集；冻结后不得测后择优）',
    hardware: {
      gpuName,
      gpuDriver,
      os: osLines[0] ?? osQuery,
      cpu: osLines[1] ?? '',
      node: process.version,
      browser: `${browser!.browserType().name()} ${browser!.version()}`,
    },
    display,
    resolution: '1920×1080',
    qualityTier: {
      benchmark: conditions['100k-dgpu']!.quality,
      editor: {
        shadows: 'on（PCFShadowMap，src/runtime/viewportRuntime.ts:81-82）',
        lod: 'auto（分块实例池距离切档）',
        pixelRatio: 'min(devicePixelRatio, 2)＝1（本机 DPR 1）',
      },
    },
    tiers: {
      '100k-dgpu': { status: '正式验收（独显档）', hardware: `${gpuName} 驱动 ${gpuDriver}` },
      '20k-igpu': {
        status: '未验证—待硬件（核显机型未提供，不以外推或独显代测冒充）',
        hardware: null,
        fallback: '沿 Task 3 兜底：本机独显同协议参照记录，非核显验收位',
      },
    },
    recipes: {
      '20k-igpu': conditions['20k-igpu'],
      '100k-dgpu': conditions['100k-dgpu'],
    },
    p95OperationSet: {
      probe: '操作输入点（拖拽/点击＝窗口捕获 pointerup；参数填充＝标记＋fill，含一次往返的保守开销）'
        + ' → 第一次 revision/selection 提交后下一帧 rAF',
      scene: '四新类别区域（草地/水面/广场/停车场）＋一条道路＋一株香樟（构成见 task-14a.md）',
      ops: [
        { id: 'select', detail: '草地/水面区域中心交替点击选择', samples: 30 },
        { id: 'draw-vertex', detail: '草地顶点 (-2,-2)↔(0,0) 交替拖拽', samples: 30 },
        { id: 'tune-params', detail: '水面下沉深度 0.4↔0.5 交替填充', samples: 30 },
        { id: 'transform', detail: '广场 W 移动 gizmo X 轴 ±0.6m 交替整体拖拽', samples: 30 },
      ],
      gates: { feedbackP95Ms: 100, regionRecomputeP95Ms: 2000, pathRecomputeP95Ms: 2000 },
      recomputeSampling: '编辑期生成日志 ready 条目（场景初建条目不计入）；预设切换轮：草地/水面/广场/停车场各 6、道路 20',
    },
    fileTimings: [
      '保存项目（点击→下载完成）',
      '打开项目（选择文件→全部生成 settled＋状态就绪＋一帧渲染）',
      '导出查看器（点击→下载完成；不含临时目录独立安装构建，归 viewer-export.spec）',
    ],
  };
  await mkdir(perfDir, { recursive: true });
  frozenFilePath = path.join(perfDir, `frozen-conditions-${frozenStamp}.json`);
  await writeFile(frozenFilePath, `${JSON.stringify(frozen, null, 2)}\n`, 'utf8');
  console.log('[t14a] 冻结清单写盘', frozenFilePath, JSON.stringify({
    gpuName, gpuDriver, browser: frozen.hardware.browser, stamp: frozenStamp,
  }));
});

for (const recipe of RECIPES) {
  const isFormalDgpu = recipe.tier === 'dgpu-formal';
  test(`Step 2 正式测量：${recipe.id} 预热 10s＋连续 60s 平均 fps ≥ 30${isFormalDgpu ? '（独显档正式验收位）' : '（同协议本机独显参照；核显档正式验收位「未验证—待硬件」）'}`, async ({ page }) => {
    test.setTimeout(300_000);
    const frozen = await requireFrozen();
    const consoleErrors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('pageerror', (error) => consoleErrors.push(error.message));

    const bench = await openBench(page, recipe.id);
    const ready = await bench.waitForReady();
    // 固定 seed 配方断言：实例总数与配方一致，且两次构建逐位一致（确定性）。
    expect(ready.instances, `${recipe.id} 实例总数必须等于 ${recipe.totalInstances}`).toBe(recipe.totalInstances);
    expect(ready.deterministic, '固定 seed 两次构建实例表必须逐位一致').toBe(true);
    expect(ready.overrides, '正式验收不得携带迭代旋钮覆盖').toEqual({});

    // 冻结一致性：实测页内条件与冻结清单逐位相等（冻结后不得测后择优）。
    const condition = await bench.conditions();
    const frozenRecipes = JSON.parse(await readFile(frozen.file, 'utf8')) as { recipes: Record<string, BenchConditions> };
    expect(condition, 'benchmark 页实测条件必须与冻结清单逐位一致').toEqual(frozenRecipes.recipes[recipe.id]);

    const hostBefore = await hostSnapshot('before');
    const runPromise = bench.run();
    // 密集区画面＋路径中段 LOD 直方图（采样进行中拍摄——相机正穿越密集区）。
    await page.waitForTimeout(32_000);
    const densePoolStats = await bench.poolStats();
    await page.screenshot({ path: path.join(perfDir, `task-14a-dense-${recipe.id}.png`) });
    const result = await runPromise;
    const hostAfter = await hostSnapshot('after');

    // ── 自证采样有效（红线 3：禁节流/软件渲染/headless 冒充）────────────────
    expect(result.validity.rendererString, '必须由真实 GPU 渲染（禁 SwiftShader/软件渲染）')
      .not.toMatch(/SwiftShader|Software Adapter|llvmpipe|Microsoft Basic/i);
    expect(result.validity.vsyncHz, '页内空载 rAF 校准频率须接近呈现节奏上限（窗口未被节流）').toBeGreaterThanOrEqual(50);
    expect(result.validity.visibilityMin).toBe('visible');
    expect(result.validity.focusedAll, '采样全程窗口须保持前台聚焦').toBe(true);
    expect(result.validity.innerWidth).toBe(1920);
    expect(result.validity.innerHeight).toBe(1080);
    expect(result.protocol).toEqual({ warmupMs: 10_000, sampleMs: 60_000 });

    // ── 正式门（计划 Step 2）：平均 fps ≥ 30，否则如实红。───────────────────
    expect(result.fps.avg, `${recipe.id} 平均 fps 须 ≥ 30（实测 ${result.fps.avg.toFixed(2)}）`).toBeGreaterThanOrEqual(30);
    expect(result.fps.frames).toBeGreaterThan(0);
    expect(consoleErrors).toEqual([]);

    // ── 工件归档（perf/ 时间戳留史；核显档沿兜底记参照语义，不冒充核显验收）。──
    const farStats = await bench.setVantage('far');
    await page.screenshot({ path: path.join(perfDir, `task-14a-lodfar-${recipe.id}.png`) });
    await writeFile(
      path.join(perfDir, `perf-${recipe.id}-${frozen.stamp}.json`),
      JSON.stringify({
        recipe,
        tierStatus: isFormalDgpu
          ? '独显档正式验收位（指定机 RTX 2080 Ti）'
          : '核显档正式验收位「未验证—待硬件」；本运行＝本机独显同协议参照记录（Task 3 兜底），非核显验收',
        frozen: { stamp: frozen.stamp, file: frozen.file },
        ready,
        hostBefore,
        hostAfter,
        denseMidRunPool: densePoolStats,
        result,
        vantageFar: farStats,
      }, null, 2),
      'utf8',
    );
    console.log(`[t14a] ${recipe.id}`, JSON.stringify({
      avgFps: result.fps.avg,
      frameMsP95: result.frameMs.p95,
      callsMean: result.render.calls.mean,
      trianglesMean: result.render.triangles.mean,
      levelHistogram: result.pool.levelHistogram,
      renderer: result.validity.rendererString,
      vsyncHz: result.validity.vsyncHz,
    }));
  });
}

test('Step 2 编辑器 p95 操作集：可见反馈 p95＜100ms；新类别区域重算 p95＜2s；路径重算 p95＜2s', async ({ page }) => {
  test.setTimeout(1_500_000);
  const frozen = await requireFrozen();
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await buildFormalScene(page);
  const regions = { grass: [-8, -6], water: [8, -6], plaza: [8, 6], parking: [-8, 6] } as const;
  const clickCenter = async (category: keyof typeof regions) => {
    const [x, y] = regions[category];
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  };

  // ── 预设切换重算轮（重算样本：新类别各 6 轮＋道路 20 轮）───────────────────
  let cursor = (await generationLog(page)).length;
  const collectNew = async (): Promise<GenerationLogEntry[]> => {
    const log = await generationLog(page);
    const entries = log.slice(cursor);
    cursor = log.length;
    return entries;
  };

  await page.getByRole('button', { name: '选择', exact: true }).click();
  const presetPairs: Array<{ category: keyof typeof regions; presets: [string, string] }> = [
    { category: 'grass', presets: ['maintained-lawn', 'natural-meadow'] },
    { category: 'water', presets: ['natural-shoreline', 'hard-shoreline'] },
    { category: 'plaza', presets: ['concrete', 'permeable-brick'] },
    { category: 'parking', presets: ['asphalt-marked', 'paving-only'] },
  ];
  for (const group of presetPairs) {
    await clickCenter(group.category);
    await expect(page.getByRole('combobox', { name: '区域预设' })).toBeVisible();
    for (let round = 0; round < 6; round += 1) {
      await page.getByRole('combobox', { name: '区域预设' })
        .selectOption(group.presets[round % 2]!);
      const settled = await waitForSettled(page);
      for (const entry of settled) expect(entry.status, entry.message ?? 'generation entry').not.toBe('failed');
    }
  }

  // 道路：点击 (18,0) 选中路径后循环四预设（路径连通分量重算样本）。
  // 不点 (0,0)：默认机位从场地 +x/+z 一侧低俯角望过来，点到 (0,0) 的拾取射线会先擦过水面区域的
  // 中性轮廓（射线到线段 0.573 m ＜ Line 拾取阈值 0.6 m，drawingController.ts:217），这个命中离相机
  // 更近，于是选中的是水面、「道路预设」不出现。(18,0) 在道路上、区域范围之外：拾取射线到任一区域
  // 轮廓线段 ≥ 1.4 m，点击坐标 ±0.5 px 抖动后仍只命中道路。这一步只为选中道路（不在 p95 操作集
  // 里），场景、机位与操作集都不变。
  const roadScreen = await groundToScreen(page, 18, 0);
  await page.mouse.click(roadScreen.clientX, roadScreen.clientY);
  const roadPresetCombo = page.getByRole('combobox', { name: '道路预设' });
  await expect(roadPresetCombo).toBeVisible();
  const roadPresets = ['permeable-paver', 'concrete-pedestrian', 'asphalt-vehicle', 'concrete-vehicle'];
  for (let round = 0; round < 20; round += 1) {
    // 从默认档的下一位起循环：每一轮都真实换档（同值再选是设计内去重，不产生重算任务）。
    await roadPresetCombo.selectOption(roadPresets[(round + 1) % 4]!);
    const settled = await waitForSettled(page);
    for (const entry of settled) expect(entry.status, entry.message ?? 'generation entry').not.toBe('failed');
  }
  const recomputeAfterPresets = await collectNew();

  // ── p95 操作集（冻结：四操作各 30 样本）───────────────────────────────────
  const feedback: Record<string, number[]> = { select: [], 'draw-vertex': [], 'tune-params': [], transform: [] };

  // ① 选择：草地/水面中心交替点击（重试换目标——选另一区域必触发 selection 变化）。
  for (let index = 0; index < 30; index += 1) {
    let target: keyof typeof regions = index % 2 === 0 ? 'grass' : 'water';
    const sample = await sampleFeedback(page, 'pointerup', async () => {
      await clickCenter(target);
      target = target === 'grass' ? 'water' : 'grass';
    }, 'select', index);
    feedback.select!.push(sample);
  }

  // ② 绘制顶点：草地顶点 (-2,-2)↔(0,0) 交替拖拽（重试反向——首次已提交则顶点在 to）。
  await clickCenter('grass');
  for (let index = 0; index < 30; index += 1) {
    let from: [number, number] = index % 2 === 0 ? [-2, -2] : [0, 0];
    let to: [number, number] = index % 2 === 0 ? [0, 0] : [-2, -2];
    const sample = await sampleFeedback(page, 'pointerup', async () => {
      const start = await groundToScreen(page, from[0], from[1]);
      const end = await groundToScreen(page, to[0], to[1]);
      await page.mouse.move(start.clientX, start.clientY);
      await page.mouse.down();
      await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
      await page.mouse.up();
      [from, to] = [to, from];
    }, 'draw-vertex', index);
    feedback['draw-vertex']!.push(sample);
    await waitForSettled(page);
  }

  // ③ 调参数：水面下沉深度 0.4↔0.5 交替填充（持久交替游标——重试亦必异值提交）。
  await clickCenter('water');
  const depthField = page.getByRole('spinbutton', { name: '水面下沉深度' });
  await expect(depthField).toBeVisible();
  let depthValue = 0.4; // 起点＝缺省 0.35（两水面预设同缺省、预设轮未触碰 depth）
  for (let index = 0; index < 30; index += 1) {
    const sample = await sampleFeedback(page, 'manual', async () => {
      await depthField.fill(String(depthValue));
      depthValue = depthValue === 0.4 ? 0.5 : 0.4;
    }, 'tune-params', index);
    feedback['tune-params']!.push(sample);
    await waitForSettled(page);
  }

  // ④ 整体变换：广场 W 移动 gizmo X 轴 ±0.6m 交替拖拽（重试自当前实位重解算手柄）。
  await clickCenter('plaza');
  await page.keyboard.press('w');
  let plazaCenterX = 8;
  for (let index = 0; index < 30; index += 1) {
    const delta = index % 2 === 0 ? 0.6 : -0.6;
    let centerX = plazaCenterX;
    const sample = await sampleFeedback(page, 'pointerup', async () => {
      const gizmo = await gizmoState(page);
      expect(gizmo.active, `transform 样本 ${index}：移动 gizmo 必须挂接广场`).toBe(true);
      expect(gizmo.mode).toBe('translate');
      const xAxis = gizmo.handles.find((handle) => handle.name === 'X')!;
      const target = await worldToScreen(page, centerX + delta + gizmo.unit * 0.25, 0, -6);
      await page.mouse.move(xAxis.clientX, xAxis.clientY);
      await page.mouse.down();
      await page.mouse.move(target.clientX, target.clientY, { steps: 12 });
      await page.mouse.up();
      centerX += delta;
    }, 'transform', index);
    feedback.transform!.push(sample);
    plazaCenterX = centerX;
    await waitForSettled(page);
  }

  const recomputeAll = [...recomputeAfterPresets, ...(await collectNew())];
  const regionEntries = recomputeAll.filter((entry) => entry.owner.kind === 'region' && entry.status === 'ready');
  const pathEntries = recomputeAll.filter((entry) => entry.owner.kind === 'path-network' && entry.status === 'ready');
  expect(recomputeAll.filter((entry) => entry.status === 'failed')).toEqual([]);
  expect(regionEntries.length, '新类别区域重算样本须 ≥ 100（预设轮＋编辑操作轮）').toBeGreaterThanOrEqual(100);
  expect(pathEntries.length, '路径重算样本须 ≥ 20（道路预设轮）').toBeGreaterThanOrEqual(20);

  const pooled = stats(Object.values(feedback).flat());
  const perOp = Object.fromEntries(Object.entries(feedback).map(([id, samples]) => [id, stats(samples)]));
  const regionElapsed = stats(regionEntries.map((entry) => entry.elapsedMs));
  const pathElapsed = stats(pathEntries.map((entry) => entry.elapsedMs));

  // ── 正式门：可见反馈 p95＜100ms；区域/路径重算 p95＜2s ─────────────────────
  expect(pooled.p95, `操作后可见反馈 p95 须 ＜100ms（实测 p50/p95/max = ${pooled.p50}/${pooled.p95}/${pooled.max}）`)
    .toBeLessThan(100);
  expect(regionElapsed.p95, `新类别区域重算 p95 须 ＜2000ms（实测 p50/p95/max = ${regionElapsed.p50}/${regionElapsed.p95}/${regionElapsed.max}，样本 ${regionEntries.length}）`)
    .toBeLessThan(2000);
  expect(pathElapsed.p95, `路径重算 p95 须 ＜2000ms（实测 p50/p95/max = ${pathElapsed.p50}/${pathElapsed.p95}/${pathElapsed.max}，样本 ${pathEntries.length}）`)
    .toBeLessThan(2000);
  expect(consoleErrors, `控制台错误：${consoleErrors.join(' | ')}`).toEqual([]);

  await writeFile(
    path.join(perfDir, `task-14a-operations-${frozen.stamp}.json`),
    `${JSON.stringify({
      scenario: '编辑器 p95 操作集（选择/绘制顶点/调参数/整体变换 各 30 样本）＋新类别重算（预设轮＋编辑轮）',
      frozen: { stamp: frozen.stamp, file: frozen.file },
      visibleFeedbackMs: { pooled, perOp },
      regionRecompute: {
        categories: 'grass/water/plaza/parking（新类别）＋预设切换轮',
        elapsedMs: regionElapsed,
        endToEndFeedbackMs: stats(regionEntries.map((entry) => entry.feedbackMs)),
        samples: regionEntries.length,
      },
      pathRecompute: {
        detail: '道路四预设循环 20 轮（单连通分量）',
        elapsedMs: pathElapsed,
        endToEndFeedbackMs: stats(pathEntries.map((entry) => entry.feedbackMs)),
        samples: pathEntries.length,
      },
    }, null, 2)}\n`,
    'utf8',
  );
  console.log('[t14a] operations', JSON.stringify({
    feedbackPooled: pooled,
    regionRecomputeP95: regionElapsed.p95,
    pathRecomputeP95: pathElapsed.p95,
  }));
});

test('Step 2 文件耗时单列：保存/打开/导出查看器（记录，无门槛）', async ({ page }) => {
  test.setTimeout(600_000);
  const frozen = await requireFrozen();
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await buildFormalScene(page);

  // ── 保存：点击「保存项目」→ 下载完成。────────────────────────────────────
  const saveDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  const saveStartedAt = Date.now();
  await page.getByRole('button', { name: '保存项目', exact: true }).click();
  const saveDownloadEntry = await saveDownload;
  const savedPath = await saveDownloadEntry.path();
  expect(savedPath, '保存下载路径必须可用').not.toBeNull();
  const saveMs = Date.now() - saveStartedAt;
  expect(saveDownloadEntry.suggestedFilename()).toBe('T14a验收.park.json');
  await expect(page.getByTestId('file-status')).toContainText('已保存 T14a验收.park.json');
  const savedBytes = (await readFile(savedPath!, 'utf8')).length;

  // ── 打开：刷新回空项目（忽略恢复点）→ 选择文件 → 生成 settled＋一帧渲染。────
  await page.reload();
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  const recoveryDialog = page.getByTestId('recovery-dialog');
  try {
    await recoveryDialog.waitFor({ state: 'visible', timeout: 3_000 });
    await page.getByTestId('recovery-ignore').click();
    await recoveryDialog.waitFor({ state: 'hidden', timeout: 5_000 });
  } catch {
    // 无恢复点对话框时直接继续。
  }

  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '打开项目' }).click();
  const picker = await chooser;
  const loadStartedAt = Date.now();
  await picker.setFiles(savedPath!);
  await expect(page.getByTestId('file-status')).toContainText('已打开项目 T14a验收');
  await waitForSettled(page);
  await page.evaluate(() => (window as EditorWindow).__PARK_EDITOR_DEV__!.waitForFrame());
  const loadMs = Date.now() - loadStartedAt;

  // ── 导出查看器：点击导出 → 下载完成（不含临时目录独立安装构建，单列记档）。──
  await page.getByRole('button', { name: '文件', exact: true }).click();
  const exportButton = page.getByTestId('export-viewer');
  await expect(exportButton).toBeVisible();
  await expect(exportButton).toHaveAttribute('aria-disabled', 'false');
  const exportDownload = page.waitForEvent('download');
  const exportStartedAt = Date.now();
  await exportButton.click();
  const exportDownloadEntry = await exportDownload;
  const exportZipPath = await exportDownloadEntry.path();
  expect(exportZipPath, '导出下载路径必须可用').not.toBeNull();
  const exportMs = Date.now() - exportStartedAt;
  const exportBytes = (await readFile(exportZipPath!)).byteLength;
  await expect(page.getByTestId('file-status')).toContainText('已导出 T14a验收-viewer.zip');

  expect(consoleErrors, `控制台错误：${consoleErrors.join(' | ')}`).toEqual([]);

  await writeFile(
    path.join(perfDir, `task-14a-file-timings-${frozen.stamp}.json`),
    `${JSON.stringify({
      scenario: '正式验收场景（四新类别区域＋一条道路＋一株香樟）文件操作耗时（单列，不计入稳态帧率）',
      frozen: { stamp: frozen.stamp, file: frozen.file },
      save: { ms: saveMs, suggestedFilename: saveDownloadEntry.suggestedFilename(), bytes: savedBytes },
      open: { ms: loadMs, to: '生成 settled＋状态就绪＋一帧渲染' },
      exportViewer: { ms: exportMs, suggestedFilename: exportDownloadEntry.suggestedFilename(), bytes: exportBytes, note: '仅编辑器导出动作；临时目录独立安装构建归 viewer-export.spec' },
    }, null, 2)}\n`,
    'utf8',
  );
  console.log('[t14a] file timings', JSON.stringify({ saveMs, loadMs, exportMs }));
});
