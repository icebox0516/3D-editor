import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import type { SingleGeometryArtifact } from '../../src/domain/generation';
import { ASSET_CATALOG, morphSeedOf } from '../../src/assets/catalog';
import { buildAssetGeometry } from '../../src/assets/geometryRegistry';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';

/**
 * 设施市政 18 资产迁移测试（「设施市政」批薄适配：16 件显式无卡单件
 * 〔asset_bike_rack / bollard / cctv_camera / ev_charger / leisure_table /
 * manhole / pedestrian_barrier / planter / road_barrier / speedbump /
 * wheelstop / hydrant / parkbench / signpost / streetlamp / trashbin〕+
 * 2 件色卡单件〔parasol 三卡 / trafficcone 两卡〕）。期望值全部回填自旧区
 * meta（src/runtime/procedural/assets/{asset_*.,hydrant.,parkbench.,
 * signpost.,streetlamp.,trashbin.}asset.ts）：label/category/presets 逐条
 * （16 件 presets: []——旧区 D44 #2「设施资产无材质基调变体面」合法态，catalog
 * 逐条一致零增补）、height/width = 旧 proceduralProfile 细模实测带（旧 meta 值
 * 按两位小数归整，故带断言带 1e-2 容差）。triangleCount：streetlamp = 旧区
 * meta 值（328 = High 档结构计数），其余 17 件旧 meta 无该字段——本表值为本区
 * 迁移后首次实测锚定（迁移本体 = 逐字节复制仅改 import 路径，实测即旧区结构
 * 计数的本区复现）。groups = 旧区 build 返回材质数（mergePartsByMaterial 压缩
 * 组段 / mergeGeometries(parts, true) 逐部件分组）；manhole 与
 * pedestrian_barrier 旧区单值材质 + 零分组——适配层归一单一全区间分组
 * （garden_rock 先例），groups = 1。色卡两件 preset 消费面 = materials[0]
 * （伞面 CANOPY_FABRIC_PRESETS / 锥体 CONE_BODY_PRESETS 行值——伞变骨不变、
 * 锥变环不变，几何跨卡恒等）；streetlamp 旧区 levels 两档（high/low）——level
 * 真消费面（径向分段 16-12-12-10-16-16 → 6-6-6-4-6-6，High 328 / Low 136 三角
 * 面），mid 走旧区非 high 一律 Low 的防御回落；其余 17 件旧 build 单档忽略
 * level、参数照传三档全透（车辆/人物批同型）；全批 params.seed 不消费（静态
 * 确定性直构——任意 seed 同几何）。
 */
interface FacilityAssetExpectation {
  id: string;
  label: string;
  category: string;
  presets: readonly string[];
  /** streetlamp = 旧区 meta.triangleCount 原值；其余 = 本区迁移后首次实测锚定。 */
  triangleCount: number;
  /** 旧区 meta.proceduralProfile 细模包围盒实测带（h / max(X,Z) 口径）。 */
  height: readonly [number, number];
  width: readonly [number, number];
  /** 几何 groups 数（manhole/pedestrian_barrier 单值材质归一后 = 1）。 */
  groups: number;
  /** 材质数组长度 = groups materialIndex 去重数（mergePartsByMaterial 契约）：
   * cctv_camera 4/5、ev_charger 7/8——非相邻同材质组段保持分段（杆件被装饰
   * 球/饰带分割，旧区 mergePartsByMaterial 头注记档的显式先例），材质实例
   * 去重后少于组数；其余 16 件两数相等。 */
  materials: number;
  /** 色卡资产 0 组底色（preset 消费面 = materials[0]——伞面/锥体 PRESETS 行值）；
   * 无卡资产无此面（presets: []——卡位域外无行）。 */
  cardColors?: Record<string, number>;
}

/** 设施市政批全 18 资产（按旧区资产目录序——与 catalog 注册序一致）。 */
const FACILITY_ASSETS: readonly FacilityAssetExpectation[] = [
  {
    id: 'asset_bike_rack', label: '自行车架', category: 'facility',
    presets: [], triangleCount: 1084, height: [0.36, 0.36], width: [1.2, 1.2], groups: 2, materials: 2,
  },
  {
    id: 'asset_bollard', label: '防撞柱', category: 'facility',
    presets: [], triangleCount: 474, height: [0.8, 0.8], width: [0.2, 0.2], groups: 12, materials: 12,
  },
  {
    id: 'asset_cctv_camera', label: '监控摄像头', category: 'facility',
    presets: [], triangleCount: 768, height: [4.02, 4.02], width: [0.76, 0.76], groups: 5, materials: 4,
  },
  {
    id: 'asset_ev_charger', label: '交流充电桩', category: 'facility',
    presets: [], triangleCount: 616, height: [1.4, 1.4], width: [0.47, 0.47], groups: 8, materials: 7,
  },
  {
    id: 'asset_leisure_table', label: '休闲桌', category: 'facility',
    presets: [], triangleCount: 1912, height: [0.72, 0.72], width: [1.12, 1.12], groups: 2, materials: 2,
  },
  {
    id: 'asset_manhole', label: '井盖', category: 'facility',
    presets: [], triangleCount: 1224, height: [0.015, 0.015], width: [0.85, 0.85], groups: 1, materials: 1,
  },
  {
    id: 'asset_parasol', label: '遮阳伞', category: 'facility',
    presets: ['default', 'dark-green', 'wine-red'],
    triangleCount: 824, height: [2.43, 2.43], width: [2.43, 2.43], groups: 4, materials: 4,
    cardColors: { default: 0xe8e2d0, 'dark-green': 0x2e4b3c, 'wine-red': 0x7b2d35 },
  },
  {
    id: 'asset_pedestrian_barrier', label: '人行护栏段', category: 'facility',
    presets: [], triangleCount: 216, height: [1.1, 1.1], width: [2.05, 2.05], groups: 1, materials: 1,
  },
  {
    id: 'asset_planter', label: '花箱', category: 'facility',
    presets: [], triangleCount: 168, height: [0.81, 0.81], width: [1.0, 1.0], groups: 3, materials: 3,
  },
  {
    id: 'asset_road_barrier', label: '道路隔离栏', category: 'facility',
    presets: [], triangleCount: 1656, height: [1.1, 1.1], width: [3.12, 3.12], groups: 3, materials: 3,
  },
  {
    id: 'asset_speedbump', label: '减速带', category: 'facility',
    presets: [], triangleCount: 86, height: [0.05, 0.05], width: [2, 2], groups: 4, materials: 4,
  },
  {
    id: 'asset_trafficcone', label: '交通锥', category: 'facility',
    presets: ['default', 'yellow'],
    triangleCount: 140, height: [0.7, 0.7], width: [0.38, 0.38], groups: 3, materials: 3,
    cardColors: { default: 0xc44524, yellow: 0xd9c42a },
  },
  {
    id: 'asset_wheelstop', label: '停车挡车器', category: 'facility',
    presets: [], triangleCount: 24, height: [0.11, 0.11], width: [0.55, 0.55], groups: 2, materials: 2,
  },
  {
    id: 'asset_hydrant', label: '消防栓', category: 'facility',
    presets: [], triangleCount: 644, height: [0.73, 0.73], width: [0.38, 0.38], groups: 2, materials: 2,
  },
  {
    id: 'asset_parkbench', label: '公园长椅', category: 'facility',
    presets: [], triangleCount: 204, height: [0.81, 0.81], width: [1.7, 1.7], groups: 2, materials: 2,
  },
  {
    id: 'asset_signpost', label: '标识牌', category: 'facility',
    presets: [], triangleCount: 84, height: [2.04, 2.04], width: [0.6, 0.6], groups: 4, materials: 4,
  },
  {
    id: 'asset_streetlamp', label: '路灯', category: 'facility',
    presets: [], triangleCount: 328, height: [4.21, 4.21], width: [0.89, 0.89], groups: 6, materials: 6,
  },
  {
    id: 'asset_trashbin', label: '垃圾桶', category: 'facility',
    presets: [], triangleCount: 464, height: [0.9, 0.9], width: [0.68, 0.68], groups: 5, materials: 5,
  },
];

/** 旧 meta 带值按两位小数归整（如 speedbump 实测高 0.045 → meta 0.05）：带断言容差（peopleVehicle 批同款）。 */
const BAND_EPSILON = 1e-2;

function horizontalWidth(artifact: SingleGeometryArtifact): number {
  const { min, max } = artifact.geometry.bounds;
  return Math.max(max[0] - min[0], max[2] - min[2]);
}

function triangleCountOf(artifact: SingleGeometryArtifact): number {
  // 索引形态取 index 长度/3（防索引形态回归——peopleVehicle 批同款口径）。
  const geometry = artifact.geometry;
  const index = geometry.index;
  const vertices = geometry.attributes.position.array.length / 3;
  return (index ? index.length : vertices) / 3;
}

describe('facility catalog migration', () => {
  it('catalog exposes the 18 facility assets with legacy meta values (label/category/presets/level)', () => {
    expect(ASSET_CATALOG.map((entry) => entry.id)).toEqual(expect.arrayContaining(FACILITY_ASSETS.map((asset) => asset.id)));
    for (const asset of FACILITY_ASSETS) {
      const entry = ASSET_CATALOG.find((item) => item.id === asset.id)!;
      expect(entry.label, asset.id).toBe(asset.label);
      expect(entry.category, asset.id).toBe(asset.category);
      // presets 与旧区 meta 逐条一致零裁剪零增补（16 件空数组 = D44 #2 显式无卡
      // 合法态；色卡两件顺序同旧区 presets 数组）。
      expect(entry.presets, asset.id).toEqual(asset.presets);
      expect(entry.level, asset.id).toBe('high');
    }
  });
});

describe('facility geometry migration', () => {
  it('is deterministic, grounded, grouped, dimension- and triangle-bounded (same seed, same output)', () => {
    for (const asset of FACILITY_ASSETS) {
      const seed = morphSeedOf(asset.id, 0);
      const request = { assetId: asset.id, preset: 'default' as const, level: 'high' as const, seed };
      const first = buildAssetGeometry(request);
      const second = buildAssetGeometry(request);
      expect(first.geometry.attributes.position.array).toEqual(second.geometry.attributes.position.array);
      // 接地语义（设施件「y=0 是贴地面」——底座/轮挡/盖沿贴地；-0.00000 显示
      // 为浮点 epsilon，precision 5 容差内）。
      expect(first.geometry.bounds.min[1], `${asset.id} minY`).toBeCloseTo(0, 5);
      expect(first.geometry.groups, `${asset.id} groups`).toHaveLength(asset.groups);
      // groups materialIndex 去重数 = 材质件数（mergePartsByMaterial 契约——
      // 与材质侧 asset.materials 断言同锚；cctv/ev_charger 分段差例在案）。
      expect(new Set(first.geometry.groups.map((group) => group.materialIndex)).size, `${asset.id} distinct materialIndex`).toBe(asset.materials);

      const height = first.geometry.bounds.max[1] - first.geometry.bounds.min[1];
      const width = horizontalWidth(first);
      expect(height, `${asset.id} height`).toBeGreaterThanOrEqual(asset.height[0] - BAND_EPSILON);
      expect(height, `${asset.id} height`).toBeLessThanOrEqual(asset.height[1] + BAND_EPSILON);
      expect(width, `${asset.id} width`).toBeGreaterThanOrEqual(asset.width[0] - BAND_EPSILON);
      expect(width, `${asset.id} width`).toBeLessThanOrEqual(asset.width[1] + BAND_EPSILON);

      // 面数锚：streetlamp = 旧区 meta.triangleCount（328 High 档结构计数）；
      // 其余 17 件旧 meta 无该字段——本区迁移后首次实测锚定（复制本体零改动，
      // 实测即旧区结构计数的本区复现，防后续回归）。
      expect(Math.round(triangleCountOf(first)), asset.id).toBe(asset.triangleCount);
    }
  });

  it('ignores the seed entirely (static direct construction)', () => {
    // 旧区「变体（jitter）不进 build」：seed 不消费——任意 seed（含非槽位外来
    // 种子）几何逐位恒等（车辆/人物批静态单件同型）。
    for (const asset of FACILITY_ASSETS) {
      const bySlotSeed = buildAssetGeometry({ assetId: asset.id, preset: 'default', level: 'high', seed: morphSeedOf(asset.id, 0) });
      const byForeignSeed = buildAssetGeometry({ assetId: asset.id, preset: 'default', level: 'high', seed: 987654321 });
      expect(byForeignSeed.geometry.attributes.position.array, asset.id).toEqual(bySlotSeed.geometry.attributes.position.array);
    }
  });

  it('every declared preset builds; geometry stays identical across cards (color-card assets)', () => {
    for (const asset of FACILITY_ASSETS) {
      const request = { assetId: asset.id, level: 'high' as const, seed: morphSeedOf(asset.id, 0) };
      const identity = buildAssetGeometry({ ...request, preset: 'default' });
      // 无卡资产（presets: []）只走隐式 default 路径（放置侧
      // entry.presets[0] ?? 'default' 兜底同值）；色卡两件逐卡构建。
      for (const preset of ['default', ...asset.presets.slice(1)]) {
        const card = buildAssetGeometry({ ...request, preset });
        expect(card.geometry.groups, `${asset.id} ${preset}`).toHaveLength(asset.groups);
        // 色卡资产（伞变骨不变/锥变环不变）：几何跨卡逐位恒等，preset 只走材质侧。
        expect(card.geometry.attributes.position.array, `${asset.id} ${preset}`).toEqual(
          identity.geometry.attributes.position.array,
        );
      }
    }
  });

  it('passes level through: 17 single-tier assets identical across levels; streetlamp two-tier radial LOD', () => {
    const levels = ['high', 'mid', 'low'] as const;
    for (const asset of FACILITY_ASSETS) {
      if (asset.id === 'asset_streetlamp') continue;
      const request = { assetId: asset.id, preset: 'default' as const, seed: morphSeedOf(asset.id, 0) };
      const high = buildAssetGeometry({ ...request, level: 'high' });
      for (const level of levels) {
        const built = buildAssetGeometry({ ...request, level });
        // 旧区单档资产：build 显式忽略 level（15 件零形参直构 + 伞/锥单档缺省）
        // ——透传后三档输出逐位恒等即旧区行为（注册表不烧死单档，参数照传）。
        expect(built.geometry.attributes.position.array, `${asset.id} ${level}`).toEqual(
          high.geometry.attributes.position.array,
        );
      }
    }
    // 路灯两档真消费面（T006.2 levels [{high},{low}]——径向分段 High
    // 16-12-12-10-16-16 / Low 6-6-6-4-6-6）：level 透传直达旧 build（禁烧死
    // 单档的证据面——high/low 输出互异），mid 走旧区「非 high 一律 Low」防御
    // 回落（与 006.1 resolveDeclaredLevel 等距取更低档同语义）。
    const base = { assetId: 'asset_streetlamp', preset: 'default' as const, seed: 1 };
    const high = buildAssetGeometry({ ...base, level: 'high' });
    const mid = buildAssetGeometry({ ...base, level: 'mid' });
    const low = buildAssetGeometry({ ...base, level: 'low' });
    expect(Math.round(triangleCountOf(high))).toBe(328); // 旧区 meta triangleCount（High 档）
    expect(Math.round(triangleCountOf(low))).toBe(136); // 旧区模块头 LOD 预算记账（Low 档）
    expect(high.geometry.attributes.position.array).not.toEqual(low.geometry.attributes.position.array);
    expect(mid.geometry.attributes.position.array).toEqual(low.geometry.attributes.position.array);
  });

  it('rejects unknown presets with explicit errors on the geometry path', () => {
    expect(() => buildAssetGeometry({
      assetId: 'asset_bike_rack', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported facility preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_streetlamp', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported facility preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_parasol', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported parasol preset: bogus/);
    expect(() => buildAssetGeometry({
      assetId: 'asset_trafficcone', preset: 'bogus', level: 'high', seed: 1,
    })).toThrowError(/Unsupported trafficcone preset: bogus/);
  });
});

describe('facility artifact material boundary', () => {
  it('creates the full material partition for every asset and preset with legacy card colors', () => {
    for (const asset of FACILITY_ASSETS) {
      // 无卡资产只验隐式 default 路径（材质无卡位面）；色卡两件逐卡验证。
      for (const preset of ['default', ...asset.presets.slice(1)]) {
        const descriptor = {
          id: `plant:${asset.id}:${preset}:high:1`, role: 'plant' as const,
          assetId: asset.id, preset, level: 'high' as const,
        };
        const materials = createArtifactMaterials(descriptor);
        // 材质件数 = groups materialIndex 去重数（mergePartsByMaterial 契约：
        // material.length === groups materialIndex 去重数——cctv_camera/
        // ev_charger 非相邻同材质组段保持分段故少于组数；manhole/
        // pedestrian_barrier 单值材质归一后 1 组 1 材）；无深度材质（旧区
        // InstanceSource.depthMaterial 未声明——单件小物走标准深度）。
        expect(materials.materials, `${asset.id} ${preset}`).toHaveLength(asset.materials);
        expect(materials.depthMaterial, `${asset.id} ${preset}`).toBeUndefined();
        for (const material of materials.materials) {
          expect(material, `${asset.id} ${preset}`).toBeInstanceOf(THREE.Material);
        }
        if (asset.cardColors) {
          // 0 组底色 = 旧区色卡行值（伞面 CANOPY_FABRIC_PRESETS / 锥体
          // CONE_BODY_PRESETS——材质侧消费面）。
          const surface = materials.materials[0] as THREE.MeshStandardMaterial;
          expect(surface.color.getHex(), `${asset.id} ${preset}`).toBe(asset.cardColors[preset]);
        }
        materials.dispose();
      }
    }
  });

  it('keeps the streetlamp emissive panel pure-emissive across levels (card-free identity)', () => {
    // 路灯发光板 = 暖白自发光（color+emissive #fff2cc / intensity 1.5，两档同
    // 配章同底材——档间色连续的关键标识，旧区模块头材质分层表第 5 层）。
    for (const level of ['high', 'low'] as const) {
      const materials = createArtifactMaterials({
        id: `plant:asset_streetlamp:default:${level}:1`, role: 'plant',
        assetId: 'asset_streetlamp', preset: 'default', level,
      });
      const glow = materials.materials[5] as THREE.MeshStandardMaterial;
      expect(glow.color.getHex(), level).toBe(0xfff2cc);
      expect(glow.emissive.getHex(), level).toBe(0xfff2cc);
      expect(glow.emissiveIntensity, level).toBe(1.5);
      materials.dispose();
    }
  });
});
