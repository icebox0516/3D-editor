/**
 * runtime/procedural/assets/asset_herb_coreopsis —— 程序化植物资产：金鸡菊
 * （园艺语境泛称「金鸡菊」；种口径 = **剑叶金鸡菊 *Coreopsis lanceolata* L.**
 * 〔菊科 Asteraceae（= Compositae 异名同科）金鸡菊属——**项目新科第八位**；
 * 「金鸡菊」中文泛称覆盖 lanceolata/grandiflora/verticillata/tinctoria 混称
 * 域——种界判据链（下位叶全缘 + 瘦果圆形 + 叶限下 1/4-1/3 vs grandiflora
 * 羽裂 + 占茎 2/3-7/8 等）防混入；'Sunburst'/'Sunfire' 重瓣系 + 'Moonbeam'
 * 品种域域外记档归族门变体线〕），T015.8 地被/草本族**第八成员——轻轨常轨
 * 第六例（D46：Baseline + herbFamilyHarness 就位消费）+ HerbShapeProfile
 * 转正定稿后纯消费第六例**（23 字段纯消费零结构改动——四谱位承重：**头状
 * 花序形态语言族内首例**〔朵级真比例头状复合花卡——花型谱系第十七式候选
 * 「头状双域卡」：舌轮 cos8θ 八瓣场 + 盘心点阵深色层 + 总苞环背衬单卡三域
 * ——整数瓣场第四消费者〕+ **细葶多头高出株型**〔fan 中端 30 卡叶丛层 +
 * 10 细葶单头高出层——高出比 ~2× S1 双问直证〕+ 披针-匙形长柄叶 aspect
 * 6-10〔**族内叶形谱唯一空档填补**——宽卵/长圆与剑形之间〕+ **黄花色轴
 * herb 首例第八位**〔金黄舌片 + 深金盘心双色——蕾-开 posHash 阈值门 0.25〕
 * + 花建账跨族第十五例·草本第七例 + 果不建模第二十四例 + 落叶宿根第八点〕）。
 * 入口契约组织方法复制自 asset_herb_miscanthus / asset_herb_hosta（同构：
 * morphSeed → slot → profile 路由 + preset 尾参路由 + presetSplitsGeometry
 * 卡内容分源 + LOD 三档透传 + customDepthMaterial 通道 + 资产模块头账目
 * 口径），几何/结构语言见 ./tree/coreopsis/coreopsisGeometry 模块头
 * （Step 3a 交付——草本第八参考系细葶多头高出株型的几何落地）。消费花境/
 * 地被中龄盛花中丛 ≈0.53m 涌现〔config 域全典型带 [0.40, 0.70]m——Spec
 * 主档 0.3-0.6 × 园艺 30-91cm 中段的工程收敛；中端带第八点；**M3 机位档
 * 第六消费成员**（0.55-0.65m ×~7 ≈ 4-4.5m 近 M3 端——iris/hosta/hyl/zeph
 * 谱；M8 不开判定 3c）+ VIEW_TARGET_Y 双层中点候选 ~0.30〔预估是候选非
 * 约束——3c 实测〕+ 近帧协议 1m 大花端（花径 4-6cm @1m ≈ 90-130px——zeph
 * 花径回摆同判 + <1m 不拍）〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部 fan 位/fan 内叶位/葶高域/葶管游走/茎生叶/头状花卡
 * 花径与舌轮相位随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；**双卡
 * × 三档六组合 rng 消费恒等 397**〔slot-0 真流闭包实测 = coreopsisShape
 * Profile 模块头算术摘要「预计 397」逐位对齐——骨架全程不读 preset + 档位
 * 只改发射 + 葶位零 rng（rank 错位 fan 绑定 + 两档 ladder）+ 头状花卡位/
 * 仰角/蕾-开门 posHash 零派生〕，结构计数类跨槽恒等 ⇒ 8 槽 × 双卡 × 三档
 * 48 组合逐位恒等 397——Slots 分件锁），几何生成全部在 ./tree/coreopsis/
 * coreopsisGeometry（基部分枝丛 fan 5 × 6 = 30 真比例披针-匙形长柄叶卡
 * 柄叶二段开展叶丛〔叶丛层——叶限株高下 1/4-1/3〕+ 10 细葶〔Ø 1.8-3.1mm〕
 * rank 错位 + ladder 确定性发射高出叶丛〔葶顶即株顶 0.78-0.95×h——高出比
 * ~2×〕+ 茎生叶 20 低着位对生 + 葶顶朵级真比例头状复合花卡 10〔微外倾
 * 20-45° posHash + 舌轮相位折入卡框——舌轮/盘心/总苞环/蕾-开门归 3b SDF〕
 * + 四域卡组 v 域 + LOD 发射计划 + minY 精确贴地）；全部数值依据 docs/
 * research/coreopsis-reference.md Spec **@1.0**（2026-10-28 落盘——主代理
 * D38 终审 PASS 零修正；开工校验一致），逐字段注释见 ./tree/coreopsis/
 * coreopsisShapeProfile（Step 2 交付——**该文件只读**）。形态参数类型 =
 * 草本家族契约 ./tree/herb/herbShapeProfile（HerbShapeProfile 转正定稿
 * ——本资产 = 第八真实消费者：两扁平组 + scape 嵌套组全字段消费零增删）。
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表
 * ，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf
 * ('asset_herb_coreopsis', 0)——与 ProceduralSourceCache 传入值逐位
 * 一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实草本：**消费
 * 主窗 0.40-0.70m 涌现高 × 等径开展丛**（config 域全槽 ⊆ 工程收敛带）；
 * 8 槽实测涌现带〔双卡合读，High 档，Step 3a 探针 2026-10-28〕高 **0.169-
 * 0.636m**（default 0.435-0.636 葶顶即株顶整株 ∥ foliage 0.169-0.287 纯
 * 叶丛层——细葶多头高出株型的双分置带）/ 宽 **0.215-0.598m** / **w/h
 * 0.494-2.510**（default 0.494-0.940 开展丛主锚——窄丛槽 1/6 微低族带下
 * 界 0.53 属疏密轴设计端〔幼丛直立/密聚窄扇相〕+ foliage 1.108-2.510 纯
 * 叶丛宽>高相越族带上界——**recorded-band 例外记档**〔misc/hem/hosta 同型
 * 第四例〕）；**高出比几何真值**：min 葶顶 / max 叶尖 = 1.46-2.92 全槽 ⊂
 * S1 双问「花层 ~2× 高出」直证带〔均值 ~1.98 贴齐〕）；原点 = 底部中心
 * minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/coreopsis/
 * coreopsisMaterials——3b 并行交付 buildCoreopsisMaterials(level,
 * preset) 单入口三件套 { scape; canopy; canopyDepth }〔冻结签名——iris—
 * miscanthus buildXxxMaterials 同构；3a/3b 合并对账归主代理收口——冻结
 * 接口①② 头状花卡宽公式 coreopsisHeadCardWidthOf + 柄叶配比 coreopsis
 * PetioleRatioOf / v 域 COREOPSIS_CARD_V_DOMAINS 3b 侧 import 对账〕+
 * 色锚单源 COREOPSIS_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结
 * **7 键**：leaf/stem/budGreen/flowerGold/discBronze 五器官色〔花色双端键
 * ——头状双域卡的两域：舌轮金黄主锚 + 盘心深金青铜层〕+ crownBlossom/
 * crownFoliage 冠双行；3b/注册面/3c CROWN_PRESETS import 消费，本表
 * swatch 自该导出零手写十六进制〕）；按 uv v 域四域分流〔阈值 3.0/6.0/
 * 7.0 族先例同构；单源 coreopsisGeometry COREOPSIS_CARD_V_DOMAINS〕：
 *      0 葶管（葶 10——branchCount 0 无侧枝管；default 单卡消费〔scape
 *        ClosesAtAlt true 标准型：foliage 管组空 count 0 组仍在 D15〕）
 *        ——scape 件：细葶绿单色（stem 键）
 *      1 冠卡（fan 真比例披针-匙形长柄叶卡 30 + 茎生叶 20〔default〕+
 *        **朵级真比例头状复合花卡 10**〔default〕）——canopy 件：叶 SDF
 *        （**披针-匙形 aspect 6-10 族内叶形谱唯一空档填补** + 宽端下 1/3
 *        + 基部楔形 + 顶端钝圆-渐尖两可域 + 全缘 absence + **柄叶二段卡内
 *        两域**〔coreopsisPetioleRatioOf 同式分位——几何/3b SDF 单源〕+
 *        第九绿〔中绿主档端〕+ 背光透射中透档）+ 头状花卡 SDF（**第十七
 *        式候选「头状双域卡」**：舌轮 cos8θ 八瓣场 + 舌片楔形宽差〔外宽于
 *        内——vs hem 反向端〕+ 顶端齿裂缺刻 + 盘心点阵 48 深色层〔disc
 *        Bronze〕+ 总苞环 8 齿背衬 + **蕾-开 posHash 阈值门**〔budFraction
 *        0.25——gate < 阈值 ⇒ 蕾态绿苞球 budGreen / 余开态金黄舌轮
 *        flowerGold；aLeafRand 宿主同值双消费〕+ 背光透射舌片中透〔0.20-
 *        0.26 档〕∥ 盘心实心低透）+ 风动（草本三档——**细葶大花头摆动档**
 *        〔Ø2-3mm 细葶 × 4-6cm 单头高出层 ≤8-10mm 更柔端候选——misc 穗头
 *        近邻〕+ fan 叶摆幅中端 + 整丛缓摆；树高锚 heightDomain 涌现值
 *        同源〔静态锚 = profile 域中值 0.55 口径〕——3b）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（管 0 / 卡 1，D15
 *      免组膨胀）；卡影裁切深度材质走 InstanceSource 契约通道
 *      customDepthMaterial（T009.5 立契）：build 返回三件套的 canopyDepth
 *      件（档位匹配；不随卡分叉——两卡共享深度链，SDF alpha 与表面材质
 *      共享同一 GLSL 字符串——shadow-visual-sop §1.4；GLSL 同源字符串归
 *      3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡
 *      随机 fan 叶/茎生叶 ∈ [0,1) 同卡 6 顶点同值〔fan 叶第 5 rng draw 双
 *      职能——微尺度与柄配比同值派生〕；**头状花卡 = 蕾-开门 posHash ∈
 *      [0,1) 同值双消费**〔gate < budFraction 0.25 ⇒ 蕾态绿苞球端——3b
 *      色层路由；整头器官大卡位点阵语义零 s_c 锚〕；管组恒 0）、aBend
 *      （风动摆幅权重，卡内根→尖非降；**头状花卡 hw ≈ 1 归葶顶随动**——
 *      细葶大花头摆动档的卡侧锚；管组恒 0）；aSeed = 实例级个体相位
 *      （Runtime/D20.4 注入，几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类
 *      池键原生支持）；**default/foliage 两卡 geometry 不同**（default =
 *      葶系统全链保留〔葶管 320 + 茎生叶 20 + 头状花卡 10 → 金黄花层高出〕
 *      vs foliage = **葶系统全链路由关闭**〔**scapeClosesAtAlt = true 标准
 *      型**：花茎 = 花器承体可关——管面恒 0，vs hyl 例外行 false 的茎生体
 *      骨架差分〔金鸡菊 fan 基生叶丛即株型本体，花茎 = 生殖高出层；misc
 *      标准型回标后连续第二例〕；葶系统候选足额生成消费 rng 后不进 buffer
 *      ——rng 消费恒等不破；花器官层 alt=0 断言资产测试侧自锁〕——卡内容
 *      分源；**总面互异型**：对账不变量 default.卡面 60 = foliage.卡面
 *      （fan 叶卡 30）+ 葶系统卡面（茎生叶 20 + 花卡 10）——default 440 vs
 *      foliage 60 的结构性差分〔iris 502/70 ∥ hem 1470/126 ∥ oph 400/160
 *      ∥ hosta 462/32 ∥ zeph 218/50 ∥ hyl 616/296 ∥ misc 504/192 同型
 *      第八例〕），ProceduralSourceCache 读 presetSplitsGeometry 令共享键
 *      含卡段（跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费。
 *      散布路径 provideSource 不携 preset → 散布实例恒 default 卡（族先例
 *      同款记档——非阻塞：default = 盛花金黄花层正是金鸡菊花境/地被散布
 *      背景主用例〔散布链恒 default〕）。
 *      **Low 侧亦互异**：default = 管降档 160 + fan 壳 10 + 金黄花面壳
 *      10（金黄花面壳 = 真实头状花卡位姿全量零重派生——金黄花层远读承载
 *      观花资产判例）vs foliage = fan 壳 only 10——金黄花面壳的 Low 侧
 *      身份轴（观花资产 Low 双卡几何互异草本第八例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行
 *      均 import profile 侧 COREOPSIS_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 盛花·金黄花层
 *      高出（**#b8b425** = crownBlossom 金黄花层 × 中绿叶丛混相 (184,180,
 *      37)——flowerGold ×0.60 + leaf ×0.40 派生〔profile 单源算式〕：10 头
 *      × Ø4-6cm on 0.40-0.70m 丛的高出花层顶置受光〔高出比 ~2×——远读金黄
 *      盖度主导端 0.60 权重：S1/S3「盛花金黄满丛」读向的感知主导端〕；
 *      **金黄花冠色键 herb 首例登账**——黄花谱位 herb 首例，观花资产远读
 *      金黄身份主承载） / foliage = 纯叶·开展中绿丛（**#74bb4e** =
 *      crownFoliage 叶中绿锚远距提亮派生端 (116,187,78)——族内中高饱和中
 *      亮中绿端〔同绿对教训锁逐位核验〕；**落叶宿根——foliage 卡非全年
 *      有效**〔冬枯相 Constraints 记档——观花后残头少见 + deadheading 消费
 *      态背书；hem/hosta/hyl/misc 同判第五例〕；无 autumn/winter 键〔落叶
 *      + 花身份资产键控无先例 ⇒ presetSplitsGeometry 季相人口不触发〕）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达）：果（三判据否决第二十四例——瘦果 ~3mm 亚像素 + 观花资
 *      产花主语境 + 无观果权威句）、纺锤状根地下（地下不可见——丛簇扩展
 *      机制以 fanCount + fanBaseRadius 消费承载）、葶上分枝管（FRPS「上部
 *      有分枝」每枝一头变幅——不建管、头数由 scapeCount 承载）、舌状花单
 *      片建卡（舌轮 cos8θ 场单卡承载）、盘心单朵管状花（点阵统计承载）、
 *      总苞片/副萼苞单片建卡（总苞环带统计承载）、谢花褐变头（deadheading
 *      消费态背书——残头少见读向）、茎生叶柄（无柄直句——柄段归零）、
 *      1-2 对侧裂叶变幅（全缘为常型——absence 沿 oph/hosta 判例）、叶面被
 *      毛（微观面归 3b）、自播扩张行为（aggressive self-seeder——散布语
 *      义归族门/T003 线 Constraints 记档）、冬枯相（无 winter 键——
 *      Constraints 记档归族门变体线）、品种域（'Sunburst'/'Sunfire' 重瓣
 *      系 + grandiflora 杂交谱 + 'Moonbeam' verticillata 系——域外记档归
 *      族门变体线〔iris f. alba 判例链第九例，「金鸡菊」混称域防混入〕）、
 *      香味维度（全源无声——不消费）——详见 coreopsisShapeProfile 模块头。
 * LOD（T015.8 三档交付，家族方法复制 + 金鸡菊差分④）：build 透传
 *      params.level（缺省 'high'——旧无参路径逐位不变）到几何与三件套
 *      材质工厂；三档同 rng 流同骨架/fan/叶位/葶位/头状花卡候选决策（档间
 *      不变量，发射计划见 coreopsisGeometry 模块头；**Mid fan 掩码
 *      ordinal%6<5 保 25/30 + 花卡全量**〔观花资产花卡不掩码判例〕+ 茎生
 *      叶全量 + **管 320 不降**〔Mid 430 ⊂ [400, 600] 带内——降管无预算
 *      对价；掩码带内判定记档：全量 440 亦带内的温和掩码 = 族 Mid 几何降质
 *      惯例〕；**Low = 管降档隔站 2 = 160**〔**band 上界地板驱动的降档
 *      必选**：full 320 + 壳 40 = 360 越上界 300——misc 先例同型第二例；
 *      radial 4 原值已族圆度下限 ⇒ 隔站为唯一降档杠杆〕+ fan 壳 5×2×2
 *      = 10 + **金黄花面壳全量 10**——观花资产 Low 双卡几何互异草本第八例
 *      〔金黄花面壳差〕）；levels 声明三档（D27 首版最小化 [{id}]——调度
 *      阈值归 Runtime 常量不进 Profile）。
 * LOD 预算实测记档（预算制 D19.8——lod-spec §5.2 草本行消费，Step 3a
 *      探针 2026-10-28 实测，8 槽 × 3 档 × 双卡 48 组合逐组合同值〔结构
 *      计数类跨槽恒等〕）：**High default 440 ⊂ ≤ 2000 带内**（fan 30×2
 *      = 60 + 茎生叶 20×2 = 40 + 花卡 10×2 = 20 + 葶管 10×32 = 320——
 *      **Step 1 预估 360-440 带内上段逐位对齐**；管面主导构型 320——细葶
 *      多头〔10 管 × 32 面〕第三型 + 三域卡面 120）；**Mid default 430 ⊆
 *      [400, 600] 带内**（fan 掩码 25 + 茎生叶 20 + 花卡 10 全量 + 管 320
 *      不降——Step 2「掩码 24-28 → 424-432」带内兑现）；**Low default
 *      200 ⊆ [130, 300] 带内**（管降档 160 + fan 壳 10 + 金黄花面壳 10）；
 *      **foliage 60/50/20 越带 measured-only 第八例**（标准型管面恒 0 ⇒
 *      foliage 面 = fan 卡面 only）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildCoreopsisGeometry } from '../tree/coreopsis/coreopsisGeometry';
import { COREOPSIS_PRESET_COLOR_ANCHORS, COREOPSIS_SHAPE_PROFILES } from '../tree/coreopsis/coreopsisShapeProfile';
import type { CoreopsisCardPresetId } from '../tree/coreopsis/coreopsisShapeProfile';
// 3b 交付（park-shader-agent Step 3b——并行）：buildCoreopsisMaterials(level,
// preset) → { scape; canopy; canopyDepth } 单入口三件套（iris—miscanthus
// buildXxxMaterials 同构冻结签名）+ 色锚单源 COREOPSIS_PRESET_COLOR_
// ANCHORS 在 profile（Step 2 冻结 7 键——本文件 swatch 同源消费）+ 四域
// v 域常量 COREOPSIS_CARD_V_DOMAINS 与头状花卡宽公式 coreopsisHeadCard
// WidthOf / 柄叶配比 coreopsisPetioleRatioOf（**冻结接口 1/2：3a
// coreopsisGeometry 侧单源导出 → 3b import/re-export 消费 → 测试锁两侧
// 逐位相等**——合并对账位①②，单源方向 = 3a 几何侧）
import { buildCoreopsisMaterials } from '../tree/coreopsis/coreopsisMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花金黄花层混相身份卡 / foliage = ANCHORS.crownFoliage
 *  纯叶开展中绿丛〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出〕） */
const COREOPSIS_PRESET_SWATCH = {
  /** default 盛花·金黄花层高出（= 锚 crownBlossom #b8b425——金黄花层 ×
   *  中绿叶丛远距混相身份端；profile 单源派生算式；观花资产 default 即身份卡
   *  〔散布链恒 default〕；**金黄花冠色键 herb 首例登账**——3c 键级计数对账
   *  实数回填承载位） */
  default: COREOPSIS_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 纯叶·开展中绿丛（= 锚 crownFoliage #74bb4e——叶中绿锚远距提亮
   *  派生端；profile 单源；营养株/花后-早春相读向〔**落叶宿根——foliage 卡
   *  非全年有效**：冬枯相 Constraints 记档，hem/hosta/hyl/misc 同判第五例；
   *  scapeClosesAtAlt true 标准型——葶系统全链关闭管面恒 0〕；CROWN_PRESETS
   *  foliage 行同源） */
  foliage: COREOPSIS_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_herb_coreopsis',
  name: '金鸡菊',
  category: 'plant',
  tags: ['植物', '草本', '金鸡菊', '剑叶金鸡菊', '金鸡菊属', '菊科', 'Asteraceae', 'Compositae', '观花', '金黄花', '头状花序', '细葶多头', '花境', '地被', '耐粗放', 'herb', 'coreopsis', '品种谱域外记档'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T015.8 八槽形态向量——体量 × 叶:花层比例 × 丛簇密度三差异轴，细葶多头高出谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 440, // 实数 = slot-0 锚点 High 档 default 结构计数（fan 30×2 60 + 茎生叶 20×2 40 + 花卡 10×2 20 + 葶管 10×32 320——Step 3a 探针 2026-10-28 实测；多档起声明面取细模档；Step 1 预估 360-440 带内上段逐位对齐）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（iris—miscanthus 同构通道——canopy 链 High →
  // Mid → Canopy → Culled；**M3 机位档第六消费成员**〔0.55-0.65m ×~7 ≈
  // 4-4.5m 近 M3 端——iris/hosta/hyl/zeph 谱；M8 不开判定 3c〕）；canopy 源
  // 由 CanopySourceCache 经 broadleafCanopyProxy 工厂提供（**双层株型簇表**
  // = buildCoreopsisGeometry stats.clusters〔fan 场 5 行 level 0 叶丛层 +
  // 葶顶金黄花冠 10 行 level 1 高出冠层——BroadleafClusterStatsRecord 同构，
  // 跨档/跨卡恒等〕；物种表/CROWN_PRESETS 增行归 3c 注册面——本文件不触
  // 共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'herb' }, // herb family 第八消费者（地被/草本族第八成员——轻轨常轨第六例；注册面计数对账归 3c）
  // 色卡（T015.8 两卡——Step 1 裁定 6：default 身份卡〔盛花·金黄花层高出
  // ——观花资产散布恒 default 即盛花：蕾 0.25 绿苞球 / 0.75 金黄舌轮 posHash
  // 人口〕+ foliage 纯叶开展中绿丛〔T024 'foliage' id 域消费者语义位；**落叶
  // 宿根——foliage 卡非全年有效**：冬枯相 Constraints 记档，vs 鸢尾/麦冬
  // 常绿〕；无 autumn/winter〔落叶 + 花身份资产键控无先例 ⇒ 季相新增人口
  // 不触发〕、无变体卡〔'Sunburst'/'Sunfire' 重瓣系 + grandiflora 杂交谱 +
  // 'Moonbeam' verticillata 系——品种域域外记档归族门变体线，iris f. alba
  // 判例链第九例，「金鸡菊」混称域防混入〕；swatch 两处同源：default =
  // ANCHORS.crownBlossom / foliage = ANCHORS.crownFoliage——零手写十六进制）
  presets: [
    { id: 'default', label: '盛花·金黄花层高出丛', swatch: hexOf(COREOPSIS_PRESET_SWATCH.default) },
    { id: 'foliage', label: '纯叶·开展中绿丛', swatch: hexOf(COREOPSIS_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——**葶系统全链路由关闭型·
  // scapeClosesAtAlt true 标准型第八例**〔misc 标准型回标后连续第二例〕，仅此
  // 一处）：default/foliage 两卡 geometry 不同（default 葶系统全链保留 vs
  // foliage 葶系统全链关闭——卡内容分源；**总面互异型**：default 440 vs
  // foliage 60 的结构性差分；**Low 侧亦互异**：default 管降档 160 + fan 壳
  // 10 + 金黄花面壳 10 vs foliage fan 壳 only——金黄花面壳的 Low 侧身份轴）
  // ——ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；Renderer
  // resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
  // preset → 散布实例恒 default 卡（族先例同款记档——非阻塞）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-28：h 0.169-0.636
    // / w 0.215-0.598**——双卡合读的双分置带：default 0.435-0.636 葶顶即株顶
    // 整株 ∥ foliage 0.169-0.287 纯叶丛层〔细葶多头高出株型双分置——叶丛层/
    // 整株 ≈ 0.31-0.54×h〕；外沿取整对账：min 向下 / max 向上——0.1689→0.16
    // / 0.6362→0.64 / 0.2148→0.21 / 0.5977→0.60。物种锚 slot-0 default
    // **0.532m 高**涌现（全典型带 [0.40, 0.70] 域内种子涌现的锚点株——花境
    // 中龄盛花中丛；w/h 0.778 开展丛主锚 ⊂ 记档带）；物理冠幅 = fan 基盘
    // 散布 fanBaseRadius + fan 开展外伸 + 微拱外向分量共构）
    heightRange: { min: 0.16, max: 0.64 },
    widthRange: { min: 0.21, max: 0.6 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T015.8 八槽形态向量——iris—miscanthus
 * profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8)
 * 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0
 * 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return COREOPSIS_SHAPE_PROFILES[Math.min(slot, COREOPSIS_SHAPE_PROFILES.length - 1)]!;
  }
  return COREOPSIS_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（Step 1 裁定 6——观花资产卡序：default = 盛花
  // 金黄花层身份卡〔散布链恒 default 即盛花〕）：几何路由 default/foliage
  // 两卡源（foliage = 葶系统全链路由关闭〔结构级·标准型〕；
  // CoreopsisCardPresetId 双值卡位——未知卡 id 回退 default）
  const preset: CoreopsisCardPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildCoreopsisGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [葶管, 冠卡]——mergeGeometries 层序）：scape 随葶系统关
  // （**标准型：foliage 管组空——管随葶系统关**，vs hyl 茎管保留例外行）/
  // canopy 随两卡色域路由（default = 四域全配方〔fan 披针-匙形长柄叶 SDF +
  // 头状花卡三域〕/ foliage = fan 叶域 only 键控兜底）/ canopyDepth 不随卡
  // 分叉（两卡共享深度链——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账归 3c）
  const { scape, canopy, canopyDepth } = buildCoreopsisMaterials(level, preset);
  return {
    geometry,
    material: [scape, canopy],
    customDepthMaterial: canopyDepth,
  };
}
