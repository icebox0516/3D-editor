import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { SingleGeometryArtifact } from '../../src/domain/generation';
import { ASSET_CATALOG, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry } from '../../src/assets/geometryRegistry';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import { build as buildGardenRock } from '../../src/assets/legacy/garden/asset_garden_rock.asset';

/**
 * 花境园景 4 资产迁移测试（第五批薄适配：asset_garden_* 单件——桥/亭/石/墙）。
 * 期望值全部回填自旧区 meta（src/runtime/procedural/assets/asset_garden_*.asset.ts）：
 * label/category/presets 逐条、triangleCount = 单档结构计数（rock 例外 = 多槽上界
 * 720 = 槽 1/2，slot-0 = 588——ROCK_SLOT_TRIANGLES 单列）、height/width = 旧
 * proceduralProfile 细模实测带（旧 meta 值按两位小数归整，故带断言带 1e-2 容差）。
 * 迁移本体 = 逐字节复制（仅 import 路径），故这些旧区实测值在本区必须原样复现。
 * 四件均为色卡资产（presetSplitsGeometry 不声明——色不进几何，几何跨卡恒等）；
 * 旧区单档缺省（params.level 忽略恒 high、参数照传），rock 另有 6 槽形态族
 * （seed = 原始 morphSeed 经 build 内 slotIndexOfSeed 派生谱位），其余三件静态
 * 直构（「params.seed 不消费——静态构筑物确定性直构」）。
 */
interface GardenAssetExpectation {
  id: string;
  label: string;
  category: string;
  presets: readonly string[];
  /** 旧区 meta.triangleCount 原值（rock = 多槽上界 720 = 槽 1/2）。 */
  triangleCount: number;
  /** 形态槽数（D19：rock 6 槽形态族；其余三件 shapeFamily {size:1} 单槽静态）。 */
  slots: number;
  /** 静态直构（build 不消费 seed——任意 seed 同几何）。 */
  staticBuild: boolean;
  height: readonly [number, number];
  width: readonly [number, number];
  /** 几何 groups 数（rock 适配层归一恒 1——见 ROCK_SLOT_GROUPS 注；bridge/wall
   *  两组、pavilion 三组 = 旧区显式材质分区）。 */
  groups: number;
  /** 贴地语义：rock 埋深 minY<0（「山有脉石有根」）；其余三件 minY=0 贴地。 */
  buried: boolean;
  /** 材质件数（与几何 groups 对位——rock 单值材质非数组）。 */
  materialCount: number;
}

const GARDEN_ASSETS: readonly GardenAssetExpectation[] = [
  { id: 'asset_garden_bridge', label: '景观桥', category: 'building', presets: ['default', 'marble-white'], triangleCount: 1376, slots: 1, staticBuild: true, height: [3.87, 3.87], width: [9.5, 9.5], groups: 2, buried: false, materialCount: 2 },
  { id: 'asset_garden_pavilion', label: '四角亭', category: 'building', presets: ['default'], triangleCount: 1436, slots: 1, staticBuild: true, height: [4.6, 4.6], width: [4.83, 4.83], groups: 3, buried: false, materialCount: 3 },
  { id: 'asset_garden_rock', label: '景观石', category: 'nature', presets: ['default', 'ochre', 'moss'], triangleCount: 720, slots: 6, staticBuild: false, height: [0.32, 2.77], width: [0.52, 2.99], groups: 1, buried: true, materialCount: 1 },
  { id: 'asset_garden_wall', label: '景墙', category: 'building', presets: ['default', 'sesame-grey'], triangleCount: 164, slots: 1, staticBuild: true, height: [2.4, 2.4], width: [4.12, 4.12], groups: 2, buried: false, materialCount: 2 },
];

/** 旧区逐槽面数账（asset_garden_rock.asset.ts 模块头「面数账」）：槽 0 Box 7 段
 *  = 588 / 槽 1–2 Ico d5 = 720 / 槽 3–4 Ico d3 = 320 / 槽 5 Ico d2 = 180。 */
const ROCK_SLOT_TRIANGLES = [588, 720, 720, 320, 320, 180];

/** rock 逐槽 groups：旧区单值材质（非数组）= 整石一材——基元惰性分组（槽 0
 *  Box 自带 6 面分组 / 槽 1–5 Ico 零分组）在材质数组契约下欠渲染或零渲染，
 *  适配层归一为单一全区间分组（geometryRegistry 注册项内 clearGroups +
 *  addGroup(0, count, 0)），六槽恒 1 组对位 materials[0]。 */
const ROCK_SLOT_GROUPS = [1, 1, 1, 1, 1, 1];

/** 旧 meta 带值按两位小数归整（如桥实测宽 9.50）：带断言容差（treeAssets 同款）。 */
const BAND_EPSILON = 1e-2;

function horizontalWidth(artifact: SingleGeometryArtifact): number {
  const { min, max } = artifact.geometry.bounds;
  return Math.max(max[0] - min[0], max[2] - min[2]);
}

function triangleCountOf(artifact: SingleGeometryArtifact): number {
  // 非索引三角 soup（bridge/wall）取顶点数/3；索引形态（pavilion/rock）取
  // index 长度/3（两口径等价换算，防索引形态回归——treeAssets 同款）。
  const geometry = artifact.geometry;
  const index = geometry.index;
  const vertices = geometry.attributes.position.array.length / 3;
  return (index ? index.length : vertices) / 3;
}

describe('garden catalog migration', () => {
  it('catalog exposes the 4 garden assets with legacy meta values (label/category/presets/level)', () => {
    expect(ASSET_CATALOG.map((entry) => entry.id)).toEqual(expect.arrayContaining(GARDEN_ASSETS.map((asset) => asset.id)));
    for (const asset of GARDEN_ASSETS) {
      const entry = ASSET_CATALOG.find((item) => item.id === asset.id)!;
      expect(entry.label, asset.id).toBe(asset.label);
      expect(entry.category, asset.id).toBe(asset.category);
      expect(entry.presets, asset.id).toEqual(asset.presets);
      expect(entry.level, asset.id).toBe('high');
    }
  });
});

describe('garden geometry migration', () => {
  it('is deterministic, grounded, grouped, dimension- and triangle-bounded across all slots', () => {
    for (const asset of GARDEN_ASSETS) {
      for (let slot = 0; slot < asset.slots; slot++) {
        const seed = morphSeedOf(asset.id, slot);
        const request = { assetId: asset.id, preset: 'default' as const, level: 'high' as const, seed };
        const first = buildAssetGeometry(request);
        const second = buildAssetGeometry(request);
        expect(first.geometry.attributes.position.array).toEqual(second.geometry.attributes.position.array);

        if (asset.buried) {
          // 景观石埋深语义（旧区模块头「埋深语义」）：minY = −埋深严格负域、
          // 全槽 ≥0.10m 下限不破（canonical 实测 −0.496…−0.101）。
          expect(first.geometry.bounds.min[1], `${asset.id} slot ${slot}`).toBeLessThan(0);
          expect(first.geometry.bounds.min[1], `${asset.id} slot ${slot}`).toBeGreaterThan(-0.5);
        } else {
          // 桥台/柱脚/勒脚贴地就位（旧区模块头 minY = 0 就位锚）。
          expect(first.geometry.bounds.min[1], `${asset.id} slot ${slot}`).toBeCloseTo(0, 5);
        }
        expect(first.geometry.groups, `${asset.id} slot ${slot}`).toHaveLength(
          asset.id === 'asset_garden_rock' ? ROCK_SLOT_GROUPS[slot]! : asset.groups,
        );

        const height = first.geometry.bounds.max[1] - first.geometry.bounds.min[1];
        const width = horizontalWidth(first);
        expect(height, `${asset.id} slot ${slot} height`).toBeGreaterThanOrEqual(asset.height[0] - BAND_EPSILON);
        expect(height, `${asset.id} slot ${slot} height`).toBeLessThanOrEqual(asset.height[1] + BAND_EPSILON);
        expect(width, `${asset.id} slot ${slot} width`).toBeGreaterThanOrEqual(asset.width[0] - BAND_EPSILON);
        expect(width, `${asset.id} slot ${slot} width`).toBeLessThanOrEqual(asset.width[1] + BAND_EPSILON);

        // 面数锚：静态三件 = 单档结构计数恒值；rock = 旧区逐槽面数账逐槽对位
        // （meta.triangleCount 720 = 多槽上界 = 槽 1/2）。
        if (asset.id === 'asset_garden_rock') {
          expect(Math.round(triangleCountOf(first)), `${asset.id} slot ${slot}`).toBe(ROCK_SLOT_TRIANGLES[slot]);
          expect(Math.round(triangleCountOf(first)), `${asset.id} slot ${slot}`).toBeLessThanOrEqual(asset.triangleCount);
        } else {
          expect(Math.round(triangleCountOf(first)), asset.id).toBe(asset.triangleCount);
        }
      }
    }
  }, 30_000);

  it('routes rock morph seeds to matching slots; static builds ignore the seed entirely', () => {
    // rock：注册表 seed 透传 → build 内 slotIndexOfSeed 派生谱位——直接调用
    // 复制本体 build 与注册表产物逐位一致，且槽间几何互异（6 槽差异轴）。
    const seed = morphSeedOf('asset_garden_rock', 3);
    const request = { assetId: 'asset_garden_rock' as const, preset: 'default' as const, level: 'high' as const, seed };
    const actual = buildAssetGeometry(request);
    const direct = buildGardenRock({ seed, level: 'high', preset: 'default' });
    direct.geometry.computeBoundingBox();
    expect(actual.geometry.attributes.position.array).toEqual(
      (direct.geometry.getAttribute('position') as THREE.BufferAttribute).array,
    );
    expect(actual.geometry.attributes.position.array).not.toEqual(
      buildAssetGeometry({ ...request, seed: morphSeedOf('asset_garden_rock', 0) })
        .geometry.attributes.position.array,
    );

    // 静态三件（桥/亭/墙）：旧区「params.seed 不消费——静态构筑物确定性直构」
    // ——任意 seed 几何逐位恒等。
    for (const asset of GARDEN_ASSETS.filter((item) => item.staticBuild)) {
      const bySlotSeed = buildAssetGeometry({ assetId: asset.id, preset: 'default', level: 'high', seed: morphSeedOf(asset.id, 0) });
      const byForeignSeed = buildAssetGeometry({ assetId: asset.id, preset: 'default', level: 'high', seed: 987654321 });
      expect(byForeignSeed.geometry.attributes.position.array, asset.id).toEqual(bySlotSeed.geometry.attributes.position.array);
    }
  });

  it('every declared preset builds; geometry stays identical across cards (color-card assets)', () => {
    for (const asset of GARDEN_ASSETS) {
      const request = { assetId: asset.id, level: 'high' as const, seed: morphSeedOf(asset.id, 0) };
      const identity = buildAssetGeometry({ ...request, preset: 'default' });
      const expectedGroups = asset.id === 'asset_garden_rock' ? ROCK_SLOT_GROUPS[0]! : asset.groups;
      for (const preset of asset.presets) {
        const card = buildAssetGeometry({ ...request, preset });
        expect(card.geometry.groups).toHaveLength(expectedGroups);
        // 四件均色卡资产（色不进几何）：几何跨卡逐位恒等，preset 只走材质侧。
        expect(card.geometry.attributes.position.array, `${asset.id} ${preset}`).toEqual(
          identity.geometry.attributes.position.array,
        );
      }
    }
  });

  it('builds at every ProceduralLevel with identical output (level passthrough, single-tier legacy behavior)', () => {
    const levels = ['high', 'mid', 'low'] as const;
    for (const asset of GARDEN_ASSETS) {
      const request = { assetId: asset.id, preset: 'default' as const, seed: morphSeedOf(asset.id, 0) };
      const high = buildAssetGeometry({ ...request, level: 'high' });
      for (const level of levels) {
        const first = buildAssetGeometry({ ...request, level });
        const second = buildAssetGeometry({ ...request, level });
        expect(first.geometry.attributes.position.array, `${asset.id} ${level}`).toEqual(second.geometry.attributes.position.array);
        // 旧区单档资产：build 显式忽略 level（「单档缺省……请求他档回落本档为
        // 防御面」）——透传后三档输出逐位恒等即旧区行为（树桩批同型）。
        expect(first.geometry.attributes.position.array, `${asset.id} ${level}`).toEqual(
          high.geometry.attributes.position.array,
        );
      }
    }
  });

  it('rejects unknown presets with explicit errors on the geometry path', () => {
    expect(() => buildAssetGeometry({
      assetId: 'asset_garden_bridge', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported garden bridge preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_garden_pavilion', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported garden pavilion preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_garden_rock', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported garden rock preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_garden_wall', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported garden wall preset: bogus/);
  });
});

describe('garden artifact material boundary', () => {
  it('creates facility-based materials for every asset and preset with legacy card colors', () => {
    // 旧区色卡底色（复制本体 STONE_PRESETS/ROOF_TILE_PRESETS/WALL_PRESETS/
    // ROOF… 行值——跨卡底色走材质 uniform，卡值即主材质 color）。
    const cardColors: Record<string, Record<string, number>> = {
      asset_garden_bridge: { default: 0x8d908b, 'marble-white': 0xdcd6c8 },
      asset_garden_pavilion: { default: 0x667079 },
      asset_garden_rock: { default: 0x67707a, ochre: 0xb08a4f, moss: 0x7b8760 },
      asset_garden_wall: { default: 0xe8e6de, 'sesame-grey': 0x8d908b },
    };
    for (const asset of GARDEN_ASSETS) {
      for (const preset of asset.presets) {
        const descriptor = {
          id: `plant:${asset.id}:${preset}:high:1`, role: 'plant' as const,
          assetId: asset.id, preset, level: 'high' as const,
        };
        const materials = createArtifactMaterials(descriptor);
        // 单件 facility 底材（树桩批同型）：MeshStandardMaterial、无深度材质
        // （旧区 InstanceSource.depthMaterial 未声明——单件小物走标准深度）。
        expect(materials.materials, `${asset.id} ${preset}`).toHaveLength(asset.materialCount);
        expect(materials.depthMaterial, `${asset.id} ${preset}`).toBeUndefined();
        for (const material of materials.materials) {
          expect(material, `${asset.id} ${preset}`).toBeInstanceOf(THREE.MeshStandardMaterial);
        }
        // 随卡变组底色 = 旧区卡值（组序 0 = preset 消费面：桥身/瓦面/石体/墙面）。
        const primary = materials.materials[0] as THREE.MeshStandardMaterial;
        expect(primary.color.getHex(), `${asset.id} ${preset}`).toBe(cardColors[asset.id]![preset]);
        materials.dispose();
      }
    }
  });
});
