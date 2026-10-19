/**
 * runtime/procedural/tree/syringa/syringaShapeProfile —— 紫丁香 shapeProfile
 * 数值面（T014.11 Step 2，灌木家族契约**第十一实例化 = 定稿后第九纯消费成员**
 * ——契约 = ../shrub/shrubShapeProfile（ShrubShapeProfile 定稿 2026-10-05；
 * 本文件**零字段增删/改名/类型变化纯消费**——51/51 逐字段消费复核（9 接口 51
 * 声明属性：槽 profile 侧 46 + preset 维 5；014.2 定稿消费复核 + 014.3–014.10
 * 纯消费八例后**本例 = 纯消费第九例**〔任务书待裁决位 10 预期〕——稳定性第十
 * 轮验证续证）；若现字段缺口即停手报主代理走 D31.2，不静默改契约。**本例
 * 结论：零缺口**——多干丛发射 4 级链（gardenia/rhododendron/camellia 同构）
 * + **对列卡**（euonymus 首例 + viburnum 第二例 + gardenia 第三例后**第四
 * 消费者 = Oleaceae 木犀科首例**：对生叶序 FRPS/FOC/NC State 三源 + 照片
 * 五帧）+ **sub-1.0 宽>长单叶卡族内第二例**（nandina 伞形复叶首例后首张
 * 单叶——FRPS「宽常大于长」原句）+ **圆锥序卡第三消费者**（跨族
 * lagerstroemia 首例 → viburnum 第二例 → 本例）+ **挂点第七式**（「侧芽
 * 大序·序直立·朵人 30–100/序统计态」——组合内挂点参数位新位点，非契约
 * 字段诉求）+ 外冠壳路由门 FLOWER_SHELL_Q（q≥0.72）**消费第四例**（门
 * 语义消费、不新建门、不重估阈值——杜鹃/山茶/栀子链后）+ 枝龄 v 域门控
 * **两段谱第十一式**（当年生绿-绿褐 ↔ 老枝灰褐-灰白——v 域门控架构沿承
 * euonymus 式）全为契约内参数位。**灌木族第十一成员**（族内**观花子域
 * 第七例**〔轻轨常轨第五例〕+ **木犀科 Oleaceae 族内首例**〔第十一科——
 * 项目级 fraxinus/ligustrum/osmanthus 三乔木后族内首例〕+ **紫花色谱位
 * 首例**〔族内既有红/粉/紫红/白谱系外蓝紫新位——crownBlossom 族内首蓝紫
 * 主导冠色行，lgr 跨族紫端 B−R≥+6 先例对位〕+ **春花轴第二例**〔杜鹃
 * 4–5 月同式，花期轴谱内不新开〕+ **北方春花身份**〔FRPS「长江以北各
 * 庭园普遍栽培」〕+ 卡序 default 盛花 ∥ foliage 惯例第七例 + 果不建模
 * 第十二例 + 落叶无 winter/autumn 卡〔hibiscus/rosa/cercis 处置沿承〕）。
 *
 * 职责：紫丁香 *Syringa oblata* Lindl.（木犀科丁香属——落叶灌木或小乔木）
 * 枝干 / 包络 / 叶簇与侧芽花序位参数的**数值面**。全部数值依据
 * docs/research/syringa-reference.md（**Spec Version 1.0**，2026-10-18
 * 落盘——主代理 D38 采样终审通过零修正；开工前 Spec Version 一致性校验
 * 通过〔任务书头 @1.0 = 当前 Spec 1.0〕）紫丁香自己的现实事实重定；逐
 * 字段三标注之一 + Evidence Status 同族先例组织。**先例的数值是证据不是
 * 家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（014.11 任务书待裁决位，2026-10-18——执行
 *    依据不再复议）──
 *   花建账 = 圆锥序卡·1 卡 = 1 序·序级统计档（裁定 1：三判据全过——FRPS
 *   「长江以北各庭园普遍栽培」+ NC State "Fragrant, Good Cut, Showy" /
 *   春 4–5 月身份季主窗 / 紫色谱位 + 圆锥序大序 + 瓣基数 4 族内首例三重
 *   独有；花冠总长 1.1–2 cm 低于真比例链下界 3.5 cm ⇒ 非真比例单卡——
 *   viburnum 7 mm / cercis 1–1.3 cm 统计档同尺寸级双先例带内；挂点判
 *   **新式第七式**「侧芽大序·序直立·朵人 30–100/序统计态」〔FRPS「圆锥
 *   花序直立，由侧芽抽生」＝FOC "Panicles erect, lateral" 双志书逐字 +
 *   fl1「顶芽已分化为叶/枝」侧芽真实位明读〕；外冠壳路由门 FLOWER_SHELL_Q
 *   （q≥0.72）消费第四例〔花叶同放新叶同展、冠内有叶幕——动因域命中〕；
 *   蕾深紫红→开淡紫→末花淡褪三时点色变链〔转色梯度源候选 = 序内 tl，
 *   见模块头序卡记档〕）；朵级 = 4 裂色点统计表达零承诺〔cos4θ 弱表达归
 *   3b——跨族 osmanthus 方法先例〕）；芳香记档不建模〔osmanthus/gardenia
 *   先例链〕）；卡序 = default 盛花花叶同放 ∥ foliage 纯叶（裁定 2：惯例
 *   第七例——FRPS 属句「与叶同时抽生或叶后抽生」无先花后叶表述 + hab1/
 *   fl2/bud 三帧双问花叶同放 ⇒ 非 cercis 减载型；Low 档花面壳卡保留 ⇒
 *   双卡几何互异第四例〔hibiscus 首例 + rosa 第二 + 栀子第三链续——本
 *   资产紫花序卡为唯一花色远读承载位、无叶色键控承载位〕）；序卡几何
 *   语言 = 圆锥序卡第三消费者（裁定 3：lagerstroemia 序级三层〔主轴列 +
 *   侧枝列梳 + 锥形包络 + 轴尖裸段封顶〕直接复用 + viburnum 复制路径续
 *   ——3a/3b 位，本文件只承 presets 双卡组织与序卡记档带；014.10R 修复
 *   面 = 统计卡族不受单朵卡心锚定修 + fat 对称阈补偿公共修消费〔Step 3b
 *   落地〕、白瓣短波吸收不适用〔紫谱〕）；叶语言 = 对列卡第四例（裁定 4
 *   ：挂点律同族〔对生 Oleaceae 属征双志书 + NC State + 照片五帧〕——
 *   kaizuka 判据路径成立；差分位 = 卵圆-肾形 sub-1.0 宽>长单叶卡〔FRPS
 *   「宽常大于长」+ FOC "usually slightly broader than long" + Bean's
 *   "often considerably wider than long" 三源〕+ 心形-截形基 + 短凸尖-
 *   长渐尖先端 + 全缘零齿载波〔pittosporum 全缘锁谱续——种级无明写三源
 *   构成记档同 gardenia〕+ 上面深绿/下面淡绿颜色二面 + 革质-厚纸质端 +
 *   **K 按叶幅负调**〔工程主域 4–10(–12) cm 大中卡档——euonymus K12 小叶
 *   ↔ viburnum K8 大叶谱位间取 **K10**〕）；var. alba 域外记档归族门
 *   变体线（裁定 5——presets 主锚原种紫花谱钉死；花色全域翻转非参数位
 *   变体）；果不建模第十二例（裁定 6：三判据否决——中国语境无观果句
 *   〔FRPS 用途句全为 SO₂ 净化/芳香油/代茶〕+ 果期 6–10 月与 4–5 月身份
 *   季错开 + 族内无独有观果语义）；皮不立号 + 枝龄两段门控第十一式（
 *   裁定 7：当年生绿-绿褐嫩端 ↔ 老枝灰褐-灰白端——两色字段承载谱系两端
 *   ；皮孔 Verified 志书正句〔「小枝较粗，疏生皮孔」〕但近景亚像素档 =
 *   身份记档不建模〔rosa 皮刺/托叶亚像素否决判例法〕；幼部腺毛亚像素
 *   同判）；落叶季相 = 无 winter 卡 + **无 autumn 键**（裁定 8：秋色红叶
 *   双源直句〔NC State "only lilac with any appreciable autumn color" +
 *   Bean's "turn red"〕**记档归族门季相线候选**——花身份资产季相键控无
 *   族内先例；无 autumn 键 ⇒ presetSplitsGeometry 人口不触发〔default ∥
 *   foliage 双卡几何互异由 Low 花面壳 + 卡人口层承载——hibiscus 先例
 *   机制〕）；体量 = 工程主窗 2–4 m 多干丛生（裁定 9：志书 5 m 为域外
 *   老株端）+ **M14 中大档第四例观花**（主体 ~2.8 m × 5.2 ≈ 14–15 m²
 *   ——hibiscus/山茶/紫荆中大窗链续；多干丛生 4–10 干族核心骨架沿承）
 *   + 朵级统计档判读 2 m 超近帧纪律 + 序级判读中距帧 + crownBlossom
 *   紫花键登账〔键级计数现值对账留执行会话 Step 1——speciesRegistry
 *   不在本步 read-set〕；契约零改动纯消费第九例 + registry 单行轻轨
 *   常轨第五例（裁定 10——本文件执行；taxonomy Oleaceae 族级共享面加行
 *   归 Step 3a 入口面，本步只落 profile）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花花叶同放 ∥ foliage 纯叶——
 *    「同槽同消费次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承
 *    014.1 双包络 / 014.2–014.10 双卡分源同法第十例）──
 *   ① 骨架 / 干 / 枝 / 簇位 / 叶位 / 花位候选生成**全程不读 preset**——
 *      两卡源逐位同流（同 seed 同骨架：皮组 X/Z 逐位相等——测试锁；皮面
 *      跨卡恒等 3252 = bark 不读 preset 的结构性保证）；② 每簇位卡候选
 *      K = clusterLeavesL3/L4 = 10（结构计数类：槽间恒等**且卡源间恒等**
 *      ——K 不进卡分源表 = 恒等的结构性保证，schema 封闭无结构计数字段）
 *      ，每候选固定消费 8 次 + 通透 roll 每候选无条件 1 次（3a 口径沿族
 *      先例）；**花位 = 侧芽序位派生零 rng**（挂点第七式：枝上段簇位 ×
 *      侧芽位固定派生〔顶芽缺席——FOC 属级 "terminal buds absent" [2] +
 *      fl1 二读 [7]；序直立 [3]〕入门〔**q ≥ 0.72 外冠壳路由门
 *      FLOWER_SHELL_Q**，门语义消费〕候选路由——posHash 零 rng；Mid 掩码
 *      j%2<1 下的序位安全位选择归 3a；**K = 10 = 5 对生对**——对生 Oleaceae
 *      对组织〔decussate 十字交互对生成对，3a 零 rng 确定性实现〕）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增
 *      rng）：default = 入门枝上段候选 → 圆锥序卡（v∈[3.0,5.95] 花域
 *      ；**花叶同放伴生叶零减载**——序卡 1:1 置换同位点叶候选〔gardenia
 *      置换守恒同法〕）；序卡人口预期 15–30 序/株〔hab1 双问 20–30 序/
 *      株集中枝上段 [7]——3a 探针回填〕）；foliage = 恒全对列叶卡（花
 *      路由结构性关闭）⇒ 同槽两卡源 rng 消费次数逐位恒等；对账不变量：
 *      foliage.leafCards = default.leafCards + default.panicleCards（同
 *      存活集 + 路由零 rng 的守恒；**1:1 置换守恒**——High/Mid 总面与卡
 *      无关；Low 档花面壳卡保留 ⇒ 双卡几何互异〔hibiscus/rosa/栀子链
 *      第四例〕）。**包络恒 natural**（两卡均 envelopeType='natural'——
 *      花相类 preset 经卡内容分源不改包络，消费实证第九例；无 clipped
 *      卡〔消费形制 = 北方庭园自然开展圆丛——绿篱修剪态归散布线〕）；
 *      shearedSurface 两态零占位（专路不实现）。
 *
 * ── 序卡记档带（圆锥序卡 3a/3b 消费面——非契约字段，数值依据本 Spec；
 *    边界：序卡宽单源与三域卡组 v 域由 3a 定，参数面不越界）──
 *   序形径长比主带 **0.60–0.75**（裁定 3① 定档：FRPS「近球形或长圆形」
 *   [3] 原句带内——lgr 窄塔 bf/tf>1.5 ∥ viburnum 宽塔 0.9 之间的中段
 *   偏窄端；照片 6–15 cm 单序 [7]）；序尺度 4–16(–20) cm 序长域 [1][3]
 *   [5] → 序卡宽 ~0.10–0.16 m 档（3a 单源定值）；**转色梯度源 = 序内
 *   tl**（圆锥序自基向顶开放时序——viburnum「转色梯度源按花序发育时序
 *   结构选型」先例对位）：**蕾端富集靠序顶**（hab1 双问「顶端未开紫红
 *   色花蕾 + 淡紫粉盛花」[7] 照片读向——序基开淡紫 → 序顶蕾深紫红；
 *   朵内转色零承诺——pittosporum/gardenia 人口层场先例纪律）；末花淡褪
 *   近白端入谱内统计变奏（牡丹江末花帧 [7]——非独立时点键控）；喉部深
 *   紫点 / 药黄 = 亚像素-弱表达位候选记档（蕊 2 内藏药黄 [1][3]——
 *   nandina 果 5–8 mm 零承诺同类，3b 可选弱表达不承诺）。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/
 *    syringaShapeSlots.test.ts 逐项断言锚数据〔参数面自检：模块头摘要
 *    vs 数据行一致性 + 拓扑展开，拦截笔误类缺陷——012.1 childPlan 笔误
 *    实证〕）──
 *   基干 = 6 干（NC State "Multi-trunked, Rounded, Spreading" [5] +
 *   hab1 4–6 / hab2 5–10+ / bud 十余干三帧双问 [7]——干数绝对档志书
 *   零句 Unknown → **工程定档 6**〔4–10 干带内中位：M14 2–4 m 体量档
 *   + 预算位——hibiscus/rhododendron/camellia/gardenia 6 干同档先例〕）
 *   → 枝级展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 均匀叉〔各含末位
 *   1.0 延伸延续枝〕——4 级链族默认）；
 *   簇位 = L3 48×3 + L4 96×3 = **432**（末两级挂簇——L3 次级/L4 末级）；
 *   卡候选 = 432 × K(=10) = **4320**（双卡分源共用；K = 10 = 5 对生对
 *   ——真叶 4–10(–12) cm 对生叶列节距 × 卡长 ⇒ 数节/卡长的质量单元
 *   口径〔euonymus K12 = 6 对 ↔ viburnum K8 = 4 对——大中卡带内取 5 对
 *   〕）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×6×2 + L1 12×5×4×2 + L2 24×4×3×2 +
 *          L3 48×3×2×2 + L4 96×3×2×2 = **3252**；
 *   High 总面结构性上限 = 皮 3252 + 卡候选 4320×2 = **11892 ≤ 灌木带
 *   20000**（100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖
 *   实测）。
 *
 * ── LOD 候选带与预算带第十一数据点预记（lod-spec §5.2 灌木行——High ≤
 *    20000 / Mid 2500–5000 / Low 800–1600；实测锁定归 3a 探针回填）──
 *   先验起点 = 基线带（**密度/卡尺度初值从 shrub-engineering-baseline
 *   .json 工程基线带起步**——tree.md §Step 2 先验句）：结构最近构型 =
 *   viburnum 行（**圆锥序卡 + 对列卡同组合唯一先例**——6 干同拓扑档 +
 *   大中卡；其实测 High 5362–6170 / Mid 3646–4714 / Low 1328–1476 全落
 *   带）+ gardenia 行（6 干 / 簇位 432 / 皮面近同构——High 6154–7976 /
 *   Mid 2506–3542 / Low 1102–1208）；本例 K10（vs gardenia K9）+11% 卡
 *   基数 → 预期 High ~6800–8800 / Mid ~3350–3950 / Low ~1200–1400 全
 *   落带（密生带成员策略 band/band 预期）；越带报回主代理不自行调带。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——第十一成员：从族工程
 *    基线 shrub-engineering-baseline.json 族带起步 + 簇尺度换算纪律
 *    precedents/shrub.md）──
 *   密度基调 = **开展圆丛满冠密丛**（NC State "Rounded, Spreading" [5]
 *   + hab1/hab2 开展圆丛-馒头形冠双问 [7] + 花叶同放满冠相）→
 *   canopyDensity **0.92**（密生带中位：euonymus/rhododendron/camellia/
 *   gardenia 0.92 同带起步；疏密差异归槽 6/7 显式覆写 0.78/0.95）；
 *   cardKeepRatio **0.90**（族先例带中位——nandina/hibiscus/rosa/
 *   rhododendron/camellia/gardenia 0.90 同档）；clusterMinSeparation
 *   **0.13**（簇尺度换算纪律：簇 nominal 半径 0.085–0.135 ≈ 介于
 *   euonymus/gardenia/rhododendron/camellia 有效档 0.12 ↔ viburnum 0.14
 *   之间——同带换算档；对列卡近平面 → 共位剔除须保中心距 ≥ ~0.4× 卡
 *   半宽〔0.13×(ri+rj ≈ 0.17–0.27) ≈ 2.2–3.5 cm ≥ z-fighting 下限〕）；
 *   channelRadius **0.08**（M14 2–4 m 档干径同比〔~2–5 cm 基径〕+ 中大
 *   卡半宽 0.04–0.08 的换算——camellia 0.055〔2.5 m〕↔ viburnum 0.10
 *   〔4.5 m〕之间的 2.8 m 档）+ channelLengthRatio 0.35（中档）。对列
 *   大中卡尺度 = 真叶**幅宽 4–10(–12) cm × ≈2 家族单叶映射系数**（对生
 *   对组织合并——euonymus 对列卡首例口径；卡 = 叶量质量抽象非等比复刻）
 *   → **卡宽 0.08–0.16**（大中卡档：euonymus 0.04–0.06 小卡 ↔ viburnum
 *   0.09–0.16 大卡带内——幅宽上端 10–12 cm ×2 = 0.20–0.24 密生丛面卡叠
 *   工程收敛至 0.16 记档；**sub-1.0 宽>长卡身份**：长宽比域 0.91–1.18
 *   〔真叶宽长比主带 0.85–1.1 [7] 取倒数的配对推断带——肾形宽端 sub-1.0
 *   主段 + 近等端〕，族内首张 sub-1.0 单叶卡——nandina 伞形复叶后）；
 *   卡内卵圆-肾形轮廓 + 心形-截形基 + 短凸尖-长渐尖先端 + 全缘零齿 +
 *   上面深绿/下面淡绿二面 + 革质-厚纸质端归 3b SDF 内部——契约「真叶
 *   微观细节由 SDF 内部承载不进本域」。实测偏差 3a 探针回调记档（涌现
 *   值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（志书零句——hab1 4–6 / hab2 5–10+ / bud 十余干
 *   三帧双问 Verified → **工程定档 6**〔4–10 干带内中位 + 预算位；M14
 *   体量档六干同档先例〕）；分枝角绝对值（全源零句——「干自基部直立/
 *   斜升、外围微拱」Spec §3 定性 Verified [7] → 工程定档 stemLean 7–16°
 *   开展圆丛谱〔rosa 5–13 直立 ↔ rhododendron 7–14 开张 ↔ camellia
 *   9–16 密圆冠 M14 之间的开展中带；探针回调〕）；花序被覆率数值（无
 *   权威直句——hab1 双问 20–30 序/株集中枝上段 Verified → 观花表达密度
 *   走序卡人口档 + 远读 crownBlossom 承载）；蕾/开/末三时点人口配比
 *   （照片三时点承证无频谱 → 工程统计谱——3b aLeafRand 消费）；嫩绿
 *   新叶色值（hab1「新叶嫩绿同展」双问 [7]——3b 统计谱内变奏候选，不
 *   立键）；枝干色端 hex（定性三源 Verified 无 hex → 工程端记档）。
 *   不建模：果（裁定 6 三判据否决第十二例——蒴果 1–2 cm 光滑，ler 紫
 *   黑蒴果同判先例）；winter 卡 + autumn 键（裁定 8——落叶处置沿
 *   hibiscus/rosa/cercis；秋色红叶双源直句记档归族门季相线候选——花
 *   身份资产季相键控无族内先例）；白丁香 var. alba（裁定 5 域外记档
 *   归族门变体线——presets 主锚原种紫花谱钉死）；朝鲜丁香/朝阳丁香
 *   dilatata + 欧丁香 S. vulgaris + 杂种园艺群（近缘域界域外——差分
 *   判据叶宽/花期双源钉死）；芳香（FRPS 用途句 + NC State Fragrant——
 *   非视觉身份轴记档不建模〔osmanthus/gardenia 先例链〕）；朵级细构
 *   （细管 0.8–1.7 cm + 4 裂直角开展先端兜状内弯 + 药黄内藏——统计档
 *   零承诺，cos4θ 弱表达候选归 3b）；喉部深紫点（fl2 双问——亚像素弱
 *   表达位候选记档不承诺）；皮孔细点 + 幼部腺毛（Verified 志书正句但
 *   近景亚像素档——rosa 皮刺/托叶亚像素否决判例法同判）；托叶状小叶
 *   （Oleaceae 无托叶——不适用）；修剪态/绿篱消费形制（clipped 不建
 *   ——归散布线）。
 *
 * 边界：紫丁香资产私有数值面——不进 ProceduralBuild 公共签名（build
 *      消费 params.preset 按卡内容分源路由〔default/foliage 结构级——
 *      骨架共享 rng 恒等〕+ slot→profile 路由，见 assets/
 *      asset_shrub_syringa.asset，Step 3a 交付）；**三域卡组 v 域（对列
 *      叶卡 [0,2.97] ∥ 序卡 [3.0,5.95] ∥ 皮 [6.0,6.97]——阈值 3.0/6.0
 *      沿族规范）与序卡宽单源（序长 4–16(–20) cm 档 + 径长比 0.60–0.75
 *      记档带）由 3a 几何导出、参数面不越界**；M14 主机位档（族内中大
 *      窗观花第四例——hibiscus/山茶/紫荆链续位；VIEW_TARGET_Y 归 3c）
 *      ；紫花远读 crownBlossom 冠色行承载（紫花键登账——键级计数现值
 *      对账留执行会话 Step 1，本步 read-set 纪律不读 registry）；taxonomy
 *      Oleaceae 木犀科族级共享面加行归 Step 3a 入口面（本步只落
 *      profile）；比率字段以 heightDomain 涌现树高为基；角度字段以度存
 *      、弧度算（childPlan.phaseStep 弧度口径）；颜色字段为 sRGB hex
 *      （0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双卡分源键（014.11 待裁决位 2——**卡序惯例第七例**：default =
 *  盛花身份卡（春 4–5 月身份季——花叶同放满冠相：hab1「淡紫-紫粉盛花 +
 *  新叶嫩绿同展」双问 [7]，枝上段直立圆锥序群 + 深绿叶幕，观花资产
 *  default 即身份卡〔散布链恒 default〕）∥ foliage = 纯叶无花态（T024
 *  'foliage' id 域消费者——hibiscus/rosa/rhododendron/camellia/cercis/
 *  gardenia 后第七例）；命名沿 yedoensis/…/gardenia presetSplitsGeometry
 *  先例。无 clipped 卡、无变体卡（var. alba 域外——裁定 5）、无 autumn
 *  键（裁定 8 ⇒ presetSplitsGeometry 人口不触发）。 */
export type SyringaCardPresetId = 'default' | 'foliage';

/** 对生二列方位步进（π = 180°——紫丁香「叶对生」FRPS 属句 [4] ＝ FOC
 *  "Leaves opposite" [2] ＝ NC State Opposite [5] 三源（Oleaceae 木犀科
 *  属征）+ hab1/hab2/bud/lf1/fl2 照片五帧对生十字交互读向 [7]；**族内
 *  对生第四成员 = Oleaceae 首例**（euonymus 首例 → viburnum 第二例 →
 *  gardenia 第三例 → 本例——kaizuka 判据路径第四消费者：挂点律同族同类
 *  成立 + 形差分超参数位改写）。3a 确定性消费零 rng；簇内卡候选方位语言
 *  （对生对组织——decussate 十字交互对生成对，K10 = 5 对）同律归 3a。 */
const OPPOSITE_PHASE_STEP = Math.PI;

/**
 * 双卡分源切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双卡源 rng 消费恒等的
 * 结构性保证，见模块头设计 ①②③；测试锁 schema 封闭）。**两卡源包络恒
 * natural**：花相卡经卡内容分源不改包络（序卡人口〔default〕与叶冠〔两卡
 * 同绿〕挂同一多干开展圆丛发射骨架——包络参考系 = 槽 profile 的
 * envelope* 字段组不变）；shearedSurface 两态零占位（专路不实现——契约
 * doc 泛化句消费实证第九例）。
 */
export const SYRINGA_CARD_PRESETS: Record<SyringaCardPresetId, ShrubEnvelopeSwitch> = {
  /** default = 盛花身份卡（卡序惯例第七例）；圆锥序卡人口 = 入门枝上段
   *  候选（q ≥ 0.72 外冠壳路由门 FLOWER_SHELL_Q——门语义消费）侧芽位路由
   *  （挂点第七式，posHash 零 rng），3a；蕾-开-末三时点色变链（转色梯度源
   *  = 序内 tl，蕾端富集靠序顶——模块头序卡记档带）+ 朵级 4 裂统计色点归
   *  3b 键控——色锚 SYRINGA_PRESET_COLOR_ANCHORS。 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** foliage = 纯叶无花态（T024 'foliage' id 域——非盛花读向的绿叶冠；花
   *  路由结构性关闭〔恒全对列叶卡〕）。包络与 default 逐字段相同（卡内容
   *  分源——零包络差异）。 */
  foliage: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**北方庭园中龄多干开展圆丛盛花个体**——
 * 树高锚 **2.8m**（工程主窗 2–4m〔裁定 9——NC State 园艺典型 8–12 ft ≈
 * 2.4–3.7m [5] + Bean's 10–12 ft [6] + 照片 2–3m [7] 的主窗；志书「高
 * 可达 5 米」[1][3] = 域外老株端记档〕中位段、**M14 中大档**主体 ~2.8m
 * × 开展幅 ≈ 14–15m²）、**多干开展圆丛包络**（Multi-trunked, Rounded,
 * Spreading [5] + hab1/hab2 开展圆丛-馒头形冠三帧双问 [7]——干数工程
 * 定档 6〔4–10 干带内中位〕；w/h **1.00** ⊂ 本资产裁定谱 [0.88, 1.14]
 * ⊆ 族工程带 [0.74, 1.22]〔NC State 高幅同带 ≈1 [5] + hab1/hab2 开展
 * 圆丛近等——w/h ≈1 主锚〕）、密丛 0.92、**对列大中卡**（π 对生二列
 * 步进 + K10 = 5 对生对——**sub-1.0 宽>长卡族内第二例/首张单叶**）+
 * **侧芽圆锥序卡**（枝上段簇位 × q≥0.72 门 × 侧芽位派生——挂点第七式，
 * 序卡人口 15–30 序/株预期）。结构计数类（basalStemCount / stems·levels
 * radial·segs / childPlan / 簇位数 / K / stemRank 数组长度）与叶身份类
 * （对列卡尺寸 / 长宽比域 / 枝干色组）全槽恒等；槽差异全部落连续形态
 * 参数。
 */
export const SYRINGA_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **2.8m**（M14 工程主窗 [2.0, 4.0]
   *  〔裁定 9——志书 5m 域外老株端 + 园艺典型 2.4–3.7m [5][6] 的工程窗〕
   *  中位段；全槽域 ⊆ [2.0, 4.0]）。**同源风动树高锚**：3b 材质摆幅归一
   *  直读本域涌现值（M14 档体量摆幅档归 3b）。【体量域机制 = 家族共性
   *  候选；域锚 = 紫丁香特有（NC State/Bean's/照片三源 Verified [5][6][7]
   *  的工程主窗中位段映射）】 */
  heightDomain: [2.65, 0.3],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档志书零句——NC State
   *  "Multi-trunked" [5] + hab1 4–6 / hab2 5–10+ / bud 十余干三帧双问
   *  [7] 定性 Verified）→ **工程定档 6**（**4–10 干带内中位**〔任务书
   *  位 9「多干丛生 4–10 干族核心骨架沿承」〕+ 密丛预算位〔6 干 ×
   *  childPlan 2/2/2/2 → 簇位 432 × K10 → 结构性上限 11892 ≤ 20000，
   *  模块头〕；hibiscus/rhododendron/camellia/gardenia 6 干同档先例）。
   *  【结构计数类：槽间恒等】；【干数机制 = 家族共性候选；值 = 工程设定
   *  （Unknown 绝对档工程定档——4–10 干带内中位取档依据记档）】 */
  basalStemCount: 6,
  /** 基盘发射半径 / 树高。多干自基盘发射 + 开展圆丛（Spreading [5] +
   *  hab1/hab2 开展丛基 [7]）→ 基盘散布半径 ≈ 树高 6%（2.8m 档 ≈ 17cm
   *  ——6 干自基盘发射的开展丛基读向；pittosporum 0.06 / viburnum 0.06
   *  宽丛档同带）。【机制 = 家族共性候选；值 = 紫丁香特有（开展定性
   *  Verified [5][7] 工程映射）】 */
  basalOriginRadius: 0.06,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）
   *  → 方向 = 「干自基部直立/斜升、外围微拱」Spec §3 定性 [7] + NC State
   *  Spreading [5] → **开展圆丛谱**工程定档 **7°** 下限（谱系定位：rosa
   *  5–13° 直立圆整 ↔ rhododendron 7–14° 开张 ↔ camellia 9–16° 密圆冠
   *  之间的开展中带——直立/斜升混合 + 开展散丛端；探针回调）。【机制 =
   *  家族共性候选；值 = 工程设定（方向 Verified 定性 [5][7]）】 */
  stemLeanMin: 7,
  /** 干倾角域跨度（7–16° 域——直立/斜升干群 + 开展散丛个体的散布带；
   *  外围微拱 [7] 由 stemCurve 承载）。【同上】 */
  stemLeanSpan: 9,
  /** 干外拱曲率（「外围微拱」Spec §3 [7] 的曲率侧 + Rounded/Spreading
   *  [5]——干先直立后外拱成开展圆丛；与 levels.arch 枝级外拱两段共构）。
   *  幅度 **0.33** = 工程设定（M14 开展圆丛档：rhododendron 0.32 ↔
   *  camellia 0.34 之间；探针回调）。【机制 = 家族共性候选；值 = 工程
   *  设定（方向 Inferred [5][7]）】 */
  stemCurve: 0.33,
  /** 丛心高 / 树高。开展圆丛-馒头形冠（hab1/hab2 [7]）→ 丛心 **0.50
   *  中位**（密度场参考系中心；消费语义沿 T009.3 教训：不动几何只进
   *  参考系——开展近等冠的丛心中位）。【机制 = 家族共性候选；值 = 紫丁香
   *  特有（株型 Verified [7] 工程映射）】 */
  clumpCenterHeight: 0.5,
  /** 近地面密生地板（**灌木身份轴**）：**0.50 M14 中位**（多干丛生近地面
   *  分枝 + 开展圆丛下段密生中位——首过渡 ts 0.20 低位分枝共构下段带；
   *  vs euonymus 0.55 近地面满密 ↔ nandina 0.18 裸茎反转的开展中带）。
   *  【机制 = 家族共性候选（身份轴字段）；幅度 = 紫丁香特有（多干丛生
   *  定性 [5][7] 工程映射）】 */
  branchDensityFloor: 0.5,
  /** 丛形不对称（干方位抖动幅度缩放）。0.32 = 工程设定（族中位；偏丛槽
   *  3 覆写 + rank 势差相干承载）。【机制 = 家族共性候选；幅度 = 工程
   *  设定】 */
  clumpAsymmetry: 0.32,
  /** 干 rank 长度乘子（6 干方位序——近均分带内温和势差；偏丛槽 3 压倒性
   *  覆写）。工程设定（多干环内势差的家族方法沿用——6 干环近均分带）。
   *  【数组长度 = 结构计数类：槽间恒等；值 = 连续】【机制 = 家族共性
   *  候选；值 = 工程设定】 */
  stemRankLength: [1.1, 1.03, 0.98, 0.94, 0.9, 0.87],
  /** rank 起径乘子（与长度同向——主导干更粗）。工程设定。【同上】 */
  stemRankRadius: [1.05, 1.0, 0.97, 0.94, 0.92, 0.9],

  // ── 冠形包络（密度场参考系形态——双卡分源共享；卡分源位在
  //    SYRINGA_CARD_PRESETS preset 维）──
  /** 自然包络冠幅 / 树高。**w/h ≈1 主锚**（裁定 9）：NC State 高幅同带
   *  8–12 ft × 8–12 ft ≈1 [5] + hab1/hab2 开展圆丛近等双问 [7] → slot-0
   *  = **1.00**（⊂ 本资产裁定谱 [0.88, 1.14] ⊆ 族工程带 [0.74, 1.22]；
   *  **涌现宽物理轴记档**〔承八先例教训〕：本字段仅驱动密度场参考系，
   *  物理冠幅涌现由干姿〔stemLean 7–16° + stemCurve 0.33〕+ 枝级外拱 +
   *  大中卡/序卡外伸共构——探针核涌现 w/h ∈ 带，越带即回调物理轴不动
   *  config 设计位〔先例裁定句同构〕）。【机制 = 家族共性候选；带与锚
   *  = 紫丁香特有（NC State 高幅同带 Verified [5] + 开展圆丛照片 [7]）】 */
  envelopeWidthRatio: 1.0,
  /** 冠顶偏置（密度场高度向调制）。馒头形冠 + **花序集中于枝上段**（hab1
   *  双问 20–30 序/株集中枝上段 [7] + FRPS 侧芽抽生于去年生枝上段）→
   *  顶密 **0.03 微正偏**（上段花位富集读向的密度场侧——vs gardenia 枝
   *  顶花 0.02 微升一档：大序上段群更富集）。【机制 = 家族共性候选；
   *  值 = 紫丁香特有（枝上段花序群读向 Verified hab1 工程映射）】 */
  envelopeTopBias: 0.03,
  /** 壳层满密度起点。密度先验（族工程基线密生带中位起步——euonymus
   *  0.44 / pittosporum 0.42 / viburnum 0.42 / hibiscus 0.42 / rosa
   *  0.42 / rhododendron 0.42 / camellia 0.42 / gardenia 0.42 满丛带
   *  中位；探针回调）。【机制 = 家族共性候选；值 = 密度先验（工程设定
   *  记档——基线带起步）】 */
  envelopeShellStart: 0.42,
  /** 芯层起点。**0.20 族中位**（euonymus/pittosporum 0.14–0.20 带——
   *  hibiscus/rosa/rhododendron/camellia/gardenia 探针回调终值同档；
   *  探针回调）。【同上】 */
  envelopeCoreStart: 0.2,
  /** 芯层地板密度（开展圆丛内膛下端——**0.08 族中位**〔hibiscus/rosa/
   *  rhododendron/camellia/gardenia 同档〕；探针回调）。【同上】 */
  envelopeCoreFloor: 0.08,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = **密丛带中位起步**——0.92：euonymus/
   *  rhododendron/camellia/gardenia 同带〔基线密生带〕；开展圆丛满冠
   *  + 花叶同放满冠相 [5][7]；疏密差异归槽 6/7 显式覆写 0.78/0.95）。
   *  【密度乘子类 = 家族共性候选；基调 = 紫丁香特有（开展圆丛满冠工程
   *  映射 + 值工程记档——基线密生带中位起步）】 */
  canopyDensity: 0.92,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 ×
   *  keep）。0.90 = 族先例带中位（nandina/hibiscus/rosa/rhododendron/
   *  camellia/gardenia 0.90 同档；探针回调主位）。【工程设定——账目
   *  存活率位】 */
  cardKeepRatio: 0.9,
  /** 基干通道半径（米）。**M14 档干径换算**：2–4m 多干丛生基径 ~2–5cm
   *  + 中大卡半宽 0.04–0.08 的折衷 → 0.08（通道 ≈ 1–2× 卡半宽——开展
   *  丛下段通透带；camellia 0.055〔2.5m 档〕↔ viburnum 0.10〔4.5m 档〕
   *  之间的 2.8m 档）。【机制 = 家族共性候选；值 = 紫丁香特有（干径
   *  比例 + 卡宽换算工程映射）】 */
  channelRadius: 0.08,
  /** 通道保护段占干长。**0.35 中档**（多干丛生下段保护——首过渡 ts
   *  0.20 低位分枝 + branchDensityFloor 0.50 中位地板共构下段带；vs
   *  nandina 0.42 裸茎加长 ↔ gardenia 0.30 密生偏松端的开展中档）。
   *  【机制 = 家族共性候选；值 = 紫丁香特有（株型工程映射）】 */
  channelLengthRatio: 0.35,
  /** 簇位数（末两级每枝——L3 次级/L4 末级各 3 位：4 级链末两级沿枝对生
   *  节位列——「叶对生」的挂点计划位〔工程设定：L3 48×3 + L4 96×3 =
   *  432 × K10 的拓扑基，模块头算术；保留簇数随 seed 由簇级抑制确定〕
   *  ）。【结构计数类：槽间恒等】【工程设定——挂点采样计划位（密度探针
   *  定档）】 */
  clustersL3: 3,
  clustersL4: 3,
  /** 簇挂点 t 域下限（沿枝弧长——**全枝散生中段挂点**：紫丁香叶对生全枝
   *  散生〔FRPS 属句「叶对生」[4] + FOC "Leaves opposite" [2]——vs 杜鹃
   *  枝端簇生〕→ 中段 0.32/0.38〔euonymus 密生内布 0.28/0.24 ↔
   *  camellia 0.36/0.42 全枝散生的中段——**枝上段花序位**由簇位上段
   *  × 侧芽派生承接〔3a，模块头设计②〕〕；校准回调主位）。【工程设定
   *  ——挂点采样计划位（方向 Verified 三源 [2][4][5] + 分布工程）】 */
  clusterInnerStartL3: 0.32,
  clusterInnerStartL4: 0.38,
  /** 末级簇半径域（米）。**卡贴挂点**纪律：簇半径 ≈ 卡半宽带〔卡宽
   *  0.08–0.16 → 卡半宽 0.04–0.08〕+ 对生列十字交互展开余量 →
   *  0.085–0.135（euonymus 0.05–0.08 ↔ viburnum 0.09–0.14 之间的中大
   *  卡档；cap 后短枝梢簇随之缩小）。【簇半径比类机制 = 家族共性候选；
   *  绝对量级 = 紫丁香特有（大中卡尺度共带工程映射）】 */
  clusterRadiusMin: 0.085,
  clusterRadiusSpan: 0.05,
  /** 次级簇半径乘子（次末级 L3 簇略大——承接更粗次末级枝）。工程设定
   *  （家族方法沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝
   *  簇间间隙保证）。工程设定（家族沿用——M14 档枝长的中位 cap）。
   *  【家族共性候选；值 = 工程设定】 */
  clusterRadiusLengthCap: 0.5,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——确定性不破：挂点
   *  rng 足额消费后丢弃）。**簇尺度换算纪律定档 0.13**（precedents/
   *  shrub.md——euonymus/gardenia/rhododendron/camellia 0.12 ↔ viburnum
   *  0.14 之间：①换算基准——簇 nominal 半径 0.085–0.135（L3 ×1.15 →
   *  至 0.155）介于中大卡档与大卡档之间；②z-fighting 下限——对列卡
   *  近平面 → 共位剔除须保中心距 ≥ ~0.4× 卡半宽〔4–8cm〕→ 0.13×(ri+rj
   *  ≈ 0.17–0.27) ≈ 2.2–3.5cm 覆盖；③防互杀校验——M14 末级枝长（≈10–
   *  25cm）× 内布点段距（0.50 cap × 0.62 弧段 / 3 位 ≈ 3–5cm 同枝邻距）
   *  ≥ 阈值下段、邻枝簇间距（≈6–15cm）>> 阈值上限；疏密槽 6/7 相对
   *  覆写 0.15/0.11。探针实测回填）。【工程设定——管线抑制位（簇尺度
   *  换算定档）】 */
  clusterMinSeparation: 0.13,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且卡源间恒等**：K 不进卡
   *  分源表 = 双卡源 rng 消费恒等的结构性保证，模块头设计②）。
   *  **K = 10 = 5 对生对**：对生叶序 Oleaceae 属征三源 [2][4][5]（**
   *  对列卡第四消费者 = Oleaceae 首例**：euonymus K12=6 对 → viburnum
   *  K8=4 对 → gardenia K9=4 对+顶位 → 本例——簇内候选方位 = decussate
   *  对生成对零 rng 确定性实现，3a）；数值 = **大中卡负调档**（真叶幅
   *  宽 4–10(–12) cm〔裁定 4 工程主域——FRPS 宽 2–15 / FOC 2.5–8(–15)
   *  cm [1][3] 的主段〕：euonymus K12 小叶 3–5cm ↔ viburnum K8 大叶
   *  7–13cm 谱位间取 10 + 预算折衷〔432×10×2 + 皮 3252 = 11892 ≤
   *  20000 密丛带，模块头——gardenia K9 同拓扑实测落带先验 +1 档〕）；
   *  **侧芽序位路由 + Mid 掩码安全位选择归 3a**（挂点第七式的簇位×j
   *  位派生，零 rng）。【结构计数类：槽间恒等】【对生对组织机制 = 家族
   *  共性候选；K 值 = 工程设定（候选计划 + 叶幅负调 + 预算折衷）】 */
  clusterLeavesL3: 10,
  clusterLeavesL4: 10,
  /** 对列大中卡宽域（米）——**sub-1.0 宽>长卡族内第二例（单叶首张）**：
   *  真叶**幅宽 4–10(–12) cm**（裁定 4 工程主域——FRPS「宽常大于长，
   *  长2-14厘米，宽2-15厘米」[3] + FOC "usually slightly broader than
   *  long" [1] + Bean's "often considerably wider than long" [6]——
   *  nandina 伞形复叶 sub-1.0 首例后首张单叶宽>长卡）× **≈2 家族单叶
   *  映射系数**（对生对组织合并——euonymus 对列卡首例口径；卡 = 叶量
   *  质量抽象非等比复刻）→ 0.08–0.20 → **卡宽 0.08–0.16**（幅宽上端
   *  10–12cm ×2 = 0.20–0.24 密生丛面卡叠工程收敛至 0.16 记档；vs
   *  euonymus 0.04–0.06 小卡 ↔ viburnum 0.09–0.16 大卡——大中卡档带内
   *  上段；卡内卵圆-肾形轮廓 + 心形-截形基 + 短凸尖-长渐尖先端 + 全缘
   *  零齿载波 + 上面深绿/下面淡绿颜色二面 + 革质-厚纸质端归 3b SDF 内部
   *  ——契约「真叶微观细节由 SDF 内部承载不进本域」）。【卡尺寸域类 =
   *  家族共性候选；绝对量级 = 紫丁香特有（真叶域 Verified [1][3][6] ×
   *  家族映射）】 */
  leafWidthMin: 0.08,
  leafWidthSpan: 0.08,
  /** 对列卡长宽比域。真叶**宽长比主带 0.85–1.1**（Spec §2 [7] 照片双问
   *  读向带——hab1 宽≥长 0.85–1.2 / lf1 近圆-宽卵 0.85–1.2 的中段）
   *  取倒数 → **长宽比 0.91–1.18 配对推断带**（sub-1.0 宽>长主段 =
   *  肾形-宽卵端身份锚〔FRPS「宽常大于长」[3] 三源〕+ 近等端 1.0–1.18
   *  = 「± as long as wide」[1] 近等变奏；极端配对两端不采——**族内
   *  首张 sub-1.0 aspect 主锚卡**：vs euonymus 2.0–2.2 / viburnum
   *  1.6–2.4 / gardenia 1.9–2.6 纵长带的反向谱系位）。【长宽比域类 =
   *  家族共性候选；值 = 紫丁香特有（Spec 宽长比带配对推断——Verified
   *  [1][3][6][7]）】 */
  leafAspectMin: 0.91,
  leafAspectSpan: 0.27,

  /** 枝干色组（3b 消费——**皮语言不立号第十一例维持**：裁定 7——多干
   *  密丛叶幕密生皮面近距可见度低身份条件不变 → **两色字段即枝龄两段谱
   *  两端**：嫩端绿-绿褐〔当年生绿-绿褐——hab1/hab2/lf1 三帧双问 [7]；
   *  FRPS 幼部密被腺毛 [3] 亚像素不建模〕↔ 老端灰褐-灰白〔「树皮灰褐色
   *  或灰色」FRPS [3] + 照片老枝灰褐-灰白 [7]〕——**两段谱无中段**（v
   *  域门控架构沿承 euonymus 式第十一式——嫩端绿非红紫，不触发 rosa
   *  三段谱）；**皮孔细点**（「小枝较粗，疏生皮孔」FRPS [3] Verified
   *  志书正句）近景亚像素档 = 身份记档不建模〔rosa 皮刺/托叶亚像素否决
   *  判例法〕；段点阈值归 3b v 域门控实现位。全组【槽间恒等（身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生嫩枝**绿-绿褐端**——hab1/hab2/lf1 三帧双问 [7] +
     *  FRPS「小枝、花序轴、花梗……幼叶两面以及叶柄均无毛而密被腺毛」
     *  [3]〔腺毛亚像素不建模〕。色值 0x5f7049 = (95,112,73) = 工程映射
     *  （G−R = 17 绿主相微橄榄——绿-绿褐端的绿侧谱位；hex 无权威源 →
     *  工程端记档，定性 Verified [3][7]）。【字段 = 家族共性候选；色值
     *  = 紫丁香特有（嫩端定性 Verified 工程映射）】 */
    twigColor: 0x5f7049,
    /** 老干色（老枝/干**灰褐-灰白端**——「树皮灰褐色或灰色」FRPS [3]
     *  直句 + hab1/hab2/lf1 照片灰褐-灰白 [7]。色值 0x898274 =
     *  (137,130,116) = 工程映射（R−G = 7 灰褐微暖——灰褐端谱位；hex
     *  无权威源 → 工程端记档，定性 Verified [3][7]）。【字段 = 家族
     *  共性候选；色值 = 紫丁香特有（老端定性 Verified 工程映射）】 */
    oldStemColor: 0x898274,
  },

  /** 基干管拓扑（径向 6 / 环段 **6**——M14 2–4m 档干加长：vs gardenia
   *  segs 5〔1.3m 档〕提一档与 ~2.3m 干长匹配〔viburnum 4.5m 档 segs 6
   *  同值〕；radial 6 维持〔M14 档消费观距下近距圆度档同族〕）。
   *  【radial/segs = 结构计数类：槽间恒等】【工程设定（面数档）】；
   *  wander 0.03 = 直立/斜升主相的族中位游走。 */
  stems: { radial: 6, segs: 6, wander: 0.03 },

  /** 四级枝拓扑（L1 → 末级 L4——**4 级链族默认**：「多干开展圆丛」自由
   *  分枝无退化〔gardenia/rhododendron/camellia/hibiscus 同构 4 级链〕；
   *  粗枝刚直 → 细枝纷乱主次分级；**arch 逐级增强**（L1 0.13 斜出 →
   *  L4 0.28 末级外拱——「外围微拱 + 开展圆丛收缘」的枝级梯度〔gardenia
   *  0.15→0.27 ↔ viburnum 0.09→0.32 之间的开展中带〕；与干级 stemCurve
   *  0.33 两段共构开展圆丛拱语言）。radial/segs【结构计数类：槽间恒等】
   *  【工程设定（面数档——L1 segs 4 = M14 档枝长匹配）】；wander/arch
   *  数值工程设定（方向 Inferred [5][7]）。【wander/arch = 家族共性候选
   *  （连续）；值 = 工程设定】 */
  levels: [
    { radial: 5, segs: 4, wander: 0.05, arch: 0.13 },
    { radial: 4, segs: 3, wander: 0.07, arch: 0.18 },
    { radial: 3, segs: 2, wander: 0.1, arch: 0.23 },
    { radial: 3, segs: 2, wander: 0.13, arch: 0.28 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 ts 0.20 近地面分枝位**——多干丛生
   *  自低位分枝的灌木身份轴工程位〔族谱系：euonymus 0.18 近地面密丛 ↔
   *  rhododendron 0.22 中低位 之间的 M14 中位；branchDensityFloor 0.50
   *  共构下段带〕；L1→L4 逐级 ts 中段 + 末位 1.0 延伸延续枝——末位簇
   *  = 枝端位〔**枝上段侧芽序位路由承接位**——簇位上段 × 侧芽派生 ×
   *  q≥0.72 门，模块头设计②〕）。【ts = 结构计数类：槽间恒等】【工程
   *  设定（采样计划——株型定性 Verified + 分布工程）】；
   *  **phaseStep = π 对生二列步进**——「叶对生」FRPS 属句 [4] ＝ FOC
   *  "Leaves opposite" [2] ＝ NC State Opposite [5] 的级内方位律（**
   *  族内对生第四成员 = Oleaceae 首例**：euonymus 首例 → viburnum 第二
   *  例 → gardenia 第三例 → 本例——kaizuka 判据路径第四消费者；逐级
   *  十字交互相位 + 簇内卡候选方位〔对生对组织 K10 = 5 对〕同律归 3a
   *  确定性实现零 rng）。【phaseStep = 家族共性候选（对生二列步进锚
   *  ——第四消费）】 */
  childPlan: [
    { ts: [0.2, 1.0], phaseStep: OPPOSITE_PHASE_STEP },
    { ts: [0.3, 1.0], phaseStep: OPPOSITE_PHASE_STEP },
    { ts: [0.34, 1.0], phaseStep: OPPOSITE_PHASE_STEP },
    { ts: [0.38, 1.0], phaseStep: OPPOSITE_PHASE_STEP },
  ],
};

/**
 * 紫丁香 preset 色锚冻结表（**三处同源色锚对账导出——单源：3b 材质配方
 * （叶深绿锚 / 紫花主谱三时点色变链〔蕾深紫红 → 开淡紫 → 末花淡褪——转色
 * 梯度源 = 序内 tl，蕾端富集靠序顶〕/ 皮两段谱）/ 3c CROWN_PRESETS 双行
 * （crownBlossom + crownLeaf）/ 注册面 meta swatch 全部从本导出 import 消费
 * ，注册面零手写十六进制**〔MICROMALUS_PRESET_COLOR_ANCHORS DAG 先例 +
 * 族内 viburnus/gardenia 六值-十键表结构——**本 Step 键集提案，3b/3c 派遣
 * 简报冻结命名与键；实测涌现需回调时报回主代理对账后改**〕。数值依据
 * Spec §消费摘要 + §5（花色紫主谱——FRPS「花冠紫色」[3] + FOC "purple,
 * lilac" [1] + NC State "lilac-purple" [5] + Bean's "pale lilac" [6]；
 * 蕾深紫红→开淡紫 bud/hab1 双问 + 末花淡褪近白牡丹江帧 [7]；叶上面深绿
 * [3] + NC State "dark bluish-green" [5]；皮两段谱 [3][7]）。
 */
export interface SyringaPresetColorAnchors {
  /** 蕾深紫红端 #7d3863（bud/hab1 双问「深紫红纺锤蕾→淡紫花，蕾深开浅
   *  对比显著」+ hab1「顶端未开紫红色花蕾」[7]——(125,56,99)：R−B = 26
   *  红微强紫红相、G 56 深端；**序内 tl 转色梯度的蕾端锚**〔序顶富集——
   *  模块头序卡记档〕；default 卡谱蕾端统计位） */
  bud: number;
  /** 开淡紫主锚 #b9a3c4（FRPS「花冠紫色」[3] + FOC "lilac" [1] + NC
   *  State "lilac-purple" [5] + Bean's "pale lilac" [6] + fl2 双问「淡紫
   *  低饱和」[7]——(185,163,196)：**B−R = +11 ≥ +6 蓝紫主导**〔lgr 跨族
   *  紫端先例对位纪律——族内首蓝紫花谱〕、低饱和 ~17% 淡紫主谱；default
   *  卡谱开瓣主位 + 注册面 default swatch 同源） */
  flowerLilac: number;
  /** 末花淡褪近白端 #e2dde9（牡丹江末花帧「淡紫-近白」[7]——(226,221,
   *  233)：B−R = +7 淡紫余韵的高明度近白端；三时点色变链末端〔谱内统计
   *  变奏位——非独立时点键控，3b aLeafRand 统计谱消费〕） */
  flowerFade: number;
  /** 叶上面深绿锚 #2e5947（default/foliage 共用叶冠底色——「上面深绿色」
   *  FRPS [3] + NC State "dark bluish-green" [5] bluish 读向；(46,89,71)
   *  ——G−R = 43 深绿 + B−R = 25 偏蓝尾〔bluish-green 的 RGB 侧〕；
   *  **下面淡绿端 = 3b 二面性承载不立键**〔FRPS「下面淡绿色」[3]〕；
   *  嫩绿新叶（hab1「新叶嫩绿同展」[7]）= 3b 统计谱内变奏候选；**同绿
   *  对教训锁：≠ euonymus 0x356844 / ≠ osmanthus 0x38683a / ≠
   *  pittosporum 0x31623e / ≠ viburnum 0x2e5e40 / ≠ nandina 0x2c5a4c /
   *  ≠ hibiscus 0x3a6344 / ≠ rosa 0x2f5a37 / ≠ rhododendron 0x335c46
   *  / ≠ camellia 0x27523d / ≠ gardenia 0x41723a 逐位**） */
  leaf: number;
  /** 盛花远距混相冠色 #6d7a7f（crownBlossom——**族内首蓝紫主导冠色行**：
   *  leaf ×0.55 + flowerLilac ×0.45 **55:45 派生锚**（枝上段 15–30 大序
   *  密布 [7] 的花盖度中高位）→ (109,122,127)——**B 通道主导 B−R = +18
   *  ≥ +6**〔lgr 跨族紫端先例对位——紫花雾远读〕；3c CROWN_PRESETS
   *  default 行消费面，材质 GLSL 零消费；**紫花键登账**承载行〔裁定 9
   *  ——键级计数现值对账留执行会话 Step 1〕） */
  crownBlossom: number;
  /** 纯叶远距冠色 #3c765f（crownLeaf——foliage 卡绿叶冠远距读向端 (60,
   *  118,95)——叶绿锚的远距提亮派生〔G−R = 58 绿主相 + bluish 余韵〕；
   *  3c CROWN_PRESETS foliage 行消费面——双卡 default 盛花 ∥ foliage 纯叶
   *  的冠色双行需求〔gardenia crownFoliage 同构第五例后续位〕） */
  crownLeaf: number;
  /** 皮两段谱嫩端绿-绿褐 #5f7049（profile stemMaterial.twigColor 单源再
   *  导出——DAG 上游 = 槽 profile；当年生绿-绿褐端 [3][7]） */
  twig: number;
  /** 皮两段谱老端灰褐-灰白 #898274（profile stemMaterial.oldStemColor
   *  单源再导出——同上；「树皮灰褐色或灰色」FRPS [3]——**两段谱无中段**
   *  〔vs rosa 三段〕） */
  oldStem: number;
}

/** 紫丁香 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a
 *  swatch / 3c 冠色行全部经本表；twig/oldStem = 槽 profile stemMaterial
 *  单源再导出〔DAG 上游 = SYRINGA_SLOT0_PROFILE.stemMaterial——族先例
 *  两色字段在 profile 的组织同构；两段谱 = 两端直通无第三段〕；键集 =
 *  紫花主谱三时点三端 + 叶/皮/冠双行八键〔gardenia 十键组织后的观花
 *  紫谱差分位——**本 Step 提案键集，3b/3c 派遣简报冻结**〕） */
export const SYRINGA_PRESET_COLOR_ANCHORS: SyringaPresetColorAnchors = {
  bud: 0x7d3863,
  flowerLilac: 0xb9a3c4,
  flowerFade: 0xe2dde9,
  leaf: 0x2e5947,
  crownBlossom: 0x6d7a7f,
  crownLeaf: 0x3c765f,
  twig: SYRINGA_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: SYRINGA_SLOT0_PROFILE.stemMaterial.oldStemColor,
};

/**
 * slot-1 直立窄端组合（009.3 差量语法——沿家族先例）：**冠形轴窄端**——
 * 0.88（本资产裁定谱 [0.88, 1.14] 下界——开展圆丛谱系的直立个体〔NC
 * State "Vase" 直立 vase 相 [5] + 幼龄直立丛读向〕；谱 ⊆ 族工程带
 * [0.74, 1.22]）。组合：冠幅比降至谱下界（0.88）+ 冠顶偏置正（0.06 顶密
 * ——直立纵域）+ 丛心升（0.54——叶幕更高置）+ 干群最直立（stemLean
 * 5–11°：min 5 / span 6——直立端〔rosa 5–13° 直立圆整同段下沿〕）+
 * 外拱减弱（stemCurve 0.28——基 0.33 的收档）+ 体量域微下移（直立端
 * 垂直效率补偿预收——域中值 ≈2.84；gardenia/rhododendron 同型）。
 */
const SYRINGA_SLOT1_PROFILE: ShrubShapeProfile = {
  ...SYRINGA_SLOT0_PROFILE,
  /** 体量域：直立端**下移补偿**（直立干群垂直效率高 → 涌现偏高补偿预收
   *  ——域中值 ≈2.84；探针回调——gardenia/rhododendron 同型）。【紫丁香
   *  特有（冠形轴槽内展开——探针回调）】 */
  heightDomain: [2.7, 0.28],
  envelopeWidthRatio: 0.88,
  envelopeTopBias: 0.06,
  clumpCenterHeight: 0.54,
  stemLeanMin: 5,
  stemLeanSpan: 6,
  stemCurve: 0.28,
};

/**
 * slot-2 开展宽端组合（009.3 差量语法）：**冠形轴宽端**——1.14（本资产
 * 裁定谱 [0.88, 1.14] 上界——开展散丛极端个体〔hab2 球形-宽卵冠开展端
 * 读向 [7] + NC State Spreading [5] 最宽读向端〕；谱 ⊆ 族工程带
 * [0.74, 1.22] **无越带槽**）。**涌现宽杠杆记档（承 viburnum slot-2
 * 回调教训）**：envelopeWidthRatio 仅驱动密度场参考系，物理冠幅涌现由
 * 干姿物理轴〔stemLean 10–17° + stemCurve 0.38〕+ 大中卡〔0.08–0.16
 * 宽〕径向外伸项共构——探针核涌现 w/h ∈ 带（越带即回调物理轴不动 config
 * 宽端设计位，先例裁定句同构）。组合：冠幅比顶（1.14 谱上界）+ 冠顶
 * 偏置转负（−0.02 顶平叶幕下压）+ 丛心降（0.48——开展叶幕下置）+ 干群
 * 斜出（stemLean 10–17°：min 10 / span 7——开展散丛端〔基 7–16° 之上
 * 开一档〕）+ 外拱加深（stemCurve 0.38 开张拱——基 0.33 加深）+ 体量域
 * 微降（开展端偏矮——域中值 ≈2.72）。
 */
const SYRINGA_SLOT2_PROFILE: ShrubShapeProfile = {
  ...SYRINGA_SLOT0_PROFILE,
  /** 体量域：开展端微降（开展冠涌现偏矮补偿——域中值 ≈2.72；min 2.58 ≥
   *  工程主窗下界 2.0）。【紫丁香特有（冠形轴槽内展开）】 */
  heightDomain: [2.58, 0.28],
  envelopeWidthRatio: 1.14,
  envelopeTopBias: -0.02,
  clumpCenterHeight: 0.48,
  stemLeanMin: 10,
  stemLeanSpan: 7,
  stemCurve: 0.38,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧
 * （庭园丛株多干质心偏移读向 Inferred——hab1/hab2 开展丛株 [7]；沿家族
 * 先例机制）。基盘多干下偏侧相干性由 **stemRank 势差** 承载——rank0
 * ×1.32 / 弱势 ×0.82（主导比 ≈1.6 偏丛读向；gardenia/rhododendron/
 * camellia ×1.32/×0.82 同量级带）。组合：clumpAsymmetry 0.44（方位散布
 * 加大）+ rank 首位比 ×1.32（vs slot-0 ×1.10）+ 起径同向（×1.06）+
 * 冠幅比 0.98 容纳域。其余维度贴标准（偏丛 = 方位维差异）。
 */
const SYRINGA_SLOT3_PROFILE: ShrubShapeProfile = {
  ...SYRINGA_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 0.98,
  /** 偏丛端 rank 谱：首干 ×1.32 主导（主侧）+ 对侧干 0.82–1.02 展宽带
   *  （主导比 1.32/0.82 ≈ 1.6 偏丛读向——先例同构量级带）。【值 = 工程
   *  设定（偏丛量级带内）】 */
  stemRankLength: [1.32, 1.02, 0.95, 0.9, 0.86, 0.82],
  stemRankRadius: [1.06, 1.0, 0.96, 0.93, 0.91, 0.89],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——体量工程主窗带内展开）：
 * **小体量个体 ≈2.2m**（工程主窗 [2.0, 4.0] 下段——庭园年轻丛/新栽个体
 * 量级〔NC State 8–12 ft 下沿 2.4m 以下的幼丛 + 照片幼丛株〕；域
 * [2.08, 2.32] ⊆ 工程主窗〔下界 2.08 > 2.0 带界内〕）。组合：
 * heightDomain ≈2.2（体量轴主体——连续形态参数非结构计数，结构/rng
 * 恒等不破）+ 冠幅比升（1.06 幼丛宽比更显）+ 丛心降（0.50 幼丛叶幕
 * 偏低）+ 密生地板升（0.54 幼丛叶幕下缘更低——苗态叶位下移）+ 干外拱
 * 微升（0.34 幼丛开散——基 0.33 微升）。其余贴标准（小体量 = 尺度维
 * 差异非形态维）。
 */
const SYRINGA_SLOT4_PROFILE: ShrubShapeProfile = {
  ...SYRINGA_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈2.2m（工程主窗下段；**上下限均在工程主窗 [2.0,
   *  4.0] 内**——下界 2.08 > 2.0 带界内）。【紫丁香特有（庭园丛体量域
   *  槽内展开）】 */
  heightDomain: [2.08, 0.24],
  envelopeWidthRatio: 1.06,
  clumpCenterHeight: 0.5,
  branchDensityFloor: 0.54,
  stemCurve: 0.34,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈3.6m**（工程
 * 主窗 [2.0, 4.0] 上段——NC State 8–12 ft ≈ 2.4–3.7m [5] 上段 + Bean's
 * "10 to 12 ft" [6] 合域；**志书「高可达 5 米」[1][3] = 域外老株端记档**
 * 〔裁定 9〕；域 [3.40, 3.84] ⊆ 工程主窗——上限 3.84 + 涌现余量 ⊆ 4.0
 * 带界〔探针对锚〕）。组合：heightDomain ≈3.6 + 冠幅比收（0.96 大丛
 * 高宽比收窄〔开展圆冠主锚内偏窄端——大个体近等收口〕）+ 丛心升
 * （0.52 大丛叶幕上移）+ 干群微展（stemLean 9–16°：min 9 / span 7——
 * 大丛展幅）+ 密生地板微收（0.46 大丛下段通透带更长）+ 预算位承接
 * （keep 收口 + 通道放大——大体量干径/卡尺度同比）。
 */
const SYRINGA_SLOT5_PROFILE: ShrubShapeProfile = {
  ...SYRINGA_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈3.6m（工程主窗上段——上限 3.84 + 涌现余量 ⊆ 4.0
   *  带界不越〔探针对锚〕；5m 老株端域外记档〔裁定 9〕）。【紫丁香特有
   *  （NC State/Bean's 园艺典型带 [5][6] 体量域槽内展开）】 */
  heightDomain: [3.4, 0.44],
  envelopeWidthRatio: 0.96,
  clumpCenterHeight: 0.52,
  stemLeanMin: 9,
  stemLeanSpan: 7,
  branchDensityFloor: 0.46,
  /** 预算位承接（**预算位非疏密身份轴**——疏密读向由 canopyDensity/壳带
   *  /地板/簇抑制承载）：大体量槽同拓扑簇间距拉开 → 簇级抑制更少触发 →
   *  候选基数结构性偏高 → keep 0.90→0.88 预防性收口（族先例 slot-5 同法
   *  ；结构性上限 11892 余量内——探针复核回档）。通道半径放大的预算承接
   *  （0.08 → 0.09）：大体量档干径随树高放大 + 卡尺度同比 → 通道净空
   *  同比放大（族先例 slot-5 同法）。 */
  cardKeepRatio: 0.88,
  channelRadius: 0.09,
};

/**
 * slot-6 疏朗端组合（009.3 差量语法——疏密轴疏端）：密丛定性带（0.92
 * 密生带）的疏透个体（盛花后段叶渐显的透光个体——内膛间隙加深 + 枝上段
 * 花序更外显的透光个体）。组合：canopyDensity 0.78 + 壳带薄（shellStart
 * 0.48）+ 芯层下探（coreStart 0.17 / coreFloor 0.04——内膛最透〔slot-0
 * 基 0.20/0.08 的疏端相对覆写〕）+ 密生地板收（0.40——下段通透带更长）
 * + 簇抑制升（0.15 疏簇更散〔基线 0.13 的相对覆写〕）+ 簇位更外移
 * （0.36/0.42——外段受光带）+ 存活收（cardKeepRatio 0.86——疏端透隙最
 * 深）+ 丛形微散（asymmetry 0.38）。
 */
const SYRINGA_SLOT6_PROFILE: ShrubShapeProfile = {
  ...SYRINGA_SLOT0_PROFILE,
  canopyDensity: 0.78,
  envelopeShellStart: 0.48,
  envelopeCoreStart: 0.17,
  envelopeCoreFloor: 0.04,
  branchDensityFloor: 0.4,
  clusterMinSeparation: 0.15,
  clusterInnerStartL3: 0.36,
  clusterInnerStartL4: 0.42,
  cardKeepRatio: 0.86,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满端组合（009.3 差量语法——疏密轴密端）：密叶幕端——密丛定性
 * 带的密实个体（hab1 盛花满冠被覆最密读向 [7]——开展圆丛满冠身份跨槽
 * 稳定）。组合：canopyDensity 0.95 + 壳带厚（shellStart 0.38）+ 芯层抬升
 * （coreStart 0.22 / coreFloor 0.10 叶幕内密〔slot-0 基 0.20/0.08 的密端
 * 相对覆写〕）+ 密生地板升（0.54 叶幕下缘下移——密丛身份跨槽稳定）+
 * 簇抑制收（0.11 密簇〔基线 0.13 的相对覆写〕）+ 簇位内移（0.28/0.34
 * 叶幕内段加密）+ 存活升（cardKeepRatio 0.92——密端结构位候选富集，
 * 结构性上限 11892 带内收口——探针复核）+ 丛形规整（asymmetry 0.30）。
 */
const SYRINGA_SLOT7_PROFILE: ShrubShapeProfile = {
  ...SYRINGA_SLOT0_PROFILE,
  canopyDensity: 0.95,
  envelopeShellStart: 0.38,
  envelopeCoreStart: 0.22,
  envelopeCoreFloor: 0.1,
  branchDensityFloor: 0.54,
  clusterMinSeparation: 0.11,
  clusterInnerStartL3: 0.28,
  clusterInnerStartL4: 0.34,
  cardKeepRatio: 0.92,
  clumpAsymmetry: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以
 * slot-0 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。
 * 8 槽主轴覆盖（Step 1 裁定 9——**体量 × 冠形 × 密度 × 偏丛**四差异轴，
 * 体量工程主窗 2.0–4.0m + w/h [0.88, 1.14] ⊆ 族工程带 [0.74, 1.22]〔
 * 开展圆丛近等谱——无越带槽〕）：体量带 ≈2.2–3.6m ⊆ 工程主窗 [2.0,
 * 4.0]（slot-4 小体量 ≈2.2 / slot-0 锚 2.8〔M14 中大档主体 ~2.8m——
 * hibiscus/山茶/紫荆中大窗第四例〕/ slot-5 大体量 ≈3.6〔园艺典型上段
 * ——5m 老株域外记档〕——**干数轴 4–10 不进槽差异**〔结构计数类跨槽
 * 恒等取 6 带内中位——表观丛密度差异由密生/疏密连续参数承载，缺口候选
 * 归族门〕）× 冠形带 ⊆ 本资产裁定谱 [0.88, 1.14]（slot-0 1.00 开展圆丛
 * 近等主锚 / slot-1 直立窄端 0.88 谱下界〔NC State Vase 相 [5]〕/
 * slot-2 开展端 1.14 谱上界——谱 ⊆ 族工程带无越带槽）× 密度端（slot-6/7
 * 疏密 0.78–0.95 密丛带）× 偏丛（slot-3 rank 势差）。**结构计数类**
 * （basalStemCount / stems·levels radial·segs / childPlan / clustersL3·L4
 * / clusterLeavesL3·L4 / stemRank 数组长度）与**叶身份类**（对列卡尺寸 /
 * 长宽比域 / stemMaterial）由差量展开继承**逐位恒等**（皮面数恒等 3252
 * 与 rng 消费次数恒等的结构性保证）；槽差异全部落连续形态参数；**双卡
 * 分源位不在槽 profile**（preset 维——SYRINGA_CARD_PRESETS 槽外恒定）。
 * morphSeed 路由见 assets/asset_shrub_syringa.asset（Step 3a 交付）。
 */
export const SYRINGA_SHAPE_PROFILES: ShrubShapeProfile[] = [
  SYRINGA_SLOT0_PROFILE,
  SYRINGA_SLOT1_PROFILE,
  SYRINGA_SLOT2_PROFILE,
  SYRINGA_SLOT3_PROFILE,
  SYRINGA_SLOT4_PROFILE,
  SYRINGA_SLOT5_PROFILE,
  SYRINGA_SLOT6_PROFILE,
  SYRINGA_SLOT7_PROFILE,
];
