import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { SingleGeometryArtifact } from '../../src/domain/generation';
import { ASSET_CATALOG, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry } from '../../src/assets/geometryRegistry';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';

/**
 * 人物车辆 8 资产迁移测试（「人物车辆」批薄适配：人物 3〔asset_people_* 单件
 * 入口——meta 与 build 同文件，几何/材质共享 people/ 生成器〕+ 车辆 5
 * 〔asset_{sedan,suv,truck,shuttle,bicycle} 单件入口〕）。期望值全部回填自
 * 旧区 meta（src/runtime/procedural/assets/asset_*.asset.ts）：label/category/
 * presets 逐条、triangleCount = 单档结构计数（八件均「多卡同几何」恒值）、
 * height/width = 旧 proceduralProfile 细模实测带（旧 meta 值按两位小数归整，
 * 故带断言带 1e-2 容差）。迁移本体 = 逐字节复制（仅 import 路径），故这些旧区
 * 实测值在本区必须原样复现。八件均服装/车漆色卡资产（preset 消费面 = 0 组
 * 底色——衣变体不变/车变轮不变，几何跨卡恒等）；旧区单档缺省（params.level
 * 忽略恒 high、参数照传）、params.seed 不消费（静态确定性直构——任意 seed
 * 同几何）。
 */
interface VehicleAssetExpectation {
  id: string;
  label: string;
  category: string;
  presets: readonly string[];
  /** 旧区 meta.triangleCount 原值（单档结构计数，跨卡恒等）。 */
  triangleCount: number;
  /** 旧区 meta.proceduralProfile 细模包围盒实测带（h / max(X,Z) 口径）。 */
  height: readonly [number, number];
  width: readonly [number, number];
  /** 几何 groups 数 = 旧区 build 返回材质数组长度（显式材质分区逐位对位）。 */
  groups: number;
  /** 旧区 0 组色卡底色（preset 消费面 = materials[0]——车辆 PAINT_PRESETS /
   * 人物 CASUAL_UPPER_PRESETS / WORKER_UNIFORM_PRESETS 行值）。 */
  cardColors: Record<string, number>;
}

/** 人物 3 资产（人物半批，按旧区立项序 T026.2）：standing/walking 共享便装
 * 六卡（CASUAL_UPPER_PRESETS 单源）、worker 制服四卡；casual 5 材质组 /
 * worker 6 材质组（反光条第 5 层）；行走帧高 1.49 = 0.952H 步态降高、宽
 * 0.97 = 步幅纵深（max(X,Z) 取 Z）——旧区 meta 口径。 */
const PEOPLE_ASSETS: readonly VehicleAssetExpectation[] = [
  {
    id: 'asset_people_standing', label: '行人·站立', category: 'character',
    presets: ['default', 'black', 'white', 'gray', 'khaki', 'blue'],
    triangleCount: 976, height: [1.68, 1.68], width: [0.43, 0.43], groups: 5,
    cardColors: { default: 0x2a3548, black: 0x1c1f24, white: 0xe8eaec, gray: 0x8c939b, khaki: 0xb5a48a, blue: 0x4a5e78 },
  },
  {
    id: 'asset_people_walking', label: '行人·行走', category: 'character',
    presets: ['default', 'black', 'white', 'gray', 'khaki', 'blue'],
    triangleCount: 976, height: [1.49, 1.49], width: [0.97, 0.97], groups: 5,
    cardColors: { default: 0x2a3548, black: 0x1c1f24, white: 0xe8eaec, gray: 0x8c939b, khaki: 0xb5a48a, blue: 0x4a5e78 },
  },
  {
    id: 'asset_people_worker', label: '工作人员', category: 'character',
    presets: ['default', 'sanitation', 'security', 'cleaner'],
    triangleCount: 1040, height: [1.68, 1.68], width: [0.43, 0.43], groups: 6,
    cardColors: { default: 0xa8d848, sanitation: 0xf04800, security: 0x181830, cleaner: 0x8c939b },
  },
];

const VEHICLE_ASSETS: readonly VehicleAssetExpectation[] = [
  {
    id: 'asset_sedan', label: '轿车', category: 'vehicle',
    presets: ['default', 'black', 'gray', 'silver', 'red', 'blue'],
    triangleCount: 2556, height: [1.47, 1.47], width: [4.96, 4.96], groups: 8,
    cardColors: { default: 0xf6f7f9, black: 0x101318, gray: 0x83898f, silver: 0xb8c0c4, red: 0x93151f, blue: 0x27437c },
  },
  {
    id: 'asset_suv', label: 'SUV', category: 'vehicle',
    presets: ['default', 'black', 'gray', 'silver', 'red', 'blue'],
    triangleCount: 2648, height: [1.73, 1.73], width: [4.82, 4.82], groups: 8,
    cardColors: { default: 0xf6f7f9, black: 0x101318, gray: 0x83898f, silver: 0xb8c0c4, red: 0x93151f, blue: 0x27437c },
  },
  {
    id: 'asset_truck', label: '厢式货车', category: 'vehicle',
    presets: ['default', 'blue', 'green'],
    triangleCount: 1702, height: [2.9, 2.9], width: [6.02, 6.02], groups: 8,
    cardColors: { default: 0xeef0f2, blue: 0x27529c, green: 0x468a67 },
  },
  {
    id: 'asset_shuttle', label: '接驳车', category: 'vehicle',
    presets: ['default', 'green', 'yellow'],
    triangleCount: 1918, height: [2.04, 2.04], width: [4.84, 4.84], groups: 9,
    cardColors: { default: 0xeff1f3, green: 0x4a9786, yellow: 0xe8c22e },
  },
  {
    id: 'asset_bicycle', label: '自行车', category: 'vehicle',
    presets: ['default', 'silver', 'gray', 'blue', 'green', 'white'],
    triangleCount: 2228, height: [0.95, 0.95], width: [1.79, 1.79], groups: 5,
    cardColors: { default: 0x1e2124, silver: 0xb4bac0, gray: 0x53585d, blue: 0x3280da, green: 0x35a89d, white: 0xe8eaec },
  },
];

/** 人物车辆批全 8 资产（人物 3 + 车辆 5——共享断言面按批参数化）。 */
const PEOPLE_VEHICLE_ASSETS: readonly VehicleAssetExpectation[] = [...PEOPLE_ASSETS, ...VEHICLE_ASSETS];

/** 旧 meta 带值按两位小数归整（如 SUV 实测高 1.7294 → meta 1.73）：带断言容差（gardenAssets 同款）。 */
const BAND_EPSILON = 1e-2;

function horizontalWidth(artifact: SingleGeometryArtifact): number {
  const { min, max } = artifact.geometry.bounds;
  return Math.max(max[0] - min[0], max[2] - min[2]);
}

function triangleCountOf(artifact: SingleGeometryArtifact): number {
  // 索引形态取 index 长度/3（防索引形态回归——gardenAssets 同款口径）。
  const geometry = artifact.geometry;
  const index = geometry.index;
  const vertices = geometry.attributes.position.array.length / 3;
  return (index ? index.length : vertices) / 3;
}

describe('people & vehicle catalog migration', () => {
  it('catalog exposes the 8 people/vehicle assets with legacy meta values (label/category/presets/level)', () => {
    expect(ASSET_CATALOG.map((entry) => entry.id)).toEqual(expect.arrayContaining(PEOPLE_VEHICLE_ASSETS.map((asset) => asset.id)));
    for (const asset of PEOPLE_VEHICLE_ASSETS) {
      const entry = ASSET_CATALOG.find((item) => item.id === asset.id)!;
      expect(entry.label, asset.id).toBe(asset.label);
      expect(entry.category, asset.id).toBe(asset.category);
      // presets 与旧区 meta 逐条一致零裁剪（顺序同旧区 presets 数组）。
      expect(entry.presets, asset.id).toEqual(asset.presets);
      expect(entry.level, asset.id).toBe('high');
    }
  });
});

describe('people & vehicle geometry migration', () => {
  it('is deterministic, grounded, grouped, dimension- and triangle-bounded (same seed, same output)', () => {
    for (const asset of PEOPLE_VEHICLE_ASSETS) {
      const seed = morphSeedOf(asset.id, 0);
      const request = { assetId: asset.id, preset: 'default' as const, level: 'high' as const, seed };
      const first = buildAssetGeometry(request);
      const second = buildAssetGeometry(request);
      expect(first.geometry.attributes.position.array).toEqual(second.geometry.attributes.position.array);
      // 接地语义（车辆「minY = 轮胎接地点 = 0」/ 人物「minY = 0 支撑足底」——
      // 车轮不悬浮、行走帧摆动足离地为姿态真值非悬浮缺陷）。
      expect(first.geometry.bounds.min[1], `${asset.id} minY`).toBeCloseTo(0, 5);
      expect(first.geometry.groups, `${asset.id} groups`).toHaveLength(asset.groups);

      const height = first.geometry.bounds.max[1] - first.geometry.bounds.min[1];
      const width = horizontalWidth(first);
      expect(height, `${asset.id} height`).toBeGreaterThanOrEqual(asset.height[0] - BAND_EPSILON);
      expect(height, `${asset.id} height`).toBeLessThanOrEqual(asset.height[1] + BAND_EPSILON);
      expect(width, `${asset.id} width`).toBeGreaterThanOrEqual(asset.width[0] - BAND_EPSILON);
      expect(width, `${asset.id} width`).toBeLessThanOrEqual(asset.width[1] + BAND_EPSILON);

      // 面数锚：旧区 meta.triangleCount 单档结构计数恒值（跨卡同几何）。
      expect(Math.round(triangleCountOf(first)), asset.id).toBe(asset.triangleCount);
    }
  });

  it('ignores the seed entirely (static pose, deterministic direct construction)', () => {
    // 旧区「变体不进 build」：seed 不消费——任意 seed（含非槽位外来种子）几何
    // 逐位恒等（花境园景批静态三件同型）。
    for (const asset of PEOPLE_VEHICLE_ASSETS) {
      const bySlotSeed = buildAssetGeometry({ assetId: asset.id, preset: 'default', level: 'high', seed: morphSeedOf(asset.id, 0) });
      const byForeignSeed = buildAssetGeometry({ assetId: asset.id, preset: 'default', level: 'high', seed: 987654321 });
      expect(byForeignSeed.geometry.attributes.position.array, asset.id).toEqual(bySlotSeed.geometry.attributes.position.array);
    }
  });

  it('every declared preset builds; geometry stays identical across cards (color-card assets)', () => {
    for (const asset of PEOPLE_VEHICLE_ASSETS) {
      const request = { assetId: asset.id, level: 'high' as const, seed: morphSeedOf(asset.id, 0) };
      const identity = buildAssetGeometry({ ...request, preset: 'default' });
      for (const preset of asset.presets) {
        const card = buildAssetGeometry({ ...request, preset });
        expect(card.geometry.groups, `${asset.id} ${preset}`).toHaveLength(asset.groups);
        // 色卡资产（车变轮不变/衣变体不变）：几何跨卡逐位恒等，preset 只走材质侧。
        expect(card.geometry.attributes.position.array, `${asset.id} ${preset}`).toEqual(
          identity.geometry.attributes.position.array,
        );
      }
    }
  });

  it('builds at every ProceduralLevel with identical output (level passthrough, single-tier legacy behavior)', () => {
    const levels = ['high', 'mid', 'low'] as const;
    for (const asset of PEOPLE_VEHICLE_ASSETS) {
      const request = { assetId: asset.id, preset: 'default' as const, seed: morphSeedOf(asset.id, 0) };
      const high = buildAssetGeometry({ ...request, level: 'high' });
      for (const level of levels) {
        const built = buildAssetGeometry({ ...request, level });
        // 旧区单档资产：build 显式忽略 level（车辆/人物「忽略 seed·level 单槽
        // 单档确定性直构」）——透传后三档输出逐位恒等即旧区行为（注册表不烧死
        // 单档，参数照传；树桩/园景批同型）。
        expect(built.geometry.attributes.position.array, `${asset.id} ${level}`).toEqual(
          high.geometry.attributes.position.array,
        );
      }
    }
  });

  it('rejects unknown presets with explicit errors on the geometry path', () => {
    expect(() => buildAssetGeometry({
      assetId: 'asset_people_standing', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported people standing preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_people_walking', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported people walking preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_people_worker', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported people worker preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_sedan', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported sedan preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_suv', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported suv preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_truck', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported truck preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_shuttle', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported shuttle preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_bicycle', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported bicycle preset: bogus/);
  });
});

describe('people & vehicle artifact material boundary', () => {
  it('creates the full material partition for every asset and preset with legacy card colors', () => {
    for (const asset of PEOPLE_VEHICLE_ASSETS) {
      for (const preset of asset.presets) {
        const descriptor = {
          id: `plant:${asset.id}:${preset}:high:1`, role: 'plant' as const,
          assetId: asset.id, preset, level: 'high' as const,
        };
        const materials = createArtifactMaterials(descriptor);
        // 材质件数 = 几何 groups 数（显式材质分区逐位对位，materials[0] = 车漆/
        // 上装 preset 消费面）；无深度材质（旧区 InstanceSource.depthMaterial
        // 未声明——单件小物走标准深度）。
        expect(materials.materials, `${asset.id} ${preset}`).toHaveLength(asset.groups);
        expect(materials.depthMaterial, `${asset.id} ${preset}`).toBeUndefined();
        for (const material of materials.materials) {
          expect(material, `${asset.id} ${preset}`).toBeInstanceOf(THREE.Material);
        }
        // 0 组底色 = 旧区色卡行值（车辆 PAINT_PRESETS / 人物 CASUAL_UPPER_
        // PRESETS·WORKER_UNIFORM_PRESETS——材质侧消费面）。
        const paint = materials.materials[0] as THREE.MeshStandardMaterial;
        expect(paint.color.getHex(), `${asset.id} ${preset}`).toBe(asset.cardColors[preset]);
        materials.dispose();
      }
    }
  });
});
