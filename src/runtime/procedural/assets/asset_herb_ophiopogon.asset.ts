/**
 * runtime/procedural/assets/asset_herb_ophiopogon —— 程序化植物资产：麦冬
 * （*Ophiopogon japonicus* (L.f.) Ker-Gawl.〔天门冬科 Asparagaceae〔APG——
 * NC State/iNat 分类链〕/ 百合科 Liliaceae〔FRPS/FOC 系统〕口径分置记档
 * 消费无影响——萱草 Asphodelaceae 分置先例；沿阶草属首例，属内唯一广布种；
 * 'Nana' 矮型/彩叶品种/山麦冬属域外记档归族门变体线——iris f. alba 判例
 * 链第四例〕），T015.3 地被/草本族**第三成员——轻轨首例消费者（D46）**：
 * **HerbShapeProfile 转正定稿后纯消费第一例**（23 字段全锚点零缺口——
 * 三谱位承重：低出型葶高域〔葶藏叶下 0.30-0.80×h〕+ 裸葶 caulineLeafCount
 * 0 谱位第二例 + 纯总状 branchCount 0 零值谱位第三例）+ **观果资产花不建模
 * 语言位**（nandina「花不很 showy」同判跨族第二例——观花→观果资产首例：
 * default = 盛果身份卡〔散布链恒 default 即盛果——观果资产的卡序语义〕）
 * + **herb 族果卡线首例 + 跨族果卡线第二例**（nandina 014.4 开线后首消费
 * 者——葶顶总状轴位钴蓝果点统计卡层：果 40 位 × 7.5mm 藏叶下低垂）+ 卡序
 * default 盛果 ∥ foliage 纯叶（葶系统全链路由关闭型第三例）+ 常绿双卡
 * （vs 萱草冬枯：Broadleaf Evergreen [9][11]——foliage 卡全年有效）。
 * 入口契约组织方法复制自 asset_herb_hemerocallis（同构：morphSeed → slot
 * → profile 路由 + preset 尾参路由 + presetSplitsGeometry 卡内容分源 +
 * LOD 三档透传 + customDepthMaterial 通道 + 资产模块头账目口径），几何/
 * 结构语言见 ./tree/ophiopogon/ophiopogonGeometry 模块头（Step 3a 交付
 * ——草本第四参考系低出型变体的几何落地）。消费造型档林下地被中龄密丛
 * 盛果个体 ≈0.23m〔园艺典型带 [0.15, 0.30]m——NC State Dimensions 0.5-1
 * ft Verified 单源；**族内体量最小端成员**：vs 鸢尾 0.30-0.45 ∥ 萱草
 * 0.90-1.80 跨成员差 3-12×；低出型：葶 0.30-0.80×h 藏叶下，整株包络顶
 * 恒为叶丛顶；近帧 1m 协议〔<1m 不拍，果级 7.5mm @1m ≈15px 可辨——iris
 * 1.5m 协议的地被更近变体；M3 机位消费不新开（0.2m ×~7 ≈ 1.4m < M3
 * 3m——密丛毯观感；VIEW_TARGET_Y ≈0.1m 归 3c 实测定档）〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部 fan 位/叶位/葶位/苞片位/果位候选随机量（**rng
 * 消费顺序即契约**：同 seed 逐位同结果；**双卡 × 三档六组合 rng 消费恒等
 * 581**〔slot-0 真流闭包实测——骨架全程不读 preset + 档位只改发射 + 葶
 * 分配 rank 错位选取零 rng + 果位 posHash 零 rng 派生〔本资产新增消费位
 * ——果序无人口门零分支，门类整类 absence〕，ophiopogonShapeProfile 模块
 * 头设计①②③④〕，结构计数类跨槽恒等 ⇒ 8 槽 × 双卡 × 三档 48 组合逐位
 * 恒等 581——Slots 分件锁），几何生成全部在 ./tree/ophiopogon/
 * ophiopogonGeometry（走茎成垫密丛 fan 发射 + 微弯拱垂映射〔族内弯垂谱
 * 最小端〕+ 低出葶阵最简拓扑〔radial 4 × segs 3〕+ 果序段 + 四域卡组 +
 * LOD 发射计划 + minY 精确贴地）；全部数值依据 docs/research/
 * ophiopogon-reference.md Spec **@1.0**（2026-10-24 落盘——主代理 D38
 * 终审 PASS 零修正；开工校验一致），逐字段注释见 ./tree/ophiopogon/
 * ophiopogonShapeProfile（Step 2 交付——**该文件只读**）。形态参数类型 =
 * 草本家族契约 ./tree/herb/herbShapeProfile（HerbShapeProfile 转正定稿
 * ——本资产 = 第三真实消费者：两扁平组 + scape 嵌套组全字段消费零增删）。
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表
 * ，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf
 * ('asset_herb_ophiopogon', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实草本：**消费
 * 主窗 0.20-0.32m 涌现高 × 等径-偏窄密丛**（config 域全槽 ⊆ 园艺带
 * [0.15, 0.30]m × 叶顶 ≈ 1.12-1.22×株高的近直立微弯读向）；8 槽实测涌现
 * 带〔双卡合读，High 档，Step 3a 探针 2026-10-24〕高 **0.203-0.320m** /
 * 宽 **0.119-0.340m** / **w/h 0.585-1.180**（**等径回归主锚读向**：
 * slot-0 锚 0.77 ⊂ iris 带域内侧 + 疏密轴全槽 ⊂ 族带 [0.53, 1.235] 不越
 * 界无需重锁——fanBaseRadius 0.34 主导锚点槽宽的物理结构涌现）；原点 =
 * 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/ophiopogon/
 * ophiopogonMaterials——3b 并行交付 buildOphiopogonMaterials(level,
 * preset) 单入口三件套 { scape; canopy; canopyDepth }〔冻结签名——iris/
 * hemerocallis buildXxxMaterials 同构；**3a/3b 合并对账归主代理收口**〕+
 * 色锚单源 OPHIOPOGON_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结
 * **6 键**：leaf/fruit/bract/scape 四器官色 + crownBlossom/crownFoliage
 * 冠双行——观果资产键面裁减（无花色键：花不建模裁定 2/3）；3b/注册面/3c
 * CROWN_PRESETS import 消费，本表 swatch 自该导出零手写十六进制〕）；按
 * uv v 域四域分流〔阈值 3.0/6.0/7.0 族先例同构——单源
 * ophiopogonGeometry OPHIOPOGON_CARD_V_DOMAINS〕：
 *      0 葶管（葶管 5——branchCount 0 无侧枝管；default 侧；foliage 管组
 *        空〔葶系统全链关闭，组仍在 count 0——D15〕）——scape 件：葶绿
 *        单色（细圆截面光滑单轴单色直读；scape 件不随卡）
 *      1 冠卡（fan 细线形叶卡 80 + 苞片绿小苞卡 20 + **钴蓝果点统计卡 40**
 *        〔default〕）—— canopy 件：叶 SDF（**细线形极窄端 aspect 100-120
 *        族内最细——萱草 SDF 极窄端改写**：线形近等宽渐尖 + 平行 3-7 脉
 *        弱表达 + 深绿-墨绿荫生调 + 背光透射）+ 果盘 SDF（**钴蓝主锚
 *        0x3d63cd + 同果深浅双谱 + 盘心亮盘缘暗金属光泽色层**——序级统计
 *        卡卡内坐标零 s_c 锚）+ 风动（草本三档参数档——细线叶最高敏感
 *        候选；树高锚 heightDomain 涌现值同源——3b）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（管 0 / 卡 1，D15
 *      免组膨胀）；卡影裁切深度材质走 InstanceSource 契约通道
 *      customDepthMaterial（T009.5 立契）：build 返回三件套的 canopyDepth
 *      件（档位匹配；不随卡分叉——两卡共享深度链，SDF alpha 与表面材质
 *      共享同一 GLSL 字符串——shadow-visual-sop §1.4；GLSL 同源字符串归
 *      3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡
 *      随机 fan 叶/苞片 ∈ [0,1) 同卡 6 顶点同值；**果卡 = posHash [0,1)
 *      零 rng**〔观果统计卡零 s_c 锚——u 语义全卡种 = 卡内横向 0-1 空间
 *      坐标，014.10R 锚定语义整类 absence 合并对账记档〕；管组恒 0）、
 *      aBend（风动摆幅权重，卡内根→尖非降；管组恒 0）；aSeed = 实例级
 *      个体相位（Runtime/D20.4 注入，几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类
 *      池键原生支持）；**default/foliage 两卡 geometry 不同**（default =
 *      葶系统全链保留〔葶管 5 + 苞片 20 + 40 果位钴蓝统计卡〕vs foliage =
 *      葶系统全链路由关闭〔fan 叶卡 80 恒全——常绿叶丛持存结构，**foliage
 *      卡全年有效** vs 萱草冬枯〕——卡内容分源；**葶系统全链路由关闭型第
 *      三例**：对账不变量 default.卡面 140 = foliage.卡面 80 + 葶系统卡面
 *      60〔苞片 20 + 果 40〕——**双卡总面互异型**〔default 400 vs foliage
 *      160——iris 502/70 ∥ hem 1470/126 同型第三例〕），ProceduralSourceCache
 *      读 presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer
 *      resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
 *      preset → 散布实例恒 default 卡（族先例同款记档——非阻塞：default
 *      = 盛果钴蓝密丛正是观果地被散布背景主用例〔散布链恒 default〕）。
 *      **Low 侧亦互异**：default = 葶管 120 + 叶壳 32（**果面壳不烘焙——
 *      判定制：果点 7.5mm @ Low 视距亚像素〔nandina 统计档同构零承诺〕，
 *      观果远读身份归 3c crownBlossom 冠色行承载〕vs foliage = 叶壳 only
 *      32——管组人口差的 Low 侧身份轴（观果资产 Low 双卡几何互异草本第
 *      三例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行
 *      均 import profile 侧 OPHIOPOGON_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 盛果·钴蓝密丛
 *      （**#2e5342** = crownBlossom 蓝果点 × 深绿密丛远距混相端 (46,83,66)
 *      ——40 果位 × 7.5mm on ~0.2m 密丛的果盖度低位读向〔果藏叶下可见度
 *      ~5-10%〕；**蓝键登账承载行**〔herb 族真钴蓝冠色行首例——键级计数
 *      对账归 3c 实数回填〕）/ foliage = 纯叶·深绿毯（**#428046** =
 *      crownFoliage 叶深绿锚远距提亮派生端 (66,128,70)——**族内冠色绿最
 *      暗端**〔深绿荫生远读〕；常绿密丛全年有效〔T024 'foliage' id 域
 *      ——第九例消费〕；无 autumn/winter 键〔常绿 + 果身份资产键控无先例
 *      ⇒ presetSplitsGeometry 季相人口不触发〕；**冠变管不变**：两卡 fan
 *      叶/骨架相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：花（三判据否决——5mm @M3 亚像素 + 果>花身份反转 +
 *      花字段无 Showy〔few/nodding/hidden [9]〕；nandina 同判跨族第二例）
 *      、块根（地下 1-1.5cm 地上不可见——药用身份不进几何）、短缩茎/地下
 *      走茎（地下——丛簇扩展机制以 fanCount + fanBaseRadius 散布承载，
 *      iris 根状茎同判）、花序轴扁平（单源 [9]——圆截面管工程近似藏叶下
 *      不可近读）、叶缘细锯齿（消费距离不可见——缘齿载波归 3b 若需）、
 *      背面粉绿/白粉条纹（近景档归 3b 弱表达）、外果皮早裂（发育过程态）
 *      、果熟度绿端人口（单色主锚记档裁定——色锚表）、'Nana' 矮型 7.5-15cm
 *      端 + 彩叶品种（域外记档——原种典型带 15-30cm 消费）、山麦冬属域外
 *      （高葶上挺花 + 宽叶 4-8mm——属界五判据差分，不进本资产域）——
 *      详见 ophiopogonShapeProfile 模块头。
 * LOD（T015.3 三档交付，家族方法复制 + 麦冬差分④）：build 透传
 *      params.level（缺省 'high'——旧无参路径逐位不变）到几何与三件套
 *      材质工厂；三档同 rng 流同 fan/葶系统决策（档间不变量、发射计划见
 *      ophiopogonGeometry 模块头；**Mid 非果卡奇偶位掩码 + 果卡 40 全量**
 *      〔观果资产判例——iris/hem「花卡不掩码」的果侧同构〕+ **管拓扑不降
 *      × 三档**〔iris Mid 同判 + Low 全站点——5 短管最简拓扑抽稀省面 40 ≪
 *      剪影损失的量级比记档〕；**Low = per fan 交叉双竖壳卡 + 管全站点
 *      + 果面壳不烘焙〔亚像素判定制〕**——观果资产 Low 双卡几何互异草本
 *      第三例〔管组人口差〕）；levels 声明三档（D27 首版最小化 [{id}]
 *      ——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算实测记档（预算制 D19.8——lod-spec §5.2 草本行消费，Step 3a
 *      探针 2026-10-24 实测，8 槽 × 3 档 × 双卡 48 组合逐组合同值〔结构
 *      计数类跨槽恒等〕）：**High default 400 ⊂ ≤ 2000 带内**（卡面 140×2
 *      = 280〔fan 80 + 苞片 20 + 果 40〕+ 管面 5×24 = 120——**细卡构型
 *      真实面数需求低**：密丛 80 卡 × 双面 160 主导 + 最简管面 120〔vs
 *      Step 1 预估 600-900 下探的预判印证〕）；**Mid default 300 结构性越
 *      Mid 下界 400**（fan 40 掩码 + 苞片 10 掩码 + 果 40 全量 + 管 120
 *      ——细卡构型〔小体量 + 极窄叶 + 短葶最简拓扑〕的结构性结果非密度
 *      缺陷，bandPolicy 按卡分 measured-only 记档〔Step 1 预授权沿 foliage
 *      先例〕）；**Low default 152 ⊆ [130, 300] 带内**（管 full 站点 120 +
 *      叶壳 8×2×2 = 32）；**foliage 160/80/32 全越 Mid/Low 下界**（葶系统
 *      全链关闭的结构性结果——iris 70/40/20 ∥ hem 126/70/28 同型第三例
 *      measured-only 记档）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildOphiopogonGeometry } from '../tree/ophiopogon/ophiopogonGeometry';
import { OPHIOPOGON_PRESET_COLOR_ANCHORS, OPHIOPOGON_SHAPE_PROFILES } from '../tree/ophiopogon/ophiopogonShapeProfile';
import type { OphiopogonCardPresetId } from '../tree/ophiopogon/ophiopogonShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：buildOphiopogonMaterials
// (level, preset) → { scape; canopy; canopyDepth } 单入口三件套（iris/
// hemerocallis buildXxxMaterials 同构冻结签名）+ 色锚单源
// OPHIOPOGON_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结 6 键——本文件
// swatch 同源消费）+ 四域 v 域常量 OPHIOPOGON_CARD_V_DOMAINS（冻结接口
// 2——阈值 3.0/6.0/7.0 族先例同构；几何侧单源导出与 3b 侧本地约定值逐位
// 一致：fan [0.0,2.97] ∥ 苞 [3.0,5.95] ∥ 管 [6.0,6.97] ∥ 果 [7.0,9.95]）
// ——冻结命名逐位对上，本侧零偏离；**3a/3b 合并对账归主代理收口（3c
// 派遣前）**。果卡 u 语义 = 卡内横向 0-1 空间坐标（零 s_c 锚——观果统计
// 卡无朵级重建链，两模块头同款记档）。
import { buildOphiopogonMaterials } from '../tree/ophiopogon/ophiopogonMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛果钴蓝密丛远距混相身份卡 / foliage = ANCHORS.crownFoliage
 *  纯叶深绿毯〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出〕） */
const OPHIOPOGON_PRESET_SWATCH = {
  /** default 盛果·钴蓝密丛（= 锚 crownBlossom #2e5342——蓝果点 × 深绿密丛
   *  远距混相身份端；profile 单源；观果资产 default 即身份卡〔散布链恒
   *  default〕；**蓝键登账承载行**——herb 族真钴蓝冠色行首例〔3c 键级
   *  计数对账实数回填承载位〕） */
  default: OPHIOPOGON_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 纯叶·深绿毯（= 锚 crownFoliage #428046——叶深绿锚远距提亮
   *  派生端；profile 单源；叶色两卡同源——营养株/幼丛/非果期常绿叶毯
   *  读向〔foliage 卡全年有效——常绿 vs 萱草冬枯〕；CROWN_PRESETS
   *  foliage 行同源） */
  foliage: OPHIOPOGON_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_herb_ophiopogon',
  name: '麦冬',
  category: 'plant',
  tags: ['植物', '草本', '麦冬', '沿阶草属', '天门冬科', 'Asparagaceae', '观果', '蓝果', '常绿', '地被', '丛生', '细线叶', 'fan', 'herb', 'mondo grass', '林下'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T015.3 八槽形态向量——体量 × 叶:果层比例 × 疏密三差异轴，低出型密丛最小端谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 400, // 实数 = slot-0 锚点 High 档 default 结构计数（卡面 140×2 = 280 + 管面 5×24 = 120——Step 3a 探针 2026-10-24 实测；多档起声明面取细模档）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（iris/hemerocallis 同构通道——canopy 链 High →
  // Mid → Canopy → Culled；麦冬 ~0.2m 主体 ×~7 ≈ 1.4m < M3 3m 现有档（密丛
  // 毯观感 + 近帧 1m 协议）；canopy 源由 CanopySourceCache 经
  // broadleafCanopyProxy 工厂提供（fan 场簇表 = buildOphiopogonGeometry
  // stats.clusters〔BroadleafClusterStatsRecord 同构——跨档/跨卡恒等〕；
  // 物种表/CROWN_PRESETS 增行归 3c 注册面——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'herb' }, // herb family 第三消费者（地被/草本族第三成员——轻轨首例；注册面计数对账归 3c）
  // 色卡（T015.3 两卡——裁定 5/6：default 身份卡〔盛果钴蓝密丛——观果资产
  // default 即身份卡，散布链恒 default〕+ foliage 纯叶常绿毯〔T024
  // 'foliage' id 域——第九消费者语义位；常绿全年有效〕；无 autumn/winter
  // 〔常绿 + 果身份资产键控无先例 ⇒ 季相新增人口不触发〕、无变体卡
  // 〔'Nana' 矮型/彩叶品种/山麦冬属域外记档归族门变体线——iris f. alba
  // 判例链第四例〕；swatch 两处同源：default = ANCHORS.crownBlossom /
  // foliage = ANCHORS.crownFoliage——零手写十六进制；**冠变管不变**：两卡
  // fan 叶/骨架相同渲）
  presets: [
    { id: 'default', label: '盛果·钴蓝密丛', swatch: hexOf(OPHIOPOGON_PRESET_SWATCH.default) },
    { id: 'foliage', label: '纯叶·深绿毯', swatch: hexOf(OPHIOPOGON_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——葶系统全链路由关闭型第三例
  // 〔iris 首例 ∥ hemerocallis 第二例〕，仅此一处）：default/foliage 两卡
  // geometry 不同（default 葶系统全链保留 vs foliage 葶系统全链路由关闭
  // ——卡内容分源；**总面互异型**：default 400 vs foliage 160 的结构性
  // 差分；**Low 侧亦互异**：default 葶管 + 叶壳 + 果面壳不烘焙〔亚像素
  // 判定制〕vs foliage 叶壳 only——管组人口差的 Low 侧身份轴）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
  // preset → 散布实例恒 default 卡（族先例同款记档——非阻塞）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-24：h 0.203-0.320
    // / w 0.119-0.340**——双卡合读〔低出型：整株包络顶恒为叶丛顶——叶顶
    // ≈ 1.12-1.22×株高的近直立微弯涌现〕；外沿取整对账：min 向下 / max 向上
    // ——0.2027→0.20 / 0.3195→0.32 / 0.1187→0.11 / 0.3397→0.34）。物种锚
    // slot-0 default **0.277m 高**（叶丛主导包络——低出型葶藏叶下）；**w/h
    // 0.585-1.180**（等径回归主锚读向：slot-0 锚 0.77 ⊂ 族带 [0.53,
    // 1.235] 带内 + 疏密轴全槽展开——fanBaseRadius 0.34 主导锚点槽宽的
    // 物理结构涌现，无需重锁）；等径主锚由 clumpWidthRatio 1.0 包络读向
    // 承载，物理冠幅 = fanBaseRadius + fanSpread×FAN_SPREAD_TILT_GAIN
    // 0.62 + fanArch 微弯拱 + 叶长外伸共构）
    heightRange: { min: 0.2, max: 0.32 },
    widthRange: { min: 0.11, max: 0.34 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T015.3 八槽形态向量——iris/hemerocallis
 * profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8)
 * 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0
 * 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return OPHIOPOGON_SHAPE_PROFILES[Math.min(slot, OPHIOPOGON_SHAPE_PROFILES.length - 1)]!;
  }
  return OPHIOPOGON_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（Step 1 裁定 5/6——**观果资产卡序变体**：default
  // = 盛果钴蓝密丛身份卡〔散布链恒 default 即盛果——观果资产的卡序语义〕）：
  // 几何路由 default/foliage 两卡源（foliage = 葶系统全链路由关闭〔结构级〕；
  // OphiopogonCardPresetId 双值卡位——未知卡 id 回退 default）
  const preset: OphiopogonCardPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildOphiopogonGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [葶管, 冠卡]——mergeGeometries 层序）：scape 不随卡（两卡
  // 同渲语义〔foliage 几何下管组不存在 = 材质无害多余件——3b 模块头记档〕）/
  // canopy 随两卡色域路由（default = 四域全配方〔fan 细线叶 + 苞片绿卡 +
  // 钴蓝果点统计卡〕/ foliage = fan 叶域 only 键控兜底——叶色两卡同源）/
  // canopyDepth 不随卡分叉（两卡共享深度链——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { scape, canopy, canopyDepth } = buildOphiopogonMaterials(level, preset);
  return {
    geometry,
    material: [scape, canopy],
    customDepthMaterial: canopyDepth,
  };
}
