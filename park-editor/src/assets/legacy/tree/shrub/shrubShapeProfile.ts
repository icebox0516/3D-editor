/**
 * runtime/procedural/tree/shrub/shrubShapeProfile —— 灌木家族形态参数面**契约定稿**
 * （T014.1 Step 2 创建 2026-10-04 草案；**定稿 2026-10-05**——D37.2 六步第二步消费
 * 复核收口：第二例真实消费海桐〔asset_shrub_pittosporum，T014.2 Step 2〕逐字段复核
 * **51/51 全消费、零字段增删/改名/类型变化** + 两处 doc 泛化（ShrubStemMaterialProfile
 * .twigColor 端色相归资产 Spec / ShrubEnvelopeSwitch 花相类 preset 卡内容分源位）；
 * conifer T012.1 转正同构。**【家族共性候选】标签维持**——后续成员仍按证据增补
 * （spine §6 D37 六步纪律；数值零出现纪律不变）。
 *
 * 职责：灌木（多干丛生木本）家族的 shapeProfile 类型契约——自第一实例冬青卫矛的
 *      消费需求定字段集（D20.3 / D37——无投机字段；字段消费点 = 其 config
 *      ../euonymus/euonymusShapeProfile 与 3a 几何实现）。灌木 = 基部多干 + 近地面
 *      分枝密生 + 低矮体量域的木本生活型（vs 乔木单干分层）——014.1 Step 1 裁定 3
 *      灌木身份轴三轴结论：多干丛生骨架与近地面密生 = 新结构语言参数位（本契约
 *      承载）；叶卡 / 材质 / 风动 / LOD 派生 / 表示链 = 阔叶域直接继承（零契约级
 *      改动——不进本契约）。
 * 襉案纪律（模块级承诺）：
 *   - **标注两档（单样本——不预判族内分化，D37.2）**：【家族共性候选】= 字段机制
 *     语义为灌木生活型共性读向（多干 / 近地面密生 / 丛形包络 / 双形消费语义——
 *     消费点 = 冬青卫矛 config 字段注释与 3a 几何）；【工程设定】= 字段语义为
 *     **采样与预算计划位**（面数拓扑档 / 挂点采样计划 / 账目存活率——值来自探针
 *     与校准回路，无 Spec 读向锚）；族内可选一档待第二例真实消费后转正时再标。
 *   - **数值零出现**——契约只定义字段结构 / 语义 / 类型与消费点；一切数值依据
 *     （Spec 数值域、锚定值、干数带、实测校准记录）留在资产 config（冬青卫矛 =
 *     ../euonymus/euonymusShapeProfile；organization.md §3 语义与数值分离）；
 *   - 本文件只有类型与文档，零运行时——无工厂、无默认值对象、无常量。
 * 与阔叶契约（../broadleaf/broadleafShapeProfile）的正交决策（014.1 待裁决位 2/3；
 * **三参考系并列记档**：阔叶单干椭球密度场 ∥ 针叶层状轮生 ∥ 灌木多干基盘丛发射场）：
 *   - 骨架语言 = **多干基盘丛发射场**：basalStemCount 干自 basalOriginRadius 基盘
 *     圆域发射，干先直立后外拱（stemLean 倾角域 + stemCurve 曲率——erect at first
 *     读向）构成丛生骨架——vs 阔叶「单干 leader + 挂高段 + 椭球密度场」三处正交：
 *     ①不含 scaffoldAttach 挂高段系（近地面分枝 = childPlan 首过渡〔干→L1〕低 ts
 *     起点的工程位，无冠下清干带语义）；②不含 crownCenterRatio / crownHeightRatio
 *     / crownTopBias 椭球密度场参考系（丛发射场参考系 = clumpCenterHeight +
 *     envelopeWidthRatio 承载）；③不含 scaffoldCount 骨架枝位与 leaderLengthRatio
 *     领导枝链（多干即骨架——无主轴大枝分层、无领导枝翻转问题域）；
 *   - 近地面密生 = **branchDensityFloor 身份轴字段**（乔木冠基占位语义 vs 灌木自
 *     地面起密生的结构差异——014.1 Step 1 裁定 3 新语言参数位）；
 *   - 体量域机制 = **heightDomain 逐槽域**（mume 资产侧先例升格家族字段——灌木
 *     消费态 / 自然态体量带宽的消费档语义；vs 阔叶族树高常量 + 资产侧域扩展 /
 *     针叶 totalHeight 常量；域本体是连续形态参数——体量轴槽内展开，rng 消费次数
 *     不随槽变）；
 *   - 叶语言 = 卡 SDF 抽象同阔叶域（leafWidth / leafAspect 域字段同构——014.1
 *     Step 1 裁定 3 直接继承）；器官账目组本契约不设（花果账目三判据归各资产
 *     Step 1 裁定——灌木族果卡线候选归族门评估，不预防性建组）；
 *   - 枝干色组 = twigColor / oldStemColor 两色字段（皮语言不立号——多干灌木叶幕
 *     密生皮面近距可见度低 + 干皮谱系弱链，谱系位不适用灌木首例记档；vs 阔叶
 *     barkRelief 微起伏组 / 针叶 BarkProfile 三色单元组——单元形状语言归 3b 材质）；
 *   - 风动 / 叶色 = 阔叶域直接继承——不进本契约（3b 资产侧语言位；树高锚 =
 *     heightDomain 涌现树高同源）。
 * 与针叶契约（../conifer/coniferShapeProfile）的正交决策：
 *   - 无层状轮生（tier 系全组不进——近轮生成层 / 层角梯度 / 层板轮廓 / 层隙带为
 *     乔木层状语言；灌木丛内枝级连续分布无成层）；
 *   - 姿态语言 = **arch 末级外拱**（丛冠拱垂收缘——erect at first 后段外拱的枝级
 *     侧；vs 针叶 droop 层缘垂帘 / 阔叶 upturn 上扬——同向异参考系的灌木丛拱语言，
 *     干级 stemCurve + 枝级 levels.arch 两段共构）；
 *   - **双形契约位 = envelopeType + shearedSurface**（D19.2 结构级 preset 变体的
 *     家族参数位——'natural' 自然圆丘椭球 ∥ 'clipped' 修剪几何球；阔叶 / 针叶无
 *     此位。preset 维字段：经 ShrubEnvelopeSwitch 包络切换表寻址、**槽间恒等**——
 *     骨架 / 簇位生成不读 preset，双包络同 seed 同骨架，差异全部落消费后映射
 *     〔包络参考系切换：椭球密度场 → 几何球面约束〕，rng 消费次数逐位恒等；切换
 *     表不含任何结构计数类字段 = 恒等的结构性保证）。
 * 槽间恒等纪律（多形态槽资产的皮面数恒等与确定性保证）：**结构计数类**字段
 *      （basalStemCount / stems 与 levels 的 radial·segs / childPlan〔含首过渡
 *      干→L1〕/ clustersL3·L4 / clusterLeavesL3·L4 / stemRank* 数组长度）跨槽恒定
 *      ——计数类改值即改面数与 rng 消费次数；**叶身份类**（叶卡尺寸与长宽比域 /
 *      枝干色组）槽间不动（叶与枝干身份）；**连续形态参数**（体量域 / 丛姿 / 包络
 *      形态 / 疏密 / 密生地板 / rank 势差值）承担全部槽差异；**rng 无条件消费纪律**
 *      （消费次数与数据分支无关——簇位 / 卡候选足额消费后按规则丢弃）。
 * 边界：家族类型层，不进 ProceduralBuild 公共签名（build 只做 slot → profile 路由
 *      与 preset 包络切换，见资产入口文件）；比率字段以 heightDomain 涌现树高为基；
 *      角度字段以度存、弧度算（childPlan.phaseStep 例外 = 弧度存，沿家族先例口径）；
 *      颜色字段为 sRGB hex（0xRRGGBB），材质层负责工作色域转换。
 */

/** 体量与多干丛姿（骨架轴核心——3a 几何消费：干群发射 / 丛形 / 密生地板）。 */
export interface ShrubClumpProfile {
  /** 本槽形态参数域树高 [min, span]（米）——几何侧涌现树高 = min + rng()×span，
   *  rng 消费次数不随槽变（体量轴槽内展开，连续形态参数非结构计数）；
   *  **同源风动树高锚**（3b 材质摆幅归一的树高基准——锚同步轮直读本字段涌现值，
   *  契约不含独立风动锚字段）。灌木域机制：消费态（绿篱 / 球档）与自然态体量带
   *  宽的逐槽域承载（mume 资产侧先例的家族字段化）。【家族共性候选】（连续——
   *  体量差异轴主载体） */
  heightDomain: readonly [number, number];
  /** 基部分枝干数（自基盘发射的干数——多干丛生骨架的拓扑基）。【结构计数类：槽间
   *  恒等】（干数 × 逐级拓扑 = 皮面数与 rng 消费次数的结构性来源；表观丛密度差异
   *  由密生 / 疏密连续参数间接表达——干数轴槽间展开属契约缺口候选，归族级验收门）。
   *  【家族共性候选】 */
  basalStemCount: number;
  /** 基盘发射半径 / 树高（干基自基盘圆域发射的散布半径——丛基收聚 ↔ 散开的谱系
   *  载体；基部裸干带读向的发射侧）。【家族共性候选】（连续） */
  basalOriginRadius: number;
  /** 干倾角域下限（度，**自垂直角**——min + rng×span；小角 = 干直立、大角 = 干
   *  斜出开展。erect at first 读向的倾角侧：直立-斜出混合分枝谱由本域承载）。
   *  【家族共性候选】（连续） */
  stemLeanMin: number;
  /** 干倾角域跨度（度，rng 域宽——干群倾角散布）。【家族共性候选】（连续） */
  stemLeanSpan: number;
  /** 干外拱曲率强度 0–1（干先直立后外拱的弯曲——erect at first 读向的曲率侧；
   *  与 levels.arch 枝级外拱两段共构丛冠拱垂语言）。【家族共性候选】（连续） */
  stemCurve: number;
  /** 丛心高 / 树高（丛发射场参考系中心——密度场 q 分桶 / 存活率的丛心锚 + 干拱顶
   *  的参考；**消费语义沿 T009.3 教训族**：不动骨架几何只进密度场参考系，丛的
   *  垂直摆放由干倾角 + 干曲率 + 枝级链涌现）。【家族共性候选】（连续） */
  clumpCenterHeight: number;
  /** 近地面密生地板 0–1（丛域下段的叶卡存活密度地板——灌木身份轴：自地面起密生
   *  vs 乔木冠基占位带的结构差异；外密内疏密度场在下段的地板抬升，消费后映射
   *  不破 rng 恒等）。【家族共性候选】（连续——密生强度差异轴载体之一） */
  branchDensityFloor: number;
  /** 丛形不对称强度 0–1（干方位抖动幅度缩放——基盘发射方位的规整度载体；偏丛槽
   *  由 stemRank 势差相干承载）。【家族共性候选】（连续） */
  clumpAsymmetry: number;
  /** 干 rank 长度乘子（按发射方位序——**跨槽同方位势差与相干偏丛的载体**；长度 =
   *  basalStemCount，近均分带内温和势差 ↔ 偏丛槽压倒性势差）。【数组长度 =
   *  结构计数类：槽间恒等；值 = 连续】【家族共性候选】 */
  stemRankLength: number[];
  /** 干 rank 起径乘子（与长度同向——主导干更粗）。【数组长度 = 结构计数类：槽间
   *  恒等；值 = 连续】【家族共性候选】 */
  stemRankRadius: number[];
}

/**
 * 冠形包络（密度场参考系形态参数——槽 profile 只承载双包络共享的自然形态参数；
 * 双形契约位 envelopeType / shearedSurface 在 ShrubEnvelopeSwitch〔preset 维〕）。
 */
export interface ShrubEnvelopeProfile {
  /** 冠幅 / 树高（自然包络椭球宽度——圆丘 / 卵圆 / 宽扁谱的槽差异主载体；clipped
   *  包络的骨架体量容纳域）。【家族共性候选】（连续） */
  envelopeWidthRatio: number;
  /** 冠顶偏置 -1..+1（叶量沿丛高方向的保留偏置；>0 顶密丘圆、<0 底密扁展——密度
   *  场高度向调制，不动几何）。【家族共性候选】（连续） */
  envelopeTopBias: number;
  /** 壳层满密度起点（丛内归一化径向深度 q ≥ 此值密度 = 1——外密内疏的壳带厚度，
   *  丛发射场参考系的径向维度）。【家族共性候选】（连续） */
  envelopeShellStart: number;
  /** 芯层起点（q ≤ 此值密度 = 地板值——丛心空度梯度起点）。【家族共性候选】（连续） */
  envelopeCoreStart: number;
  /** 芯层地板密度（丛心空度；密生身份下保留外密内疏梯度的芯端值）。【家族共性
   *  候选】（连续——疏密差异轴载体之一） */
  envelopeCoreFloor: number;
}

/**
 * 剪切面组（clipped 修剪几何球的包络参数——修剪硬轮廓的几何面；natural 实例填零
 * 占位值〔消费后映射位零消费〕）。全部 preset 维（槽间恒等）。
 */
export interface ShrubShearedSurface {
  /** 剪切几何球半径 / 树高（clipped 包络的球径比——修剪消费形制的体量锚；球径档
   *  依据归资产 Spec）。【家族共性候选】（preset 维：槽间恒等） */
  shearRadiusRatio: number;
  /** 剪切球心高 / 树高（几何球的垂直摆位——贴地球 ↔ 露干球的谱系载体）。
   *  【家族共性候选】（preset 维：槽间恒等） */
  shearCenterRatio: number;
  /** 剪切面微参差 0–1（修剪面非机械完美的枝梢参差读向——硬轮廓的软化幅度；零 =
   *  完美几何面）。【家族共性候选】（preset 维：槽间恒等） */
  shearFuzz: number;
}

/**
 * 双形包络开关（D19.2 结构级 preset 变体的契约位——'natural' 自然圆丘椭球 ∥
 * 'clipped' 修剪几何球）。**preset 维字段：槽间恒等**——资产侧以 preset 键控的
 * 包络切换表寻址（沿家族先例双卡人口表组织）；骨架 / 簇位生成不读 preset，包络
 * 差异全部落消费后映射（椭球密度场 → 球面约束），rng 消费次数逐位恒等；**表内
 * 无任何结构计数类字段 = 双包络 rng 恒等的结构性保证**（schema 封闭纪律）。
 * 花相类 preset（blossom）经卡内容分源不改包络——花木族 cerasifera 型消费位
 * （014.2 pittosporum 实证）；此时 envelopeType = 'natural' 恒占（shearedSurface
 * 零占位同 natural 语义）。
 */
export interface ShrubEnvelopeSwitch {
  /** 包络类型（双形契约位——自然态 ∥ 修剪态的 preset 键控开关）。【家族共性候选】
   *  （preset 维：槽间恒等） */
  envelopeType: 'natural' | 'clipped';
  /** 剪切面组（clipped 消费；natural 实例填零占位——专路不实现）。【家族共性候选】
   *  （preset 维：槽间恒等） */
  shearedSurface: ShrubShearedSurface;
}

/**
 * 叶簇挂点与密度轴（3a 几何消费：簇位 / 卡候选 / 存活映射；3b 材质消费叶卡 SDF 域
 * 参数）。簇位挂末两级枝（L4 末级 / L3 次级——「末两级挂簇」为家族语义，具体枝级
 * 与簇位数为实例口径）。
 */
export interface ShrubFoliageProfile {
  /** 基准密度乘子（整体簇卡量缩放；消费端截断 ≤1；密生 ↔ 疏朗个体变体的槽差异
   *  载体）。【家族共性候选】（连续） */
  canopyDensity: number;
  /** 卡候选存活比例 0–1（全冠卡量级的账目法连续侧——候选足额 rng 消费后按 keep
   *  与密度场丢弃；预算旋钮，探针定档）。【工程设定——账目存活率位】 */
  cardKeepRatio: number;
  /** 基干通道半径（米）：基干群周围的叶卡硬抑制带（通透规则——基干近地裸带读向；
   *  多干即通道，无独立骨架枝通道位）。【家族共性候选】（连续） */
  channelRadius: number;
  /** 通道保护段占干长（基干基段的保护长度）。【家族共性候选】（连续） */
  channelLengthRatio: number;
  /** 末两级（L3/L4）每枝簇位数量（叶卡挂点位）。【结构计数类：rng 消费次数恒定
   *  的来源，槽间恒等；保留簇数随 seed 由簇级抑制规则确定】【工程设定——挂点采样
   *  计划位，值由密度探针定档】 */
  clustersL3: number;
  clustersL4: number;
  /** 簇挂点 t 域下限（沿枝弧长——挂点前移 / 外段受光集中读向的幅度映射；密生满丛
   *  校准杠杆之一）。【工程设定——挂点采样计划位（校准回调主位）】 */
  clusterInnerStartL3: number;
  clusterInnerStartL4: number;
  /** 末级簇半径域（米，min + rng×span——簇尺度须与卡尺度同带〔卡贴挂点〕）。
   *  【家族共性候选】（簇半径比类机制；绝对量级归资产 config） */
  clusterRadiusMin: number;
  clusterRadiusSpan: number;
  /** 次级簇半径乘子（次级簇略大——承接更粗末级枝）。【家族共性候选】 */
  clusterRadiusScaleL3: number;
  /** 簇半径 / 挂簇枝长 比例上限（cap：短枝梢簇随之缩小——簇尺度随枝条活力，且保证
   *  同枝簇间间隙成立）。【家族共性候选】 */
  clusterRadiusLengthCap: number;
  /** 簇级显式剔除：与已保留簇中心距 < 此值×(ri+rj) 的簇位丢弃（簇位 rng 足额消费
   *  后丢弃——确定性不破）。【工程设定——管线抑制位】 */
  clusterMinSeparation: number;
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且包络间恒等**：K 不进包络切换表 =
   *  双包络 rng 消费恒等的结构性保证；簇内候选方位语言〔对生对组织等〕归 3a 零
   *  rng 确定性实现）。【结构计数类：槽间恒等】【工程设定——候选计划位（预算
   *  折衷，探针定档）】 */
  clusterLeavesL3: number;
  clusterLeavesL4: number;
  /** 叶卡宽域下限（米，min + rng×span——卡 = 叶量质量单元的抽象，非等比复刻真叶；
   *  尺度档 = 真叶域 × 家族单叶映射系数，锚归资产 Spec）。【叶身份：槽间恒等】
   *  【家族共性候选】（卡尺寸域类机制） */
  leafWidthMin: number;
  /** 叶卡宽域跨度（米）。【叶身份：槽间恒等】【家族共性候选】 */
  leafWidthSpan: number;
  /** 叶卡长宽比域下限（min + rng×span——真叶长 / 宽独立域的配对推断带承载；真叶
   *  微观细节由 SDF 内部承载不进本域）。【叶身份：槽间恒等】【家族共性候选】
   *  （长宽比域类机制） */
  leafAspectMin: number;
  /** 叶卡长宽比域跨度。【叶身份：槽间恒等】【家族共性候选】 */
  leafAspectSpan: number;
}

/**
 * 枝干色组（3b 材质消费：小枝 / 老干两色——皮语言不立号记档：多干灌木叶幕密生
 * 皮面近距可见度低 + 干皮谱系弱链，谱系位不适用灌木首例；微棱等表面细节归 3a/3b
 * 材质实现，不进色字段）。【叶身份：槽间恒等】全组。
 */
export interface ShrubStemMaterialProfile {
  /** 小枝色（sRGB hex——当年生小枝端色（色相归资产 Spec——绿〔euonymus〕/褐
   *  〔pittosporum 被褐毛读向〕谱））。【家族共性候选】 */
  twigColor: number;
  /** 老干色（sRGB hex——老枝 / 干的灰绿-灰褐端；与小枝色按枝龄梯度插值）。
   *  【家族共性候选】 */
  oldStemColor: number;
}

/** 基干管拓扑预算（多干基盘的干管——radial/segs 为结构计数类，改值即改面数；
 *  wander = 干轴方向游走，连续）。 */
export interface ShrubStemTopology {
  /** 径向分段（管周向顶点数——近景圆度 + 皮材质周向频率的奈奎斯特域；灌木低矮
   *  近距消费档）。【结构计数类：槽间恒等】【工程设定（面数档）】 */
  radial: number;
  /** 环段数（管轴向前向分段——与干长级匹配）。【结构计数类：槽间恒等】
   *  【工程设定（面数档）】 */
  segs: number;
  /** 干轴方向游走幅度（erect at first 读向 = 低游走直立端；方向 = 干形定性读向，
   *  数值工程）。【家族共性候选】（连续） */
  wander: number;
}

/** 逐级枝拓扑预算（L1 → 末级 L4；长度 = 分枝级数——级数为实例口径）。
 *  【radial/segs = 工程设定（面数档）；wander/arch = 家族共性】 */
export interface ShrubLevelTopology {
  /** 径向分段。【结构计数类：槽间恒等】【工程设定（面数档）】 */
  radial: number;
  /** 环段数。【结构计数类：槽间恒等】【工程设定（面数档）】 */
  segs: number;
  /** 方向游走幅度（粗枝刚直、细枝纷乱——主次分级；连续）。【家族共性候选】 */
  wander: number;
  /** 末级外拱下垂偏置 0–1（丛冠拱垂收缘的姿态——erect at first 后段外拱的枝级侧；
   *  与干级 stemCurve 两段共构灌木丛拱语言，vs 阔叶 upturn 反向 / 针叶 droop 层缘
   *  垂帘——同向异参考系；连续）。【家族共性候选】 */
  arch: number;
}

/** 子枝挂点计划（t 沿父枝弧长；末位 1.0 = 延伸延续枝；**首过渡 = 干→L1**〔近地面
 *  分枝位——灌木身份轴的工程位：干自低位分枝，vs 乔木挂高段语义〕；逐过渡级一项，
 *  长度 = levels）。【ts = 工程设定（采样计划）；phaseStep = 家族共性（方位律）】 */
export interface ShrubChildPlan {
  /** 挂点 t 序列。【结构计数类：改值即改面数与 rng 消费数——槽间恒等】【工程设定】 */
  ts: number[];
  /** 侧枝方位均分步进（弧度——级内方位律：对生二列步进 ↔ 均分多枝谱系由资产
   *  叶序定）。【家族共性候选】 */
  phaseStep: number;
}

/**
 * 灌木家族 shapeProfile：三个扁平组 extends 合并（字段访问路径扁平——
 * profile.basalStemCount 等直读）+ 四个嵌套组。首实例（冬青卫矛）的槽组合、数值
 * 锚定、包络切换表与实测校准记录见 ../euonymus/euonymusShapeProfile（本契约只定
 * 字段语义与纪律，不落数值）；双形包络开关（ShrubEnvelopeSwitch）为 preset 维
 * 字段，经资产侧包络切换表寻址——不进槽 profile。
 */
export interface ShrubShapeProfile
  extends ShrubClumpProfile,
    ShrubEnvelopeProfile,
    ShrubFoliageProfile {
  /** 枝干色参数（3b 消费；结构见 ShrubStemMaterialProfile） */
  stemMaterial: ShrubStemMaterialProfile;
  /** 基干管拓扑预算（结构见 ShrubStemTopology）。【结构计数类：槽间恒等】 */
  stems: ShrubStemTopology;
  /** 逐级枝拓扑（L1 → 末级；长度 = 分枝级数，实例口径）。radial/segs 结构计数类
   *  槽间恒等；wander/arch 连续。 */
  levels: ShrubLevelTopology[];
  /** 子枝挂点计划（首过渡 = 干→L1 近地面分枝位；逐过渡级一项，长度 = levels）。
   *  【结构计数类：槽间恒等】 */
  childPlan: ShrubChildPlan[];
}
