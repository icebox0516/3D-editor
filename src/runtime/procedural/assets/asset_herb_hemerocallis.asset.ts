/**
 * runtime/procedural/assets/asset_herb_hemerocallis —— 程序化植物资产：萱草
 * （*Hemerocallis fulva* (L.) L.〔阿福花科 Asphodelaceae〔APG——NC State〕/
 * 百合科 Liliaceae〔FOC 系统〕口径分置记档消费无影响——萱草属首例，中国
 * 11 种；kwanso 重瓣承载机制否决〔结构翻转非参数位差分 + 双卡位结构已满
 * ——iris f. alba 判例第三例复制〕——域外记档归族门变体线〕），T015.2
 * 地被/草本族**第二成员**——**HerbShapeProfile 转正定稿后第一消费例**
 * （D37.2：23 字段全消费 + 三谱位承重——高出型葶高域〔葶恒为最高构件〕/
 * 裸葶 caulineLeafCount 0 / 强下弯 fanArch 0.72-0.90）+ **漏斗花被管花型
 * 语言位第十二式**（外/内轮双层拆卡与蕊柱件归 3b SDF——入口侧只透传）+
 * **橙红花色轴新人口**（vs iris 蓝紫——草本族花色谱位扩充）+ **开/蕾二态
 * 盛花人口门**（42 花位 hash 门取 6 开 + 蕾串——iris 全开式差分，观花卡
 * 人口语言族内第二式）+ 卡序 default 盛花 ∥ foliage 纯叶跨族第八例（葶
 * 系统全链路由关闭型第二例）+ 果不建模第十九例（物理缺席强否决型第二例
 * ——fulva 三倍体花而不实三线）。入口契约组织方法复制自 asset_herb_iris
 * （同构：morphSeed → slot → profile 路由 + preset 尾参路由 +
 * presetSplitsGeometry 卡内容分源 + LOD 三档透传 + customDepthMaterial 通道
 * + 资产模块头账目口径），几何/结构语言见 ./tree/hemerocallis/
 * hemerocallisGeometry 模块头（Step 3a 交付——草本第四参考系高出型变体的
 * 几何落地）。消费造型档庭园栽培中龄大丛盛花个体 ≈1.08m〔园艺整株带
 * [0.90, 1.80]m——NC State Dimensions 3-6 ft Verified 单源；高出型：葶
 * 0.90-0.98×h 恒为最高构件 + 强下弯叶丛折减丛高 ≈0.4×h；**高>宽主锚**
 * clumpWidthRatio 0.64（W 2-2.5 ft 丛径 0.6-0.75m——vs iris 等径的体量
 * 大一档 + 纵向比差异——w/h 族带重锁第二人口，主代理裁定预授权规则记档
 * 基线 notes〕〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部 fan 位/叶位/葶位/侧枝位/苞片位/花位候选随机量
 * （**rng 消费顺序即契约**：同 seed 逐位同结果；**双卡 × 三档六组合 rng
 * 消费恒等 818**〔slot-0 真流闭包实测——骨架全程不读 preset + 档位只改
 * 发射 + 葶分配 rank 错位选取零 rng + 花位 posHash 零 rng 派生 + 开/蕾
 * 人口门 posHash 零 rng，hemerocallisShapeProfile 模块头设计①②③④〕，
 * 结构计数类跨槽恒等 ⇒ 8 槽 × 双卡 × 三档 48 组合逐位恒等 818——Slots
 * 分件锁），几何生成全部在 ./tree/hemerocallis/hemerocallisGeometry（根状
 * 茎丛簇 fan 发射 + 强下弯拱垂映射〔arch 曲线族升级记档——几何模块头差分
 * ①〕+ 高出葶阵 + 葶系统全链 + 四域卡组 + 开/蕾二态 + LOD 发射计划 + minY
 * 精确贴地）；全部数值依据 docs/research/hemerocallis-reference.md Spec
 * **@1.0**（2026-10-23 落盘——主代理 D38 终审 PASS 零修正；开工校验一致
 * ），逐字段注释见 ./tree/hemerocallis/hemerocallisShapeProfile（Step 2
 * 交付——**该文件只读**）。形态参数类型 = 草本家族契约 ./tree/herb/
 * herbShapeProfile（HerbShapeProfile 转正定稿——本资产 = 第二真实消费者
 * ：两扁平组 + scape 嵌套组全字段消费零增删）。build 内做 morphSeed →
 * slot → profile 路由（profileForSeed O(8) 纯查表，非槽种子回落 slot-0
 * ——公共签名不变，不扩 ProceduralBuild）。params.seed 缺省回落 slot-0
 * 锚点 morphSeed（morphSeedOf('asset_herb_hemerocallis', 0)——与
 * ProceduralSourceCache 传入值逐位一致：无参路径 = 缓存路径 = 同一棵锚点
 * 株）。尺度参照真实草本：**消费主窗 0.90-1.45m × 高>宽大丛**（config 域
 * 全槽 ⊆ 园艺带 [0.90, 1.80]）；8 槽实测涌现带〔双卡合读，High 档，Step
 * 3a 探针 2026-10-23〕高 **0.444-1.369m**（default 葶阵主导 1.001-1.369 /
 * foliage 丛高折减 0.444-0.570） / 宽 **0.464-0.865m** / **w/h 0.566-1.478
 * （default 高出型主锚 0.566-0.754 + foliage 纯叶丛宽>高相 0.814-1.478
 * ——herb 族带重锁 [0.53, 1.235] 下界 + 萱草记档带 [0.55, 1.50] recorded
 * -band，基线 notes 记档）**；**M8 机位档消费**（主体 ~1.0m ×~7 ≈ 7m 落
 * M8 现有档不新开 + 朵级 10.5cm @3m ≈ 65-70px 同 iris 口径；VIEW_TARGET_Y
 * 葶阵中点 ~0.5m 归 3c 实测定档）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/hemerocallis/
 * hemerocallisMaterials——3b 并行交付 buildHemerocallisMaterials(level,
 * preset) 单入口三件套 { scape; canopy; canopyDepth }〔冻结签名——iris
 * buildIrisMaterials 同构；**3a/3b 合并对账归主代理收口**〕+ 色锚单源
 * HEMEROCALLIS_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结 11 键：
 * flowerOrange/eyePatch/throatGold/antherPurple/filamentPale/styleCream/
 * leaf/scape/bract/crownBlossom/crownFoliage——花三层三键 + 蕊柱点缀三键
 * + 叶/葶/苞三绿 + 冠双行；3b/注册面/3c CROWN_PRESETS import 消费，本表
 * swatch 自该导出零手写十六进制〕）；按 uv v 域四域分流〔阈值 3.0/6.0/7.0
 * iris 同构——单源 hemerocallisGeometry HEMEROCALLIS_CARD_V_DOMAINS〕：
 *      0 葶管（葶管 6 + 侧枝管 18 = 24 管——default 侧〔Low = 葶管 only〕；
 *        foliage 管组空〔葶系统全链关闭，组仍在 count 0——D15〕）——
 *        scape 件：葶绿单色（「直立中空光滑」单色直读——无枝龄门控；
 *        scape 件不随卡）
 *      1 冠卡（fan 线形带状叶卡 + 苞片绿小苞卡〔裸葶零茎生叶卡〕+ 朵级
 *        漏斗花卡 42〔开 6 全幅 + 蕾 36 缩幅——default〕）—— canopy 件：
 *        叶 SDF（线形带状近等宽渐尖 + 平行脉 + 亮绿-黄绿调 + 背光透射）
 *        + 花 SDF（**漏斗管基双段 + 内外轮同形宽差复合场 + 蕊柱伸出相**
 *        ——第十二式新语言位〔Step 1 裁定 2——双层复合场第三消费者：
 *        外轮 Re(z³) + 内轮 +60° 错相位〔iris 机制复制〕+ 近等长同姿态 /
 *        内宽于外宽差 pow 域反转 / 管基圆柱-漏斗过渡域三差分 + 皱波缘 +
 *        瓣端反曲 + ∧形眼斑 + 金黄喉色层；3b 实现裁定〕）+ 风动（草本
 *        三档参数档 + 葶高差域树高锚——3b）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（管 0 / 卡 1，D15
 *      免组膨胀）；卡影裁切深度材质走 InstanceSource 契约通道
 *      customDepthMaterial（T009.5 立契）：build 返回三件套的 canopyDepth
 *      件（档位匹配；不随卡分叉——两卡共享深度链，SDF alpha 与表面材质
 *      共享同一 GLSL 字符串——shadow-visual-sop §1.4；GLSL 同源字符串归
 *      3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡
 *      随机 fan 叶/苞片 ∈ [0,1) 同卡 6 顶点同值；花卡 = signed 卡心锚同值
 *      双消费；管组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；管组恒 0）；
 *      aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类
 *      池键原生支持）；**default/foliage 两卡 geometry 不同**（default =
 *      葶系统全链保留〔葶管 24 + 苞片 30 + 42 花位开/蕾二态卡〕vs foliage
 *      = 葶系统全链路由关闭〔fan 叶卡 63 恒全——生长季叶丛持存结构，落叶
 *      型冬季枯相无键不建〕——卡内容分源；**葶系统全链路由关闭型第二例**：
 *      对账不变量 default.卡面 135 = foliage.卡面 63 + 葶系统卡面 72〔苞片
 *      30 + 花 42〕——**双卡总面互异型**〔default 1470 vs foliage 126——
 *      iris 502/70 同型〕），ProceduralSourceCache 读 presetSplitsGeometry
 *      令共享键含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段
 *      无需消费。散布路径 provideSource 不携 preset → 散布实例恒 default
 *      卡（族先例同款记档——非阻塞：default = 盛花橙红高葶阵正是观花资产
 *      散布背景主用例〔散布链恒 default〕）。**Low 侧亦互异**：default 花
 *      面壳全量 42 人口（iris 每苞首位 12 后的第二式——密蕾串身份 + 顶位
 *      lowH 保全）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行
 *      均 import profile 侧 HEMEROCALLIS_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 盛花·橙红高葶
 *      （**#8c9340** = crownBlossom 橙红花点 + 亮绿叶丛远距混相端 (140,147,
 *      64)——42 花位 6 开 + 蕾串 on ~1.05m 高葶阵丛簇的花盖度读向；
 *      **橙红键登账承载行**〔族内橙红花冠色行的人口——键级计数对账归 3c
 *      实数回填〕）/ foliage = 纯叶·亮绿丛（**#65ba57** = crownFoliage 叶
 *      亮绿锚远距提亮派生端 (101,186,87)——族内既有冠色绿全列最亮绿端；
 *      叶色两卡同源〔材质叶域 GLSL 逐字同源〕，foliage = 营养株/花后态
 *      读向的生长季亮绿叶丛〔T024 'foliage' id 域——第八例消费〕；无
 *      autumn/winter 键〔落叶型 + 花身份资产键控无先例 ⇒ presetSplits
 *      Geometry 季相人口不触发〕；**冠变管不变**：两卡 fan 叶/骨架相同
 *      渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：果（物理缺席强否决第十九例——fulva 三倍体花而不实
 *      三线：FNA 直句 + FRPS 欧洲无果记载 + P4 colony 零果荚）、根/短缩茎
 *      盘/肉质根/匍匐茎（地下或亚像素——丛簇扩展机制以 fanCount 消费承载）
 *      、子房（8-10mm 包于管基亚像素）、当日萎蔫残花（P2 读向记档——开/蕾
 *      二态工程简化，单帧盛花态承诺）、kwanso 重瓣（裁定 5 承载机制否决
 *      ——域外记档归族门变体线）、var. disticha/var. aurantiaca（种内变种
 *      轴谱内浮动不建卡）、H. citrina 黄花菜（独立种域外）、冬季枯相（FOC
 *      usually deciduous 记档 Constraints——无 autumn/winter 键）——详见
 *      hemerocallisShapeProfile 模块头。
 * LOD（T015.2 三档交付，家族方法复制 + 萱草差分④）：build 透传 params.level
 *      （缺省 'high'——旧无参路径逐位不变）到几何与三件套材质工厂；三档
 *      同 rng 流同 fan/葶系统决策（档间不变量、发射计划见 hemerocallis
 *      Geometry 模块头；**Mid 非花卡奇偶位掩码 + 花卡 42 全量**〔观花资产
 *      判例——花身份 Mid 全量延续〕+ **管降档 radial 4 + 隔站 3**〔vs
 *      iris Mid 管不降的萱草差分：24 管体 1200 管面主导的草本 Mid 带预算
 *      现实〕；**Low = per fan 交叉双竖壳卡 + default 花面壳全量 42 + 管
 *      系统葶管 only（radial 4 + 隔站 2 → 144）**——观花资产 Low 双卡几何
 *      互异草本第二例）；levels 声明三档（D27 首版最小化 [{id}]——调度阈值
 *      归 Runtime 常量不进 Profile）。
 * LOD 预算实测记档（预算制 D19.8——lod-spec §5.2 草本行消费，Step 3a 探针
 *      2026-10-23 实测，8 槽 × 3 档 × 双卡 48 组合逐组合同值〔结构计数类
 *      跨槽恒等〕）：**High default 1470 ⊂ ≤ 2000 带内**（管面 24×50 =
 *      1200 主导 + 卡面 135×2 = 270——卡面 = fan 63 + 苞片 30 + 花 42；
 *      花卡单卡口径：外/内轮双层拆卡归 3b SDF 域内表达〔双层上探 +84 ≈
 *      1554 仍 ⊂ 带——profile 模块头预算裁定〕）；**Mid default 574 ⊆
 *      [400, 600] 带内**（管降档 384 + 卡 190——花 42 全量）；**Low
 *      default 256 ⊆ [130, 300] 带内**（葶管 144 + 叶壳 28 + 花面壳 84）；
 *      **foliage 126/70/28 全越 Mid/Low 下界**（葶系统全链关闭的结构性结果
 *      ——非密度缺陷，bandPolicy measured-only 记档 iris 同型先例）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildHemerocallisGeometry } from '../tree/hemerocallis/hemerocallisGeometry';
import { HEMEROCALLIS_PRESET_COLOR_ANCHORS, HEMEROCALLIS_SHAPE_PROFILES } from '../tree/hemerocallis/hemerocallisShapeProfile';
import type { HemerocallisCardPresetId } from '../tree/hemerocallis/hemerocallisShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：buildHemerocallisMaterials
// (level, preset) → { scape; canopy; canopyDepth } 单入口三件套（iris
// buildIrisMaterials 同构冻结签名）+ 色锚单源 HEMEROCALLIS_PRESET_COLOR
// _ANCHORS 在 profile（Step 2 冻结 11 键——本文件 swatch 同源消费）+ 花卡
// 宽几何派生导出 HEMEROCALLIS_FLOWER_CARD_W_MID = 0.125（冻结接口 1——
// hemerocallisGeometry 单源，3b import 消费禁双写）+ 四域 v 域常量
// HEMEROCALLIS_CARD_V_DOMAINS（冻结接口 2——阈值 3.0/6.0/7.0）——冻结命名
// 逐位对上，本侧零偏离；**3a/3b 合并对账归主代理收口（3c 派遣前）**。
import { buildHemerocallisMaterials } from '../tree/hemerocallis/hemerocallisMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花橙红高葶远距混相身份卡 / foliage = ANCHORS.crownFoliage
 *  纯叶亮绿丛〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出〕） */
const HEMEROCALLIS_PRESET_SWATCH = {
  /** default 盛花·橙红高葶（= 锚 crownBlossom #8c9340——橙红花点 × 亮绿
   *  叶丛远距混相身份端；profile 单源；观花资产 default 即身份卡〔散布链
   *  恒 default〕；**橙红键登账承载行**——族内橙红花冠色行的人口〔3c 键级
   *  计数对账实数回填承载位〕） */
  default: HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 纯叶·亮绿丛（= 锚 crownFoliage #65ba57——叶亮绿锚远距提亮派生
   *  端；profile 单源；叶色两卡同源——营养株/花后生长季叶丛读向；
   *  CROWN_PRESETS foliage 行同源） */
  foliage: HEMEROCALLIS_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_herb_hemerocallis',
  name: '萱草',
  category: 'plant',
  tags: ['植物', '草本', '萱草', '萱草属', '阿福花科', 'Asphodelaceae', '观花', '落叶', '夏花', '橙红花', '地被', '丛生', '线形叶', 'fan', 'herb', 'daylily'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T015.2 八槽形态向量——体量 × 葶高出幅度 × 疏密三差异轴，高出型大丛谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 1470, // 实数 = slot-0 锚点 High 档 default 结构计数（管面 24×50 = 1200 + 卡面 135×2 = 270——Step 3a 探针 2026-10-23 实测；多档起声明面取细模档）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（iris 同构通道——canopy 链 High → Mid → Canopy →
  // Culled；萱草 ~1.0m 主体 ×~7 ≈ 7m 落 M8 现有档；canopy 源由
  // CanopySourceCache 经 broadleafCanopyProxy 工厂提供（fan 场簇表 =
  // buildHemerocallisGeometry stats.clusters〔BroadleafClusterStatsRecord
  // 同构——跨档/跨卡恒等〕；物种表/CROWN_PRESETS 增行归 3c 注册面——本文件
  // 不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'herb' }, // herb family 第二消费者（地被/草本族第二成员——HerbShapeProfile 转正定稿承重例；注册面计数对账归 3c）
  // 色卡（T015.2 两卡——裁定 5：default 身份卡〔盛花橙红高葶——观花资产
  // default 即身份卡，散布链恒 default〕+ foliage 纯叶丛簇态〔T024 'foliage'
  // id 域——第八消费者语义位〕；无 autumn/winter〔落叶型 + 花身份资产键控
  // 无先例 ⇒ 季相新增人口不触发〕、无变体卡〔kwanso 重瓣承载机制否决——
  // 域外记档归族门变体线〕；swatch 两处同源：default = ANCHORS.crownBlossom
  // / foliage = ANCHORS.crownFoliage——零手写十六进制；**冠变管不变**：两卡
  // fan 叶/骨架相同渲）
  presets: [
    { id: 'default', label: '盛花·橙红高葶', swatch: hexOf(HEMEROCALLIS_PRESET_SWATCH.default) },
    { id: 'foliage', label: '纯叶·亮绿丛', swatch: hexOf(HEMEROCALLIS_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——葶系统全链路由关闭型第二例
  // 〔iris 首例〕，仅此一处）：default/foliage 两卡 geometry 不同（default
  // 葶系统全链保留 vs foliage 葶系统全链路由关闭——卡内容分源；**总面互异
  // 型**：default 1470 vs foliage 126 的结构性差分；**Low 侧亦互异**：
  // default 花面壳全量 42 人口——观花资产花面壳草本第二式）——
  // ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
  // preset → 散布实例恒 default 卡（族先例同款记档——非阻塞）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-23：h 0.444-1.369 /
    // w 0.464-0.865**——双卡合读〔default 葶阵主导 1.001-1.369 / foliage 丛
    // 高折减 0.444-0.570〕；外沿取整对账）。物种锚 slot-0 default **1.153m
    // 高**（涌现 = 葶顶 0.90-0.98×株高 + 上部分枝顶 + 花位上移的整株包络
    // ——高出型下葶顶即包络顶）；**w/h 0.566-1.478（default 0.566-0.754
    // 高出型主锚 ⊂ 重锁族带 [0.53, 1.235]；foliage 0.814-1.478 纯叶丛宽>
    // 高相越族带上界——Spec 丛径 0.6-0.75/丛高 0.4-0.7 的结构性读向例外
    // recorded-band 记档，基线 notes**——高出型第二人口的族带重锁主代理
    // 裁定预授权规则记档）；高>宽主锚由 clumpWidthRatio 0.64 包络读向承载，
    // 物理冠幅 = fanBaseRadius + fanSpread×FAN_SPREAD_TILT_GAIN 0.16 +
    // fanArch 拱垂 + 叶长外伸共构）
    heightRange: { min: 0.44, max: 1.37 },
    widthRange: { min: 0.46, max: 0.87 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T015.2 八槽形态向量——iris profileForSeed
 * 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8) 纯查表，确定
 * 性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0 标准组合
 * （先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return HEMEROCALLIS_SHAPE_PROFILES[Math.min(slot, HEMEROCALLIS_SHAPE_PROFILES.length - 1)]!;
  }
  return HEMEROCALLIS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（Step 1 裁定 5——**卡序反转惯例纯消费跨族第八例**：
  // default = 盛花橙红高葶身份卡）：几何路由 default/foliage 两卡源（foliage =
  // 葶系统全链路由关闭〔结构级〕；HemerocallisCardPresetId 双值卡位——未知卡
  // id 回退 default）
  const preset: HemerocallisCardPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildHemerocallisGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [葶管, 冠卡]——mergeGeometries 层序）：scape 不随卡（两卡
  // 同渲语义）/ canopy 随两卡色域路由（default = 四域全配方〔朵级漏斗花卡
  // SDF 开/蕾二态 + fan 叶/苞片绿卡〕/ foliage = fan 叶域 only 键控兜底——叶
  // 色两卡同源）/ canopyDepth 不随卡分叉（两卡共享深度链——档位随 level
  // 匹配）；customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { scape, canopy, canopyDepth } = buildHemerocallisMaterials(level, preset);
  return {
    geometry,
    material: [scape, canopy],
    customDepthMaterial: canopyDepth,
  };
}
