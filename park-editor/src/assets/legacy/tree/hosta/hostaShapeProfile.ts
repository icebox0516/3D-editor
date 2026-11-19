/**
 * runtime/procedural/tree/hosta/hostaShapeProfile —— 玉簪 shapeProfile 数值面
 * （T015.4 Step 2，草本家族契约**第四例实例化 = 转正定稿后纯消费第二例——
 * 轻轨常轨第二例**（D46：herb Baseline 015.1h + herbFamilyHarness 就位消费）
 * ——契约 = ../herb/herbShapeProfile（HerbShapeProfile 转正定稿 2026-10-23，
 * D37.2；本例纯消费 23 字段全锚点零缺口。若现字段缺口即停手报主代理走
 * D31.2，不静默改契约）。
 *
 * 职责：玉簪 *Hosta plantaginea* (Lam.) Aschers.（天门冬科 Asparagaceae
 * 〔APG——NC State/iNat 分类链〕/ 百合科 Liliaceae〔FRPS/FOC 系统〕科属口径
 * 分置记档，消费无影响〔萱草/麦冬分置先例〕；玉簪属 *Hosta* 首例——基原异名
 * *Hemerocallis plantaginea* Lam. 1789 基原在萱草属的跨属史实记档；地被/草本
 * 族第四成员 + 高出型葶观花落叶宿根草本 + 宽卵心形大叶端（叶片宽 8-16cm 族内
 * 最宽）+ 叶形谱第四端（aspect ≈1.2-2.0 族内首个近等长宽宽叶端）+ 白花夜开
 * 芳香轴族内首例 + 秋花窗（8-10 月族内最晚））丛簇体量 / fan 构件 / 花葶结构
 * 与花葶着花器官参数的**数值面**。全部数值依据
 * docs/research/hosta-reference.md（**Spec Version 1.0**，2026-10-25 落盘——
 * 主代理 D38 终审 PASS 零修正；开工前 Spec Version 一致性校验通过〔任务书头
 * @1.0 = 当前 Spec 1.0〕）玉簪自己的现实事实重定；逐字段标注 + Evidence
 * Status 沿族先例（iris/hemerocallis/ophiopogon）组织。**先例的数值是证据
 * 不是家族真理。**
 *
 * ── Step 1 八项裁定 → 字段落位（015.4 任务书 Step 1，2026-10-25——执行依据
 *    不再复议）──
 *   裁定 1 宽卵心形叶 = 新语言位第四端（非先例端改写——剑形/带状/细线均为
 *   纵长形 SDF，宽卵心形近等长宽二维横向形第四端）：aspect 1.2-2.0 + 心形基
 *   内凹 + 近渐尖端 + 弧形平行脉首例（6-10 对弧拱——脉语言新端归 3b）+
 *   **柄叶二段进卡内两域**（柄 20-40cm 显式长柄——fan 卡发射沿承 + SDF 柄/叶
 *   两段绘制，几何侧不新开构件位；卡内配比 = HOSTA_FAN_LEAF_PARAMS 资产私有
 *   组）；spiral 螺旋叶序 = fan 语义广义消费沿承（基生叶簇构件），叶序实现
 *   差异记档归 3a；同绿对教训锁——leaf 色锚与 iris 黄绿端（#7a9a48 R−B=50）
 *   互异校验见色锚表。裁定 2 花建账跨族第十一例·herb 第三例 + 白花身份轴
 *   014.10R 白短波吸收修 herb 首个强制消费（白花卡 herb 首例）+ 白花读向三重
 *   护栏承接（default ∥ foliage 双帧白轴差分 + 高亮低饱双阈 + 行带剖面分离）
 *   + crownBlossom 白花冠色键第二例（gardenia 首例后首个消费者）；芳香记档
 *   不建模（gardenia 同判——白花本体即视觉主体，无需香花代理件）。裁定 3
 *   花型语言 = 新式第十三式候选（长管骤扩钟式——管段显著更长〔下半部窄管
 *   ≈ 全长 40-60%〕+ 裂片 6 合生 connate + 骤扩钟状三差分 vs 萱草第十二式；
 *   3b 实现记档 flowering.md 归族线）+ 朵级真比例第九例（10-13cm ⊂ iris 10
 *   同档上端 + 单朵卡心锚定修第九资产〔014.10R〕+ fat 补偿）+ 着花 = 总状
 *   葶轴位序（苞片位展开零 rng）+ 夜开开/蕾二态盛花人口（bloomOpenCount
 *   机制——hem 单花一日统计态先例对位，hosta 单花持续 1-2 天夜开昼合的
 *   高重叠端；人口带本 Step 定档 20/40）。裁定 4 高出型葶谱位第二数据点
 *   （scapeHeight 0.85-1.00 同型 hem——葶顶 = 整株包络顶；高出比 1.5-2.5 vs
 *   hem 1.3-2.0 更极端端记档）+ **茎生叶 1-3 回归**（葶上苞片状叶属级直句
 *   ——caulineLeafCount 2 工程中位，vs hem/oph 双零裸葶——谱位回填 iris 1-2
 *   端）+ **branchCount 0 纯总状**（花直接着生葶轴单生或 2-3 簇生——oph
 *   同判零值第二例）+ 大型苞片账目（**每花 2 苞外苞建账 1 卡/花 1:1**——
 *   外苞 2.5-7cm 近叶尺度绿件族内最大苞片；**内苞片很小亚像素不建模**）。
 *   裁定 5 少叶大丛株型：fan 4 × 叶 4 = 16 ⊂ 照片带 10-20（**族内最疏端**
 *   vs oph 80 最密端对极）+ heightDomain 0.40-0.80 含葶整株 + **w/h 宽叶丛相
 *   工程带 0.6-1.2**（叶丛宽>高为真实形态——成熟端 0.9-1.2m/丛高 0.3-0.6；
 *   越族带 recorded-band 候选已预授权沿 hem foliage 先例）+ 消费丛幅口径 =
 *   **中丛端 0.45-0.75m 工程带**（成熟大丛 0.9-1.2m 为多年足迹端域外记档，
 *   散布间距 30-90cm 直句归散布面记档）。裁定 6 presets = **default 夜开
 *   盛花 ∥ foliage 纯叶**（卡序反转跨族第十一例·herb 第四例——观花资产散布
 *   恒 default 即盛花）+ **落叶宿根无 winter/autumn 键**（hem 同判第二例）+
 *   冬季枯相 Constraints 记档（foliage 卡非全年有效注记）+ 品种系谱（数千
 *   cultivars 蓝灰/黄叶/花叶/皱叶/矮型 + 'Aphrodite' 重瓣）与近缘种（紫萼/
 *   紫玉簪/东北玉簪/白粉玉簪紫花组）域外记档归族门变体线（iris f. alba
 *   判例链第五例）。裁定 7 LOD：High ~400-700 ⊂ ≤2000 + **default Mid 结构性
 *   越下界预授权**（少叶构型真实面数需求低——oph 细卡构型同判第二型，
 *   bandPolicy 按卡分 measured-only，实测后回填）+ Baseline hosta 行回填
 *   （totals/rngLedger/tubeTopology/bandPolicy 按卡分）归 3a + M3 机位档消费
 *   （0.6m 主体 ×~7 ≈ 4.2m 近 M3 端；朵级 10-13cm @M3 ≈65-70px iris 同判
 *   中距可辨不新开；近帧协议 1.5m iris 同判〔大花端〕；VIEW_TARGET_Y 域中值
 *   3c 实测定档）+ 风动三档（大而薄心形叶 + 高葶——叶面受风面积族内最大
 *   候选，fan 大摆幅 ∥ 花卡微摆 ∥ 葶摆幅 3b 定档）。裁定 8 果不建模第二十例
 *   （三判据否决：NC State 果字段无 Showy〔Brown/Copper loculicidal 无观果
 *   语义〕+ 观花资产白花主语境 + 剪葶惯例园艺消费态果少见——"stems be cut
 *   off" 直句消费态背书；蒴果 6×1cm 记档 Constraints）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 夜开盛花 ∥ foliage 纯叶——「同槽同
 *    消费次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承 iris/
 *    hemerocallis/ophiopogon 同构 / 观花子域卡序反转惯例跨族第十一例纯消费
 *    ——观花资产 default 即身份卡）──
 *   ① 丛簇骨架（fan 位 / fan 内叶位 / 葶位 / 苞节位 / 花位候选）生成**全程
 *      不读 preset**——两卡源逐位同流（同 seed 同骨架）；
 *   ② **葶分配零 rng**：scapeCount 支葶自 fanCount 个 fan 的 rank 错位确定性
 *      选取（fan 发射序确定性规则——不消费 rng）；**花位零 rng 派生**：花位
 *      自苞节位按每节花数位序确定性展开（「花单生或 2-3 朵簇生」+ 总状
 *      sequential 读向的工程位——iris rhipidia/hem 蝶旋聚伞/oph 果位后总状
 *      式承接，裁定 3）；**苞片位序零 rng**：每花 1 外苞卡自花位 1:1 确定性
 *      派生（每花 2 苞之外苞建账——裁定 4）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管 +
 *      茎生叶卡 + 外苞卡 + 花位 → 夜开开/蕾二态朵级长管骤扩钟花卡〔bloom
 *      OpenCount 人口门路由〕）；foliage = **葶系统全链路由关闭**
 *      （scapeClosesAtAlt 型——fan 叶卡恒全〔生长季叶丛为持存结构，营养株/
 *      幼丛/花后态读向〕；葶系统候选足额生成后不进 buffer——rng 消费恒等
 *      不破；herbFamilyHarness 断言消费〔015.1h——管组空 count 0 组仍在
 *      D15〕）；
 *   ④ **夜开盛花人口门**（单花持续 1-2 天夜开昼合的 sequential 高重叠 →
 *      株级统计态）：开/蕾二态 = 卡内容路由层确定性 hash（seed × 花位）
 *      人口门——**不消费 rng 流**（双卡 rng 恒等不破；hem bloomOpenCount
 *      6/42 低比端 vs hosta **20/40 高比端**——单花寿命 1-2 天长于 hem 单花
 *      一日 ⇒ 同刻开比率高〔夜开傍晚-夜间多数可读 + 蕾序并存；P1 盛花帧
 *      白花多数显读互证〕）；对账不变量：**default.卡面 = foliage.卡面
 *      （16 fan 叶卡）+ 葶系统卡面（90 = 茎生叶 10 + 外苞 40 + 花 40）=
 *      106**——结构性差分账目（双卡几何互异）；**preset 维零 profile 字段**
 *      （herb 契约无 preset 寻址路径）= 双卡 rng 恒等的结构性保证（schema
 *      封闭纪律）。
 *
 * ── 花葶着花记档带（朵级真比例器官参数面——HOSTA_SCAPE_FLOWER_PARAMS 资产
 *    私有组，家族契约无花卡字段〔013.1 micromalus 先例语法 + hem/iris/oph
 *    器官组组织同构〕；边界：花卡拆层与 v 域由 3a/3b 定，参数面不越界）──
 *   着花公式（志书双源 Verified [1][3] + P1 弱读）：「总状花序……具几朵至
 *   十几朵花」＋「花单生或 2-3 朵簇生」——工程账目 = 苞节 4 × 每节 2 花簇生
 *   = **8 花位/葶** ⊂ 几朵至十几朵中带（照片 P1 单葶 5-8 弱读上端贴齐）×
 *   葶 5 = **40 花位/丛簇**；**外苞卡 = 花位 1:1**（每花 2 苞之外苞 2.5-7 ×
 *   1-1.5cm 建账 1 卡/花——族内最大苞片近叶尺度绿件；内苞片很小〔"inner one
 *   very small"〕亚像素不建模——裁定 4）；花梗 ca. 1cm 近贴葶（[1][3]）；
 *   **长管骤扩钟二段**：全长 10-13cm（志书双源主锚 [1][3]）+ 下半部窄管
 *   （管长无直句 Unknown① → 工程推定 0.048-0.060 = 全长 40-55% ⊂ 裁定 3
 *   推定带 40-60%——雄蕊贴生段 15-20mm 为管下段尺度锚互证）+ 上半骤扩钟状
 *   6 裂合生 connate（[2][4][7]——裂片 6 归 3b SDF）；花朝向 = 平展-外斜
 *   主读向（志书「常平展」[2] + D38 终审 P1 双问外斜下垂 30-70° below
 *   horizontal 两问一致——消费取斜展-平展域〔Spec 张力记档裁定〕→ 工程档
 *   花轴俯角 35°）；**夜开人口 20/40 开**（设计④）；苞片状茎生叶 = 基生叶
 *   卡 × 0.45 缩减（"bractlike" 小型叶工程档——iris caulineLeafScale 0.55
 *   同位差分）。
 *
 * ── 柄叶二段记档带（HOSTA_FAN_LEAF_PARAMS 资产私有组——宽卵心形叶卡内
 *    柄/叶两段配比；3a 几何消费卡发射 + 3b SDF 柄/叶两段绘制，几何侧不新开
 *    构件位〔裁定 1〕）──
 *   柄长 = 叶片长 × 1.2-1.7（照片读柄占全叶长 1/3-2/3〔P1 50-70% / P2 约等
 *   叶片长〕+ 志书配对 柄 20-40/叶 14-25 → 柄:叶 ≈ 0.8-2.86 中段带工程
 *   档）；单叶全长 = 柄 + 叶片两段共构（见几何自洽节）。
 *
 * ── 几何自洽节（Step 1 裁定 5 几何自洽句的数值面验证——探针核对归 3a）──
 *   叶片长 = 卡宽 × aspect：典型配对（slot-0 h≈0.59、卡宽 0.185 × h ≈
 *   10.9cm、aspect 1.6）→ 叶片 ≈ 17.5cm ⊂ 真叶片带 14-25cm [1][3]；柄长 =
 *   17.5 × 1.45 ≈ 25.4cm ⊂ 真柄带 20-40cm [1][3]；**单叶全长 ≈ 43cm ⊂
 *   真全长带 34-64cm**（柄 20-40 + 叶片 14-25 共构）；拱曲折减（fanArch
 *   0.48-0.70 + fanSpread 66-124° 放射）后叶丛高涌现 ≈ 0.45-0.60 × h ⊂
 *   叶丛带 30-60cm [7]+P3；葶高 0.85-1.00 × h ⇒ **葶:叶丛高 ≈ 1.5-2.1 ⊂
 *   高出带 1.5-2.5**（照片 P1/P2 双读 + 域内比 [1][3][7]）——柄叶二段 +
 *   拱曲折减 + 高出葶三段共构自洽；极端配对（域端配对微超志书带）属域内
 *   现实记档，探针核涌现带回调（涌现值回调正常回路）。
 *
 * ── 拓扑预算（模块头算术摘要——tests 参数面自检断言锚数据〔3a 测试文件，
 *    本 Step 不建测试〕：模块头摘要 vs 数据行一致性 + 拓扑展开，拦截笔误类
 *    缺陷〔012.1 childPlan 笔误实证〕）──
 *   fan 叶卡 = fanCount 4 × fanLeafCount 4 = **16**（真比例宽卵心形叶卡
 *   ——fan 即结构，无密度采样无存活映射）；
 *   葶系统 = scapeCount 5 葶 × [葶管 1 + 茎生叶卡 caulineLeafCount 2 + 外苞
 *   卡 8（花位 1:1）+ 花 8（苞节 racemeNodeCount 4 × flowersPerNode 2）]
 *   （branchCount 0——纯总状零侧枝管）= 葶管 5 + 茎生叶卡 10 + 外苞卡 40 +
 *   花 40；
 *   全丛簇账目 = **卡面 106（fan 叶 16 + 茎生叶 10 + 外苞 40 + 花 40）+
 *   管 5**；
 *   葶管面公式 = scapeCount 5 × radial 5 × segs 5 × 2 = **250**；
 *   面数结构性上限 ≈ 卡面 106 × 2 + 管面 250 = 212 + 250 = **≈ 462 tri**
 *   （卡双面计、花卡单卡口径——长管骤扩钟二段拆卡上探归 3a 预算裁定）。
 *
 * ── LOD 候选带消费记档（裁定 7——草本带已锁 015.1：High ≤2000 / Mid
 *    400-600 / Low 130-300 / Canopy ≤200）──
 *   结构性上限 ≈ 462 ⊂ High 带（**vs Step 1 预估 400-700 带内**——少叶大卡
 *   构型〔16 大卡 × 双面 32 主导 + 高葶管面 250〕真实面数需求低）；**default
 *   Mid 结构性越下界预授权记档**（少叶构型 Mid 掩码后预估 ~280-350 < 400
 *   下界——oph 细卡构型同判第二型，bandPolicy 按卡分 measured-only 记档
 *   预授权消费〔Step 1 裁定 7 + 沿 oph default Mid 300 先例〕）；foliage 卡
 *   16 卡 × 2 = 32 tri 结构性远低于 Low 下界 → measured-only 同型（iris/hem/
 *   oph foliage 后第四例）；Mid/Low 档卡面并卡 + segs/radial 减档归 3a 派生，
 *   档间不变量按 lod-spec 同 rng 流/轮廓体量颜色连续；实测归 3a 回填
 *   herb-engineering-baseline.json hosta 行（裁定 7 Baseline 回填项）。
 *   **w/h 族带预判**：default 卡设计带 w/h 0.68-1.12 ⊂ 族带 [0.53, 1.235]
 *   预期带内；foliage 卡（葶系统关闭 ⇒ bbox = 叶丛 only：丛宽 0.45-0.75 ×
 *   丛高 0.30-0.60 → w/h 至 ~1.5-1.9）**越族带上界 recorded-band 候选预授权
 *   记档**（叶丛宽>高为真实形态〔成熟端 0.9-1.2m/丛高 0.3-0.6〕——hem
 *   foliage recorded-band 先例同型第二例；实测 3a 回填裁定）。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2 轻轨 D46——herb Baseline
 *    工程基线〔015.1h〕三成员行 + 体量缩档 + 少叶端推算起步）──
 *   fan 叶卡 = **真比例 1:1**（草本基生大叶即体量主体——族共识；卡宽涌现
 *   8-16cm ≈ 真叶宽 8-16cm 主窗直配〔**族内最宽叶片**——vs 鸢尾 2-3cm 差
 *   3-8×〕）；卡数 16 = 族内卡数谱 35〔iris〕/63〔hem〕/80〔oph〕的**最疏
 *   端第四点**（少叶大丛 vs 密丛对极——Baseline Diff 叶数轴第四点：10-20
 *   照片带主锚〔P1 12-20 / P3 10-14〕）；体量 0.40-0.80 落 iris 0.3-0.45
 *   与 hem 0.9-1.8 之间（Baseline Diff 体量轴第四点）；卡内宽卵心形轮廓/
 *   心形基内凹/弧形脉/微波缘载波归 3b SDF 内部。实测偏差 3a 探针回调记档。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：fan 绝对数（Spec Unknown②——志书 numerous 定性无直句 + 照片
 *   10-20 叶带 Inferred 主锚 → **工程定档 4**〔少叶大丛带中位 × 预算位——
 *   4 × 4 = 16 ⊂ 10-20 带中位〕）；fan 内叶数（志书无直句 → **工程定档
 *   4** ⊂ 3-4 带〔Step 1 裁定 5 少叶端 fan 叶带中位〕）；葶绝对数（志书无
 *   整株直句——P1 单丛 4-6 葶弱读 → **工程定档 5**〔4-6 带中位 + 着花账目
 *   位 5 × 8 = 40 花位〕）；着花数带（几朵至十几朵 [1][3] + P1 单葶 5-8 弱
 *   读 → **苞节 4 × 每节 2 = 8 花位/葶**〔带中上段贴 P1〕）；花被管长
 *   （Spec Unknown① → 工程推定 0.048-0.060 = 全长 40-55%〔裁定 3 推定带
 *   40-60% + 雄蕊贴生段 15-20mm 管下段锚互证〕）；扇形展开角绝对值（拱曲
 *   外弯放射定性 P1/P3 → **工程定档 84-114° 谱**——全槽 66-124 族内最宽端
 *   带）；fan 基盘散布绝对值（中丛幅 0.45-0.75 工程带 → 换算 0.32）；葶径
 *   绝对值（细圆截面定性 P1/P2 → 工程定档 0.0035 比率 ≈ 2.8-5.6mm 径——
 *   葶翼 Unknown③ 不承重细圆无翼弱读向记档）；夜开同刻开朵带（Spec 无直句
 *   ——单花持续 1-2 天夜开昼合定性 → **工程定档 20/40**〔hem 6/42 低比端
 *   的寿命长高比端对位〕）；花朝向绝对角度（志书平展直句 + D38 双问 30-70°
 *   below horizontal → 消费带斜展-平展域工程档 35°）；柄叶配比绝对值（照片
 *   柄占全长 1/3-2/3 两读 → 工程档 1.2-1.7 × 叶片长）。
 *   不建模：果（裁定 8 三判据否决第二十例——蒴果 6×1cm 圆柱三棱褐铜
 *   [1][3][7] + 剪葶惯例消费态背书；观花资产白花主语境）；内苞片（"very
 *   small" 无尺寸直句亚像素——裁定 4）；根状茎（粗厚 1.5-3cm 地下 [1][3]
 *   ——地上不可见双判定，丛簇扩展机制以 fanCount 消费承载，族共识）；雄蕊/
 *   花柱细节（内藏雄蕊近等长 + 基部 15-20mm 贴生管内 [1][3]——管内不外露
 *   亚像素）；弧形脉肋凸（「具弧形脉」[2] 无显著肋凸——SDF 载波归 3b 弱
 *   表达）；微波状缘（margin slightly undulate [3] 单句——消费距离不可见
 *   不进几何，缘载波归 3b 若需）；quilted 绗缝面（NC State 单源 [7] 与照片
 *   smooth slightly glossy 微张力记档——近景弱锚归 3b）；香味维度（芳香
 *   四源记档不建模——gardenia 同判）；冬季枯相（落叶宿根直证 [7][8] 记档
 *   Constraints——无 autumn/winter 键〔花身份资产键控无先例 ⇒
 *   presetSplitsGeometry 人口不触发〕）；当日昼合萎蔫态（夜开昼合的昼侧
 *   过程态——单帧夜开盛花态承诺）；品种系谱（蓝灰蜡被/黄叶/花叶镶边/皱叶/
 *   矮型数千 cultivars + 'Aphrodite' 重瓣——域外记档归族门变体线）；近缘
 *   种紫萼组（紫红短花无香雄蕊外伸 [1]-[6] 四判据差分——域外不进本资产
 *   域；白粉玉簪白花紫条纹防混淆记档）。
 *
 * 边界：玉簪资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享
 *      rng 恒等〕+ slot→profile 路由，见 assets/asset_herb_hosta.asset，
 *      Step 3a 交付）；**三域卡组 v 域（fan 叶卡/葶系统卡/葶管——阈值由
 *      3a 定）与花卡宽单源由 3a 几何导出、参数面不越界**；M3 机位档消费
 *      （VIEW_TARGET_Y ≈0.35m 包络域中值归 3c 实测）；白花远读
 *      crownBlossom 白花键第二例登账（键级计数对账归 3c 实数回填；本步
 *      read-set 纪律不读 registry）；taxonomy Asparagaceae〔APG〕/
 *      Liliaceae〔FRPS/FOC〕口径分置——speciesRegistry 单行注册归 Step 3a
 *      入口面（本步只落 profile）；比率字段以 heightDomain 涌现株高为基；
 *      角度字段以度存、弧度算；颜色字段为 sRGB hex（0xRRGGBB），3b 材质
 *      负责工作色域转换。
 */
import type { HerbShapeProfile } from '../herb/herbShapeProfile';

/** 结构级双卡分源键（015.4 待裁决位 6 裁定 6——**卡序反转惯例跨族第十一例·
 *  herb 第四例纯消费**：default = **夜开盛花身份卡**（观花资产散布恒
 *  default 即盛花——盛花株级统计态：亮绿宽卵心形大叶丛基座 + 高出葶阵白花
 *  层〔40 花位 20 开 + 蕾序 + 大型绿苞——盛花细窗 8 月下-9 月〔NC State/
 *  Clemson 双源〕主窗 8-10 月 [1][3]〕）∥ foliage = 纯叶生长季丛簇态
 *  （T024 'foliage' id 域消费者——营养株/幼丛/花后态〔葶系统全链路由关闭，
 *  模块头设计③〕；**落叶宿根——foliage 卡非全年有效**〔Foliage: Spring,
 *  Summer, and Fall 不含冬 [7]——vs 鸢尾/麦冬常绿；萱草同判第二例；冬季
 *  枯相无键不建记档 Constraints〕）；命名沿 yedoensis/…/nerium/iris/
 *  hemerocallis/ophiopogon presetSplitsGeometry 先例。无变体卡（品种系谱
 *  数千 cultivars 蓝灰/黄叶/花叶/皱叶/矮型 + 'Aphrodite' 重瓣 + 近缘种
 *  紫萼组域外记档归族门变体线——iris f. alba 判例链第五例）、无 autumn/
 *  winter 键（落叶宿根 + 花身份资产键控无先例 ⇒ presetSplitsGeometry 人口
 *  不触发）。 */
export type HostaCardPresetId = 'default' | 'foliage';

/**
 * 柄叶二段卡内配比组（**资产私有——家族契约 leafAspect 语义为叶片长宽比
 * 身份域，柄段配比归卡内结构**〔裁定 1：柄叶二段进卡内两域——SDF 柄/叶
 * 两段绘制，几何侧不新开构件位〕；全部【本资产特有】——族内首个显式长柄
 * 二段叶，共性面待后续宽叶成员再评）。数值依据 Spec §消费摘要 叶节 + §2
 * 硬数值表。
 */
export interface HostaFanLeafParams {
  /** 柄长/叶片长比率域下限（min + rng×span——「叶柄长20-40厘米」[1][3] 与
   *  叶片 14-25 的配对带 0.8-2.86 + 照片读柄占全叶长 1/3-2/3〔P1 50-70% /
   *  P2 约等叶片长〕→ 工程档 1.2-1.7 中段带；卡内柄段长 = 叶片长 × 本值
   *  涌现，几何自洽节验证单叶全长 ⊂ 34-64cm 真带）。【本资产特有（柄长
   *  Verified [1][3] + 照片带 Inferred P1/P2 工程配比）】 */
  petioleRatioMin: number;
  /** 柄长/叶片长比率域跨度（1.2-1.7——柄叶配比散布带）。【本资产特有
   *  （同上）】 */
  petioleRatioSpan: number;
}

/** 柄叶二段卡内配比（柄 = 叶片长 × 1.2-1.7 ⊂ 志书配对带中段贴照片带；
 * 单叶全长账目见模块头几何自洽节）。 */
export const HOSTA_FAN_LEAF_PARAMS: HostaFanLeafParams = {
  petioleRatioMin: 1.2,
  petioleRatioSpan: 0.5,
};

/**
 * 花葶着花器官参数组（**资产私有——家族契约无花卡字段**〔013.1
 * micromalus 先例语法：几何 1 卡 = 1 器官位，SDF 绘制归 3b；hem/iris 花器官
 * / oph 果器官组织同构——hosta = 花器官组 + 大型外苞建账〕；全部【本资产
 * 特有】——草本葶顶着花语言的族内共性面待后续成员再评，不进转正契约）。
 * 数值依据 Spec §消费摘要 + §2 硬数值表；**计数类跨槽恒等**（着花公式
 * 结构位）。
 */
export interface HostaScapeFlowerParams {
  /** 总状轴苞节数（「总状花序……具几朵至十几朵花」[1][2][3] 的位密度工程
   *  定档 4——花位宿主节点；绝对数志书无直句 → 工程档〔几朵至十几朵中带
   *  的节点数〕）。【结构计数类：槽间恒等】【本资产特有（存在性 Verified
   *  [1][2][3] / 绝对数工程定档）】 */
  racemeNodeCount: number;
  /** 每苞节花数（「花单生或 2-3 朵簇生」FRPS [1] ＝ "solitary or
   *  sometimes in clusters of 2 or 3" FOC [3]——簇生成对主读向工程取 2；
   *  着花公式 = 苞节 4 × 2 = 8 花位/葶，模块头拓扑摘要账目基）。【结构
   *  计数类：槽间恒等】【本资产特有（Verified [1][3] 簇生带取档）】 */
  flowersPerNode: number;
  /** 总状段 t 域下限（沿葶轴弧长——葶上部总状段：典型葶 ~0.55m × 35% ≈
   *  19cm 总状轴 ⊂ 8 花位 × ~2-4cm 节距带；苞节位序挂点域；「顶端具总状
   *  花序」[2][4] + P1 花沿葶上部读向）。【本资产特有（顶部定性 Verified
   *  [2][4]+P1 × 段长工程换算 Inferred）】 */
  racemeSegmentTMin: number;
  /** 总状段 t 域跨度（0.65-1.00——葶上部段）。【同上】 */
  racemeSegmentTSpan: number;
  /** 外苞片长域下限（米，min + rng×span——「外苞片卵形或披针形，长2.5-7
   *  厘米」FRPS [1] ＝ "outer one ovate or lanceolate, 2.5-7 × 1-1.5 cm"
   *  FOC [3] 双源 → 0.025-0.070；**族内最大苞片**——蕾期近叶尺度绿件〔vs
   *  鸢尾 5-7.5cm 同量级 ∥ 萱草鳞状 ∥ 麦冬 7-8mm〕；**外苞卡 = 花位 1:1
   *  建账**〔每花 2 苞之外苞 1 卡/花——内苞片很小亚像素不建模，裁定 4〕）。
   *  【本资产特有（Verified [1][3] 双源全带）】 */
  bractLengthMin: number;
  /** 外苞片长域跨度（米——0.025-0.070 全带直配）。【本资产特有（同上）】 */
  bractLengthSpan: number;
  /** 外苞片宽域下限（米——「宽1-1.5厘米」[1][3] → 0.010-0.015 直配）。
   *  【本资产特有（Verified [1][3]）】 */
  bractWidthMin: number;
  /** 外苞片宽域跨度（米）。【本资产特有（同上）】 */
  bractWidthSpan: number;
  /** 花被全长域下限（米，min + rng×span——「长10-13厘米」FRPS [1] ＝
   *  "Perianth white, funnelform, 10-13 cm" FOC [3] 志书双源主锚 →
   *  0.100-0.130；朵级真比例第九例尺度锚〔10-13cm ⊂ iris 10 同档上端+
   *  单朵卡心锚定 014.10R + fat 补偿——裁定 3〕；NC State 3-6 in 园艺宽
   *  带互证、"up to 3-4 in" 窄端分置记档）。【本资产特有（Verified
   *  [1][3] 双源；口径分置记档 [7]）】 */
  perianthLengthMin: number;
  /** 花被全长域跨度（米——0.100-0.130 志书带直配）。【本资产特有（同上）】 */
  perianthLengthSpan: number;
  /** 花被管长域下限（米，min + rng×span——**Spec Unknown① 工程推定**：
   *  结构句「下半部窄管状，上半部近钟状」[2] ＝ "tubular abruptly
   *  bell-shaped apically" [7]——管 = 花下半部 ≈ 全长 40-55%〔裁定 3 推定
   *  带 40-60% 中段〕+ 雄蕊贴生段 15-20mm [1][3] 管下段尺度锚互证 →
   *  0.048-0.060；**长管骤扩钟式新式第十三式候选的管段主锚**——管段显著
   *  更长 vs hem 管基 2-3cm/9-12cm 全长的差分位一）。【本资产特有（结构
   *  Verified [2][4][7] / 管长 Unknown 工程推定——三标注 = 工程设定无
   *  现实基准（结构句比例推定）+ 贴生段锚互证）】 */
  perianthTubeLengthMin: number;
  /** 花被管长域跨度（米——0.048-0.060 ⊂ 全长 40-55% 推定带）。【同上】 */
  perianthTubeLengthSpan: number;
  /** 骤扩钟口展幅主锚（米——钟状部分上端 6 裂合生 [2][4] 的口展开幅；无
   *  直径直句 → **工程推定 ≈ 全长 50%**〔骤扩钟状横向展幅的结构推定档〕
   *  → 0.058；朵级全展钟口姿态的尺度锚——拆层归 3a/3b）。【本资产特有
   *  （工程设定无现实基准——骤扩钟结构句 [2][4][7] 推定档）】 */
  flowerDiameter: number;
  /** 花轴俯角（度——**平展-外斜主读向的姿态位**：志书「常平展」[2] 直句 +
   *  D38 终审 P1 双问「外斜下垂 30-70° below horizontal」两问一致——张力
   *  消费取斜展-平展域〔Spec 张力记档裁定：非上向直立〕→ 工程档 35° below
   *  horizontal（并域 20-50 中位）；花位自苞节位的姿态偏移基）。【本资产
   *  特有（平展 Verified [2] + 外斜双问 Verified P1 / 绝对角工程档）】 */
  flowerPitchDeg: number;
  /** 花梗长（米——「花梗长约1厘米」FRPS [1] ＝ "pedicel ca. 1 cm" FOC
   *  [3] 双源——短梗近葶贴生上位）。【本资产特有（Verified [1][3]）】 */
  pedicelLength: number;
  /** 苞片状茎生叶尺度乘子（茎生叶卡 = 基生叶卡 × 本值——「常生有1-3枚
   *  苞片状叶」[2][4] "bractlike" 小型叶工程档；iris caulineLeafScale 0.55
   *  同位差分——苞片状更强缩减端）。【本资产特有（存在性 Verified [2][4] /
   *  绝对值工程设定无现实基准）】 */
  caulineLeafScale: number;
  /** 夜开盛花同刻开朵人口（株级统计态——单花持续 1-2 天夜开昼合的工程位：
   *  40 花位经确定性 hash（seed × 花位）人口门取 20 位为开相、余为蕾相，
   *  开/蕾二态 = 卡内容路由**不消费 rng 流**〔模块头设计④〕；**hem 6/42
   *  低比端的寿命长高比端对位**——单花 1-2 天长于 hem 单花一日 ⇒ 同刻开
   *  比率高（夜开傍晚-夜间多数可读 + 蕾序并存；P1 盛花帧白花多数显读互
   *  证）；昼合萎蔫态不建模〔单帧夜开盛花态承诺〕）。【结构计数类：槽间
   *  恒等】【本资产特有（夜开昼合定性 Verified [7][8] + 人口带工程裁定
   *  ——Spec 无同刻直句 Unknown 工程档）】 */
  bloomOpenCount: number;
}

/** 花葶着花器官参数（着花公式：苞节 4 × 每节 2 花簇生 = **8 花位/葶** ⊂
 * 「几朵至十几朵」中带〔P1 单葶 5-8 弱读上端贴齐〕× 葶 5 = 40 花位/丛簇
 * ——模块头拓扑摘要的账目基；外苞卡 = 花位 1:1（每花 2 苞之外苞建账——
 * 内苞亚像素不建模）；夜开盛花人口 20/40 开。 */
export const HOSTA_SCAPE_FLOWER_PARAMS: HostaScapeFlowerParams = {
  racemeNodeCount: 4,
  flowersPerNode: 2,
  racemeSegmentTMin: 0.65,
  racemeSegmentTSpan: 0.35,
  bractLengthMin: 0.025,
  bractLengthSpan: 0.045,
  bractWidthMin: 0.01,
  bractWidthSpan: 0.005,
  perianthLengthMin: 0.1,
  perianthLengthSpan: 0.03,
  perianthTubeLengthMin: 0.048,
  perianthTubeLengthSpan: 0.012,
  flowerDiameter: 0.058,
  flowerPitchDeg: 35,
  pedicelLength: 0.01,
  caulineLeafScale: 0.45,
  bloomOpenCount: 20,
};

/**
 * 玉簪 preset 色锚冻结表（**三处同源色锚对账导出——单源**：3b 材质配方
 * （叶亮绿-莱姆绿光泽 + 花葶绿 + 大型绿苞 + 白花长管骤扩钟〔**014.10R 白
 * 短波吸收修 herb 首个强制消费**——白花卡 day IBL 冷白缺陷修直接适用〕）/
 * 3c CROWN_PRESETS 双行（crownBlossom 白花键第二例 + crownFoliage）/ 注册面
 * meta swatch 全部从本导出 import 消费，注册面零手写十六进制**
 * 〔MICROMALUS_PRESET_COLOR_ANCHORS DAG 先例 + iris 十键 / hem 十一键 /
 * oph 六键表结构——**本 Step 键集提案（6 键——叶/葶/苞/白花四器官色 + 冠
 * 双行；白花单键：长管骤扩钟二段同相白，喉部色层无直句不设键；雄蕊内藏
 * 不建模无蕊色键——观花白系资产的键面裁减位），3b/3c 派遣简报冻结命名与
 * 键；实测涌现需回调时报回主代理对账后改**〕。数值依据 Spec §消费摘要 +
 * §5.1 叶面 + §5.2 花色相（叶亮绿-莱姆绿四源+照片 / 白花纯白四源 + waxy
 * white / 葶苞绿 Inferred 工程档）。
 */
export interface HostaPresetColorAnchors {
  /** 叶亮绿-莱姆绿锚 #9dbe50（default/foliage 共用宽叶丛底色——"lime-green
   *  foliage" NC State [7] + "bright green-yellow" + "fresh lime green"
   *  Clemson [8] + green FOC [3] + 照片 P1/P3 medium yellowish-green 双读
   *  ——**本种口径 = 亮绿-莱姆绿（黄绿亮端）光泽调**〔vs 麦冬荫生深绿 ∥
   *  萱草亮绿——族内黄绿亮端；蓝绿/黄叶/花叶品种域外〕；(157,190,80)——
   *  G−R = 33 绿主相 + **R−B = 77 族内最黄尾** + **luma ≈168 族内最亮叶绿**。
   *  **与 iris #7a9a48（R−B=50 黄绿）五重互异校验**：①更亮（luma 168 vs
   *  iris ≈135——"bright" 直句的 RGB 侧）②更黄绿谱（R−B 77 vs 50——黄绿
   *  尾族内最深）③vs hem 亮绿 0x58a24c（R−B=12/G=162——黄尾差 65、亮度同
   *  档相轴异）④vs oph 深绿 0x2c5132（R−B=−6/luma≈71——亮暗两端数量级
   *  差）⑤vs 族外同绿对列 micromalus（R−B=29）/ lagerstroemia（R−B=8）/
   *  nandina（R−B=−32 蓝绿端）逐位不撞——本锚 = 族内「最亮 + 最黄」双端
   *  叶绿；光泽面（glossy）与两面性归 3b） */
  leaf: number;
  /** 花葶绿 #6e983e（**皮语言组不设裁定的材质侧落位**——葶无色直句
   *  〔FRPS/FOC〕，照片 thin upright green stalks P1/P2 双读 Inferred →
   *  工程档；(110,152,62) 略深于叶锚的莱姆绿同调——高出葶管材质色单源键
   *  防 3b 手写） */
  scape: number;
  /** 大型绿苞 #a8c866（「外苞片卵形或披针形」[1][3] **近叶色大型绿苞**
   *  ——蕾期近叶尺度绿件〔裁定 4〕；(168,200,102) R−B=66 = 叶锚的提亮
   *  一档同黄绿相〔iris/hem/oph bract 同构派生〕；3b 外苞卡域色） */
  bract: number;
  /** 花白 #f7f6f2（**花色主锚 = 白花身份轴 herb 族首例**——「白色」FRPS
   *  [1] ＝ white FOC [3] ＝ White NC State [7] ＝ large and white
   *  Clemson [8] 纯白四源 + "waxy white blooms" [7] 蜡质白直句——**沿
   *  gardenia 014.10 白系口径**（纯白 waxy white 端）；(247,246,242) 近
   *  纯白微暖——**白短波吸收修（014.10R）herb 首个强制消费锚**〔白花卡
   *  day IBL 冷白缺陷修 + 白花读向三重护栏——裁定 2 承接〕；vs iris
   *  crestWhite #f4f1ea 为不同器官位（冠饰点缀 vs 花被主体）非同绿对问
   *  题；default 花卡长管骤扩钟主体色〔3b aLeafRand 统计谱消费——同花
   *  深浅双谱〕） */
  flowerWhite: number;
  /** 夜开盛花远距混相冠色 #bdd28a（crownBlossom——**白花高出层 + 亮绿宽
   *  叶丛混相：flowerWhite ×0.36 + leaf ×0.64 派生**（盛花窗 8-10 月株级
   *  统计态——40 花位 20 开白花 on 高出葶阵〔葶 0.85-1.00 × h 高出层独占
   *  包络上半〕+ 亮绿宽叶基座的花盖度高位读向）→ (189,210,138)——灰绿白
   *  混相远读〔亮度主导信号窗——暗背景林下白花高出层 = 远中距最强识别特
   *  征，Spec §7〕；**crownBlossom 白花键第二例**（gardenia 首例后首个
   *  消费者）登账承载行〔键级计数对账归 3c 实数回填〕；3c CROWN_PRESETS
   *  default 行消费面，材质 GLSL 零消费） */
  crownBlossom: number;
  /** 纯叶远距冠色 #add158（crownFoliage——foliage 卡生长季亮绿宽叶丛远距
   *  读向端 (173,209,88)——叶莱姆绿锚的远距提亮派生〔G−R = 36 绿主相 +
   *  R−B = 85 族内最黄尾 + luma ≈184 族内最亮冠色〕；3c CROWN_PRESETS
   *  foliage 行消费面——双卡 default 夜开盛花 ∥ foliage 纯叶的冠色双行
   *  需求〔nerium/iris/hem/oph 同构〕；**族内同绿对教训锁：≠ iris
   *  crownFoliage 0x8baf54（R−B=55 黄绿端）/ ≠ hemerocallis 0x65ba57
   *  （R−B=14 亮绿端）/ ≠ ophiopogon 0x428046（R−B=−4 中性绿）/ ≠ rosa
   *  #40704a / ≠ cercis #517548 / ≠ gardenia #5c7f4b / ≠ syringa
   *  crownLeaf #3c765f / ≠ osmanthus crownLeaf #496b4b / ≠ nerium
   *  #377b4d / ≠ camellia #3a5f4c / ≠ rhododendron #417050 逐位**〔既有
   *  冠色绿全列核验——最亮最黄双端〕；**落叶宿根——foliage 行非全年
   *  有效**〔冬季枯相记档，vs 鸢尾/麦冬常绿〕） */
  crownFoliage: number;
}

/** 玉簪 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a
 *  swatch / 3c 冠色行全部经本表；键集 = 叶/葶/苞/白花四器官色 + 冠双行共
 *  **6 键**〔iris 十键 / hem 十一键 / oph 六键组织的**观花白系资产裁减位**
 *  ——白花单键（二段同相白）+ 无蕊色键（雄蕊内藏不建模）；**本 Step 提案
 *  键集，3b/3c 派遣简报冻结**〕） */
export const HOSTA_PRESET_COLOR_ANCHORS: HostaPresetColorAnchors = {
  leaf: 0x9dbe50,
  scape: 0x6e983e,
  bract: 0xa8c866,
  flowerWhite: 0xf7f6f2,
  crownBlossom: 0xbdd28a,
  crownFoliage: 0xadd158,
};

/**
 * slot-0 标准组合初值（锚点形态）：**林下荫生中龄中丛夜开盛花个体**——整株
 * 高锚 **≈0.59m**（全典型带 0.40-0.80m 含葶〔裁定 5——叶丛 30-60 [7]+P3 ×
 * 葶 40-80 高出 1.5-2.5 [1][3]+P1/P2 的整株涌现带〕中位段）、**少叶大丛
 * 宽卵心形叶基座 + 高出葶阵白花层**（fan 4 × 叶 4 = 16 真比例宽卵心形
 * 大叶卡拱曲外弯放射 + 葶 5 × 8 花位 = 40 花位〔夜开人口 20 开〕白花长管
 * 骤扩钟外斜平展 + 大型绿苞——族内最疏端丛簇单元）、宽展 84-114° 放射扇
 * × 长柄中强拱 0.60。结构计数类（fanCount / fanLeafCount / scape 全组
 * 计数）与叶身份类（叶长宽比域）全槽恒等；槽差异全部落连续形态参数。
 */
export const HOSTA_SLOT0_PROFILE: HerbShapeProfile = {
  // ── 丛簇体量与包络 ──
  /** 逐槽体量域 [min, span]：slot-0 锚 **0.50-0.68m**（全典型带 0.40-0.80
   *  中位段——林下中龄中丛盛花档；全槽 ⊆ [0.40, 0.80]：下界 0.40 带界贴边
   *  〔slot-1〕/ 上端 0.80 = 志书葶带上界贴边〔slot-2〕；>0.80m 端域外记
   *  档）；域语义 = 丛簇整株包络高（含葶顶——**高出型下葶顶即包络顶**，
   *  scape 0.85-1.00 × h 语义自洽〔裁定 4〕；涌现葶 0.34-0.80 ⊂ 志书葶带
   *  40-80cm [1][3]——下端 0.34 微低 40 属极端配对记档）。**同源风动树高
   *  锚**：3b 材质摆幅归一直读本域涌现值（草本三档——大而薄心形叶 + 高葶
   *  受风面积族内最大候选，裁定 7 风动三档 3b 定档）。【体量域机制 =
   *  家族共性；域锚 = 本资产特有（叶丛园艺带 [7] + 葶志书带 [1][3] + 高出
   *  比 P1/P2 共构整株带工程映射）】 */
  heightDomain: [0.5, 0.18],
  /** 丛簇宽 / 整株高。**宽叶丛相主锚**（消费丛幅口径 = **中丛端 0.45-0.75m
   *  工程带**〔裁定 5——NC State Dimensions W 3-4 ft 成熟大丛 0.9-1.2m 为
   *  多年足迹端域外记档，散布间距 30-90cm Clemson [8] 直句归散布面记档〕；
   *  w/h 工程带 **0.6-1.2**（叶丛宽>高为真实形态——成熟端 0.9-1.2m/丛高
   *  0.3-0.6 [7]；**越族带 recorded-band 候选已预授权**——foliage 卡叶丛
   *  only bbox 预判越族带上界 1.235，hem foliage 先例同型，模块头 LOD 节
   *  记档）→ slot-0 = **0.90**（0.45-0.61m 涌现丛幅 ⊂ 中丛带中位）；**不
   *  动几何只进包络读向**（物理冠幅涌现由 fanBaseRadius + fanSpread +
   *  fanArch + 叶长外伸共构——探针核涌现 w/h 对本值，越带即回调物理轴不
   *  动本设计位）。【机制 = 家族共性；值 = 本资产特有（中丛幅带 Verified
   *  [7]+P1/P3 分置记档工程映射）】 */
  clumpWidthRatio: 0.9,
  /** 丛簇不对称（fan 方位抖动幅度缩放）。0.30 = 工程中位（沿族带——iris/
   *  hem/oph 同值；根状茎丛簇 fan 间方位散布的规整度；槽 7 覆写抬升）。
   *  【机制 = 家族共性；幅度 = 工程设定无现实基准】 */
  clumpAsymmetry: 0.3,

  // ── fan 构件与基生叶卡 ──
  /** 丛簇 fan 数。Spec 叶数带 10-20/丛（志书 numerous 定性无直句——照片
   *  双读 P1 12-20 / P3 10-14 Inferred 主锚）→ **工程定档 4**（fan 4 ×
   *  叶 4 = 16 ⊂ 10-20 带中位——Step 1 裁定 5 **少叶大丛族内最疏端**：
   *  族内卡数谱 35〔iris〕/63〔hem〕/80〔oph〕/16〔hosta〕第四点下探，
   *  vs 麦冬 80 最密端对极；spiral 叶序 = fan 语义广义消费沿承〔基生叶簇
   *  构件〕，叶序实现差异记档归 3a〔裁定 1〕）。【结构计数类：槽间恒等】；
   *  【fan 数机制 = 家族共性；值 = 工程设定（叶数照片带 Inferred 主锚 +
   *  预算位取档依据记档）】 */
  fanCount: 4,
  /** fan 内叶数（单 fan 宽卵心形大叶卡位——spiral 基生叶簇的卡位拓扑）。
   *  志书无直句（Step 1 裁定 5 少叶端 fan 3-4 叶带）→ **工程定档 4** 中位
   *  （4 × 4 = 16 ⊂ 照片带；单 fan = 丛心一个螺旋方位的少叶大叶簇）。
   *  【结构计数类：槽间恒等】【工程设定——fan 采样计划位（照片带 + 预算
   *  折衷）】 */
  fanLeafCount: 4,
  /** fan 扇形展开角域下限（度——fan 平面内总展开角）。方向 = 宽卵大叶自
   *  丛心**拱曲外弯放射**（照片 P1/P3 双读从丛心放射 + 长柄四面展开）→
   *  **工程定档 84°** 下限（**宽展放射带**——比剑形 fan 更宽展：vs 鸢尾
   *  72-98 开展剑扇 ∥ 萱草 76-104 喷泉宽扇——hosta 宽卵大叶放射展开角族
   *  内最宽端带起点；探针回调）。【机制 = 家族共性；值 = 工程设定（方向
   *  Verified P1/P3 + Spec §4 拱曲外弯放射定性 / 绝对值工程）】 */
  fanSpreadMin: 84,
  /** fan 展开角域跨度（84-114° 域——fan 间展开散布：聚拢 ↔ 宽展个体谱；
   *  全槽域 66-124 = 族内最宽端带〔vs iris 58-118 / hem 58-120 / oph
   *  22-80〕）。【同上】 */
  fanSpreadSpan: 30,
  /** fan 外弯拱曲率（**长柄大叶中强拱带**——柄 20-40cm 显式长柄 + 宽卵叶
   *  拱曲外弯〔照片叶拱外弯 P1/P3 + Spec 材质相「长柄二段弯拱曲线」锚〕
   *  → **0.60**（中强拱中位；**vs 鸢尾 0.38 外弯拱 ∥ 萱草 0.82 强下弯拱
   *  垂：谱系中段带〔全槽 0.48-0.70〕与两端不重叠**——柄叶二段折减的
   *  几何自洽主载体〔模块头几何自洽节：拱曲折减后丛高 ≈ 0.45-0.60 × h ⊂
   *  叶丛带 30-60cm〕；与 fanSpread 展开侧两段共构 fan 姿态语言）。
   *  【机制 = 家族共性；值 = 本资产特有（方向 Verified P1/P3+材质相锚 /
   *  幅度工程中强档）】 */
  fanArch: 0.6,
  /** fan 基盘散布半径 / 整株高（fan 发射点自根状茎基盘圆域的散布半径——
   *  丛簇基收聚 ↔ 散开的谱系载体）。**工程换算 0.32**（中丛半宽 ~0.27m
   *  〔0.90 × 0.60 / 2〕× 发射域 ~72% ≈ 0.19m / 0.60m——fan 发射点分布
   *  域；涌现冠幅对 clumpWidthRatio 探针核对〔中丛幅 0.45-0.75 工程带
   *  [7]+P1/P3 换算〕）。【机制 = 家族共性；值 = 本资产特有（中丛幅带
   *  Verified 分置记档工程换算）】 */
  fanBaseRadius: 0.32,
  /** 叶卡宽域下限（**宽 / 整株高** 比率——真比例 1:1 宽卵心形叶卡
   *  allometric 定比；**从真叶宽 8-16cm〔志书双源 [1][3]——族内最宽叶片〕
   *  / 0.4-0.8 起步校准**〔派遣句〕）。0.16-0.21 × h → 涌现宽 slot-0
   *  （h 0.50-0.68）8.0-14.3cm ⊂ **真叶宽 8-16cm 主窗**（中段直配）；
   *  全槽极端配对（h 0.40 下端 6.4-8.4 微低 8 下界 / h 0.80 上端 12.8-16.8
   *  微超 16 上界）属域内现实记档——同 iris/oph 口径；fan 尺度差异轴主
   *  载体（槽 3/4 覆写——叶:花层比例轴的 fan 尺度侧）。【机制 = 家族
   *  共性；值 = 本资产特有（真叶域 Verified [1][3] × allometric 映射）】 */
  leafWidthRatioMin: 0.16,
  /** 叶卡宽域跨度（比率域宽——fan 间叶幅散布）。【同上】 */
  leafWidthRatioSpan: 0.05,
  /** 叶卡长宽比域下限（叶片长 = 宽 × 长宽比涌现——**宽卵心形叶身份域**：
   *  Spec aspect 数学域 0.9-3.1 的**典型带 1.2-2.0**〔中值 19/12 ≈ 1.6——
   *  14-25 × 8-16 配对推断 Inferred [1][3]〕——**族内首个近等长宽宽叶
   *  端**：vs 鸢尾剑形 12.5-15.0 ∥ 萱草带状 26-36 ∥ 麦冬细线 100-120
   *  （Baseline Diff aspect 四档第四点——三个数量级谱补全宽端）；本域
   *  语义 = **叶片段**长宽比（柄段配比 = HOSTA_FAN_LEAF_PARAMS 卡内组
   *  ——裁定 1 柄叶二段进卡内两域）；卡内心形基内凹/近渐尖端/弧形平行
   *  脉/微波缘归 3b SDF 内部不进本域）。【叶身份：槽间恒等】【长宽比域
   *  类 = 家族共性；值 = 本资产特有（真叶长/宽独立域配对推断 [1][3]——
   *  aspect 由长宽数值推导 Inferred）】 */
  leafAspectMin: 1.2,
  /** 叶卡长宽比域跨度（1.2-2.0——宽卵心形典型带直配）。【叶身份：槽间
   *  恒等】【同上】 */
  leafAspectSpan: 0.8,

  /** 花葶构件（3a 消费——高出葶阵竖线层 + 着花公式结构基；苞片/花器官
   *  尺寸 = HOSTA_SCAPE_FLOWER_PARAMS 资产私有组）。 */
  scape: {
    /** 丛簇花葶数。志书无整株葶数直句（P1 单丛 4-6 葶弱读——D38 终审
     *  记档）→ **工程定档 5** ⊂ 4-6 带中位（Step 1 裁定 4 工程定档带 +
     *  着花账目位〔5 葶 × 8 花位 = 40 花位，模块头〕）。【结构计数类：
     *  槽间恒等】；【葶数机制 = 家族共性；值 = 工程设定（P1 弱读带 +
     *  账目位依据记档——Spec 无直句 Unknown 工程定档）】 */
    scapeCount: 5,
    /** 花葶高度比率域下限（高 / 整株高——**高出型谱位第二数据点**：「花
     *  葶高40-80厘米」FRPS [1] ＝ "Scape 40-80 cm" FOC [3] 志书双源 +
     *  "scapes up to 30 inches" NC State [7] + 显著高出叶丛 1.5-2.5×
     *  （照片 P1 双读 1.5-2 / P2 双读 1.5-2.5 + 域内比 40-80/30-60——
     *  Spec Inferred）→ **0.85-1.00 × h 同型 hem**（葶恒为最高构件，
     *  葶顶 = 整株包络顶——heightDomain 含葶语义下高出型恒高比率；涌现
     *  0.34-0.80m ⊂ 志书葶带 40-80cm，下端微低属极端配对记档；高出比
     *  由拱曲折减丛高 ~0.45-0.60 × h 与葶高共构——vs hem 1.3-2.0 的更
     *  极端端记档〔裁定 4〕；vs 鸢尾近等高 [0.68, 1.02] ∥ 麦冬低出
     *  [0.30, 0.80]——herb 契约 scapeHeight 族内谱位高出型第二例承重）。
     *  【机制 = 家族共性；值 = 本资产特有（高出三源 Verified [1][3][7]
     *  +P1/P2 工程映射）】 */
    scapeHeightMin: 0.85,
    /** 花葶高度比率域跨度（0.85-1.00——高出型全域带内散布；恒不破「葶恒
     *  最高」谱位语义）。【同上】 */
    scapeHeightSpan: 0.15,
    /** 花葶径 / 整株高（葶管圆截面半径比——细圆截面显著细于宽卵叶的竖线-
     *  叶面对比载体；葶径无直句〔细圆无翼弱读 P1/P2——翼 Unknown③ 不承
     *  重〕→ **工程定档 0.0035** ≈ 2.8-5.6mm 径 across h 0.40-0.80
     *  〔iris 5.5mm / hem 6.7mm 同量级细圆档——高葶细管〕）。【机制 =
     *  家族共性；值 = 工程设定（细圆截面定性 Verified P1/P2 + 比例工程
     *  档）】 */
    scapeRadiusRatio: 0.0035,
    /** 每葶短侧枝数。**0 = 纯总状单轴**（「顶端具总状花序」FRPS 属级 [2]
     *  ＝ "Inflorescence a terminal raceme" FOC 属级 [4] ＝ Raceme NC
     *  State [7]——花直接着生葶轴单生或 2-3 簇生，无侧枝位；**oph 同判
     *  零值第二例**〔branchT = [] 同空、D15 空组同构〕——裁定 4）。【结
     *  构计数类：槽间恒等】【机制 = 家族共性；值 = 本资产特有（总状结构
     *  三源 Verified [2][4][7] 消费裁定）】 */
    branchCount: 0,
    /** 短侧枝挂点 t 序列（长度 = branchCount = 0——空数组，零值谱位的数组
     *  侧同空）。【结构计数类：槽间恒等】【工程设定——采样计划位（空）】 */
    branchT: [],
    /** 每葶茎生叶数。**茎生叶回归 = 2**（「花葶从叶丛中央抽出，**常生有
     *  1-3枚苞片状叶**，顶端具总状花序」FRPS 属级 [2] ＝ "usually with a
     *  few bractlike cauline leaves" FOC 属级 [4] 直句——**葶上苞片状叶
     *  属级直句承重**；工程取 1-3 带中位 2；**vs hem/oph 双零裸葶——谱
     *  位回填 iris 1-2 端的 1-3 域**〔裁定 4——caulineLeafCount 族内谱
     *  位三例全谱：iris 1-2 ∥ hem 0 ∥ oph 0 ∥ hosta 1-3〕）。【结构
     *  计数类：槽间恒等】【机制 = 家族共性；值 = 本资产特有（属级直句
     *  Verified [2][4] 带内取档）】 */
    caulineLeafCount: 2,
    /** 茎生叶挂点 t 序列（沿葶轴弧长——**葶上部总状段〔t 0.65-1.00〕下方
     *  域**采样计划：0.46/0.60 苞片状叶居葶上部、总状轴下方〔「花葶……
     *  常生有1-3枚苞片状叶，顶端具总状花序」的位序读向——侧生叶位居顶
     *  部花序之下；长度 = caulineLeafCount = 2〕）。【结构计数类：槽间
     *  恒等】【工程设定——采样计划位（上部域定性 Verified [2][4] + 分布
     *  工程）】 */
    caulineLeafT: [0.46, 0.6],
    /** 葶管径向分段。**工程定档 5**（细管近景圆度档——**从 hem 高葶圆度
     *  带起步**〔0.34-0.80m 葶长级与萱草 0.9-1.13m 同档密度——高葶近景
     *  可见性高于 oph 短葶 radial 4；iris radial 5 同档〕）。【结构计数
     *  类：槽间恒等】【工程设定（面数档）】 */
    radial: 5,
    /** 葶管环段数。**工程定档 5**（0.34-0.80m 直立细圆单轴的轴向分段——
     *  与高葶长级匹配〔hem segs 5 同档；vs iris 0.26-0.40 segs 4 / oph
     *  短葶 segs 3〕——**从 hem 高葶带起步**）。【结构计数类：槽间恒等】
     *  【工程设定（面数档）】 */
    segs: 5,
  },
};

/**
 * slot-1 小体量端组合（**本资产体量档差异轴下段**）：**年轻/新栽中丛
 * ≈0.46m**（全典型带 [0.40, 0.80] 下段——新栽个体/幼龄根状茎初扩展丛
 * 〔照片 P3 中丛端 25-40 叶丛 + 初葶语境〕；域 [0.40, 0.52] ⊆ 全典型带
 * 〔下界 0.40 = 带界贴边〕）。组合：体量域下移 + 冠幅比抬（0.98 幼丛相对
 * 宽——宽叶丛相小体量端）+ 基盘微收（0.30 幼龄 fan 聚拢）+ 外拱收（0.54
 * 幼叶直立性略强）+ 展开角微收（78-106°）。其余贴标准（小体量 = 尺度维
 * 差异非形态维——fan/葶结构计数恒等）。
 */
const HOSTA_SLOT1_PROFILE: HerbShapeProfile = {
  ...HOSTA_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈0.46m（全典型带下段；下界 0.40 = 带界贴边）。
   *  【本资产特有（栽培丛体量域槽内展开）】 */
  heightDomain: [0.4, 0.12],
  clumpWidthRatio: 0.98,
  fanSpreadMin: 78,
  fanSpreadSpan: 28,
  fanArch: 0.54,
  fanBaseRadius: 0.3,
};

/**
 * slot-2 大体量端组合（体量档差异轴上段）：**成熟盛花大丛 ≈0.72m**（全典
 * 型带上段——志书葶带上端 80cm 个体 + NC State Dimensions 上端语境；域
 * [0.64, 0.80] ⊆ [0.40, 0.80]——上界 0.80 = 志书葶带上界贴边〔>0.80 域外
 * 记档〕）。组合：体量域上移 + 冠幅比收（0.78 大丛高葶主导纵向——宽叶
 * 丛相带内下段）+ 基盘放（0.35 多代根状茎 fan 散布）+ 外拱放（0.68 长叶
 * 重拱）+ 展开角放（90-122° 成熟宽展）。
 */
const HOSTA_SLOT2_PROFILE: HerbShapeProfile = {
  ...HOSTA_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈0.72m（全典型带上段——上界 0.80 = 志书葶带上界贴
   *  边；>0.80m 端域外记档）。【本资产特有（栽培丛体量域槽内展开）】 */
  heightDomain: [0.64, 0.16],
  clumpWidthRatio: 0.78,
  fanSpreadMin: 90,
  fanSpreadSpan: 32,
  fanArch: 0.68,
  fanBaseRadius: 0.35,
};

/**
 * slot-3 叶盛端组合（**叶:花层比例轴叶盛端**——fan 尺度大 + 葶比低）：
 * **营养生长盛个体**（叶大葶相对低——林下荫生营养相〔NC State deep to
 * partial shade 荫生端 + Mounding 叶量主导读向，Inferred〕）。组合：叶宽
 * 比域上移（0.175-0.220——fan 尺度相对大 = 本资产 fan 尺度差异轴载体，
 * 涌现宽 ⊂ 真叶宽主窗上段）+ 冠幅比放（1.02 叶量宽展——宽叶丛相带内上
 * 段）+ 外拱放（0.68 大叶重拱）。**葶比域下压不破高出型语义**（0.85-
 * 0.92——葶仍恒为最高构件，仅高出幅度谱内下移）。
 */
const HOSTA_SLOT3_PROFILE: HerbShapeProfile = {
  ...HOSTA_SLOT0_PROFILE,
  leafWidthRatioMin: 0.175,
  leafWidthRatioSpan: 0.045,
  clumpWidthRatio: 1.02,
  fanArch: 0.68,
  scape: {
    ...HOSTA_SLOT0_PROFILE.scape,
    /** 葶高域：叶盛端下压（营养生长相——高出幅度谱内弱端；涌现 0.85-0.92 ×
     *  h；**恒不破葶恒最高语义**——拱折丛高 ~0.5 × h 远低于葶）。【本资产
     *  特有（荫生营养相读向 Inferred 工程映射）】 */
    scapeHeightMin: 0.85,
    scapeHeightSpan: 0.07,
  },
};

/**
 * slot-4 葶盛端组合（叶:花层比例轴葶盛端——fan 尺度小 + 葶比高）：**盛葶
 * 显花个体**（葶阵高出强端 + 白花层显读相——照片 P1/P2 高出 1.5-2.5× 强
 * 端读向：高葶白花层主导的竖线读向，Inferred）。组合：叶宽比域下移
 * （0.145-0.190——fan 相对小）+ 葶高域抬满（0.93-1.00——葶顶即包络顶的
 * 谱位上端）+ 冠幅比收（0.80 葶线主导的相对窄丛）+ 展开角微收（76-102°
 * 叶束让位葶线）+ 基盘收（0.29）。
 */
const HOSTA_SLOT4_PROFILE: HerbShapeProfile = {
  ...HOSTA_SLOT0_PROFILE,
  leafWidthRatioMin: 0.145,
  leafWidthRatioSpan: 0.045,
  clumpWidthRatio: 0.8,
  fanSpreadMin: 76,
  fanSpreadSpan: 26,
  fanBaseRadius: 0.29,
  scape: {
    ...HOSTA_SLOT0_PROFILE.scape,
    /** 葶高域：葶盛端抬满（0.93-1.00——葶顶即整株包络顶；涌现葶 ≈ h，
     *  P1/P2 高出 1.5-2.5× 强端读向的上端工程映射）。【本资产特有（照片
     *  高出强端 Inferred 工程映射）】 */
    scapeHeightMin: 0.93,
    scapeHeightSpan: 0.07,
  },
};

/**
 * slot-5 疏朗端组合（**疏密轴疏端**）：**开散宽丛个体**（fan 展开宽 + 基
 * 盘散布大——丛内透光疏朗读向；受光开展放射谱〔Inferred——Spreading
 * Habit [7] 开展端〕）。组合：展开角上移（96-124° 最宽放射扇）+ 基盘放
 * （0.38 散布）+ 外拱顶（0.70——本资产谱内最强长柄拱）+ 冠幅比顶（1.12
 * ——本资产宽叶丛工程带 0.6-1.2 上段）+ 丛形微散（asymmetry 0.34）。
 */
const HOSTA_SLOT5_PROFILE: HerbShapeProfile = {
  ...HOSTA_SLOT0_PROFILE,
  clumpWidthRatio: 1.12,
  clumpAsymmetry: 0.34,
  fanSpreadMin: 96,
  fanSpreadSpan: 28,
  fanArch: 0.7,
  fanBaseRadius: 0.38,
};

/**
 * slot-6 密聚端组合（疏密轴密端）：**密聚丘丛**（fan 展开窄 + 基盘紧聚
 * ——Mounding/Dense 密簇丘状 [7] 的密列端读向〔Inferred〕）。组合：展开
 * 角下压（66-90° 窄扇）+ 基盘收（0.27 紧聚）+ 外拱收（0.48——本资产谱
 * 内最弱拱〔仍属中强拱带，vs iris 0.38 谱内最弱端〕）+ 冠幅比收（0.68
 * ——工程带 0.6-1.2 下段）+ 丛形规整（asymmetry 0.26）。
 */
const HOSTA_SLOT6_PROFILE: HerbShapeProfile = {
  ...HOSTA_SLOT0_PROFILE,
  clumpWidthRatio: 0.68,
  clumpAsymmetry: 0.26,
  fanSpreadMin: 66,
  fanSpreadSpan: 24,
  fanArch: 0.48,
  fanBaseRadius: 0.27,
};

/**
 * slot-7 组合槽（**大体量 × 疏朗**——成熟开散大丛）：**成熟开散大丛
 * ≈0.66m**（全典型带中上段 × 疏端的多维组合〔P1 半野生林缘成熟丛带的个体
 * 内读向——域 [0.56, 0.76] ⊆ [0.40, 0.80]〕）。组合：体量域中上段 +
 * 展开角放（92-122°）+ 基盘放（0.37）+ 外拱放（0.68）+ 冠幅比高（1.08
 * 开散宽丛——成熟端丛幅相）+ 丛形偏侧（asymmetry 0.36——林缘/步道偏侧
 * 展丛读向〔walkways/borders 应用位 [7][8] + P1 林缘语境〕）。
 */
const HOSTA_SLOT7_PROFILE: HerbShapeProfile = {
  ...HOSTA_SLOT0_PROFILE,
  /** 体量域：组合槽中上段 ≈0.66m（成熟开散丛——P1 林缘带个体；域 ⊆
   *  [0.40, 0.80] 全典型带）。【本资产特有（体量 × 疏密多维组合）】 */
  heightDomain: [0.56, 0.2],
  clumpWidthRatio: 1.08,
  clumpAsymmetry: 0.36,
  fanSpreadMin: 92,
  fanSpreadSpan: 30,
  fanArch: 0.68,
  fanBaseRadius: 0.37,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（**体量 × 叶:花层比例 × 疏密**三差异轴展开——沿族先例
 * 〔iris 体量 × 叶:葶比例 × 疏密 / hem 体量 × 葶高出幅度 × 疏密 / oph
 * 体量 × 叶:果层比例 × 疏密〕同构：hosta 高出型葶顶即包络顶——叶:葶轴
 * 的读向为**白花层显隐**〔slot-3 叶盛 = 葶比 0.85-0.92 谱内弱端 / slot-4
 * 葶盛 = 0.93-1.00 谱位上端——高出域 [0.85, 1.00] 带内浮动恒不破谱位语
 * 义〕；体量带 0.40-0.80m ⊆ 全典型带（slot-1 小体量 ≈0.46 / slot-0 锚
 * ≈0.59 / slot-7 组合 ≈0.66 / slot-2 大体量 ≈0.72——落 iris 0.30-0.45
 * 与 hem 0.90-1.80 之间，Baseline Diff 体量轴第四点；**fan 数与葶数轴不
 * 进槽差异**〔结构计数类跨槽恒等取 4 fan / 5 葶——表观少叶大丛密度差异
 * 由 fanSpread / fanBaseRadius 连续参数承载，缺口候选归族门〕）× 疏密
 * （slot-5 疏朗 96-124° / slot-6 密聚 66-90° / slot-7 组合疏端——**全槽
 * 展开角域 66-124 = 族内最宽端带**〔宽卵大叶放射 vs iris 58-118 / hem
 * 58-120 / oph 22-80〕；fan 姿态谱 fanArch 0.48-0.70 = 长柄中强拱带
 * 〔iris 0.30-0.46 与 hem 0.72-0.90 之间的谱系空档带，两端不重叠〕）。
 * **结构计数类**（fanCount / fanLeafCount / scape.scapeCount·branchCount·
 * caulineLeafCount·branchT·caulineLeafT·radial·segs）与**叶身份类**
 * （叶片长宽比域 1.2-2.0）由差量展开继承**逐位恒等**（葶组嵌套对象经
 * scape 整组覆写展开——计数位逐位同值 = 面数与 rng 消费次数恒等的结构性
 * 保证）；槽差异全部落连续形态参数；**双卡分源位不在槽 profile**（preset
 * 维——HostaCardPresetId 槽外恒定）。morphSeed 路由见
 * assets/asset_herb_hosta.asset（Step 3a 交付）。
 */
export const HOSTA_SHAPE_PROFILES: HerbShapeProfile[] = [
  HOSTA_SLOT0_PROFILE,
  HOSTA_SLOT1_PROFILE,
  HOSTA_SLOT2_PROFILE,
  HOSTA_SLOT3_PROFILE,
  HOSTA_SLOT4_PROFILE,
  HOSTA_SLOT5_PROFILE,
  HOSTA_SLOT6_PROFILE,
  HOSTA_SLOT7_PROFILE,
];
