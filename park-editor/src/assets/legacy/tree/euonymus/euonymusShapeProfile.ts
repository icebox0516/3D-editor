/**
 * runtime/procedural/tree/euonymus/euonymusShapeProfile —— 冬青卫矛 shapeProfile
 * 数值面（T014.1 Step 2，灌木家族契约**第一实例化**——契约 =
 * ../shrub/shrubShapeProfile（ShrubShapeProfile 草案，D37.2 本任务同 Step 创建；
 * 字段语义 / 槽间恒等纪律 / 【家族共性候选】/【工程设定】标注见契约文件）。
 * **灌木族首成员（多干丛生 + 近地面密生 + 双形消费语义三身份轴首证）+ 卫矛科
 * 首例**；灌木族无先例——方法 = **跨族方法复制**（conifer T012.1 同款路径）：
 * 几何管线骨架（growBranch 递归 / 簇布点 / 卡挂点）复制 tree3a 系阔叶通路，骨架
 * 按 Step 1 裁定改写为多干基盘丛发射（阔叶契约 crownCenterRatio 系不适配——强塞
 * 即违「家族契约默认零触碰」，新参考系 = 基盘丛发射场）；逐槽 heightDomain 语法
 * 复制 mume（mume 资产侧先例 → 本例升格家族字段首消费）；双包络 presetSplits
 * Geometry 机制复制 yedoensis（D19.2 结构级 preset 变体）；对生叶序簇内方位复制
 * fraxinus/ligustrum/osmanthus 跨科同表达先例链（Oleaceae → Celastraceae 第四例
 * ——FOC 属级「Leaves opposite」科征级 [3]）。
 *
 * 职责：冬青卫矛（*Euonymus japonicus* Thunb.，卫矛科卫矛属常绿灌木——FRPS
 *      45(3):14 条目 15 正名冬青卫矛、苗木通名大叶黄杨〔非黄杨科——口径钉死本种〕；
 *      「灌木，高可达3米」种锚 ≤3m）枝干 / 包络 / 叶簇参数的**数值面**。全部数值
 *      依据 docs/research/euonymus-reference.md（**Spec Version 1.0**，主代理 D38
 *      终审 2026-10-04：13 锚零修正 + 1 项降级——内膛老化句降级无源记档）冬青卫矛
 *      自己的现实事实重定；逐字段标注三标注之一：【家族共性候选】（沿灌木家族
 *      默认）/【冬青卫矛特有】（本资产新证据锚值）/【工程设定无现实基准】（工程
 *      设定不编造现实依据）+ Evidence Status（Verified / Inferred / Unknown /
 *      工程设定）。**二十七先例的数值是证据不是家族真理。**
 *
 * ── Step 1 八项裁定 → 字段落位（014.1 任务书完成记录，2026-10-04）──
 *   Workflow = tree + shrub Family 行（开工前裁定）；ShrubShapeProfile 草案
 *   （本文件同 Step 创建）；灌木身份轴 = 新结构语言（多干丛生骨架 + 近地面密生
 *   地板——契约承载；叶卡/材质/风动/LOD/表示链 = 阔叶域直接继承）；LOD 灌木候选
 *   带立项；presets 四卡（default 自然圆丛 + clipped 修剪几何球〔结构级——本文件
 *   EUONYMUS_ENVELOPE_PRESETS〕+ aurea/albo 变体卡〔材质级——几何与 default 共享，
 *   3b 承接〕）；taxonomy shrub 首消费者（注册面归 Step 3a）；花果双不建模（花
 *   Insignificant / 果 Showy 但 mm 级亚像素——果卡线候选归族门）；皮语言不立号
 *   （枝干色归 profile 字段）。
 *
 * ── 双包络 rng 消费恒等设计（「同槽同消费次数」的可断言性——3a 几何消费纪律，
 *    模块级承诺，yedoensis 双卡同法复制）──
 *   ① 骨架 / 干 / 簇位生成**不读 preset**——default 与 clipped 两包络逐位同流
 *      （同 seed 同骨架——任务书待裁决位 4 裁定：冠形包络切换，骨架共享）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 12（结构计数类：槽间恒等**且包络间
 *      恒等**——K 不进包络切换表 = 恒等的结构性保证）；每候选固定消费次数（簇内
 *      位形 / 滚转 / 宽度抽样 / 长宽比抽样 / 卡随机——3a 固定消费谱）；
 *   ③ preset 差异全部落在「消费后映射」——**包络参考系切换**：natural = 丛发射场
 *      椭球密度场（envelopeWidthRatio/TopBias + 壳芯梯度）→ clipped = 几何球面
 *      约束（shearedSurface 三参数——存活 / 贴面 / 朝向改写，消费数不变）；
 *      零新增 rng ⇒ 同槽两包络 rng 消费次数逐位恒等。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/euonymusShapeSlots
 *    .test.ts 逐项断言锚数据〔参数面自检：模块头摘要 vs 数据行一致性 + 拓扑展开，
 *    拦截笔误类缺陷——012.1 childPlan 笔误实证〕）──
 *   基干 = 7 干 → 枝级展开 [7, 14, 28, 56, 112]（childPlan 2/2/2/2 叉——首过渡
 *   干→L1 近地面分枝位 + 逐级）；
 *   簇位 = L3 56×3 + L4 112×3 = **504**（末两级挂簇——每枝 3 位）；
 *   卡候选 = 504 × K(=12) = **6048**（双包络共用；K = 6 对生对；预算折衷：
 *   K=16 时 504×16×2 + 皮 3710 = 19838 贴顶 20000 无实测回调余量 → 收 12——
 *   密生读向由簇位密度 + 卡尺度承载，Step 3 探针复核）；
 *   皮面 = 基盖 7×6 + 基干管 7×6×4×2 + L1 14×5×3×2 + L2 28×4×3×2 + L3 56×4×2×2
 *          + L4 112×3×2×2 = **3710**；
 *   High 总面结构性上限 = 皮 3710 + 卡候选 6048×2 = **15806 ≤ 灌木候选带 20000**
 *   （100% 存活最坏情形——双包络共享同一结构性保证，不依赖实测；**修复轮
 *   2026-10-05 实测**：8 槽 × 双包络 High 7304–10760〔存活卡 1797–3525 = 位点
 *   30–58%；slot-0 default 3330 = 55.1%——密度修复三旋钮见 clusterMinSeparation /
 *   channelRadius / cardKeepRatio 字段注〕，Mid 掩码后 3188–4906 / Low 1166–1434
 *   全落候选带）。
 *
 * ── LOD 候选带（lod-spec §5.3 候选带流程——T014 立项候选带；**实测锁定归
 *    3a/3c 探针，回写 §5.2 灌木行**——即「近地面低矮物档位语义」表示规范回写
 *    义务，任务书待裁决位 6）──
 *   High ≤ 20000 / Mid 2500–5000 / Low 800–1600（Canopy ≤ 500 接线归 3c——
 *   treeCanopyChain 26→27 树增行）；依据 = 体量 ≈ 乔木 1/5–1/8 × 近距消费密生
 *   观感的卡数比例缩档。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——灌木族级基建无〔重轨〕、无同族
 *    先例 → 初值依据记档）：密度 = **Spec 六源定性**（「密实可剪」消费语义 [1][4]
 *    [5][8][9] + dense/densely leafy/分枝也多三源）**+ 照片 dense 读向起步
 *    canopyDensity 0.92**（无族级带——本例即族带起点；疏密差异归槽 6/7 显式覆写
 *    0.80/0.96）；卡尺度 = 真叶核心带 3–5×2–3cm [1] × ≈2 家族单叶映射（夏栎第一
 *    实例口径）。实测偏差 3c 回调记档（涌现值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（照片弱读 5+——工程定档 4–7 干带，slot-0 取 7 带上沿：
 *   密生三源 + 多干身份轴 + 预算承载）；分枝角绝对值（全源零句——erect at
 *   first + Mounding 形态词读向工程定档 6–22°）；自然态冠幅志书直句（NC State
 *   放任单源 + 照片高宽近等弱读 → 圆丘近等带工程档）；单位体积密生绝对档（定性
 *   三源——密度乘子工程定档）；球径商品档级阶梯（照片锚 1–1.2m 承重——档级阶梯
 *   工程域）。
 *   不建模：花（5–7mm 白绿 Insignificant [5] 权威句——远中距不可辨，零花字段）；
 *   果（粉红蒴果 6–9mm + 橙红假种皮 Showy [5]——@25m 亚像素 / @4m 边缘 + 常绿
 *   长季主语境 vs 果窗 9–10 两月——**灌木族果卡线候选首位**记档归族门，零果
 *   字段）；内膛老化绿茎裸露（终审降级无源——不消费）；单干小乔木化（北海道
 *   黄杨品种语境域外）；杆式造型球（照片弱读域外）；>7.6cm 大叶端（'Macrophyllus'
 *   栽培变体域外）；3m+ 放任态与 7.6–7.9m 老株极值（heightDomain 上限 2.2 域外
 *   记档）；maroon 花色端（张力记档不承重）；金边×clipped 组合卡（超单维 preset
 *   语义——组合维度缺口记档归族门，koe 先例无组合卡）。
 *
 * 边界：冬青卫矛资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按包络分源路由〔default/clipped 结构级〕+ slot→profile 路由，
 *      见 assets/asset_shrub_euonymus.asset，Step 3a 交付）；比率字段以
 *      heightDomain 涌现树高为基；角度字段以度存、弧度算（childPlan.phaseStep
 *      弧度口径）；颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双包络卡位键（014.1 待裁决位 4 裁定——**双 preset 卡**：default =
 *  自然圆丛态 / clipped = 修剪几何态；命名沿 yedoensis presetSplitsGeometry 先例。
 *  aurea（金边）/ albo（银边）= 材质级变体卡（FRPS 两变型正列 + 色域三源——建卡
 *  证据成立，Spec §6），几何与 default 共享、归 3b 色卡——不进结构级包络表。 */
export type EuonymusEnvelopePresetId = 'default' | 'clipped';

/**
 * 双包络切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双包络 rng 消费恒等的结构性
 * 保证，见模块头设计 ①②③；测试锁 schema 封闭）。现实依据：default 自然圆丛 =
 * 种级自然默认态（bushy/Dense/Mounding [4][5]）；clipped 修剪几何球 = 五源消费
 * 语义（FRPS「做绿篱」[1] / Bean's「for hedges」[4] / NC State「excellent hedge
 * …withstand heavy pruning」[5] / xdhjys「整成低矮的巨大球体…规则式对称配植」[9]
 * / kknews「最常用的绿篱苗之一」[8]）——修剪耐受性 = 双形口径的植物学可行性锚。
 */
export const EUONYMUS_ENVELOPE_PRESETS: Record<EuonymusEnvelopePresetId, ShrubEnvelopeSwitch> = {
  /** default = 自然圆丛态（身份卡）：包络参考系 = 丛发射场椭球密度场（槽 profile
   *  的 envelope* 字段组）；shearedSurface 零占位（专路不实现——消费后映射位零
   *  消费）。【字段组 = 家族共性候选；卡位 = 冬青卫矛特有（双形消费语义 Verified
   *  [1][4][5][8][9]）】 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** clipped = 修剪几何态（绿篱球消费形制）：包络参考系 = 几何球面约束。球径比
   *  0.50（球径 = 树高——slot-0 1.1m 个体 → 1.1m 球 = **球径档 0.8–1.5m Inferred
   *  的照片双读 1–1.2m 中位** [P1/P3 承重]；Spec §2 球径档行）；球心比 0.48
   *  （球心近半高贴地——xdhjys「整成低矮的巨大球体」低矮球消费读向 [9]，球底
   *  近贴地〔球下短干 15–25cm 快筛弱读不承重不消费〕）；面微参差 0.06（修剪面
   *  非机械完美的枝梢参差——工程设定：硬轮廓 [5] 耐重剪语义 + 完美几何球的软化
   *  幅度）。【字段组 = 家族共性候选；值 = 冬青卫矛特有（球径档 Inferred）+
   *  工程设定（fuzz）】 */
  clipped: {
    envelopeType: 'clipped',
    shearedSurface: { shearRadiusRatio: 0.5, shearCenterRatio: 0.48, shearFuzz: 0.06 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**公园消费态圆丛中龄个体**——树高锚 **1.1m**
 * （照片双读圆丛/球 1–1.2m 中位 [P1/P3 承重——Spec §2 球径档 Inferred]；消费态
 * 带内中位：中篱 50–120cm [8] 上段 + 球径档 0.8–1.5m 中位 + 自然态种锚 ≤3m [1][2]
 * 下段）、**多干密生圆丘包络**（干数带 4–7 上沿 7 干——密生三源 [4][5][9] + 多干
 * 身份轴；圆丘高宽近等带中位；密生 0.92 起步——六源定性 + 照片 dense 读向）、
 * **近地面分枝 + 下段密生地板**（erect at first [4] → 干倾角 6–22° 直立-斜出混合
 * + 后段外拱；childPlan 首过渡 ts 0.18 低位分枝）、**对生叶序簇内组织**（K = 6
 * 对生对——FOC 属级 [3] 科征）。结构计数类（basalStemCount / stems·levels
 * radial·segs / childPlan / 簇位数 / K / stemRank 数组长度）与叶身份类（叶卡
 * 尺寸 / 长宽比域 / 枝干色组）全槽恒等；槽差异全部落连续形态参数。
 */
export const EUONYMUS_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **1.1m**（域中值 = 照片双读 1–1.2m 中位
   *  [P1/P3]——消费态主锚；全槽域 ⊆ 灌木域 [0.6, 2.2]：下端 = 中篱下段 + 矮化端
   *  「sometimes dwarfed」[2] 开口、上端 = 高篱 120–160cm [8] 上段 + 自然态种锚
   *  ≤3m [1][2] 下段——3m+ 放任态域外记档）。**同源风动树高锚**：3b 材质摆幅
   *  归一直读本域涌现值（锚同步轮无独立锚值）。【体量域机制 = 家族共性候选；
   *  域锚 = 冬青卫矛特有（消费态照片双读 Inferred 承重）】 */
  heightDomain: [1.04, 0.12],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档无志书锚——照片弱读「many-stemmed
   *  (5+)」P1 Inferred）→ **工程定档干数带 4–7**（族候选带记档）；slot-0 取 7 =
   *  带上沿：密生定性三源（Bean's「densely leafy」[4] / NC State「Dense」[5] /
   *  xdhjys「分枝也多」[9]）+ 多干丛生身份轴（Step 1 裁定 3）+ 预算承载（7 干 ×
   *  childPlan 2/2/2/2 → 簇位 504 × K12 → 结构性上限 15806 ≤ 20000，模块头）。
   *  【结构计数类：槽间恒等】；【干数机制 = 家族共性候选；值 = 工程设定（Unknown
   *  绝对档工程定档——4–7 带上沿取档依据记档）】 */
  basalStemCount: 7,
  /** 基盘发射半径 / 树高。P1 整株帧「many-stemmed (5+)…基部 5–10% 裸干」（照片
   *  双问承重弱读）→ 发射盘半径 ≈ 树高的 5%（1.1m 档 ≈ 5.5cm——7 干自紧凑基盘
   *  发射的丛基收聚读向）。【机制 = 家族共性候选；值 = 冬青卫矛特有（照片弱读
   *  Inferred 工程映射）】 */
  basalOriginRadius: 0.05,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）→ 方向
   *  = Bean's「the leafy branches **erect at first**」[4]（枝先直立）+ NC State
   *  Habit「Erect / Mounding」[5] → **直立-斜出混合**读向工程定档 6° 下限。
   *  【机制 = 家族共性候选；值 = 工程设定（方向 Verified 定性 [4][5]）】 */
  stemLeanMin: 6,
  /** 干倾角域跨度（6–22° 域——直立端到斜出端的干群散布）。【同上】 */
  stemLeanSpan: 16,
  /** 干外拱曲率（erect at first [4] 的后段侧 + Mounding 丘状 [5]——干先直立后外
   *  拱成丛；与 levels.arch 枝级外拱两段共构）。幅度 0.32 = 工程设定（方向
   *  Inferred [4][5]）。【机制 = 家族共性候选；值 = 工程设定】 */
  stemCurve: 0.32,
  /** 丛心高 / 树高。圆丘高宽近等读向（照片 P1 圆丛帧高宽近等弱读 + Mounding
   *  [5]）→ 丛心近半高 0.48（密度场参考系中心 + 干拱顶参考——消费语义沿 T009.3
   *  教训：不动几何只进参考系）。【机制 = 家族共性候选；值 = 工程设定（圆丘
   *  近等带中位）】 */
  clumpCenterHeight: 0.48,
  /** 近地面密生地板（**灌木身份轴**：自地面起密生 vs 乔木冠基占位带——Step 1
   *  裁定 3 新语言位）。方向 = 近地面分枝密生定性三源（bushy [4] / Dense [5] /
   *  分枝也多 [9]——Verified 定性）；幅度 0.55 = 工程设定（密生下段存活地板——
   *  圆丘裙幅满贴读向；疏密槽 6/7 覆写）。【机制 = 家族共性候选（身份轴字段）；
   *  幅度 = 工程设定（方向 Verified）】 */
  branchDensityFloor: 0.55,
  /** 丛形不对称（干方位抖动幅度缩放——基盘发射方位规整度）。0.35 = 工程设定
   *  （密生圆丛的中位规整；偏丛槽 3 覆写 + rank 势差相干承载）。【机制 = 家族
   *  共性候选；幅度 = 工程设定】 */
  clumpAsymmetry: 0.35,
  /** 干 rank 长度乘子（7 干方位序——近均分带内温和势差；偏丛槽 3 压倒性覆写）。
   *  工程设定（多干环内势差的家族方法沿用）。【数组长度 = 结构计数类：槽间恒等；
   *  值 = 连续】【机制 = 家族共性候选；值 = 工程设定】 */
  stemRankLength: [1.1, 1.04, 1.0, 0.96, 0.93, 0.9, 0.87],
  /** rank 起径乘子（与长度同向——主导干更粗）。工程设定。【同上】 */
  stemRankRadius: [1.05, 1.01, 0.98, 0.95, 0.93, 0.91, 0.89],

  // ── 冠形包络（密度场参考系形态——双包络共享；双形位在 EUONYMUS_ENVELOPE_
  //    PRESETS preset 维）──
  /** 自然包络冠幅 / 树高。自然态冠幅志书零直句（Spec Unknown ③）→ NC State 放任
   *  Width 5–8ft vs 高 10–15ft [5] 单源 + 照片圆丛高宽近等弱读 [P1] → **圆丘近等
   *  带工程档 [0.85, 1.15]**（vs 放任单源 0.4–0.6 不采——消费态圆丛语境；卵圆/
   *  宽扁端归槽 1/2）；slot-0 = 0.98 带中位（圆丘近等）。【机制 = 家族共性候选；
   *  带与锚 = 冬青卫矛特有（Inferred 弱链工程定档）】 */
  envelopeWidthRatio: 0.98,
  /** 冠顶偏置（密度场高度向调制）。Mounding 丘状 [5] → 顶密丘圆微正 0.02。
   *  【机制 = 家族共性候选；值 = 工程设定（方向 Inferred）】 */
  envelopeTopBias: 0.02,
  /** 壳层满密度起点（外密内疏壳带厚度）。密度先验（无族级带记档——模块头初值
   *  依据节；阔叶满冠带先例终值同值起步——密生六源读向下外密壳带中位）。
   *  【机制 = 家族共性候选；值 = 密度先验（工程设定记档）】 */
  envelopeShellStart: 0.44,
  /** 芯层起点。密度先验（同上——密生丛保留外密内疏梯度的芯端起点）。
   *  【同上】 */
  envelopeCoreStart: 0.14,
  /** 芯层地板密度（密生身份下保留梯度——内膛老化读向终审降级无源不消费，芯
   *  地板非空腔语义而是梯度下端）。【同上】 */
  envelopeCoreFloor: 0.1,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = 密生起步；疏密差异归槽 6/7 显式覆写——家族沿用）。
   *  **无族级带——本例即族带起点记档**：Spec 六源定性（密实可剪 [1][4][5][8][9]）
   *  + dense/densely leafy/分枝也多三源 + 照片 dense 读向 → 0.92（近距消费密生
   *  观感 vs 预算上限的折衷位）。【密度乘子类 = 家族共性候选；基调 = 工程设定
   *  （定性 Verified + 值工程记档）】 */
  canopyDensity: 0.92,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 × keep）。
   *  **修复轮 2026-10-05 定档 0.95**（首版 0.72）：0.72 使壳带满密度阈值
   *  0.92×0.72 = 0.66——即便最密壳带仍随机剔 1/3 卡，与灌木身份轴「密实可剪」
   *  六源定性〔1][4][5][8][9〕相悖（丛面 8m 观距大透窗的第三成因）；0.95 →
   *  壳带阈值 0.87 保留自然散在透隙。密生观感 × High ≤ 20000 预算带对账（实测
   *  slot-0 default 存活 3330 ≈ 候选位 6048 的 55%，总面 10370）。
   *  【工程设定——账目存活率位】 */
  cardKeepRatio: 0.95,
  /** 基干通道半径（米）。P1「基部 5–10% 裸干」照片弱读 → 基干群周围叶卡硬抑制带。
   *  **修复轮 2026-10-05 收窄 0.10 → 0.055**：首版 0.10 全幅在 1.1m 级丛体上吞
   *  36% 候选（通道体积仅占冠域 2.1%——近地枝链簇位贴干密集所致的错位击杀，
   *  与 branchDensityFloor 近地面密生地板自相冲突）；0.055 ≈ 干径 ~1.5–3cm +
   *  卡半宽 2.5cm 的贴干净空（「基干通道收窄带」语义保留——CHANNEL_TAPER_END
   *  0.35 段末收窄不动；裸带读向仍由通道走向承载）。
   *  【机制 = 家族共性候选；值 = 冬青卫矛特有（照片弱读 Inferred 工程映射）】 */
  channelRadius: 0.055,
  /** 通道保护段占干长。工程设定（家族量级沿用——基段保护）。
   *  【机制 = 家族共性候选；值 = 工程设定】 */
  channelLengthRatio: 0.4,
  /** 簇位数（末两级每枝——L3 次级 / L4 末级各 3 位）。工程设定（**挂点采样
   *  计划位**：密生满丛读向 × 预算折衷——簇位 504 × K12 的拓扑基，模块头算术；
   *  保留簇数随 seed 由簇级抑制确定）。【结构计数类：槽间恒等】【工程设定——
   *  挂点采样计划位（密度探针定档）】 */
  clustersL3: 3,
  clustersL4: 3,
  /** 簇挂点 t 域下限（沿枝弧长——**密生满丛**：自内段起布点〔vs 乔木族外段受光
   *  集中默认——密生读向的内移档〕；校准回调主位）。【工程设定——挂点采样
   *  计划位】 */
  clusterInnerStartL3: 0.28,
  clusterInnerStartL4: 0.24,
  /** 末级簇半径域（米）。叶柄 **~1cm 三源** [1][2][4]（FRPS「叶柄长约1厘米」＝
   *  FOC 3–10mm ＝ Bean's 6–13mm——**vs Buxus 1–2mm [7] 差分主判据**）→ 簇紧凑
   *  近贴枝；簇半径 ≈ 卡半宽同带（卡贴挂点——0.05–0.08 对卡宽 0.04–0.06）。
   *  【簇半径比类机制 = 家族共性候选；绝对量级 = 冬青卫矛特有（叶柄 Verified +
   *  卡尺度共带工程映射）】 */
  clusterRadiusMin: 0.05,
  clusterRadiusSpan: 0.03,
  /** 次级簇半径乘子（L3 簇略大——承接更粗次级枝）。工程设定（家族方法沿用）。
   *  【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝簇间间隙
   *  保证）。工程设定（家族沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——拓扑共位抑制目标；挂点 rng
   *  足额消费后丢弃，确定性不破）。**修复轮 2026-10-05 收窄 0.30 → 0.12**：首版
   *  沿用乔木族常态带 0.30，在灌木小簇半径（挂簇枝长 cap 0.55 → 簇半径 1.6–2.6cm）
   *  上等效 ~1cm 阈值——L3/L4 枝链节位密集区（近地面分枝 × 密生小枝）跨枝近邻
   *  大量误杀：slot-0 实测 504 簇位剔 283（56%）= 丛面大透窗的**最大单一成因**
   *  （修复轮插桩定位）；0.12 抑制目标收窄为真共位（同位重叠），密生读向由簇位
   *  本身承载——「密实可剪」六源定性 [1][4][5][8][9] 的丛面连续性优先。
   *  工程设定（修复轮插桩定档）。 */
  clusterMinSeparation: 0.12,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且包络间恒等**：K 不进包络切换表 =
   *  双包络 rng 消费恒等的结构性保证，模块头设计②）。**K = 12 = 6 对生对**：
   *  对生叶序 FOC 属级「Leaves opposite」[3] 科征级（承 fraxinus/ligustrum/
   *  osmanthus 跨科同表达先例链第四例——Oleaceae → Celastraceae；簇内候选方位
   *  = decussate 对生成对零 rng 确定性实现，3a）；数值 = 预算折衷（504×12×2 +
   *  皮 3710 = 15806 ≤ 20000 留实测回调余量——vs K=16 贴顶，模块头）。
   *  【结构计数类：槽间恒等】【对生对组织机制 = 家族共性候选；K 值 = 工程设定
   *  （候选计划 + 预算折衷）】 */
  clusterLeavesL3: 12,
  clusterLeavesL4: 12,
  /** 叶卡宽域（米）。真叶核心带 **3–5×2–3cm**（FRPS「倒卵形或椭圆形，长3-5厘米，
   *  宽2-3厘米」[1] Verified——原种典型带生产锚；FOC/Bean's/NC State 宽带至
   *  7.6–10cm 含 'Macrophyllus' 大叶变体域外不采，Spec §叶冲突双层采信）× ≈2
   *  家族单叶映射（夏栎第一实例口径——卡 = 叶量质量抽象非等比复刻）→ **卡宽
   *  0.04–0.06**（族内小叶档——真叶小于 osmanthus 7–14.5×2.6–4.5cm 一档；近距
   *  M8 消费档密生观感的卡尺度基）。【卡尺寸域类 = 家族共性候选；绝对量级 =
   *  冬青卫矛特有（真叶域 Verified × 家族映射）】 */
  leafWidthMin: 0.04,
  leafWidthSpan: 0.02,
  /** 叶卡长宽比域。真叶长 3–5 × 宽 2–3cm 独立域的**配对推断带** 1.5–2.2 中段
   *  （极端组合 1.0–2.5 两端不采——倒卵-椭圆主形 [1][2][4] + **先端钝圆**
   *  （FRPS「先端圆阔或急尖」钝圆主读 [1] ＝ Bean's「blunt or rounded at the
   *  apex」[4]——与乔木族渐尖谱的身份差分特征）的配对主形带）。【长宽比域类
   *  = 家族共性候选；值 = 冬青卫矛特有（Spec 域配对推断）】 */
  leafAspectMin: 1.5,
  leafAspectSpan: 0.7,

  /** 枝干色组（3b 消费——**皮语言不立号**：多干灌木叶幕密生皮面近距可见度低 +
   *  干皮谱系 Unknown〔osmanthus 同型缺口承接〕→ 谱系位不适用灌木首例，两色
   *  字段承载；小枝微棱 [1]「小枝四棱，具细微皱突」= 3a 几何棱线 / 3b 细节，
   *  不进色字段）。全组【槽间恒等（身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生小枝绿）。FOC「twigs green to light green」[2] + FRPS 小枝
     *  语境 [1] + 照片双帧「green angular shoots」[P2/P3]——Verified；色值
     *  0x6e8c5a = 工程映射（绿端表征）。【字段 = 家族共性候选；色值 = 冬青卫矛
     *  特有（三源 Verified 工程映射）】 */
    twigColor: 0x6e8c5a,
    /** 老干色（老枝 / 干灰绿-灰褐端——与小枝色按枝龄梯度插值）。FOC「branches
     *  gray-green to gray-brown」[2] + xdhjys「干皮灰褐色」[9]——Verified 弱链；
     *  色值 0x8a8478 = 工程映射。【字段 = 家族共性候选；色值 = 冬青卫矛特有
     *  （弱链双源工程映射）】 */
    oldStemColor: 0x8a8478,
  },

  /** 基干管拓扑（径向 6 / 环段 4——1.1m 级细干近距圆度与面数预算的缩档：vs 乔木
   *  trunk 14×14〔体量 ≈1/8〕；segs 4 与短干长匹配）。【radial/segs = 结构计数
   *  类：槽间恒等】【工程设定（面数档）】；wander 0.04 = 干先直立（erect at
   *  first [4] 定性 Verified——低游走幅度工程）。 */
  stems: { radial: 6, segs: 4, wander: 0.04 },

  /** 四级枝拓扑（L1 → L4 末级——灌木四级链〔vs 乔木五级：干短级少〕，级数为实例
   *  口径）。radial/segs【结构计数类：槽间恒等】【工程设定（面数档——小体量
   *  缩档）】；wander 主次分级（粗枝刚直 → 细枝纷乱）；**arch = 末级外拱姿态**
   *  （erect at first 后段外拱 [4] + Mounding 拱垂收缘 [5]——L1 0.10 微拱 →
   *  L4 0.34 丛缘拱垂；vs 阔叶 upturn 反向 / 针叶 droop 层缘垂帘——同向异参考
   *  系）。数值工程设定（方向 Inferred [4][5]）。【wander/arch = 家族共性候选
   *  （连续）；值 = 工程设定】 */
  levels: [
    { radial: 5, segs: 3, wander: 0.1, arch: 0.1 },
    { radial: 4, segs: 3, wander: 0.14, arch: 0.18 },
    { radial: 4, segs: 2, wander: 0.2, arch: 0.26 },
    { radial: 3, segs: 2, wander: 0.26, arch: 0.34 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 近地面分枝位**——ts 0.18 低起点：灌木身份轴
   *  的工程位〔近地面分枝 Verified [4][5]——vs 乔木挂高段语义；P1 基部 5–10%
   *  裸干照片弱读对齐〕；逐级 ts 内移加密——密生满丛的级间展开；末位 1.0 =
   *  延伸延续枝）。【ts = 结构计数类：槽间恒等】【工程设定（采样计划——方向
   *  Verified 近地面分枝 + 分布工程）】；phaseStep = π 对生二列步进（对生叶序
   *  [3] 科征——侧枝对生成对；逐过渡级交错 decussate 相位归 3a 确定性实现零
   *  rng）。【phaseStep = 家族共性候选（对生步进锚——本例提供）】 */
  childPlan: [
    { ts: [0.18, 1.0], phaseStep: Math.PI },
    { ts: [0.3, 1.0], phaseStep: Math.PI },
    { ts: [0.34, 1.0], phaseStep: Math.PI },
    { ts: [0.38, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 卵圆窄端组合（009.3 差量语法——沿家族先例）：**冠形轴卵圆端**——圆丘
 * 近等带 [0.85, 1.15] 窄端（NC State Habit「Oval」[5] 的窄卵圆读向）。组合：冠幅
 * 比降（0.86 窄端）+ 冠顶偏置正（0.06 顶密——卵圆纵域）+ 丛心升（0.52）+ 干群更
 * 直立（stemLean 4–16°：min 4 / span 12——卵圆直立相）+ 外拱减弱（stemCurve
 * 0.26）+ 体量域微上移（窄端直立涌现偏高补偿预开）。
 */
const EUONYMUS_SLOT1_PROFILE: ShrubShapeProfile = {
  ...EUONYMUS_SLOT0_PROFILE,
  /** 体量域：卵圆窄端微高（直立干群涌现偏高补偿——域中值 ≈1.16 贴照片带上沿）。
   *  【冬青卫矛特有（冠形轴槽内展开）】 */
  heightDomain: [1.1, 0.12],
  envelopeWidthRatio: 0.86,
  envelopeTopBias: 0.06,
  clumpCenterHeight: 0.52,
  stemLeanMin: 4,
  stemLeanSpan: 12,
  stemCurve: 0.26,
};

/**
 * slot-2 宽扁开展端组合（009.3 差量语法）：**冠形轴宽扁端**——圆丘近等带上段
 * （1.14 宽扁——Mounding 丘状 [5] 的宽展个体 + 照片圆丛高宽近等读向的宽端）。
 * 组合：冠幅比升（1.14）+ 冠顶偏置负（−0.06 底密扁展）+ 丛心降（0.44——最宽带
 * 下压）+ 干群更斜出（stemLean 10–28°：min 10 / span 18——开展散丛）+ 外拱加强
 *（stemCurve 0.40 宽展拱垂）+ 体量域微降（宽扁端偏矮）。
 */
const EUONYMUS_SLOT2_PROFILE: ShrubShapeProfile = {
  ...EUONYMUS_SLOT0_PROFILE,
  /** 体量域：宽扁端微降（开展冠涌现偏矮补偿——域中值 ≈1.06）。【冬青卫矛特有
   *  （冠形轴槽内展开）】 */
  heightDomain: [1.0, 0.12],
  envelopeWidthRatio: 1.14,
  envelopeTopBias: -0.06,
  clumpCenterHeight: 0.44,
  stemLeanMin: 10,
  stemLeanSpan: 18,
  stemCurve: 0.4,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧（丛形株间
 * 变幅 Inferred——方向采信 [5]；幅度工程设定）。沿 conifer/阔叶偏冠槽先例机制：
 * 基盘多干下偏侧相干性由 **stemRank 势差** 承载——rank0 ×1.48 / 弱势 ×0.72
 * （主导比 ≈2.1 偏丛读向；7 干全序势差 → 质心稳定指向首干方位）。组合：
 * clumpAsymmetry 0.44（方位散布加大）+ rank 首位比 ×1.48（vs slot-0 ×1.10）+
 * 起径同向（×1.10）+ 冠幅比 0.96 容纳域。其余维度贴标准（偏丛 = 方位维差异）。
 */
const EUONYMUS_SLOT3_PROFILE: ShrubShapeProfile = {
  ...EUONYMUS_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 0.96,
  /** 偏丛端 rank 谱：首干 ×1.48 主导（主侧）+ 对侧干 0.72–1.02 展宽带（主导比
   *  1.48/0.72 ≈ 2.1 偏丛读向保持——先例同构量级带）。【值 = 工程设定（偏丛
   *  量级带内）】 */
  stemRankLength: [1.48, 1.02, 0.94, 0.88, 0.84, 0.78, 0.72],
  stemRankRadius: [1.1, 0.99, 0.95, 0.92, 0.9, 0.87, 0.84],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——消费态带内展开）：**小体量个体
 * ≈0.7m**（中篱 50–120cm [8] 下段——年轻 / 新栽篱苗个体量级；比 slot-0 1.1m 矮
 * 0.4m、域 [0.66, 0.80] ⊂ 灌木域下段——「sometimes dwarfed」[2] 矮化端开口）。
 * 组合：heightDomain ≈0.7（体量轴主体——连续形态参数非结构计数，结构/rng 恒等
 * 不破）+ 冠幅比微升（1.02 小丛宽圆读向）+ 丛心降（0.46 小丛冠位偏低）+ 密生
 * 地板升（0.58 小丛更贴地密——苗态满裙）。其余贴标准（小体量 = 尺度维差异非
 * 形态维）。
 */
const EUONYMUS_SLOT4_PROFILE: ShrubShapeProfile = {
  ...EUONYMUS_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈0.7m（中篱下段消费语境 + 矮化端开口；**上下限均在灌木域
   *  [0.6, 2.2] 内**）。【冬青卫矛特有（消费态体量域槽内展开——中篱档 [8] 单源
   *  直句 Verified 语境）】 */
  heightDomain: [0.66, 0.14],
  envelopeWidthRatio: 1.02,
  clumpCenterHeight: 0.46,
  branchDensityFloor: 0.58,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈2.0m**（高篱 120–160cm
 * [8] 上段 + 自然态种锚 ≤3m [1][2] 下段的合域带——放任前中龄丛；比 slot-0 1.1m
 * 高 0.9m、域 [1.88, 2.14] ⊂ 灌木域上段——**3m+ 放任态与 7.6–7.9m 老株极值域外
 * 记档**）。组合：heightDomain ≈2.0 + 冠幅比微收（0.94 大丛高圆读向）+ 丛心升
 * （0.50 大丛冠位上移）+ 干群微开展（stemLean 8–26°：min 8 / span 18——大丛
 * 展幅）+ 密生地板微收（0.50 大丛裙幅自然上收）。
 */
const EUONYMUS_SLOT5_PROFILE: ShrubShapeProfile = {
  ...EUONYMUS_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈2.0m（高篱上段 + 自然态种锚下段合域——上限 2.14 不越
   *  灌木域 2.2 硬界）。【冬青卫矛特有（消费态 + 自然态合域——kknews [8] +
   *  FRPS/FOC [1][2]）】 */
  heightDomain: [1.88, 0.26],
  envelopeWidthRatio: 0.94,
  clumpCenterHeight: 0.5,
  stemLeanMin: 8,
  stemLeanSpan: 18,
  branchDensityFloor: 0.5,
  /** 账目存活收窄（**预算位非疏密身份轴**——疏密读向由 canopyDensity/壳带/地板/
   *  簇抑制承载）：大体量槽簇间距拉开 → 簇级抑制更少误杀 → 候选基数结构性偏高
   *  （修复轮实测存活 3723/3706 → Mid 掩码后 5088/5058 撞灌木 Mid 带上限 5000）
   *  ；keep 0.95→0.88 收口 default 侧 Mid 落带（**clipped 侧 keep 无效——球面带
   *  保活不读 keep**，由下行 channelRadius 承担）。
   *  通道半径放大的预算承接（0.055 → 0.07）：大体量档干径随树高放大（STEM_BASE_R
   *  ∝ heightDomain——2m 档干径 ≈ slot-0 两倍）+ P1 基部裸带 5–10% 读向随体量
   *  放大（2m 档 ≈ 10–20cm 裸干带）→ 通道净空同比放大（botanical 一致性档），
   *  兼收 clipped 侧 Mid 落带（插桩定档 2026-10-05）。 */
  cardKeepRatio: 0.88,
  channelRadius: 0.07,
};

/**
 * slot-6 疏松组合（009.3 差量语法——疏密轴疏端）：密生定性带（六源定性 + 照片
 *  dense 读向起步 0.92）的疏朗个体（内衬透度 + 冠缘参差加深——密生身份跨槽稳定
 * 下的缝隙读向个体）。组合：canopyDensity 0.80 + 壳带薄（shellStart 0.50）+
 * 芯层下探（coreStart 0.10 / coreFloor 0.05——内衬更透）+ 密生地板收（0.42——
 * 下段裙幅透隙）+ 簇抑制升（0.20 疏簇更散〔修复轮随基线 0.12 同幅收窄——疏端
 * 相对语义不变〕）+ 簇外移（0.36/0.32 外段受光）+ 存活收（cardKeepRatio 0.82
 * 〔同轮随基线 0.95 下调——疏端壳带透隙更深〕）+ 丛形微散（asymmetry 0.38）。
 */
const EUONYMUS_SLOT6_PROFILE: ShrubShapeProfile = {
  ...EUONYMUS_SLOT0_PROFILE,
  canopyDensity: 0.8,
  envelopeShellStart: 0.5,
  envelopeCoreStart: 0.1,
  envelopeCoreFloor: 0.05,
  branchDensityFloor: 0.42,
  clusterMinSeparation: 0.2,
  clusterInnerStartL3: 0.36,
  clusterInnerStartL4: 0.32,
  cardKeepRatio: 0.82,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满组合（009.3 差量语法——疏密轴密端）：密团丛端——密生定性带的密实
 * 个体（「Dense / densely leafy / 分枝也多」[4][5][9] 三源读向端；绿篱密实观感
 * 端——最接近 clipped 消费语义的自然态）。组合：canopyDensity 0.96 + 壳带厚
 *（shellStart 0.40）+ 芯层抬升（coreStart 0.16 / coreFloor 0.14 团丛感）+ 密生
 * 地板升（0.62 满贴裙幅）+ 簇抑制收（0.09 密簇〔修复轮随基线 0.12 同幅收窄——
 * 密端相对语义不变〕）+ 簇内移（0.24/0.20 内段填充）+ 存活收口（cardKeepRatio
 * 0.88——**预算位非疏密身份轴**：密端结构位〔canopyDensity 0.96 + 壳带 0.40 +
 * 地板 0.62 + 簇抑制 0.09〕使候选基数全槽最高，keep 顶格 1.0 实测 Mid 掩码后
 * 5382 撞灌木 Mid 带上限 5000 → 0.88 收口落带〔净密度仍全槽最密——插桩定档
 * 2026-10-05；预算带内〔结构性上限 15806 保证〕〕）+ 丛形规整（asymmetry 0.30）。
 */
const EUONYMUS_SLOT7_PROFILE: ShrubShapeProfile = {
  ...EUONYMUS_SLOT0_PROFILE,
  canopyDensity: 0.96,
  envelopeShellStart: 0.4,
  envelopeCoreStart: 0.16,
  envelopeCoreFloor: 0.14,
  branchDensityFloor: 0.62,
  clusterMinSeparation: 0.09,
  clusterInnerStartL3: 0.24,
  clusterInnerStartL4: 0.2,
  cardKeepRatio: 0.88,
  clumpAsymmetry: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以 slot-0
 * 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。8 槽主轴覆盖
 * （Step 1 裁定——**体量 × 冠形 × 密度 × 偏丛**四差异轴）：体量带 ≈0.7–2.1m ⊂
 * 灌木域 [0.6, 2.2]（slot-4 小体量 ≈0.7〔中篱下段 [8]〕/ slot-0 锚 1.1〔照片
 * 双读 1–1.2 中位 [P1/P3]〕/ slot-5 大体量 ≈2.0〔高篱上段 + 自然态下段 [8][1][2]〕
 * ——**干数轴 4–7 不进槽差异**〔结构计数类跨槽恒等取 7——表观丛密度差异由密生/
 * 疏密连续参数承载，缺口候选归族门〕）× 冠形圆丘/卵圆/宽扁（slot-0 圆丘近等 /
 * slot-1 卵圆窄端〔Oval 5〕/ slot-2 宽扁端）× 密度端（slot-6/7 疏密——密生身份
 * 跨槽稳定）× 偏丛（slot-3 rank 势差）。**结构计数类**（basalStemCount /
 * stems·levels radial·segs / childPlan / clustersL3·L4 / clusterLeavesL3·L4 /
 * stemRank 数组长度）与**叶身份类**（叶卡尺寸 / 长宽比域 / stemMaterial）由差量
 * 展开继承**逐位恒等**（皮面数恒等 3710 与 rng 消费次数恒等的结构性保证）；槽
 * 差异全部落连续形态参数；**双形包络位不在槽 profile**（preset 维——
 * EUONYMUS_ENVELOPE_PRESETS 槽外恒定）。morphSeed 路由见
 * assets/asset_shrub_euonymus.asset（Step 3a 交付）。
 */
export const EUONYMUS_SHAPE_PROFILES: ShrubShapeProfile[] = [
  EUONYMUS_SLOT0_PROFILE,
  EUONYMUS_SLOT1_PROFILE,
  EUONYMUS_SLOT2_PROFILE,
  EUONYMUS_SLOT3_PROFILE,
  EUONYMUS_SLOT4_PROFILE,
  EUONYMUS_SLOT5_PROFILE,
  EUONYMUS_SLOT6_PROFILE,
  EUONYMUS_SLOT7_PROFILE,
];
