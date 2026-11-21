import type {
  GeneratedArtifact, GenerateSuccess, GeometryData, MaterialRole, OwnerRef, TypedArrayData,
} from '../domain/generation';
import { MATERIAL_ROLES, renderGeometryOf } from '../domain/generation';
import type { ParkProject } from '../domain/project';
import { PROCEDURAL_LEVEL_ORDER, type ProceduralLevel } from '../assets/types';
import {
  buildChunkGrid,
  DEFAULT_CHUNK_CELL_SIZE,
  type ChunkSourceInput,
} from '../instancing/chunkGrid';
import {
  DEFAULT_CULL_DISTANCE,
  DEFAULT_HYSTERESIS_FACTOR,
  DEFAULT_LEVEL_ENTER_DISTANCES,
} from '../instancing/instancedPool';
import {
  ARRAY_TYPES,
  chunkInstanceFile,
  geometryAttributeFile,
  geometryIndexFile,
  INSTANCE_STRIDE,
  instanceFile,
  leveledGeometryId,
  SNAPSHOT_VERSION,
  type ArrayType,
  type BatchEntry,
  type BinaryAttribute,
  type ChunkEntry,
  type ChunkSourceEntry,
  type GeometryEntry,
  type ViewerManifest,
} from './manifest';

/** 快照输出：manifest JSON 文本与二进制文件（键为 manifest 相对路径，ZIP 打包时统一加 public/snapshot/ 前缀）。 */
export interface SnapshotFiles {
  manifest: string;
  files: Record<string, Uint8Array>;
}

/** 底图只在编辑器层（计划 Task 8），不进入查看器快照——图层清单排除参考底图层。 */
const REFERENCE_LAYER_ID = 'layer-reference';

const LITTLE_ENDIAN = new Uint8Array(new Uint32Array([1]).buffer)[0] === 1;

const EXPECTED_BYTES: Record<ArrayType, number> = {
  Float32Array: 4,
  Uint16Array: 2,
  Uint32Array: 4,
};

/** 从 array.constructor.name 写 arrayType（计划 Task 11 Step 2），白名单外立即报错。 */
function arrayTypeName(array: TypedArrayData): ArrayType {
  const name = array.constructor.name;
  if (!(ARRAY_TYPES as readonly string[]).includes(name)) {
    throw new Error(`快照不支持的数组类型：${name}`);
  }
  return name as ArrayType;
}

/** 共享底层字节而不复制；视图偏离整段缓冲区时构造同长度视图。 */
function bytesOf(array: TypedArrayData): Uint8Array {
  if (array.byteOffset === 0 && array.byteLength === array.buffer.byteLength) {
    return new Uint8Array(array.buffer);
  }
  return new Uint8Array(array.buffer, array.byteOffset, array.byteLength);
}

function writeBinary(files: Record<string, Uint8Array>, file: string, array: TypedArrayData): void {
  files[file] = bytesOf(array);
}

interface GeometryMeta {
  /** 材质角色单源（Task 4 类型化）：artifact.role 直传，不再裸 string。 */
  role: MaterialRole;
  assetId?: string;
  preset?: string;
  level?: ProceduralLevel;
}

/** 写一条几何条目（Task 3 v2：lods 档位几何按 `${artifact.id}.${level}` 独立寻址）。 */
function buildGeometryEntry(
  geometryId: string,
  geometry: GeometryData,
  meta: GeometryMeta,
  files: Record<string, Uint8Array>,
): GeometryEntry {
  const attributes: Record<string, BinaryAttribute> = {};
  for (const name of Object.keys(geometry.attributes).sort()) {
    const { array, itemSize } = geometry.attributes[name]!;
    if (!Number.isInteger(array.length / itemSize) || array.length === 0) {
      throw new Error(`几何 ${geometryId} 的属性 ${name} 长度 ${array.length} 不是 itemSize ${itemSize} 的整数倍`);
    }
    const arrayType = arrayTypeName(array);
    if (array.BYTES_PER_ELEMENT !== EXPECTED_BYTES[arrayType]) {
      throw new Error(`几何 ${geometryId} 的属性 ${name} bytesPerElement 与 ${arrayType} 不一致`);
    }
    const file = geometryAttributeFile(geometryId, name);
    writeBinary(files, file, array);
    attributes[name] = {
      file,
      arrayType,
      bytesPerElement: array.BYTES_PER_ELEMENT as 2 | 4,
      itemSize,
      count: array.length / itemSize,
    };
  }
  let index: GeometryEntry['index'];
  if (geometry.index) {
    const file = geometryIndexFile(geometryId);
    writeBinary(files, file, geometry.index);
    index = { file, arrayType: 'Uint32Array', bytesPerElement: 4, count: geometry.index.length };
  }
  return {
    id: geometryId,
    role: meta.role,
    ...(meta.assetId !== undefined && { assetId: meta.assetId }),
    ...(meta.preset !== undefined && { preset: meta.preset }),
    ...(meta.level !== undefined && { level: meta.level }),
    attributes,
    index,
    groups: geometry.groups.map((group) => ({ ...group })),
    bounds: {
      min: [...geometry.bounds.min] as [number, number, number],
      max: [...geometry.bounds.max] as [number, number, number],
    },
  };
}

function buildBatch(
  owner: OwnerRef,
  artifact: GeneratedArtifact,
  geometryId: string,
  level: ProceduralLevel | undefined,
  layerId: string,
  files: Record<string, Uint8Array>,
): BatchEntry {
  // batch ID 固定为 owner/artifact；不同 owner 即使引用相同 morph artifact 也各有独立实例 batch。
  const id = `${owner.kind}:${owner.id}/${artifact.id}`;
  const batch: BatchEntry = {
    id,
    geometryId,
    layerId,
    material: {
      id: artifact.id,
      role: artifact.role,
      ...(artifact.assetId !== undefined && { assetId: artifact.assetId }),
      ...(artifact.preset !== undefined && { preset: artifact.preset }),
      ...(level !== undefined && { level }),
    },
  };
  if (artifact.instances) {
    const instances = artifact.instances;
    if (instances.length === 0 || !Number.isInteger(instances.length / INSTANCE_STRIDE)) {
      throw new Error(`artifact ${artifact.id} 的实例矩阵长度 ${instances.length} 不是 ${INSTANCE_STRIDE} 的倍数`);
    }
    const file = instanceFile(id);
    writeBinary(files, file, instances);
    batch.instances = {
      file,
      arrayType: 'Float32Array',
      bytesPerElement: 4,
      count: instances.length / INSTANCE_STRIDE,
      stride: INSTANCE_STRIDE,
    };
  }
  return batch;
}

/** 导出只读与当前项目一致的数据：缓存 owner 必须能定位到项目对象，否则明确报错。 */
function layerIdOf(project: ParkProject, owner: OwnerRef): string {
  if (owner.kind === 'region') {
    const region = project.regions.find((candidate) => candidate.id === owner.id);
    if (!region) throw new Error(`快照导出中止：缓存包含项目已不存在的区域 ${owner.id}`);
    return region.layerId;
  }
  if (owner.kind === 'path-network') {
    const path = project.paths[0];
    if (!path) throw new Error('快照导出中止：缓存包含道路网络，但项目中没有道路');
    return path.layerId;
  }
  const asset = project.assets.find((candidate) => candidate.id === owner.id);
  if (!asset) throw new Error(`快照导出中止：缓存包含项目已不存在的资产 ${owner.id}`);
  return asset.layerId;
}

const compareText = (left: string, right: string) => (left < right ? -1 : left > right ? 1 : 0);

/** 散布实例源判别（与 generationController.buildChunksOf 同一谓词）：scatter 且字段齐备。 */
function isScatterSource(artifact: GeneratedArtifact): artifact is GeneratedArtifact & ChunkSourceInput {
  return artifact.scatter === true
    && artifact.assetId !== undefined
    && artifact.preset !== undefined
    && artifact.lods !== undefined
    && artifact.instances !== undefined;
}

/**
 * 从 ArtifactCache 的最近成功结果构建版本化快照（计划 Task 11；Task 3 Step 7 v2）：
 * - 散布产物（scatter）按与编辑器生成链同一 {@link buildChunkGrid}＋`DEFAULT_CHUNK_CELL_SIZE`
 *   组块为 `chunks` 携带（实例矩阵按块切片），不再进平铺 batch；
 * - 多档实例类 artifact 的几何按实含档位各记一条（只记实含档、缺失不冒充）；
 * - 非散布 artifact 走 batch（lods artifact 取最高实含档——与 sceneReconciler 渲染档一致）；
 * - `lodStrategy` 从编辑器 InstancedPool 常量写入（查看器按同一策略组块、切档与裁剪）；
 * - 相同 artifact ID 的共享几何只写一份；几何按 ID、属性按名、batch/chunk 按 ID 稳定排序，
 *   输出逐字节确定。
 */
export function buildSnapshot(project: ParkProject, cache: { entries(): readonly GenerateSuccess[] }): SnapshotFiles {
  if (!LITTLE_ENDIAN) throw new Error('快照只支持小端字节序平台');
  const files: Record<string, Uint8Array> = {};
  const geometryEntries: GeometryEntry[] = [];
  const geometryById = new Map<string, GeometryEntry>();
  const batches: BatchEntry[] = [];
  const chunkEntries: ChunkEntry[] = [];
  /** 写（或复用）一条几何条目；同 id 只写一份（同 artifact 同档跨 owner 共享）。 */
  const ensureGeometry = (geometryId: string, geometry: GeometryData, meta: GeometryMeta): string => {
    const existing = geometryById.get(geometryId);
    if (existing) return existing.id;
    const entry = buildGeometryEntry(geometryId, geometry, meta, files);
    geometryById.set(geometryId, entry);
    geometryEntries.push(entry);
    return entry.id;
  };
  for (const success of cache.entries()) {
    const layerId = layerIdOf(project, success.owner);
    const scatterSources = success.artifacts.filter(isScatterSource);
    for (const source of scatterSources) {
      const present = Object.keys(source.lods).filter((level) => source.lods[level as ProceduralLevel] !== undefined);
      if (present.length === 0) {
        throw new Error(`快照导出中止：散布实例源 ${source.id} 无任何实含档位（lods 为空，快照缺档不冒充）`);
      }
    }
    if (scatterSources.length > 0) {
      // 与 generationController.buildChunksOf 同一纯函数与 cell：块结构逐位一致。
      for (const chunk of buildChunkGrid(scatterSources, DEFAULT_CHUNK_CELL_SIZE)) {
        const chunkId = `${success.owner.kind}:${success.owner.id}/${chunk.id}`;
        const sources: ChunkSourceEntry[] = chunk.sources.map((source) => {
          // 只记录实际包含的档位（档位质量序高→低，确定性顺序）。
          const levels = PROCEDURAL_LEVEL_ORDER
            .filter((level) => source.lods[level] !== undefined)
            .map((level) => ({
              level,
              geometryId: ensureGeometry(
                leveledGeometryId(source.sourceId, level),
                source.lods[level]!,
                { role: MATERIAL_ROLES.plant, assetId: source.assetId, preset: source.preset, level },
              ),
            }));
          const instanceCount = source.matrices.length / INSTANCE_STRIDE;
          const file = chunkInstanceFile(chunkId, source.sourceId);
          writeBinary(files, file, source.matrices);
          return {
            sourceId: source.sourceId,
            assetId: source.assetId,
            preset: source.preset,
            levels,
            instances: {
              file,
              arrayType: 'Float32Array' as const,
              bytesPerElement: 4,
              count: instanceCount,
              stride: INSTANCE_STRIDE,
            },
          };
        });
        chunkEntries.push({
          id: chunkId,
          layerId,
          center: [...chunk.center] as [number, number, number],
          radius: chunk.radius,
          sources,
        });
      }
    }
    for (const artifact of success.artifacts) {
      if (isScatterSource(artifact)) continue;
      // 非散布 artifact：单几何原样；lods artifact 取最高实含档（缺档就近向较高质量
      // 档回退——与 sceneReconciler 渲染档一致），只记该档、缺失不冒充。
      const render = renderGeometryOf(artifact);
      if (!render) throw new Error(`快照导出中止：artifact ${artifact.id} 既无 geometry 也无 lods 档位`);
      const { geometry, level } = render;
      const geometryId = level !== undefined
        ? ensureGeometry(leveledGeometryId(artifact.id, level), geometry, {
          role: artifact.role,
          assetId: artifact.assetId,
          preset: artifact.preset,
          level,
        })
        : ensureGeometry(artifact.id, geometry, {
          role: artifact.role,
          assetId: artifact.assetId,
          preset: artifact.preset,
        });
      batches.push(buildBatch(success.owner, artifact, geometryId, level, layerId, files));
    }
  }
  geometryEntries.sort((left, right) => compareText(left.id, right.id));
  batches.sort((left, right) => compareText(left.id, right.id));
  chunkEntries.sort((left, right) => compareText(left.id, right.id));
  const manifest: ViewerManifest = {
    format: 'park-viewer',
    version: SNAPSHOT_VERSION,
    endian: 'little',
    name: project.name,
    site: { width: project.site.width, depth: project.site.depth },
    environment: { ...project.environment },
    ground: { ...project.ground },
    camera: {
      position: [...project.camera.position] as [number, number, number],
      target: [...project.camera.target] as [number, number, number],
    },
    layers: project.layers
      .filter((layer) => layer.id !== REFERENCE_LAYER_ID)
      .map((layer) => ({ ...layer })),
    lodStrategy: {
      chunkCellSize: DEFAULT_CHUNK_CELL_SIZE,
      levelEnterDistances: { ...DEFAULT_LEVEL_ENTER_DISTANCES },
      hysteresisFactor: DEFAULT_HYSTERESIS_FACTOR,
      cullDistance: DEFAULT_CULL_DISTANCE,
    },
    geometries: geometryEntries,
    batches,
    chunks: chunkEntries,
  };
  return { manifest: JSON.stringify(manifest, null, 2), files };
}
