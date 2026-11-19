import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type {
  GeneratedArtifact,
  GenerateSuccess,
  GeometryData,
  OwnerRef,
} from '../../src/domain/generation';
import { createDefaultProject, type ParkProject, type Region } from '../../src/domain/project';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { TaskLedger } from '../../src/generation/taskLedger';
import { parseManifest, readGeometry, readInstances } from '../../src/snapshot/manifest';
import { buildSnapshot } from '../../src/snapshot/snapshotBuilder';

/** 两个花坛 owner 共享的同一形态 plant artifact（同 assetId/preset/level/seed ⇒ 同 ID）。 */
const PLANT_ARTIFACT_ID = 'plant:asset_herb_miscanthus:default:mid:12345';
const CAMPHOR_ARTIFACT_ID = 'plant:asset_tree_camphor:default:high:24680';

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
      level: 'mid',
      geometry: plantGeometry(),
      instances,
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
    level: 'high',
    geometry: treeGeometry(),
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
  accept({ kind: 'path-network', id: 'main' }, 't-road', roadArtifacts());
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
const findGeometry = (value: Record<string, unknown>, id: string) =>
  geometriesOf(value).find((geometry) => geometry.id === id)!;
const findBatch = (value: Record<string, unknown>, id: string) =>
  batchesOf(value).find((batch) => batch.id === id)!;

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
  });

  it('两个花坛共享同一 plant artifact：只有一份几何、两个实例 batch 且矩阵互不覆盖', () => {
    const snapshot = buildFixtureSnapshot();
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    expect(manifest.geometries.filter((geometry) => geometry.id === PLANT_ARTIFACT_ID)).toHaveLength(1);
    const sharing = manifest.batches.filter((batch) => batch.geometryId === PLANT_ARTIFACT_ID);
    expect(sharing.map((batch) => batch.id)).toEqual([
      `region:r1/${PLANT_ARTIFACT_ID}`,
      `region:r2/${PLANT_ARTIFACT_ID}`,
    ]);
    const r1 = readInstances(manifest, `region:r1/${PLANT_ARTIFACT_ID}`, snapshot.files);
    const r2 = readInstances(manifest, `region:r2/${PLANT_ARTIFACT_ID}`, snapshot.files);
    expect(r1).toEqual(matrices(1, 2));
    expect(r2).toEqual(matrices(10, 20));
    expect(r1).not.toEqual(r2);
  });

  it('按几何 ID、属性名、batch ID 稳定排序', () => {
    const manifest = parseManifest(JSON.parse(buildFixtureSnapshot().manifest));
    const geometryIds = manifest.geometries.map((geometry) => geometry.id);
    expect(geometryIds).toEqual([...geometryIds].sort());
    for (const geometry of manifest.geometries) {
      const names = Object.keys(geometry.attributes);
      expect(names).toEqual([...names].sort());
    }
    const batchIds = manifest.batches.map((batch) => batch.id);
    expect(batchIds).toEqual([...batchIds].sort());
  });

  it('无实例的土壤/边缘/路面/路缘 batch 不写实例矩阵（查看器按单位矩阵渲染）', () => {
    const manifest = parseManifest(JSON.parse(buildFixtureSnapshot().manifest));
    expect(manifest.batches.find((batch) => batch.id === 'region:r1/flowerbed:r1:soil')!.instances)
      .toBeUndefined();
    expect(manifest.batches.find((batch) => batch.id === 'region:r1/flowerbed:r1:border')!.instances)
      .toBeUndefined();
    expect(manifest.batches.find((batch) => batch.id === 'region:r2/flowerbed:r2:soil')!.instances)
      .toBeUndefined();
    expect(manifest.batches.find((batch) => batch.id === 'path-network:main/road-network:paving')!.instances)
      .toBeUndefined();
    expect(manifest.batches.find((batch) => batch.id === 'path-network:main/road-network:curb')!.instances)
      .toBeUndefined();
  });

  it('batch 携带 owner 图层与材质描述符，阶段 1 只写实际使用的 LOD 档', () => {
    const manifest = parseManifest(JSON.parse(buildFixtureSnapshot().manifest));
    const plant = manifest.batches.find((batch) => batch.id === `region:r1/${PLANT_ARTIFACT_ID}`)!;
    expect(plant.layerId).toBe('layer-regions');
    expect(plant.material).toEqual({
      id: PLANT_ARTIFACT_ID,
      role: 'plant',
      assetId: 'asset_herb_miscanthus',
      preset: 'default',
      level: 'mid',
    });
    const tree = manifest.batches.find((batch) => batch.id === `asset:a1/${CAMPHOR_ARTIFACT_ID}`)!;
    expect(tree.layerId).toBe('layer-assets');
    expect(tree.material).toEqual({
      id: CAMPHOR_ARTIFACT_ID,
      role: 'plant',
      assetId: 'asset_tree_camphor',
      preset: 'default',
      level: 'high',
    });
    const soil = manifest.batches.find((batch) => batch.id === 'region:r1/flowerbed:r1:soil')!;
    expect(soil.material).toEqual({ id: 'flowerbed:r1:soil', role: 'soil' });
    const paving = manifest.batches.find((batch) => batch.id === 'path-network:main/road-network:paving')!;
    expect(paving.layerId).toBe('layer-paths');
    expect(paving.material).toEqual({ id: 'road-network:paving', role: 'paving' });
    for (const geometry of manifest.geometries) {
      if (geometry.level) expect(['high', 'mid']).toContain(geometry.level);
    }
  });

  it('arrayType 与 bytesPerElement 来自真实数组且路径按规则编码', () => {
    const snapshot = buildFixtureSnapshot();
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    const shared = manifest.geometries.find((geometry) => geometry.id === PLANT_ARTIFACT_ID)!;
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
    const encoded = encodeURIComponent(PLANT_ARTIFACT_ID);
    expect(shared.attributes.aCardIndex.file).toBe(`geometries/${encoded}/aCardIndex.bin`);
    expect(shared.index!.file).toBe(`geometries/${encoded}/index.bin`);
    const batch = manifest.batches.find((candidate) => candidate.id === `region:r1/${PLANT_ARTIFACT_ID}`)!;
    expect(batch.instances!.file).toBe(`instances/${encodeURIComponent(batch.id)}.bin`);
    expect(batch.instances).toMatchObject({ arrayType: 'Float32Array', bytesPerElement: 4, count: 2, stride: 16 });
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

  it('readGeometry 纯数据往返：所有几何逐位还原', () => {
    const { cache, artifactsById } = cacheFixture();
    const snapshot = buildSnapshot(projectFixture(), cache);
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    for (const [id, artifact] of artifactsById) {
      const data = readGeometry(manifest, id, snapshot.files);
      expect(data).toEqual({
        attributes: artifact.geometry.attributes,
        index: artifact.geometry.index,
        groups: artifact.geometry.groups,
        bounds: artifact.geometry.bounds,
      });
    }
    expect(() => readGeometry(manifest, 'ghost-geometry', snapshot.files)).toThrow('不存在的几何');
  });
});

describe('parseManifest 完整性校验', () => {
  it('format / version / endian 篡改明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      value.format = 'other-format';
    }))).toThrow('快照格式');
    expect(() => parseManifest(tampered((value) => {
      value.version = 2;
    }))).toThrow('不支持的快照格式版本');
    expect(() => parseManifest(tampered((value) => {
      value.endian = 'big';
    }))).toThrow('字节序');
  });

  it('批引用不存在的几何或未声明图层时明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      findBatch(value, `region:r1/${PLANT_ARTIFACT_ID}`).geometryId = 'ghost-geometry';
    }))).toThrow('不存在的几何');
    expect(() => parseManifest(tampered((value) => {
      findBatch(value, `region:r1/${PLANT_ARTIFACT_ID}`).layerId = 'layer-ghost';
    }))).toThrow('图层');
  });

  it('实例矩阵 stride 篡改明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      const batch = findBatch(value, `region:r1/${PLANT_ARTIFACT_ID}`);
      (batch.instances as Record<string, unknown>).stride = 12;
    }))).toThrow('stride');
  });

  it('arrayType 超出白名单或 bytesPerElement 与类型不一致时明确报错', () => {
    expect(() => parseManifest(tampered((value) => {
      attributesOf(findGeometry(value, PLANT_ARTIFACT_ID)).position!.arrayType = 'Int8Array';
    }))).toThrow('arrayType');
    expect(() => parseManifest(tampered((value) => {
      attributesOf(findGeometry(value, PLANT_ARTIFACT_ID)).position!.bytesPerElement = 2;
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
        attributesOf(findGeometry(value, PLANT_ARTIFACT_ID)).position!.file = evil;
      })), evil).toThrow('非法的快照文件路径');
    }
    expect(() => parseManifest(tampered((value) => {
      const batch = findBatch(value, `region:r1/${PLANT_ARTIFACT_ID}`);
      (batch.instances as Record<string, unknown>).file = 'instances/../../secret.bin';
    }))).toThrow('非法的快照文件路径');
  });

  it('二进制长度不符或缺失文件时读取器明确报错', () => {
    const snapshot = buildFixtureSnapshot();
    const manifest = parseManifest(JSON.parse(snapshot.manifest));
    const geometry = manifest.geometries.find((entry) => entry.id === PLANT_ARTIFACT_ID)!;
    const positionFile = geometry.attributes.position!.file;
    const truncated = { ...snapshot.files, [positionFile]: snapshot.files[positionFile]!.slice(0, 7) };
    expect(() => readGeometry(manifest, PLANT_ARTIFACT_ID, truncated)).toThrow('长度');
    const missing = { ...snapshot.files };
    delete missing[positionFile];
    expect(() => readGeometry(manifest, PLANT_ARTIFACT_ID, missing)).toThrow('缺少二进制文件');

    const batch = manifest.batches.find((entry) => entry.id === `region:r1/${PLANT_ARTIFACT_ID}`)!;
    const instanceFile = batch.instances!.file;
    const badInstances = { ...snapshot.files, [instanceFile]: snapshot.files[instanceFile]!.slice(0, 16) };
    expect(() => readInstances(manifest, `region:r1/${PLANT_ARTIFACT_ID}`, badInstances)).toThrow('长度');
    expect(() => readInstances(manifest, 'region:r1/flowerbed:r1:soil', snapshot.files)).toThrow('实例矩阵');
  });
});

describe('快照验收证据', () => {
  it('记录 manifest 示例到验收目录', () => {
    const exampleUrl = new URL('../../docs/acceptance/stage1/snapshot-manifest.json', import.meta.url);
    const examplePath = fileURLToPath(exampleUrl);
    mkdirSync(fileURLToPath(new URL('.', exampleUrl)), { recursive: true });
    const manifest = buildFixtureSnapshot().manifest;
    writeFileSync(examplePath, manifest);
    const recorded: Record<string, unknown> = JSON.parse(readFileSync(examplePath, 'utf8'));
    expect(parseManifest(recorded)).toBeDefined();
    expect(recorded.referenceImage).toBeUndefined();
    expect(recorded.assetLibraryVersion).toBeUndefined();
  });
});
