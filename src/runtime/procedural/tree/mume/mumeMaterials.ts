/**
 * runtime/procedural/tree/mume/mumeMaterials —— 梅花
 * （*Armeniaca mume* Sieb. var. *mume*〔FRPS 38 原变种口径，现口径 *Prunus mume*〕，
 * asset_tree_mume）冠卡（花 + 叶双域）/ 皮 / 冠卡影深度材质（T013.4 Step 3b，阔叶族
 * 第十八材质实例——**花木族第四成员·单瓣圆瓣朵级语言首例〔花型谱系第四式〕+ 花色谱
 * 白系回环第二点 + 先花后叶满壳型方法复制第三例 + 树皮第 19 新语言〔灰绿平滑带〕**）。
 *
 * 职责：复制十七先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce
 * 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按梅花自己的 Reference Spec 换装——Spec
 * docs/research/mume-reference.md **1.0**（任务书锚点 1.0，开工前已校验一致；生产
 * 一律以「消费摘要」区为准，花器官/皮/叶色值域下钻 §5）。
 *
 * 【与几何侧的冻结接口（主代理简报冻结，不得偏离；**偏离清单见文件尾「镜像偏离
 *   记档」——全部为简报明示的设计差异，非契约破例**）】
 *   - 三工厂签名（先例逐名镜像 + 家族第三工厂 = 深度材质）：createMumeCanopy
 *     Material(level, preset) / createMumeBarkMaterial(level) / createMumeCanopy
 *     DepthMaterial(level) => MeshStandardMaterial / MeshDepthMaterial；每次调用全部
 *     new（D17）。**双卡双路由（yedoensis 型直接复制第三例）**：default = 花期白-
 *     淡粉单瓣满壳裸枝相（花卡近满布 + 零星叶 0.025——v 域双分支全配方）；foliage =
 *     花后绿叶满冠相（叶卡 only——canopy 工厂叶域 only 配方，花域分支不编译）。缺省
 *     /'default'/未知 id → default 配方；'foliage' → foliage 配方。
 *   - **色锚所有权在本文件（简报裁定 2——MUME_FLOWER_CARD_COLOR / MUME_FLOWER_
 *     BUD_COLOR / MUME_LEAF_CARD_COLOR 单源定档）**：cerasifera 同型（常量在
 *     Materials）；3a meta presets swatch 与 3c BROADLEAF_CANOPY_CROWN_PRESETS 双卡
 *     两行消费本文件导出常量（三处同源锚点，合并对账用）。**并行纪律**：几何侧
 *     mumeShapeProfile/mumeGeometry 为 procedural-asset-agent 并行交付物（文件集不
 *     相交）——本文件零 profile import，冻结接口派生数（卡宽中值 /0.125 + 各向同性
 *     比 1/0.85）本地单源，**合并对账项①：profile MUME_FLOWER_CARD cardWidthMin +
 *     cardWidthSpan/2 须 = 0.125、cardWidthLengthRatio 须 = 0.85**（家族三先例
 *     cerasifera/persica/yedoensis 均冻结 0.85）。
 *   - **uv 契约（yedoensis/cerasifera/persica 冻结契约逐字镜像）**：花卡 uv.u =
 *     逐卡相位（序内同值，**不得当横向空间坐标用**——011.6 缺陷根因）；横向重建走
 *     平移不变方案 A：s = dot(风前 position, normalize(cross(UP, 卡法线)))/0.125。
 *     **v 域分配冻结：花卡域 v∈[0.0,6.0) / 叶卡域 v∈[6.0,7.0)**——材质域阈值 6.0；
 *     叶域归一 (v−6.0)/0.97（顶边 0.03 安全边，koe 果域同款）。**花域内 SDF 子域
 *     （hash 子域，非 v 分域）：蕾（budOn）/ 萼环（开朵蕊盘外环 + 蕾下半盘）**——
 *     子域以逐点 hash 与径向环带再分，v 段不再切分；花域 v 采原始域坐标平移不变场
 *     消费。
 *   - attribute 接线：树位 vTreePos（风前 position）/ 卡法线 vCardNrm（原始 normal
 *     attribute——花卡横向重建专用；**卡法线与 UP 非共线为几何侧卡姿态前提**，合并
 *     对账项②）；aSeed/aBend 契约字段沿用（aLeafRand 卡身份——逐叶/逐卡变奏键控）；
 *     树高锚 = 1/树高——**5.5m 预定锚（×0.18182；NC 15–20ft 公园典型中值 slot-0 预定
 *     ——persica 校准先例）**：**同步轮纪律记档（模块头记档位）——3c Stage 实测后
 *     若预定锚 vs 实测偏差 >2% 归校准轮同步回调（本文件回调位 = MUM_WIND 的
 *     position.y × 0.18182 行 + 皮门控三带 MUM_BARK_TWIG 两行 + MUM_LEAF_SHADE 冠基
 *     行；摆幅 0.035 / 频率 1.28 为绝对物理量不随锚联动）**；冠基 2.1m 工程占位
 *     （5.5m 档 0.38 挂高段读向，3c 未出冠基实测——占位保留）。两卡同渲干皮故树高
 *     锚与 preset 无关。
 *   - 深度材质同源 GLSL：SDF alpha 与表面材质共享同一 GLSL 字符串
 *     （shadow-visual-sop §1.4）；表面/深度 vTreePos/vCardNrm 同名同值接线；深度
 *     材质不随卡分叉（v 域双分支恒在——**Runtime 跨卡共享一份深度材质**，koe 先例
 *     「深度色无关跨卡共享」同款）。
 *
 * 【朵级 SDF——花型谱系第四式·单瓣 5 圆瓣平开碟形（方法复制 cerasifera 单生朵卡 +
 *   方案 A 平移不变结构；朵级语言按本资产证据改写，限定文件内最小扩展）】
 *   结构 = **单生朵点阵 + 朵级单瓣圆瓣场**两层平移不变 SDF（全 ALU 零噪声）：
 *   ① 横向重建 mumFSpread：花卡 uv 无横向空间坐标（u = 逐卡相位）→ 取绝对横向量
 *      s = dot(position, 卡水平轴)/0.125（卡水平轴 = normalize(cross(UP, 卡法线))；
 *      /0.125 = 花卡宽域 0.10–0.15 中值归一——本地单源，合并对账项①；±号对 |s|
 *      结构无关）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm =
 *      原始 normal）。
 *   ② 单生朵点阵 mumFSite（**1 卡 = 1 朵单生花（稀同芽 2 朵并生）**——FRPS「花单生
 *      或有时2朵同生于1芽内」+ NC "single or paired" + Bean's "singly or in pairs"
 *      三源一致 Verified，cerasifera 同型统计实现第二例；参数域去相关：行距 0.90–
 *      0.98 + 行内点距 0.94–1.02 + 行错位逐行 hash）→ 1×1 卡窗期望 ≈1 朵；96% 点有
 *      花（**满壳密一档**——Spec 双问 B/C「85–90% 枝面覆盖 / nearly every twig」
 *      承重：缺席 4% 花间空隙；vs cerasifera 93%〔花间见叶〕/ persica 95% 各一档）。
 *   ③ 朵级单瓣圆瓣场（**朵级直接驱动 alpha**——单生花卡的必然，cerasifera 同判；
 *      影 pass SIMPLE 盘级去瓣级账同判）：**免 atan 复数幂 cos5θ（族内共用第四例）**
 *      + 瓣缘半径场 r(θ) = Rb·(0.54 + 0.38·P^0.62)——**瓣端圆三项移除**：无波缘
 *      载波（cerasifera cos25θ 第二套复乘移除——FRPS 无波缘记载）、无瓣端下凹
 *      （yedoensis −0.055 缺口项移除——「先端圆钝」反面证据）、无内轮层（persica
 *      cos15θ 填充层移除——单瓣 5 枚 NC "5-petaled" + 江梅型「单瓣」Verified）；
 *      pow 0.62 略宽于两先例（圆阔瓣读向——FRPS「花瓣倒卵形」+ Bean's "broadly
 *      obovate"）+ 谷深 0.54（平开碟形——单瓣平开瓣间谷可辨）。**成本红利记档：
 *      波缘第二套复乘省回 ≈−0.5×，vs cerasifera 花路径 7.5× → mume ≈7×**。
 *   ④ **蕊心淡黄外露可见**（单瓣蕊位——「雄蕊短或稍长于花瓣」FRPS Verified 长度
 *      关系；**蕊色 Unknown 单证淡黄弱表达档**：Spec 明记蕊色无文字源 + A 帧单证
 *      pale yellowish 不承重——弱表达权重 0.75 档记档，vs persica 蕊不建模〔蕊
 *      不可见〕为谱系两极）。
 *   ⑤ **萼紫红褐近景子域**（FRPS「花萼通常红褐色」Verified——紫红褐萼 × 白瓣 =
 *      近景识别位主锚；工程实现 = 色层不影响 alpha）：开朵蕊盘外环（萼筒宽钟形读向
 *      ——蕊盘 d∈[0.014,0.032] 外侧 d∈[0.034,0.078] 环带）+ 蕾下半盘（萼片包裹
 *      蕾基读向——竖向 y<0 半盘）；弱表达 0.55 权重；**Mid/Low/depth 随档去**（近
 *      景子域——中距亚像素）。
 *   ⑥ 蕾粉端→开白-淡粉渐变（hash 子域 + 冠面粉晕带）：蕾深粉 MUME_FLOWER_BUD_
 *      COLOR 整盘绝对混合（蕾端）；budFrac = 0.16 + 0.12·冠面带场 → 0.16–0.28
 *      （**满壳盛花读向**——低于 cerasifera 0.22–0.36 偏粉端一档，与 yedoensis
 *      0.16–0.29 同带）；逐朵白-淡粉水红谱位乘子（谱位不越水红端）。
 *   ⑦ 花梗贴节收窄带（FRPS「花梗短，长约1-3毫米」原句承重——**近无梗贴节**，vs
 *      cerasifera 花梗 1–2.2cm 悬垂 / persica 几无梗贴枝）：下伸带 0.04 ASP 单位
 *      ≈4mm 域上沿映射 + 半宽 0.007–0.010 ≈ 1–3mm 弱表达；色 ×(0.38,0.22,0.24)
 *      紫褐（萼同调近景弱表达档）。
 *   ⑧ 朵径比记档：真实比例尺 = 花径 2–2.5cm / 卡宽 0.10–0.15m = 0.15–0.21
 *      （Verified——与 cerasifera 同档、小于 yedoensis/persica 一档；身份比例尺
 *      记档）。真实比例尺直绘 → 卡填充过低，M25 白覆盖带 [0.75,0.90] 结构性不可达
 *      → **绘制尺寸 = 满卡 billboard 放大**（瓣展端 Rb 0.31–0.365 ≈ 0.62–0.73 卡宽
 *      ——工程设定，cerasifera 0.60–0.72 同档一档内；卡抽象非逐 cm 复刻，族内
 *      同判）。3c 像素量化偏差回调 default 配比（profile 既定回路——crownband-
 *      white 口径判据复用）。
 *
 * 【花色锚单源（本文件定档——白系回环第二点；三常量导出供 3a swatch / 3c 冠色行）】
 *   - **开瓣白-淡粉水红基色**（default 卡花壳主面）MUME_FLOWER_CARD_COLOR #f2e1e5
 *     （R−G = **17**——白系双点谱系链记档：yedoensis 白主调 #f0e8ec〔R−G = 8〕→
 *     **mume 白-淡粉水红端〔R−G = 17，白系第二点——与 yedoensis 可分：色度 +9〕**
 *     ；全族四点链 8〔白〕→ 17〔白-淡粉水红 mume〕→ 20〔粉白 cerasifera〕→ 36
 *     〔淡红 persica〕——mume 与 cerasifera 色度近邻但花型谱系分化〔团簇缺刻 vs
 *     单生圆瓣〕承担互斥；定档依据 = FRPS「花瓣倒卵形，白色至粉红色」种级 + 江梅型
 *     「纯白、水红」+ NC "pale pink" + Bean's "pale rose" + 双问 A「creamy white to
 *     very pale pink with pale rosy blush tips」合域取水红端）；GLSL 端绝对赋值
 *     （线性空间字面量——两域并存的冠卡材质结构）。
 *   - **蕾深粉端** MUME_FLOWER_BUD_COLOR #eab2c4（R−G = 56，亮度 196.8 比基色
 *     230.6 低——蕾期深粉读向；蕾盘整域绝对混合。vs persica 蕾 #e8a4c0〔R−G 68〕
 *     浅一档——白系成员蕾端相应收敛）。
 *   - **叶卡基色 rich green 中值** MUME_LEAF_CARD_COLOR #649a4c（Spec「灰绿色」
 *     〔FRPS 志书锚〕vs "rich green above"〔NC State 园艺营养枝端〕两源张力——
 *     **取 rich green 中值记档**：亮度链 国槐 #568a3e < 碧桃 #5f9247 < **mume
 *     #649a4c** < 东京樱花 #6fa24a < 银杏 #8ab45d——碧桃与东京樱花之间的中值带；
 *     三处同源之二：本文件 ↔ CROWN_PRESETS foliage 行〔3c 接线〕↔ meta presets
 *     swatch〔3a〕）。
 *
 * 【叶 SDF——卵形-椭圆形小锐锯齿单级版（foliage 满冠主卡 + default 零星叶共用域）】
 *   - 包络：卵形↔椭圆形逐叶变奏（FRPS「叶片卵形或椭圆形」Verified——指数 0.84–
 *     1.10 逐叶 rand，峰 v 0.44–0.53 中带；**长宽比 1.6–1.8:1 归几何侧——库内卵-
 *     椭圆端成员，celtis 卵形〔固定 pow 0.76 峰 0.40〕邻系的变奏宽端**）+ 变指数
 *     收口 mix(0.79→1.26)（基部宽楔形至圆形 0.79——介于 yedoensis 圆 0.78 / persica
 *     宽楔 0.80 / 先端尾尖 1.26——介于 persica 渐尖 1.24 / yedoensis 骤尾尖 1.30，
 *     FRPS「先端尾尖」+ NC "acuminate" 承重）。
 *   - **小锐锯齿单级载波**（FRPS「叶边常具小锐锯齿」主锚 + Bean's "sharply and
 *      often doubly toothed" 英源——**双重齿为弱变体档记档不承重**〔"often" 概率
 *      语 + 双重齿 = 主齿缘副齿再切的弱读向；不立两级载波〕）：载波 2π·8 = 50.27
 *      （8 齿/侧——between cerasifera 7.5 / yedoensis 主齿 9）pow **2.4 锐**（锐于
 *      persica 2.2 / cerasifera 圆钝 1.9，钝于 yedoensis 主齿 2.3 略锐一档——「小
 *      锐」读向）+ **峰幅 0.016 = 坡宽 40%**（**小档**——vs persica 0.020 / 碧桃
 *      0.0245 / cerasifera 0.022 全族最小锯齿幅：「小」锐齿直读）+ 齿布全缘端部
 *      渐隐（族同型 gate）。**vs yedoensis 两级载波（56.55/131.9）不串种**。
 *   - Mid = **齿带版**（族判例镜像：中距 8 齿/侧小锐齿亚像素化 → 粗齿带剪影保锯齿
 *      身份——载波 28.27〔4.5 齿/侧〕pow 2.2 峰幅 0.022）；Low = SDF_LOW 去载波
 *      （包络逐字同源——去细节不改形）。
 *   - **叶柄腺点近景弱表达承接 persica**（FRPS「叶柄长1-2厘米…常有腺体」+ NC
 *      "Petioles are glandular" Verified——桃亚科共性承接；位置/尺度 = 工程设定
 *      档）：叶基中脉两侧双点带（v 0.02–0.12 + |x|≈0.058 环带）红褐 ×(0.86,0.56,
 *      0.50)·0.40 近景弱表达（High 档专属）。
 *   - 绿叶两面色差最弱档（FRPS「幼嫩时两面被短柔毛，成长时逐渐脱落」——**成叶两面
 *      近无毛** Verified → 最弱档）：背面 ×(1.03,1.05,1.01)（族内最弱——弱于
 *      persica 弱档 (1.06,1.09,1.03) 一档）+ 两面糙度差 +0.03。
 *   - 背光透射（普通薄叶档——无 "highly translucent" 证据不取上带，工程设定标注）：
 *      透射峰值 **0.31**（家族值域链：朴 0.30 < **mume 0.31** < 栾 0.32 < 国槐 =
 *      碧桃 0.325 < 东京樱花 = 乌桕 0.33 < 银杏 = 紫叶李 0.34——链下沿 +0.01 档）
 *      + 透射色 (0.56,0.87,0.38) 绿黄；花域弱透射 0.15 暖白粉（白瓣薄透——工程
 *      设定，族内最低一档：白瓣最不显色）。
 *   - 脉型（High，中距档弱表达；侧脉对数 Spec 无载——载波 43.98 ≈ 2π·7 为工程
 *      设定弱层，不立对数锚）：中脉亮带 0.34 + 侧脉 0.20（卵-椭圆分布带）；
 *      脉淡绿亮读向 ×(1.40,1.20,1.05)。roughness 0.65（叶质未载——家族 0.62–0.72
 *      中带）。
 *
 * 【树皮第 19 新语言（Step 1 裁定 6——灰绿平滑带；vs 第 18 横纹皮孔带系四重分化）】
 *   - **零皮孔横纹语**（FRPS 无皮孔记载 + NC 无 lenticels 词——机制不同系：第 18
 *     系三成员的横纹皮孔带场〔格 hash 抖动 + u 拉长椭圆比〕整段不进——High 档皮面
 *     = 平滑主态 + 单色调微变 ±4%〔弱于横纹族 ±5%——平滑面微变更浅〕）。
 *   - **基色灰绿调 #8a8f83**（FRPS「树皮浅灰色或带绿色，平滑」+ NC "light gray and
 *     smooth when young" 两源一致 Verified；谱系色域链第四点定位：中性灰 yedoensis
 *     134〔R−G = 2〕/ 红褐灰 cerasifera 105〔R−G = 19〕/ 暗红褐 persica 89〔R−G
 *     = 25〕/ **灰绿 mume 140〔G−R = +5——谱系唯一 G>R 绿偏 + 亮度最亮端，「浅灰」
 *     + 「带绿色」双词直读**〕）。
 *   - **平滑主态光泽档**：roughness **0.63**（偏低光泽档——「平滑」主态读向；vs
 *     yedoensis 0.60〔bark glossy 直接词〕略高一档：mume 光泽词锚在小枝非干皮〔NC
 *     polished shiny 指 stems〕，干皮平滑无 glossy 直接词——工程设定记档；vs
 *     cerasifera 0.74 / persica 0.68 显著低糙）。
 *   - **小枝 polished shiny green**（NC "Stems are polished, shiny, green" 三源
 *     Verified——**花期裸枝态直接可见的近景身份点**，vs persica 小枝绿转红两档
 *     对）：当年生小枝光泽绿 ×(0.84,1.14,0.76)·0.55（最高位 × 最低弧长）+ **降糙
 *     −0.12 光泽实装**（polished shiny 直译）+ 二年生枝灰绿过渡 ×(0.93,0.99,
 *     0.91)·0.40（绿调延续——干基灰绿 → 小枝绿的连续过渡带）；**高度带门控沿
 *     persica 三带式按树高锚 5.5m 标定**：小枝绿 3.2/4.5 + 灰绿过渡 2.1/3.4 +
 *     干基暗化 0.3–1.5（预定带——3c 实测同步轮回调位，模块头记档）。
 *   - **老化路径剥落沟洼记档不进**（NC "With age, the bark exfoliates and is
 *     furrowed"——vs 先例纵裂/鳞片状：中龄公园准入不进老干态，剥落沟洼入语言谱系
 *     备注不进配方〔三先例同判〕）。
 *   - 苔藓/地衣不做（不做不编造）；微起伏归几何层（barkRelief profile 承载）。
 *
 * 【风动两层 + 花叶双档（uv.y 域路由——卡种差异化记档）】
 *   整树缓摆 ~0.20Hz / 顶部 ~3.5cm（aSeed 相位，hash 常数 103.729/79.641 与十七先例
 *   相位流去相关）+ 卡级快颤**两档**（uv.y ≥ 6.0 域开关）：**花卡 = 高频低幅颤最小档**
 *   （23–33 rad/s ≈ 3.7–5.2Hz × ≤2mm——**近无梗 1–3mm → 颤幅收小：persica 快颤档
 *   3mm 再收一档 = 2mm 工程设定**，贴节读向）/ 叶卡 = 中频中幅（14–20 rad/s ×
 *   ≤5.5mm）；aBend 权重（卡根≈0 尖大）。**树高锚 5.5m 预定（×0.18182——3c 实测
 *   同步轮回调位：偏差 >2% 归校准轮〔persica 先例：预定 5.5 实测 4.9052 偏差
 *   −10.8% 校准护栏一轮收口〕；摆幅 0.035 / 频率 1.28 为绝对物理量不随锚联动——
 *   只同步归一基准，树顶 clamp 饱和语义不变）**。风动三档两卡同源不动（档间/卡间
 *   风相位一致 = 身份一致）。
 *
 * 【分档记档（3 工厂；canopy 键维度 = level × preset，bark/depth = level）】
 *   - canopy default：花域 High = 朵级单瓣圆瓣场（五瓣场 + 蕊心淡黄 + 萼紫红褐子域
 *     + 蕾双层 + 花梗贴节收窄带）；Mid/Low = 花域 SIMPLE（盘级 alpha + 盘级蕾染——
 *     中距单瓣身份 = 白-淡粉盘 + 深粉蕾点 + 谱位，影 pass 同版）；叶域三档 = High
 *     全形（小锐锯齿 + 脉 + 腺点 + 叶团）/ Mid 齿带版 + 去叶脉/腺点/叶团（透射
 *     High/Mid 保留——逆光绿晕中距读向）/ Low SDF_LOW + 去透射 + 片元零噪声。
 *   - canopy foliage：叶域 only（**花域分支不编译**，program 更瘦；叶域 GLSL 与
 *     default 逐字同源——叶身份跨卡恒定）。
 *   - bark：High/Mid = 色调微变 + 小枝两档（+High 干基暗化；**无纹带段——第 19
 *     语言零皮孔**）；Low = 色调均值化 + 小枝绿档（远距剪影项），1×→0× 噪声。
 *   - depth：leaf SDF 档内同步（Mid = SDF_MID 齿带版 / Low = SDF_LOW）+ 花域
 *     SIMPLE 版三档同体 + 干皮实心守卫（aLeafRand ≡ 0 → step(0.0001) mix，
 *     platanus 先例）；**不随卡分叉**（v 域双分支恒在——Runtime 跨卡共享一份）。
 *   - customProgramCacheKey：'mume:canopy'[:level][:foliage] / 'mume:bark'[:level]
 *     / 'mume:canopy-depth'[:level]（12 键全异；mume 前缀不与十七先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy default High 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× +
 *     小锐锯齿 SDF ≈2× + 脉/腺点 ≈1.5× + 透射/两面/hue ≈2× ≈ **8.5×**；花路径 =
 *     点阵场 ×2（片段 + 花梗色位）≈ 2.5× + 单瓣圆瓣场（z⁵ 单套复乘 ≈ 5 复乘 +
 *     hash）≈ 3× + 色合成（萼/蕊/蕾/谱位四层）≈ 1.5× ≈ **7×**（**vs cerasifera
 *     花路径 7.5×：波缘第二套复乘省回 −0.5×，萼子域色层 +0.5× ≈ 持平——单瓣无
 *     载波的成本红利记档**）→ **8.5×**（取叶路径）；Mid ≈ 5.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 色调/门控 ALU ≈ 1× ≈ **4×** / Low ≈ 1×
 *     （**无纹带格 hash——第 19 语言皮面最瘦档**）；
 *   - 深度片元 = 点阵场 + 叶 SDF 纯 ALU ≈ **5×**，**零噪声采样**（SDF/花卡字符串
 *     零 facVnoise——保护性约束，引入即深度编译暴雷）；
 *   - 顶点 = 两次 sin + 一次法线乘（uv.y 域开关 mix），无循环。
 *
 * 【镜像偏离记档（vs cerasifera 单生朵卡复制源逐名镜像的设计差异——简报明示项，
 *   非契约破例）】
 *   ① **双卡角色 yedoensis 型**（default = 全域〔花 + 零星叶〕/ foliage = 叶域
 *      only）——先花后叶满壳型第三例（vs cerasifera 镜像翻转型）；缺省路由 =
 *      default。
 *   ② **色锚所有权在本文件**（简报裁定 2——cerasifera 同型常量在 Materials；vs
 *      persica 常量在 profile：**并行文件集不相交纪律**——几何侧 Step 2/3a 未落地
 *      时本文件零 profile import 自持定档，3a meta swatch / 3c 冠色行反向消费本
 *      文件导出常量）。
 *   ③ **冻结接口派生数本地单源**（卡宽中值 /0.125 + ASP 1/0.85——profile 未落地；
 *      合并对账项①：几何侧 MUME_FLOWER_CARD 须与此一致）。
 *   ④ 朵级 SDF = 单生朵点阵 + **朵级单瓣圆瓣场**（vs cerasifera 波缘载波 / persica
 *      重瓣三层——载波第二套复乘/内轮层/中心深化三项移除 + 蕊心淡黄可见〔vs
 *      persica 蕊不建模〕+ 萼紫红褐近景子域〔新色通道〕三项新增）。
 *   ⑤ 树高锚 5.5m 预定（×0.18182）+ 皮门控三带 3.2/4.5、2.1/3.4 + 冠基 2.1m =
 *      预定初值（persica 校准先例——3c Stage 实测后同步轮回调记档，非冻结数）。
 *
 * 【契约缺口候选（归 013 族级收口；本文件零公共抽象扩展）】
 *   ① 点阵朵数/蕾比的逐卡相位统计近似（「1 朵稀同芽 2」统计实现非逐卡精确——两
 *      先例同型缺口）；
 *   ② 朵径满卡 billboard 放大 + 朵级卡缘截断（真花径/卡宽 0.15–0.21 Verified 为
 *      身份比例尺记档——绘制尺寸工程放大，M25 白覆盖带 [0.75,0.90] 锚定 + 3c 配比
 *      回调回路承载；平移不变场下朵心近卡缘的花盘被卡边直线截断——先例同型截断，
 *      近景读为花间遮挡记档）；
 *   ③ **冻结接口派生数双源风险**（本地 /0.125 + 1/0.85 vs 几何侧 profile 待落地
 *      ——合并对账项①：主代理合并对账时单显式核对）；
 *   ④ 树高锚 5.5m 预定 + 冠基 2.1m 工程占位（3c Stage 实测同步轮回调——persica
 *      校准先例；yedoensis 已收口对照 = 0.1080 实测锚）；
 *   ⑤ 花卡 v 域满铺假设（卡 v 跨度 ≈1 域单位——平移不变场对任意窗口稳健；若 3a
 *      采非 1 单位跨度需密度对账——合并对账项①）；
 *   ⑥ 卡法线与 UP 非共线前提（近水平法线卡横向重建退化——3a 卡姿态契约项，合并
 *      对账项②）。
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
 *   双卡两行）归 3c 接线，meta swatch 归 3a——两者消费本文件导出常量（三处同源
 *   锚点）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`mume 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（本地单源——几何侧 mumeShapeProfile 并行交付未落地；合并对账项①）──

/**
 * 花卡宽域中值（横向归一分母）：cardWidthMin 0.10 + cardWidthSpan 0.05 / 2 = **0.125**
 * （家族三先例卡宽域带内——cerasifera 0.13 / persica 0.125 同带；**合并对账项①：
 * profile MUME_FLOWER_CARD.cardWidthMin + cardWidthSpan/2 须 = 本值**）。
 */
const MUM_CARD_W_MID = 0.125;
/** 卡各向同性比（t 单位/s 单位物理换算）：卡长/卡宽 = 1/cardWidthLengthRatio = 1/0.85
 *  （家族冻结比——cerasifera/persica/yedoensis 三先例一致；合并对账项①） */
const MUM_CARD_ASP = 1 / 0.85;

// ── 卡基色（三处同源：本文件 ↔ CROWN_PRESETS 双卡两行〔3c 接线〕↔ meta presets swatch〔3a〕）──

/**
 * 花期卡基色：白-淡粉水红 #f2e1e5（R−G = 17——白系第二点：yedoensis 白主调 R−G = 8
 * 的淡粉上探，与白主调可分〔色度 +9〕；全族链 8 → **17** → 20〔cerasifera 粉白〕→
 * 36〔persica 淡红〕；开瓣主调，蕾深粉端在独立常量）。
 */
export const MUME_FLOWER_CARD_COLOR = 0xf2e1e5;
/** 蕾深粉端 #eab2c4（R−G = 56、亮度 196.8——蕾期深粉读向；vs persica 蕾 R−G 68 浅一档〔白系成员蕾端收敛〕） */
export const MUME_FLOWER_BUD_COLOR = 0xeab2c4;
/**
 * 叶卡基色：rich green 中值 #649a4c（Spec 灰绿〔FRPS〕vs rich green〔NC〕张力取
 * rich green 中值记档——亮度链：国槐 #568a3e < 碧桃 #5f9247 < **mume** < 东京樱花
 * #6fa24a < 银杏 #8ab45d 的中值带）。
 */
export const MUME_LEAF_CARD_COLOR = 0x649a4c;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const flowerLinear = new THREE.Color(MUME_FLOWER_CARD_COLOR);
const budLinear = new THREE.Color(MUME_FLOWER_BUD_COLOR);
const leafLinear = new THREE.Color(MUME_LEAF_CARD_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整树缓摆（aSeed 个体相位）+ 卡级快颤两档（uv.y 域路由——花卡
 * 高频低幅颤最小档 / 叶卡中频中幅；**近无梗 1–3mm → 花卡颤幅收小：persica 快颤档
 * 3mm 再收一档 = 2mm 工程设定**）。公式方法沿先例验收配方；数值记档：hash 常数
 * 103.729/79.641（与十七先例相位流去相关）+ 树高锚 **5.5m 预定**（×0.18182——
 * **同步轮纪律记档位：3c Stage 实测后偏差 >2% 归校准轮同步回调**〔persica 先例
 * 预定 5.5 实测 4.9052 一轮收口〕；摆幅 0.035 / 频率 1.28 为绝对物理量不随锚联动）。
 */
const MUM_WIND = /* glsl */ `
// mume wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float mumWindPhase = fract(sin(aSeed * 103.729 + 5.7) * 43758.5453);
float mumWindH = clamp(position.y * 0.18182, 0.0, 1.0); // /5.5m 预定锚（3c 实测同步轮回调位——偏差 >2% 归校准轮；模块头记档）
float mumSway = mumWindH * mumWindH * 0.035 * sin(uTime * 1.28 + mumWindPhase * 6.28318 + mumWindH * 1.4); // 摆幅 0.035 / 频率 1.28（5.5m 档——绝对物理量不随锚联动）
// 卡级快颤两档（uv.y 域路由——冻结 v 契约消费）：花卡高频低幅最小档（23–33 rad/s × ≤2mm——近无梗 1–3mm 贴节颤幅收小读向）/ 叶卡中频中幅（14–20 × ≤5.5mm）
float mumCardTier = step(6.0, uv.y); // 0 = 花卡 / 1 = 叶卡
float mumFlutterPhase = fract(sin((aSeed + aLeafRand) * 79.641 + 7.2) * 43758.5453);
float mumFlutterAmp = mix(0.002, 0.0055, mumCardTier);
float mumFlutterW = mix(23.0 + 10.0 * mumFlutterPhase, 14.0 + 6.0 * mumFlutterPhase, mumCardTier);
float mumFlutter = aBend * mumFlutterAmp * sin(uTime * mumFlutterW + mumFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (mumSway + mumFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(mumSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * mumFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const MUM_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────────

/**
 * 梅单叶覆盖率（叶卡 uv：u 横 0–1 空间坐标 / v 域 [6,7) 归一 0 基 → 1 先端；
 * 长宽比 1.6–1.8:1 归几何侧，SDF 只管包络）：卵形↔椭圆形逐叶变奏包络（峰 v
 * 0.44–0.53——库内卵-椭圆端，celtis 卵形邻系变奏宽端）+ 基部宽楔-圆形→先端尾尖
 * 收口 + **小锐锯齿单级载波**（8 齿/侧 pow2.4 锐 + 峰幅 0.016 全族最小「小」档——
 * 双重齿弱变体档记档不承重）；**零 facVnoise 引用是深度材质不挂噪声库的前提
 * （引入即深度编译暴雷——保护性约束）**；返回近似符号距离的覆盖率坡（edge/0.04
 * ——单叶卡家族坡宽口径）。
 */
const MUM_LEAF_SDF = /* glsl */ `
float mumLeafAlpha(vec2 mumLUv, float mumLRand) {
  vec2 mumLP = vec2(mumLUv.x - 0.5, mumLUv.y);
  float mumLPow = mix(0.84, 1.10, fract(mumLRand * 3.817 + 0.33)); // 卵形↔椭圆形逐叶变奏（峰 v 0.44–0.53——FRPS「卵形或椭圆形」Verified；celtis 固定 0.76 卵形邻系的宽端）
  float mumLEnvSin = sin(3.14159 * pow(clamp(mumLP.y, 0.001, 0.999), mumLPow));
  float mumLEnv = 0.5 * pow(mumLEnvSin, mix(0.79, 1.26, smoothstep(0.30, 0.94, mumLP.y))); // 基部宽楔-圆形 0.79 → 先端尾尖 1.26（尾尖介于 persica 渐尖 1.24 / yedoensis 骤尾尖 1.30——FRPS「先端尾尖」）
  // 小锐锯齿单级载波（FRPS「小锐锯齿」主锚；英源「常双重齿」= 弱变体档记档不承重——不立两级）：8 齿/侧 pow2.4 锐 + 峰幅 0.016（全族最小「小」档）
  float mumLTooth = pow(0.5 + 0.5 * cos(mumLP.y * 50.27 - mumLRand * 6.28), 2.4);
  float mumLGate = smoothstep(0.02, 0.10, mumLP.y) * (1.0 - smoothstep(0.88, 0.96, mumLP.y)); // 齿布全缘端部渐隐
  float mumLSerr = (mumLTooth - 0.5) * 0.032 * mumLGate; // 峰幅 0.016 = 坡宽 40%（小锐齿小档）
  float mumLEdge = mumLEnv + mumLSerr - abs(mumLP.x);
  return clamp(mumLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Mid 档叶形覆盖率（SDF 单一来源第二变体——**齿带版**，族判例镜像：中距 8 齿/侧
 * 小锐齿在观距亚像素化 + alphaToCoverage 半透明边 → 碎点/纱窗风险——中距身份 =
 * 粗齿带剪影〔4.5 齿/侧〕保锯齿辨识）；与 High/Low 并列同函数名同签名，深度材质
 * 按档取用。包络/收口/变奏三项与 High 逐字同源。零 facVnoise（深度同源前提）。
 */
const MUM_LEAF_SDF_MID = /* glsl */ `
float mumLeafAlpha(vec2 mumLUv, float mumLRand) {
  vec2 mumLP = vec2(mumLUv.x - 0.5, mumLUv.y);
  float mumLPow = mix(0.84, 1.10, fract(mumLRand * 3.817 + 0.33)); // （与 High 逐字同源）
  float mumLEnvSin = sin(3.14159 * pow(clamp(mumLP.y, 0.001, 0.999), mumLPow));
  float mumLEnv = 0.5 * pow(mumLEnvSin, mix(0.79, 1.26, smoothstep(0.30, 0.94, mumLP.y)));
  // 齿带版（Mid）：4.5 齿/侧粗带 pow2.2（峰幅 0.022）——中距细齿亚像素 → 粗带剪影
  float mumLTooth = pow(0.5 + 0.5 * cos(mumLP.y * 28.27 - mumLRand * 6.28), 2.2);
  float mumLGate = smoothstep(0.02, 0.10, mumLP.y) * (1.0 - smoothstep(0.88, 0.96, mumLP.y));
  float mumLSerr = (mumLTooth - 0.5) * 0.044 * mumLGate; // 峰幅 0.022 = 坡宽 55%（粗带档）
  float mumLEdge = mumLEnv + mumLSerr - abs(mumLP.x);
  return clamp(mumLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Low 档叶形覆盖率（SDF 单一来源分档——与 High 版同函数名同签名，深度材质按档取
 * 用）：包络 + 变奏即可——去锯齿载波（**锯齿细化**：远距齿不可辨 Spec §7 牺牲顺序
 * 首位；片元零噪声先天成立）。包络/收口/变奏三项与 High 逐字同源（档间叶形身份
 * 一致的去细节不改形原则）。
 */
const MUM_LEAF_SDF_LOW = /* glsl */ `
float mumLeafAlpha(vec2 mumLUv, float mumLRand) {
  vec2 mumLP = vec2(mumLUv.x - 0.5, mumLUv.y);
  float mumLPow = mix(0.84, 1.10, fract(mumLRand * 3.817 + 0.33)); // （与 High 逐字同源）
  float mumLEnvSin = sin(3.14159 * pow(clamp(mumLP.y, 0.001, 0.999), mumLPow));
  float mumLEnv = 0.5 * pow(mumLEnvSin, mix(0.79, 1.26, smoothstep(0.30, 0.94, mumLP.y)));
  float mumLEdge = mumLEnv - abs(mumLP.x); // 去锯齿载波（mumLRand 保留双参签名沿家族契约、Low 不用）
  return clamp(mumLEdge / 0.04 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────────

/**
 * 花卡结构核心（方案 A 平移不变——cerasifera 单生朵卡复制源结构 + 参数域去相关）：
 * mumFSpread = 横向坐标重建；mumFSite = 单生朵点阵（单返回 packed vec4 =
 * (横向距 l, 纵距 lv·ASP, 逐点 hash, 存在门)——单返回零 out 参，X4000 规避纪律）；
 * **零 facVnoise**（inline sin-hash ALU——深度同源红线）。v 采原始域坐标（平移
 * 不变场——卡内任意 v 窗口统计等价，对几何卡 v 基位稳健）。
 */
const MUM_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A）：花卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/卡宽中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关）。表面/深度两材质
// 同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float mumFSpread(vec3 mumFWPos, vec3 mumFWNrm) {
  return dot(mumFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), mumFWNrm))) / ${fmt(MUM_CARD_W_MID)};
}
// 单生朵点阵（1 卡 = 1 朵单生花稀同芽 2 朵并生——FRPS「花单生或有时2朵同生于1芽内」
// 三源一致 Verified 统计实现第二例；参数域去相关）：行距 0.90–0.98 + 行内点距 0.94–1.02 +
// 行错位逐行 hash → 1×1 卡窗期望 ≈1 朵（中位 1 / 少数同芽 2 朵并生 / 少数空卡）；
// 96% 点有花（满壳密一档——Spec 双问「85–90% 枝面覆盖 / nearly every twig」承重：
// 缺席 4% 花间空隙；vs cerasifera 93% / persica 95% 各一档）。
vec4 mumFSite(float mumFS, float mumFT, float mumFPh) {
  float mumFSigT = 0.90 + 0.08 * fract(mumFPh * 7.3 + 0.31); // 行距（逐卡相位键控——卡间统计差异）
  float mumFSigS = 0.94 + 0.08 * fract(mumFPh * 6.1 + 0.53); // 行内点距
  float mumFKy = floor(mumFT / mumFSigT + 0.5);
  float mumFRh = fract(sin(mumFKy * 293.7 + 23.1 + mumFPh * 7.3) * 43758.5453); // 逐行 hash（错位去相关）
  float mumFTv = mumFT - mumFKy * mumFSigT; // 距最近点行有符号纵距
  float mumFTc = (mumFS - mumFRh * mumFSigS) / mumFSigS;
  float mumFKm = floor(mumFTc + 0.5);
  float mumFL = (mumFTc - mumFKm) * mumFSigS; // 距最近点心有符号横距
  float mumFHm = fract(sin((mumFKy * 7.0 + mumFKm) * 293.7 + 23.1 + mumFPh * 6.1) * 43758.5453); // 逐点 hash（u 相位通道——每卡花位差异）
  float mumFPresent = step(0.04, fract(mumFHm * 7.7)); // 96% 点有花（满壳密一档——缺席 = 花间空隙）
  return vec4(mumFL, mumFTv * ${fmt(MUM_CARD_ASP)}, mumFHm, mumFPresent);
}
`;

/**
 * 花卡覆盖率（High 全形——**朵级单瓣圆瓣场**）：alpha = 单生朵盘 + 花梗贴节收窄带
 * （点阵场单一来源 mumFSite）；**朵级直接驱动 alpha**（单生花卡：卡级内容 = 朵级，
 * cerasifera 同判）。色通道五路（cen 蕊心淡黄 / bud 蕾罩 / var 逐朵谱位 / tint 瓣谷
 * 微暗 / sep 萼紫红褐近景子域）不影响 alpha 形状、只乘色。五瓣免 atan（复数幂
 * z⁵→cos5θ——族内共用第四例）；**瓣端圆三项移除**：无波缘载波（无 u 幂第二套复乘）
 * / 无瓣端下凹（无负陷项）/ 无内轮层。out 参五通道无条件覆写（X4000 口径——深度
 * 调用以哑元接收）。零 facVnoise（深度同源红线）。
 */
const MUM_FLOWER_ALPHA = /* glsl */ `
float mumFlowerAlpha(vec2 mumFUv, float mumFS, float mumFBudFrac, out float mumFCen, out float mumFBud, out float mumFVar, out float mumFTint, out float mumFSep) {
  mumFCen = 0.0; mumFBud = 0.0; mumFVar = 0.0; mumFTint = 1.0; mumFSep = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性白）
  float mumFT = mumFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float mumFPh = mumFUv.x; // 逐卡相位（几何冻结契约）
  vec4 mumFSi = mumFSite(mumFS, mumFT, mumFPh);
  float mumFD = length(vec2(mumFSi.x, mumFSi.y)); // 距点心（各向同性折算）
  float mumFBudOn = step(fract(mumFSi.z * 5.31), mumFBudFrac); // 蕾子域（冠面粉晕带驱动蕾比——SDF 子域非 v 分域）
  float mumFRb = 0.31 + 0.055 * fract(mumFSi.z * 6.31); // 朵半径（瓣展端——满卡 billboard 放大记档：真花径/卡宽 0.15–0.21 Verified 为身份比例尺，绘制尺寸 M25 白带锚定）
  float mumFBudR = mumFRb * (0.42 + 0.05 * fract(mumFSi.z * 9.13)); // 蕾盘半径（未开实盘）
  // 单瓣 5 圆瓣平开碟形（免 atan 复数幂 z⁵→cos5θ——族内共用；**瓣端圆三项移除**：无 cos25θ 波缘载波 / 无缺口负陷项 / 无内轮层）
  float mumFRot = fract(mumFSi.z * 7.91) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float mumFCR = cos(mumFRot);
  float mumFSR = sin(mumFRot);
  vec2 mumFZ = vec2(mumFSi.x * mumFCR + mumFSi.y * mumFSR, mumFSi.y * mumFCR - mumFSi.x * mumFSR); // 朵内旋转
  vec2 mumFZ2 = vec2(mumFZ.x * mumFZ.x - mumFZ.y * mumFZ.y, 2.0 * mumFZ.x * mumFZ.y);
  vec2 mumFZ4 = vec2(mumFZ2.x * mumFZ2.x - mumFZ2.y * mumFZ2.y, 2.0 * mumFZ2.x * mumFZ2.y);
  vec2 mumFZ5 = vec2(mumFZ4.x * mumFZ.x - mumFZ4.y * mumFZ.y, mumFZ4.x * mumFZ.y + mumFZ4.y * mumFZ.x);
  vec2 mumFU = mumFZ5 / max(length(mumFZ5), 0.000001); // 单位化 → (cos5θ, sin5θ)（朵心 0 除守卫；单套复乘——无 u 幂第二套）
  float mumFPet = 0.5 + 0.5 * mumFU.x; // 外轮五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float mumFRad = mumFRb * (0.54 + 0.38 * pow(mumFPet, 0.62)); // 圆瓣平开半径场（瓣端圆——谷 0.54 平开碟形 / pow0.62 圆阔瓣；无任何载波/负陷/内轮项）
  // 花梗贴节收窄带（FRPS「花梗短，长约1-3毫米」近无梗——下伸带 0.04 ASP 单位 ≈ 4mm 域上沿映射 + 半宽 0.007–0.010；色 = 紫褐萼同调近景弱表达）
  float mumFPedW = 0.007 + 0.003 * fract(mumFSi.z * 7.31);
  float mumFPedGate = smoothstep(-0.048, -0.038, mumFSi.y) * (1.0 - smoothstep(-0.006, 0.0, mumFSi.y)); // 点心下伸收窄带（近无梗贴节）
  float mumFPedEdge = mix(-1.0, mumFPedW - abs(mumFSi.x), mumFPedGate * mumFSi.w);
  float mumFDisc = mix(-1.0, mix(mumFRad, mumFBudR, mumFBudOn) - mumFD, mumFSi.w); // 开朵单瓣圆瓣 / 蕾实盘（mix 负向 = 门控区真裁穿）
  // 色通道：蕊心淡黄（单瓣蕊外露可见——蕊色 Unknown 单证弱表达档）/ 蕾罩（深粉端）/ 逐朵白-淡粉水红谱位 / 瓣谷微暗 + 盘外留白深一档 / 萼紫红褐近景子域
  mumFCen = (1.0 - smoothstep(0.014, 0.032, mumFD)) * mumFSi.w * (1.0 - mumFBudOn); // 蕊心淡黄（开朵中心——蕾不带；雄蕊短或稍长于花瓣 → 外露可见）
  mumFBud = (1.0 - smoothstep(mumFBudR, mumFBudR + 0.012, mumFD)) * mumFSi.w * mumFBudOn; // 蕾盘（深粉端——蕾粉端→开白-淡粉渐变的蕾端）
  mumFVar = mumFSi.w * fract(mumFSi.z * 4.71); // 逐朵白-淡粉水红谱位（0 = 白端 / 1 = 水红端）
  mumFTint = (mix(0.82, 1.0, pow(mumFPet, 0.55)) - 0.08 * step(mumFRad, mumFD)) * mumFSi.w + (1.0 - mumFSi.w); // 瓣谷微暗 + 盘外留白深一档（结构外中性白 1.0）
  // 萼紫红褐近景子域（FRPS「花萼通常红褐色」× 白瓣对比位——色层不影响 alpha）：开朵蕊盘外环（萼筒宽钟形读向）+ 蕾下半盘（萼片包裹蕾基读向）
  float mumFSepOpen = (1.0 - mumFBudOn) * smoothstep(0.034, 0.046, mumFD) * (1.0 - smoothstep(0.056, 0.078, mumFD));
  float mumFSepBud = mumFBudOn * (1.0 - smoothstep(-0.05, 0.01, mumFSi.y)) * (1.0 - smoothstep(mumFBudR * 0.9, mumFBudR * 1.1, mumFD));
  mumFSep = mumFSi.w * max(mumFSepOpen, mumFSepBud);
  return clamp(max(mumFDisc, mumFPedEdge) / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——先例花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心与 High 同构但**盘级**（影 pass 不吃瓣级账
 * 同判——单瓣圆瓣场随档去，盘半径 = 0.90·Rb 缓坡圆 + 蕾实盘 + 花梗贴节收窄带）；
 * 色通道降为盘级统计（var 逐朵谱位 / bud 蕾染弱层——**萼子域随档去**：近景子域
 * 中距亚像素）。深度材质三档同体取用本版。
 */
const MUM_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float mumFlowerAlpha(vec2 mumFUv, float mumFS, float mumFBudFrac, out float mumFCen, out float mumFBud, out float mumFVar, out float mumFTint, out float mumFSep) {
  mumFCen = 0.0; mumFBud = 0.0; mumFVar = 0.0; mumFTint = 1.0; mumFSep = 0.0;
  float mumFT = mumFUv.y;
  float mumFPh = mumFUv.x;
  vec4 mumFSi = mumFSite(mumFS, mumFT, mumFPh);
  float mumFD = length(vec2(mumFSi.x, mumFSi.y));
  float mumFBudOn = step(fract(mumFSi.z * 5.31), mumFBudFrac);
  float mumFRb = 0.31 + 0.055 * fract(mumFSi.z * 6.31);
  float mumFBudR = mumFRb * (0.42 + 0.05 * fract(mumFSi.z * 9.13));
  float mumFPedW = 0.007 + 0.003 * fract(mumFSi.z * 7.31);
  float mumFPedGate = smoothstep(-0.048, -0.038, mumFSi.y) * (1.0 - smoothstep(-0.006, 0.0, mumFSi.y));
  float mumFPedEdge = mix(-1.0, mumFPedW - abs(mumFSi.x), mumFPedGate * mumFSi.w);
  float mumFDisc = mix(-1.0, mix(mumFRb * 0.90, mumFBudR, mumFBudOn) - mumFD, mumFSi.w); // 盘级 alpha（单瓣场随档去——影 texel ~16cm 下不可辨）
  // 盘级色通道（谱位/蕾染保留——中距身份 = 白-淡粉盘 + 深粉蕾点；萼/蕊近景子域随档去）
  mumFVar = mumFSi.w * fract(mumFSi.z * 4.71);
  mumFBud = mumFSi.w * mumFBudOn; // 蕾染层（盘级）
  return clamp(max(mumFDisc, mumFPedEdge) / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 双分支 + 实心守卫（冠卡影深度材质的域路由）：v≥6.0 叶域（aLeafRand>0
 * → 叶 SDF；干皮组 rand≡0 → 实心守卫——platanus 恒等 attribute 先例）；v<6.0 花
 * 卡 alpha（SIMPLE 版——影 pass 不吃瓣级账）。**不随卡分叉**（v 域双分支恒在——
 * Runtime 跨卡共享一份深度材质）。单返回形态 + 声明处初始化（T021.8 X4000 修复
 * 口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const MUM_DEPTH_ALPHA = /* glsl */ `
float mumDepthAlpha(vec2 mumUv, float mumRand) {
  float mumD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径）
  if (mumUv.y >= 6.0) {
    mumD = mix(1.0, mumLeafAlpha(vec2(mumUv.x, clamp((mumUv.y - 6.0) / 0.97, 0.001, 0.999)), mumRand), step(0.0001, mumRand)); // 叶卡裁切（干皮守卫 rand≡0）
  } else {
    float mumDCen = 0.0; float mumDBud = 0.0; float mumDVar = 0.0; float mumDTint = 1.0; float mumDSep = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    mumD = mix(1.0, mumFlowerAlpha(vec2(mumUv.x, mumUv.y), mumFSpread(vTreePos, vCardNrm), 0.22, mumDCen, mumDBud, mumDVar, mumDTint, mumDSep), step(0.0001, mumRand)); // 花卡裁切（色通道哑元）
  }
  return mumD;
}
`;

// ── 叶域体（default/foliage 两卡共享段——叶身份跨卡恒定）──────────────────────────

/** 叶片元头（<map_fragment> 后注入；v 域归一 (v−6.0)/0.97——顶边 0.03 安全边） */
const MUM_LEAF_HEAD = /* glsl */ `
// mume:leaf —— 卵-椭圆小锐锯齿 SDF 裁切 + 逐叶变奏（叶域 v∈[6,7) 归一——冻结 v 契约消费）
float mumLAlpha = mumLeafAlpha(vec2(vUv.x, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)), vLeafRand);
diffuseColor.a = mumLAlpha;
mumCardAlpha = mumLAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // rich green 中值基（绝对赋值——花/叶两域并存的冠卡材质结构；灰绿-rich green 张力中值记档）
// 逐叶身份（aLeafRand）：色相两端（冷绿 ↔ 暖黄绿——rich green 带变幅；通道摆幅 ≤15% 纪律）+ 明度 ±7%
vec3 mumLHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.90), fract(vLeafRand * 6.613 + 0.27));
float mumLLuma = 0.92 + 0.14 * fract(vLeafRand * 4.417 + 0.51);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；采样偏移与先例去相关） */
const MUM_LEAF_CLUMP = /* glsl */ `
// 冠内：中频叶团斑块（波长 ≈0.83m ≈ 团块 1/6–1/12 冠幅〔5.5m 档〕——叶幕层叠复合质感；采样偏移与先例去相关）
mumClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.61, vTreePos.y - vTreePos.z * 0.63) * 1.19 + vec2(57.1, 43.3));
`;

/** 冠内竖向自遮蔽（三档共用——颜色层次保留面；冠基 2.1m 工程占位锚——3c 同步轮记档位） */
const MUM_LEAF_SHADE = /* glsl */ `
float mumLShade = clamp((vTreePos.y - 2.1) / 1.9, 0.0, 1.0); // 冠基 ≈2.1m 工程占位（5.5m 预定档——挂高段 2.1/5.5 = 0.38 读向；3c 未出冠基实测占位保留，同步轮回调位见模块头）；带宽 1.9 家族量级
`;

/** High 专属：脉型（中脉亮带 + 侧脉斜伸——侧脉对数 Spec 无载，工程设定弱层不立对数锚，
 *  中距档弱表达）+ 叶柄腺点（FRPS/NC Verified 承接 persica——位置/尺度工程设定档）。
 *  纯 ALU。 */
const MUM_LEAF_VEIN = /* glsl */ `
// 叶脉（侧脉对数 Spec 无载——工程设定弱层，中距档弱表达不承重）：中脉亮带 + 羽状
// 侧脉斜伸（载波 43.98 ≈ 2π·7——卵-椭圆分布带）；纯 ALU
vec2 mumLVP = vec2(vUv.x - 0.5, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999));
float mumLVeinMid = 1.0 - smoothstep(0.012, 0.040, abs(mumLVP.x)); // 中脉带（平顶加宽——家族口径）
float mumLVeinLat = pow(max(0.0, sin(mumLVP.y * 43.98 - abs(mumLVP.x) * 24.0 + (vLeafRand - 0.5) * 0.6)), 5.0)
  * (1.0 - mumLVeinMid)
  * smoothstep(0.035, 0.10, mumLVP.y) * (1.0 - smoothstep(0.82, 0.92, mumLVP.y)); // 侧脉斜伸（纤细不达缘；卵-椭圆分布带）
// 叶柄腺点（FRPS「叶柄…常有腺体」+ NC State "Petioles are glandular" Verified——桃亚科
// 共性承接 persica 叶柄基腺先例；位置/尺度 = 工程设定档）：叶基中脉两侧双点带
float mumLGlandV = smoothstep(0.02, 0.04, mumLVP.y) * (1.0 - smoothstep(0.08, 0.12, mumLVP.y)); // 叶基竖带
float mumLGlandH = 1.0 - smoothstep(0.014, 0.028, abs(abs(mumLVP.x) - 0.058)); // 中脉两侧双点环带
float mumLGland = mumLGlandV * mumLGlandH;
`;

/** High 专属：合成（叶团乘子 + 脉两件调制——弱表达 0.34/0.20 + 腺点红褐弱表达 0.40） */
const MUM_LEAF_MUL_HIGH = /* glsl */ `
vec3 mumLMul = mumLHue * mumLLuma * (0.80 + 0.20 * mumLShade) * (0.94 + 0.12 * mumClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
mumLMul = mix(mumLMul, mumLMul * vec3(1.40, 1.20, 1.05), mumLVeinMid * 0.34 + mumLVeinLat * 0.20); // 中脉身份层 + 侧脉弱层（淡绿亮读向）
mumLMul = mix(mumLMul, mumLMul * vec3(0.86, 0.56, 0.50), mumLGland * 0.40); // 叶柄腺点红褐（蜜腺——近景弱表达档）
diffuseColor.rgb *= mumLMul;
`;

/** Mid/Low：合成（去叶团/脉/腺点——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const MUM_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 mumLMul = mumLHue * mumLLuma * (0.80 + 0.20 * mumLShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= mumLMul;
`;

/** 叶背淡绿最弱档（三档共用，纯 ALU 零采样零分支——FRPS「幼嫩时两面被短柔毛，
 *  成长时逐渐脱落」成叶两面近无毛 → 族内最弱档两面色差） */
const MUM_LEAF_BACK = /* glsl */ `
// 叶背淡绿最弱档（成叶近无毛——弱于 persica 弱档 (1.06,1.09,1.03) 一档 = 族内最弱）：
// gl_FrontFacing 区分背面（背面法线由 three 双面光照自动翻转，只调固有色）；
// 两面糙度差 +0.03（成长渐脱残毛最弱档——见 roughnessmap 注入）；纯 ALU 零采样零分支
diffuseColor.rgb *= mix(vec3(1.03, 1.05, 1.01), vec3(1.0), float(gl_FrontFacing));
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用 + 冠面粉晕带场；High/Mid/Low 同体——档差在 mumFlowerAlpha 变体） */
const MUM_FLOWER_HEAD = /* glsl */ `
// mume:flower —— 花卡 SDF 裁切（方案 A 平移不变——v<6.0 花卡域，冻结 v 契约消费）
float mumFBudFrac = 0.16 + 0.12 * (0.5 + 0.5 * sin(vTreePos.x * 0.72 + vTreePos.z * 0.48) * sin(vTreePos.y * 0.58 - vTreePos.x * 0.38 + 2.2)); // 冠面粉晕带（ALU 低频场调制蕾比 0.16–0.28——满壳盛花读向，低于 cerasifera 偏粉端一档）
float mumFCen; float mumFBud; float mumFVar; float mumFTint; float mumFSep;
float mumFAlpha = mumFlowerAlpha(vUv, mumFSpread(vTreePos, vCardNrm), mumFBudFrac, mumFCen, mumFBud, mumFVar, mumFTint, mumFSep);
diffuseColor.a = mumFAlpha;
mumCardAlpha = mumFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成（白-淡粉水红主调 × 谱位 × 瓣谷微暗 → 萼紫红褐子域 → 蕊心淡黄 →
 *  蕾深粉绝对混合 → 花梗紫褐贴节带——三档同体；色锚常量 = 本文件单源直进 GLSL
 *  绝对赋值） */
const MUM_FLOWER_COLOR = /* glsl */ `
// 白-淡粉水红主调（白系第二点——R−G = 17 谱系链记档见常量区）：逐朵谱位 + 瓣谷微暗 + 萼紫红褐 + 蕊心淡黄 + 蕾深粉
vec3 mumFCol = ${v3(flowerLinear)} * mix(vec3(1.0), vec3(1.0, 0.958, 0.966), mumFVar); // 逐朵白-淡粉水红谱位（谱位不越水红端）
mumFCol *= vec3(mumFTint); // 瓣谷微暗（朵级五瓣角载波——High；Mid/Low 恒 1.0 中性）
mumFCol = mix(mumFCol, mumFCol * vec3(0.44, 0.23, 0.30), mumFSep * 0.55); // 萼紫红褐（近景子域——萼筒环 + 蕾基；× 白瓣对比位）
mumFCol = mix(mumFCol, mumFCol * vec3(1.00, 0.89, 0.47), mumFCen * 0.75); // 蕊心淡黄（单瓣蕊外露——Unknown 单证弱表达档）
mumFCol = mix(mumFCol, ${v3(budLinear)}, mumFBud); // 蕾深粉（蕾盘整域绝对混合——蕾粉端→开白-淡粉渐变的蕾端）
vec4 mumFPedCh = mumFSite(mumFSpread(vTreePos, vCardNrm), vUv.y, vUv.x); // 花梗紫褐贴节细位（第二次场求值取 l/存在通道——先例同法）
float mumFPedM = mumFPedCh.w * (1.0 - smoothstep(0.005, 0.010, abs(mumFPedCh.x))) * smoothstep(-0.048, -0.038, mumFPedCh.y) * (1.0 - smoothstep(-0.006, 0.0, mumFPedCh.y)); // 贴节收窄带罩（半宽内 + 下伸域——近无梗 1–3mm）
mumFCol = mix(mumFCol, mumFCol * vec3(0.38, 0.22, 0.24), mumFPedM * 0.75); // 花梗紫褐（贴节弱表达档——萼同调）
diffuseColor.rgb = mumFCol;
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  叶域：0.31 家族值域链下沿 +0.01 档（朴 0.30 < **mume 0.31** < 栾 0.32——普通薄叶
 *  档无 translucent 证据，工程设定标注）+ 绿黄透射色；花域：0.15 暖白粉弱透（白瓣
 *  薄透——族内最低一档：白瓣最不显色，工程设定）。 */
const MUM_CANOPY_TRANSLUCENCY = /* glsl */ `
// mume:canopy —— 背光透射（v 域双分支）：叶 0.31（链下沿 +0.01 档：朴 0.30 < mume 0.31 < 栾 0.32）绿黄光晕 / 花 0.15 暖白粉（白瓣薄透——族内最低档）
#if NUM_DIR_LIGHTS > 0
  float mumBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  if (vUv.y >= 6.0) {
    float mumTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.513 + 0.59); // 逐叶透光强度变奏
    outgoingLight += vec3(0.56, 0.87, 0.38) * directionalLights[0].color * pow(mumBackF, 3.0) * mumTransVar * mumCardAlpha * 0.31;
  } else {
    outgoingLight += vec3(1.00, 0.93, 0.92) * directionalLights[0].color * pow(mumBackF, 3.0) * mumCardAlpha * 0.15; // 白瓣薄透（暖白粉——逆光白冠读向）
  }
#endif
`;

/** foliage 卡透射（叶域 only——花域分支不编译） */
const MUM_FOLIAGE_TRANSLUCENCY = /* glsl */ `
// mume:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float mumBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float mumTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.513 + 0.59);
  outgoingLight += vec3(0.56, 0.87, 0.38) * directionalLights[0].color * pow(mumBackF, 3.0) * mumTransVar * mumCardAlpha * 0.31;
#endif
`;

// ── 皮（组 0）配方主体（<map_fragment> 后注入）────────────────────────────────────

/**
 * 皮域：灰绿单色调微变（三档共用——Low 保留面的唯一采样）。**第 19 语言零皮孔横纹
 * 语**：第 18 系的横纹皮孔带场（格 hash 抖动）整段不进——平滑主态唯一采样面即本
 * 微变（±4% 弱于横纹族 ±5%）。
 */
const MUM_BARK_TONE = /* glsl */ `
float mumTone = facVnoise(vec2(vUv.x * 2.1, vUv.y * 1.75) + vec2(57.3, 33.9)); // 单色调微变 ±4%（灰绿平滑单色系——第 19 语言零皮孔零横纹零三色带；FRPS「浅灰色或带绿色，平滑」）`;

/**
 * 小枝两档门控（三档共用——结构剪影项 + 近景身份点；**第 19 语言核心身份**：小枝
 * polished shiny green——花期裸枝态直接可见）。fraxinus/persica 两档先例语法；高度
 * 带门控沿 persica 三带式按树高锚 **5.5m 预定**标定（3c 实测同步轮回调位——模块头
 * 记档）；皮管 v = 累计弧长契约注记——细枝管 v 小。
 */
const MUM_BARK_TWIG = /* glsl */ `
// 小枝两档（NC "Stems are polished, shiny, green" + FRPS「小枝绿色，光滑无毛」三源 Verified）：
// 当年生小枝光泽绿（最高位 × 最低弧长——polished shiny 直译 + 降糙实装见 roughness 注入）
// + 二年生枝灰绿过渡（绿调延续——干基灰绿 → 小枝绿连续带）；5.5m 预定门控带（3c 实测
// 同步轮回调位）；皮管 v = 累计弧长契约注记——细枝管 v 小
float mumTwigGn = smoothstep(3.2, 4.5, vTreePos.y) * (1.0 - smoothstep(0.44, 0.92, vUv.y)); // 当年生小枝光泽绿域（5.5m 预定带）
float mumTwigGy = smoothstep(2.1, 3.4, vTreePos.y) * (1.0 - smoothstep(0.40, 0.88, vUv.y)); // 二年生枝灰绿过渡域（5.5m 预定带）
`;

/** High：合成（色调微变 + 干基暗化 + 小枝两档；**无纹带段——第 19 语言零皮孔**） */
const MUM_BARK_MUL = /* glsl */ `
vec3 mumBarkMul = vec3(0.96 + 0.08 * mumTone); // 灰绿基底（平滑主态——微变 ±4% 弱于横纹族 ±5%）
mumBarkMul *= mix(vec3(1.0), vec3(0.90, 0.89, 0.88), (1.0 - smoothstep(0.3, 1.5, vTreePos.y)) * 0.6); // 干基暗化（家族惯例低调项）
mumBarkMul = mix(mumBarkMul, mumBarkMul * vec3(0.93, 0.99, 0.91), mumTwigGy * 0.40); // 二年生枝灰绿过渡（绿调延续——干基 → 小枝连续带）
mumBarkMul = mix(mumBarkMul, mumBarkMul * vec3(0.84, 1.14, 0.76), mumTwigGn * 0.55); // 当年生小枝光泽绿（NC polished shiny green——花期裸枝态近景身份点）
diffuseColor.rgb *= mumBarkMul;
`;

/** Mid：合成（去干基暗化——低调项；小枝两档保留——中距「灰绿平滑干 + 冠缘绿细枝」身份） */
const MUM_BARK_MUL_MID = /* glsl */ `
vec3 mumBarkMul = vec3(0.96 + 0.08 * mumTone);
mumBarkMul = mix(mumBarkMul, mumBarkMul * vec3(0.93, 0.99, 0.91), mumTwigGy * 0.40);
mumBarkMul = mix(mumBarkMul, mumBarkMul * vec3(0.84, 1.14, 0.76), mumTwigGn * 0.55);
diffuseColor.rgb *= mumBarkMul;
`;

/** Low：合成（色调均值化常量 + 小枝绿档保留——远距剪影项；零噪声采样） */
const MUM_BARK_MUL_LOW = /* glsl */ `
vec3 mumBarkMul = vec3(1.0); // 色调均值化（±4% 微变远距不可辨）
mumBarkMul = mix(mumBarkMul, mumBarkMul * vec3(0.84, 1.14, 0.76), mumTwigGn * 0.55); // 小枝绿档（结构剪影项三档保留——冠缘光泽绿细枝读向）
diffuseColor.rgb *= mumBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（花 + 叶双域 v 路由——**单瓣圆瓣朵级语言首例〔花型谱系第四式〕+ 先花后叶
 * 满壳型第三例**）。preset 双路由（几何侧按卡分源，yedoensis 型）：缺省/'default'/
 * 未知 id = default 花期白-淡粉单瓣满壳裸枝相（v<6.0 花卡域〔单生朵点阵 + 朵级单瓣
 * 圆瓣场 + 蕊心淡黄 + 萼紫红褐子域〕+ v≥6.0 零星叶域〔盛花末段幼梢弱读向〕）；
 * 'foliage' = 花后绿叶满冠相（叶域 only——**花域分支不编译**，program 更瘦；叶域
 * GLSL 与 default 逐字同源 = 叶身份跨卡恒定）。level 分档（缺省 'high'）：Mid 花域
 * SIMPLE（单瓣场随档去——盘级 + 盘级蕾染；萼/蕊近景子域随档去）+ 叶域换 SDF_MID
 * 齿带版（中距小锐齿亚像素→粗齿带剪影）+ 去叶脉/腺点/叶团（透射 High/Mid 保留——
 * 逆光绿晕中距读向）；Low 再换叶 SDF_LOW（去锯齿载波）+ 去透射，片元零噪声。风动
 * 三档两卡同源不动（档间/卡间风相位一致 = 身份一致；花卡高频低幅颤最小档经 uv.y
 * 域开关与叶档差异化）。
 * 底参：default 基色 MUME_FLOWER_CARD_COLOR 白-淡粉水红（本文件单源——记账位，
 * GLSL 域内绝对赋值）/ foliage MUME_LEAF_CARD_COLOR rich green 中值 / m 0 / r 0.65
 * （叶质未载家族中带；花域 0.74 经 roughness 注入域覆写）/ DoubleSide（卡面双面
 * 可见）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。
 */
export function createMumeCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const isFoliage = preset === 'foliage';
  const material = new THREE.MeshStandardMaterial({
    color: isFoliage ? MUME_LEAF_CARD_COLOR : MUME_FLOWER_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = 本文件单源定档）
    metalness: 0,
    roughness: 0.65, // 叶域底参（叶质未载家族中带——花域 0.74 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  // 叶 SDF 三变体（SDF 单一来源分档——Mid 齿带版族判例镜像 / Low 去载波）
  const leafSdf = level === 'low' ? MUM_LEAF_SDF_LOW : level === 'mid' ? MUM_LEAF_SDF_MID : MUM_LEAF_SDF;
  const flowerAlpha = level === 'high' ? MUM_FLOWER_ALPHA : MUM_FLOWER_ALPHA_SIMPLE; // 单瓣圆瓣场只在近景 High
  const leafBody = level === 'high'
    ? MUM_LEAF_HEAD + MUM_LEAF_CLUMP + MUM_LEAF_SHADE + MUM_LEAF_VEIN + MUM_LEAF_MUL_HIGH + MUM_LEAF_BACK
    : MUM_LEAF_HEAD + MUM_LEAF_SHADE + MUM_LEAF_MUL_SIMPLE + MUM_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl 分支消费——块外声明防作用域遮蔽）
  const domainVars = 'float mumCardAlpha = 1.0; float mumClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isFoliage
    ? /* glsl */ `
// mume:canopy:foliage —— 叶域 only（foliage 卡零花卡——花域分支不编译；花后绿叶满冠相，叶域与 default 逐字同源）
${domainVars}${leafBody}`
    : /* glsl */ `
// mume:canopy —— 冠卡双域 v 路由（花卡域 v∈[0,6) + 零星叶域 v∈[6,7)——冻结 v 契约消费；花期白-淡粉单瓣满壳裸枝相）
${domainVars}if (vUv.y >= 6.0) {
${leafBody}
} else {
${MUM_FLOWER_HEAD}${MUM_FLOWER_COLOR}
}`;
  const transl = isFoliage ? MUM_FOLIAGE_TRANSLUCENCY : MUM_CANOPY_TRANSLUCENCY;
  const roughness = isFoliage
    ? (level === 'high'
      ? 'roughnessFactor = clamp(0.65 + (mumClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.03, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（成叶近无毛最弱档）'
      : 'roughnessFactor = clamp(0.65 + (1.0 - float(gl_FrontFacing)) * 0.03, 0.05, 1.0); // Mid/Low：叶团项随段去（两面糙度差保留）')
    : (level === 'high'
      ? `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.65 + (mumClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.03, 0.05, 1.0); // 叶域
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`
      : `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.65 + (1.0 - float(gl_FrontFacing)) * 0.03, 0.05, 1.0); // Mid/Low 叶域
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`);
  // 顶点/片元声明段预拼装（isFoliage 分支——花域 varying/函数不进 foliage 程序）
  const vCardNrmDecl = isFoliage ? '' : 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n';
  const vCardNrmAssign = isFoliage ? '' : 'vCardNrm = normal;\n';
  const flowerFuncs = isFoliage ? '' : `${MUM_FLOWER_SITE}\n${flowerAlpha}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MUM_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${MUM_WIND}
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
  material.customProgramCacheKey = () => `mume:canopy${levelKeySuffix(level)}${isFoliage ? ':foliage' : ''}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 皮材质（组 0）：**第 19 新树皮语言「灰绿平滑带」**（Step 1 裁定 6——vs 第 18 横纹
 * 皮孔带系四重分化：①零皮孔横纹语〔两源无 lenticel/皮孔记载——机制不同系〕②基色
 * 灰绿带绿调独有〔谱系色域链第四点：yedoensis 中性灰 134 R−G=2 / cerasifera 红褐灰
 * 105 R−G=19 / persica 暗红褐 89 R−G=25 / **mume 灰绿 140 G−R=+5 唯一绿偏 + 最亮端**〕
 * ③平滑主态〔vs 第 18 系幼龄横纹光泽态〕④老化剥落沟洼记档不进〔中龄公园准入〕）。
 * **小枝 polished shiny green**（NC 三源 Verified——花期裸枝态直接可见近景身份点：
 * 色带 ×(0.84,1.14,0.76)·0.55 + 降糙 −0.12 实装）+ 二年生灰绿过渡带；高度带门控沿
 * persica 三带式按树高锚 5.5m 预定标定（3c 实测同步轮回调位）。level 分档（缺省
 * 'high'）：Mid 去干基暗化（低调项；小枝两档保留——中距「灰绿平滑干 + 冠缘绿细枝」
 * 身份）；Low 色调均值化 + 小枝绿档保留（远距剪影项），零噪声采样。风动 = 整树缓摆
 * 与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**干变不随卡**（两卡同渲——
 * preset 无参）。
 * 底参：灰绿主调 #8a8f83（FRPS「树皮浅灰色或带绿色，平滑」+ NC "light gray and
 * smooth when young" 两源一致——G−R = +5 谱系唯一绿偏、亮度 140 最亮端）/ m 0 /
 * r **0.63 平滑主态光泽档**（偏低光泽——「平滑」主态读向；vs yedoensis 0.60〔bark
 * glossy 直接词〕略高一档：mume 光泽词锚在小枝非干皮，工程设定记档）/ FrontSide
 * （皮管闭合实体——无裁切无 alphaTest）。
 */
export function createMumeBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: 0x8a8f83, // 灰绿（FRPS「浅灰色或带绿色」+ NC light gray——G−R=+5 谱系唯一绿偏 / 亮度 140 最亮端：persica 89 < cerasifera 105 < yedoensis 134 < mume）
    metalness: 0,
    roughness: 0.63, // 平滑主态光泽档（偏低光泽——无 bark glossy 直接词，vs yedoensis 0.60 略高一档工程设定；小枝降糙见注入）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 纹带域 = 皮圆柱 uv（u=环绕一周、v=累计弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  // 第 19 语言零纹带段——barkBody 无 BAND 段（色调微变 + 小枝两档 + 合成）
  const barkBody = level === 'low'
    ? MUM_BARK_TWIG + MUM_BARK_MUL_LOW // Low：零噪声采样（色调均值化常量 + 小枝绿档）
    : level === 'mid'
      ? MUM_BARK_TONE + MUM_BARK_TWIG + MUM_BARK_MUL_MID
      : MUM_BARK_TONE + MUM_BARK_TWIG + MUM_BARK_MUL;
  const body = `${barkBody}`;
  const barkRoughness = level === 'high'
    ? 'roughnessFactor = clamp(0.63 - mumTwigGn * 0.12 + (1.0 - smoothstep(0.3, 1.5, vTreePos.y)) * 0.02, 0.05, 1.0); // 小枝光泽绿降糙（NC polished shiny 实装）+ 干基微糙（平滑主态 0.63 底）'
    : level === 'mid'
      ? 'roughnessFactor = clamp(0.63 - mumTwigGn * 0.12, 0.05, 1.0); // Mid：小枝光泽绿降糙保留'
      : 'roughnessFactor = 0.63; // Low：平滑光泽档基底（远距镜面剪影不可辨——键一致性保留底参）';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MUM_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${MUM_WIND}`,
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
  material.customProgramCacheKey = () => `mume:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：mumDepthAlpha 双分支（花卡 SIMPLE
 * alpha / 叶卡 SDF / 干皮实心守卫）+ alphaTest 0.5。level 分档（leaf SDF 档内同步
 * ——Mid = SDF_MID 齿带版 / Low = SDF_LOW；花域 SIMPLE 三档同体——影 texel ~16cm
 * 下单瓣瓣级不可辨，影 pass 不吃瓣级账）。**深度片元不挂噪声库**——SDF/花卡字符串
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
export function createMumeCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const leafSdf = level === 'low' ? MUM_LEAF_SDF_LOW : level === 'mid' ? MUM_LEAF_SDF_MID : MUM_LEAF_SDF; // Mid 深度 = SDF_MID（齿带版——档内与表面一致）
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
${MUM_FLOWER_SITE}
${MUM_FLOWER_ALPHA_SIMPLE}
${MUM_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = mumDepthAlpha(vUv, vLeafRand); // 双分支：花卡 SIMPLE alpha / 叶卡 SDF / 干皮实心守卫`,
    );
  };
  material.customProgramCacheKey = () => `mume:canopy-depth${levelKeySuffix(level)}`;
  return material;
}
