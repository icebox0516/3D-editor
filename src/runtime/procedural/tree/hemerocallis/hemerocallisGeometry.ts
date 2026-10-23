/**
 * runtime/procedural/tree/hemerocallis/hemerocallisGeometry —— 萱草
 * （*Hemerocallis fulva* (L.) L.，阿福花科 Asphodelaceae〔APG——NC State〕/
 * 百合科 Liliaceae〔FOC 系统〕口径分置记档消费无影响）CPU 几何生成器
 * （T015.2 Step 3a，**地被/草本族第二成员——HerbShapeProfile 转正定稿后第一
 * 消费例（D37.2：23 字段全消费 + 转正谱位承重——高出型葶高域〔葶恒为最高构件〕
 * + 裸葶 caulineLeafCount 0 + 强下弯 fanArch 高端域三差分的几何落地）+ 漏斗花
 * 被管花型语言位第十二式的卡框侧（外/内轮双层拆卡与蕊柱件归 3b SDF——本侧只
 * 保证花卡域存在与卡心锚定）+ 开/蕾二态盛花人口门（iris 全开式差分——观花卡
 * 人口语言族内第二式）+ 果不建模第十九例（物理缺席强否决）**）。方法 = iris
 * 方法直接复制（T015.1 Step 3a——同族第二例零复制豁免面仅本模块头「萱草差分」
 * 节所列），工具面经 shared/ 层消费（D49 #4 禁逐物种复制）：
 * - cardEmit.emitCardSpatial（卡发射——u 语义按卡种分域：fan 叶/葶系统卡 =
 *   横向 0–1 空间坐标〔uPhase=false〕/ 花卡 = 卡心横向锚 s_c〔uPhase=true〕）
 *   + emitShellCardCentered（Low 丛簇壳卡）；
 * - barkEmit.emitBarkDomainTube（葶管/侧枝管——皮域 v ∈ [6.0, 6.97] 逐管
 *   归一弧长原样消费，四域卡组管域锚灌木皮域同址〔D49 #4 禁改写〕）；
 * - treeGeometryMath（UP/jitter/randUnit/posHash/thinStations）。
 *
 * ── 萱草差分（vs iris——其余全同构复制）────────────────────────────────
 *  ① **fan 姿态 = 强下弯拱垂**（fanArch 0.72–0.90 vs iris 0.38 不重叠——
 *     NC State "arching toward the ground" 三照片直读；Step 1 裁定 3 高端域
 *     承载 + 曲线映射 3a 判定）。**arch 曲线映射裁定记档**：iris 外弯拱曲线族
 *     = 纯水平外弓 tip 位移（arch ⊥ UP、无垂向分量——tip.y 恒 ≥ cosθ·L），
 *     在萱草强下弯带**不可达「叶尖垂向地面」**（纯水平外弓只推宽 w/h——萱草
 *     高>宽带〔w/h 0.48–0.75〕下外弓增益预算 ~0.1m 级，垂端读向为零）→
 *     **曲线族升级为「展开角 × 拱垂合成映射」**：叶轴两段 = 面内展开段
 *     （signed tilt = leafAz × FAN_SPREAD_TILT_GAIN——扇形开展侧）+ 拱垂段
 *     （arch = out·FAN_ARCH_OUT_GAIN − UP·FAN_ARCH_DOWN_GAIN 联合位移，
 *     ×fanArch ×叶长——**尖端段方向垂向分量为负 ⇒ 叶尖垂向地面读向**，涌现
 *     丛高折减 ≈ 0.35–0.45×h ⊂ Spec 丛高带 0.4–0.7m 的比率位）。仍为单卡
 *     直线叶轴（1 卡 = 1 叶真比例——拓扑账目不动；卡内弯曲弧线归 3b SDF 域
 *     〔SDF 可在卡内画弯叶——卡框只需包络叶真实弦长〕）；未引入子卡拆分。
 *  ② **葶系统 = 高出型 + 裸葶 + 上部分枝 3 + 苞片 5 + 花位 7/葶**：葶高
 *     0.85–1.00×h（葶恒为最高构件——scapeHeight 谱位广义化承重）；茎生叶
 *     0（caulineLeafCount 0 零值谱位——NC State "leafless flower stem" 直句；
 *     caulineLeafT = [] 空组 D15 同构，循环零迭代零 rng）；侧枝 branchT
 *     [0.80, 0.88, 0.95]（上部分枝型——"branching near the top"）；苞片 =
 *     主轴 2 + 侧枝顶 3×1 = 5/葶（scalelike-lanceolate 弱表达位——绝对尺度
 *     0.014–0.020 × 0.004–0.006m 小苞，vs iris 大型绿剑鞘 5–7.5cm 的差分）；
 *     花位 = 主轴苞 2×2 + 侧枝苞 3×1×1 = **7/葶 × 6 葶 = 42 花位**（蝶旋
 *     聚伞位序零 rng 派生——苞片位序着花，iris 蝎尾聚伞位序同构）。
 *  ③ **盛花相人口门（开/蕾二态——iris 全开式差分记档）**：42 花位经确定性
 *     hash（posHash seed × 花位）排序取前 bloomOpenCount 6 位为**开相**、
 *     余 36 位为**蕾相**——人口门在卡内容路由层（不消费 rng 流：双卡 × 三档
 *     rng 消费恒等不破；单花一日 sequential 轮转 → 株级统计态工程位，照片
 *     双帧 P1/P4 同刻丛簇 5–6 朵开 + 蕾串中位）。几何侧二态承载 = **卡幅与
 *     卡姿**：开相 = 全幅卡（HEMEROCALLIS_FLOWER_CARD_W_MID）+ 花面口沿
 *     上仰 8–28°（FNA "erect or spreading" + NC State "Upward facing"——
 *     vs iris 垂瓣反折下垂俯角 8–22° 的反对位）；蕾相 = 缩幅 0.52/0.55 +
 *     近直立卡姿（蕾直立贴葶读向）。SDF 侧蕾形（管形蕾 vs 漏斗开）归 3b——
 *     若需 v 通道二态再冻结扩展（当前花卡域 v 全幅共用 [7.0, 9.95]——3b
 *     卡内归一化对开/蕾两态同样成立零契约风险）。stats.bloomOpenCards = 开相
 *     卡账（测试与预算消费面）。
 *  ④ **LOD 三档派生同流（档位只改发射——同 rng 流/轮廓体量连续）**：
 *     High = 全结构（缺省档）；Mid = 非花卡奇偶位掩码 + **花卡 42 全量**
 *     （观花身份 Mid 延续——iris 判例「花卡不掩码」）+ 管降档 radial 4 +
 *     隔站 3（**vs iris「Mid 管拓扑不降」的萱草差分记档**：iris 9 管 × 40
 *     = 360 的近景圆度保持是单资产奢侈；萱草 24 管体〔6 葶 × (1+3 分枝)〕
 *     × 50 = 1200 管面主导——Mid 草本带 [400, 600] 预算现实下降管为必选项
 *     〔radial 4 圆度下限 + 隔站 3 → 16 tri/管〕，卡掩码侧已满载花身份全量）；
 *     Low = per fan 交叉双竖壳卡（iris Low 语言复制）+ **花面壳全量 42**
 *     （vs iris 每苞首位 12/18 的萱草差分：42 位密蕾串 + 顶位花位保 lowH
 *     档间轮廓连续〔顶位 k=1 花位削除风险〕；High 花卡同派生位姿零 rng ⇒
 *     档间花位逐位一致）+ **管系统 = 葶管 only**（6 葶管 radial 4 + 隔站 2
 *     → 24 tri/管 × 6 = 144——**侧枝管 18 支 Low 不发射**记档：0.11–0.13m
 *     短枝在 Low 视距亚像素 + 24 管体预算现实；候选已生成消费 rng，发射
 *     省略不省略消费——rng 恒等不破）。
 *
 * ── 双卡分源 rng 消费恒等（hemerocallisShapeProfile 模块头设计①②③④的
 *    几何实现，模块级承诺——「葶系统全链路由关闭型」第二例〔iris 同构〕）──
 *   ① 丛簇骨架（fan 位/fan 内叶位/葶位/侧枝位/苞片位/花位候选）生成全程不读
 *      preset——两卡源逐位同流（同 seed 同骨架；foliage 管组空〔葶系统全链
 *      关闭〕——骨架 rng 流恒等以闭包计数锁）；**裸葶零茎生叶卡 = 循环零迭代
 *      零 rng（caulineLeafCount 0 谱位的消费侧实现）**；
 *   ② 葶分配零 rng（scape k → fan[(k×(⌊fanCount/scapeCount⌋+1)) % fanCount]
 *      ——7 fan/6 葶 ⇒ fanStride 1 ⇒ fanIndex = (s×2)%7 = [0,2,4,6,1,3]
 *      rank 错位确定性选取）+ 花位零 rng 派生（自苞片位位序 + posHash）+
 *      开/蕾人口门零 rng（posHash 排序）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管 +
 *      侧枝管 + 苞片卡 + 42 花位开/蕾二态卡）；foliage = 葶系统全链路由关闭
 *      （fan 叶卡 63 恒全——生长季叶丛持存结构）；对账不变量：**default.卡面
 *      135 = foliage.卡面 63 + 葶系统卡面 72（苞片 30 + 花 42）**——结构性
 *      差分账目（双卡几何互异）；preset 维零 profile 字段（schema 封闭）。
 *
 * ── uv 契约（冻结接口 2——四域卡组：iris 阈值 3.0/6.0/7.0 同构；管域锚在
 *    [6.0, 6.97] 灌木皮域同址〔D49 #4 禁复制禁改写〕，四域单调可分：v < 3 ⇔
 *    fan 叶卡 / 3 ≤ v < 6 ⇔ 葶系统卡〔苞片〕/ 6 ≤ v < 7 ⇔ 葶管 / v ≥ 7 ⇔
 *    花卡〔开/蕾两态共用花卡域〕；3b 材质按组域门控，深度材质可纯 v 域路由）──
 *   - fan 叶域 v ∈ [0.0, 2.97]（卡根〔叶基〕0.0 → 卡尖 2.97）：u = 卡内横向
 *     0–1 空间坐标（族级跨族契约）；
 *   - 葶系统卡域 v ∈ [3.0, 5.95]（苞片卡——裸葶无茎生叶卡，本域仅苞片单卡种
 *     〔vs iris 茎生叶+苞片双卡种共域的成员差分〕）：u = 横向 0–1；
 *   - 葶管域 v ∈ [6.0, 6.97]（emitBarkDomainTube 原生）：葶绿归 3b 域色；
 *   - 花卡域 v ∈ [7.0, 9.95]：u = 卡心横向锚 s_c（signed 实数 6 顶点同值 =
 *     aLeafRand 同值双消费——014.10R）；
 *   - aLeafRand = 逐卡变奏宿主（fan 叶/葶系统卡 ∈ [0,1)；花卡 = signed 锚；
 *     管组恒 0）；aBend 卡内根→尖非降；aSeed = 实例级（Runtime 注入）。
 *
 * ── 拓扑预算（hemerocallisShapeProfile 模块头算术摘要——本模块 + Structure/
 *    Lod 分件快照锁；结构性上限 = 实测值：全结构位无存活过滤）──
 *   fan 叶卡 = fanCount 7 × fanLeafCount 9 = **63**（真比例线形带状叶卡）；
 *   葶系统 = scapeCount 6 × [葶管 1 + 侧枝管 3 + 苞片卡 5 + 花 7]；
 *   全丛簇账目 = **卡面 135（fan 叶 63 + 苞片 30 + 花 42）+ 管 24**（radial
 *   5 × segs 5 × 2 = 50 tri/管；葶基贴地无底盖记档）；
 *   **High default = 1200 + 270 = 1470 tri**（⊂ 草本带 High ≤ 2000——花卡
 *   单卡口径：外/内轮双层拆卡归 3b SDF 域内表达，卡面不拆）；
 *   **Mid default = 384 + 190 = 574**（管 24×16 + fan 35 + 苞片 18 + 花 42
 *   全量 ×2 ⊂ [400, 600]）；**Low default = 144 + 28 + 84 = 256**（葶管 6×24
 *   + fan 壳 7×2×2 + 花面壳 42×2 ⊂ [130, 300]）；
 *   foliage = **126 / 70 / 28**（fan 叶卡 only 三档——结构性越 Mid/Low 下界
 *   measured-only 记档先例〔iris foliage 70/40/20 同型〕）。
 *
 * 确定性纪律（家族纪律沿用）：全部 rng 消费为无条件固定次数——2 全株 + fan
 *   位 3 + 逐叶 5 + 葶×[1 葶高 + 2×segs 游走 + 分枝 3×(3 + 2×segs + 6 苞) +
 *   茎生叶 0 + 主苞 2×6] = 每丛簇 **818 次**（slot-0 48 组合真流闭包实测锁
 *   ——任何条件跳过消费都违约）；葶分配/花位/开蕾门/俯仰角/壳卡身份全零 rng；
 *   档间/preset 间省略发射不省略消费。原点 = 底部中心（minY 精确 = 0）；每次
 *   调用 new 全部 geometry；变体 jitter 不进 build（Runtime 烘焙域）。
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用）；不修改
 *      hemerocallisShapeProfile（参数面缺陷回传主代理裁决）；果不建模
 *      （物理缺席强否决第十九例）、根/短缩茎盘/子房/当日萎蔫残花亚像素或
 *      无承诺不建模、kwanso 重瓣承载机制否决域外——均见 profile 模块头。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { HEMEROCALLIS_SCAPE_FLOWER_PARAMS, HEMEROCALLIS_SLOT0_PROFILE } from './hemerocallisShapeProfile';
import type { HemerocallisCardPresetId } from './hemerocallisShapeProfile';
import type { HerbShapeProfile } from '../herb/herbShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, posHash, thinStations } from '../shared/treeGeometryMath';
import { emitBarkDomainTube } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 1：花卡宽米制导出（3b 材质横向归一分母单源——DAG：单源在本
//    文件、3b import 消费禁双写禁硬编码；值 = 花径主锚 0.105m〔NC State
//    3-6 in（7.6-15cm）园艺口径中位 + FOC 瓣带长换算互证——Spec §2〕+
//    0.02m billboard 余量〔iris 同构算术：0.10 主锚 + 0.02 = 0.12〕）──

/** 花卡宽（米，单值）：朵级真比例近 1:1 直绘 + billboard 余量——开相全幅卡
 *  = 0.105 + 0.02 = **0.125**（方卡 0.125 × 0.125：花径半径 ~5.25cm + 皱波
 *  缘/端反曲外探 ⊂ ±6.25cm 卡半幅；蕊柱伸出件沿卡面法线伸出——面内占用
 *  予余量；蕾相卡 = 本值 × 0.52 缩幅〔盛花人口门差分③〕；3b 横向重建
 *  s = dot(position, normalize(cross(UP, 花面法线)))/本值 的归一分母 import
 *  消费——iris IRIS_FLOWER_CARD_W_MID 同型 DAG） */
const HEMEROCALLIS_FLOWER_CARD_W = 0.125;

/** 花卡宽米制冻结导出（Step 3a/3b 冻结接口 1——派遣简报冻结名；3b import
 *  对账） */
export const HEMEROCALLIS_FLOWER_CARD_W_MID = HEMEROCALLIS_FLOWER_CARD_W;

// ── 冻结接口 2：四域卡组 v 域分配常量导出（3b 材质按组域门控的单源——
//    域阈值 3.0 / 6.0 / 7.0 iris 同构；管域 [6.0, 6.97] = shared barkEmit
//    皮域原生同址〔D49 #4 禁改写〕）──

/** 四域卡组 v 域分配（fan 叶卡 ∥ 葶系统卡〔苞片〕∥ 葶管 ∥ 花卡〔开/蕾共用〕） */
export interface HemerocallisCardVDomains {
  /** fan 叶域 [vBase, vTip]（u = 横向 0–1 空间坐标） */
  fanLeaf: { vBase: number; vTip: number };
  /** 葶系统卡域（苞片单卡种——裸葶无茎生叶；u = 横向 0–1 空间坐标） */
  scapeCard: { vBase: number; vTip: number };
  /** 葶管域（emitBarkDomainTube 原生 [6.0, 6.97]——逐管归一弧长） */
  tube: { vBase: number; vTip: number };
  /** 花卡域（开/蕾两态共用〔二态承载在卡幅/卡姿非 v 通道〕；u = 卡心横向锚
   *  s_c——signed 实数 = aLeafRand 同值双消费） */
  flower: { vBase: number; vTip: number };
}

/** 四域卡组 v 域常量（冻结导出——3b 材质域门控单源；全网格 v 单调可分：
 *  v < 3 ⇔ fan 叶 / 3≤v<6 ⇔ 葶系统卡 / 6≤v<7 ⇔ 葶管 / v≥7 ⇔ 花卡） */
export const HEMEROCALLIS_CARD_V_DOMAINS: HemerocallisCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  flower: { vBase: 7.0, vTip: 9.95 },
};

// ── fan 姿态常量（工程设定——萱草差分①「强下弯拱垂」的曲线族升级实现；
//    结构常数槽间恒等）──

/** fan 内叶角抖动（±rad——equitant 套迭叶列的自然不齐位；每叶恰 1 次 rng） */
const FAN_LEAF_AZ_JITTER = 0.06;
/** 叶宽轴滚转带（±rad——套迭 2 列出面配额收敛带；每叶恰 1 次 rng） */
const FAN_LEAF_ROLL_BAND = 0.3;
/** **fanSpread → 叶轴倾角映射增益（工程定档——萱草 0.16 探针定档）**：
 *  面内展开段收窄（vs iris 0.32——萱草密叶丛直立主轴 + 高>宽 w/h 带的
 *  预算位：叶长 0.47-0.99m 级 × 外伸角的水平外伸是涌现冠幅主杠杆，密丛
 *  喷泉姿的现实读向 = 近直立密集 + 拱垂段承载外向） */
const FAN_SPREAD_TILT_GAIN = 0.16;
/** **拱垂段外向分量系数（×fanArch×叶长——曲线族升级差分①：iris 纯水平
 *  外弓 0.32 的萱草改写 = 外向分量大幅收窄〔w/h 高>宽带〕+ 新增垂向分量） */
const FAN_ARCH_OUT_GAIN = 0.1;
/** **拱垂段垂向分量系数（×fanArch×叶长——「叶尖垂向地面」读向的承载位：
 *  尖端段方向垂向分量为负 ⇒ tip.y = cosθ·L − 本系数×fanArch×L，涌现丛高
 *  折减 ≈ 0.35-0.45×h ⊂ Spec 丛高带比率位〔0.4-0.7m / 园艺整株 0.9-1.8m〕；
 *  确定性零 rng） */
const FAN_ARCH_DOWN_GAIN = 0.52;
/** fan 基盘散布的近心密集因子（originR = fanBaseRadius×h×(0.15 + 0.85×rng)；
 *  每 fan 恰 1 次 rng） */
const FAN_ORIGIN_NEAR = 0.15;
/** 丛形方位抖动消费系数（clumpAsymmetry × 0.88——沿族先例量级） */
const FAN_AZ_GAIN = 0.88;

// ── 花葶结构常量（工程设定——「花葶从叶丛中央抽出，直立中空，光滑；上部
//    分枝；苞片小；花近无梗」FOC/FRPS/NC State 的工程侧；裸葶 = profile
//    caulineLeafCount 0 零值谱位〔循环零迭代零 rng〕）──

/** 葶轴自铅垂外倾角（度——自 fan 基点近铅垂抽出、沿 fan 外向微倾的确定性
 *  常量〔零 rng——游走提供有机变化〕；「直立中空光滑单轴」工程档） */
const SCAPE_LEAN_DEG = 4;
/** 葶/侧枝轴游走幅度（randUnit × 此值——光滑直立单轴小幅游走；每段 2 次 rng） */
const SCAPE_WANDER = 0.05;
/** 葶管顶径锥度（基径 → 顶径比例——细圆截面单轴线性收分） */
const SCAPE_TUBE_TAPER = 0.72;
/** 侧枝管：方位 = 葶外向基 ± 0.5 rad 抖动（1 rng）/ 自铅垂倾角 28–54°
 *  （1 rng）/ 长度 = 葶高 × 0.13 × (0.85 + 0.3 rng)（1 rng）/ 游走同葶 */
const BRANCH_AZ_JITTER = 0.5;
const BRANCH_TILT_MIN_DEG = 28;
const BRANCH_TILT_SPAN_DEG = 26;
const BRANCH_LEN_RATIO = 0.13;
const BRANCH_LEN_JITTER = 0.3;
/** 侧枝管起径比例（对葶管挂点径——一次性二歧短枝细缩档） */
const BRANCH_RADIUS_RATIO = 0.7;
/** 主轴苞片挂点 t 序列（沿葶轴弧长——顶部 1/3-1/4 花序区采样计划〔照片蕾簇
 *  顶部集中直读〕；与 branchT [0.80, 0.88, 0.95] 共构整株上沿；确定性零 rng） */
const MAIN_BRACT_T = [0.82, 0.92] as const;
/** 侧枝苞片挂点 t（沿侧枝轴弧长——短枝顶位小苞） */
const BRANCH_BRACT_T = 0.82;
/** 苞片姿态常量（鳞状-披针形小苞：沿宿主轴上伸外张 + 方位抖动 + 滚转） */
const BRACT_AZ_JITTER = 0.7;
const BRACT_TILT_MIN_DEG = 22;
const BRACT_TILT_SPAN_DEG = 28;
/** 绿苞卡宽轴滚转带（fan 叶带同档——散生位） */
const SCAPE_CARD_ROLL_BAND = 0.35;
/** 苞片尖端外张位移系数（×苞长——小苞上伸外张尖端侧；零 rng） */
const BRACT_TIP_OUT = 0.15;

// ── 花位派生常量（零 rng——蝶旋聚伞位序 + 近无梗花梗上界 + 上仰口沿）──

/** 花面口沿上仰域（度，自水平向上——FNA "Flowers erect or spreading" +
 *  NC State "Upward facing" 的朵级仰读向〔vs iris 垂瓣反折下垂俯角 8-22°
 *  的反对位〕；posHash 确定性散列，零 rng） */
const FLOWER_LIFT_MIN_DEG = 8;
const FLOWER_LIFT_SPAN_DEG = 20;
/** 花位自苞片位派生盐（posHash 分通道——方位微变/仰角） */
const FLOWER_AZ_SALT = 11.3;
const FLOWER_LIFT_SALT = 19.7;

// ── 盛花相人口门常量（零 rng——萱草差分③）──

/** 开/蕾人口门排序盐（posHash 分数通道——42 花位确定性排序取前
 *  bloomOpenCount 位为开相；同 seed 同开相集——不消费 rng 流） */
const BLOOM_GATE_SALT = 7.7;
/** 蕾相卡缩幅（宽比——全幅 HEMEROCALLIS_FLOWER_CARD_W_MID × 0.52 ≈ 6.5cm
 *  蕾级卡：未展蕾与开花的朵径差工程档） */
const BUD_W_SCALE = 0.52;
/** 蕾相卡缩幅（长比） */
const BUD_L_SCALE = 0.55;
/** 蕾相卡姿上仰混合系数（花面法线向 UP 混合——蕾直立贴葶读向：
 *  axisBud = normalize(axis + UP×本值)；开相 axis 上仰 8-28° + 蕾相混合后
 *  近直立） */
const BUD_UP_MIX = 1.2;

// ── Low 壳卡常量 ──

/** Low fan 壳卡卡高系数（×fan 真包络半径〔自基点最远叶尖〕——emitShell
 *  CardCentered 卡高 = half ⇒ 卡跨 ≈ [−0.05r, +0.96r] ≈ High 叶顶带〔拱垂
 *  丛的 3D 包络半径 ≈ 丛高——垂端 tip 距离与丛高同量级〕——不涨出 High
 *  bbox〔族先例同律：档间 Y 轮廓连续〕） */
const LOW_SHELL_HALF_GAIN = 1.05;
/** Low fan 壳卡竖向居中锚位（×卡高） */
const LOW_SHELL_CENTER = 0.46;
/** Low fan 壳卡正交位宽比（体量位常数）；fan 平面位宽比逐 fan 派生自
 *  展开角 × 映射增益（扇形竖剪影的宽侧） */
const LOW_SHELL_CROSS_RATIO = 0.42;

// ── LOD 发射计划（档位只改「发射」——候选生成/rng 消费对全档照常；
//   萱草差分④：Mid 管降档 + Low 葶管 only + 花面壳全量）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/fan/叶位/葶系统决策 */
interface HemerocallisLodPlan {
  /** 管径向段（High = 0 = profile.scape.radial 原值直读；Mid/Low = 4——
   *  24 管体预算现实降档〔萱草差分④——vs iris Mid 不降的 9 管奢侈〕） */
  tubeRadial: number;
  /** 管轴向站点抽取步长（1 = 全发射；Mid = 3；Low = 2——隔站抽稀恒保末站） */
  tubeStationStep: number;
  /** 非花卡奇偶位掩码（Mid：j % 2 < 1 + 花卡全量；High/Low false〔Low 走
   *  壳卡模式不烘焙簇内卡〕） */
  cardMask: boolean;
  /** Low 壳卡模式：fan 交叉双竖壳 + 花面壳全量 42；簇内卡不烘焙（候选照常
   *  生成） */
  shellCards: boolean;
  /** Low 侧枝管不发射（葶管 only——0.11-0.13m 短枝 Low 视距亚像素 + 预算
   *  现实；候选已生成消费 rng，发射省略不省略消费） */
  scapeTubesOnly: boolean;
}

function lodPlanFor(level: ProceduralLevel): HemerocallisLodPlan {
  if (level === 'high') {
    return { tubeRadial: 0, tubeStationStep: 1, cardMask: false, shellCards: false, scapeTubesOnly: false };
  }
  if (level === 'mid') {
    return { tubeRadial: 4, tubeStationStep: 3, cardMask: true, shellCards: false, scapeTubesOnly: false };
  }
  return { tubeRadial: 4, tubeStationStep: 2, cardMask: false, shellCards: true, scapeTubesOnly: true };
}

// ── 中间记录（两段式烘焙：先收集位姿 + rng 值，Y 域权重后烘焙）──

/** 卡位姿记录（fan 叶/苞片/花共用——烘焙阶段按 kind 路由 v 域与 u 语义；
 *  裸葶无茎生叶卡位〔caulineLeafCount 0 谱位〕） */
interface HemerocallisCardPlacement {
  kind: 'fanLeaf' | 'bract' | 'flower';
  /** 根边中点（fan 叶/苞片 = 卡根；**花 = 卡心**〔居中卡〕） */
  root: THREE.Vector3;
  /** 卡长轴单位向（根 → 尖；花卡 = 面内上向长轴 l） */
  dir: THREE.Vector3;
  /** 卡宽轴单位向（已滚转；花卡 = 右手基水平宽轴 w） */
  side: THREE.Vector3;
  /** 卡面法线 */
  normal: THREE.Vector3;
  /** 卡宽（米——花卡开相 = HEMEROCALLIS_FLOWER_CARD_W_MID / 蕾相缩幅） */
  width: number;
  /** 卡长（米） */
  length: number;
  /** 逐卡变奏（fan 叶/苞片 ∈ [0,1)；花卡 = 卡心锚 s_c 同值双消费） */
  rand: number;
  /** 尖端位移向（fan 叶 = 拱垂段〔out·kx − UP·ky 联合〕/ 苞片 = 外张；花零向量） */
  arch: THREE.Vector3;
  /** 卡序（fan 内叶序 j / 葶内位序——Mid 奇偶位掩码位；花 = bractTag×10+k） */
  ordinal: number;
  /** 花卡开相标记（盛花人口门路由——蕾相 false；非花卡 false） */
  open: boolean;
}

/** fan 记录（结构账目 + canopy 收割兼容簇表派生基） */
interface HemerocallisFanRecord {
  /** fan 方位角（rad） */
  az: number;
  origin: THREE.Vector3;
  /** fan 展开角（rad——域抽样涌现值） */
  spread: number;
  /** fan 包络半径（自 fan 基点最远叶尖——拱垂 tip 的 3D 真包络：canopy 簇表
   *  半径 + Low 壳卡半幅的派生基） */
  radius: number;
  /** fan 外向单位向（簇 dir 源） */
  outward: THREE.Vector3;
}

/** 葶记录（结构账目断言面 + 管发射数据位） */
interface HemerocallisScapeRecord {
  /** 所属 fan 索引（rank 错位确定性选取——零 rng） */
  fanIndex: number;
  /** 涌现葶高（米） */
  height: number;
  /** 葶管站点/半径序列（发射位——跨档同源） */
  points: THREE.Vector3[];
  radii: number[];
  /** 侧枝记录（发射位——Low 档不发射但照常生成） */
  branches: { points: THREE.Vector3[]; radii: number[] }[];
}

/** 生成结果：合并几何（恰 2 组：管 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface HemerocallisGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 管组（组 0）三角数——葶管 + 侧枝管（default 侧〔Low = 葶管 only〕；
     *  foliage 恒 0——葶系统全链关闭、管组空 count 0 组仍在 D15） */
    tubeTriangles: number;
    /** fan 叶卡账（Low 壳卡归账 fan 域壳卡） */
    fanLeafCards: number;
    /** 茎生叶卡账（**裸葶恒 0**——caulineLeafCount 0 谱位的账目面） */
    caulineLeafCards: number;
    /** 苞片卡账（主轴 + 侧枝顶） */
    bractCards: number;
    /** 花卡账（1 卡 = 1 位；开/蕾二态合计 42；foliage 恒 0〔结构性保证〕；
     *  Low = 花面壳全量） */
    flowerCards: number;
    /** **开相花卡账（盛花人口门——bloomOpenCount 人口实测；foliage 恒 0）** */
    bloomOpenCards: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: HemerocallisCardPresetId;
    /** fan 结构账（方位/基点半径/展开角/包络半径） */
    fans: { azDeg: number; originR: number; spreadDeg: number; radius: number }[];
    /** 葶结构账（fan 绑定/葶高/侧枝数/花数——花数 = 着花公式结构计数） */
    scapes: { fanIndex: number; height: number; branches: number; flowers: number }[];
    /** canopy 收割兼容簇表（fan 场扁平形态——BroadleafClusterStatsRecord
     *  同构：canopy proxy harvest 消费面〔registry 行归 3c〕；跨档/跨卡
     *  恒等——fan 场生成不读 preset/档位） */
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
 * 叶/苞片卡位姿构造（iris swordCardOf 同构 + **萱草拱垂差分**；线形带状叶形
 * 语言归 3b SDF 域）：根边坐宿主基点、叶轴自铅垂展开 tiltDeg（fan 叶 = fan 平面
 * 内叶角）、方位 az、宽轴滚转 roll；**尖端位移向量（拱垂/外张）折入卡框**——
 * 纯重参数化：顶点位置与「dir·L + arch」逐位相同（弦向 dirChord = 卡根→卡尖
 * 实际弦），但卡平面法线 = 实际四边形面（side × 弦向）⇒ winding·normal = +1
 * 严格成立（014.10 修复轮右手基惯例）+ 法线属性与渲染面一致（强下弯 arch 大
 * 于 iris 外弓一个量级——不折入则属性法线偏面 ~12°〔探针实测 winding 60 块
 * 红〕）。卡长 = 弦长（拱垂叶卡的真比例弦长口径——叶尖锚定逐位不变；弧拱鼓
 * 出弦外的叶身弯曲归 3b SDF 域内画弯）。
 */
function swordCardOf(
  root: THREE.Vector3,
  az: number,
  tiltDeg: number,
  roll: number,
  width: number,
  length: number,
  rand: number,
  archVec: THREE.Vector3,
  ordinal: number,
  kind: HemerocallisCardPlacement['kind'],
): HemerocallisCardPlacement {
  const h = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const dir = UP.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(h, Math.sin(tilt)).normalize();
  const tipVec = dir.clone().multiplyScalar(length).add(archVec); // 卡根→卡尖弦向量（含拱垂/外张位移）
  const chord = tipVec.length();
  const dirChord = chord > 1e-9 ? tipVec.multiplyScalar(1 / chord) : dir;
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dirChord, roll).normalize();
  const normal = side.clone().cross(dirChord).normalize();
  return { kind, root, dir: dirChord, side, normal, width, length: chord, rand, arch: new THREE.Vector3(0, 0, 0), ordinal, open: false };
}

/**
 * 花位派生（**零 rng 确定性函数**——蝶旋聚伞 sequential 位序的工程位
 * 〔苞片位序着花——萱草差分②；iris rhipidia 同构〕；High 烘焙卡与 Low 花面
 * 壳卡同派生源——档间花位一致）：
 * - 每苞 k = 0…n−1 位：花心（= 卡心）= 苞片根 + UP×(perianthTube×(0.5 +
 *   0.6k) + 0.01)（花被管逐位序上移——sequential 开放位）+ 外向 hF×
 *   (0.005 + 0.01k)（近无梗 pedicel 5mm 域内位序外移——「花梗 ca. 5mm」）；
 * - 方位 = 苞片根方位 + 0.8 + k×2.1 + posHash 微变（±0.3 rad——朵位散布
 *   确定性散列，零 rng）；
 * - 花面法线 axis = 外向水平基 × **上仰 8–28°**（FNA "erect or spreading"
 *   + NC "Upward facing" 朵级仰读向——vs iris 俯角反对位；posHash 散列）；
 *   宽轴 w = (axis.z, 0, −axis.x) 右手基水平宽轴、长轴 l = axis×w（面内
 *   上向——v 根→尖语义；winding·normal = +1 同律）；
 * - u = 卡心横向锚 s_c = pos·w/花卡宽（与 aLeafRand 同值双消费——signed）；
 * - ordinal = bractTag×10 + k（bractTag 全丛簇唯一——跨葶/主侧枝不碰撞）。
 * 开/蕾二态在 build 主流程人口门后统一路由（差分③——本函数只落开相全幅
 * 基准位姿）。
 */
function deriveFlowerPlacements(
  bractRoot: THREE.Vector3,
  count: number,
  out: HemerocallisCardPlacement[],
  bractTag: number,
): void {
  const perianthTube = HEMEROCALLIS_SCAPE_FLOWER_PARAMS.perianthTubeLengthMin;
  const pedicel = HEMEROCALLIS_SCAPE_FLOWER_PARAMS.pedicelLength;
  const hostAz = Math.atan2(bractRoot.z, bractRoot.x);
  for (let k = 0; k < count; k++) {
    const azSeed = posHash(bractRoot.x, bractRoot.y, bractRoot.z, FLOWER_AZ_SALT + bractTag * 1.7 + k * 0.9);
    const azF = hostAz + 0.8 + k * 2.1 + (azSeed - 0.5) * 0.6;
    const hF = new THREE.Vector3(Math.cos(azF), 0, Math.sin(azF));
    const pos = bractRoot
      .clone()
      .addScaledVector(UP, perianthTube * (0.5 + 0.6 * k) + 0.01)
      .addScaledVector(hF, pedicel + 0.01 * k);
    const liftDeg =
      FLOWER_LIFT_MIN_DEG + posHash(pos.x, pos.y, pos.z, FLOWER_LIFT_SALT + bractTag * 2.3 + k * 1.1) * FLOWER_LIFT_SPAN_DEG;
    const lift = THREE.MathUtils.degToRad(liftDeg);
    const axis = hF.clone().multiplyScalar(Math.cos(lift)).addScaledVector(UP, Math.sin(lift)).normalize();
    const w = new THREE.Vector3(axis.z, 0, -axis.x).normalize();
    const l = axis.clone().cross(w).normalize();
    const anchorS = pos.dot(w) / HEMEROCALLIS_FLOWER_CARD_W_MID;
    out.push({
      kind: 'flower',
      root: pos, // 卡心（居中卡——bakeCard 花卡分支先下移半幅）
      dir: l,
      side: w,
      normal: axis,
      width: HEMEROCALLIS_FLOWER_CARD_W_MID,
      length: HEMEROCALLIS_FLOWER_CARD_W_MID,
      rand: anchorS, // u 与 aLeafRand 同值双消费（卡心锚 s_c——signed 实数）
      arch: new THREE.Vector3(0, 0, 0),
      ordinal: bractTag * 10 + k,
      open: true, // 开相基准——人口门后蕾相位改写（差分③）
    });
  }
}

/**
 * 盛花相人口门（萱草差分③——**零 rng**：42 花位确定性 hash 排序取前
 * bloomOpenCount 位为开相、余为蕾相缩幅卡——单花一日 sequential 轮转的
 * 株级统计态工程位；同 seed 同开相集 ⇒ 确定性；不消费 rng 流〔双卡 × 三档
 * rng 消费恒等不破〕）。蕾相路由 = 卡幅缩 0.52/0.55 + 卡姿向 UP 混合
 * （BUD_UP_MIX——蕾直立贴葶读向）+ 卡心锚随新宽轴重算。
 */
function applyBloomGate(placements: HemerocallisCardPlacement[]): number {
  const flowers: HemerocallisCardPlacement[] = [];
  for (const card of placements) {
    if (card.kind === 'flower') flowers.push(card);
  }
  const scoreOf = (card: HemerocallisCardPlacement): number =>
    posHash(card.root.x, card.root.y, card.root.z, BLOOM_GATE_SALT + card.ordinal * 0.61);
  const ranked = [...flowers].sort((a, b) => scoreOf(b) - scoreOf(a) || a.ordinal - b.ordinal);
  const openSet = new Set(ranked.slice(0, Math.min(HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bloomOpenCount, ranked.length)));
  let openCount = 0;
  for (const card of flowers) {
    if (openSet.has(card)) {
      card.open = true;
      openCount++;
      continue;
    }
    // 蕾相：缩幅 + 近直立卡姿（卡框重造——winding 基同式保持 +1）
    card.open = false;
    const axisB = card.normal.clone().addScaledVector(UP, BUD_UP_MIX).normalize();
    const wB = new THREE.Vector3(axisB.z, 0, -axisB.x).normalize();
    const lB = axisB.clone().cross(wB).normalize();
    card.normal = axisB;
    card.side = wB;
    card.dir = lB;
    card.width *= BUD_W_SCALE;
    card.length *= BUD_L_SCALE;
    card.rand = card.root.dot(card.side) / card.width; // 卡心锚随蕾幅重算（3b 归一分母一致）
  }
  return openCount;
}

/** 卡烘焙（emitCardSpatial 顶点流——u 语义按卡种分域：fan 叶/苞片 = 横向
 *  0–1 空间坐标〔uPhase=false〕/ 花卡 = 卡心锚 s_c〔uPhase=true，rand 与 u
 *  同值〕）；花卡 root = 卡心 ⇒ 根边先沿长轴下移半幅（居中卡）；hw = 冠内
 *  高度权重（aBend 家族公式消费） */
function bakeCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  randArr: number[],
  bend: number[],
  card: HemerocallisCardPlacement,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const half = card.width / 2;
  const rootEdge =
    card.kind === 'flower' ? card.root.clone().addScaledVector(card.dir, -card.length / 2) : card.root;
  const r0 = rootEdge.clone().addScaledVector(card.side, -half);
  const r1 = rootEdge.clone().addScaledVector(card.side, half);
  const t0 = r0.clone().addScaledVector(card.dir, card.length).add(card.arch);
  const t1 = r1.clone().addScaledVector(card.dir, card.length).add(card.arch);
  emitCardSpatial(
    pos, nrm, uv, randArr, bend, r0, r1, t0, t1, card.normal, card.rand,
    card.kind === 'flower', vBase, vTip, hw,
  );
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 +
 * 账目。拓扑：**根状茎丛簇 = fan 发射 → fan 内线形带状叶卡扇形排布〔强下弯
 * 拱垂映射——差分①〕→ 葶 rank 错位选取 → 葶管/侧枝管/苞片/花位候选全量
 * 生成（不读 preset——rng 恒等设计①；裸葶零茎生叶）→ 盛花人口门开/蕾
 * 二态路由（零 rng——差分③）→ preset 消费后映射（default 葶系统全链保留 ∥
 * foliage 葶系统全链关闭——设计③）→ LOD 发射计划（档位只改发射）→ 两段式
 * 卡烘焙（Y 域权重）→ minY 贴地**。profile 缺省 = slot-0 标准组合（锚点
 * 回落——单测直调便捷路径）；level 缺省 'high'；preset 缺省 'default'
 * （**preset 只进消费后映射，rng 消费次数与 preset 无关**——profile 模块头
 * 设计①②③④）。
 */
export function buildHemerocallisGeometry(
  rng: () => number,
  profile: HerbShapeProfile = HEMEROCALLIS_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: HemerocallisCardPresetId = 'default',
): HemerocallisGeometryResult {
  const lod = lodPlanFor(level);
  const isDefault = preset === 'default';
  /** default = 葶系统全链发射；foliage = 全链关闭（候选照常生成——rng 恒等） */
  const emitScapeSystem = isDefault;
  const tubeRadial = lod.tubeRadial > 0 ? lod.tubeRadial : profile.scape.radial;

  const tube: BarkSink = { pos: [], nrm: [], uv: [] };
  const placements: HemerocallisCardPlacement[] = [];
  const fans: HemerocallisFanRecord[] = [];
  const scapes: HemerocallisScapeRecord[] = [];
  const segs = profile.scape.segs;

  // ── 全株形态参数（heightDomain 域 + 基相——各 1 次 rng）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!;
  const phase0 = rng() * Math.PI * 2;

  // ── fan 发射（根状茎丛簇：方位均分 + asymmetry 抖动 + 基盘圆域散布）──
  for (let i = 0; i < profile.fanCount; i++) {
    const az = phase0 + (i / profile.fanCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * FAN_AZ_GAIN); // 1
    const originR = profile.fanBaseRadius * totalHeight * (FAN_ORIGIN_NEAR + (1 - FAN_ORIGIN_NEAR) * rng()); // 1
    const spreadDeg = profile.fanSpreadMin + rng() * profile.fanSpreadSpan; // 1
    const spread = THREE.MathUtils.degToRad(spreadDeg);
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const outward = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    /** fan 内叶尖集（3D 真包络半径派生——canopy 簇表半径源 + Low 壳卡半幅基；
     *  跨档恒等）；叶轴倾角 = fan 平面内角位 × FAN_SPREAD_TILT_GAIN */
    const leafTips: THREE.Vector3[] = [];
    for (let j = 0; j < profile.fanLeafCount; j++) {
      // fan 平面内叶角：总展开角内均布 + 小抖动（equitant 2 列成扇的叶位序）
      const leafAz = -spread / 2 + ((j + 0.5) / profile.fanLeafCount) * spread + jitter(rng, FAN_LEAF_AZ_JITTER); // 1
      const width = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight; // 1
      const length = width * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1
      const roll = (rng() * 2 - 1) * FAN_LEAF_ROLL_BAND; // 1
      const rand = rng(); // 1
      // 叶轴倾角（面内展开段——密丛直立主读向收窄增益）+ 拱垂段（曲线族升级：
      // 外向 + 垂向联合位移——尖端段方向垂向分量为负 ⇒ 叶尖垂向地面读向；零 rng）
      const tilt = leafAz * FAN_SPREAD_TILT_GAIN;
      const arch = outward
        .clone()
        .multiplyScalar(profile.fanArch * FAN_ARCH_OUT_GAIN * length)
        .addScaledVector(UP, -profile.fanArch * FAN_ARCH_DOWN_GAIN * length);
      placements.push(swordCardOf(origin.clone(), az, THREE.MathUtils.radToDeg(tilt), roll, width, length, rand, arch, j, 'fanLeaf'));
      leafTips.push(
        origin
          .clone()
          .addScaledVector(UP, Math.cos(tilt) * length)
          .addScaledVector(outward, Math.sin(tilt) * length)
          .add(arch),
      );
    }
    // fan 包络半径 = 自 fan 基点最远叶尖（3D 真包络——拱垂 tip 距离与丛高同
    // 量级；canopy 簇表半径 + Low 壳卡半幅的派生基；跨档恒等）
    let radius = 0.02;
    for (const t of leafTips) radius = Math.max(radius, t.distanceTo(origin));
    fans.push({ az, origin, spread, radius, outward: outward.clone() });
  }

  // ── 葶系统（scapeCount 支——rank 错位确定性选取 fan；候选生成不读 preset；
  //    裸葶：caulineLeafCount 0 ⇒ 茎生叶循环零迭代零 rng——leafless 直句）──
  const fanStride = Math.max(1, Math.floor(profile.fanCount / profile.scape.scapeCount));
  for (let s = 0; s < profile.scape.scapeCount; s++) {
    const fanIndex = (s * (fanStride + 1)) % profile.fanCount; // rank 错位选取——零 rng
    const fan = fans[fanIndex]!;
    const scapeAz = fan.az;
    const hOut = new THREE.Vector3(Math.cos(scapeAz), 0, Math.sin(scapeAz));
    const scapeHeight = totalHeight * (profile.scape.scapeHeightMin + rng() * profile.scape.scapeHeightSpan); // 1
    const baseR = Math.max(totalHeight * profile.scape.scapeRadiusRatio, 0.0016);
    const topR = baseR * SCAPE_TUBE_TAPER;
    // 葶轴：自 fan 基点近铅垂抽出（外倾 SCAPE_LEAN_DEG 确定性）+ 游走
    const lean = THREE.MathUtils.degToRad(SCAPE_LEAN_DEG);
    let d = hOut.clone().multiplyScalar(Math.sin(lean)).addScaledVector(UP, Math.cos(lean)).normalize();
    const pts: THREE.Vector3[] = [];
    const radii: number[] = [];
    let p = fan.origin.clone();
    for (let i = 0; i <= segs; i++) {
      pts.push(p.clone());
      radii.push(baseR + (topR - baseR) * (i / segs));
      if (i < segs) {
        d.add(randUnit(rng).multiplyScalar(SCAPE_WANDER)).normalize(); // 2/段
        p = p.clone().addScaledVector(d, scapeHeight / segs);
      }
    }
    const radiusAt = (t: number): number => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return THREE.MathUtils.lerp(radii[i]!, radii[i + 1]!, idx - i);
    };
    const pointAt = (t: number): THREE.Vector3 => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
    };

    const branches: HemerocallisScapeRecord['branches'] = [];
    for (let b = 0; b < profile.scape.branchCount; b++) {
      const t = profile.scape.branchT[b]!;
      const azB = scapeAz + jitter(rng, BRANCH_AZ_JITTER); // 1
      const tiltB = THREE.MathUtils.degToRad(BRANCH_TILT_MIN_DEG + rng() * BRANCH_TILT_SPAN_DEG); // 1
      const lenB = scapeHeight * BRANCH_LEN_RATIO * (0.85 + rng() * BRANCH_LEN_JITTER); // 1
      const hB = new THREE.Vector3(Math.cos(azB), 0, Math.sin(azB));
      let db = UP.clone().multiplyScalar(Math.cos(tiltB)).addScaledVector(hB, Math.sin(tiltB)).normalize();
      const baseRB = radiusAt(t) * BRANCH_RADIUS_RATIO;
      const topRB = baseRB * SCAPE_TUBE_TAPER;
      const ptsB: THREE.Vector3[] = [];
      const radiiB: number[] = [];
      let pb = pointAt(t).addScaledVector(db, -radiusAt(t) * 2); // 子管起点内埋父管壁
      for (let i = 0; i <= segs; i++) {
        ptsB.push(pb.clone());
        radiiB.push(baseRB + (topRB - baseRB) * (i / segs));
        if (i < segs) {
          db.add(randUnit(rng).multiplyScalar(SCAPE_WANDER)).normalize(); // 2/段
          pb = pb.clone().addScaledVector(db, lenB / segs);
        }
      }
      const pointAtB = (tb: number): THREE.Vector3 => {
        const idx = tb * segs;
        const i = Math.min(segs - 1, Math.floor(idx));
        return ptsB[i]!.clone().lerp(ptsB[i + 1]!, idx - i);
      };
      branches.push({ points: ptsB, radii: radiiB });
      // ── 侧枝苞片卡（每枝 1——鳞状披针小苞；绝对尺度域）+ 侧枝花位派生 ──
      const bractRootB = pointAtB(BRANCH_BRACT_T);
      const blB = HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractLengthMin + rng() * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractLengthSpan; // 1
      const bwB = HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractWidthMin + rng() * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractWidthSpan; // 1
      const azBrB = azB + jitter(rng, BRACT_AZ_JITTER); // 1
      const tiltBrB = BRACT_TILT_MIN_DEG + rng() * BRACT_TILT_SPAN_DEG; // 1
      const rollBrB = (rng() * 2 - 1) * SCAPE_CARD_ROLL_BAND; // 1
      const randBrB = rng(); // 1
      placements.push(
        swordCardOf(
          bractRootB, azBrB, tiltBrB, rollBrB, bwB, blB, randBrB,
          hB.clone().multiplyScalar(BRACT_TIP_OUT * blB), b, 'bract',
        ),
      );
      deriveFlowerPlacements(
        bractRootB,
        HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractCountBranch * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.flowersPerBractBranch,
        placements,
        100 + s * 10 + b,
      );
    }

    // ── 茎生叶卡：**裸葶零卡位**（caulineLeafCount 0 + caulineLeafT = [] ——
    //    NC State "leafless flower stem" 直句的账目侧；iris 此位的茎生叶循环
    //    在萱草零迭代零 rng〔count 0 ⇒ 循环体不进入——rng 消费恒等的结构性
    //    保证之一〕；caulineLeafCards 账目恒 0）──

    // ── 主轴苞片卡（bractCountMain × 顶部采样位）+ 主轴花位派生 ──
    for (let m = 0; m < HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractCountMain; m++) {
      const t = MAIN_BRACT_T[Math.min(m, MAIN_BRACT_T.length - 1)]!;
      const bractRoot = pointAt(t);
      const bl = HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractLengthMin + rng() * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractLengthSpan; // 1
      const bw = HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractWidthMin + rng() * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractWidthSpan; // 1
      const azBr = scapeAz + m * Math.PI + jitter(rng, BRACT_AZ_JITTER); // 1（双苞对位 ± 侧）
      const tiltBr = BRACT_TILT_MIN_DEG + rng() * BRACT_TILT_SPAN_DEG; // 1
      const rollBr = (rng() * 2 - 1) * SCAPE_CARD_ROLL_BAND; // 1
      const randBr = rng(); // 1
      placements.push(
        swordCardOf(
          bractRoot, azBr, tiltBr, rollBr, bw, bl, randBr,
          hOut.clone().multiplyScalar(BRACT_TIP_OUT * bl), m, 'bract',
        ),
      );
      deriveFlowerPlacements(bractRoot, HEMEROCALLIS_SCAPE_FLOWER_PARAMS.flowersPerBractMain, placements, 200 + s * 10 + m);
    }

    scapes.push({ fanIndex, height: scapeHeight, points: pts, radii, branches });
  }

  // ── 盛花相人口门（开/蕾二态路由——零 rng；差分③：42 花位 posHash 排序取
  //    前 bloomOpenCount 6 位开相、余 36 位蕾相缩幅——iris 全开式差分记档；
  //    开相卡账在烘焙段按 card.open 计入 stats.bloomOpenCards）──
  applyBloomGate(placements);

  // ── 管发射（default 侧——foliage 葶系统全链关闭：候选已生成、不发射；
  //    Low = 葶管 only〔差分④：侧枝管短枝 Low 视距亚像素 + 预算现实〕）──
  if (emitScapeSystem) {
    for (const scape of scapes) {
      emitBarkDomainTube(tube, thinStations(scape.points, lod.tubeStationStep), thinStations(scape.radii, lod.tubeStationStep), tubeRadial);
      if (!lod.scapeTubesOnly) {
        for (const branch of scape.branches) {
          emitBarkDomainTube(tube, thinStations(branch.points, lod.tubeStationStep), thinStations(branch.radii, lod.tubeStationStep), tubeRadial);
        }
      }
    }
  }

  // ── 卡烘焙名单（消费后映射——preset/档位只改这里的进表位；**foliage 葶系统
  //    全链路由关闭**：苞片/花位候选已足额生成消费 rng，不进烘焙名单）──
  const dom = HEMEROCALLIS_CARD_V_DOMAINS;
  const baked: HemerocallisCardPlacement[] = lod.shellCards
    ? placements.filter((c) => c.kind === 'flower') // Low 壳卡模式：簇内卡不烘焙（花面壳全量 42——差分④）
    : placements.filter((c) => (isDefault || c.kind === 'fanLeaf') && (lod.cardMask && c.kind !== 'flower' ? c.ordinal % 2 < 1 : true));

  // ── Y 域（aBend 高度权重派生基——烘焙卡集 Y 域；Low 壳模式并入 fan 域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  for (const card of baked) {
    const y = card.kind === 'flower' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
    crownMinY = Math.min(crownMinY, y);
    crownMaxY = Math.max(crownMaxY, y);
  }
  if (lod.shellCards) {
    for (const fan of fans) {
      crownMinY = Math.min(crownMinY, fan.origin.y);
      crownMaxY = Math.max(crownMaxY, fan.origin.y + fan.radius * LOW_SHELL_HALF_GAIN);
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
  let bractCards = 0;
  let flowerCards = 0;
  let bloomOpenCards = 0;
  /** 卡中点 Y（aBend 高度权重——花卡 = 卡心 / 叶卡 = 根 + 半长） */
  const midYOf = (card: HemerocallisCardPlacement): number =>
    card.kind === 'flower' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
  const hwOf = (y: number): number =>
    THREE.MathUtils.clamp((y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);

  if (lod.shellCards) {
    // ── Low 丛簇壳卡：per fan 交叉双竖壳（fan 平面位——扇形竖剪影 + 正交位
    //    ——体量位；emitShellCardCentered 簇心竖向居中锚定；半幅 = fan 3D 真
    //    包络 × 1.05——拱垂丛的包络半径 ≈ 丛高〔垂端 tip 距离〕⇒ 壳跨 ≈
    //    High 叶顶带〔档间 Y 轮廓连续〕；fan 叶域 v 档间 SDF 同消费；壳卡
    //    零 rng）──
    for (const fan of fans) {
      const half = fan.radius * LOW_SHELL_HALF_GAIN;
      const tangent = new THREE.Vector3(-Math.sin(fan.az), 0, Math.cos(fan.az));
      const shellCenter = fan.origin.clone().addScaledVector(UP, half * LOW_SHELL_CENTER);
      const hw = hwOf(shellCenter.y);
      // fan 平面位宽比 = 展开角 × 映射增益的外伸侧 + 拱垂外向余量
      const fanPlaneRatio = THREE.MathUtils.clamp(
        Math.sin((fan.spread / 2) * FAN_SPREAD_TILT_GAIN) * 1.6 + profile.fanArch * 0.3,
        0.5,
        0.85,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, tangent, half, fanPlaneRatio,
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 3.3),
        dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, fan.outward, half, LOW_SHELL_CROSS_RATIO,
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 4.7),
        dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw,
      );
      fanLeafCards += 2;
    }
    // ── default 花面壳全量（花身份 Low 保留——观花资产判例草本第二例：橙红
    //    花点 + 密蕾串远读的唯一承载位；**42 位全量**〔vs iris 每苞首位 12/18
    //    的萱草差分：密蕾串身份 + 顶位花位保 lowH 档间轮廓连续〕；High 花卡
    //    同派生位姿零 rng ⇒ Low 双卡 rng 消费仍逐位恒等）──
    if (isDefault) {
      for (const card of baked) {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.flower.vBase, dom.flower.vTip, hwOf(card.root.y));
        flowerCards++;
        if (card.open) bloomOpenCards++;
      }
    }
  } else {
    for (const card of baked) {
      const hw = hwOf(midYOf(card));
      if (card.kind === 'fanLeaf') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw);
        fanLeafCards++;
      } else if (card.kind === 'bract') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.scapeCard.vBase, dom.scapeCard.vTip, hw);
        bractCards++;
      } else {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.flower.vBase, dom.flower.vTip, hw);
        flowerCards++;
        if (card.open) bloomOpenCards++;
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
  //    aLeafRand/aBend 恒 0；foliage 管组空〔count 0——组仍在，D15 免组膨胀〕）──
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
  if (!geometry) throw new Error('程序化资产 asset_herb_hemerocallis 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  // ── canopy 收割兼容簇表（fan 场扁平形态——BroadleafClusterStatsRecord 同构；
  //    跨档/跨卡恒等：fan 场生成不读 preset/档位；registry 行归 3c 合并面）──
  const clusters = fans.map((fan) => ({
    level: 0,
    attachX: fan.origin.x,
    attachY: fan.origin.y,
    attachZ: fan.origin.z,
    cx: fan.origin.x + fan.outward.x * fan.radius * 0.1,
    cy: fan.radius * 0.45, // 拱垂丛质心低置（垂端 tip 丛高 ≈ 0.4×半径带——vs iris 0.5 直立 fan）
    cz: fan.origin.z + fan.outward.z * fan.radius * 0.1,
    radius: fan.radius,
    dirX: fan.outward.x,
    dirY: 0,
    dirZ: fan.outward.z,
  }));

  return {
    geometry,
    stats: {
      tubeTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      fanLeafCards,
      caulineLeafCards,
      bractCards,
      flowerCards,
      bloomOpenCards,
      preset,
      fans: fans.map((f) => ({
        azDeg: THREE.MathUtils.radToDeg(f.az),
        originR: Math.hypot(f.origin.x, f.origin.z),
        spreadDeg: THREE.MathUtils.radToDeg(f.spread),
        radius: f.radius,
      })),
      scapes: scapes.map((s) => ({
        fanIndex: s.fanIndex,
        height: s.height,
        branches: s.branches.length,
        flowers:
          HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractCountMain * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.flowersPerBractMain +
          profile.scape.branchCount * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.bractCountBranch * HEMEROCALLIS_SCAPE_FLOWER_PARAMS.flowersPerBractBranch,
      })),
      clusters,
      totalHeight,
    },
  };
}
