import type { AssetPresetId, ProceduralAssetId, ProceduralLevel } from './types';
import { PROCEDURAL_LEVEL_ORDER } from './types';
import { morphSeedOf } from './legacy/shapeFamily';

export { morphSeedOf };

/**
 * 资产类别 id：开放字符串，取旧资产 meta 的 category（UI 分组键；旧区值域 =
 * plant / building / facility / nature / character / vehicle / dev，与旧区
 * taxonomy.category 归类契约正交）。开放形态与资产 id 同理——承接后续 91 个
 * 资产迁移时不逐类别扩展联合。
 */
export type AssetCategoryId = string;

export interface AssetCatalogEntry {
  id: ProceduralAssetId;
  label: string;
  /** 类别（资产库 UI 分组键）：值取旧资产 meta 的 category。 */
  category: AssetCategoryId;
  presets: readonly AssetPresetId[];
  level: ProceduralLevel;
  /**
   * LOD 可用档位声明（Task 3 LOD 契约，2026-11-20 裁定）：本资产实际支持的
   * 构建档清单（高 → 低序）；缺省＝单档 [level]。不要求迁移资产全部补齐三档
   * ——LOD 选择只取可用档，缺档就近向较高质量档回退不报错。level 标量仍是
   * 声明面（放置/缩略图缺省构建档），且必须落在可用档内（assetCatalog 测试锁定）。
   */
  levels?: readonly ProceduralLevel[];
}

export const ASSET_CATALOG: readonly AssetCatalogEntry[] = [
  // category 回填自旧区 meta（src/runtime/procedural/assets/asset_*.asset.ts，
  // 香樟/芒草/葱莲/竹族六资产均为 category: 'plant'）。基准三资产（Task 3）补齐
  // high/mid/low 三档声明（同一构建器按 level 参数，旧资产本有 LOD 能力）。
  { id: 'asset_tree_camphor', label: '香樟', category: 'plant', presets: ['default'], level: 'high', levels: ['high', 'mid', 'low'] },
  { id: 'asset_herb_miscanthus', label: '芒草', category: 'plant', presets: ['default', 'foliage'], level: 'mid', levels: ['high', 'mid', 'low'] },
  { id: 'asset_herb_zephyranthes', label: '葱莲', category: 'plant', presets: ['default', 'foliage'], level: 'mid', levels: ['high', 'mid', 'low'] },
  // 竹族六资产（T030.1–T030.6，按族内立项顺序）：label/presets 逐条回填自旧区
  // meta（asset_bamboo_*.asset.ts），零裁剪；本批 catalog 声明面统一 level 'high'。
  { id: 'asset_bamboo_moso', label: '毛竹', category: 'plant', presets: ['default', 'powder'], level: 'high' },
  { id: 'asset_bamboo_nigra', label: '紫竹', category: 'plant', presets: ['default', 'mature'], level: 'high' },
  { id: 'asset_bamboo_multiplex', label: '孝顺竹', category: 'plant', presets: ['default', 'alphonse'], level: 'high' },
  { id: 'asset_bamboo_propinqua', label: '早园竹', category: 'plant', presets: ['default', 'powder'], level: 'high' },
  { id: 'asset_bamboo_ventricosa', label: '佛肚竹', category: 'plant', presets: ['default'], level: 'high' },
  { id: 'asset_bamboo_fortunei', label: '菲白竹', category: 'plant', presets: ['default', 'striped'], level: 'high' },
  // 乔木 26 资产（按旧区资产目录序）：label/category/presets 逐条回填自旧区 meta
  // （src/runtime/procedural/assets/asset_tree_*.asset.ts），presets 零裁剪
  // （秋卡 = default+autumn / 花卡 = default+blossom|foliage / 单卡 = default /
  // 树桩 = default+decayed 且 category 'nature'）；木本与单件统一 level 'high'。
  { id: 'asset_tree_3a', label: '夏栎', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_bischofia', label: '重阳木', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_bungeana', label: '白皮松', category: 'plant', presets: ['default'], level: 'high' },
  { id: 'asset_tree_cedrus', label: '雪松', category: 'plant', presets: ['default'], level: 'high' },
  { id: 'asset_tree_celtis', label: '朴树', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_cerasifera', label: '紫叶李', category: 'plant', presets: ['default', 'blossom'], level: 'high' },
  { id: 'asset_tree_fraxinus', label: '白蜡树', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_ginkgo', label: '银杏', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_juniperus', label: '圆柏', category: 'plant', presets: ['default'], level: 'high' },
  { id: 'asset_tree_kaizuka', label: '龙柏', category: 'plant', presets: ['default'], level: 'high' },
  { id: 'asset_tree_koelreuteria', label: '栾树', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_lagerstroemia', label: '紫薇', category: 'plant', presets: ['default', 'blossom'], level: 'high' },
  { id: 'asset_tree_ligustrum', label: '女贞', category: 'plant', presets: ['default'], level: 'high' },
  { id: 'asset_tree_metasequoia', label: '水杉', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_micromalus', label: '西府海棠', category: 'plant', presets: ['default', 'blossom'], level: 'high' },
  { id: 'asset_tree_mume', label: '梅花', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_tree_osmanthus', label: '桂花', category: 'plant', presets: ['default', 'blossom'], level: 'high' },
  { id: 'asset_tree_persica', label: '碧桃', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_tree_platanus', label: '悬铃木', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_salix', label: '垂柳', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_sophora', label: '国槐', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_spectabilis', label: '海棠花', category: 'plant', presets: ['default', 'blossom'], level: 'high' },
  { id: 'asset_tree_triadica', label: '乌桕', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_tree_yedoensis', label: '东京樱花', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_tree_zelkova', label: '榉树', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  // 灌木 12 资产（薄适配第三批，按旧区资产目录序）：label/category/presets
  // 逐条回填自旧区 meta（src/runtime/procedural/assets/asset_shrub_*.asset.ts），
  // presets 零裁剪（观花双卡 = default+foliage|blossom / 秋冬卡 nandina =
  // default+autumn / euonymus 四卡含 clipped+aurea+albo / pittosporum 三卡含
  // blossom+variegata）；category 均 'plant'；本批 catalog 声明面统一 level
  // 'high'。列树桩前保持 plant 块连续（§5.5 分组按类别首次出现聚组）。
  { id: 'asset_shrub_camellia', label: '山茶', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_shrub_cercis', label: '紫荆', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  // Task 8a（计划 Task 8 资产迁移段）：冬青卫矛按 Task 3 模式点亮全三档声明
  // ——几何工厂既有三档能力（旧区 meta levels 三档：lodPlanFor(level) 全档发射），
  // 适配签名 level/preset 透传不烧死单档；绿篱有机带散布实例经分块实例池按
  // 距离切档消费（formal-hedge 连续修剪绿篱体走 hedge 生成器，不消费本条目）。
  { id: 'asset_shrub_euonymus', label: '冬青卫矛', category: 'plant', presets: ['default', 'clipped', 'aurea', 'albo'], level: 'high', levels: ['high', 'mid', 'low'] },
  { id: 'asset_shrub_gardenia', label: '栀子', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_shrub_hibiscus', label: '木槿', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_shrub_nandina', label: '南天竹', category: 'plant', presets: ['default', 'autumn'], level: 'high' },
  { id: 'asset_shrub_nerium', label: '夹竹桃', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_shrub_pittosporum', label: '海桐', category: 'plant', presets: ['default', 'blossom', 'variegata'], level: 'high' },
  { id: 'asset_shrub_rhododendron', label: '杜鹃', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_shrub_rosa', label: '月季', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_shrub_syringa', label: '紫丁香', category: 'plant', presets: ['default', 'foliage'], level: 'high' },
  { id: 'asset_shrub_viburnum', label: '珊瑚树', category: 'plant', presets: ['default', 'blossom'], level: 'high' },
  // 草本地被 7 资产（薄适配第四批，按旧区族内立项序 iris→…→cosmos）：label/
  // category/presets 逐条回填自旧区 meta（src/runtime/procedural/assets/
  // asset_herb_*.asset.ts），presets 零裁剪（七物种均 default+foliage 双卡，
  // 旧区 presetSplitsGeometry: true——miscanthus/zephyranthes 阶段 1 同款）；
  // 本批 catalog 声明面统一 level 'mid'（与阶段 1 两草本先例一致）。列树桩前
  // 保持 plant 块连续（§5.5 分组按类别首次出现聚组）。
  { id: 'asset_herb_iris', label: '鸢尾', category: 'plant', presets: ['default', 'foliage'], level: 'mid' },
  // Task 5a（计划 Task 5 资产迁移段）：萱草/麦冬两属按 Task 3 模式点亮全三档
  // 声明——几何工厂家族既有三档能力（lodPlanFor(level) 全档发射），适配签名
  // level/preset 透传不烧死单档；规则花坛行列种植经分块实例池按距离切档消费。
  { id: 'asset_herb_hemerocallis', label: '萱草', category: 'plant', presets: ['default', 'foliage'], level: 'mid', levels: ['high', 'mid', 'low'] },
  { id: 'asset_herb_ophiopogon', label: '麦冬', category: 'plant', presets: ['default', 'foliage'], level: 'mid', levels: ['high', 'mid', 'low'] },
  { id: 'asset_herb_hosta', label: '玉簪', category: 'plant', presets: ['default', 'foliage'], level: 'mid' },
  { id: 'asset_herb_hylotelephium', label: '八宝', category: 'plant', presets: ['default', 'foliage'], level: 'mid' },
  { id: 'asset_herb_coreopsis', label: '金鸡菊', category: 'plant', presets: ['default', 'foliage'], level: 'mid' },
  { id: 'asset_herb_cosmos', label: '波斯菊', category: 'plant', presets: ['default', 'foliage'], level: 'mid' },
  // 树桩（nature 类别成员，列乔木批末尾保持 plant 块连续——§5.5 分组与
  // partition 断言按类别首次出现聚组）。
  { id: 'asset_tree_stump', label: '树桩', category: 'nature', presets: ['default', 'decayed'], level: 'high' },
  // 花境园景 4 资产（薄适配第五批）：label/category/presets 逐条回填自旧区 meta
  // （src/runtime/procedural/assets/asset_garden_*.asset.ts），presets 零裁剪
  // （bridge 双卡 default+marble-white / pavilion 单卡 default / rock 三卡
  // default+ochre+moss / wall 双卡 default+sesame-grey——四件均色卡资产，几何
  // 跨卡恒等）；category 用旧 meta 值（rock 'nature'，其余三件 'building'）；
  // 单件统一 level 'high'（N028 档位注册规则：单件＝high）。rock 列树桩后保持
  // nature 块连续（§5.5 分组按类别首次出现聚组——partition 断言要求同类别
  // 目录序连续，故不按旧区字母序 bridge→pavilion→rock→wall 排列）。
  { id: 'asset_garden_rock', label: '景观石', category: 'nature', presets: ['default', 'ochre', 'moss'], level: 'high' },
  { id: 'asset_garden_bridge', label: '景观桥', category: 'building', presets: ['default', 'marble-white'], level: 'high' },
  { id: 'asset_garden_pavilion', label: '四角亭', category: 'building', presets: ['default'], level: 'high' },
  { id: 'asset_garden_wall', label: '景墙', category: 'building', presets: ['default', 'sesame-grey'], level: 'high' },
  // 中国大城市写字楼 4 资产（新区原创批，2026-12-03——src/assets/building/ 非
  // legacy 迁移件；设计依据 = generator_city 体量学 + GLSL 幕墙配方，见构建器
  // 文件头）：category 'building' 进既有建筑组（§5.5 按类别首次出现聚组，本批
  // 插园景建筑块尾不破坏分组连续性）；多档声明 levels 三档（Task 3 LOD 契约
  // ——同一构建器按 level 参数切换细节度，face 预算测试锁）；presets 材质
  // 分叉卡（几何跨卡恒等），域由 src/assets/building/officePresets.ts 单源。
  { id: 'asset_office_glass_tower', label: '玻璃幕墙塔楼', category: 'building', presets: ['default', 'smoke', 'dusk'], level: 'high', levels: ['high', 'mid', 'low'] },
  { id: 'asset_office_ribbed_tower', label: '竖纹幕墙塔楼', category: 'building', presets: ['default', 'champagne'], level: 'high', levels: ['high', 'mid', 'low'] },
  { id: 'asset_office_band_block', label: '横带窗板楼', category: 'building', presets: ['default', 'white'], level: 'high', levels: ['high', 'mid', 'low'] },
  { id: 'asset_office_podium_complex', label: '裙楼综合体', category: 'building', presets: ['default', 'grey'], level: 'high', levels: ['high', 'mid', 'low'] },
  // 车辆 5 资产（薄适配第六批，按旧区立项序 T026.1→T026.3→T026.4）：label/
  // category/presets 逐条回填自旧区 meta（src/runtime/procedural/assets/
  // asset_{sedan,suv,truck,shuttle,bicycle}.asset.ts），presets 零裁剪（轿车/
  // SUV 六卡、货车/接驳车三卡、自行车六卡——均色卡资产，几何跨卡恒等）；
  // category 均用旧 meta 值 'vehicle'；本批 catalog 声明面统一 level 'high'
  // （单件静态直构＝high，园景批同则）。'vehicle' 为目录新类别组（§5.5 按类别
  // 首次出现聚组，尾插即新组不破坏既有分组连续性）。
  { id: 'asset_sedan', label: '轿车', category: 'vehicle', presets: ['default', 'black', 'gray', 'silver', 'red', 'blue'], level: 'high' },
  { id: 'asset_suv', label: 'SUV', category: 'vehicle', presets: ['default', 'black', 'gray', 'silver', 'red', 'blue'], level: 'high' },
  { id: 'asset_truck', label: '厢式货车', category: 'vehicle', presets: ['default', 'blue', 'green'], level: 'high' },
  { id: 'asset_shuttle', label: '接驳车', category: 'vehicle', presets: ['default', 'green', 'yellow'], level: 'high' },
  { id: 'asset_bicycle', label: '自行车', category: 'vehicle', presets: ['default', 'silver', 'gray', 'blue', 'green', 'white'], level: 'high' },
  // 人物 3 资产（人物车辆批人物半批，按旧区立项序 T026.2）：label/category/
  // presets 逐条回填自旧区 meta（src/runtime/procedural/assets/
  // asset_people_*.asset.ts），presets 零裁剪（standing/walking 便装六卡共享
  // CASUAL_UPPER_PRESETS、worker 制服四卡——均服装色卡资产，几何跨卡恒等，
  // 衣变体不变）；category 均用旧 meta 值 'character'；本批 catalog 声明面
  // 统一 level 'high'（单件静态直构＝high，车辆五件同则）。'character' 为
  // 目录新类别组（§5.5 按类别首次出现聚组，尾插即新组不破坏既有分组连续性）。
  { id: 'asset_people_standing', label: '行人·站立', category: 'character', presets: ['default', 'black', 'white', 'gray', 'khaki', 'blue'], level: 'high' },
  { id: 'asset_people_walking', label: '行人·行走', category: 'character', presets: ['default', 'black', 'white', 'gray', 'khaki', 'blue'], level: 'high' },
  { id: 'asset_people_worker', label: '工作人员', category: 'character', presets: ['default', 'sanitation', 'security', 'cleaner'], level: 'high' },
  // 设施市政 18 资产（薄适配第七批，按旧区资产目录序）：label/category 逐条
  // 回填自旧区 meta（src/runtime/procedural/assets/{asset_*.,hydrant.,
  // parkbench.,signpost.,streetlamp.,trashbin.}asset.ts），category 均 'facility'
  // （目录新类别组——尾插即新组，不破坏既有分组连续性）；presets 与旧区 meta
  // 逐条一致零裁剪零增补：16 件显式无卡（presets: []——旧区 D44 #2 合法态
  // 「设施资产无材质基调变体面」，放置侧 entry.presets[0] ?? 'default' 兜底
  // 走隐式默认路径）、parasol 三卡（default+dark-green+wine-red）、trafficcone
  // 两卡（default+yellow）；本批 catalog 声明面统一 level 'high'（单件静态
  // 直构＝high，车辆/人物批同则；路灯旧区 levels 两档能力面在几何工厂侧）。
  { id: 'asset_bike_rack', label: '自行车架', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_bollard', label: '防撞柱', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_cctv_camera', label: '监控摄像头', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_ev_charger', label: '交流充电桩', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_leisure_table', label: '休闲桌', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_manhole', label: '井盖', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_parasol', label: '遮阳伞', category: 'facility', presets: ['default', 'dark-green', 'wine-red'], level: 'high' },
  { id: 'asset_pedestrian_barrier', label: '人行护栏段', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_planter', label: '花箱', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_road_barrier', label: '道路隔离栏', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_speedbump', label: '减速带', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_trafficcone', label: '交通锥', category: 'facility', presets: ['default', 'yellow'], level: 'high' },
  { id: 'asset_wheelstop', label: '停车挡车器', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_hydrant', label: '消防栓', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_parkbench', label: '公园长椅', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_signpost', label: '标识牌', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_streetlamp', label: '路灯', category: 'facility', presets: [], level: 'high' },
  { id: 'asset_trashbin', label: '垃圾桶', category: 'facility', presets: [], level: 'high' },
];

/** 资产库分组（产品规格 §5.5 最小分组）：一组一个类别。 */
export interface AssetCatalogGroup {
  category: AssetCategoryId;
  entries: readonly AssetCatalogEntry[];
}

/**
 * 按类别聚组：组间按类别在目录中的首次出现顺序排列，组内保持目录顺序
 * （与旧区资产浏览器一致，不引入额外排序规则）。
 */
export function groupAssetCatalog(catalog: readonly AssetCatalogEntry[] = ASSET_CATALOG): AssetCatalogGroup[] {
  const byCategory = new Map<AssetCategoryId, AssetCatalogEntry[]>();
  for (const entry of catalog) {
    const bucket = byCategory.get(entry.category);
    if (bucket) bucket.push(entry);
    else byCategory.set(entry.category, [entry]);
  }
  return [...byCategory].map(([category, entries]) => ({ category, entries }));
}

/**
 * 资产实际支持的 LOD 构建档清单（高 → 低序）：缺省声明＝单档 [level]。
 * LOD 选择与 Worker 构建都只取可用档（2026-11-20 裁定「不要求迁移资产全部
 * 补齐三档」——未声明 levels 的迁移资产保持单档声明面）。
 */
export function availableLevelsOf(entry: AssetCatalogEntry): readonly ProceduralLevel[] {
  const declared = entry.levels ?? [entry.level];
  return [...declared]
    .filter((level, index) => declared.indexOf(level) === index)
    .sort((left, right) => PROCEDURAL_LEVEL_ORDER.indexOf(left) - PROCEDURAL_LEVEL_ORDER.indexOf(right));
}

/**
 * 解析 Worker 构建档位（Task 3 LOD 契约）：请求缺省＝全三档；每个请求档按
 * 声明可用档「就近向较高质量档」回退（请求档高于全部可用档时取可用档中质量
 * 最高档），去重后按请求顺序返回——缺档不报错。
 */
export function resolveAssetLevels(
  entry: AssetCatalogEntry,
  requested?: readonly ProceduralLevel[],
): readonly ProceduralLevel[] {
  const available = availableLevelsOf(entry);
  const wanted = requested !== undefined && requested.length > 0 ? requested : PROCEDURAL_LEVEL_ORDER;
  const resolved: ProceduralLevel[] = [];
  for (const level of wanted) {
    const quality = PROCEDURAL_LEVEL_ORDER.indexOf(level);
    if (quality === -1) continue;
    // available 已按高→低序：取「质量不低于请求档」的候选中最接近请求档者
    // （= 最后一个满足者）；请求档高于全部可用档时取可用档中质量最高档。
    let chosen: ProceduralLevel | undefined;
    for (const candidate of available) {
      if (PROCEDURAL_LEVEL_ORDER.indexOf(candidate) <= quality) chosen = candidate;
    }
    const final = chosen ?? available[0]!;
    if (!resolved.includes(final)) resolved.push(final);
  }
  return resolved;
}
