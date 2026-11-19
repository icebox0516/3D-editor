/**
 * runtime/procedural/tree/moso/mosoShapeProfile —— 毛竹 shapeProfile 数值面
 * （T030.1 Step 2，竹族家族契约**首例实例化 = 草案创建同 Step**——契约 =
 * ../bamboo/bambooShapeProfile（BambooShapeProfile 草案 2026-11-09，D37.2
 * ——本文件即其第一真实消费者，字段全消费锚点；第二例〔030.2〕真实消费后
 * 契约转正定稿。若现字段缺口即停手报主代理走 D31.2，不静默改契约）。
 *
 * 职责：毛竹 *Phyllostachys edulis*（FRPS 旧口径 *P. heterocycla* cv.
 *      *Pubescens* / 异名 *P. pubescens*——双口径记档，生产用 *P. edulis*
 *      / moso）禾本科竹亚科刚竹属大型常绿散生竹（竹族首成员 + 竹形态轴
 *      首证）丛单元体量 / 独秆分节骨架 / 枝盘叶簇卡 / 龄相色组的**数值面**。
 *      全部数值依据 docs/research/moso-reference.md（**Spec Version 1.0**，
 *      2026-11-09 落盘 + 主代理采样终审通过附 3 修正项〔冠部枝盘差值域
 *      21–43 盘 / 梢部锥度比 0.57–0.67 / PPBC 照片槽不承重〕；开工前 Spec
 *      Version 一致性校验通过〔任务书头 @1.0 = 当前 Spec 1.0〕）毛竹自己
 *      的现实事实重定；逐字段三标注 + Evidence Status 沿族先例组织。
 *      **先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（030.1 任务书待裁决位，2026-11-09——执行
 *    依据不再复议）──
 *   Workflow = tree + bamboo Family 第五列（裁定 1）；BambooShapeProfile
 *   草案本 Step 创建（裁定 2——本文件即第一消费者）；**资产单元 = 丛**
 *   （裁定 3：丛为最小资产单元——毛竹散生 3–7 秆散布、秆间距 ≈1.5–2m
 *   〔Spec §8〕，单秆不独立成资产；竹林 = 丛单元 + T003 高密度散布联动
 *   记档、竹径 = 丛列植 4–6m 起步锚——**密度/列植数值 T003 联动记档不进
 *   参数面**）；**竹叶语言首证 = 披针簇生聚合卡**（裁定 4：1 卡 = 小枝
 *   叶簇 2–4 叶聚合——conifer 莲座聚合簇卡同型；卡尺度按中距消费档工程
 *   放大判定制〔conifer「卡尺度 ≥0.3m」杠杆教训——真实簇幅 15–30cm ×
 *   工程放大，Step 2 初值 / 3a 实测定档〕）；**节间几何表达 = 分档混合**
 *   （裁定 5：High/Mid 真节几何〔节间分段圆柱 + 分枝节节环构件〕→ Low/
 *   Canopy 连续秆 + 节纹理退化 / 整丛叶幕壳〔丛内合并〕；**枝不建管**
 *   ——叶簇卡沿节位二分枝向挂点阵承载枝盘层叠读向）；LOD 候选带立项定档
 *   （裁定 6——见模块头预算账目节）；**presets 双卡**（裁定 7：default =
 *   常态混龄竹林相〔青绿秆基调 + per-culm 龄相色抖动绿→绿黄——龄相混置
 *   常态 Spec §5；叶绿秆青同卡承载〕∥ 第二卡 = **新竹白粉相**（观秆变体
 *   ——新竹绿 + 厚白粉 + 柔毛 Verified〔Spec §5〕证据成立建卡，D44 #7
 *   建卡惯例；色值本表 MOSO_PRESET_COLOR_ANCHORS 锚定）；taxonomy bamboo
 *   family 首例值（裁定 8——归 Step 3a 入口面）；**风动两尺度二分**
 *   （裁定 9：秆级低频大挠度悬臂〔aBend 语义域扩展——静止弯垂 + 风致
 *   摆幅叠加、梢段响应集中门控〕+ 叶簇高频细颤〔aSeed 档〕——全归 3b，
 *   **树高锚 = 丛高锚同源推导**〔heightDomain 主秆涌现值，bamboo 列起
 *   即消费〕；丛级缓摆不独立建模——秆间相位互异承载）；id 避让 PASS
 *   （裁定 10）。可选器官（Step 1 三判据法）：箨片（幼竹箨）/ 花果 / 笋
 *   **三不建**——成竹箨早落裸秆常态 + 数十年一开无观花消费面 + 笋期短
 *   物候归后续变体线（D33.7）。
 *
 * ── 待裁决位 5 义务承载位映射（分档混合 + 枝不建管在参数面的对应位）──
 *   ① 真节几何（High/Mid）承载位 = nodeCount 60 + internode 曲线组
 *      （节位分段拓扑基 + 节间定长曲线——「节间分段感」中景身份承重
 *      Spec §7）+ nodeRidgeScale（分枝节节环构件强度）；
 *   ② 连续秆 + 退化（Low/Canopy）承载位 = culmTopology.segs 12（连续管
 *      轴向段——Low/Canopy 消费；High/Mid 轴向 = nodeCount 驱动不读）；
 *      整丛叶幕壳 = 档位派生位（3a 丛内合并策略，非 profile 字段）；
 *   ③ 枝不建管·叶簇卡挂点阵承载位 = branchesPerNode 2（每节二分枝一粗
 *      一细——经挂点方位律承载非枝管几何）+ branchReach 域（挂点阵横向
 *      尺度基）+ clusterCardT [0.55, 1.0]（每枝位卡挂点 t）+ 卡尺寸域
 *      （leafCardWidth/Aspect——叶簇密度读向的卡位载体）。
 *
 * ── rng / posHash 确定性设计（3a 几何消费纪律，模块级承诺）──
 *   ① **rng 无条件消费**：每秆 7 draw（秆高 / 胸径 / 倾角 / 倾角方位 /
 *      枝下高比 / 枝展幅 / 梢部弯垂）+ 每卡候选 3 draw（卡宽 / 卡长宽比 /
 *      卡翻卷姿态）× 240 候选/秆 = **727 draw/秆 × 5 秆 = 3635 draw/丛**
 *      ——跨槽恒等、跨 LOD 档恒等、与数据分支无关（卡候选 = nodeCount 60
 *      × branchesPerNode 2 × clusterCardT 2 = 240/秆**足额消费**后按
 *      枝下高段 / whorlKeepRatio 丢弃——丢弃 = 消费后映射；Low/Canopy
 *      档的连续秆 / 梢团卡 / 叶幕壳全部自同一消费流映射派生）；
 *   ② **posHash 确定性派生零 rng（3 位，hyl/misc 先例——头注记档义务）**：
 *      秆位散布（clumpRadius 圆域 r,θ）/ per-culm 龄相参数（culmAgeMix
 *      谱宽内散布——驱动 3b 秆色 lerp 与白粉统计）/ 卡色统计 jitter
 *      （3b aLeafRand 类）——全部确定性 hash 派生不进 rng 流；
 *   ③ **双卡同流**（default ∥ powder）：preset 维零 profile 字段
 *      （BambooShapeProfile 无 preset 寻址路径）= 双卡 rng 恒等的结构性
 *      保证（herb 观花类卡内容分源同构）；**powder 卡零几何差分**——
 *      新竹白粉相 = 色层路由（3b 秆色统计路由〔幼端集中 + 白粉灰调〕非
 *      几何二态，presetSplitsGeometry 不触发）。
 *
 * ── 拓扑预算算术摘要（模块头账目 vs 数据行一致性 + 拓扑展开——tests
 *    参数面自检断言锚数据，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕；
 *    涌现保留数随 seed 由枝下高段/存活规则确定——账目取结构性上界）──
 *   候选账：卡候选 = culmCount 5 × nodeCount 60 × branchesPerNode 2 ×
 *      clusterCardT 2 = **1200 卡候选/丛**（枝盘实留 ≈ 5 × 32–38 盘 ×
 *      2 × 2 ≈ 640–760 卡——枝下高比域 0.36–0.46 × 节数 60 结构性涌现，
 *      ⊂ 冠部枝盘 21–43 盘 Spec 锚〔52–67 − 20–30 终审修正值〕上带）；
 *   **High 初账（真节几何）**：每秆 = 秆管 60 段 × radial 6 × 2 = 720 +
 *      顶帽 6 + 节环上界 38 盘 × 12 = 456 + 卡上界 38 × 4 × 2 = 304 →
 *      ≈1486/秆 × 5 = **≈7430** ⊂ 候选带 High ≤8000 ✓（带内 93% 位）；
 *   **Mid 初账（真节简化——radial 5 + 节环并入节段轮廓 + 枝盘 stride 2）**：
 *      每秆 = 秆管 60 × 5 × 2 = 600 + 顶帽 5 + 卡 19 盘 × 4 × 2 = 152 →
 *      ≈757/秆 × 5 = **≈3785** ⊂ Mid 2000–4000 ✓（上端带内）；
 *   **Low 初账（连续秆 + 梢团卡退化）**：每秆 = 连续管 segs 12 × 6 × 2 =
 *      144 + 梢团卡 8 × 2 = 16 → 160/秆 × 5 = **≈800** ⊂ Low 700–1600 ✓；
 *   **Canopy 初账（整丛叶幕壳——丛内合并，裁定 6 预算关键位）**：秆线管
 *      4 × 4 × 2 = 32 + 壳卡 2 × 2 = 4 → 36/秆 × 5 = **≈180** ⊂ Canopy
 *      ≤600 ✓；Mid/Low/Canopy 派生参数（radial 档位 / stride / 梢团卡数 /
 *      壳合并）归 3a——**探针实测锁定回写 lod-spec §5.2 竹族行**（候选带
 *      流程 §5.3），越带报回主代理不自行调带。
 *
 * ── 自检断言清单（供 3a 测试落地——tests 参数面自检，逐条可机判）──
 *   A1 算术摘要一致性：culmCount 5 / nodeCount 60 / branchesPerNode 2 /
 *      clusterCardT.length 2 / radial 6 / segs 12 / 候选 1200 / rng 3635
 *      ——模块头摘要数字与 profile 数据行逐位一致（笔误拦截）；
 *   A2 计数/身份类跨槽恒等：8 槽 diff——culmCount / nodeCount /
 *      branchesPerNode / clusterCardT / culmTopology / culmTaper /
 *      internode 全组 / culmMaterial 全组 / 卡宽与长宽比域逐位全等；
 *      槽差异 ⊆ 连续形态白名单（heightDomain / 直径域 / 倾角域 /
 *      branchStart 域 / tipDroop 域 / branchReach 域 / culmAgeMix /
 *      clumpRadius / whorlKeepRatio）；
 *   A3 rng 账目断言：build 全程 draw 计数 = 3635（跨槽恒等、跨 LOD 档
 *      恒等——探针计数注入）；
 *   A4 拓扑展开断言：High 上界 ≈7430 ≤ 8000；Mid ≈3785 ⊂ 2000–4000；
 *      Low ≈800 ⊂ 700–1600；Canopy ≈180 ≤ 600（实面探针回填后复核）；
 *   A5 internode 归一不变量：Σ(节间长) = 涌现秆高（曲线缩放恒等）+
 *      三段序 base < mid > tip（基密-中长-梢短身份序）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown→工程定档：弯垂幅度绝对值（Spec §9 Unknown——tipDroop 0–1
 *   强度域工程定档，方向 Verified/Inferred〔梢部弯垂常态可见照片 [11]〕）；
 *   丛秆数绝对档（Spec §8 散生无固定丛秆数恒量——造型参数 → 3–7 中位
 *   **工程定档 5**）；枝展幅绝对值（志书无枝长直句——照片 [11] 冠幅与
 *   秆间距同量级判读 → **工程定档 0.75–1.2m**）；梢段节间绝对值（「梢部
 *   复短」Inferred → tip 比率 0.50 工程端）；峰位绝对值（「中部最长」→
 *   0.55 工程）。不建模：箨片 / 花果 / 笋（裁定三不建）；壁厚中空（立秆
 *   无剖面/切口视面——无几何消费点，不立参数位〔契约记档〕）；竹鞭 /
 *   地下系统（地下不进地上几何）；龟甲竹畸形变体 / 大小年 / 换叶窗口色
 *   波动（Spec §6 记档不建——背景层常年态口径）；竹篱档（毛竹非篱用竹
 *   Spec §8）；竹林密度 0.24–0.47 秆/m² / 列植 4–6m（T003 联动记档不进
 *   参数）；叶微观（单叶长宽比 6.9–8.5 / 每簇 2–4 叶 / 两面色 / 次脉
 *   ——3b SDF 内部，锚见 MOSO_PRESET_COLOR_ANCHORS 注释）。
 *
 * 边界：毛竹资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 色层路由〔几何零差分〕+ slot→profile 路由，见
 *      assets/asset_bamboo_moso.asset，Step 3a 交付）；三域卡组 v 域 /
 *      挂点方位律（每节二分枝一粗一细的方位序）/ 秆高-胸径 rank 配对 /
 *      Low-Canopy 派生参数归 3a 几何导出，参数面不越界；VIEW_TARGET_Y ≈
 *      6m 丛高中点归 3c；taxonomy bamboo family 首例值 / EXPECTED 注册
 *      扩充归 Step 3a 入口面（本步只落 profile + 色锚）；比率字段以逐秆
 *      涌现秆高为基；角度字段以度存、弧度算；颜色字段为 sRGB hex
 *      （0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { BambooShapeProfile } from '../bamboo/bambooShapeProfile';

/** 结构级 preset 分源键（030.1 待裁决位 7——D44 #7 建卡惯例）：default =
 *  常态混龄竹林相（青绿秆基调 + per-culm 龄相色抖动绿→绿黄——竹林常年
 *  1–5 龄混生 Spec §5 Verified；叶绿秆青同卡承载，分离无证据必要）∥
 *  powder = 新竹白粉相（观秆变体——新竹绿 + 厚白粉 + 柔毛 Verified〔Spec
 *  §5〕；**色层路由零几何差分**：3b 秆色统计路由幼端集中 + 白粉灰调，
 *  presetSplitsGeometry 不触发——preset 维零 profile 字段 = 双卡 rng 恒等
 *  的结构性保证〔herb 观花类卡内容分源同构〕）。无 autumn/winter 键
 *  （常绿竹四季常青 Spec §5——键控无先例不触发）。 */
export type MosoCardPresetId = 'default' | 'powder';

/**
 * slot-0 标准组合初值（锚点形态）：**常态混龄竹林中段丛**——秆高锚
 * **≈12.5m**（实测典型带 10–16m〔17 群体 9.6–16.3m Spec §消费摘要〕中段；
 * 域 [11, 14]m）、胸径 **8–11.5cm**（实测 6.1–11.1 [4] + 主径级 9.5–11.5
 * [5] 的重叠带）、5 秆散布（秆间距 ≈1.5–2m 密度换算锚 Spec §8）、枝下高
 * 比 0.36–0.46（典型 ≈0.40 [4]）、梢部常态微弯垂 + per-culm 龄相混置
 * （1–5 龄混生常态 [6][10]）。结构计数类（culmCount / nodeCount /
 * branchesPerNode / clusterCardT / culmTopology）与身份类（internode 全组 /
 * culmTaper / 卡尺寸域 / culmMaterial 全组）全槽恒等；槽差异全部落连续
 * 形态参数。
 */
export const MOSO_SLOT0_PROFILE: BambooShapeProfile = {
  // ── 丛单元体量与组装 ──
  /** 逐槽体量域 [min, span]：slot-0 锚 **11–14m**（实测带 9.6–16.3 [4]
   *  中段——全槽域 ⊆ [10, 16] 典型带；17 群体实测上限 16.3 贴边记档）。
   *  **同源风动树高锚**：3b 材质摆幅归一直读本域主秆涌现值（裁定 9——
   *  丛高锚同源推导，bamboo 列起即消费）。【体量域机制 = 家族共性候选；
   *  域锚 = 本资产特有（实测带 Verified [4] 工程主窗映射）】 */
  heightDomain: [11, 3],
  /** 丛内秆数。Spec §8 散生竹无固定丛秆数恒量（造型参数——Inferred）→
   *  **工程定档 5**（裁定 3「3–7 秆」带中位 + 预算位〔5 秆 × 240 卡候选
   *  = 1200 候选拓扑基，模块头〕）。【结构计数类：槽间恒等】；【秆数机制
   *  = 家族共性候选；值 = 工程设定（散生丛单元带 + 预算位取档记档）】 */
  culmCount: 5,
  /** 丛散布半径（米）。秆间距锚 ≈1.5–2m（Spec §8 密度换算 Inferred）×
   *  5 秆 → 占位 5/0.3 ≈ 16.7m² → 圆域半径 ≈2.3m；Poisson 近邻交叉核对
   *  ≈1.5–2.1m 秆间距 → **工程定档 2.2**（散生大半径端——丛生竹未来成员
   *  紧聚小半径谱位，契约双式位）。秆位 = posHash 派生零 rng（模块头
   *  设计②）。【机制 = 家族共性候选；值 = 本资产特有（密度换算 Inferred
   *  Spec §8 工程映射）】 */
  clumpRadius: 2.2,
  /** 秆倾角域下限（度，自垂直角——min + rng×span）。秆多直立 / 通直
   *  （[1] Verified + [11] Inferred 照片）→ **工程定档 1–3°**（通直挺拔
   *  身份的小角域；林缘倾斜个体槽 4 抬升端）。【机制 = 家族共性候选；
   *  值 = 工程设定（方向 Verified [1]+[11]，幅度工程）】 */
  culmLeanMin: 1,
  /** 秆倾角域跨度（1–3°——丛内倾角散布）。【同上】 */
  culmLeanSpan: 2,
  /** 丛内龄相谱宽 0–1。**竹林常年异龄混生（1–5 龄混生、6–9 年渐伐——
   *  龄相混置是竹林常态视觉）Spec §5 Verified [6][10]** → slot-0 = 0.65
   *  （常态混龄中强谱宽；全龄谱端 1.0 / 同龄齐相端 0——槽 5/6 轴）。
   *  per-culm 龄相 = posHash 派生零 rng（模块头设计②）。【机制 = 家族
   *  共性候选；值 = 本资产特有（异龄混生常态 Verified [6][10] 工程映射）】 */
  culmAgeMix: 0.65,

  // ── 秆形与节位 ──
  /** 胸径域下限（米，min + rng×span——8–11.5cm = 实测 6.1–11.1 [4] 与
   *  主径级 9.5–11.5 [5] 的重叠带；上限 20cm 余极值口径域外记档）。与秆高
   *  正相关读向（[4][5] Inferred）的消费侧 rank 配对归 3a。【机制 = 家族
   *  共性候选；值 = 本资产特有（双源 Verified [4][5] 带内取档）】 */
  culmDiameterMin: 0.08,
  /** 胸径域跨度（0.08–0.115m——粗细混置常态 Spec §6 [4][11]）。【同上】 */
  culmDiameterSpan: 0.035,
  /** 秆锥度比（半高径/胸径——近圆柱梢部略细）。**0.62 = 0.57–0.67 实测
   *  换算带中位**（17 群体逐群体换算 Spec §3 终审修正值——霍山 0.570 /
   *  奉化 0.667；半径剖面内插形状归 3a）。【竹相身份：槽间恒等】；
   *  【机制 = 家族共性候选；值 = 本资产特有（Inferred——Verified 表 2
   *  数据换算 [4]）】 */
  culmTaper: 0.62,
  /** 全秆节数。**52–67 节 17 群体实测 [4] Verified → 工程定档 60 带内
   *  中位**（真节几何节位网格 + 卡候选计划拓扑基；冠部枝盘 32–38 盘结构
   *  性涌现 ⊂ 21–43 盘 Spec 终审修正锚〔52–67 − 20–30 差值域〕——越带
   *  即回调 branchStart 域）。【结构计数类：槽间恒等】；【节数机制 = 家族
   *  共性候选；值 = 本资产特有（Verified [4] 带内取档）】 */
  nodeCount: 60,
  /** 枝下高比域下限（枝下高/秆高，min + rng×span——0.36–0.46 ⊂ 实测比
   *  带 0.33–0.50、典型 ≈0.40〔3.42–8.24m 全距 / 9.6–16.3m 秆高逐群体
   *  换算 Spec §3 Inferred〕；下段长裸秆∥上段枝盘二段式身份主锚——「冠
   *  层只占全秆上段约 1/2–2/3」）。【机制 = 家族共性候选；值 = 本资产特有
   *  （Verified 实测换算 Inferred [4] 带内取档）】 */
  branchStartMin: 0.36,
  /** 枝下高比域跨度（0.36–0.46——逐秆分枝高散布）。【同上】 */
  branchStartSpan: 0.1,
  /** 梢部弯垂强度域下限（0–1，min + rng×span——**静止弯垂语义**）。
   *  梢部弯垂常态可见（照片 [11] Inferred 单源）+ 弯垂幅度数值 Unknown
   *  （Spec §9）→ **工程定档 0.42–0.58/秆**（常态微弯垂中位带；个体差
   *  谱——挺拔端槽 3 / 垂梢端槽 4；风致摆幅叠加归 3b aBend 裁定 9）。
   *  【机制 = 家族共性候选；值 = 工程设定（方向 Inferred [11]，幅度
   *  Unknown 工程定档）】 */
  tipDroopMin: 0.42,
  /** 梢部弯垂强度域跨度（0.42–0.58——丛内弯垂个体差）。【同上】 */
  tipDroopSpan: 0.16,
  /** 分枝节节环构件强度 0–1。**无分枝节两环弱、分枝节更强隆起**（FOC
   *  精化 [2] Verified——构件恒起于分枝节段的现实依据）→ 工程定档 0.5
   *  （两道环合并读向的几何隆起中位；High 档消费、Mid 并入节段轮廓——
   *  裁定 5）。【机制 = 家族共性候选；值 = 工程设定（段间差 Verified
   *  [1][2][3]，隆起尺度工程）】 */
  nodeRidgeScale: 0.5,

  // ── 枝盘与叶簇卡 ──
  /** 每节分枝数。**竿每节分 2 枝、一粗一细**（竹亚科特征枝盘 [3]
   *  Verified——粗细分枝方位律归 3a 零 rng 确定性规则；1/3 枝变体项
   *  Spec §4 记档不建）。【结构计数类：槽间恒等】；【机制 = 家族共性
   *  候选；值 = 本资产特有（Verified [3]）】 */
  branchesPerNode: 2,
  /** 枝展幅域下限（米，min + rng×span）。志书无枝长直句（Unknown）→
   *  **工程定档 0.75–1.2m**（照片 [11] 冠幅与秆间距同量级判读 + 大型竹
   *  冠层侧向层叠披挂读向 Spec §3 Inferred；卡挂点阵横向尺度基 = 冠幅
   *  涌现主载体——探针核涌现冠幅回调）。【机制 = 家族共性候选；值 =
   *  工程设定（Unknown 工程定档——照片判读带 [11]）】 */
  branchReachMin: 0.75,
  /** 枝展幅域跨度（0.75–1.2m——丛内枝展散布）。【同上】 */
  branchReachSpan: 0.45,
  /** 枝盘卡存活比例。**工程定档 1.0**（全枝盘保留——枝盘层叠读向身份
   *  承重〔裁定 5〕；预算旋钮探针定档——High 上界 7430 带内 93% 位，
   *  越带上界时优先回调此位）。【工程设定——账目存活率位（shrub
   *  cardKeepRatio 同构）】 */
  whorlKeepRatio: 1.0,
  /** 每枝位叶簇卡挂点 t 序列（沿枝展方向归一位——内位 0.55 + 端位 1.0
   *  两卡/枝位的层叠计划；长度 = 2 = 每枝位卡数 K：60 × 2 × 2 = 240
   *  候选/秆的数组基，模块头）。【结构计数类：数组长度槽间恒等】
   *  【工程设定——挂点采样计划位（枝盘层叠定性 Verified [3][11] + 分布
   *  工程）】 */
  clusterCardT: [0.55, 1.0],
  /** 叶簇卡宽域下限（米，min + rng×span）。**聚合簇卡 = 2–4 真叶簇幅
   *  × 中距消费档工程放大**：真实簇幅 ≈0.15–0.30m（叶 4–11 × 0.5–1.2cm
   *  [1][2][4] × 2–4 叶散开）× 放大 ≈1.4（conifer「卡尺度 ≥0.3m」杠杆
   *  教训——裁定 4 工程放大判定制）→ **工程定档 0.30–0.40m**；可辨性
   *  3a 实测定档回调。【叶簇卡身份：槽间恒等】；【卡尺寸域机制 = 家族
   *  共性候选；值 = 工程设定（真叶尺寸 Verified [1][2][4] × 工程放大）】 */
  leafCardWidthMin: 0.3,
  /** 叶簇卡宽域跨度（0.30–0.40m）。【叶簇卡身份：槽间恒等】【同上】 */
  leafCardWidthSpan: 0.1,
  /** 叶簇卡长宽比域下限（min + rng×span——披针叶簇垂挂姿的卡面比例带；
   *  **≠ 真叶长宽比 6.9–8.5**〔实测 [4] Verified——单叶披针细长身份归
   *  3b SDF 内部单叶轮廓〕：聚合簇卡为多叶披垂面的短纵长比）。**工程
   *  定档 1.2–1.7**。【叶簇卡身份：槽间恒等】；【长宽比域机制 = 家族
   *  共性候选；值 = 工程设定（聚合抽象，真叶身份归 3b）】 */
  leafCardAspectMin: 1.2,
  /** 叶簇卡长宽比域跨度（1.2–1.7）。【叶簇卡身份：槽间恒等】【同上】 */
  leafCardAspectSpan: 0.5,

  /** 节间曲线组（**基密-中长-梢短**身份曲线——比率化三段锚 + 峰位；
   *  全组槽间恒等〔节间曲线身份〕）。锚推导：锚秆高 12.5m × 60 节 →
   *  平均节间 ≈0.208m——base = 基部 1–6cm/0.208 ≈ 0.10–0.29 取 **0.18**、
   *  mid = 中部 32–42cm/0.208 ≈ 1.54–2.02 取 **1.75**（最长约 50cm 上端
   *  记档）、tip = 梢部复短 Inferred ≈0.10m/0.208 取 **0.50**、峰位 =
   *  「向上逐节较长，中部节间最长」[1] 取 **0.55** 中部偏上工程位。几何
   *  侧归一缩放 Σ节间 = 涌现秆高（曲线与体量解耦——断言 A5）。 */
  internode: {
    /** 基段节间比（甚短基节 1–6cm Spec §消费摘要/§2）。【节间曲线身份：
     *  槽间恒等】【机制 = 家族共性候选；值 = 本资产特有（Verified [1][8]
     *  换算）】 */
    internodeBaseRatio: 0.18,
    /** 峰值节间比（中部最长 32–42cm+——节间分段感主载体）。【节间曲线
     *  身份：槽间恒等】【值 = 本资产特有（Verified [1][8] 换算）】 */
    internodeMidRatio: 1.75,
    /** 梢段节间比（梢部复短 Inferred——幅度工程端）。【节间曲线身份：
     *  槽间恒等】【值 = 工程设定（梢短定性 Verified [1] + 幅度 Inferred）】 */
    internodeTipRatio: 0.5,
    /** 峰位（中部最长摆位工程）。【节间曲线身份：槽间恒等】【值 = 工程设定
     *  （「中部」定性 Verified [1]）】 */
    internodePeakPos: 0.55,
  },

  /** 秆面龄相色组（幼→老 lerp 端——per-culm 龄相 posHash 参数驱动 3b；
   *  全组槽间恒等〔秆身份〕；白粉/柔毛叠加归 powder 卡 3b 色层）。 */
  culmMaterial: {
    /** 幼秆色（当年新竹绿色端——「幼秆绿色密被细柔毛及厚白粉」Spec §5
     *  [1][2] Verified 方向；RGB 工程锚 (85,133,77)；白粉灰调叠加归 3b
     *  powder 色层非本端值）。【秆身份：槽间恒等】【机制 = 家族共性候选；
     *  值 = 工程设定（色相方向 Verified [1][2]，RGB 工程）】 */
    culmColorYoung: 0x55854d,
    /** 老秆色（老秆绿→绿黄端——「老秆无毛、绿→绿黄」Spec §5 [1][2]
     *  Verified 方向；RGB 工程锚 (125,154,85) 黄绿尾端）。【秆身份：槽间
     *  恒等】【同上】 */
    culmColorOld: 0x7d9a55,
  },

  /** 秆管拓扑预算（全组槽间恒等〔结构计数类〕）。 */
  culmTopology: {
    /** 径向分段。**工程定档 6**（10cm 级秆径 @中景竹径消费档的周向采样
     *  ——真节几何 High/Mid 档共用；Mid 档 radial 5 派生归 3a）。【结构
     *  计数类：槽间恒等】【工程设定（面数档）】 */
    radial: 6,
    /** 连续秆轴向分段。**工程定档 12**（Low/Canopy 连续管的梢部弯垂曲率
     *  采样预算；High/Mid 轴向 = nodeCount 60 真节驱动不读本值——裁定 5
     *  分档混合的连续档承载位）。【结构计数类：槽间恒等】【工程设定
     *  （面数档）】 */
    segs: 12,
  },
};

/**
 * slot-1 小体量端组合（**体量差异轴下段**）：**幼龄/新造丛 ≈10.8m**（实测
 * 带 9.6–16.3 [4] 下段；域 [10.0, 11.6] ⊂ 实测带〔下界 10.0 > 最低 9.6
 * 带内〕）。组合：体量域下移 + 胸径域下移（0.072–0.098 ⊂ 实测 6.1–11.1
 * [4]——幼龄细秆端；秆高-胸径正相关的槽内协同读向）+ 枝展收（0.62–0.95
 * 幼龄冠幅小）+ 倾角微收（0.8–2.4° 幼丛齐整）。其余贴标准（小体量 =
 * 尺度维差异非形态维——计数/身份类恒等）。
 */
const MOSO_SLOT1_PROFILE: BambooShapeProfile = {
  ...MOSO_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈10.8m（实测带下段——幼龄/新造丛）。【本资产特有
   *  （实测带 Verified [4] 下段工程主窗）】 */
  heightDomain: [10, 1.6],
  culmDiameterMin: 0.072,
  culmDiameterSpan: 0.026,
  branchReachMin: 0.62,
  branchReachSpan: 0.33,
  culmLeanMin: 0.8,
  culmLeanSpan: 1.6,
};

/**
 * slot-2 大体量端组合（体量差异轴上段）：**成熟高产林分 ≈14.6m**（实测带
 * 上段；域 [13.2, 16.0]——**上限 16.0 贴实测最高 16.32 记档**〔宜丰
 * 极值域外上端〕）。组合：体量域上移 + 胸径域上移（0.095–0.115 = 浙江
 * 新昌主径级 9.5–11.5cm [5]）+ 枝展放（0.85–1.3 成熟冠幅）+ 弯垂微放
 * （0.48–0.64 大秆梢垂稍显）。
 */
const MOSO_SLOT2_PROFILE: BambooShapeProfile = {
  ...MOSO_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈14.6m（实测带上段——上限 16.0 贴 16.32 极值带内
   *  贴边记档）。【本资产特有（实测带 Verified [4] 上段）】 */
  heightDomain: [13.2, 2.8],
  culmDiameterMin: 0.095,
  culmDiameterSpan: 0.02,
  branchReachMin: 0.85,
  branchReachSpan: 0.45,
  tipDroopMin: 0.48,
  tipDroopSpan: 0.16,
};

/**
 * slot-3 挺拔端组合（**姿态轴直立端**）：**通直挺拔丛**（秆形通直主相
 * 端——「秆通直」[1] Verified + 梢弯垂弱个体谱 Inferred [11]）。组合：
 * 弯垂域下压（0.20–0.34 近直梢）+ 倾角域收（0.6–2.0° 齐直丛）。其余贴
 * 标准——**秆通直身份非「无弯垂槽」**：tipDroop 下限 >0 保留微垂相。
 */
const MOSO_SLOT3_PROFILE: BambooShapeProfile = {
  ...MOSO_SLOT0_PROFILE,
  /** 弯垂域：挺拔端下压（通直主相——近直梢端；0.20 下限 = 微垂保留位
   *  非 0 直秆——静止弯垂常态可见 [11] 的下端谱）。【本资产特有（通直
   *  Verified [1] + 弯垂个体差 Inferred [11] 工程映射）】 */
  tipDroopMin: 0.2,
  tipDroopSpan: 0.14,
  culmLeanMin: 0.6,
  culmLeanSpan: 1.4,
};

/**
 * slot-4 垂梢端组合（姿态轴弯垂端）：**林缘风致垂梢丛**（梢部弯垂显著端
 * ——照片 [11] 梢部带叶明显弯垂个体谱 Inferred + 林缘个体可倾斜 [11]）。
 * 组合：弯垂域抬升（0.62–0.84 显著垂梢）+ 倾角域放（1.4–4.8° 林缘倾斜
 * 个体带）。
 */
const MOSO_SLOT4_PROFILE: BambooShapeProfile = {
  ...MOSO_SLOT0_PROFILE,
  /** 弯垂域：垂梢端抬升（风致垂梢个体谱上端——幅度 Unknown 工程域内上
   *  段）。【本资产特有（弯垂可见 Inferred [11] 工程上端映射）】 */
  tipDroopMin: 0.62,
  tipDroopSpan: 0.22,
  culmLeanMin: 1.4,
  culmLeanSpan: 3.4,
};

/**
 * slot-5 深混龄端组合（**龄相轴混置深端**）：**异龄深混丛**（1–5 龄混生
 * 常态的强化端——林龄结构完整的老竹林：当年新竹 + 壮龄 + 老秆全谱混置
 * Spec §5 [6][10] Verified 读向的谱宽上端）。组合：龄相谱宽抬升 0.9 +
 * 弯垂微放（0.46–0.62 老秆群梢垂相累计读向）。其余贴标准。
 */
const MOSO_SLOT5_PROFILE: BambooShapeProfile = {
  ...MOSO_SLOT0_PROFILE,
  /** 龄相谱宽：深混龄端 0.9（全龄谱近满幅——异龄混生常态 [6][10] 的强
   *  化读向；per-culm posHash 散布幅）。【本资产特有（异龄混生 Verified
   *  [6][10] 工程上端映射）】 */
  culmAgeMix: 0.9,
  tipDroopMin: 0.46,
  tipDroopSpan: 0.16,
};

/**
 * slot-6 龄相齐端组合（龄相轴混置浅端）：**同龄齐相丛**（新造同龄竹林
 * 读向——谱宽窄端；**非 Spec 自然常态锚**〔常态 = 混龄〕：同龄相为工程
 * 变体端——消费场景「新造竹径/竹屏」列植语境）。组合：龄相谱宽下压
 * 0.3（秆色近齐一 + 少量 posHash 抖动保非机械感）。其余贴标准。
 */
const MOSO_SLOT6_PROFILE: BambooShapeProfile = {
  ...MOSO_SLOT0_PROFILE,
  /** 龄相谱宽：齐相端 0.3（同龄新造林工程读向——变体端非常态锚记档；
   *  下限 >0 保留最小自然抖动）。【工程设定（消费场景变体端——常态混龄
   *  [6][10] 的对照端，非现实锚）】 */
  culmAgeMix: 0.3,
};

/**
 * slot-7 组合槽（**大体量 × 垂梢 × 深混龄**——成熟幽深竹相）：竹林背景
 * 主力相（远档消费主形态——上段体量 + 垂梢 + 全龄谱的三维组合；域
 * [12.8, 15.6] ⊂ 实测带）。组合：体量域上段 + 胸径上段（0.09–0.112）+
 * 弯垂域上段（0.56–0.74）+ 龄相谱宽 0.85 + 枝展放（0.82–1.25）。
 */
const MOSO_SLOT7_PROFILE: BambooShapeProfile = {
  ...MOSO_SLOT0_PROFILE,
  /** 体量域：组合槽上段 ≈14.2m（成熟幽深竹相——竹林背景主力相）。
   *  【本资产特有（实测带上段 × 姿态 × 龄相多维组合）】 */
  heightDomain: [12.8, 2.8],
  culmDiameterMin: 0.09,
  culmDiameterSpan: 0.022,
  tipDroopMin: 0.56,
  tipDroopSpan: 0.18,
  culmAgeMix: 0.85,
  branchReachMin: 0.82,
  branchReachSpan: 0.43,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（**体量 × 姿态〔弯垂〕 × 龄相混置**三差异轴展开——秆径
 * 随体量轴协同〔秆高-胸径正相关 [4][5] Inferred〕）：体量带 ≈10.8–14.6m
 * ⊆ 实测带 9.6–16.3（slot-1 小体量 / slot-0 锚 ≈12.5 / slot-2 大体量 /
 * slot-7 组合上段——**丛秆数轴不进槽差异**〔结构计数类跨槽恒等取 5 秆
 * ——表观丛密读向由 clumpRadius / branchReach 连续参数承载，缺口候选归
 * 族门〕）× 姿态（slot-3 挺拔〔弯垂 0.20–0.34 + 倾角 0.6–2.0°〕/ slot-4
 * 垂梢〔0.62–0.84 + 1.4–4.8° 林缘倾斜〕——弯垂常态带 [0.20, 0.84] ⊂
 * Unknown 工程域）× 龄相混置（slot-5 深混龄 0.9 / slot-6 齐相 0.3 /
 * slot-7 组合深端 0.85——谱宽带 [0.3, 0.9] ⊂ [0,1]）。**结构计数类**
 * （culmCount / nodeCount / branchesPerNode / clusterCardT 长度 /
 * culmTopology.radial·segs）与**身份类**（culmTaper / internode 全组 /
 * 卡宽与长宽比域 / culmMaterial 全组）由差量展开继承**逐位恒等**（计数
 * 位逐位同值 = 面数与 rng 消费次数恒等的结构性保证——断言 A2）；槽差异
 * 全部落连续形态参数；**preset 分源位不在槽 profile**（preset 维——
 * MosoCardPresetId 槽外恒定）。morphSeed 路由见 assets/
 * asset_bamboo_moso.asset（Step 3a 交付）。
 */
export const MOSO_SHAPE_PROFILES: BambooShapeProfile[] = [
  MOSO_SLOT0_PROFILE,
  MOSO_SLOT1_PROFILE,
  MOSO_SLOT2_PROFILE,
  MOSO_SLOT3_PROFILE,
  MOSO_SLOT4_PROFILE,
  MOSO_SLOT5_PROFILE,
  MOSO_SLOT6_PROFILE,
  MOSO_SLOT7_PROFILE,
];

/**
 * 毛竹 preset 色锚冻结表（**单源**：3b 材质配方（秆龄相两端 + 白粉灰调
 * + 叶两面色）/ 3c CROWN_PRESETS 双行（crown + crownPowder）/ 注册面 meta
 * swatch 全部从本导出 import 消费，注册面零手写十六进制〔IRIS_PRESET_
 * COLOR_ANCHORS 单源先例——**本 Step 键集提案，3b/3c 派遣简报冻结命名与
 * 键；实测涌现需回调时报回主代理对账后改**〕。数值依据 Spec §消费摘要 +
 * §5；色相方向全 Verified / RGB 绝对值工程设定；族内同绿对教训锁逐位
 * 复核归 3b/3c 派遣简报（本步 read-set 纪律不读既有色锚列）。
 */
export interface MosoPresetColorAnchors {
  /** 幼秆绿 #55854d（龄相 lerp 幼端——「幼秆绿色」[1][2] Verified 方向；
   *  (85,133,77)——G−R = 48 绿主相；与 MOSO_SLOT0.culmMaterial
   *  .culmColorYoung 同值冻结〔表内单源对账〕；3b 秆色 lerp 幼端 +
   *  default 卡 per-culm 龄相抖动的幼端锚） */
  culmYoung: number;
  /** 老秆绿黄 #7d9a55（龄相 lerp 老端——「老秆无毛、绿→绿黄」[1][2]
   *  Verified 方向；(125,154,85)——R−B = 40 黄绿尾〔绿黄直句的 RGB 侧〕；
   *  与 MOSO_SLOT0.culmMaterial.culmColorOld 同值冻结） */
  culmOld: number;
  /** 新竹白粉灰绿 #aebfaa（**powder 卡主锚**——「厚白粉」[1][2] Verified
   *  方向；(174,191,170) 高明度灰绿——绿底 + 白粉灰调叠加端；3b powder
   *  色层路由的秆面提亮端，default 卡幼龄秆近景微白读向共用〔统计位〕） */
  culmPowder: number;
  /** 叶上面深绿 #3e6f45（「上面（近轴）深绿」[1][8] Verified 方向；
   *  (62,111,69)——G−R = 49 深绿主相；3b 簇卡 SDF 近轴面色 + aLeafRand
   *  统计谱主锚；**卡内披针单叶轮廓 / 单叶长宽比 6.9–8.5〔实测 [4]
   *  Verified〕/ 每簇 2–4 叶归 3b SDF 内部**——锚记档供 3b 派遣简报） */
  leafUpper: number;
  /** 叶下面淡绿 #7fa570（「下面（离轴）淡绿」[1][8] Verified 方向；
   *  (127,165,112)——上面的提亮一档；3b 簇卡 SDF 离轴面色〔两面异色〕） */
  leafLower: number;
  /** 混龄远读冠色 #5f7f56（crown——default 卡远距混相：青绿秆基调 +
   *  深浅叶两面 + 龄相绿→绿黄混置〔Spec §7 远景「整体绿-绿黄混合调」
   *  Inferred 判读〕；(95,127,86)——RGB 近衡绿灰远读；3c CROWN_PRESETS
   *  default 行消费面，材质 GLSL 零消费） */
  crown: number;
  /** 新竹白粉远读冠色 #9db398（crownPowder——powder 卡远距读向端
   *  (157,179,152)：culmPowder 主导的亮灰绿远读；3c CROWN_PRESETS
   *  powder 行消费面——双卡冠色双行需求〔iris 双行同构〕） */
  crownPowder: number;
}

/** 毛竹 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a
 *  swatch / 3c 冠色行全部经本表；键集 = 秆三键〔幼端 / 老端 / 白粉〕+
 *  叶两面两键 + 冠双行两键〔七键——观秆双卡差分位；**本 Step 提案键集，
 *  3b/3c 派遣简报冻结**〕） */
export const MOSO_PRESET_COLOR_ANCHORS: MosoPresetColorAnchors = {
  culmYoung: 0x55854d,
  culmOld: 0x7d9a55,
  culmPowder: 0xaebfaa,
  leafUpper: 0x3e6f45,
  leafLower: 0x7fa570,
  crown: 0x5f7f56,
  crownPowder: 0x9db398,
};
