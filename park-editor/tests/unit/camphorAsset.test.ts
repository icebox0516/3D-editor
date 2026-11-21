import * as THREE from 'three';
import { beforeEach, describe, expect, it } from 'vitest';
import type { GeneratedArtifact, GenerateSuccess, OwnerRef, SingleGeometryArtifact } from '../../src/domain/generation';
import { createDefaultProject, type AssetInstance } from '../../src/domain/project';
import { ASSET_CATALOG, availableLevelsOf, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry, buildAssetLods } from '../../src/assets/geometryRegistry';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import { materialClock } from '../../src/assets/materialClock';
import { TaskLedger } from '../../src/generation/taskLedger';
import { ArtifactCache } from '../../src/generation/artifactCache';
import { useEditorStore } from '../../src/state/editorStore';
import { mulberry32 } from '../../src/assets/legacy/core/random';
import { CAMPHOR_SHAPE_PROFILES } from '../../src/assets/legacy/tree/camphor/camphorShapeProfile';
import { buildCamphorGeometry } from '../../src/assets/legacy/tree/camphor/camphorGeometry';

const camphorRequest = {
  assetId: 'asset_tree_camphor' as const,
  preset: 'default' as const,
  level: 'high' as const,
  seed: 24680,
};

function horizontalWidth(artifact: SingleGeometryArtifact): number {
  const { min, max } = artifact.geometry.bounds;
  return Math.max(max[0] - min[0], max[2] - min[2]);
}

describe('camphor geometry migration', () => {
  it('catalog fixes the camphor at default preset and high level', () => {
    const entry = ASSET_CATALOG.find((item) => item.id === 'asset_tree_camphor')!;
    expect(entry.label).toBe('香樟');
    expect(entry.presets).toEqual(['default']);
    expect(entry.level).toBe('high');
  });

  it('builds a grounded camphor within the Stage 1 size envelope', () => {
    const tree = buildAssetGeometry(camphorRequest);
    expect(tree.geometry.bounds.min[1]).toBeCloseTo(0, 5);
    const height = tree.geometry.bounds.max[1] - tree.geometry.bounds.min[1];
    const width = horizontalWidth(tree);
    expect(height).toBeGreaterThanOrEqual(7.41);
    expect(height).toBeLessThanOrEqual(9.32);
    expect(width).toBeGreaterThanOrEqual(5.09);
    expect(width).toBeLessThanOrEqual(7.96);
  });

  it('is deterministic with two material groups (bark / leaf)', () => {
    const first = buildAssetGeometry(camphorRequest);
    const second = buildAssetGeometry(camphorRequest);
    expect(first.geometry.attributes.position.array).toEqual(second.geometry.attributes.position.array);
    expect(first.id).toBe(`plant:asset_tree_camphor:default:high:${camphorRequest.seed}`);
    expect(first.role).toBe('plant');
    expect(first.geometry.groups).toHaveLength(2);
  });

  it('routes morph seeds to the matching camphor profile slot', () => {
    const seed = morphSeedOf('asset_tree_camphor', 4);
    const routed = buildAssetGeometry({ ...camphorRequest, seed });
    const direct = buildCamphorGeometry(mulberry32(seed), CAMPHOR_SHAPE_PROFILES[4]!, 'high');
    direct.geometry.computeBoundingBox();
    expect(routed.geometry.attributes.position.array).toEqual(
      (direct.geometry.getAttribute('position') as THREE.BufferAttribute).array,
    );
    expect(routed.geometry.attributes.position.array).not.toEqual(
      buildAssetGeometry({ ...camphorRequest, seed: morphSeedOf('asset_tree_camphor', 0) })
        .geometry.attributes.position.array,
    );
  });
});

describe('camphor 多档 lods（Task 3 LOD 契约，2026-11-20 裁定）', () => {
  it('catalog 声明香樟可用档位为全三档（补 mid/low），声明 level 落在可用档内', () => {
    const entry = ASSET_CATALOG.find((item) => item.id === 'asset_tree_camphor')!;
    expect(availableLevelsOf(entry)).toEqual(['high', 'mid', 'low']);
    expect(availableLevelsOf(entry)).toContain(entry.level);
  });

  it('buildAssetLods 同一构建器按 level 参数产出互异三档，几何只经 lods 承载', () => {
    const artifact = buildAssetLods({
      assetId: 'asset_tree_camphor',
      preset: 'default',
      seed: camphorRequest.seed,
    }, ['high', 'mid', 'low']);
    expect(artifact.id).toBe(`plant:asset_tree_camphor:default:${camphorRequest.seed}`);
    expect(artifact.role).toBe('plant');
    expect(artifact.geometry).toBeUndefined();
    expect('level' in artifact).toBe(false);
    expect(Object.keys(artifact.lods ?? {})).toEqual(['high', 'mid', 'low']);
    const { high, mid, low } = artifact.lods!;
    expect(high!.attributes.position.array).not.toEqual(mid!.attributes.position.array);
    expect(mid!.attributes.position.array).not.toEqual(low!.attributes.position.array);
    expect(high!.attributes.position.array).not.toEqual(low!.attributes.position.array);
    // LOD 语义：档位越低顶点越少（香樟三档皮面 20782/3882/330）。
    expect(high!.attributes.position.array.length).toBeGreaterThan(mid!.attributes.position.array.length);
    expect(mid!.attributes.position.array.length).toBeGreaterThan(low!.attributes.position.array.length);
    // 各档确定性：同请求两次同值，单档请求与全档请求同档同值。
    const repeat = buildAssetLods({
      assetId: 'asset_tree_camphor', preset: 'default', seed: camphorRequest.seed,
    }, ['mid']);
    expect(Object.keys(repeat.lods ?? {})).toEqual(['mid']);
    expect(repeat.lods!.mid!.attributes.position.array).toEqual(mid!.attributes.position.array);
  });
});

describe('camphor artifact materials', () => {
  it('keeps bark, leaf and leaf-depth materials with distinct program cache keys', () => {
    const materials = createArtifactMaterials({
      id: 'plant:asset_tree_camphor:default:high:1',
      role: 'plant',
      assetId: 'asset_tree_camphor',
      preset: 'default',
      level: 'high',
    });
    expect(materials.materials).toHaveLength(2);
    expect(materials.depthMaterial).toBeDefined();
    const [bark, leaf] = materials.materials;
    const keys = new Set([
      bark!.customProgramCacheKey?.(),
      leaf!.customProgramCacheKey?.(),
      materials.depthMaterial!.customProgramCacheKey?.(),
    ]);
    expect(keys.size).toBe(3);
    expect(leaf!.side).toBe(THREE.DoubleSide);
    materials.dispose();
  });

  it('bridges uTime through the shared material clock and stops after dispose', () => {
    const materials = createArtifactMaterials({
      id: 'plant:asset_tree_camphor:default:high:clock',
      role: 'plant',
      assetId: 'asset_tree_camphor',
      preset: 'default',
      level: 'high',
    });
    const leaf = materials.materials[1]! as THREE.MeshStandardMaterial & {
      uniforms?: { uTime: { value: number } };
    };
    materialClock.update(1.75);
    expect(leaf.uniforms?.uTime.value).toBe(1.75);
    materials.dispose();
    materialClock.update(4);
    expect(leaf.uniforms?.uTime.value).toBe(1.75);
  });

  it('rejects unsupported camphor presets', () => {
    expect(() => createArtifactMaterials({
      id: 'plant:asset_tree_camphor:foliage:high:1',
      role: 'plant',
      assetId: 'asset_tree_camphor',
      preset: 'foliage',
      level: 'high',
    })).toThrow(/camphor/);
  });
});

describe('artifact cache updateInstances', () => {
  function fakeAssetSuccess(owner: OwnerRef, artifactId: string, taskId = 't1'): GenerateSuccess {
    const artifact: GeneratedArtifact = {
      id: artifactId,
      role: 'plant',
      assetId: 'asset_tree_camphor',
      preset: 'default',
      geometry: {
        attributes: { position: { array: new Float32Array([0, 0, 0]), itemSize: 3 } },
        groups: [],
        bounds: { min: [0, 0, 0], max: [0, 0, 0] },
      },
      instances: new Float32Array(16),
    };
    return {
      type: 'result',
      taskId,
      owner,
      sourceRevision: 1,
      artifacts: [artifact],
      elapsedMs: 1,
    };
  }

  it('replaces only the instance matrix copy of an existing artifact', () => {
    const ledger = new TaskLedger();
    const cache = new ArtifactCache(ledger);
    const owner: OwnerRef = { kind: 'asset', id: 'a1' };
    ledger.begin(owner, 't1', 1);
    const accepted = cache.accept(fakeAssetSuccess(owner, 'plant:asset_tree_camphor:default:high:7'))!;
    expect(accepted).toBeUndefined();
    const artifact = cache.get(owner)!.artifacts[0]!;
    const geometryBefore = artifact.geometry;

    const matrix = new THREE.Matrix4().compose(
      new THREE.Vector3(2, 0.18, -3),
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 6),
      new THREE.Vector3(1.4, 1.4, 1.4),
    );
    const instances = new Float32Array(16);
    matrix.toArray(instances);
    cache.updateInstances(owner, artifact.id, instances);
    instances[12] = 999; // 缓存持有矩阵副本：调用方后续修改不影响缓存。

    const updated = cache.get(owner)!.artifacts[0]!;
    expect(updated.geometry).toBe(geometryBefore);
    expect(updated.id).toBe(artifact.id);
    // Float32 精度：逐元素近似比较而非精确 equals。
    for (const [index, value] of matrix.elements.entries()) {
      expect(updated.instances![index]).toBeCloseTo(value, 5);
    }
    expect(updated.instances![12]).toBeCloseTo(2, 5);
  });

  it('ignores unknown owners and unknown artifacts', () => {
    const ledger = new TaskLedger();
    const cache = new ArtifactCache(ledger);
    const owner: OwnerRef = { kind: 'asset', id: 'missing' };
    cache.updateInstances(owner, 'whatever', new Float32Array(16));
    expect(cache.get(owner)).toBeUndefined();

    const real: OwnerRef = { kind: 'asset', id: 'a2' };
    ledger.begin(real, 't2', 1);
    cache.accept(fakeAssetSuccess(real, 'plant:asset_tree_camphor:default:high:9', 't2'));
    cache.updateInstances(real, 'unknown-artifact', new Float32Array([1]));
    expect(Array.from(cache.get(real)!.artifacts[0]!.instances!)).toEqual(Array.from(new Float32Array(16)));
  });
});

describe('asset placement and transform commands', () => {
  beforeEach(() => {
    useEditorStore.getState().reset(createDefaultProject('camphor-test'));
    useEditorStore.setState({ selection: null });
  });

  it('placeAsset seeds by same-species count modulo 8 and lands on layer-assets', () => {
    const store = useEditorStore.getState();
    store.placeAsset('asset_tree_camphor', [2, 0, -3], Math.PI / 6);
    store.placeAsset('asset_tree_camphor', [-4, 0.06, 5], 0);
    const assets = useEditorStore.getState().project.assets;
    expect(assets).toHaveLength(2);
    const first: AssetInstance = assets[0]!;
    expect(first.kind).toBe('asset');
    expect(first.assetId).toBe('asset_tree_camphor');
    expect(first.name).toBe('香樟');
    expect(first.preset).toBe('default');
    expect(first.layerId).toBe('layer-assets');
    expect(first.seed).toBe(morphSeedOf('asset_tree_camphor', 0));
    expect(first.position).toEqual([2, 0, -3]);
    expect(first.rotationY).toBeCloseTo(Math.PI / 6, 10);
    expect(first.scale).toBe(1);
    expect(assets[1]!.seed).toBe(morphSeedOf('asset_tree_camphor', 1));
    // 删除后新增允许复用形态槽：剩 1 棵时新 seed 回到 slot 1。
    useEditorStore.getState().setSelection({ kind: 'asset', id: assets[1]!.id });
    useEditorStore.getState().deleteSelection();
    useEditorStore.getState().placeAsset('asset_tree_camphor', [0, 0, 0]);
    const after = useEditorStore.getState().project.assets;
    expect(after).toHaveLength(2);
    expect(after[1]!.seed).toBe(morphSeedOf('asset_tree_camphor', 1));
  });

  it('deleteSelection writes one before-object patch and round-trips via undo/redo', () => {
    const store = useEditorStore.getState();
    store.placeAsset('asset_tree_camphor', [1, 0, 1]);
    const placed = useEditorStore.getState().project.assets[0]!;
    useEditorStore.getState().setSelection({ kind: 'asset', id: placed.id });
    const historyBefore = useEditorStore.getState().undoStack.length;
    useEditorStore.getState().deleteSelection();
    expect(useEditorStore.getState().project.assets).toHaveLength(0);
    expect(useEditorStore.getState().selection).toBeNull();
    const command = useEditorStore.getState().undoStack[historyBefore]!;
    expect(command.patches).toHaveLength(1);
    expect(command.patches[0]!.before).toEqual(placed);
    expect(command.patches[0]!.after).toBeUndefined();
    useEditorStore.getState().undo();
    expect(useEditorStore.getState().project.assets[0]!).toEqual(placed);
    useEditorStore.getState().redo();
    expect(useEditorStore.getState().project.assets).toHaveLength(0);
  });

  it('updateAssetTransform writes before/after patches per field and clamps scale input', () => {
    const store = useEditorStore.getState();
    store.placeAsset('asset_tree_camphor', [1, 0, -2], 0);
    const asset = useEditorStore.getState().project.assets[0]!;
    const index = 0;
    useEditorStore.getState().updateAssetTransform(asset.id, { position: [4, 0.18, -6], rotationY: 1.2 });
    let current = useEditorStore.getState().project.assets[0]!;
    expect(current.position).toEqual([4, 0.18, -6]);
    expect(current.rotationY).toBeCloseTo(1.2, 10);
    useEditorStore.getState().undo();
    current = useEditorStore.getState().project.assets[0]!;
    expect(current.position).toEqual([1, 0, -2]);
    expect(current.rotationY).toBe(0);
    useEditorStore.getState().redo();
    current = useEditorStore.getState().project.assets[0]!;
    expect(current.position).toEqual([4, 0.18, -6]);

    // 数值输入 clamp：scale 只接受 0.1–10。
    useEditorStore.getState().updateAssetTransform(asset.id, { scale: 15 });
    expect(useEditorStore.getState().project.assets[index]!.scale).toBe(10);
    useEditorStore.getState().updateAssetTransform(asset.id, { scale: 0.01 });
    expect(useEditorStore.getState().project.assets[index]!.scale).toBe(0.1);
    useEditorStore.getState().updateAssetTransform(asset.id, { scale: 2.5 });
    expect(useEditorStore.getState().project.assets[index]!.scale).toBe(2.5);
  });
});
