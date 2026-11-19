import type { GeneratedArtifact, GenerateSuccess, OwnerRef, TypedArrayData } from '../domain/generation';
import type { ParkProject } from '../domain/project';
import {
  ARRAY_TYPES,
  geometryAttributeFile,
  geometryIndexFile,
  INSTANCE_STRIDE,
  instanceFile,
  type ArrayType,
  type BatchEntry,
  type BinaryAttribute,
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

function buildGeometryEntry(
  artifact: GeneratedArtifact,
  files: Record<string, Uint8Array>,
): GeometryEntry {
  const geometry = artifact.geometry;
  const attributes: Record<string, BinaryAttribute> = {};
  for (const name of Object.keys(geometry.attributes).sort()) {
    const { array, itemSize } = geometry.attributes[name]!;
    if (!Number.isInteger(array.length / itemSize) || array.length === 0) {
      throw new Error(`几何 ${artifact.id} 的属性 ${name} 长度 ${array.length} 不是 itemSize ${itemSize} 的整数倍`);
    }
    const arrayType = arrayTypeName(array);
    if (array.BYTES_PER_ELEMENT !== EXPECTED_BYTES[arrayType]) {
      throw new Error(`几何 ${artifact.id} 的属性 ${name} bytesPerElement 与 ${arrayType} 不一致`);
    }
    const file = geometryAttributeFile(artifact.id, name);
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
    const file = geometryIndexFile(artifact.id);
    writeBinary(files, file, geometry.index);
    index = { file, arrayType: 'Uint32Array', bytesPerElement: 4, count: geometry.index.length };
  }
  return {
    id: artifact.id,
    role: artifact.role,
    ...(artifact.assetId !== undefined && { assetId: artifact.assetId }),
    ...(artifact.preset !== undefined && { preset: artifact.preset }),
    ...(artifact.level !== undefined && { level: artifact.level }),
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
  layerId: string,
  files: Record<string, Uint8Array>,
): BatchEntry {
  // batch ID 固定为 owner/artifact；不同 owner 即使引用相同 morph artifact 也各有独立实例 batch。
  const id = `${owner.kind}:${owner.id}/${artifact.id}`;
  const batch: BatchEntry = {
    id,
    geometryId: artifact.id,
    layerId,
    material: {
      id: artifact.id,
      role: artifact.role,
      ...(artifact.assetId !== undefined && { assetId: artifact.assetId }),
      ...(artifact.preset !== undefined && { preset: artifact.preset }),
      ...(artifact.level !== undefined && { level: artifact.level }),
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

/**
 * 从 ArtifactCache 的最近成功结果构建版本化快照（计划 Task 11）：
 * 相同 artifact ID 的共享几何只写一份；每个 batch 单独写实例矩阵；
 * 几何按 ID、属性按名、batch 按 ID 稳定排序，输出逐字节确定。
 */
export function buildSnapshot(project: ParkProject, cache: { entries(): readonly GenerateSuccess[] }): SnapshotFiles {
  if (!LITTLE_ENDIAN) throw new Error('快照只支持小端字节序平台');
  const files: Record<string, Uint8Array> = {};
  const geometryEntries: GeometryEntry[] = [];
  const geometryById = new Map<string, GeometryEntry>();
  const batches: BatchEntry[] = [];
  for (const success of cache.entries()) {
    const layerId = layerIdOf(project, success.owner);
    for (const artifact of success.artifacts) {
      let geometry = geometryById.get(artifact.id);
      if (!geometry) {
        geometry = buildGeometryEntry(artifact, files);
        geometryById.set(artifact.id, geometry);
        geometryEntries.push(geometry);
      }
      batches.push(buildBatch(success.owner, artifact, layerId, files));
    }
  }
  geometryEntries.sort((left, right) => compareText(left.id, right.id));
  batches.sort((left, right) => compareText(left.id, right.id));
  const manifest: ViewerManifest = {
    format: 'park-viewer',
    version: 1,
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
    geometries: geometryEntries,
    batches,
  };
  return { manifest: JSON.stringify(manifest, null, 2), files };
}
