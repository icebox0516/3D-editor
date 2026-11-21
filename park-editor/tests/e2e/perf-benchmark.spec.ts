import { execFile } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';

/**
 * 性能冒烟 e2e（计划 Task 3 Step 5–6，重门②/过目②材料来源）：
 * - 打开 benchmark.html 基准场景（固定 seed 配方：香樟骨架 ~15% + 芒草/葱莲
 *   地表覆盖 ~85%，穿越密集区相机路径，覆盖草地地面）；
 * - 页内 rAF 采样：预热 10s 后连续 60s，输出平均 fps/分位数与渲染统计；
 * - 自证采样有效：页内校准 vsync（空载 rAF 频率）、全程可见/聚焦、
 *   1920×1080 视口、真实 GPU 渲染器串（禁 SwiftShader/软件渲染冒充）；
 * - Node 侧记录环境快照（nvidia-smi GPU 占用 + CPU LoadPercentage）；
 * - 机器工件写入 docs/acceptance/stage2/perf/（时间戳留史），过目材料
 *   （帧率数据/密集区画面/LOD 切换帧）同步 checkpoint-2/ 固定名。
 *
 * 本 spec 归独立 'perf' project：真实浏览器窗口（headed）+ 1920×1080，串行
 * （workers:1、依赖 default project 先收口），禁 headless 软件渲染。
 */

const acceptanceDir = path.join('docs', 'acceptance', 'stage2');
const perfDir = path.join(acceptanceDir, 'perf');
const checkpointDir = path.join(acceptanceDir, 'checkpoint-2');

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
};

type TestWindow = Window & { __parkBench?: BenchApi };

const RECIPES = [
  { id: '20k-igpu', totalInstances: 20_000 },
  { id: '100k-dgpu', totalInstances: 100_000 },
] as const;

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
  const extra = process.env.PARK_PERF_QUERY ?? '';
  const query = new URLSearchParams({ recipe: recipeId, ...(extra ? Object.fromEntries(new URLSearchParams(extra)) : {}) });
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
  };
}

for (const recipe of RECIPES) {
  test(`perf smoke: ${recipe.id} 平均 fps ≥ 30（预热 10s＋采样 60s，页内 rAF）`, async ({ page }) => {
    test.setTimeout(300_000);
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

    const hostBefore = await hostSnapshot('before');
    const runPromise = bench.run();
    // 密集区画面＋路径中段 LOD 直方图（采样进行中拍摄——相机正穿越密集区）。
    await page.waitForTimeout(32_000);
    const densePoolStats = await bench.poolStats();
    await page.screenshot({ path: path.join(checkpointDir, `dense-${recipe.id}.png`) });
    const result = await runPromise;
    const hostAfter = await hostSnapshot('after');

    // ── 自证采样有效（红线 3：禁节流/软件渲染/headless 冒充）────────────────
    expect(result.validity.rendererString, '必须由真实 GPU 渲染（禁 SwiftShader/软件渲染）')
      .not.toMatch(/SwiftShader|Software Adapter|llvmpipe|Microsoft Basic/i);
    expect(result.validity.vsyncHz, '页内空载 rAF 校准频率须接近 vsync（窗口未被节流）').toBeGreaterThanOrEqual(50);
    expect(result.validity.visibilityMin).toBe('visible');
    expect(result.validity.focusedAll, '采样全程窗口须保持前台聚焦').toBe(true);
    expect(result.validity.innerWidth).toBe(1920);
    expect(result.validity.innerHeight).toBe(1080);
    expect(result.protocol).toEqual({ warmupMs: 10_000, sampleMs: 60_000 });

    // ── 冒烟门（计划 Step 6）：平均 fps ≥ 30，否则如实红——迭代归 N024/N025 清单。
    expect(result.fps.avg, `${recipe.id} 平均 fps 须 ≥ 30（实测 ${result.fps.avg.toFixed(2)}）`).toBeGreaterThanOrEqual(30);
    expect(result.fps.frames).toBeGreaterThan(0);
    expect(consoleErrors).toEqual([]);

    // ── 工件归档：帧率数据（perf/ 时间戳留史）+ LOD 切换帧（远机位直方图与画面）。
    await mkdir(perfDir, { recursive: true });
    await mkdir(checkpointDir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
    const farStats = await bench.setVantage('far');
    await page.screenshot({ path: path.join(checkpointDir, `lod-far-${recipe.id}.png`) });
    await writeFile(
      path.join(perfDir, `perf-${recipe.id}-${stamp}.json`),
      JSON.stringify({
        recipe,
        ready,
        hostBefore,
        hostAfter,
        denseMidRunPool: densePoolStats,
        result,
        vantageFar: farStats,
      }, null, 2),
      'utf8',
    );
    console.log(`[perf] ${recipe.id}`, JSON.stringify({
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
