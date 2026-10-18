/**
 * runtime/procedural/tree/camellia/camelliaGeometry —— 山茶（*Camellia
 * japonica* L.，山茶科 Theaceae 山茶属 subg. Camellia——常绿灌木或小乔木；
 * Spec @1.0 落盘 2026-10-13）CPU 几何生成器（T014.8 Step 3a，**灌木族第八
 * 成员 + 族内观花子域第四例 + 山茶科灌木首例〔第八科〕+ 冬春花轴首例 +
 * 常绿朵级大花首例 + 族内最大花档 + 定稿后第六纯消费成员 + 卡序 default
 * 盛花 ∥ foliage 纯消费第二例**）。方法承接三先例（014.8 派遣简报——
 * rhododendron 同构模板的数值/语言差分复制基座）：
 * - **rhododendronGeometry〔最近同构主参照〕**：多干基盘丛发射 4 级链骨架 +
 *   互生单叶列卡 + 三域卡组 v 域规范（单叶 [0,2.97] ∥ 花 [3.0,5.95] ∥ 皮
 *   [6.0,6.97]，阈值 3.0/6.0）+ 三档 LOD 发射计划 + **外冠壳路由门实现读
 *   （FLOWER_SHELL_Q=0.72——本例消费第二例）**：末级 L4 壳外带簇位挂花、
 *   冠内深位簇恒叶、实际叶幕包络投影花位（净空 + 环散布沿杜鹃法）+ Low
 *   花面壳保留（观花资产判例第四例——Low 双卡几何互异）；**本例改写**：
 *   顶生簇 → **贴枝近无梗挂点第三式**（"Flowers axillary or subterminal,
 *   solitary or paired, subsessile" FOC＝Bean's "stalkless"＝FRPS「无梗」
 *   三源直证——花骑枝侧贴生：朵人口 n ∈ {1,2}〔单生/成对二值工程分布，
 *   vs 杜鹃 {2..6} 簇生〕+ 花面法线沿枝切向外倾〔+30°–+55° 外向仰面带——3a 修复轮仰角外向化
 *   贴枝侧生大花面侧朝外，vs 杜鹃顶生外向仰面 +30°–+55°〕+ 近无梗微垂
 *   ≈0——挂点直接坐枝侧簇位）；
 * - **rosaGeometry〔朵级花卡宽单源 DAG 前例〕**：花卡宽域近 1:1 直取 +
 *   FLOWER_CARD_W_MID 单源导出（本例 CAMELLIA_FLOWER_CARD_W_MID = 0.08
 *   ——**族内最大花档**：真花径 6–10cm 近 1:1 映射）；
 * - **hibiscusGeometry〔互生单叶列卡 + M14 中大档对位先例〕**：黄金角互生
 *   螺旋单侧序列 + 单叶全幅滚转 [0,π) + K 按叶幅负调（viburnum K8 大叶
 *   对位——本例 K8 中大单叶）。
 *
 * ── 骨架语言（多干密圆冠常绿丛——4 级链族默认）──
 *   多干基盘丛发射骨架（euonymus 方法整体复制）：6 干 basalOriginRadius
 *   基盘圆域 → 方位均分 + clumpAsymmetry 抖动 + stemRank 势差 → stemLean
 *   6–13° **密圆冠谱**（hab1「dense rounded canopy」公园株多干密圆冠双问
 *   ——rhododendron 7–14° 开张谱之下微收一档；Unknown 分枝角 → 工程定档
 *   〔探针回调〕）+ stemCurve 0.30 外拱（密圆冠肩拱位）→ **首过渡 ts
 *   [0.18, 0.58, 1.0] 三挂点**（**3a 密度修复轮**——首挂点 0.18 近地面密丛
 *   段维持族谱系〔euonymus 0.14–0.18 近地面密丛 ↔ rhododendron 0.22 中低位
 *   ↔ rosa 0.30 中下位〕，**0.58 冠中补充分枝位**填干中段 y1.0–1.5 叶幕
 *   入口〔修复前双挂点下该带零簇位候选 = M14「长裸枝」根因——光栅并集
 *   60px vs 邻带 500–1200px〕，末位 1.0 延伸延续枝）
 *   → L1–L4 **4 级链**（childPlan 3/2/2/2 叉〔**首过渡 3 叉**——冠中加密〕；**childPlan 过渡索引 =
 *   level+1** 沿 nandina/hibiscus/rosa/rhododendron 修正位）→ 末两级
 *   （L3/L4）**中段簇位**（沿枝全枝散生读向：clusterInnerStartL3/L4 =
 *   0.36/0.42 中段带——山茶叶互生全枝散生〔vs 杜鹃枝端簇生 0.50/0.56〕；
 *   末位簇 = 枝端顶位〔近顶花位承接位〕）× K8 黄金角互生单叶列候选。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺
 *    ——族内同法第八例）──
 *   ① 骨架/干/枝/簇位/叶位/花位候选生成**全程不读 preset**——default（盛花
 *      疏花大朵）与 foliage（无花绿叶）两卡源逐位同流（同 seed 同骨架：皮组
 *      X/Z 逐位相等——测试锁；**皮面跨卡恒等 4572**——bark 不读 preset 的
 *      结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 8（结构计数类：槽间恒等**且
 *      卡源间恒等**——K 不进卡分源表 CAMELLIA_CARD_PRESETS = 恒等的结构性
 *      保证，schema 封闭无结构计数字段），每候选固定消费 **8 次**（互生方位
 *      抖动 φ 1 + 球面抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比
 *      抽样 1 + 卡随机 1）+ 通透 roll 每候选无条件 1 次（存活过滤在消费后
 *      ——存活率变化不改消费计数）；**方位公式零 rng**（φ_j = j×黄金角
 *      phaseStep + 抖动——互生螺旋是身份信号）；**贴枝花位派生零 rng**
 *      （朵人口 n ∈ {1,2} / 朵位环方位 / 外倾谱全为 posHash 确定性散列）
 *      ；**花位段 = 候选序末 n 位**（flowerBase = K−n：n=1 → {K−1=15} /
 *      n=2 → {14,15}——**末位 j=K−1=15 ⊂ Mid 掩码 j%3<1 集 {0,3,6,9,12,15}
 *      ⇒ 每入门簇 ≥1 朵 Mid 存活 = 花身份 Mid 延续的结构位**〔末位掩码
 *      安全位设计——同判例第五例；n=2 的次末位 14 ∉ 掩码集 = 末位子集
 *      非全量——n ∈ {1,2} 二值〕）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - foliage = 全存活卡 → **互生单叶卡**（v∈[0.0,2.97] 叶域；foliage
 *        恒零花卡——结构性保证）；
 *      - default = **末级 L4 冠壳外带门簇候选末位段 n 位路由**（「腋生或
 *        近顶，单生或成对，近无柄」FOC——贴枝位：每入门簇 n ∈ {1,2} 朵
 *        〔P(1)≈0.55 / P(2)≈0.45 工程二值分布〕；簇内候选序末 n 位
 *        起填 n 位 → **贴枝朵级大花卡** v∈[3.0,5.95] 花域；其余候选全部
 *        保留单叶卡〔盛花叶共存可辨——hab1 花覆外冠六至七成 + 叶共存，
 *        伴生叶零减载〕；
 *      ⇒ 同槽 default/foliage 两卡源 rng 消费次数逐位恒等（测试锁——六组合
 *      真流包裹闭包实测）；对账不变量：foliage.leafCards = default.leafCards
 *      + default.flowerCards（同存活集 + 路由零 rng 的守恒）；跨槽/跨 seed
 *      随保留簇数浮动（通透 roll 计数 = 候选数——家族机制）。
 *
 * ── 卡语言（1 卡 = 1 枝段互生叶列质量单元 + 1 卡 = 1 朵单瓣大花冠面）──
 *   互生单叶卡（1 卡 = 叶量质量单元〔互生列节位合并抽象〕——裁定 4
 *   hibiscus/rhododendron 单叶先例承接）：卡宽 = leafWidth 域 **0.03–0.05m**
 *   （真叶幅宽 2.5–6cm × 革质大叶单叶出面合并系数的配对推断带——中卡档）
 *   × 长宽比 **1.7–2.1**（真叶 5–10.5 ÷ 2.5–6cm 配对推断带中段——阔椭圆/
 *   椭圆纵长主形；卡长 0.051–0.105 ⊇ 真叶长轴主段〔**单叶卡 5–10.5cm
 *   长轴——中大卡档**〕）；卡朝向 = **水平放射外向 + 上举 0.30**（革质叶
 *   摊开受光读向）− r̂ 线性外拱垂 0.14（内位上举 → 外位平展微垂的自然梯度）
 *   + 球面抖动 0.16 + **单叶全幅滚转 [0,π)**（单叶自由扭转语言——全幅出面
 *   防止 z-fighting）；卡根朝簇心（根边 v=0 = 叶基）。卡内阔椭圆/椭圆轮廓 +
 *   **细锯齿 serrulate 齿语第四档载波** + 先端短渐尖 + 上面深绿光亮/下面
 *   淡绿二面性 + 革质高光低透归 3b SDF。
 *   贴枝朵级大花卡（1 卡 = 1 朵单瓣 6(±1) 瓣平展冠面——裁定 1 观花子域
 *   第四例；**族内最大花档**）：**外向仰面卡**（贴枝侧生大花面侧朝外的
 *   朝向位——**花面法线沿枝切向外倾**：法线基 = 挂点枝切向水平投影 + 冠
 *   径向偏置的确定性混合，仰角 +30°–+55° 外向仰面谱〔3a 修复轮仰角外向化——贴枝侧生大花面
 *   侧朝外——vs 杜鹃顶生外向仰面 +30°–+55° / rosa 外向微俯〕）；位置 =
 *   **贴枝簇位 + 实际叶幕包络投影**（簇心〔= 贴枝挂点位〕沿外向基推至
 *   实际叶幕包络面 + 净空〔max〔0.9×簇半径, 包络推出 cap 15cm〕——沿
 *   杜鹃校准终值法：花骑实际叶幕表面/微凸出，hab1「花覆外冠六至七成」〕）
 *   + 近无梗微垂 0.9–2.4mm（subsessile——近零梗的防贴面微垂）+ 朵位环散布
 *   半径 0.45–1.5cm〔单生/成对簇内错位——posHash 环方位〕）；卡宽 = 花卡
 *   宽域 **0.06–0.10m**（真花径 6–10cm **近 1:1——族内最大花档**：FOC
 *   "6-10 cm in diam." 种句 + Bean's "2½ to 4 in." 双源硬锚）× 近圆比
 *   0.9–1.1（单瓣平展冠面辐射对称）；单瓣 6(±1) 瓣 cos6θ 朵级 SDF + 苞萼
 *   两轮弱表达 + 蕊环连杯药黄点环归 3b（**几何只给卡位与 u 契约**——裁定
 *   1 朵级 SDF 结构归 3b 材质）；u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义
 *   升级——花木族花卡 u「逐卡相位」的观花族铺开〔gardenia Step 2 首例后直搬〕：
 *   s_c = dot(卡心, 右手基宽轴)/CAMELLIA_FLOWER_CARD_W_MID，3b SDF 朵位锚定
 *   卡 uv 中心〔单朵卡心锚定〕；**红轴重拉 = 本修复线重点复验产出**）。
 *
 * ── uv 契约（冻结接口 2——族内三域卡组规范第七→八数据点：域阈值 3.0 / 6.0
 *    承 pittosporum/viburnum/nandina/hibiscus/rosa/rhododendron 终态；两卡
 *    种 u 语义分域承载）──
 *   - **叶域 v ∈ [0.0, 2.97]**（卡根〔叶基〕0.0 → 卡尖 2.97，<3.0 守卫）：
 *     u = **卡内横向 0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1——014.1
 *     修复轮终态族契约，材质叶 SDF 卡心居中消费；**u 不当逐卡相位用**）；
 *     逐卡相位/变奏宿主 = aLeafRand；
 *   - **花域 v ∈ [3.0, 5.95]**（卡根〔冠面下缘〕3.0 → 卡尖〔冠面上缘〕
 *     5.95，<6.0 守卫）：u = **卡心横向锚 s_c**（候选 6 顶点同值——**T014.10R
 *     Step 3b-2 语义升级**：原「逐卡相位」〔花木族花/果卡契约〕换为卡心横向锚
 *     s_c = dot(卡心, 右手基宽轴)/CAMELLIA_FLOWER_CARD_W_MID〔gardenia Step 2
 *     首例演化的观花族铺开——**本资产红轴读数曾证伪为地面贴面像素（014.8），
 *     红轴重拉归本修复线复验**〕——3b SDF 朵位锚定卡 uv 中心〔单朵卡心
 *     锚定，平移不变位点阵折叠废止〕；宽轴 = normalize(cross(UP, 花面法线))
 *     逐位同向〔右手基修复——按本资产 fascicleOf 实际代码适配〕⇒ 方案 A
 *     横向重建在卡心处 = u 精确）；**u 为 signed 实数**（消费面 hash 式
 *     安全）；两卡种 u 语义分域双契约，材质按 v 域路由；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——族先例同法）：
 *     全网格 v 域身份标记单调可分（v<3 ⇔ 单叶卡 / 3≤v<6 ⇔ 花卡 / v≥6 ⇔
 *     皮），深度材质可纯 v 域路由，皮材质按归一弧长做**枝龄 v 域门控 v =
 *     6.0 + ageNorm·0.97 单调**（**两段弱色差谱第八式**：嫩端紫褐
 *     twigColor ↔ 老端灰褐-暗褐 oldStemColor——"current year branchlets
 *     purplish brown" FOC ↔ "grayish brown"/"dark brown, blackish
 *     lenticels" FOC+NC State 双源；**两段弱色差无中段**〔裁定 6〕；**段点
 *     阈值归 3b 定**，几何只保证 v 域单调可分；色值 import
 *     CAMELLIA_PRESET_COLOR_ANCHORS.twig/oldStem 单源禁手写〔冻结接口——
 *     色锚在 profile，几何侧零色值〕）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：同卡 6 顶点同值（组 1
 *     全卡真实值；皮组恒 0）——**单叶卡 ∈ [0,1)；花卡 = 卡心横向锚 s_c**
 *     （T014.10R Step 3b-2——signed 实数，与 uv.u 同值双消费〔锚定 + 变奏
 *     一源〕；深度材质花卡域守卫取 abs 判零〔皮组 ≡ 0 双守卫语义保持〕）；
 *     花色谱统计谱〔红主/玫红/粉/白——3b
 *     aLeafRand 消费〕同宿主）；aBend 卡内根→尖非降（根 0.12·hw / 尖
 *     0.52+0.44·hw——两卡种同公式同常数；**花卡面卡的顶点契约实值**〔分档
 *     在 3b 材质侧消费〕）；aSeed = 实例级个体相位（Runtime/D20.4 注入，
 *     几何零提供）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——camelliaShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 6 干 → 枝级展开 [6, 18, 36, 72, 144]（childPlan 3/2/2/2 叉〔**首过渡 3 叉**——冠中加密〕
 *   〔含末位 1.0 延伸延续枝〕——4 级链族默认 + **3a 修复轮首过渡冠中加密**）；
 *   簇位 = L3 72×3 + L4 144×3 = **648**（末两级挂簇——沿枝全枝散生读向中
 *   段带）；
 *   卡候选 = 648 × K(=16) = **10368**（双卡分源共用；K = 16 互生单叶列卡
 *   〔R2 密度修复轮 8→16 加密 + Mid 掩码 j%3<1 三分档——viburnum K8 大叶
 *   对位的加密档〕+ 花位段末 n 位 j=K−1 ⊂ Mid 掩码集的末位掩码安全位）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×5×2 + L1 18×5×4×2 + L2 36×4×3×2 +
 *   L3 72×3×2×2 + L4 144×3×2×2 = **4572**（槽间/卡源间恒等——拓扑结构性
 *   保证）；
 *   High 实面 = 皮 4572 + 通透存活卡 × 2（候选 10368 经通透 roll——slot-0
 *   存活 4300 卡 → **13172 = meta.triangleCount**；8 槽实测 10562–14810 ⊂
 *   灌木带 ≤ 20000——候选全存活的 roll 前上限非实面口径，带合规以基线
 *   JSON 全表实测锁）。
 *   实测快照（Step 3a 探针，规范种子 morphSeedOf——48 组合全表见
 *   camelliaLod 分件与基线 JSON 成员行；**探针数值逐位入基线后探针即删**）。
 *
 * ── LOD 三档（档位只改「发射」，不改骨架决策/rng 消费序——family 方法
 *    复制）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径（level
 *   为 Runtime 可选参数——不参与 shapeSlot/morphSeed/sourceKey 形态身份
 *   计算；档位缓存维度归 ProceduralSourceCache；Mid/Low 只在「发射」阶段
 *   降密度/降段数——被省略发射的站点/卡候选照常决策）：
 *   - High：全发射（缺省档；皮 4572）；卡组全量烘焙（foliage 全单叶卡 ∥
 *     default L4 冠壳外带门簇候选末位段 n 位 → 贴枝朵级大花卡）；
 *   - Mid：径向 6/5/4 原段 + 轴向站点隔 1 抽 1（弦近似）+ L3/L4 末梢管不
 *     发射（末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据；簇位/卡决策照常派生）
 *     + **卡掩码 j % 3 < 1（16 选 ~5.33 = 33%——R2 密度修复轮 2→3：K16 加密
 *     下 50% 掩码撞 Mid 带上限，1/3 掩码 Mid 实测 3322–4988 ⊂ 带结构性足量；
 *     入选 {0,3,6,9,12,15}〔**花位段末位 j=K−1=15 ⊆ 掩码集恒入选 = 每入门
 *     簇 ≥1 朵 Mid 存活的花身份 Mid 延续**——末位掩码安全位；euonymus 掩码
 *     回调先例第二例〕〕）+
 *     皮 1188（基盖 36 + 基干 216 + L1 360 + L2 576〔站点隔 1 抽 1〕——
 *     3a 修复轮 18 L1/36 L2 派生账）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1——皮 612）+ 冠 = High 簇
 *     位表驱动的**簇心代表壳卡**（**隔簇保留**〔**stride 3——3a 修复轮
 *     2→3：簇位 648 的 Low 壳账吸收**；壳半幅随簇域上探加大 0.105–0.14
 *     补偿间隔〕× 交叉双竖卡
 *     ——竖向居中锚定〔根边下移 half/2 不涨出 High bbox〕；半幅 = 簇半径
 *     + 0.05m 余量 + 宽轴比 = 1/aspect 域中值 1/1.9 同源派生）+ **花身份
 *     Low 保留（观花资产判例第四例）**：default 卡源对入门 L4 冠壳外带簇
 *     隔 2 取 1（stride 3）发射**朵级花面壳卡**（花域 v∈[3.0,5.95]——花面
 *     几何与 High 花卡同派生函数〔贴枝位 + 外向仰面，零 rng〕，宽 = 花卡
 *     宽域中值同源）——**保留判据**：观花资产身份轴 = 远读花色冠混相
 *     （Spec §7 远距「深绿密革质圆冠 + 红花大点满布」——大花点 @Low 观距
 *     朵级近亚像素但花色冠混相仍为远读身份位，花域壳卡经 3b 花色谱 SDF
 *     承载冠面花色点彩；本资产 default/foliage 叶冠同绿，花色冠混相无叶
 *     色承载位 ⇒ 花域壳卡为唯一承载位——hibiscus/rosa/rhododendron 判例
 *     承接）⇒ **Low 双卡几何互异（花域壳卡人口差——presetSplitsGeometry
 *     的 Low 侧语义）**；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定
 *   次数（每簇 2 次 + 每候选 8 次——方位公式/贴枝花位派生/朵位环方位/外倾
 *   谱/壳卡身份为零 rng 确定性函数），被簇级距离抑制丢弃的簇位足额消费后
 *   丢弃；通透 roll 每候选无条件 1 次——任何条件跳过都禁止（档间同理：
 *   Mid/Low 的发射省略不省略消费；双卡同理：preset 只改消费后映射，不改
 *   消费次数）。**探针闭包教训（011.3 ③）**：rng 消费计数必须用包裹 rng
 *   闭包实测，不得事后重建流复算——消费次数以测试锁定快照为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17
 *      所有权随调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；
 *      不修改 camelliaShapeProfile（参数面缺陷回传主代理裁决——Step 3a
 *      纪律；涌现值偏差归 3c/Step 4 视觉校准轮回传主代理）；**零 GLSL
 *      字符串**（材质/深度材质 GLSL 归 3b——几何侧 customDepthMaterial
 *      只透传引用〔资产入口〕）；果不建模（裁定 5——蒴果 2.5–4.5cm 无观果
 *      权威句 + @M14 亚像素）、无 autumn/winter 卡（裁定 7——常绿记档归
 *      meta）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CAMELLIA_SLOT0_PROFILE } from './camelliaShapeProfile';
import type { CamelliaCardPresetId } from './camelliaShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, distToSegmentSq, posHash, segOf, thinStations, shellCardRandOf } from '../shared/treeGeometryMath';
import type { ChannelSeg } from '../shared/treeGeometryMath';
import { emitBarkDomainTube, emitBarkDomainBaseCap } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡内容路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  default/foliage 两卡源的尺寸域映射（单叶 ∥ 花）在烘焙阶段键控（双卡 rng 恒等
 *  设计③：同一 u 值域改写——widthU → 单叶卡宽/花卡宽、aspectU → 单叶长宽比/花近
 *  圆比） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 单叶卡根→尖方向（水平放射外向 + 上举——互生单叶列；花卡不消费此朝向〔外倾
   *  外向仰面另有贴枝花位派生〕但照常消费其 rng） */
  cardDir: THREE.Vector3;
  /** 单叶卡宽轴（全幅滚转后） */
  side: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：单叶卡 → leafWidth 域 / 花卡 → 花卡宽域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（单叶卡 aspect 域 / 花卡近圆比域——两卡种都消费此值
   *  〔花冠面逐卡微变幅〕） */
  aspectU: number;
  /** 逐卡相位/变奏（aLeafRand 宿主；花卡 uv.u 同值双消费 + 花色谱统计谱宿主） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..K−1（K=16）：Mid 掩码 j%3<1 位 + **花位段 = 末 n 位**
   *  （flowerBase = K−n，n ∈ {1,2}——default 贴枝大花卡的固定派生位段，零 rng；
   *  末位 j=K−1=15 ⊂ Mid 掩码集 {0,3,6,9,12,15} = 每入门簇 ≥1 朵 Mid 存活的
   *  结构位） */
  emitOrdinal: number;
}

/** 叶簇记录（多干丛发射骨架的中段簇位——canopy 远景代理收割兼容面）：挂点 +
 *  簇心（= 挂点位，贴枝语义——**花骑枝侧贴生的挂点基**）+ 簇方向（挂点枝切向
 *  ——**花面外倾方位基**）+ 半径 + 顶位标记（spread=1 生成位——近顶花位承接） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——枝端顶位；近顶生花位承接标记，「近顶 subterminal」FOC
   *  读向的位相侧，零 rng 固定派生） */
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
  levelBranches: number[]; // [基干, L1, L2, L3, L4] = [6, 18, 36, 72, 144]
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  l1AttachYs: number[]; // L1 挂点 Y（近地面密丛段断言面——首过渡 ts 0.18 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（**两卡种分项**——测试与预算锁定消费） */
export interface CamelliaGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 单叶卡账目（组 1——v∈[0.0,2.97] 叶域；2 tri/卡；default = 花路由后余量
     *  单叶卡〔盛花叶共存伴生叶零减载〕；Low 壳卡归账同口径〔壳卡 = 簇心代表
     *  单叶卡〕） */
    leafCards: number;
    leafTriangles: number;
    /** 花卡账目（组 1——v∈[3.0,5.95] 花域；2 tri/卡；foliage 恒 0〔结构性
     *  保证〕；Low default = 花面壳卡人口〔花身份 Low 保留〕） */
    flowerCards: number;
    flowerTriangles: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: CamelliaCardPresetId;
    /** 通透账目：候选数与规则剔卡数（natural 密度场〔含地板〕——恒 natural 包络） */
    cardCandidates: number;
    channelRejects: number;
    gradientRejects: number;
    /** 多干骨架账目：干记录（基盘起源/倾角/干长/干径）+ 逐级枝数与平均起径
     *  （[基干, L1, L2, L3, L4] = [6,12,24,48,96]）+ L1 挂点 Y（近地面密丛段
     *  断言面） */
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
    /** 叶簇账目（canopy 收割兼容扁平形态 + 顶位标记 tip——近顶花位承接面） */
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
    /** 逐簇烘焙卡数（索引对齐 clusters——单叶 + 花两卡种合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两卡种合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐花卡所属簇索引（对齐花卡烘焙序——**末级 L4 冠壳外带门簇挂点断言**的
     *  消费面：花卡挂 L4 壳外带簇〔贴枝位〕） */
    flowerCardClusters: number[];
    /** 逐花卡仰角（度，自水平向上——外向仰面实测账；设计带 [30, 55]：贴枝侧生
     *  大花面沿枝切向外倾的确定性散列派生，零 rng） */
    flowerTiltDeg: number[];
  };
}

// ── 山茶骨架姿态常量（euonymus/pittosporum/viburnum/nandina/hibiscus/rosa/
//    rhododendron 整体复制——结构常数：槽间恒等） ──

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.55 / 下垂 ×t×0.18
 *  ——「密圆冠肩拱」的确定性零 rng 漂移；与 levels.arch 枝级外拱两段共构密
 *  圆冠拱语言） */
const STEM_ARCH_OUT = 0.55;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30
 *  ——L1 0.15 斜出 → L4 0.27 末级外拱〔「密圆冠收缘外拱」的枝级梯度——
 *  rhododendron 同构〕） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**0.70 = 沿 rhododendron 4 级链定档**
 *  〔族值：rosa 0.66 / hibiscus 0.74 / rhododendron 0.70——本例 4 级链 +
 *  密圆冠谱（stemLean 6–13° + curve 0.30）垂直折损同档；探针实测 slot-0
 *  涌现 ⊂ 锚 2.5 ±10% 宽带，越带即回调记档归 3c〕） */
const STEM_RISE_BOOST = 0.7;

/** 干基半径域（比例——×树高）：2.5m 档多干细干 Ø 1.2–2.6cm（「干细光滑」
 *  hab2 照片判读 + 多干密圆冠干径带的工程干径档——vs rosa 中细干 1.0–1.9cm
 *  偏粗一档 / rhododendron 0.84–1.68 偏粗两档〔体量放大同比〕；DBH
 *  Unknown——工程设定；rank 起径乘子另乘；slot-5 大体量 3.45m 档 Ø 1.7–
 *  3.5cm——干径随树高同比） */
const STEM_BASE_R_MIN = 0.0024;
const STEM_BASE_R_SPAN = 0.0028;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——**4 级链全消费**：L1 0.32 上冠长枝
 *  + L2 0.44 + L3 0.58 + L4 0.62 末级枝端梢渐次延长〔沿枝全枝散生簇位列的
 *  长度源〕；挂簇枝长 cap 的长度源） */
const LEVEL_LENGTH_RATIO = [0.32, 0.44, 0.58, 0.62] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.66, 0.7] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——延伸链上段的微上举） */
const TIP_EXTEND_LIFT = 0.08;
/** 侧枝方向水平/上举混合（密圆冠多干丛的枝级侧：水平分量 **0.50**〔族默认
 *  0.8 的密圆冠收档——rosa 0.58 / rhododendron 0.50 同向收；密圆冠等宽 +
 *  枝上伸的折衷〕× 上举 0.36–0.64〔枝梢上举——乔木形枝上伸读向〕；与
 *  stemLean/stemCurve 共构物理冠幅） */
const CHILD_H_MIX = 0.5;
const CHILD_UP_MIN = 0.36;
const CHILD_UP_SPAN = 0.28;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域
 *  下段生效；本种 0.48 中位 = 常绿密圆冠下段带的密度场侧） */
const DENSITY_FLOOR_BAND = 0.35;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——通透
 *  带读向集中干基，裙幅段释放；族先例终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 互生单叶列卡语言常量（hibiscus/rhododendron 单叶先例承接——冻结接口的
//    几何实现位；数值真相源 = profile 导出〔leafWidth/leafAspect 域〕+ 本节
//    姿态常量） ──

/** 黄金角互生螺旋方位抖动 ±0.35 rad（≈±20°——互生螺旋可读优先的中档抖动；
 *  方位公式本身零 rng——互生螺旋是身份信号〔单侧序列无对生镜像对〕） */
const ALTERNATE_JITTER = 0.35;
/** 簇形球面抖动幅度（单叶列自然不齐 + 竖向错位防 z-fighting——单叶全幅滚转的
 *  机制配额） */
const FOLIAGE_WOBBLE = 0.16;
/** 单叶面上举分量（卡尖沿水平放射向的竖向偏置基——革质叶摊开受光读向）+
 *  外拱垂（r̂ 线性增长的下垂项：内位上举 0.30 → 外位 r̂=1 净 0.16 上举
 *  〔平展微垂梯度——革质大叶摊开的自然统计面〕；确定性零 rng〔r̂ 已抽样值
 *  复用〕） */
const LEAF_PLANE_LIFT = 0.3;
const LEAF_ARCH_DROOP = 0.14;
/** 卡根水平外伸 cap（米）：卡根水平外伸 r̂×簇半径 的钳制上限（中卡档
 *  0.03–0.05 宽 × 1.7–2.1 长宽比 → 卡长 0.051–0.105——外伸 ≤ 簇半径×~1
 *  的节位放射位；**3a 密度修复轮 0.07→0.09**：簇半径域上探 0.055–0.09 后
 *  旧 cap 把外位卡收束回 0.07 反制摊开——0.09 = 新簇域上界 + 0 不再常钳
 *  〔外位卡随簇壳摊开——M14 冠盒填充主杠杆之一〕；确定性后映射零 rng
 *  ——簇记录 radius 不动〔簇级抑制/通透判定几何不变 ⇒ 计数结构性不动〕，
 *  仅烘焙卡位收束） */
const LEAF_OUTREACH_CAP = 0.09;
/** 簇内壳偏置抽样常量（r̂ 抽取公式 mix(1−bias, 1, rng^γ) 的宽域平摊——family 直承） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

// ── 贴枝朵级大花卡语言常量（冻结接口 1 的几何实现位——观花子域第四例；数值
//    依据 Spec §花账目：花径 6–10cm 近 1:1〔族内最大花档——朵级已是质量
//    单元〕+ "Flowers axillary or subterminal, solitary or paired,
//    subsessile" FOC＝Bean's "stalkless"＝FRPS「无梗」三源直证） ──

/** 花卡宽域（米）：真花径 **6–10cm**（"Flowers axillary or subterminal,
 *  solitary or paired, 6-10 cm in diam., subsessile" FOC 种句 ＝ Bean's
 *  "2½ to 4 in. across" ≈ 6.4–10cm 双源硬锚）**近 1:1 映射**（朵级已是
 *  质量单元——**族内最大花档**；单瓣 6(±1) 瓣 cos6θ + 苞萼两轮 + 蕊环连杯
 *  归 3b SDF）。**冻结接口 2 派生源——卡宽域 0.06–0.10 单域直取中值
 *  0.08（CAMELLIA_FLOWER_CARD_W_MID，沿 rosa/hibiscus/rhododendron DAG）** */
const FLOWER_CARD_W_MIN = 0.06;
const FLOWER_CARD_W_SPAN = 0.04; // → 0.10（真花径上界）
/** 花冠面近圆比域（单瓣平展冠面的逐卡微变幅——朵级统计面近方卡；vs 单叶卡
 *  aspect 1.7–2.1 纵长的域差分） */
const FLOWER_RATIO_MIN = 0.9;
const FLOWER_RATIO_SPAN = 0.2; // → 1.1
/** 花面仰角域（度，自水平向上——**外向仰面化**）：贴枝侧生大花面沿枝切向
 *  外倾的工程带 **+30°–+55°**（**3a 密度修复轮定档——014.7 杜鹃仰角外向化
 *  +30°–+55° 校准终值带直接消费**：修复前 +5°–+25° 微仰带在 M14 el8 观轴
 *  下花面近掠射〔投影效率 ~22% + 前叶遮挡 → 74 朵理论 8.5px/朵 实测 ~1px
 *  /朵、被吃 ~88%〕；+30°–+55° 使花面对常见仰角观轴近正面〔投影效率
 *  ~85–99%〕——花面外倾身份保持〔法线基仍 = 枝切向外倾 + 冠径向偏置的
 *  确定性混合〕，仰角带上移 = 贴枝大花「面向观者开放」的朵级可辨位；vs
 *  rosa 外向微俯 8°–35°〔细长花梗下垂〕。@M14 远读大花点 + 近帧 2–3m 朵级
 *  全辨；posHash 确定性散列逐卡派生，零 rng） */
const FLOWER_TILT_MIN_DEG = 8; // R2 修复轮 30→8：外倾主导微仰带〔8°–35°〕——平视/近帧视线投影因子 ≥0.96
const FLOWER_TILT_SPAN_DEG = 27; // R2：仰角带 8°–35°（外倾基向不变——花面侧朝外 + 微仰）
/** 贴枝花位派生常量（**外冠化——沿杜鹃校准终值法**）：花位 = **实际叶幕包络
 *  投影**（花位水平半径 = max〔簇位半径 + 0.9×簇半径，**该高度该方位实际叶
 *  幕径向包络 + 净空 0.8cm**——逐高度桶 × 方位扇双维取幸存卡四角最大水平
 *  半径插值〕；花骑实际叶幕表面/微凸出，「花覆外冠六至七成」hab1 读向——
 *  大花卡半幅 3–5cm 自带外伸，包络投影只保证花心不被叶幕吞没；推出 cap
 *  15cm——q 门保证簇位已在壳外带）+ 近无梗微垂（subsessile——0.9–2.4mm
 *  防贴面微垂〔vs 杜鹃花梗 0.8cm 下移 0.36–1.08cm〕）+ 朵位环散布半径
 *  0.45–1.5cm（单生/成对簇内错位——成对大花邻接不共位的近距散布）。 */
const FLOWER_AXIL_OUT = 0.9;
/** 实际叶幕包络净空（米——花位中心目标 = 〔y×方位〕扇区包络半径 + 此净空：
 *  花心清空**本扇区**叶幕极值〔沿杜鹃第四轮实测教训：一维高度包络不足，
 *  浅降视线斜穿邻扇外伸叶卡〕；净空 0.8cm + 环散布 0.015 + 大花卡半对角
 *  ~4–5.7cm ⇒ bbox 增量 ≤ ~7cm/侧——w/h 族带 [0.74,1.22] 与本资产配置谱
 *  上界 1.12 的余量内〔密圆冠主锚 1.00 预留〕） */
const FLOWER_ENVELOPE_CLEAR = 0.008;
/** 包络推出 cap（米——深位簇的推出上限；q 门收到壳外带后实际触发面小） */
const FLOWER_ENVELOPE_PUSH_CAP = 0.15;
/** 包络高度桶数（topY 等分——桶内取幸存卡四角最大水平半径，桶间线性插值） */
const FLOWER_ENVELOPE_BUCKETS = 14;
/** 包络方位扇数（水平圆等分——扇内取极值 + 邻扇平滑；浅降视线的斜穿扇补偿） */
const FLOWER_ENVELOPE_SECTORS = 16;
/** 外向基向的冠径向偏置（挂点枝切向 → 冠径向加权的确定性混合——**花面法线
 *  沿枝切向外倾**的基向侧；零 rng） */
const FLOWER_CROWN_RADIAL_BIAS = 0.5;
/** 近无梗微垂（米——subsessile 贴枝读向的防贴面微垂上界；逐朵 0.3–0.8 变幅） */
const FLOWER_HANG = 0.003;
/** 朵位环散布半径（米——单生/成对簇内错位；逐朵 0.3–1.0 变幅） */
const FLOWER_SPREAD_R = 0.015;
/** **冠壳层路由门（q ≥ 此值的末两级 L3+L4 簇位入花路由）——外冠壳路由门消费第二
 *  例**（沿 rhododendron 3c 像素量化校准终值 0.72 实现读）：末级 L4 簇位
 *  的冠壳外带子集皆可挂花（腋生/近顶语义 = 末级枝侧/枝顶的外冠带位——hab1
 *  「花覆外冠六至七成」）；**冠内深位簇恒叶**（包络 cap 15cm 内推不达面 →
 *  纯隐面三角）；**末两级 L3+L4 皆入门**（R2 观花身份强化：L3 冠壳门开后
 *  花人口带上探——Lod 分件花卡带 [85,195] 实测 89–185 的门源）。路由仍是
 *  消费后映射——零新增 rng，六组合恒等不破。 */
const FLOWER_SHELL_Q = 0.72;
/** 成对判定阈（朵人口 n ∈ {1,2}——「solitary or paired」FOC 单生/成对二值
 *  工程分布：P(1)≈0.55 单生主档 / P(2)≈0.45 成对〔配比 Unknown → 工程
 *  二值分布记档〕；零 rng 确定性派生） */
const FASCICLE_PAIRED_THRESHOLD = 0.55;
/** 花面方位判定盐（近铅垂簇切向的确定性回退方位——posHash 分通道） */
const FLOWER_AXIS_SALT = 7.1;
/** 花面仰角判定盐（与方位盐/朵人口盐/散布盐错开） */
const FLOWER_TILT_SALT = 13.3;
/** 朵人口判定盐（每入门 L4 冠壳外带簇一次派生） */
const FASCICLE_SALT = 17.9;
/** 朵位环散布判定盐（每朵两个通道：环方位 + 环半径） */
const FLOWER_SPREAD_SALT = 23.7;

/**
 * 花卡宽域中值（**冻结导出——材质横向归一分母单源**，Step 3a/3b 冻结接口）：
 * = (花卡宽下限 + 上限) / 2 = (0.06 + 0.10) / 2 = **0.08**（单域直取中值——
 * 沿 rosa ROSA_FLOWER_CARD_W_MID / hibiscus / rhododendron 同型 DAG：单源
 * = 本文件两域常量；派生非双写；**族内最大花档**）；3b 方案 A 横向重建
 * s = dot(position, normalize(cross(UP, 花面法线))) / 本值 的归一分母
 * import 消费（pittosporum / viburnum / nandina / hibiscus / rosa /
 * rhododendron 同型第七例：单源在几何，禁双写禁硬编码）。
 */
export const CAMELLIA_FLOWER_CARD_W_MID = (FLOWER_CARD_W_MIN + (FLOWER_CARD_W_MIN + FLOWER_CARD_W_SPAN)) / 2;

/** 冠壳层路由门导出（**冻结常量——测试消费单源**：末级 L4 簇位 q ≥ 此值入花
 *  路由；沿 rhododendron 校准终值 0.72——外冠壳路由门消费第二例，见
 *  FLOWER_SHELL_Q 注释） */
export const CAMELLIA_FLOWER_SHELL_Q = FLOWER_SHELL_Q;

// ── uv 域常量（冻结接口 2——族内三域卡组规范第七→八数据点：阈值 3.0 / 6.0 承
//    pittosporum/viburnum/nandina/hibiscus/rosa/rhododendron 终态）──

/** 叶域 uv 常量（三域之一：叶域 v ∈ [0.0, 2.97]）：卡根（叶基）0.0 → 卡尖
 *  2.97（<3.0 守卫——与花域 v ≥ 3.0 严格隔离）；**u = 卡内横向 0–1 空间
 *  坐标**（r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质叶
 *  SDF 卡心居中消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 花域 uv 常量（三域之二：花域 v ∈ [3.0, 5.95]）：卡根（冠面下缘）3.0 → 卡尖
 *  （冠面上缘）5.95（<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 卡心横向锚
 *  s_c**（候选 6 顶点同值——T014.10R Step 3b-2 语义升级：原逐卡相位换为
 *  dot(卡心, 右手基宽轴)/CAMELLIA_FLOWER_CARD_W_MID；3b SDF 朵位锚定卡 uv
 *  中心〔卡心 v = 4.475〕——与单叶卡 u 分立双契约） */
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
  /** 簇内卡发射掩码（每簇 K=16 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙
   *  ——Mid 掩码 j%3<1〔16 选 ~5.33 = 33%——**R2 密度修复轮 2→3**：K16 加密下
   *  50% 掩码撞 Mid 带上限〔(5000−1188)/2 = 1906 卡 < 3970×0.5〕，1/3 掩码 =
   *  ~1323 卡 → Mid ≈ 3834 ⊂ [2500,5000]；**花位段末 n 位 {K−2..K−1} ⊇
   *  j = K−1 = 15 ⊂ 掩码集 {0,3,6,9,12,15} 恒入选 = 每入门簇 ≥1 朵 Mid 存活的
   *  花身份 Mid 延续**——末位掩码安全位；euonymus Mid 掩码回调先例第二例〕；
   *  候选生成/通透过滤/花位路由/rng 消费对全候选照常，掩码只在烘焙阶段生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/路由照常），隔 stride 簇发射簇心代表
   *  壳卡（交叉双竖卡——叶域）+ default 花身份保留位（每个入选 L4 冠壳外带门簇
   *  发射花面壳卡——花域） */
  shellCards: boolean;
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算锁定见
 * ../assets/asset_shrub_camellia.asset〔收尾 Step 交付〕；48 组合全表锁见
 * camelliaLod 分件与基线 JSON 成员行）：
 * - High 皮 4572（拓扑恒等不动：基盖 36 + 基干 360 + L1 720 + L2 864 + L3 864
 *   + L4 1728）；Mid 皮 1188 = 基盖 36 + 基干 216 + L1 360 + L2 576（径向原段
 *   + 站点隔 1 抽 1 + L3/L4 末梢不发射〔末梢 Ø ≈ 2–4mm Mid 观距亚像素——族
 *   判据〕）；Low 皮 612 = 基盖 36 + 基干 216 + L1 360（基干 + L1 极简管——
 *   族「基干 + L1」Low 骨架位）。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 3 < 1——16 选 ~5.33 = 33%，R2 密度
 *   修复轮 2→3〔K16 加密下 50% 掩码撞 Mid 带上限〕；花位段末位 j=K−1=15 ⊂
 *   掩码集 {0,3,6,9,12,15} ⇒ 每入门簇 ≥1 朵 Mid 存活）。
 * - Low 卡 = **隔簇叶壳**（stride 3——3a 修复轮吸收簇位 648）+ **default 花面壳卡**（每个入选 L4 冠壳
 *   外带门簇 1 朵——花身份 Low 保留判例第四例：观花资产远读花色冠混相经花域
 *   壳卡承载〔Spec §7 远距「深绿密革质圆冠 + 红花大点满布」——default/
 *   foliage 叶冠同绿，花色冠混相无叶色承载位 ⇒ 花域壳卡为唯一承载位〕；人口
 *   ≈ High 花卡簇基 1/2 ⇒ **Low 双卡几何互异**〔花域壳卡人口差——
 *   presetSplitsGeometry 的 Low 侧语义〕；壳卡零 rng ⇒ Low 双卡 rng 消费仍
 *   逐位恒等）。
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
    // Ø ≈ 2–4mm Mid 观距亚像素；簇位/卡决策照常派生）+ 卡掩码 j%3<1（16 选
    // ~5.33 = 33%——R2 密度修复轮 2→3：K16 加密下 50% 掩码撞 Mid 带上限；
    // 花位段末位 j=K−1=15 ⊂ 掩码集恒入选 = 贴枝大花身份 Mid 延续）
    return {
      radial: [6, 5, 4, 3, 3],
      stationStep: [2, 2, 2, 2, 2],
      emitTube: [true, true, true, false, false],
      cardEmitEvery: 3,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  // Low：基干 + L1 极简管（径向 6/5——近距剪影圆度档；皮 612；L2–L4 不发射
  // 〔递归照常走完消费 rng/派生簇位与卡候选〕）；冠层转壳卡模式——隔簇
  // （**stride 3**——3a 修复轮 2→3：首过渡三挂点下簇位 648 的 Low 壳账
  // 吸收〔stride 2 时 Low 总面 ~1840 越带 1600；stride 3 ≈ 1430 ⊂ 带，且壳
  // 半幅随簇域上探加大〔0.105–0.14〕补偿间隔加密〕）发射叶域交叉双竖壳卡
  // + default 每个入选 L4 冠壳外带门簇发射花面壳卡（花身份保留判例第四例）
  return {
    radial: [6, 5, 4, 3, 3],
    stationStep: [2, 2, 2, 2, 2],
    emitTube: [true, true, false, false, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
    shellStride: 3,
  };
}

/** Low 叶壳卡半幅余量（米）：互生单叶中大卡自簇心的常态伸出 ≈ r̂×簇半径 +
 *  卡半宽（0.03–0.05 宽 × 1.7–2.1 长宽比——中大卡档）——**3a 修复轮
 *  0.05→0.035**：簇半径域上探 0.055–0.09 后旧余量使外位簇壳卡涨出 High
 *  bbox（slot-1 直立窄端实测越界）——0.035 = 卡半宽上界代表域（壳吞并
 *  簇半径 + 半宽伸出；**竖向居中锚定**下壳卡不涨出 High bbox，极值叶尖仍
 *  由 High 决定冠包络——Low 不涨出） */
const LOW_SHELL_MARGIN = 0.035;
/** Low 每入选簇叶壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 叶壳卡宽轴比 = 1/aspect 域中值（同源派生——aspect 域 [1.7, 2.1] 单源，壳卡
 *  与烘焙卡比例同源，档间剪影语义一致；族先例同法） */
const LOW_SHELL_RATIO = 1 / ((1.7 + 2.1) / 2);

// ── 卡发射（组 1——单叶卡 v∈[0.0,2.97] / 花卡 v∈[3.0,5.95]；两卡种同
//    emitCardSpatial 顶点流，u 语义按卡种分域：单叶 = 横向 0–1 空间坐标 / 花 =
//    逐卡相位） ──

/**
 * 贴枝花位派生（**零 rng 确定性函数**——rosa/rhododendron 「方位公式零 rng」
 * 纪律的贴枝版；High 烘焙卡与 Low 花面壳卡同派生源——档间花位一致）：
 * - 朵人口 n ∈ {1,2}（"solitary or paired" FOC 单生/成对——P(1)≈0.55 /
 *   P(2)≈0.45 工程二值分布〔配比 Unknown 记档〕）；
 * - **外倾基向（花面法线沿枝切向外倾）**：挂点枝切向水平投影 + 冠径向偏置
 *   0.5 的确定性混合（贴枝侧生花面沿枝切向侧朝外的基向侧；近铅垂回退
 *   posHash 方位盐）；
 * - 每朵位置 = 簇心〔贴枝挂点位〕**实际叶幕包络投影**〔花位水平半径 =
 *   max〔簇位半径 + 0.9×簇半径，该高度该方位实际叶幕包络 + 净空 0.8cm——
 *   沿杜鹃校准终值法：双维扇区包络 + 桶间插值，花骑实际叶幕表面/微凸出；
 *   推出 cap 15cm〕〕+ 近无梗微垂 0.9–2.4mm（subsessile 防贴面微垂）+
 *   朵位环散布半径 0.45–1.5cm（单生/成对簇内错位——环方位 posHash）；
 * - 每朵朝向 = **外倾主导**（外倾基向 + 环方位 0.25 弱变幅——贴枝冠面侧朝
 *   外读向）× **仰角 +30°–+55°**（外向仰面谱——花面法线 = 方位×cos(tilt)
 *   + UP×sin(tilt)）。
 * 返回逐朵 { pos, w, l, axis, tiltDeg }（k = 0…n−1——候选 j ≥ K−2 位段起填
 * 的消费面）。
 */
function flowerFascicleOf(
  cluster: {
    cx: number; cy: number; cz: number; radius: number;
    dirX: number; dirY: number; dirZ: number;
    /** 该高度该方位的实际叶幕径向包络 + 净空（花位投影目标面——build 从
     * 幸存卡逐高度桶 × 方位扇实测派生后传入；与 crownR 解析壳不同源） */
    envelopeR: number;
  },
  saltShift: number,
): {
  count: number;
  placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; tiltDeg: number }[];
} {
  const { cx, cy, cz } = cluster;
  // 朵人口（零 rng——每入门簇一次派生；单生/成对二值分布）
  const pop = posHash(cx, cy, cz, FASCICLE_SALT + saltShift);
  const count = pop >= FASCICLE_PAIRED_THRESHOLD ? 2 : 1;
  // 外倾基向（花面法线沿枝切向外倾）：挂点枝切向水平投影 + 冠径向偏置
  // （近铅垂/近轴回退 posHash 方位盐）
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
  // 贴枝花位基位 = **实际叶幕包络投影**（沿杜鹃校准终值法）：花位水平半径
  // 目标 = 该高度该方位包络 + 净空（build 双维扇区实测——花骑实际叶幕表面/
  // 微凸出，大花卡半幅自带外伸）；推出量 = 簇位→包络面的距离差（cap
  // FLOWER_ENVELOPE_PUSH_CAP），下限 0.9×簇半径（已出包络簇的常态外移——
  // 花微凸出叶幕表面）。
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
  for (let k = 0; k < count; k++) {
    // 朵位环方位 + 环半径（零 rng——每朵两通道散列）
    const ringAz = posHash(cx, cy, cz, FLOWER_SPREAD_SALT + k * 1.31 + saltShift) * Math.PI * 2;
    const ringR = FLOWER_SPREAD_R * (0.3 + 0.7 * posHash(cx, cy, cz, FLOWER_SPREAD_SALT + 40.7 + k * 1.13 + saltShift));
    const ringDir = new THREE.Vector3(Math.cos(ringAz), 0, Math.sin(ringAz));
    // 花位 = 贴枝基位 + 环散布 + 近无梗微垂（subsessile——防贴面微垂，逐朵变幅）
    const hang = FLOWER_HANG * (0.3 + 0.5 * posHash(cx, cy, cz, FLOWER_TILT_SALT + 31.3 + k * 0.59 + saltShift));
    const pos = fascicleBase.clone().addScaledVector(ringDir, ringR).addScaledVector(UP, -hang);
    // 花面朝向：**外倾主导**（外倾基向 + 环方位 0.25 弱变幅——贴枝冠面侧朝外
    // 读向）× 仰角 +30°–+55°（外向仰面谱——贴枝侧生大花面沿枝切向外倾）
    const tiltDeg = FLOWER_TILT_MIN_DEG + posHash(cx, cy, cz, FLOWER_TILT_SALT + k * 0.87 + saltShift) * FLOWER_TILT_SPAN_DEG;
    const tilt = THREE.MathUtils.degToRad(tiltDeg);
    const facing = outward.clone().addScaledVector(ringDir, 0.25).normalize();
    const axis = facing
      .clone()
      .multiplyScalar(Math.cos(tilt))
      .addScaledVector(UP, Math.sin(tilt))
      .normalize();
    const w = new THREE.Vector3(facing.z, 0, -facing.x).normalize(); // 面内水平宽轴（T014.10R Step 3b-2 右手基：宽轴镜像 = normalize(cross(UP, axis)) 同向〔重建轴逐位同向〕，w×l = axis 绕向 winding·normal −1→+1——gardenia 014.10 修复轮 2 同式；014.8 修复史记档：本资产 fascicleOf 挂点派生〔fascicleOf 簇环派生非 gardenia terminalFlowerOf〕——右手基按本资产实际代码适配）
    const l = axis.clone().cross(w).normalize(); // 面内上向长轴（axis×w = 旧 w×axis ⇒ l 方向逐位不变，v 根→尖语义保持）
    placements.push({ pos, w, l, axis, tiltDeg });
  }
  return { count, placements };
}

/**
 * 分枝递归：level 0–3（L1–L4——**4 级链族默认**）；路径 = 起点方向 + 每步
 *  游走 + 末级外拱下垂偏置（levels[].arch 沿 t 增强——「密圆冠收缘外拱」的
 *  枝级梯度）；起径 = 挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 ×
 *  LEVEL_END_TAPER；子枝挂点内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；
 *  **末两级簇位**（L3 次级承 clustersL3 组 / L4 末级承 clustersL4 组——4
 *  级链下末两级 = L3/L4）：黄金角互生单叶列候选〔簇平面基 = 水平面（u1 =
 *  分枝相位角水平基——互生单叶列方位律；**φ_j = j×黄金角 + 抖动单侧序列**
 *  ——π 步进对生对的互生改写位：无 ±s 镜像对〕〕；通透过滤在收冠后统一
 *  执行。
 *  **childPlan 过渡索引 = level+1**（L[level] 的子级消费 childPlan[level+1]
 *  ——「逐过渡级一项」契约的正确过渡消费；nandina/hibiscus/rosa/
 *  rhododendron 修正位沿用）。
 *  **沿枝全枝散生读向**（裁定 4：山茶叶互生全枝散生〔Spec §4——vs 杜鹃
 *  「叶常集生枝端」〕——挂点 t 域中段带 clusterInnerStartL3/L4 = 0.36/0.42
 *  + 末位簇 = 枝端顶位〔近顶花位承接标记〕；生成序枝端簇优先〔倒序〕——
 *  簇级抑制先保证枝端簇位，沿途簇让位。
 *  LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按
 *  lod 计划抽稀；簇决策/簇内候选生成与档位、preset 均无关（发射省略不省略
 *  消费）。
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
      // 末级外拱下垂：漂移随 t 增强（L1 斜出 → L4 末级外拱——「密圆冠收缘
      // 外拱」梯度；确定性零 rng）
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
  //    〔clustersL4 组〕；末位簇 = 枝端顶位〔**近顶花位承接标记**〕；生成序
  //    枝端簇优先〔倒序〕——簇级抑制先保证枝端簇位，沿途簇让位──
  const lastLevel = profile.levels.length - 1;
  const clusterCount = level === lastLevel - 1 ? profile.clustersL3 : level === lastLevel ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isLastLevel = level === lastLevel;
    const inner = isLastLevel ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isLastLevel ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    // 水平面基（簇平面 = 水平面——互生单叶列方位律）：u1 = 分枝相位角水平基（逐级
    // 黄金角步进相位错开 = 沿枝互生叶列读向）、u2 = UP×u1
    const u1 = new THREE.Vector3(Math.cos(phase), 0, Math.sin(phase));
    const u2 = new THREE.Vector3(-u1.z, 0, u1.x);
    /** 黄金角互生螺旋步进（config childPlan[level].phaseStep——「叶互生」FOC
     *  种句叶序读向的级内方位律；互生又一成员） */
    const phaseStep = profile.childPlan[level]!.phaseStep;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，顶位——近顶花位承接标记），其余自 inner
      // 起均匀散布（+抖动）——**沿枝全枝散生读向**（中段带 0.36/0.42）；生成序
      // 枝端簇优先（倒序）——簇级抑制先保证枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（花面外倾方位基；t 端点自动退化为单侧差分）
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
      const isTip = i === clusterCount - 1; // 顶位（spread=1——近顶花位承接标记，零 rng）
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone(), isTip });
      } else {
        ctx.clustersCulled++;
      }
      for (let j = 0; j < candidatesPerCluster; j++) {
        // 黄金角互生螺旋方位：φ_j = j×黄金角 + 抖动（「叶互生」的簇内方位落地——
        // **单侧序列**：对列卡 ±s 镜像对的互生改写位；**方位公式零 rng**，jitter
        // 每候选恰 1 次）
        const phi = j * phaseStep + jitter(rng, ALTERNATE_JITTER);
        const wobble = randUnit(rng); // 2 次（单叶列自然不齐的球面抖动——防 z-fighting）
        // 外壳偏置：r̂ = mix(1−shellBias, 1, rng^γ)——互生叶位宽域平摊（簇心 = 节位）
        const rhat =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        // 单叶偏移方向：水平面放射 + 抖动（互生单叶列——水平基）
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(wobble.clone().multiplyScalar(FOLIAGE_WOBBLE))
          .normalize();
        // 卡根外伸钳制（中卡外伸 cap）：外伸 > 0.07m 的卡根收束（确定性后映射零
        // rng——簇记录/通透判定不读钳制值）
        const cardCenter = center.clone().addScaledVector(offsetDir, Math.min(rhat * radius, LEAF_OUTREACH_CAP));
        // 卡尖方向：水平放射外向 + 上举基 + 外拱垂（r̂ 线性——内位上举 0.30 →
        // 外位净 0.16 上举的自然梯度〔革质叶摊开受光〕；确定性零 rng）
        const cardDir = offsetDir
          .clone()
          .add(UP.clone().multiplyScalar(LEAF_PLANE_LIFT - rhat * LEAF_ARCH_DROOP))
          .normalize();
        // 卡宽轴：水平 ⊥ 放射向 + **单叶全幅滚转 [0,π)**（单叶自由扭转语言——
        // 单叶无羽列同面约束，全幅出面防 z-fighting）
        const side0 = cardDir.clone().cross(UP);
        const rollU = rng() * Math.PI; // 1 次（全幅抽样——单叶自由扭转）
        const side = side0.lengthSq() < 1e-4
          ? new THREE.Vector3(1, 0, 0)
          : side0.applyAxisAngle(cardDir, rollU).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「叶自节位向外生长」读向（根边 v=0 = 叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关）；存 u 值不
        // 落域——两卡源共用同消费流（单叶/花尺寸域在烘焙阶段按角色键控映射）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（单叶卡 aLeafRand 相位/变奏——花卡 rand 不再消费此流〔T014.10R Step 3b-2 锚定换源〕，但消费次数不变保 rng 流稳定）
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
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + **花位段末 n 位**——flowerBase = K−n，末位 j=K−1 ⊂ 掩码集）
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
        // 侧枝：方位按父相位角黄金角步进展开（「叶互生」级内方位律——互生单叶列
        // 节位；二级枝对一级枝张角 Unknown〔全源零句〕，家族方法常量承载）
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
 * 拓扑：**多干密圆冠常绿丛发射**（6 干自基盘圆域发射 → 密圆冠谱倾角〔stemLean
 * 6–13°〕+ 外拱〔stemCurve 0.30〕→ 首过渡 ts 0.18 近地面密丛段〔密圆冠下段
 * 带〕→ L1–L4 四级链）→ 末两级（L3/L4）中段簇位（648 位——沿枝全枝散生读向；3a 修复轮三挂点版）
 * → K8 黄金角互生单叶列水平放射候选 → 通透过滤（通道 + natural 密度场〔恒
 * natural——双 preset 卡内容分源不改包络〕）→ 掩码 → **双卡内容路由**
 * （foliage 全单叶卡 ∥ default L4 冠壳外带门簇候选末位段 n 位 → 贴枝朵级
 * 大花卡）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式
 * 传槽 profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不
 * 改骨架决策/rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（盛花疏花
 * 大朵身份卡——**preset 只进消费后映射，rng 消费次数与 preset 无关**，模块
 * 头设计①②③）。
 */
export function buildCamelliaGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = CAMELLIA_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: CamelliaCardPresetId = 'default',
): CamelliaGeometryResult {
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
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 2.5 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——**仅密度场参考系**（物理冠幅涌现 = 干姿 + 枝级外拱 + 中卡/大花卡外伸共构，profile slot-0 注记档）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（6 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干密
  //    圆冠谱后外拱〔stemLean 6–13° 密圆冠谱 + stemCurve 0.30 外拱——hab1
  //    「dense rounded canopy」双问的干姿侧〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（密圆冠谱）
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
        // 干外拱：漂移随 t 增强（密圆冠肩拱位；确定性零 rng）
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
    //    ——常绿密圆冠下段带：族谱系〔euonymus 0.14–0.18 近地面 ↔
    //    rhododendron 0.22 中低位 ↔ rosa 0.30 中下位——本例近地面密丛端：密生
    //    地板 0.48 共构自地面起密生下段〕──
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
        // 上冠侧枝：黄金角步进 + 开散混合（密圆冠上段填充）；记账挂点（**近地面
        // 密丛段断言面**——只记侧枝位〔ts < 1〕，干顶延伸枝挂点在干顶属延伸语义非
        // 分枝位）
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
   *  阈值向 1 抬升；本种 0.48 中位 = 常绿密圆冠下段带的密度场侧。消费后映射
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

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 3 < 1——16 选 ~5.33；
  //    通透过滤对全候选照常执行 → Mid 存活卡 ⊂ High 逐位同位）；Low 壳卡模式不烘焙
  //    簇内卡（候选生成/通透过滤已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  // ── 实际叶幕径向包络（**贴枝花位外冠化的投影目标面**——沿杜鹃校准终值法）：
  //    **高度 × 方位双维扇区包络**（逐〔高度桶 × 方位扇〕取幸存卡四角最大水平
  //    半径，扇间邻域平滑、桶间线性插值）。一维高度包络不足（杜鹃第四轮实测
  //    教训）：浅降视线在抵达花位高度前横穿**邻方位**冠面——花位清空本高度带
  //    的极值叶仍被邻扇外伸叶卡遮挡；双维扇区包络使花清空**自身扇区**的叶幕
  //    极值。包络源 = 全幸存集（preset 无关——两卡同骨架同包络，花位恒等；
  //    幸存判定在读向映射之前，零 rng 派生；档位无关——幸存集三档同源，档间
  //    花位一致）──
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
   *  **末两级冠壳外带门 + 候选末位段 n 位**（外冠壳路由门消费第二例——沿
   *  rhododendron 校准终值实现读）：L3+L4 末两级簇位〔level ≥ lastLevel−1
   *  ——R2 观花身份强化开 L3 门〕且 **冠壳外带〔q ≥ FLOWER_SHELL_Q 0.72——
   *  簇心处于密度场外壳带的确定性判据〕**——「腋生或近顶」FOC 的末级枝侧/
   *  枝顶外冠带语义（hab1「花覆外冠六至七成」）；**冠内深位簇恒叶**：包络
   *  投影 cap 15cm 内推不达实际叶幕面 → 花位仍被外层叶幕遮挡（纯隐面三角
   *  ——杜鹃初版实测教训承接）。
   *  入门簇的簇内候选序**末 n 位**（flowerBase = K−n；n ∈ {1,2} posHash
   *  零 rng——单生/成对二值分布；末位 j=K−1=15 ⊂ Mid 掩码集 = 花身份 Mid
   *  延续的结构位）→ 贴枝朵级大花卡；其余候选全部单叶卡（盛花叶共存可辨
   *  ——伴生叶零减载）。foliage 恒全单叶（花路由结构性关闭）。入门簇每簇
   *  1–2 朵——「单生或成对」的贴枝离散语义〔vs 杜鹃顶生 2–6 簇 / rosa 枝梢
   *  集生 2–4 的配比差分〕。 */
  const lastLevel = profile.levels.length - 1;
  const isDefault = preset === 'default';
  /** 末两级冠壳外带门（q ≥ FLOWER_SHELL_Q——确定性零 rng；冠内深位簇恒叶——见上；
   *  **R2 修复轮 L4-only → 末两级 L3+L4**：R1 实测花 y p50 = 0.88 株高〔顶部 12%
   *  带过窄——2.5m 丛上主视区外〕，L3 中侧位冠壳簇入门后花位下移填充冠侧读向带
   *  〔q 门语义不变——外冠壳可读结构性要求，裁决位 3 语义内〕） */
  const inFlowerGate = (cluster: { level: number; center: THREE.Vector3 }): boolean =>
    cluster.level >= lastLevel - 1 && qOf(cluster.center) >= FLOWER_SHELL_Q;
  /** 逐入门簇的贴枝花位派生缓存（posHash 零 rng——烘焙与 Low 壳卡同派生源） */
  const fascicleCache = new Map<number, { count: number; placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; tiltDeg: number }[] }>();
  const fascicleOf = (clusterIndex: number): { count: number; placements: { pos: THREE.Vector3; w: THREE.Vector3; l: THREE.Vector3; axis: THREE.Vector3; tiltDeg: number }[] } => {
    let f = fascicleCache.get(clusterIndex);
    if (!f) {
      const c = ctx.clusters[clusterIndex]!;
      f = flowerFascicleOf(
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
  /** 花卡路由判定（固定派生零 rng：末级冠壳层门 + 候选末位段 n 位双重门） */
  const asFlowerCard = (card: CardCandidate, cluster: ClusterRecord): number | null => {
    if (!isDefault) return null;
    if (!inFlowerGate(cluster)) return null;
    const n = fascicleOf(card.clusterIndex).count;
    const flowerBase = profile.clusterLeavesL4 - n; // 末 n 位：n=1 → {K−1}（15 ⊂ Mid 掩码 j%3<1——末位掩码安全）/ n=2 → {K−2, K−1}
    if (card.emitOrdinal >= flowerBase && card.emitOrdinal < flowerBase + n) {
      return card.emitOrdinal - flowerBase; // 朵序 k = 0…n−1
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
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride（=2）簇交叉双竖单叶壳卡（宽轴 = 簇切向水平投影
    //    / 其水平垂直——任意水平方位至少一卡正面可读）；簇位/簇半径与 High 同源，
    //    半幅吞并簇半径 + 常态伸出代表域（LOW_SHELL_MARGIN 0.05——中大卡档的
    //    竖向居中锚定壳）；比例 = 1/aspect 域中值 1/1.9 同源派生；v 域 = 叶域
    //    [0.0, 2.97]（簇心代表单叶卡——档间 SDF 同消费）+ **default 花面壳卡**
    //    （每个入选 L4 冠壳外带门簇 1 朵——花身份 Low 保留判例第四例：花色冠
    //    混相的远读承载位，模块头 LOD 节判据记档；花域 v∈[3.0,5.95] + 花面位姿
    //    = High 花卡同派生源〔贴枝位 + 外向仰面，零 rng〕，宽 = 花卡宽域中值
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
      // default 花面壳卡（花身份 Low 保留——每个入选末级冠壳外带门簇 1 朵：贴枝
      // 花位首朵 = High 花卡同派生源，远读花色冠混相的承载位）
      if (isDefault && inFlowerGate(cluster)) {
        const placement = fascicleOf(ci).placements[0]!;
        const width = CAMELLIA_FLOWER_CARD_W_MID; // 花卡宽域中值同源（Low 壳档）
        const len = width; // 近圆比中值 1.0
        const halfW = width / 2;
        const r0 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, -halfW);
        const r1 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, halfW);
        const t0 = r0.clone().addScaledVector(placement.l, len);
        const t1 = r1.clone().addScaledVector(placement.l, len);
        // 卡心横向锚 s_c 同式换源（Low 花面壳卡——High 花卡同派生源同锚定；原
        // shellCardRandOf 随机相位废止，T014.10R Step 3b-2；placement.w 水平 ⇒
        // minY 贴地平移〔纯 y 向〕不改 dot 值）
        const anchorS = placement.pos.dot(placement.w) / CAMELLIA_FLOWER_CARD_W_MID;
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
    //    foliage = 全单叶卡 ∥ default = L4 冠壳外带门簇候选末位段 n 位 → 贴枝
    //    朵级大花卡 + 其余全单叶卡。尺寸域键控映射：单叶卡 = profile
    //    leafWidth/leafAspect 域（0.03–0.05 × 1.7–2.1 互生单叶列）/ 花卡 =
    //    花卡宽 0.06–0.10 × 近圆比 0.9–1.1（同一 widthU/aspectU 抽样值的
    //    两域改写——消费数不变）──
    for (const card of bakedCards) {
      const cluster = ctx.clusters[card.clusterIndex]!;
      // 双卡内容路由（固定派生零 rng：末级 + 冠壳外带门 + 候选末位段 n 位三重门 → 朵序 k）
      const flowerK = asFlowerCard(card, cluster);
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      if (flowerK !== null) {
        // ── 贴枝朵级大花卡（v∈[3.0,5.95] 花域——**外向仰面卡**）：位置 = 贴枝
        //    花位派生（簇心包络投影 + 近无梗微垂 + 朵位环散布——"solitary or
        //    paired, subsessile" FOC 的零 rng 派生）；花面法线 = 外倾基向 ×
        //    仰角 +30°–+55°（posHash 散列——外向仰面谱）；宽轴 = 环方位水平
        //    垂直、长轴 = 面内上向（v 根→尖沿之）、法线 = 宽×长合成（= 花面
        //    外倾仰法线——方案 A 位置投影重建前提，3b import
        //    CAMELLIA_FLOWER_CARD_W_MID 归一）；u = 卡心横向锚 s_c（T014.10R
        //    Step 3b-2）──
        const placement = fascicleOf(card.clusterIndex).placements[flowerK]!;
        const width = FLOWER_CARD_W_MIN + card.widthU * FLOWER_CARD_W_SPAN;
        const ratio = FLOWER_RATIO_MIN + card.aspectU * FLOWER_RATIO_SPAN;
        const len = width * ratio; // 近圆冠面（单瓣 6(±1) 瓣 cos6θ + 苞萼两轮 + 蕊环连杯归 3b SDF）
        const halfW = width / 2;
        const r0 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, -halfW);
        const r1 = placement.pos.clone().addScaledVector(placement.l, -len / 2).addScaledVector(placement.w, halfW);
        const t0 = r0.clone().addScaledVector(placement.l, len);
        const t1 = r1.clone().addScaledVector(placement.l, len);
        // 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级：花卡 u 从逐卡随机相位换为
        // dot(卡心, 宽轴)/CAMELLIA_FLOWER_CARD_W_MID——placement.w = 右手基水平宽轴 =
        // normalize(cross(UP, 花面法线)) 逐位同向〔Step 3b-2 右手基修复——按本资产
        // fascicleOf 实际代码适配〕⇒ 材质 camFSpread 重建的 s 在卡心处 = s_c 精确，
        // SDF 朵位锚定卡 uv 中心；w 水平 ⇒ minY 贴地平移（纯 y 向）不改 dot 值。
        // aLeafRand 与 uv.u 同源双消费随换（变奏 hash 源 + 风颤相位宿主——signed
        // 实数，消费面均 hash 式安全）。
        const anchorS = placement.pos.dot(placement.w) / CAMELLIA_FLOWER_CARD_W_MID;
        emitCardSpatial(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, placement.axis, anchorS, true, FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw);
        flowerCards++;
        clusterLeaves[card.clusterIndex]!++;
        cardRhat.push(card.rhat);
        flowerCardClusters.push(card.clusterIndex);
        flowerTiltDeg.push(placement.tiltDeg);
      } else {
        // ── 单叶卡（v∈[0.0,2.97] 叶域——水平放射外向 + 上举：卡根坐 r̂×簇
        //    半径位、卡尖沿 cardDir 放射外倾；单叶全幅滚转已入 side）；卡宽
        //    0.03–0.05 × 长宽比 1.7–2.1 = profile 契约域消费后映射（default 伴
        //    生叶与 foliage 单叶同域零键控——两卡源叶冠同绿）；u = 卡内横向
        //    0–1 空间坐标 ──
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
  if (!geometry) throw new Error('程序化资产 asset_shrub_camellia 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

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
      flowerTiltDeg,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（4572 恒等）、组 1 = 卡组（三角 = (单叶 + 花)
  // 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}
