/**
 * runtime/procedural/tree/ophiopogon/ophiopogonGeometry —— 麦冬
 * （*Ophiopogon japonicus* (L.f.) Ker-Gawl.，天门冬科 Asparagaceae〔APG——
 * NC State/iNat 分类链〕/ 百合科 Liliaceae〔FRPS/FOC 系统〕口径分置记档消费
 * 无影响〔萱草 Asphodelaceae/Liliaceae 分置先例〕；沿阶草属首例）CPU 几何
 * 生成器（T015.3 Step 3a，**地被/草本族第三成员——HerbShapeProfile 转正定稿
 * 后纯消费第一例（轻轨 D46 首例消费者：23 字段全锚点零缺口消费 + 三谱位承重
 * ——低出型葶高域〔葶藏叶下，葶顶至多及叶半腰-近叶尖〕+ 裸葶 caulineLeafCount
 * 0 谱位第二例 + 纯总状 branchCount 0 零值谱位第三例 + 微弯 fanArch 0.10-0.25
 * 族内弯垂谱最小端 + 极窄线形叶 aspect 100-120 族内最细端 + 体量最小端
 * 0.15-0.30m）+ 果序统计卡语言位（herb 族果卡线首例 + 跨族果卡线第二例
 * 〔nandina 014.4 开线后首消费者〕——观果资产花不建模〔nandina「花不很
 * showy」同判跨族第二例〕）+ 卡序 default 盛果 ∥ foliage 纯叶（葶系统全链
 * 路由关闭型第三例——观果资产变体）**）。方法 = iris/hemerocallis 方法直接
 * 复制（同族第三例零复制豁免面仅本模块头「麦冬差分」节所列），工具面经
 * shared/ 层消费（D49 #4 禁逐物种复制）：
 * - cardEmit.emitCardSpatial（卡发射——u 语义**全卡种 = 卡内横向 0–1 空间
 *   坐标**〔uPhase=false——观果统计卡零 s_c 锚，合并对账记档见 uv 契约节〕）
 *   + emitShellCardCentered（Low 丛簇壳卡）；
 * - barkEmit.emitBarkDomainTube（葶管——皮域 v ∈ [6.0, 6.97] 逐管归一弧长
 *   原样消费，四域卡组管域锚灌木皮域同址〔D49 #4 禁改写〕）；
 * - treeGeometryMath（UP/jitter/randUnit/posHash——**thinStations 零消费**：
 *   管三档全站点发射〔差分④〕）。
 *
 * ── 麦冬差分（vs iris/hemerocallis——其余全同构复制）────────────────────────
 *  ① **fan 姿态 = 微弯最小端**（fanArch 0.10-0.25 vs iris 0.38 外弯拱 ∥
 *     hemerocallis 0.72-0.90 强下弯拱垂——族内弯垂谱三档不重叠）：arch 曲线
 *     族沿 hemerocallis「展开角 × 拱垂合成映射」实现（微弯端参数——外向 +
 *     垂向联合位移系数均收窄：OUT 0.14 / DOWN 0.36 × hem 0.10/0.52；尖端段
 *     垂向分量微负 ⇒ 近直立上段微弯拱〔「erect arching apically」NC State +
 *     Clemson "erect to arching" + P1 直读〕，涌现丛高折减仅 4-9%×叶长
 *     〔vs 萱草 35-45%——叶顶 ≈ 包络高：叶长 0.90-1.30 × h 近直立读向〕）；
 *     fanSpread → 叶轴倾角映射增益 0.45 探针定档（**vs iris 0.32 / hem 0.16
 *     ——密丛窄角扇 22-80° 的等径 w/h 回路**：窄扇〔±11-40°〕× 真比例长叶
 *     〔0.9-1.3×h〕下，涌现 w/h ≈ 0.9-1.1 等径主锚需要外伸角直取近全值；
 *     探针核涌现带〔Step 3a 2026-10-24〕）。
 *  ② **葶系统 = 低出型 + 裸葶 + 纯总状最简拓扑**：葶高 0.30-0.80×h（葶藏叶
 *     下——葶顶至多及叶半腰-近叶尖，整株包络顶恒为叶丛顶；FRPS「通常比叶
 *     短得多」+ NC State "hidden in foliage" 三源）；侧枝 0（branchT = []
 *     ——「总状花序」FRPS = "reduced panicle" FOC 表述分置消费读向 = 缩短
 *     总状相：单轴无侧枝，零值谱位第三例）；茎生叶 0（caulineLeafT = []
 *     ——裸葶，hemerocallis 零值谱位第二例；两循环零迭代零 rng）；葶管
 *     radial 4 × segs 3 = **族内最简管拓扑**（24 tri/管——1-2mm 径短管藏叶
 *     下无近景圆度消费，体量最小端缩档）。
 *  ③ **葶顶果序段 + 果位（序级统计果卡——herb 族果卡线首例）**：葶顶部
 *     t 0.75-1.0 段 = 总状轴区（典型葶 ~0.12m 顶部 ~3cm ⊂ 「总状花序长 2-5
 *     厘米」[1][3]）；苞片 4/葶（披针形 5-8mm 绝对尺度——葶系统卡沿族惯例）
 *     自果序段位序均布（零 rng 确定性 t 位）；**果位自苞片位按每苞 2 果位序
 *     确定性展开（零 rng——「花单生或成对着生于苞片腋内」[1][3] 总状
 *     sequential 的工程位，iris 蝎尾聚伞 / hemerocallis 蝶旋聚伞位序同构）**
 *     = 8 果位/葶 × 5 葶 = **40 果位/丛簇**；果卡 = 卡心居中方卡 0.009m
 *     （果径主锚 0.0075 + billboard 余量 0.0015——冻结接口 1），果面法线 =
 *     外向水平基 × **俯垂 60°**（fruitNodAngle——「花梗常下弯」FRPS 属级 =
 *     "usually nodding" FOC/NC State 俯垂三源直证的果位推演；果位低垂藏叶
 *     下不高于叶面）；**果序无人口门**（浆果宿存非一日花——vs 萱草开/蕾
 *     二态门：全果位恒挂〔盛果单帧态承诺〕，无 bloomOpenCount 位——几何侧
 *     零门零分支）。
 *  ④ **LOD 三档派生同流（档位只改发射——同 rng 流/轮廓体量连续）**：
 *     High = 全结构（缺省档 400）；Mid = **非果卡奇偶位掩码 + 果卡 40 全量**
 *     （观果资产判例——iris/hem「花卡不掩码」的果侧同构：蓝果点层 = 观果
 *     身份 Mid 延续）+ **管拓扑不降**（iris 同判「Mid 管不降」——radial 4
 *     已是最简圆度下限 + 5 管 × 24 = 120 占比 30% 非主导，降管省面 40 ≪
 *     观感损失；Mid default 300 **结构性越 Mid 下界 400**——细卡构型〔小
 *     体量 + 极窄叶 + 最简管拓扑〕真实面数需求低，bandPolicy 按卡分
 *     measured-only 记档〔Step 1 预授权沿 foliage 先例——profile 模块头
 *     LOD 节〕）；Low = per fan 交叉双竖壳卡（族 Low 语言复制）+ **管系统
 *     full 站点发射**（**vs iris/hem Low 隔站抽稀的麦冬差分记档**：5 短管
 *     × 24 tri 的隔站抽稀仅省 40 tri〔4 站 → 3 站〕却破最简拓扑剪影连续
 *     ——族先例省面 64-400+ tri 的量级比不成立；Low default 152 ⊂ 草本带
 *     [130, 300] 带内）+ **果面壳不烘焙**（**判定制：果点 7.5mm @ Low 视距
 *     亚像素**——nandina 5-8mm 统计档同构零承诺；观果远读身份由 3c
 *     crownBlossom 冠色行承载〔蓝果 × 深绿远距混相〕，几何侧 Low 零果卡）
 *     ——default Low = 管 120 + 叶壳 32 = 152 与 foliage Low = 32 仍互异
 *     （管组人口差——葶管 only 的 Low 侧身份轴）。
 *
 * ── 双卡分源 rng 消费恒等（ophiopogonShapeProfile 模块头设计①②③④的几何
 *    实现，模块级承诺——「葶系统全链路由关闭型」第三例〔iris/hemerocallis
 *    同构〕）──
 *   ① 丛簇骨架（fan 位/fan 内叶位/葶位/苞片位/果位候选）生成全程不读
 *      preset——两卡源逐位同流（同 seed 同骨架；foliage 管组空〔葶系统全链
 *      关闭〕——骨架 rng 流恒等以闭包计数锁）；裸葶 + 纯总状 ⇒ 茎生叶/侧枝
 *      两循环零迭代零 rng（count 0 谱位的消费侧实现）；
 *   ② 葶分配零 rng（scape k → fan[(k×3) % 8]——**麦冬差分：族算式 stride 2
 *      在 8 fan 域 mod 8 回卷碰撞〔5×2=10 ≡ 0 ⇒ 葶 0/4 同基点〕⇒ 错位步进
 *      取互素 3 ⇒ 五葶全异地绑定 [0,3,6,1,4]；rank 错位零 rng 语义保持〕）
 *      + 果位零 rng 派生（自苞片位位序 + posHash）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管 +
 *      苞片卡 + 40 果位 → 钴蓝果点卡〔序级统计卡〕）；foliage = **葶系统全链
 *      路由关闭**（fan 叶卡 80 恒全——常绿叶丛为持存结构，营养株/幼丛/非果
 *      期叶毯读向；葶系统候选足额生成消费 rng 后不进 buffer）；对账不变量：
 *      **default.卡面 140 = foliage.卡面 80 + 葶系统卡面 60（苞片 20 + 果 40）
 *      ——结构性差分账目**（双卡几何互异；总面 400 vs 160 互异型）；
 *      preset 维零 profile 字段（HerbShapeProfile schema 封闭）。
 *
 * ── uv 契约（冻结接口 2——四域卡组：阈值 3.0/6.0/7.0 族先例同构；管域锚在
 *    [6.0, 6.97] 灌木皮域同址〔D49 #4 禁复制禁改写〕，四域单调可分：v < 3 ⇔
 *    fan 叶卡 / 3 ≤ v < 6 ⇔ 葶系统卡〔苞片〕/ 6 ≤ v < 7 ⇔ 葶管 / v ≥ 7 ⇔
 *    果卡〔观果资产的第四域= 果，iris/hem 花卡域同位〕；3b 材质按组域门控，
 *    深度材质可纯 v 域路由）──
 *   - fan 叶域 v ∈ [0.0, 2.97]（卡根〔叶基〕0.0 → 卡尖 2.97）：u = 卡内横向
 *     0–1 空间坐标（族级跨族契约）；
 *   - 葶系统卡域 v ∈ [3.0, 5.95]（苞片卡——裸葶无茎生叶卡，本域仅苞片单卡
 *     种〔hemerocallis 同构〕）：u = 横向 0–1；
 *   - 葶管域 v ∈ [6.0, 6.97]（emitBarkDomainTube 原生）：葶绿归 3b 域色；
 *   - 果卡域 v ∈ [7.0, 9.95]：u = 卡内横向 0–1 空间坐标（**观果统计卡零
 *     s_c 锚——3a/3b 合并对账记档**：族先例第四域 s_c 锚的存在理由 = 朵级
 *     真比例花卡的材质 SDF 重建链〔014.10R fSpread 重建轴〕，麦冬果卡 =
 *     序级统计卡无重建链 ⇒ 卡内坐标即消费面〔3b ophFruitAlpha 卡内盘 SDF
 *     对齐——本侧 u 语义与 3b 冻结设计一致；「全卡种 u = 卡内坐标」= 本资产
 *     的 014.10R 锚定语义整类 absence，3b 模块头同款记档〕）；
 *   - aLeafRand = 逐卡变奏宿主（fan 叶/苞片 ∈ [0,1) rng；**果卡 = posHash
 *     逐卡 [0,1)〔零 rng——同果深浅双谱统计的 3b 消费面，Low 壳卡 posHash
 *     cardRand 族先例同构〕**；管组恒 0）；aBend 卡内根→尖非降；aSeed =
 *     实例级（Runtime 注入）。
 *
 * ── 拓扑预算（ophiopogonShapeProfile 模块头算术摘要——本模块 + Structure/
 *    Lod 分件快照锁；结构性上限 = 实测值：全结构位无存活过滤）──
 *   fan 叶卡 = fanCount 8 × fanLeafCount 10 = **80**（真比例细线形叶卡
 *   ——fan 即结构，无密度采样无存活映射）；
 *   葶系统 = scapeCount 5 × [葶管 1 + 苞片卡 4 + 果 2×4 = 8]（branchCount 0
 *   + caulineLeafCount 0——葶最简拓扑零侧枝零茎生叶）= 葶管 5 + 苞片卡 20
 *   + 果 40；
 *   全丛簇账目 = **卡面 140（fan 叶 80 + 苞片 20 + 果 40）+ 管 5**（radial
 *   4 × segs 3 × 2 = 24 tri/管；葶基贴地无底盖记档）；
 *   **High default = 280 + 120 = 400 tri**（⊂ 草本带 High ≤ 2000——果卡
 *   单卡口径：序级统计卡不拆层）；
 *   **Mid default = 180 + 120 = 300**（fan 40 掩码 + 苞片 10 掩码 + 果 40
 *   全量 ×2 + 管 120——**结构性越 Mid 下界 400，measured-only 记档**）；
 *   **Low default = 32 + 120 = 152 ⊂ [130, 300]**（叶壳 8×2×2 + 管 full
 *   站点 120——果面壳不烘焙〔亚像素判定制〕）；
 *   foliage = **160 / 80 / 32**（fan 叶卡 only 三档——结构性越 Mid/Low 下界
 *   measured-only 记档〔iris 70/40/20 ∥ hem 126/70/28 同型第三例〕）。
 *
 * 确定性纪律（家族纪律沿用）：全部 rng 消费为无条件固定次数——**2 全株 +
 *   fanCount 8×3 + 8×10 逐叶 5 + 葶 5×[1 葶高 + 2×segs 3 游走 + 侧枝 0×
 *   (3+2×segs+6) + 茎生叶 0×6 + 苞片 4×6] = 2 + 24 + 400 + 5×31 = 每丛簇
 *   581 次**（slot-0 48 组合真流闭包实测锁——任何条件跳过消费都违约；裸葶/
 *   纯总状零值谱位 = 循环零迭代零消费）；葶分配/果位派生/俯垂角/壳卡身份全
 *   零 rng；档间/preset 间省略发射不省略消费。原点 = 底部中心（minY 精确
 *   = 0）；每次调用 new 全部 geometry；变体 jitter 不进 build（Runtime 烘焙
 *   域）。
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用）；不修改
 *      ophiopogonShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律）；
 *      花不建模（三判据否决——nandina 同判跨族第二例）、块根/短缩茎/地下
 *      走茎（地下不可见——丛簇扩展机制以 fanCount + fanBaseRadius 承载，
 *      iris 根状茎同判）、花序轴扁平（单源 [9]——圆截面管工程近似藏叶下
 *      不可近读）、外果皮早裂/果熟度绿端（发育过程态非盛果主语境——色锚
 *      表裁定）、'Nana' 矮型/彩叶品种/山麦冬属（域外记档归族门变体线）
 *      ——均见 profile 模块头。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { OPHIOPOGON_FRUIT_PARAMS, OPHIOPOGON_SLOT0_PROFILE } from './ophiopogonShapeProfile';
import type { OphiopogonCardPresetId } from './ophiopogonShapeProfile';
import type { HerbShapeProfile } from '../herb/herbShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, posHash } from '../shared/treeGeometryMath';
import { emitBarkDomainTube } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 1：果卡宽米制导出（3b 材质横向归一分母单源——DAG：单源在本
//    文件、3b import 消费禁双写禁硬编码；值 = 果径主锚 0.0075m〔「种子球形，
//    直径 7-8 毫米」FRPS [1] ＝ "Seeds globose, 7-8 mm in diam." FOC [3] 双源
//    中位〕+ 0.0015m billboard 余量〔iris 0.10+0.02 / hem 0.105+0.02 同构
//    算术的 20% 档〕）──

/** 果卡宽（米，单值）：序级统计卡近 1:1 直绘 + billboard 余量——方卡
 *  0.009 × 0.009（果径半径 ~3.75mm ⊂ ±4.5mm 卡半幅；OPHIOPOGON_FRUIT_
 *  PARAMS.fruitDiameter 主锚 0.0075 + 0.0015 = 0.009；3b 横向重建
 *  s = dot(position, normalize(cross(UP, 果面法线)))/本值 的归一分母 import
 *  消费——iris IRIS_FLOWER_CARD_W_MID 同型 DAG） */
const OPHIOPOGON_FRUIT_CARD_W = 0.009;

/** 果卡宽米制冻结导出（Step 3a/3b 冻结接口 1——派遣简报冻结名；3b import
 *  对账） */
export const OPHIOPOGON_FRUIT_CARD_W_MID = OPHIOPOGON_FRUIT_CARD_W;

// ── 冻结接口 2：四域卡组 v 域分配常量导出（3b 材质按组域门控的单源——
//    域阈值 3.0 / 6.0 / 7.0 族先例同构；管域 [6.0, 6.97] = shared barkEmit
//    皮域原生同址〔D49 #4 禁改写〕；第四域 = 果卡域〔iris/hem 花卡域同位
//    ——观果资产差分记档〕）──

/** 四域卡组 v 域分配（fan 叶卡 ∥ 葶系统卡〔苞片〕∥ 葶管 ∥ 果卡） */
export interface OphiopogonCardVDomains {
  /** fan 叶域 [vBase, vTip]（u = 横向 0–1 空间坐标） */
  fanLeaf: { vBase: number; vTip: number };
  /** 葶系统卡域（苞片单卡种——裸葶无茎生叶；u = 横向 0–1 空间坐标） */
  scapeCard: { vBase: number; vTip: number };
  /** 葶管域（emitBarkDomainTube 原生 [6.0, 6.97]——逐管归一弧长） */
  tube: { vBase: number; vTip: number };
  /** 果卡域（u = 卡内横向 0–1 空间坐标——**零 s_c 锚**：观果统计卡无朵级
   *  重建链，卡内坐标即 3b 消费面〔合并对账记档——见模块头 uv 契约节〕） */
  fruit: { vBase: number; vTip: number };
}

/** 四域卡组 v 域常量（冻结导出——3b 材质域门控单源；全网格 v 单调可分：
 *  v < 3 ⇔ fan 叶 / 3≤v<6 ⇔ 葶系统卡 / 6≤v<7 ⇔ 葶管 / v≥7 ⇔ 果卡） */
export const OPHIOPOGON_CARD_V_DOMAINS: OphiopogonCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  fruit: { vBase: 7.0, vTip: 9.95 },
};

// ── fan 姿态常量（工程设定——麦冬差分①「微弯最小端」的曲线族实现〔沿
//    hemerocallis 曲线族、微弯端参数〕；结构常数槽间恒等）──

/** fan 内叶角抖动（±rad——equitant 套迭叶列的自然不齐位；每叶恰 1 次 rng） */
const FAN_LEAF_AZ_JITTER = 0.06;
/** 叶宽轴滚转带（±rad——套迭 2 列出面配额收敛带；每叶恰 1 次 rng） */
const FAN_LEAF_ROLL_BAND = 0.3;
/** **fanSpread → 叶轴倾角映射增益（工程定档——麦冬 0.62 探针定档
 *  〔Step 3a 2026-10-24：涌现 w/h 全槽 [0.585, 1.180] ⊂ 族带 [0.53, 1.235]
 *  的取档〕）**：密丛窄角扇（全槽 22-80° = 族内最窄带）×
 *  真比例长叶（0.90-1.30×h）下涌现 w/h 回归等径主锚带（NC State
 *  H×W 双带同值 [9]——slot-0 锚 0.77 / 疏密轴全槽 0.59-1.18）——窄扇的
 *  角域小，外伸角需直取近全值（vs hem 0.16 密叶丛直立主轴 / iris 0.32
 *  开展剑扇的中庸档）；回调归本常数不归 profile 域（fanSpread 绝对值本为
 *  工程定档 Unknown 类——iris 同判） */
const FAN_SPREAD_TILT_GAIN = 0.62;
/** **拱垂段外向分量系数（×fanArch×叶长——微弯端：hem 0.10 的微弯改写
 *  〔等径丛的外向预算小〕；确定性零 rng） */
const FAN_ARCH_OUT_GAIN = 0.14;
/** **拱垂段垂向分量系数（×fanArch×叶长——「上段微弯拱」[9][11]+P1 的
 *  微弯端：尖端段方向垂向分量微负 ⇒ tip.y = cosθ·L − 0.36×fanArch×L
 *  （fanArch 0.10-0.25 ⇒ 折减 4-9%×叶长——vs hem 0.52 强下弯折减
 *  35-45%：叶顶 ≈ 包络高的近直立读向）；确定性零 rng） */
const FAN_ARCH_DOWN_GAIN = 0.36;
/** fan 基盘散布的近心密集因子（originR = fanBaseRadius×h×(0.15 + 0.85×rng)
 *  ——走茎成垫密丛读向；每 fan 恰 1 次 rng） */
const FAN_ORIGIN_NEAR = 0.15;
/** 丛形方位抖动消费系数（clumpAsymmetry × 0.88——沿族先例量级） */
const FAN_AZ_GAIN = 0.88;

// ── 花葶结构常量（工程设定——低出短葶的工程侧；裸葶 = profile
//    caulineLeafCount 0 + 纯总状 = branchCount 0〔两循环零迭代零 rng——
//    零值谱位第二/第三例的消费侧实现〕）──

/** 葶轴自铅垂外倾角（度——自 fan 基点近铅垂抽出、沿 fan 外向微倾的确定性
 *  常量〔零 rng——游走提供有机变化〕；「低出葶藏叶下」的直立单轴工程档） */
const SCAPE_LEAN_DEG = 4;
/** 葶轴游走幅度（randUnit × 此值——光滑单轴小幅游走；每段 2 次 rng） */
const SCAPE_WANDER = 0.05;
/** 葶管顶径锥度（基径 → 顶径比例——细圆截面单轴线性收分） */
const SCAPE_TUBE_TAPER = 0.72;

// ── 苞片姿态常量（披针形小苞 5-8mm——绝对尺度域 OPHIOPOGON_FRUIT_PARAMS；
//    姿态沿族惯例：沿宿主轴上伸外张 + 方位抖动 + 滚转）──

const BRACT_AZ_JITTER = 0.7;
const BRACT_TILT_MIN_DEG = 22;
const BRACT_TILT_SPAN_DEG = 28;
/** 绿苞卡宽轴滚转带（fan 叶带同档——散生位） */
const SCAPE_CARD_ROLL_BAND = 0.35;
/** 苞片尖端外张位移系数（×苞长——小苞上伸外张尖端侧；零 rng） */
const BRACT_TIP_OUT = 0.15;

// ── 果位派生常量（零 rng——总状苞腋位序 + 近梗下垂偏移 + 俯垂果面）──

/** 果位自苞片位派生盐（posHash 分通道——方位微变；俯垂角 = profile
 *  fruitNodAngle 常量不派生） */
const FRUIT_AZ_SALT = 11.3;
/** 果卡逐卡变奏盐（posHash——aLeafRand 果卡宿主 ∈ [0,1)：零 rng 派生
 *  〔Low 壳卡 posHash cardRand 族先例同构〕；3b 同果深浅双谱统计消费面） */
const FRUIT_RAND_SALT = 7.9;
/** 果位下垂偏移的垂向系数（×pedicel——「花梗常下弯」[2] 俯垂三源直证的
 *  果位侧：果位自苞腋外移后下垂；零 rng 确定性） */
const FRUIT_PEDICEL_DOWN = 0.55;
/** 果位逐果位序外移步进（×pedicel——成对着生「对」的位序分离；零 rng） */
const FRUIT_PEDICEL_STEP = 0.25;

// ── Low 壳卡常量 ──

/** Low fan 壳卡卡高系数（×fan 真包络半径〔自基点最远叶尖〕——emitShell
 *  CardCentered 卡高 = half ⇒ 卡跨 ≈ [−0.05r, +0.96r] ≈ High 叶顶带〔微弯
 *  近直立丛的 3D 包络半径 ≈ 叶长 ≈ 丛高〕——不涨出 High bbox〔族先例
 *  同律：档间 Y 轮廓连续〕） */
const LOW_SHELL_HALF_GAIN = 1.05;
/** Low fan 壳卡竖向居中锚位（×卡高） */
const LOW_SHELL_CENTER = 0.46;
/** Low fan 壳卡 fan 平面位宽幅系数（×fan 水平外沿 hx——**麦冬差分④：
 *  宽基 = fan 真实水平外沿非 3D 包络半径的固定比例**——近直立窄扇〔aspect
 *  100-120 细线叶〕的水平剪影 ≪ 3D 半径，固定比例壳〔族常数 0.42-0.85〕
 *  在窄丛槽涨出 High 宽 2×+〔探针实测 lowW 达 2.19〕；hx 基壳 = 扇形竖
 *  剪影的真宽度 ± 少量余量〕） */
const LOW_SHELL_PLANE_GAIN = 1.4;
/** Low fan 壳卡正交位宽幅下限（×fan 3D 包络半径——正交位体量壳的窄丛
 *  地板：全 hx 基则正交壳退化成细棍；下限保体量读向） */
const LOW_SHELL_CROSS_FLOOR = 0.2;
/** Low fan 壳卡正交位宽幅系数（×hx——正交位宽轴 = fan 外向 ⇒ 承径向外沿
 *  〔plane 位宽轴 = 切向〕：吞并本 fan 叶外伸代表域 ⇒ 低档不窄于 High 宽
 *  〔档间轮廓连续〕） */
const LOW_SHELL_CROSS_GAIN = 1.25;

// ── LOD 发射计划（档位只改「发射」——候选生成/rng 消费对全档照常；
//   麦冬差分④：Mid 管不降〔iris 同判〕+ Low 管全站点 + 果面壳不烘焙）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/fan/叶位/葶系统决策 */
interface OphiopogonLodPlan {
  /** 非果卡奇偶位掩码（Mid：j % 2 < 1 + 果卡 40 全量〔观果资产判例——
   *  iris/hem「花卡不掩码」的果侧同构〕；High/Low false〔Low 走壳卡模式
   *  不烘焙簇内卡〕） */
  cardMask: boolean;
  /** Low 壳卡模式：fan 交叉双竖壳；簇内卡不烘焙（候选照常生成）——**果
   *  面壳不烘焙**（果点 7.5mm @ Low 视距亚像素判定制——观果远读身份归
   *  3c crownBlossom 冠色行承载） */
  shellCards: boolean;
}

function lodPlanFor(level: ProceduralLevel): OphiopogonLodPlan {
  if (level === 'high') {
    return { cardMask: false, shellCards: false };
  }
  if (level === 'mid') {
    return { cardMask: true, shellCards: false };
  }
  return { cardMask: false, shellCards: true };
}

// ── 中间记录（两段式烘焙：先收集位姿 + rng 值，Y 域权重后烘焙）──

/** 卡位姿记录（fan 叶/苞片/果共用——烘焙阶段按 kind 路由 v 域与 u 语义；
 *  裸葶无茎生叶卡位〔caulineLeafCount 0 谱位〕） */
interface OphiopogonCardPlacement {
  kind: 'fanLeaf' | 'bract' | 'fruit';
  /** 根边中点（fan 叶/苞片 = 卡根；**果 = 卡心**〔居中卡〕） */
  root: THREE.Vector3;
  /** 卡长轴单位向（根 → 尖；果卡 = 面内上向长轴 l） */
  dir: THREE.Vector3;
  /** 卡宽轴单位向（已滚转；果卡 = 右手基水平宽轴 w） */
  side: THREE.Vector3;
  /** 卡面法线 */
  normal: THREE.Vector3;
  /** 卡宽（米——果卡 = OPHIOPOGON_FRUIT_CARD_W_MID） */
  width: number;
  /** 卡长（米） */
  length: number;
  /** 逐卡变奏（fan 叶/苞片 ∈ [0,1) rng；果卡 = posHash [0,1) 零 rng 派生） */
  rand: number;
  /** 尖端位移向（fan 叶 = 拱垂段〔out·kx − UP·ky 联合〕/ 苞片 = 外张；果零向量） */
  arch: THREE.Vector3;
  /** 卡序（fan 内叶序 j / 葶内苞片位序——Mid 奇偶位掩码位；果 = bractTag×10+k） */
  ordinal: number;
}

/** fan 记录（结构账目 + canopy 收割兼容簇表派生基） */
interface OphiopogonFanRecord {
  /** fan 方位角（rad） */
  az: number;
  origin: THREE.Vector3;
  /** fan 展开角（rad——域抽样涌现值） */
  spread: number;
  /** fan 包络半径（自 fan 基点最远叶尖——微弯近直立丛的真包络：canopy 簇表
   *  半径 + Low 壳卡半幅的派生基） */
  radius: number;
  /** fan 水平外沿（自 fan 基点最远叶尖的水平距离——近直立窄扇的真实水平
   *  剪影宽；Low 壳卡宽幅基〔麦冬差分④：宽基 = hx 非 3D 半径固定比例〕） */
  hx: number;
  /** fan 外向单位向（簇 dir 源） */
  outward: THREE.Vector3;
}

/** 葶记录（结构账目断言面 + 管发射数据位） */
interface OphiopogonScapeRecord {
  /** 所属 fan 索引（rank 错位确定性选取——零 rng） */
  fanIndex: number;
  /** 涌现葶高（米） */
  height: number;
  /** 葶管站点/半径序列（发射位——跨档同源） */
  points: THREE.Vector3[];
  radii: number[];
}

/** 生成结果：合并几何（恰 2 组：管 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface OphiopogonGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 管组（组 0）三角数——葶管（branchCount 0 无侧枝管）；foliage 恒 0
     *  ——葶系统全链关闭、管组空 count 0 组仍在 D15） */
    tubeTriangles: number;
    /** fan 叶卡账（Low 壳卡归账 fan 域壳卡） */
    fanLeafCards: number;
    /** 茎生叶卡账（**裸葶恒 0**——caulineLeafCount 0 谱位的账目面） */
    caulineLeafCards: number;
    /** 苞片卡账（果序段位序 4/葶） */
    bractCards: number;
    /** 果卡账（1 卡 = 1 果位；全果位恒挂〔盛果单帧态——无人口门〕；
     *  foliage 恒 0〔结构性保证〕；Low 恒 0〔亚像素判定制〕） */
    fruitCards: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: OphiopogonCardPresetId;
    /** fan 结构账（方位/基点半径/展开角/包络半径） */
    fans: { azDeg: number; originR: number; spreadDeg: number; radius: number }[];
    /** 葶结构账（fan 绑定/葶高/侧枝数〔恒 0——纯总状〕/果数——果数 = 着果
     *  公式结构计数） */
    scapes: { fanIndex: number; height: number; branches: number; fruits: number }[];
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
 * 叶/苞片卡位姿构造（iris/hem swordCardOf 同构 + 微弯拱垂差分①；细线形
 * 叶形语言归 3b SDF 域）：根边坐宿主基点、叶轴自铅垂展开 tiltDeg（fan 叶 =
 * fan 平面内叶角）、方位 az、宽轴滚转 roll；**尖端位移向量（微弯拱垂/外张）
 * 折入卡框**——纯重参数化：顶点位置与「dir·L + arch」逐位相同（弦向
 * dirChord = 卡根→卡尖实际弦），但卡平面法线 = 实际四边形面（side × 弦向）
 * ⇒ winding·normal = +1 严格成立（014.10 修复轮右手基惯例）+ 法线属性与
 * 渲染面一致（hemerocallis 同律）。卡长 = 弦长（真比例弦长口径——叶尖锚定
 * 逐位不变；弧拱鼓出弦外的叶身弯曲归 3b SDF 域内画弯）。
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
  kind: OphiopogonCardPlacement['kind'],
): OphiopogonCardPlacement {
  const h = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const dir = UP.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(h, Math.sin(tilt)).normalize();
  const tipVec = dir.clone().multiplyScalar(length).add(archVec); // 卡根→卡尖弦向量（含微弯拱垂/外张位移）
  const chord = tipVec.length();
  const dirChord = chord > 1e-9 ? tipVec.multiplyScalar(1 / chord) : dir;
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dirChord, roll).normalize();
  const normal = side.clone().cross(dirChord).normalize();
  return { kind, root, dir: dirChord, side, normal, width, length: chord, rand, arch: new THREE.Vector3(0, 0, 0), ordinal };
}

/**
 * 果位派生（**零 rng 确定性函数**——总状苞腋 sequential 位序的工程位
 * 〔「花单生或成对着生于苞片腋内」[1][3]——iris rhipidia / hem 蝶旋聚伞
 * 位序同构第三例〕；High 烘焙卡唯一消费面〔Low 果面壳不烘焙——判定制〕）：
 * - 每苞 k = 0…n−1 位：果心（= 卡心）= 苞片根 + 外向 hF×(pedicel×(0.8 +
 *   0.25k))（果梗 3-4mm 域内的位序外移——成对着生的「对」分离）+ UP×
 *   (−pedicel×(0.55 + 0.1k))（**下弯果梗的果位下垂侧**——「花梗常下弯」
 *   [2] ＝ "usually nodding" [3][4][9] 俯垂三源直证的果位推演：果位低垂
 *   藏叶下不高于叶面 [9]+P4）；
 * - 方位 = 苞片根方位 + 0.8 + k×2.1 + posHash 微变（±0.3 rad——果位散布
 *   确定性散列，零 rng——族常量同构）；
 * - 果面法线 axis = 外向水平基 × **俯垂 fruitNodAngle 60°**（profile 常量
 *   ——下弯强端工程档；零 rng 不派生）；宽轴 w = (axis.z, 0, −axis.x)
 *   右手基水平宽轴、长轴 l = axis×w（面内上向——v 根→尖语义；
 *   winding·normal = +1 同律）；
 * - u = 卡内横向 0–1 空间坐标（**零 s_c 锚**——观果统计卡无朵级重建链：
 *  014.10R 锚定语义整类 absence，卡内坐标即 3b ophFruitAlpha 消费面——
 *  合并对账记档见模块头 uv 契约节）；aLeafRand = posHash 逐卡 [0,1)
 *  （FRUIT_RAND_SALT——3b 同果深浅双谱统计宿主；零 rng）；
 * - ordinal = bractTag×10 + k（bractTag 全丛簇唯一——跨葶不碰撞）。
 * **果序无人口门**：全果位恒挂（浆果宿存非一日花——vs 萱草开/蕾二态门；
 * 本函数零分支零路由——盛果单帧态承诺的几何侧）。
 */
function deriveFruitPlacements(
  bractRoot: THREE.Vector3,
  count: number,
  out: OphiopogonCardPlacement[],
  bractTag: number,
): void {
  const pedicel = OPHIOPOGON_FRUIT_PARAMS.pedicelLength;
  const nod = THREE.MathUtils.degToRad(OPHIOPOGON_FRUIT_PARAMS.fruitNodAngle);
  const hostAz = Math.atan2(bractRoot.z, bractRoot.x);
  for (let k = 0; k < count; k++) {
    const azSeed = posHash(bractRoot.x, bractRoot.y, bractRoot.z, FRUIT_AZ_SALT + bractTag * 1.7 + k * 0.9);
    const azF = hostAz + 0.8 + k * 2.1 + (azSeed - 0.5) * 0.6;
    const hF = new THREE.Vector3(Math.cos(azF), 0, Math.sin(azF));
    const pos = bractRoot
      .clone()
      .addScaledVector(hF, pedicel * (0.8 + FRUIT_PEDICEL_STEP * k))
      .addScaledVector(UP, -pedicel * (FRUIT_PEDICEL_DOWN + 0.1 * k));
    const axis = hF.clone().multiplyScalar(Math.cos(nod)).addScaledVector(UP, -Math.sin(nod)).normalize();
    const w = new THREE.Vector3(axis.z, 0, -axis.x).normalize();
    const l = axis.clone().cross(w).normalize();
    out.push({
      kind: 'fruit',
      root: pos, // 卡心（居中卡——bakeCard 果卡分支先下移半幅）
      dir: l,
      side: w,
      normal: axis,
      width: OPHIOPOGON_FRUIT_CARD_W_MID,
      length: OPHIOPOGON_FRUIT_CARD_W_MID,
      rand: posHash(pos.x, pos.y, pos.z, FRUIT_RAND_SALT + bractTag * 0.37 + k * 0.11), // 逐卡变奏 ∈ [0,1)（posHash 零 rng——3b 双谱统计宿主）
      arch: new THREE.Vector3(0, 0, 0),
      ordinal: bractTag * 10 + k,
    });
  }
}

/** 卡烘焙（emitCardSpatial 顶点流——u 语义**全卡种 = 横向 0–1 空间坐标**
 *  〔uPhase=false——观果统计卡零 s_c 锚，合并对账记档：014.10R 锚定语义
 *  整类 absence〕；果卡 root = 卡心 ⇒ 根边先沿长轴下移半幅（居中卡）；
 *  hw = 冠内高度权重（aBend 家族公式消费） */
function bakeCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  randArr: number[],
  bend: number[],
  card: OphiopogonCardPlacement,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const half = card.width / 2;
  const rootEdge =
    card.kind === 'fruit' ? card.root.clone().addScaledVector(card.dir, -card.length / 2) : card.root;
  const r0 = rootEdge.clone().addScaledVector(card.side, -half);
  const r1 = rootEdge.clone().addScaledVector(card.side, half);
  const t0 = r0.clone().addScaledVector(card.dir, card.length).add(card.arch);
  const t1 = r1.clone().addScaledVector(card.dir, card.length).add(card.arch);
  emitCardSpatial(
    pos, nrm, uv, randArr, bend, r0, r1, t0, t1, card.normal, card.rand,
    false, vBase, vTip, hw,
  );
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 +
 * 账目。拓扑：**根状茎丛簇 = fan 发射 → fan 内细线形叶卡窄角扇形排布〔微弯
 * 拱垂映射——差分①〕→ 葶 rank 错位选取 → 葶管/苞片/果位候选全量生成（不读
 * preset——rng 恒等设计①；裸葶零茎生叶 + 纯总状零侧枝：两循环零迭代零
 * rng）→ preset 消费后映射（default 葶系统全链保留 ∥ foliage 葶系统全链
 * 关闭——设计③）→ LOD 发射计划（档位只改发射）→ 两段式卡烘焙（Y 域权重）
 * → minY 贴地**。profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷
 * 路径）；level 缺省 'high'；preset 缺省 'default'（**preset 只进消费后
 * 映射，rng 消费次数与 preset 无关**——ophiopogonShapeProfile 模块头
 * 设计①②③④）。
 */
export function buildOphiopogonGeometry(
  rng: () => number,
  profile: HerbShapeProfile = OPHIOPOGON_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: OphiopogonCardPresetId = 'default',
): OphiopogonGeometryResult {
  const lod = lodPlanFor(level);
  const isDefault = preset === 'default';
  /** default = 葶系统全链发射；foliage = 全链关闭（候选照常生成——rng 恒等） */
  const emitScapeSystem = isDefault;
  const tubeRadial = profile.scape.radial;

  const tube: BarkSink = { pos: [], nrm: [], uv: [] };
  const placements: OphiopogonCardPlacement[] = [];
  const fans: OphiopogonFanRecord[] = [];
  const scapes: OphiopogonScapeRecord[] = [];
  const segs = profile.scape.segs;

  // ── 全株形态参数（heightDomain 域 + 基相——各 1 次 rng）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!;
  const phase0 = rng() * Math.PI * 2;

  // ── fan 发射（走茎成垫密丛：方位均分 + asymmetry 抖动 + 基盘圆域散布）──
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
      // 叶轴倾角（面内展开段——密丛窄角扇的等径外伸侧）+ 微弯拱垂段（曲线族
      // 微弯端：外向 + 垂向联合位移——尖端段方向垂向分量微负 ⇒ 近直立上段
      // 微弯拱；零 rng）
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
    // fan 包络半径 = 自 fan 基点最远叶尖（3D 真包络——近直立微弯丛的半径 ≈
    // 叶长；canopy 簇表半径 + Low 壳卡半幅的派生基；跨档恒等）；水平外沿
    // hx = 同叶尖集的水平距离极值（近直立窄扇的真实剪影宽——Low 壳宽幅基）
    let radius = 0.02;
    let hx = 0.01;
    for (const t of leafTips) {
      radius = Math.max(radius, t.distanceTo(origin));
      hx = Math.max(hx, Math.hypot(t.x - origin.x, t.z - origin.z));
    }
    fans.push({ az, origin, spread, radius, hx, outward: outward.clone() });
  }

  // ── 葶系统（scapeCount 支——rank 错位确定性选取 fan；候选生成不读 preset；
  //    裸葶：caulineLeafCount 0 ⇒ 茎生叶循环零迭代零 rng；纯总状：
  //    branchCount 0 ⇒ 侧枝循环零迭代零 rng——葶最简拓扑 = 短管 + 顶部果序段）──
  // **麦冬差分记档（葶分配 stride）**：族算式 stride = ⌊fanCount/scapeCount⌋+1
  // = 2 在 8 fan 域 mod 8 回卷碰撞（5×2=10 ≡ 0 ⇒ 葶 0/4 同基点 + 半数 fan
  // 零葶宿主——iris/hem 的 7 fan 素数域无此碰撞）⇒ 错位步进取 **3**（与
  // fanCount 8 互素 ⇒ 五葶全异地绑定 [0,3,6,1,4]——走茎成垫密丛的果层均匀
  // 散布读向；rank 错位零 rng 语义保持，绑定唯一性补强）
  for (let s = 0; s < profile.scape.scapeCount; s++) {
    const fanIndex = (s * 3) % profile.fanCount; // rank 错位选取（stride 3 互素——零 rng）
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
    const pointAt = (t: number): THREE.Vector3 => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
    };

    // ── 侧枝管：**纯总状零侧枝**（branchCount 0 + branchT = []——「总状
    //    花序」FRPS = "reduced panicle" FOC 表述分置的消费读向：缩短总状相
    //    单轴无侧枝；循环零迭代零 rng——零值谱位第三例〕──

    // ── 茎生叶卡：**裸葶零卡位**（caulineLeafCount 0 + caulineLeafT = []——
    //    FRPS/FOC 全文零茎生叶句 + 低出短葶藏叶下无可见茎生叶位；循环零迭代
    //    零 rng〔hemerocallis 零值谱位第二例的消费侧复制〕；caulineLeafCards
    //    账目恒 0）──

    // ── 果序段苞片卡（bractCount × 果序段位序均布——零 rng 确定性 t 位）+
    //    果位派生（零 rng）──
    for (let m = 0; m < OPHIOPOGON_FRUIT_PARAMS.bractCount; m++) {
      const t =
        OPHIOPOGON_FRUIT_PARAMS.fruitSegmentTMin +
        ((m + 0.5) / OPHIOPOGON_FRUIT_PARAMS.bractCount) * OPHIOPOGON_FRUIT_PARAMS.fruitSegmentTSpan;
      const bractRoot = pointAt(t);
      const bl = OPHIOPOGON_FRUIT_PARAMS.bractLengthMin + rng() * OPHIOPOGON_FRUIT_PARAMS.bractLengthSpan; // 1
      const bw = OPHIOPOGON_FRUIT_PARAMS.bractWidthMin + rng() * OPHIOPOGON_FRUIT_PARAMS.bractWidthSpan; // 1
      const azBr = scapeAz + m * (Math.PI / 2) + jitter(rng, BRACT_AZ_JITTER); // 1（四苞方位逐位错开 ± 侧）
      const tiltBr = BRACT_TILT_MIN_DEG + rng() * BRACT_TILT_SPAN_DEG; // 1
      const rollBr = (rng() * 2 - 1) * SCAPE_CARD_ROLL_BAND; // 1
      const randBr = rng(); // 1
      placements.push(
        swordCardOf(
          bractRoot, azBr, tiltBr, rollBr, bw, bl, randBr,
          hOut.clone().multiplyScalar(BRACT_TIP_OUT * bl), m, 'bract',
        ),
      );
      deriveFruitPlacements(
        bractRoot,
        OPHIOPOGON_FRUIT_PARAMS.fruitsPerBract,
        placements,
        s * 10 + m,
      );
    }

    scapes.push({ fanIndex, height: scapeHeight, points: pts, radii });
  }

  // ── 管发射（default 侧——foliage 葶系统全链关闭：候选已生成、不发射；
  //    麦冬差分④：三档全站点发射〔thinStations step 1〕——5 短管最简拓扑
  //    不抽稀〔vs iris/hem Low 隔站抽稀——省面量级比不成立记档〕）──
  if (emitScapeSystem) {
    for (const scape of scapes) {
      emitBarkDomainTube(tube, scape.points, scape.radii, tubeRadial);
    }
  }

  // ── 卡烘焙名单（消费后映射——preset/档位只改这里的进表位；**foliage 葶系统
  //    全链路由关闭**：苞片/果位候选已足额生成消费 rng，不进烘焙名单；Low
  //    壳模式簇内卡全不烘焙〔果面壳不烘焙——亚像素判定制〕）──
  const baked: OphiopogonCardPlacement[] = lod.shellCards
    ? []
    : placements.filter((c) => (isDefault || c.kind === 'fanLeaf') && (lod.cardMask && c.kind !== 'fruit' ? c.ordinal % 2 < 1 : true));

  // ── Y 域（aBend 高度权重派生基——烘焙卡集 Y 域；Low 壳模式并入 fan 域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  for (const card of baked) {
    const y = card.kind === 'fruit' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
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
  let fruitCards = 0;
  /** 卡中点 Y（aBend 高度权重——果卡 = 卡心 / 叶卡 = 根 + 半长） */
  const midYOf = (card: OphiopogonCardPlacement): number =>
    card.kind === 'fruit' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
  const hwOf = (y: number): number =>
    THREE.MathUtils.clamp((y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);

  if (lod.shellCards) {
    // ── Low 丛簇壳卡：per fan 交叉双竖壳（fan 平面位——扇形竖剪影 + 正交位
    //    ——体量位；emitShellCardCentered 簇心竖向居中锚定；半幅 = fan 3D 真
    //    包络 × 1.05——近直立微弯丛的包络半径 ≈ 叶长 ≈ 丛高 ⇒ 壳跨 ≈ High
    //    叶顶带〔档间 Y 轮廓连续〕；**宽幅 = hx 基**〔麦冬差分④：fan 平面位
    //    = 水平外沿 × 1.15 ± 微弯余量 / 正交位 = max(hx × 0.55, 半径 × 0.16)
    //    ——窄丛剪影的真宽度，vs 族固定比例壳在窄槽涨出 High 宽 2×+ 的探针
    //    实测修正〕；fan 叶域 v 档间 SDF 同消费；壳卡零 rng）──
    for (const fan of fans) {
      const half = fan.radius * LOW_SHELL_HALF_GAIN;
      const tangent = new THREE.Vector3(-Math.sin(fan.az), 0, Math.cos(fan.az));
      const shellCenter = fan.origin.clone().addScaledVector(UP, half * LOW_SHELL_CENTER);
      const hw = hwOf(shellCenter.y);
      // fan 平面位宽幅 = 水平外延真宽度（剪影宽 + 微弯外向余量）；正交位 =
      // 体量位窄侧（hx 基 + 半径地板防细棍退化）
      const planeHalfW = fan.hx * LOW_SHELL_PLANE_GAIN + profile.fanArch * FAN_ARCH_OUT_GAIN * fan.radius * 0.3;
      const crossHalfW = Math.max(fan.hx * LOW_SHELL_CROSS_GAIN, half * LOW_SHELL_CROSS_FLOOR);
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, tangent, half, THREE.MathUtils.clamp(planeHalfW / half, 0.08, 0.85),
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 3.3),
        OPHIOPOGON_CARD_V_DOMAINS.fanLeaf.vBase, OPHIOPOGON_CARD_V_DOMAINS.fanLeaf.vTip, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, fan.outward, half, THREE.MathUtils.clamp(crossHalfW / half, 0.08, 0.85),
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 4.7),
        OPHIOPOGON_CARD_V_DOMAINS.fanLeaf.vBase, OPHIOPOGON_CARD_V_DOMAINS.fanLeaf.vTip, hw,
      );
      fanLeafCards += 2;
    }
    // ── default 果面壳：**不烘焙**（麦冬差分④判定制——果点 7.5mm @ Low 视距
    //    亚像素〔nandina 5-8mm 统计档同构零承诺〕；观果远读身份 = 3c
    //    crownBlossom 冠色行承载〔蓝果 × 深绿远距混相〕；default Low 与
    //    foliage Low 的几何互异由管组人口差承载〔葶管 120 vs 0〕）──
  } else {
    for (const card of baked) {
      const hw = hwOf(midYOf(card));
      if (card.kind === 'fanLeaf') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, OPHIOPOGON_CARD_V_DOMAINS.fanLeaf.vBase, OPHIOPOGON_CARD_V_DOMAINS.fanLeaf.vTip, hw);
        fanLeafCards++;
      } else if (card.kind === 'bract') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, OPHIOPOGON_CARD_V_DOMAINS.scapeCard.vBase, OPHIOPOGON_CARD_V_DOMAINS.scapeCard.vTip, hw);
        bractCards++;
      } else {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, OPHIOPOGON_CARD_V_DOMAINS.fruit.vBase, OPHIOPOGON_CARD_V_DOMAINS.fruit.vTip, hw);
        fruitCards++;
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
  if (!geometry) throw new Error('程序化资产 asset_herb_ophiopogon 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  // ── canopy 收割兼容簇表（fan 场扁平形态——BroadleafClusterStatsRecord 同构；
  //    跨档/跨卡恒等：fan 场生成不读 preset/档位；registry 行归 3c 合并面；
  //    近直立微弯丛质心 0.5 高位〔iris 直立同档——vs hem 拱垂低置 0.45〕）──
  const clusters = fans.map((fan) => ({
    level: 0,
    attachX: fan.origin.x,
    attachY: fan.origin.y,
    attachZ: fan.origin.z,
    cx: fan.origin.x + fan.outward.x * fan.radius * 0.1,
    cy: fan.radius * 0.5,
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
      fruitCards,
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
        branches: 0,
        fruits: OPHIOPOGON_FRUIT_PARAMS.bractCount * OPHIOPOGON_FRUIT_PARAMS.fruitsPerBract,
      })),
      clusters,
      totalHeight,
    },
  };
}
