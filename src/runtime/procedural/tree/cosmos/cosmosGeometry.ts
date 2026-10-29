/**
 * runtime/procedural/tree/cosmos/cosmosGeometry —— 秋英（中文泛称主档
 * 「波斯菊」*Cosmos bipinnatus* Cav.，菊科 Asteraceae 秋英属——**族内同科
 * 第二成员**〔coreopsis 015.8 开科后第二位，项目科清单零新增〕）CPU 几何
 * 生成器（T015.9 Step 3a，**地被/草本族第九成员——轻轨常轨第七例（D46：
 * herb Baseline 015.1h + herbFamilyHarness 就位消费）+ HerbShapeProfile
 * 转正定稿后纯消费第七例**（23 字段纯消费零结构改动；若现字段缺口即停手
 * 报主代理走 D31.2，不静默改契约）。**五谱位承重**：①**头状双域卡第十七式
 * 第二消费者**（coreopsis 单卡三域整卡承接 + 色轴三调 population / 舌片端
 * 部平截钝齿 / 盘心黄亮端三差分——朵级真比例第十二例）②**茎生体第二成员**
 * （fanCount 0 零值谱位第二例〔hyl 后〕+ **scapeClosesAtAlt 例外行第二例**
 * ——茎管 = 株型骨架非花器不可关，hyl 同构；**双层管语义差分**：主茎骨架管
 * ∥ 分枝生殖管〔分枝管随花序层关——vs hyl 单层茎管〕）③**多茎分枝株型**
 * （多茎从基 4 + 每茎上部分枝 1 枝端一头——**族内分枝管第二消费**〔hem 侧枝
 * 管 18 支先例后 herb 契约 branchCount > 0 第二例〕+ 头数公式 scapeCount ×
 * (1 + branch) = 8 ⊂ S1 每株 6-8 头带上沿）④**二回羽裂梳齿透空叶族内裂叶
 * 首例**（整叶轮廓 SDF + 羽裂透空 alpha 梳齿条带归 3b——几何侧 = 整叶轮廓
 * 真比例 1:1 卡，aspect 语义重构首例）⑤**粉白 population 色轴第九位**
 * （三调 posHash 人口门——深紫红 0.30 / 玫红 0.50 / 白端 0.20，misc 穗双色
 * 门近邻扩展三档；蕾-开门 budFraction 0.25 前置——色层路由非几何二态）。
 * 方法 = iris/hemerocallis/ophiopogon/hosta/zephyranthes/hylotelephium/
 * miscanthus/coreopsis 方法直接复制（同族第九例零复制豁免面仅本模块头
 * 「秋英差分」节所列），工具面经 shared/ 层消费（D49 #4 禁逐物种复制）：
 * - cardEmit.emitCardSpatial（卡发射——**全卡种 u = 卡内横向 0–1 空间坐标**
 *   〔uPhase=false——头状花卡 = 整头器官大卡位点阵语义零 s_c 锚：卡内 SDF
 *   画整头三域（舌轮/盘心/总苞环），茎生叶 = 叶卡位点阵语义——coreopsis
 *   同判承接〕）+ emitShellCardCentered（Low 茎叶柱壳卡）；
 * - barkEmit.emitBarkDomainTube（茎管——皮域 v ∈ [6.0, 6.97] 逐管归一弧长
 *   原样消费，卡组管域锚灌木皮域同址〔D49 #4 禁改写〕）；
 * - treeGeometryMath（UP/jitter/randUnit/posHash/thinStations——分枝管
 *   站点取样消费 thinStations）。
 *
 * ── 秋英差分（vs 八先例——其余全同构复制）──────────────────────────────
 *  ① **多茎从基 + 零 rng 茎位**（裁定 2——茎生体第二成员）：fanCount 0 ⇒
 *     fan 循环零迭代零 rng（D15 空组——hyl 同构第二例）；**4 主茎自直根冠
 *     基盘圆域发射**（fanBaseRadius 消费语义沿承 = 茎基散布半径比——一年生
 *     直根多茎从基机制：**茎位零 rng 确定性规则** = rank 均布方位 + ladder
 *     四档梯度半径〔0.38/0.62/0.82/0.96 seed 依赖旋转错位——hyl 同构，直根
 *     冠多茎密聚端〕+ clumpAsymmetry × posHash 散布抖动）；主茎管 = Ø 3.6-
 *     5.5mm 中细档 radial 4 × segs 5（hyl cm 级粗茎与 coreopsis 细葶之间
 *     ——1m 级茎骨架剪影承重）× 4 茎 = **160 面**；茎高 0.90-0.96×h 域 rng
 *     （茎顶即包络顶——hyl 同型第二例）+ 细茎柔秆游走（STEM_WANDER 0.05
 *     族标准档——细茎大花头「花头摇曳」的静态微弯基础）。
 *  ② **每茎上部分枝 1 枝 + 分枝管第二消费**（裁定 2/9——hem 分枝管先例后
 *     herb 契约 branchCount > 0 第二例）：branchT [0.74]（上半部裸花区
 *     域——caulineLeafT 上界 0.70 之上 + 花序梗 6-20cm 裸段共构）；**分枝
 *     姿态 3 rng**（方位 jitter / 上伸角 organ.branchTiltDeg 55° ± 5° 抖动
 *     〔**自水平面上伸语义**——端头高 ≈ 0.74 + 0.25×sin55° ≈ 0.945×茎高
 *     的伞房状近齐顶构型，FOC corymbose 变幅的几何基〕/ 长 organ.
 *     branchLengthRatio 0.25 ± 15% 抖动）；**分枝管游走 2×segs(5) = 10
 *     draw 足额消费后按发射取样**（COSMOS_BRANCH_PARAMS 模块头纪律——全
 *     分辨率 polyline 消费 10 draw，发射侧 thinStations 取 branchSegs 2
 *     段 ⇒ radial 4 × 2 段 × 2 = **16 面/枝** × 4 = 64）+ **裸分枝 6 draw
 *     候选丢弃**（族基线分枝消费谱 3 + 2×segs + 6 的末段——分枝无茎生叶，
 *     消费恒等不因数据分支跳过〔rng 恒等 426 的结构性保证之一〕）；**分枝
 *     管 Low 不发射**（hem 侧枝管先例——短枝 Low 视距亚像素）+ **foliage
 *     分枝管随花序层关**（生殖分枝承头归花序层——模块头设计③双层管语义）。
 *  ③ **对生十字茎生叶 12/茎零 rng 方位**（裁定 2/3——hyl 同型第二例）：
 *     caulineLeafT 成对等值 12 元（6 节对 0.05-0.70 + 节距下密上疏 0.09/
 *     0.11/0.13/0.14/0.18 递增——羽裂大叶疏朗透空读向 S3）；每对两叶 ±180°
 *     对生、节间基方位 ±90° 十字交替（pair k 基方位 = 茎方位 + k×90°——零
 *     rng 确定性方位规则）；每叶 6 rng 抖动（hyl 全 draw 谱：宽域/长宽比域/
 *     方位偏移/俯仰/滚转/微尺度〔第 6 draw 双职能——原始值即 aLeafRand 宿主、
 *     微尺度同值派生零额外消费〕）；**真比例整叶轮廓卡 1:1**（aspect 1.5-
 *     3.5 = 整叶轮廓比——cosmos 语义重构首例；横幅 leafWidthRatio 域涌现
 *     3.2-5.8cm ⊂ NCS 轮廓横幅 2.5-7.6 中段；叶长 = 横幅 × aspect 涌现
 *     ⊂ FOC 整叶长 6-11 中段——羽裂透空梳齿/三角-卵形轮廓归 3b SDF 内部）
 *     ；**上部叶渐小 upperLeafScale 0.60**（t 线性插值 1.0 → 0.60 确定性
 *     零 rng——茎上部叶简化 Unknown 的保守工程承载〔主承载归 caulineLeafT
 *     上界压缩 0.70〕）。
 *  ④ **头状花卡 2/茎 = 顶生 + 分枝端**（裁定 1——第十七式第二消费者）：
 *     着花公式 headsPerStem 2（顶生 1 + 分枝端 1——branchCount 1 承载；
 *     头数 4 × 2 = 8 ⊂ S1 每株 6-8 头带上沿精确落位）；**花卡位零 rng**：
 *     顶生头 = 主茎顶 t 1.0 确定性直挂、分枝端头 = 分枝姿态涌现端点派生
 *     （misc 秆顶序 + hyl 花位先例同构）；**每头 2 rng**（花径域 1〔0.040-
 *     0.055 ⊂ 志书 3-6 典型段 4-5——朵级真比例第十二例〕+ 舌轮方位相位 1
 *     〔cos8θ 八瓣场随卡框旋转——整数瓣场第二例消费〕）；**卡位姿 = 平面
 *     billboarding 卡 + 微外倾**（仰角域 20-45° 自铅垂 posHash 确定性——
 *     「平展一轮 saucer-shaped」S1/S2 双问的舌片平面语义，coreopsis 同判
 *     承接 + 卡心上抬 HEAD_CENTER_LIFT 0.45×卡宽）；**卡尺寸 = 整头真比例
 *     公式导出**：卡宽 = 花径 × 1.30（HEAD_CARD_W_GAIN billboard 余量
 *     ——coreopsis 1.30 整头变径链同值承接；方卡 = 宽长同比 ⇒ 归一卡内
 *     坐标各向同性，3b SDF 盘心 discRatio 0.20 / 舌轮 / 总苞径全比率直读）
 *     ；**蕾-开 + 三调 population 双门 = 色层路由非几何二态**（gate =
 *     posHash(花卡位, BUD_GATE_SALT + 头序偏移) 存 aLeafRand 宿主同值双
 *     消费——gate < budFraction 0.25 ⇒ 蕾态绿苞球端；开态三调 = **重映射
 *     式 tone = (gate − 0.25)/0.75 三段**〔< 0.30 rayPurple 深紫红 / <
 *     0.80 rayPink 玫红主档 / ≥ 0.80 rayWhite 白端——misc 穗双色门近邻
 *     扩展三档的 raw 直读版，3b 同式消费零几何承载〕；几何侧零读零分支
 *     ——stats.budCards / tonePurple / tonePink / toneWhite = 账目面对账
 *     计数）；卡面 SDF（舌轮 cos8θ 场 + 椭圆状倒卵宽差 + 端部平截钝齿弱
 *     表达 + 盘心点阵 40 + 总苞环 8 齿 + 蕾态绿苞球）归 3b。
 *  ⑤ **LOD 三档派生同流（档位只改发射——同 rng 流/轮廓体量颜色连续）**：
 *     High = 全结构（缺省档 **336** = 卡面 112〔茎生叶 48×2 = 96 + 花卡
 *     8×2 = 16〕+ 管面 224〔主茎 160 + 分枝 64〕——**Step 2 预估 336 逐位
 *     对齐**；管面主导构型 224/336 ≈ 67%——多茎分枝竖线群）；Mid = **茎生
 *     叶温和掩码 ordinal%4<3 保 36/48** + 花卡 16 全量〔观花资产花卡不
 *     掩码判例〕+ 分枝管 64 全量 + 主茎管 160 不降 ⇒ **Mid default 312 越
 *     Mid 下界 400 → measured-only 记档**（Step 1 裁定 6 预授权越下界端
 *     ——细裂掩码构型带：掩码后 288-336 恒 < 400，结构性低面数非密度缺陷，
 *     oph 300/hosta 396/zeph 198 先例第四型；**掩码带内收口不可行判定**
 *     〔coreopsis「双可行取掩码型」判例的对偶端：掩码只减不增 ⇒ 任何掩码
 *     档恒 < 400 全量 336——measured-only 唯一解〕；仍取 %4<3 温和掩码 =
 *     族 Mid 几何降质惯例〔存活卡 ⊂ High——八先例 Mid 全掩码端〕）；
 *     Low = **主茎 full 站点 160**（band 地板判定制——4 主茎竖线 = 远读
 *     身份轴：隔站 2 ⇒ 96 + 壳 32 = 128 < 130 族带下界违约否决 + 骨架
 *     剪影连续双否决〔zeph/oph/hyl full 站点保位同判第四例〕）+ **分枝管
 *     不发射**（hem 侧枝管 Low 不发射先例）+ per 茎交叉双竖茎叶柱壳卡
 *     4×2×2 = 16 + **粉白花面壳全量 8×2 = 16**（粉白花层远读身份轴全量
 *     不可掩码——观花资产判例；真实头状花卡位姿零重派生）⇒ **Low default
 *     192 ⊂ [130, 300] 带内**；**foliage（scapeClosesAtAlt 例外行第二例
 *     ——花序层关闭型）= 主茎管保留 + 分枝管/花卡随花序层关**：High =
 *     96 + 160 = **256** / Mid 掩码 36×2 = 72 + 160 = **232 越 Mid 下界
 *     measured-only** / Low = 160 + 叶柱壳 16 = **176 ⊂ [130, 300] 带内
 *     ——foliage Low band 第二例**（hyl 216 首例后管面保留型 foliage 的
 *     结构性落带；bandPolicy.foliage.low = band 第二例）；**管面两卡主茎
 *     恒 160**（vs hyl 恒 200 族内例外行第二例——主茎管 = 株型骨架非花器，
 *     hyl 同构；分枝管 default 64 → Low 0 / foliage 恒 0 的双层管差分）。
 *
 * ── 双卡分源 rng 消费恒等（cosmosShapeProfile 模块头设计①②③④的几何
 *    实现，模块级承诺——「花序层关闭 + 主茎管保留」例外行第二例〔hyl 后〕
 *    + 双层管语义差分〔主茎骨架管 ∥ 分枝生殖管〕）──
 *   ① 丛簇骨架（茎位/茎管环位/分枝位/茎生叶位/花卡候选）生成**全程不读
 *      preset**——两卡源逐位同流（同 seed 同骨架；foliage 主茎管组**恒在**
 *      〔花序层关闭 ≠ 茎管关闭〕+ 分枝候选足额生成后不进发射——骨架 rng
 *      流恒等以闭包计数锁）；
 *   ② **茎位零 rng 确定性规则**（rank 均布 + ladder 梯度 + clumpAsymmetry
 *      posHash 散布——差分①，hyl 同构）+ **花卡位零 rng**（顶生头 = 茎顶
 *      t 1.0 直挂 / 分枝端头 = 分枝姿态涌现派生）+ **头仰角/蕾-开门/三调
 *      population 门/盘心点阵位 posHash 零 rng**（确定性派生不进流；舌轮
 *      相位 = rng 第 2 draw 折入卡框旋转——消费进流但不读 preset/档位）；
 *   ③ preset 差异全部落在「消费后映射」：default = 茎系统 + 花序层全链保留
 *      （主茎管 + 分枝管 + 茎生叶卡 + 头状花卡 → 蕾-开二态 posHash 路由
 *      〔0.25 绿苞蕾态 / 0.75 开态三调粉紫-玫红-白人口〕+ 盘心点阵金黄层
 *      + 总苞环背衬）；foliage = **花序层关闭 + 主茎管保留**（**主茎管
 *      恒 160 ≠ 0**——scapeClosesAtAlt 例外行第二例：茎生体骨架型，hyl
 *      同构；**分枝管 = 生殖分枝承头归花序层可关——foliage 分枝管恒 0**
 *      〔本资产双层管语义：主茎骨架管 ∥ 分枝生殖管，vs hyl 单层茎管 vs
 *      coreopsis 花茎全可关的谱位差分〕；花卡候选足额生成后不进 buffer
 *      ——rng 消费恒等不破；herbFamilyHarness dualCard 断言例外行〔基线
 *      成员行 scapeClosesAtAlt false + notes〕，**花器官层 alt=0 断言资产
 *      测试侧自锁**〔本 Step：花卡 8 + 分枝管 4 foliage 恒 0 + 主茎管两卡
 *      恒 160 对账〕）；
 *   ④ 对账不变量：**default.卡面 56 = foliage.卡面（茎生叶 48）+ 花序层
 *      卡面（花卡 8）**——结构性差分账目（双卡几何互异）；**管面 default
 *      224（主茎 160 + 分枝 64）/ foliage 160（主茎管保留例外行——分枝管
 *      随花序层关）**；**蕾-开与三调门无人口门参数几何二态**（posHash 门
 *      不消费 rng 流——色层路由）；**preset 维零 profile 字段**（HerbShape
 *      Profile schema 封闭）= 双卡 rng 恒等的结构性保证。
 *
 * ── uv 契约（冻结接口 2——四域卡组：阈值 3.0/6.0/7.0 族先例同构；管域锚
 *    在 [6.0, 6.97] 灌木皮域同址〔D49 #4 禁复制禁改写〕，四域单调可分：
 *    v < 3 ⇔ fan 叶域〔**空置——fanCount 0 零值谱位第二例，hyl 先例**：域
 *    位保留零几何〕/ 3 ≤ v < 6 ⇔ 茎生叶卡 / 6 ≤ v < 7 ⇔ 茎管 / v ≥ 7 ⇔
 *    头状花卡〔后置器官域 [7.0, 9.95] 族锁定〕；3b 材质按组域门控，深度
 *    材质可纯 v 域路由〕──
 *   - fan 叶域 v ∈ [0.0, 2.97]：**空置域**（fanCount 0——D15 空组；域常量
 *     保留为族锁四域结构侧，零几何零材质消费位）；
 *   - 茎生叶域 v ∈ [3.0, 5.95]（卡根〔叶基抱茎位〕3.0 → 卡尖 5.95）：u =
 *     卡内横向 0–1 空间坐标（族级跨族契约——叶卡位点阵语义）；卡内三角-
 *     卵形整叶轮廓 / 羽裂透空 alpha 梳齿条带 / 对生十字载波归 3b SDF 内部
 *     （**aspect 语义重构首例的卡面侧**：卡宽 = 整叶轮廓横幅 / 卡长 = 整叶
 *     全长——近无柄 0-1cm 柄段不建二段）；
 *   - 茎管域 v ∈ [6.0, 6.97]（emitBarkDomainTube 原生）：茎中绿归 3b 域色
 *     （stem 键——**foliage 卡同消费的恒在葶管色键 hyl 后第二例**〔例外行：
 *     管组两卡恒在 ≠ 0〕）；
 *   - 头状花卡域 v ∈ [7.0, 9.95]：u = 卡内横向 0–1 空间坐标（**整头器官
 *     大卡位点阵语义零 s_c 锚**——SDF 在卡内画整头三域〔舌轮 cos8θ 八瓣场
 *     + 盘心点阵 + 总苞环〕，卡面微外倾——coreopsis 第十七式承接）；aLeafRand
 *     = 蕾-开 + 三调门 posHash 宿主同值双消费（gate ∈ [0,1)）；
 *   - aBend 卡内根→尖非降（头状花卡 hw ≈ 1 归茎顶/分枝端随动——3b 风动
 *     路由消费〔冻结接口 5〕——高茎大花头摆动档的卡侧锚）；aSeed = 实例级
 *     （Runtime 注入）。
 *
 * ── 拓扑预算（cosmosShapeProfile 模块头算术摘要——本模块 + Structure/
 *    Lod 分件快照锁；结构性上限 = 实测值：全结构位无存活过滤）──
 *   fan 叶卡 = fanCount 0 × fanLeafCount 0 = **0**（fan 组空——零值谱位
 *   第二例，hyl 同构 D15 空组同构）；
 *   茎系统 = scapeCount 4 茎 × [主茎管 1 + 分枝管 branchCount 1 + 茎生叶卡
 *   caulineLeafCount 12 + 花卡 headsPerStem 2] = 主茎管 4 + 分枝管 4 +
 *   茎生叶卡 48 + 花卡 8；
 *   全丛簇账目 = **卡面 56（茎生叶 48 + 花卡 8）+ 管 8（主茎 4 + 分枝 4）**；
 *   管面公式 = 主茎 scapeCount 4 × radial 4 × segs 5 × 2 = **160** + 分枝
 *   管 4 × branchRadial 4 × branchSegs 2 × 2 = **64** → **224**（管面占比
 *   224/336 ≈ 67%——coreopsis 73%/misc 60% 邻带）；
 *   **High default = 96 + 16 + 160 + 64 = 336 tri**（⊂ 草本带 High ≤ 2000
 *   ——**Step 2 预估 336 逐位对齐**；管面主导构型 224 + 两域卡面 112）；
 *   **Mid default = 36×2 + 16 + 224 = 312 越 [400, 600] 下界 measured-only**
 *   （茎生叶掩码 %4<3 保 36 + 花卡全量 + 管不降——差分⑤越下界判定记档）；
 *   **Low default = 160 + 16 + 16 = 192 ⊂ [130, 300] 带内**（主茎 full
 *   站点 160〔band 地板判定制〕+ 分枝不发射 + 叶柱壳 16 + 粉白花面壳 16）；
 *   foliage = **256 / 232 / 176**（主茎管 160 恒 + 茎生叶 only：48×2 = 96 /
 *   掩码 36×2 = 72 / 叶柱壳 16——High/Mid 结构性越下界 measured-only 记档
 *   〔管面保留型 foliage 第二例：hyl 296/248 后〕；**Low 176 ⊆ [130, 300]
 *   带内——foliage Low band 第二例**〔hyl 216 首例后〕）。
 *
 * 确定性纪律（家族纪律沿用）：全部 rng 消费为无条件固定次数——**2 全株 +
 *   fan 项 0 + 茎 4 × [1 茎高域 + 2×segs 5 游走 + branchCount 1 × (3 姿态
 *   + 2×segs 5 分枝管游走 + 6 裸分枝候选丢弃) + caulineLeafCount 12 × 6 +
 *   花卡 headsPerStem 2 × 2] = 2 + 4 × 106 = 每丛簇 426 次**（slot-0 48
 *   组合真流闭包实测锁——任何条件跳过消费都违约；fan 组空零迭代 + 分枝
 *   候选丢弃仍足额消费 = 「消费恒等不因数据分支跳过」的两端）；茎基位/
 *   对生十字方位/花卡位（茎顶直挂 + 分枝端派生）/头仰角/蕾-开门/三调门/
 *   盘心点阵位/壳卡身份全零 rng（posHash 确定性派生）；档间/preset 间省略
 *   发射不省略消费。原点 = 底部中心（minY 精确 = 0）；每次调用 new 全部
 *   geometry；变体 jitter 不进 build（Runtime 烘焙域）。
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用）；不修改
 *      cosmosShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律）；
 *      果不建模（裁定 7 三判据否决第二十五例——瘦果 8-16mm 含喙远中景亚
 *      像素 + 观花资产花主语境 + 无观果权威句）、纺锤状直根地下（地下不可
 *      见——丛簇扩展机制以 scapeCount + fanBaseRadius 茎基散布承载）、多
 *      枝分枝管变幅（FOC branched distally or ± throughout 变幅——每茎恒
 *      1 枝、头数由 scapeCount × (1 + branch) 承载〔裁定 2〕）、舌状花单
 *      片建卡（舌轮 cos8θ 场单卡承载——裁定 1）、盘心单朵管状花（点阵统计
 *      承载）、总苞片/副萼苞单片建卡（总苞环带统计承载）、叶柄（近无柄
 *      0-1cm——柄段归零不建二段）、倒伏/披散态（staking 直句——工程直立-
 *      微倾 population 带承载，slot-5 疏散端丛形侧记档）、谢花残头
 *      （deadheading 消费态背书——Constraints 记档）、自播扩张行为（散布
 *      语义归族门/T003 线）、一年生冬枯管理（Annual 霜杀——无 winter/
 *      autumn 键 Constraints 记档）、品种域（'Sensation'/'Purity'/
 *      'Seashells'/'Sonata' 等 14 系——域外记档归族门变体线）——均见
 *      profile 模块头。**树高锚同步轮（冻结接口——供 3b）**：材质树高锚 =
 *      heightDomain 域中值口径 = COSMOS_SLOT0_PROFILE.heightDomain
 *      [0.80, 0.15] 中值 **0.875**（stats.totalHeight 为逐实例涌现值——3b
 *      归一消费单源 = profile 域中值，几何侧零独立导出）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  COSMOS_BRANCH_PARAMS,
  COSMOS_HEAD_PARAMS,
  COSMOS_LEAF_PARAMS,
  COSMOS_SLOT0_PROFILE,
} from './cosmosShapeProfile';
import type { CosmosCardPresetId } from './cosmosShapeProfile';
import type { HerbShapeProfile } from '../herb/herbShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, posHash, thinStations } from '../shared/treeGeometryMath';
import { emitBarkDomainTube } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 1：头状花卡尺寸米制公式导出 + RB 归一系数（3b 材质消费单源
//    ——DAG：单源在本文件、3b import 消费禁双写禁硬编码）──

/** 头状花卡宽增益（卡宽 = 花径 × 本值——billboard 余量 30%：舌片端部钝齿
 *  外沿 + 总苞环绿苞边带 + 远距抗锯齿边；**方卡 = 宽长同比**（整头辐射对称
 *  ⇒ 归一卡内坐标各向同性——3b SDF 盘心 discRatio 0.20 / 舌轮半径 / 总苞
 *  环宽全比率直读，花径 4-5.5cm 逐卡涌现全档精确缩放）。**coreopsis 1.30
 *  整头变径链同值承接**（同科第十七式两消费者的链锁位——vs 先例花卡常量
 *  W_MID 的整头变径差分：花径域 rng 逐卡涌现 ⇒ 公式导出〔misc 穗面卡
 *  同型〕）。 */
const HEAD_CARD_W_GAIN = 1.3;

/**
 * 头状花卡宽（米，方卡 = 宽长同比）：花径 × 1.30 billboard 余量——整头
 * 1:1 真比例（朵级真比例第十二例：花径典型段 4-5.5cm ⊇ 链下界 3.5cm）+
 * 舌片端齿/总苞环边带余量。冻结接口 1a（Step 3a/3b 派遣简报冻结名）；3b
 * import 消费禁双写（花径下限守卫 0.02 防退化零宽卡——工程防御面非形态
 * 参数）。
 */
export function cosmosHeadCardWidthOf(headDiameter: number): number {
  return Math.max(headDiameter, 0.02) * HEAD_CARD_W_GAIN;
}

/** RB 归一半径探针（米——与 coreopsis 同式 0.05 记账位：探针无关性由
 *  公式除法消去） */
const COSMOS_HEAD_RB_PROBE = 0.05;

/**
 * 头状花卡归一头半径常量（RB_NORM = 0.5 × probe / cosmosHeadCardWidthOf
 * (probe) = 0.5/1.3 ≈ 0.38462——花径 ×1.3 卡宽 ⇒ 头径逐卡涌现由卡宽承载，
 * SDF 比率恒定）。冻结接口 1b（Step 3a 导出、3b GLSL 归一半径引用同名
 * 常量——单源在本文件，3b import/re-export 消费禁双写）。
 */
export const COSMOS_HEAD_RB_NORM = (0.5 * COSMOS_HEAD_RB_PROBE) / cosmosHeadCardWidthOf(COSMOS_HEAD_RB_PROBE);

// ── 冻结接口 2：四域卡组 v 域分配常量导出（3b 材质按组域门控的单源——域
//    阈值 3.0 / 6.0 / 7.0 族先例同构〔首域 fan 叶 [0, 2.97] 空置——fanCount
//    0 零值谱位第二例的域结构侧，hyl 先例：域位保留零几何〕；管域 [6.0,
//    6.97] = shared barkEmit 皮域原生同址〔D49 #4 禁改写〕；后置器官域 =
//    头状花卡域〔观花资产沿族〕）──

/** 四域卡组 v 域分配（茎生叶卡 ∥ 茎管 ∥ 头状花卡 + fan 叶空置域） */
export interface CosmosCardVDomains {
  /** fan 叶域 [vBase, vTip]（**空置域**——fanCount 0：域位保留零几何〔族锁
   *  四域阈值结构侧——3b 域门控按 3.0/6.0/7.0 单调可分消费，本域零几何零
   *  材质消费位〕；hyl 三域缩略先例的四域全显式版） */
  fanLeaf: { vBase: number; vTip: number };
  /** 茎生叶域 [vBase, vTip]（u = 横向 0–1 空间坐标——叶卡位点阵语义；卡内
   *  三角-卵形整叶轮廓 / 羽裂透空梳齿归 3b SDF——aspect 语义重构首例的
   *  卡面侧：卡宽 = 整叶轮廓横幅 / 卡长 = 整叶全长） */
  caulineLeaf: { vBase: number; vTip: number };
  /** 茎管域（emitBarkDomainTube 原生 [6.0, 6.97]——逐管归一弧长；**两卡
   *  恒在**〔scapeClosesAtAlt 例外行第二例：主茎管 = 骨架非花器——管组
   *  两卡恒在 ≠ 0；foliage 恒消费管色键 hyl 后第二例〕） */
  tube: { vBase: number; vTip: number };
  /** 头状花卡域（u = 横向 0–1 空间坐标——**整头器官大卡位点阵语义零 s_c
   *  锚**；舌轮 cos8θ 八瓣场/盘心点阵/总苞环/蕾-开 + 三调双门归 3b SDF
   *  内部） */
  head: { vBase: number; vTip: number };
}

/** 四域卡组 v 域常量（冻结导出——3b 材质域门控单源；全网格 v 单调可分：
 *  v < 3 ⇔ fan 叶〔空置〕/ 3≤v<6 ⇔ 茎生叶 / 6≤v<7 ⇔ 茎管 / v≥7 ⇔ 头状花卡） */
export const COSMOS_CARD_V_DOMAINS: CosmosCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  caulineLeaf: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  head: { vBase: 7.0, vTip: 9.95 },
};

// ── 茎发射常量（工程设定——秋英差分①「多茎从基 + 零 rng 茎位」；fanBaseRadius
//    消费语义沿承 = 茎基散布半径比〔一年生直根冠多茎从基〕；茎位零 rng：
//    方位/半径经 phase0 耦合 posHash 确定性散布——hyl 同构第二例，结构常数
//    槽间恒等）──

/** 茎方位 posHash 散布盐（rank 均布基相 + clumpAsymmetry 幅度缩放的确定性
 *  抖动——零 rng） */
const STEM_AZ_SALT = 5.7;
/** 茎基半径 rank 梯度 posHash 旋转盐（发射域 ladder 的 seed 依赖错位——零
 *  rng；见 STEM_RADIUS_LADDER） */
const STEM_R_SALT = 7.9;
/** 茎基散布半径 rank 梯度（×fanBaseRadius×h——hyl 同构四档梯度：直根冠
 *  多茎从基的逐代外移谱〔每丛恒有外代茎〕+ seed 依赖旋转错位保逐株变化；
 *  涌现 w/h 主锚槽回带 + 「基盘散布圆域」语义——零 rng） */
const STEM_RADIUS_LADDER = [0.38, 0.62, 0.82, 0.96] as const;
/** 丛形方位抖动消费系数（clumpAsymmetry × 0.88——沿族先例量级） */
const STEM_AZ_GAIN = 0.88;
/** 茎轴自铅垂外倾角（度——中细直立茎近铅垂微外倾的确定性常量〔零 rng——
 *  游走提供有机变化〕；「茎直立」三源直证的直立单轴工程档） */
const STEM_LEAN_DEG = 3;
/** 茎轴游走幅度（randUnit × 此值——细茎柔秆标准档〔族 0.05：1m 级长茎的
 *  「花头摇曳」静态微弯基础——coreopsis 细葶同档；vs hyl 粗茎 0.03〕；每
 *  段 2 次 rng） */
const STEM_WANDER = 0.05;
/** 茎管顶径锥度（基径 → 顶径比例——中细茎缓收分〔花序梗承头端〕） */
const STEM_TUBE_TAPER = 0.78;
/** 茎管基半径下限（米——Ø 3.6mm 中细茎下限防退化；profile 域 0.0026×h ∈
 *  [0.00182, 0.00273] 的下界守卫） */
const STEM_RADIUS_FLOOR = 0.0018;

// ── 分枝管常量（工程设定——秋英差分②「每茎上部分枝 1 枝·分枝管第二消费」；
//    分枝长/上伸角基值 = COSMOS_BRANCH_PARAMS organ 组〔branchLengthRatio
//    0.25 / branchTiltDeg 55——自水平面上伸语义〕，此处为姿态抖动带与发射
//    侧常量）──

/** 分枝方位抖动（±rad——自茎方位外向散布带；每枝恰 1 次 rng〔姿态 3 draw
 *  之一〕） */
const BRANCH_AZ_JITTER = 0.3;
/** 分枝上伸角抖动带（±度——organ.branchTiltDeg 55° 基值的 ±5° 抖动带；每
 *  枝恰 1 次 rng〔姿态 3 draw 之二〕；55° 自水平面上伸 ⇒ 端头高 ≈ 0.74 +
 *  0.25×sin55° ≈ 0.945×茎高——与顶生头近齐的伞房状多头构型） */
const BRANCH_TILT_JITTER_DEG = 5;
/** 分枝长抖动带（organ.branchLengthRatio 0.25 × (0.85 + rng×0.30)——±15%
 *  抖动带；每枝恰 1 次 rng〔姿态 3 draw 之三〕） */
const BRANCH_LEN_JITTER = 0.3;
/** 分枝管基径 / 主茎挂点径比（子管略细于主茎的花序梗档——hem 0.7 的中细
 *  端；确定性零 rng） */
const BRANCH_RADIUS_RATIO = 0.6;
/** 分枝管发射站点抽取步长（全分辨率 polyline = 主茎 segs 5 段〔rng 消费
 *  2×segs = 10 draw 足额〕→ thinStations step 3 ⇒ 3 站 2 段 = branchSegs
 *  2 的发射取样——「足额消费按发射取样」纪律的发射侧） */
const BRANCH_STATION_STEP = 3;

// ── 茎生叶姿态常量（工程设定——秋英差分③「对生十字 + 疏朗放射」；对生十字
//    基方位 = 零 rng 确定性规则〔hyl 同型第二例〕，每叶 6 rng 全为抖动位）──

/** 叶方位偏移抖动（±rad——对生十字基方位的自然不齐位；每叶恰 1 次 rng） */
const CAULINE_AZ_JITTER = 0.1;
/** 叶俯仰域下限（度，自水平面上伸——羽裂大叶疏朗放射主向 + 上伸散布的
 *  下限；hyl 8-40° 水平主向端的同档承接） */
const CAULINE_TILT_MIN_DEG = 8;
/** 叶俯仰域跨度（度——8-40° 上伸带） */
const CAULINE_TILT_SPAN_DEG = 32;
/** 叶宽轴滚转带（±rad——平叶面方位散布收敛带；每叶恰 1 次 rng） */
const CAULINE_ROLL_BAND = 0.3;
/** 叶微尺度抖动（±比例——逐叶尺度微变奏〔宽长同乘保 aspect 身份〕；每叶
 *  恰 1 次 rng〔第 6 draw 双职能——原始值即 aLeafRand 宿主，微尺度同值
 *  派生零额外消费，hyl 同构第二例〕） */
const CAULINE_MICRO_SCALE_SPAN = 0.12;
/** 上部叶渐小的 t 归一上界（= caulineLeafT 上界 0.70——t/T_TOP 线性插值
 *  1.0 → upperLeafScale 0.60；确定性零 rng） */
const CAULINE_UPPER_T_TOP = 0.7;

// ── 头状花卡姿态常量（工程设定——秋英差分④；仰角/蕾-开门/三调门 posHash
//    确定性派生不进 rng 流；舌轮相位 = rng 第 2 draw 折入卡框旋转）──

/** 头状花卡面仰角域下限（度，自铅垂外倾——「平展一轮 saucer-shaped」S1/S2
 *  双问的舌片平面语义：花头面朝天为主微外倾〔20-45°——完全朝天平视下零
 *  可见的工程折衷；coreopsis 同判承接〕；posHash 确定性抽样零 rng） */
const HEAD_TILT_MIN_DEG = 20;
/** 头状花卡面仰角域跨度（度——20-45° 外倾带） */
const HEAD_TILT_SPAN_DEG = 25;
/** 头状花卡面仰角 posHash 盐（逐头确定性抽样——posHash 分通道） */
const HEAD_TILT_SALT = 16.3;
/** 头状花卡心上抬系数（×卡宽——头面坐宿茎顶/分枝端读向：卡心自挂点上抬
 *  0.45×卡宽 ⇒ 卡下沿 ≈ 挂点微入、上沿 = 头面全幅；确定性常量零 rng） */
const HEAD_CENTER_LIFT = 0.45;
/** 蕾-开 + 三调 population 双门盐（gate = posHash(花卡位, 本盐 + 头序偏移)
 *  ——gate < budFraction 0.25 ⇒ 蕾态绿苞球端；开态三调 = (gate − 0.25)/
 *  0.75 重映射三段〔< 0.30 rayPurple / < 0.80 rayPink / ≥ 0.80 rayWhite
 *  ——misc 穗双色门近邻扩展三档的 raw 直读版，3b 同式消费〕；aLeafRand
 *  宿主同值双消费；零 rng 不进流——**几何侧零读零分支**〔门不进任何发射/
 *  烘焙决策，stats 人口 = 账目面对账计数〕） */
const BUD_GATE_SALT = 10.1;

// ── Low 壳卡常量（族 hx 基壳惯例茎位版——hyl 同构；粉白花面壳全量 = 观花
//    资产判例 coreopsis 同型第二消费）──

/** Low 茎叶柱壳卡高系数（×柱高——壳跨 ⊃ 茎生叶柱带〔档间 Y 轮廓连续〕；
 *  emitShellCardCentered 竖向居中锚定） */
const LOW_SHELL_HALF_GAIN = 1.05;
/** Low 茎叶柱壳平面位宽幅系数（×柱水平外沿 hx——切向位 = 柱剪影真宽度） */
const LOW_SHELL_PLANE_GAIN = 1.4;
/** Low 茎叶柱壳正交位宽幅系数（×hx——径向位体量壳宽侧吞并叶外伸代表域） */
const LOW_SHELL_CROSS_GAIN = 1.25;
/** Low 茎叶柱壳正交位宽幅下限（×壳半高——体量壳地板防细棍退化） */
const LOW_SHELL_CROSS_FLOOR = 0.2;

// ── LOD 发射计划（档位只改「发射」——候选生成/rng 消费对全档照常；
//   秋英差分⑤：Mid 茎生叶温和掩码 %4<3 + 花卡全量 + 管不降；Low 主茎
//   full 站点 + 分枝不发射 + 茎叶柱壳 + 粉白花面壳全量）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/茎位/分枝/叶位/头状花卡
 *  候选决策；主茎管三档 full 站点（band 地板判定制——4 主茎竖线身份轴） */
interface CosmosLodPlan {
  /** 茎生叶温和掩码（Mid：ordinal % 4 < 3 → 36/48〔每茎 6 节对去 3 叶——
   *  去位 = 对位侧的 3 个节位、对生对两侧至多去一侧（十字代表保位）〕+
   *  花卡 16 全量〔观花资产花卡不掩码判例〕；High/Low false〔Low 走壳卡
   *  模式不烘焙簇内叶卡〕） */
  cardMask: boolean;
  /** 分枝管发射位（High/Mid = true〔16 面/枝 × 4 = 64〕；Low = false——
   *  hem 侧枝管 Low 不发射先例：短枝 Low 视距亚像素 + band 地板预算现实） */
  branchTubes: boolean;
  /** Low 壳卡模式：per 茎交叉双竖茎叶柱壳 + 粉白花面壳全量（default）；
   *  簇内茎生叶卡不烘焙（候选照常生成） */
  shellCards: boolean;
}

function lodPlanFor(level: ProceduralLevel): CosmosLodPlan {
  if (level === 'high') {
    return { cardMask: false, branchTubes: true, shellCards: false };
  }
  if (level === 'mid') {
    return { cardMask: true, branchTubes: true, shellCards: false };
  }
  return { cardMask: false, branchTubes: false, shellCards: true };
}

// ── 中间记录（两段式烘焙：先收集位姿 + rng 值，Y 域权重后烘焙）──

/** 卡位姿记录（茎生叶/头状花卡共用——烘焙阶段按 kind 路由 v 域；fan 叶卡
 *  位不存在〔fanCount 0——零值谱位第二例的消费侧实现〕） */
interface CosmosCardPlacement {
  kind: 'cauline' | 'head';
  /** 根边中点（茎生叶 = 卡根〔抱茎位〕；头状花卡 = 卡心〔居中卡〕） */
  root: THREE.Vector3;
  /** 卡长轴单位向（根 → 尖；头状花卡 = 面内上向 l） */
  dir: THREE.Vector3;
  /** 卡宽轴单位向（已滚转；头状花卡 = 水平切向基绕法线旋转舌轮相位） */
  side: THREE.Vector3;
  /** 卡面法线（side × 弦向 ⇒ winding·normal = +1 严格成立；头状花卡 =
   *  微外倾面法线） */
  normal: THREE.Vector3;
  /** 卡宽（米——头状花卡 = cosmosHeadCardWidthOf 涌现值，方卡宽长同比） */
  width: number;
  /** 卡长（米） */
  length: number;
  /** 逐卡变奏（茎生叶 ∈ [0,1) rng 宿主〔微尺度同值派生〕；头状花卡 = 蕾-
   *  开 + 三调门 posHash ∈ [0,1) 同值双消费〔gate < budFraction ⇒ 蕾态；
   *  开态 (gate−0.25)/0.75 三调段——3b 色层路由，几何侧零读〕） */
  rand: number;
  /** 尖端位移向（本记录恒零向量——羽裂大叶近挺直无拱垂段；拱/弯归 3b SDF） */
  arch: THREE.Vector3;
  /** 卡序（茎生叶 = 茎序×20+叶序 / 头状花卡 = 茎序×headsPerStem+头序
   *  〔跨茎不碰撞〕——Mid 掩码位） */
  ordinal: number;
}

/** 分枝管记录（发射数据位 + 分枝端头派生基 + 结构账目位） */
interface CosmosBranchRecord {
  /** 分枝发射站点/半径（thinStations 取 branchSegs 2 段的发射取样——rng
   *  消费在全分辨率 polyline〔2×segs 10 draw〕，发射侧取样） */
  points: THREE.Vector3[];
  radii: number[];
  /** 分枝端点（全分辨率 polyline 末站——分枝端头卡挂点派生基；跨档跨卡
   *  恒等） */
  tip: THREE.Vector3;
  /** 涌现分枝长（米——结构账目断言位） */
  length: number;
  /** 涌现上伸角（度——结构账目断言位） */
  tiltDeg: number;
}

/** 茎记录（结构账目断言面 + 管发射数据位 + 分枝/头状花卡/壳/簇表派生基） */
interface CosmosStemRecord {
  /** 茎方位角（rad——rank 均布 + clumpAsymmetry posHash 散布） */
  az: number;
  /** 茎基点（基盘圆域 posHash 散布——零 rng） */
  origin: THREE.Vector3;
  /** 涌现茎高（米） */
  height: number;
  /** 主茎管站点/半径序列（发射位——跨档跨卡同源；full 站点三档恒发） */
  points: THREE.Vector3[];
  radii: number[];
  /** 分枝记录（branchCount 1——分枝管第二消费的发射/派生数据位） */
  branch: CosmosBranchRecord;
  /** 茎生叶柱包络（Low 壳卡 + canopy 簇表派生基；跨档跨卡恒等——骨架生成
   *  不读 preset/档位）：柱 Y 带 / 水平外沿 hx（自茎轴的叶尖极值） */
  columnMinY: number;
  columnMaxY: number;
  hx: number;
  /** 头状花卡记录位（顶生 + 分枝端——candidates 数组索引；跨档跨卡恒等） */
  heads: CosmosCardPlacement[];
  /** 头状花卡涌现账（花径/舌轮相位——rng 域抽样值；结构账目断言面；序 =
   *  [顶生, 分枝端]） */
  headDiameters: number[];
  rayPhaseDeg: number[];
}

/** 生成结果：合并几何（恰 2 组：管 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface CosmosGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 管组（组 0）三角数——主茎管 + 分枝管合计：**default 224 → 224 → 160**
     *  〔Mid 不降 + Low 分枝不发射——主茎 full 站点三档恒 160〕；**foliage
     *  三档恒 160**〔scapeClosesAtAlt 例外行第二例：主茎管保留 + 分枝管随
     *  花序层关〕 */
    tubeTriangles: number;
    /** 分枝管面（default 64 → Low 0 / foliage 恒 0——双层管语义的分枝侧
     *  账目；主茎管 = tubeTriangles − 本值恒 160） */
    branchTubeTriangles: number;
    /** fan 叶卡账（**fan 组空恒 0**——fanCount 0 零值谱位第二例的账目面） */
    fanLeafCards: number;
    /** 茎生叶卡账（12/茎 × 4 = 48〔两卡同保留——花序层关闭型双卡的茎生叶
     *  恒在项〕；Mid = 36 掩码；Low = 茎叶柱壳 8 归账本域） */
    caulineLeafCards: number;
    /** 头状花卡账（2/茎 × 4 = 8——default 侧；**foliage 恒 0**〔花序层
     *  关闭的花器官层 alt=0 自锁断言位〕；Low = 粉白花面壳全量 8） */
    headCards: number;
    /** 蕾态人口账（蕾-开 posHash 门确定性计数——gate < budFraction 0.25；
     *  **色层路由非几何二态**〔卡面/位姿与开态端相同——几何侧零读零分支，
     *  本账 = 3b 人口对账面〕；foliage 恒 0） */
    budCards: number;
    /** 三调人口账·深紫红端（开态 (gate−0.25)/0.75 < 0.30 的确定性计数——
     *  粉白 population 色轴第九位的账面位；3b rayPurple 层人口对账） */
    tonePurple: number;
    /** 三调人口账·玫红主档端（0.30 ≤ tone < 0.80——3b rayPink 层人口对账） */
    tonePink: number;
    /** 三调人口账·白端（tone ≥ 0.80——3b rayWhite 层人口对账；014.10R 白
     *  短波修适用候选端的像素窗人口基） */
    toneWhite: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: CosmosCardPresetId;
    /** fan 场账（**空表**——fanCount 0 的账目面：fan 场不存在非空组） */
    fans: { azDeg: number; originR: number; spreadDeg: number; radius: number }[];
    /** 茎结构账（方位/基点半径/茎高/分枝数/分枝长/分枝端头高/分枝端水平半
     *  径/茎生叶数/头数 = 着花公式结构计数 2/逐头花径涌现/逐头舌轮相位） */
    scapes: {
      azDeg: number;
      originR: number;
      height: number;
      branches: number;
      branchLength: number;
      branchTipY: number;
      branchTipR: number;
      caulineLeaves: number;
      heads: number;
      headDiameters: number[];
      rayPhaseDeg: number[];
    }[];
    /** canopy 收割兼容簇表（BroadleafClusterStatsRecord 同构：canopy proxy
     *  harvest 消费面〔registry 行归 3c〕；跨档/跨卡恒等——场生成不读
     *  preset/档位；**双层株型簇表**：茎生叶柱 4 行 level 0〔叶幕层〕+
     *  头状花冠 8 行 level 1〔高出花层——粉白 population 花层远读身份的
     *  canopy 承载位〕） */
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
    }[];
    /** 涌现整株高（米——heightDomain 域涌现值；**同源风动树高锚**：3b 材质
     *  摆幅归一直读本值〔静态锚 = profile 域中值 0.875 口径——模块头〕） */
    totalHeight: number;
  };
}

/**
 * 茎生叶卡位姿构造（水平放射 + 俯仰上伸——hyl radialLeafCardOf 同构第二例；
 * 三角-卵形整叶轮廓 / 羽裂透空梳齿归 3b SDF 域）：根边坐茎轴挂点、卡轴 =
 * 水平外向 h × cos(俯仰) + UP × sin(俯仰)（自水平面上伸 8-40°）、方位 az、
 * 宽轴滚转 roll；normal = side × 弦向 ⇒ winding·normal = +1 严格成立
 * （014.10 修复轮右手基惯例）。卡长 = 弦长（真比例弦长口径——整叶全长
 * 直配〔近无柄 0-1cm 柄段不建〕；近挺直零拱垂——arch 零向量，弯曲归 3b
 * SDF）。
 */
function radialLeafCardOf(
  root: THREE.Vector3,
  az: number,
  tiltUpDeg: number,
  roll: number,
  width: number,
  length: number,
  rand: number,
  ordinal: number,
): CosmosCardPlacement {
  const h = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  const tilt = THREE.MathUtils.degToRad(tiltUpDeg);
  const dir = h.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(UP, Math.sin(tilt)).normalize();
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dir, roll).normalize();
  const normal = side.clone().cross(dir).normalize();
  return { kind: 'cauline', root, dir, side, normal, width, length, rand, arch: new THREE.Vector3(0, 0, 0), ordinal };
}

/**
 * 头状花卡位姿构造（**零 rng 确定性函数**——秋英差分④：朵级真比例头状
 * 复合花卡·第十七式第二消费者；High 烘焙卡与 Low 粉白花面壳卡同派生源
 * ——档间头位一致）：
 * - 卡心 = 挂点 + UP×(卡宽×0.45)（顶生头挂点 = 茎顶 t 1.0 直挂 / 分枝端头
 *   挂点 = 分枝姿态涌现端点——均零 rng + 卡心上抬头面坐宿读向）；
 * - **卡面法线 = 微外倾仰角域 20-45° 自铅垂**（posHash 确定性——「平展
 *   一轮 saucer-shaped」的舌片平面语义：面朝天为主微外倾，近帧斜视可读
 *   工程档）；
 * - **舌轮相位折入卡框**：宽轴基（水平切向）绕卡面法线旋转 rayPhase（rng
 *   第 2 draw——8 瓣轮方位个体差；SDF cos8θ 场随卡框旋转，卡框旋转纯重
 *   参数化 winding·normal = +1 保持）；
 * - 卡尺寸 = cosmosHeadCardWidthOf（花径 ×1.30——**冻结接口 1a 单源公式**；
 *   方卡宽长同比 ⇒ 归一卡内坐标各向同性，3b SDF 三域全比率直读；头状花
 *   卡域 v [7.0, 9.95] 后置器官域）；
 * - aLeafRand = 蕾-开 + 三调门 gate（posHash 宿主同值双消费——色层路由
 *   非几何二态；几何侧零读零分支）；
 * - ordinal = 全株头序（跨茎生叶序不碰撞）。
 */
function headCardOf(
  top: THREE.Vector3,
  az: number,
  hOut: THREE.Vector3,
  headDiameter: number,
  rayPhase: number,
  headTag: number,
): CosmosCardPlacement {
  const tiltDeg = HEAD_TILT_MIN_DEG + posHash(top.x, top.y, top.z, HEAD_TILT_SALT + headTag * 1.3) * HEAD_TILT_SPAN_DEG;
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const axis = hOut.clone().multiplyScalar(Math.sin(tilt)).addScaledVector(UP, Math.cos(tilt)).normalize();
  const width = cosmosHeadCardWidthOf(headDiameter);
  const center = top.clone().addScaledVector(UP, width * HEAD_CENTER_LIFT);
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(axis, rayPhase).normalize();
  const dir = axis.clone().cross(side).normalize(); // 面内上向（v 根→尖语义）
  const gate = posHash(top.x, top.y, top.z, BUD_GATE_SALT + headTag * 2.1);
  return { kind: 'head', root: center, dir, side, normal: axis, width, length: width, rand: gate, arch: new THREE.Vector3(0, 0, 0), ordinal: headTag };
}

/** 卡烘焙（emitCardSpatial 顶点流——u = 卡内横向 0–1 空间坐标〔uPhase=
 *  false：茎生叶 = 叶卡位点阵语义 / 头状花卡 = 整头器官大卡位点阵语义零
 *  s_c 锚〕）；头状花卡 root = 卡心 ⇒ 根边先沿长轴下移半幅（居中卡）；
 *  hw = 冠内高度权重（aBend 家族公式消费） */
function bakeCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  randArr: number[],
  bend: number[],
  card: CosmosCardPlacement,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const half = card.width / 2;
  const rootEdge = card.kind === 'head' ? card.root.clone().addScaledVector(card.dir, -card.length / 2) : card.root;
  const r0 = rootEdge.clone().addScaledVector(card.side, -half);
  const r1 = rootEdge.clone().addScaledVector(card.side, half);
  const t0 = r0.clone().addScaledVector(card.dir, card.length).add(card.arch);
  const t1 = r1.clone().addScaledVector(card.dir, card.length).add(card.arch);
  emitCardSpatial(pos, nrm, uv, randArr, bend, r0, r1, t0, t1, card.normal, card.rand, false, vBase, vTip, hw);
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 +
 * 账目。拓扑：**一年生直根多茎从基 = 4 茎自基盘圆域确定性发射〔零 rng 茎位
 * 规则——rank 均布 + ladder 梯度 + posHash 散布〕→ 茎管游走 + 每茎上部分枝
 * 1 枝〔姿态 3 rng + 全分辨率游走 10 rng + 裸分枝候选 6 rng 丢弃〕→ 对生
 * 十字茎生叶 12×6 rng〔零 rng 基方位〕→ 头状花卡 2 头×2 rng〔位零 rng：
 * 茎顶直挂 + 分枝端派生〕全量生成（不读 preset）→ preset 消费后映射
 * （default 花序层全链保留 ∥ foliage 花序层关闭 + 主茎管保留——双层管
 * 语义）→ LOD 发射计划（档位只改发射）→ 两段式卡烘焙（Y 域权重）→ minY
 * 贴地**。profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径）；
 * level 缺省 'high'；preset 缺省 'default'（**preset 只进消费后映射，rng
 * 消费次数与 preset 无关**——cosmosShapeProfile 模块头设计①②③④）。
 */
export function buildCosmosGeometry(
  rng: () => number,
  profile: HerbShapeProfile = COSMOS_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: CosmosCardPresetId = 'default',
): CosmosGeometryResult {
  const lod = lodPlanFor(level);
  const isDefault = preset === 'default';
  const organ = COSMOS_HEAD_PARAMS;
  const branchParams = COSMOS_BRANCH_PARAMS;

  const tube: BarkSink = { pos: [], nrm: [], uv: [] };
  const placements: CosmosCardPlacement[] = [];
  const stems: CosmosStemRecord[] = [];
  const segs = profile.scape.segs;

  // ── 全株形态参数（heightDomain 域 + 基相——各 1 次 rng）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 1
  const phase0 = rng() * Math.PI * 2; // 1

  // ── fan 发射：**fan 组空零迭代**（fanCount 0——零值谱位第二例茎生体的
  //    消费侧实现；fan 位 3 draw × 0 + fan 内叶位 × 0 = 0 rng；D15 空组）──

  // ── 茎系统（scapeCount 4 支——茎位零 rng 确定性规则 + 茎高域 rng + 游走
  //    2×segs + 分枝 19 + 对生十字茎生叶 12×6 + 头状花卡 2×2；候选生成
  //    不读 preset）──
  for (let s = 0; s < profile.scape.scapeCount; s++) {
    // 茎基位（零 rng）：rank 均布方位 + clumpAsymmetry × posHash 散布抖动
    // （phase0 耦合 ⇒ 逐 seed 变化仍确定性）+ rank 梯度半径（seed 依赖旋转
    // 错位——每丛恒有外代茎的散布保底，hyl 同构）
    const az =
      phase0 +
      (s / profile.scape.scapeCount) * Math.PI * 2 +
      (posHash(s * 1.31 + phase0 * 0.7, 0.17, 0.53, STEM_AZ_SALT) - 0.5) * 2 * profile.clumpAsymmetry * STEM_AZ_GAIN;
    const ladderShift = Math.floor(posHash(phase0 * 3.7, 0.41, 0.29, STEM_R_SALT) * STEM_RADIUS_LADDER.length);
    const originR = profile.fanBaseRadius * totalHeight * STEM_RADIUS_LADDER[(s + ladderShift) % STEM_RADIUS_LADDER.length]!;
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const hOut = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));

    const stemHeight = totalHeight * (profile.scape.scapeHeightMin + rng() * profile.scape.scapeHeightSpan); // 1
    const baseR = Math.max(totalHeight * profile.scape.scapeRadiusRatio, STEM_RADIUS_FLOOR);
    const topR = baseR * STEM_TUBE_TAPER;
    // 主茎轴：自基点近铅垂抽出（外倾 STEM_LEAN_DEG 确定性）+ 细茎柔秆游走
    const lean = THREE.MathUtils.degToRad(STEM_LEAN_DEG);
    let d = hOut.clone().multiplyScalar(Math.sin(lean)).addScaledVector(UP, Math.cos(lean)).normalize();
    const pts: THREE.Vector3[] = [];
    const radii: number[] = [];
    let p = origin.clone();
    for (let i = 0; i <= segs; i++) {
      pts.push(p.clone());
      radii.push(baseR + (topR - baseR) * (i / segs));
      if (i < segs) {
        d.add(randUnit(rng).multiplyScalar(STEM_WANDER)).normalize(); // 2/段
        p = p.clone().addScaledVector(d, stemHeight / segs);
      }
    }
    const radiusAt = (t: number): number => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return THREE.MathUtils.lerp(radii[i]!, radii[i + 1]!, idx - i);
    };
    const pointAt = (t: number): THREE.Vector3 => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
    };

    // ── 上部分枝管（branchCount 1——族内分枝管第二消费〔hem 后 herb 契约
    //    branchCount > 0 第二例〕；branchT [0.74] 上半部裸花区 + 上伸角 55°
    //    ⇒ 分枝端头高 ≈ 0.945×茎高的伞房状近齐顶构型；姿态 3 rng + 全分辨
    //    率游走 2×segs 10 rng + 裸分枝候选 6 rng 丢弃 = 19/枝——模块头算术
    //    摘要③；候选生成不读 preset〔foliage 足额生成后不发射〕）──
    const branches: CosmosBranchRecord[] = [];
    for (let b = 0; b < profile.scape.branchCount; b++) {
      const t = profile.scape.branchT[b]!;
      const azB = az + jitter(rng, BRANCH_AZ_JITTER); // 1 姿态·方位
      const tiltDeg = branchParams.branchTiltDeg + (rng() * 2 - 1) * BRANCH_TILT_JITTER_DEG; // 1 姿态·上伸角
      const lenB = stemHeight * branchParams.branchLengthRatio * (0.85 + rng() * BRANCH_LEN_JITTER); // 1 姿态·长
      const tilt = THREE.MathUtils.degToRad(tiltDeg);
      const hB = new THREE.Vector3(Math.cos(azB), 0, Math.sin(azB));
      // 分枝轴：自水平面上伸 tiltDeg（55° 基值——UP×sin + hB×cos 的上伸语义）
      let db = hB.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(UP, Math.sin(tilt)).normalize();
      const baseRB = radiusAt(t) * BRANCH_RADIUS_RATIO;
      const topRB = baseRB * STEM_TUBE_TAPER;
      const ptsB: THREE.Vector3[] = [];
      const radiiB: number[] = [];
      let pb = pointAt(t).addScaledVector(db, -radiusAt(t) * 2); // 子管起点内埋父管壁
      // 全分辨率 polyline（主茎 segs 同档 5 段——rng 消费 2×segs = 10 draw
      // 足额；发射侧 thinStations 取 branchSegs 2 段 = 16 面/枝）
      for (let i = 0; i <= segs; i++) {
        ptsB.push(pb.clone());
        radiiB.push(baseRB + (topRB - baseRB) * (i / segs));
        if (i < segs) {
          db.add(randUnit(rng).multiplyScalar(STEM_WANDER)).normalize(); // 2/段
          pb = pb.clone().addScaledVector(db, lenB / segs);
        }
      }
      // 裸分枝候选 6 draw 丢弃（族基线分枝消费谱末段——分枝无茎生叶，消费
      // 恒等不因数据分支跳过；值读后即弃）
      for (let k = 0; k < 6; k++) rng(); // 6
      branches.push({
        points: thinStations(ptsB, BRANCH_STATION_STEP),
        radii: thinStations(radiiB, BRANCH_STATION_STEP),
        tip: ptsB[segs]!.clone(),
        length: lenB,
        tiltDeg,
      });
    }

    // ── 茎生叶卡（对生十字确定性方位——hyl 同型第二例）：caulineLeafT 成
    //    对等值序列（相邻两叶同 t = 对生节位）；每对 ±180° 对生 + 节间基
    //    方位 k×90° 十字交替（零 rng 确定性方位规则）；每叶 6 rng 抖动
    //    （宽域/长宽比域/方位偏移/俯仰/滚转/微尺度——hyl 全 draw 谱）；
    //    上部叶渐小 upperLeafScale t 线性插值（确定性零 rng）──
    let columnMinY = Infinity;
    let columnMaxY = -Infinity;
    let hx = 0.01;
    for (let c = 0; c < profile.scape.caulineLeafCount; c++) {
      const pair = Math.floor(c / 2); // 对生节位 0..5
      const sideIdx = c % 2; // 对位侧 0/1 → ±180°
      const baseAz = az + pair * (Math.PI / 2); // 十字交替基方位（±90°/节）
      const t = profile.scape.caulineLeafT[c]!;
      const root = pointAt(t);
      const width = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight; // 1
      const length = width * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1
      const leafAz = baseAz + sideIdx * Math.PI + jitter(rng, CAULINE_AZ_JITTER); // 1
      const tiltUp = CAULINE_TILT_MIN_DEG + rng() * CAULINE_TILT_SPAN_DEG; // 1
      const roll = (rng() * 2 - 1) * CAULINE_ROLL_BAND; // 1
      // 第 6 draw 双职能（hyl 同构——零额外消费）：原始 rng 值即 aLeafRand
      // 变奏宿主，微尺度 = 1 ± span 由同一值派生（宽长同乘保 aspect 身份）
      const rand = rng(); // 1
      const micro = 1 + (rand - 0.5) * 2 * CAULINE_MICRO_SCALE_SPAN;
      // 上部叶渐小（upperLeafScale 0.60：t/T_TOP 线性插值 1.0 → 0.60——茎
      // 上部叶简化 Unknown 的保守工程承载；确定性零 rng）
      const upperScale = 1 + (COSMOS_LEAF_PARAMS.upperLeafScale - 1) * THREE.MathUtils.clamp(t / CAULINE_UPPER_T_TOP, 0, 1);
      const card = radialLeafCardOf(root, leafAz, tiltUp, roll, width * micro * upperScale, length * micro * upperScale, rand, s * 20 + c);
      placements.push(card);
      // 茎生叶柱包络（Low 壳/簇表派生基；跨档跨卡恒等）
      const tip = root.clone().addScaledVector(card.dir, card.length);
      columnMinY = Math.min(columnMinY, root.y);
      columnMaxY = Math.max(columnMaxY, tip.y);
      hx = Math.max(hx, Math.hypot(tip.x - origin.x, tip.z - origin.z));
    }

    // ── 头状花卡（headsPerStem 2 = 顶生 1 + 分枝端 1——着花公式；每头
    //    2 rng〔花径域 + 舌轮相位〕；卡位零 rng：顶生 = 茎顶 t 1.0 直挂 /
    //    分枝端 = 分枝姿态涌现端点派生；候选生成不读 preset——foliage 足
    //    额生成后不进烘焙名单）──
    const heads: CosmosCardPlacement[] = [];
    const headDiameters: number[] = [];
    const rayPhases: number[] = [];
    for (let m = 0; m < organ.headsPerStem; m++) {
      const headDiameter = organ.headDiameterMin + rng() * organ.headDiameterSpan; // 1 花径域
      const rayPhase = rng() * Math.PI * 2; // 1 舌轮方位相位（折入卡框旋转）
      const headTag = s * organ.headsPerStem + m;
      // 卡位零 rng：顶生头 = 茎顶 t 1.0 确定性直挂 / 分枝端头 = 分枝姿态涌现
      // 端点派生（misc 秆顶序 + hyl 花位先例同构）；两头外向 = 茎方位基（分枝
      // 方位抖动微小 ⇒ 近齐伞房的多头外向读向）
      const anchor = m === 0 || branches.length === 0 ? pts[segs]! : branches[0]!.tip;
      const headCard = headCardOf(anchor, az, hOut, headDiameter, rayPhase, headTag);
      heads.push(headCard);
      // 进烘焙名单（候选生成不读 preset——消费后映射层 foliage 过滤；Low 粉白
      // 花面壳 = 同一 placements 路由 ⇒ 真实头状花卡位姿零重派生自然对齐。
      // 恢复轮修复 2026-10-29：3a 中断期此 push 缺失——头状花卡 8 张任何档/卡
      // 均未发射的账目断裂〔实测 default [320,296,176] vs 冻结契约 [336,312,
      // 192〕，主代理裁定一行接线修复）
      placements.push(headCard);
      headDiameters.push(headDiameter);
      rayPhases.push(rayPhase);
    }

    stems.push({
      az,
      origin,
      height: stemHeight,
      points: pts,
      radii,
      branch: branches[0]!,
      columnMinY,
      columnMaxY,
      hx,
      heads,
      headDiameters,
      rayPhaseDeg: rayPhases.map((r) => THREE.MathUtils.radToDeg(r)),
    });
  }

  // ── 管发射（**主茎管两卡恒在 + full 站点三档**——scapeClosesAtAlt 例外行
  //    第二例：主茎管 = 茎生体骨架非花器不可关〔vs 先例 foliage 葶系统全链
  //    关闭的管组空〕；band 地板判定制〔隔站 96 ⇒ Low 128 < 族带下界 130
  //    违约 + 4 主茎竖线身份轴剪影连续双否决——zeph/oph/hyl full 保位同判
  //    第四例〕；**分枝管 default only**：High/Mid 16 面/枝 × 4 = 64〔发射
  //    取样 branchSegs 2 段〕+ Low 不发射〔hem 侧枝管先例——短枝 Low 视距
  //    亚像素〕+ foliage 恒不发射〔生殖分枝随花序层关——双层管语义〕）──
  let branchTubeTriangles = 0;
  for (const stem of stems) {
    emitBarkDomainTube(tube, stem.points, stem.radii, profile.scape.radial);
  }
  if (isDefault && lod.branchTubes) {
    for (const stem of stems) {
      emitBarkDomainTube(tube, stem.branch.points, stem.branch.radii, branchParams.branchRadial);
    }
    branchTubeTriangles = profile.scape.scapeCount * branchParams.branchRadial * branchParams.branchSegs * 2;
  }

  // ── 卡烘焙名单（消费后映射——preset/档位只改这里的进表位；**foliage
  //    花序层关闭 + 主茎管/茎生叶保留**：头状花卡候选已足额生成消费 rng，
  //    不进烘焙名单；Mid 茎生叶掩码 %4<3 保 36/48〔每茎 6 节对去 3 叶——
  //    对位侧的 3 个节位、对生对两侧至多去一侧（十字代表保位）〕；Low 壳
  //    模式簇内茎生叶卡
  //    不烘焙〔粉白花面壳全量 8——粉白花层远读身份承载；真实头状花卡位姿
  //    零重派生〕〕──
  const baked: CosmosCardPlacement[] = lod.shellCards
    ? placements.filter((c) => isDefault && c.kind === 'head') // Low 壳卡模式：粉白花面壳全量（簇内茎生叶卡不烘焙）
    : placements.filter((c) => {
        if (!isDefault && c.kind === 'head') return false; // foliage：花序层关闭
        if (lod.cardMask && c.kind === 'cauline') return c.ordinal % 4 < 3; // Mid 茎生叶温和掩码 36/48
        return true;
      });

  // ── Y 域（aBend 高度权重派生基——烘焙卡集 Y 域；Low 壳模式并入茎叶柱域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  for (const card of baked) {
    const y = card.kind === 'head' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
    crownMinY = Math.min(crownMinY, card.root.y);
    crownMaxY = Math.max(crownMaxY, y);
  }
  if (lod.shellCards) {
    for (const stem of stems) {
      crownMinY = Math.min(crownMinY, stem.columnMinY);
      crownMaxY = Math.max(crownMaxY, stem.columnMaxY + LOW_SHELL_HALF_GAIN * (stem.columnMaxY - stem.columnMinY) * 0.025);
    }
  }
  if (!Number.isFinite(crownMinY)) {
    crownMinY = 0;
    crownMaxY = totalHeight;
  }

  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  let fanLeafCards = 0;
  let caulineLeafCards = 0;
  let headCards = 0;
  let budCards = 0;
  let tonePurple = 0;
  let tonePink = 0;
  let toneWhite = 0;
  /** 开态三调重映射（冻结式——3b 同式消费：tone = (gate − budFraction)/
   *  (1 − budFraction) 三段 0.30/0.80 阈值；misc 穗双色门 raw 直读的三档
   *  扩展版；零 rng） */
  const toneOf = (gate: number): number => (gate - organ.budFraction) / (1 - organ.budFraction);
  /** 卡中点 Y（aBend 高度权重——头状花卡 = 卡心 / 叶卡 = 根 + 半长） */
  const midYOf = (card: CosmosCardPlacement): number =>
    card.kind === 'head' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
  const hwOf = (y: number): number =>
    THREE.MathUtils.clamp((y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
  /** 人口账（蕾-开 + 三调——账目面计数：门不进几何决策，3b 人口对账位） */
  const accountHead = (gate: number): void => {
    if (gate < organ.budFraction) {
      budCards++;
      return;
    }
    const tone = toneOf(gate);
    if (tone < organ.rayPurpleFraction) tonePurple++;
    else if (tone < organ.rayPurpleFraction + organ.rayPinkFraction) tonePink++;
    else toneWhite++;
  };

  if (lod.shellCards) {
    // ── Low 茎叶柱壳卡：per 茎交叉双竖壳（切向位 = 柱剪影真宽度 / 径向位 =
    //    体量壳宽侧吞并叶外伸代表域；emitShellCardCentered 竖向居中锚定；
    //    半幅 = 柱高 × 1.05——壳跨 ⊃ 茎生叶柱带〔档间 Y 轮廓连续〕；茎生叶
    //    域 v 档间 SDF 同消费；壳卡零 rng——hyl 同构茎位版）──
    for (const stem of stems) {
      const colH = stem.columnMaxY - stem.columnMinY;
      const half = Math.max(colH, 0.02) * LOW_SHELL_HALF_GAIN;
      const shellCenter = new THREE.Vector3(stem.origin.x, (stem.columnMaxY + stem.columnMinY) / 2, stem.origin.z);
      const hw = hwOf(shellCenter.y);
      const tangent = new THREE.Vector3(-Math.sin(stem.az), 0, Math.cos(stem.az));
      const outward = new THREE.Vector3(Math.cos(stem.az), 0, Math.sin(stem.az));
      const planeHalfW = stem.hx * LOW_SHELL_PLANE_GAIN;
      const crossHalfW = Math.max(stem.hx * LOW_SHELL_CROSS_GAIN, half * LOW_SHELL_CROSS_FLOOR);
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, tangent, half, THREE.MathUtils.clamp(planeHalfW / half, 0.08, 0.85),
        posHash(stem.origin.x, stem.origin.y, stem.origin.z, 3.3),
        COSMOS_CARD_V_DOMAINS.caulineLeaf.vBase, COSMOS_CARD_V_DOMAINS.caulineLeaf.vTip, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, outward, half, THREE.MathUtils.clamp(crossHalfW / half, 0.08, 0.85),
        posHash(stem.origin.x, stem.origin.y, stem.origin.z, 4.7),
        COSMOS_CARD_V_DOMAINS.caulineLeaf.vBase, COSMOS_CARD_V_DOMAINS.caulineLeaf.vTip, hw,
      );
      caulineLeafCards += 2;
    }
    // ── default 粉白花面壳全量（粉白花层身份 Low 保留——观花资产判例：
    //    头状花卡本即整头大卡远读剪影，Low 壳 = 真实头状花卡位姿零重派生
    //    全量 8〔coreopsis 金黄花面壳同型第二消费〕；High 同派生位姿零 rng
    //    ⇒ Low 双卡 rng 消费仍逐位恒等）──
    for (const card of baked) {
      bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, COSMOS_CARD_V_DOMAINS.head.vBase, COSMOS_CARD_V_DOMAINS.head.vTip, hwOf(midYOf(card)));
      headCards++;
      accountHead(card.rand);
    }
  } else {
    for (const card of baked) {
      const hw = hwOf(midYOf(card));
      if (card.kind === 'cauline') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, COSMOS_CARD_V_DOMAINS.caulineLeaf.vBase, COSMOS_CARD_V_DOMAINS.caulineLeaf.vTip, hw);
        caulineLeafCards++;
      } else {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, COSMOS_CARD_V_DOMAINS.head.vBase, COSMOS_CARD_V_DOMAINS.head.vTip, hw);
        headCards++;
        accountHead(card.rand);
      }
    }
  }

  // ── minY 精确贴地：全株（管+卡）最低点上移至 0 ──
  let minY = Infinity;
  for (let i = 1; i < tube.pos.length; i += 3) minY = Math.min(minY, tube.pos[i]!);
  for (let i = 1; i < cardPos.length; i += 3) minY = Math.min(minY, cardPos[i]!);
  if (minY !== 0 && Number.isFinite(minY)) {
    for (let i = 1; i < tube.pos.length; i += 3) tube.pos[i]! -= minY;
    for (let i = 1; i < cardPos.length; i += 3) cardPos[i]! -= minY;
  }

  // ── 层几何组装（恰 2 组：管 0 / 卡 1——mergeGeometries useGroups；管组
  //    aLeafRand/aBend 恒 0；**两卡管组恒在**〔scapeClosesAtAlt 例外行——
  //    foliage 管组 count > 0 ≠ 先例空组〕）──
  const mkAttr = (arr: number[]): THREE.BufferAttribute => new THREE.BufferAttribute(new Float32Array(arr), 1);
  const tubeGeo = new THREE.BufferGeometry();
  tubeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(tube.pos), 3));
  tubeGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(tube.nrm), 3));
  tubeGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(tube.uv), 2));
  tubeGeo.setAttribute('aLeafRand', mkAttr(new Array(tube.pos.length / 3).fill(0)));
  tubeGeo.setAttribute('aBend', mkAttr(new Array(tube.pos.length / 3).fill(0)));

  const cardGeo = new THREE.BufferGeometry();
  cardGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cardPos), 3));
  cardGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(cardNrm), 3));
  cardGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cardUv), 2));
  cardGeo.setAttribute('aLeafRand', mkAttr(cardRand));
  cardGeo.setAttribute('aBend', mkAttr(cardBend));

  const geometry = mergeGeometries([tubeGeo, cardGeo], true);
  tubeGeo.dispose();
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_herb_cosmos 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  // ── canopy 收割兼容簇表（**双层株型簇表**：茎生叶柱 4 行 level 0〔叶幕
  //    层——多茎茎生体的全柱竖包络〕+ 头状花冠 8 行 level 1〔高出花层——
  //    粉白 population 花层的 canopy 承载位〕；跨档/跨卡恒等：场生成不读
  //    preset/档位；registry 行归 3c 合并面〕──
  const stemClusters = stems.map((stem) => {
    const outward = new THREE.Vector3(Math.cos(stem.az), 0, Math.sin(stem.az));
    const headR = Math.max(...stem.heads.map((h) => h.width * 0.62), 0.05);
    const radius = Math.max(stem.hx, headR);
    return {
      level: 0,
      attachX: stem.origin.x,
      attachY: stem.origin.y,
      attachZ: stem.origin.z,
      cx: stem.origin.x + outward.x * radius * 0.1,
      cy: (stem.columnMaxY + stem.columnMinY) / 2,
      cz: stem.origin.z + outward.z * radius * 0.1,
      radius,
      dirX: outward.x,
      dirY: 0,
      dirZ: outward.z,
    };
  });
  const headClusters = stems.flatMap((stem) =>
    stem.heads.map((card) => ({
      level: 1,
      attachX: stem.origin.x,
      attachY: stem.origin.y,
      attachZ: stem.origin.z,
      cx: card.root.x,
      cy: card.root.y,
      cz: card.root.z,
      radius: Math.max(card.width * 0.62, 0.05),
      dirX: Math.cos(stem.az),
      dirY: 0,
      dirZ: Math.sin(stem.az),
    })),
  );

  return {
    geometry,
    stats: {
      tubeTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      branchTubeTriangles,
      fanLeafCards,
      caulineLeafCards,
      headCards,
      budCards,
      tonePurple,
      tonePink,
      toneWhite,
      preset,
      fans: [],
      scapes: stems.map((stem) => ({
        azDeg: THREE.MathUtils.radToDeg(stem.az),
        originR: Math.hypot(stem.origin.x, stem.origin.z),
        height: stem.height,
        branches: profile.scape.branchCount,
        branchLength: stem.branch.length,
        branchTipY: stem.branch.tip.y,
        branchTipR: Math.hypot(stem.branch.tip.x - stem.origin.x, stem.branch.tip.z - stem.origin.z),
        caulineLeaves: profile.scape.caulineLeafCount,
        heads: organ.headsPerStem,
        headDiameters: stem.headDiameters,
        rayPhaseDeg: stem.rayPhaseDeg,
      })),
      clusters: [...stemClusters, ...headClusters],
      totalHeight,
    },
  };
}
