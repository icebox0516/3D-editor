/**
 * runtime/procedural/tree/nerium/neriumShapeProfile —— 夹竹桃 shapeProfile
 * 数值面（T014.12 Step 2，灌木家族契约**第十二实例化 = 定稿后第十纯消费成员**——
 * 契约 = ../shrub/shrubShapeProfile（ShrubShapeProfile 定稿 2026-10-05；本文件
 * **零字段增删/改名/类型变化纯消费**——51/51 逐字段消费复核（9 接口 51 声明属性：
 * 槽 profile 侧 46 + preset 维 5；014.2 定稿消费复核 + 014.3–014.11 纯消费九例后
 * **本例 = 纯消费第十例**〔任务书待裁决位 10 预期——零 D31.2〕；若现字段缺口即
 * 停手报主代理走 D31.2，不静默改契约。**本例结论：零缺口**——多干丛发射 4 级链
 * （hibiscus/rosa/rhododendron/camellia/gardenia/syringa 同构）+ **对列卡语言
 * 轮生改写**（叶序三态族内首次集齐：对生 π ↔ 互生黄金角 ↔ 轮生 2π/3）+ **朵级
 * 真比例花卡第六例**（rosa 集生簇方法 + 枝顶位——杜鹃顶生簇式第二消费者）+ 外冠
 * 壳路由门 FLOWER_SHELL_Q（q≥0.72）消费第五例 + 枝龄 v 域门控两段弱色差第十二式
 * 全为契约内参数位。**灌木族第十二成员**（族内**观花子域第八例**〔轻轨常轨第六例〕
 * + **夹竹桃科 Apocynaceae 族内首例**〔第十二科——项目级新科〕+ **单种属**
 * 〔Nerium 单种属——nandina 同型〕+ **族内最窄单叶**〔窄披针 aspect 4.4–6.4〕
 * + **副花冠（corona）花型新语言**〔漏斗长筒 + 喉部弱表达位——花型谱系第十式〕
 * + **连续花轴第二例**〔rosa「月月红」后——「花期几乎全年，夏秋为最盛」〕+
 * **常绿观花第二例**〔山茶后〕+ **M14 中大档观花第五例**〔hibiscus/山茶/紫荆/
 * 紫丁香窗链续〕+ 卡序 default 盛花 ∥ foliage 惯例第八例 + 果不建模第十三例）。
 *
 * 职责：夹竹桃 *Nerium oleander* L.（夹竹桃科夹竹桃属——常绿直立大灌木，单种属）
 * 枝干 / 包络 / 叶簇与顶生聚伞花位参数的**数值面**。全部数值依据
 * docs/research/nerium-reference.md（**Spec Version 1.0**，2026-10-19 落盘——
 * 主代理 D38 终审通过零修正；开工前 Spec Version 一致性校验通过〔任务书头
 * @Step 0 落盘定版 = 当前 Spec 1.0〕）夹竹桃自己的现实事实重定；逐字段三标注
 * 之一 + Evidence Status 同族先例组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（014.12 任务书待裁决位，2026-10-19——执行依据
 *    不再复议）──
 *   花建账 = 朵级真比例第六例·带下端贴边档（裁定 1：三判据全过——FRPS「花大、
 *   艳丽、花期长，常作观赏」+ FOC "showy" / 夏秋身份季「夏秋为最盛」/ 副花冠 +
 *   窄披针 + 新科三重独有；花径主锚 3–3.8cm〔FRPS「长和直径约3厘米」+ NC State
 *   1–1.5in = 2.5–3.8cm〕⊂ 真比例链带 3.5cm+ 贴边——非 cercis/syringa 悬空
 *   低于〔1–1.3/1.1–2cm ≪3.5〕；0.86× 贴边量级差一个位级，朵 @3m 近帧 ≈25–35px
 *   可辨；**工程卡宽 0.032–0.038 近 1:1**）；**漏斗长筒构型**（花冠筒圆筒形上部
 *   扩大钟形 1.6–2cm——筒长/全长 ≈0.5 长筒端〔vs 杜鹃短管 ≈1/3〕+ 5 裂倒卵圆
 *   瓣〔裂片倒卵形 1.5×1cm〕+ 副花冠喉部弱表达位 + 蕊 5 内藏减法位）；**挂点 =
 *   rosa 集生簇方法 + 枝顶位**（杜鹃顶生簇式第二消费者——位置轴〔枝顶〕同轴 +
 *   朵数轴〔「数朵」4–8/簇工程主域〕+ 序结构轴〔聚伞总梗 ~3cm + 花梗 7–10mm〕
 *   落簇内朵位间距/俯角差分位——syringa 三轴判例口径不开新式）；外冠壳路由门
 *   FLOWER_SHELL_Q（q≥0.72）消费第五例（门语义消费、不新建门、不重估阈值）；
 *   卡序 = default 盛花 ∥ foliage（裁定 2：惯例第八例——常绿花叶同放满冠相〔
 *   「花期几乎全年，夏秋为最盛」株级统计态〕+ 连续花轴第二例〔rosa 后——连续
 *   盛花 = 株级统计态 + 朵级开谢时相零承诺〕；Low 档花面壳卡保留 ⇒ 双卡几何
 *   互异第五例〔hibiscus/rosa/栀子/紫丁香链续——本资产红/粉花卡为唯一花色远读
 *   承载位〕；无 winter 卡〔常绿处置族内沿承〕+ 无 autumn 键〔花身份资产键控
 *   无族内先例——syringa 位 8 同判 ⇒ presetSplitsGeometry 人口不触发〕）；
 *   副花冠 = 喉部弱表达位 + 蕊 5 内藏减法位（裁定 3：SDF 域存在性 + 材质测试锁、
 *   可见性不承诺——mume 亚像素纪律谱；corona 片 3–6mm 级 @2–3m 近帧 ≈1–2px
 *   边缘带；014.10R 三修适用面 = 单朵卡心锚定修适用〔朵级真比例 ⇒ 五资产链第六
 *   资产——Step 3b 落地〕+ fat 对称阈补偿观花族公共修消费 + 白瓣短波吸收不适用
 *   〔红/粉主谱——同 syringa 判，测试锁 absence〕）；叶语言 = 对列卡语言轮生改写
 *   （裁定 4：**叶序三态族内首次集齐**——hibiscus 互生改写同型第二种：v 域平移
 *   不变节列机制复用 + 挂点律改写〔每节 3(–4) 叶 120°(90°) 环列方位公式零 rng +
 *   节间错位角 + **下段对生域门控**〔FRPS「叶3-4枚轮生，下枝为对生」——v 域
 *   下段 2 叶/节 ±s 镜像回退，对列卡原律〕〕；不立新卡式——机制层节列 v 域同构，
 *   挂点律内容物层改写〔kaizuka 判据反查〕）+ 窄披针新叶形 SDF（aspect 4.4–7.5
 *   〔11–15 × 2–2.5cm FRPS 域〕族内最窄单叶 + 先端急尖 + 基部楔形 + 全缘零齿
 *   载波 + 中脉凹凸二面色层 + 平行密脉弱表达 + 革质光亮端 + 叶缘反卷缘带暗弱
 *   表达 + 叶面深绿/叶背浅绿二面——3b SDF 内部）+ K 按叶幅负调（中卡档）；
 *   花色域 = 红粉双主端点统计谱 + 白稀/黄稀统计端点（裁定 5：FRPS「深红色或
 *   粉红色」主谱 + FOC "purplish red, pink, white, salmon, or yellow" 端点——
 *   白/salmon/黄为栽培端进 aLeafRand 型统计变幅〔hibiscus/rosa 四端点统计谱
 *   先例〕；重瓣品种群域外记档归族门变体线〔FOC 科级「重瓣仅栽培形式」直句
 *   ——presets 主锚原种单瓣 5 裂〕；白花 cv. Paihua 栽培变体进统计端点记档）；
 *   果不建模第十三例（裁定 6：三判据否决——无观果权威句〔FRPS 观赏句全指花〕
 *   + **物理缺席强否决**〔FRPS「栽培很少结果」直句——default 栽培态相物理无果〕
 *   + 果期冬春错位 + 族内无独有观果语义）；皮不立号 + 枝龄两段门控第十二式弱
 *   色差（裁定 7：老枝灰绿〔FRPS「枝条灰绿色」Verified〕↔ 嫩端绿灰〔嫩枝具稜
 *   被微毛——嫩端色志书未明写，绿灰端工程档；稜/微毛亚像素记档不建模〕——v 域
 *   门控架构沿承 euonymus 式；皮孔 Unknown 记档不阻塞）；季相/芳香/毒性（裁定
 *   8：无 winter/autumn 卡 + 芳香记档不建模〔osmanthus/gardenia/syringa 先例链
 *   第四例〕+ **毒性 Constraints 层记档不入建模面**〔FRPS/FOC/NC State 三源
 *   「毒性极强」——种植禁忌语境，非视觉身份轴；参数面与色锚不涉及〕）；体量 =
 *   工程主窗 **2.5–3.2m 多干丛生 rounded**（裁定 9：FRPS 高达 5m 为域外老株端
 *   / NC State 1.5–5.9×1.8–3.0 rounded——典型栽培态锚定；多干丛生 Inferred〔
 *   照片双问一致 + suckering 佐证〕）+ **M14 中大档第五例观花**（主体 ~2.8m ×
 *   5.2 ≈ 14.5m；VIEW_TARGET_Y 丛心中点 ~1.4）+ 朵级判读 **3m 近帧承载**（花径
 *   3–3.8cm @M14 ≈1.5–2px 物理亚像素——3m 帧 ≈25–35px 朵级/漏斗长筒/corona
 *   弱表达可辨；**2m 帧不用于 M14 体量资产**〔near 1m + 冠半径 ~1.4m 协议——
 *   syringa 第三数据点执规〕）+ crownBlossom 红粉键登账〔键级计数现值对账 =
 *   55〔2026-10-19 实测〕→ 预期 55→57；物种表行 + 资产·材质·形态比 +
 *   programCacheKey 计数锚 Step 3c 实数回填〕+ w/h ≈0.90–1.10 ⊆ 族带 [0.74,
 *   1.22] 带内（rounded 冠形——工程涌现归 3a 对账）；契约纯消费第十例 + registry
 *   单行轻轨常轨第六例（裁定 10——本文件执行；taxonomy Apocynaceae 族级共享面
 *   加行归 Step 3a 入口面，本步只落 profile）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花 ∥ foliage 纯叶——「同槽同消费
 *    次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承 014.1 双包络 /
 *    014.2–014.11 双卡分源同法第十一例）──
 *   ① 骨架 / 干 / 枝 / 簇位 / 叶位 / 花位候选生成**全程不读 preset**——两卡源
 *      逐位同流（同 seed 同骨架：皮组 X/Z 逐位相等——测试锁；皮面跨卡恒等
 *      3252 = bark 不读 preset 的结构性保证）；② 每簇位卡候选 K =
 *      clusterLeavesL3/L4 = 9（结构计数类：槽间恒等**且卡源间恒等**——K 不进
 *      卡分源表 = 恒等的结构性保证，schema 封闭无结构计数字段），每候选固定
 *      消费 8 次 + 通透 roll 每候选无条件 1 次（3a 口径沿族先例）；**花位 =
 *      顶位簇集生派生零 rng**（保留 **L4 顶位簇**〔isTip——枝梢集生位，rosa
 *      集生簇方法 + 杜鹃枝顶位同轴〕入门〔**q ≥ 0.72 外冠壳路由门
 *      FLOWER_SHELL_Q**——门语义消费，不新建门不重估阈值〕候选**末 n 位**（n =
 *      posHash ∈ {4,…,8}——簇人口统计带见花卡记档带）；**K = 9 奇数**：Mid
 *      掩码 j%2<1 下花位序 j = K−1 = 8 恒入选 = **花身份 Mid 延续的结构位**
 *      （nandina K3 果卡 / hibiscus K9 花卡 / rosa K7 花卡同判例——奇数 K 的
 *      族掩码取整档）；③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容
 *      路由（零新增 rng）：default = 入门顶位簇候选末 n 位 → 朵级花卡（v∈
 *      [3.0,5.95] 花域；**花叶同放伴生叶零减载**——花卡 1:1 置换同位点叶候选
 *      〔gardenia 置换守恒同法〕）；其余候选全部轮生叶卡；foliage = 恒全轮生
 *      叶卡（花路由结构性关闭）⇒ 同槽两卡源 rng 消费次数逐位恒等；对账不变量：
 *      foliage.leafCards = default.leafCards + default.flowerCards（同存活集 +
 *      路由零 rng 的守恒；**1:1 置换守恒**——High/Mid 总面与卡无关；Low 档花
 *      面壳卡保留 ⇒ 双卡几何互异〔hibiscus/rosa/栀子/紫丁香链第五例〕）。**包络
 *      恒 natural**（两卡均 envelopeType='natural'——花相类 preset 经卡内容分源
 *      不改包络，消费实证第十例；无 clipped 卡〔消费形制 = 公园/风景区/道路旁/
 *      河湖旁自然栽培丛——FRPS 栽培域直句；绿篱修剪态归散布线〕）；shearedSurface
 *      两态零占位（专路不实现）。
 *
 * ── 花卡记档带（朵级真比例花卡 3a/3b 消费面——非契约字段，数值依据本 Spec；
 *    边界：花卡宽单源 NERIUM_FLOWER_CARD_W_MID 与三域卡组 v 域由 3a 定，参数面
 *    不越界）──
 *   花卡宽主域 **0.032–0.038**（花径主锚 3–3.8cm〔FRPS「长和直径约3厘米」[1]
 *   + NC State 1–1.5in [6]〕近 1:1——朵级已是质量单元；照片 4–5cm 大花个体
 *   上限佐证不承主锚）；**漏斗长筒构型**（筒长 1.6–2cm [1] / FOC "tube 1.2-2.2
 *   cm" [3]——筒长/全长 ≈0.5 长筒端 + 上部扩大钟形 + 5 裂倒卵圆瓣〔裂片倒卵形
 *   顶端圆形 1.5×1cm [1]〕——几何/SDF 归 3a/3b）；**簇人口统计带 n ∈ {4,…,8}**
 *   （Spec 每序朵数 Unknown〔志书只给「数朵」定性 [1]〕→ 工程主域 4–8/簇〔照片
 *   佐证带内——fl2 顶生粉花簇 [照片槽2/槽3]〕，posHash 零 rng 分布权重 3a 定）；
 *   **总梗/花梗差分位**（总花梗 ~3cm + 花梗 7–10mm [1]——落簇内朵位间距/俯角
 *   读向：顶生聚伞外向微俯谱归 3a，朵位环方位 posHash 确定性散列）；**副花冠 =
 *   喉部弱表达位**（5 片宽鳞片状顶端撕裂伸出喉部 [1][4][6] 三源 Verified——SDF
 *   域画 5 尖齿环带 + 材质测试锁、@消费距离可见性不承诺〔照片双问分歧实证 subtle
 *   ——志书三源承结构真值〕；色锚 throat 键单源）；**蕊 5 内藏减法位**（FRPS
 *   「内藏，与柱头连生」[1] + FOC "inserted at apex of corolla tube" [4]——
 *   syringa 蕊 2 内藏同判第二例；无蕊显性建账）；花萼 5 深裂红色 3–4mm [1][3]
 *   ——近景亚像素档记档不建模；**朵级开谢时相零承诺**（连续盛花株级统计态——
 *   裁定 2；朵级统计变奏归 3b aLeafRand）。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/
 *    neriumShapeSlots.test.ts 逐项断言锚数据〔参数面自检：模块头摘要 vs 数据行
 *    一致性 + 拓扑展开，拦截笔误类缺陷——012.1 childPlan 笔误实证〕）──
 *   基干 = 6 干（照片双问 multi-stemmed clump + NC State suckering [6]——干数
 *   绝对档志书零句 Unknown → **工程定档 6**〔M14 中大档 2.5–3.2m 体量档 + 预算
 *   位——hibiscus/rhododendron/camellia/gardenia/syringa 6 干同档先例〕）→
 *   枝级展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 均匀叉〔各含末位 1.0 延伸
 *   延续枝〕——4 级链族默认）；
 *   簇位 = L3 48×3 + L4 96×3 = **432**（末两级挂簇——L3 次级/L4 末级）；
 *   卡候选 = 432 × K(=9) = **3888**（双卡分源共用；K = 9 = 3 轮生节 × 3 叶环列
 *   ——真叶 11–15cm 轮生节列 × 卡长 ⇒ 数节/卡长的质量单元口径〔euonymus K12
 *   = 6 对 ↔ viburnum K8 = 4 对——中卡带内取 3 轮生节〕）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×6×2 + L1 12×5×4×2 + L2 24×4×3×2 +
 *          L3 48×3×2×2 + L4 96×3×2×2 = **3252**；
 *   High 总面结构性上限 = 皮 3252 + 卡候选 3888×2 = **11028 ≤ 灌木带
 *   20000**（100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *
 * ── LOD 候选带与预算带第十二数据点预记（lod-spec §5.2 灌木行——High ≤
 *    20000 / Mid 2500–5000 / Low 800–1600；实测锁定归 3a 探针回填）──
 *   先验起点 = 基线带（**密度/卡尺度初值从 shrub-engineering-baseline.json
 *   工程基线带起步**——tree.md §Step 2 先验句）：结构最近构型 = hibiscus 行
 *   （**朵级花卡 + 中卡 + 多干密丛 + K9 同 K 同拓扑**——6 干 4 级链 + 簇位 432
 *   + 皮面 3252 全同构，实测 High 7550–9504 落带）+ rhododendron 行（M14 朵级
 *   花卡对位）；本例差异 = 花人口 {4,…,8}/顶位簇（vs hibiscus 每保留 L4 簇
 *   恰 1 朵——集生簇人口更高）+ 花卡宽 0.032–0.038（vs hibiscus 5–8cm 大花档
 *   收窄）——预期 High ~6000–9800 / Mid / Low 全落带（密丛带成员策略 band/
 *   band 预期）；越带报回主代理不自行调带。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——第十二成员：从族工程基线
 *    shrub-engineering-baseline.json 族带起步 + 簇尺度换算纪律 precedents/
 *    shrub.md）──
 *   密度基调 = **常绿密丛满冠**（「常绿直立大灌木」[1] + NC State rounded
 *   broadleaf evergreen [6] + 下枝满叶〔「下枝为对生」[1]——下段带叶直句侧承〕）
 *   → canopyDensity **0.92**（密生带中位：euonymus/rhododendron/camellia/
 *   gardenia/hibiscus/rosa/syringa 0.92 同带起步；疏密差异归槽 6/7 显式覆写
 *   0.80/0.95）；cardKeepRatio **0.90**（族先例带中位——nandina/hibiscus/
 *   rosa/rhododendron/camellia/gardenia/syringa 0.90 同档）；clusterMinSeparation
 *   **0.12**（簇尺度换算纪律：簇 nominal 半径 0.05–0.085 ≈ 中卡换算档〔camellia
 *   /rosa 0.12 同值直接承接——中卡档同构型〕；z-fighting 下限——轮生卡 3D 环列
 *   放射非近平面对，出面机制充分 → 0.12×(ri+rj ≈ 0.10–0.17) ≈ 1.2–2.0cm 同簇
 *   位级剔重覆盖；防互杀校验——同枝簇位距中段带部分被剔 = 轮生节列均匀化，探针
 *   回填）；channelRadius **0.065**（M14 2.5–3.2m 档干径 ~2–4cm + 中卡半宽
 *   0.025–0.035 的折衷——camellia 0.055〔2.5m〕↔ syringa 0.08〔2.8m〕之间的
 *   中卡幅档）+ channelLengthRatio 0.32（直立密丛中档）。轮生中卡尺度 = 真叶
 *   **幅宽 2–2.5cm × 轮生三叶环列合并系数 ≈2.2–3**（三叶节质量 vs 对列卡二叶
 *   节合并 ≈2 的质量同比——卡 = 叶量质量抽象非等比复刻）→ **卡宽 0.05–0.07**
 *   （中卡档：euonymus 0.04–0.06 小卡 ↔ hibiscus 0.05–0.08 中卡 ↔ viburnum
 *   0.09–0.16 大卡——中卡档中位）+ **长宽比 4.4–6.4**（真叶 11–15 ÷ 2–2.5cm
 *   完全配对带 4.4–7.5 的中段——极窄端配对〔15×2〕个体极端不采；**族内最窄
 *   单叶卡**：次窄 euonymus 1.5–2.2 / rosa 复叶 1.3–1.9 的 ~3 倍长宽比新谱位；
 *   卡长 0.22–0.45 ≈ 真叶长 11–15cm 的 1.5–3× 段〔viburnum 0.144–0.384 ≈ 真叶
 *   1.1–3× 同口径——轮生节列段合并质量单元〕）；卡内窄披针轮廓 + 先端急尖 +
 *   基部楔形 + 全缘零齿 + 中脉凹凸二面色层 + 平行密脉弱表达 + 革质光亮端 + 叶缘
 *   反卷缘带暗弱表达 + 叶面深绿/叶背浅绿二面归 3b SDF 内部——契约「真叶微观
 *   细节由 SDF 内部承载不进本域」。实测偏差 3a 探针回调记档（涌现值回调正常
 *   回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（志书零句——照片双问 multi-stemmed clump / numerous
 *   slender stems + NC State suckering [6][照片槽1] 定性 Verified → **工程定档
 *   6**〔M14 中大档六干同档先例 + 预算位〕）；分枝角绝对值（全源零句——「常绿
 *   直立大灌木」[1] + rounded [6] 定性 → 工程定档 stemLean 6–14° 直立开展谱〔
 *   rosa 5–13 直立圆整 ↔ rhododendron 7–14 开张之间的直立主相开展带；探针
 *   回调〕）；每序朵数精确值（志书只给「数朵」[1]——工程统计带 4–8/簇主域，
 *   照片佐证）；花各色型配比（红粉双主 + 白稀/黄稀端点 Verified 无配比——3b
 *   aLeafRand 统计谱消费）；salmon 橙红端（FOC [3] 单源——红端近邻谱内变奏
 *   候选记档 3b，不立独立端点键）；枝干色端 hex（定性 FRPS「枝条灰绿色」[1]
 *   Verified 无 hex → 工程端记档）。不建模：果（裁定 6 三判据否决第十三例——
 *   蓇葖 2 圆柱状 10–23cm 绿色 + **「栽培很少结果」物理缺席强否决** [1]；ler/
 *   syringa 蒴果同判先例链）；winter 卡 + autumn 键（裁定 8——常绿处置沿承山茶
 *   /栀子/海桐/珊瑚树链第五例 + 花身份资产键控无族内先例）；重瓣品种群（FOC
 *   科级「重瓣仅栽培形式」[5] + FRPS 15–18 枚三轮构型 [1]——域外记档归族门
 *   变体线，presets 主锚原种单瓣 5 裂）；白花 cv. Paihua（FRPS 1a [1]——栽培
 *   变体进白稀统计端点记档，非变体卡〔花色全域翻转非参数位——var. alba 判据〕
 *   ）；芳香（FOC "fragrant" [3] + FRPS「花芳香」[1]——非视觉身份轴记档不建模
 *   〔osmanthus/gardenia/syringa 先例链第四例；本资产花大 Showy 花色即视觉身份
 *   轴，芳香非代理位〕）；**毒性**（FRPS/FOC/NC State 三源「毒性极强」[1][3][6]
 *   ——**Constraints 层记档不入建模面**〔种植禁忌语境，非视觉身份轴；参数面与
 *   色锚零涉及〕）；朵级开谢时相（连续盛花株级统计态——朵级零承诺，裁定 2）；
 *   蕊 5 内藏（减法位——无显性建账，裁定 3）；花萼红色细裂片（3–4mm 近景亚像素
 *   ——rosa 皮刺亚像素否决判例法同判）；嫩枝稜 + 微毛（形态轴 Verified [1]——
 *   亚像素记档不建模）；侧脉平行密生每边 120 条（[1]——@卡级亚像素，3b 弱表达
 *   载波 ∥ 记档）；叶柄扁平 5–8mm 内具腺体（[1]——亚像素记档）；皮孔（志书
 *   无句 Unknown——不阻塞）；修剪态/绿篱消费形制（clipped 不建——归散布线）；
 *   5.9m/6m 上端老株（NC State/FOC 域外端记档——heightDomain 上限 3.12 ⊆
 *   2.5–3.2 工程主窗〔FRPS 5m 域外老株端记档〕）。
 *
 * 边界：夹竹桃资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享 rng
 *      恒等〕+ slot→profile 路由，见 assets/asset_shrub_nerium.asset，Step 3a
 *      交付）；**三域卡组 v 域（轮生叶卡 [0,2.97] ∥ 花卡 [3.0,5.95] ∥ 皮
 *      [6.0,6.97]——阈值 3.0/6.0 沿族规范）与花卡宽单源 NERIUM_FLOWER_CARD_W_MID
 *      （0.032–0.038 档）由 3a 几何导出、参数面不越界**；M14 主机位档（族内
 *      中大窗观花第五例——hibiscus/山茶/紫荆/紫丁香链续位；VIEW_TARGET_Y ≈1.4
 *      丛心中点归 3c）；红粉花远读 crownBlossom 冠色行承载（红粉键登账——键级
 *      计数现值 55〔2026-10-19 实测〕→ 预期 55→57，Step 3c 实数回填；本步
 *      read-set 纪律不读 registry）；taxonomy Apocynaceae 族级共享面加行归
 *      Step 3a 入口面（本步只落 profile）；比率字段以 heightDomain 涌现树高为
 *      基；角度字段以度存、弧度算（childPlan.phaseStep 弧度口径）；颜色字段为
 *      sRGB hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双卡分源键（014.12 待裁决位 2——**卡序惯例第八例**：default = 盛花
 *  身份卡（连续盛花「花期几乎全年，夏秋为最盛」[1][3][6] 株级统计态——常绿
 *  花叶同放满冠相：hab3 顶生粉花簇集中冠周上部 [照片槽3]，观花资产 default
 *  即身份卡〔散布链恒 default〕）∥ foliage = 纯叶无花态（T024 'foliage' id
 *  域消费者——hibiscus/rosa/rhododendron/camellia/cercis/gardenia/syringa 后
 *  第八例）；命名沿 yedoensis/…/syringa presetSplitsGeometry 先例。无 clipped
 *  卡、无变体卡（重瓣品种群域外——裁定 5）、无 autumn/winter 键（裁定 8 ⇒
 *  presetSplitsGeometry 人口不触发）。 */
export type NeriumCardPresetId = 'default' | 'foliage';

/** 轮生三叶环列方位步进（2π/3 = 120°——「叶3-4枚轮生」FRPS [1] ＝ NC State
 *  "opposite or in whorls of 3 or 4" [6] ＝ FOC 属 "Leaves in whorls of 3" [4]
 *  三源 + 照片两槽 whorl-like 一致 [照片槽1/槽4]；**族内轮生首例 = 叶序三态
 *  集齐**：euonymus/viburnum/gardenia/syringa π 对生二列 ↔ pittosporum/
 *  nandina/hibiscus/rosa/rhododendron/camellia 黄金角互生 ↔ 本例 2π/3 轮生
 *  环列——对列卡语言轮生改写〔裁定 4：hibiscus 互生改写同型第二种——机制层
 *  节列 v 域同构 + 挂点律内容物层改写〕）。3a 确定性消费零 rng；簇内卡候选
 *  方位语言（每节 3(–4) 叶 120°(90°) 环列方位公式 + 节间错位角 + **下段对生
 *  域门控 v 域回退**〔FRPS「下枝为对生」——v 域下段 2 叶/节 ±s 镜像对，对列卡
 *  原律〕）同律归 3a。 */
const WHORL_PHASE_STEP = (2 * Math.PI) / 3;

/**
 * 双卡分源切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双卡源 rng 消费恒等的
 * 结构性保证，见模块头设计 ①②③；测试锁 schema 封闭）。**两卡源包络恒
 * natural**：花相卡经卡内容分源不改包络（花卡人口〔default〕与常绿叶冠〔两卡
 * 同绿〕挂同一多干丛发射骨架——包络参考系 = 槽 profile 的 envelope* 字段组
 * 不变）；shearedSurface 两态零占位（专路不实现——契约 doc 泛化句消费实证
 * 第十例）。
 */
export const NERIUM_CARD_PRESETS: Record<NeriumCardPresetId, ShrubEnvelopeSwitch> = {
  /** default = 盛花身份卡（卡序惯例第八例——常绿花叶同放连续盛花）；朵级花卡
   *  人口 = 保留 L4 顶位簇（isTip）入门（q ≥ 0.72 外冠壳路由门 FLOWER_SHELL_Q
   *  ——门语义消费）候选末 n 位路由（n ∈ {4,…,8} posHash 零 rng——簇人口统计带
   *  见模块头花卡记档带），3a；红粉双主 + 白稀/黄稀统计谱 + 副花冠喉部弱表达
   *  深端归 3b 键控——色锚 NERIUM_PRESET_COLOR_ANCHORS。 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** foliage = 纯叶无花态（T024 'foliage' id 域——非盛花读向的常绿叶冠；花路由
   *  结构性关闭〔恒全轮生叶卡〕）。包络与 default 逐字段相同（卡内容分源
   *  ——零包络差异）。 */
  foliage: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**南方公园/道路旁中龄多干密丛常绿盛花个体**
 * ——树高锚 **2.8m**（工程主窗 [2.5, 3.2]m〔裁定 9——FRPS「高达5米」域外老株端
 * + NC State 1.5–5.9m 园艺全域 × rounded 典型栽培态 2.5–3.2m 锚定 [6]〕中位段、
 * **M14 中大档**主体 ~2.8m × rounded 幅 ≈ 14.5m²）、**多干丛生 rounded 包络**
 * （照片双问 multi-stemmed clump + NC State rounded [6]——干数工程定档 6；
 * w/h **1.00** ⊂ 本资产裁定谱 [0.90, 1.10]（rounded ≈0.9–1.1 主带）⊆ 族工程带
 * [0.74, 1.22]〔NC State 高幅 rounded 近等 + 体量窗配对——rounded 近等主锚〕）、
 * 密丛 0.92、**轮生中卡**（2π/3 三叶环列步进 + K9 = 3 轮生节——**族内最窄
 * 单叶卡 aspect 4.4–6.4**）+ **顶位集生簇朵级花卡**（保留 L4 顶位簇 × q≥0.72
 * 门 × 末 n 位 n∈{4,…,8}——rosa 集生簇方法 + 杜鹃枝顶位第二跳）。结构计数类
 * （basalStemCount / stems·levels radial·segs / childPlan / 簇位数 / K /
 * stemRank 数组长度）与叶身份类（轮生卡尺寸 / 长宽比域 / 枝干色组）全槽恒等；
 * 槽差异全部落连续形态参数。
 */
export const NERIUM_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **2.8m**（M14 工程主窗 [2.5, 3.2]
   *  〔裁定 9——FRPS「常绿直立大灌木，高达5米」[1] 的 5m = 域外老株端记档 +
   *   NC State 1.5–5.9m [6] × rounded 典型栽培态的工程窗〕中位段；全槽域 ⊆
   *  [2.5, 3.2]。**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值（M14 档
   *  体量摆幅档归 3b）。【体量域机制 = 家族共性候选；域锚 = 夹竹桃特有
   *  （FRPS/NC State/照片三源 Verified [1][6][照片槽1] 的工程主窗中位段映射）】 */
  heightDomain: [2.65, 0.3],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档志书零句——照片双问 multi-stemmed
   *  clump / "numerous slender, pale-grey erect stems" + NC State suckering
   *  [6][照片槽1] 定性 Verified）→ **工程定档 6**（M14 中大档 2.5–3.2m 体量档
   *  + 密丛预算位〔6 干 × childPlan 2/2/2/2 → 簇位 432 × K9 → 结构性上限
   *  11028 ≤ 20000，模块头〕；hibiscus/rhododendron/camellia/gardenia/syringa
   *  6 干同档先例）。【结构计数类：槽间恒等】；【干数机制 = 家族共性候选；值 =
   *  工程设定（Unknown 绝对档工程定档——同档先例 + 预算位取档依据记档）】 */
  basalStemCount: 6,
  /** 基盘发射半径 / 树高。多干自基盘发射 + suckering 基盘散布（NC State
   *  suckering [6] + 照片自基部多干 [照片槽1]）→ 基盘散布半径 ≈ 树高 5.5%
   *  （2.8m 档 ≈ 15cm——6 干自 suckering 基盘发射的散布丛基读向；族带 0.045–
   *  0.06 中位偏上）。【机制 = 家族共性候选；值 = 夹竹桃特有（suckering 定性
   *  Verified [6][照片槽1] 工程映射）】 */
  basalOriginRadius: 0.055,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）→
   *  方向 = 「常绿直立大灌木」[1] 三源一致 + rounded [6] → **直立开展谱**工程
   *  定档 **6°** 下限（谱系定位：rosa 5–13° 直立圆整 ↔ rhododendron 7–14°
   *  开张之间的直立主相开展带——干群直立主相 + 上部外拱成 rounded 的开展读向；
   *  探针回调）。【机制 = 家族共性候选；值 = 工程设定（方向 Verified 定性
   *  [1][6]）】 */
  stemLeanMin: 6,
  /** 干倾角域跨度（6–14° 域——直立大灌木带散布：干群直立主相 + 开展个体谱；
   *  干上部外拱成 rounded 由 stemCurve 承载）。【同上】 */
  stemLeanSpan: 8,
  /** 干外拱曲率（「直立大灌木 + rounded」[1][6] 的曲率侧——干先直立后外拱成
   *  圆冠肩位；与 levels.arch 枝级外拱两段共构）。幅度 **0.33** = 工程设定
   *  （M14 rounded 档：rhododendron 0.32 / syringa 0.33 / camellia 0.34 带——
   *  rounded 收缘中位；探针回调）。【机制 = 家族共性候选；值 = 工程设定（方向
   *  Inferred [1][6]）】 */
  stemCurve: 0.33,
  /** 丛心高 / 树高。rounded 近等冠丛心中位（NC State rounded [6]——无 vase
   *  上偏 / 无下垂下偏）→ 丛心 **0.50 中位**（密度场参考系中心；消费语义沿
   *  T009.3 教训：不动几何只进参考系）。【机制 = 家族共性候选；值 = 夹竹桃特有
   *  （株型 Verified [6] 工程映射）】 */
  clumpCenterHeight: 0.5,
  /** 近地面密生地板（**灌木身份轴**）：**0.52 密丛中高位**（常绿密丛满冠 +
   *  **下枝满叶**〔FRPS「下枝为对生」[1]——下段带叶直句侧承；vs euonymus
   *  0.55–0.62 近地面满密 ↔ camellia 0.48 密丛中位——密丛中高位〕；与首过渡
   *  ts 0.18 低位分枝共构下段带）。【机制 = 家族共性候选（身份轴字段）；幅度
   *  = 夹竹桃特有（下枝带叶 + 常绿密丛定性 Verified [1][6] 工程映射）】 */
  branchDensityFloor: 0.52,
  /** 丛形不对称（干方位抖动幅度缩放）。0.32 = 工程设定（族中位；偏丛槽 3
   *  覆写 + rank 势差相干承载）。【机制 = 家族共性候选；幅度 = 工程设定】 */
  clumpAsymmetry: 0.32,
  /** 干 rank 长度乘子（6 干方位序——近均分带内温和势差；偏丛槽 3 压倒性
   *  覆写）。工程设定（多干环内势差的家族方法沿用——6 干环近均分带）。【数组
   *  长度 = 结构计数类：槽间恒等；值 = 连续】【机制 = 家族共性候选；值 = 工程
   *  设定】 */
  stemRankLength: [1.1, 1.04, 1.0, 0.96, 0.92, 0.88],
  /** rank 起径乘子（与长度同向——主导干更粗）。工程设定。【同上】 */
  stemRankRadius: [1.05, 1.0, 0.97, 0.94, 0.92, 0.9],

  // ── 冠形包络（密度场参考系形态——双卡分源共享；卡分源位在
  //    NERIUM_CARD_PRESETS preset 维）──
  /** 自然包络冠幅 / 树高。**w/h ≈1 rounded 主锚**（裁定 9）：NC State 高幅
   *  rounded [6] + 体量窗 2.5–3.2m × 1.8–3.0m 冠幅 [6] 的典型态近等配对 →
   *  slot-0 = **1.00**（⊂ 本资产裁定谱 [0.90, 1.10]（rounded ≈0.9–1.1 主带）
   *  ⊆ 族工程带 [0.74, 1.22]——无越带槽；**涌现宽物理轴记档**〔承先例教训〕：
   *  本字段仅驱动密度场参考系，物理冠幅涌现由干姿〔stemLean 6–14° +
   *  stemCurve 0.33〕+ 枝级外拱 + 中卡/花卡外伸共构——探针核涌现 w/h ∈ 带，
   *  越带即回调物理轴不动 config 设计位〔先例裁定句同构〕）。【机制 = 家族
   *  共性候选；带与锚 = 夹竹桃特有（NC State rounded Verified [6] + 体量窗
   *  配对工程映射）】 */
  envelopeWidthRatio: 1.0,
  /** 冠顶偏置（密度场高度向调制）。rounded 常绿 + **顶生聚伞花序集中枝上段**
   *  （FRPS「聚伞花序顶生」[1] + hab3 顶生粉花簇集中冠周上部 [照片槽3]）→
   *  顶密 **0.03 微正偏**（上段花位富集读向的密度场侧——vs syringa 0.03 枝上
   *  侧芽大序同档：顶生位更靠端的弱偏置）。【机制 = 家族共性候选；值 = 夹竹桃
   *  特有（顶生花序位读向 Verified [1][照片槽3] 工程映射）】 */
  envelopeTopBias: 0.03,
  /** 壳层满密度起点。密度先验（族工程基线密生带中位起步——euonymus 0.44 /
   *  pittosporum 0.42 / viburnum 0.42 / hibiscus 0.42 / rosa 0.42 /
   *  rhododendron 0.42 / camellia 0.42 / gardenia 0.42 / syringa 0.42 满丛带
   *  中位；探针回调）。【机制 = 家族共性候选；值 = 密度先验（工程设定记档
   *  ——基线带起步）】 */
  envelopeShellStart: 0.42,
  /** 芯层起点。**0.20 族中位**（euonymus/pittosporum 0.14–0.20 带——hibiscus/
   *  rosa/rhododendron/camellia/gardenia/syringa 探针回调终值同档；探针
   *  回调）。【同上】 */
  envelopeCoreStart: 0.2,
  /** 芯层地板密度（常绿密丛内膛下端——**0.08 族中位**〔hibiscus/rosa/
   *  rhododendron/camellia/gardenia/syringa 同档〕；探针回调）。【同上】 */
  envelopeCoreFloor: 0.08,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = **密丛带中位起步**——0.92：euonymus/rhododendron/
   *  camellia/gardenia/hibiscus/rosa/syringa 同带〔基线密生带〕；常绿密丛满冠
   *  + 花叶同放满冠相 [1][6]；疏密差异归槽 6/7 显式覆写 0.80/0.95）。【密度
   *  乘子类 = 家族共性候选；基调 = 夹竹桃特有（常绿密丛满冠工程映射 + 值工程
   *  记档——基线密生带中位起步）】 */
  canopyDensity: 0.92,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 × keep）。
   *  0.90 = 族先例带中位（nandina/hibiscus/rosa/rhododendron/camellia/
   *  gardenia/syringa 0.90 同档；探针回调主位）。【工程设定——账目存活率位】 */
  cardKeepRatio: 0.9,
  /** 基干通道半径（米）。**M14 档干径换算**：2.5–3.2m 多干丛生基径 ~2–4cm
   *  + 中卡半宽 0.025–0.035 的折衷 → 0.065（通道 ≈ 2–2.6× 卡半宽——直立密丛
   *  下段通透带；camellia 0.055〔2.5m 档〕↔ syringa 0.08〔2.8m 档大中卡〕
   *  之间的中卡幅档）。【机制 = 家族共性候选；值 = 夹竹桃特有（干径比例 +
   *  卡宽换算工程映射）】 */
  channelRadius: 0.065,
  /** 通道保护段占干长。**0.32 中档**（直立密丛下段保护——首过渡 ts 0.18 低位
   *  分枝 + branchDensityFloor 0.52 密丛中高位地板共构下段带；vs camellia
   *  0.30 密生偏松 ↔ syringa 0.35——直立密丛中档）。【机制 = 家族共性候选；
   *  值 = 夹竹桃特有（株型工程映射）】 */
  channelLengthRatio: 0.32,
  /** 簇位数（末两级每枝——L3 次级/L4 末级各 3 位：4 级链末两级沿枝轮生节列
   *  ——「叶3-4枚轮生」的挂点计划位〔工程设定：L3 48×3 + L4 96×3 = 432 × K9
   *  的拓扑基，模块头算术；保留簇数随 seed 由簇级抑制确定〕）。【结构计数类：
   *  槽间恒等】【工程设定——挂点采样计划位（密度探针定档）】 */
  clustersL3: 3,
  clustersL4: 3,
  /** 簇挂点 t 域下限（沿枝弧长——**全枝轮生密列中段偏内挂点**：夹竹桃叶沿枝
   *  全长轮生密列〔FRPS「叶3-4枚轮生」[1] 全株叶列语境 + 照片整枝满叶 [照片
   *  槽1/槽4]——vs 杜鹃枝端簇生〕→ 中段偏内 0.30/0.36〔euonymus 0.28/0.24 密
   *  生内布 ↔ camellia 0.36/0.42 全枝散生之间的中段偏内——密列读向；**枝顶
   *  花位**由 L4 末位簇顶位 × isTip × q≥0.72 门承接〔3a，模块头设计②〕〕；
   *  校准回调主位）。【工程设定——挂点采样计划位（方向 Verified 三源 [1][4][6]
   *  + 分布工程）】 */
  clusterInnerStartL3: 0.3,
  clusterInnerStartL4: 0.36,
  /** 末级簇半径域（米）。**卡贴挂点**纪律：簇半径 ≈ 卡半宽带〔卡宽 0.05–0.07
   *  → 卡半宽 0.025–0.035〕+ 轮生环列 3D 展开盘余量 → 0.05–0.085（camellia
   *  修复轮 0.055–0.09 / hibiscus 0.05–0.09 中卡档同带；cap 后短枝梢簇随之
   *  缩小）。【簇半径比类机制 = 家族共性候选；绝对量级 = 夹竹桃特有（中卡
   *  尺度共带工程映射）】 */
  clusterRadiusMin: 0.05,
  clusterRadiusSpan: 0.035,
  /** 次级簇半径乘子（次末级 L3 簇略大——承接更粗次末级枝）。工程设定（家族
   *  方法沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝簇间
   *  间隙保证）。工程设定（家族沿用——M14 档枝长的中位 cap）。【家族共性候选；
   *  值 = 工程设定】 */
  clusterRadiusLengthCap: 0.5,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——确定性不破：挂点 rng 足额
   *  消费后丢弃）。**簇尺度换算纪律定档 0.12**（precedents/shrub.md——camellia
   *  /rosa 中卡档同值直接承接：①换算基准——簇 nominal 半径 0.05–0.085（L3
   *  ×1.15 → 至 0.098）⊂ 中卡换算带；②z-fighting 下限——轮生卡 3D 环列放射
   *  〔非对列卡近平面对〕出面机制充分，共位剔除仅需防同位重叠 → 0.12×(ri+rj
   *  ≈ 0.10–0.17) ≈ 1.2–2.0cm 同簇位级剔重覆盖；③防互杀校验——M14 末级枝长
   *  同枝邻距下段 ≥ 阈值下段、邻枝簇间距 >> 阈值上限，同枝中段部分被剔 = 轮生
   *  节列均匀化〔全枝轮生密列读向〕，探针回填。疏密槽 6/7 相对覆写 0.14/0.10。
   *  ）。【工程设定——管线抑制位（簇尺度换算定档）】 */
  clusterMinSeparation: 0.12,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且卡源间恒等**：K 不进卡分源表 =
   *  双卡源 rng 消费恒等的结构性保证，模块头设计②）。**K = 9 = 3 轮生节 × 3
   *  叶环列**：轮生叶序三源 [1][4][6]（**族内轮生首例——叶序三态集齐**：π
   *  对生 ↔ 黄金角互生 ↔ 2π/3 轮生；每簇 9 候选 = 3 个轮生节位的叶列质量单元
   *  〔每节 3 叶 120° 环列零 rng 确定性实现 + 节间错位角 + 下段对生域 v 域
   *  回退 ±s 镜像对——3a〕）；数值 = **中卡档负调**（真叶幅宽 2–2.5cm + 长
   *  11–15cm〔FRPS 域 [1]〕：euonymus K12 小卡 ↔ viburnum K8 大叶谱位间取 9
   *  ——中卡档中位 + 预算折衷〔432×9×2 + 皮 3252 = 11028 ≤ 20000 密丛带，
   *  模块头——hibiscus K9 同 K 同拓扑实测落带先验〕）；**K = 9 奇数**：Mid
   *  掩码 j%2<1 下花位序 j = K−1 = 8 恒入选 = **花身份 Mid 延续的结构位**
   *  （nandina K3 果卡 / hibiscus K9 花卡 / rosa K7 花卡同判例——奇数 K 的族
   *  掩码取整档）。【结构计数类：槽间恒等】【轮生节列机制 = 家族共性候选；
   *  K 值 = 工程设定（候选计划 + 叶幅负调 + 预算折衷 + Mid 掩码安全位）】 */
  clusterLeavesL3: 9,
  clusterLeavesL4: 9,
  /** 轮生中卡宽域（米）——**族内最窄单叶卡（窄披针）**：真叶**幅宽 2–2.5cm**
   *  （「窄披针形……长11-15厘米，宽2-2.5厘米」FRPS [1]——任务书候选宽 1–2.5
   *  修正为 FRPS 2–2.5 主锚；FOC 归并宽域 1–3.5cm 含原生种群记档 [3]）×
   *  **轮生三叶环列合并系数 ≈2.2–3**（三叶节质量 vs 对列卡二叶节合并 ≈2 的
   *  质量同比——卡 = 叶量质量抽象非等比复刻）→ 0.044–0.075 → **卡宽 0.05–0.07**
   *  （中卡档：euonymus 0.04–0.06 小卡 ↔ hibiscus 0.05–0.08 中卡 ↔ viburnum
   *  0.09–0.16 大卡——中卡档中位；卡内窄披针轮廓 + 先端急尖 + 基部楔形 + 全缘
   *  零齿载波 + 中脉凹凸二面色层 + 平行密脉弱表达 + 革质光亮端 + 叶缘反卷缘带
   *  暗弱表达 + 叶面深绿/叶背浅绿二面归 3b SDF 内部——契约「真叶微观细节由
   *  SDF 内部承载不进本域」）。【卡尺寸域类 = 家族共性候选；绝对量级 = 夹竹桃
   *  特有（真叶域 Verified [1][3][6] × 家族映射）】 */
  leafWidthMin: 0.05,
  leafWidthSpan: 0.02,
  /** 轮生卡长宽比域。真叶**长 11–15 ÷ 宽 2–2.5cm** 独立域的**配对推断带**
   *  4.4–7.5 → **中段 4.4–6.4**（极窄端配对〔15×2 = 7.5〕个体极端不采——
   *  配对主形带窄披针纵长主形 [1] 的典型配对段；**族内最窄单叶卡**：次窄
   *  euonymus 1.5–2.2 / rosa 复叶 1.3–1.9 的 ~3 倍长宽比新谱位——族内既有
   *  叶卡全部宽叶域后的首张窄披针卡；卡长 0.22–0.45 ≈ 真叶长 11–15cm 的
   *  1.5–3× 段〔viburnum 0.144–0.384 ≈ 真叶 1.1–3× 同口径——轮生节列段合并
   *  质量单元〕）。【长宽比域类 = 家族共性候选；值 = 夹竹桃特有（Spec 域配对
   *  推断——FRPS 域 Verified [1]，aspect 由长宽数值推导 Inferred）】 */
  leafAspectMin: 4.4,
  leafAspectSpan: 2.0,

  /** 枝干色组（3b 消费——**皮语言不立号第十二例维持**：裁定 7——多干密丛
   *  叶幕密生皮面近距可见度低身份条件不变 → **两色字段即枝龄两段谱两端 +
   *  弱色差**：老端灰绿〔「枝条灰绿色」FRPS [1] 直句 + 照片 pale-grey stems
   *  佐证 [照片槽1]〕↔ 嫩端绿灰〔「嫩枝条具稜，被微毛」[1]——嫩端色志书
   *  未明写，绿灰端工程档；稜/微毛亚像素记档不建模〕——**两段弱色差无中段**
   *  （色差弱于 rosa 三段谱属两段弱式记档——v 域门控架构沿承 euonymus 式
   *  第十二式）；皮孔 Unknown 记档不阻塞；段点阈值归 3b v 域门控实现位。
   *  全组【槽间恒等（身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生嫩枝**绿灰端**——「嫩枝条具稜，被微毛，老时毛脱落」
     *  FRPS [1]〔嫩端色未明写 → 工程端记档：绿灰——嫩部绿相先于灰化〕。色值
     *  0x7a8a6e = (122,138,110) = 工程映射（G−R = 16 绿灰微绿——嫩端绿相侧
     *  谱位；hex 无权威源 → 工程端记档，形态轴 Verified [1]）。【字段 = 家族
     *  共性候选；色值 = 夹竹桃特有（嫩端工程档——绿灰端记档）】 */
    twigColor: 0x7a8a6e,
    /** 老干色（老枝/干**灰绿端**——「枝条灰绿色」FRPS [1] 直句 + 照片 pale-grey
     *  stems [照片槽1]。色值 0x8a9484 = (138,148,132) = 工程映射（G−R = 10
     *  灰绿微绿——**灰绿直句的 RGB 侧**：绿通道微强 + 低饱和灰调；hex 无权威
     *  源 → 工程端记档，定性 Verified [1][照片槽1]；**与嫩端弱色差**〔裁定 7〕
     *  ——两段灰绿域内的明度-绿相双微差）。【字段 = 家族共性候选；色值 =
     *  夹竹桃特有（老端定性 Verified FRPS 直句工程映射）】 */
    oldStemColor: 0x8a9484,
  },

  /** 基干管拓扑（径向 6 / 环段 **6**——M14 2.5–3.2m 档干加长：与 ~2.3m 干长
   *  匹配〔syringa/hibiscus M14 同档 segs 6 同值；vs camellia segs 5 @2.5m
   *  一档之下——本例 2.8m 锚 + 密丛满冠枝量取 6〕；radial 6 维持〔M14 档消费
   *  观距下近距圆度档同族〕）。【radial/segs = 结构计数类：槽间恒等】【工程
   *  设定（面数档）】；wander 0.03 = 直立主相干姿的族中位游走。 */
  stems: { radial: 6, segs: 6, wander: 0.03 },

  /** 四级枝拓扑（L1 → 末级 L4——**4 级链族默认**：「多干丛生密丛」自由分枝无
   *  退化〔hibiscus/rosa/rhododendron/camellia/gardenia/syringa 同构 4 级链〕；
   *  粗枝刚直 → 细枝纷乱主次分级；**arch 逐级增强**（L1 0.13 斜出 → L4 0.28
   *  末级外拱——「rounded 收缘外拱」的枝级梯度〔gardenia 0.15→0.27 ↔
   *  rhododendron 0.15→0.27 ↔ syringa 0.13→0.28 带中位〕；与干级 stemCurve
   *  0.33 两段共构 rounded 拱语言）。radial/segs【结构计数类：槽间恒等】
   *  【工程设定（面数档——L1 segs 4 = M14 档枝长匹配）】；wander/arch 数值
   *  工程设定（方向 Inferred [1][6]）。【wander/arch = 家族共性候选（连续）；
   *  值 = 工程设定】 */
  levels: [
    { radial: 5, segs: 4, wander: 0.05, arch: 0.13 },
    { radial: 4, segs: 3, wander: 0.07, arch: 0.18 },
    { radial: 3, segs: 2, wander: 0.1, arch: 0.23 },
    { radial: 3, segs: 2, wander: 0.13, arch: 0.28 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 ts 0.18 近地面分枝位**——多干丛生自低位
   *  分枝的灌木身份轴工程位〔族谱系：euonymus 0.14–0.18 近地面密丛端 ↔
   *  rhododendron 0.22 中低位——本例 0.18 近地面密丛端：**下枝满叶**〔FRPS
   *  「下枝为对生」[1] 下段带叶直句侧承〕+ branchDensityFloor 0.52 密丛中高位
   *  地板共构下段带〕；L1→L4 逐级 ts 中段 + 末位 1.0 延伸延续枝——末位簇 =
   *  枝端顶位〔**枝顶花位路由承接位**——L4 末位簇 × isTip × q≥0.72 门 × 末
   *  n 位，模块头设计②〕）。【ts = 结构计数类：槽间恒等】【工程设定（采样
   *  计划——株型定性 Verified + 分布工程）】；**phaseStep = 2π/3 轮生三叶环列
   *  步进**——「叶3-4枚轮生」FRPS [1] ＝ NC State "whorls of 3 or 4" [6] ＝
   *  FOC 属 "Leaves in whorls of 3" [4] 的级内方位律（**族内轮生首例——叶序
   *  三态族内首次集齐**：π 对生 ↔ 黄金角互生 ↔ 2π/3 轮生——对列卡语言轮生
   *  改写〔裁定 4，hibiscus 互生改写同型第二种〕；逐级环列相位 + 节间错位角 +
   *  簇内卡候选方位〔每节 3(–4) 叶 120°(90°) 环列 + 下段对生域 v 域回退 ±s
   *  镜像对——对列卡原律〕同律归 3a 确定性实现零 rng）。【phaseStep = 家族
   *  共性候选（轮生环列步进锚——首消费）】 */
  childPlan: [
    { ts: [0.18, 1.0], phaseStep: WHORL_PHASE_STEP },
    { ts: [0.3, 1.0], phaseStep: WHORL_PHASE_STEP },
    { ts: [0.34, 1.0], phaseStep: WHORL_PHASE_STEP },
    { ts: [0.38, 1.0], phaseStep: WHORL_PHASE_STEP },
  ],
};

/**
 * 夹竹桃 preset 色锚冻结表（**三处同源色锚对账导出——单源：3b 材质配方
 * （叶深绿锚 / 花色谱红粉双主四端点统计谱〔3b aLeafRand 消费〕/ 副花冠喉部
 * 弱表达深端 / 皮两段谱）/ 3c CROWN_PRESETS 双行（crownBlossom + crownFoliage）
 * / 注册面 meta swatch 全部从本导出 import 消费，注册面零手写十六进制**
 * 〔MICROMALUS_PRESET_COLOR_ANCHORS DAG 先例 + 族内 rosa/camellia 十键表结构
 * ——**本 Step 键集提案，3b/3c 派遣简报冻结命名与键；实测涌现需回调时报回
 * 主代理对账后改**〕。数值依据 Spec §消费摘要 + §3–§4（花色域红粉双主——
 * FRPS「花冠深红色或粉红色，栽培演变有白色或黄色」[1] + FOC "purplish red,
 * pink, white, salmon, or yellow" [3] + NC State "pink to peach to white" [6]；
 * 叶面深绿 [1]；皮两段谱 [1][照片槽1]）。
 */
export interface NeriumPresetColorAnchors {
  /** 花谱深红主端 #b23255（**主谱双端之一**——FRPS「深红色」[1] + FOC
   *  "purplish red" [3] 端 + 池句「花红色」[2] 主读向；(178,50,85)——R−G =
   *  128 深红主相 + **B−G = +35 玫微紫尾**〔FOC "purplish red" 端的 RGB 侧
   *  ——vs rosa #c03040 正红 B−G=+16 / camellia #c0262c B−G=+6：夹竹桃深红
   *  端偏玫红相的谱位差分〕；default 谱主位〔3b aLeafRand 统计谱消费——红粉
   *  双主配比 Unknown〕） */
  flowerRed: number;
  /** 花谱粉红主端 #eba7bb（**主谱双端之二**——FRPS「粉红色」[1] + FOC "pink"
   *  [3] + NC State "pink" [6]；(235,167,187)——低饱和粉 R−B = 48；default 谱
   *  主位之二〔红粉双主统计谱——rosa 四端点统计谱先例对位〕） */
  flowerPink: number;
  /** 花谱白端（稀）#f7f4f2（「栽培演变有白色」FRPS [1] + FOC "white" [3]——
   *  (247,244,242) 近白微暖；**白稀端**——cv. Paihua 栽培变体 [1] 同端收录；
   *  谱内低频统计端〔非独立时点键控〕；白瓣短波吸收修不适用〔红粉主谱——
   *  014.10R 同 syringa 判，测试锁 absence〕） */
  flowerWhite: number;
  /** 花谱黄端（稀）#e6d193（「栽培演变有……黄色」FRPS [1] + FOC "yellow"
   *  [3]——(230,209,147) 淡黄端 R−B = 83；谱内低频统计端；**salmon 橙红端
   *  FOC [3] 单源 = 红端近邻谱内变奏候选记档 3b，不立独立端点键**〔键集四
   *  端点 = 红粉双主 + 白稀 + 黄稀——裁定 5〕） */
  flowerYellow: number;
  /** 副花冠喉部弱表达深端 #93254f（**喉部弱表达位**〔裁定 3〕——FRPS「花冠
   *  喉部具5片宽鳞片状副花冠，每片其顶端撕裂，并伸出花冠喉部之外」[1] + FOC
   *  "corona segments 5, petal-like, large, fringed" [4] + NC State "The
   *  flowers have a corona" [6] 三源 Verified 承结构真值；(147,37,79)——
   *  R−G = 110 深端 + B−G = +42 玫深尾：漏斗喉部副花冠鳞片 + 筒内面深端读向
   *  （照片双问分歧 → @消费距离 subtle——SDF 域画 5 尾齿环带 + 材质测试锁、
   *  中距可见性不承诺〔mume 亚像素纪律谱〕；**蕊 5 内藏减法位无键**〔FRPS
   *  「内藏，与柱头连生」[1]——syringa 蕊 2 内藏同判第二例〕）；3b 花卡
   *  SDF 喉部域色消费——单源键防 3b 手写） */
  throat: number;
  /** 叶上面深绿锚 #295b39（default/foliage 共用叶冠底色——「叶面深绿，无毛」
   *  FRPS [1]；(41,91,57)——G−R = 50 深绿主锚；**叶背浅绿端 = 3b 二面性承载
   *  不立键**〔FRPS「叶背浅绿色」[1]〕；革质光亮端 + 中脉凹凸二面色层 +
   *  平行密脉弱表达 + 叶缘反卷缘带暗弱表达归 3b；**同绿对教训锁：≠
   *  euonymus 0x356844 / ≠ osmanthus 0x38683a / ≠ pittosporum 0x31623e /
   *  ≠ viburnum 0x2e5e40 / ≠ nandina 0x2c5a4c / ≠ hibiscus 0x3a6344 / ≠
   *  rosa 0x2f5a37 / ≠ rhododendron 0x335c46 / ≠ camellia 0x27523d / ≠
   *  gardenia 0x41723a / ≠ syringa 0x2e5947 逐位**〔十一成员全列核验〕） */
  leaf: number;
  /** 盛花远距混相冠色 #966a6f（crownBlossom——**红粉双主混相**：flowerRed
   *  ×0.30 + flowerPink ×0.35 + leaf ×0.35 派生（连续盛花满冠被覆〔「花期
   *  几乎全年，夏秋为最盛」[1]——株级统计态的花盖度高位〕→ (150,106,111)
   *  ——R−G = 44 红主相远读 + B−G = +5 玫微尾；**rosa #a05855 红主对位参考
   *  ——本资产深红粉双主取混相值**〔裁定 5〕：双主混相 vs rosa 红单主的谱位
   *  差分〕；3c CROWN_PRESETS default 行消费面，材质 GLSL 零消费；**红粉键
   *  登账**承载行〔裁定 9——键级计数 55→57，Step 3c 实数回填〕） */
  crownBlossom: number;
  /** 纯叶远距冠色 #377b4d（crownFoliage——foliage 卡常绿叶冠远距读向端
   *  (55,123,77)——叶绿锚的远距提亮派生〔G−R = 68 绿主相〕；3c
   *  CROWN_PRESETS foliage 行消费面——双卡 default 盛花 ∥ foliage 纯叶的冠色
   *  双行需求〔rosa/camellia 同构〕；**族内同绿对教训锁：≠ rosa #40704a /
   *  ≠ camellia #3a5f4c / ≠ rhododendron #417050 / ≠ gardenia #5c7f4b / ≠
   *  cercis #517548 / ≠ syringa crownLeaf #3c765f / ≠ osmanthus crownLeaf
   *  #496b4b 逐位**〔既有冠色绿全列核验〕） */
  crownFoliage: number;
  /** 皮两段谱嫩端绿灰 #7a8a6e（profile stemMaterial.twigColor 单源再导出——
   *  DAG 上游 = 槽 profile；嫩枝具稜被微毛 [1]——嫩端绿灰工程档〔弱色差两段
   *  第十二式，裁定 7〕） */
  twig: number;
  /** 皮两段谱老端灰绿 #8a9484（profile stemMaterial.oldStemColor 单源再导出
   *  ——同上；「枝条灰绿色」FRPS [1] 直句——**两段弱色差无中段**〔vs rosa
   *  三段〕） */
  oldStem: number;
}

/** 夹竹桃 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch /
 *  3c 冠色行全部经本表；twig/oldStem = 槽 profile stemMaterial 单源再导出
 *  〔DAG 上游 = NERIUM_SLOT0_PROFILE.stemMaterial——族先例两色字段在 profile
 *  的组织同构；两段谱 = 两端直通无第三段〕；键集 = 花谱红粉双主 + 白稀/黄稀
 *  四端点 + 副花冠喉部弱表达深端 + 叶/冠双行/皮两段十键〔rosa/camellia 十键
 *  组织的观花红粉谱差分位——**本 Step 提案键集，3b/3c 派遣简报冻结**〕） */
export const NERIUM_PRESET_COLOR_ANCHORS: NeriumPresetColorAnchors = {
  flowerRed: 0xb23255,
  flowerPink: 0xeba7bb,
  flowerWhite: 0xf7f4f2,
  flowerYellow: 0xe6d193,
  throat: 0x93254f,
  leaf: 0x295b39,
  crownBlossom: 0x966a6f,
  crownFoliage: 0x377b4d,
  twig: NERIUM_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: NERIUM_SLOT0_PROFILE.stemMaterial.oldStemColor,
};

/**
 * slot-1 直立窄端组合（009.3 差量语法——沿家族先例）：**冠形轴窄端**——
 * 0.90（本资产裁定谱 [0.90, 1.10] rounded 主带下界——直立个体〔「常绿直立
 * 大灌木」[1] 直立端的窄冠个体谱；干数恒 6 结构计数不动〕；谱 ⊆ 族工程带
 * [0.74, 1.22]）。组合：冠幅比降至谱下界（0.90）+ 冠顶偏置正（0.06 顶密
 * ——直立纵域）+ 丛心升（0.54——叶幕更高置）+ 干群最直立（stemLean 4–10°：
 * min 4 / span 6——直立端〔「直立大灌木」直立主相极端端〕）+ 外拱减弱
 * （stemCurve 0.28——基 0.33 的收档）+ 体量域微下移（直立端垂直效率补偿预收
 * ——域中值 ≈2.82；gardenia/rhododendron/syringa 同型）。
 */
const NERIUM_SLOT1_PROFILE: ShrubShapeProfile = {
  ...NERIUM_SLOT0_PROFILE,
  /** 体量域：直立端**下移补偿**（直立干群垂直效率高 → 涌现偏高补偿预收——域
   *  中值 ≈2.82；探针回调——gardenia/rhododendron/syringa 同型）。【夹竹桃
   *  特有（冠形轴槽内展开——探针回调）】 */
  heightDomain: [2.7, 0.24],
  envelopeWidthRatio: 0.9,
  envelopeTopBias: 0.06,
  clumpCenterHeight: 0.54,
  stemLeanMin: 4,
  stemLeanSpan: 6,
  stemCurve: 0.28,
};

/**
 * slot-2 开展宽端组合（009.3 差量语法）：**冠形轴宽端**——1.10（本资产裁定谱
 * [0.90, 1.10] 上界——rounded 谱系的开展宽个体〔NC State 1.8–3.0m 冠幅宽端
 * 配对 + 照片开展丛株 [照片槽1]〕；谱 ⊆ 族工程带 [0.74, 1.22] **无越带槽**）。
 * **涌现宽杠杆记档（承族先例回调教训）**：envelopeWidthRatio 仅驱动密度场
 * 参考系，物理冠幅涌现由干姿物理轴〔stemLean 10–17° + stemCurve 0.38〕+
 * 中卡〔0.05–0.07 宽〕径向外伸项共构——探针核涌现 w/h ∈ 带（越带即回调物理
 * 轴不动 config 宽端设计位，先例裁定句同构）。组合：冠幅比顶（1.10 谱上界）
 * + 冠顶偏置转负（−0.02 顶平叶幕下压）+ 丛心降（0.48——开展叶幕下置）+ 干群
 * 斜出（stemLean 10–17°：min 10 / span 7——开展散丛端〔基 6–14° 之上开一档〕）
 * + 外拱加深（stemCurve 0.38 开张拱——基 0.33 加深）+ 体量域微降（开展端偏矮
 * ——域中值 ≈2.71）。
 */
const NERIUM_SLOT2_PROFILE: ShrubShapeProfile = {
  ...NERIUM_SLOT0_PROFILE,
  /** 体量域：开展端微降（开展冠涌现偏矮补偿——域中值 ≈2.71；min 2.58 ≥ 工程
   *  主窗下界 2.5）。【夹竹桃特有（冠形轴槽内展开）】 */
  heightDomain: [2.58, 0.26],
  envelopeWidthRatio: 1.1,
  envelopeTopBias: -0.02,
  clumpCenterHeight: 0.48,
  stemLeanMin: 10,
  stemLeanSpan: 7,
  stemCurve: 0.38,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧（公园/
 * 道路旁丛株多干质心偏移读向 Inferred——suckering 基盘 [6] 的偏侧萌蘖个体；
 * 沿家族先例机制）。基盘多干下偏侧相干性由 **stemRank 势差** 承载——rank0
 * ×1.32 / 弱势 ×0.82（主导比 ≈1.6 偏丛读向；gardenia/rhododendron/camellia/
 * syringa ×1.32/×0.82 同量级带）。组合：clumpAsymmetry 0.44（方位散布加大）
 * + rank 首位比 ×1.32（vs slot-0 ×1.10）+ 起径同向（×1.06）+ 冠幅比 0.98
 * 容纳域。其余维度贴标准（偏丛 = 方位维差异）。
 */
const NERIUM_SLOT3_PROFILE: ShrubShapeProfile = {
  ...NERIUM_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 0.98,
  /** 偏丛端 rank 谱：首干 ×1.32 主导（主侧）+ 对侧干 0.82–1.02 展宽带（主导比
   *  1.32/0.82 ≈ 1.6 偏丛读向——先例同构量级带）。【值 = 工程设定（偏丛量级
   *  带内）】 */
  stemRankLength: [1.32, 1.02, 0.95, 0.9, 0.86, 0.82],
  stemRankRadius: [1.06, 1.0, 0.96, 0.93, 0.91, 0.89],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——体量工程主窗带内展开）：**小
 * 体量个体 ≈2.58m**（工程主窗 [2.5, 3.2] 下段——年轻/新栽丛个体量级〔NC State
 * 1.5–5.9m 下段 + 照片幼丛株〕；域 [2.52, 2.64] ⊆ 工程主窗〔下界 2.52 > 2.5
 * 带界内〕）。组合：heightDomain ≈2.58（体量轴主体——连续形态参数非结构计数，
 * 结构/rng 恒等不破）+ 冠幅比升（1.04 幼丛宽比更显）+ 丛心贴中（0.50 幼丛
 * 叶幕置中）+ 密生地板升（0.56 幼丛叶幕下缘更低——苗态叶位下移）+ 干外拱
 * 微升（0.34 幼丛开散——基 0.33 微升）。其余贴标准（小体量 = 尺度维差异非
 * 形态维）。
 */
const NERIUM_SLOT4_PROFILE: ShrubShapeProfile = {
  ...NERIUM_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈2.58m（工程主窗下段；**上下限均在工程主窗 [2.5, 3.2]
   *  内**——下界 2.52 > 2.5 带界内）。【夹竹桃特有（栽培丛体量域槽内展开）】 */
  heightDomain: [2.52, 0.12],
  envelopeWidthRatio: 1.04,
  clumpCenterHeight: 0.5,
  branchDensityFloor: 0.56,
  stemCurve: 0.34,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈3.0m**（工程主窗
 * [2.5, 3.2] 上段——NC State 1.5–5.9m [6] 上段 + FRPS「高达5米」[1] 域内下段
 * 的栽培老丛；域 [2.90, 3.12] ⊆ 工程主窗——**上限 3.12 + 涌现余量 ⊆ 3.2
 * 带界**〔探针对锚；5m/FOC 6m 域外老株端记档——裁定 9〕）。组合：
 * heightDomain ≈3.0 + 冠幅比收（0.96 大丛高宽比收窄〔rounded 主锚内偏窄端
 * ——大个体近等收口〕）+ 丛心升（0.52 大丛叶幕上移）+ 干群微展（stemLean
 * 8–15°：min 8 / span 7——大丛展幅）+ 密生地板微收（0.48 大丛下段通透带更长）
 * + 预算位承接（keep 收口 + 通道放大——大体量干径/卡尺度同比）。
 */
const NERIUM_SLOT5_PROFILE: ShrubShapeProfile = {
  ...NERIUM_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈3.0m（工程主窗上段——上限 3.12 + 涌现余量 ⊆ 3.2 带界
   *  不越〔探针对锚〕；FRPS 5m / FOC 6m / NC State 5.9m 域外老株端记档〔裁定
   *  9〕）。【夹竹桃特有（栽培丛体量域槽内展开）】 */
  heightDomain: [2.9, 0.22],
  envelopeWidthRatio: 0.96,
  clumpCenterHeight: 0.52,
  stemLeanMin: 8,
  stemLeanSpan: 7,
  branchDensityFloor: 0.48,
  /** 预算位承接（**预算位非疏密身份轴**——疏密读向由 canopyDensity/壳带/地板/
   *  簇抑制承载）：大体量槽同拓扑簇间距拉开 → 簇级抑制更少触发 → 候选基数
   *  结构性偏高 → keep 0.90→0.88 预防性收口（族先例 slot-5 同法；结构性上限
   *  11028 余量内——探针复核回档）。通道半径放大的预算承接（0.065 → 0.075）：
   *  大体量档干径随树高放大 + 卡尺度同比 → 通道净空同比放大（族先例 slot-5
   *  同法）。 */
  cardKeepRatio: 0.88,
  channelRadius: 0.075,
};

/**
 * slot-6 疏朗端组合（009.3 差量语法——疏密轴疏端）：密丛定性带（0.92 密生带）
 * 的疏透个体（盛花后段的叶幕透光个体——内膛间隙加深 + 顶生花簇更外显的透光
 * 个体）。组合：canopyDensity 0.80 + 壳带薄（shellStart 0.48）+ 芯层下探
 * （coreStart 0.17 / coreFloor 0.04——内膛最透〔slot-0 基 0.20/0.08 的疏端
 * 相对覆写〕）+ 密生地板收（0.42——下段通透带更长）+ 簇抑制升（0.14 疏簇
 * 更散〔基线 0.12 的相对覆写〕）+ 簇位更外移（0.34/0.40——外段受光带）+
 * 存活收（cardKeepRatio 0.86——疏端透隙最深）+ 丛形微散（asymmetry 0.38）。
 */
const NERIUM_SLOT6_PROFILE: ShrubShapeProfile = {
  ...NERIUM_SLOT0_PROFILE,
  canopyDensity: 0.8,
  envelopeShellStart: 0.48,
  envelopeCoreStart: 0.17,
  envelopeCoreFloor: 0.04,
  branchDensityFloor: 0.42,
  clusterMinSeparation: 0.14,
  clusterInnerStartL3: 0.34,
  clusterInnerStartL4: 0.4,
  cardKeepRatio: 0.86,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满端组合（009.3 差量语法——疏密轴密端）：密叶幕端——密丛定性带的
 * 密实个体（「常绿直立大灌木」密丛满冠身份跨槽稳定——盛花被覆最密读向）。
 * 组合：canopyDensity 0.95 + 壳带厚（shellStart 0.38）+ 芯层抬升（coreStart
 * 0.22 / coreFloor 0.10 叶幕内密〔slot-0 基 0.20/0.08 的密端相对覆写〕）+
 * 密生地板升（0.56 叶幕下缘下移——下枝满叶身份跨槽稳定）+ 簇抑制收（0.10
 * 密簇〔基线 0.12 的相对覆写〕）+ 簇位内移（0.26/0.32 叶幕内段加密）+ 存活升
 * （cardKeepRatio 0.92——密端结构位候选富集，结构性上限 11028 带内收口——
 * 探针复核）+ 丛形规整（asymmetry 0.30）。
 */
const NERIUM_SLOT7_PROFILE: ShrubShapeProfile = {
  ...NERIUM_SLOT0_PROFILE,
  canopyDensity: 0.95,
  envelopeShellStart: 0.38,
  envelopeCoreStart: 0.22,
  envelopeCoreFloor: 0.1,
  branchDensityFloor: 0.56,
  clusterMinSeparation: 0.1,
  clusterInnerStartL3: 0.26,
  clusterInnerStartL4: 0.32,
  cardKeepRatio: 0.92,
  clumpAsymmetry: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以 slot-0
 * 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。8 槽主轴覆盖
 * （Step 1 裁定 9——**体量 × 冠形 × 密度 × 偏丛**四差异轴，体量工程主窗
 * 2.5–3.2m + w/h [0.90, 1.10]（rounded ≈0.9–1.1 主带）⊆ 族工程带 [0.74,
 * 1.22]〔rounded 近等谱——无越带槽〕）：体量带 ≈2.58–3.0m ⊆ 工程主窗
 * [2.5, 3.2]（slot-4 小体量 ≈2.58 / slot-0 锚 2.8〔M14 中大档主体 ~2.8m
 * ×5.2 ≈ 14.5m——hibiscus/山茶/紫荆/紫丁香中大窗第五例〕/ slot-5 大体量
 * ≈3.0〔栽培老丛——5m/6m 域外老株端记档〕——**干数轴不进槽差异**〔结构
 * 计数类跨槽恒等取 6——表观丛密度差异由密生/疏密连续参数承载，缺口候选归
 * 族门〕）× 冠形带 ⊆ 本资产裁定谱 [0.90, 1.10]（slot-0 1.00 rounded 近等
 * 主锚 / slot-1 直立窄端 0.90 谱下界〔「直立大灌木」直立端〕/ slot-2 开展端
 * 1.10 谱上界——谱 ⊆ 族工程带无越带槽）× 密度端（slot-6/7 疏密 0.80–0.95
 * 密丛带）× 偏丛（slot-3 rank 势差）。**结构计数类**（basalStemCount /
 * stems·levels radial·segs / childPlan / clustersL3·L4 / clusterLeavesL3·L4 /
 * stemRank 数组长度）与**叶身份类**（轮生卡尺寸 / 长宽比域 / stemMaterial）
 * 由差量展开继承**逐位恒等**（皮面数恒等 3252 与 rng 消费次数恒等的结构性
 * 保证）；槽差异全部落连续形态参数；**双卡分源位不在槽 profile**（preset 维
 * ——NERIUM_CARD_PRESETS 槽外恒定）。morphSeed 路由见 assets/
 * asset_shrub_nerium.asset（Step 3a 交付）。
 */
export const NERIUM_SHAPE_PROFILES: ShrubShapeProfile[] = [
  NERIUM_SLOT0_PROFILE,
  NERIUM_SLOT1_PROFILE,
  NERIUM_SLOT2_PROFILE,
  NERIUM_SLOT3_PROFILE,
  NERIUM_SLOT4_PROFILE,
  NERIUM_SLOT5_PROFILE,
  NERIUM_SLOT6_PROFILE,
  NERIUM_SLOT7_PROFILE,
];
