/**
 * runtime/procedural/tree/nandina/nandinaMaterials —— 南天竹（*Nandina domestica*
 * Thunb.，小檗科 Berberidaceae 南天竹属——单种属，asset_shrub_nandina）复叶整叶卡 /
 * 圆锥果序卡 / 枝干 / 冠卡影深度材质（T014.4 Step 3b，**灌木族第四成员材质实例**：
 * **复叶整叶卡族内首例**〔koe 二回羽片带语言的级联深化为三级——跨族第三复叶消费
 * 者〕+ **果卡线开线首例**〔顶生圆锥果序卡 + 拱垂 + 红点簇层〕+ **观叶季相键控首例**
 * 〔autumn 绿→红紫域卡级/小叶级混合键控——vs 先例成叶同域零键控的语义反转〕+
 * **族内首例 sub-1.0 宽>长平展卡**〔aspect 0.72–0.88 伞形〕+ 枝龄 v 域门控皮第四
 * 消费者）。
 *
 * 职责：复制 euonymus/pittosporum/viburnum（四工厂纪律 + 枝龄 v 域皮 + 快颤两档域
 * 路由 + 深度域路由）/ koelreuteria（复叶沿轴窗列 SDF 主源——二回两级窗列级联深化
 * 三回三级）/ lagerstroemia·viburnum（圆锥序卡三层结构谱）先例已验收的配方方法
 * （onBeforeCompile 注入工厂全套纪律：replaceOnce 缺失即抛 / customProgramCacheKey
 * 必写且键唯一 / 原生 chunk 原句保留后追加 / <color_fragment> 绝不触碰），物种配方
 * 按南天竹自己的 Reference Spec 换装——Spec docs/research/nandina-reference.md
 * **1.0**（任务书锚点 1.0，开工前已校验一致——D38 终审 2026-10-06 零修正；生产一律
 * 以「消费摘要」区为准，复叶结构/叶色季相/果账目/干皮分置下钻 §5）。
 *
 * 【与几何侧（3a）的冻结接口（主代理简报冻结，不得偏离）】
 *   - 四工厂签名：createNandinaCanopyMaterial(level, preset) / createNandinaBarkMaterial
 *     (level) / createNandinaCanopyDepthMaterial(level) => MeshStandardMaterial /
 *     MeshDepthMaterial + 单入口三件套 buildNandinaMaterials(level, preset) →
 *     { bark; canopy; canopyDepth }；每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a；NANDINA_CARD_PRESETS 两卡）**：
 *     缺省/'default'/未知 id → default 常绿深绿疏朗丛长季身份卡（**叶域 only 配方——
 *     果域分支不编译，program 更瘦**）；'autumn' → 秋冬红叶+红果同窗卡（**双域全
 *     配方**：v∈[0,2.97] 复叶卡〔**autumn 键控场——叶域 GLSL 与 default 分叉（键控
 *     mix 注入），SDF 结构字符串逐字同源**〕+ v∈[3.0,5.95] 顶生圆锥果序卡——
 *     P3 直证 + NC State 季相全谱典型档）。
 *   - **卡 uv 契约（冻结——两卡种分立双契约）**：
 *     v∈[0.0, 2.97] = **复叶整叶卡**（**u = 卡内横向空间坐标 [0,1]——014.1 修复轮族
 *     规范：SDF 消费 s = u−0.5 卡心居中，单枚整叶非周期图案禁相位式误用/禁世界投影
 *     ——**复叶结构未触发方案 A 重建**（1 卡 = 1 复叶整叶 = 单簇图案，卡内坐标即
 *     全部结构信息，011.6 方案 A 不需要——记档）**；v 归一 v/2.97 ∈ [0,1]（顶边
 *     0.03 安全边——pittosporum 轮盘卡同款归一窗口）；v∈[3.0, 5.95] = **圆锥果序卡**
 *     （**u = 逐卡相位——花木族花卡契约**；横向重建走**方案 A 平移不变**〔011.6〕：
 *     s = dot(风前 position, normalize(cross(UP, 卡法线)))/FRUIT_PANICLE_CARD_W_MID
 *     〔**归一分母单源 = 3a 几何侧冻结导出——本文件 import 消费做 SDF 尺度基准，
 *     不硬编码**；3a 并行交付中——**本 SDF 尺度预期 ≈0.12–0.22m 带**（果序圆锥
 *     20–35cm 长 × 展幅带映射；值落位后偏离预期记档留主代理合并对账〕，主轴列/
 *     果团链周期结构自然折叠任意 s）；v ≥ 6.0 = 皮组实心（域 + rand 双守卫）。
 *     [2.97,3.0) ∪ [5.95,6.0) = 安全隔离带（几何不产出）。
 *   - **FRUIT_PANICLE_CARD_W_MID（冻结——3a 几何单源导出，本文件 import 再导出
 *     NANDINA_FRUIT_PANICLE_CARD_W_MID 禁双写；**3a 已交付 0.18625** = (0.20×
 *     0.55 + 0.35×0.75)/2——落在本 SDF 尺度预期带 [0.12, 0.22] 内，**合并对账项①
 *     已收口免回调〔2026-10-06〕**）**；果卡各向同性比 ASP = 1/0.65（**3a
 *     FRUIT_PANICLE_RATIO 宽/长比带 [0.55, 0.75] 中值倒数——几何侧卡宽长比带单源；
 *     合并对账项②已收口：首版本地预期 1/0.58 按几何真相源校正**）。复叶卡各向
 *     同性折算 = 1/0.80（**profile leafAspect 域 [0.72, 0.88] 中值 0.80 直读——
 *     族内首例 sub-1.0 宽>长卡的各向同性消费：长=1 归一帧下卡半宽 = 0.5/0.80 =
 *     0.625**；逐卡 aspect 0.72–0.88 变化 vs 材质恒中值 ≤10% ∈ 伞形外缘参差
 *     读向——3a 对账项）。
 *   - **色锚单源（冻结——一律 import NANDINA_PRESET_COLOR_ANCHORS，禁手写十六进制
 *     禁双写；profile Step 2 已交付的冻结表单源）**：六消费位 = leaf 深绿 0x2c5a4c
 *     （default 身份卡——「上面深绿色」FRPS 主锚 + 蓝绿调 undertone 保守内置〔NC
 *     State bluish-green 张力端——全幅蓝绿调经色相变奏冷端弱混相消费，Spec
 *     Unknown ⑨〕）/ autumn 红紫端 0x8e3040（键控场红端）/ fruit 鲜红 0xc22a2e
 *     （多熟度谱主锚）/ twig 幼枝红端 / oldStem 老干灰端（两值 profile
 *     stemMaterial 单源再导出——DAG 上游 = 槽 profile）；crownAutumn 远距混相端
 *     归 3c CROWN_PRESETS 行直接消费 profile（本文件零 GLSL 消费不导入）。3a meta
 *     swatch / 3c 冠色行消费同表。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/果卡横向重建
 *     消费面）全卡声明；vCardNrm（原始 normal——**果卡横向重建专用，仅 autumn 编译
 *     进**〔default 零重建链〕）；aSeed/aBend/aLeafRand 契约字段沿用（aSeed 几何
 *     零提供恒 0 缺省安全——实例相位归 Runtime/D20.4；卡内 aBend 根低 → 尖高〔3a
 *     实现根 0.12·hw → 尖 0.52+0.44·hw 非降〕；皮组 aBend/aLeafRand 恒 0）。**树高锚 =
 *     1.40m 同源**（×0.71429——profile slot-0 heightDomain [1.32, 0.16] 域中值直读
 *     〔P4 昆明 1–1.5m + P1/P3 1.5–2m 合域中位承重〕；锚同步轮直读涌现值无独立锚
 *     值——3c Stage 实测后偏差 >2% 归校准轮同步回调〔回调位 = NAN_WIND position.y
 *     × 0.71429 行 + NAN_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅 0.020 / 频率
 *     1.35 为绝对物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——复叶 SDF 按档
 *     High/Mid 版 ∥ 果序 SIMPLE 三档同体〔影 pass 不吃果级账〕∥ 皮实心；v 域三路
 *     路由恒在，default 几何下果域分支 = 无害死码——Runtime 跨卡共享一份，koe
 *     「深度色无关」先例同款。**autumn 键控为纯色场**——叶 SDF alpha 跨 preset 逐
 *     字恒同的结构性保证）。**深度片元不挂噪声库**（SDF 字符串零 facVnoise——引入
 *     即深度编译暴雷的保护性约束）。
 *
 * 【复叶整叶卡 SDF——koe 二回羽片带语言的级联深化三级（族内首例复叶卡 + 跨族第
 *   三复叶消费者；限定文件内最小扩展）】**三回羽轴分区分档**（FRPS「三回羽状复叶」
 *   四源 + P2 照片 tripinnate 直读——三级分区分档可数）：
 *   ① 卡空间折算：**长 = 1 归一帧**（t = v/2.97 ∈ [0,1] 沿主轴 0 基 → 1 先端），
 *      x = (u−0.5)/0.80（**宽>长伞形——族内首例 sub-1.0**：卡半宽 = 0.5/aspect
 *      中值 = 0.625 > 0.5——P2「divisions of one leaf lie in roughly one flat plane
 *      （fan/umbrella outline）」平展伞形叶面的宽向优势读向）。
 *   ② 全叶包络（伞形剪影）：sin(π·t^pw) 峰位指数 1.18–1.30 → **峰位 t ≈ 0.56–0.59
 *      上位**（伞形上部最宽——vs koe 峰 0.42 偏中下）+ 基指数 0.70 楔形基 + 先端
 *      指数 1.36 **渐尖收口**（「顶端渐尖」双志书——顶生小叶读向）；最宽半宽
 *      0.625 恰达卡缘（利用率满）。
 *   ③ **一回轴主脊（rachis）**：半宽 0.011·(1−0.45t) 渐细 + **柄基膨大弱档**
 *      （FOC 属级 "petioles swollen at base"——基部 +0.008 × smoothstep(0.0,0.07)
 *      渐隐；FRPS「叶轴具关节」结构读向并入基段加粗）；全 t 连续不裁穿。
 *   ④ **二回羽片带（pinnae bands——koe 羽片带语言第一级）**：lift 折算 yb = t −
 *      0.125 − a·slope（slope 0.52–0.68 = 27–34° 上举——羽片自主轴斜上外伸，带间
 *      V 形缺口 = 「羽」读向）；带距 0.105–0.129 → 有效高度带内 **6–8 对**（回数
 *      绝对值 Unknown〔Spec Unknown ①〕的统计实现——「二至三回羽片对生」**对生**
 *      折叠 |x| 双侧同位〔vs koe 近对生右侧降 0.014——本种对生直句不offset〕）；
 *      95% 带存在（缺席 = 缺口）。
 *   ⑤ **三回小叶列（leaflet rows——koe 小叶窗列语言的级联深化：小叶槽窗 +
 *      小叶列 scallop 双向分离）**：羽片带内 **pinnule 槽窗沿羽轴**（频率 15–19 →
 *      槽距 0.053–0.067 长度单位 ≈ 1.6–2.2cm——每槽 = 一枚小叶位）+ **小叶列
 *      scallop 垂直羽轴**（lob = sin(π·fract(|l|·LfF))^1.3，LfF 29–37 → 列距
 *      0.027–0.034 ≈ 0.8–1.1cm——小叶椭圆披针沿 pinnule 中肋两列并排，间隙裁穿 =
 *      小叶可数）；pinnule 半展 = clamp(0.55·rem, 0.024, 0.070)（**rem = 包络余量
 *      → 小叶向羽片先端渐小 = 渐尖读向**）+ 二回羽轴细线 rachilla（|l| < 0.006
 *      渐细——小叶间隙连线，去则小叶孤立中距剪影散架）；94% 槽存在。**全缘零齿**
 *      （「全缘」双志书逐字——零齿载波，族内叶缘差分结构位，测试锁 absence）；
 *      **小叶椭圆-披针形 2–10cm 谱**（SDF 内小叶形 = 槽窗×scallop 并集的椭圆披针
 *      读向 + 渐尖先端〔rem taper〕+ **近无柄**〔「近无柄」双志书——小叶直接贴
 *      pinnule 中肋零柄隙：scallop 谷底即轴〕）。
 *   ⑥ 合成：edge = max(主脊, min(包络, 羽片带))——主脊恒连、羽片在包络内开窗、
 *      包络外恒裁；bare 门控 smoothstep(0.07,0.12,t)（第一对羽片以下 = 裸叶柄+
 *      叶轴）。全 ALU 零噪声（floor/fract/pow/sin——深度材质同源不挂噪声库的前提）。
 *   ⑦ X4000 数据流形态（koe ⑨ 纪律 + pittosporum packed-return 法合流）：三级窗列
 *      级联（族内最深）整体封装为子函数 **nanPinna → vec3 单返回**（x = 羽片带
 *      edge / y = pinnule hash / z = 槽窗位——pittosporum pitFStrand packed vec4
 *      同法，零业务 out 参），nanLeafAlpha 主函数保持 out 四通道无条件覆写（X4000
 *      口径——viburnum 同式验收通过）。
 *   叶色面（上面）：深绿基 0x2c5a4c（FRPS 主锚）+ **蓝绿调 undertone 弱混相**
 *      （NC State bluish-green 张力端——色相变奏冷端 (0.95, 1.00, 1.07) 蓝绿向
 *      摆幅 ≤8%，非全幅键控——Spec Unknown ⑨ 分置）；**叶背 = 叶脉隆起结构读向**
 *      （FRPS「背面叶脉隆起」——**无「淡绿」直句：两面固有色差零编造**〔vs 族先例
 *      淡绿背面 tint——本种 absence 锁〕；叶背 = 小叶中脉亮带权重反置 0.30 背 /
 *      0.16 面 + 两面糙度差 +0.06 弱档〔隆起脊背糙——记档〕）；薄革质 roughness
 *      0.46（「薄革质/weakly leathery」双志书 + NC State "Glossy Leathery Smooth"
 *      ——euonymus 0.46 邻位同值独立记档〔链位 0.44–0.48 已满〕）；透射 0.24
 *      （**薄革质独立值**：革质厚叶带 0.205–0.22 < nandina 0.24 < 纸质 0.32——
 *      薄革质介于革质与纸质间）。
 *
 * 【autumn 叶色键控场——观叶季相首例（绿→红紫域 + 半树典型档变奏）】
 *   - **键控两端**：leaf 深绿 ↔ autumn 红紫端 0x8e3040（「冬季变红色」FRPS 直句 +
 *      NC State「purple-red or red in the fall and winter」典型档 + Bean's
 *      "purplish in autumn"——紫调 undertone B−G = 16 内置）。
 *   - **半树典型档变奏（P3「约半树红橙铜调」+ 变幅张力记档不承重〔NC State not
 *      dependable + P5 全绿端〕）**：**卡级/小叶级 hash 变奏混合键控**——卡级键
 *      nanKeyCard = clamp(1.30·fract(rand·3.717+0.19) − 0.15)（aLeafRand 单源；
 *      **红占比恰约半**：key ≥ 0.5 的卡占比 = 50%——部分卡全红〔~12%〕+ 部分卡
 *      全绿〔~12%〕+ 中间调带〔~76%，逐卡连续〕）+ 小叶级变奏 ±0.25（nanLh
 *      pinnule hash——**小叶级红绿斑驳**：同卡内小叶独立转色）。
 *   - **新叶红铜调春季端不建**（NC State "red to bronze" 春季相——autumn 卡为
 *      秋冬相，裁定 3；'Fire Power' 冬红叶强化归变体线不建卡）。
 *   - autumn 透射色随卡键控混相（绿透光 ↔ 红透光——秋冬红叶透光红端读向；preset
 *     已分叉 program，透射色分叉合法）。
 *
 * 【圆锥果序卡 SDF——果卡线开线首例（顶生圆锥序 + 拱垂 + 红点簇层 + 多熟度谱）】
 *   序级三层结构（**viburnum/lagerstroemia 圆锥序卡同型谱**——主轴列 + 侧枝列梳 +
 *   锥形包络）+ 三差分：
 *   ① 主轴列（竖直间距 1.08–1.22 s 单位 ≈ 一卡一序 + 逐卡相位错位）+ 侧枝列梳
 *      （3–5 级 hash——圆锥多层位）——结构同型 viburnum；
 *   ② **细圆锥包络（vs viburnum 宽塔）**：reach = 0.38·pow(1−lv, 0.68)（基 reach
 *      0.38 < viburnum 0.42 / 锥度 pow0.68 陡于 0.50——果序 20–35cm 长 × 展幅窄
 *      的细圆锥读向；「圆锥花序直立，长20-35厘米」双志书）；
 *   ③ **拱垂姿态读向（P1/P4 双帧承重「terminal clusters arch outward and
 *      downward——stems bend under the weight」——几何侧挂点朝向已定，SDF 内序轴
 *      微下垂渐变配合）**：**droop 斜率随序位加深** = 0.13 + 0.20·lv + 0.06·hash
 *      （基位侧枝近平展 → 尖位侧枝显著下垂——果重压弯的序内渐变；果团心竖向随
 *      droop·|s| 下移同向）；
 *   ④ **浆果统计表达（果级 M8 亚像素零承诺——序级红点簇层承载，osmanthus 白点层
 *      同法对位）**：果团粒（blob 0.085–0.115，团距 0.057–0.12 基段密化——浆果
 *      密簇）+ **红点层 = 果粒格色层**（格距 0.062 s 单位 ≈ 果径 5–8mm + 梗隙映射
 *      〔**归一依赖 FRUIT_PANICLE_CARD_W_MID——3a 值落位后对账**〕，92% 格有果，
 *      **色层不影响 alpha**——果级真实裁切破影 pass 亚像素稳定，spectabilis/
 *      yedoensis/pittosporum 同判）；
 *   ⑤ **多熟度谱（P3 双读「多熟度绿黄→红橙 + 鲜红并存」+ ANCHORS.fruit 鲜红主锚
 *      + 稀橙红端）**：熟度 w = clamp(1.15·hash + (0.5−tl)·0.20 + 0.05)——三段
 *      谱 绿黄 (0.58,0.60,0.26) → 红橙 (0.92,0.38,0.16) → **鲜红 fruit 锚**
 *      （红主相：w ≥ 0.62 占比 > 45%——「熟时鲜红色，稀橙红色」主锚端主导 + 绿黄
 *      未熟端 < 20% 同株并存；基位微先熟 tilt 弱档〔果各熟度比例 Unknown——统计
 *      记档〕）；宿存花柱弱档不建（裁定 2 亚细节——absence 记档）。
 *   ⑥ 序轴/果梗红调细位（skel 通道罩——幼枝红双源 + 新生组织红调谱系同向弱档
 *      0.45）。
 *
 * 【皮语言不立号第四例维持 + 前提反转记档（裁定 7）——枝龄 v 域门控第四消费者】
 *   - **cane 型疏朗丛皮面可见度高（「叶幕密生皮面可见度低」的不立号前提本种反转
 *     ——下部裸茎 + 细干疏朗；族内若开皮线本种与 viburnum 并列首位候选记档）**；
 *     仍按「平滑低纹理 + 色分置」工程处理不立号（皮孔/剥落全源零句——Unknown，
 *     absence 锁）。
 *   - **两段谱系（FRPS「幼枝常为红色，老后呈灰色」直句——幼枝红双源 + 老干灰单
 *     source）**：v = 6.0 + ageNorm·0.97 门控（3a 冻结编码；阈值 6.42/6.58 中带
 *     过渡同 euonymus 法——**枝龄门控第四消费者**）：v∈[6.0,6.5) 老干灰 0x8c8a84
 *     ↔ v∈[6.5,7.0) 幼枝红 0x9c4a42（**红端↔灰端两段——vs 先例绿红/褐端的红主端
 *     第四式**；色端 import ANCHORS.oldStem/twig 单源）。
 *   - 光滑无毛（FRPS）+ 无刺（Bean's unarmed）：roughness 0.64 微亮平滑（**光滑
 *     直句承载**——微亮于 Unknown 档 0.66 记档）；平滑微变 ±4% + 基部弱暗化
 *     （多干近地 0.10–0.85m 带 ×0.35 低调弱档，High——1.4m 锚等比）；**下部落叶
 *     叶基近景细节不建记档**（Bean's 单源——裁定 7）；苔藓/地衣不做。
 *
 * 【风动两层——小体量灌木档 + 疏朗大卡摆幅档 + 果序卡档分立（uv.y 阈值 3.0 域路由
 *   两档）】整丛缓摆 ~0.21Hz / 顶梢 ~2cm（**小体量灌木档**：摆幅 0.020 = euonymus/
 *   pittosporum 灌木缩档同档、频率 1.35；aSeed 个体相位，hash 常数 119.713/94.317
 *   与先例相位流去相关）+ 卡级快颤**两档域路由**（**0.30–0.45m 大平展卡惯量大摆
 *   幅低频档**：复叶卡 9–14 rad/s × ≤7.5mm——大平展卡惯量大〔vs euonymus 小叶卡
 *   12–17 rad/s〕、频率下探〔vs koe 大羽叶 9–15 同带〕∥ **果序卡档**：6–10 rad/s
 *   × ≤4.6mm——浆果质量集中顶梢低频 + 花序轴刚性限幅〔拱垂果序顶梢慢摆〕）；
 *   aBend 契约实值（卡根低 → 尖高〔3a 根 0.12·hw → 尖 0.52+0.44·hw〕，皮组恒
 *   0）。**树高锚 1.40m 同源**
 *   （×0.71429——profile slot-0 heightDomain 域中值直读，锚同步轮无独立锚值）。
 *   风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth = level
 *   各 3 键——全 12 键互异）】
 *   - canopy default：High = 三回全形（带 + 槽窗 + scallop + rachilla + 柄基膨大）
 *     + 小叶中脉（叶背权重反置）+ 叶团 + 透射；Mid = SDF 简版（**去小叶槽窗/
 *     scallop/rachilla——三回细化，羽片带连续实体带〔半展 0.55·rem 同式渐窄〕；
 *     包络/主脊/带位折算与 High 逐字同源——中距身份 = 羽状平展伞形层叠**）+ 去脉/
 *     叶团（**透射 High/Mid 保留**——逆光绿丛中距读向）；Low = 包络 + 主脊 only
 *     （远距「复叶结构不可辨」——去羽片带；包络/主脊与 High 逐字同源）+ 去透射，
 *     片元零噪声。
 *   - canopy autumn：叶域三档同 default（**SDF 逐字同源 + 键控场全档在位**——键控
 *     = 色场非形差，档间红绿身份一致）；果域 High = 序级 alpha + 红点层 + 多熟度
 *     谱 + 序轴细位；Mid/Low = 果域 SIMPLE（序级 alpha 同源 + 团级熟度统计——红点
 *     层随档去〔影 pass 同判〕）。
 *   - bark：High = 平滑微变 + 枝龄分置 + 基部弱暗化；Mid = 平滑微变 + 枝龄分置
 *     （暗化随档去——中距身份 = 枝龄色分置）；Low = 色调均值化 + 枝龄分置（远距
 *     剪影项三档保留——冠缘红细枝 vs 灰干），零噪声采样。
 *   - depth：复叶 SDF 档内同步（High = 三回全形 / Mid·Low = 简版——Mid 简版 = 羽片
 *     带版 / Low = 包络主脊版）+ 果序 SIMPLE 三档同体 + 皮组实心守卫（aLeafRand ≡ 0
 *     → step(0.0001) mix + v≥6.0 域守卫双保险——platanus 恒等 attribute 先例）；
 *     不随 preset 分叉。
 *   - customProgramCacheKey：'nandina:canopy'[:level][:preset] / 'nandina:bark'
 *     [:level] / 'nandina:canopy-depth'[:level]（canopy 6 键 × '+dither' 后缀 +
 *     bark 3 键 +dither + depth 3 键裸 = 12 键全异；nandina 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× + 三回 SDF
 *     （三级窗列 floor×3 + hash×3 + pow×3 ≈ koe 两级 4.5× 的 1.4×）≈6.5× + 脉 +
 *     色合成（变奏/键控/透射）≈2× ≈ **11.5×**（koe 复叶 11× 同量级——三回的账，
 *     方法里程碑接受）；果路径 = 圆锥序 strand（4× sin-hash + 格点 ALU）≈6× +
 *     红点层格 ≈1.5× + 色合成 ≈1× ≈ **8.5×**（viburnum 花路径 9.5× 减瓣形场）；
 *     Mid ≈ 6× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄门控 ALU ≈ 1× ≈ **4×** / Low ≈ 1×；
 *   - 深度片元 = 三回 SDF + 圆锥序 strand 纯 ALU ≈ **7×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零 atan**
 *     （复叶带列 |x| 折叠 + 果序无放射——vs pittosporum 轮盘放射 1 处）。
 *
 * 【镜像偏离记档（vs koelreuteria/viburnum/euonymus 复制源——简报明示项，非契约
 *   破例）】
 *   ① vs koe（复叶 SDF 主源）：**三级级联**（二回两级窗列 → 三回：带 + 槽窗 +
 *      scallop 三向分离——「koe 羽片带语言的级联深化」）；**对生羽片零 offset**
 *      （「羽片对生」直句 vs koe 近对生右降）；**宽>长伞形卡**（aspect 0.80 sub-
 *      1.0 vs koe 1.667——峰位上位 0.56–0.59 vs koe 0.42 偏中下）；**全缘零齿**
 *      （vs koe 70/30 细齿变体——本种全缘直句）；X4000 形态 = nanPinna packed
 *      vec3 单返回子函数（koe ⑨ 单返回 float + pittosporum packed vec4 合流）；
 *      柄基膨大弱档（FOC 属级 swollen at base vs koe 裸柄带无膨大）。
 *   ② vs viburnum（双卡双域路由 + 圆锥序卡主源）：**autumn 键控场**（叶域 GLSL 分
 *      叉——vs viburnum 成叶同域零键控：观叶身份卡的语义反转）；**细圆锥**（reach
 *      0.38/pow0.68 vs 宽塔 0.42/pow0.50）+ **拱垂 droop 渐变**（0.13+0.20·lv vs
 *      viburnum 平直 droop 0.10–0.18——果重压弯的序内渐变差分）；**果团密簇**
 *      （团距基段密化 ×0.6 vs 花团并团链）；**红点层 + 多熟度谱**（vs 白花 age 场
 *      ——观果身份色层）。
 *   ③ vs euonymus（枝龄门控皮先例）：**两段红↔灰谱系**（红主端第四式 vs 绿/绿红/
 *      褐端）；roughness 0.64 微亮（光滑直句）vs 0.66 Unknown 档；**零微四棱**
 *      （absence——euonymus 专有锚不串种）+ 前提反转记档（皮面可见度高——可见度
 *      工程量不变，语言号维持不开）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）——①② 已随 3a 交付
 *    收口（2026-10-06，nandinaGeometry 落地后本会话对账）】
 *   ① **FRUIT_PANICLE_CARD_W_MID〔已收口〕**：3a 交付 **0.18625**（=(0.20×0.55+
 *      0.35×0.75)/2——序长 0.20–0.35 × 宽长比 0.55–0.75 两域常量派生）vs 本 SDF
 *      尺度预期带 [0.12, 0.22]——带内免回调（红点层格距 0.062 s ≈ 11.5mm 物理
 *      〔果径 5–8mm + 梗隙〕映射合理；import 名 = 3a 无前缀导出名——本文件再导出
 *      NANDINA 前缀族名，禁双写）；
 *   ② **果卡 ASP〔已收口〕**：1/0.65（3a FRUIT_PANICLE_RATIO 带 [0.55, 0.75] 中值
 *      倒数——几何侧卡宽长比带单源；首版本地预期 1/0.58 已按真相源校正——逐卡
 *      ratio 变化 vs 恒中值 ≤15% ∈ 锥序参差读向）；
 *   ③ 复叶卡 aspect 0.72–0.88 逐卡（3a）vs 材质恒中值 0.80——≤10% 伞形外缘参差
 *      读向内（3a 对账项）；
 *   ④ 三回轴 pinnule 中肋亚像素不建独立线（由小叶列 scallop 谷底读向承载——rachilla
 *      二回轴在位、三回轴并入 scallop 记档）；
 *   ⑤ 卡法线与 UP 非共线前提（果卡横向重建——3a 卡姿态契约项）；
 *   ⑥ 树高锚 1.40m 同源 + 丛冠基 0.40m 工程占位 + 皮基部暗化带（3c Stage 实测同步
 *      轮回调——简报 ±2% 对齐目标；摆幅/频率绝对量不随锚联动）；
 *   ⑦ 熟度 tl tilt（基位微先熟）与红叶半树档（1.30 键控斜率）= 照片单帧弱读统计
 *      近似（P3 单帧承重——族门第二数据点后校准）；
 *   ⑧ autumn 卡下「绿卡」是否比 default 更暗（秋冬叶色暗化）无源不编造（键控绿端
 *      = default 同锚）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行（CROWN_PRESETS autumn 行——3c
 *   接线）与 meta swatch（3a）消费 NANDINA_PRESET_COLOR_ANCHORS（多处同源锚点，
 *   合并对账用）；树高锚直读 profile slot-0 heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { NANDINA_PRESET_COLOR_ANCHORS, NANDINA_SLOT0_PROFILE } from './nandinaShapeProfile';
import { FRUIT_PANICLE_CARD_W_MID } from './nandinaGeometry';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`nandina 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（profile / 几何单源 import——DAG 上游 = nandinaShapeProfile /
//    nandinaGeometry）──────────────────────────────────────────────────────────────

/**
 * 复叶卡各向同性折算（profile leafAspect 域中值直读 = 0.72 + 0.16/2 = **0.80**——
 * **族内首例 sub-1.0 宽>长平展卡**〔P2 伞形照片承重〕）：长 = 1 归一帧下 x = s/0.80
 * 折算，卡半宽 = 0.5/0.80 = 0.625 > 0.5（宽>长的 GLSL 侧消费）。逐卡 aspect
 * 0.72–0.88 变化 vs 材质恒中值 ≤10% ∈ 伞形外缘参差读向——3a 对账项。
 */
const NAN_LEAF_ASP = NANDINA_SLOT0_PROFILE.leafAspectMin + NANDINA_SLOT0_PROFILE.leafAspectSpan / 2;

/**
 * 果序卡宽域中值（横向归一分母——方案 A）：**单源 = nandinaGeometry
 * FRUIT_PANICLE_CARD_W_MID**（3a 几何侧真相源冻结导出——果序圆锥 20–35cm〔FRPS/
 * FOC/Bean's/NC State 四源〕× 展幅带的卡宽域中值派生；本文件 import 再导出——
 * viburnum FLOWER_CARD_W_MID 同型 DAG，禁双写禁硬编码）。**3a 并行交付中**：本
 * SDF 尺度预期 ≈0.12–0.22m 带——值落位后偏离预期记档留主代理合并对账（契约缺口
 * 候选①）。
 */
export { FRUIT_PANICLE_CARD_W_MID as NANDINA_FRUIT_PANICLE_CARD_W_MID };

/**
 * 果序卡各向同性比（tl 域单位→s 卡宽单位折算）：卡长/卡宽 = 1/0.65（**3a
 * FRUIT_PANICLE_RATIO 宽/长比带 [0.55, 0.75] 中值 0.65 倒数——几何侧卡宽长比带
 * 单源**；本地常量非冻结导出：简报未冻结果卡比接口。**合并对账项②已收口
 * （2026-10-06）**：首版本地预期 1/0.58 按几何真相源校正为带中值——逐卡 ratio
 * 0.55–0.75 变化 vs 材质恒中值 ≤15% ∈ 锥序参差读向内）。
 */
const NAN_FRUIT_ASP = 1 / 0.65;

/** 树高锚（风动摆幅归一 / 冠基带参考）：profile slot-0 heightDomain 域中值 **1.40m**
 *  同源直读（[1.32, 0.16] → 1.40——P4 昆明 1–1.5m + P1/P3 1.5–2m 消费态照片带
 *  合域中位承重；锚同步轮直读涌现值无独立锚值——3c 实测后偏差 >2% 归校准轮同步
 *  回调） */
const NAN_TREE_HEIGHT = NANDINA_SLOT0_PROFILE.heightDomain[0] + NANDINA_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（冻结接口——NANDINA_PRESET_COLOR_ANCHORS 单源 import 消费，禁手写
//    十六进制禁双写；DAG 上游 = nandinaShapeProfile 冻结表）────────────────────────

/** 叶卡基色：常绿深绿 #2c5a4c（leaf——default 身份卡 + autumn 键控绿端；「上面深绿色」FRPS 主锚 + 蓝绿调 undertone 保守内置） */
export const NANDINA_LEAF_CARD_COLOR = NANDINA_PRESET_COLOR_ANCHORS.leaf;
/** 秋冬红叶端 #8e3040（autumn——键控场红紫域端；「冬季变红色」直句 + purple-red 典型档） */
export const NANDINA_AUTUMN_CARD_COLOR = NANDINA_PRESET_COLOR_ANCHORS.autumn;
/** 果鲜红主锚 #c22a2e（fruit——多熟度谱主端；「熟时鲜红色，稀橙红色」） */
export const NANDINA_FRUIT_COLOR = NANDINA_PRESET_COLOR_ANCHORS.fruit;
/** 幼枝红端 #9c4a42（twig——profile stemMaterial 单源再导出；枝龄门控嫩端 + 果序轴细位） */
export const NANDINA_TWIG_COLOR = NANDINA_PRESET_COLOR_ANCHORS.twig;
/** 老干灰端 #8c8a84（oldStem——profile stemMaterial 单源再导出；枝龄门控老端 + bark 基色记账位） */
export const NANDINA_OLD_STEM_COLOR = NANDINA_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/autumn = 结构级双卡分源〔3a NANDINA_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type NandinaMaterialPresetId = 'default' | 'autumn';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(NANDINA_LEAF_CARD_COLOR);
const autumnLinear = new THREE.Color(NANDINA_AUTUMN_CARD_COLOR);
const fruitLinear = new THREE.Color(NANDINA_FRUIT_COLOR);
const twigLinear = new THREE.Color(NANDINA_TWIG_COLOR);
const oldStemLinear = new THREE.Color(NANDINA_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆小体量灌木档（aSeed 个体相位——1–2m 丛高短杠杆）+ 卡级
 * 快颤两档**卡种域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：**复叶卡 = 疏朗大卡
 * 摆幅档**（0.30–0.45m 大平展卡惯量大——9–14 rad/s 低频 × ≤7.5mm 摆幅〔vs
 * euonymus 小叶卡 12–17 rad/s × ≤4.6mm——大卡惯量差分；koe 大羽叶 9–15 同带〕）∥
 * **果序卡档**（6–10 rad/s × ≤4.6mm——浆果质量集中顶梢低频 + 花序轴刚性限幅）。
 * 公式方法沿先例验收配方；数值记档：hash 常数 119.713/94.317（与先例相位流去
 * 相关）+ 树高锚 **1.40m 同源**（×0.71429——profile slot-0 heightDomain 域中值
 * 直读；摆幅 0.020 / 频率 1.35 为绝对物理量不随锚联动）。
 */
const NAN_WIND = /* glsl */ `
// nandina wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float nanWindPhase = fract(sin(aSeed * 119.713 + 4.7) * 43758.5453);
float nanWindH = clamp(position.y * ${fmt(1 / NAN_TREE_HEIGHT)}, 0.0, 1.0); // /1.40m 同源锚（profile slot-0 heightDomain [1.32, 0.16] 域中值直读——锚同步轮无独立锚值，3c 实测偏差 >2% 归校准轮）
float nanSway = nanWindH * nanWindH * 0.020 * sin(uTime * 1.35 + nanWindPhase * 6.28318 + nanWindH * 1.4); // 摆幅 0.020 小体量灌木档（1–2m 丛高短杠杆——euonymus/pittosporum 同档）/ 频率 1.35 小体量微快（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落果序档但 aBend ≡ 0 恒静）：复叶卡大平展惯量档 9–14 rad/s × ≤7.5mm（0.30–0.45m 大卡——疏朗大卡摆幅档）/ 果序卡质量集中顶梢档 6–10 rad/s × ≤4.6mm（浆果重 + 花序轴刚性限幅）
float nanIsFruit = step(3.0, uv.y);
float nanFlutterPhase = fract(sin((aSeed + aLeafRand) * 94.317 + 6.9) * 43758.5453);
float nanFlutterAmp = mix(0.0075, 0.0046, nanIsFruit); // 大平展惯量 ≤7.5mm（复叶大卡）/ 质量集中 ≤4.6mm（果序卡）
float nanFlutterW = mix(9.0 + 5.0 * nanFlutterPhase, 6.0 + 4.0 * nanFlutterPhase, nanIsFruit); // 9–14 / 6–10 rad/s 两档（大卡低频 ∥ 果序顶梢低频更慢）
float nanFlutter = aBend * nanFlutterAmp * sin(uTime * nanFlutterW + nanFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (nanSway + nanFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(nanSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * nanFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const NAN_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 复叶整叶卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────

/**
 * 三回羽轴级联子函数（**koe 两级窗列的级联深化第三级 + X4000 形态：packed vec3 单
 * 返回零业务 out 参**——pittosporum pitFStrand 同法）：二回羽片带列（lift 折算 +
 * 对生零 offset）+ 三回小叶列（pinnule 槽窗沿羽轴 × 小叶 scallop 垂直羽轴双向分
 * 离）+ 二回羽轴细线 + bare 门控。返回 (羽片带 edge, pinnule hash, 槽窗位 fr)——
 * 主函数 out 色通道消费（hue 变奏 / autumn 键控小叶级变奏 / 小叶中脉）。**零
 * facVnoise（深度同源红线——引入即深度编译暴雷）**。
 */
const NAN_PINNA = /* glsl */ `
vec3 nanPinna(float nanX, float nanT, float nanEnv, float nanR) {
  float nanA = abs(nanX);
  // 二回羽片带列（koe 羽片带语言第一级）：lift 折算回水平带帧（tan27–34° 上举 → 带间 V 形缺口 = 「羽」读向）；「二至三回羽片对生」——对生折叠 |x| 双侧同位（零 offset，vs koe 近对生右降）
  float nanSpace = 0.105 + 0.024 * fract(nanR * 5.713 + 0.31); // 带距 0.105–0.129（有效高度带内 6–8 对——回数绝对值 Unknown 的统计实现）
  float nanSlope = 0.52 + 0.16 * fract(nanR * 7.31); // 上举斜率 0.52–0.68（27–34°）
  float nanYb = nanT - 0.125 - nanA * nanSlope;
  float nanK = floor(nanYb / nanSpace + 0.5);
  float nanL = (nanYb / nanSpace - nanK) * nanSpace; // 距最近带中心有符号距离（t 向）
  float nanBH = fract(sin(nanK * 311.7 + 27.3 + nanR * 9.1) * 43758.5453); // 逐带（羽片对）hash
  float nanBIn = step(0.05, fract(nanBH * 7.1)); // 95% 带存在（缺席 = 羽片缺口）
  float nanRem = max(nanEnv - nanA, 0.0); // 距包络余量（小叶向羽片先端渐小 = 渐尖读向）
  // 三回小叶列（级联第三级——双向分离）：pinnule 槽窗沿羽轴（每槽 = 一枚小叶位）× 小叶 scallop 垂直羽轴（小叶列并排间隙裁穿 = 可数）
  float nanPuF = 15.0 + 4.0 * fract(nanR * 4.117 + 0.63); // 槽频率 15–19（槽距 0.053–0.067 ≈ 1.6–2.2cm 小叶位）
  float nanPuS = nanA * nanPuF + fract(nanK * 0.371 + nanR * 0.618) * 7.0;
  float nanPuJ = floor(nanPuS);
  float nanPuFr = fract(nanPuS);
  float nanPuH = fract(sin((nanK * 13.7 + nanPuJ * 71.3) + nanR * 9.1) * 43758.5453); // 逐槽（小叶位）hash——hue/键控小叶级变奏源
  float nanPuIn = step(0.06, fract(nanPuH * 3.19)); // 94% 槽存在
  float nanLfF = 29.0 + 8.0 * fract(nanR * 6.313 + 0.29); // 小叶列频率 29–37（列距 0.027–0.034 ≈ 0.8–1.1cm——小叶椭圆披针并排，近景可数）
  float nanLfPh = fract(nanPuH * 7.91); // 逐槽小叶列相位
  float nanLfW = pow(sin(3.14159 * fract(abs(nanL) * nanLfF + nanLfPh)), 1.3); // 小叶 scallop（^1.3 渐尖先端读向；全缘零齿——谷底即轴 = 近无柄）
  float nanPuHalf = clamp(0.55 * nanRem, 0.024, 0.070) * (0.80 + 0.20 * fract(nanPuH * 5.31)); // pinnule 半展（包络余量渐窄 → 羽片先端小叶渐小）
  float nanPinnE = nanPuHalf * nanLfW - abs(nanL); // 小叶列 scallop 边（pinnule 边缘锯齿状 = 小叶分离）
  float nanRill = 0.0060 - 0.0035 * clamp(nanA / 0.60, 0.0, 1.0) - abs(nanL); // 二回羽轴细线 rachilla（向羽片先端渐细；三回轴亚像素并入 scallop 谷底——缺口候选④）
  float nanPinEdge = max(nanRill, mix(-1.0, nanPinnE, nanPuIn)) * smoothstep(0.07, 0.12, nanT); // bare 门控（第一对羽片以下 = 裸叶柄+叶轴）
  return vec3(mix(-1.0, nanPinEdge, nanBIn), nanPuH, nanPuFr);
}
`;

/**
 * 南天竹三回羽叶整叶卡覆盖率·High 全形（复叶卡 uv：**u = 卡内横向空间坐标 [0,1]
 * （s = u − 0.5 卡心居中——014.1 修复轮族规范；单枚整叶非周期图案零世界投影零
 * 方案 A 重建——记档）** / v∈[0, 2.97] 归一 t = v/2.97 ∈ [0,1]〔顶边 0.03 安全
 * 边〕；逐卡 hash 源 = **aLeafRand**）：一级 = 伞形包络（峰位上位 0.56–0.59 +
 * 渐尖先端 + 楔形基）+ 一回轴主脊（柄基膨大弱档）；二级 = nanPinna 三回级联子
 * 函数。合成 edge = max(主脊, min(包络, 羽片带))。out 四通道无条件覆写（X4000
 * 口径——深度调用以哑元接收）；坡宽 0.024（三回小叶间隙级——大卡 AA 口径，
 * alphaToCoverage 承担 AA）。
 */
const NAN_LEAF_SDF = /* glsl */ `
${NAN_PINNA}
float nanLeafAlpha(vec2 nanUv, float nanR, out float nanLw, out float nanLv, out float nanLh, out float nanAx) {
  nanLw = 0.0; nanLv = 0.5; nanLh = 0.0; nanAx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float nanS = nanUv.x - 0.5; // 卡内横向空间坐标（族规范——u [0,1] 卡心居中）
  float nanT = clamp(nanUv.y / 2.97, 0.001, 0.999); // 长度归一 [0,1]（0 基 → 1 先端；顶边 0.03 安全边）
  float nanX = nanS / ${fmt(NAN_LEAF_ASP)}; // 长度单位折算（aspect 0.80 中值——族内首例 sub-1.0 宽>长伞形：卡半宽 = 0.5/0.80 = 0.625）
  float nanA = abs(nanX);
  // 伞形包络：峰位指数 1.18–1.30 → 峰位 t ≈ 0.56–0.59 上位（伞形上部最宽——P2 umbrella 读向）+ 基指数 0.70 楔形基 + 先端 1.36 渐尖收口（「顶端渐尖」双志书）
  float nanEnvSin = sin(3.14159 * pow(nanT, mix(1.18, 1.30, fract(nanR * 3.11))));
  float nanEnv = ${fmt(0.5 / NAN_LEAF_ASP)} * pow(nanEnvSin, mix(0.70, 1.36, smoothstep(0.30, 0.92, nanT)));
  float nanEnvE = nanEnv - nanA;
  // 一回轴主脊 rachis：渐细 + 柄基膨大弱档（FOC "petioles swollen at base"——FRPS「叶轴具关节」结构读向并入基段加粗；工程放大卡分辨率下可读）
  float nanRachW = 0.011 * (1.0 - 0.45 * nanT) + 0.008 * (1.0 - smoothstep(0.0, 0.07, nanT));
  float nanRachE = nanRachW - nanA;
  nanAx = step(0.0, nanRachE); // 主脊罩（色层叶轴红调细位消费）
  vec3 nanPP = nanPinna(nanX, nanT, nanEnv, nanR); // 三回级联（vec3 packed——pittosporum X4000 形态）
  float nanEdge = max(nanRachE, min(nanEnvE, nanPP.x));
  float nanIn = step(0.0, nanPP.x); // 羽片结构内门控（结构外哑值中性）
  nanLw = mix(0.0, abs(nanPP.z - 0.5) * 2.0, nanIn); // 小叶槽横向归一（0 槽心/中脉 → 1 槽缘——小叶中脉色层消费）
  nanLv = mix(0.5, fract(nanPP.z * 3.71), nanIn); // 槽内相位（渐尖读向色层备用）
  nanLh = mix(0.0, nanPP.y, nanIn); // 逐小叶 hash（hue 变奏 + autumn 键控小叶级变奏消费）
  return clamp(nanEdge / 0.024 + 0.5, 0.0, 1.0); // 坡宽 0.024（三回小叶间隙级——大卡 AA）
}
`;

/**
 * Mid 档覆盖率（SDF 单一来源第二变体——**羽片带版**，koe Mid 同判：中距身份 =
 * 羽状平展伞形层叠〔带列 + V 缺口可辨〕，小叶槽窗/scallop/羽轴细线在 6–16m 亚像素
 * 化 → 去除；带位折算/包络/主脊与 High 逐字同源——档间剪影一致）：羽片 = 连续
 * 实体带（半展 0.55·rem 同式渐窄 + 逐带参差）。零 facVnoise（深度同源前提）。
 */
const NAN_LEAF_SDF_MID = /* glsl */ `
float nanLeafAlpha(vec2 nanUv, float nanR, out float nanLw, out float nanLv, out float nanLh, out float nanAx) {
  nanLw = 0.0; nanLv = 0.5; nanLh = 0.0; nanAx = 0.0;
  float nanS = nanUv.x - 0.5;
  float nanT = clamp(nanUv.y / 2.97, 0.001, 0.999);
  float nanX = nanS / ${fmt(NAN_LEAF_ASP)};
  float nanA = abs(nanX);
  float nanEnvSin = sin(3.14159 * pow(nanT, mix(1.18, 1.30, fract(nanR * 3.11)))); // （与 High 逐字同源）
  float nanEnv = ${fmt(0.5 / NAN_LEAF_ASP)} * pow(nanEnvSin, mix(0.70, 1.36, smoothstep(0.30, 0.92, nanT)));
  float nanEnvE = nanEnv - nanA;
  float nanRachW = 0.011 * (1.0 - 0.45 * nanT) + 0.008 * (1.0 - smoothstep(0.0, 0.07, nanT));
  float nanRachE = nanRachW - nanA;
  nanAx = step(0.0, nanRachE);
  // 羽片带（Mid 版）：连续实体带——带位折算与 High 逐字同源（档间剪影一致）
  float nanSpace = 0.105 + 0.024 * fract(nanR * 5.713 + 0.31);
  float nanSlope = 0.52 + 0.16 * fract(nanR * 7.31);
  float nanYb = nanT - 0.125 - nanA * nanSlope;
  float nanK = floor(nanYb / nanSpace + 0.5);
  float nanL = (nanYb / nanSpace - nanK) * nanSpace;
  float nanBH = fract(sin(nanK * 311.7 + 27.3 + nanR * 9.1) * 43758.5453);
  float nanBIn = step(0.05, fract(nanBH * 7.1));
  float nanRem = max(nanEnv - nanA, 0.0);
  float nanBandHalf = min(clamp(0.55 * nanRem, 0.024, 0.070), 0.75 * nanRem) * (0.86 + 0.14 * fract(nanBH * 5.31)); // 连续带半展（同式渐窄 + 逐带参差——带间 V 缺口保留）
  float nanPinEdge = mix(-1.0, nanBandHalf - abs(nanL), nanBIn) * smoothstep(0.07, 0.12, nanT); // bare 门控同 High 域
  float nanEdge = max(nanRachE, min(nanEnvE, nanPinEdge));
  float nanIn = step(0.0, nanPinEdge);
  nanLw = mix(0.0, clamp(abs(nanL) / max(nanBandHalf, 0.0001), 0.0, 1.5), nanIn); // 带内横向归一（Mid 档简化——中脉近似）
  nanLv = mix(0.5, nanT, nanIn);
  nanLh = mix(0.0, nanBH, nanIn); // 逐带 hash（Mid 档 hue 变奏源）
  return clamp(nanEdge / 0.024 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

/**
 * Low 档覆盖率（SDF 单一来源第三变体——**包络主脊版**：远距「复叶结构不可辨」
 * Spec §7 牺牲顺序——去羽片带两级窗列；包络/主脊与 High 逐字同源——远距保留
 * 平展伞形层叠轮廓色块；片元零噪声先天成立）。
 */
const NAN_LEAF_SDF_LOW = /* glsl */ `
float nanLeafAlpha(vec2 nanUv, float nanR, out float nanLw, out float nanLv, out float nanLh, out float nanAx) {
  nanLw = 0.0; nanLv = 0.5; nanLh = 0.0; nanAx = 0.0;
  float nanS = nanUv.x - 0.5;
  float nanT = clamp(nanUv.y / 2.97, 0.001, 0.999);
  float nanA = abs(nanS / ${fmt(NAN_LEAF_ASP)});
  float nanEnvSin = sin(3.14159 * pow(nanT, mix(1.18, 1.30, fract(nanR * 3.11)))); // 包络（与 High 逐字同源）
  float nanEnv = ${fmt(0.5 / NAN_LEAF_ASP)} * pow(nanEnvSin, mix(0.70, 1.36, smoothstep(0.30, 0.92, nanT)));
  float nanRachW = 0.011 * (1.0 - 0.45 * nanT) + 0.008 * (1.0 - smoothstep(0.0, 0.07, nanT)); // 主脊（与 High 逐字同源）
  float nanEdge = max(nanRachW, nanEnv) - nanA; // 主脊 ∪ 包络（去两级窗列——koeRand 保留双参签名沿家族契约、Low 不用）
  nanAx = step(0.0, nanRachW - nanA);
  nanLv = nanT;
  return clamp(nanEdge / 0.024 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 圆锥果序卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────

/**
 * 果序卡结构核心（**viburnum/lagerstroemia 圆锥序三层同型谱 + 三差分：细圆锥 /
 * 拱垂渐变 / 果团密簇**——方案 A 平移不变全 ALU 零噪声）：横向重建 nanFSpread +
 * 三层结构 nanFStrand（主轴列 + 侧枝列梳 + 锥形包络 + 沿列果团链）。**序内竖向
 * tl = 卡锚定归一 (t−3.0)/2.95**（3a 单卡单序全跨度——viburnum 合并对账③同款；
 * 卡锚定零基位方差）。拱垂 = **droop 斜率随序位加深**（0.13 + 0.20·lv——基位
 * 侧枝近平展 → 尖位显著下垂，果重压弯的序内渐变；几何侧挂点朝向配合）。out 五
 * 通道无条件覆写（X4000 口径——深度调用以哑元接收零回读安全）。
 */
const NAN_FRUIT_STRAND = /* glsl */ `
// 横向坐标重建（方案 A）：果序卡 uv.u = 逐卡相位（序内同值，非空间坐标——花木族花卡契约），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/果序卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关；归一分母单源 = 3a FRUIT_PANICLE_CARD_W_MID）。
// 表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float nanFSpread(vec3 nanFWPos, vec3 nanFWNrm) {
  return dot(nanFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), nanFWNrm))) / ${fmt(FRUIT_PANICLE_CARD_W_MID)};
}
// 三层结构（序级三层 + 拱垂渐变 + 果团密簇）：①主轴列（一卡一序）+ 侧枝列梳（3–5 级）②细圆锥包络（reach 0.38 pow0.68）③沿列果团链（密簇 + 基段密化 + 断口参差）。全 ALU 零噪声（inline sin-hash——深度同源红线）。
float nanFStrand(float nanFS, float nanFT, float nanFPh, out float nanFBh, out vec2 nanFBp, out float nanFBRt, out float nanFSkel, out float nanFTl) {
  nanFBh = 0.0; nanFBp = vec2(1.0, 0.0); nanFBRt = 0.06; nanFSkel = 0.0; nanFTl = 0.0; // 无条件覆写基线（X4000 口径——结构外中性）
  // ① 主轴列梳：竖直主轴间距 1.08–1.22 s 单位（≈一卡一序）；逐卡相位错位（u 相位通道）
  float nanFSig = 1.08 + 0.14 * fract(nanFPh * 9.1 + 0.27);
  float nanFU = nanFS - nanFPh * 0.63;
  float nanFTc = nanFU / nanFSig;
  float nanFK = floor(nanFTc + 0.5);
  float nanFL = (nanFTc - nanFK) * nanFSig; // 距最近主轴有符号横向距离（s 单位）
  float nanFH = fract(sin(nanFK * 311.7 + 27.3 + nanFPh * 9.1) * 43758.5453); // 逐序 hash
  nanFTl = (nanFT - 3.0) / 2.95; // 序内竖向局部坐标（0 = 序基 → 1 = 序顶——卡锚定归一：3a 单卡 = 单序全跨度 v 3.0→5.95）
  float nanFAxisW = 0.020 + 0.007 * fract(nanFH * 7.17); // 主轴带宽（花序轴硬——中轴细带）
  float nanFAxis = nanFAxisW - abs(nanFL);
  // ①b 侧枝列梳：3–5 级（hash——圆锥多层位）+ 锥形分布 + 下垂斜线（侧枝自轴向外斜展下垂——lgr/viburnum 同型）
  float nanFNlv = 3.0 + floor(2.0 * fract(nanFH * 5.17));
  float nanFLvs = 1.0 / (nanFNlv + 0.62); // 级位步距（顶部轴尖裸段）
  float nanFLvj = floor(nanFTl / nanFLvs + 0.40);
  float nanFLvc = (nanFLvj + 0.40) * nanFLvs; // 最近级位 tl
  float nanFLvh = fract(sin((nanFK * 7.0 + nanFLvj) * 311.7 + nanFPh * 5.3) * 43758.5453); // 逐级 hash
  float nanFReach = 0.38 * pow(max(0.0, 1.0 - nanFLvc), 0.68) * (0.86 + 0.24 * fract(nanFLvh * 5.11)); // ②细圆锥包络（reach 0.38 < viburnum 0.42 / pow0.68 陡于 0.50——果序 20–35cm 细长锥读向；逐级参差 ±）
  float nanFDroop = 0.13 + 0.20 * nanFLvc + 0.06 * fract(nanFLvh * 7.31); // ③拱垂渐变（droop 斜率随序位加深——基位近平展 → 尖位显著下垂：果重压弯的序内渐变，P1/P4 双帧读向；vs viburnum 平直 droop）
  float nanFLatD = abs(nanFTl - nanFLvc + nanFDroop * abs(nanFL)) * ${fmt(NAN_FRUIT_ASP)}; // 距侧枝斜线（s 单位——ASP t→s 折算）
  float nanFLatHalf = 0.020 + 0.008 * fract(nanFLvh * 9.13); // 侧枝带半宽
  float nanFLatIn = smoothstep(0.0, 0.03, nanFReach - abs(nanFL)) * step(0.08, fract(nanFLvh * 3.71)); // 包络门控 + 92% 级有侧枝（缺席 = 参差断口）
  float nanFLat = mix(-1.0, nanFLatHalf - nanFLatD, nanFLatIn);
  // ④ 沿列果团链——浆果密簇（团距基段密化 ×0.6 = 低级枝分枝密读向；团粒 0.095–0.125 果簇粒度）
  float nanFBspBase = 0.085 + 0.025 * fract(nanFLvh * 9.07);
  float nanFBsp = mix(nanFBspBase * 0.60, nanFBspBase, smoothstep(0.30, 0.55, nanFLvc)); // 团距（s 单位——基段密化）
  float nanFBk = floor(abs(nanFL) / nanFBsp + 0.5);
  float nanFBuj = (nanFBk + 0.15 + 0.7 * fract(nanFLvh * 4.17 + nanFBk)) * nanFBsp; // 团位沿枝 hash 抖动
  float nanFBhc = fract(sin((nanFK * 13.7 + nanFBk * 71.3 + nanFLvj * 7.0) + nanFPh * 9.1) * 43758.5453); // 逐团 hash（侧枝链——局部名 hc 避让 out 通道）
  float nanFBt = nanFLvc - nanFDroop * nanFBuj + (nanFBhc - 0.5) * 0.05; // 团心竖向（droop 下移同向——果团随枝下垂）
  float nanFBd = length(vec2(abs(nanFL) - nanFBuj, (nanFTl - nanFBt) * ${fmt(NAN_FRUIT_ASP)})); // 团心距（s 单位）
  float nanFBRtc = 0.095 + 0.030 * fract(nanFBhc * 5.13); // 团粒半径 0.095–0.125 s（浆果密簇粒度；局部名 Rtc 避让 out 通道）
  float nanFBIn = nanFLatIn * step(0.05, fract(nanFBhc * 3.19)) * smoothstep(0.0, 0.02, nanFReach - nanFBuj); // 枝上 + 95% 团存在 + 包络内（参差收边源）
  float nanFBlob = mix(-1.0, nanFBRtc - nanFBd, nanFBIn);
  // ④b 主轴顶链（轴端成簇读向——上段沿轴团链；止于轴尖裸段）
  float nanFAbsp = 0.16 + 0.03 * fract(nanFH * 8.13);
  float nanFAk = floor(nanFTl / nanFAbsp + 0.5);
  float nanFAh = fract(sin((nanFK * 17.3 + nanFAk * 53.1) + nanFPh * 9.1) * 43758.5453); // 逐团 hash（轴链）
  float nanFAt = (nanFAk + 0.2 + 0.6 * fract(nanFAh * 3.17)) * nanFAbsp;
  float nanFAd = length(vec2(nanFL, (nanFTl - nanFAt) * ${fmt(NAN_FRUIT_ASP)}));
  float nanFARt = 0.082 + 0.028 * fract(nanFAh * 5.13);
  float nanFAIn = smoothstep(0.10, 0.18, nanFAt) * (1.0 - smoothstep(0.84, 0.90, nanFAt)) * step(0.05, fract(nanFAh * 3.19)); // 上段门控 + 轴尖裸段封顶 + 95% 团存在
  float nanFAxisBlob = mix(-1.0, nanFARt - nanFAd, nanFAIn);
  // 结构骨架罩（序轴 + 侧枝带——序轴/果梗红调细位消费通道）+ 团级最近团归属（edge 大者为团主——链归属）
  nanFSkel = max(smoothstep(-0.004, 0.004, nanFAxis), nanFLatIn * smoothstep(-0.004, 0.004, nanFLat));
  float nanFAx = step(nanFBlob, nanFAxisBlob); // 1 = 主轴团
  nanFBh = mix(nanFBhc, nanFAh, nanFAx);
  nanFBRt = mix(nanFBRtc, nanFARt, nanFAx);
  nanFBp = mix(vec2(nanFL - sign(nanFL) * nanFBuj, (nanFTl - nanFBt) * ${fmt(NAN_FRUIT_ASP)}), vec2(nanFL, (nanFTl - nanFAt) * ${fmt(NAN_FRUIT_ASP)}), nanFAx); // 团内坐标（s 单位，ASP 折算）
  return max(max(nanFAxis, nanFLat), max(nanFBlob, nanFAxisBlob)); // 合成 edge（坡宽 0.03 序缘级——果卡同档）
}
`;

/**
 * 果序覆盖率（High 全形）：alpha = 序级三层结构（单一来源核心 nanFStrand）；
 * **红点层 = 果粒格色层**（M8 亚像素零承诺——果级统计表达可见性不承诺，osmanthus
 * 白点层同法对位；**不影响 alpha**：果级真实裁切破影 pass 亚像素稳定）+ **多熟度
 * 谱**（绿黄 → 红橙 → 鲜红三段——熟度 w 红主相倾斜 + 基位微先熟 tilt）。out 双
 * 通道无条件覆写（X4000 口径）。零 facVnoise（深度同源红线）。
 */
const NAN_FRUIT_ALPHA = /* glsl */ `
float nanFruitAlpha(vec2 nanFUv, float nanFS, float nanFRand, out float nanFRip, out float nanFTin) {
  nanFRip = 0.0; nanFTin = 1.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float nanFT = nanFUv.y; // 原始域坐标（卡锚定场——v∈[3.0,5.95])
  float nanFPh = nanFUv.x; // 逐卡相位（几何冻结契约——花木族花卡契约）
  float nanFBh; vec2 nanFBp; float nanFBRt; float nanFSkel; float nanFTl;
  float nanFEdge = nanFStrand(nanFS, nanFT, nanFPh, nanFBh, nanFBp, nanFBRt, nanFSkel, nanFTl);
  // 红点层（果粒格——色层）：格距 0.062 s（果径 5–8mm + 梗隙映射〔归一依赖 FRUIT_PANICLE_CARD_W_MID——3a 值落位对账〕）+ 团内门控 + 92% 格有果（8% 留白——序内透隙）
  float nanFBs = 0.062;
  float nanFBx = floor(nanFS / nanFBs + 0.5) * nanFBs;
  float nanFBy = floor(nanFT / nanFBs + 0.5) * nanFBs;
  float nanFDh; vec2 nanFDp; float nanFDRt; float nanFDSk; float nanFDTl; // 哑元 out 参（callee 无条件覆写 + 果粒路径零回读）
  vec4 nanFChc = vec4(nanFStrand(nanFBx, nanFBy, nanFPh, nanFDh, nanFDp, nanFDRt, nanFDSk, nanFDTl), 0.0, 0.0, 0.0); // 格点链场（x = edge）
  vec2 nanFBp2 = vec2(nanFS - nanFBx, (nanFT - nanFBy) * ${fmt(NAN_FRUIT_ASP)}); // 果内坐标（各向同性折算）
  float nanFD2 = length(nanFBp2);
  float nanFBh2 = fract(sin((nanFBx * 127.1 + nanFBy * 311.7) + nanFPh * 9.1) * 43758.5453); // 逐果 hash（u 相位变奏——每卡果排布差异）
  float nanFIn = step(0.0, nanFChc.x) * step(0.08, fract(nanFBh2 * 3.17)); // 团内且 ~92% 格有果
  // 多熟度谱（P3 双读绿黄→红橙→鲜红并存 + ANCHORS.fruit 鲜红主锚 + 稀橙红端）：hash 红倾斜 1.25（红主相 w≥0.62 占比 >45%）+ 基位微先熟 tilt（熟度比例 Unknown——统计记档）
  nanFRip = nanFIn * clamp(1.25 * fract(nanFBh2 * 4.71) + (0.5 - nanFTl) * 0.20 + 0.08, 0.0, 1.0);
  nanFTin = (mix(0.84, 1.0, 1.0 - smoothstep(0.020, 0.048, nanFD2)) - 0.10 * step(0.055, nanFD2)) * nanFIn + (1.0 - nanFIn); // 果粒球面读向（心亮缘暗弱档）+ 结构外中性 1.0
  return clamp(nanFEdge / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（序缘级——koe/yedoensis/viburnum 果花卡同档）
}
`;

/**
 * 果序覆盖率（Mid/Low 简版）：alpha 核心（三层结构）与 High 逐字同源
 * （nanFStrand 单一来源）；红点层随档去（中距果级亚像素——序级细圆锥剪影 = 中距
 * 身份），色通道降为团级熟度统计（弱层）。深度材质按档取用本版（影 texel ~16cm
 * 下果级不可辨——影 pass 不吃果级账）。
 */
const NAN_FRUIT_ALPHA_SIMPLE = /* glsl */ `
float nanFruitAlpha(vec2 nanFUv, float nanFS, float nanFRand, out float nanFRip, out float nanFTin) {
  nanFRip = 0.0; nanFTin = 1.0;
  float nanFT = nanFUv.y;
  float nanFPh = nanFUv.x;
  float nanFBh; vec2 nanFBp; float nanFBRt; float nanFSkel; float nanFTl;
  float nanFEdge = nanFStrand(nanFS, nanFT, nanFPh, nanFBh, nanFBp, nanFBRt, nanFSkel, nanFTl);
  // 团级色通道（红点层随档去——中距身份 = 序级细圆锥剪影 + 团级熟度统计带）
  float nanFHb2 = fract(nanFT * 12.7 + nanFS * 7.9 + nanFPh * 9.1); // 团位近似 hash（轻量——色统计不承形）
  float nanFIn2 = step(0.0, nanFEdge);
  nanFRip = nanFIn2 * clamp(1.25 * fract(nanFHb2 * 4.71) + (0.5 - nanFTl) * 0.20 + 0.08, 0.0, 1.0); // 团级熟度统计（弱层——红主相倾斜保留）
  return clamp(nanFEdge / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 复叶整叶卡 SDF
 * 裁切（档内同步：High = 三回全形 / Mid = 羽片带版 / Low = 包络主脊版）/ v∈[3.0,
 * 6.0) 果序卡 SIMPLE alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫
 * 双保险——platanus 恒等 attribute 先例）。**不随 preset 分叉**（两卡共享深度链
 * ——default 几何下果域分支 = 无害死码，Runtime 跨卡共享一份，koe「深度色无关」
 * 先例同款；autumn 键控 = 纯色场——叶 SDF alpha 跨 preset 逐字恒同）。单返回形态
 * + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 = 守卫方向：未初始化读绝不
 * < alphaTest 误裁影几何）。
 */
const NAN_DEPTH_ALPHA = /* glsl */ `
float nanDepthAlpha(vec2 nanUv, float nanRand) {
  float nanD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (nanUv.y < 3.0) {
    float nanDLw = 0.0; float nanDLv = 0.5; float nanDLh = 0.0; float nanDAx = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    nanD = mix(1.0, nanLeafAlpha(vec2(nanUv.x, nanUv.y), nanRand, nanDLw, nanDLv, nanDLh, nanDAx), step(0.0001, nanRand)); // 复叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (nanUv.y < 6.0) {
    float nanDRip = 0.0; float nanDTin = 1.0; // 哑元 out 参（色通道哑元——影 pass 不吃果级账）
    nanD = mix(1.0, nanFruitAlpha(vec2(nanUv.x, nanUv.y), nanFSpread(vTreePos, vCardNrm), nanRand, nanDRip, nanDTin), step(0.0001, nanRand)); // 果序卡裁切（SIMPLE 三档同体）
  }
  return nanD;
}
`;

// ── 叶域体（default/autumn 两卡共享骨架——SDF 结构同源，色头按 preset 分叉）────────

/** 复叶卡头·default（<map_fragment> 后注入；u = 卡内横向坐标 / v 归一 v/2.97——冻结
 *  uv 契约消费；SDF 两卡同源——default 深绿直接赋值） */
const NAN_LEAF_HEAD_DEFAULT = /* glsl */ `
// nandina:leaf —— 三回羽叶整叶卡 SDF 裁切 + 深绿基色 + 主脊红调细位（复叶卡域 u 卡内横向坐标 + v/2.97 归一——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand；两卡 SDF 同源）
float nanLw; float nanLv; float nanLh; float nanAx;
float nanAlpha = nanLeafAlpha(vUv, vLeafRand, nanLw, nanLv, nanLh, nanAx);
diffuseColor.a = nanAlpha;
nanCardAlpha = nanAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 常绿深绿基（绝对赋值；「上面深绿色」FRPS 主锚 + 蓝绿 undertone 内置——全幅蓝绿调经色相变奏冷端弱混相）
`;

/** 复叶卡头·autumn（同 SDF + **键控场**：卡级/小叶级 hash 变奏混合键控——绿→红紫域） */
const NAN_LEAF_HEAD_AUTUMN = /* glsl */ `
// nandina:leaf:autumn —— 三回羽叶整叶卡 SDF 裁切（与 default 逐字同源）+ 秋冬红叶键控场（P3 约半树典型档——卡级键 + 小叶级变奏混合）
float nanLw; float nanLv; float nanLh; float nanAx;
float nanAlpha = nanLeafAlpha(vUv, vLeafRand, nanLw, nanLv, nanLh, nanAx);
diffuseColor.a = nanAlpha;
nanCardAlpha = nanAlpha;
nanKeyCard = clamp(1.30 * fract(vLeafRand * 3.717 + 0.19) - 0.15, 0.0, 1.0); // 卡级键（aLeafRand 单源——红占比恰约半：key≥0.5 卡占比 50%；~12% 全红卡 + ~12% 全绿卡 + 76% 中间调带——「not dependable」变幅的典型档统计承重）
float nanKey = clamp(nanKeyCard + (nanLh - 0.5) * 0.50, 0.0, 1.0); // 小叶级变奏 ±0.25（逐小叶 hash——同卡内小叶独立转色 = 红绿斑驳）
diffuseColor.rgb = mix(${v3(leafLinear)}, ${v3(autumnLinear)}, nanKey); // 绿 ↔ 红紫域键控（「冬季变红色」直句 + purple-red 典型档——紫调 undertone 内置于锚）
`;

/** 主脊红调细位（两卡共享——叶轴/柄基红调新生组织谱系弱档：幼枝红双源 + 新叶红同向） */
const NAN_LEAF_AXIS = /* glsl */ `
diffuseColor.rgb = mix(diffuseColor.rgb, ${v3(twigLinear)} * vec3(1.02, 0.96, 0.94), nanAx * 0.30); // 主脊/叶轴红调细位（「petioles swollen at base」结构位 + 红调新生组织谱系——弱档罩）
`;

/** 逐小叶变奏（SDF 逐槽 hash：色相两端冷蓝绿↔暖黄绿 ≤8%——**蓝绿调 undertone 弱
 *  混相消费**〔NC State bluish-green 张力端——冷端 (0.95,1.00,1.07) 蓝绿向〕+
 *  明度 ±5%） */
const NAN_LEAF_VAR = /* glsl */ `
float nanHueT = 0.5 + (fract(nanLh * 6.517 + 0.29) - 0.5);
vec3 nanHue = mix(vec3(0.95, 1.00, 1.07), vec3(1.05, 1.03, 0.92), nanHueT); // 冷端蓝绿向（bluish-green 端弱混相——非全幅键控，Spec Unknown ⑨分置）
float nanLuma = 0.98 + (fract(nanLh * 4.417 + 0.43) - 0.5) * 0.10;
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.24m ≈
 *  丛幅 1/4–1/5 疏朗丛缩频〔1.4m 档〕；采样偏移与先例去相关） */
const NAN_LEAF_CLUMP = /* glsl */ `
nanClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 4.2 + vec2(37.7, 53.1));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.40m 工程占位锚——首过渡
 *  ts 0.42 高位「上部叶冠 + 下部裸茎」二段剪影的密度场侧；1.4m 锚等比；3c 实测
 *  同步轮回调位） */
const NAN_LEAF_SHADE = /* glsl */ `
float nanShade = clamp((vTreePos.y - 0.40) / 0.75, 0.0, 1.0); // 丛冠基 ≈0.40m 工程占位（首过渡 0.42×1.40m ≈0.59m 高位叶冠下界——裸茎带读向）；带宽 0.75 ≈ 丛高主体带（1.4m 档）；3c 未出实测占位保留，同步轮回调位见模块头
`;

/** High 专属：小叶中脉（FOC 属级 "venation pinnate"——**叶背叶脉隆起**〔FRPS
 *  「背面叶脉隆起」直句〕：背面权重 0.30 > 正面 0.16 的**权重反置读向**——两面
 *  固有色差零编造〔无「淡绿」直句，absence 锁〕）。纯 ALU。 */
const NAN_LEAF_VEIN = /* glsl */ `
float nanVeinMid = 1.0 - smoothstep(0.030, 0.14, nanLw); // 小叶中脉带（lw = 小叶槽横向归一——槽心 0 平顶带）
float nanVeinW = mix(0.16, 0.30, 1.0 - float(gl_FrontFacing)); // 背面叶脉隆起——背面权重高（隆起脊背可读；正面弱档）
`;

/** High 专属：合成（叶团乘子 + 小叶中脉调制——背面权重反置） */
const NAN_LEAF_MUL_HIGH = /* glsl */ `
vec3 nanMul = nanHue * nanLuma * (0.80 + 0.20 * nanShade) * (0.94 + 0.12 * nanClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
nanMul = mix(nanMul, nanMul * vec3(1.36, 1.24, 1.04), nanVeinMid * nanVeinW); // 小叶中脉隆起亮带（叶背 0.30 / 叶面 0.16——两面读向差分）
diffuseColor.rgb *= nanMul;
`;

/** Mid/Low：合成（去叶团/中脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均；
 *  **无两面固有色差 tint**——叶背读向归中脉权重反置（High）与糙度差） */
const NAN_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 nanMul = nanHue * nanLuma * (0.80 + 0.20 * nanShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= nanMul;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。**0.24 薄革质独立值**（值域链：革质厚叶带 0.205–0.22 < nandina
 *  0.24 < 纸质 0.32——「薄革质/weakly leathery」介于革质与纸质间）+ 深绿透光色。 */
const NAN_TRANSLUCENCY_LEAF = /* glsl */ `
// nandina:canopy —— 背光透射（0.24 薄革质——介于革质厚叶带与纸质间的独立值；深绿透光）
#if NUM_DIR_LIGHTS > 0
  float nanBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float nanTransVar = 0.55 + 0.45 * fract(vLeafRand * 8.317 + 0.41); // 逐卡透光强度变奏
  outgoingLight += vec3(0.50, 0.86, 0.34) * directionalLights[0].color * pow(nanBackF, 3.0) * nanTransVar * nanCardAlpha * 0.24;
#endif
`;

/** autumn 版透射（v < 3.0 复叶卡域 only + **透射色随卡键控混相**——红叶透光红端
 *  读向；果序卡域零透射：浆果不透明） */
const NAN_TRANSLUCENCY_AUTUMN = /* glsl */ `
// nandina:canopy:autumn —— 背光透射（域门控 v < 3.0：复叶卡 0.24 薄革质 + 键控透射色〔绿透光 ↔ 红透光〕/ 果序卡零透射——浆果不透明差分）
#if NUM_DIR_LIGHTS > 0
  float nanBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float nanTransVar = 0.55 + 0.45 * fract(vLeafRand * 8.317 + 0.41);
  if (vUv.y < 3.0) {
    outgoingLight += mix(vec3(0.50, 0.86, 0.34), vec3(0.82, 0.32, 0.22), nanKeyCard) * directionalLights[0].color * pow(nanBackF, 3.0) * nanTransVar * nanCardAlpha * 0.24;
  }
#endif
`;

// ── 果域体（autumn 卡专属段）────────────────────────────────────────────────────

/** 果域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 nanFruitAlpha 变体） */
const NAN_FRUIT_HEAD = /* glsl */ `
// nandina:fruit —— 圆锥果序卡 SDF 裁切（方案 A 平移不变——v∈[3.0,5.95] 果序域，冻结 v 契约消费；u = 逐卡相位·花木族花卡契约）
float nanFRip; float nanFTin;
float nanFAlpha = nanFruitAlpha(vUv, nanFSpread(vTreePos, vCardNrm), vLeafRand, nanFRip, nanFTin);
diffuseColor.a = nanFAlpha;
nanCardAlpha = nanFAlpha; // 跨 include 域变量（透光消费——果域零透射，哑值恒 1 亦无害）
`;

/** 果域色合成（**多熟度谱三段** 绿黄 → 红橙 → 鲜红 + 果粒球面读向 → 序轴红调细位
 *  ——三档同体；色锚常量 = NANDINA_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对赋值） */
const NAN_FRUIT_COLOR = /* glsl */ `
// 多熟度谱（P3 双读「多熟度绿黄→红橙 + 鲜红并存」+「熟时鲜红色，稀橙红色」主锚——三段统计谱：绿黄未熟端 → 红橙转色端 → 鲜红 fruit 主锚端）
vec3 nanFCol = mix(mix(vec3(0.58, 0.60, 0.26), vec3(0.92, 0.38, 0.16), smoothstep(0.30, 0.62, nanFRip)), ${v3(fruitLinear)}, smoothstep(0.62, 0.88, nanFRip));
nanFCol *= vec3(nanFTin); // 果粒球面读向（心亮缘暗弱档——High；Mid/Low 恒 1.0 中性）
float nanFRh; vec2 nanFRp; float nanFRr; float nanFSkel; float nanFRt2;
nanFStrand(nanFSpread(vTreePos, vCardNrm), vUv.y, vUv.x, nanFRh, nanFRp, nanFRr, nanFSkel, nanFRt2); // 序轴/侧枝带细位（第二次场求值取 skel 通道——viburnum 花梗同法）
nanFCol = mix(nanFCol, nanFCol * vec3(0.96, 0.62, 0.58), nanFSkel * 0.45); // 序轴/果梗红调细位（幼枝红双源 + 新生组织红调谱系同向——弱档罩）
diffuseColor.rgb = nanFCol;
`;

// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第四例的工程处理：
 *  皮孔/剥落全源零句（Unknown）+ 下部落叶叶基不建〔裁定 7 记档〕；Low 保留面的
 *  唯一采样） */
const NAN_BARK_TONE = /* glsl */ `
float nanTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(77.3, 41.9)); // 平滑低纹理微变 ±4%（光滑无毛 FRPS——零皮孔零横纹零剥落零微棱）
`;

/** 枝龄 v 域门控（三档共用——euonymus 首例法第四消费者：**两段谱系红↔灰**——
 *  「幼枝常为红色，老后呈灰色」FRPS 直句〔幼枝红双源 + 老干灰单源〕；冻结编码：
 *  皮管 v∈[6,7)，v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕——3a 枝龄映射契约；阈值
 *  6.42/6.58 中带过渡同 euonymus 法） */
const NAN_BARK_AGE = /* glsl */ `
float nanTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老干灰 ↔ v∈[6.5,7.0) 幼枝红；3a 冻结编码 ageNorm）
`;

/** High：合成（枝龄色分置 + 平滑微变 + 基部弱暗化） */
const NAN_BARK_MUL = /* glsl */ `
vec3 nanBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, nanTwigG); // 枝龄色分置（GLSL 绝对赋色——v 域门控：老干灰 ↔ 幼枝红；色锚单源 import）
nanBarkMul *= vec3(0.96 + 0.08 * nanTone); // 平滑低纹理微变 ±4%
nanBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.10, 0.85, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.10–0.85m 带——1.4m 锚等比，cane 裸茎可见度高，低调弱档）
diffuseColor.rgb *= nanBarkMul;
`;

/** Mid：合成（枝龄分置 + 平滑微变——基部暗化随档去；中距身份 = 枝龄色分置） */
const NAN_BARK_MUL_MID = /* glsl */ `
vec3 nanBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, nanTwigG);
nanBarkMul *= vec3(0.96 + 0.08 * nanTone);
diffuseColor.rgb *= nanBarkMul;
`;

/** Low：合成（枝龄分置三档保留——远距剪影项「冠缘红细枝 vs 灰干」；色调均值化，零噪声采样） */
const NAN_BARK_MUL_LOW = /* glsl */ `
vec3 nanBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, nanTwigG); // 色调均值化（±4% 微变远距不可辨；枝龄分置 = 结构剪影项三档保留）
diffuseColor.rgb *= nanBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（复叶整叶卡 + 圆锥果序卡双域 v 路由——**复叶整叶卡族内首例 + 果卡线
 * 开线首例**）。preset 双路由（冻结接口）：缺省/'default'/未知 id = default 常绿
 * 深绿疏朗丛长季身份卡（**叶域 only——果域分支不编译，program 更瘦**）；
 * 'autumn' = 秋冬红叶+红果同窗卡（**双域全配方**：v∈[0,2.97] 复叶卡〔SDF 与
 * default 逐字同源 + **键控场注入——观叶季相首例**〕+ v∈[3.0,5.95] 圆锥果序卡
 * 〔序级三层 alpha + 红点层 + 多熟度谱 + 序轴红调细位〕）。level 分档（缺省
 * 'high'）：Mid = 叶 SDF 羽片带版（**去三回细化——小叶槽窗/scallop/羽轴细线；
 * 中距身份 = 羽状平展伞形层叠**）+ 去脉/叶团（**透射 High/Mid 保留**——逆光绿丛
 * 中距读向）+ 果域 SIMPLE（红点层随档去）；Low = 包络主脊版 + 去透射，片元零
 * 噪声。风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致；快颤两档经 uv.y
 * 域 3.0 阈值卡种路由）。
 * 底参：autumn 基色 NANDINA_AUTUMN_CARD_COLOR 红紫端（记账位——GLSL 域内键控
 * mix 绝对赋值）/ default NANDINA_LEAF_CARD_COLOR 深绿 / m 0 / r **0.46 薄革质档**
 * （「薄革质/weakly leathery」双志书 + NC State "Glossy Leathery Smooth"——
 * euonymus 0.46 邻位同值独立记档〔革质光亮带 0.44–0.48 链位已满〕；果域 0.40
 * 浆果蜡质微泽经 roughnessmap 注入域覆写）/ DoubleSide（卡面双面可见——**两面
 * 固有色同值**：叶背读向 = 中脉权重反置 + 糙度差，无淡绿 tint 编造）/ alphaTest
 * 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createNandinaCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: NandinaMaterialPresetId = preset === 'autumn' ? 'autumn' : 'default';
  const isAutumn = presetId === 'autumn';
  const material = new THREE.MeshStandardMaterial({
    color: isAutumn ? NANDINA_AUTUMN_CARD_COLOR : NANDINA_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内键控/直接赋值；色锚 = profile 冻结表单源）
    metalness: 0,
    roughness: 0.46, // 薄革质档（weakly leathery + Glossy Leathery Smooth——革质光亮带内邻位同值记档；果域 0.40 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'low' ? NAN_LEAF_SDF_LOW : level === 'mid' ? NAN_LEAF_SDF_MID : NAN_LEAF_SDF; // SDF 三变体（三回全形 / 羽片带 / 包络主脊）
  const fruitAlpha = level === 'high' ? NAN_FRUIT_ALPHA : NAN_FRUIT_ALPHA_SIMPLE; // 红点层只在近景 High
  const leafHead = isAutumn ? NAN_LEAF_HEAD_AUTUMN : NAN_LEAF_HEAD_DEFAULT;
  const leafBody = level === 'high'
    ? leafHead + NAN_LEAF_AXIS + NAN_LEAF_VAR + NAN_LEAF_CLUMP + NAN_LEAF_SHADE + NAN_LEAF_VEIN + NAN_LEAF_MUL_HIGH
    : leafHead + NAN_LEAF_AXIS + NAN_LEAF_VAR + NAN_LEAF_SHADE + NAN_LEAF_MUL_SIMPLE; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽；nanKeyCard autumn 键控透射色消费）
  const domainVars = 'float nanCardAlpha = 1.0; float nanClumpR = 0.5; float nanKeyCard = 0.0; // 透光 alpha / 叶团 / 键控卡级键（跨 include 域变量——域分支外预声明）\n';
  const body = isAutumn
    ? /* glsl */ `
// nandina:canopy:autumn —— 双域 v 路由（果序卡域 v∈[3.0,5.95] + 复叶卡域 v∈[0,2.97]——冻结 v 契约消费；秋冬红叶+红果同窗〔P3 直证〕；两卡种 uv 契约分立：复叶卡 u = 卡内空间坐标〔014.1 修复轮族规范——复叶结构未触发方案 A 记档〕/ 果序卡 u = 逐卡相位 + 方案 A 横向重建〔花木族契约〕）
${domainVars}if (vUv.y >= 3.0) {
${NAN_FRUIT_HEAD}${NAN_FRUIT_COLOR}
} else {
${leafBody}
}`
    : /* glsl */ `
// nandina:canopy —— 复叶整叶卡 only（default 常绿深绿疏朗丛长季身份卡——果域分支不编译；u = 卡内横向坐标 + v/2.97 归一——冻结 uv 契约消费；hash 源 aLeafRand）
${domainVars}${leafBody}`;
  const roughness = isAutumn
    ? (level === 'high'
      ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.40; // 浆果蜡质微泽（鲜红浆果光亮——花瓣微泽谱位低两档独立值）
} else {
  roughnessFactor = clamp(0.46 + (nanClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0); // 叶域：叶团糙度 + 背面微糙 +0.06（叶脉隆起脊背——弱档记档，两面固有色同值）
}`
      : `if (vUv.y >= 3.0) {
  roughnessFactor = 0.40; // 浆果蜡质微泽（Mid/Low 果域）
} else {
  roughnessFactor = clamp(0.46 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0); // Mid/Low 叶域（叶团项随段去——两面糙度差保留）
}`)
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.46 + (nanClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0); // 叶团糙度 + 背面微糙 +0.06（叶脉隆起脊背——两面固有色同值）'
      : 'roughnessFactor = clamp(0.46 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0); // Mid/Low 叶域（叶团项随段去——两面糙度差保留）');
  const transl = isAutumn ? NAN_TRANSLUCENCY_AUTUMN : NAN_TRANSLUCENCY_LEAF;
  // 顶点/片元声明段预拼装（isAutumn 分支——果域 varying/函数不进 default 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isAutumn ? 'varying vec3 vCardNrm; // 果域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isAutumn ? 'vCardNrm = normal;\n' : '';
  const fruitFuncs = isAutumn ? `${NAN_FRUIT_STRAND}\n${fruitAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${NAN_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/果卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${NAN_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${leafSdf}
${fruitFuncs}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${body}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
${roughness}`,
    );
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入（autumn 果域零透射——域门控）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `nandina:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第四例维持 + 前提反转记档**（裁定 7——cane 型
 * 疏朗丛皮面可见度高〔「叶幕密生皮面可见度低」前提本种反转：族内若开皮线本种与
 * viburnum 并列首位候选记档〕；仍按「平滑低纹理 + 色分置」工程处理不立号）。
 * **枝龄 v 域门控色分置（euonymus 首例法第四消费者）**：v∈[6.0,6.5) 老干灰
 * 0x8c8a84 ↔ v∈[6.5,7.0) 幼枝红 0x9c4a42（**两段谱系红↔灰——「幼枝常为红色，
 * 老后呈灰色」FRPS 直句**；色端 = ANCHORS.oldStem/twig 单源 import——profile
 * stemMaterial 承载；3a 枝龄映射 v = 6.0 + ageNorm·0.97）+ 平滑微变 ±4% + 基部
 * 弱暗化（High 低调弱档——1.4m 锚等比带 0.10–0.85m）。**皮孔/剥落/微四棱不做**
 * （全源零句 Unknown——absence 锁；下部落叶叶基〔Bean's 单源〕不建记档）；苔藓/
 * 地衣不做。level 分档（缺省 'high'）：Mid 去基部暗化（枝龄分置保留——中距
 * 身份）；Low 色调均值化 + 枝龄分置保留（远距剪影项），零噪声采样。风动 = 整丛
 * 缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**枝干不随 preset（两卡
 * 同渲枝干——几何级分源归 3a，皮面跨卡恒等）**；无 roughness 注入（除底参外无
 * 光泽档主张——光滑直句由底参 0.64 承载）。
 * 底参：oldStem 老干灰 #8c8a84（记账位——GLSL 域内枝龄分置绝对赋色；profile 单
 * 源）/ m 0 / r 0.64 微亮平滑（「光滑无毛」直句——微亮于 Unknown 档 0.66 记档）/
 * FrontSide（皮管闭合实体——无裁切无 alphaTest）。
 */
export function createNandinaBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: NANDINA_OLD_STEM_COLOR, // 老干灰（记账位——GLSL 枝龄分置绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.64, // 微亮平滑（「光滑无毛」FRPS + cane 光滑——微亮于 Unknown 档 0.66）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? NAN_BARK_AGE + NAN_BARK_MUL_LOW // Low：零噪声采样（枝龄分置保留）
    : level === 'mid'
      ? NAN_BARK_TONE + NAN_BARK_AGE + NAN_BARK_MUL_MID
      : NAN_BARK_TONE + NAN_BARK_AGE + NAN_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${NAN_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${NAN_WIND}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
${body}`,
    );
  };
  material.customProgramCacheKey = () => `nandina:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：nanDepthAlpha 三路域路由（**v<3.0
 * 复叶整叶卡 SDF〔档内同步：High = 三回全形 / Mid = 羽片带版 / Low = 包络主脊版〕/
 * v∈[3.0,6.0) 果序卡 SIMPLE alpha / v ≥ 6.0 皮组实心**——域 + rand 双守卫）+
 * alphaTest 0.5。**深度片元不挂噪声库**——SDF 字符串零 facVnoise 引入（inline
 * sin-hash ALU；引入即深度编译暴雷——保护性约束）。果域横向坐标重建与表面同式
 * 同名（vTreePos = position〔depth 无风动〕/ vCardNrm = 原始 normal——Color/
 * Depth 裁切语义一致）。皮组守卫：rand ≡ 0 → step(0.0001) mix 实心 + v≥6.0 域
 * 守卫（platanus 恒等 attribute 实心守卫先例）。**不随 preset 分叉**（两卡共享
 * 深度链——default 几何下果域分支 = 无害死码；**autumn 键控 = 纯色场，叶 SDF
 * alpha 跨 preset 逐字恒同**；Runtime 跨卡共享一份，koe「深度色无关」先例同款）。
 * 风动位移不进 depth pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主
 * 材质 DoubleSide 覆写为双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材
 * 料 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createNandinaCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（双卡种 + 皮组域路由）
  const leafSdf = level === 'low' ? NAN_LEAF_SDF_LOW : level === 'mid' ? NAN_LEAF_SDF_MID : NAN_LEAF_SDF; // 档内与表面一致（三回全形 / 羽片带 / 包络主脊）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 皮组实心守卫双职（与表面同名同值——SDF 单一来源前提）
varying vec3 vTreePos; // 果域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——果序 SDF 单一来源前提）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position;
vCardNrm = normal;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
varying vec3 vCardNrm;
${leafSdf}
${NAN_FRUIT_STRAND}
${NAN_FRUIT_ALPHA_SIMPLE}
${NAN_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = nanDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 复叶 SDF / v∈[3,6) 果序 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `nandina:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface NandinaMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildNandinaMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 双路由（default/autumn——叶 SDF 结构同源，键控场/果域路由切换）；bark 无
 * preset 参（枝干不随卡——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随
 * preset 分叉（两卡共享深度链——default 几何下果域分支 = 无害死码）。每次调用
 * 三件全部 new（D17 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；
 * level 缺省 'high'。
 */
export function buildNandinaMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): NandinaMaterialsBundle {
  return {
    bark: createNandinaBarkMaterial(level),
    canopy: createNandinaCanopyMaterial(level, preset),
    canopyDepth: createNandinaCanopyDepthMaterial(level),
  };
}
