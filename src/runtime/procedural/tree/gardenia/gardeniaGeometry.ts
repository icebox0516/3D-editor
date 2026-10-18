/**
 * runtime/procedural/tree/gardenia/gardeniaGeometry —— 栀子
 * （*Gardenia jasminoides* Ellis，茜草科 Rubiaceae 栀子属常绿灌木
 * ——FOC 19: 栀子种页/属页；Spec @1.0 2026-10-15 落盘、开工校验一致）CPU 几何
 * 生成器（T014.10 Step 3a，**灌木族第十成员 + 族内观花子域第六例 + 茜草科
 * 灌木首例〔第十科〕+ 观花子域白花首例 + 初夏花轴首例〔花期 5–7 月主窗〕+
 * 观花侧白→乳黄转色首例〔转色 age 场人口层归 3b 键控——几何只给卡位〕+
 * 定稿后第八纯消费成员 + 卡序 default 盛花 ∥ foliage 惯例第六例**）。方法
 * 承接三先例（profile 模块头先例记档的几何实现位）：
 * - **rhododendronGeometry〔同构型主参照——M8 多干密丛 + 朵级花卡〕**：多干
 *   基盘丛发射 4 级链骨架逐位同构（6 干 / 簇位 L3 48×3 + L4 96×3 = 432 /
 *   K9 / 皮面 3180——本资产 profile 与其逐位同拓扑）+ **外冠壳路由门
 *   FLOWER_SHELL_Q（q ≥ 0.72）消费沿承**（杜鹃首例 + 山茶第二例后第三例
 *   ——门语义消费、不新建门、不重估阈值）+ **实际叶幕包络投影花位**（高度 ×
 *   方位双维扇区包络——杜鹃四轮校准终态机制整体复制：M8 浅降视线在抵达花位
 *   高度前横穿邻方位冠面，花位须清空自身扇区叶幕极值）+ 三档 LOD 发射计划 +
 *   Low 花面壳卡保留（观花资产花色冠混相无叶色承载位 ⇒ 壳卡唯一远读承载
 *   ——hibiscus/rosa/杜鹃后第四例，**Low 双卡几何互异**）+ 三域卡组 v 域规范
 *   （对列叶卡 [0,2.97] ∥ 花卡 [3.0,5.95] ∥ 皮 [6.0,6.97]，阈值 3.0/6.0）
 *   ；**本例改写①：顶生簇 2–6 朵 → 枝顶单生朵人恒 1**（「通常单朵生于枝顶，
 *   花梗长3-5毫米」FRPS ＝ "Flower solitary, terminal; peduncle 1-10 mm" FOC
 *   双志书——挂点第六式「枝顶×单朵×短梗」：入门 L4 顶位簇候选**末 1 位**
 *   〔j = K−1 = 8〕路由，山茶 {1,2} 二值分布的恒 1 端；株级疏布 = hab1
 *   「同开 2 + 数蕾」单生逐朵开放的株级统计态——花人口 = 顶位簇 × q 门 ×
 *   存活的乘积，非簇内多朵）；**本例改写②：互生黄金角单叶列 → 对列卡**
 *   （见 euonymus 先例行）。
 * - **euonymusGeometry〔对列卡首例——decussate 对生对组织〕**：簇平面基
 *   ⊥ 挂点枝切向（u1 = tangent×UP）+ φ_j = ⌊j/2⌋×90° + (j mod 2)×180° +
 *   微抖动（对内两卡正对 180° = 对生成对、相邻对交互 90° 十字交互——「叶
 *   对生」FRPS ＝ "opposite or rarely ternate" FOC ＝ NC State Opposite/
 *   Whorled 三源；**族内对生第三成员**：euonymus 首例 → viburnum 第二例 →
 *   本例）+ 对内共享节位 r̂（对首消费落值、对次无条件消费后丢弃复用——
 *   osmanthus 冻结接口④消费-丢弃变体）+ 革质对生平展层叠取向（PLANE_LIFT
 *   0.11 平展 + 前倾 0.24 + 全幅滚转 [0,π)）+ π 对生二列步进侧枝（childPlan
 *   phaseStep = π〔profile〕）；**本例改写③：K12 六对生对 → K9 = 4 对生对
 *   （j0–7）+ 顶位 1（j8）**——对生叶序 + 枝顶单生的结构读向：j8 = 顶位单叶
 *   偏移沿挂点枝切向（枝顶延伸位——「少为3枚轮生」端不采，顶位单叶语言）
 *   ，在 default 卡 = **枝顶花位**（朵级花卡路由位）、foliage 卡 = 顶位单叶
 *   ；**K = 9 奇数**：Mid 掩码 j%2<1 下 j = K−1 = 8 恒入选 = 花身份 Mid
 *   延续的结构位（nandina K3 / hibiscus K9 / rosa K7 / 杜鹃 K9 同判例第六例
 *   ——camellia K16 三分掩码 j%3<1 下 j = K−1 = 15 同判）。
 * - **骨架基（euonymus M8 同档——经杜鹃/rosa 消费路径直承）**：基盘丛发射场
 *   + 近地面密生地板 + 通道通透；本例密圆冠谱（stemLean 8–15° + stemCurve
 *   0.32——「数干自基部直立微拱、圆冠-丘状」hab1/hab2 双问 + Dense,
 *   Mounding, Rounded NC State；rosa 5–13° 直立圆整 ↔ 杜鹃 7–14° 开张 ↔
 *   山茶 9–16° 密圆冠 M14 之间的 M8 档）。
 *
 * ── 骨架语言（常绿密圆冠多干丛——4 级链族默认）──
 *   多干基盘丛发射骨架（euonymus 方法整体复制）：6 干 basalOriginRadius 基盘
 *   圆域 → 方位均分 + clumpAsymmetry 抖动 + stemRank 势差 → stemLean 8–15°
 *   密圆冠谱 + stemCurve 0.32 外拱（直立后段微外拱成丘状丛肩位）→ **首过渡
 *   ts 0.18 近地面密丛段**（euonymus 同值直接承接——常绿密圆冠自地面起密生
 *   的下段实现位；密生地板 0.50 共构下段带；M8 档无山茶式冠中加密位需求
 *   〔锚 1.3m 干段短——euonymus M8 同构双挂点落带先例〕）→ L1–L4 **4 级链**
 *   （childPlan 2/2/2/2 均匀叉〔各含末位 1.0 延伸延续枝〕；**childPlan 过渡
 *   索引 = level+1** 沿 nandina/hibiscus/rosa/杜鹃修正位）→ 末两级（L3/L4）
 *   **中段簇位**（clusterInnerStartL3/L4 = 0.34/0.40——全枝散生中段偏内
 *   〔euonymus 密生内布 0.28/0.24 ↔ camellia 互生全枝散生 0.36/0.42 之间
 *   ；「叶对生全枝」FRPS——vs 杜鹃枝端簇生 0.50/0.56 的差分〕；末位簇 =
 *   枝端顶位〔**枝顶单生花位路由承接位**——L4 末位顶位簇 isTip + q≥0.72 门
 *   ，profile 模块头设计②〕）× K9 对列卡候选。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺
 *    ——族内同法第十例）──
 *   ① 骨架/干/枝/簇位/叶位/花位候选生成**全程不读 preset**——default（盛花
 *      满冠相）与 foliage（纯叶无花）两卡源逐位同流（同 seed 同骨架：皮组
 *      X/Z 逐位相等——测试锁；**皮面跨卡恒等 3180**——bark 不读 preset 的
 *      结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 9（结构计数类：槽间恒等**且卡源
 *      间恒等**——K 不进卡分源表 GARDENIA_CARD_PRESETS = 恒等的结构性保证，
 *      schema 封闭无结构计数字段），每候选固定消费 **8 次**（对生方位抖动
 *      φ 1 + 球面抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 +
 *      卡随机 1）+ 通透 roll 每候选无条件 1 次（存活过滤在消费后——存活率
 *      变化不改消费计数）；**对生方位公式零 rng**（φ_j = ⌊j/2⌋×90° +
 *      (j mod 2)×180° + 抖动——对生结构是身份信号；顶位 j8 偏移沿枝切向
 *      = 确定性方向）；**枝顶花位派生零 rng**（朵人恒 1——山茶 {1,2} 二值
 *      分布的恒 1 端：花位 = L4 顶位簇〔isTip〕入门〔q ≥ 0.72 外冠壳路由门
 *      ，门语义消费〕候选**末 1 位**〔j = K−1 = 8——posHash 零 rng〕；花位
 *      外向基向/仰角谱/短梗下移/散布全为 posHash 确定性散列——杜鹃顶生簇
 *      纪律的单生版）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - foliage = 全存活卡 → **对列革质叶卡**（v∈[0.0,2.97] 叶域；顶位 j8
 *        = 顶位单叶——对生对组织 3a 零 rng 确定性实现；foliage 恒零花卡
 *        ——结构性保证）；
 *      - default = **入门 L4 顶位簇候选末 1 位路由**（「通常单朵生于枝顶」
 *        FRPS ＝ "Flower solitary, terminal" FOC 双志书——顶生位 isTip +
 *        q≥0.72 壳外带门：每保留 L4 顶位簇**恰 1 朵**〔朵人恒 1——株级疏布
 *        ：L4 96 枝 × 顶位 1 簇 × q 门 × 存活 → 数十朵档，hab1 同开 2 + 数蕾
 *        的株级统计态〕；簇内候选序末 1 位〔j = K−1 = 8——顶位候选的固定
 *        派生位，零 rng〕→ **枝顶单生朵级花卡** v∈[3.0,5.95] 花域；其余候
 *        选全部对列革质叶卡〔**盛花叶共存可辨**——hab1/hab2 深绿叶幕 + 花
 *        位枝端外层，伴生叶零减载〕；
 *      ⇒ 同槽 default/foliage 两卡源 rng 消费次数逐位恒等（测试锁——六组合
 *      真流包裹闭包实测）；对账不变量：foliage.leafCards = default.leafCards
 *      + default.flowerCards（同存活集 + 路由零 rng 的守恒；**1:1 置换守恒**
 *      ——花卡/叶卡同位点置换，High/Mid 总面与卡无关〔rosa/杜鹃/山茶同判〕
 *      ；Low 档花面壳卡保留 ⇒ 双卡几何互异〔观花资产花色无叶色承载位
 *      ——hibiscus/rosa/杜鹃先例后第四例〕）。**包络恒 natural**（两卡均
 *      envelopeType='natural'——花相类 preset 经卡内容分源不改包络，消费
 *      实证第九例；无 clipped 卡〔消费形制 = 江南庭园/野生自然密圆冠〕）。
 *
 * ── 卡语言（1 卡 = 1 对生叶列节位质量单元 + 1 卡 = 1 朵高脚碟白花冠面）──
 *   对列革质叶卡（1 卡 = 叶量质量单元〔对生叶列节位合并抽象——真叶幅宽
 *   2–5cm × ≈2 家族单叶映射，euonymus 对列卡首例口径〕）：卡宽 = leafWidth
 *   域 **0.04–0.08m**（中大卡档）× 长宽比 **1.9–2.6**（真叶 5–12 ÷ 2–5cm
 *   独立域的配对推断带中段——长圆状披针/倒卵状长圆/椭圆纵长主形）；卡朝向
 *   = 簇平面辐射正对 + 沿枝向前倾 0.24 + 平展上举 0.11（革质对生叶平展层叠
 *   ——euonymus 同值直承）+ 全幅滚转 [0,π)（自由扭转——出面防 z-fighting）
 *   + 球面抖动 0.15；卡根朝簇心（根边 v=0 = 叶基）；**顶位 j8 单叶沿枝切向
 *   延伸**（枝顶延伸位）。卡内椭圆-长圆形全缘轮廓（全缘零齿载波——NC State
 *   Entire + 照片 Q2 两帧，志书种句无明写记档）+ 渐尖/骤尖先端 + 上面亮绿
 *   光泽/下面较暗二面性 + 革质高光归 3b SDF。
 *   枝顶单生朵级花卡（1 卡 = 1 朵高脚碟 6 裂白花冠面——裁定 1 观花子域第六
 *   例）：**外向仰面卡**（仰角 +30°–+55°——外向仰面姿态自 hibiscus 30–55°
 *   〔裁定 3〕；posHash 确定性散列逐卡派生，零 rng，测试锁带）：位置 = **
 *   枝顶单生派生**（簇心〔= 顶位挂点〕沿外向基向外移 0.9×簇半径 ∨ **实际
 *   叶幕包络投影**推出〔envelopePush cap 15cm——杜鹃四轮校准终态机制整体
 *   复制：花骑实际叶幕表面/微凸出，hab1「花位枝端外层」读向的工程面〕+ 下移
 *   2–6mm〔花梗 3–5(–10) mm FRPS/FOC 短梗微垂读向〕+ 单朵散布 ≤8mm〔枝顶
 *   近轴位微错位——朵位环散布的单生版〕）；花面法线 = 外向基向 × 仰角
 *   +30°–+55°（外向仰面谱）；卡宽 = 花卡宽域 **0.05–0.08m**（真花径 5–8cm
 *   近 1:1——朵级已是质量单元；NC State 2–3 in 直句 5–7.6 + 构件展开推导
 *   4–8 叠合上带〔疑点 1 定档〕）× 近圆比 0.9–1.1（高脚碟 6 裂平展冠面辐射
 *   对称）；高脚碟细节（狭圆筒冠管 3–5cm + 6 裂旋转平展 convolute + 白→乳
 *   黄转色人口层时序场 + 长绿萼 + 黄柱头微露归 3b SDF）；**u = 卡心横向锚 s_c
 *   （T014.10R Step 2 语义升级——花木族花卡 u 的 gardenia 首例演化：逐卡随机
 *   相位 → 卡心横向锚 s_c = dot(placement.pos, placement.w) /
 *   GARDENIA_FLOWER_CARD_W_MID〔placement.w = 右手基水平宽轴 = shader 重建轴
 *   同向，Step 1 仲裁 dot=+1 ×14/14〕——3b SDF 朵位锚定卡 uv 中心〔1 卡 = 1 朵
 *   位心锚定〕；观花族横向铺开归 T014.10R Step 3）。
 *
 * ── uv 契约（冻结接口 2——族内三域卡组规范第九→第十数据点：域阈值 3.0 /
 *    6.0 承 pittosporum/viburnum/nandina/hibiscus/rosa/杜鹃/山茶/紫荆终态；
 *    两卡种 u 语义分域承载）──
 *   - **叶域 v ∈ [0.0, 2.97]**（卡根〔叶基〕0.0 → 卡尖 2.97，<3.0 守卫）：
 *     u = **卡内横向 0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1——014.1 修复
 *     轮终态族契约，材质叶 SDF 卡心居中消费；**u 不当逐卡相位用**）；逐卡
 *     相位/变奏宿主 = aLeafRand；
 *   - **花域 v ∈ [3.0, 5.95]**（卡根〔冠面下缘〕3.0 → 卡尖〔冠面上缘〕5.95
 *     ，<6.0 守卫）：u = **卡心横向锚 s_c**（候选 6 顶点同值——**T014.10R
 *     Step 2 语义升级**：原「逐卡相位」〔花木族花/果卡契约〕换为卡心横向锚
 *     s_c = dot(卡心, 右手基宽轴)/GARDENIA_FLOWER_CARD_W_MID〔gardenia 首例
 *     演化，观花族横向铺开归 Step 3〕——3b SDF 朵位锚定卡 uv 中心〔单朵卡心
 *     锚定，平移不变位点阵折叠废止〕；宽轴 = normalize(cross(UP, 花面法线))
 *     逐位同向〔Step 1 仲裁 dot=+1 ×14/14〕⇒ 方案 A 横向重建〔s = dot
 *     (position, 同轴)/GARDENIA_FLOWER_CARD_W_MID〕在卡心处 = u 精确）；
 *     **u 为 signed 实数**（|值| ~ 冠幅投影/W_MID——消费面 hash 式安全）；
 *     两卡种 u 语义分域双契约，材质按 v 域路由；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——族先例同法）：
 *     全网格 v 域身份标记单调可分（v<3 ⇔ 对列叶卡 / 3≤v<6 ⇔ 花卡 / v≥6 ⇔ 皮）
 *     ，深度材质可纯 v 域路由，皮材质按归一弧长做**枝龄 v 域门控 v =
 *     6.0 + ageNorm·0.97 单调**（**两段谱第十式**：嫩端绿 twigColor〔当年生
 *     绿端 + 芽树脂质 FOC〕↔ 老端灰-灰白 oldStemColor〔「枝圆柱形，灰色」
 *     FRPS ＝ "becoming gray to grayish white" FOC〕——**两段谱无中段**〔
 *     vs rosa 三段——本例两色字段即谱系两端〕；**段点阈值归 3b 定**，几何只
 *     保证 v 域单调可分；色值 import GARDENIA_PRESET_COLOR_ANCHORS.twig/
 *     oldStem 单源禁手写〔冻结接口 6——色锚在 profile，几何侧零色值〕）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：同卡 6 顶点同值（组 1
 *     全卡真实值；皮组恒 0）——**对列叶卡/壳卡 ∈ [0,1)；花卡 = 卡心横向锚
 *     s_c（T014.10R Step 2——signed 实数，与 uv.u 同值双消费〔锚定 + 变奏
 *     一源〕；深度材质花卡域守卫取 abs 判零**〔皮组 ≡ 0 双守卫语义保持——
 *     见 3b GARD_DEPTH_ALPHA〕）；**白主谱 + 乳黄转色端人口层时序场**〔白主谱
 *     限幅 + 乳黄端少数——pittosporum 转色 age 场机制移植，载体从统计团簇卡
 *     改为花卡人口层〕同宿主——3b 消费；aBend 卡内根→尖非降（根 0.12·hw /
 *     尖 0.52+0.44·hw——两卡种同公式同常数；**花卡面卡的顶点契约实值**〔
 *     分档在 3b 材质侧消费〕）；aSeed = 实例级个体相位（Runtime/D20.4 注入，
 *     几何零提供）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——gardeniaShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 6 干 → 枝级展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 均匀叉〔含
 *   末位 1.0 延伸延续枝〕——4 级链族默认）；
 *   簇位 = L3 48×3 + L4 96×3 = **432**（末两级挂簇——全枝散生中段位）；
 *   卡候选 = 432 × K(=9) = **3888**（双卡分源共用；K = 9 对列革质叶卡 =
 *   4 对生对〔j0–7〕+ 顶位 1〔j8 花位/顶位单叶〕——奇数保花位 Mid 掩码延续
 *   的结构位）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×5×2 + L1 12×5×4×2 + L2 24×4×3×2 +
 *   L3 48×3×2×2 + L4 96×3×2×2 = **3180**（槽间/卡源间恒等——拓扑结构性
 *   保证）；
 *   High 总面结构性上限 = 皮 3180 + 卡候选 3888×2 = **10956 ≤ 灌木带
 *   20000**（100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *   **实测快照（Step 3a 探针，规范种子 morphSeedOf——48 组合全表见
 *   gardeniaLod 分件与基线 JSON 成员行〔本 Step 探针实测回填〕）**。
 *
 * ── LOD 三档（档位只改「发射」，不改骨架决策/rng 消费序——family 方法复制）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径（level 为
 *   Runtime 可选参数——不参与 shapeSlot/morphSeed/sourceKey 形态身份计算；
 *   档位缓存维度归 ProceduralSourceCache；Mid/Low 只在「发射」阶段降密度/降
 *   段数——被省略发射的站点/卡候选照常决策）：
 *   - High：全发射（缺省档；皮 3180）；卡组全量烘焙（foliage 全对列叶卡 ∥
 *     default 入门 L4 顶位簇候选末 1 位 → 枝顶单生花卡）；
 *   - Mid：径向 6/5/4 原段 + 轴向站点隔 1 抽 1（弦近似）+ L3/L4 末梢管不发射
 *     （末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据；簇位/卡决策照常派生）+ **卡
 *     掩码 j % 2 < 1（9 选 5 = 56%——族标准 Mid 子集语义对 K9 奇数的取整档：
 *     j=0/2/4/6/8 入选〔**花位末 1 位 j = K−1 = 8 恒入选 = 花身份 Mid 延续**
 *     ——每入门顶位簇的 1 朵 Mid 存活；hibiscus/杜鹃 K9 同判例同构〕）** +
 *     皮 876（基盖 36 + 基干 216 + L1 240 + L2 384〔站点隔 1 抽 1〕）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1——皮 492）+ 冠 = High 簇位表
 *     驱动的**簇心代表壳卡**（**隔簇保留**〔stride 2〕× 交叉双竖卡——竖向
 *     居中锚定〔根边下移 half/2 不涨出 High bbox〕；半幅 = 簇半径 + 0.08m
 *     余量〔euonymus 中大卡同带直承〕+ 宽轴比 = 1/aspect 域中值 1/2.25 同源
 *     派生）+ **花身份 Low 保留（观花资产判例第四例）**：default 卡源对入选
 *     L4 **顶位**簇（isTip + q≥0.72 门）隔 1 取 1（stride 2 内）发射**朵级
 *     花面壳卡**（花域 v∈[3.0,5.95]——花面几何与 High 花卡同派生函数〔枝顶
 *     单生位 + 外向仰面，零 rng〕，宽 = 花卡宽域中值同源）——**保留判据**：
 *     观花资产身份轴 = 远读花色冠混相（白花疏布 × 深绿叶幕——Spec §7 远距
 *     「常绿密圆冠多干丛 + 深绿光泽叶幕 + 疏布白色大花点」；本资产 default/
 *     foliage 叶冠同绿，花色冠混相无叶色承载位 ⇒ 花域壳卡为唯一承载位
 *     ——hibiscus/rosa/杜鹃判例承接）⇒ **Low 双卡几何互异（花域壳卡人口差
 *     ——presetSplitsGeometry 的 Low 侧语义）**；壳卡零 rng ⇒ Low 双卡 rng
 *     消费仍逐位恒等。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数
 *   （每簇 2 次 + 每候选 8 次——方位公式/枝顶花位派生/外向基向/仰角谱/壳卡
 *   身份为零 rng 确定性函数），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透
 *   roll 每候选无条件 1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射
 *   省略不省略消费；双卡同理：preset 只改消费后映射，不改消费次数）。**探针
 *   闭包教训（011.3 ③）**：rng 消费计数必须用包裹 rng 闭包实测，不得事后
 *   重建流复算——消费次数以测试锁定快照为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所
 *      有权随调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；
 *      不修改 gardeniaShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪
 *      律；涌现值偏差归 3c/Step 4 视觉校准轮回传主代理）；**零 GLSL 字符串**
 *      （材质/深度材质 GLSL 归 3b——几何侧 customDepthMaterial 只透传引用
 *      〔资产入口〕）；果不建模（裁定 5 三判据否决第十一例——浆果黄红有棱
 *      宿存萼有识别度但中国主语境无观果句 + 熟果秋冬远期相不入 default +
 *      族内无独有观果语义）、无 winter 卡（裁定 7——常绿记档族内第六次）、
 *      无 clipped 卡、无变体卡（重瓣白蟾 var. fortuneana/斑叶/矮生栽培群 +
 *      山栀/水栀商品两型全部域外记档——presets 主锚原种单瓣 6 裂）；芳香/
 *      夜开（非视觉身份轴——FOC 属句记档不建模）；托叶（4–13mm 亚像素——
 *      身份记档建模零承诺）；朵级开谢时相（盛花统计态零承诺——裁定 2）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GARDENIA_SLOT0_PROFILE } from './gardeniaShapeProfile';
import type { GardeniaCardPresetId } from './gardeniaShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, distToSegmentSq, posHash, segOf, thinStations, shellCardRandOf } from '../shared/treeGeometryMath';
import type { ChannelSeg } from '../shared/treeGeometryMath';
import { emitBarkDomainTube, emitBarkDomainBaseCap } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡内容路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  default/foliage 两卡源的尺寸域映射（对列叶 ∥ 花）在烘焙阶段键控（双卡 rng 恒等
 *  设计③：同一 u 值域改写——widthU → 对列叶卡宽/花卡宽、aspectU → 对列叶长宽比/
 *  花近圆比） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 对列叶卡根→尖方向（簇平面辐射正对 + 前倾 + 平展上举；花卡不消费此朝向〔外向
   *  仰面另有枝顶单生派生〕但照常消费其 rng） */
  cardDir: THREE.Vector3;
  /** 对列叶卡宽轴（全幅滚转后） */
  side: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：对列叶卡 → leafWidth 域 / 花卡 → 花卡宽域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（对列叶卡 aspect 域 / 花卡近圆比域——两卡种都消费此值
   *  〔花冠面逐卡微变幅〕） */
  aspectU: number;
  /** 逐卡相位/变奏（对列叶卡 aLeafRand 宿主〔T014.10R Step 2 后花卡不再消费此
   *  值——花卡 rand/uv.u 换卡心横向锚 s_c 由 placement 派生〕） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目；对生对共享节位值） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..8：Mid 掩码 j%2<1 位 + **顶位簇末 1 位路由位**（j = K−1 = 8
   *  ——default 枝顶单生花卡的固定派生位，零 rng；K9 奇数 ⇒ j=8 恒入选 Mid
   *  掩码 = 花身份 Mid 延续的结构位） */
  emitOrdinal: number;
}

/** 叶簇记录（多干丛发射骨架的中段簇位——canopy 远景代理收割兼容面）：挂点 +
 *  簇心（= 挂点位，贴枝语义）+ 簇方向（挂点枝切向——**花面外向方位基**）+ 半径 +
 *  顶位标记（spread=1 生成位——**枝顶单生花卡路由门**） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——枝端顶位；**枝顶单生路由标记**：「通常单朵生于枝顶」
   *  FRPS＝"Flower solitary, terminal" FOC 的枝顶位语义，零 rng 固定派生） */
  isTip: boolean;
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
export interface GardeniaGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 对列叶卡账目（组 1——v∈[0.0,2.97] 叶域；2 tri/卡；default = 花路由后余量
     *  对列叶卡〔盛花叶共存伴生叶零减载〕；Low 壳卡归账同口径〔壳卡 = 簇心代表
     *  对列叶卡〕） */
    leafCards: number;
    leafTriangles: number;
    /** 花卡账目（组 1——v∈[3.0,5.95] 花域；2 tri/卡；foliage 恒 0〔结构性
     *  保证〕；Low default = 花面壳卡人口〔花身份 Low 保留〕） */
    flowerCards: number;
    flowerTriangles: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: GardeniaCardPresetId;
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
    /** 叶簇账目（canopy 收割兼容扁平形态 + 顶位标记 tip——**枝顶单生路由面**） */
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
    }[];
    clustersCulled: number;
    /** 逐簇烘焙卡数（索引对齐 clusters——对列叶 + 花两卡种合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两卡种合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐花卡所属簇索引（对齐花卡烘焙序——**末级顶位簇挂点断言**的消费面：花卡
     *  挂 L4 顶位簇〔枝顶单生位〕） */
    flowerCardClusters: number[];
    /** 入门簇索引账（**门基诊断**——末级 L4 顶位簇 isTip + q ≥ 0.72 外冠壳门
     *  的全过集，不依赖 j8 存活：High 花卡 = 本集的 j8 存活子集、Low 花面壳卡
     *  = 本集的隔簇访问子集——两档花人口的共同人口基；门不读 preset ⇒ 跨卡
     *  恒等；cercis fascicleSlotsByLevel 同法诊断位） */
    flowerGateClusters: number[];
    /** 逐花卡仰角（度，自水平向上——外向仰面实测账；设计带 [30, 55]：短梗
     *  3–5mm 枝顶单生花外向斜上读向的确定性散列派生，零 rng） */
    flowerTiltDeg: number[];
  };
}

// ── 栀子骨架姿态常量（euonymus/杜鹃整体复制——结构常数：槽间恒等） ──

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.48 / 下垂 ×t×0.18——
 *  「直立后段微外拱」密圆冠丛肩位的确定性零 rng 漂移；与 levels.arch 枝级外拱
 *  两段共构密圆冠拱语言〔丘状丛肩的干级侧〕；**0.48 = 探针定档**〔cercis 干外拱
 *  消费系数收档 0.55→0.43 同法：中大卡外伸宽于先例小卡，slot-2 开展端 w/h 越
 *  族带上界的干姿侧收档〕） */
const STEM_ARCH_OUT = 0.48;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30
 *  ——L1 0.15 斜出 → L4 0.27 末级外拱〔「丘状密圆冠收缘外拱」的枝级梯度——
 *  杜鹃同档同值；与干级 stemCurve 0.32 两段共构密圆冠拱语言〕） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**0.64 = 本例探针定档**〔杜鹃同构型 0.70
 *  直承后探针回调：首测 0.70 涌现 slot-0 +9.9% 贴 ±10% 锚准带上沿 + slot-5
 *  2.107 越工程主窗上界 2.0 → 收档；实测 slot-0 涌现 ≈ 锚 1.3 锚准带内、
 *  slot-5 ⊆ 2.0 带界——越带即回调记档归 3c〕） */
const STEM_RISE_BOOST = 0.64;

/** 干基半径域（比例——×树高）：1.3m 档多干细干 Ø ~1–2cm（「枝圆柱形，灰色」细干
 *  带的工程干径档——profile channelRadius 注记档；DBH Unknown——工程设定；rank
 *  起径乘子另乘；slot-5 大体量档干径随树高同比〔杜鹃 slot-5 2.08m Ø 1.2–2.3
 *  先例〕；**0.0040 = 探针定档**〔首测 0.0036 涌现 slot-0 Ø 0.91–1.29 低于
 *  ~1–2cm 带下沿 → 上修〕） */
const STEM_BASE_R_MIN = 0.004;
const STEM_BASE_R_SPAN = 0.0028;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——**4 级链全消费**：L1 0.32 上冠长枝
 *  + L2 0.44 + L3 0.58 + L4 0.62 末级枝端渐次延长〔枝顶花位承接收缘〕；挂簇
 *  枝长 cap 的长度源——杜鹃同值直承） */
const LEVEL_LENGTH_RATIO = [0.32, 0.44, 0.58, 0.62] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.66, 0.7] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——延伸链上段的微上举） */
const TIP_EXTEND_LIFT = 0.08;
/** 侧枝方向水平/上举混合（密圆冠丛的枝级侧：水平分量 **0.40**〔杜鹃收档 0.50
 *  后本例两轮收档至 0.40——**探针定档**：中大卡（0.04–0.08 宽 × 卡长至 0.208）
 *  外伸宽于杜鹃小卡，首测 0.50 → 0.46 → 0.40（slot-2 开展端 w/h 1.253 越族带
 *  上界 1.22 → 枝级垂直化收档；cercis 0.62→0.44 / 杜鹃 0.62→0.50 同法第三例
 *  〕× 上举 0.36–0.64〔枝端簇梢上举——枝顶花位读向〕；与 stemLean/stemCurve
 *  共构物理冠幅） */
const CHILD_H_MIX = 0.4;
const CHILD_UP_MIN = 0.36;
const CHILD_UP_SPAN = 0.28;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域下段
 *  生效；本种 0.50 中高位 = 常绿密圆冠密丛下段带的密度场侧；**0.44 = 探针定档**
 *  〔族常量 0.35 直承后加深两档：疏密轴覆写端（slot-6 疏朗 0.80）Mid 卡量微越
 *  带下界的下段存活回收——常绿密圆冠自地面起密生身份的下段带加深；低位卡在
 *  冠内不涨冠幅；实测 slot-6 Mid 2520 带内余量〕） */
const DENSITY_FLOOR_BAND = 0.44;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——通透
 *  带读向集中干基，裙幅段释放；族先例终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 对列革质叶卡语言常量（euonymus 对列卡首例整体直承——冻结接口的几何实现
//    位；数值真相源 = profile 导出〔leafWidth/leafAspect 域〕+ 本节姿态常量） ──

/** decussate 对生对步进角（π/2 = 90°——对生叶序的交互对生标准式；φ_j =
 *  ⌊j/2⌋×90° + (j mod 2)×180°：对内两卡正对（相差 180° = 对生成对）、相邻
 *  对交互 90°（「叶对生」FRPS [3] ＝ "opposite or rarely ternate" FOC [1] ＝
 *  NC State Opposite/Whorled [4] 三源的几何落地——euonymus/viburnum 后族内
 *  对生第三成员；**方位公式零 rng**——对生结构是身份信号，抖动只提供自然不齐） */
const DECUSSATE_PAIR_STEP = Math.PI / 2;
/** 对生对方位抖动 ±0.20 rad（≈±11.5°——对生科征可读优先的小档抖动；euonymus/
 *  ligustrum/osmanthus 同值直承；jitter 每候选恰 1 次不变——rng 恒等不破） */
const DECUSSATE_JITTER = 0.2;
/** 对生叶对沿枝向前倾分量（革质对生叶略前倾——euonymus 同值直承） */
const ALT_FORWARD_TILT = 0.24;
/** 簇形球面抖动幅度（对生自然不齐的弱抖动——euonymus 同值直承） */
const ALT_WOBBLE = 0.15;
/** 对生叶平展上举分量（革质对生叶平展层叠语言——ligustrum/osmanthus/euonymus
 *  同值直承：vs 杜鹃枝端簇叶外倾中举 0.32 的平展差分——常绿革质对生叶幕的
 *  水平层叠读向） */
const PLANE_LIFT = 0.11;
/** 簇内壳偏置抽样常量（r̂ 抽取公式 mix(1−bias, 1, rng^γ) 的宽域平摊——family
 *  直承；对生对内共享节位值：对首消费落值、对次无条件消费后丢弃复用——
 *  osmanthus 冻结接口④消费-丢弃变体） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

// ── 枝顶单生朵级花卡语言常量（冻结接口 1 的几何实现位——观花子域第六例；
//    数值依据 Spec §花账目：花径工程主域 5–8cm 近 1:1〔朵级已是质量单元〕+
//    「通常单朵生于枝顶，花梗长3-5毫米」FRPS ＝ "Flower solitary, terminal;
//    peduncle 1-10 mm" FOC 双志书〔挂点第六式〕+ 外向仰面自 hibiscus 30–55°
//    〔裁定 3〕） ──

/** 花卡宽域（米）：真花径工程主域 **5–8cm**（NC State "2-3 inch waxy flowers"
 *  ≈ 5–7.6cm 直句 + 构件展开推导 4–8cm 叠合上带〔疑点 1 定档——朵级真比例
 *  第五例中位：rosa 4–5 / 杜鹃 3.5–6 / hibiscus 5.2–5.9 / 山茶 6–10 带内中位
 *  〕）**近 1:1 映射**（朵级已是质量单元；高脚碟狭圆筒冠管 + 6 裂旋转平展 +
 *  长绿萼 + 黄柱头微露归 3b SDF）。**冻结接口 2 派生源——卡宽域 0.05–0.08
 *  单域直取中值 0.065（GARDENIA_FLOWER_CARD_W_MID，沿 rosa/杜鹃 DAG）** */
const FLOWER_CARD_W_MIN = 0.05;
const FLOWER_CARD_W_SPAN = 0.03; // → 0.08（真花径上界）
/** 花冠面近圆比域（高脚碟 6 裂平展冠面的逐卡微变幅——朵级统计面近方卡；vs
 *  对列叶卡 aspect 1.9–2.6 纵长的域差分） */
const FLOWER_RATIO_MIN = 0.9;
const FLOWER_RATIO_SPAN = 0.2; // → 1.1
/** 花面仰角域（度，自水平向上——**外向仰面**）：**+30°–+55°**（外向仰面姿态
 *  自 hibiscus 30–55°——裁定 3；枝顶单生短梗花外向斜上读向；posHash 确定性
 *  散列逐卡派生，零 rng，测试锁带） */
const FLOWER_TILT_MIN_DEG = 30;
const FLOWER_TILT_SPAN_DEG = 25;
/** 枝顶单生派生常量：花位 = **实际叶幕包络投影**（花位水平半径 = max〔簇位
 *  半径 + 0.9×簇半径，**该〔高度 × 方位〕扇区实际叶幕包络 + 净空**——杜鹃
 *  四轮校准终态机制整体复制：M8 浅降视线在抵达花位高度前横穿邻方位冠面，
 *  一维高度包络不足，双维扇区包络使花清空自身扇区叶幕极值；花骑实际叶幕
 *  表面/微凸出——hab1「花位枝端外层」读向；包络推出 cap 15cm——q 门保证
 *  簇位已在壳外带〕）+ 微下移 2–6mm（花梗 3–5(–10)mm FRPS/FOC——短梗微垂
 *  读向）+ 单朵散布 ≤8mm（枝顶近轴位微错位——朵位环散布的单生版）。 */
const FLOWER_AXIL_OUT = 0.9;
/** 实际叶幕包络净空（米——花位中心目标 = 〔y×方位〕扇区包络半径 + 此净空：
 * 花心清空**本扇区**叶幕极值〔M8 浅降视线在抵达花位高度前横穿邻方位冠面——
 * 杜鹃四轮校准实证；净空 0.8cm + 散布 ≤8mm + 卡半对角 ~4cm ⇒ bbox 增量 ≤
 * ~6cm/侧——w/h 族带 [0.74,1.22] 余量内〕） */
const FLOWER_ENVELOPE_CLEAR = 0.008;
/** 包络推出 cap（米——深位簇的推出上限；q 门收到壳外带后实际触发面小） */
const FLOWER_ENVELOPE_PUSH_CAP = 0.15;
/** 包络高度桶数（topY 等分——桶内取幸存卡四角最大水平半径，桶间线性插值） */
const FLOWER_ENVELOPE_BUCKETS = 14;
/** 包络方位扇数（水平圆等分——扇内取极值 + 邻扇平滑；浅降视线的斜穿扇补偿） */
const FLOWER_ENVELOPE_SECTORS = 16;
/** 外向基向的冠径向偏置（簇切向 → 冠径向加权的确定性混合——枝顶外冠化读向；
 *  零 rng） */
const FLOWER_CROWN_RADIAL_BIAS = 0.5;
/** 短梗下移基量（米——花梗 3–5mm 的微垂读向：hang = 基量 × (0.5 + 0.7×posHash)
 *  → 2.5–6mm；零 rng） */
const FLOWER_HANG = 0.005;
/** 单朵散布半径（米——枝顶近轴位微错位 ≤8mm：ringR = 散布 × (0.3 + 0.7×
 *  posHash)；朵位环散布的单生版——朵人恒 1 无簇内错位需求，仅破规则感） */
const FLOWER_SPREAD_R = 0.008;
/** **冠壳层路由门（q ≥ 此值的末级 L4 顶位簇入花路由）**——门语义消费沿承
 *  （杜鹃首例 + 山茶第二例后第三例——014.10 裁定 3：不新建门、不重估阈值；
 *  杜鹃 3c 像素量化校准终值 0.72 壳外带：末级簇位的冠壳外带子集皆可挂花，
 *  冠内深位簇恒叶〔包络 cap 15cm 内推不达面 → 纯隐面三角〕。路由仍是消费后
 *  映射——零新增 rng，六组合恒等不破） */
const FLOWER_SHELL_Q = 0.72;
/** 花面方位判定盐（近铅垂簇切向的确定性回退方位——posHash 分通道） */
const FLOWER_AXIS_SALT = 7.1;
/** 花面仰角判定盐（与方位盐/散布盐错开） */
const FLOWER_TILT_SALT = 13.3;
/** 朵位散布判定盐（单朵两通道：环方位 + 环半径） */
const FLOWER_SPREAD_SALT = 23.7;

/**
 * 花卡宽域中值（**冻结导出——材质横向归一分母单源**，Step 3a/3b 冻结接口 2）：
 * = (花卡宽下限 + 上限) / 2 = (0.05 + 0.08) / 2 = **0.065**（单域直取中值——
 * 沿 rosa ROSA_FLOWER_CARD_W_MID / 杜鹃 RHODODENDRON_FLOWER_CARD_W_MID 同型
 * DAG：单源 = 本文件两域常量；派生非双写）；3b 方案 A 横向重建 s =
 * dot(position, normalize(cross(UP, 花面法线))) / 本值 的归一分母 import 消费
 * （pittosporum / viburnum / nandina / hibiscus / rosa / 杜鹃同型第七例：单源
 * 在几何，禁双写禁硬编码）。
 */
export const GARDENIA_FLOWER_CARD_W_MID = (FLOWER_CARD_W_MIN + (FLOWER_CARD_W_MIN + FLOWER_CARD_W_SPAN)) / 2;

/** 冠壳层路由门导出（**冻结常量——测试消费单源**：末级 L4 顶位簇 q ≥ 此值入花
 *  路由；门语义消费沿承——014.10 裁定 3 记档位） */
export const GARDENIA_FLOWER_SHELL_Q = FLOWER_SHELL_Q;

// ── uv 域常量（冻结接口 2——族内三域卡组规范第九→第十数据点：阈值 3.0 / 6.0
//    承 pittosporum/viburnum/nandina/hibiscus/rosa/杜鹃/山茶/紫荆终态）──

/** 叶域 uv 常量（三域之一：叶域 v ∈ [0.0, 2.97]）：卡根（叶基）0.0 → 卡尖
 *  2.97（<3.0 守卫——与花域 v ≥ 3.0 严格隔离）；**u = 卡内横向 0–1 空间坐标**
 *  （r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质叶 SDF 卡心
 *  居中消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 花域 uv 常量（三域之二：花域 v ∈ [3.0, 5.95]）：卡根（冠面下缘）3.0 → 卡尖
 * （冠面上缘）5.95（<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 卡心横向锚
 * s_c**（候选 6 顶点同值——T014.10R Step 2 语义升级：原逐卡相位换为
 * dot(卡心, 右手基宽轴)/GARDENIA_FLOWER_CARD_W_MID；3b SDF 朵位锚定卡 uv
 * 中心〔卡心 v = 4.475〕——与对列叶卡 u 分立双契约） */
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
   *  花位末 1 位 j=8 恒入选 = 花身份 Mid 延续——每入门顶位簇的 1 朵 Mid 存活〕；
   *  候选生成/通透过滤/花位路由/rng 消费对全候选照常，掩码只在烘焙阶段生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/路由照常），隔 stride 簇发射簇心代表
   *  壳卡（交叉双竖卡——叶域）+ default 花身份保留位（每个入选 L4 顶位簇发射
   *  花面壳卡——花域） */
  shellCards: boolean;
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算锁定见
 * ../assets/asset_shrub_gardenia.asset〔收尾 Step 对账〕；48 组合全表锁见
 * gardeniaLod 分件与基线 JSON 成员行）：
 * - High 皮 3180（拓扑恒等不动：基盖 36 + 基干 360 + L1 480 + L2 576 + L3 576 +
 *   L4 1152）；Mid 皮 876 = 基盖 36 + 基干 216 + L1 240 + L2 384（径向原段 +
 *   站点隔 1 抽 1 + L3/L4 末梢不发射〔末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据〕）；
 *   Low 皮 492 = 基盖 36 + 基干 216 + L1 240（基干 + L1 极简管——族「基干 + L1」
 *   Low 骨架位）。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 2 < 1——9 选 5 = 56%，族标准 Mid 子集语义
 *   的 K9 取整档；花位末 1 位 j=8 ⊂ 偶数集 ⇒ 每入门顶位簇的 1 朵 Mid 存活）。
 * - Low 卡 = **隔簇叶壳**（stride 2）+ **default 花面壳卡**（每个入选 L4 顶位簇
 *   1 朵——花身份 Low 保留判例第四例：观花资产远读花色冠混相经花域壳卡承载
 *   〔Spec §7 远距疏布白色大花点——default/foliage 叶冠同绿，花色冠混相无叶色
 *   承载位 ⇒ 花域壳卡为唯一承载位；hibiscus/rosa/杜鹃判例承接〕；人口 ≈ High
 *   花卡簇基 1/2 ⇒ **Low 双卡几何互异**〔花域壳卡人口差——presetSplitsGeometry
 *   的 Low 侧语义〕；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等）。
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
    // 径向 6/5/4 原段 + 隔 1 抽 1（曲线弦近似）+ L3/L4 末梢管不发射（末梢
    // Ø ≈ 2–4mm Mid 观距亚像素；簇位/卡决策照常派生）+ 卡掩码 j%2<1（9 选 5——
    // 族标准 Mid 子集语义对 K9 奇数的取整档；花位末 1 位 j=8 恒入选 = 枝顶单生
    // 花身份 Mid 延续）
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
  // 发射叶域交叉双竖壳卡 + default 每个入选 L4 顶位簇发射花面壳卡（花身份保留）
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

/** Low 叶壳卡半幅余量（米）：对列中大卡自簇心的常态伸出 ≈ r̂×簇半径 + 卡长
 *  （0.04–0.08 宽 × 1.9–2.6 长宽比 → 卡长 0.076–0.208——中大卡档）——取
 *  euonymus 同带同值 0.08 使壳卡吞并簇半径 + 常态伸出代表域（**竖向居中锚定**
 *  下壳卡不涨出 High bbox，极值叶尖仍由 High 决定冠包络——Low 不涨出） */
const LOW_SHELL_MARGIN = 0.08;
/** Low 每入选簇叶壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 叶壳卡宽轴比 = 1/aspect 域中值（同源派生——aspect 域 [1.9, 2.6] 单源，壳卡
 *  与烘焙卡比例同源，档间剪影语义一致；族先例同法） */
const LOW_SHELL_RATIO = 1 / ((1.9 + 2.6) / 2);

// ── 卡发射（组 1——对列叶卡 v∈[0.0,2.97] / 花卡 v∈[3.0,5.95]；两卡种同
//    emitCardSpatial 顶点流，u 语义按卡种分域：对列叶 = 横向 0–1 空间坐标 /
//    花 = 卡心横向锚 s_c〔T014.10R Step 2——原逐卡相位废止〕） ──

/**
 * 枝顶单生朵位派生（**零 rng 确定性函数**——杜鹃顶生簇「方位公式零 rng」纪律
 * 的单生版；High 烘焙卡与 Low 花面壳卡同派生源——档间花位一致）：
 * - **朵人恒 1**（山茶 {1,2} 二值分布的恒 1 端——「通常单朵生于枝顶」FRPS＝
 *   "Flower solitary, terminal" FOC 双志书；株级疏布 = 入门顶位簇数 × 存活的
 *   株级统计态，非簇内多朵）；
 * - **外向基向**：簇切向水平投影 + 冠径向偏置 0.5 的确定性混合（枝顶外指读向
 *   ——花显于冠壳层外表面；近铅垂回退 posHash 方位盐）；
 * - 花位 = 簇心〔L4 顶位挂点〕**实际叶幕包络投影**〔花位水平半径 = max〔簇位
 *   半径 + 0.9×簇半径，该〔高度×方位〕扇区实际叶幕包络 + 净空 0.8cm——包络 =
 *   幸存卡四角最大水平半径的逐高度桶 × 方位扇双维插值，花骑实际叶幕表面/微凸出
 *   ；杜鹃四轮校准终态机制整体复制；推出 cap 15cm〕〕+ 下移 2.5–6mm（花梗
 *   3–5(–10)mm——短梗微垂读向）+ 单朵散布 ≤8mm（枝顶近轴位微错位——环方位
 *   posHash）；
 * - 花面朝向 = **外向主导**（外向基向 + 环方位 0.25 弱变幅——枝顶冠面朝外读向）
 *   × **仰角 +30°–+55°**（外向仰面谱——花面法线 = 方位×cos(tilt) +
 *   UP×sin(tilt)）。
 * 返回 { count: 1, placements }（单元素——候选末 1 位 j = K−1 路由的消费面）。
 */
function terminalFlowerOf(
  cluster: {
    cx: number; cy: number; cz: number; radius: number;
    dirX: number; dirY: number; dirZ: number;
    /** 该高度×方位的实际叶幕径向包络 + 净空（花位投影目标面——build 从幸存卡
     * 逐高度桶 × 方位扇实测派生后传入；与 crownR 解析壳不同源） */
    envelopeR: number;
  },
  saltShift: number,
): {
  count: number;
  placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; tiltDeg: number }[];
} {
  const { cx, cy, cz } = cluster;
  // 外向基向：簇切向水平投影 + 冠径向偏置（近铅垂/近轴回退 posHash 方位盐）
  let outward = new THREE.Vector3(cluster.dirX, 0, cluster.dirZ);
  if (outward.lengthSq() < 1e-6) {
    const az = posHash(cx, cy, cz, FLOWER_AXIS_SALT + saltShift) * Math.PI * 2;
    outward.set(Math.cos(az), 0, Math.sin(az));
  }
  outward.normalize();
  const radial = new THREE.Vector3(cx, 0, cz);
  if (radial.lengthSq() > 1e-6) {
    outward.addScaledVector(radial.normalize(), FLOWER_CROWN_RADIAL_BIAS).normalize();
  }
  // 枝顶单生基位 = **实际叶幕包络投影**：花位水平半径目标 = 该〔高度×方位〕扇区
  // 包络 + 净空（build 实测——解析壳 crownR 投影三轮实测中带花仍被实际外伸叶幕
  // 遮挡〔杜鹃校准史〕→ 挂实测包络）；推出量 = 簇位→包络面的距离差（cap
  // FLOWER_ENVELOPE_PUSH_CAP），下限 0.9×簇半径（已出包络簇的常态外移——花微
  // 凸出叶幕表面）。
  const clusterR = Math.hypot(cx, cz);
  const envelopePush = THREE.MathUtils.clamp(cluster.envelopeR - clusterR, 0, FLOWER_ENVELOPE_PUSH_CAP);
  const fascicleBase = new THREE.Vector3(cx, cy, cz).addScaledVector(
    outward,
    Math.max(FLOWER_AXIL_OUT * cluster.radius, envelopePush),
  );
  const placements: {
    pos: THREE.Vector3;
    w: THREE.Vector3;
    l: THREE.Vector3;
    axis: THREE.Vector3;
    tiltDeg: number;
  }[] = [];
  // 朵人恒 1（count 固定——「单朵生于枝顶」双志书；无簇内人口抽样）
  const count = 1;
  for (let k = 0; k < count; k++) {
    // 朵位散布方位 + 半径（零 rng——每朵两通道散列）
    const ringAz = posHash(cx, cy, cz, FLOWER_SPREAD_SALT + k * 1.31 + saltShift) * Math.PI * 2;
    const ringR = FLOWER_SPREAD_R * (0.3 + 0.7 * posHash(cx, cy, cz, FLOWER_SPREAD_SALT + 40.7 + k * 1.13 + saltShift));
    const ringDir = new THREE.Vector3(Math.cos(ringAz), 0, Math.sin(ringAz));
    // 花位 = 枝顶基位 + 散布 + 短梗下移（花梗 3–5mm——逐朵变幅 2.5–6mm）
    const hang = FLOWER_HANG * (0.5 + 0.7 * posHash(cx, cy, cz, FLOWER_TILT_SALT + 31.3 + k * 0.59 + saltShift));
    const pos = fascicleBase.clone().addScaledVector(ringDir, ringR).addScaledVector(UP, -hang);
    // 花面朝向：**外向主导**（外向基向 + 环方位 0.25 弱变幅——枝顶冠面朝外读向）
    // × 仰角 +30°–+55°（外向仰面谱——hibiscus 30–55°，裁定 3）
    const tiltDeg = FLOWER_TILT_MIN_DEG + posHash(cx, cy, cz, FLOWER_TILT_SALT + k * 0.87 + saltShift) * FLOWER_TILT_SPAN_DEG;
    const tilt = THREE.MathUtils.degToRad(tiltDeg);
    const facing = outward.clone().addScaledVector(ringDir, 0.25).normalize();
    const axis = facing
      .clone()
      .multiplyScalar(Math.cos(tilt))
      .addScaledVector(UP, Math.sin(tilt))
      .normalize();
    // 面内基（014.10 修复轮：**右手正交基 w×l = axis**）。旧构造 w = facing 左旋
    // 90° 位 + l = w×axis ——由 w ⊥ facing、w ⊥ UP ⇒ w ⊥ axis，得 w×l = w×(w×axis)
    // = −axis（左手基）：发射序几何法线与属性法线反向（winding·normal = −1）→
    // 背面恒剔除 → 着色法线取反 → 白瓣仅受蓝天 IBL（冷灰蓝透空读向）。修复 =
    // w 镜像为 facing 右旋 90° 位 + l 改由 axis×w 派生（axis×w = 旧 w×axis ⇒
    // **l 方向逐位不变**，v 根→尖语义保持）；axis 外向仰语义不变，仅宽轴镜像
    // 卡内横向布局（T014.10R Step 2 后花卡 u = 卡心横向锚 s_c〔dot(pos, w)/
    // W_MID——本宽轴即锚定投影轴〕、SDF s 由世界位置×法线重建——锚定语义下
    // 卡心处 u = s 精确）。
    const w = new THREE.Vector3(facing.z, 0, -facing.x).normalize(); // 面内水平宽轴（右手基 w×l = axis 的宽向）
    const l = axis.clone().cross(w).normalize(); // 面内上向长轴（v 根→尖沿之——与旧构造同向）
    placements.push({ pos, w, l, axis, tiltDeg });
  }
  return { count, placements };
}

/**
 * 分枝递归：level 0–3（L1–L4——**4 级链族默认**）；路径 = 起点方向 + 每步游走 +
 *  末级外拱下垂偏置（levels[].arch 沿 t 增强——「丘状密圆冠收缘外拱」的枝级梯度
 *  ）；起径 = 挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 × LEVEL_END_TAPER
 *  ；子枝挂点内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；**末两级簇位**（L3
 *  次级承 clustersL3 组 / L4 末级承 clustersL4 组——4 级链下末两级 = L3/L4）：
 *  K9 对列卡候选〔**decussate 对生对组织**——簇平面基 ⊥ 挂点枝切向：φ_j =
 *  ⌊j/2⌋×90° + (j mod 2)×180° + 微抖动（j0–7 = 4 对生对——对内正对 180°/
 *  对间交互 90°）+ **顶位 j8**（偏移沿枝切向——枝顶延伸位；default 卡 = 枝顶
 *  花位路由位 / foliage 卡 = 顶位单叶）〕；通透过滤在收冠后统一执行。
 *  **childPlan 过渡索引 = level+1**（L[level] 的子级消费 childPlan[level+1]——
 *  「逐过渡级一项」契约的正确过渡消费；nandina/hibiscus/rosa/杜鹃修正位沿用）。
 *  **全枝散生中段簇位**（裁定 4：挂点 t 域中段偏内 clusterInnerStartL3/L4 =
 *  0.34/0.40 + 末位簇 = 枝端顶位〔**枝顶单生花位路由标记**〕；生成序枝端簇
 *  优先〔倒序〕——簇级抑制先保证枝端簇位，沿途簇让位）。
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
      // 末级外拱下垂：漂移随 t 增强（L1 斜出 → L4 末级外拱——收缘外拱梯度；
      // 确定性零 rng）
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
  //    〔clustersL4 组〕；末位簇 = 枝端顶位〔**枝顶单生路由标记**〕；生成序
  //    枝端簇优先〔倒序〕——簇级抑制先保证枝端簇位，沿途簇让位──
  const lastLevel = profile.levels.length - 1;
  const clusterCount = level === lastLevel - 1 ? profile.clustersL3 : level === lastLevel ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isLastLevel = level === lastLevel;
    const inner = isLastLevel ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isLastLevel ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，**顶位**——枝顶单生路由标记），其余自
      // inner 起均匀散布（+抖动）——**全枝散生中段挂点**（inner 0.34/0.40 中段
      // 偏内——「叶对生全枝」读向）；生成序枝端簇优先（倒序）——簇级抑制先保证
      // 枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（花面外向方位基；t 端点自动退化为单侧差分）
      const tangent = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      // 簇半径：profile 域抽样 × 次级乘子 × 挂簇枝长比例上限 cap（rng 先消费再 cap——
      // 消费次数恒定；簇尺度随枝条活力 + 同枝簇间间隙保证）
      const radius = Math.min(
        (profile.clusterRadiusMin + rng() * profile.clusterRadiusSpan) * (isLastLevel ? 1 : profile.clusterRadiusScaleL3),
        length * profile.clusterRadiusLengthCap,
      );
      // 簇中心 = 挂点位（贴枝语义——shrub 契约无 clusterForwardOffset）
      const center = attach.clone();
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
      const isTip = i === clusterCount - 1; // 顶位（spread=1——枝顶单生路由标记，零 rng）
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone(), isTip });
      } else {
        ctx.clustersCulled++;
      }
      // 簇平面基（⊥ 簇方向 = 挂点枝切向——对生叶对平展摊开的簇平面，euonymus
      // 对列卡首例口径族默认）
      let u1 = tangent.clone().cross(UP);
      if (u1.lengthSq() < 1e-4) u1 = new THREE.Vector3(1, 0, 0); // 近铅垂切向的确定性回退
      u1.normalize();
      const u2 = tangent.clone().cross(u1).normalize();
      /** 对内共享簇内径向位（同节对生语义——对首卡（j 偶）消费 rng 落值、对次卡
       *  （j 奇）**无条件消费后丢弃复用对首值**：每候选恰 8 次不随 j 奇偶变，
       *  对生共享语义不变——osmanthus 冻结接口④消费-丢弃变体直接复制；**顶位
       *  j8（= K−1）单叶/花位用自身落值**（奇数序但非对次——枝顶延伸位的独立
       *  节位） */
      let pairRhat = 1;
      for (let j = 0; j < candidatesPerCluster; j++) {
        /** 顶位槽（j = K−1——K9 奇数下枝顶延伸位：default = 枝顶花位路由位 /
         *  foliage = 顶位单叶；偏移沿枝切向） */
        const isTerminalTip = j === candidatesPerCluster - 1;
        // decussate 对生对方位：φ_j = ⌊j/2⌋×90° + (j mod 2)×180° + 微抖动——对内
        // 两卡正对（相差 180° = 对生成对）、相邻对交互 90°（「叶对生」三源的
        // 几何落地——euonymus/viburnum 后族内对生第三成员）；**方位公式零 rng**，
        // jitter 每候选恰 1 次（顶位槽照常消费后丢弃——phi 值不用于切向偏移）
        const phi =
          Math.floor(j / 2) * DECUSSATE_PAIR_STEP + (j % 2) * Math.PI + jitter(rng, DECUSSATE_JITTER);
        const wobble = randUnit(rng); // 2 次（对生自然不齐的弱球面抖动）
        // 外壳偏置（对内共享）：r̂ = mix(1−shellBias, 1, rng^γ)——对首卡消费落值、
        // 对次卡无条件消费后丢弃复用；顶位槽用自身落值 1 次
        const rhatDraw =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        if (j % 2 === 0 || isTerminalTip) pairRhat = rhatDraw;
        const rhat = pairRhat;
        // 偏移方向：顶位槽 = 枝切向延伸（枝顶位——「单朵生于枝顶」的挂点侧）；
        // 对生对槽 = 簇平面辐射正对 + 沿枝向前倾（ALT_FORWARD_TILT——革质对生
        // 叶略前倾）+ 弱抖动
        const offsetDir = isTerminalTip
          ? tangent.clone().add(wobble.clone().multiplyScalar(ALT_WOBBLE)).normalize()
          : u1
              .clone()
              .multiplyScalar(Math.cos(phi))
              .add(u2.clone().multiplyScalar(Math.sin(phi)))
              .add(tangent.clone().multiplyScalar(ALT_FORWARD_TILT))
              .add(wobble.clone().multiplyScalar(ALT_WOBBLE))
              .normalize();
        const cardCenter = center.clone().addScaledVector(offsetDir, rhat * radius);
        // 卡尖方向：辐射外向 + 平展上举（革质对生叶平展层叠——PLANE_LIFT）；
        // 顶位槽沿枝切向外延 + 平展上举（枝顶延伸位）
        const cardDir = offsetDir.clone().add(UP.clone().multiplyScalar(PLANE_LIFT)).normalize();
        // 卡宽轴：簇平面 ⊥ 偏移向 + 全幅滚转 [0,π)（取向随机——打散规则感 +
        // 出面防 z-fighting；euonymus 同法）1 次
        let side = cardDir.clone().cross(UP);
        if (side.lengthSq() < 1e-4) side = new THREE.Vector3(1, 0, 0);
        side.normalize();
        const roll = rng() * Math.PI;
        side.applyAxisAngle(cardDir, roll).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「叶自节位向外生长」读向（根边 v = 叶域基端
        // = aBend 低端 = 叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关）；**存 u 值不
        // 落域**——两卡源共用同消费流（对列叶/花尺寸域在烘焙阶段按角色键控映射）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（对列叶卡 aLeafRand 相位/变奏——花卡 rand 不再消费此流〔T014.10R Step 2 锚定换源〕，但消费次数不变保 rng 流稳定）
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
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + **顶位簇末 1 位路由位 j = K−1**）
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
        // 侧枝：方位按父相位角 π 对生二列步进展开（「叶对生」级内方位律——对生
        // 二列；二级枝对一级枝张角 Unknown〔全源零句〕，家族方法常量承载）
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
      );
    }
  }
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 + 账目。
 * 拓扑：**常绿密圆冠多干密丛发射**（6 干自基盘圆域发射 → 密圆冠谱倾角〔stemLean
 * 8–15°〕+ 外拱〔stemCurve 0.32〕→ 首过渡 ts 0.18 近地面密丛段〔密丛下段带〕→
 * L1–L4 四级链）→ 末两级（L3/L4）中段簇位（432 位——全枝散生中段读向）→ K9
 * 对列卡候选（4 decussate 对生对 + 顶位 1）→ 通透过滤（通道 + natural 密度场
 * 〔恒 natural——双 preset 卡内容分源不改包络〕）→ 掩码 → **双卡内容路由**
 * （foliage 全对列叶卡 ∥ default 入门 L4 顶位簇候选末 1 位 → 枝顶单生朵级
 * 花卡）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（盛花满冠身份卡——
 * **preset 只进消费后映射，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildGardeniaGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = GARDENIA_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: GardeniaCardPresetId = 'default',
): GardeniaGeometryResult {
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
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 1.3 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——**仅密度场参考系**（物理冠幅涌现 = 干姿 + 枝级外拱 + 中卡外伸共构，profile slot-0 注记档）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（6 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干直
  //    立后外拱〔stemLean 8–15° 密圆冠谱 + stemCurve 0.32 外拱——「数干自基部
  //    直立微拱、圆冠-丘状」hab1/hab2 双问的干姿侧〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（直立-斜出混合——密圆冠谱）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——密圆冠多干的倾角侧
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
        // 干外拱：漂移随 t 增强（直立后段微外拱成丘状丛肩位；确定性零 rng）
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

    // ── 首过渡干→L1（childPlan[0]：ts 0.18 **近地面密丛段** + 1.0 延伸延续枝
    //    ——常绿密圆冠自地面起密生的下段实现位：族谱系〔euonymus 0.18 近地面
    //    同值直接承接 ↔ 杜鹃 0.22 中低位 ↔ rosa 0.30 中下位〕──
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
        // 上冠侧枝：π 对生二列步进 + 开散混合（密圆冠丛上段填充）；记账挂点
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
      );
    }

    // 枝干通道：基干基段保护带（初方向直线近似——密丛下段通透带的通道侧）：通道
    // 半径 channelRadius × 保护段 channelLengthRatio×干长；多干即通道，无独立骨架
    // 枝通道位。半径沿段收窄（基带全幅 → 段末 0.35×——通透带读向集中在干基，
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
  /** 近地面密生地板（branchDensityFloor——灌木身份轴：丛域下段 hn < 0.35 的存活
   *  阈值向 1 抬升；本种 0.50 中高位 = 常绿密圆冠密丛下段带的密度场侧。消费后映射
   *  ——不破 rng 恒等） */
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

  // ── 实际叶幕径向包络（**花位外冠化的投影目标面**——杜鹃四轮校准终态机制整体
  //    复制）：**高度 × 方位双维扇区包络**（逐〔高度桶 × 方位扇〕取幸存卡四角
  //    最大水平半径，扇间邻域平滑、桶间线性插值）。一维高度包络不足（杜鹃四轮
  //    实测）：M8 浅降视线（仰角 8°）在抵达花位高度前横穿**邻方位**冠面——花位
  //    清空本高度带的极值叶仍被邻扇外伸叶卡遮挡；双维扇区包络使花清空**自身
  //    扇区**的叶幕极值。参考壳 crownR 为解析近似（中带实际叶幕外伸超壳）。包络
  //    源 = 全幸存集（preset 无关——两卡同骨架同包络，花位恒等；幸存判定在读向
  //    映射之前，零 rng 派生；档位无关——幸存集三档同源，档间花位一致）──
  const env1d = new Array<number>(FLOWER_ENVELOPE_BUCKETS).fill(0);
  const env2d: number[][] = Array.from({ length: FLOWER_ENVELOPE_BUCKETS }, () =>
    new Array<number>(FLOWER_ENVELOPE_SECTORS).fill(0),
  );
  for (const card of survivors) {
    const width = profile.leafWidthMin + card.widthU * profile.leafWidthSpan;
    const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
    const half = width / 2;
    const r0x = card.center.x - card.side.x * half, r0z = card.center.z - card.side.z * half;
    const r1x = card.center.x + card.side.x * half, r1z = card.center.z + card.side.z * half;
    const reach = Math.max(
      Math.hypot(r0x, r0z),
      Math.hypot(r1x, r1z),
      Math.hypot(r0x + card.cardDir.x * height, r0z + card.cardDir.z * height),
      Math.hypot(r1x + card.cardDir.x * height, r1z + card.cardDir.z * height),
    );
    const bucket = THREE.MathUtils.clamp(Math.floor((card.center.y / topY) * FLOWER_ENVELOPE_BUCKETS), 0, FLOWER_ENVELOPE_BUCKETS - 1);
    const sector = Math.floor(((Math.atan2(card.center.z, card.center.x) / (Math.PI * 2) + 1) % 1) * FLOWER_ENVELOPE_SECTORS);
    env1d[bucket] = Math.max(env1d[bucket]!, reach);
    env2d[bucket]![sector] = Math.max(env2d[bucket]![sector]!, reach);
  }
  // 扇区整理：空扇回退高度桶 1D 极值 + 邻域平滑（浅降视线的斜穿扇补偿——
  // 邻扇均值 85% 下限，确定性零 rng）
  for (let b = 0; b < FLOWER_ENVELOPE_BUCKETS; b++) {
    const row = env2d[b]!;
    for (let s = 0; s < FLOWER_ENVELOPE_SECTORS; s++) {
      if (row[s]! === 0) row[s] = env1d[b]!;
      const neighborAvg = (row[(s + 1) % FLOWER_ENVELOPE_SECTORS]! + row[(s + FLOWER_ENVELOPE_SECTORS - 1) % FLOWER_ENVELOPE_SECTORS]!) / 2;
      row[s] = Math.max(row[s]!, 0.85 * neighborAvg);
    }
  }
  /** （y, 方位 az）处的实际叶幕径向包络（扇区内取值 + 高度桶线性插值；
   *  下限 0.25×crownR——近地稀疏带不塌 0） */
  const envelopeAt = (y: number, az: number): number => {
    const sector = Math.floor(((az / (Math.PI * 2) + 1) % 1) * FLOWER_ENVELOPE_SECTORS);
    const t = THREE.MathUtils.clamp((y / topY) * FLOWER_ENVELOPE_BUCKETS - 0.5, 0, FLOWER_ENVELOPE_BUCKETS - 1);
    const i = Math.floor(t);
    const a = env2d[i]![sector]!;
    const b = env2d[Math.min(i + 1, FLOWER_ENVELOPE_BUCKETS - 1)]![sector]!;
    return Math.max(a + (b - a) * (t - i), 0.25 * crownR);
  };

  /** default 花卡路由（消费后映射——双卡 rng 恒等设计③；零 rng 确定性函数）：
   *  **末级 L4 顶位簇 + 冠壳外带门 + 候选末 1 位**（014.10 裁定 3——门语义消费
   *  沿承）：L4 末级簇位〔level === lastLevel〕且 **顶位〔isTip——枝端 t=1 位，
   *  「通常单朵生于枝顶」FRPS＝"Flower solitary, terminal" FOC 双志书的枝顶位
   *  语义〕**且 **冠壳外带〔q ≥ FLOWER_SHELL_Q 0.72——簇心处于密度场外壳带的
   *  确定性判据；杜鹃首例 + 山茶第二例后第三例，不重估阈值〕**——三重门全过
   *  簇的簇内候选序**末 1 位**（j = K−1 = 8——顶位候选的固定派生位，零 rng）
   *  → 枝顶单生朵级花卡（朵人恒 1）；其余候选全部对列革质叶卡（盛花叶共存可
   *  辨——伴生叶零减载）。次末级 L3 与 L4 非顶位簇恒叶（顶生语义限末级枝顶）。
   *  foliage 恒全对列叶卡（花路由结构性关闭）。入门顶位簇每簇恰 1 朵——株级
   *  疏布的簇级实现〔vs 杜鹃顶生簇 2–6 朵 / 山茶 {1,2} 二值的恒 1 端〕。 */
  const lastLevel = profile.levels.length - 1;
  const isDefault = preset === 'default';
  /** 末级顶位 + 冠壳外带门（确定性零 rng；冠内深位簇〔含深位顶位簇〕恒叶——
   *  见上） */
  const inFlowerGate = (cluster: { level: number; isTip: boolean; center: THREE.Vector3 }): boolean =>
    cluster.level === lastLevel && cluster.isTip && qOf(cluster.center) >= FLOWER_SHELL_Q;
  /** 逐保留顶位簇的枝顶单生派生缓存（posHash 零 rng——烘焙与 Low 壳卡同派生源） */
  const fascicleCache = new Map<number, { count: number; placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; tiltDeg: number }[] }>();
  const fascicleOf = (clusterIndex: number): { count: number; placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; tiltDeg: number }[] } => {
    let f = fascicleCache.get(clusterIndex);
    if (!f) {
      const c = ctx.clusters[clusterIndex]!;
      f = terminalFlowerOf(
        {
          cx: c.center.x, cy: c.center.y, cz: c.center.z, radius: c.radius,
          dirX: c.dir.x, dirY: c.dir.y, dirZ: c.dir.z,
          envelopeR: envelopeAt(c.center.y, Math.atan2(c.center.z, c.center.x)) + FLOWER_ENVELOPE_CLEAR,
        },
        0,
      );
      fascicleCache.set(clusterIndex, f);
    }
    return f;
  };
  /** 花卡路由判定（固定派生零 rng：末级 + 顶位 + 冠壳层门三重门 + 候选末 1 位段） */
  const asFlowerCard = (card: CardCandidate, cluster: ClusterRecord): number | null => {
    if (!isDefault) return null;
    if (!inFlowerGate(cluster)) return null;
    if (card.emitOrdinal === profile.clusterLeavesL4 - 1) {
      return 0; // 朵序 k = 0（朵人恒 1——单生无簇内序）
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
  const flowerTiltDeg: number[] = [];
  /** 入门簇索引账（门基——isTip + q 门全过集；j8 存活的 High 花卡 ⊂ 本集、
   *  Low 花面壳卡 = 本集隔簇访问子集） */
  const flowerGateClusters: number[] = [];
  for (let ci = 0; ci < ctx.clusters.length; ci++) {
    if (inFlowerGate(ctx.clusters[ci]!)) flowerGateClusters.push(ci);
  }
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride（=2）簇交叉双竖对列叶壳卡（宽轴 = 簇切向水平投影
    //    / 其水平垂直——任意水平方位至少一卡正面可读）；簇位/簇半径与 High 同源，
    //    半幅吞并簇半径 + 常态伸出代表域（LOW_SHELL_MARGIN 0.08——中大卡档的竖向
    //    居中锚定壳）；比例 = 1/aspect 域中值 1/2.25 同源派生；v 域 = 叶域
    //    [0.0, 2.97]（簇心代表对列叶卡——档间 SDF 同消费）+ **default 花面壳卡**
    //    （每个入选 L4 顶位簇 1 朵——花身份 Low 保留判例第四例：白花冠混相的
    //    远读承载位，模块头 LOD 节判据记档；花域 v∈[3.0,5.95] + 花面位姿 =
    //    High 花卡同派生源〔枝顶单生位 + 外向仰面，零 rng〕，宽 = 花卡宽域中值
    //    同源）──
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
      const half = cluster.radius + LOW_SHELL_MARGIN;
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend, cluster.center, h, half, LOW_SHELL_RATIO,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend, cluster.center, perp, half, LOW_SHELL_RATIO,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 1), LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw,
      );
      clusterLeaves[ci] = LOW_SHELL_CARDS_PER_CLUSTER;
      cardRhat.push(1, 1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
      // default 花面壳卡（花身份 Low 保留——每个入选末级顶位冠壳层簇 1 朵：枝顶
      // 单生位姿 = High 花卡同派生源，远读白花冠混相的承载位）
      if (isDefault && inFlowerGate(cluster)) {
        const placement = fascicleOf(ci).placements[0]!;
        const width = GARDENIA_FLOWER_CARD_W_MID; // 花卡宽域中值同源（Low 壳档）
        const len = width; // 近圆比中值 1.0
        const halfW = width / 2;
        const r0 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, -halfW);
        const r1 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, halfW);
        const t0 = r0.clone().addScaledVector(placement.l, len);
        const t1 = r1.clone().addScaledVector(placement.l, len);
        // 卡心横向锚 s_c 同式换源（Low 花面壳卡——High 花卡同派生源同锚定；原
        // shellCardRandOf 随机相位废止，T014.10R Step 2）
        const anchorS = placement.pos.dot(placement.w) / GARDENIA_FLOWER_CARD_W_MID;
        emitCardSpatial(
          cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, placement.axis,
          anchorS, true,
          FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw,
        );
        flowerCards++;
        clusterLeaves[ci]!++;
        cardRhat.push(1);
        flowerCardClusters.push(ci);
        flowerTiltDeg.push(placement.tiltDeg);
      }
    }
    leafCards = shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER;
  } else {
    // ── 簇内卡烘焙（双卡内容路由——preset 只进消费后映射，零新增 rng）：
    //    foliage = 全对列叶卡 ∥ default = 入门 L4 顶位簇候选末 1 位 → 枝顶单生
    //    花卡 + 其余全对列叶卡。尺寸域键控映射：对列叶卡 = profile
    //    leafWidth/leafAspect 域（0.04–0.08 × 1.9–2.6 对列革质中大卡）/ 花卡 =
    //    花卡宽 0.05–0.08 × 近圆比 0.9–1.1（同一 widthU/aspectU 抽样值的两域
    //    改写——消费数不变）──
    for (const card of bakedCards) {
      const cluster = ctx.clusters[card.clusterIndex]!;
      // 双卡内容路由（固定派生零 rng：末级 + 顶位 + 冠壳层门三重门 + 候选末 1 位
      // → 朵序 k）
      const flowerK = asFlowerCard(card, cluster);
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      if (flowerK !== null) {
        // ── 枝顶单生朵级花卡（v∈[3.0,5.95] 花域——**外向仰面卡**）：位置 =
        //    枝顶单生派生（簇心外移 + 短梗下移 + 单朵散布——「单朵生于枝顶、
        //    花梗长3-5毫米」FRPS/FOC 的零 rng 派生）；花面法线 = 外向基向 ×
        //    仰角 +30°–+55°（posHash 散列——外向仰面谱）；宽轴 = 环方位水平
        //    垂直、长轴 = 面内上向（v 根→尖沿之）、法线 = 宽×长合成（=
        //    花面外向仰法线——方案 A 位置投影重建前提，3b import
        //    GARDENIA_FLOWER_CARD_W_MID 归一）；u = 卡心横向锚 s_c（T014.10R
        //    Step 2）──
        const placement = fascicleOf(card.clusterIndex).placements[flowerK]!;
        const width = FLOWER_CARD_W_MIN + card.widthU * FLOWER_CARD_W_SPAN;
        const ratio = FLOWER_RATIO_MIN + card.aspectU * FLOWER_RATIO_SPAN;
        const len = width * ratio; // 近圆冠面（高脚碟狭圆筒冠管 + 6 裂旋转平展 + 长绿萼 + 黄柱头微露归 3b SDF）
        const halfW = width / 2;
        const r0 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, -halfW);
        const r1 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, halfW);
        const t0 = r0.clone().addScaledVector(placement.l, len);
        const t1 = r1.clone().addScaledVector(placement.l, len);
        // 卡心横向锚 s_c（T014.10R Step 2 语义升级：花卡 u 从逐卡随机相位换为
        // dot(卡心, 宽轴)/GARDENIA_FLOWER_CARD_W_MID——placement.w = 右手基水平宽轴
        // = normalize(cross(UP, 花面法线)) 逐位同向〔014.10 修复轮右手基 + Step 1 仲裁
        // dot=+1 ×14/14〕⇒ 材质 gardFSpread 重建的 s 在卡心处 = s_c 精确，SDF 朵位
        // 锚定卡 uv 中心；w 水平 ⇒ minY 贴地平移（纯 y 向）不改 dot 值。aLeafRand 与
        // uv.u 同源双消费随换（变奏 hash 源 + 风颤相位宿主——signed 实数，消费面均
        // hash 式安全）。
        const anchorS = placement.pos.dot(placement.w) / GARDENIA_FLOWER_CARD_W_MID;
        emitCardSpatial(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, placement.axis, anchorS, true, FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw);
        flowerCards++;
        clusterLeaves[card.clusterIndex]!++;
        cardRhat.push(card.rhat);
        flowerCardClusters.push(card.clusterIndex);
        flowerTiltDeg.push(placement.tiltDeg);
      } else {
        // ── 对列叶卡（v∈[0.0,2.97] 叶域——簇平面辐射正对 + 前倾 + 平展上举：
        //    卡根坐 r̂×簇半径位、卡尖沿 cardDir 放射外倾；全幅滚转已入 side）；
        //    卡宽 0.04–0.08 × 长宽比 1.9–2.6 = profile 契约域消费后映射
        //    （default 伴生叶与 foliage 对列叶同域零键控——两卡源叶冠同绿）；
        //    u = 卡内横向 0–1 空间坐标 ──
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
  if (!geometry) throw new Error('程序化资产 asset_shrub_gardenia 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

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
      })),
      clustersCulled: ctx.clustersCulled,
      clusterLeaves,
      clusterLeafMin: clusterLeaves.length > 0 ? Math.min(...clusterLeaves) : 0,
      clusterLeafMean:
        clusterLeaves.length > 0 ? clusterLeaves.reduce((s, n) => s + n, 0) / clusterLeaves.length : 0,
      clusterLeafMax: clusterLeaves.length > 0 ? Math.max(...clusterLeaves) : 0,
      cardRhat,
      flowerCardClusters,
      flowerGateClusters,
      flowerTiltDeg,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（3180 恒等）、组 1 = 卡组（三角 = (对列叶 + 花)
  // 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}
