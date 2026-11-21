import type { GeometryData } from '../domain/generation';
import type { ProceduralLevel } from '../assets/types';

/**
 * 空间分块实例表（计划 Task 3，N024）：把散布产物的实例表按世界空间 cell
 * 聚为 chunk（同 cell 一个 chunk、跨 cell 正确切分），每 chunk 携带覆盖全部
 * 实例（含源几何半径）的包围球，供 InstancedPool 做块级 frustum＋距离裁剪
 * 与 LOD 距离切换。本模块是纯函数：不触碰 three、不改输入。
 */

/**
 * 编辑器/快照侧默认块 cell 边长（Task 3 Step 4 初始值 8m）。两层取值记档（重门
 * 评审处置⑤）：冒烟数据定档 cell 12m 只写入基准配方（benchmarkRecipe——10 万级
 * 实例/百米级场地，依据 perf-smoke.md §4 迭代史：cell 8→12 绘制调用 −47%）；
 * 编辑器首版场景（花坛尺度数米–数十米、实例密度远低于基准）未做编辑器尺度实测，
 * 维持 8m，后续 N024/N025 迭代可按编辑器实测再定档。快照 lodStrategy.chunkCellSize
 * 与本常量同源（snapshotBuilder 组块即用本值）。
 */
export const DEFAULT_CHUNK_CELL_SIZE = 8;

/**
 * 实例表源输入（结构子集）：多档实例类 plant artifact（id/assetId/preset/
 * lods/instances）可直接赋值。`instances` 为 4×4 列主序矩阵连排（每实例
 * 16 个元素，与 InstancedMesh.instanceMatrix 同构）。
 */
export interface ChunkSourceInput {
  /** 实例源 id（`plant:assetId:preset:seed`——多档＝单实例源，seed 即形态槽）。 */
  id: string;
  assetId: string;
  preset: string;
  lods: Partial<Record<ProceduralLevel, GeometryData>>;
  instances: Float32Array;
}

/** chunk 内一个实例源的局部分组：该源落入本 cell 的矩阵切片。 */
export interface ChunkSourceGroup {
  sourceId: string;
  assetId: string;
  preset: string;
  /** 源几何表原引用（零拷贝；档位寻址与缺档回退归 InstancedPool）。 */
  lods: Partial<Record<ProceduralLevel, GeometryData>>;
  /** 本 chunk 的实例矩阵切片（新建数组，不改动源实例表）。 */
  matrices: Float32Array;
}

/** 空间块：同 cell 的全部实例 + 包围球（覆盖实例位置外扩源几何半径）。 */
export interface Chunk {
  /** cell 坐标键 `${cellX}:${cellZ}`（owner 内唯一；跨 owner 归池层命名）。 */
  id: string;
  /** 整数 cell 坐标（floor(worldX/cellSize)、floor(worldZ/cellSize)）。 */
  cell: readonly [number, number];
  /** 世界空间包围球中心。 */
  center: readonly [number, number, number];
  /** 世界空间包围球半径（保守：包络盒对角线之半）。 */
  radius: number;
  sources: ChunkSourceGroup[];
}

interface CellAccumulator {
  cellX: number;
  cellZ: number;
  groups: Map<string, { input: ChunkSourceInput; matrices: number[] }>;
  /** 各源实例点的外扩半径（min/max 逐步吸收）。 */
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
}

/** 源几何半径：各档 bounds 对角线之半取最大（档位无关的保守外扩）。 */
function sourceRadius(lods: Partial<Record<ProceduralLevel, GeometryData>>): number {
  let radius = 0;
  for (const geometry of Object.values(lods)) {
    if (!geometry) continue;
    const { min, max } = geometry.bounds;
    const diagonal = Math.hypot(max[0] - min[0], max[1] - min[1], max[2] - min[2]);
    radius = Math.max(radius, diagonal / 2);
  }
  return radius;
}

/**
 * 把实例表组为空间块：实例归属含它的 cell（`floor(world/cellSize)`，边界值
 * 归较高 cell）；同源跨 cell 时各块持有局部矩阵切片、lods 共享源几何表；
 * chunk 按 (cellX, cellZ) 升序、源按输入首现序——同输入恒同输出。
 *
 * @throws cellSize 非正数或非有限值、实例矩阵长度不是 16 的倍数。
 */
export function buildChunkGrid(
  sources: readonly ChunkSourceInput[],
  cellSize: number,
): Chunk[] {
  if (!Number.isFinite(cellSize) || cellSize <= 0) {
    throw new Error(`cellSize 必须为正的有限值：${cellSize}`);
  }
  const cells = new Map<string, CellAccumulator>();
  for (const input of sources) {
    if (input.instances.length % 16 !== 0) {
      throw new Error(`实例源 ${input.id} 的矩阵长度 ${input.instances.length} 不是 16 的倍数`);
    }
    if (input.instances.length === 0) continue;
    const radius = sourceRadius(input.lods);
    for (let offset = 0; offset < input.instances.length; offset += 16) {
      const x = input.instances[offset + 12]!;
      const y = input.instances[offset + 13]!;
      const z = input.instances[offset + 14]!;
      const cellX = Math.floor(x / cellSize);
      const cellZ = Math.floor(z / cellSize);
      const key = `${cellX}:${cellZ}`;
      let cell = cells.get(key);
      if (!cell) {
        cell = {
          cellX, cellZ, groups: new Map(),
          minX: Infinity, minY: Infinity, minZ: Infinity,
          maxX: -Infinity, maxY: -Infinity, maxZ: -Infinity,
        };
        cells.set(key, cell);
      }
      let group = cell.groups.get(input.id);
      if (!group) {
        group = { input, matrices: [] };
        cell.groups.set(input.id, group);
      }
      for (let element = 0; element < 16; element += 1) {
        group.matrices.push(input.instances[offset + element]!);
      }
      cell.minX = Math.min(cell.minX, x - radius);
      cell.maxX = Math.max(cell.maxX, x + radius);
      cell.minY = Math.min(cell.minY, y - radius);
      cell.maxY = Math.max(cell.maxY, y + radius);
      cell.minZ = Math.min(cell.minZ, z - radius);
      cell.maxZ = Math.max(cell.maxZ, z + radius);
    }
  }
  const chunks: Chunk[] = [];
  for (const cell of cells.values()) {
    const chunkSources: ChunkSourceGroup[] = [];
    for (const { input, matrices } of cell.groups.values()) {
      chunkSources.push({
        sourceId: input.id,
        assetId: input.assetId,
        preset: input.preset,
        lods: input.lods,
        matrices: Float32Array.from(matrices),
      });
    }
    chunks.push({
      id: `${cell.cellX}:${cell.cellZ}`,
      cell: [cell.cellX, cell.cellZ],
      center: [
        (cell.minX + cell.maxX) / 2,
        (cell.minY + cell.maxY) / 2,
        (cell.minZ + cell.maxZ) / 2,
      ],
      radius: Math.hypot(cell.maxX - cell.minX, cell.maxY - cell.minY, cell.maxZ - cell.minZ) / 2,
      sources: chunkSources,
    });
  }
  chunks.sort((left, right) => (
    left.cell[0] !== right.cell[0]
      ? left.cell[0] - right.cell[0]
      : left.cell[1] - right.cell[1]
  ));
  return chunks;
}
