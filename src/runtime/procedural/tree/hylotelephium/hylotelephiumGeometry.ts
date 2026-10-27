/**
 * runtime/procedural/tree/hylotelephium/hylotelephiumGeometry —— 八宝
 * （园艺语境混称「八宝景天」*Hylotelephium erythrostictum* (Miq.) H. Ohba，
 * 景天科 Crassulaceae **项目内新科**〔四源一致〕；八宝属首例——FRPS 印刷卷广义
 * 景天属 / FOC Ohba 独立属分置四源闭合）CPU 几何生成器（T015.6 Step 3a，
 * **地被/草本族第六成员——轻轨常轨第四例（D46：herb Baseline 015.1h +
 * herbFamilyHarness 就位消费）+ HerbShapeProfile 转正定稿后纯消费第四例**
 * （23 字段纯消费零结构改动——六谱位承重：**茎生体构型族内首例**〔fan 基生
 * 扇丛缺位 fanCount 0 + 葶广义化承体——体量主体 = 茎 + 茎生叶的反转〕+
 * 肉质长圆叶谱位第二点〔aspect 1.3-3.5 长圆肉质端——hosta 宽卵 1.2-2.0
 * 近邻互证〕+ **对生-轮生叶序族内第六型**（十字 ±90° 交替零 rng 确定性方位）
 * + 冷粉花色轴第六位〔粉端族内首例〕+ **平顶聚伞密簇着生谱第六型**〔zeph
 * 单花端对极——1 序/茎顶生 × 40 花点统计卡·花点版首例〕+ 秋花窗第三点
 * 〔8-10〕+ 体量中端〔30-70cm〕）+ 花型第十五式「平顶聚伞密簇序统计卡」
 * （朵级真比例不适用——花径 1cm ≪ 链下界 3.5cm → 序级统计卡·花点版首例
 * 〔oph 果统计卡 + cercis 束卡 + viburnum 圆锥序统计档谱系〕）+ 卡序
 * default 盛花 ∥ foliage 纯茎叶（**花序层关闭型双卡·scapeClosesAtAlt 例外
 * 行族首例**——茎管保留：管即骨架非花器）**）。方法 = iris/hemerocallis/
 * ophiopogon/hosta/zephyranthes 方法直接复制（同族第六例零复制豁免面仅本
 * 模块头「八宝差分」节所列），工具面经 shared/ 层消费（D49 #4 禁逐物种复制）：
 * - cardEmit.emitCardSpatial（卡发射——**全卡种 u = 卡内横向 0–1 空间坐标**
 *   〔uPhase=false——花点统计卡零 s_c 锚：统计卡位点阵语义 014.10R，oph 果
 *   卡同构；茎生叶大卡 = 叶卡位点阵语义〕）+ emitShellCardCentered（Low
 *   茎叶柱壳卡）；
 * - barkEmit.emitBarkDomainTube（茎管——皮域 v ∈ [6.0, 6.97] 逐管归一弧长
 *   原样消费，卡组管域锚灌木皮域同址〔D49 #4 禁改写〕）；
 * - treeGeometryMath（UP/jitter/randUnit/posHash——thinStations 零消费：
 *   管三档全站点发射〔差分④——band 地板判定制，zeph 同判第三例〕）。
 *
 * ── 八宝差分（vs iris/hem/oph/hosta/zeph——其余全同构复制）──────────────
 *  ① **fan 构件缺位 + 茎生体骨架**（裁定 1——族内参考系首次茎生体）：fanCount
 *     0 ⇒ fan 循环零迭代零 rng（D15 空组 + fan 发射零 rng 派生纪律沿族——fan
 *     组空，葶/茎分配无 fan 序选取需求，茎直接自基盘发射不消费选取 rng）；
 *     **4 茎自基盘散布圆域发射**（fanBaseRadius 消费语义沿承 = 茎基散布半径比
 *     ——短根茎前年侧芽成茎机制 FOC 属级直证）：**茎位零 rng 确定性规则**——
 *     方位 = 全株基相 phase0 + rank 均布 + clumpAsymmetry × posHash 散布
 *     抖动（jitter 量经 posHash 确定性派生——零 rng 消费，rng 恒等 334 的结构
 *     性保证之一）/ 基点半径 = fanBaseRadius × h × rank 梯度〔0.38/0.62/
 *     0.82/0.96 seed 依赖旋转错位——短根茎多代侧芽逐代外移谱 + 散布保底
 *     （探针回调物理轴：纯 posHash 散布涌现 w/h 低沿 0.49 越族带下界 0.53，
 *     梯度保底后全槽回带——Step 3a 探针 2026-10-26 记档）〕；茎高 0.92-
 *     1.00×h 域 rng（**茎顶即整株包络顶**——hem 高出型的无 fan 对照极端端）；
 *     茎径 cm 级粗管（scapeRadiusRatio 0.010 ⇒ Ø 6-14mm——vs 先例 mm 级葶管
 *     的量级差分）radial 5 × segs 5（hosta 同拓扑——管面 4×50 = 200）；
 *     branchCount 0 三源直证（茎直立不分枝——聚伞次级梗归序内部花点层不建管）。
 *  ② **茎生叶 = 对生十字确定性方位**（裁定 2 叶序第六型）：caulineLeafT 成对
 *     等值 12 元（6 节对：0.12/0.21/0.31/0.43/0.57/0.72——中下部集中 + 上部
 *     裸段 ≈28% 天然涌现）；每对两叶 ±180° 对生、节间基方位 ±90° 交替十字
 *     （pair k 基方位 = 茎方位 + k×90°——零 rng 确定性方位规则；每叶 6 rng 抖
 *     动：宽域/长宽比域/方位偏移/俯仰/扭转/微尺度〔第 6 draw 双职能——原始
 *     值即 aLeafRand 宿主、微尺度同值派生，hosta 柄叶配比同构零额外消费〕）；
 *     叶卡朝向 = 水平放射 + 俯仰 8-40° 上伸（叶长 = 宽 × aspect 1.3-3.5
 *     肉质长圆域——无柄全长直配；俯仰带下移 = 探针回调物理轴的水平主向端）；
 *     **3 叶轮生偶现「少有」端不入主档**——确定性 hash 人口候选记档不实现
 *     〔同 t 对改三方方位、不改计数账目；按 Step 2 参数面为准〕。
 *  ③ **茎顶平顶浅穹序面 + 花点位阵 posHash 零 rng**（裁定 4/5——着生谱第六型
 *     + 花型第十五式）：1 序/茎顶生单位（cymesPerScape 1——terminal 检索表
 *     组直证，序位 = 茎顶 t 1.0 确定性直挂零 rng）；序径域 = cymeDiameterMin
 *     + posHash×span（0.07-0.11 近缘参照带绝对米制——序径 ≈ 茎高 1/5-1/3 的
 *     大序级显著件，不随株高缩放）；**40 花点/序**自平顶浅穹面按 **sunflower
 *     位序确定性散布**（r = R×√((k+0.5)/n)、θ = k×黄金角 + 序位相——均匀
 *     带密度 + 逐点位确定性零 rng〔oph 果位 + zeph 花位先例同构的位阵版〕）；
 *     穹面 y = domeLiftRatio × R × (1 − (r/R)²)（浅穹微凸 0.15）+ posHash
 *     高度微散布；花点微卡 = 花径 1cm 真比例统计档（cos5θ 五瓣星形归 3b SDF
 *     ——@M3 ≈5px 弱可辨序级主读向，朵级承诺零）；花点面轴 = UP + 径向外倾
 *     ×(r/R)×0.45（平顶序面花朝上-外读向）；**蕾-开人口 posHash 门**：
 *     gate = posHash(点位, BUD_GATE_SALT) < budFraction 0.30 → 蕾相色层
 *     （aLeafRand 宿主同值双消费——3b 色层路由非几何二态，hosta bloom
 *     OpenCount 二态门的统计卡版）；花梗 mm 级亚像素不建模（裁定 4）。
 *  ④ **LOD 三档派生同流（档位只改发射——同 rng 流/轮廓体量连续）**：
 *     High = 全结构（缺省档 616——**族内结构性上限谱新高**：218〔zeph〕<
 *     462〔hosta〕< 616〔hylotelephium〕，茎生体体量主体层 + 密簇序双大账目）；
 *     Mid = **茎生叶奇偶位掩码 24/48 + 花点 160 全量**（观花资产判例——iris/
 *     hem/hosta/zeph「花卡不掩码」第四例同构：冷粉平顶序冠 = 观花身份 Mid
 *     延续）+ 管拓扑不降 ⇒ **Mid default 568 ⊂ [400, 600] 带内**（掩码带内
 *     收口——Step 1 裁定 7「Mid 掩码后 400-550 带内或贴线」的带内档）；Low =
 *     **管 full 站点 200**（band 地板判定制：降档 radial 4×隔站 2 = 96 ⇒
 *     Low default = 96 + 16 + 64 = 176 ⊂ 带内但茎管 = 茎生体骨架〔粗茎 cm 级
 *     近景可见 + 4 竖线剪影 = 远读身份轴〕，省面 104 tri 损骨架连续不成立
 *     ——zeph full 站点同判第三例）+ **per 茎交叉双竖叶柱壳卡**（4 茎 × 2 =
 *     8 卡——茎生叶柱竖剪影的族 Low 语言茎位版）+ **花点壳化 k%5<1**（每序
 *     保留 8/40 点 = 32 卡——序级色块远读承载观花判例的**花点壳化档**：真实
 *     花点位姿子集〔非平顶序面壳卡——单壳卡水平面侧视归零的差分否决〕，壳点
 *     逐位 = High 花点位姿零重派生）——**Low default 280 ⊂ [130, 300] 带内**。
 *
 * ── 双卡分源 rng 消费恒等（hylotelephiumShapeProfile 模块头设计①②③④的
 *    几何实现，模块级承诺——**花序层关闭型·scapeClosesAtAlt 例外行族首例**
 *    〔管即骨架型：茎管 = 茎生体株型本体非花器可关——vs iris/hem/oph/hosta/
 *    zeph「葶系统全链关闭」的管面恒 0〕）──
 *   ① 丛簇骨架（茎位/茎管环位/茎生叶位/花点候选）生成**全程不读 preset**
 *      ——两卡源逐位同流（同 seed 同骨架；foliage 管组**恒在**〔花序层关闭
 *      ≠ 茎管关闭〕——骨架 rng 流恒等以闭包计数锁）；
 *   ② **茎位零 rng 确定性规则**（rank 均布 + phase0 耦合 posHash 散布——
 *      差分①）+ **花点位零 rng**（sunflower 位序 + posHash 高度微散布 +
 *      蕾-开 posHash 门——全不进 rng 流）；
 *   ③ preset 差异全部落在「消费后映射」：default = 茎系统 + 花序层全链保留
 *      （茎管 + 茎生叶卡 + 花点卡 → 冷粉点阵）；foliage = **花序层关闭 +
 *      茎管保留 + 茎生叶保留**（**scapeClosesAtAlt: false 例外行**——基线
 *      dualCard 成员行 false + notes 记档，harness 例外语义；花点卡候选
 *      足额生成〔零 rng 本位〕后不进 buffer——rng 消费恒等不破；**花器官层
 *      alt=0 断言资产测试侧自锁**〔花点卡 foliage 恒 0 + 管面两卡恒 200 对账〕）；
 *   ④ 对账不变量：**default.卡面 208 = foliage.卡面 48（茎生叶）+ 花序层卡面
 *      160（花点 4 × 40）**——结构性差分账目（双卡几何互异）；**管面两卡恒
 *      200**（茎管保留差异——对账含管面恒等项）；**蕾-开二态无人口门参数**
 *      （posHash 门不消费 rng 流——色层路由非几何二态）；preset 维零 profile
 *      字段（HerbShapeProfile schema 封闭）= 双卡 rng 恒等的结构性保证。
 *
 * ── uv 契约（冻结接口 2——**三域卡组**〔fan 缺位 ⇒ 族四域的首域空置〕：阈值
 *    3.0/6.0/7.0 族先例同构；管域锚在 [6.0, 6.97] 灌木皮域同址〔D49 #4 禁
 *    复制禁改写〕，三域单调可分：v < 3 ⇔ 空〔fan 叶域缺位——零几何〕/
 *    3 ≤ v < 6 ⇔ 茎生叶卡 / 6 ≤ v < 7 ⇔ 茎管 / v ≥ 7 ⇔ 花点卡〔观花资产
 *    后置器官域沿族〕；3b 材质按组域门控（canopy 分支/深度三路/风动路由/
 *    透射/fat 域门五处消费面），深度材质可纯 v 域路由〕──
 *   - 茎生叶域 v ∈ [3.0, 5.95]（卡根〔叶基抱茎位〕3.0 → 卡尖 5.95）：u =
 *     卡内横向 0–1 空间坐标（族级跨族契约——叶卡位点阵语义）；卡内长圆-
 *     卵状长圆轮廓 / 基部渐狭 / 先端急尖-钝 / 肉质厚挺感 / 缘疏锯齿归 3b
 *     SDF 内部；
 *   - 茎管域 v ∈ [6.0, 6.97]（emitBarkDomainTube 原生）：茎粗壮肉质绿归
 *     3b 域色（stem 锚——foliage 卡同消费的族首例恒在葶管色键）；
 *   - 花点域 v ∈ [7.0, 9.95]：u = 卡内横向 0–1 空间坐标（**统计卡位点阵
 *     语义——花点统计卡不受单朵锚定修**〔014.10R：s_c 卡心锚为朵级真比例
 *     卡专用，统计卡位点阵 = oph 果卡同构零 s_c 锚〕）；cos5θ 五瓣星形 +
 *     蕾色层 + 紫药点层归 3b；
 *   - aLeafRand = 逐卡变奏宿主（茎生叶 ∈ [0,1) rng；**花点卡 = 蕾-开门
 *     posHash ∈ [0,1) 同值双消费**〔gate < budFraction ⇒ 蕾相色层——3b
 *     消费面〕；管组恒 0）；aBend 卡内根→尖非降；aSeed = 实例级（Runtime
 *     注入）。
 *
 * ── 拓扑预算（hylotelephiumShapeProfile 模块头算术摘要——本模块 + Structure/
 *    Lod 分件快照锁；结构性上限 = 实测值：全结构位无存活过滤）──
 *   fan 叶卡 = fanCount 0 × fanLeafCount 0 = **0**（fan 组空——族内首个零
 *   fan 账目，D15 空组同构）；
 *   茎系统 = scapeCount 4 茎 × [茎管 1 + 茎生叶卡 caulineLeafCount 12 +
 *   花点 flowerPointsPerCyme 40 × cymesPerScape 1]（branchCount 0——不分枝
 *   三源直证的零侧枝管）= 茎管 4 + 茎生叶卡 48 + 花点卡 160；
 *   全丛簇账目 = **卡面 208（茎生叶 48 + 花点 160）+ 管 4**；
 *   茎管面公式 = scapeCount 4 × radial 5 × segs 5 × 2 = **200**（Step 1
 *   茎面构型预估「4×50=200」逐位对齐——hosta 同拓扑 5×5；**两卡恒 200**
 *   ——花序层关闭型双卡的管面恒等例外项）；
 *   **High default = 208 × 2 + 200 = 416 + 200 = 616 tri**（⊂ 草本带 High
 *   ≤ 2000——族内结构性上限谱 218〔zeph〕< 462〔hosta〕< **616**新高）；
 *   **Mid default = (24 + 160) × 2 + 200 = 568 ⊂ [400, 600] 带内**（茎生叶
 *   奇偶位掩码 24 + 花点 160 全量 + 管不降——Step 1 裁定 7 掩码带内档）；
 *   **Low default = 200 + 16 + 64 = 280 ⊂ [130, 300]**（管 full 站点 200 +
 *   茎叶柱壳 4×2×2 + 花点壳化 32×2）；
 *   foliage = **296 / 248 / 216**（管 200 恒 + 茎生叶 only：48×2 = 96 /
 *   掩码 24×2 = 48 / 叶柱壳 16——High/Mid 结构性越下界 measured-only 记档
 *   〔管面保留型 foliage 越下界族内首例：foliage 面 = 296 族内 foliage 新
 *   高仍越 Mid 下界〕；**Low foliage 216 ⊆ [130, 300] 带内**——族内 foliage
 *   Low 首次落带〔bandPolicy.foliage.low = band 首例〕）。
 *
 * 确定性纪律（家族纪律沿用）：全部 rng 消费为无条件固定次数——**2 全株 +
 *   fan 项 0 + 茎 4×[1 茎高域 + 2×segs 5 游走 + branch 0×(3+2×segs+6) +
 *   茎生叶 12×6] = 2 + 4×83 = 每丛簇 334 次**（slot-0 48 组合真流闭包实测
 *   锁——任何条件跳过消费都违约；fan 组空零迭代 + 不分枝零侧枝 = 两循环零
 *   迭代零 rng）；茎基位/对生十字方位/序径/花点位/蕾-开门/壳卡身份全零 rng
 *   （posHash 确定性派生）；档间/preset 间省略发射不省略消费。原点 = 底部
 *   中心（minY 精确 = 0）；每次调用 new 全部 geometry；变体 jitter 不进
 *   build（Runtime 烘焙域）。
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用）；不修改
 *      hylotelephiumShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律）；
 *      果不建模（裁定 8 三判据否决第二十二例——蓇葖 5 毫米级亚像素 + 观花
 *      资产冷粉主语境 + 无观果权威句）、胡萝卜状块根与短根茎（地下不可见
 *      双判定——丛簇扩展机制以 scapeCount + fanBaseRadius 茎基散布承载）、
 *      花序梗/花梗（mm 级亚像素）、雄蕊细丝/花柱/蜜腺鳞片/萼片（内藏亚毫米
 *      ——紫药点层归 3b 色层 antherPurple 键）、芳香（无声弱证）、叶面白粉
 *      霜 bloom（弱档入 leaf 锚 3b 统计谱）、缘疏锯齿（远中距亚像素——3b
 *      近景弱档或 absence）、冬季枯相（落叶宿根——Constraints 记档无键）、
 *      3 叶轮生偶现（「少有」端不入主档——hash 人口候选记档不实现）、
 *      'Autumn Joy' 等品种谱与近缘种（域外归族门变体线）——均见 profile
 *      模块头。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { HYLOTELEPHIUM_INFLORESCENCE_PARAMS, HYLOTELEPHIUM_SLOT0_PROFILE } from './hylotelephiumShapeProfile';
import type { HylotelephiumCardPresetId } from './hylotelephiumShapeProfile';
import type { HerbShapeProfile } from '../herb/herbShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, posHash } from '../shared/treeGeometryMath';
import { emitBarkDomainTube } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 1：花点卡宽米制导出（3b 材质横向归一分母单源——DAG：单源在
//    本文件、3b import 消费禁双写禁硬编码；值 = 花径主锚 0.010〔「花密生，
//    直径约1厘米」FRPS ＝ "Flowers ca. 1 cm in diam." FOC 双源一致——朵级
//    真比例统计档 1:1 直绘口径〕+ 0.002m billboard 余量〔iris 0.10+0.02 /
//    hem 0.105+0.02 / hosta 0.115+0.02 / oph 果 0.0075+0.0015 / zeph
//    0.045+0.009 同构算术的 20% 档——cos5θ 星形瓣尖 + fat 补偿余量〕）──

/** 花点卡宽（米，单值）：统计卡真比例近 1:1 直绘 + billboard 余量——方卡
 *  0.012 × 0.012（花径 1cm ⊂ ±0.6cm 卡半幅；HYLOTELEPHIUM_INFLORESCENCE_
 *  PARAMS.flowerPointSize 主锚 0.010 + 0.002；3b 横向重建的归一分母 import
 *  消费——族 FLOWER/FRUIT_CARD_W_MID 同型 DAG） */
const HYLOTELEPHIUM_FLOWER_POINT_CARD_W = 0.012;

/** 花点卡宽米制冻结导出（Step 3a/3b 冻结接口 1——派遣简报冻结名；3b import
 *  对账 + re-export 消费，测试锁两侧） */
export const HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID = HYLOTELEPHIUM_FLOWER_POINT_CARD_W;

// ── 冻结接口 2：三域卡组 v 域分配常量导出（3b 材质按组域门控的单源——域
//    阈值 3.0 / 6.0 / 7.0 族先例同构〔fan 叶域 [0, 3) 空置——fanCount 0 的
//    域结构侧〕；管域 [6.0, 6.97] = shared barkEmit 皮域原生同址〔D49 #4
//    禁改写〕；后置器官域 = 花点卡域〔观花资产沿族〕）──

/** 三域卡组 v 域分配（茎生叶卡 ∥ 茎管 ∥ 花点卡） */
export interface HylotelephiumCardVDomains {
  /** 茎生叶域 [vBase, vTip]（u = 横向 0–1 空间坐标——叶卡位点阵语义；卡内
   *  长圆-卵状长圆肉质轮廓 / 基部渐狭 / 先端急尖-钝归 3b SDF） */
  caulineLeaf: { vBase: number; vTip: number };
  /** 茎管域（emitBarkDomainTube 原生 [6.0, 6.97]——逐管归一弧长；两卡恒在
   *  〔scapeClosesAtAlt 例外行——管即骨架〕） */
  tube: { vBase: number; vTip: number };
  /** 花点域（u = 横向 0–1 空间坐标——**统计卡位点阵语义零 s_c 锚**〔oph 果
   *  卡同构 014.10R〕；cos5θ 五瓣星形 + 蕾色层 + 紫药点层归 3b 色层） */
  flower: { vBase: number; vTip: number };
}

/** 三域卡组 v 域常量（冻结导出——3b 材质域门控单源；全网格 v 单调可分：
 *  v < 3 ⇔ 空〔fan 缺位〕/ 3≤v<6 ⇔ 茎生叶 / 6≤v<7 ⇔ 茎管 / v≥7 ⇔ 花点） */
export const HYLOTELEPHIUM_CARD_V_DOMAINS: HylotelephiumCardVDomains = {
  caulineLeaf: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  flower: { vBase: 7.0, vTip: 9.95 },
};

// ── 茎发射常量（工程设定——八宝差分①「茎生体骨架」的实现侧；fanBaseRadius
//    消费语义沿承 = 茎基散布半径比；茎位零 rng：方位/半径经 phase0 耦合
//    posHash 确定性散布——结构常数槽间恒等）──

/** 茎方位 posHash 散布盐（rank 均布基相 + clumpAsymmetry 幅度缩放的确定性
 *  抖动——零 rng） */
const STEM_AZ_SALT = 5.1;
/** 茎基半径 rank 梯度 posHash 旋转盐（发射域 ladder 的 seed 依赖错位——零
 *  rng；见 STEM_RADIUS_LADDER） */
const STEM_R_SALT = 7.3;
/** 茎基散布半径 rank 梯度（×fanBaseRadius×h——**探针回调物理轴记档**：纯
 *  posHash 散布的 4 茎最大半径期望 ~0.75×上限 ⇒ 涌现 w/h 低沿 0.49 越族带
 *  下界 0.53〔Step 3a 探针 2026-10-26〕；rank 梯度 = 短根茎多代侧芽的逐代
 *  外移谱〔每丛恒有外代茎〕+ seed 依赖旋转错位保逐株变化——涌现 w/h 全槽
 *  回带且「基盘散布圆域」语义不变；零 rng） */
const STEM_RADIUS_LADDER = [0.38, 0.62, 0.82, 0.96] as const;
/** 丛形方位抖动消费系数（clumpAsymmetry × 0.88——沿族先例量级） */
const STEM_AZ_GAIN = 0.88;
/** 茎轴自铅垂外倾角（度——粗壮直立茎近铅垂微外倾的确定性常量〔零 rng——
 *  游走提供有机变化〕；「茎直立」三源直证的直立单轴工程档） */
const STEM_LEAN_DEG = 3;
/** 茎轴游走幅度（randUnit × 此值——粗壮肉质茎低柔度微幅游走〔vs 族 0.05
 *  细葶管的收敛半档〕；每段 2 次 rng） */
const STEM_WANDER = 0.03;
/** 茎管顶径锥度（基径 → 顶径比例——粗茎缓收分〔vs 族 0.72 的粗茎差分〕） */
const STEM_TUBE_TAPER = 0.8;

// ── 茎生叶姿态常量（工程设定——八宝差分②「对生十字 + 水平放射」；对生十字
//    基方位 = 零 rng 确定性规则，每叶 6 rng 全为抖动位）──

/** 叶方位偏移抖动（±rad——对生十字基方位的自然不齐位；每叶恰 1 次 rng） */
const CAULINE_AZ_JITTER = 0.12;
/** 叶俯仰域下限（度，自水平面上伸——水平放射主向 + 上伸散布的下限；**探针
 *  回调物理轴记档**：初档 18-52° 的水平分量均值 0.82 ⇒ 涌现 w/h 低沿越族带
 *  下界，下移至 8-40°〔水平分量均值 0.91——肉质密叶外展-上伸带的水平主向
 *  端，P1 平展外伸叶相读向〕） */
const CAULINE_TILT_MIN_DEG = 8;
/** 叶俯仰域跨度（度——8-40° 上伸带） */
const CAULINE_TILT_SPAN_DEG = 32;
/** 叶宽轴滚转带（±rad——肉质厚叶面方位散布收敛带；每叶恰 1 次 rng） */
const CAULINE_ROLL_BAND = 0.3;
/** 叶微尺度抖动（±比例——逐叶尺度微变奏〔宽长同乘保 aspect 身份〕；每叶
 *  恰 1 次 rng） */
const CAULINE_MICRO_SCALE_SPAN = 0.12;

// ── 序面/花点位常量（零 rng——八宝差分③；序径域/花点位/蕾-开门全 posHash
//    确定性派生不进 rng 流）──

/** 序径域 posHash 盐（cymeDiameterMin + posHash×span——0.07-0.11 近缘参照
 *  带绝对米制逐序确定性抽样） */
const CYME_RADIUS_SALT = 13.7;
/** 蕾-开人口门盐（gate = posHash(点位, 本盐) < budFraction ⇒ 蕾相色层——
 *  aLeafRand 同值双消费；零 rng 不进流） */
const BUD_GATE_SALT = 9.2;
/** 花点高度微散布幅度（±米——浅穹面上的逐点微高差；posHash 确定性） */
const FLOWER_Y_JITTER = 0.003;
/** sunflower 位序黄金角步进（rad——均匀带密度的确定性位阵；零 rng） */
const SUNFLOWER_GOLDEN_ANGLE = 2.39996;
/** 花点面轴径向外倾增益（× r/R——平顶序面花朝上-外读向：缘点外倾 ≤
 *  atan(0.45) ≈ 24°；零 rng） */
const FLOWER_TILT_GAIN = 0.45;
/** 花点卡心自茎顶的轴向外抬（米——卡心 ≈ 穹面点位：贴顶微抬；零 rng） */
const FLOWER_CENTER_LIFT = 0.003;

// ── Low 壳卡常量（八宝差分④——茎叶柱壳 + 花点壳化）──

/** Low 茎叶柱壳卡高系数（×柱高——壳跨 ⊃ 茎生叶柱带〔档间 Y 轮廓连续〕；
 *  emitShellCardCentered 竖向居中锚定） */
const LOW_SHELL_HALF_GAIN = 1.05;
/** Low 茎叶柱壳平面位宽幅系数（×茎叶柱水平外沿 hx——切向位 = 柱剪影真宽度） */
const LOW_SHELL_PLANE_GAIN = 1.4;
/** Low 茎叶柱壳正交位宽幅系数（×hx——径向位体量壳宽侧吞并叶外伸代表域） */
const LOW_SHELL_CROSS_GAIN = 1.25;
/** Low 茎叶柱壳正交位宽幅下限（×壳半高——体量壳地板防细棍退化） */
const LOW_SHELL_CROSS_FLOOR = 0.2;
/** Low 花点壳化保留步长（k % 5 < 1 ⇒ 每序 8/40 点 = 32 卡——真实花点位姿
 *  子集零重派生；sunflower 序 mod 5 = 方位逐点 327.5° 错开的全径均匀带） */
const LOW_FLOWER_KEEP_STEP = 5;

// ── LOD 发射计划（档位只改「发射」——候选生成/rng 消费对全档照常；
//   八宝差分④：Mid 茎生叶奇偶位掩码 + 花点 160 全量 + 管不降；Low 管
//   full 站点 + 茎叶柱壳 + 花点壳化）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/茎位/叶位/花点候选决策；
 *  管面三档恒 200（band 地板判定制——茎管 = 骨架型省面不成立） */
interface HylotelephiumLodPlan {
  /** 茎生叶奇偶位掩码（Mid：c % 2 < 1 → 24/48〔每对保一侧、节间十字两侧
   *  交替代表〕+ 花点 160 全量〔观花资产判例——花卡不掩码〕；High/Low
   *  false〔Low 走壳卡模式不烘焙簇内叶卡〕） */
  cardMask: boolean;
  /** Low 壳卡模式：per 茎交叉双竖茎叶柱壳 + 花点壳化 k%5<1；簇内茎生叶卡
   *  不烘焙（候选照常生成） */
  shellCards: boolean;
}

function lodPlanFor(level: ProceduralLevel): HylotelephiumLodPlan {
  if (level === 'high') {
    return { cardMask: false, shellCards: false };
  }
  if (level === 'mid') {
    return { cardMask: true, shellCards: false };
  }
  return { cardMask: false, shellCards: true };
}

// ── 中间记录（两段式烘焙：先收集位姿 + rng 值，Y 域权重后烘焙）──

/** 卡位姿记录（茎生叶/花点共用——烘焙阶段按 kind 路由 v 域；fan 叶卡位
 *  不存在〔fanCount 0——零值谱位的消费侧实现〕） */
interface HylotelephiumCardPlacement {
  kind: 'cauline' | 'flowerPoint';
  /** 根边中点（茎生叶 = 卡根〔抱茎位〕；**花点 = 卡心**〔居中卡〕） */
  root: THREE.Vector3;
  /** 卡长轴单位向（根 → 尖；花点卡 = 面内长轴 l） */
  dir: THREE.Vector3;
  /** 卡宽轴单位向（已滚转；花点卡 = 水平基宽轴 w） */
  side: THREE.Vector3;
  /** 卡面法线 */
  normal: THREE.Vector3;
  /** 卡宽（米——花点卡 = HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID） */
  width: number;
  /** 卡长（米） */
  length: number;
  /** 逐卡变奏（茎生叶 ∈ [0,1) rng；花点卡 = 蕾-开门 posHash ∈ [0,1) 同值
   *  双消费〔gate < budFraction ⇒ 蕾相色层——3b 消费面〕） */
  rand: number;
  /** 尖端位移向（本资产零向量——肉质厚叶近挺直无拱垂段；拱/弯归 3b SDF） */
  arch: THREE.Vector3;
  /** 卡序（茎内位序——Mid 奇偶位掩码位；茎生叶 = 茎序×20+叶序 / 花点 =
   *  茎序×100+点位序〔跨茎不碰撞〕） */
  ordinal: number;
}

/** 茎记录（结构账目断言面 + 管发射数据位 + Low 壳/簇表派生基） */
interface HylotelephiumStemRecord {
  /** 茎方位角（rad——rank 均布 + clumpAsymmetry posHash 散布） */
  az: number;
  /** 茎基点（基盘圆域 posHash 散布——零 rng） */
  origin: THREE.Vector3;
  /** 涌现茎高（米） */
  height: number;
  /** 茎管站点/半径序列（发射位——跨档同源） */
  points: THREE.Vector3[];
  radii: number[];
  /** 茎生叶柱包络（Low 壳卡 + canopy 簇表派生基；跨档跨卡恒等——骨架生成
   *  不读 preset/档位）：柱 Y 带 / 水平外沿 hx（自茎轴的叶尖极值） */
  columnMinY: number;
  columnMaxY: number;
  hx: number;
  /** 序径涌现（米——posHash 域抽样确定性值） */
  cymeRadius: number;
}

/** 生成结果：合并几何（恰 2 组：管 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface HylotelephiumGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 管组（组 0）三角数——茎管（branchCount 0 无侧枝管）；**两卡三档恒
     *  200**〔band 地板判定制 full 站点——茎管 = 骨架型；foliage 管组恒在
     *  ≠ 0：scapeClosesAtAlt 例外行〕 */
    tubeTriangles: number;
    /** fan 叶卡账（**fan 组空恒 0**——fanCount 0 零值谱位的账目面；Low 壳
     *  卡归账茎生叶域） */
    fanLeafCards: number;
    /** 茎生叶卡账（12/茎 × 4 = 48〔两卡同保留——花序层关闭型双卡的茎生叶
     *  恒在项〕；Mid = 24 掩码；Low = 茎叶柱壳 8 归账本域） */
    caulineLeafCards: number;
    /** 花点卡账（40/序 × 4 = 160——default 侧；**foliage 恒 0**〔花序层
     *  关闭的花器官层 alt=0 自锁断言位〕；Low = 花点壳化 32） */
    flowerCards: number;
    /** 蕾相花点账（蕾-开 posHash 门人口实测——gate < budFraction 0.30 的
     *  确定性计数；色层路由非几何二态〔卡面/位姿与盛放相同〕；foliage 恒 0；
     *  3b budTint 层人口对账面） */
    budPointCards: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: HylotelephiumCardPresetId;
    /** fan 场账（**空表**——fanCount 0 的账目面：fan 场不存在非空组） */
    fans: { azDeg: number; originR: number; spreadDeg: number; radius: number }[];
    /** 茎结构账（方位/基点半径/茎高/侧枝数〔恒 0〕/每茎花点数 = 着序公式
     *  结构计数 40 / 序径涌现） */
    scapes: { azDeg: number; originR: number; height: number; branches: number; flowers: number; cymeDiameter: number }[];
    /** canopy 收割兼容簇表（茎场扁平形态——BroadleafClusterStatsRecord
     *  同构：canopy proxy harvest 消费面〔registry 行归 3c〕；跨档/跨卡
     *  恒等——茎场生成不读 preset/档位；簇 = 茎生体全柱〔茎+茎生叶+序冠
     *  的竖柱包络〕） */
    clusters: {
      level: number;
      attachX: number;
      attachY: number;
      attachZ: number;
      cx: number;
      cy: number;
      cz: number;
      radius: number;
      dirX: number;
      dirY: number;
      dirZ: number;
    }[];
    /** 涌现整株高（米——heightDomain 域涌现值；**同源风动树高锚**：3b 材质
     *  摆幅归一直读本值） */
    totalHeight: number;
  };
}

/**
 * 茎生叶卡位姿构造（水平放射 + 俯仰上伸——八宝差分②；肉质长圆叶形语言归
 * 3b SDF 域）：根边坐茎轴挂点、卡轴 = 水平外向 h × cos(俯仰) + UP × sin(俯仰)
 * （自水平面上伸 8-40°）、方位 az、宽轴滚转 roll；normal = side × 弦向 ⇒
 * winding·normal = +1 严格成立（014.10 修复轮右手基惯例——族 swordCardOf
 * 同律的水平基改写）。卡长 = 弦长（真比例弦长口径；肉质厚叶近挺直零拱垂——
 * arch 零向量，弯曲归 3b SDF）。
 */
function radialLeafCardOf(
  root: THREE.Vector3,
  az: number,
  tiltUpDeg: number,
  roll: number,
  width: number,
  length: number,
  rand: number,
  ordinal: number,
): HylotelephiumCardPlacement {
  const h = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  const tilt = THREE.MathUtils.degToRad(tiltUpDeg);
  const dir = h.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(UP, Math.sin(tilt)).normalize();
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dir, roll).normalize();
  const normal = side.clone().cross(dir).normalize();
  return { kind: 'cauline', root, dir, side, normal, width, length, rand, arch: new THREE.Vector3(0, 0, 0), ordinal };
}

/**
 * 卡烘焙（emitCardSpatial 顶点流——**全卡种 uPhase=false**：u = 卡内横向
 * 0–1 空间坐标〔茎生叶 = 叶卡位点阵语义 / 花点 = 统计卡位点阵语义零 s_c 锚
 * ——014.10R，oph 果卡同构〕）；花点卡 root = 卡心 ⇒ 根边先沿长轴下移半幅
 * （居中卡）；hw = 冠内高度权重（aBend 家族公式消费）。
 */
function bakeCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  randArr: number[],
  bend: number[],
  card: HylotelephiumCardPlacement,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const half = card.width / 2;
  const rootEdge =
    card.kind === 'flowerPoint' ? card.root.clone().addScaledVector(card.dir, -card.length / 2) : card.root;
  const r0 = rootEdge.clone().addScaledVector(card.side, -half);
  const r1 = rootEdge.clone().addScaledVector(card.side, half);
  const t0 = r0.clone().addScaledVector(card.dir, card.length).add(card.arch);
  const t1 = r1.clone().addScaledVector(card.dir, card.length).add(card.arch);
  emitCardSpatial(pos, nrm, uv, randArr, bend, r0, r1, t0, t1, card.normal, card.rand, false, vBase, vTip, hw);
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 +
 * 账目。拓扑：**短根茎侧芽丛 = 4 茎自基盘圆域确定性发射〔零 rng 茎位规则〕
 * → 茎管游走 + 对生十字茎生叶位〔每叶 6 rng 抖动〕→ 茎顶序面/花点候选
 * 全量生成（零 rng posHash——不读 preset）→ preset 消费后映射（default 花
 * 序层全链保留 ∥ foliage 花序层关闭 + 茎管保留——scapeClosesAtAlt 例外行）
 * → LOD 发射计划（档位只改发射）→ 两段式卡烘焙（Y 域权重）→ minY 贴地**。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径）；level 缺省
 * 'high'；preset 缺省 'default'（**preset 只进消费后映射，rng 消费次数与
 * preset 无关**——hylotelephiumShapeProfile 模块头设计①②③④）。
 */
export function buildHylotelephiumGeometry(
  rng: () => number,
  profile: HerbShapeProfile = HYLOTELEPHIUM_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: HylotelephiumCardPresetId = 'default',
): HylotelephiumGeometryResult {
  const lod = lodPlanFor(level);
  const isDefault = preset === 'default';
  const tubeRadial = profile.scape.radial;
  const inflo = HYLOTELEPHIUM_INFLORESCENCE_PARAMS;

  const tube: BarkSink = { pos: [], nrm: [], uv: [] };
  const placements: HylotelephiumCardPlacement[] = [];
  const stems: HylotelephiumStemRecord[] = [];
  const segs = profile.scape.segs;

  // ── 全株形态参数（heightDomain 域 + 基相——各 1 次 rng）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 1
  const phase0 = rng() * Math.PI * 2; // 1

  // ── fan 发射：**fan 组空零迭代**（fanCount 0——零值谱位茎生体首例的
  //    消费侧实现；fan 位 3 draw × 0 + fan 内叶位 × 0 = 0 rng；D15 空组）──

  // ── 茎系统（scapeCount 4 支——茎位零 rng 确定性规则 + 茎高域 rng + 游走
  //    2×segs + 对生十字茎生叶 12×6；候选生成不读 preset）──
  for (let s = 0; s < profile.scape.scapeCount; s++) {
    // 茎基位（零 rng）：rank 均布方位 + clumpAsymmetry × posHash 散布抖动
    // （phase0 耦合 ⇒ 逐 seed 变化仍确定性）+ rank 梯度半径（seed 依赖旋转
    // 错位——每丛恒有外代茎的散布保底，差分① STEM_RADIUS_LADDER 记档）
    const az =
      phase0 +
      (s / profile.scape.scapeCount) * Math.PI * 2 +
      (posHash(s * 1.31 + phase0 * 0.7, 0.17, 0.53, STEM_AZ_SALT) - 0.5) * 2 * profile.clumpAsymmetry * STEM_AZ_GAIN;
    const ladderShift = Math.floor(posHash(phase0 * 3.7, 0.41, 0.29, STEM_R_SALT) * STEM_RADIUS_LADDER.length);
    const originR = profile.fanBaseRadius * totalHeight * STEM_RADIUS_LADDER[(s + ladderShift) % STEM_RADIUS_LADDER.length]!;
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const hOut = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));

    const scapeHeight = totalHeight * (profile.scape.scapeHeightMin + rng() * profile.scape.scapeHeightSpan); // 1
    const baseR = Math.max(totalHeight * profile.scape.scapeRadiusRatio, 0.0016);
    const topR = baseR * STEM_TUBE_TAPER;
    // 茎轴：自基点近铅垂抽出（外倾 STEM_LEAN_DEG 确定性）+ 低柔度微游走
    const lean = THREE.MathUtils.degToRad(STEM_LEAN_DEG);
    let d = hOut.clone().multiplyScalar(Math.sin(lean)).addScaledVector(UP, Math.cos(lean)).normalize();
    const pts: THREE.Vector3[] = [];
    const radii: number[] = [];
    let p = origin.clone();
    for (let i = 0; i <= segs; i++) {
      pts.push(p.clone());
      radii.push(baseR + (topR - baseR) * (i / segs));
      if (i < segs) {
        d.add(randUnit(rng).multiplyScalar(STEM_WANDER)).normalize(); // 2/段
        p = p.clone().addScaledVector(d, scapeHeight / segs);
      }
    }
    const pointAt = (t: number): THREE.Vector3 => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
    };

    // ── 侧枝管：**茎单一不分枝零侧枝**（branchCount 0 + branchT = []——
    //    「茎直立……不分枝」FRPS/FOC 志书双源 + Unbranched NC State 三源
    //    直证〔零值谱位第五例〕；循环零迭代零 rng；聚伞次级梗归序内部花点
    //    层不建管〔裁定 4〕〕──

    // ── 茎生叶卡（对生十字确定性方位——八宝差分②）：caulineLeafT 成对等
    //    值序列（相邻两叶同 t = 对生节位）；每对 ±180° 对生 + 节间基方位
    //    k×90° 十字交替（零 rng 确定性方位规则）；每叶 6 rng 抖动（宽域/
    //    长宽比域/方位偏移/俯仰/扭转/微尺度——对生基方位的自然不齐位）──
    let columnMinY = Infinity;
    let columnMaxY = -Infinity;
    let hx = 0.01;
    for (let c = 0; c < profile.scape.caulineLeafCount; c++) {
      const pair = Math.floor(c / 2); // 对生节位 0..5
      const sideIdx = c % 2; // 对位侧 0/1 → ±180°
      const baseAz = az + pair * (Math.PI / 2); // 十字交替基方位（±90°/节）
      const t = profile.scape.caulineLeafT[c]!;
      const root = pointAt(t);
      const width = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight; // 1
      const length = width * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1
      const leafAz = baseAz + sideIdx * Math.PI + jitter(rng, CAULINE_AZ_JITTER); // 1
      const tiltUp = CAULINE_TILT_MIN_DEG + rng() * CAULINE_TILT_SPAN_DEG; // 1
      const roll = (rng() * 2 - 1) * CAULINE_ROLL_BAND; // 1
      // 第 6 draw 双职能（hosta 柄叶配比同构——零额外消费）：原始 rng 值即
      // aLeafRand 变奏宿主，微尺度 = 1 ± span 由同一值派生（宽长同乘保 aspect）
      const rand = rng(); // 1
      const micro = 1 + (rand - 0.5) * 2 * CAULINE_MICRO_SCALE_SPAN;
      const card = radialLeafCardOf(root, leafAz, tiltUp, roll, width * micro, length * micro, rand, s * 20 + c);
      placements.push(card);
      // 茎生叶柱包络（Low 壳/簇表派生基；跨档跨卡恒等）
      const tip = root.clone().addScaledVector(card.dir, card.length);
      columnMinY = Math.min(columnMinY, root.y);
      columnMaxY = Math.max(columnMaxY, tip.y);
      hx = Math.max(hx, Math.hypot(tip.x - origin.x, tip.z - origin.z));
    }

    // ── 茎顶平顶浅穹序面 + 花点位阵（八宝差分③——**零 rng**：序径域 posHash
    //    抽样 + sunflower 位序 + 高度微散布 + 蕾-开门 posHash；1 序/茎顶生
    //    确定性直挂，候选生成不读 preset——foliage 足额生成后不进烘焙名单）──
    const top = pts[segs]!;
    const dTop = pts[segs]!.clone().sub(pts[segs - 1]!).normalize();
    const cymeDiameter =
      inflo.cymeDiameterMin + posHash(top.x, top.y, top.z, CYME_RADIUS_SALT) * inflo.cymeDiameterSpan;
    const cymeR = cymeDiameter / 2;
    const domeLift = inflo.domeLiftRatio * cymeR;
    const domeBase = top.clone().addScaledVector(dTop, FLOWER_CENTER_LIFT);
    for (let k = 0; k < inflo.flowerPointsPerCyme; k++) {
      const rr = cymeR * Math.sqrt((k + 0.5) / inflo.flowerPointsPerCyme); // sunflower 均匀带径位
      const theta = s * 0.9 + k * SUNFLOWER_GOLDEN_ANGLE; // 黄金角位序 + 序位相
      const hPt = new THREE.Vector3(Math.cos(theta), 0, Math.sin(theta));
      const y =
        domeLift * (1 - (rr / cymeR) * (rr / cymeR)) +
        (posHash(top.x + k * 0.13, top.y, top.z, 4.4) - 0.5) * 2 * FLOWER_Y_JITTER; // 高度微散布
      const pos = domeBase.clone().addScaledVector(hPt, rr).addScaledVector(UP, y);
      // 花点面轴 = UP + 径向外倾 ×(r/R)（平顶序面花朝上-外读向）；右手基
      // w/l（winding·normal = +1 同律）
      const axis = UP.clone().addScaledVector(hPt, (rr / cymeR) * FLOWER_TILT_GAIN).normalize();
      const w = new THREE.Vector3(axis.z, 0, -axis.x).normalize();
      const l = axis.clone().cross(w).normalize();
      // 蕾-开人口门（posHash——aLeafRand 同值双消费；gate < budFraction ⇒ 蕾相色层）
      const gate = posHash(pos.x, pos.y, pos.z, BUD_GATE_SALT);
      placements.push({
        kind: 'flowerPoint',
        root: pos, // 卡心（居中卡——bakeCard 花点分支先下移半幅）
        dir: l,
        side: w,
        normal: axis,
        width: HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID,
        length: HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID,
        rand: gate,
        arch: new THREE.Vector3(0, 0, 0),
        ordinal: s * 100 + k,
      });
    }

    stems.push({ az, origin, height: scapeHeight, points: pts, radii, columnMinY, columnMaxY, hx, cymeRadius: cymeR });
  }

  // ── 管发射（**两卡恒在**——scapeClosesAtAlt 例外行：茎管 = 茎生体骨架
  //    非花器不可关，vs 先例 foliage 葶系统全链关闭的管组空；三档 full 站点
  //    ——band 地板判定制〔降档 96 ⇒ Low 176 越带下界风险 + 粗茎骨架剪影
  //    连续双否决，zeph 同判第三例〕）──
  for (const stem of stems) {
    emitBarkDomainTube(tube, stem.points, stem.radii, tubeRadial);
  }

  // ── 卡烘焙名单（消费后映射——preset/档位只改这里的进表位；**foliage
  //    花序层关闭 + 茎管/茎生叶保留**：花点候选已足额生成〔零 rng 本位〕，
  //    不进烘焙名单；Low 壳模式簇内茎生叶卡不烘焙〔花点壳化 k%5<1——真实
  //    花点位姿子集零重派生〕〕──
  const baked: HylotelephiumCardPlacement[] = lod.shellCards
    ? placements.filter((c) => isDefault && c.kind === 'flowerPoint' && c.ordinal % LOW_FLOWER_KEEP_STEP < 1)
    : placements.filter((c) => {
        if (!isDefault && c.kind === 'flowerPoint') return false; // foliage：花序层关闭
        if (lod.cardMask && c.kind === 'cauline') return c.ordinal % 2 < 1; // Mid 茎生叶奇偶位掩码
        return true;
      });

  // ── Y 域（aBend 高度权重派生基——烘焙卡集 Y 域；Low 壳模式并入茎叶柱域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  for (const card of baked) {
    const y = card.kind === 'flowerPoint' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
    crownMinY = Math.min(crownMinY, y);
    crownMaxY = Math.max(crownMaxY, y);
  }
  if (lod.shellCards) {
    for (const stem of stems) {
      crownMinY = Math.min(crownMinY, stem.columnMinY);
      crownMaxY = Math.max(crownMaxY, stem.columnMaxY + LOW_SHELL_HALF_GAIN * (stem.columnMaxY - stem.columnMinY) * 0.025);
    }
  }
  if (!Number.isFinite(crownMinY)) {
    crownMinY = 0;
    crownMaxY = totalHeight;
  }

  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  let fanLeafCards = 0;
  let caulineLeafCards = 0;
  let flowerCards = 0;
  let budPointCards = 0;
  /** 卡中点 Y（aBend 高度权重——花点卡 = 卡心 / 叶卡 = 根 + 半长） */
  const midYOf = (card: HylotelephiumCardPlacement): number =>
    card.kind === 'flowerPoint' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
  const hwOf = (y: number): number =>
    THREE.MathUtils.clamp((y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);

  if (lod.shellCards) {
    // ── Low 茎叶柱壳卡：per 茎交叉双竖壳（切向位 = 柱剪影真宽度 / 径向位 =
    //    体量壳宽侧吞并叶外伸代表域；emitShellCardCentered 竖向居中锚定；
    //    半幅 = 柱高 × 1.05——壳跨 ⊃ 茎生叶柱带〔档间 Y 轮廓连续〕；茎生叶
    //    域 v 档间 SDF 同消费；壳卡零 rng）──
    for (const stem of stems) {
      const colH = stem.columnMaxY - stem.columnMinY;
      const half = Math.max(colH, 0.02) * LOW_SHELL_HALF_GAIN;
      const shellCenter = new THREE.Vector3(stem.origin.x, (stem.columnMaxY + stem.columnMinY) / 2, stem.origin.z);
      const hw = hwOf(shellCenter.y);
      const tangent = new THREE.Vector3(-Math.sin(stem.az), 0, Math.cos(stem.az));
      const outward = new THREE.Vector3(Math.cos(stem.az), 0, Math.sin(stem.az));
      const planeHalfW = stem.hx * LOW_SHELL_PLANE_GAIN;
      const crossHalfW = Math.max(stem.hx * LOW_SHELL_CROSS_GAIN, half * LOW_SHELL_CROSS_FLOOR);
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, tangent, half, THREE.MathUtils.clamp(planeHalfW / half, 0.08, 0.85),
        posHash(stem.origin.x, stem.origin.y, stem.origin.z, 3.3),
        HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vBase, HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vTip, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, outward, half, THREE.MathUtils.clamp(crossHalfW / half, 0.08, 0.85),
        posHash(stem.origin.x, stem.origin.y, stem.origin.z, 4.7),
        HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vBase, HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vTip, hw,
      );
      caulineLeafCards += 2;
    }
    // ── default 花点壳化（k%5<1 真实花点位姿子集——序级色块远读承载观花
    //    判例的**花点壳化档**：冷粉平顶序冠 Low 保留；sunflower 序 mod 5 =
    //    方位逐点 327.5° 错开的全径均匀带；foliage 恒不进〔花序层关闭〕；
    //    High 同派生位姿零重派生 ⇒ Low 双卡 rng 消费仍逐位恒等）──
    for (const card of baked) {
      bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vBase, HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vTip, hwOf(card.root.y));
      flowerCards++;
      if (card.rand < inflo.budFraction) budPointCards++;
    }
  } else {
    for (const card of baked) {
      const hw = hwOf(midYOf(card));
      if (card.kind === 'cauline') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vBase, HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vTip, hw);
        caulineLeafCards++;
      } else {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vBase, HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vTip, hw);
        flowerCards++;
        if (card.rand < inflo.budFraction) budPointCards++;
      }
    }
  }

  // ── minY 精确贴地：全株（管+卡）最低点上移至 0 ──
  let minY = Infinity;
  for (let i = 1; i < tube.pos.length; i += 3) minY = Math.min(minY, tube.pos[i]!);
  for (let i = 1; i < cardPos.length; i += 3) minY = Math.min(minY, cardPos[i]!);
  if (minY !== 0 && Number.isFinite(minY)) {
    for (let i = 1; i < tube.pos.length; i += 3) tube.pos[i]! -= minY;
    for (let i = 1; i < cardPos.length; i += 3) cardPos[i]! -= minY;
  }

  // ── 层几何组装（恰 2 组：管 0 / 卡 1——mergeGeometries useGroups；管组
  //    aLeafRand/aBend 恒 0；**两卡管组恒在**〔scapeClosesAtAlt 例外行——
  //    foliage 管组 count > 0 ≠ 先例空组〕）──
  const mkAttr = (arr: number[]): THREE.BufferAttribute => new THREE.BufferAttribute(new Float32Array(arr), 1);
  const tubeGeo = new THREE.BufferGeometry();
  tubeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(tube.pos), 3));
  tubeGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(tube.nrm), 3));
  tubeGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(tube.uv), 2));
  tubeGeo.setAttribute('aLeafRand', mkAttr(new Array(tube.pos.length / 3).fill(0)));
  tubeGeo.setAttribute('aBend', mkAttr(new Array(tube.pos.length / 3).fill(0)));

  const cardGeo = new THREE.BufferGeometry();
  cardGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cardPos), 3));
  cardGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(cardNrm), 3));
  cardGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cardUv), 2));
  cardGeo.setAttribute('aLeafRand', mkAttr(cardRand));
  cardGeo.setAttribute('aBend', mkAttr(cardBend));

  const geometry = mergeGeometries([tubeGeo, cardGeo], true);
  tubeGeo.dispose();
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_herb_hylotelephium 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  // ── canopy 收割兼容簇表（茎场扁平形态——BroadleafClusterStatsRecord 同构；
  //    跨档/跨卡恒等：茎场生成不读 preset/档位；簇 = 茎生体全柱竖包络
  //    〔半径 = max(茎叶柱水平外沿, 序径)——序冠盖度入簇；registry 行归 3c〕）──
  const clusters = stems.map((stem) => {
    const top = stem.points[stem.points.length - 1]!;
    const outward = new THREE.Vector3(Math.cos(stem.az), 0, Math.sin(stem.az));
    const radius = Math.max(stem.hx, stem.cymeRadius * 1.05);
    return {
      level: 0,
      attachX: stem.origin.x,
      attachY: stem.origin.y,
      attachZ: stem.origin.z,
      cx: stem.origin.x + outward.x * radius * 0.1,
      cy: top.y * 0.5,
      cz: stem.origin.z + outward.z * radius * 0.1,
      radius,
      dirX: outward.x,
      dirY: 0,
      dirZ: outward.z,
    };
  });

  return {
    geometry,
    stats: {
      tubeTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      fanLeafCards,
      caulineLeafCards,
      flowerCards,
      budPointCards,
      preset,
      fans: [],
      scapes: stems.map((stem) => ({
        azDeg: THREE.MathUtils.radToDeg(stem.az),
        originR: Math.hypot(stem.origin.x, stem.origin.z),
        height: stem.height,
        branches: 0,
        flowers: inflo.cymesPerScape * inflo.flowerPointsPerCyme,
        cymeDiameter: stem.cymeRadius * 2,
      })),
      clusters,
      totalHeight,
    },
  };
}
