import type { GeometryData, TypedArrayData } from '../domain/generation';

/**
 * 查看器快照格式（计划 Task 11）：manifest 描述查看器渲染所需的全部纯数据，
 * 几何与实例矩阵以二进制 .bin 文件存储；不含底图、编辑器状态或资产库版本。
 */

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
  role: string;
  assetId?: string;
  preset?: string;
  level?: string;
  attributes: Record<string, BinaryAttribute>;
  index?: BinaryIndex;
  groups: GeometryData['groups'];
  bounds: GeometryData['bounds'];
}

export interface BatchMaterial {
  id: string;
  role: string;
  assetId?: string;
  preset?: string;
  level?: string;
}

export interface BatchEntry {
  id: string;
  geometryId: string;
  layerId: string;
  material: BatchMaterial;
  instances?: BinaryInstances;
}

export interface ViewerManifest {
  format: 'park-viewer';
  version: 1;
  endian: 'little';
  name: string;
  site: { width: number; depth: number };
  environment: { preset: 'sunny-morning'; sunAzimuth: number; sunElevation: number };
  ground: { preset: 'maintained-lawn'; seed: number };
  camera: { position: [number, number, number]; target: [number, number, number] };
  layers: Array<{ id: string; name: string; visible: boolean }>;
  geometries: GeometryEntry[];
  batches: BatchEntry[];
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

export const geometryAttributeFile = (geometryId: string, attribute: string) =>
  `geometries/${encodeSnapshotId(geometryId)}/${encodeSnapshotId(attribute)}.bin`;
export const geometryIndexFile = (geometryId: string) =>
  `geometries/${encodeSnapshotId(geometryId)}/index.bin`;
export const instanceFile = (batchId: string) => `instances/${encodeSnapshotId(batchId)}.bin`;

/** 文件路径只允许两种稳定布局，并拒绝 `..`、反斜杠、绝对路径与协议。 */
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
  if (!GEOMETRY_FILE_PATTERN.test(file) && !INSTANCE_FILE_PATTERN.test(file)) {
    throw new Error(`非法的快照文件路径（只允许 geometries/<id>/<attribute>.bin 或 instances/<id>.bin）：${file}`);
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

interface BinaryBase {
  file: string;
  arrayType: ArrayType;
  bytesPerElement: 2 | 4;
  count: number;
}

/** 校验 file/arrayType/bytesPerElement/count 公共字段（itemSize 仅 attribute 有；index/instances 各有专字段）。 */
function validateBinaryBase(raw: unknown, label: string, fileKind: 'geometry' | 'instance'): BinaryBase {
  const value = requireRecord(raw, label);
  const file = requireString(value.file, `${label}.file`);
  assertSafeSnapshotPath(file);
  const matchesKind = fileKind === 'geometry' ? GEOMETRY_FILE_PATTERN.test(file) : INSTANCE_FILE_PATTERN.test(file);
  if (!matchesKind) {
    throw new Error(`${label}.file 必须位于 ${fileKind === 'geometry' ? 'geometries/' : 'instances/'} 目录`);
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

/** 校验并返回查看器 manifest；篡改 format/version/引用/stride 等均在此明确报错。 */
export function parseManifest(value: unknown): ViewerManifest {
  const root = requireRecord(value, 'manifest');
  const format = requireString(root.format, 'manifest.format');
  if (format !== 'park-viewer') throw new Error(`快照格式不是 park-viewer：${format}`);
  if (root.version !== 1) throw new Error(`不支持的快照格式版本：${String(root.version)}`);
  if (root.endian !== 'little') throw new Error(`不支持的快照字节序：${String(root.endian)}（仅支持 little）`);

  const site = requireRecord(root.site, 'manifest.site');
  const environment = requireRecord(root.environment, 'manifest.environment');
  if (environment.preset !== 'sunny-morning') {
    throw new Error(`不支持的环境预设：${String(environment.preset)}`);
  }
  const ground = requireRecord(root.ground, 'manifest.ground');
  if (ground.preset !== 'maintained-lawn') {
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

  if (!Array.isArray(root.geometries)) throw new Error('manifest.geometries 必须是数组');
  const geometryIds = new Set<string>();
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
    return {
      id,
      role: requireString(geometry.role, `${label}.role`),
      assetId: requireOptionalString(geometry.assetId, `${label}.assetId`),
      preset: requireOptionalString(geometry.preset, `${label}.preset`),
      level: requireOptionalString(geometry.level, `${label}.level`),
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
    let instances: BinaryInstances | undefined;
    if (batch.instances !== undefined) {
      const instancesRecord = requireRecord(batch.instances, `${label}.instances`);
      const stride = requireInt(instancesRecord.stride, `${label}.instances.stride`, 1);
      if (stride !== INSTANCE_STRIDE) {
        throw new Error(`批 ${id} 的实例矩阵 stride 必须是 ${INSTANCE_STRIDE}，实际 ${stride}`);
      }
      const validated = validateBinaryBase(instancesRecord, `${label}.instances`, 'instance');
      if (validated.arrayType !== 'Float32Array' || validated.bytesPerElement !== 4) {
        throw new Error(`批 ${id} 的实例矩阵必须是 Float32Array/4`);
      }
      instances = {
        file: validated.file,
        arrayType: 'Float32Array',
        bytesPerElement: 4,
        count: validated.count,
        stride: INSTANCE_STRIDE,
      };
    }
    return {
      id,
      geometryId,
      layerId,
      material: {
        id: requireString(materialRecord.id, `${label}.material.id`),
        role: requireString(materialRecord.role, `${label}.material.role`),
        assetId: requireOptionalString(materialRecord.assetId, `${label}.material.assetId`),
        preset: requireOptionalString(materialRecord.preset, `${label}.material.preset`),
        level: requireOptionalString(materialRecord.level, `${label}.material.level`),
      },
      instances,
    };
  });

  return {
    format: 'park-viewer',
    version: 1,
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
    ground: { preset: 'maintained-lawn', seed: requireFiniteNumber(ground.seed, 'manifest.ground.seed') },
    camera: {
      position: requireVec3(camera.position, 'manifest.camera.position'),
      target: requireVec3(camera.target, 'manifest.camera.target'),
    },
    layers,
    geometries,
    batches,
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
