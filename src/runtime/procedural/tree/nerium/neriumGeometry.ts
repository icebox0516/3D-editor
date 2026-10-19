/**
 * runtime/procedural/tree/nerium/neriumGeometry —— 夹竹桃
 * （*Nerium oleander* L.，夹竹桃科 Apocynaceae 夹竹桃属常绿直立大灌木
 * ——FRPS 63:147 / FOC 16:173；Spec @1.0 2026-10-19 落盘、开工校验一致）
 * CPU 几何生成器（T014.12 Step 3a，**灌木族第十二成员 + 观花子域第八例〔轻轨
 * 常轨第六例〕+ 夹竹桃科 Apocynaceae 族内首例〔第十二科——项目级新科〕+
 * 单种属〔Nerium 单种属——nandina 同型〕+ 定稿后第十纯消费成员 + 卡序
 * default 盛花 ∥ foliage 惯例第八例 + 果不建模第十三例**）。方法承接三先例
 * （profile 模块头先例记档的几何实现位）：
 * - **syringaGeometry〔同构 6 干 4 级链骨架主参照——M14 2.8m 档同锚〕**：多干
 *   基盘丛发射 4 级链骨架逐位同构（6 干 / 簇位 432 / 皮面 3252〔segs 6 提档〕
 *   / M14 干姿常量族）+ **外冠壳路由门 FLOWER_SHELL_Q（q ≥ 0.72）消费沿承**
 *   （杜鹃首例 + 山茶第二例 + 栀子第三例 + 紫丁香第四例后**第五例**——门语义
 *   消费、不新建门、不重估阈值）+ 三档 LOD 发射计划 + Low 花面壳卡保留
 *   （观花资产花色冠混相无叶色承载位 ⇒ 花域壳卡唯一远读承载——hibiscus/
 *   rosa/杜鹃/栀子/紫丁香后**第六例**，**Low 双卡几何互异第五例**）+ 三域卡组
 *   v 域规范（轮生叶卡 [0,2.97] ∥ 花卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，阈值
 *   3.0/6.0——族规范第十二数据点）+ 014.10 修复轮右手基绕向纪律；
 * - **rosaGeometry〔集生簇方法主参照——朵级真比例第六例的簇生派生源〕**：
 *   枝顶位集生簇（保留 L4 顶位簇 isTip 入门〔q≥0.72〕候选**末 n 位**路由
 *   ——簇人口 n = posHash 零 rng 统计带 + 朵位环方位散布 + 朵级俯角带 +
 *   花卡宽单源 DAG〔本例 NERIUM_FLOWER_CARD_W_MID〕+ 单朵卡心锚 s_c
 *   〔T014.10R 公共修——gardenia/rosa/杜鹃/木槿/山茶五资产链第六资产〕）；
 *   **本例差分：簇人口带 {4,…,8}**（FRPS「聚伞花序顶生，着花数朵」——每序
 *   朵数 Unknown〔志书只给「数朵」定性〕→ 工程统计带 4–8/簇，vs rosa
 *   「花几朵集生」{2,3,4} 的谱位上移）+ **总梗/花梗差分位**（总花梗 ~3cm
 *   [1] = 集生基位外向外移带 ∥ 花梗 7–10mm [1] = 朵位环散布下限 + 朵级
 *   下俯量——顶生聚伞外向微俯谱）；
 * - **hibiscusGeometry〔叶序改写同型先例——对列卡语言互生改写的轮生版〕**：
 *   hibiscus 互生改写（π 步进→黄金角单侧序列）同型第二种——**轮生改写**
 *   （v 域平移不变节列机制复用 + 挂点律内容物层改写：每节 3 叶 120° 环列
 *   方位公式零 rng + 节间错位角 60° + **下段对生域门控**〔FRPS「叶3-4枚
 *   轮生，下枝为对生」——v 域下段回退 2 叶/节 ±s 镜像，对列卡原律＝gardenia
 *   K9 律：4 对生对 + 顶位单生槽〕；**叶序三态族内首次集齐**：π 对生 ↔
 *   黄金角互生 ↔ 2π/3 轮生）+ K9 奇数顶位槽 Mid 掩码花身份延续判例
 *   （nandina K3 / hibiscus K9 / rosa K7 同判例——末 n 位段 ⊇ j = K−1 = 8
 *   恒入选偶数集）。
 *
 * ── 骨架语言（常绿直立开展 rounded 密丛多干——4 级链族默认）──
 *   多干基盘丛发射骨架（euonymus 方法整体复制）：6 干 basalOriginRadius 基盘
 *   圆域 → 方位均分 + clumpAsymmetry 抖动 + stemRank 势差 → stemLean 6–14°
 *   直立开展谱（「常绿直立大灌木」FRPS [1] + NC State rounded [6]——rosa
 *   5–13° 直立圆整 ↔ 杜鹃 7–14° 开张之间的直立主相开展带）+ stemCurve 0.33
 *   外拱（干先直立后外拱成 rounded 圆冠肩位）→ **首过渡 ts 0.18 近地面分枝位**
 *   （M14 多干丛生自低位分枝的灌木身份轴工程位〔euonymus 0.18 近地面密丛
 *   同档〕；**下枝满叶**〔FRPS「下枝为对生」[1]——下段带叶直句侧承〕+ 密生
 *   地板 0.52 共构下段带）→ L1–L4 **4 级链**（childPlan 2/2/2/2 均匀叉〔各含
 *   末位 1.0 延伸延续枝〕；childPlan 过渡索引 = level+1 沿修正位）→ 末两级
 *   （L3/L4）**全枝轮生密列中段簇位**（clusterInnerStartL3/L4 = 0.30/0.36
 *   中段偏内〔euonymus 密生内布 ↔ camellia 全枝散生之间的中段——全枝轮生
 *   密列读向〕；末位簇 = 枝端顶位〔**枝顶花位路由承接位**——L4 末位簇 ×
 *   isTip × q≥0.72 门 × 末 n 位，profile 模块头设计②〕）× K9 轮生节列卡候选
 *   （3 轮生节 × 3 叶环列）。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺
 *    ——族内同法第十二例）──
 *   ① 骨架/干/枝/簇位/叶位/花位候选生成**全程不读 preset**——default（盛花
 *      花叶同放满冠相——「花期几乎全年，夏秋为最盛」株级统计态）与 foliage
 *      （纯叶无花）两卡源逐位同流（同 seed 同骨架：皮组 X/Z 逐位相等——测试
 *      锁；**皮面跨卡恒等 3252**——bark 不读 preset 的结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 9（结构计数类：槽间恒等**且卡源
 *      间恒等**——K 不进卡分源表 NERIUM_CARD_PRESETS = 恒等的结构性保证，
 *      schema 封闭无结构计数字段），每候选固定消费 **8 次**（环列方位抖动
 *      φ 1 + 球面抖动 2 + 壳偏置 r̂ 1〔节位共享——节首位落值、节内后续无
 *      条件消费后丢弃复用；对生域对内共享同律〕+ 滚转 1 + 宽度抽样 1 +
 *      长宽比抽样 1 + 卡随机 1）+ 通透 roll 每候选无条件 1 次（存活过滤在
 *      消费后——存活率变化不改消费计数）；**轮生方位公式零 rng**（φ_j =
 *      ⌊j/3⌋×60° + (j mod 3)×120° + 抖动——环列结构是身份信号，抖动只提供
 *      自然不齐；下段对生域回退 φ_j = ⌊j/2⌋×90° + (j mod 2)×180° + 抖动
 *      〔j8 = 顶位单生槽沿枝切向——gardenia K9 律逐字复制〕——门控只改
 *      方位公式与节位共享编组，**不改消费次数**）；**花位 = 顶位簇集生派生
 *      零 rng**（保留 **L4 顶位簇**〔isTip——枝顶集生位，rosa 集生簇方法 +
 *      杜鹃枝顶位同轴〕入门〔**q ≥ 0.72 外冠壳路由门 FLOWER_SHELL_Q**——门
 *      语义消费，不新建门不重估阈值〕候选**末 n 位**（n = 4 + ⌊posHash×5⌋
 *      ∈ {4,…,8}——簇人口统计带零 rng；**K = 9 奇数**：末 n 位段 ⊇ j =
 *      K−1 = 8 恒入选 = **花身份 Mid 延续的结构位**〔Mid 掩码 j%2<1 下
 *      nandina K3 / hibiscus K9 / rosa K7 同判例——奇数 K 的族掩码取整档〕）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - foliage = 全存活卡 → **轮生节列叶卡**（v∈[0.0,2.97] 叶域；恒零花卡
 *        ——花路由结构性关闭）；
 *      - default = **入门 L4 顶位簇候选末 n 位路由**（「聚伞花序顶生，着花
 *        数朵」FRPS [1] ＝ FOC 属 "Inflorescences corymbose, terminal" [4]
 *        ＝ NC State "terminal … in cymes" [6] 三源——枝顶集生位 isTip ×
 *        q≥0.72 壳外带门：每入门簇 **n ∈ {4,…,8} 朵**〔1 卡 = 1 朵——朵级
 *        真比例第六例·带下端贴边档，花径主锚 3–3.8cm 近 1:1〕；簇内候选序
 *        末 n 位〔j = K−n … K−1〕的固定派生位，零 rng〕→ **朵级集生花卡**
 *        v∈[3.0,5.95] 花域；其余候选全部轮生叶卡〔**花叶同放伴生叶零减载**
 *        ——花卡 1:1 置换同位点叶候选〔gardenia 置换守恒同法〕〕；
 *      ⇒ 同槽 default/foliage 两卡源 rng 消费次数逐位恒等（测试锁——六组合
 *      真流包裹闭包实测）；对账不变量：foliage.leafCards = default.leafCards
 *      + default.flowerCards（同存活集 + 路由零 rng 的守恒；**1:1 置换守恒**
 *      ——High/Mid 总面与卡无关；Low 档花面壳卡保留 ⇒ 双卡几何互异〔hibiscus/
 *      rosa/栀子/紫丁香链**第五例**〕）。**包络恒 natural**（两卡均
 *      envelopeType='natural'——花相类 preset 经卡内容分源不改包络，消费
 *      实证第十一例；无 clipped 卡〔消费形制 = 公园/风景区/道路旁自然栽培
 *      丛——FRPS 栽培域直句；绿篱修剪态归散布线〕）。
 *
 * ── 卡语言（1 卡 = 轮生节列叶量质量单元 + 1 卡 = 1 朵漏斗状单瓣花）──
 *   轮生节列叶卡（1 卡 = 叶量质量单元〔轮生节列段合并抽象——真叶幅宽
 *   2–2.5cm × 轮生三叶环列合并系数 ≈2.2–3 的质量同比；卡长 0.22–0.45 ≈
 *   真叶长 11–15cm 的 1.5–3× 段——v 域平移不变节列，卡内窄披针轮廓归 3b
 *   SDF〕）：卡宽 = leafWidth 域 **0.05–0.07m**（中卡档——族内最窄单叶卡
 *   aspect 4.4–6.4）× 长宽比 **4.4–6.4 配对推断带中段**（真叶 11–15 ÷
 *   2–2.5cm 的配对主形带窄披针纵长主形 [1]——极窄端配对〔15×2〕个体极端
 *   不采）；卡朝向 = 簇平面辐射正对 + 沿枝向前倾 0.18 + 上举 0.26 − r̂ 线性
 *   外拱垂 0.20（长叶内举外垂的自然拱读向——内位上举 → 外位平展微垂）+
 *   球面抖动 0.15 + **滚转收敛带 ±0.6 rad**（窄长叶自然扭转的出面配额
 *   ——vs hibiscus 全幅滚转：轮生环列 3D 放射已充分出面，收敛带保留环列
 *   同面读向；rosa 羽列同面读向保留的同型判据）；卡根朝簇心（根边 v=0
 *   = 叶基）；**节列组织**：候选 j → 轮生节 m = ⌊j/3⌋ × 环列位 p =
 *   j mod 3——每节 3 叶 120° 环列（φ = m×60° + p×120° + 抖动——**族内
 *   轮生首例 = 叶序三态集齐**：π 对生 ↔ 黄金角互生 ↔ 2π/3 轮生）+ 节间
 *   错位角 60°（相邻节环列相位错开半档——节列螺旋读向）+ 节位沿枝切向纵
 *   列偏移（(m−1)×0.5×簇半径——轮生节列沿枝展开的节柱读向）+ **节位共享
 *   r̂**（同节 3 叶共享簇内径向位——轮生同节语义；节首位消费落值、节内
 *   后续无条件消费后丢弃复用）；**下段对生域门控**（簇心 Y < 0.26×树高
 *   域〔totalHeight 涌现前采样值——确定性零 rng，不读 preset/档位〕→ 对列
 *   卡原律回退：4 对生对〔φ = ⌊j/2⌋×90° + (j mod 2)×180°，对内共享 r̂〕
 *   + j8 顶位单生槽沿枝切向〔gardenia K9 律逐字复制〕——FRPS「下枝为对生」
 *   [1] 直句的几何落地；门控两端簇并存〔上段轮生主相 + 下段对生带〕）。
 *   朵级集生花卡（1 卡 = 1 朵单瓣漏斗状花整冠面——朵级真比例第六例·带下端
 *   贴边档）：**外向微俯卡**——位置 = **枝顶集生簇派生**（集生基位 = 簇心
 *   〔顶位挂点〕沿外向方位外移 0.5×簇半径 cap 3.3cm〔**总花梗 ~3cm** [1]
 *   的外向侧〕+ 上提 1.2cm〔总梗顶着花序的顶生位〕+ 朵位环散布半径
 *   0.9cm + 3.4mm×(n−1)〔**花梗 7–10mm** [1] 下限 + 集生朵间错位——posHash
 *   环方位零 rng〕+ 朵级下俯 6–13mm〔花梗下垂侧〕）；花面法线 = 朵位环方位
 *   （微偏簇外向基 0.35——集生散布的弱相干）× **俯角 5°–25°**（外向微俯
 *   谱——顶生聚伞外向微俯读向 [1]；posHash 确定性散列逐朵派生，零 rng）；
 *   卡宽 = 花卡宽域 **0.032–0.038m**（花径主锚 3–3.8cm〔FRPS「长和直径约3
 *   厘米」[1] + NC State 1–1.5in [6]〕**近 1:1**——朵级已是质量单元；照片
 *   4–5cm 大花个体上限佐证不承主锚）× 近圆比 0.9–1.1（漏斗 5 裂冠面的朵级
 *   统计面近方卡）；**漏斗长筒构型 + 副花冠喉部弱表达位 + 蕊 5 内藏减法位
 *   归 3b SDF**（筒长 1.6–2cm 长筒端 + 5 裂倒卵圆瓣 + corona 5 尖齿环带
 *   SDF 域存在性 + 材质测试锁、可见性不承诺〔mume 亚像素纪律谱〕）；u =
 *   **卡心横向锚 s_c**（T014.10R 公共修——gardenia/rosa/杜鹃/木槿/山茶五
 *   资产实现逐字复制第六资产：s_c = dot(卡心, 右手基宽轴)/
 *   NERIUM_FLOWER_CARD_W_MID，3b SDF 朵位锚定卡 uv 中心〔单朵卡心锚定〕）。
 *
 * ── uv 契约（冻结接口 2——族内三域卡组规范第十一→第十二数据点：域阈值
 *    3.0 / 6.0 承 pittosporum/viburnum/nandina/hibiscus/rosa/杜鹃/山茶/
 *    紫荆/栀子/紫丁香终态；两卡种 u 语义分域承载——014.1 修复轮三教训①嵌入）──
 *   - **叶域 v ∈ [0.0, 2.97]**（卡根〔叶基〕0.0 → 卡尖 2.97，<3.0 守卫）：
 *     u = **卡内横向 0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1——014.1
 *     修复轮终态族契约，材质叶 SDF 卡心居中消费；**u 不当逐卡相位用**）；
 *     逐卡相位/变奏宿主 = aLeafRand；
 *   - **花域 v ∈ [3.0, 5.95]**（卡根〔冠面下缘〕3.0 → 卡尖〔冠面上缘〕5.95
 *     ，<6.0 守卫）：u = **卡心横向锚 s_c**（候选 6 顶点同值——T014.10R
 *     单朵卡心锚定：dot(卡心, 右手基宽轴)/NERIUM_FLOWER_CARD_W_MID；3b
 *     SDF 朵位锚定卡 uv 中心〔卡心 v = 4.475〕；**u 为 signed 实数**〔消费面
 *     hash 式安全〕；与叶卡 u 分立双契约，材质按 v 域路由）；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——族先例同法）：
 *     全网格 v 域身份标记单调可分（v<3 ⇔ 轮生叶卡 / 3≤v<6 ⇔ 花卡 / v≥6 ⇔
 *     皮），深度材质可纯 v 域路由，皮材质按归一弧长做**枝龄 v 域门控 v =
 *     6.0 + ageNorm·0.97 单调**（**两段弱色差第十二式**：嫩端绿灰 twigColor
 *     ↔ 老端灰绿 oldStemColor——两段谱无中段〔色差弱于 rosa 三段谱属两段
 *     弱式记档，裁定 7〕；**老 0 ↔ 嫩 1**：ageNorm = (v−6.0)/0.97，管基 =
 *     老端、管梢 = 嫩端；**段点阈值归 3b 定**，几何只保证 v 域单调可分；
 *     色值 import NERIUM_PRESET_COLOR_ANCHORS.twig/oldStem 单源禁手写
 *     〔冻结接口——色锚在 profile，几何侧零色值〕）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：逐卡 ∈ [0,1) 同卡
 *     6 顶点同值（组 1 全卡真实值；皮组恒 0）——花卡 uv.u 与 aLeafRand 同值
 *     双消费（锚定 + 变奏一源）；aBend 卡内根→尖非降（根 0.12·hw / 尖
 *     0.52+0.44·hw——两卡种同公式同常数，花卡面卡的顶点契约实值〔分档在
 *     3b 材质侧消费，朵级硬花面自由度弱于叶面〕；皮组恒 0）；aSeed = 实例
 *     级个体相位（Runtime/D20.4 注入，几何零提供）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——neriumShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 6 干 → 枝级展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 均匀叉
 *   〔各含末位 1.0 延伸延续枝〕——4 级链族默认）；
 *   簇位 = L3 48×3 + L4 96×3 = **432**（末两级挂簇——全枝轮生密列中段位）；
 *   卡候选 = 432 × K(=9) = **3888**（双卡分源共用；K = 9 = 3 轮生节 × 3 叶
 *   环列——中卡档负调〔euonymus K12 ↔ viburnum K8 谱位间取 9〕）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×6×2 + L1 12×5×4×2 + L2 24×4×3×2 +
 *          L3 48×3×2×2 + L4 96×3×2×2 = **3252**（槽间/卡源间恒等——拓扑
 *          结构性保证；segs 6 = M14 2.5–3.2m 档干加长提档）；
 *   High 总面结构性上限 = 皮 3252 + 卡候选 3888×2 = **11028 ≤ 灌木带
 *   20000**（100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *   **实测快照（Step 3a 探针 2026-10-19 三轮收档后，规范种子 morphSeedOf——
 *   48 组合全表见 neriumLod 分件 TOTAL 锁）**：High 总面 **6770–8864 ≤
 *   20000** / Mid **2868–3928 ⊆ [2500, 5000]** / Low default **1186–1282** ∥
 *   foliage **1168–1248 ⊆ [800, 1600]**；**rng slot-0 三档 × 双卡六组合真流
 *   恒等 36813**（包裹闭包逐调用计数）；涌现 h **2.750–3.583** / w **2.548–
 *   3.581**；**涌现 w/h 0.786–1.209 ⊆ 族工程带 [0.74, 1.22]**（slot-0 锚涌现
 *   2.750 = 锚 2.8 −1.8% ⊂ ±10% 锚准带——三轮收档〔BOOST 0.633→0.68 + 干/枝
 *   外拱下垂双收窄 + CHILD_H_MIX 0.52→0.42 + 上举下限 0.32→0.38 + 卡级上举
 *   0.48——窄长卡宽轴补偿的五杠杆组〕；**体量带上溢记档**：slot-1/3/5 涌现
 *   3.24/3.45/3.58 超工程主窗 [2.5, 3.2] 上沿——种子涌现因子 1.06–1.16 高端
 *   × 体量域上段的乘积端，config 域本体 ⊆ 主窗、报主代理记档不回调〔域值
 *   面归 Step 2 冻结〕）；档间轮廓连续 Δmid ≤ 0.101 / ΔlowH ≤ 0.280 /
 *   ΔlowW ≤ 0.334 ⊆ familyEnvelope 包络；花卡人口 8 槽 default High
 *   **90–217 朵**（slot-0 = 217——盛花满冠统计态）；minY 三档 × 双卡全 0。
 *
 * ── LOD 三档（档位只改「发射」，不改骨架决策/rng 消费序——family 方法复制）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径（level 为
 *   Runtime 可选参数——不参与 shapeSlot/morphSeed/sourceKey 形态身份计算；
 *   档位缓存维度归 ProceduralSourceCache；Mid/Low 只在「发射」阶段降密度/
 *   降段数——被省略发射的站点/卡候选照常决策）：
 *   - High：全发射（缺省档；皮 3252）；卡组全量烘焙（foliage 全轮生叶卡 ∥
 *     default 入门 L4 顶位簇末 n 位候选 → 朵级集生花卡）；
 *   - Mid：径向 6/5/4 原段 + 轴向站点隔 1 抽 1（弦近似）+ L3/L4 末梢管不
 *     发射（末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据；簇位/卡决策照常派生）
 *     + **卡掩码 j % 2 < 1（9 选 5 = 56%——族标准 Mid 子集语义对 K9 奇数
 *     的取整档：j=0/2/4/6/8 入选〔**花位末 n 位段 ⊇ j = 8 恒入选 = 花身份
 *     Mid 延续**——每入门簇 ≥ 2 朵 Mid 存活；nandina K3 / hibiscus K9 /
 *     rosa K7 同判例的结构位复刻〕）** + 皮 876（基盖 36 + 基干 216 + L1
 *     240 + L2 384〔站点隔 1 抽 1〕）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1——皮 492）+ 冠 = High 簇位
 *     表驱动的**簇心代表壳卡**（**隔簇保留**〔stride 2〕× 交叉双**横展**壳
 *     卡——窄长轮生叶丛的远距水平剪影：径向长半幅 = 簇半径 + 0.22m 伸出
 *     余量〔长卡放射外伸的代表域〕× 竖向短半幅 = 长半幅 / aspect 域中值
 *     5.4 同源派生〔**横展近水平壳**——窄长放射叶幕的 Low 剪影读向；vs 族
 *     先例竖壳：竖向双竖卡对纵长卡丛的水平伸出覆盖不足，横展壳保 Low XZ
 *     轮廓连续〕，竖向居中锚定〔根边下移 half/2 不涨出 High bbox〕）
 *     + **花身份 Low 保留（观花资产判例第六例）**：default 卡源对入选 L4
 *     顶位簇（isTip + q≥0.72 门）发射**朵级花面壳卡**（花域 v∈[3.0,5.95]
 *     ——花面位姿与 High 花卡同派生函数〔枝顶集生位 + 外向微俯，零 rng〕
 *     ，宽 = 花卡宽域中值同源）——**保留判据**：观花资产身份轴 = 远读花色
 *     冠混相（红粉花簇群 × 深绿叶幕——本资产红/粉花卡为唯一花色远读承载
 *     位、无叶色键控承载位 ⇒ 花域壳卡为唯一承载位——hibiscus/rosa/杜鹃/
 *     栀子/紫丁香判例承接）⇒ **Low 双卡几何互异（花域壳卡人口差——
 *     presetSplitsGeometry 的 Low 侧语义，第五例）**；壳卡零 rng ⇒ Low
 *     双卡 rng 消费仍逐位恒等。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数
 *   （每簇 2 次 + 每候选 8 次——轮生方位公式/对生域回退/花位派生/朵位环方位/
 *   朵级俯角/壳卡身份为零 rng 确定性函数；**下段对生域门控只改方位公式与
 *   节位共享编组，不改任何消费次数**），被簇级距离抑制丢弃的簇位足额消费后
 *   丢弃；通透 roll 每候选无条件 1 次——任何条件跳过都禁止（档间同理：
 *   Mid/Low 的发射省略不省略消费；双卡同理：preset 只改消费后映射，不改
 *   消费次数）。**探针闭包教训（011.3 ③）**：rng 消费计数必须用包裹 rng
 *   闭包实测，不得事后重建流复算——消费次数以测试锁定快照为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所
 *      有权随调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；
 *      不修改 neriumShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪
 *      律；涌现值偏差归 3c/Step 4 视觉校准轮回传主代理）；**零 GLSL 字符串**
 *      （材质/深度材质 GLSL 归 3b——几何侧 customDepthMaterial 只透传引用
 *      〔资产入口〕）；果不建模（裁定 6 三判据否决第十三例——蓇葖 2 + 「栽
 *      培很少结果」物理缺席强否决 [1]）、无 winter 卡 + 无 autumn 键（裁定
 *      8——常绿处置沿承山茶/栀子/海桐/珊瑚树链第五例 + 花身份资产键控无
 *      族内先例 ⇒ nandina 式 presetSplitsGeometry 季相新增人口不触发）、
 *      无 clipped 卡（消费形制 = 南方公园/道路旁自然栽培丛——绿篱修剪态归
 *      散布线）、无变体卡（重瓣品种群 + 白花 cv. Paihua 域外记档归族门变体
 *      线——裁定 5）、芳香记档不建模（osmanthus/gardenia/syringa 先例链
 *      第四例）、毒性 Constraints 层记档不入建模面（裁定 8——非视觉身份
 *      轴，几何零表达）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NERIUM_SLOT0_PROFILE } from './neriumShapeProfile';
import type { NeriumCardPresetId } from './neriumShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, distToSegmentSq, posHash, segOf, thinStations, shellCardRandOf } from '../shared/treeGeometryMath';
import type { ChannelSeg } from '../shared/treeGeometryMath';
import { emitBarkDomainTube, emitBarkDomainBaseCap } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡内容路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  default/foliage 两卡源的尺寸域映射（轮生叶 ∥ 朵级花）在烘焙阶段键控（双卡 rng 恒等
 *  设计③：同一 u 值域改写——widthU → 轮生叶卡宽/花卡宽、aspectU → 轮生长宽比/花近圆比） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 轮生叶卡根→尖方向（簇平面辐射正对 + 前倾 + 上举 − r̂ 外拱垂；花卡不消费此朝向
   *  〔枝顶集生位另有簇端派生〕但照常消费其 rng） */
  cardDir: THREE.Vector3;
  /** 轮生叶卡宽轴（滚转收敛带后） */
  side: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：轮生叶卡 → leafWidth 域 / 花卡 → 花卡宽域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（轮生叶卡 aspect 域 / 花卡近圆比域——两卡种都消费此值
   *  〔漏斗冠面逐卡微变幅〕） */
  aspectU: number;
  /** 逐卡相位/变奏（轮生叶卡 aLeafRand 宿主；花卡 uv.u 同值双消费〔T014.10R
   *  单朵卡心锚定——signed 锚换源，消费次数不变保 rng 流稳定〕） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目；节位共享值〔轮生同节 3 叶 /
   *  对生域对内 2 叶〕） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..8：Mid 掩码 j%2<1 位 + **花位末 n 位段路由位**（j ≥ K−n——
   *  default 朵级集生花卡的固定派生位段，零 rng；K9 奇数 ⇒ 末 n 位段 ⊇ j=8 恒
   *  入选 Mid 掩码 = 花身份 Mid 延续的结构位） */
  emitOrdinal: number;
}

/** 叶簇记录（多干丛发射骨架的中段簇位——canopy 远景代理收割兼容面）：挂点 +
 *  簇心（= 挂点位，贴枝语义）+ 簇方向（挂点枝切向——花位外向方位基）+ 半径 +
 *  顶位标记（spread=1 生成位——**枝顶集生花位路由门**：L4 末位簇）+
 *  **轮生/对生域标记**（下段对生域门控诊断位——簇心 Y < 阈值×树高 → 对列卡
 *  原律回退；零 rng 确定性，不读 preset/档位） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——枝端顶位；**枝顶集生花位路由标记**：「聚伞花序顶生」
   *  FRPS [1] 的枝顶位语义，零 rng 固定派生） */
  isTip: boolean;
  /** 轮生域（true = 每节 3 叶 120° 环列；false = 下段对生域回退——4 对生对
   *  ±s 镜像 + j8 顶位单生槽，对列卡原律；FRPS「叶3-4枚轮生，下枝为对生」） */
  whorled: boolean;
}

/** 干记录（多干骨架账目——Structure 测试的基盘起源/干数带/倾角带断言面） */
interface StemRecord {
  originX: number;
  originZ: number;
  /** 自垂直倾角（度——stemLean 域抽样值） */
  leanDeg: number;
  /** 干长（米，rank × 抖动后） */
  length: number;
  /** 干基半径（米） */
  baseRadius: number;
  /** 干顶 Y（世界坐标 = 贴地平移前） */
  topY: number;
}

/** 构建上下文：发射槽 + 簇表 + 候选表 + 通道表 + 逐级统计（全树共享，逐枝累加） */
interface BuildCtx {
  bark: BarkSink;
  clusters: ClusterRecord[];
  clustersCulled: number;
  candidates: CardCandidate[];
  channels: ChannelSeg[];
  stems: StemRecord[];
  levelBranches: number[]; // [基干, L1, L2, L3, L4] = [6, 12, 24, 48, 96]
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  l1AttachYs: number[]; // L1 挂点 Y（近地面分枝断言面——首过渡 ts 0.18 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（**两卡种分项**——测试与预算锁定消费） */
export interface NeriumGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 轮生叶卡账目（组 1——v∈[0.0,2.97] 叶域；2 tri/卡；default = 花路由后余量
     *  轮生叶卡〔花叶同放伴生叶零减载〕；Low 壳卡归账同口径〔壳卡 = 簇心代表
     *  轮生叶卡〕） */
    leafCards: number;
    leafTriangles: number;
    /** 花卡账目（组 1——v∈[3.0,5.95] 花域；2 tri/卡；**1 卡 = 1 朵**；foliage
     *  恒 0〔结构性保证〕；Low default = 花面壳卡人口〔花身份 Low 保留〕） */
    flowerCards: number;
    flowerTriangles: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: NeriumCardPresetId;
    /** 通透账目：候选数与规则剔卡数（natural 密度场〔含地板〕——恒 natural 包络） */
    cardCandidates: number;
    channelRejects: number;
    gradientRejects: number;
    /** 多干骨架账目：干记录（基盘起源/倾角/干长/干径）+ 逐级枝数与平均起径
     *  （[基干, L1, L2, L3, L4] = [6,12,24,48,96]）+ L1 挂点 Y（近地面分枝断言面） */
    stems: StemRecord[];
    levelBranches: number[];
    levelMeanStartRadius: number[];
    l1AttachYs: number[];
    /** 冠参考系（密度场判定基准，米；世界坐标 = 贴地平移前） */
    crownCenterY: number;
    crownRadius: number;
    crownHalfHeight: number;
    /** 冠内归一化径向深度 q 五分桶（0–0.2 … 0.8+）：候选数与存活数——外密内疏
     *  的结构化证据（两卡源同账——骨架/通透不读 preset） */
    qCandidates: number[];
    qSurvived: number[];
    /** 通道线段表（诊断/测试口径：ax..bz + 半径 r；世界坐标 = 贴地平移前） */
    channels: { ax: number; ay: number; az: number; bx: number; by: number; bz: number; r: number }[];
    /** 叶簇账目（canopy 收割兼容扁平形态 + 顶位标记 tip + **轮生/对生域标记
     *  whorled**——下段对生域门控断言面） */
    clusters: {
      level: number;
      attachX: number;
      attachY: number;
      attachZ: number;
      cx: number;
      cy: number;
      cz: number;
      radius: number;
      dirX: number;
      dirY: number;
      dirZ: number;
      tip: boolean;
      whorled: boolean;
    }[];
    clustersCulled: number;
    /** 逐簇烘焙卡数（索引对齐 clusters——轮生叶 + 花两卡种合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两卡种合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐花卡所属簇索引（对齐花卡烘焙序——**L4 顶位簇挂点断言**的消费面：花卡挂
     *  L4 顶位簇〔枝顶集生位〕） */
    flowerCardClusters: number[];
    /** 逐花卡俯角（度，自水平向下——外向微俯实测账；设计带 [5, 25]：顶生聚伞
     *  外向微俯读向的确定性散列派生，零 rng） */
    flowerNodDeg: number[];
    /** 入门簇索引账（**门基诊断**——L4 顶位簇 isTip + q ≥ 0.72 外冠壳门的
     *  全过集，不依赖末 n 位存活：High 花卡 = 本集的末 n 位存活子集、Low 花面
     *  壳卡 = 本集的隔簇访问子集——两档花人口的共同人口基；门不读 preset ⇒ 跨卡
     *  恒等；gardenia/syringa flowerGateClusters 同法诊断位） */
    flowerGateClusters: number[];
  };
}

// ── 夹竹桃骨架姿态常量（syringa M14 2.8m 同锚档整体直承——结构常数：槽间恒等） ──

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.52 / 下垂 ×t×0.18——
 *  「常绿直立大灌木 + rounded」先直立后外拱成圆冠肩位的确定性零 rng 漂移；与
 *  levels.arch 枝级外拱两段共构 rounded 拱语言；**0.52 = rounded 密丛档**
 *  （syringa 同值直承——gardenia 0.48 密圆冠收档 ↔ viburnum 0.55 开展宽幅
 *  之间） */
const STEM_ARCH_OUT = 0.48;
/** 干外拱下垂系数（×t×0.14——「常绿直立大灌木」FRPS [1] 的直立主相：外拱以下垂
 *  **0.14 收窄档**〔syringa 0.18 起步收档——窄长轮生卡水平外伸 ~0.3m/侧的宽轴
 *  补偿侧：下垂项压高抬宽，直立端收档对冲；探针定档〕） */
const STEM_ARCH_DROOP = 0.1;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.48 / 下垂 ×t×0.18
 *  ——L1 0.13 斜出 → L4 0.28 末级外拱〔rounded 收缘外拱的枝级梯度——与干级
 *  stemCurve 0.33 两段共构；**双端收窄档**：外向族常量 0.55 → 0.48〔窄长卡
 *  水平外伸的宽轴补偿〕+ 下垂 0.30 → 0.18〔直立主相——下垂减项纯加高不加宽
 *  的解耦杠杆，slot-7 宽端种子 wh 收带主杠杆之二；探针三轮定档〕〕） */
const LEVEL_ARCH_OUT = 0.48;
const LEVEL_ARCH_DROOP = 0.18;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**0.68 = M14 2.8m 档探针定档**〔syringa
 *  同锚 0.633 起步 → 首测 slot-0 涌现 2.50 = 锚 2.8 −10.7% 贴带外 → 0.65 →
 *  0.68 两轮上修：slot-7 宽端种子涌现 wh 1.272 越族带 → 加高对 + LEVEL_ARCH_OUT
 *  收窄对共构收带；本例长卡下垂项〔LEAF_ARCH_DROOP〕压低涌现高，与 syringa
 *  近方卡档的姿态差分；越 ±10% 锚准带即回调记档归 3c〕） */
const STEM_RISE_BOOST = 0.68;

/** 干基半径域（比例——×树高）：2.5–3.2m 多干丛生基径 ~2–4cm（profile
 *  channelRadius 注记档）→ 2.8m 档 Ø 2.35–4.18cm（DBH Unknown——工程设定；
 *  rank 起径乘子另乘；大体量槽干径随树高同比） */
const STEM_BASE_R_MIN = 0.0042;
const STEM_BASE_R_SPAN = 0.0033;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——**4 级链全消费**：syringa 同值直承
 *  〔同构 6 干/簇位 432/K 档——L1 0.32 上冠长枝 + 逐级渐次延长〕；挂簇枝长
 *  cap 的长度源） */
const LEVEL_LENGTH_RATIO = [0.32, 0.44, 0.58, 0.62] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.66, 0.7] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——延伸链上段的上举；0.22 =
 *  M14 探针定档〔syringa 0.16 起步上修——长卡下垂项压低涌现高的补偿侧，与
 *  CHILD_H_MIX 收窄共构 slot 间 wh 展宽压缩的等量加高对〕） */
const TIP_EXTEND_LIFT = 0.22;
/** 侧枝方向水平/上举混合（rounded 密丛的枝级侧：水平分量 **0.42**〔syringa
 *  0.52 起步三轮收档：窄长轮生卡水平外伸 ~0.3m/侧的宽轴补偿——干姿 + 枝级
 *  外拱 + 中长卡外伸共构涌现 w/h，首测 0.52 下 slot-7 涌现 1.313 越族带上沿
 *  → 0.48 → 0.44 → 0.42；「直立大灌木」直立主相读向侧承〕× 上举 0.38–0.66
 *  〔枝端簇梢上举——枝上段花位读向；**下限 0.32→0.38 上修**：直立端解耦加高
 *  （slot-7 宽端种子 wh 收带主杠杆之三——上举项加高同时收宽，探针定档）〕；
 *  与 stemLean/stemCurve 共构物理冠幅） */
const CHILD_H_MIX = 0.42;
const CHILD_UP_MIN = 0.38; // 上举域下限（0.32 族值起步上修 0.06——直立端解耦加高档）
const CHILD_UP_SPAN = 0.28; // → 0.66

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域
 *  下段生效；0.40 = M14 中位档〔syringa 同值直承〕——多干丛生密丛下段带的
 *  密度场侧；**下枝满叶**〔FRPS「下枝为对生」[1]——下段带叶直句侧承〕） */
const DENSITY_FLOOR_BAND = 0.4;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——通透
 *  带读向集中干基，裙幅段释放；族先例终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 轮生节列叶卡语言常量（对列卡语言的轮生改写——hibiscus 互生改写同型第二种；
//    数值真相源 = profile 导出〔leafWidth/leafAspect 域〕+ 本节姿态常量） ──

/** 轮生环列步进（2π/3 = 120°——「叶3-4枚轮生」FRPS [1] ＝ NC State "whorls
 *  of 3 or 4" [6] ＝ FOC 属 "Leaves in whorls of 3" [4] 三源的几何落地；
 *  **族内轮生首例 = 叶序三态集齐**：π 对生 ↔ 黄金角互生 ↔ 2π/3 轮生——对列卡
 *  语言轮生改写〔裁定 4，hibiscus 互生改写同型〕；**方位公式零 rng**——环列
 *  结构是身份信号，抖动只提供自然不齐） */
const WHORL_RING_STEP = (2 * Math.PI) / 3;
/** 节间错位角（π/3 = 60°——相邻轮生节环列相位错开半档〔120°/2〕：节列螺旋
 *  读向，vs 对生 decussate 90° 交互对生 / 互生黄金角单侧序列的谱系第三式；
 *  零 rng 确定性） */
const WHORL_NODE_STAGGER = Math.PI / 3;
/** 轮生方位抖动 ±0.20 rad（≈±11.5°——轮生环列可读优先的小档抖动；syringa
 *  decussate 同值直承；jitter 每候选恰 1 次不变——rng 恒等不破；**对生域
 *  回退时同幅抖动**——对列卡原律） */
const WHORL_JITTER = 0.2;
/** 对生域回退的 decussate 对生对步进角（π/2 = 90°——对列卡原律：φ_j =
 *  ⌊j/2⌋×90° + (j mod 2)×180°；**下段对生域门控**〔FRPS「下枝为对生」[1]〕
 *  的回退公式——gardenia K9 律逐字复制：4 对生对 + j8 顶位单生槽沿枝切向） */
const DECUSSATE_PAIR_STEP = Math.PI / 2;
/** 轮生叶沿枝向前倾分量（簇平面辐射正对基础上的沿枝前倾——长叶微前伸读向） */
const WHORL_FORWARD_TILT = 0.18;
/** 簇形球面抖动幅度（轮生自然不齐的弱抖动——syringa 同值直承） */
const FOLIAGE_WOBBLE = 0.15;
/** 叶面上举分量基（卡尖沿放射向的竖向偏置——长叶内举端；**0.48 上举档**：
 *  轮生窄长叶外举上扬读向〔照片整枝叶列上举——「叶3-4枚轮生」的环列上扬
 *  姿态〕+ 涌现 wh 顶带的卡级收宽补偿（探针定档））+ r̂ 线性外拱垂 0.14
 *  （内位上举 0.48 → 外位 r̂=1 净 0.34 仍上举〔环列外段平展端——自然拱的
 *  微垂梯度〕；确定性零 rng（r̂ 已抽样值复用）） */
const LEAF_PLANE_LIFT = 0.48;
const LEAF_ARCH_DROOP = 0.14;
/** 滚转收敛带（±0.6 rad ≈ ±34°——窄长叶自然扭转的出面配额：轮生环列 3D
 *  放射已充分出面，收敛带保留环列同面读向〔vs hibiscus 全幅滚转：近平面
 *  共位语义不成立才全幅〕；rosa 羽列同面读向保留的同型判据；rng 消费数
 *  不变〔1 次〕，仅值域收窄） */
const WHORL_ROLL_BAND = 0.6;
/** 轮生节列的节位沿枝纵列偏移步长（×簇半径——节 m 偏移 (m−1)×步长沿挂点枝
 *  切向：3 轮生节沿枝展开的节柱读向〔v 域平移不变节列的空间侧〕；确定性
 *  零 rng） */
const NODE_COLUMN_STEP = 0.5;
/** 下段对生域门控阈值（簇心 Y < 此值×树高 → 对列卡原律回退——FRPS「叶3-4
 *  枚轮生，下枝为对生」[1] 的「下枝」域：首过渡 ts 0.18 低位分枝 + 密生地板
 *  0.52 共构的下段带；totalHeight 涌现前采样值判定——确定性零 rng，不读
 *  preset/档位/簇生成序） */
const LOWER_OPPOSITE_H = 0.26;
/** 簇内壳偏置抽样常量（r̂ 抽取公式 mix(1−bias, 1, rng^γ) 的宽域平摊——family
 *  直承；**节位共享**：轮生域同节 3 叶共享〔节首位消费落值、节内后续无条件
 *  消费后丢弃复用〕/ 对生域对内共享〔对首落值、对次复用〕——osmanthus 冻结
 *  接口④消费-丢弃变体的节位版） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

// ── 朵级集生花卡语言常量（冻结接口 1 的几何实现位——朵级真比例第六例·带下端
//    贴边档；数值依据 Spec §花账目：花径主锚 3–3.8cm 近 1:1 + 聚伞花序顶生
//    着花数朵 + 总花梗 ~3cm + 花梗 7–10mm） ──

/** 花卡宽域（米）：真花径主锚 **3–3.8cm**（FRPS「长和直径约3厘米」[1] ＝
 *  NC State 1–1.5in = 2.5–3.8cm [6]）**近 1:1 映射**（朵级已是质量单元——
 *  带下端贴边档；照片 4–5cm 大花个体上限佐证不承主锚；漏斗长筒 + 5 裂倒卵
 *  圆瓣 + 副花冠喉部弱表达 + 蕊 5 内藏归 3b SDF）。**冻结接口 1 派生源——
 *  花卡宽域 0.032–0.038 单域直取中值 0.035（NERIUM_FLOWER_CARD_W_MID，
 *  沿 rosa/hibiscus/gardenia DAG）** */
const FLOWER_CARD_W_MIN = 0.032;
const FLOWER_CARD_W_SPAN = 0.006; // → 0.038（花径主锚上界）
/** 花冠面近圆比域（漏斗 5 裂冠面的逐卡微变幅——朵级统计面近方卡；vs 轮生叶
 *  卡 aspect 4.4–6.4 纵长的域差分） */
const FLOWER_RATIO_MIN = 0.9;
const FLOWER_RATIO_SPAN = 0.2; // → 1.1
/** 花面俯角域（度，自水平向下——**外向微俯**）：顶生聚伞外向微俯读向的工程带
 *  **5°–25°**（微俯谱——vs rosa 8°–35° 花梗细长大花下垂 / hibiscus +30°–
 *  +55° 外向仰面的朝向差分位：本例总梗 ~3cm 顶着花序、朵级花梗短〔7–10mm〕
 *  ⇒ 微俯窄带；posHash 确定性散列逐朵派生，零 rng） */
const FLOWER_NOD_MIN_DEG = 5;
const FLOWER_NOD_SPAN_DEG = 20;
/** 枝顶集生簇派生常量：集生基位 = 簇心〔顶位挂点〕沿外向方位外移 0.5×簇半径
 *  （cap 3.3cm——**总花梗 ~3cm** [1] 的外向侧：聚伞总梗顶着花序外伸）+ 上提
 *  1.2cm（总梗顶生位微升——花序高于枝顶叶位）+ 朵位环散布半径 0.9cm +
 *  3.4mm×(n−1)（**花梗 7–10mm** [1] 下限 + 集生朵间错位——4–8 朵不重叠的
 *  近距散布带）+ 朵级下俯 6–13mm（花梗下垂侧——顶生聚伞外向微俯谱） */
const FLOWER_PEDUNCLE_OUT = 0.5;
const FLOWER_PEDUNCLE_OUT_CAP = 0.033;
const FLOWER_PEDUNCLE_LIFT = 0.012;
const FLOWER_PEDICEL_R = 0.009;
const FLOWER_SPREAD_GAIN = 0.0034;
const FLOWER_HANG = 0.01;
/** 集生簇人口域：n = 4 + ⌊posHash×5⌋ ∈ {4,…,8}（「聚伞花序顶生，着花数朵」
 *  FRPS [1]——每序朵数 Unknown〔志书只给「数朵」定性〕→ 工程统计带 4–8/簇
 *  〔照片佐证带内——fl2 顶生粉花簇〕；vs rosa {2,3,4} 的谱位上移——集生人口
 *  更高；零 rng 确定性派生） */
const FASCICLE_MIN = 4;
const FASCICLE_SPAN = 5;
/** 花面方位判定盐（近铅垂簇切向的确定性回退方位——posHash 分通道） */
const FLOWER_AXIS_SALT = 7.1;
/** 花面俯角判定盐（与方位盐/集生簇盐/散布盐错开） */
const FLOWER_NOD_SALT = 13.3;
/** 集生簇人口判定盐（每保留 L4 顶位簇一次派生） */
const FASCICLE_SALT = 17.9;
/** 朵位环散布判定盐（每朵两通道：环方位 + 环半径） */
const FLOWER_SPREAD_SALT = 23.7;

/**
 * 花卡宽域中值（**冻结导出——材质横向归一分母单源**，Step 3a/3b 冻结接口 1）：
 * = (花卡宽下限 + 上限) / 2 = (0.032 + 0.038) / 2 = **0.035**（单域直取中值——
 * 沿 rosa ROSA_FLOWER_CARD_W_MID / hibiscus / gardenia / syringa 同型 DAG：
 * 单源 = 本文件两域常量；派生非双写）；3b 方案 A 横向重建 s = dot(position,
 * normalize(cross(UP, 花面法线))) / 本值 的归一分母 import 消费（同型第九例：
 * 单源在几何，禁双写禁硬编码）。
 */
export const NERIUM_FLOWER_CARD_W_MID = (FLOWER_CARD_W_MIN + FLOWER_CARD_W_MIN + FLOWER_CARD_W_SPAN) / 2;

/** 冠壳层路由门（q ≥ 此值的 L4 顶位簇入花路由）——门语义消费沿承（杜鹃首例 +
 *  山茶第二例 + 栀子第三例 + 紫丁香第四例后**第五例**——014.12 裁定 1：不新建
 *  门、不重估阈值；杜鹃 3c 像素量化校准终值 0.72 壳外带：枝顶簇位的冠壳外带
 *  子集皆可挂花，冠内深位簇恒叶〔包络内推不达面 → 纯隐面三角〕。路由仍是
 *  消费后映射——零新增 rng，六组合恒等不破） */
const FLOWER_SHELL_Q = 0.72;

/** 冠壳层路由门导出（**冻结常量——测试消费单源**：L4 顶位簇 q ≥ 此值入花
 *  路由；门语义消费沿承——014.12 裁定 1 记档位） */
export const NERIUM_FLOWER_SHELL_Q = FLOWER_SHELL_Q;

// ── uv 域常量（冻结接口 2——族内三域卡组规范第十一→第十二数据点：阈值 3.0 / 6.0
//    承 pittosporum/viburnum/nandina/hibiscus/rosa/杜鹃/山茶/紫荆/栀子/紫丁香
//    终态）──

/** 叶域 uv 常量（三域之一：叶域 v ∈ [0.0, 2.97]）：卡根（叶基）0.0 → 卡尖
 *  2.97（<3.0 守卫——与花域 v ≥ 3.0 严格隔离）；**u = 卡内横向 0–1 空间坐标**
 *  （r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质叶 SDF 卡心
 *  居中消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 花域 uv 常量（三域之二：花域 v ∈ [3.0, 5.95]）：卡根（冠面下缘）3.0 →
 *  卡尖（冠面上缘）5.95（<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 卡心
 *  横向锚 s_c**（候选 6 顶点同值——T014.10R 单朵卡心锚定：dot(卡心, 右手基
 *  宽轴)/NERIUM_FLOWER_CARD_W_MID；3b SDF 朵位锚定卡 uv 中心〔卡心
 *  v = 4.475〕——与轮生叶卡 u 分立双契约） */
const FLOWER_UV_V_BASE = 3.0;
const FLOWER_UV_V_TIP = 5.95;

// ── LOD 三档发射计划（家族方法复制——档位只改「发射」，不改骨架决策/rng 消费序） ──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/簇位/卡候选决策，差异全在发射密度 */
interface LodEmissionPlan {
  /** 逐管径向段 [基干, L1, L2, L3, L4]（High = profile 原值；Mid/Low 原段 + 站点抽稀） */
  radial: number[];
  /** 逐管轴向发射站点抽取步长（1 = 全发射；>1 = 每隔 step 站发射一站 + 恒保末站） */
  stationStep: number[];
  /** 基干与 L1–L4 逐级是否发射管（false = 只递归不发射——子枝/簇位/卡候选/rng 照常派生） */
  emitTube: boolean[];
  /** 簇内卡发射掩码（每簇 K=9 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙
   *  ——Mid 掩码 j%2<1〔9 选 5 = 56%——族标准 Mid 子集语义对 K9 奇数的取整档；
   *  花位末 n 位段 ⊇ j=8 恒入选 = 花身份 Mid 延续——每入门簇 ≥ 2 朵 Mid 存活〕；
   *  候选生成/通透过滤/花位路由/rng 消费对全候选照常，掩码只在烘焙阶段生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/路由照常），隔 stride 簇发射簇心代表
   *  横展壳卡（交叉双横壳——叶域）+ default 花身份保留位（每个入选 L4 顶位簇发射
   *  花面壳卡——花域） */
  shellCards: boolean;
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算锁定见
 * ../assets/asset_shrub_nerium.asset〔收尾 Step 对账〕；48 组合全表锁见
 * neriumLod 分件）：
 * - High 皮 3252（拓扑恒等不动：基盖 36 + 基干 432 + L1 480 + L2 576 + L3 576 +
 *   L4 1152〔segs 6 档〕）；Mid 皮 876 = 基盖 36 + 基干 216 + L1 240 + L2 384
 *   （径向原段 + 站点隔 1 抽 1 + L3/L4 末梢不发射〔末梢 Ø ≈ 2–4mm Mid 观距
 *   亚像素——族判据〕）；Low 皮 492 = 基盖 36 + 基干 216 + L1 240（基干 + L1
 *   极简管——族「基干 + L1」Low 骨架位）。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 2 < 1——9 选 5 = 56%，族标准 Mid 子集
 *   语义；花位末 n 位段 ⊇ j=8 ⊂ 偶数集 ⇒ 每入门簇 ≥ 2 朵 Mid 存活）。
 * - Low 卡 = **隔簇横展叶壳**（stride 2）+ **default 花面壳卡**（每个入选 L4
 *   顶位簇 1 朵——花身份 Low 保留判例第六例：观花资产远读红粉花色冠混相经
 *   花域壳卡承载〔本资产红/粉花卡为唯一花色远读承载位、无叶色键控承载位〕；
 *   人口 ≈ High 花卡门基 1/2 ⇒ **Low 双卡几何互异**〔花域壳卡人口差——
 *   presetSplitsGeometry 的 Low 侧语义第五例〕；壳卡零 rng ⇒ Low 双卡 rng
 *   消费仍逐位恒等）。
 */
function lodPlanFor(profile: ShrubShapeProfile, level: ProceduralLevel): LodEmissionPlan {
  if (level === 'high') {
    // 缺省档全发射：profile 原值直读 + 步长 1（thinStations 原数组透传）
    return {
      radial: [profile.stems.radial, ...profile.levels.map((l) => l.radial)],
      stationStep: [1, 1, 1, 1, 1],
      emitTube: [true, true, true, true, true],
      cardEmitEvery: 1,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  if (level === 'mid') {
    // 径向 6/5/4/3/3 原段 + 隔 1 抽 1（曲线弦近似）+ L3/L4 末梢管不发射（末梢
    // Ø ≈ 2–4mm Mid 观距亚像素；簇位/卡决策照常派生）+ 卡掩码 j%2<1（9 选 5
    // ——族标准 Mid 子集语义对 K9 奇数的取整档；花位末 n 位段 ⊇ j=8 恒入选
    // = 花身份 Mid 延续）
    return {
      radial: [6, 5, 4, 3, 3],
      stationStep: [2, 2, 2, 2, 2],
      emitTube: [true, true, true, false, false],
      cardEmitEvery: 2,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  // Low：基干 + L1 极简管（径向 6/5——近距剪影圆度档；皮 492；L2–L4 不发射
  // 〔递归照常走完消费 rng/派生簇位与卡候选〕）；冠层转壳卡模式——隔簇（stride 2）
  // 发射叶域交叉双横展壳卡 + default 每个入选 L4 顶位簇发射花面壳卡（花身份
  // 保留——红粉花远读唯一承载位）
  return {
    radial: [6, 5, 4, 3, 3],
    stationStep: [2, 2, 2, 2, 2],
    emitTube: [true, true, false, false, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
    shellStride: 2,
  };
}

/** Low 横展壳卡径向长半幅余量（米）：窄长轮生叶卡自簇心的常态伸出 ≈ r̂×簇半径
 *  + 卡长（0.05–0.07 宽 × 4.4–6.4 长 → 卡长 0.22–0.45——中卡档纵长端）——取
 *  0.22 使横展壳吞并簇半径 + 常态伸出代表域（**横展近水平壳**：窄长放射叶幕
 *  的 Low 剪影——vs 族先例竖壳：竖向双竖卡对纵长卡丛的水平伸出覆盖不足
 *  〔竖壳水平半幅 = half/aspect ≈ 0.05 ≪ 卡伸出 ~0.3 ⇒ Low XZ 轮廓塌缩〕，
 *  横展壳保档间 XZ 轮廓连续；竖向居中锚定下壳卡不涨出 High bbox） */
const LOW_SHELL_REACH = 0.22;
/** Low 横展壳卡竖向短半幅余量（米）：簇半径 + 此值 = 壳竖向半幅——吞并轮生
 *  节柱竖向散布 + 长卡尖上举/下垂的代表域（档间 Y 轮廓连续的竖侧；探针定档
 *  ——首测 aspect 直除半幅 0.057 下 ΔlowH ≈ 0.32 越族包络 0.30 → 0.10 余量
 *  吞并上举域后 ΔlowH ≈ 0.19 带内）。横展壳两余量各自同源吞并 High bbox
 *  两侧代表域——ratio = 径向半幅/竖向半幅逐簇派生（vs 族先例竖壳 1/aspect
 *  单源比的横展改写位） */
const LOW_SHELL_V_MARGIN = 0.1;
/** Low 每入选簇叶壳卡数（交叉双横卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;

// ── 卡发射（组 1——轮生叶卡 v∈[0.0,2.97] / 花卡 v∈[3.0,5.95]；两卡种同
//    emitCardSpatial 顶点流，u 语义按卡种分域：轮生叶 = 横向 0–1 空间坐标 /
//    花卡 = 卡心横向锚 s_c〔T014.10R 单朵卡心锚定〕） ──

/**
 * 枝顶集生簇朵位派生（**零 rng 确定性函数**——rosa 集生簇方法的朵级真比例版；
 * High 烘焙卡与 Low 花面壳卡同派生源——档间花位一致）：
 * - 簇人口 n = 4 + ⌊posHash×5⌋ ∈ {4,…,8}（「聚伞花序顶生，着花数朵」FRPS [1]
 *   ——每序朵数 Unknown 的工程统计带，零 rng——每顶位簇一次派生）；
 * - 集生基位 = 簇心〔顶位挂点〕沿外向方位外移 0.5×簇半径（cap 3.3cm——**总花
 *   梗 ~3cm** [1] 外向侧）+ 上提 1.2cm（总梗顶着花序的顶生位）；
 * - 每朵位置 = 集生基位 + 朵位环散布半径 0.9cm + 3.4mm×(n−1)（**花梗 7–10mm**
 *   [1] 下限 + 集生朵间错位——环方位 posHash）+ 下俯 6–13mm（花梗下垂侧）；
 * - 每朵朝向 = 朵位环方位（微偏簇外向基 0.35——集生散布的弱相干）× **俯角
 *   5°–25°**（外向微俯谱——花面法线 = 方位×cos(nod) − UP×sin(nod)）；
 * - 外向基 = 簇切向水平投影（近铅垂回退 posHash 方位盐）。
 * 返回逐朵 { pos, w, l, axis, nodDeg }（k = 0…n−1——候选末 n 位段 j = K−n+k
 * 路由的消费面）。
 */
function flowerFascicleOf(
  cluster: { cx: number; cy: number; cz: number; radius: number; dirX: number; dirY: number; dirZ: number },
  saltShift: number,
): {
  count: number;
  placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; nodDeg: number }[];
} {
  const { cx, cy, cz, radius } = cluster;
  // 簇人口（零 rng——每顶位簇一次派生；{4,…,8} 工程统计带）
  const count = FASCICLE_MIN + Math.floor(posHash(cx, cy, cz, FASCICLE_SALT + saltShift) * FASCICLE_SPAN);
  // 外向基向：簇切向水平投影（近铅垂回退 posHash 方位盐）
  let outward = new THREE.Vector3(cluster.dirX, 0, cluster.dirZ);
  if (outward.lengthSq() < 1e-6) {
    const az = posHash(cx, cy, cz, FLOWER_AXIS_SALT + saltShift) * Math.PI * 2;
    outward.set(Math.cos(az), 0, Math.sin(az));
  }
  outward.normalize();
  // 集生基位 = 簇心沿外向外移（总梗 ~3cm 外向侧 cap）+ 上提（总梗顶着花序的顶生位）
  const fascicleBase = new THREE.Vector3(cx, cy, cz)
    .addScaledVector(outward, Math.min(FLOWER_PEDUNCLE_OUT * radius, FLOWER_PEDUNCLE_OUT_CAP))
    .addScaledVector(UP, FLOWER_PEDUNCLE_LIFT);
  const placements: {
    pos: THREE.Vector3;
    w: THREE.Vector3;
    l: THREE.Vector3;
    axis: THREE.Vector3;
    nodDeg: number;
  }[] = [];
  for (let k = 0; k < count; k++) {
    // 朵位环方位 + 环半径（零 rng——每朵两通道散列；环半径 = 花梗下限 9mm +
    // 集生朵间错位 3.4mm×(n−1)：4–8 朵不重叠的近距散布带）
    const ringAz = posHash(cx, cy, cz, FLOWER_SPREAD_SALT + k * 1.31 + saltShift) * Math.PI * 2;
    const ringR =
      (FLOWER_PEDICEL_R + FLOWER_SPREAD_GAIN * (count - 1)) *
      (0.35 + 0.65 * posHash(cx, cy, cz, FLOWER_SPREAD_SALT + 40.7 + k * 1.13 + saltShift));
    const ringDir = new THREE.Vector3(Math.cos(ringAz), 0, Math.sin(ringAz));
    // 花位 = 集生基位 + 环散布 + 下垂（朵级花梗 7–10mm 下垂侧——逐朵变幅）
    const hang = FLOWER_HANG * (0.6 + 0.6 * posHash(cx, cy, cz, FLOWER_NOD_SALT + 31.3 + k * 0.59 + saltShift));
    const pos = fascicleBase.clone().addScaledVector(ringDir, ringR).addScaledVector(UP, -hang);
    // 花面朝向：朵位环方位（弱偏簇外向基 0.35——集生散布的弱相干）× 俯角 5°–25°
    // （外向微俯谱——顶生聚伞外向微俯读向 [1]）
    const nodDeg = FLOWER_NOD_MIN_DEG + posHash(cx, cy, cz, FLOWER_NOD_SALT + k * 0.87 + saltShift) * FLOWER_NOD_SPAN_DEG;
    const nod = THREE.MathUtils.degToRad(nodDeg);
    const facing = ringDir.clone().addScaledVector(outward, 0.35).normalize();
    const axis = facing
      .clone()
      .multiplyScalar(Math.cos(nod))
      .addScaledVector(UP, -Math.sin(nod))
      .normalize();
    const w = new THREE.Vector3(facing.z, 0, -facing.x).normalize(); // 面内水平宽轴（T014.10R 右手基：宽轴 = normalize(cross(UP, axis)) 同向〔重建轴逐位同向〕，w×l = axis 绕向 winding·normal −1→+1——rosa 014.10 同式）
    const l = axis.clone().cross(w).normalize(); // 面内上向长轴（axis×w ⇒ l 方向，v 根→尖语义保持）
    placements.push({ pos, w, l, axis, nodDeg });
  }
  return { count, placements };
}

/**
 * 分枝递归：level 0–3（L1–L4——**4 级链族默认**）；路径 = 起点方向 + 每步游走 +
 *  末级外拱下垂偏置（levels[].arch 沿 t 增强——rounded 收缘外拱的枝级梯度）；
 *  起径 = 挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 × LEVEL_END_TAPER；
 *  子枝挂点内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；**末两级簇位**（L3
 *  次级承 clustersL3 组 / L4 末级承 clustersL4 组——4 级链下末两级 = L3/L4）：
 *  K9 轮生节列卡候选〔**轮生域**：每节 3 叶 120° 环列（φ_j = ⌊j/3⌋×60° +
 *  (j mod 3)×120° + 微抖动）+ 节位共享 r̂（同节 3 叶——节首位落值、节内后续
 *  无条件消费后丢弃复用）+ 节位沿枝切向纵列偏移；**下段对生域门控**（簇心
 *  Y < 0.26×树高 → 对列卡原律回退：4 对生对 ±s 镜像〔对内共享 r̂〕+ j8 顶位
 *  单生槽沿枝切向——gardenia K9 律逐字复制；门控零 rng 只改方位公式与编组〕；
 *  通透过滤在收冠后统一执行。
 *  **childPlan 过渡索引 = level+1**（L[level] 的子级消费 childPlan[level+1]——
 *  「逐过渡级一项」契约的正确过渡消费；nandina/hibiscus/rosa/杜鹃/gardenia/
 *  syringa 修正位沿用）。
 *  **全枝轮生密列中段簇位**（clusterInnerStartL3/L4 = 0.30/0.36 中段偏内 +
 *  末位簇 = 枝端顶位〔**枝顶花位路由标记**〕；生成序枝端簇优先〔倒序〕——簇级
 *  抑制先保证枝端簇位，沿途簇让位）。
 *  LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按 lod
 *  计划抽稀；簇决策/簇内候选生成与档位、preset 均无关（发射省略不省略消费）。
 */
function growBranch(
  ctx: BuildCtx,
  rng: () => number,
  profile: ShrubShapeProfile,
  lod: LodEmissionPlan,
  level: number,
  start: THREE.Vector3,
  dirIn: THREE.Vector3,
  length: number,
  startR: number,
  phase: number,
  totalHeight: number,
): void {
  const spec = profile.levels[level]!;
  // 末径锥度 + 细梢下限：endR ∈ [梢下限, startR]——下限不反超起径（4 级链细梢
  // 级起径 ~1.0–1.4mm < 家族梢下限 2.5mm 的场景下保持恒径发丝梢，禁倒挂锥度）
  const endR = Math.min(startR, Math.max(startR * LEVEL_END_TAPER, 0.0025));
  const pts: THREE.Vector3[] = [];
  const radii: number[] = [];
  let d = dirIn.clone().normalize();
  // 末级外拱外向基向（枝基水平径向——近铅垂枝的确定性回退）
  const outDir = new THREE.Vector3(dirIn.x, 0, dirIn.z);
  if (outDir.lengthSq() < 1e-6) outDir.set(1, 0, 0);
  outDir.normalize();
  // 子枝起点内埋（回退进父枝体内；末级细枝回退量加大遮梢孔）
  const p0 = start.clone().addScaledVector(d, -(startR * 2.5 + 0.008));
  let p = p0;
  for (let i = 0; i <= spec.segs; i++) {
    const t = i / spec.segs;
    pts.push(p.clone());
    radii.push(startR + (endR - startR) * t); // 线性锥度（连续到子级）
    if (i < spec.segs) {
      d.add(randUnit(rng).multiplyScalar(spec.wander)).normalize();
      // 末级外拱下垂：漂移随 t 增强（L1 斜出 → L4 末级外拱——rounded 收缘外拱
      // 梯度；确定性零 rng）
      d.addScaledVector(outDir, spec.arch * t * LEVEL_ARCH_OUT).addScaledVector(UP, -spec.arch * t * LEVEL_ARCH_DROOP);
      p = p.clone().addScaledVector(d, length / spec.segs);
    }
  }

  // 管发射按档位计划：未发射级（Mid L3/L4、Low L2–L4）只递归不发射——站点/簇位/卡候选/rng 照常
  if (lod.emitTube[1 + level]!) {
    emitBarkDomainTube(ctx.bark, thinStations(pts, lod.stationStep[1 + level]!), thinStations(radii, lod.stationStep[1 + level]!), lod.radial[1 + level]!);
  }
  ctx.levelBranches[1 + level]!++;
  ctx.levelRadiusSum[1 + level]! += startR;
  ctx.maxY = Math.max(ctx.maxY, pts[pts.length - 1]!.y);

  const radiusAt = (t: number): number => {
    const idx = t * spec.segs;
    const i = Math.min(spec.segs - 1, Math.floor(idx));
    return THREE.MathUtils.lerp(radii[i]!, radii[i + 1]!, idx - i);
  };
  const pointAt = (t: number): THREE.Vector3 => {
    const idx = t * spec.segs;
    const i = Math.min(spec.segs - 1, Math.floor(idx));
    return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
  };

  // ── 末两级簇位（level 2 = L3 次级〔clustersL3 组〕/ level 3 = L4 末级
  //    〔clustersL4 组〕；末位簇 = 枝端顶位〔**枝顶花位路由标记**〕；生成序
  //    枝端簇优先〔倒序〕——簇级抑制先保证枝端簇位，沿途簇让位──
  const lastLevel = profile.levels.length - 1;
  const clusterCount = level === lastLevel - 1 ? profile.clustersL3 : level === lastLevel ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isLastLevel = level === lastLevel;
    const inner = isLastLevel ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isLastLevel ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，**顶位**——枝顶花位路由标记），其余自
      // inner 起均匀散布（+抖动）——**全枝轮生密列中段偏内挂点**（inner
      // 0.30/0.36——「叶3-4枚轮生」全株叶列语境 + 整枝满叶读向；**枝顶花位**
      // 由 L4 末位簇顶位 × isTip × q≥0.72 门承接〔3a，模块头设计②〕）；生成序
      // 枝端簇优先（倒序）——簇级抑制先保证枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（花位外向方位基；t 端点自动退化为单侧差分）
      const tangent = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      // 簇半径：profile 域抽样 × 次级乘子 × 挂簇枝长比例上限 cap（rng 先消费再 cap——
      // 消费次数恒定；簇尺度随枝条活力 + 同枝簇间间隙保证）
      const radius = Math.min(
        (profile.clusterRadiusMin + rng() * profile.clusterRadiusSpan) * (isLastLevel ? 1 : profile.clusterRadiusScaleL3),
        length * profile.clusterRadiusLengthCap,
      );
      // 簇中心 = 挂点位（贴枝语义——shrub 契约无 clusterForwardOffset）
      const center = attach.clone();
      // 下段对生域门控（零 rng 确定性——FRPS「下枝为对生」：簇心 Y 低于
      // LOWER_OPPOSITE_H×树高的下段带 → 对列卡原律回退；门控不读 preset/档位）
      const whorled = center.y >= LOWER_OPPOSITE_H * totalHeight;
      // 簇级显式剔除：与已保留簇中心距 < clusterMinSeparation×(ri+rj) 的簇位丢弃（跨枝
      // 拓扑共位——后生成者让位）；簇位与候选 rng 仍无条件消费（确定性纪律）
      let kept = true;
      for (const k of ctx.clusters) {
        if (center.distanceTo(k.center) < profile.clusterMinSeparation * (radius + k.radius)) {
          kept = false;
          break;
        }
      }
      const clusterIndex = ctx.clusters.length;
      const isTip = i === clusterCount - 1; // 顶位（spread=1——枝端位，零 rng）
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone(), isTip, whorled });
      } else {
        ctx.clustersCulled++;
      }
      // 簇平面基（⊥ 簇方向 = 挂点枝切向——轮生叶环列平摊的簇平面，euonymus
      // 对列卡首例口径族默认）
      let u1 = tangent.clone().cross(UP);
      if (u1.lengthSq() < 1e-4) u1 = new THREE.Vector3(1, 0, 0); // 近铅垂切向的确定性回退
      u1.normalize();
      const u2 = tangent.clone().cross(u1).normalize();
      /** 节位共享簇内径向位（轮生域同节 3 叶 / 对生域对内 2 叶——节首位（环列
       *  首位/对首卡）消费 rng 落值、节内后续**无条件消费后丢弃复用节首位值**：
       *  每候选恰 8 次不随域门控变——轮生共享语义不变（osmanthus 冻结接口④
       *  消费-丢弃变体的节位版） */
      let nodeRhat = 1;
      for (let j = 0; j < candidatesPerCluster; j++) {
        // 轮生/对生方位公式（零 rng——身份信号；jitter 每候选恰 1 次，两域同幅）：
        // - 轮生域：φ_j = ⌊j/3⌋×60° + (j mod 3)×120°——每节 3 叶 120° 环列 + 节间
        //   错位角 60°（**族内轮生首例 = 叶序三态集齐**）
        // - 对生域（下段回退）：φ_j = ⌊j/2⌋×90° + (j mod 2)×180°（4 对生对 ±s
        //   镜像）+ j8 顶位单生槽沿枝切向（gardenia K9 律逐字复制——「下枝为
        //   对生」FRPS [1]）；**门控只改公式，不改任何 rng 消费**
        const isTerminal = !whorled && j === candidatesPerCluster - 1;
        const phi = whorled
          ? Math.floor(j / 3) * WHORL_NODE_STAGGER + (j % 3) * WHORL_RING_STEP + jitter(rng, WHORL_JITTER)
          : isTerminal
            ? jitter(rng, WHORL_JITTER) // 顶位单生槽：方位沿切向（phi 语义位——offsetDir 走切向通道）
            : Math.floor(j / 2) * DECUSSATE_PAIR_STEP + (j % 2) * Math.PI + jitter(rng, WHORL_JITTER);
        const wobble = randUnit(rng); // 2 次（轮生自然不齐的弱球面抖动）
        // 外壳偏置（节位共享）：r̂ = mix(1−shellBias, 1, rng^γ)——节首位消费落值、
        // 节内后续无条件消费后丢弃复用 1 次（轮生域 p=0 / 对生域对首卡 j 偶落值）
        const rhatDraw =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        const nodeFirst = whorled ? j % 3 === 0 : j % 2 === 0;
        if (nodeFirst || isTerminal) nodeRhat = rhatDraw; // 顶位单生槽独立节位（非共享）
        const rhat = isTerminal ? rhatDraw : nodeRhat;
        // 节位沿枝切向纵列偏移（轮生节列的空间侧——3 节沿枝展开的节柱读向；
        // 对生域 4 对 + 顶位同柱展开；确定性零 rng）
        const nodeIndex = whorled ? Math.floor(j / 3) : isTerminal ? 3.5 : Math.floor(j / 2);
        const columnOffset = (nodeIndex - (whorled ? 1 : 1.5)) * NODE_COLUMN_STEP * radius;
        const nodeCenter = center.clone().addScaledVector(tangent, columnOffset);
        // 偏移方向：轮生/对生 = 簇平面辐射正对 + 沿枝向前倾（长叶微前伸）+ 弱抖动；
        // 顶位单生槽 = 枝切向前伸（枝顶延伸位——gardenia j8 同位）
        const offsetDir = isTerminal
          ? tangent
              .clone()
              .add(UP.clone().multiplyScalar(0.15))
              .add(wobble.clone().multiplyScalar(FOLIAGE_WOBBLE))
              .normalize()
          : u1
              .clone()
              .multiplyScalar(Math.cos(phi))
              .add(u2.clone().multiplyScalar(Math.sin(phi)))
              .add(tangent.clone().multiplyScalar(WHORL_FORWARD_TILT))
              .add(wobble.clone().multiplyScalar(FOLIAGE_WOBBLE))
              .normalize();
        const cardCenter = nodeCenter.clone().addScaledVector(offsetDir, rhat * radius);
        // 卡尖方向：辐射外向 + 上举基 − r̂ 线性外拱垂（长叶内举外垂的自然拱梯度；
        // 确定性零 rng）
        const cardDir = offsetDir
          .clone()
          .add(UP.clone().multiplyScalar(LEAF_PLANE_LIFT - rhat * LEAF_ARCH_DROOP))
          .normalize();
        // 卡宽轴：簇平面 ⊥ 偏移向 + 滚转收敛带 ±0.6 rad（窄长叶自然扭转的出面
        // 配额——环列 3D 放射已充分出面，收敛带保留环列同面读向）1 次
        let side = cardDir.clone().cross(UP);
        if (side.lengthSq() < 1e-4) side = new THREE.Vector3(1, 0, 0);
        side.normalize();
        const roll = (rng() * 2 - 1) * WHORL_ROLL_BAND;
        side.applyAxisAngle(cardDir, roll).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「叶自节位向外生长」读向（根边 v = 叶域基端
        // = aBend 低端 = 叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关）；**存 u 值不
        // 落域**——两卡源共用同消费流（轮生叶/朵级花尺寸域在烘焙阶段按角色键控映射）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（轮生叶卡 aLeafRand 相位/变奏——花卡锚定换源〔T014.10R〕但消费次数不变保 rng 流稳定）
        if (kept) {
          ctx.candidates.push({
            center: cardCenter,
            cardDir,
            side,
            widthU,
            aspectU,
            rand,
            rhat,
            clusterIndex,
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + **花位末 n 位段路由位 j ≥ K−n**）
          });
        }
      }
    }
  }

  // 子级递归（L4 末级无子）；**过渡计划 = childPlan[level+1]**（「逐过渡级一项」契约
  // 的正确索引——干→L1 用 [0]〔主干段〕、L1→L2 用 [1]、L2→L3 用 [2]、L3→L4 用
  // [3]；枝级展开 [6,12,24,48,96] 与 profile 算术逐位一致的结构性保证）
  if (level < profile.levels.length - 1) {
    const plan = profile.childPlan[level + 1]!;
    for (let i = 0; i < plan.ts.length; i++) {
      const t = Math.min(1, plan.ts[i]! + jitter(rng, 0.05));
      const attach = pointAt(t);
      const attachR = radiusAt(t);
      const isTip = plan.ts[i] === 1.0;
      // 挂点父向（局部切向——侧枝混合用）
      const tTan = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      let childDir: THREE.Vector3;
      let childPhase = phase;
      if (isTip) {
        // 延伸枝：延续父向 + 轻微上扬与游走（延伸链——上段微拱的顶续位）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 侧枝：方位按父相位角 2π/3 轮生三列步进展开（「叶3-4枚轮生」的级内
        // 方位律——**族内轮生首例**：π 对生二列 ↔ 黄金角互生 ↔ 2π/3 轮生三列；
        // 二级枝对一级枝张角 Unknown〔全源零句〕，家族方法常量承载）
        childPhase = phase + i * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(CHILD_H_MIX)
          .add(UP.clone().multiplyScalar(CHILD_UP_MIN + rng() * CHILD_UP_SPAN))
          .add(tTan.clone().multiplyScalar(0.25))
          .normalize();
      }
      const lenRatio = LEVEL_LENGTH_RATIO[level]! + jitter(rng, LEVEL_LENGTH_JITTER);
      growBranch(
        ctx,
        rng,
        profile,
        lod,
        level + 1,
        attach,
        childDir,
        length * lenRatio,
        attachR * LEVEL_RADIUS_RATIO[level]!,
        childPhase,
        totalHeight,
      );
    }
  }
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 + 账目。
 * 拓扑：**常绿直立开展 rounded 密丛多干发射**（6 干自基盘圆域发射 → 直立开展谱
 * 倾角〔stemLean 6–14°〕+ 外拱〔stemCurve 0.33〕→ 首过渡 ts 0.18 近地面分枝位
 * → L1–L4 四级链）→ 末两级（L3/L4）全枝轮生密列中段簇位（432 位）→ K9 轮生
 * 节列卡候选（3 轮生节 × 3 叶环列 + 下段对生域回退）→ 通透过滤（通道 +
 * natural 密度场〔恒 natural——双 preset 卡内容分源不改包络〕）→ 掩码 →
 * **双卡内容路由**（foliage 全轮生叶卡 ∥ default 入门 L4 顶位簇末 n 位候选 →
 * 朵级集生花卡）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（盛花花叶同放满冠身份卡
 * ——**preset 只进消费后映射，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildNeriumGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = NERIUM_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: NeriumCardPresetId = 'default',
): NeriumGeometryResult {
  const lod = lodPlanFor(profile, level);
  const ctx: BuildCtx = {
    bark: { pos: [], nrm: [], uv: [] },
    clusters: [],
    clustersCulled: 0,
    candidates: [],
    channels: [],
    stems: [],
    levelBranches: [0, 0, 0, 0, 0],
    levelRadiusSum: [0, 0, 0, 0, 0],
    l1AttachYs: [],
    maxY: 0,
  };
  const bark = ctx.bark;

  // ── 全株形态参数（shapeProfile 域 + rng 连续抖动——皮结构计数固定）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 2.8 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值；下段对生域门控的判定基准）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——**仅密度场参考系**（物理冠幅涌现 = 干姿 + 枝级外拱 + 中长卡外伸 + 花位外冠共构，profile slot-0 注记档）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（6 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干直
  //    立后外拱〔stemLean 6–14° 直立开展谱 + stemCurve 0.33 外拱——「常绿直立
  //    大灌木」FRPS [1] + NC State rounded [6] 的干姿侧〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（直立-斜出混合——直立开展谱）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——直立开展多干的倾角侧
    const dirH = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    let d = dirH.clone().multiplyScalar(Math.sin(lean)).add(UP.clone().multiplyScalar(Math.cos(lean))).normalize();
    const outDir = dirH.clone(); // 干外拱外向基向（自基盘外指——逐干常量）
    const stemPts: THREE.Vector3[] = [];
    const stemRadii: number[] = [];
    const topR = baseR * STEM_TOP_TAPER;
    let p = origin.clone();
    for (let s = 0; s <= profile.stems.segs; s++) {
      const t = s / profile.stems.segs;
      stemPts.push(p.clone());
      const taper = baseR + (topR - baseR) * t;
      const flare = 1 + STEM_BASE_FLARE * Math.exp(-t * 7); // 根部轻度张拉
      stemRadii.push(Math.max(taper * flare, 0.002));
      if (s < profile.stems.segs) {
        d.add(randUnit(rng).multiplyScalar(profile.stems.wander)).normalize();
        // 干外拱：漂移随 t 增强（先直立后外拱成 rounded 圆冠肩位；确定性零 rng）
        d.addScaledVector(outDir, profile.stemCurve * t * STEM_ARCH_OUT).addScaledVector(UP, -profile.stemCurve * t * STEM_ARCH_DROOP);
        p = p.clone().addScaledVector(d, stemLen / profile.stems.segs);
      }
    }
    emitBarkDomainTube(
      ctx.bark,
      thinStations(stemPts, lod.stationStep[0]!),
      thinStations(stemRadii, lod.stationStep[0]!),
      lod.radial[0]!,
    );
    emitBarkDomainBaseCap(ctx.bark, stemPts[0]!, stemRadii[0]!, lod.radial[0]!);
    ctx.levelBranches[0]!++;
    ctx.levelRadiusSum[0]! += baseR;
    ctx.maxY = Math.max(ctx.maxY, stemPts[stemPts.length - 1]!.y);
    ctx.stems.push({
      originX: origin.x,
      originZ: origin.z,
      leanDeg,
      length: stemLen,
      baseRadius: baseR,
      topY: stemPts[stemPts.length - 1]!.y,
    });

    /** 干半径插值（挂点处子枝起径连续源） */
    const stemRadiusAt = (t: number): number => {
      const idx = t * profile.stems.segs;
      const s = Math.min(profile.stems.segs - 1, Math.floor(idx));
      return THREE.MathUtils.lerp(stemRadii[s]!, stemRadii[s + 1]!, idx - s);
    };
    const stemPointAt = (t: number): THREE.Vector3 => {
      const idx = t * profile.stems.segs;
      const s = Math.min(profile.stems.segs - 1, Math.floor(idx));
      return stemPts[s]!.clone().lerp(stemPts[s + 1]!, idx - s);
    };

    // ── 首过渡干→L1（childPlan[0]：ts 0.18 **近地面分枝位** + 1.0 延伸延续枝
    //    ——M14 多干丛生自低位分枝的灌木身份轴工程位：族谱系〔euonymus 0.18
    //    近地面密丛同档〕；**下枝满叶**〔FRPS「下枝为对生」[1]——下段带叶直句
    //    侧承〕+ branchDensityFloor 0.52 密丛中高位地板共构下段带〕──
    const plan = profile.childPlan[0]!;
    for (let c = 0; c < plan.ts.length; c++) {
      const t = Math.min(1, plan.ts[c]! + jitter(rng, 0.05));
      const attach = stemPointAt(t);
      const attachR = stemRadiusAt(t);
      const isTip = plan.ts[c] === 1.0;
      const tTan = stemPointAt(Math.min(1, t + 0.15)).sub(stemPointAt(Math.max(0, t - 0.15))).normalize();
      let childDir: THREE.Vector3;
      let childPhase = az;
      if (isTip) {
        // 延伸枝：延续干向 + 轻微上扬与游走（多干即骨架无领导位的顶续长）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 上冠侧枝：2π/3 轮生三列步进 + 开散混合（rounded 上段填充）；记账挂点
        // （**近地面分枝断言面**——只记侧枝位〔ts < 1〕，干顶延伸枝挂点在干顶
        // 属延伸语义非分枝位）
        ctx.l1AttachYs.push(attach.y);
        childPhase = az + c * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(CHILD_H_MIX)
          .add(UP.clone().multiplyScalar(CHILD_UP_MIN + rng() * CHILD_UP_SPAN))
          .add(tTan.clone().multiplyScalar(0.25))
          .normalize();
      }
      const lenRatio = LEVEL_LENGTH_RATIO[0]! + jitter(rng, LEVEL_LENGTH_JITTER);
      growBranch(
        ctx,
        rng,
        profile,
        lod,
        0,
        attach,
        childDir,
        stemLen * lenRatio,
        attachR * LEVEL_RADIUS_RATIO[0]!,
        childPhase,
        totalHeight,
      );
    }

    // 枝干通道：基干基段保护带（初方向直线近似——密丛下段通透带的通道侧）：
    // 通道半径 channelRadius × 保护段 channelLengthRatio×干长；多干即通道，无独立
    // 骨架枝通道位。半径沿段收窄（基带全幅 → 段末 0.35×——通透带读向集中在干基，
    // 裙幅段释放）
    const protectDir = d.clone().normalize();
    const protectLen = stemLen * profile.channelLengthRatio;
    const midProtect = origin.clone().addScaledVector(protectDir, protectLen * 0.5);
    const endProtect = origin.clone().addScaledVector(protectDir, protectLen);
    ctx.channels.push(segOf(origin, midProtect, profile.channelRadius));
    ctx.channels.push(segOf(midProtect, endProtect, profile.channelRadius * CHANNEL_TAPER_END));
  }

  // ── 冠参考系（密度场判定基准——骨架涌现，不读 preset）：丛心/半高/包络半径 ──
  const topY = ctx.maxY;
  const crownCenterY = topY * profile.clumpCenterHeight;
  const crownHalfH = topY * 0.5; // 丛发射场参考系：椭球纵域覆盖 [−0.02, 0.98]×topY
  const crownR = crownRadius * 1.06; // 叶位径向外扩余量

  /** 冠内归一化径向深度（与密度场同口径：水平半径 / 该高度冠壳半径，端盖保护 0.3） */
  const qOf = (c: THREE.Vector3): number => {
    const dy = (c.y - crownCenterY) / crownHalfH;
    const shellFactor = Math.sqrt(Math.max(0, 1 - dy * dy));
    const rShell = Math.max(shellFactor, 0.3) * crownR;
    return Math.hypot(c.x, c.z) / rShell;
  };

  // ── 通透过滤（恒 natural 密度场——通道（硬）→ 密度场（roll）；roll 每候选无条件
  //    恰 1 次——消费次数与 preset/档位/数据分支无关，冻结纪律）──
  /** natural 密度场值（壳芯梯度 × 冠顶偏置 × canopyDensity × cardKeepRatio） */
  const densityOf = (c: THREE.Vector3): number => {
    const q = qOf(c);
    let density: number;
    if (q >= profile.envelopeShellStart) density = 1;
    else if (q <= profile.envelopeCoreStart) density = profile.envelopeCoreFloor;
    else {
      density =
        profile.envelopeCoreFloor +
        (1 - profile.envelopeCoreFloor) *
          ((q - profile.envelopeCoreStart) / (profile.envelopeShellStart - profile.envelopeCoreStart));
    }
    const heightBias = 1 + profile.envelopeTopBias * ((c.y / topY) * 2 - 1); // 冠顶偏置
    return profile.canopyDensity * profile.cardKeepRatio * density * heightBias;
  };
  /** 近地面密生地板（branchDensityFloor——灌木身份轴：丛域下段的存活阈值向 1
   *  抬升；0.52 密丛中高位 = 常绿密丛下段带的密度场侧〔**下枝满叶**——FRPS
   *  「下枝为对生」[1] 下段带叶直句侧承〕。消费后映射——不破 rng 恒等） */
  const floorLiftOf = (c: THREE.Vector3): number =>
    profile.branchDensityFloor * Math.max(0, 1 - c.y / topY / DENSITY_FLOOR_BAND);
  const survivors: CardCandidate[] = [];
  let channelRejects = 0;
  let gradientRejects = 0;
  const qCandidates = [0, 0, 0, 0, 0];
  const qSurvived = [0, 0, 0, 0, 0];
  for (const card of ctx.candidates) {
    const c = card.center;
    const qBucket = Math.min(4, Math.floor(qOf(c) / 0.2));
    qCandidates[qBucket]!++;
    const roll = rng(); // 无条件消费（消费次数与数据分支/preset 无关——冻结纪律）
    let keep = true;
    for (const ch of ctx.channels) {
      if (distToSegmentSq(c.x, c.y, c.z, ch.ax, ch.ay, ch.az, ch.bx, ch.by, ch.bz) < ch.r2) {
        keep = false;
        channelRejects++;
        break;
      }
    }
    if (keep) {
      // natural 椭球密度场 + 近地面密生地板（阈值向 1 抬升——数据分支不回卷 rng）
      const threshold = Math.min(1, densityOf(c) + (1 - densityOf(c)) * floorLiftOf(c));
      if (roll >= threshold) {
        keep = false;
        gradientRejects++;
      }
    }
    if (keep) {
      survivors.push(card);
      qSurvived[qBucket]!++;
    }
  }

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——9 选 5；
  //    通透过滤对全候选照常执行 → Mid 存活卡 ⊂ High 逐位同位）；Low 壳卡模式不烘焙
  //    簇内卡（候选生成/通透过滤已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  /** default 花卡路由（消费后映射——双卡 rng 恒等设计③；零 rng 确定性函数）：
   *  **末级顶位簇门 + 候选末 n 位段**：L4 顶位簇〔level === lastLevel && isTip
   *  ——枝顶集生位，「聚伞花序顶生，着花数朵」FRPS [1] ＝ FOC "Inflorescences
   *  corymbose, terminal" [4] 三源的当年生末级枝顶层语义〕且 **冠壳外带〔q ≥
   *  FLOWER_SHELL_Q 0.72——簇心处于密度场外壳带的确定性判据；门语义消费第五例
   *  不重估阈值〕**——双重门全过簇的簇内候选序**末 n 位**（n = 4 + ⌊posHash×5⌋
   *  ∈ {4,…,8}——集生簇人口统计带，零 rng）→ 朵级集生花卡；其余候选全部轮生
   *  叶卡（**花叶同放伴生叶零减载**——花卡 1:1 置换同位点叶候选，gardenia 置换
   *  守恒同法）。foliage 恒全轮生叶（花路由结构性关闭）。每保留 L4 顶位簇
   *  4–8 朵——「着花数朵」的集生离散语义〔vs gardenia 单生 1 朵/簇 / rosa
   *  集生 2–4 朵的配比差分〕。 */
  const lastLevel = profile.levels.length - 1;
  const isDefault = preset === 'default';
  /** 末级顶位 + 冠壳外带门（确定性零 rng；冠内深位簇〔含深位顶位簇〕恒叶） */
  const inFlowerGate = (cluster: { level: number; isTip: boolean; center: THREE.Vector3 }): boolean =>
    cluster.level === lastLevel &&
    cluster.isTip &&
    qOf(cluster.center) >= FLOWER_SHELL_Q;
  /** 逐保留顶位簇的集生簇派生缓存（posHash 零 rng——烘焙与 Low 壳卡同派生源） */
  const fascicleCache = new Map<number, { count: number; placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; nodDeg: number }[] }>();
  const fascicleOf = (clusterIndex: number): { count: number; placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; nodDeg: number }[] } => {
    let f = fascicleCache.get(clusterIndex);
    if (!f) {
      const c = ctx.clusters[clusterIndex]!;
      f = flowerFascicleOf(
        { cx: c.center.x, cy: c.center.y, cz: c.center.z, radius: c.radius, dirX: c.dir.x, dirY: c.dir.y, dirZ: c.dir.z },
        0,
      );
      fascicleCache.set(clusterIndex, f);
    }
    return f;
  };
  /** 花卡路由判定（固定派生零 rng：末级 + 顶位 + 冠壳层门三重门 + 候选末 n 位段） */
  const asFlowerCard = (card: CardCandidate, cluster: { level: number; isTip: boolean; center: THREE.Vector3 }): number | null => {
    if (!isDefault) return null;
    if (!inFlowerGate(cluster)) return null;
    const n = fascicleOf(card.clusterIndex).count;
    if (card.emitOrdinal >= profile.clusterLeavesL4 - n) {
      return card.emitOrdinal - (profile.clusterLeavesL4 - n); // 朵序 k = 0…n−1
    }
    return null;
  };

  // ── 卡烘焙（两段式：Y 域 → 冠内高度权重 aBend；Mid 的 Y 域取全存活集——与 High
  //    逐位同源，两档公共卡 aBend 恒等；Low 的 Y 域取簇心域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  if (lod.shellCards) {
    for (const cluster of ctx.clusters) {
      crownMinY = Math.min(crownMinY, cluster.center.y);
      crownMaxY = Math.max(crownMaxY, cluster.center.y);
    }
  } else {
    for (const card of survivors) {
      crownMinY = Math.min(crownMinY, card.center.y);
      crownMaxY = Math.max(crownMaxY, card.center.y);
    }
  }
  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  const clusterLeaves: number[] = new Array(ctx.clusters.length).fill(0);
  const cardRhat: number[] = [];
  let leafCards = 0;
  let flowerCards = 0;
  const flowerCardClusters: number[] = [];
  const flowerNodDeg: number[] = [];
  /** 入门簇索引账（门基——isTip + q 门全过集；末 n 位存活的 High 花卡 ⊂ 本集、
   *  Low 花面壳卡 = 本集隔簇访问子集） */
  const flowerGateClusters: number[] = [];
  for (let ci = 0; ci < ctx.clusters.length; ci++) {
    if (inFlowerGate(ctx.clusters[ci]!)) flowerGateClusters.push(ci);
  }
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride（=2）簇交叉双**横展**壳卡（长轴 = 簇切向水平
    //    投影 / 其水平垂直——任意水平方位至少一卡正面可读；**横展近水平壳**：
    //    径向长半幅 = 簇半径 + LOW_SHELL_REACH 0.22 吞并长卡放射外伸代表域 ×
    //    竖向短半幅 = 长半幅 / aspect 域中值 5.4 同源派生〔窄长放射叶幕的 Low
    //    剪影——vs 族先例竖壳对纵长卡丛水平覆盖不足的档间 XZ 轮廓保护〕，
    //    竖向居中锚定〔根边下移 half/2 不涨出 High bbox〕；v 域 = 叶域
    //    [0.0, 2.97]（簇心代表轮生叶卡——档间 SDF 同消费）+ **default 朵级花面
    //    壳卡**（每个入选 L4 顶位簇 1 朵——花身份 Low 保留判例第六例：红粉花
    //    冠混相的远读承载位；花域 v∈[3.0,5.95] + 花面位姿 = High 花卡同派生源
    //    〔枝顶集生位 + 外向微俯，零 rng〕，宽 = 花卡宽域中值同源）──
    for (let ci = 0; ci < ctx.clusters.length; ci += lod.shellStride) {
      const cluster = ctx.clusters[ci]!;
      shellClustersEmitted++;
      let h = cluster.dir.clone();
      h.y = 0; // 簇切向（挂点枝切向）水平投影
      if (h.lengthSq() < 1e-6) h.set(1, 0, 0); // 近铅垂切向的确定性回退
      h.normalize();
      const perp = new THREE.Vector3(-h.z, 0, h.x); // h × UP（水平垂直）
      const hw = THREE.MathUtils.clamp(
        (cluster.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY),
        0,
        1,
      );
      // 横展壳：径向长半幅 = 簇半径 + LOW_SHELL_REACH（emitShellCardCentered
      // 的 half×ratio 沿 w 轴）× 竖向短半幅 = 簇半径 + LOW_SHELL_V_MARGIN
      // （ratio = 径向/竖向逐簇派生——两余量各吞并 High bbox 两侧代表域）
      const halfW = cluster.radius + LOW_SHELL_REACH;
      const half = cluster.radius + LOW_SHELL_V_MARGIN;
      const shellRatio = halfW / half;
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend, cluster.center, h, half, shellRatio,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend, cluster.center, perp, half, shellRatio,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 1), LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw,
      );
      clusterLeaves[ci] = LOW_SHELL_CARDS_PER_CLUSTER;
      cardRhat.push(1, 1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
      // default 花面壳卡（花身份 Low 保留——每个入选 L4 顶位簇 1 朵：集生簇首朵
      // 位姿 = High 花卡同派生源，远读红粉花冠混相的承载位）
      if (isDefault && inFlowerGate(cluster)) {
        const placement = fascicleOf(ci).placements[0]!;
        const width = NERIUM_FLOWER_CARD_W_MID; // 花卡宽域中值同源（Low 壳档）
        const len = width; // 近圆比中值 1.0
        const halfW2 = width / 2;
        const r0 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, -halfW2);
        const r1 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, halfW2);
        const t0 = r0.clone().addScaledVector(placement.l, len);
        const t1 = r1.clone().addScaledVector(placement.l, len);
        // 卡心横向锚 s_c 同式换源（Low 花面壳卡——High 花卡同派生源同锚定；原
        // shellCardRandOf 随机相位废止，T014.10R 单朵卡心锚定；placement.w 水平
        // ⇒ minY 贴地平移〔纯 y 向〕不改 dot 值）
        const anchorS = placement.pos.dot(placement.w) / NERIUM_FLOWER_CARD_W_MID;
        emitCardSpatial(
          cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, placement.axis,
          anchorS, true,
          FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw,
        );
        flowerCards++;
        clusterLeaves[ci]!++;
        cardRhat.push(1);
        flowerCardClusters.push(ci);
        flowerNodDeg.push(placement.nodDeg);
      }
    }
    leafCards = shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER;
  } else {
    // ── 簇内卡烘焙（双卡内容路由——preset 只进消费后映射，零新增 rng）：
    //    foliage = 全轮生叶卡 ∥ default = 入门 L4 顶位簇候选末 n 位 → 朵级集生
    //    花卡 + 其余全轮生叶卡。尺寸域键控映射：轮生叶卡 = profile
    //    leafWidth/leafAspect 域（0.05–0.07 × 4.4–6.4 窄披针中卡——**族内最窄
    //    单叶卡**）/ 花卡 = 花卡宽 0.032–0.038 × 近圆比 0.9–1.1（同一
    //    widthU/aspectU 抽样值的两域改写——消费数不变）──
    for (const card of bakedCards) {
      const cluster = ctx.clusters[card.clusterIndex]!;
      // 双卡内容路由（固定派生零 rng：末级 + 顶位 + 冠壳层门三重门 + 候选末 n
      // 位段 → 朵序 k）
      const flowerK = asFlowerCard(card, cluster);
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      if (flowerK !== null) {
        // ── 朵级集生花卡（v∈[3.0,5.95] 花域——**外向微俯卡**）：位置 = 枝顶
        //    集生簇派生（总梗外移 + 上提 + 朵位环散布 + 花梗下俯——「聚伞花序
        //    顶生，着花数朵」FRPS [1] + 总梗 ~3cm + 花梗 7–10mm 的零 rng 派生）；
        //    花面法线 = 朵位环方位 × 俯角 5°–25°（posHash 散列——外向微俯谱）；
        //    宽轴 = 环方位水平垂直、长轴 = 面内上向（v 根→尖沿之）、法线 = 宽×长
        //    合成（= 花面外向俯法线——方案 A 位置投影重建前提，3b import
        //    NERIUM_FLOWER_CARD_W_MID 归一）；u = 卡心横向锚 s_c（T014.10R
        //    单朵卡心锚定——五资产链第六资产）──
        const placement = fascicleOf(card.clusterIndex).placements[flowerK]!;
        const width = FLOWER_CARD_W_MIN + card.widthU * FLOWER_CARD_W_SPAN;
        const ratio = FLOWER_RATIO_MIN + card.aspectU * FLOWER_RATIO_SPAN;
        const len = width * ratio; // 近圆冠面（漏斗长筒 + 5 裂倒卵圆瓣 + corona 喉部弱表达归 3b SDF）
        const halfW = width / 2;
        const r0 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, -halfW);
        const r1 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, halfW);
        const t0 = r0.clone().addScaledVector(placement.l, len);
        const t1 = r1.clone().addScaledVector(placement.l, len);
        // 卡心横向锚 s_c（T014.10R 单朵卡心锚定：花卡 u = dot(卡心, 宽轴)/
        // NERIUM_FLOWER_CARD_W_MID——placement.w = 右手基水平宽轴 = normalize
        // (cross(UP, 花面法线)) 逐位同向〔014.10 修复轮右手基——rosa 同式〕⇒
        // 材质横向重建的 s 在卡心处 = s_c 精确，SDF 朵位锚定卡 uv 中心；w 水平
        // ⇒ minY 贴地平移（纯 y 向）不改 dot 值。aLeafRand 与 uv.u 同源双消费
        // （变奏 hash 源 + 风颤相位宿主——signed 实数，消费面均 hash 式安全）。
        const anchorS = placement.pos.dot(placement.w) / NERIUM_FLOWER_CARD_W_MID;
        emitCardSpatial(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, placement.axis, anchorS, true, FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw);
        flowerCards++;
        clusterLeaves[card.clusterIndex]!++;
        cardRhat.push(card.rhat);
        flowerCardClusters.push(card.clusterIndex);
        flowerNodDeg.push(placement.nodDeg);
      } else {
        // ── 轮生叶卡（v∈[0.0,2.97] 叶域——簇平面辐射正对 + 前倾 + 上举 − r̂
        //    外拱垂：卡根坐 r̂×簇半径 + 节位纵列偏移位、卡尖沿 cardDir 放射外
        //    倾；滚转收敛带已入 side）；卡宽 0.05–0.07 × 长宽比 4.4–6.4 =
        //    profile 契约域消费后映射（**族内最窄单叶卡——窄披针**；default
        //    伴生叶与 foliage 轮生叶同域零键控——两卡源叶冠同绿）；u = 卡内
        //    横向 0–1 空间坐标 ──
        const width = profile.leafWidthMin + card.widthU * profile.leafWidthSpan;
        const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
        const half = width / 2;
        const r0 = card.center.clone().addScaledVector(card.side, -half);
        const r1 = card.center.clone().addScaledVector(card.side, half);
        const t0 = r0.clone().addScaledVector(card.cardDir, height);
        const t1 = r1.clone().addScaledVector(card.cardDir, height);
        const n = card.side.clone().cross(card.cardDir).normalize();
        emitCardSpatial(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, false, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
        leafCards++;
        clusterLeaves[card.clusterIndex]!++;
        cardRhat.push(card.rhat);
      }
    }
  }

  // ── minY 精确贴地：全株（皮+卡）最低点上移至 0 ──
  let minY = Infinity;
  for (let i = 1; i < bark.pos.length; i += 3) minY = Math.min(minY, bark.pos[i]!);
  for (let i = 1; i < cardPos.length; i += 3) minY = Math.min(minY, cardPos[i]!);
  if (minY !== 0 && Number.isFinite(minY)) {
    for (let i = 1; i < bark.pos.length; i += 3) bark.pos[i]! -= minY;
    for (let i = 1; i < cardPos.length; i += 3) cardPos[i]! -= minY;
  }

  // ── 层几何组装：树皮（aLeafRand/aBend 恒 0——mergeGeometries 属性集一致；无新
  //    顶点属性——vTreePos = 3b varying 对 position 的同名同值接线，几何侧零额外
  //    属性；aSeed 实例相位归 Runtime/D20.4 几何零提供）──
  const mkAttr = (arr: number[]): THREE.BufferAttribute => new THREE.BufferAttribute(new Float32Array(arr), 1);
  const barkGeo = new THREE.BufferGeometry();
  barkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(bark.pos), 3));
  barkGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(bark.nrm), 3));
  barkGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(bark.uv), 2));
  barkGeo.setAttribute('aLeafRand', mkAttr(new Array(bark.pos.length / 3).fill(0)));
  barkGeo.setAttribute('aBend', mkAttr(new Array(bark.pos.length / 3).fill(0)));

  const cardGeo = new THREE.BufferGeometry();
  cardGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cardPos), 3));
  cardGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(cardNrm), 3));
  cardGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cardUv), 2));
  cardGeo.setAttribute('aLeafRand', mkAttr(cardRand));
  cardGeo.setAttribute('aBend', mkAttr(cardBend));

  const geometry = mergeGeometries([barkGeo, cardGeo], true); // 层间成组 → 恰 2 组（皮 0 / 卡 1）
  barkGeo.dispose(); // 合并拷贝数据，层中间体即弃
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_shrub_nerium 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  return {
    geometry,
    stats: {
      barkTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      leafCards,
      leafTriangles: leafCards * 2,
      flowerCards,
      flowerTriangles: flowerCards * 2,
      preset,
      cardCandidates: ctx.candidates.length,
      channelRejects,
      gradientRejects,
      stems: ctx.stems,
      levelBranches: ctx.levelBranches,
      levelMeanStartRadius: ctx.levelBranches.map((n, i) => (n > 0 ? ctx.levelRadiusSum[i]! / n : 0)),
      l1AttachYs: ctx.l1AttachYs,
      crownCenterY,
      crownRadius: crownR,
      crownHalfHeight: crownHalfH,
      qCandidates,
      qSurvived,
      channels: ctx.channels.map((ch) => ({
        ax: ch.ax,
        ay: ch.ay,
        az: ch.az,
        bx: ch.bx,
        by: ch.by,
        bz: ch.bz,
        r: Math.sqrt(ch.r2),
      })),
      clusters: ctx.clusters.map((c) => ({
        level: c.level,
        attachX: c.attach.x,
        attachY: c.attach.y,
        attachZ: c.attach.z,
        cx: c.center.x,
        cy: c.center.y,
        cz: c.center.z,
        radius: c.radius,
        dirX: c.dir.x,
        dirY: c.dir.y,
        dirZ: c.dir.z,
        tip: c.isTip,
        whorled: c.whorled,
      })),
      clustersCulled: ctx.clustersCulled,
      clusterLeaves,
      clusterLeafMin: clusterLeaves.length > 0 ? Math.min(...clusterLeaves) : 0,
      clusterLeafMean:
        clusterLeaves.length > 0 ? clusterLeaves.reduce((s, n) => s + n, 0) / clusterLeaves.length : 0,
      clusterLeafMax: clusterLeaves.length > 0 ? Math.max(...clusterLeaves) : 0,
      cardRhat,
      flowerCardClusters,
      flowerNodDeg,
      flowerGateClusters,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（3252 恒等）、组 1 = 卡组（三角 = (轮生叶 + 花)
  // 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}
