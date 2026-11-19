/**
 * runtime/procedural/tree/persica/persicaShapeProfile —— 碧桃 shapeProfile 数值面
 * （T013.3 Step 2，阔叶家族契约第十六实例化——**花木族第三成员·重瓣花语言首例 +
 * 花色谱淡红系第三系 + 先花后叶满壳型（yedoensis 型）方法复制第二例**；方法复制自
 * 紫叶李（T013.2 花卡语言首个复制消费者，第十五实例）经东京樱花（T013.1 花卡语言
 * 首证，第十四实例）的通路：../cerasifera/cerasiferaShapeProfile（最新实例化体例）
 * 与 ../yedoensis/yedoensisShapeProfile（先花后叶满壳型直接复制源）同构——双卡人口
 * 组/花卡参数组/八槽差量语法的最近缘先例模板）。
 *
 * 职责：碧桃（*Amygdalus persica* L. var. *persica* f. *duplex* Rehd.〔FRPS 38:17
 * 口径——桃之观赏变型，「碧桃（群芳谱）f. duplex Rehd. 花重瓣，淡红色。」〕；现口径
 * *Prunus persica* (L.) Batsch〔iplant 接受名〕；园艺名 'Duplex'〔中文维基钉死〕，
 * 蔷薇科落叶小乔木——**早春淡红重瓣花满树〔先花后叶〕= 身份轴**）枝干/冠层/双卡人口
 * 的形态参数**数值面**——类型契约 = 阔叶家族契约 ../broadleaf/broadleafShapeProfile
 * （BroadleafShapeProfile，零修改第十六实例化——013.1 Step 1 裁定 Family 复用；字段
 * 语义、【家族共性候选】标注、T009.3 消费语义与槽间恒等纪律见家族文件）。**十五先例
 * 的数值是证据不是家族真理**，本文件全部数值依据 docs/research/persica-reference.md
 * （Spec Version 1.0——主代理采样终审通过零修正，2026-10-02；生产以「消费摘要」区
 * 为准，承重数值下钻 §2 硬数值表）碧桃自己的现实事实重定；下方逐字段标注三标注之一：
 * 【家族共性候选】（沿家族默认）/【碧桃特有】（本资产新证据）/【工程设定无现实基准】
 * （不编造现实依据）。**本文件在 BroadleafShapeProfile 之外镜像先例新增双卡人口参数组
 * （PersicaFlowerCard / PersicaCardPopulation）+ 重瓣花色锚常量组（蕾深粉→开淡红 +
 * 中心深化三常量——3b 材质单一数据源消费）——重瓣花语言首例的资产侧语言位：家族契约
 * 无花卡字段（013.1 先例语法），profile 单一数据源承载两套卡人口与花色谱。**
 * 边界：碧桃资产私有数值面——不进 ProceduralBuild 公共签名（build 消费 params.preset
 * 按卡分源路由到卡人口，骨架/干/密度场共享——树类池键 sourceKeyOf(assetId, slot,
 * preset) 原生支持，见 assets/asset_tree_persica.asset，Step 3a 交付）；比率字段以
 * totalHeight（形态参数域树高）或实际涌现高度为基；角度字段以度存、弧度算。
 *
 * ── Step 1 结构分析裁定（Spec 1.0 × 先例方法基线对照，任务书待裁决位 1–5 回填；
 *    参数面承载要点）──
 *
 * ■ 双卡机制（裁定 1——**yedoensis 型直接复制第二例**，卡位语义两型各第二例、推广性
 *   闭环）：profile 为单一数据源——骨架/干/密度场参数两卡共享（BroadleafShapeProfile
 *   字段），卡人口参数两套：**default = 花期淡红重瓣满壳相**（花卡近满布 + 零星叶
 *   0–5% + 裸枝 0–5%——Spec 满壳四路承重〔FRPS「先于叶开放」+ NC State "before
 *   leaf-out" + 中文维基「先花后叶」+ 双问照片无叶〕+ 整树帧双问 "fully shell-like
 *   无裸枝可见"——**比 yedoensis 裸枝 10–15% 更满一档**；零星叶 = 盛花末段少量绿幼梢
 *   弱读向〔上海帧 03-31〕）；**foliage = 花后绿叶满冠相**（绿叶满冠、无花卡——
 *   yedoensis foliage 同语义）。远景 canopy 共享冠代理几何 + BROADLEAF_CANOPY_
 *   CROWN_PRESETS 淡红花相冠色行（花色谱第三系——3c/4 增行）；干/骨架几何双卡共享
 *   （第 18 皮语言第三变体两卡同渲）。
 *
 * ■ 双卡 rng 消费恒等设计（「同槽同消费次数」的可断言性——3a 几何消费纪律，镜像
 *   yedoensis/cerasifera 模块级承诺）：
 *   ① 骨架/干/簇位生成不读 preset——两卡逐位同流（同 seed 同骨架的卡间骨架一致性
 *      验收项的参数面保证）；
 *   ② 每簇位卡候选数 K = clusterLeavesL5/L4 = 10（结构计数类：槽间恒等**且卡间恒等
 *      ——K 不进双卡人口表 = 恒等的结构性保证**）；每候选固定消费（簇内位形/尺寸/
 *      朝向抽样）——消费次数与 preset 无关；
 *   ③ preset 差异全部落在「消费后映射」——零新增 rng：卡种角色（重瓣花卡/零星叶/
 *      裸枝 vs 绿叶卡）= 候选确定性散列 + 卡人口配比阈值（koelreuteria 花果「保留簇位
 *      表确定性区域判据 + 位置散列排序 + 固定步长抽选」零 rng 账目法的双卡推广——
 *      两先例同法）；卡尺寸域按 (preset, 角色) 键控映射（重瓣花卡域 vs 叶卡域——同一
 *      尺寸抽样 u 的值域改写，消费数不变）；default 壳带存活地板 = 密度场键控抬升
 *      （数据分支不回卷 rng——家族「消费次数与数据分支无关」纪律直接继承）。
 *   ⇒ 同槽 default/foliage 两卡 rng 消费次数逐位恒等；参数面自检（本文件配套测试）
 *      锁：双卡人口表 schema 封闭（无每卡计数字段）+ K 槽间恒等。
 *
 * ■ 重瓣花卡语言（裁定 2——重瓣花语言首证之语言定义；几何 1 卡 = 1 朵单生重瓣花
 *   〔稀 2 朵并生——FRPS「花单生」+ Bean's "usually solitary, sometimes in pairs" +
 *   NC State "solitary or occasionally paired" 三源一致，cerasifera 同型〕）：
 *   **外轮五瓣场（cos5θ 复数幂族内共用）+ 内轮瓣化填充层（心部密集短瓣域——双问
 *   「心部被瓣填充蕊不可见」直接证据）+ 皱波缘载波（cos25θ——cerasifera 波缘参数域
 *   变体）+ 中心深化色渐变（蕾深粉→开淡红玫瑰粉）+ 贴枝几无梗布局**（FRPS「花梗极短
 *   或几无梗」——花沿枝列贴生读向，vs cerasifera 花梗 1–2.2 cm 点阵悬垂——卡内花位
 *   布点半径差一个量级）；**瓣数 10–30+ 枚不逐瓣建模**（SDF 统计表达 = 外轮 5 + 内轮
 *   密集层——瓣数统计域进本 config〔petalsMin/petalsSpan〕，几何侧 3a/材质侧 3b 消费）；
 *   朵形/瓣形/皱波/蕊瓣化的 SDF 绘制归 persicaMaterials（平移不变 SDF 方案 A 承载，
 *   Step 3b 交付——GLSL 成本 ≈ cerasifera 朵级 +1 内轮场，成本记账对账归 3b）；花色
 *   谱锚进本 config 色锚常量组（下条）。
 *
 * ■ 花色谱锚（裁定 2 承接——花色谱第三系）：淡红-玫瑰粉带（FRPS f. duplex「淡红色」
 *   主锚 + 双问 rose pink 中-深粉、中心深化；深红端〔绛桃/绯桃〕域外）——**三常量
 *   组**：开瓣淡红基色（PERSICA_FLOWER_CARD_COLOR）/ 蕾深粉端（PERSICA_FLOWER_BUD_
 *   COLOR）/ 中心深化端（PERSICA_FLOWER_CENTER_COLOR——内轮瓣化填充层中心 magenta
 *   偏端读向）；**谱系色域链第三点**：yedoensis 白主调（R−G = 8）→ cerasifera 粉白
 *   （R−G = 20）→ persica 淡红（R−G = 36 基色）——色值绝对锚 Spec Unknown ⑥ 记档，
 *   工程值按谱带定性锚定 + T024 presets 对账（3b/3c 消费本常量组为单一数据源——
 *   cerasifera 先例常量在 Materials，本资产前移进 config：重瓣三层色渐变的参数面
 *   承载）。
 *
 * ■ 花果账目 Constraints（裁定 3——三判据账目法留痕）：
 *   **花：建账满壳最高档**——①属相内显著性中强：淡红重瓣满壳公园早春标志（Bean's
 *   「some of the loveliest of all trees」）②主语境覆盖：先花后叶型 default 卡即身份
 *   卡③库内独有：重瓣朵语言 + 淡红谱第三系 + 贴枝单生三重无先例；密度档 = 满壳
 *   （双问 "fully shell-like 无裸枝"——裸枝 0–5%，比 yedoensis 10–15% 更满）。
 *   **果：不建模（三判据全否，零果字段）**——Step 1 裁定原文：①显著性弱——毛桃果
 *   实用品种语境 + 观赏型果小（Bean's often bear fruit vs 蕊瓣化低育张力并记）②时窗
 *   错位——8–9 月 vs 3–4 月花季③无独有性——核果读向 ligustrum/cerasifera 同类不建模
 *   先例。零果字段，Constraints 记档于此。
 *
 * ■ 第 18 皮语言第三变体（裁定 5——同系变体复用，不立第 19）：机制同系（NC State
 *   "gray with horizontal lenticels" + FRPS「大量小皮孔」——横纹皮孔带三例同型）+
 *   基色偏移（**暗红褐端**——谱系色域链第三点：yedoensis 中性灰 / cerasifera 红褐灰
 *   / persica 暗红褐〔FRPS「树皮暗红褐色」vs NC State gray 两源张力记档——主锚中间
 *   偏红褐端，归 3b〕）+ **老化路径分化记档**（「老时粗糙呈鳞片状」scaly vs 先例
 *   纵裂——中龄公园准入不进老干态〔同先例处理〕，鳞片状入语言谱系备注）；小枝绿色
 *   向阳转红有光泽（FRPS——3b 近景枝色差异点）。**基色/光泽/小枝色由 3b 材质消费
 *   ——profile 只留皮拓扑位**（横纹带机制参数域沿两先例：光滑基底浅浮雕 + 低谐波 +
 *   高游走短纹）。
 *
 * ■ 叶（foliage 主卡 + default 零星叶共用域）：披针三型（长圆/椭圆/倒卵披针）7–15 ×
 *   2–3.5 cm、长宽比 3–4.3:1（FRPS Verified——邻近库内 salix 狭披针端）+ 细粗锯齿
 *   齿端腺 + 叶柄腺点（**近景弱表达位归 3b——profile 只供尺寸/比例域**）；绿叶相
 *   （NC Green 词集——紫叶桃紫叶域外）；卡尺寸域进基础 profile 的 leafWidth/
 *   leafAspect（契约字段——叶卡身份槽间不动）。
 *
 * ■ 冠形与体量（裁定承接 + Spec §2/§3）：**树高生产锚 3–8 m（FRPS「高3-8米」+
 *   NC State 15–25 ft + Bean's 20 ft 三源合域），slot-0 目标 ≈5.5 m 预定**（域中值
 *   偏上——比 cerasifera 6.0 矮半档、比 yedoensis 9.26 矮两档）——树高本体由几何侧
 *   totalHeight 常数承载（3a）+ 风动树高锚（3b ×1/5.5）；profile 绝对量（簇半径/
 *   通道/空腔）按 5.5 m 档校准（yedoensis 9 m × ≈0.61 / cerasifera 6 m × ≈0.92
 *   双源一致）。**冠幅比生产锚 1.0–1.2 宽 ≥ 高平展圆头**（FRPS「树冠宽广而平展」+
 *   NC Habit Open/Rounded/Spreading + 整树帧双问宽 ≥ 高——族内平展最强档，sophora
 *   宽冠带内）；单干确认（双问——公园栽培型；开心形/杯状整形 vs 自然圆头之争以
 *   「宽广平展 + Open/Spreading」文字 + 照片开张圆头合域收口，整形选择 = 工程准入
 *   口径〔Spec Unknown ③〕→ 低挂 + 开张角域读向承载）。
 *
 * ■ 密度初值先验（任务书指定——阔叶族级基建无〔同 013.1/013.2 重轨〕，从 yedoensis
 *   校准终值带起步记档——先花后叶满壳最近先例）：shellSurvivalFloor 0.98（default 卡
 *   满壳地板）/ canopyDensity 0.90 / crownShellStart 0.46 / crownCoreStart 0.12 /
 *   coreDensityFloor 0.10 / clusterShellBias 0.44（yedoensis Step 3c/4 校准终值直承
 *   ——满壳读向比 yedoensis 更满由人口配比承载〔裸枝 0–5% vs 10–15%〕，地板同值
 *   起步）；实测偏差 3c 回调记档（涌现值回调正常回路）。
 *
 * ── 涌现校准预期记档（初值依据与 3a 回调回路预期——013.2 教训前置）──
 *   **初值模型 = cerasifera 校准终值的近严格 ∝ 模型**（emerged ≈ 配置原型系数 ×
 *   crownWidthRatio：中配 ≈1.9 / 宽角低挂 ≈1.7–1.8 / 窄角高挂 ≈1.25–1.45 / 偏冠
 *   rank0 主导 ≈2.0——013.2 回调轮实测口径：宽度涌现实测近严格 ∝ cwr，角度带贡献弱）
 *   ——不沿用 yedoensis 外泄模型（含 SCAFFOLD_ARCH 拱起项，伞形专属——013.2 推算
 *   失效记档）。各槽 cwr 初值 = 槽位设计目标（slot-0 ≈1.1 带中 / slot-1 窄端 ≈1.0 /
 *   slot-2 宽端 ≈1.2 / 其余带内）÷ 原型系数反推。**本资产姿态 = 平展圆头**（无
 *   yedoensis 拱起、比 cerasifera 圆头更扁展——levels.upturn 平展链 + 低挂 + 开张
 *   角域；几何姿态实现归 3a）——初值推算含姿态差不确定度，**3a 探针实测越
 *   [1.0, 1.2] 带即回调本参数面记档（正常回路——cerasifera 同款回调轮预期）**；
 *   crownWidthRatio = 外泄补偿刻度**非槽身份排序轴**（窄端/宽端身份由冠高比 + 角域
 *   + 挂高段 + 领导枝 + upturn 链复合承载——013.2 校准纪律直承，回调后参数面倒置
 *   为有意现象）。
 *
 * ■ **校准护栏一轮回调记档（3c 探针实测驱动，2026-10-02——正常回路，tree.md
 *   §Step 2「涌现值与 Spec 域不符时回调参数面并记档」）**：3c 探针 8 槽 × 双卡实测
 *   slot-2 w/h = 1.460/1.538、slot-3 = 1.250/1.287 越生产锚 [1.0, 1.2] 上带（其余
 *   6 槽带内不动）——实测原型系数 slot-2 ≈2.09/2.20 > 推算 ≈1.7、slot-3 ≈2.40/2.48
 *   > 推算 ≈2.0（平展姿态差不确定度，上文预记档命中）→ **收冠回调 crownWidthRatio：
 *   slot-2 0.70 → 0.55 / slot-3 0.52 → 0.47**（仅此两槽连续形态参数——结构计数类
 *   字段/rng 消费顺序零触碰，slot-0 与其余槽零改动）；回调后 8 槽 × 双卡 w/h 全带
 *   **1.002–1.181 ⊂ [1.0, 1.2]**（slot-2 1.130/1.179 / slot-3 1.137/1.176——带上
 *   段平展最强档读向保持；宽 ≥ 高身份全带成立），8 槽带实测表记档 assets/
 *   asset_tree_persica.asset「涌现值记档」（带锁回归断言 persicaStructure.test.ts）。
 *
 * 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/persicaShapeSlots.test.ts
 * 逐项断言，拦截笔误类缺陷〔012.1 childPlan 笔误实证〕）：
 *   L1 = 6（5 骨架 + 1 领导）→ 五级枝数 [6, 18, 54, 162, 324]（childPlan 3/3/3/2 叉）；
 *   簇位 = L4 162×1 + L5 324×2 = 810；卡候选 = 810 × K(=10) = 8100（双卡共用）；
 *   皮面 = 干基盖 14 + 干 14×14×2 + L1 6×8×9×2 + L2 18×7×8×2 + L3 54×6×5×2
 *          + L4 162×5×4×2 + L5 324×4×3×2 = **20782**（= yedoensis/cerasifera 同拓扑
 *   同数，族内低皮面档）；
 *   High 总面结构性上限 = 皮 20782 + 卡候选 8100×2 = **36982 ≤ 家族行 40000**（100%
 *   存活最坏情形仍带内——default 卡重瓣满壳档的预算结构性保证，不依赖实测）。
 *
 * 不建模记档（Spec 有事实、工程不表达——本 Step 只记参数面相关项）：果（种级
 *   (3)5–7(12) cm 毛桃 8–9 月食用全域 + 观赏型果小少量——三判据全否，零果字段，见
 *   花果账目 Constraints）；萼瓣化（Spec Unknown ①——重瓣主锚已足，不进）；外轮五
 *   瓣场 cos5θ / 内轮瓣化填充层 / 皱波缘 cos25θ / 中心深化 GLSL 渐变（重瓣朵级 SDF
 *   内部，归材质 3b——profile 只立瓣数统计域与色锚常量组）；细粗锯齿齿端腺/叶柄
 *   腺点/披针先端渐尖基楔（Verified——叶卡 SDF 内部，归材质 3b）；小枝绿阳面红有
 *   光泽（FRPS——近景枝色归材质 3b）；皮基色暗红褐端/光泽/老化鳞片状（归材质主体
 *   3b——中龄公园准入不进老干态，同先例处理）；冬芽 2–3 簇生两侧花芽结构（先花后叶
 *   机制基础——近景弱消费记档不进）；雄蕊 20–30 花药绯红（种级单瓣型蕊盘——重瓣型
 *   瓣化填充蕊不可见，双问承重不建）；口径排除——寿星桃 var. densa（矮）/绛桃·绯桃
 *   （深红端）/垂枝碧桃/塔型碧桃（窄冠）/紫叶桃/撒金碧桃（复色）/半重瓣他档（千瓣
 *   红桃等）/食用桃品种群（Verified 域外——不进 8 槽；垂枝形态域归 salix 先例域）。
 */
import type { BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';

/** 双卡卡位键（013.3 待裁决位 1 裁定——T024 卡位语义先例命名 + yedoensis 型直接复制
 *  第二例：default = 花期淡红重瓣满壳相〔先花后叶四路承重〕/ foliage = 花后绿叶满冠相；
 *  花木族卡位语义两型（yedoensis 先花后叶型 / cerasifera 花叶同放型）各第二例——
 *  推广性闭环） */
export type PersicaPresetId = 'default' | 'foliage';

/**
 * 重瓣花卡语言参数组（default 卡人口的结构/尺度锚——**重瓣花语言首例**；几何 1 卡 =
 * 1 朵单生重瓣花（稀 2 朵并生——cerasifera 同型），朵形/外轮五瓣场/内轮瓣化填充层/
 * 皱波缘/中心深化渐变的 SDF 绘制归 persicaMaterials（平移不变 SDF 方案 A 承载），
 * 几何按 cardWidth×(1/cardWidthLengthRatio) 建四边形。全部【碧桃特有】——家族契约无
 * 花卡字段（013.1 先例语法）；槽间/卡间不进入（花卡身份恒定）。数值依据 Spec §4
 * 花器官组（identity 承重①）+ §5.1 花色组。
 */
export interface PersicaFlowerCard {
  /** 卡内花朵数域下限。FRPS「花单生」+ Bean's "usually solitary, sometimes in pairs"
   *  + NC State "solitary or occasionally paired" 三源一致 Verified——**花单生主锚**
   *  （cerasifera 同型；vs yedoensis 伞形总状 3–4 朵）。域 [blossomsMin,
   *  blossomsMin+blossomsSpan]。【碧桃特有】 */
  blossomsMin: number;
  /** 卡内花朵数域跨度：1+1 = 域 1–2（「稀2朵」直读——cerasifera 同法；确定性散列
   *  分布向单生主锚收缩的实现归几何/材质侧）。【碧桃特有】 */
  blossomsSpan: number;
  /** 花径域下限（米）。FRPS「花直径2.5-3.5厘米」量测原句 Verified（NC State 1–1.5 in
   *  + Bean's 1–1½ in + 中文维基约 3 cm 四源合域——**与 yedoensis 3–3.5 cm 同档、
   *  大于 cerasifera 2–2.5 cm 一档**）。SDF 朵径比与卡宽的换算锚。【碧桃特有】 */
  blossomDiameterMin: number;
  /** 花径域跨度：0.025–0.035 m（Verified 域直录）。【碧桃特有】 */
  blossomDiameterSpan: number;
  /** 花梗长域下限（米）。FRPS「花梗极短或几无梗」**定性 Verified**（vs cerasifera
   *  花梗 1–2.2 cm 显著悬垂——**贴枝 vs 悬垂的布局差异输入**：花沿一年生枝列贴生，
   *  卡内朵位布点半径近零）→ 工程映射 2–6 mm（贴枝读向的近零布点半径——映射系数
   *  工程设定记档）。【碧桃特有（定性 Verified + 工程映射无现实基准）】 */
  pedicelLengthMin: number;
  /** 花梗长域跨度：0.002–0.006 m（见 pedicelLengthMin 工程映射）。【碧桃特有】 */
  pedicelLengthSpan: number;
  /** 重瓣花卡宽域下限（米）。工程映射推导（工程设定记档——映射系数无现实基准）：
   *  贴枝单朵占位展幅 ≈ 2×(花梗 ~0.2–0.6 + 花半径 1.25–1.75) ≈ 2.9–4.7 cm、稀 2 朵
   *  并生布点展幅至 ~7 cm × ≈2 卡映射（单卡 ≈ 真簇 2× 先例口径——cerasifera 同法
   *  推导；**重瓣多层 + 皱波缘 SDF 满幅绘制需卡内余量**）⇒ 卡宽 0.10–0.15（cerasifera
   *  0.10–0.16 同档带内——花径大一档与几无梗贴枝一档反向对冲）。【碧桃特有（真花径
   *  Verified + 映射系数工程设定无现实基准）】 */
  cardWidthMin: number;
  /** 重瓣花卡宽域跨度：0.10–0.15 m（见 cardWidthMin 推导）。【碧桃特有】 */
  cardWidthSpan: number;
  /** 花卡宽/长比**冻结 0.85**（重瓣满圆朵近径向对称〔双问 full/rounded like small
   *  roses 读向〕+ 稀 2 朵卡内并生的弱长向——两先例冻结同值同语法；卡长/宽 aspect =
   *  1/0.85 ≈ 1.1765 恒定。**材质-几何冻结接口**——尺寸抖动仅缩放不改比例）。
   *  【碧桃特有（冻结接口）】 */
  cardWidthLengthRatio: number;
  /** 重瓣瓣数统计域下限（枚）。**重瓣朵 10–30+ 枚**（照片双问三帧两轮读数合带
   *  15–25+/10–20+/20–30+——文献仅「重瓣」定性无量数〔FRPS f. duplex + Bean's
   *  fully double 梯度档 Verified，枚数域 Inferred 照片承重〕）。**不逐瓣建模——SDF
   *  统计表达锚**（外轮五瓣场 5 + 内轮密集层的密度参数，3b 消费；域上限开放端 "+"
   *  记档 = 内轮密集层无硬上限读向）。【碧桃特有（重瓣级定性 Verified + 枚数域
   *  Inferred 照片双问承重）】 */
  petalsMin: number;
  /** 重瓣瓣数统计域跨度：10+20 = 域 10–30（三帧合带工程化；"+" 开放端归 SDF 密度
   *  表达——几何/材质侧消费）。【碧桃特有（Inferred 工程化）】 */
  petalsSpan: number;
}

/**
 * 卡人口参数组（双卡分源的 preset 键控值——**schema 封闭**：无任何结构计数/每卡候选
 * 字段（候选数 K = 基础 profile clusterLeavesL5/L4，槽间卡间恒等——双卡 rng 消费恒等
 * 的结构性保证，见模块头设计 ②③）；本组只承载「消费后映射」的阈值与配比）。
 */
export interface PersicaCardPopulation {
  /** 冠面重瓣花卡配比（卡种角色阈值——确定性散列下冠面候选划归花卡的比例上限读向）。
   *  default = 0.95：**工程设定**（Spec 满壳承重带工程化——整树帧双问 "fully
   *  shell-like 无裸枝可见" + 裸枝 0–5% 带中值 0.025 + 零星叶 0–5%〔盛花末段幼梢弱
   *  读向〕带中值 0.025，余量归花卡——**比 yedoensis 0.85 + 裸枝 0.125 更满一档**；
   *  覆盖读数为相对读数，配比→像素覆盖换算归 Step 3c 校准）；foliage = 0（花后绿叶
   *  相**零花卡**——结构性零消费）。【碧桃特有（工程设定 + Spec 双问读数推导）】 */
  flowerFraction: number;
  /** 冠面叶卡配比。default = 0.025：**工程设定**（Spec 盛花末段少量绿幼梢弱读向
   *  〔上海帧 03-31〕——零星叶相 0–5% 带中值；先花后叶主锚下最小非零档）；foliage
   *  = 1（绿叶满冠——叶卡人口 = 共享密度场全量）。【碧桃特有（工程设定 + Spec
   *  读数推导）】 */
  leafFraction: number;
  /** 裸枝配比（无卡簇位——枝干网络裸露读向）。default = 0.025：**工程设定**（Spec
   *  裸枝 0–5%〔双问 "fully shell-like 无裸枝可见"——0–5% 为满壳读数的工程余量带〕
   *  带中值；vs yedoensis 裸枝 10–15% 带中值 0.125——**满壳更满一档的身份差**）；
   *  foliage = 0（裸枝比例由共享密度场存活率自然承载，不设显式配比）。
   *  【碧桃特有（工程设定 + Spec 读数推导）】 */
  bareFraction: number;
  /** 壳带存活地板（密度场键控抬升——q ≥ crownShellStart 壳带候选存活率的下限抬升，
   *  重瓣花壳近满布的实现位；数据分支不回卷 rng）。default = 0.98：**工程设定**
   *  （**满壳密度先验 = yedoensis 校准终值 0.98 同值起步**——任务书指定〔先花后叶
   *  满壳最近先例〕；更满读向由人口配比承载〔裸枝 0–5% vs 10–15%〕，地板同值——
   *  0.98 已近封顶，3c 实测回调）；foliage = 0（0 = 不抬升——家族密度场原值直行）。
   *  【碧桃特有（工程设定——密度先验带起步）】 */
  shellSurvivalFloor: number;
}

/** 双卡人口表（两态字段齐备性 = 测试断言面；冠面配比三分量和恒 1〔可断言〕） */
export interface PersicaPresetPopulations {
  default: PersicaCardPopulation;
  foliage: PersicaCardPopulation;
}

/** 重瓣花卡语言锚（数值依据见接口逐字段注释；槽间/卡间恒定——花卡身份） */
export const PERSICA_FLOWER_CARD: PersicaFlowerCard = {
  blossomsMin: 1,
  blossomsSpan: 1,
  blossomDiameterMin: 0.025,
  blossomDiameterSpan: 0.01,
  pedicelLengthMin: 0.002,
  pedicelLengthSpan: 0.004,
  cardWidthMin: 0.1,
  cardWidthSpan: 0.05,
  cardWidthLengthRatio: 0.85,
  petalsMin: 10,
  petalsSpan: 20,
};

/**
 * 双卡人口参数（种级卡相身份——**槽间恒等**：槽差异由共享密度场/形态向量承载，重瓣
 * 满壳身份跨槽稳定〔疏密槽 default 卡差异落冠缘参差/内衬透度，不破壳带地板〕）。
 * 冠面配比三分量：default = 0.95 + 0.025 + 0.025 = 1（花期淡红重瓣满壳相——Spec
 * 满壳双问承重 + 裸枝 0–5%/零星叶 0–5% 带中值工程化——**比 yedoensis 花壳更满一档**）；
 * foliage = 0 + 1 + 0 = 1（花后绿叶满冠——先花后叶 Verified，无花卡，覆盖由共享
 * 密度场承载）。
 */
export const PERSICA_CARD_POPULATIONS: PersicaPresetPopulations = {
  default: {
    flowerFraction: 0.95,
    leafFraction: 0.025,
    bareFraction: 0.025,
    shellSurvivalFloor: 0.98,
  },
  foliage: {
    flowerFraction: 0,
    leafFraction: 1,
    bareFraction: 0,
    shellSurvivalFloor: 0,
  },
};

/**
 * M25 淡红覆盖像素目标带（default 卡 Step 3c 像素量化校准锚——**工程设定**：满壳读向
 * 沿 yedoensis 白覆盖带 [0.75, 0.90] **同带起步**（满布档同量级——簇间缝隙 + 参差缘
 * ≤10–25% 视觉损失容差并入；裸枝 0–5% 比 yedoensis 更满由人口配比承载、带不收窄——
 * 配比→像素换算归 3c 校准后定）；**判据扩展（白→淡红）归 3c 取证工具**，本文件只立
 * 常量；实测偏差回调 PERSICA_CARD_POPULATIONS.default 配比/地板。
 */
export const PERSICA_M25_PINK_COVERAGE_BAND: readonly [number, number] = [0.75, 0.9];

// ── 重瓣花色谱锚（花色谱第三系·淡红系——3b 材质 GLSL 渐变与 3c 冠色行的单一数据源；
//    谱系色域链：yedoensis 白主调 → cerasifera 粉白 → persica 淡红/玫瑰粉）──────────

/**
 * 开瓣淡红基色（default 卡花壳主面）：淡红 #f0ccd8（R−G = 36——**花色谱第三系身份
 * 锚**：比 cerasifera 粉白 #f3dfe6〔R−G = 20〕深一档、比 yedoensis 白 #f0e8ec
 * 〔R−G = 8〕深两档；FRPS f. duplex「淡红色」主锚 + 双问 light-medium pink 中值带）。
 * 谱带定性 Verified；**绝对色值工程设定**（Spec Unknown ⑥——花色谱带绝对色值归
 * T024 presets 对账）。【碧桃特有（谱带定性 Verified + 绝对色值工程设定）】
 */
export const PERSICA_FLOWER_CARD_COLOR = 0xf0ccd8;
/**
 * 蕾深粉端（时间轴渐变端——蕾→开深化到淡红）：深粉 #e8a4c0（R−G = 68，亮度比基色
 * 低——蕾期深粉读向〔双问 rose pink 中-深粉带深端〕；3b GLSL 乘子层渐变端消费）。
 * 【碧桃特有（谱带定性 Verified + 绝对色值工程设定）】
 */
export const PERSICA_FLOWER_BUD_COLOR = 0xe8a4c0;
/**
 * 中心深化端（空间轴渐变——内轮瓣化填充层中心 magenta 偏端）：玫红 #dc8fb4（R−G =
 * 77 全组最深——重瓣朵「中心深化」双问直接读向；外轮淡红→内轮深化的径向渐变端，
 * 3b 消费）。【碧桃特有（双问中心深化 Verified 读向 + 绝对色值工程设定）】
 */
export const PERSICA_FLOWER_CENTER_COLOR = 0xdc8fb4;

/**
 * slot-0 标准组合初值（锚点形态）：公园单干中龄个体（**树高生产锚 3–8 m，目标
 * ≈5.5 m 域中值偏上——比 cerasifera 6.0 矮半档、比 yedoensis 9.26 矮两档**；绝对量
 * 按 5.5 m 档校准）、**平展圆头开张冠**（FRPS「树冠宽广而平展」+ NC Open/Rounded/
 * Spreading——开心形整形语境低位分枝〔挂高段低起放宽〕+ 开张角域 + 平展姿态链
 * 〔upturn 微负尾〕+ 中庸偏弱领导 + 散布方位 + **宽 ≥ 高平展最强档〔冠幅比 1.0–1.2〕**）、
 * **双卡分源**（default = 重瓣花卡满壳 + 零星叶 + 裸枝小档；foliage = 绿叶满冠——
 * 卡人口见 PERSICA_CARD_POPULATIONS，骨架/密度场共享）、暗红褐横纹皮孔树皮（第 18
 * 语言第三变体几何侧浅浮雕）。T009.3 教训沿用：视觉冠底由挂高段 + 横展角 + upturn +
 * 领导枝链涌现，不由 crownCenterRatio；平展剪影由骨架侧驱动链（开张角 + 低挂高段 +
 * 平展链）涌现。结构计数类（trunk/levels radial/segs、childPlan、簇位数、每簇卡候选
 * K、voidCount、scaffoldCount）全槽恒等；叶卡尺寸/长宽比域槽间不动（叶身份——
 * foliage 主卡 + default 零星叶共用）；重瓣花卡语言/卡人口表/花色谱锚槽外恒定（种级
 * 身份）。
 */
export const PERSICA_SLOT0_PROFILE: BroadleafShapeProfile = {
  // 冠形
  /** Spec §2/§3：冠幅/树高比 **≈1.0–1.2 宽 ≥ 高平展圆头**（FRPS「树冠宽广而平展」+
   *  NC State Habit Open/Rounded/Spreading + 整树帧双问宽 ≥ 高——Inferred 合域；族内
   *  平展最强档，sophora 宽冠带 0.59 / triadica 0.62 带内）。初值 **0.58**（cerasifera
   *  近严格 ∝ 模型推算：中配原型系数 ≈1.9 × 0.58 ≈ 涌现 1.1 带中——本资产平展姿态
   *  的角域/低挂加成已并入原型系数估计；**3a 探针实测越 [1.0, 1.2] 带即回调记档**，
   *  见模块头「涌现校准预期记档」）。【冠幅比类 = 家族共性候选】锚值 =【碧桃特有
   *  （Spec 域 Inferred + cerasifera 模型推算初值）】 */
  crownWidthRatio: 0.58,
  /** 工程设定（消费语义 T009.3：不动几何只进密度场参考系；平展冠最宽带中低读向的
   *  参考系（cerasifera 0.56 略降一档——扁展读向），实际由骨架侧驱动链承载）。
   *  【工程设定无现实基准】 */
  crownCenterRatio: 0.54,
  /** 工程设定（同上；平展扁圆冠纵域中带参考系——cerasifera 圆头 0.68 降一档：宽 ≥
   *  高扁展读向）。【工程设定无现实基准】 */
  crownHeightRatio: 0.62,
  /** Spec 无骨架排列口径（Unknown）——散布互生为族内主流读向沿用（花芽沿一年生枝
   *  密布着花与排列无关）。slot-0 = 0.44（散布端）。【家族共性候选】（散布机制沿用；
   *  幅度工程默认记档） */
  asymmetry: 0.44,
  /** Spec §3「树冠宽广而平展」（FRPS Verified 质性）——平展顶部略平的密度场高度向
   *  负偏置（cerasifera 圆头 −0.04 加深一档）；几何侧顶圆化由平展链末级微垂承载。
   *  【碧桃特有】（定性 Verified〔质性〕；幅度工程设定） */
  crownTopBias: -0.08,

  // 骨架
  /** 主枝数 Unknown（Spec 无骨架枝数量化）→ slot-0 = **5 骨架枝 + 1 领导枝**（L1=6
   *  拓扑——**卡面预算承载**：皮面 20782 族内低档，default 卡满壳存活上限 8100 卡 × 2
   *  + 皮 = 36982 ≤ 家族 High 40000 的结构性保证，见模块头算术摘要；两先例同拓扑
   *  同数）。【结构计数类：槽间恒等；取 5 = 工程默认（Unknown 域 + 开张圆头读向带内
   *  + 预算余量）】【工程设定无现实基准】 */
  scaffoldCount: 5,
  /** Spec §3 开张开展（NC State Habit Open/Spreading 词集 +「a rounded crown and
   *  upward-growing branches」——定性 Verified）；度数 Unknown——**开张中带偏大
   *  50–66°**（cerasifera 开展中带 48–64 上移一档——平展最强档的开张读向；先端
   *  上举成分由 levels.upturn 平展链低正段承载）。【碧桃特有（定性 Verified / 度数
   *  工程默认）】 */
  scaffoldAngleMin: 50,
  scaffoldAngleMax: 66,
  /** Spec §3 现实证据支持开张平展主形 + 整形方式 = 工程准入口径（Spec Unknown ③
   *  ——开心形/杯状整形语境〔公园栽培观花桃典型〕）→ 挂高段**低起 0.40 + span 0.24**
   *  （挂点 0.40–0.64 沿干弧长——开心形低位分枝 + 挂高段松散；低于 cerasifera 0.42
   *  一档、介于 yedoensis 干短端 0.36 与 0.46 之间；挂高段→实际首枝高/视觉冠底换算
   *  系数几何侧依赖，Step 3 探针校准记档〔先例同款：koe attachMin 0.55 → 涌现冠底
   *  0.193〕）。【碧桃特有（开张平展 Verified 读向 + 整形口径工程准入 + 带内初值 +
   *  换算系数探针校）】 */
  scaffoldAttachMin: 0.4,
  scaffoldAttachSpan: 0.24,
  /** 工程设定（DBH Unknown——Spec 无干径量化；5.5 m 小树 +「小枝细长」瘦干读向取
   *  cerasifera 同档 0.50〔比率字段无树高缩放〕，Step 3 探针校）。【工程设定无现实
   *  基准】 */
  scaffoldThickness: 0.5,
  /** rank 长度乘子（5 枝方位序递减，rank0 首枝主导）。工程设定（主次分级家族方法
   *  沿用；散布互生骨架的环内势差——偏冠槽加大首枝势差承载）。【工程设定无现实
   *  基准】 */
  scaffoldRankLength: [1.12, 1.03, 0.96, 0.9, 0.85],
  /** rank 起径乘子（与长度同向）。工程设定。【工程设定无现实基准】 */
  scaffoldRankRadius: [1.03, 0.97, 0.92, 0.89, 0.87],
  /** Spec §3 平展开张圆头（Open/Spreading 无强领导口径）——领导枝 **0.44**（中庸
   *  偏弱带：平展顶由骨架链共构、领导不翻转树顶〔T009.3 弱领导翻转警示的安全带内〕；
   *  triadica 0.44 / cerasifera 0.46 / yedoensis 终值 0.42–0.46 带中低沿；5.5 m 级
   *  领导链复利外伸小于 9 m 档——Step 3 探针回推，涌现树高越锚域即回调记档）。
   *  【碧桃特有（定性 Verified 质性 + 幅度工程设定 + 探针回推）】 */
  leaderLengthRatio: 0.44,

  // 逐级分级（主次分级；低级陡、末级缓——家族方法沿用）
  /** 工程设定（branch_radius_decay Unknown，无现实基准；6 L1 下起径落差由
   *  scaffoldThickness/rank 承载，逐级比沿用家族量级）。【工程设定无现实基准】 */
  radiusRatio: [0.48, 0.54, 0.6, 0.65],
  /** 工程设定（branch_length_decay Unknown；「小枝细长」的长度衰减读向由末级
   *  wander/upturn 平展链承载——方法恒同，长度比沿用家族量级）。【工程设定无现实
   *  基准】 */
  lengthRatioBase: 0.42,
  lengthRatioSpan: 0.15,
  /** L1 0.62 通体锥度（开张圆枝的骨架级通体收张）。工程设定（Spec 无锥度数值）。
   *  【工程设定无现实基准】 */
  endRatio: [0.62, 0.6, 0.6, 0.6, 0.6],

  // 冠内通透（密度先验 = yedoensis 校准终值带起步——任务书指定；先花后叶满壳最近
  // 先例；本资产叶幕无独立读数记档）
  /** 叶幕密度无本资产读数（Spec 无花后冠透明度记载）→ **yedoensis 校准终值 0.90
   *  起步**（任务书指定满壳密度先验；重瓣花壳覆盖由 default 卡壳带地板独立承载——
   *  叶幕密度不叠加花壳目标；疏密差异归槽 6/7 显式覆写 0.80/0.96）。【家族共性候选】
   *  （canopyDensity 类）基调 = 密度先验（yedoensis 终值带，工程设定记档） */
  canopyDensity: 0.9,
  /** 外密内疏为家族方向沿用；yedoensis 终值 0.46 厚壳带起步（default 卡重瓣花壳布
   *  壳带同源——壳带即花卡主布区）。【家族共性候选】值 = 密度先验（yedoensis 终值） */
  crownShellStart: 0.46,
  /** 芯层起点与地板值：yedoensis 终值带起步（满壳相冠内膛相对少花弱读 + 叶相中密
   *  芯层的共用折衷）。【家族共性候选】值 = 密度先验（yedoensis 终值） */
  crownCoreStart: 0.12,
  coreDensityFloor: 0.1,
  /** 规则①（枝干通道：主干大枝进冠不被封死——裸枝 0–5% 小档的「透」侧保险）；
   *  数值工程设定（家族量级按 5.5 m 树高档缩放——yedoensis 0.50 × ≈0.61）。
   *  【家族共性候选】（通道机制沿用）值 = 工程设定（树高档缩放） */
  channelRadius: 0.31,
  /** 规则①骨架枝通道；工程设定（家族量级沿用）。【工程设定无现实基准】 */
  channelBranchScale: 0.75,
  channelLengthRatio: 0.45,
  /** 规则③（局部空腔：满壳相的冠内空隙表达——数量少（2，yedoensis 终值同款——
   *  满壳连续读向不以大空腔破壳））。【结构计数类：槽间恒等】数量工程设定。
   *  【工程设定无现实基准】 */
  voidCount: 2,
  /** 空腔半径域小档（0.26–0.44：yedoensis 0.42–0.72 × ≈0.61 按 5.5 m 树高档缩放
   *  ——满壳连续读向不以大空腔破壳）。【家族共性候选】（半径域机制沿用）值 = 密度
   *  先验（树高档缩放） */
  voidRadiusMin: 0.26,
  voidRadiusMax: 0.44,
  /** 工程设定（空腔聚冠心、避冠壳——家族沿用）。【工程设定无现实基准】 */
  voidCenterBias: 0.6,

  // 叶簇与拓扑预算（叶簇挂末两级 L4/L5——家族语义沿用；碧桃「簇位」= 双卡共用
  // 布置球：default 卡 = 重瓣花卡满壳布点〔贴枝密布——簇位即花位〕+ 零星叶；
  // foliage 卡 = 叶卡满冠——同一簇位表/候选流，卡种与配比由
  // PERSICA_CARD_POPULATIONS 键控）
  /** Spec §4 着花位：花布满冠壳层一年生枝（整树帧双问满壳无隙）+ 叶簇沿末级枝散布。
   *  簇位数 L5=2 + L4=1（家族沿用——「末级枝外段 + 枝端」位点）。【结构计数类：槽间
   *  恒等】【家族共性候选】 */
  clustersL5: 2,
  clustersL4: 1,
  /** 工程设定（「外段」幅度的家族沿用——末级枝外段受光区；花卡/叶卡共用站位带）。
   *  【家族共性候选】值 = 工程设定 */
  clusterInnerStartL5: 0.44,
  clusterInnerStartL4: 0.4,
  /** 簇半径 0.11–0.17（重瓣花卡宽 0.10–0.15 与叶卡长 0.12–0.30 的双卡共用布置球
   *  ——5.5 m 档量级：yedoensis 0.18–0.27 × ≈0.61 ≈ 0.11–0.165（cerasifera 0.12–
   *  0.18 × ≈0.92 双源一致）；簇半径 ≈ 花卡宽量级〔簇位即花位——贴枝密布〕+ 叶卡
   *  布点外裕）；L4 簇 ×1.15 承接更粗末级枝——家族沿用。【簇半径比类 = 家族共性
   *  候选】绝对量级 =【碧桃特有】（5.5 m 档 + 双卡共用簇位的折衷量级） */
  clusterRadiusMinL5: 0.11,
  clusterRadiusSpanL5: 0.06,
  clusterRadiusScaleL4: 1.15,
  /** 工程设定（家族沿用——短枝梢簇随之缩小的 cap 语义：L5 枝长 ~0.3–0.5m 下 cap
   *  0.17–0.28，簇半径实际由 cap 主导）。【家族共性候选】值 = 工程设定 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除的间距保险：0.50（**满壳密端——yedoensis 终值同值同档**：贴枝密布
   *  满壳读向〔双问 fully shell-like〕的簇间缝隙最小档先验 + 叶幕密档同向；簇心距 ≥
   *  0.50×(ri+rj) ≈ 0.11–0.17m；挂点 rng/卡 rng 无条件消费后丢弃，确定性不破）。
   *  【间距机制 = 家族共性候选】值 =【碧桃特有】（满壳密端沿 yedoensis 终值） */
  clusterMinSeparation: 0.5,
  /** 工程设定（簇-枝梢生长关系幅度项，家族沿用——贴枝花位的前移量收敛归几何侧
   *  读向）。【家族共性候选】值 = 工程设定 */
  clusterForwardOffset: 0.2,
  /** 每簇卡候选数 **K = 10 = 双卡共用候选数**（结构计数类：槽间恒等**且卡间恒等**
   *  ——rng 消费恒等的结构性保证，见模块头设计 ②）：default 卡 = 10 重瓣花卡候选/
   *  簇位（810 簇位 × 10 → 满壳由地板 0.98 + 配比承载；绝对朵数 Spec Unknown 不作
   *  验收锚，密度语义由卡铺贴覆盖率承载）；foliage 卡 = 10 叶卡候选/簇位（两先例
   *  同 K 同档）。【每簇叶量类 = 家族共性候选】绝对值 =【碧桃特有】（双卡共用折衷 +
   *  实测待校） */
  clusterLeavesL5: 10,
  clusterLeavesL4: 10,
  /** 外壳偏置 0.44（yedoensis 终值同款——重瓣花卡沿簇壳偏置 = 满壳外表面布点读向
   *  〔着花位冠壳层外表面〕与叶卡外密内疏的共用值；r̂ ∈ [0.56, 1] 宽域分布）。
   *  【家族共性候选】（壳偏置机制）值 = 密度先验（yedoensis 终值） */
  clusterShellBias: 0.44,
  clusterShellGamma: 0.9,
  /** 真叶宽 2–3.5 cm（FRPS「宽2-3.5厘米」Verified）× ≈2 单叶工程映射（夏栎第一
   *  实例口径——叶卡 = 叶簇抽象非等比复刻）→ **卡宽 0.04–0.07**（族内小端——与
   *  cerasifera 0.04–0.08 同档、宽上界小半档；先例口径：国槐 0.07–0.12 / 夏栎
   *  0.08–0.13 / yedoensis 0.05–0.14）。foliage 主卡 + default 零星叶共用。
   *  【卡尺寸域类 = 家族共性候选】绝对量级 =【碧桃特有】（真叶域 Verified × 家族
   *  映射） */
  leafWidthMin: 0.04,
  leafWidthSpan: 0.03,
  /** 真叶长/宽独立域（长 7–15 / 宽 2–3.5 Verified）的**配对推断** L/W ≈ 3.0–4.3
   *  （Spec §2 直录披针长宽比 3–4.3:1——独立域配对相关假设记档：披针形长宽正相关
   *  〔长叶配宽叶〕，域即 Spec 谱带；邻近库内 salix 狭披针端——族内最长窄端）。
   *  【长宽比域类 = 家族共性候选】值 =【碧桃特有】（Spec 域直录 Verified） */
  leafAspectMin: 3.0,
  leafAspectSpan: 1.3,

  // 树皮近景微起伏（**第 18 皮语言第三变体**——Step 1 裁定 5：机制同系〔横纹皮孔带
  // = 两先例同型，NC State "horizontal lenticels" + FRPS「大量小皮孔」Verified〕+
  // 基色偏移〔暗红褐端——FRPS「树皮暗红褐色」vs NC State gray 两源张力记档，主锚
  // 中间偏红褐端〕与老化路径分化〔鳞片状 vs 先例纵裂——中龄公园准入不进老干态，
  // 同先例处理〕由 3b 材质消费——profile 只留皮拓扑位：横纹带机制参数域沿两先例
  // 〔光滑基底浅浮雕 + 低谐波 + 高游走短纹〕，基色与光泽不入几何）
  /** 光滑基底浅浮雕锚定 0.012（两先例同档同值——幼-中龄光滑皮相〔FRPS 老时才粗糙
   *  呈鳞片状——中龄准入不进〕的近于平基底；皮孔横纹带为材质层语言不入几何谐波）。
   *  主干基环半径 ≈0.14–0.18m（5.5 m 档 Step 3 域）→ 峰幅度 ≈1.7–2.2mm——近景微
   *  起伏可辨、中景剪影光滑。亚视觉地板联动同先例：细枝管平滑发射，仅主干有效
   *  起伏。【幅度 ∝ 半径量级挂钩 = 家族共性候选】绝对值 =【碧桃特有】（第三变体
   *  同系同档）槽间恒等（barkRelief 非形态差异维度——slot-0 定义、其余槽 spread
   *  继承） */
  barkRelief: {
    amplitudeRatio: 0.012,
    /** 低谐波 {3,6}（两先例同值——k3 光滑基底微起伏 + k6 皮孔横纹带的周向稀布；
     *  ≤ 主干 radial 14 的奈奎斯特域 7 留 1 档边际——家族同款边际纪律）。【谐波
     *  语言 = 碧桃特有（第 18 第三变体——机制值沿先例）】 */
    harmonics: [3, 6],
    /** 轴向游走基率 10 rad/m（两先例同值——横向皮孔短纹带的轴向快速断裂〔横纹
     *  语言 = 高游走〕同系读向）。【游走机制 = 家族共性候选】速率值 =【碧桃特有】
     *  （第三变体沿先例） */
    drift: 10,
  },

  /** 主干拓扑（径向 14：奈奎斯特域容纳谐波 6（14/2=7 ≥ 6+1 边际）+ 近景圆度；环段
   *  14 承载根部 flare 与挂点插值——两先例同拓扑（皮面 20782 预算承载，见模块头
   *  算术摘要）。工程设定（trunk_taper_ratio / basal_flare_ratio 均 Unknown——flare
   *  沿家族常量，Step 3 微调归几何））。【工程设定无现实基准】 */
  trunk: { radial: 14, segs: 14, wander: 0.05, upturn: 0.05 },

  /** 五级枝拓扑（L1 骨架枝 → L5 末梢）——家族五级方法沿用，级数槽间不动。姿态分级
   *  为碧桃**平展圆头语言**：upturn [0.07,0.04,0.01,-0.02,-0.04] 单调递减**低正 →
   *  微负尾链**（大枝开张斜上弱〔L1–L2 低正——开张读向〕→ 中级平伸〔L3 近零〕→
   *  枝梢平展微垂〔L4/L5 微负——「宽广而平展」的梢端摊平读向〕；**vs yedoensis 伞形
   *  拱起外倾负链〔更强负〕/ cerasifera 圆头先上举后微收〔更高正〕的反向取向之间
   *  ——平展 = 最扁的姿态链**）；wander 骨架级 0.07 顺直（「小枝细长」——细长顺直
   *  骨架，cerasifera 同档）+ 末级乱幅 0.35 家族量级（花芽沿一年生细枝密布的细枝网
   *  读向）；分级单调性保持。各级数值工程设定（方向 Spec Verified〔FRPS「树冠宽广
   *  而平展」+「小枝细长」+ Open/Spreading 照片双问〕）。【连续形态参数 = 碧桃特有
   *  （平展姿态链定档）】 */
  levels: [
    { radial: 8, segs: 9, wander: 0.07, upturn: 0.07 },
    { radial: 7, segs: 8, wander: 0.12, upturn: 0.04 },
    { radial: 6, segs: 5, wander: 0.19, upturn: 0.01 },
    { radial: 5, segs: 4, wander: 0.27, upturn: -0.02 },
    { radial: 4, segs: 3, wander: 0.35, upturn: -0.04 },
  ],
  /** 子枝挂点计划 L1→L2 / L2→L3 / L3→L4 / L4→L5（结构计数类：改值即改面数——槽间
   *  恒等；挂点分布沿用家族拓扑——L3→L4 三挂点 + L4→L5 两挂点承载 5 骨架下的簇位
   *  量 810，两先例同拓扑同数）。工程设定。【工程设定无现实基准】 */
  childPlan: [
    { ts: [0.45, 0.72, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.5, 0.78, 1.0], phaseStep: (Math.PI * 2) / 3 },
    { ts: [0.62, 1.0], phaseStep: Math.PI },
  ],
};

/**
 * slot-1 直立窄端组合（009.3 语法复制）：**平展谱带窄端个体**——Spec 冠幅比 1.0–1.2
 * 谱带窄端（1.0 下沿读向——仍宽 ≥ 高〔平展最强档族的窄端〕；直立卵圆端个体变奏）。
 * 组合：冠幅比 0.69（**cerasifera 近严格 ∝ 模型推算补偿刻度**——窄角 46–58° + 高挂
 * 0.48 双塌缩配置的原型系数 ≈1.45 × 0.69 ≈ 涌现 1.0 窄端设计位；cwr 非槽身份排序轴
 * ——窄端身份 = 冠高比 0.72 全槽最高 + 角上界收窄 + 挂高段上移 + 领导 0.52 的复合，
 * 013.2 校准纪律直承）+ 冠高比升（0.72 直立纵域——全槽最高）+ 冠心升（0.60）+
 * 横展角收窄上举（46–58°）+ 挂高段上移收窄（0.48–0.64 span 0.16）+ 领导枝偏强
 * （0.52——直立端）+ crownTopBias 转正（0.02 顶密）+ upturn 链 ×~1.3（直立相——
 * L5 仍微负保平展语言）+ wander 收紧。upturn 分级结构不动（同种语言——窄端个体
 * 而非柱冠）。
 */
const PERSICA_SLOT1_PROFILE: BroadleafShapeProfile = {
  ...PERSICA_SLOT0_PROFILE,
  crownWidthRatio: 0.69,
  crownCenterRatio: 0.6,
  crownHeightRatio: 0.72,
  crownTopBias: 0.02,
  scaffoldAngleMin: 46,
  scaffoldAngleMax: 58,
  scaffoldAttachMin: 0.48,
  scaffoldAttachSpan: 0.16,
  scaffoldRankLength: [1.08, 1.02, 0.96, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.9, 0.88],
  leaderLengthRatio: 0.52,
  levels: [
    { radial: 8, segs: 9, wander: 0.05, upturn: 0.09 },
    { radial: 7, segs: 8, wander: 0.09, upturn: 0.06 },
    { radial: 6, segs: 5, wander: 0.14, upturn: 0.03 },
    { radial: 5, segs: 4, wander: 0.2, upturn: 0.0 },
    { radial: 4, segs: 3, wander: 0.26, upturn: -0.03 },
  ],
};

/**
 * slot-2 平展宽端组合（009.3 语法复制）：**开张平展宽端**——Spec 冠幅比 1.0–1.2 上段
 * （带上段读向——「宽广而平展」+ 整树帧双问宽 ≥ 高的宽端个体；族内平展最强档的
 * 极端端）。组合：冠幅比 **0.55（校准护栏一轮收冠：初值 0.70 → 0.55，2026-10-02
 * ——初值按推算原型系数 ≈1.7 × 0.70 ≈ 涌现 1.2 宽端设计位，3c 探针实测 1.460/
 * 1.538 越上带〔实测系数 ≈2.09/2.20 > 推算——平展姿态差不确定度〕→ 反推收冠，
 * 回调后实测 1.130/1.179 落带上段；记档见模块头「校准护栏一轮回调记档」）**+ 冠高比
 * 降（0.56 最扁端）+ 冠心降（0.50——冠最宽带下压）+ 横展角最大（58–72° 开张端——
 * 全槽最开张）+ 挂高段下移放宽（0.32 起 span 0.26——开心形低位分枝的宽端）+ 首枝
 * rank 主导强（×1.26）+ crownTopBias 负（−0.12 顶部平展摊平）。
 */
const PERSICA_SLOT2_PROFILE: BroadleafShapeProfile = {
  ...PERSICA_SLOT0_PROFILE,
  crownWidthRatio: 0.55,
  crownCenterRatio: 0.5,
  crownHeightRatio: 0.56,
  crownTopBias: -0.12,
  scaffoldAngleMin: 58,
  scaffoldAngleMax: 72,
  scaffoldAttachMin: 0.32,
  scaffoldAttachSpan: 0.26,
  scaffoldRankLength: [1.26, 1.05, 0.95, 0.87, 0.82],
  scaffoldRankRadius: [1.06, 0.97, 0.91, 0.87, 0.84],
  leaderLengthRatio: 0.44,
};

/**
 * slot-3 偏冠组合（009.3 语法复制）：冠不对称——一侧枝展显著强于对侧（现实依据：
 * 散布互生骨架的方位强弱分化〔骨架排列 Unknown——散布口径使偏侧势差更自由〕+
 * Spec §6 株间变幅——方向采信；幅度工程设定）。组合：asymmetry 升（0.52）+
 * scaffoldRankLength 首枝 ×1.72 / 弱势 ×0.70（一侧枝展压倒性——首枝质量占比
 * ≈0.32，配 4 弱枝近均分 → 质心稳定指向首枝方位；榉 ×1.50 / 悬 ×1.62 / 栾 ×1.78 /
 * 国槐 ×1.72 同构量级带）+ scaffoldRankRadius 同向（×1.10）+ 冠幅比 **0.47（校准
 * 护栏一轮收冠：初值 0.52 → 0.47，2026-10-02——初值按推算系数 ≈2.0 × 0.52 ≈ 涌现
 * 容纳域带内，3c 探针实测 1.250/1.287 越上带〔实测系数 ≈2.40/2.48 > 推算——偏冠
 * rank0 ×1.72 主导的额外外伸〕→ 反推收冠，回调后实测 1.137/1.176 落带上段；记档见
 * 模块头「校准护栏一轮回调记档」）**+ 角域贴标准微扩（52–68°）+ 挂高段贴标准。其余
 * 维度贴标准（偏冠 = 方位维差异）。
 */
const PERSICA_SLOT3_PROFILE: BroadleafShapeProfile = {
  ...PERSICA_SLOT0_PROFILE,
  crownWidthRatio: 0.47,
  crownCenterRatio: 0.56,
  asymmetry: 0.52,
  scaffoldAngleMin: 52,
  scaffoldAngleMax: 68,
  scaffoldAttachMin: 0.42,
  scaffoldAttachSpan: 0.24,
  scaffoldRankLength: [1.72, 1.02, 0.9, 0.82, 0.7],
  scaffoldRankRadius: [1.1, 0.96, 0.9, 0.86, 0.8],
  leaderLengthRatio: 0.44,
};

/**
 * slot-4 低冠组合（009.3 语法复制）：低分枝点开张个体——开心形整形低位端读向（挂高
 * 段最低起 + 跨度最宽 + 摊平最强）。组合：挂高段下移放宽（attachMin **0.30** +
 * span **0.28**——8 槽最低位最宽段：开心形杯状整形的低位大枝 + 挂高段松散）+ 冠心降
 * （0.50）+ crownTopBias 负（−0.10 底密）+ 横展角大（52–68° 低枝开张）+ 姿态下压
 * （levels upturn ×~0.6——上举弱化端、冠缘摊平；L4/L5 微负保平展收口；分级单调性
 * 保持）+ wander 稍强（细枝网端）+ 簇半径微升（0.12–0.18 低开张大簇）+ 领导枝弱化
 * （0.40——低冠槽弱顶与低位分枝同向）+ 冠幅比 0.61（低位原型系数 ≈1.76 推算）。
 */
const PERSICA_SLOT4_PROFILE: BroadleafShapeProfile = {
  ...PERSICA_SLOT0_PROFILE,
  crownWidthRatio: 0.61,
  crownCenterRatio: 0.5,
  crownHeightRatio: 0.64,
  crownTopBias: -0.1,
  scaffoldAngleMin: 52,
  scaffoldAngleMax: 68,
  scaffoldAttachMin: 0.3,
  scaffoldAttachSpan: 0.28,
  scaffoldRankLength: [1.16, 1.03, 0.96, 0.91, 0.86],
  scaffoldRankRadius: [1.03, 0.96, 0.92, 0.89, 0.87],
  leaderLengthRatio: 0.4,
  clusterRadiusMinL5: 0.12,
  levels: [
    { radial: 8, segs: 9, wander: 0.08, upturn: 0.04 },
    { radial: 7, segs: 8, wander: 0.13, upturn: 0.02 },
    { radial: 6, segs: 5, wander: 0.2, upturn: 0.01 },
    { radial: 5, segs: 4, wander: 0.28, upturn: -0.03 },
    { radial: 4, segs: 3, wander: 0.36, upturn: -0.05 },
  ],
};

/**
 * slot-5 高冠组合（009.3 语法复制）：高分枝清干个体——公园清干修剪语境的自然变体
 * （挂高段上段端个体——与 slot-4 低位端构成开心形整形挂高轴两端）。组合：挂高段
 * 上移收窄（attachMin 0.58 + span 0.12——高挂点 + 挂高段集中）+ 冠心升（0.60）+
 * crownTopBias 转正（0.04 顶密）+ 领导枝偏强（0.50——高冠槽树高读向偏高与身份同向）
 * + 横展角收（48–62°——收窄但保开张下限〔平展语言保底〕，避免 cerasifera s5 窄角
 * 三重塌缩的极值）+ 姿态上举（levels upturn ×~1.35；L4 平伸 L5 微负——分级单调性
 * 保持）+ 冠高比降（0.60 高挂点纵域收窄）+ 冠幅比 0.72（高挂窄角塌缩补偿刻度——
 * cerasifera s5 同款最大补偿，涌现后仍 8 槽窄冠预期——高冠清干身份由挂高段 0.58–
 * 0.70/upturn ×1.35/领导枝 0.50 承载）+ asymmetry 降（0.38）。
 */
const PERSICA_SLOT5_PROFILE: BroadleafShapeProfile = {
  ...PERSICA_SLOT0_PROFILE,
  crownWidthRatio: 0.72,
  crownCenterRatio: 0.6,
  crownHeightRatio: 0.6,
  asymmetry: 0.38,
  crownTopBias: 0.04,
  scaffoldAngleMin: 48,
  scaffoldAngleMax: 62,
  scaffoldAttachMin: 0.58,
  scaffoldAttachSpan: 0.12,
  scaffoldRankLength: [1.1, 1.03, 0.97, 0.92, 0.88],
  scaffoldRankRadius: [1.02, 0.97, 0.93, 0.91, 0.89],
  leaderLengthRatio: 0.5,
  levels: [
    { radial: 8, segs: 9, wander: 0.05, upturn: 0.1 },
    { radial: 7, segs: 8, wander: 0.09, upturn: 0.07 },
    { radial: 6, segs: 5, wander: 0.14, upturn: 0.03 },
    { radial: 5, segs: 4, wander: 0.2, upturn: 0.0 },
    { radial: 4, segs: 3, wander: 0.26, upturn: -0.03 },
  ],
};

/**
 * slot-6 疏松组合（009.3 语法复制）：通透疏端——密度先验带（yedoensis 终值 0.90 起步
 * 带）的疏端个体。**default 卡读向记档**：重瓣满壳身份跨槽稳定（壳带地板键控——
 * 冠面淡红覆盖不随本槽显著收缩），疏密差异落冠缘参差加深 / 内衬透度 / foliage 叶幕
 * 疏相（花相疏端 = 冠缘缝隙读向个体——裸枝配比不变下簇间通透感增强）。组合：
 * canopyDensity 0.80 + crownShellStart ↑（0.52 壳带更薄）+ crownCoreStart ↓（0.10）+
 * coreDensityFloor ↓（0.05）+ 空腔半径域 ↑（0.28–0.50）+ clusterMinSeparation ↑
 * （0.56 疏簇更散）+ clusterShellBias ↓（0.38 散布更宽）+ 领导枝弱（0.42——多枝
 * 共构开张端）+ 冠幅比 0.57。
 */
const PERSICA_SLOT6_PROFILE: BroadleafShapeProfile = {
  ...PERSICA_SLOT0_PROFILE,
  crownWidthRatio: 0.57,
  canopyDensity: 0.8,
  crownShellStart: 0.52,
  crownCoreStart: 0.1,
  coreDensityFloor: 0.05,
  voidRadiusMin: 0.28,
  voidRadiusMax: 0.5,
  clusterMinSeparation: 0.56,
  clusterShellBias: 0.38,
  leaderLengthRatio: 0.42,
};

/**
 * slot-7 丰满组合（009.3 语法复制）：密团冠端——密度先验带密端（中龄生长季满冠
 * 个体；default 卡 = 重瓣花壳最密实读向——盛花繁茂相个体〔Bean's "some of the
 * loveliest of all trees"〕，冠缘参差最小；foliage = 浓密叶幕端）。组合：
 * canopyDensity 0.96（先例同款预算校准流程带：朴 0.93 / 樟 0.94 / 国槐 slot-7 0.96 /
 * yedoensis slot-7 0.96 / cerasifera slot-7 0.96 定档——结构性上限 36982（模块头）
 * 保证带内）+ crownShellStart ↓（0.42 满密壳带更厚）+ crownCoreStart ↑（0.14）+
 * coreDensityFloor ↑（0.12 团冠感）+ 空腔半径域 ↓（0.22–0.40）+ clusterMinSeparation
 * ↓（0.46 簇更密）+ clusterShellBias ↑（0.50 簇更实）+ 冠幅/冠高比 0.70 / 0.66
 * （团冠体量）+ 领导枝 0.44（团冠顶密带内）。
 */
const PERSICA_SLOT7_PROFILE: BroadleafShapeProfile = {
  ...PERSICA_SLOT0_PROFILE,
  crownWidthRatio: 0.7,
  crownHeightRatio: 0.66,
  canopyDensity: 0.96,
  crownShellStart: 0.42,
  crownCoreStart: 0.14,
  coreDensityFloor: 0.12,
  voidRadiusMin: 0.22,
  voidRadiusMax: 0.4,
  clusterMinSeparation: 0.46,
  clusterShellBias: 0.5,
  leaderLengthRatio: 0.44,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽语法复制——标准 / 直立窄端 / 平展宽端 /
 * 偏冠 / 低冠 / 高冠 / 疏松 / 丰满；方向名仅为标签，槽身份 = 多维取值整体组合）；碧桃
 * 沿 Spec §3 幅度轴展开：**冠幅比 1.0–1.2 谱带两端**（slot-1 窄端 1.0 下沿〔仍宽 ≥
 * 高——平展最强档族的窄端〕/ slot-2 平展宽端带上段〔校准护栏一轮收冠后涌现
 * 1.130/1.179——见模块头回调记档〕）/ **平展-直立变奏**（slot-0
 * 平展圆头锚点 / slot-1 直立卵圆端 / slot-2 最扁开张端）/ **偏冠端**（slot-3）/
 * **开心形整形挂高轴两端**（slot-4 低位杯状端 / slot-5 高位清干端）/ **疏密端**
 * （slot-6/7——密度先验带两端；default 卡重瓣满壳身份跨槽稳定〔壳带地板〕，疏密落
 * 冠缘/内衬/foliage 叶幕）。slot-1…7 以 slot-0 锚点为底的差量展开定义——**结构计数类
 * 字段（trunk/levels radial/segs、childPlan、簇位数、每簇卡候选 K、voidCount、
 * scaffoldCount）与叶卡尺寸/长宽比域（叶身份）由展开继承逐位恒等**（皮面数恒等
 * 20782 与 rng 消费次数恒等的结构性保证）；barkRelief 槽间恒等（spread 继承）；
 * **重瓣花卡语言（PERSICA_FLOWER_CARD）/双卡人口表（PERSICA_CARD_POPULATIONS）/
 * 花色谱锚三常量槽外恒定（种级身份，不随槽展开）**——双卡 rng 消费恒等设计见模块
 * 头。morphSeed 路由见 assets/asset_tree_persica.asset（Step 3a 交付）。
 */
export const PERSICA_SHAPE_PROFILES: BroadleafShapeProfile[] = [
  PERSICA_SLOT0_PROFILE,
  PERSICA_SLOT1_PROFILE,
  PERSICA_SLOT2_PROFILE,
  PERSICA_SLOT3_PROFILE,
  PERSICA_SLOT4_PROFILE,
  PERSICA_SLOT5_PROFILE,
  PERSICA_SLOT6_PROFILE,
  PERSICA_SLOT7_PROFILE,
];
