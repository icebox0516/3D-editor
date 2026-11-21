import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { SingleGeometryArtifact } from '../../src/domain/generation';
import { ASSET_CATALOG, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry } from '../../src/assets/geometryRegistry';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import { mulberry32 } from '../../src/assets/legacy/core/random';
import { CAMELLIA_SHAPE_PROFILES } from '../../src/assets/legacy/tree/camellia/camelliaShapeProfile';
import { buildCamelliaGeometry } from '../../src/assets/legacy/tree/camellia/camelliaGeometry';

/**
 * 灌木 12 资产迁移测试（第三批薄适配：12 物种三件套 + shrub 家族契约）。
 * 期望值全部回填自旧区 meta（src/runtime/procedural/assets/asset_shrub_*.asset.ts）：
 * presets 逐条零裁剪、triangleCount = slot-0 high 档 default 卡结构计数、
 * height/width = 旧 proceduralProfile 跨槽细模实测带（双卡/双包络合读，值按
 * 两三位小数归整——带断言带 1e-2 容差）。迁移本体 = 逐字节复制（仅 import
 * 路径），故这些旧区实测值在本区必须原样复现。
 *
 * 卡位几何分叉谱（旧区 presetSplitsGeometry 记档）：观花双卡 default+foliage
 * （cercis 减载型裸枝相亦分叉）/ nandina 秋冬卡 autumn / viburnum·pittosporum
 * 花季卡 blossom —— 几何全部随卡分叉（卡内容分源）；euonymus 几何只分两包络
 * （clipped 修剪球 ∥ 自然圆丛），aurea/albo 为材质级变体与 default 共享几何；
 * pittosporum variegata 同理与 default 共享几何。
 */
interface ShrubAssetExpectation {
  id: string;
  label: string;
  category: string;
  presets: readonly string[];
  /** 旧区 meta.triangleCount 原值（= slot-0 high 档 default 卡结构计数）。 */
  triangleCount: number;
  height: readonly [number, number];
  width: readonly [number, number];
  /** 非默认卡中几何随卡分叉的清单（其余与 default 共享几何——材质级变体）。 */
  geometryForkPresets: readonly string[];
}

const SHRUB_ASSETS: readonly ShrubAssetExpectation[] = [
  { id: 'asset_shrub_camellia', label: '山茶', category: 'plant', presets: ['default', 'foliage'], triangleCount: 13172, height: [1.9, 3.4], width: [1.9, 3.4], geometryForkPresets: ['foliage'] },
  { id: 'asset_shrub_cercis', label: '紫荆', category: 'plant', presets: ['default', 'foliage'], triangleCount: 6228, height: [2.95, 4.35], width: [2.9, 4.6], geometryForkPresets: ['foliage'] },
  { id: 'asset_shrub_euonymus', label: '冬青卫矛', category: 'plant', presets: ['default', 'clipped', 'aurea', 'albo'], triangleCount: 10370, height: [0.6, 2.0], width: [0.75, 1.9], geometryForkPresets: ['clipped'] },
  { id: 'asset_shrub_gardenia', label: '栀子', category: 'plant', presets: ['default', 'foliage'], triangleCount: 6990, height: [0.96, 1.95], width: [1.03, 1.99], geometryForkPresets: ['foliage'] },
  { id: 'asset_shrub_hibiscus', label: '木槿', category: 'plant', presets: ['default', 'foliage'], triangleCount: 8792, height: [2.69, 3.93], width: [2.09, 3.81], geometryForkPresets: ['foliage'] },
  { id: 'asset_shrub_nandina', label: '南天竹', category: 'plant', presets: ['default', 'autumn'], triangleCount: 1274, height: [1.13, 2.13], width: [1.21, 1.65], geometryForkPresets: ['autumn'] },
  { id: 'asset_shrub_nerium', label: '夹竹桃', category: 'plant', presets: ['default', 'foliage'], triangleCount: 7750, height: [2.75, 3.59], width: [2.54, 3.59], geometryForkPresets: ['foliage'] },
  { id: 'asset_shrub_pittosporum', label: '海桐', category: 'plant', presets: ['default', 'blossom', 'variegata'], triangleCount: 7634, height: [1.05, 2.3], width: [0.9, 2.15], geometryForkPresets: ['blossom'] },
  { id: 'asset_shrub_rhododendron', label: '杜鹃', category: 'plant', presets: ['default', 'foliage'], triangleCount: 7748, height: [1.13, 1.999], width: [1.203, 2.23], geometryForkPresets: ['foliage'] },
  { id: 'asset_shrub_rosa', label: '月季', category: 'plant', presets: ['default', 'foliage'], triangleCount: 5680, height: [1.049, 1.882], width: [1.005, 1.828], geometryForkPresets: ['foliage'] },
  { id: 'asset_shrub_syringa', label: '紫丁香', category: 'plant', presets: ['default', 'foliage'], triangleCount: 8862, height: [2.04, 3.41], width: [2.2, 3.96], geometryForkPresets: ['foliage'] },
  { id: 'asset_shrub_viburnum', label: '珊瑚树', category: 'plant', presets: ['default', 'blossom'], triangleCount: 5388, height: [3.5, 5.9], width: [3.15, 5.35], geometryForkPresets: ['blossom'] },
];

/** 旧 meta 带值按两三位小数归整：带断言容差。 */
const BAND_EPSILON = 1e-2;

function horizontalWidth(artifact: SingleGeometryArtifact): number {
  const { min, max } = artifact.geometry.bounds;
  return Math.max(max[0] - min[0], max[2] - min[2]);
}

function triangleCountOf(artifact: SingleGeometryArtifact): number {
  // 灌木合并几何为非索引三角 soup（herb/tree 先例同型）：三角形数 = 顶点数/3；
  // 索引形态则取 index 长度/3（两口径等价换算，防索引形态回归）。
  const geometry = artifact.geometry;
  const index = geometry.index;
  const vertices = geometry.attributes.position.array.length / 3;
  return (index ? index.length : vertices) / 3;
}

describe('shrub catalog migration', () => {
  it('catalog exposes the 12 shrub assets with legacy meta values (label/category/presets/level)', () => {
    expect(ASSET_CATALOG.map((entry) => entry.id)).toEqual(expect.arrayContaining(SHRUB_ASSETS.map((asset) => asset.id)));
    for (const asset of SHRUB_ASSETS) {
      const entry = ASSET_CATALOG.find((item) => item.id === asset.id)!;
      expect(entry.label, asset.id).toBe(asset.label);
      expect(entry.category, asset.id).toBe(asset.category);
      expect(entry.presets, asset.id).toEqual(asset.presets);
      expect(entry.level, asset.id).toBe('high');
    }
  });
});

describe('shrub geometry migration', () => {
  it('is deterministic, grounded, dual-grouped, dimension- and triangle-bounded across all slots', () => {
    for (const asset of SHRUB_ASSETS) {
      for (let slot = 0; slot < 8; slot++) {
        const seed = morphSeedOf(asset.id, slot);
        const request = { assetId: asset.id, preset: 'default' as const, level: 'high' as const, seed };
        const first = buildAssetGeometry(request);
        const second = buildAssetGeometry(request);
        expect(first.geometry.attributes.position.array).toEqual(second.geometry.attributes.position.array);

        // 原点 = 底部中心 minY 精确 0（旧区模块头「minY 精确贴地」）；组序
        // [皮, 冠卡] 两组（mergeGeometries 层序）。
        expect(first.geometry.bounds.min[1], `${asset.id} slot ${slot}`).toBeCloseTo(0, 5);
        expect(first.geometry.groups, `${asset.id} slot ${slot}`).toHaveLength(2);

        const height = first.geometry.bounds.max[1] - first.geometry.bounds.min[1];
        const width = horizontalWidth(first);
        expect(height, `${asset.id} slot ${slot} height`).toBeGreaterThanOrEqual(asset.height[0] - BAND_EPSILON);
        expect(height, `${asset.id} slot ${slot} height`).toBeLessThanOrEqual(asset.height[1] + BAND_EPSILON);
        expect(width, `${asset.id} slot ${slot} width`).toBeGreaterThanOrEqual(asset.width[0] - BAND_EPSILON);
        expect(width, `${asset.id} slot ${slot} width`).toBeLessThanOrEqual(asset.width[1] + BAND_EPSILON);
        if (slot === 0) {
          // 旧区 meta.triangleCount = slot-0 high 档 default 卡结构计数（迁移保真硬锚）。
          expect(Math.round(triangleCountOf(first)), asset.id).toBe(asset.triangleCount);
        }
      }
    }
  }, 240_000);

  it('routes non-slot morph seeds to the matching profile (camellia direct comparison)', () => {
    const seed = morphSeedOf('asset_shrub_camellia', 3);
    const request = { assetId: 'asset_shrub_camellia' as const, preset: 'default' as const, level: 'high' as const, seed };
    const actual = buildAssetGeometry(request);
    const direct = buildCamelliaGeometry(mulberry32(seed), CAMELLIA_SHAPE_PROFILES[3]!, 'high', 'default');
    direct.geometry.computeBoundingBox();
    expect(actual.geometry.attributes.position.array).toEqual(
      (direct.geometry.getAttribute('position') as THREE.BufferAttribute).array,
    );
    expect(actual.geometry.attributes.position.array).not.toEqual(
      buildAssetGeometry({ ...request, seed: morphSeedOf('asset_shrub_camellia', 0) })
        .geometry.attributes.position.array,
    );
  });

  it('every declared preset builds; geometry forks on split cards and stays identical on material-only variants', () => {
    for (const asset of SHRUB_ASSETS) {
      const request = { assetId: asset.id, level: 'high' as const, seed: morphSeedOf(asset.id, 2) };
      const identity = buildAssetGeometry({ ...request, preset: 'default' });
      for (const preset of asset.presets) {
        const card = buildAssetGeometry({ ...request, preset });
        expect(card.geometry.groups, `${asset.id} ${preset}`).toHaveLength(2);
        if (preset === 'default') {
          expect(card.geometry.attributes.position.array, `${asset.id} ${preset}`).toEqual(
            identity.geometry.attributes.position.array,
          );
        } else if (asset.geometryForkPresets.includes(preset)) {
          // 卡内容分源（花/果/修剪卡发射进几何——D19.2 presetSplitsGeometry）。
          expect(card.geometry.attributes.position.array, `${asset.id} ${preset}`).not.toEqual(
            identity.geometry.attributes.position.array,
          );
        } else {
          // 材质级变体（euonymus aurea/albo、pittosporum variegata）几何与
          // default 共享——旧区入口 build 同一映射。
          expect(card.geometry.attributes.position.array, `${asset.id} ${preset}`).toEqual(
            identity.geometry.attributes.position.array,
          );
        }
      }
    }
  }, 120_000);

  it('builds at every ProceduralLevel (level passthrough, not burned to one level)', () => {
    const levels = ['high', 'mid', 'low'] as const;
    for (const asset of SHRUB_ASSETS) {
      const request = { assetId: asset.id, preset: 'default' as const, seed: morphSeedOf(asset.id, 0) };
      for (const level of levels) {
        const first = buildAssetGeometry({ ...request, level });
        const second = buildAssetGeometry({ ...request, level });
        expect(first.geometry.attributes.position.array, `${asset.id} ${level}`).toEqual(second.geometry.attributes.position.array);
        expect(first.geometry.bounds.min[1], `${asset.id} ${level}`).toBeLessThanOrEqual(0);
      }
      // 档位面数上界（High ≥ Mid / High ≥ Low——旧区 LOD 发射计划降密度方向）。
      // 不断言 Low ≤ Mid：nandina Low 全簇壳 stride 1（旧区模块头实测带
      // High 1206–1368 / Mid 552–668 / Low 600–704——Low 上段越 Mid），族内
      // 记档例外。
      const high = triangleCountOf(buildAssetGeometry({ ...request, level: 'high' }));
      const mid = triangleCountOf(buildAssetGeometry({ ...request, level: 'mid' }));
      const low = triangleCountOf(buildAssetGeometry({ ...request, level: 'low' }));
      expect(mid, `${asset.id} mid`).toBeLessThanOrEqual(high);
      expect(low, `${asset.id} low`).toBeLessThanOrEqual(high);
    }
  }, 240_000);

  it('rejects unknown presets with explicit errors on the geometry path', () => {
    expect(() => buildAssetGeometry({
      assetId: 'asset_shrub_camellia', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported camellia preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_shrub_euonymus', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported euonymus preset: bogus/);
  });
});

describe('shrub artifact material boundary', () => {
  it('creates bark/canopy plus depth materials for every asset and preset; level and preset fork cache keys', () => {
    for (const asset of SHRUB_ASSETS) {
      for (const preset of asset.presets) {
        const descriptor = {
          id: `plant:${asset.id}:${preset}:high:1`, role: 'plant' as const,
          assetId: asset.id, preset, level: 'high' as const,
        };
        const materials = createArtifactMaterials(descriptor);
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
        // 唯一键纪律——如 camellia 'camellia:canopy' / ':mid' / ':low'）。
        const mid = createArtifactMaterials({ ...descriptor, level: 'mid', id: `plant:${asset.id}:${preset}:mid:1` });
        expect(mid.materials[0]!.customProgramCacheKey?.(), `${asset.id} ${preset} bark`).not.toBe(bark!.customProgramCacheKey?.());
        expect(mid.materials[1]!.customProgramCacheKey?.(), `${asset.id} ${preset} canopy`).not.toBe(canopy!.customProgramCacheKey?.());
        expect(mid.depthMaterial!.customProgramCacheKey?.(), `${asset.id} ${preset} depth`).not.toBe(materials.depthMaterial!.customProgramCacheKey?.());
        mid.dispose();
        // preset 透传：冠卡 cache key 随卡位分叉（canopy 键 = '物种:canopy'[:level]
        // [:preset]——材质级变体卡同样进键）；皮/深度不随卡（「冠变干不变」）。
        if (preset !== 'default') {
          const fallback = createArtifactMaterials({ ...descriptor, preset: 'default', id: `plant:${asset.id}:default:high:1` });
          expect(canopy!.customProgramCacheKey?.(), `${asset.id} ${preset} canopy`).not.toBe(
            fallback.materials[1]!.customProgramCacheKey?.(),
          );
          expect(bark!.customProgramCacheKey?.(), `${asset.id} ${preset} bark`).toBe(
            fallback.materials[0]!.customProgramCacheKey?.(),
          );
          fallback.dispose();
        }
        materials.dispose();
      }
    }
  }, 120_000);

  it('rejects unknown plant presets on the material path', () => {
    expect(() => createArtifactMaterials({
      id: 'plant:asset_shrub_rosa:bogus:high:1', role: 'plant',
      assetId: 'asset_shrub_rosa', preset: 'bogus', level: 'high',
    })).toThrowError(/Unsupported rosa material preset: bogus/);
  });
});
