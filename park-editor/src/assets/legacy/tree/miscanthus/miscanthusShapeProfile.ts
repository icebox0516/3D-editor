/**
 * runtime/procedural/tree/miscanthus/miscanthusShapeProfile —— 芒（园艺语境
 * 泛称「芒草」）shapeProfile 数值面（T015.7 Step 2，草本家族契约**第七例实例化
 * = 转正定稿后纯消费第五例——轻轨常轨第五例**（D46：herb Baseline 015.1h +
 * herbFamilyHarness 就位消费；Probe 归族门 015.10 前置）——契约 =
 * ../herb/herbShapeProfile（HerbShapeProfile 转正定稿 2026-10-23，D37.2；本例
 * 23 字段纯消费零结构改动、无 D31.2 补记项。若现字段缺口即停手报主代理走
 * D31.2，不静默改契约）。
 *
 * 职责：芒 *Miscanthus sinensis* Andersson（禾本科 Poaceae（= Gramineae 异名
 * 同科）芒属——**项目新科第七位**〔鸢尾/阿福花/天门冬/天门冬/石蒜/景天后〕；
 * 「芒草」中文泛称覆盖芒/五节芒/荻混称域——种界判据链（主轴 ≤1/2 花序长 ∥
 * 小穗 4.5-5mm ∥ 膝曲芒 ∥ 秆 1-2m 四判据）防混入；'Gracillimus'/'Morning
 * Light'/'Zebrinus'/'Silberfeder' 品种域斑叶/矮型/迟穗谱域外记档归族门变体线）
 * + 地被/草本族第七成员 + **禾草双层株型族内首次显式**（fan 密丛最密端新高 +
 * 秆穗高出层——叶丛层 0.7-1.0m 喷泉密丛 + 秆穗层 1.5-1.8m 高出竖线的两层高差
 * 0.5m+ S2 双问直证）+ **穗轴形态语言族内首例**（序级真比例穗面卡——花型谱系
 * 第十六式候选「圆锥穗系羽穗卡」）+ 长带状禾草叶 aspect 第七位 + 第八绿（中绿
 * -灰绿带粉霜谱位）+ 银白穗色轴第七位（银白主档 + 粉紫新穗端双色梯度 posHash
 * 门）+ 花建账跨族第十四例·草本第六例 + 果不建模第二十三例 + 落叶宿根第七点
 * （冬态保留 Constraints 记档）+ 体量族内最大端新高（1.2-1.8m）丛簇体量 /
 * fan 构件 / 秆（葶广义化承体）结构与秆顶穗面卡器官参数的**数值面**。全部数值
 * 依据 docs/research/miscanthus-reference.md（**Spec Version 1.0**，2026-10-27
 * 落盘——主代理 D38 终审 PASS 零修正；开工前 Spec Version 一致性校验通过
 * 〔任务书头 @1.0 = 当前 Spec 1.0〕）芒草自己的现实事实重定；逐字段三标注 +
 * Evidence Status 沿族先例（iris/hemerocallis/ophiopogon/hosta/zephyranthes/
 * hylotelephium）组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（015.7 任务书 Step 1，2026-10-27——执行依据
 *    不再复议）──
 *   裁定 1 **穗轴形态语言 = 秆（葶广义化承体 hyl 先例）+ 序级真比例穗面卡**
 *   （第十六式候选「圆锥穗系羽穗卡」）：scapeCount = 秆数 6（分蘖成秆 S2 照片
 *   3-6 工程主档）/ scapeHeight 0.92-1.00（秆顶即整株包络顶——hem/hyl 高出型
 *   同型）/ scapeRadiusRatio mm 级粗秆档（Ø 3-10mm〔FOC〕——hyl cm 级 Ø 6-14
 *   细端邻接 / zeph Ø 0.8-1.7 粗端邻接的中间档）/ branchCount 0（FOC
 *   unbranched 直证——穗分枝不建管）/ caulineLeafCount 0（裸秆——FOC leaves
 *   basal and cauline 存在但秆高出段裸出 + 茎生叶弱小归叶丛层记档）；花序 =
 *   秆顶单一位挂点 + 穗面卡 = 整序大卡 1:1（序 15-40cm 大型丝毛体即视觉主体
 *   ——vs hyl 花点统计卡的整序大卡差分）；穗分枝管不建模（mm 级径 10-40 枚
 *   建管面数爆炸 + 远读不可辨单枝）。裁定 2 **密丛禾草双层株型**：fanCount 8
 *   × fanLeafCount 12 = 96 卡**族内最密端新高**（vs oph 80）+ heightDomain
 *   [1.20, 0.60]（**族内最大端新高**——跨成员差至 12×）+ clumpWidthRatio
 *   0.75-1.05（园艺等径偏宽读向）+ fanSpread 开展放射中宽档 + fanArch 弓垂拱
 *   喷泉姿（hem 0.72-0.90 谱带内候选 3a 实测定档）；丛生机制 = 分蘖密丛
 *   （caespitose tillering——族内第六型，hyl 短根茎侧芽同型候选）。裁定 3
 *   长带状禾草叶 SDF 第七位（aspect 30-55 中间带）+ 中肋白亮线色层（Inferred
 *   档）+ 第八绿（中绿-灰绿带粉霜谱位 3b 定锚）+ 秋色转铜黄谱域外记档归
 *   Constraints/族门。裁定 4 **穗色轴第七位 = 银白主档 + 粉紫新穗端双色梯度**：
 *   default 盛穗相 = 转色中期混生谱——**穗双色人口门**（posHash 阈值门 hyl
 *   蕾-开先例直接承接：newSpikeFraction ~0.35 粉紫红端 + 0.65 银白主档端）+
 *   净穗轴口径（双帧差分 default−foliage 穗层仅 default）+ 银白端高亮低饱双阈
 *   / 粉紫端弱双正窗双窗判定归 3c/4 量化记档。裁定 5 花建账跨族第十四例·草本
 *   第六例（三判据全过 + **朵级真比例不适用**——小穗 4-6.5mm ≪ 链下界 3.5cm
 *   → 序级穗面卡承载）。裁定 6 presets = **default 盛穗 ∥ foliage 纯叶丛**
 *   （卡序反转惯例跨族第十四例·herb 第七例）+ **scapeClosesAtAlt = true
 *   标准型**（生殖秆 = 花器承体可关、foliage 管面恒 0——vs hyl 例外行 false
 *   的株型本体不可关差分：芒草 fan 密丛即株型本体）+ LOD 预估 High ≈
 *   450-510 ⊂ ≤2000 / Mid 掩码 424-504 带内（measured-only 候选预授权）/
 *   Low 管降档 152-184 ⊂ [130,300] + M8 机位档（1.5m ×~7 ≈ 10.5m——hem 后
 *   体量序列第二点；M3/M8 与 VIEW_TARGET_Y ~0.55 双层中点候选均 3c 实测）。
 *   裁定 7 果不建模第二十三例（颖果 2mm 亚像素三判据否决）+ 短根茎地下不建模
 *   （族内地下器官线不新开型）+ 落叶宿根第七点（**冬态保留语义——冬相 = 全株
 *   枯黄宿存非消失**，双 .edu 直句；无 winter 键记档 Constraints 归族门）。
 *   裁定 8 风动谱位（3b 输入）：禾草柔叶高摆幅端候选（族内最高端判定 3b）+
 *   秆层独立摆档（粗秆低柔度微弯 + 穗头随动）+ 丝毛穗面高透候选（0.3-0.4 档
 *   族内新高）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛穗 ∥ foliage 纯叶丛——「同槽同
 *    消费次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承六先例同构 /
 *    观花子域卡序反转惯例跨族第十四例纯消费——观穗资产 default 即身份卡）──
 *   ① 丛簇骨架（fan 位 / fan 内叶位 / 秆位 / 穗面卡候选）生成**全程不读
 *      preset**——两卡源逐位同流（同 seed 同骨架）；
 *   ② **秆位零 rng 确定性规则**：scapeCount 6 秆自 fanCount 8 fan 的 rank
 *      错位确定性选取（族基线葶分配规则——不消费 rng）；**穗面卡位零 rng**：
 *      秆顶 t 1.0 确定性直挂（hyl 茎顶序同构）；**穗双色人口门零 rng**：
 *      newSpikeFraction 人口 = 确定性 hash（seed × 穗卡位）路由——不消费 rng
 *      流（hyl budFraction 蕾-开门先例同构——门在卡内容路由层）；小穗点阵位
 *      = posHash 确定性散布（hyl 花点 + oph 果位先例同构）；
 *   ③ preset 差异全部落在「消费后映射」：default = 秆系统全链保留（秆管 +
 *      穗面卡 → 银白/粉紫双色 posHash 路由 + 丝毛梳齿点阵纹理）；foliage =
 *      **葶系统全链路由关闭**（**scapeClosesAtAlt = true 标准型**——秆 =
 *      生殖层花器承体可关，管面恒 0；vs hyl 例外行 false：茎管 = 茎生体骨架
 *      不可关——芒草 fan 密丛即株型本体，秆穗 = 生殖高出层〔裁定 6〕；秆系统
 *      候选足额生成后不进 buffer——rng 消费恒等不破；herbFamilyHarness
 *      dualCard 断言标准型消费〔基线成员行 true——hyl 例外行后回归标准〕，
 *      穗器官层 alt=0 断言资产测试侧自锁〔Step 3a〕）；
 *   ④ 对账不变量：**default.卡面 = foliage.卡面（fan 叶卡 96）+ 葶系统卡面
 *      （穗面卡 6）= 102**——结构性差分账目（双卡几何互异）；**管面 default
 *      300 / foliage 0**（对账含管面差分项——标准型管随葶系统关）；**穗双
 *      色门无人口门参数几何二态**（色层路由非几何二态——posHash 门不消费
 *      rng 流）；**preset 维零 profile 字段**（herb 契约无 preset 寻址路径）
 *      = 双卡 rng 恒等的结构性保证（schema 封闭纪律）。
 *
 * ── rng 派生算式（模块头算术摘要——**3a 测试侧自检断言锚**〔本 Step 不建
 *    测试〕：rngLedger 总量 + 分项展开，拦截笔误类缺陷〔012.1 childPlan 笔误
 *    实证〕；族 rng 全组合恒等纪律 Step 1 直接继承项）──
 *   总量 = 2 + fanCount 8 × 3 + fanCount 8 × fanLeafCount 12 × 5 + 秆
 *   scapeCount 6 × [1 + 2×segs 5 + branchCount 0 + caulineLeafCount 0 × 6
 *   + 穗卡消费 2] = 2 + 24 + 480 + 6 × 13 = **584 rng/株/槽（跨槽恒等）**
 *   （族 rngLedger 谱 393〔iris〕/818〔hem〕/581〔oph〕/449〔hosta〕/214
 *   〔zeph〕/334〔hyl〕后第七成员新增——密丛 96 卡大账目 + 双层管系中位）：
 *   · 2 全株 = ① heightDomain 涌现（h = min + rng×span）② 丛簇整体方位
 *     旋转；
 *   · fan 位 8 × 3 = 24（fanSpread 域 1 + fan 方位 1 + fan 发射散布 1——族
 *     基线 fan 位消费谱 × fanCount 8）；
 *   · fan 内叶位 8 × 12 × 5 = 480（每叶 5 draw = 宽域 1 + 长宽比域 1 + 扇内
 *     方位偏移 1 + 俯仰 1 + 微尺度 1——hyl 茎生叶 6 draw 谱〔宽/比/方位/
 *     俯仰/扭转/微尺度〕的 fan 叶版去扭转位：禾草扁平叶扭转弱表达 + fan 姿态
 *     曲率由 fanArch fan 级承载〔Step 1 密丛大 fan 改写面的叶位侧〕）；
 *   · 每秆 6 × [13] = ① 秆高域 1（scapeHeight min + rng×span）② 秆管游走
 *     2×segs = 10（每环 x/y 两向微游走——粗秆低柔度微幅；秆位 = rank 错位
 *     选取确定性规则零 rng〔设计②〕）③ branch 位 0（branchCount 0——零值
 *     谱位零消费）④ 茎生叶 0 × 6 = 0（caulineLeafCount 0 裸秆零消费——消费
 *     次数与数据分支无关纪律的零值端）⑤ 穗面卡 2（序长域 1 + 序开展角域 1
 *     ——organ 组仅此两位 rng 消费）；
 *   · **organ 零 rng 注记**：穗面卡位（秆顶直挂）/ 穗双色人口门（newSpike
 *     Fraction）/ 小穗点阵位 / 分枝梳齿纹理排布 = posHash 确定性派生（hyl
 *     budFraction 门 + oph 果位 + zeph 花位先例）——不消费 rng 流。
 *
 * ── 秆顶穗面卡记档带（序级真比例器官参数面——MISCANTHUS_PLUME_PARAMS 资产
 *    私有组，家族契约无花卡字段〔013.1 micromalus 先例语法 + 六先例器官组
 *    组织同构〕；边界：穗面卡拆层与 v 域由 3a/3b 定，参数面不越界）──
 *   着序公式（FRPS 属级「顶生圆锥花序大型」直句 [1] + FOC panicle terminal
 *   [2]）：**1 序/秆顶生单位** × 秆 6 = 6 穗面卡/丛簇；穗面卡 = **整序大卡
 *   1:1 真比例**（序 15-40cm 大型丝毛体即视觉主体——**第十六式候选「圆锥穗
 *   系羽穗卡」**：开展扇形轮廓 + 放射分枝梳齿纹理 + 丝毛边缘蓬松 + 小穗点阵
 *   沿分枝条带 + 膝曲芒细丝微表达〔色层 awnBrown 键——微表达归 3b SDF〕+
 *   背光透射丝毛高透〔0.3-0.4 档族内新高候选归 3b〕）；穗色三段谱（初花红铜
 *   -粉紫红 → 成熟银白-灰白 → 宿存黄褐-棕）default 盛穗相 = **转色中期混生
 *   谱**——穗双色人口门承载〔裁定 4〕；宿存段域外归 Constraints/族门。
 *
 * ── 几何自洽节（参数面数值验证——探针核对归 3a）──
 *   秆高 0.92-1.00 × h 1.20-1.80 ⇒ 秆 1.10-1.80m ⊂ 志书秆带 1-2m [1] ⊂ FOC
 *   (30-)80-200(-400)cm 主带 [2]（园艺 1.2-3.7m 含穗上沿修剪到工程带——
 *   Step 1 裁定 2 收敛域记档）；秆径 = 0.0022 × 2 × h → Ø 5.3-7.9mm ⊂ FOC
 *   Ø 3-10mm [2] 主带中位（典型 Ø 6.6mm at h 1.5——hyl cm 级 Ø 6-14 细端
 *   邻接 / hem Ø 6.7 同量级：承体粗秆档）；叶宽 0.006-0.010 × h → 7.2-18mm
 *   ⊂ 工程主流带 6-20mm（志书 6-10 [1] 上重叠 + 园艺常态 6-25——C5 主流带
 *   口径；典型 h 1.5 → 9-15mm 中段直配）；叶长 = 宽 × aspect 30-55 → 典型
 *   （h 1.5 宽 9-15mm）0.27-0.83m ⊂ 主流带 20-75cm（上端极端配对 83 微超 75
 *   属域内现实记档——长/宽独立域配对推断带语义沿族口径）；序长 0.10-0.25 ×
 *   h → h 1.2: 12-30 / h 1.5: 15-37.5 / h 1.8: 18-45cm——典型直配志书 15-40
 *   [1] + FOC (10-)20-36 [2]（极端配对微越界同口径记档）；丛径 0.88 × h →
 *   1.06-1.58m ⊂ 园艺丛径 1.2-1.8m [4]（下端小丛微低带界记档）；**双层高差
 *   自洽**：叶丛层垂直涌现 ≈ 叶长 × 拱姿折减（典型 0.35-0.55 × h、上端配对
 *   0.6+ × h——S2 叶层 0.7-1.0m 直证带的下段-中段贴齐）+ 秆穗层 1.10-1.80m
 *   高出——两层高差 ≥0.4m ⊂ S2「高出 0.5m+」读向；包络顶 = 秆顶 + 穗面卡
 *   扇形垂直分量（穗面卡自秆顶放射、外向展开为主——「秆顶即包络顶」读向的
 *   涌现核对归 3a 探针，越带回调序长/开展角域）。
 *
 * ── 拓扑预算（模块头算术摘要——tests 参数面自检断言锚数据〔3a 测试文件，
 *    本 Step 不建测试〕：模块头摘要 vs 数据行一致性 + 拓扑展开）──
 *   fan 叶卡 = fanCount 8 × fanLeafCount 12 = **96**（族内纯结构卡最密端
 *   新高——vs oph 80 / hem 63 / iris 35 / hyl 48；真比例禾草叶卡——fan 即
 *   结构，无密度采样无存活映射）；
 *   秆系统 = scapeCount 6 秆 × [秆管 1 + 茎生叶卡 0 + 穗面卡 1]（branchCount
 *   0——不分枝 FOC 直证的零侧枝管）= 秆管 6 + 穗面卡 6；
 *   全丛簇账目 = **卡面 102（fan 叶 96 + 穗面卡 6）+ 管 6**；
 *   秆管面公式 = scapeCount 6 × radial 5 × segs 5 × 2 = **300**（Step 1
 *   候选 4×5/5×5 取 **5×5**：6 管 × 50 面/管 = 300 ⊂ 预估 240-300 上段——
 *   承体秆管圆度档〔hyl/hosta 同拓扑 5×5 vs oph/zeph radial 4 细葶管档〕：
 *   秆穗层高出冠层读向的轮廓承重位）；
 *   面数结构性上限 ≈ 卡面 102 × 2 + 管面 300 = 204 + 300 = **≈ 504 tri**
 *   （卡双面计；fan 96×2=192 + 秆管 300 + 穗面卡 6×2=12 的双层账目——
 *   **Step 1 预估 450-510 带内上段逐位对齐**）。
 *
 * ── LOD 候选带消费记档（裁定 6——草本带已锁 015.1：High ≤2000 / Mid
 *    400-600 / Low 130-300 / Canopy ≤200）──
 *   结构性上限 ≈ 504 ⊂ High 带（管面主导构型〔hem 1470 管面主导后 herb 第二
 *   例端〕；族内结构性上限谱 218〔zeph〕< 462〔hosta〕< 616〔hyl〕间位的
 *   504——双层账目：密丛卡面 204 + 管面 300）；
 *   **Mid = fan 掩码 56-64 卡 × 2（112-128）+ 穗面卡 12 全量〔观穗资产花卡
 *   不掩码判例——hosta/hyl 观花资产先例沿承〕+ 管 300 不降 → 424-440 ⊂ Mid
 *   带下段**（全量 fan Mid = 504 带内中段；大 fan 密丛掩码构型 measured-only
 *   候选预授权沿 Step 1，实测后回填）；**foliage 卡 96 × 2 = 192 ⊂ Low 带**
 *   （越 Mid 下界——measured-only 同型 iris/hem/oph/hosta/zeph/hyl foliage
 *   后第七例记档：标准型管面恒 0 ⇒ foliage 面 = 192，族内 foliage 面新高仍
 *   越 Mid 下界）；
 *   **Low = 叶壳 16-32 × 2（32-64）+ 穗面壳 12 + 管降档 6 × 3×3×2 = 108 →
 *   152-184 ⊂ [130,300]**（full 管 300 → 344-376 越上界——**Low 管降档判定
 *   记档归 3a**；穗面壳 = 序级银白色块壳远读承载——观花资产判例）；Mid/Low
 *   档 fan 并卡 + 叶壳化 + segs/radial 减档归 3a 派生，档间不变量按 lod-spec
 *   同 rng 流 / 轮廓体量颜色连续；实测归 3a 回填 herb-engineering-baseline.
 *   json miscanthus 行（totals/rngLedger 584/tubeTopology/bandPolicy 按卡分/
 *   whBand/spanRatio + familyEnvelope 包络复核 + **scapeClosesAtAlt true
 *   标准型**——hyl 例外行 false 后回标准行）。
 *
 * ── 密度 / 卡尺度初值先值记档（tree.md §Step 2 轻轨 D46——herb Baseline
 *    工程基线〔015.1h〕六成员行 + 体量最大端推算起步）──
 *   fan 叶卡 = **真比例 1:1**（族共识——草本基生大叶即体量主体；卡宽涌现典型
 *   ~12mm ≈ 真叶宽 6-20mm 主流带中段直配〔vs 鸢尾 2-3cm / 萱草 1.8-2.8 /
 *   hosta 8-16 / oph-zeph mm 级的**长带状禾草中窄卡档**〕）；卡数 96 = 族内
 *   纯结构卡数谱 16〔hosta〕< 25〔zeph〕< 35〔iris〕< 63〔hem〕< 80〔oph〕
 *   < 48+160〔hyl 结构+花点〕后 **96〔miscanthus——纯结构卡最密端新高〕**
 *   （Baseline Diff 叶数轴新端——分蘖密丛 S2 叶层茂密承重 + 丛径 1.2-1.8m
 *   大丛）；体量 1.2-1.8m **族内最大端新高**（iris 0.30-0.45 / hem 0.85-1.5
 *   / oph 0.15-0.30 / hosta 0.50-0.68 / zeph 0.15-0.30 / hyl 0.30-0.70 后跨
 *   成员差至 12×——Baseline Diff 体量轴第七点；基线 spanRatio.unit 预注
 *   「1.5m 芒草」体量位）；穗面卡 = 序级大卡 6 面（序 15-40cm 整序 1:1——
 *   族内最大器官卡档〔vs hyl 花点微卡 160 的整序大卡差分〕）；卡内线形扁平
 *   轮廓 / 基部渐窄 / 顶端渐尖 / 中肋白亮线色层〔Inferred 档〕/ 缘 scabrid
 *   〔absence 沿 oph 判例候选〕/ 叶背白粉统计谱 / 穗梳齿-点阵-丝毛纹理归 3b
 *   SDF 内部。实测偏差 3a 探针回调记档。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：每丛秆数（Spec 无直句 → S2 双问 3-6 秆照片锚 → **工程定档 6**
 *   〔带上端——秆穗层竖线密度 + 穗冠盖度 + 预算位共构取档〕）；fan 绝对数
 *   （无直句 → **工程定档 8**〔分蘖密丛定性 Verified [2] + S2 叶层茂密 +
 *   96 卡预算位〕）；fan 内叶数（无直句 → **工程定档 12**——密丛叶量照片
 *   读向带内中上）；fan 展开角绝对值（arched/arching 定性 Verified [4]+S3 →
 *   工程域 70-100° 谱）；序开展角绝对值（fan-shaped + 分枝直立开展定性
 *   [1][2][4] → 工程域 60-100°）；穗双色人口比（无直句 → 盛穗转色中期混生
 *   谱工程档 newSpikeFraction 0.35——S1 粉紫新穗 + S3 银白成熟同刻混生读向）；
 *   同刻丛内转色同步性（无直句 → posHash 人口零几何二态承诺）。不建模：果
 *   （裁定 7 三判据否决**第二十三例**——颖果 2mm 亚像素 [1][2] + 观穗资产穗
 *   主语境 + 无观果权威句）；短根茎/分蘖节地下（tufted or shortly
 *   rhizomatous [2]——地下不可见双判定；丛簇扩展机制以 fanCount +
 *   fanBaseRadius 消费承载，族内地下器官线不新开型）；穗分枝管 + 小穗柄（mm
 *   级亚像素/面数爆炸——裁定 1 统计纹理承载）；小穗/颖/外稃/内稃/雄蕊/花柱/
 *   柱头（mm-亚毫米级——穗面卡统计承载；柱头紫褐色 [1] = spikeCopper 色相
 *   微观源记档不建模）；叶舌（1-3mm 亚像素 [1][2]）；叶耳/鞘（基部件近距
 *   弱表达归 3b 记档）；秋色转铜黄谱（季相——无 autumn 键〔花身份资产键控无
 *   先例沿承〕，域外记档归 Constraints/族门）；**冬态宿存枯株相**（冬态保留
 *   语义——观赏草宿存冬趣 + 早春 cut back 双 .edu 直句；无 winter 键——冬相
 *   = 全株枯黄宿存非消失，记档 Constraints 归族门变体线）；品种域
 *   （'Gracillimus'/'Morning Light'/'Zebrinus'/'Silberfeder' 斑叶/矮型/迟穗
 *   谱——域外记档归族门变体线〔iris f. alba 判例链第八例〕，「芒草/芭茅」
 *   混称域防混入〔芭茅 Unknown 溯源记档〕）；入侵警示/不育品种族（NCS 记
 *   档不进消费）；香味维度（全源无声——不消费）。
 *
 * 边界：芒草资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享 rng
 *      恒等〕+ slot→profile 路由，见 assets/asset_herb_miscanthus.asset，
 *      Step 3a 交付）；**卡组 v 域（fan 叶卡 / 穗面卡 / 秆管——阈值由 3a 定）
 *      与穗面卡宽单源由 3a 几何导出、参数面不越界**；M8 机位档消费（1.5m 涌现
 *      ×~7 ≈ 10.5m——hem ~1.0m ×~7 = 7m 后体量序列第二点；M3/M8 判定 3c 实测
 *      定档）+ VIEW_TARGET_Y 双层株型中点候选 ~0.55（预估是候选非约束——3c
 *      实测）+ 近帧协议（穗 20-40cm 大序 @2-2.5m ≈ 大序细读位——族近帧协议
 *      体量最大端上探判定 3c）；银白穗冠远读 crownBlossom herb 观花第六例
 *      登账（键级计数对账归 3c 实数回填；本步 read-set 纪律不读 registry）；
 *      taxonomy Poaceae（= Gramineae 异名同科）项目新科第七位；speciesRegistry
 *      单行注册归 Step 3a 入口面（本步只落 profile）；比率字段以 heightDomain
 *      涌现株高为基；角度字段以度存、弧度算；颜色字段为 sRGB hex（0xRRGGBB），
 *      3b 材质负责工作色域转换。
 */
import type { HerbShapeProfile } from '../herb/herbShapeProfile';

/** 结构级双卡分源键（015.7 待裁决位 6 裁定 6——**卡序反转惯例跨族第十四例·
 *  herb 第七例纯消费**：default = **盛穗身份卡**（观穗资产散布恒 default 即
 *  盛穗——转色中期混生统计态：弓垂喷泉密丛 96 叶卡 + 高出秆穗层 6 序〔银白
 *  0.65 / 粉紫新穗 0.35 posHash 双色人口〕——盛穗窗秋穗轴 8-10 月 [1][4] 工
 *  程主窗 + iNat 秋穗帧密集互证）∥ foliage = 纯叶丛营养态（T024 'foliage'
 *  id 域消费者——**scapeClosesAtAlt = true 标准型**：生殖秆 = 花器承体可关，
 *  葶系统全链关闭管面恒 0〔vs hyl 例外行 false 的茎生体骨架差分——芒草 fan
 *  密丛即株型本体，秆穗 = 生殖高出层〕；**落叶宿根——foliage 卡非全年有效**
 *  + 冬态保留 Constraints 记档——观赏草宿存枯株冬趣 + 早春 cut back 双 .edu
 *  直句，冬枯相无键不建）；命名沿 yedoensis/…/nerium/iris/hemerocallis/
 *  ophiopogon/hosta/zephyranthes/hylotelephium presetSplitsGeometry 先例。
 *  无变体卡（品种域斑叶/矮型/迟穗谱域外记档归族门变体线——iris f. alba 判
 *  例链第八例）、无 autumn/winter 键（落叶宿根 + 花身份资产键控无先例 ⇒
 *  presetSplitsGeometry 人口不触发）。 */
export type MiscanthusCardPresetId = 'default' | 'foliage';

/**
 * 秆顶穗面卡器官参数组（**资产私有——家族契约无花卡字段**〔013.1 micromalus
 * 先例语法：几何 1 卡 = 1 器官位，SDF 绘制归 3b；六先例器官组组织同构——芒草
 * = 花序器官组（序级真比例穗面卡首例·羽穗版：hyl 花点统计卡的整序大卡差分
 * 谱系〕；全部【本资产特有】——草本葶顶着花语言的族内共性面待后续成员再评，
 * 不进转正契约）。数值依据 Spec §消费摘要 + §12 硬数值表；**计数类跨槽恒等**
 * （着序公式结构位）；穗面卡位/双色人口/点阵位 posHash 零 rng 派生（模块头
 * 设计②）。
 */
export interface MiscanthusPlumeParams {
  /** 每秆序数（「顶生圆锥花序大型」FRPS 属级直句 [1] + FOC "panicle" terminal
   *  [2]——**秆顶单一顶生直证**（穗轴坚韧不折断 + 双柄孪生小穗的属级识别直
   *  句 [2]——花序整体性 = 单位卡前提）；1 序/秆顶生单位 = 挂点谱第十六式候
   *  选的秆顶序端〔裁定 1〕；序位 = 秆顶 t 1.0 确定性直挂零 rng。【结构计数
   *  类：槽间恒等】【本资产特有（顶生属级直证 Verified [1][2]）】 */
  paniclesPerScape: number;
  /** 序长域下限（**长 / 整株高** 比率，min + rng×span——「圆锥花序……长
   *  15-40 厘米」FRPS [1] ＝ "(10-)20-36 cm" FOC [2] 志书双源主锚 × 比率化
   *  到整株高〔裁定 1 序级真比例穗面卡的尺度基〕；0.10-0.25 × h → 典型
   *  （h 1.5）15-37.5cm 双源带直配——极端配对微越界域内现实记档〔模块头几何
   *  自洽节〕）。【本资产特有（序长双源 Verified [1][2] × 比率化工程映射）】 */
  plumeLengthRatioMin: number;
  /** 序长域跨度（比率域宽——序间长度散布）。【同上】 */
  plumeLengthRatioSpan: number;
  /** 序开展扇形展开角域下限（度，min + rng×span——序平面内总展开角；NCS
   *  "fan-shaped" [4] + 分枝「直立，开展」FRPS/FOC [1][2] 定性 + S1 单侧梳
   *  齿实读 → **工程域 60-100° 开展中宽带**（直立开展扇形——C7 措辞修正后
   *  的芒本体谱位；穗面卡扇形轮廓参数）。【本资产特有（开展定性 Verified
   *  [1][2][4]+S1 / 绝对值工程定档）】 */
  plumeSpreadMin: number;
  /** 序开展扇形展开角域跨度（度——序间开展散布）。【同上】 */
  plumeSpreadSpan: number;
  /** 分枝梳齿纹理数（穗面卡 SDF 内放射梳齿纹理线数——FOC 总状分枝 (4-)10-
   *  40(-100) 枚 [2] / FRPS「数10枚」[1] → **统计纹理档 14**（主带下中值
   *  ——非建管结构位〔裁定 1：穗分枝管不建模〕；纹理线沿主轴延伸 6-16cm [2]
   *  比例排布归 3b SDF；与主轴 ≤1/2 序长的种界判据〔vs 五节芒 >2/3〕共构
   *  轮廓身份）。【结构计数类：槽间恒等（SDF 纹理档恒定）】【本资产特有
   *  （分枝数域 Verified [1][2] × 统计纹理工程定档）】 */
  racemeLineCount: number;
  /** 每梳齿条带小穗点数（小穗点阵密度——「小穗孪生……沿小枝单侧排列、梳齿
   *  状」S1 实读 + 孪生双柄结构 [1][2] → **工程点阵 6 点/条带**（孪生对的
   *  统计覆盖 ~2 小穗/点；点位 = posHash 确定性散布零 rng——hyl 花点先例
   *  同构；每穗面卡 14 × 6 = 84 小穗点）。【结构计数类：槽间恒等】【本资产
   *  特有（着生谱 S1+双源 Verified × 统计点阵工程定档）】 */
  spikeletDotsPerRaceme: number;
  /** 丝毛边缘强度 0-1（**羽穗银白身份主锚**——「基盘具……丝状柔毛」FRPS
   *  [1] / "callus hairs 5-8mm, exceeding the spikelet" FOC [2]（超过小穗
   *  ——羽穗蓬松观感的结构基础）+ NCS "silky" [4] → 穗面卡边缘丝毛蓬松
   *  统计层强度 **0.60 主锚端**（丝毛长超小穗 = 边缘丝绒读向的强档；逐点
   *  变异归 3b aLeafRand 统计谱）。【本资产特有（丝毛双源 Verified [1][2]
   *  [4] / 强度工程主锚档）】 */
  silkEdgeStrength: number;
  /** 穗双色人口比 0-1（**穗双色人口门**：default 盛穗相 = 转色中期混生谱
   *  ——穗面卡位经确定性 hash（seed × 穗卡位）< 本值路由粉紫新穗端
   *  （spikeCopper——NCS reddish-copper 初花段 + S1 实读）、余为银白成熟端
   *  （spikeSilvery——silvery-white + S3 实读），**不消费 rng 流**〔hyl
   *  budFraction 蕾-开门先例同构——色层路由非几何二态〕；无同刻直句
   *  Unknown → 工程档 0.35〔S1 粉紫新穗 + S3 银白成熟同刻混生读向——裁定
   *  4〕）。【本资产特有（混生照片端 Inferred / 人口比工程档）】 */
  newSpikeFraction: number;
}

/** 秆顶穗面卡器官参数（着序公式：**1 序/秆顶生单位** × 秆 6 = 6 穗面卡/丛簇
 *  ——模块头拓扑摘要的账目基；穗面卡位/双色人口/点阵位 posHash 零 rng。 */
export const MISCANTHUS_PLUME_PARAMS: MiscanthusPlumeParams = {
  paniclesPerScape: 1,
  plumeLengthRatioMin: 0.1,
  plumeLengthRatioSpan: 0.15,
  plumeSpreadMin: 60,
  plumeSpreadSpan: 40,
  racemeLineCount: 14,
  spikeletDotsPerRaceme: 6,
  silkEdgeStrength: 0.6,
  newSpikeFraction: 0.35,
};

/**
 * 芒草 preset 色锚冻结表（**三处同源色锚对账导出——单源**：3b 材质配方
 * （叶中绿-灰绿带粉霜 + 秆粗秆绿 + 穗面卡双色〔银白主档 / 粉紫新穗端〕+
 * 膝曲芒细丝色层）/ 3c CROWN_PRESETS 双行（crownBlossom 银白穗冠色键 +
 * crownFoliage）/ 注册面 meta swatch 全部从本导出 import 消费，注册面零手写
 * 十六进制**〔MICROMALUS_PRESET_COLOR_ANCHORS DAG 先例 + iris 十键 / hem
 * 十一键 / oph 六键 / hosta 六键 / zeph 八键 / hyl 七键表结构——**本 Step
 * 键集提案（7 键——叶/秆/穗双端三器官色 + 芒细丝色层 + 冠双行；秆键名 stem
 * 而非 scape：葶广义化承体下秆 = 承体本体〔hyl 同判〕；色值 = 工程候选注释
 * 档，3b 定档（实测涌现需回调时报回主代理对账后改）〕。数值依据 Spec
 * §消费摘要 + §6 穗色三段谱 + §3 叶面（叶色志书面缺位 → 中绿-灰绿带粉霜
 * 照片端/园艺共识 Inferred 弱档〔裁定 3〕；穗色双端 NCS 序列 + S1/S3 实读
 * Verified；芒棕色 FRPS [1]）。
 */
export interface MiscanthusPresetColorAnchors {
  /** 叶中绿-灰绿带粉霜锚 #8aa878（default/foliage 共用喷泉密丛底色——志书
   *  本种叶色无直句〔缺位〕→ 中绿主档 + glaucous 白粉 [1][2] + 灰绿谱位园艺
   *  共识 Inferred 弱档〔裁定 3——'Morning Light' 白边/'Zebrinus' 斑带为品种
   *  域外，种级 = 中绿-灰绿带粉霜〕→ (138,168,120)——R−B = +18 微黄尾 +
   *  G−R = 30 低饱和灰绿 + luma ≈154 中亮。**族内叶绿八重互异逐位（同绿对
   *  教训锁——本锚 = 第八绿·中绿-灰绿带粉霜端）**：①vs iris 0x7a9a48
   *  （R−B=+50 黄绿端——黄尾大幅收窄）②vs hem 0x58a24c（G−R=74 亮绿高饱
   *  ——本锚 30 低饱和差一个量级）③vs oph 0x2c5132（luma≈71 深绿暗端
   *  ——本锚亮一倍余）④vs hosta 0x9dbe50（R−B=+77 莱姆最黄尾——非黄尾）
   *  ⑤vs zeph 0x45ab58（G−R=102 鲜绿通道主导——低饱和差分）⑥vs hyl
   *  0x7fa38d（R−B=−14 蓝绿冷端——本锚 +18 暖侧符号翻转）⑦族外同绿对列
   *  nandina 0x2c5a4c / euonymus 0x356844（luma≈73-95 暗端）/ micromalus
   *  0x6aa14d（G−R=55 饱和更高）/ lagerstroemia 0x55924d（G−R=61 同判）
   *  逐位不撞——本锚 = 族内「中绿-灰绿低饱和带粉霜」端；中肋白亮线色层
   *  〔Inferred〕/ 两面性 / 缘 scabrid / 秋色谱归 3b */
  leaf: number;
  /** 秆粗秆绿锚 #7f9668（**葶广义化承体的秆管材质色单源键**——志书秆色无
   *  直句〔缺位〕→ 秆绿色照片读向 Inferred 弱档 → 工程候选 (127,150,104)
   *  ——R−B = +23 微暖 + G−R = 23 低饱和——**vs leaf（R−B=+18/G−R=30）：
   *  秆 = 微暖微深的同调差分**〔禾草秆光滑质感 vs 叶面粉霜的器官对比——
   *  3b 光泽差分位〕；管面 default 卡独有〔scapeClosesAtAlt 标准型——
   *  foliage 管面恒 0，本键 default 单卡消费——vs hyl stem 键 foliage 恒
   *  消费的分置记档〕；3b 定档工程候选） */
  stem: number;
  /** 穗银白端锚 #d8d5cc（**穗色主锚 = 银白穗色轴族内首例第七位的主档端**——
   *  "maturing to fluffy cream/silvery-white plumes" NCS [4] + NCS 色列
   *  gray/silver + S3 银白丝光实读（成熟段 Verified）→ (216,213,204)——
   *  **luma ≈213 高亮 + R−G=+3/B−G=−9 低饱暖中性**（银白-灰白丝毛端
   *  ——非净白非冷灰的绢丝暖调）；**银白端高亮低饱双阈信号窗**（hosta/zeph
   *  白窗先例沿承——3c/4 双帧差分量化的主读端；白短波修适用候选——hyl 冷
   *  粉适用广义化先例的近白端沿承候选，3b/4 活体判定〔裁定 4〕）；default
   *  穗面卡主体色〔0.65 人口——posHash 双色路由的成熟端；3b aLeafRand
   *  统计谱消费〕；Low 穗面壳色 3b 派生基） */
  spikeSilvery: number;
  /** 穗粉紫新穗端锚 #c59a92（**转色初花段的深端层色键**——"tiny reddish-
   *  copper flowers" NCS [4] + NCS 色列 pink/red-burgundy + S1 粉紫红初穗
   *  实读（初花段 Verified）→ (197,154,146)——R−B = +51 红铜主导 + R−G =
   *  +43 / B−G = −8 暖灰粉结构（**红铜-粉紫端**——柱头紫褐色 [1] 为微观
   *  源记档；vs hyl budTint 0xcaa2b8 冷粉紫 B−G=+22——本锚暖端符号差分）；
   *  层位语义 = 穗卡间 posHash 人口路由的新穗端〔newSpikeFraction 0.35 配
   *  对〕非穗内渐变承诺；3b 穗面卡新穗色层 + 3c/4 粉紫端弱双正窗判定读向
   *  锚〔hyl 净粉窗近邻——裁定 4〕） */
  spikeCopper: number;
  /** 盛穗远距混相冠色 #abbb9b（crownBlossom——**银白穗冠 + 灰绿叶丛混相**：
   *  spikeSilvery ×0.42 + leaf ×0.58 派生（盛穗窗 8-10 月株级统计态——6 序
   *  × 序 15-40cm 大型穗面 on 1.2-1.8m 大丛的顶视穗冠盖度 ~0.4 读向〔高出
   *  秆穗层 = 独立冠层——株型双层读向的冠色侧〕）→ (171,187,155)——R−B =
   *  +16 + G−R = 16 低饱——**银白抬升的灰绿混相远读**（银白盖度 ~0.4 的
   *  抬升端——vs hyl 0xa3b6ab 冷粉抬升灰绿的同键位谱系差分：本锚暖中性银
   *  白抬升）；**银白穗冠色键 herb 观花第六例登账**（银白谱位 herb 首例
   *  ——观穗资产远读身份主锚〔裁定 4 crownBlossom = 银白灰端主锚〕）；3c
   *  CROWN_PRESETS default 行消费面，材质 GLSL 零消费） */
  crownBlossom: number;
  /** 纯叶远距冠色 #9fbe8c（crownFoliage——foliage 卡喷泉密丛远距读向端
   *  (159,190,140)——叶中绿-灰绿锚的远距提亮派生〔R−B = +19 微黄尾保持 +
   *  G−R = 31 低饱和 + luma ≈175 中高亮〕；3c CROWN_PRESETS foliage 行
   *  消费面——双卡 default 盛穗 ∥ foliage 纯叶丛的冠色双行需求〔nerium/
   *  iris/hem/oph/hosta/zeph/hyl 同构〕；**族内同绿对教训锁：≠ iris
   *  crownFoliage 0x8baf54（R−B=+55 黄绿端）/ ≠ hemerocallis 0x65ba57
   *  （G−R=85 亮绿高饱端）/ ≠ ophiopogon 0x428046（luma≈106 深绿端——本锚
   *  亮 70）/ ≠ hosta 0xadd158（R−B=+85 莱姆最黄亮端）/ ≠ zeph 0x63c47c
   *  （G−R=97 鲜绿通道主导——本锚 31 低饱和差分）/ ≠ hyl 0x8eb79e（R−B=
   *  −16 蓝绿冷端——符号翻转）/ ≠ rosa #40704a / ≠ cercis #517548 / ≠
   *  gardenia #5c7f4b / ≠ syringa crownLeaf #3c765f / ≠ osmanthus
   *  crownLeaf #496b4b / ≠ nerium #377b4d / ≠ camellia #3a5f4c / ≠
   *  rhododendron #417050 逐位**〔既有冠色绿全列核验——族内中绿-灰绿低饱
   *  和端〕）；**落叶宿根——foliage 行非全年有效**〔冬态保留 Constraints
   *  记档，vs 鸢尾/麦冬常绿〕） */
  crownFoliage: number;
  /** 膝曲芒细丝色层锚 #99795b（**芒微表达色键（可选层——色值工程候选 3b
   *  定档）**——「芒……膝曲，芒柱稍扭曲」FRPS「棕色」[1] / "awn geniculate,
   *  4-12mm" FOC [2] + S4 深褐细芒冬态实读 → (153,121,91)——R−B = +62 暖
   *  棕端（穗面卡梳齿端部的细丝微表达色层〔裁定 1「膝曲芒细丝微表达」〕
   *  ——mm 级实体不建模、色层弱档归 3b SDF；旋转光泽动态观感记档不消费）；
   *  与 spikeSilvery/spikeCopper 共构穗面卡三层色（丝毛银白主体 + 新穗红铜
   *  端 + 芒丝棕端点） */
  awnBrown: number;
}

/** 芒草 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch /
 *  3c 冠色行全部经本表；键集 = 叶/秆/穗双端三器官色 + 芒细丝色层 + 冠双行
 *  共 **7 键**〔hyl 七键组织的**观穗银白系资产增层位**——穗双色双端键
 *  〔posHash 人口路由的两相〕+ 芒丝色层键〔3b 穗面卡三层色〕+ 秆键〔葶
 *  广义化承体——default 单卡消费位〕；**本 Step 提案键集与工程候选色值，
 *  3b/3c 派遣简报冻结；实测涌现需回调时报回主代理对账后改**〕） */
export const MISCANTHUS_PRESET_COLOR_ANCHORS: MiscanthusPresetColorAnchors = {
  leaf: 0x8aa878,
  stem: 0x7f9668,
  spikeSilvery: 0xd8d5cc,
  spikeCopper: 0xc59a92,
  crownBlossom: 0xabbb9b,
  crownFoliage: 0x9fbe8c,
  awnBrown: 0x99795b,
};

/**
 * slot-0 标准组合初值（锚点形态）：**观赏草境中龄成熟盛穗大丛**——整株高锚
 * = **工程收敛域 1.2-1.8m**（FOC 秆 (30-)80-200(-400)cm 主带 [2] + 园艺
 * 1.2-3.7m 含穗 [4] 上沿修剪到工程带〔Step 1 裁定 2——>1.8m 端域外记档〕
 * ——**族内最大端新高**：体量谱 zeph/oph 0.15-0.30 / iris 0.30-0.45 /
 * hyl 0.30-0.70 / hosta 0.50-0.68 / hem 0.85-1.5 后 1.2-1.8，跨成员差至
 * 12×）、**禾草双层株型**（fan 8 × 叶 12 = 96 真比例长带状禾草叶卡弓垂拱
 * 喷泉密丛〔叶丛层〕+ 秆 6 × 序 1 = 6 序级真比例穗面卡高出竖线层〔秆穗层
 * ——两层高差 ≥0.4m S2 双问直证〕——分蘖密丛单元）、开展扇 70-100° ×
 * 弓垂拱 0.80、等径偏宽丛 0.88。结构计数类（fanCount / fanLeafCount /
 * scape 全组计数）与叶身份类（叶长宽比域 30-55）全槽恒等；槽差异全部落
 * 连续形态参数。
 */
export const MISCANTHUS_SLOT0_PROFILE: HerbShapeProfile = {
  // ── 丛簇体量与包络 ──
  /** 逐槽体量域 [min, span]：slot-0 锚 = **工程收敛域 1.2-1.8m**（秆高志书
   *  双源 [1][2] + 园艺含穗带 [4] 的重叠收敛消费——上沿 3.7m 端修剪到工程
   *  带；域语义 = 丛簇整株包络高含穗顶〔双层株型整株带〕）。**同源风动树
   *  高锚**：3b 材质摆幅归一直读本域涌现值（草本三档——禾草柔叶高摆幅端
   *  候选 + 秆层独立摆档〔裁定 8〕3b 定档）。【体量域机制 = 家族共性；域锚
   *  = 本资产特有（秆高/园艺带 Verified [1][2][4] × 工程收敛映射——族内
   *  最大端新高）】 */
  heightDomain: [1.2, 0.6],
  /** 丛簇宽 / 整株高。**等径偏宽主锚**（NC State Dimensions 高 4-12ft × 宽
   *  4-6ft [4]——成熟丛 1.2-1.8m 丛径 × 1.2-3.7m 高的等径-偏宽读向〔Step 1
   *  裁定 2 工程带 0.75-1.05〕）→ slot-0 = **0.88**（1.06-1.58m 涌现丛径 ⊂
   *  园艺丛径带中段；下端小丛微低带界记档——模块头几何自洽节）；**不动几何
   *  只进包络读向**（物理冠幅涌现由 fanBaseRadius + fanSpread + fanArch +
   *  叶长外伸共构——探针核涌现 w/h 对本值，越带即回调物理轴不动本设计位）。
   *  【机制 = 家族共性；值 = 本资产特有（园艺丛径带 Verified [4] 工程映射）】 */
  clumpWidthRatio: 0.88,
  /** 丛簇不对称（fan 方位抖动幅度缩放——分蘖密丛 fan 间方位规整度）。0.30
   *  = 工程中位（沿族带——iris/hem/oph/hosta/zeph/hyl 同值；槽 5/6/7 覆写）。
   *  【机制 = 家族共性；幅度 = 工程设定无现实基准】 */
  clumpAsymmetry: 0.3,

  // ── fan 构件与基生叶卡 ──
  /** 丛簇 fan 数。Spec 无直句（Unknown——分蘖密丛绝对档）→ **工程定档 8**
   *  （FOC "Plant tufted" 密丛直证 [2] + S2 双问叶层茂密 + 丛径 1.2-1.8m
   *  大丛 [4] + 96 卡预算位共构——**8 × 12 = 96 卡族内纯结构卡最密端新高**
   *  〔vs oph 80——Baseline Diff 叶数轴新端〕；丛生机制 = 分蘖密丛
   *  caespitose tillering〔族内第六型——hyl 短根茎侧芽同型候选〕）。
   *  【结构计数类：槽间恒等】；【fan 数机制 = 家族共性；值 = 工程设定
   *  （密丛定性 Verified [2] + S2 照片锚 + 预算位取档依据记档——Spec
   *  Unknown 工程定档）】 */
  fanCount: 8,
  /** fan 内叶数（单 fan 长带状禾草叶卡位——分蘖密丛叶量拓扑基）。志书无
   *  直句（Unknown）→ **工程定档 12**（密丛叶量照片读向带内中上——S2 叶层
   *  茂密双问；预算折衷位）。【结构计数类：槽间恒等】【工程设定——fan 采样
   *  计划位（照片读向带 + 预算折衷）】 */
  fanLeafCount: 12,
  /** fan 扇形展开角域下限（度——fan 平面内总展开角）。方向 = "arching
   *  leaves" NC State [4] + S3「上部明显拱垂、外弯……略呈喷泉状」双问实读
   *  + 园艺 arching 喷泉丛直读（定性 Verified）→ **工程定档 70°** 下限
   *  （开展放射中宽档——喷泉外拱叶丛的展开侧；探针回调）。【机制 = 家族
   *  共性；值 = 工程设定（方向 Verified [4]+S3，绝对值工程）】 */
  fanSpreadMin: 70,
  /** fan 展开角域跨度（70-100° 域——fan 间展开散布：聚拢 ↔ 开展个体谱）。
   *  【同上】 */
  fanSpreadSpan: 30,
  /** fan 外弯拱曲率（0-1——**弓垂拱喷泉姿**：S3「上半明显拱垂外弯」双问
   *  实读 + "arching toward the ground" 端读向谱 [4] → **0.80**（**hem
   *  强下弯 0.72-0.90 谱带内中位**——Step 1 裁定 2 谱带内候选 3a 实测定
   *  档，本 profile 落域值：长带状柔叶上半明显拱垂外弯的喷泉主相；vs iris
   *  0.38 外弯拱不垂——强下弯谱带消费第三例〔hem 0.72-0.90 端邻接〕）；
   *  与 fanSpread 展开侧两段共构 fan 姿态语言）。【机制 = 家族共性；值 =
   *  本资产特有（拱垂姿 Verified [4]+S3 / 幅度谱带工程档）】 */
  fanArch: 0.8,
  /** fan 基盘散布半径 / 整株高（fan 发射点自分蘖基盘圆域的散布半径——密丛
   *  基收聚 ↔ 散开的谱系载体；分蘖节位）。**工程换算 0.17**（丛半宽 ~0.66m
   *  〔0.88 × 1.5 / 2〕× 发射域 ~39% ≈ 0.26m / 1.5m——分蘖密丛的丛内均匀
   *  散布档〔vs hem 0.24 短缩茎盘 / hyl 0.20 短根茎侧芽的谱位邻域〕；涌现
   *  冠幅对 clumpWidthRatio 探针核对〔园艺丛径 1.2-1.8m 换算〕）。【机制
   *  = 家族共性；值 = 本资产特有（丛径带 Verified [4] 工程换算）】 */
  fanBaseRadius: 0.17,
  /** 叶卡宽域下限（**宽 / 整株高** 比率——真比例 1:1 长带状禾草叶卡
   *  allometric 定比；真叶宽志书 6-10mm [1] / FOC 3-20(-40)mm [2] / 园艺
   *  6-51mm 含品种 [4]——**C5 主流带 6-20mm 消费**〔冲突显式记档不折中〕
   *  × h 1.2-1.8 起步校准）。0.006-0.010 × h → 涌现宽典型（h 1.5）9-15mm
   *  ⊂ 主流带中段直配（h 1.2: 7.2-12 / h 1.8: 10.8-18 带内）；fan 尺度
   *  差异轴主载体（槽 1/2/3/4/7 覆写——叶:穗层比例轴的叶尺度侧）。【机制
   *  = 家族共性；值 = 本资产特有（真叶域 Verified [1][2][4] C5 主流带 ×
   *  allometric 映射）】 */
  leafWidthRatioMin: 0.006,
  /** 叶卡宽域跨度（比率域宽——fan 间叶幅散布）。【同上】 */
  leafWidthRatioSpan: 0.004,
  /** 叶卡长宽比域下限（叶长 = 宽 × 长宽比涌现——**长带状禾草叶身份域第七
   *  位**：Spec aspect 主流带 ≈25-80 Inferred〔锚 13——长 20-75 × 0.6-2cm
   *  配对推断 [1][2][4]〕× Step 1 工程主带 **30-55** 中间带直配（族内叶形
   *  谱：剑形 12.5-15.0 ∥ 带状 26-36 ∥ 细线 60-120 ∥ 宽卵 1.2-2.0〔hosta〕
   *  ∥ 长圆 1.3-3.5〔hyl〕∥ 细线二 60-100 后**长带状 30-55**——hem 带状
   *  上沿重叠更宽域 + 细线下沿邻接的中间带〔裁定 3〕）；无柄（线形叶基生
   *  鞘抱——有柄谱位〔hosta〕不适用，叶长语义 = 叶片全长直配）；涌现叶长
   *  典型 0.27-0.83m ⊂ 主流带 20-75cm〔上端极端配对微超域内现实记档——
   *  模块头几何自洽节〕；卡内线形扁平轮廓 / 基部渐窄或圆 / 顶端渐尖 / 中
   *  肋白亮线色层〔Inferred〕/ 缘 scabrid / 叶背白粉归 3b SDF 内部不进本
   *  域）。【叶身份：槽间恒等】【长宽比域类 = 家族共性；值 = 本资产特有
   *  （真叶长/宽独立域配对推断 Inferred [1][2][4]——aspect 由长宽数值
   *  推导）】 */
  leafAspectMin: 30,
  /** 叶卡长宽比域跨度（30-55——主流带中间带工程主档）。【叶身份：槽间恒等】
   *  【同上】 */
  leafAspectSpan: 25,

  /** 秆构件（3a 消费——**葶广义化承体**：直立粗秆 = 葶构件放大〔hyl 茎消费
   *  先例同构第二例——生殖高出层承体 + 穗面卡挂点；**scapeClosesAtAlt =
   *  true 标准型**：生殖秆 = 花器承体可关，foliage 葶系统全链关闭管面恒 0
   *  〔vs hyl 茎生体株型本体例外行——芒草 fan 密丛即株型本体，秆穗 = 生殖
   *  层〕〕+ 穗面卡结构基；穗器官尺寸 = MISCANTHUS_PLUME_PARAMS 资产私有组）。 */
  scape: {
    /** 丛簇秆数（= 工程葶数位——分蘖成秆的竖线拓扑基）。Spec 无直句
     *  （Unknown）+ S2 双问 3-6 秆照片锚 → **工程定档 6**（带上端——秆穗
     *  层竖线密度〔高出竖线读向〕+ 穗冠盖度〔6 序 × Ø 15-40cm on 丛径
     *  ~1.3m〕+ 预算位共构取档；分蘖密丛的丛级账目〔FOC tufted 机制直证
     *  [2]〕）。【结构计数类：槽间恒等】；【秆数机制 = 家族共性〔葶数位的
     *  秆消费——hyl 后第二例〕；值 = 工程设定（S2 照片锚 + 盖度/预算位依据
     *  记档——Spec Unknown 工程定档）】 */
    scapeCount: 6,
    /** 秆高度比率域下限（高 / 整株高——**秆顶即包络顶谱位**：密丛 fan 存位
     *  下秆恒高出叶丛〔S2 双问「直立秆明显高于叶面」+ 高出 0.5m+ 直证〕
     *  → 工程带 0.92-1.00（hem/hyl 高出型同型的 fan 对照端——hem 葶阵穿插
     *  叶丛 vs 芒草秆穗 = 独立高出冠层〔Step 1 裁定 2 双层结构差分〕）；
     *  涌现秆 1.10-1.80m ⊂ 志书秆带 1-2m [1] ⊂ FOC 80-200cm 主带 [2]
     *  （园艺 1.2-3.7 上沿收敛记档）；herb 契约 scapeHeight 族内谱位第七
     *  人口（高出型第三例承重——hem/hyl 后）。【机制 = 家族共性；值 = 本
     *  资产特有（秆高双源 Verified [1][2] + S2 高出双层数据 × 工程映射）】 */
    scapeHeightMin: 0.92,
    /** 秆高度比率域跨度（0.92-1.00——秆群高度散布带；恒不破「秆顶即包络
     *  顶」谱位语义〔上限 1.00 = 秆顶至多齐包络顶〕）。【同上】 */
    scapeHeightSpan: 0.08,
    /** 秆径 / 整株高（秆管圆截面半径比——**mm 级粗秆档**：FOC「culm … 3-10
     *  mm, solid」[2] 直读 → **工程定档 0.0022** ≈ Ø 5.3-7.9mm across h
     *  1.2-1.8（典型 Ø 6.6mm 主带中位——**hyl cm 级 Ø 6-14 细端邻接 / zeph
     *  Ø 0.8-1.7 粗端邻接的中间档**〔Step 1 裁定 1〕；粗秆圆度消费位——
     *  高出冠层轮廓承重）。【机制 = 家族共性；值 = 本资产特有（秆径 FOC
     *  Verified [2] 直读 × 比率化映射）】 */
    scapeRadiusRatio: 0.0022,
    /** 每秆短侧枝数。**0 = 秆单一不分枝**（FOC "culm … erect, …
     *  unbranched" 直证 [2]——实心不分枝；**零值第五例**〔oph/hosta/zeph/
     *  hyl 后——branchT = [] 同空、D15 空组同构〕；穗分枝〔总状花序 (4-)10-
     *  40(-100) 枚 [2]〕不建管归序内部穗面卡梳齿纹理承载〔裁定 1——mm 级
     *  径建管面数爆炸 + 远读不可辨单枝〕）。【结构计数类：槽间恒等】【机制
     *  = 家族共性；值 = 本资产特有（不分枝 FOC 直证 Verified [2] + 穗分枝
     *  账目消费裁定）】 */
    branchCount: 0,
    /** 短侧枝挂点 t 序列（长度 = branchCount = 0——空数组，零值谱位的数组
     *  侧同空）。【结构计数类：槽间恒等】【工程设定——采样计划位（空）】 */
    branchT: [],
    /** 每秆茎生叶数。**0 = 裸秆**（FOC "leaves basal and cauline" [2]——
     *  茎生叶存在但秆高出段裸出〔S2 双问叶层集中于下部读向〕+ 茎生叶弱小
     *  归叶丛层不单独建账记档〔Step 1 裁定 1〕——**vs hyl 12 大值体量主体
     *  层的反对位**：芒草体量主体在基生 fan 密丛，秆 = 生殖高出层；零值
     *  第四例〔hem/oph/zeph 后——caulineLeafT = [] 同空、D15 空组同构〕）。
     *  【结构计数类：槽间恒等】【机制 = 家族共性；值 = 本资产特有（裸秆
     *  读向 FOC [2]+S2 + 归层裁定）】 */
    caulineLeafCount: 0,
    /** 茎生叶挂点 t 序列（长度 = caulineLeafCount = 0——空数组，零值谱位的
     *  数组侧同空）。【结构计数类：槽间恒等】【工程设定——采样计划位（空）】 */
    caulineLeafT: [],
    /** 秆管径向分段。**工程定档 5**（承体秆管圆度档——Step 1 候选 4×5/5×5
     *  取 5×5：**hyl/hosta 承体粗管同拓扑** vs oph/zeph radial 4 细葶管档
     *  〔秆穗层高出冠层的轮廓承重位——M8 机位 ~10.5m 帧竖线圆度〕；6 管 ×
     *  50 面 = 300 ⊂ Step 1 预估 240-300 上段）。【结构计数类：槽间恒等】
     *  【工程设定（面数档）】 */
    radial: 5,
    /** 秆管环段数。**工程定档 5**（1.10-1.80m 直立粗秆的轴向分段——hem
     *  ~1m 葶 segs 5 同档；粗秆低柔度微弯的游走 2×segs = 10 draw/秆 的分段
     *  基——模块头算术摘要）。【结构计数类：槽间恒等】【工程设定（面数档）】 */
    segs: 5,
  },
};

/**
 * slot-1 小体量端组合（**本资产体量档差异轴下段**）：**年轻/新栽密丛
 * ≈1.31m**（工程收敛域 [1.20, 1.80] 下段——新栽个体 / 幼龄分蘖初扩展丛
 * 〔园艺栽植语境 [4]〕；域 [1.20, 1.42] ⊆ 工程带〔下界 1.20 = FOC 主带
 * 80-200cm 带内贴边——志书秆下界 1m 上方〕）。组合：体量域下移 + 冠幅比抬
 * （0.95 低丛相对宽——幼丛 mounded 丘状）+ 基盘收（0.15 幼龄分蘖聚拢）+
 * 外拱收（0.74 幼叶直立性略强的弱下弯端）+ 叶域上移（0.007-0.011 幼株叶
 * 大密叠）。其余贴标准（小体量 = 尺度维差异非形态维——fan/秆结构计数恒等）。
 */
const MISCANTHUS_SLOT1_PROFILE: HerbShapeProfile = {
  ...MISCANTHUS_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈1.31m（工程收敛域下段——幼丛/新栽相；下界 1.20 贴
   *  FOC 主带带内）。【本资产特有（栽培丛体量域槽内展开）】 */
  heightDomain: [1.2, 0.22],
  clumpWidthRatio: 0.95,
  fanBaseRadius: 0.15,
  fanArch: 0.74,
  leafWidthRatioMin: 0.007,
  leafWidthRatioSpan: 0.004,
};

/**
 * slot-2 大体量端组合（体量档差异轴上段）：**成熟多代盛穗大丛 ≈1.66m**
 * （工程收敛域上段——志书秆带上端 2m / 园艺大丛个体；域 [1.52, 1.80] ⊆
 * [1.20, 1.80]——上界 1.80 = 工程收敛带上界贴边〔园艺 1.8-3.7m 端域外
 * 记档〕）。组合：体量域上移 + 冠幅比收（0.78 高丛相对窄——纵向比差分主
 * 轴）+ 基盘放（0.19 多代分蘖散布）+ 外拱加深（0.86 长叶重垂）+ 叶域收
 * （0.005-0.008 高丛叶比降——秆伸长甚于叶增长读向）+ 秆高域带上沿
 * （0.94-1.00 秆顶满包络）。
 */
const MISCANTHUS_SLOT2_PROFILE: HerbShapeProfile = {
  ...MISCANTHUS_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈1.66m（工程收敛域上段——上界 1.80 带界贴边；园艺
   *  1.8-3.7m 端域外记档）。【本资产特有（成熟大丛体量域槽内展开）】 */
  heightDomain: [1.52, 0.28],
  clumpWidthRatio: 0.78,
  fanBaseRadius: 0.19,
  fanArch: 0.86,
  leafWidthRatioMin: 0.005,
  leafWidthRatioSpan: 0.003,
  scape: {
    ...MISCANTHUS_SLOT0_PROFILE.scape,
    /** 秆高域：大体量端带上沿（成熟盛秆相——涌现 0.94-1.00 × h 秆顶满包
     *  络；恒 ⊂ 工程带 [0.92, 1.00] 上段不破「秆顶即包络顶」语义）。
     *  【本资产特有（成熟高秆相工程映射）】 */
    scapeHeightMin: 0.94,
    scapeHeightSpan: 0.06,
  },
};

/**
 * slot-3 叶盛端组合（**叶:穗层比例轴叶盛端**——fan 尺度大 + 秆高比带内下
 * 压）：**营养生长盛个体**（叶层厚、穗层相对沉叶冠——非花期/营养相叶量主
 * 导读向〔Inferred——分蘖营养相〕）。组合：叶宽比域上移（0.0075-0.0115
 * ——fan 尺度相对大 = 本资产 fan 尺度差异轴载体，涌现宽典型 11-17mm 贴主流
 * 带上段）+ 冠幅比放（0.98 叶量宽展 mounded）+ 外拱加深（0.84 叶重外弯）
 * + **秆高域带内下压**（0.92-0.96 穗层近冠面；恒不破秆顶即包络顶语义）。
 */
const MISCANTHUS_SLOT3_PROFILE: HerbShapeProfile = {
  ...MISCANTHUS_SLOT0_PROFILE,
  leafWidthRatioMin: 0.0075,
  leafWidthRatioSpan: 0.004,
  clumpWidthRatio: 0.98,
  fanArch: 0.84,
  scape: {
    ...MISCANTHUS_SLOT0_PROFILE.scape,
    /** 秆高域：叶盛端带内下压（营养相——涌现 0.92-0.96 × h，叶冠厚、穗层
     *  仍秆顶即包络顶；恒 ⊂ 工程带 [0.92, 1.00] 下段）。【本资产特有（营养
     *  相读向 Inferred 工程映射）】 */
    scapeHeightMin: 0.92,
    scapeHeightSpan: 0.04,
  },
};

/**
 * slot-4 穗盛端组合（叶:穗层比例轴穗盛端——fan 尺度小 + 秆高比高）：**盛穗
 * 显读个体**（银白穗冠高出显读强端——观穗主窗盛穗帧读向〔Inferred——S3
 * 银白穗冠为冠读向〕）。组合：叶宽比域下移（0.005-0.008 叶相对小让位穗
 * 冠）+ **秆高域带上沿抬满**（0.96-1.00 秆顶满包络、穗冠顶置）+ 冠幅比收
 * （0.76 高秆窄丛竖向主导）+ 基盘收（0.15）。
 */
const MISCANTHUS_SLOT4_PROFILE: HerbShapeProfile = {
  ...MISCANTHUS_SLOT0_PROFILE,
  leafWidthRatioMin: 0.005,
  leafWidthRatioSpan: 0.003,
  clumpWidthRatio: 0.76,
  fanBaseRadius: 0.15,
  scape: {
    ...MISCANTHUS_SLOT0_PROFILE.scape,
    /** 秆高域：穗盛端带上沿抬满（盛穗显读相——涌现 0.96-1.00 × h，秆顶即
     *  整株包络顶、穗冠顶置显读；恒 ⊂ 工程带上段〔S3 穗为冠读向工程映射〕）。
     *  【本资产特有（盛穗显读 Inferred 工程映射）】 */
    scapeHeightMin: 0.96,
    scapeHeightSpan: 0.04,
  },
};

/**
 * slot-5 疏朗端组合（**丛簇密度轴疏端**——表观 fan 密度低读向）：**开散
 * 密丛个体**（fan 展开宽 + 基盘散布大——丛内透光疏朗读向〔Inferred——
 * "Arching / Spreading" Habit [4] 开展端〕）。组合：展开角上移（84-114°
 * 宽扇）+ 基盘放（0.21 分蘖散布开域）+ 外拱顶（0.88 开散喷泉垂端——本资产
 * 谱内最强拱垂）+ 冠幅比顶（1.02——本资产等径偏宽工程带 0.75-1.05 上段）
 * + 丛形微散（asymmetry 0.34）。
 */
const MISCANTHUS_SLOT5_PROFILE: HerbShapeProfile = {
  ...MISCANTHUS_SLOT0_PROFILE,
  clumpWidthRatio: 1.02,
  clumpAsymmetry: 0.34,
  fanSpreadMin: 84,
  fanSpreadSpan: 30,
  fanArch: 0.88,
  fanBaseRadius: 0.21,
};

/**
 * slot-6 密聚端组合（丛簇密度轴密端——表观 fan 密度高读向）：**密聚分蘖
 * 簇**（fan 展开窄 + 基盘紧聚——新分生密丛 / 密列直立叶扇读向〔Inferred
 * ——分蘖幼密丛端〕）。组合：展开角下压（54-78° 窄扇）+ 基盘收（0.13 分
 * 蘖节紧聚）+ 外拱收（0.72 密列直立端——本资产谱内最弱拱垂，仍属强下弯带
 * 〔vs iris 0.38 谱内最弱端〕）+ 冠幅比收（0.75——工程带 0.75-1.05 下段）
 * + 丛形规整（asymmetry 0.26）。
 */
const MISCANTHUS_SLOT6_PROFILE: HerbShapeProfile = {
  ...MISCANTHUS_SLOT0_PROFILE,
  clumpWidthRatio: 0.75,
  clumpAsymmetry: 0.26,
  fanSpreadMin: 54,
  fanSpreadSpan: 24,
  fanArch: 0.72,
  fanBaseRadius: 0.13,
};

/**
 * slot-7 组合槽（**大体量 × 疏朗**——成熟开散大丛）：**成熟开散大丛
 * ≈1.63m**（工程收敛域中上段 × 疏端的多维组合〔S2 半野生草地边缘成熟大丛
 * 带的个体内读向——域 [1.45, 1.80] ⊆ [1.20, 1.80]〕）。组合：体量域中上
 * 段 + 展开角放（80-110°）+ 基盘放（0.20）+ 外拱放（0.87）+ 冠幅比高
 * （1.00 开散宽丛）+ 叶宽比照大体量端收（0.005-0.008）+ 丛形偏侧
 * （asymmetry 0.36——草地边缘/坡地偏侧展丛读向〔山地丘陵荒坡生境 [1] +
 * Border/Screen 应用位 [4] 语境帧〕）。
 */
const MISCANTHUS_SLOT7_PROFILE: HerbShapeProfile = {
  ...MISCANTHUS_SLOT0_PROFILE,
  /** 体量域：组合槽中上段 ≈1.63m（成熟开散大丛——S2 草地边缘带个体上段；
   *  域 ⊆ [1.20, 1.80] 工程收敛带）。【本资产特有（体量 × 疏密多维组合）】 */
  heightDomain: [1.45, 0.35],
  clumpWidthRatio: 1.0,
  clumpAsymmetry: 0.36,
  fanSpreadMin: 80,
  fanSpreadSpan: 30,
  fanArch: 0.87,
  fanBaseRadius: 0.2,
  leafWidthRatioMin: 0.005,
  leafWidthRatioSpan: 0.003,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（**体量 × 叶:穗层比例 × 丛簇密度**三差异轴展开——沿族先例
 * 〔iris 体量 × 叶:葶比例 × 疏密 / hem 体量 × 葶高出幅度 × 疏密 / oph·
 * hosta·zeph·hyl 同构〕：miscanthus 秆顶即包络顶——叶:穗轴的读向为**穗冠
 * 显隐**〔slot-3 叶盛 = 秆高比 0.92-0.96 带内下压穗层近冠面 / slot-4 穗盛
 * = 0.96-1.00 带上沿穗冠顶置——工程带 [0.92, 1.00] 带内浮动恒不破「秆顶
 * 即包络顶」谱位语义〕；丛簇密度轴 = 表观 fan 密度读向（**fan 数 8 与秆数
 * 6 结构计数恒等**——表观密丛差异由 fanSpread / fanBaseRadius /
 * clumpWidthRatio 连续参数承载，zeph/hyl「fan 数与葶数轴不进槽差异」同型
 * 纪律）；体量带 1.20-1.80m ⊆ 工程收敛带（slot-1 小体量 ≈1.31 / slot-0
 * 锚全带 1.2-1.8 / slot-7 组合 ≈1.63 / slot-2 大体量 ≈1.66——族内最大端
 * 新高，Baseline Diff 体量轴第七点）；冠幅带 0.75-1.02 ⊂ 等径偏宽工程带
 * 0.75-1.05。**结构计数类**（fanCount 8 / fanLeafCount 12 / scape.
 * scapeCount·branchCount·caulineLeafCount·branchT·caulineLeafT 长度·
 * radial·segs）与**叶身份类**（叶长宽比域 30-55）由差量展开继承**逐位恒
 * 等**（秆组嵌套对象经 scape 整组覆写展开——计数位逐位同值 = 面数与 rng
 * 消费次数恒等〔584/株/槽——模块头算术摘要〕的结构性保证）；槽差异全部落
 * 连续形态参数（伪差异禁止）；**双卡分源位不在槽 profile**（preset 维——
 * MiscanthusCardPresetId 槽外恒定）。morphSeed 路由见 assets/
 * asset_herb_miscanthus.asset（Step 3a 交付）。
 */
export const MISCANTHUS_SHAPE_PROFILES: HerbShapeProfile[] = [
  MISCANTHUS_SLOT0_PROFILE,
  MISCANTHUS_SLOT1_PROFILE,
  MISCANTHUS_SLOT2_PROFILE,
  MISCANTHUS_SLOT3_PROFILE,
  MISCANTHUS_SLOT4_PROFILE,
  MISCANTHUS_SLOT5_PROFILE,
  MISCANTHUS_SLOT6_PROFILE,
  MISCANTHUS_SLOT7_PROFILE,
];
