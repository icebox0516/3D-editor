import * as THREE from 'three';
import { mulberry32 } from '../assets/legacy/core/random';
import { morphSeedOf } from '../assets/legacy/shapeFamily';
import type { ChunkSourceInput } from '../instancing/chunkGrid';

/**
 * 性能基准配方（计划 Task 3 Step 5，N024/N025 双档验收脚手架）：
 * 固定 seed 的三资产混合场景——香樟骨架约 15% ＋ 芒草/葱莲地表覆盖约 85%，
 * 穿越密集区的相机路径，地面为底座草坪（广场铺装预设归 Task 4/5，基准先以
 * 草地地面承证并在 perf-smoke.md 记档）。配方是纯数据＋纯实例表构建：
 * 同一配方任意次构建逐位一致（e2e 断言），不含场景装配（归 benchmark 页）。
 */

export type BenchmarkRecipeId = '20k-igpu' | '100k-dgpu';

/** 一个物种在基准中的散布参数（形态槽数＝实例源数，控制块内绘制分组数）。 */
interface SpeciesPlan {
  assetId: 'asset_tree_camphor' | 'asset_herb_miscanthus' | 'asset_herb_zephyranthes';
  preset: 'default';
  count: number;
  morphSlots: number;
  scaleMin: number;
  scaleRange: number;
}

export interface BenchmarkRecipe {
  id: BenchmarkRecipeId;
  /** 目标机型注记（实际测得 GPU 记录在验收工件，不以独显代测核显）。 */
  label: string;
  /** 固定 seed：实例表与形态槽分配的唯一随机源。 */
  seed: number;
  totalInstances: number;
  site: { width: number; depth: number };
  species: readonly SpeciesPlan[];
  /** 分块 cell 边长（m）——初始值 8（Task 3 Step 4），冒烟后按数据定档。 */
  chunkCellSize: number;
  /** LOD 进入阈值（m）——初始值 35/80（InstancedPool 缺省），冒烟后按数据定档。 */
  levelEnterDistances: { high: number; mid: number };
  /** 相机路径（世界坐标闭合环路，页内按时间循环插值穿越密集区）。 */
  cameraPath: ReadonlyArray<{ position: readonly [number, number, number]; lookHeight: number }>;
  /** 相机沿路径循环一圈的时长（ms）。 */
  cameraLoopMs: number;
}

function speciesOf(
  assetId: SpeciesPlan['assetId'],
  count: number,
  morphSlots: number,
  scaleMin: number,
  scaleRange: number,
): SpeciesPlan {
  return { assetId, preset: 'default', count, morphSlots, scaleMin, scaleRange };
}

/**
 * 两档配方（2026-11-19 裁定 4/5：现有三资产；独显档＝本机 RTX 2080 Ti，
 * 核显档机型待定——id 保留目标档位语义，实测记录见 perf-smoke.md）。
 * 构成逐位落实计划口径：香樟 15%、芒草+葱莲 85%（芒草:葱莲 = 1:3.25，
 * 与花坛自然混植的地被主导比例同向）。
 */
export const BENCHMARK_RECIPES: Readonly<Record<BenchmarkRecipeId, BenchmarkRecipe>> = {
  '20k-igpu': {
    id: '20k-igpu',
    label: '2 万实例·核显目标档（本机先以独显实测，核显机型待定）',
    seed: 20260301,
    totalInstances: 20_000,
    site: { width: 130, depth: 100 },
    species: [
      speciesOf('asset_tree_camphor', 3_000, 4, 0.9, 0.3),
      speciesOf('asset_herb_miscanthus', 4_000, 2, 0.85, 0.3),
      speciesOf('asset_herb_zephyranthes', 13_000, 2, 0.85, 0.3),
    ],
    // 数据定档（2026-11-21 冒烟，RTX 2080 Ti/1080p）：cell 8→12 绘制调用
    // 2616→1398（-47%）且平均 fps 持平（53.6→53.1，档内噪声）——对核显类
    // CPU 是净收益；cell 16 因裁剪变粗反升 GPU 负载（见 perf-smoke.md 迭代史）。
    chunkCellSize: 12,
    levelEnterDistances: { high: 35, mid: 80 },
    cameraPath: [
      { position: [-46, 3.2, -34], lookHeight: 1.2 },
      { position: [39, 3.2, -30], lookHeight: 1.2 },
      { position: [47, 3.2, 2], lookHeight: 1.2 },
      { position: [-39, 3.2, 10], lookHeight: 1.2 },
      { position: [-44, 3.2, 38], lookHeight: 1.2 },
      { position: [42, 3.2, 34], lookHeight: 1.2 },
    ],
    cameraLoopMs: 55_000,
  },
  '100k-dgpu': {
    id: '100k-dgpu',
    label: '10 万实例·独显档（RTX 2080 Ti）',
    seed: 20260302,
    totalInstances: 100_000,
    site: { width: 260, depth: 200 },
    species: [
      speciesOf('asset_tree_camphor', 15_000, 4, 0.9, 0.3),
      speciesOf('asset_herb_miscanthus', 20_000, 2, 0.85, 0.3),
      speciesOf('asset_herb_zephyranthes', 65_000, 2, 0.85, 0.3),
    ],
    // 数据定档（2026-11-21 冒烟，RTX 2080 Ti/1080p）：cell 8 平均 32.8fps
    //（余量过薄）→ 12 平均 36.7fps、p95 帧时 55.3→36.9ms、绘制调用 6414→3483
    //（-46%）→ 16 回落 33.3fps（粗块裁剪劣化、三角形 97.9M→126.8M）——拐点 12。
    chunkCellSize: 12,
    levelEnterDistances: { high: 35, mid: 80 },
    cameraPath: [
      { position: [-93, 3.2, -68], lookHeight: 1.2 },
      { position: [78, 3.2, -60], lookHeight: 1.2 },
      { position: [94, 3.2, 4], lookHeight: 1.2 },
      { position: [-78, 3.2, 20], lookHeight: 1.2 },
      { position: [-88, 3.2, 76], lookHeight: 1.2 },
      { position: [84, 3.2, 68], lookHeight: 1.2 },
    ],
    cameraLoopMs: 55_000,
  },
};

/** 物种实例表：形态槽分组后的 4×4 列主序矩阵连排（与 InstancedMesh 同构）。 */
export interface BenchmarkInstanceTable extends ChunkSourceInput {
  assetId: SpeciesPlan['assetId'];
  preset: 'default';
  instances: Float32Array;
  count: number;
}

/** 抖动网格散布：count 个格位一格一株，格内均匀抖动——O(n) 且分布均匀（无两两间距检查）。 */
function jitteredGrid(
  rng: () => number,
  count: number,
  width: number,
  depth: number,
): Array<{ x: number; z: number }> {
  const columns = Math.max(1, Math.round(Math.sqrt((count * width) / depth)));
  const rows = Math.max(1, Math.ceil(count / columns));
  const cellWidth = width / columns;
  const cellDepth = depth / rows;
  const points: Array<{ x: number; z: number }> = [];
  for (let index = 0; index < count; index += 1) {
    const column = index % columns;
    const row = Math.floor(index / columns);
    points.push({
      x: -width / 2 + (column + 0.05 + rng() * 0.9) * cellWidth,
      z: -depth / 2 + (row + 0.05 + rng() * 0.9) * cellDepth,
    });
  }
  return points;
}

/**
 * 构建配方实例表（纯函数）：每物种抖动网格散布 → 按形态槽（hashCell 槽位）
 * 分组为实例源——几何按 (assetId, preset, morphSeed) 共享（花坛散布同构）。
 * 同配方任意次调用输出逐位一致（mulberry32 单流顺序消费）。
 */
export function buildBenchmarkInstanceTables(recipe: BenchmarkRecipe): BenchmarkInstanceTable[] {
  const tables: BenchmarkInstanceTable[] = [];
  const speciesIndexOrder = recipe.species;
  for (const [speciesIndex, species] of speciesIndexOrder.entries()) {
    const rng = mulberry32(hashSeed(recipe.seed, speciesIndex));
    const points = jitteredGrid(rng, species.count, recipe.site.width, recipe.site.depth);
    const groups = new Map<number, number[]>();
    for (const [index, point] of points.entries()) {
      const slot = index % species.morphSlots;
      const rotation = rng() * Math.PI * 2;
      const scale = species.scaleMin + rng() * species.scaleRange;
      const matrix = new THREE.Matrix4().compose(
        new THREE.Vector3(point.x, 0, point.z),
        new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotation),
        new THREE.Vector3(scale, scale, scale),
      );
      let group = groups.get(slot);
      if (!group) {
        group = [];
        groups.set(slot, group);
      }
      group.push(...matrix.elements);
    }
    for (const [slot, matrices] of groups) {
      const seed = morphSeedOf(species.assetId, slot);
      tables.push({
        id: `plant:${species.assetId}:${species.preset}:${seed}`,
        assetId: species.assetId,
        preset: species.preset,
        lods: {},
        instances: Float32Array.from(matrices),
        count: matrices.length / 16,
      });
    }
  }
  return tables;
}

/** 物种序号掺入 seed（避免三物种共享同一随机流起点）。 */
function hashSeed(seed: number, speciesIndex: number): number {
  return (seed ^ Math.imul(speciesIndex + 1, 0x9e3779b9)) >>> 0;
}
