import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { GeneratedArtifact } from '../../src/domain/generation';
import { ASSET_CATALOG, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry } from '../../src/assets/geometryRegistry';
import { bufferGeometryToData, geometryDataToBuffer } from '../../src/assets/geometryData';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import { materialClock } from '../../src/assets/materialClock';
import { mulberry32 } from '../../src/assets/legacy/core/random';
import { MISCANTHUS_SHAPE_PROFILES } from '../../src/assets/legacy/tree/miscanthus/miscanthusShapeProfile';
import { buildMiscanthusGeometry } from '../../src/assets/legacy/tree/miscanthus/miscanthusGeometry';

const herbIds = ['asset_herb_miscanthus', 'asset_herb_zephyranthes'] as const;
const sizeRanges = {
  asset_herb_miscanthus: { height: [0.44, 1.94] as const, width: [0.85, 1.58] as const },
  asset_herb_zephyranthes: { height: [0.16, 0.37] as const, width: [0.12, 0.29] as const },
};

function horizontalWidth(artifact: GeneratedArtifact): number {
  const { min, max } = artifact.geometry.bounds;
  return Math.max(max[0] - min[0], max[2] - min[2]);
}

describe('herb geometry migration', () => {
  it('catalog exposes the three Stage 1 assets with herb dual presets', () => {
    // 目录随后续迁移批次扩面（竹族六资产见 bambooAssets.test.ts），此处只钉
    // 阶段 1 三资产在场与草本双卡域，不锁目录全长。
    expect(ASSET_CATALOG.map((entry) => entry.id)).toEqual(expect.arrayContaining([
      'asset_tree_camphor', 'asset_herb_miscanthus', 'asset_herb_zephyranthes',
    ]));
    for (const id of herbIds) {
      const entry = ASSET_CATALOG.find((item) => item.id === id)!;
      expect(entry.presets).toEqual(['default', 'foliage']);
      expect(entry.level).toBe('mid');
    }
  });

  it('is deterministic, grounded, dual-grouped and dimension-bounded across all slots', () => {
    for (const assetId of herbIds) {
      for (let slot = 0; slot < 8; slot++) {
        const seed = morphSeedOf(assetId, slot);
        const request = { assetId, preset: 'default' as const, level: 'mid' as const, seed };
        const first = buildAssetGeometry(request);
        const second = buildAssetGeometry(request);
        expect(first.geometry.attributes.position.array).toEqual(second.geometry.attributes.position.array);
        expect(first.geometry.bounds.min[1]).toBeCloseTo(0, 5);
        expect(first.geometry.groups).toHaveLength(2);

        const height = first.geometry.bounds.max[1] - first.geometry.bounds.min[1];
        const width = horizontalWidth(first);
        expect(height, `${assetId} slot ${slot} height`).toBeGreaterThanOrEqual(sizeRanges[assetId].height[0]);
        expect(height, `${assetId} slot ${slot} height`).toBeLessThanOrEqual(sizeRanges[assetId].height[1]);
        expect(width, `${assetId} slot ${slot} width`).toBeGreaterThanOrEqual(sizeRanges[assetId].width[0]);
        expect(width, `${assetId} slot ${slot} width`).toBeLessThanOrEqual(sizeRanges[assetId].width[1]);
      }
    }
  });

  it('routes non-slot-0 morph seeds to the matching profile', () => {
    const seed = morphSeedOf('asset_herb_miscanthus', 3);
    const request = { assetId: 'asset_herb_miscanthus' as const, preset: 'default' as const, level: 'mid' as const, seed };
    const actual = buildAssetGeometry(request);
    const direct = buildMiscanthusGeometry(
      mulberry32(seed),
      MISCANTHUS_SHAPE_PROFILES[3]!,
      'mid',
      'default',
    );
    direct.geometry.computeBoundingBox();
    expect(actual.geometry.attributes.position.array).toEqual(direct.geometry.attributes.position.array);
    expect(actual.geometry.attributes.position.array).not.toEqual(
      buildAssetGeometry({ ...request, seed: morphSeedOf('asset_herb_miscanthus', 0) })
        .geometry.attributes.position.array,
    );
  });

  it('default and foliage presets differ without changing seed routing', () => {
    for (const assetId of herbIds) {
      const request = { assetId, level: 'mid' as const, seed: morphSeedOf(assetId, 2) };
      const bloom = buildAssetGeometry({ ...request, preset: 'default' });
      const foliage = buildAssetGeometry({ ...request, preset: 'foliage' });
      expect(foliage.geometry.attributes.position.array).not.toEqual(bloom.geometry.attributes.position.array);
    }
  });
});

describe('geometry data transfer', () => {
  it('round-trips herb attributes, groups and bounds without regenerating', () => {
    const artifact = buildAssetGeometry({
      assetId: 'asset_herb_zephyranthes', preset: 'default', level: 'mid', seed: 12345,
    });
    const data = artifact.geometry;
    expect(data.index).toBeUndefined();
    const geometry = geometryDataToBuffer(data);
    expect(geometry.getIndex()).toBeNull();
    for (const [name, attribute] of Object.entries(data.attributes)) {
      const restored = geometry.getAttribute(name);
      expect(restored.itemSize).toBe(attribute.itemSize);
      expect(restored.array).toEqual(attribute.array);
    }
    expect(geometry.groups).toEqual(data.groups);
    expect(geometry.boundingBox!.min.toArray()).toEqual(data.bounds.min);
    expect(geometry.boundingBox!.max.toArray()).toEqual(data.bounds.max);
    expect(bufferGeometryToData(geometry)).toEqual(data);
  });

  it('normalizes an indexed geometry to a transferable Uint32 index', () => {
    const source = new THREE.BufferGeometry();
    source.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]), 3));
    source.setIndex([0, 1, 2]);
    source.addGroup(0, 3, 0);
    source.computeBoundingBox();
    const data = bufferGeometryToData(source);
    expect(data.index).toBeInstanceOf(Uint32Array);
    const restored = geometryDataToBuffer(data);
    expect(restored.getIndex()?.array).toEqual(data.index);
    expect(restored.groups).toEqual(data.groups);
  });
});

describe('artifact material boundary', () => {
  it('returns scape/canopy plus depth with level- and preset-distinct cache keys', () => {
    for (const assetId of herbIds) {
      const descriptor = { id: `plant:${assetId}:default:mid:1`, role: 'plant' as const, assetId, preset: 'default', level: 'mid' as const };
      const materials = createArtifactMaterials(descriptor);
      expect(materials.materials).toHaveLength(2);
      expect(materials.depthMaterial).toBeDefined();
      const [scape, canopy] = materials.materials;
      const keys = new Set([
        scape.customProgramCacheKey?.(),
        canopy.customProgramCacheKey?.(),
        materials.depthMaterial!.customProgramCacheKey?.(),
      ]);
      expect(keys.size).toBe(3);

      const foliage = createArtifactMaterials({ ...descriptor, id: `plant:${assetId}:foliage:mid:1`, preset: 'foliage' });
      const high = createArtifactMaterials({ ...descriptor, id: `plant:${assetId}:default:high:1`, level: 'high' });
      expect(foliage.materials[1]!.customProgramCacheKey?.()).not.toBe(canopy.customProgramCacheKey?.());
      expect(high.materials[0]!.customProgramCacheKey?.()).not.toBe(scape.customProgramCacheKey?.());
      expect(high.depthMaterial!.customProgramCacheKey?.()).not.toBe(materials.depthMaterial!.customProgramCacheKey?.());
      materials.dispose();
      foliage.dispose();
      high.dispose();
    }
  });

  it('material clock updates registered uTime materials and stops after dispose', () => {
    const materials = createArtifactMaterials({
      id: 'plant:asset_herb_miscanthus:default:mid:clock', role: 'plant',
      assetId: 'asset_herb_miscanthus', preset: 'default', level: 'mid',
    });
    const canopy = materials.materials[1]! as THREE.MeshStandardMaterial & { uniforms?: { uTime: { value: number } } };
    materialClock.register(materials.materials);
    materialClock.update(2.5);
    expect(canopy.uniforms?.uTime.value).toBe(2.5);
    materials.dispose();
    materialClock.update(4);
    expect(canopy.uniforms?.uTime.value).toBe(2.5);
  });
});
