/**
 * runtime/procedural/tree/coreopsis/coreopsisGeometry —— 金鸡菊（种口径 =
 * 剑叶金鸡菊 *Coreopsis lanceolata* L.，菊科 Asteraceae（= Compositae 异名
 * 同科）金鸡菊属——**项目新科第八位**）CPU 几何生成器（T015.8 Step 3a，
 * **地被/草本族第八成员——轻轨常轨第六例（D46：herb Baseline 015.1h +
 * herbFamilyHarness 就位消费）+ HerbShapeProfile 转正定稿后纯消费第六例**
 * （23 字段纯消费零结构改动；若现字段缺口即停手报主代理走 D31.2，不静默
 * 改契约）。**四谱位承重**：①**头状花序形态语言族内首例**（朵级真比例
 * 头状复合花卡·花型谱系第十七式候选「头状双域卡」——整头 1:1 单卡三域
 * 〔舌轮 cos8θ 八瓣场 + 盘心点阵深色层 + 总苞环背衬〕，vs misc 序级穗面卡
 * 的整头大卡同型端、vs hyl 花点统计卡的反向端）②**细葶多头高出株型**
 * （fan 中端 30 卡叶丛层 + 10 细葶单头高出层——高出比 ~2× S1 双问直证，
 * 双层株型 hem 后直立细茎多头型）③披针-匙形长柄叶 aspect 6-10（**族内
 * 叶形谱唯一空档填补**——宽卵/长圆与剑形之间）④**金黄花色轴 herb 首例
 * 第八位**（蕾-开 posHash 阈值门 budFraction 0.25——色层路由非几何二态）。
 * 方法 = iris/hemerocallis/ophiopogon/hosta/zephyranthes/hylotelephium/
 * miscanthus 方法直接复制（同族第八例零复制豁免面仅本模块头「金鸡菊差分」
 * 节所列），工具面经 shared/ 层消费（D49 #4 禁逐物种复制）：
 * - cardEmit.emitCardSpatial（卡发射——**全卡种 u = 卡内横向 0–1 空间坐标**
 *   〔uPhase=false——头状花卡 = 整头器官大卡位点阵语义零 s_c 锚：卡内 SDF
 *   画整头三域（舌轮/盘心/总苞环），fan 叶/茎生叶 = 叶卡位点阵语义〕）+
 *   emitShellCardCentered（Low fan 壳卡）；
 * - barkEmit.emitBarkDomainTube（葶管——皮域 v ∈ [6.0, 6.97] 逐管归一弧长
 *   原样消费，卡组管域锚灌木皮域同址〔D49 #4 禁改写〕）；
 * - treeGeometryMath（UP/jitter/randUnit/posHash/thinStations——Low 管隔站
 *   抽稀消费 thinStations）。
 *
 * ── 金鸡菊差分（vs 七先例——其余全同构复制）────────────────────────────
 *  ① **fan = 披针-匙形长柄叶中端丛**（裁定 2/3：fanCount 5 × fanLeafCount
 *     6 = **30 卡族内纯结构卡谱中端下段**〔hosta 16 < zeph 25 < **coreopsis
 *     30** < iris 35——FRPS「叶较少数，在茎基部成对簇生」直证〕）；**柄叶
 *     二段 hosta 同构第二消费**（柄直立段 + 叶片拱曲段共构单卡——柄长 =
 *     叶片长 × coreopsisPetioleRatioOf(rand)〔冻结接口 1b 同式单源，rand =
 *     第 5 draw aLeafRand 宿主双职能——零额外 rng〕；卡弦 = 柄+叶片全长，
 *     段内柄直/叶弯差归 3b 卡内 SDF 两段绘制）；**曲线族 = 直立-外展微拱
 *     低档**（fanArch 0.22-0.38 族内谱内最弱拱带——S1 叶层低矮外展双问：
 *     外向 + 垂向联合位移微幅 ⇒ 弦端垂向分量仍为负的微拱端；增益
 *     FAN_SPREAD_TILT_GAIN 0.85〔开展映射——族内递升谱〔iris 0.32 / misc
 *     0.42 / oph·zeph 0.62〕的开展端新高档：外叶近水平开展的低矮叶层读向
 *     探针定档记档〕/ OUT 0.26 / DOWN 0.30〔微拱双臂——misc 0.30/0.38 喷泉
 *     姿的收敛端〕）；**每叶 5 rng**（宽域/长宽比域/扇内方位偏移/俯仰/微
 *     尺度——misc 同判去扭转位：披针平叶扭转弱表达 + fan 姿态曲率由
 *     fanArch fan 级承载；第 5 draw 双职能——原始 rng 值即 aLeafRand 宿主、
 *     微尺度与柄配比同值派生，零额外消费）。
 *  ② **细葶多头高出层 = 葶广义化承体 + 葶位零 rng**（裁定 2）：10 细葶
 *     （Ø 1.8-3.1mm ⊂ S1/S2 细葶照片读向工程档）自 fan 中心区发射高出叶丛
 *     （scapeHeight 0.78-0.95 葶顶即株顶——hem/hyl/misc 高出型同型第四例，
 *     高出比 ~1.8-2.5× S1 双问 ~2× 直证带）；**葶位零 rng 确定性规则双承**：
 *     fan 绑定 = 族基线 rank 错位选取（fanStride 1 ⇒ fanIndex = (s×2)%5 =
 *     [0,2,4,1,3,0,2,4,1,3]——**10 葶 > 5 fan 的每 fan 双葶整除直配**〔设计
 *     ②整除扩展：步进 2 与 fanCount 5 互素 ⇒ 前五葶 + 后五葶双轮全 fan 覆盖，
 *     每 fan 恰 2 葶〕）+ 基点半径 = SCAPE_RADIUS_LADDER 两档 rank 梯度
 *     ×fanBaseRadius×h（misc CULM_RADIUS_LADDER 先例同构第七例——同 fan
 *     双葶的内外环散布 + seed 依赖旋转错位保逐株变化；梯距 0.30/0.62 ⇒ 同
 *     fan 双葶一内一外不重叠）+ 葶轴近铅垂（外倾 3° 确定性）+ 细葶柔秆游走
 *     （SCAPE_WANDER 0.05 族标准档——细茎大花头「花头摇曳」的静态微弯基础）
 *     ；branchCount 0（头状单生茎顶三源主读——零侧枝管）；**caulineLeaf
 *     Count 2**（对生 1 对茎生叶·caulineLeafT [0.10, 0.30] 低着位——FOC
 *     叶限下 1/4-1/3 ⇒ **上部裸葶段 ≥2/3 高出裸葶观感承重**；每叶 6 rng
 *     = hyl 全 draw 谱〔宽/比/方位/俯仰/滚转/微尺度〕；茎生叶 = 基生叶卡
 *     × 0.40 无柄缩小档——**无柄 ⇒ 柄段归零直配**，COREOPSIS_FAN_LEAF_
 *     PARAMS.caulineLeafScale 单源）。
 *  ③ **葶顶头状复合花卡（第十七式候选——头状双域卡）**：每葶 1 头顶生
 *     （headsPerScape 1——「头状花序在茎端单生」三源主读；头位 = 葶顶
 *     t 1.0 确定性直挂零 rng + 卡心上抬 HEAD_CENTER_LIFT 0.45×卡宽——头
 *     面坐宿葶顶读向）；**卡位姿 = 平面 billboarding 卡 + 微外倾**：卡面
 *     法线 = 外向 hOut×sin(仰角) + UP×cos(仰角)（**仰角域 20-45° 自铅垂
 *     外倾 posHash 确定性**——「平展一轮」S1/S2 双问的舌片平面语义：花头
 *     面朝天为主微外倾〔近帧斜视可读的工程档——完全朝天在平视下零可见〕
 *     ；零 rng）；**卡尺寸 = 整头真比例公式导出**：卡宽 = 花径 × 1.30
 *     （HEAD_CARD_W_GAIN billboard 余量：舌片端齿外沿 + 总苞环绿苞边带
 *     ——**冻结接口 1a 单源公式导出**，3b import 消费禁双写；卡方卡 = 宽
 *     长同比 ⇒ 归一卡内坐标各向同性，3b SDF 盘心/舌轮/总苞径全比率直读）
 *     ；**舌轮方位相位 = rng 第 2 draw 折入卡框**：宽轴基（水平切向）绕
 *     卡面法线旋转 rayPhase ⇒ SDF cos8θ 八瓣场随卡框旋转（8 瓣轮方位个体
 *     差——「舌状花 8」三重源的瓣轮相位散布；几何侧 = 卡框旋转纯重参数化
 *     ，winding·normal = +1 保持）；**蕾-开 posHash 阈值门 = 色层路由非
 *     几何二态**（gate = posHash(葶顶, BUD_GATE_SALT) ∈ [0,1) 存 aLeafRand
 *     宿主同值双消费——gate < budFraction 0.25 ⇒ 蕾态绿苞球端〔3b 消费
 *     面〕；**几何侧零读零分支**——门不进任何发射/烘焙决策，stats.budCards
 *     = 账目面对账计数〔misc newSpikeCards / hyl budPointCards 同构——3b
 *     蕾态人口对账位〕；hyl 蕾-开门先例同构）；卡面 SDF（舌轮 cos8θ 场 +
 *     楔形宽差 + 端部缺刻 + 盘心点阵 48 + 总苞环 8 齿 + 蕾态绿苞球）归 3b。
 *  ④ **LOD 三档派生同流（档位只改发射——同 rng 流/轮廓体量颜色连续）**：
 *     High = 全结构（缺省档 **440** = fan 30×2 60 + 茎生叶 20×2 40 + 花卡
 *     10×2 20 + 葶管 10×32 320——**Step 1 预估 360-440 带内上段逐位对齐**
 *     ；管面主导构型〔320 = hem 1470 / misc 504 后低一档第四型〕）；Mid =
 *     **fan 掩码 ordinal%6<5（25/30 保 5/6）+ 花卡 20 全量**〔观花资产花
 *     卡不掩码判例——hosta/hyl/misc 沿承〕+ 茎生叶 40 全量 + 管 320 不降
 *     ⇒ **Mid default 430 ⊂ [400, 600] 带内**（**掩码带内判定记档**：全量
 *     440 亦 ⊂ 带内下段〔Step 2「下段直配」候选〕，取 25/30 温和掩码 =
 *     族 Mid 几何降质惯例〔存活卡 ⊂ High——七先例 Mid 全掩码端〕+ 带中段
 *     稳健余量〔floor 400 上 30〕；Step 2「掩码 24-28 卡 → 424-432」带内
 *     兑现 25 卡 430）；Low = **管降档 band 上界地板驱动**（full 管 320 +
 *     壳 40 = 360 **越 Low 上界 300 band 违约 ⇒ 降档必选**——misc band
 *     上界驱动先例同型第二例〔vs zeph/oph/hyl band 下界地板 full 保位
 *     反向判定制〕；radial 4 = 族圆度下限〔已档——profile radial 4 原值
 *     即族下限，唯一降档杠杆 = 隔站〕× 隔站 2（segs 4 → 5 站 → 3 站 =
 *     2 段 = 16 面/管 × 10 = **160**）+ per fan 交叉双竖壳卡 5×2×2 = 20
 *     （族 Low 语言 hx 基壳惯例）+ **金黄花面壳全量 10×2 = 20**（金黄花
 *     面壳远读承载——观花资产判例；真实头状花卡位姿零重派生）⇒ **Low
 *     default 200 ⊂ [130, 300] 带内**；foliage = fan only 三档（管面恒 0
 *     ——scapeClosesAtAlt **true 标准型**：花茎 = 花器承体可关〔vs hyl
 *     例外行 false 的茎生体骨架差分——金鸡菊 fan 基生叶丛即株型本体，花茎
 *     = 生殖高出层〕；foliage 60/50/20 越带 measured-only 同型第八例记档
 *     〔iris 70/40/20 ∥ hem 126/70/28 ∥ oph 160/80/32 ∥ hosta 32/16/16 ∥
 *     zeph 50/30/20 ∥ hyl 296/248/216 ∥ misc 192/128/32 后〕）。
 *
 * ── 双卡分源 rng 消费恒等（coreopsisShapeProfile 模块头设计①②③④的
 *    几何实现，模块级承诺——「葶系统全链路由关闭型」标准型第八例）──
 *   ① 丛簇骨架（fan 位/fan 内叶位/葶位/头状花卡候选）生成**全程不读
 *      preset**——两卡源逐位同流（同 seed 同骨架；foliage 管组空〔葶系统
 *      全链关闭〕——骨架 rng 流恒等以闭包计数锁）；
 *   ② **葶位零 rng**（rank 错位 fan 绑定 + 两档 ladder 梯度 + seed 依赖
 *      旋转错位——差分②）+ **头状花卡位零 rng**（葶顶 t 1.0 确定性直挂）
 *      + **头仰角/蕾-开门/盘心点阵 posHash 零 rng**（确定性派生不进流；
 *      舌轮相位 = rng 第 2 draw 折入卡框旋转——消费进流但不读 preset/
 *      档位）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管 +
 *      茎生叶卡 + 头状花卡 → 蕾-开二态 posHash 路由〔budFraction 0.25 蕾态
 *      绿苞球 / 0.75 开态金黄舌轮〕+ 盘心点阵深色层 + 总苞环背衬归 3b）；
 *      foliage = **葶系统全链路由关闭**（scapeClosesAtAlt = true 标准型
 *      ——管面恒 0；葶系统候选足额生成后不进 buffer——rng 消费恒等不破；
 *      herbFamilyHarness dualCard 断言标准型消费〔基线成员行 true〕，花
 *      器官层 alt=0 断言资产测试侧自锁〔本 Step〕）；
 *   ④ 对账不变量：**default.卡面 60 = foliage.卡面（fan 叶卡 30）+ 葶系统
 *      卡面（茎生叶 20 + 花卡 10）**——结构性差分账目（双卡几何互异）；
 *      **管面 default 320 / foliage 0**（标准型管随葶系统关）；**蕾-开门
 *      无人口门参数几何二态**（posHash 门不消费 rng 流——色层路由）；
 *      preset 维零 profile 字段（HerbShapeProfile schema 封闭）= 双卡
 *      rng 恒等的结构性保证。
 *
 * ── uv 契约（冻结接口 2——四域卡组：阈值 3.0/6.0/7.0 族先例同构；管域锚在
 *    [6.0, 6.97] 灌木皮域同址〔D49 #4 禁复制禁改写〕，四域单调可分：v < 3 ⇔
 *    fan 叶卡 / 3 ≤ v < 6 ⇔ 葶系统卡域〔茎生叶卡〕/ 6 ≤ v < 7 ⇔ 葶管 /
 *    v ≥ 7 ⇔ 头状花卡〔后置器官域 [7.0, 9.95] 族锁定〕；3b 材质按组域门控，
 *    深度材质可纯 v 域路由）──
 *   - fan 叶域 v ∈ [0.0, 2.97]（卡根〔叶柄基〕0.0 → 卡尖 2.97）：u = 卡内
 *     横向 0–1 空间坐标（族级跨族契约）；**卡内柄/叶两段分位 = 弦长线性
 *     近似——柄段占位 = coreopsisPetioleRatioOf(aLeafRand)/(1+ratio)
 *     （冻结接口 1b 同式单源，hosta 同构第二消费：3b SDF 同式消费画柄细条
 *     + 披针-匙形叶片两段——宽端下 1/3 / 基部楔形 / 顶端钝圆-渐尖两可域 /
 *     全缘 absence / 长柄显读归 3b）**；
 *   - 葶系统卡域 v ∈ [3.0, 5.95]：茎生叶卡（无柄缩小档线形-线状披针——
 *     u = 横向 0–1 空间坐标；hosta 茎生叶同构共域）；
 *   - 葶管域 v ∈ [6.0, 6.97]（emitBarkDomainTube 原生）：葶绿归 3b 域色
 *     （stem 键——default 单卡消费位〔scapeClosesAtAlt true 标准型：foliage
 *     管组空 count 0 组仍在 D15〕）；
 *   - 头状花卡域 v ∈ [7.0, 9.95]：u = 卡内横向 0–1 空间坐标（**整头器官
 *     大卡位点阵语义零 s_c 锚**——SDF 在卡内画整头三域〔舌轮 cos8θ 八瓣场
 *     + 盘心点阵 + 总苞环〕，卡面微外倾）；aLeafRand = 蕾-开门 posHash
 *     宿主同值双消费（gate ∈ [0,1)）；
 *   - aBend 卡内根→尖非降（头状花卡 hw ≈ 1 归葶顶随动——3b 风动路由消费
 *     〔冻结接口 5〕——细葶大花头摆动档的卡侧锚）；aSeed = 实例级
 *     （Runtime 注入）。
 *
 * ── 拓扑预算（coreopsisShapeProfile 模块头算术摘要——本模块 + Structure/
 *    Lod 分件快照锁；结构性上限 = 实测值：全结构位无存活过滤）──
 *   fan 叶卡 = fanCount 5 × fanLeafCount 6 = **30**（真比例披针-匙形长柄
 *   叶卡——fan 即结构，无密度采样无存活映射；族内纯结构卡谱中端下段）；
 *   葶系统 = scapeCount 10 葶 × [葶管 1 + 茎生叶卡 caulineLeafCount 2 +
 *   花卡 headsPerScape 1]（branchCount 0——头状单生茎顶的零侧枝管）= 葶管
 *   10 + 茎生叶卡 20 + 花卡 10；
 *   全丛簇账目 = **卡面 60（fan 叶 30 + 茎生叶 20 + 花卡 10）+ 管 10**；
 *   葶管面公式 = scapeCount 10 × radial 4 × segs 4 × 2 = **320**（细葶
 *   圆度档 = 族圆度下限 + 葶长级 0.31-0.67m 与 iris 0.26-0.40m segs 4 同档
 *   邻接——细茎多头竖线群的轮廓承重位）；
 *   **High default = 60 + 40 + 20 + 320 = 440 tri**（⊂ 草本带 High ≤ 2000
 *   ——**Step 1 预估 360-440 带内上段逐位对齐**；管面主导构型 320 + 三域
 *   卡面 120）；
 *   **Mid default = 25×2 + 40 + 20 + 320 = 430 ⊂ [400, 600] 带内**（fan
 *   掩码 ordinal%6<5 保 25/30 + 花卡全量 + 茎生叶全量 + 管不降——掩码带
 *   内判定记档差分④；Step 2「掩码 24-28 → 424-432」带内兑现）；
 *   **Low default = 160 + 20 + 20 = 200 ⊂ [130, 300] 带内**（管降档 160
 *   〔band 上界地板驱动——full 320 + 壳 40 = 360 越上界 300〕+ fan 壳
 *   5×2×2 + 金黄花面壳全量 20）；
 *   foliage = **60 / 50 / 20**（fan only 三档〔Mid 掩码跨卡同施 25 卡〕
 *   ——结构性越 Mid/Low 下界 measured-only 记档第八例〔标准型管面恒 0 ⇒
 *   foliage 面 = fan 卡面 only〕）。
 *
 * 确定性纪律（家族纪律沿用）：全部 rng 消费为无条件固定次数——**2 全株 +
 *   fanCount 5 × 3 + 5 × 6 逐叶 5 + 葶 10 × [1 葶高域 + 2×segs 4 游走 +
 *   branchCount 0 × (3 + 2×segs + 6) + caulineLeafCount 2 × 6 + 花卡 2
 *   （花径域 1 + 舌轮相位 1）] = 2 + 15 + 150 + 230 = 每丛簇 397 次**
 *   （slot-0 48 组合真流闭包实测锁——任何条件跳过消费都违约；零侧枝循环
 *   零迭代零消费）；葶位（fan 绑定/ladder/旋转错位）/头状花卡位/头仰角/
 *   蕾-开门/盘心点阵位/壳卡身份全零 rng（posHash 确定性派生）；档间/
 *   preset 间省略发射不省略消费。原点 = 底部中心（minY 精确 = 0）；每次
 *   调用 new 全部 geometry；变体 jitter 不进 build（Runtime 烘焙域）。
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用）；不修改
 *      coreopsisShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律）；
 *      果不建模（裁定 7 三判据否决第二十四例——瘦果 ~3mm 亚像素 + 观花
 *      资产花主语境 + 无观果权威句）、纺锤状根地下（地下不可见——丛簇扩
 *      展机制以 fanCount + fanBaseRadius 消费承载）、葶上分枝管（FRPS
 *      「上部有分枝」每枝一头变幅——不建管、头数由 scapeCount 承载〔裁定
 *      2〕）、舌状花单片建卡（舌轮 cos8θ 场单卡承载——裁定 1）、盘心单朵
 *      管状花（点阵统计承载）、总苞片/副萼苞单片建卡（总苞环带统计承载）
 *      、谢花褐变头（deadheading 消费态背书——残头少见读向记档
 *      Constraints）、茎生叶柄（无柄直句——柄段归零）、1-2 对侧裂叶变幅
 *      （全缘为常型——absence 沿 oph/hosta 判例）、叶面被毛（微观面归
 *      3b）、自播扩张行为（散布语义归族门/T003 线 Constraints 记档）、
 *      品种域（'Sunburst'/'Sunfire' 重瓣系 + 'Moonbeam'——域外记档归族门
 *      变体线）——均见 profile 模块头。**树高锚同步轮（冻结接口——供
 *      3b）**：材质树高锚 = heightDomain 域中值口径 = COREOPSIS_SLOT0_
 *      PROFILE.heightDomain [0.48, 0.62] 中值 **0.55**（stats.totalHeight
 *      为逐实例涌现值——3b 归一消费单源 = profile 域中值，几何侧零独立
 *      导出）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  COREOPSIS_FAN_LEAF_PARAMS,
  COREOPSIS_HEAD_PARAMS,
  COREOPSIS_SLOT0_PROFILE,
} from './coreopsisShapeProfile';
import type { CoreopsisCardPresetId } from './coreopsisShapeProfile';
import type { HerbShapeProfile } from '../herb/herbShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, posHash, thinStations } from '../shared/treeGeometryMath';
import { emitBarkDomainTube } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 1：头状花卡尺寸米制公式导出 + 柄叶配比派生 helper（3b 材质
//    消费单源——DAG：单源在本文件、3b import 消费禁双写禁硬编码）──

/** 头状花卡宽增益（卡宽 = 花径 × 本值——billboard 余量 30%：舌片端部缺刻
 *  外沿 + 总苞环绿苞边带 + 远距抗锯齿边；**方卡 = 宽长同比**（整头辐射对称
 *  ⇒ 归一卡内坐标各向同性——3b SDF 盘心 discRatio 0.26 / 舌轮半径 / 总苞
 *  环宽全比率直读，花径 4-6cm 逐卡涌现全档精确缩放）。冻结接口 1a 派生基
 *  （coreopsisHeadCardWidthOf 单源公式——vs 先例花卡常量 W_MID 的整头变径
 *  差分：花径域 rng 逐卡涌现 ⇒ 公式导出〔misc 穗面卡同型〕）。 */
const HEAD_CARD_W_GAIN = 1.3;

/**
 * 头状花卡宽（米，方卡 = 宽长同比）：花径 × 1.30 billboard 余量——整头
 * 1:1 真比例（朵级真比例第十一例：花径 4-6cm ⊇ 链下界 3.5cm）+ 舌片端齿
 * /总苞环边带余量。冻结接口 1a（Step 3a/3b 派遣简报冻结名）；3b import
 * 消费禁双写（花径下限守卫 0.02 防退化零宽卡——工程防御面非形态参数）。
 */
export function coreopsisHeadCardWidthOf(headDiameter: number): number {
  return Math.max(headDiameter, 0.02) * HEAD_CARD_W_GAIN;
}

/**
 * 柄叶配比确定性派生（冻结接口 1b——**零 rng 单源，hosta 同构第二消费**：
 * 柄长/叶片长 = COREOPSIS_FAN_LEAF_PARAMS.petioleRatioMin + rand ×
 * petioleRatioSpan ⊂ [0.45, 0.90]（柄比近等主档），rand = fan 叶卡
 * aLeafRand〔第 5 draw 双职能——几何侧卡全长 = 叶片长 × (1 + 本值) 涌现，
 * 3b SDF 侧柄/叶两段分位 = 本值/(1+本值) 同式重派 + GLSL/JS 镜像断言〕；
 * 导出 helper 供 3b import 消费禁双写——几何与 SDF 分位逐位一致的结构性
 * 保证）。
 */
export function coreopsisPetioleRatioOf(rand: number): number {
  return COREOPSIS_FAN_LEAF_PARAMS.petioleRatioMin + rand * COREOPSIS_FAN_LEAF_PARAMS.petioleRatioSpan;
}

// ── 冻结接口 2：四域卡组 v 域分配常量导出（3b 材质按组域门控的单源——
//    域阈值 3.0 / 6.0 / 7.0 族先例同构；管域 [6.0, 6.97] = shared barkEmit
//    皮域原生同址〔D49 #4 禁改写〕；葶系统卡域 = 茎生叶卡（头状花卡后置
//    器官域 [7.0, 9.95] 族锁定）〕──

/** 四域卡组 v 域分配（fan 叶卡 ∥ 葶系统卡〔茎生叶〕∥ 葶管 ∥ 头状花卡） */
export interface CoreopsisCardVDomains {
  /** fan 叶域 [vBase, vTip]（u = 横向 0–1 空间坐标——叶卡位点阵语义；卡内
   *  柄/叶两段分位 = coreopsisPetioleRatioOf(aLeafRand)/(1+ratio)——3b SDF
   *  同式消费） */
  fanLeaf: { vBase: number; vTip: number };
  /** 葶系统卡域（茎生叶卡——无柄缩小档线形-线状披针；u = 横向 0–1 空间
   *  坐标，hosta 茎生叶同构共域） */
  scapeCard: { vBase: number; vTip: number };
  /** 葶管域（emitBarkDomainTube 原生 [6.0, 6.97]——逐管归一弧长；default
   *  单卡消费〔scapeClosesAtAlt true 标准型：foliage 管面恒 0〕） */
  tube: { vBase: number; vTip: number };
  /** 头状花卡域（u = 横向 0–1 空间坐标——整头器官大卡位点阵语义零 s_c 锚；
   *  舌轮 cos8θ 八瓣场/盘心点阵/总苞环/蕾-开门归 3b SDF 内部） */
  head: { vBase: number; vTip: number };
}

/** 四域卡组 v 域常量（冻结导出——3b 材质域门控单源；全网格 v 单调可分：
 *  v < 3 ⇔ fan 叶 / 3≤v<6 ⇔ 葶系统卡〔茎生叶〕/ 6≤v<7 ⇔ 葶管 / v≥7 ⇔ 头状花卡） */
export const COREOPSIS_CARD_V_DOMAINS: CoreopsisCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  head: { vBase: 7.0, vTip: 9.95 },
};

// ── fan 姿态常量（工程设定——金鸡菊差分①「披针-匙形长柄叶中端丛·直立-
//    外展微拱低档」的曲线族实现〔hosta 柄叶二段承接 + 直立-外展增益改写〕；
//    结构常数槽间恒等——fanArch 幅度差分由 profile 域 0.22-0.38 承载）──

/** fan 内叶角抖动（±rad——对生簇生叶列的自然不齐位；每叶恰 1 次 rng） */
const FAN_LEAF_AZ_JITTER = 0.06;
/** 逐叶俯仰抖动（±rad——叶列俯仰散布带；每叶恰 1 次 rng〔misc 同判 5 draw
 *  谱的俯仰位——披针平叶列的层次感〕） */
const FAN_TILT_JITTER = 0.15;
/** 叶宽轴滚转带（±rad——披针平叶面方位散布收敛带；**去扭转位**——披针
 *  平叶扭转弱表达，滚转由微尺度假借面方位自然散布〔misc 同判〕；本常量 =
 *  俯仰抖动的从动收敛带，零独立 rng） */
const FAN_LEAF_ROLL_BAND = 0.3;
/** fanSpread → 叶轴倾角映射增益（工程定档——金鸡菊 1.15：**族内递升谱
 *  〔iris 0.32 / misc 0.42 / oph·zeph 0.62〕的开展端新高档**——中宽放射
 *  52-106° × 披针长柄叶的**低矮外展叶层**读向〔S1 叶层低矮外展 + FOC 叶限
 *  下 1/4-1/3 的开展映射：外叶近水平位 ⇒ 涌现丛径对 clumpWidthRatio
 *  0.75-1.00 等径带的物理兑现〕；Step 3a 探针定档 2026-10-28〔初档 0.85
 *  实测 default w/h 0.439-0.771 越族带下界 0.53 三槽 + 叶层上沿 0.34-0.56×h
 *  越带上沿 ⇒ 0.85→1.05→1.15 两轮抬升：default w/h 抬至 0.49-0.92 主锚
 *  入带（窄丛槽 1/6 微低沿属疏密轴设计端——recorded-band 记档）+ 叶层上沿
 *  压至 0.32-0.55×h〕；回调归本常数不归 profile 域〕 */
const FAN_SPREAD_TILT_GAIN = 1.15;
/** 拱曲段外向分量系数（×fanArch×全长——**微拱外向臂**：misc 0.30 喷泉姿
 *  的中带〔外向分量 = 涌现冠幅第二杠杆——开展叶丛等径带兑现的从动臂〕） */
const FAN_ARCH_OUT_GAIN = 0.42;
/** 拱曲段垂向分量系数（×fanArch×全长——**微拱垂臂**：「直立-外展微拱」
 *  谱内最弱拱带〔弦端垂向分量仍为负——弧内弯曲归 3b SDF 域〕：misc 0.38
 *  弓垂喷泉的收敛端；确定性零 rng） */
const FAN_ARCH_DOWN_GAIN = 0.4;
/** fan 基盘散布的近心密集因子（originR = fanBaseRadius×h×(0.15 + 0.85×rng)
 *  ——基部分枝成丛丛心区密集谱〔族先例同构〕；每 fan 恰 1 次 rng） */
const FAN_ORIGIN_NEAR = 0.15;
/** 丛形方位抖动消费系数（clumpAsymmetry × 0.88——沿族先例量级） */
const FAN_AZ_GAIN = 0.88;
/** 叶微尺度抖动（±比例——逐叶尺度微变奏〔宽长同乘保 aspect 身份〕；第 5
 *  draw 双职能：原始 rng 值即 aLeafRand 宿主，微尺度与柄配比同值派生零
 *  额外消费〔hosta 柄配比 + misc 微尺度的合流双消费——差分①〕） */
const FAN_MICRO_SCALE_SPAN = 0.12;

// ── 葶（细茎多头承体）结构常量（工程设定——金鸡菊差分②「细葶多头高出
//    层」；葶位零 rng 确定性规则 = rank 错位 fan 绑定 + 两档 ladder 梯度）──

/** 葶基半径 rank 梯度（×fanBaseRadius×h——misc CULM_RADIUS_LADDER 先例
 *  同构第七例：**同 fan 双葶的内外环散布**〔10 葶 = 5 fan × 2 的整除直配
 *  ——梯距 0.30/0.62 ⇒ 同 fan 双葶一内一外不重叠〕+ seed 依赖旋转错位保
 *  逐株变化；零 rng） */
const SCAPE_RADIUS_LADDER = [0.3, 0.62] as const;
/** 葶基半径 ladder 旋转盐（seed 依赖错位——posHash 确定性；零 rng） */
const SCAPE_R_SALT = 11.3;
/** 葶轴自铅垂外倾角（度——细茎多头近铅垂微外倾的确定性常量〔零 rng——
 *  游走提供有机变化〕；「茎直立」三源直证的直立单轴工程档） */
const SCAPE_LEAN_DEG = 3;
/** 葶轴游走幅度（randUnit × 此值——细葶柔秆标准档〔族 0.05：misc 粗秆
 *  0.03 收敛端的反向恢复〕；细茎大花头「花头摇曳」的静态微弯基础；每段
 *  2 次 rng） */
const SCAPE_WANDER = 0.05;
/** 葶管顶径锥度（基径 → 顶径比例——细葶缓收分〔头状花承重位〕） */
const SCAPE_TUBE_TAPER = 0.78;
/** 葶管基半径下限（米——Ø 1.8mm 细葶下限防退化；profile 域 0.0022×h ∈
 *  [0.00088, 0.00154] 的下界守卫） */
const SCAPE_RADIUS_FLOOR = 0.0009;

// ── 茎生叶姿态常量（工程设定——对生 1 对低着位茎生叶；caulineLeafT
//    [0.10, 0.30] 低带 + 上部裸葶段 ≥2/3 的谱位）──

/** 茎生叶方位抖动（±rad——对生叶位的自然错开；每叶恰 1 次 rng） */
const CAULINE_AZ_JITTER = 0.6;
/** 茎生叶自铅垂倾角域下限（度——线形小叶贴茎上指姿态） */
const CAULINE_TILT_MIN_DEG = 14;
/** 茎生叶自铅垂倾角域跨度（度——14-40° 斜展带；每叶恰 1 次 rng） */
const CAULINE_TILT_SPAN_DEG = 26;
/** 茎生叶宽轴滚转带（±rad——平叶面方位散布；每叶恰 1 次 rng） */
const CAULINE_ROLL_BAND = 0.35;

// ── 头状花卡姿态常量（工程设定——金鸡菊差分③；仰角/蕾-开门 posHash
//    确定性派生不进 rng 流；舌轮相位 = rng 第 2 draw 折入卡框旋转）──

/** 头状花卡面仰角域下限（度，自铅垂外倾——「平展一轮」S1/S2 双问的舌片
 *  平面语义：花头面朝天为主微外倾〔20-45°——完全朝天平视下零可见的工程
 *  折衷；近帧 1m 斜视 + M3 4-4.5m 俯视双机位可读带〕；posHash 确定性
 *  抽样零 rng） */
const HEAD_TILT_MIN_DEG = 20;
/** 头状花卡面仰角域跨度（度——20-45° 外倾带） */
const HEAD_TILT_SPAN_DEG = 25;
/** 头状花卡面仰角 posHash 盐（逐头确定性抽样——posHash 分通道） */
const HEAD_TILT_SALT = 15.1;
/** 头状花卡心上抬系数（×卡宽——头面坐宿葶顶读向：卡心自葶顶上抬 0.45×
 *  卡宽 ⇒ 卡下沿 ≈ 葶顶微入、上沿 = 头面全幅〔头状花序在茎端单生的挂位〕；
 *  确定性常量零 rng） */
const HEAD_CENTER_LIFT = 0.45;
/** 蕾-开人口门盐（gate = posHash(葶顶, 本盐 + 葶序偏移) < budFraction
 *  0.25 ⇒ 蕾态绿苞球端〔3b 消费面〕——aLeafRand 宿主同值双消费；零 rng
 *  不进流，hyl budFraction 蕾-开门先例同构；**几何侧零读零分支**——门
 *  不进任何发射/烘焙决策〔stats.budCards = 账目面对账计数〕） */
const BUD_GATE_SALT = 9.4;

// ── Low 壳卡常量（族 hx 基壳惯例——zeph/oph/misc 式平面位 + 正交位）──

/** Low fan 壳卡卡高系数（×fan 3D 真包络半径〔自基点最远叶尖〕——emitShell
 *  CardCentered 卡高 = half ⇒ 卡跨 ≈ [−0.05r, +0.96r] ≈ High 叶顶带〔不涨
 *  出 High bbox〔族先例同律〕） */
const LOW_SHELL_HALF_GAIN = 1.05;
/** Low fan 壳卡竖向居中锚位（×卡高） */
const LOW_SHELL_CENTER = 0.46;
/** Low fan 壳卡平面位宽幅系数（×fan 水平外沿 hx——开展叶丛的真实水平剪影宽） */
const LOW_SHELL_PLANE_GAIN = 1.4;
/** Low fan 壳卡正交位宽幅系数（×hx——正交位吞并叶外伸代表域） */
const LOW_SHELL_CROSS_GAIN = 1.25;
/** Low fan 壳卡正交位宽幅下限（×壳半高——体量壳地板防细棍退化） */
const LOW_SHELL_CROSS_FLOOR = 0.2;

// ── LOD 发射计划（档位只改「发射」——候选生成/rng 消费对全档照常；
//   金鸡菊差分④：Mid fan 掩码 ordinal%6<5 保 25/30 + 花卡全量 + 茎生叶
//   全量 + 管不降；Low 管降档 band 上界地板 + fan 壳 + 金黄花面壳全量）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/fan/叶位/葶位/头状花卡候选决策 */
interface CoreopsisLodPlan {
  /** 管径向段（High/Mid = 0 = profile.scape.radial 原值直读〔radial 4 已 =
   *  族圆度下限，无径向降档空间〕；Low = 4——原值同值〔隔站为唯一降档
   *  杠杆——band 上界地板驱动〕） */
  tubeRadial: number;
  /** 管轴向站点抽取步长（1 = 全发射；Low = 2——segs 4 → 5 站 → 3 站 =
   *  2 段 ⇒ 16 面/管） */
  tubeStationStep: number;
  /** fan 叶奇偶位掩码（Mid：ordinal % 6 < 5 → 25/30 保 5/6 + 花卡全量
   *  〔观花资产花卡不掩码判例〕；High/Low false〔Low 走壳卡模式不烘焙
   *  簇内叶卡〕） */
  cardMask: boolean;
  /** Low 壳卡模式：fan 交叉双竖壳 + 金黄花面壳全量；簇内叶卡不烘焙（候选
   *  照常生成） */
  shellCards: boolean;
}

function lodPlanFor(level: ProceduralLevel): CoreopsisLodPlan {
  if (level === 'high') {
    return { tubeRadial: 0, tubeStationStep: 1, cardMask: false, shellCards: false };
  }
  if (level === 'mid') {
    return { tubeRadial: 0, tubeStationStep: 1, cardMask: true, shellCards: false };
  }
  return { tubeRadial: 4, tubeStationStep: 2, cardMask: false, shellCards: true };
}

// ── 中间记录（两段式烘焙：先收集位姿 + rng 值，Y 域权重后烘焙）──

/** 卡位姿记录（fan 叶/茎生叶/头状花卡共用——烘焙阶段按 kind 路由 v 域） */
interface CoreopsisCardPlacement {
  kind: 'fanLeaf' | 'cauline' | 'head';
  /** 根边中点（fan 叶 = 叶基〔fan 基点〕；茎生叶 = 葶轴挂点；头状花卡 =
   *  卡心〔居中卡——烘焙段先沿长轴下移半幅〕） */
  root: THREE.Vector3;
  /** 卡长轴单位向（根 → 尖；头状花卡 = 面内上向 l） */
  dir: THREE.Vector3;
  /** 卡宽轴单位向（已滚转；头状花卡 = 水平切向基绕法线旋转舌轮相位） */
  side: THREE.Vector3;
  /** 卡面法线（side × 弦向 ⇒ winding·normal = +1 严格成立；头状花卡 =
   *  微外倾面法线） */
  normal: THREE.Vector3;
  /** 卡宽（米——头状花卡 = coreopsisHeadCardWidthOf 涌现值，方卡宽长同比） */
  width: number;
  /** 卡长（米） */
  length: number;
  /** 逐卡变奏（fan 叶 ∈ [0,1) rng 宿主〔微尺度 + 柄配比同值派生〕；茎生叶
   *  ∈ [0,1) rng；头状花卡 = 蕾-开门 posHash 同值双消费〔gate < budFraction
   *  ⇒ 蕾态绿苞球端——3b 色层路由，几何侧零读〕） */
  rand: number;
  /** 尖端位移向（已折入弦向〔leafCardOf 弦重参数化〕——本记录恒零向量） */
  arch: THREE.Vector3;
  /** 卡序（fan 内叶序 j + fan 序偏移 / 葶内位序 / 葶序——Mid 掩码位；跨
  *  fan/葶不碰撞） */
  ordinal: number;
}

/** fan 记录（结构账目 + canopy 收割兼容簇表派生基 + Low 壳卡派生基） */
interface CoreopsisFanRecord {
  /** fan 方位角（rad） */
  az: number;
  origin: THREE.Vector3;
  /** fan 展开角（rad——域抽样涌现值） */
  spread: number;
  /** fan 包络半径（自 fan 基点最远叶尖 3D 真包络——canopy 簇表半径 + Low
   *  壳卡半幅派生基；跨档恒等） */
  radius: number;
  /** fan 水平外沿（自 fan 基点最远叶尖的水平距离——开展叶丛的真实水平
   *  剪影宽；Low 壳宽幅基〔zeph/oph/misc 族 hx 基壳惯例〕） */
  hx: number;
  /** fan 外向单位向（簇 dir 源） */
  outward: THREE.Vector3;
}

/** 葶记录（结构账目断言面 + 管发射数据位 + 头状花卡/簇表派生基） */
interface CoreopsisScapeRecord {
  /** 所属 fan 索引（rank 错位确定性选取——零 rng；fanIndex = (s×2)%5） */
  fanIndex: number;
  /** 葶方位角（rad——随 fan 方位 + ladder 基点） */
  az: number;
  /** 葶基点（ladder 两档梯度圆域——零 rng 确定性散布） */
  origin: THREE.Vector3;
  /** 涌现葶高（米） */
  height: number;
  /** 葶管站点/半径序列（发射位——跨档同源） */
  points: THREE.Vector3[];
  radii: number[];
  /** 头状花卡记录位（葶顶直挂——candidates 数组索引；跨档跨卡恒等） */
  head: CoreopsisCardPlacement;
  /** 头状花卡涌现账（花径/舌轮相位——rng 域抽样值；结构账目断言面） */
  headDiameter: number;
  rayPhaseDeg: number;
}

/** 生成结果：合并几何（恰 2 组：管 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface CoreopsisGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 管组（组 0）三角数——葶管（branchCount 0 无侧枝管）；**default 三档
     *  320 → 320 → 160**〔Mid 不降 + Low 降档 band 上界地板〕；foliage 恒
     *  0——葶系统全链路由关闭、管组空 count 0 组仍在 D15 */
    tubeTriangles: number;
    /** fan 叶卡账（Low 壳卡归账 fan 域壳卡） */
    fanLeafCards: number;
    /** 茎生叶卡账（无柄缩小档 2/葶 × 10 = 20；foliage 恒 0） */
    caulineLeafCards: number;
    /** 头状花卡账（1 卡 = 1 头/葶顶生单位；foliage 恒 0〔结构性保证〕；
     *  Low = 金黄花面壳全量 10） */
    headCards: number;
    /** 蕾态人口账（蕾-开 posHash 门确定性计数——gate < budFraction 0.25；
     *  **色层路由非几何二态**〔卡面/位姿与开态端相同——几何侧零读零分支，
     *  本账 = misc newSpikeCards / hyl budPointCards 同构的 3b 人口对账面〕；
     *  foliage 恒 0） */
    budCards: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: CoreopsisCardPresetId;
    /** fan 结构账（方位/基点半径/展开角/包络半径） */
    fans: { azDeg: number; originR: number; spreadDeg: number; radius: number }[];
    /** 葶结构账（fan 绑定/方位/基点半径/葶高/侧枝数〔恒 0〕/茎生叶数/头数 =
     *  着花公式结构计数 1/花径/舌轮相位涌现） */
    scapes: {
      fanIndex: number;
      azDeg: number;
      originR: number;
      height: number;
      branches: number;
      caulineLeaves: number;
      heads: number;
      headDiameter: number;
      rayPhaseDeg: number;
    }[];
    /** canopy 收割兼容簇表（BroadleafClusterStatsRecord 同构：canopy proxy
     *  harvest 消费面〔registry 行归 3c〕；跨档/跨卡恒等——场生成不读
     *  preset/档位；**双层株型簇表**：fan 场 5 行 level 0〔叶丛层〕+ 葶顶
     *  金黄花冠 10 行 level 1〔高出冠层——金黄花层远读身份的 canopy 承载位〕） */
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
     *  摆幅归一直读本值〔静态锚 = profile 域中值 0.55 口径——模块头〕） */
    totalHeight: number;
  };
}

/**
 * 叶/茎生叶卡位姿构造（hosta leafCardOf 同构——**柄叶二段共构单卡 + 直立-
 * 外展微拱曲线族**〔差分①〕；披针-匙形叶形语言归 3b SDF 域）：根边坐宿主
 * 基点、卡轴自铅垂展开 tiltDeg（fan 叶 = fan 平面内叶角）、方位 az、宽轴
 * 滚转 roll；**尖端位移向量（微拱）折入卡框**——纯重参数化：顶点位置与
 * 「dir·L + arch」逐位相同（弦向 dirChord = 卡根→卡尖实际弦），但卡平面
 * 法线 = 实际四边形面（side × 弦向）⇒ winding·normal = +1 严格成立
 * （014.10 修复轮右手基惯例）。卡长 = 弦长（真比例弦长口径——柄+叶片
 * 全长共构弦；段内柄直/叶弯差归 3b SDF 域内画弯）。
 */
function leafCardOf(
  root: THREE.Vector3,
  az: number,
  tiltDeg: number,
  roll: number,
  width: number,
  length: number,
  rand: number,
  archVec: THREE.Vector3,
  ordinal: number,
  kind: CoreopsisCardPlacement['kind'],
): CoreopsisCardPlacement {
  const h = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const dir = UP.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(h, Math.sin(tilt)).normalize();
  const tipVec = dir.clone().multiplyScalar(length).add(archVec); // 卡根→卡尖弦向量（含微拱位移）
  const chord = tipVec.length();
  const dirChord = chord > 1e-9 ? tipVec.multiplyScalar(1 / chord) : dir;
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dirChord, roll).normalize();
  const normal = side.clone().cross(dirChord).normalize();
  return { kind, root, dir: dirChord, side, normal, width, length: chord, rand, arch: new THREE.Vector3(0, 0, 0), ordinal };
}

/**
 * 葶顶头状花卡位姿构造（**零 rng 确定性函数**——金鸡菊差分③：朵级真比例
 * 头状复合花卡·第十七式候选「头状双域卡」；High 烘焙卡与 Low 金黄花面壳
 * 卡同派生源——档间头位一致）：
 * - 卡心 = 葶顶 + UP×(卡宽×0.45)（t 1.0 确定性直挂 + 卡心上抬——头面坐宿
 *   葶顶读向；headsPerScape 1 茎顶单生三源直证）；
 * - **卡面法线 = 微外倾仰角域 20-45° 自铅垂**（posHash 确定性——「平展
 *   一轮」的舌片平面语义：面朝天为主微外倾，近帧斜视可读工程档）；
 * - **舌轮相位折入卡框**：宽轴基（水平切向）绕卡面法线旋转 rayPhase（rng
 *   第 2 draw——8 瓣轮方位个体差；SDF cos8θ 场随卡框旋转，卡框旋转纯重
 *   参数化 winding·normal = +1 保持）；
 * - 卡尺寸 = coreopsisHeadCardWidthOf（花径 ×1.30——**冻结接口 1a 单源
 *   公式**；方卡宽长同比 ⇒ 归一卡内坐标各向同性，3b SDF 三域全比率直读；
 *   头状花卡域 v [7.0, 9.95] 后置器官域）；
 * - aLeafRand = 蕾-开门 gate（posHash 宿主同值双消费——色层路由非几何
 *   二态；几何侧零读零分支）；
 * - ordinal = 葶序（跨 fan 叶序不碰撞）。
 */
function headCardOf(
  top: THREE.Vector3,
  az: number,
  hOut: THREE.Vector3,
  headDiameter: number,
  rayPhase: number,
  scapeTag: number,
): CoreopsisCardPlacement {
  const tiltDeg = HEAD_TILT_MIN_DEG + posHash(top.x, top.y, top.z, HEAD_TILT_SALT + scapeTag * 1.3) * HEAD_TILT_SPAN_DEG;
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const axis = hOut.clone().multiplyScalar(Math.sin(tilt)).addScaledVector(UP, Math.cos(tilt)).normalize();
  const width = coreopsisHeadCardWidthOf(headDiameter);
  const center = top.clone().addScaledVector(UP, width * HEAD_CENTER_LIFT);
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(axis, rayPhase).normalize();
  const dir = axis.clone().cross(side).normalize(); // 面内上向（v 根→尖语义）
  const gate = posHash(top.x, top.y, top.z, BUD_GATE_SALT + scapeTag * 2.1);
  return { kind: 'head', root: center, dir, side, normal: axis, width, length: width, rand: gate, arch: new THREE.Vector3(0, 0, 0), ordinal: scapeTag };
}

/** 卡烘焙（emitCardSpatial 顶点流——u = 卡内横向 0–1 空间坐标〔uPhase=
 *  false：fan 叶/茎生叶 = 叶卡位点阵语义 / 头状花卡 = 整头器官大卡位点阵
 *  语义零 s_c 锚〕）；头状花卡 root = 卡心 ⇒ 根边先沿长轴下移半幅（居中卡
 *  ）；hw = 冠内高度权重（aBend 家族公式消费） */
function bakeCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  randArr: number[],
  bend: number[],
  card: CoreopsisCardPlacement,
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
 * 账目。拓扑：**纺锤状根基部分枝丛双层株型 = fan 发射〔披针-匙形长柄叶
 * 中端丛 30 卡柄叶二段直立-外展微拱——差分①〕→ 葶 rank 错位选取 + 两档
 * ladder 基点〔零 rng——差分②〕→ 葶管游走 + 茎生叶 + 葶顶头状花卡候选
 * 全量生成（花径/舌轮相位 2 rng——不读 preset；零侧枝循环零迭代零 rng）
 * → preset 消费后映射（default 葶系统全链保留 ∥ foliage 葶系统全链路由
 * 关闭——scapeClosesAtAlt true 标准型）→ LOD 发射计划（档位只改发射）
 * → 两段式卡烘焙（Y 域权重）→ minY 贴地**。profile 缺省 = slot-0 标准
 * 组合（锚点回落——单测直调便捷路径）；level 缺省 'high'；preset 缺省
 * 'default'（**preset 只进消费后映射，rng 消费次数与 preset 无关**——
 * coreopsisShapeProfile 模块头设计①②③④）。
 */
export function buildCoreopsisGeometry(
  rng: () => number,
  profile: HerbShapeProfile = COREOPSIS_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: CoreopsisCardPresetId = 'default',
): CoreopsisGeometryResult {
  const lod = lodPlanFor(level);
  const isDefault = preset === 'default';
  /** default = 葶系统全链发射；foliage = 全链关闭（候选照常生成——rng 恒等） */
  const emitScapeSystem = isDefault;
  const tubeRadial = lod.tubeRadial > 0 ? lod.tubeRadial : profile.scape.radial;
  const organ = COREOPSIS_HEAD_PARAMS;
  const leafParams = COREOPSIS_FAN_LEAF_PARAMS;

  const tube: BarkSink = { pos: [], nrm: [], uv: [] };
  const placements: CoreopsisCardPlacement[] = [];
  const fans: CoreopsisFanRecord[] = [];
  const scapes: CoreopsisScapeRecord[] = [];
  const segs = profile.scape.segs;

  // ── 全株形态参数（heightDomain 域 + 基相——各 1 次 rng）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 1
  const phase0 = rng() * Math.PI * 2; // 1

  // ── fan 发射（基部分枝成丛：方位均分 + asymmetry 抖动 + 基盘圆域近心散布）──
  for (let i = 0; i < profile.fanCount; i++) {
    const az = phase0 + (i / profile.fanCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * FAN_AZ_GAIN); // 1
    const originR = profile.fanBaseRadius * totalHeight * (FAN_ORIGIN_NEAR + (1 - FAN_ORIGIN_NEAR) * rng()); // 1
    const spreadDeg = profile.fanSpreadMin + rng() * profile.fanSpreadSpan; // 1
    const spread = THREE.MathUtils.degToRad(spreadDeg);
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const outward = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    /** fan 内叶尖集（3D 真包络半径 + 水平外沿派生——canopy 簇表半径源 +
     * Low 壳卡宽幅基；跨档恒等）；叶轴倾角 = fan 平面内角位 × GAIN + 逐叶
     * 俯仰抖动（misc 同判 5 draw 谱的俯仰位） */
    const leafTips: THREE.Vector3[] = [];
    for (let j = 0; j < profile.fanLeafCount; j++) {
      const width = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight; // 1 宽域
      const bladeLen = width * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1 长宽比域（叶片段长——有柄谱位）
      // 扇内方位偏移：总展开角内均布 + 小抖动（对生簇生叶列的叶位序）
      const leafAz = -spread / 2 + ((j + 0.5) / profile.fanLeafCount) * spread + jitter(rng, FAN_LEAF_AZ_JITTER); // 1
      // 俯仰：面内展开段基 tilt（fanSpread → 叶轴倾角开展映射）+ 逐叶俯仰抖动
      const tilt = leafAz * FAN_SPREAD_TILT_GAIN + (rng() * 2 - 1) * FAN_TILT_JITTER; // 1
      // 第 5 draw 双职能（hosta 柄配比 + misc 微尺度合流）：原始 rng 值即
      // aLeafRand 宿主，微尺度与柄配比同值派生（宽长同乘保 aspect 身份）
      const rand = rng(); // 1
      const micro = 1 + (rand - 0.5) * 2 * FAN_MICRO_SCALE_SPAN;
      const roll = (rand - 0.5) * 2 * FAN_LEAF_ROLL_BAND; // 滚转从动收敛带——零独立 rng
      // 柄叶二段（hosta 同构第二消费）：柄长 = 叶片长 × coreopsisPetiole
      // RatioOf(rand)（零 rng——aLeafRand 确定性派生）；单叶全长 = 柄 + 叶片
      // 共构 = 卡弦长；微拱段（差分①：外向 + 垂向联合位移微幅——直立-外展
      // 微拱低档，弦端垂向分量仍为负；确定性零 rng）
      const petioleLen = bladeLen * coreopsisPetioleRatioOf(rand);
      const totalLeafLen = (petioleLen + bladeLen) * micro;
      const arch = outward
        .clone()
        .multiplyScalar(profile.fanArch * FAN_ARCH_OUT_GAIN * totalLeafLen)
        .addScaledVector(UP, -profile.fanArch * FAN_ARCH_DOWN_GAIN * totalLeafLen);
      const tipVec = UP.clone()
        .multiplyScalar(Math.cos(tilt) * totalLeafLen)
        .addScaledVector(outward, Math.sin(tilt) * totalLeafLen)
        .add(arch);
      const chord = tipVec.length();
      placements.push(
        leafCardOf(
          origin.clone(),
          az,
          THREE.MathUtils.radToDeg(Math.atan2(tipVec.clone().setY(0).length(), Math.max(tipVec.y, 1e-9))),
          roll,
          width * micro,
          chord,
          rand,
          new THREE.Vector3(0, 0, 0),
          i * 100 + j,
          'fanLeaf',
        ),
      );
      leafTips.push(origin.clone().add(tipVec));
    }
    // fan 包络半径 = 自 fan 基点最远叶尖（3D 真包络——开展叶丛的半径 ≈
    // 叶全长量级；canopy 簇表半径 + Low 壳卡半幅的派生基；跨档恒等）；水平
    // 外沿 hx = 同叶尖集的水平距离极值（开展叶丛的真实剪影宽——Low 壳宽幅基）
    let radius = 0.02;
    let hx = 0.01;
    for (const t of leafTips) {
      radius = Math.max(radius, t.distanceTo(origin));
      hx = Math.max(hx, Math.hypot(t.x - origin.x, t.z - origin.z));
    }
    fans.push({ az, origin, spread, radius, hx, outward: outward.clone() });
  }

  // ── 葶系统（scapeCount 10 支——rank 错位确定性选取 fan + 两档 ladder
  //    基点〔双承零 rng——差分②：10 葶 = 5 fan × 2 整除直配，fanIndex =
  //    (s×2)%5 前五葶 + 后五葶双轮全 fan 覆盖〕；候选生成不读 preset；
  //    零侧枝 + 茎生叶 2/葶 + 葶顶头状花卡 1/葶〕──
  const fanStride = Math.max(1, Math.floor(profile.fanCount / profile.scape.scapeCount));
  // ladder 旋转错位（seed 依赖——每丛内外环葶的方位散布保底 + 逐株变化；零 rng）
  const ladderShift = Math.floor(posHash(phase0 * 4.1, 0.37, 0.23, SCAPE_R_SALT) * SCAPE_RADIUS_LADDER.length);
  for (let s = 0; s < profile.scape.scapeCount; s++) {
    const fanIndex = (s * (fanStride + 1)) % profile.fanCount; // rank 错位选取——零 rng
    const fan = fans[fanIndex]!;
    const scapeAz = fan.az; // 葶方位随 fan 方位（族基线：葶方位 = fan 方位）
    const hOut = new THREE.Vector3(Math.cos(scapeAz), 0, Math.sin(scapeAz));
    // 葶基点：两档 ladder 梯度圆域（×fanBaseRadius×h——misc ladder 先例同构
    // 第七例；梯距 0.30/0.62 ⇒ 同 fan 双葶一内一外不重叠；零 rng）
    const originR =
      profile.fanBaseRadius * totalHeight * SCAPE_RADIUS_LADDER[(s + ladderShift) % SCAPE_RADIUS_LADDER.length]!;
    const origin = new THREE.Vector3(Math.cos(scapeAz) * originR, 0, Math.sin(scapeAz) * originR);

    const scapeHeight = totalHeight * (profile.scape.scapeHeightMin + rng() * profile.scape.scapeHeightSpan); // 1
    const baseR = Math.max(totalHeight * profile.scape.scapeRadiusRatio, SCAPE_RADIUS_FLOOR);
    const topR = baseR * SCAPE_TUBE_TAPER;
    // 葶轴：自基点近铅垂抽出（外倾 SCAPE_LEAN_DEG 确定性）+ 细葶柔秆游走
    const lean = THREE.MathUtils.degToRad(SCAPE_LEAN_DEG);
    let d = hOut.clone().multiplyScalar(Math.sin(lean)).addScaledVector(UP, Math.cos(lean)).normalize();
    const pts: THREE.Vector3[] = [];
    const radii: number[] = [];
    let p = origin.clone();
    for (let i = 0; i <= segs; i++) {
      pts.push(p.clone());
      radii.push(baseR + (topR - baseR) * (i / segs));
      if (i < segs) {
        d.add(randUnit(rng).multiplyScalar(SCAPE_WANDER)).normalize(); // 2/段
        p = p.clone().addScaledVector(d, scapeHeight / segs);
      }
    }
    const top = pts[segs]!;
    const pointAt = (t: number): THREE.Vector3 => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
    };

    // ── 侧枝管：**头状单生茎顶零侧枝**（branchCount 0 + branchT = []——
    //    「头状花序在茎端单生」FRPS/MNW/NCS 三源主读〔零值谱位第六例〕；
    //    FRPS「上部有分枝」每枝一头变幅不建管、头数由 scapeCount 承载
    //    〔裁定 2〕；循环零迭代零 rng）──

    // ── 茎生叶卡（caulineLeafCount 2 × 低着位 t [0.10, 0.30]——FOC 叶限
    //    株高下 1/4-1/3 ⇒ 上部裸葶段 ≥2/3 高出裸葶观感承重〔裁定 2〕；每
    //    叶 6 rng = hyl 全 draw 谱；茎生叶 = 基生叶卡 × caulineLeafScale
    //    0.40 无柄缩小档——**无柄 ⇒ 柄段归零直配**〔COREOPSIS_FAN_LEAF_
    //    PARAMS.caulineLeafScale 单源〕）──
    for (let c = 0; c < profile.scape.caulineLeafCount; c++) {
      const root = pointAt(profile.scape.caulineLeafT[c]!);
      const cw = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight * leafParams.caulineLeafScale; // 1
      const cl = cw * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1
      const azC = scapeAz + jitter(rng, CAULINE_AZ_JITTER); // 1
      const tiltC = CAULINE_TILT_MIN_DEG + rng() * CAULINE_TILT_SPAN_DEG; // 1
      const rollC = (rng() * 2 - 1) * CAULINE_ROLL_BAND; // 1
      const randC = rng(); // 1
      placements.push(leafCardOf(root, azC, tiltC, rollC, cw, cl, randC, new THREE.Vector3(0, 0, 0), s * 100 + c, 'cauline'));
    }

    // ── 葶顶头状花卡（headsPerScape 1 顶生直挂——花径/舌轮相位 2 rng 是
    //    organ 组仅有的 rng 消费；仰角/蕾-开门 posHash 零 rng；候选生成
    //    不读 preset——foliage 足额生成后不进烘焙名单）──
    for (let m = 0; m < organ.headsPerScape; m++) {
      const headDiameter = organ.headDiameterMin + rng() * organ.headDiameterSpan; // 1 花径域
      const rayPhase = rng() * Math.PI * 2; // 1 舌轮方位相位（折入卡框旋转）
      const head = headCardOf(top, scapeAz, hOut, headDiameter, rayPhase, s * organ.headsPerScape + m);
      placements.push(head);
      scapes.push({
        fanIndex,
        az: scapeAz,
        origin,
        height: scapeHeight,
        points: pts,
        radii,
        head,
        headDiameter,
        rayPhaseDeg: THREE.MathUtils.radToDeg(rayPhase),
      });
    }
  }

  // ── 管发射（default 侧——foliage 葶系统全链关闭：候选已生成、不发射；
  //    金鸡菊差分④：Mid full 站点不降〔Mid 430 带内降管无预算对价〕+ Low
  //    降档 radial 4〔原值 = 族圆度下限〕× 隔站 2 = 16 面/管 × 10 = 160
  //    ——**band 上界地板驱动的降档必选**〔full 320 + 壳 40 = 360 越上界
  //    300——misc 先例同型第二例；隔站为唯一降档杠杆〕）──
  if (emitScapeSystem) {
    for (const scape of scapes) {
      emitBarkDomainTube(
        tube,
        thinStations(scape.points, lod.tubeStationStep),
        thinStations(scape.radii, lod.tubeStationStep),
        tubeRadial,
      );
    }
  }

  // ── 卡烘焙名单（消费后映射——preset/档位只改这里的进表位；**foliage
  //    葶系统全链路由关闭**：茎生叶/头状花卡候选已足额生成消费 rng，不进
  //    烘焙名单；Mid fan 掩码 ordinal%6<5 保 25/30（每 fan 恰去 1 叶、去位
  //    逐 fan 错开——(100i+j)%6 周期错位）；Low 壳模式簇内叶卡不烘焙
  //    〔金黄花面壳全量 10——金黄花层远读承载；真实头状花卡位姿零重派生〕〕──
  const dom = COREOPSIS_CARD_V_DOMAINS;
  const baked: CoreopsisCardPlacement[] = lod.shellCards
    ? placements.filter((c) => c.kind === 'head') // Low 壳卡模式：金黄花面壳全量（簇内叶卡不烘焙）
    : placements.filter((c) => {
        if (!isDefault && c.kind !== 'fanLeaf') return false; // foliage：葶系统全链关闭
        if (lod.cardMask && c.kind === 'fanLeaf') return c.ordinal % 6 < 5; // Mid fan 掩码 25/30
        return true;
      });

  // ── Y 域（aBend 高度权重派生基——烘焙卡集 Y 域；Low 壳模式并入 fan 域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  for (const card of baked) {
    const y = card.kind === 'head' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
    crownMinY = Math.min(crownMinY, card.root.y);
    crownMaxY = Math.max(crownMaxY, y);
  }
  if (lod.shellCards) {
    for (const fan of fans) {
      crownMinY = Math.min(crownMinY, fan.origin.y);
      crownMaxY = Math.max(crownMaxY, fan.origin.y + fan.radius * LOW_SHELL_HALF_GAIN);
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
  /** 卡中点 Y（aBend 高度权重——头状花卡 = 卡心 / 叶卡 = 根 + 半长） */
  const midYOf = (card: CoreopsisCardPlacement): number =>
    card.kind === 'head' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
  const hwOf = (y: number): number =>
    THREE.MathUtils.clamp((y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);

  if (lod.shellCards) {
    // ── Low fan 壳卡：per fan 交叉双竖壳（fan 平面位——开展叶丛竖剪影 +
    //    正交位——体量位；emitShellCardCentered 簇心竖向居中锚定；半幅 =
    //    fan 3D 真包络 × 1.05 ⇒ 壳跨 ≈ High 叶顶带〔档间 Y 轮廓连续〕；
    //    **宽幅 = hx 基**〔zeph/oph/misc 族 hx 基壳惯例：fan 真实水平外沿
    //    × 1.4 + 微拱外向余量 / 正交位 = max(hx × 1.25, 半幅 × 0.2)——
    //    开展叶丛剪影真宽〕；fan 叶域 v 档间 SDF 同消费；壳卡零 rng）──
    for (const fan of fans) {
      const half = fan.radius * LOW_SHELL_HALF_GAIN;
      const tangent = new THREE.Vector3(-Math.sin(fan.az), 0, Math.cos(fan.az));
      const shellCenter = fan.origin.clone().addScaledVector(UP, half * LOW_SHELL_CENTER);
      const hw = hwOf(shellCenter.y);
      const planeHalfW = fan.hx * LOW_SHELL_PLANE_GAIN + profile.fanArch * FAN_ARCH_OUT_GAIN * fan.radius * 0.3;
      const crossHalfW = Math.max(fan.hx * LOW_SHELL_CROSS_GAIN, half * LOW_SHELL_CROSS_FLOOR);
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, tangent, half, THREE.MathUtils.clamp(planeHalfW / half, 0.08, 0.85),
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 3.3),
        dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, fan.outward, half, THREE.MathUtils.clamp(crossHalfW / half, 0.08, 0.85),
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 4.7),
        dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw,
      );
      fanLeafCards += 2;
    }
    // ── default 金黄花面壳全量（金黄花层身份 Low 保留——观花资产判例：
    //    头状花卡本即整头大卡远读剪影，Low 壳 = 真实头状花卡位姿零重派生
    //    全量 10〔misc 穗面壳同型〕；High 同派生位姿零 rng ⇒ Low 双卡 rng
    //    消费仍逐位恒等）──
    if (isDefault) {
      for (const card of baked) {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.head.vBase, dom.head.vTip, hwOf(midYOf(card)));
        headCards++;
        if (card.rand < organ.budFraction) budCards++; // 账目面对账计数——门不进几何决策
      }
    }
  } else {
    for (const card of baked) {
      const hw = hwOf(midYOf(card));
      if (card.kind === 'fanLeaf') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw);
        fanLeafCards++;
      } else if (card.kind === 'cauline') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.scapeCard.vBase, dom.scapeCard.vTip, hw);
        caulineLeafCards++;
      } else {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.head.vBase, dom.head.vTip, hw);
        headCards++;
        if (card.rand < organ.budFraction) budCards++; // 账目面对账计数——门不进几何决策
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
  //    aLeafRand/aBend 恒 0；foliage 管组空〔count 0——组仍在，D15 免组
  //    膨胀〕）──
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
  if (!geometry) throw new Error('程序化资产 asset_herb_coreopsis 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  // ── canopy 收割兼容簇表（**双层株型簇表**：fan 场 5 行 level 0〔叶丛层
  //    ——开展叶丛质心低置 0.42×半径带〕+ 葶顶金黄花冠 10 行 level 1〔高出
  //    冠层——头状花卡中心的金黄花层 canopy 承载位〕；跨档/跨卡恒等：场
  //    生成不读 preset/档位；registry 行归 3c 合并面〕──
  const fanClusters = fans.map((fan) => ({
    level: 0,
    attachX: fan.origin.x,
    attachY: fan.origin.y,
    attachZ: fan.origin.z,
    cx: fan.origin.x + fan.outward.x * fan.radius * 0.1,
    cy: fan.radius * 0.42, // 开展叶丛质心低置（直立-外展微拱的叶层带——misc 0.40 / hosta 0.45 邻域）
    cz: fan.origin.z + fan.outward.z * fan.radius * 0.1,
    radius: fan.radius,
    dirX: fan.outward.x,
    dirY: 0,
    dirZ: fan.outward.z,
  }));
  const headClusters = scapes.map((scape) => {
    const card = scape.head;
    return {
      level: 1,
      attachX: scape.origin.x,
      attachY: scape.origin.y,
      attachZ: scape.origin.z,
      cx: card.root.x,
      cy: card.root.y,
      cz: card.root.z,
      radius: Math.max(card.width * 0.62, 0.05),
      dirX: Math.cos(scape.az),
      dirY: 0,
      dirZ: Math.sin(scape.az),
    };
  });

  return {
    geometry,
    stats: {
      tubeTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      fanLeafCards,
      caulineLeafCards,
      headCards,
      budCards,
      preset,
      fans: fans.map((f) => ({
        azDeg: THREE.MathUtils.radToDeg(f.az),
        originR: Math.hypot(f.origin.x, f.origin.z),
        spreadDeg: THREE.MathUtils.radToDeg(f.spread),
        radius: f.radius,
      })),
      scapes: scapes.map((s) => ({
        fanIndex: s.fanIndex,
        azDeg: THREE.MathUtils.radToDeg(s.az),
        originR: Math.hypot(s.origin.x, s.origin.z),
        height: s.height,
        branches: 0,
        caulineLeaves: profile.scape.caulineLeafCount,
        heads: organ.headsPerScape,
        headDiameter: s.headDiameter,
        rayPhaseDeg: s.rayPhaseDeg,
      })),
      clusters: [...fanClusters, ...headClusters],
      totalHeight,
    },
  };
}
