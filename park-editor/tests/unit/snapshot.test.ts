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
import { createDefaultProject, REFERENCE_LAYER_ID, type ParkProject, type Region } from '../../src/domain/project';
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
  DEFAULT_CULL_DISTANCE,
  DEFAULT_HYSTERESIS_FACTOR,
  DEFAULT_LEVEL_ENTER_DISTANCES,
  InstancedPool,
  resolveRenderLevel,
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
import { ViewerChunkRuntime, resolveViewerLevel } from '../../src/snapshot/viewerChunks';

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

    // 查看器分块运行时（快照 lodStrategy 驱动＝同一策略）。
    const runtime = new ViewerChunkRuntime(manifest.lodStrategy);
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
