import * as THREE from 'three';
import { createArtifactMaterials, type ArtifactMaterials } from './assets/materialRegistry';
// 材质角色单源（Task 4）：ZIP 闭包携带的零依赖叶子（domain/generation.ts 的
// re-export 同一定义）——加载链路 role 校验与编辑器序列化侧编译期同源。
import { MATERIAL_ROLE_NAMES, type MaterialRole } from './domain/materialRole';
// 地面预设取值单源：同为 ZIP 闭包携带的零依赖叶子——加载链路 ground.preset 校验与编辑器
// 序列化侧（persistence/projectFile、snapshot/manifest）同源，不私写字面量。
import { isGroundPreset, type GroundPreset } from './domain/groundPreset';
import {
  ViewerChunkRuntime,
  type ViewerChunk,
  type ViewerChunkStrategy,
} from './snapshot/viewerChunks';

/**
 * 独立查看器快照加载器（计划 Task 12；Task 3 Step 7 升 v2）：
 * - manifest URL 为 `${import.meta.env.BASE_URL}snapshot/manifest.json`，
 *   二进制相对同一快照根路径加载；
 * - 按快照 schema 校验（format/version/endian、批与块引用、路径安全、
 *   二进制长度），快照缺失或版本不支持时抛出明确错误——不渲染残缺场景；
 *   版本门（N022 口径）：只支持本查看器版本，v1 与未知版本明确报错；
 * - v2 分块：散布产物按 manifest `chunks` 携带的分块实例表加载，几何按实含
 *   档位逐档还原，交 {@link ViewerChunkRuntime} 按 `lodStrategy`（与编辑器
 *   同一策略）距离切档（带滞后）与块级裁剪；
 * - 查看器只读取版本化快照，不运行任何生成器。
 */

export interface ViewerLayer {
  id: string;
  name: string;
  visible: boolean;
}

const LEVEL_NAMES = ['high', 'mid', 'low'] as const;
type LevelName = (typeof LEVEL_NAMES)[number];

interface BinaryBase {
  file: string;
  arrayType: string;
  bytesPerElement: number;
  count: number;
}

interface RawAttribute extends BinaryBase {
  itemSize: number;
}

interface RawGeometry {
  id: string;
  role: MaterialRole;
  assetId?: string;
  preset?: string;
  level?: string;
  attributes: Record<string, RawAttribute>;
  index?: { file: string; count: number };
  groups: Array<{ start: number; count: number; materialIndex: number }>;
  bounds: { min: [number, number, number]; max: [number, number, number] };
}

interface RawBatch {
  id: string;
  geometryId: string;
  layerId: string;
  material: { id: string; role: MaterialRole; assetId?: string; preset?: string; level?: string };
  instances?: BinaryBase & { stride: number };
}

interface RawChunkSource {
  sourceId: string;
  assetId: string;
  preset: string;
  levels: Array<{ level: string; geometryId: string }>;
  instances: BinaryBase & { stride: number };
}

interface RawChunk {
  id: string;
  layerId: string;
  center: [number, number, number];
  radius: number;
  sources: RawChunkSource[];
}

interface RawLodStrategy {
  chunkCellSize: number;
  levelEnterDistances: Record<string, number>;
  hysteresisFactor: number;
  cullDistance: number;
}

export interface RawManifest {
  format: string;
  version: number;
  endian: string;
  name: string;
  site: { width: number; depth: number };
  environment: { preset: 'sunny-morning'; sunAzimuth: number; sunElevation: number };
  ground: { preset: GroundPreset; seed: number };
  camera: { position: [number, number, number]; target: [number, number, number] };
  layers: ViewerLayer[];
  lodStrategy: RawLodStrategy;
  geometries: RawGeometry[];
  batches: RawBatch[];
  chunks: RawChunk[];
}

/** 加载完成的快照：manifest 纯数据 + 按图层组织的场景对象（含释放逻辑）。 */
export interface LoadedSnapshot {
  manifest: RawManifest;
  layerGroups: THREE.Group[];
  /** v2 分块 LOD 运行时（viewer 每帧 update(camera) 驱动切档与裁剪）。 */
  chunkRuntime: ViewerChunkRuntime;
  dispose(): void;
}

const SUPPORTED_VERSION = 2;
const INSTANCE_STRIDE = 16;
const ARRAY_CONSTRUCTORS = {
  Float32Array,
  Uint16Array,
  Uint32Array,
} as const;

type ArrayConstructorName = keyof typeof ARRAY_CONSTRUCTORS;

class SnapshotError extends Error {}

// 显式变量类型注解使 `fail(...)` 调用点获得 never 控制流分析（窄化 buffer 等）。
const fail: (message: string) => never = (message) => {
  throw new SnapshotError(message);
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const requireString = (value: unknown, label: string): string =>
  typeof value === 'string' && value.length > 0 ? value : fail(`${label} 必须是非空字符串`);

const requireFinite = (value: unknown, label: string): number =>
  typeof value === 'number' && Number.isFinite(value) ? value : fail(`${label} 必须是有限数字`);

const requirePositive = (value: unknown, label: string): number =>
  typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : fail(`${label} 必须为正数`);

const requirePositiveInt = (value: unknown, label: string): number =>
  Number.isInteger(value) && (value as number) > 0 ? (value as number) : fail(`${label} 必须是正整数`);

const requireNonNegativeInt = (value: unknown, label: string): number =>
  Number.isInteger(value) && (value as number) >= 0 ? (value as number) : fail(`${label} 必须是非负整数`);

const requireLevel = (value: unknown, label: string): LevelName => {
  const level = requireString(value, label);
  return (LEVEL_NAMES as readonly string[]).includes(level)
    ? level as LevelName
    : fail(`${label} 档位必须是 ${LEVEL_NAMES.join('/')} 之一，实际 ${level}`);
};

/** 材质角色（Task 4 类型化）：必须是单源 MATERIAL_ROLES 成员（与编辑器序列化侧同源）。 */
const requireRole = (value: unknown, label: string): MaterialRole => {
  const role = requireString(value, label);
  return (MATERIAL_ROLE_NAMES as readonly string[]).includes(role)
    ? role as MaterialRole
    : fail(`${label} 必须是 ${MATERIAL_ROLE_NAMES.join('/')} 之一，实际 ${role}`);
};

/** manifest 内文件路径只接受快照根的相对子路径（拒绝 `..`、反斜杠、绝对路径与协议）。 */
function assertSafeFile(file: string, label: string): void {
  if (file.includes('\\')) fail(`${label} 含反斜杠：${file}`);
  if (file.includes('..')) fail(`${label} 含 ..：${file}`);
  if (file.startsWith('/')) fail(`${label} 是绝对路径：${file}`);
  if (file.includes('://') || file.includes(':')) fail(`${label} 含协议或冒号：${file}`);
}

function parseManifest(value: unknown): RawManifest {
  if (!isRecord(value)) fail('manifest 必须是 JSON 对象');
  if (value.format !== 'park-viewer') fail(`快照格式不是 park-viewer：${String(value.format)}`);
  if (value.version !== SUPPORTED_VERSION) {
    fail(`不支持的快照格式版本：${String(value.version)}（本查看器支持 ${SUPPORTED_VERSION}；v1 快照请用导出它时的查看器打开）`);
  }
  if (value.endian !== 'little') fail(`不支持的快照字节序：${String(value.endian)}`);
  const site = isRecord(value.site) ? value.site : fail('manifest.site 必须是对象');
  const environment = isRecord(value.environment) ? value.environment : fail('manifest.environment 必须是对象');
  if (environment.preset !== 'sunny-morning') fail(`不支持的环境预设：${String(environment.preset)}`);
  const ground = isRecord(value.ground) ? value.ground : fail('manifest.ground 必须是对象');
  if (!isGroundPreset(ground.preset)) fail(`不支持的地面预设：${String(ground.preset)}`);
  const camera = isRecord(value.camera) ? value.camera : fail('manifest.camera 必须是对象');
  const vec3 = (input: unknown, label: string): [number, number, number] => {
    if (!Array.isArray(input) || input.length !== 3) fail(`${label} 必须是长度 3 的数组`);
    return [requireFinite(input[0], `${label}[0]`), requireFinite(input[1], `${label}[1]`),
      requireFinite(input[2], `${label}[2]`)];
  };
  if (!Array.isArray(value.layers) || value.layers.length === 0) fail('manifest.layers 必须是非空数组');
  const layerIds = new Set<string>();
  const layers: ViewerLayer[] = value.layers.map((raw, index) => {
    if (!isRecord(raw)) fail(`manifest.layers[${index}] 必须是对象`);
    const id = requireString(raw.id, `manifest.layers[${index}].id`);
    if (layerIds.has(id)) fail(`manifest.layers 存在重复图层 ID：${id}`);
    layerIds.add(id);
    return { id, name: requireString(raw.name, `manifest.layers[${index}].name`), visible: raw.visible === true };
  });
  // lodStrategy：查看器按 manifest 声明的策略组块切档（builder 写自编辑器常量）。
  const strategy = isRecord(value.lodStrategy) ? value.lodStrategy : fail('manifest.lodStrategy 必须是对象');
  const chunkCellSize = requirePositive(strategy.chunkCellSize, 'manifest.lodStrategy.chunkCellSize');
  const hysteresisFactor = requireFinite(strategy.hysteresisFactor, 'manifest.lodStrategy.hysteresisFactor');
  if (hysteresisFactor < 1) fail('manifest.lodStrategy.hysteresisFactor 必须 ≥ 1');
  const cullDistance = requirePositive(strategy.cullDistance, 'manifest.lodStrategy.cullDistance');
  const distancesRaw = isRecord(strategy.levelEnterDistances)
    ? strategy.levelEnterDistances
    : fail('manifest.lodStrategy.levelEnterDistances 必须是对象');
  const levelEnterDistances: Record<string, number> = {};
  for (const [level, enter] of Object.entries(distancesRaw)) {
    if (!(LEVEL_NAMES as readonly string[]).includes(level)) {
      fail(`manifest.lodStrategy.levelEnterDistances 档位必须是 ${LEVEL_NAMES.join('/')} 之一，实际 ${level}`);
    }
    levelEnterDistances[level] = requirePositive(enter, `manifest.lodStrategy.levelEnterDistances.${level}`);
  }
  if (Object.keys(levelEnterDistances).length === 0) {
    fail('manifest.lodStrategy.levelEnterDistances 至少要有一个档位进入阈值');
  }
  if (!Array.isArray(value.geometries)) fail('manifest.geometries 必须是数组');
  const geometryIds = new Set<string>();
  const geometryLevels = new Map<string, string | undefined>();
  const geometries: RawGeometry[] = value.geometries.map((raw, index) => {
    const label = `manifest.geometries[${index}]`;
    if (!isRecord(raw)) fail(`${label} 必须是对象`);
    const id = requireString(raw.id, `${label}.id`);
    if (geometryIds.has(id)) fail(`manifest.geometries 存在重复几何 ID：${id}`);
    geometryIds.add(id);
    const attributes = isRecord(raw.attributes) ? raw.attributes : fail(`${label}.attributes 必须是对象`);
    const parsedAttributes: Record<string, RawAttribute> = {};
    for (const [name, descriptor] of Object.entries(attributes)) {
      if (!isRecord(descriptor)) fail(`${label}.attributes.${name} 必须是对象`);
      const file = requireString(descriptor.file, `${label}.attributes.${name}.file`);
      assertSafeFile(file, `${label}.attributes.${name}.file`);
      const arrayType = requireString(descriptor.arrayType, `${label}.attributes.${name}.arrayType`);
      if (!(arrayType in ARRAY_CONSTRUCTORS)) {
        fail(`${label}.attributes.${name}.arrayType 不在白名单：${arrayType}`);
      }
      parsedAttributes[name] = {
        file,
        arrayType,
        bytesPerElement: requirePositiveInt(descriptor.bytesPerElement, `${label}.attributes.${name}.bytesPerElement`),
        count: requirePositiveInt(descriptor.count, `${label}.attributes.${name}.count`),
        itemSize: requirePositiveInt(descriptor.itemSize, `${label}.attributes.${name}.itemSize`),
      };
    }
    // 变量名避开 map 回调参数 `index`。
    let indexEntry: RawGeometry['index'];
    if (raw.index !== undefined) {
      if (!isRecord(raw.index)) fail(`${label}.index 必须是对象`);
      const file = requireString(raw.index.file, `${label}.index.file`);
      assertSafeFile(file, `${label}.index.file`);
      indexEntry = { file, count: requirePositiveInt(raw.index.count, `${label}.index.count`) };
    }
    if (!Array.isArray(raw.groups)) fail(`${label}.groups 必须是数组`);
    const bounds = isRecord(raw.bounds) ? raw.bounds : fail(`${label}.bounds 必须是对象`);
    const level = raw.level === undefined ? undefined : requireLevel(raw.level, `${label}.level`);
    geometryLevels.set(id, level);
    return {
      id,
      role: requireRole(raw.role, `${label}.role`),
      assetId: typeof raw.assetId === 'string' ? raw.assetId : undefined,
      preset: typeof raw.preset === 'string' ? raw.preset : undefined,
      level,
      attributes: parsedAttributes,
      index: indexEntry,
      groups: raw.groups.map((group) => {
        if (!isRecord(group)) fail(`${label}.groups[] 必须是对象`);
        return {
          start: requireNonNegativeInt(group.start, `${label}.groups[].start`),
          count: requireNonNegativeInt(group.count, `${label}.groups[].count`),
          materialIndex: requireNonNegativeInt(group.materialIndex, `${label}.groups[].materialIndex`),
        };
      }),
      bounds: {
        min: vec3(bounds.min, `${label}.bounds.min`),
        max: vec3(bounds.max, `${label}.bounds.max`),
      },
    };
  });
  if (!Array.isArray(value.batches)) fail('manifest.batches 必须是数组');
  const batchIds = new Set<string>();
  const ownerLikeId = (id: string, label: string) => {
    if (!/^(region|path-network|asset):[^/]+\/[^/]+$/.test(id)) {
      fail(`${label} 必须形如 owner.kind:owner.id/后缀：${id}`);
    }
  };
  const parseInstances = (raw: unknown, label: string, ownerLabel: string): BinaryBase & { stride: number } => {
    if (!isRecord(raw)) fail(`${label} 必须是对象`);
    const file = requireString(raw.file, `${label}.file`);
    assertSafeFile(file, `${label}.file`);
    const stride = requirePositiveInt(raw.stride, `${label}.stride`);
    if (stride !== INSTANCE_STRIDE) fail(`${ownerLabel} 的实例矩阵 stride 必须是 ${INSTANCE_STRIDE}，实际 ${stride}`);
    const arrayType = requireString(raw.arrayType, `${label}.arrayType`);
    if (arrayType !== 'Float32Array') fail(`${ownerLabel} 的实例矩阵必须是 Float32Array，实际 ${arrayType}`);
    return {
      file,
      arrayType,
      bytesPerElement: requirePositiveInt(raw.bytesPerElement, `${label}.bytesPerElement`),
      count: requirePositiveInt(raw.count, `${label}.count`),
      stride,
    };
  };
  const batches: RawBatch[] = value.batches.map((raw, index) => {
    const label = `manifest.batches[${index}]`;
    if (!isRecord(raw)) fail(`${label} 必须是对象`);
    const id = requireString(raw.id, `${label}.id`);
    ownerLikeId(id, `${label}.id`);
    if (batchIds.has(id)) fail(`manifest.batches 存在重复 batch ID：${id}`);
    batchIds.add(id);
    const geometryId = requireString(raw.geometryId, `${label}.geometryId`);
    if (!geometryIds.has(geometryId)) fail(`批 ${id} 引用了 manifest 中不存在的几何：${geometryId}`);
    const layerId = requireString(raw.layerId, `${label}.layerId`);
    if (!layerIds.has(layerId)) fail(`批 ${id} 引用了未声明的图层：${layerId}`);
    const material = isRecord(raw.material) ? raw.material : fail(`${label}.material 必须是对象`);
    return {
      id,
      geometryId,
      layerId,
      material: {
        id: requireString(material.id, `${label}.material.id`),
        role: requireRole(material.role, `${label}.material.role`),
        assetId: typeof material.assetId === 'string' ? material.assetId : undefined,
        preset: typeof material.preset === 'string' ? material.preset : undefined,
        level: material.level === undefined ? undefined : requireLevel(material.level, `${label}.material.level`),
      },
      instances: raw.instances === undefined ? undefined : parseInstances(raw.instances, `${label}.instances`, `批 ${id}`),
    };
  });
  if (!Array.isArray(value.chunks)) fail('manifest.chunks 必须是数组');
  const chunkIds = new Set<string>();
  const chunks: RawChunk[] = value.chunks.map((raw, index) => {
    const label = `manifest.chunks[${index}]`;
    if (!isRecord(raw)) fail(`${label} 必须是对象`);
    const id = requireString(raw.id, `${label}.id`);
    ownerLikeId(id, `${label}.id`);
    if (chunkIds.has(id)) fail(`manifest.chunks 存在重复 chunk ID：${id}`);
    chunkIds.add(id);
    const layerId = requireString(raw.layerId, `${label}.layerId`);
    if (!layerIds.has(layerId)) fail(`块 ${id} 引用了未声明的图层：${layerId}`);
    const radius = requireFinite(raw.radius, `${label}.radius`);
    if (radius < 0) fail(`${label}.radius 必须是非负数`);
    if (!Array.isArray(raw.sources) || raw.sources.length === 0) fail(`${label}.sources 必须是非空数组`);
    const sourceIds = new Set<string>();
    const sources: RawChunkSource[] = raw.sources.map((rawSource, sourceIndex) => {
      const sourceLabel = `${label}.sources[${sourceIndex}]`;
      if (!isRecord(rawSource)) fail(`${sourceLabel} 必须是对象`);
      const sourceId = requireString(rawSource.sourceId, `${sourceLabel}.sourceId`);
      if (sourceIds.has(sourceId)) fail(`块 ${id} 存在重复实例源：${sourceId}`);
      sourceIds.add(sourceId);
      if (!Array.isArray(rawSource.levels) || rawSource.levels.length === 0) {
        fail(`${sourceLabel}.levels 必须是非空数组（只记录实际包含的档位）`);
      }
      const seenLevels = new Set<string>();
      const levels = rawSource.levels.map((rawLevel, levelIndex) => {
        const levelLabel = `${sourceLabel}.levels[${levelIndex}]`;
        if (!isRecord(rawLevel)) fail(`${levelLabel} 必须是对象`);
        const level = requireLevel(rawLevel.level, `${levelLabel}.level`);
        if (seenLevels.has(level)) fail(`${sourceLabel}.levels 存在重复档位：${level}`);
        seenLevels.add(level);
        const geometryId = requireString(rawLevel.geometryId, `${levelLabel}.geometryId`);
        if (!geometryIds.has(geometryId)) {
          fail(`块 ${id} 实例源 ${sourceId} 引用了 manifest 中不存在的几何：${geometryId}`);
        }
        if (geometryLevels.get(geometryId) !== level) {
          fail(`块 ${id} 实例源 ${sourceId} 的 ${level} 档几何 ${geometryId} 档位不一致`);
        }
        return { level, geometryId };
      });
      return {
        sourceId,
        assetId: requireString(rawSource.assetId, `${sourceLabel}.assetId`),
        preset: requireString(rawSource.preset, `${sourceLabel}.preset`),
        levels,
        instances: parseInstances(rawSource.instances, `${sourceLabel}.instances`, `块 ${id} 实例源 ${sourceId}`),
      };
    });
    return {
      id,
      layerId,
      center: vec3(raw.center, `${label}.center`),
      radius,
      sources,
    };
  });
  return {
    format: 'park-viewer',
    version: SUPPORTED_VERSION,
    endian: 'little',
    name: requireString(value.name, 'manifest.name'),
    site: {
      width: requireFinite(site.width, 'manifest.site.width'),
      depth: requireFinite(site.depth, 'manifest.site.depth'),
    },
    environment: {
      preset: 'sunny-morning',
      sunAzimuth: requireFinite(environment.sunAzimuth, 'manifest.environment.sunAzimuth'),
      sunElevation: requireFinite(environment.sunElevation, 'manifest.environment.sunElevation'),
    },
    ground: {
      preset: ground.preset,
      seed: requireFinite(ground.seed, 'manifest.ground.seed'),
    },
    camera: {
      position: vec3(camera.position, 'manifest.camera.position'),
      target: vec3(camera.target, 'manifest.camera.target'),
    },
    layers,
    lodStrategy: { chunkCellSize, levelEnterDistances, hysteresisFactor, cullDistance },
    geometries,
    batches,
    chunks,
  };
}

async function fetchBinary(baseUrl: string, file: string, label: string): Promise<ArrayBuffer> {
  const response = await fetch(`${baseUrl}${file}`);
  if (!response.ok) fail(`快照二进制加载失败（HTTP ${response.status}）：${file}（${label}）`);
  return response.arrayBuffer();
}

function typedArray(descriptor: BinaryBase, buffer: ArrayBuffer, elements: number, label: string) {
  const bytes = new Uint8Array(buffer);
  const expected = elements * descriptor.bytesPerElement;
  if (bytes.byteLength !== expected) {
    fail(`二进制长度与 manifest 声明不一致：${descriptor.file} 需要 ${expected} 字节，实际 ${bytes.byteLength} 字节（${label}）`);
  }
  const constructor = ARRAY_CONSTRUCTORS[descriptor.arrayType as ArrayConstructorName];
  if (!constructor) fail(`${label}.arrayType 不在白名单：${descriptor.arrayType}`);
  if (constructor.BYTES_PER_ELEMENT !== descriptor.bytesPerElement) {
    fail(`${label}.bytesPerElement 与 ${descriptor.arrayType} 不一致`);
  }
  const copy = bytes.slice();
  return new constructor(copy.buffer, 0, elements);
}

interface BatchObject {
  object: THREE.Mesh | THREE.InstancedMesh;
  bundle: ArtifactMaterials;
}

/** 校验并构建全部场景对象；任一批/块失败即整体抛错，不产生残缺场景。 */
function buildObjects(manifest: RawManifest, binaries: Map<string, ArrayBuffer>): {
  layerGroups: THREE.Group[];
  chunkRuntime: ViewerChunkRuntime;
  dispose(): void;
} {
  const groupByLayer = new Map<string, THREE.Group>();
  const objects: BatchObject[] = [];
  const geometryById = new Map(manifest.geometries.map((geometry) => [geometry.id, geometry]));

  const layerGroupOf = (layerId: string): THREE.Group => {
    let group = groupByLayer.get(layerId);
    if (!group) {
      group = new THREE.Group();
      group.name = layerId;
      group.userData.layerId = layerId;
      groupByLayer.set(layerId, group);
    }
    return group;
  };

  const buildGeometry = (entry: RawGeometry): THREE.BufferGeometry => {
    const geometry = new THREE.BufferGeometry();
    for (const [name, descriptor] of Object.entries(entry.attributes)) {
      const buffer = binaries.get(descriptor.file);
      if (!buffer) fail(`快照缺少二进制文件：${descriptor.file}`);
      const array = typedArray(descriptor, buffer, descriptor.count * descriptor.itemSize, `属性 ${name}`);
      geometry.setAttribute(name, new THREE.BufferAttribute(array, descriptor.itemSize));
    }
    if (entry.index) {
      const buffer = binaries.get(entry.index.file);
      if (!buffer) fail(`快照缺少二进制文件：${entry.index.file}`);
      const array = typedArray(
        { file: entry.index.file, arrayType: 'Uint32Array', bytesPerElement: 4, count: entry.index.count },
        buffer,
        entry.index.count,
        'index',
      ) as Uint32Array;
      geometry.setIndex(new THREE.BufferAttribute(array, 1));
    }
    for (const group of entry.groups) geometry.addGroup(group.start, group.count, group.materialIndex);
    geometry.boundingBox = new THREE.Box3(
      new THREE.Vector3(...entry.bounds.min),
      new THREE.Vector3(...entry.bounds.max),
    );
    return geometry;
  };

  for (const batch of manifest.batches) {
    const entry = geometryById.get(batch.geometryId)!;
    const geometry = buildGeometry(entry);
    const bundle = createArtifactMaterials({
      id: batch.material.id,
      role: batch.material.role,
      assetId: batch.material.assetId as never,
      preset: batch.material.preset,
      level: batch.material.level as 'high' | 'mid' | 'low',
    });
    let object: THREE.Mesh | THREE.InstancedMesh;
    if (batch.instances) {
      const buffer = binaries.get(batch.instances.file);
      if (!buffer) fail(`快照缺少二进制文件：${batch.instances.file}`);
      if (batch.instances.arrayType !== 'Float32Array') {
        fail(`批 ${batch.id} 的实例矩阵必须是 Float32Array，实际 ${batch.instances.arrayType}`);
      }
      const matrices = typedArray(
        batch.instances,
        buffer,
        batch.instances.count * batch.instances.stride,
        `批 ${batch.id} 实例矩阵`,
      ) as Float32Array;
      const mesh = new THREE.InstancedMesh(geometry, bundle.materials, Math.max(batch.instances.count, 1));
      mesh.instanceMatrix = new THREE.InstancedBufferAttribute(matrices, INSTANCE_STRIDE);
      mesh.count = batch.instances.count;
      mesh.castShadow = true;
      if (bundle.depthMaterial) mesh.customDepthMaterial = bundle.depthMaterial;
      mesh.frustumCulled = false;
      object = mesh;
    } else {
      const mesh = new THREE.Mesh(geometry, bundle.materials);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      object = mesh;
    }
    layerGroupOf(batch.layerId).add(object);
    objects.push({ object, bundle });
  }

  // v2 分块：散布产物按 manifest 分块加载，运行时按 lodStrategy（同一策略）
  // 距离切档（带滞后）与块级 frustum＋距离裁剪。几何按 manifest 条目只建一份、
  // 跨块跨档共享；材质由运行时按 (assetId,preset,level) 共享（N025）。
  const chunkRuntime = new ViewerChunkRuntime({
    levelEnterDistances: manifest.lodStrategy.levelEnterDistances as ViewerChunkStrategy['levelEnterDistances'],
    hysteresisFactor: manifest.lodStrategy.hysteresisFactor,
    cullDistance: manifest.lodStrategy.cullDistance,
  });
  const chunkGeometryCache = new Map<string, THREE.BufferGeometry>();
  const chunkGeometryOf = (geometryId: string): THREE.BufferGeometry => {
    let geometry = chunkGeometryCache.get(geometryId);
    if (!geometry) {
      const entry = geometryById.get(geometryId);
      if (!entry) fail(`块引用了 manifest 中不存在的几何：${geometryId}`);
      geometry = buildGeometry(entry);
      chunkGeometryCache.set(geometryId, geometry);
    }
    return geometry;
  };
  for (const rawChunk of manifest.chunks) {
    const chunk: ViewerChunk = {
      id: rawChunk.id,
      center: rawChunk.center,
      radius: rawChunk.radius,
      sources: rawChunk.sources.map((source) => {
        const geometries: Partial<Record<LevelName, THREE.BufferGeometry>> = {};
        for (const { level, geometryId } of source.levels) {
          // parseManifest 已校验 level ∈ high/mid/low（块源档位白名单）。
          geometries[level as LevelName] = chunkGeometryOf(geometryId);
        }
        const buffer = binaries.get(source.instances.file);
        if (!buffer) fail(`快照缺少二进制文件：${source.instances.file}`);
        if (source.instances.arrayType !== 'Float32Array') {
          fail(`块 ${rawChunk.id} 实例源 ${source.sourceId} 的实例矩阵必须是 Float32Array，实际 ${source.instances.arrayType}`);
        }
        const matrices = typedArray(
          source.instances,
          buffer,
          source.instances.count * source.instances.stride,
          `块 ${rawChunk.id} 实例源 ${source.sourceId} 实例矩阵`,
        ) as Float32Array;
        return {
          sourceId: source.sourceId,
          assetId: source.assetId,
          preset: source.preset,
          geometries,
          matrices,
        };
      }),
    };
    chunkRuntime.add(chunk, layerGroupOf(rawChunk.layerId));
  }

  const layerGroups = manifest.layers.map((layer) => {
    const group = groupByLayer.get(layer.id) ?? new THREE.Group();
    group.name = layer.id;
    group.userData.layerId = layer.id;
    group.visible = layer.visible;
    return group;
  });

  return {
    layerGroups,
    chunkRuntime,
    dispose: () => {
      for (const { object, bundle } of objects) {
        if ((object as THREE.InstancedMesh).isInstancedMesh) (object as THREE.InstancedMesh).dispose();
        object.geometry.dispose();
        bundle.dispose();
      }
      chunkRuntime.dispose();
    },
  };
}

/** 加载并校验快照；失败抛 SnapshotError（message 已可直接展示给用户）。 */
export async function loadSnapshot(rootUrl: string): Promise<LoadedSnapshot> {
  const baseUrl = rootUrl.endsWith('/') ? rootUrl : `${rootUrl}/`;
  const manifestUrl = `${baseUrl}manifest.json`;
  const manifestResponse = await fetch(manifestUrl);
  if (manifestResponse.status === 404) {
    fail(`快照缺失：${manifestUrl} 不存在（HTTP 404）——请先在编辑器中导出查看器 ZIP`);
  }
  if (!manifestResponse.ok) fail(`快照加载失败：${manifestUrl}（HTTP ${manifestResponse.status}）`);
  const manifest = parseManifest(await manifestResponse.json());

  const binaries = new Map<string, ArrayBuffer>();
  const pending: Array<Promise<void>> = [];
  const request = (file: string, label: string) => {
    if (binaries.has(file)) return;
    binaries.set(file, new ArrayBuffer(0));
    pending.push(fetchBinary(baseUrl, file, label).then((buffer) => {
      binaries.set(file, buffer);
    }));
  };
  for (const geometry of manifest.geometries) {
    for (const [name, descriptor] of Object.entries(geometry.attributes)) {
      request(descriptor.file, `几何 ${geometry.id} 属性 ${name}`);
    }
    if (geometry.index) request(geometry.index.file, `几何 ${geometry.id} 索引`);
  }
  for (const batch of manifest.batches) {
    if (batch.instances) request(batch.instances.file, `批 ${batch.id} 实例矩阵`);
  }
  for (const chunk of manifest.chunks) {
    for (const source of chunk.sources) {
      request(source.instances.file, `块 ${chunk.id} 实例源 ${source.sourceId} 实例矩阵`);
    }
  }
  await Promise.all(pending);

  const { layerGroups, chunkRuntime, dispose } = buildObjects(manifest, binaries);
  return { manifest, layerGroups, chunkRuntime, dispose };
}
