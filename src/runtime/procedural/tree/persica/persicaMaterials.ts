/**
 * runtime/procedural/tree/persica/persicaMaterials —— 碧桃
 * （*Amygdalus persica* L. var. *persica* f. *duplex* Rehd.，asset_tree_persica）冠卡
 * （重瓣花 + 叶双域）/ 皮 / 冠卡影深度材质（T013.3 Step 3b，阔叶族第十七材质实例——
 * **花木族第三成员·重瓣花语言首例 + 花色谱淡红系第三系 + 先花后叶满壳型（yedoensis
 * 型）方法复制第二例**）。
 *
 * 职责：复制十六先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce
 * 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按碧桃自己的 Reference Spec 换装——Spec
 * docs/research/persica-reference.md **1.0**（任务书锚点 1.0，开工前已校验一致；
 * 生产一律以「消费摘要」区为准，花色/叶/皮 §5 下钻）。
 *
 * 【与几何侧的冻结接口（主代理简报冻结，不得偏离；**偏离清单见文件尾「镜像偏离
 *   记档」——全部为简报明示的设计差异，非契约破例**）】
 *   - 三工厂签名（先例逐名镜像 + 家族第三工厂 = 深度材质）：createPersicaCanopy
 *     Material(level, preset) / createPersicaBarkMaterial(level) / createPersica
 *     CanopyDepthMaterial(level) => MeshStandardMaterial / MeshDepthMaterial；每次
 *     调用全部 new（D17）。**双卡双路由（yedoensis 型直接复制第二例）**：default =
 *     花期淡红重瓣满壳相（花卡近满布 + 零星叶 0.025——v 域双分支全配方）；foliage =
 *     花后绿叶满冠相（叶卡 only——canopy 工厂叶域 only 配方，花域分支不编译）。缺省
 *     /'default'/未知 id → default 配方；'foliage' → foliage 配方。
 *   - Step 2 产物（persicaShapeProfile 单一数据源）：本文件 import 消费
 *     PERSICA_FLOWER_CARD（cardWidthLengthRatio **0.85 冻结**——横向归一 /0.125 =
 *     cardWidth 域中值、各向同性比 ASP = 1/0.85；**petalsMin 10 + petalsSpan 20 瓣数
 *     统计域进 GLSL 朵间谱位**——数值同源非抄写）+ **花色锚三常量（开瓣淡红
 *     PERSICA_FLOWER_CARD_COLOR / 蕾深粉 PERSICA_FLOWER_BUD_COLOR / 中心深化
 *     PERSICA_FLOWER_CENTER_COLOR——3b GLSL 渐变与 3c 冠色行的单一数据源，本文件
 *     import 消费禁止双源重定义）**；PERSICA_CARD_POPULATIONS / PERSICA_M25_PINK_
 *     COVERAGE_BAND / PersicaPresetId 分别归几何〔3a 卡人口〕/ 3c 像素量化 / 类型面
 *     消费，本文件零 import（消费边界注记——M25 淡红覆盖 0.75–0.90 见 profile）。
 *   - **uv 契约（yedoensis/cerasifera 冻结契约逐字镜像）**：花卡 uv.u = 逐卡相位
 *     （序内同值，**不得当横向空间坐标用**——011.6 缺陷根因）；横向重建走平移不变
 *     方案 A：s = dot(风前 position, normalize(cross(UP, 卡法线)))/0.125。**v 域分配
 *     冻结：花卡域 v∈[0.0,6.0) / 叶卡域 v∈[6.0,7.0)**——材质域阈值 6.0；叶域归一
 *     (v−6.0)/0.97（顶边 0.03 安全边，koe 果域同款）。蕾/开瓣区分 = 花域内 SDF 子域
 *     （逐点 hash 子域，非 v 分域）。花域 v 采原始域坐标平移不变场消费。
 *   - attribute 接线：树位 vTreePos（风前 position）/ 卡法线 vCardNrm（原始 normal
 *     attribute——花卡横向重建专用；**卡法线与 UP 非共线为几何侧卡姿态前提**，
 *     合并对账项②）；aSeed/aBend 契约字段沿用（aLeafRand 卡身份——逐叶变奏键控）；
 *     树高锚 = 1/树高——**4.9052m 实测锚（×0.20387 = 1/h，default 卡——3c 探针
 *     实测 slot-0 双卡 4.9052/4.9850〔预定 5.5 偏差 −10.8%/−9.4%〕→ 校准护栏
 *     一轮 3b 材质侧同步回调收口；foliage 4.9850 差 +1.6% 单锚不分卡——yedoensis
 *     9.2584 default 卡先例同判〔foliage 9.2143 差 <0.5%〕）**；冠基 1.9m 工程
 *     占位（3c 未出冠基实测——1.9/4.9052 = 0.387 挂高段 0.40 读向不变，占位
 *     保留）。两卡同渲干皮故树高锚与 preset 无关。
 *   - 深度材质同源 GLSL：SDF alpha 与表面材质共享同一 GLSL 字符串
 *     （shadow-visual-sop §1.4）；表面/深度 vTreePos/vCardNrm 同名同值接线；深度
 *     材质不随卡分叉（v 域双分支恒在——**Runtime 跨卡共享一份深度材质**，koe 先例
 *     「深度色无关跨卡共享」同款）。
 *
 * 【重瓣花卡 SDF——花型谱系第三式·重瓣语言首例（方法复制 cerasifera 单生朵点阵 +
 *   方案 A 平移不变结构；朵级三层语言为本资产新证据改写，限定文件内最小扩展）】
 *   结构 = **单生朵点阵 + 朵级重瓣三层场**两层平移不变 SDF（全 ALU 零噪声）：
 *   ① 横向重建 perFSpread：花卡 uv 无横向空间坐标（u = 逐卡相位）→ 取绝对横向量
 *      s = dot(position, 卡水平轴)/0.125（卡水平轴 = normalize(cross(UP, 卡法线))；
 *      /0.125 = 花卡宽域 0.10–0.15 中值归一——冻结接口单源消费；±号对 |s| 结构
 *      无关）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm =
 *      原始 normal）。
 *   ② 单生朵点阵 perFSite（**1 卡 = 1 朵单生重瓣花（稀 2 朵并生）**——FRPS「花单生」
 *      + Bean's "usually solitary, sometimes in pairs" 三源一致 Verified，cerasifera
 *      同型的统计实现；参数域去相关：行距 0.92–1.00 + 行内点距 0.93–1.02 + 行错位
 *      逐行 hash）→ 1×1 卡窗期望 ≈1 朵；95% 点有花（贴枝密布读向——缺席 5% = 花间
 *      空隙，比 cerasifera 93% 密一档：满壳花量「fully shell-like」承重）。
 *   ③ 朵级重瓣三层场（**朵级直接驱动 alpha**——单生花卡的必然，cerasifera 同判；
 *      影 pass 档 SIMPLE 盘级去瓣级账同判）：
 *      **外轮五瓣场**——免 atan 复数幂 cos5θ（族内共用）+ **满圆读向谷浅化**（瓣谷
 *      半径 0.56 Rb vs cerasifera 0.55——重瓣满圆 rose 型非单瓣平开，照片双问
 *      「full/rounded like small roses」）；
 *      **皱波缘载波**——cos25θ = Re(u⁵)（cerasifera 波缘参数域变体：0.05·P^1.5·W25，
 *      波状项门控于瓣身，瓣间谷无波——「皱波缘 ruffled/frilled」双问两帧一致）；
 *      **内轮瓣化填充层**——cos15θ = Re(u³)（**借 cos25θ 已算的 u² 一乘复用——
 *      内轮场增量成本 ≈0.5×**）调制内轮环带 + 心部密集短瓣域（「心部被瓣填充蕊不
 *      可见」双问直接证据——**蕊盘黄不做**〔蕊不可见〕vs cerasifera/yedoensis 蕊盘
 *      黄档）；**瓣数 10–30 枚不逐瓣建模**（SDF 统计表达 = 外轮 5 + 内轮密集层
 *      15——PERSICA_INNER_PETAL_FREQ = 瓣数统计域中值 20 − 外轮 5；朵间密度谱位
 *      perFPetalN = petalsMin + petalsSpan·hash 进 GLSL，瓣多 → 内轮环外移 + 中心
 *      带加宽 = 更满读向，profile 统计域单源消费）；
 *      **中心深化色渐变**——内圈带径向 mix 到 PERSICA_FLOWER_CENTER_COLOR（玫红
 *      #dc8fb4——「中心深化」双问直接读向，profile 色锚绝对值进 GLSL）；
 *      **蕾→开双层**——蕾深粉 PERSICA_FLOWER_BUD_COLOR hash 子域（蕾深粉→开淡红
 *      时间轴渐变端；budFrac = 0.18 + 0.14·冠面粉晕带场 → 0.18–0.32）。
 *   ④ 朵径比记档：真实比例尺 = 花径 2.5–3.5cm / 卡宽 0.10–0.15m = 0.20–0.30
 *      （Verified——与 yedoensis 花径同档、大于 cerasifera 一档；身份比例尺记档）。
 *      真实比例尺直绘 → 卡填充过低，M25 淡红覆盖带 0.75–0.90 结构性不可达 →
 *      **绘制尺寸 = 满卡 billboard 放大**（瓣展端 Rb 0.32–0.38 ≈ 0.64–0.76 卡宽——
 *      工程设定，比 cerasifera 0.60–0.72 大一档：花径大一档 + 重瓣满圆朵双承载；
 *      卡抽象非逐 cm 复刻，cerasifera/yedoensis 同判）。3c 像素量化偏差回调
 *      default 配比（profile 既定回路）。
 *   ⑤ 花梗几无梗贴枝（FRPS「花梗极短或几无梗」Verified——**花沿一年生枝列贴生**，
 *      vs cerasifera 花梗 1–2.2cm 悬垂）：花梗暗红细带**收窄**（下伸带 0.05 ASP
 *      单位 ≈ 5mm + 半宽 0.009–0.012 ≈ 2–3mm——花梗域 0.002–0.006m 的弱表达映射，
 *      贴枝读向）×(0.34,0.20,0.19) 暗红（花枝同调近景弱表达档）。
 *
 * 【花色谱锚单源（花色谱第三系——淡红系；三常量在 profile，本文件 import 消费）】
 *   - **开瓣淡红基色**（default 卡花壳主面）PERSICA_FLOWER_CARD_COLOR #f0ccd8
 *     （R−G = 36——谱系色域链第三点：yedoensis #f0e8ec〔R−G = 8 白主调〕→
 *     cerasifera #f3dfe6〔R−G = 20 粉白〕→ **persica #f0ccd8〔R−G = 36 淡红〕**；
 *     FRPS f. duplex「淡红色」主锚 + 双问 light-medium pink 中值带）；GLSL 端绝对
 *     赋值（线性空间字面量——两域并存的冠卡材质结构）。
 *   - **蕾深粉端** PERSICA_FLOWER_BUD_COLOR #e8a4c0（R−G = 68，亮度 187.6 比基色
 *     低——蕾期深粉读向；蕾盘整域绝对混合，profile 色锚直进 GLSL）。
 *   - **中心深化端** PERSICA_FLOWER_CENTER_COLOR #dc8fb4（R−G = 77 全组最深——
 *     重瓣朵「中心深化 magenta 端」双问直接读向；内圈带径向绝对混合）。
 *   - 逐朵淡红-玫瑰粉谱位乘子（株间变幅淡粉–玫瑰粉谱带的卡间统计表达，谱位不越
 *     玫瑰粉端）；三处同源之一：profile 常量 ↔ 本文件 GLSL 字面量 ↔ BROADLEAF_
 *     CANOPY_CROWN_PRESETS default 行〔3c 接线〕；meta presets swatch〔3a〕为第四
 *     处（合并对账锚）。
 *
 * 【叶 SDF——披针形细/粗锯齿变频单级版（foliage 满冠主卡 + default 零星叶共用域）】
 *   - 包络：披针形逐叶变奏（FRPS「长圆披针形、椭圆披针形或倒卵状披针形」Verified
 *     ——指数 0.76–0.92 逐叶 rand，**峰 v 0.41–0.47 最宽偏基半段**：长宽比 3.0–4.3
 *     族内最长窄端、邻近 salix 狭披针的宽端变体）+ 变指数收口 mix(0.80→1.24)（基部
 *     宽楔形 0.80——介于 yedoensis 圆 0.78 / cerasifera 楔 0.82 之间 / 先端渐尖
 *     1.24——「先端渐尖」变指数上探，介于 cerasifera 急尖 1.18 / yedoensis 骤尾尖
 *     1.30 之间）。
 *   - **细/粗锯齿变频单级载波**（FRPS「叶边具细锯齿或粗锯齿」——细粗双档的逐叶
 *      变频实现）：载波 44.0 + 12.6·hash = 7–9 齿/侧（vs cerasifera 固定 7.5 齿——
 *      变频去相关）pow 2.2（尖于圆钝族、钝于 yedoensis 尖锐重锯齿）+ 峰幅 0.020 =
 *      坡宽 50%；齿布全缘端部渐隐（zelkova 同型 gate）；**齿端腺体近景不承重**
 *      （沿族先例——腺点表达归叶柄腺点位）。
 *   - **叶柄腺点**（桃典型蜜腺——FRPS「叶柄粗壮…常具1至数枚腺体」+ NC State "2
 *      small glands at the base" Verified；位置/尺度 = **工程设定档**）：叶基中脉
 *      两侧双点带（v 0.025–0.13 + |x|≈0.062 环带）红褐 ×(0.88,0.58,0.52)·0.45
 *      近景弱表达（High 档专属）。
 *   - Mid = **齿带版**（cerasifera 判例镜像：中距 7–9 齿/侧变频细齿亚像素化 →
 *      粗齿带剪影保锯齿身份——载波 28.27〔4.5 齿/侧〕pow 2.0 峰幅 0.024，去变频）；
 *      Low = SDF_LOW 去载波（包络逐字同源——去细节不改形）。
 *   - 绿叶两面色差弱档（FRPS 原种机制：上面 smooth / 下面 few hairs——弱档）：
 *      背面 ×(1.06,1.09,1.03) R/G 主导 B 微抬（**弱于 yedoensis (1.13,1.15,1.05)
 *      一档**——先例背面乘子不串种）+ 两面糙度差 +0.05（下面 few hairs 弱档）。
 *   - 背光透射（桃叶普通透射档——家族值域链中带，工程设定标注：无「highly
 *      translucent」证据不取顶档）：透射峰值 **0.325**（家族值域链：朴 0.30 < 栾
 *      0.32 < 国槐 = **碧桃 0.325** < 东京樱花 = 乌桕 0.33 < 银杏 = 紫叶李 0.34）+
 *      透射色 (0.55,0.88,0.38) 绿黄；花域弱透射 0.17 暖粉白（花瓣薄透——工程设定）。
 *   - 脉型（High，中距档弱表达；侧脉对数 Spec 无载——载波 43.98 ≈ 2π·7 为工程
 *      设定弱层，不立对数锚）：中脉亮带 0.36 + 侧脉 0.22（披针长叶分布带上移收窄）；
 *      脉淡绿亮读向 ×(1.42,1.22,1.06)。roughness 0.63（上面 smooth——NC State
 *      机制映射，家族 0.62–0.72 中带微泽端）。
 *
 * 【树皮第 18 语言第三变体（Step 1 裁定 5：机制同系复用不立第 19）——暗红褐基 +
 *   横纹皮孔密带 + 中间光泽档 + 小枝绿→向阳红两档】
 *   - 基色 #6b524c 暗红褐端（FRPS「树皮暗红褐色」vs NC State gray 两源张力记档——
 *     主锚中间偏红褐端，谱系色域链第三点：yedoensis #88867f 中性灰〔R−G = 2〕→
 *     cerasifera #77645e 红褐灰〔R−G = 19〕→ **persica #6b524c 暗红褐〔R−G = 25，
 *     亮度链 persica 89 < 紫叶李 105 < 榉 < 东京樱花 134——更暗端**〕）+ 单色调微变
 *     ±5%（1× vnoise）。
 *   - **横向皮孔密带**（机制同系——NC State "gray with horizontal lenticels" +
 *     FRPS「大量小皮孔」Verified；参数域谱系内偏移去相关 vs 两先例）：**14×52 格**
 *     （yedoensis 18×64 / cerasifera 16×58）+ u 向拉长（×0.62/2.28 椭圆比）+
 *     微斜错落 0.26 + **62% 格有带**（step 0.38——「大量」密一档读向，两先例
 *     55%/58%）+ 深色 ×(0.78,0.76,0.74)；**干侧显纹**（4.9m 档门控 1.5–2.5 =
 *     5.5m 预定带 1.7–2.8 等比 ×0.892 重定——3c 实测同步轮收口）。
 *   - **老化路径分化记档（谱系备注）**：「老时粗糙呈鳞片状」scaly（FRPS）vs 两先例
 *     纵裂 ridged-furrowed——**中龄公园准入不进老干态**（同先例处理），鳞片状入
 *     语言谱系备注不进配方。
 *   - **光泽档自定（工程设定标注）**：roughness **0.68**（FRPS 光泽词锚「小枝…有
 *     光泽」——指小枝非干皮；干皮光泽无证据 → yedoensis 光泽档 0.60 与 cerasifera
 *     降档 0.74 的中间档工程设定；**小枝光泽实装 = 向阳红域降糙 −0.10**）；纹带
 *     +0.04 微糙。
 *   - **小枝两档第三色读向**（fraxinus 两档先例语法；FRPS「小枝细长，无毛，有
 *     光泽，绿色，向阳处转变成红色」Verified——**vs fraxinus 黄褐红铜 / cerasifera
 *     暗红对**）：**当年生向阳红** ×(1.32,0.78,0.72)·0.55（最高位 × 中低弧长——
 *     转红端主读向 + 降糙 −0.10 光泽档）+ **嫩枝绿** ×(0.88,1.13,0.76)·0.45
 *     （最幼端——绿色端；门控 2.8/3.9 与 1.8/2.9 = 4.9m 档定带〔原 3.1/4.4、
 *     2.0/3.3 = 5.5m 预定等比 ×0.892 重定——3c 实测同步轮收口〕）。
 *   - 干基暗化（家族惯例低调项 ×0.6 档，High）；苔藓/地衣不做（不做不编造）；微
 *     起伏归几何层（barkRelief 0.012 profile 承载）。
 *
 * 【风动两层 + 花叶双档（uv.y 域路由——卡种差异化记档）】
 *   整树缓摆 ~0.21Hz / 顶部 ~2.8cm（aSeed 相位，hash 常数 89.731/67.913 与十六先例
 *   相位流去相关）+ 卡级快颤**两档**（uv.y ≥ 6.0 域开关）：**花卡 = 高频低幅颤档**
 *   （21–31 rad/s ≈ 3.3–4.9Hz × ≤3mm——**贴枝短梗 → 颤幅收小读向**：幅度比
 *   cerasifera 4mm 再收一档，工程设定）/ 叶卡 = 中频中幅（14–20 rad/s × ≤6mm）；
 *   aBend 权重（卡根≈0 尖大）。**树高锚 4.9052m 实测（×0.20387——预定 5.5 同步
 *   回调收口；摆幅 0.031 / 频率 1.35 为绝对物理量不随锚联动——只同步归一基准，
 *   树顶 clamp 饱和语义不变）**。风动三档两卡同源不动（档间/卡间风相位一致 =
 *   身份一致）。
 *
 * 【分档记档（3 工厂；canopy 键维度 = level × preset，bark/depth = level）】
 *   - canopy default：花域 High = 朵级重瓣三层场（外轮五瓣 + 皱波缘 + 内轮填充层
 *     + 中心深化 + 蕾双层 + 花梗暗红收窄带）；Mid/Low = 花域 SIMPLE（盘级 alpha
 *     + 盘级中心深化 + 蕾染——中距重瓣身份 = 淡粉盘 + 深粉心 + 深粉蕾点，影 pass
 *     同版）；叶域三档 = High 全形（变频锯齿 + 脉 + 腺点 + 叶团）/ Mid 齿带版 +
 *     去叶脉/腺点/叶团（透射 High/Mid 保留——逆光绿晕中距读向）/ Low SDF_LOW +
 *     去透射 + 片元零噪声。
 *   - canopy foliage：叶域 only（**花域分支不编译**，program 更瘦；叶域 GLSL 与
 *     default 逐字同源——叶身份跨卡恒定）。
 *   - bark：High/Mid = 纹带 + 色调 + 小枝两档（+High 干基暗化）；Low = 色调均值化
 *     + 嫩枝绿档（远距剪影项），1×→0× 噪声。
 *   - depth：leaf SDF 档内同步（Mid = SDF_MID 齿带版 / Low = SDF_LOW）+ 花域
 *     SIMPLE 版三档同体 + 干皮实心守卫（aLeafRand ≡ 0 → step(0.0001) mix，
 *     platanus 先例）；**不随卡分叉**（v 域双分支恒在——Runtime 跨卡共享一份）。
 *   - customProgramCacheKey：'persica:canopy'[:level][:foliage] / 'persica:
 *     bark'[:level] / 'persica:canopy-depth'[:level]（12 键全异；persica 前缀不与
 *     十六先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy default High 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× +
 *     变频锯齿 SDF ≈2× + 脉/腺点 ≈1.5× + 透射/两面/hue ≈2× ≈ **8.5×**；花路径 =
 *     点阵场 ×2（片段 + 花梗色位）≈ 2.5× + 外轮场（z⁵ + u 幂双套 ≈ 7 复乘 +
 *     hash）≈ 3.5× + **内轮层（u³ 一乘复用 + 环带/心部场 ≈ 0.5×——重瓣路径增量）**
 *     + 色合成（五通道）≈ 2× ≈ **8.5×** → **8.5×**（**对照 cerasifera 花路径
 *     7.5× 上浮 +1× = 内轮瓣化填充层——简报成本预算对账记档**，观花满壳与叶路径
 *     持平）；Mid ≈ 5.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 纹带格 ALU ≈ 1× ≈ **4×** / Low ≈ 1×；
 *   - 深度片元 = 点阵场 + 叶 SDF 纯 ALU ≈ **5×**，**零噪声采样**（SDF/花卡字符串
 *     零 facVnoise——保护性约束，引入即深度编译暴雷）；
 *   - 顶点 = 两次 sin + 一次法线乘（uv.y 域开关 mix），无循环。
 *
 * 【镜像偏离记档（vs cerasifera 逐名镜像的设计差异——简报明示项，非契约破例）】
 *   ① **双卡角色 yedoensis 型**（default = 全域〔花 + 零星叶〕/ foliage = 叶域
 *      only）——先花后叶满壳型第二例（vs cerasifera 镜像翻转型）；缺省路由 =
 *      default。
 *   ② **花色锚三常量在 profile import 消费**（vs cerasifera 常量在 Materials——
 *      重瓣三层色渐变的参数面前移进 config：profile 单一数据源，本文件零重定义）；
 *      叶基色沿先例在本文件（PERSICA_LEAF_CARD_COLOR——Spec 无叶色锚常量组）。
 *   ③ 花卡 SDF = 单生朵点阵 + **朵级重瓣三层场**（vs cerasifera 单生朵点阵 + 单瓣
 *      五瓣波缘场——内轮填充层 + 中心深化 + 蕊盘不做三项差异；瓣数统计域进 GLSL）。
 *   ④ 树高锚 4.9052m / 皮门控 1.5–2.5/2.8–3.9/1.8–2.9 = 3c 实测同步回调定值
 *      （原预定 5.5m / 1.7–2.8/3.1–4.4/2.0–3.3 已回调收口——校准护栏一轮 3b，
 *      yedoensis 0.1080 收口同款）；冠基 1.9m 工程占位保留（3c 未出冠基实测，
 *      挂高段读向不变）。
 *
 * 【契约缺口候选（归 013 族级收口；本文件零公共抽象扩展）】
 *   ① 点阵朵数/蕾比的逐卡相位统计近似（「1 朵稀 2」统计实现非逐卡精确——两先例
 *      同型缺口）；
 *   ② 朵径满卡 billboard 放大 + 朵级卡缘截断（真花径/卡宽 0.20–0.30 Verified 为
 *      身份比例尺记档——绘制尺寸工程放大，M25 淡红覆盖带锚定 + 3c 配比回调回路
 *      承载；平移不变场下朵心近卡缘的花盘被卡边直线截断——先例同型截断，近景读
 *      为花间遮挡记档）；
 *   ③ 树高锚已收口 = 4.9052m 实测锚（×0.20387——预定 5.5 偏差 −10.8% 校准护栏
 *      一轮同步回调，yedoensis 0.1080 收口同款）；冠基 1.9m 工程占位（3c 未出
 *      冠基实测——占位保留，非缺口）；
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
 *   淡红行）归 3c 接线，meta swatch 归 3a，本文件只出叶基色常量 + 消费 profile
 *   花色锚。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import {
  PERSICA_FLOWER_BUD_COLOR,
  PERSICA_FLOWER_CARD,
  PERSICA_FLOWER_CARD_COLOR,
  PERSICA_FLOWER_CENTER_COLOR,
} from './persicaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`persica 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（persicaShapeProfile 单一数据源——数值同源非抄写）──────────────

/** 花卡宽域中值（横向归一分母）：cardWidthMin + cardWidthSpan/2 = 0.10+0.025 = 0.125 */
const PER_CARD_W_MID =
  PERSICA_FLOWER_CARD.cardWidthMin + PERSICA_FLOWER_CARD.cardWidthSpan / 2;
/** 卡各向同性比（t 单位/s 单位物理换算）：卡长/卡宽 = 1/cardWidthLengthRatio = 1/0.85 */
const PER_CARD_ASP = 1 / PERSICA_FLOWER_CARD.cardWidthLengthRatio;

/**
 * 内轮密集层角频率（瓣数统计域单源折算）：域中值 − 外轮 5 = 20 − 5 = **15**
 * （cos15θ = Re(u³)——u = e^{i5θ} 归一化复数幂第三乘；**不逐瓣建模的统计表达锚**：
 * 外轮 5 + 内轮密集层 15 = 20 ∈ [petalsMin, petalsMin+petalsSpan] = [10, 30]——
 * 域上限 "+" 开放端归内轮密度谱位 perFPetalN 朵间变幅承载）。导出供测试单源断言。
 */
export const PERSICA_INNER_PETAL_FREQ =
  Math.round(PERSICA_FLOWER_CARD.petalsMin + PERSICA_FLOWER_CARD.petalsSpan / 2) - 5;

// ── 卡基色（花色锚三常量在 profile 单一数据源；叶基色沿先例在本文件）────────────────

/**
 * 叶卡基色：标准绿 #5f9247（NC State Green 词集——花后正常绿叶相，无 bright 限定词
 * 〔vs yedoensis "Bright green"〕；亮度链：国槐 #568a3e < **碧桃** < 东京樱花
 * #6fa24a < 银杏 #8ab45d——中带偏深端）。三处同源之一：本文件 ↔ CROWN_PRESETS
 * foliage 行〔3c 接线〕；meta presets swatch〔3a〕。
 */
export const PERSICA_LEAF_CARD_COLOR = 0x5f9247;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算；
 *  花色三锚 = profile 常量直转（单源消费，禁止双源重定义） */
const flowerLinear = new THREE.Color(PERSICA_FLOWER_CARD_COLOR);
const budLinear = new THREE.Color(PERSICA_FLOWER_BUD_COLOR);
const centerLinear = new THREE.Color(PERSICA_FLOWER_CENTER_COLOR);
const leafLinear = new THREE.Color(PERSICA_LEAF_CARD_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整树缓摆（aSeed 个体相位）+ 卡级快颤两档（uv.y 域路由——花卡
 * 高频低幅颤档 / 叶卡中频中幅；**贴枝短梗 → 颤幅收小读向**——比 cerasifera 花档
 * 4mm 再收一档 = 3mm 工程设定）。公式方法沿先例验收配方；数值记档：hash 常数
 * 89.731/67.913（与十六先例相位流去相关）+ 树高锚 **4.9052m 实测**（×0.20387 =
 * 1/slot-0 default 卡实测树高——预定 5.5 偏差 −10.8% 校准护栏一轮同步回调收口；
 * foliage 4.9850 差 +1.6% 单锚不分卡〔yedoensis default 卡先例〕；摆幅 0.031 /
 * 频率 1.35 为绝对物理量不随锚联动——只同步归一基准）。
 */
const PER_WIND = /* glsl */ `
// persica wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float perWindPhase = fract(sin(aSeed * 89.731 + 4.9) * 43758.5453);
float perWindH = clamp(position.y * 0.20387, 0.0, 1.0); // /4.9052m 实测锚（= 1/slot-0 default 卡实测树高——3c 探针同步轮回调收口；foliage 4.9850 差 +1.6% 单锚不分卡，yedoensis default 先例同判）
float perSway = perWindH * perWindH * 0.031 * sin(uTime * 1.35 + perWindPhase * 6.28318 + perWindH * 1.4); // 摆幅 0.034→0.031 + 频率 1.25→1.35（小树短杠杆缩档记档）
// 卡级快颤两档（uv.y 域路由——冻结 v 契约消费）：花卡高频低幅（21–31 rad/s × ≤3mm——贴枝短梗颤幅收小读向）/ 叶卡中频中幅（14–20 × ≤6mm）
float perCardTier = step(6.0, uv.y); // 0 = 花卡 / 1 = 叶卡
float perFlutterPhase = fract(sin((aSeed + aLeafRand) * 67.913 + 6.8) * 43758.5453);
float perFlutterAmp = mix(0.003, 0.006, perCardTier);
float perFlutterW = mix(21.0 + 10.0 * perFlutterPhase, 14.0 + 6.0 * perFlutterPhase, perCardTier);
float perFlutter = aBend * perFlutterAmp * sin(uTime * perFlutterW + perFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (perSway + perFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(perSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * perFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const PER_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────────

/**
 * 碧桃单叶覆盖率（叶卡 uv：u 横 0–1 空间坐标 / v 域 [6,7) 归一 0 基 → 1 先端；
 * 长宽比 3.0–4.3 归几何侧，SDF 只管包络）：披针形逐叶变奏包络（峰 v 0.41–0.47
 * 最宽偏基半段——族内最长窄端）+ 基部宽楔形-先端渐尖收口 + **细/粗锯齿变频单级
 * 载波**（7–9 齿/侧逐叶变频——「细锯齿或粗锯齿」变幅；齿端腺体近景不承重沿族
 * 先例）；**零 facVnoise 引用是深度材质不挂噪声库的前提（引入即深度编译暴雷
 * ——保护性约束）**；返回近似符号距离的覆盖率坡（edge/0.04——单叶卡家族坡宽
 * 口径）。
 */
const PER_LEAF_SDF = /* glsl */ `
float perLeafAlpha(vec2 perLUv, float perLRand) {
  vec2 perLP = vec2(perLUv.x - 0.5, perLUv.y);
  float perLPow = mix(0.76, 0.92, fract(perLRand * 3.913 + 0.37)); // 披针形逐叶变奏（峰 v 0.41–0.47 最宽偏基半段——FRPS 披针三型 Verified）
  float perLEnvSin = sin(3.14159 * pow(clamp(perLP.y, 0.001, 0.999), perLPow));
  float perLEnv = 0.5 * pow(perLEnvSin, mix(0.80, 1.24, smoothstep(0.30, 0.94, perLP.y))); // 基部宽楔形 0.80 → 先端渐尖 1.24（宽楔介于 yedoensis 圆 0.78 / cerasifera 楔 0.82；渐尖上探介于急尖 1.18 / 骤尾尖 1.30）
  // 细/粗锯齿变频单级载波（FRPS「细锯齿或粗锯齿」——逐叶变频 7–9 齿/侧；pow2.2 介于圆钝族与尖锐重锯齿之间；齿端腺体近景不承重）
  float perLTooth = pow(0.5 + 0.5 * cos(perLP.y * (44.0 + 12.6 * fract(perLRand * 4.117 + 0.23)) - perLRand * 6.28), 2.2);
  float perLGate = smoothstep(0.02, 0.10, perLP.y) * (1.0 - smoothstep(0.88, 0.96, perLP.y)); // 齿布全缘端部渐隐
  float perLSerr = (perLTooth - 0.5) * 0.040 * perLGate; // 峰幅 0.020 = 坡宽 50%（变频档中幅）
  float perLEdge = perLEnv + perLSerr - abs(perLP.x);
  return clamp(perLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Mid 档叶形覆盖率（SDF 单一来源第二变体——**齿带版**，cerasifera 判例镜像：中距
 * 7–9 齿/侧变频细齿在观距亚像素化 + alphaToCoverage 半透明边 → 碎点/纱窗风险——
 * 中距身份 = 粗齿带剪影〔4.5 齿/侧〕保锯齿辨识）；与 High/Low 并列同函数名同签名，
 * 深度材质按档取用。包络/收口/变奏三项与 High 逐字同源；去变频（粗带统计即可）。
 * 零 facVnoise（深度同源前提）。
 */
const PER_LEAF_SDF_MID = /* glsl */ `
float perLeafAlpha(vec2 perLUv, float perLRand) {
  vec2 perLP = vec2(perLUv.x - 0.5, perLUv.y);
  float perLPow = mix(0.76, 0.92, fract(perLRand * 3.913 + 0.37)); // （与 High 逐字同源）
  float perLEnvSin = sin(3.14159 * pow(clamp(perLP.y, 0.001, 0.999), perLPow));
  float perLEnv = 0.5 * pow(perLEnvSin, mix(0.80, 1.24, smoothstep(0.30, 0.94, perLP.y)));
  // 齿带版（Mid）：4.5 齿/侧粗带 pow2.0（峰幅 0.024）——去变频（中距细齿亚像素 → 粗带剪影）
  float perLTooth = pow(0.5 + 0.5 * cos(perLP.y * 28.27 - perLRand * 6.28), 2.0);
  float perLGate = smoothstep(0.02, 0.10, perLP.y) * (1.0 - smoothstep(0.88, 0.96, perLP.y));
  float perLSerr = (perLTooth - 0.5) * 0.048 * perLGate; // 峰幅 0.024 = 坡宽 60%（粗带档）
  float perLEdge = perLEnv + perLSerr - abs(perLP.x);
  return clamp(perLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Low 档叶形覆盖率（SDF 单一来源分档——与 High 版同函数名同签名，深度材质按档取
 * 用）：包络 + 变奏即可——去锯齿载波（**锯齿细化**：远距齿不可辨 Spec §7 牺牲顺序
 * 首位；片元零噪声先天成立）。包络/收口/变奏三项与 High 逐字同源（档间叶形身份
 * 一致的去细节不改形原则）。
 */
const PER_LEAF_SDF_LOW = /* glsl */ `
float perLeafAlpha(vec2 perLUv, float perLRand) {
  vec2 perLP = vec2(perLUv.x - 0.5, perLUv.y);
  float perLPow = mix(0.76, 0.92, fract(perLRand * 3.913 + 0.37)); // （与 High 逐字同源）
  float perLEnvSin = sin(3.14159 * pow(clamp(perLP.y, 0.001, 0.999), perLPow));
  float perLEnv = 0.5 * pow(perLEnvSin, mix(0.80, 1.24, smoothstep(0.30, 0.94, perLP.y)));
  float perLEdge = perLEnv - abs(perLP.x); // 去锯齿载波（perLRand 保留双参签名沿家族契约、Low 不用）
  return clamp(perLEdge / 0.04 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────────

/**
 * 花卡结构核心（方案 A 平移不变——cerasifera 复制结构 + 单生朵点阵）：
 * perFSpread = 横向坐标重建；perFSite = 单生朵点阵（单返回 packed vec4 =
 * (横向距 l, 纵距 lv·ASP, 逐点 hash, 存在门)——单返回零 out 参，X4000 规避纪律）；
 * **零 facVnoise**（inline sin-hash ALU——深度同源红线）。v 采原始域坐标（平移
 * 不变场——卡内任意 v 窗口统计等价，对几何卡 v 基位稳健）。
 */
const PER_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A）：花卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/卡宽中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关）。表面/深度两材质
// 同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float perFSpread(vec3 perFWPos, vec3 perFWNrm) {
  return dot(perFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), perFWNrm))) / ${fmt(PER_CARD_W_MID)};
}
// 单生朵点阵（1 卡 = 1 朵单生重瓣花稀 2 朵并生——FRPS「花单生」三源一致 Verified 统计
// 实现，cerasifera 同型；参数域去相关）：行距 0.92–1.00 + 行内点距 0.93–1.02 + 行错位
// 逐行 hash → 1×1 卡窗期望 ≈1 朵（中位 1 / 少数 2 朵并生 / 少数空卡）；95% 点有花
// （贴枝密布读向——缺席 5% 花间空隙，满壳「fully shell-like」比 cerasifera 93% 密一档）。
vec4 perFSite(float perFS, float perFT, float perFPh) {
  float perFSigT = 0.92 + 0.08 * fract(perFPh * 8.3 + 0.23); // 行距（逐卡相位键控——卡间统计差异）
  float perFSigS = 0.93 + 0.09 * fract(perFPh * 5.9 + 0.47); // 行内点距
  float perFKy = floor(perFT / perFSigT + 0.5);
  float perFRh = fract(sin(perFKy * 283.1 + 19.7 + perFPh * 8.3) * 43758.5453); // 逐行 hash（错位去相关）
  float perFTv = perFT - perFKy * perFSigT; // 距最近点行有符号纵距
  float perFTc = (perFS - perFRh * perFSigS) / perFSigS;
  float perFKm = floor(perFTc + 0.5);
  float perFL = (perFTc - perFKm) * perFSigS; // 距最近点心有符号横距
  float perFHm = fract(sin((perFKy * 7.0 + perFKm) * 283.1 + 19.7 + perFPh * 5.9) * 43758.5453); // 逐点 hash（u 相位通道——每卡花位差异）
  float perFPresent = step(0.05, fract(perFHm * 7.7)); // 95% 点有花（缺席 = 花间空隙）
  return vec4(perFL, perFTv * ${fmt(PER_CARD_ASP)}, perFHm, perFPresent);
}
`;

/**
 * 花卡覆盖率（High 全形——**朵级重瓣三层场**）：alpha = 单生朵盘 + 花梗收窄细带
 * （点阵场单一来源 perFSite）；**朵级直接驱动 alpha**（单生花卡：卡级内容 = 朵级，
 * cerasifera 同判）。色通道五路（bud 蕾罩 / var 逐朵谱位 / tint 外轮瓣谷微暗+皱波
 * 明暗 / inner 内轮瓣化填充层 / center 中心深化渐变）不影响 alpha 形状、只乘色。
 * 外轮五瓣免 atan（复数幂 z⁵→cos5θ）+ 皱波缘载波 cos25θ（u⁵ 第二套复乘——
 * FRPS/双问「皱波缘」）+ **内轮密集层 cos15θ = Re(u³)（借 u² 一乘复用——重瓣增量
 * ≈0.5×）**。out 参五通道无条件覆写（X4000 口径——深度调用以哑元接收）。零
 * facVnoise（深度同源红线）。
 */
const PER_FLOWER_ALPHA = /* glsl */ `
float perFlowerAlpha(vec2 perFUv, float perFS, float perFBudFrac, out float perFBud, out float perFVar, out float perFTint, out float perFInner, out float perFCenter) {
  perFBud = 0.0; perFVar = 0.0; perFTint = 1.0; perFInner = 0.0; perFCenter = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性白）
  float perFT = perFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float perFPh = perFUv.x; // 逐卡相位（几何冻结契约）
  vec4 perFSi = perFSite(perFS, perFT, perFPh);
  float perFD = length(vec2(perFSi.x, perFSi.y)); // 距点心（各向同性折算）
  float perFBudOn = step(fract(perFSi.z * 5.31), perFBudFrac); // 蕾子域（冠面粉晕带驱动蕾比——SDF 子域非 v 分域）
  float perFRb = 0.32 + 0.06 * fract(perFSi.z * 6.31); // 朵半径（瓣展端——满卡 billboard 放大记档：真花径/卡宽 0.20–0.30 Verified 为身份比例尺，绘制尺寸 M25 带锚定）
  float perFBudR = perFRb * (0.44 + 0.05 * fract(perFSi.z * 9.13)); // 蕾盘半径（未开实盘）
  // 外轮五瓣场 + 皱波缘载波（免 atan 复数幂——cerasifera 镜像；满圆读向谷浅化 0.56〔重瓣 rose 型 vs 单瓣平开〕）
  float perFRot = fract(perFSi.z * 7.91) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float perFCR = cos(perFRot);
  float perFSR = sin(perFRot);
  vec2 perFZ = vec2(perFSi.x * perFCR + perFSi.y * perFSR, perFSi.y * perFCR - perFSi.x * perFSR); // 朵内旋转
  vec2 perFZ2 = vec2(perFZ.x * perFZ.x - perFZ.y * perFZ.y, 2.0 * perFZ.x * perFZ.y);
  vec2 perFZ4 = vec2(perFZ2.x * perFZ2.x - perFZ2.y * perFZ2.y, 2.0 * perFZ2.x * perFZ2.y);
  vec2 perFZ5 = vec2(perFZ4.x * perFZ.x - perFZ4.y * perFZ.y, perFZ4.x * perFZ.y + perFZ4.y * perFZ.x);
  vec2 perFU = perFZ5 / max(length(perFZ5), 0.000001); // 单位化 → (cos5θ, sin5θ)（朵心 0 除守卫）
  vec2 perFU2 = vec2(perFU.x * perFU.x - perFU.y * perFU.y, 2.0 * perFU.x * perFU.y); // u² = e^{i10θ}
  vec2 perFU4 = vec2(perFU2.x * perFU2.x - perFU2.y * perFU2.y, 2.0 * perFU2.x * perFU2.y); // u⁴ = e^{i20θ}
  float perFW5 = perFU4.x * perFU.x - perFU4.y * perFU.y; // Re(u⁵) = cos25θ（每瓣 5 波——皱波缘载波）
  float perFG15 = perFU2.x * perFU.x - perFU2.y * perFU.y; // Re(u³) = cos15θ（内轮密集层——15 = 瓣数域中值 20 − 外轮 5，PERSICA_INNER_PETAL_FREQ）
  float perFPet = 0.5 + 0.5 * perFU.x; // 外轮五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float perFP15 = 0.5 + 0.5 * perFG15; // 内轮密集短瓣波（15 短瓣缘）
  float perFRad = perFRb * (0.56 + 0.32 * pow(perFPet, 0.55) + 0.05 * pow(perFPet, 1.5) * perFW5); // 外轮瓣缘半径场（谷浅 0.56 满圆读向；波状项门控于瓣身——瓣间谷无波）
  // 花梗收窄细带（FRPS「花梗极短或几无梗」贴枝读向——下伸带 0.05 ASP 单位 ≈ 5mm；色 = 暗红花枝同调近景弱表达）
  float perFPedW = 0.009 + 0.003 * fract(perFSi.z * 7.31);
  float perFPedGate = smoothstep(-0.062, -0.05, perFSi.y) * (1.0 - smoothstep(-0.008, 0.0, perFSi.y)); // 点心下伸收窄带（几无梗）
  float perFPedEdge = mix(-1.0, perFPedW - abs(perFSi.x), perFPedGate * perFSi.w);
  float perFDisc = mix(-1.0, mix(perFRad, perFBudR, perFBudOn) - perFD, perFSi.w); // 开朵重瓣三层 / 蕾实盘（mix 负向 = 门控区真裁穿）
  // 内轮瓣化填充层（重瓣核心——「心部被瓣填充蕊不可见」双问直接证据；蕊盘黄不做〔蕊不可见〕）：
  float perFPetalN = ${fmt(PERSICA_FLOWER_CARD.petalsMin)} + ${fmt(PERSICA_FLOWER_CARD.petalsSpan)} * fract(perFSi.z * 4.13); // 朵间瓣数谱位 10–30（profile 瓣数统计域单源消费——Inferred 照片双问承重，"+" 开放端 = 密度谱位承载）
  float perFDens = (perFPetalN - ${fmt(PERSICA_FLOWER_CARD.petalsMin)}) / ${fmt(PERSICA_FLOWER_CARD.petalsSpan)}; // 密度归一（瓣多 → 内轮环外移 + 中心带加宽 = 更满）
  float perFRingR = perFRb * mix(0.42, 0.58, perFDens); // 内轮环半径（密度键控）
  float perFInRing = 1.0 - smoothstep(0.018, 0.055, abs(perFD - perFRingR)); // 内轮环带（内轮短瓣缘——层叠读向源）
  float perFCore = smoothstep(perFRingR * 0.66, perFRingR * 0.34, perFD); // 心部密集短瓣域（环内满填——蕊不可见的填充表达）
  perFInner = perFSi.w * (1.0 - perFBudOn) * max(perFInRing * perFP15, perFCore * (0.55 + 0.45 * perFP15)); // 内轮层强度（环带瓣缘调制 + 心部密集域）
  perFCenter = perFSi.w * (1.0 - perFBudOn) * (1.0 - smoothstep(perFRingR * 0.72, perFRingR * 1.18, perFD)); // 中心深化径向渐变（内圈带——色端消费）
  // 色通道：蕾罩（蕾深粉——整盘绝对混合）/ 逐朵淡红-玫瑰粉谱位 / 外轮瓣谷微暗 + 皱波明暗
  perFBud = (1.0 - smoothstep(perFBudR, perFBudR + 0.012, perFD)) * perFSi.w * perFBudOn; // 蕾盘（深粉实盘）
  perFVar = perFSi.w * fract(perFSi.z * 4.71); // 逐朵淡红-玫瑰粉谱位（0 = 淡红端 / 1 = 玫瑰粉端）
  perFTint = (mix(0.82, 1.0, pow(perFPet, 0.55)) - 0.07 * step(perFRad, perFD) - 0.04 * perFW5 * pow(perFPet, 1.5)) * perFSi.w + (1.0 - perFSi.w); // 外轮瓣谷微暗 + 皱波明暗 + 盘外留白深一档（结构外中性白 1.0）
  return clamp(max(perFDisc, perFPedEdge) / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——先例花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心与 High 同构但**盘级**（影 pass 不吃瓣级账
 * 同判——重瓣三层/皱波缘随档去，盘半径 = 0.90·Rb 缓坡圆 + 蕾实盘 + 花梗收窄细带）；
 * 色通道降为盘级统计（var 逐朵谱位 / bud 蕾染弱层 / **center 盘级中心深化**——中距
 * 重瓣身份 = 淡粉盘 + 深粉心 + 深粉蕾点）。深度材质三档同体取用本版。
 */
const PER_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float perFlowerAlpha(vec2 perFUv, float perFS, float perFBudFrac, out float perFBud, out float perFVar, out float perFTint, out float perFInner, out float perFCenter) {
  perFBud = 0.0; perFVar = 0.0; perFTint = 1.0; perFInner = 0.0; perFCenter = 0.0;
  float perFT = perFUv.y;
  float perFPh = perFUv.x;
  vec4 perFSi = perFSite(perFS, perFT, perFPh);
  float perFD = length(vec2(perFSi.x, perFSi.y));
  float perFBudOn = step(fract(perFSi.z * 5.31), perFBudFrac);
  float perFRb = 0.32 + 0.06 * fract(perFSi.z * 6.31);
  float perFBudR = perFRb * (0.44 + 0.05 * fract(perFSi.z * 9.13));
  float perFPedW = 0.009 + 0.003 * fract(perFSi.z * 7.31);
  float perFPedGate = smoothstep(-0.062, -0.05, perFSi.y) * (1.0 - smoothstep(-0.008, 0.0, perFSi.y));
  float perFPedEdge = mix(-1.0, perFPedW - abs(perFSi.x), perFPedGate * perFSi.w);
  float perFDisc = mix(-1.0, mix(perFRb * 0.90, perFBudR, perFBudOn) - perFD, perFSi.w); // 盘级 alpha（重瓣三层随档去——影 texel ~16cm 下不可辨）
  // 盘级色通道（谱位/蕾染/中心深化保留——中距重瓣身份）
  perFVar = perFSi.w * fract(perFSi.z * 4.71);
  perFBud = perFSi.w * perFBudOn; // 蕾染层（盘级）
  perFCenter = perFSi.w * (1.0 - perFBudOn) * (1.0 - smoothstep(perFRb * 0.18, perFRb * 0.52, perFD)); // 盘级中心深化（粗渐变——瓣级亚像素下中距可辨）
  return clamp(max(perFDisc, perFPedEdge) / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 双分支 + 实心守卫（冠卡影深度材质的域路由）：v≥6.0 叶域（aLeafRand>0
 * → 叶 SDF；干皮组 rand≡0 → 实心守卫——platanus 恒等 attribute 先例）；v<6.0 花
 * 卡 alpha（SIMPLE 版——影 pass 不吃瓣级账）。**不随卡分叉**（v 域双分支恒在——
 * Runtime 跨卡共享一份深度材质）。单返回形态 + 声明处初始化（T021.8 X4000 修复
 * 口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const PER_DEPTH_ALPHA = /* glsl */ `
float perDepthAlpha(vec2 perUv, float perRand) {
  float perD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径）
  if (perUv.y >= 6.0) {
    perD = mix(1.0, perLeafAlpha(vec2(perUv.x, clamp((perUv.y - 6.0) / 0.97, 0.001, 0.999)), perRand), step(0.0001, perRand)); // 叶卡裁切（干皮守卫 rand≡0）
  } else {
    float perDBud = 0.0; float perDVar = 0.0; float perDTint = 1.0; float perDInner = 0.0; float perDCenter = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    perD = mix(1.0, perFlowerAlpha(vec2(perUv.x, perUv.y), perFSpread(vTreePos, vCardNrm), 0.25, perDBud, perDVar, perDTint, perDInner, perDCenter), step(0.0001, perRand)); // 花卡裁切（色通道哑元）
  }
  return perD;
}
`;

// ── 叶域体（default/foliage 两卡共享段——叶身份跨卡恒定）──────────────────────────

/** 叶片元头（<map_fragment> 后注入；v 域归一 (v−6.0)/0.97——顶边 0.03 安全边） */
const PER_LEAF_HEAD = /* glsl */ `
// persica:leaf —— 披针变频锯齿 SDF 裁切 + 逐叶变奏（叶域 v∈[6,7) 归一——冻结 v 契约消费）
float perLAlpha = perLeafAlpha(vec2(vUv.x, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)), vLeafRand);
diffuseColor.a = perLAlpha;
perCardAlpha = perLAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 标准绿基（绝对赋值——花/叶两域并存的冠卡材质结构；NC Green 词集正常绿相）
// 逐叶身份（aLeafRand）：色相两端（冷绿 ↔ 暖黄绿——正常绿叶相变幅；通道摆幅 ≤15% 纪律）+ 明度 ±7%
vec3 perLHue = mix(vec3(0.96, 1.01, 1.05), vec3(1.07, 1.04, 0.88), fract(vLeafRand * 6.513 + 0.29));
float perLLuma = 0.92 + 0.14 * fract(vLeafRand * 4.517 + 0.53);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；采样偏移与先例去相关） */
const PER_LEAF_CLUMP = /* glsl */ `
// 冠内：中频叶团斑块（波长 ≈0.83m ≈ 团块 1/6–1/12 冠幅〔4.9m 档〕——叶幕层叠复合质感；采样偏移与先例去相关）
perClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.63, vTreePos.y - vTreePos.z * 0.57) * 1.21 + vec2(51.3, 39.7));
`;

/** 冠内竖向自遮蔽（三档共用——颜色层次保留面；冠基 1.9m 工程占位锚——3c 未出冠基实测保留） */
const PER_LEAF_SHADE = /* glsl */ `
float perLShade = clamp((vTreePos.y - 1.9) / 1.7, 0.0, 1.0); // 冠基 ≈1.9m 工程占位（4.9m 档——挂高段 1.9/4.9052 = 0.387 ≈0.40 读向不变；3c 未出冠基实测占位保留）；带宽 1.7 家族量级
`;

/** High 专属：脉型（中脉亮带 + 侧脉斜伸——侧脉对数 Spec 无载，工程设定弱层不立对数锚，
 *  中距档弱表达）+ 叶柄腺点（桃典型蜜腺——FRPS/NC State Verified，位置/尺度工程
 *  设定档）。纯 ALU。 */
const PER_LEAF_VEIN = /* glsl */ `
// 叶脉（侧脉对数 Spec 无载——工程设定弱层，中距档弱表达不承重）：中脉亮带 + 羽状
// 侧脉斜伸（载波 43.98 ≈ 2π·7——披针长叶分布带上移收窄）；纯 ALU
vec2 perLVP = vec2(vUv.x - 0.5, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999));
float perLVeinMid = 1.0 - smoothstep(0.012, 0.040, abs(perLVP.x)); // 中脉带（平顶加宽——家族口径）
float perLVeinLat = pow(max(0.0, sin(perLVP.y * 43.98 - abs(perLVP.x) * 26.0 + (vLeafRand - 0.5) * 0.6)), 5.0)
  * (1.0 - perLVeinMid)
  * smoothstep(0.04, 0.11, perLVP.y) * (1.0 - smoothstep(0.80, 0.90, perLVP.y)); // 侧脉斜伸（纤细不达缘；披针分布带收窄）
// 叶柄腺点（FRPS「叶柄…常具1至数枚腺体」+ NC State "2 small glands at the base" Verified——
// 桃典型蜜腺近景弱表达；位置/尺度 = 工程设定档）：叶基中脉两侧双点带
float perLGlandV = smoothstep(0.025, 0.045, perLVP.y) * (1.0 - smoothstep(0.09, 0.13, perLVP.y)); // 叶基竖带
float perLGlandH = 1.0 - smoothstep(0.016, 0.030, abs(abs(perLVP.x) - 0.062)); // 中脉两侧双点环带
float perLGland = perLGlandV * perLGlandH;
`;

/** High 专属：合成（叶团乘子 + 脉两件调制——弱表达 0.36/0.22 + 腺点红褐弱表达 0.45） */
const PER_LEAF_MUL_HIGH = /* glsl */ `
vec3 perLMul = perLHue * perLLuma * (0.80 + 0.20 * perLShade) * (0.94 + 0.12 * perClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
perLMul = mix(perLMul, perLMul * vec3(1.42, 1.22, 1.06), perLVeinMid * 0.36 + perLVeinLat * 0.22); // 中脉身份层 + 侧脉弱层（淡绿亮读向）
perLMul = mix(perLMul, perLMul * vec3(0.88, 0.58, 0.52), perLGland * 0.45); // 叶柄腺点红褐（蜜腺——近景弱表达档）
diffuseColor.rgb *= perLMul;
`;

/** Mid/Low：合成（去叶团/脉/腺点——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const PER_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 perLMul = perLHue * perLLuma * (0.80 + 0.20 * perLShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= perLMul;
`;

/** 叶背淡绿弱档（三档共用，纯 ALU 零采样零分支——FRPS 原种机制上面 smooth/下面
 *  few hairs 的弱档两面色差） */
const PER_LEAF_BACK = /* glsl */ `
// 叶背淡绿弱档（R/G 主导提亮 B 微抬 = 淡绿黄向——弱于 yedoensis (1.13,1.15,1.05) 一档
// 〔few hairs 弱档〕）：gl_FrontFacing 区分背面（背面法线由 three 双面光照自动翻转，
// 只调固有色）；两面糙度差 +0.05（下面 few hairs 弱档——见 roughnessmap 注入）；纯 ALU
diffuseColor.rgb *= mix(vec3(1.06, 1.09, 1.03), vec3(1.0), float(gl_FrontFacing));
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用 + 冠面粉晕带场；High/Mid/Low 同体——档差在 perFlowerAlpha 变体） */
const PER_FLOWER_HEAD = /* glsl */ `
// persica:flower —— 花卡 SDF 裁切（方案 A 平移不变——v<6.0 花卡域，冻结 v 契约消费）
float perFBudFrac = 0.18 + 0.14 * (0.5 + 0.5 * sin(vTreePos.x * 0.78 + vTreePos.z * 0.52) * sin(vTreePos.y * 0.62 - vTreePos.x * 0.42 + 2.4)); // 冠面粉晕带（ALU 低频场调制蕾比 0.18–0.32）
float perFBud; float perFVar; float perFTint; float perFInner; float perFCenter;
float perFAlpha = perFlowerAlpha(vUv, perFSpread(vTreePos, vCardNrm), perFBudFrac, perFBud, perFVar, perFTint, perFInner, perFCenter);
diffuseColor.a = perFAlpha;
perCardAlpha = perFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成（重瓣三层色链：开瓣淡红基 × 谱位 × 外轮微暗 → 内轮瓣缘阴影 → 中心
 *  深化绝对混合 → 蕾深粉绝对混合 → 花梗暗红收窄带——三档同体；色锚三常量 = profile
 *  单源直进 GLSL 绝对赋值） */
const PER_FLOWER_COLOR = /* glsl */ `
// 淡红主调（花色谱第三系）：逐朵谱位 + 外轮瓣谷微暗/皱波明暗 + 内轮层叠阴影 + 中心深化 + 蕾深粉（profile 色锚单源）
vec3 perFCol = ${v3(flowerLinear)} * mix(vec3(1.0), vec3(1.0, 0.968, 0.978), perFVar); // 逐朵淡红-玫瑰粉谱位（谱位不越玫瑰粉端）
perFCol *= vec3(perFTint); // 外轮瓣谷微暗 + 皱波明暗（朵级五瓣/波状角载波——High；Mid/Low 恒 1.0 中性）
perFCol = mix(perFCol, perFCol * vec3(0.93, 0.87, 0.94), perFInner * 0.38); // 内轮瓣缘阴影（层叠密度感——重瓣读向色证据）
perFCol = mix(perFCol, ${v3(centerLinear)}, perFCenter * 0.80); // 中心深化（内圈带绝对混合——PERSICA_FLOWER_CENTER_COLOR 单源）
perFCol = mix(perFCol, ${v3(budLinear)}, perFBud); // 蕾深粉（蕾盘整域绝对混合——PERSICA_FLOWER_BUD_COLOR 单源）
vec4 perFPedCh = perFSite(perFSpread(vTreePos, vCardNrm), vUv.y, vUv.x); // 花梗暗红收窄细位（第二次场求值取 l/存在通道——先例同法）
float perFPedM = perFPedCh.w * (1.0 - smoothstep(0.006, 0.012, abs(perFPedCh.x))) * smoothstep(-0.062, -0.05, perFPedCh.y) * (1.0 - smoothstep(-0.008, 0.0, perFPedCh.y)); // 收窄细带罩（半宽内 + 下伸域——几无梗贴枝）
perFCol = mix(perFCol, perFCol * vec3(0.34, 0.20, 0.19), perFPedM * 0.75); // 花梗暗红（贴枝弱表达档）
diffuseColor.rgb = perFCol;
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  叶域：0.325 家族值域链中带（国槐 = **碧桃 0.325**——桃叶普通透射档，无 "highly
 *  translucent" 证据不取顶档，工程设定标注）+ 绿黄透射色；花域：0.17 暖粉白弱透
 *  （花瓣薄透——工程设定）。 */
const PER_CANOPY_TRANSLUCENCY = /* glsl */ `
// persica:canopy —— 背光透射（v 域双分支）：叶 0.325（链中带：朴 0.30 < 栾 0.32 < 国槐 = 碧桃 0.325 < 东京樱花 = 乌桕 0.33 < 银杏 = 紫叶李 0.34）绿黄光晕 / 花 0.17 暖粉白（花瓣薄透）
#if NUM_DIR_LIGHTS > 0
  float perBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  if (vUv.y >= 6.0) {
    float perTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.61); // 逐叶透光强度变奏
    outgoingLight += vec3(0.55, 0.88, 0.38) * directionalLights[0].color * pow(perBackF, 3.0) * perTransVar * perCardAlpha * 0.325;
  } else {
    outgoingLight += vec3(1.00, 0.91, 0.92) * directionalLights[0].color * pow(perBackF, 3.0) * perCardAlpha * 0.17; // 花瓣薄透（暖粉白——逆光花冠读向）
  }
#endif
`;

/** foliage 卡透射（叶域 only——花域分支不编译） */
const PER_FOLIAGE_TRANSLUCENCY = /* glsl */ `
// persica:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float perBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float perTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.61);
  outgoingLight += vec3(0.55, 0.88, 0.38) * directionalLights[0].color * pow(perBackF, 3.0) * perTransVar * perCardAlpha * 0.325;
#endif
`;

// ── 皮（组 0）配方主体（<map_fragment> 后注入）────────────────────────────────────

/** 皮域：暗红褐单色调微变（三档共用——Low 保留面的唯一采样） */
const PER_BARK_TONE = /* glsl */ `
float perTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(47.3, 31.9)); // 单色调微变 ±5%（暗红褐单色系无剥落无三色带——FRPS 基色端）`;

/** 横向皮孔密带场（High/Mid 共用——第 18 语言第三变体身份核心，全 ALU 网格 hash；
 *  参数域谱系内偏移去相关 vs 两先例 + 「大量小皮孔」密一档） */
const PER_BARK_BAND = /* glsl */ `
// 皮孔横纹密带（第 18 语言第三变体——NC State "horizontal lenticels" + FRPS「大量小皮孔」
// Verified 机制同系）：14×52 格 hash 抖动（vs yedoensis 18×64 / cerasifera 16×58 谱系内
// 偏移）；u 向拉长 + v 向压扁（横纹带 = 沿干周横伸短带）+ 微斜错落 0.26；62% 格有带
// （「大量」密一档——两先例 55%/58%）；深色 ×(0.78,0.76,0.74)；干侧显纹（4.9m 档门控
// 1.5–2.5 = 5.5m 预定 1.7–2.8 等比 ×0.892 重定——横纹显于干、上部衰减；3c 实测同步轮收口）
vec2 perBc = vec2(vUv.x * 14.0, vUv.y * 52.0);
vec2 perBId = floor(perBc);
float perBR = fract(sin(dot(perBId, vec2(127.1, 311.7)) + 43.1) * 43758.5453);
vec2 perBF = fract(perBc) - 0.5 - (vec2(fract(perBR * 6.13), fract(perBR * 3.71)) - 0.5) * 0.50;
float perBD = length(vec2(perBF.x * 0.62, perBF.y * 2.28 + perBF.x * 0.26)); // 横向短纹带（u 长扁 + 微斜）
perBand = (1.0 - smoothstep(0.16, 0.32, perBD)) * step(0.38, perBR); // 赋值域变量（跨 include 供 roughness 消费）
perBand *= 1.0 - 0.62 * smoothstep(1.5, 2.5, vTreePos.y); // 干侧显纹门控（4.9m 档定带 = 原 1.7/2.8 等比 ×0.892——3c 实测同步轮收口）
`;

/** 小枝两档门控（三档共用——结构剪影项；fraxinus 两档先例语法，FRPS 小枝「绿色，
 *  向阳处转变成红色，有光泽」Verified——第三色读向 vs fraxinus 黄褐红铜 / cerasifera
 *  暗红对；门控 4.9m 档定带 = 5.5m 预定等比 ×0.892 重定——3c 实测同步轮收口；皮管
 *  v = 累计弧长契约注记——细枝管 v 小） */
const PER_BARK_TWIG = /* glsl */ `
// 小枝两档（FRPS「小枝细长，无毛，有光泽，绿色，向阳处转变成红色」Verified）：
// 当年生向阳红（转红端主读向——最高位 × 中低弧长）+ 嫩枝绿（最幼端）；4.9m 档门控
// 定带（原 3.1/4.4、2.0/3.3 = 5.5m 预定等比 ×0.892——3c 实测同步轮收口）
float perTwigRd = smoothstep(2.8, 3.9, vTreePos.y) * (1.0 - smoothstep(0.42, 0.88, vUv.y)); // 当年生向阳红域
float perTwigGr = smoothstep(1.8, 2.9, vTreePos.y) * (1.0 - smoothstep(0.38, 0.84, vUv.y)); // 嫩枝绿域（最幼端）
`;

/** High：合成（纹带 + 干基暗化 + 小枝两档） */
const PER_BARK_MUL = /* glsl */ `
vec3 perBarkMul = vec3(0.95 + 0.10 * perTone); // 暗红褐基底（单色调微变）
perBarkMul *= mix(vec3(1.0), vec3(0.78, 0.76, 0.74), perBand * 0.86); // 皮孔横纹密带（深色 prominence——密带档微弱一档）
perBarkMul *= mix(vec3(1.0), vec3(0.90, 0.89, 0.88), (1.0 - smoothstep(0.3, 1.4, vTreePos.y)) * 0.6); // 干基暗化（家族惯例低调项）
perBarkMul = mix(perBarkMul, perBarkMul * vec3(0.88, 1.13, 0.76), perTwigGr * 0.45); // 嫩枝绿（FRPS「绿色」端）
perBarkMul = mix(perBarkMul, perBarkMul * vec3(1.32, 0.78, 0.72), perTwigRd * 0.55); // 当年生向阳红（FRPS「向阳处转变成红色」——转红端主读向）
diffuseColor.rgb *= perBarkMul;
`;

/** Mid：合成（去干基暗化——低调项；纹带/小枝两档保留——中距身份） */
const PER_BARK_MUL_MID = /* glsl */ `
vec3 perBarkMul = vec3(0.95 + 0.10 * perTone);
perBarkMul *= mix(vec3(1.0), vec3(0.78, 0.76, 0.74), perBand * 0.86); // 皮孔横纹密带保留（中距「横纹暗红褐干」身份）
perBarkMul = mix(perBarkMul, perBarkMul * vec3(0.88, 1.13, 0.76), perTwigGr * 0.45);
perBarkMul = mix(perBarkMul, perBarkMul * vec3(1.32, 0.78, 0.72), perTwigRd * 0.55);
diffuseColor.rgb *= perBarkMul;
`;

/** Low：合成（色调均值化常量 + 嫩枝绿档保留——远距剪影项；零噪声采样） */
const PER_BARK_MUL_LOW = /* glsl */ `
vec3 perBarkMul = vec3(1.0); // 色调均值化（±5% 微变远距不可辨）
perBarkMul = mix(perBarkMul, perBarkMul * vec3(0.88, 1.13, 0.76), perTwigGr * 0.45); // 嫩枝绿档（结构剪影项三档保留——冠缘绿细枝读向）
diffuseColor.rgb *= perBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（重瓣花 + 叶双域 v 路由——**重瓣花语言首例 + 先花后叶满壳型第二例**）。
 * preset 双路由（几何侧按卡分源，yedoensis 型）：缺省/'default'/未知 id = default
 * 花期淡红重瓣满壳相（v<6.0 花卡域〔单生朵点阵 + 朵级重瓣三层场〕+ v≥6.0 零星叶域
 * 〔盛花末段幼梢弱读向〕）；'foliage' = 花后绿叶满冠相（叶域 only——**花域分支不
 * 编译**，program 更瘦；叶域 GLSL 与 default 逐字同源 = 叶身份跨卡恒定）。level
 * 分档（缺省 'high'）：Mid 花域 SIMPLE（重瓣三层随档去——盘级 + 盘级中心深化）+
 * 叶域换 SDF_MID 齿带版（中距变频细齿亚像素→粗齿带剪影）+ 去叶脉/腺点/叶团（透射
 * High/Mid 保留——逆光绿晕中距读向）；Low 再换叶 SDF_LOW（去锯齿载波）+ 去透射，
 * 片元零噪声。风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致；花卡高频低幅
 * 颤档经 uv.y 域开关与叶档差异化）。
 * 底参：default 基色 PERSICA_FLOWER_CARD_COLOR 淡红（profile 单源——记账位，GLSL
 * 域内绝对赋值）/ foliage PERSICA_LEAF_CARD_COLOR 标准绿 / m 0 / r 0.63（上面
 * smooth——NC State 机制映射家族中带微泽端；花域 0.74 经 roughness 注入域覆写）/
 * DoubleSide（卡面双面可见）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。
 */
export function createPersicaCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const isFoliage = preset === 'foliage';
  const material = new THREE.MeshStandardMaterial({
    color: isFoliage ? PERSICA_LEAF_CARD_COLOR : PERSICA_FLOWER_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；花色锚 = profile 单源）
    metalness: 0,
    roughness: 0.63, // 叶域底参（上面 smooth 微泽端——花域 0.74 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  // 叶 SDF 三变体（SDF 单一来源分档——Mid 齿带版判例镜像 / Low 去载波）
  const leafSdf = level === 'low' ? PER_LEAF_SDF_LOW : level === 'mid' ? PER_LEAF_SDF_MID : PER_LEAF_SDF;
  const flowerAlpha = level === 'high' ? PER_FLOWER_ALPHA : PER_FLOWER_ALPHA_SIMPLE; // 重瓣三层场只在近景 High
  const leafBody = level === 'high'
    ? PER_LEAF_HEAD + PER_LEAF_CLUMP + PER_LEAF_SHADE + PER_LEAF_VEIN + PER_LEAF_MUL_HIGH + PER_LEAF_BACK
    : PER_LEAF_HEAD + PER_LEAF_SHADE + PER_LEAF_MUL_SIMPLE + PER_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl 分支消费——块外声明防作用域遮蔽）
  const domainVars = 'float perCardAlpha = 1.0; float perClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isFoliage
    ? /* glsl */ `
// persica:canopy:foliage —— 叶域 only（foliage 卡零花卡——花域分支不编译；花后绿叶满冠相，叶域与 default 逐字同源）
${domainVars}${leafBody}`
    : /* glsl */ `
// persica:canopy —— 冠卡双域 v 路由（花卡域 v∈[0,6) + 零星叶域 v∈[6,7)——冻结 v 契约消费；花期淡红重瓣满壳相）
${domainVars}if (vUv.y >= 6.0) {
${leafBody}
} else {
${PER_FLOWER_HEAD}${PER_FLOWER_COLOR}
}`;
  const transl = isFoliage ? PER_FOLIAGE_TRANSLUCENCY : PER_CANOPY_TRANSLUCENCY;
  const roughness = isFoliage
    ? (level === 'high'
      ? 'roughnessFactor = clamp(0.63 + (perClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.05, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（下面 few hairs 弱档）'
      : 'roughnessFactor = clamp(0.63 + (1.0 - float(gl_FrontFacing)) * 0.05, 0.05, 1.0); // Mid/Low：叶团项随段去（两面糙度差保留）')
    : (level === 'high'
      ? `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.63 + (perClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.05, 0.05, 1.0); // 叶域
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`
      : `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.63 + (1.0 - float(gl_FrontFacing)) * 0.05, 0.05, 1.0); // Mid/Low 叶域
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`);
  // 顶点/片元声明段预拼装（isFoliage 分支——花域 varying/函数不进 foliage 程序）
  const vCardNrmDecl = isFoliage ? '' : 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n';
  const vCardNrmAssign = isFoliage ? '' : 'vCardNrm = normal;\n';
  const flowerFuncs = isFoliage ? '' : `${PER_FLOWER_SITE}\n${flowerAlpha}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${PER_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${PER_WIND}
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
  material.customProgramCacheKey = () => `persica:canopy${levelKeySuffix(level)}${isFoliage ? ':foliage' : ''}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 皮材质（组 0）：**第 18 树皮语言第三变体「暗红褐基 + 横纹皮孔密带 + 中间光泽档 +
 * 小枝绿→向阳红」**（机制同系两先例——Step 1 裁定 5 复用不立第 19；差分 = 基色暗
 * 红褐更暗端 + 密带一档〔「大量小皮孔」〕+ 老化路径鳞片状记档不进〔中龄公园准入〕
 * + 小枝两档第三色读向 + 光泽档自定〔工程设定——小枝光泽实装为向阳红域降糙〕）。
 * level 分档（缺省 'high'）：Mid 去干基暗化（低调项；纹带/小枝两档保留——中距
 * 「横纹暗红褐干 + 冠缘绿/红细枝」身份）；Low 色调均值化 + 嫩枝绿档保留（远距剪影
 * 项），零噪声采样。风动 = 整树缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。
 * **干变不随卡**（两卡同渲——preset 无参）。
 * 底参：暗红褐主调 #6b524c（FRPS「树皮暗红褐色」vs NC State gray 两源张力记档——
 * 主锚中间偏红褐端；谱系色域链第三点：R−G 2 → 19 → **25**；亮度链 persica 89 <
 * 紫叶李 105 < 榉 < 东京樱花 134）/ m 0 / r **0.68 中间光泽档**（光泽词锚在小枝非
 * 干皮——yedoensis 0.60 与 cerasifera 0.74 之间工程设定；小枝向阳红域降糙 −0.10）/
 * FrontSide（皮管闭合实体——无裁切无 alphaTest）。
 */
export function createPersicaBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: 0x6b524c, // 暗红褐（工程设定：FRPS「树皮暗红褐色」主锚中间偏红褐端——亮度链 persica < 紫叶李 < 榉 < 东京樱花）
    metalness: 0,
    roughness: 0.68, // 中间光泽档（FRPS 光泽词锚在小枝——干皮两先例之间工程设定；小枝降糙见注入）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 纹带域 = 皮圆柱 uv（u=环绕一周、v=累计弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? PER_BARK_TWIG + PER_BARK_MUL_LOW // Low：零噪声采样（色调均值化常量 + 嫩枝绿档）
    : level === 'mid'
      ? PER_BARK_TONE + PER_BARK_BAND + PER_BARK_TWIG + PER_BARK_MUL_MID
      : PER_BARK_TONE + PER_BARK_BAND + PER_BARK_TWIG + PER_BARK_MUL;
  // 跨 include 域变量预声明（map 块内赋值 / roughness 注入消费；Low 无纹带为零值）
  const domainVars = level === 'low'
    ? ''
    : 'float perBand = 0.0; // 纹带域变量（roughness 注入消费——块内赋值不重声明）\n';
  const body = `${domainVars}${barkBody}`;
  const barkRoughness = level === 'high'
    ? 'roughnessFactor = clamp(0.68 + perBand * 0.04 - perTwigRd * 0.10 - (1.0 - smoothstep(0.3, 1.4, vTreePos.y)) * 0.02, 0.05, 1.0); // 纹带微糙 + 当年生向阳红域降糙（FRPS「有光泽」小枝光泽档——工程设定）+ 干基微糙'
    : level === 'mid'
      ? 'roughnessFactor = clamp(0.68 + perBand * 0.04 - perTwigRd * 0.10, 0.05, 1.0); // Mid：纹带微糙 + 向阳红降糙保留'
      : 'roughnessFactor = 0.68; // Low：中间光泽档基底（远距镜面剪影不可辨——键一致性保留底参）';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${PER_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${PER_WIND}`,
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
  material.customProgramCacheKey = () => `persica:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：perDepthAlpha 双分支（花卡 SIMPLE
 * alpha / 叶卡 SDF / 干皮实心守卫）+ alphaTest 0.5。level 分档（leaf SDF 档内同步
 * ——Mid = SDF_MID 齿带版 / Low = SDF_LOW；花域 SIMPLE 三档同体——影 texel ~16cm
 * 下重瓣三层不可辨，影 pass 不吃瓣级账）。**深度片元不挂噪声库**——SDF/花卡字符串
 * 零 facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。花域
 * 横向坐标重建与表面同式同名（vTreePos = position（depth 无风动）/ vCardNrm =
 * 原始 normal——Color/Depth 裁切语义一致）。干皮守卫：皮组（aLeafRand 恒 0）→
 * step(0.0001) mix 实心——多材质网格共用本深度材质时皮组不被卡 SDF 误裁
 * （platanus 恒等 attribute 实心守卫先例）。**不随卡分叉**（v 域双分支恒在——
 * Runtime 跨卡共享一份深度材质，koe「深度色无关」先例同款）。风动位移不进 depth
 * pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写
 * 为双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写
 * 为 0.5（与本值一致）。
 */
export function createPersicaCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const leafSdf = level === 'low' ? PER_LEAF_SDF_LOW : level === 'mid' ? PER_LEAF_SDF_MID : PER_LEAF_SDF; // Mid 深度 = SDF_MID（齿带版——档内与表面一致）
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
${PER_FLOWER_SITE}
${PER_FLOWER_ALPHA_SIMPLE}
${PER_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = perDepthAlpha(vUv, vLeafRand); // 双分支：花卡 SIMPLE alpha / 叶卡 SDF / 干皮实心守卫`,
    );
  };
  material.customProgramCacheKey = () => `persica:canopy-depth${levelKeySuffix(level)}`;
  return material;
}
