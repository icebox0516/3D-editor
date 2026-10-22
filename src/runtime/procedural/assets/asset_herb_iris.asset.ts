/**
 * runtime/procedural/assets/asset_herb_iris —— 程序化植物资产：鸢尾
 * （*Iris tectorum* Maxim.〔鸢尾科 Iridaceae 鸢尾属鸡冠状附属物亚属——多年生
 * 常绿草本；FRPS 16(1):180 / FOC 16:1:180；白花 f. alba 变型级正名四线证据
 * 成立但承载机制否决〔花色全域翻转非参数位差分 + 双卡位结构已满〕——域外
 * 记档归族门变体线，syringa var. alba 2026-10-19 同型判例直接复制〕），
 * T015.1 地被/草本族**首成员**——**taxonomy family `herb` 首消费者**（家族
 * 契约 HerbShapeProfile 草案 2026-10-22 第一实例化 = 同 Step 草案创建，第二例
 * 真实消费后契约转正定稿）+ **鸢尾属首例 + Iridaceae 族内首例〔第十三科——
 * 项目级新科〕**+ **草本株型首证**（第四参考系：根状茎丛簇 + 基生叶扇 fan +
 * 直立花葶——无木质骨架轴 / 无分枝递归 / 苞片鞘内 sequential 着花 / 体量中心
 * 在基部；fan 不是干的退化是异构构件）+ **花建账跨族第九例·草本首例**（18 朵/
 * 丛簇 × 花径 10cm 真比例近 1:1 花卡——T013 花卡链跨域承接首证）+ **卡序
 * default 盛花 ∥ foliage 纯叶惯例跨族第七例**（**葶系统全链路由关闭型**——vs
 * 灌木置换守恒型的草本差分：fan 叶非伴生叶、无 1:1 置换语义 ⇒ 双卡总面互异型
 * 记档）+ 果不建模第十八例（三判据否决）。入口契约组织方法复制自
 * asset_shrub_nerium（同构：morphSeed → slot → profile 路由 + preset 尾参路由
 * + presetSplitsGeometry 卡内容分源 + LOD 三档透传 + customDepthMaterial 通道
 * + 资产模块头账目口径），几何/结构语言见 ./tree/iris/irisGeometry 模块头
 * （Step 3a 交付——草本第四参考系的几何落地）。消费造型档庭园/墙缘中龄根状茎
 * 丛簇盛花个体 ≈0.39m〔园艺整株带 [0.30, 0.45]m——NC State Dimensions 高幅
 * 同带 Verified 单源 + 叶丛 15–50cm 与花葶 20–40cm 域重叠的整株涌现带；高≈宽
 * 等径丛簇主锚 clumpWidthRatio 1.00〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部 fan 位/叶位/葶位/侧枝位/茎生叶位/苞片位/花位候选随机量
 * （**rng 消费顺序即契约**：同 seed 逐位同结果；**双卡 × 三档六组合 rng 消费
 * 恒等 393**〔slot-0 真流闭包实测——骨架全程不读 preset + 档位只改发射 +
 * 葶分配 rank 错位选取零 rng + 花位 posHash 零 rng 派生，irisShapeProfile 模块头
 * 设计①②③〕，结构计数类跨槽恒等 ⇒ 8 槽 × 双卡 × 三档 48 组合逐位恒等 393
 * ——Slots 分件锁），几何生成全部在 ./tree/iris/irisGeometry（根状茎丛簇
 * fan 发射 + 葶系统全链 + 四域卡组 + LOD 发射计划 + minY 精确贴地）；全部数值
 * 依据 docs/research/iris-reference.md Spec **@1.0**（2026-10-22 落盘——主代理
 * D38 终审 PASS 零修正；开工校验一致），逐字段注释见 ./tree/iris/irisShapeProfile
 * （Step 2 交付——**该文件只读**）。形态参数类型 = 草本家族契约草案
 * ./tree/herb/herbShapeProfile（HerbShapeProfile——本资产 = 草案第一真实消费者
 * ：两扁平组 + scape 嵌套组全字段消费零增删；D37 六步裁定 2）。build 内做
 * morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落
 * slot-0——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0
 * 锚点 morphSeed（morphSeedOf('asset_herb_iris', 0)——与 ProceduralSourceCache
 * 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实草本：
 * **消费主窗 0.30–0.45m × 等径丛簇**（config 域全槽 ⊆ 主窗）；8 槽实测涌现带
 * 〔双卡合读，High 档，Step 3a 探针 2026-10-22〕高 **0.319–0.465m** / 宽
 * **0.261–0.525m** / **w/h 0.757–1.234**——**slot-7 default w/h 1.234 微越
 * 族工程带 [0.74, 1.22] 上界 +0.014 记档**（成熟开散大丛端：体量上段 × 疏端
 * 多维组合的涌现端；实测记档报主代理，不静默放宽带锁也不改参数——FAN_SPREAD_
 * TILT_GAIN 0.32 探针定档的收窄杠杆已到位，剩余 0.014 属组合槽涌现端记档位）；
 * **M3 草本机位档首定义**（0.4m 主体 ×~7 ≈ 3m；朵级判读 1.5m 近帧合法：>
 * near(1m) + 丛半径(0.25m)；VIEW_TARGET_Y ≈ 0.2 丛簇中点归 3c Stage 定档）；
 * 原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/iris/irisMaterials
 * ——3b 已交付 buildIrisMaterials(level, preset) 单入口三件套 { scape; canopy;
 * canopyDepth }〔草本无 bark → scape 件名——nerium { bark; canopy; canopyDepth }
 * 同构〕+ 族工厂 createIrisCanopyMaterial / createIrisScapeMaterial
 * （speciesRegistry 冠色代理面——3c 注册面）+ 色锚单源
 * IRIS_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结十键：flowerViolet/
 * flowerDeep/crestWhite/styleBlue/antherYellow/leaf/scape/bract/crownBlossom/
 * crownFoliage；3b/注册面/3c CROWN_PRESETS import 消费，本表 swatch 自该导出
 * 零手写十六进制〕）；按 uv v 域四域分流〔**四域卡组规范草本首例**：fan 叶域
 * v ∈ [0.0, 2.97]（u = 卡内横向 0–1 空间坐标——族级跨族契约）/ 葶系统卡域
 * v ∈ [3.0, 5.95]（茎生叶 + 苞片共用，u = 横向 0–1 空间坐标）/ 葶管域
 * v ∈ [6.0, 6.97]（emitBarkDomainTube 皮域原生同址——D49 #4 禁改写；葶管绿
 * 无枝龄门控）/ 花卡域 v ∈ [7.0, 9.95]（u = **卡心横向锚 s_c**〔014.10R——
 * s_c = dot(卡心, 右手基宽轴)/IRIS_FLOWER_CARD_W_MID，与 aLeafRand 同值双消费
 * ，signed 实数〕）；域阈值 3.0 / 6.0 / 7.0——3b 材质按组域门控单源
 * IRIS_CARD_V_DOMAINS（irisGeometry 冻结导出）〕：
 *      0 葶管（葶管 3 + 侧枝管 6 = 9 管——default 侧；foliage 管组空〔葶系统
 *        全链关闭，组仍在 count 0——D15 免组膨胀〕）—— scape 件：葶绿单色
 *        （「花茎光滑」单色直读——无枝龄门控；**scape 件不随卡**〔两卡同渲语义
 *        ，foliage 几何下管组不存在 = 材质无害多余件〕）
 *      1 冠卡（fan 剑叶卡 + 茎生叶/苞片绿剑卡 + 朵级三层花被大花卡〔default〕
 *        ——四域卡组）—— canopy 件：叶 SDF（剑形轮廓 + 中部略宽纺锤加宽 +
 *        平行纵脉 + 黄绿两色调 + 背光透射）+ 花 SDF（**垂瓣/旗瓣双层异姿态**
 *        新语言位〔Step 1 裁定 4——T013 花卡链跨域承接：朵级真比例卡 +
 *        垂瓣反折下垂 5–6cm × 旗瓣直立平展 4.5–5cm 双层 + 白鸡冠冠饰 + 花柱
 *        淡蓝第三层 + 黄药；3b 实现裁定〕）+ 风动（aSeed 整丛缓摆〔M3 0.4m
 *        草本档〕+ aBend 卡级 v 域路由——草本薄叶大摆幅档归 3b uniforms）——
 *        全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（管 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位匹配；**不随卡
 *      分叉**——两卡共享深度链，SDF alpha 与表面材质共享同一 GLSL 字符串——
 *      shadow-visual-sop §1.4；GLSL 同源字符串归 3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      fan 叶/葶系统卡 ∈ [0,1) 同卡 6 顶点同值；花卡 = signed 卡心锚同值双消费
 *      ；管组恒 0）、aBend（风动摆幅权重，卡内根→尖非降——emitCardSpatial
 *      家族公式；管组恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何
 *      零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池
 *      键原生支持）；**default/foliage 两卡 geometry 不同**（default = 葶系统
 *      全链保留〔葶管 + 茎生叶 + 苞片 + 18 朵级花卡〕vs foliage = 葶系统全链
 *      路由关闭〔fan 叶卡 35 恒全——常绿宿存叶扇持存结构〕——卡内容分源；
 *      **葶系统全链路由关闭型**：对账不变量 default.卡面 71 = foliage.卡面
 *      35 + 葶系统卡面 36〔茎生叶 6 + 苞片 12 + 花 18〕——**双卡总面互异型**
 *      〔default 502 vs foliage 70——vs 灌木置换守恒型总面同值的差分记档：
 *      草本 fan 叶非伴生叶、无 1:1 置换语义〕），ProceduralSourceCache 读
 *      presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer
 *      resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
 *      preset → 散布实例恒 default 卡（族先例同款记档——非阻塞：default =
 *      盛花蓝紫花簇正是观花资产散布背景主用例〔观花身份资产 default 即身份卡
 *      ——Step 1 裁定 8〕）。**Low 侧亦互异**：default 花面壳卡 12 人口
 *      （hibiscus/rosa 后草本首例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 IRIS_PRESET_COLOR_ANCHORS 消费〔单源在 profile〕，
 *      色值零双写零手写十六进制）**：default = 盛花·蓝紫花簇（**#798579** =
 *      crownBlossom 蓝紫花点 + 黄绿叶扇远距混相端 (121,133,121)——18 朵 ×
 *      10cm 花径 on 0.39m 丛簇的花盖度高位读向；**蓝紫键登账承载行**〔族内
 *      蓝紫花冠色行的人口——键级计数对账归 3c 实数回填〕）/ foliage = 纯叶·
 *      黄绿丛（**#8baf54** = crownFoliage 叶黄绿锚远距提亮派生端 (139,175,84)
 *      ——族内既有冠色绿全列最亮黄绿端；叶色两卡同源〔材质叶域 GLSL 逐字
 *      同源〕，foliage = 营养株/花后态读向的常绿叶扇丛〔T024 'foliage' id 域
 *      ——第八例〕；无 autumn/winter 键〔常绿宿存 + 花身份资产键控无先例 ⇒
 *      nandina 式季相新增人口不触发〕；**冠变管不变**：两卡 fan 叶/骨架相同
 *      渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产不
 *      表达）：果（三判据否决第十八例——蒴果六棱 3 瓣裂 + 果期 6–8 月与花期
 *      4–5 错位 + 无观果权威句）、根状茎/老鞘纤维/子房（@消费距离亚像素——
 *      丛簇扩展机制以 fanCount 消费承载）、白花 f. alba（承载机制否决——域外
 *      记档归族门变体线）、Pink/Variegated 品种域（Spec §6 记档不建）、朵级
 *      逐日开闭节律（单帧盛花态承诺零时相）——详见 irisShapeProfile 模块头。
 * LOD（T015.1 三档交付，家族方法复制）：build 透传 params.level（缺省
 *      'high'——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流
 *      同 fan/葶系统决策（档间不变量、发射计划见 irisGeometry 模块头；
 *      **Mid 非花卡奇偶位掩码 + 花卡 18 全量**〔观花资产判例——花身份 Mid
 *      全量延续〕；**Low = per fan 交叉双竖壳卡 + default 花面壳卡〔每苞首位
 *      花 4/葶 × 3 = 12——High 花卡同派生函数零 rng〕+ 管系统隔站抽稀**
 *      ——观花资产 Low 双卡几何互异草本首例）；levels 声明三档（D27 首版
 *      最小化 [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算实测记档（预算制 D19.8——**草本候选带 lod-spec §5.3 首数据点**：
 *      推算带 High ~3300–6700 / Mid ~400–1700 / Low ~130–530；实测 = 结构性
 *      上限 = 实测值——全结构位无存活过滤，8 槽 × 3 档 × 双卡 48 组合逐组合
 *      同值〔结构计数类跨槽恒等〕，Step 3a 探针 2026-10-22 实测，**越带
 *      报主代理记档不自行调带**）：**High default 502 < 推算带下界 ~3300
 *      结构性越下界**（少大卡构型——nandina 同型：草本大卡真比例构型卡少面少
 *      属结构性，vs 灌木 3888 小卡候选；卡面 71 = 35 fan 叶 + 6 茎生叶 +
 *      12 苞片 + 18 花，管面 9 × 40 = 360）；**High foliage 70 / Mid foliage
 *      40 / Low foliage 20 全越下界**（葶系统全链关闭的结构性结果——非密度
 *      缺陷）；**Mid default 454 ⊆ [400, 1700] 带内**（管拓扑 Mid 不降——
 *      近景圆度下限档记档）；**Low default 188 ⊆ [130, 530] 带内**。回写
 *      §5.2 草本行归主代理锁定轮。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildIrisGeometry } from '../tree/iris/irisGeometry';
import { IRIS_PRESET_COLOR_ANCHORS, IRIS_SHAPE_PROFILES } from '../tree/iris/irisShapeProfile';
import type { IrisCardPresetId } from '../tree/iris/irisShapeProfile';
// 3b 交付（park-shader-agent Step 3b——已落地）：buildIrisMaterials(level, preset)
// → { scape; canopy; canopyDepth } 单入口三件套 + 族工厂 createIrisCanopyMaterial
// (level, preset) / createIrisScapeMaterial(level)（speciesRegistry 冠色代理面
// ——3c 注册面）+ 色锚单源 IRIS_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结
// 十键——本文件 swatch 同源消费）+ 花卡宽几何派生导出 IRIS_FLOWER_CARD_W_MID
// = 0.12（冻结接口 1——irisGeometry 单源，3b import 消费禁双写）+ 四域 v 域
// 常量 IRIS_CARD_V_DOMAINS（冻结接口 2——阈值 3.0/6.0/7.0）——冻结命名逐位
// 对上，本侧零偏离。
import { buildIrisMaterials } from '../tree/iris/irisMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花蓝紫花簇远距混相身份卡 / foliage = ANCHORS.crownFoliage
 *  纯叶黄绿丛〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出；观花资产
 *  无花态冠色 = 远距读向端 crownFoliage 非 leaf 记账位——rosa/山茶/nerium
 *  同构〕） */
const IRIS_PRESET_SWATCH = {
  /** default 盛花·蓝紫花簇（= 锚 crownBlossom #798579——蓝紫花点 × 黄绿叶扇
   *  远距混相身份端；profile 单源；观花资产 default 即身份卡〔散布链恒
   *  default〕；**蓝紫键登账承载行**——族内蓝紫花冠色行的人口〔3c 键级计数
   *  对账实数回填承载位〕） */
  default: IRIS_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 纯叶·黄绿丛（= 锚 crownFoliage #8baf54——叶黄绿锚远距提亮派生端
   *  ；profile 单源；叶色两卡同源——营养株/花后常绿叶扇读向；CROWN_PRESETS
   *  foliage 行同源） */
  foliage: IRIS_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_herb_iris',
  name: '鸢尾',
  category: 'plant',
  tags: ['植物', '草本', '鸢尾', '鸢尾属', '鸢尾科', 'Iridaceae', '观花', '常绿', '春花', '蓝紫花', '地被', '丛生', '剑形叶', 'fan', 'herb'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T015.1 八槽形态向量——体量 × 叶:葶比例 × 疏密三差异轴，等径丛簇谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 502, // 实数 = slot-0 锚点 High 档 default 结构计数（管面 9×40 = 360 + 卡面 71×2 = 142——Step 3a 探针 2026-10-22 实测；多档起声明面取细模档；**少大卡构型结构性越 High 推算带下界记档**——见模块头 LOD 预算实测记档节）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid →
  // Canopy → Culled（**草本首例入链**——0.3–0.45m 等径丛簇的远距剪影 + 蓝紫
  // 花簇冠混相远读〔CROWN_PRESETS default/foliage 双行 3c 接线——经 ANCHORS.
  // crownBlossom/crownFoliage 与本表 swatch 同源〕）；canopy 源由 CanopySourceCache
  // 经 broadleafCanopyProxy 工厂提供（fan 场簇表 = buildIrisGeometry stats.
  // clusters〔BroadleafClusterStatsRecord 同构——跨档/跨卡恒等〕；物种表/
  // CROWN_PRESETS 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'herb' }, // **herb family 首消费者**（地被/草本族首成员——家族契约 HerbShapeProfile 草案第一实例化；注册面计数对账归 3c）
  // 色卡（T015.1 两卡——Step 1 裁定 8：default 身份卡〔盛花蓝紫花簇——观花资产
  // default 即身份卡，散布链恒 default〕+ foliage 纯叶丛簇态〔T024 'foliage' id
  // 域——第八消费者语义位〕；无 autumn/winter〔常绿宿存 + 花身份资产键控无先例
  // ⇒ nandina 式季相新增人口不触发〕、无变体卡〔白花 f. alba 承载机制否决——
  // 域外记档归族门变体线〕；swatch 两处同源：default = ANCHORS.crownBlossom /
  // foliage = ANCHORS.crownFoliage——零手写十六进制；**冠变管不变**：两卡 fan
  // 叶/骨架相同渲）
  presets: [
    { id: 'default', label: '盛花·蓝紫花簇', swatch: hexOf(IRIS_PRESET_SWATCH.default) },
    { id: 'foliage', label: '纯叶·黄绿丛', swatch: hexOf(IRIS_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——观花子域结构级分源先例链草本
  // 首例，仅此一处）：default/foliage 两卡 geometry 不同（default 葶系统全链
  // 保留 vs foliage 葶系统全链路由关闭——卡内容分源；**总面互异型**：default
  // 502 vs foliage 70——葶系统全链路由关闭型的结构性差分，vs 灌木置换守恒型
  // 的差分记档；**Low 侧亦互异**：default 花面壳卡 12 人口——观花资产花面壳
  // 草本首例）——ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；
  // Renderer resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
  // preset → 散布实例恒 default 卡（族先例同款记档——非阻塞）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-22：h 0.319–0.465 /
    // w 0.261–0.525**——双卡合读；外沿取整对账）。物种锚 slot-0 default
    // **0.446m 高**（涌现 = 葶顶 + 花位上移的整株上沿 ⊂ 园艺带 [0.30, 0.45]
    // 的上段——config heightDomain [0.35, 0.43] 域涌现 0.409 × 葶顶 0.9 × 花
    // 上移的整株包络上探）；**w/h 0.757–1.234——slot-7 default 1.234 微越族
    // 工程带 [0.74, 1.22] 上界 +0.014 记档**（成熟开散大丛组合槽涌现端——
    // 实测记档报主代理，不静默放宽带锁也不改参数；等径主锚由 clumpWidthRatio
    // 1.00 包络读向承载，物理冠幅 = fanBaseRadius + fanSpread×FAN_SPREAD_TILT_
    // GAIN 0.32 + fanArch + 叶长外伸共构）
    heightRange: { min: 0.32, max: 0.47 },
    widthRange: { min: 0.26, max: 0.53 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T015.1 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return IRIS_SHAPE_PROFILES[Math.min(slot, IRIS_SHAPE_PROFILES.length - 1)]!;
  }
  return IRIS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（Step 1 裁定 8——**卡序惯例跨族第七例**：default =
  // 盛花蓝紫花簇身份卡）：几何路由 default/foliage 两卡源（foliage = 葶系统全链
  // 路由关闭〔结构级〕；IrisCardPresetId 双值卡位——未知卡 id 回退 default）
  const preset: IrisCardPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildIrisGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [葶管, 冠卡]——mergeGeometries 层序）：scape 不随卡（两卡
  // 同渲语义）/ canopy 随两卡色域路由（default = 四域全配方〔朵级三层花被
  // 花卡 SDF + fan/葶系统绿剑卡〕/ foliage = fan 叶域 only 键控兜底——叶色
  // 两卡同源）/ canopyDepth 不随卡分叉（两卡共享深度链——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { scape, canopy, canopyDepth } = buildIrisMaterials(level, preset);
  return {
    geometry,
    material: [scape, canopy],
    customDepthMaterial: canopyDepth,
  };
}
