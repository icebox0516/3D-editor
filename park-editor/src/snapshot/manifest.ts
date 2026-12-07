import type { GeometryData, TypedArrayData } from '../domain/generation';
import { MATERIAL_ROLE_NAMES, type MaterialRole } from '../domain/generation';
// 地面预设取值单源（零依赖叶子）：manifest 的类型与校验同处消费，不私写字面量。
import { isGroundPreset, type GroundPreset } from '../domain/groundPreset';
import { PROCEDURAL_LEVEL_ORDER, type ProceduralLevel } from '../assets/types';

/**
 * 查看器快照格式（计划 Task 11；Task 3 Step 7 升 v2）：manifest 描述查看器渲染
 * 所需的全部纯数据，几何与实例矩阵以二进制 .bin 文件存储；不含底图、编辑器
 * 状态或资产库版本。
 *
 * v2（Task 3 分块与按档几何）：散布产物（scatter artifact）实例表按空间分块
 * 携带（`chunks`，与编辑器生成链同一 `buildChunkGrid` 策略）；多档实例类
 * artifact 的几何按实含档位各记一条（id＝`${artifact.id}.${level}`），只记录
 * 实际包含的档位、缺失不冒充（无「待补齐」承诺语义）；`lodStrategy` 携带与
 * 编辑器一致的组块/切档/裁剪策略，查看器按同一策略组块、切档与裁剪。
 * 版本门（N022 口径）：只支持本版本，v1 与未知版本明确报错、不静默降级。
 */

/** 本格式校验器支持的 manifest 版本。 */
export const SNAPSHOT_VERSION = 2;

export type ArrayType = 'Float32Array' | 'Uint16Array' | 'Uint32Array';

/** 实例矩阵为 4×4 列主序，每实例 16 个 float。 */
export const INSTANCE_STRIDE = 16;

export interface BinaryAttribute {
  file: string;
  arrayType: ArrayType;
  bytesPerElement: 2 | 4;
  itemSize: number;
  count: number;
}

export interface BinaryIndex {
  file: string;
  arrayType: 'Uint32Array';
  bytesPerElement: 4;
  count: number;
}

export interface BinaryInstances {
  file: string;
  arrayType: 'Float32Array';
  bytesPerElement: 4;
  count: number;
  stride: 16;
}

export interface GeometryEntry {
  id: string;
  /** 材质角色（Task 4 类型化）：自裸 string 收敛为单源 MaterialRole。 */
  role: MaterialRole;
  assetId?: string;
  preset?: string;
  /** 档位几何（lods artifact 逐档条目）携带所属档；单几何条目无档位。 */
  level?: ProceduralLevel;
  attributes: Record<string, BinaryAttribute>;
  index?: BinaryIndex;
  groups: GeometryData['groups'];
  bounds: GeometryData['bounds'];
}

/**
 * 多档实例类 artifact 的某档几何条目 id：`${artifactId}.${level}`（缺档不冒充）。
 * 分隔符取 `.`——encodeSnapshotId 保留字符集（[A-Za-z0-9-_.]）内、不产生转义，
 * 文件路径无 `%7C` 类转义（vite 静态服务实测拒绝 `%7C`，`%3A`/`%2F` 正常）；
 * 生成器 id 文法（冒号分段、seed 数字段）不含 `.`，理论撞名由 manifest 唯一
 * id 校验兜底（重复几何 ID 明确报错）。
 */
export const leveledGeometryId = (artifactId: string, level: ProceduralLevel): string =>
  `${artifactId}.${level}`;

export interface BatchMaterial {
  id: string;
  /** 材质角色（Task 4 类型化）：自裸 string 收敛为单源 MaterialRole。 */
  role: MaterialRole;
  assetId?: string;
  preset?: string;
  level?: ProceduralLevel;
}

export interface BatchEntry {
  id: string;
  geometryId: string;
  layerId: string;
  material: BatchMaterial;
  instances?: BinaryInstances;
}

/** 分块内一个实例源：实含档位→几何寻址表＋本块实例矩阵切片。 */
export interface ChunkSourceEntry {
  sourceId: string;
  assetId: string;
  preset: string;
  /** 只记录实际包含的档位（顺序＝档位质量序高→低）。 */
  levels: Array<{ level: ProceduralLevel; geometryId: string }>;
  instances: BinaryInstances;
}

/** 空间分块（与编辑器 buildChunkGrid 同一策略的产物，随快照携带）。 */
export interface ChunkEntry {
  /** `${owner.kind}:${owner.id}/${cellX}:${cellZ}`（全 manifest 唯一）。 */
  id: string;
  layerId: string;
  /** 世界空间包围球中心与半径（覆盖实例位置外扩源几何半径）。 */
  center: [number, number, number];
  radius: number;
  sources: ChunkSourceEntry[];
}

/** 查看器组块/切档/裁剪策略（builder 从编辑器常量写入；查看器按此驱动）。 */
export interface LodStrategy {
  chunkCellSize: number;
  levelEnterDistances: Partial<Record<ProceduralLevel, number>>;
  hysteresisFactor: number;
  /**
   * 块级距离裁剪半径（米）：builder 按场地尺寸联动写入（siteCullDistance，120×90 仍是 400）。
   * 查看器运行时另带一道随相机的保底（与这个半径取大，不进 manifest）。
   */
  cullDistance: number;
}

export interface ViewerManifest {
  format: 'park-viewer';
  version: 2;
  endian: 'little';
  name: string;
  site: { width: number; depth: number };
  environment: { preset: 'sunny-morning'; sunAzimuth: number; sunElevation: number };
  ground: { preset: GroundPreset; seed: number };
  camera: { position: [number, number, number]; target: [number, number, number] };
  layers: Array<{ id: string; name: string; visible: boolean }>;
  lodStrategy: LodStrategy;
  geometries: GeometryEntry[];
  batches: BatchEntry[];
  chunks: ChunkEntry[];
}

/** manifest 允许的数组类型白名单（loader 用它构造真实 TypedArray）。 */
export const ARRAY_TYPES: readonly ArrayType[] = ['Float32Array', 'Uint16Array', 'Uint32Array'];

const EXPECTED_BYTES: Record<ArrayType, number> = {
  Float32Array: Float32Array.BYTES_PER_ELEMENT,
  Uint16Array: Uint16Array.BYTES_PER_ELEMENT,
  Uint32Array: Uint32Array.BYTES_PER_ELEMENT,
};

/**
 * ID/属性名编码为路径安全片段：encodeURIComponent 之上补转义 `!'()*~`，
 * 结果字符集收敛到 [A-Za-z0-9-_.%]，杜绝 `..`、反斜杠与原始分隔符进入路径。
 */
export function encodeSnapshotId(id: string): string {
  return encodeURIComponent(id).replace(
    /['()!*~]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')}`,
  );
}

const PATH_SEGMENT = /[A-Za-z0-9\-_.%]+/;
const GEOMETRY_FILE_PATTERN = new RegExp(`^geometries/${PATH_SEGMENT.source}/${PATH_SEGMENT.source}\\.bin$`);
const INSTANCE_FILE_PATTERN = new RegExp(`^instances/${PATH_SEGMENT.source}\\.bin$`);
const CHUNK_INSTANCE_FILE_PATTERN = new RegExp(`^chunks/${PATH_SEGMENT.source}/${PATH_SEGMENT.source}\\.bin$`);

export const geometryAttributeFile = (geometryId: string, attribute: string) =>
  `geometries/${encodeSnapshotId(geometryId)}/${encodeSnapshotId(attribute)}.bin`;
export const geometryIndexFile = (geometryId: string) =>
  `geometries/${encodeSnapshotId(geometryId)}/index.bin`;
export const instanceFile = (batchId: string) => `instances/${encodeSnapshotId(batchId)}.bin`;
export const chunkInstanceFile = (chunkId: string, sourceId: string) =>
  `chunks/${encodeSnapshotId(chunkId)}/${encodeSnapshotId(sourceId)}.bin`;

/** 文件路径只允许三种稳定布局，并拒绝 `..`、反斜杠、绝对路径与协议。 */
export function assertSafeSnapshotPath(file: string): void {
  if (file.includes('\\')) {
    throw new Error(`非法的快照文件路径（含反斜杠）：${file}`);
  }
  if (file.includes('..')) {
    throw new Error(`非法的快照文件路径（含 ..）：${file}`);
  }
  if (file.startsWith('/')) {
    throw new Error(`非法的快照文件路径（绝对路径）：${file}`);
  }
  if (file.includes(':')) {
    throw new Error(`非法的快照文件路径（含协议或冒号）：${file}`);
  }
  if (
    !GEOMETRY_FILE_PATTERN.test(file) &&
    !INSTANCE_FILE_PATTERN.test(file) &&
    !CHUNK_INSTANCE_FILE_PATTERN.test(file)
  ) {
    throw new Error(`非法的快照文件路径（只允许 geometries/<id>/<attribute>.bin、instances/<id>.bin 或 chunks/<chunkId>/<sourceId>.bin）：${file}`);
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const requireRecord = (value: unknown, label: string): Record<string, unknown> => {
  if (!isRecord(value)) throw new Error(`${label} 必须是对象`);
  return value;
};

const requireString = (value: unknown, label: string): string => {
  if (typeof value !== 'string' || value.length === 0) throw new Error(`${label} 必须是非空字符串`);
  return value;
};

const requireFiniteNumber = (value: unknown, label: string): number => {
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error(`${label} 必须是有限数字`);
  return value;
};

const requireInt = (value: unknown, label: string, minimum: number): number => {
  const number = requireFiniteNumber(value, label);
  if (!Number.isInteger(number) || number < minimum) {
    throw new Error(`${label} 必须是不小于 ${minimum} 的整数`);
  }
  return number;
};

const requireVec3 = (value: unknown, label: string): [number, number, number] => {
  if (!Array.isArray(value) || value.length !== 3) throw new Error(`${label} 必须是长度 3 的数组`);
  return [
    requireFiniteNumber(value[0], `${label}[0]`),
    requireFiniteNumber(value[1], `${label}[1]`),
    requireFiniteNumber(value[2], `${label}[2]`),
  ];
};

const requireOptionalString = (value: unknown, label: string): string | undefined =>
  value === undefined ? undefined : requireString(value, label);

const requireLevel = (value: unknown, label: string): ProceduralLevel => {
  const level = requireString(value, label);
  if (!(PROCEDURAL_LEVEL_ORDER as readonly string[]).includes(level)) {
    throw new Error(`${label} 档位必须是 ${PROCEDURAL_LEVEL_ORDER.join('/')} 之一，实际 ${level}`);
  }
  return level as ProceduralLevel;
};

const requireOptionalLevel = (value: unknown, label: string): ProceduralLevel | undefined =>
  value === undefined ? undefined : requireLevel(value, label);

/** 材质角色（Task 4 类型化）：非空字符串且必须是单源 MATERIAL_ROLES 成员。 */
const requireRole = (value: unknown, label: string): MaterialRole => {
  const role = requireString(value, label);
  if (!MATERIAL_ROLE_NAMES.includes(role as MaterialRole)) {
    throw new Error(`${label} 必须是 ${MATERIAL_ROLE_NAMES.join('/')} 之一，实际 ${role}`);
  }
  return role as MaterialRole;
};

interface BinaryBase {
  file: string;
  arrayType: ArrayType;
  bytesPerElement: 2 | 4;
  count: number;
}

/** 校验 file/arrayType/bytesPerElement/count 公共字段（itemSize 仅 attribute 有；index/instances 各有专字段）。 */
function validateBinaryBase(raw: unknown, label: string, fileKind: 'geometry' | 'instance' | 'chunk'): BinaryBase {
  const value = requireRecord(raw, label);
  const file = requireString(value.file, `${label}.file`);
  assertSafeSnapshotPath(file);
  const expectedKind = fileKind === 'geometry'
    ? GEOMETRY_FILE_PATTERN
    : fileKind === 'instance'
      ? INSTANCE_FILE_PATTERN
      : CHUNK_INSTANCE_FILE_PATTERN;
  if (!expectedKind.test(file)) {
    throw new Error(`${label}.file 必须位于 ${fileKind === 'geometry' ? 'geometries/' : fileKind === 'instance' ? 'instances/' : 'chunks/'} 目录`);
  }
  const arrayType = requireString(value.arrayType, `${label}.arrayType`);
  if (!ARRAY_TYPES.includes(arrayType as ArrayType)) {
    throw new Error(`${label}.arrayType 必须是 ${ARRAY_TYPES.join('/')} 之一，实际 ${arrayType}`);
  }
  const bytesPerElement = requireInt(value.bytesPerElement, `${label}.bytesPerElement`, 1);
  if (bytesPerElement !== EXPECTED_BYTES[arrayType as ArrayType]) {
    throw new Error(`${label}.bytesPerElement 与 arrayType ${arrayType} 不一致`);
  }
  return {
    file,
    arrayType: arrayType as ArrayType,
    bytesPerElement: bytesPerElement as 2 | 4,
    count: requireInt(value.count, `${label}.count`, 1),
  };
}

function validateBinaryAttribute(raw: unknown, label: string): BinaryAttribute {
  const value = requireRecord(raw, label);
  return {
    ...validateBinaryBase(value, label, 'geometry'),
    itemSize: requireInt(value.itemSize, `${label}.itemSize`, 1),
  };
}

/** 实例矩阵描述符公共校验（batch 与 chunk source 同一 stride/类型纪律）。 */
function validateInstances(raw: unknown, label: string, ownerLabel: string, fileKind: 'instance' | 'chunk'): BinaryInstances {
  const instancesRecord = requireRecord(raw, label);
  const stride = requireInt(instancesRecord.stride, `${label}.stride`, 1);
  if (stride !== INSTANCE_STRIDE) {
    throw new Error(`${ownerLabel} 的实例矩阵 stride 必须是 ${INSTANCE_STRIDE}，实际 ${stride}`);
  }
  const validated = validateBinaryBase(instancesRecord, label, fileKind);
  if (validated.arrayType !== 'Float32Array' || validated.bytesPerElement !== 4) {
    throw new Error(`${ownerLabel} 的实例矩阵必须是 Float32Array/4`);
  }
  return {
    file: validated.file,
    arrayType: 'Float32Array',
    bytesPerElement: 4,
    count: validated.count,
    stride: INSTANCE_STRIDE,
  };
}

function validateLodStrategy(raw: unknown): LodStrategy {
  const value = requireRecord(raw, 'manifest.lodStrategy');
  const chunkCellSize = requireFiniteNumber(value.chunkCellSize, 'manifest.lodStrategy.chunkCellSize');
  if (chunkCellSize <= 0) throw new Error('manifest.lodStrategy.chunkCellSize 必须为正数');
  const hysteresisFactor = requireFiniteNumber(value.hysteresisFactor, 'manifest.lodStrategy.hysteresisFactor');
  if (hysteresisFactor < 1) throw new Error('manifest.lodStrategy.hysteresisFactor 必须 ≥ 1');
  const cullDistance = requireFiniteNumber(value.cullDistance, 'manifest.lodStrategy.cullDistance');
  if (cullDistance <= 0) throw new Error('manifest.lodStrategy.cullDistance 必须为正数');
  const distancesRecord = requireRecord(value.levelEnterDistances, 'manifest.lodStrategy.levelEnterDistances');
  const levelEnterDistances: Partial<Record<ProceduralLevel, number>> = {};
  for (const [level, enter] of Object.entries(distancesRecord)) {
    if (!(PROCEDURAL_LEVEL_ORDER as readonly string[]).includes(level)) {
      throw new Error(`manifest.lodStrategy.levelEnterDistances 档位必须是 ${PROCEDURAL_LEVEL_ORDER.join('/')} 之一，实际 ${level}`);
    }
    const distance = requireFiniteNumber(enter, `manifest.lodStrategy.levelEnterDistances.${level}`);
    if (distance <= 0) throw new Error(`manifest.lodStrategy.levelEnterDistances.${level} 必须为正数`);
    levelEnterDistances[level as ProceduralLevel] = distance;
  }
  if (Object.keys(levelEnterDistances).length === 0) {
    throw new Error('manifest.lodStrategy.levelEnterDistances 至少要有一个档位进入阈值');
  }
  return { chunkCellSize, levelEnterDistances, hysteresisFactor, cullDistance };
}

/** 校验并返回查看器 manifest；篡改 format/version/引用/stride 等均在此明确报错。 */
export function parseManifest(value: unknown): ViewerManifest {
  const root = requireRecord(value, 'manifest');
  const format = requireString(root.format, 'manifest.format');
  if (format !== 'park-viewer') throw new Error(`快照格式不是 park-viewer：${format}`);
  if (root.version !== SNAPSHOT_VERSION) {
    throw new Error(`不支持的快照格式版本：${String(root.version)}（本格式校验器支持 ${SNAPSHOT_VERSION}）`);
  }
  if (root.endian !== 'little') throw new Error(`不支持的快照字节序：${String(root.endian)}（仅支持 little）`);

  const site = requireRecord(root.site, 'manifest.site');
  const environment = requireRecord(root.environment, 'manifest.environment');
  if (environment.preset !== 'sunny-morning') {
    throw new Error(`不支持的环境预设：${String(environment.preset)}`);
  }
  const ground = requireRecord(root.ground, 'manifest.ground');
  if (!isGroundPreset(ground.preset)) {
    throw new Error(`不支持的地面预设：${String(ground.preset)}`);
  }
  const camera = requireRecord(root.camera, 'manifest.camera');

  if (!Array.isArray(root.layers) || root.layers.length === 0) {
    throw new Error('manifest.layers 必须是非空数组');
  }
  const layerIds = new Set<string>();
  const layers: ViewerManifest['layers'] = root.layers.map((raw, index) => {
    const layer = requireRecord(raw, `manifest.layers[${index}]`);
    const id = requireString(layer.id, `manifest.layers[${index}].id`);
    if (layerIds.has(id)) throw new Error(`manifest.layers 存在重复图层 ID：${id}`);
    layerIds.add(id);
    return {
      id,
      name: requireString(layer.name, `manifest.layers[${index}].name`),
      visible: layer.visible === true,
    };
  });

  const lodStrategy = validateLodStrategy(root.lodStrategy);

  if (!Array.isArray(root.geometries)) throw new Error('manifest.geometries 必须是数组');
  const geometryIds = new Set<string>();
  const geometryLevels = new Map<string, ProceduralLevel | undefined>();
  const geometries: GeometryEntry[] = root.geometries.map((raw, index) => {
    const label = `manifest.geometries[${index}]`;
    const geometry = requireRecord(raw, label);
    const id = requireString(geometry.id, `${label}.id`);
    if (geometryIds.has(id)) throw new Error(`manifest.geometries 存在重复几何 ID：${id}`);
    geometryIds.add(id);
    const attributesRecord = requireRecord(geometry.attributes, `${label}.attributes`);
    const attributeNames = Object.keys(attributesRecord);
    if (attributeNames.length === 0) throw new Error(`${label}.attributes 不能为空`);
    const attributes: GeometryEntry['attributes'] = {};
    for (const name of attributeNames) {
      attributes[name] = validateBinaryAttribute(attributesRecord[name], `${label}.attributes.${name}`);
    }
    let geometryIndex: BinaryIndex | undefined;
    if (geometry.index !== undefined) {
      const validated = validateBinaryBase(geometry.index, `${label}.index`, 'geometry');
      if (validated.arrayType !== 'Uint32Array' || validated.bytesPerElement !== 4) {
        throw new Error(`${label}.index 必须是 Uint32Array/4`);
      }
      geometryIndex = {
        file: validated.file,
        arrayType: 'Uint32Array',
        bytesPerElement: 4,
        count: validated.count,
      };
    }
    if (!Array.isArray(geometry.groups)) throw new Error(`${label}.groups 必须是数组`);
    const groups: GeometryData['groups'] = geometry.groups.map((rawGroup, groupIndex) => {
      const group = requireRecord(rawGroup, `${label}.groups[${groupIndex}]`);
      return {
        start: requireInt(group.start, `${label}.groups[${groupIndex}].start`, 0),
        count: requireInt(group.count, `${label}.groups[${groupIndex}].count`, 0),
        materialIndex: requireInt(group.materialIndex, `${label}.groups[${groupIndex}].materialIndex`, 0),
      };
    });
    const boundsRecord = requireRecord(geometry.bounds, `${label}.bounds`);
    const level = requireOptionalLevel(geometry.level, `${label}.level`);
    geometryLevels.set(id, level);
    return {
      id,
      role: requireRole(geometry.role, `${label}.role`),
      assetId: requireOptionalString(geometry.assetId, `${label}.assetId`),
      preset: requireOptionalString(geometry.preset, `${label}.preset`),
      level,
      attributes,
      index: geometryIndex,
      groups,
      bounds: {
        min: requireVec3(boundsRecord.min, `${label}.bounds.min`),
        max: requireVec3(boundsRecord.max, `${label}.bounds.max`),
      },
    };
  });

  if (!Array.isArray(root.batches)) throw new Error('manifest.batches 必须是数组');
  const batchIds = new Set<string>();
  const batches: BatchEntry[] = root.batches.map((raw, index) => {
    const label = `manifest.batches[${index}]`;
    const batch = requireRecord(raw, label);
    const id = requireString(batch.id, `${label}.id`);
    if (!/^(region|path-network|asset):[^/]+\/[^/]+$/.test(id)) {
      throw new Error(`${label}.id 必须形如 owner.kind:owner.id/artifact.id：${id}`);
    }
    if (batchIds.has(id)) throw new Error(`manifest.batches 存在重复 batch ID：${id}`);
    batchIds.add(id);
    const geometryId = requireString(batch.geometryId, `${label}.geometryId`);
    if (!geometryIds.has(geometryId)) {
      throw new Error(`批 ${id} 引用了 manifest 中不存在的几何：${geometryId}`);
    }
    const layerId = requireString(batch.layerId, `${label}.layerId`);
    if (!layerIds.has(layerId)) {
      throw new Error(`批 ${id} 引用了未声明的图层：${layerId}`);
    }
    const materialRecord = requireRecord(batch.material, `${label}.material`);
    const instances = batch.instances !== undefined
      ? validateInstances(batch.instances, `${label}.instances`, `批 ${id}`, 'instance')
      : undefined;
    return {
      id,
      geometryId,
      layerId,
      material: {
        id: requireString(materialRecord.id, `${label}.material.id`),
        role: requireRole(materialRecord.role, `${label}.material.role`),
        assetId: requireOptionalString(materialRecord.assetId, `${label}.material.assetId`),
        preset: requireOptionalString(materialRecord.preset, `${label}.material.preset`),
        level: requireOptionalLevel(materialRecord.level, `${label}.material.level`),
      },
      instances,
    };
  });

  if (!Array.isArray(root.chunks)) throw new Error('manifest.chunks 必须是数组');
  const chunkIds = new Set<string>();
  const chunks: ChunkEntry[] = root.chunks.map((raw, index) => {
    const label = `manifest.chunks[${index}]`;
    const chunk = requireRecord(raw, label);
    const id = requireString(chunk.id, `${label}.id`);
    if (!/^(region|path-network|asset):[^/]+\/[^/]+$/.test(id)) {
      throw new Error(`${label}.id 必须形如 owner.kind:owner.id/cell：${id}`);
    }
    if (chunkIds.has(id)) throw new Error(`manifest.chunks 存在重复 chunk ID：${id}`);
    chunkIds.add(id);
    const layerId = requireString(chunk.layerId, `${label}.layerId`);
    if (!layerIds.has(layerId)) {
      throw new Error(`块 ${id} 引用了未声明的图层：${layerId}`);
    }
    const radius = requireFiniteNumber(chunk.radius, `${label}.radius`);
    if (radius < 0) throw new Error(`${label}.radius 必须是非负数`);
    if (!Array.isArray(chunk.sources) || chunk.sources.length === 0) {
      throw new Error(`${label}.sources 必须是非空数组`);
    }
    const sourceIds = new Set<string>();
    const sources: ChunkSourceEntry[] = chunk.sources.map((rawSource, sourceIndex) => {
      const sourceLabel = `${label}.sources[${sourceIndex}]`;
      const source = requireRecord(rawSource, sourceLabel);
      const sourceId = requireString(source.sourceId, `${sourceLabel}.sourceId`);
      if (sourceIds.has(sourceId)) throw new Error(`块 ${id} 存在重复实例源：${sourceId}`);
      sourceIds.add(sourceId);
      if (!Array.isArray(source.levels) || source.levels.length === 0) {
        throw new Error(`${sourceLabel}.levels 必须是非空数组（只记录实际包含的档位）`);
      }
      const seenLevels = new Set<string>();
      const levels = source.levels.map((rawLevel, levelIndex) => {
        const levelLabel = `${sourceLabel}.levels[${levelIndex}]`;
        const entry = requireRecord(rawLevel, levelLabel);
        const level = requireLevel(entry.level, `${levelLabel}.level`);
        if (seenLevels.has(level)) throw new Error(`${sourceLabel}.levels 存在重复档位：${level}`);
        seenLevels.add(level);
        const geometryId = requireString(entry.geometryId, `${levelLabel}.geometryId`);
        if (!geometryIds.has(geometryId)) {
          throw new Error(`块 ${id} 实例源 ${sourceId} 引用了 manifest 中不存在的几何：${geometryId}`);
        }
        if (geometryLevels.get(geometryId) !== level) {
          throw new Error(`块 ${id} 实例源 ${sourceId} 的 ${level} 档几何 ${geometryId} 档位不一致（几何 level＝${String(geometryLevels.get(geometryId))}）`);
        }
        return { level, geometryId };
      });
      return {
        sourceId,
        assetId: requireString(source.assetId, `${sourceLabel}.assetId`),
        preset: requireString(source.preset, `${sourceLabel}.preset`),
        levels,
        instances: validateInstances(source.instances, `${sourceLabel}.instances`, `块 ${id} 实例源 ${sourceId}`, 'chunk'),
      };
    });
    return {
      id,
      layerId,
      center: requireVec3(chunk.center, `${label}.center`),
      radius,
      sources,
    };
  });

  return {
    format: 'park-viewer',
    version: SNAPSHOT_VERSION,
    endian: 'little',
    name: requireString(root.name, 'manifest.name'),
    site: {
      width: requireFiniteNumber(site.width, 'manifest.site.width'),
      depth: requireFiniteNumber(site.depth, 'manifest.site.depth'),
    },
    environment: {
      preset: 'sunny-morning',
      sunAzimuth: requireFiniteNumber(environment.sunAzimuth, 'manifest.environment.sunAzimuth'),
      sunElevation: requireFiniteNumber(environment.sunElevation, 'manifest.environment.sunElevation'),
    },
    ground: { preset: ground.preset, seed: requireFiniteNumber(ground.seed, 'manifest.ground.seed') },
    camera: {
      position: requireVec3(camera.position, 'manifest.camera.position'),
      target: requireVec3(camera.target, 'manifest.camera.target'),
    },
    layers,
    lodStrategy,
    geometries,
    batches,
    chunks,
  };
}

function constructArray(arrayType: ArrayType, bytes: Uint8Array, elements: number): TypedArrayData {
  // 复制到独立缓冲区：快照 bytes 可能来自共享或未对齐的视图。
  const copy = bytes.slice();
  switch (arrayType) {
    case 'Float32Array':
      return new Float32Array(copy.buffer, 0, elements);
    case 'Uint16Array':
      return new Uint16Array(copy.buffer, 0, elements);
    case 'Uint32Array':
      return new Uint32Array(copy.buffer, 0, elements);
  }
}

function readBinary(
  files: Readonly<Record<string, Uint8Array>>,
  descriptor: BinaryBase,
  elements: number,
  label: string,
): TypedArrayData {
  const bytes = files[descriptor.file];
  if (!bytes) throw new Error(`快照缺少二进制文件：${descriptor.file}`);
  const expected = elements * descriptor.bytesPerElement;
  if (bytes.byteLength !== expected) {
    throw new Error(
      `二进制长度与 manifest 声明不一致：${descriptor.file} 需要 ${expected} 字节，实际 ${bytes.byteLength} 字节（${label}）`,
    );
  }
  return constructArray(descriptor.arrayType, bytes, elements);
}

/** 按白名单构造 TypedArray，把 manifest 中的几何还原为纯 GeometryData（禁止 Scene.toJSON）。 */
export function readGeometry(
  manifest: ViewerManifest,
  id: string,
  files: Readonly<Record<string, Uint8Array>>,
): GeometryData {
  const entry = manifest.geometries.find((geometry) => geometry.id === id);
  if (!entry) throw new Error(`快照中不存在的几何：${id}`);
  const attributes: GeometryData['attributes'] = {};
  for (const [name, descriptor] of Object.entries(entry.attributes)) {
    const array = readBinary(files, descriptor, descriptor.count * descriptor.itemSize, name);
    attributes[name] = { array, itemSize: descriptor.itemSize };
  }
  const index = entry.index
    ? (readBinary(files, entry.index, entry.index.count, 'index') as Uint32Array)
    : undefined;
  return {
    attributes,
    index,
    groups: entry.groups.map((group) => ({ ...group })),
    bounds: { min: [...entry.bounds.min] as [number, number, number], max: [...entry.bounds.max] as [number, number, number] },
  };
}

/** 读取某个 batch 的实例矩阵（列主序 4×4，每实例 16 个 float）。 */
export function readInstances(
  manifest: ViewerManifest,
  batchId: string,
  files: Readonly<Record<string, Uint8Array>>,
): Float32Array {
  const batch = manifest.batches.find((entry) => entry.id === batchId);
  if (!batch) throw new Error(`快照中不存在的批：${batchId}`);
  if (!batch.instances) throw new Error(`批 ${batchId} 没有实例矩阵`);
  return readBinary(
    files,
    batch.instances,
    batch.instances.count * batch.instances.stride,
    'instances',
  ) as Float32Array;
}

/** 读取某个分块实例源的本块实例矩阵切片（列主序 4×4，每实例 16 个 float）。 */
export function readChunkInstances(
  manifest: ViewerManifest,
  chunkId: string,
  sourceId: string,
  files: Readonly<Record<string, Uint8Array>>,
): Float32Array {
  const chunk = manifest.chunks.find((entry) => entry.id === chunkId);
  if (!chunk) throw new Error(`快照中不存在的块：${chunkId}`);
  const source = chunk.sources.find((entry) => entry.sourceId === sourceId);
  if (!source) throw new Error(`块 ${chunkId} 中不存在的块实例源：${sourceId}`);
  return readBinary(
    files,
    source.instances,
    source.instances.count * source.instances.stride,
    'chunk-instances',
  ) as Float32Array;
}
