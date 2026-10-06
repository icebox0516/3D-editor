/**
 * runtime/procedural/tree/nandina/nandinaGeometry —— 南天竹（*Nandina domestica*
 * Thunb.，小檗科 Berberidaceae 南天竹属常绿小灌木——FRPS 29:52 条目 1；**单种属**
 * 〔FRPS 属级「仅有1种」+ FOC「One species」双志书直证〕，Spec @1.0 终审
 * 2026-10-06 零修正）CPU 几何生成器（T014.4 Step 3a，**灌木族第四成员 + 定稿后
 * 第二纯消费成员 + 复叶语言族内首例 + 果卡线开线首例**）。方法承接三先例：
 * - **pittosporumGeometry〔少大卡构型主参照——同型第二例〕**：大卡稀排组织 +
 *   黄金角互生螺旋簇内方位 + blossom 卡分源（骨架/簇位/候选生成全程不读 preset
 *   ——两卡源同 rng 流）+ 三域卡组 v 域规范（叶 [0,2.97] ∥ 花序 [3.0,5.95] ∥
 *   皮 [6.0,6.97]，阈值 3.0/6.0）+ Low 壳卡叶域归一（blossom 果序 @Low 亚像素
 *   同款）；
 * - **viburnumGeometry〔双卡 rng 恒等最新例 + 圆锥序卡参照〕**：preset 只进
 *   「消费后映射」的烘焙阶段路由 + 圆锥序卡竖卡组织（方位轴散列零 rng / 法线
 *   水平 / 序长 × 宽长比双抽样 / 3b 方案 A 横向重建前提）+ Mid 掩码 / Low 壳卡
 *   档位派生；
 * - **koelreuteriaGeometry〔复叶卡跨族先例——1 卡 = 1 复叶整叶承接〕**：大复叶
 *   卡平展语言（PLANE_LIFT 平展上举 + 黄金角互生螺旋稀排 + 卡根朝内）+ 「连续
 *   节位合并抽象」的 K 候选预算折衷。
 *
 * ── 骨架语言（cane 型短链 2 级——任务书裁定 10「契约参数位可承载」的几何实现）──
 *   多干基盘丛发射骨架（euonymus 方法整体复制：6 干 basalOriginRadius 基盘圆域
 *   → 方位均分 + clumpAsymmetry 抖动 + stemRank 势差 → stemLean 2–6° 直立窄带
 *   〔裁定 A 两轮校准终值〕+ stemCurve 0.11 低外拱 + stems.wander 0.02 族内最低游走〔Erect 单值 + P1/P3
 *   upright 双问——cane 挺直〕）；**实例差分三处**：
 *   ① **levels 短链 2 级**（「茎常丛生而少分枝」FRPS ＝ few branched FOC ＝
 *      unbranched stems Bean's ＝ cane-like growth NC State——「少分枝」= 分枝级
 *      退化：族先例 4 级链退化为 L1/L2 两级；「末两级挂簇」家族语义映射 = L1 承
 *      clustersL3/clusterInnerStartL3/clusterLeavesL3/clusterRadiusScaleL3（次末
 *      级位）、L2 承 clustersL4/clusterInnerStartL4/clusterLeavesL4（末级位）——
 *      profile 模块头「levels 短链实例映射」节的字段消费位）；
 *   ② **首过渡 ts 0.42 高位**（族先例 0.14–0.18 近地面档的实例反转：「叶互生，
 *      集生于茎的上部」FRPS + P1/P2/P3 双问一致 foliage concentrated on upper
 *      parts——干自上部分枝，与 branchDensityFloor 0.18 低端 + clusterInnerStart
 *      0.58/0.64 高位 + channelRadius 0.16/保护段 0.42 共构「**上部叶冠 + 下部
 *      裸茎**」二段剪影身份〔Spec §3——vs 前三成员枝叶近地面密丛的结构性差分；
 *      Bean's 茎下部覆落叶叶基 [6] 的裸带读向〕）；
 *   ③ **childPlan 过渡索引 = level+1 修正**（族先例 growBranch 读 childPlan
 *      [level]——干→L1 与 L1→L2 同读 [0] 的潜伏位差，在族先例 2/2/2/2 均匀叉链
 *      下不可见；本例 2/3 差异化链〔干→L1 上部分枝位 2 叉 + L1→L2 上冠细分 3 叉〕
 *      必须按「逐过渡级一项」契约正确消费 childPlan[1]——枝级展开 [6, 12, 36]
 *      与 profile 模块头算术逐位一致的结构性保证）。
 *
 * ── 双卡分源 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺——
 *    euonymus 双包络 / pittosporum 双卡分源 / viburnum 双卡分源同法第四例）──
 *   ① 骨架/干/枝/簇位生成**不读 preset**——default（常绿深绿疏朗丛长季卡）与
 *      autumn（秋冬红叶+红果同窗卡）两卡源逐位同流（同 seed 同骨架：皮组 X/Z
 *      逐位相等——测试锁；**皮面跨卡恒等 1116**——bark 不读 preset 的结构性保证）；
 *   ② 每簇位卡候选 K = clusterLeavesL3/L4 = 3（结构计数类：槽间恒等**且卡源间
 *      恒等**——K 不进卡分源表 NANDINA_CARD_PRESETS = 恒等的结构性保证，schema
 *      封闭无结构计数字段），每候选固定消费 **8 次**（黄金角方位抖动 φ 1 + 球面
 *      抖动 2 + 壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）+
 *      通透 roll 每候选无条件 1 次（存活过滤在消费后——存活率变化不改消费计数）；
 *      **方位公式零 rng**（φ_j = j×黄金角 phaseStep + 抖动——互生螺旋是身份信号，
 *      抖动只提供自然不齐；果位派生/果序方位轴/拱垂角同为零 rng 确定性函数）；
 *   ③ preset 差异全部落在「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：
 *      - default = 全存活卡 → **复叶卡**（v∈[0.0,2.97] 叶域；default 恒零果卡——
 *        结构性保证）；
 *      - autumn = **顶生果序卡新增人口**（「红叶+红果同窗」P3 直证——viburnum
 *        blossom 顶位×外代固定派生同法）：**候选池末位路由** = 末级（L2）顶位簇
 *        〔isTip——簇生成序 spread=1 位，零 rng 固定派生；果序挂 L2/茎顶终止位——
 *        延伸链末级顶簇即 cane 顶 terminating 位〕的**簇内候选序末位**（j =
 *        K−1 = 2）→ **果序卡**（v∈[3.0,5.95] 果序域）；其余候选（含顶位簇 j<2
 *        位）全部保留复叶卡（红叶键控归 3b——伴生叶零减载：autumn 叶冠即红叶
 *        身份，P3 约半树红橙铜调叶冠与果序同窗共存的满叶语义）；
 *      ⇒ 同槽 default/autumn 两卡源 rng 消费次数逐位恒等（测试锁——六组合真流
 *      包裹闭包实测）；对账不变量：default.leafCards = autumn.leafCards +
 *      autumn.fruitCards（同存活集 + 路由零 rng 的守恒）；跨槽/跨 seed 随保留簇
 *      数浮动（通透 roll 计数 = 候选数——家族机制）。
 *
 * ── 卡语言（冻结接口 1/2 的几何实现位——1 卡 = 1 复叶整叶 + 1 卡 = 1 顶生果序）──
 *   复叶卡（1 卡 = 1 枚三回羽状复叶整叶——裁定 1：koe 复叶先例承接 + 深化；小叶
 *   逐卡不可行〔三回级联 × 数十小叶超预算〕，卡内三回羽轴分区分档 SDF 归 3b）：
 *   卡宽 = leafWidth 域 **0.30–0.45m**（真叶整叶 30–50cm 三源 Verified 近 1:1 映射
 *   ——复叶已是质量单元；族内最大卡档）× 长宽比 **0.72–0.88**（**族内首例 sub-1.0
 *   宽>长平展伞形**——P2 照片双问一致「divisions of one leaf lie in roughly one
 *   flat plane（fan/umbrella outline）/ radiate outward in a layered, umbrella-like
 *   pattern」）；**卡朝向 = 水平平展伞形**：簇平面基 = 水平面（u1 = 分枝相位角
 *   水平基 / u2 = UP×u1——黄金角螺旋在水平面展开 = 伞形层叠方位律，vs 族先例
 *   「⊥ 挂点枝切向」竖平面基的实例改写位——卡姿态归 3a 实现位非契约位，任务书
 *   裁定 10），卡尖 = 水平放射外向 + PLANE_LIFT 0.10 微上举（「叶平展」读向）+
 *   弱球面抖动 0.12（自然不齐 + 竖向错位防 z-fighting）+ **滚转收敛映射 ±0.25
 *   rad**（族先例全幅 [0,π) 滚转的平展身份收档：全幅滚转破坏 one-flat-plane 读向
 *   ，收敛带保留出面错向防 z-fighting——rng 消费数不变，仅确定性后映射）；卡根
 *   朝簇心（族「叶自节位向外生长」纪律——根边 v=0 = aBend 低端 = 复叶叶基）。
 *   果序卡（1 卡 = 1 个顶生圆锥果序整序——裁定 2 果卡线开线首例）：**拱垂竖卡**
 *   ——根边过候选中心（cane 顶/末级枝端），序长沿**外拱下垂方向**伸展：方位 =
 *   簇切向水平投影（「stems bend over under the weight」P1/P4 双帧承重——果序
 *   沿枝梢弯曲方向外拱）+ **下垂角 25°–45°**（posHash 确定性散列〔零 rng〕——
 *   果重压弯茎顶的拱垂姿态位，测试锁带）；序长域 **0.20–0.35m**（真果序承花序位
 *   「圆锥花序直立，长20-35厘米」FRPS 四源 Verified 近 1:1——果序已是质量单元）
 *   × 宽/长比域 **0.55–0.75**（果序锥体——红浆果 5–8mm 序级统计表达〔朵/果级
 *   亚像素零承诺〕归 3b 统计谱）；宽轴 = 外拱方位水平垂直、法线 = 宽轴×序轴
 *   （上外向——方案 A 位置投影重建前提，3b import FRUIT_PANICLE_CARD_W_MID 归
 *   一）；u = 逐卡相位（花木族花/果卡契约）。
 *
 * ── uv 契约（冻结接口 2——族内三域卡组规范第三→第四数据点：域阈值 3.0 / 6.0 承
 *    pittosporum/viburnum 终态；两卡种 u 语义分域承载——014.1 修复轮三教训①嵌入）──
 *   - **叶域 v ∈ [0.0, 2.97]**（卡根〔叶基〕0.0 → 卡尖 2.97，<3.0 守卫）：u =
 *     **卡内横向 0–1 空间坐标**（r0/t0 左缘 0、r1/t1 右缘 1——014.1 修复轮终态
 *     族契约，材质复叶 SDF 卡心居中消费；**u 不当逐卡相位用**）；逐卡相位/变奏
 *     宿主 = aLeafRand；
 *   - **果序域 v ∈ [3.0, 5.95]**（卡根〔序基〕3.0 → 卡尖〔序顶〕5.95，<6.0 守卫
 *     ）：u = **逐卡相位**（候选 rand 卡内 6 顶点同值——花木族花/果卡契约〔yedoensis
 *     /koe/lagerstroemia/pittosporum/viburnum 同契约〕；横向空间坐标由 3b 方案 A
 *     位置投影重建〔s = dot(position, normalize(cross(UP, 卡法线))) /
 *     FRUIT_PANICLE_CARD_W_MID〕）；**u 不当横向空间坐标用**——两卡种 u 语义分域
 *     双契约，材质按 v 域路由；
 *   - **皮域 v ∈ [6.0, 6.97]**（逐管归一弧长，底盖 6.485——euonymus/pittosporum/
 *     viburnum 同法）：全网格 v 域身份标记单调可分（v<3 ⇔ 复叶卡 / 3≤v<6 ⇔ 果序
 *     卡 / v≥6 ⇔ 皮），深度材质可纯 v 域路由，皮材质按归一弧长做**枝龄 v 域门控**
 *     （幼枝红 twigColor ↔ 老干灰 oldStemColor——FRPS「幼枝常为红色，老后呈灰色」
 *     两段谱系的 3b 消费面，色值 import NANDINA_PRESET_COLOR_ANCHORS.twig/oldStem
 *     单源禁手写〔冻结接口 3——色锚在 profile，几何侧零色值〕）；
 *   - **aLeafRand = 逐卡变奏宿主（两卡种共用契约）**：逐卡 ∈ [0,1) 同卡 6 顶点同值
 *     （组 1 全卡真实值；皮组恒 0）——果序卡 uv.u 与 aLeafRand 同值双消费（相位 +
 *     变奏一源）；aBend 卡内根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——两卡种同
 *     公式同常数；**果序卡硬轴档的顶点契约实值**〔分档在 3b 材质侧——序轴硬无
 *     长梗放大，viburnum 花序卡同语义〕）；aSeed = 实例级个体相位（Runtime/D20.4
 *     注入，几何零提供）。
 *
 * ── 拓扑预算（profile 模块头算术摘要——nandinaShapeSlots 测试锁 + 本模块
 *    Structure/Lod 分件快照）──
 *   基干 = 6 干 → 枝级展开 [6, 12, 36]（childPlan 2/3 叉〔childPlan 过渡索引
 *   level+1 修正，见骨架语言③〕——干→L1 上部分枝位 2 叉〔1 侧枝 + 延伸〕+ L1→L2
 *   上冠细分 3 叉〔2 侧枝 + 延伸——叶层节位〕）；
 *   簇位 = L1 12×3 + L2 36×3 = **144**（2 级短链下末两级 = L1/L2——叶聚上部由
 *   clusterInnerStart 0.58/0.64 高位承载）；
 *   卡候选 = 144 × K(=3) = **432**（双卡分源共用；K = 3 互生复叶卡稀排——真复叶
 *   沿枝互生节距 6–10cm × 卡长 ≈0.22–0.40 ⇒ 3–6 节/卡长，每簇 3 候选 = 节位合并
 *   的质量单元〔koe「连续节位合并抽象」同型，合并度低于 koe 的 5–10 节——复叶
 *   整叶近 1:1 已是质量单元〕）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×5×2 + L1 12×4×3×2 + L2 36×3×2×2 = **1116**
 *   （槽间/卡源间恒等——拓扑结构性保证）；
 *   High 总面结构性上限 = 皮 1116 + 卡候选 432×2 = **1980 ≤ 灌木候选带 20000**
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *   **实测快照（3c 裁定 A 两轮校准后复测 2026-10-06，规范种子 morphSeedOf——Probe
 *   横扫全表；Step 3a 首测值见下「涌现宽物理轴记档」校准史）**：
 *   slot-0 rng 消费六组合〔三档 × 双卡〕恒等 **4356**；簇位保留 37 / 剔除 107 =
 *   144（L1 24/36 + L2 13/108——**两级短链下 L1/L2 簇位同域互杀记档**：L2 内段簇
 *   位与父级 L1 簇位共位让位〔clusterInnerStart 0.58/0.64 挂点域重叠〕，L1 簇
 *   先生成占位——「上部叶冠贴干」的结构性读数；裁定 A 干姿收紧令枝链收拢 → 互杀
 *   加剧 L2 17→13）；卡候选 111 → 存活 79（通道剔
 *   0〔下部裸茎带簇位本就稀〕/ 密度场剔 32）；default 复叶卡 79 / autumn 复叶 75
 *   + 果序 4（对账不变量）；High 总面 **1274** = 皮 1116 + 卡 79×2；8 槽 × 双卡
 *   实测带：**High 1206–1368 / Mid 552–668 / Low 600–704**（双卡同值——果序置换
 *   复叶 1:1 守恒 ⇒ 总面与 preset 无关的结构性保证）；涌现带 h **1.14–2.13**
 *   （slot-4 小体量 ≈1.14 / slot-3 偏丛主干 rank×1.50 ≈2.13——种锚 1–3m 域内，
 *   slot-0 锚 1.34 ⊂ 锚 1.4 ±10% 宽带）/ w **1.22–1.65**；**涌现 w/h 0.76–1.11**
 *   （两轮校准终值带——见 LOD 节涌现宽物理轴记档）；果序卡人口 8 槽 **4–18/株**
 *   （slot-0 = 4——末级顶位簇 j=2 候选的存活映射）；minY 三档 × 双卡全 0。
 *
 * ── LOD 三档 + 预算越带记档（主代理已裁定 2026-10-06：**不硬断族带下限**——少
 *    大卡构型的结构性下移，测试锁实测值 + 归族门重估）──
 *   三档共用**同一条 rng 消费流**与同一套骨架/簇位/卡候选决策路径（level 为
 *   Runtime 可选参数——不参与 shapeSlot/morphSeed/sourceKey 形态身份计算；档位
 *   缓存维度归 ProceduralSourceCache；Mid/Low 只在「发射」阶段降密度/降段数——
 *   被省略发射的站点/卡候选照常决策）：
 *   - High：全发射（缺省档；皮 1116）；卡组全量烘焙（default 全复叶卡 ∥ autumn
 *     末位果序路由）；
 *   - Mid：径向 6/5/4 原段 + 轴向站点隔 1 抽 1（弦近似）+ L2 末梢管不发射（末梢
 *     Ø ≈ 4–7mm Mid 观距亚像素——cane 细径同族判据；簇位/卡决策照常派生）+ **卡
 *     掩码 j % 2 < 1（3 选 2 = 67%——族标准 Mid 子集语义对 K3 奇数的取整档：j=0/2
 *     入选〔果序末位 j=2 保持入选 = autumn 果身份 Mid 延续〕）** + 皮 492（基盖
 *     36 + 基干 216 + L1 240〔segs 5/3 站点隔 1 抽 1 → 3/2 段〕）；
 *   - Low：基干 + L1 极简管（径向 6/5、隔 1 抽 1——皮 492 同 Mid〔两级短链无再
 *     降级位：L2 本不发射〕）+ 冠 = High 簇位表驱动的**簇心代表壳卡**（**逐保留
 *     簇**〔stride 1——总量结构性低位下全簇壳保剪影连续，viburnum 全簇壳同法定档
 *     〕× 交叉双竖卡——**竖向居中锚定**〔根边下移 half/2——大平展卡冠的 Low 壳
 *     不涨出 High bbox〕；半幅 = 簇半径 + 0.12m 余量 + 宽轴比 = 1/aspect 域中值
 *     1.25 同源派生）；壳卡 = 叶域 [0.0,2.97] + u 横向空间坐标（**两卡同 default
 *     ——果序卡 @Low 观距亚像素级〔序 20–35cm @Low 观距〕+ autumn 远读红冠身份
 *     由 3b 叶色键控承载 ⇒ Low 双卡几何逐位恒等**——pittosporum blossom 同款
 *     先例记档）。
 *   **预算越带结构性理由（模块头记档——面积等效密度对账）**：本例卡面积 ≈
 *   0.065–0.18 m²（0.30–0.45 宽 × 0.72–0.88 长宽比）≈ pittosporum 轮盘卡
 *   （0.006–0.013 m²）的 **10–14×**、viburnum 对列卡（≈0.014–0.038 m²）的
 *   5–10×，而族计面每卡恒 2 面 ⇒ **三角形计数与叶面积覆盖在卡尺度跳档时不可同带
 *   平移**：按面积等效密度（存活卡面积 / 体量投影）本例 ⊂ 先例疏朗下段（疏朗丛
 *   身份 P1/P3 + Erect 单值），但结构性上限 1980 / 实测 High ≈ 1.3–1.6K **结构性
 *   低于族带 Mid 2500–5000 / Low 800–1600 下段**（Mid/Low 派生同幅下移出族带）。
 *   tree.md §Step 2「初版密度显著低于所在带即疑点信号」的本记档 = 该信号的成因
 *   答复：**卡尺度结构性，非密度缺失**（tree.md §Step 3a「少大卡构型〔卡面积
 *   10×+ 补偿〕」——pittosporum 同型第二例的结构性放大）。预算带第四数据点 + 族
 *   带重估归族门（任务书裁定 9——主代理已裁定不硬断族带下限，测试锁实测值）。
 *   **涌现宽物理轴记档（3c 裁定 A 已执行两轮封顶——2026-10-06）**：envelopeWidth
 *   Ratio 仅密度场参考系（pittosporum slot-2「对物理冠幅涌现惯性零」先例的第三
 *   例放大——本例卡宽
 *   0.30–0.45 = 族先例 4×，物理冠幅 ≈ 干姿位移 + 大卡外伸共构）⇒
 *   Step 3a 涌现 w/h **0.92–1.34** vs NC State 高>宽带 0.63–0.67 的读向张力。
 *   **3c 裁定 A 两轮校准（主代理裁定委托——「复叶卡朝向上倾内收 10–20° /
 *   stemLean 直立端收紧 / 大卡外伸 cap」杠杆面；envelopeWidthRatio 杠杆经三先例
 *   惯性零结论不消费）终值**：
 *   R1 = 卡基座上举 0.10→0.24（+13.5° 内收）+ 伞缘拱垂 0.48→0.60 + 外伸 cap
 *   0.15 + stemLean 3–11°→2–7° + stemCurve 0.18→0.13 + levels arch L1 0.12→0.10
 *   / L2 0.26→0.20 → 带 [0.825, 1.176]（slot-0 1.088）；
 *   R2 = cap 0.15→**0.11** + 拱垂 0.60→**0.78**（外缘 −28.4°，reach ×0.88）+
 *   CHILD_H_MIX 0.62→**0.54**（R1 折衷位再收——探针复核簇位人口无塌方：保留簇
 *   41→37、存活卡 90→79 均健康）+ stemLeanSpan 6°→**4°**（2–6°）+ stemCurve
 *   0.13→**0.11** + arch L1 0.10→**0.08** / L2 0.20→**0.16** → 终值带
 *   **[0.759, 1.109]**（slot-0 **0.979**——h 1.335 / w 1.307）。
 *   **未达 ≤0.85 目标的差距归主代理 Step 4 裁定（护栏两轮封顶记档）**：结构性
 *   底 = ①复叶整叶 30–50cm 近 1:1（裁定 1 Verified 身份——卡尺度不可缩）× ②P2
 *   umbrella 平展 one-flat-plane（禁 V-rosette 竖立卡读向）⇒ h 1.34m 档小体量丛
 *   的卡外伸水平投影下限 ≈ cap 0.11 + 卡长·cos28° ≈ 0.35m/侧 + 干姿/枝链 ≈
 *   0.20m ⇒ 冠径下限 ≈ 1.05–1.15 ⇒ w/h 物理底 ≈ 0.85–0.95（slot-0 实测 0.98 贴
 *   底）；越 0.85 槽位 = slot-0 0.98 / slot-1 0.89 / slot-2 1.06〔开展端身份〕/
 *   slot-4 1.11〔小体量端——固定卡尺度 × 1.14m 体量的结构性最宽读向〕/ slot-7
 *   0.90〔密端〕。剪影口径（视觉判读）vs 包围盒口径的差 = 疏朗 airy 丛〔P1/P3〕
 *   的剪影实体宽低于 bbox 极值宽——Step 4 像素判读取舍。
 *
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数
 *   （每簇 2 次 + 每候选 8 次——方位公式/果位派生/拱垂角/壳卡身份为零 rng 确定性
 *   函数），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透 roll 每候选无条件 1 次
 *   ——任何条件跳过都禁止（档间同理：Mid/Low 的发射省略不省略消费；双卡同理：
 *   preset 只改消费后映射，不改消费次数）。**探针闭包教训（011.3 ③）**：rng
 *   消费计数必须用包裹 rng 闭包实测，不得事后重建流复算——消费次数以测试锁定快照
 *   为准。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所有权随
 *      调用移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；不修改
 *      nandinaShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；涌现值偏差
 *      归 3c/Step 4 视觉校准轮回传主代理）；**零 GLSL 字符串**（材质/深度材质
 *      GLSL 归 3b——几何侧 customDepthMaterial 只透传引用〔资产入口〕）；皮面
 *      光滑无毛/unarmed〔cane 质感〕与下部落叶叶基〔Bean's 近景细节〕不建——
 *      皮语言不立号第四例维持 + 前提反转记档归 profile（裁定 7）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NANDINA_SLOT0_PROFILE } from './nandinaShapeProfile';
import type { NandinaCardPresetId } from './nandinaShapeProfile';
import type { ShrubShapeProfile } from '../shrub/shrubShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 掩码 → 双卡内容路由 → 两段式烘焙
 *  ，冠内高度权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——
 *  default/autumn 两卡源的尺寸域映射（复叶 ∥ 果序）在烘焙阶段键控（双卡 rng 恒等
 *  设计③：同一 u 值域改写——widthU → 复叶卡宽/序长、aspectU → 复叶长宽比/序锥
 *  形轮廓比） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 复叶卡根→尖方向（水平放射外向 + 微上举——平展伞形；果序卡不消费此朝向
   *  〔拱垂竖卡另有簇切向派生〕但照常消费其 rng） */
  cardDir: THREE.Vector3;
  /** 复叶卡宽轴（滚转收敛映射后） */
  side: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：复叶卡 → leafWidth 域 / 果序卡 → 序长域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（复叶卡 aspect 域 / 果序卡宽/长比域——两卡种都消费此值
   *  〔序卡锥形轮廓逐卡变幅——viburnum 同法〕） */
  aspectU: number;
  /** 逐卡相位/变奏（aLeafRand 宿主；果序卡 uv.u 同值双消费） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两卡种合并记账） */
  clusterIndex: number;
  /** 簇内候选序 j 0..2：Mid 掩码 j%2<1 位 + **果序末位路由位**（j = K−1 = 2——
   *  autumn 顶生果序卡的固定派生位，零 rng） */
  emitOrdinal: number;
}

/** 叶簇记录（多干丛发射骨架的聚上部簇位——canopy 远景代理收割兼容面）：挂点 +
 *  簇心（= 挂点位，贴枝语义）+ 簇方向（挂点枝切向——果序卡外拱方位基）+ 半径 +
 *  **顶位标记**（spread=1 生成位——autumn 果序卡新增人口的派生面，零 rng） */
interface ClusterRecord {
  level: number;
  attach: THREE.Vector3;
  center: THREE.Vector3;
  radius: number;
  dir: THREE.Vector3;
  /** 顶位簇（t≈1 位——「圆锥花序…顶生」/果序同位顶生的路由标记；零 rng 固定派生） */
  isTip: boolean;
}

/** 枝干发射槽：非索引三角形流（pos/normal/uv 三数组同步追加） */
interface BarkSink {
  pos: number[];
  nrm: number[];
  uv: number[];
}

/** 枝干通道线段（点到线段距离 < r 即硬抑制——通透规则①：cane 下部裸茎读向的主承载位） */
interface ChannelSeg {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  r2: number; // 半径平方（判定预热）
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
  levelBranches: number[]; // [基干, L1, L2] = [6, 12, 36]
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  l1AttachYs: number[]; // L1 挂点 Y（**上部分枝**断言面——首过渡 ts 0.42 的涌现读数）
  maxY: number;
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（**两卡种分项**——测试与预算锁定消费） */
export interface NandinaGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 复叶卡账目（组 1——v∈[0.0,2.97] 叶域；2 tri/卡；autumn = 红叶键控卡人口
     *  （含果序路由后）；Low 壳卡归账同口径〔壳卡 = 簇心代表复叶卡〕） */
    leafCards: number;
    leafTriangles: number;
    /** 果序卡账目（组 1——v∈[3.0,5.95] 果序域；2 tri/卡；default 恒 0〔结构性
     *  保证〕；Low 壳卡模式恒 0〔果序 @Low 亚像素——模块头记档〕） */
    fruitCards: number;
    fruitTriangles: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: NandinaCardPresetId;
    /** 通透账目：候选数与规则剔卡数（natural 密度场〔含地板〕——恒 natural 包络） */
    cardCandidates: number;
    channelRejects: number;
    gradientRejects: number;
    /** 多干骨架账目：干记录（基盘起源/倾角/干长/干径）+ 逐级枝数与平均起径
     *  （[基干, L1, L2] = [6,12,36]）+ L1 挂点 Y（上部分枝断言面） */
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
    /** 叶簇账目（canopy 收割兼容扁平形态 + **顶位标记 tip**——果序路由面） */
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
    /** 逐簇烘焙卡数（索引对齐 clusters——复叶 + 果序两卡种合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两卡种合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐果序卡所属簇索引（对齐果序卡烘焙序——**末级顶位挂点断言**的消费面：
     *  果卡挂 L2 顶位簇〔茎顶终止位〕） */
    fruitCardClusters: number[];
    /** 逐果序卡拱垂角（度——外拱下垂角实测账；设计带 [25, 45]：果重压弯茎顶读向
     *  〔P1/P4 双帧承重〕的确定性散列派生，零 rng） */
    fruitDroopDeg: number[];
  };
}

/** 世界向上基向量（只读复用） */
const UP = new THREE.Vector3(0, 1, 0);

/** rng → [0,1) 均匀；对称抖动 ±span */
function jitter(rng: () => number, span: number): number {
  return (rng() - 0.5) * 2 * span;
}

/** rng → 单位球面随机方向（两次 rng 消费：z 平均分布 + 方位角均匀） */
function randUnit(rng: () => number): THREE.Vector3 {
  const z = rng() * 2 - 1;
  const az = rng() * Math.PI * 2;
  const r = Math.sqrt(Math.max(0, 1 - z * z));
  return new THREE.Vector3(r * Math.cos(az), z, r * Math.sin(az));
}

/** 点到线段距离平方（通道判定；p 在 [a,b] 参数域外取端点距离） */
function distToSegmentSq(
  px: number,
  py: number,
  pz: number,
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
): number {
  const abx = bx - ax;
  const aby = by - ay;
  const abz = bz - az;
  const apx = px - ax;
  const apy = py - ay;
  const apz = pz - az;
  const lenSq = abx * abx + aby * aby + abz * abz;
  const t = lenSq > 1e-12 ? Math.max(0, Math.min(1, (apx * abx + apy * aby + apz * abz) / lenSq)) : 0;
  const dx = apx - abx * t;
  const dy = apy - aby * t;
  const dz = apz - abz * t;
  return dx * dx + dy * dy + dz * dz;
}

/** x → [0,1)（确定性散列分量——壳卡身份/果序方位与拱垂散列的基元） */
function fract01(x: number): number {
  return x - Math.floor(x);
}

/** 位置确定性散列（salt 分通道——果序方位轴/拱垂角/壳卡身份共用，零 rng） */
function posHash(px: number, py: number, pz: number, salt: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + salt * 53.71) * 43758.5453);
}

// ── 南天竹骨架姿态常量（euonymus/pittosporum/viburnus 整体复制——结构常数：槽间恒等） ──

/** 干外拱漂移强度（stemCurve 的几何消费系数：外向分量 ×t×0.55 / 下垂 ×t×0.18——
 *  Erect 挺直后段微外拱的确定性零 rng 漂移；与 levels.arch 枝级外拱两段共构灌木
 *  丛拱语言〔伞形层叠的干级肩位——P2 umbrella 平展主要由枝级 arch + 卡平展承载〕） */
const STEM_ARCH_OUT = 0.55;
const STEM_ARCH_DROOP = 0.18;
/** 枝级外拱漂移强度（levels[].arch 的几何消费系数：外向 ×t×0.55 / 下垂 ×t×0.30
 *  ——L1 0.08 上冠枝近水平展出 → L2 0.16 末级外拱承载伞形平展收缘〔裁定 A 两轮
 *  校准终值〕） */
const LEVEL_ARCH_OUT = 0.55;
const LEVEL_ARCH_DROOP = 0.3;

/** 干长上升补偿（倾角 + 外拱下垂的垂直效率与枝链叠加的对锚补偿——涌现树高对
 *  heightDomain 中值的几何侧校准常数；**0.80 = 两级短链的链高补偿上修**〔族先例
 *  0.74 为 4 级链终值——本例 L1/L2 短链的枝链叠加贡献少一档，干长侧补足；探针
 *  实测定档对锚 ±10% 宽带，越带即回调记档归 3c〕） */
const STEM_RISE_BOOST = 0.8;

/** 干基半径域（比例——×树高）：细 cane 干径 Ø 1–2cm（「slender cane-like stems」
 *  P1 双问 + 光滑无毛 FRPS）→ 1.4m 档半径 4.7–10.1mm（slot-5 大体量 1.86m 档
 *  Ø 6.3–13.4mm——干径随树高同比；DBH Unknown——工程设定，cane 细干谱系族内
 *  最细档；rank 起径乘子另乘） */
const STEM_BASE_R_MIN = 0.0034;
const STEM_BASE_R_SPAN = 0.0036;
/** 干顶径锥度（基径 → 顶径比例）+ 根部轻度张拉（家族常量） */
const STEM_TOP_TAPER = 0.45;
const STEM_BASE_FLARE = 0.15;

/** 子级长度衰减链（L1→L2 相对父级比例——**两级短链消费前两位**：L1 0.22 上冠
 *  枝〔cane 型短枝——叶冠贴干窄幅的长度侧〕+ L2 0.55 叶层节位；挂簇枝长 cap 的
 *  长度源） */
const LEVEL_LENGTH_RATIO = [0.22, 0.55] as const;
/** 子级长度抖动 ±6%（family 0.94+rng×0.12 同带宽） */
const LEVEL_LENGTH_JITTER = 0.06;
/** 子级起径比例（相对挂点父径——主次分级：粗干细枝）+ 末径锥度 */
const LEVEL_RADIUS_RATIO = [0.58, 0.62] as const;
const LEVEL_END_TAPER = 0.5;
/** 延伸枝上举偏置（干/枝顶延续方向的上扬分量——cane 延伸链以拱外为主，上举
 *  0.08 仅补偿游走下垂） */
const TIP_EXTEND_LIFT = 0.08;
/** 侧枝方向水平/上举混合（上冠侧枝自簇平面向上展开的分量域——**cane 型窄幅收档**：
 *  水平分量 **0.54**〔族先例 0.8 的收档——**3c 裁定 A 两轮终值：R1 0.62 → R2
 *  0.54**（直立窄幅身份的枝级侧再收：叶冠贴干与簇位存活〔簇级距离抑制下的人口
 *  健康面〕的折衷——R1 0.62 为两轮前折衷位，R2 随大卡外伸 cap/伞缘拱垂联动再收，
 *  探针复核簇位人口无塌方〕〕× 上举 0.35–0.65；与大卡半宽外伸项共构物理冠幅，
 *  profile slot-0 注「涌现宽物理轴记档」的干姿侧承载） */
const CHILD_H_MIX = 0.54;
const CHILD_UP_MIN = 0.35;
const CHILD_UP_SPAN = 0.3;

/** 近地面密生地板的作用带（归一树高——branchDensityFloor 在 hn < 此值的丛域下段
 *  生效；本种 0.18 低端反转承载 = 下段存活地板压低的裸茎带密度场侧） */
const DENSITY_FLOOR_BAND = 0.35;

/** 基干通道半径沿保护段的段末收窄比（基带全幅 → 段末此值×channelRadius——裸带
 *  读向集中干基，裙幅段释放；euonymus 修复轮终态同法） */
const CHANNEL_TAPER_END = 0.35;

// ── 复叶卡语言常量（koe 复叶先例承接 + 平展伞形实例改写——冻结接口的几何实现位；
//    数值真相源 = profile 导出〔leafWidth/leafAspect 域〕+ 本节姿态常量） ──

/** 黄金角互生螺旋方位抖动 ±0.35 rad（≈±20°——互生螺旋可读优先的中档抖动；koe
 *  0.45 / pittosporum 轮序 0.20 之间；方位公式本身零 rng——互生螺旋是身份信号） */
const UMBRELLA_JITTER = 0.35;
/** 伞形簇形球面抖动幅度（one-flat-plane 平展伞形——弱抖动档：卡位/卡向自然不齐
 *  + 竖向错位防 z-fighting 的机制之一；大卡共位语义下的出面机制配额让位滚转） */
const UMBRELLA_WOBBLE = 0.12;
/** 平展上举分量（卡尖沿水平放射向的竖向偏置基——「叶平展」读向）+ **伞面外拱拱垂**
 *  （r̂ 线性增长的下垂项）：**3c 裁定 A 两轮校准终值（2026-10-06）**——基座上举
 *  0.10 → **0.24（内位卡 +13.5° 略上倾内收——主代理裁定委托 A 杠杆①「水平平展 →
 *  略上倾内收 10–20°」带内）** + 拱垂 0.48 → **0.78**（外缘 r̂=1 净 −0.54 ≈ −28.4°
 *  ——R1 0.60〔−19.6°〕再加深：伞缘拱垂加深 = umbrella 层叠曲率〔P2 承重〕的
 *  外缘读向强化 + 大卡外伸横向收敛〔reach ×cos28.4° ≈ 0.88〕；确定性零 rng
 *  （r̂ 已抽样值复用）——计数/rng 恒等不动，纯卡姿态后映射） */
const UMBRELLA_PLANE_LIFT = 0.24;
const UMBRELLA_ARCH_DROOP = 0.78;
/** **大卡外伸 cap（3c 裁定 A 校准轮——主代理杠杆④）**：卡根水平外伸 r̂×簇半径 的
 *  钳制上限（米）。簇半径域 0.16–0.246 × r̂∈[0.56,1] → 原始外伸 0.09–0.25；cap
 *  **0.11**（两轮终值：R1 0.15 → R2 0.11——卡半宽带下端〔leafWidth 0.30–0.45 →
 *  卡半宽 0.15–0.225〕以下一档的节位放射位）：外伸 >0.11 的卡根钳到 0.11，卡长/
 *  卡宽/方位/拱垂全不动（叶尖仍外伸簇心 +0.29·cos 拱垂角——「复叶自节位向外放射」
 *  读向保持，根位收向节位 = 「叶聚茎上部」节位放射语义）。确定性后映射零 rng——
 *  簇记录 radius 不动（簇级抑制/通透判定几何不变 ⇒ 计数结构性不动），仅烘焙卡位
 *  内收（XZ 包围盒收敛的主杠杆之一）。 */
const UMBRELLA_OUTREACH_CAP = 0.11;
/** 滚转收敛带 ±0.25 rad（≈±14°——族先例全幅 [0,π) 滚转的平展身份收档：全幅滚转
 *  破坏 one-flat-plane 读向，收敛带保留出面错向防 z-fighting；rng 消费数不变
 *  〔1 次〕，仅确定性后映射） */
const UMBRELLA_ROLL_BAND = 0.5;
/** 簇内壳偏置抽样常量（r̂ 抽取公式 mix(1−bias, 1, rng^γ) 的宽域平摊——family 直承） */
const CLUSTER_SHELL_BIAS = 0.44;
const CLUSTER_SHELL_GAMMA = 0.9;

// ── 果序卡语言常量（冻结接口 1 的几何实现位——果卡线开线首例；数值依据 Spec §果账目：
//    花序位 20–35cm 四源 Verified + 果序拱垂 P1/P4 双帧承重 + 浆果 5–8mm 序级统计归 3b）──

/** 果序卡序长域（米）：真花序/果序 20–35cm〔「圆锥花序直立，长20-35厘米」FRPS ＝
 *  erect, 20–35 cm FOC ＝ 8–15 in. Bean's ＝ 10–12 in. NC State 四源〕近 1:1 映射
 *  ——果序承花序位已是质量单元（viburnum 9–15→0.09–0.15 / pittosporum 5–7.6→
 *  0.05–0.076 同口径：真序域直接进卡域）；下限 0.20 = 满果主视觉口径 */
const FRUIT_PANICLE_LEN_MIN = 0.2;
const FRUIT_PANICLE_LEN_SPAN = 0.15; // → 0.35（真序上界）
/** 果序卡宽/长比域（**果序锥形轮廓比**）：红浆果 5–8mm 序级统计锥体〔果序承花序位
 *  锥形读向——3b 统计谱〕的工程收档 0.55–0.75（vs viburnum 宽塔 0.68–0.88 下移
 *  一档：南天竹序纤长读向〔slender 序轴 + 小果〕；>0.8 宽塔端不采） */
const FRUIT_PANICLE_RATIO_MIN = 0.55;
const FRUIT_PANICLE_RATIO_SPAN = 0.2; // → 0.75
/** 果序拱垂角域（度，自水平——外拱下垂）：**果重压弯茎顶读向**〔P1「terminal
 *  clusters arch downward（果重压弯）」+ P4「clusters arch outward and downward
 *  ——stems bend over under the weight」双帧承重〕的工程带 25°–45°（微下垂→
 *  显著外拱谱；posHash 确定性散列逐卡派生，零 rng） */
const FRUIT_DROOP_MIN_DEG = 25;
const FRUIT_DROOP_SPAN_DEG = 20;
/** 果序方位轴判定盐（近铅垂簇切向的确定性回退方位——posHash 分通道） */
const FRUIT_AXIS_SALT = 7.1;
/** 果序拱垂角判定盐（与方位盐/壳卡身份盐错开） */
const FRUIT_DROOP_SALT = 13.3;

/**
 * 果序卡宽域中值（**冻结导出——材质横向归一分母单源**，Step 3a/3b 冻结接口 1）：
 * = (序长下×比下 + 序长上×比上) / 2 = (0.20×0.55 + 0.35×0.75)/2 = **0.18625**
 * （派生非双写——单源 = 本文件两域常量）；3b 方案 A 横向重建 s = dot(position,
 * normalize(cross(UP, 卡法线))) / 本值 的归一分母 import 消费
 * （pittosporum PITTOPORUM_FLOWER_CARD_W_MID / viburnum FLOWER_CARD_W_MID 同型
 * DAG：单源在几何，禁双写禁硬编码）。
 */
export const FRUIT_PANICLE_CARD_W_MID =
  (FRUIT_PANICLE_LEN_MIN * FRUIT_PANICLE_RATIO_MIN +
    (FRUIT_PANICLE_LEN_MIN + FRUIT_PANICLE_LEN_SPAN) * (FRUIT_PANICLE_RATIO_MIN + FRUIT_PANICLE_RATIO_SPAN)) /
  2;

// ── uv 域常量（冻结接口 2——族内三域卡组规范第三→第四数据点：阈值 3.0 / 6.0 承
//    pittosporum/viburnum 终态）──

/** 叶域 uv 常量（三域之一：叶域 v ∈ [0.0, 2.97]）：卡根（叶基）0.0 → 卡尖（叶尖）
 *  2.97（<3.0 守卫——与果序域 v ≥ 3.0 严格隔离）；**u = 卡内横向 0–1 空间坐标**
 *  （r0/t0 左缘 0 / r1/t1 右缘 1——014.1 修复轮终态族契约，材质复叶 SDF 卡心居中
 *  消费；逐卡相位宿主 = aLeafRand） */
const LEAF_UV_V_BASE = 0.0;
const LEAF_UV_V_TIP = 2.97;
/** 果序域 uv 常量（三域之二：果序域 v ∈ [3.0, 5.95]）：卡根（序基）3.0 → 卡尖
 *  （序顶）5.95（<6.0 守卫——与皮域 v ≥ 6.0 严格隔离）；**u = 逐卡相位**（候选
 *  rand 卡内 6 顶点同值——花木族花/果卡契约；横向空间坐标由 3b 方案 A 位置投影
 *  重建——与叶卡 u 分立双契约） */
const FRUIT_UV_V_BASE = 3.0;
const FRUIT_UV_V_TIP = 5.95;
/** 皮域 uv 常量（三域之三：皮域 v ∈ [6.0, 6.97]）：逐管归一弧长 6.0 → 6.97
 *  （<7 守卫；底盖 = 带中位 6.485）——全网格 v 域身份标记单调可分（v<3 ⇔ 复叶卡
 *  / 3≤v<6 ⇔ 果序卡 / v≥6 ⇔ 皮），**枝龄 v 域门控**（幼枝红 twigColor ↔ 老干灰
 *  oldStemColor 两段谱系的 3b 消费面——归一弧长 = 枝龄代理：干基段 v≈6.0 老干端
 *  / 梢段 v≈6.97 当年生端） */
const BARK_UV_V_BASE = 6.0;
const BARK_UV_V_TIP = 6.97;
const BARK_UV_V_CAP = 6.485;

// ── LOD 三档发射计划（家族方法复制——档位只改「发射」，不改骨架决策/rng 消费序） ──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/簇位/卡候选决策，差异全在发射密度 */
interface LodEmissionPlan {
  /** 逐管径向段 [基干, L1, L2]（High = profile 原值；Mid/Low 原段 + 站点抽稀） */
  radial: number[];
  /** 逐管轴向发射站点抽取步长（1 = 全发射；>1 = 每隔 step 站发射一站 + 恒保末站） */
  stationStep: number[];
  /** 基干与 L1/L2 逐级是否发射管（false = 只递归不发射——子枝/簇位/卡候选/rng 照常派生） */
  emitTube: boolean[];
  /** 簇内卡发射掩码（每簇 K=3 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙
   *  ——Mid 掩码 j%2<1〔3 选 2 = 67%——族标准 Mid 子集语义对 K3 奇数的取整档；
   *  果序末位 j=2 保持入选 = autumn 果身份 Mid 延续〕；候选生成/通透过滤/果位
   *  路由/rng 消费对全候选照常，掩码只在烘焙阶段生效） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/路由照常），隔 stride 簇发射簇心代表
   *  壳卡（交叉双竖卡——叶域两卡同 default） */
  shellCards: boolean;
  shellStride: number;
}

/**
 * 档位 → 发射计划（预算记账 = 8 槽 × 3 档 × 双卡实测口径，正式预算锁定见
 * ../assets/asset_shrub_nandina.asset〔本 Step 3a 交付〕；48 组合全表锁见
 * nandinaLod 分件）：
 * - High 皮 1116（拓扑恒等不动：基盖 36 + 基干 360 + L1 288 + L2 432）；Mid 皮
 *   492 = 基盖 36 + 基干 216 + L1 240（径向原段 + 站点隔 1 抽 1 + L2 末梢不发射
 *   〔末梢 Ø ≈ 4–7mm Mid 观距亚像素〕）；Low 皮 492 同 Mid（两级短链无再降级位：
 *   L2 本不发射，基干 + L1 极简管即 Low 骨架位——族「基干 + L1」档的短链实例）。
 * - Mid 卡 = High 存活卡 × 掩码率（j % 2 < 1——3 选 2 = 67%，族标准 Mid 子集语义
 *   的 K3 取整档）。
 * - Low 卡 = **逐保留簇**（stride 1——总量结构性低位下全簇壳保剪影连续，viburnum
 *   全簇壳同法定档）× 2 壳卡 × 2 三角（簇内卡省略——Low 观距簇粒度团块读向；
 *   壳卡 = 叶域簇心代表卡——**两卡同 default ⇒ Low 双卡几何逐位恒等**〔果序 @Low
 *   亚像素 + autumn 远读红冠身份由 3b 叶色键控承载——模块头记档〕）。
 */
function lodPlanFor(profile: ShrubShapeProfile, level: ProceduralLevel): LodEmissionPlan {
  if (level === 'high') {
    // 缺省档全发射：profile 原值直读 + 步长 1（thinStations 原数组透传）
    return {
      radial: [profile.stems.radial, ...profile.levels.map((l) => l.radial)],
      stationStep: [1, 1, 1],
      emitTube: [true, true, true],
      cardEmitEvery: 1,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  if (level === 'mid') {
    // 径向 6/5/4 原段 + 隔 1 抽 1（曲线弦近似）+ L2 末梢管不发射（末梢 Ø ≈ 4–7mm
    // Mid 观距亚像素；簇位/卡决策照常派生）+ 卡掩码 j%2<1（3 选 2——族标准 Mid
    // 子集语义对 K3 奇数的取整档；果序末位 j=2 保持入选）
    return {
      radial: [6, 5, 4],
      stationStep: [2, 2, 2],
      emitTube: [true, true, false],
      cardEmitEvery: 2,
      cardEmitKeep: 1,
      shellCards: false,
      shellStride: 1,
    };
  }
  // Low：基干 + L1 极简管（径向 6/5——近距剪影圆度档；皮 492 同 Mid〔两级短链
  // 无再降级位〕；L2 不发射〔递归照常走完消费 rng/派生簇位与卡候选〕）；冠层转
  // 壳卡模式——逐保留簇发射（stride 1）：总量结构性低位下全簇壳保剪影连续
  return {
    radial: [6, 5, 4],
    stationStep: [2, 2, 2],
    emitTube: [true, true, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
    shellStride: 1,
  };
}

/** 轴向站点抽取（step ≤ 1 原数组透传——High 逐位不变；step > 1 每 step 站取一 + 恒保末站） */
function thinStations<T>(list: T[], step: number): T[] {
  if (step <= 1) return list;
  const out: T[] = [];
  for (let i = 0; i < list.length; i += step) out.push(list[i]!);
  const last = list[list.length - 1]!;
  if (out[out.length - 1] !== last) out.push(last);
  return out;
}

/** Low 壳卡半幅余量（米）：复叶大卡自簇心的常态伸出 ≈ r̂×簇半径 + 卡长（0.30–0.45
 *  宽 × 0.72–0.88 长 → 卡长 0.22–0.40——族内最大卡档）——取 0.12 使壳卡吞并簇
 *  半径 + 常态伸出域的代表性下段（**竖向居中锚定**下壳卡不涨出 High bbox，极值
 *  叶尖仍由 High 决定冠包络——Low 不涨出） */
const LOW_SHELL_MARGIN = 0.12;
/** Low 每入选簇壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 壳卡宽轴比 = 1/aspect 域中值（同源派生——aspect 域 [0.72, 0.88] 单源，壳卡
 *  与烘焙卡比例同源，档间剪影语义一致；族先例同法） */
const LOW_SHELL_RATIO = 1 / ((0.72 + 0.88) / 2);

/** Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 第二卡派生错相（零 rng
 *  ——簇位表跨档同源，壳卡身份随簇确定；同簇双卡色相微错开避免同色块读向） */
function shellCardRandOf(cx: number, cy: number, cz: number, derive: number): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

/**
 * 锥度管发射（平行传输标架——无树皮微起伏：皮语言不立号第四例维持〔cane 光滑
 * 质感归 3b〕）：沿站点序列逐段发射外向绕制四边形（右手系 (N,B,T) 下外向）；
 * uv = 环向 θ/2π × **逐管归一弧长 v ∈ [6.0, 6.97]**（皮域冻结接口——每管归一：
 * **枝龄 v 域门控**〔幼枝红 ↔ 老干灰两段谱系的 3b 消费面——色值 import
 * NANDINA_PRESET_COLOR_ANCHORS.twig/oldStem 单源，几何侧零色值〕与环向纹带；
 * euonymus/pittosporum/viburnum 同法逐段复制）。
 */
function emitTube(
  sink: BarkSink,
  points: THREE.Vector3[],
  radii: number[],
  radial: number,
): void {
  const stations = points.length;
  const tangents: THREE.Vector3[] = [];
  for (let i = 0; i < stations; i++) {
    const prev = points[Math.max(0, i - 1)]!;
    const next = points[Math.min(stations - 1, i + 1)]!;
    tangents.push(next.clone().sub(prev).normalize());
  }
  // 平行传输法向：首站取与世界 up 最不共线基，后续投影去切向分量
  const normals: THREE.Vector3[] = [];
  const t0 = tangents[0]!;
  let seed = Math.abs(t0.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  normals.push(seed.clone().sub(t0.clone().multiplyScalar(t0.dot(seed))).normalize());
  for (let i = 1; i < stations; i++) {
    const t = tangents[i]!;
    const n = normals[i - 1]!.clone().sub(t.clone().multiplyScalar(t.dot(normals[i - 1]!)));
    if (n.lengthSq() < 1e-8) n.copy(seed).sub(t.clone().multiplyScalar(t.dot(seed)));
    normals.push(n.normalize());
  }
  const arcs: number[] = [0];
  for (let i = 1; i < stations; i++) arcs.push(arcs[i - 1]! + points[i]!.distanceTo(points[i - 1]!));
  const totalArc = Math.max(1e-6, arcs[stations - 1]!);
  const vOf = (i: number): number => BARK_UV_V_BASE + (arcs[i]! / totalArc) * (BARK_UV_V_TIP - BARK_UV_V_BASE);

  for (let i = 0; i < stations - 1; i++) {
    const tA = tangents[i]!;
    const nA = normals[i]!;
    const bA = tA.clone().cross(nA); // B = T×N（(N,B,T) 右手系）
    const tB = tangents[i + 1]!;
    const nB = normals[i + 1]!;
    const bB = tB.clone().cross(nB);
    const pA = points[i]!;
    const pB = points[i + 1]!;
    const rA = radii[i]!;
    const rB = radii[i + 1]!;
    const vA = vOf(i);
    const vB = vOf(i + 1);
    for (let j = 0; j < radial; j++) {
      const u0 = j / radial;
      const u1 = (j + 1) / radial;
      /** 单顶点发射（θ 分数 u → 环向基展开；法线 = 环向外向 e(θ)） */
      const emit = (p: THREE.Vector3, n: THREE.Vector3, b: THREE.Vector3, r: number, u: number, v: number): void => {
        const theta = u * Math.PI * 2;
        const ct = Math.cos(theta);
        const st = Math.sin(theta);
        sink.pos.push(p.x + (n.x * ct + b.x * st) * r, p.y + (n.y * ct + b.y * st) * r, p.z + (n.z * ct + b.z * st) * r);
        sink.nrm.push(n.x * ct + b.x * st, n.y * ct + b.y * st, n.z * ct + b.z * st);
        sink.uv.push(u, v);
      };
      // 顶点流：a0 a1 b1 | a0 b1 b0（外向绕制）
      emit(pA, nA, bA, rA, u0, vA);
      emit(pA, nA, bA, rA, u1, vA);
      emit(pB, nB, bB, rB, u1, vB);
      emit(pA, nA, bA, rA, u0, vA);
      emit(pB, nB, bB, rB, u1, vB);
      emit(pB, nB, bB, rB, u0, vB);
    }
  }
}

/** 基干底盖（per 干）：封住从上方斜看进空心干身的可见洞；扇面 (c, V_j, V_{j+1})，
 *  法线 −Y（贴地朝下——近地视角不可见，封洞功能位）；v = 皮域带中位。 */
function emitBaseCapTri(sink: BarkSink, center: THREE.Vector3, radius: number, radial: number): void {
  const tangent = new THREE.Vector3(0, 1, 0);
  const seed = Math.abs(tangent.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  const n = seed.clone().sub(tangent.clone().multiplyScalar(tangent.dot(seed))).normalize();
  const b = tangent.clone().cross(n);
  for (let j = 0; j < radial; j++) {
    const th0 = (j / radial) * Math.PI * 2;
    const th1 = ((j + 1) / radial) * Math.PI * 2;
    const v0 = center.clone().addScaledVector(n, radius * Math.cos(th0)).addScaledVector(b, radius * Math.sin(th0));
    const v1 = center.clone().addScaledVector(n, radius * Math.cos(th1)).addScaledVector(b, radius * Math.sin(th1));
    for (const [vtx, u, vv] of [
      [center, 0.5, BARK_UV_V_CAP],
      [v1, 0.5 + 0.5 * Math.cos(th1), BARK_UV_V_CAP],
      [v0, 0.5 + 0.5 * Math.cos(th0), BARK_UV_V_CAP],
    ] as const) {
      sink.pos.push(vtx.x, vtx.y, vtx.z);
      sink.nrm.push(-tangent.x, -tangent.y, -tangent.z);
      sink.uv.push(u, vv);
    }
  }
}

// ── 卡发射（组 1——复叶卡 v∈[0.0,2.97] / 果序卡 v∈[3.0,5.95]；两卡种同 emitCard
//    顶点流，u 语义按卡种分域：复叶 = 横向 0–1 空间坐标 / 果序 = 逐卡相位） ──

/** 6 顶点卡横向空间坐标布局（emitCard 顶点流 r0 r1 t1 | r0 t1 t0——r0/t0 左缘 0 /
 *  r1/t1 右缘 1，根边与尖边同映射） */
const U_SPATIAL_LAYOUT = [0, 1, 1, 0, 1, 0] as const;

/**
 * 单卡发射（6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约（冻结接口 2——u 语义按
 * 卡种分域）：**复叶卡 u = 卡内横向空间坐标 [0,1]**（SDF 卡心居中消费——014.1
 * 修复轮终态族契约）/ **果序卡 u = 逐卡相位**（候选 rand 卡内 6 顶点同值——花木
 * 族花/果卡契约，横向空间坐标由 3b 方案 A 位置投影重建）；v = 沿卡长轴根 → 尖
 * （各自 v 域）。aLeafRand = cardRand（逐卡相位/变奏宿主——两卡种共用；果序卡
 * uv.u 同值双消费）；aBend 根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——两卡种同
 * 公式同常数，**果序卡硬轴档的顶点契约实值**〔分档在 3b 材质侧消费〕，皮组恒 0）。
 */
function emitCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  r0: THREE.Vector3,
  r1: THREE.Vector3,
  t0: THREE.Vector3,
  t1: THREE.Vector3,
  normal: THREE.Vector3,
  cardRand: number,
  uPhase: boolean,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const bendRoot = 0.12 * hw; // 根边（簇内节位端语义）≈ 0
  const bendTip = 0.52 + 0.44 * hw; // 尖边大；丛顶卡 > 丛底卡（家族公式）
  const verts: [THREE.Vector3, number, number, number][] = [
    [r0, uPhase ? cardRand : U_SPATIAL_LAYOUT[0], vBase, bendRoot],
    [r1, uPhase ? cardRand : U_SPATIAL_LAYOUT[1], vBase, bendRoot],
    [t1, uPhase ? cardRand : U_SPATIAL_LAYOUT[2], vTip, bendTip],
    [r0, uPhase ? cardRand : U_SPATIAL_LAYOUT[3], vBase, bendRoot],
    [t1, uPhase ? cardRand : U_SPATIAL_LAYOUT[4], vTip, bendTip],
    [t0, uPhase ? cardRand : U_SPATIAL_LAYOUT[5], vTip, bendTip],
  ];
  for (const [v, u, vv, bb] of verts) {
    pos.push(v.x, v.y, v.z);
    nrm.push(normal.x, normal.y, normal.z);
    uv.push(u, vv);
    rand.push(cardRand);
    bend.push(bb);
  }
}

/**
 * Low 壳卡发射：簇心交叉竖卡——宽轴 w（水平单位向量）× 宽半幅 = ratio × 半幅（卡
 *  语言比例在 Low 壳卡延续：1/aspect 域中值 1.25）、高轴 UP × 半幅；**竖向居中
 *  锚定**（根边下移 half/2——大平展卡冠的 Low 壳不涨出 High bbox：壳卡竖域
 *  [cy − half/2, cy + half/2]）；六顶点卡 / uv = **叶域契约**（u = 卡内横向空间
 *  坐标 {0,1}——与 High 复叶烘焙卡同契约；v ∈ [0.0, 2.97]——壳卡 = 簇心代表
 *  复叶卡〔「1 卡 = 整簇复叶伞面」语义的远距化〕，档间 SDF 同消费）/ aLeafRand =
 *  壳卡簇心散列身份 / aBend 契约与 High 卡同构（同公式同常数）；卡面法线 =
 *  w × UP（水平——竖卡双面读向）。**autumn Low 壳卡同 default**（果序 @Low 亚
 *  像素 + autumn 远读红冠身份由 3b 叶色键控承载 ⇒ Low 双卡几何逐位恒等——
 *  pittosporum blossom 同款先例记档）。
 */
function emitShellCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  rand: number[],
  bend: number[],
  center: THREE.Vector3,
  w: THREE.Vector3,
  half: number,
  ratio: number,
  cardRand: number,
  hw: number,
): void {
  const halfW = half * ratio; // 卡语言比例延续（宽轴）
  const base = center.clone().addScaledVector(UP, -half * 0.5); // 竖向居中锚定
  const r0 = base.clone().addScaledVector(w, -halfW);
  const r1 = base.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  emitCard(pos, nrm, uv, rand, bend, r0, r1, t0, t1, n, cardRand, false, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
}

/** 通道线段构造（半径平方预热） */
function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 分枝递归：level 0–1（L1–L2——**两级短链**）；路径 = 起点方向 + 每步游走 +
 * 末级外拱下垂偏置（levels[].arch 沿 t 增强——伞形平展收缘的枝级侧）；起径 =
 * 挂点父径 × LEVEL_RADIUS_RATIO[level]、末径 = 起径 × LEVEL_END_TAPER；子枝挂点
 * 内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞）；**末两级簇位**（2 级短链下 =
 * L1/L2 全级——levels 短链实例映射：L1 承 clustersL3 组、L2 承 clustersL4 组）：
 * 水平平展伞形簇空间 + K3 黄金角互生螺旋候选〔**簇平面基 = 水平面**（u1 = 分枝
 * 相位角水平基——伞形层叠方位律的实例改写位，vs 族先例「⊥ 挂点枝切向」竖平面基
 * ——P2 one-flat-plane/umbrella 承重〕〕；通透过滤在收冠后统一执行。
 * **childPlan 过渡索引 = level+1**（L1 的子级 L2 消费 childPlan[1]——「逐过渡级
 * 一项」契约的正确过渡消费；族先例 growBranch 读 childPlan[level] 在 2/2/2/2
 * 均匀叉链下不可见位差，本例 2/3 差异化链的修正位，模块头骨架语言③）。
 * LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按 lod 计划
 * 抽稀；簇决策/簇内候选生成与档位、preset 均无关（发射省略不省略消费）。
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
  const endR = Math.max(startR * LEVEL_END_TAPER, 0.0025);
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
      // 末级外拱下垂：漂移随 t 增强（L1 近水平展出 → L2 伞形平展收缘——确定性零 rng）
      d.addScaledVector(outDir, spec.arch * t * LEVEL_ARCH_OUT).addScaledVector(UP, -spec.arch * t * LEVEL_ARCH_DROOP);
      p = p.clone().addScaledVector(d, length / spec.segs);
    }
  }
  // 管发射按档位计划：未发射级（Mid/Low L2）只递归不发射——站点/簇位/卡候选/rng 照常
  if (lod.emitTube[1 + level]!) {
    emitTube(ctx.bark, thinStations(pts, lod.stationStep[1 + level]!), thinStations(radii, lod.stationStep[1 + level]!), lod.radial[1 + level]!);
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

  // ── 末两级簇位（2 级短链实例映射：level 0 = L1 次末级〔clustersL3 组〕 /
  //    level 1 = L2 末级〔clustersL4 组〕；末位簇 = 枝端顶位〔autumn 果序路由
  //    标记〕；生成序枝端簇优先〔倒序〕——簇级抑制先保证枝端簇位，沿途簇让位）──
  const lastLevel = profile.levels.length - 1;
  const clusterCount = level === lastLevel - 1 ? profile.clustersL3 : level === lastLevel ? profile.clustersL4 : 0;
  if (clusterCount > 0) {
    const isLastLevel = level === lastLevel;
    const inner = isLastLevel ? profile.clusterInnerStartL4 : profile.clusterInnerStartL3;
    const candidatesPerCluster = isLastLevel ? profile.clusterLeavesL4 : profile.clusterLeavesL3;
    // 水平伞形基（簇平面 = 水平面——P2 one-flat-plane/umbrella 承重的实例改写位）：
    // u1 = 分枝相位角水平基（逐级黄金角步进相位错开 = 沿枝层叠互生读向）、u2 = UP×u1
    const u1 = new THREE.Vector3(Math.cos(phase), 0, Math.sin(phase));
    const u2 = new THREE.Vector3(-u1.z, 0, u1.x);
    /** 黄金角互生螺旋步进（config childPlan[level].phaseStep——「叶互生」FRPS/FOC/
     *  NC State 三源的级内方位律；pittosporum 互生同式第二成员 → 本例第三成员） */
    const phaseStep = profile.childPlan[level]!.phaseStep;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，**顶位**——果序路由标记），其余自 inner 起均匀
      // 散布（+抖动）；生成序枝端簇优先（倒序）——簇级抑制先保证枝端簇位，沿途簇让位
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（果序卡外拱方位基；t 端点自动退化为单侧差分）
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
      const isTip = i === clusterCount - 1; // 顶位（spread=1——果序路由标记，零 rng）
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone(), isTip });
      } else {
        ctx.clustersCulled++;
      }
      for (let j = 0; j < candidatesPerCluster; j++) {
        // 黄金角互生螺旋方位：φ_j = j×黄金角 + 抖动（「叶互生」三源的簇内方位落地
        // ——koe 复叶卡同语言；**方位公式零 rng**，jitter 每候选恰 1 次）
        const phi = j * phaseStep + jitter(rng, UMBRELLA_JITTER);
        const wobble = randUnit(rng); // 2 次（伞形自然不齐的弱球面抖动——竖向错位防 z-fighting）
        // 外壳偏置：r̂ = mix(1−shellBias, 1, rng^γ)——互生复叶位宽域平摊（簇心 = 节位）
        const rhat =
          1 - CLUSTER_SHELL_BIAS + CLUSTER_SHELL_BIAS * Math.pow(rng(), CLUSTER_SHELL_GAMMA);
        // 伞形偏移方向：水平面放射 + 弱抖动（one-flat-plane 平展伞形——水平基实例改写）
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(wobble.clone().multiplyScalar(UMBRELLA_WOBBLE))
          .normalize();
        // 卡根外伸钳制（大卡外伸 cap——裁定 A 校准轮）：外伸 > 0.15m 的卡根收向节位
        // （XZ 收敛主杠杆；确定性后映射零 rng——簇记录/通透判定不读钳制值）
        const cardCenter = center.clone().addScaledVector(offsetDir, Math.min(rhat * radius, UMBRELLA_OUTREACH_CAP));
        // 卡尖方向：水平放射外向 + 上举基（+13.5° 略上倾内收——裁定 A 校准轮）+ **伞面
        // 外拱拱垂**（r̂ 线性——内位上倾 → 外位下垂 ≈−20°：umbrella 层叠曲率读向保持）
        const cardDir = offsetDir
          .clone()
          .add(UP.clone().multiplyScalar(UMBRELLA_PLANE_LIFT - rhat * UMBRELLA_ARCH_DROOP))
          .normalize();
        // 卡宽轴：水平 ⊥ 放射向 + **滚转收敛映射**（族全幅滚转的平展身份收档：
        // ±0.25 rad 出面错向防 z-fighting——rng 消费数不变，确定性后映射）
        const side0 = cardDir.clone().cross(UP);
        const rollU = rng() * Math.PI; // 1 次（全幅抽样值——收敛映射的输入）
        const side = side0.lengthSq() < 1e-4
          ? new THREE.Vector3(1, 0, 0)
          : side0.applyAxisAngle(cardDir, (rollU / Math.PI - 0.5) * UMBRELLA_ROLL_BAND).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「复叶自节位向外生长」读向（根边 v=0 = aBend
        // 低端 = 复叶叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关）；存 u 值不
        // 落域——两卡源共用同消费流（复叶/果序尺寸域在烘焙阶段按角色键控映射）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次
        const rand = rng(); // 1 次（aLeafRand 逐卡相位/变奏——果序卡 uv.u 同值双消费）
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
            emitOrdinal: j, // 簇内候选序（Mid 掩码位 + **果序末位路由位 j = K−1**）
          });
        }
      }
    }
  }

  // 子级递归（L2 末级无子）；**过渡计划 = childPlan[level+1]**（「逐过渡级一项」契约
  // 的正确索引——干→L1 用 [0]（主干段）、L1→L2 用 [1]（上冠细分 3 叉）；族先例
  // growBranch 读 childPlan[level] 的 2/2/2/2 均匀链下不可见位差，本例 2/3 差异化
  // 链的修正——枝级展开 [6,12,36] 与 profile 算术逐位一致的结构性保证）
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
        // 延伸枝：延续父向 + 轻微上扬与游走（cane 延伸链——茎顶终止位由此涌现）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 侧枝：方位按父相位角黄金角步进展开（「叶互生」级内方位律——上冠叶层节位；
        // 二级枝对一级枝张角 Unknown〔全源零句——「少分枝」降低权重〕，家族方法常量承载）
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
 * 拓扑：**cane 型多干基盘丛发射**（6 干自基盘圆域发射 → 直立窄带倾角〔stemLean
 * 2–6°——Erect；裁定 A 校准终值〕+ 低外拱 → **首过渡 ts 0.42 上部分枝位**〔cane 下部裸茎——
 * 二段剪影身份〕→ L1→L2 两级短链〔少分枝〕）→ 末两级（L1/L2）聚上部簇位
 * （144 位）→ K3 黄金角互生螺旋水平伞形候选 → 通透过滤（通道 + natural 密度场
 * 〔恒 natural——双 preset 卡内容分源不改包络〕）→ 掩码 → **双卡内容路由**
 * （default 全复叶卡 ∥ autumn 末级顶位簇候选末位 → 顶生拱垂果序卡）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（常绿深绿疏朗丛长季身份卡
 * ——**preset 只进消费后映射，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildNandinaGeometry(
  rng: () => number,
  profile: ShrubShapeProfile = NANDINA_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: NandinaCardPresetId = 'default',
): NandinaGeometryResult {
  const lod = lodPlanFor(profile, level);
  const ctx: BuildCtx = {
    bark: { pos: [], nrm: [], uv: [] },
    clusters: [],
    clustersCulled: 0,
    candidates: [],
    channels: [],
    stems: [],
    levelBranches: [0, 0, 0],
    levelRadiusSum: [0, 0, 0],
    l1AttachYs: [],
    maxY: 0,
  };
  const bark = ctx.bark;

  // ── 全株形态参数（shapeProfile 域 + rng 连续抖动——皮结构计数固定）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 形态参数域树高（逐槽体量轴——slot-0 域中值 1.4 对锚；**同源风动树高锚**：3b 材质摆幅归一直读本域涌现值）
  const crownRadius = (totalHeight * profile.envelopeWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 丛包络半径 = 冠幅比驱动（含 ±6% 抖动）——**仅密度场参考系**（物理冠幅涌现 = 干姿 + 大卡半宽外伸项共构，profile slot-0 注记档）
  const phase0 = rng() * Math.PI * 2; // 基盘方位基相（干群均分基）——1 次消费

  // ── 多干基盘丛发射（6 干——basalStemCount；基盘圆域 basalOriginRadius×树高；
  //    方位均分 + clumpAsymmetry 抖动 + rank 长度/起径势差〔发射方位序〕；干先直立
  //    后微外拱〔stemLean 2–6° 直立窄带 + stemCurve 0.11——Erect 单值 + P1/P3〔裁定 A 校准终值〕
  //    upright 双问的 cane 挺直读向〕）──
  const stemCount = profile.basalStemCount;
  for (let i = 0; i < stemCount; i++) {
    const rank = Math.min(i, profile.stemRankLength.length - 1);
    const az = phase0 + (i / stemCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * 0.88); // 方位抖动（丛形规整度载体）
    const originR = profile.basalOriginRadius * totalHeight * (0.15 + 0.85 * rng()); // 基盘圆域内发射半径（丛基收聚读向——近心密集）
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const leanDeg = profile.stemLeanMin + rng() * profile.stemLeanSpan; // 自垂直倾角域（直立-斜出混合——cane 直立窄带）
    const lean = THREE.MathUtils.degToRad(leanDeg);
    const stemLen =
      totalHeight * profile.stemRankLength[rank]! * (0.94 + rng() * 0.12) * STEM_RISE_BOOST; // rank 长度势差（方位序——偏丛槽压倒性势差承载）
    const baseR = totalHeight * (STEM_BASE_R_MIN + rng() * STEM_BASE_R_SPAN) * profile.stemRankRadius[rank]!;
    // 干方向：az 水平分量 × sin(lean) + 铅垂 cos(lean)——Erect 直立端的倾角侧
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
        // 干外拱：漂移随 t 增强（先直立后微外拱成上部叶冠肩位——伞形层叠的干级侧；
        // 确定性零 rng）
        d.addScaledVector(outDir, profile.stemCurve * t * STEM_ARCH_OUT).addScaledVector(UP, -profile.stemCurve * t * STEM_ARCH_DROOP);
        p = p.clone().addScaledVector(d, stemLen / profile.stems.segs);
      }
    }
    emitTube(
      ctx.bark,
      thinStations(stemPts, lod.stationStep[0]!),
      thinStations(stemRadii, lod.stationStep[0]!),
      lod.radial[0]!,
    );
    emitBaseCapTri(ctx.bark, stemPts[0]!, stemRadii[0]!, lod.radial[0]!);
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

    // ── 首过渡干→L1（childPlan[0]：ts 0.42 **上部分枝位** + 1.0 延伸延续枝——
    //    灌木身份轴的工程位实例反转：干自上部分枝〔「叶互生，集生于茎的上部」FRPS
    //    + P1/P2/P3 双问 foliage concentrated on upper parts〕，vs 族先例 0.14–0.18
    //    近地面档——cane 下部裸茎二段剪影的分枝位侧）──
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
        // 延伸枝：延续干向 + 轻微上扬与游走（cane 顶续长——多干即骨架无领导位）
        childDir = tTan.clone().add(UP.clone().multiplyScalar(TIP_EXTEND_LIFT)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 上冠侧枝：黄金角步进 + 上举混合（上部叶冠填充）；记账挂点（**上部分枝
        // 断言面**——只记侧枝位〔ts < 1〕，干顶延伸枝挂点在干顶属延伸语义非分枝位）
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

    // 枝干通道：基干基段保护带（初方向直线近似——**cane 下部裸茎身份的主承载位**：
    // 通道半径 channelRadius × 保护段 channelLengthRatio×干长；多干即通道，无独立
    // 骨架枝通道位）。半径沿段收窄（基带全幅 → 段末 0.35×——裸带读向集中在干基，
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
   *  阈值向 1 抬升；**本种 0.18 低端反转承载** = 下段存活地板压低的裸茎带密度场
   *  侧。消费后映射——不破 rng 恒等） */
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

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——3 选 2；
  //    通透过滤对全候选照常执行 → Mid 存活卡 ⊂ High 逐位同位）；Low 壳卡模式不烘焙
  //    簇内卡（候选生成/通透过滤已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  /** autumn 果序路由（消费后映射——双卡 rng 恒等设计③；零 rng 确定性函数）：
   *  **候选池末位路由** = 末级（L2）顶位簇〔isTip——茎顶终止位/枝端顶位〕的簇内
   *  候选序末位（j = K−1）→ 果序卡；其余候选全部复叶卡（伴生叶零减载——autumn
   *  叶冠即红叶身份，满叶语义）。default 恒全复叶（果路由结构性关闭）。 */
  const lastLevel = profile.levels.length - 1;
  const fruitLastOrdinal = profile.clusterLeavesL4 - 1;
  const isAutumn = preset === 'autumn';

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
  let fruitCards = 0;
  const fruitCardClusters: number[] = [];
  const fruitDroopDeg: number[] = [];
  /** Low 壳卡入选簇数（隔 stride 抽取——账目与组 1 三角守恒一致的实际发射计数） */
  let shellClustersEmitted = 0;
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：隔 stride 簇交叉双竖卡（宽轴 = 簇切向水平投影 / 其水平垂直
    //    ——任意水平方位至少一卡正面可读）；簇位/簇半径与 High 同源，半幅吞并簇
    //    半径 + 常态伸出代表域（LOW_SHELL_MARGIN 0.12——族内最大卡档的竖向居中
    //    锚定壳）；比例 = 1/aspect 域中值 1.25 同源派生；v 域 = 叶域 [0.0, 2.97]
    //    （簇心代表复叶卡——档间 SDF 同消费；**autumn Low 壳卡同 default** ⇒ Low
    //    双卡几何逐位恒等记档模块头）──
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
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        cluster.center, h, half, LOW_SHELL_RATIO,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), hw,
      );
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        cluster.center, perp, half, LOW_SHELL_RATIO,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 1), hw,
      );
      clusterLeaves[ci] = LOW_SHELL_CARDS_PER_CLUSTER;
      cardRhat.push(1, 1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
    }
    leafCards = shellClustersEmitted * LOW_SHELL_CARDS_PER_CLUSTER;
  } else {
    // ── 簇内卡烘焙（双卡内容路由——preset 只进消费后映射，零新增 rng）：
    //    default = 全复叶卡 ∥ autumn = 末级顶位簇候选末位 → 顶生拱垂果序卡 +
    //    其余全复叶卡（红叶键控归 3b）。尺寸域键控映射：复叶卡 = profile
    //    leafWidth/leafAspect 域（0.30–0.45 × 0.72–0.88 平展伞形宽>长）/ 果序卡 =
    //    序长 0.20–0.35 × 锥形轮廓比 0.55–0.75（同一 widthU/aspectU 抽样值的两域
    //    改写——消费数不变）──
    for (const card of bakedCards) {
      const cluster = ctx.clusters[card.clusterIndex]!;
      // 双卡内容路由（固定派生零 rng：末级 + 顶位 + 候选末位三重门）
      const asFruit =
        isAutumn && cluster.level === lastLevel && cluster.isTip && card.emitOrdinal === fruitLastOrdinal;
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      if (asFruit) {
        // ── 果序卡（v∈[3.0,5.95] 果序域——**拱垂竖卡**）：根边过候选中心（cane 顶/
        //    末级枝端），序长沿外拱下垂方向伸展——方位 = 簇切向水平投影（「stems
        //    bend over under the weight」P1/P4 双帧承重：果序沿枝梢弯曲方向外拱；
        //    近铅垂回退 posHash 方位）+ 下垂角 25°–45°（posHash 确定性散列——零
        //    rng）；宽轴 = 外拱方位水平垂直、法线 = 宽轴×序轴（上外向——方案 A 位置
        //    投影重建前提，3b import FRUIT_PANICLE_CARD_W_MID 归一）；u = 逐卡相位 ──
        const panicleLen = FRUIT_PANICLE_LEN_MIN + card.widthU * FRUIT_PANICLE_LEN_SPAN;
        const ratio = FRUIT_PANICLE_RATIO_MIN + card.aspectU * FRUIT_PANICLE_RATIO_SPAN;
        const width = panicleLen * ratio; // 果序锥形轮廓（浆果序级统计谱归 3b）
        let outward = new THREE.Vector3(cluster.dir.x, 0, cluster.dir.z);
        if (outward.lengthSq() < 1e-6) {
          const az = posHash(card.center.x, card.center.y, card.center.z, FRUIT_AXIS_SALT) * Math.PI * 2;
          outward.set(Math.cos(az), 0, Math.sin(az));
        }
        outward.normalize();
        const droopDeg =
          FRUIT_DROOP_MIN_DEG + posHash(card.center.x, card.center.y, card.center.z, FRUIT_DROOP_SALT) * FRUIT_DROOP_SPAN_DEG;
        const droop = THREE.MathUtils.degToRad(droopDeg);
        const dir = outward
          .clone()
          .multiplyScalar(Math.cos(droop))
          .addScaledVector(UP, -Math.sin(droop))
          .normalize();
        const w = new THREE.Vector3(-outward.z, 0, outward.x); // 外拱方位水平垂直
        const n = w.clone().cross(dir).normalize(); // 上外向法线
        const halfW = width / 2;
        const r0 = card.center.clone().addScaledVector(w, -halfW);
        const r1 = card.center.clone().addScaledVector(w, halfW);
        const t0 = r0.clone().addScaledVector(dir, panicleLen);
        const t1 = r1.clone().addScaledVector(dir, panicleLen);
        emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, true, FRUIT_UV_V_BASE, FRUIT_UV_V_TIP, hw);
        fruitCards++;
        clusterLeaves[card.clusterIndex]!++;
        cardRhat.push(card.rhat);
        fruitCardClusters.push(card.clusterIndex);
        fruitDroopDeg.push(droopDeg);
      } else {
        // ── 复叶卡（v∈[0.0,2.97] 叶域——水平平展伞形：卡根坐 r̂×簇半径位、卡尖沿
        //    cardDir 水平放射微上举；滚转收敛映射已入 side）；卡宽 0.30–0.45 ×
        //    长宽比 0.72–0.88 = profile 契约域消费后映射（autumn 红叶键控归 3b
        //    ——几何同 default 复叶卡零键控）；u = 卡内横向 0–1 空间坐标 ──
        const width = profile.leafWidthMin + card.widthU * profile.leafWidthSpan;
        const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
        const half = width / 2;
        const r0 = card.center.clone().addScaledVector(card.side, -half);
        const r1 = card.center.clone().addScaledVector(card.side, half);
        const t0 = r0.clone().addScaledVector(card.cardDir, height);
        const t1 = r1.clone().addScaledVector(card.cardDir, height);
        const n = card.side.clone().cross(card.cardDir).normalize();
        emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, false, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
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
  if (!geometry) throw new Error('程序化资产 asset_shrub_nandina 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  return {
    geometry,
    stats: {
      barkTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      leafCards,
      leafTriangles: leafCards * 2,
      fruitCards,
      fruitTriangles: fruitCards * 2,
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
      fruitCardClusters,
      fruitDroopDeg,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（1116 恒等）、组 1 = 卡组（三角 = (复叶 + 果序)
  // 卡数 × 2——守恒断言消费几何 groups，先例同款口径）
}
