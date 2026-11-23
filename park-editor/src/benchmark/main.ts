import * as THREE from 'three';
import { materialClock } from '../assets/materialClock';
import { buildAssetLods } from '../assets/geometryRegistry';
import { BENCHMARK_RECIPES, buildBenchmarkInstanceTables, type BenchmarkRecipe } from '../generation/benchmarkRecipe';
import { buildChunkGrid } from '../instancing/chunkGrid';
import { InstancedPool } from '../instancing/instancedPool';
import { createProjectBase, type ProjectBase } from '../runtime/projectBase';

/**
 * 基准场景页（计划 Task 3 Step 5「基准场景脚手架」，性能冒烟专用入口）：
 * 消费生产链组件装配固定 seed 配方场景——buildAssetLods 多档几何 → 实例表 →
 * buildChunkGrid 分块 → InstancedPool（块级裁剪＋LOD 距离切档）→ 底座草坪地面
 * ＋晴天环境（编辑器同款）。相机沿配方路径循环穿越密集区；页内 rAF 采样
 * （预热 10s＋连续 60s）输出平均 fps/分位数与渲染统计，并自证采样有效
 * （空载 vsync 校准、全程可见/聚焦、真实 GPU 渲染器串）。
 *
 * 迭代旋钮（N024/N025 清单，query 覆盖 recipe 缺省，留痕进结果 JSON）：
 * `cell`（块大小 m）、`enterHigh`/`enterMid`（LOD 阈值 m）、`dprCap`（分辨率）。
 */

type Phase = 'calibrating' | 'building' | 'ready' | 'running' | 'error';

interface RunFrameStats {
  mean: number;
  max: number;
  last: number;
}

interface BenchResult {
  recipeId: string;
  protocol: { warmupMs: number; sampleMs: number };
  timing: { buildMs: number; runMs: number };
  fps: { avg: number; min: number; max: number; frames: number };
  frameMs: { mean: number; p1: number; p5: number; p50: number; p95: number; p99: number; max: number };
  render: {
    calls: RunFrameStats;
    triangles: RunFrameStats;
    geometries: number;
    textures: number;
  };
  pool: ReturnType<InstancedPool['stats']>;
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
}

/**
 * 冻结清单条件（计划 Task 14 Step 1，2026-11-20 无人值守裁定：自动采集冻结）：
 * 页内单源描述本页即将执行的测量条件——配方 seed 与资产构成、分块/LOD 参数、
 * 画质档（阴影/LOD 自动/pixelRatio）与采样协议。e2e 冻结测试在测量前采集写盘，
 * 测量测试再逐位核对（冻结后不得测后择优）。
 */
interface BenchConditions {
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
}

const WARMUP_MS = 10_000;
const SAMPLE_MS = 60_000;
const CALIBRATION_MS = 1_000;

const state = { status: 'calibrating' as Phase, error: undefined as string | undefined };
const hud = document.querySelector<HTMLElement>('#bench-hud');
const root = document.querySelector<HTMLElement>('#bench-root');

function setState(phase: Phase, error?: string): void {
  state.status = phase;
  state.error = error;
  if (hud) {
    hud.textContent = phase === 'error'
      ? `benchmark error: ${error ?? 'unknown'}`
      : `benchmark: ${phase}`;
  }
}

function fail(error: unknown): never {
  setState('error', error instanceof Error ? error.message : String(error));
  throw error;
}

/** 页内 vsync 校准：空载 rAF 中位间隔折算频率（中位数抗启动抖动；构建重负载之前测得，防节流冒充）。 */
async function calibrateVsync(): Promise<{ vsyncHz: number; calibrationMs: number }> {
  const timestamps: number[] = [];
  const startedAt = performance.now();
  await new Promise<void>((resolve) => {
    const tick = (now: number) => {
      timestamps.push(now);
      if (now - startedAt >= CALIBRATION_MS) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  const intervals: number[] = [];
  for (let index = 1; index < timestamps.length; index += 1) {
    intervals.push(timestamps[index]! - timestamps[index - 1]!);
  }
  intervals.sort((left, right) => left - right);
  const median = intervals.length > 0 ? intervals[Math.floor(intervals.length / 2)]! : 0;
  return { vsyncHz: median > 0 ? 1000 / median : 0, calibrationMs: timestamps[timestamps.length - 1]! - timestamps[0]! };
}

function percentile(sorted: readonly number[], fraction: number): number {
  if (sorted.length === 0) return 0;
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil(fraction * sorted.length) - 1));
  return sorted[index]!;
}

function gpuRendererString(renderer: THREE.WebGLRenderer): string {
  const gl = renderer.getContext();
  const extension = gl.getExtension('WEBGL_debug_renderer_info');
  if (!extension) return gl.getParameter(gl.VERSION) as string;
  return String(gl.getParameter(extension.UNMASKED_RENDERER_WEBGL));
}

async function main(): Promise<void> {
  if (!root) fail(new Error('#bench-root 不存在'));
  const params = new URLSearchParams(window.location.search);
  const recipeId = params.get('recipe');
  if (recipeId !== '20k-igpu' && recipeId !== '100k-dgpu') {
    fail(new Error(`未知配方 id：${recipeId}（须为 20k-igpu / 100k-dgpu）`));
  }
  const recipe: BenchmarkRecipe = BENCHMARK_RECIPES[recipeId];
  const overrides: Record<string, string> = {};
  const overrideNumber = (key: string, fallback: number): number => {
    const raw = params.get(key);
    if (raw === null || raw === '') return fallback;
    const value = Number(raw);
    if (!Number.isFinite(value) || value <= 0) return fallback;
    overrides[key] = raw;
    return value;
  };
  const chunkCellSize = overrideNumber('cell', recipe.chunkCellSize);
  const levelEnterDistances = {
    high: overrideNumber('enterHigh', recipe.levelEnterDistances.high),
    mid: overrideNumber('enterMid', recipe.levelEnterDistances.mid),
  };
  const dprCap = Math.min(overrideNumber('dprCap', 1), 2);

  const calibration = await calibrateVsync();

  // ── 场景装配（生产组件：底座环境 + 分块实例池）────────────────────────────
  setState('building');
  const buildStartedAt = performance.now();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#171d19');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 2_000_000);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, dprCap));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.62;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  root!.appendChild(renderer.domElement);

  const projectBase: ProjectBase = createProjectBase({
    site: { width: recipe.site.width, depth: recipe.site.depth },
    environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
    ground: { preset: 'maintained-lawn', seed: 1001 },
  });
  scene.add(projectBase.group);

  const instancesGroup = new THREE.Group();
  instancesGroup.name = 'benchmark-instances';
  scene.add(instancesGroup);

  // 固定 seed 确定性自检：两次构建实例表逐位一致后才装配（e2e 断言同源）。
  const tablesFirst = buildBenchmarkInstanceTables(recipe);
  const tablesSecond = buildBenchmarkInstanceTables(recipe);
  const deterministic = tablesFirst.every((table, index) => {
    const other = tablesSecond[index]!;
    return table.id === other.id && table.instances.byteLength === other.instances.byteLength
      && table.instances.every((value, offset) => value === other.instances[offset]);
  });

  const levelOrder = ['high', 'mid', 'low'] as const;
  for (const table of tablesFirst) {
    const artifact = buildAssetLods(
      { assetId: table.assetId, preset: table.preset, seed: Number(table.id.split(':').pop()) },
      [...levelOrder],
    );
    table.lods = artifact.lods ?? {};
  }
  const chunks = buildChunkGrid(tablesFirst, chunkCellSize);
  const pool = new InstancedPool({ levelEnterDistances });
  const benchOwner = { kind: 'region' as const, id: `benchmark:${recipe.id}` };
  pool.sync(benchOwner, chunks, instancesGroup);

  const instanceTotal = tablesFirst.reduce((sum, table) => sum + table.count, 0);
  const buildMs = performance.now() - buildStartedAt;
  const initialStats = pool.stats();

  // ── 相机路径（配方 waypoints 闭合样条；lookHeight 决定俯角覆盖地面）────────
  const curve = new THREE.CatmullRomCurve3(
    recipe.cameraPath.map((waypoint) => new THREE.Vector3(...waypoint.position)),
    true,
    'catmullrom',
    0.5,
  );
  const lookHeight = recipe.cameraPath[0]?.lookHeight ?? 1.2;
  const pathPoint = new THREE.Vector3();
  const pathTarget = new THREE.Vector3();
  const applyCameraAt = (elapsedMs: number): void => {
    const t = ((elapsedMs % recipe.cameraLoopMs) / recipe.cameraLoopMs + 1) % 1;
    curve.getPointAt(t, pathPoint);
    camera.position.copy(pathPoint);
    curve.getPointAt((t + 0.02) % 1, pathTarget);
    camera.lookAt(pathTarget.x, lookHeight, pathTarget.z);
  };

  const resize = () => {
    const width = Math.max(1, window.innerWidth);
    const height = Math.max(1, window.innerHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', resize);
  resize();
  applyCameraAt(0);

  // ── 渲染循环 + 页内采样 harness ────────────────────────────────────────────
  let visibilityMin = document.visibilityState;
  let focusedAll = document.hasFocus();
  const rendererString = gpuRendererString(renderer);
  const startedAt = performance.now();
  let runStart = 0;
  let runEnd = 0;
  const warmupTimestamps: number[] = [];
  const sampleTimestamps: number[] = [];
  const sampleCalls: number[] = [];
  const sampleTriangles: number[] = [];
  let resolveRun: ((result: BenchResult) => void) | null = null;
  let vantageOverride: { position: THREE.Vector3; target: THREE.Vector3 } | null = null;

  const loop = (now: number) => {
    if (vantageOverride) {
      camera.position.copy(vantageOverride.position);
      camera.lookAt(vantageOverride.target);
    } else if (runStart > 0 && runEnd === 0) {
      applyCameraAt(now - runStart);
    }
    materialClock.update((now - startedAt) / 1000);
    pool.update(camera);
    renderer.render(scene, camera);
    if (document.visibilityState !== 'visible') visibilityMin = document.visibilityState;
    if (!document.hasFocus()) focusedAll = false;
    if (runStart > 0 && runEnd === 0) {
      const elapsed = now - runStart;
      if (elapsed <= WARMUP_MS) {
        warmupTimestamps.push(now);
      } else {
        sampleTimestamps.push(now);
        sampleCalls.push(renderer.info.render.calls);
        sampleTriangles.push(renderer.info.render.triangles);
        if (elapsed >= WARMUP_MS + SAMPLE_MS) {
          runEnd = now;
          resolveRun?.(summarizeRun());
        }
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  function frameMsOf(timestamps: readonly number[]): number[] {
    const intervals: number[] = [];
    for (let index = 1; index < timestamps.length; index += 1) {
      intervals.push(timestamps[index]! - timestamps[index - 1]!);
    }
    return intervals;
  }

  function runFrameStats(values: readonly number[]): RunFrameStats {
    if (values.length === 0) return { mean: 0, max: 0, last: 0 };
    let sum = 0;
    let max = 0;
    for (const value of values) {
      sum += value;
      max = Math.max(max, value);
    }
    return { mean: sum / values.length, max, last: values[values.length - 1]! };
  }

  function summarizeRun(): BenchResult {
    const intervals = frameMsOf(sampleTimestamps).sort((left, right) => left - right);
    const span = sampleTimestamps.length > 1
      ? sampleTimestamps[sampleTimestamps.length - 1]! - sampleTimestamps[0]!
      : 0;
    const fpsValues = frameMsOf(sampleTimestamps)
      .map((interval) => (interval > 0 ? 1000 / interval : 0));
    return {
      recipeId: recipe.id,
      protocol: { warmupMs: WARMUP_MS, sampleMs: SAMPLE_MS },
      timing: { buildMs, runMs: runEnd - runStart },
      fps: {
        avg: span > 0 ? ((sampleTimestamps.length - 1) * 1000) / span : 0,
        min: fpsValues.length > 0 ? Math.min(...fpsValues) : 0,
        max: fpsValues.length > 0 ? Math.max(...fpsValues) : 0,
        frames: sampleTimestamps.length,
      },
      frameMs: {
        mean: intervals.length > 0 ? intervals.reduce((sum, value) => sum + value, 0) / intervals.length : 0,
        p1: percentile(intervals, 0.01),
        p5: percentile(intervals, 0.05),
        p50: percentile(intervals, 0.5),
        p95: percentile(intervals, 0.95),
        p99: percentile(intervals, 0.99),
        max: intervals.length > 0 ? intervals[intervals.length - 1]! : 0,
      },
      render: {
        calls: runFrameStats(sampleCalls),
        triangles: runFrameStats(sampleTriangles),
        geometries: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
      },
      pool: pool.stats(),
      validity: {
        vsyncHz: calibration.vsyncHz,
        calibrationMs: calibration.calibrationMs,
        visibilityMin,
        focusedAll,
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
        devicePixelRatio: window.devicePixelRatio,
        rendererString,
      },
    };
  }

  setState('ready');

  const waitForReady = () => Promise.resolve({
    recipeId: recipe.id,
    buildMs,
    instances: instanceTotal,
    chunks: initialStats.chunks,
    instancedMeshes: initialStats.instancedMeshes,
    sources: tablesFirst.length,
    deterministic,
    overrides,
  });

  const run = () => new Promise<BenchResult>((resolve) => {
    resolveRun = resolve;
    warmupTimestamps.length = 0;
    sampleTimestamps.length = 0;
    sampleCalls.length = 0;
    sampleTriangles.length = 0;
    vantageOverride = null;
    runEnd = 0;
    runStart = performance.now();
    setState('running');
  });

  const setVantage = async (name: 'far') => {
    if (name !== 'far') throw new Error(`未知机位：${name}`);
    const halfWidth = recipe.site.width / 2;
    const halfDepth = recipe.site.depth / 2;
    vantageOverride = {
      position: new THREE.Vector3(halfWidth * 0.9, Math.max(recipe.site.width, recipe.site.depth) * 0.42, halfDepth * 0.9),
      target: new THREE.Vector3(0, 0, 0),
    };
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
    return pool.stats();
  };

  const shadowTypeText = renderer.shadowMap.type === THREE.PCFShadowMap ? 'PCFShadowMap' : `0x${Number(renderer.shadowMap.type).toString(16)}`;
  const conditions = (): BenchConditions => ({
    recipeId: recipe.id,
    label: recipe.label,
    seed: recipe.seed,
    totalInstances: instanceTotal,
    site: { width: recipe.site.width, depth: recipe.site.depth },
    species: recipe.species.map((plan) => ({
      assetId: plan.assetId, preset: plan.preset, count: plan.count, morphSlots: plan.morphSlots,
    })),
    chunkCellSize,
    levelEnterDistances: { high: levelEnterDistances.high, mid: levelEnterDistances.mid },
    cameraLoopMs: recipe.cameraLoopMs,
    cameraWaypoints: recipe.cameraPath.length,
    quality: {
      shadows: renderer.shadowMap.enabled ? `on（${shadowTypeText}）` : 'off',
      lod: `auto（距离切档：enter high ${levelEnterDistances.high}m / mid ${levelEnterDistances.mid}m）`,
      pixelRatio: renderer.getPixelRatio(),
    },
    protocol: { warmupMs: WARMUP_MS, sampleMs: SAMPLE_MS },
    overrides: { ...overrides },
  });

  window.__parkBench = {
    getState: () => ({ ...state }),
    waitForReady,
    run,
    poolStats: () => pool.stats(),
    setVantage,
    conditions,
  };
}

main().catch((error) => fail(error));

declare global {
  interface Window {
    __parkBench?: {
      getState(): { status: string; error?: string };
      waitForReady(): Promise<{
        recipeId: string;
        buildMs: number;
        instances: number;
        chunks: number;
        instancedMeshes: number;
        sources: number;
        deterministic: boolean;
        overrides: Record<string, string>;
      }>;
      run(): Promise<BenchResult>;
      poolStats(): ReturnType<InstancedPool['stats']>;
      setVantage(name: 'far'): Promise<ReturnType<InstancedPool['stats']>>;
      conditions(): BenchConditions;
    };
  }
}
