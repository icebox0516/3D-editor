/**
 * runtime/procedural/tree/cerasifera/cerasiferaMaterials —— 紫叶李
 * （*Prunus cerasifera* Ehrhart f. *atropurpurea* (Jacq.) Rehd.，asset_tree_cerasifera）
 * 冠卡（花 + 叶双域）/ 皮 / 冠卡影深度材质（T013.2 Step 3b，阔叶族第十六材质实例——
 * **花木族第二成员·彩叶 identity 首例 + 花卡语言首个复制消费者**）。
 *
 * 职责：复制十五先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce
 * 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按紫叶李自己的 Reference Spec 换装——
 * Spec docs/research/cerasifera-reference.md **1.0**（任务书锚点 1.0，开工前已校验
 * 一致；生产一律以「消费摘要」区为准，紫叶色域/花色锚下钻 §5）。
 *
 * 【与几何侧的冻结接口（主代理简报冻结，不得偏离；**偏离清单见文件尾「镜像偏离
 *   记档」——全部为简报明示的设计差异，非契约破例**）】
 *   - 三工厂签名（yedoensis 逐名镜像 + 家族第三工厂 = 深度材质）：createCerasifera
 *     CanopyMaterial(level, preset) / createCerasiferaBarkMaterial(level) /
 *     createCerasiferaCanopyDepthMaterial(level) => MeshStandardMaterial /
 *     MeshDepthMaterial；每次调用全部 new（D17）。**双卡双路由（与 yedoensis 镜像
 *     翻转）**：default = 紫叶长季满冠相（紫叶卡满布 + 零花卡——canopy 工厂叶域
 *     only 配方，花域分支不编译）；blossom = 花季花叶同放混布相（花卡 ~55% + 幼叶
 *     卡 ~40%——v 域双分支全配方）。缺省/'default'/未知 id → default 配方；
 *     'blossom' → blossom 配方。
 *   - Step 2 产物（cerasiferaShapeProfile 单一数据源）：本文件 import 消费仅
 *     CERASIFERA_FLOWER_CARD（cardWidthLengthRatio **0.85 冻结**——横向归一
 *     /0.13 = cardWidth 域中值、各向同性比 ASP = 1/0.85；数值同源非抄写）；
 *     CERASIFERA_CARD_POPULATIONS / 两条 M25 覆盖带 / CerasiferaPresetId 分别归
 *     几何〔3a 卡人口〕/ 3c 像素量化 / 类型面消费，本文件零 import（消费边界注记
 *     ——M25 紫覆盖 0.75–0.90 / 花覆盖 0.40–0.60 见 cerasiferaShapeProfile）。
 *   - **uv 契约（yedoensis 冻结契约逐字镜像）**：花卡 uv.u = 逐卡相位（序内同值，
 *     **不得当横向空间坐标用**——011.6 缺陷根因）；横向重建走平移不变方案 A：
 *     s = dot(风前 position, normalize(cross(UP, 卡法线)))/0.13。**v 域分配冻结：
 *     花卡域 v∈[0.0,6.0) / 叶卡域 v∈[6.0,7.0)**——材质域阈值 6.0；叶域归一
 *     (v−6.0)/0.97（顶边 0.03 安全边，koe 果域同款）。蕾/开瓣区分 = 花域内 SDF
 *     子域（逐点 hash 子域，非 v 分域）。花域 v 采原始域坐标平移不变场消费。
 *   - attribute 接线：树位 vTreePos（风前 position）/ 卡法线 vCardNrm（原始 normal
 *     attribute——花卡横向重建专用；**卡法线与 UP 非共线为几何侧卡姿态前提**，
 *     合并对账项②）；aSeed/aBend 契约字段沿用（aLeafRand 卡身份——紫度域宽键控）；
 *     树高锚 = 1/树高——**≈6.0m 预定锚（×0.16667；slot-0 目标 ≈6 m 域中值，比
 *     yedoensis 9.2584m 矮一档）——sophora 同步轮先例：3c Stage 实测后同步回调，
 *     本文件为预定初值记档**；冠基 2.0m 工程占位（同轮核对）。两卡同渲干皮故树高
 *     锚与 preset 无关。
 *   - 深度材质同源 GLSL：SDF alpha 与表面材质共享同一 GLSL 字符串
 *     （shadow-visual-sop §1.4）；表面/深度 vTreePos/vCardNrm 同名同值接线；深度
 *     材质不随卡分叉（v 域双分支恒在——**Runtime 跨卡共享一份深度材质**，koe 先例
 *     「深度色无关跨卡共享」同款）。
 *
 * 【花卡 SDF——花卡语言首个复制消费者（方法复制 yedoensis 方案 A 平移不变结构；
 *   朵级语言按本资产改写，限定文件内最小扩展）】
 *   结构 = **单生朵点阵 + 朵级五瓣波缘场**两层平移不变 SDF（全 ALU 零噪声）：
 *   ① 横向重建 cerFSpread：花卡 uv 无横向空间坐标（u = 逐卡相位）→ 取绝对横向量
 *      s = dot(position, 卡水平轴)/0.13（卡水平轴 = normalize(cross(UP, 卡法线))；
 *      /0.13 = 花卡宽域 0.10–0.16 中值归一——冻结接口单源消费；±号对 |s| 结构
 *      无关）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm =
 *      原始 normal）。
 *   ② 单生朵点阵 cerFSite（**1 卡 = 1 朵单生花（稀 2 朵并生）**——FRPS「花1朵，
 *      稀2朵」Verified 的统计实现；vs yedoensis 斜枝列梳 + 伞形团链——花密度结构
 *      低一档）：行距 0.94–1.02 + 行内点距 0.95–1.04 + 行错位逐行 hash（沿枝散布
 *      读向）→ 1×1 卡窗期望 ≈1 朵（中位 1 朵 / 少数 2 朵并生 / 少数空卡）；
 *      93% 点有花（缺席 = 花间空隙——「花间见叶」读向）；视觉簇由相邻卡成群
 *      （Spec §4 照片双问小簇 2–5 沿枝散布——单生机制 + 短枝密布兼容记档）。
 *   ③ 朵级五瓣波缘场（**朵级直接驱动 alpha**——单生花卡的必然：卡级内容 = 朵级
 *      本身，无 yedoensis「团级 alpha + 朵级色层」两层结构；影 pass 档 SIMPLE 版
 *      仍去瓣级细节——影 pass 不吃瓣级账同判）：单瓣 5 枚平开（FRPS/照片双问
 *      Verified）——免 atan 复数幂 cos5θ（yedoensis 朵级场镜像）+ **瓣缘波状载波
 *      cos25θ**（FRPS「花瓣白色，长圆形或匙形，边缘波状」——每瓣 5 波的径向起伏；
 *      vs yedoensis 瓣端下凹缺口）；瓣缘半径场 r(θ) = Rb·(0.55 + 0.36·P^0.6 +
 *      0.05·P^1.5·cos25θ)（P = 五瓣波——波状项门控于瓣身，瓣间谷无波）。
 *   ④ **朵径比记档（简报「朵径比按 CERASIFERA_FLOWER_CARD」的工程化读向）**：真
 *      实比例尺 = 花径 2–2.5cm / 卡宽 0.10–0.16m = 0.15–0.19（Verified——身份比例
 *      尺记档：小于 yedoensis 花径 3–3.5cm 一档 + 卡宽小一档，朵级统计 1 朵/卡 vs
 *      3–4 朵/团簇双承载）。真实比例尺直绘 → 卡填充 ≈2%，M25 花覆盖带 0.40–0.60
 *      结构性不可达 → **绘制尺寸 = 满卡 billboard 放大**（瓣展端 Rb 0.30–0.36 ≈
 *      0.60–0.72 卡宽——工程设定，M25 带的卡内贡献面锚定；与 yedoensis「真簇 2×
 *      映射」同为卡抽象非逐 cm 复刻；朵盘直径与 yedoensis 团径 0.36–0.48 卡宽同
 *      量级——卡缘截断统计同类记档）。3c 像素量化偏差回调 blossom 配比（profile
 *      既定回路）。
 *   ⑤ 蕾深粉-洋红 → 开瓣白-淡粉晕双层（atropurpurea 系偏粉端——vs yedoensis 白
 *      主调 + 蕾淡粉）：逐点 hash < budFrac → 蕾（0.40–0.45·Rb 实盘，深粉-洋红
 *      ×(0.82,0.42,0.56)）；budFrac = 0.22 + 0.14·冠面带场（偏粉端——蕾比带
 *      0.22–0.36 高于 yedoensis 0.16–0.29 一档）；逐朵白-淡粉谱位乘子（不越淡
 *      粉端）。花梗细位：下伸细带（FRPS 花梗 1–2.2cm 读向）×(0.30,0.16,0.15)
 *      暗红（小枝暗红 FRPS 同调——近景弱表达档）；蕊盘黄（雄蕊 25–30 读向）。
 *      萼筒钟状形态不做（无色值证据不编造——Spec §4 近景弱位记档）。
 *
 * 【紫叶 identity 色域对账（Spec §5.1——彩叶首例卡色锚）】
 *   - **叶基色（default 卡 = 成叶 claret 紫红主锚）** #6f2637（sRGB；hue ≈346°、
 *     R−G = 73、亮度 ≈62——Bean's「changing later to claret colour」成叶主锚 +
 *     照片双问「dark reddish-purple to bronze-purple」紫红主调带；**库内首个非绿
 *     叶卡色——远冠第三色相**；三处同源之一：本文件 CERASIFERA_LEAF_CARD_COLOR
 *     ↔ BROADLEAF_CANOPY_CROWN_PRESETS default 行〔3c 接线〕↔ meta presets
 *     swatch〔3a〕）。GLSL 端绝对赋值（线性空间字面量）。
 *   - **blossom 叶端 = 嫩叶宝石红** #a93347（Bean's「tender ruby-red」新叶端——
 *     花季幼叶同框证据；亮度 ≈89 比 claret 亮 +43%、B/R 比降 = 更红亮——三段序列
 *     新叶端；模块内常量，冠色行消费归 3c 对账）。
 *   - **紫度品种域宽（铜红–深紫近黑，Spec §5.1 Verified）→ aLeafRand 键控卡间
 *     微变幅，不立槽轴/卡位**：default 叶 hue 两端 mix(铜红端 ×(1.09,0.95,0.85) ↔
 *     深紫端 ×(0.90,0.95,1.15))（通道摆幅 ≤15% 纪律）+ 明度 0.88–1.06（深紫近黑
 *     端一并承载——**叶色三段序列的卡间统计表达**：新晾铜红端 ↔ 老叶暗紫端，段
 *     极值不逐卡建模）；blossom 幼叶端同构窄幅。
 *   - **两面色差**（FRPS 原种机制 Verified + 紫叶系映射 Inferred——profile 消费
 *     摘要）：上面深紫红 / 下面淡紫灰——背面 ×(1.12,1.32,1.55)（B 主导提亮 = 淡
 *     紫向、G 中抬 = 灰读向〔饱和度降〕、R 最小抬；纯 ALU 零采样零分支）+ 两面糙
 *     度差 +0.07（下面沿中脉柔毛——FRPS 机制）。
 *   - **背光透射红紫光晕**（Spec 照片双问「highly translucent when backlit,
 *     glowing red-purple」承重）：透射峰值 **0.34**（家族值域链顶档：朴 0.30 <
 *     栾 0.32 < 国槐 0.325 < 东京樱花 = 乌桕 0.33 < 银杏 0.34 = **紫叶李**——
 *     「highly translucent」双问上取）+ 透射色 (0.95,0.28,0.44) 红紫（R 主导 B
 *     次之——红紫光晕直读）；花域弱透射 0.16 暖粉白（花瓣薄透——工程设定）。
 *
 * 【叶 SDF——圆钝锯齿缓载波单级版（zelkova 单频法低频缓幅变体，资产侧新形）】
 *   - 包络：椭圆/卵/倒卵逐叶变奏（FRPS「叶片椭圆形、卵形或倒卵形」Verified——
 *     指数 0.90–1.20 逐叶 rand，峰 v 0.45–0.55）+ 变指数收口 mix(0.82→1.18)
 *     （基部楔形或近圆形 0.82 / 先端急尖 1.18——vs yedoensis 圆基 0.78/骤尾尖
 *     1.30 两端各钝一档）。
 *   - **圆钝锯齿缓载波单级**（FRPS「边缘有圆钝锯齿，有时混有重锯齿」——主锚圆
 *     钝单级，混重锯齿不入主锚）：载波 2π·7.5 = 47.12（7.5 齿/侧）pow **1.9 圆
 *     钝**（vs zelkova pow 2.6 尖头 / 朴 2.0 圆钝——略钝于朴）+ 低频缓幅调制
 *     sin(v·7.85)（1.25 周期 × 摆幅 0.80+0.20——「缓」幅）；峰幅 0.022 = 坡宽
 *     0.04 的 55%（缓幅档——vs zelkova 75% 顶格）；齿布全缘端部渐隐（zelkova
 *     同型 gate）。**vs yedoensis 尖锐重锯齿两级载波（56.55/131.9）不串种**。
 *   - Mid = **圆钝齿带版**（koe 羽片带版镜像判例：中距细齿亚像素化 → 粗齿带剪影
 *     保圆钝齿身份——载波 2π·4.5 = 28.27 pow 2.0 峰幅 0.026，去缓幅调制）；Low =
 *     SDF_LOW 去载波（包络逐字同源——去细节不改形）。
 *   - 脉型（侧脉 5–8 对 FRPS Verified——中距档弱表达，High）：中脉亮带 0.40 +
 *     侧脉 6.5 对（载波 40.84）0.26 权重（叶小于 yedoensis——弱一档）；脉淡红
 *     读向 ×(1.48,1.22,1.08)（紫叶脉淡红——工程设定近景弱档）。
 *   - roughness 0.64（叶质未载——家族 0.62–0.72 中带，紫叶面相微泽端记档）。
 *
 * 【树皮第 18 语言同系变体——红褐-暗灰/暗褐基 + 横纹皮孔带 + 光泽降档（Step 1
 *   裁定 5：机制同系复用不立第 19）】
 *   - 基色 #77645e（NC State「red-brown to dark gray and smooth」+ 品种页「dark
 *     brown」——R−G = 19 红褐偏移〔vs yedoensis #88867f R−G = 2 中性灰向〕+ 亮度
 *     ≈105 暗一档〔暗灰/暗褐端〕；亮度链：**紫叶李 105** < 榉 122 < 东京樱花
 *     134 < 栾）+ 单色调微变 ±5%（1× vnoise）。
 *   - **横向皮孔纹带**（机制同系——NC State「many horizontal lenticels」Verified
 *     = yedoensis 同型；参数域谱系内偏移去相关）：16×58 格（vs yedoensis 18×64）
 *     + u 向拉长（×0.58/2.40 椭圆比）+ 微斜错落 0.34 + 55% 格有带 + 深色
 *     ×(0.75,0.73,0.72)；**干侧显纹**（6m 档门控 1.9–3.1——3c 实测同步轮核对）。
 *   - **光泽降档**：roughness **0.74**（Spec 皮相证据无 glossy 词——「光泽不强调」
 *     Step 1 裁定措辞；vs yedoensis 0.60 光泽档显著高糙 = 降档，vs 家族光滑族
 *     0.87–0.93 仍低——中间档工程设定）；纹带 +0.04 微糙。
 *   - 小枝两档（fraxinus 两档先例语法，FRPS「枝条暗灰色…小枝暗红色，无毛」双段
 *     Verified）：**当年生小枝暗红** ×(1.30,0.80,0.78)·0.60（最高位 × 最低弧长）
 *     + 老枝暗灰 ×(0.88,0.92,0.97)·0.45（中位过渡——vs yedoensis 淡紫褐/嫩枝绿
 *     对）；门控 2.6/4.0 与 1.4/2.6（6m 档预定——3c 实测同步轮核对）。
 *   - 干基暗化（家族惯例低调项 ×0.6 档，High）；苔藓/地衣不做（不做不编造）；
 *     老干纵裂不进（中龄公园准入口径——Step 1 裁定同 yedoensis 处理）；微起伏
 *     归几何层（barkRelief 0.012 profile 承载）。
 *
 * 【风动两层 + 花叶双档（uv.y 域路由——卡种差异化记档）】
 *   整树缓摆 ~0.20Hz / 顶部 ~3.4cm（aSeed 相位，hash 常数 97.433/71.277 与十五先
 *   例相位流去相关）+ 卡级快颤**两档**（uv.y ≥ 6.0 域开关）：**花卡 = 高频低幅颤
 *   档**（19–29 rad/s ≈ 3.0–4.6Hz × ≤4mm——单生花 + 花梗轻质读向）/ 叶卡 = 中频
 *   中幅（13–19 rad/s × ≤6.5mm）；aBend 权重（卡根≈0 尖大）。**树高锚 6.0m 预定
 *   （×0.16667——比 yedoensis 9.2584m 矮一档：摆幅 0.042→0.034 缩档 + 频率
 *   1.15→1.25 微升——小树短杠杆读向记档；3c Stage 实测同步轮回调）**。风动三档
 *   两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【分档记档（3 工厂；canopy 键维度 = level × preset，bark/depth = level）】
 *   - canopy default：叶域三档 = High 全形（圆钝齿 + 脉 + 叶团）/ Mid 齿带版 +
 *     去叶脉/叶团（透射 High/Mid 保留——逆光紫晕中距读向）/ Low SDF_LOW + 去透射
 *     + 片元零噪声（花域分支不编译——default 零花卡）。
 *   - canopy blossom：花域 High = 朵级五瓣波缘场 + 蕊盘 + 蕾双层 + 花梗暗红；
 *     Mid/Low = 花域 SIMPLE（盘级 alpha——中距瓣级亚像素，影 pass 同版）；叶域
 *     与 default 同构（色端 = 嫩叶宝石红——preset 键控）。
 *   - bark：High/Mid = 纹带 + 色调 + 小枝两档（+High 干基暗化）；Low = 色调均值化
 *     + 当年生暗红档（远距剪影项），1×→0× 噪声。
 *   - depth：leaf SDF 档内同步（Mid = SDF_MID 齿带版 / Low = SDF_LOW）+ 花域
 *     SIMPLE 版三档同体 + 干皮实心守卫（aLeafRand ≡ 0 → step(0.0001) mix，
 *     platanus 先例）；**不随卡分叉**（v 域双分支恒在——Runtime 跨卡共享一份）。
 *   - customProgramCacheKey：'cerasifera:canopy'[:level][:blossom] /
 *     'cerasifera:bark'[:level] / 'cerasifera:canopy-depth'[:level]（12 键全异；
 *     cerasifera 前缀不与十五先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy blossom High 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× +
 *     圆钝齿 SDF ≈2× + 脉 ≈1.5× + 透射/两面/hue ≈2× ≈ **9×**（与 yedoensis 叶
 *     路径同量级）；花路径 = 点阵场 ×2（片段 + 花梗色位）≈ 2.5× + 五瓣波缘场
 *     （复数幂 z⁵ + u⁵ 双套 ≈ 6 复乘 + hash）≈ 3.5× + 色合成 ≈1.5× ≈ **7.5×**
 *     → **9×**（波缘复数幂第二套 = 本资产花路径增量，High 档独有——Mid/Low/
 *     depth 全去）；Mid ≈ 5.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 纹带格 ALU ≈ 1× ≈ **4×** / Low ≈ 1×；
 *   - 深度片元 = 点阵场 + 叶 SDF 纯 ALU ≈ **5×**，**零噪声采样**（SDF/花卡字符
 *     串零 facVnoise——保护性约束，引入即深度编译暴雷）；
 *   - 顶点 = 两次 sin + 一次法线乘（uv.y 域开关 mix），无循环。
 *
 * 【镜像偏离记档（vs yedoensis 逐名镜像的设计差异——简报明示项，非契约破例）】
 *   ① **双卡角色镜像翻转**：default = 叶域 only（紫叶满冠——花域分支不编译）/
 *      blossom = v 域全域（花 + 幼叶）——yedoensis default 全域 / foliage 叶域
 *      的镜像（花叶同放类 vs 先花后叶类，Step 1 裁定 1）；缺省路由 = default。
 *   ② **叶域 GLSL 两卡异色同构**（vs yedoensis 逐字同源）：preset 键控叶色端——
 *      default claret / blossom 嫩叶宝石红（简报「材质按 preset 键控叶色端」明示
 *      ——紫叶 identity 的双卡三段序列表达）；SDF 与结构段两卡逐字同源。
 *   ③ 花卡 SDF = 单生朵点阵 + 朵级波缘场（vs yedoensis 枝列梳 + 伞形团链 + 朵级
 *      色层）——1 卡 1 朵（稀 2）简报明示；朵级直接驱动 alpha（卡级 = 朵级）。
 *   ④ 树高锚 6.0m / 冠基 2.0m / 皮门控 1.9–3.1/2.6–4.0/1.4–2.6 = 预定初值
 *      （sophora 同步轮先例——3c Stage 实测后同步回调记档，非冻结数）。
 *
 * 【契约缺口候选（归 013 族级收口；本文件零公共抽象扩展）】
 *   ① 点阵朵数的逐卡相位统计近似（「1 朵稀 2」为统计实现非逐卡精确——yedoensis
 *      朵格统计同型缺口）；
 *   ② 朵径满卡 billboard 放大 + 朵级卡缘截断（真花径/卡宽 0.15–0.19 Verified 为
 *      身份比例尺记档——绘制尺寸工程放大，M25 花覆盖带锚定 + 3c 配比回调回路承载；
 *      平移不变场下朵心近卡缘的花盘被卡边直线截断——yedoensis 团级 blob〔直径
 *      0.36–0.48 卡宽〕同型截断先例，近景读为花间遮挡记档）；
 *   ③ 树高锚 6.0m 预定 + 冠基 2.0m 工程占位（3c Stage 实测同步轮回调——sophora
 *      先例；yedoensis 已收口对照 = 0.1080 实测锚）；
 *   ④ 花卡 v 域满铺假设（卡 v 跨度 ≈1 域单位——平移不变场对任意窗口稳健；若 3a
 *      采非 1 单位跨度需密度对账——合并对账项①）；
 *   ⑤ 卡法线与 UP 非共线前提（近水平法线卡横向重建退化——3a 卡姿态契约项，
 *      合并对账项②）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行（BROADLEAF_CANOPY_CROWN_PRESETS
 *   紫红行）与 meta swatch 归 3c/3a 后续接线，本文件只出常量。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { CERASIFERA_FLOWER_CARD } from './cerasiferaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`cerasifera 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（cerasiferaShapeProfile 单一数据源——数值同源非抄写）──────────────

/** 花卡宽域中值（横向归一分母）：cardWidthMin + cardWidthSpan/2 = 0.10+0.03 = 0.13 */
const CER_CARD_W_MID =
  CERASIFERA_FLOWER_CARD.cardWidthMin + CERASIFERA_FLOWER_CARD.cardWidthSpan / 2;
/** 卡各向同性比（t 单位/s 单位物理换算）：卡长/卡宽 = 1/cardWidthLengthRatio = 1/0.85 */
const CER_CARD_ASP = 1 / CERASIFERA_FLOWER_CARD.cardWidthLengthRatio;

// ── 卡基色（三处同源：本文件 ↔ CROWN_PRESETS 行〔3c 接线〕↔ meta presets swatch〔3a〕）──

/**
 * 叶卡基色（default）：claret 紫红 #6f2637（hue ≈346° / R−G = 73 / 亮度 ≈62——Bean's
 * 成叶主锚 + 照片双问紫红-青铜带；**库内首个非绿叶卡色——远冠第三色相**）。
 * blossom 叶端（嫩叶宝石红）见 CERASIFERA_TENDER_LEAF_COLOR（模块内——冠色行归 3c）。
 */
export const CERASIFERA_LEAF_CARD_COLOR = 0x6f2637;
/**
 * 花卡基色（blossom 构造色）：粉白 #f3dfe6（R−G = 20 偏粉端——vs yedoensis #f0e8ec
 * R−G = 8 白主调；开瓣白-淡粉晕主调，蕾深粉端在 GLSL 乘子层——不入基色）。
 */
export const CERASIFERA_FLOWER_CARD_COLOR = 0xf3dfe6;
/** blossom 叶端基色：嫩叶宝石红 #a93347（Bean's「tender ruby-red」新叶端——亮度比 claret +43%、红亮读向） */
const CERASIFERA_TENDER_LEAF_COLOR = 0xa93347;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(CERASIFERA_LEAF_CARD_COLOR);
const tenderLinear = new THREE.Color(CERASIFERA_TENDER_LEAF_COLOR);
const flowerLinear = new THREE.Color(CERASIFERA_FLOWER_CARD_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整树缓摆（aSeed 个体相位）+ 卡级快颤两档（uv.y 域路由——花卡
 * 高频低幅颤档 / 叶卡中频中幅；单生花轻质读向与叶档差异化记档）。公式方法沿先例
 * 验收配方；数值记档：hash 常数 97.433/71.277（与十五先例相位流去相关）+ 树高锚
 * **6.0m 预定**（×0.16667——slot-0 目标 ≈6m 域中值，比 yedoensis 9.2584m 矮一档；
 * 摆幅 0.034 / 频率 1.25 相应缩档——**3c Stage 实测同步轮回调，sophora 先例**）。
 */
const CER_WIND = /* glsl */ `
// cerasifera wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float cerWindPhase = fract(sin(aSeed * 97.433 + 5.3) * 43758.5453);
float cerWindH = clamp(position.y * 0.16667, 0.0, 1.0); // /6.0m 预定锚（slot-0 目标 ≈6m 域中值——比 yedoensis 9.2584m 矮一档；3c Stage 实测同步轮回调）
float cerSway = cerWindH * cerWindH * 0.034 * sin(uTime * 1.25 + cerWindPhase * 6.28318 + cerWindH * 1.4); // 摆幅 0.042→0.034 + 频率 1.15→1.25（小树短杠杆缩档记档）
// 卡级快颤两档（uv.y 域路由——冻结 v 契约消费）：花卡高频低幅（19–29 rad/s × ≤4mm——单生花+花梗轻质）/ 叶卡中频中幅（13–19 × ≤6.5mm）
float cerCardTier = step(6.0, uv.y); // 0 = 花卡 / 1 = 叶卡
float cerFlutterPhase = fract(sin((aSeed + aLeafRand) * 71.277 + 7.6) * 43758.5453);
float cerFlutterAmp = mix(0.004, 0.0065, cerCardTier);
float cerFlutterW = mix(19.0 + 10.0 * cerFlutterPhase, 13.0 + 6.0 * cerFlutterPhase, cerCardTier);
float cerFlutter = aBend * cerFlutterAmp * sin(uTime * cerFlutterW + cerFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (cerSway + cerFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(cerSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * cerFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const CER_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────────

/**
 * 紫叶李单叶覆盖率（叶卡 uv：u 横 0–1 空间坐标 / v 域 [6,7) 归一 0 基 → 1 先端；
 * 长宽比 1.5–2.0 归几何侧，SDF 只管包络）：椭圆/卵/倒卵逐叶变奏包络 + 基部楔形-
 * 近圆形收口 + 先端急尖 + **圆钝锯齿缓载波单级**（zelkova 单频法低频缓幅变体——
 * vs yedoensis 尖锐重锯齿两级不串种）；**零 facVnoise 引用是深度材质不挂噪声库的
 * 前提（引入即深度编译暴雷——保护性约束）**；返回近似符号距离的覆盖率坡
 * （edge/0.04——单叶卡家族坡宽口径）。
 */
const CER_LEAF_SDF = /* glsl */ `
float cerLeafAlpha(vec2 cerLUv, float cerLRand) {
  vec2 cerLP = vec2(cerLUv.x - 0.5, cerLUv.y);
  float cerLPow = mix(0.90, 1.20, fract(cerLRand * 3.913 + 0.37)); // 椭圆↔卵↔倒卵逐叶变奏（峰 v 0.45–0.55——FRPS「椭圆形、卵形或倒卵形」Verified）
  float cerLEnvSin = sin(3.14159 * pow(clamp(cerLP.y, 0.001, 0.999), cerLPow));
  float cerLEnv = 0.5 * pow(cerLEnvSin, mix(0.82, 1.18, smoothstep(0.30, 0.94, cerLP.y))); // 基部楔形-近圆 0.82 → 先端急尖 1.18（vs yedoensis 0.78/1.30 两端各钝一档）
  // 圆钝锯齿缓载波单级（zelkova 单频法低频缓幅变体）：7.5 齿/侧 pow1.9 圆钝（略钝于朴 2.0）+ 低频缓幅调制 1.25 周期
  float cerLTooth = pow(0.5 + 0.5 * cos(cerLP.y * 47.12 - cerLRand * 6.28), 1.9);
  float cerLMod = 0.5 + 0.5 * sin(cerLP.y * 7.85 - cerLRand * 6.28); // 低频齿深调制（缓幅 0.80+0.20——vs zelkova 0.72+0.28）
  float cerLGate = smoothstep(0.02, 0.10, cerLP.y) * (1.0 - smoothstep(0.88, 0.96, cerLP.y)); // 齿布全缘端部渐隐（沿 FRPS「边缘有圆钝锯齿」全域）
  float cerLSerr = (cerLTooth * (0.80 + 0.20 * cerLMod) - 0.5) * 0.044 * cerLGate; // 峰幅 0.022 = 坡宽 55%（缓幅档——vs zelkova 75% 顶格）
  float cerLEdge = cerLEnv + cerLSerr - abs(cerLP.x);
  return clamp(cerLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Mid 档叶形覆盖率（SDF 单一来源第二变体——**圆钝齿带版**，koe 羽片带版镜像判例：
 * 中距 7.5 齿/侧细齿在 6–16m 观距亚像素化 + alphaToCoverage 半透明边 → 碎点/纱窗
 * 风险——中距身份 = 粗齿带剪影〔4.5 齿/侧〕保圆钝齿辨识）；与 High/Low 并列同
 * 函数名同签名，深度材质按档取用。包络/收口/变奏三项与 High 逐字同源；去缓幅
 * 调制（粗带统计即可）。零 facVnoise（深度同源前提）。
 */
const CER_LEAF_SDF_MID = /* glsl */ `
float cerLeafAlpha(vec2 cerLUv, float cerLRand) {
  vec2 cerLP = vec2(cerLUv.x - 0.5, cerLUv.y);
  float cerLPow = mix(0.90, 1.20, fract(cerLRand * 3.913 + 0.37)); // （与 High 逐字同源）
  float cerLEnvSin = sin(3.14159 * pow(clamp(cerLP.y, 0.001, 0.999), cerLPow));
  float cerLEnv = 0.5 * pow(cerLEnvSin, mix(0.82, 1.18, smoothstep(0.30, 0.94, cerLP.y)));
  // 圆钝齿带版（Mid）：4.5 齿/侧粗带 pow2.0（峰幅 0.026）——去缓幅调制（中距细齿亚像素 → 粗带剪影）
  float cerLTooth = pow(0.5 + 0.5 * cos(cerLP.y * 28.27 - cerLRand * 6.28), 2.0);
  float cerLGate = smoothstep(0.02, 0.10, cerLP.y) * (1.0 - smoothstep(0.88, 0.96, cerLP.y));
  float cerLSerr = (cerLTooth - 0.5) * 0.052 * cerLGate; // 峰幅 0.026 = 坡宽 65%（粗带档）
  float cerLEdge = cerLEnv + cerLSerr - abs(cerLP.x);
  return clamp(cerLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Low 档叶形覆盖率（SDF 单一来源分档——与 High 版同函数名同签名，深度材质按档取
 * 用）：包络 + 变奏即可——去齿载波（**锯齿细化**：远距齿不可辨 Spec §7 牺牲顺序
 * 首位；片元零噪声先天成立）。包络/收口/变奏三项与 High 逐字同源（档间叶形身份
 * 一致的去细节不改形原则）。
 */
const CER_LEAF_SDF_LOW = /* glsl */ `
float cerLeafAlpha(vec2 cerLUv, float cerLRand) {
  vec2 cerLP = vec2(cerLUv.x - 0.5, cerLUv.y);
  float cerLPow = mix(0.90, 1.20, fract(cerLRand * 3.913 + 0.37)); // （与 High 逐字同源）
  float cerLEnvSin = sin(3.14159 * pow(clamp(cerLP.y, 0.001, 0.999), cerLPow));
  float cerLEnv = 0.5 * pow(cerLEnvSin, mix(0.82, 1.18, smoothstep(0.30, 0.94, cerLP.y)));
  float cerLEdge = cerLEnv - abs(cerLP.x); // 去齿载波（cerLRand 保留双参签名沿家族契约、Low 不用）
  return clamp(cerLEdge / 0.04 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────────

/**
 * 花卡结构核心（方案 A 平移不变——011.6 修复轮结构镜像 + 单生朵点阵语言）：
 * cerFSpread = 横向坐标重建；cerFSite = 单生朵点阵（单返回 packed vec4 =
 * (横向距 l, 纵距 lv·ASP, 逐点 hash, 存在门)——单返回零 out 参，X4000 规避纪律）；
 * **零 facVnoise**（inline sin-hash ALU——深度同源红线）。v 采原始域坐标（平移
 * 不变场——卡内任意 v 窗口统计等价，对几何卡 v 基位稳健）。
 */
const CER_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A）：花卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/卡宽中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关）。表面/深度两材质
// 同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float cerFSpread(vec3 cerFWPos, vec3 cerFWNrm) {
  return dot(cerFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), cerFWNrm))) / ${fmt(CER_CARD_W_MID)};
}
// 单生朵点阵（1 卡 = 1 朵单生花稀 2 朵并生——FRPS「花1朵，稀2朵」Verified 统计实现；
// vs yedoensis 斜枝列梳+伞形团链：花密度结构低一档）：行距 0.94–1.02 + 行内点距
// 0.95–1.04 + 行错位逐行 hash（沿枝散布读向）→ 1×1 卡窗期望 ≈1 朵（中位 1 /
// 少数 2 朵并生 / 少数空卡）；93% 点有花（缺席 = 花间空隙——「花间见叶」读向）。
vec4 cerFSite(float cerFS, float cerFT, float cerFPh) {
  float cerFSigT = 0.94 + 0.08 * fract(cerFPh * 7.9 + 0.19); // 行距（逐卡相位键控——卡间统计差异）
  float cerFSigS = 0.95 + 0.09 * fract(cerFPh * 5.3 + 0.41); // 行内点距
  float cerFKy = floor(cerFT / cerFSigT + 0.5);
  float cerFRh = fract(sin(cerFKy * 271.3 + 13.7 + cerFPh * 7.9) * 43758.5453); // 逐行 hash（错位去相关）
  float cerFTv = cerFT - cerFKy * cerFSigT; // 距最近点行有符号纵距
  float cerFTc = (cerFS - cerFRh * cerFSigS) / cerFSigS;
  float cerFKm = floor(cerFTc + 0.5);
  float cerFL = (cerFTc - cerFKm) * cerFSigS; // 距最近点心有符号横距
  float cerFHm = fract(sin((cerFKy * 7.0 + cerFKm) * 271.3 + 13.7 + cerFPh * 5.3) * 43758.5453); // 逐点 hash（u 相位通道——每卡花位差异）
  float cerFPresent = step(0.07, fract(cerFHm * 7.7)); // 93% 点有花（缺席 = 花间空隙）
  return vec4(cerFL, cerFTv * ${fmt(CER_CARD_ASP)}, cerFHm, cerFPresent);
}
`;

/**
 * 花卡覆盖率（High 全形）：alpha = 单生朵盘 + 花梗细带（点阵场单一来源 cerFSite）；
 * 朵级五瓣波缘场**直接驱动盘半径**（单生花卡：卡级内容 = 朵级——vs yedoensis 团级
 * alpha + 朵级色层两层结构，镜像偏离记档③）。色通道（cen 蕊盘 / bud 蕾罩 / var
 * 逐朵谱位 / tint 瓣谷微暗+波缘明暗）不影响 alpha 形状、只乘色。五瓣免 atan（复数
 * 幂 z⁵→cos5θ）+ 瓣缘波状 cos25θ（u⁵ 复乘第二套——FRPS「边缘波状」载波）。out 参
 * 四通道无条件覆写（X4000 口径——深度调用以哑元接收）。零 facVnoise（深度同源红线）。
 */
const CER_FLOWER_ALPHA = /* glsl */ `
float cerFlowerAlpha(vec2 cerFUv, float cerFS, float cerFBudFrac, out float cerFCen, out float cerFBud, out float cerFVar, out float cerFTint) {
  cerFCen = 0.0; cerFBud = 0.0; cerFVar = 0.0; cerFTint = 1.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性白）
  float cerFT = cerFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float cerFPh = cerFUv.x; // 逐卡相位（几何冻结契约）
  vec4 cerFSi = cerFSite(cerFS, cerFT, cerFPh);
  float cerFD = length(vec2(cerFSi.x, cerFSi.y)); // 距点心（各向同性折算）
  float cerFBudOn = step(fract(cerFSi.z * 5.31), cerFBudFrac); // 蕾子域（冠面粉晕带驱动蕾比——SDF 子域非 v 分域）
  float cerFRb = 0.30 + 0.06 * fract(cerFSi.z * 6.31); // 朵半径（瓣展端——满卡 billboard 放大记档：真花径/卡宽 0.15–0.19 为身份比例尺，绘制尺寸 M25 带锚定）
  float cerFBudR = cerFRb * (0.40 + 0.05 * fract(cerFSi.z * 9.13)); // 蕾盘半径（未开实盘）
  // 五瓣极坐标免 atan（复数幂——yedoensis 朵级场镜像）+ 瓣缘波状载波 cos25θ（u⁵ 第二套复乘；FRPS「边缘波状」vs yedoensis 瓣端下凹）
  float cerFRot = fract(cerFSi.z * 7.91) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float cerFCR = cos(cerFRot);
  float cerFSR = sin(cerFRot);
  vec2 cerFZ = vec2(cerFSi.x * cerFCR + cerFSi.y * cerFSR, cerFSi.y * cerFCR - cerFSi.x * cerFSR); // 朵内旋转
  vec2 cerFZ2 = vec2(cerFZ.x * cerFZ.x - cerFZ.y * cerFZ.y, 2.0 * cerFZ.x * cerFZ.y);
  vec2 cerFZ4 = vec2(cerFZ2.x * cerFZ2.x - cerFZ2.y * cerFZ2.y, 2.0 * cerFZ2.x * cerFZ2.y);
  vec2 cerFZ5 = vec2(cerFZ4.x * cerFZ.x - cerFZ4.y * cerFZ.y, cerFZ4.x * cerFZ.y + cerFZ4.y * cerFZ.x);
  vec2 cerFU = cerFZ5 / max(length(cerFZ5), 0.000001); // 单位化 → (cos5θ, sin5θ)（朵心 0 除守卫）
  vec2 cerFU2 = vec2(cerFU.x * cerFU.x - cerFU.y * cerFU.y, 2.0 * cerFU.x * cerFU.y);
  vec2 cerFU4 = vec2(cerFU2.x * cerFU2.x - cerFU2.y * cerFU2.y, 2.0 * cerFU2.x * cerFU2.y);
  float cerFW5 = cerFU4.x * cerFU.x - cerFU4.y * cerFU.y; // Re(u⁵) = cos25θ（每瓣 5 波——波状载波）
  float cerFC5 = cerFU.x; // cos5θ（五瓣角载波）
  float cerFPet = 0.5 + 0.5 * cerFC5; // 五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float cerFRad = cerFRb * (0.55 + 0.36 * pow(cerFPet, 0.6) + 0.05 * pow(cerFPet, 1.5) * cerFW5); // 瓣缘波状半径场（波状项门控于瓣身——瓣间谷无波）
  // 花梗细位（FRPS 花梗 1–2.2cm 下伸细带读向；色 = 小枝暗红同调近景弱表达）
  float cerFPedW = 0.014 + 0.004 * fract(cerFSi.z * 7.31);
  float cerFPedGate = smoothstep(-0.185, -0.16, cerFSi.y) * (1.0 - smoothstep(-0.02, 0.0, cerFSi.y)); // 点心下伸带（0.02–0.185 ASP 单位）
  float cerFPedEdge = mix(-1.0, cerFPedW - abs(cerFSi.x), cerFPedGate * cerFSi.w);
  float cerFDisc = mix(-1.0, mix(cerFRad, cerFBudR, cerFBudOn) - cerFD, cerFSi.w); // 开朵五瓣波缘 / 蕾实盘（mix 负向 = 门控区真裁穿）
  // 色通道：蕊盘中心（雄蕊 25–30 黄读向）/ 蕾罩（深粉-洋红）/ 逐朵白-淡粉谱位 / 瓣谷微暗 + 波缘明暗 + 盘外留白深一档
  cerFCen = (1.0 - smoothstep(0.015, 0.034, cerFD)) * cerFSi.w * (1.0 - cerFBudOn); // 蕊盘黄（开朵中心——蕾不带）
  cerFBud = (1.0 - smoothstep(cerFBudR, cerFBudR + 0.012, cerFD)) * cerFSi.w * cerFBudOn; // 蕾罩（深粉-洋红）
  cerFVar = cerFSi.w * fract(cerFSi.z * 4.71); // 逐朵白-淡粉谱位（0 = 白端 / 1 = 淡粉端）
  cerFTint = (mix(0.80, 1.0, pow(cerFPet, 0.55)) - 0.08 * step(cerFRad, cerFD) - 0.045 * cerFW5 * pow(cerFPet, 1.5)) * cerFSi.w + (1.0 - cerFSi.w); // 瓣谷微暗 + 波缘明暗 + 盘外深一档（结构外中性白 1.0）
  return clamp(max(cerFDisc, cerFPedEdge) / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——koe/yedoensis 花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心与 High 同构但**盘级**（影 pass 不吃瓣级账
 * 同判——瓣缘波状/五瓣场随档去，盘半径 = 0.88·Rb 缓坡圆 + 蕾实盘 + 花梗细带）；
 * 色通道降为盘级统计（var 逐朵谱位 / bud 蕾染弱层）。深度材质三档同体取用本版。
 */
const CER_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float cerFlowerAlpha(vec2 cerFUv, float cerFS, float cerFBudFrac, out float cerFCen, out float cerFBud, out float cerFVar, out float cerFTint) {
  cerFCen = 0.0; cerFBud = 0.0; cerFVar = 0.0; cerFTint = 1.0;
  float cerFT = cerFUv.y;
  float cerFPh = cerFUv.x;
  vec4 cerFSi = cerFSite(cerFS, cerFT, cerFPh);
  float cerFD = length(vec2(cerFSi.x, cerFSi.y));
  float cerFBudOn = step(fract(cerFSi.z * 5.31), cerFBudFrac);
  float cerFRb = 0.30 + 0.06 * fract(cerFSi.z * 6.31);
  float cerFBudR = cerFRb * (0.40 + 0.05 * fract(cerFSi.z * 9.13));
  float cerFPedW = 0.014 + 0.004 * fract(cerFSi.z * 7.31);
  float cerFPedGate = smoothstep(-0.185, -0.16, cerFSi.y) * (1.0 - smoothstep(-0.02, 0.0, cerFSi.y));
  float cerFPedEdge = mix(-1.0, cerFPedW - abs(cerFSi.x), cerFPedGate * cerFSi.w);
  float cerFDisc = mix(-1.0, mix(cerFRb * 0.88, cerFBudR, cerFBudOn) - cerFD, cerFSi.w); // 盘级 alpha（瓣级随档去——影 texel ~16cm 下不可辨）
  // 盘级色通道（谱位/蕾染保留——中距身份 = 粉白盘 + 深粉蕾点）
  cerFVar = cerFSi.w * fract(cerFSi.z * 4.71);
  cerFBud = cerFSi.w * cerFBudOn; // 蕾染层（盘级）
  return clamp(max(cerFDisc, cerFPedEdge) / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 双分支 + 实心守卫（冠卡影深度材质的域路由）：v≥6.0 叶域（aLeafRand>0
 * → 叶 SDF；干皮组 rand≡0 → 实心守卫——platanus 恒等 attribute 先例）；v<6.0 花
 * 卡 alpha（SIMPLE 版——影 pass 不吃瓣级账）。**不随卡分叉**（v 域双分支恒在——
 * Runtime 跨卡共享一份深度材质）。单返回形态 + 声明处初始化（T021.8 X4000 修复
 * 口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const CER_DEPTH_ALPHA = /* glsl */ `
float cerDepthAlpha(vec2 cerUv, float cerRand) {
  float cerD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径）
  if (cerUv.y >= 6.0) {
    cerD = mix(1.0, cerLeafAlpha(vec2(cerUv.x, clamp((cerUv.y - 6.0) / 0.97, 0.001, 0.999)), cerRand), step(0.0001, cerRand)); // 叶卡裁切（干皮守卫 rand≡0）
  } else {
    float cerDCen = 0.0; float cerDBud = 0.0; float cerDVar = 0.0; float cerDTint = 1.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    cerD = mix(1.0, cerFlowerAlpha(vec2(cerUv.x, cerUv.y), cerFSpread(vTreePos, vCardNrm), 0.28, cerDCen, cerDBud, cerDVar, cerDTint), step(0.0001, cerRand)); // 花卡裁切（色通道哑元）
  }
  return cerD;
}
`;

// ── 叶域体（default/blossom 两卡共享段——SDF 与结构段逐字同源，色端 preset 键控）────

/**
 * 叶片元头（<map_fragment> 后注入；v 域归一 (v−6.0)/0.97——顶边 0.03 安全边）。
 * preset 键控色端（镜像偏离记档②）：default = claret 紫红（成叶主锚 + 铜红↔深紫
 * 域宽端——叶色三段序列卡间统计表达）/ blossom = 嫩叶宝石红（窄幅）。
 */
const cerLeafHead = (base: THREE.Color, hueWarm: string, hueCold: string, lumaSpan: string): string => /* glsl */ `
// cerasifera:leaf —— 圆钝锯齿 SDF 裁切 + 逐叶变奏（叶域 v∈[6,7) 归一——冻结 v 契约消费）
float cerLAlpha = cerLeafAlpha(vec2(vUv.x, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)), vLeafRand);
diffuseColor.a = cerLAlpha;
cerCardAlpha = cerLAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(base)}; // ${base === leafLinear ? 'claret 紫红基（成叶主锚——绝对赋值：花/叶两域并存的冠卡材质结构）' : '嫩叶宝石红基（blossom 幼叶端——花季幼叶同框证据）'}
// 逐叶身份（aLeafRand——紫度品种域宽键控卡间微变幅，不立槽轴/卡位）：${base === leafLinear ? '铜红端 ↔ 深紫端（近老叶暗端一并承载——通道摆幅 ≤15% 纪律）' : '幼叶窄幅（亮红端 ↔ 深红端）'}
vec3 cerLHue = mix(${hueWarm}, ${hueCold}, fract(vLeafRand * 6.513 + 0.29));
float cerLLuma = ${lumaSpan};
`;

/** default 叶头：claret 基 + 铜红↔深紫域宽端 + 明度 0.88–1.06（深紫近黑端承载） */
const CER_LEAF_HEAD_DEFAULT = cerLeafHead(
  leafLinear,
  'vec3(1.09, 0.95, 0.85)',
  'vec3(0.90, 0.95, 1.15)',
  '0.88 + 0.18 * fract(vLeafRand * 4.517 + 0.53)',
);

/** blossom 叶头：嫩叶宝石红基 + 窄幅端 + 明度 0.92–1.06 */
const CER_LEAF_HEAD_BLOSSOM = cerLeafHead(
  tenderLinear,
  'vec3(1.05, 0.96, 0.90)',
  'vec3(0.92, 0.96, 1.10)',
  '0.92 + 0.14 * fract(vLeafRand * 4.517 + 0.53)',
);

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；采样偏移与先例去相关） */
const CER_LEAF_CLUMP = /* glsl */ `
// 冠内：中频叶团斑块（波长 ≈0.85m ≈ 团块 1/8–1/15 冠幅——紫叶冠面层叠复合质感；采样偏移与先例去相关）
cerClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.67, vTreePos.y - vTreePos.z * 0.61) * 1.18 + vec2(33.7, 45.1));
`;

/** 冠内竖向自遮蔽（三档共用——颜色层次保留面；冠基 2.0m 工程占位锚——3c 同步轮记档） */
const CER_LEAF_SHADE = /* glsl */ `
float cerLShade = clamp((vTreePos.y - 2.0) / 1.9, 0.0, 1.0); // 冠基 ≈2.0m 工程占位（6m 档——挂高段 0.42 读向；3c Stage 实测同步轮记档）；带宽 1.9 家族量级
`;

/** High 专属：脉型（中脉亮带 + 侧脉 6.5 对——FRPS「侧脉5-8对」读向，中距档弱表达；
 *  坐标段与 SDF 同源折算；脉淡红读向——紫叶脉色工程设定近景弱档）。纯 ALU。 */
const CER_LEAF_VEIN = /* glsl */ `
// 叶脉（FRPS「侧脉5-8对」Verified——弱层，中距档弱表达不承重）：中脉亮带 + 羽状
// 侧脉对（载波 40.84 ≈ 2π·6.5 对——侧脉端入齿属级读向）；纯 ALU
vec2 cerLVP = vec2(vUv.x - 0.5, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999));
float cerLVeinMid = 1.0 - smoothstep(0.012, 0.040, abs(cerLVP.x)); // 中脉带（平顶加宽——家族口径）
float cerLVeinLat = pow(max(0.0, sin(cerLVP.y * 40.84 - abs(cerLVP.x) * 22.0 + (vLeafRand - 0.5) * 0.6)), 5.0)
  * (1.0 - cerLVeinMid)
  * smoothstep(0.035, 0.10, cerLVP.y) * (1.0 - smoothstep(0.84, 0.94, cerLVP.y)); // 侧脉斜伸（纤细不达缘）
`;

/** High 专属：合成（叶团乘子 + 脉两件调制——弱表达 0.40/0.26） */
const CER_LEAF_MUL_HIGH = /* glsl */ `
vec3 cerLMul = cerLHue * cerLLuma * (0.80 + 0.20 * cerLShade) * (0.94 + 0.12 * cerClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
cerLMul = mix(cerLMul, cerLMul * vec3(1.48, 1.22, 1.08), cerLVeinMid * 0.40 + cerLVeinLat * 0.26); // 中脉身份层 + 侧脉弱层（脉淡红——紫叶读向）
diffuseColor.rgb *= cerLMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const CER_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 cerLMul = cerLHue * cerLLuma * (0.80 + 0.20 * cerLShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= cerLMul;
`;

/** 叶背淡紫灰（三档共用，纯 ALU 零采样零分支——上面深紫红/下面淡紫灰，FRPS 原种机制 Verified） */
const CER_LEAF_BACK = /* glsl */ `
// 叶背淡紫灰（B 主导提亮 = 淡紫向 / G 中抬 = 灰读向〔饱和度降〕/ R 最小抬——vs yedoensis
// 淡绿黄向背面第三型读向）：gl_FrontFacing 区分背面（背面法线由 three 双面光照自动翻转，
// 只调固有色）；两面糙度差 +0.07（下面沿中脉柔毛——FRPS 机制）；纯 ALU 零采样零分支
diffuseColor.rgb *= mix(vec3(1.12, 1.32, 1.55), vec3(1.0), float(gl_FrontFacing));
`;

// ── 花域体（blossom 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用 + 冠面粉晕带场；High/Mid/Low 同体——档差在 cerFlowerAlpha 变体） */
const CER_FLOWER_HEAD = /* glsl */ `
// cerasifera:flower —— 花卡 SDF 裁切（方案 A 平移不变——v<6.0 花卡域，冻结 v 契约消费）
float cerFBudFrac = 0.22 + 0.14 * (0.5 + 0.5 * sin(vTreePos.x * 0.85 + vTreePos.z * 0.55) * sin(vTreePos.y * 0.65 - vTreePos.x * 0.45 + 2.1)); // 冠面粉晕带（ALU 低频场调制蕾比 0.22–0.36——偏粉端，高于 yedoensis 0.16–0.29 一档）
float cerFCen; float cerFBud; float cerFVar; float cerFTint;
float cerFAlpha = cerFlowerAlpha(vUv, cerFSpread(vTreePos, vCardNrm), cerFBudFrac, cerFCen, cerFBud, cerFVar, cerFTint);
diffuseColor.a = cerFAlpha;
cerCardAlpha = cerFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成（粉白主调 + 蕾深粉-洋红 + 蕊盘黄 + 花梗暗红——三档同体） */
const CER_FLOWER_COLOR = /* glsl */ `
// 开瓣白-淡粉晕主调（偏粉端——vs yedoensis 白主调）：逐朵谱位 + 瓣谷微暗/波缘明暗 + 蕾深粉洋红 + 蕊盘黄
vec3 cerFCol = ${v3(flowerLinear)} * mix(vec3(1.0), vec3(1.0, 0.945, 0.955), cerFVar); // 逐朵白-淡粉谱位（谱位不越淡粉端）
cerFCol *= vec3(cerFTint); // 瓣谷微暗 + 波缘明暗（朵级五瓣/波状角载波——High；Mid/Low 恒 1.0 中性）
cerFCol = mix(cerFCol, cerFCol * vec3(0.82, 0.42, 0.56), cerFBud); // 蕾深粉-洋红（蕾子域——双层读向，vs yedoensis 蕾淡粉）
cerFCol = mix(cerFCol, cerFCol * vec3(1.00, 0.88, 0.46), cerFCen * 0.80); // 蕊盘黄（雄蕊 25–30 黄读向——近景弱表达档）
vec4 cerFPedCh = cerFSite(cerFSpread(vTreePos, vCardNrm), vUv.y, vUv.x); // 花梗暗红细位（第二次场求值取 l/存在通道——yedoensis 同法）
float cerFPedM = cerFPedCh.w * (1.0 - smoothstep(0.010, 0.020, abs(cerFPedCh.x))) * smoothstep(-0.185, -0.16, cerFPedCh.y) * (1.0 - smoothstep(-0.02, 0.0, cerFPedCh.y)); // 细带罩（半宽内 + 下伸域）
cerFCol = mix(cerFCol, cerFCol * vec3(0.30, 0.16, 0.15), cerFPedM * 0.80); // 花梗暗红（小枝暗红 FRPS 同调——近景弱表达档）
diffuseColor.rgb = cerFCol;
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  叶域：0.34 家族值域链顶（「highly translucent」双问上取）+ 红紫透射色（glowing
 *  red-purple 承重）；花域：0.16 暖粉白弱透（花瓣薄透——工程设定）。 */
const CER_CANOPY_TRANSLUCENCY = /* glsl */ `
// cerasifera:canopy —— 背光透射（v 域双分支）：叶 0.34（链顶：东京樱花 = 乌桕 0.33 < 银杏 = **紫叶李 0.34**——「highly translucent」双问上取）红紫光晕（glowing red-purple）/ 花 0.16 暖粉白（花瓣薄透）
#if NUM_DIR_LIGHTS > 0
  float cerBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  if (vUv.y >= 6.0) {
    float cerTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.613 + 0.57); // 逐叶透光强度变奏
    outgoingLight += vec3(0.95, 0.28, 0.44) * directionalLights[0].color * pow(cerBackF, 3.0) * cerTransVar * cerCardAlpha * 0.34;
  } else {
    outgoingLight += vec3(1.00, 0.93, 0.91) * directionalLights[0].color * pow(cerBackF, 3.0) * cerCardAlpha * 0.16; // 花瓣薄透（暖粉白——逆光花冠读向）
  }
#endif
`;

/** default 卡透射（叶域 only——花域分支不编译） */
const CER_DEFAULT_TRANSLUCENCY = /* glsl */ `
// cerasifera:canopy:default —— 背光透射（叶域 only——default 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float cerBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float cerTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.613 + 0.57);
  outgoingLight += vec3(0.95, 0.28, 0.44) * directionalLights[0].color * pow(cerBackF, 3.0) * cerTransVar * cerCardAlpha * 0.34;
#endif
`;

// ── 皮（组 0）配方主体（<map_fragment> 后注入）────────────────────────────────────

/** 皮域：红褐-暗灰单色调微变（三档共用——Low 保留面的唯一采样） */
const CER_BARK_TONE = /* glsl */ `
float cerTone = facVnoise(vec2(vUv.x * 2.2, vUv.y * 1.8) + vec2(41.7, 29.5)); // 单色调微变 ±5%（红褐-暗灰单色系无剥落无三色带——NC State 基色域）`;

/** 横向皮孔纹带场（High/Mid 共用——第 18 语言同系变体身份核心，全 ALU 网格 hash；
 *  参数域谱系内偏移去相关 vs yedoensis） */
const CER_BARK_BAND = /* glsl */ `
// 皮孔横纹带（第 18 语言同系变体——NC State "many horizontal lenticels" Verified 机制同系）：
// 16×58 格 hash 抖动（vs yedoensis 18×64 谱系内偏移）；u 向拉长 + v 向压扁（横纹带 = 沿干周
// 横伸短带）+ 微斜错落 0.34；55% 格有带；深色 ×(0.75,0.73,0.72)；干侧显纹（6m 档门控——
// 横纹显于干、上部衰减；3c 实测同步轮核对）
vec2 cerBc = vec2(vUv.x * 16.0, vUv.y * 58.0);
vec2 cerBId = floor(cerBc);
float cerBR = fract(sin(dot(cerBId, vec2(127.1, 311.7)) + 31.9) * 43758.5453);
vec2 cerBF = fract(cerBc) - 0.5 - (vec2(fract(cerBR * 6.13), fract(cerBR * 3.71)) - 0.5) * 0.46;
float cerBD = length(vec2(cerBF.x * 0.58, cerBF.y * 2.40 + cerBF.x * 0.34)); // 横向短纹带（u 长扁 + 微斜）
cerBand = (1.0 - smoothstep(0.18, 0.34, cerBD)) * step(0.45, cerBR); // 赋值域变量（跨 include 供 roughness 消费）
cerBand *= 1.0 - 0.62 * smoothstep(1.9, 3.1, vTreePos.y); // 干侧显纹门控（6m 档预定——3c 实测同步轮核对）
`;

/** 小枝两档门控（三档共用——结构剪影项；fraxinus 两档先例语法，FRPS 枝色双段 Verified；
 *  门控 6m 档预定——3c 实测同步轮核对；皮管 v = 累计弧长契约注记——细枝管 v 小） */
const CER_BARK_TWIG = /* glsl */ `
// 小枝两档（FRPS「枝条暗灰色…小枝暗红色，无毛」Verified）：当年生小枝暗红（最高位 × 最低弧长）
// + 老枝暗灰（中位过渡——vs yedoensis 淡紫褐/嫩枝绿对）；6m 档门控预定（3c 实测同步轮核对）
float cerTwigHi = smoothstep(2.6, 4.0, vTreePos.y) * (1.0 - smoothstep(0.45, 0.95, vUv.y)); // 当年生小枝暗红域
float cerTwigMd = smoothstep(1.4, 2.6, vTreePos.y) * (1.0 - smoothstep(0.40, 0.90, vUv.y)); // 老枝暗灰域
`;

/** High：合成（纹带 + 干基暗化 + 小枝两档） */
const CER_BARK_MUL = /* glsl */ `
vec3 cerBarkMul = vec3(0.95 + 0.10 * cerTone); // 红褐-暗灰基底（单色调微变）
cerBarkMul *= mix(vec3(1.0), vec3(0.75, 0.73, 0.72), cerBand * 0.88); // 皮孔横纹带（深色 prominence——同系弱一档）
cerBarkMul *= mix(vec3(1.0), vec3(0.90, 0.89, 0.88), (1.0 - smoothstep(0.35, 1.6, vTreePos.y)) * 0.6); // 干基暗化（家族惯例低调项）
cerBarkMul = mix(cerBarkMul, cerBarkMul * vec3(0.88, 0.92, 0.97), cerTwigMd * 0.45); // 老枝暗灰（FRPS「枝条暗灰色」）
cerBarkMul = mix(cerBarkMul, cerBarkMul * vec3(1.30, 0.80, 0.78), cerTwigHi * 0.60); // 当年生小枝暗红（FRPS「小枝暗红色」——近景身份点）
diffuseColor.rgb *= cerBarkMul;
`;

/** Mid：合成（去干基暗化——低调项；纹带/小枝两档保留——中距身份） */
const CER_BARK_MUL_MID = /* glsl */ `
vec3 cerBarkMul = vec3(0.95 + 0.10 * cerTone);
cerBarkMul *= mix(vec3(1.0), vec3(0.75, 0.73, 0.72), cerBand * 0.88); // 皮孔横纹带保留（中距「横纹暗褐干」身份）
cerBarkMul = mix(cerBarkMul, cerBarkMul * vec3(0.88, 0.92, 0.97), cerTwigMd * 0.45);
cerBarkMul = mix(cerBarkMul, cerBarkMul * vec3(1.30, 0.80, 0.78), cerTwigHi * 0.60);
diffuseColor.rgb *= cerBarkMul;
`;

/** Low：合成（色调均值化常量 + 当年生暗红档保留——远距剪影项；零噪声采样） */
const CER_BARK_MUL_LOW = /* glsl */ `
vec3 cerBarkMul = vec3(1.0); // 色调均值化（±5% 微变远距不可辨）
cerBarkMul = mix(cerBarkMul, cerBarkMul * vec3(1.30, 0.80, 0.78), cerTwigHi * 0.60); // 当年生暗红档（结构剪影项三档保留——冠缘暗红细枝读向）
diffuseColor.rgb *= cerBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（花 + 叶双域 v 路由——**花卡语言首个复制消费者 + 彩叶 identity 首例**）。
 * preset 双路由（几何侧按卡分源，与 yedoensis 镜像翻转）：缺省/'default'/未知 id =
 * default 紫叶长季满冠相（叶域 only——**花域分支不编译**，program 更瘦；叶色端 =
 * claret 紫红主锚）；'blossom' = 花季花叶同放混布相（v<6.0 花卡域〔单生朵点阵 +
 * 五瓣波缘〕+ v≥6.0 幼叶域〔嫩叶宝石红端〕）。level 分档（缺省 'high'）：Mid 叶域
 * 换 SDF_MID 齿带版（中距细齿亚像素→粗齿带剪影）+ 去叶脉/叶团 + 花域 SIMPLE（瓣
 * 级随档去——盘级）（透射 High/Mid 保留——逆光紫晕中距读向）；Low 再换叶 SDF_LOW
 * （去齿载波）+ 去透射，片元零噪声。风动三档两卡同源不动（档间/卡间风相位一致 =
 * 身份一致；花卡高频低幅颤档经 uv.y 域开关与叶档差异化）。
 * 底参：default 基色 #6f2637 claret / blossom #f3dfe6 粉白（三处同源——CROWN_
 * PRESETS 行〔3c 接线〕↔ meta swatch〔3a〕）/ m 0 / r 0.64（叶质未载家族中带——
 * 紫叶微泽端记档；花域 0.74 经 roughness 注入域覆写）/ DoubleSide（卡面双面可见）/
 * alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 两域绝对赋值
 * ——花/叶基色不共享 uniform 通道）。
 */
export function createCerasiferaCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const isBlossom = preset === 'blossom';
  const material = new THREE.MeshStandardMaterial({
    color: isBlossom ? CERASIFERA_FLOWER_CARD_COLOR : CERASIFERA_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值）
    metalness: 0,
    roughness: 0.64, // 叶域底参（紫叶微泽端——花域 0.74 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  // 叶 SDF 三变体（SDF 单一来源分档——Mid 齿带版 koe 判例镜像 / Low 去载波）
  const leafSdf = level === 'low' ? CER_LEAF_SDF_LOW : level === 'mid' ? CER_LEAF_SDF_MID : CER_LEAF_SDF;
  const flowerAlpha = level === 'high' ? CER_FLOWER_ALPHA : CER_FLOWER_ALPHA_SIMPLE; // 瓣级五瓣波缘场只在近景 High
  const leafHead = isBlossom ? CER_LEAF_HEAD_BLOSSOM : CER_LEAF_HEAD_DEFAULT; // preset 键控叶色端（镜像偏离记档②）
  const leafBody = level === 'high'
    ? leafHead + CER_LEAF_CLUMP + CER_LEAF_SHADE + CER_LEAF_VEIN + CER_LEAF_MUL_HIGH + CER_LEAF_BACK
    : leafHead + CER_LEAF_SHADE + CER_LEAF_MUL_SIMPLE + CER_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl 分支消费——块外声明防作用域遮蔽）
  const domainVars = 'float cerCardAlpha = 1.0; float cerClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isBlossom
    ? /* glsl */ `
// cerasifera:canopy:blossom —— 冠卡双域 v 路由（花卡域 v∈[0,6) + 幼叶域 v∈[6,7)——冻结 v 契约消费；花季花叶同放混布相）
${domainVars}if (vUv.y >= 6.0) {
${leafBody}
} else {
${CER_FLOWER_HEAD}${CER_FLOWER_COLOR}
}`
    : /* glsl */ `
// cerasifera:canopy —— 叶域 only（default 卡零花卡——花域分支不编译；紫叶长季满冠相，叶色端 = claret 成叶主锚）
${domainVars}${leafBody}`;
  const transl = isBlossom ? CER_CANOPY_TRANSLUCENCY : CER_DEFAULT_TRANSLUCENCY;
  const roughness = isBlossom
    ? (level === 'high'
      ? `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.64 + (cerClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（下面沿中脉柔毛）
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`
      : `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.64 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`)
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.64 + (cerClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差'
      : 'roughnessFactor = clamp(0.64 + (1.0 - float(gl_FrontFacing)) * 0.07, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）');
  // 顶点/片元声明段预拼装（isBlossom 分支——花域 varying/函数不进 default 程序）
  const vCardNrmDecl = isBlossom ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isBlossom ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isBlossom ? `${CER_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${CER_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${CER_WIND}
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
${flowerFuncs}`,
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
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `cerasifera:canopy${levelKeySuffix(level)}${isBlossom ? ':blossom' : ''}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 皮材质（组 0）：**第 18 树皮语言同系变体「红褐-暗灰/暗褐基 + 横纹皮孔带 + 光泽
 * 降档」**（机制同系 yedoensis——Step 1 裁定 5 复用不立第 19；差分 = 基色红褐偏移
 * + 暗一档 + 光泽降档〔Spec 皮相无 glossy 词〕+ 小枝两档换暗红/暗灰对）。level 分档
 * （缺省 'high'）：Mid 去干基暗化（低调项；纹带/小枝两档保留——中距「横纹暗褐干 +
 * 冠缘暗红细枝」身份）；Low 色调均值化 + 当年生暗红档保留（远距剪影项），零噪声
 * 采样。风动 = 整树缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**干变不
 * 随卡**（两卡同渲——preset 无参）。
 * 底参：红褐-暗灰主调 #77645e（NC State「red-brown to dark gray and smooth」+
 * 品种页「dark brown」——R−G = 19 红褐偏移〔vs yedoensis R−G = 2〕；亮度链 紫叶李
 * < 榉 < 东京樱花 < 栾）/ m 0 / r **0.74 光泽降档**（vs yedoensis 0.60 光泽档显著
 * 高糙；vs 家族光滑族 0.87–0.93 仍低——中间档）/ FrontSide（皮管闭合实体——无裁
 * 切无 alphaTest）。
 */
export function createCerasiferaBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: 0x77645e, // 红褐-暗灰/暗褐（工程设定：NC State red-brown to dark gray + 品种页 dark brown——亮度链 紫叶李 < 榉 < 东京樱花 < 栾）
    metalness: 0,
    roughness: 0.74, // 光泽降档（Spec 皮相证据无 glossy 词——Step 1 裁定；vs yedoensis 0.60 / vs 光滑族 0.87–0.93 中间档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 纹带域 = 皮圆柱 uv（u=环绕一周、v=累计弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? CER_BARK_TWIG + CER_BARK_MUL_LOW // Low：零噪声采样（色调均值化常量 + 当年生暗红档）
    : level === 'mid'
      ? CER_BARK_TONE + CER_BARK_BAND + CER_BARK_TWIG + CER_BARK_MUL_MID
      : CER_BARK_TONE + CER_BARK_BAND + CER_BARK_TWIG + CER_BARK_MUL;
  // 跨 include 域变量预声明（map 块内赋值 / roughness 注入消费；Low 无纹带为零值）
  const domainVars = level === 'low'
    ? ''
    : 'float cerBand = 0.0; // 纹带域变量（roughness 注入消费——块内赋值不重声明）\n';
  const body = `${domainVars}${barkBody}`;
  const barkRoughness = level === 'high'
    ? 'roughnessFactor = clamp(0.74 + cerBand * 0.04 - (1.0 - smoothstep(0.35, 1.6, vTreePos.y)) * 0.02, 0.05, 1.0); // 纹带微糙（断续表面）+ 干基微糙'
    : level === 'mid'
      ? 'roughnessFactor = clamp(0.74 + cerBand * 0.04, 0.05, 1.0); // Mid：纹带微糙保留'
      : 'roughnessFactor = 0.74; // Low：光泽降档基底（远距镜面剪影不可辨——键一致性保留底参）';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${CER_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${CER_WIND}`,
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
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
${barkRoughness}`,
    );
  };
  material.customProgramCacheKey = () => `cerasifera:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：cerDepthAlpha 双分支（花卡 SIMPLE
 * alpha / 叶卡 SDF / 干皮实心守卫）+ alphaTest 0.5。level 分档（leaf SDF 档内同步
 * ——Mid = SDF_MID 齿带版 / Low = SDF_LOW；花域 SIMPLE 三档同体——影 texel ~16cm
 * 下瓣级不可辨，影 pass 不吃瓣级账）。**深度片元不挂噪声库**——SDF/花卡字符串零
 * facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。花域
 * 横向坐标重建与表面同式同名（vTreePos = position（depth 无风动）/ vCardNrm =
 * 原始 normal——Color/Depth 裁切语义一致）。干皮守卫：皮组（aLeafRand 恒 0）→
 * step(0.0001) mix 实心——多材质网格共用本深度材质时皮组不被卡 SDF 误裁
 * （platanus 恒等 attribute 实心守卫先例）。**不随卡分叉**（v 域双分支恒在——
 * Runtime 跨卡共享一份深度材质，koe「深度色无关」先例同款）。风动位移不进 depth
 * pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写
 * 为双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写
 * 为 0.5（与本值一致）。
 */
export function createCerasiferaCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const leafSdf = level === 'low' ? CER_LEAF_SDF_LOW : level === 'mid' ? CER_LEAF_SDF_MID : CER_LEAF_SDF; // Mid 深度 = SDF_MID（齿带版——档内与表面一致）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand;
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花卡 SDF 单一来源前提）`,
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
${CER_FLOWER_SITE}
${CER_FLOWER_ALPHA_SIMPLE}
${CER_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = cerDepthAlpha(vUv, vLeafRand); // 双分支：花卡 SIMPLE alpha / 叶卡 SDF / 干皮实心守卫`,
    );
  };
  material.customProgramCacheKey = () => `cerasifera:canopy-depth${levelKeySuffix(level)}`;
  return material;
}
