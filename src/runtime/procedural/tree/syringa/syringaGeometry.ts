/**
 * runtime/procedural/tree/syringa/syringaGeometry —— 紫丁香
 * （*Syringa oblata* Lindl.，木犀科 Oleaceae 丁香属落叶灌木
 * ——FRPS 61:71 / FOC 15；Spec @1.0 2026-10-18 落盘、开工校验一致）CPU 几何
 * 生成器（T014.11 Step 3a，**灌木族第十一成员 + 观花子域第七例〔轻轨常轨
 * 第五例〕+ 木犀科 Oleaceae 族内首例〔第十一科——项目级 fraxinus/ligustrum/
 * osmanthus 三乔木后族内首例〕+ 紫花色谱位首例〔族内首蓝紫主导——B−R ≥ +6
 * 花谱，crownBlossom 族内首蓝紫冠色行〕+ 春花轴第二例〔4–5 月——杜鹃同式〕
 * + 北方春花身份〔FRPS「长江以北各庭园普遍栽培」〕+ 定稿后第九纯消费成员
 * + 卡序 default 盛花 ∥ foliage 惯例第七例 + 果不建模第十二例 + 落叶无
 * winter/autumn 卡〔hibiscus/rosa/cercis 处置沿承〕**）。方法承接三先例
 * （profile 模块头先例记档的几何实现位）：
 * - **gardeniaGeometry〔014.10R 修复后管线主参照——同构 6 干 4 级链骨架 +
 *   6 干 / 簇位 432 / K10 / 皮面 3252（segs 6 提档）〕**：多干基盘丛发射
 *   4 级链骨架逐位同构 + **外冠壳路由门 FLOWER_SHELL_Q（q ≥ 0.72）消费沿承**
 *   （杜鹃首例 + 山茶第二例 + 栀子第三例后**第四例**——门语义消费、不新建门、
 *   不重估阈值）+ **实际叶幕包络投影花位**（高度 × 方位双维扇区包络——杜鹃
 *   四轮校准终态机制第二消费：序基外冠化使序骑实际叶幕表面）+ 三档 LOD 发射
 *   计划 + Low 花面壳卡保留（观花资产花色冠混相无叶色承载位 ⇒ 花域壳卡唯一
 *   远读承载——hibiscus/rosa/杜鹃/栀子后**第五例**，**Low 双卡几何互异第四例**）
 *   + 三域卡组 v 域规范（对列叶卡 [0,2.97] ∥ 序卡 [3.0,5.95] ∥ 皮 [6.0,6.97]
 *   ，阈值 3.0/6.0）+ 014.10 修复轮右手基绕向纪律；**本例改写①：枝顶单生
 *   朵级花卡 → 侧芽圆锥序卡**（挂点第七式，见 viburnum 行）；**本例改写②：
 *   K9 奇数顶位槽 → K10 = 5 对生对全偶数组**（顶芽缺席——FOC 属级 "terminal
 *   buds absent"：无枝顶单生槽，序位 = 末对生对首卡 j = K−2 = 8 的路由位
 *   〔j 偶 ⇒ Mid 掩码 j%2<1 恒入选 = 序身份 Mid 延续的结构位〕）；
 * - **viburnumGeometry〔圆锥序卡语言主参照——对列卡 + 圆锥序卡同组合唯一
 *   先例〕**：圆锥序卡竖卡（方位轴 = 候选中心确定性散列方位〔零 rng〕、法线
 *   水平 n = axis×UP——方案 A 位置投影重建前提）+ 序长 × 径/长比双抽样 +
 *   **统计卡契约**（014.10R 单朵卡心锚定修**不适用**——多行位点语义对统计卡
 *   是正确设计：1 卡 = 1 序、卡内朵级行位点归 3b SDF；u = 逐卡相位——花木族
 *   花/果卡契约，方案 A 周期前提成立）+ 对列卡 decussate 对生对组织（K8 →
 *   本例 K10）+ 皮面跨卡恒等的 rng 恒等设计；
 * - **euonymusGeometry〔对列卡首例——decussate 对生对组织 + 枝龄 v 域门控
 *   式〕**：簇平面基 ⊥ 挂点枝切向（u1 = tangent×UP）+ φ_j = ⌊j/2⌋×90° +
 *   (j mod 2)×180° + 微抖动（对内两卡正对 180° = 对生成对、相邻对交互 90°
 *   十字交互——「叶对生」FRPS ＝ FOC "Leaves opposite" ＝ NC State Opposite
 *   三源；**族内对生第四成员 = Oleaceae 首例**：euonymus 首例 → viburnum
 *   第二例 → gardenia 第三例 → 本例）+ 对内共享节位 r̂（对首消费落值、对次
 *   无条件消费后丢弃复用）+ 革质对生平展层叠取向 + π 对生二列步进侧枝
 *   （childPlan phaseStep = π〔profile〕）+ 枝龄 v 域门控**两段谱第十一式**
 *   （当年生绿-绿褐嫩端 ↔ 老枝灰褐-灰白端——v = 6.0 + ageNorm·0.97 单调，
 *   **老 0 ↔ 嫩 1**；两段谱无中段，色值归 3b 消费 ANCHORS.twig/oldStem，
 *   几何只保证 v 域单调可分——段点阈值归 3b）。
 *
 * ── 骨架语言（落叶开展圆丛多干丛——4 级链族默认）──
 *   多干基盘丛发射骨架（euonymus 方法整体复制）：6 干 basalOriginRadius 基盘
 *   圆域 → 方位均分 + clumpAsymmetry 抖动 + stemRank 势差 → stemLean 7–16°
 *   开展圆丛谱 + stemCurve 0.33 外拱（「干自基部直立/斜升、外围微拱」——先
 *   直立后外拱成开展圆丛-馒头形冠）→ **首过渡 ts 0.20 近地面分枝位**（M14
 *   多干丛生自低位分枝的灌木身份轴工程位〔euonymus 0.18 ↔ 杜鹃 0.22 之间的
 *   M14 中位〕；密生地板 0.50 共构下段带）→ L1–L4 **4 级链**（childPlan
 *   2/2/2/2 均匀叉〔各含末位 1.0 延伸延续枝〕；**childPlan 过渡索引 =
 *   level+1** 沿 nandina/hibiscus/rosa/杜鹃/gardenia 修正位）→ 末两级（L3/
 *   L4）**全枝散生中段簇位**（clusterInnerStartL3/L4 = 0.32/0.38——全枝散
 *   生中段〔euonymus 密生内布 0.28/0.24 ↔ camellia 0.36/0.42 之间；「叶对
 *   生全枝」FRPS——vs 杜鹃枝端簇生的差分〕；末位簇 = 枝端顶位〔**枝上段
 *   侧芽序位路由承接位**——末两级枝端位 × q≥0.72 门，profile 模块头设计②〕）
 *   × K10 对列卡候选（5 decussate 对生对——顶芽缺席无顶位单生槽）。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺
 *    ——族内同法第十一例）──
 *   ① 骨架/干/枝/簇位/叶位/序位候选生成**全程不读 preset**——default（盛花
 *      花叶同放满冠相）与 foliage（纯叶无花）两卡源逐位同流（同 seed 同骨架
 *      ：皮组 X/Z 逐位相等——测试锁；**皮面跨卡恒等 3252**——bark 不读
 *      preset 的结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 10（结构计数类：槽间恒等**且卡源
 *      间恒等**——K 不进卡分源表 SYRINGA_CARD_PRESETS = 恒等的结构性保证，
 *      schema 封闭无结构计数字段），每候选固定消费 **8 次**（对生方位抖动
 *      φ 1 + 球面抖动 2 + 壳偏置 r̂ 1〔对内共享——对首落值对次无条件消费后
 *      丢弃复用〕+ 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）+ 通透 roll
 *      每候选无条件 1 次（存活过滤在消费后——存活率变化不改消费计数）；
 *      **对生方位公式零 rng**（φ_j = ⌊j/2⌋×90° + (j mod 2)×180° + 抖动——
 *      对生结构是身份信号，抖动只提供自然不齐）；**序位派生零 rng**（挂点
 *      第七式：末两级枝端簇位 × 侧芽位固定派生〔外向基向/包络投影/散列方位
 *      全为 posHash 确定性散列〕入门〔q ≥ 0.72 外冠壳路由门 FLOWER_SHELL_Q
 *      ，门语义消费〕候选路由——簇内候选序 **j = K−2 = 8**〔末对生对首卡
 *      ——枝上段末节位的侧芽位；j 偶 ⇒ Mid 掩码 j%2<1 恒入选〕）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - foliage = 全存活卡 → **对列叶卡**（v∈[0.0,2.97] 叶域；恒零序卡
 *        ——花路由结构性关闭）；
 *      - default = **入门末两级枝端簇位 j8 候选路由**（「圆锥花序直立，由
 *        侧芽抽生」FRPS＝"Panicles erect, lateral" FOC 双志书——末两级枝端
 *        位〔枝上段富集——hab1 双问 20–30 序/株集中枝上段〕+ q≥0.72 壳外带
 *        门：每入门簇**恰 1 序**〔1 卡 = 1 序——序级统计承载〕；簇内候选
 *        序 j = 8 的固定派生位，零 rng〕→ **圆锥序卡** v∈[3.0,5.95] 花域；
 *        其余候选全部对列叶卡〔**花叶同放伴生叶零减载**——序卡 1:1 置换同
 *        位点叶候选〔gardenia 置换守恒同法〕；序卡人口 15–30 序/株预期——
 *        3a 探针回填〕；
 *      ⇒ 同槽 default/foliage 两卡源 rng 消费次数逐位恒等（测试锁——六组合
 *      真流包裹闭包实测）；对账不变量：foliage.leafCards = default.leafCards
 *      + default.panicleCards（同存活集 + 路由零 rng 的守恒；**1:1 置换守恒**
 *      ——High/Mid 总面与卡无关；Low 档花面壳卡保留 ⇒ 双卡几何互异〔hibiscus/
 *      rosa/杜鹃/栀子链**第四例**〕）。**包络恒 natural**（两卡均
 *      envelopeType='natural'——花相类 preset 经卡内容分源不改包络，消费实证
 *      第十例；无 clipped 卡〔消费形制 = 北方庭园自然开展圆丛——绿篱修剪态
 *      归散布线〕）。
 *
 * ── 卡语言（1 卡 = 1 对生叶列节位质量单元 + 1 卡 = 1 个直立圆锥花序）──
 *   对列叶卡（1 卡 = 叶量质量单元〔对生叶列节位合并抽象——真叶幅宽 4–10
 *   (–12) cm × ≈2 家族单叶映射，euonymus 对列卡首例口径〕）：卡宽 =
 *   leafWidth 域 **0.08–0.16m**（大中卡档——族内最大卡带）× 长宽比
 *   **0.91–1.18 配对推断带**（**sub-1.0 宽>长单叶卡族内第二例/首张单叶**——
 *   真叶宽长比主带 0.85–1.1 取倒数的配对推断带〔FRPS「宽常大于长」+ FOC
 *   "usually slightly broader than long" + Bean's "often considerably wider
 *   than long" 三源〕——**族内首张 sub-1.0 aspect 主锚卡**：vs euonymus
 *   2.0–2.2 / viburnum 1.6–2.4 / gardenia 1.9–2.6 纵长带的反向谱系位）；
 *   卡朝向 = 簇平面辐射正对 + 沿枝向前倾 0.24 + 平展上举 0.11（革质-厚纸质
 *   对生叶平展层叠——euonymus 同值直承）+ 全幅滚转 [0,π)（自由扭转——出面
 *   防 z-fighting）+ 球面抖动 0.15；卡根朝簇心（根边 v=0 = 叶基）。卡内
 *   卵圆-肾形轮廓 + 心形-截形基 + 短凸尖-长渐尖先端 + 全缘零齿载波 +
 *   上面深绿/下面淡绿二面 + 革质-厚纸质端归 3b SDF（契约「真叶微观细节由
 *   SDF 内部承载不进本域」）。
 *   圆锥序卡（1 卡 = 1 个直立圆锥花序——**统计卡**：1 序 30–100 朵的朵级
 *   统计承载，卡内多行位点语义归 3b SDF〔014.10R 单朵卡心锚定修不适用——
 *   多行位点对统计卡是正确设计〕）：**竖直四边形 2 tri**；序长域 **0.10–
 *   0.16m**（profile 序卡宽带——序尺度 4–16(–20) cm 序长域的工程身份带：
 *   照片 6–15 cm 单序主带 + Spec 上界；**SYRINGA_FLOWER_CARD_W_MID 单源
 *   = 域中值 0.13**）× **径/长比域 0.60–0.75**（序形径长比主带——FRPS
 *   「近球形或长圆形」原句带内：lgr 窄塔 0.55–0.70 ∥ viburnum 宽塔 0.68–
 *   0.88 之间的中段偏窄端）→ 卡水平宽 = 序长 × 径/长比（0.06–0.12——序径
 *   3–7(–10) cm 带内）；根边过序基（侧芽位）自枝上段向上伸序长（**序轴
 *   直立/斜上姿态**：竖卡 + 外向基偏移承载斜上读向——卡内序轴倾斜归 3b
 *   SDF）；方位轴 = 序基确定性散列方位〔零 rng——viburnum 同法〕、法线
 *   水平 n = axis×UP（方案 A 位置投影重建前提——3b import
 *   SYRINGA_FLOWER_CARD_W_MID 归一）；序基 = **实际叶幕包络投影**（〔高度
 *   × 方位〕扇区实际叶幕包络 + 净空——杜鹃四轮校准终态机制第二消费：序骑
 *   实际叶幕表面，推出 cap 15cm；q 门保证簇位已在壳外带〕外向外移，下限
 *   0.55×簇半径）。蕾深紫红→开淡紫→末花淡褪三时点色变链（转色梯度源 =
 *   序内 tl——蕾端富集靠序顶）+ 朵级 4 裂色点统计表达归 3b SDF（cos4θ 弱
 *   表达——跨族 osmanthus 方法先例；朵内转色零承诺）。
 *
 * ── uv 契约（冻结接口 2——族内三域卡组规范第十→第十一数据点：域阈值
 *    3.0 / 6.0 承 pittosporum/viburnum/nandina/hibiscus/rosa/杜鹃/山茶/
 *    紫荆/栀子终态；两卡种 u 语义分域承载——014.1 修复轮三教训①嵌入）──
 *   - **叶域 v ∈ [0.0, 2.97]**（卡根〔叶基〕0.0 → 卡尖 2.97，<3.0 守卫）：
 *     u = **卡内横向 0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1——014.1
 *     修复轮终态族契约，材质叶 SDF 卡心居中消费；**u 不当逐卡相位用**）；
 *     逐卡相位/变奏宿主 = aLeafRand；
 *   - **花域（序卡）v ∈ [3.0, 5.95]**（卡根〔序基〕3.0 → 卡尖〔序顶〕5.95
 *     ，<6.0 守卫）：u = **逐卡相位**（候选 rand 卡内 6 顶点同值——花木族
 *     花/果卡契约〔**统计卡路径——014.10R 单朵卡心锚定修不适用，方案 A
 *     周期前提成立**：花簇图案周期性由 3b 折叠承载，横向空间坐标由位置投影
 *     重建〔s = dot(position, normalize(cross(UP, 序卡法线))) /
 *     SYRINGA_FLOWER_CARD_W_MID〕〕；**u 不当横向空间坐标用**——族内两卡种
 *     u 语义分域双契约，材质按 v 域路由；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——族先例同法）：
 *     全网格 v 域身份标记单调可分（v<3 ⇔ 对列叶卡 / 3≤v<6 ⇔ 序卡 / v≥6 ⇔
 *     皮），深度材质可纯 v 域路由，皮材质按归一弧长做**枝龄 v 域门控 v =
 *     6.0 + ageNorm·0.97 单调**（**两段谱第十一式**：嫩端绿-绿褐 twigColor
 *     ↔ 老端灰褐-灰白 oldStemColor——**两段谱无中段**〔vs rosa 三段〕；
 *     **老 0 ↔ 嫩 1**：ageNorm = (v−6.0)/0.97，管基 = 老端、管梢 = 嫩端
 *     〔逐管近轴老远轴嫩的枝龄轴〕；**段点阈值归 3b 定**，几何只保证 v 域
 *     单调可分；色值 import SYRINGA_PRESET_COLOR_ANCHORS.twig/oldStem 单源
 *     禁手写〔冻结接口——色锚在 profile，几何侧零色值〕）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：逐卡 ∈ [0,1) 同卡
 *     6 顶点同值（组 1 全卡真实值；皮组恒 0）——序卡 uv.u 与 aLeafRand 同值
 *     双消费（相位 + 变奏一源）；aBend 卡内根→尖非降（根 0.12·hw / 尖
 *     0.52+0.44·hw——两卡种同公式同常数，**序卡竖卡的顶点契约实值**〔分档
 *     在 3b 材质侧消费，序轴硬无长梗放大——viburnum 同语义〕；皮组恒 0）；
 *     aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——syringaShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 6 干 → 枝级展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 均匀叉
 *   〔各含末位 1.0 延伸延续枝〕——4 级链族默认）；
 *   簇位 = L3 48×3 + L4 96×3 = **432**（末两级挂簇——全枝散生中段位）；
 *   卡候选 = 432 × K(=10) = **4320**（双卡分源共用；K = 10 = 5 对生对——
 *   大中卡负调档〔euonymus K12 = 6 对 ↔ viburnum K8 = 4 对之间取 5 对〕）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×6×2 + L1 12×5×4×2 + L2 24×4×3×2 +
 *          L3 48×3×2×2 + L4 96×3×2×2 = **3252**（槽间/卡源间恒等——拓扑
 *          结构性保证；segs 6 = M14 2–4m 档干加长提档）；
 *   High 总面结构性上限 = 皮 3252 + 卡候选 4320×2 = **11892 ≤ 灌木带
 *   20000**（100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *   **实测快照（Step 3a 探针 2026-10-18，规范种子 morphSeedOf——三轮收档
 *   回调后〔树高补偿 0.69→0.633 + 枝级混合 0.48→0.42→0.52 双端对向回调 +
 *   延伸上举 0.08→0.16〕；48 组合全表见 syringaLod 分件〔基线成员行回填后
 *   经 harness 全表锁〕）**：High 总面 **7208–9316** ≤ 20000 / Mid **2856–
 *   3920** ⊆ [2500, 5000] / Low default **1152–1274** ∥ foliage **1132–1232**
 *   ⊆ [800, 1600]；**rng slot-0 三档 × 双卡六组合真流恒等 40665**（包裹闭包
 *   逐调用计数）；**序卡人口 8 槽 18–31**（hab1 双问 15–30 带内——slot-5
 *   大体量端 3.32m 涌现 +1 越上沿记档报主代理：观测带源株 2–3m 尺寸级，
 *   大体量端的合理外推上沿）；涌现 h **2.048–3.408** / w **2.205–3.952**
 *   （工程主窗 [2.0, 4.0] ⊆ 带界内）；**涌现 w/h 0.742–1.189 ⊆ 族工程带
 *   [0.74, 1.22]**（slot-0 锚涌现 2.814 = 锚 2.8 +0.5% ⊂ ±10% 锚准带）。
 *
 * ── LOD 三档（档位只改「发射」，不改骨架决策/rng 消费序——family 方法复制）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径（level 为
 *   Runtime 可选参数——不参与 shapeSlot/morphSeed/sourceKey 形态身份计算；
 *   档位缓存维度归 ProceduralSourceCache；Mid/Low 只在「发射」阶段降密度/
 *   降段数——被省略发射的站点/卡候选照常决策）：
 *   - High：全发射（缺省档；皮 3252）；卡组全量烘焙（foliage 全对列叶卡 ∥
 *     default 入门枝端簇位 j8 候选 → 圆锥序卡）；
 *   - Mid：径向 6/5/4 原段 + 轴向站点隔 1 抽 1（弦近似）+ L3/L4 末梢管不
 *     发射（末梢 Ø ≈ 2–4mm Mid 观距亚像素——族判据；簇位/卡决策照常派生）
 *     + **卡掩码 j % 2 < 1（10 选 5 = 50%——族标准 Mid 子集语义对 K10 偶数
 *     组的整除档：j=0/2/4/6/8 入选〔**序位 j = 8 恒入选 = 序身份 Mid 延续**
 *     ——每入门簇的 1 序 Mid 存活；hibiscus/杜鹃/栀子 K9 奇数判例后 K10
 *     偶数同判第五例〕）** + 皮 876（基盖 36 + 基干 216 + L1 240 + L2 384
 *     〔站点隔 1 抽 1〕）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1——皮 492）+ 冠 = High 簇位
 *     表驱动的**簇心代表壳卡**（**隔簇保留**〔stride 2〕× 交叉双竖卡——
 *     emitShellCardCentered 竖向居中锚定〔根边下移 half/2 不涨出 High bbox〕
 *     ；半幅 = 簇半径 + 0.12m 余量〔大中卡档——卡宽 0.08–0.16 × 长/宽
 *     0.91–1.18 → 卡长 ≤ 0.189 的常态伸出代表域〕+ 宽轴比 = 1/aspect 域
 *     中值 0.957 同源派生〔**sub-1.0 近方壳**——大中近方卡的 Low 剪影〕）
 *     + **花身份 Low 保留（观花资产判例第五例）**：default 卡源对入选末两
 *     级枝端簇（isTip + q≥0.72 门）发射**圆锥序面壳卡**（花域 v∈[3.0,5.95]
 *     ——序面几何与 High 序卡同派生函数〔侧芽位 + 包络投影 + 竖卡，零 rng〕
 *     ，序长 = 域中值 0.13 同源）——**保留判据**：观花资产身份轴 = 远读花色
 *     冠混相（紫花序群 × 深绿叶幕——本资产紫花序卡为唯一花色远读承载位、
 *     无叶色键控承载位 ⇒ 花域壳卡为唯一承载位——hibiscus/rosa/杜鹃/栀子
 *     判例承接）⇒ **Low 双卡几何互异（花域壳卡人口差——presetSplitsGeometry
 *     的 Low 侧语义，第四例）**；壳卡零 rng ⇒ Low 双卡 rng 消费仍逐位恒等。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数
 *   （每簇 2 次 + 每候选 8 次——方位公式/序位派生/外向基向/包络投影/壳卡
 *   身份为零 rng 确定性函数），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透
 *   roll 每候选无条件 1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射
 *   省略不省略消费；双卡同理：preset 只改消费后映射，不改消费次数）。**探针
 *   闭包教训（011.3 ③）**：rng 消费计数必须用包裹 rng 闭包实测，不得事后
 *   重建流复算——消费次数以测试锁定快照为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所
 *      有权随调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；
 *      不修改 syringaShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪
 *      律；涌现值偏差归 3c/Step 4 视觉校准轮回传主代理）；**零 GLSL 字符串**
 *      （材质/深度材质 GLSL 归 3b——几何侧 customDepthMaterial 只透传引用
 *      〔资产入口〕）；果不建模（裁定 6 三判据否决第十二例）、无 winter 卡
 *      + 无 autumn 键（裁定 8——落叶处置沿承 + 秋色记档归族门季相线）、无
 *      clipped 卡（消费形制 = 北方庭园自然开展圆丛）、无变体卡（白丁香
 *      var. alba 域外记档——裁定 5）、芳香记档不建模（osmanthus/gardenia
 *      先例链）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SYRINGA_SLOT0_PROFILE } from './syringaShapeProfile';
import type { SyringaCardPresetId } from './syringaShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, distToSegmentSq, posHash, segOf, thinStations, shellCardRandOf } from '../shared/treeGeometryMath';
import type { ChannelSeg } from '../shared/treeGeometryMath';
import { emitBarkDomainTube, emitBarkDomainBaseCap } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡内容路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  default/foliage 两卡源的尺寸域映射（对列叶 ∥ 圆锥序）在烘焙阶段键控（双卡 rng 恒等
 *  设计③：同一 u 值域改写——widthU → 对列叶卡宽/序长、aspectU → 对列叶长宽比/径长比） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 对列叶卡根→尖方向（簇平面辐射正对 + 前倾 + 平展上举；序卡不消费此朝向〔侧芽
   *  序位另有簇端派生〕但照常消费其 rng） */
  cardDir: THREE.Vector3;
  /** 对列叶卡宽轴（全幅滚转后） */
  side: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：对列叶卡 → leafWidth 域 / 序卡 → 序长域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（对列叶卡 aspect 域 / 序卡径/长比域——两卡种都消费此值
   *  〔序形窄-宽谱逐卡变幅——viburnum 同法〕） */
  aspectU: number;
  /** 逐卡相位/变奏（对列叶卡 aLeafRand 宿主；序卡 uv.u 同值双消费——统计卡
   *  方案 A 逐卡相位契约〔014.10R 单朵锚定修不适用〕） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目；对生对共享节位值） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..9：Mid 掩码 j%2<1 位 + **末对生对首卡 j = K−2 = 8 序位
   *  路由位**（default 圆锥序卡的固定派生位，零 rng；j 偶 ⇒ Mid 恒入选 =
   *  序身份 Mid 延续的结构位） */
  emitOrdinal: number;
}

/** 叶簇记录（多干丛发射骨架的中段簇位——canopy 远景代理收割兼容面）：挂点 +
 *  簇心（= 挂点位，贴枝语义）+ 簇方向（挂点枝切向——**序位外向方位基**）+ 半径 +
 *  顶位标记（spread=1 生成位——**枝上段侧芽序位路由门**：末两级枝端位） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——枝端位；**侧芽序位路由标记**：「圆锥花序……由侧芽抽生」
 *  FRPS＝"Panicles erect, lateral" FOC 的枝上段位语义〔顶芽缺席——terminal
 *  buds absent〕，零 rng 固定派生） */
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
  l1AttachYs: number[]; // L1 挂点 Y（近地面分枝断言面——首过渡 ts 0.20 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（**两卡种分项**——测试与预算锁定消费） */
export interface SyringaGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 对列叶卡账目（组 1——v∈[0.0,2.97] 叶域；2 tri/卡；default = 序路由后余量
     *  对列叶卡〔花叶同放伴生叶零减载〕；Low 壳卡归账同口径〔壳卡 = 簇心代表
     *  对列叶卡〕） */
    leafCards: number;
    leafTriangles: number;
    /** 圆锥序卡账目（组 1——v∈[3.0,5.95] 花域；2 tri/卡；**1 卡 = 1 序**；foliage
     *  恒 0〔结构性保证〕；Low default = 序面壳卡人口〔花身份 Low 保留〕） */
    flowerCards: number;
    flowerTriangles: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: SyringaCardPresetId;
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
    /** 叶簇账目（canopy 收割兼容扁平形态 + 顶位标记 tip——**侧芽序位路由面**） */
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
    /** 逐簇烘焙卡数（索引对齐 clusters——对列叶 + 圆锥序两卡种合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两卡种合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐序卡所属簇索引（对齐序卡烘焙序——**末两级枝端簇挂点断言**的消费面：序卡
     *  挂枝端簇〔侧芽位〕） */
    flowerCardClusters: number[];
    /** 入门簇索引账（**门基诊断**——末两级枝端簇 isTip + q ≥ 0.72 外冠壳门的
     *  全过集，不依赖 j8 存活：High 序卡 = 本集的 j8 存活子集、Low 序面壳卡
     *  = 本集的隔簇访问子集——两档序人口的共同人口基；门不读 preset ⇒ 跨卡
     *  恒等；gardenia flowerGateClusters 同法诊断位） */
    flowerGateClusters: number[];
  };
}

// ── 紫丁香骨架姿态常量（gardenia/viburnus 谱系插值档——结构常数：槽间恒等） ──

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.52 / 下垂 ×t×0.18——
 *  「干自基部直立/斜升、外围微拱」开展圆丛的确定性零 rng 漂移；与 levels.arch
 *  枝级外拱两段共构开展圆丛拱语言；**0.52 = 开展圆丛档**（viburnum 0.55 开展
 *  宽幅 ↔ gardenia 0.48 密圆冠收档 之间——探针回调） */
const STEM_ARCH_OUT = 0.52;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30
 *  ——L1 0.13 斜出 → L4 0.28 末级外拱〔开展圆丛收缘外拱的枝级梯度——与干级
 *  stemCurve 0.33 两段共构〕；族常量直承） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**0.633 = M14 2.8m 档探针定档**〔三轮
 *  收档：0.69 首测涌现 slot-0 +6.9% 贴 ±10% 锚准带上沿 + slot-3 偏丛端 w/h 陷
 *  族带下沿 → 0.65 → 0.633 微调对锚；终态 slot-0 涌现 2.814 = 锚 2.8 +0.5%、
 *  slot 间 w/h 展宽 0.447 ⊆ 族带宽 0.48——体量插值先验 gardenia 1.3m 档 0.64
 *  ↔ viburnum 4.5m 档 0.74；越带即回调记档归 3c〕） */
const STEM_RISE_BOOST = 0.633;

/** 干基半径域（比例——×树高）：2–4m 多干丛生基径 ~2–5cm（profile channelRadius
 *  注记档）→ 2.8m 档 Ø 2.35–4.18cm（DBH Unknown——工程设定；rank 起径乘子
 *  另乘；大体量槽干径随树高同比） */
const STEM_BASE_R_MIN = 0.0042;
const STEM_BASE_R_SPAN = 0.0033;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L4 相对父级比例——**4 级链全消费**：gardenia 同值直承
 *  〔同构 6 干/簇位 432/K 档——L1 0.32 上冠长枝 + 逐级渐次延长〕；挂簇枝长
 *  cap 的长度源） */
const LEVEL_LENGTH_RATIO = [0.32, 0.44, 0.58, 0.62] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62, 0.66, 0.7] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——延伸链上段的上举；**0.16 =
 *  探针定档**：M14 开展圆丛上段链上举——与 CHILD_H_MIX 共构涌现 w/h 的等量
 * 加宽加高对〔slot 间 wh 展宽压缩——探针回调〕） */
const TIP_EXTEND_LIFT = 0.16;
/** 侧枝方向水平/上举混合（开展圆丛丛的枝级侧：水平分量 **0.52**〔gardenia
 *  密圆冠垂直化 0.40 ↔ viburnum 开展宽幅 0.80 之间的 M14 开展中段——两轮探针
 *  定档：首测 0.48 → slot-5 大体量端 w/h 1.226 越族带上沿 → 0.42 垂直化收档
 *  后 slot-3 偏丛端 0.746 贴族带下沿 + slot 间 wh 展宽 0.490 > 族带宽 0.48 →
 *  与 TIP_EXTEND_LIFT 0.16 共构**等量加宽加高对**〔(w+k)/(h+k) 向 1 收敛——
 *  slot 间 wh 展宽压缩至 0.447，双端同回带内；cercis/杜鹃/gardenia 收档同法
 *  第四例后本例的双端对向回调〕；探针 w/h 回调主位：涌现 w/h ⊆ 本资产裁定
 *  谱 [0.88, 1.14] ⊆ 族工程带 [0.74, 1.22]，越带即回调物理轴不动 config
 *  设计位〕× 上举 0.32–0.62〔枝端簇梢上举——枝上段序位读向〕；与
 *  stemLean/stemCurve 共构物理冠幅） */
const CHILD_H_MIX = 0.52;
const CHILD_UP_MIN = 0.32;
const CHILD_UP_SPAN = 0.3;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域
 *  下段生效；0.40 = M14 中位档〔族常量 0.35 ↔ gardenia 密丛加深 0.44 之间〕
 *  ——多干丛生开展圆丛下段带的密度场侧；探针回调） */
const DENSITY_FLOOR_BAND = 0.4;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——通透
 *  带读向集中干基，裙幅段释放；族先例终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 对列叶卡语言常量（euonymus 对列卡首例整体直承——冻结接口的几何实现位；
//    数值真相源 = profile 导出〔leafWidth/leafAspect 域〕+ 本节姿态常量） ──

/** decussate 对生对步进角（π/2 = 90°——对生叶序的交互对生标准式；φ_j =
 *  ⌊j/2⌋×90° + (j mod 2)×180°：对内两卡正对（相差 180° = 对生成对）、相邻
 *  对交互 90°（「叶对生」FRPS [3] ＝ FOC "Leaves opposite" [1] ＝ NC State
 *  Opposite [4] 三源的几何落地——euonymus/viburnum/gardenia 后**族内对生
 *  第四成员 = Oleaceae 首例**；**方位公式零 rng**——对生结构是身份信号，抖动
 *  只提供自然不齐） */
const DECUSSATE_PAIR_STEP = Math.PI / 2;
/** 对生对方位抖动 ±0.20 rad（≈±11.5°——对生科征可读优先的小档抖动；euonymus/
 *  viburnum/gardenia 同值直承；jitter 每候选恰 1 次不变——rng 恒等不破） */
const DECUSSATE_JITTER = 0.2;
/** 对生叶对沿枝向前倾分量（革质-厚纸质对生叶略前倾——euonymus 同值直承） */
const ALT_FORWARD_TILT = 0.24;
/** 簇形球面抖动幅度（对生自然不齐的弱抖动——euonymus 同值直承） */
const ALT_WOBBLE = 0.15;
/** 对生叶平展上举分量（革质对生叶平展层叠语言——族先例同值直承：开展圆丛
 *  大中近方叶幕的水平层叠读向） */
const PLANE_LIFT = 0.11;
/** 簇内壳偏置抽样常量（r̂ 抽取公式 mix(1−bias, 1, rng^γ) 的宽域平摊——family
 *  直承；对生对内共享节位值：对首消费落值、对次无条件消费后丢弃复用——
 *  osmanthus 冻结接口④消费-丢弃变体） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

// ── 圆锥序卡语言常量（冻结接口 1 的几何实现位——挂点第七式「侧芽大序·序直立·
//    朵人 30–100/序统计态」；数值依据 Spec §花账目：序 4–16(–20) cm 序长域 ×
//    照片 6–15 cm 单序主带的工程身份带 + 径长比主带 0.60–0.75〔FRPS「近球形
//    或长圆形」〕） ──

/** 圆锥序卡序长域（米）：**profile 序卡宽带 0.10–0.16 单源定值**（序尺度
 *  4–16(–20) cm 序长域的工程身份带——照片 6–15 cm 单序主带 + 大序身份轴
 *  上段；viburnum 0.09–0.15 / lagerstroemia 0.10–0.19 同口径带内）。
 * **冻结接口 1 派生源——序卡宽域 0.10–0.16 单域直取中值 0.13
 *  （SYRINGA_FLOWER_CARD_W_MID，沿 gardenia 单域中值 DAG）** */
const PANICLE_LEN_MIN = 0.1;
const PANICLE_LEN_SPAN = 0.06; // → 0.16（序长工程身份带上界）
/** 圆锥序卡径/长比域（**序形径长比主带**）：径/长 0.60–0.75——FRPS「近球形
 *  或长圆形」原句带内（lgr 窄塔 0.55–0.70 ∥ viburnum 宽塔 0.68–0.88 之间的
 *  中段偏窄端）；卡水平宽 = 序长 × 径/长比 → 0.06–0.12（序径 3–7(–10) cm
 *  带内——宽端工程收敛记档） */
const PANICLE_RATIO_MIN = 0.6;
const PANICLE_RATIO_SPAN = 0.15; // → 0.75

/** 序卡宽域中值（**冻结导出——序卡宽几何单源**，Step 3a/3b 冻结接口 1）：
 * = (序长下限 + 上限) / 2 = (0.10 + 0.16) / 2 = **0.13**（单域直取中值——
 * 沿 gardenia GARDENIA_FLOWER_CARD_W_MID 同型 DAG：单源 = 本文件两域常量；
 * 派生非双写）；3b 方案 A 横向重建 s = dot(position, normalize(cross(UP,
 * 序卡法线))) / 本值 的归一分母 import 消费（viburnum/gardenia 同型第八例：
 * 单源在几何，禁双写禁硬编码）。 */
export const SYRINGA_FLOWER_CARD_W_MID =
  (PANICLE_LEN_MIN + (PANICLE_LEN_MIN + PANICLE_LEN_SPAN)) / 2;

/** 冠壳层路由门（q ≥ 此值的末两级枝端簇入序路由）——门语义消费沿承（杜鹃
 *  首例 + 山茶第二例 + 栀子第三例后**第四例**——014.11 裁定 1：不新建门、
 *  不重估阈值；杜鹃 3c 像素量化校准终值 0.72 壳外带：枝端簇位的冠壳外带
 *  子集皆可挂序，冠内深位簇恒叶〔包络 cap 15cm 内推不达面 → 纯隐面三角〕
 *  。路由仍是消费后映射——零新增 rng，六组合恒等不破） */
const FLOWER_SHELL_Q = 0.72;

/** 冠壳层路由门导出（**冻结常量——测试消费单源**：末两级枝端簇 q ≥ 此值入序
 *  路由；门语义消费沿承——014.11 裁定 1 记档位） */
export const SYRINGA_FLOWER_SHELL_Q = FLOWER_SHELL_Q;

/** 序卡方位轴判定盐（竖卡水平轴方位——确定性散列，零 rng；viburnum 同值
 *  结构复制位） */
const PANICLE_AXIS_SALT = 7.1;
/** 侧芽位外移下限系数（×簇半径——序基自簇心的常态外移下限：序自枝上段侧芽
 *  位外伸读向；与包络投影推出量取大——已出包络簇的常态外移，序骑叶幕表面） */
const PANICLE_BUD_OUT = 0.55;
/** 实际叶幕包络净空（米——序基目标 = 〔y×方位〕扇区包络半径 + 此净空：序基
 *  清空**本扇区**叶幕极值〔杜鹃四轮校准实证机制第二消费〕；净空 0.8cm +
 *  卡半宽 ≤ 0.06 ⇒ bbox 增量 ≤ ~7cm/侧——w/h 族带余量内） */
const PANICLE_ENVELOPE_CLEAR = 0.008;
/** 包络推出 cap（米——深位簇的推出上限；q 门收到壳外带后实际触发面小） */
const PANICLE_ENVELOPE_PUSH_CAP = 0.15;
/** 包络高度桶数（topY 等分——桶内取幸存卡四角最大水平半径，桶间线性插值） */
const PANICLE_ENVELOPE_BUCKETS = 14;
/** 包络方位扇数（水平圆等分——扇内取极值 + 邻扇平滑；浅降视线的斜穿扇补偿） */
const PANICLE_ENVELOPE_SECTORS = 16;
/** 序位外向基向的冠径向偏置（簇切向 → 冠径向加权的确定性混合——枝端序外冠
 *  化读向；零 rng；gardenia 同值直承） */
const FLOWER_CROWN_RADIAL_BIAS = 0.5;

// ── uv 域常量（冻结接口 2——族内三域卡组规范第十→第十一数据点：阈值 3.0 / 6.0
//    承 pittosporum/viburnum/nandina/hibiscus/rosa/杜鹃/山茶/紫荆/栀子终态）──

/** 叶域 uv 常量（三域之一：叶域 v ∈ [0.0, 2.97]）：卡根（叶基）0.0 → 卡尖
 *  2.97（<3.0 守卫——与花域 v ≥ 3.0 严格隔离）；**u = 卡内横向 0–1 空间坐标**
 *  （r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质叶 SDF 卡心
 *  居中消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 花域 uv 常量（三域之二：花域〔序卡〕v ∈ [3.0, 5.95]）：卡根（序基）3.0 →
 *  卡尖（序顶）5.95（<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 逐卡相位**
 *  （候选 rand 卡内 6 顶点同值——花木族花/果卡契约〔**统计卡——014.10R 单朵
 *  卡心锚定修不适用**：方案 A 周期前提成立，横向空间坐标由 3b 位置投影重建
 *  s = dot(position, 同轴)/SYRINGA_FLOWER_CARD_W_MID〕；与对列叶卡 u 分立
 *  双契约） */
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
  /** 簇内卡发射掩码（每簇 K=10 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙
   *  ——Mid 掩码 j%2<1〔10 选 5 = 50%——族标准 Mid 子集语义对 K10 偶数组的整除档；
   *  序位末对首卡 j=8 恒入选 = 序身份 Mid 延续〕；候选生成/通透过滤/序位路由/rng
   *  消费对全候选照常，掩码只在烘焙阶段生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/路由照常），隔 stride 簇发射簇心代表
   *  壳卡（交叉双竖卡——叶域）+ default 花身份保留位（每个入选末两级枝端簇发射
   *  圆锥序面壳卡——花域） */
  shellCards: boolean;
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算锁定见
 * ../assets/asset_shrub_syringa.asset〔收尾 Step 对账〕；48 组合全表锁见
 * syringaLod 分件——基线成员行回填后经 harness 全表锁）：
 * - High 皮 3252（拓扑恒等不动：基盖 36 + 基干 432 + L1 480 + L2 576 + L3 576 +
 *   L4 1152〔segs 6 档〕）；Mid 皮 876 = 基盖 36 + 基干 216 + L1 240 + L2 384
 *   （径向原段 + 站点隔 1 抽 1 + L3/L4 末梢不发射〔末梢 Ø ≈ 2–4mm Mid 观距
 *   亚像素——族判据〕）；Low 皮 492 = 基盖 36 + 基干 216 + L1 240（基干 + L1
 *   极简管——族「基干 + L1」Low 骨架位）。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 2 < 1——10 选 5 = 50%，族标准 Mid 子集
 *   语义；序位 j=8 ⊂ 偶数集 ⇒ 每入门簇的 1 序 Mid 存活）。
 * - Low 卡 = **隔簇叶壳**（stride 2）+ **default 序面壳卡**（每个入选末两级
 *   枝端簇 1 序——花身份 Low 保留判例第五例：观花资产远读紫花冠混相经花域
 *   壳卡承载〔本资产紫花序卡为唯一花色远读承载位、无叶色键控承载位〕；人口
 *   ≈ High 序卡门基 1/2 ⇒ **Low 双卡几何互异**〔花域壳卡人口差——
 *   presetSplitsGeometry 的 Low 侧语义第四例〕；壳卡零 rng ⇒ Low 双卡 rng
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
    // 径向 6/5/4 原段 + 隔 1 抽 1（曲线弦近似）+ L3/L4 末梢管不发射（末梢
    // Ø ≈ 2–4mm Mid 观距亚像素；簇位/卡决策照常派生）+ 卡掩码 j%2<1（10 选 5
    // ——族标准 Mid 子集语义对 K10 偶数组的整除档；序位末对首卡 j=8 恒入选
    // = 侧芽序身份 Mid 延续）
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
  // 发射叶域交叉双竖壳卡 + default 每个入选末两级枝端簇发射圆锥序面壳卡（花身份
  // 保留——紫花远读唯一承载位）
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

/** Low 叶壳卡半幅余量（米）：对列大中近方卡自簇心的常态伸出 ≈ r̂×簇半径 + 卡长
 *  （0.08–0.16 宽 × 0.91–1.18 长宽比 → 卡长 0.073–0.189——大中卡档）——取
 *  0.12 使壳卡吞并簇半径 + 常态伸出代表域（**竖向居中锚定**下壳卡不涨出 High
 *  bbox，极值叶尖仍由 High 决定冠包络——Low 不涨出；gardenia 0.08 中卡 ↔
 *  viburnum 0.20 最大卡 之间的大中卡档） */
const LOW_SHELL_MARGIN = 0.12;
/** Low 每入选簇叶壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 叶壳卡宽轴比 = 1/aspect 域中值（同源派生——aspect 域 [0.91, 1.18] 单源，
 *  壳卡与烘焙卡比例同源，档间剪影语义一致；**sub-1.0 近方壳**——大中近方卡的
 *  Low 剪影读向；族先例同法） */
const LOW_SHELL_RATIO = 1 / ((0.91 + 1.18) / 2);

// ── 卡发射（组 1——对列叶卡 v∈[0.0,2.97] / 圆锥序卡 v∈[3.0,5.95]；两卡种同
//    emitCardSpatial 顶点流，u 语义按卡种分域：对列叶 = 横向 0–1 空间坐标 /
//    序卡 = 逐卡相位〔统计卡方案 A——014.10R 单朵锚定修不适用〕） ──

/**
 * 侧芽序位派生（**零 rng 确定性函数**——挂点第七式「侧芽大序·序直立·朵人
 * 30–100/序统计态」；High 烘焙序卡与 Low 序面壳卡同派生源——档间序位一致）：
 * - **序基 = 实际叶幕包络投影**（〔高度 × 方位〕扇区实际叶幕径向包络 + 净空
 *   0.8cm——build 从幸存卡逐高度桶 × 方位扇实测派生后传入；与 crownR 解析壳
 *   不同源——杜鹃四轮校准终态机制第二消费：序骑实际叶幕表面/微凸出，hab1
 *   「20–30 序/株集中枝上段」外显读向的工程面〕：外移量 = 簇位→包络面的距离
 *   差（cap PANICLE_ENVELOPE_PUSH_CAP 15cm），下限 PANICLE_BUD_OUT×簇半径
 *   （已出包络簇的常态外移——序微凸出叶幕表面），沿外向基向外移；
 * - **外向基向**：簇切向水平投影 + 冠径向偏置 0.5 的确定性混合（枝端外指读向
 *   ——序显于冠壳层外表面；近铅垂回退 posHash 方位盐）；
 * - **序轴直立/斜上姿态**：竖卡（长轴 UP）+ 外向基偏移承载斜上读向——卡内
 *   序轴倾斜归 3b SDF（viburnum「序轴竖直-微垂归 3b」同法）；
 * - **方位轴（卡水平宽向）**：序基确定性散列方位（posHash——零 rng，viburnum
 *   同法）；法线 n = axis×UP（水平——竖卡双面读向 + 方案 A 位置投影重建前提）。
 * 返回序位发射描述 { base, axis, panicleLen, width }（dims 由调用方传：High =
 * 候选抽样域映射 / Low = 域中值同源）。
 */
function paniclePlacementOf(
  cluster: {
    cx: number; cy: number; cz: number; radius: number;
    dirX: number; dirY: number; dirZ: number;
    /** 该高度×方位的实际叶幕径向包络 + 净空（序基投影目标面——build 从幸存卡
     *  逐高度桶 × 方位扇实测派生后传入；与 crownR 解析壳不同源） */
    envelopeR: number;
  },
  panicleLen: number,
  ratio: number,
): { base: THREE.Vector3; axis: THREE.Vector3; width: number } {
  const { cx, cy, cz } = cluster;
  // 外向基向：簇切向水平投影 + 冠径向偏置（近铅垂/近轴回退 posHash 方位盐）
  let outward = new THREE.Vector3(cluster.dirX, 0, cluster.dirZ);
  if (outward.lengthSq() < 1e-6) {
    const az = posHash(cx, cy, cz, PANICLE_AXIS_SALT) * Math.PI * 2;
    outward.set(Math.cos(az), 0, Math.sin(az));
  }
  outward.normalize();
  const radial = new THREE.Vector3(cx, 0, cz);
  if (radial.lengthSq() > 1e-6) {
    outward.addScaledVector(radial.normalize(), FLOWER_CROWN_RADIAL_BIAS).normalize();
  }
  // 序基 = 实际叶幕包络投影：外移量 = 簇位→包络面的距离差（cap 15cm），下限
  // 0.55×簇半径（侧芽位常态外移——序骑叶幕表面/微凸出）
  const clusterR = Math.hypot(cx, cz);
  const envelopePush = THREE.MathUtils.clamp(cluster.envelopeR - clusterR, 0, PANICLE_ENVELOPE_PUSH_CAP);
  const base = new THREE.Vector3(cx, cy, cz).addScaledVector(
    outward,
    Math.max(PANICLE_BUD_OUT * cluster.radius, envelopePush),
  );
  // 方位轴（卡水平宽向）：序基确定性散列方位（零 rng——viburnum 同法）
  const az = posHash(cx, cy, cz, PANICLE_AXIS_SALT + 3.7) * Math.PI * 2;
  const axis = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  return { base, axis, width: panicleLen * ratio };
}

/**
 * 分枝递归：level 0–3（L1–L4——**4 级链族默认**）；路径 = 起点方向 + 每步游走 +
 *  末级外拱下垂偏置（levels[].arch 沿 t 增强——「开展圆丛收缘外拱」的枝级梯度
 *  ）；起径 = 挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 × LEVEL_END_TAPER
 *  ；子枝挂点内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；**末两级簇位**（L3
 *  次级承 clustersL3 组 / L4 末级承 clustersL4 组——4 级链下末两级 = L3/L4）：
 *  K10 对列卡候选〔**decussate 对生对组织——5 对全偶数组**（顶芽缺席——FOC
 *  "terminal buds absent"：无 gardenia 式顶位单生槽；簇平面基 ⊥ 挂点枝切向：
 *  φ_j = ⌊j/2⌋×90° + (j mod 2)×180° + 微抖动——对内正对 180°/对间交互 90°；
 *  **序位路由位 = 末对首卡 j = K−2 = 8**——default 圆锥序卡的固定派生位，
 *  零 rng；j 偶 ⇒ Mid 掩码 j%2<1 恒入选〕〕；通透过滤在收冠后统一执行。
 *  **childPlan 过渡索引 = level+1**（L[level] 的子级消费 childPlan[level+1]——
 *  「逐过渡级一项」契约的正确过渡消费；nandina/hibiscus/rosa/杜鹃/gardenia
 *  修正位沿用）。
 *  **全枝散生中段簇位**（clusterInnerStartL3/L4 = 0.32/0.38 中段 + 末位簇 =
 *  枝端顶位〔**侧芽序位路由标记**〕；生成序枝端簇优先〔倒序〕——簇级抑制先
 *  保证枝端簇位，沿途簇让位）。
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
      // 末级外拱下垂：漂移随 t 增强（L1 斜出 → L4 末级外拱——开展圆丛收缘外拱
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
  //    〔clustersL4 组〕；末位簇 = 枝端顶位〔**侧芽序位路由标记**〕；生成序
  //    枝端簇优先〔倒序〕——簇级抑制先保证枝端簇位，沿途簇让位──
  const lastLevel = profile.levels.length - 1;
  const clusterCount = level === lastLevel - 1 ? profile.clustersL3 : level === lastLevel ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isLastLevel = level === lastLevel;
    const inner = isLastLevel ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isLastLevel ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，**顶位**——侧芽序位路由标记），其余自
      // inner 起均匀散布（+抖动）——**全枝散生中段挂点**（inner 0.32/0.38 中段
      // ——「叶对生全枝」读向 vs 杜鹃枝端簇生）；生成序枝端簇优先（倒序）——
      // 簇级抑制先保证枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（序位外向方位基；t 端点自动退化为单侧差分）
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
      const isTip = i === clusterCount - 1; // 顶位（spread=1——枝端位，零 rng）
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
       *  对生共享语义不变——osmanthus 冻结接口④消费-丢弃变体直接复制〔K10 全
       *  偶数组无顶位单生槽——j0–9 两两成对〕 */
      let pairRhat = 1;
      for (let j = 0; j < candidatesPerCluster; j++) {
        // decussate 对生对方位：φ_j = ⌊j/2⌋×90° + (j mod 2)×180° + 微抖动——对内
        // 两卡正对（相差 180° = 对生成对）、相邻对交互 90°（「叶对生」三源的几何
        // 落地——euonymus/viburnum/gardenia 后族内对生第四成员）；**方位公式零
        // rng**，jitter 每候选恰 1 次（序位槽 j8 照常消费——phi 值照用于簇平面
        // 方位，序位派生另有簇端函数）
        const phi =
          Math.floor(j / 2) * DECUSSATE_PAIR_STEP + (j % 2) * Math.PI + jitter(rng, DECUSSATE_JITTER);
        const wobble = randUnit(rng); // 2 次（对生自然不齐的弱球面抖动）
        // 外壳偏置（对内共享）：r̂ = mix(1−shellBias, 1, rng^γ)——对首卡消费落值、
        // 对次卡无条件消费后丢弃复用 1 次
        const rhatDraw =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        if (j % 2 === 0) pairRhat = rhatDraw;
        const rhat = pairRhat;
        // 对生偏移方向：簇平面辐射正对 + 沿枝向前倾（ALT_FORWARD_TILT——革质-
        // 厚纸质对生叶略前倾）+ 弱抖动
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(tangent.clone().multiplyScalar(ALT_FORWARD_TILT))
          .add(wobble.clone().multiplyScalar(ALT_WOBBLE))
          .normalize();
        const cardCenter = center.clone().addScaledVector(offsetDir, rhat * radius);
        // 卡尖方向：辐射外向 + 平展上举（革质对生叶平展层叠——PLANE_LIFT）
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
        // 落域**——两卡源共用同消费流（对列叶/圆锥序尺寸域在烘焙阶段按角色键控映射）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（对列叶卡 aLeafRand 相位/变奏——序卡 uv.u 同值双消费〔统计卡方案 A〕）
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
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + **末对首卡序位路由位 j = K−2 = 8**）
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
 * 拓扑：**落叶开展圆丛多干密丛发射**（6 干自基盘圆域发射 → 开展圆丛谱倾角
 * 〔stemLean 7–16°〕+ 外拱〔stemCurve 0.33〕→ 首过渡 ts 0.20 近地面分枝位
 * → L1–L4 四级链）→ 末两级（L3/L4）全枝散生中段簇位（432 位）→ K10 对列卡
 * 候选（5 decussate 对生对）→ 通透过滤（通道 + natural 密度场〔恒 natural
 * ——双 preset 卡内容分源不改包络〕）→ 掩码 → **双卡内容路由**（foliage 全
 * 对列叶卡 ∥ default 入门末两级枝端簇 j8 候选 → 圆锥序卡）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（盛花花叶同放满冠身份卡
 * ——**preset 只进消费后映射，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildSyringaGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = SYRINGA_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: SyringaCardPresetId = 'default',
): SyringaGeometryResult {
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
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 2.8 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——**仅密度场参考系**（物理冠幅涌现 = 干姿 + 枝级外拱 + 大中卡外伸 + 序位外冠共构，profile slot-0 注记档）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（6 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干直
  //    立后外拱〔stemLean 7–16° 开展圆丛谱 + stemCurve 0.33 外拱——「干自基部
  //    直立/斜升、外围微拱」Spec §3 + NC State Rounded, Spreading 的干姿侧〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（直立-斜出混合——开展圆丛谱）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——开展圆丛多干的倾角侧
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
        // 干外拱：漂移随 t 增强（先直立后外拱成开展圆丛——Rounded/Spreading；
        // 确定性零 rng）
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

    // ── 首过渡干→L1（childPlan[0]：ts 0.20 **近地面分枝位** + 1.0 延伸延续枝
    //    ——M14 多干丛生自低位分枝的灌木身份轴工程位：族谱系〔euonymus 0.18
    //    近地面密丛 ↔ 杜鹃 0.22 中低位 之间的 M14 中位〕──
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
        // 上冠侧枝：π 对生二列步进 + 开散混合（开展圆丛上段填充）；记账挂点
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

    // 枝干通道：基干基段保护带（初方向直线近似——开展丛下段通透带的通道侧）：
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
   *  抬升；0.50 M14 中位 = 多干丛生开展圆丛下段带的密度场侧。消费后映射——
   *  不破 rng 恒等） */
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

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——10 选 5；
  //    通透过滤对全候选照常执行 → Mid 存活卡 ⊂ High 逐位同位）；Low 壳卡模式不烘焙
  //    簇内卡（候选生成/通透过滤已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  // ── 实际叶幕径向包络（**序基外冠化的投影目标面**——杜鹃四轮校准终态机制第二
  //    消费）：**高度 × 方位双维扇区包络**（逐〔高度桶 × 方位扇〕取幸存卡四角
  //    最大水平半径，扇间邻域平滑、桶间线性插值）。一维高度包络不足（杜鹃四轮
  //    实测）：M14 中距视线在抵达序位高度前横穿**邻方位**冠面——序位清空本高度
  //    带的极值叶仍被邻扇外伸叶卡遮挡；双维扇区包络使序清空**自身扇区**的叶幕
  //    极值。参考壳 crownR 为解析近似（中带实际叶幕外伸超壳）。包络源 = 全幸存
  //    集（preset 无关——两卡同骨架同包络，序位恒等；幸存判定在读向映射之前，
  //    零 rng 派生；档位无关——幸存集三档同源，档间序位一致）──
  const env1d = new Array<number>(PANICLE_ENVELOPE_BUCKETS).fill(0);
  const env2d: number[][] = Array.from({ length: PANICLE_ENVELOPE_BUCKETS }, () =>
    new Array<number>(PANICLE_ENVELOPE_SECTORS).fill(0),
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
    const bucket = THREE.MathUtils.clamp(Math.floor((card.center.y / topY) * PANICLE_ENVELOPE_BUCKETS), 0, PANICLE_ENVELOPE_BUCKETS - 1);
    const sector = Math.floor(((Math.atan2(card.center.z, card.center.x) / (Math.PI * 2) + 1) % 1) * PANICLE_ENVELOPE_SECTORS);
    env1d[bucket] = Math.max(env1d[bucket]!, reach);
    env2d[bucket]![sector] = Math.max(env2d[bucket]![sector]!, reach);
  }
  // 扇区整理：空扇回退高度桶 1D 极值 + 邻域平滑（浅降视线的斜穿扇补偿——
  // 邻扇均值 85% 下限，确定性零 rng）
  for (let b = 0; b < PANICLE_ENVELOPE_BUCKETS; b++) {
    const row = env2d[b]!;
    for (let s = 0; s < PANICLE_ENVELOPE_SECTORS; s++) {
      if (row[s]! === 0) row[s] = env1d[b]!;
      const neighborAvg = (row[(s + 1) % PANICLE_ENVELOPE_SECTORS]! + row[(s + PANICLE_ENVELOPE_SECTORS - 1) % PANICLE_ENVELOPE_SECTORS]!) / 2;
      row[s] = Math.max(row[s]!, 0.85 * neighborAvg);
    }
  }
  /** （y, 方位 az）处的实际叶幕径向包络（扇区内取值 + 高度桶线性插值；
   *  下限 0.25×crownR——近地稀疏带不塌 0） */
  const envelopeAt = (y: number, az: number): number => {
    const sector = Math.floor(((az / (Math.PI * 2) + 1) % 1) * PANICLE_ENVELOPE_SECTORS);
    const t = THREE.MathUtils.clamp((y / topY) * PANICLE_ENVELOPE_BUCKETS - 0.5, 0, PANICLE_ENVELOPE_BUCKETS - 1);
    const i = Math.floor(t);
    const a = env2d[i]![sector]!;
    const b = env2d[Math.min(i + 1, PANICLE_ENVELOPE_BUCKETS - 1)]![sector]!;
    return Math.max(a + (b - a) * (t - i), 0.25 * crownR);
  };

  /** default 序卡路由（消费后映射——双卡 rng 恒等设计③；零 rng 确定性函数）：
   *  **末级枝端簇 + 冠壳外带门 + 候选末对首卡**（014.11 裁定 1——门语义消费
   *  沿承第四例）：末级簇位〔level === L4——「去年生枝」的末级延伸框架位〕
   *  且 **枝端位〔isTip——枝上段富集：hab1 双问 20–30 序/株集中枝上段 + FRPS
   *  侧芽抽生于去年生枝上段；顶芽缺席——terminal buds absent〕**且 **冠壳外带
   *  〔q ≥ FLOWER_SHELL_Q 0.72——簇心处于密度场外壳带的确定性判据；不重估
   *  阈值〕**——三重门全过簇的簇内候选序**末对首卡**（j = K−2 = 8——枝上段
   *  末节位的侧芽位，零 rng；j 偶 ⇒ Mid 掩码 j%2<1 恒入选）→ 圆锥序卡（1 卡
   *  = 1 序——序级统计承载，朵人 30–100/序统计态归 3b SDF）；其余候选全部对列
   *  叶卡（**花叶同放伴生叶零减载**——序卡 1:1 置换同位点叶候选，gardenia 置换
   *  守恒同法）。foliage 恒全对列叶卡（花路由结构性关闭）。**L3 次级枝端簇恒叶**
   *  （末级限定——序位限当年生-去年生转换的末级延伸层；首测 L3+L4 双级门序
   *  人口 32–52 超预期带 15–30 上沿 → 收到 L4 单级门，探针定档）。 */
  const lastLevel = profile.levels.length - 1;
  const isDefault = preset === 'default';
  /** 末级枝端 + 冠壳外带门（确定性零 rng；冠内深位簇〔含深位枝端簇〕恒叶——
   *  见上） */
  const inFlowerGate = (cluster: { level: number; isTip: boolean; center: THREE.Vector3 }): boolean =>
    cluster.level === lastLevel &&
    cluster.isTip &&
    qOf(cluster.center) >= FLOWER_SHELL_Q;
  /** 序卡路由判定（固定派生零 rng：末两级 + 枝端 + 冠壳层门三重门 + 候选末对
   *  首卡段 j = K−2） */
  const asFlowerCard = (card: CardCandidate, cluster: ClusterRecord): boolean => {
    if (!isDefault) return false;
    if (!inFlowerGate(cluster)) return false;
    return card.emitOrdinal === profile.clusterLeavesL4 - 2;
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
  /** 入门簇索引账（门基——isTip + q 门全过集；j8 存活的 High 序卡 ⊂ 本集、
   *  Low 序面壳卡 = 本集隔簇访问子集） */
  const flowerGateClusters: number[] = [];
  for (let ci = 0; ci < ctx.clusters.length; ci++) {
    if (inFlowerGate(ctx.clusters[ci]!)) flowerGateClusters.push(ci);
  }
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride（=2）簇交叉双竖对列叶壳卡（宽轴 = 簇切向水平投影
    //    / 其水平垂直——任意水平方位至少一卡正面可读）；簇位/簇半径与 High 同源，
    //    半幅吞并簇半径 + 常态伸出代表域（LOW_SHELL_MARGIN 0.12——大中近方卡档
    //    的竖向居中锚定壳）；比例 = 1/aspect 域中值 0.957 同源派生（**sub-1.0
    //    近方壳**）；v 域 = 叶域 [0.0, 2.97]（簇心代表对列叶卡——档间 SDF 同消费）
    //    + **default 圆锥序面壳卡**（每个入选末两级枝端簇 1 序——花身份 Low
    //    保留判例第五例：紫花冠混相的远读承载位；花域 v∈[3.0,5.95] + 序面位姿
    //    = High 序卡同派生源〔侧芽位 + 包络投影 + 竖卡，零 rng〕，序长 = 域中值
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
      // default 圆锥序面壳卡（花身份 Low 保留——每个入选末两级枝端冠壳层簇 1 序：
      // 侧芽位姿 = High 序卡同派生源，远读紫花冠混相的承载位）
      if (isDefault && inFlowerGate(cluster)) {
        const placement = paniclePlacementOf(
          {
            cx: cluster.center.x, cy: cluster.center.y, cz: cluster.center.z, radius: cluster.radius,
            dirX: cluster.dir.x, dirY: cluster.dir.y, dirZ: cluster.dir.z,
            envelopeR: envelopeAt(cluster.center.y, Math.atan2(cluster.center.z, cluster.center.x)) + PANICLE_ENVELOPE_CLEAR,
          },
          SYRINGA_FLOWER_CARD_W_MID, // 序长 = 序卡宽域中值同源（Low 壳档）
          (PANICLE_RATIO_MIN + (PANICLE_RATIO_MIN + PANICLE_RATIO_SPAN)) / 2, // 径/长比域中值同源
        );
        const halfW = placement.width / 2;
        const r0 = placement.base.clone().addScaledVector(placement.axis, -halfW);
        const r1 = placement.base.clone().addScaledVector(placement.axis, halfW);
        const t0 = r0.clone().addScaledVector(UP, SYRINGA_FLOWER_CARD_W_MID);
        const t1 = r1.clone().addScaledVector(UP, SYRINGA_FLOWER_CARD_W_MID);
        // u = 逐卡相位（统计卡方案 A 契约——Low 壳卡相位 = 簇心散列身份，零 rng）
        emitCardSpatial(
          cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1,
          placement.axis.clone().cross(UP).normalize(),
          shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 2), true,
          FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw,
        );
        flowerCards++;
        clusterLeaves[ci]!++;
        cardRhat.push(1);
        flowerCardClusters.push(ci);
      }
    }
    leafCards = shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER;
  } else {
    // ── 簇内卡烘焙（双卡内容路由——preset 只进消费后映射，零新增 rng）：
    //    foliage = 全对列叶卡 ∥ default = 入门末两级枝端簇末对首卡 → 圆锥序卡
    //    + 其余全对列叶卡。尺寸域键控映射：对列叶卡 = profile
    //    leafWidth/leafAspect 域（0.08–0.16 × 0.91–1.18 对列大中近方卡——
    //    **sub-1.0 宽>长主段**）/ 圆锥序卡 = 序长 0.10–0.16 × 径/长比 0.60–0.75
    //    （同一 widthU/aspectU 抽样值的两域改写——消费数不变）──
    for (const card of bakedCards) {
      const cluster = ctx.clusters[card.clusterIndex]!;
      // 双卡内容路由（固定派生零 rng：末两级 + 枝端 + 冠壳层门三重门 + 候选末对
      // 首卡 j = K−2）
      const asFlower = asFlowerCard(card, cluster);
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      if (asFlower) {
        // ── 圆锥序卡（v∈[3.0,5.95] 花域——**竖卡**：序基 = 侧芽位实际叶幕包络
        //    投影派生〔零 rng〕、法线水平 n = axis×UP〔方案 A 位置投影重建前提
        //    ——3b import SYRINGA_FLOWER_CARD_W_MID 归一〕；序长 0.10–0.16 ×
        //    径/长比 0.60–0.75 尺寸域消费后映射；根边过序基自枝上段向上伸序长
        //    ——序轴直立/斜上姿态〔竖卡 + 外向基偏移，卡内倾斜归 3b SDF〕；
        //    u = 逐卡相位〔统计卡方案 A——014.10R 单朵锚定修不适用〕）──
        const panicleLen = PANICLE_LEN_MIN + card.widthU * PANICLE_LEN_SPAN;
        const ratio = PANICLE_RATIO_MIN + card.aspectU * PANICLE_RATIO_SPAN;
        const placement = paniclePlacementOf(
          {
            cx: cluster.center.x, cy: cluster.center.y, cz: cluster.center.z, radius: cluster.radius,
            dirX: cluster.dir.x, dirY: cluster.dir.y, dirZ: cluster.dir.z,
            envelopeR: envelopeAt(cluster.center.y, Math.atan2(cluster.center.z, cluster.center.x)) + PANICLE_ENVELOPE_CLEAR,
          },
          panicleLen,
          ratio,
        );
        const halfW = placement.width / 2;
        const r0 = placement.base.clone().addScaledVector(placement.axis, -halfW);
        const r1 = placement.base.clone().addScaledVector(placement.axis, halfW);
        const t0 = r0.clone().addScaledVector(UP, panicleLen);
        const t1 = r1.clone().addScaledVector(UP, panicleLen);
        const n = placement.axis.clone().cross(UP).normalize(); // 水平法线——竖卡双面读向 + 方案 A 前提
        emitCardSpatial(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, true, FLOWER_UV_V_BASE, FLOWER_UV_V_TIP, hw);
        flowerCards++;
        clusterLeaves[card.clusterIndex]!++;
        cardRhat.push(card.rhat);
        flowerCardClusters.push(card.clusterIndex);
      } else {
        // ── 对列叶卡（v∈[0.0,2.97] 叶域——簇平面辐射正对 + 前倾 + 平展上举：
        //    卡根坐 r̂×簇半径位、卡尖沿 cardDir 放射外倾；全幅滚转已入 side）；
        //    卡宽 0.08–0.16 × 长宽比 0.91–1.18 = profile 契约域消费后映射
        //    （**sub-1.0 宽>长主段**——宽端肾形-宽卵身份锚；default 伴生叶与
        //    foliage 对列叶同域零键控——两卡源叶冠同绿）；u = 卡内横向 0–1
        //    空间坐标 ──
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
  if (!geometry) throw new Error('程序化资产 asset_shrub_syringa 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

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
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（3252 恒等）、组 1 = 卡组（三角 = (对列叶 + 圆锥序)
  // 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}
