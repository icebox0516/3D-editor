import { describe, expect, it } from 'vitest';
import type { SingleGeometryArtifact } from '../../src/domain/generation';
import { ASSET_CATALOG, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry } from '../../src/assets/geometryRegistry';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import { mulberry32 } from '../../src/assets/legacy/core/random';
import { MOSO_SHAPE_PROFILES } from '../../src/assets/legacy/tree/moso/mosoShapeProfile';
import { buildMosoGeometry } from '../../src/assets/legacy/tree/moso/mosoGeometry';

/**
 * 竹族六资产迁移测试（T030.1–T030.6：moso/nigra/multiplex/propinqua/
 * ventricosa/fortunei）。期望值全部回填自旧区 meta（src/runtime/procedural/
 * assets/asset_bamboo_*.asset.ts）：presets 逐条、triangleCount = slot-0
 * high 结构计数、height/width = 旧 proceduralProfile 跨 8 槽细模包围盒实测带。
 * 迁移本体 = 逐字节复制（仅 import 路径），故这些旧区实测带在本区必须原样复现。
 */
interface BambooAssetExpectation {
  id: string;
  label: string;
  presets: readonly string[];
  /** 旧区 meta.triangleCount（slot-0 high 档结构计数）。 */
  triangleCount: number;
  height: readonly [number, number];
  width: readonly [number, number];
  /**
   * 叶卡材质是否随 preset 分叉：竹族观秆卡（moso/nigra/multiplex/propinqua
   * ——色层路由在 culm）leaf 跨卡恒等；fortunei 花叶卡条纹主位在叶（旧区
   * fortuneiMaterials「leaf 随卡分叉」）。深度材质六物种一律跨卡恒等。
   */
  leafForksByPreset: boolean;
}

const BAMBOO_ASSETS: readonly BambooAssetExpectation[] = [
  { id: 'asset_bamboo_moso', label: '毛竹', presets: ['default', 'powder'], triangleCount: 7070, height: [11.24, 15.34], width: [6.04, 6.76], leafForksByPreset: false },
  { id: 'asset_bamboo_nigra', label: '紫竹', presets: ['default', 'mature'], triangleCount: 6805, height: [5.27, 7.78], width: [2.97, 4.07], leafForksByPreset: false },
  { id: 'asset_bamboo_multiplex', label: '孝顺竹', presets: ['default', 'alphonse'], triangleCount: 6919, height: [4.88, 6.89], width: [2.86, 3.95], leafForksByPreset: false },
  { id: 'asset_bamboo_propinqua', label: '早园竹', presets: ['default', 'powder'], triangleCount: 7485, height: [6.07, 9.72], width: [3.6, 4.92], leafForksByPreset: false },
  { id: 'asset_bamboo_ventricosa', label: '佛肚竹', presets: ['default'], triangleCount: 6643, height: [1.37, 1.97], width: [2.47, 2.79], leafForksByPreset: false },
  { id: 'asset_bamboo_fortunei', label: '菲白竹', presets: ['default', 'striped'], triangleCount: 5401, height: [0.4, 0.6], width: [2.11, 2.3], leafForksByPreset: true },
];

function horizontalWidth(artifact: SingleGeometryArtifact): number {
  const { min, max } = artifact.geometry.bounds;
  return Math.max(max[0] - min[0], max[2] - min[2]);
}

function triangleCountOf(artifact: SingleGeometryArtifact): number {
  // 竹族合并几何为非索引三角soup（herb 先例同型）：三角形数 = 顶点数/3；
  // 索引形态则取 index 长度/3（两口径等价换算，防索引形态回归）。
  const geometry = artifact.geometry;
  const index = geometry.index;
  const vertices = geometry.attributes.position.array.length / 3;
  return (index ? index.length : vertices) / 3;
}

describe('bamboo catalog migration', () => {
  it('catalog exposes the six bamboo assets with legacy meta values (label/category/presets/level)', () => {
    expect(ASSET_CATALOG.map((entry) => entry.id)).toEqual(expect.arrayContaining(BAMBOO_ASSETS.map((asset) => asset.id)));
    for (const asset of BAMBOO_ASSETS) {
      const entry = ASSET_CATALOG.find((item) => item.id === asset.id)!;
      expect(entry.label, asset.id).toBe(asset.label);
      expect(entry.category, asset.id).toBe('plant');
      expect(entry.presets, asset.id).toEqual(asset.presets);
      expect(entry.level, asset.id).toBe('high');
    }
  });
});

describe('bamboo geometry migration', () => {
  it('is deterministic, grounded, dual-grouped, dimension- and triangle-bounded across all slots', () => {
    for (const asset of BAMBOO_ASSETS) {
      for (let slot = 0; slot < 8; slot++) {
        const seed = morphSeedOf(asset.id, slot);
        const request = { assetId: asset.id, preset: 'default' as const, level: 'high' as const, seed };
        const first = buildAssetGeometry(request);
        const second = buildAssetGeometry(request);
        expect(first.geometry.attributes.position.array).toEqual(second.geometry.attributes.position.array);
        expect(first.geometry.bounds.min[1]).toBeCloseTo(0, 5);
        expect(first.geometry.groups).toHaveLength(2);

        const height = first.geometry.bounds.max[1] - first.geometry.bounds.min[1];
        const width = horizontalWidth(first);
        expect(height, `${asset.id} slot ${slot} height`).toBeGreaterThanOrEqual(asset.height[0]);
        expect(height, `${asset.id} slot ${slot} height`).toBeLessThanOrEqual(asset.height[1]);
        expect(width, `${asset.id} slot ${slot} width`).toBeGreaterThanOrEqual(asset.width[0]);
        expect(width, `${asset.id} slot ${slot} width`).toBeLessThanOrEqual(asset.width[1]);
        if (slot === 0) {
          // 旧区 meta.triangleCount = slot-0 high 档结构计数（迁移保真硬锚）。
          expect(Math.round(triangleCountOf(first)), asset.id).toBe(asset.triangleCount);
        }
      }
    }
    // 6 资产 × 8 槽 × 确定性双建＝96 次整几何构建：全量并行负载下单测
    // 超过默认 5s（重门两跑均超时）——补显式超时对齐 tree/shrub 同类
    // 压力测试约定（treeAssets:133、shrubAssets:110 同为 240_000）。
  }, 240_000);

  it('routes non-slot morph seeds to the matching profile (moso direct comparison)', () => {
    const seed = morphSeedOf('asset_bamboo_moso', 3);
    const request = { assetId: 'asset_bamboo_moso' as const, preset: 'default' as const, level: 'high' as const, seed };
    const actual = buildAssetGeometry(request);
    const direct = buildMosoGeometry(mulberry32(seed), MOSO_SHAPE_PROFILES[3]!, 'high');
    direct.geometry.computeBoundingBox();
    expect(actual.geometry.attributes.position.array).toEqual(direct.geometry.attributes.position.array);
    expect(actual.geometry.attributes.position.array).not.toEqual(
      buildAssetGeometry({ ...request, seed: morphSeedOf('asset_bamboo_moso', 0) })
        .geometry.attributes.position.array,
    );
  });

  it('every declared preset builds; dual-card geometry stays identical (legacy F5 contract)', () => {
    for (const asset of BAMBOO_ASSETS) {
      const request = { assetId: asset.id, level: 'high' as const, seed: morphSeedOf(asset.id, 2) };
      const identity = buildAssetGeometry({ ...request, preset: 'default' });
      for (const preset of asset.presets) {
        const card = buildAssetGeometry({ ...request, preset });
        expect(card.geometry.groups).toHaveLength(2);
        // 旧区 F5：preset 仅色层路由（材质侧），双卡 geometry 逐位恒等。
        expect(card.geometry.attributes.position.array).toEqual(identity.geometry.attributes.position.array);
      }
    }
  });

  it('builds at every ProceduralLevel (level passthrough, not burned to one level)', () => {
    const levels = ['high', 'mid', 'low'] as const;
    for (const asset of BAMBOO_ASSETS) {
      for (const level of levels) {
        const request = { assetId: asset.id, preset: 'default' as const, level, seed: morphSeedOf(asset.id, 0) };
        const first = buildAssetGeometry(request);
        const second = buildAssetGeometry(request);
        expect(first.geometry.attributes.position.array, `${asset.id} ${level}`).toEqual(second.geometry.attributes.position.array);
        expect(first.geometry.bounds.min[1]).toBeCloseTo(0, 5);
        expect(first.geometry.groups).toHaveLength(2);
        // 档位间面数单调不增（High ≥ Mid ≥ Low——旧区 LOD 发射计划方向）。
        if (level !== 'high') {
          const high = buildAssetGeometry({ ...request, level: 'high' });
          expect(triangleCountOf(first), `${asset.id} ${level}`).toBeLessThanOrEqual(triangleCountOf(high));
        }
      }
    }
  });

  it('rejects unknown presets with explicit errors on both geometry and material paths', () => {
    expect(() => buildAssetGeometry({
      assetId: 'asset_bamboo_moso', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported moso preset: bogus/);
    expect(() => createArtifactMaterials({
      id: 'plant:asset_bamboo_nigra:bogus:high:1', role: 'plant',
      assetId: 'asset_bamboo_nigra', preset: 'bogus', level: 'high',
    })).toThrowError(/Unsupported nigra material preset: bogus/);
  });
});

describe('bamboo artifact material boundary', () => {
  it('returns culm/canopy plus depth; preset forks culm only, level forks all three', () => {
    for (const asset of BAMBOO_ASSETS) {
      for (const preset of asset.presets) {
        const descriptor = {
          id: `plant:${asset.id}:${preset}:high:1`, role: 'plant' as const,
          assetId: asset.id, preset, level: 'high' as const,
        };
        const materials = createArtifactMaterials(descriptor);
        expect(materials.materials).toHaveLength(2);
        expect(materials.depthMaterial).toBeDefined();
        const [culm, canopy] = materials.materials;
        const keys = new Set([
          culm.customProgramCacheKey?.(),
          canopy.customProgramCacheKey?.(),
          materials.depthMaterial!.customProgramCacheKey?.(),
        ]);
        expect(keys.size, `${asset.id} ${preset}`).toBe(3);
        materials.dispose();

        if (preset !== 'default') {
          // 双卡：culm 随 preset 色层分叉（观秆卡主位）；canopy 仅 fortunei
          // 花叶卡随卡分叉；canopyDepth 六物种跨卡恒等（旧区共享深度链）。
          const card = createArtifactMaterials(descriptor);
          const identity = createArtifactMaterials({ ...descriptor, preset: 'default', id: `plant:${asset.id}:default:high:1` });
          expect(card.materials[0]!.customProgramCacheKey?.()).not.toBe(identity.materials[0]!.customProgramCacheKey?.());
          if (asset.leafForksByPreset) {
            expect(card.materials[1]!.customProgramCacheKey?.()).not.toBe(identity.materials[1]!.customProgramCacheKey?.());
          } else {
            expect(card.materials[1]!.customProgramCacheKey?.()).toBe(identity.materials[1]!.customProgramCacheKey?.());
          }
          expect(card.depthMaterial!.customProgramCacheKey?.()).toBe(identity.depthMaterial!.customProgramCacheKey?.());
          card.dispose();
          identity.dispose();
        }

        // level 透传：三件 cache key 全部随档位分叉（禁止烧死单档）。
        const mid = createArtifactMaterials({ ...descriptor, level: 'mid', id: `plant:${asset.id}:${preset}:mid:1` });
        expect(mid.materials[0]!.customProgramCacheKey?.()).not.toBe(culm.customProgramCacheKey?.());
        expect(mid.materials[1]!.customProgramCacheKey?.()).not.toBe(canopy.customProgramCacheKey?.());
        expect(mid.depthMaterial!.customProgramCacheKey?.()).not.toBe(materials.depthMaterial!.customProgramCacheKey?.());
        mid.dispose();
      }
    }
  });
});
