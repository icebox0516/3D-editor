import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { SingleGeometryArtifact } from '../../src/domain/generation';
import { ASSET_CATALOG, availableLevelsOf, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry, buildAssetLods } from '../../src/assets/geometryRegistry';
import { bufferGeometryToData, geometryDataToBuffer } from '../../src/assets/geometryData';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import { materialClock } from '../../src/assets/materialClock';
import { mulberry32 } from '../../src/assets/legacy/core/random';
import { MISCANTHUS_SHAPE_PROFILES } from '../../src/assets/legacy/tree/miscanthus/miscanthusShapeProfile';
import { buildMiscanthusGeometry } from '../../src/assets/legacy/tree/miscanthus/miscanthusGeometry';

// 草本地被参数化面：阶段 1 两资产 + 草本地被批 7 资产（第四批迁移，按旧区族内
// 立项序）。九物种卡位域均为 default+foliage 双卡（旧区 meta presets 逐条一致）。
const herbIds = [
  'asset_herb_miscanthus',
  'asset_herb_zephyranthes',
  'asset_herb_iris',
  'asset_herb_hemerocallis',
  'asset_herb_ophiopogon',
  'asset_herb_hosta',
  'asset_herb_hylotelephium',
  'asset_herb_coreopsis',
  'asset_herb_cosmos',
] as const;
// 旧区 meta（src/runtime/procedural/assets/asset_herb_*.asset.ts）的 name 回填
// 对照表——catalog 条目 label 与旧区逐条一致（零改写）。
const herbLabels = {
  asset_herb_miscanthus: '芒草',
  asset_herb_zephyranthes: '葱莲',
  asset_herb_iris: '鸢尾',
  asset_herb_hemerocallis: '萱草',
  asset_herb_ophiopogon: '麦冬',
  asset_herb_hosta: '玉簪',
  asset_herb_hylotelephium: '八宝',
  asset_herb_coreopsis: '金鸡菊',
  asset_herb_cosmos: '波斯菊',
} as const;
// 尺寸带 = 旧区 meta proceduralProfile（heightRange/widthRange，High 档双卡
// 合读 8 槽实测带、外沿取整）逐条回填；mid 档 default 卡实测落于带内（见下方
// 确定性用例）。唯一例外 ophiopogon：旧区 meta 下界 0.20/0.11 = High 档实测
// 0.2027/0.1187 的外沿取整，mid 档 fan 掩码微缩外沿 ~1mm（本仓实测 0.1990/
// 0.1087）——下界按 mid 档实测回收 0.19/0.10，上界沿 meta（0.32/0.34）。
const sizeRanges = {
  asset_herb_miscanthus: { height: [0.44, 1.94] as const, width: [0.85, 1.58] as const },
  asset_herb_zephyranthes: { height: [0.16, 0.37] as const, width: [0.12, 0.29] as const },
  asset_herb_iris: { height: [0.32, 0.47] as const, width: [0.26, 0.53] as const },
  asset_herb_hemerocallis: { height: [0.44, 1.37] as const, width: [0.46, 0.87] as const },
  asset_herb_ophiopogon: { height: [0.19, 0.32] as const, width: [0.1, 0.34] as const },
  asset_herb_hosta: { height: [0.3, 0.78] as const, width: [0.4, 0.88] as const },
  asset_herb_hylotelephium: { height: [0.31, 0.69] as const, width: [0.19, 0.49] as const },
  asset_herb_coreopsis: { height: [0.16, 0.64] as const, width: [0.21, 0.6] as const },
  asset_herb_cosmos: { height: [0.66, 1.0] as const, width: [0.36, 0.72] as const },
};

function horizontalWidth(artifact: SingleGeometryArtifact): number {
  const { min, max } = artifact.geometry.bounds;
  return Math.max(max[0] - min[0], max[2] - min[2]);
}

describe('herb geometry migration', () => {
  it('catalog exposes every migrated herb asset with legacy meta labels and dual presets', () => {
    // 目录随后续迁移批次扩面（竹族六资产见 bambooAssets.test.ts），此处只钉
    // 九个草本资产在场与草本双卡域，不锁目录全长。
    expect(ASSET_CATALOG.map((entry) => entry.id)).toEqual(expect.arrayContaining([
      'asset_tree_camphor', 'asset_herb_miscanthus', 'asset_herb_zephyranthes',
    ]));
    for (const id of herbIds) {
      const entry = ASSET_CATALOG.find((item) => item.id === id)!;
      expect(entry.presets).toEqual(['default', 'foliage']);
      expect(entry.level).toBe('mid');
      // label/category 逐条回填自旧区 meta（name/category 字段零改写）。
      expect(entry.label).toBe(herbLabels[id]);
      expect(entry.category).toBe('plant');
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

  it('基准两草本（芒草/葱莲）补 low 后声明全三档，buildAssetLods 三档互异（同一构建器按 level 参数）', () => {
    for (const assetId of ['asset_herb_miscanthus', 'asset_herb_zephyranthes'] as const) {
      const entry = ASSET_CATALOG.find((item) => item.id === assetId)!;
      expect(availableLevelsOf(entry), assetId).toEqual(['high', 'mid', 'low']);
      expect(availableLevelsOf(entry)).toContain(entry.level);

      const artifact = buildAssetLods({
        assetId, preset: 'default', seed: morphSeedOf(assetId, 0),
      }, ['high', 'mid', 'low']);
      expect(artifact.id).toBe(`plant:${assetId}:default:${morphSeedOf(assetId, 0)}`);
      expect(artifact.geometry).toBeUndefined();
      expect('level' in artifact).toBe(false);
      expect(Object.keys(artifact.lods ?? {})).toEqual(['high', 'mid', 'low']);
      const { high, mid, low } = artifact.lods!;
      expect(high!.attributes.position.array, `${assetId} high≠mid`)
        .not.toEqual(mid!.attributes.position.array);
      expect(mid!.attributes.position.array, `${assetId} mid≠low`)
        .not.toEqual(low!.attributes.position.array);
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
