/**
 * runtime/procedural/tree/fortunei/fortuneiGeometry —— 菲白竹
 * （*Pleioblastus fortunei* (Van Houtte ex Munro) Nakai〔FOC vol.22 接受名；
 * FRPS 旧口径 *Sasa*〔669 页处理为翠竹 var. *pygmaea* 异名组合〕记档 Spec §1；
 * **「翠竹」名实纠缠近缘 / 菲黄竹 / 铺地竹 / 无毛翠竹 var. *disticha* 四域外
 * 不采 Spec §1/§6 域界专节**），禾本科竹亚科苦竹属**复轴混生型地被矮竹**，
 * 竹族第六成员 + **地被竹域界首证**〔草本尺度档体量域——族内唯一常态 dm 级；
 * 与 T015 草本域互引导航记档不重复立项〕+ **观叶条纹差分主位**〔族内首例
 * 叶面材质差分身份位——白条纹 = 3b 叶材质面色差读向，几何级零差分〕+
 * **复轴混生式位族内首例**〔三式集齐：单轴散生三例 ↔ 合轴丛生二例 ↔ 复轴
 * 混生首例〕+ 地被片植/林下覆盖/镶边消费语境承证位 CPU 几何生成器
 * （T030.6 Step 3a）。
 *
 * 方法 = **multiplex/ventricosa 同族丛生式方法复制**（独秆分节骨架 + 环状
 * 枝盘挂点阵 + 丛单元组装场参考系同源——契约转正定稿后现役第五例消费
 * 〔moso→nigra→multiplex→propinqua→ventricosa 谱系〕；multiplex 近基——
 * 密集丛单元 / 外向方位律 / 丛剪影 canopy 构型逐位复用），**地被矮竹差异
 * 全落发射规则与发射常数**（030.6 Step 1 待裁决位 2/4/5/6 裁定：契约零
 * 触碰成立——D31.2 阻塞例外不触发；差异面 = ①**退化单枝枝盘
 * branchesPerNode 1**〔「竿不分枝或每节仅分 1 枝」FRPS=FOC 双源 Verified
 * §2/§5——族内第三种计数型；方位律 per-node 黄金角螺旋序以
 * i×branchesPerNode×GA 步进复用，单枝下退化为近节散生挂点〔位 4——
 * 「3a 记档位」的几何落位〕；**「不分枝」极端相承载裁定（3a 记档）**：
 * 「每节仅 1 枝」=「不分枝」极端相的几何等价端——per-culm 整秆无枝独立
 * 丢弃律**不建**：破 Mid 恒 2,420 跨槽恒值锁〔profile A4/位 5——盘数
 * branchStart 全槽恒等 ⇒ 面数恒等的结构性保证〕+ 破 Low 梢团 8 卡源
 * 〔无枝秆顶层卡集空〕，满秆叶幕遮蔽相〔§3 照片双问——叶密秆隐〕下
 * 「不分枝 ↔ 仅 1 枝」视觉不可分——退化单枝本体即极端相承载，rng 恒等
 * 不破〕②**圆丘平展 reach 剖面**〔地被矮丛无外倾伞形轮廓〔近缘差分④——
 * vs multiplex 合轴丛生伞形〕+ 秆细密水平扩展成片 §3——reach 沿冠内
 * 归一位恒幅 1.0〔multiplex FAN_REACH_BASE 0.65 上宽下窄伞形的平展改写〕；
 * 卡姿 = 近水平略下垂档〔「叶取向近水平略下垂先端弯垂」§8 照片双问——
 * 俯仰基角 18° + 端位增益 26°〔multiplex 38°+32° 披挂档的下垂平展改写〕
 * + 低段平展化调制与卡尖离地钳位沿族双保险——满秆低首盘防穿地，全档
 * minY 恒 0〕③体量缩放联动〔culmCount 11 × nodeCount 22 × clumpRadius
 * 0.35 密集圆丘 28.6 株/m² 族内谱系新最高端——profile Step 2 冻结值直读；
 * 草本档 heightDomain 全槽 ⊆ [0.25, 0.60]]④**丛剪影 canopy 圆丘壳改写**
 * 〔位 6 构型裁定：multiplex/ventricosa 丛剪影合并同构第三例——外缘代表管
 * 8 管〔min(8, 11)〕+ 圆丘整丛叶幕壳；**矮丛宽/高比 ~3 的圆丘轮廓 vs 族卡
 * 语言宽高比上限 0.85 的带内适配**：代表管数沿 multiplex 8 管，壳带宽比
 * 上限提至 2.30 + 壳余量缩至 0.06m〔草本档绝对尺度锚——族常数 0.3m 余量
 * 为 m 级丛校准，0.4m 级矮丛下 ≈75% 冠高失真〕+ 带心顶/底双钳沿
 * ventricosa 小体量丛底钳位先例——壳卡不越轴顶/管基 ⇒ canopy y 比 ≈ 1
 * 落档间比率带；出带适配预案位 = 代表管数增减 + 壳余量〕。
 *
 * shared/ 层消费（D49 #4 禁逐物种复制）：cardEmit.emitCardSpatial +
 * emitShellCardCentered + treeGeometryMath（UP/posHash/shellCardRandOf；
 * 轴向抽取 = 本地 uniformStations 均匀段数映射——23 站体型的 segs 12 无
 * 整步长，恒保末站语义同 multiplex/ventricosa）。**秆管 = 本地发射器
 * emitCulmTube**（multiplex/ventricosa 同构三能力：v 节位对齐显式映射 +
 * aBend 逐顶点悬臂 + per-culm aLeafRand 龄相参数——族五例复制）。
 *
 * ── 冻结接口（3a∥3b 并行纪律，沿五前成员 F1–F6 同构；偏离零）──────────────
 *  F1 色锚单源：FORTUNEI_PRESET_COLOR_ANCHORS 在 fortuneiShapeProfile
 *     （本文件零色值；**八键单源双卡成员**：秆龄相两端两键〔弱谱〕+ 叶色
 *     三键〔绿底 + 叶背密毛灰绿 + 条纹白端主调〕+ **条纹黄端变体一键**
 *     〔族内首例观叶条纹键对 leafStripeWhite/leafStripeYellow——位 2 裁定
 *     的叶面材质差分身份位色锚承载〕+ 冠双卡两行——Step 2 冻结）；
 *  F2 uv v 域：**秆管域 [0, 0.97] ⊂ [0,1) ∥ 叶簇卡域 [2.0, 2.97] ⊂ [2,3)**，
 *     判别阈值 1.5——本文件单源导出 FORTUNEI_CARD_V_DOMAINS +
 *     FORTUNEI_UV_DOMAIN_THRESHOLD（3b 侧本地同值字面量，合并对账逐位
 *     核对；与五前成员域常量同值 = 族内卡语言域统一）；管 v = 逐秆归一
 *     弧长（节环构件 v 落位于节弧长位）；
 *  F3 attribute 契约（**零新增 attribute 名**，与五前成员逐位同集）：
 *     aLeafRand（卡级统计 jitter 源 + **秆组 = per-culm 龄相参数 ageT ∈ (0,1)
 *     常值**——3b 弱谱秆色 lerp 与叶位龄相梯度〔条纹新强老弱重映射基〕的
 *     直读单源通道）+ aBend（秆级悬臂摆幅权重：秆组逐顶点 = (归一弧长)²
 *     悬臂模态权重，卡组 = 家族公式 hw = 节位高度权重）；aSeed 实例级相位归
 *     Runtime 注入（几何零提供——库内全族先例）；
 *  F4 分组：恰 2 组 = **秆组（管 + 节环 + 顶帽梢端闭合）∥ 卡组（叶簇卡 +
 *     Low 梢团卡 + Canopy 圆丘整丛叶幕壳卡——v ∈ [2,3)）**；
 *     customProgramCacheKey 含 level 唯一归 3b；
 *  F5 build 签名：ProceduralBuild 公共签名——preset **仅透传材质工厂**
 *     createFortuneiMaterials(profile, level, preset)（**几何函数零 preset 参
 *     = 双卡几何恒等的结构性保证**〔观叶条纹卡 = 色层路由——位 2 裁定几何
 *     级零差分，dualCard 几何恒等型沿族；ventricosa 单卡后回归双卡行〕，
 *     presetSplitsGeometry 不触发）+ slot→profile 路由（morphSeed）+ level
 *     透传 + customDepthMaterial 通道（入口文件）；
 *  F6 rng 账：**1529 draw/丛恒等**——模块头消费流逐字实现（fortuneiShapeProfile
 *     模块头设计①）；posHash 派生位零 rng（秆位散布 / 水平扩展方位 /
 *     per-culm 龄相 / 卡色统计 jitter——4 位沿五前例同设）。
 *
 * ── rng 消费流（fortuneiShapeProfile 模块头设计①——逐字实现，模块级承诺）──
 *   每秆 **7 draw** 依次：① 秆高（heightDomain）② 胸径（culmDiameter 域）
 *   ③ 倾角（culmLean 域）④ 倾角方位（×外向复合——水平扩展方位律：draw 值
 *   围绕 posHash 外向主向 ±40° 扰动带映射，消费次数/序与五前成员逐位同位）
 *   ⑤ 枝下高比（branchStart 域）⑥ 枝展幅（branchReach 域）⑦ 梢部弯垂
 *   （tipDroop 域）；随后**每卡候选 3 draw** 依次：卡宽（leafCardWidth 域）→
 *   卡长宽比（leafCardAspect 域）→ 卡翻卷姿态（roll）× 44 候选/秆
 *   （nodeCount 22 × branchesPerNode 1 × clusterCardT 2 = 44——**足额消费后
 *   按枝下高段/whorlKeepRatio 丢弃映射，丢弃 = 消费后映射**）；
 *   139 draw/秆 × culmCount 11 = **1529/丛**——跨槽恒等、跨 LOD 档恒等
 *   （Low/Canopy 连续管/梢团卡/丛剪影壳全部自同一消费流映射派生）、与
 *   preset 无关（几何不读 preset——双卡同流结构性保证）。**秆高-胸径 rank
 *   配对**（同丛粗细秆混置消费侧工程位）：7 draw 原序消费后全丛 rank 重配
 *   （高秆配粗径）——纯后处理不动流。posHash 派生位：秆位（clumpRadius
 *   0.35 圆域 r,θ）/ 水平扩展主向（atan2 几何推导）/ per-culm 龄相
 *   ageT = 0.5 + (hash−0.5)×culmAgeMix / 卡色统计 jitter + 卡俯仰微抖 +
 *   盘存活门——全确定性派生零 rng。
 *
 * ── 结构实现（独秆分节骨架 + 丛单元组装场——multiplex/ventricosa 复制 +
 *    fortunei 地被矮竹差异落位〔Step 1 位 2/4/5/6 裁定〕）──────────────────
 *   ① **丛单元（复轴混生密集圆丘）**：culmCount 11 秆 posHash 散布
 *      clumpRadius 0.35 圆域（r = R×√hash 均匀盘 + θ = hash×2π——
 *      **28.6 株/m² 族内谱系新最高端**〔multiplex 17.3 / ventricosa 18.2
 *      抱团端之上——地被密集圆丘丛相 §3 照片双问 + 复轴近基簇生 + 水平
 *      扩展成片 §3；谱系第六数据点记档归族门 030.7 复核〕；丛径/丛秆数
 *      Unknown 工程定档 nigra 先例）+ 秆基 Y = 0 丛共面贴地（minY 全丛
 *      整体平移 = 0）；
 *   ② **分节秆（族值通性节间曲线）**：nodeCount 22 节 = 23 站位；节间曲线 =
 *      族值通性曲线（base 0.18 → peak 1.75 @ peakPos 0.55 → tip 0.50——
 *      profile Step 2 冻结身份组，节间数值 Unknown 零改型）逐节中位 u 线性
 *      内插后**归一缩放 Σ节间 = 涌现秆高**（A5——曲线与体量解耦；涌现中部
 *      节间 ≈3.18cm 草本档短节工程带——A6 锁工程值带 [3.0, 3.4]cm 不设
 *      现实锚断言〔propinqua 偏差记档型同型〕）；轴构 = 逐节沿 dir(θ(u))
 *      步进，θ(u) = 倾角 + tipDroop×90°×((u−0.72)/0.28)² 梢段悬臂平方弯垂
 *      曲线（静止弯垂语义；细软中档 0.35–0.55 主相〔§8 细秆软叶先端弯垂
 *      照片双问〕，槽带 [0.16, 0.72]）；半径剖面 = 族四段剖面
 *      （(0,1.0)基=胸高特征位 → (0.5,culmTaper 0.62)→(1,0.22 工程梢径比)
 *      分段线性内插——multiplex/ventricosa 同值，无窗口改型〔本种无畸形
 *      节间证据〕）；
 *   ③ **节环构件**（真节几何分档混合——沿承族五例）：High = 分枝节独立
 *      collar 环（2 站位微管 radial 5 = 10 tri/盘，半径 = 节径×(1+
 *      nodeRidgeScale×0.16)——nodeRidgeScale 0.4 = **族内最平位**〔「竿环
 *      较平坦或微有隆起」FRPS=FOC 双源 Verified §2——moso 0.5/nigra 0.7
 *      谱下端下探〕；**宿存箨近景节部色差读向候选归 3b 材质面**〔可选器官
 *      段——宿存族内例外位不建几何构件〕；满秆枝叶 ⇒ 节环沿全秆消费〕；
 *      Mid = 节隆起并入节段轮廓（whorl 站位半径 ×同因子——档间轮廓体量
 *      连续）；Low/Canopy 节纹理退化（连续管无凸起）；
 *   ④ **枝盘挂点阵（退化单枝）**：每节 1 枝（b0 唯一——「不分枝或每节仅
 *      分 1 枝」Verified；multiplex b1/b2 簇生张角分支空转归零，方位律
 *      per-node 黄金角螺旋序以 i×1×GA 步进——**退化单枝近节散生挂点**
 *      〔位 4——枝盘层叠读向弱化的几何落位〕）；**满秆枝叶低段** =
 *      branchStart [0.08, 0.12]（基部第 2–3 节 ceil(0.08×22)=2 ↔
 *      ceil(0.12×22)=3 节直读取档——「叶幕完全遮蔽秆 + 圆丘覆盖」§3 照片
 *      双问的工程定档；裸秆段概念不适用本种〔叶密秆隐 §3〕）；**圆丘平展
 *      reach 剖面**：枝展沿冠内归一位恒幅 ×1.0（**FLAT_REACH_BASE 1.0——
 *      multiplex FAN_REACH_BASE 0.65 伞形上宽下窄的平展改写**：地被矮丛
 *      无外倾伞形轮廓〔近缘差分④〕+ 水平扩展成片 §3 ⇒ 全冠均匀覆盖的
 *      圆丘读向）；clusterCardT [0.55, 1.0] 两卡/枝位（族基线带零偏离）；
 *      卡姿 = 近水平略下垂档（俯仰 18°+t×26° + posHash ±8°，roll = 第 3
 *      draw ±0.35 rad——「叶取向近水平略下垂先端弯垂」§8 照片双问；
 *      低段平展化 + 卡尖离地钳位沿 multiplex——全档 minY 恒 = 管基 0）；
 *   ⑤ **四档派生（档位只改发射——同 rng 流/轮廓体量连续/lod-spec §5.2 竹族
 *      行沿族带零新带，位 5）**：High = 真节全结构（管 22 段×radial 5×2 =
 *      220 + 顶帽 5 + 节环 10×盘 + 卡 1 枝×2 卡×2 tri×盘 = 4×盘 → 每秆
 *      225+14×盘，盘 19–20 ⇒ 491–505/秆 × 11 = **[5,401, 5,555]** ⊆ ≤8000
 *      带内 ~69% 位〔盘数 branchStart 全槽恒等 ⇒ 跨槽 band 非 slot 恒值
 *      ——band 型沿 multiplex〕）；Mid = radial 4 + 节环并入轮廓 + 枝盘
 *      stride 2（管 176 + 顶帽 4 + 卡 ⌈盘/2⌉=10 组×4 tri = 40 → 220/秆
 *      ×11 = **恒 2,420** ⊂ [2000,4000] 带内 28% 位〔位 5 Mid 下限补面
 *      初账解除——multiplex 2,940 带内下端先例同型；盘 19/20 的 ⌈/2⌉ = 10
 *      恒 ⇒ 跨槽恒值——ventricosa 2,996 恒值先例同型〕）；Low = 连续管
 *      segs 12×radial 5 = 120 + 梢团卡 8×2 = 16 → 136/秆 ×11 = **恒 1,496**
 *      ⊂ [700,1600]（nigra/multiplex/propinqua 11 秆同构恒值带同值——地被
 *      近地面小物散布 Low 实际消费弱恒值锁沿族位 5）；Canopy = **丛剪影
 *      合并**（位 6 裁定——multiplex/ventricosa 同构第三例：外缘代表管
 *      min(8, 11) = **8 管** × radial 4 × 均匀 4 段 = 256 + 圆丘整丛叶幕壳
 *      2 带 × 9 方位 × 交叉双卡 = 72 → **恒 328** ≤ 600〔**multiplex 328
 *      同值同构**——11 秆丛口径〕）；独立工厂 buildFortuneiCanopyGeometry，
 *      independentCanopy 通道第六例复用——speciesRegistry 行字段接线归
 *      3c/合并轮。
 *
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用；弱谱秆色
 *      两端 lerp + **叶面条纹载波**〔uv 长轴条带 5–10 条 + per-leaf hash
 *      相位/覆盖抖动 20–80% + 新强老弱 ageT/叶位重映射 + 档位递减——位 2
 *      裁定 3b 材质面内部，本文件仅提供 aLeafRand 通道与 culmAgeMix 谱宽〕
 *      + 披针叶簇 SDF〔单叶 6–15cm × 8–14mm Verified / 每卡 4–7 叶族内
 *      最多位 / 叶两面密毛色差〕+ 风动两尺度〔矮化域 aBend 悬臂弱化 + 叶簇
 *      高频增强再平衡——位 8〕全归 3b）；不修改 fortuneiShapeProfile（参数
 *      面缺陷回传主代理裁决）；箨/花果/笋三不建（Step 1 复核成立——宿存
 *      箨近景色差读向候选归 3b）/「不分枝」极端相独立丢弃律（见模块头①——
 *      Mid 恒值锁冲突记档不建）/竹鞭/地下系统/壁厚/叶微观/菲黄竹等四域外
 *      变体不建模（profile 模块头 Unknown/不消费记档）；每次调用 new 全部
 *      geometry（D17）；原点 = 丛底部中心（minY 精确 0——丛单元贴地语义）；
 *      变体 jitter 不进 build（Runtime 烘焙域）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { FORTUNEI_SLOT0_PROFILE } from './fortuneiShapeProfile';
import type { BambooShapeProfile } from '../bamboo/bambooShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, posHash, shellCardRandOf } from '../shared/treeGeometryMath';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 F2：双域 v 域常量（单源导出——3b 材质域门控消费禁双写）──────────

/** 菲白竹双域 v 域分配（秆管 ∥ 叶簇卡——全网格 v 单调可分，阈值 1.5；与
 *  五前成员同值 = 族内卡语言域统一） */
export interface FortuneiCardVDomains {
  /** 秆管域（逐秆归一弧长 0.0 → 0.97 ⊂ [0,1)：节环构件 v 落位节弧长位；3b
   *  秆色弱谱 lerp / 宿存箨节部色差候选按归一弧长消费） */
  culm: { vBase: number; vTip: number };
  /** 叶簇卡域（卡内根 → 尖 2.0 → 2.97 ⊂ [2,3)：u = 卡内横向 0–1 空间坐标；
   *  披针叶簇 SDF / 叶面条纹载波 / 两面色 / 卡色统计 jitter 归 3b 域） */
  cluster: { vBase: number; vTip: number };
}

/** 双域 v 域常量（冻结导出——F2 单源；3b 侧本地同值字面量，合并对账逐位核对） */
export const FORTUNEI_CARD_V_DOMAINS: FortuneiCardVDomains = {
  culm: { vBase: 0.0, vTip: 0.97 },
  cluster: { vBase: 2.0, vTip: 2.97 },
};

/** v 域判别阈值（F2 冻结：v < 1.5 ⇔ 秆管 / v ≥ 1.5 ⇔ 叶簇卡——3b 域门控单源） */
export const FORTUNEI_UV_DOMAIN_THRESHOLD = 1.5;

// ── 结构常数（工程设定——几何私有算法面；Spec 依据见 fortuneiShapeProfile
//    逐字段，此处只放机制增益与发射常数；槽间恒等。家族算法常数与 multiplex/
//    ventricosa 逐位同值〔丛生式方法复制〕，fortunei 差异 = 地被矮竹发射
//    规则组〔退化单枝 / 圆丘平展 reach / 近水平下垂卡姿 / 圆丘 canopy 壳〕
//    + 体量缩放联动）──

/** 黄金角（逐节挂点方位律步进基——族算法常数，五前成员同值；零 rng；
 *  fortunei 退化单枝下步进 = i×branchesPerNode×GA = i×GA——近节散生） */
const GOLDEN_ANGLE = 2.39996;
/** posHash 分通道盐（秆位散布 r / θ、per-culm 龄相、方位律基相、卡色统计
 *  jitter、卡俯仰微抖、盘存活门——六通道零 rng，族五例同值〔hash 通道
 *  分隔子，成员间秆位域不同 ⇒ 派生值自然互异〕） */
const SALT_CULM_R = 11.3;
const SALT_CULM_AZ = 12.7;
const SALT_CULM_AGE = 15.1;
const SALT_AZ_LAW = 16.3;
const SALT_CARD_JITTER = 17.9;
const SALT_CARD_DIP = 19.3;
const SALT_WHORL_KEEP = 21.7;
/** 工程梢径比（梢端半径/胸径半径——「近圆柱梢部略细」的内插锚；跨属通性
 *  外推锚〔culmTaper 0.62〕的分段线性第二段，族五例同值） */
const TIP_RADIUS_RATIO = 0.22;
/** 节环隆起增益（半径 ×(1 + nodeRidgeScale×本值)——High collar 与 Mid 轮廓凸
 *  起同因子：档间节环外沿逐位同径的轮廓体量连续位；强度差由 profile
 *  nodeRidgeScale 承载〔fortunei 0.4 = 竿环族内最平位——Step 2〕） */
const RIDGE_GAIN = 0.16;
/** 节环 collar 半长（米——环带工程档，族五例同值；被节间长 ×0.25 钳位
 *  〔fortunei 草本档节间 ~3.2cm ⇒ 密节处收紧〕） */
const RIDGE_HALF_LEN = 0.011;
/** 梢段弯垂起始位（归一弧长——u < 0.72 秆身通直段；「静止弯垂」两段姿态，
 *  族常数） */
const DROOP_START = 0.72;
/** 弯垂满幅角（度——tipDroop 1.0 ⇒ 梢端自垂直 +90° 近水平；fortunei 域
 *  [0.35, 0.55] 细软中档主相〔§8 照片双问〕+ 槽带 [0.16, 0.72]） */
const DROOP_MAX_DEG = 90;
/** 卡翻卷 roll 带（±rad——第 3 draw 卡翻卷姿态，族常数） */
const CARD_ROLL_BAND = 0.35;
/** 卡俯仰 posHash 抖动带（度——族常数） */
const CARD_DIP_JITTER_DEG = 8;
/** Low 梢团卡数（/秆——High 存活卡顶层 8 位同位姿再发射；结构计数类，
 *  族五例同值） */
const LOW_TIP_TUFT_CARDS = 8;
// ── multiplex 丛生式发射常数（同属同构复用——密集丛 / 外向方位律；与
//    multiplexGeometry 逐位同值，依据注记见彼处）──────────────────────────
/** 水平扩展方位扰动带（±rad——倾角方位 draw 围绕 posHash 外向主向 ±40°：
 *  外向主向确定性 + 丛内方位个体差；multiplex FAN_AZ_BAND 同值〔fortunei
 *  语义 = 复轴混生水平扩展成片 §3 的矮丛平展读向——multiplex 外倾扇开
 *  同构改写，profile 模块头设计②〕） */
const FAN_AZ_BAND = 0.6981; // 40°
/** Mid 径向段（真节简化档——radial 4 派生；High/Low = profile.culmTopology.
 *  radial 5；族降档链同构位） */
const MID_RADIAL = 4;
// ── fortunei 地被矮竹差异发射常数（Step 1 位 4/位 6 裁定的几何承载——
//    圆丘平展 reach / 近水平下垂卡姿 / 圆丘 canopy 壳；工程设定，数值锚见
//    模块头②④，记档不进 config）────────────────────────────────────────
/** 圆丘平展 reach 恒幅基（multiplex FAN_REACH_BASE 0.65 伞形上宽下窄的平展
 *  改写——1.0 ⇒ reach 沿冠内归一位恒幅：地被矮丛无外倾伞形轮廓〔近缘差分
 *  ④〕+ 秆细密水平扩展成片 §3 ⇒ 全冠均匀覆盖圆丘读向） */
const FLAT_REACH_BASE = 1.0;
/** 卡俯仰基角 / 端位增益（度——近水平略下垂档：18–44° 端位谱〔multiplex
 *  38–70° 外向垂挂披挂档的下垂平展改写〕——「叶取向近水平略下垂先端弯垂」
 *  §8 照片双问）+ 低段平展化调制（挂点高度 ramp + 卡尖离地绝对钳位——
 *  满秆低首盘位防卡尖穿地 ⇒ 全档 minY 恒 = 管基 0，multiplex 双保险同构） */
const CARD_DIP_BASE_DEG = 18;
const CARD_DIP_T_GAIN_DEG = 26;
/** 平展化 ramp 满幅位（归一弧长——u ≥ 0.5 满幅；低段 factor 渐升，multiplex
 *  同值） */
const CARD_DIP_RAMP_U = 0.5;
/** 低段平展化 factor 下限（近基枝叶平展——矮丛满秆低段全档贴地语义） */
const CARD_DIP_FLOOR = 0.3;
/** 卡尖最小离地（米——绝对钳位：挂点高度反算最大 dip 的兜底；草本档矮丛
 *  收至 0.02〔multiplex 0.03 为 m 级丛档——0.4m 级丛下 0.03 ≈ 7.5% 冠高
 *  失真〕） */
const CARD_DIP_MIN_TIP_Y = 0.02;
// ── Canopy 丛剪影合并发射常数（multiplex 同构第三例——11 秆丛取 8 代表管
//    = multiplex 同值；**圆丘壳带改写**：矮丛宽/高比 ~3 的圆丘轮廓适配）──
/** Canopy 外缘代表管数上限（丛剪影合并——距丛心降序稳定取前 8；fortunei
 *  11 秆丛 ⇒ 实取 8〔min(8, culmCount)〕——multiplex 11 秆取 8 同值同构；
 *  最高秆强制在位替换位沿 multiplex） */
const CANOPY_REPRESENTATIVE_TUBES = 8;
/** Canopy 秆线管径向段 + 轴向段数（radial 4 × 均匀 4 段 = 32 tri/管——
 *  远档丛剪影线列，multiplex 同值） */
const CANOPY_TUBE_RADIAL = 4;
const CANOPY_TUBE_SEGMENTS = 4;
/** Canopy 圆丘整丛叶幕壳带数 × 方位数（2 带〔下宽/上收——圆丘〕× 9 方位
 *  环形分布 × 交叉双卡 = 36 卡；multiplex 同值同构） */
const CANOPY_SHELL_BANDS = 2;
const CANOPY_SHELL_AZIMUTHS = 9;
/** Canopy 圆丘壳卡宽/高比上限（emitShellCardCentered ratio 钳上界——
 *  **fortunei 提至 2.30**：族常数 0.85〔multiplex/nigra〕为 m 级高丛竖壳卡
 *  语言；地被矮丛宽/高比 ~3 的圆丘剪影下 0.85 ⇒ 高度补偿使壳卡越轴顶
 *  〔y 比破档间比率带〕——圆丘平展剪影身份要求宽卡语言，草本档域界首例
 *  偏离记档归族门 030.7 复核〔profile leafCardWidth 域界首例偏离同型位〕） */
const SHELL_RATIO_CAP = 2.3;
/** Canopy 叶幕壳宽/高余量（米——壳吞并冠带 + 卡外沿的远读剪影余量；
 *  **fortunei 缩至 0.06**：族常数 0.3 为 m 级丛校准〔multiplex 丛幅 ~4.5m
 *  ≈ 7%〕，0.4m 级矮丛下 0.3 ≈ 75% 冠高失真——草本档绝对尺度锚缩档，
 *  ≈ 冠幅 8% 比例位对齐） */
const CANOPY_SHELL_MARGIN = 0.06;
/** 圆丘整丛壳下带/上带宽度比例（下带 0.9×maxR——圆丘下宽上收的带间差；
 *  vs multiplex 0.62 伞形〔上带全幅〕的圆丘改写：两带近等宽微收） */
const CANOPY_LOWER_BAND_WIDTH = 0.9;
/** 圆丘整丛壳带心高度位（2 带 = 0.3/0.8 冠高分位——下带压低贴地被覆盖相；
 *  multiplex 0.25/0.75 微调） */
const CANOPY_BAND_CENTERS = [0.3, 0.8] as const;
/** 圆丘整丛壳带 aBend 高度权重（下带 0.55 / 上带 0.9——远档叶幕随动权重） */
const CANOPY_BAND_HW = [0.55, 0.9] as const;
/** 壳顶越轴顶松弛量（米——带心顶钳的 slack：canopy y 顶由外缘管末站承担，
 *  壳顶最多越轴顶 2cm 内不破 y 比带余量——草本档矮丛保留绝对值，
 *  ventricosa 小体量先例同值） */
const CANOPY_SHELL_TOP_SLACK = 0.02;
/** 壳底越轴底钳位（米——带心底钳至壳底 ≥ 管基面 0，ventricosa 小体量丛
 *  新增位同构：矮丛下带心低位驱动的带心下移会使壳卡底越管基 ⇒ minY 贴地
 *  平移破坏档间同源 y 常量差〔harness ⑦ <5mm〕——底钳到 0） */
const CANOPY_SHELL_BOTTOM_SLACK = 0;

// ── 轴向站点抽取（均匀段数映射——23 站体型的 segs 12 无整步长；恒保末站，
//    语义同 multiplex/ventricosa uniformStations：末站保留 ⇒ 秆顶档间同高
//    〔spanRatio y 带机制〕）────

/**
 * 均匀 N 段站点抽取（list[round(i×last/segments)] for i ∈ [0, segments]——
 * 首末站恒含；segments ≥ 站点数−1 时原数组透传〔High/Mid 全站位〕）。
 * multiplex 同构复制（22 站 → fortunei 23 站〔nodeCount 22〕，整步长不可得
 * 同判）：确定性消费后映射不破 rng 恒等。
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
interface FortuneiLodPlan {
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

function lodPlanFor(profile: BambooShapeProfile, level: ProceduralLevel): FortuneiLodPlan {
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
interface FortuneiCardPlacement {
  /** 卡根边中点（节位 + 外向偏移挂点） */
  root: THREE.Vector3;
  /** 卡长轴向（根 → 尖：近水平略下垂档） */
  dir: THREE.Vector3;
  /** 卡宽轴向（滚转后） */
  side: THREE.Vector3;
  /** 卡面法线（side × dir ⇒ winding·normal = +1） */
  normal: THREE.Vector3;
  /** 卡宽（米——rng 域涌现） */
  width: number;
  /** 卡长（米 = 宽 × 长宽比涌现——披针垂挂聚合卡 1.6–2.1） */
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
interface FortuneiCulmSkeleton {
  index: number;
  /** 丛内秆基（Y = 0 丛共面——posHash 散布 clumpRadius 0.35 密集圆丘域） */
  base: THREE.Vector3;
  /** 涌现秆高（= Σ 节间轴弧长——A5 归一不变量） */
  height: number;
  /** 胸径半径（rank 配对后终值） */
  breastRadius: number;
  leanDeg: number;
  /** 水平扩展复合方位（outwardAz ± FAN_AZ_BAND——外向主向承载） */
  leanAz: number;
  branchStartRatio: number;
  branchReach: number;
  tipDroop: number;
  /** per-culm 龄相参数（posHash——3b 弱谱秆色 lerp + 叶位条纹龄相梯度单源通道） */
  ageT: number;
  /** 23 轴站位（节间步进 + 梢段弯垂曲线） */
  axis: THREE.Vector3[];
  /** 逐站位归一弧长（0 → 1） */
  arcT: number[];
  /** 逐站位半径（族四段剖面内插——未含节环凸起） */
  radii: number[];
  /** 22 节间长（归一缩放后——族值通性曲线涌现） */
  internodes: number[];
  /** 枝盘站位序（≥ 枝下高首盘的站位索引——满秆叶幕低段起） */
  whorlStations: number[];
  /** 存活挂点阵卡（候选 44/秆足额消费后丢弃映射——退化单枝每盘 2 卡） */
  cards: FortuneiCardPlacement[];
  /** 冠带位（Canopy 壳派生基） */
  crownBase: THREE.Vector3;
  crownTop: THREE.Vector3;
  /** 冠沿实测极值（卡尖——相对秆基） */
  crownReach: number;
}

/** 丛骨架（11 秆 + 全 rng 消费完成——发射阶段零 rng） */
interface FortuneiSkeleton {
  culms: FortuneiCulmSkeleton[];
  /** 卡候选总数（culmCount × nodeCount × branchesPerNode × clusterCardT.length） */
  cardCandidates: number;
  /** 主秆涌现高（体量轴涌现值——同源风动树高锚候选） */
  mainHeight: number;
}

/** 节间曲线比率（族值通性曲线三段锚线性内插——A5 三段序身份，族同构） */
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

/** 族半径剖面（(0,1.0)基=胸高特征位 → (0.5,culmTaper)通性锚 → (1,TIP) 分段线性
 *  ——multiplex/ventricosa 同构，fortunei 无畸形节间窗口改型） */
function baseRadiusAt(u: number, breastRadius: number, taper: number): number {
  if (u <= 0.5) return breastRadius * (1 + (taper - 1) * (u / 0.5));
  return breastRadius * (taper + (TIP_RADIUS_RATIO - taper) * ((u - 0.5) / 0.5));
}

/** 水平扩展复合方位（自秆位外向方向 ± 扰动带——外向主向零 rng，multiplex 同构） */
function fanLeanAz(outwardAz: number, draw: number): number {
  return outwardAz + (draw - 0.5) * 2 * FAN_AZ_BAND;
}

/**
 * 丛骨架派生（rng 消费全责任段——**1529 draw 恒等**：每秆 7 draw 定序 + 每卡
 * 候选 3 draw × 44 足额〔消费后丢弃——枝下段/存活门判据均消费后映射〕；
 * posHash 派生位零 rng〔秆位 / 水平扩展主向 / 龄相 / 卡 jitter〕；rank 配对 =
 * 全丛 draw 后纯重排不动流）。骨架不读 level/preset——四档全同源（双卡
 * 成员无几何分源位）。
 */
function deriveFortuneiSkeleton(rng: () => number, profile: BambooShapeProfile): FortuneiSkeleton {
  const culms: FortuneiCulmSkeleton[] = [];
  const rawDiameters: number[] = [];
  const nodeCount = profile.nodeCount;

  for (let c = 0; c < profile.culmCount; c++) {
    // ── posHash 派生位之一：秆位散布（clumpRadius 0.35 圆域 r,θ——零 rng；
    //    密集圆丘 28.6 株/m² 族内谱系新最高端——谱系第六数据点归族门记档）──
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

    // ── 水平扩展方位律（multiplex 外向方位律同构复用——零 rng 主向 + draw
    //    扰动复合；语义 = 复轴混生水平扩展成片 §3 的矮丛平展读向）──
    const baseR = Math.hypot(base.x, base.z);
    const outwardAz =
      baseR > 1e-4
        ? Math.atan2(base.z, base.x)
        : posHash(base.x, 0, base.z, SALT_AZ_LAW) * Math.PI * 2;
    const leanAz = fanLeanAz(outwardAz, leanDraw);

    // ── posHash 派生位之二：per-culm 龄相（中龄锚 ± 谱宽半幅——零 rng；3b 侧
    //    弱谱秆色 lerp + 叶位条纹龄相梯度〔新强老弱重映射基〕的直读单源）──
    const ageT = 0.5 + (posHash(base.x, 0, base.z, SALT_CULM_AGE) - 0.5) * profile.culmAgeMix;

    // ── 分节轴：族值通性曲线归一（A5）+ 梢段弯垂曲线步进 ──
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

    // ── 枝盘站位（满秆叶幕结构性涌现——首盘第 2–3 节〔branchStart 0.08–0.12 ×
    //    22 节 ceil ⇒ 2/3〕⇒ 涌现枝盘 19–20 盘/秆〔退化单枝弱化带——
    //    specAnchor null 位 9：自然枝盘数 Unknown 不冒充现实锚〕〕──
    const firstWhorl = Math.ceil(branchStartRatio * nodeCount);
    const whorlStations: number[] = [];
    for (let i = firstWhorl; i < nodeCount; i++) whorlStations.push(i);

    // ── 挂点阵卡候选（每候选 3 draw 足额消费——枝下段/存活门判据均消费后
    //    映射；**退化单枝方位律**：每节 1 枝 b0 唯一——per-node 基方位黄金角
    //    螺旋序以 i×branchesPerNode×GA 步进〔= i×GA——近节散生挂点，位 4〕；
    //    **圆丘平展 reach 剖面**：FLAT_REACH_BASE 1.0 恒幅〔multiplex 伞形
    //    0.65+0.35×位的平展改写——地被圆丘全覆盖相〕；「不分枝」极端相 =
    //    退化单枝本体承载〔模块头①裁定——独立丢弃律不建〕〕──
    const azLawPhase = posHash(base.x, base.y, base.z, SALT_AZ_LAW) * Math.PI * 2;
    const cards: FortuneiCardPlacement[] = [];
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
          // 退化单枝方位律：b0 唯一 = per-node 基方位（黄金角逐节步进——近节散生）
          const nodeAz = azLawPhase + i * profile.branchesPerNode * GOLDEN_ANGLE;
          const az = b === 0 ? nodeAz : nodeAz + Math.sign(b - 0.5) * 0; // 单枝下 b=0 唯一（防御式——branchesPerNode 1 时无第二枝）
          const hOut = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
          const u = arcT[i]!;
          // 圆丘平展 reach 剖面（恒幅——地被矮丛全冠均匀覆盖，非 multiplex 上宽下窄伞形）
          const reach = t * branchReach * FLAT_REACH_BASE;
          const root = axis[i]!.clone().addScaledVector(hOut, reach);
          // 卡姿：近水平略下垂档（18–44° 端位谱——§8 照片双问）+ 低段平展化
          // 调制（挂点高度 ramp + 卡尖离地绝对钳位——满秆低首盘防卡尖穿地，
          // 全档 minY 恒 0）
          const dipFactor = THREE.MathUtils.clamp(u / CARD_DIP_RAMP_U, CARD_DIP_FLOOR, 1);
          const dipWantedDeg =
            (CARD_DIP_BASE_DEG +
              t * CARD_DIP_T_GAIN_DEG +
              (posHash(root.x, root.y, root.z, SALT_CARD_DIP + i * 0.11) - 0.5) * 2 * CARD_DIP_JITTER_DEG) *
            dipFactor;
          const cardLen = width * aspect;
          // **roll 幅度贴地钳位（fortunei 新增——草本档矮丛域界首例适配）**：
          // multiplex 的 dip 钳位预留〔width×0.3〕在 m 级丛下 roll 侧偏
          // 〔sin(roll)×半宽〕占比可忽略；0.4m 级矮丛下近基卡 roll 侧偏可达
          // 冠高 ~8% ⇒ 卡顶点穿地 → 全丛贴地平移抬升〔High/Low 卡集差 ⇒ 档间
          // y 跨度漂移〕。钳 roll 幅度使 side.y×半宽 ≤ root.y − 离地余量
          // 〔消费后值映射——rng 恒等不破，multiplex 倾角方位外向复合同判〕。
          const rollBudget = Math.asin(
            THREE.MathUtils.clamp((root.y - CARD_DIP_MIN_TIP_Y) / Math.max(width * 0.5, 1e-6), 0, 1),
          );
          const rollEff = THREE.MathUtils.clamp(roll, -rollBudget, rollBudget);
          // 钳位预留：卡尖离地 + 根边侧偏余量（rollEff 后 side.y 分量 × 半宽）
          const maxDipByTip = Math.asin(
            THREE.MathUtils.clamp((root.y - CARD_DIP_MIN_TIP_Y - width * 0.3) / Math.max(cardLen, 1e-6), 0, 1),
          );
          const dip = Math.min(THREE.MathUtils.degToRad(dipWantedDeg), maxDipByTip);
          const dir = hOut.clone().multiplyScalar(Math.cos(dip)).addScaledVector(UP, -Math.sin(dip)).normalize();
          const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dir, rollEff).normalize();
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
      radii: arcT.map((u) => baseRadiusAt(u, rawDiameter / 2, profile.culmTaper)),
      internodes,
      whorlStations,
      cards,
      crownBase: axis[firstWhorl]!.clone(),
      crownTop: axis[nodeCount]!.clone(),
      crownReach: 0,
    });
  }

  // ── 秆高-胸径 rank 配对（同丛粗细秆共存消费侧工程位——draw 后纯重排零消费）──
  const byHeight = [...culms].sort((a, b) => a.height - b.height);
  const sortedDiameters = rawDiameters.slice().sort((a, b) => a - b);
  for (let rank = 0; rank < byHeight.length; rank++) {
    const culm = byHeight[rank]!;
    culm.breastRadius = sortedDiameters[rank]! / 2;
    culm.radii = culm.arcT.map((u) => baseRadiusAt(u, culm.breastRadius, profile.culmTaper));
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
//    族五例复制；平行传输标架同族算法）────────

/** 秆管发射属性伴生槽（与 BarkSink.pos 逐顶点同步追加） */
interface FortuneiAttrSink {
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
  attrs: FortuneiAttrSink,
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
  attrs: FortuneiAttrSink,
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
export interface FortuneiGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 档位回显（'high' | 'mid' | 'low' | 'canopy'——canopy = 独立工厂档） */
    level: ProceduralLevel | 'canopy';
    /** 秆组三角（管 + 节环 + 顶帽——组 0 实测） */
    culmTriangles: number;
    /** 卡组三角（叶簇卡 / 梢团卡 / 圆丘整丛叶幕壳卡——组 1 实测） */
    cardTriangles: number;
    /** 总三角（= culmTriangles + cardTriangles） */
    totalTriangles: number;
    /** 卡候选总数（968/丛——足额消费的结构计数） */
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
function assembleFortuneiGeometry(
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
  stats: Omit<FortuneiGeometryResult['stats'], 'culmTriangles' | 'cardTriangles' | 'totalTriangles'>,
): FortuneiGeometryResult {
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
  if (!geometry) throw new Error('程序化资产 asset_bamboo_fortunei 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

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
  card: FortuneiCardPlacement,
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

/** 逐秆 stats 映射（build/canopy 共用） */
function culmStatsOf(c: FortuneiCulmSkeleton) {
  return {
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
  };
}

/**
 * 主生成入口（构建档 high/mid/low）：rng + shapeProfile + level → 合并几何 +
 * 账目。**零 preset 参**（F5——preset 仅透传材质工厂 createFortuneiMaterials
 * 色层路由〔双卡 default ∥ striped：观叶条纹卡 = 色层路由零几何差分——位 2
 * 裁定；preset 维零 profile 字段 + 几何零 preset 参 = 双卡几何恒等的结构性
 * 保证，ventricosa 单卡后回归双卡行〕）。profile 缺省 = slot-0 标准组合
 * （锚点回落——单测直调便捷路径）；level 缺省 'high'。发射阶段零 rng——
 * 骨架派生（deriveFortuneiSkeleton 1529 draw）与档位发射两段式。
 */
export function buildFortuneiGeometry(
  rng: () => number,
  profile: BambooShapeProfile = FORTUNEI_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
): FortuneiGeometryResult {
  const lod = lodPlanFor(profile, level);
  const dom = FORTUNEI_CARD_V_DOMAINS;
  const skeleton = deriveFortuneiSkeleton(rng, profile);

  const culm: BarkSink = { pos: [], nrm: [], uv: [] };
  const culmAttrs: FortuneiAttrSink = { bend: [], rand: [] };
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  let cardsEmitted = 0;

  for (const c of skeleton.culms) {
    // ── 秆管（均匀站点抽取 + Mid 节隆起并入轮廓 / High collar 后置——四档同源）──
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

    // ── 节环 collar（High——满秆枝叶 ⇒ 节环沿全秆消费；隆起强度 =
    //    nodeRidgeScale 0.4 竿环族内最平位；宿存箨近景节部色差读向归 3b）──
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
        // collar v 落位节弧长位（与主管同映射 ±0.01 微带——节环纹理定位；
        // 带宽两端同钳入秆管域 [vBase, vTip]——F2 域单源约束）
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
      const byStation = new Map<number, FortuneiCardPlacement[]>();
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

  return assembleFortuneiGeometry(culm.pos, culm.nrm, culm.uv, culmAttrs.bend, culmAttrs.rand, cardPos, cardNrm, cardUv, cardRand, cardBend, {
    level,
    cardCandidates: skeleton.cardCandidates,
    cardsKept: skeleton.culms.reduce((sum, c) => sum + c.cards.length, 0),
    cardsEmitted,
    culms: skeleton.culms.map(culmStatsOf),
    totalHeight: skeleton.mainHeight,
  });
}

/**
 * Canopy 档工厂（**非构建档**——ProceduralLevel 三值外；independentCanopy 通道
 * 第六例复用〔位 6——speciesRegistry fortunei 行 independentCanopy 字段声明 +
 * CanopySourceCache 按 registry 单源分流，接线归 3c/合并轮〕）：**丛剪影合并**
 * （位 6 裁定主位——multiplex/ventricosa 丛剪影同构第三例：地被矮丛远档身份
 * = 整丛圆丘剪影非逐秆线〔叶幕完全遮蔽秆 §3 照片双问 + 片植地毯化远读 §9〕）：
 * 外缘代表管 min(8, culmCount 11) = **8 管**（距丛心降序稳定取前 8 + 最高秆
 * 强制在位——multiplex 同构；radial 4 × 均匀 4 段 = 32 tri/管 → 256）+
 * 圆丘整丛叶幕壳（2 带 × 9 方位 × 交叉双卡 = 36 卡 × 2 tri = 72）= **328 ≤ 600
 * 恒值**（multiplex 328 同值同构——11 秆丛口径）。**同一 rng 消费流**
 * （deriveFortuneiSkeleton 1529——与三构建档恒等）+ 同一骨架；y 比由代表管
 * 末站保留承担（uniformStations 恒含末站 ⇒ 秆顶档间同高）。**圆丘壳带改写**
 * （宽高比上限 2.30 + 余量 0.06m + 下宽上收 0.9 带比——矮丛宽/高比 ~3 的
 * 圆丘剪影适配，族常数 0.85/0.3 为 m 级高丛竖壳语言不可沿用——模块头④）。
 * BroadleafCanopyProxy 簇场结构性不适用同判（无 stats.clusters + 远档身份
 * = 丛剪影非单干柱）。
 */
export function buildFortuneiCanopyGeometry(
  rng: () => number,
  profile: BambooShapeProfile = FORTUNEI_SLOT0_PROFILE,
): FortuneiGeometryResult {
  const dom = FORTUNEI_CARD_V_DOMAINS;
  const skeleton = deriveFortuneiSkeleton(rng, profile);

  const culm: BarkSink = { pos: [], nrm: [], uv: [] };
  const culmAttrs: FortuneiAttrSink = { bend: [], rand: [] };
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

  // ── 外缘代表管（丛剪影外沿——距丛心降序稳定排序取前 min(8, 11) = 8 管
  //    〔multiplex 11 秆同值口径——内部 3 秆壳吞并〕；最高秆强制在位
  //    〔剪影外沿含最高点 ⇒ canopy y 顶 = 全丛轴顶，spanRatio y 比机制前提〕）──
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

  // ── 圆丘整丛叶幕壳（2 带 × 9 方位 × 交叉双卡——环形分布壳卡包络，
  //    multiplex 同构 + 圆丘带比/宽高比上限/余量改写〔模块头④〕）──
  const phase = posHash(crownMaxR, crownH, crownBaseY, SALT_AZ_LAW) * Math.PI * 2;
  for (let band = 0; band < CANOPY_SHELL_BANDS; band++) {
    const bandHalfW =
      (band === CANOPY_SHELL_BANDS - 1 ? crownMaxR : crownMaxR * CANOPY_LOWER_BAND_WIDTH) + CANOPY_SHELL_MARGIN;
    // half = max(带半高 + 余量半幅, 带宽需求/宽高比上限)——圆丘剪影宽卡语言
    // （上限 2.30——族常数 0.85 为 m 级高丛竖壳，矮丛宽/高比 ~3 下高度补偿
    // 会使壳卡越轴顶破 y 比带）；带心顶钳（壳顶不得越全丛轴顶 + slack——
    // canopy y 顶由代表管末站承担）+ 底钳（壳底 ≥ 管基 0——ventricosa 小体量
    // 丛底钳位先例同构）
    const half = Math.max(
      crownH / (CANOPY_SHELL_BANDS * 2) + CANOPY_SHELL_MARGIN * 0.5,
      bandHalfW / SHELL_RATIO_CAP,
      // **壳卡高下限 = 轴顶 + slack（fortunei 新增）**：圆丘壳半高由带宽/
      // 宽高比上限派生〔crownMaxR 主导——矮丛下可低于丛高 ⇒ canopy y 跨度
      // 收缩破档间 y 比带〕；下限锚 = canopy y 顶承担位〔代表管末站〕同值
      // ⇒ 壳卡高 ≥ 全丛轴顶——y 比由代表管与壳共同承担恒 ≈1
      crownTopY + CANOPY_SHELL_TOP_SLACK,
    );
    const centerY = Math.max(
      half * 0.5 - CANOPY_SHELL_BOTTOM_SLACK, // 壳底 ≥ −slack：不越管基
      Math.min(
        crownBaseY + CANOPY_BAND_CENTERS[band]! * crownH,
        crownTopY + CANOPY_SHELL_TOP_SLACK - half * 0.5,
      ),
    );
    const ratio = THREE.MathUtils.clamp(bandHalfW / half, 0.08, SHELL_RATIO_CAP);
    const hw = CANOPY_BAND_HW[band]!;
    for (let j = 0; j < CANOPY_SHELL_AZIMUTHS; j++) {
      const az = phase + (j * Math.PI * 2) / CANOPY_SHELL_AZIMUTHS;
      const radial = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
      const tangential = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az));
      const center = new THREE.Vector3(0, centerY, 0);
      // 交叉双卡（径向 + 切向——multiplex per-culm 双卡语义的整丛化；卡身份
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

  return assembleFortuneiGeometry(
    culm.pos, culm.nrm, culm.uv, culmAttrs.bend, culmAttrs.rand,
    cardPos, cardNrm, cardUv, cardRand, cardBend,
    {
      level: 'canopy',
      cardCandidates: skeleton.cardCandidates,
      cardsKept: 0,
      cardsEmitted: CANOPY_SHELL_BANDS * CANOPY_SHELL_AZIMUTHS * 2,
      culms: skeleton.culms.map(culmStatsOf),
      totalHeight: skeleton.mainHeight,
    },
  );
}
