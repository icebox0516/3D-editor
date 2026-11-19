/**
 * runtime/procedural/tree/rosa/rosaShapeProfile —— 月季 shapeProfile
 * 数值面（T014.6 Step 2，灌木家族契约**第六实例化 = 定稿后第四纯消费成员**——
 * 契约 = ../shrub/shrubShapeProfile（ShrubShapeProfile 定稿 2026-10-05；本文件
 * **零字段增删/改名/类型变化纯消费**——51/51 逐字段消费复核（9 接口 51 声明属性：
 * 槽 profile 侧 46 + preset 维 5；014.2 定稿消费复核 + 014.3/014.4/014.5 纯消费
 * 三例后 **本例 = 稳定性第五轮验证续证**）；若现字段缺口即停手报主代理走 D31.2，
 * 不静默改契约。**本例结论：零缺口**——多干丛发射 4 级链（hibiscus 同构）+
 * 复叶整叶卡（nandina 先例参数位）+ 枝梢集生簇朵级花卡（hibiscus 腋生花位的
 * 派生改写）+ 枝龄 v 域门控三段谱（**中段绿进色锚表不进 profile 两字段——
 * 契约 stemMaterial 两色字段 = 谱系两端**）全为契约内参数位。**灌木族第六成员**
 * （族内**观花子域第二例** + **蔷薇科 Rosaceae 灌木首例**〔T013 花木族蔷薇科
 * 乔木跨族同科对位〕+ **连续花期轴首例**「月月红」+ 复叶整叶卡第二例 + 卡序
 * 反转第二例 default 盛花 ∥ foliage 无花 + 落叶第二例）。
 *
 * 职责：月季花（*Rosa chinensis* Jacq.，蔷薇科蔷薇属直立灌木）枝干 / 包络 /
 * 复叶与花簇参数的**数值面**。全部数值依据 docs/research/rosa-reference.md
 * （**Spec Version 1.0**，主代理 D38 终审 2026-10-07 零修正）月季自己的现实
 * 事实重定；逐字段三标注之一 + Evidence Status 同族先例组织。**先例的数值是
 * 证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（014.6 任务书待裁决位，2026-10-07——执行依据
 *    不再复议）──
 *   花建账 = 枝梢集生簇朵级卡（裁定 1：三判据全过——花即身份〔十大名花〕+
 *   4–9 月六个月连续长窗身份季 + 「同茎逐茬连续开花」族内独有时序语义；半重瓣
 *   定档〔外轮 5 瓣 + 内轮 5 瓣错半相位 + 蕊心残存——SDF 归 3b〕）；**花位差分
 *   = 枝梢集生簇**（FRPS「花几朵集生，稀单生」——保留 L4 顶位簇每簇 2–4 朵零
 *   rng 方位派生，vs hibiscus 单生全 L4 簇）+ **卡朝向差分 = 外向微俯**（花梗
 *   2.5–6cm 细长大花下垂 P1 互证——微俯谱 −8°–−35°，vs hibiscus 外向仰面
 *   +30°–+55°）；花径 4–5cm ⊂ 卡宽 0.04–0.05m 近 1:1（朵级已是质量单元）；
 *   卡序 = default 盛花 ∥ foliage 无花（裁定 2：卡序反转第二例——观花子域
 *   族内惯例成立判定）；复叶整叶卡（裁定 3：nandina 先例承接——1 卡 = 1 奇数
 *   羽状复叶连柄 5–11cm，卡内小叶 3–5 羽列 SDF 归 3b）；皮刺不建模（裁定 4：
 *   密度全域 abundant→absent 无典型档 + 亚像素——建账判弱；**茎三段谱嫩红紫→
 *   绿→褐进枝龄门控第六式**——比前五式多一段，中段绿归色锚表〔ROSA_PRESET_
 *   COLOR_ANCHORS.stemGreen〕，段点阈值归 3b）；果不建模第七例（裁定 5）；
 *   变体不建卡（裁定 6：现代品种群域外——presets 主锚 = 原种谱红/粉/白稀 +
 *   紫端四端点，红主读向「月月红」名锚）；体量 = 8 槽 ⊆ [1.0,2.0]m + slot-0
 *   锚 1.5 + w/h 谱 [0.90,1.25]（裁定 7：**宽幅端 1.25 微越族工程带上界 1.22
 *   槽级记档**归族门——w/h 第六数据点宽端谱补全）；落叶记档不建 winter 卡
 *   （裁定 8）；注册面与族档收尾执行（裁定 9——预算带第六数据点）；契约零改动
 *   纯消费（裁定 10——本文件执行，零 D31.2）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花 ∥ foliage 无花——「同槽同消费
 *    次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承 014.1 双包络 /
 *    014.2–014.5 双卡分源同法第六例）──
 *   ① 骨架 / 干 / 枝 / 簇位 / 复叶位 / 花位候选生成**全程不读 preset**——两卡源
 *      逐位同流（同 seed 同骨架：皮组 X/Z 逐位相等——测试锁；**皮面跨卡恒等
 *      2650**——bark 不读 preset 的结构性保证）；② 每簇位卡候选 K =
 *      clusterLeavesL3/L4 = 7（结构计数类：槽间恒等**且卡源间恒等**——K 不进
 *      卡分源表 = 恒等的结构性保证，schema 封闭无结构计数字段），每候选固定
 *      消费 8 次 + 通透 roll 每候选无条件 1 次；**集生簇派生零 rng**（簇人口
 *      n ∈ {2,3,4}、朵位环方位、俯角谱全为 posHash 确定性散列——hibiscus 花位
 *      「方位公式零 rng」纪律的集生簇版）；**K = 7 奇数**：Mid 掩码 j%2<1 下
 *      花位序 j = K−1 = 6 恒入选 = 花身份 Mid 延续的结构位（nandina K3 果卡 /
 *      hibiscus K9 花卡同判例第三例）；③ preset 差异全部落在「消费后映射」——
 *      烘焙阶段卡内容路由（零新增 rng）：default = 保留 **L4 顶位簇**（isTip
 *      ——枝梢集生位）候选**末 n 位**（n = posHash ∈ {2,3,4}）→ 枝梢集生簇朵级
 *      花卡（v∈[3.0,5.95] 花域）；其余候选全部复叶卡（花叶同放——伴生叶零
 *      减载）；foliage = 恒全复叶卡（花路由结构性关闭）⇒ 同槽两卡源 rng 消费
 *      次数逐位恒等；对账不变量：foliage.leafCards = default.leafCards +
 *      default.flowerCards（同存活集 + 路由零 rng 的守恒）。**包络恒 natural**
 *      （两卡均 envelopeType='natural'——花相类 preset 经卡内容分源不改包络，
 *      消费实证第五例；无 clipped 卡〔消费形制 = FRPS「原产中国，各地普遍栽培」
 *      自然丛——绿篱修剪态归散布线〕）；shearedSurface 两态零占位（专路不实现）。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/rosaShapeSlots.
 *    test.ts 逐项断言锚数据〔参数面自检：模块头摘要 vs 数据行一致性 + 拓扑展开，
 *    拦截笔误类缺陷——012.1 childPlan 笔误实证〕）──
 *   基干 = 5 干（P1 双问 4–6 canes 中位）→ 枝级展开 [5, 10, 20, 40, 80]
 *   （childPlan 2/2/2/2 均匀叉〔各含末位 1.0 延伸延续枝〕——4 级链族默认；
 *   「小枝粗壮」自由分枝 FRPS〔vs nandina「少分枝」2 级短链〕）；
 *   簇位 = L3 40×3 + L4 80×3 = **360**（末两级挂簇——L3 次级/L4 末级）；
 *   卡候选 = 360 × K(=7) = **2520**（双卡分源共用；K = 7 复叶整叶卡——真复叶
 *   连柄 5–11cm 沿枝互生节距 2–4cm × 卡长 ≈ 0.05–0.13 ⇒ 2–5 节/卡长，每簇 7
 *   候选 = 互生复叶列节位合并的质量单元〔nandina K3 大复叶 ↔ euonymus K12 小
 *   对叶——中卡中位 + 奇数保花位 Mid 掩码延续的结构位〕）；
 *   皮面 = 基盖 5×6 + 基干管 5×6×5×2 + L1 10×5×4×2 + L2 20×4×3×2 +
 *   L3 40×3×2×2 + L4 80×3×2×2 = **2650**；
 *   High 总面结构性上限 = 皮 2650 + 卡候选 2520×2 = **7690 ≤ 灌木带 20000**
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *
 * ── LOD 候选带与预算带第六数据点预记（lod-spec §5.2 灌木行 / precedents/
 *    shrub.md——High ≤ 20000 / Mid 2500–5000 / Low 800–1600；实测锁定归 3a/3c
 *    探针回填）──
 *   先验起点 = 密丛带构型（euonymus 多而小对列卡 / hibiscus K9 互生单叶列卡实测
 *   High 7550–9504 落带）：本例 = **直立圆整密丛（5 干 4 级链）+ 复叶整叶卡
 *   （小卡 0.04–0.07——hibiscus 中卡 0.05–0.08 同档偏小）+ 枝梢集生簇朵级花卡
 *   （人口 = 保留 L4 顶位簇 × 2–4 朵）**——预期落带（密丛带）；越带报回主代理
 *   不自行调带（派遣简报冻结接口 5）。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——第六成员：从族先例索引校准
 *    终值带起步 + 簇尺度换算纪律 precedents/shrub.md）──
 *   密度基调 = **密丛**（「各地普遍栽培。园艺品种很多」消费态密植树相 + 4–9 月
 *   连续盛花满树统计态——观花密丛读向）→ canopyDensity **0.92**（euonymus
 *   0.92 / hibiscus 0.92 密生带中位；疏密差异归槽 6/7 显式覆写 0.80/0.95）；
 *   cardKeepRatio **0.90**（族先例带）；clusterMinSeparation **0.12**（簇尺度
 *   换算纪律：簇 nominal 半径 0.045–0.075 ≈ euonymus 有效档 2–3× 的中卡小卡
 *   换算下调〔hibiscus 中卡 0.13 同档〕；z-fighting 下限——复叶卡全幅出面机制
 *   充分，探针回调）；channelRadius **0.06**（直立丛生基干 Ø 1.0–1.9cm 干径 +
 *   小卡半宽 0.02–0.035 的折衷）+ channelLengthRatio 0.32（下段保护——直立
 *   圆整株型中下段干面可见度中档）。复叶卡尺度 = 真复叶**连柄长 5–11cm 近 1:1
 *   长轴侧**的配对推断带（nandina 整叶 30–50cm→0.30–0.45 同口径小卡档）→
 *   **卡宽（幅宽侧）0.04–0.07** + **长宽比 1.3–1.9**（连柄长 ÷ 幅宽的配对推断
 *   带中段——羽状复叶纵长读向；卡内小叶 3–5 宽卵形羽列 + 锐锯齿 + 托叶耳状归
 *   3b SDF 内部——契约「真叶微观细节由 SDF 内部承载不进本域」）。实测偏差 3a/
 *   3c 探针回调记档（涌现值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（志书零句——P1 双问 4–6 canes 定性 Verified 无志书数值
 *   → **工程定档带 4–6 中位 5**）；分枝角绝对值（全源零句——「直立灌木」三源
 *   定性 → 工程定档 stemLean 5–13° 直立丛生谱〔nandina 2–6° 直立窄带与
 *   hibiscus 5–14° 直立开张谱之间——直立主相 + 拱曲微展的谱系定位〕）；重瓣
 *   瓣数上限（Spec Unknown——半重瓣端定档，全重瓣品种群域外记档）；花各色型
 *   配比（红/粉/白稀/紫端点 Verified 无配比——3b aLeafRand 统计谱消费）；老干
 *   褐端具体色值（NC State 三段谱定性 Verified 无 hex——工程端记档）。不建模：
 *   皮刺（裁定 4 三判据否决——密度种内全域无典型档 + @M8–M14 亚像素）；果
 *   （裁定 5 三判据否决第七例——无 Showy 直句 + 蔷薇果 1–2cm 亚像素 + 花身份
 *   主导）；变体卡（裁定 6——'Mutabilis' 转色 / var. spontanea 单瓣 / 品种群
 *   高心杯状归族门变体线记档）；winter 裸枝卡（裁定 8——落叶事实记档非身份级
 *   色征）；朵级逐茬时相（连续盛花统计态——朵级时相零承诺，裁定 2）；托叶
 *   耳状分离端（亚像素弱表达零承诺，裁定 3）；绿篱修剪态（clipped 消费语义归
 *   散布线）；2m 上端老株（heightDomain 上限 1.94 ⊆ [1.0, 2.0] 消费主档）。
 *
 * 边界：月季资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享 rng
 *      恒等〕+ slot→profile 路由，见 assets/asset_shrub_rosa.asset，收尾 Step
 *      交付）；**三域卡组 v 域（复叶卡 [0,2.97] ∥ 花卡 [3.0,5.95] ∥ 皮
 *      [6.0,6.97]——阈值 3.0/6.0 沿族规范）与花卡宽单源 ROSA_FLOWER_CARD_W_MID
 *      由 3a 几何导出、参数面不越界**；M8 主机位档（族内第五档回归——1.5m×
 *      5.4 ≈ 8m，VIEW_TARGET_Y ≈ 0.75 丛心中点）归 3c；比率字段以 heightDomain
 *      涌现树高为基；角度字段以度存、弧度算（childPlan.phaseStep 弧度口径）；
 *      颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双卡分源键（014.6 待裁决位 2——**卡序反转第二例**：default = 连续盛花
 *  绿叶同放身份卡（4–9 月六个月长窗统计态——「月月红」名锚，观花资产 default
 *  即身份卡〔散布链恒 default〕）∥ foliage = 无花绿叶态（T024 'foliage' id 域
 *  消费者——hibiscus 后第二例）；命名沿 yedoensis/euonymus/pittosporum/
 *  viburnum/nandina/hibiscus presetSplitsGeometry 先例。无 clipped 卡、无变体
 *  卡（裁定 4/6/8）。 */
export type RosaCardPresetId = 'default' | 'foliage';

/** 互生螺旋方位步进（黄金角 ≈ 137.5°——蔷薇属「叶互生」FRPS 属级 + NC State
 *  Alternate 的级内方位律；族内互生第四成员（pittosporum → nandina → hibiscus
 *  → 本例）。3a 确定性消费零 rng；簇内卡候选方位语言（互生复叶列——单侧螺旋
 *  序列）同律归 3a。 */
const PHYLLOTAXIS_PHASE_STEP = Math.PI * (3 - Math.sqrt(5));

/**
 * 双卡分源切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双卡源 rng 消费恒等的结构性
 * 保证，见模块头设计 ①②③；测试锁 schema 封闭）。**两卡源包络恒 natural**：
 * foliage 卡经卡内容分源不改包络（花卡人口增删〔default〕与复叶冠〔两卡同绿〕
 * 挂同一多干直立丛发射骨架——包络参考系 = 槽 profile 的 envelope* 字段组不变）；
 * shearedSurface 两态零占位（专路不实现——契约 doc 泛化句消费实证第五例）。
 */
export const ROSA_CARD_PRESETS: Record<RosaCardPresetId, ShrubEnvelopeSwitch> = {
  /** default = 连续盛花绿叶同放身份卡（卡序反转第二例——观花子域族内惯例）；
   *  枝梢集生簇朵级花卡人口 = 保留 L4 顶位簇候选末 n 位路由（n ∈ {2,3,4}
   *  posHash 零 rng），3a；花色谱红主读向/粉/白稀/紫端统计谱 + 蕊黄归 3b 键控
   *  ——色锚 ROSA_PRESET_COLOR_ANCHORS。 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** foliage = 无花绿叶态（T024 'foliage' id 域——非盛花读向的绿叶冠；花路由
   *  结构性关闭〔恒全复叶卡〕）。包络与 default 逐字段相同（卡内容分源
   *  ——零包络差异）。 */
  foliage: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**消费主档中龄直立圆整密丛盛花个体**——树高锚
 * **1.5m**（体量域 1.0–2.0m〔「直立灌木，高1-2米」FRPS＝FOC 双志书逐字同〕消费
 * 中位段）、**多干直立圆整丛包络**（P1 双问 4–6 canes 直立微拱 + rounded NC State
 * 等高宽——干数工程带 4–6 中位 5；w/h **0.98** ⊂ 本资产裁定谱 [0.90, 1.25]
 * 〔NC State 等高宽 1.8–2.4 × 1.8–2.4m 的 w/h ≈ 1.0 带内中位偏内〕）、密丛
 * 0.92、**互生复叶列卡**（黄金角步进 + K7 单侧螺旋序列——nandina 复叶先例承接）
 * + **枝梢集生簇朵级花卡**（保留 L4 顶位簇每簇 2–4 朵外向微俯）。结构计数类
 * （basalStemCount / stems·levels radial·segs / childPlan / 簇位数 / K /
 * stemRank 数组长度）与叶身份类（复叶卡尺寸 / 长宽比域 / 枝干色组）全槽恒等；
 * 槽差异全部落连续形态参数。
 */
export const ROSA_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **1.5m**（消费主档 [1.0, 2.0]〔高 1–2m
   *  FRPS＝FOC 双志书逐字同〕中位段；全槽域 ⊆ [1.0, 2.0] 消费主档，裁定 7；
   *  NC State 6–8ft = 1.8–2.4m 带内偏上端〔栽培老株语境〕收录至 slot-5 大体量
   *  槽）。**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值（M8 档体量摆幅档
   *  归 3b）。【体量域机制 = 家族共性候选；域锚 = 月季特有（消费主档中位段工程
   *  映射——Verified 带内）】 */
  heightDomain: [1.44, 0.12],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档志书零句——P1 双问 4–6 canes
   *  定性 Verified）→ **工程定档带 4–6 中位 5**（直立丛生多干消费读向 + 密丛
   *  预算位〔5 干 × childPlan 2/2/2/2 → 簇位 360 × K7 → 结构性上限 7690
   *  ≤ 20000，模块头〕）。【结构计数类：槽间恒等】；【干数机制 = 家族共性
   *  候选；值 = 工程设定（Unknown 绝对档工程定档——4–6 带中位取档依据记档）】 */
  basalStemCount: 5,
  /** 基盘发射半径 / 树高。多干自基盘贴地发射（P1 4–6 canes 丛生）→ 基盘散布
   *  半径 ≈ 树高 5%（1.5m 档 ≈ 7.5cm——5 干自紧凑基盘发射的直立丛基读向；
   *  族带 0.045–0.06 中位）。【机制 = 家族共性候选；值 = 月季特有（定性
   *  Verified P1 工程映射）】 */
  basalOriginRadius: 0.05,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）→
   *  方向 = 「直立灌木」三源一致 [1][2][5] + 枝条拱曲（P1 + Bean's）→ **直立
   *  丛生谱**工程定档 **5°** 下限（**谱系定位：nandina 直立窄带 2–6°〔Erect
   *  单值 cane〕与 hibiscus 直立开张谱 5–14°〔upright spreading vase〕之间偏
   *  开张段——直立主相 + 圆整等宽冠的微展读向〔rounded 等宽身份由干姿微展 +
   *  stemCurve 拱曲共构；初值 3–9° 涌现 w/h 0.63 显著失真 → 开散探针回调〕）。
   *  【机制 = 家族共性候选；值 = 工程设定（方向 Verified 定性三源 + 探针回调）】 */
  stemLeanMin: 5,
  /** 干倾角域跨度（5–13° 域——直立丛生带散布：干群直立主相 + 微拱个体谱；vs
   *  nandina 2–6° / hibiscus 5–14° 谱系中带偏开张段——圆整等宽冠读向）。
   *  【同上】 */
  stemLeanSpan: 8,
  /** 干外拱曲率（「枝条拱曲」P1 双问 + Bean's 品种描述侧证的曲率侧——直立
   *  后段拱出成圆整丛肩位；与 levels.arch 枝级外拱两段共构）。幅度 **0.34** =
   *  工程设定（nandina 0.11 低拱 ↔ hibiscus 0.26 开张中拱之上——蔷薇 canes
   *  拱曲显著的圆整等宽冠读向〔初值 0.22 涌现 w/h 0.63 失真 → 加深一档探针
   *  回调〕）。【机制 = 家族共性候选；值 = 工程设定（方向 Inferred P1/Bean's
   *  + 探针回调）】 */
  stemCurve: 0.34,
  /** 丛心高 / 树高。圆整等宽丛丛心中位（rounded NC State——直立圆整株型无 vase
   *  上偏 / 无 nandina 上部叶冠偏置）→ 丛心 **0.52 中位**（密度场参考系中心；
   *  消费语义沿 T009.3 教训：不动几何只进参考系）。【机制 = 家族共性候选；
   *  值 = 月季特有（株型 Verified 工程映射）】 */
  clumpCenterHeight: 0.52,
  /** 近地面密生地板（**灌木身份轴**）：密丛带中位 **0.44**（「各地普遍栽培」
   *  消费态密植树相——直立圆整丛中下段仍有叶幕但基干带可见〔vs euonymus
   *  0.55–0.62 近地面满密 ↔ nandina 0.18 裸茎反转——hibiscus 0.42 同档〕；
   *  与首过渡 ts 0.30 中下位分枝共构下段带）。【机制 = 家族共性候选（身份轴
   *  字段）；幅度 = 月季特有（株型定性工程映射）】 */
  branchDensityFloor: 0.44,
  /** 丛形不对称（干方位抖动幅度缩放）。0.34 = 工程设定（族中位；偏丛槽 3 覆写
   *  + rank 势差相干承载）。【机制 = 家族共性候选；幅度 = 工程设定】 */
  clumpAsymmetry: 0.34,
  /** 干 rank 长度乘子（5 干方位序——近均分带内温和势差；偏丛槽 3 压倒性覆写）。
   *  工程设定（多干环内势差的家族方法沿用）。【数组长度 = 结构计数类：槽间
   *  恒等；值 = 连续】【机制 = 家族共性候选；值 = 工程设定】 */
  stemRankLength: [1.12, 1.05, 1.0, 0.96, 0.9],
  /** rank 起径乘子（与长度同向——主导干更粗）。工程设定。【同上】 */
  stemRankRadius: [1.06, 1.0, 0.97, 0.94, 0.91],

  // ── 冠形包络（密度场参考系形态——双卡分源共享；卡分源位在 ROSA_CARD_PRESETS
  //    preset 维）──
  /** 自然包络冠幅 / 树高。**w/h ⊆ [0.90, 1.25] 本资产裁定谱**（裁定 7——NC
   *  State 等高宽 1.8–2.4 × 1.8–2.4m 的 w/h ≈ 1.0 主锚 + 体量域 1–2m 配宽幅
   *  端谱补全；**宽幅端 1.25 微越族工程带 [0.74, 1.22] 上界 1.22 = 槽级记档**
   *  归族门〔w/h 第六数据点——nandina 下越 / hibiscus 涌现微越 / viburnum 宽幅
   *  后宽端谱补全〕，仅 slot-2 开展端一槽越）：slot-0 = **0.98** 带内中位偏内
   *  （rounded 等宽主锚；**涌现宽物理轴记档**〔承 pittosporum/viburnum/nandina/
   *  hibiscus 四先例教训〕：本字段仅驱动密度场参考系，物理冠幅涌现由干姿
   *  〔stemLean 5–13° + stemCurve 0.34〕+ 枝级外拱 + 小卡半宽外伸共构——五先例
   *  同型）。【机制 = 家族共性候选；带与锚 = 月季特有（等宽比 Verified 带内
   *  中位）】 */
  envelopeWidthRatio: 0.98,
  /** 冠顶偏置（密度场高度向调制）。直立圆整丛 + 当年生新梢成花（4–9 月连续
   *  花茬——新梢层花位富集）→ 顶密 **0.04 微正偏**（新梢外上层叶花富集的弱
   *  偏置——连续盛花外层读向的密度场侧；hibiscus 同值同读向）。【机制 = 家族
   *  共性候选；值 = 月季特有（连续花茬新梢位 Inferred 工程映射）】 */
  envelopeTopBias: 0.04,
  /** 壳层满密度起点。密度先验（族先例校准终值带内起步——euonymus 0.44 /
   *  pittosporum 0.42 / nandina 0.44 / hibiscus 0.42 满丛带中位；密丛带维持
   *  中位；探针回调）。【机制 = 家族共性候选；值 = 密度先验（工程设定记档）】 */
  envelopeShellStart: 0.42,
  /** 芯层起点。**0.20 族中位**（euonymus/pittosporum/nandina 0.14–0.20 带
   *  ——hibiscus 探针回调终值同档；密丛带维持；探针回调）。【同上】 */
  envelopeCoreStart: 0.2,
  /** 芯层地板密度（密丛内膛下端——**0.08 族中位**〔hibiscus 探针回调终值同档〕；
   *  探针回调）。【同上】 */
  envelopeCoreFloor: 0.08,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = **密丛基调**——0.92 密生带中位：euonymus 0.92 /
   *  hibiscus 0.92 同带〔vs nandina 0.86 疏朗〕；疏密差异归槽 6/7 显式覆写
   *  0.80/0.95）。【密度乘子类 = 家族共性候选；基调 = 月季特有（消费态密植树相
   *  工程映射 + 值工程记档）】 */
  canopyDensity: 0.92,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 × keep）。
   *  0.90 = 族先例带中位（nandina/hibiscus 0.90 同档；探针回调主位）。
   *  【工程设定——账目存活率位】 */
  cardKeepRatio: 0.9,
  /** 基干通道半径（米）。直立丛生基干 Ø 1.0–1.9cm（1.5m 档工程比例）+ 小卡
   *  半宽 0.02–0.035 的折衷 → 0.06（通道 ≈ 1.7–3× 卡半宽——中下段基干通透带；
   *  vs hibiscus 中卡 0.07 ↔ euonymus 小卡 0.055——小卡档中位偏松）。【机制 =
   *  家族共性候选；值 = 月季特有（干径比例 + 卡宽换算工程映射）】 */
  channelRadius: 0.06,
  /** 通道保护段占干长。**0.32 中档**（直立圆整丛下段保护——首过渡 ts 0.30
   *  中下位分枝 + branchDensityFloor 0.44 中位地板共构下段带；vs nandina
   *  0.42 裸茎加长 ↔ hibiscus 0.34——圆整密丛中位）。【机制 = 家族共性候选；
   *  值 = 月季特有（株型工程映射）】 */
  channelLengthRatio: 0.32,
  /** 簇位数（末两级每枝——L3 次级/L4 末级各 3 位：4 级链末两级沿枝外段互生
   *  节位列——「叶互生」的挂点计划位〔工程设定：L3 40×3 + L4 80×3 = 360 ×
   *  K7 的拓扑基，模块头算术；保留簇数随 seed 由簇级抑制确定〕）。【结构
   *  计数类：槽间恒等】【工程设定——挂点采样计划位（密度探针定档）】 */
  clustersL3: 3,
  clustersL4: 3,
  /** 簇挂点 t 域下限（沿枝弧长——外段互生复叶列：当年生新梢叶位外段富集〔连续
   *  花茬新梢位〕的中外档；vs euonymus 0.28/0.24 整枝均匀 / nandina 0.58/0.64
   *  聚顶——本例 0.38/0.44 中外档〔hibiscus 0.40/0.46 同段偏内〕；校准回调
   *  主位）。【工程设定——挂点采样计划位（方向 Inferred 新梢成花工程 + 分布
   *  工程）】 */
  clusterInnerStartL3: 0.38,
  clusterInnerStartL4: 0.44,
  /** 末级簇半径域（米）。复叶小卡尺度共带（**卡贴挂点**纪律：簇半径 ≈ 卡半宽
   *  带〔卡宽 0.04–0.07 → 卡半宽 0.02–0.035〕+ 互生螺旋展开余量 → 0.045–0.075
   *  ；cap 后短枝梢簇随之缩小）。【簇半径比类机制 = 家族共性候选；绝对量级 =
   *  月季特有（小卡尺度共带工程映射）】 */
  clusterRadiusMin: 0.045,
  clusterRadiusSpan: 0.03,
  /** 次级簇半径乘子（次末级 L3 簇略大——承接更粗次末级枝）。工程设定（家族
   *  方法沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝簇间
   *  间隙保证）。工程设定（家族沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusLengthCap: 0.5,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——确定性不破：挂点 rng 足额
   *  消费后丢弃）。**簇尺度换算纪律定档 0.12**（precedents/shrub.md）：①换算
   *  基准——簇 nominal 半径 0.045–0.075（L3 ×1.15 → 至 0.086）≈ euonymus 有效
   *  档的 2–3× → 小卡档换算下调（hibiscus 中卡 0.13 同比例下调一档）；②
   *  z-fighting 下限——复叶卡全幅出面机制充分，共位剔除仅需防同位重叠 →
   *  0.12×(ri+rj ≈ 0.09–0.16) ≈ 1.1–1.9cm 同簇位级剔重；③防互杀校验——同枝
   *  簇位距（L3 ~8–14cm / L4 ~3–5cm）L4 段部分被剔 = 外段节位列收疏〔枝梢
   *  集生簇位密度语义〕，探针回填。【工程设定——管线抑制位（簇尺度换算定档）】 */
  clusterMinSeparation: 0.12,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且卡源间恒等**：K 不进卡分源表 =
   *  双卡源 rng 消费恒等的结构性保证，模块头设计②）。**K = 7 互生复叶列卡**
   *  （真复叶连柄 5–11cm 沿枝互生节距 2–4cm × 卡长 ≈ 0.05–0.13 ⇒ 2–5 节/卡长
   *  ——每簇 7 候选 = 互生复叶列节位合并的质量单元〔nandina K3 大复叶稀排 ↔
   *  euonymus K12 小对叶密排——小卡中位〕）；**K = 7 奇数**：Mid 掩码 j%2<1
   *  下花位序 j = K−1 = 6 恒入选 = **花身份 Mid 延续的结构位**（nandina K3
   *  果卡 / hibiscus K9 花卡同判例第三例）；簇内候选方位语言 = 黄金角互生螺旋
   *  单侧序列（3a 零 rng 确定性实现）；数值 = 预算折衷（360×7×2 + 皮 2650 =
   *  7690 ≤ 20000 密丛带，模块头）。【结构计数类：槽间恒等】【互生复叶列机制
   *  = 家族共性候选；K 值 = 工程设定（候选计划 + 预算折衷）】 */
  clusterLeavesL3: 7,
  clusterLeavesL4: 7,
  /** 复叶卡宽域（米）——**复叶整叶卡幅宽侧（小卡档）**：真复叶**连叶柄长
   *  5–11cm**（「连叶柄长5-11厘米」FRPS＝FOC 逐字同 [1][2][5]）近 1:1 长轴侧
   *  的**配对推断幅宽带**——小叶 3–5 × 小叶宽 1–3cm 羽列展开〔侧生小叶斜上
   *  展开角的工程折衷〕→ 幅宽 ≈ 4–7cm → **卡宽 0.04–0.07**（小卡档：euonymus
   *  0.04–0.06 与 hibiscus 0.05–0.08 之间偏小——真复叶幅宽谱系定位；nandina
   *  整叶 30–50cm→0.30–0.45 同口径小卡档第二例；卡内小叶 3–5 宽卵形羽列 /
   *  锐锯齿载波 / 托叶耳状归 3b SDF 内部——契约「真叶微观细节由 SDF 内部承载
   *  不进本域」）。【卡尺寸域类 = 家族共性候选；绝对量级 = 月季特有（真复叶
   *  域 Verified [1][2][5] × 家族映射）】 */
  leafWidthMin: 0.04,
  leafWidthSpan: 0.03,
  /** 复叶卡长宽比域。真复叶连柄长 5–11 ÷ 幅宽 4–7cm 独立域的**配对推断带**
   *  1.3–1.9 中段（极端组合两端不采——幅宽极端配对稀有；**羽状复叶纵长主形**
   *  [1][2][5] 的配对主形带——宽卵形小叶宽幅端 ↔ 卵状长圆形窄长端的复叶级
   *  折衷；卡长 0.052–0.133 ⊇ 连柄带 5–11cm 带内主段）。【长宽比域类 = 家族
   *  共性候选；值 = 月季特有（Spec 域配对推断）】 */
  leafAspectMin: 1.3,
  leafAspectSpan: 0.6,

  /** 枝干色组（3b 消费——**皮语言不立号第六例维持**：裁定 4——密丛叶幕皮面
   *  近距可见度中档 + 皮刺不建模〔密度全域无典型档〕→ **两色字段承载三段谱
   *  两端**：嫩端红紫 ↔ 老端褐〔NC State「嫩茎红紫 → 绿 → 褐」三段谱的两端
   *  ——**中段绿 stemGreen 归色锚表 ROSA_PRESET_COLOR_ANCHORS 第三段承载，
   *  不进 profile 两字段**——契约 stemMaterial 两色结构的纯消费组织〕；三段
   *  段点阈值归 3b v 域门控实现位）。全组【槽间恒等（身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生嫩茎**红紫端**——「The early growth of China Rose stems
     *  is a very attractive reddish purple」NC State [5] + 小枝紫褐色 FOC [2]。
     *  色值 0x8f4f5b = (143,79,91) = 工程映射（R>G>B 红紫平衡——嫩茎红紫
     *  端；hex 无权威源 → 工程端记档，定性 Verified [2][5]）。【字段 = 家族
     *  共性候选；色值 = 月季特有（三段谱嫩端定性 Verified 工程映射）】 */
    twigColor: 0x8f4f5b,
    /** 老干色（老枝/干**褐端**——「As the stem ages it turns … then brown」
     *  NC State [5] 三段谱老端。色值 0x7d6a5e = (125,106,94) = 工程映射
     *  （R>G>B 灰褐低饱和——老干褐端；hex 无权威源 → 工程端记档）。
     *  【字段 = 家族共性候选；色值 = 工程设定（三段谱老端定性 Verified [5]
     *  工程映射——Unknown hex 端记档）】 */
    oldStemColor: 0x7d6a5e,
  },

  /** 基干管拓扑（径向 6 / 环段 5——1.0–1.9m 档中细干近距圆度与面数预算的家族
   *  档：segs 5 与干长 ~1.4m 匹配〔vs nandina segs 5 @1.4m 同档 / hibiscus
   *  segs 6 @2.4m——体量同比〕）。【radial/segs = 结构计数类：槽间恒等】
   *  【工程设定（面数档）】；wander 0.03 = 直立主相干姿的族中位游走。 */
  stems: { radial: 6, segs: 5, wander: 0.03 },

  /** 四级枝拓扑（L1 → 末级 L4——**4 级链族默认**：「小枝粗壮」自由分枝无
   *  「少分枝」退化〔vs nandina 2 级短链——hibiscus 同构 4 级链〕；粗枝刚直
   *  → 细枝纷乱主次分级；**arch 逐级增强**（L1 0.16 斜出 → L4 0.28 末级外拱
   *  ——「枝条拱曲」的枝级梯度〔hibiscus 0.14→0.26 同构偏强一档——拱曲读向〕
   *  ；与干级 stemCurve 0.34 两段共构圆整丛拱语言）。radial/segs【结构计数
   *  类：槽间恒等】【工程设定（面数档）】；wander/arch 数值工程设定（方向
   *  Inferred P1/Bean's）。【wander/arch = 家族共性候选（连续）；值 = 工程
   *  设定】 */
  levels: [
    { radial: 5, segs: 4, wander: 0.05, arch: 0.16 },
    { radial: 4, segs: 3, wander: 0.07, arch: 0.2 },
    { radial: 3, segs: 2, wander: 0.1, arch: 0.24 },
    { radial: 3, segs: 2, wander: 0.13, arch: 0.28 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 ts 0.30 中下位分枝**——直立圆整密丛下段
   *  带〔族谱系：euonymus 0.14–0.18 近地面密丛 ↔ hibiscus 0.38 vase 上中位
   *  ↔ nandina 0.42 上部裸茎——本例中下位：直立丛生中下段分枝 + 密生地板
   *  0.44 共构圆整满丛下段〕；L1→L4 逐级 ts 中外段 + 末位 1.0 延伸延续枝
   *  ——外段新梢叶花位富集〔4–9 月连续花茬新梢层〕）。【ts = 结构计数类：
   *  槽间恒等】【工程设定（采样计划——株型定性 Verified + 分布工程）】；
   *  **phaseStep = 黄金角 ≈ 137.5° 互生螺旋步进**——蔷薇属「叶互生」FRPS
   *  属级 [3] + NC State Alternate [5] 的级内方位律（pittosporum → nandina
   *  → hibiscus 后**互生第四成员**；逐级螺旋相位 + 簇内卡候选方位〔互生复叶
   *  列〕同律归 3a 确定性实现零 rng）。【phaseStep = 家族共性候选（互生螺旋
   *  步进锚——第四消费）】 */
  childPlan: [
    { ts: [0.3, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.42, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.4, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.44, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
  ],
};

/**
 * 月季 preset 色锚冻结表（**三处同源色锚对账导出——冻结接口：派遣简报冻结
 * 命名与键，不得单侧改值；色锚单源在本 profile**〔micromalus/viburnum/nandina/
 * hibiscus DAG 先例——3b 材质配方（叶绿锚 / 花色谱统计谱四端点 / 蕊黄 / 皮
 * 三段谱）/ 3c CROWN_PRESETS 双行（crownBlossom + crownFoliage）/ 注册面 meta
 * swatch 全部从本导出 import 消费，注册面零手写十六进制**；实测涌现需回调时
 * 报回主代理对账后改——**本 Step 派遣简报冻结**）。数值依据 Spec §5.1–§5.3
 * （叶上面暗绿常带光泽 FRPS 主锚 / 花谱红-粉红-白稀 + 紫端四端点 Verified
 * [1][2]——红主读向「月月红」名锚 / 中央黄蕊群 P2 双问 / 皮三段谱嫩红紫→
 * 绿→褐 NC State [5]）。
 */
export interface RosaPresetColorAnchors {
  /** 叶上面暗绿常带光泽 #2f5a37（default/foliage 共用叶冠底色——「上面暗绿
   *  色，常带光泽」FRPS [1]；(47,90,55)——G−R = 43 深绿主锚 + 光泽归 3b 高光
   *  位；**同绿对教训锁：≠ euonymus 0x356844 / ≠ osmanthus 0x38683a / ≠
   *  pittosporum 0x31623e / ≠ viburnum 0x2e5e40 / ≠ nandina 0x2c5a4c / ≠
   *  hibiscus 0x3a6344 逐位**） */
  leaf: number;
  /** 新叶红紫 #83414e（newLeaf——"Young leaves are reddish purple" NC State
   *  [5] + P1 照片双问；(131,65,78)——3b 卡级键控 15% 端〔合并对账上栽：
   *  3b 首版表独有键，P1 照片背书保留 3b 值〕） */
  newLeaf: number;
  /** 花谱红端 #c03040（**主读向**——「花瓣重瓣至半重瓣，红色、粉红色至白色」
   *  FRPS 红首列 + 「月月红」名锚 + var. spontanea 单瓣红原始种端；(192,48,64)
   *  ——高饱和深红端；default 谱主位〔3b aLeafRand 统计谱消费〕） */
  flowerRed: number;
  /** 花谱粉红端 #efa8b8（「粉红色」FRPS [1]——(239,168,184) 低饱和粉） */
  flowerPink: number;
  /** 花谱白端（稀）#f6f3ee（「至白色」FRPS [1]——(246,243,238) 近白暖调；
   *  Spec「白稀」——谱内低频端） */
  flowerWhite: number;
  /** 花谱紫端 #93487b（FOC「red, pink, white, or purple」purple + var.
   *  semperflorens「深红色或深紫色」[1][2]——(147,72,123) 红紫调端：B>G 且
   *  B/G 通道比四端最大〔蓝对绿优势的紫调主相——vs 红端纯红 B<G 半档〕） */
  flowerPurple: number;
  /** 中央蕊群黄 #e6c34d（P2 双问「中央黄蕊群」——半重瓣型蕊心残存读向〔裁定
   *  1〕；(230,195,77) 明黄——3b 花卡 SDF 蕊心域色消费） */
  stamen: number;
  /** 皮三段谱嫩端红紫 #8f4f5b（profile stemMaterial.twigColor 单源再导出——
   *  DAG 上游 = 槽 profile；NC State「reddish purple」嫩茎端 [5]） */
  stemYoung: number;
  /** 皮三段谱中段绿 #5e7a4c（「turns from purple to green then brown」中段
   *  绿 [5]——**第三段色：profile 两字段外归本表承载**（契约 stemMaterial
   *  两色结构 = 谱系两端；段点阈值归 3b）；(94,122,76) 灰绿） */
  stemGreen: number;
  /** 皮三段谱老端褐 #7d6a5e（profile stemMaterial.oldStemColor 单源再导出
   *  ——同上；NC State 褐端 [5]） */
  stemBrown: number;
  /** 连续盛花远距混相冠色 #a05855（crownBlossom——红主读向花 × 暗绿叶的远距
   *  混相端 (160,88,85)——R 通道主相红调；3c CROWN_PRESETS default 行消费面，
   *  材质 GLSL 零消费） */
  crownBlossom: number;
  /** 无花绿叶远距冠色 #40704a（crownFoliage——foliage 卡叶冠远距读向端
   *  (64,112,74)——叶绿锚的远距提亮派生；3c CROWN_PRESETS foliage 行消费面
   *  ——**本资产新增键**：双卡 default 盛花 ∥ foliage 无花的冠色双行需求
   *  〔hibiscus 单 crownBlossom 键的卡序反转第二例扩展〕） */
  crownFoliage: number;
  /** 小枝红紫端 #8f4f5b（profile stemMaterial.twigColor 单源再导出——DAG
   *  上游 = 槽 profile；与 stemYoung 同值同源） */
  twig: number;
  /** 老干褐端 #7d6a5e（profile stemMaterial.oldStemColor 单源再导出——同上；
   *  与 stemBrown 同值同源） */
  oldStem: number;
}

/** 月季 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch /
 *  3c 冠色行全部经本表；twig/oldStem/stemYoung/stemBrown = 槽 profile
 *  stemMaterial 单源再导出〔DAG 上游 = ROSA_SLOT0_PROFILE.stemMaterial——
 *  族先例两色字段在 profile 的组织同构 + 三段谱第三段 stemGreen 表内单源〕） */
export const ROSA_PRESET_COLOR_ANCHORS: RosaPresetColorAnchors = {
  leaf: 0x2f5a37,
  newLeaf: 0x83414e,
  flowerRed: 0xc03040,
  flowerPink: 0xefa8b8,
  flowerWhite: 0xf6f3ee,
  flowerPurple: 0x93487b,
  stamen: 0xe6c34d,
  stemYoung: ROSA_SLOT0_PROFILE.stemMaterial.twigColor,
  stemGreen: 0x5e7a4c,
  stemBrown: ROSA_SLOT0_PROFILE.stemMaterial.oldStemColor,
  crownBlossom: 0xa05855,
  crownFoliage: 0x40704a,
  twig: ROSA_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: ROSA_SLOT0_PROFILE.stemMaterial.oldStemColor,
};

/**
 * slot-1 直立窄端组合（009.3 差量语法——沿家族先例）：**冠形轴窄端**——0.90
 * （本资产裁定谱 [0.90, 1.25] 下界——直立主相极端端〔直立灌木 upright 三源
 * 谱的直立个体〕）。组合：冠幅比降至谱下界（0.90）+ 冠顶偏置正（0.08 顶密
 * ——直立纵域）+ 丛心升（0.56——叶幕更高置）+ 干群最直立（stemLean 3–8°：
 * min 3 / span 5——直立丛生谱的直立端〔nandina 2–6° 同段〕）+ 外拱减弱
 * （stemCurve 0.26——基 0.34 的收档）+ 体量域微下移（直立端垂直效率补偿）。
 */
const ROSA_SLOT1_PROFILE: ShrubShapeProfile = {
  ...ROSA_SLOT0_PROFILE,
  /** 体量域：直立端**下移补偿**（直立干群垂直效率高 → 涌现偏高补偿预收——域
   *  中值 ≈1.48 拉回；探针回调——hibiscus/nandina 同型）。【月季特有（冠形轴
   *  槽内展开——探针回调）】 */
  heightDomain: [1.42, 0.12],
  envelopeWidthRatio: 0.9,
  envelopeTopBias: 0.08,
  clumpCenterHeight: 0.56,
  stemLeanMin: 3,
  stemLeanSpan: 5,
  stemCurve: 0.26,
};

/**
 * slot-2 开展宽端组合（009.3 差量语法）：**冠形轴宽端**——1.25（本资产裁定谱
 * [0.90, 1.25] 上界——开展散丛极端个体；**微越族工程带 [0.74, 1.22] 上界
 * 1.22 = 槽级记档**归族门〔w/h 第六数据点宽端谱补全——裁定 7〕，族内首例
 * 配置面越带上端槽）。组合：冠幅比顶（1.25 记档端）+ 冠顶偏置转负（−0.02
 * 顶平叶幕下压）+ 丛心降（0.48——开展叶幕下置）+ 干群斜出（stemLean 9–18°：
 * min 9 / span 9——开展散丛端〔hibiscus 5–14° 同段之上——宽幅端个体谱〕）
 * + 外拱（stemCurve 0.40 开张拱——「枝条拱曲」开展个体端，基 0.34 加深）
 * + 体量域微降（开展端偏矮——域中值
 * ≈1.46）。
 */
const ROSA_SLOT2_PROFILE: ShrubShapeProfile = {
  ...ROSA_SLOT0_PROFILE,
  /** 体量域：开展端微降（开展冠涌现偏矮补偿——域中值 ≈1.46；min 1.40 ≥ 消费
   *  主档下界 1.0）。【月季特有（冠形轴槽内展开）】 */
  heightDomain: [1.4, 0.12],
  envelopeWidthRatio: 1.25,
  envelopeTopBias: -0.02,
  clumpCenterHeight: 0.48,
  stemLeanMin: 9,
  stemLeanSpan: 9,
  stemCurve: 0.4,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧（消费态
 * 丛株多干质心偏移读向 Inferred——沿家族先例机制）。基盘多干下偏侧相干性由
 * **stemRank 势差** 承载——rank0 ×1.34 / 弱势 ×0.82（主导比 ≈1.6 偏丛读向；
 * hibiscus ×1.36/×0.79 同量级带）。组合：clumpAsymmetry 0.44（方位散布加大）
 * + rank 首位比 ×1.34（vs slot-0 ×1.12）+ 起径同向（×1.06）+ 冠幅比 0.92
 * 容纳域。其余维度贴标准（偏丛 = 方位维差异）。
 */
const ROSA_SLOT3_PROFILE: ShrubShapeProfile = {
  ...ROSA_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 0.92,
  /** 偏丛端 rank 谱：首干 ×1.34 主导（主侧）+ 对侧干 0.82–1.02 展宽带（主导比
   *  1.34/0.82 ≈ 1.6 偏丛读向——先例同构量级带）。【值 = 工程设定（偏丛量级
   *  带内）】 */
  stemRankLength: [1.34, 1.02, 0.95, 0.88, 0.82],
  stemRankRadius: [1.06, 1.0, 0.96, 0.93, 0.9],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——消费主档带内展开）：**小体量
 * 个体 ≈1.07m**（消费主档 [1.0, 2.0] 下段——年轻/新栽丛个体量级；比 slot-0
 * 1.5m 矮 0.43m、域 [1.02, 1.12] ⊆ 消费主档〔下界 1.02 > 1.0 带界内〕）。
 * 组合：heightDomain ≈1.07（体量轴主体——连续形态参数非结构计数，结构/rng
 * 恒等不破）+ 冠幅比升（1.02 幼丛宽比更显）+ 丛心降（0.50 幼丛叶幕偏低）+
 * 密生地板升（0.48 幼丛叶幕下缘更低——苗态叶位下移）+ 干外拱微升（0.36
 * 幼丛开散——基 0.34 微升）。其余贴标准（小体量 = 尺度维差异非形态维）。
 */
const ROSA_SLOT4_PROFILE: ShrubShapeProfile = {
  ...ROSA_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈1.07m（消费主档下段；**上下限均在消费主档 [1.0, 2.0]
   *  内**）。【月季特有（消费态体量域槽内展开）】 */
  heightDomain: [1.02, 0.1],
  envelopeWidthRatio: 1.02,
  clumpCenterHeight: 0.5,
  branchDensityFloor: 0.48,
  stemCurve: 0.36,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈1.82m**（消费主档
 * 上段——FRPS 2m 上端 + NC State 6–8ft（1.8–2.4m）栽培老株语境带内下段；域
 * [1.70, 1.94] ⊆ 消费主档 [1.0, 2.0]——**上限 1.94 + 涌现余量 ≈1.99 ⊆ 2.0
 * 带界**〔探针对锚〕）。组合：heightDomain ≈1.82 + 冠幅比收（0.92 大丛高宽
 * 比收窄〔等宽主锚内偏窄端〕）+ 丛心升（0.54 大丛叶幕上移）+ 干群微展
 * （stemLean 6–13°：min 6 / span 7——大丛展幅）+ 密生地板微收（0.40 大丛
 * 下段通透带更长）+ 预算位承接（keep 收口 + 通道放大——大体量干径/卡尺度
 * 同比）。
 */
const ROSA_SLOT5_PROFILE: ShrubShapeProfile = {
  ...ROSA_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈1.82m（消费主档上段——上限 1.94 + 涌现余量 ⊆ 2.0 带界
   *  不越〔探针对锚〕）。【月季特有（消费态体量域槽内展开）】 */
  heightDomain: [1.7, 0.24],
  envelopeWidthRatio: 0.92,
  clumpCenterHeight: 0.54,
  stemLeanMin: 6,
  stemLeanSpan: 7,
  branchDensityFloor: 0.4,
  /** 预算位承接（**预算位非疏密身份轴**）：大体量槽同拓扑簇间距拉开 → 簇级
   *  抑制更少触发 → 候选基数结构性偏高 → keep 0.90→0.88 收口（族先例 slot-5
   *  同法；结构性上限 7690 余量内预防性收口——探针复核回档）。通道半径放大
   *  的预算承接（0.06→0.07）：大体量档干径随树高放大 + 卡尺度同比 → 通道净空
   *  同比放大（族先例 slot-5 同法）。 */
  cardKeepRatio: 0.88,
  channelRadius: 0.07,
};

/**
 * slot-6 疏朗端组合（009.3 差量语法——疏密轴疏端）：密丛定性带（0.92 密生带）
 * 的疏透个体（盛花期的叶幕透光个体——内膛间隙加深 + 枝梢花簇更外显）。组合：
 * canopyDensity 0.80 + 壳带薄（shellStart 0.48）+ 芯层下探（coreStart 0.17 /
 * coreFloor 0.04——内膛最透〔slot-0 基 0.20/0.08 的疏端相对覆写〕）+ 密生
 * 地板收（0.36——下段通透带更长）+ 簇抑制升（0.14 疏簇更散〔基线 0.12 的
 * 相对覆写〕）+ 簇位更外移（0.44/0.50——新梢位更外段）+ 存活收
 * （cardKeepRatio 0.86——疏端透隙最深）+ 丛形微散（asymmetry 0.38）。
 */
const ROSA_SLOT6_PROFILE: ShrubShapeProfile = {
  ...ROSA_SLOT0_PROFILE,
  canopyDensity: 0.8,
  envelopeShellStart: 0.48,
  envelopeCoreStart: 0.17,
  envelopeCoreFloor: 0.04,
  branchDensityFloor: 0.36,
  clusterMinSeparation: 0.14,
  clusterInnerStartL3: 0.44,
  clusterInnerStartL4: 0.5,
  cardKeepRatio: 0.86,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满端组合（009.3 差量语法——疏密轴密端）：密叶幕端——密丛定性带的
 * 密实个体（「各地普遍栽培」密植树相的自然态密端——连续盛花满树最密读向）。
 * 组合：canopyDensity 0.95 + 壳带厚（shellStart 0.38）+ 芯层抬升（coreStart
 * 0.22 / coreFloor 0.11 叶幕内密〔slot-0 基 0.20/0.08 的密端相对覆写〕）+
 * 密生地板升（0.48 叶幕下缘下移——密丛身份跨槽稳定）+ 簇抑制收（0.10 密簇
 * 〔基线 0.12 的相对覆写〕）+ 簇位内移（0.32/0.38 叶幕内段加密）+ 存活升
 * （cardKeepRatio 0.92——密端结构位候选富集，结构性上限 7690 带内收口——
 * 探针复核）+ 丛形规整（asymmetry 0.30）。
 */
const ROSA_SLOT7_PROFILE: ShrubShapeProfile = {
  ...ROSA_SLOT0_PROFILE,
  canopyDensity: 0.95,
  envelopeShellStart: 0.38,
  envelopeCoreStart: 0.22,
  envelopeCoreFloor: 0.11,
  branchDensityFloor: 0.48,
  clusterMinSeparation: 0.1,
  clusterInnerStartL3: 0.32,
  clusterInnerStartL4: 0.38,
  cardKeepRatio: 0.92,
  clumpAsymmetry: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以 slot-0
 * 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。8 槽主轴覆盖
 * （Step 1 裁定 7——**体量 × 冠形 × 密度 × 偏丛**四差异轴，消费主档 1.0–2.0m +
 * w/h [0.90, 1.25]）：体量带 ≈1.07–1.82m ⊆ 消费主档 [1.0, 2.0]（slot-4 小
 * 体量 ≈1.07 / slot-0 锚 1.5 / slot-5 大体量 ≈1.82——**干数轴 4–6 不进槽差异**
 * 〔结构计数类跨槽恒等取 5 中位〕）× 冠形带 ⊆ 本资产裁定谱 [0.90, 1.25]
 * （slot-0 0.98 / slot-1 直立窄端 0.90 谱下界 / slot-2 开展端 1.25 谱上界
 * ——**微越族工程带 [0.74, 1.22] 上界 1.22 = 槽级记档**〔仅 slot-2 一槽，
 * 归族门 w/h 第六数据点——裁定 7〕）× 密度端（slot-6/7 疏密 0.80–0.95 密丛
 * 带）× 偏丛（slot-3 rank 势差）。**结构计数类**（basalStemCount /
 * stems·levels radial·segs / childPlan / clustersL3·L4 / clusterLeavesL3·L4 /
 * stemRank 数组长度）与**叶身份类**（复叶卡尺寸 / 长宽比域 / stemMaterial）
 * 由差量展开继承**逐位恒等**（皮面数恒等 2650 与 rng 消费次数恒等的结构性
 * 保证）；槽差异全部落连续形态参数；**双卡分源位不在槽 profile**（preset 维
 * ——ROSA_CARD_PRESETS 槽外恒定）。morphSeed 路由见 assets/asset_shrub_rosa.
 * asset（收尾 Step 交付）。
 */
export const ROSA_SHAPE_PROFILES: ShrubShapeProfile[] = [
  ROSA_SLOT0_PROFILE,
  ROSA_SLOT1_PROFILE,
  ROSA_SLOT2_PROFILE,
  ROSA_SLOT3_PROFILE,
  ROSA_SLOT4_PROFILE,
  ROSA_SLOT5_PROFILE,
  ROSA_SLOT6_PROFILE,
  ROSA_SLOT7_PROFILE,
];
