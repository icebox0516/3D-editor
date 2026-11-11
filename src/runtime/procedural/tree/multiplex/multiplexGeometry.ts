/**
 * runtime/procedural/tree/multiplex/multiplexGeometry —— 孝顺竹
 * （*Bambusa multiplex* (Lour.) Raeusch. ex Schult. & Schult. f.〔异名
 * *B. glaucescens* / *B. nana* 等；禾本科竹亚科簕竹属灌木型常绿丛生竹，竹族
 * 第三成员 + **丛生式首证** + 竹篱消费场景承证位 + BambooShapeProfile 契约
 * 转正定稿后〔D37.2，2026-11-10〕首个消费者〕）CPU 几何生成器（T030.3
 * Step 3a）。方法 = **nigra/moso 同族方法复制**（独秆分节骨架 + 环状枝盘
 * 挂点阵 + 丛单元组装场参考系同源——契约转正后现役第三例），**丛生式差异
 * 全落发射规则与发射常数**（030.3 待裁决位 1 裁定：契约零触碰复核成立——
 * 全量落既有 config 数值面，D31.2 阻塞例外不触发；差异面 = ①抱团密丛
 * ②伞形外倾扇开 ③簕竹属多枝簇生 ④满秆枝叶 ⑤密叶簇卡 aspect：
 * ① 丛单元抱团（clumpRadius 0.45 × culmCount 11——17.3 株/m² 族内最密
 *    紧聚端 vs nigra 密集散布端 0.8〔5.5 株/m²〕/ moso 松散大半径端 2.2
 *    〔0.33 株/m²〕——散生 ∥ 丛生双式位的丛生端值域，nigra 位 6「密集 ≠
 *    丛生」辨析的正主位）；
 * ② **伞形外倾方位律（multiplex 新增派生位——profile 模块头设计②第 4 位，
 *    零 rng）**：扇开主向 = 自秆位外向方向 outwardAz = atan2(base.z, base.x)
 *    确定性几何推导（Spec §3「地上秆从极小基部密集发出、向上扇形散开」
 *    Verified emergent，非契约字段——位 1 裁定②）；倾角方位 draw 围绕主向
 *    扰动：leanAz = outwardAz + (draw−0.5)×2×FAN_AZ_BAND ±40°——**第 4 draw
 *    消费次数/序不变恒等不破**，扇开主向零 rng；
 * ③ **簕竹属多枝簇生方位律（枝盘语言种级差异——位 1 裁定③，二分枝一粗一
 *    细方位序的簕竹属改写）**：每节 3 枝〔branchesPerNode config 上调〕=
 *    b0 主枝满幅（「主枝稍较粗长」central slightly dominant）+ b1/b2 近等粗
 *    簇生 ×0.85（subequal）；per-node 基方位 = 黄金角螺旋序逐节步进
 *    （azLawPhase + i×branchesPerNode×GOLDEN_ANGLE，族方位律精神），簇生枝
 *    围绕基方位 ±CLUSTER_AZ_SPREAD 0.6 rad 张角（同节多枝簇生读向）——
 *    零 rng 确定性规则；
 * ④ 伞形上宽下窄 reach 剖面（Spec §3 Verified [14]）：枝展沿冠内归一位
 *    ×(FAN_REACH_BASE 0.65 + 0.35×位)——**vs nigra 1−0.35×位（上段收敛）
 *    的反向**：multiplex 下段枝短上部枝长 = 出土点集中向上扩散张开的伞形
 *    扇开轮廓；
 * ⑤ 卡俯仰披挂档（DIP 38°+32°t vs nigra 28°+26°）：「枝梢下垂披挂」
 *    第一姿态 Spec §9 Verified 的几何姿态面（线形细长垂挂卡 aspect 归
 *    profile/3b））。shared/ 层消费（D49 #4 禁逐物种复制）：
 * cardEmit.emitCardSpatial + emitShellCardCentered + treeGeometryMath
 * （UP/posHash/shellCardRandOf；轴向抽取 = 本地 uniformStations 均匀段数
 * 映射——23 站体型的 segs 12 无整步长，恒保末站语义同 thinStations）。
 * **秆管 = 本地发射器 emitCulmTube**（nigra 同构三能力：v 节位对齐显式
 * 映射 + aBend 逐顶点悬臂 + per-culm aLeafRand 龄相参数——moso→nigra→
 * multiplex 三例复制）。
 *
 * ── 冻结接口（3a∥3b 并行纪律，沿 moso/nigra F1–F6 同构；偏离零）──────────────
 *  F1 色锚单源：MULTIPLEX_PRESET_COLOR_ANCHORS 在 multiplexShapeProfile
 *     （本文件零色值；十键 = default 秆两键〔弱龄相谱两端锚〕+ alphonse 秆
 *     四键〔黄底 + 绿/乳白条纹 + 新秆红粉〕+ 叶两面 + 冠双行——Step 2 冻结）；
 *  F2 uv v 域：**秆管域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3)**，
 *     判别阈值 1.5——本文件单源导出 MULTIPLEX_CARD_V_DOMAINS +
 *     MULTIPLEX_UV_DOMAIN_THRESHOLD（3b 侧本地同值字面量，合并对账逐位
 *     核对；与 moso/nigra 域常量同值 = 族内卡语言域统一）；管 v = 逐秆归一
 *     弧长（节环构件 v 落位于节弧长位）；
 *  F3 attribute 契约（**零新增 attribute 名**，与 moso/nigra 逐位同集）：
 *     aLeafRand（卡级统计 jitter 源 + **秆组 = per-culm 龄相参数 ageT ∈ (0,1)
 *     常值**——3b 弱龄相谱两端 lerp 与 alphonse 卡条纹/新秆红粉 ageT 低段
 *     读向〔位 2〕的直读单源通道）+ aBend（秆级悬臂摆幅权重：秆组逐顶点 =
 *     (归一弧长)² 悬臂模态权重，卡组 = 家族公式 hw = 节位高度权重）；aSeed
 *     实例级相位归 Runtime 注入（几何零提供——库内全族先例）；
 *  F4 分组：恰 2 组 = **秆组（管 + 节环 + 顶帽梢端闭合）∥ 卡组（叶簇卡 +
 *     Low 梢团卡 + Canopy 整丛叶幕壳卡——v ∈ [2,3)）**；customProgramCacheKey
 *     含 level 唯一归 3b；
 *  F5 build 签名：ProceduralBuild 公共签名——preset **仅透传材质工厂**
 *     createMultiplexMaterials(profile, level, preset)（**几何函数零 preset 参
 *     = 双卡几何恒等的结构性保证**，presetSplitsGeometry 不触发）+ slot→profile
 *     路由（morphSeed）+ level 透传 + customDepthMaterial 通道（入口文件）；
 *  F6 rng 账：**4433 draw/丛恒等**——模块头消费流逐字实现（multiplexShapeProfile
 *     模块头设计①）；posHash 派生位零 rng（秆位散布 / **外倾扇开方向** /
 *     per-culm 龄相 / 卡色统计 jitter——4 位，第 4 位为本资产新增仍零 rng）。
 *
 * ── rng 消费流（multiplexShapeProfile 模块头设计①——逐字实现，模块级承诺）──
 *   每秆 **7 draw** 依次：① 秆高（heightDomain）② 胸径（culmDiameter 域）
 *   ③ 倾角（culmLean 域）④ 倾角方位（×外向复合——②伞形方位律：draw 值围绕
 *   posHash 外向主向 ±40° 扰动带映射，消费次数/序与 moso/nigra 逐位同位）
 *   ⑤ 枝下高比（branchStart 域）⑥ 枝展幅（branchReach 域）⑦ 梢部弯垂
 *   （tipDroop 域）；随后**每卡候选 3 draw** 依次：卡宽（leafCardWidth 域）→
 *   卡长宽比（leafCardAspect 域）→ 卡翻卷姿态（roll）× 132 候选/秆
 *   （nodeCount 22 × branchesPerNode 3 × clusterCardT 2 = 132——**足额消费后
 *   按枝下高段/whorlKeepRatio 丢弃，丢弃 = 消费后映射**）；403 draw/秆 ×
 *   culmCount 11 = **4433/丛**——跨槽恒等、跨 LOD 档恒等（Low/Canopy 连续管/
 *   梢团卡/丛剪影壳全部自同一消费流映射派生）、与 preset 无关（几何不读
 *   preset）。**秆高-胸径 rank 配对**（同丛粗细秆共存 [13][14] Inferred 的
 *   消费侧工程位）：7 draw 原序消费后全丛 rank 重配（高秆配粗径）——纯后处理
 *   不动流。posHash 派生位：秆位（clumpRadius 0.45 圆域 r,θ）/ 外倾扇开主向
 *   （atan2 几何推导）/ per-culm 龄相 ageT = 0.5 + (hash−0.5)×culmAgeMix /
 *   卡色统计 jitter + 卡俯仰微抖 + 盘存活门 + 分枝方位律基相——全确定性派生
 *   零 rng。
 *
 * ── 结构实现（独秆分节骨架 + 丛单元组装场——nigra 复制 + multiplex 丛生式
 *    差异落位〔位 1 裁定①–⑤〕）────────────────────────────────────────
 *   ① **丛单元（合轴丛生抱团）**：culmCount 11 秆 posHash 散布 clumpRadius
 *      0.45 圆域（r = R×√hash 均匀盘 + θ = hash×2π——丛生紧聚端：抱团密丛
 *      17.3 株/m² 族内最密〔现实锚 = 起步 3–5 秆 Verified → 成年 40–100 秆
 *      Inferred 带内工程取值，秆数轴低于成年带记档归族门密度横照——位 3
 *      撞带预警的工程丛秆数定档回应〕）+ 秆基 Y = 0 丛共面贴地（minY 全丛
 *      整体平移 = 0）；
 *   ② **分节秆**：nodeCount 22 节 = 23 站位；节间曲线 = 三段比率锚（base
 *      0.18 → peak 1.75 @ peakPos 0.55 → tip 0.50——竹类通性跨属弱外推，
 *      比率组与 moso/nigra 零偏离）逐节中位 u 线性内插后**归一缩放 Σ节间 =
 *      涌现秆高**（A5——曲线与体量解耦；绝对值由本资产 Verified 带校准：
 *      锚秆高 5.5m × midRatio 1.75 ÷ 22 ≈ 43.75cm ⊂ 中部节间 30–50cm
 *      〔FRPS/FOC 双源 Verified〕——A6）；轴构 = 逐节沿 dir(θ(u)) 步进，
 *      θ(u) = 倾角 + tipDroop×90°×((u−0.72)/0.28)² 梢段悬臂平方弯垂曲线
 *      （静止弯垂语义；「尾梢近直或略弯」物种直句主相 0.40–0.56 段 + 槽带
 *      [0.22, 0.84] 挺拔/披挂端）；半径剖面 = (0, 1.0)基 =胸高特征位 →
 *      (0.5, culmTaper 0.62)→(1, 0.22 工程梢径比) 分段线性内插（跨属通性
 *      外推锚）；**伞形外倾**：culmLean 2.5–6.5° 外倾角域（vs nigra 1–3° /
 *      moso 直立）+ 外向方位律（②FAN 复合）——出土点集中向上扇形散开；
 *   ③ **节环构件**（真节几何分档混合——沿承 moso/nigra）：High = 分枝节
 *      独立 collar 环（2 站位微管 radial 5 = 10 tri/盘，半径 = 节径×
 *      (1+nodeRidgeScale×0.16)，v 落位节弧长位；nodeRidgeScale 0.5 = 「节处
 *      稍隆起、无毛」弱读向档 moso 同值同判；**满秆枝叶 ⇒ 分枝节 ≈ 全秆
 *      节位——节环沿全秆消费**）；Mid = 节隆起并入节段轮廓（whorl 站位半径
 *      ×同因子——档间轮廓体量连续：Mid 凸起外沿 = High collar 外沿逐位
 *      同径）；Low/Canopy 节纹理退化（连续管无凸起）；
 *   ④ **枝盘挂点阵（簕竹属多枝簇生——种级差异③）**：每节 3 枝 = b0 主枝
 *      满幅 + b1/b2 近等粗簇生 ×0.85 ± 0.6 rad 张角（「每节数枝乃至多枝簇生、
 *      主枝稍较粗长」FRPS/FOC 双源 Verified Spec §4——vs 刚竹属二分枝一粗
 *      一细：b1 细枝 0.72 折减的近等粗化改写）；per-node 基方位黄金角螺旋序
 *      逐节步进（零 rng 确定性）；**满秆枝叶** = branchStart [0.09, 0.18]
 *      低值端（基部第 2–3 节分枝 Verified 直句比率化——首盘第 2–4 节，涌现
 *      枝盘 18–20 盘/秆 ≈ nodeCount 量级，远超散生两例〔moso 32–38 为 60 节
 *      大型秆、nigra 12–16〕的满秆读向）；**伞形 reach 剖面**：枝展沿冠内
 *      归一位 ×(0.65 + 0.35×位)（上宽下窄——vs nigra 上段收敛的反向④）；
 *      clusterCardT [0.55, 1.0] 两卡/枝位（内位 + 端位层叠——密叶簇 5–12
 *      叶/小枝归 3b 卡内叶数非卡数）；卡姿 = 外向垂挂披挂档（俯仰 38°+
 *      t×32° + posHash ±8°，roll = 第 3 draw ±0.35 rad——Spec §9 下垂披挂
 *      第一姿态；**低段平展化**：挂点高度 ramp + 卡尖离地钳位——近基平展
 *      〔Spec §2 [14]〕防低挂卡尖穿地 ⇒ 全档 minY 恒 = 管基 0，档间贴地
 *      平移量归零——同源不变量与 spanRatio y 比的机制前提）；
 *   ⑤ **四档派生（档位只改发射——同 rng 流/轮廓体量连续/lod-spec §5.2 竹族
 *      行沿族带零新带，位 3）**：High = 真节全结构（管 22 段×radial 5 + 顶帽
 *      5 + 节环 10×盘 + 卡 12×盘 → 225+22×盘/秆；丛 total = **2475+22×Σ盘**
 *      ——涌现带 Σ盘 143–220（11×〔13,20〕盘）⇒ 5621–7315 ⊆ ≤8000 带内
 *      91% 上界位）；Mid = radial 4 + 节环并入轮廓 + 枝盘 stride 2
 *      （180/秆 + 12×⌈盘/2⌉ → **1980+12×Σ⌈盘/2⌉** ⊂ [2000,4000]——
 *      2904–3300）；Low = 连续管 segs 12×radial 5 = 120 + 梢团卡 8×2 = 16
 *      → 136/秆 ×11 = **1496 ⊂ [700,1600]**（梢团卡 = High 存活卡顶层 8 位
 *      同位姿零重派生；23 站均匀 13 站映射——恒保末站）；Canopy = **丛剪影
 *      合并非逐秆**（位 3 裁定②主位 + 位 4 预算关键位：丛生密丛远档身份 =
 *      丛剪影，外缘代表管 8 × radial 4 × 均匀 4 段 = 32/管 → 256 + 伞形
 *      整丛叶幕壳 2 带 × 9 方位 × 交叉双卡 = 36 卡 × 2 = 72 → **328 ≤ 600**
 *      恒值——vs nigra 逐秆 36/秆：丛生式 canopy 合并首例；独立工厂
 *      buildMultiplexCanopyGeometry，independentCanopy 通道第三例复用
 *      ——speciesRegistry 行字段接线归 3c/合并轮）。
 *
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用；弱龄相谱
 *      两端 lerp + alphonse 轴向条纹图案〔角向条纹 + 节间连续/过节变化〕+
 *      新秆红粉 ageT 低段 + 密叶簇 5–12 叶/卡 SDF + 基部枯箨枯色调制弱读向
 *      候选全归 3b）；不修改 multiplexShapeProfile（参数面缺陷回传主代理
 *      裁决）；箨/花果/笋三不建、枝管/壁厚/竹蔸/竹鞭/幼秆刺毛/凤尾竹与
 *      观音竹变型域外不建模（profile 模块头 Unknown/不消费记档）；每次调用
 *      new 全部 geometry（D17）；原点 = 丛底部中心（minY 精确 0——丛单元
 *      贴地语义）；变体 jitter 不进 build（Runtime 烘焙域）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MULTIPLEX_SLOT0_PROFILE } from './multiplexShapeProfile';
import type { BambooShapeProfile } from '../bamboo/bambooShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, posHash, shellCardRandOf } from '../shared/treeGeometryMath';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 F2：双域 v 域常量（单源导出——3b 材质域门控消费禁双写）──────────

/** 孝顺竹双域 v 域分配（秆管 ∥ 叶簇卡——全网格 v 单调可分，阈值 1.5；与
 *  moso/nigra 同值 = 族内卡语言域统一） */
export interface MultiplexCardVDomains {
  /** 秆管域（逐秆归一弧长 0.0 → 0.97 ⊂ [0,1)：节环构件 v 落位节弧长位；3b
   *  秆色弱龄相谱 lerp / alphonse 条纹角向图案 / 节弱节律按归一弧长消费） */
  culm: { vBase: number; vTip: number };
  /** 叶簇卡域（卡内根 → 尖 2.0 → 2.97 ⊂ [2,3)：u = 卡内横向 0–1 空间坐标；
   *  线形叶簇 SDF / 两面色 / 每卡 5–12 叶 / 卡色统计 jitter 归 3b 域） */
  cluster: { vBase: number; vTip: number };
}

/** 双域 v 域常量（冻结导出——F2 单源；3b 侧本地同值字面量，合并对账逐位核对） */
export const MULTIPLEX_CARD_V_DOMAINS: MultiplexCardVDomains = {
  culm: { vBase: 0.0, vTip: 0.97 },
  cluster: { vBase: 2.0, vTip: 2.97 },
};

/** v 域判别阈值（F2 冻结：v < 1.5 ⇔ 秆管 / v ≥ 1.5 ⇔ 叶簇卡——3b 域门控单源） */
export const MULTIPLEX_UV_DOMAIN_THRESHOLD = 1.5;

// ── 结构常数（工程设定——几何私有算法面；Spec 依据见 multiplexShapeProfile
//    逐字段，此处只放机制增益与发射常数；槽间恒等。家族算法常数与 moso/nigra
//    逐位同值〔方法复制〕，multiplex 差异 = 丛生式发射规则组 + 体型缩放联动）──

/** 黄金角（逐节簇生组方位律步进基——族算法常数，moso/nigra 同值；零 rng） */
const GOLDEN_ANGLE = 2.39996;
/** posHash 分通道盐（秆位散布 r / θ、per-culm 龄相、分枝方位律基相、卡色统计
 *  jitter、卡俯仰微抖、盘存活门——六通道零 rng，moso/nigra 同值〔hash 通道
 *  分隔子，成员间秆位域不同 ⇒ 派生值自然互异〕） */
const SALT_CULM_R = 11.3;
const SALT_CULM_AZ = 12.7;
const SALT_CULM_AGE = 15.1;
const SALT_AZ_LAW = 16.3;
const SALT_CARD_JITTER = 17.9;
const SALT_CARD_DIP = 19.3;
const SALT_WHORL_KEEP = 21.7;
/** 工程梢径比（梢端半径/胸径半径——「近圆柱梢部略细」的梢端内插锚；跨属
 *  通性外推锚〔culmTaper 0.62〕的分段线性第二段，moso/nigra 同值） */
const TIP_RADIUS_RATIO = 0.22;
/** 节环隆起增益（半径 ×(1 + nodeRidgeScale×本值)——High collar 与 Mid 轮廓凸
 *  起同因子：档间节环外沿逐位同径的轮廓体量连续位；强度差由 profile
 *  nodeRidgeScale 承载〔multiplex 0.5 = 「节处稍隆起」弱读向档 moso 同值
 *  同判〕） */
const RIDGE_GAIN = 0.16;
/** 节环 collar 半长（米——两道环合并读向的环带工程档，moso/nigra 同值；被
 *  节间长 ×0.25 钳位〔multiplex 节间 ~25cm 均值 ⇒ 密节处收紧〕） */
const RIDGE_HALF_LEN = 0.011;
/** 梢段弯垂起始位（归一弧长——u < 0.72 秆身通直段；「静止弯垂」两段姿态，
 *  族常数） */
const DROOP_START = 0.72;
/** 弯垂满幅角（度——tipDroop 1.0 ⇒ 梢端自垂直 +90° 近水平；multiplex 域
 *  [0.22, 0.84] ⇒ 19.8°–75.6° 弯垂端谱〔「尾梢近直或略弯」主相 0.40–0.56
 *  段 + 挺拔/披挂槽端〕） */
const DROOP_MAX_DEG = 90;
/** 卡翻卷 roll 带（±rad——第 3 draw 卡翻卷姿态，族常数） */
const CARD_ROLL_BAND = 0.35;
/** 卡俯仰 posHash 抖动带（度——族常数） */
const CARD_DIP_JITTER_DEG = 8;
/** Low 梢团卡数（/秆——High 存活卡顶层 8 位同位姿再发射；结构计数类，
 *  moso/nigra 同值） */
const LOW_TIP_TUFT_CARDS = 8;
// ── multiplex 丛生式差异发射常数（位 1 裁定①–⑤的几何承载——伞形扇开 /
//    多枝簇生 / 披挂姿态 / Canopy 丛剪影合并；工程设定无现实数值基准的
//    记档见 multiplexShapeProfile Unknown 节）────────────────────────────
/** 伞形外倾方位扰动带（±rad——倾角方位 draw 围绕 posHash 外向主向的个体散布
 *  带 ±40°：扇开主向确定性 + 丛内方位个体差；工程设定〔伞形轮廓 Verified
 *  [14] 方向锚，幅度工程〕） */
const FAN_AZ_BAND = 0.6981; // 40°
/** 簇生枝方位张角（rad——b1/b2 围绕 per-node 基方位 ±0.6 rad ≈ ±34° 的同节
 *  多枝簇生读向；「数枝簇生 subequal」Verified 的方位律改写幅度，工程设定） */
const CLUSTER_AZ_SPREAD = 0.6;
/** 近等粗簇生枝枝展折减（b1/b2 ×0.85 vs b0 主枝满幅——「主枝稍较粗长 central
 *  slightly dominant」的粗细差弱档 vs moso 二分枝 0.72 强档；工程设定） */
const CLUSTER_BRANCH_REACH = 0.85;
/** 伞形下段枝展比例（reach ×(0.65 + 0.35×冠内归一位)——上宽下窄伞形轮廓
 *  Verified [14]；vs nigra 上段收敛 1−0.35×位的反向；幅度工程） */
const FAN_REACH_BASE = 0.65;
/** 卡俯仰基角 / 端位增益（度——外向垂挂披挂档：枝梢下垂披挂第一姿态 Spec §9
 *  Verified 的几何姿态面，vs nigra 28°+26° 的披挂化上调；38–70° 端位谱）+
 *  **低段平展化调制**（挂点高度 ramp——近地基部枝叶平展〔Spec §2「平展叶姿」
 *  照片双问 [14]〕：满秆枝叶首盘低挂位〔第 2–4 节 ≈ 0.3–0.5m〕若满幅披挂角
 *  则卡尖穿地（70°×卡长 0.65–0.88 ⇒ −0.5m）——低段 factor 0.35 + 卡尖离地
 *  绝对钳位 0.03m 双保险 ⇒ 全档 minY 恒 = 管基 0〔秆基贴地语义〕，档间贴地
 *  平移量归零〔同源不变量 + spanRatio y 比的机制前提，nigra 挂点高位天然
 *  满足〕；梢段满幅披挂〔「枝梢下垂披挂」主位〕） */
const CARD_DIP_BASE_DEG = 38;
const CARD_DIP_T_GAIN_DEG = 32;
/** 披挂角满幅 ramp 位（归一弧长——u ≥ 0.5 满幅；低段 factor 渐升） */
const CARD_DIP_RAMP_U = 0.5;
/** 低段平展化 factor 下限（近地基部枝叶平展——首盘位 dip ×0.35） */
const CARD_DIP_FLOOR = 0.35;
/** 卡尖最小离地（米——绝对钳位：挂点高度反算最大 dip 的兜底） */
const CARD_DIP_MIN_TIP_Y = 0.03;
/** Mid 径向段（真节简化档——radial 4 派生；High/Low = profile.culmTopology.
 *  radial 5；moso 6→5→4 / nigra 5→5→4 同构降档链第三例） */
const MID_RADIAL = 4;
/** Canopy 外缘代表管数（丛剪影合并——11 秆按距丛心降序稳定取前 8 外缘管
 *  发射，内部 3 秆由整丛壳吞并；位 3 裁定②主位，工程定档） */
const CANOPY_REPRESENTATIVE_TUBES = 8;
/** Canopy 秆线管径向段 + 轴向段数（radial 4 × 均匀 4 段 = 32 tri/管——
 *  8 管 = 256；远档丛剪影线列） */
const CANOPY_TUBE_RADIAL = 4;
const CANOPY_TUBE_SEGMENTS = 4;
/** Canopy 伞形整丛叶幕壳带数 × 方位数（2 带〔下窄/上宽——伞形〕× 9 方位
 *  环形分布 × 交叉双卡 = 36 卡；位 3 预警的丛生合并预算关键位） */
const CANOPY_SHELL_BANDS = 2;
const CANOPY_SHELL_AZIMUTHS = 9;
/** Canopy 壳卡宽/高比上限（emitShellCardCentered ratio 钳上界——族卡语言
 *  宽度比上限沿 nigra 0.85；带宽需求超比时以高度补偿〔half 放大〕非破比） */
const SHELL_RATIO_CAP = 0.85;
/** Canopy 叶幕壳宽/高余量（米——壳吞并冠带 + 卡外沿的远读剪影余量；族常数
 *  moso/nigra 0.3 同值——multiplex 丛幅 ~2.5m 级 0.3m ≈ 12% 档间比率带内） */
const CANOPY_SHELL_MARGIN = 0.3;
/** 伞形整丛壳下带/上带宽度比例（下带 0.62×maxR——上宽下窄的带间差；工程
 *  设定〔伞形轮廓方向锚 + 上带全幅封顶〕） */
const CANOPY_LOWER_BAND_WIDTH = 0.62;
/** 伞形整丛壳带心高度位（2 带 = 0.25/0.75 冠高分位；工程设定） */
const CANOPY_BAND_CENTERS = [0.25, 0.75] as const;
/** 伞形整丛壳带 aBend 高度权重（下带 0.6 / 上带 0.95——远档叶幕随动权重，
 *  顶带梢端随动大） */
const CANOPY_BAND_HW = [0.6, 0.95] as const;
/** 壳顶越轴顶松弛量（米——带心顶钳的 slack：canopy y 顶由外缘管末站承担，
 * 壳顶最多越轴顶 2cm 内不破 y 比 [0.99, 1.01] 带余量） */
const CANOPY_SHELL_TOP_SLACK = 0.02;

// ── 轴向站点抽取（均匀段数映射——23 站体型的 segs 12 无整步长；恒保末站，
//    语义同 thinStations：末站保留 ⇒ 秆顶档间同高〔spanRatio y 带机制〕）────

/**
 * 均匀 N 段站点抽取（list[round(i×last/segments)] for i ∈ [0, segments]——
 * 首末站恒含；segments ≥ 站点数−1 时原数组透传〔High 全站位〕）。vs
 * thinStations 整步长抽取：multiplex 23 站〔nodeCount 22〕无法以整步长得
 * 13 站 12 段（22/12 非整），均匀线性映射为段数直读消费（culmTopology.segs
 * 12 / Canopy 4 段）——确定性消费后映射不破 rng 恒等。
 */
function uniformStations<T>(list: T[], segments: number): T[] {
  if (segments <= 0) return list; // 0 = 不抽取（High/Mid 全站位——lodPlan 哨兵值）
  const last = list.length - 1;
  if (segments >= last) return list;
  const out: T[] = [];
  for (let i = 0; i <= segments; i++) out.push(list[Math.round((i * last) / segments)]!);
  return out;
}

// ── LOD 发射计划（档位只改「发射」——骨架/rng 消费序/卡候选全档同源）──────────

/** LOD 发射档 */
interface MultiplexLodPlan {
  /** 秆管径向段（High/Low = profile.culmTopology.radial 5；Mid = 4；Canopy = 4） */
  tubeRadial: number;
  /** 轴向站点抽取段数（High/Mid = 0 全 23 站；Low = profile.culmTopology.segs
   *  12 → 13 站；Canopy = 4 → 5 站；0 = 不抽取） */
  tubeSegments: number;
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
}

function lodPlanFor(profile: BambooShapeProfile, level: ProceduralLevel): MultiplexLodPlan {
  if (level === 'high') {
    return {
      tubeRadial: profile.culmTopology.radial,
      tubeSegments: 0,
      ridgeCollars: true,
      contourBumps: false,
      topCap: true,
      whorlStride: 1,
      tipTufts: false,
    };
  }
  if (level === 'mid') {
    return {
      tubeRadial: MID_RADIAL,
      tubeSegments: 0,
      ridgeCollars: false,
      contourBumps: true,
      topCap: true,
      whorlStride: 2,
      tipTufts: false,
    };
  }
  return {
    tubeRadial: profile.culmTopology.radial,
    tubeSegments: profile.culmTopology.segs,
    ridgeCollars: false,
    contourBumps: false,
    topCap: false,
    whorlStride: 0,
    tipTufts: true,
  };
}

// ── 骨架中间记录（两段式：derive 消费 rng → 档位发射）──────────────────────

/** 叶簇卡位姿（候选足额消费后存活的挂点阵卡） */
interface MultiplexCardPlacement {
  /** 卡根边中点（节位 + 外向偏移挂点） */
  root: THREE.Vector3;
  /** 卡长轴向（根 → 尖：外向垂挂披挂档） */
  dir: THREE.Vector3;
  /** 卡宽轴向（滚转后） */
  side: THREE.Vector3;
  /** 卡面法线（side × dir ⇒ winding·normal = +1） */
  normal: THREE.Vector3;
  /** 卡宽（米——rng 域涌现） */
  width: number;
  /** 卡长（米 = 宽 × 长宽比涌现——线形细长垂挂 1.5–2.2） */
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
interface MultiplexCulmSkeleton {
  index: number;
  /** 丛内秆基（Y = 0 丛共面——posHash 散布 clumpRadius 0.45 抱团圆域） */
  base: THREE.Vector3;
  /** 涌现秆高（= Σ 节间轴弧长——A5 归一不变量） */
  height: number;
  /** 胸径半径（rank 配对后终值） */
  breastRadius: number;
  leanDeg: number;
  /** 外倾复合方位（outwardAz ± FAN_AZ_BAND——伞形扇开主向承载） */
  leanAz: number;
  branchStartRatio: number;
  branchReach: number;
  tipDroop: number;
  /** per-culm 龄相参数（posHash——3b 弱龄相谱 lerp + alphonse 卡读向单源通道） */
  ageT: number;
  /** 23 轴站位（节间步进 + 梢段弯垂曲线） */
  axis: THREE.Vector3[];
  /** 逐站位归一弧长（0 → 1） */
  arcT: number[];
  /** 逐站位半径（锥度内插——未含节环凸起） */
  radii: number[];
  /** 22 节间长（归一缩放后） */
  internodes: number[];
  /** 枝盘站位序（≥ 枝下高首盘的站位索引——满秆枝叶低段起） */
  whorlStations: number[];
  /** 存活挂点阵卡（候选 132/秆足额消费后丢弃映射） */
  cards: MultiplexCardPlacement[];
  /** 冠带位（Canopy 壳派生基） */
  crownBase: THREE.Vector3;
  crownTop: THREE.Vector3;
  /** 冠沿实测极值（卡尖——相对秆基） */
  crownReach: number;
}

/** 丛骨架（11 秆 + 全 rng 消费完成——发射阶段零 rng） */
interface MultiplexSkeleton {
  culms: MultiplexCulmSkeleton[];
  /** 卡候选总数（culmCount × nodeCount × branchesPerNode × clusterCardT.length） */
  cardCandidates: number;
  /** 主秆涌现高（体量轴涌现值——同源风动树高锚候选） */
  mainHeight: number;
}

/** 节间曲线比率（三段锚线性内插——A5 三段序身份曲线，族同构） */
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

/** 秆半径剖面（(0,1.0)基=胸高特征位 → (0.5,culmTaper)通性锚 → (1,TIP) 分段线性） */
function culmRadiusAt(u: number, breastRadius: number, taper: number): number {
  if (u <= 0.5) return breastRadius * (1 + (taper - 1) * (u / 0.5));
  return breastRadius * (taper + (TIP_RADIUS_RATIO - taper) * ((u - 0.5) / 0.5));
}

/** 伞形外倾复合方位（②FAN 方位律：自秆位外向方向 ± 扰动带——扇开主向零 rng） */
function fanLeanAz(outwardAz: number, draw: number): number {
  return outwardAz + (draw - 0.5) * 2 * FAN_AZ_BAND;
}

/**
 * 丛骨架派生（rng 消费全责任段——**4433 draw 恒等**：每秆 7 draw 定序 + 每卡
 * 候选 3 draw × 132 足额〔消费后丢弃〕；posHash 派生位零 rng〔秆位 / 外倾
 * 主向 / 龄相 / 卡 jitter〕；rank 配对 = 全丛 draw 后纯重排不动流）。骨架不读
 * level/preset——四档 × 双卡全同源。
 */
function deriveMultiplexSkeleton(rng: () => number, profile: BambooShapeProfile): MultiplexSkeleton {
  const culms: MultiplexCulmSkeleton[] = [];
  const rawDiameters: number[] = [];
  const nodeCount = profile.nodeCount;

  for (let c = 0; c < profile.culmCount; c++) {
    // ── posHash 派生位之一：秆位散布（clumpRadius 0.45 圆域 r,θ——零 rng；
    //    丛生紧聚端抱团密丛 17.3 株/m²）──
    const hR = posHash(c * 3.13, 0.77, 0.21, SALT_CULM_R);
    const hAz = posHash(0.57, c * 2.31, 0.83, SALT_CULM_AZ);
    const scatterR = profile.clumpRadius * Math.sqrt(hR);
    const scatterAz = hAz * Math.PI * 2;
    const base = new THREE.Vector3(Math.cos(scatterAz) * scatterR, 0, Math.sin(scatterAz) * scatterR);

    // ── 每秆 7 draw（F6 冻结序：秆高/胸径/倾角/倾角方位/枝下高比/枝展幅/弯垂）──
    const height = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 1
    const rawDiameter = profile.culmDiameterMin + rng() * profile.culmDiameterSpan; // 2
    const leanDeg = profile.culmLeanMin + rng() * profile.culmLeanSpan; // 3
    const leanDraw = rng(); // 4 倾角方位（外向复合——消费次数/序不变）
    const branchStartRatio = profile.branchStartMin + rng() * profile.branchStartSpan; // 5
    const branchReach = profile.branchReachMin + rng() * profile.branchReachSpan; // 6
    const tipDroop = profile.tipDroopMin + rng() * profile.tipDroopSpan; // 7
    rawDiameters.push(rawDiameter);

    // ── 伞形外倾方位律（multiplex 新增派生位——零 rng 主向 + draw 扰动复合）：
    //    自秆位外向方向 atan2（丛心 → 秆位）确定性推导；秆位近丛心时以 posHash
    //    回退方位（r = R×√hash > 0 但理论可极小——回退保确定性稳定）──
    const baseR = Math.hypot(base.x, base.z);
    const outwardAz =
      baseR > 1e-4
        ? Math.atan2(base.z, base.x)
        : posHash(base.x, 0, base.z, SALT_AZ_LAW) * Math.PI * 2;
    const leanAz = fanLeanAz(outwardAz, leanDraw);

    // ── posHash 派生位之二：per-culm 龄相（中龄锚 ± 谱宽半幅——零 rng；3b 侧
    //    弱龄相谱 lerp + alphonse 卡 ageT 低段读向的直读单源）──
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

    // ── 枝盘站位（满秆枝叶结构性涌现——首盘第 2–4 节〔branchStart 0.09–0.18 ×
    //    22 节 ceil ⇒ 2–4〕⇒ 涌现枝盘 18–20 盘/秆 ≈ nodeCount 量级，远超散生
    //    两例〔位 8 记档〕；slot-4 园林疏枝相 0.28–0.38 ⇒ 13–15 盘〕──
    const firstWhorl = Math.ceil(branchStartRatio * nodeCount);
    const whorlStations: number[] = [];
    for (let i = firstWhorl; i < nodeCount; i++) whorlStations.push(i);

    // ── 挂点阵卡候选（每候选 3 draw 足额消费——枝下段/存活门丢弃 = 消费后映射；
    //    **簕竹属多枝簇生方位律**：per-node 基方位黄金角序 + b0 主枝满幅 +
    //    b1/b2 近等粗 ±0.6 rad 簇生张角〔③种级差异〕；**伞形 reach 剖面**：
    //    ×(0.65+0.35×冠内位) 上宽下窄〔④〕）──
    const azLawPhase = posHash(base.x, base.y, base.z, SALT_AZ_LAW) * Math.PI * 2;
    const cards: MultiplexCardPlacement[] = [];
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
          // 簇生方位律：b0 主枝 = per-node 基方位（黄金角逐节步进）；b1/b2 簇生枝
          // 围绕基方位 ± 张角（(b+1)/2 步进错开两枝）——同节多枝簇生读向
          const nodeAz = azLawPhase + i * profile.branchesPerNode * GOLDEN_ANGLE;
          const az = b === 0 ? nodeAz : nodeAz + Math.sign(b - 1.5) * CLUSTER_AZ_SPREAD;
          const hOut = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
          const u = arcT[i]!;
          // 伞形 reach 剖面（上宽下窄——vs nigra 1−0.35×冠内位的反向）
          const reachRise = FAN_REACH_BASE + (1 - FAN_REACH_BASE) * ((u - branchStartRatio) / crownSpan);
          const reach = t * branchReach * reachRise * (b === 0 ? 1 : CLUSTER_BRANCH_REACH);
          const root = axis[i]!.clone().addScaledVector(hOut, reach);
          // 卡姿：外向垂挂披挂档（俯仰基 38° + 端位增益 32° + posHash 微抖——
          // 枝梢下垂披挂第一姿态 Spec §9 Verified，⑤披挂化上调）+ **低段平展化
          // 调制**（挂点高度 ramp factor + 卡尖离地绝对钳位——近地基部平展
          // 〔Spec §2 [14]〕防低挂卡尖穿地，⑤：全档 minY 恒 = 管基 0）
          const dipFactor = THREE.MathUtils.clamp(u / CARD_DIP_RAMP_U, CARD_DIP_FLOOR, 1);
          const dipWantedDeg =
            (CARD_DIP_BASE_DEG +
              t * CARD_DIP_T_GAIN_DEG +
              (posHash(root.x, root.y, root.z, SALT_CARD_DIP + i * 0.11) - 0.5) * 2 * CARD_DIP_JITTER_DEG) *
            dipFactor;
          const cardLen = width * aspect;
          // 钳位预留：卡尖离地 + 根边侧偏余量（roll 后 side.y 分量 × 半宽——
          // 卡四角最低点 = root − |side.y|×halfW − sin(dip)×len）
          const maxDipByTip = Math.asin(
            THREE.MathUtils.clamp((root.y - CARD_DIP_MIN_TIP_Y - width * 0.3) / Math.max(cardLen, 1e-6), 0, 1),
          );
          const dip = Math.min(THREE.MathUtils.degToRad(dipWantedDeg), maxDipByTip);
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
            rand: posHash(root.x, root.y, root.z, SALT_CARD_JITTER + k * 3.7 + b), // 卡色统计 jitter（posHash 派生位之三）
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

  // ── 秆高-胸径 rank 配对（同丛粗细秆共存 [13][14] Inferred 消费侧——draw 后纯重排零消费）──
  const byHeight = [...culms].sort((a, b) => a.height - b.height);
  const sortedDiameters = rawDiameters.slice().sort((a, b) => a - b);
  for (let rank = 0; rank < byHeight.length; rank++) {
    const culm = byHeight[rank]!;
    culm.breastRadius = sortedDiameters[rank]! / 2;
    culm.radii = culm.arcT.map((u) => culmRadiusAt(u, culm.breastRadius, profile.culmTaper));
  }

  // ── 冠带水平外沿（Canopy 丛壳宽幅基——卡尖实测极值，零 rng）──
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
//    moso→nigra→multiplex 三例复制；平行传输标架同族算法）────────

/** 秆管发射属性伴生槽（与 BarkSink.pos 逐顶点同步追加） */
interface MultiplexAttrSink {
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
  attrs: MultiplexAttrSink,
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
  attrs: MultiplexAttrSink,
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
export interface MultiplexGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 档位回显（'high' | 'mid' | 'low' | 'canopy'——canopy = 独立工厂档） */
    level: ProceduralLevel | 'canopy';
    /** 秆组三角（管 + 节环 + 顶帽——组 0 实测） */
    culmTriangles: number;
    /** 卡组三角（叶簇卡 / 梢团卡 / 整丛叶幕壳卡——组 1 实测） */
    cardTriangles: number;
    /** 总三角（= culmTriangles + cardTriangles） */
    totalTriangles: number;
    /** 卡候选总数（1452/丛——足额消费的结构计数） */
    cardCandidates: number;
    /** 存活卡数（枝下段/存活门丢弃后——High 口径；Canopy = 0〔壳模式不发叶簇卡〕） */
    cardsKept: number;
    /** 本档烘焙卡数（High = cardsKept / Mid = 盘位 stride 子集 / Low = 梢团 8×秆 /
     *  Canopy = 整丛壳 36） */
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
      /** 轴站位（贴地后——弯垂曲线单调性断言面；23 点） */
      axis: { x: number; y: number; z: number }[];
      /** 节间长序列（22——A5 归一 + 三段序断言面） */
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
function assembleMultiplexGeometry(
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
  stats: Omit<MultiplexGeometryResult['stats'], 'culmTriangles' | 'cardTriangles' | 'totalTriangles'>,
): MultiplexGeometryResult {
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
  if (!geometry) throw new Error('程序化资产 asset_bamboo_multiplex 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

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
  card: MultiplexCardPlacement,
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
 * 账目。**零 preset 参**（F5——preset 仅透传材质工厂 createMultiplexMaterials
 * 色层路由〔default 原变种绿秆常态 ∥ alphonse 花秆品种相——轴向条纹图案〕，
 * 几何零差分 = 双卡几何恒等的结构性保证；presetSplitsGeometry 不触发）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径）；level 缺省
 * 'high'。发射阶段零 rng——骨架派生（deriveMultiplexSkeleton 4433 draw）与
 * 档位发射两段式。
 */
export function buildMultiplexGeometry(
  rng: () => number,
  profile: BambooShapeProfile = MULTIPLEX_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
): MultiplexGeometryResult {
  const lod = lodPlanFor(profile, level);
  const dom = MULTIPLEX_CARD_V_DOMAINS;
  const skeleton = deriveMultiplexSkeleton(rng, profile);

  const culm: BarkSink = { pos: [], nrm: [], uv: [] };
  const culmAttrs: MultiplexAttrSink = { bend: [], rand: [] };
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  let cardsEmitted = 0;

  for (const c of skeleton.culms) {
    // ── 秆管（均匀站点抽取 + Mid 节隆起并入轮廓 / High collar 后置）──
    const bump = 1 + profile.nodeRidgeScale * RIDGE_GAIN;
    const baseRadii = lod.contourBumps
      ? c.radii.map((r, i) => (c.whorlStations.includes(i) ? r * bump : r)) // Mid：节环并入节段轮廓（外沿 = High collar 同径）
      : c.radii;
    const pts = uniformStations(c.axis, lod.tubeSegments);
    const rads = uniformStations(baseRadii, lod.tubeSegments);
    const arcTs = uniformStations(c.arcT, lod.tubeSegments);
    const vs = arcTs.map((t) => dom.culm.vBase + t * (dom.culm.vTip - dom.culm.vBase));
    const ws = arcTs.map((t) => t * t); // (归一弧长)² 悬臂模态——梢段响应集中
    emitCulmTube(culm, culmAttrs, pts, rads, vs, ws, lod.tubeRadial, c.ageT);

    // ── 顶帽（梢端闭合——High/Mid）──
    if (lod.topCap) {
      const tip = c.axis[c.axis.length - 1]!;
      const tipPrev = c.axis[c.axis.length - 2]!;
      emitCulmTopCap(culm, culmAttrs, tip, tipPrev, c.radii[c.radii.length - 1]!, lod.tubeRadial, dom.culm.vTip, c.ageT);
    }

    // ── 节环 collar（High——满秆枝叶 ⇒ 分枝节 ≈ 全秆节位，节环沿全秆消费；
    //    隆起强度 = nodeRidgeScale 0.5「节处稍隆起」弱读向档 moso 同值）──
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
        // 定位；带宽两端同钳入秆管域 [vBase, vTip]——F2 域单源约束）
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
      const byStation = new Map<number, MultiplexCardPlacement[]>();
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

  return assembleMultiplexGeometry(culm.pos, culm.nrm, culm.uv, culmAttrs.bend, culmAttrs.rand, cardPos, cardNrm, cardUv, cardRand, cardBend, {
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
 * 第三例复用〔位 4——speciesRegistry multiplex 行 independentCanopy 字段声明 +
 * CanopySourceCache 按 registry 单源分流，接线归 3c/合并轮〕）：**丛剪影合并**
 * （位 3 裁定②主位——丛生密丛远档身份 = 丛剪影非逐秆线列，vs moso/nigra
 * 逐秆管 + per 秆壳卡的合并首例）：外缘 8 代表管（11 秆按距丛心降序稳定取
 * 前 8——剪影外沿；radial 4 × 均匀 4 段 = 32 tri/管 → 256）+ 伞形整丛叶幕壳
 * （2 带〔下窄 0.62 / 上宽 1.0——伞形上宽下窄〕× 9 方位环形 × 交叉双卡
 * = 36 卡 × 2 tri = 72）= **328 ≤ 600 恒值**（丛生密丛预算关键位——位 3 预警
 * 成年 40–100 秆逐秆外推 1280+ ≫600 由丛剪影合并构型规避；代表管数/壳带
 * 构型 = 3a 工程定档，profile 模块头 Canopy 初账 ≈328 的实测承证）。
 * **同一 rng 消费流**（deriveMultiplexSkeleton 4433——与三构建档恒等）+ 同一
 * 骨架：内部 3 秆不发射管由整丛壳吞并（档间轮廓体量连续——壳吞并冠带外沿
 * 实测极值 + 余量）；y 比由外缘管末站保留承担（uniformStations 恒含末站 ⇒
 * 秆顶档间同高）。BroadleafCanopyProxy 簇场结构性不适用同判（无 stats.clusters
 * + 远档身份 = 丛剪影非单干柱——丛生密丛更甚）。
 */
export function buildMultiplexCanopyGeometry(
  rng: () => number,
  profile: BambooShapeProfile = MULTIPLEX_SLOT0_PROFILE,
): MultiplexGeometryResult {
  const dom = MULTIPLEX_CARD_V_DOMAINS;
  const skeleton = deriveMultiplexSkeleton(rng, profile);

  const culm: BarkSink = { pos: [], nrm: [], uv: [] };
  const culmAttrs: MultiplexAttrSink = { bend: [], rand: [] };
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];

  // ── 丛冠域派生基（全丛实测极值——壳带/代表管选取，零 rng）──
  let crownBaseY = Infinity;
  let crownTopY = -Infinity;
  let crownMaxR = 0;
  for (const c of skeleton.culms) {
    crownBaseY = Math.min(crownBaseY, c.crownBase.y);
    crownTopY = Math.max(crownTopY, c.crownTop.y);
    crownMaxR = Math.max(crownMaxR, Math.hypot(c.base.x, c.base.z) + c.crownReach);
  }
  const crownH = Math.max(1e-6, crownTopY - crownBaseY);

  // ── 外缘代表管（丛剪影外沿——距丛心降序稳定排序取前 8；**最高秆强制在位**
  //    （垂直极值不落外缘 8 内时替换末位 ⇒ 剪影含最高点 ⇒ canopy y 顶 = 全丛
  //    轴顶，spanRatio y 比机制前提）；其余内部秆壳吞并）──
  const ranked = [...skeleton.culms].sort((a, b) => {
    const rA = Math.hypot(a.base.x, a.base.z);
    const rB = Math.hypot(b.base.x, b.base.z);
    return rB - rA || a.index - b.index;
  });
  const picks = ranked.slice(0, Math.min(CANOPY_REPRESENTATIVE_TUBES, ranked.length));
  const tallest = skeleton.culms.reduce((m, c) => (c.height > m.height ? c : m), skeleton.culms[0]!);
  if (picks.length > 0 && !picks.includes(tallest)) picks[picks.length - 1] = tallest;
  for (const c of picks) {
    const pts = uniformStations(c.axis, CANOPY_TUBE_SEGMENTS);
    const rads = uniformStations(c.radii, CANOPY_TUBE_SEGMENTS);
    const arcTs = uniformStations(c.arcT, CANOPY_TUBE_SEGMENTS);
    const vs = arcTs.map((t) => dom.culm.vBase + t * (dom.culm.vTip - dom.culm.vBase));
    const ws = arcTs.map((t) => t * t);
    emitCulmTube(culm, culmAttrs, pts, rads, vs, ws, CANOPY_TUBE_RADIAL, c.ageT);
  }

  // ── 伞形整丛叶幕壳（2 带 × 9 方位 × 交叉双卡——环形分布竖壳卡包络）──
  const phase = posHash(crownMaxR, crownH, crownBaseY, SALT_AZ_LAW) * Math.PI * 2;
  for (let band = 0; band < CANOPY_SHELL_BANDS; band++) {
    const bandHalfW =
      (band === CANOPY_SHELL_BANDS - 1 ? crownMaxR : crownMaxR * CANOPY_LOWER_BAND_WIDTH) + CANOPY_SHELL_MARGIN;
    // half = max(带半高 + 余量半幅, 带宽需求/宽高比上限)——带宽需求超族卡语言
    // 宽高比上限时以高度补偿（带间重叠 = 密丛剪影加浓读向）非破比；
    // **带心顶钳**（壳顶不得越全丛轴顶 + slack——canopy y 顶由外缘管末站
    // 承担〔spanRatio y 比机制〕：带宽需求驱动的 half 放大时带心自适应下移，
    // xz 覆盖由 halfW 全额保住非以 y 越顶换宽）
    const half = Math.max(crownH / (CANOPY_SHELL_BANDS * 2) + CANOPY_SHELL_MARGIN * 0.5, bandHalfW / SHELL_RATIO_CAP);
    const centerY = Math.min(
      crownBaseY + CANOPY_BAND_CENTERS[band]! * crownH,
      crownTopY + CANOPY_SHELL_TOP_SLACK - half * 0.5,
    );
    const ratio = THREE.MathUtils.clamp(bandHalfW / half, 0.08, SHELL_RATIO_CAP);
    const hw = CANOPY_BAND_HW[band]!;
    for (let j = 0; j < CANOPY_SHELL_AZIMUTHS; j++) {
      const az = phase + (j * Math.PI * 2) / CANOPY_SHELL_AZIMUTHS;
      const radial = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
      const tangential = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az));
      const center = new THREE.Vector3(0, centerY, 0);
      // 交叉双卡（径向 + 切向——同 nigra per-culm 双卡语义的整丛化；卡身份
      // rand = 卡沿外沿点散列错相，posHash 零 rng）
      const edge = center.clone().addScaledVector(radial, bandHalfW);
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        center, radial, half, ratio,
        shellCardRandOf(edge.x, edge.y, edge.z, 0),
        dom.cluster.vBase, dom.cluster.vTip, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        center, tangential, half, ratio,
        shellCardRandOf(edge.x, edge.y, edge.z, 1),
        dom.cluster.vBase, dom.cluster.vTip, hw,
      );
    }
  }

  return assembleMultiplexGeometry(
    culm.pos, culm.nrm, culm.uv, culmAttrs.bend, culmAttrs.rand,
    cardPos, cardNrm, cardUv, cardRand, cardBend,
    {
      level: 'canopy',
      cardCandidates: skeleton.cardCandidates,
      cardsKept: 0,
      cardsEmitted: CANOPY_SHELL_BANDS * CANOPY_SHELL_AZIMUTHS * 2,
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
