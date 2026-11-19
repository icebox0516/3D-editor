/**
 * runtime/procedural/tree/camellia/camelliaShapeProfile —— 山茶 shapeProfile
 * 数值面（T014.8 Step 2，灌木家族契约**第八实例化 = 定稿后第六纯消费成员**
 * ——契约 = ../shrub/shrubShapeProfile（ShrubShapeProfile 定稿 2026-10-05；
 * 本文件**零字段增删/改名/类型变化纯消费**——51/51 逐字段消费复核（9 接口 51
 * 声明属性：槽 profile 侧 46 + preset 维 5；014.2 定稿消费复核 + 014.3–014.7
 * 纯消费五例后 **本例 = 稳定性第七轮验证续证**）；若现字段缺口即停手报主代理
 * 走 D31.2，不静默改契约。**本例结论：零缺口**——多干丛发射 4 级链（rosa/
 * hibiscus/rhododendron 同构）+ 互生单叶中大卡（hibiscus/rosa/rhododendron
 * 互生先例后又一例）+ **贴枝近无梗朵级大花卡**（挂点第三式：花骑枝侧贴生
 * ——vs rosa 集生簇有梗/杜鹃顶生簇；外冠壳路由门消费第二例沿杜鹃实现读）
 * + 枝龄两段门控弱色差第八式（嫩紫褐 ↔ 老灰褐暗端——FOC 双端直证）全为
 * 契约内参数位。**灌木族第八成员**（族内**观花子域第四例** + **山茶科
 * Theaceae 灌木首例**〔第八科〕+ **冬春花轴首例**〔花期 1–3(–4) 月〕+
 * **常绿朵级大花首例** + **族内最大花档**〔花径 6–10cm ⊃ hibiscus 5.2–5.9
 * 上探〕+ 卡序 default 盛花 ∥ foliage 纯消费第二例）。
 *
 * 职责：山茶 *Camellia japonica* L.（山茶科山茶属 subg. Camellia——常绿灌木
 * 或小乔木）枝干 / 包络 / 叶簇与贴枝花位参数的**数值面**。全部数值依据
 * docs/research/camellia-reference.md（**Spec Version 1.0**，2026-10-13
 * 落盘——开工校验一致）山茶自己的现实事实重定；逐字段三标注之一 +
 * Evidence Status 同族先例组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（014.8 任务书待裁决位，2026-10-13——执行
 *    依据不再复议）──
 *   花建账 = 贴枝近无梗朵级大花卡（裁定 1：三判据全过——中国传统名花 + NC
 *   State Showy 双源 / 冬春 1–3(–4) 月身份季 FOC "Fl. Jan-Mar" 直句 / 族内
 *   最大花档 6–10cm + 近无梗贴枝 + 苞萼两轮宿存 + 蕊连杯多重无先例）；**花
 *   径 6–10cm ⊂ 卡宽 0.06–0.10 近 1:1**（朵级真比例第四例上端——hibiscus
 *   5.2–5.9 后上探，@M14 朵级 8–12px 可辨）；**单瓣 6(±1) 瓣**（FOC
 *   "Petals 6 or 7" + 照片双问多数 6——朵级 SDF cos6θ 结构归 3b 材质，几何
 *   只给卡位与 u 契约）；**重瓣品种群 26,000+ 域外记档**（presets 主锚原种
 *   ——persica 全重瓣先例不继承）；**贴枝近无梗挂点第三式**（裁定 3：腋生
 *   /近顶 单生或成对 "solitary or paired, subsessile" FOC 三源直证——花
 *   骑枝侧贴生、花面法线沿枝切向外倾；朵位 posHash 零 rng）；**外冠壳路由
 *   门消费第二例**（FLOWER_SHELL_Q=0.72 沿杜鹃 rhododendronGeometry 实现
 *   读——末级 L4 壳外带簇位挂花、冠内深位簇恒叶、实际叶幕包络投影花位
 *   〔净空 + 环散布沿杜鹃法〕）；**卡序 = default 盛花 ∥ foliage 无花**
 *   （裁定 2：观花子域惯例第四例——纯消费第二例；疏花大朵读向「满树疏花
 *   大朵」vs 杜鹃满丛密花）；互生单叶中大卡（裁定 4：椭圆 5–10.5 × 2.5–6cm
 *   + **细锯齿 serrulate 齿语第四档**〔euonymus 钝齿/hibiscus 不整齐齿/
 *   rosa 锐锯齿后——最细匀档，SDF 载波归 3b〕+ 先端短渐尖（谱系第五位回环）
 *   + 上面深绿光亮/下面淡绿二面性〔背面弱表达记档〕+ **K = 8 按叶幅负调**
 *   〔viburnum K8 大叶对位——中大叶 K 小〕）；果不建模第九例（裁定 5——
 *   无观果权威句 + @M14 亚像素 + 花身份主导）；皮不立号 + 枝龄门控第八式
 *   弱色差（裁定 6：当年生紫褐 FOC 直证 ↔ 老枝灰褐/暗褐——**两段弱色差**
 *   无中段）；常绿记档不建 winter 卡（裁定 7——族内第五次同处置）；体量
 *   = 8 槽 ⊆ [1.5, 4.0]m + M14 中大档第二例观花（裁定 8：主域中值 ~2.5m
 *   ×5.2 ≈ 13m；VIEW_TARGET_Y 丛心中点；**多干倾向骨架**〔照片公园株多干
 *   密圆冠主形——多干丛发射主语言；野生乔木形单干为 slot 轴高端的连续侧
 *   表达（直立高窄槽），干数轴槽间展开属契约缺口候选归族门——本例干数恒
 *   6〕）；花色四端点统计谱红主读向（裁定 9：红主「山茶」名锚 FRPS「红色」
 *   + FOC "rose or white" + NC State "white to all shades of pink and red"
 *   全谱——色锚冻结表第四例）；契约零改动纯消费第六例预期 + registry 单行
 *   轻轨（裁定 10——本文件执行，零 D31.2）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花 ∥ foliage 无花——3a 几何消费
 *    纪律，模块级承诺；机制承 014.1 双包络 / 014.2–014.7 双卡分源同法
 *    第八例）──
 *   ① 骨架 / 干 / 枝 / 簇位 / 叶位 / 花位候选生成**全程不读 preset**——两卡
 *      源逐位同流（同 seed 同骨架：皮组 X/Z 逐位相等——测试锁；**皮面跨卡
 *      恒等 4572**——bark 不读 preset 的结构性保证）；② 每簇位卡候选 K =
 *      clusterLeavesL3/L4 = 16（结构计数类：槽间恒等**且卡源间恒等**——K 不
 *      进卡分源表 = 恒等的结构性保证，schema 封闭无结构计数字段），每候选
 *      固定消费 16 次 + 通透 roll 每候选无条件 1 次；**贴枝花位派生零 rng**
 *      （朵人口 n ∈ {1,2}〔「solitary or paired」FOC 单生/成对二值工程分布〕
 *      / 朵位环方位 / 外倾谱全为 posHash 确定性散列）；**花位段 = 候选序末
 *      n 位**（flowerBase = K−n：n=1 → {K−1} / n=2 → {K−2,K−1}）：**末位
 *      j=K−1=15 ⊂ Mid 掩码 j%3<1 集 {0,3,6,9,12,15} ⇒ 每入门簇 ≥1 朵 Mid
 *      存活 = 花身份 Mid 延续的结构位**（nandina K3 / hibiscus K9 / rosa K7 /
 *      rhododendron K9-末 n 位同判例第五例——末位掩码安全位设计）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      default = **末两级 L3+L4 冠壳外带门簇**（level ≥ lastLevel−1 && q ≥
 *      0.72——沿杜鹃校准终值；R2 观花身份强化开 L3 门）候选**末 n 位**（n =
 *      posHash ∈ {1,2}）→ 贴枝
 *      朵级大花卡（v∈[3.0,5.95] 花域）；其余候选全部互生单叶卡（**盛花叶
 *      共存可辨**——hab1 花覆外冠六至七成 + 叶共存，伴生叶零减载）；foliage
 *      = 恒全互生单叶卡（花路由结构性关闭）⇒ 同槽两卡源 rng 消费次数逐位
 *      恒等；对账不变量：foliage.leafCards = default.leafCards +
 *      default.flowerCards（同存活集 + 路由零 rng 的守恒）。**包络恒
 *      natural**（两卡均 envelopeType='natural'——花相类 preset 经卡内容
 *      分源不改包络，消费实证第七例；无 clipped 卡〔消费形制 = 公园/林地
 *      自然密圆冠——绿篱修剪态归散布线〕）；shearedSurface 两态零占位
 *      （专路不实现）。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/
 *    camelliaShapeSlots.test.ts 逐项断言锚数据〔参数面自检：模块头摘要 vs
 *    数据行一致性 + 拓扑展开，拦截笔误类缺陷——012.1 childPlan 笔误实证〕；
 *    **3a 密度修复轮拓扑 = 首过渡三挂点版**〔ts [0.18, 0.58, 1.0]——干中段
 *    y1.0–1.5 冠中补充分枝位填「长裸枝」根因；枝级/簇位/候选/皮面全表随
 *    三挂点重锁〕）──
 *   基干 = 6 干（多干倾向 Spec 照片双问公园株多干密圆冠主形——干数绝对档
 *   志书零句 Unknown → **工程定档 6**〔密圆冠多干读向 + 预算位；rhododendron
 *   /hibiscus 6 干同档先例〕）→ 枝级展开 [6, 18, 36, 72, 144]（childPlan
 *   3/2/2/2 叉〔**首过渡 3 叉**——冠中加密；各含末位 1.0 延伸延续枝〕
 *   ——4 级链族默认 + 首过渡冠中加密）；
 *   簇位 = L3 72×3 + L4 144×3 = **648**（末两级挂簇——L3 次级/L4 末级）；
 *   卡候选 = 648 × K(=16) = **10368**（双卡分源共用；K = 16 互生单叶列卡
 *   ——真叶 5–10.5cm 单叶沿枝互生节距 × 卡长 ⇒ 数节/卡长，每簇 16 候选 =
 *   叶列节位合并的质量单元〔R2 密度修复轮 8→16 加密——LLC 叶幕 1.15→2.85 层
 *   对齐杜鹃量级；viburnum K8 大叶对位的加密档〕；**花位段末 n 位 j=K−1 ⊂
 *   Mid 掩码 j%3<1 集 = Mid 掩码延续的结构位**）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×5×2 + L1 18×5×4×2 + L2 36×4×3×2 +
 *   L3 72×3×2×2 + L4 144×3×2×2 = **4572**；
 *   High 实面 = 皮 4572 + 通透存活卡 × 2（候选 10368 经通透 roll——8 槽实测
 *   10562–14810 ⊆ 灌木带 ≤ 20000；roll 前候选全存活上限 25308 非实面口径
 *   ——密度场结构性剔除 ~40% 恒在，带合规以基线 JSON 全表实测锁）。
 *
 * ── LOD 候选带与预算带第八数据点预记（lod-spec §5.2 灌木行——High ≤ 20000
 *    / Mid 2500–5000 / Low 800–1600；实测锁定归 3a 探针回填）──
 *   先验起点 = 基线 rhododendron/hibiscus 行带（同构型——朵级花卡 + 单叶
 *   中卡 + 多干密丛 + M14 中大档观花对位）；本例差异 = 花卡宽 0.06–0.10
 *   （约 1.7× rhododendron 花卡——**族内最大花档**）但花人口 {1,2}/簇
 *   （vs 杜鹃 {2..6}——疏花大朵 vs 满丛密花），叶卡 K16 加密后同带——实测落带
 *   （密丛带）；越带报回主代理不自行调带（bandPolicy 提案归本 Step 实测）。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——第八成员：从族工程基线
 *    rhododendron 行带起步〔同构型：朵级花卡 + 单叶中卡 + 多干密丛〕+ 簇
 *    尺度换算纪律 precedents/shrub.md）──
 *   密度基调 = **密圆冠密丛**（常绿 + 照片公园株「dense rounded canopy」
 *   双问）→ canopyDensity **0.92**（密生带中位；疏密差异归槽 6/7 显式
 *   覆写 0.80/0.95）；cardKeepRatio **0.90**（族先例带）；
 *   clusterMinSeparation **0.12**（簇尺度换算纪律：簇 nominal 半径
 *   0.04–0.07 ≈ euonymus 有效档 2–3× 的中卡换算档〔rhododendron 0.12
 *   同值——中卡档同构型直接承接〕）；channelRadius **0.055**（多干 Ø
 *   1.2–2.6cm 干径 + 中卡半宽 0.015–0.025 的折衷）+
 *   channelLengthRatio 0.30（下段保护——密生中位）。互生单叶卡尺度 =
 *   真叶**幅宽 2.5–6cm × 互生列节位合并系数**的配对推断带 → **卡宽
 *   0.03–0.05**（中卡档：rhododendron 同值〔幅宽端近 1:1——革质大叶单叶
 *   出面〕）+ **长宽比 1.7–2.1**（真叶 5–10.5 ÷ 2.5–6cm 独立域的配对推断
 *   带中段——阔椭圆/椭圆纵长主形；卡长 0.051–0.105 ⊇ 真叶长轴主段）
 *   ；卡内阔椭圆轮廓 + 细锯齿 serrulate 载波 + 先端短渐尖 + 上面深绿光亮
 *   /下面淡绿二面性 + 革质高光低透归 3b SDF 内部。实测偏差 3a 探针回调
 *   记档（涌现值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（志书零句——「多干密圆冠」照片双问 Verified →
 *   **工程定档 6**〔密圆冠多干读向 + 预算位〕）；分枝角绝对值（全源零句
 *   ——「密圆冠/多干乔木形枝上伸」定性 → 工程定档 stemLean 6–13° 密圆冠
 *   谱〔探针回调〕）；单生/成对配比（FOC "solitary or paired" 无频谱 →
 *   工程二值分布 P(1)≈0.55 / P(2)≈0.45）；花各色型配比（红主/玫红/粉/白
 *   四端点 Verified 无配比——3b aLeafRand 统计谱消费）；紫褐/灰褐端具体
 *   色值（定性 FOC/NC State 双源无 hex → 工程端记档〔弱色差档〕）。不建模：
 *   果（裁定 5 三判据否决第九例——蒴果 2.5–4.5cm 无观果权威句 + @M14 亚像
 *   素 + 花身份主导）；重瓣品种群卡（裁定 1/9——26,000+ 品种群域外记档，
 *   presets 主锚原种单瓣）；winter 卡（裁定 7——常绿记档非身份级色征，季
 *   相卡位归族门/Style 线）；朵级开谢时相（盛花统计态零承诺，裁定 2）；
 *   绿篱修剪态（clipped 消费语义归散布线）；苞萼两轮宿存细构（近景弱表达
 *   归 3b 蕾相/朵基弱表达位，几何零建模）。
 *
 * 边界：山茶资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享
 *      rng 恒等〕+ slot→profile 路由，见 assets/asset_shrub_camellia.asset，
 *      收尾 Step 交付）；**三域卡组 v 域（单叶卡 [0,2.97] ∥ 花卡 [3.0,5.95]
 *      ∥ 皮 [6.0,6.97]——阈值 3.0/6.0 沿族规范）与花卡宽单源
 *      CAMELLIA_FLOWER_CARD_W_MID 由 3a 几何导出、参数面不越界**；M14 主机
 *      位档（族内第九档——2.5m×5.2 ≈ 13m，VIEW_TARGET_Y ≈ 1.25 丛心中点）
 *      归 3c；比率字段以 heightDomain 涌现树高为基；角度字段以度存、弧度算
 *      （childPlan.phaseStep 弧度口径）；颜色字段为 sRGB hex（0xRRGGBB），
 *      3b 材质负责工作色域转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双卡分源键（014.8 待裁决位 2——**卡序 default = 盛花 ∥ foliage 纯
 *  消费第二例**：default = 盛花疏花大朵身份卡（冬春 1–3(–4) 月身份季
 *  ——hab1 花覆外冠六至七成 + 叶共存可辨，观花资产 default 即身份卡〔散布
 *  链恒 default〕）∥ foliage = 无花绿叶态（T024 'foliage' id 域消费者
 *  ——hibiscus/rosa/rhododendron 后第四例）；命名沿 yedoensis/…/
 *  rhododendron presetSplitsGeometry 先例。无 clipped 卡、无变体卡（裁定
 *  6/9/7）。 */
export type CamelliaCardPresetId = 'default' | 'foliage';

/** 互生螺旋方位步进（黄金角 ≈ 137.5°——山茶「叶互生」FOC 种句 "Petiole …
 *  leaf blade … " 叶序读向 + 照片互生列判读；族内互生又一成员（pittosporum
 *  → nandina → hibiscus → rosa → rhododendron 后）。3a 确定性消费零 rng；
 *  簇内卡候选方位语言（互生单叶列——单侧螺旋序列）同律归 3a。 */
const PHYLLOTAXIS_PHASE_STEP = Math.PI * (3 - Math.sqrt(5));

/**
 * 双卡分源切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双卡源 rng 消费恒等的
 * 结构性保证，见模块头设计 ①②③；测试锁 schema 封闭）。**两卡源包络恒
 * natural**：花相卡经卡内容分源不改包络（花卡人口增删〔default〕与叶冠
 * 〔两卡同绿〕挂同一多干密圆冠发射骨架——包络参考系 = 槽 profile 的
 * envelope* 字段组不变）；shearedSurface 两态零占位（专路不实现——契约
 * doc 泛化句消费实证第七例）。
 */
export const CAMELLIA_CARD_PRESETS: Record<CamelliaCardPresetId, ShrubEnvelopeSwitch> = {
  /** default = 盛花疏花大朵身份卡（卡序惯例纯消费第二例）；贴枝朵级大花卡
   *  人口 = 末级 L4 冠壳外带门簇候选末位段 n 位路由（n ∈ {1,2} posHash 零
   *  rng），3a；花色谱红主/玫红/粉/白统计谱 + 黄蕊群归 3b 键控——色锚
   *  CAMELLIA_PRESET_COLOR_ANCHORS。 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** foliage = 无花绿叶态（T024 'foliage' id 域——非盛花读向的绿叶冠；花路由
   *  结构性关闭〔恒全互生单叶卡〕）。包络与 default 逐字段相同（卡内容分源
   *  ——零包络差异）。 */
  foliage: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**公园/林地中龄多干密圆冠常绿丛盛花个体**
 * ——树高锚 **2.5m**（体量工程主域 [1.5, 4.0]m〔FOC 1.5–6(–11) + Bean's
 * 9–12m 野生 + NC State 3–4m 庭院 + 照片公园株 1.5–2.5m 多源交集——裁定 8〕
 * 中位段）、**多干密圆冠包络**（照片双问「dense rounded canopy」——干数
 * 工程定档 6；w/h **1.00** ⊂ 本资产裁定谱 [0.88, 1.12] ⊆ 族工程带
 * [0.74, 1.22]〔密圆冠 ~1:1 主锚〕）、密丛 0.92、**互生单叶中大卡**（黄金角
 * 步进 + K8 单侧螺旋序列——沿枝全枝散生读向中段挂点）+ **贴枝朵级大花卡**
 * （末级 L4 冠壳外带门簇 单生或成对 贴枝外倾）。结构计数类（basalStemCount
 * / stems·levels radial·segs / childPlan / 簇位数 / K / stemRank 数组长度）
 * 与叶身份类（单叶卡尺寸 / 长宽比域 / 枝干色组）全槽恒等；槽差异全部落
 * 连续形态参数。
 */
export const CAMELLIA_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **2.5m**（体量工程主域 [1.5, 4.0]
   *  〔裁定 8——FOC/Bean's/NC State/照片四源交集〕中位段；全槽域 ⊆
   *  [1.5, 4.0]。**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值（M14
   *  档体量摆幅档归 3b）。【体量域机制 = 家族共性候选；域锚 = 山茶特有
   *  （体量主域中位段工程映射——Verified 带内）】 */
  heightDomain: [2.4, 0.2],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档志书零句——「多干密圆冠」照片
   *  双问定性 Verified）→ **工程定档 6**（多干密圆冠读向 + 密丛预算位〔6 干
   *  × childPlan 2/2/2/2 → 簇位 432 × K8 → 结构性上限 10092 ≤ 20000，模块
   *  头〕；rhododendron/hibiscus 6 干同档先例）。【结构计数类：槽间恒等】；
   *  【干数机制 = 家族共性候选；值 = 工程设定（Unknown 绝对档工程定档——
   *  带内取档依据记档）】 */
  basalStemCount: 6,
  /** 基盘发射半径 / 树高。多干自基盘贴地发射（基生多干）→ 基盘散布半径 ≈
   *  树高 5%（2.5m 档 ≈ 12.5cm——6 干自紧凑基盘发射的密丛基读向；族带
   *  0.045–0.06 中位）。【机制 = 家族共性候选；值 = 山茶特有（定性 Verified
   *  工程映射）】 */
  basalOriginRadius: 0.05,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）→
   *  方向 = 「密圆冠多干 + 乔木形枝上伸」照片双问 Verified → **密圆冠谱**
   *  工程定档 **9°** 下限（**3a 密度修复轮 6→9**：6–13° 下涌现 w/h 0.85 <
   *  本槽锚 1.00 且干中段枝位全落密度场内芯带〔q 0.2–0.45 → 剔卡率 45%
   *  ——冠参考系椭球中段宽于骨架实达〕；9–16° = 密圆冠谱中档〔rhododendron
   *  7–14° 开张谱交叠带〕——干群外撑使冠中段枝位外移入壳带 + w/h 朝锚
   *  1.00 回收；探针回调）。【机制 = 家族共性候选；值 = 工程设定（方向
   *  Verified 定性双问 + 探针回调）】 */
  stemLeanMin: 9,
  /** 干倾角域跨度（9–16° 域——密圆冠多干带散布：干群密圆冠主相 + 微展个体
   *  谱；vs rhododendron 7–14° 开张谱交叠——密圆冠读向；3a 修复轮同步
   *  上移）。【同上】 */
  stemLeanSpan: 7,
  /** 干外拱曲率（「多干密圆冠」的曲率侧——密生后段外拱成圆冠肩位；与
   *  levels.arch 枝级外拱两段共构）。幅度 **0.34** = 工程设定（**3a 修复轮
   *  0.30→0.34**：rhododendron 0.32 同档——干中段外拱加深配 stemLean 上移
   *  的冠中段外撑；探针回调）。【机制 = 家族共性候选；值 = 工程设定（方向
   *  Inferred hab1 + 探针回调）】 */
  stemCurve: 0.34,
  /** 丛心高 / 树高。密圆冠丛心中位（hab1 密圆冠照片双问——无上偏 / 无下偏）
   *  → 丛心 **0.52 中位**（密度场参考系中心；消费语义沿 T009.3 教训：不动
   *  几何只进参考系）。【机制 = 家族共性候选；值 = 山茶特有（株型 Verified
   *  hab1 工程映射）】 */
  clumpCenterHeight: 0.52,
  /** 近地面密生地板（**灌木身份轴**）：密丛带中位 **0.48**（常绿密圆冠自
   *  地面起密生——hab1 密圆冠枝叶近地〔vs euonymus 0.55–0.62 近地面满密 ↔
   *  nandina 0.18 裸茎反转〕；与首过渡 ts 0.18 近地面密丛段共构下段带）。
   *  【机制 = 家族共性候选（身份轴字段）；幅度 = 山茶特有（株型定性工程
   *  映射）】 */
  branchDensityFloor: 0.48,
  /** 丛形不对称（干方位抖动幅度缩放）。0.32 = 工程设定（族中位；偏丛槽 3
   *  覆写 + rank 势差相干承载）。【机制 = 家族共性候选；幅度 = 工程设定】 */
  clumpAsymmetry: 0.32,
  /** 干 rank 长度乘子（6 干方位序——近均分带内温和势差；偏丛槽 3 压倒性
   *  覆写）。工程设定（多干环内势差的家族方法沿用）。【数组长度 = 结构
   *  计数类：槽间恒等；值 = 连续】【机制 = 家族共性候选；值 = 工程设定】 */
  stemRankLength: [1.1, 1.04, 1.0, 0.96, 0.92, 0.88],
  /** rank 起径乘子（与长度同向——主导干更粗）。工程设定。【同上】 */
  stemRankRadius: [1.05, 1.0, 0.97, 0.94, 0.92, 0.9],

  // ── 冠形包络（密度场参考系形态——双卡分源共享；卡分源位在
  //    CAMELLIA_CARD_PRESETS preset 维）──
  /** 自然包络冠幅 / 树高。**w/h ⊆ [0.88, 1.12] 本资产裁定谱**（裁定 8——
   *  hab1 密圆冠 ~1:1 主锚 + 体量主域配直立/开展端谱；谱 ⊆ 族工程带
   *  [0.74, 1.22]——大花卡外冠贴枝花位的宽端余量预留）：slot-0 = **1.00**
   *  带内密圆冠主锚（**涌现宽物理轴记档**〔承六先例教训〕：本字段仅驱动
   *  密度场参考系，物理冠幅涌现由干姿〔stemLean 6–13° + stemCurve 0.30〕+
   *  枝级外拱 + 中卡/大花卡外伸共构）。【机制 = 家族共性候选；带与锚 =
   *  山茶特有（密圆冠比 Verified hab1 带内）】 */
  envelopeWidthRatio: 1.0,
  /** 冠顶偏置（密度场高度向调制）。密圆冠常绿 + 花位腋生/近顶外冠 → 顶密
   *  **0.02 微正偏**（外上层富集的弱偏置——近顶花位读向的密度场侧）。
   *  【机制 = 家族共性候选；值 = 山茶特有（近顶花位读向 Inferred 工程映射）】 */
  envelopeTopBias: 0.02,
  /** 壳层满密度起点。密度先验（族先例校准终值带内起步——euonymus 0.44 /
   *  pittosporum 0.42 / nandina 0.44 / hibiscus 0.42 / rosa 0.42 /
   *  rhododendron 0.42 满丛带中位；密丛带维持中位；探针回调）。【机制 =
   *  家族共性候选；值 = 密度先验（工程设定记档）】 */
  envelopeShellStart: 0.42,
  /** 芯层起点。**0.20 族中位**（euonymus/pittosporum/nandina 0.14–0.20 带
   *  ——hibiscus/rosa/rhododendron 探针回调终值同档；密丛带维持；探针
   *  回调）。【同上】 */
  envelopeCoreStart: 0.2,
  /** 芯层地板密度（密丛内膛下端——**0.08 族中位**〔hibiscus/rosa/
   *  rhododendron 探针回调终值同档〕；探针回调）。【同上】 */
  envelopeCoreFloor: 0.08,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = **密丛基调**——0.92 密生带中位：euonymus/
   *  hibiscus/rosa/rhododendron 同带；疏密差异归槽 6/7 显式覆写 0.80/
   *  0.95）。【密度乘子类 = 家族共性候选；基调 = 山茶特有（多干密圆冠密丛
   *  工程映射 + 值工程记档）】 */
  canopyDensity: 0.92,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 ×
   *  keep）。0.90 = 族先例带中位（nandina/hibiscus/rosa/rhododendron 0.90
   *  同档；探针回调主位）。【工程设定——账目存活率位】 */
  cardKeepRatio: 0.9,
  /** 基干通道半径（米）。多干 Ø 1.2–2.6cm（2.5m 档工程比例——干细光滑
   *  照片判读 + rank 起径谱）+ 中卡半宽 0.015–0.025 的折衷 → 0.055（通道 ≈
   *  2–3× 卡半宽——密丛下段通透带；vs euonymus 0.055 同值——中卡档中位）。
   *  【机制 = 家族共性候选；值 = 山茶特有（干径比例 + 卡宽换算工程映射）】 */
  channelRadius: 0.055,
  /** 通道保护段占干长。**0.30 中档**（密圆冠下段保护——首过渡 ts 0.18 近
   *  地面密丛段 + branchDensityFloor 0.48 中位地板共构下段带；vs nandina
   *  0.42 裸茎加长 ↔ hibiscus 0.34——密丛中位偏松）。【机制 = 家族共性
   *  候选；值 = 山茶特有（株型工程映射）】 */
  channelLengthRatio: 0.3,
  /** 簇位数（末两级每枝——L3 次级/L4 末级各 3 位：4 级链末两级沿枝互生
   *  节位列——「叶互生」的挂点计划位〔工程设定：L3 48×3 + L4 96×3 = 432 ×
   *  K8 的拓扑基，模块头算术；保留簇数随 seed 由簇级抑制确定〕）。【结构
   *  计数类：槽间恒等】【工程设定——挂点采样计划位（密度探针定档）】 */
  clustersL3: 3,
  clustersL4: 3,
  /** 簇挂点 t 域下限（沿枝弧长——**沿枝全枝散生读向挂点**：山茶叶沿枝散生
   *  〔互生全枝——Spec §4「叶沿枝散生（互生全枝）」vs 杜鹃枝端簇生〕→ 中段
   *  0.36/0.42〔rosa 中外档 0.38/0.44 与 euonymus 中段之间的中段带——全枝
   *  散生读向；近顶花位由 L4 末位簇顶位承接〕；校准回调主位）。【工程设定
   *  ——挂点采样计划位（方向 Verified FOC + 分布工程）】 */
  clusterInnerStartL3: 0.36,
  clusterInnerStartL4: 0.42,
  /** 末级簇半径域（米）。**3a 密度修复轮定档 0.055–0.09**（修复前 0.04–0.07：
   *  3c 定量定位卡云按 ~7px 簇团自堆叠〔重叠因子 7.7x——簇半径 ≤ 卡外伸
   *  0.043 时每簇 8 卡挤进一个卡直径级团块〕+ 冠盒填充 0.5%；**卡贴挂点纪律
   *  的密丛修正式**：密圆冠身份要求叶幕摊开填充外冠包络——簇半径上探至
   *  ≈1.5–2× 卡半宽〔卡宽 0.03–0.05 → 互生螺旋展开盘 0.055–0.09 = 邻卡
   *  间距 ≈ 卡宽级，卡面相接不叠死〕；rhododendron 同域 0.04–0.07 为 1.44m
   *  小丛档——本例 2.5m M14 中大档体量同比放大；cap 0.75 同步上调使 L4
   *  〔枝长 ~0.09〕簇域不被旧 0.5 cap 全钳）。【簇半径比类机制 = 家族共性
   *  候选；绝对量级 = 山茶特有（中卡尺度共带 × 体量档放大——3a 修复轮
   *  实测定档）】 */
  clusterRadiusMin: 0.055,
  clusterRadiusSpan: 0.035,
  /** 次级簇半径乘子（次末级 L3 簇略大——承接更粗次末级枝）。工程设定（家族
   *  方法沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝簇间
   *  间隙保证；**3a 修复轮 0.5→0.75**：三挂点首过渡下 L3/L4 簇位加密，旧
   *  0.5 cap 把 L4 簇半径全钳至 0.0435 反制簇域上探——0.75 使 L4〔~0.09 枝
   *  长〕簇域 0.055–0.065 生效、L3 仍受活力收束）。工程设定（家族沿用 +
   *  修复轮调档）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusLengthCap: 0.75,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——确定性不破：挂点 rng
   *  足额消费后丢弃）。**簇尺度换算纪律定档 0.12**（precedents/shrub.md
   *  ——rhododendron 中卡档同值直接承接：①换算基准——簇 nominal 半径
   *  0.055–0.09〔**3a 修复轮上探后域**，L3 ×1.15 → 至 0.104〕仍 ⊂ 中卡
   *  换算带〔euonymus 有效档 2–3× 量级〕；②z-fighting 下限——单叶卡全幅
   *  出面机制充分，共位剔除仅需防同位重叠；③防互杀校验——同枝簇位距中段
   *  带部分被剔 = 全枝散生列均匀化〔沿枝散生读向〕，探针回填）。【工程
   *  设定——管线抑制位（簇尺度换算定档）】 */
  clusterMinSeparation: 0.12,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且卡源间恒等**：K 不进卡分源
   *  表 = 双卡源 rng 消费恒等的结构性保证，模块头设计②）。**K = 16 互生单
   *  叶列卡**（真叶 5–10.5cm 单叶沿枝互生节距 × 卡长 ≈ 0.051–0.105 ⇒ 数
   *  节/卡长——每簇 16 候选 = 叶列节位合并的质量单元〔R2 密度修复轮 8→16
   *  加密——LLC 叶幕 1.15→2.85 层对齐杜鹃量级；viburnum K8 大叶对位的加密档〕
   *  ；**花位段 = 候选序末 n 位**（flowerBase = K−n：n=1 → {K−1} / n=2 →
   *  {K−2,K−1}——末位 j=K−1=15 ⊂ Mid 掩码 j%3<1 集 = 每入门簇 ≥1 朵 Mid
   *  存活的**花身份 Mid 延续结构位**〔同判例第五例——末位掩码安全位设计〕）；
   *  簇内候选方位语言 = 黄金角互生螺旋单侧序列（3a 零
   *  rng 确定性实现）；数值 = 预算折衷（通透存活后实面 8 槽 10562–14810 ⊆
   *  20000 密丛带——roll 前候选上限 25308 非实面口径，模块头）。【结构计数类：槽间恒等】【互生单叶列机制 =
   *  家族共性候选；K 值 = 工程设定（候选计划 + 预算折衷 + Mid 掩码安全位）】 */
  clusterLeavesL3: 16,
  clusterLeavesL4: 16,
  /** 单叶卡宽域（米）——**互生单叶中大卡幅宽侧**：真叶**幅宽 2.5–6cm**
   *  （FOC "5–10.5(–12) × 2.5–6(–7) cm"）× **互生列节位合并系数**（革质
   *  大叶单叶出面——幅宽端近 1:1 合并）的配对推断带 → **卡宽 0.03–0.05**
   *  （中卡档：rhododendron 同值〔幅宽端近 1:1〕↔ viburnum 0.09–0.16 大
   *  卡之下两档——中大卡档；卡内阔椭圆/椭圆轮廓 + 细锯齿 serrulate 载波 +
   *  先端短渐尖 + 上面深绿光亮/下面淡绿二面性 + 革质高光低透归 3b SDF 内部
   *  ——契约「真叶微观细节由 SDF 内部承载不进本域」）。【卡尺寸域类 =
   *  家族共性候选；绝对量级 = 山茶特有（真叶域 Verified [1] × 家族映射）】 */
  leafWidthMin: 0.032,
  leafWidthSpan: 0.022,
  /** 单叶卡长宽比域。真叶长 5–10.5 ÷ 幅宽 2.5–6cm 独立域的**配对推断带**
   *  1.7–2.1 中段（极端组合两端不采——幅宽极端配对稀有；**阔椭圆/椭圆
   *  纵长主形** FOC [1] 的配对主形带——照片长宽比 2–2.5:1 的中段折衷；
   *  卡长 0.051–0.105 ⊇ 真叶长轴主段〔**单叶卡 5–10.5cm 长轴——中大卡
   *  档**〕）。【长宽比域类 = 家族共性候选；值 = 山茶特有（Spec 域配对
   *  推断）】 */
  leafAspectMin: 1.7,
  leafAspectSpan: 0.4,

  /** 枝干色组（3b 消费——**皮语言不立号第八例维持**：裁定 6——多干密丛
   *  叶幕密生皮面近距可见度低 → **两色字段即枝龄两段谱两端 + 弱色差**：
   *  嫩端紫褐〔当年生小枝 "purplish brown" FOC 直证〕↔ 老端灰褐-暗褐
   *  〔「young branches grayish brown" FOC + NC State "dark brown, covered
   *  with blackish lenticels" 双源〕——**两段弱色差无中段**（vs 杜鹃两段
   *  亮度差更弱一档）；段点阈值归 3b v 域门控实现位。全组【槽间恒等
   *  （身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生嫩枝**紫褐端**——"current year branchlets purplish
     *  brown, glabrous" FOC [1] 直证。色值 0x6b4844 = (107,72,68) = 工程
     *  映射（R>G≈B 紫褐低饱和——嫩枝端；hex 无权威源 → 工程端记档，定性
     *  Verified FOC）。【字段 = 家族共性候选；色值 = 山茶特有（嫩端定性
     *  Verified FOC 工程映射）】 */
    twigColor: 0x6b4844,
    /** 老干色（老枝/干**灰褐-暗褐端**——"young branches grayish brown" FOC
     *  [1] + "Dark brown, covered with blackish lenticels" NC State [6]
     *  双源（黑色皮孔细点归 3b 纹带）。色值 0x5d5248 = (93,82,72) = 工程
     *  映射（R≈G>B 灰褐暗端——**与嫩端弱色差**〔裁定 6〕；hex 无权威源 →
     *  工程端记档，定性 Verified 双源）。【字段 = 家族共性候选；色值 =
     *  山茶特有（老端定性 Verified 双源工程映射——弱色差档）】 */
    oldStemColor: 0x5d5248,
  },

  /** 基干管拓扑（径向 6 / 环段 5——2.5m 档多干细干近距圆度与面数预算的
   *  家族档：segs 5 与干长 ~1.7m 匹配〔rosa/hibiscus/rhododendron 同档〕）。
   *  【radial/segs = 结构计数类：槽间恒等】【工程设定（面数档）】；
   *  wander 0.03 = 密圆冠主相干姿的族中位游走。 */
  stems: { radial: 6, segs: 5, wander: 0.03 },

  /** 四级枝拓扑（L1 → 末级 L4——**4 级链族默认**：「多干密圆冠」自由分枝
   *  无「少分枝」退化〔rosa/hibiscus/rhododendron 同构 4 级链〕；粗枝刚直
   *  → 细枝纷乱主次分级；**arch 逐级增强**（L1 0.15 斜出 → L4 0.27 末级
   *  外拱——「密圆冠收缘外拱」的枝级梯度〔rhododendron 0.15→0.27 同档〕
   *  ；与干级 stemCurve 0.30 两段共构密圆冠拱语言）。radial/segs【结构
   *  计数类：槽间恒等】【工程设定（面数档）】；wander/arch 数值工程设定
   *  （方向 Inferred hab1）。【wander/arch = 家族共性候选（连续）；值 =
   *  工程设定】 */
  levels: [
    { radial: 5, segs: 4, wander: 0.05, arch: 0.15 },
    { radial: 4, segs: 3, wander: 0.07, arch: 0.19 },
    { radial: 3, segs: 2, wander: 0.1, arch: 0.23 },
    { radial: 3, segs: 2, wander: 0.13, arch: 0.27 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 ts [0.18, 0.58, 1.0] 三挂点**——3a 密度
   *  修复轮定档：修复前双挂点 [0.18, 1.0] 下叶幕入口仅两高度带〔低位 L1 子
   *  树 y≈0.35–0.9 + 干顶延伸链 y≈1.5+〕，干中段 y 1.0–1.5 × 全半径带零簇位
   *  候选 → M14 基线读「长裸枝 + 冠盒填充 0.5%」（探针定量：y1.0–1.5 带光栅
   *  并集 60px vs 邻带 500–1200px）；**ts 0.58 冠中补充分枝位**填干中段叶幕
   *  入口〔常绿密圆冠自地面起密生的中段实现位——族谱系首挂点 0.18 近地面
   *  密丛端维持不动：euonymus 0.14–0.18 近地面 ↔ rhododendron 0.22 中低位
   *  ↔ rosa 0.30 中下位的谱系锚在 ts[0]，0.58 为冠中加密位非首分枝语义〕；
   *  L1→L4 逐级 ts 中外段 + 末位 1.0 延伸延续枝——中外段簇位列〔沿枝全枝
   *  散生读向〕+ 末位簇 = 枝端顶位〔近顶花位路由承接位〕）。【ts = 结构
   *  计数类：槽间恒等】【工程设定（采样计划——株型定性 Verified + 分布
   *  工程 + 3a 修复轮加密）】；**phaseStep = 黄金角 ≈ 137.5° 互生螺旋步进**
   *  ——「叶互生」FOC 种句叶序读向的级内方位律（pittosporum → nandina →
   *  hibiscus → rosa → rhododendron 后互生又一成员；逐级螺旋相位 + 簇内卡
   *  候选方位〔互生单叶列〕同律归 3a 确定性实现零 rng）。【phaseStep = 家族
   *  共性候选（互生螺旋步进锚）】 */
  childPlan: [
    { ts: [0.18, 0.58, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.42, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.4, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.46, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
  ],
};

/**
 * 山茶 preset 色锚冻结表（**三处同源色锚对账导出——冻结接口：派遣简报冻结
 * 命名与键，不得单侧改值；色锚单源在本 profile**〔rosa/rhododendron DAG
 * 先例——3b 材质配方（叶绿锚 / 花色谱统计谱四端点 / 蕊黄端 / 皮两段谱）/
 * 3c CROWN_PRESETS 双行（crownBlossom + crownFoliage）/ 注册面 meta
 * swatch 全部从本导出 import 消费，注册面零手写十六进制**；实测涌现需回调
 * 时报回主代理对账后改——**本 Step 派遣简报冻结**）。数值依据 Spec §5
 * （花色域红主〔「山茶」红名锚 FRPS「红色」+ iPlant「大多数为红色或淡红
 * 色」〕+ FOC "rose or white" 种级域 + NC State "white to all shades of
 * pink and red" 园艺全域——四端点统计谱；蕊黄端〔「雄蕊 … 黄色雄蕊群
 * 外露」照片双问 + 花丝连杯 FOC/Bean's〕；叶上面深绿光亮 FOC；皮两段谱
 * 嫩紫褐 ↔ 老灰褐-暗褐）。
 */
export interface CamelliaPresetColorAnchors {
  /** 叶上面深绿光亮 #27523d（default/foliage 共用叶冠底色——"adaxially
   *  dark green" + "leathery, glossy" FOC/Bean's [1][3]；(39,82,61)——
   *  G−R = 43 深绿主锚 + 革质高光归 3b；**同绿对教训锁：≠ euonymus
   *  0x356844 / ≠ osmanthus 0x38683a / ≠ pittosporum 0x31623e / ≠
   *  viburnum 0x2e5e40 / ≠ nandina 0x2c5a4c / ≠ hibiscus 0x3a6344 / ≠
   *  rosa 0x2f5a37 / ≠ rhododendron 0x335c46 逐位**） */
  leaf: number;
  /** 花谱红端 #c0262c（**主读向**——FRPS「花顶生，红色」+ iPlant「大多数为
   *  红色或淡红色」+「山茶」红主名锚；(192,38,44)——高饱和正红；default
   *  谱主位〔3b aLeafRand 统计谱消费〕） */
  flowerRed: number;
  /** 花谱玫红端 #c4526e（FOC "rose or white" 种级域 rose 端 + hab2 野生株
   *  玫红判读——(196,82,110) 玫红：R>B 玫调端） */
  flowerRose: number;
  /** 花谱粉端 #e8a4b4（NC State "white to all shades of pink and red" 园艺
   *  全谱粉带——(232,164,180) 中粉；谱内中频端） */
  flowerPink: number;
  /** 花谱白端（稀）#f5eef0（FOC "rose or white" 种级域 white 端——(245,238,
   *  240) 近白微粉调；Spec 白端——谱内低频端〔粉白复瓣园艺株 aux 域外记档〕） */
  flowerWhite: number;
  /** 蕊黄端 #d9a441（**黄色雄蕊群外露**照片双问 [8] + 外轮花丝连合杯 FOC/
   *  Bean's [1][3]——蕊群金黄端 (217,164,65)；@M14 朵级蕊点 2–4px 中辨档
   *  〔单瓣 6 瓣开面蕊全露——大花档蕊可读性优于杜鹃蕊环〕；hex 无权威源 →
   *  工程端记档，定性 Verified 双问） */
  stamen: number;
  /** 皮两段谱嫩端紫褐 #6b4844（profile stemMaterial.twigColor 单源再导出
   *  ——DAG 上游 = 槽 profile；"current year branchlets purplish brown"
   *  FOC [1] 直证） */
  twig: number;
  /** 皮两段谱老端灰褐-暗褐 #5d5248（profile stemMaterial.oldStemColor
   *  单源再导出——同上；"young branches grayish brown" FOC + "dark brown,
   *  blackish lenticels" NC State——**两段弱色差无中段**〔裁定 6〕） */
  oldStem: number;
  /** 盛花远距混相冠色 #8f4a44（crownBlossom——红大花疏布外冠 × 深绿叶的
   *  远距混相端 (143,74,68)——R 通道主相暖红调；3c CROWN_PRESETS default
   *  行消费面，材质 GLSL 零消费） */
  crownBlossom: number;
  /** 无花绿叶远距冠色 #3a5f4c（crownFoliage——foliage 卡叶冠远距读向端
   *  (58,95,76)——叶绿锚的远距提亮派生；3c CROWN_PRESETS foliage 行消费面
   *  ——双卡 default 盛花 ∥ foliage 无花的冠色双行需求〔rhododendron 同构
   *  第四例〕） */
  crownFoliage: number;
}

/** 山茶 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch /
 *  3c 冠色行全部经本表；twig/oldStem = 槽 profile stemMaterial 单源再导出
 *  〔DAG 上游 = CAMELLIA_SLOT0_PROFILE.stemMaterial——族先例两色字段在
 *  profile 的组织同构；两段谱 = 两端直通无第三段〕；键集沿派遣简报冻结
 *  十键：leaf + 花谱四端点 red/rose/pink/white + stamen + twig/oldStem +
 *  crown 双行） */
export const CAMELLIA_PRESET_COLOR_ANCHORS: CamelliaPresetColorAnchors = {
  leaf: 0x27523d,
  flowerRed: 0xc0262c,
  flowerRose: 0xc4526e,
  flowerPink: 0xe8a4b4,
  flowerWhite: 0xf5eef0,
  stamen: 0xd9a441,
  twig: CAMELLIA_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: CAMELLIA_SLOT0_PROFILE.stemMaterial.oldStemColor,
  crownBlossom: 0x8f4a44,
  crownFoliage: 0x3a5f4c,
};

/**
 * slot-1 直立窄端组合（009.3 差量语法——沿家族先例）：**冠形轴窄端 + 乔木形
 * 读向**——0.88（本资产裁定谱 [0.88, 1.12] 下界——密圆冠谱系的直立个体
 * 〔野生乔木形枝上伸端的连续侧表达——干数恒 6 结构计数不动，乔木形由
 * 直立干姿 + 窄冠承载〕）。组合：冠幅比降至谱下界（0.88）+ 冠顶偏置正
 * （0.06 顶密——直立纵域）+ 丛心升（0.56——叶幕更高置）+ 干群最直立
 * （stemLean 4–10°：min 4 / span 6——直立端〔乔木形枝上伸读向〕）+ 外拱
 * 减弱（stemCurve 0.30——**R2 修复轮 0.26→0.30**：K16 加密移位 rng 流后涌现
 * w/h 0.71 越族带下限〔骨架干枝可达域限宽——密度场参考系上浮无效实测〕，
 * 干群倾角与外拱回调回带；直立端语义保持最窄槽〕+ 体量域微上移（直立端垂直
 * 效率补偿）。
 */
const CAMELLIA_SLOT1_PROFILE: ShrubShapeProfile = {
  ...CAMELLIA_SLOT0_PROFILE,
  /** 体量域：直立端**上移补偿**（直立干群垂直效率高 → 涌现偏高补偿预加
   *  ——域中值 ≈2.57；探针回调——rosa/rhododendron 同型）。【山茶特有
   *  （冠形轴槽内展开——探针回调）】 */
  heightDomain: [2.44, 0.26],
  envelopeWidthRatio: 0.88,
  envelopeTopBias: 0.06,
  clumpCenterHeight: 0.56,
  stemLeanMin: 7, // R2 修复轮 4→7：K16 流移位后涌现 w/h 越族带——直立端干群微展回带（仍全槽最直立）
  stemLeanSpan: 6,
  stemCurve: 0.30,
};

/**
 * slot-2 开展宽端组合（009.3 差量语法）：**冠形轴宽端**——1.12（本资产
 * 裁定谱 [0.88, 1.12] 上界——开展散丛极端个体；谱 ⊆ 族工程带 [0.74,
 * 1.22]——**大花卡外冠贴枝花位的宽端余量预留**〔花位包络投影 + 大花卡
 * 半幅外伸的涌现宽余量——族带上界 1.22 前留 0.10 档〕）。组合：冠幅比顶
 * （1.12 谱上界）+ 冠顶偏置转负（−0.02 顶平叶幕下压）+ 丛心降（0.48
 * ——开展叶幕下置）+ 干群斜出（stemLean 10–17°：min 10 / span 7——开展
 * 散丛端〔基 6–13° 之上开一档〕）+ 外拱加深（stemCurve 0.38 开张拱——
 * 基 0.30 加深）+ 体量域微降（开展端偏矮——域中值 ≈2.42）。
 */
const CAMELLIA_SLOT2_PROFILE: ShrubShapeProfile = {
  ...CAMELLIA_SLOT0_PROFILE,
  /** 体量域：开展端微降（开展冠涌现偏矮补偿——域中值 ≈2.42；min 2.32 ≥
   *  体量主档下界 1.5）。【山茶特有（冠形轴槽内展开）】 */
  heightDomain: [2.32, 0.2],
  envelopeWidthRatio: 1.12,
  envelopeTopBias: -0.02,
  clumpCenterHeight: 0.48,
  stemLeanMin: 10,
  stemLeanSpan: 7,
  stemCurve: 0.38,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧
 * （公园丛株多干质心偏移读向 Inferred——沿家族先例机制）。基盘多干下偏侧
 * 相干性由 **stemRank 势差** 承载——rank0 ×1.32 / 弱势 ×0.82（主导比 ≈1.6
 * 偏丛读向；rhododendron ×1.32/×0.82 同量级带）。组合：clumpAsymmetry
 * 0.44（方位散布加大）+ rank 首位比 ×1.32（vs slot-0 ×1.10）+ 起径同向
 * （×1.06）+ 冠幅比 0.98 容纳域。其余维度贴标准（偏丛 = 方位维差异）。
 */
const CAMELLIA_SLOT3_PROFILE: ShrubShapeProfile = {
  ...CAMELLIA_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 0.98,
  /** 偏丛端 rank 谱：首干 ×1.32 主导（主侧）+ 对侧干 0.82–1.02 展宽带
   *  （主导比 1.32/0.82 ≈ 1.6 偏丛读向——先例同构量级带）。【值 = 工程
   *  设定（偏丛量级带内）】 */
  stemRankLength: [1.32, 1.02, 0.95, 0.9, 0.86, 0.82],
  stemRankRadius: [1.06, 1.0, 0.96, 0.93, 0.91, 0.89],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——体量主档带内展开）：**小
 * 体量个体 ≈1.75m**（体量主档 [1.5, 4.0] 下段——幼龄/新萌丛个体量级；域
 * [1.62, 1.88] ⊆ 体量主档〔下界 1.62 > 1.5 带界内〕——照片公园株 1.5–
 * 2.5m 下段对锚）。组合：heightDomain ≈1.75（体量轴主体——连续形态参数
 * 非结构计数，结构/rng 恒等不破）+ 冠幅比升（1.04 幼丛宽比更显）+ 丛心降
 * （0.50 幼丛叶幕偏低）+ 密生地板升（0.52 幼丛叶幕下缘更低——苗态叶位
 * 下移）+ 干外拱微升（0.32 幼丛开散——基 0.30 微升）。其余贴标准（小体量
 * = 尺度维差异非形态维）。
 */
const CAMELLIA_SLOT4_PROFILE: ShrubShapeProfile = {
  ...CAMELLIA_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈1.75m（体量主档下段；**上下限均在体量主档 [1.5,
   *  4.0] 内**——照片公园株 1.5–2.5m 下段对锚）。【山茶特有（公园丛体量
   *  域槽内展开）】 */
  heightDomain: [1.62, 0.26],
  envelopeWidthRatio: 1.04,
  clumpCenterHeight: 0.5,
  branchDensityFloor: 0.52,
  /** 干外拱微升（0.36 幼丛开散——基 0.34 微升；3a 修复轮随基档同步上移）。 */
  stemCurve: 0.36,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈3.45m**（体量
 * 主档 [1.5, 4.0] 上段——FOC 1.5–6(–11) 下段 + NC State 3–4m 庭院上段 +
 * hab2 野生乔木形 4–5m 内收一档；域 [3.1, 3.8] ⊆ 体量主档——**上限 3.8 +
 * 涌现余量 ⊆ 4.0 带界**〔探针对锚——M14 中大档第二例观花的远端〕）。组
 * 合：heightDomain ≈3.45 + 冠幅比收（0.96 大丛高宽比收窄〔密圆冠主锚内
 * 偏窄端——乔木形倾向〕）+ 丛心升（0.54 大丛叶幕上移）+ 干群微展
 * （stemLean 8–15°：min 8 / span 7——大丛展幅）+ 密生地板微收（0.44 大丛
 * 下段通透带更长）+ 预算位承接（keep 收口 + 通道放大——大体量干径/卡尺度
 * 同比）。
 */
const CAMELLIA_SLOT5_PROFILE: ShrubShapeProfile = {
  ...CAMELLIA_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈3.45m（体量主档上段——上限 3.8 + 涌现余量 ⊆ 4.0
   *  带界不越〔探针对锚〕）。【山茶特有（公园/野生丛体量域槽内展开）】 */
  heightDomain: [3.1, 0.7],
  envelopeWidthRatio: 0.96,
  clumpCenterHeight: 0.54,
  stemLeanMin: 8,
  stemLeanSpan: 7,
  branchDensityFloor: 0.44,
  /** 预算位承接（**预算位非疏密身份轴**）：大体量槽同拓扑簇间距拉开 →
   *  簇级抑制更少触发 → 候选基数结构性偏高 → keep 0.90→0.88 收口（族先例
   *  slot-5 同法；结构性上限 10092 余量内预防性收口——探针复核回档）。
   *  通道半径放大的预算承接（0.055→0.065）：大体量档干径随树高放大 + 卡
   *  尺度同比 → 通道净空同比放大（族先例 slot-5 同法）。 */
  cardKeepRatio: 0.88,
  channelRadius: 0.065,
};

/**
 * slot-6 疏朗端组合（009.3 差量语法——疏密轴疏端）：密丛定性带（0.92 密生
 * 带）的疏透个体（内膛间隙加深 + 大花更外显的透光个体）。组合：
 * canopyDensity 0.80 + 壳带薄（shellStart 0.48）+ 芯层下探（coreStart 0.17
 * / coreFloor 0.04——内膛最透〔slot-0 基 0.20/0.08 的疏端相对覆写〕）+
 * 密生地板收（0.40——下段通透带更长）+ 簇抑制升（0.14 疏簇更散〔基线
 * 0.12 的相对覆写〕）+ 簇位更外移（0.40/0.46——外段受光带）+ 存活收
 * （cardKeepRatio 0.86——疏端透隙最深）+ 丛形微散（asymmetry 0.38）。
 */
const CAMELLIA_SLOT6_PROFILE: ShrubShapeProfile = {
  ...CAMELLIA_SLOT0_PROFILE,
  canopyDensity: 0.8,
  envelopeShellStart: 0.48,
  envelopeCoreStart: 0.17,
  envelopeCoreFloor: 0.04,
  branchDensityFloor: 0.4,
  clusterMinSeparation: 0.14,
  clusterInnerStartL3: 0.4,
  clusterInnerStartL4: 0.46,
  cardKeepRatio: 0.86,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满端组合（009.3 差量语法——疏密轴密端）：密叶幕端——密丛定性
 * 带的密实个体（hab1 密圆冠盛花被覆最密读向——常绿密圆冠身份跨槽稳定）。
 * 组合：canopyDensity 0.95 + 壳带厚（shellStart 0.38）+ 芯层抬升
 * （coreStart 0.22 / coreFloor 0.11 叶幕内密〔slot-0 基 0.20/0.08 的密端
 * 相对覆写〕）+ 密生地板升（0.52 叶幕下缘下移）+ 簇抑制收（0.10 密簇
 * 〔基线 0.12 的相对覆写〕）+ 簇位内移（0.32/0.38 叶幕内段加密）+ 存活升
 * （cardKeepRatio 0.92——密端结构位候选富集，结构性上限 10092 带内收口
 * ——探针复核）+ 丛形规整（asymmetry 0.30）。
 */
const CAMELLIA_SLOT7_PROFILE: ShrubShapeProfile = {
  ...CAMELLIA_SLOT0_PROFILE,
  canopyDensity: 0.95,
  envelopeShellStart: 0.38,
  envelopeCoreStart: 0.22,
  envelopeCoreFloor: 0.11,
  branchDensityFloor: 0.52,
  clusterMinSeparation: 0.1,
  clusterInnerStartL3: 0.32,
  clusterInnerStartL4: 0.38,
  cardKeepRatio: 0.92,
  clumpAsymmetry: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（Step 1 裁定 8——**体量 × 冠形 × 密度 × 偏丛**四差异轴，
 * 体量主档 1.5–4.0m + w/h [0.88, 1.12] ⊆ 族工程带 [0.74, 1.22]〔密圆冠
 * 谱——大花卡外冠花位宽端余量预留〕）：体量带 ≈1.75–3.45m ⊆ 体量主档
 * [1.5, 4.0]（slot-4 小体量 ≈1.75 / slot-0 锚 2.5 / slot-5 大体量 ≈3.45
 * ——**干数轴不进槽差异**〔结构计数类跨槽恒等取 6；野生乔木形单干为
 * 直立窄槽 slot-1 的连续侧表达——干数轴槽间展开属契约缺口候选归族门〕）
 * × 冠形带 ⊆ 本资产裁定谱 [0.88, 1.12]（slot-0 1.00 密圆冠主锚 / slot-1
 * 直立窄端 0.88 谱下界〔乔木形读向〕/ slot-2 开展端 1.12 谱上界）× 密度
 * 端（slot-6/7 疏密 0.80–0.95 密丛带）× 偏丛（slot-3 rank 势差）。
 * **结构计数类**（basalStemCount / stems·levels radial·segs /
 * childPlan / clustersL3·L4 / clusterLeavesL3·L4 / stemRank 数组长度）
 * 与**叶身份类**（单叶卡尺寸 / 长宽比域 / stemMaterial）由差量展开继承
 * **逐位恒等**（皮面数恒等 4572 与 rng 消费次数恒等的结构性保证）；槽差
 * 异全部落连续形态参数；**双卡分源位不在槽 profile**（preset 维——
 * CAMELLIA_CARD_PRESETS 槽外恒定）。morphSeed 路由见
 * assets/asset_shrub_camellia.asset（收尾 Step 交付）。
 */
export const CAMELLIA_SHAPE_PROFILES: ShrubShapeProfile[] = [
  CAMELLIA_SLOT0_PROFILE,
  CAMELLIA_SLOT1_PROFILE,
  CAMELLIA_SLOT2_PROFILE,
  CAMELLIA_SLOT3_PROFILE,
  CAMELLIA_SLOT4_PROFILE,
  CAMELLIA_SLOT5_PROFILE,
  CAMELLIA_SLOT6_PROFILE,
  CAMELLIA_SLOT7_PROFILE,
];
