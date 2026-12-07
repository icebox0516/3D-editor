import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type {
  GeneratedArtifact,
  GenerateSuccess,
  GeometryData,
  OwnerRef,
} from '../../src/domain/generation';
import { highestAvailableLevel } from '../../src/domain/generation';
import {
  computeSiteCameraPose,
  createDefaultProject,
  REFERENCE_LAYER_ID,
  type ParkProject,
  type Region,
} from '../../src/domain/project';
import { buildSceneTree } from '../../src/domain/sceneTree';
import { buildAssetLods } from '../../src/assets/geometryRegistry';
import { geometryDataToBuffer } from '../../src/assets/geometryData';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { TaskLedger } from '../../src/generation/taskLedger';
import {
  buildChunkGrid,
  DEFAULT_CHUNK_CELL_SIZE,
  type ChunkSourceInput,
} from '../../src/instancing/chunkGrid';
import {
  CAMERA_CULL_FLOOR_FACTOR,
  DEFAULT_CULL_DISTANCE,
  DEFAULT_HYSTERESIS_FACTOR,
  DEFAULT_LEVEL_ENTER_DISTANCES,
  InstancedPool,
  resolveRenderLevel,
  siteCullDistance,
} from '../../src/instancing/instancedPool';
import {
  chunkInstanceFile,
  leveledGeometryId,
  parseManifest,
  readChunkInstances,
  readGeometry,
  readInstances,
} from '../../src/snapshot/manifest';
import { buildSnapshot } from '../../src/snapshot/snapshotBuilder';
import {
  ViewerChunkRuntime,
  resolveViewerLevel,
  VIEWER_CAMERA_CULL_FLOOR_FACTOR,
  type ViewerChunkOptions,
} from '../../src/snapshot/viewerChunks';

/** 两个花坛 owner 共享的同一形态 plant artifact（同 assetId/preset/level/seed ⇒ 同 ID）。 */
const PLANT_ARTIFACT_ID = 'plant:asset_herb_miscanthus:default:mid:12345';
const CAMPHOR_ARTIFACT_ID = 'plant:asset_tree_camphor:default:high:24680';
/** 多档命名契约：lods 档位几何 id＝`${artifact.id}.${level}`（缺档不冒充；`.` 不产生路径转义）。 */
const PLANT_GEOMETRY_ID = leveledGeometryId(PLANT_ARTIFACT_ID, 'mid');
const CAMPHOR_GEOMETRY_ID = leveledGeometryId(CAMPHOR_ARTIFACT_ID, 'high');

function plantGeometry(): GeometryData {
  return {
    attributes: {
      position: { array: Float32Array.from([0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0]), itemSize: 3 },
      normal: { array: Float32Array.from([0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1]), itemSize: 3 },
      uv: { array: Float32Array.from([0, 0, 1, 0, 0, 1, 1, 1]), itemSize: 2 },
      aSeed: { array: Float32Array.from([0.25, 0.5, 0.75, 1]), itemSize: 1 },
      aCardIndex: { array: Uint16Array.from([3, 1, 4, 1]), itemSize: 1 },
    },
    index: Uint32Array.from([0, 1, 2, 3, 2, 1]),
    groups: [
      { start: 0, count: 3, materialIndex: 0 },
      { start: 3, count: 3, materialIndex: 1 },
    ],
    bounds: { min: [0, 0, 0], max: [1, 1, 0] },
  };
}

function soilGeometry(): GeometryData {
  return {
    attributes: {
      position: { array: Float32Array.from([0, 0.18, 0, 2, 0.18, 0, 0, 0.18, 2]), itemSize: 3 },
      normal: { array: Float32Array.from([0, 1, 0, 0, 1, 0, 0, 1, 0]), itemSize: 3 },
      uv: { array: Float32Array.from([0, 0, 2, 0, 0, 2]), itemSize: 2 },
    },
    index: Uint32Array.from([0, 2, 1]),
    groups: [{ start: 0, count: 3, materialIndex: 0 }],
    bounds: { min: [0, 0, 0], max: [2, 0.18, 2] },
  };
}

/** 边缘/路缘几何：无索引，覆盖 index 可选路径。 */
function borderGeometry(): GeometryData {
  return {
    attributes: {
      position: { array: Float32Array.from([0, 0.18, 0, 0.3, 0.3, 0, 0, 0.3, 0.3]), itemSize: 3 },
      normal: { array: Float32Array.from([0, 1, 0, 0, 1, 0, 0, 1, 0]), itemSize: 3 },
      uv: { array: Float32Array.from([0, 0, 0.3, 0, 0, 0.3]), itemSize: 2 },
    },
    groups: [{ start: 0, count: 3, materialIndex: 0 }],
    bounds: { min: [0, 0, 0], max: [0.3, 0.3, 0.3] },
  };
}

function treeGeometry(): GeometryData {
  return {
    attributes: {
      position: { array: Float32Array.from([0, 0, 0, 0.4, 8.2, 0, -0.4, 8.2, 0.2, 0, 0, 0.5]), itemSize: 3 },
    },
    index: Uint32Array.from([0, 1, 2, 0, 2, 3]),
    groups: [{ start: 0, count: 6, materialIndex: 0 }],
    bounds: { min: [-0.4, 0, 0], max: [0.4, 8.2, 0.5] },
  };
}

/** 单位化 4×4 列主序平移矩阵（世界位置 [x, height, 0]）。 */
function matrices(...translations: number[]): Float32Array {
  const out = new Float32Array(translations.length * 16);
  for (const [index, x] of translations.entries()) {
    out.set(Float32Array.from([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, 0.18, 0, 1]), index * 16);
  }
  return out;
}

/** 全链夹具用：任意 [x,y,z] 平移的 4×4 列主序矩阵连排。 */
function matricesAt(...positions: Array<[number, number, number]>): Float32Array {
  const out = new Float32Array(positions.length * 16);
  for (const [index, [x, y, z]] of positions.entries()) {
    out.set(Float32Array.from([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]), index * 16);
  }
  return out;
}

const IDENTITY_MATRIX = Float32Array.from([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);

function flowerbedArtifacts(regionId: string, instances: Float32Array): GeneratedArtifact[] {
  return [
    { id: `flowerbed:${regionId}:soil`, role: 'soil', geometry: soilGeometry() },
    { id: `flowerbed:${regionId}:border`, role: 'border', geometry: borderGeometry() },
    {
      id: PLANT_ARTIFACT_ID,
      role: 'plant',
      assetId: 'asset_herb_miscanthus',
      preset: 'default',
      lods: { mid: plantGeometry() },
      instances,
      // 生产链镜像：花坛散布产物标记 scatter（flowerbed.ts），快照 v2 走分块携带。
      scatter: true,
    },
  ];
}

function roadArtifacts(): GeneratedArtifact[] {
  return [
    { id: 'road-network:paving', role: 'paving', geometry: soilGeometry() },
    { id: 'road-network:curb', role: 'curb', geometry: borderGeometry() },
  ];
}

function camphorArtifact(): GeneratedArtifact {
  return {
    id: CAMPHOR_ARTIFACT_ID,
    role: 'plant',
    assetId: 'asset_tree_camphor',
    preset: 'default',
    lods: { high: treeGeometry() },
    instances: new Float32Array(IDENTITY_MATRIX),
  };
}

function projectFixture(): ParkProject {
  const project = createDefaultProject('snapshot-project-id');
  project.name = '快照示例园区';
  project.camera = { position: [12, 9, 16], target: [1, 2, 3] };
  // 验收目录的两份清单不许变（文件末尾的用例每次运行都会重写它们）：默认场地已换成 500×500、
  // 默认网格跟着场地走，示例清单仍按 120×90、网格 5 m、草坪来建，不随默认值漂移。
  project.site = { width: 120, depth: 90 };
  project.ground = { preset: 'maintained-lawn', seed: 1001 };
  project.grid = { visible: true, size: 5 };
  const region = (id: string): Region => ({
    id,
    kind: 'region',
    name: `花坛 ${id}`,
    outline: [
      { x: 0, y: 0 },
      { x: 2, y: 0 },
      { x: 2, y: 2 },
      { x: 0, y: 2 },
    ],
    category: 'flowerbed',
    preset: 'natural-mixed',
    params: { density: 1, height: 0.18 },
    seed: 7,
    layerId: 'layer-regions',
  });
  project.regions = [region('r1'), region('r2')];
  project.paths = [
    {
      id: 'p1',
      kind: 'path',
      points: [
        { x: -10, y: 0 },
        { x: 10, y: 0 },
      ],
      category: 'road',
      preset: 'permeable-paver',
      params: { width: 2 },
      seed: 11,
      layerId: 'layer-paths',
    },
  ];
  project.assets = [
    {
      id: 'a1',
      kind: 'asset',
      assetId: 'asset_tree_camphor',
      name: '香樟',
      preset: 'default',
      seed: 24680,
      layerId: 'layer-assets',
      position: [3, 0, -3],
      rotationY: 0.5,
      scale: 1,
    },
  ];
  project.referenceImage = {
    dataUrl: 'data:image/png;base64,REFIMAGEPAYLOAD',
    name: 'ref.png',
    aspectRatio: 2,
    position: [0, 0],
    rotation: 0,
    scale: 1,
    opacity: 0.55,
    visible: true,
    locked: false,
  };
  return project;
}

function cacheFixture(): { cache: ArtifactCache; artifactsById: Map<string, GeneratedArtifact> } {
  const ledger = new TaskLedger();
  const cache = new ArtifactCache(ledger);
  const artifactsById = new Map<string, GeneratedArtifact>();
  const accept = (owner: OwnerRef, taskId: string, artifacts: GeneratedArtifact[]) => {
    ledger.begin(owner, taskId, 1);
    const success: GenerateSuccess = {
      type: 'result',
      taskId,
      owner,
      sourceRevision: 1,
      artifacts,
      elapsedMs: 5,
    };
    cache.accept(success);
    for (const artifact of artifacts) artifactsById.set(artifact.id, artifact);
  };
  accept({ kind: 'region', id: 'r1' }, 't-r1', flowerbedArtifacts('r1', matrices(1, 2)));
  accept({ kind: 'region', id: 'r2' }, 't-r2', flowerbedArtifacts('r2', matrices(10, 20)));
  // 道路 owner id＝Task 9 连通分量确定性推导（成员 ID 排序，N018）——
  // 单道路 p1 的分量即 `road:p1`（阶段 1 遗留的 `'main'` 硬编码已废）。
  accept({ kind: 'path-network', id: 'road:p1' }, 't-road', roadArtifacts());
  accept({ kind: 'asset', id: 'a1' }, 't-a1', [camphorArtifact()]);
  return { cache, artifactsById };
}

const buildFixtureSnapshot = () => buildSnapshot(projectFixture(), cacheFixture().cache);

/** 篡改 manifest 的 JSON 值后再交给 parseManifest 校验。 */
const tampered = (mutate: (value: Record<string, unknown>) => void): Record<string, unknown> => {
  const value: Record<string, unknown> = JSON.parse(buildFixtureSnapshot().manifest);
  mutate(value);
  return value;
};
const geometriesOf = (value: Record<string, unknown>) => value.geometries as Array<Record<string, unknown>>;
const attributesOf = (geometry: Record<string, unknown>) =>
  geometry.attributes as Record<string, Record<string, unknown>>;
const batchesOf = (value: Record<string, unknown>) => value.batches as Array<Record<string, unknown>>;
const chunksOf = (value: Record<string, unknown>) => value.chunks as Array<Record<string, unknown>>;
const findGeometry = (value: Record<string, unknown>, id: string) =>
  geometriesOf(value).find((geometry) => geometry.id === id)!;
const findBatch = (value: Record<string, unknown>, id: string) =>
  batchesOf(value).find((batch) => batch.id === id)!;
const findChunk = (value: Record<string, unknown>, id: string) =>
  chunksOf(value).find((chunk) => chunk.id === id)!;
const chunkSourcesOf = (value: Record<string, unknown>, id: string) =>
  findChunk(value, id).sources as Array<Record<string, unknown>>;
const chunkLevelsOf = (value: Record<string, unknown>, id: string) =>
  chunkSourcesOf(value, id)[0]!.levels as Array<Record<string, unknown>>;

describe('buildSnapshot 确定性与二进制布局', () => {
  it('同一输入两次构建与全新输入构建均逐位一致', () => {
    const project = projectFixture();
    const { cache } = cacheFixture();
    const first = buildSnapshot(project, cache);
    const second = buildSnapshot(project, cache);
    expect(first.manifest).toEqual(second.manifest);
    for (const [name, data] of Object.entries(first.files)) {
      expect(data).toEqual(second.files[name]);
    }
    expect(Object.keys(second.files)).toHaveLength(Object.keys(first.files).length);
    const fresh = buildSnapshot(projectFixture(), cacheFixture().cache);
    expect(fresh.manifest).toEqual(first.manifest);
    expect(fresh.files).toEqual(first.files);
  });

  it('manifest 只含查看器必需信息，不含底图与资产库版本', () => {
    const snapshot = buildFixtureSnapshot();
    expect(snapshot.manifest).not.toContain('referenceImage');
    expect(snapshot.manifest).not.toContain('assetLibraryVersion');
    expect(snapshot.manifest).not.toContain('REFIMAGEPAYLOAD');
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    expect(manifest.name).toBe('快照示例园区');
    expect(manifest.site).toEqual({ width: 120, depth: 90 });
    expect(manifest.environment).toEqual({ preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 });
    expect(manifest.ground).toEqual({ preset: 'maintained-lawn', seed: 1001 });
    expect(manifest.camera).toEqual({ position: [12, 9, 16], target: [1, 2, 3] });
    // 底图只在编辑器层（计划 Task 8），查看器图层不含参考底图层。
    expect(manifest.layers.map((layer) => layer.id)).toEqual([
      'layer-ground',
      'layer-regions',
      'layer-paths',
      'layer-assets',
    ]);
  });

  it('每个二进制文件字节数与 manifest 声明严格一致', () => {
    const snapshot = buildFixtureSnapshot();
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    for (const geometry of manifest.geometries) {
      for (const attribute of Object.values(geometry.attributes)) {
        expect(snapshot.files[attribute.file]!.byteLength)
          .toBe(attribute.count * attribute.itemSize * attribute.bytesPerElement);
      }
      if (geometry.index) {
        expect(snapshot.files[geometry.index.file]!.byteLength)
          .toBe(geometry.index.count * geometry.index.bytesPerElement);
      }
    }
    for (const batch of manifest.batches) {
      if (batch.instances) {
        expect(snapshot.files[batch.instances.file]!.byteLength)
          .toBe(batch.instances.count * batch.instances.stride * batch.instances.bytesPerElement);
      }
    }
    for (const chunk of manifest.chunks) {
      for (const source of chunk.sources) {
        expect(snapshot.files[source.instances.file]!.byteLength)
          .toBe(source.instances.count * source.instances.stride * source.instances.bytesPerElement);
      }
    }
  });

  it('两个花坛共享同一 plant artifact：每档几何一份、两 owner 分块实例矩阵互不覆盖', () => {
    const snapshot = buildFixtureSnapshot();
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    // 几何按档去重：实含 mid 档恰一份，high/low 缺档不冒充。
    expect(manifest.geometries.filter((geometry) => geometry.id === PLANT_GEOMETRY_ID)).toHaveLength(1);
    expect(manifest.geometries.find((geometry) => geometry.id === leveledGeometryId(PLANT_ARTIFACT_ID, 'high'))).toBeUndefined();
    expect(manifest.geometries.find((geometry) => geometry.id === leveledGeometryId(PLANT_ARTIFACT_ID, 'low'))).toBeUndefined();
    // 散布产物只走分块，不进平铺 batch。
    expect(manifest.batches.some((batch) => batch.geometryId === PLANT_GEOMETRY_ID)).toBe(false);
    // r1 实例 x=1,2（cell 0:0 一个块两实例）；r2 实例 x=10,20（cell 1:0 与 2:0 两块）。
    expect(manifest.chunks.map((chunk) => chunk.id)).toEqual([
      'region:r1/0:0',
      'region:r2/1:0',
      'region:r2/2:0',
    ]);
    for (const chunk of manifest.chunks) {
      expect(chunk.layerId).toBe('layer-regions');
      expect(chunk.sources).toHaveLength(1);
      expect(chunk.sources[0]!.sourceId).toBe(PLANT_ARTIFACT_ID);
      expect(chunk.sources[0]!.levels).toEqual([{ level: 'mid', geometryId: PLANT_GEOMETRY_ID }]);
    }
    // 实例矩阵按块切片、两 owner 互不覆盖（读回与源矩阵一致）。
    const r1 = readChunkInstances(manifest, 'region:r1/0:0', PLANT_ARTIFACT_ID, snapshot.files);
    expect(r1).toEqual(matrices(1, 2));
    const r2a = readChunkInstances(manifest, 'region:r2/1:0', PLANT_ARTIFACT_ID, snapshot.files);
    expect(r2a).toEqual(matrices(10));
    const r2b = readChunkInstances(manifest, 'region:r2/2:0', PLANT_ARTIFACT_ID, snapshot.files);
    expect(r2b).toEqual(matrices(20));
    expect(manifest.chunks.reduce((sum, chunk) => sum + chunk.sources[0]!.instances.count, 0)).toBe(4);
  });

  it('按几何 ID、属性名、batch ID 与 chunk ID 稳定排序', () => {
    const manifest = parseManifest(JSON.parse(buildFixtureSnapshot().manifest));
    const geometryIds = manifest.geometries.map((geometry) => geometry.id);
    expect(geometryIds).toEqual([...geometryIds].sort());
    for (const geometry of manifest.geometries) {
      const names = Object.keys(geometry.attributes);
      expect(names).toEqual([...names].sort());
    }
    const batchIds = manifest.batches.map((batch) => batch.id);
    expect(batchIds).toEqual([...batchIds].sort());
    const chunkIds = manifest.chunks.map((chunk) => chunk.id);
    expect(chunkIds).toEqual([...chunkIds].sort());
  });

  it('无实例的土壤/边缘/路面/路缘 batch 不写实例矩阵（查看器按单位矩阵渲染）', () => {
    const manifest = parseManifest(JSON.parse(buildFixtureSnapshot().manifest));
    expect(manifest.batches.find((batch) => batch.id === 'region:r1/flowerbed:r1:soil')!.instances)
      .toBeUndefined();
    expect(manifest.batches.find((batch) => batch.id === 'region:r1/flowerbed:r1:border')!.instances)
      .toBeUndefined();
    expect(manifest.batches.find((batch) => batch.id === 'region:r2/flowerbed:r2:soil')!.instances)
      .toBeUndefined();
    expect(manifest.batches.find((batch) => batch.id === 'path-network:road:p1/road-network:paving')!.instances)
      .toBeUndefined();
    expect(manifest.batches.find((batch) => batch.id === 'path-network:road:p1/road-network:curb')!.instances)
      .toBeUndefined();
  });

  it('batch 携带 owner 图层与材质描述符；非散布 lods artifact 只记渲染档几何', () => {
    const manifest = parseManifest(JSON.parse(buildFixtureSnapshot().manifest));
    const tree = manifest.batches.find((batch) => batch.id === `asset:a1/${CAMPHOR_ARTIFACT_ID}`)!;
    expect(tree.layerId).toBe('layer-assets');
    expect(tree.geometryId).toBe(CAMPHOR_GEOMETRY_ID);
    expect(tree.material).toEqual({
      id: CAMPHOR_ARTIFACT_ID,
      role: 'plant',
      assetId: 'asset_tree_camphor',
      preset: 'default',
      level: 'high',
    });
    const soil = manifest.batches.find((batch) => batch.id === 'region:r1/flowerbed:r1:soil')!;
    expect(soil.material).toEqual({ id: 'flowerbed:r1:soil', role: 'soil' });
    const paving = manifest.batches.find((batch) => batch.id === 'path-network:road:p1/road-network:paving')!;
    expect(paving.layerId).toBe('layer-paths');
    expect(paving.material).toEqual({ id: 'road-network:paving', role: 'paving' });
    // 非散布 lods artifact（香樟独立资产只含 high 档）不冒充其余档位。
    expect(manifest.geometries.find((geometry) => geometry.id === leveledGeometryId(CAMPHOR_ARTIFACT_ID, 'mid'))).toBeUndefined();
    // 散布 plant artifact 的资产/预设沿 chunk source 携带（材质由查看器按档构建）。
    const plantChunk = manifest.chunks.find((chunk) => chunk.id === 'region:r1/0:0')!;
    expect(plantChunk.sources[0]!.assetId).toBe('asset_herb_miscanthus');
    expect(plantChunk.sources[0]!.preset).toBe('default');
    for (const geometry of manifest.geometries) {
      if (geometry.level) expect(['high', 'mid', 'low']).toContain(geometry.level);
    }
  });

  it('arrayType 与 bytesPerElement 来自真实数组且路径按规则编码', () => {
    const snapshot = buildFixtureSnapshot();
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    const shared = manifest.geometries.find((geometry) => geometry.id === PLANT_GEOMETRY_ID)!;
    expect(shared.attributes.position).toMatchObject({
      arrayType: 'Float32Array',
      bytesPerElement: 4,
      itemSize: 3,
      count: 4,
    });
    expect(shared.attributes.aCardIndex).toMatchObject({
      arrayType: 'Uint16Array',
      bytesPerElement: 2,
      itemSize: 1,
      count: 4,
    });
    expect(shared.index).toMatchObject({ arrayType: 'Uint32Array', bytesPerElement: 4, count: 6 });
    const encodedGeometry = encodeURIComponent(PLANT_GEOMETRY_ID);
    expect(shared.attributes.aCardIndex.file).toBe(`geometries/${encodedGeometry}/aCardIndex.bin`);
    expect(shared.index!.file).toBe(`geometries/${encodedGeometry}/index.bin`);
    const batch = manifest.batches.find((candidate) => candidate.id === `asset:a1/${CAMPHOR_ARTIFACT_ID}`)!;
    expect(batch.instances!.file).toBe(`instances/${encodeURIComponent(batch.id)}.bin`);
    expect(batch.instances).toMatchObject({ arrayType: 'Float32Array', bytesPerElement: 4, count: 1, stride: 16 });
    const chunk = manifest.chunks.find((candidate) => candidate.id === 'region:r1/0:0')!;
    expect(chunk.sources[0]!.instances.file).toBe(chunkInstanceFile('region:r1/0:0', PLANT_ARTIFACT_ID));
    expect(chunk.sources[0]!.instances).toMatchObject({ arrayType: 'Float32Array', bytesPerElement: 4, count: 2, stride: 16 });
  });

  it('缓存包含项目已不存在的 owner 时明确报错', () => {
    const project = projectFixture();
    const ledger = new TaskLedger();
    const cache = new ArtifactCache(ledger);
    const owner: OwnerRef = { kind: 'region', id: 'ghost-region' };
    ledger.begin(owner, 't-ghost', 1);
    cache.accept({
      type: 'result',
      taskId: 't-ghost',
      owner,
      sourceRevision: 1,
      artifacts: flowerbedArtifacts('ghost-region', matrices(1)),
      elapsedMs: 1,
    });
    expect(() => buildSnapshot(project, cache)).toThrow('ghost-region');
  });

  it('散布实例源无任何实含档位时快照导出明确报错（缺档不冒充）', () => {
    const project = projectFixture();
    const ledger = new TaskLedger();
    const cache = new ArtifactCache(ledger);
    const owner: OwnerRef = { kind: 'region', id: 'r1' };
    ledger.begin(owner, 't-empty-lods', 1);
    cache.accept({
      type: 'result',
      taskId: 't-empty-lods',
      owner,
      sourceRevision: 1,
      artifacts: [
        {
          id: 'plant:asset_herb_miscanthus:default:777',
          role: 'plant',
          assetId: 'asset_herb_miscanthus',
          preset: 'default',
          lods: {},
          instances: matrices(1),
          scatter: true,
        },
      ],
      elapsedMs: 1,
    });
    expect(() => buildSnapshot(project, cache)).toThrow('无任何实含档位');
  });

  it('readGeometry 纯数据往返：所有实含档几何逐位还原，缺档档位明确报错', () => {
    const { cache, artifactsById } = cacheFixture();
    const snapshot = buildSnapshot(projectFixture(), cache);
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    for (const [id, artifact] of artifactsById) {
      if (artifact.lods) {
        const scatter = artifact.scatter === true;
        for (const level of Object.keys(artifact.lods) as Array<keyof typeof artifact.lods>) {
          const geometry = artifact.lods[level]!;
          // 散布 artifact 全部实含档进快照；非散布 artifact 只进渲染档（最高实含档）。
          if (!scatter && level !== highestAvailableLevel(artifact.lods)) {
            expect(() => readGeometry(manifest, leveledGeometryId(id, level), snapshot.files))
              .toThrow('不存在的几何');
            continue;
          }
          expect(readGeometry(manifest, leveledGeometryId(id, level), snapshot.files)).toEqual({
            attributes: geometry.attributes,
            index: geometry.index,
            groups: geometry.groups,
            bounds: geometry.bounds,
          });
        }
      } else {
        expect(readGeometry(manifest, id, snapshot.files)).toEqual({
          attributes: artifact.geometry!.attributes,
          index: artifact.geometry!.index,
          groups: artifact.geometry!.groups,
          bounds: artifact.geometry!.bounds,
        });
      }
    }
    expect(() => readGeometry(manifest, 'ghost-geometry', snapshot.files)).toThrow('不存在的几何');
  });
});

describe('manifest v2：版本门与 LOD 策略块', () => {
  it('manifest 版本为 2，lodStrategy 与编辑器分块/切档常量逐位一致（同一策略）', () => {
    const value: Record<string, unknown> = JSON.parse(buildFixtureSnapshot().manifest);
    expect(value.version).toBe(2);
    const manifest = parseManifest(value);
    expect(manifest.version).toBe(2);
    expect(manifest.lodStrategy).toEqual({
      chunkCellSize: DEFAULT_CHUNK_CELL_SIZE,
      levelEnterDistances: { ...DEFAULT_LEVEL_ENTER_DISTANCES },
      hysteresisFactor: DEFAULT_HYSTERESIS_FACTOR,
      cullDistance: DEFAULT_CULL_DISTANCE,
    });
  });

  // 默认机位按场地算之后，500×500 的机位到目标约 606 m、到原点约 613 m；裁剪半径原先写死常量 400，
  // 导出的查看器在初始帧就把场地中央的散布植物整块裁掉。manifest 的 cullDistance 与编辑器实例池
  // 同一个联动函数。
  it('lodStrategy.cullDistance 随场地尺寸联动：120×90 仍是 400，500×500 放大到覆盖默认机位下的最远角', () => {
    // 夹具是 120×90（对角线 150 m）：与常量逐位相同，旧工程与既有验收示例不变。
    const small = parseManifest(JSON.parse(buildFixtureSnapshot().manifest));
    expect(small.site).toEqual({ width: 120, depth: 90 });
    expect(small.lodStrategy.cullDistance).toBe(400);

    const project = projectFixture();
    project.site = { width: 500, depth: 500 };
    project.camera = computeSiteCameraPose(project.site);
    const large = parseManifest(JSON.parse(buildSnapshot(project, cacheFixture().cache).manifest));
    expect(large.site).toEqual({ width: 500, depth: 500 });
    expect(large.lodStrategy.cullDistance).toBe(siteCullDistance({ width: 500, depth: 500 }));
    expect(large.lodStrategy.cullDistance).toBeCloseTo(1885.618, 2);
    // 默认机位（＝manifest 初始相机）到场地最远角约 960.8 m：超出旧的 400，落在联动后的半径内。
    const [px, py, pz] = large.camera.position;
    const far = Math.max(...[-250, 250].flatMap((x) => [-250, 250]
      .map((z) => Math.hypot(x - px, -py, z - pz))));
    expect(far).toBeCloseTo(960.8, 0);
    expect(far).toBeGreaterThan(DEFAULT_CULL_DISTANCE);
    expect(far).toBeLessThan(large.lodStrategy.cullDistance);
    // 其余策略（块尺寸、切档阈值、滞后系数）不随场地变。
    expect(large.lodStrategy).toEqual({ ...small.lodStrategy, cullDistance: large.lodStrategy.cullDistance });

    // 更大的场地只放大；联动值经 JSON 往返是有限数（manifest 校验要求正数）。
    const larger = projectFixture();
    larger.site = { width: 1000, depth: 1000 };
    const largerManifest = parseManifest(JSON.parse(buildSnapshot(larger, cacheFixture().cache).manifest));
    expect(largerManifest.lodStrategy.cullDistance).toBeCloseTo(2 * large.lodStrategy.cullDistance, 6);
  });

  it('v1 与未知版本都明确报错（不支持即报错，不静默降级）', () => {
    expect(() => parseManifest(tampered((value) => {
      value.version = 1;
    }))).toThrow('不支持的快照格式版本');
    expect(() => parseManifest(tampered((value) => {
      value.version = 3;
    }))).toThrow('不支持的快照格式版本');
    const templateLikeV1 = buildFixtureSnapshot().manifest.replace('"version": 2', '"version": 1');
    expect(() => parseManifest(JSON.parse(templateLikeV1))).toThrow('不支持的快照格式版本：1');
  });

  it('lodStrategy 篡改（非法 cell/空档位表/滞后系数/裁剪距离/未知档名）明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      (value.lodStrategy as Record<string, unknown>).chunkCellSize = 0;
    }))).toThrow('chunkCellSize');
    expect(() => parseManifest(tampered((value) => {
      (value.lodStrategy as Record<string, unknown>).levelEnterDistances = {};
    }))).toThrow('levelEnterDistances');
    expect(() => parseManifest(tampered((value) => {
      (value.lodStrategy as Record<string, unknown>).hysteresisFactor = 0.5;
    }))).toThrow('hysteresisFactor');
    expect(() => parseManifest(tampered((value) => {
      (value.lodStrategy as Record<string, unknown>).cullDistance = -1;
    }))).toThrow('cullDistance');
    expect(() => parseManifest(tampered((value) => {
      ((value.lodStrategy as Record<string, unknown>).levelEnterDistances as Record<string, unknown>).ultra = 30;
    }))).toThrow('档位');
  });
});

describe('parseManifest 完整性校验', () => {
  it('format / version / endian 篡改明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      value.format = 'other-format';
    }))).toThrow('快照格式');
    expect(() => parseManifest(tampered((value) => {
      value.version = 99;
    }))).toThrow('不支持的快照格式版本');
    expect(() => parseManifest(tampered((value) => {
      value.endian = 'big';
    }))).toThrow('字节序');
  });

  it('批引用不存在的几何或未声明图层时明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      findBatch(value, `asset:a1/${CAMPHOR_ARTIFACT_ID}`).geometryId = 'ghost-geometry';
    }))).toThrow('不存在的几何');
    expect(() => parseManifest(tampered((value) => {
      findBatch(value, `asset:a1/${CAMPHOR_ARTIFACT_ID}`).layerId = 'layer-ghost';
    }))).toThrow('图层');
  });

  it('chunk 引用不存在几何、未声明图层、非法档位、几何档位不一致或重复 ID 时明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      chunkLevelsOf(value, 'region:r1/0:0')[0]!.geometryId = 'ghost-geometry';
    }))).toThrow('不存在的几何');
    expect(() => parseManifest(tampered((value) => {
      findChunk(value, 'region:r1/0:0').layerId = 'layer-ghost';
    }))).toThrow('图层');
    expect(() => parseManifest(tampered((value) => {
      chunkLevelsOf(value, 'region:r1/0:0')[0]!.level = 'ultra';
    }))).toThrow('档位');
    expect(() => parseManifest(tampered((value) => {
      // mid 档 source 指到 high 档几何：几何 level 与声明档位不一致。
      chunkLevelsOf(value, 'region:r1/0:0')[0]!.geometryId = CAMPHOR_GEOMETRY_ID;
    }))).toThrow('档位不一致');
    expect(() => parseManifest(tampered((value) => {
      findChunk(value, 'region:r2/1:0').id = 'region:r1/0:0';
    }))).toThrow('重复');
    expect(() => parseManifest(tampered((value) => {
      chunkSourcesOf(value, 'region:r1/0:0')[0]!.levels = [];
    }))).toThrow('档位');
  });

  it('chunk 实例矩阵 stride 篡改明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      const source = chunkSourcesOf(value, 'region:r1/0:0')[0]!;
      (source.instances as Record<string, unknown>).stride = 12;
    }))).toThrow('stride');
  });

  it('批实例矩阵 stride 篡改明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      const batch = findBatch(value, `asset:a1/${CAMPHOR_ARTIFACT_ID}`);
      (batch.instances as Record<string, unknown>).stride = 12;
    }))).toThrow('stride');
  });

  it('arrayType 超出白名单或 bytesPerElement 与类型不一致时明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      attributesOf(findGeometry(value, PLANT_GEOMETRY_ID)).position!.arrayType = 'Int8Array';
    }))).toThrow('arrayType');
    expect(() => parseManifest(tampered((value) => {
      attributesOf(findGeometry(value, PLANT_GEOMETRY_ID)).position!.bytesPerElement = 2;
    }))).toThrow('bytesPerElement');
  });

  it('文件路径拒绝 ..、反斜杠、绝对路径与协议', () => {
    for (const evil of [
      '../escape.bin',
      'geometries\\evil\\position.bin',
      '/absolute/path.bin',
      'http://evil.example/x.bin',
      'geometries/../position.bin',
    ]) {
      expect(() => parseManifest(tampered((value) => {
        attributesOf(findGeometry(value, PLANT_GEOMETRY_ID)).position!.file = evil;
      })), evil).toThrow('非法的快照文件路径');
    }
    expect(() => parseManifest(tampered((value) => {
      const batch = findBatch(value, `asset:a1/${CAMPHOR_ARTIFACT_ID}`);
      (batch.instances as Record<string, unknown>).file = 'instances/../../secret.bin';
    }))).toThrow('非法的快照文件路径');
    expect(() => parseManifest(tampered((value) => {
      const source = chunkSourcesOf(value, 'region:r1/0:0')[0]!;
      (source.instances as Record<string, unknown>).file = 'chunks/../../secret.bin';
    }))).toThrow('非法的快照文件路径');
  });

  it('二进制长度不符或缺失文件时读取器明确报错', () => {
    const snapshot = buildFixtureSnapshot();
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    const geometry = manifest.geometries.find((entry) => entry.id === PLANT_GEOMETRY_ID)!;
    const positionFile = geometry.attributes.position!.file;
    const truncated = { ...snapshot.files, [positionFile]: snapshot.files[positionFile]!.slice(0, 7) };
    expect(() => readGeometry(manifest, PLANT_GEOMETRY_ID, truncated)).toThrow('长度');
    const missing = { ...snapshot.files };
    delete missing[positionFile];
    expect(() => readGeometry(manifest, PLANT_GEOMETRY_ID, missing)).toThrow('缺少二进制文件');

    const batch = manifest.batches.find((entry) => entry.id === `asset:a1/${CAMPHOR_ARTIFACT_ID}`)!;
    const instanceFile = batch.instances!.file;
    const badInstances = { ...snapshot.files, [instanceFile]: snapshot.files[instanceFile]!.slice(0, 16) };
    expect(() => readInstances(manifest, `asset:a1/${CAMPHOR_ARTIFACT_ID}`, badInstances)).toThrow('长度');
    expect(() => readInstances(manifest, 'region:r1/flowerbed:r1:soil', snapshot.files)).toThrow('实例矩阵');

    const chunk = manifest.chunks.find((entry) => entry.id === 'region:r1/0:0')!;
    const chunkFile = chunk.sources[0]!.instances.file;
    const badChunk = { ...snapshot.files, [chunkFile]: snapshot.files[chunkFile]!.slice(0, 16) };
    expect(() => readChunkInstances(manifest, 'region:r1/0:0', PLANT_ARTIFACT_ID, badChunk)).toThrow('长度');
    expect(() => readChunkInstances(manifest, 'region:r1/0:0', 'ghost-source', snapshot.files)).toThrow('不存在的块实例源');
  });
});

describe('多档全链：生成→ArtifactCache→快照→加载→距离切档', () => {
  /** 全链专用固定量：真实香樟生成器、固定 seed、跨 3 个 cell 的散布实例。 */
  const CHAIN_SEED = 4242;
  const CHAIN_SOURCE_ID = `plant:asset_tree_camphor:default:${CHAIN_SEED}`;
  const CHAIN_OWNER: OwnerRef = { kind: 'region', id: 'r-chain' };
  /** 只有 mid 档的第二实例源（同块）：验证缺档就近向较高质量档回退不报错。 */
  const FALLBACK_SOURCE_ID = 'plant:asset_tree_camphor:default:7777';

  function chainProject(): ParkProject {
    const project = projectFixture();
    project.regions.push({
      id: 'r-chain',
      kind: 'region',
      name: '全链花坛',
      outline: [
        { x: 0, y: 0 },
        { x: 24, y: 0 },
        { x: 24, y: 4 },
        { x: 0, y: 4 },
      ],
      category: 'flowerbed',
      preset: 'natural-mixed',
      params: { density: 1, height: 0.18 },
      seed: 9,
      layerId: 'layer-regions',
    });
    return project;
  }

  /** 生成（真实 buildAssetLods）→ ArtifactCache（部分档两次接受合并成全档单 artifact）。 */
  function chainCache(): { cache: ArtifactCache; merged: GeneratedArtifact } {
    const ledger = new TaskLedger();
    const cache = new ArtifactCache(ledger);
    const request = { assetId: 'asset_tree_camphor', preset: 'default', seed: CHAIN_SEED };
    const instances = matricesAt([1, 0, 0], [12, 0, 0], [23, 0, 0]);
    const accept = (taskId: string, artifacts: GeneratedArtifact[]) => {
      ledger.begin(CHAIN_OWNER, taskId, 1);
      cache.accept({
        type: 'result', taskId, owner: CHAIN_OWNER, sourceRevision: 1, artifacts, elapsedMs: 3,
      });
    };
    // 先 high 单档，再补 mid/low（同修订号部分档合并——缓存补齐语义在全链中的实况）。
    accept('t-chain-1', [{ ...buildAssetLods(request, ['high']), instances, scatter: true }]);
    accept('t-chain-2', [{ ...buildAssetLods(request, ['mid', 'low']), instances, scatter: true }]);
    // 同块第二实例源：只有 mid 档。
    accept('t-chain-3', [{
      ...buildAssetLods({ assetId: 'asset_tree_camphor', preset: 'default', seed: 7777 }, ['mid']),
      instances: matricesAt([2, 0, 0]),
      scatter: true,
    }]);
    const merged = cache.get(CHAIN_OWNER)!.artifacts.find((artifact) => artifact.id === CHAIN_SOURCE_ID)!;
    return { cache, merged };
  }

  /** 快照加载侧（snapshotLoader 数据面）：manifest 声明 × 二进制文件 → 查看器分块运行时输入。 */
  function loadViewerChunks(manifest: ReturnType<typeof parseManifest>, files: Record<string, Uint8Array>) {
    // 几何按 manifest 条目只构建一次、跨块共享（与模板加载器同一去重语义）。
    const geometryCache = new Map<string, THREE.BufferGeometry>();
    const geometryOf = (geometryId: string) => {
      let geometry = geometryCache.get(geometryId);
      if (!geometry) {
        geometry = geometryDataToBuffer(readGeometry(manifest, geometryId, files));
        geometryCache.set(geometryId, geometry);
      }
      return geometry;
    };
    return manifest.chunks.map((chunk) => ({
      id: chunk.id,
      center: chunk.center,
      radius: chunk.radius,
      sources: chunk.sources.map((source) => ({
        sourceId: source.sourceId,
        assetId: source.assetId,
        preset: source.preset,
        geometries: Object.fromEntries(source.levels.map(({ level, geometryId }) => [
          level,
          geometryOf(geometryId),
        ])) as Partial<Record<'high' | 'mid' | 'low', THREE.BufferGeometry>>,
        matrices: readChunkInstances(manifest, chunk.id, source.sourceId, files),
      })),
    }));
  }

  it('同一设计对象三档经缓存合并→快照→加载全链逐位还原，并按距离带滞后切档', () => {
    const { cache, merged } = chainCache();
    expect(Object.keys(merged.lods!).sort()).toEqual(['high', 'low', 'mid']);

    const snapshot = buildSnapshot(chainProject(), cache);
    const manifest = parseManifest(JSON.parse(snapshot.manifest));

    // 快照只记实含档：缓存合并补齐后三档齐（缺档不冒充的正面面）。
    const chainChunks = manifest.chunks.filter((chunk) =>
      chunk.sources.some((source) => source.sourceId === CHAIN_SOURCE_ID));
    expect(chainChunks.map((chunk) => chunk.id)).toEqual(['region:r-chain/0:0', 'region:r-chain/1:0', 'region:r-chain/2:0']);
    for (const chunk of chainChunks) {
      const source = chunk.sources.find((entry) => entry.sourceId === CHAIN_SOURCE_ID)!;
      expect(source.levels.map(({ level }) => level)).toEqual(['high', 'mid', 'low']);
    }

    // 加载侧逐档还原：三档几何与生成器输出逐位一致（验收不以「Worker 返回多档」为满足）。
    for (const level of ['high', 'mid', 'low'] as const) {
      expect(readGeometry(manifest, leveledGeometryId(CHAIN_SOURCE_ID, level), snapshot.files))
        .toEqual(merged.lods![level]);
    }

    // 查看器分块运行时（快照 lodStrategy 驱动＝同一策略）。这里关掉随相机的裁剪保底：下面要验「超 cullDistance
    // 整块隐藏」，410 m 处的机位离原点约 413 m，保底（1.3×413≈537 m）开着时这块不会被裁。
    const runtime = new ViewerChunkRuntime(manifest.lodStrategy, { cameraCullFloor: false });
    const parent = new THREE.Group();
    const viewerChunks = loadViewerChunks(manifest, snapshot.files);
    for (const chunk of viewerChunks) runtime.add(chunk, parent);
    const chunk00 = viewerChunks.find((chunk) => chunk.id === 'region:r-chain/0:0')!;
    const chainMeshBefore = (() => {
      const mesh = parent.getObjectByName(CHAIN_SOURCE_ID)! as THREE.InstancedMesh;
      expect(mesh).toBeDefined();
      return mesh;
    })();
    const matricesBefore = Float32Array.from(chainMeshBefore.instanceMatrix.array as Float32Array);

    // 相机沿 +Z 置于块包围球表面距离 d 处（距离规则与编辑器 InstancedPool 一致）。
    const center = new THREE.Vector3(...chunk00.center);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 2000);
    const stepAt = (surfaceDistance: number) => {
      camera.position.copy(center).add(new THREE.Vector3(0, 0, chunk00.radius + surfaceDistance));
      camera.lookAt(center);
      camera.updateMatrixWorld();
      camera.updateProjectionMatrix();
      runtime.update(camera);
    };
    const levelOf = () => (parent.getObjectByName(CHAIN_SOURCE_ID) as THREE.InstancedMesh).userData.level as string;

    // 距离带滞后：30→high；40 在降档带内保持 high；50 越带降 mid；36 带内保持 mid；
    // 30 立即升 high；90 越带降 low；50 立即升回 mid。
    const expected: Array<[number, string]> = [
      [30, 'high'], [40, 'high'], [50, 'mid'], [36, 'mid'], [30, 'high'], [90, 'low'], [50, 'mid'],
    ];
    for (const [distance, expectedLevel] of expected) {
      stepAt(distance);
      expect(levelOf(), `表面距离 ${distance}m`).toBe(expectedLevel);
    }

    // 切档只换 geometry/material：mesh 对象与实例矩阵逐位不变（业务 ID 稳定）。
    const chainMeshAfter = parent.getObjectByName(CHAIN_SOURCE_ID)! as THREE.InstancedMesh;
    expect(chainMeshAfter).toBe(chainMeshBefore);
    expect(Float32Array.from(chainMeshAfter.instanceMatrix.array as Float32Array)).toEqual(matricesBefore);

    // 缺档回退：同块只有 mid 档的第二实例源在任何目标档下都渲染 mid（不报错）。
    const fallbackMesh = parent.getObjectByName(FALLBACK_SOURCE_ID)! as THREE.InstancedMesh;
    expect(fallbackMesh.userData.level).toBe('mid');
    stepAt(90);
    expect((parent.getObjectByName(FALLBACK_SOURCE_ID)! as THREE.InstancedMesh).userData.level).toBe('mid');

    // 裁剪只影响渲染不影响数据：超 cullDistance 整块隐藏，块数据与矩阵不变。
    stepAt(DEFAULT_CULL_DISTANCE + 10);
    const chunkGroup = parent.children.find((group) => group.name === `chunk:${chunk00.id}`)!;
    expect(chunkGroup.visible).toBe(false);
    expect(Float32Array.from((parent.getObjectByName(CHAIN_SOURCE_ID)! as THREE.InstancedMesh).instanceMatrix.array as Float32Array))
      .toEqual(matricesBefore);
    stepAt(30);
    expect(chunkGroup.visible).toBe(true);
    runtime.dispose();
  });

  it('查看器切档策略与编辑器 InstancedPool 逐步等价（同一策略的行为锁）', () => {
    const { cache } = chainCache();
    const snapshot = buildSnapshot(chainProject(), cache);
    const manifest = parseManifest(JSON.parse(snapshot.manifest));

    // 编辑器侧：同 scatter 输入经同一 buildChunkGrid 组块进 InstancedPool。
    const scatterInputs = cache.get(CHAIN_OWNER)!.artifacts
      .filter((artifact): artifact is GeneratedArtifact & ChunkSourceInput => artifact.scatter === true)
      .map((artifact) => ({
        id: artifact.id,
        assetId: artifact.assetId!,
        preset: artifact.preset!,
        lods: artifact.lods!,
        instances: artifact.instances!,
      }));
    const editorParent = new THREE.Group();
    const pool = new InstancedPool();
    pool.sync(CHAIN_OWNER, buildChunkGrid(scatterInputs, manifest.lodStrategy.chunkCellSize), editorParent);

    // 查看器侧：快照加载重建的块进 ViewerChunkRuntime（lodStrategy 驱动）。
    const viewerParent = new THREE.Group();
    const runtime = new ViewerChunkRuntime(manifest.lodStrategy);
    const viewerChunks = loadViewerChunks(manifest, snapshot.files);
    for (const chunk of viewerChunks) runtime.add(chunk, viewerParent);

    const editorMesh = () => pool.meshesOf(CHAIN_OWNER)
      .find((mesh) => mesh.userData.sourceId === CHAIN_SOURCE_ID)!;
    const viewerMesh = () => viewerParent.getObjectByName(CHAIN_SOURCE_ID)! as THREE.InstancedMesh;

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 2000);
    const viewerChunk00 = viewerChunks.find((chunk) => chunk.id === 'region:r-chain/0:0')!;
    const center = new THREE.Vector3(...viewerChunk00.center);
    // 编辑器 chunk 与查看器 chunk 同源（同一 buildChunkGrid 输出），距离逐位一致。
    const stepAt = (surfaceDistance: number) => {
      camera.position.copy(center).add(new THREE.Vector3(0, 0, viewerChunk00.radius + surfaceDistance));
      camera.lookAt(center);
      camera.updateMatrixWorld();
      camera.updateProjectionMatrix();
      pool.update(camera);
      runtime.update(camera);
    };
    for (const distance of [30, 40, 50, 36, 30, 90, 50, 130, 200]) {
      stepAt(distance);
      expect(viewerMesh().userData.level, `表面距离 ${distance}m`).toBe(editorMesh().userData.level);
    }
    pool.dispose();
    runtime.dispose();
  });

  // 查看器按 manifest 的 lodStrategy 裁剪（模板不改）：500×500 的快照里，场地中心离默认机位约
  // 613 m，旧的常量 400 会让初始帧把这块裁掉。这里关掉随相机的裁剪保底，只验 manifest 半径本身（保底另有一条）。
  it('裁剪距离联动在查看器运行时生效：500×500 的 manifest 半径下 613 m 与最远角处的块不裁，越出半径才裁', () => {
    const { cache } = chainCache();
    const project = chainProject();
    project.site = { width: 500, depth: 500 };
    const snapshot = buildSnapshot(project, cache);
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    expect(manifest.lodStrategy.cullDistance).toBeCloseTo(1885.618, 2);

    const runtime = new ViewerChunkRuntime(manifest.lodStrategy, { cameraCullFloor: false });
    const parent = new THREE.Group();
    const viewerChunks = loadViewerChunks(manifest, snapshot.files);
    for (const chunk of viewerChunks) runtime.add(chunk, parent);
    const chunk00 = viewerChunks.find((chunk) => chunk.id === 'region:r-chain/0:0')!;
    const chunkGroup = parent.children.find((group) => group.name === `chunk:${chunk00.id}`)!;
    const center = new THREE.Vector3(...chunk00.center);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 5000);
    const stepAt = (surfaceDistance: number) => {
      camera.position.copy(center).add(new THREE.Vector3(0, 0, chunk00.radius + surfaceDistance));
      camera.lookAt(center);
      camera.updateMatrixWorld();
      camera.updateProjectionMatrix();
      runtime.update(camera);
    };

    // 场地中心离默认机位约 613 m：超出旧的 400，在联动后的半径之内。
    stepAt(613.4);
    expect(chunkGroup.visible).toBe(true);
    expect(runtime.stats().distanceCulledChunks).toBe(0);
    // 默认机位到场地最远角的距离（约 960.8 m）处仍不裁；越出联动半径才裁。
    stepAt(960.8);
    expect(chunkGroup.visible).toBe(true);
    expect(runtime.stats().distanceCulledChunks).toBe(0);
    stepAt(manifest.lodStrategy.cullDistance + 10);
    expect(chunkGroup.visible).toBe(false);
    expect(runtime.stats().distanceCulledChunks).toBeGreaterThan(0);
    stepAt(30);
    expect(chunkGroup.visible).toBe(true);
    runtime.dispose();
  });

  // 随相机的裁剪保底（查看器侧）：查看器运行时缺省打开（开关在代码里，不进 manifest），与编辑器实例池同一算式。
  // 四段机位与编辑器实例池逐位对齐：500×500 默认机位、场地改成 120×90 机位不动、相机 3 公里外、旧工程 53 米机位。
  it('查看器分块运行时的随相机裁剪保底：关着时逐位不变；开着时四段机位与编辑器实例池逐位对齐', () => {
    const { cache } = chainCache();
    const snapshot = buildSnapshot(chainProject(), cache);
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    // manifest 格式不变：lodStrategy 仍是这四个字段，保底的开关不在里面。
    expect(Object.keys(manifest.lodStrategy).sort())
      .toEqual(['chunkCellSize', 'cullDistance', 'hysteresisFactor', 'levelEnterDistances']);
    expect(VIEWER_CAMERA_CULL_FLOOR_FACTOR).toBe(CAMERA_CULL_FLOOR_FACTOR);

    // 夹具取链上第一块的实例源（真香樟，按实含档）；每个探针块只放一个实例。
    const template = manifest.chunks[0]!.sources[0]!;
    const lods = Object.fromEntries(template.levels.map(({ level, geometryId }) => [
      level, readGeometry(manifest, geometryId, snapshot.files),
    ])) as Partial<Record<'high' | 'mid' | 'low', GeometryData>>;
    const geometries = Object.fromEntries(template.levels.map(({ level, geometryId }) => [
      level, geometryDataToBuffer(readGeometry(manifest, geometryId, snapshot.files)),
    ])) as Partial<Record<'high' | 'mid' | 'low', THREE.BufferGeometry>>;

    const POSE_500: readonly [number, number, number] = computeSiteCameraPose({ width: 500, depth: 500 }).position;
    const POSE_LEGACY: readonly [number, number, number] = [32, 28, 32];
    /** 机位沿「原点 → 机位」挪到离原点 distance 米处（方向不变）。 */
    const scaled = (position: readonly [number, number, number], distance: number): readonly [number, number, number] => {
      const length = Math.hypot(position[0], position[1], position[2]);
      return [
        position[0] * distance / length, position[1] * distance / length, position[2] * distance / length,
      ];
    };
    /** 地面上的点：从机位水平望向原点的方向上、离相机的三维距离为 distance（可越过原点）。 */
    const groundAhead = (position: readonly [number, number, number], distance: number): [number, number] => {
      const flat = Math.hypot(position[0], position[2]);
      const reach = Math.sqrt(distance * distance - position[1] * position[1]);
      return [position[0] * (1 - reach / flat), position[2] * (1 - reach / flat)];
    };
    const farCamera = scaled(POSE_500, 3000);
    // 探针块用真香樟几何，块包围球半径有几米：阈值两侧的探针各留 20 m 上下的余量。
    const points: Record<string, [number, number]> = {
      origin: [0, 0],
      'corner-120x90': [-58, -43],
      'corner-500x500': [-248, -248],
      'pose500-1850': groundAhead(POSE_500, 1850),
      'pose500-1920': groundAhead(POSE_500, 1920),
      'pose500-780': groundAhead(POSE_500, 780),
      'pose500-815': groundAhead(POSE_500, 815),
      'far-3860': groundAhead(farCamera, 3860),
      'far-3940': groundAhead(farCamera, 3940),
      'legacy-380': groundAhead(POSE_LEGACY, 380),
      'legacy-420': groundAhead(POSE_LEGACY, 420),
    };

    /**
     * 一个探针一块：编辑器实例池与查看器运行时各建一份同球心同半径的块（池那侧经 buildChunkGrid），
     * 只比距离裁剪的判定（distanceCulledChunks），不掺视锥。查看器那侧按 viewerOptions 建（缺省＝保底开）。
     */
    const build = (point: [number, number], cullDistance: number, viewerOptions?: ViewerChunkOptions) => {
      const [x, z] = point;
      const sourceId = `probe:${x}:${z}`;
      const pool = new InstancedPool({
        cullDistance,
        cameraCullFloorFactor: viewerOptions?.cameraCullFloor === false ? undefined : CAMERA_CULL_FLOOR_FACTOR,
      });
      const chunk = buildChunkGrid([{
        id: sourceId, assetId: template.assetId, preset: template.preset, lods, instances: matricesAt([x, 0, z]),
      }], manifest.lodStrategy.chunkCellSize)[0]!;
      pool.sync(CHAIN_OWNER, [chunk], new THREE.Group());
      const runtime = new ViewerChunkRuntime({ ...manifest.lodStrategy, cullDistance }, viewerOptions);
      runtime.add({
        id: sourceId,
        center: chunk.center,
        radius: chunk.radius,
        sources: [{
          sourceId, assetId: template.assetId, preset: template.preset, geometries, matrices: chunk.sources[0]!.matrices,
        }],
      }, new THREE.Group());
      const surface = (position: readonly [number, number, number]) => Math.hypot(
        chunk.center[0] - position[0], chunk.center[1] - position[1], chunk.center[2] - position[2],
      ) - chunk.radius;
      return {
        pool, runtime, surface,
        update: (position: readonly [number, number, number]) => {
          const camera = new THREE.PerspectiveCamera(170, 1, 0.1, 10_000);
          camera.position.set(position[0], position[1], position[2]);
          camera.lookAt(0, 0, 0);
          pool.update(camera);
          runtime.update(camera);
        },
        dispose: () => {
          pool.dispose();
          runtime.dispose();
        },
      };
    };

    type Step = {
      label: string;
      site: { width: number; depth: number };
      position: readonly [number, number, number];
      /** 这段机位下实际生效的半径（米）：exact＝与给定值逐位相等，否则约等于。 */
      radius: number;
      exact: boolean;
      /** 这段机位下必须可见／必须被裁的探针块（点名核对；全部探针另按算式逐一核对）。 */
      visible: readonly string[];
      hidden: readonly string[];
      /** some＝这段机位下确有「关着保底被裁、开着保底可见」的块；none＝保底不改变任何判定。 */
      rescued: 'some' | 'none';
    };
    const steps: Step[] = [
      {
        label: '500×500 默认机位（约 613 米）', site: { width: 500, depth: 500 }, position: POSE_500,
        radius: siteCullDistance({ width: 500, depth: 500 }), exact: true,
        visible: ['origin', 'corner-120x90', 'corner-500x500', 'pose500-1850'], hidden: ['pose500-1920'], rescued: 'none',
      },
      {
        label: '场地改成 120×90、机位不动', site: { width: 120, depth: 90 }, position: POSE_500,
        radius: 797, exact: false,
        visible: ['origin', 'corner-120x90', 'pose500-780'], hidden: ['corner-500x500', 'pose500-815'], rescued: 'some',
      },
      {
        label: '相机在 3 公里外', site: { width: 500, depth: 500 }, position: farCamera,
        radius: 3900, exact: false,
        visible: ['corner-500x500', 'far-3860'], hidden: ['far-3940'], rescued: 'some',
      },
      {
        label: '旧工程 53 米机位', site: { width: 120, depth: 90 }, position: POSE_LEGACY,
        radius: DEFAULT_CULL_DISTANCE, exact: true,
        visible: ['legacy-380'], hidden: ['legacy-420'], rescued: 'none',
      },
    ];
    for (const step of steps) {
      const siteRadius = siteCullDistance(step.site);
      const on = Object.entries(points).map(([id, point]) => ({ id, rig: build(point, siteRadius) }));
      const off = Object.entries(points).map(([id, point]) => ({ id, rig: build(point, siteRadius, { cameraCullFloor: false }) }));
      for (const { rig } of [...on, ...off]) rig.update(step.position);

      // 开着保底：查看器与编辑器实例池实际生效的半径逐位相同（同一算式、同一系数），每块的判定相同，
      // 且与按算式独立算出的结果一致：半径＝max(场地半径, 1.3 × 相机到原点的距离)，表面距离超出半径才裁。
      const oracleRadius = Math.max(siteRadius, 1.3 * Math.hypot(...step.position));
      for (const { id, rig } of on) {
        expect(rig.runtime.effectiveCullDistance, `${step.label}／${id} 两侧半径逐位相同`)
          .toBe(rig.pool.effectiveCullDistance);
        const radius = rig.runtime.effectiveCullDistance;
        expect(radius, step.label).toBeCloseTo(oracleRadius, 6);
        if (step.exact) expect(radius, step.label).toBe(step.radius);
        else expect(radius, step.label).toBeCloseTo(step.radius, 0);
        const expectedVisible = rig.surface(step.position) <= oracleRadius ? 1 : 0;
        expect(1 - rig.runtime.stats().distanceCulledChunks, `${step.label}／${id} 查看器`).toBe(expectedVisible);
        expect(1 - rig.pool.stats().distanceCulledChunks, `${step.label}／${id} 编辑器实例池`).toBe(expectedVisible);
        if (step.visible.includes(id)) {
          expect(expectedVisible, `${step.label}／${id} 应可见`).toBe(1);
        }
        if (step.hidden.includes(id)) {
          expect(expectedVisible, `${step.label}／${id} 应被裁`).toBe(0);
        }
      }
      // 关着保底：实际生效的半径就是 manifest 的 cullDistance 本身，判定与「表面距离 > cullDistance 才裁」逐位相同。
      for (const { id, rig } of off) {
        expect(rig.runtime.effectiveCullDistance, `${step.label}／${id}`).toBe(siteRadius);
        expect(rig.pool.effectiveCullDistance, `${step.label}／${id}`).toBe(siteRadius);
        expect(rig.runtime.stats().distanceCulledChunks, `${step.label}／${id} 关着保底的查看器`)
          .toBe(rig.surface(step.position) > siteRadius ? 1 : 0);
        expect(rig.pool.stats().distanceCulledChunks, `${step.label}／${id} 关着保底的编辑器实例池`)
          .toBe(rig.runtime.stats().distanceCulledChunks);
      }
      const rescuedCount = on.filter(({ id, rig }) =>
        rig.runtime.stats().distanceCulledChunks === 0
        && off.find((entry) => entry.id === id)!.rig.runtime.stats().distanceCulledChunks === 1).length;
      if (step.rescued === 'some') {
        expect(rescuedCount, `${step.label} 应有靠保底才可见的块`).toBeGreaterThan(0);
      } else {
        expect(rescuedCount, `${step.label} 保底不改变任何判定`).toBe(0);
      }
      for (const { rig } of [...on, ...off]) rig.dispose();
    }
  });

  it('resolveViewerLevel 缺档就近向较高质量档回退与编辑器规则全组合等价', () => {
    for (const available of [
      ['high'], ['mid'], ['low'], ['high', 'mid'], ['high', 'low'], ['mid', 'low'], ['high', 'mid', 'low'],
    ] as const) {
      for (const target of ['high', 'mid', 'low'] as const) {
        expect(resolveViewerLevel([...available], target))
          .toBe(resolveRenderLevel([...available], target));
      }
    }
    expect(resolveViewerLevel(['mid'], 'high')).toBe('mid');
    expect(resolveViewerLevel(['high', 'low'], 'mid')).toBe('high');
    expect(resolveViewerLevel(['low'], 'high')).toBe('low');
  });
});

describe('Task 13 技术卫生：道路网络 owner 自检与多图层落位', () => {
  /** 单 owner 独立缓存（自定义 owner/artifacts 组合的自检用例）。 */
  function singleOwnerCache(owner: OwnerRef, artifacts: GeneratedArtifact[]): ArtifactCache {
    const ledger = new TaskLedger();
    const cache = new ArtifactCache(ledger);
    ledger.begin(owner, 't-single', 1);
    cache.accept({
      type: 'result', taskId: 't-single', owner, sourceRevision: 1, artifacts, elapsedMs: 1,
    });
    return cache;
  }

  /** 与既有道路 p1（y=0）不连通的第二条道路（y=60），可指定图层。 */
  function secondRoad(layerId: string) {
    return {
      id: 'p2',
      kind: 'path' as const,
      points: [
        { x: -5, y: 60 },
        { x: 5, y: 60 },
      ],
      category: 'road' as const,
      preset: 'permeable-paver' as const,
      params: { width: 2 },
      seed: 12,
      layerId,
    };
  }

  it('缓存含项目已不存在的道路网络分量时构建前显式报错（不静默落 paths[0] 图层）', () => {
    const project = projectFixture();
    // 道路合并/分离/删除后消亡的旧分量 owner（当前项目只剩分量 road:p1）。
    const stale: OwnerRef = { kind: 'path-network', id: 'road:p1+p2' };
    const cache = singleOwnerCache(stale, roadArtifacts());
    expect(() => buildSnapshot(project, cache)).toThrow(/road:p1\+p2/);
  });

  it('项目中没有道路时缓存的道路网络 owner 显式报错（携带具体 owner id）', () => {
    const project = projectFixture();
    project.paths = [];
    const cache = singleOwnerCache({ kind: 'path-network', id: 'road:p1' }, roadArtifacts());
    expect(() => buildSnapshot(project, cache)).toThrow(/road:p1/);
  });

  it('两个不连通道路网络按各自分量成员的 layerId 落显隐（消除 paths[0] 单图层假设）', () => {
    const project = projectFixture();
    project.paths.push(secondRoad('layer-assets'));
    const ledger = new TaskLedger();
    const cache = new ArtifactCache(ledger);
    for (const [owner, taskId] of [
      [{ kind: 'path-network', id: 'road:p1' }, 't-p1'],
      [{ kind: 'path-network', id: 'road:p2' }, 't-p2'],
    ] as Array<[OwnerRef, string]>) {
      ledger.begin(owner, taskId, 1);
      cache.accept({
        type: 'result', taskId, owner, sourceRevision: 1, artifacts: roadArtifacts(), elapsedMs: 1,
      });
    }
    const manifest = parseManifest(JSON.parse(buildSnapshot(project, cache).manifest));
    // paths[0]（p1）在 layer-paths：若无按分量解析，p2 的 batch 会错拿 paths[0] 的图层。
    expect(manifest.batches.find((batch) => batch.id === 'path-network:road:p1/road-network:paving')!.layerId)
      .toBe('layer-paths');
    expect(manifest.batches.find((batch) => batch.id === 'path-network:road:p2/road-network:paving')!.layerId)
      .toBe('layer-assets');
  });

  it('同一连通分量内道路 layerId 不一致时快照导出显式报错（单一 layerId 不冒充）', () => {
    const project = projectFixture();
    // 与 p1 相交于原点的纵向道路（分量成员合并为 road:p1+p3），落在另一图层。
    project.paths.push({
      id: 'p3',
      kind: 'path',
      points: [
        { x: 0, y: -10 },
        { x: 0, y: 10 },
      ],
      category: 'road',
      preset: 'permeable-paver',
      params: { width: 2 },
      seed: 13,
      layerId: 'layer-regions',
    });
    const cache = singleOwnerCache({ kind: 'path-network', id: 'road:p1+p3' }, roadArtifacts());
    expect(() => buildSnapshot(project, cache)).toThrow(/跨多图层/);
  });

  it('围墙/绿篱逐条 owner 按各自路径的 layerId 落显隐（三族 owner 全部经自检回查）', () => {
    const project = projectFixture();
    project.paths.push(
      {
        id: 'w1', kind: 'path',
        points: [{ x: 0, y: 30 }, { x: 6, y: 30 }],
        category: 'wall', preset: 'solid-wall', params: { width: 0.24, height: 2.2 },
        seed: 31, layerId: 'layer-paths',
      },
      {
        id: 'h1', kind: 'path',
        points: [{ x: 0, y: 40 }, { x: 6, y: 40 }],
        category: 'hedge', preset: 'organic-band', params: { width: 0.5, height: 0.9, density: 1 },
        seed: 32, layerId: 'layer-regions',
      },
    );
    const ledger = new TaskLedger();
    const cache = new ArtifactCache(ledger);
    for (const [owner, taskId] of [
      [{ kind: 'path-network', id: 'wall:w1' }, 't-w1'],
      [{ kind: 'path-network', id: 'hedge:h1' }, 't-h1'],
    ] as Array<[OwnerRef, string]>) {
      ledger.begin(owner, taskId, 1);
      cache.accept({
        type: 'result', taskId, owner, sourceRevision: 1, artifacts: roadArtifacts(), elapsedMs: 1,
      });
    }
    const manifest = parseManifest(JSON.parse(buildSnapshot(project, cache).manifest));
    expect(manifest.batches.find((batch) => batch.id === 'path-network:wall:w1/road-network:paving')!.layerId)
      .toBe('layer-paths');
    expect(manifest.batches.find((batch) => batch.id === 'path-network:hedge:h1/road-network:paving')!.layerId)
      .toBe('layer-regions');
    // 墙/篱删除后的遗留缓存 owner 同样显式报错（不静默落 paths[0] 图层）。
    project.paths = project.paths.filter((path) => path.id !== 'h1');
    expect(() => buildSnapshot(project, cache)).toThrow(/hedge:h1/);
  });
});

describe('Task 13 技术卫生：REFERENCE_LAYER_ID 单源', () => {
  it('两模块同源引用：场景树底图节点与快照图层过滤消费同一 domain/project 常量', () => {
    const project = projectFixture();
    // 单源声明面：默认项目的参考底图层即该常量（createDefaultProject 同源消费）。
    expect(project.layers.some((layer) => layer.id === REFERENCE_LAYER_ID)).toBe(true);
    // 模块一（sceneTree）：底图节点挂在 REFERENCE_LAYER_ID 图层分组下，
    // 节点自身 layerId 同源（若模块漂移为私有字面量，此断言即红）。
    const referenceLayer = buildSceneTree(project)
      .find((node) => node.id === REFERENCE_LAYER_ID)!;
    const referenceChildren = referenceLayer.children!;
    expect(referenceChildren).toHaveLength(1);
    const referenceNode = referenceChildren[0]!;
    expect(referenceNode.kind).toBe('reference-image');
    expect(referenceNode.layerId).toBe(REFERENCE_LAYER_ID);
    // 模块二（snapshotBuilder）：manifest 图层清单排除该常量标记的图层
    // （底图只在编辑器层，不进查看器快照——若快照侧漂移为私有字面量，
    // 实际底图层会漏排除、此断言即红）。
    const manifest = parseManifest(JSON.parse(buildSnapshot(project, cacheFixture().cache).manifest));
    expect(manifest.layers.some((layer) => layer.id === REFERENCE_LAYER_ID)).toBe(false);
  });
});

describe('快照验收证据', () => {
  it('记录 manifest 示例到验收目录（stage1 既有示例 + stage2 v2 分块示例）', () => {
    const exampleUrl = new URL('../../docs/acceptance/stage1/snapshot-manifest.json', import.meta.url);
    const examplePath = fileURLToPath(exampleUrl);
    mkdirSync(fileURLToPath(new URL('.', exampleUrl)), { recursive: true });
    const manifest = buildFixtureSnapshot().manifest;
    writeFileSync(examplePath, manifest);
    const recorded: Record<string, unknown> = JSON.parse(readFileSync(examplePath, 'utf8'));
    expect(parseManifest(recorded)).toBeDefined();
    expect(recorded.referenceImage).toBeUndefined();
    expect(recorded.assetLibraryVersion).toBeUndefined();

    const v2Url = new URL('../../docs/acceptance/stage2/snapshot-manifest-v2.json', import.meta.url);
    const v2Path = fileURLToPath(v2Url);
    mkdirSync(fileURLToPath(new URL('.', v2Url)), { recursive: true });
    writeFileSync(v2Path, manifest);
    const v2Recorded: Record<string, unknown> = JSON.parse(readFileSync(v2Path, 'utf8'));
    expect(v2Recorded.version).toBe(2);
    expect(Array.isArray(v2Recorded.chunks)).toBe(true);
    expect(parseManifest(v2Recorded)).toBeDefined();
  });
});
