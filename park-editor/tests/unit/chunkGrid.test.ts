import { describe, expect, it } from 'vitest';
import type { GeometryData } from '../../src/domain/generation';
import type { ProceduralLevel } from '../../src/assets/types';
import {
  DEFAULT_CHUNK_CELL_SIZE,
  buildChunkGrid,
  type Chunk,
  type ChunkSourceInput,
} from '../../src/instancing/chunkGrid';

/**
 * 分块实例表（计划 Task 3 Step 1/4，N024）：同 cell 实例聚为一个 chunk（含
 * 包围球）、跨 cell 正确切分。夹具用最小几何（半宽 0.01m）使包围球计算可手工
 * 核对；矩阵为 4×4 列主序（与 InstancedMesh.instanceMatrix 同构），平移在
 * [12]/[14]（世界 x/z）。
 */

const GEOMETRY_HALF = 0.01;

function lodGeometry(): GeometryData {
  return {
    attributes: {
      position: { array: new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]), itemSize: 3 },
    },
    groups: [{ start: 0, count: 3, materialIndex: 0 }],
    bounds: {
      min: [-GEOMETRY_HALF, -GEOMETRY_HALF, -GEOMETRY_HALF],
      max: [GEOMETRY_HALF, GEOMETRY_HALF, GEOMETRY_HALF],
    },
  };
}

function fullLods(): Partial<Record<ProceduralLevel, GeometryData>> {
  return { high: lodGeometry(), mid: lodGeometry(), low: lodGeometry() };
}

/** 单位矩阵 + 平移 (x, 0, z)。 */
function matrixAt(x: number, z: number): Float32Array {
  const matrix = new Float32Array(16);
  matrix[0] = 1;
  matrix[5] = 1;
  matrix[10] = 1;
  matrix[15] = 1;
  matrix[12] = x;
  matrix[14] = z;
  return matrix;
}

function sourceOf(
  id: string,
  points: ReadonlyArray<readonly [number, number]>,
  lods: Partial<Record<ProceduralLevel, GeometryData>> = fullLods(),
): ChunkSourceInput {
  const instances = new Float32Array(points.length * 16);
  points.forEach(([x, z], index) => instances.set(matrixAt(x, z), index * 16));
  return {
    id,
    assetId: 'asset_herb_miscanthus',
    preset: 'default',
    lods,
    instances,
  };
}

const chunkById = (chunks: readonly Chunk[], id: string) =>
  chunks.find((chunk) => chunk.id === id);

describe('buildChunkGrid', () => {
  it('初始块参数锁：cell 边长 8m（冒烟后按数据定档）', () => {
    expect(DEFAULT_CHUNK_CELL_SIZE).toBe(8);
  });

  it('同 cell 实例聚为一个 chunk：含各源分组与包围球，实例数不增不减', () => {
    const sources = [
      sourceOf('plant:a:default:1', [[1, 1], [3, 3]]),
      sourceOf('plant:a:default:2', [[2, 2]]),
    ];
    const chunks = buildChunkGrid(sources, 8);
    expect(chunks.length).toBe(1);
    const chunk = chunks[0]!;
    expect(chunk.cell).toEqual([0, 0]);
    expect(chunk.id).toBe('0:0');
    expect(chunk.sources.length).toBe(2);
    expect(chunk.sources[0]!.sourceId).toBe('plant:a:default:1');
    expect(chunk.sources[0]!.matrices.length).toBe(32);
    expect(chunk.sources[1]!.matrices.length).toBe(16);
    // 实例总数守恒。
    const total = chunk.sources.reduce((sum, group) => sum + group.matrices.length / 16, 0);
    expect(total).toBe(3);
  });

  it('包围球覆盖全部实例（含源几何半径）：中心为包络盒心、半径为盒对角线之半', () => {
    const sources = [sourceOf('plant:a:default:1', [[1, 1], [3, 3], [2, 0]])];
    const [chunk] = buildChunkGrid(sources, 8);
    expect(chunk).toBeDefined();
    // 包络盒（点 ± 源几何半径）：x ∈ [1,3]±r、z ∈ [0,3]±r、y ∈ {0}±r。
    const center = chunk!.center;
    expect(center[0]).toBeCloseTo(2, 5);
    expect(center[1]).toBeCloseTo(0, 5);
    expect(center[2]).toBeCloseTo(1.5, 5);
    // 每个实例点 + 源几何半径都必须落在球内（覆盖性，与实现公式无关）。
    const geometryRadius = Math.sqrt(3) * GEOMETRY_HALF;
    for (const [x, z] of [[1, 1], [3, 3], [2, 0]] as const) {
      const distance = Math.hypot(x - center[0], 0 - center[1], z - center[2]);
      expect(distance + geometryRadius).toBeLessThanOrEqual(chunk!.radius + 1e-6);
    }
    // 半径 = 盒对角线之半（确定性核对面）：x 跨度 2+2r、z 跨度 3+2r、y 跨度 2r。
    const spanX = 2 + 2 * geometryRadius;
    const spanZ = 3 + 2 * geometryRadius;
    const spanY = 2 * geometryRadius;
    expect(chunk!.radius).toBeCloseTo(Math.hypot(spanX, spanY, spanZ) / 2, 5);
  });

  it('跨 cell 正确切分：实例归属含它的 cell，边界值归较高 cell，无丢失无重复', () => {
    const sources = [
      sourceOf('plant:a:default:1', [[7.9, 0], [8.0, 0], [8.1, 0], [-0.1, 0], [0, 0], [-8, 0]]),
    ];
    const chunks = buildChunkGrid(sources, 8);
    // floor(x/8)：7.9→0、8.0→1、8.1→1、-0.1→-1、0→0、-8→-1。
    expect(chunks.map((chunk) => chunk.id)).toEqual(['-1:0', '0:0', '1:0']);
    expect(chunkById(chunks, '-1:0')!.sources[0]!.matrices.length / 16).toBe(2);
    expect(chunkById(chunks, '0:0')!.sources[0]!.matrices.length / 16).toBe(2);
    expect(chunkById(chunks, '1:0')!.sources[0]!.matrices.length / 16).toBe(2);
    // 切分无损：各块矩阵按 x 汇总排序后与原表逐位一致。
    const collected: number[] = [];
    for (const chunk of chunks) {
      collected.push(...Array.from(chunk.sources[0]!.matrices));
    }
    const sortedPairs = (values: number[]) =>
      Array.from({ length: values.length / 16 }, (_, i) => values.slice(i * 16, i * 16 + 16))
        .sort((left, right) => left[12]! - right[12]!)
        .flat();
    expect(sortedPairs(collected)).toEqual(sortedPairs(Array.from(sources[0]!.instances)));
  });

  it('同源跨 cell 切分：各块持有该源的局部矩阵切片，lods 引用源几何表', () => {
    const sources = [sourceOf('plant:a:default:7', [[1, 1], [9, 1], [17, 1]])];
    const chunks = buildChunkGrid(sources, 8);
    expect(chunks.map((chunk) => chunk.id)).toEqual(['0:0', '1:0', '2:0']);
    for (const chunk of chunks) {
      expect(chunk.sources.length).toBe(1);
      expect(chunk.sources[0]!.sourceId).toBe('plant:a:default:7');
      expect(chunk.sources[0]!.lods).toBe(sources[0]!.lods);
      expect(chunk.sources[0]!.matrices.length).toBe(16);
    }
    expect(chunks[0]!.sources[0]!.matrices[12]).toBeCloseTo(1, 5);
    expect(chunks[1]!.sources[0]!.matrices[12]).toBeCloseTo(9, 5);
    expect(chunks[2]!.sources[0]!.matrices[12]).toBeCloseTo(17, 5);
  });

  it('空实例表产出零 chunk；非法 cellSize 或矩阵长度非 16 倍数显式报错', () => {
    expect(buildChunkGrid([], 8)).toEqual([]);
    expect(() => buildChunkGrid([sourceOf('plant:a:default:1', [[0, 0]])], 0)).toThrow();
    expect(() => buildChunkGrid([sourceOf('plant:a:default:1', [[0, 0]])], -8)).toThrow();
    expect(() => buildChunkGrid([sourceOf('plant:a:default:1', [[0, 0]])], Number.NaN)).toThrow();
    const broken: ChunkSourceInput = {
      ...sourceOf('plant:a:default:1', []),
      instances: new Float32Array(10),
    };
    expect(() => buildChunkGrid([broken], 8)).toThrow();
    // 零实例源不产生分组（其余源照常）。
    const chunks = buildChunkGrid([sourceOf('plant:a:default:1', []), sourceOf('plant:b:default:2', [[0, 0]])], 8);
    expect(chunks.length).toBe(1);
    expect(chunks[0]!.sources.map((group) => group.sourceId)).toEqual(['plant:b:default:2']);
  });

  it('确定性：同输入两次组块逐位一致（含 chunk 序与源序）', () => {
    const sources = [
      sourceOf('plant:a:default:1', [[1, 1], [9, 9], [-3, 5]]),
      sourceOf('plant:b:default:2', [[4, 4], [12, 4]]),
    ];
    expect(buildChunkGrid(sources, 8)).toEqual(buildChunkGrid(sources, 8));
  });
});
