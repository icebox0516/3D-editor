import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { SingleGeometryArtifact } from '../../src/domain/generation';
import { ASSET_CATALOG, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry } from '../../src/assets/geometryRegistry';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import { mulberry32 } from '../../src/assets/legacy/core/random';
import { GINKGO_SHAPE_PROFILES } from '../../src/assets/legacy/tree/ginkgo/ginkgoShapeProfile';
import { buildGinkgoGeometry } from '../../src/assets/legacy/tree/ginkgo/ginkgoGeometry';

/**
 * 乔木 26 资产迁移测试（第二批薄适配：25 个树种三件套 + 树桩自然单件）。
 * 期望值全部回填自旧区 meta（src/runtime/procedural/assets/asset_tree_*.asset.ts）：
 * presets 逐条、triangleCount = slot-0 high 结构计数（树桩例外 = 多槽上界，其
 * slot-0 = 768——表内 slot0Triangles 单列）、height/width = 旧 proceduralProfile
 * 跨槽细模实测带（旧 meta 值按两位小数归整，故带断言带 1e-2 容差）。迁移本体 =
 * 逐字节复制（仅 import 路径），故这些旧区实测值在本区必须原样复现。
 */
interface TreeAssetExpectation {
  id: string;
  label: string;
  category: string;
  presets: readonly string[];
  /** 旧区 meta.triangleCount 原值（树桩 = 多槽上界 1068 = 槽 5）。 */
  triangleCount: number;
  /** slot-0 high 档实测三角数（25 树种 = meta 值；树桩 = 768）。 */
  slot0Triangles: number;
  /** 形态槽数（D19：树 8 槽 / 树桩 6 槽）。 */
  slots: number;
  height: readonly [number, number];
  width: readonly [number, number];
  /** preset 是否引起几何分叉：花卡 8 资产 = true（花叶同放——花卡发射进几何）；
   * 秋卡 12 / 单卡 5 / 树桩 = false（preset 仅材质侧色层路由）。 */
  geometryForksByPreset: boolean;
}

const TREE_ASSETS: readonly TreeAssetExpectation[] = [
  { id: 'asset_tree_3a', label: '夏栎', category: 'plant', presets: ['default', 'autumn'], triangleCount: 35058, slot0Triangles: 35058, slots: 8, height: [7.39, 9.12], width: [4.44, 9.8], geometryForksByPreset: false },
  { id: 'asset_tree_bischofia', label: '重阳木', category: 'plant', presets: ['default', 'autumn'], triangleCount: 29644, slot0Triangles: 29644, slots: 8, height: [8.7, 10.8], width: [7.1, 9.7], geometryForksByPreset: false },
  { id: 'asset_tree_bungeana', label: '白皮松', category: 'plant', presets: ['default'], triangleCount: 36752, slot0Triangles: 36752, slots: 8, height: [8.4, 13.7], width: [4.5, 15.5], geometryForksByPreset: false },
  { id: 'asset_tree_cedrus', label: '雪松', category: 'plant', presets: ['default'], triangleCount: 37042, slot0Triangles: 37042, slots: 8, height: [11.9, 19.5], width: [4.3, 13.2], geometryForksByPreset: false },
  { id: 'asset_tree_celtis', label: '朴树', category: 'plant', presets: ['default', 'autumn'], triangleCount: 39366, slot0Triangles: 39366, slots: 8, height: [7.56, 9.82], width: [6.06, 9.9], geometryForksByPreset: false },
  { id: 'asset_tree_cerasifera', label: '紫叶李', category: 'plant', presets: ['default', 'blossom'], triangleCount: 26522, slot0Triangles: 26522, slots: 8, height: [5.2, 7.0], width: [4.5, 6.3], geometryForksByPreset: true },
  { id: 'asset_tree_fraxinus', label: '白蜡树', category: 'plant', presets: ['default', 'autumn'], triangleCount: 33920, slot0Triangles: 33920, slots: 8, height: [8.5, 10.6], width: [6.9, 9.9], geometryForksByPreset: false },
  { id: 'asset_tree_ginkgo', label: '银杏', category: 'plant', presets: ['default', 'autumn'], triangleCount: 30458, slot0Triangles: 30458, slots: 8, height: [7.8, 8.8], width: [3.8, 5.9], geometryForksByPreset: false },
  { id: 'asset_tree_juniperus', label: '圆柏', category: 'plant', presets: ['default'], triangleCount: 34174, slot0Triangles: 34174, slots: 8, height: [4.5, 10.9], width: [1.1, 10.5], geometryForksByPreset: false },
  { id: 'asset_tree_kaizuka', label: '龙柏', category: 'plant', presets: ['default'], triangleCount: 33092, slot0Triangles: 33092, slots: 8, height: [6.2, 9.7], width: [1.3, 2.8], geometryForksByPreset: false },
  { id: 'asset_tree_koelreuteria', label: '栾树', category: 'plant', presets: ['default', 'autumn'], triangleCount: 24346, slot0Triangles: 24346, slots: 8, height: [9.8, 11.5], width: [8.1, 9.9], geometryForksByPreset: false },
  { id: 'asset_tree_lagerstroemia', label: '紫薇', category: 'plant', presets: ['default', 'blossom'], triangleCount: 28432, slot0Triangles: 28432, slots: 8, height: [3.6, 5.0], width: [3.6, 4.6], geometryForksByPreset: true },
  { id: 'asset_tree_ligustrum', label: '女贞', category: 'plant', presets: ['default'], triangleCount: 33770, slot0Triangles: 33770, slots: 8, height: [7.0, 8.6], width: [5.3, 8.7], geometryForksByPreset: false },
  { id: 'asset_tree_metasequoia', label: '水杉', category: 'plant', presets: ['default', 'autumn'], triangleCount: 32172, slot0Triangles: 32172, slots: 8, height: [15.0, 25.4], width: [2.8, 9.5], geometryForksByPreset: false },
  { id: 'asset_tree_micromalus', label: '西府海棠', category: 'plant', presets: ['default', 'blossom'], triangleCount: 27214, slot0Triangles: 27214, slots: 8, height: [3.2, 4.6], width: [2.6, 3.5], geometryForksByPreset: true },
  { id: 'asset_tree_mume', label: '梅花', category: 'plant', presets: ['default', 'foliage'], triangleCount: 31124, slot0Triangles: 31124, slots: 8, height: [4.6, 6.6], width: [4.2, 6.8], geometryForksByPreset: true },
  { id: 'asset_tree_osmanthus', label: '桂花', category: 'plant', presets: ['default', 'blossom'], triangleCount: 28200, slot0Triangles: 28200, slots: 8, height: [3.9, 6.3], width: [4.0, 5.8], geometryForksByPreset: true },
  { id: 'asset_tree_persica', label: '碧桃', category: 'plant', presets: ['default', 'foliage'], triangleCount: 27062, slot0Triangles: 27062, slots: 8, height: [4.9, 5.7], width: [5.0, 6.7], geometryForksByPreset: true },
  { id: 'asset_tree_platanus', label: '悬铃木', category: 'plant', presets: ['default', 'autumn'], triangleCount: 30458, slot0Triangles: 30458, slots: 8, height: [11.5, 12.8], width: [6.5, 8.8], geometryForksByPreset: false },
  { id: 'asset_tree_salix', label: '垂柳', category: 'plant', presets: ['default', 'autumn'], triangleCount: 37332, slot0Triangles: 37332, slots: 8, height: [8.3, 11.4], width: [10.0, 13.0], geometryForksByPreset: false },
  { id: 'asset_tree_sophora', label: '国槐', category: 'plant', presets: ['default', 'autumn'], triangleCount: 34922, slot0Triangles: 34922, slots: 8, height: [9.2, 11.4], width: [9.2, 11.1], geometryForksByPreset: false },
  { id: 'asset_tree_spectabilis', label: '海棠花', category: 'plant', presets: ['default', 'blossom'], triangleCount: 29790, slot0Triangles: 29790, slots: 8, height: [5.0, 7.2], width: [5.3, 6.9], geometryForksByPreset: true },
  { id: 'asset_tree_stump', label: '树桩', category: 'nature', presets: ['default', 'decayed'], triangleCount: 1068, slot0Triangles: 768, slots: 6, height: [0.28, 1.1], width: [0.25, 0.65], geometryForksByPreset: false },
  { id: 'asset_tree_triadica', label: '乌桕', category: 'plant', presets: ['default', 'autumn'], triangleCount: 32574, slot0Triangles: 32574, slots: 8, height: [9.0, 10.2], width: [6.3, 9.7], geometryForksByPreset: false },
  { id: 'asset_tree_yedoensis', label: '东京樱花', category: 'plant', presets: ['default', 'foliage'], triangleCount: 26680, slot0Triangles: 26680, slots: 8, height: [7.9, 9.5], width: [6.7, 10.2], geometryForksByPreset: true },
  { id: 'asset_tree_zelkova', label: '榉树', category: 'plant', presets: ['default', 'autumn'], triangleCount: 36820, slot0Triangles: 36820, slots: 8, height: [7.47, 9.68], width: [4.96, 8.52], geometryForksByPreset: false },
];

/** 旧 meta 带值按两位小数归整（如树桩实测宽 0.655 → 声明 0.65）：带断言容差。 */
const BAND_EPSILON = 1e-2;

function horizontalWidth(artifact: SingleGeometryArtifact): number {
  const { min, max } = artifact.geometry.bounds;
  return Math.max(max[0] - min[0], max[2] - min[2]);
}

function triangleCountOf(artifact: SingleGeometryArtifact): number {
  // 乔木合并几何为非索引三角 soup（herb/bamboo 先例同型）：三角形数 = 顶点数/3；
  // 索引形态则取 index 长度/3（两口径等价换算，防索引形态回归）。
  const geometry = artifact.geometry;
  const index = geometry.index;
  const vertices = geometry.attributes.position.array.length / 3;
  return (index ? index.length : vertices) / 3;
}

describe('tree catalog migration', () => {
  it('catalog exposes the 26 tree assets with legacy meta values (label/category/presets/level)', () => {
    expect(ASSET_CATALOG.map((entry) => entry.id)).toEqual(expect.arrayContaining(TREE_ASSETS.map((asset) => asset.id)));
    for (const asset of TREE_ASSETS) {
      const entry = ASSET_CATALOG.find((item) => item.id === asset.id)!;
      expect(entry.label, asset.id).toBe(asset.label);
      expect(entry.category, asset.id).toBe(asset.category);
      expect(entry.presets, asset.id).toEqual(asset.presets);
      expect(entry.level, asset.id).toBe('high');
    }
  });
});

describe('tree geometry migration', () => {
  it('is deterministic, grounded, dual-grouped, dimension- and triangle-bounded across all slots', () => {
    for (const asset of TREE_ASSETS) {
      for (let slot = 0; slot < asset.slots; slot++) {
        const seed = morphSeedOf(asset.id, slot);
        const request = { assetId: asset.id, preset: 'default' as const, level: 'high' as const, seed };
        const first = buildAssetGeometry(request);
        const second = buildAssetGeometry(request);
        expect(first.geometry.attributes.position.array).toEqual(second.geometry.attributes.position.array);

        if (asset.id === 'asset_tree_stump') {
          // 树桩埋深语义（旧区模块头「埋深语义」：minY = −B 严格负域，底面平盖 @ −B）。
          expect(first.geometry.bounds.min[1], `${asset.id} slot ${slot}`).toBeLessThan(0);
          expect(first.geometry.bounds.min[1], `${asset.id} slot ${slot}`).toBeGreaterThan(-0.4);
          // 组数随槽位：槽 0–4 = [皮, 断面] 两组；槽 5 萌蘖桩 = [皮, 断面, 萌条] 三组。
          expect(first.geometry.groups, `${asset.id} slot ${slot}`).toHaveLength(slot === 5 ? 3 : 2);
          if (slot === 5) {
            // 旧区 meta.triangleCount = 多槽上界 = 槽 5（768 桩体 + 15 萌条 ×20）。
            expect(Math.round(triangleCountOf(first)), asset.id).toBe(asset.triangleCount);
          }
        } else {
          expect(first.geometry.bounds.min[1], `${asset.id} slot ${slot}`).toBeCloseTo(0, 5);
          expect(first.geometry.groups, `${asset.id} slot ${slot}`).toHaveLength(2);
        }

        const height = first.geometry.bounds.max[1] - first.geometry.bounds.min[1];
        const width = horizontalWidth(first);
        expect(height, `${asset.id} slot ${slot} height`).toBeGreaterThanOrEqual(asset.height[0] - BAND_EPSILON);
        expect(height, `${asset.id} slot ${slot} height`).toBeLessThanOrEqual(asset.height[1] + BAND_EPSILON);
        expect(width, `${asset.id} slot ${slot} width`).toBeGreaterThanOrEqual(asset.width[0] - BAND_EPSILON);
        expect(width, `${asset.id} slot ${slot} width`).toBeLessThanOrEqual(asset.width[1] + BAND_EPSILON);
        if (slot === 0) {
          // 旧区 meta.triangleCount = slot-0 high 档结构计数（迁移保真硬锚）。
          expect(Math.round(triangleCountOf(first)), asset.id).toBe(asset.slot0Triangles);
        }
      }
    }
  }, 240_000);

  it('routes non-slot morph seeds to the matching profile (ginkgo direct comparison)', () => {
    const seed = morphSeedOf('asset_tree_ginkgo', 3);
    const request = { assetId: 'asset_tree_ginkgo' as const, preset: 'default' as const, level: 'high' as const, seed };
    const actual = buildAssetGeometry(request);
    const direct = buildGinkgoGeometry(mulberry32(seed), GINKGO_SHAPE_PROFILES[3]!, 'high');
    direct.geometry.computeBoundingBox();
    expect(actual.geometry.attributes.position.array).toEqual(
      (direct.geometry.getAttribute('position') as THREE.BufferAttribute).array,
    );
    expect(actual.geometry.attributes.position.array).not.toEqual(
      buildAssetGeometry({ ...request, seed: morphSeedOf('asset_tree_ginkgo', 0) })
        .geometry.attributes.position.array,
    );
  });

  it('every declared preset builds; geometry forks on flower cards and stays identical elsewhere', () => {
    for (const asset of TREE_ASSETS) {
      const request = { assetId: asset.id, level: 'high' as const, seed: morphSeedOf(asset.id, 2) };
      const identity = buildAssetGeometry({ ...request, preset: 'default' });
      for (const preset of asset.presets) {
        const card = buildAssetGeometry({ ...request, preset });
        if (asset.id === 'asset_tree_stump') {
          // 树桩组数随槽（slot 2 = 两组）；皮变断面不变——几何跨卡恒等。
          expect(card.geometry.groups).toHaveLength(2);
          expect(card.geometry.attributes.position.array).toEqual(identity.geometry.attributes.position.array);
        } else {
          expect(card.geometry.groups).toHaveLength(2);
          // 花卡（花叶同放）几何分叉；秋卡/单卡 preset 仅材质色层路由，几何恒等。
          if (preset === 'default') {
            expect(card.geometry.attributes.position.array, `${asset.id} ${preset}`).toEqual(
              identity.geometry.attributes.position.array,
            );
          } else if (asset.geometryForksByPreset) {
            expect(card.geometry.attributes.position.array, `${asset.id} ${preset}`).not.toEqual(
              identity.geometry.attributes.position.array,
            );
          } else {
            expect(card.geometry.attributes.position.array, `${asset.id} ${preset}`).toEqual(
              identity.geometry.attributes.position.array,
            );
          }
        }
      }
    }
  }, 120_000);

  it('builds at every ProceduralLevel (level passthrough, not burned to one level)', () => {
    const levels = ['high', 'mid', 'low'] as const;
    for (const asset of TREE_ASSETS) {
      const request = { assetId: asset.id, preset: 'default' as const, seed: morphSeedOf(asset.id, 0) };
      for (const level of levels) {
        const first = buildAssetGeometry({ ...request, level });
        const second = buildAssetGeometry({ ...request, level });
        expect(first.geometry.attributes.position.array, `${asset.id} ${level}`).toEqual(second.geometry.attributes.position.array);
        expect(first.geometry.bounds.min[1], `${asset.id} ${level}`).toBeLessThanOrEqual(0);
      }
      if (asset.id === 'asset_tree_stump') {
        // 旧区单档资产：build 显式忽略 level（模块头「params.level 忽略：单档 high」）
        // ——透传后三档输出逐位恒等即旧区行为。
        const high = buildAssetGeometry({ ...request, level: 'high' });
        for (const level of ['mid', 'low'] as const) {
          const card = buildAssetGeometry({ ...request, level });
          expect(card.geometry.attributes.position.array, `${asset.id} ${level}`).toEqual(
            high.geometry.attributes.position.array,
          );
        }
      } else {
        // 档位间面数单调不增（High ≥ Mid ≥ Low——旧区 LOD 发射计划方向）。
        const high = triangleCountOf(buildAssetGeometry({ ...request, level: 'high' }));
        const mid = triangleCountOf(buildAssetGeometry({ ...request, level: 'mid' }));
        const low = triangleCountOf(buildAssetGeometry({ ...request, level: 'low' }));
        expect(mid, `${asset.id} mid`).toBeLessThanOrEqual(high);
        expect(low, `${asset.id} low`).toBeLessThanOrEqual(mid);
      }
    }
  }, 240_000);

  it('rejects unknown presets with explicit errors on the geometry path', () => {
    expect(() => buildAssetGeometry({
      assetId: 'asset_tree_ginkgo', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported tree preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_tree_cerasifera', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported cerasifera preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_tree_stump', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported stump preset: bogus/);
  });
});

describe('tree artifact material boundary', () => {
  it('creates bark/canopy plus depth materials for every asset and preset; level forks cache keys', () => {
    for (const asset of TREE_ASSETS) {
      for (const preset of asset.presets) {
        const descriptor = {
          id: `plant:${asset.id}:${preset}:high:1`, role: 'plant' as const,
          assetId: asset.id, preset, level: 'high' as const,
        };
        const materials = createArtifactMaterials(descriptor);
        if (asset.id === 'asset_tree_stump') {
          // 树桩（自然单件，facility 底材三件套）：无 customProgramCacheKey / 无深度
          // 材质（旧区 InstanceSource.depthMaterial 未声明）；材质侧恒取三件
          // [皮, 断面, 萌条]——槽 0–4 几何两组按 groups 索引消费不越界。
          expect(materials.materials, `${asset.id} ${preset}`).toHaveLength(3);
          expect(materials.depthMaterial, `${asset.id} ${preset}`).toBeUndefined();
          for (const material of materials.materials) {
            expect(material, `${asset.id} ${preset}`).toBeInstanceOf(THREE.MeshStandardMaterial);
          }
        } else {
          expect(materials.materials, `${asset.id} ${preset}`).toHaveLength(2);
          expect(materials.depthMaterial, `${asset.id} ${preset}`).toBeDefined();
          const [bark, canopy] = materials.materials;
          const keys = new Set([
            bark!.customProgramCacheKey?.(),
            canopy!.customProgramCacheKey?.(),
            materials.depthMaterial!.customProgramCacheKey?.(),
          ]);
          expect(keys.size, `${asset.id} ${preset}`).toBe(3);
          // level 透传（禁止烧死单档）：三件 cache key 全部随档位分叉（旧区分档
          // 唯一键纪律——如 bischofia 'bischofia:leaf' / ':mid' / ':low'）。
          const mid = createArtifactMaterials({ ...descriptor, level: 'mid', id: `plant:${asset.id}:${preset}:mid:1` });
          expect(mid.materials[0]!.customProgramCacheKey?.(), `${asset.id} ${preset} bark`).not.toBe(bark!.customProgramCacheKey?.());
          expect(mid.materials[1]!.customProgramCacheKey?.(), `${asset.id} ${preset} canopy`).not.toBe(canopy!.customProgramCacheKey?.());
          expect(mid.depthMaterial!.customProgramCacheKey?.(), `${asset.id} ${preset} depth`).not.toBe(materials.depthMaterial!.customProgramCacheKey?.());
          mid.dispose();
        }
        materials.dispose();
      }
    }
  }, 120_000);

  it('bridges uTime uniforms on tree canopy materials (wind channel survives migration)', () => {
    const materials = createArtifactMaterials({
      id: 'plant:asset_tree_salix:default:high:clock', role: 'plant',
      assetId: 'asset_tree_salix', preset: 'default', level: 'high',
    });
    const canopy = materials.materials[1]! as THREE.MeshStandardMaterial & {
      uniforms?: { uTime: { value: number } };
    };
    expect(canopy.uniforms?.uTime).toBeDefined();
    materials.dispose();
  });
});
