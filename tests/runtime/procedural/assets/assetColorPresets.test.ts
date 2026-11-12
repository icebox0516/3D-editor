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
import { SPECIES_REGISTRY } from '../../../../src/runtime/procedural/tree/speciesRegistry';

/** 51 资产色卡映射整表（值域依据 docs/procedural-assets/metadata-taxonomy.md §2.1；T024.3 批二收官 = **13 树卡集全量终态**：11 树双卡 default+autumn + camphor/ligustrum 常绿单卡终态；设施/DEV 空数组显式无卡；卡 id 域 = {'default','autumn'} + T025.1 增 'yellow'〔设施色卡首例——交通锥〕+ T025.2 增 'dark-green'/'wine-red'〔遮阳伞伞面素色相副卡，Spec §3.5 厂家标准三色聚簇〕+ T012.1 加行 = 针叶族首例 cedrus 常绿 default 单卡〔Spec §5 常绿季相 Verified——FRPS 终年常绿 + NC 无秋色字段阴性 + 冬季三点直证；swatch 0x6b8273 灰绿-蓝绿中调三处同源，3a meta 侧〕；T012.2 加行 = 水杉双卡〔落叶证据建卡——Spec §5.2 四源 + s10/s04 照片；default 亮黄绿 #8ab65a / autumn 锈橙-红褐 #a55d2c 三处同源〕；T012.3 加行 = 圆柏常绿 default 单卡〔鳞叶首例——常绿无季相证据不建卡；swatch #4a5d47 深绿-灰蓝霜调三处同源〕；T025.3 批 C 三件显式无卡零新卡 id；T013.1 加行 = 东京樱花双形态卡〔花木族首成员——'foliage' 入域：**形态语义卡**（几何分源）非纯色卡，卡域语法首例记档〕；T013.4 加行 = 梅花双形态卡〔花木族第四成员——default 花期白-淡粉满壳 / foliage 花后绿叶，yedoensis 型第三例；swatch #f2e1e5/#649a4c 三处同源 import 锚定〕；T013.5 加行 = 海棠花双形态卡〔花木族第五成员·苹果属首例——default 长季·绿叶满冠（嫩绿 #6aa14d）/ blossom 花季·花叶同放（开白 #f4eaed），cerasifera 型第二例；卡 id blossom 入域（cerasifera 同 id 第二例）；swatch #6aa14d/#f4eaed 三处同源 import 锚定（SPECTABILIS_PRESET_COLOR_ANCHORS）〕；T013.6 加行 = 西府海棠双形态卡〔花木族第六成员·苹果属第二例 + 粉系主花色首例——default 长季·绿叶满冠（嫩绿 #6aa14d spectabilis 工程沿用同值）/ blossom 花季·花叶同放（开瓣瓣缘粉 #eecdda），cerasifera 型第三例；卡 id blossom 入域（cerasifera 同 id 第三例）；swatch #6aa14d/#eecdda 三处同源 import 锚定（MICROMALUS_PRESET_COLOR_ANCHORS——**单源在 profile 第三种 DAG**；CROWN_PRESETS blossom 行取远距混相 crownBlossom #e1d2d2 非近景开瓣锚——三端锚纪律）〕；T014.5 加行 = 木槿双卡〔灌木族第五成员——**default 盛花远距混相 crownBlossom #c9bdd1（观花资产花相混色 swatch——混相分层 default 位首例 ≠ 近景记账位 flowerLilac #c9b7dd）∥ foliage 浓绿 leaf #3a6344（T024 'foliage' id 域第二消费者——yedoensis/persica/mume 后灌木首例）**；'foliage' 入域 §2.1 记档；profile 锚 import 单源；无 autumn/clipped/变体〕；T014.6 加行 = 月季双卡〔灌木族第六成员·观花子域第二例 + **卡序反转第二例**——default 盛花远距混相 crownBlossom #a05855（红主读向「月月红」——混相分层 default 位第二例 ≠ 近景记账位 flowerRed #c03040）∥ foliage 绿叶 crownFoliage #40704a（**本资产新增键**——观花资产无花态冠色 = 远距读向端非近景 leaf 记账位；T024 'foliage' id 域第三消费者）；profile 锚 import 单源；无 autumn/clipped/变体〕；T014.7 加行 = 杜鹃双卡〔灌木族第七成员——卡序反转惯例第三例·纯消费验证：default 盛花远距混相 crownBlossom #a45748（鲜红「映山红」）∥ foliage crownFoliage #417050；profile 锚 import 单源〕；T014.8 加行 = 山茶双卡〔灌木族第八成员·观花子域第四例：**default 盛花远距混相 crownBlossom #8f4a44（红主「山茶」名锚——疏花大朵红主读向远读混相 ≠ 近景记账位 flowerRed #c0262c）∥ foliage 绿叶 crownFoliage #3a5f4c（观花资产无花态远距读向端——rosa/rhododendron crownFoliage 同构链）**；profile 锚 import 单源〔色锚冻结表第四例〕；无 autumn〔常绿〕/clipped/变体〕） */
const EXPECTED_PRESETS: Record<string, readonly string[]> = {
  // 乔木/灌木物种行：自单源物种表派生（T032 阶段三——色卡 id 序 = row.presets；锁面 =
  // 注册表 presets ↔ *.asset.ts meta.presets 双向独立成面对账，行内色证注释随行迁至
  // speciesRegistry，判别力不减）
  ...Object.fromEntries(Object.values(SPECIES_REGISTRY).map((row) => [row.assetId, row.presets])),
  // 设施 / DEV 资产手维行（非物种——设施色卡新增仍在此登表）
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
  asset_sedan: [DEFAULT_COLOR_PRESET_ID, 'black', 'gray', 'silver', 'red', 'blue'], // T026.1 车辆域首例色卡——「一资产多卡同几何」首证（resolvePoolKey size:1 通路载体）：default 白权重主卡（中国白 57–58%）+ black/gray/silver 中性簇 + red/blue 点缀（Spec §4.3 中国流行度降序；hex 全落 §4.2 实测簇区间）；车变轮不变（只改车漆基调组，轮组/玻璃/塑件分层不变）
  asset_suv: [DEFAULT_COLOR_PRESET_ID, 'black', 'gray', 'silver', 'red', 'blue'], // T026.3 车辆批二——SUV 六卡沿轿车域（Spec §SUV 4：色域按中国私家车流整体分布映射，hex 引轿车同涂层体系实测簇；size:1 卡链第五消费者）；车变轮不变（行李架/黑色包边/轮组恒定）
  asset_shuttle: [DEFAULT_COLOR_PRESET_ID, 'green', 'yellow'], // T026.3 车辆批二——接驳车园区语境三卡：default 工业素色白权重主卡 + green 青绿 / yellow 明黄变体（hex 为工业漆候选区间取值非实测锚——Spec §接驳车 4 明确标档；卡 id 'green' 入域记档；size:1 卡链第六消费者）；卡变只动车漆基调组（浅色顶棚/座椅色块/轮组跨卡恒定）
  asset_truck: [DEFAULT_COLOR_PRESET_ID, 'blue', 'green'], // T026.3 车辆批二——货车**驾驶室漆**三卡：default 白主流 + blue 蓝 / green 绿厂色变体（hex 候选区间取值非实测锚——Spec §货车 4 标档；size:1 卡链第七消费者）；**厢体恒白独立恒定组不入卡**（单 varying 层纪律——灰厢变体不立卡记档）；车变厢不变、车变轮不变
  asset_bicycle: [DEFAULT_COLOR_PRESET_ID, 'silver', 'gray', 'blue', 'green', 'white'], // T026.4 自行车**车架漆**六卡（size:1 卡链第八消费者〔D50〕）：default 消光炭黑权重主卡（传统 28″ 黑色经典相 + 厂商消光木炭灰带双证据）+ silver 珍珠银灰 / gray 消光深灰（厂商城市色板中性消光簇）+ blue 共享蓝 / green 青桔青绿（共享色系点缀）+ white 雪山白（Escape 色板在列可选卡）；hex 全落 Spec §6.2 证据色相域候选带（色板仅色名无色值——候选带标 Inferred）；车变轮不变（胎/鞍/把胶/辐条/金属件/挡泥板/车筐恒色结构面，跨卡几何共享）
  asset_people_standing: [DEFAULT_COLOR_PRESET_ID, 'black', 'white', 'gray', 'khaki', 'blue'], // T026.2 人物域首例服装卡——便装六卡（standing/walking 共享 peopleConfigs CASUAL_UPPER_PRESETS 单源）：default 深藏青（街景快筛主导簇 Spec §4.2，中性主导证据）+ black/white/gray/khaki/blue；衣变体不变（只改上装基调面，下装中性深固定——D44 #1 人物移植）
  asset_people_walking: [DEFAULT_COLOR_PRESET_ID, 'black', 'white', 'gray', 'khaki', 'blue'], // T026.2 人物域首例组——便装六卡与 standing 同组复用（姿态/身份 = 资产 id ∥ 服装色 = preset 卡，双轴分离）
  asset_people_worker: [DEFAULT_COLOR_PRESET_ID, 'sanitation', 'security', 'cleaner'], // T026.2 worker 专属制服四卡：default 荧光黄绿（GB 20653 高可视语义 + pixel #A8D848）/ sanitation 环卫橘红（#F04800–60 带下缘）/ security 保安深蓝（#181830 带）/ cleaner 保洁灰（Spec §4.1）；反光条与下装跨卡恒定
  asset_garden_rock: [DEFAULT_COLOR_PRESET_ID, 'ochre', 'moss'], // T027.1 自然小物首例——景观石**石色/覆着**三卡（nature 大类色卡首例·natural-prop family 首例值；size:6 多槽 × 卡正交首例——槽谱位跨卡几何共享）：default 灰青（最常见 ≥4 源——英石青灰黑/青石青灰/湖石灰 Spec §5）/ ochre 黄褐（黄蜡石橙黄—蜡黄 + 蜡状光泽）/ moss 苔面（苔覆 Verified 三文本源 + 照片下部 50–67%——rock-moss 配方 v 域苔被带：下部苔绿→上部灰青石本色）；石变埋深不变（跨卡几何逐位同构——只改石面基调材质，D44 #1 同则）
  asset_tree_stump: [DEFAULT_COLOR_PRESET_ID, 'decayed'], // T027.2 自然小物第二例——树桩**皮相**双卡（natural-prop family 第二消费者；size:6 多槽 × 卡正交——槽谱位跨卡几何共享）：default 新鲜（浅黄白断面 + 完整皮 camphor 灰褐纵裂基——Spec §4 新鲜相） / decayed 腐朽（皮剥落谱灰暗端 + 苔覆带 v∈[0.30,0.62]——Spec §4 腐朽相 + 侧面苔覆 40–70%）；**断面年轮面恒色不入卡**（组 1 两卡同值 stump-face 共享键——待裁决位 5 裁定）；石变埋深不变同则（跨卡几何逐位同构）
  asset_field_rock: [DEFAULT_COLOR_PRESET_ID, 'ochre', 'moss'], // T027.3 自然小物第三例——野石**石色/覆着**三卡（natural-prop family 第三消费者·散布消费主力；size:6 多槽 × 卡正交——槽谱位跨卡几何共享）：default 灰青 #727d85（野石露面灰白-浅灰读向——Spec §5 灰青卡承接 + P1/P5 照片）/ ochre 黄褐 #b08a4f（锈橙-褐灰河卵石带——Spec §5 黄褐卡承接 + P1 锈橙混色）/ moss 苔面 #7b8760（**野外语境覆位**：溪流石上部+侧面 ~70% [P5] vs 观赏语境下部带——pebble-moss 上部苔被带新键，rock-moss 下部带语境相反不直复用）；干石卡按磨圆谱位分基面（棱角/次棱槽 rock-grain 风化粗面 ∥ 圆/次圆槽 pebble-smooth 河磨光滑零方向槽）；石变埋深不变同则（跨卡几何逐位同构——单值形态组数恒 1 不随卡变）
  asset_deadwood: [DEFAULT_COLOR_PRESET_ID, 'decayed'], // T027.4 自然小物第四例——枯倒木**皮相**双卡（natural-prop family 第四消费者·散布消费候选；size:6 多槽 × 卡正交——槽谱位跨卡几何共享）：default 新鲜（完整皮 camphor 灰褐纵裂基 stump-bark 直复用——Spec §4 Ⅰ–Ⅱ 新鲜相；**无苔覆 = 设计取舍记档**：DB44 判据链苔藓 Ⅲ 级起始，Ⅰ–Ⅱ 皮上无苔生物学成立）/ decayed 腐朽（皮剥落谱灰暗端 + **苔覆 u 域重力梯度带**〔上面 70–90% → 侧面 20–50% 递减 → 底面 0–5%——Spec §6 + 覆位语境链第三数据点〕——deadwood-bark-decayed 新键：树桩侧面带 v 位置带语境不同即新键，剥落/灰白语言承接）；**断面年轮面恒色不入卡**（组 1 两卡同值 stump-face 共享键——027.2 同则）；木变埋深不变同则（跨卡几何逐位同构——微陷长轴接触跨卡同构）
  asset_stepping_stone: [DEFAULT_COLOR_PRESET_ID, 'ochre', 'moss'], // T027.5 自然小物第五例——汀步石**石色/覆着**三卡（natural-prop family 第五消费者·散布消费最强候选；size:6 多槽 × 卡正交——槽谱位跨卡几何共享；色值链沿 027.1 承接 Spec §5 色域承接节：灰青为主青石第一石种）：default 灰青 #67707a（青石板为汀步第一石种 [P4][13][20]——Spec §5）/ ochre 黄褐 #b08a4f（黄木纹/虎皮黄碎拼次要带——快照簇）/ moss 苔面 #7b8760（**踩踏排除带覆位**：踏面中央排除〔低覆/光秃〕+ 顶面边缘/石缝富集 + 侧面/水线苔藻带 [P6][P1] 双问 + 「苔痕点点」低-中覆点缀级 [1]——stepping-moss 新键：rock-moss 下部带画在侧壁下部 = 座埋段语义错 ∥ pebble-moss 上部带画在顶面全域 = 踏面满苔与踩踏排除正相反——**覆位语境链第四数据点**：主导因子从受光/重力变为功能踩踏排除）；干石双卡同键 stepping-grain（**rock-grain 直复用否决**——竖向侵蚀槽 vnoise(u×34,v×2.4) 在汀步极坐标顶面帧读作放射长纹+极点星爆，四个表面谱位无一支持 + 侧面矮环带无雨水竖直侵蚀语境——027.3 读向矛盾分基面先例同构）；石变埋深不变同则（跨卡几何逐位同构——功能踏面座置跨卡同构）
  asset_rockery: [DEFAULT_COLOR_PRESET_ID, 'weathered', 'moss'], // T027.6 自然小物第六例——假山叠石**石色/覆着**三卡（natural-prop family 第六消费者·手放置组景主景件；size:6 多槽 × 卡正交——槽谱位跨卡几何共享；黄石色带 = 橙黄/土黄/灰褐 [2][5][P1] + 选石三规律「石色统一」）：default 土黄 #b08a4f（黄石主调——橙黄/土黄端〔027.1 ochre 色值链同源；非蜡状糙度回升〕）/ weathered 灰褐 #8a7a66（风化灰褐变体——Spec §8 灰褐端，风化斑驳高糙）/ moss 苔面 #7b8760（**石缝富集覆位**：缝壁/块缘 rim 线最浓 + 下部/近水带叠加 + 顶部受光排除〔「山阴深谷有，向阳突山无」[6] + 狮子林石缝古树 [8] + 四照片判读一致〕——rockery-moss 新键：覆位主导因子第五异 = **结构缝隙**〔多石复合体独有缝隙微湿地〕——**覆位语境链第五数据点**：置石下部带∥野石上部带∥倒木梯度带∥汀步踩踏排除带∥叠山石缝富集带）；干石双卡同键 rockery-grain（**rock-grain 直复用否决**——竖向侵蚀槽 vnoise(u×34,v×2.4) 的 u 为空间环绕坐标，本资产 u = 缝场语义场〔seam 距离 σ〕→ **等缝距轮廓环**读向畸变——027.3 读向矛盾分基面先例在**语义距离场帧**的同构〔帧域第三次检验〕）；石变埋深不变同则（跨卡几何逐位同构——整体拉底跨卡同构）
  asset_seedstack: [], // DEV 管线验证资产：显式无卡
  asset_pergola: [DEFAULT_COLOR_PRESET_ID, 'carbonized'], // T028.1 建筑件域首例——廊架**木色**双卡（architecture/structure 首消费者；防腐木棕域 Verified 双相〔Spec §5 色卡证据节〕）：default 红棕 #8a5a3a（主域——P1 庭院/P3 产品照双问一致红棕实调）/ carbonized 碳化棕 #5e3a28（P3 深红棕端 + 木油改色域〔碳化/胡桃〕卡名参考——金黄→棕文本域 [14] 内深端）；**木变栓不变**（D44 #1「冠变干不变」同则——换卡只改基调木面〔柱/梁/格栅/坐凳〕，螺栓金属组恒定）+ 跨卡几何逐位同构（presetSplitsGeometry 不声明——D44 #3 自动生效）；金属灰候选 Inferred 级不进首版（Spec 证据分级纪律——留增补轮）
  asset_guard_booth: [DEFAULT_COLOR_PRESET_ID, 'police'], // T028.2 建筑件域第二例——岗亭**亭体色**双卡（architecture/structure 第二消费者；Spec §5 色卡证据节 Verified 双卡）：default 门卫银白 #c9ced4（不锈钢沙光板本色银灰——[5] 0.8mm 沙光板 + [P1][P3] 判读一致；双段同色）/ police 警务蓝白 #2b4a75（警察蓝标准配色 + 上白下蓝双段——[10 快照][16][P4 快筛] 三载体；下段裙板 #2b4a75 / 上段楣顶 #e8eaec，swatch 与下段裙板主调同源）；**板变框玻不变**（D44 #1「冠变干不变」同则建筑件第二例——换卡只改围护板基调两组〔0 裙板组 + 1 上楣/檐顶组〕，框架/玻璃/底架与分层划分恒定）+ 跨卡几何逐位同构（presetSplitsGeometry 不声明——D44 #3 自动生效）；深灰/棕白/白+檐带字 Inferred 候选不进首版（D44 #7——留增补轮）
  asset_power_cabinet: [DEFAULT_COLOR_PRESET_ID, 'teal-green'], // T028.3 建筑件域第三例——配电柜**柜体板面色**双卡（architecture/structure 第三消费者；Spec §2 #21/#22 色卡证据节 Verified 双卡）：default 电气灰 #c5c7c4（RAL 7035 电气灰 RGB 197,199,196——配电箱/高低压开关柜标配色，快照簇×3 + 正泰 Pantone 428C 互证）/ teal-green 青绿 #2dbea5（绿色域卡——P3 双问 RGB 目测 (30,190,165) ↔ 终审亲判 (45,190,165) 同色域取终审值，青绿/孔雀绿档；墨绿 [Q4]/RAL 6027 淡绿为谱带变体端记档）；**板变色带/框架/警示件不变**（D44 #1「冠变干不变」同则建筑件第三例——换卡只改板面组〔0 柜体+门扇+檐板〕基调底材 color，深色构件/五金/基座/警示件五层与分层划分恒定）+ 跨卡几何逐位同构（presetSplitsGeometry 不声明——D44 #3 自动生效）；银白不锈钢（材质本色卡 §2 #23）与深灰/白（#24 Inferred）、彩绘/装饰带（景观美化档 [Q7]）不进首版卡（D44 #7 Verified 才建卡——留增补轮）
  asset_garden_pavilion: [DEFAULT_COLOR_PRESET_ID], // T028.4 建筑件域第四例——亭·四角攒尖**瓦面色**单卡（architecture/structure 第四消费者；Spec 色卡证据节 #25 灰青无釉哑光 Verified〔P4 双问〕+ [Q4] 快筛互证——**瓦面色卡单卡首例**）：default 青灰 #667079（青灰/灰青域无釉哑光陶瓦——「灰青色……无釉，哑光，粗糙的陶土质感」；色相域 Verified、RGB 无锚工程定档——配电柜 teal-green 同型记档）；**瓦变木不变**（D44 #1「冠变干不变」同则建筑件第四例——换卡只改瓦面组〔0 层四坡攒尖屋面〕基调底材 color，木构〔碳化木深棕褐 #684630〕/宝顶〔深陶灰 #4a4f55〕两层与分层划分恒定——**单卡下为防御面声明：未知卡宽容回退默认卡，缺省路径逐位一致**）+ 跨卡几何逐位同构（presetSplitsGeometry 不声明——D44 #3 自动生效）；琉璃绿黄组合（#26 组合存在性 Verified 但具体色值 Inferred）/树脂深灰黑（[Q4] 快筛）/绿灰（[Q2] 快筛）不建卡（D44 #7 Verified 才建卡——留证据升级后增卡）
  asset_pergola_corridor: [DEFAULT_COLOR_PRESET_ID, 'carbonized'], // T028.5 建筑件域第五例——花架连廊**木色**双卡 028.1 沿承（architecture/structure 第五消费者；Spec §5 色卡节「028.1 双卡沿承候选，无新卡证据即不建卡」——Inferred 不建卡纪律）：default 红棕 #8a5a3a（主域卡——实拍上油暖红褐调 + 防腐木金黄→棕域，hex 落 028.1 Spec §9 色卡证据节 Verified 级双相沿承）/ carbonized 碳化棕 #5e3a28（深红棕副卡——产品深红棕 + 木油改色域卡名参考）；**木变栓不变**（D44 #1「冠变干不变」同则建筑件第五例——换卡只改木面组〔0 组：柱/横向主梁/纵向连系梁/格栅条/坐凳段〕基调底材 color，连接件金属组与分层划分恒定——廊架/连廊跨成员同构）+ 跨卡几何逐位同构（presetSplitsGeometry 不声明——D44 #3 自动生效；两卡同 tri 1444）；未知卡 id 宽容回退 default（build 防御面只认本资产两卡，缺省路径逐位一致——028.4 单卡防御面声明同则承接）
  asset_garden_bridge: [DEFAULT_COLOR_PRESET_ID, 'marble-white'], // T028.6 建筑件域第六例——景观桥**石材色**双卡（architecture/structure 第六消费者；Spec §2 #24 色卡证据节：石桥主域 = 青灰〔青石/芝麻灰花岗岩〕+ 白/暖白〔汉白玉/芝麻白〕双卡候选——**色域定性 Verified（双卡域），具体色值 Inferred（照片判读无标定），建卡色值由工程侧按 D44 #7 处理**〔028.4 瓦色先例：域 Verified 建卡 + 色值工程侧定档记档〕；任务书待裁决位 7）：default 青灰 #8d908b（芝麻灰花岗岩/青石浅灰麻域——[28] 快照簇 + P3 青灰判读）/ marble-white 汉白玉 #dcd6c8（白/暖白域——[4] 玉带桥汉白玉 + P4 通体白 + P1 暖白米黄判读 + [28] 芝麻白「暖色减少石材冰冷感」）；**全石资产两组同变**（D44 #1「冠变干不变」同则建筑件第六例的**退化态**——单一材质资产：换卡两组底材 color 同值同变〔0 组桥身石面 = 桥身体量 + 拱圈块石 ×17 / 1 组石栏杆 = 望柱/柱头帽/地袱/栏板/寻杖 ×64〕整桥换石材语义〔Spec §7「同桥形制/材质统一」+ P4 通体白/P1 暖白/P3 青灰全桥同色判读——无跨卡恒定材质组如实记档〕，分层划分与几何不变）+ 跨卡几何逐位同构（presetSplitsGeometry 不声明——D44 #3 自动生效；两卡同 tri 1376）；未知卡 id 宽容回退 default（读侧归一 resolveDeclaredPreset 已兜底一层，build 防御面只认本资产两卡，缺省路径逐位一致——028.4/028.5 防御面声明同则承接）
  asset_garden_wall: [DEFAULT_COLOR_PRESET_ID, 'sesame-grey'], // T028.7 建筑件域第七例——景墙**墙面色**双卡（architecture/structure 第七消费者；Spec #29/#30 色卡证据节——域 Verified / 色值 Inferred 无标定源：按 D44 #7 建卡〔028.4 瓦色/028.6 桥石先例——域 Verified 建卡 + 色值工程侧定档记档〕；任务书待裁决位 9）：default 白粉墙 #e8e6de（江南主调白/浅灰白粉刷域——[P1][P2] 双问判读 + [4] 苏博「粉壁为纸」古典语据；#29 域 Verified / 色值 Inferred）/ sesame-grey 芝麻灰 #8d908b（花岗石芝麻灰贴面现代档——#6 色名谱 + [22] 大板密缝干挂案例簇；与 028.6 桥青灰卡同域同值——[B28] 石材色域锚跨资产互证）；**墙变带不变**（D44 #1「冠变干不变」同则建筑件第七例——028.6 全石退化态后回归恒定横带结构色态：换卡只改 0 组墙面〔墙身 Extrude + 漏窗外框 ×4 + 直棂 ×5 十部件〕基调底材 color，1 组横带〔勒脚基座 + 出挑压顶深色 #4d5052——P2 双问压顶深色横带/勒脚灰黑横带直证，工程定档〕跨卡恒定，分层划分与几何不变——两组同键共享 program）+ 跨卡几何逐位同构（presetSplitsGeometry 不声明——D44 #3 自动生效；两卡同 tri 164）；砖域（#31 青砖灰/砖红）= 第三色读向不建卡（主材质端点白粉墙 ↔ 石材双卡已覆盖 §7 变体钳制「不跨砖 ↔ 白粉墙主材质端点」消费面；砖砌卡候选归后续增补——Inferred 不建卡纪律）；未知卡 id 宽容回退 default（读侧归一 resolveDeclaredPreset 已兜底一层，build 防御面只认本资产两卡，缺省路径逐位一致——028.4/028.5/028.6 防御面声明同则承接）
  asset_entrance_gate: [DEFAULT_COLOR_PRESET_ID, 'dark-grey'], // T028.8 建筑件域第八例——入口门架**金属涂装色**双卡（architecture/structure 第八消费者；Spec §10 色卡证据节：#21 现代门架主色域 = 银白/银灰/白/灰/黑氟碳涂装域〔氟碳铝单板厂商色清单双源〕——**色名谱 Verified（双源），具体色值 Inferred（照片判读无标定），按 D44 #7 建卡**〔028.4 瓦色/028.6 桥石/028.7 墙石三先例——域 Verified 建卡 + 色值工程侧定档记档〕；任务书待裁决位 9）：default 银白 #c9cdd1（氟碳铝单板银白/闪银域——#21 色名谱 + [P1] 白柱白楣主调判读）/ dark-grey 深灰 #3f4347（灰/黑涂装域——#21 色名谱 + [P1] 深色收边现代深色门架档）；**柱楣变硷边不变**（D44 #1「冠变干不变」同则建筑件第八例——028.7 墙变带不变后第二个「涂装基调面」型：换卡只改 0 组金属涂装〔柱身 ×2 + 门楣横板——preset 唯一消费面〕底材 color，1 组深色结构〔柱础 ×2 + 楣顶收边板深色 #3a3d41——跨卡恒定结构收边色〕与 2 组牌位〔牌板深色牌面 #34383b——跨卡恒定标识点缀位非基调面〕跨卡恒定，分层划分与几何不变——跨卡共享 program）+ 跨卡几何逐位同构（presetSplitsGeometry 不声明——D44 #3 自动生效；两卡同 tri 84）；红色/金色标识字 = 点缀位不建卡（Spec §10「标识字牌红/金色为点缀位」——字色随文字建模归后续，牌板深色承载）；未知卡 id 宽容回退 default（读侧归一 resolveDeclaredPreset 已兜底一层，build 防御面只认本资产两卡，缺省路径逐位一致——028.4/028.5/028.6/028.7 防御面声明同则承接）
};

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

describe('程序化资产色卡契约（T024.1，D44 #2 整表锁）', () => {
  const metas = collectProceduralAssetMetas();

  it('80 资产色卡映射整表：卡 id 集合与 EXPECTED_PRESETS 逐资产全等（T026.3 车辆批二三件 70→73；T026.4 自行车六卡 73→74；T027.1 景观石三卡 74→75；T027.2 树桩双卡 75→76；T027.3 野石三卡 76→77；T027.4 枯倒木双卡 77→78；T027.5 汀步石三卡 78→79；T030.2 紫竹双卡 79→80）', () => {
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
    expect(trees.length).toBe(Object.values(SPECIES_REGISTRY).filter((row) => row.family === 'broadleaf').length); // meta 声明面计数 ↔ 单源表 broadleaf 行数对账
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

  it('canopy 冠色覆写表与声明卡集同源：只覆盖已声明树种卡（24 行终态——ginkgo 试点 + 批一 6 树 + 批二 4 树 + cedrus 常绿单卡 + metasequoia 双卡〔T012.2〕+ juniperus 常绿单卡〔T012.3〕+ bungeana 常绿单卡〔T012.4〕+ kaizuka 常绿单卡〔T012.6——3a 先锁色，物种表行随 3c〕+ yedoensis 双形态卡〔T013.1 花木族首成员——3b 已加行：花相白粉晕 / 叶相亮绿「冠变干不变」推广首例；物种表行随 3c〕+ cerasifera 双形态卡〔T013.2 花木族第二成员——3c 加行：default 紫红 claret **canopy 第三色相首例** / blossom 粉白，yedoensis 镜像语义；物种表行同步 3c〕+ persica 双形态卡〔T013.3 花木族第三成员——3c 加行：default 淡红 **花色谱第三系身份锚**（谱系 R−G 链 8→20→36）/ foliage 标准绿，yedoensis 型第二例；物种表行同步 3c〕+ mume 双形态卡〔T013.4 花木族第四成员——3c 加行：default 白-淡粉水红 **白系回环第二点**（谱系 R−G 链 8→17→20→36 淡粉端扩展档）/ foliage rich green 中值，yedoensis 型第三例；物种表行同步 3c——消费 MUME_PRESET_COLOR_ANCHORS import 三处同源〕+ spectabilis 双形态卡〔T013.5 花木族第五成员·苹果属首例——3c 加行：default 嫩绿 #6aa14d / blossom 开白 **#f4eaed 白系近白端第二点**（谱系 R−G 链 8→10→17→20→36），cerasifera 型第二例；物种表行同步 3c——消费 SPECTABILIS_PRESET_COLOR_ANCHORS import 三处同源〕+ micromalus 双形态卡〔T013.6 花木族第六成员·苹果属第二例 + **粉系主花色首例**——3c 加行：default 嫩绿 #6aa14d（spectabilis 工程沿用同值）/ blossom **远距混相偏粉端 #e1d2d2（R−G 15）非近景开瓣锚 #eecdda（R−G 33）**——crownBlossom 锚 = ANCHORS 设位，cerasifera 型第三例；物种表行同步 3c——消费 MICROMALUS_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ lagerstroemia 双形态卡〔T013.7 花木族第七成员·千屈菜科首例 + **紫端花色首例**——3c 加行：default 成叶中绿 #55924d（工程档零碰撞）/ blossom **远距混相紫粉端 #cbbfd4（B−R +9 谱系链第八点紫端首例——族内首个蓝通道主导花色）**——crownBlossom 锚 = ANCHORS 设位，cerasifera 型第四例；物种表行同步 3c——消费 LAGERSTROEMIA_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ osmanthus 双形态卡〔T013.8 花木族第八成员·§3 原批末位——3c 加行：default **远距定档 crownLeaf #496b4b（远近分层首例——物种表冠色 ≠ 近景叶卡记账位 leaf #38683a 的距离混亮工程定档；常绿深绿冠 = 香花视觉代理绿基底）** / blossom **绿冠白点混相端 #889975（谱系链第九点淡黄-金黄系首例——族内首黄端）**——crownBlossom 锚 = ANCHORS 设位，cerasifera 型第五例；物种表行同步 3c——消费 OSMANTHUS_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ viburnum 双卡〔T014.3 灌木族第三成员·shrub 第三键——default 深绿光泽 leaf 直锚 #2e5e40 / blossom 覆冠白花混相 crownBlossom #6a8b74（**profile 冻结表直供——单源在 profile 的灌木首例**；无 clipped 无变体行）〕+ nandina 双卡〔T014.4 灌木族第四成员·shrub 第四键——default 深绿 leaf 直锚 #2c5a4c / **autumn 红叶红果同窗混相 crownAutumn #7b3a41（族内首例 autumn id 冠色行——观叶季相覆写 + 果卡线开线首例冠色面；profile 冻结表直供）**，无 clipped 无变体行〕 + hibiscus 双卡〔T014.5 灌木族第五成员·shrub 第五键——**default 盛花远距混相 crownBlossom #c9bdd1（观花资产远读身份位：花卡 @canopy 观距亚像素 ⇒ 花色冠混相经冠色行承载——混相分层 default 位首例 ≠ 近景记账位 flowerLilac #c9b7dd）** / foliage 浓绿 leaf 直锚 #3a6344（foliage id 灌木首例语义位——远近所见即所得），无 autumn〔落叶季相归族门〕无 clipped 无变体行〕 + rosa 双卡〔T014.6 灌木族第六成员·shrub 第六键 + 观花子域第二例·**卡序反转第二例**——**default 盛花远距混相 crownBlossom #a05855（红主读向「月月红」——混相分层 default 位第二例 ≠ 近景记账位 flowerRed #c03040）** / foliage 绿叶 crownFoliage #40704a（**本资产新增键**：观花资产无花态冠色 = 远距读向端非近景 leaf 记账位——hibiscus 单 crownBlossom + leaf 直锚的扩展），无 autumn〔落叶季相归族门〕无 clipped 无变体行〕+ iris 双卡〔T015.1 **地被/草本族首成员——herb family 首键**·草本株型首证——**default 盛花蓝紫花点 × 黄绿叶扇远距混相 crownBlossom #798579**（RGB 近衡混相端 (121,133,121)——flowerViolet ×0.32 + flowerDeep ×0.13 + leaf ×0.55 派生锚；18 朵 × 10cm on 0.39m 丛簇的花盖度高位读向——**族内蓝紫花冠色行首人口**：vs syringa #6d7a7f 蓝灰雾端 / nerium #966a6f 红粉端的蓝紫谱位差分；观花资产物种表 = default 花相混色——hibiscus/nerium 混相分层同型） / **foliage 黄绿丛 crownFoliage #8baf54**（无花纯叶态——**族内冠色绿全列最亮黄绿端** (139,175,84)：G−R 36 绿主相 + R−B 55 黄绿尾，≠ rosa #40704a 等既有绿全列逐位；rosa crownFoliage 键名系第三消费者），无 autumn〔常绿宿存 + 花身份资产键控无先例〕无 clipped〔草本无修剪语义〕无变体行〔白花 f. alba 花色全域翻转——承载机制否决记档归族门变体线，syringa var. alba 同型判例〕——消费 IRIS_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ hemerocallis 双卡〔T015.2 **草本族第二成员——herb family 第二键**——**default 盛花橙红花点 × 亮绿叶丛远距混相 crownBlossom #8c9340**（(140,147,64) RGB 近衡橙-绿混相——42 花位 6 开 + 蕾串 on ~1.08m 高葶阵的远读统计混相；**族内橙红花冠色行首人口**：vs rosa #a05855 红单主 / nerium #966a6f 红粉双主的橙谱位差分——R−G 7 橙主相 + G−B 83 黄绿尾） / **foliage 亮绿丛 crownFoliage #65ba57**（无花纯叶态——**族内既有冠色绿全列最亮绿端** (101,186,87)：G−R 85 绿主相，叶亮绿锚 leaf #58a24c 远距提亮派生端，vs iris #8baf54 最亮黄绿端的绿谱位差分；同绿对教训锁逐位核验〕，无 autumn〔落叶型冬季枯相无键不建——花身份资产键控无先例〕无 clipped〔草本无修剪语义〕无变体行〔kwanso 重瓣承载机制否决记档归族门变体线——syringa var. alba → iris f. alba → hemerocallis var. kwanso 判例第三例〕——消费 HEMEROCALLIS_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ ophiopogon 双卡〔T015.3 **草本族第三成员——herb family 第三键·轻轨首例消费者 D46** + 观果资产花不建模〔nandina 同判跨族第二例〕+ herb 族果卡线首例——**default 盛果钴蓝果点 × 深绿密丛远距混相 crownBlossom #2e5342**（(46,83,66) 暗钴蓝调混相——G−R 37 深绿主相：40 果位 × 7.5mm 藏叶下低垂 on ~0.23m 密丛的果盖度低位端 ~5-10%；**观果资产远读身份位**：果盘统计卡 @canopy 观距亚像素 ⇒ 果色冠混相经本行承载〔default 命中 = 物种表 crownColor 同值——混相分层同型第十五例的果相位〕；**族内真钴蓝冠色行首人口（蓝键登账）——vs iris #798579 蓝紫混相 / lagerstroemia #cbbfd4 紫粉的真钴蓝 B 主导谱位差分**；**冠变管不变**：两卡 fan 叶/骨架相同渲〔presetSplitsGeometry 只关葶系统——总面互异型：default 400 ∥ foliage 160〕）/ **foliage 深绿毯 crownFoliage #428046**（无果纯叶态——营养株/幼丛/非果期常绿叶毯读向〔**常绿卡全年有效**——vs 萱草冬枯〕；**族内既有冠色绿全列最暗绿深端之一** (66,128,70)：G−R 62 深绿主相——叶深绿锚 leaf #2c5132 远距提亮派生端，vs hemerocallis #65ba57 最亮绿端的绿谱位差分；**同绿对教训锁逐位核验**；叶色两卡同源〔材质叶域 GLSL 逐字同源〕，远近所见即所得〕，无 autumn〔常绿 + 果身份资产键控无先例——iris 位同判〕无 clipped〔草本无修剪语义〕无变体行〔Nana 矮型/彩叶品种/山麦冬属域外记档归族门变体线——syringa var. alba → iris f. alba → hemerocallis var. kwanso → ophiopogon Nana 判例链第四例〕——消费 OPHIOPOGON_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ hosta 双卡〔T015.4 **草本族第四成员——herb family 第四键·轻轨常轨第二例（D46）** + **白花夜开盛花 herb 首例**——default = ANCHORS.crownBlossom **0xbdd28a 夜开盛花白花高出层远距混相**（(189,210,138) 灰绿白混相——flowerWhite ×0.36 + leaf ×0.64 派生：40 花位 20 开白花 on 高出葶阵 + 亮绿宽叶基座的花盖度高位读向；**crownBlossom 白花键第二例**〔gardenia 首例后首个消费者〕；**冠变管不变**：总面互异型 default 462 ∥ foliage 32）/ foliage = ANCHORS.crownFoliage **0xadd158 纯叶亮绿宽叶丛**（**族内既有冠色绿全列最亮最黄双端** (173,209,88)：R−B 85 族内最黄尾 + luma ≈184 最亮冠色；同绿对教训锁逐位核验；**落叶宿根非全年有效**；叶色两卡同源〕，无 autumn〔落叶宿根冬季枯相无键不建——hem 同判第二例〕无 clipped〔草本无修剪语义〕无变体行〔品种系谱数千 cultivars + 近缘种紫萼组域外记档归族门变体线——判例链第五例〕——消费 HOSTA_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ zephyranthes 双卡〔T015.5 **草本族第五成员——herb family 第五键·轻轨常轨第三例（D46）** + **白花第二例**——default = ANCHORS.crownBlossom **0x79c187 盛花白花葶点阵远距混相**（(121,193,135) 白花点阵 × 亮绿丝丛混相——flowerWhite ×0.30 + leaf ×0.70 派生：6 花位 × 开幅 4.5cm on ~0.22m 等径丛的顶视盖度 ~20-25% 读向〔白花点阵 = 远读身份主锚 Spec §7「路缘白点绿带」〕；**crownBlossom 白花键第三例**〔gardenia → hosta 后第二个消费者〕；**冠变管不变**：总面互异型 default 218 ∥ foliage 50）/ foliage = ANCHORS.crownFoliage **0x63c47c 纯叶亮绿丝丛毯**（**族内既有冠色绿全列绿通道主导最强端** (99,196,124)：G−R 97 绿主相 + R−B −25 微负鲜绿；同绿对教训锁逐位核验；**半常绿——foliage 行全年有效**〔Zones 7-10 暖地带常绿，vs hosta 落叶冬季非有效；冷地起球域外记档〕；叶色两卡同源〕，无 autumn〔半常绿 + 花身份资产键控无先例——iris 位同判〕无 clipped〔草本无修剪语义〕无变体行〔韭莲粉花端 + 属内品种系谱粉/黄/重瓣域域外记档归族门变体线——syringa var. alba → iris f. alba → hemerocallis var. kwanso → ophiopogon Nana → hosta cultivars 判例链第六例——「风雨兰」商品混称域防混入〕——消费 ZEPHYRANTHES_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ hylotelephium 双卡〔T015.6 **草本族第六成员——herb family 第六键·轻轨常轨第四例（D46）** + 八宝属首例·景天科项目内新科 + **冷粉花色轴族内首例第六位·粉谱位 herb 首例**——default = ANCHORS.crownBlossom **0xa3b6ab 盛花冷粉平顶密簇序冠远距混相**（(163,182,171)——冷粉序冠 × 灰绿茎叶体混相：flowerPink 0xe9dce4 ×0.34 + leaf 0x7fa38d ×0.66 派生：4 序 × Ø 7-11cm 大序级 on 30-70cm 茎生体的顶视序冠盖度 ~1/5-1/3 读向；**crownBlossom 冷粉花键 herb 观花第五例 + 粉谱位 herb 首例**〔gardenia/hosta/zeph 白系后首个非白花色冠键——iris 蓝紫 ∥ hem 橙红 ∥ oph 果钴蓝后粉端第六位色轴〕；**冠变管不变**：总面互异型 default 616 ∥ foliage 296——**管面两卡恒 200 例外行**〔scapeClosesAtAlt 族首例：茎管 = 骨架非花器不可关〕）/ foliage = ANCHORS.crownFoliage **0x8eb79e 纯茎叶蓝绿密叶茎生丛**（**族内首个 B 通道抬升冠色绿端** (142,183,158)：R−B = −16 灰绿相 + G−R = 41 低饱和——vs zeph #63c47c G−R 97 绿通道主导最强端的灰绿谱位差分（第六绿远读端）；同绿对教训锁逐位核验；**落叶宿根——foliage 行非全年有效**〔冬枯 Constraints 记档，vs 鸢尾/麦冬常绿、葱兰半常绿〕；叶色两卡同源〕，无 autumn〔落叶宿根冬季枯相无键不建——hosta 同判第三例〕无 clipped〔草本无修剪语义〕无变体行〔Autumn Joy/Herbstfreude 等两系 17 品种谱 + 近缘紫红端域外记档归族门变体线——判例链第七例——「八宝景天/景天」商品混称域防混入〕——消费 HYLOTELEPHIUM_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕+ miscanthus 双卡〔T015.7 **草本族第七成员——herb family 第七键·轻轨常轨第五例（D46）** + 芒属首例·禾本科 Poaceae 项目新科第七位 + **穗轴形态语言族内首例**（序级真比例穗面卡——花型第十六式「圆锥穗系羽穗卡」）+ **银白穗色轴族内首例第七位**——default = ANCHORS.crownBlossom **0xabbb9b 盛穗银白穗冠 × 灰绿叶丛远距混相**（(171,187,155)——spikeSilvery 0xd8d5cc ×0.42 + leaf 0x8aa878 ×0.58 派生：6 序 × 15-40cm 大型穗面 on 1.2-1.8m 大丛的顶视穗冠盖度 ~0.4 读向〔高出秆穗层 = 独立冠层——双层株型的冠色侧〕；**crownBlossom 银白穗冠键 herb 观花第六例 + 银白谱位 herb 首例**〔iris 蓝紫 ∥ hem 橙红 ∥ oph 果钴蓝 ∥ hyl 冷粉后银白端第七位色轴〕；**冠变管也变的标准型**：总面互异型 default 504 ∥ foliage 192——管面 default 300 ∥ foliage 0 标准型管随葶系统关）/ foliage = ANCHORS.crownFoliage **0x9fbe8c 纯叶弓垂喷泉密丛**（**族内中绿-灰绿低饱和带粉霜端** (159,190,140)：R−B +19 微黄尾 + G−R 31 低饱和 + luma ≈175 中高亮；**落叶宿根——foliage 行非全年有效**〔冬态保留 Constraints 记档——观赏草宿存枯株冬趣 + 早春 cut back 双 .edu 直句：冬相 = 全株枯黄宿存非消失，无 winter 键归族门变体线〕；叶色两卡同源〕，无 autumn〔落叶宿根冬季枯相无键不建——hosta/hyl 同判后第四例〕无 clipped〔草本无修剪语义〕无变体行〔Gracillimus/Morning Light/Zebrinus/Silberfeder 品种谱斑叶/矮型/迟穗域域外记档归族门变体线——判例链第八例——「芒草/芭茅」混称域防混入〕——消费 MISCANTHUS_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile）〕，防两处卡集漂移）', () => {
    // T032 阶段三判别力裁决：HEAD assetId 级手维行数锁 30 改**键级手维锁 45**——判别力 ⊇：
    // HEAD 锁抓不出「物种行在而 preset 键丢」（如 ginkgo 块在、autumn 键丢仍 30 不红），键级
    // 锁任何物种行或单键丢失即红；45 构成 = 11 阔叶 autumn 单卡 + conifer 6 键（cedrus/
    // metasequoia 双卡/juniperus/bungeana/kaizuka）+ 花木 16（8 物种 ×2 形态卡）+ 灌木 12
    // （6 物种 ×2 卡）；**T014.7 杜鹃双卡 +2 → 47**（灌木 12→14——7 物种 ×2 卡）；
    // **T014.8 山茶双卡 +2 → 49**（灌木 14→16——8 物种 ×2 卡）；
    // **T014.9 紫荆双卡 +2 → 51**（灌木 16→18——9 物种 ×2 卡——干生花挂点首例 +
    // 早春花轴首例 + 先花后叶减载型双卡）；**T014.10 栀子双卡 +2 → 53**（灌木
    // 18→20——10 物种 ×2 卡——观花白花首例 + 初夏花轴首例 + 枝顶单生挂点首例 +
    // 置换守恒型双卡）；**T014.11 紫丁香双卡 +2 → 55**（灌木 20→22——11 物种 ×2
    // 卡——观花紫花色谱位首例〔族内首蓝紫主导 crownBlossom #6d7a7f〕+ 木犀科族
    // 内首例〔第十一科〕+ 春花轴第二例 + 侧芽圆锥序挂点第七式 + 置换守恒型双卡
    // 第五例）；**T014.12 夹竹桃双卡 +2 → 57**（灌木 22→24——12 物种 ×2
    // 卡——观花红粉双主混相冠色行〔crownBlossom #966a6f——rosa 红单主对位、
    // 双主混相谱位差分〕+ 夹竹桃科族内首例〔第十二科——项目级新科〕+ 单种属
    // + 连续花轴第二例 + 常绿观花第二例 + 置换守恒型双卡第六例）；**T015.1 鸢尾
    // 双卡 +2 → 59**（herb family 首键——草本株型首证 + 花卡跨域承接首证：
    // default 盛花蓝紫花点 × 黄绿叶扇远距混相 crownBlossom #798579〔族内蓝紫
    // 花冠色行首人口〕/ foliage 黄绿丛 crownFoliage #8baf54〔族内冠色绿最亮
    // 黄绿端〕——消费 IRIS_PRESET_COLOR_ANCHORS import 三处同源）；**T015.2 萱草
    // 双卡 +2 → 61**（herb 第二键——草本族第二成员：default 盛花橙红花点 ×
    // 亮绿叶丛远距混相 crownBlossom #8c9340〔族内橙红花冠色行首人口——R−G 7
    // 橙主相 + G−B 83 黄绿尾〕/ foliage 亮绿丛 crownFoliage #65ba57〔族内既有
    // 冠色绿全列最亮绿端——vs iris #8baf54 最亮黄绿端绿谱位差分〕——消费
    // HEMEROCALLIS_PRESET_COLOR_ANCHORS import 三处同源）；**T015.3 麦冬
    // 双卡 +2 → 63**（herb 第三键——草本族第三成员·轻轨首例消费者 D46 + 观果
    // 资产花不建模 + herb 族果卡线首例：default 盛果钴蓝果点 × 深绿密丛远距
    // 混相 crownBlossom #2e5342〔族内真钴蓝冠色行首人口——观花→观果反转首例
    // ：暗钴蓝调 G−R 37 深绿主相 + 果藏叶下低位果盖度 ~5-10%〕/ foliage 深绿
    // 毯 crownFoliage #428046〔族内既有冠色绿全列最暗绿深端——vs hemerocallis
    // #65ba57 最亮绿端的绿谱位差分；常绿卡全年有效〕——消费 OPHIOPOGON_
    // PRESET_COLOR_ANCHORS import 三处同源（单源在 profile））；**T015.4 玉簪
    // 双卡 +2 → 65**（herb 第四键·轻轨常轨第二例 + **白花夜开盛花 herb 首例**：
    // default 夜开盛花白花高出层远距混相 crownBlossom #bdd28a〔crownBlossom
    // 白花键第二例〕/ foliage 亮绿宽叶丛 crownFoliage #add158〔族内冠色绿最亮
    // 最黄双端——落叶宿根非全年有效〕——消费 HOSTA_PRESET_COLOR_ANCHORS import
    // 三处同源（单源在 profile））；**T015.5 葱兰双卡 +2 → 67**（herb 第五键·
    // 轻轨常轨第三例 + **白花第二例**：default 盛花白花葶点阵远距混相
    // crownBlossom #79c187〔crownBlossom 白花键第三例——白花点阵 × 亮绿丝丛
    // 混相 (121,193,135)〕/ foliage 纯叶亮绿丝丛毯 crownFoliage #63c47c〔族内
    // 既有冠色绿全列绿通道主导最强端 G−R 97——半常绿全年有效〕——消费
    // ZEPHYRANTHES_PRESET_COLOR_ANCHORS import 三处同源（单源在 profile））；**T015.6 八宝
    // 双卡 +2 → 69**（herb 第六键·轻轨常轨第四例 + **冷粉花色轴族内首例第六位**：
    // default 盛花冷粉平顶密簇序冠远距混相 crownBlossom 0xa3b6ab〔crownBlossom
    // 冷粉花键 herb 观花第五例 + 粉谱位 herb 首例——flowerPink ×0.34 + leaf
    // ×0.66 派生 (163,182,171)〕/ foliage 纯茎叶蓝绿密叶茎生丛 crownFoliage
    // 0x8eb79e〔族内首个 B 通道抬升冠色绿端 R−B −16 灰绿低饱和端——落叶宿根
    // 非全年有效〕——消费 HYLOTELEPHIUM_PRESET_COLOR_ANCHORS import 三处同源
    // （单源在 profile））。行级/值级
    // 判别力另由三道独立锁链式保持：①下行 metasequoia 冻结锚
    // （手维期望 ↔ 单源表数据）②containment 对账（覆写行 ↔ *.asset.ts meta 卡声明——见下）
    // ③各物种 Structure 测试逐行手维色值锚
    expect(
      Object.values(BROADLEAF_CANOPY_CROWN_PRESETS).reduce((n, cards) => n + Object.keys(cards).length, 0),
    ).toBe(83); // T030.4 早园竹双卡 +2（propinqua **bamboo family 第四键 + 散生式第三例中位谱位承证 + 独立 canopy 通道第四例·逐秆秆线管主位（nigra 同构）**：default crown **0x557d4e 混龄远读冠色**〔(85,125,78) 翠绿叶幕主导 × 绿秆线 + 幼秆白粉调亮 + 老秆黄绿调混置〔Spec §7 远景「散布竖线列高密屏相 + 弱龄相混调」Inferred〕——meta swatch ↔ 本表 ↔ profile 冻结表八键三处同源〕/ powder crownPowder **0x96ab8d 幼相白粉远读端**〔(150,171,141) 白粉幼秆主导的粉绿远读调 + 叶绿顶盖混合——观秆变体卡远距读向端；**卡方向差异记档（四卡谱位）**：moso powder 幼相特化 ∥ nigra mature 成熟相特化 ∥ multiplex alphonse 品种相 ∥ propinqua powder 幼相特化第二例〔单特征弱档——强度低于 moso，位 2 ③；幼相双特征组合（渐变厚白粉 + 基部暗紫带绿）族内唯一，均归 ageT 低段 × 节位低段双门控非 preset 路由——default 卡已承、powder 强化档〕〕；**独立通道记档**：两行 = 远读冠色登记面 + coverage 判读锚——远景实渲色 = propinqua 材质独立通道〔createPropinquaMaterials 'canopy' → low 最近配方，culm 色层随卡路由——秆变叶不变〕非 broadleafCanopyMaterials 编译源；无 autumn/winter〔常绿竹四季常青——键控无先例不触发，四成员同判第四例〕）；T030.3 孝顺竹双卡 +2（multiplex **bamboo family 第三键 + 丛生式首证 + 独立 canopy 通道第三例·丛剪影合并首例**：default crown **0x4d7a4d 混龄远读冠色**〔(77,122,77) 密叶幕绿主导 × 绿秆线 + 深浅龄相微差调暗〔Spec §7 远景「密丛竖线列节奏 + 伞形叶幕团块连续带状绿量」Verified〕——meta swatch ↔ 本表 ↔ profile 冻结表十键三处同源〕/ alphonse crownAlphonse **0x8a9a5e 花秆黄绿远读端**〔(138,154,94) 黄底秆线 + 绿叶幕混合的黄绿远读调——观秆品种卡远距读向端；**卡方向差异记档（三卡谱位三立）**：moso powder 幼相特化 ∥ nigra mature 成熟相特化 ∥ multiplex alphonse 品种相〔跨基因型——条纹全龄稳定非龄相 Spec §5 Verified〕〕；**独立通道记档**：两行 = 远读冠色登记面 + coverage 判读锚——远景实渲色 = multiplex 材质独立通道〔createMultiplexMaterials 'canopy' → low 最近配方，culm 色层随卡路由——秆变叶不变〕非 broadleafCanopyMaterials 编译源；无 autumn/winter〔常绿竹四季常青——键控无先例不触发，三成员同判第三例〕）；T030.2 紫竹双卡 +2（nigra **bamboo family 第二键 + 观秆色卡谱系首位承证 + 独立 canopy 通道第二例**：default crown **0x53754c 混龄远读冠色**〔(83,117,76) 翠绿叶幕主导 × 绿/转色/紫黑三色秆线混置调暗〔Spec §7 远景「秆色深暗线列节奏 + 翠绿叶幕二段对比」Inferred〕——meta swatch ↔ 本表 ↔ profile 冻结表八键三处同源〕/ mature crownMature **0x465048 成熟紫黑远读端**〔(70,80,72) 紫黑秆主导深调 + 叶绿顶盖混合的深灰紫绿——观秆变体卡远距读向端；**卡方向差异记档**：moso powder 幼相特化〔白粉色层〕∥ nigra mature 成熟相特化〔ageT 分布重映射〕——物种观秆价值位差异非结构差异〕；**独立通道记档**：两行 = 远读冠色登记面 + coverage 判读锚——远景实渲色 = nigra 材质独立通道〔createNigraMaterials 'canopy' → low 最近配方，culm 色层随卡路由——秆变叶不变〕非 broadleafCanopyMaterials 编译源；无 autumn/winter〔常绿竹四季常青——键控无先例不触发，moso 同判第二例〕）；T030.1 毛竹双卡 +2（moso **bamboo family 首键 + 独立 canopy 通道首例**：default crown **0x5f7f56 混龄远读冠色**〔(95,127,86) RGB 近衡绿灰——青绿秆基调 × 深浅叶两面 × 龄相绿→绿黄混置的远距混相 Spec §7 Inferred 判读；iris 双行同构的冠色双行需求——meta swatch ↔ 本表 ↔ profile 冻结表三处同源〕/ powder crownPowder **0x9db398 新竹白粉远读端**〔(157,179,152) culmPowder 主导亮灰绿——观秆变体卡远距读向端〕；**独立通道记档**：两行 = 远读冠色登记面 + coverage 判读锚——远景实渲色 = moso 材质独立通道〔createMosoMaterials 'canopy' → low 最近配方，culm 色层随卡路由〕非 broadleafCanopyMaterials 编译源；无 autumn/winter〔常绿竹四季常青——键控无先例不触发〕）；T015.9 波斯菊双卡 +2（cosmos default crownBlossom **粉紫白混相键——crownBlossom 粉谱位 herb 第二例〔hyl 冷粉后饱和玫红端：R−G +44 ∧ R−B +40 符号翻转差分〕+ 粉白 population 色轴第九位（iris 蓝紫 ∥ hem 橙红 ∥ oph 果钴蓝 ∥ hyl 冷粉 ∥ misc 银白穗 ∥ coreopsis 金黄后第九人口）——herb 第九键** / foliage crownFoliage 丝裂灰绿混相端 0x8fb985〔中亮中低饱和 R−B +10/G−R 42/luma ≈166——**一年生营养体相非全年有效**；同绿对教训锁全列互异〕——herb 第十键）；T015.8 金鸡菊双卡 +2（coreopsis default crownBlossom **金黄花冠键 herb 首例登账 + 黄花谱位 herb 首例第八位** / foliage crownFoliage 中高饱和中亮中绿端——herb 第八键）；T015.7 芒草双卡 +2（miscanthus default crownBlossom 银白穗冠键 herb 观花第六例 + 银白谱位 herb 首例 / foliage crownFoliage 中绿-灰绿带粉霜端——herb 第七键）；T015.6 八宝双卡 +2（hylotelephium default crownBlossom 冷粉花键 herb 第五例 + foliage crownFoliage——herb 第六键）；T015.5 葱兰双卡 +2（zephyranthes default crownBlossom 白花键第三例 / foliage crownFoliage——herb 第五键）；T015.4 玉簪双卡 +2（hosta default crownBlossom 白花键第二例 / foliage crownFoliage——herb 第四键）
    expect(Object.keys(BROADLEAF_CANOPY_CROWN_PRESETS.asset_tree_metasequoia ?? {}).sort()).toEqual(['autumn', 'default']); // 水杉双卡冻结（'default','autumn'——三处同源）
    // T032 阶段三判别力裁决：containment 对账的「已声明」侧改取 **meta.presets（*.asset.ts
    // 声明面）**——EXPECTED_PRESETS 物种行已自单源表派生，若沿用会与覆写表（同源）对账
    // 空转；改 meta 侧后锁面 = 单源表 crownPresets ↔ 资产文件卡声明，独立成面不弱化
    const declaredByMeta = new Map(metas.map((m) => [m.id, m.presets.map((p) => p.id)]));
    for (const [assetId, cards] of Object.entries(BROADLEAF_CANOPY_CROWN_PRESETS)) {
      const declared = declaredByMeta.get(assetId);
      expect(declared, `canopy 覆写表含未声明资产: ${assetId}`).toBeDefined();
      for (const presetId of Object.keys(cards)) {
        expect(declared, `canopy 覆写卡未声明: ${assetId}:${presetId}`).toContain(presetId);
      }
    }
  });
});
