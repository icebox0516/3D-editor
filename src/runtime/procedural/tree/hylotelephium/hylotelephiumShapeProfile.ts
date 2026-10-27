/**
 * runtime/procedural/tree/hylotelephium/hylotelephiumShapeProfile —— 八宝
 * （园艺语境混称「八宝景天」）shapeProfile 数值面（T015.6 Step 2，草本家族
 * 契约**第六例实例化 = 转正定稿后纯消费第四例——轻轨常轨第四例**（D46：herb
 * Baseline 015.1h + herbFamilyHarness 就位消费；Probe 归族门 015.10 前置）
 * ——契约 = ../herb/herbShapeProfile（HerbShapeProfile 转正定稿 2026-10-23，
 * D37.2；本例 23 字段纯消费零结构改动 + **一项主代理预授权 D31.2 文档级补记**
 * 〔fanCount 零值谱位——fan 构件缺位茎生体首例；herbShapeProfile 修订记档三
 * 2026-10-26 已执行留痕，typecheck 编译恒等证〕。若现字段缺口即停手报主代理
 * 走 D31.2，不静默改契约）。
 *
 * 职责：八宝 *Hylotelephium erythrostictum* (Miq.) H. Ohba（景天科
 * Crassulaceae 四源一致〔FRPS 34(1) = FOC Vol.8 = NC State = iNat APG——
 * **项目内新科**〕；八宝属 *Hylotelephium* 首例——FRPS 印刷卷广义景天属 /
 * FOC Ohba 独立属分置四源闭合〔萱草/麦冬/玉簪/葱兰分置先例同构第五例〕；
 * 属内「雄蕊不伸出 + 白粉花 + 疏锯齿窄长叶」端〔FOC 检索表 11 组〕——
 * 近缘长药八宝 *H. spectabile*（紫红花 + 雄蕊伸出 6-8mm + 宽卵全缘-波状齿
 * 四判据域外）与 *H. telephium*（欧洲高型紫红端）域外记档；地被/草本族第六
 * 成员 + **茎生体构型族内首例**（fan 基生扇丛缺位 + 葶广义化承体——体量主体
 * = 茎 + 茎生叶）+ 肉质长圆叶谱位第二点〔hosta 宽卵互证〕+ 对生-轮生叶序
 * 第六型 + 冷粉花色轴第六位〔粉端族内首例〕+ 平顶聚伞密簇着生谱第六型
 * 〔zeph 单花端对极〕+ 秋花窗第三点〔8-10 与玉簪/葱兰同窗〕+ 体量中端
 * 〔30-70cm〕）丛簇体量 / fan 构件（缺位语义）/ 茎（葶广义化承体）结构与
 * 茎顶密簇序器官参数的**数值面**。全部数值依据
 * docs/research/hylotelephium-reference.md（**Spec Version 1.0**，
 * 2026-10-26 落盘——主代理 D38 终审 PASS 零修正；开工前 Spec Version 一致
 * 性校验通过〔任务书头 @1.0 = 当前 Spec 1.0〕）八宝自己的现实事实重定；
 * 逐字段三标注 + Evidence Status 沿族先例（iris/hemerocallis/ophiopogon/
 * hosta/zephyranthes）组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（015.6 任务书 Step 1，2026-10-26——执行
 *    依据不再复议）──
 *   裁定 1 **茎生体构型 = 葶广义化承体 + fanCount 0 零值谱位**（族内参考系
 *   首次茎生体——体量主体从基生 fan 反转为茎 + 茎生叶）：茎 = 葶构件放大
 *   消费——scapeCount = 茎数 4（P1 双问 3-4 茎工程主档 + Unknown⑦ 丛级
 *   账目）/ scapeHeight 0.92-1.00（茎顶即整株包络顶——hem 高出型同型的
 *   **无 fan 对照极端端**）/ scapeRadiusRatio 粗茎档（茎径 cm 级 vs 先例
 *   mm 级葶管——量级差分 0.010 比率）/ branchCount 0 + branchT []（「茎
 *   直立不分枝」三源直证——聚伞次级梗归序内部 organ 花点层不建管）/
 *   **caulineLeafCount 12 大值首例**（对生 6 对主档上端——先例最大 iris
 *   1-2/hosta 2 的体量主体层反转）/ caulineLeafT 沿茎 0.12-0.72 中下部
 *   集中（上部裸段 ≈ P1 R2 25% 读向）/ radial×segs 5×5（hosta 同拓扑——
 *   管面 4×50=200 与 Step 1 预估逐位对齐）；fanBaseRadius 消费语义沿承 =
 *   **茎基散布半径比**（短根茎前年侧芽成茎机制——FOC 属级直句）；fan 组
 *   其余字段（fanLeafCount/fanSpread/fanArch）空转占位（D15 空组同构）。
 *   裁定 2 肉质长圆叶 SDF 第五位 + 对生-轮生叶序第六型 + 第六绿：aspect
 *   1.3-3.5（长圆-卵状长圆 4.5-7 × 2-3.5〔FRPS〕/2-5.5〔FOC〕两卷分置
 *   并集带消费——**叶宽比按 heightDomain 涌现值比率化**〔族纪律：避免双
 *   绝对域冲突〕）；对生十字 ±90° 交替零 rng 确定性方位 + 3 轮生偶现
 *   「少有」端不入主档（3a 确定性 hash 人口候选记档——不改叶位 t 结构）；
 *   叶色第六绿 = 蓝绿-灰绿蜡被端（**族内首个 B 通道抬升叶绿端**——色锚表
 *   leaf 键六重互异）。裁定 3 冷粉花色轴第六位 + 净粉轴信号窗候选（第五种
 *   信号窗型：R/B 双高于 G——r−g≥N ∧ b−g≥N 口径归 3c/4 判定）+ 蕾深花浅
 *   双色梯度 + 白短波修不适用（非白花卡——iris/hem 判例沿承候选）。裁定 4
 *   平顶聚伞密簇着生谱第六型：着花 100-200 级密簇多花端（zeph 单花端对极）
 *   + branchCount 0 + 花梗 mm 级亚像素不建模 + 1 序/茎顶生单位（terminal
 *   检索表组直证）。裁定 5 花型语言第十五式候选「平顶聚伞密簇序统计卡」：
 *   **朵级真比例不适用**（花径 1cm ≪ 链下界 3.5cm 约 3.5 倍）→ 序级统计卡
 *   （oph 果统计卡 + cercis 束卡 + viburnum 圆锥序统计档谱系——花点版
 *   首例）；花点 = cos5θ 五瓣星形微卡统计表达零承诺（@M3 ≈5px 弱可辨——
 *   序级主读向）+ 紫药点层 + 蕾色层 + 平顶浅穹面几何。裁定 6 花建账跨族
 *   第十三例·herb 第五例（三判据全过）。裁定 7 presets = default 盛花 ∥
 *   foliage 纯茎叶 + **花序层关闭型双卡**（茎管保留〔管即骨架〕——
 *   scapeClosesAtAlt 例外行：基线成员行 false + notes 记档，harness
 *   dualCard 断言新场景边界；P4 低丛幼株相 = 株龄差非卡语义——foliage =
 *   成熟营养相同高茎叶丛）+ 落叶宿根第六点（foliage 非全年有效 + 冬枯
 *   Constraints）+ LOD 预估 High ≈ 550-670 ⊂ ≤2000 / Mid 掩码后 400-550
 *   带内或贴线（measured-only 候选预授权——密簇构型）/ Low 管降档 + 叶壳
 *   + **花面壳** 150-250 ⊂ [130,300] + Baseline hylotelephium 行回填 +
 *   机位 M3/M8 边界 3c 实测定档（0.5m ×~7 ≈ 3.5m）+ 近帧 1-1.5m（花点
 *   @1m ≈30px 弱可辨——zeph 花径回摆协议同判）。裁定 8 果不建模第二十二
 *   例 + 胡萝卜状块根地下不建模（族内地下器官线块根型的直根储水亚型——
 *   不开第四型）+ 落叶宿根第六点。风动/透射预判（3b 输入）：肉质厚叶高
 *   刚度 + 粗壮直立茎低柔度——整丛缓摆档候选（zeph 4.9% 邻域）+ 低透候选
 *   （0.22-0.26 档）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花 ∥ foliage 纯茎叶——「同槽同
 *    消费次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承 iris/
 *    hemerocallis/ophiopogon/hosta/zephyranthes 同构 / 观花子域卡序反转
 *    惯例跨族第十三例纯消费——观花资产 default 即身份卡）──
 *   ① 丛簇骨架（茎位 / 茎管环位 / 茎生叶位 / 花点候选）生成**全程不读
 *      preset**——两卡源逐位同流（同 seed 同骨架）；
 *   ② **茎位零 rng 确定性规则**：fan 缺位下 4 茎自基盘圆域（fanBaseRadius
 *      散布语义）按 rank 均布方位发射（葶分配 rank 错位选取的零 rng 同构
 *      扩展——不消费 rng）；**花点位零 rng**：40 点/序自平顶浅穹面按
 *      posHash 确定性散布（oph 果位 + zeph 花位先例同构）；**蕾-开人口
 *      posHash 门**：budFraction 0.30 人口 = 确定性 hash（seed × 花点位）
 *      路由——**不消费 rng 流**（hosta bloomOpenCount 二态人口门同构的
 *      统计卡版）；
 *   ③ preset 差异全部落在「消费后映射」：default = 茎系统 + 花序层全链
 *      保留（茎管 + 茎生叶卡 + 花点卡 → 冷粉 cos5θ 星形微卡〔蕾色层/
 *      紫药点层色层路由〕+ 平顶序面）；foliage = **花序层关闭 + 茎管保留**
 *      （**scapeClosesAtAlt 例外行——族首例骨架型成员**：茎管 = 茎生体
 *      骨架非花器，管面恒在〔vs 先例 foliage「葶系统全链关闭」的管面恒 0
 *      ——zeph/hosta 花葶为花器承体可关，本例茎管承体即株型本体不可关〕；
 *      花点卡候选足额生成后不进 buffer——rng 消费恒等不破；herbFamily
 *      Harness dualCard 断言的新场景边界〔基线成员行 false + notes 记档〕，
 *      **花器官层 alt=0 断言资产测试侧自锁**〔Step 3a〕）；
 *   ④ 对账不变量：**default.卡面 = foliage.卡面（茎生叶 48）+ 花序层卡面
 *      （160 = 花点 4 × 40）= 208**——结构性差分账目（双卡几何互异）；
 *      **管面两卡恒 200**（茎管保留差异——对账含管面恒等项）；**蕾-开
 *      二态无人口门参数**（统计卡色层路由非几何二态——posHash 门不消费
 *      rng 流，vs hosta bloomOpenCount 20/40 几何二态的分置记档）；
 *      **preset 维零 profile 字段**（herb 契约无 preset 寻址路径）= 双卡
 *      rng 恒等的结构性保证（schema 封闭纪律）。
 *
 * ── rng 派生算式（模块头算术摘要——**3a 测试侧自检断言锚**〔本 Step 不建
 *    测试〕：rngLedger 总量 + 分项展开，拦截笔误类缺陷〔012.1 childPlan
 *    笔误实证〕；fan 项归零的族 rng 全组合恒等纪律扩展——Step 1 直接继承
 *    项）──
 *   总量 = 2 + scapeCount 4 × [1 + 2×segs 5 + branchCount 0 + cauline
 *   LeafCount 12 × 6] = 2 + 4 × [1 + 10 + 0 + 72] = 2 + 332 = **334 rng/
 *   株/槽（跨槽恒等）**：
 *   · 2 全株 = ① heightDomain 涌现（h = min + rng×span）② 丛簇整体方位
 *     旋转；
 *   · fan 项归零 = fan 位 3 draw/fan（fanSpread 域 + fan 方位 + fan 发射
 *     散布——族基线 fan 位消费谱）× fanCount **0** = 0；fan 内叶位
 *     （fanLeafCount × 每叶 2 域 draw）× 0 fan = **0**（空转字段零消费
 *     ——消费次数与数据分支无关纪律的零值端）；
 *   · 每茎 4×[83] = ① 茎高域 1（scapeHeight min + rng×span）② 茎管游走
 *     2×segs = 10（每环 x/y 两向微游走——粗壮直立茎低柔度微幅；茎基位
 *     = rank 均布确定性规则零 rng〔设计②〕）③ branch 位 0（branchCount
 *     0——零值谱位零消费）④ 茎生叶 12×6 = 72（每叶 6 draw = 宽域 1 +
 *     长宽比域 1 + 方位偏移 1〔对生基方位 ± 十字抖动〕+ 俯仰 1 + 扭转
 *     1 + 微尺度 1）；
 *   · **organ 零 rng 注记**：花序花点位 / 蕾-开人口 / 紫药点层 = posHash
 *     确定性派生（oph 果位 + zeph 花位先例）——不消费 rng 流。
 *
 * ── 茎顶密簇序记档带（序级统计卡器官参数面——HYLOTELEPHIUM_INFLORESCENCE
 *    _PARAMS 资产私有组，家族契约无花卡字段〔013.1 micromalus 先例语法 +
 *    hem/iris/oph/hosta/zeph 器官组组织同构〕；边界：花点卡拆层与 v 域由
 *    3a/3b 定，参数面不越界）──
 *   着序公式（志书双源 Verified [1][5] + FOC 检索表 [6]）：「伞房状花序
 *   顶生；花密生」＝ "Cymes flat topped, densely flowered"——工程账目 =
 *   **1 序/茎顶生单位** × 茎 4 = 4 序/丛簇 × 40 花点 = **160 花位/丛簇**
 *   （冷粉平顶色块冠——序径 7-11cm ≈ 茎高 1/5-1/3 的大序级显著件，Spec
 *   §3）；花点 = **统计卡语义**（照片 100-200 朵/序 Inferred〔P3 双问〕
 *   → 工程点阵 40 点 ⊂ Step 1 预算带 32-48 中值——~2.5-5 花/点的统计
 *   覆盖承载〔fat 补偿归 3a/3b〕）；花点微卡 = 花径 1cm 真比例统计档
 *   （cos5θ 五瓣星形——@M3 ≈5px 弱可辨序级主读向，朵级承诺零）；序面 =
 *   平顶浅穹（P1 圆凸-近平顶 / P3 平顶-微穹双问一致——浅穹微凸工程档）；
 *   蕾色层（蕾深花浅双色梯度 P3/P4）+ 紫药点层（「花药紫色」双源 [1][5]
 *   ——花心暗紫点统计层；雄蕊 10 不伸出〔种界判据①——近缘 spectabile
 *   6-8mm 伸出的域外分界〕内藏位）；花梗「稍短或同长」mm 级亚像素不建模
 *   （裁定 4）。
 *
 * ── 几何自洽节（参数面数值验证——探针核对归 3a）──
 *   茎生叶宽 = 0.052-0.066 × h：典型配对（h ≈0.50）2.6-3.3cm ⊂ 真叶宽
 *   并集带 2-5.5 [1][5]（FRPS 2-3.5 主窗直配——两卷分置并集带消费）；叶长
 *   = 宽 × aspect 1.3-3.5（典型 2.1）→ ≈5.5-6.9cm ⊂ 真叶长 4.5-7 [1][5]；
 *   极端配对（h 0.30 下端宽 1.6-2.0cm 微低 2 下界 / h 0.70 上端宽 3.6-4.6
 *   ⊂ FOC 5.5 上带微超 FRPS 3.5〔两卷分置记档〕/ aspect 3.5 × 宽上端域端
 *   交叉叶长上探 ~11cm 超志书带）属域内现实记档——长/宽独立域的配对推断
 *   带语义（zeph/hosta 同口径），探针核涌现带回调；茎高 0.92-1.00 × h ⇒
 *   茎 0.28-0.70m ⊂ 志书茎带 30-70 [1][5]（下端 0.276 微低 30 属极端配对
 *   ——茎顶即包络顶、顶生序并入茎高上沿）；茎径 = 0.010 × 2 × h → Ø
 *   6-14mm（典型 Ø 10mm cm 级——vs hosta 2.8-5.6/zeph 0.8-1.7mm 葶管的
 *   量级差分）；**节间自洽**：茎生叶 6 节对跨 t 0.12-0.72（可用段 ≈0.58 ×
 *   茎长 ≈29cm at h 0.5）/ 5 节间 ≈5.8cm ≲ 叶长典型 6-7cm——叶长 ≥ 节间
 *   的密叶叠置读向（P1 叶沿茎上延密生 + P4 密叶堆叠互证）；上部裸段 t
 *   0.72-1.0 ≈ 28% ≈ P1 R2 裸茎段 25% 读向贴齐；序径 0.07-0.11 ≈ 茎高
 *   1/5-1/3（大序级——Spec §3 比例句）；序冠盖度 4 序 × Ø 7-11 on 丛幅
 *   0.23-0.53 → 顶视 ~1/5-1/3（crownBlossom 混相权重 0.34 的读向基）。
 *
 * ── 拓扑预算（模块头算术摘要——tests 参数面自检断言锚数据〔3a 测试文件，
 *    本 Step 不建测试〕：模块头摘要 vs 数据行一致性 + 拓扑展开）──
 *   fan 叶卡 = fanCount 0 × fanLeafCount 0 = **0**（fan 组空——族内首个
 *   零 fan 账目；D15 空组同构）；
 *   茎系统 = scapeCount 4 茎 × [茎管 1 + 茎生叶卡 caulineLeafCount 12 +
 *   花点 flowerPointsPerCyme 40 × cymesPerScape 1]（branchCount 0——
 *   不分枝三源直证的零侧枝管）= 茎管 4 + 茎生叶卡 48 + 花点卡 160；
 *   全丛簇账目 = **卡面 208（茎生叶 48 + 花点 160）+ 管 4**；
 *   茎管面公式 = scapeCount 4 × radial 5 × segs 5 × 2 = **200**（=
 *   Step 1 茎面构型预估「4×50=200」逐位对齐——hosta 同拓扑 5×5）；
 *   面数结构性上限 ≈ 卡面 208 × 2 + 管面 200 = 416 + 200 = **≈ 616 tri**
 *   （卡双面计、花点微卡单卡口径——cos5θ 星形统计卡直绘）。
 *
 * ── LOD 候选带消费记档（裁定 7——草本带已锁 015.1：High ≤2000 / Mid
 *    400-600 / Low 130-300 / Canopy ≤200）──
 *   结构性上限 ≈ 616 ⊂ High 带（**vs Step 1 预估 550-670 带内**——管 200
 *   + 茎生叶 48 卡×2=96〔预估 ~44 卡 ≈88 的 12 值上端〕+ 花点 4×40×2=
 *   320 ⊂ 256-384 带中值——密簇构型真实面数需求高的首例端：族内结构性
 *   上限谱 218〔zeph〕< 462〔hosta〕< **616〔hylotelephium〕**——茎生体
 *   体量主体层 + 密簇序双大账目）；
 *   **default Mid 掩码后 400-550 带内或贴线**（measured-only 候选预授权
 *   ——Step 1 裁定 7：密簇构型 Mid 花点减档后贴带；bandPolicy 按卡分
 *   measured-only 记档预授权消费，实测后回填）；**foliage 卡 96 + 200
 *   = 296 < Mid 下界 400** → measured-only 同型（iris/hem/oph/hosta/
 *   zeph foliage 后第六例——**管面保留型 foliage 的越下界首例记档**：
 *   茎管 200 恒在 ⇒ foliage 面 = 296 非 ~0，族内 foliage 面新高仍越
 *   Mid 下界）；Mid/Low 档花点并卡 + 叶壳化 + segs/radial 减档 + **花
 *   面壳**（序级色块壳远读承载——观花资产判例）归 3a 派生，档间不变量
 *   按 lod-spec 同 rng 流 / 轮廓体量颜色连续；实测归 3a 回填
 *   herb-engineering-baseline.json hylotelephium 行（totals/rngLedger
 *   334/tubeTopology/bandPolicy 按卡分/whBand/spanRatio + familyEnvelope
 *   包络复核 + **scapeClosesAtAlt 例外行 false + notes**）。
 *
 * ── 密度 / 卡尺度初值先值记档（tree.md §Step 2 轻轨 D46——herb Baseline
 *    工程基线〔015.1h〕五成员行 + 体量中端 + 茎生体构型推算起步）──
 *   茎生叶卡 = **真比例 1:1**（体量主体层——族共识 fan 叶位的茎生位反转；
 *   卡宽涌现典型 ~2.95cm ≈ 真叶宽 2-3.5〔FRPS 主窗〕中段直配〔vs 鸢尾
 *   2-3cm / 萱草 1.8-2.8 / hosta 8-16 / oph-zeph ~2-3mm 的**茎生肉质
 *   中卡档**〕）；卡数 48 = 族内卡数谱 16〔hosta〕< 25〔zeph〕< 35
 *   〔iris〕< 63〔hem〕< 80〔oph〕< **48+160 花点〔hylotelephium——
 *   结构卡 48 ⊂ 谱中带 + 统计卡 160 首例大账目〕**（Baseline Diff 叶数
 *   轴第六点：caulineLeafCount 10-12 大值首例——体量主体层反转）；
 *   体量 0.30-0.70 落 iris 0.30-0.45 与 hosta 0.40-0.80 带间中端
 *   （Baseline Diff 体量轴第六点）；卡内长圆-卵状长圆轮廓 / 基部渐狭 /
 *   先端急尖-钝两可域 / 肉质厚挺感 / 蓝绿蜡被统计谱归 3b SDF 内部。
 *   实测偏差 3a 探针回调记档。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：每丛茎数（Spec Unknown⑦ 全源无直句——P1 双问 3-4 茎照片锚
 *   → **工程定档 4**〔3-4 带上端——密簇序冠盖度与预算位共构取档〕）；
 *   每序花数（Spec Unknown③ 定性 densely/many + P3 双问 100-200 Inferred
 *   → **工程定档 40 花点/序**统计卡〔⊂ Step 1 预算带 32-48 中值；~2.5-5
 *   花/点统计覆盖〕）；序径（Spec Unknown② 本种无直句 → 近缘 spectabile
 *   志书双源 7-11cm [4][7] 参照带 Inferred → 工程域 0.07-0.11 直配）；
 *   展幅（本种无直句 → 近缘 30-60cm [9][10] 参照带 → clumpWidthRatio
 *   0.6-0.9 工程带〔高:幅 ≈ 1:0.6-1 竖向主导〕）；茎粗（Spec Unknown① →
 *   近缘 "thick stems" [9] + P1/P3 thick/fleshy 读向 Inferred → 工程
 *   0.010 比率 Ø 6-14mm cm 级档）；叶色（志书面缺位 → P3 蓝绿/P4 微蜡
 *   照片端 Inferred 弱档 → 色锚 leaf 0x7fa38d 3b 定档依据）；蕾-开人口
 *   比（无直句 → 盛花混合态工程档 budFraction 0.30——P3 盛花帧蕾花并存
 *   读向）；同刻序内开花同步性（无直句 → 统计卡色层路由零几何二态承诺）；
 *   3 叶轮生偶现（「少有」端 [1][5] → 不入主档——对生 6 对十字确定性
 *   方位；3a 确定性 hash 人口候选记档〔同 t 对改三方方位、不改计数账目〕）。
 *   不建模：果（裁定 8 三判据否决第二十二例——蓇葖 5 毫米级〔近缘心皮
 *   4.2mm 参照〕+ 观花资产冷粉主语境 + 无观果权威句〔干序冬趣 Seed heads
 *   弱档记档非单果层语义〕）；胡萝卜状块根与短根茎（地下 [1][5][6]——
 *   **族内地下器官第四型记档线补注：根状茎/块根/鳞茎三型集齐后块根型的
 *   直根储水亚型差分〔telephium 储水机制直句 [10] 参照〕——不新开第四
 *   型**；地上不可见双判定，丛簇扩展机制以 scapeCount + fanBaseRadius
 *   茎基散布消费承载）；花序梗/花梗（mm 级亚像素——裁定 4）；雄蕊细丝/
 *   花柱/蜜腺鳞片/萼片（内藏亚毫米——紫药点层归 3b 色层 antherPurple
 *   键非独立几何件）；芳香（全源无声弱证 Unknown⑥——无声消费记档）；
 *   叶面白粉霜 bloom（P1/R2 判读张力不承重——蜡被弱档入 leaf 锚 3b
 *   统计谱）；缘疏锯齿（双源 [1][5]——远中距亚像素，3b 近景弱档或
 *   absence 候选）；冬季枯相（落叶宿根 [9] Deciduous 参照 + telephium
 *   冬茎直立近缘张力记档——消费按落叶主向；无 autumn/winter 键〔花
 *   身份资产键控无先例 ⇒ presetSplitsGeometry 人口不触发〕；干序冬趣
 *   观感弱档记档 Constraints）；当日昼合/萎蔫过程态（单帧盛花态承诺）；
 *   'Autumn Joy'/'Herbstfreude' 等两系 17 品种谱与近缘种（spectabile
 *   紫红伸出端 / telephium 高型紫红冬茎端 / pseudospectabile 心叶端——
 *   域外记档归族门变体线〔iris f. alba 判例链第七例〕，「八宝景天/景天」
 *   商品混称域防混入）。
 *
 * 边界：八宝资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享
 *      rng 恒等〕+ slot→profile 路由，见 assets/asset_herb_hylotelephium.
 *      asset，Step 3a 交付）；**卡组 v 域（茎生叶卡/花点卡/茎管——阈值由
 *      3a 定）与花点卡宽单源由 3a 几何导出、参数面不越界**；M3/M8 机位档
 *      边界（0.5m ×~7 ≈ 3.5m）与 VIEW_TARGET_Y ≈0.25 茎生体中部候选归 3c
 *      实测定档 + 近帧 1-1.5m（花点 @1m ≈30px 弱可辨序级主读向——zeph
 *      花径回摆协议同判）；冷粉远读 crownBlossom herb 观花第五例登账
 *      （键级计数对账归 3c 实数回填；本步 read-set 纪律不读 registry）；
 *      taxonomy Crassulaceae 四源一致无分置注记（项目内新科）；species
 *      Registry 单行注册归 Step 3a 入口面（本步只落 profile）；比率字段
 *      以 heightDomain 涌现株高为基；角度字段以度存、弧度算；颜色字段为
 *      sRGB hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { HerbShapeProfile } from '../herb/herbShapeProfile';

/** 结构级双卡分源键（015.6 待裁决位 7 裁定 7——**卡序反转惯例跨族第十三例·
 *  herb 第六例纯消费**：default = **盛花身份卡**（观花资产散布恒 default 即
 *  盛花——盛花株级统计态：蓝绿灰叶肉质密叶茎生体 + 茎顶冷粉平顶密簇序冠
 *  〔4 序 × 40 花点——蕾色层/紫药点层 posHash 色层路由〕——盛花窗秋花轴
 *  8-10 月 [1][5] + iNat 8-10 月盛花帧密集互证）∥ foliage = 纯茎叶营养丛
 *  态（T024 'foliage' id 域消费者——营养株/花后态〔**花序层关闭 + 茎管
 *  保留**——scapeClosesAtAlt 例外行：茎管 = 茎生体骨架非花器，模块头设计
 *  ③；**落叶宿根——foliage 卡非全年有效**〔Deciduous [9] 参照 + 冬枯
 *  Constraints 记档——hem/hosta 同判第三例；P4 低丛幼株相 = 株龄差非卡
 *  语义——foliage = 成熟营养相同高茎叶丛〕）；命名沿 yedoensis/…/nerium/
 *  iris/hemerocallis/ophiopogon/hosta/zephyranthes presetSplitsGeometry
 *  先例。无变体卡（'Autumn Joy' 等品种谱 + 近缘紫红端域外记档归族门变体
 *  线——iris f. alba 判例链第七例）、无 autumn/winter 键（落叶宿根 + 花
 *  身份资产键控无先例 ⇒ presetSplitsGeometry 人口不触发）。 */
export type HylotelephiumCardPresetId = 'default' | 'foliage';

/**
 * 茎顶密簇序器官参数组（**资产私有——家族契约无花卡字段**〔013.1
 * micromalus 先例语法：几何 1 卡 = 1 器官位，SDF 绘制归 3b；hem/iris/oph/
 * hosta/zeph 器官组组织同构——八宝 = 花序器官组（序级统计卡首例·花点版：
 * oph 果统计卡 + cercis 束卡 + viburnum 圆锥序统计档谱系）；全部【本资产
 * 特有】——草本葶顶着花语言的族内共性面待后续成员再评，不进转正契约）。
 * 数值依据 Spec §消费摘要 + §2 硬数值表；**计数类跨槽恒等**（着序公式
 * 结构位）；花点位/蕾-开人口 posHash 零 rng 派生（模块头设计②）。
 */
export interface HylotelephiumInflorescenceParams {
  /** 每茎序数（「伞房状花序**顶生**」FRPS [1] ＝ "Cymes flat topped"
   *  FOC [5] + FOC 检索表归 "Inflorescences all terminal" 组 [6]——茎顶
   *  单一顶生直证（种级无腋生花序句；属内腋生型仅狭穗八宝域外）；1 序/
   *  茎顶生单位 = 挂点谱第十五式候选的茎顶序端〔裁定 5〕；序位 = 茎顶
   *  t 1.0 确定性直挂零 rng。【结构计数类：槽间恒等】【本资产特有（顶生
   *  三源 Verified [1][5][6]）】 */
  cymesPerScape: number;
  /** 每序花点数（统计卡位序密度——Spec Unknown③「花密生」+ densely
   *  flowered [1][5] + many flowered [6] 定性 + P3 双问 100-200+ 朵/序
   *  量级 Inferred → **工程统计卡 40 点/序** ⊂ Step 1 预算带 32-48 中值
   *  〔~2.5-5 花/点的统计覆盖——密簇读向的点阵承载；fat 补偿归 3a/3b〕；
   *  点位 = posHash 确定性散布零 rng（模块头设计②）。【结构计数类：槽间
   *  恒等】【本资产特有（密簇定性 Verified + 定量照片端 Inferred → 统计
   *  卡工程定档）】 */
  flowerPointsPerCyme: number;
  /** 序径域下限（米，min + rng×span——Spec Unknown② 本种无直句 → 近缘
   *  长药八宝「花序大形，伞房状，顶生，直径7-11厘米」FRPS [4] ＝ "Cyme
   *  flat topped, dense, 7-11 cm wide" FOC [7] 志书双源 + NC State 4-6
   *  in [9] 参照带 Inferred → 0.07-0.11 工程域直配；序径 ≈ 茎高 1/5-1/3
   *  大序级显著件〔Spec §3——序为冠读向的尺度基〕）。【本资产特有（近缘
   *  双源参照 Inferred〔本种面 Unknown 记档〕）】 */
  cymeDiameterMin: number;
  /** 序径域跨度（米——0.07-0.11 参照带全域直配）。【同上】 */
  cymeDiameterSpan: number;
  /** 花点微卡尺寸（米——「花密生，直径约1厘米」FRPS [1] ＝ "Flowers ca.
   *  1 cm in diam." FOC [5] **双源一致** → 0.01 单值锚；**朵级真比例
   *  统计档**：花点卡宽 ≈ 真花径 1:1 直绘口径〔cos5θ 五瓣星形微卡——
   *  @M3 ≈5px 亚像素-弱可辨，序级主读向零朵级承诺；统计覆盖的 fat 补偿
   *  与卡宽放大归 3a/3b〕）。【本资产特有（花径双源 Verified [1][5]）】 */
  flowerPointSize: number;
  /** 平顶浅穹面穹顶抬升比（穹顶高 / 序半径——「伞房状」[1] ∥ "flat
   *  topped" [5] 的平顶主向 + P1 圆凸-近平顶 / P3 平顶-微穹双问一致 →
   *  **浅穹微凸工程档 0.15**（平顶 corymbiform 的微凸读向——vs 圆锥序
   *  长轴塔锥〔lgr/vib/syringa〕的平顶差分，裁定 5 第十五式；花点位沿
   *  浅穹面 posHash 散布的曲面参数）。【本资产特有（平顶双源 Verified +
   *  微穹照片端 / 抬升比工程档）】 */
  domeLiftRatio: number;
  /** 蕾期人口比 0-1（**蕾-开人口 posHash 门**：盛花株级统计态的蕾花并存
   *  ——花点位经确定性 hash（seed × 花点位）< 本值路由蕾相色层、余为盛
   *  放相，**不消费 rng 流**〔hosta bloomOpenCount 二态门的统计卡版——
   *  色层路由非几何二态〕；无同刻直句 Unknown → 工程档 0.30〔P3 盛花帧
   *  蕾-花并存读向 + 蕾期色深端混合态〕）。【本资产特有（蕾花并存照片端
   *  Inferred / 人口比工程档）】 */
  budFraction: number;
  /** 蕾微紫晕色层强度 0-1（**蕾深花浅双色梯度**：蕾期-初开色深于盛放色
   *  〔微紫/灰粉晕蕾 → 盛放冷粉近白——P3/P4 照片端 Inferred〕的色层位
   *  非全序翻色；强度工程中位档 0.30〔沿 zeph budBlushStrength 口径〕；
   *  逐点变异归 3b aLeafRand 统计谱；色值 = budTint 键配对消费）。
   *  【本资产特有（蕾色梯度照片端 Inferred / 强度工程档）】 */
  budTintStrength: number;
  /** 紫药点层强度 0-1（「花药紫色」FRPS [1] ＝ "anthers purple" FOC [5]
   *  **双源直证**——花心暗紫点统计层〔雄蕊 10 内藏不伸出〔种界判据①〕
   *  的药点环位简化——细丝不建模〕；强度工程档 0.35〔近景花心识别点弱
   *  表达〕；色值 = antherPurple 键配对消费）。【本资产特有（紫药双源
   *  Verified [1][5] / 强度工程档）】 */
  antherPurpleStrength: number;
}

/** 茎顶密簇序器官参数（着序公式：**1 序/茎顶生单位** × 茎 4 = 4 序/丛簇
 *  × 40 花点 = **160 花位/丛簇**（冷粉平顶色块冠）——模块头拓扑摘要的账目
 *  基；花点位/蕾-开人口 posHash 零 rng。 */
export const HYLOTELEPHIUM_INFLORESCENCE_PARAMS: HylotelephiumInflorescenceParams = {
  cymesPerScape: 1,
  flowerPointsPerCyme: 40,
  cymeDiameterMin: 0.07,
  cymeDiameterSpan: 0.04,
  flowerPointSize: 0.01,
  domeLiftRatio: 0.15,
  budFraction: 0.3,
  budTintStrength: 0.3,
  antherPurpleStrength: 0.35,
};

/**
 * 八宝 preset 色锚冻结表（**三处同源色锚对账导出——单源**：3b 材质配方
 * （叶蓝绿-灰绿蜡被 + 茎粗壮肉质绿 + 冷粉平顶密簇花点〔蕾微紫晕色层 +
 * 紫药点层〕）/ 3c CROWN_PRESETS 双行（crownBlossom 冷粉冠色键 + crown
 * Foliage）/ 注册面 meta swatch 全部从本导出 import 消费，注册面零手写
 * 十六进制**〔MICROMALUS_PRESET_COLOR_ANCHORS DAG 先例 + iris 十键 /
 * hem 十一键 / oph 六键 / hosta 六键 / zeph 八键表结构——**本 Step 键集
 * 提案（7 键——叶/茎/冷粉花点三器官色 + 蕾晕/紫药两色层 + 冠双行；茎键
 * 名 stem 而非 scape：葶广义化承体下茎 = 承体本体〔管即骨架〕；序面无
 * 独立键——序面 = 花点三色键承载，Low 花面壳色 3b 自 flowerPink 派生；
 * 实测涌现需回调时报回主代理对账后改**〕。数值依据 Spec §消费摘要 +
 * §5.1 叶面茎面 + §5.2 花色相（叶色照片端 Inferred 弱档 + 属级 gray-green
 * 域 [8] / 茎绿 [9] 参照 + P1/P3 / 冷粉 P3 双问三问一致 / 紫药双源 [1][5]）。
 */
export interface HylotelephiumPresetColorAnchors {
  /** 叶蓝绿-灰绿蜡被锚 #7fa38d（default/foliage 共用肉质密叶茎生体底色
   *  ——志书本种无叶色直句〔缺位〕→ P3 中绿-蓝绿 + P4 黄绿-中绿微蜡照片
   *  端 Inferred 弱档 + 属级 "leaves are fleshy, **gray-green**, purplish
   *  or variegated" NC State [8] 灰绿谱位域支持——**本种口径 = 蓝绿-
   *  灰绿蜡被端**〔白粉霜 bloom 两帧张力不承重——弱档入统计谱〕；
   *  (127,163,141)——**R−B = −14（B 通道抬升的灰绿相）+ G−R = 36（低饱
   *  和灰绿）+ luma ≈150 中亮档**。**族内叶绿六重互异逐位（同绿对教训
   *  锁——本锚 = 族内首个 B 通道抬升叶绿端·第六绿）**：①vs iris 0x7a9a48
   *  （R−B=+50 黄绿端——符号翻转蓝侧）②vs hem 0x58a24c（R−B=+12 中性
   *  亮绿——同亮档符号翻转）③vs oph 0x2c5132（G−R=37 同档但 luma≈71
   *  vs 150 亮暗两端数量级差）④vs hosta 0x9dbe50（R−B=+77 最黄尾——
   *  本锚非黄尾低饱和）⑤vs zeph 0x45ab58（R−B=−19 同负号但 G−R=102
   *  vs 36——鲜亮绿通道主导 vs 灰绿蜡被低饱和的饱和度数量级差）⑥族外
   *  同绿对列 nandina 0x2c5a4c（R−B=−32 蓝绿暗端 luma≈73——亮一倍差）/
   *  euonymus 0x356844（R−B=−15 邻近但 luma≈95 暗端）/ micromalus
   *  0x6aa14d（+29）/ lagerstroemia 0x55924d（+8）逐位不撞——本锚 =
   *  族内「灰绿蜡被」端；肉质厚叶光泽感 / 蜡被统计谱 / 两面性归 3b */
  leaf: number;
  /** 茎粗壮肉质绿锚 #6a9a64（**葶广义化承体的茎管材质色单源键**——
   *  Stem Color: Green NC State 近缘参照 [9] + P1/P3 绿茎照片读向；
   *  (106,154,100)——R−B = +6 中性鲜绿 + G−R = 48——**vs leaf −14 灰绿
   *  蜡被：茎 = 鲜绿肉质端差分**〔粗壮肉质绿茎的光滑鲜绿 vs 叶面蜡被
   *  灰绿的器官对比〕；管面恒在〔scapeClosesAtAlt 例外行——茎管 =
   *  骨架非花器〕⇒ 本键 foliage 卡同消费——族内首个 foliage 恒消费葶
   *  管色键记档） */
  stem: number;
  /** 冷粉花点锚 #e9dce4（**花色主锚 = 冷粉花色轴族内首例第六位**——志书
   *  域「花瓣5，白色或粉红色」[1] ＝ "Petals dense white or pink" [5] +
   *  FRPS 观赏句「花浅红白色」→ 照片端盛花色 = **冷淡粉近白带微紫晕**
   *  （P3 双问 + D38 终审双问三问一致——lavender-white 冷端**非暖粉非
   *  紫红**；vs 近缘 spectabile 淡紫红-紫红端域外分界〔种界判据②〕）→
   *  (233,220,228)——R−B = +5 微正粉 + **R−G = +13 ∧ B−G = +8 双高**
   *  （R/B 双高于 G 的微粉微紫冷端结构——**净粉轴信号窗候选第五型的读向
   *  锚**〔r−g≥N ∧ b−g≥N 口径归 3c/4 判定，裁定 3〕）+ luma ≈224 近白
   *  端；**白短波修不适用**（非白花卡——iris/hem 判例沿承第三例）；
   *  default 花点卡主体色〔3b aLeafRand 统计谱消费——蕾-开色层路由的
   *  盛放相端；蕾相深端入 budTint 键〕；Low 花面壳色 3b 派生基） */
  flowerPink: number;
  /** 蕾微紫晕色层 #caa2b8（**蕾深花浅双色梯度的深端层色键**——蕾期-初开
   *  色深于盛放色〔微紫/灰粉晕蕾 → 盛放冷粉近白——P3/P4 照片端
   *  Inferred〕；(202,162,184)——R−B = +18 / R−G = +40 / **B−G = +22
   *  紫晕结构**（比盛放端深一档半饱和的微紫粉——「微紫晕」读向的 RGB
   *  侧）；层位语义非全序翻色〔budTintStrength 配对 + budFraction
   *  人口——蕾相点位的色层路由〕；3b 花点卡蕾色层） */
  budTint: number;
  /** 紫药点层 #744a86（「雄蕊10……**花药紫色**」FRPS [1] ＝ "anthers
   *  purple" FOC [5] 双源直证——花心暗紫点统计层；(116,74,134)——
   *  R−B = −18 / **B−G = +60 紫端主导**（冷粉近白序面上的暗紫花心
   *  点——近景序识别点〔Spec §7〕；雄蕊 10 内藏不伸出〔种界判据①〕
   *  ——「长药」伸出端 spectabile 域外分界的本种侧锚）；antherPurple
   *  Strength 配对；3b 花点心点层） */
  antherPurple: number;
  /** 盛花远距混相冠色 #a3b6ab（crownBlossom——**冷粉序冠 + 灰绿茎叶体
   *  混相：flowerPink ×0.34 + leaf ×0.66 派生**（盛花窗 8-10 月株级
   *  统计态——4 序 × Ø 7-11cm 大序级 on 30-70cm 茎生体的顶视序冠盖度
   *  ~1/5-1/3 读向〔模块头几何自洽节——序径 ≈ 茎高 1/5-1/3 的大序显著
   *  件〕）→ (163,182,171)——R−B = −8 灰绿基 + G−R = 19——**冷粉抬升
   *  的灰绿混相远读**（粉盖度 ~1/3 的抬升端——vs zeph 0x79c187 白盖度
   *  0.30 鲜绿白混相的灰绿低饱和侧差分）；**冷粉冠色键 herb 观花消费
   *  第五例登账**（粉谱位 herb 首例——vs hosta/zeph 白花键两例的谱位
   *  分置）；3c CROWN_PRESETS default 行消费面，材质 GLSL 零消费） */
  crownBlossom: number;
  /** 纯叶远距冠色 #8eb79e（crownFoliage——foliage 卡茎叶丛远距读向端
   *  (142,183,158)——叶蓝绿灰绿锚的远距提亮派生〔R−B = −16 灰绿相
   *  保持 + G−R = 41 + luma ≈168 中亮〕；3c CROWN_PRESETS foliage 行
   *  消费面——双卡 default 盛花 ∥ foliage 纯茎叶的冠色双行需求〔nerium/
   *  iris/hem/oph/hosta/zeph 同构〕；**族内同绿对教训锁：≠ iris
   *  crownFoliage 0x8baf54（R−B=+55 黄绿端）/ ≠ hemerocallis 0x65ba57
   *  （R−B=+14 亮绿端 B 87 vs 158）/ ≠ ophiopogon 0x428046（R−B=−4
   *  中性深绿端 luma≈106——本锚亮 60）/ ≠ hosta 0xadd158（R−B=+85
   *  最黄亮端）/ ≠ zeph 0x63c47c（G−R=97 鲜绿通道主导——本锚 41 灰绿
   *  低饱和差分）/ ≠ rosa #40704a / ≠ cercis #517548 / ≠ gardenia
   *  #5c7f4b / ≠ syringa crownLeaf #3c765f / ≠ osmanthus crownLeaf
   *  #496b4b / ≠ nerium #377b4d / ≠ camellia #3a5f4c / ≠ rhododendron
   *  #417050 逐位**〔既有冠色绿全列核验——族内灰绿蜡被端〕）；**落叶
   *  宿根——foliage 行非全年有效**〔Deciduous [9] 参照 + 冬枯记档，
   *  vs 鸢尾/麦冬常绿〕） */
  crownFoliage: number;
}

/** 八宝 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a
 *  swatch / 3c 冠色行全部经本表；键集 = 叶/茎/冷粉花点三器官色 + 蕾晕/
 *  紫药两色层 + 冠双行共 **7 键**〔iris 十键 / hem 十一键 / oph 六键 /
 *  hosta 六键 / zeph 八键组织的**观花冷粉系资产增层位**——冷粉花点单键
 *  〔平顶密簇同相冷粉〕+ 蕾晕/紫药两色层键〔3b 花点卡色层位〕+ 茎键
 *  〔葶广义化承体的骨架管色——foliage 恒消费〕；**本 Step 提案键集，
 *  3b/3c 派遣简报冻结**〕） */
export const HYLOTELEPHIUM_PRESET_COLOR_ANCHORS: HylotelephiumPresetColorAnchors = {
  leaf: 0x7fa38d,
  stem: 0x6a9a64,
  flowerPink: 0xe9dce4,
  budTint: 0xcaa2b8,
  antherPurple: 0x744a86,
  crownBlossom: 0xa3b6ab,
  crownFoliage: 0x8eb79e,
};

/**
 * slot-0 标准组合初值（锚点形态）：**干旱花境中龄密茎盛花个体**——整株
 * 高锚 = **全典型带 0.30-0.70m**（「茎直立，高30-70厘米」FRPS [1] ＝
 * "Stem simple, erect, 30-70 cm" FOC [5] 志书双源主锚——**茎高即整株高**
 * 〔顶生序并入茎高上沿；蕾期营养相低丛 15-25cm P4 ⊂ 带下沿下域外幼态
 * 记档〕——体量中端：族内体量谱 0.15-0.30〔zeph/oph〕/ 0.30-0.45
 * 〔iris〕/ 0.40-0.80〔hosta〕/ 0.90-1.80〔hem〕带间的中段第六点）、
 * **粗壮直立茎密叶茎生体 + 茎顶冷粉平顶密簇序冠**（茎 4 × 茎生叶 12 =
 * 48 真比例肉质长圆叶卡对生十字沿茎 + 序 4 × 40 花点 = 160 冷粉点阵
 * ——短根茎侧芽丛单元）、竖向主导 0.75 等径-稍窄丛。结构计数类（fanCount
 * / fanLeafCount / scape 全组计数）与叶身份类（叶长宽比域）全槽恒等；
 * 槽差异全部落连续形态参数。
 */
export const HYLOTELEPHIUM_SLOT0_PROFILE: HerbShapeProfile = {
  // ── 丛簇体量与包络 ──
  /** 逐槽体量域 [min, span]：slot-0 锚 = **全典型带 0.30-0.70m**（茎高
   *  志书双源 Verified [1][5]——茎高即整株高〔茎顶即包络顶：scape
   *  0.92-1.00 × h 语义自洽，裁定 1；族内首例「茎高直读 = heightDomain」
   *  ——vs iris 叶丛带 + 葶带 / hosta 叶丛 × 高出葶共构的推算带〕；消费
   *  主带 30-70cm）。**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值
   *  （草本三档——肉质厚叶高刚度 + 粗壮直立茎低柔度的整丛缓摆档候选，
   *  裁定 1/7 风动 3b 定档）。【体量域机制 = 家族共性；域锚 = 本资产
   *  特有（茎高双源 Verified [1][5] 直读——族内最直接的体量锚）】 */
  heightDomain: [0.3, 0.4],
  /** 丛簇宽 / 整株高。**竖向主导主锚**（消费展幅口径 = 近缘参照带
   *  30-60cm Inferred〔spectabile Dimensions H 1-2 ft × W 1-2 ft 等幅
   *  [9] + telephium 高型端 [10]——本种无直句 Unknown；高:幅 ≈
   *  1:0.6-1 竖向主导等幅-稍窄，Spec §差异面 9〕→ 工程带 **0.6-0.9**）
   *  → slot-0 = **0.75**（0.23-0.53m 涌现丛幅 ⊂ 参照带中段）；**不动
   *  几何只进包络读向**（物理冠幅涌现由 fanBaseRadius 茎基散布 + 茎生
   *  叶外展 + 序径共构——探针核涌现 w/h 对本值，越带即回调物理轴不动
   *  本设计位）。【机制 = 家族共性；值 = 本资产特有（近缘参照带
   *  Inferred [9][10] 工程映射）】 */
  clumpWidthRatio: 0.75,
  /** 丛簇不对称（茎方位抖动幅度缩放——短根茎侧芽丛的茎间方位规整度）。
   *  0.30 = 工程中位（沿族带——iris/hem/oph/hosta/zeph 同值；槽 5/6/7
   *  覆写）。【机制 = 家族共性；幅度 = 工程设定无现实基准】 */
  clumpAsymmetry: 0.3,

  // ── fan 构件与基生叶卡（fan 组空——裁定 1 零值谱位）──
  /** 丛簇 fan 数。**0 = fan 构件缺位茎生体首例**（种级描述**无基生叶句**
   *  ——「茎直立……不分枝。叶对生，少有互生或3叶轮生」[1] ＝ "Stem
   *  simple, erect… Leaves opposite" [5] 全部叶为茎生叶、基生叶在种级
   *  形态描述中缺位 = 成株观感主体为茎 + 茎生叶的直证输入〔Spec 差异面
   *  2 Verified-by-absence〕+ P1 双问叶沿茎上延全茎生 ⊃ 证——**族内
   *  fanCount 谱位 0 端补全**〔iris/hem/oph/hosta/zeph 全 fan 主体后第
   *  六成员首缺位；契约侧 D31.2 零值谱位补记已执行——herbShapeProfile
   *  修订记档三〕；fan 组空 D15 空组同构）。【结构计数类：槽间恒等】；
   *  【fan 数机制 = 家族共性；值 = 本资产特有（无基生叶句缺位直证
   *  Verified-by-absence [1][5]+P1 工程裁定）】 */
  fanCount: 0,
  /** fan 内叶数（**空转占位 0**——fanCount 0 下 fan 组空的数组侧同构
   *  （branchT []/caulineLeafT 空组同型；值无消费点、rng 零消费——模块
   *  头算术摘要 fan 项归零；按 0 占位使任何意外部分消费立即退化为可见
   *  零产出，fail-fast）。【结构计数类：槽间恒等】【工程设定——空转
   *  占位（fan 采样计划位在 fan 缺位下空语义）】 */
  fanLeafCount: 0,
  /** fan 扇形展开角域下限（度——**空转占位 0**：fanCount 0 下无 fan 平面
   *  内展开消费点〔fanSpread/fanArch/fanLeafCount 三者 = fan 内姿态组
   *  整体空转；fanBaseRadius 例外沿承消费见下〕；0 占位 fail-fast 同
   *  上——值无现实依据不编造）。【工程设定——空转占位（连续参数位的
   *  零值端记档）】 */
  fanSpreadMin: 0,
  /** fan 展开角域跨度（度——空转占位 0，同上）。【工程设定——空转占位】 */
  fanSpreadSpan: 0,
  /** fan 外弯拱曲率（0-1——空转占位 0，同上；茎生体姿态由茎管游走 +
   *  茎生叶俯仰/扭转承载，不消费本位）。【工程设定——空转占位】 */
  fanArch: 0,
  /** fan 基盘散布半径 / 整株高（**消费语义沿承 = 茎基散布半径比**——
   *  裁定 1：fan 缺位下本字段为本 fan 组唯一沿承消费位；丛生机制 =
   *  **短根茎 + 前年侧芽成茎**〔FOC 属级 "Rhizome short, fleshy or
   *  woody… Flowering stem arising from lateral bud of previous year"
   *  [6] 直证——族内丛生机制第五型：根状茎散布 ∥ 短根状茎 ∥ 走茎 ∥
   *  鳞茎分生 ∥ 短根茎侧芽〕→ 茎基自根茎基盘圆域散布发射（rank 均布
   *  确定性规则零 rng——模块头设计②））。**工程换算 0.20**（丛幅半宽
   *  ~0.19m〔0.75 × 0.50 / 2〕× 发射域 ~53% ≈ 0.10m / 0.50m——短根茎
   *  侧芽密聚端〔vs 麦冬走茎 0.34 散开端 / zeph 鳞茎 0.28 密聚的谱位
   *  邻域〕；涌现冠幅对 clumpWidthRatio 探针核对〔近缘带 30-60 换算〕）。
   *  【机制 = 家族共性；值 = 本资产特有（丛生机制属级直证 Verified [6]
   *  + 密聚语义工程换算）】 */
  fanBaseRadius: 0.2,
  /** 叶卡宽域下限（**宽 / 整株高** 比率——真比例 1:1 肉质长圆叶卡
   *  allometric 定比；**本资产消费位 = 茎生叶卡**〔fan 缺位——茎生叶即
   *  体量主体层，叶域由茎生叶卡消费：消费语义记档 organization.md §3.5
   *  ——fan 语义广义消费 hosta spiral 先例的极端端（fan 整体缺位）〕；
   *  从真叶宽 2-3.5〔FRPS [1]〕/ 2-5.5〔FOC [5]〕**两卷分置并集带 2-5.5
   *  消费**〔Spec 冲突显式记档不折中——裁定/派遣 ruling 4〕× h 0.30-0.70
   *  起步校准〕）。0.052-0.066 × h → 涌现宽典型（h 0.50）2.6-3.3cm ⊂
   *  FRPS 主窗 2-3.5 直配（并集带 2-5.5 中段）；极端配对（h 0.30 下端
   *  1.6-2.0cm 微低 2 下界 / h 0.70 上端 3.6-4.6cm ⊂ FOC 上带微超 FRPS
   *  3.5——两卷分置并集消费记档）域内现实记档——同 iris/oph/zeph 口径；
   *  叶尺度差异轴主载体（槽 3/4 覆写——叶:序层比例轴的叶尺度侧）。
   *  【机制 = 家族共性；值 = 本资产特有（真叶域 Verified [1][5] 两卷
   *  并集 × allometric 映射）】 */
  leafWidthRatioMin: 0.052,
  /** 叶卡宽域跨度（比率域宽——茎生叶间叶幅散布）。【同上】 */
  leafWidthRatioSpan: 0.014,
  /** 叶卡长宽比域下限（叶长 = 宽 × 长宽比涌现——**肉质长圆-卵状长圆叶
   *  身份域**：Spec aspect 数学域 **1.3-3.5**〔4.5-7cm × 2-3.5〔FRPS〕
   *  /2-5.5〔FOC〕并集带配对推断 Inferred [1][5]——长宽独立域的交叉
   *  极值 4.5/3.5 ≈ 1.29 与 7/2 = 3.5〕工程主带直配——**族内 aspect
   *  第六档：长圆肉质端**（剑形 12.5-15.0 ∥ 带状 26-36 ∥ 细线 100-120
   *  ∥ 宽卵 1.2-2.0〔hosta 近邻互证更纵带〕∥ 细线二 60-100 后与 hosta
   *  近邻的长圆中带）；**无柄**（sessile [1][5] 双源——有柄谱位
   *  〔hosta〕不适用，**叶长语义 = 全长直配**）；卡内长圆轮廓 / 基部
   *  渐狭 base attenuate / 先端急尖-钝两可域 / 缘疏锯齿 / 肉质厚挺感
   *  归 3b SDF 内部不进本域）。【叶身份：槽间恒等】【长宽比域类 = 家族
   *  共性；值 = 本资产特有（真叶长/宽独立域配对推断 Inferred [1][5]——
   *  aspect 由长宽数值推导）】 */
  leafAspectMin: 1.3,
  /** 叶卡长宽比域跨度（1.3-3.5——并集带配对数学域直配）。【叶身份：槽间
   *  恒等】【同上】 */
  leafAspectSpan: 2.2,

  /** 茎构件（3a 消费——**葶广义化承体**：粗壮直立茎 = 葶构件放大〔裁定 1
   *  ——族内参考系首次茎生体：茎 = 唯一竖线 + 体量主体承载 + 序挂点；
   *  fan 缺位下无 fan 对照的「茎即整株」极端端〕+ 茎顶密簇序结构基；
   *  花序器官尺寸 = HYLOTELEPHIUM_INFLORESCENCE_PARAMS 资产私有组）。 */
  scape: {
    /** 丛簇茎数（= 工程葶数位——多茎丛簇的拓扑基）。Spec Unknown⑦（每丛
     *  茎数全源无直句）+ P1 双问 3-4 茎照片锚 → **工程定档 4**（3-4 带
     *  上端——序冠盖度〔4 序 × Ø 7-11 on 丛幅 30-60 的 ~1/5-1/3 冠盖
     *  读向〕+ 密簇序预算位共构取档；短根茎侧芽丛的丛级账目〔FOC 属级
     *  机制直证 [6]〕）。【结构计数类：槽间恒等】；【茎数机制 = 家族
     *  共性〔葶数位的茎消费〕；值 = 工程设定（P1 双问照片锚 + 冠盖度/
     *  预算位依据记档——Spec Unknown⑦ 工程定档）】 */
    scapeCount: 4,
    /** 茎高度比率域下限（高 / 整株高——**茎顶即包络顶谱位**：hem 高出型
     *  0.85-1.00 同型的**无 fan 对照极端端**〔茎为唯一竖线、无叶丛对照
     *  ——茎高 ≈ 整株高的工程带 0.92-1.00，茎顶即整株包络顶、顶生序
     *  并入茎高上沿〕；涌现茎 0.276-0.70m ⊂ 志书茎带 30-70cm [1][5]
     *  （下端微低 30 属极端配对记档）；**茎高即整株高的直读端**——vs
     *  鸢尾近等高 [0.68, 1.02] ∥ 萱草/hosta 高出型 [0.85, 1.00] ∥ 麦冬
     *  低出型 [0.30, 0.80]：herb 契约 scapeHeight 族内谱位第六人口）。
     *  【机制 = 家族共性；值 = 本资产特有（茎高双源 Verified [1][5] ×
     *  茎高即整株高语义工程映射）】 */
    scapeHeightMin: 0.92,
    /** 茎高度比率域跨度（0.92-1.00——茎顶即包络顶全域带内散布；恒不破
     *  「茎顶即包络顶」谱位语义〔上限 1.00 = 茎顶至多齐包络顶〕）。【同
     *  上】 */
    scapeHeightSpan: 0.08,
    /** 茎径 / 整株高（茎管圆截面半径比——**粗壮肉质茎 cm 级档**：Spec
     *  Unknown① 本种茎粗无直句 → 近缘 "thick, fleshy stems" NC State
     *  [9] + P1/P3 双问 thick/fleshy/stout 读向 Inferred → **工程定档
     *  0.010** ≈ Ø 6-14mm across h 0.30-0.70（典型 Ø 10mm cm 级——
     *  **vs 先例 mm 级葶管的量级差分**：hosta 0.0035 ≈ Ø 2.8-5.6 /
     *  萱草 Ø 6.7 / 鸢尾 Ø 5.5 / zeph 0.0028 ≈ Ø 0.8-1.7——葶广义化
     *  承体的径侧放大〔茎承体 vs 葶花器的结构差〕；粗茎圆度消费位）。
     *  【机制 = 家族共性；值 = 工程设定（粗壮定性 Inferred [9]+P1/P3 +
     *  cm 级量级工程档）】 */
    scapeRadiusRatio: 0.01,
    /** 每茎短侧枝数。**0 = 茎单一不分枝**（「茎直立，高30-70厘米，不分
     *  枝」FRPS [1] ＝ "Stem simple" FOC [5] 志书双源 + Unbranched
     *  fleshy stems NC State [9] 参照 + P1 双问 unbranched——**三源直证**
     *  〔P1「上部分枝」读向 = 复聚伞次级花梗误读候选记档——照片侧不
     *  承重，志书双源承重〕；**零值第四例**〔oph/hosta/zeph 后——
     *  branchT = [] 同空、D15 空组同构〕；聚伞次级梗归序内部 organ 花
     *  点层不建管〔裁定 4〕）。【结构计数类：槽间恒等】【机制 = 家族
     *  共性；值 = 本资产特有（不分枝三源 Verified [1][5][9]+P1 消费
     *  裁定）】 */
    branchCount: 0,
    /** 短侧枝挂点 t 序列（长度 = branchCount = 0——空数组，零值谱位的
     *  数组侧同空）。【结构计数类：槽间恒等】【工程设定——采样计划位
     *  （空）】 */
    branchT: [],
    /** 每茎茎生叶数。**12 = 大值首例·体量主体层**（「叶对生，少有互生
     *  或3叶轮生」FRPS [1] ＝ "Leaves opposite, rarely 3-verticillate"
     *  FOC [5] 对生主序双源 → **对生 6 对主档上端**〔5-6 对工程带取 6
     *  ——密叶叠置体量读向 + 预算带 40-48 上端 ⊂ Step 1 预估 ~44 卡〕；
     *  3 轮生偶现「少有」端不入主档〔3a 确定性 hash 人口候选记档——
     *  同 t 对改三方方位、不改计数账目〕；**族内 caulineLeafCount 谱位
     *  第五人口全谱反转**：iris 1-2 ∥ hem 0 ∥ oph 0 ∥ hosta 2 ∥ zeph
     *  0 ∥ **hylotelephium 12**——茎生叶从伴生位反转为体量主体层〔裁定
     *  1：体量主体从基生 fan 反转为茎生叶〕；叶宽/长宽比域沿承消费
     *  〔leafWidthRatio/leafAspect 字段——消费位 = 茎生叶卡记档〕）。
     *  【结构计数类：槽间恒等】【机制 = 家族共性；值 = 本资产特有（对生
     *  双源 Verified [1][5] × 6 对主档工程取档）】 */
    caulineLeafCount: 12,
    /** 茎生叶挂点 t 序列（沿茎轴弧长——**对生 6 节对的成对等值序列**：
     *  相邻两叶同 t = 对生节位〔方位 = 节基方位 ±180° 对生 + 节间 ±90°
     *  十字交替——零 rng 确定性方位规则，裁定 2；每叶独立 rng 6 draw 抖
     *  动见模块头算术摘要〕；**中下部集中分布 0.12-0.72**——「茎生叶沿
     *  茎中下部集中、上部裸段」P1 双问直证〔R2 裸茎段 ≈25% 读向——
     *  0.72-1.0 裸段 ≈28% 贴齐；0.12 下限 = 基部叶位起〕+ 节距下密上疏
     *  〔0.09/0.10/0.12/0.14/0.15 递增——肉质密叶基部堆叠读向 P4 ⊃
     *  证〕；长度 = caulineLeafCount = 12）。【结构计数类：槽间恒等】
     *  【工程设定——采样计划位（中下部集中定性 Verified P1 双问 + 节位
     *  分布工程）】 */
    caulineLeafT: [
      0.12, 0.12, 0.21, 0.21, 0.31, 0.31, 0.43, 0.43, 0.57, 0.57, 0.72,
      0.72,
    ],
    /** 茎管径向分段。**工程定档 5**（Ø ~10mm cm 级粗茎的圆度档——粗茎
     *  近景可见性高于 mm 级葶管〔oph/zeph radial 4 细管档〕；**hosta
     *  radial 5 同拓扑**——Step 1 候选 5×5/5×6 取 5×5：管面 4×50=200
     *  与预估逐位对齐）。【结构计数类：槽间恒等】【工程设定（面数档）】 */
    radial: 5,
    /** 茎管环段数。**工程定档 5**（0.28-0.70m 直立粗茎的轴向分段——
     *  hosta segs 5 同档〔高葶带起步〕；游走 2×segs = 10 draw/茎 的
     *  分段基——模块头算术摘要）。【结构计数类：槽间恒等】【工程设定
     *  （面数档）】 */
    segs: 5,
  },
};

/**
 * slot-1 小体量端组合（**本资产体量档差异轴下段**）：**幼龄/营养期低丛
 * 茎生体 ≈0.35m**（全典型带 [0.30, 0.70] 下段——幼丛/新栽个体〔P4 石家庄
 * 7 月营养期低丛密叶相的同带高位端——15-25cm 幼丛 ⊂ 带下沿下域外幼态，
 * 本槽 = 带内营养相〕；域 [0.30, 0.40] ⊆ 全典型带〔下界 0.30 = 志书茎高
 * 下沿带界贴边〕）。组合：体量域下移 + 冠幅比抬（0.84 低丛 mounded 丘状
 * ——P4 密叶堆叠读向）+ 茎基收（0.17 幼龄侧芽密聚）+ 节间密相（叶域上移
 * 0.056-0.070——幼株叶大密叠）。其余贴标准（小体量 = 尺度维差异非形态维
 * ——fan/茎结构计数恒等）。
 */
const HYLOTELEPHIUM_SLOT1_PROFILE: HerbShapeProfile = {
  ...HYLOTELEPHIUM_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈0.35m（全典型带下段——P4 营养期低丛相带内高位端；
   *  下界 0.30 = 志书茎高下沿带界贴边；15-25cm 幼丛域外幼态记档）。
   *  【本资产特有（营养期体量域槽内展开）】 */
  heightDomain: [0.3, 0.1],
  clumpWidthRatio: 0.84,
  fanBaseRadius: 0.17,
  leafWidthRatioMin: 0.056,
  leafWidthRatioSpan: 0.014,
};

/**
 * slot-2 大体量端组合（体量档差异轴上段）：**成熟多茎盛花大丛 ≈0.63m**
 * （全典型带上段——志书茎带上端 70cm 个体；域 [0.56, 0.70] ⊆ [0.30,
 * 0.70]——上界 0.70 = 志书带上界贴边〔>0.70 域外记档〕）。组合：体量域
 * 上移 + 冠幅比收（0.66 竖向主导强端——高茎窄丛）+ 茎基放（0.23 多代
 * 侧芽散布）+ 叶域微收（0.050-0.064 高茎叶比降）+ 序显读（葶高域带上沿
 * 0.94-1.00）。
 */
const HYLOTELEPHIUM_SLOT2_PROFILE: HerbShapeProfile = {
  ...HYLOTELEPHIUM_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈0.63m（全典型带上段——上界 0.70 志书带上界贴边）。
   *  【本资产特有（栽培丛体量域槽内展开）】 */
  heightDomain: [0.56, 0.14],
  clumpWidthRatio: 0.66,
  fanBaseRadius: 0.23,
  leafWidthRatioMin: 0.05,
  leafWidthRatioSpan: 0.014,
  scape: {
    ...HYLOTELEPHIUM_SLOT0_PROFILE.scape,
    /** 茎高域：大体量端带上沿（成熟盛茎相——涌现 0.94-1.00 × h 茎顶满
     *  包络；恒 ⊂ 工程带 [0.92, 1.00] 上段不破「茎顶即包络顶」语义）。
     *  【本资产特有（成熟高茎相工程映射）】 */
    scapeHeightMin: 0.94,
    scapeHeightSpan: 0.06,
  },
};

/**
 * slot-3 叶盛端组合（**叶:序层比例轴叶盛端**——茎生叶尺度大 + 茎高比带内
 * 下压）：**营养生长盛个体**（肉质叶层厚、序相对沉叶冠——非花期/营养相
 * 叶量主导读向〔Inferred——P4 营养期密叶相〕）。组合：叶宽比域上移
 * （0.058-0.072——茎生叶尺度相对大 = 本资产叶尺度差异轴载体，涌现宽典型
 * ~2.9-3.6cm 贴 FRPS 主窗上段）+ 冠幅比放（0.82 叶量宽展——mounded）+
 * **茎高域带内下压**（0.92-0.96——序近冠面；恒不破茎顶即包络顶语义）。
 */
const HYLOTELEPHIUM_SLOT3_PROFILE: HerbShapeProfile = {
  ...HYLOTELEPHIUM_SLOT0_PROFILE,
  leafWidthRatioMin: 0.058,
  leafWidthRatioSpan: 0.014,
  clumpWidthRatio: 0.82,
  scape: {
    ...HYLOTELEPHIUM_SLOT0_PROFILE.scape,
    /** 茎高域：叶盛端带内下压（营养相——涌现 0.92-0.96 × h，叶冠厚、序
     *  近冠面仍茎顶即包络顶；恒 ⊂ 工程带 [0.92, 1.00] 下段）。
     *  【本资产特有（营养相读向 Inferred 工程映射）】 */
    scapeHeightMin: 0.92,
    scapeHeightSpan: 0.04,
  },
};

/**
 * slot-4 序盛端组合（叶:序层比例轴序盛端——茎生叶尺度小 + 茎高比高）：**
 * 盛花显读个体**（冷粉序冠高出显读强端——P3 盛花帧序为冠读向〔Inferred〕）。
 * 组合：叶宽比域下移（0.046-0.060——叶相对小让位序冠）+ **茎高域带上沿
 * 抬满**（0.96-1.00——茎顶满包络、序冠顶置）+ 冠幅比收（0.70 高茎窄丛
 * 竖向主导）+ 茎基收（0.18）。
 */
const HYLOTELEPHIUM_SLOT4_PROFILE: HerbShapeProfile = {
  ...HYLOTELEPHIUM_SLOT0_PROFILE,
  leafWidthRatioMin: 0.046,
  leafWidthRatioSpan: 0.014,
  clumpWidthRatio: 0.7,
  fanBaseRadius: 0.18,
  scape: {
    ...HYLOTELEPHIUM_SLOT0_PROFILE.scape,
    /** 茎高域：序盛端带上沿抬满（盛花显读相——涌现 0.96-1.00 × h，茎顶
     *  即整株包络顶、序冠顶置显读；恒 ⊂ 工程带上段〔P3 序为冠读向工程
     *  映射〕）。【本资产特有（盛花显读 Inferred 工程映射）】 */
    scapeHeightMin: 0.96,
    scapeHeightSpan: 0.04,
  },
};

/**
 * slot-5 疏朗端组合（**丛簇密度轴疏端**——表观茎密度低读向）：**开散茎丛
 * 个体**（茎基散布大 + 冠幅宽——丛内透光疏朗读向〔Inferred〕）。组合：
 * 茎基放（0.26 侧芽散布开域）+ 冠幅比顶（0.88——本资产竖向主导工程带
 * 0.6-0.9 上段）+ 丛形微散（asymmetry 0.34）。
 */
const HYLOTELEPHIUM_SLOT5_PROFILE: HerbShapeProfile = {
  ...HYLOTELEPHIUM_SLOT0_PROFILE,
  clumpWidthRatio: 0.88,
  clumpAsymmetry: 0.34,
  fanBaseRadius: 0.26,
};

/**
 * slot-6 密聚端组合（丛簇密度轴密端——表观茎密度高读向）：**密聚茎簇**
 * （茎基紧聚 + 冠幅收——路缘带状密植 / 新分生密丛读向〔P4 密聚语境帧
 * Inferred〕）。组合：茎基收（0.15 短根茎紧聚）+ 冠幅比收（0.62——工程
 * 带 0.6-0.9 下段）+ 丛形规整（asymmetry 0.26）。
 */
const HYLOTELEPHIUM_SLOT6_PROFILE: HerbShapeProfile = {
  ...HYLOTELEPHIUM_SLOT0_PROFILE,
  clumpWidthRatio: 0.62,
  clumpAsymmetry: 0.26,
  fanBaseRadius: 0.15,
};

/**
 * slot-7 组合槽（**大体量 × 疏朗**——成熟开散大丛）：**成熟开散大丛
 * ≈0.56m**（全典型带中上段 × 疏端的多维组合〔P1 半野生草地边缘成熟丛带
 * 的个体内读向——域 [0.46, 0.66] ⊆ [0.30, 0.70]〕）。组合：体量域中上
 * 段 + 茎基放（0.25）+ 冠幅比高（0.86 开散宽丛）+ 丛形偏侧（asymmetry
 * 0.36——草地边缘/坡地偏侧展丛读向〔rock gardens/borders/slopes 应用位
 * [8] + P1 草地边缘语境帧〕）。
 */
const HYLOTELEPHIUM_SLOT7_PROFILE: HerbShapeProfile = {
  ...HYLOTELEPHIUM_SLOT0_PROFILE,
  /** 体量域：组合槽中上段 ≈0.56m（成熟开散丛——P1 草地边缘带个体上段；
   *  域 ⊆ [0.30, 0.70] 全典型带）。【本资产特有（体量 × 疏密多维组合）】 */
  heightDomain: [0.46, 0.2],
  clumpWidthRatio: 0.86,
  clumpAsymmetry: 0.36,
  fanBaseRadius: 0.25,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（**体量 × 叶:序层比例 × 丛簇密度**三差异轴展开——沿族
 * 先例〔iris 体量 × 叶:葶比例 × 疏密 / hem 体量 × 葶高出幅度 × 疏密 /
 * oph·hosta·zeph 体量 × 叶:花(果)层比例 × 疏密〕同构：hylotelephium
 * 茎顶即包络顶——叶:序轴的读向为**冷粉序冠显隐**〔slot-3 叶盛 = 茎高比
 * 0.92-0.96 带内下压序近冠面 / slot-4 序盛 = 0.96-1.00 带上沿序冠顶置
 * ——工程带 [0.92, 1.00] 带内浮动恒不破「茎顶即包络顶」谱位语义〕；
 * 丛簇密度轴 = 表观茎密度读向（**茎数 4 结构计数恒等**——表观密簇差异
 * 由 fanBaseRadius〔茎基散布〕+ clumpWidthRatio 连续参数承载，zeph
 * 「fan 数与葶数轴不进槽差异」同型纪律；「茎数三轴差分」的表观侧承载
 * 记档）；体量带 0.30-0.70m ⊆ 全典型带（slot-1 小体量 ≈0.35 / slot-0
 * 锚全典型带 0.30-0.70 / slot-7 组合 ≈0.56 / slot-2 大体量 ≈0.63——
 * 落 iris 0.30-0.45 与 hosta 0.40-0.80 带间中端，Baseline Diff 体量轴
 * 第六点）；冠幅带 0.62-0.88 ⊂ 竖向主导工程带 0.6-0.9。**结构计数类**
 * （fanCount 0 / fanLeafCount / scape.scapeCount·branchCount·
 * caulineLeafCount·branchT·caulineLeafT 长度·radial·segs）与**叶身份
 * 类**（叶长宽比域 1.3-3.5——无柄全长语义）由差量展开继承**逐位恒等**
 * （茎组嵌套对象经 scape 整组覆写展开——计数位逐位同值 = 面数与 rng
 * 消费次数恒等〔334/株/槽——模块头算术摘要〕的结构性保证）；槽差异
 * 全部落连续形态参数（伪差异禁止）；**双卡分源位不在槽 profile**（preset
 * 维——HylotelephiumCardPresetId 槽外恒定）。morphSeed 路由见
 * assets/asset_herb_hylotelephium.asset（Step 3a 交付）。
 */
export const HYLOTELEPHIUM_SHAPE_PROFILES: HerbShapeProfile[] = [
  HYLOTELEPHIUM_SLOT0_PROFILE,
  HYLOTELEPHIUM_SLOT1_PROFILE,
  HYLOTELEPHIUM_SLOT2_PROFILE,
  HYLOTELEPHIUM_SLOT3_PROFILE,
  HYLOTELEPHIUM_SLOT4_PROFILE,
  HYLOTELEPHIUM_SLOT5_PROFILE,
  HYLOTELEPHIUM_SLOT6_PROFILE,
  HYLOTELEPHIUM_SLOT7_PROFILE,
];
