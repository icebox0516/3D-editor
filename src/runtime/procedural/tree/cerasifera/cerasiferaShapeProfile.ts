/**
 * runtime/procedural/tree/cerasifera/cerasiferaShapeProfile —— 紫叶李 shapeProfile 数值面
 * （T013.2 Step 2，阔叶家族契约第十五实例化——**花木族第二成员·彩叶 identity 首例 +
 * 花卡语言首个复制消费者**；方法复制自东京樱花（T013.1 花卡语言首证，第十三实例）经
 * 阔叶族十四次验证的通路：../yedoensis/yedoensisShapeProfile 同构——双卡人口组/花卡
 * 参数组/八槽差量语法的最近缘先例模板）。
 *
 * 职责：紫叶李（*Prunus cerasifera* Ehrhart f. *atropurpurea* (Jacq.) Rehd.〔FRPS
 * 38:38 口径——樱桃李之变型；'Atropurpurea'/'Pissardii' 园艺系名；红叶李 = 同物异名
 * Inferred 记档〕，蔷薇科李属落叶小乔木——**紫红叶长季主视觉（彩叶 identity 首例）+
 * 早春花叶同放粉白花 = 双身份轴**）枝干/冠层/双卡人口的形态参数**数值面**——类型契约
 * = 阔叶家族契约 ../broadleaf/broadleafShapeProfile（BroadleafShapeProfile，零修改第十
 * 五实例化——013.1 Step 1 裁定 Family 复用；字段语义、【家族共性候选】标注、T009.3
 * 消费语义与槽间恒等纪律见家族文件）。**十四先例的数值是证据不是家族真理**，本文件
 * 全部数值依据 docs/research/cerasifera-reference.md（Spec Version 1.0——主代理采样
 * 终审零修正，2026-10-02；生产以「消费摘要」区为准，承重数值下钻 §2 硬数值表）紫叶李
 * 自己的现实事实重定；下方逐字段标注三标注之一：【家族共性候选】（沿家族默认）/
 * 【紫叶李特有】（本资产新证据）/【工程设定无现实基准】（不编造现实依据）。
 * **本文件在 BroadleafShapeProfile 之外镜像 yedoensis 新增双卡人口参数组
 * （CerasiferaFlowerCard / CerasiferaCardPopulation）——花卡语言方法复制的资产侧
 * 语言位：家族契约无花卡字段（013.1 先例语法），profile 单一数据源承载两套卡人口。**
 * 边界：紫叶李资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 * params.preset 按卡分源路由到卡人口，骨架/干/密度场共享——树类池键
 * sourceKeyOf(assetId, slot, preset) 原生支持，见 assets/asset_tree_cerasifera.asset，
 * Step 3a 交付）；比率字段以 totalHeight（形态参数域树高）或实际涌现高度为基；角度
 * 字段以度存、弧度算。
 *
 * ── Step 1 结构分析裁定（Spec 1.0 × 先例方法基线对照，任务书待裁决位 1–6 回填；
 *    参数面承载要点）──
 *
 * ■ 双卡机制（裁定 1——**yedoensis 镜像语义翻转**，epic 待裁决位 4「花叶同放类」首例）：
 *   profile 为单一数据源——骨架/干/密度场参数两卡共享（BroadleafShapeProfile 字段），
 *   卡人口参数两套：**default = 紫叶长季满冠相**（紫叶卡近满布 + 零花卡 + 裸枝小档——
 *   长季恒紫承重〔NC State "retain the color until the leaves drop in the fall" +
 *   FRPS「常年叶片紫色」〕，彩叶主视觉卡）；**blossom = 花季花叶同放混布相**（花卡
 *   50–60% + 幼叶卡 40–50% + 裸枝 ~5%——Spec 花叶比 50–60:40–50 双问承重带的中值
 *   工程设定；**无壳带满壳地板**——中档混布相非 yedoensis 满壳型，配比阈值承载）。
 *   叶色三段序列的卡间表达（裁定 1 承接）：default 叶卡 = 成叶 claret 紫红带（主锚）/
 *   blossom 幼叶卡 = 嫩叶宝石红端（花季幼叶同框证据）——材质按 preset 键控叶色端，
 *   profile 不落色值。远景 canopy 共享冠代理几何 + BROADLEAF_CANOPY_CROWN_PRESETS
 *   紫红冠色行（第三色相首例——3c/4 增行）；干/骨架几何双卡共享（第 18 皮语言两卡
 *   同渲）。
 *
 * ■ 双卡 rng 消费恒等设计（「同槽同消费次数」的可断言性——3a 几何消费纪律，镜像
 *   yedoensis 模块级承诺）：
 *   ① 骨架/干/簇位生成不读 preset——两卡逐位同流（同 seed 同骨架的卡间骨架一致性
 *      验收项的参数面保证）；
 *   ② 每簇位卡候选数 K = clusterLeavesL5/L4 = 10（结构计数类：槽间恒等**且卡间恒等
 *      ——K 不进双卡人口表 = 恒等的结构性保证**）；每候选固定消费（簇内位形/尺寸/
 *      朝向抽样）——消费次数与 preset 无关；
 *   ③ preset 差异全部落在「消费后映射」——零新增 rng：卡种角色（花卡/幼叶卡/裸枝
 *      vs 紫叶卡）= 候选确定性散列 + 卡人口配比阈值（koelreuteria 花果零 rng 账目法
 *      的双卡推广——yedoensis 同法）；卡尺寸域按 (preset, 角色) 键控映射（花卡域 vs
 *      叶卡域——同一尺寸抽样 u 的值域改写，消费数不变）；default 壳带存活地板 =
 *      密度场键控抬升（数据分支不回卷 rng——家族「消费次数与数据分支无关」纪律
 *      直接继承）。
 *   ⇒ 同槽 default/blossom 两卡 rng 消费次数逐位恒等；参数面自检（本文件配套测试）
 *      锁：双卡人口表 schema 封闭（无每卡计数字段）+ K 槽间恒等。
 *
 * ■ 花卡语言（裁定 3 之花建账——中档混布密度档）：几何 1 卡 = **1 朵单生花（稀 2 朵
 *   并生）**——FRPS「花1朵，稀2朵」Verified（vs yedoensis 伞形总状 3–4 朵真簇生：花
 *   密度结构低一档）；朵/瓣/蕾渐变/瓣缘波状的 SDF 绘制归 cerasiferaMaterials（平移
 *   不变 SDF 方案 A 承载——011.6 修复轮先例）；**视觉簇由相邻卡成群**（照片双问小簇
 *   2–5 沿枝散布读向——单生机制 + 短枝密布的视觉簇兼容记档 Spec §4）。色锚位谱记档
 *   供 3b：蕾深粉-洋红 → 开瓣白-淡粉晕（atropurpurea 系偏粉端——vs yedoensis 白主调
 *   花色谱扩展）；萼筒钟状/雄蕊 25–30 蕊盘 = 近景弱表达位记档归材质。
 *
 * ■ 花账目 Constraints（裁定 3——三判据账目法留痕）：
 *   **花：建账**（中档花叶混布密度档）——①属相内显著性中强：粉白花 vs 紫叶底对比 +
 *   花叶同放混布相库内独有（vs yedoensis 白壳满树无叶）；②主语境覆盖：blossom 卡独立
 *   成卡即季相轴（长季 default 为主视觉卡不否定花季卡）；③家族/库内独有：花单生散布
 *   小簇读向 + 蕾深粉开白粉双层独有。密度档 = **中档花叶混布**（花卡 ~50–60% 冠壳位 +
 *   幼叶卡间布——Spec 分支级双问带，3c 像素量化目标带 40–60% 花覆盖）。
 *   **果：不建模（三判据全否，零果字段）**——Step 1 裁定原文：①显著性弱——「紫红果
 *   on 紫红叶同色系对比弱 + 果量两页张力（种页 little/no vs 品种页 prolifically——
 *   终审记档）不承重」；②时窗错位——「7–8 月短窗 vs 紫叶长季主视觉」；③无独有性——
 *   「紫叶已为主视觉信号，核果读向与 ligustrum 肾形核果同类」。果量两页张力记档于
 *   Spec 果条目（果径口径两页一致 ≤2.5 cm，不承重量级）。
 *
 * ■ 第 18 皮语言（裁定 5——同系变体复用，不立第 19）：机制同系（NC State "many
 *   horizontal lenticels" 横纹皮孔带 = yedoensis 同型 Verified）+ 差异仅基色/光泽参数
 *   域（红褐-暗灰/暗褐基 vs yedoensis 灰-灰褐偏移 + 光泽降档——Spec「光泽不强调」），
 *   **基色偏移/光泽降档由 3b 材质消费——profile 只留皮拓扑位**（横纹带机制参数域沿
 *   yedoensis：光滑基底浅浮雕 + 高游走短纹）；老干纵裂不进（中龄公园准入口径——同
 *   yedoensis 处理）。
 *
 * ■ 叶（裁定 2 承接——紫叶 identity）：椭圆/卵/倒卵 3–6 × 2–4 cm + **圆钝锯齿**
 *   （FRPS Verified——vs yedoensis 尖锐重锯齿近缘分征；齿系载波单频低频缓幅变体归
 *   材质 SDF）；上面深紫红/下面淡紫灰两面色差 + 背光透射红紫光晕（归材质）；卡尺寸
 *   域进基础 profile 的 leafWidth/leafAspect（契约字段——叶卡身份槽间不动）。
 *
 * ■ 冠形与体量（裁定 + Spec §3）：**树高生产锚 4–8 m，slot-0 目标 ≈6 m（域中值——
 *   比 yedoensis ~9 m 矮一档）**——树高本体由几何侧 totalHeight 常数承载（Step 3a），
 *   profile 绝对量（簇半径/通道/空腔）按 6 m 中值校准（≈ yedoensis 9 m 档 ×2/3）；
 *   **圆头-卵圆冠**（Bean's "round-headed" + NC Habit 词集 Rounded/Vase/Dense/
 *   Spreading + 照片双问圆头幅比 ≈1.0——crownCenterRatio/crownHeightRatio 按
 *   triadica 圆头开展同型带〔0.56–0.64 / 0.62–0.78〕定初值）；冠幅比生产锚
 *   **0.8–1.1**（Inferred 合域）；FRPS「多分枝，枝条细长，开展」→ 单干准入内**低位
 *   分枝稍高读向**（挂高段低于 yedoensis 一档 + slot-4 低位端展开）。
 *
 * ■ 密度初值先验（任务书指定——阔叶族级基建无〔同 013.1 重轨〕，从 yedoensis 校准
 *   终值带起步记档）：canopyDensity 0.90 / crownShellStart 0.46 / crownCoreStart
 *   0.12 / coreDensityFloor 0.10 / clusterShellBias 0.44（yedoensis Step 3c/4 校准轮
 *   终值直承——紫叶满冠 ≈ yedoensis foliage 满冠 + 花壳地板先例的合成读向）；default
 *   卡壳带地板 0.98（紫叶近满布档——yedoensis 花壳地板同值起步）；blossom 无地板
 *   （中档混布——配比阈值承载）。实测偏差 3c 回调记档（涌现值回调正常回路）。
 *
 * 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/cerasiferaShapeSlots.test.ts
 * 逐项断言，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕）：
 *   L1 = 6（5 骨架 + 1 领导）→ 五级枝数 [6, 18, 54, 162, 324]（childPlan 3/3/3/2 叉）；
 *   簇位 = L4 162×1 + L5 324×2 = 810；卡候选 = 810 × K(=10) = 8100（双卡共用）；
 *   皮面 = 干基盖 14 + 干 14×14×2 + L1 6×8×9×2 + L2 18×7×8×2 + L3 54×6×5×2
 *          + L4 162×5×4×2 + L5 324×4×3×2 = **20782**（= yedoensis 同拓扑同数，族内
 *   低皮面档）；
 *   High 总面结构性上限 = 皮 20782 + 卡候选 8100×2 = **36982 ≤ 家族行 40000**（100%
 *   存活最坏情形仍带内——default 卡紫叶满冠档的预算结构性保证，不依赖实测）。
 *
 * ── 涌现回调记档（**2026-10-02 Step 3a 合并对账后回调轮收口**——Step 2 推算模型
 *    的失效与参数面回路的执行记录；几何 = cerasiferaGeometry〔无拱起漂移的圆头
 *    姿态——SCAFFOLD_ARCH 为 yedoensis 伞形专属语言〕，规范种子 morphSeedOf 实测）──
 *   **推算模型失效诊断**：Step 2 初值沿 yedoensis 校准终值带的经验线性模型（emerged
 *   ≈ 0.49 + 0.84×cwr + 槽偏置〔宽角低挂 +0.19–0.21〕）推算域 [0.83, 1.04]——该模型
 *   含 yedoensis SCAFFOLD_ARCH 拱起外倾项（伞形骨架的外向放大子）；本资产圆头姿态
 *   无此项 → 初版实测 0.498–1.031，**窄角槽（s1 38–52°/s5 40–54°）外泄塌缩 + 宽角
 *   低挂槽（s2/s4/s7）偏置不物化**，5 槽低于生产锚 [0.8, 1.1] 下带。
 *   **回调执行（宽度涌现近严格 ∝ crownWidthRatio——角度带贡献弱，cwr 为主杠杆）**：
 *   s1 0.41→**0.60**（角 38–52→44–58 收窄读向保持）/ s2 0.42→**0.61** / s4 0.43→
 *   **0.57** / s5 0.43→**0.72**（角 40–54→44–58；高挂窄角直立三重塌缩的最大补偿
 *   刻度——涌现后仍 8 槽最窄冠）/ s6 0.44→**0.47**（blossom 越下带小档）/ s7 0.43→
 *   **0.57**；**s0/s3 零动**（1.031/1.011 与 0.920/0.906 初版即带内——s0 贴照片双问
 *   ≈1.0 带）。
 *   **终值实测带（8 槽 × 双卡，default/blossom 合读）**：s0 1.031/1.011 / s1
 *   0.822/0.820（窄端贴下沿设计位）/ s2 1.039/1.013（宽端上带内）/ s3 0.920/0.906 /
 *   s4 1.004/0.998 / s5 0.811/0.804（最窄冠保持）/ s6 0.877/0.846 / s7 0.835/0.821
 *   ——**全带 [0.804, 1.039] ⊂ 生产锚 [0.8, 1.1]**；涌现树高带 5.27–6.92 ⊂ 4–8 m
 *   （s0 6.01/6.06 贴 ≈6 m 目标锚——材质树高锚 6.0 偏差 <1% 零动）。
 *   **纪律记档**：crownWidthRatio = 外泄补偿刻度**非槽身份排序轴**（回调后 s1 0.60 /
 *   s5 0.72 > s0 0.55——窄端/高冠身份由冠高比〔s1 0.76 全槽最高〕+ 角域收窄 + 挂高
 *   段 + 领导枝 + upturn 链的复合承载，cerasiferaShapeSlots 差量轴锚点已同步改写）；
 *   结构计数类字段全程零触碰（皮 20782 / rng 消费槽间恒等纪律不破——slot-0 快照
 *   76514 回调前后不变）。
 *
 * 不建模记档（Spec 有事实、工程不表达——本 Step 只记参数面相关项）：果（紫红小核果
 *   <2.5 cm 7–8 月——三判据全否，零果字段，见花账目 Constraints）；蕾深粉→开白淡粉
 *   渐变/瓣缘波状/萼筒钟状/雄蕊 25–30 蕊盘（Verified——花卡 SDF 内部，归材质 3b）；
 *   圆钝锯齿载波/两面色差（上面深紫红/下面淡紫灰）/背光透射红紫光晕/侧脉 5–8 对/
 *   叶柄 6–12 mm（Verified——叶卡 SDF 内部，归材质 3b）；小枝暗红（FRPS——近景枝色
 *   归材质，fraxinus 两档先例语法）；树皮基色偏移/光泽降档（归材质主体 3b）；紫叶
 *   品种域宽（铜红–深紫近黑——材质内 aLeafRand 键控卡间微变幅，不立槽轴/卡位）；
 *   口径排除——紫叶矮樱杂种灌木/× blireana 重瓣转绿/垂枝红叶黑叶花叶变型（Verified
 *   域外——不进 8 槽）；秋叶橙红（'Nigra' 品种级单源弱记档，季相归材质/风格层）。
 */
import type { BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';

/** 双卡卡位键（013.2 待裁决位 1 裁定——T024 卡位语义先例命名：default = 紫叶长季满冠相 /
 *  blossom = 花季花叶同放混布相；**yedoensis 镜像**（default/foliage → default/blossom）
 *  ——花叶同放类首例：长季相为主卡、花季相为第二卡） */
export type CerasiferaPresetId = 'default' | 'blossom';

/**
 * 花卡语言参数组（blossom 卡人口的结构/尺度锚——**花卡语言方法复制的首个后续消费者**；
 * 几何 1 卡 = 1 朵单生花（稀 2 朵并生），朵数/瓣形/蕾渐变/瓣缘波状的 SDF 绘制归
 * cerasiferaMaterials，几何按 cardWidth×(1/cardWidthLengthRatio) 建四边形。全部
 * 【紫叶李特有】——家族契约无花卡字段（013.1 先例语法）；槽间/卡间不进入（花卡身份
 * 恒定）。数值依据 Spec §4 花器官组（identity 承重②）。
 */
export interface CerasiferaFlowerCard {
  /** 卡内花朵数域下限。FRPS「花1朵，稀2朵」Verified——**花单生主锚**（vs yedoensis
   *  伞形总状 3–4 朵：花密度结构低一档——密度档与人口配比双承载）。域
   *  [blossomsMin, blossomsMin+blossomsSpan]。【紫叶李特有】 */
  blossomsMin: number;
  /** 卡内花朵数域跨度：1+1 = 域 1–2（「稀2朵」直读——无域宽合读需求；确定性散列
   *  分布向单生主锚收缩的实现归几何/材质侧）。【紫叶李特有】 */
  blossomsSpan: number;
  /** 花径域下限（米）。FRPS「花直径2-2.5厘米」量测原句 Verified（NC State 0.75–1 in /
   *  about an inch 合域；小于 yedoensis 3–3.5 cm 一档）。SDF 朵径比与卡宽的换算锚。
   *  【紫叶李特有】 */
  blossomDiameterMin: number;
  /** 花径域跨度：0.02–0.025 m（Verified 域直录）。【紫叶李特有】 */
  blossomDiameterSpan: number;
  /** 花梗长域下限（米）。FRPS「花梗长1-2.2厘米，无毛或微被短柔毛」Verified——卡内
   *  朵位布点半径锚。【紫叶李特有】 */
  pedicelLengthMin: number;
  /** 花梗长域跨度：0.01–0.022 m（Verified 域直录）。【紫叶李特有】 */
  pedicelLengthSpan: number;
  /** 花卡宽域下限（米）。工程映射推导（工程设定记档——映射系数无现实基准）：真簇
   *  展幅 ≈ 2×(花梗 1–2.2 + 花半径 1–1.25) ≈ 4–6.9 cm（单朵占位）、稀 2 朵并生布点
   *  展幅主段至 ~8 cm × ≈2 卡映射（单卡 ≈ 真簇 2× 先例口径——yedoensis 同法推导；
   *  瓣缘波状近景位需卡内余量）⇒ 卡宽 0.10–0.16（yedoensis 0.16–0.24 的小一档——
   *  花径 2–2.5 vs 3–3.5 cm、朵数 1–2 vs 3–6 双小；方法复制无族级花卡带外新设）。
   *  【紫叶李特有（真花径/花梗锚 Verified + 映射系数工程设定无现实基准）】 */
  cardWidthMin: number;
  /** 花卡宽域跨度：0.10–0.16 m（见 cardWidthMin 推导）。【紫叶李特有】 */
  cardWidthSpan: number;
  /** 花卡宽/长比**冻结 0.85**（单生花近径向对称 + 稀 2 朵卡内并生的弱长向读向——
   *  yedoensis 冻结同值同语法；卡长/宽 aspect = 1/0.85 ≈ 1.1765 恒定。**材质-几何
   *  冻结接口**——尺寸抖动仅缩放不改比例）。【紫叶李特有（冻结接口）】 */
  cardWidthLengthRatio: number;
}

/**
 * 卡人口参数组（双卡分源的 preset 键控值——**schema 封闭**：无任何结构计数/每卡候选
 * 字段（候选数 K = 基础 profile clusterLeavesL5/L4，槽间卡间恒等——双卡 rng 消费恒等
 * 的结构性保证，见模块头设计 ②③）；本组只承载「消费后映射」的阈值与配比）。
 */
export interface CerasiferaCardPopulation {
  /** 冠面花卡配比（卡种角色阈值——确定性散列下冠面候选划归花卡的比例上限读向）。
   *  blossom = 0.55：**工程设定**（Spec 花叶比双问承重带 50–60% 的带中值——花卡
   *  ~50–60% 冠壳位 + 幼叶卡间布的中档混布相）；default = 0（紫叶长季相**零花卡**
   *  ——结构性零消费）。【紫叶李特有（工程设定 + Spec 双问读数推导）】 */
  flowerFraction: number;
  /** 冠面叶卡配比。default = 0.95：**工程设定**（紫叶满冠近满布档——yedoensis 终值带
   *  起步：满布读向类比 foliage 满冠 + 裸枝小档收减）；blossom = 0.40：**工程设定**
   *  （Spec 幼叶 40–50% 双问带下中值——**幼叶卡语义**：花季嫩叶宝石红端，材质 preset
   *  键控叶色端，与本字段数值面无关）。【紫叶李特有（工程设定 + Spec 读数推导）】 */
  leafFraction: number;
  /** 裸枝配比（无卡簇位——枝干网络裸露读向）。default = 0.05 / blossom = 0.05：
   *  **工程设定**（default 紫叶满冠相通透需求低于 yedoensis 花壳相——裸枝 10–15%
   *  的减档；blossom 混布相 = Spec「花间见叶」读向下小档）。【紫叶李特有（工程
   *  设定）】 */
  bareFraction: number;
  /** 壳带存活地板（密度场键控抬升——q ≥ crownShellStart 壳带候选存活率的下限抬升，
   *  数据分支不回卷 rng）。default = 0.98：**工程设定**（紫叶近满布档——yedoensis
   *  校准终值 0.98 同值起步，3c 实测回调）；blossom = 0（**无壳带满壳地板——中档
   *  混布相非满壳**，花/叶配比由阈值承载、密度场原值直行）。【紫叶李特有（工程
   *  设定）】 */
  shellSurvivalFloor: number;
}

/** 双卡人口表（两态字段齐备性 = 测试断言面；冠面配比三分量和恒 1〔可断言〕） */
export interface CerasiferaPresetPopulations {
  default: CerasiferaCardPopulation;
  blossom: CerasiferaCardPopulation;
}

/** 花卡语言锚（数值依据见接口逐字段注释；槽间/卡间恒定——花卡身份） */
export const CERASIFERA_FLOWER_CARD: CerasiferaFlowerCard = {
  blossomsMin: 1,
  blossomsSpan: 1,
  blossomDiameterMin: 0.02,
  blossomDiameterSpan: 0.005,
  pedicelLengthMin: 0.01,
  pedicelLengthSpan: 0.012,
  cardWidthMin: 0.1,
  cardWidthSpan: 0.06,
  cardWidthLengthRatio: 0.85,
};

/**
 * 双卡人口参数（种级卡相身份——**槽间恒等**：槽差异由共享密度场/形态向量承载，紫叶
 * 满冠身份跨槽稳定〔疏密槽差异落冠缘参差/内衬透度，不破壳带地板〕）。冠面配比三分量：
 * default = 0 + 0.95 + 0.05 = 1（紫叶长季满冠相——长季恒紫承重，零花卡 + 叶卡近满布 +
 * 裸枝小档）；blossom = 0.55 + 0.40 + 0.05 = 1（花季花叶同放混布相——Spec 花叶比
 * 50–60 : 40–50 双问承重带的中值工程设定记档）。
 */
export const CERASIFERA_CARD_POPULATIONS: CerasiferaPresetPopulations = {
  default: {
    flowerFraction: 0,
    leafFraction: 0.95,
    bareFraction: 0.05,
    shellSurvivalFloor: 0.98,
  },
  blossom: {
    flowerFraction: 0.55,
    leafFraction: 0.4,
    bareFraction: 0.05,
    shellSurvivalFloor: 0,
  },
};

/**
 * M25 紫覆盖像素目标带（default 卡 Step 3c 像素量化校准锚——**工程设定**：紫叶满冠
 * 近满布读向类比 yedoensis 白覆盖带 [0.75, 0.90] 起步（满布档同量级——簇间缝隙 +
 * 参差缘视觉损失容差并入）；彩叶满冠无族级基线带可引记档；实测偏差回调
 * CERASIFERA_CARD_POPULATIONS.default 配比/地板）。
 */
export const CERASIFERA_M25_PURPLE_COVERAGE_BAND: readonly [number, number] = [0.75, 0.9];

/**
 * M25 花覆盖像素目标带（blossom 卡 Step 3c 像素量化校准锚——**工程设定**：Spec 花叶比
 * 双问承重带 50–60% 的工程化，下沿放宽至 0.40（中档混布相的簇间/卡间空隙 + 幼叶衬托
 * 视觉损失容差并入——非满壳相）；实测偏差回调 blossom 配比）。
 */
export const CERASIFERA_M25_FLOWER_COVERAGE_BAND: readonly [number, number] = [0.4, 0.6];

/**
 * slot-0 标准组合初值（锚点形态）：公园单干中龄个体（**树高生产锚 4–8 m，目标 ≈6 m
 * 域中值——比 yedoensis ~9 m 矮一档**；绝对量按 6 m 中值校准）、**圆头-卵圆冠**（中庸
 * 分枝位 + 枝先上举后平展微收的圆头姿态链 + 中庸领导 + 散布方位 + FRPS「多分枝，枝条
 * 细长，开展」的低位分枝稍高读向〔挂高段低于 yedoensis 一档〕）、**双卡分源**（default
 * = 紫叶卡满冠 + 裸枝小档、零花卡；blossom = 花卡 + 幼叶卡混布——卡人口见
 * CERASIFERA_CARD_POPULATIONS，骨架/密度场共享）、红褐-暗灰横纹皮孔树皮（第 18 语言
 * 同系变体几何侧浅浮雕）。T009.3 教训沿用：视觉冠底由挂高段 + 横展角 + upturn + 领导
 * 枝链涌现，不由 crownCenterRatio；圆头剪影由骨架侧驱动链（中角域 + 圆头姿态链 + 中低
 * 挂高段）涌现。结构计数类（trunk/levels radial/segs、childPlan、簇位数、每簇卡候选
 * K、voidCount、scaffoldCount）全槽恒等；叶卡尺寸/长宽比域槽间不动（叶身份——default
 * 主卡 + blossom 幼叶卡共用）；花卡语言/卡人口表槽外恒定（种级身份）。
 */
export const CERASIFERA_SLOT0_PROFILE: BroadleafShapeProfile = {
  // 冠形
  /** Spec §3：冠幅/树高比 **0.8–1.1 圆头/卵圆**（Bean's round-headed + NC State Habit
   *  词集 + 照片双关幅比 ≈1.0——Inferred 合域）。0.55（初版实测涌现 1.031/1.011 即
   *  带内贴照片双问 ≈1.0 带——**回调轮零动锚点**；其余槽回调记档见模块头「涌现回调
   *  记档」）。【冠幅比类 = 家族共性候选】锚值 =【紫叶李特有】（Spec 域 Inferred +
   *  实测带内锚定） */
  crownWidthRatio: 0.55,
  /** 工程设定（消费语义 T009.3：不动几何只进密度场参考系；圆头冠体中心中带参考系——
   *  triadica 圆头开展同型带〔slot-0 0.60 / 开展端 0.56〕下沿一档：6 m 小树 + 低位
   *  分枝读向的冠心下移；实际由骨架侧驱动链承载）。【工程设定无现实基准】 */
  crownCenterRatio: 0.56,
  /** 工程设定（同上；圆头冠纵域中带参考系——triadica 带 0.62–0.78 中下沿：圆头
   *  闭合读向，顶部圆化由 crownTopBias 微负 + 末级 upturn 微收共构）。【工程设定无
   *  现实基准】 */
  crownHeightRatio: 0.68,
  /** Spec 无骨架排列口径（Unknown）——散布互生为族内主流读向沿用。slot-0 = 0.44
   *  （散布端）。【家族共性候选】（散布机制沿用；幅度工程默认记档） */
  asymmetry: 0.44,
  /** Spec §3 圆头（Bean's round-headed + 照片双问 rounded crown）——圆顶微平的密度场
   *  高度向微负偏置（triadica slot-0 同值 −0.04 同型）；几何侧顶圆化由姿态链末级微收
   *  承载。【紫叶李特有】（定性 Verified〔质性〕；幅度工程设定） */
  crownTopBias: -0.04,

  // 骨架
  /** 主枝数 Unknown（Spec 无骨架枝数量化；FRPS「多分枝，枝条细长，开展」为分枝密度
   *  读向非主枝计数）→ slot-0 = **5 骨架枝 + 1 领导枝**（L1=6 拓扑——**卡面预算承载**：
   *  皮面 20782 族内低档，default 卡满布存活上限 8100 卡 × 2 + 皮 = 36982 ≤ 家族 High
   *  40000 的结构性保证，见模块头算术摘要；yedoensis 同拓扑同数）。【结构计数类：槽间
   *  恒等；取 5 = 工程默认（Unknown 域 + 圆头开展读向带内 + 预算余量）】【工程设定无
   *  现实基准】 */
  scaffoldCount: 5,
  /** Spec §3 枝条细长开展（FRPS「开展」+ NC State Spreading 词——定性 Verified）；
   *  度数 Unknown——**开展中带 48–64°**（triadica 圆头开展带 50–68 下沿收一档：
   *  圆头-卵圆无 yedoensis 伞形强开张；先端上举由 levels.upturn 圆头链承载）。
   *  【紫叶李特有】（定性 Verified / 度数工程默认） */
  scaffoldAngleMin: 48,
  scaffoldAngleMax: 64,
  /** FRPS「多分枝，枝条细长，开展」+ 照片双问主枝低位（多干倾向个体的单干准入内低位
   *  读向）——挂高段**低位起步 0.42 + span 0.22**（挂点 0.42–0.64 沿干弧长；低于
   *  yedoensis 干短端 0.46 一档——「多分枝」的低位分枝密度稍高读向；挂高段→实际首枝
   *  高/视觉冠底换算系数几何侧依赖，Step 3 探针校准记档〔先例同款：koe attachMin
   *  0.55 → 涌现冠底 0.193〕）。【紫叶李特有（多分枝低位 Verified 读向 + 带内初值 +
   *  换算系数探针校）】 */
  scaffoldAttachMin: 0.42,
  scaffoldAttachSpan: 0.22,
  /** 工程设定（DBH Unknown——Spec 无干径量化；4–8 m 域中值 6 m 量级 +「枝条细长」
   *  瘦干读向取 0.50——yedoensis 0.54 细一档，家族带内，Step 3 探针校）。
   *  【工程设定无现实基准】 */
  scaffoldThickness: 0.5,
  /** rank 长度乘子（5 枝方位序递减，rank0 首枝主导）。工程设定（主次分级家族方法
   *  沿用；散布互生骨架的环内势差——偏冠槽加大首枝势差承载）。【工程设定无现实
   *  基准】 */
  scaffoldRankLength: [1.12, 1.03, 0.96, 0.9, 0.85],
  /** rank 起径乘子（与长度同向）。工程设定。【工程设定无现实基准】 */
  scaffoldRankRadius: [1.03, 0.97, 0.92, 0.89, 0.87],
  /** Spec §3 圆头-卵圆（round-headed 无强开张/强领导口径）——领导枝 **0.46**（中庸
   *  带：圆头顶由骨架链共构、领导不翻转树顶〔T009.3 弱领导翻转警示的安全带内〕；
   *  triadica 0.44 / yedoensis 终值 0.42–0.46 带中；6 m 级领导链复利外伸小于 9 m 档
   *  ——Step 3 探针回推，涌现树高越锚域即回调记档）。【紫叶李特有（定性 Verified
   *  质性 + 幅度工程设定 + 探针回推）】 */
  leaderLengthRatio: 0.46,

  // 逐级分级（主次分级；低级陡、末级缓——家族方法沿用）
  /** 工程设定（branch_radius_decay Unknown，无现实基准；6 L1 下起径落差由
   *  scaffoldThickness/rank 承载，逐级比沿用家族量级）。【工程设定无现实基准】 */
  radiusRatio: [0.48, 0.54, 0.6, 0.65],
  /** 工程设定（branch_length_decay Unknown；「枝条细长」的长度衰减读向由末级 wander/
   *  upturn 姿态链承载——方法恒同，长度比沿用家族量级）。【工程设定无现实基准】 */
  lengthRatioBase: 0.42,
  lengthRatioSpan: 0.15,
  /** L1 0.62 通体锥度（开展圆枝的骨架级通体收张）。工程设定（Spec 无锥度数值）。
   *  【工程设定无现实基准】 */
  endRatio: [0.62, 0.6, 0.6, 0.6, 0.6],

  // 冠内通透（密度先验 = yedoensis 校准终值带起步——任务书指定；本资产叶幕无独立
  // 读数记档）
  /** 叶幕密度无本资产读数（Spec 无冠透明度记载——长季恒紫为色相事实非密度事实）→
   *  **yedoensis 校准终值 0.90 起步**（紫叶满冠 ≈ yedoensis foliage 满冠读向合成：
   *  满布由 default 卡壳带地板 0.98 独立承载，本字段作用于梯度带/内衬；疏密差异归
   *  槽 6/7 显式覆写 0.80/0.96）。【家族共性候选】（canopyDensity 类）基调 = 密度先验
   *  （yedoensis 终值带，工程设定记档） */
  canopyDensity: 0.9,
  /** 外密内疏为家族方向沿用；yedoensis 终值 0.46 厚壳带起步（default 卡紫叶满冠布
   *  壳带同源——壳带即紫叶卡主布区）。【家族共性候选】值 = 密度先验（yedoensis 终值） */
  crownShellStart: 0.46,
  /** 芯层起点与地板值：yedoensis 终值带起步（紫叶满冠中密芯层 + blossom 混布相的
   *  共用折衷）。【家族共性候选】值 = 密度先验（yedoensis 终值） */
  crownCoreStart: 0.12,
  coreDensityFloor: 0.1,
  /** 规则①（枝干通道：主干大枝进冠不被封死）；数值工程设定（家族量级按 6 m 树高档
   *  缩放——yedoensis 0.50 × ≈2/3）。【家族共性候选】值 = 工程设定（树高档缩放） */
  channelRadius: 0.34,
  /** 规则①骨架枝通道；工程设定（家族量级沿用）。【工程设定无现实基准】 */
  channelBranchScale: 0.75,
  channelLengthRatio: 0.45,
  /** 规则③（局部空腔：满冠相的冠内空隙表达——数量少（2，yedoensis 终值同款））。
   *  【结构计数类：槽间恒等】数量工程设定。【工程设定无现实基准】 */
  voidCount: 2,
  /** 空腔半径域小档（0.28–0.48：yedoensis 0.42–0.72 × ≈2/3 按 6 m 树高档缩放——
   *  满冠连续读向不以大空腔破面）。【家族共性候选】（半径域机制沿用）值 = 密度先验
   *  （树高档缩放） */
  voidRadiusMin: 0.28,
  voidRadiusMax: 0.48,
  /** 工程设定（空腔聚冠心、避冠壳——家族沿用）。【工程设定无现实基准】 */
  voidCenterBias: 0.6,

  // 叶簇与拓扑预算（叶簇挂末两级 L4/L5——家族语义沿用；紫叶李「簇位」= 双卡共用
  // 布置球：default 卡 = 紫叶卡满冠布点；blossom 卡 = 花卡 + 幼叶卡混布——同一簇位表/
  // 候选流，卡种与配比由 CERASIFERA_CARD_POPULATIONS 键控）
  /** Spec §4 着花位：花布满冠壳层一年生枝（照片读向：冠面花叶混布）+ 叶簇沿末级枝
   *  散布。簇位数 L5=2 + L4=1（家族沿用——「末级枝外段 + 枝端」位点）。【结构计数
   *  类：槽间恒等】【家族共性候选】 */
  clustersL5: 2,
  clustersL4: 1,
  /** 工程设定（「外段」幅度的家族沿用——末级枝外段受光区；花卡/叶卡共用站位带）。
   *  【家族共性候选】值 = 工程设定 */
  clusterInnerStartL5: 0.44,
  clusterInnerStartL4: 0.4,
  /** 簇半径 0.12–0.18（花卡宽 0.10–0.16 与叶卡长 0.04–0.08 的双卡共用布置球——
   *  6 m 域中值量级 ≈ yedoensis 0.18–0.27 × ≈2/3；簇半径 ≈ 花卡宽量级〔簇位即花位〕
   *  + 叶卡布点外裕）；L4 簇 ×1.15 承接更粗末级枝——家族沿用。【簇半径比类 = 家族
   *  共性候选】绝对量级 =【紫叶李特有】（6 m 档 + 双卡共用簇位的折衷量级） */
  clusterRadiusMinL5: 0.12,
  clusterRadiusSpanL5: 0.06,
  clusterRadiusScaleL4: 1.15,
  /** 工程设定（家族沿用——短枝梢簇随之缩小的 cap 语义：L5 枝长 ~0.3–0.5m 下 cap
   *  0.17–0.28，簇半径实际由 cap 主导）。【家族共性候选】值 = 工程设定 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除的间距保险：0.52（**中密档起步**——yedoensis 0.50 密端稍放宽一档：
   *  花单生散布读向〔vs yedoensis 花序簇生密壳〕的簇间间隙稍大；簇心距 ≥
   *  0.52×(ri+rj) ≈ 0.12–0.18m；挂点 rng/卡 rng 无条件消费后丢弃，确定性不破）。
   *  【间距机制 = 家族共性候选】值 =【紫叶李特有】（单生散布读向中密档起步） */
  clusterMinSeparation: 0.52,
  /** 工程设定（簇-枝梢生长关系幅度项，家族沿用）。【家族共性候选】值 = 工程设定 */
  clusterForwardOffset: 0.2,
  /** 每簇卡候选数 **K = 10 = 双卡共用候选数**（结构计数类：槽间恒等**且卡间恒等**
   *  ——rng 消费恒等的结构性保证，见模块头设计 ②）：default 卡 = 10 紫叶卡候选/簇位
   *  （810 簇位 × 10 → 满冠近满布由地板 0.98 承载）；blossom 卡 = 10 候选/簇位（花卡/
   *  幼叶卡角色由配比阈值划分——yedoensis 同 K 同档）。【每簇叶量类 = 家族共性候选】
   *  绝对值 =【紫叶李特有】（双卡共用折衷 + 实测待校） */
  clusterLeavesL5: 10,
  clusterLeavesL4: 10,
  /** 外壳偏置 0.44（yedoensis 终值同款——紫叶卡沿簇壳偏置 = 满冠外表面布点读向与
   *  blossom 混布冠壳层的共用值；r̂ ∈ [0.56, 1] 宽域分布）。【家族共性候选】（壳偏置
   *  机制）值 = 密度先验（yedoensis 终值） */
  clusterShellBias: 0.44,
  clusterShellGamma: 0.9,
  /** 真叶宽 2–4 cm（FRPS「宽2-4(6)厘米」Verified）× ≈2 单叶工程映射（夏栎第一实例
   *  口径——叶卡 = 叶簇抽象非等比复刻）→ **卡宽 0.04–0.08**（族内小端——真叶小于
   *  yedoensis 2.5–7 cm 一档；先例口径：国槐 0.07–0.12 / 夏栎 0.08–0.13 /
   *  yedoensis 0.05–0.14——紫叶李更小端）。default 主卡 + blossom 幼叶卡共用。
   *  【卡尺寸域类 = 家族共性候选】绝对量级 =【紫叶李特有】（真叶域 Verified × 家族
   *  映射） */
  leafWidthMin: 0.04,
  leafWidthSpan: 0.04,
  /** 真叶长/宽独立域（长 3–6 / 宽 2–4 Verified）的**配对推断** L/W ≈ 1.5–2.0（独立
   *  域配对相关假设记档——椭圆/卵/倒卵形长宽正相关 + 先端急尖基楔形的典型比；比
   *  yedoensis 1.7–2.2 略圆钝——圆钝锯齿 + 叶形相对宽的读向同向）。【长宽比域类 =
   *  家族共性候选】值 =【紫叶李特有】（配对推断 Inferred 记档） */
  leafAspectMin: 1.5,
  leafAspectSpan: 0.5,

  // 树皮近景微起伏（**第 18 皮语言同系变体**——Step 1 裁定 5：机制同系〔横纹皮孔带
  // = yedoensis 同型，NC State "many horizontal lenticels" Verified〕+ 基色偏移/光泽
  // 降档由 3b 材质消费——profile 只留皮拓扑位：横纹带机制参数域沿 yedoensis（光滑
  // 基底浅浮雕 + 低谐波 + 高游走短纹），基色（红褐-暗灰/暗褐 vs 灰-灰褐）与光泽
  // 降档不入几何）
  /** 光滑基底浅浮雕锚定 0.012（yedoensis 同档同值——幼-中龄光滑皮相〔NC State
   *  "smooth" + Bean's "young bark glabrous"〕的近于平基底；皮孔横纹带为材质层语言
   *  不入几何谐波）。主干基环半径 ≈0.15–0.2m（6 m 档 Step 3 域）→ 峰幅度 ≈1.8–
   *  2.4mm——近景微起伏可辨、中景剪影光滑。亚视觉地板联动同先例：细枝管平滑发射，
   *  仅主干有效起伏。【幅度 ∝ 半径量级挂钩 = 家族共性候选】绝对值 =【紫叶李特有】
   *  （同系变体同档）槽间恒等（barkRelief 非形态差异维度——slot-0 定义、其余槽
   *  spread 继承） */
  barkRelief: {
    amplitudeRatio: 0.012,
    /** 低谐波 {3,6}（yedoensis 同值——k3 光滑基底微起伏 + k6 皮孔横纹带的周向稀布；
     *  ≤ 主干 radial 14 的奈奎斯特域 7 留 1 档边际——家族同款边际纪律）。【谐波
     *  语言 = 紫叶李特有（第 18 同系变体——机制值沿先例）】 */
    harmonics: [3, 6],
    /** 轴向游走基率 10 rad/m（yedoensis 同值——横向皮孔短纹带的轴向快速断裂〔横纹
     *  语言 = 高游走〕同系读向）。【游走机制 = 家族共性候选】速率值 =【紫叶李特有】
     *  （同系变体沿先例） */
    drift: 10,
  },

  /** 主干拓扑（径向 14：奈奎斯特域容纳谐波 6（14/2=7 ≥ 6+1 边际）+ 近景圆度；环段 14
   *  承载根部 flare 与挂点插值——yedoensis 同拓扑（皮面 20782 预算承载，见模块头算术
   *  摘要）。工程设定（trunk_taper_ratio / basal_flare_ratio 均 Unknown——flare 沿
   *  家族常量，Step 3 微调归几何））。【工程设定无现实基准】 */
  trunk: { radial: 14, segs: 14, wander: 0.05, upturn: 0.05 },

  /** 五级枝拓扑（L1 骨架枝 → L5 末梢）——家族五级方法沿用，级数槽间不动。姿态分级
   *  为紫叶李**枝先上举后平展微收的圆头语言**：upturn [0.09,0.07,0.04,0.01,-0.02]
   *  单调递减**低正 → 微负链**（大枝斜上〔L1–L2 正〕→ 中级平伸〔L3 近零〕→ 枝梢
   *  平展微收〔L4/L5 微负——圆头先端闭合读向〕；vs yedoensis 拱起外倾负链〔伞形〕的
   *  反向取向——圆头 vs 伞形的姿态链分征）；wander 骨架级 0.07 顺直（「枝条细长」
   *  ——细长顺直骨架）+ 末级乱幅 0.35 家族量级（「多分枝」的细枝网读向）；分级
   *  单调性保持。各级数值工程设定（方向 Spec Verified〔FRPS 枝态句 + 圆头照片
   *  双问〕）。【连续形态参数 = 紫叶李特有（圆头姿态链定档）】 */
  levels: [
    { radial: 8, segs: 9, wander: 0.07, upturn: 0.09 },
    { radial: 7, segs: 8, wander: 0.12, upturn: 0.07 },
    { radial: 6, segs: 5, wander: 0.19, upturn: 0.04 },
    { radial: 5, segs: 4, wander: 0.27, upturn: 0.01 },
    { radial: 4, segs: 3, wander: 0.35, upturn: -0.02 },
  ],
  /** 子枝挂点计划 L1→L2 / L2→L3 / L3→L4 / L4→L5（结构计数类：改值即改面数——槽间
   *  恒等；挂点分布沿用家族拓扑——L3→L4 三挂点 + L4→L5 两挂点承载 5 骨架下的簇位
   *  量 810，yedoensis 同拓扑同数）。工程设定。【工程设定无现实基准】 */
  childPlan: [
    { ts: [0.45, 0.72, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.62, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 卵圆窄端组合（009.3 语法复制）：**冠幅比域窄端个体**——Spec §3 冠幅比
 * 0.8–1.1 谱带窄端（0.8 下沿读向；圆头-卵圆变奏的卵圆直立端）。组合：冠幅比降
 * （0.60——**回调轮 2026-10-02：0.41→0.60（两轮：0.41→0.52→0.60）**〔涌现
 * 0.565→0.82 贴下带——宽度涌现实测近严格 ∝ crownWidthRatio（角度带贡献弱），
 * cwr = 外泄补偿刻度非窄端身份排序轴〔窄端身份 = 冠高比 0.76 全槽最高 + 角上界
 * 收 + 挂高段上移 + 领导 0.54 的复合〕；初值沿 yedoensis 外泄模型推算失效记档见
 * 模块头「涌现回调记档」〕）+ 冠高比升（0.76 卵圆直立纵域——triadica 幼相带 0.78 同型）+ 冠心升
 * （0.62）+ 横展角收窄上举（44–52°——**回调轮：38–52→44–58**〔窄角外泄塌缩校正
 * ——直立相收窄读向保持：上界 < slot-0 64°/域宽 14° 不变〕）+ 挂高段上移收窄
 * （0.54–0.68 span 0.14）+ 领导枝偏强（0.54——卵圆直立端；涌现树高读向偏高，
 * 探针回调记档）+ crownTopBias 转正（0.06 顶密）+ upturn 链 ×~1.3（直立相——
 * L5 仍微负保圆头语言）+ wander 收紧。upturn 分级结构不动（同种语言——窄端个体
 * 而非柱冠）。
 */
const CERASIFERA_SLOT1_PROFILE: BroadleafShapeProfile = {
  ...CERASIFERA_SLOT0_PROFILE,
  crownWidthRatio: 0.6,
  crownCenterRatio: 0.62,
  crownHeightRatio: 0.76,
  crownTopBias: 0.06,
  scaffoldAngleMin: 44,
  scaffoldAngleMax: 58,
  scaffoldAttachMin: 0.54,
  scaffoldAttachSpan: 0.14,
  scaffoldRankLength: [1.08, 1.02, 0.96, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.9, 0.88],
  leaderLengthRatio: 0.54,
  levels: [
    { radial: 8, segs: 9, wander: 0.05, upturn: 0.12 },
    { radial: 7, segs: 8, wander: 0.09, upturn: 0.09 },
    { radial: 6, segs: 5, wander: 0.14, upturn: 0.06 },
    { radial: 5, segs: 4, wander: 0.2, upturn: 0.02 },
    { radial: 4, segs: 3, wander: 0.26, upturn: -0.02 },
  ],
};

/**
 * slot-2 圆头开展宽端组合（009.3 语法复制）：**开张宽端**——Spec §3 冠幅比 0.8–1.1
 * 上段（圆头-卵圆变奏的开展端——NC State Spreading 词 + 照片双问幅比 ≈1.0 的宽端
 * 个体）。组合：冠幅比（0.61——**回调轮 2026-10-02：0.42→0.61（两轮：0.42→0.58→
 * 0.61）**〔涌现 0.704→1.039/1.013 上带内——宽度涌现实测近严格 ∝ crownWidthRatio，
 * 宽端谱带序保持 > slot-1 0.60；初值沿 yedoensis 外泄模型推算失效记档见模块头
 * 「涌现回调记档」；参数面倒置有意现象〔s0 0.55 < 宽端——crownWidthRatio 非槽
 * 身份排序轴的记档〕——宽端身份由横展角/低挂段/rank0 势差轴承载〕）+ 冠高比降
 * （0.60 扁圆
 * 端）+ 冠心降（0.52——冠最宽带下压）+ 横展角大（56–70° 开展端）+ 挂高段下移放宽
 * （0.38 起 span 0.24——低位分枝的宽端）+ 首枝 rank 主导强（×1.26）+ crownTopBias
 * 负（−0.10 顶部圆化平展）。
 */
const CERASIFERA_SLOT2_PROFILE: BroadleafShapeProfile = {
  ...CERASIFERA_SLOT0_PROFILE,
  crownWidthRatio: 0.61,
  crownCenterRatio: 0.52,
  crownHeightRatio: 0.6,
  crownTopBias: -0.1,
  scaffoldAngleMin: 56,
  scaffoldAngleMax: 70,
  scaffoldAttachMin: 0.38,
  scaffoldAttachSpan: 0.24,
  scaffoldRankLength: [1.26, 1.05, 0.95, 0.87, 0.82],
  scaffoldRankRadius: [1.06, 0.97, 0.91, 0.87, 0.84],
  leaderLengthRatio: 0.46,
};

/**
 * slot-3 偏冠组合（009.3 语法复制）：冠不对称——一侧枝展显著强于对侧（现实依据：
 * 散布互生骨架的方位强弱分化〔骨架排列 Unknown——散布口径使偏侧势差更自由〕+
 * Spec §3 冠幅比株间变幅——方向采信；幅度工程设定）。组合：asymmetry 升（0.52）
 * + scaffoldRankLength 首枝 ×1.72 / 弱势 ×0.70（一侧枝展压倒性——首枝质量占比
 * ≈0.32，配 4 弱枝近均分 → 质心稳定指向首枝方位；榉 ×1.50 / 悬 ×1.62 / 栾 ×1.78 /
 * 国槐 ×1.72 同构量级带）+ scaffoldRankRadius 同向（×1.10）+ 冠幅比 0.45 容纳域
 * + 角域贴标准微扩（50–66°）+ 挂高段贴标准。其余维度贴标准（偏冠 = 方位维差异）。
 */
const CERASIFERA_SLOT3_PROFILE: BroadleafShapeProfile = {
  ...CERASIFERA_SLOT0_PROFILE,
  crownWidthRatio: 0.45,
  crownCenterRatio: 0.58,
  asymmetry: 0.52,
  scaffoldAngleMin: 50,
  scaffoldAngleMax: 66,
  scaffoldAttachMin: 0.44,
  scaffoldAttachSpan: 0.22,
  scaffoldRankLength: [1.72, 1.02, 0.9, 0.82, 0.7],
  scaffoldRankRadius: [1.1, 0.96, 0.9, 0.86, 0.8],
  leaderLengthRatio: 0.46,
};

/**
 * slot-4 低冠组合（009.3 语法复制 + **本资产差异轴**）：**低位分枝密度高档个体**——
 * FRPS「多分枝，枝条细长，开展」的低位端读向（单干准入内：挂高段最低起 + 跨度最宽 +
 * 多分枝细枝网稍强）。组合：挂高段下移放宽（attachMin **0.32** + span **0.28**——
 * 8 槽最低位最宽段：低位分枝 + 挂高段松散）+ 冠心降（0.52）+ crownTopBias 负（−0.08
 * 底密）+ 横展角大（50–66° 低枝开张）+ 姿态下压（levels upturn ×~0.6——上举弱化端、
 * 冠缘摊平；L4/L5 微负保平展收口；分级单调性保持）+ wander 稍强（「多分枝」细枝网
 * 端）+ 簇半径微升（0.13–0.19 低开张大簇）+ 领导枝弱化（0.42——低冠槽弱顶与低位
 * 分枝同向）+ 冠幅比 0.57（**回调轮 2026-10-02：0.43→0.57**〔涌现 0.741→1.004/0.998——
 * 初值沿 yedoensis 外泄模型推算失效记档见模块头「涌现回调记档」〕）。
 */
const CERASIFERA_SLOT4_PROFILE: BroadleafShapeProfile = {
  ...CERASIFERA_SLOT0_PROFILE,
  crownWidthRatio: 0.57,
  crownCenterRatio: 0.52,
  crownHeightRatio: 0.7,
  crownTopBias: -0.08,
  scaffoldAngleMin: 50,
  scaffoldAngleMax: 66,
  scaffoldAttachMin: 0.32,
  scaffoldAttachSpan: 0.28,
  scaffoldRankLength: [1.16, 1.03, 0.96, 0.91, 0.86],
  scaffoldRankRadius: [1.03, 0.96, 0.92, 0.89, 0.87],
  leaderLengthRatio: 0.42,
  clusterRadiusMinL5: 0.13,
  levels: [
    { radial: 8, segs: 9, wander: 0.08, upturn: 0.05 },
    { radial: 7, segs: 8, wander: 0.13, upturn: 0.04 },
    { radial: 6, segs: 5, wander: 0.2, upturn: 0.02 },
    { radial: 5, segs: 4, wander: 0.28, upturn: -0.02 },
    { radial: 4, segs: 3, wander: 0.36, upturn: -0.05 },
  ],
};

/**
 * slot-5 高冠组合（009.3 语法复制）：高分枝清干个体——公园清干修剪语境的自然变体
 * （挂高段上段端个体——与 slot-4 低位端构成「低位分枝密度」差异轴两端）。组合：
 * 挂高段上移收窄（attachMin 0.66 + span 0.10——高挂点 + 挂高段集中）+ 冠心升（0.62）
 * + crownTopBias 转正（0.04 顶密）+ 领导枝偏强（0.50——高冠槽树高读向偏高与身份
 * 同向）+ 横展角收（44–58°——**回调轮 2026-10-02：40–54→44–58**〔高挂窄角双重
 * 塌缩校正——涌现 0.505→0.81 贴下带；收窄读向保持：域宽 14° + 高挂段不动，初值
 * 失效记档见模块头「涌现回调记档」〕）+ 姿态上举（levels upturn ×~1.35；L4 微正
 * L5 微负——分级单调性保持）+ 冠高比降（0.62 高挂点纵域收窄）+ 冠幅比 0.72
 * （**回调轮 2026-10-02：0.43→0.72（三轮：0.43→0.62→0.67→0.72）**〔高挂窄角
 * 直立三重外泄塌缩的补偿刻度——涌现 0.505→0.811/0.804（8 槽最窄冠保持——高冠清干身份
 * 由挂高段 0.66–0.76/upturn ×1.35/领导枝 0.50 承载，crownWidthRatio 非槽身份排序
 * 轴）；初值失效记档见模块头「涌现回调记档」〕）+ asymmetry 降
 * （0.38）。
 */
const CERASIFERA_SLOT5_PROFILE: BroadleafShapeProfile = {
  ...CERASIFERA_SLOT0_PROFILE,
  crownWidthRatio: 0.72,
  crownCenterRatio: 0.62,
  crownHeightRatio: 0.62,
  asymmetry: 0.38,
  crownTopBias: 0.04,
  scaffoldAngleMin: 44,
  scaffoldAngleMax: 58,
  scaffoldAttachMin: 0.66,
  scaffoldAttachSpan: 0.1,
  scaffoldRankLength: [1.1, 1.03, 0.97, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.91, 0.89],
  leaderLengthRatio: 0.5,
  levels: [
    { radial: 8, segs: 9, wander: 0.05, upturn: 0.12 },
    { radial: 7, segs: 8, wander: 0.09, upturn: 0.09 },
    { radial: 6, segs: 5, wander: 0.14, upturn: 0.06 },
    { radial: 5, segs: 4, wander: 0.2, upturn: 0.03 },
    { radial: 4, segs: 3, wander: 0.26, upturn: -0.01 },
  ],
};

/**
 * slot-6 疏松组合（009.3 语法复制）：通透疏端——密度先验带（yedoensis 终值 0.90 起步
 * 带）的疏端个体。**default 卡读向记档**：紫叶满冠身份跨槽稳定（壳带地板键控——
 * 冠面紫覆盖不随本槽显著收缩），疏密差异落冠缘参差加深 / 内衬透度 / blossom 混布相
 * 通透感（疏端 = 冠缘缝隙读向个体——裸枝配比不变下簇间通透感增强）。组合：
 * canopyDensity 0.80 + crownShellStart ↑（0.52 壳带更薄）+ crownCoreStart ↓（0.10）+
 * coreDensityFloor ↓（0.05）+ 空腔半径域 ↑（0.34–0.60）+ clusterMinSeparation ↑
 * （0.58 疏簇更散）+ clusterShellBias ↓（0.38 散布更宽）+ 领导枝弱（0.42——多枝
 * 共构开张端）+ 冠幅比 0.47（**回调轮 2026-10-02：0.44→0.47**〔blossom 卡涌现
 * 0.786→0.877/0.846 越下带校正——小档；初值失效记档见模块头「涌现回调记档」〕）。
 */
const CERASIFERA_SLOT6_PROFILE: BroadleafShapeProfile = {
  ...CERASIFERA_SLOT0_PROFILE,
  crownWidthRatio: 0.47,
  canopyDensity: 0.8,
  crownShellStart: 0.52,
  crownCoreStart: 0.1,
  coreDensityFloor: 0.05,
  voidRadiusMin: 0.34,
  voidRadiusMax: 0.6,
  clusterMinSeparation: 0.58,
  clusterShellBias: 0.38,
  leaderLengthRatio: 0.42,
};

/**
 * slot-7 丰满组合（009.3 语法复制）：密团冠端——密度先验带密端（中龄生长季满冠
 * 个体；default 卡 = 紫叶最密实满冠读向——盛夏浓紫相个体，冠缘参差最小；blossom =
 * 花叶混布最密端）。组合：canopyDensity 0.96（先例同款预算校准流程带：朴 0.93 /
 * 樟 0.94 / 国槐 slot-7 0.96 / yedoensis slot-7 0.96 定档——结构性上限 36982（模块头）
 * 保证带内）+ crownShellStart ↓（0.42 满密壳带更厚）+ crownCoreStart ↑（0.14）+
 * coreDensityFloor ↑（0.12 团冠感）+ 空腔半径域 ↓（0.24–0.42）+
 * clusterMinSeparation ↓（0.46 簇更密）+ clusterShellBias ↑（0.50 簇更实）+
 * 冠幅/冠高比 0.57 / 0.72（团冠体量——冠幅比**回调轮 2026-10-02：0.43→0.57**
 * 〔涌现 0.623→0.835/0.821 带内中段；初值失效记档见模块头「涌现回调记档」〕）+ 领导枝
 * 0.44（团冠顶密带内——探针回调记档）。
 */
const CERASIFERA_SLOT7_PROFILE: BroadleafShapeProfile = {
  ...CERASIFERA_SLOT0_PROFILE,
  crownWidthRatio: 0.57,
  crownHeightRatio: 0.72,
  canopyDensity: 0.96,
  crownShellStart: 0.42,
  crownCoreStart: 0.14,
  coreDensityFloor: 0.12,
  voidRadiusMin: 0.24,
  voidRadiusMax: 0.42,
  clusterMinSeparation: 0.46,
  clusterShellBias: 0.5,
  leaderLengthRatio: 0.44,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽语法复制——标准 / 卵圆窄端 / 圆头开展宽端 /
 * 偏冠 / 低冠 / 高冠 / 疏松 / 丰满；方向名仅为标签，槽身份 = 多维取值整体组合）；紫叶
 * 李沿 Spec §3 幅度轴展开：**冠幅比 0.8–1.1 谱带两端**（slot-1 窄端 / slot-2 开展宽端）
 * / **圆头-卵圆变奏**（slot-0 圆头锚点 / slot-1 卵圆直立 / slot-2 扁圆开展）/
 * **偏冠端**（slot-3）/ **低位分枝密度轴两端**（slot-4 低位多分枝端〔FRPS「多分枝，
 * 枝条细长，开展」的读向载体〕/ slot-5 高位清干端）/ **疏密端**（slot-6/7——密度先验
 * 带两端；default 卡紫叶满冠身份跨槽稳定〔壳带地板〕，疏密落冠缘/内衬/blossom 混布
 * 通透感）。slot-1…7 以 slot-0 锚点为底的差量展开定义——**结构计数类字段（trunk/
 * levels radial/segs、childPlan、簇位数、每簇卡候选 K、voidCount、scaffoldCount）与
 * 叶卡尺寸/长宽比域（叶身份）由展开继承逐位恒等**（皮面数恒等 20782 与 rng 消费次数
 * 恒等的结构性保证）；barkRelief 槽间恒等（spread 继承）；**花卡语言
 * （CERASIFERA_FLOWER_CARD）与双卡人口表（CERASIFERA_CARD_POPULATIONS）槽外恒定
 * （种级身份，不随槽展开）**——双卡 rng 消费恒等设计见模块头。morphSeed 路由见
 * assets/asset_tree_cerasifera.asset（Step 3a 交付）。
 */
export const CERASIFERA_SHAPE_PROFILES: BroadleafShapeProfile[] = [
  CERASIFERA_SLOT0_PROFILE,
  CERASIFERA_SLOT1_PROFILE,
  CERASIFERA_SLOT2_PROFILE,
  CERASIFERA_SLOT3_PROFILE,
  CERASIFERA_SLOT4_PROFILE,
  CERASIFERA_SLOT5_PROFILE,
  CERASIFERA_SLOT6_PROFILE,
  CERASIFERA_SLOT7_PROFILE,
];
