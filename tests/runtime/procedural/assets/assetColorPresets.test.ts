/**
 * tests/runtime/procedural/assets/assetColorPresets.test.ts —— 程序化资产色卡契约测试（T024.1，D44 #2 双钩之②）。
 *
 * 覆盖：
 * - 43 资产色卡声明整表锁定：新资产不登记映射 = 测试红（配合 presets 必填的编译
 *   约束，双闸——忘声明过不了 typecheck，声明了不登表过不了本测试；assetTaxonomy
 *   式先例）；
 * - 卡 id 纪律：资产内唯一、default 卡必在且居首（DEFAULT_COLOR_PRESET_ID 单一真相源）；
 * - 乔木族（family broadleaf）非空断言——「至少 default 卡」的族级下限在现役 13 树上
 *   锁定（植物/车辆各族族门承接此断言，D44 #2 / D30 不预防性泛化——本表只锁现役）；
 * - 三字段浏览语义：label 非空、swatch 合法 hex 数据色（缩略图不随卡重渲——swatch
 *   即色点唯一视觉来源）；
 * - 秋卡声明面与 canopy 冠色覆写表同源（broadleafCanopyMaterials 私有表 14 行 =
 *   ginkgo 试点 + 批一 6 树 + 批二 4 树 + cedrus 常绿单卡 + metasequoia 双卡
 *   〔T012.2〕+ juniperus 常绿单卡〔T012.3〕——两处卡集一致防漂移；
 *   camphor/ligustrum 常绿无冠卡行）。
 * 边界：本文件只锁声明面值域与映射，不测行为（渲染/缓存/放置归各自测试）；色值配方
 *      归各树材质工厂私有域（D44 #2），本文件不断言配方数值。
 * 隔离：collectProceduralAssetMetas 只含插件文件收割清单（seam 注入不进清单，
 *      routes.test 已锁），本文件不注册任何临时路由 → 收割数恒 = 产品资产数。
 */
import { describe, expect, it } from 'vitest';
import { DEFAULT_COLOR_PRESET_ID } from '../../../../src/domain/assets';
import { collectProceduralAssetMetas } from '../../../../src/runtime/procedural/routes';
import { BROADLEAF_CANOPY_CROWN_PRESETS } from '../../../../src/runtime/procedural/tree/broadleafCanopyMaterials';

/** 51 资产色卡映射整表（值域依据 docs/procedural-assets/metadata-taxonomy.md §2.1；T024.3 批二收官 = **13 树卡集全量终态**：11 树双卡 default+autumn + camphor/ligustrum 常绿单卡终态；设施/DEV 空数组显式无卡；卡 id 域 = {'default','autumn'} + T025.1 增 'yellow'〔设施色卡首例——交通锥〕+ T025.2 增 'dark-green'/'wine-red'〔遮阳伞伞面素色相副卡，Spec §3.5 厂家标准三色聚簇〕+ T012.1 加行 = 针叶族首例 cedrus 常绿 default 单卡〔Spec §5 常绿季相 Verified——FRPS 终年常绿 + NC 无秋色字段阴性 + 冬季三点直证；swatch 0x6b8273 灰绿-蓝绿中调三处同源，3a meta 侧〕；T012.2 加行 = 水杉双卡〔落叶证据建卡——Spec §5.2 四源 + s10/s04 照片；default 亮黄绿 #8ab65a / autumn 锈橙-红褐 #a55d2c 三处同源〕；T012.3 加行 = 圆柏常绿 default 单卡〔鳞叶首例——常绿无季相证据不建卡；swatch #4a5d47 深绿-灰蓝霜调三处同源〕；T025.3 批 C 三件显式无卡零新卡 id；T013.1 加行 = 东京樱花双形态卡〔花木族首成员——'foliage' 入域：**形态语义卡**（几何分源）非纯色卡，卡域语法首例记档〕；T013.4 加行 = 梅花双形态卡〔花木族第四成员——default 花期白-淡粉满壳 / foliage 花后绿叶，yedoensis 型第三例；swatch #f2e1e5/#649a4c 三处同源 import 锚定〕；T013.5 加行 = 海棠花双形态卡〔花木族第五成员·苹果属首例——default 长季·绿叶满冠（嫩绿 #6aa14d）/ blossom 花季·花叶同放（开白 #f4eaed），cerasifera 型第二例；卡 id blossom 入域（cerasifera 同 id 第二例）；swatch #6aa14d/#f4eaed 三处同源 import 锚定（SPECTABILIS_PRESET_COLOR_ANCHORS）〕；T013.6 加行 = 西府海棠双形态卡〔花木族第六成员·苹果属第二例 + 粉系主花色首例——default 长季·绿叶满冠（嫩绿 #6aa14d spectabilis 工程沿用同值）/ blossom 花季·花叶同放（开瓣瓣缘粉 #eecdda），cerasifera 型第三例；卡 id blossom 入域（cerasifera 同 id 第三例）；swatch #6aa14d/#eecdda 三处同源 import 锚定（MICROMALUS_PRESET_COLOR_ANCHORS——**单源在 profile 第三种 DAG**；CROWN_PRESETS blossom 行取远距混相 crownBlossom #e1d2d2 非近景开瓣锚——三端锚纪律）〕；T014.5 加行 = 木槿双卡〔灌木族第五成员——**default 盛花远距混相 crownBlossom #c9bdd1（观花资产花相混色 swatch——混相分层 default 位首例 ≠ 近景记账位 flowerLilac #c9b7dd）∥ foliage 浓绿 leaf #3a6344（T024 'foliage' id 域第二消费者——yedoensis/persica/mume 后灌木首例）**；'foliage' 入域 §2.1 记档；profile 锚 import 单源；无 autumn/clipped/变体〕；T014.6 加行 = 月季双卡〔灌木族第六成员·观花子域第二例 + **卡序反转第二例**——default 盛花远距混相 crownBlossom #a05855（红主读向「月月红」——混相分层 default 位第二例 ≠ 近景记账位 flowerRed #c03040）∥ foliage 绿叶 crownFoliage #40704a（**本资产新增键**——观花资产无花态冠色 = 远距读向端非近景 leaf 记账位；T024 'foliage' id 域第三消费者）；profile 锚 import 单源；无 autumn/clipped/变体〕） */
const EXPECTED_PRESETS: Record<string, readonly string[]> = {
  asset_tree_3a: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.3 批二：秋·黄褐（Forestry England + Spec §6）
  asset_tree_celtis: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.3 批二：秋·黄（OSU + 温州照片——黄主相不入橙红）
  asset_tree_camphor: [DEFAULT_COLOR_PRESET_ID],
  asset_tree_zelkova: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.3 批二：秋·橙-铜橙（OSU 变幅 + 双样木）
  asset_tree_ginkgo: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.1 试点真卡：秋·金黄（Spec §6 五源交叉 + fall 样木复证）；id 域 024.2 定稿 'autumn' 保持
  asset_tree_platanus: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.2 批一：秋·黄褐（NC + form-c 第三眼）
  asset_tree_koelreuteria: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.2 批一：秋·金黄（NC + wiki）
  asset_tree_triadica: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.2 批一：秋·绯红（NC + wiki + autumn-a/b 色占比）
  asset_tree_bischofia: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.3 批二：秋·红-红橙（Spec 1.1 增量文献四源红相裁决——峰相基调，黄主导 = 过渡态不作卡）
  asset_tree_sophora: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.2 批一：秋·金黄（NC 单源权威——有据非多源裁定）
  asset_tree_fraxinus: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.2 批一：秋·金黄（Spec 1.1 增量：主相金黄 + iNat 双照）
  asset_tree_ligustrum: [DEFAULT_COLOR_PRESET_ID],
  asset_tree_salix: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T024.2 批一：秋·黄绿（Spec 1.1 增量：NC greenish-yellow 主相——弱秋色不造金黄）
  asset_tree_cedrus: [DEFAULT_COLOR_PRESET_ID], // T012.1 针叶族首例：常绿 default 单卡（判定 8——无季相证据不建卡的正向应用；swatch 0x6b8273 三处同源）
  asset_tree_metasequoia: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T012.2 针叶族第二例：落叶证据双卡（012.2 待裁决位 4 + Spec §5.2 四源 + s10/s04 照片——default 亮黄绿 #8ab65a = needleColorSun 同值 / autumn 锈橙-红褐 #a55d2c = 锈橙×红褐中值；meta ↔ metasequoiaMaterials 构造色 ↔ CROWN_PRESETS 三处同源）
  asset_tree_juniperus: [DEFAULT_COLOR_PRESET_ID], // T012.3 针叶族第三例：常绿 default 单卡（012.3 待裁决位 4——常绿无季相证据不建卡：三源无秋色语句阴性 + 深绿全年稳定；swatch #4a5d47 = needleColorSun/Shade 严格中点——cedrus 常绿构造中点式；meta ↔ juniperusMaterials 绳卡构造色 0x4a5d47 ↔ CROWN_PRESETS 三处同源〔3b 已同值交付〕）
  asset_tree_bungeana: [DEFAULT_COLOR_PRESET_ID], // T012.4 针叶族第四例：常绿 default 单卡（012.4 待裁决位 4——常绿无季相证据不建卡：三源无秋色语句阴性 + 深绿-中绿带黄绿/灰绿全年稳定；swatch #606d47 = needleColorSun/Shade 严格中点——常绿构造中点式第三例；meta ↔ bungeanaMaterials 束卡构造色 0x606d47 ↔ CROWN_PRESETS 三处同源〔3b 已同值交付对账一致〕）
  asset_tree_kaizuka: [DEFAULT_COLOR_PRESET_ID], // T012.6 针叶族第五例：常绿 default 单卡（012.6 待裁决位 7——常绿无季相证据不建卡：四源无秋色语句阴性 +「四季常青」Verified；swatch #406d46 = needleColorSun/Shade 严格中点——常绿构造中点式第四例；meta〔constructDefaultSwatch 色值零内嵌〕↔ kaizukaMaterials 绳卡构造色 0x406d46 ↔ CROWN_PRESETS 三处同源〔3b 已同值交付〕）
  asset_tree_yedoensis: [DEFAULT_COLOR_PRESET_ID, 'foliage'], // T013.1 花木族首成员（阔叶第十四例）：**双形态卡**——default 花期满树繁花（白-淡粉晕）/ foliage 花后绿叶（亮绿）——卡 = 几何分源结构级变体（D19.2/D44——vs 族内 autumn 纯色卡；卡 id 'foliage' 入域 §2.1 记档；swatch 初值与 3b 构造色对账归合并轮；canopy 冠色覆写行随 3c 加行——本表先行声明）
  asset_tree_cerasifera: [DEFAULT_COLOR_PRESET_ID, 'blossom'], // T013.2 花木族第二成员（阔叶第十五例·彩叶 identity 首例 + 花卡语言首个复制消费者）：**双形态卡 yedoensis 镜像语义**——default 长季·紫叶满冠（claret 紫红 #6f2637）/ blossom 花季·花叶同放（粉白 #f3dfe6）——花叶同放类首例（epic 待裁决位 4）；卡 id 'blossom' 入域（§2.1 记档）；swatch 三处同源已对账（meta ↔ cerasiferaMaterials CERASIFERA_LEAF/FLOWER_CARD_COLOR ↔ CROWN_PRESETS 紫红冠色行随 3c 加行——本表先行声明）
  asset_tree_persica: [DEFAULT_COLOR_PRESET_ID, 'foliage'], // T013.3 花木族第三成员（阔叶第十六例·重瓣花语言首例 + 花色谱淡红系第三系 + 先花后叶满壳型第二例）：**双形态卡 yedoensis 型直接复制**——default 花期·淡红重瓣满壳（淡红 #f0ccd8 = profile 色锚 PERSICA_FLOWER_CARD_COLOR 单源）/ foliage 花后·绿叶（标准绿 #5f9247 = persicaMaterials PERSICA_LEAF_CARD_COLOR 3b 定档——meta swatch 校准护栏一轮已对账 '#5f9247' 三处同源）；卡 id 'foliage' 入域（§2.1 记档，yedoensis 同 id 第二例）；CROWN_PRESETS 淡红/绿双行随 3c 加行——本表先行声明
  asset_tree_mume: [DEFAULT_COLOR_PRESET_ID, 'foliage'], // T013.4 花木族第四成员（阔叶第十七例·白系回环第二点 + 单生朵卡腋生列第三式 + zigzag 强表达首例 + 先花后叶满壳型第三例）：**双形态卡 yedoensis 型直接复制第三例**——default 花期·白-淡粉单瓣满壳裸枝（白-淡粉水红 #f2e1e5 = mumeMaterials MUME_FLOWER_CARD_COLOR 单源——R−G 17 谱系链 8→17→20→36 的白系淡粉端）/ foliage 花后·绿叶满冠（rich green 中值 #649a4c = MUME_LEAF_CARD_COLOR——灰绿〔FRPS〕vs rich green〔NC〕张力取中值记档）；卡 id 'foliage' 入域（§2.1 记档，yedoensis 同 id 第三例）；CROWN_PRESETS 白系/绿双行随 3c 加行（消费 MUME_PRESET_COLOR_ANCHORS import 三处同源）——本表先行声明
  asset_tree_spectabilis: [DEFAULT_COLOR_PRESET_ID, 'blossom'], // T013.5 花木族第五成员（阔叶第十八例·苹果属首例 + 团簇卡方法复制第二消费者 + 蕾粉开白双色时相 + 花叶同放双卡 cerasifera 型第二例）：**双形态卡 cerasifera 镜像语义第二例**——default 长季·绿叶满冠（嫩绿 #6aa14d = SPECTABILIS_LEAF_CARD_COLOR 单源——blossom 幼叶与 default 成叶共用域，新叶红褐否定性直承）/ blossom 花季·花叶同放（开白 #f4eaed = SPECTABILIS_FLOWER_CARD_COLOR——白系近白端第二点：R−G 10 谱系链 8→10→17→20→36）；卡 id 'blossom' 入域（§2.1 记档，cerasifera 同 id 第二例）；CROWN_PRESETS 绿/白双行随 3c 加行（消费 SPECTABILIS_PRESET_COLOR_ANCHORS import 三处同源）——本表先行声明
  asset_tree_micromalus: [DEFAULT_COLOR_PRESET_ID, 'blossom'], // T013.6 花木族第六成员（阔叶第十九例·苹果属第二例 + 团簇卡方法复制第三消费者 + **粉系主花色首例 + 瓣内径向双色——族内首个开瓣自身双色** + 花叶同放双卡 cerasifera 型第三例）：**双形态卡 cerasifera 镜像语义第三例**——default 长季·绿叶满冠（嫩绿 #6aa14d = MICROMALUS_PRESET_COLOR_ANCHORS.leaf 单源——spectabilis 工程沿用同值，blossom 幼叶与 default 成叶共用域）/ blossom 花季·花叶同放（开瓣瓣缘粉 #eecdda = ANCHORS.flower——**谱系链第七点 R−G 33**：8→10→17→20→36·60→**33**（cerasifera 20 与 persica 36 带间）+ 蕾 carmine #e6a0b9 R−G 70 → 瓣心近白 #faf8f6 R−G 2 外深内浅瓣内径向渐变）；卡 id 'blossom' 入域（§2.1 记档，cerasifera 同 id 第三例）；CROWN_PRESETS 绿/粉双行随 3c 加行（blossom 行 = ANCHORS.crownBlossom 远距混相偏粉端 #e1d2d2 非近景开瓣锚——消费 MICROMALUS_PRESET_COLOR_ANCHORS import 三处同源，**单源在 profile 第三种 DAG**）——本表先行声明
  asset_tree_lagerstroemia: [DEFAULT_COLOR_PRESET_ID, 'blossom'], // T013.7 花木族第七成员（阔叶第二十例·千屈菜科首例〔族内首个非蔷薇科〕+ 夏花轴首例〔6–9 月〕+ 圆锥序卡花型谱系第四式 + 六瓣皱波首变 + **紫端花色首例——族内首个蓝通道主导花色 B−R ≥ +6** + 花叶同放双卡 cerasifera 型第四例〔花外缘层语义〕）：**双形态卡 cerasifera 镜像语义第四例**——default 长季·绿叶满冠（成叶中绿 #55924d = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf 单源【工程档——三志书成叶色文字缺口定档 + 避开既有 24 冠色值全仓零碰撞】；blossom 成叶与 default 共用域——夏花无幼叶相零键控）/ blossom 花季·花叶同放（远距混相紫粉端 #cbbfd4 = ANCHORS.crownBlossom——**谱系链第八点紫端首例 B−R +9**；近景开瓣三端锚 petalEdge #e1deeb〔R−G 3, B−R +10〕/ petalCore #c8bedc〔R−G 10, B−R +20——心深缘浅径向双色内端，方向与 micromalus 相反记档〕/ bud mauve #b5a3cf〔R−G 18, B−R +26〕归 3b SDF 域——远景冠色块取远距混相主调非朵级近色，三端锚分工）；卡 id 'blossom' 入域（§2.1 记档，cerasifera 同 id 第四例）；CROWN_PRESETS 绿/紫粉双行随 3c 加行（blossom 行 = ANCHORS.crownBlossom 远距混相紫粉端——消费 LAGERSTROEMIA_PRESET_COLOR_ANCHORS import 三处同源，**单源在 profile 第三种 DAG 直接复制**）——本表先行声明
  asset_shrub_euonymus: [DEFAULT_COLOR_PRESET_ID, 'clipped', 'aurea', 'albo'], // T014.1 灌木族首成员（**shrub family 首例——四卡**）：default 长季·常绿深绿满丛（深绿蜡亮 #356844——四源 dark polished/waxy lustrous green；**3c 合并对账收口 2026-10-04：3a 先锁色 #3d6b45 与 3b 锚分叉，3b 锚 EUONYMUS_PRESET_COLOR_ANCHORS.leaf 胜出——swatch import 单源**〔kaizuka/metasequoia 先例〕）/ clipped 修剪·几何球（**深绿同值 + 几何态注记——结构级变体卡**〔presetSplitsGeometry——default 自然圆丛 ∥ clipped 修剪几何球，冠色不变〕，卡 id 'clipped' 入域〔§2.1 记档——几何态卡首例，vs yedoensis 'foliage' 卡相季语义〕）/ aurea 金边·金黄混相（#7d9a4a——FRPS var. aurea-marginatus 正列 + 色域三源，材质级变体〔几何与 default 共享〕；swatch = 深绿底×金缘远读混相维持值——缘带原色锚 #e6c235 不直接用作卡面色，依据见 asset 表 EUONYMUS_PRESET_SWATCH 注）/ albo 银边·银白混相（#a9b6a2——var. albo-marginatus 正列，同上远读混相）；CROWN_PRESETS default/clipped 两行 3a 加行（3c 对账改 ANCHORS.leaf/clippedLeaf 同源——冠色 #356844；aurea/albo 远景深绿冠微偏差不建行——物种表 default 兜底）；组合卡维度缺口（金边×clipped）记档归族门
  asset_tree_osmanthus: [DEFAULT_COLOR_PRESET_ID, 'blossom'], // T013.8 花木族第八成员·§3 原批末位（阔叶第二十一例·木犀科首例〔族内第三科〕+ 秋花轴首例〔9–10 月六源〕+ 常绿花木首例〔前七成员全落叶〕+ 腋生簇布局语言第四式〔叶腋位簇〕+ 香花身份视觉代理 + **谱系链第九点淡黄-金黄系首例——族内首黄端**）：**双形态卡 cerasifera 镜像语义第五例**——default 长季·常绿满冠（**常绿身份卡——秋冬亦绿冠，族内前七成员 default 均落叶长季相的本资产新面**；远距定档 crownLeaf #496b4b = leaf 直锚 #38683a〔三源直锚 lustrous/glossy dark green〕的距离混亮工程定档 ≈ +10% 天光混相——**远近分层首例**：swatch = crownLeaf 非 leaf；blossom 成叶与 default 共用域——常绿 + 秋花无幼叶相零键控）/ blossom 花季·花叶同放（绿冠白点混相端 #889975 = ANCHORS.crownBlossom——深绿冠 crownLeaf × 腋生黄白点簇层 flower ≈ 60:40 混相〔对齐 M25 覆盖带 [0.30,0.55] 中值〕；近景朵色两端锚 flower #e6e1b4〔R−G 5 黄白端〕/ flowerGold #e1b464〔R−G 45 金黄端〕归 3b SDF 域——远景冠色块取远距混相主调非朵级近色，三端锚分工）；卡 id 'blossom' 入域（§2.1 记档，cerasifera 同 id 第五例）；CROWN_PRESETS 绿/黄白混相双行随 3c 加行（default 行 = ANCHORS.crownLeaf 远距定档 / blossom 行 = ANCHORS.crownBlossom——消费 OSMANTHUS_PRESET_COLOR_ANCHORS import 三处同源，**单源在 profile 第三种 DAG 直接复制**）——本表先行声明
  asset_signpost: [],
  asset_trashbin: [],
  asset_streetlamp: [],
  asset_parkbench: [],
  asset_hydrant: [],
  asset_bollard: [], // T025.1 批 A：显式无卡
  asset_pedestrian_barrier: [], // T025.1 批 A：显式无卡
  asset_road_barrier: [], // T025.1 批 A：显式无卡
  asset_wheelstop: [], // T025.1 批 A：显式无卡
  asset_trafficcone: [DEFAULT_COLOR_PRESET_ID, 'yellow'], // T025.1：**首个设施色卡**——default 红（GB/T 24720 5.3 宜红 + P8 橙红判读）+ 'yellow' 黄（停车场语境副卡，厂家专文 Medium）；锥变环不变；卡 id 'yellow' 入域（§2.1 记档）
  asset_speedbump: [], // T025.1 批 A：显式无卡
  asset_planter: [], // T025.2 批 B：显式无卡
  asset_leisure_table: [], // T025.2 批 B：显式无卡
  asset_parasol: [DEFAULT_COLOR_PRESET_ID, 'dark-green', 'wine-red'], // T025.2：伞面色卡（default 米白 = 园区外摆实拍主流素色 + 'dark-green' 墨绿 / 'wine-red' 酒红 = 厂家标准三色双证 Spec §3.5）；卡变只动伞面基调材质（骨架/柱/底座不变——D44 #1 同则）；swatch 与底色同源（asset 模块头 CANOPY_FABRIC_PRESETS）
  asset_bike_rack: [], // T025.2 批 B：显式无卡
  asset_cctv_camera: [], // T025.3 批 C：显式无卡（白壳/灰杆固定相——裁定 6；无 shapeFamily 声明位）
  asset_ev_charger: [], // T025.3 批 C：显式无卡（白柜+绿饰带固定双层材质相非变体——裁定 6）
  asset_manhole: [], // T025.3 批 C：显式无卡（球墨铸铁单相；盖型字样差异 = 几何/贴图域非色调语义——裁定 5）
  asset_shrub_pittosporum: [DEFAULT_COLOR_PRESET_ID, 'blossom', 'variegata'], // T014.2 灌木族第二成员（**shrub family 第二例——三卡**）：default 长季·常绿深绿满丛（深绿光亮 #31623e——四源「上面深绿色，发亮」；**材质锚 PITTOPORUM_PRESET_COLOR_ANCHORS.leaf import 单源——禁手写字面量**）/ blossom 花季·白花簇远读混相（**#537a57 绿冠泛白花雾——灌木族首例花相远读混相**：深绿冠 × 顶生白簇点层 82:18 混相〔白 #f5f2e8 ↔ 乳黄 #e8dcae 同簇转色两端中点为簇色端〕；**非近景朵色两端锚**——三端锚分工；swatch = 派生锚 PITTOPORUM_CROWN_BLOSSOM_COLOR 与 CROWN_PRESETS blossom 行同源〔osmanthus blossom swatch 同款〕，卡 id 'blossom' 入域〔§2.1 记档——cerasifera 同 id 第五例后灌木族首例〕）/ variegata 银边·乳白缘带远读混相（'Variegatum' Bean's 白边 + 'Variegata' NC State 乳白边双源，材质级变体〔几何与 default 共享〕；swatch = 派生锚 PITTOPORUM_VARIEGATA_SWATCH_COLOR——深绿底 × 乳白缘带 65:35 远读亮度加权混相〔euonymus aurea/albo 远读混相的锚表派生版，零手写十六进制〕）；CROWN_PRESETS default/blossom 两行 3c 加行（default = ANCHORS.leaf / blossom = PITTOPORUM_CROWN_BLOSSOM_COLOR 同源；variegata 远景深绿冠微偏差不建行——物种表 default 兜底）；组合卡维度缺口第二例（blossom × variegata）记档归族门，承 014.1 金边×clipped
  asset_shrub_viburnum: [DEFAULT_COLOR_PRESET_ID, 'blossom'], // T014.3 灌木族第三成员（**shrub family 第三例——两卡，契约定稿后首个纯消费成员**）：default 长季·常绿深绿宽幅密丛（深绿光泽 #2e5e40——四源「上面深绿色有光泽」；G−R 48 族内最深绿端；**profile 锚 VIBURNUM_PRESET_COLOR_ANCHORS.leaf import 单源——禁手写字面量，014.3 起 preset 色锚冻结表落 profile〔灌木族首例的 profile 单源 DAG——euonymus/pittosporum 材质侧 DAG 的演进记档〕**）/ blossom 花季·覆冠白花远读混相（**#6a8b74 覆冠白花混相——「completely covering the plant」覆冠直句 [6] 的高花盖度端**：深绿冠 leaf × 覆冠白花层 flowerWhite ≈ 70:30 派生锚〔vs pittosporum 82:18 更稀端——照片远距 18.3% 覆盖带〕；**非近景朵色两端锚** flowerWhite #f6f4ec / flowerCream #efe7c6〔白→黄白同簇转色归 3b SDF 域——三端锚分工〕；swatch = ANCHORS.crownBlossom 与 CROWN_PRESETS blossom 行同源〔冻结表直供——vs pittosporum asset 入口派生位的 DAG 演进〕，卡 id 'blossom' 入域〔cerasifera 同 id 第五例后灌木族第二例〕）；**无 clipped**（裁定 5——高绿篱墙/绿墙形制与修剪几何「球」机制不匹配，盒形包络新契约位记档归族门）**、无变体卡**（'Variegatum' 两轮园艺源查证不成立——市售为他种同名）；CROWN_PRESETS default/blossom 两行 3c 加行（default = ANCHORS.leaf / blossom = ANCHORS.crownBlossom 同源——**冠变干不变**：两卡干/骨架/皮相同渲）；果不建模（NC State Non-showy 权威——果卡线第四数据点不支持开线归族门）
  asset_shrub_nandina: [DEFAULT_COLOR_PRESET_ID, 'autumn'], // T014.4 灌木族第四成员（**shrub family 第四例——两卡**）：default 长季·常绿深绿疏朗丛（深绿 #2c5a4c = ANCHORS.leaf——「上面深绿色」FRPS 主锚志书级 + bluish-green 张力端分置记档〔蓝绿调 undertone 归 3b 键控〕；**profile 锚 NANDINA_PRESET_COLOR_ANCHORS import 单源——禁手写字面量，014.3 起 profile 单源 DAG 第二例**）/ autumn 秋冬·红叶红果同窗（**#7b3a41 = autumn×0.65 + leaf×0.25 + fruit×0.10 65:25:10 派生锚 crownAutumn**——P3「约半树红橙铜调叶冠 + 红果同窗」的远读混相〔红叶主导 + 绿叶保留 + 红果点彩〕；**卡 id 'autumn' 沿 T024 域——灌木族首例 autumn id 卡**〔vs 前三成员 blossom 花相卡——观叶季相卡位；**果卡线开线首例的注册面记档**：autumn 卡 = 红叶键控 + 顶生果序卡新增人口的结构级分源〕；swatch = ANCHORS.crownAutumn 与 CROWN_PRESETS autumn 行同源〔冻结表直供〕）；**无 clipped**（裁定 6——本种消费形制 = 色带列植/石景配植自然丛，昆明局政府源消费位全景无修剪几何语义）、**无变体卡**（'Nana'/'Fire Power' 不育矮型组与原种身份反向——记档归族门变体线）；CROWN_PRESETS default/autumn 两行 3c 加行（default = ANCHORS.leaf / autumn = ANCHORS.crownAutumn 同源——**冠变干不变**：两卡干/骨架/皮相同渲）
  asset_shrub_hibiscus: [DEFAULT_COLOR_PRESET_ID, 'foliage'], // T014.5 灌木族第五成员（**shrub family 第五例——两卡 + 族内观花子域首例**）：default 盛花·淡紫粉花满丛（**#c9bdd1 = crownBlossom 淡紫粉花 × 浓绿叶远距混相**——(201,189,209) B−R = +8 紫端；花色谱白/淡粉红/淡紫/紫红四端点 Verified 的远读统计混相主位〔端点 Verified、配比 Unknown——3b aLeafRand 统计谱〕；**观花资产 default 即身份卡**〔任务书裁定 2——散布链恒 default ⇒ 观花资产散布永不观花的反向锁定〕；swatch = ANCHORS.crownBlossom 与 CROWN_PRESETS default 行同源〔**混相分层 default 位首例**：≠ 近景 default 材质记账位 flowerLilac #c9b7dd——远读混相基调 vs 近景朵级谱端的三端锚分工；profile 锚 HIBISCUS_PRESET_COLOR_ANCHORS import 单源——禁手写字面量，014.3 起 profile 单源 DAG 第三例〕）/ foliage 无花·浓绿叶丛（**#3a6344 = ANCHORS.leaf 盛夏浓绿**——「花叶同放」盛夏浓绿读向 Spec §5.1；G−R = 41 深绿主锚 + **同绿对教训锁：≠ euonymus/osmanthus/pittosporum/viburnum/nandina 五值逐位**；T024 'foliage' id 域第二消费者〔yedoensis/persica/mume 乔木三例后灌木首例语义位〕——花后/非盛花读向的绿叶冠，叶色两卡同源）；**无 autumn**（裁定 6——落叶灌木：裸枝冬态与黄叶秋相均非身份级色征，季相卡位记档归族门）、**无 clipped**（消费形制 = FRPS「主供园林观赏用」自然丛——绿篱修剪态归散布线）、**无变体卡**（8 变型园艺谱归族门变体线——裁定 5）；CROWN_PRESETS default/foliage 两行 3c 加行（default = ANCHORS.crownBlossom / foliage = ANCHORS.leaf 同源——**冠变干不变**：两卡干/骨架/皮相同渲）
  asset_shrub_rosa: [DEFAULT_COLOR_PRESET_ID, 'foliage'], // T014.6 灌木族第六成员（**shrub family 第六例——两卡 + 族内观花子域第二例 + 卡序反转第二例**）：default 盛花·红粉花满丛（**#a05855 = crownBlossom 红主读向花 × 暗绿叶远距混相**——(160,88,85) R 通道主相红调〔「月月红」名锚红主读向 + FRPS 红首列的远读统计混相主位；红/粉红/白稀/紫端四端点 Verified〔端点 Verified、配比 Unknown——3b aLeafRand 统计谱〕；**观花资产 default 即身份卡**〔任务书裁定 2——散布链恒 default；连续花期 4–9 月六个月长窗统计态——朵级时相零承诺〕；swatch = ANCHORS.crownBlossom 与 CROWN_PRESETS default 行同源〔**混相分层 default 位第二例**：≠ 近景 default 材质记账位 flowerRed #c03040——远读混相基调 vs 近景朵级谱端的三端锚分工；profile 锚 ROSA_PRESET_COLOR_ANCHORS import 单源——禁手写字面量，014.3 起 profile 单源 DAG 第四例〕）/ foliage 无花·绿叶丛（**#40704a = ANCHORS.crownFoliage 叶绿锚远距提亮派生端**——(64,112,74)；**本资产新增键的双行需求**：观花资产无花态冠色 = 远距读向端非近景记账位 leaf #2f5a37〔hibiscus 单 crownBlossom + leaf 直锚的卡序反转第二例扩展——双键双行〕；T024 'foliage' id 域第三消费者〔yedoensis/persica/mume/hibiscus 四例后〕——花后/非盛花读向的绿叶冠，叶色两卡同源）；**无 autumn**（裁定 8——落叶灌木同 014.5 处置：裸枝冬态非身份级色征，季相卡位记档归族门）、**无 clipped**（消费形制 = FRPS「庭园普遍栽培」自然丛）、**无变体卡**（现代月季六品种群 + 三变种谱归族门变体线——裁定 6）；CROWN_PRESETS default/foliage 两行 3c 加行（default = ANCHORS.crownBlossom / foliage = ANCHORS.crownFoliage 同源——**冠变干不变**：两卡干/骨架/皮相同渲）
  asset_seedstack: [], // DEV 管线验证资产：显式无卡
};

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

describe('程序化资产色卡契约（T024.1，D44 #2 整表锁）', () => {
  const metas = collectProceduralAssetMetas();

  it('51 资产色卡映射整表：卡 id 集合与 EXPECTED_PRESETS 逐资产全等', () => {
    expect(metas.length).toBe(Object.keys(EXPECTED_PRESETS).length); // 双向：多登/漏登皆红
    for (const meta of metas) {
      expect(Object.keys(EXPECTED_PRESETS)).toContain(meta.id);
      expect(meta.presets.map((p) => p.id)).toEqual(EXPECTED_PRESETS[meta.id]);
    }
  });

  it('卡 id 资产内唯一（重复 id = 声明笔误）', () => {
    for (const meta of metas) {
      const ids = meta.presets.map((p) => p.id);
      expect(new Set(ids).size, meta.id).toBe(ids.length);
    }
  });

  it('非空卡集的 default 卡必在且居首（DEFAULT_COLOR_PRESET_ID 单一真相源）', () => {
    for (const meta of metas) {
      if (meta.presets.length === 0) continue; // 空数组 = 显式无卡（合法态）
      expect(meta.presets[0]!.id, meta.id).toBe(DEFAULT_COLOR_PRESET_ID);
    }
  });

  it('乔木族（family broadleaf）非空断言——至少 default 卡（族门承接面在现役 19 树上锁定）', () => {
    const trees = metas.filter((m) => m.taxonomy.family === 'broadleaf');
    expect(trees.length).toBe(21); // T013.8 桂花第二十一例（broadleaf 计数 20→21——花木族第八成员·§3 原批末位：木犀科首例 + 秋花轴首例 + 常绿花木首例 + 腋生簇布局第四式 + 香花视觉代理）
    for (const meta of trees) {
      expect(meta.presets.length > 0, meta.id).toBe(true);
    }
  });

  it('浏览语义三字段：label 非空、swatch 合法 hex 数据色（色点 UI 唯一视觉来源——缩略图不随卡重渲）', () => {
    for (const meta of metas) {
      for (const preset of meta.presets) {
        expect(typeof preset.label === 'string' && preset.label !== '', `${meta.id}:${preset.id} label`).toBe(true);
        expect(preset.swatch, `${meta.id}:${preset.id} swatch`).toMatch(HEX_COLOR);
      }
    }
  });

  it('canopy 冠色覆写表与声明卡集同源：只覆盖已声明树种卡（22 行终态——ginkgo 试点 + 批一 6 树 + 批二 4 树 + cedrus 常绿单卡 + metasequoia 双卡〔T012.2〕+ juniperus 常绿单卡〔T012.3〕+ bungeana 常绿单卡〔T012.4〕+ kaizuka 常绿单卡〔T012.6——3a 先锁色，物种表行随 3c〕+ yedoensis 双形态卡〔T013.1 花木族首成员——3b 已加行：花相白粉晕 / 叶相亮绿「冠变干不变」推广首例；物种表行随 3c〕+ cerasifera 双形态卡〔T013.2 花木族第二成员——3c 加行：default 紫红 claret **canopy 第三色相首例** / blossom 粉白，yedoensis 镜像语义；物种表行同步 3c〕+ persica 双形态卡〔T013.3 花木族第三成员——3c 加行：default 淡红 **花色谱第三系身份锚**（谱系 R−G 链 8→20→36）/ foliage 标准绿，yedoensis 型第二例；物种表行同步 3c〕+ mume 双形态卡〔T013.4 花木族第四成员——3c 加行：default 白-淡粉水红 **白系回环第二点**（谱系 R−G 链 8→17→20→36 淡粉端扩展档）/ foliage rich green 中值，yedoensis 型第三例；物种表行同步 3c——消费 MUME_PRESET_COLOR_ANCHORS import 三处同源〕+ spectabilis 双形态卡〔T013.5 花木族第五成员·苹果属首例——3c 加行：default 嫩绿 #6aa14d / blossom 开白 **#f4eaed 白系近白端第二点**（谱系 R−G 链 8→10→17→20→36），cerasifera 型第二例；物种表行同步 3c——消费 SPECTABILIS_PRESET_COLOR_ANCHORS import 三处同源〕+ micromalus 双形态卡〔T013.6 花木族第六成员·苹果属第二例 + **粉系主花色首例**——3c 加行：default 嫩绿 #6aa14d（spectabilis 工程沿用同值）/ blossom **远距混相偏粉端 #e1d2d2（R−G 15）非近景开瓣锚 #eecdda（R−G 33）**——crownBlossom 锚 = ANCHORS 设位，cerasifera 型第三例；物种表行同步 3c——消费 MICROMALUS_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ lagerstroemia 双形态卡〔T013.7 花木族第七成员·千屈菜科首例 + **紫端花色首例**——3c 加行：default 成叶中绿 #55924d（工程档零碰撞）/ blossom **远距混相紫粉端 #cbbfd4（B−R +9 谱系链第八点紫端首例——族内首个蓝通道主导花色）**——crownBlossom 锚 = ANCHORS 设位，cerasifera 型第四例；物种表行同步 3c——消费 LAGERSTROEMIA_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ osmanthus 双形态卡〔T013.8 花木族第八成员·§3 原批末位——3c 加行：default **远距定档 crownLeaf #496b4b（远近分层首例——物种表冠色 ≠ 近景叶卡记账位 leaf #38683a 的距离混亮工程定档；常绿深绿冠 = 香花视觉代理绿基底）** / blossom **绿冠白点混相端 #889975（谱系链第九点淡黄-金黄系首例——族内首黄端）**——crownBlossom 锚 = ANCHORS 设位，cerasifera 型第五例；物种表行同步 3c——消费 OSMANTHUS_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ viburnum 双卡〔T014.3 灌木族第三成员·shrub 第三键——default 深绿光泽 leaf 直锚 #2e5e40 / blossom 覆冠白花混相 crownBlossom #6a8b74（**profile 冻结表直供——单源在 profile 的灌木首例**；无 clipped 无变体行）〕+ nandina 双卡〔T014.4 灌木族第四成员·shrub 第四键——default 深绿 leaf 直锚 #2c5a4c / **autumn 红叶红果同窗混相 crownAutumn #7b3a41（族内首例 autumn id 冠色行——观叶季相覆写 + 果卡线开线首例冠色面；profile 冻结表直供）**，无 clipped 无变体行〕 + hibiscus 双卡〔T014.5 灌木族第五成员·shrub 第五键——**default 盛花远距混相 crownBlossom #c9bdd1（观花资产远读身份位：花卡 @canopy 观距亚像素 ⇒ 花色冠混相经冠色行承载——混相分层 default 位首例 ≠ 近景记账位 flowerLilac #c9b7dd）** / foliage 浓绿 leaf 直锚 #3a6344（foliage id 灌木首例语义位——远近所见即所得），无 autumn〔落叶季相归族门〕无 clipped 无变体行〕 + rosa 双卡〔T014.6 灌木族第六成员·shrub 第六键 + 观花子域第二例·**卡序反转第二例**——**default 盛花远距混相 crownBlossom #a05855（红主读向「月月红」——混相分层 default 位第二例 ≠ 近景记账位 flowerRed #c03040）** / foliage 绿叶 crownFoliage #40704a（**本资产新增键**：观花资产无花态冠色 = 远距读向端非近景 leaf 记账位——hibiscus 单 crownBlossom + leaf 直锚的扩展），无 autumn〔落叶季相归族门〕无 clipped 无变体行〕，防两处卡集漂移）', () => {
    expect(Object.keys(BROADLEAF_CANOPY_CROWN_PRESETS).length).toBe(30); // 行数锁：11 阔叶秋卡 + cedrus + metasequoia + juniperus + bungeana + kaizuka + yedoensis + cerasifera + persica + mume + spectabilis + micromalus + lagerstroemia + osmanthus + euonymus + pittosporum + viburnum + hibiscus + rosa（龙柏 default 单卡 / 东京樱花·紫叶李·碧桃·梅花·海棠花·西府海棠·紫薇·桂花双形态卡 / **冬青卫矛 default+clipped 双 preset 行——单资产一键〔Object.keys 按资产计 = +1〕：灌木首例 + 几何态卡入冠色表首例** / **海桐 default+blossom 双 preset 行——灌木第二键：灌木族首例花相覆写行〔blossom 远读混相派生锚〕，variegata 不建行** / **珊瑚树 default+blossom 双 preset 行——灌木第三键：花相覆写行第二例〔profile 冻结表 crownBlossom 直供——单源在 profile 的灌木首例〕，无 clipped 无变体** + **南天竹 default+autumn 双 preset 行——灌木第四键：族内首例 autumn id 冠色行〔观叶季相覆写——T024 域承接；autumn = crownAutumn 65:25:10 红叶红果同窗远读混相锚，果卡线开线首例的冠色面〕，无 clipped 无变体** + **木槿 default+foliage 双 preset 行——灌木第五键：观花子域首例〔default 盛花混相 crownBlossom / foliage leaf 直锚〕** + **月季 default+foliage 双 preset 行——灌木第六键：观花子域第二例·卡序反转第二例〔default 盛花红粉混相 crownBlossom / foliage crownFoliage 新键——本资产新增键双行〕**——卡 id 与 EXPECTED_PRESETS 冻结一致）
    expect(Object.keys(BROADLEAF_CANOPY_CROWN_PRESETS.asset_tree_metasequoia ?? {}).sort()).toEqual(['autumn', 'default']); // 水杉双卡冻结（'default','autumn'——三处同源）
    for (const [assetId, cards] of Object.entries(BROADLEAF_CANOPY_CROWN_PRESETS)) {
      const declared = EXPECTED_PRESETS[assetId];
      expect(declared, `canopy 覆写表含未声明资产: ${assetId}`).toBeDefined();
      for (const presetId of Object.keys(cards)) {
        expect(declared, `canopy 覆写卡未声明: ${assetId}:${presetId}`).toContain(presetId);
      }
    }
  });
});
