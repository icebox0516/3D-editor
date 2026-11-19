/**
 * runtime/procedural/tree/viburnum/viburnumShapeProfile —— 珊瑚树 shapeProfile
 * 数值面（T014.3 Step 2，灌木家族契约**第三实例化 = 定稿后首个纯消费成员**——
 * 契约 = ../shrub/shrubShapeProfile（ShrubShapeProfile 定稿 2026-10-05；本文件
 * **零字段增删/改名/类型变化纯消费**——51/51 逐字段消费复核（9 接口 51 声明属性：
 * 槽 profile 侧 46 + preset 维 5），第三例定稿稳定性验证〔任务书待裁决位 10〕；
 * 若现字段缺口即停手报主代理走 D31.2，不静默改契约）。**灌木族第三成员**（体量
 * 偏高段典型带 + 宽幅首例 + FRPS 点名城市绿篱种）+ **荚蒾属首例**；方法承接：
 * 骨架 = 族内多干基盘丛发射全链（euonymus 014.1 起）；**对生叶对列卡 = euonymus
 * 同语言第二成员零新卡式**（挂点律同族同类——恒对生整枝连续四源，待裁决位 1
 * 「对列卡复用 + SDF 差分位改写」的参数面侧：卡式/挂点律/K 组织全承，先端钝头
 * 渐尖 + 矩圆轮廓 + 弱齿谱归 3b SDF 差分位）；花卡 = 圆锥序卡（lagerstroemia
 * 同型复制——待裁决位 2，几何/材质 3a/3b 位，本文件只承 presets 双卡组织）。
 *
 * 职责：珊瑚树（*Viburnum odoratissimum* Ker-Gawl.，忍冬科/五福花科/荚蒾科三
 *      口径记档〔FRPS Caprifoliaceae ｜ FOC Adoxaceae ｜ 现行接受 Viburnaceae，
 *      命名位〕；常绿灌木或小乔木——「高达10 (-15) 米」志书锚 = 两型合并上限）
 *      枝干 / 包络 / 叶簇参数的**数值面**。**消费主体 = var. awabuki 日本珊瑚树
 *      （法国冬青——中国城市绿篱栽培主体三证〔FRPS 35a「长江下流各地常见栽培」
 *      + FOC 30b Comment + 宣城学名栏〕）**：awabuki 档（叶 7–13(–16)cm / 花期
 *      5–6 月 / 果熟 9–10 月 / 较规则波状浅钝锯齿）为主消费锚，正种宽带（叶至
 *      20cm / 花期 4–5 月）记档域外。全部数值依据 docs/research/
 *      viburnum-reference.md（**Spec Version 1.0**，主代理 D38 终审 2026-10-06
 *      零修正：硬数值抽查 6/6 逐位一致 + P1 三问一致）珊瑚树自己的现实事实重定；
 *      逐字段三标注之一 + Evidence Status 同族先例组织。**先例的数值是证据不是
 *      家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（014.3 任务书待裁决位，2026-10-06——执行依据
 *    不再复议）──
 *   叶语言 = 对列卡复用 + SDF 差分位改写（裁定 1：恒对生四源挂点律前提成立——
 *   本文件 phaseStep π 对生二列 + 整枝均匀内布点 + K 对生对组织承 euonymus 同
 *   语言；叶尺寸 7–13(–16)cm 大叶档纯参数位 = leafWidth/leafAspect 域）；花建账
 *   blossom 双卡（裁定 2：圆锥序卡 lagerstroemia 同型 + 白→黄白同簇转色 age 场
 *   —— 3a/3b 位；**常绿 + 5–6 月花 ⇒ 成叶同域零键控第三例**——本文件双卡均
 *   natural 承载）；果不建模（裁定 3：Non-showy 权威——零果字段）；体量域
 *   heightDomain 3–6m 典型带 + 宽幅首例（裁定 4——10(–15)m 老株与绿篱消费带
 *   1.2–2.5m 均域外记档）；presets 两卡 default + blossom 无 clipped 无变体
 *   （裁定 5——'Variegatum' 查证不成立）；皮不立号第三例维持 + 枝龄 v 域门控
 *   消费（裁定 6——twigColor 绿红端 ↔ oldStemColor 灰褐端两色字段承载谱系两端
 *   ；瘤状皮孔微起伏 = 3b 可选档）；防火绿篱语义 meta 记档不建视觉位（裁定 7
 *   ——零参数位）；M25 机位档 / 注册面 / precedents 加行（裁定 8/9——3c/收尾
 *   位，本文件零足迹）；契约零改动纯消费验证（裁定 10——本文件执行）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 常绿叶态 ∥ blossom 花季花叶同放——
 *    「同槽同消费次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承
 *    014.1 双包络 / 014.2 双卡分源同法第三例）──
 *   ① 骨架 / 干 / 枝 / 簇位生成**不读 preset**——两卡源逐位同流（同 seed 同
 *      骨架）；② 每簇位卡候选 K = clusterLeavesL3/L4 = 8（结构计数类：槽间恒等
 *      **且卡源间恒等**——K 不进卡分源表 = 恒等的结构性保证）；③ preset 差异
 *      全部落在「卡内容分源」——叶 SDF ∥ 圆锥序花 SDF（3b 材质分源 + 3a 卡路由
 *      ，花位 = 顶生序卡〔「生于具两对叶的幼枝顶」FRPS 直句〕顶位×外代固定
 *      派生零 rng——3a 位），零新增 rng ⇒ 同槽两卡源 rng 消费次数逐位恒等。
 *      **包络恒 natural**（两卡均 envelopeType='natural'——花相类 preset 经卡
 *      内容分源不改包络，契约 ShrubEnvelopeSwitch doc 泛化句 014.2 消费实证
 *      第二例；clipped 不建〔裁定 5——高绿篱墙/绿墙形制与修剪几何「球」机制不
 *      匹配，盒形包络需新契约位属 D31.2 域记档归族门〕）。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/
 *    viburnumShapeSlots.test.ts 逐项断言锚数据〔参数面自检：模块头摘要 vs
 *    数据行一致性 + 拓扑展开，拦截笔误类缺陷——012.1 childPlan 笔误实证〕）──
 *   基干 = 4 干 → 枝级展开 [4, 8, 16, 32, 64]（childPlan 2/2/2/2 叉——首过渡
 *   干→L1 近地面分枝位 + 逐级）；
 *   簇位 = L3 32×4 + L4 64×4 = **384**（末两级挂簇——每枝 4 位，整枝均匀对生
 *   的内布点计划）；
 *   卡候选 = 384 × K(=8) = **3072**（双卡分源共用；K = 4 对生对——**大叶对列
 *   卡负调档**：euonymus 小叶 K12 = 6 对 vs 本例 2–3 倍大叶 → 每簇对数 6→4；
 *   预算折衷：K=12 时 384×12×2 + 皮 2296 = 11504 仍带内但 0.09–0.16 大卡 ×
 *   12 张/簇簇内过密且无回调必要 → 收 8——「大叶对列卡构型介于 euonymus 小叶
 *   多卡与 pittosporum 轮盘少大卡之间」〔任务书裁定 9 预算带第三数据点定位〕）；
 *   皮面 = 基盖 4×6 + 基干管 4×6×6×2 + L1 8×5×4×2 + L2 16×4×3×2 + L3 32×4×2×2
 *          + L4 64×3×2×2 = **2296**；
 *   High 总面结构性上限 = 皮 2296 + 卡候选 3072×2 = **8440 ≤ 灌木候选带 20000**
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测；余量 11560
 *   探针回调）。
 *
 * ── LOD 候选带（lod-spec §5.2 灌木行 / precedents/shrub.md——High ≤ 20000 /
 *    Mid 2500–5000 / Low 800–1600 / Canopy ≤ 500；实测锁定归 3a/3c 探针回填，
 *    本文件只承结构性上限）── 预算带第三数据点初值定位：结构性上限 8440 ⊆
 *    pittosporum 第二数据点实测带 High 5934–8482 内（大体量 3–6m 丛域 × 体量
 *    负调拓扑的合域——同量级预期，探针复核）。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——第三成员：从族先例索引校准
 *    终值带起步）──
 *   密度三旋钮从 014.1 修复轮终值起步：cardKeepRatio **0.95**（0.72 首版壳带
 *   阈值塌陷教训承接）；channelRadius **按干径与卡宽换算非直接复用**（viburnum
 *   3–6m 大体量干径同比放大——裁定 4「干径正调」+ 卡半宽 0.045–0.08 → 0.10）；
 *   clusterMinSeparation **按簇尺度标定**（014.1 教训 + 014.2 换算三链先例——
 *   字段注详）；canopyDensity **0.93**（Dense/Erect/Rounded [6] + 「枝繁叶茂，
 *   遮蔽效果好」[7]——介于 euonymus 0.92 / pittosporum 0.94 的密生定性中高位）。
 *   卡尺度 = 真叶宽 4–9cm〔awabuki 生产锚 (3–)4–9cm [2]——3cm 下端与正种 20cm
 *   宽带域外记档〕× ≈2 家族单叶映射系数（euonymus 第一实例口径：真叶宽 2–3cm
 *   → 卡宽 0.04–0.06 同款）→ **卡宽 0.09–0.16**（族内最大卡——真叶 2–3 倍差分
 *   的参数面承载；9cm 大叶端 ×2 = 0.18 → 密生丛面卡叠收敛 −2cm 工程收敛记档）。
 *   实测偏差 3a/3c 探针回调记档（涌现值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（照片弱读 2–4+ P1 Inferred——**工程定档带 3–5 取 4**
 *   ：体量负调〔3–6m 大丛干数收敛 vs euonymus 7 / pittosporum 6〕+ Dense/
 *   Erect「枝干挺直」[6][7] + thicket-forming [P1] + 预算承载）；分枝角绝对值
 *   （全源零句——Erect/挺直 [6][7] 定性读向工程定档 5–20°）；绿篱消费档绝对
 *   档位（照片 1.2–2.5m 修剪语境——**不进自然态域**，裁定 4）；果各熟度比例
 *   （无源——果不建模）；新叶色差（FOC「green when young」主锚——红叶读向
 *   无源不立）。
 *   不建模：果（核果 8 × 5–6mm 先红后黑四源——**NC State「Non-showy」权威
 *   裁定** + @M25 亚像素 + 果期 9–10 月 vs 身份季时窗——**果卡线第四数据点
 *   记档归族门**：族内三成员投票倾向不开线，零果字段）；10(–15)m 单干小乔木
 *   化老株（两型并载上限的老株语境域外——heightDomain 3–6 典型带）；绿篱修剪
 *   态 1.2–2.5m（裁定 5 clipped 不建——盒形包络新契约位归族门）；'Variegatum'
 *   变体（两轮园艺源查证不成立——市售为 V. tinus / V. lantana 他种）；装饰边花
 *   （FOC「without large sterile radiant flowers」全孕性直句——不建边花层）；
 *   雄蕊花药黄（「蕊不显」弱表达不建账）；awabuki 花冠钟状筒 vs 正种辐状两式
 *   （朵级归 3b SDF——辐状 7mm [1][2] 主锚）；瘤状皮孔近景微起伏（裁定 6 = 3b
 *   可选档可见度不承诺）；防火/滞尘语义（裁定 7 meta 记档不建视觉位）。
 *
 * 边界：珊瑚树资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/blossom 结构级——骨架共享 rng
 *      恒等〕+ slot→profile 路由，见 assets/asset_shrub_viburnum.asset，Step 3a
 *      交付）；**三域卡组 v 域（叶 [0,2.97] ∥ 花簇 [3.0,5.95] ∥ 皮 [6.0,6.97]
 *      族规范第二数据点起）由 3a/3b 定，参数面不越界**；比率字段以 heightDomain
 *      涌现树高为基；角度字段以度存、弧度算（childPlan.phaseStep 弧度口径）；
 *      颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双卡分源键（014.3 待裁决位 2/5——**双 preset 卡**：default = 常绿深绿
 *  宽幅密丛长季身份卡（绿墙/绿屏读向自然态承载——Hedge/Screen/Privacy 消费位
 *  [6]）∥ blossom = 5–6 月花季花叶同放混布卡（cerasifera 型 + 常绿成叶同域零键
 *  控第三例）；命名沿 yedoensis/euonymus/pittosporum presetSplitsGeometry 先例。
 *  无 clipped 卡（裁定 5）、无变体卡（'Variegatum' 查证不成立）。 */
export type ViburnumCardPresetId = 'default' | 'blossom';

/**
 * 双卡分源切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双卡源 rng 消费恒等的结构性
 * 保证，见模块头设计 ①②③；测试锁 schema 封闭）。**两卡源包络恒 natural**：花相
 * preset 经卡内容分源不改包络（圆锥序覆冠 on 同一多干丛发射骨架——「completely
 * covering the plant」[6] 覆冠直句的花位 = 顶生序卡挂枝顶，包络参考系 = 槽
 * profile 的 envelope* 字段组不变）；shearedSurface 两态零占位（专路不实现——
 * 契约 doc 泛化句 014.2 消费实证第二例）。组织沿 pittosporum blossom 先例
 * （PITTOPORUM_CARD_PRESETS 同构）。
 */
export const VIBURNUM_CARD_PRESETS: Record<ViburnumCardPresetId, ShrubEnvelopeSwitch> = {
  /** default = 常绿深绿宽幅密丛长季身份卡（「上面深绿色有光泽」[1] 四源深绿 +
   *  Dense [6] + 遮蔽效果好 [7]——绿墙/绿屏消费语义的自然态读向）。 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** blossom = 5–6 月花季花叶同放混布卡（圆锥序宽尖塔白花覆冠 [1][2][6]——白→
   *  黄白同簇转色 age 场 + 顶生序卡语言归 3a/3b；**成叶同域零键控**——常绿 + 花
   *  季成叶同放，无幼叶相键控）。包络与 default 逐字段相同（卡内容分源——零包络
   *  差异）。 */
  blossom: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**自然态中龄宽幅密丛个体**——树高锚 **4.5m**
 * （NC State 典型带 3–6m [6] 中位——Width 15–20ft 宽 ≥ 高的宽幅大灌木主消费档；
 * 志书 10(–15)m = 小乔木化/老株上限域外记档〔裁定 4〕；绿篱消费带 1.2–2.5m =
 * 修剪语境不进自然态域）、**多干挺直宽幅密丛包络**（干数带 3–5 中位 4——体量
 * 负调 + Dense/Erect「枝干挺直」[6][7] + thicket [P1]；w/h 1.12 宽端——**族内
 * 首例宽幅**：NC State 宽 ≥ 高 ⊂ 族工程带 [0.74, 1.22] 上段；密生 0.93——
 * Dense/枝繁叶茂/遮蔽好 [6][7]）、**近地面分枝 + 中高位密生地板**（密丛遮蔽
 * 读向 0.58 + childPlan 首过渡 ts 0.16 低位分枝）、**对生叶对列卡整枝均匀挂点**
 * （K = 8 = 4 对生对 + 内布点 0.26/0.22 + π 对生二列——euonymus 同语言第二
 * 成员）。结构计数类（basalStemCount / stems·levels radial·segs / childPlan /
 * 簇位数 / K / stemRank 数组长度）与叶身份类（卡尺寸 / 长宽比域 / 枝干色组）
 * 全槽恒等；槽差异全部落连续形态参数。
 */
export const VIBURNUM_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **4.5m**（域中值 = NC State Dimensions
   *  Height 10–20ft 典型带 [6] 中位——**Verified 主锚**；Bean's「10 to 25 ft」
   *  [5] 同带互证；全槽域 ⊆ 典型带 [3.0, 6.0]：下端 = 典型带下段、上端 = 典型带
   *  上段——**10(–15)m 小乔木化老株域外记档**〔FRPS＝FOC 双志书逐字同，裁定 4〕
   *  ；绿篱消费带 1.2–2.5m = 修剪语境不进自然态域）。**同源风动树高锚**：3b
   *  材质摆幅归一直读本域涌现值（锚同步轮无独立锚值——M25 档大体量摆幅档归
   *  3b）。【体量域机制 = 家族共性候选；域锚 = 珊瑚树特有（NC State 典型带
   *  Verified [5][6]）】 */
  heightDomain: [4.25, 0.5],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档无志书锚——P1 照片双问「multi-
   *  stemmed thicket-forming (2–4+ basal stems)」Inferred 弱读）→ **工程定档带
   *  3–5 中位 4**（裁定 4「干数档按体量负调」：3–6m 大体量丛干数收敛——vs
   *  euonymus 7〔1.1m〕/ pittosporum 6〔1.5m〕的体量谱系负调 + Dense/Erect
   *  「枝干挺直」[6][7] 直立丛 + thicket [P1] 多干身份 + 预算承载〔4 干 ×
   *  childPlan 2/2/2/2 → 簇位 384 × K8 → 结构性上限 8440 ≤ 20000，模块头〕；
   *  **干径正调**经 heightDomain 涌现树高的几何侧比例承载〔STEM_BASE_R ∝
   *  heightDomain——3a，euonymus slot-5 先例〕）。【结构计数类：槽间恒等】；
   *  【干数机制 = 家族共性候选；值 = 工程设定（Unknown 绝对档工程定档——3–5 带
   *  中位取档依据记档）】 */
  basalStemCount: 4,
  /** 基盘发射半径 / 树高。P1 整株帧多干自基入丛 + 宽幅开展（NC State 宽 ≥ 高
   *  [6]）→ 基盘散布半径 ≈ 树高 6%（4.5m 档 ≈ 27cm——4 干自基盘发射的宽丛基
   *  读向；沿 pittosporum 0.06 宽丛档——宽幅差分的发射侧）。【机制 = 家族共性
   *  候选；值 = 珊瑚树特有（照片弱读 Inferred + 宽幅带 Verified 工程映射）】 */
  basalOriginRadius: 0.06,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）→ 方向
   *  = NC State Habit「**Dense / Erect**」[6] + 柳州「**枝干挺直**」[7]（干直
   *  立）→ **直立-斜出混合**读向工程定档 5° 下限（挺直端——vs euonymus 6 /
   *  pittosporum 7 再低一档：大丛干群更直立）。【机制 = 家族共性候选；值 =
   *  工程设定（方向 Verified 定性 [6][7]）】 */
  stemLeanMin: 5,
  /** 干倾角域跨度（5–20° 域——挺直直立端到斜出开展的干群散布；P1 密灌
   *  upright-bushy 双读中位带）。【同上】 */
  stemLeanSpan: 15,
  /** 干外拱曲率（Erect 挺直 [6][7] 的后段侧 + Rounded 密丛 [6]——干先直立后外拱
   *  成宽幅密丛；与 levels.arch 枝级外拱两段共构；宽幅读向的干级侧——幅度 0.30
   *  = 工程设定（方向 Inferred [6][7] + 宽幅带 [6]）。【机制 = 家族共性候选；
   *  值 = 工程设定】 */
  stemCurve: 0.3,
  /** 丛心高 / 树高。宽幅密丛（宽 ≥ 高 [6]）→ 丛心近半高偏下 0.46（密度场参考系
   *  中心 + 干拱顶参考——消费语义沿 T009.3 教训：不动几何只进参考系；宽幅丛
   *  冠位偏低的包络侧）。【机制 = 家族共性候选；值 = 工程设定（宽幅读向带内）】 */
  clumpCenterHeight: 0.46,
  /** 近地面密生地板（**灌木身份轴**：自地面起密生 vs 乔木冠基占位带——014.1
   *  契约位）。方向 = Dense [6] + 「枝繁叶茂，遮蔽效果好」[7]（密蔽全覆盖读向
   *  ——绿墙/绿屏消费语义 [6] 的自然态基）；幅度 0.58 = 工程设定（密生下段存活
   *  地板——介于 euonymus 0.55 / pittosporum 0.62 的中位：遮蔽读向强于 euonymus
   *  、无「foliage nearly to ground」照片承重句弱于 pittosporum；疏密槽 6/7
   *  覆写）。【机制 = 家族共性候选（身份轴字段）；幅度 = 工程设定（方向
   *  Verified）】 */
  branchDensityFloor: 0.58,
  /** 丛形不对称（干方位抖动幅度缩放——基盘发射方位规整度）。0.34 = 工程设定
   *  （密生宽丛的中位规整；偏丛槽 3 覆写 + rank 势差相干承载）。【机制 = 家族
   *  共性候选；幅度 = 工程设定】 */
  clumpAsymmetry: 0.34,
  /** 干 rank 长度乘子（4 干方位序——近均分带内温和势差；偏丛槽 3 压倒性覆写）。
   *  工程设定（多干环内势差的家族方法沿用——4 干环势差带宽于 6–7 干环〔干数
   *  少 → 每干方位权重大〕取 0.86–1.12 温和带）。【数组长度 = 结构计数类：槽间
   *  恒等；值 = 连续】【机制 = 家族共性候选；值 = 工程设定】 */
  stemRankLength: [1.12, 1.0, 0.92, 0.86],
  /** rank 起径乘子（与长度同向——主导干更粗；**干径正调主位在 heightDomain 涌现
   *  树高的几何侧比例**〔3a——裁定 4〕，rank 乘子维持近均分带）。工程设定。
   *  【同上】 */
  stemRankRadius: [1.08, 1.0, 0.94, 0.9],

  // ── 冠形包络（密度场参考系形态——双卡分源共享；卡分源位在 VIBURNUM_CARD_
  //    PRESETS preset 维）──
  /** 自然包络冠幅 / 树高。**宽幅首例主锚**（裁定 4）：NC State Dimensions
   *  Width 15–20ft ≥ Height 10–20ft [6]（宽 ≥ 高——族内首例宽幅成员）+ P1 密灌
   *  宽幅双读 → slot-0 = **1.12** 宽端（⊂ 族工程带 [0.74, 1.22] 上段——
   *  precedents/shrub.md 实测带；**族内最高 slot-0 锚**：euonymus 0.98 /
   *  pittosporum 1.08 / viburnum 1.12 宽幅谱系；带内 NC State 比例域：矮个体端
   *  w/h 可至 1.5–2.0〔3m 档 W15–20ft〕工程带上收 1.22 = slot-2、高个体端近等
   *  〔6m 档 W15ft/H20ft ≈ 0.75〕= slot-1/5 下探——**体量-冠形异速记档**）。
   *  【机制 = 家族共性候选；带与锚 = 珊瑚树特有（NC State Verified + 工程带上
   *  收）】 */
  envelopeWidthRatio: 1.12,
  /** 冠顶偏置（密度场高度向调制）。Rounded 密丛 [6] → 顶密丘圆微正 0.02（宽幅
   *  丛冠顶平缓——微正保守档）。【机制 = 家族共性候选；值 = 工程设定（方向
   *  Inferred [6]）】 */
  envelopeTopBias: 0.02,
  /** 壳层满密度起点（外密内疏壳带厚度）。密度先验（族先例校准终值带内起步——
   *  euonymus 0.44 / pittosporum 0.42 满丛带中位；Dense 遮蔽 [6][7] 密生读向下
   *  外密壳带中位；探针回调）。【机制 = 家族共性候选；值 = 密度先验（工程设定
   *  记档）】 */
  envelopeShellStart: 0.42,
  /** 芯层起点。密度先验（同上——密生丛保留外密内疏梯度的芯端起点）。【同上】 */
  envelopeCoreStart: 0.14,
  /** 芯层地板密度（密生身份下保留梯度——「枝繁叶茂」[7] 密蔽读向的内膛下端；
   *  3–6m 大体量丛芯透度天然偏大——内膛下端保守中位，探针复核）。【同上】 */
  envelopeCoreFloor: 0.1,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = 密生中高位起步——**裁定 4 密生身份**：Dense/Erect/
   *  Rounded [6] + 「枝繁叶茂，遮蔽效果好」[7] + FRPS awabuki 绿篱丛植消费语义
   *  [1] → 0.93〔介于 euonymus 0.92 / pittosporum 0.94——密生定性带内中高位，
   *  大体量丛面透度补偿〕；疏密差异归槽 6/7 显式覆写）。【密度乘子类 = 家族
   *  共性候选；基调 = 工程设定（定性 Verified + 值工程记档）】 */
  canopyDensity: 0.93,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 × keep）。
   *  **014.1 修复轮终值起步 0.95**（0.72 首版壳带满密度阈值塌陷教训承接——
   *  0.95 → 壳带阈值 ≈ 0.88 保留自然散在透隙；结构上限 8440 余量充足，密生
   *  观感优先，探针回调）。【工程设定——账目存活率位】 */
  cardKeepRatio: 0.95,
  /** 基干通道半径（米）。**按干径与卡宽换算非直接复用**（014.1 修复终值 0.055
   *  系 1.1m 档细干标定——viburnum 3–6m 大体量干径同比放大〔裁定 4「干径正调」
   *  ：4.5m 档基干径 ≈ 3–7cm〕+ 卡半宽 0.045–0.08 的贴干净空 → 0.10；密丛
   *  遮蔽读向下通道仅保留贴干净空——裸带读向弱化，枝叶密蔽由 branchDensity
   *  Floor 承载）。【机制 = 家族共性候选；值 = 珊瑚树特有（干径正调 + 卡宽
   *  换算工程映射）】 */
  channelRadius: 0.1,
  /** 通道保护段占干长。工程设定（家族量级沿用——基段保护；密蔽读向下不延长）。
   *  【机制 = 家族共性候选；值 = 工程设定】 */
  channelLengthRatio: 0.4,
  /** 簇位数（末两级每枝——L3/L4 各 4 位：**整枝均匀对生的内布点计划**——FOC
   *  「Leaves always opposite, **not clustered at apices of branchlets**」[2]
   *  种级强句：叶整枝均匀着生 vs pittosporum 枝顶轮盘〔挂点律差分的挂点侧〕；
   *  vs euonymus 每枝 3 位——大体量枝更长 +1 位展开）。工程设定（**挂点采样
   *  计划位**：整枝均匀 × 预算折衷——簇位 384 × K8 的拓扑基，模块头算术；保留
   *  簇数随 seed 由簇级抑制确定）。【结构计数类：槽间恒等】【工程设定——挂点
   *  采样计划位（密度探针定档）】 */
  clustersL3: 4,
  clustersL4: 4,
  /** 簇挂点 t 域下限（沿枝弧长——**整枝均匀内布点**：自内段起布点〔对生叶整枝
   *  均匀着生 [2] 的 t 域侧——近 euonymus 0.28/0.24 内布点档，大叶档再内移
   *  一档填内膛〕；校准回调主位）。【工程设定——挂点采样计划位（方向 Verified
   *  整枝均匀 [2] + 分布工程）】 */
  clusterInnerStartL3: 0.26,
  clusterInnerStartL4: 0.22,
  /** 末级簇半径域（米）。大叶对列卡尺度共带（**卡贴挂点**纪律：簇半径 ≈ 卡宽
   *  同带〔卡宽 0.09–0.16 → 簇半径 0.09–0.14 ≈ 2–2.9× 卡半径——euonymus 对列
   *  卡同型比例带 2–2.7×〕+ 对列展开余量；cap 后短枝梢簇随之缩小——3–6m 大
   *  体量末级枝长下 nominal 域为主绑定档）。【簇半径比类机制 = 家族共性候选；
   *  绝对量级 = 珊瑚树特有（大叶卡尺度共带工程映射）】 */
  clusterRadiusMin: 0.09,
  clusterRadiusSpan: 0.05,
  /** 次级簇半径乘子（L3 簇略大——承接更粗次级枝）。工程设定（家族方法沿用）。
   *  【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝簇间间隙
   *  保证；同枝簇位距的下限来源）。工程设定（家族沿用）。【家族共性候选；值 =
   *  工程设定】 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——确定性不破：挂点 rng 足额
   *  消费后丢弃）。**簇尺度换算纪律定档 0.14**（precedents/shrub.md「同量级阈值
   *  跨体量复用前先对簇半径换算」——014.1 的 0.30→0.12 教训 + 014.2 三链换算
   *  先例第二例）：①换算基准——euonymus 终值 0.12 的绝对阈值 ≈ 0.4–0.6cm 系
   *  其 cap 后簇半径 1.6–2.6cm 的 ≈0.24×；viburnum 簇 nominal 半径 0.09–0.14
   *  （L3 ×1.15 → 至 0.161）= euonymus 有效档的 ≈5× → 同比例即 0.12，但**对列
   *  卡 = 近平面卡**（v 域对生节列——同心堆叠即卡面 z-fighting 重影），共位
   *  剔除须保中心距 ≥ ~0.4× 卡半径（4.5–8cm）≈ 1.8–3.2cm → **0.14×(ri+rj ≈
   *  0.18–0.30) ≈ 2.5–4.2cm**（≥ z-fighting 下限全覆盖）；②不误杀校验——3–6m
   *  档末级枝长（≈15–35cm）× 内布点段距（0.55 cap × 0.74 弧段 / 4 位 ≈ 3–7cm
   *  同枝邻距）≥ 阈值下段、大体量邻枝簇间距（≈8–20cm）>> 阈值上限；③疏密槽
   *  6/7 相对覆写（0.19/0.12）。介于 euonymus 0.12 与 pittosporum 0.16——簇
   *  尺度 0.09–0.14 亦介于两先例之间（第三数据点构型定位）。探针实测回填。
   *  【工程设定——管线抑制位（簇尺度换算定档）】 */
  clusterMinSeparation: 0.14,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且卡源间恒等**：K 不进卡分源表 =
   *  双卡源 rng 消费恒等的结构性保证，模块头设计②）。**K = 8 = 4 对生对**：
   *  对生叶序 FOC 种级「Leaves always opposite」[2] 强句（**euonymus 对列卡
   *  同语言第二成员**——簇内候选方位 = decussate 对生成对零 rng 确定性实现，
   *  3a，承跨科先例链第五例 Celastraceae → Adoxaceae/Viburnaceae）；数值 =
   *  **大叶负调档**（euonymus K12 = 6 对〔3–5cm 小叶〕→ 本例 2–3 倍大叶
   *  〔7–13cm〕每簇对数 6→4 + 预算折衷：384×12×2 + 皮 2296 = 11504 大卡簇内
   *  过密 → 收 8 = 8440 留实测回调余量，模块头）。【结构计数类：槽间恒等】
   *  【对生对组织机制 = 家族共性候选；K 值 = 工程设定（候选计划 + 大叶负调 +
   *  预算折衷）】 */
  clusterLeavesL3: 8,
  clusterLeavesL4: 8,
  /** 叶卡宽域（米）——**大叶对列卡尺度**（族内最大卡——裁定 1 叶尺寸大叶档
   *  纯参数位）。真叶宽 **(3–)4–9cm**（FOC「7-20 × (3-)4-9 cm」[2]——awabuki
   *  生产锚取 4–9cm 核心带；3cm 下端 + 正种 20cm 长端 = 宽带域外记档〔老株/
   *  正种语境，Spec §叶〕）× ≈2 家族单叶映射系数（euonymus 第一实例口径：真叶
   *  宽 2–3cm → 卡宽 0.04–0.06 同款——卡 = 叶量质量抽象非等比复刻）→ 0.08–0.18
   *  → **卡宽 0.09–0.16**（大叶端 2cm 密生丛面卡叠工程收敛记档；**vs euonymus
   *  0.04–0.06 二倍+ / vs pittosporum 轮盘径 0.08–0.12 同档不同构型**——族内
   *  最大叶 2–3 倍差分的参数面承载；真叶长 7–13(–16)cm [1] 与单叶形〔矩圆-
   *  椭圆 + 短尖渐尖钝头 + 上部浅波状弱齿〕归 3b SDF 内部——契约「真叶微观
   *  细节由 SDF 内部承载不进本域」）。【卡尺寸域类 = 家族共性候选；绝对量级 =
   *  珊瑚树特有（真叶域 Verified [1][2] × 家族映射）】 */
  leafWidthMin: 0.09,
  leafWidthSpan: 0.07,
  /** 叶卡长宽比域。真叶长 7–13 × 宽 4–9cm 独立域的**配对推断带** 1.6–2.4 中段
   *  （极端组合 0.78–3.25 两端不采——近圆端「sometimes suborbicular」[2] 稀有
   *  + 狭长端极端配对；**椭圆-矩圆主形** [1][2][5] 的配对主形带——矩圆形
   *  oblong 读向上限 2.4 略高于 euonymus 2.2 的钝圆倒卵带：族内叶形差分链
   *  〔钝圆 euonymus ∥ 微凹 pittosporum ∥ 短尖渐尖钝头 viburnum——先端归 3b
   *  SDF 差分位〕的纵横比侧）。【长宽比域类 = 家族共性候选；值 = 珊瑚树特有
   *  （Spec 域配对推断）】 */
  leafAspectMin: 1.6,
  leafAspectSpan: 0.8,

  /** 枝干色组（3b 消费——**皮语言不立号第三例维持**：裁定 6——多干灌木叶幕
   *  密生皮面近距可见度低身份条件不变 → 枝龄 v 域门控机制消费〔谱系两端 =
   *  契约两色字段〕；**族内最强三段谱系**〔当年生枝绿或带红 → 一年生灰绿-灰褐
   *  → 老干灰褐瘤状皮孔，FOC 三段谱 + FRPS + Bean's warted + 柳州灰褐 [1][2]
   *  [5][7]〕由 twig↔old 两端 + 3b 枝龄梯度插值承载；瘤状皮孔近景微起伏 = 3b
   *  可选档可见度不承诺——族内若开皮线本种三源谱系为首位候选〔裁定 6 记档〕）。
   *  全组【槽间恒等（身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生小枝**绿主端微红调**——FOC「Branchlets of current year
     *  green or reddish」[2] 谱系绿红端 + awabuki「Petiole reddish」[3] 带红
     *  同向；契约 doc 泛化句 014.2 实证后的绿〔euonymus〕/褐〔pittosporum〕谱
     *  第三端：绿主端 + 红调 undertone）。色值 0x7c8252 = (124,130,82) = 工程
     *  映射（R−G = −6 暖绿〔vs euonymus 0x6e8c5a R−G = −30 冷绿〕——绿主端
     *  微红调的 RGB 侧）。【字段 = 家族共性候选；色值 = 珊瑚树特有（FOC 谱系
     *  Verified 工程映射）】 */
    twigColor: 0x7c8252,
    /** 老干色（老枝/干**灰褐端**——FOC「Bark gray-brownish」[2] + FRPS「枝灰色
     *  或灰褐色，有凸起的小瘤状的皮孔」[1] + 柳州「树皮灰褐色」[7] 三源直句
     *  ——族内首例老干零缺口；与小枝色按枝龄梯度插值）。色值 0x83786c =
     *  (131,120,108) = 工程映射（R−G = 11 褐向灰褐——vs euonymus 0x8a8478
     *  R−G = 6 / pittosporum 0x7a7264 R−G = 8 略深褐：灰褐端谱系）。【字段 =
     *  家族共性候选；色值 = 珊瑚树特有（三源 Verified 工程映射）】 */
    oldStemColor: 0x83786c,
  },

  /** 基干管拓扑（径向 6 / 环段 **6**——3–6m 大体量干加长：vs euonymus/
   *  pittosporum segs 4〔1.1–1.5m 档〕×1.5 提档与干长匹配；radial 6 维持
   *  〔M25 档消费观距下近距圆度档同族〕）。【radial/segs = 结构计数类：槽间
   *  恒等】【工程设定（面数档）】；wander 0.03 = 「枝干挺直」[7] + Erect [6]
   *  低游走直立端（同 pittosporum stiff 档）。 */
  stems: { radial: 6, segs: 6, wander: 0.03 },

  /** 四级枝拓扑（L1 → L4 末级——灌木四级链同族先例，级数为实例口径）。
   *  radial/segs【结构计数类：槽间恒等】【工程设定（面数档——L1 segs 4 =
   *  大体量枝加长提档，L2–L4 家族档）】；wander 主次分级（粗枝刚直 → 细枝
   *  纷乱——挺直谱系整体低于 euonymus 一档）；**arch = 末级外拱姿态**（Erect
   *  挺直后段外拱 [6][7] + Rounded 宽幅密丛拱垂收缘 [6]——宽幅读向的枝级侧：
   *  L1 0.09 → L4 0.32 末级外拱承载丛缘；vs 阔叶 upturn 反向 / 针叶 droop 层缘
   *  垂帘——同向异参考系）。数值工程设定（方向 Inferred [6][7]）。
   *  【wander/arch = 家族共性候选（连续）；值 = 工程设定】 */
  levels: [
    { radial: 5, segs: 4, wander: 0.07, arch: 0.09 },
    { radial: 4, segs: 3, wander: 0.11, arch: 0.17 },
    { radial: 4, segs: 2, wander: 0.16, arch: 0.25 },
    { radial: 3, segs: 2, wander: 0.22, arch: 0.32 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 近地面分枝位**——ts 0.16 低起点：密丛
   *  遮蔽读向 [6][7] + 灌木身份轴〔近地面分枝——vs 乔木挂高段语义；介于
   *  euonymus 0.18 / pittosporum 0.14 之间〕；逐级 ts 内移加密——整枝均匀
   *  着生的级间展开〔vs pittosporum 合轴外移——对生均匀 vs 聚顶差分〕；末位
   *  1.0 = 延伸延续枝）。【ts = 结构计数类：槽间恒等】【工程设定（采样计划——
   *  方向 Verified 近地面分枝 + 分布工程）】；**phaseStep = π 对生二列步进**
   *  （对生叶序 [2] 种级强句——**euonymus 同语言第二成员**：侧枝对生成对；
   *  逐过渡级交错 decussate 相位归 3a 确定性实现零 rng；vs pittosporum 黄金角
   *  互生螺旋——族内叶序三式）。【phaseStep = 家族共性候选（对生步进锚——
   *  euonymus 本例第二消费）】 */
  childPlan: [
    { ts: [0.16, 1.0], phaseStep: Math.PI },
    { ts: [0.28, 1.0], phaseStep: Math.PI },
    { ts: [0.32, 1.0], phaseStep: Math.PI },
    { ts: [0.36, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * 珊瑚树 preset 色锚冻结表（**三处同源色锚对账导出——冻结接口：派遣简报冻结
 * 命名与键，不得单侧改值；色锚单源在本 profile**〔micromalus DAG 先例 + 本族
 * pittosporum 六值表结构——**3b 材质配方 / 3c BROADLEAF_CANOPY_CROWN_PRESETS
 * blossom 冠色行〔裁定 9 CROWN_PRESETS 双行——冠色覆写 blossom 行 pittosporum
 * 先例第二例〕/ 注册面 meta swatch 全部从本导出 import 消费，注册面零手写十六
 * 进制**；实测涌现需回调时报回主代理对账后改——**本 Step 派遣简报冻结**）。
 * 数值依据 Spec §5.1/§5.3（叶深绿光泽四源 [1][2][5][7] / 花白→黄白 [1][2] /
 * 皮三段谱系 [1][2][5][7]）。
 */
export interface ViburnumPresetColorAnchors {
  /** 叶底深绿 #2e5e40（default 身份卡——「上面深绿色有光泽」[1]＝「intense
   *  green and lustrous adaxially」[2]＝glossy green [5]＝dark green glossy [6]
   *  四源深绿端独立取值〔同绿对教训：≠ euonymus 0x356844 / ≠ osmanthus
   *  0x38683a / ≠ pittosporum 0x31623e 逐位〕；(46,94,64)——G−R = 48 深绿 /
   *  亮度 68 族内最深端〔大体量密丛的深绿光泽基底，光泽由 3b roughness 承载〕；
   *  NC State olive green 字段张力端记档不承重〔Spec Unknown ⑩〕） */
  leaf: number;
  /** 花白端 #f6f4ec（「花冠白色，后变黄白色」[1]＝「Corolla white, later
   *  yellow-whitish」[2] 白端——(246,244,236) R−G = 2 近白微暖；blossom 圆锥
   *  序卡开瓣主锚 + 注册面 blossom swatch 同源；≠ pittosporum flowerWhite
   *  0xf5f2e8 逐位） */
  flowerWhite: number;
  /** 花黄白端 #efe7c6（「后变黄白色」转色端——(239,231,198) R−B = 41 黄白
   *  饱和〔vs pittosporum flowerCream 0xe8dcae R−B = 58 乳黄更饱和——黄白
   *  yellow-whitish 弱一档的谱系差分〕；同簇白→黄白转色 age 场的转色端〔3b
   *  消费——pittosporum 同簇转色双色场先例第二例〕） */
  flowerCream: number;
  /** 远距冠层混相偏白绿端 #6a8b74（= (106,139,116)——leaf ×0.70 + flowerWhite
   *  ×0.30 **70:30 派生锚**：NC State「completely covering the plant」[6] 覆冠
   *  直句的高花盖度端先验〔vs pittosporum 82:18——照片远距 18.3% 覆盖实测带
   *  的更稀端〕；**CROWN_PRESETS blossom 行用**〔3c 接线——经本导出锚定，冠
   *  变干不变〕；**3c coverage 实测收口（2026-10-06）**：M25 白覆盖 41.4% ∈
   *  白点层带 [0.30,0.55]〔osmanthus 常绿花叶同放同构口径〕——配比 0.48–0.55
   *  结构读数不强回调记档，详见 broadleafCanopyMaterials blossom 行注） */
  crownBlossom: number;
  /** 小枝绿红端 #7c8252（profile stemMaterial.twigColor 单源再导出——DAG 上游
   *  = 槽 profile） */
  twig: number;
  /** 老干灰褐端 #83786c（profile stemMaterial.oldStemColor 单源再导出——同上） */
  oldStem: number;
}

/** 珊瑚树 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch /
 *  3c 冠色行全部经本表；twig/oldStem 两值 = 槽 profile stemMaterial 单源再
 *  导出〔DAG 上游 = VIBURNUM_SLOT0_PROFILE.stemMaterial——族先例两色字段在
 *  profile 的组织同构〕） */
export const VIBURNUM_PRESET_COLOR_ANCHORS: ViburnumPresetColorAnchors = {
  leaf: 0x2e5e40,
  flowerWhite: 0xf6f4ec,
  flowerCream: 0xefe7c6,
  crownBlossom: 0x6a8b74,
  twig: VIBURNUM_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: VIBURNUM_SLOT0_PROFILE.stemMaterial.oldStemColor,
};

/**
 * slot-1 直立窄端组合（009.3 差量语法——沿家族先例）：**冠形轴窄端**——0.96 近等
 * （NC State Habit「**Erect**」[6] 直立窄丛相 + 带内异速：6m 高个体端 W15ft
 * /H20ft ≈ 0.75 存在 → 工程近等下探档〔**全槽唯一 < 1 槽记档**——宽幅身份下
 * 的直立高篱屏个体；族工程带 [0.74, 1.22] 内〕）。组合：冠幅比降（0.96）+
 * 冠顶偏置正（0.06 顶密——直立纵域）+ 丛心升（0.50）+ 干群最直立（stemLean
 * 5–17°：min 5 / span 12——挺直直立相）+ 外拱减弱（stemCurve 0.28）+ 体量域
 * 微上移（窄端直立涌现偏高补偿预开）。**物理轴回调记档（3c 裁定 A，2026-10-06
 * ——主代理委托：3a 涌现 w/h 0.67 越族工程带下界 0.74）**：原值 stemLean 3–14°
 * / curve 0.24 涌现 3.27/4.86 = 0.67（stemLean 直立端 + 外拱弱的双弱窄端叠加）
 * ——按「回调旋钮不调带」先例（pittosporum slot-2 同型）最小幅度回调连续物理轴
 * ：min 3→5 / span 11→12（lean 均值 8.5°→11°——仍 < slot-0 均值 12.5°，直立
 * 身份保持）+ curve 0.24→0.28（仍 < slot-0 0.30，外拱弱于标准保持）→ 回调后
 * 涌现 w/h 0.758/0.755（default/blossom）⊆ [0.74, 1.22]；不动其它槽、不动带、
 * 不动结构计数（连续参数位——rng 消费次数恒等 28439 不破）。
 */
const VIBURNUM_SLOT1_PROFILE: ShrubShapeProfile = {
  ...VIBURNUM_SLOT0_PROFILE,
  /** 体量域：直立窄端微高（直立干群涌现偏高补偿——域中值 ≈4.6 贴典型带上段）。
   *  【珊瑚树特有（冠形轴槽内展开）】 */
  heightDomain: [4.35, 0.5],
  envelopeWidthRatio: 0.96,
  envelopeTopBias: 0.06,
  clumpCenterHeight: 0.5,
  stemLeanMin: 5,
  stemLeanSpan: 12,
  stemCurve: 0.28,
};

/**
 * slot-2 宽扁开展端组合（009.3 差量语法）：**冠形轴宽端顶**——1.22 族工程带
 * 上端（NC State 宽 ≥ 高 [6] 的最宽读向端：3m 档个体 W15–20ft 比例域 1.5–2.0
 * 的工程带上收端；带内 NC State 异速——矮个体显著宽）。**涌现宽杠杆记档（承
 *  pittosporum slot-2 回调教训 2026-10-05）**：envelopeWidthRatio 仅驱动密度场
 *  参考系（q 壳芯判定的包络半径），**对物理冠幅涌现惯性为零**——涌现宽由干姿
 *  物理轴〔stemLean 斜出 + stemCurve 外拱〕+ 大卡〔0.09–0.16 宽〕径向外伸项
 *  共构；本槽物理轴 stemLean 9–25° + curve 0.38 维持全槽最斜出/最高拱垂档，
 *  3c 探针核涌现 w/h ∈ 带（越带即回调物理轴不动 config 宽端设计位——先例
 *  裁定句同构）。组合：冠幅比顶（1.22）+ 冠顶偏置负（−0.06 底密扁展）+ 丛心
 *  降（0.40——最宽带下压）+ 干群斜出（stemLean 9–25°：min 9 / span 16——
 *  开展散丛）+ 外拱（stemCurve 0.38 宽展拱垂）+ 体量域微降（宽扁端偏矮——
 *  域中值 ≈4.3 贴典型带下段）。
 */
const VIBURNUM_SLOT2_PROFILE: ShrubShapeProfile = {
  ...VIBURNUM_SLOT0_PROFILE,
  /** 体量域：宽扁端微降（开展冠涌现偏矮补偿 + NC State 异速矮宽端）。【珊瑚树
   *  特有（冠形轴槽内展开）】 */
  heightDomain: [4.05, 0.5],
  envelopeWidthRatio: 1.22,
  envelopeTopBias: -0.06,
  clumpCenterHeight: 0.4,
  stemLeanMin: 9,
  stemLeanSpan: 16,
  stemCurve: 0.38,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧（P1 密灌
 * 帧多干质心偏移读向 Inferred——方向采信 [P1]；幅度工程设定）。沿家族先例机制：
 * 基盘多干下偏侧相干性由 **stemRank 势差** 承载——rank0 ×1.50 / 弱势 ×0.72
 * （主导比 ≈2.1 偏丛读向；4 干全序势差 → 质心稳定指向首干方位）。组合：
 * clumpAsymmetry 0.44（方位散布加大）+ rank 首位比 ×1.50（vs slot-0 ×1.12）+
 * 起径同向（×1.12）+ 冠幅比 1.08 容纳域。其余维度贴标准（偏丛 = 方位维差异）。
 */
const VIBURNUM_SLOT3_PROFILE: ShrubShapeProfile = {
  ...VIBURNUM_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 1.08,
  /** 偏丛端 rank 谱：首干 ×1.50 主导（主侧）+ 对侧干 0.72–0.98 展宽带（主导比
   *  1.50/0.72 ≈ 2.1 偏丛读向保持——先例同构量级带）。【值 = 工程设定（偏丛
   *  量级带内）】 */
  stemRankLength: [1.5, 0.98, 0.84, 0.72],
  stemRankRadius: [1.12, 0.98, 0.9, 0.84],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——典型带内展开）：**小体量个体
 * ≈3.3m**（NC State 典型带 3–6m [6] 下段——年轻/新栽丛苗个体量级；比 slot-0
 * 4.5m 矮 1.2m、域 [3.1, 3.5] ⊆ 典型带下段〔3.0 下界 = 裁定 4 域界——绿篱
 * 消费带 1.2–2.5m 修剪语境不进自然态域〕）。组合：heightDomain ≈3.3（体量轴
 * 主体——连续形态参数非结构计数，结构/rng 恒等不破）+ 冠幅比升（1.18 小丛
 * 宽比例更显——NC State 异速矮宽端）+ 丛心降（0.42 小丛冠位偏低）+ 密生地板
 * 升（0.62 小丛更贴地密——苗态满裙遮蔽）。其余贴标准（小体量 = 尺度维差异非
 * 形态维）。
 */
const VIBURNUM_SLOT4_PROFILE: ShrubShapeProfile = {
  ...VIBURNUM_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈3.3m（典型带下段 [6]；**上下限均在典型带 [3.0, 6.0]
   *  内**——绿篱消费带域外记档）。【珊瑚树特有（自然态典型带体量域槽内展开
   *  ——NC State Verified）】 */
  heightDomain: [3.1, 0.4],
  envelopeWidthRatio: 1.18,
  clumpCenterHeight: 0.42,
  branchDensityFloor: 0.62,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈5.6m**（NC State
 * 典型带 3–6m [6] 上段逼近端 + Bean's「10 to 25 ft」[5] 下段合域；域 [5.35,
 * 5.85] ⊆ 典型带上段——**上限 6.0 = 典型带硬界，10(–15)m 小乔木化/老株语境
 *  域外记档**〔裁定 4〕）。组合：heightDomain ≈5.6 + 冠幅比收（1.00 大丛
 * 近等——NC State 异速：6m 档 W15ft/H20ft ≈ 0.75–1.0 端的工程近等收口）+
 * 丛心升（0.50 大丛冠位上移）+ 干群微开展（stemLean 7–22°：min 7 / span 15
 *  ——大丛展幅）+ 密生地板微收（0.52 大丛裙幅自然上收）。
 */
const VIBURNUM_SLOT5_PROFILE: ShrubShapeProfile = {
  ...VIBURNUM_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈5.6m（典型带上段上探——上限 5.85 不越典型带 6.0 硬界
   *  〔10–15m 老株域外记档〕）。【珊瑚树特有（NC State 典型带 [5][6]）】 */
  heightDomain: [5.35, 0.5],
  envelopeWidthRatio: 1.0,
  clumpCenterHeight: 0.5,
  stemLeanMin: 7,
  stemLeanSpan: 15,
  branchDensityFloor: 0.52,
  /** 预算位承接（**预算位非疏密身份轴**——疏密读向由 canopyDensity/壳带/地板/
   *  簇抑制承载）：大体量槽同拓扑簇间距拉开 → 簇级抑制更少触发 → 候选基数结构
   *  性偏高 → keep 0.95→0.92 预防性收口（euonymus/pittosporum slot-5 同法先例；
   *  结构上限 8440 余量内——探针复核回档）。
   *  通道半径放大的预算承接（0.10 → 0.11）：大体量档干径随树高放大（5.6m 档
   *  干径 ≈ slot-0 的 1.25 倍——裁定 4 干径正调）→ 通道净空同比放大
   *  （botanical 一致性档——族先例 slot-5 同法；密蔽读向仍由
   *  branchDensityFloor 承载）。 */
  cardKeepRatio: 0.92,
  channelRadius: 0.11,
};

/**
 * slot-6 疏松组合（009.3 差量语法——疏密轴疏端）：密生定性带（Dense/Erect/
 * Rounded [6] + 枝繁叶茂 [7] 起步 0.93）的疏朗个体（内衬透度 + 冠缘参差加深
 * ——密生身份跨槽稳定下的缝隙读向个体）。组合：canopyDensity 0.83 + 壳带薄
 * （shellStart 0.50）+ 芯层下探（coreStart 0.10 / coreFloor 0.05——内衬更透）
 * + 密生地板收（0.46——下段裙幅透隙）+ 簇抑制升（0.19 疏簇更散〔簇尺度换算
 * 基线 0.14 的相对覆写〕）+ 簇外移（0.32/0.28 外段受光）+ 存活收
 * （cardKeepRatio 0.88——疏端壳带透隙更深）+ 丛形微散（asymmetry 0.38）。
 */
const VIBURNUM_SLOT6_PROFILE: ShrubShapeProfile = {
  ...VIBURNUM_SLOT0_PROFILE,
  canopyDensity: 0.83,
  envelopeShellStart: 0.5,
  envelopeCoreStart: 0.1,
  envelopeCoreFloor: 0.05,
  branchDensityFloor: 0.46,
  clusterMinSeparation: 0.19,
  clusterInnerStartL3: 0.32,
  clusterInnerStartL4: 0.28,
  cardKeepRatio: 0.88,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满组合（009.3 差量语法——疏密轴密端）：密团丛端——密生定性带的密实
 * 个体（Dense [6] + 枝繁叶茂遮蔽好 [7] 读向端；绿墙/绿屏密实观感消费语义的
 * 自然态端——最密宽丛）。组合：canopyDensity 0.96 + 壳带厚（shellStart 0.38）
 * + 芯层抬升（coreStart 0.16 / coreFloor 0.14 团丛感）+ 密生地板升（0.64 满贴
 * 裙幅——遮蔽绿墙端）+ 簇抑制收（0.12 密簇〔基线 0.14 的相对覆写——绝对阈值
 * ≈ 2.2–3.4cm 仍 ≥ z-fighting 下限的换算档〕）+ 簇位内移（0.22/0.18 内段
 * 填充）+ 存活收口（cardKeepRatio 0.94——预算位：密端结构位使候选基数全槽
 * 最高，预防性收口〔结构上限 8440 带内——探针复核〕）+ 丛形规整
 * （asymmetry 0.30）。
 */
const VIBURNUM_SLOT7_PROFILE: ShrubShapeProfile = {
  ...VIBURNUM_SLOT0_PROFILE,
  canopyDensity: 0.96,
  envelopeShellStart: 0.38,
  envelopeCoreStart: 0.16,
  envelopeCoreFloor: 0.14,
  branchDensityFloor: 0.64,
  clusterMinSeparation: 0.12,
  clusterInnerStartL3: 0.22,
  clusterInnerStartL4: 0.18,
  cardKeepRatio: 0.94,
  clumpAsymmetry: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以 slot-0
 * 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。8 槽主轴覆盖
 * （Step 1 裁定 4——**体量 × 冠形 × 密度 × 偏丛**四差异轴，典型带 3–6m +
 * 宽幅首例）：体量带 ≈3.3–5.6m ⊆ 典型带 [3.0, 6.0]（slot-4 小体量 ≈3.3
 * 〔典型带下段 [6]〕/ slot-0 锚 4.5〔NC State 典型带中位 [6]——**族内最高
 * slot-0 锚**：euonymus 1.1 / pittosporum 1.5 / viburnum 4.5〕/ slot-5 大体量
 * ≈5.6〔典型带上段逼近 [5][6]——10(–15)m 老株域外记档〕——**干数轴 3–5 不进
 * 槽差异**〔结构计数类跨槽恒等取 4 中位——表观丛密度差异由密生/疏密连续参数
 * 承载，缺口候选归族门〕）× 冠形宽幅为主（slot-0 1.12 宽端〔**族内首例
 * slot-0 ≥1 宽幅成员**——NC State 宽 ≥ 高〕/ slot-1 直立窄端 0.96 近等
 * 〔Erect [6] + 异速高端——全槽唯一 <1〕/ slot-2 宽扁顶 1.22〔族工程带上端
 * ——涌现宽物理轴杠杆记档见 slot-2 注〕/ slot-4 小体量 1.18 / slot-5 大体量
 * 1.00〔NC State 异速：矮宽高近等〕）× 密度端（slot-6/7 疏密——密生身份跨槽
 * 稳定）× 偏丛（slot-3 rank 势差）。**结构计数类**（basalStemCount /
 * stems·levels radial·segs / childPlan / clustersL3·L4 / clusterLeavesL3·L4 /
 * stemRank 数组长度）与**叶身份类**（对列卡尺寸 / 长宽比域 / stemMaterial）由
 * 差量展开继承**逐位恒等**（皮面数恒等 2296 与 rng 消费次数恒等的结构性保证）；
 * 槽差异全部落连续形态参数；**双卡分源位不在槽 profile**（preset 维——
 * VIBURNUM_CARD_PRESETS 槽外恒定）。morphSeed 路由见 assets/
 * asset_shrub_viburnum.asset（Step 3a 交付）。
 */
export const VIBURNUM_SHAPE_PROFILES: ShrubShapeProfile[] = [
  VIBURNUM_SLOT0_PROFILE,
  VIBURNUM_SLOT1_PROFILE,
  VIBURNUM_SLOT2_PROFILE,
  VIBURNUM_SLOT3_PROFILE,
  VIBURNUM_SLOT4_PROFILE,
  VIBURNUM_SLOT5_PROFILE,
  VIBURNUM_SLOT6_PROFILE,
  VIBURNUM_SLOT7_PROFILE,
];
