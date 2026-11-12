/**
 * runtime/procedural/tree/propinqua/propinquaGeometry —— 早园竹
 * （*Phyllostachys propinqua* McClure〔异名 *P. sapida* T. P. Yi；俗名沙竹；
 * 禾本科竹亚科刚竹属中小型常绿散生竹——**生产对象 = 原种志书口径，市场「早园竹」
 * 名义下的雷竹/早竹系 *P. violascens* 数值域外不混入 Spec §1 种名混用专节**〕，
 * 竹族第四成员 + 散生式第三例中位谱位承证 + independentCanopy 通道第四例复用）
 * CPU 几何生成器（T030.4 Step 3a）。方法 = **nigra 同族方法复制**（T030.1 moso
 * → T030.2 nigra → T030.4 本例——独秆分节骨架 + 环状枝盘挂点阵 + 丛单元组装场
 * 参考系同源，骨架语言零改写；**刚竹属二分枝一粗一细方位律回归族锚**〔multiplex
 * 簕竹属 3 枝簇生例外型不适用本种——Step 1 位 1 ①〕；散生式第三例 = 中密端数值
 * 差异，Step 1 位 1 ②「双式位不动」），差异面全落 profile 数值与发射常数：
 * ① 中密散生丛（culmCount 11 × clumpRadius 1.1——2.9 株/m² 散生谱系中位：moso
 * 疏散 0.33 ↔ 本种中密 2.9 ↔ nigra 密集 5.5 ↔ multiplex 抱团 17.3 株/m²；
 * 「密集 ≠ 丛生」辨析链第三例承证位——中密仍散布读向非抱团）；② 体型中位
 * （nodeCount 34 vs nigra 36 / moso 60 + radial 5〔2–4cm 级秆径周向采样——位 3
 * Low 档带约束锁定 5〕）；③ Mid radial 4 派生（族内降档链 moso 6→5→4 同构）；
 * ④ 疏枝相主位（branchStart 0.40–0.50 vs nigra 0.55–0.65——Spec §3 数值 Unknown
 * 工程定档，profile 模块头 Unknown→工程定档记档）。shared/ 层消费（D49 #4 禁逐
 * 物种复制）：cardEmit.emitCardSpatial + emitShellCardCentered +
 * treeGeometryMath（UP/posHash/thinStations/shellCardRandOf）。**秆管 = 本地发射器
 * emitCulmTube**（moso→nigra→multiplex 三例复制的同构三能力：v 节位对齐显式映射
 * + aBend 逐顶点悬臂 + per-culm aLeafRand 龄相参数）。
 *
 * **中部节间绝对值偏差记档（本资产最重偏差位——profile 模块头预算节全文记档，
 * 几何侧零回避）**：Spec §2 中部节间 20cm（FRPS=FOC 双源 Verified）× 生产典型域
 * 5–10m 联合反推全秆节数自然值 ≈52–61——在族锁定预算带内不可行（N=52 仅秆管项
 * Mid 4,624 > 4,000 单项撞带 / High ≈10.9k–11.9k ≫ 8,000）。处置 = 节数工程定档
 * 34（待裁决位 3「≈30–36」带内上段 + 预算带约束优先，flattening 不可行论证见
 * profile 模块头）⇒ 涌现中部节间 naive = 7.0÷34×1.75 = **36.0cm（曲线归一后
 * ≈34.7）≈ Spec 20cm 的 ~1.75–1.8×**——节间分段感读向偏 moso 档记档，**偏差归
 * 族门复核位非本 Step 可裁**（候选缓解路径〔族级修带 / 秆数×节数×锚高重配〕
 * 见 profile 模块头——均涉族级动作或撞位 3/位 6 裁定不取）；断言 A6 改锁工程值
 * 带 [34, 37]cm 防漂移（**不设 ⊂ 20cm 带的通过性断言——不伪造现实锚**，profile
 * 模块头 A6）。
 *
 * ── 冻结接口（3a∥3b 并行纪律，沿 moso/nigra/multiplex F1–F6 同构；偏离零）──────
 *  F1 色锚单源：PROPINQUA_PRESET_COLOR_ANCHORS 在 propinquaShapeProfile
 *     （本文件零色值；八键 = 秆龄相两端两键〔弱龄相谱〕+ powder 卡秆两键〔白粉
 *     强化端 + 基部暗紫双门控端——幼相双特征组合族内唯一〕+ 叶两面 + 冠双行
 *     ——Step 2 冻结）；
 *  F2 uv v 域：**秆管域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3)**，
 *     判别阈值 1.5——本文件单源导出 PROPINQUA_CARD_V_DOMAINS +
 *     PROPINQUA_UV_DOMAIN_THRESHOLD（3b 侧本地同值字面量，合并对账逐位核对；
 *     与 moso/nigra/multiplex 域常量同值 = 族内卡语言域统一）；管 v = 逐秆归一
 *     弧长（节环构件 v 落位于节弧长位）；
 *  F3 attribute 契约（**零新增 attribute 名**，与 moso/nigra/multiplex 逐位同集）：
 *     aLeafRand（卡级统计 jitter 源 + **秆组 = per-culm 龄相参数 ageT ∈ (0,1)
 *     常值**——3b 弱龄相谱两端 lerp〔幼白粉绿 → 老浅绿黄绿〕与 powder 卡 ageT
 *     分布重映射〔位 2——白粉带状 + 基部暗紫 ageT 低段 × 节位低段双门控弱读向〕
 *     的直读单源通道）+ aBend（秆级悬臂摆幅权重：秆组逐顶点 = (归一弧长)² 悬臂
 *     模态权重〔梢段响应集中〕，卡组 = 家族公式 hw = 节位高度权重）；aSeed 实例
 *     级相位归 Runtime 注入（几何零提供——库内全族先例）；
 *  F4 分组：恰 2 组 = **秆组（管 + 节环 + 顶帽梢端闭合）∥ 卡组（叶簇卡 + Low 梢
 *     团卡 + Canopy 叶幕壳卡——v ∈ [2,3)）**；customProgramCacheKey 含 level 唯
 *     一归 3b；
 *  F5 build 签名：ProceduralBuild 公共签名——preset **仅透传材质工厂**
 *     createPropinquaMaterials(profile, level, preset)（**几何函数零 preset 参 =
 *     双卡几何恒等的结构性保证**，presetSplitsGeometry 不触发）+ slot→profile
 *     路由（morphSeed）+ level 透传 + customDepthMaterial 通道（入口文件）；
 *  F6 rng 账：**4565 draw/丛恒等**——模块头消费流逐字实现（propinquaShapeProfile
 *     模块头设计①）；posHash 三位零 rng（秆位散布 / per-culm 龄相 / 卡色统计
 *     jitter——multiplex 第 4 位外倾扇开方位律本种不设：直立散生无伞形扇开）。
 *
 * ── rng 消费流（propinquaShapeProfile 模块头设计①——逐字实现，模块级承诺）──
 *   每秆 **7 draw** 依次：① 秆高（heightDomain）② 胸径（culmDiameter 域）
 *   ③ 倾角（culmLean 域）④ 倾角方位（×2π）⑤ 枝下高比（branchStart 域）
 *   ⑥ 枝展幅（branchReach 域）⑦ 梢部弯垂（tipDroop 域）；随后**每卡候选
 *   3 draw** 依次：卡宽（leafCardWidth 域）→ 卡长宽比（leafCardAspect 域）→
 *   卡翻卷姿态（roll）× 136 候选/秆（nodeCount 34 × branchesPerNode 2 ×
 *   clusterCardT 2 = 136——**足额消费后按枝下高段/whorlKeepRatio 丢弃，丢弃
 *   = 消费后映射**）；415 draw/秆 × culmCount 11 = **4565/丛**——跨槽恒等、
 *   跨 LOD 档恒等（Low/Canopy 连续管/梢团卡/叶幕壳全部自同一消费流映射派生）、
 *   与 preset 无关（几何不读 preset）。**秆高-胸径 rank 配对**（同林粗细秆共存
 *   [14] Inferred 的消费侧工程位）：7 draw 原序消费后全丛 rank 重配（高秆配
 *   粗径）——纯后处理不动流。posHash 三位：秆位（clumpRadius 1.1 圆域 r,θ）/
 *   龄相 ageT = 0.5 + (hash−0.5)×culmAgeMix / 卡色统计 jitter + 卡俯仰微抖 + 盘
 *   存活门 + 分枝方位律基相——全确定性派生零 rng。
 *
 * ── 结构实现（独秆分节骨架 + 丛单元组装场——nigra 复制 + propinqua 差异落位）────
 *   ① **丛单元**：culmCount 11 秆 posHash 散布 clumpRadius 1.1 圆域（r =
 *      R×√hash 均匀盘 + θ = hash×2π——**散生谱系中密端**：2.9 株/m² 〔工程密度
 *      2–4 株/m² 级中密——成苗 2–4 直取 + DB11 5–8 下段 + 苗圃 3.0–3.7；散布
 *      读向非抱团 [14]——「密集 ≠ 丛生」辨析链第三例承证位，Step 1 位 1 ②〕，
 *      vs nigra 密集小丛 0.8 / multiplex 丛生抱团 0.45）+ 秆基 Y = 0 丛共面贴地
 *      （minY 全丛整体平移 = 0）；
 *   ② **分节秆**：nodeCount 34 节 = 35 站位；节间曲线 = 三段比率锚（base 0.18 →
 *      peak 1.75 @ peakPos 0.55 → tip 0.50——刚竹属同属通性外推，比率组与
 *      moso/nigra 零偏离）逐节中位 u 线性内插后**归一缩放 Σ节间 = 涌现秆高**
 *      （A5——曲线与体量解耦；**绝对值校准 = 预算偏差记档位**：涌现中部节间
 *      naive = 7.0÷34×1.75 = 36.0cm ≈ Spec 20cm Verified 的 ~1.8×〔20cm 反推
 *      自然节数 52–61 撞族带不可行——profile 模块头预算节完整记档 + A6 改锁
 *      工程值带 [34,37]cm〕，偏差归族门复核）；轴构 = 逐节沿 dir(θ(u)) 步进，
 *      θ(u) = 倾角 + tipDroop×90°×((u−0.72)/0.28)² 梢段悬臂平方弯垂曲线
 *      （**静止弯垂语义**；propinqua 域 [0.24, 0.84] 偏柔中段——位 6 秆径 2–
 *      4cm 刚度低于 moso 大径秆的悬臂偏柔读向参数承载，曲线形状沿 moso/nigra）；
 *      半径剖面 = (0, 1.0)基=胸高特征位 →(0.5, culmTaper 0.62)→(1, 0.22 工程
 *      梢径比) 分段线性内插（刚竹属同属外推锚）；
 *   ③ **节环构件**（真节几何分档混合——沿承 moso/nigra）：High = 分枝节独立
 *      collar 环（2 站位微管 radial 5 = 10 tri/盘，半径 = 节径×(1+nodeRidgeScale
 *      ×0.16)，v 落位节弧长位；**nodeRidgeScale 0.6 = 族内三档中位**——「竿环
 *      微隆起与箨环同高」FRPS=FOC 双源 Verified 的两环近等高弱-中隆起读向〔moso
 *      0.5 秆环低 ↔ 本种近等高 ↔ nigra 0.7 竿环≥箨环——Step 1 位 1 ④〕）；Mid
 *      = 节隆起并入节段轮廓（whorl 站位半径 ×同因子——档间轮廓体量连续：Mid
 *      凸起外沿 = High collar 外沿逐位同径）；Low/Canopy 节纹理退化（连续管
 *      无凸起）；
 *   ④ **枝盘挂点阵**（枝不建管——mm–cm 级 @消费距亚像素，族先例）：每节二分枝
 *      一粗一细——**刚竹属族锚方位律回归**（az = 秆相 + (i×2+b)×2.39996 黄金角
 *      螺旋序，零 rng 确定性；粗枝 b0 满幅 / 细枝 b1 ×0.72——multiplex 簇生
 *      ±0.6 rad 张角改写不适用本种）+ 枝展幅沿冠上位收敛（×(1−0.35×冠内归一
 *      位)——伞状冠盖读向）+ clusterCardT [0.55, 1.0] 两卡/枝位（内位 + 端位
 *      层叠——**末级小枝 2–3 叶收紧归 3b 卡内叶数非卡数**，nigra 逐字同判）；
 *      卡姿 = 外向垂挂（俯仰 28°+t×26°+posHash ±8°，roll = 第 3 draw ±0.35
 *      rad）；
 *   ⑤ **四档派生（档位只改发射——同 rng 流/轮廓体量连续/lod-spec §5.2 竹族行
 *      沿族带零新带，位 3）**：High = 真节全结构（管 34 段×radial 5 + 顶帽 5 +
 *      节环 10×盘 + 卡 8×盘 → 345+18×盘/秆；丛 total = **3795+18×Σ盘**——涌现
 *      盘 17–20 ×11 ⇒ Σ盘 187–220 ⇒ 7161–7755 ⊆ ≤8000 带内 97% 位——位 3
 *      撞带预警〔DB11 成林 16–36 秆外推 9.8k–22k/512–1152 双撞带〕由 11 秆
 *      工程定档 + radial 5 + 节 34 三联动规避）；Mid = radial 4 + 节环并入轮廓
 *      + 枝盘 stride 2（276/秆 + 8×⌈盘/2⌉ 组 → **3036+8×Σ⌈盘/2⌉** ⊂ [2000,
 *      4000] 上端带内——nigra 3828–3916 同型同段位）；Low = 连续管 segs 12×
 *      radial 5 = 120 + 梢团卡 8×2 = 16 → 136/秆 ×11 = **1496 ⊂ [700,1600]**
 *      （梢团卡 = High 存活卡顶层 8 位同位姿零重派生）；Canopy = 秆线管 radial
 *      4×4 段 = 32 + 整丛叶幕壳交叉双壳卡 2×2 = 4 → 36/秆 ×11 = **396 ≤ 600**
 *      （**nigra 恒 396 同构命中——Step 2 初账逐位；multiplex 丛剪影合并 328
 *      为出带预案位非主位〔位 4〕**；独立工厂 buildPropinquaCanopyGeometry，
 *      independentCanopy 通道第四例复用——speciesRegistry 行字段接线归 3c/合并
 *      轮）。
 *
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用；弱龄相谱两端
 *      lerp + 幼秆白粉带状/基部暗紫 ageT 低段 × 节位低段双门控 + powder 卡
 *      ageT 重映射强化档〔强度低于 moso powder——单特征 vs 双特征，位 2 ③〕全
 *      归 3b）；不修改 propinquaShapeProfile（参数面缺陷回传主代理裁决）；箨/
 *      花果（族内首例志书零记载型）/笋三不建、枝管/壁厚/竹鞭/雷竹系与花秆品种
 *      域外不建模（profile 模块头 Unknown/不消费记档，Step 1 位 8）；每次调用
 *      new 全部 geometry（D17）；原点 = 丛底部中心（minY 精确 0——丛单元贴地
 *      语义）；变体 jitter 不进 build（Runtime 烘焙域）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PROPINQUA_SLOT0_PROFILE } from './propinquaShapeProfile';
import type { BambooShapeProfile } from '../bamboo/bambooShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, posHash, thinStations, shellCardRandOf } from '../shared/treeGeometryMath';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 F2：双域 v 域常量（单源导出——3b 材质域门控消费禁双写）──────────

/** 早园竹双域 v 域分配（秆管 ∥ 叶簇卡——全网格 v 单调可分，阈值 1.5；与 moso/
 *  nigra/multiplex 同值 = 族内卡语言域统一） */
export interface PropinquaCardVDomains {
  /** 秆管域（逐秆归一弧长 0.0 → 0.97 ⊂ [0,1)：节环构件 v 落位节弧长位；3b
   *  秆色弱龄相谱梯度/节环纹理/白粉带状近节与基部暗紫节位低段双门控按归一弧长
   *  消费） */
  culm: { vBase: number; vTip: number };
  /** 叶簇卡域（卡内根 → 尖 2.0 → 2.97 ⊂ [2,3)：u = 卡内横向 0–1 空间坐标；
   *  披针/带状披针叶簇 SDF/两面色/每卡 2–3 叶/卡色统计 jitter 归 3b 域） */
  cluster: { vBase: number; vTip: number };
}

/** 双域 v 域常量（冻结导出——F2 单源；3b 侧本地同值字面量，合并对账逐位核对） */
export const PROPINQUA_CARD_V_DOMAINS: PropinquaCardVDomains = {
  culm: { vBase: 0.0, vTip: 0.97 },
  cluster: { vBase: 2.0, vTip: 2.97 },
};

/** v 域判别阈值（F2 冻结：v < 1.5 ⇔ 秆管 / v ≥ 1.5 ⇔ 叶簇卡——3b 域门控单源） */
export const PROPINQUA_UV_DOMAIN_THRESHOLD = 1.5;

// ── 结构常数（工程设定——几何私有算法面；Spec 依据见 propinquaShapeProfile 逐字段，
//    此处只放机制增益与发射常数；槽间恒等。家族算法常数与 moso/nigra 逐位同值〔方法
//    复制〕，propinqua 差异 = 三处档位派生常数的体型缩放联动注释 + nodeCount 34
//    由 profile 承载）──────────────────────────────────────────────────────────

/** 黄金角（逐节二分枝方位律步进——族算法常数，moso/nigra 同值；零 rng 确定性方位序） */
const GOLDEN_ANGLE = 2.39996;
/** posHash 分通道盐（秆位散布 r / θ、per-culm 龄相、分枝方位律基相、卡色统计
 *  jitter、卡俯仰微抖、盘存活门——六通道零 rng，moso/nigra 同值〔hash 通道分隔子，
 *  成员间秆位域不同 ⇒ 派生值自然互异〕） */
const SALT_CULM_R = 11.3;
const SALT_CULM_AZ = 12.7;
const SALT_CULM_AGE = 15.1;
const SALT_AZ_LAW = 16.3;
const SALT_CARD_JITTER = 17.9;
const SALT_CARD_DIP = 19.3;
const SALT_WHORL_KEEP = 21.7;
/** 工程梢径比（梢端半径/胸径半径——「近圆柱梢部略细」的梢端内插锚；刚竹属
 *  同属外推锚〔culmTaper 0.62〕的分段线性第二段，moso/nigra 同值） */
const TIP_RADIUS_RATIO = 0.22;
/** 节环隆起增益（半径 ×(1 + nodeRidgeScale×本值)——High collar 与 Mid 轮廓凸
 *  起同因子：档间节环外沿逐位同径的轮廓体量连续位；强度差由 profile
 *  nodeRidgeScale 承载〔propinqua 0.6 两环近等高中位 vs nigra 0.7 / moso 0.5
 *  ——Step 1 位 1 ④ 参数面〕） */
const RIDGE_GAIN = 0.16;
/** 节环 collar 半长（米——两道环合并读向的 ~2cm 环带工程档，moso/nigra 同值；
 *  被节间长 ×0.25 钳位〔propinqua 节间 ~20.6cm 均值 ⇒ 基段密节处收紧〕） */
const RIDGE_HALF_LEN = 0.011;
/** 细枝枝展折减（一粗一细——b1 细枝 ×0.72 满幅；方位律承载非枝管几何；刚竹属
 *  族锚回归——multiplex 近等粗簇生 ×0.85 不适用本种） */
const FINE_BRANCH_REACH = 0.72;
/** 枝展幅冠内收敛（上段枝短——伞状冠盖沿冠上位 ×(1−0.35×冠内归一位)） */
const CROWN_REACH_TAPER = 0.35;
/** 卡俯仰基角 / 端位增益 / posHash 抖动带（度——外向垂挂姿：小枝下垂性着叶） */
const CARD_DIP_BASE_DEG = 28;
const CARD_DIP_T_GAIN_DEG = 26;
const CARD_DIP_JITTER_DEG = 8;
/** 卡翻卷 roll 带（±rad——第 3 draw 卡翻卷姿态） */
const CARD_ROLL_BAND = 0.35;
/** 梢段弯垂起始位（归一弧长——u < 0.72 秆身通直段；「静止弯垂」两段姿态） */
const DROOP_START = 0.72;
/** 弯垂满幅角（度——tipDroop 1.0 ⇒ 梢端自垂直 +90° 近水平；propinqua 全槽域
 *  [0.24, 0.84] ⇒ 21.6°–75.6° 弯垂谱〔偏柔中段位 6——秆径 2–4cm 刚度低于
 *  moso 大径秆〕） */
const DROOP_MAX_DEG = 90;
/** Low 梢团卡数（/秆——High 存活卡顶层 8 位同位姿再发射；结构计数类） */
const LOW_TIP_TUFT_CARDS = 8;
// ── propinqua 差异发射常数（体型缩放联动派生——位 3「单秆 segs/radial 随秆径
//    2–4cm 中位定档」+ Mid radial 派生归 3a 的承载位；发射常数与 nigra 逐位同值
//    〔35 站体型的步长联动段数恰好同构〕，差异 = 节数 34 由 profile 承载）──────
/** Mid 径向段（真节简化档——radial 4 派生；High/Low = profile.culmTopology.radial
 *  5；moso 6→5→4 族内降档链） */
const MID_RADIAL = 4;
/** Low 连续管站点抽取步长（35 站 → 13 站 = segs 12 段——culmTopology.segs 消费；
 *  nigra 37 站 step 3 → 13 站同段数〔thinStations 恒保末站：0,3,…,33 + 34〕：
 *  步长随节数体型缩放联动派生） */
const LOW_STATION_STEP = 3;
/** Canopy 秆线管径向段 + 站点抽取步长（35 → 5 站 = 4 段 ×4×2 = 32 tri/秆；
 *  nigra 37→5 站 step 9 同构〔0,9,18,27 + 末站 34——恒保末站〕：步长随节数
 *  缩放联动派生） */
const CANOPY_TUBE_RADIAL = 4;
const CANOPY_STATION_STEP = 9;
/** Canopy 叶幕壳卡高/宽余量（米——壳吞并冠带 + 卡外沿的远读剪影余量；propinqua
 *  丛幅 ~4.5m 级 0.3m 余量 ≈ 7% 档间比率带内〔moso/nigra 同值族常数〕） */
const CANOPY_SHELL_MARGIN = 0.3;

// ── LOD 发射计划（档位只改「发射」——骨架/rng 消费序/卡候选全档同源）──────────

/** LOD 发射档 */
interface PropinquaLodPlan {
  /** 秆管径向段（High/Low = profile.culmTopology.radial 5；Mid = 4；Canopy = 4） */
  tubeRadial: number;
  /** 站点抽取步长（High/Mid = 1 全 35 站；Low = 3 → 13 站；Canopy = 9 → 5 站） */
  stationStep: number;
  /** High 节环独立 collar 环发射 */
  ridgeCollars: boolean;
  /** Mid 节隆起并入节段轮廓（whorl 站位半径 ×RIDGE 因子） */
  contourBumps: boolean;
  /** 顶帽（梢端闭合扇面；High/Mid 发射，Low/Canopy 无——账目位） */
  topCap: boolean;
  /** 枝盘卡发射的盘位步长（High = 1 全量；Mid = 2 隔盘；0 = 不发射枝盘卡） */
  whorlStride: number;
  /** Low 梢团卡模式（High 存活卡顶层 8 位同位姿再发射） */
  tipTufts: boolean;
  /** Canopy 叶幕壳模式（per 秆交叉双竖壳卡） */
  canopyShell: boolean;
}

function lodPlanFor(profile: BambooShapeProfile, level: ProceduralLevel | 'canopy'): PropinquaLodPlan {
  if (level === 'high') {
    return {
      tubeRadial: profile.culmTopology.radial,
      stationStep: 1,
      ridgeCollars: true,
      contourBumps: false,
      topCap: true,
      whorlStride: 1,
      tipTufts: false,
      canopyShell: false,
    };
  }
  if (level === 'mid') {
    return {
      tubeRadial: MID_RADIAL,
      stationStep: 1,
      ridgeCollars: false,
      contourBumps: true,
      topCap: true,
      whorlStride: 2,
      tipTufts: false,
      canopyShell: false,
    };
  }
  if (level === 'low') {
    return {
      tubeRadial: profile.culmTopology.radial,
      stationStep: LOW_STATION_STEP,
      ridgeCollars: false,
      contourBumps: false,
      topCap: false,
      whorlStride: 0,
      tipTufts: true,
      canopyShell: false,
    };
  }
  return {
    tubeRadial: CANOPY_TUBE_RADIAL,
    stationStep: CANOPY_STATION_STEP,
    ridgeCollars: false,
    contourBumps: false,
    topCap: false,
    whorlStride: 0,
    tipTufts: false,
    canopyShell: true,
  };
}

// ── 骨架中间记录（两段式：derive 消费 rng → 档位发射）──────────────────────

/** 叶簇卡位姿（候选足额消费后存活的挂点阵卡） */
interface PropinquaCardPlacement {
  /** 卡根边中点（节位 + 外向偏移挂点） */
  root: THREE.Vector3;
  /** 卡长轴向（根 → 尖：外向垂挂） */
  dir: THREE.Vector3;
  /** 卡宽轴向（滚转后） */
  side: THREE.Vector3;
  /** 卡面法线（side × dir ⇒ winding·normal = +1） */
  normal: THREE.Vector3;
  /** 卡宽（米——rng 域涌现） */
  width: number;
  /** 卡长（米 = 宽 × 长宽比涌现） */
  length: number;
  /** 卡色统计 jitter（aLeafRand 宿主——posHash 零 rng） */
  rand: number;
  /** 节位高度权重（aBend 家族公式 hw——梢端随动） */
  hw: number;
  /** 挂点节弧长位（归一——Low 梢团顶层选取位） */
  u: number;
  /** 挂点站位索引（Mid 盘位 stride 选取——发射分组的精确键） */
  station: number;
}

/** 逐秆骨架（分节轴 + 挂点阵卡——发射前纯数据） */
interface PropinquaCulmSkeleton {
  index: number;
  /** 丛内秆基（Y = 0 丛共面——posHash 散布 clumpRadius 圆域） */
  base: THREE.Vector3;
  /** 涌现秆高（= Σ 节间轴弧长——A5 归一不变量） */
  height: number;
  /** 胸径半径（rank 配对后终值） */
  breastRadius: number;
  leanDeg: number;
  leanAz: number;
  branchStartRatio: number;
  branchReach: number;
  tipDroop: number;
  /** per-culm 龄相参数（posHash——3b 秆色弱龄相谱 lerp + powder 卡重映射单源通道） */
  ageT: number;
  /** 35 轴站位（节间步进 + 梢段弯垂曲线） */
  axis: THREE.Vector3[];
  /** 逐站位归一弧长（0 → 1） */
  arcT: number[];
  /** 逐站位半径（锥度内插——未含节环凸起） */
  radii: number[];
  /** 34 节间长（归一缩放后） */
  internodes: number[];
  /** 枝盘站位序（≥ 枝下高首盘的站位索引） */
  whorlStations: number[];
  /** 存活挂点阵卡（候选 136/秆足额消费后丢弃映射） */
  cards: PropinquaCardPlacement[];
  /** 冠带位（Canopy 叶幕壳派生基） */
  crownBase: THREE.Vector3;
  crownTop: THREE.Vector3;
  crownReach: number;
}

/** 丛骨架（11 秆 + 全 rng 消费完成——发射阶段零 rng） */
interface PropinquaSkeleton {
  culms: PropinquaCulmSkeleton[];
  /** 卡候选总数（culmCount × nodeCount × branchesPerNode × clusterCardT.length） */
  cardCandidates: number;
  /** 主秆涌现高（体量轴涌现值——同源风动树高锚候选） */
  mainHeight: number;
}

/** 节间曲线比率（三段锚线性内插——A5 三段序身份曲线） */
function internodeRatioAt(u: number, internode: BambooShapeProfile['internode']): number {
  const { internodeBaseRatio, internodeMidRatio, internodeTipRatio, internodePeakPos } = internode;
  if (u <= internodePeakPos) {
    return internodeBaseRatio + ((internodeMidRatio - internodeBaseRatio) * u) / internodePeakPos;
  }
  const tail = (u - internodePeakPos) / (1 - internodePeakPos);
  return internodeMidRatio + (internodeTipRatio - internodeMidRatio) * tail;
}

/** 秆轴倾角（自垂直——静止弯垂两段姿态：u < DROOP_START 恒倾角，梢段悬臂平方弯垂） */
function culmTiltAt(u: number, leanDeg: number, tipDroop: number): number {
  const s = Math.max(0, (u - DROOP_START) / (1 - DROOP_START));
  return THREE.MathUtils.degToRad(leanDeg + DROOP_MAX_DEG * tipDroop * s * s);
}

/** 秆半径剖面（(0,1.0)基=胸高特征位 → (0.5,culmTaper)实测锚 → (1,TIP) 分段线性） */
function culmRadiusAt(u: number, breastRadius: number, taper: number): number {
  if (u <= 0.5) return breastRadius * (1 + (taper - 1) * (u / 0.5));
  return breastRadius * (taper + (TIP_RADIUS_RATIO - taper) * ((u - 0.5) / 0.5));
}

/**
 * 丛骨架派生（rng 消费全责任段——**4565 draw 恒等**：每秆 7 draw 定序 + 每卡
 * 候选 3 draw × 136 足额〔消费后丢弃〕；posHash 三位零 rng；rank 配对 = 全丛
 * draw 后纯重排不动流）。骨架不读 level/preset——四档 × 双卡全同源。
 */
function derivePropinquaSkeleton(rng: () => number, profile: BambooShapeProfile): PropinquaSkeleton {
  const culms: PropinquaCulmSkeleton[] = [];
  const rawDiameters: number[] = [];
  const nodeCount = profile.nodeCount;

  for (let c = 0; c < profile.culmCount; c++) {
    // ── posHash 三位之一：秆位散布（clumpRadius 圆域 r,θ——零 rng；散生中密端）──
    const hR = posHash(c * 3.13, 0.77, 0.21, SALT_CULM_R);
    const hAz = posHash(0.57, c * 2.31, 0.83, SALT_CULM_AZ);
    const scatterR = profile.clumpRadius * Math.sqrt(hR);
    const scatterAz = hAz * Math.PI * 2;
    const base = new THREE.Vector3(Math.cos(scatterAz) * scatterR, 0, Math.sin(scatterAz) * scatterR);

    // ── 每秆 7 draw（F6 冻结序：秆高/胸径/倾角/倾角方位/枝下高比/枝展幅/弯垂）──
    const height = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 1
    const rawDiameter = profile.culmDiameterMin + rng() * profile.culmDiameterSpan; // 2
    const leanDeg = profile.culmLeanMin + rng() * profile.culmLeanSpan; // 3
    const leanAz = rng() * Math.PI * 2; // 4
    const branchStartRatio = profile.branchStartMin + rng() * profile.branchStartSpan; // 5
    const branchReach = profile.branchReachMin + rng() * profile.branchReachSpan; // 6
    const tipDroop = profile.tipDroopMin + rng() * profile.tipDroopSpan; // 7
    rawDiameters.push(rawDiameter);

    // ── posHash 三位之二：per-culm 龄相（中龄锚 ± 谱宽半幅——零 rng；3b 侧
    //    弱龄相谱两端 lerp + powder 卡 ageT 分布重映射的直读单源）──
    const ageT = 0.5 + (posHash(base.x, 0, base.z, SALT_CULM_AGE) - 0.5) * profile.culmAgeMix;

    // ── 分节轴：节间三段曲线归一（A5）+ 梢段弯垂曲线步进 ──
    const ratios: number[] = [];
    let ratioSum = 0;
    for (let i = 1; i <= nodeCount; i++) {
      const u = (i - 0.5) / nodeCount;
      const r = internodeRatioAt(u, profile.internode);
      ratios.push(r);
      ratioSum += r;
    }
    const internodes = ratios.map((r) => (r / ratioSum) * height);
    const axis: THREE.Vector3[] = [base.clone()];
    const arcs: number[] = [0];
    const leanH = new THREE.Vector3(Math.cos(leanAz), 0, Math.sin(leanAz));
    for (let i = 1; i <= nodeCount; i++) {
      const u = (i - 0.5) / nodeCount;
      const tilt = culmTiltAt(u, leanDeg, tipDroop);
      const dir = UP.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(leanH, Math.sin(tilt)).normalize();
      const prev = axis[i - 1]!;
      axis.push(prev.clone().addScaledVector(dir, internodes[i - 1]!));
      arcs.push(arcs[i - 1]! + internodes[i - 1]!);
    }
    const arcT = arcs.map((a) => a / height);

    // ── 枝盘站位（枝下高比结构性涌现——冠部枝盘 17–20 盘，工程推导值 <
    //    moso 32–38〔位 3 记档方向；propinqua 全秆自然枝盘数 Spec §2 Unknown
    //    〔钩梢留枝 10–12 档为管理保留下限口径 Single-source 不承重〕不冒充
    //    现实锚——基线行 specAnchor = null，Step 1 位 7〕）──
    const firstWhorl = Math.ceil(branchStartRatio * nodeCount);
    const whorlStations: number[] = [];
    for (let i = firstWhorl; i < nodeCount; i++) whorlStations.push(i);

    // ── 挂点阵卡候选（每候选 3 draw 足额消费——枝下段/存活门丢弃 = 消费后映射）──
    const azLawPhase = posHash(base.x, base.y, base.z, SALT_AZ_LAW) * Math.PI * 2;
    const cards: PropinquaCardPlacement[] = [];
    const crownSpan = Math.max(1e-6, 1 - branchStartRatio);
    for (let i = 0; i < nodeCount; i++) {
      for (let b = 0; b < profile.branchesPerNode; b++) {
        for (let k = 0; k < profile.clusterCardT.length; k++) {
          const width = profile.leafCardWidthMin + rng() * profile.leafCardWidthSpan; // 1 卡宽
          const aspect = profile.leafCardAspectMin + rng() * profile.leafCardAspectSpan; // 2 长宽比
          const roll = (rng() - 0.5) * 2 * CARD_ROLL_BAND; // 3 翻卷姿态
          const kept =
            i >= firstWhorl &&
            posHash(base.x + i * 0.37, base.y, base.z, SALT_WHORL_KEEP) < profile.whorlKeepRatio;
          if (!kept) continue; // 枝下段/存活门丢弃——rng 已足额消费
          const t = profile.clusterCardT[k]!;
          const az = azLawPhase + (i * profile.branchesPerNode + b) * GOLDEN_ANGLE;
          const hOut = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
          const u = arcT[i]!;
          const reachTaper = 1 - CROWN_REACH_TAPER * ((u - branchStartRatio) / crownSpan);
          const reach = t * branchReach * reachTaper * (b === 0 ? 1 : FINE_BRANCH_REACH);
          const root = axis[i]!.clone().addScaledVector(hOut, reach);
          // 卡姿：外向垂挂（俯仰基 28° + 端位增益 + posHash 微抖——零 rng）
          const dipDeg =
            CARD_DIP_BASE_DEG +
            t * CARD_DIP_T_GAIN_DEG +
            (posHash(root.x, root.y, root.z, SALT_CARD_DIP + i * 0.11) - 0.5) * 2 * CARD_DIP_JITTER_DEG;
          const dip = THREE.MathUtils.degToRad(dipDeg);
          const dir = hOut.clone().multiplyScalar(Math.cos(dip)).addScaledVector(UP, -Math.sin(dip)).normalize();
          const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dir, roll).normalize();
          const normal = side.clone().cross(dir).normalize();
          cards.push({
            root,
            dir,
            side,
            normal,
            width,
            length: width * aspect,
            rand: posHash(root.x, root.y, root.z, SALT_CARD_JITTER + k * 3.7 + b), // 卡色统计 jitter（posHash 三位之三）
            hw: u,
            u,
            station: i,
          });
        }
      }
    }

    culms.push({
      index: c,
      base,
      height,
      breastRadius: rawDiameter / 2, // rank 配对后覆写
      leanDeg,
      leanAz,
      branchStartRatio,
      branchReach,
      tipDroop,
      ageT,
      axis,
      arcT,
      radii: arcT.map((u) => culmRadiusAt(u, rawDiameter / 2, profile.culmTaper)),
      internodes,
      whorlStations,
      cards,
      crownBase: axis[firstWhorl]!.clone(),
      crownTop: axis[nodeCount]!.clone(),
      crownReach: 0,
    });
  }

  // ── 秆高-胸径 rank 配对（同林粗细秆共存 [14] Inferred 消费侧——draw 后纯重排零消费）──
  const byHeight = [...culms].sort((a, b) => a.height - b.height);
  const sortedDiameters = rawDiameters.slice().sort((a, b) => a - b);
  for (let rank = 0; rank < byHeight.length; rank++) {
    const culm = byHeight[rank]!;
    culm.breastRadius = sortedDiameters[rank]! / 2;
    culm.radii = culm.arcT.map((u) => culmRadiusAt(u, culm.breastRadius, profile.culmTaper));
  }

  // ── 冠带水平外沿（Canopy 叶幕壳宽幅基——卡尖实测极值，零 rng）──
  for (const culm of culms) {
    let reach = culm.branchReach * 0.5;
    for (const card of culm.cards) {
      const tip = card.root.clone().addScaledVector(card.dir, card.length);
      reach = Math.max(reach, Math.hypot(tip.x - culm.base.x, tip.z - culm.base.z));
    }
    culm.crownReach = reach;
  }

  const mainHeight = Math.max(...culms.map((c) => c.height));
  return {
    culms,
    cardCandidates: profile.culmCount * profile.nodeCount * profile.branchesPerNode * profile.clusterCardT.length,
    mainHeight,
  };
}

// ── 秆管本地发射器（v 节位对齐显式映射 + aBend 逐顶点 + per-culm aLeafRand——
//    moso→nigra→multiplex 同构复制；平行传输标架同族算法）────────

/** 秆管发射属性伴生槽（与 BarkSink.pos 逐顶点同步追加） */
interface PropinquaAttrSink {
  bend: number[];
  rand: number[];
}

/**
 * 分节秆管发射（平行传输标架 + 外向绕制四边形——同族绕序 a0 a1 b1 | a0 b1 b0）：
 * v = 逐站位显式映射（调用方传 vs[]——主管归一弧长 / collar 节弧长落位）；
 * aBend = 逐站位悬臂权重 w[]（(归一弧长)² 模态——调用方传）；aLeafRand = per-culm
 * ageT 常值。站点序列 points/radii/vs/ws 等长。
 */
function emitCulmTube(
  sink: BarkSink,
  attrs: PropinquaAttrSink,
  points: THREE.Vector3[],
  radii: number[],
  vs: number[],
  ws: number[],
  radial: number,
  ageT: number,
): void {
  const stations = points.length;
  const tangents: THREE.Vector3[] = [];
  for (let i = 0; i < stations; i++) {
    const prev = points[Math.max(0, i - 1)]!;
    const next = points[Math.min(stations - 1, i + 1)]!;
    tangents.push(next.clone().sub(prev).normalize());
  }
  const normals: THREE.Vector3[] = [];
  const t0 = tangents[0]!;
  let seed = Math.abs(t0.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  normals.push(seed.clone().sub(t0.clone().multiplyScalar(t0.dot(seed))).normalize());
  for (let i = 1; i < stations; i++) {
    const t = tangents[i]!;
    const n = normals[i - 1]!.clone().sub(t.clone().multiplyScalar(t.dot(normals[i - 1]!)));
    if (n.lengthSq() < 1e-8) n.copy(seed).sub(t.clone().multiplyScalar(t.dot(seed)));
    normals.push(n.normalize());
  }
  const bendOf = (i: number): number => ws[Math.min(i, ws.length - 1)]!;
  const vOf = (i: number): number => vs[Math.min(i, vs.length - 1)]!;
  for (let i = 0; i < stations - 1; i++) {
    const nA = normals[i]!;
    const bA = tangents[i]!.clone().cross(nA);
    const nB = normals[i + 1]!;
    const bB = tangents[i + 1]!.clone().cross(nB);
    const pA = points[i]!;
    const pB = points[i + 1]!;
    const rA = radii[i]!;
    const rB = radii[i + 1]!;
    const vA = vOf(i);
    const vB = vOf(i + 1);
    const wA = bendOf(i);
    const wB = bendOf(i + 1);
    for (let j = 0; j < radial; j++) {
      const u0 = j / radial;
      const u1 = (j + 1) / radial;
      const emit = (p: THREE.Vector3, n: THREE.Vector3, b: THREE.Vector3, r: number, u: number, v: number, w: number): void => {
        const theta = u * Math.PI * 2;
        const ct = Math.cos(theta);
        const st = Math.sin(theta);
        sink.pos.push(p.x + (n.x * ct + b.x * st) * r, p.y + (n.y * ct + b.y * st) * r, p.z + (n.z * ct + b.z * st) * r);
        sink.nrm.push(n.x * ct + b.x * st, n.y * ct + b.y * st, n.z * ct + b.z * st);
        sink.uv.push(u, v);
        attrs.bend.push(w);
        attrs.rand.push(ageT);
      };
      emit(pA, nA, bA, rA, u0, vA, wA);
      emit(pA, nA, bA, rA, u1, vA, wA);
      emit(pB, nB, bB, rB, u1, vB, wB);
      emit(pA, nA, bA, rA, u0, vA, wA);
      emit(pB, nB, bB, rB, u1, vB, wB);
      emit(pB, nB, bB, rB, u0, vB, wB);
    }
  }
}

/** 顶帽发射（梢端闭合扇面 c-V_j-V_{j+1}——法线 = 梢端切向；v = 域顶 0.97） */
function emitCulmTopCap(
  sink: BarkSink,
  attrs: PropinquaAttrSink,
  tip: THREE.Vector3,
  tipNext: THREE.Vector3,
  radius: number,
  radial: number,
  vTip: number,
  ageT: number,
): void {
  const tangent = tip.clone().sub(tipNext).normalize(); // 末段逆向 = 外向朝上
  const seed = Math.abs(tangent.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  const n = seed.clone().sub(tangent.clone().multiplyScalar(tangent.dot(seed))).normalize();
  const b = tangent.clone().cross(n);
  for (let j = 0; j < radial; j++) {
    const th0 = (j / radial) * Math.PI * 2;
    const th1 = ((j + 1) / radial) * Math.PI * 2;
    const v0 = tip.clone().addScaledVector(n, radius * Math.cos(th0)).addScaledVector(b, radius * Math.sin(th0));
    const v1 = tip.clone().addScaledVector(n, radius * Math.cos(th1)).addScaledVector(b, radius * Math.sin(th1));
    for (const [vtx, u] of [
      [tip, 0.5],
      [v0, 0.5 + 0.4 * Math.cos(th0)],
      [v1, 0.5 + 0.4 * Math.cos(th1)],
    ] as const) {
      sink.pos.push(vtx.x, vtx.y, vtx.z);
      sink.nrm.push(tangent.x, tangent.y, tangent.z);
      sink.uv.push(u, vTip);
      attrs.bend.push(1); // 梢端满权重
      attrs.rand.push(ageT);
    }
  }
}

// ── 发射主流程 ─────────────────────────────────────────────────────────────

/** 生成结果：合并几何（恰 2 组：秆 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface PropinquaGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 档位回显（'high' | 'mid' | 'low' | 'canopy'——canopy = 独立工厂档） */
    level: ProceduralLevel | 'canopy';
    /** 秆组三角（管 + 节环 + 顶帽——组 0 实测） */
    culmTriangles: number;
    /** 卡组三角（叶簇卡 / 梢团卡 / 叶幕壳卡——组 1 实测） */
    cardTriangles: number;
    /** 总三角（= culmTriangles + cardTriangles） */
    totalTriangles: number;
    /** 卡候选总数（1496/丛——足额消费的结构计数） */
    cardCandidates: number;
    /** 存活卡数（枝下段/存活门丢弃后——High 口径；Canopy = 0〔壳模式不发叶簇卡〕） */
    cardsKept: number;
    /** 本档烘焙卡数（High = cardsKept / Mid = 盘位 stride 子集 / Low = 梢团 8×秆 /
     *  Canopy = 壳卡 2×秆） */
    cardsEmitted: number;
    /** 逐秆结构账（rank 配对后终值 + 枝盘涌现 + 龄相 + 轴站位 + 节间序列） */
    culms: {
      index: number;
      baseX: number;
      baseZ: number;
      height: number;
      diameter: number;
      leanDeg: number;
      branchStartRatio: number;
      whorlCount: number;
      tipDroop: number;
      ageT: number;
      /** 轴站位（贴地后——弯垂曲线单调性断言面；35 点） */
      axis: { x: number; y: number; z: number }[];
      /** 节间长序列（34——A5 归一 + 三段序断言面） */
      internodes: number[];
    }[];
    /** 主秆涌现高（体量轴涌现值——同源风动树高锚候选，3b/3c 消费） */
    totalHeight: number;
  };
}

/**
 * 层几何组装（恰 2 组：秆 0 / 卡 1——mergeGeometries useGroups；D15 免组膨胀；
 * 属性集一致：position/normal/uv/aLeafRand/aBend）+ minY 全丛整体贴地 + 账目。
 */
function assemblePropinquaGeometry(
  culmPos: number[],
  culmNrm: number[],
  culmUv: number[],
  culmBend: number[],
  culmRand: number[],
  cardPos: number[],
  cardNrm: number[],
  cardUv: number[],
  cardRand: number[],
  cardBend: number[],
  stats: Omit<PropinquaGeometryResult['stats'], 'culmTriangles' | 'cardTriangles' | 'totalTriangles'>,
): PropinquaGeometryResult {
  // minY 全丛整体贴地（丛单元语义——地面秆基贴地：全丛最低点 → 0）
  let minY = Infinity;
  for (let i = 1; i < culmPos.length; i += 3) minY = Math.min(minY, culmPos[i]!);
  for (let i = 1; i < cardPos.length; i += 3) minY = Math.min(minY, cardPos[i]!);
  if (Number.isFinite(minY) && minY !== 0) {
    for (let i = 1; i < culmPos.length; i += 3) culmPos[i]! -= minY;
    for (let i = 1; i < cardPos.length; i += 3) cardPos[i]! -= minY;
    for (const culm of stats.culms) {
      for (const p of culm.axis) p.y -= minY;
    }
  }

  const mkAttr = (arr: number[]): THREE.BufferAttribute => new THREE.BufferAttribute(new Float32Array(arr), 1);
  const culmGeo = new THREE.BufferGeometry();
  culmGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(culmPos), 3));
  culmGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(culmNrm), 3));
  culmGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(culmUv), 2));
  culmGeo.setAttribute('aLeafRand', mkAttr(culmRand));
  culmGeo.setAttribute('aBend', mkAttr(culmBend));

  const cardGeo = new THREE.BufferGeometry();
  cardGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cardPos), 3));
  cardGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(cardNrm), 3));
  cardGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cardUv), 2));
  cardGeo.setAttribute('aLeafRand', mkAttr(cardRand));
  cardGeo.setAttribute('aBend', mkAttr(cardBend));

  const geometry = mergeGeometries([culmGeo, cardGeo], true);
  culmGeo.dispose();
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_bamboo_propinqua 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  const culmTriangles = (geometry.groups[0]?.count ?? 0) / 3;
  const cardTriangles = (geometry.groups[1]?.count ?? 0) / 3;
  return {
    geometry,
    stats: {
      ...stats,
      culmTriangles,
      cardTriangles,
      totalTriangles: culmTriangles + cardTriangles,
    },
  };
}

/** 卡烘焙（emitCardSpatial——u = 卡内横向 0–1 空间坐标；aBend 家族公式 hw = 节位高度权重） */
function bakeClusterCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  card: PropinquaCardPlacement,
  vBase: number,
  vTip: number,
): void {
  const half = card.width / 2;
  const r0 = card.root.clone().addScaledVector(card.side, -half);
  const r1 = card.root.clone().addScaledVector(card.side, half);
  const t0 = r0.clone().addScaledVector(card.dir, card.length);
  const t1 = r1.clone().addScaledVector(card.dir, card.length);
  emitCardSpatial(pos, nrm, uv, rand, bend, r0, r1, t0, t1, card.normal, card.rand, false, vBase, vTip, card.hw);
}

/**
 * 主生成入口（构建档 high/mid/low）：rng + shapeProfile + level → 合并几何 +
 * 账目。**零 preset 参**（F5——preset 仅透传材质工厂 createPropinquaMaterials
 * 色层路由〔default 常态混龄三调 ∥ powder 幼相白粉特化——ageT 分布重映射〕，
 * 几何零差分 = 双卡几何恒等的结构性保证；presetSplitsGeometry 不触发）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径）；level 缺省
 * 'high'。发射阶段零 rng——骨架派生（derivePropinquaSkeleton 4565 draw）与
 * 档位发射两段式。
 */
export function buildPropinquaGeometry(
  rng: () => number,
  profile: BambooShapeProfile = PROPINQUA_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
): PropinquaGeometryResult {
  const lod = lodPlanFor(profile, level);
  const dom = PROPINQUA_CARD_V_DOMAINS;
  const skeleton = derivePropinquaSkeleton(rng, profile);

  const culm: BarkSink = { pos: [], nrm: [], uv: [] };
  const culmAttrs: PropinquaAttrSink = { bend: [], rand: [] };
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  let cardsEmitted = 0;

  for (const c of skeleton.culms) {
    // ── 秆管（站点抽取 + Mid 节隆起并入轮廓 / High collar 后置）──
    const bump = 1 + profile.nodeRidgeScale * RIDGE_GAIN;
    const baseRadii = lod.contourBumps
      ? c.radii.map((r, i) => (c.whorlStations.includes(i) ? r * bump : r)) // Mid：节环并入节段轮廓（外沿 = High collar 同径）
      : c.radii;
    const pts = thinStations(c.axis, lod.stationStep);
    const rads = thinStations(baseRadii, lod.stationStep);
    const arcTs = thinStations(c.arcT, lod.stationStep);
    const vs = arcTs.map((t) => dom.culm.vBase + t * (dom.culm.vTip - dom.culm.vBase));
    const ws = arcTs.map((t) => t * t); // (归一弧长)² 悬臂模态——梢段响应集中
    emitCulmTube(culm, culmAttrs, pts, rads, vs, ws, lod.tubeRadial, c.ageT);

    // ── 顶帽（梢端闭合——High/Mid）──
    if (lod.topCap) {
      const tip = c.axis[c.axis.length - 1]!;
      const tipPrev = c.axis[c.axis.length - 2]!;
      emitCulmTopCap(culm, culmAttrs, tip, tipPrev, c.radii[c.radii.length - 1]!, lod.tubeRadial, dom.culm.vTip, c.ageT);
    }

    // ── 节环 collar（High——分枝节独立环构件；v 落位节弧长位；隆起强度 =
    //    nodeRidgeScale 0.6〔两环近等高微隆 Verified 的 collar 读向中位档——
    //    Step 1 位 1 ④〕）──
    if (lod.ridgeCollars) {
      for (const s of c.whorlStations) {
        const node = c.axis[s]!;
        const prev = c.axis[s - 1]!;
        const tangent = node.clone().sub(prev).normalize();
        const halfLen = Math.min(RIDGE_HALF_LEN, c.internodes[s - 1]! * 0.25);
        const p0 = node.clone().addScaledVector(tangent, -halfLen);
        const p1 = node.clone().addScaledVector(tangent, halfLen);
        const r = c.radii[s]! * bump;
        const w = c.arcT[s]! * c.arcT[s]!;
        // collar v 落位节弧长位（与主管同映射 0.97×arcT ± 0.01 微带——节环纹理
        // 定位；带宽两端同钳入秆管域 [vBase, vTip]：顶部节位 vNode 贴 vTip 时
        // +0.01 会越出导出域常量——F2 域单源约束，带宽收窄至域内）
        const vNode = THREE.MathUtils.clamp(
          dom.culm.vBase + c.arcT[s]! * (dom.culm.vTip - dom.culm.vBase),
          dom.culm.vBase + 0.01,
          dom.culm.vTip,
        );
        const v0 = Math.max(dom.culm.vBase, vNode - 0.01);
        const v1 = Math.min(dom.culm.vTip, vNode + 0.01);
        emitCulmTube(culm, culmAttrs, [p0, p1], [r, r], [v0, v1], [w, w], lod.tubeRadial, c.ageT);
      }
    }

    // ── 卡发射（档位消费后映射：High 全量 / Mid 盘位 stride 2 / Low 梢团顶层 8）──
    if (lod.tipTufts) {
      // Low 梢团卡：High 存活卡顶层 8 位同位姿再发射（自同一消费流映射派生）
      const top = [...c.cards].sort((a, b) => b.u - a.u).slice(0, LOW_TIP_TUFT_CARDS);
      for (const card of top) {
        bakeClusterCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.cluster.vBase, dom.cluster.vTip);
        cardsEmitted++;
      }
    } else if (lod.whorlStride > 0) {
      const byStation = new Map<number, PropinquaCardPlacement[]>();
      for (const card of c.cards) {
        const list = byStation.get(card.station);
        if (list) list.push(card);
        else byStation.set(card.station, [card]);
      }
      for (let w = 0; w < c.whorlStations.length; w += lod.whorlStride) {
        for (const card of byStation.get(c.whorlStations[w]!) ?? []) {
          bakeClusterCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.cluster.vBase, dom.cluster.vTip);
          cardsEmitted++;
        }
      }
    }
  }

  return assemblePropinquaGeometry(culm.pos, culm.nrm, culm.uv, culmAttrs.bend, culmAttrs.rand, cardPos, cardNrm, cardUv, cardRand, cardBend, {
    level,
    cardCandidates: skeleton.cardCandidates,
    cardsKept: skeleton.culms.reduce((sum, c) => sum + c.cards.length, 0),
    cardsEmitted,
    culms: skeleton.culms.map((c) => ({
      index: c.index,
      baseX: c.base.x,
      baseZ: c.base.z,
      height: c.height,
      diameter: c.breastRadius * 2,
      leanDeg: c.leanDeg,
      branchStartRatio: c.branchStartRatio,
      whorlCount: c.whorlStations.length,
      tipDroop: c.tipDroop,
      ageT: c.ageT,
      axis: c.axis.map((p) => ({ x: p.x, y: p.y, z: p.z })),
      internodes: [...c.internodes],
    })),
    totalHeight: skeleton.mainHeight,
  });
}

/**
 * Canopy 档工厂（**非构建档**——ProceduralLevel 三值外；independentCanopy 通道
 * 第四例复用〔Step 1 位 4——speciesRegistry propinqua 行 independentCanopy 字段
 * 声明 + CanopySourceCache 按 registry 单源分流，接线归 3c/合并轮〕）：整丛叶幕
 * 壳——秆线管（radial 4 × 4 段 = 32 tri/秆）+ per 秆交叉双竖壳卡（2 × 2 = 4
 * tri/秆）= 36/秆 × 11 = 396 ≤ 600（**nigra 恒 396 同构命中——Step 2 初账逐位；
 * 丛内合并预算关键位——位 3 撞带预警 DB11 成林 16–36 秆外推 512–1152 由 11 秆
 * 工程定档规避；multiplex 丛剪影合并 328 为出带预案位非主位〔位 4——本种中密
 * 散布逐秆可辨，秆线管主位 nigra 同构〕）。**同一 rng 消费流**
 * （derivePropinquaSkeleton 4565——与三构建档恒等）+ 同一骨架：壳卡吞并冠带
 * （crownBase→crownTop + 冠沿实测极值）——档间轮廓体量连续；
 * BroadleafCanopyProxy 簇场结构性不适用同判（无 stats.clusters + 远档身份 =
 * 秆线剪影非单干柱）。
 */
export function buildPropinquaCanopyGeometry(
  rng: () => number,
  profile: BambooShapeProfile = PROPINQUA_SLOT0_PROFILE,
): PropinquaGeometryResult {
  const lod = lodPlanFor(profile, 'canopy');
  const dom = PROPINQUA_CARD_V_DOMAINS;
  const skeleton = derivePropinquaSkeleton(rng, profile);

  const culm: BarkSink = { pos: [], nrm: [], uv: [] };
  const culmAttrs: PropinquaAttrSink = { bend: [], rand: [] };
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];

  for (const c of skeleton.culms) {
    // ┆秆线管：5 站 4 段 × radial 4——同轴同锥度（thinned）
    const pts = thinStations(c.axis, lod.stationStep);
    const rads = thinStations(c.radii, lod.stationStep);
    const arcTs = thinStations(c.arcT, lod.stationStep);
    const vs = arcTs.map((t) => dom.culm.vBase + t * (dom.culm.vTip - dom.culm.vBase));
    const ws = arcTs.map((t) => t * t);
    emitCulmTube(culm, culmAttrs, pts, rads, vs, ws, lod.tubeRadial, c.ageT);

    // 整丛叶幕壳：per 秆交叉双竖壳卡（切向位 + 外向位——簇心竖向居中锚定；
    // 半幅 = 冠带半高 + 余量；宽幅 = crownReach 实测极值 + 余量）
    const center = c.crownBase.clone().add(c.crownTop).multiplyScalar(0.5);
    const half = (c.crownTop.y - c.crownBase.y) / 2 + CANOPY_SHELL_MARGIN;
    const halfW = c.crownReach + CANOPY_SHELL_MARGIN;
    const ratio = THREE.MathUtils.clamp(halfW / half, 0.08, 0.85);
    const hw = 0.9; // 冠带顶位权重——梢端随动（远档叶幕整体摆动读向）
    const tangent = new THREE.Vector3(-Math.sin(c.leanAz), 0, Math.cos(c.leanAz));
    const outward = new THREE.Vector3(Math.cos(c.leanAz), 0, Math.sin(c.leanAz));
    emitShellCardCentered(
      cardPos, cardNrm, cardUv, cardRand, cardBend,
      center, tangent, half, ratio,
      shellCardRandOf(center.x, center.y, center.z, 0),
      dom.cluster.vBase, dom.cluster.vTip, hw,
    );
    emitShellCardCentered(
      cardPos, cardNrm, cardUv, cardRand, cardBend,
      center, outward, half, ratio,
      shellCardRandOf(center.x, center.y, center.z, 1),
      dom.cluster.vBase, dom.cluster.vTip, hw,
    );
  }

  return assemblePropinquaGeometry(
    culm.pos, culm.nrm, culm.uv, culmAttrs.bend, culmAttrs.rand,
    cardPos, cardNrm, cardUv, cardRand, cardBend,
    {
      level: 'canopy',
      cardCandidates: skeleton.cardCandidates,
      cardsKept: 0,
      cardsEmitted: skeleton.culms.length * 2,
      culms: skeleton.culms.map((c) => ({
        index: c.index,
        baseX: c.base.x,
        baseZ: c.base.z,
        height: c.height,
        diameter: c.breastRadius * 2,
        leanDeg: c.leanDeg,
        branchStartRatio: c.branchStartRatio,
        whorlCount: c.whorlStations.length,
        tipDroop: c.tipDroop,
        ageT: c.ageT,
        axis: c.axis.map((p) => ({ x: p.x, y: p.y, z: p.z })),
        internodes: [...c.internodes],
      })),
      totalHeight: skeleton.mainHeight,
    },
  );
}
