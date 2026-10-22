/**
 * runtime/procedural/tree/iris/irisShapeProfile —— 鸢尾 shapeProfile 数值面
 * （T015.1 Step 2，草本家族契约**首例实例化 = 草案创建同 Step**——契约 =
 * ../herb/herbShapeProfile（HerbShapeProfile 草案 2026-10-22，D37.2——本文件即
 * 其第一真实消费者，字段全消费锚点；第二例真实消费后契约转正定稿。若现字段
 * 缺口即停手报主代理走 D31.2，不静默改契约）。
 *
 * 职责：鸢尾 *Iris tectorum* Maxim.（鸢尾科 Iridaceae 鸢尾属鸡冠状附属物亚属
 * ——多年生常绿草本，地被/草本族首成员 + 鸢尾属首例）丛簇体量 / fan 构件 /
 * 花葶结构与花葶着花器官参数的**数值面**。全部数值依据
 * docs/research/iris-reference.md（**Spec Version 1.0**，2026-10-22 落盘——
 * 主代理 D38 终审 PASS 零修正；开工前 Spec Version 一致性校验通过〔任务书头
 * @1.0 = 当前 Spec 1.0〕）鸢尾自己的现实事实重定；逐字段三标注 + Evidence
 * Status 沿族先例组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 九项裁定 → 字段落位（015.1 任务书待裁决位，2026-10-22——执行依据
 *    不再复议）──
 *   Workflow = tree+herb 列（裁定 1）；HerbShapeProfile 草案创建（裁定 2——本
 *   Step 执行）；**草本株型 = 第四参考系**（裁定 3：根状茎丛簇 + 基生叶扇 fan +
 *   直立花葶——四轴差异 vs 树族骨架：无木质骨架轴 / 无分枝递归 / 苞片鞘内
 *   sequential 着花 / 体量中心在基部；**fan 不是干的退化是异构构件**——大型
 *   真比例叶卡直接自基盘放射）；**花卡跨域承接 = 消费先例 + 垂瓣/旗瓣双层异
 *   姿态新语言位**（裁定 4：朵级真比例花卡消费 T013 链先例 + 双层异姿态 SDF
 *   表达路径 3b 实现裁定）；**丛植语义 = 单株资产即丛簇单元**（裁定 5：多 fan
 *   3–6 + 花葶 2–4——Spec「丛簇是现实常态相」三线证据承重；散布成片归 T003
 *   恢复后承接记档）；风动 = 契约沿用 + 草本参数档（裁定 6——aSeed/aBend 零
 *   改动，薄叶大摆幅归 3b）；LOD 草本候选带 + M3 机位新档（裁定 7——见模块头
 *   LOD 预记）；**presets 双卡 + 白花 f. alba 承载机制否决记档**（裁定 8——
 *   default 盛花 ∥ foliage 纯叶；f. alba 变型级四线证据成立但花色全域翻转非
 *   参数位差分 + 双卡位结构已满 → 域外记档归族门变体线，syringa var. alba
 *   2026-10-19 同型判例直接复制）；草坪线归 Style（裁定 9）。
 *   器官账目（Step 1 三判据法）：**花建账跨族第九例·草本首例**（FRPS 花蓝紫
 *   径 10cm + NC State Showy + 白冠饰强识别 / 4–5 月春花身份季 + 观花草本族
 *   核心身份 / 垂瓣旗瓣双层 + 花葶着花 + 冠饰项目内无先例）；**果不建模第十
 *   八例**（无观果权威句 + 果期 6–8 月错位 + 蒴果六棱无观果语义）；苞片建账
 *   （大型绿剑状鞘蕾期似第二层叶——花葶顶部结构卡）；茎生叶小剑叶卡建账；
 *   根状茎 / 老鞘纤维 / 子房 @消费距离亚像素记档不建模；常绿宿存无 winter/
 *   autumn 键（花身份资产键控无先例——presetSplitsGeometry 人口不触发）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花 ∥ foliage 纯叶——「同槽同消费
 *    次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承 014.1 双包络 /
 *    观花子域卡序反转惯例跨族第七例同法）──
 *   ① 丛簇骨架（fan 位 / fan 内叶位 / 葶位 / 侧枝位 / 茎生叶位 / 苞片位 /
 *      花位候选）生成**全程不读 preset**——两卡源逐位同流（同 seed 同骨架）；
 *   ② **葶分配零 rng**：scapeCount 支葶自 fanCount 个 fan 的 rank 错位确定性
 *      选取（fan 发射序确定性规则——不消费 rng）；**花位零 rng 派生**：花位自
 *      苞片位按每苞花数位序确定性展开（rhipidia 蝎尾聚伞 sequential 读向的
 *      工程位）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管 /
 *      侧枝 / 茎生叶 / 苞片卡 + 花位 → 朵级双层花卡）；foliage = **葶系统
 *      全链路由关闭**（fan 叶卡恒全——常绿宿存叶扇为持存结构，营养株 / 花后
 *      态读向；葶系统候选足额生成后不进 buffer——rng 消费恒等不破）；对账
 *      不变量：**default.卡面 = foliage.卡面（35 fan 叶卡）+ 葶系统卡面（36
 *      = 茎生叶 6 + 苞片 12 + 花 18）**——结构性差分账目（双卡几何互异）；
 *      **preset 维零 profile 字段**（herb 契约无 preset 寻址路径）= 双卡 rng
 *      恒等的结构性保证（schema 封闭纪律）。
 *
 * ── 花葶着花记档带（朵级真比例器官参数面——IRIS_SCAPE_FLOWER_PARAMS 资产
 *    私有组，家族契约无花卡字段〔013.1 micromalus 先例语法〕；边界：花卡
 *    拆层与 v 域由 3a/3b 定，参数面不越界）──
 *   着花公式（志书双源 Verified [1][3]）：主轴苞片 2–3 × 每苞 1–2 花 + 顶部
 *   1–2 短侧枝 → **单葶系统典型 3–8 朵**；工程账目 = 主轴苞 2 × 2 花 + 侧枝
 *   2 × 1 苞 × 1 花 = **6 朵/葶**（典型带中位）× 葶 3 = 18 朵/丛簇；花梗 ≤1cm
 *   近贴葶（pedicel 0.01 上界锚）；苞片大型绿剑状鞘 5–7.5 × 2–2.5cm（FRPS
 *   主锚；FOC 下界 3.5 冲突记档——主锚中文志）蕾期似第二层叶；**垂瓣 3** =
 *   大型反折下垂 5–6 × ~4cm（FRPS 主锚；FOC 上界 5–7 冲突记档）顶端微凹 +
 *   中脉白鸡冠冠饰 + 冠饰周围深斑驳；**旗瓣 3** = 直立-平展 4.5–5 × ~3cm
 *   显著短于垂瓣（**姿态主锚 = 盛开平展**〔FRPS「花盛开时向外平展」= FOC
 *   "spreading horizontally at anthesis" 双源 anthesis 直句〕；NC State/照片
 *   短管状直立 = 蕾-半开时相端张力记档不采——单帧盛花态承诺）；**花柱瓣化 3**
 *   淡蓝 3.5cm 拱罩雄蕊（鸢尾科假花柱第三层近景视效）+ **黄药 2.5cm** 藏于
 *   花柱拱下 + 花被管细长 3cm 上端喇叭形；**垂瓣/旗瓣双层异姿态 = 新语言
 *   位**（3b 实现裁定——SDF 表达路径 Unknown 记档）；子房 1.8–2cm / 花丝白 /
 *   蕊位细节 @卡级亚像素归 3b 或记档不建模。
 *
 * ── 拓扑预算（模块头算术摘要——tests 参数面自检断言锚数据：模块头摘要 vs
 *    数据行一致性 + 拓扑展开，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕）──
 *   fan 叶卡 = fanCount 5 × fanLeafCount 7 = **35**（真比例剑叶卡——fan 即
 *   结构，无密度采样无存活映射）；
 *   葶系统 = scapeCount 3 葶 × [葶管 1 + 侧枝管 branchCount 2 + 茎生叶卡 2 +
 *   主轴苞片卡 2 + 侧枝苞片卡 2×1 + 花（2×2 + 2×1）= 6] = 葶管 3 + 侧枝管 6
 *   + 茎生叶卡 6 + 苞片卡 12 + 花 18；
 *   全丛簇账目 = **卡面 71（fan 叶 35 + 茎生叶 6 + 苞片 12 + 花 18）+ 管 9**；
 *   面数结构性上限 ≈ 卡面 71 × 2 + 管面 9 × (radial 5 × segs 4 × 2 = 40) =
 *   142 + 360 = **≈ 502 tri**（卡双面计、花卡单卡口径；垂瓣/旗瓣双层拆卡上探
 *   ≈ 570+——3a 定）。
 *
 * ── LOD 候选带与预算带首数据点预记（lod-spec §5.3 候选带流程——体量 ≈ 灌木
 *    1/3–1/6 推算带 High ~3300–6700 / Mid ~400–1700 / Low ~130–530；实测锁定
 *    归 3a 探针回写 §5.2 草本行）──
 *   **结构性越下界风险位记档（nandina 少大卡构型警示同型——Step 1 密度初值
 *   先验句）**：结构性上限 ≈ 502 tri < High 推算带下界 ~3300 一至两个位级
 *   ——草本大卡真比例构型卡少面少属结构性（vs 灌木 3888 小卡候选）；**候选带
 *   下界探针实测裁定归 3a**，越带报回主代理不自行调带。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——无 herb Baseline〔族级基建
 *    未建，D49 #2 第二例前 harness 就位〕→ 先例终值带参照 = 灌木族带 + 体量
 *    缩档推算）──
 *   fan 叶卡 = **真比例 1:1**（草本基生大叶即体量主体——卡宽 2–3cm ≈ 真叶宽
 *   主窗直配，vs 灌木卡 = 叶量质量单元 ×2–3 合并系数；卡内剑形轮廓 / 中部
 *   略宽纺锤加宽 / 平行纵脉弱表达 / 黄绿两色调归 3b SDF 内部）；丛簇满度 =
 *   fanCount 5 × fanLeafCount 7 × fanSpread 72–98° 结构性涌现（无密度场）。
 *   实测偏差 3a 探针回调记档（涌现值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：fan 绝对数（Spec Unknown①——照片 6–15+ 弱读 + 栽植间距消费端
 *   25–40cm〔散布密度参考非自然密度直证〕→ **工程定档 5**〔丛簇单元 3–6 fan
 *   中位 + 0.3–0.45m 园艺丛体量档〕）；fan 内叶数（志书无直句——Step 1 按照
 *   片读向 5–8 → **工程定档 7** 中位）；花葶绝对数（志书无整株直句 → **工程
 *   定档 3**〔Step 1 花葶 2–4 中位〕）；扇形展开角绝对值（「稍弯曲 / 扇形
 *   放射」定性 Verified 四端点 → **工程定档 72–98°**）；fan 基盘散布绝对值
 *   （丛簇等径 Verified [5] → 工程换算 0.36）；葶径绝对值（「花茎光滑圆截面」
 *   定性 → 工程定档 0.007 比率 ≈ 5.5mm 径）。不建模：果（裁定三判据否决第十
 *   八例——蒴果 4.5–6 × 2–2.5cm 六棱 3 瓣裂 [1][3]；果期 6–8 月与花期 4–5
 *   错位）；根状茎（二歧分枝机制 [1] + 土表成熟 [5]——地下 / @消费距离亚像素，
 *   丛簇扩展机制以 fanCount 消费承载）；老鞘纤维（基部纤维 [1][3] 亚像素）；
 *   子房（1.8–2cm [1][3] 包于苞片内亚像素）；白花 f. alba（裁定 8 承载机制
 *   否决——变型级四线证据 [1][3][5]+P3 域外记档归族门变体线）；Pink/
 *   Variegated 品种域（Spec §6 记档不建）；朵级逐日开闭节律（Spec Unknown④
 *   ——单帧盛花态承诺零时相）；花葶顶部花残序（花后态归 foliage 卡读向）。
 *
 * 边界：鸢尾资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享 rng
 *      恒等〕+ slot→profile 路由，见 assets/asset_herb_iris.asset，Step 3a
 *      交付）；**三域卡组 v 域（fan 叶卡 / 葶系统卡 / 皮管——阈值由 3a 定）与
 *      花卡宽单源由 3a 几何导出、参数面不越界**；M3 草本机位档首定义（裁定 7
 *      ——0.4m 主体 ×~7 ≈ 3m；朵级判读 1.5m 近帧合法：> near(1m) + 丛半径
 *      (0.25m)；VIEW_TARGET_Y ≈ 0.2 丛簇中点归 3c）；蓝紫花远读 crownBlossom
 *      冠色行承载（蓝紫键登账——键级计数对账归 3c 实数回填；本步 read-set
 *      纪律不读 registry）；taxonomy Iridaceae 族级共享面加行归 Step 3a 入口
 *      面（本步只落 profile）；比率字段以 heightDomain 涌现株高为基；角度
 *      字段以度存、弧度算；颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责工作
 *      色域转换。
 */
import type { HerbShapeProfile } from '../herb/herbShapeProfile';

/** 结构级双卡分源键（015.1 待裁决位 8——**观花子域卡序反转惯例跨族第七例**：
 *  default = 盛花身份卡（「花期 4-5 月」[1][3][5] 盛花窗株级统计态——蓝紫花
 *  点 + 黄绿叶扇丛，观花资产 default 即身份卡〔散布链恒 default〕）∥
 *  foliage = 纯叶丛簇态（T024 'foliage' id 域消费者——营养株 / 花后常绿叶扇
 *  丛〔葶系统全链路由关闭，模块头设计③〕）；命名沿 yedoensis/…/syringa/
 *  nerium presetSplitsGeometry 先例。无变体卡（f. alba 裁定 8 否决）、无
 *  autumn/winter 键（常绿宿存 + 花身份资产键控无先例 ⇒ presetSplitsGeometry
 *  人口不触发）。 */
export type IrisCardPresetId = 'default' | 'foliage';

/**
 * 花葶着花器官参数组（**资产私有——家族契约无花卡字段**〔013.1 micromalus
 * 先例语法：几何 1 卡 = 1 器官位，SDF 绘制归 3b〕；全部【本资产特有】——
 * 草本花葶着花语言的族内共性候选待第二例再评，不进草案契约）。数值依据
 * Spec §消费摘要 + §2 硬数值表；**计数类跨槽恒等**（着花公式结构位）。
 */
export interface IrisScapeFlowerParams {
  /** 主轴苞片数（「苞片2-3枚」FRPS [1] ＝ "spathes 2 or 3" FOC [3]——工程取
   *  主锚带下中位 2〔3 为上端记档——预算位〕）。【结构计数类：槽间恒等】
   *  【本资产特有（Verified [1][3]）】 */
  bractCountMain: number;
  /** 侧枝苞片数（短侧枝的缩减苞——志书侧枝苞片数无独立直句，着花公式侧枝
   *  构件工程定档 1）。【结构计数类：槽间恒等】【本资产特有（工程设定——
   *  侧枝短缩带工程档）】 */
  bractCountBranch: number;
  /** 主轴每苞花数（「内包含有1-2朵花」FRPS [1] ＝ "1- or 2-flowered" FOC [3]
   *  ——工程取上中位 2〔主轴 2–6 朵典型 2–3 的中位配对〕）。【结构计数类：
   *  槽间恒等】【本资产特有（Verified [1][3]）】 */
  flowersPerBractMain: number;
  /** 侧枝每苞花数（侧枝短缩减退工程定档 1）。【结构计数类：槽间恒等】
   *  【本资产特有（工程设定）】 */
  flowersPerBractBranch: number;
  /** 苞片长域下限（米，min + rng×span——「长5-7.5厘米」FRPS [1] 主锚〔FOC
   *  3.5–7.5 [3] 下界冲突记档——主锚中文志〕→ 0.050–0.075）。【本资产特有
   *  （Verified [1][3] 冲突记档）】 */
  bractLengthMin: number;
  /** 苞片长域跨度（米）。【本资产特有（同上）】 */
  bractLengthSpan: number;
  /** 苞片宽域下限（米——「宽2-2.5厘米」[1][3] → 0.020–0.025；大型苞片蕾期
   *  似第二层叶的尺度基）。【本资产特有（Verified [1][3]）】 */
  bractWidthMin: number;
  /** 苞片宽域跨度（米）。【本资产特有（同上）】 */
  bractWidthSpan: number;
  /** 花径主锚（米——「直径约10厘米」FRPS [1] ＝ "ca. 10 cm in diam." FOC [3]
   *  志书主锚；NC State "6 inches〔15cm〕" [5] 园艺全展垂瓣展幅端冲突记档——
   *  主锚 10cm ± 全展端记档；朵级全展姿态的尺度锚）。【本资产特有
   *  （Verified [1][3] / 冲突端记档 [5]）】 */
  flowerDiameter: number;
  /** 垂瓣（外轮裂片）长域下限（米——「长5-6厘米」FRPS [1] 主锚〔FOC 5–7 [3]
   *  上界冲突记档〕→ 0.050–0.060）。【本资产特有（Verified 冲突记档）】 */
  fallLengthMin: number;
  /** 垂瓣长域跨度（米）。【本资产特有（同上）】 */
  fallLengthSpan: number;
  /** 垂瓣宽（米——「宽约4厘米」[1][3] 单锚 ca. 4cm）。【本资产特有
   *  （Verified [1][3]）】 */
  fallWidth: number;
  /** 旗瓣（内轮裂片）长域下限（米——「长4.5-5厘米」[1][3] → 0.045–0.050；
   *  **显著短于垂瓣**的双层比例基）。【本资产特有（Verified [1][3]）】 */
  standardLengthMin: number;
  /** 旗瓣长域跨度（米）。【本资产特有（同上）】 */
  standardLengthSpan: number;
  /** 旗瓣宽（米——「宽约3厘米」[1][3] 单锚）。【本资产特有（Verified）】 */
  standardWidth: number;
  /** 花柱分枝长（米——「淡蓝色，长约3.5厘米」[1] ＝ "pale bluish violet, ca.
   *  3.5 cm" [3]——瓣化假花柱第三层近景视效的尺度锚）。【本资产特有
   *  （Verified [1][3]）】 */
  styleLength: number;
  /** 雄蕊长（米——「长约2.5厘米，花药鲜黄色」[1] ＝ "Stamens ca. 2.5 cm;
   *  anthers bright yellow" [3]——藏于花柱拱下的近景点缀）。【本资产特有
   *  （Verified [1][3]）】 */
  antherLength: number;
  /** 花被管长（米——「细长，长约3厘米，上端膨大成喇叭形」[1] ＝ "Perianth
   *  tube slender, to 3 cm" [3]——上端锚）。【本资产特有（Verified [1][3]）】 */
  perianthTubeLength: number;
  /** 花梗长（米——「花梗甚短」[1] ＝ "pedicel to 1 cm" [3] 上界锚——近无梗
   *  贴葶 vs 长梗垂头型的差分位）。【本资产特有（Verified [1][3]）】 */
  pedicelLength: number;
  /** 茎生叶尺度乘子（茎生叶卡 = 基生叶卡 × 本值——「中、下部有1-2枚茎生叶」
   *  [1][3] 无尺寸直句，小型剑叶读向工程定档）。【本资产特有（工程设定——
   *  Unknown 工程档）】 */
  caulineLeafScale: number;
}

/** 花葶着花器官参数（着花公式：主轴 2 苞 × 2 花 + 侧枝 2 × 1 苞 × 1 花 =
 *  **6 朵/葶** ⊂ 单葶系统典型 3–8 朵中位；模块头拓扑摘要的账目基）。 */
export const IRIS_SCAPE_FLOWER_PARAMS: IrisScapeFlowerParams = {
  bractCountMain: 2,
  bractCountBranch: 1,
  flowersPerBractMain: 2,
  flowersPerBractBranch: 1,
  bractLengthMin: 0.05,
  bractLengthSpan: 0.025,
  bractWidthMin: 0.02,
  bractWidthSpan: 0.005,
  flowerDiameter: 0.1,
  fallLengthMin: 0.05,
  fallLengthSpan: 0.01,
  fallWidth: 0.04,
  standardLengthMin: 0.045,
  standardLengthSpan: 0.005,
  standardWidth: 0.03,
  styleLength: 0.035,
  antherLength: 0.025,
  perianthTubeLength: 0.03,
  pedicelLength: 0.01,
  caulineLeafScale: 0.55,
};

/**
 * slot-0 标准组合初值（锚点形态）：**庭园栽培中龄根状茎丛簇盛花个体**——整株
 * 高锚 **≈0.39m**（园艺带 [0.30, 0.45]m〔NC State Dimensions 高幅同带 [5]
 * Verified 单源——高≈宽等径丛簇；照片带 0.4–1m 群植老丛域外上端记档〕中位
 * 段）、**多 fan 密簇 + 近等高花葶竖线**（fan 5 × 叶 7 = 35 真比例剑叶卡 +
 * 葶 3 × 6 花 = 18 朵蓝紫大花——丛簇单元裁定 5）、密簇 72–98° 展开扇。
 * 结构计数类（fanCount / fanLeafCount / scape 全组计数）与叶身份类（叶长宽比
 * 域）全槽恒等；槽差异全部落连续形态参数。
 */
export const IRIS_SLOT0_PROFILE: HerbShapeProfile = {
  // ── 丛簇体量与包络 ──
  /** 逐槽体量域 [min, span]：slot-0 锚 **0.35–0.43m**（园艺带 [0.30, 0.45]
   *  [5] 中位段——叶典型带 30–45cm + 花葶 20–40cm 域重叠的整株涌现带；全槽
   *  域 ⊆ [0.30, 0.45]。**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值
   *  （草本薄叶大摆幅档归 3b——裁定 6）。【体量域机制 = 家族共性候选；域锚
   *  = 本资产特有（园艺带 Verified 单源 [5] + 双口径域重叠 Verified [1][3]
   *  工程主窗映射）】 */
  heightDomain: [0.35, 0.08],
  /** 丛簇宽 / 整株高。**高≈宽等径主锚**（NC State Dimensions 高幅同带
   *  0.3–0.45m × 0.3–0.45m [5]——Clumping 等径丛簇）→ slot-0 = **1.00**；
   *  **不动几何只进包络读向**（物理冠幅涌现由 fanBaseRadius + fanSpread +
   *  fanArch + 叶长外伸共构——探针核涌现 w/h 对本值，越带即回调物理轴不动
   *  本设计位）。【机制 = 家族共性候选；值 = 本资产特有（等径丛簇 Verified
   *  [5] 工程映射）】 */
  clumpWidthRatio: 1.0,
  /** 丛簇不对称（fan 方位抖动幅度缩放）。0.30 = 工程中位（二歧分枝方位散布
   *  的丛簇规整度；槽 7 覆写抬升）。【机制 = 家族共性候选；幅度 = 工程设定】 */
  clumpAsymmetry: 0.3,

  // ── fan 构件与基生叶卡 ──
  /** 丛簇 fan 数。Spec Unknown①（fan 绝对数志书零句——照片 6–15+ fan 弱读
   *  + 丛簇单元裁定 5「多 fan 3–6」）→ **工程定档 5**（0.3–0.45m 园艺丛体量
   *  档中位 + 预算位〔5 fan × 7 叶 = 35 卡拓扑基，模块头〕）。【结构计数类：
   *  槽间恒等】；【fan 数机制 = 家族共性候选；值 = 工程设定（Unknown 绝对档
   *  工程定档——丛簇单元带 + 预算位取档依据记档）】 */
  fanCount: 5,
  /** fan 内叶数（单 fan 剑叶卡位——equitant 套迭 2 列基生成扇的卡位拓扑）。
   *  志书无直句（Step 1 Unknown——照片读向 5–8 叶/fan）→ **工程定档 7** 中位。
   *  【结构计数类：槽间恒等】【工程设定——fan 采样计划位（照片读向带 + 预算
   *  折衷）】 */
  fanLeafCount: 7,
  /** fan 扇形展开角域下限（度——fan 平面内总展开角）。方向 = equitant 2 列
   *  成扇 + 「spreading at base」[5] + P1/P4 剑叶扇形放射直读（四端点定性
   *  Verified）→ **工程定档 72°** 下限（开展扇中位带下端——近直立微弯的主
   *  展开相；探针回调）。【机制 = 家族共性候选；值 = 工程设定（方向 Verified
   *  [1][2][4][5]+P1/P4，绝对值工程）】 */
  fanSpreadMin: 72,
  /** fan 展开角域跨度（72–98° 域——fan 间展开散布：聚拢 ↔ 开展个体谱）。
   *  【同上】 */
  fanSpreadSpan: 26,
  /** fan 外弯拱曲率（「叶……稍弯曲」FRPS [1] ＝ "curved" FOC [3]——剑叶上段
   *  向外弯拱的曲率侧；与 fanSpread 展开侧两段共构 fan 姿态）。幅度 **0.38**
   *  = 工程设定（近直立微弯主相的中位拱；探针回调）。【机制 = 家族共性候选；
   *  值 = 工程设定（方向 Verified [1][3]）】 */
  fanArch: 0.38,
  /** fan 基盘散布半径 / 整株高（根状茎二歧分枝的 fan 间散布——「丛簇 0.4–1m
   *  照片带 + Clumping」[5]+P1/P4 的丛基几何位）。**工程换算 0.36**（等径
   *  丛半宽 ~0.195m × 发射域 ~75% ≈ 0.14m / 0.39m——fan 发射点分布域；涌现
   *  冠幅对 clumpWidthRatio 探针核对）。【机制 = 家族共性候选；值 = 本资产
   *  特有（等径丛簇 Verified [5]+P1/P4 工程换算）】 */
  fanBaseRadius: 0.36,
  /** 叶卡宽域下限（**宽 / 整株高** 比率——真比例 1:1 叶卡 allometric 定比）。
   *  0.058–0.067 × h → 涌现宽 0.020–0.029m ⊂ **真叶宽 2–3cm 主窗**（「宽
   *  1.5-3.5 厘米」[1][3] 全带内典型窗——宽剑形判据位 vs 近缘种 <1.5cm）；
   *  fan 尺度差异轴主载体（槽 3/4 相对覆写）。【机制 = 家族共性候选；值 =
   *  本资产特有（真叶域 Verified [1][3] × allometric 映射）】 */
  leafWidthRatioMin: 0.058,
  /** 叶卡宽域跨度（比率域宽——fan 间叶幅散布）。【同上】 */
  leafWidthRatioSpan: 0.009,
  /** 叶卡长宽比域下限（叶长 = 宽 × 长宽比涌现 → 0.725–1.005 × h ≈ 0.25–
   *  0.43m ⊂ **真叶长典型带 30–45cm**〔「长15-50厘米」[1][3] 全带内主窗〕
   *  ——极端配对微超整株高上界属域内现实〔叶 15–50cm 全域〕，探针核涌现带
   *  记档）。【叶身份：槽间恒等】【长宽比域类 = 家族共性候选；值 = 本资产
   *  特有（真叶长/宽独立域配对推断 [1][3]——aspect 由长宽数值推导
   *  Inferred）】 */
  leafAspectMin: 12.5,
  /** 叶卡长宽比域跨度（12.5–15.0——剑形纵长主形带；宽剑形「中部略宽」纺锤
   *  加宽轮廓归 3b SDF 内部）。【叶身份：槽间恒等】【同上】 */
  leafAspectSpan: 2.5,

  /** 花葶构件（3a 消费——近等高竖线穿插 + 着花公式结构基；苞片/花器官尺寸
   *  = IRIS_SCAPE_FLOWER_PARAMS 资产私有组）。 */
  scape: {
    /** 丛簇花葶数。志书无整株直句 → **工程定档 3**（Step 1 丛簇单元「花葶
     *  2–4」中位 + 着花账目位〔3 葶 × 6 花 = 18 朵，模块头〕；P1 丛簇 8+ 葶
     *  为群植老丛域外端记档）。【结构计数类：槽间恒等】；【葶数机制 = 家族
     *  共性候选；值 = 工程设定（丛簇单元带 + 预算位）】 */
    scapeCount: 3,
    /** 花葶高度比率域下限（高 / 整株高——**近等高语义**：「花茎……高 20-40
     *  厘米」[1][3] 与叶丛 15–50 域重叠 → 花葶与叶丛近等高至略高出〔Inferred
     *  判读 + P1 佐证〕；0.74–0.94 × h → 涌现 0.26–0.40m ⊂ 20–40cm 志书域
     *  Verified）。【机制 = 家族共性候选；值 = 本资产特有（双口径域重叠
     *  Verified [1][3] + 近等高 Inferred 判读 [P1] 工程映射）】 */
    scapeHeightMin: 0.74,
    /** 花葶高度比率域跨度（0.74–0.94——葶群近等高散布带）。【同上】 */
    scapeHeightSpan: 0.2,
    /** 花葶径 / 整株高（「花茎光滑」[1] 圆截面单轴——细圆截面显著细于剑叶宽
     *  的竖线-剑面粗细对比〔Inferred 比例综合〕→ 0.007 × h ≈ 5.5mm 径工程
     *  档）。【机制 = 家族共性候选；值 = 工程设定（光滑圆截面定性 Verified
     *  [1] + 比例 Inferred [1]+P1）】 */
    scapeRadiusRatio: 0.007,
    /** 每葶短侧枝数（「顶部常有1-2个短侧枝」FRPS [1] ＝ "1- or 2-branched"
     *  FOC [3]——**无递归的一次性二歧位**；工程取上中位 2）。【结构计数类：
     *  槽间恒等】【机制 = 家族共性候选；值 = 本资产特有（Verified [1][3]
     *  带内取档）】 */
    branchCount: 2,
    /** 短侧枝挂点 t 序列（「顶部常有」顶部域采样计划——沿葶轴弧长 0.78/0.92；
     *  长度 = branchCount = 2）。【结构计数类：槽间恒等】【工程设定——采样
     *  计划位（顶部域定性 Verified [1][3] + 分布工程）】 */
    branchT: [0.78, 0.92],
    /** 每葶茎生叶数（「中、下部有1-2枚茎生叶」[1] ＝ "1- or 2-leaved" [3]——
     *  非裸葶构件；工程取上中位 2）。【结构计数类：槽间恒等】【机制 = 家族
     *  共性候选；值 = 本资产特有（Verified [1][3] 带内取档）】 */
    caulineLeafCount: 2,
    /** 茎生叶挂点 t 序列（「中、下部」域采样计划——沿葶轴弧长 0.30/0.48；
     *  长度 = caulineLeafCount = 2）。【结构计数类：槽间恒等】【工程设定——
     *  采样计划位（中下部域定性 Verified [1][3] + 分布工程）】 */
    caulineLeafT: [0.3, 0.48],
    /** 葶管径向分段。**工程定档 5**（细管近景圆度档——M3 草本机位 3m 帧 5.5mm
     *  径管的周向采样；侧枝管同拓扑消费）。【结构计数类：槽间恒等】【工程
     *  设定（面数档）】 */
    radial: 5,
    /** 葶管环段数。**工程定档 4**（0.26–0.40m 直立光滑单轴的轴向分段——与葶
     *  长级匹配）。【结构计数类：槽间恒等】【工程设定（面数档）】 */
    segs: 4,
  },
};

/**
 * 鸢尾 preset 色锚冻结表（**三处同源色锚对账导出——单源**：3b 材质配方
 * （花三层色〔垂瓣蓝紫主调 / 深斑驳-旗瓣深端 / 白冠饰 / 花柱淡蓝 / 黄药〕+
 * 叶黄绿 + 花葶绿 + 苞片绿）/ 3c CROWN_PRESETS 双行（crownBlossom +
 * crownFoliage）/ 注册面 meta swatch 全部从本导出 import 消费，注册面零手写
 * 十六进制**〔MICROMALUS_PRESET_COLOR_ANCHORS DAG 先例 + nerium 十键表结构
 * ——**本 Step 键集提案，3b/3c 派遣简报冻结命名与键；实测涌现需回调时报回
 * 主代理对账后改**〕。数值依据 Spec §消费摘要 + §5.2 花色相 + §5.1 叶面
 * （花蓝紫 [1][3][5]+P2 / 白冠饰三源 / 花柱淡蓝 [1][3] / 黄药 [1][3] / 叶
 * 黄绿 [1][3] / 苞片绿 [1]）。
 */
export interface IrisPresetColorAnchors {
  /** 垂瓣瓣面蓝紫主调 #8679c4（**花色主锚**——「花蓝紫色」FRPS [1] ＝
   *  "Flowers bluish violet" FOC [3] + NC State Blue/Purple/Lavender [5] +
   *  P2 承重 "violet-blue/lavender-purple 垂瓣" 直读；(134,121,196)——
   *  B−R = **62 蓝紫主相**（bluish violet 的 B 偏置 RGB 侧）+ B−G = 75；
   *  default 花卡垂瓣瓣面主色〔3b aLeafRand 统计谱消费——同花深浅双谱
   *  [P2]〕） */
  flowerViolet: number;
  /** 花深端 #564a8c（**双层深浅双谱的深端**——FOC "mottled darker around
   *  crest" [3] 垂瓣深斑驳 + P2 承重「旗瓣深蓝紫 + 垂瓣爪部深紫脉纹」；
   *  (86,74,140)——B−R = 54 深蓝紫端；旗瓣深端 + 垂瓣斑驳脉纹双消费键
   *  〔3b 花卡 SDF 域色〕） */
  flowerDeep: number;
  /** 垂瓣中脉白鸡冠冠饰 #f4f1ea（**种级最强近景识别特征**——「中脉上有不
   *  规则的鸡冠状附属物」FRPS [1] ＝ "conspicuous, white, irregularly
   *  toothed crest" FOC [3] ＝ "fringed crest of white on purple" NC State
   *  [5] 三源 + P2 白色鸡冠饰线直读承重；(244,241,234) 近白微暖——**白 on
   *  紫对比结构**〔近景点缀三色之首〕；3b 垂瓣中脉冠饰域色） */
  crestWhite: number;
  /** 花柱分枝淡蓝 #a9b4d9（「花柱分枝扁平，**淡蓝色**，长约3.5厘米」FRPS [1]
   *  ＝ "Style branches **pale bluish violet**" FOC [3]——瓣化假花柱第三层
   *  视效；(169,180,217)——B−R = 48 淡蓝端 + 高明度；3b 花柱拱域色） */
  styleBlue: number;
  /** 花药鲜黄 #e8c63c（「花药**鲜黄色**」FRPS [1] ＝ "anthers **bright
   *  yellow**" FOC [3]——藏于花柱拱下的近景点缀；(232,198,60) 高饱和黄；
   *  3b 药位域色——近景点缀三色之二） */
  antherYellow: number;
  /** 叶黄绿锚 #7a9a48（default/foliage 共用叶扇底色——「叶基生，**黄绿色**」
   *  FRPS [1] ＝ "yellowish green" FOC [3]（**黄绿非纯绿——叶绿卡取黄绿调**
   *  Spec 裁定输入）；(122,154,72)——G−R = 32 绿主相 + **R−B = 50 黄绿尾**
   *  〔黄绿直句的 RGB 侧——族内既有叶绿全列最黄端〕；**同绿对教训锁：≠
   *  euonymus 0x356844 / ≠ pittosporum 0x31623e / ≠ viburnum 0x2e5e40 /
   *  ≠ nandina 0x2c5a4c / ≠ hibiscus 0x3a6344 / ≠ rosa 0x2f5a37 /
   *  ≠ rhododendron 0x335c46 / ≠ camellia 0x27523d / ≠ gardenia 0x41723a
   *  / ≠ syringa 0x2e5947 / ≠ nerium 0x295b39 / ≠ osmanthus 0x38683a /
   *  ≠ cercis 0x40703a / ≠ lagerstroemia 0x55924d / ≠ micromalus 0x6aa14d
   *  逐位**〔十五成员全列核验——最黄端 0x6aa14d R−B=29 的 1.7 倍黄尾〕）；
   *  两面性与平行脉肋归 3b） */
  leaf: number;
  /** 花葶绿 #6e9450（**皮语言组不设裁定的材质侧落位**——「花茎光滑」[1] 无
   *  色直句，草本绿茎 Inferred → 工程档；(110,148,80) 略深于叶锚的黄绿同调
   *  ——葶管/侧枝管材质色单源键防 3b 手写；茎生叶卡共用〔小型剑叶同调〕） */
  scape: number;
  /** 苞片绿 #83a455（「苞片2-3枚，**绿色，草质，边缘膜质，色淡**」FRPS [1]
   *  Verified 定性——蕾期似第二层叶的大型绿鞘；(131,164,85) 草质色淡端 =
   *  叶锚的提亮一档；3b 苞片卡域色〔缘膜质淡边归 3b SDF 内部〕） */
  bract: number;
  /** 盛花远距混相冠色 #798579（crownBlossom——**蓝紫花点 + 黄绿叶扇混相**：
   *  flowerViolet ×0.32 + flowerDeep ×0.13 + leaf ×0.55 派生（盛花窗
   *  「花期4-5月」[1][3][5] 株级统计态——18 朵 × 10cm 花径 on 0.39m 丛簇的
   *  花盖度高位读向）→ (121,133,121)——RGB 近衡的蓝紫-黄绿混相远读；3c
   *  CROWN_PRESETS default 行消费面，材质 GLSL 零消费；**蓝紫键登账**承载行
   *  〔键级计数对账归 3c 实数回填〕） */
  crownBlossom: number;
  /** 纯叶远距冠色 #8baf54（crownFoliage——foliage 卡常绿叶扇远距读向端
   *  (139,175,84)——叶黄绿锚的远距提亮派生〔G−R = 36 绿主相 + R−B = 55
   *  黄绿尾〕；3c CROWN_PRESETS foliage 行消费面——双卡 default 盛花 ∥
   *  foliage 纯叶的冠色双行需求〔nerium/rosa/camellia 同构〕；**族内同绿对
   *  教训锁：≠ rosa #40704a / ≠ camellia #3a5f4c / ≠ rhododendron #417050
   *  / ≠ gardenia #5c7f4b / ≠ cercis #517548 / ≠ syringa crownLeaf
   *  #3c765f / ≠ osmanthus crownLeaf #496b4b / ≠ nerium #377b4d 逐位**
   *  〔既有冠色绿全列核验——最亮黄绿端〕） */
  crownFoliage: number;
}

/** 鸢尾 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch /
 *  3c 冠色行全部经本表；键集 = 花三层五键〔蓝紫主调 / 深端 / 白冠饰 / 淡蓝
 *  花柱 / 黄药〕+ 叶/葶/苞三绿 + 冠双行十键〔nerium 十键组织的草本三层花被
 *  差分位——**本 Step 提案键集，3b/3c 派遣简报冻结**〕） */
export const IRIS_PRESET_COLOR_ANCHORS: IrisPresetColorAnchors = {
  flowerViolet: 0x8679c4,
  flowerDeep: 0x564a8c,
  crestWhite: 0xf4f1ea,
  styleBlue: 0xa9b4d9,
  antherYellow: 0xe8c63c,
  leaf: 0x7a9a48,
  scape: 0x6e9450,
  bract: 0x83a455,
  crownBlossom: 0x798579,
  crownFoliage: 0x8baf54,
};

/**
 * slot-1 小体量端组合（**本资产体量档差异轴下段**）：**年轻/新栽丛 ≈0.32m**
 * （园艺带 [0.30, 0.45] 下段——新栽个体 / 幼龄根状茎初分枝丛〔NC State 栽植
 * 参数语境 [5]〕；域 [0.30, 0.35] ⊆ 园艺带〔下界 0.30 = 带界〕）。组合：
 * 体量域下移 + 冠幅比微收（0.96 幼丛紧凑）+ 基盘收（0.34——幼龄二歧分枝初
 * 代 fan 聚拢）+ 外拱微收（0.36）。其余贴标准（小体量 = 尺度维差异非形态维
 * ——fan/葶结构计数恒等）。
 */
const IRIS_SLOT1_PROFILE: HerbShapeProfile = {
  ...IRIS_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈0.32m（园艺带下段；**上下限均在 [0.30, 0.45] 内**——
   *  下界 0.30 = 带界内贴边）。【本资产特有（栽培丛体量域槽内展开）】 */
  heightDomain: [0.3, 0.05],
  clumpWidthRatio: 0.96,
  fanBaseRadius: 0.34,
  fanArch: 0.36,
};

/**
 * slot-2 大体量端组合（体量档差异轴上段）：**成熟老丛 ≈0.42m**（园艺带上段
 * ——照片带 0.4–1m 的下段个体〔P1 大丛簇 / P4 群植丛〕；域 [0.40, 0.45] ⊆
 * 园艺带——**上限 0.45 = 带界贴边**〔>0.45m 群植老丛域外记档〕）。组合：
 * 体量域上移 + 冠幅比微放（1.02 成熟丛开展）+ 基盘放（0.37——多代二歧分枝
 * fan 散布）+ 展开角微放（74–100°）。
 */
const IRIS_SLOT2_PROFILE: HerbShapeProfile = {
  ...IRIS_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈0.42m（园艺带上段——上限 0.45 带界贴边；0.4–1m 照片
   *  带上端群植老丛域外记档）。【本资产特有（栽培丛体量域槽内展开）】 */
  heightDomain: [0.4, 0.05],
  clumpWidthRatio: 1.02,
  fanBaseRadius: 0.37,
  fanSpreadMin: 74,
  fanSpreadSpan: 26,
};

/**
 * slot-3 叶盛端组合（**叶:葶比例轴叶盛端**——fan 尺度大 + 葶比低）：**营养
 * 生长盛个体**（叶大葶低——双口径域重叠的下端读向：叶丛掩葶相〔花葶显著低
 * 于叶上端的个体谱，Inferred〕）。组合：叶宽比域上移（0.062–0.070——fan
 * 尺度相对大 = 本资产 fan 尺度差异轴载体）+ 葶高域下压（0.68–0.82）+ 冠幅
 * 比放（1.03 叶量宽展）+ 外拱微放（0.40 叶重外弯）。
 */
const IRIS_SLOT3_PROFILE: HerbShapeProfile = {
  ...IRIS_SLOT0_PROFILE,
  leafWidthRatioMin: 0.062,
  leafWidthRatioSpan: 0.008,
  clumpWidthRatio: 1.03,
  fanArch: 0.4,
  scape: {
    ...IRIS_SLOT0_PROFILE.scape,
    /** 葶高域：叶盛端下压（营养生长相——葶低于叶丛端；涌现 0.68–0.82 × h）。
     *  【本资产特有（双口径域重叠下端读向 Inferred）】 */
    scapeHeightMin: 0.68,
    scapeHeightSpan: 0.14,
  },
};

/**
 * slot-4 葶盛端组合（叶:葶比例轴葶盛端——fan 尺度小 + 葶比高）：**花期盛葶
 * 个体**（葶高出叶丛端——P1 承重「花葶与叶丛近等高」的上端个体谱：葶微高
 * 出 + 花显读向）。组合：叶宽比域下移（0.054–0.062——fan 相对小）+ 葶高域
 * 抬升（0.84–1.02）+ 冠幅比收（0.94 葶线主导的窄丛）+ 展开角微收（68–92°
 * 叶束让位葶线）。
 */
const IRIS_SLOT4_PROFILE: HerbShapeProfile = {
  ...IRIS_SLOT0_PROFILE,
  leafWidthRatioMin: 0.054,
  leafWidthRatioSpan: 0.008,
  clumpWidthRatio: 0.94,
  fanSpreadMin: 68,
  fanSpreadSpan: 24,
  scape: {
    ...IRIS_SLOT0_PROFILE.scape,
    /** 葶高域：葶盛端抬升（盛葶相——近等高至上端；涌现 0.84–1.02 × h）。
     *  【本资产特有（P1 近等高读向上端工程映射）】 */
    scapeHeightMin: 0.84,
    scapeHeightSpan: 0.18,
  },
};

/**
 * slot-5 疏朗端组合（**疏密轴疏端**）：**开展散丛个体**（fan 展开宽 + 基盘
 * 散布大——丛内透光疏朗读向；受光开展叶扇谱〔Inferred——「spreading at
 * base」[5] 开展端〕）。组合：展开角上移（88–118° 宽扇）+ 基盘放（0.42 散
 * 布）+ 外拱加深（0.46 开展弯拱）+ 冠幅比放（1.10）+ 丛形微散（asymmetry
 * 0.34）。
 */
const IRIS_SLOT5_PROFILE: HerbShapeProfile = {
  ...IRIS_SLOT0_PROFILE,
  clumpWidthRatio: 1.1,
  clumpAsymmetry: 0.34,
  fanSpreadMin: 88,
  fanSpreadSpan: 30,
  fanArch: 0.46,
  fanBaseRadius: 0.42,
};

/**
 * slot-6 密聚端组合（疏密轴密端）：**直立密聚丛**（fan 展开窄 + 基盘紧聚
 * ——「近直立」主相极端端：密列直立叶扇的新栽/幼密丛读向〔Inferred〕）。
 * 组合：展开角下压（58–78° 窄扇）+ 基盘收（0.28 紧聚）+ 外拱收（0.30 直立）
 * + 冠幅比收（0.86 窄丛）+ 丛形规整（asymmetry 0.26）。
 */
const IRIS_SLOT6_PROFILE: HerbShapeProfile = {
  ...IRIS_SLOT0_PROFILE,
  clumpWidthRatio: 0.86,
  clumpAsymmetry: 0.26,
  fanSpreadMin: 58,
  fanSpreadSpan: 20,
  fanArch: 0.3,
  fanBaseRadius: 0.28,
};

/**
 * slot-7 组合槽（**大体量 × 疏朗**——成熟开散大丛）：**成熟开散老丛 ≈0.41m**
 * （园艺带上段 × 疏端的多维组合〔P4 群植成熟丛 0.6–0.9m 带的个体内读向下
 * 段——域 [0.38, 0.44] ⊆ 园艺带〕）。组合：体量域上段 + 展开角放（84–112°）
 * + 基盘放（0.40）+ 外拱放（0.44）+ 冠幅比顶（1.12——本资产谱内最宽丛）
 * + 丛形偏侧（asymmetry 0.36——墙缘/石畔偏侧展丛读向）。
 */
const IRIS_SLOT7_PROFILE: HerbShapeProfile = {
  ...IRIS_SLOT0_PROFILE,
  /** 体量域：组合槽上段 ≈0.41m（成熟开散丛——P4 群植带个体下段；域 ⊆
   *  [0.30, 0.45] 园艺带）。【本资产特有（体量 × 疏密多维组合）】 */
  heightDomain: [0.38, 0.06],
  clumpWidthRatio: 1.12,
  clumpAsymmetry: 0.36,
  fanSpreadMin: 84,
  fanSpreadSpan: 28,
  fanArch: 0.44,
  fanBaseRadius: 0.4,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（**体量 × 叶:葶比例 × 疏密**三差异轴展开——fan 尺度与葶高
 * 比例为同一叶:葶比例轴两端〔记档〕；体量带 ≈0.32–0.42m ⊆ 园艺带
 * [0.30, 0.45]（slot-1 小体量 / slot-0 锚 ≈0.39 / slot-2 大体量 / slot-7
 * 组合上段——**fan 数与葶数轴不进槽差异**〔结构计数类跨槽恒等取 5 fan /
 * 3 葶——表观丛密度差异由 fanSpread/fanBaseRadius 连续参数承载，缺口候选
 * 归族门〕）× 叶:葶比例（slot-3 叶盛〔fan 尺度大 0.062–0.070 + 葶低
 * 0.68–0.82〕/ slot-4 葶盛〔fan 尺度小 0.054–0.062 + 葶高 0.84–1.02〕——
 * 近等高双口径域重叠带 [0.68, 1.02] ⊂ 花葶:叶丛 ≈0.7–1.1 Spec 判读带内）
 * × 疏密（slot-5 疏朗 88–118° / slot-6 密聚 58–78° / slot-7 组合疏端）。
 * **结构计数类**（fanCount / fanLeafCount / scape.scapeCount·branchCount·
 * caulineLeafCount·branchT·caulineLeafT·radial·segs）与**叶身份类**（叶
 * 长宽比域 12.5–15.0）由差量展开继承**逐位恒等**（葶组嵌套对象经 scape
 * 整组覆写展开——计数位逐位同值 = 面数与 rng 消费次数恒等的结构性保证）；
 * 槽差异全部落连续形态参数；**双卡分源位不在槽 profile**（preset 维——
 * IrisCardPresetId 槽外恒定）。morphSeed 路由见 assets/asset_herb_iris.asset
 * （Step 3a 交付）。
 */
export const IRIS_SHAPE_PROFILES: HerbShapeProfile[] = [
  IRIS_SLOT0_PROFILE,
  IRIS_SLOT1_PROFILE,
  IRIS_SLOT2_PROFILE,
  IRIS_SLOT3_PROFILE,
  IRIS_SLOT4_PROFILE,
  IRIS_SLOT5_PROFILE,
  IRIS_SLOT6_PROFILE,
  IRIS_SLOT7_PROFILE,
];
