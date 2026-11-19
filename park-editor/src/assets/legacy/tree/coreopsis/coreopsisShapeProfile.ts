/**
 * runtime/procedural/tree/coreopsis/coreopsisShapeProfile —— 金鸡菊（种口径 =
 * 剑叶金鸡菊 *Coreopsis lanceolata* L.，「金鸡菊」中文泛称覆盖 lanceolata/
 * grandiflora/verticillata/tinctoria 混称域——种界判据链〔下位叶全缘 + 瘦果
 * 圆形 + 叶限下 1/4-1/3 vs grandiflora 羽裂 + 占茎 2/3-7/8 等〕防混入，C9
 * 不以中名定种〕shapeProfile 数值面（T015.8 Step 2，草本家族契约**第八例实例
 * 化 = 转正定稿后纯消费第六例——轻轨常轨第六例**（D46：herb Baseline 015.1h +
 * herbFamilyHarness 就位消费；Probe 归族门 015.10 前置）——契约 =
 * ../herb/herbShapeProfile（HerbShapeProfile 转正定稿 2026-10-23，D37.2；本例
 * 23 字段纯消费零结构改动、无 D31.2 补记项。若现字段缺口即停手报主代理走
 * D31.2，不静默改契约）。
 *
 * 职责：剑叶金鸡菊 *Coreopsis lanceolata* L.（菊科 Asteraceae（= Compositae
 * 异名同科）金鸡菊属——**项目新科第八位**〔鸢尾/阿福花/天门冬×2/石蒜/景天/
 * 禾本后〕）+ 地被/草本族第八成员 + **头状花序形态语言族内首例**（舌状花缘轮
 * + 盘心管状花二元结构——花型谱系第十七式候选「头状双域卡」：舌轮 cos8θ 八瓣
 * 场〔整数瓣场第四消费者〕+ 盘心点阵深色层 + 总苞环背衬单卡三域）+ **细葶多头
 * 高出株型**（fan 中端 30 卡 + 10 细葶单头高出层——高出比 ~2× S1 双问直证）+
 * 披针-匙形长柄叶 SDF 第八位（aspect 6-10 **族内叶形谱唯一空档填补**——宽卵
 * 1.2-2.0/长圆 1.3-3.5 与剑形 12.5-15 之间）+ **黄花色轴 herb 首例第八位**
 * （金黄舌片 + 深金-青铜盘心双色）+ 花建账跨族第十五例·草本第七例 + 果不建模
 * 第二十四例 + 落叶宿根第八点 + 丛生机制族内第七型（纺锤状根 + 基部分枝成丛
 * + 自播——C7 修正语义）+ 花境/地被耐粗放应用观感（mass/border/naturalized
 * + 耐旱热贫瘠砂石土）丛簇体量 / fan 构件 / 花葶结构与头状花卡器官参数的
 * **数值面**。全部数值依据 docs/research/coreopsis-reference.md（**Spec
 * Version 1.0**，2026-10-28 落盘——主代理 D38 终审 PASS 零修正；开工前
 * Spec Version 一致性校验通过〔任务书头 @1.0 = 当前 Spec 1.0〕）金鸡菊自己
 * 的现实事实重定；逐字段三标注 + Evidence Status 沿族先例（iris/hemerocallis/
 * ophiopogon/hosta/zephyranthes/hylotelephium/miscanthus）组织。**先例的数值
 * 是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（015.8 任务书 Step 1，2026-10-28——执行依据
 *    不再复议）──
 *   裁定 1 **头状花序形态语言 = 朵级真比例头状复合花卡（第十七式候选「头状
 *   双域卡」）**：**朵级真比例第十一例**（花径工程主档 4-6cm ⊇ 链下界 3.5cm）
 *   + 花卡 = 单卡三域：①舌轮域——cos8θ 八瓣场（整数瓣场第四消费者：iris
 *   Re(z³)→zeph cos6θ→hyl cos5θ 后 cos8θ 首例；舌状花 8 三重源 [2][4][5]+S2
 *   双问硬数值承重）+ 舌片楔形宽差（cuneate 最宽远端 [2]+FNA——pow 宽差**外
 *   宽于内 vs hem 内宽于外的反向端**）+ 顶端齿裂微表达（conspicuously
 *   notched [4][5]+S2）+ 平展一轮零姿态偏置（S1/S2 双问）②盘心域——深金-
 *   青铜色层 + 管状花点阵统计纹理（numerous 30-150+ 带位 [6]——hyl 花点
 *   sunflower 位阵方法近邻）③总苞环背衬域——8 片 2 层绿苞环带弱表达 [2]
 *   （蕾态绿苞球读向承载）。**蕾-开 posHash 阈值门适用**（hyl 先例同构——
 *   budFraction ~0.25：S1 多时相并存佐证；谢花褐变头不建模——deadheading
 *   消费态背书 [4]）。裁定 2 **丛生株型 = fan 中端 + 细葶多头高出层**：
 *   fanCount 5 × fanLeafCount 6 = 30 卡（FRPS「叶较少数」直证 [1]）+
 *   fanSpread 中宽放射 + fanArch 直立-外展微拱低档（S1 叶层低矮外展——
 *   iris 外弯 0.38 同档或更低候选带 3a 实测定档）+ heightDomain [0.40,
 *   0.70] 工程收敛域 + clumpWidthRatio 0.75-1.0 + 高出花茎层：scapeCount 10
 *   （细茎多头 [4][5] multiple from base）× scapeHeight 0.78-0.95（高出端
 *   ——FOC 叶限株高下 1/4-1/3(-1/2) 结构直句 [2] ⇒ 高出比 ~1.8-2.5×；hem
 *   0.85-1.00 同谱带偏下段）+ **branchCount 0 主档**（头状单生茎顶三源主读
 *   [1][4][5]——FRPS「上部有分枝」为每枝一头变幅语义：不建管、头数由
 *   scapeCount 10 承载）+ **caulineLeafCount 2**（对生 1 对茎生叶——FRPS
 *   茎上部叶少数无柄线形 [1] + 低着位 caulineLeafT 0.10-0.30 + 上部裸葶段
 *   ≥2/3 高出裸葶观感承重）+ 葶管 Ø 2-3mm 细茎档（radial 4 × segs 3-4——
 *   zeph 最简拓扑邻接）。裁定 3 披针-匙形长柄叶 SDF 第八位（aspect 6-10
 *   中间带——Spec 工程 aspect 带 3-15 中位 [Inferred #21]）+ 形 = 披针主档
 *   宽端下 1/3（FOC ovate-lanceolate [2]+S4 双问 widest near base；vs FRPS
 *   匙形宽端前读向张力记档：匙形观感主要来自长柄 + 窄基整体共构，叶片本体
 *   宽端下为主档）+ 顶端钝圆-渐尖两可域（FRPS 钝或圆形 vs FOC 渐尖——
 *   population 两可域 zeph 顶钝-短尖同法）+ **显式长柄二段卡内两域**（柄
 *   1-5(-8)cm vs 叶片 3.5-12cm 柄比近等——hosta petioleRatio 同式单源第二
 *   消费〔COREOPSIS_FAN_LEAF_PARAMS〕）+ 全缘 absence（全缘为常型 [2][4]
 *   [5]+S4；1-2 对侧裂变幅不建模记档）+ 茎生叶共用叶 SDF scale 小档（iris
 *   茎生叶先例——线形无柄缩小版）+ **第九绿**（Spec 无叶色直句 → 中绿主档
 *   候选 3b 定锚：九重互异链续点）。裁定 4 **金黄花色轴第八位 = 金黄舌片 +
 *   深金盘心双色**：色锚双端（flowerGold 金黄-明黄高饱和端工程 hex 3b 定
 *   ——Spec 无权威 RGB 源记档 + discBronze 深金-青铜层〔S2 双问深金青铜调
 *   + C5 变幅层并载〕）+ 净黄花轴口径（信号窗 = r−g≥25 ∧ g−b≥80 双正窗
 *   ——族内第七种信号窗型「黄端窗」：黄 = R>G>B 阶梯双差；day 天空 B 主导
 *   物理排除 + 绿叶 r−g 负值物理排除双向护栏；skyRef 空帧护栏 + default−
 *   foliage 双帧差分净差主读数沿族先例）+ **白短波吸收修不适用预判**（高饱
 *   和黄端——iris/hem 饱和色结构性免疫先例沿承；3b/4 活体确认 b−r 深负暖端
 *   读向）+ crownBlossom 金黄键 herb 首例（远读金黄花冠身份主承载）。裁定 5
 *   花建账跨族第十五例·草本第七例（三判据全过 + 朵级真比例第十一例——单朵
 *   卡心锚定沿链 + fat 补偿）+ 蕾-开二态 posHash 门（budFraction ~0.25）+
 *   单花寿命无昼夜律（Spec Unknown 边缘项——无 bloomOpenCount 开合门，iris
 *   全开式同判记档）。裁定 6 presets = **default 盛花 ∥ foliage 纯叶丛**
 *   （卡序反转跨族第十五例·herb 第八例）+ **scapeClosesAtAlt = true 标准
 *   型**（花茎 = 花器承体可关 foliage 管面恒 0——misc 标准型回标后连续第二
 *   例；coreopsis fan 基生叶丛即株型本体）+ LOD 预估 High ≈ 360-440 ⊂
 *   ≤2000 / Mid 带内或越下界判定（measured-only 候选预授权——细卡构型带）/
 *   Low 管降档判定 3a + **M3 机位档第六消费成员**（0.55-0.65 ×~7 ≈ 4-4.5m
 *   ——iris/hosta/hyl/zeph 谱；VIEW_TARGET_Y 双层中点候选 ~0.30〔预估是
 *   候选非约束——3c 实测〕）+ 近帧协议 1m 大花端（花径 4-6cm @1m ≈ 90-130px
 *   大花端细读——zeph 花径回摆同判 + <1m 不拍）+ 品种域（'Sunburst'/
 *   'Sunfire' 重瓣系 + grandiflora 杂交谱 + 'Moonbeam' verticillata 系）域
 *   外记档归族门变体线。裁定 7 果不建模第二十四例（瘦果 ~3mm 亚像素三判据
 *   否决 [1][2][5][6]）+ **舌状花不育/盘花可育记档**（FNA sect. 检索表 [6]
 *   ——自播种子语义归散布线 Constraints）+ 自播 aggressive 行为 Constraints
 *   记档（deadheading 控自播促二茬 + sprawl 肥土披散 [4]——消费态判读：观花
 *   后残头少见 + 自然化地被扩散语义）+ 落叶宿根第八点（NCS Herbaceous
 *   Perennial [4]——无 winter 键冬枯相 Constraints 记档）+ 纺锤状根地下不
 *   建模（C7——族内地下器官线第五型不新开）。裁定 8 风动谱位（3b 输入）：
 *   **细葶大花头摆动档**（Ø2-3mm 细葶 × 4-6cm 单头高出层——misc 穗头 ≤6mm
 *   档近邻的更柔端候选 ≤8-10mm 判定 3b）+ fan 叶摆幅中端（5-12cm 披针叶
 *   ≤20-30mm 候选）+ 整丛缓摆沿承（~5% 相对摆幅候选）+ 透射：舌片薄平展
 *   中透候选（0.20-0.26 档——zeph 0.26 近邻）∥ 盘心实心低透。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花 ∥ foliage 纯叶丛——「同槽同
 *    消费次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承七先例同构 /
 *    观花子域卡序反转惯例跨族第十五例纯消费——观花资产 default 即身份卡）──
 *   ① 丛簇骨架（fan 位 / fan 内叶位 / 葶位 / 花卡候选）生成**全程不读
 *      preset**——两卡源逐位同流（同 seed 同骨架）；
 *   ② **葶分配零 rng 确定性规则**：scapeCount 10 葶自 fanCount 5 fan 的
 *      rank 错位确定性轮转分配（10 > 5 的每 fan 双葶整除直配——葶 i → fan
 *      (i + 错位) mod 5，族基线葶分配规则的整除扩展，不消费 rng）；**花卡位
 *      零 rng**：葶顶 t 1.0 确定性直挂（misc 秆顶序同构）；**蕾-开门零
 *      rng**：budFraction 人口 = 确定性 hash（seed × 花卡位）路由——门在卡
 *      内容路由层不消费 rng 流（hyl 蕾-开先例同构）；**盘心点阵位零 rng**：
 *      posHash 确定性散布（hyl 花点 + misc 小穗点先例同构）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管 +
 *      茎生叶卡 + 花卡 → 蕾-开二态 posHash 路由〔budFraction 0.25 蕾态绿苞
 *      球 / 0.75 开态金黄舌轮〕+ 盘心点阵深色层 + 总苞环背衬）；foliage =
 *      **葶系统全链路由关闭**（**scapeClosesAtAlt = true 标准型**——花茎 =
 *      花器承体可关，管面恒 0；vs hyl 例外行 false 的茎生体骨架差分——
 *      coreopsis fan 基生叶丛即株型本体〔裁定 6〕；葶系统候选足额生成后不进
 *      buffer——rng 消费恒等不破；herbFamilyHarness dualCard 断言标准型消费
 *      〔misc 标准型回标后连续第二例〕，器官层 alt=0 断言资产测试侧自锁
 *      〔Step 3a〕）；
 *   ④ 对账不变量：**default.卡面 = foliage.卡面（fan 叶卡 30）+ 葶系统卡面
 *      （茎生叶 20 + 花卡 10）= 60**——结构性差分账目（双卡几何互异）；
 *      **管面 default 320 / foliage 0**（对账含管面差分项——标准型管随葶系
 *      统关）；**蕾-开门无人口门参数几何二态**（色层路由非几何二态——
 *      posHash 门不消费 rng 流）；**preset 维零 profile 字段**（herb 契约无
 *      preset 寻址路径）= 双卡 rng 恒等的结构性保证（schema 封闭纪律）。
 *
 * ── rng 派生算式（模块头算术摘要——**3a 测试侧自检断言锚**〔本 Step 不建
 *    测试〕：rngLedger 总量 + 分项展开，拦截笔误类缺陷〔012.1 childPlan 笔误
 *    实证〕；族 rng 全组合恒等纪律 Step 1 直接继承项）──
 *   总量 = 2 + fanCount 5 × 3 + fanCount 5 × fanLeafCount 6 × 5 + 葶
 *   scapeCount 10 × [1 + 2×segs 4 + branchCount 0 + caulineLeafCount 2 × 6
 *   + 花卡消费 2] = 2 + 15 + 150 + 10 × 23 = **预计 397 rng/株/槽（跨槽
 *   恒等；3a 实测回填）**（族 rngLedger 谱 393〔iris〕/818〔hem〕/581
 *   〔oph〕/449〔hosta〕/214〔zeph〕/334〔hyl〕/584〔misc〕后第八成员新增
 *   ——细葶多头账目：葶位 10 × 23 位主导 + 中端卡面 30 fan 叶 5-draw +
 *   20 茎生叶 6-draw）：
 *   · 2 全株 = ① heightDomain 涌现（h = min + rng×span）② 丛簇整体方位
 *     旋转；
 *   · fan 位 5 × 3 = 15（fanSpread 域 1 + fan 方位 1 + fan 发射散布 1——族
 *     基线 fan 位消费谱 × fanCount 5）；
 *   · fan 内叶位 5 × 6 × 5 = 150（每叶 5 draw = 宽域 1 + 长宽比域 1 + 扇内
 *     方位偏移 1 + 俯仰 1 + 微尺度 1——hyl 茎生叶 6 draw 谱的 fan 叶版去
 *     扭转位〔misc 同判：披针平叶扭转弱表达 + fan 姿态曲率由 fanArch fan 级
 *     承载〕；**柄配比共轭映射**：petioleRatio 域与微尺度位一次 draw 双映射
 *     ——零新增消费位〔3a 实现自由度：亦可 posHash 派生，消费次数恒等承诺
 *     不变〕）；
 *   · 每葶 10 × [23] = ① 葶高域 1（scapeHeight min + rng×span）② 葶管游走
 *     2×segs = 8（每环 x/y 两向微游走——细葶柔秆微幅；葶位 = rank 错位轮转
 *     确定性规则零 rng〔设计②〕）③ branch 位 0（branchCount 0——零值谱位
 *     零消费）④ 茎生叶 2 × 6 = 12（caulineLeafCount 2 × hyl 6 draw 谱〔宽/
 *     比/方位/俯仰/扭转/微尺度〕——对生叶全 draw 谱）⑤ 花卡消费 2（花径域
 *     1〔headDiameter min + rng×span〕+ 舌轮方位相位 1〔花头绕葶轴旋转相位
 *     域——8 瓣轮方位个体差；平展姿态零俯仰〔S1/S2 双问平展一轮〕不设俯仰
 *     消费位〕）；
 *   · **organ 零 rng 注记**：花卡位（葶顶直挂）/ 蕾-开人口门（budFraction）/
 *     盘心点阵位 / 总苞环纹理排布 = posHash 确定性派生（hyl budFraction 门 +
 *     misc 小穗点 + zeph 花位先例）——不消费 rng 流。
 *
 * ── 头状花卡记档带（朵级真比例器官参数面——COREOPSIS_HEAD_PARAMS 资产私有
 *    组，家族契约无花卡字段〔013.1 micromalus 先例语法 + 七先例器官组组织
 *    同构〕；边界：花卡三域拆层与 v 域由 3a/3b 定，参数面不越界）──
 *   着花公式（**头状花序在茎端单生** FRPS [1] + MNW single at the top [5]
 *   + NCS head on elongated peduncles [4] 三源主读）：**1 头/葶顶生单位**
 *   × 葶 10 = 10 花卡/丛簇（FRPS「上部有分枝」每枝一头变幅不建管——头数由
 *   scapeCount 承载〔裁定 2〕）；花卡 = **头状复合单卡三域 1:1 真比例**（
 *   花径 4-6cm——**第十七式候选「头状双域卡」**：舌轮 cos8θ 八瓣场 + 盘心
 *   点阵深色层 + 总苞环背衬；蕾-开 posHash 门 budFraction 0.25——蕾态绿苞
 *   球〔总苞环绿件显读〕/ 开态金黄舌轮；谢花褐变头不建模〔deadheading 消费
 *   态背书 [4]〕）。
 *
 * ── 柄叶二段记档带（COREOPSIS_FAN_LEAF_PARAMS 资产私有组——**hosta
 *    petioleRatio 同式单源第二消费**〔转正契约 leafAspect 有柄谱位：叶长
 *    语义收窄为叶片段长，柄段配比归卡内配比组〕；3a 几何消费卡发射 + 3b SDF
 *    柄/叶两段绘制，几何侧不新开构件位）──
 *   柄长 = 叶片长 × 0.45-0.90（**柄比近等主档**：FRPS 基生叶「有长柄」柄
 *   6-7cm / 叶片 3.5-7cm 配对 0.86-2.0 近等-柄长端 [1] + FOC petioles
 *   1-5(-8+)cm / blades 5-12cm 配对典型 0.3-1.0 [2] 的重叠收敛——柄长于叶
 *   的极端端不取〔匙形观感柄显著但不超叶片倍数〕）；茎生叶 = 基生叶卡 ×
 *   0.40 缩小档（FRPS 茎上部叶少数无柄线形 [1]——**无柄 ⇒ 柄段归零直配**；
 *   iris 0.55 / hosta 0.45 谱下段——线形小叶更强缩减）。
 *
 * ── 几何自洽节（参数面数值验证——探针核对归 3a）──
 *   葶高 0.78-0.95 × h 0.40-0.70 ⇒ 葶 0.31-0.67m——头状单生茎顶语义下葶 =
 *   整株竖线主体 ⊂ FRPS 株高 30-70cm [1]（葶顶即株顶；C2 口径差：FOC 葶带
 *   (8-)12-20(-35+)cm [2][6] 为裸葶段/矮株量法口径，高出层语义由叶位直句
 *   承重）；**高出比**：叶层上沿工程读向 ~0.35-0.43 × h（FOC 叶限 proximal
 *   1/4-1/3(-1/2) [2] 带中上段——直立-外展姿 fanArch 0.22-0.38 微拱低档的
 *   折减小端）vs 葶 0.78-0.95 × h ⇒ **高出比 ~1.8-2.5×** ⊂ S1 双问 ~2×
 *   直证带（极端配对至 ~3 属域内现实记档——探针核对归 3a 越带回调
 *   fanArch/叶域）；叶片宽 0.020-0.030 × h → h 0.40: 8-12 / h 0.55: 11-16.5
 *   / h 0.70: 14-21mm ⊂ 志书双源 8-18mm 主档 [1][2]（上端 21 微超属极端
 *   配对记档——C3 弃 NCS 离群句）；叶片长 = 宽 × aspect 6-10 → 典型
 *   （h 0.55）6.6-16.5cm ⊂ 3.5-12cm 双源主档 [1][2]（上端极端配对微越上界
 *   属域内现实记档——长/宽独立域配对推断带语义沿族口径）；柄长 = 叶片长 ×
 *   0.45-0.90 → 典型 3.0-14.9cm ⊂ 1-5(-8)cm [2][1]（上端极端配对微越 -8
 *   变幅上沿记档）；全叶长典型 ~10-31cm（柄叶二段共构——直立-外展姿垂分量
 *   ≈ 叶层上沿的涌现基）；花径 4-6cm ⊂ 三源带 3.8-7.6 重叠段（C1 工程主档
 *   直配 [1][4][5]）；舌片 = 花半径 20-30 − 盘心半径 5.2-7.8 → 12.8-24.8mm
 *   ⊂ 15-30+mm [2][6] 近带（下端微低配对记档）；丛径 0.88 × h → 0.35-0.62m
 *   ⊂ 丛径带 0.3-0.6m [4]（上端微超属极端配对记档）。
 *
 * ── 拓扑预算（模块头算术摘要——tests 参数面自检断言锚数据〔3a 测试文件，
 *    本 Step 不建测试〕：模块头摘要 vs 数据行一致性 + 拓扑展开）──
 *   fan 叶卡 = fanCount 5 × fanLeafCount 6 = **30**（真比例披针-匙形长柄
 *   叶卡——fan 即结构，无密度采样无存活映射；族内纯结构卡谱 16〔hosta〕<
 *   25〔zeph〕< **30〔coreopsis〕** < 35〔iris〕< 63〔hem〕< 80〔oph〕
 *   < 96〔misc〕中端下段〔hyl 48+160 结构+花点复合卡另计〕——FRPS「叶较
 *   少数」直证 [1] 的 Baseline Diff 叶数轴中端位）；
 *   葶系统 = scapeCount 10 葶 × [葶管 1 + 茎生叶卡 caulineLeafCount 2 +
 *   花卡 headsPerScape 1]（branchCount 0——头状单生茎顶的零侧枝管）=
 *   葶管 10 + 茎生叶卡 20 + 花卡 10；
 *   全丛簇账目 = **卡面 60（fan 叶 30 + 茎生叶 20 + 花卡 10）+ 管 10**；
 *   葶管面公式 = scapeCount 10 × radial 4 × segs 4 × 2 = **320**（Step 1
 *   候选 4×3/4×4 取 **4×4**：10 管 × 32 面/管 = 320 ⊂ 预估 240-320 上段
 *   ——葶长级 0.31-0.67m 高于 zeph 短葶〔radial 4 细葶圆度档 + segs 4 与
 *   iris 0.26-0.40m 葶同档邻接〕；细茎多头竖线群的轮廓承重位）；
 *   面数结构性上限 ≈ 卡面 60 × 2 + 管面 320 = 120 + 320 = **≈ 440 tri**
 *   （卡双面计；fan 30×2=60 + 茎生叶 20×2=40 + 花卡 10×2=20 + 葶管 320
 *   的账目——**Step 1 预估 360-440 带内上段逐位对齐**）。
 *
 * ── LOD 候选带消费记档（裁定 6——草本带已锁 015.1：High ≤2000 / Mid
 *    400-600 / Low 130-300 / Canopy ≤200）──
 *   结构性上限 ≈ 440 ⊂ High 带（**管面主导构型 320**——细葶多头〔10 管 ×
 *   32 面〕：hem 1470 / misc 504 管面主导族谱的低一档第三型 + 三域卡面
 *   120）；
 *   **Mid = 全量 440 ⊂ [400,600] 下段直配**（管不降 + 花卡全量〔观花资产
 *   花卡不掩码判例——hosta/hyl 沿承〕+ fan 掩码可选实测后定〔掩码至 24-28
 *   卡 → 424-432 带内〕；细卡构型 measured-only 候选预授权沿 Step 1）；
 *   **foliage 卡 30 × 2 = 60**（scapeClosesAtAlt true ⇒ 葶系统全链关管面
 *   恒 0）——远低 Mid 下界 measured-only 同型第八例记档（iris/hem/oph/
 *   hosta/zeph/hyl/misc foliage 后）；
 *   **Low = 叶壳 12-18 × 2（24-36）+ 金黄花面壳 10 × 2（20）+ 管降档
 *   10 × 3×3×2（180）→ 224-236 ⊂ [130,300]**（full 管 320 → 364-376 越上
 *   界——**Low 管降档判定记档归 3a**；金黄花面壳 = 远读金黄身份承载——观花
 *   资产判例）；Mid/Low 档 fan 并卡 + 叶壳化 + segs/radial 减档归 3a 派生，
 *   档间不变量按 lod-spec 同 rng 流 / 轮廓体量颜色连续；实测归 3a 回填
 *   herb-engineering-baseline.json coreopsis 行（totals/rngLedger 397/
 *   tubeTopology 4×4/bandPolicy 按卡分/whBand/spanRatio + familyEnvelope
 *   包络复核 + **scapeClosesAtAlt true 标准行**）。
 *
 * ── 密度 / 卡尺度初值先值记档（tree.md §Step 2 轻轨 D46——herb Baseline
 *    工程基线〔015.1h〕七成员行 + 体量中端带推算起步）──
 *   fan 叶卡 = **真比例 1:1**（族共识——草本基生大叶即体量主体；卡宽涌现
 *   8-21mm ≈ 真叶片宽 8-18mm 双源主档 [1][2] 直配〔**披针中窄卡档**——vs
 *   鸢尾 2-3cm / 萱草 1.8-2.8 / hosta 8-16cm / oph-zeph mm 级谱的中窄段〕）；
 *   卡数 30 = FRPS「叶较少数」直证的中端下段（Baseline Diff 叶数轴——vs
 *   hosta 16 少叶端 / misc 96 密丛端对极谱的中位偏疏）；体量 0.40-0.70 =
 *   **中端带第八点**（hyl 0.30-0.70 与 hosta 0.50-0.68 邻带之间——Spec
 *   主档 0.3-0.6 + 园艺 30-91cm 中段的工程收敛〔裁定 2〕）；花卡 = 朵级
 *   真比例三域复合卡 10 面（花径 4-6cm 整头 1:1——**朵级真比例第十一例**
 *   + 单朵卡心锚定沿链 + fat 补偿〔裁定 5〕）；卡内披针-匙形轮廓 / 宽端下
 *   1/3 / 基部楔形 / 顶端钝圆-渐尖两可域 / 全缘 / 长柄二段 / 舌轮 cos8θ 场
 *   / 楔形宽差 / 端部缺刻 / 盘心点阵 / 总苞环纹理归 3b SDF 内部。实测偏差
 *   3a 探针回调记档。
 *
 * ── 风动 / 透射 3b 输入候选带（HerbShapeProfile 无风动字段位——契约明示
 *    「3b 材质摆幅归一直读本域涌现值，契约不含独立风动锚字段」〔heightDomain
 *    即同源风动树高锚〕⇒ **不造字段，工程候选带记档归 3b**〔裁定 8〕）──
 *   细葶大花头摆动档：Ø 2-3mm 细葶 × 4-6cm 单头高出层的花头摇曳读向——
 *   **≤8-10mm 更柔端候选**（misc 穗头 ≤6mm 档近邻——细茎大花头观赏动感
 *   核心，判定 3b）；fan 叶摆幅中端：5-12cm 披针长柄叶 **≤20-30mm 候选**
 *   （族内 8-70mm 谱中段）；整丛缓摆沿承 **~5% 相对摆幅候选**；透射：舌片
 *   薄平展**中透候选 0.20-0.26**（zeph 0.26 近邻）∥ 盘心实心低透 ∥ 叶面
 *   无毛-疏被硬毛 [4][5] 低透档。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：盘心管状花种级精确计数（Spec #43 Unknown 不阻塞 → 统计点阵
 *   discDotCount 48 工程档〔sect. 带位 30-150+ [6] 下中段——近帧 1m 花径
 *   90-130px 可辨密度〕）；fan 绝对数（无直句 → **工程定档 5**——FRPS
 *   「叶较少数，在茎基部成对簇生」[1] 直证 + 30 卡预算位）；fan 内叶数
 *   （无直句 → **工程定档 6**——中端下段预算折衷）；葶绝对数（无整株直句
 *   → **工程定档 10**——S1 双问 ~25-30 头大丛端的工程主档下段 + MNW
 *   multiple from base [5] 细茎多头 + 管面预算位共构）；蕾比（无直句 →
 *   budFraction 0.25——S1 多时相并存读向）；fan 展开角绝对值（直立-外展
 *   S1 → 工程域 52-106°）；葶径绝对值（Spec 无径直句 → Ø 2-3mm 工程档
 *   ——S1/S2 细葶照片读向 + 花头 4-6cm 承重比）；叶色（无直句 → 第九绿
 *   工程候选 3b 定锚）；葶管 segs 3-4 带内取 4（葶长级匹配记档依据——
 *   模块头拓扑预算节）。不建模：果（裁定 7 三判据否决**第二十四例**——
 *   瘦果 ~3mm 亚像素 [1][2][5][6] + 观花资产花主语境 + 无观果权威句）；谢
 *   花褐变头（deadheading 消费态背书 [4]——残头少见读向记档 Constraints）；
 *   瘦果翅/顶端 2 鳞片（亚毫米 [1]）；盘心单朵管状花（点阵统计承载——裁定
 *   1）；总苞片/副萼苞单片建卡（总苞环带统计承载——8 片 2 层 [2] 的环纹理
 *   档；副萼 4-8mm 亚像素）；舌状花单片建卡（舌轮 cos8θ 场单卡承载——
 *   裁定 1）；葶上分枝管（FRPS「上部有分枝」每枝一头变幅 [1][5]——不建管、
 *   头数由 scapeCount 承载〔裁定 2〕）；茎生叶柄（无柄直句 [1]——柄段归
 *   零）；1-2 对侧裂叶变幅（全缘为常型 [2][4][5]+S4——absence 沿 oph/
 *   hosta 判例 + 变幅不建模记档）；叶面被毛（无毛至疏被硬毛 [4][5]——微观
 *   面记档归 3b）；纺锤状根（FRPS [1] 地下不可见——丛簇扩展机制以 fanCount
 *   + fanBaseRadius 消费承载，族内地下器官线不新开型）；自播扩张行为（NCS
 *   aggressive self-seeder [4]——散布语义归族门/T003 线 Constraints 记档）；
 *   花色 RGB 级色值（无权威源——色锚工程端定 3b/4 活体定档）；单花寿命昼夜
 *   律（Spec Unknown 边缘项——无 bloomOpenCount 开合门，iris 全开式同判）；
 *   品种域（'Sunburst'/'Sunfire' 重瓣系 + grandiflora 杂交谱 + 'Moonbeam'
 *   verticillata 系——域外记档归族门变体线〔iris f. alba 判例链第九例〕，
 *   「金鸡菊」混称域防混入〔C9——种界判据链为准〕）；香味维度（全源无声
 *   ——不消费）。
 *
 * 边界：金鸡菊资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享 rng
 *      恒等〕+ slot→profile 路由，见 assets/asset_herb_coreopsis.asset，
 *      Step 3a 交付）；**三域卡组 v 域（fan 叶卡/茎生叶卡/花卡/葶管——阈值
 *      由 3a 定）与花卡宽单源由 3a 几何导出、参数面不越界**；M3 机位档消费
 *      （0.55-0.65m 涌现 ×~7 ≈ 4-4.5m 近 M3 端——iris/hosta/hyl/zeph 谱第
 *      六消费成员；M8 不开判定 3c）+ VIEW_TARGET_Y 双层中点候选 ~0.30（预估
 *      是候选非约束——3c 实测）+ 近帧协议 1m 大花端（花径 4-6cm @1m ≈
 *      90-130px 大花端细读——zeph 花径回摆同判 + <1m 不拍）；金黄花冠远读
 *      crownBlossom 金黄键 herb 首例登账（键级计数对账归 3c 实数回填；本步
 *      read-set 纪律不读 registry）；taxonomy Asteraceae（= Compositae 异名
 *      同科）项目新科第八位；speciesRegistry 单行注册归 Step 3a 入口面（本
 *      步只落 profile）；比率字段以 heightDomain 涌现株高为基；角度字段以
 *      度存、弧度算；颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责工作色域
 *      转换。
 */
import type { HerbShapeProfile } from '../herb/herbShapeProfile';

/** 结构级双卡分源键（015.8 待裁决位 6 裁定 6——**卡序反转惯例跨族第十五例·
 *  herb 第八例纯消费**：default = **盛花金黄身份卡**（观花资产散布恒 default
 *  即盛花——株级统计态：fan 5 × 6 = 30 披针-匙形长柄叶卡低矮外展叶层 + 10
 *  细葶高出金黄头状花层〔蕾 0.25 绿苞球 / 开 0.75 金黄舌轮 posHash 人口〕
 *  ——盛花主窗 5-7 月 [1][2][4][5] 工程主窗 + S1/S3 盛花金黄满丛互证）∥
 *  foliage = 纯叶丛营养态（T024 'foliage' id 域消费者——**scapeClosesAtAlt
 *  = true 标准型**：花茎 = 花器承体可关，葶系统全链关闭管面恒 0〔vs hyl
 *  例外行 false 的茎生体骨架差分——coreopsis fan 基生叶丛即株型本体，花茎
 *  = 生殖高出层〕；**落叶宿根——foliage 卡非全年有效** + 冬枯相无键不建
 *  Constraints 记档）；命名沿 yedoensis/…/nerium/iris/hemerocallis/
 *  ophiopogon/hosta/zephyranthes/hylotelephium/miscanthus presetSplitsGeometry
 *  先例。无变体卡（品种域 'Sunburst'/'Sunfire' 重瓣系 + grandiflora 杂交谱
 *  + 'Moonbeam'——域外记档归族门变体线〔iris f. alba 判例链第九例〕）、无
 *  autumn/winter 键（落叶宿根 + 花身份资产键控无先例 ⇒ presetSplitsGeometry
 *  人口不触发）。 */
export type CoreopsisCardPresetId = 'default' | 'foliage';

/**
 * 柄叶二段卡内配比组（**资产私有——hosta petioleRatio 同式单源第二消费**
 * 〔转正契约 leafAspect 有柄谱位 T015.4 补记：叶长语义收窄为叶片段长，柄段
 * 配比归卡内结构〕；全部【本资产特有】——族内显式长柄二段第二例〔hosta 后
 * ——有柄谱位第二消费者〕，共性面待后续有柄成员再评）。数值依据 Spec §消费
 * 摘要 叶节 + §11 硬数值表。
 */
export interface CoreopsisFanLeafParams {
  /** 柄长/叶片长比率域下限（min + rng×span——**柄比近等主档**：FRPS「有长
   *  柄」柄 6-7cm / 叶片 3.5-7cm 配对 0.86-2.0 [1] + FOC petioles
   *  1-5(-8+)cm / blades 5-12cm 配对典型 0.3-1.0 [2] 的重叠收敛 → 工程档
   *  0.45-0.90 中段-近等带（柄长于叶的极端端不取——匙形观感柄显著但不超
   *  叶片倍数）；卡内柄段长 = 叶片长 × 本值涌现，几何自洽节验证全叶长 ⊂
   *  柄叶共构带；配比取值与叶微尺度 draw 共轭映射——零新增 rng 消费位〔模
   *  块头算术摘要 fan 内叶位注〕）。【本资产特有（柄长双源 Verified [1][2]
   *  × 配对推断 Inferred 工程带）】 */
  petioleRatioMin: number;
  /** 柄长/叶片长比率域跨度（0.45-0.90——柄叶配比散布带）。【本资产特有
   *  （同上）】 */
  petioleRatioSpan: number;
  /** 茎生叶尺度乘子（茎生叶卡 = 基生叶卡 × 本值——FRPS「茎上部叶少数，
   *  无柄，线形或线状披针形」[1] + FOC 叶限下 1/4-1/3 [2] 的低着位小形账
   *  目：**无柄 ⇒ 柄段归零直配**（petioleRatio 不消费）+ **0.40 缩小档**
   *  （iris caulineLeafScale 0.55 / hosta 0.45 谱下段——线形小叶更强缩减
   *  端；对生 1 对 × 葶 10 = 20 茎生叶卡）。【本资产特有（存在性与无柄
   *  Verified [1][2] / 绝对值工程设定无现实基准——缩小档工程取值）】 */
  caulineLeafScale: number;
}

/** 柄叶二段卡内配比（柄 = 叶片长 × 0.45-0.90 近等主档带内；茎生叶 = 基生
 *  叶卡 × 0.40 无柄缩小档；全叶长账目见模块头几何自洽节）。 */
export const COREOPSIS_FAN_LEAF_PARAMS: CoreopsisFanLeafParams = {
  petioleRatioMin: 0.45,
  petioleRatioSpan: 0.45,
  caulineLeafScale: 0.4,
};

/**
 * 头状花卡器官参数组（**资产私有——家族契约无花卡字段**〔013.1 micromalus
 * 先例语法：几何 1 卡 = 1 器官位，SDF 绘制归 3b；七先例器官组组织同构——
 * coreopsis = 花序器官组（朵级真比例头状复合花卡首例·头状双域版：misc 序级
 * 穗面卡 / hyl 花点统计卡的整头大卡差分谱系〕；全部【本资产特有】——草本葶
 * 顶着花语言的族内共性面待后续成员再评，不进转正契约）。数值依据 Spec §消费
 * 摘要 + §11 硬数值表；**计数类跨槽恒等**（着花公式结构位 / SDF 纹理档恒
 * 定）；花卡位/蕾-开门/点阵位 posHash 零 rng 派生（模块头设计②）。
 */
export interface CoreopsisHeadParams {
  /** 每葶头状花数（「头状花序在茎端单生」FRPS [1] + "single at the top of
   *  the stem" MNW [5] + "A head on elongated peduncles" NCS [4] 三源主读
   *  ——**茎顶单一顶生直证**；1 头/葶顶生单位 = 着花谱族内第八型〔头状单生
   *  茎顶——zeph 单花端的序级复合差分〕的挂点位；头位 = 葶顶 t 1.0 确定性
   *  直挂零 rng；FRPS「上部有分枝」每枝一头变幅不建管——头数由 scapeCount
   *  承载〔裁定 2〕）。【结构计数类：槽间恒等】【本资产特有（茎顶单生三源
   *  Verified [1][4][5]）】 */
  headsPerScape: number;
  /** 花径域下限（米，min + rng×span——花径（连舌状花）三源带 FRPS 4-5cm
   *  [1] / NCS 1.5-2.5″ 3.8-6.4cm [4] / MNW 2-3″ 5-7.6cm [5] 的重叠段
   *  工程主档 **4-6cm 典型 4-5**（C1 带内取）→ 0.040-0.060；**朵级真比例
   *  第十一例尺度锚**（花径 ⊇ 链下界 3.5cm + 单朵卡心锚定沿链 + fat 补偿
   *  〔裁定 5〕——整头 1:1 真比例）。【本资产特有（三源 Verified [1][4][5]
   *  × C1 工程主档 Inferred 映射）】 */
  headDiameterMin: number;
  /** 花径域跨度（米——0.040-0.060 工程主档带）。【同上】 */
  headDiameterSpan: number;
  /** 舌状花一轮瓣数（**舌轮域结构基——cos8θ 八瓣场的硬数值锚**：「Rays
   *  yellow, often 8」+ Quick ID "1 row of 8 ray flowers" NCS [4] +
   *  "about 8 yellow rays" MNW [5] + FOC 属级 "(5-)8(-12+)" [2] 三重 +
   *  S2 双问 8 两问同数——**整数瓣场第四消费者**〔iris Re(z³)→zeph
   *  cos6θ→hyl cos5θ 后 cos8θ 首例〕；单轮一轮 one row 三源直句；园艺
   *  变幅 7-20 含品种域 C4 不承重种级）。【结构计数类：槽间恒等】【本资产
   *  特有（三源 + S2 双问 Verified [2][4][5]）】 */
  rayCount: number;
  /** 舌片楔形宽差强度 0-1（**外宽于内的 pow 宽差档**——"ray laminae ±
   *  cuneate, broadest distal to middles" FNA sect. [6] + FRPS「舌片倒卵
   *  形或楔形」[1] + NCS obovate [4] → **vs hem 内宽于外的反向端差分**
   *  〔裁定 1〕；强度工程档 0.55 主锚——逐瓣变异归 3b aLeafRand 统计谱）。
   *  【本资产特有（cuneate 双源 Verified [1][6] / 强度工程档）】 */
  rayCuneateStrength: number;
  /** 舌片顶端齿裂强度 0-1（"conspicuously notched at apex" NCS [4] +
   *  "shallowly lobed or toothed at the tip" MNW [5] + S2 端部浅裂缺刻
   *  双问实读——**端部缺刻 = 近帧识别点**〔裁定 1 的 SDF 缘细节〕；强度
   *  工程档 0.60——conspicuously 显著读向的中上段）。【本资产特有（齿裂
   *  双源 + S2 Verified [4][5] / 强度工程档）】 */
  rayNotchStrength: number;
  /** 盘心直径/花径占比（**盘心域尺度基**——盘心 = 管状花盘 + 总苞顶面：花
   *  径 40-60mm 对盘径（总苞 4-25mm 属级带 [2] 的 lanceolata 段 6-12mm
   *  [1][2] + 管状花盘延展）≈ 10-16mm → 工程档 **0.26**；盘心点阵域 +
   *  深金-青铜色层〔discBronze〕的径向边界——盘心深于舌片的双色读向 S2
   *  双问承证 + C5 黄主档/深色层并载）。【本资产特有（总苞径带 Verified
   *  [1][2] × 占比工程换算）】 */
  discRatio: number;
  /** 盘心管状花点阵数（盘心点阵统计纹理密度——"numerous disc flowers"
   *  NCS [4] + FNA sect. 带位 30-150+ [6]（种级精确计数 Unknown #43 不
   *  阻塞）→ **统计点阵 48 点/头**（带位下中段——近帧 1m 花径 90-130px
   *  的可辨密度 + 远读统计纹理预算；点位 = posHash 确定性散布零 rng——
   *  hyl 花点 sunflower 位阵方法近邻〔裁定 1〕）。【结构计数类：槽间恒等
   *  （SDF 纹理档恒定）】【本资产特有（numerous 带位 Verified [4][6] ×
   *  统计点阵工程定档）】 */
  discDotCount: number;
  /** 总苞环纹理齿数（总苞环背衬域的环带纹理数——"phyllaries usually
   *  ca. 8, ca. 2-seriate" FOC 属级 [2] + lanceolata 总苞片 8-12mm 披针
   *  形 [1][2] → **统计环齿 8**（2 层 8 片的环带统计表达——非建卡结构位
   *  〔裁定 1 总苞环弱表达〕；蕾态绿苞球读向的绿件承载）。【结构计数类：
   *  槽间恒等（SDF 纹理档恒定）】【本资产特有（总苞 2 层 8 片 Verified
   *  [2] × 统计环齿工程定档）】 */
  phyllaryRingCount: number;
  /** 总苞环带宽/花径（环带径向宽比率——总苞片 6-12mm [1][2] 对花径 40-60mm
   *  的径向投影 → 工程档 **0.18**（环带弱表达背衬 + 蕾态绿苞球的尺度基）。
   *  【本资产特有（总苞长带 Verified [1][2] × 环宽工程换算）】 */
  phyllaryRingWidth: number;
  /** 蕾-开二态人口比 0-1（**蕾-开 posHash 阈值门**：default 盛花相的花卡位
   *  经确定性 hash（seed × 花卡位）< 本值路由蕾态绿苞球（budGreen 总苞环
   *  显读——绿苞球读向）、余为开态金黄舌轮（flowerGold 舌轮 + discBronze
   *  盘心），**不消费 rng 流**〔hyl budFraction 蕾-开门先例同构——色层/
   *  卡内容路由非几何二态〕；S1 多时相花头并存实读 → 工程档 **0.25**〔S1
   *  盛花帧开态主导 + 蕾序并存读向——裁定 1/5〕；谢花褐变头不建模〔模块头
   *  Unknown 节〕）。【本资产特有（多时相照片端 Verified S1 / 人口比工程
   *  档——Spec 无同刻直句 Unknown 工程定档）】 */
  budFraction: number;
}

/** 头状花卡器官参数（着花公式：**1 头/葶顶生单位** × 葶 10 = 10 花卡/丛簇
 *  ——模块头拓扑摘要的账目基；花卡位/蕾-开门/盘心点阵位 posHash 零 rng；
 *  舌轮方位相位 + 花径域 = 花卡 rng 消费 2 位〔模块头算术摘要〕）。 */
export const COREOPSIS_HEAD_PARAMS: CoreopsisHeadParams = {
  headsPerScape: 1,
  headDiameterMin: 0.04,
  headDiameterSpan: 0.02,
  rayCount: 8,
  rayCuneateStrength: 0.55,
  rayNotchStrength: 0.6,
  discRatio: 0.26,
  discDotCount: 48,
  phyllaryRingCount: 8,
  phyllaryRingWidth: 0.18,
  budFraction: 0.25,
};

/**
 * 金鸡菊 preset 色锚冻结表（**三处同源色锚对账导出——单源**：3b 材质配方
 * （第九绿中绿叶 + 细葶绿 + 蕾绿苞 + 金黄舌轮〔舌片主锚〕+ 盘心深金-青铜
 * 层）/ 3c CROWN_PRESETS 双行（crownBlossom 金黄键 + crownFoliage）/ 注册面
 * meta swatch 全部从本导出 import 消费，注册面零手写十六进制**
 * 〔MICROMALUS_PRESET_COLOR_ANCHORS DAG 先例 + iris 十键 / hem 十一键 /
 * oph 六键 / hosta 六键 / zeph 八键 / hyl 七键 / misc 七键表结构——**本
 * Step 键集提案（7 键——叶/葶/蕾/舌片/盘心五器官色 + 冠双行；花色双端键
 * 〔舌片金黄主锚 + 盘心深金青铜层——头状双域卡的两域色〕+ 蕾绿苞键〔posHash
 * 蕾态人口〕；色值 = 工程候选注释档，**3b/4 活体定档**（实测涌现需回调时报
 * 回主代理对账后改）**〕。数值依据 Spec §消费摘要 + §5 花色（金黄主档四源
 * Verified / 盘心黄主档 + 深色层 Inferred C5 / 叶色志书面缺位 → 第九绿工程
 * 候选〔裁定 3〕）。
 */
export interface CoreopsisPresetColorAnchors {
  /** 叶中绿锚 #5c9e44（default/foliage 共用低矮叶层底色——本种叶色志书无
   *  直句〔缺位〕→「黄花衬绿叶」中绿主档工程候选〔裁定 3——第九绿〕→
   *  (92,158,68)——R−B = +24 微暖尾 + G−R = 66 中高饱和 + luma ≈128 中中
   *  亮——**中绿均衡端（无极端轴）**。**族内叶绿九重互异逐位（同绿对教训
   *  锁——本锚 = 第九绿·中绿主档端）**：①vs iris 0x7a9a48（R−B=50 黄绿
   *  端——黄尾减半 + G−R 32→66 反转更高）②vs hem 0x58a24c（G−R=74 亮绿
   *  高饱——本锚 66 低一档 + R−B 12→24 暖尾翻倍）③vs oph 0x2c5132
   *  （luma≈71 深绿暗端——本锚亮近一倍）④vs hosta 0x9dbe50（R−B=77 莱姆
   *  最黄尾 + luma 168——本锚 24/128 双轴低两档）⑤vs zeph 0x45ab58
   *  （G−R=102 鲜绿通道主导——本锚近半饱和）⑥vs hyl 0x7fa38d（R−B=−14
   *  蓝绿冷端——本锚暖侧符号翻转）⑦vs misc 0x8aa878（G−R=30 低饱和灰绿
   *  端——本锚 66 加倍余 + luma 154→128 暗一档）⑧族外同绿对列 micromalus
   *  0x6aa14d（R−B=29/G−R=55/luma≈135——本锚 24/66/128 三轴微差互异）
   *  / lagerstroemia 0x55924d（R−B=8）/ nandina 0x2c5a4c / euonymus
   *  0x356844（暗端）逐位核验——本锚 = 族内「中高饱和中亮中绿」均衡端；
   *  卡内披针-匙形轮廓/宽端下/端齿/全缘载波归 3b */
  leaf: number;
  /** 细葶绿锚 #4f8a3c（**葶管材质色单源键**——"Smooth round green stems"
   *  NCS [4] + FRPS 直立绿茎 [1] → 工程候选 (79,138,60)——R−B = +19 +
   *  G−R = 59——**vs leaf（R−B=24/G−R=66）：微深同调差分**〔平滑圆绿细
   *  葶 vs 叶面的器官对比——3b 光泽差分位〕；管面 default 卡独有
   *  〔scapeClosesAtAlt 标准型——foliage 管面恒 0〕；3b 定档工程候选） */
  stem: number;
  /** 蕾态绿苞锚 #6ebe52（**蕾-开门蕾态端色键**——蕾期绿苞球读向〔裁定 1
   *  总苞环背衬域的蕾态显读〕：总苞绿苞 + 未展舌轮的绿基调 → leaf 提亮一
   *  档派生 (110,190,82)——R−B=+28 + G−R=80 + luma≈154 亮一档同绿相
   *  〔hosta bract 同构派生〕；花卡位 posHash < budFraction 0.25 人口的
   *  蕾态卡内容路由端〔模块头设计②〕；3b 定档工程候选） */
  budGreen: number;
  /** 舌片金黄锚 #f5c211（**花色主锚 = 金黄花色轴 herb 族首例第八位的主档
   *  端**——「舌状花黄色」FRPS [1] + "Ray limbs yellow" FOC [2] + NCS
   *  色列 Gold/Yellow Orange [4] + S1/S2 golden-yellow 双实读四源 → 工程
   *  候选 (245,194,17)——**R−G = +51 / G−B = +177 高饱和金黄端**（金黄-
   *  明黄谱——非柠檬黄非橙红的金黄中相）；**净黄花轴双正信号窗主读端**
   *  （r−g=51 ≥ 25 ∧ g−b=177 ≥ 80 双正窗裕量直配——族内第七种窗型「黄端
   *  窗」：黄 = R>G>B 阶梯双差，day 天空 B 主导 + 绿叶 r−g 负值双向物理
   *  排除护栏〔裁定 4〕；skyRef 空帧 + default−foliage 双帧差分沿族先例）；
   *  **白短波吸收修不适用预判**（高饱和黄端——iris/hem 饱和色结构性免疫
   *  先例沿承，b−r = −228 深负暖端——3b/4 活体确认）；default 花卡舌轮
   *  主体色〔0.75 开态人口——posHash 蕾-开路由的开态端；3b aLeafRand
   *  统计谱消费〕；Low 金黄花面壳色 3b 派生基） */
  flowerGold: number;
  /** 盘心深金-青铜锚 #a8751c（**头状双域卡的盘心域色键**——盘心黄主档
   *  （"apices yellow" FOC [2] + "disc flowers yellow" NCS [4]）+ 深橙-
   *  褐变幅层（iNat 照片快筛 2 读 Inferred C5）并载的**深金-青铜双色读向**
   *  ——S2 双问「盘心深于舌片〔深金-青铜调〕」照片侧承证 → 工程候选
   *  (168,117,28)——R−G = +51 / G−B = +89 + luma≈122 深一档余（vs
   *  flowerGold luma≈189——**同窗深端**：r−g=51 ≥ 25 ∧ g−b=89 ≥ 80 双
   *  正窗内保持〔盘心 = 花信号的一部分〕；黄-深橙褐读向带 C5 的深端消费）；
   *  盘心点阵深色层 + 蕾态转开过渡色归 3b；3b/4 活体定档工程候选） */
  discBronze: number;
  /** 盛花远距混相冠色 #b8b425（crownBlossom——**金黄花层 + 中绿叶丛混相**：
   *  flowerGold ×0.60 + leaf ×0.40 派生（盛花主窗 5-7 月株级统计态——10
   *  头 × Ø4-6cm on 0.40-0.70m 丛的高出花层顶置受光〔花层高出 ~2×——
   *  远读金黄盖度主导端 0.60 权重：S1/S3「盛花金黄满丛/金黄花层高出」读向
   *  的感知主导端，非严格面积比〕）→ (184,180,37)——R−G = +4 + G−B =
   *  +143 + luma≈165 金黄-橄榄混相远读（**R≥G 保持金黄身份**——vs misc
   *  银白抬升灰绿的同键位差分）；**金黄花冠色键 herb 首例登账**（黄花谱位
   *  herb 首例——观花资产远读金黄身份主承载〔裁定 4 crownBlossom = 金黄键
   *  主锚〕）；3c CROWN_PRESETS default 行消费面，材质 GLSL 零消费） */
  crownBlossom: number;
  /** 纯叶远距冠色 #74bb4e（crownFoliage——foliage 卡低矮叶丛远距读向端
   *  (116,187,78)——叶中绿锚的远距提亮派生〔R−B = +38 微暖尾保持 + G−R =
   *  71 + luma ≈153 中高亮〕；3c CROWN_PRESETS foliage 行消费面——双卡
   *  default 盛花 ∥ foliage 纯叶丛的冠色双行需求〔nerium/iris/hem/oph/
   *  hosta/zeph/hyl/misc 同构〕；**族内同绿对教训锁：≠ iris crownFoliage
   *  0x8baf54（R−B=+55 黄绿端）/ ≠ hemerocallis 0x65ba57（R−B=14 亮绿
   *  端——本锚 38 差 24）/ ≠ ophiopogon 0x428046（luma≈106 深绿端——本锚
   *  亮 47）/ ≠ hosta 0xadd158（R−B=+85 莱姆最黄亮端）/ ≠ zeph 0x63c47c
   *  （R−B=−25 鲜绿冷侧——符号翻转）/ ≠ hyl 0x8eb79e（R−B=−16 蓝绿冷端
   *  ——符号翻转）/ ≠ misc 0x9fbe8c（R−B=19/G−R=31/luma≈175 低饱和灰绿
   *  端——本锚 38/71/153 三轴差分）/ ≠ rosa #40704a / ≠ cercis #517548
   *  / ≠ gardenia #5c7f4b / ≠ syringa crownLeaf #3c765f / ≠ osmanthus
   *  crownLeaf #496b4b / ≠ nerium #377b4d / ≠ camellia #3a5f4c / ≠
   *  rhododendron #417050 逐位**〔既有冠色绿全列核验——族内中高饱和中亮
   *  中绿端〕）；**落叶宿根——foliage 行非全年有效**〔冬枯相 Constraints
   *  记档，vs 鸢尾/麦冬常绿〕） */
  crownFoliage: number;
}

/** 金鸡菊 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a
 *  swatch / 3c 冠色行全部经本表；键集 = 叶/葶/蕾/舌片/盘心五器官色 + 冠双行
 *  共 **7 键**〔misc 七键组织的**观花金黄系资产增层位**——花色双端键〔头状
 *  双域卡的两域：舌轮金黄 + 盘心深金青铜〕+ 蕾绿苞键〔posHash 蕾态人口〕；
 *  **本 Step 提案键集与工程候选色值，3b/3c 派遣简报冻结；实测涌现需回调时
 *  报回主代理对账后改**〕） */
export const COREOPSIS_PRESET_COLOR_ANCHORS: CoreopsisPresetColorAnchors = {
  leaf: 0x5c9e44,
  stem: 0x4f8a3c,
  budGreen: 0x6ebe52,
  flowerGold: 0xf5c211,
  discBronze: 0xa8751c,
  crownBlossom: 0xb8b425,
  crownFoliage: 0x74bb4e,
};

/**
 * slot-0 标准组合初值（锚点形态）：**花境中龄盛花中丛**——整株高锚 =
 * **工程收敛域 0.40-0.70m 中值段 ~0.55**（Spec 主档 0.3-0.6 + 园艺 30-91cm
 * 中段的工程收敛〔裁定 2——C2 口径差调和带；>0.70m 园艺上端域外记档〕）
 * + **双层株型**（fan 5 × 叶 6 = 30 真比例披针-匙形长柄叶卡低矮外展叶层
 * 〔叶限株高下 1/4-1/3〕+ 葶 10 × 头 1 = 10 朵级真比例头状花卡细葶多头
 * 高出层〔高出比 ~2× S1 双问直证〕——纺锤状根 + 基部分枝成丛 + 自播丛生
 * 单元）、中宽放射 68-96° × 直立-外展微拱 0.30、等径丛 0.88。结构计数类
 * （fanCount / fanLeafCount / scape 全组计数）与叶身份类（叶片长宽比域
 * 6-10）全槽恒等；槽差异全部落连续形态参数。
 */
export const COREOPSIS_SLOT0_PROFILE: HerbShapeProfile = {
  // ── 丛簇体量与包络 ──
  /** 逐槽体量域 [min, span]：slot-0 锚 = **工程收敛域 0.40-0.70m 中值段
   *  0.48-0.62**（Spec 主档 0.3-0.6 [1][4][5] + 园艺 30-91cm [4][5] 的重叠
   *  收敛〔裁定 2——FOC 10-30(-60+)cm 为矮株/不含葶口径 C2 并列不采信〕；
   *  全槽 ⊆ [0.40, 0.70]：下界 0.40 带界贴边〔slot-1〕/ 上端 0.70 = 工程
   *  收敛带上界贴边〔slot-2/7〕；域语义 = 丛簇整株包络高含葶顶花头〔头状
   *  单生茎顶下葶顶即株顶〕）。**同源风动树高锚**：3b 材质摆幅归一直读本
   *  域涌现值（草本三档——细葶大花头摆动档 + fan 叶中端 + 整丛缓摆〔裁定
   *  8〕3b 定档）。【体量域机制 = 家族共性；域锚 = 本资产特有（株高三源
   *  Verified [1][4][5] × C2 工程收敛映射——中端带第八点）】 */
  heightDomain: [0.48, 0.14],
  /** 丛簇宽 / 整株高。**等径主锚**（丛径展幅 1-2 ft = 0.3-0.6m [4] × 株高
   *  0.40-0.70 的等径读向——裁定 2 工程带 0.75-1.0）→ slot-0 = **0.88**
   *  （0.35-0.62m 涌现丛径 ⊂ 丛径带 0.3-0.6m 中段；上端微超属极端配对
   *  记档——模块头几何自洽节）；**不动几何只进包络读向**（物理冠幅涌现
   *  由 fanBaseRadius + fanSpread + fanArch + 叶长外伸共构——探针核涌现
   *  w/h 对本值，越带即回调物理轴不动本设计位）。【机制 = 家族共性；值 =
   *  本资产特有（丛径带 Verified [4] 工程映射）】 */
  clumpWidthRatio: 0.88,
  /** 丛簇不对称（fan 方位抖动幅度缩放——纺锤状根基部分枝丛的 fan 间方位
   *  规整度）。0.30 = 工程中位（沿族带——iris/hem/oph/hosta/zeph/hyl/
   *  misc 同值；槽 5/6/7 覆写）。【机制 = 家族共性；幅度 = 工程设定无现实
   *  基准】 */
  clumpAsymmetry: 0.3,

  // ── fan 构件与基生叶卡 ──
  /** 丛簇 fan 数。FRPS「叶较少数，在茎基部成对簇生」[1] 直证（**少数簇生
   *  读向**——vs misc 密丛 96 / hosta 少叶大丛 16 的中端下段）→ **工程定
   *  档 5**（对生簇生 [2] + 30 卡预算位共构——**5 × 6 = 30 卡族内纯结构卡
   *  谱中端下段**〔16〈25〈**30**〈35〈63〈80〈96——Baseline Diff 叶数轴
   *  中端位〕；丛生机制 = 纺锤状根 + 基部分枝成丛 + 自播〔C7 修正——族内
   *  第七型；自播扩张行为 Constraints 记档归散布线〕）。【结构计数类：槽间
   *  恒等】；【fan 数机制 = 家族共性；值 = 工程设定（「叶较少数」直证
   *  Verified [1] + 预算位取档依据记档——绝对数 Spec Unknown 工程定档）】 */
  fanCount: 5,
  /** fan 内叶数（单 fan 披针-匙形长柄叶卡位——对生簇生的卡位拓扑基）。
   *  志书无直句（Unknown）→ **工程定档 6**（中端下段预算折衷——5 × 6 =
   *  30 ⊂「叶较少数」读向带〔1]）。【结构计数类：槽间恒等】【工程设定——
   *  fan 采样计划位（直证带 + 预算折衷）】 */
  fanLeafCount: 6,
  /** fan 扇形展开角域下限（度——fan 平面内总展开角）。方向 = 基生叶簇
   *  **直立-外展放射**（S1 叶层低矮外展双问 + FOC 叶位下 1/4-1/3 [2] 的
   *  低矮开展读向）→ **工程定档 68°** 下限（**中宽放射档**——vs 鸢尾
   *  72-98 开展剑扇 ∥ oph 22-80 窄端 ∥ hosta 66-124 宽端：中宽带起步；
   *  探针回调）。【机制 = 家族共性；值 = 工程设定（方向 Verified S1+[2] /
   *  绝对值工程）】 */
  fanSpreadMin: 68,
  /** fan 展开角域跨度（68-96° 域——fan 间展开散布：聚拢 ↔ 开展个体谱；
   *  全槽域 52-106 ⊂ 中宽带）。【同上】 */
  fanSpreadSpan: 28,
  /** fan 外弯拱曲率（0-1——**直立-外展微拱低档**：S1 叶层低矮外展〔叶近
   *  直立-斜展非拱垂〕双问实读 → **0.30**（**iris 外弯 0.38 同档或更低候
   *  选带**〔裁定 2——Step 1 谱带内候选 3a 实测定档，本 profile 落域值：
   *  全槽 0.22-0.38，vs hem 0.72-0.90 强下弯带与 misc 0.72-0.88 喷泉带
   *  均不重叠——族内谱内最弱拱带；披针长柄叶直立-外展姿的主相〕；与
   *  fanSpread 展开侧两段共构 fan 姿态语言；叶层上沿垂分量的折减主载体
   *  〔模块头几何自洽节高出比账〕）。【机制 = 家族共性；值 = 本资产特有
   *  （直立-外展姿 Verified S1 / 幅度谱带工程档）】 */
  fanArch: 0.3,
  /** fan 基盘散布半径 / 整株高（fan 发射点自纺锤状根基盘圆域的散布半径——
   *  丛簇基收聚 ↔ 散开的谱系载体；基部分枝位）。**工程换算 0.16**（丛半宽
   *  ~0.24m〔0.88 × 0.55 / 2〕× 发射域 ~36% ≈ 0.088m / 0.55m——基部分枝
   *  成丛的丛内散布档〔vs misc 0.17 分蘖密丛 / hem 0.24 短缩茎盘的谱位
   *  邻域下段〕；涌现冠幅对 clumpWidthRatio 探针核对〔丛径带 0.3-0.6m
   *  换算 [4]〕）。【机制 = 家族共性；值 = 本资产特有（丛径带 Verified [4]
   *  工程换算）】 */
  fanBaseRadius: 0.16,
  /** 叶卡宽域下限（**宽 / 整株高** 比率——真比例 1:1 披针-匙形叶卡
   *  allometric 定比；**从真叶片宽 8-18mm 志书双源主档〔FRPS 1.3-1.7cm
   *  基生实测 [1] + FOC 8-15(-18+)mm [2]——C3 弃 NCS 离群句〕/ 0.40-0.70
   *  起步校准〔裁定 2 派遣句〕）。0.020-0.030 × h → 涌现宽 h 0.55:
   *  11-16.5mm ⊂ 主档带中段直配（h 0.40: 8-12 / h 0.70: 14-21 上端微超
   *  18 属极端配对记档——同 iris/oph 口径）；fan 尺度差异轴主载体（槽
   *  1/2/3/4/7 覆写——叶:花层比例轴的 fan 尺度侧）。【机制 = 家族共性；
   *  值 = 本资产特有（真叶域 Verified [1][2] × allometric 映射）】 */
  leafWidthRatioMin: 0.02,
  /** 叶卡宽域跨度（比率域宽——fan 间叶幅散布）。【同上】 */
  leafWidthRatioSpan: 0.01,
  /** 叶卡长宽比域下限（叶片长 = 宽 × 长宽比涌现——**披针-匙形叶身份域第八
   *  位〔族内叶形谱唯一空档填补〕**：Spec 工程 aspect 带 ≈3-15 中位 **6-10**
   *  〔Inferred #21——锚 10/11/12 长宽数值推得 [1][2][4]〕——宽卵 1.2-2.0
   *  〔hosta〕/ 长圆 1.3-3.5 〔hyl〕与剑形 12.5-15.0〔iris〕之间**无成员
   *  空档带的填补**〔裁定 3——非新端极，两端邻接的中间带〕；**有柄谱位**
   *  〔转正契约 T015.4 补记——hosta 首例后第二消费者〕：叶长语义收窄为
   *  **叶片段长**，柄段配比 = COREOPSIS_FAN_LEAF_PARAMS 卡内组〔柄比近等
   *  0.45-0.90〕；卡内披针-匙形轮廓 / 宽端下 1/3〔FOC ovate-lanceolate
   *  [2]+S4 双问 + vs FRPS 匙形张力记档裁定 3〕/ 基部楔形 / 顶端钝圆-渐尖
   *  两可域〔FRPS 钝或圆形 vs FOC 渐尖——population 两可域 zeph 同法〕/
   *  全缘 absence / 缘齿载波归 3b SDF 内部不进本域）。【叶身份：槽间
   *  恒等】【长宽比域类 = 家族共性；值 = 本资产特有（真叶长/宽独立域配对
   *  推断 Inferred [1][2][4]——aspect 由长宽数值推导）】 */
  leafAspectMin: 6,
  /** 叶卡长宽比域跨度（6-10——Spec 工程带中位直配）。【叶身份：槽间恒等】
   *  【同上】 */
  leafAspectSpan: 4,

  /** 花葶构件（3a 消费——**细葶多头高出层**：Ø 2-3mm 细茎 × 单头顶生 = 葶
   *  构件的细茎多头档〔zeph 最简拓扑邻接〕+ 头状花卡挂点结构基；**scape
   *  ClosesAtAlt = true 标准型**：花茎 = 花器承体可关，foliage 葶系统全链
   *  关闭管面恒 0〔vs hyl 例外行——coreopsis fan 基生叶丛即株型本体，花茎
   *  = 生殖高出层〕〕+ 花器官尺寸 = COREOPSIS_HEAD_PARAMS 资产私有组。 */
  scape: {
    /** 丛簇花葶数（= 细茎多头的竖线拓扑基——「multiple from the base
     *  forming clumps」MNW [5] + NCS Clumping Erect [4] 直证）。Spec 无
     *  整株葶数直句（Unknown）+ S1 双问 ~25-30 头大丛端 → **工程定档 10
     *  主档下段**（大丛端下段——细茎多头竖线密度〔高出花层读向〕+ 花冠
     *  盖度〔10 头 × Ø 4-6cm on 丛径 ~0.5m〕+ 管面预算位〔10 管 × 32 面
     *  = 320〕共构取档；头数由本值承载——FRPS「上部有分枝」每枝一头变幅
     *  不建管〔裁定 2〕）。【结构计数类：槽间恒等】；【葶数机制 = 家族
     *  共性；值 = 工程设定（多头定性 Verified [4][5] + S1 照片锚 + 盖度/
     *  预算位依据记档——Spec Unknown 工程定档）】 */
    scapeCount: 10,
    /** 花葶高度比率域下限（高 / 整株高——**高出端谱位**：FOC「Leaves:
     *  basal and cauline on **proximal 1/4-1/3(-1/2) of plant height**」
     *  [2] + MNW「Leaves are all on the lower half of the stem」[5] +
     *  葶 (8-)12-20(-35+)cm 高抬 [2][6] + NCS head on elongated peduncles
     *  [4] + S1 双问花层 ~2× 高出 → 工程带 **0.78-0.95**（hem 0.85-1.00
     *  高出型同谱带偏下段——头状单生茎顶下葶顶即株顶；涌现葶 0.31-0.67m
     *  ⊂ FRPS 株高 30-70cm [1]——C2 口径差记档模块头几何自洽节；高出比
     *  ~1.8-2.5× 由叶层上沿 0.35-0.43 × h 共构）；herb 契约 scapeHeight
     *  族内谱位第八人口（高出型第三例承重段——hem/hem 带内偏下〔hosta
     *  0.85-1.00 / misc 0.92-1.00 略低一档的头下叶层显读带〕）。【机制
     *  = 家族共性；值 = 本资产特有（叶位结构直句 + 葶带 Verified [2][5]
     *  [6]+S1 工程映射）】 */
    scapeHeightMin: 0.8,
    /** 花葶高度比率域跨度（0.80-0.92 slot-0 段——葶群高度散布带；全槽
     *  0.78-0.95 恒不破高出端谱位语义）。【同上】 */
    scapeHeightSpan: 0.12,
    /** 花葶径 / 整株高（葶管圆截面半径比——**Ø 2-3mm 细茎档**：Spec 无径
     *  直句〔Unknown〕→ S1/S2 细葶照片读向 + 花头 4-6cm 承重比的细茎工程
     *  档〔裁定 2 派遣句〕→ **工程定档 0.0022** ≈ Ø 1.8-3.1mm across h
     *  0.40-0.70（典型 Ø 2.4mm at h 0.55 主档中位——**zeph mm 级细葶邻接
     *  / iris Ø ~5.5 粗端反向的更细端**；「平滑圆绿茎」[4] 光滑单轴管——
     *  细茎大花头的观感对比载体）。【机制 = 家族共性；值 = 工程设定（细茎
     *  照片读向 Inferred S1/S2 + 工程档——Spec 无径直句）】 */
    scapeRadiusRatio: 0.0022,
    /** 每葶短侧枝数。**0 = 头状单生茎顶主档**（「头状花序在茎端单生」
     *  FRPS [1] + MNW "single at the top of the stem" [5] + NCS [4] 三源
     *  主读——FRPS「上部有分枝」[1] + MNW "branched or not" [5] 为**每枝
     *  一头的变幅语义**：不建管、头数由 scapeCount 10 承载〔Step 1 裁定
     *  2 收口——Spec #25 判定输入〕；**零值第六例**〔oph/hosta/zeph/hyl/
     *  misc 后——branchT = [] 同空、D15 空组同构〕）。【结构计数类：槽间
     *  恒等】【机制 = 家族共性；值 = 本资产特有（茎顶单生三源 Verified
     *  [1][4][5] + 变幅不建账消费裁定）】 */
    branchCount: 0,
    /** 短侧枝挂点 t 序列（长度 = branchCount = 0——空数组，零值谱位的数组
     *  侧同空）。【结构计数类：槽间恒等】【工程设定——采样计划位（空）】 */
    branchT: [],
    /** 每葶茎生叶数。**2 = 对生 1 对茎生叶**（「茎上部叶少数、无柄、线形
     *  或线状披针形」FRPS [1] + FOC 叶限下 1/4-1/3 [2] + MNW uppermost
     *  smallest [5]——**少数小形账目**：对生叶序 [2][4][5] 的 1 对工程档
     *  + 低着位读向〔裁定 2〕；谱位第四点：iris 1-2 ∥ hem 0 ∥ oph 0 ∥
     *  hosta 2 ∥ zeph 0 ∥ hyl 12 ∥ misc 0 后 coreopsis 2——低着位对生
     *  档）。【结构计数类：槽间恒等】【机制 = 家族共性；值 = 本资产特有
     *  （少数无柄直证 Verified [1][2][5] 带内取档）】 */
    caulineLeafCount: 2,
    /** 茎生叶挂点 t 序列（沿葶轴弧长——**低着位域** 0.10/0.30 采样计划：
     *  叶限株高下 1/4-1/3 [2] 的葶轴对应段 + **上部裸葶段 ≥2/3 高出裸葶
     *  观感承重**〔裁定 2——t 0.30 以上无叶〕；对生 1 对的位置分布；长度
     *  = caulineLeafCount = 2；茎生叶 = 基生叶卡 × 0.40 无柄缩小档
     *  〔COREOPSIS_FAN_LEAF_PARAMS.caulineLeafScale〕）。【结构计数类：
     *  槽间恒等】【工程设定——采样计划位（低着位定性 Verified [2][5] +
     *  分布工程）】 */
    caulineLeafT: [0.1, 0.3],
    /** 葶管径向分段。**工程定档 4**（Ø 2-3mm 细茎圆度档——**zeph 最简
     *  拓扑邻接**〔细葶管 radial 4 档：vs oph/zeph radial 4 同档 ∥ hyl/
     *  hosta/misc 承体粗管 5——细茎近景圆度需求低 + 面数预算位；Step 1
     *  候选 radial 4 定档）。【结构计数类：槽间恒等】【工程设定（面数档）】 */
    radial: 4,
    /** 葶管环段数。**工程定档 4**（Step 1 候选 segs 3-4 带内取 4——0.31-
     *  0.67m 葶长级与 iris 0.26-0.40m segs 4 同档邻接〔vs zeph 短葶 segs
     *  低档〕；细葶柔秆微弯的游走 2×segs = 8 draw/葶 的分段基——模块头
     *  算术摘要；10 管 × 4 × 4 × 2 = 320 ⊂ 预估 240-320 上段）。【结构
     *  计数类：槽间恒等】【工程设定（面数档——葶长级匹配记档依据）】 */
    segs: 4,
  },
};

/**
 * slot-1 小体量端组合（**本资产体量档差异轴下段**）：**年轻/新栽丛 ≈0.46m**
 * （工程收敛域 [0.40, 0.70] 下段——新栽个体 / 幼龄基部分枝初扩展丛〔园艺
 * 栽植语境 [4]〕；域 [0.40, 0.52] ⊆ 工程带〔下界 0.40 = 带界贴边〕）。
 * 组合：体量域下移 + 冠幅比抬（0.94 低丛相对宽——幼丛开展）+ 基盘微收
 * （0.14 幼龄 fan 聚拢）+ 外拱收（0.26 幼叶直立性略强）+ 展开角微收
 * （62-88°）+ 叶域上移（0.021-0.030 幼株叶相对大密叠）。其余贴标准
 * （小体量 = 尺度维差异非形态维——fan/葶结构计数恒等）。
 */
const COREOPSIS_SLOT1_PROFILE: HerbShapeProfile = {
  ...COREOPSIS_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈0.46m（工程收敛域下段——幼丛/新栽相；下界 0.40 贴
   *  工程带下界）。【本资产特有（栽培丛体量域槽内展开）】 */
  heightDomain: [0.4, 0.12],
  clumpWidthRatio: 0.94,
  fanSpreadMin: 62,
  fanSpreadSpan: 26,
  fanArch: 0.26,
  fanBaseRadius: 0.14,
  leafWidthRatioMin: 0.021,
  leafWidthRatioSpan: 0.009,
};

/**
 * slot-2 大体量端组合（体量档差异轴上段）：**成熟多头盛花大丛 ≈0.64m**
 * （工程收敛域上段——志书株带上端 70cm 个体 + 园艺 3ft 端语境 [4]；域
 * [0.58, 0.70] ⊆ [0.40, 0.70]——上界 0.70 = 工程收敛带上界贴边〔>0.70m
 * 园艺上端域外记档〕）。组合：体量域上移 + 冠幅比收（0.78 高丛花茎主导
 * 纵向）+ 基盘放（0.18 多代基部分枝散布）+ 外拱放（0.34 长叶外展）+
 * 展开角放（72-100° 成熟开展）+ 叶域收（0.019-0.028 高丛叶比降——葶伸
 * 长甚于叶增长读向）。
 */
const COREOPSIS_SLOT2_PROFILE: HerbShapeProfile = {
  ...COREOPSIS_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈0.64m（工程收敛域上段——上界 0.70 带界贴边；>0.70m
   *  园艺上端域外记档）。【本资产特有（成熟大丛体量域槽内展开）】 */
  heightDomain: [0.58, 0.12],
  clumpWidthRatio: 0.78,
  fanSpreadMin: 72,
  fanSpreadSpan: 28,
  fanArch: 0.34,
  fanBaseRadius: 0.18,
  leafWidthRatioMin: 0.019,
  leafWidthRatioSpan: 0.009,
};

/**
 * slot-3 叶盛端组合（**叶:花层比例轴叶盛端**——fan 尺度大 + 葶比带内下压）：
 * **营养生长盛个体**（叶层厚、花层相对沉叶冠——非花期/营养相叶量主导读向
 * 〔Inferred——基部分枝营养相〕）。组合：叶宽比域上移（0.023-0.032——fan
 * 尺度相对大 = 本资产 fan 尺度差异轴载体，涌现宽 ⊂ 双源主档带上段）+
 * 冠幅比放（0.98 叶量宽展）+ 外拱放（0.34 叶重外展）+ **葶高域带内下压**
 * （0.78-0.86 花层近叶面上沿；恒不破高出端语义——上部裸葶段承重保持）。
 */
const COREOPSIS_SLOT3_PROFILE: HerbShapeProfile = {
  ...COREOPSIS_SLOT0_PROFILE,
  leafWidthRatioMin: 0.023,
  leafWidthRatioSpan: 0.009,
  clumpWidthRatio: 0.98,
  fanArch: 0.34,
  scape: {
    ...COREOPSIS_SLOT0_PROFILE.scape,
    /** 葶高域：叶盛端带内下压（营养相——涌现 0.78-0.86 × h，花层近叶面
     *  上沿、高出比 ~1.8-2.0 弱端；恒 ⊂ 工程带 [0.78, 0.95] 下段不破高出
     *  端谱位语义）。【本资产特有（营养相读向 Inferred 工程映射）】 */
    scapeHeightMin: 0.78,
    scapeHeightSpan: 0.08,
  },
};

/**
 * slot-4 花盛端组合（叶:花层比例轴花盛端——fan 尺度小 + 葶比高）：**盛花
 * 显读个体**（金黄花层高出显读强端——S1/S3 盛花金黄满丛帧读向〔Inferred〕）。
 * 组合：叶宽比域下移（0.018-0.027 叶相对小让位花层）+ **葶高域带上沿抬**
 * （0.89-0.95 花头顶置显读）+ 冠幅比收（0.76 高葶窄丛竖向主导）+ 展开角
 * 微收（64-88° 叶束让位花线）+ 基盘收（0.14）。
 */
const COREOPSIS_SLOT4_PROFILE: HerbShapeProfile = {
  ...COREOPSIS_SLOT0_PROFILE,
  leafWidthRatioMin: 0.018,
  leafWidthRatioSpan: 0.009,
  clumpWidthRatio: 0.76,
  fanSpreadMin: 64,
  fanSpreadSpan: 24,
  fanBaseRadius: 0.14,
  scape: {
    ...COREOPSIS_SLOT0_PROFILE.scape,
    /** 葶高域：花盛端带上沿抬（盛花显读相——涌现 0.89-0.95 × h，葶顶即
     *  整株包络顶、金黄花头顶置显读；恒 ⊂ 工程带 [0.78, 0.95] 上段〔S1
     *  花层 ~2× 高出强端读向工程映射〕）。【本资产特有（盛花显读
     *  Inferred S1/S3 工程映射）】 */
    scapeHeightMin: 0.89,
    scapeHeightSpan: 0.06,
  },
};

/**
 * slot-5 疏朗端组合（**丛簇密度轴疏端**——表观 fan 密度低读向）：**开散丛
 * 个体**（fan 展开宽 + 基盘散布大——丛内透光疏朗读向〔Inferred——NCS
 * Spread 1-2 ft 丛径带 [4] 开散端 + sprawl 肥土披散变幅读向〕）。组合：
 * 展开角上移（80-106° 宽扇）+ 基盘放（0.19 基部分枝散布开域）+ 外拱顶
 * （0.38——本资产谱内最强外展〔iris 外弯同档顶〕，仍属微拱低档带）+
 * 冠幅比顶（1.00——本资产等径工程带 0.75-1.0 上段）+ 丛形微散
 * （asymmetry 0.34）。
 */
const COREOPSIS_SLOT5_PROFILE: HerbShapeProfile = {
  ...COREOPSIS_SLOT0_PROFILE,
  clumpWidthRatio: 1.0,
  clumpAsymmetry: 0.34,
  fanSpreadMin: 80,
  fanSpreadSpan: 26,
  fanArch: 0.38,
  fanBaseRadius: 0.19,
};

/**
 * slot-6 密聚端组合（丛簇密度轴密端——表观 fan 密度高读向）：**密聚簇**
 * （fan 展开窄 + 基盘紧聚——幼密丛 / 密列直立叶簇读向〔Inferred——Clumping
 * 密聚端 [4]〕）。组合：展开角下压（52-78° 窄扇）+ 基盘收（0.12 分枝基
 * 紧聚）+ 外拱收（0.22 密列直立端——本资产谱内最弱外展）+ 冠幅比收
 * （0.75——工程带 0.75-1.0 下段）+ 丛形规整（asymmetry 0.26）。
 */
const COREOPSIS_SLOT6_PROFILE: HerbShapeProfile = {
  ...COREOPSIS_SLOT0_PROFILE,
  clumpWidthRatio: 0.75,
  clumpAsymmetry: 0.26,
  fanSpreadMin: 52,
  fanSpreadSpan: 26,
  fanArch: 0.22,
  fanBaseRadius: 0.12,
};

/**
 * slot-7 组合槽（**大体量 × 疏朗**——成熟开散大丛）：**自然化开散大丛
 * ≈0.60m**（工程收敛域中上段 × 疏端的多维组合〔S3 公园花境列植带 / S1
 * 自然化群落带的个体内读向——域 [0.52, 0.68] ⊆ [0.40, 0.70]〕）。组合：
 * 体量域中上段 + 展开角放（78-104°）+ 基盘放（0.19）+ 外拱放（0.36）+
 * 冠幅比高（0.96 开散宽丛——成熟端丛幅相）+ 叶宽比照大体量端收
 * （0.019-0.028）+ 丛形偏侧（asymmetry 0.36——naturalized/meadow 自然化
 * 扩散语境 [4] 的偏侧展丛读向）。
 */
const COREOPSIS_SLOT7_PROFILE: HerbShapeProfile = {
  ...COREOPSIS_SLOT0_PROFILE,
  /** 体量域：组合槽中上段 ≈0.60m（自然化开散大丛——S3 列植带个体上段；
   *  域 ⊆ [0.40, 0.70] 工程收敛带）。【本资产特有（体量 × 疏密多维组合）】 */
  heightDomain: [0.52, 0.16],
  clumpWidthRatio: 0.96,
  clumpAsymmetry: 0.36,
  fanSpreadMin: 78,
  fanSpreadSpan: 26,
  fanArch: 0.36,
  fanBaseRadius: 0.19,
  leafWidthRatioMin: 0.019,
  leafWidthRatioSpan: 0.009,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（**体量 × 叶:花层比例 × 丛簇密度**三差异轴展开——沿族先例
 * 〔iris 体量 × 叶:葶比例 × 疏密 / hem·hosta·misc 同构〕：coreopsis 高出
 * 端葶顶即株顶——叶:花轴的读向为**金黄花层显隐**〔slot-3 叶盛 = 葶比
 * 0.78-0.86 带内下压花层近叶面上沿 / slot-4 花盛 = 0.89-0.95 带上沿花头
 * 顶置显读——工程带 [0.78, 0.95] 带内浮动恒不破高出端谱位语义〕；丛簇
 * 密度轴 = 表观 fan 密度读向（**fan 数 5 与葶数 10 结构计数恒等**——表观
 * 密度差异由 fanSpread / fanBaseRadius / clumpWidthRatio 连续参数承载，
 * 族同型纪律）；体量带 0.40-0.70m ⊆ 工程收敛带（slot-1 小体量 ≈0.46 /
 * slot-0 锚 ≈0.55 / slot-7 组合 ≈0.60 / slot-2 大体量 ≈0.64——hyl
 * 0.30-0.70 与 hosta 0.50-0.68 邻带之间，Baseline Diff 体量轴第八点）；
 * 冠幅带 0.75-1.00 ⊂ 等径工程带（裁定 2）；fan 姿态谱 fanArch 0.22-0.38
 * = **族内谱内最弱拱带**（iris 0.38 同档或更低——裁定 2 候选带直配，与
 * hem 0.72-0.90 / misc 0.72-0.88 强下弯带不重叠）；fan 展开角全槽域
 * 52-106 = 中宽带。**结构计数类**（fanCount 5 / fanLeafCount 6 / scape.
 * scapeCount·branchCount·caulineLeafCount·branchT·caulineLeafT 长度·
 * radial·segs）与**叶身份类**（叶片长宽比域 6-10）由差量展开继承**逐位
 * 恒等**（葶组嵌套对象经 scape 整组覆写展开——计数位逐位同值 = 面数与
 * rng 消费次数恒等〔预计 397/株/槽——模块头算术摘要〕的结构性保证）；
 * 槽差异全部落连续形态参数（伪差异禁止）；**双卡分源位不在槽 profile**
 * （preset 维——CoreopsisCardPresetId 槽外恒定）。morphSeed 路由见
 * assets/asset_herb_coreopsis.asset（Step 3a 交付）。
 */
export const COREOPSIS_SHAPE_PROFILES: HerbShapeProfile[] = [
  COREOPSIS_SLOT0_PROFILE,
  COREOPSIS_SLOT1_PROFILE,
  COREOPSIS_SLOT2_PROFILE,
  COREOPSIS_SLOT3_PROFILE,
  COREOPSIS_SLOT4_PROFILE,
  COREOPSIS_SLOT5_PROFILE,
  COREOPSIS_SLOT6_PROFILE,
  COREOPSIS_SLOT7_PROFILE,
];
