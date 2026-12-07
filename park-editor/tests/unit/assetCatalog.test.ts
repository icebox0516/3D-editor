import { describe, expect, it } from 'vitest';
import {
  ASSET_CATALOG,
  availableLevelsOf,
  groupAssetCatalog,
  morphSeedOf,
  resolveAssetLevels,
  type AssetCatalogEntry,
} from '../../src/assets/catalog';
import { buildAssetGeometry, hasGeometryDefinition } from '../../src/assets/geometryRegistry';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';

/**
 * 资产目录共享基建测试：category 回填（旧区 meta）、§5.5 最小分组，以及
 * 开放资产 id 形态下的 catalog 一致性（几何/材质注册表覆盖 + 未知 id 显式报错）。
 * 后续 91 个资产迁移时，本文件的一致性断言随目录自动扩面，不随 id 逐个改类型。
 */

/** 旧区 meta（src/runtime/procedural/assets/asset_*.asset.ts）的 category 回填对照表。 */
const LEGACY_CATEGORY: Record<string, string> = {
  asset_tree_camphor: 'plant',
  asset_herb_miscanthus: 'plant',
  asset_herb_zephyranthes: 'plant',
  asset_bamboo_moso: 'plant',
  asset_bamboo_nigra: 'plant',
  asset_bamboo_multiplex: 'plant',
  asset_bamboo_propinqua: 'plant',
  asset_bamboo_ventricosa: 'plant',
  asset_bamboo_fortunei: 'plant',
  // 乔木批 26 资产（asset_tree_*，2026-11-19 第二批迁移）：25 树种 plant、
  // 树桩 nature（旧区 meta.category 逐条回填）。
  asset_tree_3a: 'plant',
  asset_tree_bischofia: 'plant',
  asset_tree_bungeana: 'plant',
  asset_tree_cedrus: 'plant',
  asset_tree_celtis: 'plant',
  asset_tree_cerasifera: 'plant',
  asset_tree_fraxinus: 'plant',
  asset_tree_ginkgo: 'plant',
  asset_tree_juniperus: 'plant',
  asset_tree_kaizuka: 'plant',
  asset_tree_koelreuteria: 'plant',
  asset_tree_lagerstroemia: 'plant',
  asset_tree_ligustrum: 'plant',
  asset_tree_metasequoia: 'plant',
  asset_tree_micromalus: 'plant',
  asset_tree_mume: 'plant',
  asset_tree_osmanthus: 'plant',
  asset_tree_persica: 'plant',
  asset_tree_platanus: 'plant',
  asset_tree_salix: 'plant',
  asset_tree_sophora: 'plant',
  asset_tree_spectabilis: 'plant',
  asset_tree_triadica: 'plant',
  asset_tree_yedoensis: 'plant',
  asset_tree_zelkova: 'plant',
  asset_tree_stump: 'nature',
  // 灌木批 12 资产（asset_shrub_*，第三批迁移）：旧区 meta.category 逐条回填，
  // 均为 plant。
  asset_shrub_camellia: 'plant',
  asset_shrub_cercis: 'plant',
  asset_shrub_euonymus: 'plant',
  asset_shrub_gardenia: 'plant',
  asset_shrub_hibiscus: 'plant',
  asset_shrub_nandina: 'plant',
  asset_shrub_nerium: 'plant',
  asset_shrub_pittosporum: 'plant',
  asset_shrub_rhododendron: 'plant',
  asset_shrub_rosa: 'plant',
  asset_shrub_syringa: 'plant',
  asset_shrub_viburnum: 'plant',
  // 草本地被批 7 资产（asset_herb_*，第四批迁移）：旧区 meta.category 逐条回填，
  // 均为 plant。
  asset_herb_iris: 'plant',
  asset_herb_hemerocallis: 'plant',
  asset_herb_ophiopogon: 'plant',
  asset_herb_hosta: 'plant',
  asset_herb_hylotelephium: 'plant',
  asset_herb_coreopsis: 'plant',
  asset_herb_cosmos: 'plant',
  // 花境园景批 4 资产（asset_garden_*，第五批迁移）：旧区 meta.category 逐条
  // 回填（rock nature；bridge/pavilion/wall building）。
  asset_garden_bridge: 'building',
  asset_garden_pavilion: 'building',
  asset_garden_rock: 'nature',
  asset_garden_wall: 'building',
  // 车辆批 5 资产（第六批迁移）：旧区 meta.category 逐条回填，均为 vehicle。
  asset_sedan: 'vehicle',
  asset_suv: 'vehicle',
  asset_truck: 'vehicle',
  asset_shuttle: 'vehicle',
  asset_bicycle: 'vehicle',
  // 人物批 3 资产（人物车辆批人物半批）：旧区 meta.category 逐条回填，均为
  // character。
  asset_people_standing: 'character',
  asset_people_walking: 'character',
  asset_people_worker: 'character',
  // 设施市政批 18 资产（第七批迁移）：旧区 meta.category 逐条回填，均为
  // facility（meta 与 taxonomy.category 双同值——旧区 18 件全同）。
  asset_bike_rack: 'facility',
  asset_bollard: 'facility',
  asset_cctv_camera: 'facility',
  asset_ev_charger: 'facility',
  asset_leisure_table: 'facility',
  asset_manhole: 'facility',
  asset_parasol: 'facility',
  asset_pedestrian_barrier: 'facility',
  asset_planter: 'facility',
  asset_road_barrier: 'facility',
  asset_speedbump: 'facility',
  asset_trafficcone: 'facility',
  asset_wheelstop: 'facility',
  asset_hydrant: 'facility',
  asset_parkbench: 'facility',
  asset_signpost: 'facility',
  asset_streetlamp: 'facility',
  asset_trashbin: 'facility',
  // 写字楼 4 资产（新区原创批，2026-12-03）：非旧区回填——category 定档
  // 'building'（进既有建筑组，catalog.ts 同批注释记档）。
  asset_office_glass_tower: 'building',
  asset_office_ribbed_tower: 'building',
  asset_office_band_block: 'building',
  asset_office_podium_complex: 'building',
};

/**
 * 旧区 meta「显式无卡」资产回填表（设施市政批引入）：这些条目旧区 meta 声明
 * presets: []——D44 #2 合法态（「设施资产无材质基调变体面」，旧区源码注释逐件
 * 记档），catalog 逐条一致零增补故 presets 为空。空 presets 断言例外只认本表
 * 成员；未来批次若出现意外空卡（非旧区记档态）仍会在此显式报错。
 */
const LEGACY_NO_CARD_ASSETS: ReadonlySet<string> = new Set([
  'asset_bike_rack',
  'asset_bollard',
  'asset_cctv_camera',
  'asset_ev_charger',
  'asset_leisure_table',
  'asset_manhole',
  'asset_pedestrian_barrier',
  'asset_planter',
  'asset_road_barrier',
  'asset_speedbump',
  'asset_wheelstop',
  'asset_hydrant',
  'asset_parkbench',
  'asset_signpost',
  'asset_streetlamp',
  'asset_trashbin',
]);

describe('asset catalog category backfill', () => {
  it('every migrated entry carries its legacy meta category', () => {
    expect(ASSET_CATALOG.map((entry) => entry.id).sort()).toEqual(Object.keys(LEGACY_CATEGORY).sort());
    for (const entry of ASSET_CATALOG) {
      expect(entry.category, entry.id).toBe(LEGACY_CATEGORY[entry.id]);
    }
  });

  it('entries declare non-empty id/label/presets and a valid level', () => {
    const levels = ['high', 'mid', 'low'];
    const ids = new Set<string>();
    for (const entry of ASSET_CATALOG) {
      expect(entry.id.length).toBeGreaterThan(0);
      expect(ids.has(entry.id), `duplicate catalog id ${entry.id}`).toBe(false);
      ids.add(entry.id);
      expect(entry.label.length).toBeGreaterThan(0);
      expect(entry.category.length).toBeGreaterThan(0);
      // presets 非空守卫：唯一合法例外 = 旧区 meta 显式无卡（D44 #2——设施批
      // 16 件 LEGACY_NO_CARD_ASSETS 回填表；表外空卡仍报错防意外裁剪）。
      if (!LEGACY_NO_CARD_ASSETS.has(entry.id)) {
        expect(entry.presets.length, entry.id).toBeGreaterThan(0);
      }
      expect(new Set(entry.presets).size).toBe(entry.presets.length);
      expect(levels).toContain(entry.level);
    }
  });
});

describe('asset catalog grouping (spec §5.5 minimal grouping)', () => {
  it('groups by category in first-appearance order and keeps catalog order inside groups', () => {
    const synthetic: AssetCatalogEntry[] = [
      { id: 'a', label: 'A', category: 'plant', presets: ['default'], level: 'mid' },
      { id: 'b', label: 'B', category: 'vehicle', presets: ['default'], level: 'mid' },
      { id: 'c', label: 'C', category: 'plant', presets: ['default'], level: 'mid' },
      { id: 'd', label: 'D', category: 'facility', presets: ['default'], level: 'mid' },
    ];
    const groups = groupAssetCatalog(synthetic);
    expect(groups.map((group) => group.category)).toEqual(['plant', 'vehicle', 'facility']);
    expect(groups.map((group) => group.entries.map((entry) => entry.id))).toEqual([
      ['a', 'c'], ['b'], ['d'],
    ]);
  });

  it('real catalog groups partition every entry exactly once', () => {
    const groups = groupAssetCatalog();
    const flattened = groups.flatMap((group) => group.entries.map((entry) => entry.id));
    expect(flattened).toEqual(ASSET_CATALOG.map((entry) => entry.id));
    for (const group of groups) {
      expect(group.entries.every((entry) => entry.category === group.category)).toBe(true);
    }
  });
});

describe('catalog consistency under open asset ids', () => {
  it('every catalog id is covered by the geometry definition registry', () => {
    for (const entry of ASSET_CATALOG) {
      expect(hasGeometryDefinition(entry.id), entry.id).toBe(true);
    }
    expect(hasGeometryDefinition('asset_not_registered')).toBe(false);
  });

  it('every catalog entry builds geometry and materials for all declared presets', () => {
    for (const entry of ASSET_CATALOG) {
      for (const preset of entry.presets) {
        const artifact = buildAssetGeometry({
          assetId: entry.id, preset, level: entry.level, seed: morphSeedOf(entry.id, 0),
        });
        expect(artifact.role).toBe('plant');
        const materials = createArtifactMaterials({
          id: artifact.id, role: 'plant', assetId: entry.id, preset, level: entry.level,
        });
        expect(materials.materials.length).toBeGreaterThan(0);
        materials.dispose();
      }
    }
    // 全目录逐条目 × 全 preset 实建（灌木批后 51 条目 ~115 组合，CPU 几何发射
    // 秒级）——默认 5s 在全量套件并行负载下不足，显式放宽（shrubAssets/
    // treeAssets 同批重负载 it 先例同款）。
  }, 60_000);

  it('rejects unregistered ids with explicit errors instead of implicit failures', () => {
    expect(() => buildAssetGeometry({
      assetId: 'asset_not_registered', preset: 'default', level: 'mid', seed: 1,
    })).toThrowError(/Unsupported asset id: asset_not_registered/);
    expect(() => createArtifactMaterials({
      id: 'plant:asset_not_registered:default:mid:1',
      role: 'plant', assetId: 'asset_not_registered', preset: 'default', level: 'mid',
    })).toThrowError(/Unsupported plant asset id: asset_not_registered/);
  });
});

describe('LOD 可用档位声明面（Task 3 LOD 契约，2026-11-20 裁定）', () => {
  it('全部条目：可用档缺省＝单档 [level]，声明 level ∈ 可用档，档位序高→低不重复', () => {
    const order = ['high', 'mid', 'low'];
    for (const entry of ASSET_CATALOG) {
      const levels = availableLevelsOf(entry);
      expect(levels.length, entry.id).toBeGreaterThan(0);
      expect(new Set(levels).size, entry.id).toBe(levels.length);
      expect(levels, entry.id).toContain(entry.level);
      const ranks = levels.map((level) => order.indexOf(level));
      expect([...ranks].sort((a, b) => a - b), entry.id).toEqual(ranks);
    }
  });

  it('基准三资产（香樟/芒草/葱莲）、Task 5a 两属（萱草/麦冬）与 Task 8a 冬青卫矛声明全三档；其余资产缺省单档（不要求迁移资产补齐三档）', () => {
    const benchmarkIds = [
      'asset_tree_camphor',
      'asset_herb_miscanthus',
      'asset_herb_zephyranthes',
      // Task 5a 迁移接线（计划 Task 5 资产迁移段）：两属按 Task 3 模式点亮
      // 全三档声明（家族工厂既有三档能力，level/preset 透传不烧死单档）。
      'asset_herb_hemerocallis',
      'asset_herb_ophiopogon',
      // Task 8a 迁移接线（计划 Task 8 资产迁移段）：冬青卫矛同模式点亮全三档
      // 声明（旧区 meta levels 三档能力；绿篱有机带散布实例按距离切档消费）。
      'asset_shrub_euonymus',
      // 写字楼 4 资产（新区原创批，2026-12-03）：多档 LOD 资产同模式点亮全
      // 三档声明（同一构建器按 level 参数切细节度，面数预算测试锁）。
      'asset_office_glass_tower',
      'asset_office_ribbed_tower',
      'asset_office_band_block',
      'asset_office_podium_complex',
    ];
    for (const entry of ASSET_CATALOG) {
      const levels = availableLevelsOf(entry);
      if (benchmarkIds.includes(entry.id)) expect(levels).toEqual(['high', 'mid', 'low']);
      else expect(levels).toEqual([entry.level]);
    }
  });

  it('resolveAssetLevels：请求缺省＝全三档，按声明档回退去重；缺档就近向较高质量档回退不报错', () => {
    const camphor = ASSET_CATALOG.find((item) => item.id === 'asset_tree_camphor')!;
    expect(resolveAssetLevels(camphor)).toEqual(['high', 'mid', 'low']);
    expect(resolveAssetLevels(camphor, ['low'])).toEqual(['low']);
    expect(resolveAssetLevels(camphor, ['mid', 'low'])).toEqual(['mid', 'low']);

    const bamboo = ASSET_CATALOG.find((item) => item.id === 'asset_bamboo_moso')!;
    expect(resolveAssetLevels(bamboo)).toEqual(['high']);
    expect(resolveAssetLevels(bamboo, ['low', 'mid'])).toEqual(['high']);
  });
});
