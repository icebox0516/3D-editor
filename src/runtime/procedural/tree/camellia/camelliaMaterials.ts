/**
 * runtime/procedural/tree/camellia/camelliaMaterials —— 山茶（*Camellia
 * japonica* L.，山茶科 Theaceae 山茶属 subg. Camellia，asset_shrub_camellia）
 * 互生单叶卡 / 朵级单瓣六瓣花卡 / 枝干 / 冠卡影深度材质（T014.8 Step 3b，
 * **灌木族第八成员材质实例·山茶科灌木首例 + 观花子域第四例 + 冬春花轴首例 +
 * 常绿朵级大花首例 + 族内最大花档**：**单瓣 6(±1) 瓣 cos6θ 朵级 SDF 族内第二
 * 例**〔瓣数 5→6 族内首变后——lagerstroemia 六瓣先例第二例；z⁶ 复数幂正确链
 * z→z²→z³→z⁶〕+ **细锯齿 serrulate 齿语第四档**〔最细匀密齿——euonymus 钝齿
 * / hibiscus 不整齐齿 / rosa 锐锯齿之后：频最高幅最小均一齿列〕+ **苞萼两轮
 * 弱表达**〔外 4 小片 + 内轮大片——蕾相绿鳞 + 朵基谷角绿缘的近景弱表达，
 * 族内首例苞萼建账位〕+ **蕊环连杯**〔外轮花丝基连成杯 + 药黄点环 12 点——
 * 可辨中档沿杜鹃蕊环〕+ **枝龄两段门控第八式·弱色差档**〔嫩紫褐 ↔ 老灰褐
 * ——段间饱和度差小〕+ **花卡快颤幅值上探首例**〔8cm 大花惯量低频高幅——
 * 族内首例花幅 > 叶幅〕）。
 *
 * 职责：复制 rhododendron（最近同构主参照——观花子域第三例：朵级真比例花卡 +
 * 四端点色谱 + 双卡 default 盛花/foliage 无花路由 + 互生单叶卡契约 + 快颤两档
 * 域路由 + 全套 onBeforeCompile 纪律）/ rosa（半重瓣双轮 + 锐锯齿载波 + 三段皮
 * 先例——本例各面均为差分对位）/ hibiscus（革质光亮 + M14 中大档对位 + 互生
 * 先例）先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce
 * 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按山茶自己的 Reference Spec 换装——
 * Spec docs/research/camellia-reference.md **1.0**（任务书锚点 1.0，开工前已
 * 校验一致；生产一律以「消费摘要」区为准，花账目/叶账目/皮谱下钻 §5）。
 *
 * 【与几何侧（3a）的冻结接口（主代理简报冻结，不得偏离——3a 已落地，本 Step
 *   即时单源 import 消费，无并行对账项）】
 *   - 四工厂签名：createCamelliaCanopyMaterial(level, preset) /
 *     createCamelliaBarkMaterial(level) / createCamelliaCanopyDepthMaterial
 *     (level) => MeshStandardMaterial / MeshDepthMaterial + 单入口三件套
 *     buildCamelliaMaterials(level, preset) → { bark; canopy; canopyDepth }；
 *     每次调用全部 new（D17）。
 *   - **preset 双卡路由（卡内容分源——几何分源归 3a）**：缺省/'default'/未知
 *     id → default **盛花疏花大朵身份卡**（冬春 1–3(–4) 月身份季盛花统计态 +
 *     「满树疏花大朵」读向——hab1 花覆外冠六至七成但单朵读强；双域全配方：
 *     v∈[0,2.97] 互生单叶卡 + v∈[3.0,5.95] 朵级单瓣六瓣花卡〔朵级时相零承诺
 *     ——裁定 2〕）；'foliage' → 无花绿叶态（**叶域 only 配方——花域分支不编译
 *     = 材质键控兜底**；叶色两卡同源——叶域 GLSL 与 default 逐字同源，测试锁）。
 *   - **卡 uv 契约（冻结——两卡种分立双契约，3a 落地契约逐位一致）**：
 *     v∈[0.0, 2.97] = **互生单叶卡**（1 卡 = 1 叶——卡根〔叶基〕v=0 → 卡尖
 *     〔叶尖〕v=2.97；**u = 卡内横向空间坐标 [0,1]——族级契约〔014.1 修复轮〕；
 *     SDF 消费 s = u − 0.5 叶中脉居中 + v 归一 t = v/2.97 ∈ [0,1]〔顶边 0.03
 *     安全边〕；卡幅即叶幅——卡宽 = 真叶幅宽 0.03–0.05m、卡 aspect = 真叶长宽
 *     比 1.7–2.1 域：叶形物理比例由卡 aspect 承载，SDF 归一坐标零 ASP 项；
 *     逐叶 hash 源 = aLeafRand〔单叶卡逐叶 = 逐卡——**camLh 域**：hue 中心阻尼
 *     式 ∥ luma 单边式混合形态第四例沿 hibiscus/rosa/rhododendron〕）；v∈
 *     [3.0, 5.95] = **朵级单瓣六瓣花卡**（**u = 逐卡相位——花木族花卡契约**
 *     〔与 aLeafRand 同值双消费——3a 冻结接口③〕；横向重建走**方案 A 平移不变**
 *     〔011.6〕：s = dot(风前 position, normalize(cross(UP, 卡法线)))/花卡宽域
 *     中值——朵级离散卡周期前提成立）；v ≥ 6.0 = 皮组实心（域 + rand 双守卫）。
 *     [2.97,3.0) ∪ [5.95,6.0) = 安全隔离带（几何不产出）。
 *   - **CAMELLIA_FLOWER_CARD_W_MID（冻结名——几何单源 import 再导出）**：
 *     3a camelliaGeometry 派生 (FLOWER_CARD_W_MIN 0.06 + 上界 0.10)/2 =
 *     **0.08**——**族内最大花档**（真花径 6–10cm 近 1:1 映射——朵级真比例第
 *     四例上端：2·Rb ≈ 0.88–0.96 卡宽。花卡各向同性比 ASP = 1/0.85（家族花卡
 *     冻结比）。
 *   - **色锚单源（profile 上游 = CAMELLIA_PRESET_COLOR_ANCHORS——十键冻结表
 *     第四例〔rosa/micromalus/rhododendron 先例复制〕；禁手写十六进制禁双写
 *     ——全 GLSL/构造色/3a swatch/3c 冠色行消费面经该表）**：十键 = 叶深绿
 *     光亮 leaf + 花四端点（红主 flowerRed「山茶」红名锚 / 玫 flowerRose /
 *     粉 flowerPink / 白稀 flowerWhite）+ 蕊黄端 stamen（连杯黄 + 药深点双端
 *     GLSL 派生）+ 枝龄两段（twig 嫩紫褐 ↔ oldStem 老灰褐——profile
 *     stemMaterial 单源再导出）+ 冠色双键 crownBlossom/crownFoliage（3c 冠色
 *     行消费面，材质 GLSL 零消费）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声域/丛内自遮蔽/花卡横向
 *     重建消费面）全卡声明；vCardNrm（原始 normal——**花卡横向重建专用，仅
 *     default 编译进**〔foliage 零重建链〕）；aSeed/aBend/aLeafRand 契约字段
 *     沿用（aSeed 几何零提供恒 0 缺省安全——实例相位归 Runtime/D20.4；**花卡
 *     aBend 契约实值**〔卡根低 → 尖高——两卡种同公式同常数，3a 冻结〕；皮组
 *     aBend/aLeafRand 恒 0）。**树高锚 = 2.5m 本地单源**（×0.4——任务书裁定 8
 *     主域中值 ~2.5m；profile slot-0 heightDomain [2.4, 0.2] 域中值 2.5 对账
 *     一致〔偏差 0%〕——**3c species 表同源锚，漂移锁**；3c Stage 实测后偏差
 *     >2% 归校准轮同步回调〔回调位 = CAM_WIND position.y 行 + CAM_LEAF_SHADE
 *     冠基行 + 皮基部暗化带〕；摆幅 0.024 / 频率 1.33 为绝对物理量不随锚联动）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；**深度材质不随 preset 分叉**（两卡共享深度链——叶 SDF 按档
 *     High/Mid/Low 版 ∥ 花卡 SIMPLE 三档同体〔影 pass 不吃瓣级账〕∥ 皮实心；
 *     v 域三路路由恒在，foliage 几何下花域分支 = 无害死码——Runtime 跨卡共享
 *     一份，koe「深度色无关」先例同款；Low default 花面壳卡同源消费）。**深度
 *     片元不挂噪声库**（SDF 字符串零 facVnoise——引入即深度编译暴雷的保护性
 *     约束）。
 *
 * 【朵级单瓣六瓣花卡 SDF——族内 cos6θ 第二例（lagerstroemia 六瓣先例后；限定
 *   文件内最小扩展）】结构 = **朵位点阵 + 单瓣六瓣平展碟形场**两层平移不变
 *   SDF（花路径纯 ALU 零噪声零 atan）：
 *   ① 横向重建 camFSpread（方案 A）：s = dot(风前 position, 卡水平轴)/0.08
 *      （归一分母单源 = CAMELLIA_FLOWER_CARD_W_MID）。表面/深度两材质同名同值。
 *   ② 朵位点阵（rosa/hibiscus/rhododendron 点阵复制 + 参数域去相关）：行距
 *      0.90–0.96 + 行内点距 0.93–1.01 + 行错位逐行 hash → 1×1 卡窗期望 ≈1 朵
 *      （朵级真比例约束——「单生或成对」簇内多朵归 3a 挂点 n∈{1,2}）；96% 点
 *      有花（缺席 = 花间空隙——疏花读向）。
 *   ③ **单瓣 6(±1) 瓣场 cos6θ 复数幂正确链 z→z²→z³→z⁶**（Re(z⁶) =
 *      Re((z³)²) = z3.x²−z3.y²；|z|⁶ = (r²)³——**禁 z⁵/z³ 错链**；瓣数 6 =
 *      FOC "Petals 6 or 7" + 照片双问多数 6——重瓣品种群 7–20+ 域外记档归族
 *      门变体线，persica 全重瓣先例不继承）+ **瓣基连生环 kF 0.20–0.25**
 *      （「内 5 瓣基部连合 0.5–1.5 cm」/瓣 3–4.5cm → 谷底浅环——单轮平展碟形
 *      的离瓣浅环端：vs 杜鹃合瓣融合环 0.40–0.46 / rosa 双轮谷 0.50）+ **倒卵
 *      阔瓣端圆 pow0.58**（「花瓣倒卵形至阔倒卵形」FOC 直句）+ **先端微凹
 *      pow18 V 型浅凹**（"apex emarginate" FOC 直句——rosa 凹缺先例弱档承接）
 *      + 朵半径 0.44–0.48（真比例直绘第四例上端：2·Rb ≈ 0.88–0.96 卡宽）。
 *   ④ **蕊环连杯（可辨中档）**：外轮花丝基连成杯（"outer filament whorl
 *      basally connate" FOC——连杯盘 r/Rb < 0.34 心部黄域）+ **药黄点环 12 点**
 *      （cos12θ 谐波自 cos6θ 恒等式 8P²−8P+1 导出 pow3 锐化——零第二套复乘；
 *      环带 r/Rb ∈ [0.14, 0.46]——沿杜鹃蕊环可辨中档：lagerstroemia 蕊显性档
 *      与 mume 亚像素档之间）；蕊色 = stamen 锚 GLSL 双端派生（杯亮黄端 → 药
 *      深褐黄端）。
 *   ⑤ **苞萼两轮弱表达（族内首例苞萼建账位——蕾相/朵基身份位近景弱表达）**：
 *      **蕾子域 16%**（"solitary or paired" 盛花统计态的蕾端在读向——绿色卵形
 *      蕾 = 苞萼宿存主导色 + 瓣色零露）+ **开朵谷角绿缘**（瓣间谷角向门 ×
 *      径向缘带 [0.80, 0.94]·rad 的绿鳞外露带 + 谷角 alpha 外扩 0.07 Rb——外
 *      4 小片 + 内大片的轮数亚像素不分辨，两轮合并弱表达记档）。苞萼绿 =
 *      leaf 锚 GLSL 派生亮绿端。
 *   ⑥ **花色四端点统计谱（红主读向——FRPS「红色」+ iPlant「大多数为红色或淡
 *      红色」名锚）**：红主 0xc0262c / 玫 0xc4526e / 粉 0xe8a4b4 / 白稀
 *      0xf5eef0（FOC "rose or white" 种级域 + NC State "white to all shades of
 *      pink and red" 园艺全域）；朵谱位 = 卡级偏置（vLeafRand 同卡窗聚邻）+
 *      朵级 hash 混合变奏 → 四端点三段 smoothstep mix 链（白↔粉 ↔ 玫↔红），
 *      红带主导 ≈45% + 粉 ≈17% + 玫过渡带 ≈37% + 白稀 ≈1.5%。
 *   ⑦ **厚瓣蜡质质感（瓣纸质-革质间）**：瓣缘轻透亮带（rdl 0.82–0.98 微亮
 *      +0.04 弱档——厚瓣弱于纸质瓣）+ 微皱 ripple（cos12θ ±0.04——谐波恒等式
 *      零第二套复乘）+ 瓣谷微暗 0.88 + roughness **0.42 蜡质微亮端**（「瓣面
 *      蜡质光泽」Spec §5——革质光亮带 0.44–0.48 之下）。
 *   Mid/Low = 花域 SIMPLE（盘级 alpha Rb·0.88 + **盘级黄心**〔红盘黄心中距
 *      色征——连杯的盘级保留〕+ 谱位统计——六瓣场/药点/谷角绿缘随档去〔影
 *      pass 同判〕；Low 花面壳卡同源消费——3a 花身份 Low 保留判例第四例）。
 *
 * 【互生单叶卡 SDF——阔椭圆中峰包络 + 先端短渐尖第五位 + 细锯齿第四档（3a
 *   单叶卡契约——rhododendron 单叶帧的椭圆化改写）】
 *   - **单叶卡（1 卡 = 1 叶——3a 裁定 4 契约）**：卡根 = 叶基 v=0 → 卡尖 =
 *     叶尖 v=2.97，t = v/2.97 归一〔顶边 0.03 安全边〕；s = u − 0.5 叶中脉
 *     居中（|s| 对称单叶）；逐叶 hash = aLeafRand（**camLh 域**）。
 *   - 单叶包络：**阔椭圆-椭圆-长圆状椭圆**（峰位指数 0.94–1.10——峰 v ≈
 *     0.48–0.53 **中带**〔「阔椭圆形、椭圆形或长圆状椭圆形」FOC——椭圆中峰，
 *     vs 杜鹃卵形-倒披针上峰 1.06–1.36 反向差分〕）+ **楔形至阔楔形基指数
 *     0.84–0.92**（"base cuneate to broadly cuneate"）+ **先端短渐尖 apex
 *     1.30 钝头端**（"apex shortly acuminate and with an obtuse tip"——
 *     **谱系第五位回环**：euonymus 钝圆 0.62 / viburnum 短尖钝头 0.86–0.98 /
 *     杜鹃 1.32 / 本例 1.30 同带钝头端 / rosa 长渐尖 1.55）+ 峰半宽 0.46–0.49
 *     近满卡宽（卡幅即叶幅——零 ASP 项）。
 *   - **细锯齿 serrulate 载波（High only——齿语第四档·最细匀密齿）**：
 *     "margin serrulate" FOC + Bean's "shallow toothed" + 照片细齿三源——
 *     载波 **81.68 ≈ 2π·13.0**（13.0 齿/侧——**族齿载波最密端**，频不撞号
 *     〔rosa 68.49 / micromalus 65.97 / mume 50.27 / viburnum 53.41 / 杜鹃
 *     45.87 / hibiscus 42.73 / euonymus 34.56〕）pow **2.0 细尖匀齿** + 峰幅
 *     **≤0.05×半宽**（0.10 系数半幅——**族内最细端**：杜鹃睫状 0.07 / rosa
 *     0.13 / euonymus 0.18）+ **均一无逐齿变奏**（「匀密」——rosa 整齐齿列
 *     同判，逐叶相位 hash 仅有）+ 两端渐隐门控。**Mid/Low 去载波**（亚像素
 *     非身份承重——族判例）。
 *   - **上面深绿光亮 + 二面性弱表达**：基色 leaf 0x27523d 深绿 + **中脉黄绿
 *     隆起带**（"midvein yellowish green, thick, and elevated on both surfaces"
 *     FOC 直句——黄绿 tint 弱亮 0.18，High only）+ **侧脉 6–9 对弱表达**
 *     （"secondary veins 6-9 on each side, slender, and visible on both
 *     surfaces" FOC 直句——两条斜伸弱亮 0.10，High only；**vs 杜鹃侧脉不显
 *     absence 的直句反转记档**）+ **下面淡绿 tint**（"abaxially pale green"
 *     FOC——背面 ×(1.12, 1.15, 1.02) 淡化 + 背面糙度 +0.06，全档保留直句承重；
 *     棕色腺点亚像素不建记档）+ roughness **0.44 革质光亮端**（"leathery,
 *     glossy"——革质光亮带 0.44–0.48 下沿）。
 *   - Mid = **去锯齿版**（包络/短渐尖保留——去细节不改形）；Low = **椭圆版**
 *     （包络退化 hw·sin(πt)——远距单叶剪影；近满卡宽与 High 逐字同源）。
 *
 * 【皮语言不立号第九例维持（裁定 6 黑色皮孔点进弱表达位）——枝龄 v 域门控
 *   第八式·两段弱色差档】
 *   - **枝龄 v 域门控两段色分置（euonymus 首例法第八消费者）**：v∈[6.0,6.5)
 *     老灰褐 ↔ v∈[6.5,6.97] 嫩紫褐，smoothstep(6.42, 6.58) 中带过渡；3a 冻结
 *     编码 v = 6.0 + ageNorm·0.97（老 0 → 嫩 1）。色端：老灰褐 0x5d5248
 *     （"young branches grayish brown" FOC + "dark brown" NC State 双源）↔ 嫩
 *     紫褐 0x6b4844（"current year branchlets purplish brown, glabrous" FOC
 *     直证）——**两段弱色差无中段**（裁定 6：段间饱和度差小〔twig R−G 35 vs
 *     oldStem R−G 11〕——vs 杜鹃两段亮度差一档之上再弱）。
 *   - **黑色皮孔点弱表达（High only——族内皮面孔点首建账）**："covered with
 *     blackish lenticels" NC State 直句——grid hash 点列 ×0.16 微暗（近景亚
 *     像素弱表达记档——密度/色深工程档，Step 4 视觉复核候选）+ **零纵裂/剥
 *     落/毛被纹理**（glabrous 光滑浅纹档——absence 锁）；平滑低纹理微变 ±4% +
 *     基部弱暗化（2.5m 锚等比 0.15–0.95m 带 ×0.35，High）；苔藓/地衣不做。
 *
 * 【风动两层——2.5m 中大灌木档 + 花卡大卡低频高幅档（uv.y 阈值 3.0 域卡种
 *   路由两档；**花卡快颤幅值上探族内首例——花幅 > 叶幅**）】整丛缓摆 ~0.21Hz
 *   / 顶梢 ~2.4cm（**2.5m 中大灌木档**：摆幅 0.024〔hibiscus 2.6m 中大档同值
 *     0.021 < 0.024；频率 1.33；aSeed 个体相位，hash 常数 117.397/91.327 与
 *   先例相位流去相关〕）+ 卡级快颤两档域路由：**花卡 = 低频高幅档 9–14 rad/s
 *   × ≤5.8mm**（**8cm 大花惯量——族内最大花卡档幅值沿谱上探**：hibiscus/
 *   rosa/杜鹃花卡均为高频低幅 ≤3.0mm 纸质瓣，本例厚革质大花首破——花幅 >
 *   叶幅族内首例；aBend 契约实值〕∥ **单叶卡 = 中频中幅档 11–16 rad/s ×
 *   ≤5.0mm**（0.03–0.05m 互生单叶中大卡惯量档——rosa 复叶中卡同档幅微收〕；
 *   皮组 aBend 恒 0 恒静。**树高锚 2.5m 本地单源**（×0.4——3c species 表
 *   同源漂移锁）。风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【CAM_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取多数
 *   档常数转录：default 卡位单叶 4197 / 4300 ≈ 98% ⇒ canopy 单式 = 单叶卡档）】
 *   ① 树高锚 2.5 m（倒数 0.4——species 表/漂移锁同源）；② 缓摆摆幅 0.024
 *   （2.5m 中大灌木档）；③ 缓摆频率 1.33 Hz 级；④ 整丛相位 hash 常数
 *   117.397（偏移 7.3）；⑤ 快颤相位 hash 常数 91.327（偏移 8.7）；⑥ 单叶卡
 *   幅值 0.0050（≤5.0mm）；⑦ 花卡幅值 0.0058（≤5.8mm——花幅上探首例）；
 *   ⑧ 单叶卡频率带 11.0 + 5.0（11–16 rad/s）；⑨ 花卡频率带 9.0 + 5.0
 *   （9–14 rad/s）；⑩ 风标 (0.894, 0.447) + 下垂分量 0.18 + 法线扑 0.9。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，bark/depth =
 *   level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 朵级单瓣六瓣场（位点阵 + cos6θ 正确链 +
 *     瓣基连生环 0.20–0.25 + 先端微凹 + 蕊环连杯 12 药点 + 苞萼两轮弱表达 +
 *     四端点谱红主导 + 厚瓣微皱）+ Mid/Low 花域 SIMPLE（盘级 + 盘级黄心 +
 *     谱位统计）；叶域 High = 全形（椭圆中峰包络 + 短渐尖 + 细锯齿 + 中脉/
 *     侧脉 + 叶团 + 二面 tint）/ Mid = 去锯齿版 + 去脉/叶团（透射 High/Mid
 *     保留）/ Low = 椭圆版 + 去透射，片元零噪声。
 *   - canopy foliage：叶域三档与 default 逐字同源（叶色两卡同源冻结）；花域
 *     分支不编译。
 *   - bark：High = 平滑微变 + 两段分置 + 皮孔点弱表达 + 基部弱暗化；Mid =
 *     平滑微变 + 两段分置（皮孔点/暗化随档去——中距身份 = 枝龄两段色分置）；
 *     Low = 色调均值化 + 两段分置（远距剪影项三档保留——冠缘紫褐嫩枝 vs 灰
 *     褐老干），零噪声采样。
 *   - depth：单叶卡 SDF 档内同步（High = 全形 / Mid = 去锯齿版 / Low = 椭圆
 *     版）+ 花卡 SIMPLE 三档同体 + 皮组实心守卫（aLeafRand ≡ 0 → step(0.0001)
 *     mix + v≥6.0 域守卫双保险——platanus 恒等 attribute 先例）；不随 preset
 *     分叉。
 *   - customProgramCacheKey：'camellia:canopy'[:level][:preset] /
 *     'camellia:bark'[:level] / 'camellia:canopy-depth'[:level]（canopy 6 键
 *     × '+dither' 后缀 + bark 3 键 +dither + depth 3 键裸 = 12 键全异；
 *     camellia 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× +
 *     单叶卡 SDF（包络 pow×2 + 细锯齿载波 pow + 逐叶 hash ≈ 2.5×）+ 色合成
 *     （变奏/中脉/侧脉/两面差/透射）≈ 2× ≈ **7.5×**（单叶卡轻路径——叶形比例
 *     由卡 aspect 承载的契约红利）；花路径 = 朵位点阵 ≈ 1.5× + 单瓣六瓣场
 *     （z²/z³ 复乘 + z³ 平方 + pow×2 + 蕊环/谷角 ALU ≈ 2.5×）+ 色合成（四端
 *     点 + 连杯/药点 + 苞萼 + 蕾 ≈ 2×）≈ **6×** → 取 **7.5×**（叶路径）；
 *     Mid ≈ 5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 枝龄两段门控 + 皮孔 grid hash ALU ≈
 *     1.5× ≈ **4.5×** / Low ≈ 1×；
 *   - 深度片元 = 单叶卡 SDF + 花盘级 纯 ALU ≈ **5×**，**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（复数幂 z⁶ 链免 atan + 单叶卡 |s| 对称包络免极坐标）。
 *
 * 【镜像偏离记档（vs rhododendron/rosa/hibiscus 复制源——简报明示项，非契约
 *   破例）】
 *   ① vs rhododendron 叶卡：**椭圆中峰包络**（峰 0.94–1.10 中带 vs 卵形-倒
 *      披针上峰 1.06–1.36——「椭圆形」直句反向差分）+ **阔楔基 0.84–0.92**
 *      （vs 楔形 0.90–0.78）+ **细锯齿最细匀密**（81.68 pow2.0 ≤0.05×半宽——
 *      vs 杜鹃睫状 45.87 pow1.8 ≤0.07×半宽：频更高幅更小，齿语第四档）+ **
 *      革质光亮 0.44**（vs 糙伏毛哑光 0.58——本种 glabrous 直句反转）+ **侧脉
 *      弱表达 presence**（vs 杜鹃侧脉不显 absence——"visible on both surfaces"
 *      直句反转）+ 中脉黄绿 tint（vs 中脉弱亮无黄移）。
 *   ② vs rhododendron/rosa 花卡：**单瓣 6 瓣 cos6θ z⁶ 链**（瓣数 5→6 族内
 *      第二变——lagerstroemia 六瓣后第二例；z³ 平方式 Re((z³)²) 替 z⁴·z 链）
 *      + **瓣基连生浅环 0.20–0.25**（离瓣平展碟形 vs 合瓣融合环 0.40–0.46 /
 *      双轮谷 0.50）+ **蕊环连杯**（连杯盘 + 12 药点环 vs 杜鹃蕊环 10 药点无
 *      杯 / rosa 蕊心残存黄）+ **苞萼两轮弱表达**（蕾相绿鳞 + 谷角绿缘——
 *      族内首例苞萼建账位，先例均 absence）+ **先端微凹 pow18**（rosa 凹缺
 *      先例弱档承接——杜鹃无凹）+ 无喉部深化（平展碟形 vs 漏斗喉——absence）。
 *   ③ 皮：**两段第八式弱色差档**（嫩紫褐 ↔ 老灰褐——段间饱和度差 35→11 弱
 *      一档）+ **黑色皮孔点弱表达首建账**（NC State 直句——族内皮面孔点先例
 *      缺位）+ roughness 0.63 光滑端（glabrous——vs 杜鹃 0.68 毛面端反转）。
 *   ④ 风动：**花卡快颤低频高幅首例**（9–14 × ≤5.8mm——8cm 大花惯量 vs 先例
 *      花卡高频低幅 ≤3.0mm 纸质瓣；花幅 > 叶幅族内首例）+ 2.5m 中大档摆幅
 *      0.024（vs 灌木 1.5m 档 0.021）。
 *
 * 【契约缺口候选（归 014 族级收口；本文件零公共抽象扩展）】
 *   ① 椭圆包络为归一坐标固定帧（真叶长宽比 1.7–2.1 全谱带由 3a 卡幅域承载
 *      ——SDF 侧零逐卡 aspect 通道，杜鹃同判）；
 *   ② 苞萼两轮的轮数不分辨（外 4 小片 + 内大片 1–2cm 亚像素——合并为蕾相
 *      绿鳞 + 谷角绿缘弱表达，Step 4 判读不可辨即维持）；
 *   ③ 下面棕色腺点不建（"brown glandular punctate" 亚像素——二面性由淡绿
 *      tint 承载，absence 记档）；
 *   ④ 黑色皮孔点密度/色深为工程档（NC State 定性直句无密度谱——Step 4 视觉
 *      复核候选）；
 *   ⑤ 「单生或成对」簇内多朵表达归几何侧（朵级真比例卡窗单朵——3a 挂点
 *      n∈{1,2}）；
 *   ⑥ 重瓣品种群 26,000+ 域外记档（presets 主锚原种单瓣——persica 全重瓣
 *      先例不继承）；
 *   ⑦ 白端谱位频率 ≈1.5%（统计假设——族门视觉复核候选）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；与先例的通用段（风动公式等）为复制改造非 import（资产私有，跨资产不
 *   耦合——organization.md 边界）；canopy 冠色行（CROWN 双行——3c 接线
 *   default=盛花红主混相 / foliage=叶绿）与 meta swatch（3a）消费
 *   CAMELLIA_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { CAMELLIA_FLOWER_CARD_W_MID } from './camelliaGeometry';
import {
  CAMELLIA_PRESET_COLOR_ANCHORS,
  type CamelliaPresetColorAnchors,
} from './camelliaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`camellia 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（3a 已落地——单源 import 消费，零并行对账项）────────────────

/**
 * 花卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * camelliaGeometry 派生 (FLOWER_CARD_W_MIN 0.06 + 上界 0.10)/2 = 0.08——**族内
 * 最大花档**：真花径 6–10cm 近 1:1 映射〔FOC "6-10 cm in diam." + Bean's
 * "2½ to 4 in." 双源硬锚〕。朵级真比例第四例上端直绘：花径 ≈ 0.88–0.96 卡宽
 * 〔hibiscus 0.85–0.90 / rosa 0.88–0.96 / 杜鹃 0.88–0.96 谱上探〕）。
 */
export { CAMELLIA_FLOWER_CARD_W_MID };

/** 花卡 v 域卡心（T014.10R Step 3b-2 单朵卡心锚定）：(3.0 + 5.95) / 2 = 4.475——朵位
 *  锚定卡 uv 中心的纵向锚（**v 域 [3.0,5.95] 数值不动**——域路由判定 v ≥ 3 依赖，
 *  族冻结契约；gardenia GARD_FLOWER_V_CENTER 同值直搬）。旧 CAM_FLOWER_ASP =
 *  1/0.85 常量随位点阵废止移除（gardenia/rosa 同判）。 */
const CAM_FLOWER_V_CENTER = (3.0 + 5.95) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位）：名义 1/2.95 ≈ 0.33898（v 跨度 2.95 ↔
 *  名义卡长 1×W_MID——名义常量 + 公差记档口径。旧位点阵 ASP = 1/0.85 折算隐含
 *  1 v ≈ 0.85 卡宽 vs 实测 1 v ≈ 0.34 卡宽——错配 ~3.4× 即 Step 1 仲裁确证的
 *  squeeze 根因〔gardenia/rosa 同值直搬〕） */
const CAM_FLOWER_V_TO_S = 1 / 2.95;

/**
 * 树高锚（风动摆幅归一 / 冠基带参考）：**2.5m 本地单源**（任务书裁定 8 体量
 *  主域中值 ~2.5m——**3c species 表同源锚·漂移锁**；profile slot-0
 *  heightDomain [2.4, 0.2] 域中值 2.5 对账一致〔偏差 0%——rosa 本地单源 +
 *  profile 对账同式〕；3c 实测后偏差 >2% 归校准轮同步回调〔回调位 =
 *  CAM_WIND position.y 行 + CAM_LEAF_SHADE 冠基行 + 皮基部暗化带〕；摆幅
 *  0.024 / 频率 1.33 为绝对物理量不随锚联动）。
 */
const CAM_TREE_HEIGHT = 2.5;

// ── 色锚单源（**profile 上游 = CAMELLIA_PRESET_COLOR_ANCHORS**——十键冻结表
//    第四例；谱四端点 + 蕊黄端 + 叶深绿 + 枝龄两段〔twig/oldStem = profile
//    stemMaterial 单源再导出〕+ 冠色双键；GLSL 绝对赋值 / 构造色 / 3a swatch /
//    3c 冠色行全部经该表）──────────────────────────────────────────────────────

export { CAMELLIA_PRESET_COLOR_ANCHORS };
export type { CamelliaPresetColorAnchors };

/** 叶卡基色：上面深绿光亮 #27523d（leaf——default/foliage 两卡同源；"adaxially dark green" FOC） */
export const CAMELLIA_LEAF_CARD_COLOR = CAMELLIA_PRESET_COLOR_ANCHORS.leaf;
/** 花红端 #c0262c（flowerRed——谱红主端 + default 主读向「山茶」红名锚） */
export const CAMELLIA_FLOWER_RED_COLOR = CAMELLIA_PRESET_COLOR_ANCHORS.flowerRed;
/** 花玫红端 #c4526e（flowerRose——FOC "rose or white" 种级域 rose 端） */
export const CAMELLIA_FLOWER_ROSE_COLOR = CAMELLIA_PRESET_COLOR_ANCHORS.flowerRose;
/** 花粉端 #e8a4b4（flowerPink——NC State 园艺全谱粉带中频端） */
export const CAMELLIA_FLOWER_PINK_COLOR = CAMELLIA_PRESET_COLOR_ANCHORS.flowerPink;
/** 花白稀端 #f5eef0（flowerWhite——FOC white 端近白微粉调，谱内低频端） */
export const CAMELLIA_FLOWER_WHITE_COLOR = CAMELLIA_PRESET_COLOR_ANCHORS.flowerWhite;
/** 蕊黄端 #d9a441（stamen——连杯黄亮端/药深端 GLSL 派生；"黄色雄蕊群外露"照片双问） */
export const CAMELLIA_STAMEN_COLOR = CAMELLIA_PRESET_COLOR_ANCHORS.stamen;
/** 嫩枝紫褐 #6b4844（twig——枝龄两段嫩端 + profile stemMaterial 单源；"purplish brown" FOC 直证） */
export const CAMELLIA_TWIG_COLOR = CAMELLIA_PRESET_COLOR_ANCHORS.twig;
/** 老枝灰褐 #5d5248（oldStem——两段老端 + bark 基色记账位 + profile stemMaterial 单源；弱色差档） */
export const CAMELLIA_OLD_STEM_COLOR = CAMELLIA_PRESET_COLOR_ANCHORS.oldStem;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a CAMELLIA_CARD_PRESETS〕——本类型 = 材质侧路由面） */
export type CamelliaMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(CAMELLIA_LEAF_CARD_COLOR);
const flowerRedLinear = new THREE.Color(CAMELLIA_FLOWER_RED_COLOR);
const flowerRoseLinear = new THREE.Color(CAMELLIA_FLOWER_ROSE_COLOR);
const flowerPinkLinear = new THREE.Color(CAMELLIA_FLOWER_PINK_COLOR);
const flowerWhiteLinear = new THREE.Color(CAMELLIA_FLOWER_WHITE_COLOR);
const stamenLinear = new THREE.Color(CAMELLIA_STAMEN_COLOR);
const twigLinear = new THREE.Color(CAMELLIA_TWIG_COLOR);
const oldStemLinear = new THREE.Color(CAMELLIA_OLD_STEM_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆 2.5m 中大灌木档（aSeed 个体相位）+ 卡级快颤两档**卡种
 * 域路由**（uv.y 阈值 3.0——冻结 v 契约消费）：花卡**低频高幅**（8cm 大花惯量
 * ——族内最大花卡档幅值沿谱上探，花幅 > 叶幅族内首例）/ 单叶卡中频中幅（0.03–
 * 0.05m 互生单叶中大卡惯量档）。公式方法沿先例验收配方；数值记档：hash 常数
 * 117.397/91.327（与先例相位流去相关）+ 树高锚 **2.5m 本地单源**（×0.4——
 * 3c species 表同源漂移锁；摆幅 0.024 / 频率 1.33 为绝对物理量不随锚联动——
 * 0.024 = 中大灌木档〔hibiscus 2.6m 同值：1.5m 档 0.021 < 0.024〕）。
 */
const CAM_WIND = /* glsl */ `
// camellia wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float camWindPhase = fract(sin(aSeed * 117.397 + 7.3) * 43758.5453);
float camWindH = clamp(position.y * ${fmt(1 / CAM_TREE_HEIGHT)}, 0.0, 1.0); // /2.5m 本地单源锚（3c species 表同源——漂移锁；3c 实测偏差 >2% 归校准轮）
float camSway = camWindH * camWindH * 0.024 * sin(uTime * 1.33 + camWindPhase * 6.28318 + camWindH * 1.4); // 摆幅 0.024 中大灌木档（2.5m——hibiscus 2.6m 同值：1.5m 档 0.021 < 0.024）/ 频率 1.33（绝对物理量不随锚联动）
// 卡级快颤两档（卡种域路由 uv.y 阈值 3.0——冻结 v 契约消费；皮组 v≥6 落花卡档但 aBend ≡ 0 恒静）：花卡低频高幅快颤（8cm 大花惯量 9–14 rad/s × ≤5.8mm——族内最大花卡幅值上探·花幅>叶幅首例 + aBend 契约实值）/ 单叶卡中频中幅（0.03–0.05m 互生单叶中大卡惯量 11–16 rad/s × ≤5.0mm——rosa 复叶中卡同档幅微收）
float camIsFlower = step(3.0, uv.y);
float camFlutterPhase = fract(sin((aSeed + aLeafRand) * 91.327 + 8.7) * 43758.5453);
float camFlutterAmp = mix(0.0050, 0.0058, camIsFlower); // 中频中幅 ≤5.0mm（互生单叶中大卡）/ 低频高幅 ≤5.8mm（8cm 大花卡——厚革质大花惯量上探）
float camFlutterW = mix(11.0 + 5.0 * camFlutterPhase, 9.0 + 5.0 * camFlutterPhase, camIsFlower); // 11–16 / 9–14 rad/s 两档（花频率低——大花惯量）
float camFlutter = aBend * camFlutterAmp * sin(uTime * camFlutterW + camFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (camSway + camFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(camSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * camFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const CAM_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 互生单叶卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────

/**
 * 山茶互生单叶卡覆盖率·High 全形（单叶卡 uv——**3a 冻结契约：v∈[0.0,2.97] 单叶
 * 卡域，卡根〔叶基〕v=0 → 卡尖〔叶尖〕v=2.97，1 卡 = 1 叶**；**u = 卡内横向
 * 空间坐标 [0,1]（s = u − 0.5 叶中脉居中——族级契约，非周期单叶图案必须卡内
 * 坐标，零方案 A 零世界投影〔014.1 修复轮〕**；逐叶 hash 源 = **aLeafRand**
 * 〔单叶卡逐叶 = 逐卡——camLh 域〕）：单叶包络 = **阔椭圆-椭圆**（峰位指数
 * 0.94–1.10 中带——椭圆中峰）+ 楔形至阔楔形基 0.84–0.92 + **先端短渐尖 apex
 * 1.30 钝头端**（谱系第五位回环——同带杜鹃 1.32 微差）+ 峰半宽 0.46–0.49 近满
 * 卡宽（**卡幅即叶幅——卡 aspect 承载叶形物理比例，SDF 归一坐标零 ASP 项**）
 * + **细锯齿 serrulate 载波**（81.68 ≈ 2π·13.0 pow2.0 ≤0.05×半宽——齿语第四
 * 档最细匀密齿）。**零 facVnoise 引用是深度材质不挂噪声库的前提**（引入即
 * 深度编译暴雷——保护性约束）；返回近似符号距离的覆盖率坡（edge/0.016——
 * 中卡 AA 口径）。out 参三通道无条件覆写（X4000 口径——深度调用以哑元接收）。
 */
const CAM_LEAF_SDF = /* glsl */ `
float camLeafAlpha(vec2 camUv, float camR, out float camLw, out float camLv, out float camLh) {
  camLw = 0.0; camLv = 0.5; camLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float camS = camUv.x - 0.5; // 卡内横向空间坐标（叶中脉居中——族级契约 u−0.5；互生单叶左右对称 |s| 消费）
  float camT = clamp(camUv.y / 2.97, 0.001, 0.999); // 叶内纵向 0 基 → 1 尖（卡根 = 叶基 / 卡尖 = 叶尖——3a 单叶卡冻结契约；顶边 0.03 安全边）
  float camH = fract(sin(camR * 91.7 + 33.1) * 43758.5453); // 逐叶（= 逐卡）hash——inline sin-hash 非噪声库（camLh 域：hue 中心阻尼 ∥ luma 单边——第四例沿 hibiscus/rosa/rhododendron）
  // 阔椭圆-椭圆包络（峰位中带——「阔椭圆形、椭圆形或长圆状椭圆形」FOC；卡幅即叶幅：叶形物理比例由 3a 卡 aspect〔1.7–2.1〕承载）
  float camPw = mix(0.94, 1.10, fract(camH * 5.13)); // 峰位指数（峰 v ≈ 0.48–0.53 中带——椭圆中峰，vs 杜鹃卵形-倒披针上峰 1.06–1.36 反向差分）
  float camEb = mix(0.84, 0.92, fract(camH * 7.37)); // 基指数 0.84–0.92（「基部楔形至阔楔形」——阔楔端，宽于杜鹃楔形 0.90–0.78）
  float camHw = 0.46 + 0.03 * fract(camH * 3.71); // 峰半宽 0.46–0.49（AA 余量近满卡宽——峰位叶幅 ≈ 0.92–0.98 卡宽）
  float camEnv = camHw * pow(sin(3.14159 * pow(camT, camPw)), mix(camEb, 1.30, smoothstep(0.28, 0.92, camT))); // 包络：阔楔基 → 短渐尖先端（apex 1.30 钝头端——"shortly acuminate and with an obtuse tip" FOC 谱系第五位回环）
  // 细锯齿 serrulate 弱载波（"margin serrulate" FOC + Bean's "shallow toothed" + 照片细齿——齿语第四档最细匀密齿）：81.68 ≈ 2π·13.0（13.0 齿/侧——族齿载波最密端不撞号）pow2.0 细尖匀齿 + 峰幅 ≤0.05×半宽（族内最细端：杜鹃睫状 0.07 / rosa 0.13 / euonymus 0.18）+ 均一无逐齿变奏（「匀密」）+ 两端渐隐门控
  float camTph = fract(camH * 2.17);
  float camTooth = pow(0.5 + 0.5 * cos(camT * 81.68 - camTph * 6.28318), 2.0);
  float camGate = smoothstep(0.10, 0.26, camT) * (1.0 - smoothstep(0.86, 0.96, camT)); // 齿布两端渐隐（基部近全缘 + 先端渐尖近全缘）
  float camSerr = (camTooth - 0.5) * camHw * 0.10 * camGate; // 峰幅 ≤0.05×半宽（0.10 系数半幅——最细端）
  float camEdge = camEnv + camSerr - abs(camS); // 单叶轮廓（|s| 对称——中脉居中）
  camLw = clamp(abs(camS) / max(camEnv, 0.0001), 0.0, 1.5); // 横向归一（0 中脉 → 1 叶缘 → 1.5 缘外——中脉/侧脉色层消费；按包络归一）
  camLv = camT; // 叶内纵向（侧脉斜带消费）
  camLh = camH; // 逐叶 hash（变奏色层消费——camLh 域）
  return clamp(camEdge / 0.016 + 0.5, 0.0, 1.0); // 坡宽 0.016——单叶中卡 AA 口径
}
`;

/**
 * Mid 档覆盖率（SDF 单一来源第二变体——**去锯齿版**：细锯齿亚像素非身份承重
 * 中距即去〔族判例〕；包络/短渐尖与 High 逐字同源——档间叶形身份一致的去细节
 * 不改形原则）。与 High 同函数名同签名，深度材质按档取用。零 facVnoise（深度
 * 同源前提）。
 */
const CAM_LEAF_SDF_MID = /* glsl */ `
float camLeafAlpha(vec2 camUv, float camR, out float camLw, out float camLv, out float camLh) {
  camLw = 0.0; camLv = 0.5; camLh = 0.0;
  float camS = camUv.x - 0.5;
  float camT = clamp(camUv.y / 2.97, 0.001, 0.999);
  float camH = fract(sin(camR * 91.7 + 33.1) * 43758.5453);
  float camPw = mix(0.94, 1.10, fract(camH * 5.13));
  float camEb = mix(0.84, 0.92, fract(camH * 7.37));
  float camHw = 0.46 + 0.03 * fract(camH * 3.71);
  float camEnv = camHw * pow(sin(3.14159 * pow(camT, camPw)), mix(camEb, 1.30, smoothstep(0.28, 0.92, camT))); // 包络塑形保留（椭圆中峰/短渐尖——中距单叶剪影）
  float camEdge = camEnv - abs(camS); // 去细锯齿载波（亚像素非身份承重）
  camLw = clamp(abs(camS) / max(camEnv, 0.0001), 0.0, 1.5);
  camLv = camT;
  camLh = camH;
  return clamp(camEdge / 0.016 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

/**
 * Low 档覆盖率（SDF 单一来源第三变体——**椭圆版**：远距「单叶形不可辨」Spec §7
 * 牺牲顺序——去峰位/短渐尖塑形两级细化（包络退化 hw·sin(πv) 椭圆）+ 去细锯齿，
 * 逐叶 hash/近满卡宽与 High 逐字同源——去细节不改形；片元零噪声先天成立）。
 */
const CAM_LEAF_SDF_LOW = /* glsl */ `
float camLeafAlpha(vec2 camUv, float camR, out float camLw, out float camLv, out float camLh) {
  camLw = 0.0; camLv = 0.5; camLh = 0.0;
  float camS = camUv.x - 0.5;
  float camT = clamp(camUv.y / 2.97, 0.001, 0.999);
  float camH = fract(sin(camR * 91.7 + 33.1) * 43758.5453); // 逐叶 hash（与 High 逐字同源——变奏通道保留）
  float camHw = 0.46 + 0.03 * fract(camH * 3.71);
  float camEnv = camHw * sin(3.14159 * camT); // 椭圆包络（去峰位/短渐尖塑形——远距单叶剪影）
  float camEdge = camEnv - abs(camS);
  camLw = clamp(abs(camS) / max(camEnv, 0.0001), 0.0, 1.5);
  camLv = camT;
  camLh = camH;
  return clamp(camEdge / 0.016 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 朵级单瓣六瓣花卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────

/**
 * 花卡结构核心（**T014.10R Step 3b-2：单朵卡心锚定**——gardenia Step 2 首例的
 * 观花族铺开，原「方案 A 平移不变位点阵」废止。Step 1 仲裁确证：花几何发射单朵
 * 近方卡〔ratio 0.9–1.1〕而位点阵从叶卡族「每卡多结构」语义冻结继承——ASP=1/0.85
 * 折算隐含 1 v ≈ 0.85 卡宽 vs 实测 1 v ≈ 0.34 卡宽错配 ~3.4× ⇒ 朵被纵向压扁成
 * 横带 + 每卡 ~3 位点 vs「1 卡 = 1 朵」设计叙事）：camFSpread = 横向坐标重建保留
 * （s 仍为位心绝对坐标——表面/深度两材质同名同值）；**camFSite = 朵位锚定卡 uv
 * 中心**——bx = s − s_c（卡内横向坐标；s_c = uv.x 卡心横向锚，几何侧 placement.w
 * 与重建轴逐位同向〔Step 3b-2 右手基修复〕⇒ 卡心处 s = s_c 精确）、by = (t −
 * 4.475)·ASP2（名义折算 1/2.95）、变奏 hash 源 = 散列预处理 fract(s_c·4093.7)
 * （s_c 为 |值| ~5 的 signed 实数——乘大系数散列后进族内 fract(hm·k) 链，乘法
 * 散列 CPU/GPU 逐位一致）、present 恒 1（**株级花人口归 3a 挂点路由**——卡级
 * 缺席语义废止：几何每卡一朵已保证，卡级缺席 = 空卡与「1 卡 = 1 朵」叙事冲突
 * ——Step 2 裁定记档）。**零 facVnoise**（inline ALU——深度同源红线）。v 采原始
 * 域坐标（v 域 [3.0,5.95] 数值不动——族冻结契约）。
 */const CAM_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（T014.10R Step 3b-2 语义升级——原逐卡相位废止；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；几何 placement.w 与本轴逐位同向〔Step 3b-2 右手基〕；
// 归一分母单源 = CAMELLIA_FLOWER_CARD_W_MID）。表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float camFSpread(vec3 camFWPos, vec3 camFWNrm) {
  return dot(camFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), camFWNrm))) / ${fmt(CAMELLIA_FLOWER_CARD_W_MID)};
}
// 朵位锚定（T014.10R Step 3b-2 单朵卡心锚定——平移不变位点阵折叠废止）：1 卡 = 1 朵（朵人 = 3a 挂点路由）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − 4.475)·ASP2（卡心纵向锚 + 名义折算 1/2.95）/ hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级花人口归 3a 挂点路由——卡级缺席语义废止）。
vec4 camFSite(float camFS, float camFT, float camFPh) {
  float camFHm = fract(camFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(camFS - camFPh, (camFT - ${fmt(CAM_FLOWER_V_CENTER)}) * ${fmt(CAM_FLOWER_V_TO_S)}, camFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**朵级单瓣六瓣平展碟形场直接驱动 alpha**）：alpha =
 * 蕾盘 ∪ 开朵 limb ∪ 谷角苞萼缘（位点阵单一来源 camFSite）；**6 瓣场 cos6θ
 * 复数幂正确链 z→z²→z³→z⁶**（Re(z⁶) = Re((z³)²)——z3.x²−z3.y²；禁 z⁵/z³
 * 错链）+ **瓣基连生环 kF 0.20–0.25**（「内 5 瓣基部连合」——离瓣平展浅环端）
 * + **倒卵阔瓣端圆 pow0.58** + **先端微凹 pow18**（"apex emarginate" FOC——
 * rosa 凹缺先例弱档）+ 朵半径 0.44–0.48（**真比例直绘第四例上端**：2·Rb ≈
 * 0.88–0.96 卡宽）。色通道七路（cup 连杯/药点 / rdl 朵内径向 / var 四端点谱位
 * / tint 厚瓣微皱 / bud 蕾盘 / cyx 谷角苞萼缘）不影响 alpha 形状、只乘色。
 * out 参七通道无条件覆写（X4000 口径——深度调用以哑元接收）。零 facVnoise
 * 零 atan（深度同源红线）。
 */
const CAM_FLOWER_ALPHA = /* glsl */ `
float camFlowerAlpha(vec2 camFUv, float camFS, float camFRand, out float camFCup, out float camFDot, out float camFRdl, out float camFVar, out float camFTint, out float camFBud, out float camFCyx) {
  camFCup = 0.0; camFDot = 0.0; camFRdl = 0.5; camFVar = 0.5; camFTint = 1.0; camFBud = 0.0; camFCyx = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float camFT = camFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float camFPh = camFUv.x; // 逐卡相位（几何冻结契约——花木族花卡契约）
  vec4 camFSi = camFSite(camFS, camFT, camFPh);
  vec2 camFBp = vec2(camFSi.x, camFSi.y); // 朵内坐标（各向同性折算）
  float camFD = length(camFBp); // 距点心
  float camFRb = 0.44 + 0.04 * fract(camFSi.z * 6.11); // 朵半径 0.44–0.48（真比例直绘上端——2·Rb ≈ 0.88–0.96 卡宽，物理花径 ⊂ 6–10cm 带中段）
  float camFBudOn = step(fract(camFSi.z * 5.71), 0.16); // 蕾→开 hash 子域（16% 蕾——盛花统计态的蕾端在读向，非时相承诺；绿色卵形蕾 = 苞萼宿存主导）
  float camFBudR = camFRb * (0.30 + 0.07 * fract(camFSi.z * 9.31)); // 蕾盘半径（小于开朵）
  // 单瓣六瓣平展碟形场（免 atan 复数幂 z→z²→z³→z⁶ 正确链——Re(z⁶) = Re((z³)²)；瓣数 6 = FOC "Petals 6 or 7" + 照片双问多数 6——lagerstroemia 六瓣先例第二例）
  float camFRot = fract(camFSi.z * 7.61) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float camFCR = cos(camFRot);
  float camFSR = sin(camFRot);
  vec2 camFZ = vec2(camFBp.x * camFCR + camFBp.y * camFSR, camFBp.y * camFCR - camFBp.x * camFSR); // 朵内旋转
  vec2 camFZ2 = vec2(camFZ.x * camFZ.x - camFZ.y * camFZ.y, 2.0 * camFZ.x * camFZ.y); // z²
  vec2 camFZ3 = vec2(camFZ2.x * camFZ.x - camFZ2.y * camFZ.y, camFZ2.x * camFZ.y + camFZ2.y * camFZ.x); // z³ = z²·z
  float camFRe6 = camFZ3.x * camFZ3.x - camFZ3.y * camFZ3.y; // Re(z⁶) = Re((z³)²)——正确链终点（非 z⁵/z³）
  float camFR2 = max(dot(camFBp, camFBp), 0.000001);
  float camFC6 = camFRe6 / (camFR2 * camFR2 * camFR2); // cos6θ（六瓣角载波——|z|⁶ = (r²)³；朵心 0 除守卫）
  float camFPet = 0.5 + 0.5 * camFC6; // 六瓣波（峰 = 瓣心 / 谷 = 瓣间）
  // 瓣基连生环（「内 5 瓣基部连合 0.5–1.5 cm」/瓣 3–4.5cm → 谷底浅环——离瓣平展碟形浅环端）+ 倒卵阔瓣端圆（pow0.58——「花瓣倒卵形至阔倒卵形」FOC）+ 先端微凹（pow18 V 型浅凹——"apex emarginate" FOC）
  float camFKf = 0.20 + 0.05 * fract(camFSi.z * 8.53); // 连生环 0.20–0.25（vs 杜鹃合瓣融合环 0.40–0.46 / rosa 双轮谷 0.50——离瓣浅环端）
  float camFRad = camFRb * (camFKf + (0.94 - camFKf) * pow(camFPet, 0.58)) - camFRb * 0.05 * pow(camFPet, 18.0); // 倒卵阔瓣场（峰 0.94 Rb 端圆）+ 微凹（瓣心角 rim 下陷 ≤0.05 Rb）
  // 蕊环连杯（"outer filament whorl basally connate" FOC——外轮花丝基连成杯 + 药黄点环，可辨中档沿杜鹃蕊环）：连杯盘心部黄域 + 药点环 r/Rb ∈ [0.14, 0.46] + cos12θ 恒等式 8P²−8P+1 pow3 锐化（12 点环，零第二套复乘——自 cos6θ 谐波直读）
  float camFRip = 8.0 * camFPet * camFPet - 8.0 * camFPet + 1.0; // cos12θ（P = (1+cos6θ)/2 → 8P²−8P+1 恒等）
  float camFRr = camFD / camFRb; // 裸径向（Rb 归一——蕊环/连杯消费）
  camFCup = (1.0 - smoothstep(0.22, 0.34, camFRr)) * camFSi.w * (1.0 - camFBudOn); // 连杯盘（心部杯域——丝群密集黄读向）
  camFDot = pow(max(camFRip, 0.0), 3.0) * smoothstep(0.14, 0.20, camFRr) * (1.0 - smoothstep(0.34, 0.46, camFRr)) * camFSi.w * (1.0 - camFBudOn); // 药点环（12 点 pow3 锐化——可辨中档）
  camFRdl = mix(0.5, clamp(camFD / max(camFRad, 0.0001), 0.0, 1.0), camFSi.w); // 朵内径向 0→1（0 = 朵心 → 1 = 瓣缘——厚瓣缘亮带消费；结构外 0.5 中性）
  // 花色统计谱四端点谱位（红主「山茶」名锚 / 玫红 / 粉 / 白稀——FOC "rose or white" 种级域 + NC State 园艺全域：卡偏置 vLeafRand 同卡窗聚邻 + 朵 hash 混合变奏 → 红带 [0.64,1] 主导 ≈45% + 玫过渡带 ≈37% + 粉 ≈17% + 白稀 ≈1.5%）
  camFVar = camFSi.w * clamp(0.60 + (fract(camFSi.z * 4.53) - 0.5) * 0.84 + (fract(camFSi.z * 6.17) - 0.5) * 0.44, 0.0, 1.0);
  // 苞萼两轮弱表达（朵基身份位近景弱表达——族内首例苞萼建账位）：瓣间谷角向门 × 径向缘带绿鳞外露 + 谷角 alpha 外扩（外 4 小片 + 内大片轮数亚像素不分辨——两轮合并弱表达记档）
  float camFValley = 1.0 - smoothstep(0.30, 0.62, camFPet); // 瓣间谷角向门（谷 = 苞萼外露位）
  float camFCyxFr = (camFRad + camFRb * 0.07 * camFValley) - camFD; // 谷角苞萼缘外扩（0.07 Rb——绿鳞尖外露弱表达）
  camFCyx = camFValley * smoothstep(0.80, 0.94, camFD / max(camFRad, 0.0001)) * camFSi.w * (1.0 - camFBudOn); // 谷角缘带（色层绿鳞消费）
  // 厚瓣蜡质 tint（瓣纸质-革质间——「瓣面蜡质光泽」Spec §5）：瓣缘轻透亮带（厚瓣弱档 +0.04）+ 微皱 cos12θ ±0.04（谐波恒等式零第二套复乘）+ 瓣谷微暗 + 盘外留白深一档
  float camFMarg = smoothstep(0.82, 0.98, camFRdl); // 瓣缘轻透亮带（厚瓣弱于纸质瓣一档）
  camFTint = (mix(0.88, 1.0, pow(camFPet, 0.55)) + 0.04 * camFMarg + (camFRip - 0.5) * 0.04 - 0.07 * step(camFRad, camFD)) * camFSi.w + (1.0 - camFSi.w); // 结构外中性 1.0
  camFBud = (1.0 - smoothstep(camFBudR * 0.86, camFBudR, camFD)) * camFSi.w * camFBudOn; // 蕾盘（色层蕾端绿鳞主导消费）
  float camFDiscO = mix(-1.0, max(camFRad - camFD, camFCyxFr), camFSi.w * (1.0 - camFBudOn)); // 开朵 limb（六瓣场 ∪ 谷角苞萼缘）
  float camFDiscB = mix(-1.0, camFBudR - camFD, camFSi.w * camFBudOn); // 蕾盘 alpha（小圆盘）
  return clamp(max(camFDiscO, camFDiscB) / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **盘级**（Rb·0.88 缓坡圆 + 蕾盘——
 * 影 pass 不吃瓣级账同判，六瓣场/药点/谷角绿缘随档去）；色通道降为盘级统计
 * （var 谱位 + **盘级黄心**〔红盘黄心中距色征——连杯的盘级保留〕+ 蕾盘）。
 * 深度材质三档同体取用本版；Low 花面壳卡同源消费（3a 花身份 Low 保留判例
 * 第四例——远读花色冠混相经花域壳卡承载）。
 */
const CAM_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float camFlowerAlpha(vec2 camFUv, float camFS, float camFRand, out float camFCup, out float camFDot, out float camFRdl, out float camFVar, out float camFTint, out float camFBud, out float camFCyx) {
  camFCup = 0.0; camFDot = 0.0; camFRdl = 0.5; camFVar = 0.5; camFTint = 1.0; camFBud = 0.0; camFCyx = 0.0;
  float camFT = camFUv.y;
  float camFPh = camFUv.x;
  vec4 camFSi = camFSite(camFS, camFT, camFPh);
  vec2 camFBp = vec2(camFSi.x, camFSi.y);
  float camFD = length(camFBp);
  float camFRb = 0.44 + 0.04 * fract(camFSi.z * 6.11);
  float camFBudOn = step(fract(camFSi.z * 5.71), 0.16);
  float camFBudR = camFRb * (0.30 + 0.07 * fract(camFSi.z * 9.31));
  float camFDiscR = camFRb * 0.88; // 盘级 alpha（六瓣场随档去——影 texel 下不可辨）
  float camFDr = camFD / max(camFDiscR, 0.0001); // 盘级径向归一
  camFVar = camFSi.w * clamp(0.60 + (fract(camFSi.z * 4.53) - 0.5) * 0.84 + (fract(camFSi.z * 6.17) - 0.5) * 0.44, 0.0, 1.0); // 谱位统计（与 High 逐式）
  camFRdl = mix(0.5, clamp(camFDr, 0.0, 1.0), camFSi.w); // 盘级径向
  camFCup = (1.0 - smoothstep(0.12, 0.24, camFDr)) * camFSi.w * (1.0 - camFBudOn); // 盘级黄心（红盘黄心中距色征——连杯的盘级残读）
  camFBud = (1.0 - smoothstep(camFBudR * 0.86, camFBudR, camFD)) * camFSi.w * camFBudOn;
  float camFDiscO = mix(-1.0, camFDiscR - camFD, camFSi.w * (1.0 - camFBudOn));
  float camFDiscB = mix(-1.0, camFBudR - camFD, camFSi.w * camFBudOn);
  return clamp(max(camFDiscO, camFDiscB) / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 互生单叶卡
 * SDF 裁切（档内同步：High = 全形 / Mid = 去锯齿版 / Low = 椭圆版）/ v∈[3.0, 6.0)
 * 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**（域守卫 + aLeafRand ≡ 0 rand 守卫双
 * 保险——platanus 恒等 attribute 先例）。**不随 preset 分叉**（两卡共享深度链
 * ——foliage 几何下花域分支 = 无害死码，Runtime 跨卡共享一份，koe「深度色无关」
 * 先例同款）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 =
 * 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 */
const CAM_DEPTH_ALPHA = /* glsl */ `
float camDepthAlpha(vec2 camUv, float camRand) {
  float camD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；v ≥ 6.0 皮组域 → 守卫方向实心）
  if (camUv.y < 3.0) {
    float camDLw = 0.0; float camDLv = 0.5; float camDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    camD = mix(1.0, camLeafAlpha(vec2(camUv.x, camUv.y), camRand, camDLw, camDLv, camDLh), step(0.0001, camRand)); // 单叶卡裁切（皮组 rand≡0 双守卫；rand 兼逐卡 hash 源——与表面 vLeafRand 同源）
  } else if (camUv.y < 6.0) {
    float camDCup = 0.0; float camDDot = 0.0; float camDRdl = 0.5; float camDVar = 0.5; float camDTint = 1.0; float camDBud = 0.0; float camDCyx = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃瓣级账）
    camD = mix(1.0, camFlowerAlpha(vec2(camUv.x, camUv.y), camFSpread(vTreePos, vCardNrm), camRand, camDCup, camDDot, camDRdl, camDVar, camDTint, camDBud, camDCyx), step(0.0001, abs(camRand))); // 花卡裁切（SIMPLE 三档同体；T014.10R Step 3b-2：花卡 rand = 卡心横向锚 s_c 为 signed 实数——abs 判零保持皮组 ≡0 双守卫语义，负锚卡不误判实心）
  }
  return camD;
}
`;

// ── 叶域体（default/foliage 两卡共享骨架——SDF 结构同源，叶色两卡同源冻结）────────

/** 单叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 归一 v/2.97 叶基→叶尖——冻结 uv 契约消费；两卡同源） */
const CAM_LEAF_HEAD = /* glsl */ `
// camellia:leaf —— 互生单叶卡 SDF 裁切 + 上面深绿光亮基色（单叶卡域 u 卡内横向坐标〔中脉居中〕+ v/2.97 叶基 0 → 叶尖 1——冻结 uv 契约消费；逐叶 hash 源 = vLeafRand〔camLh 域〕；两卡同源）
float camLw; float camLv; float camLh;
float camAlpha = camLeafAlpha(vUv, vLeafRand, camLw, camLv, camLh);
diffuseColor.a = camAlpha;
camCardAlpha = camAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 上面深绿基（绝对赋值——default/foliage 两卡同源；"adaxially dark green" FOC）
`;

/** 逐叶变奏（SDF 逐叶 hash camLh 域——hue 中心阻尼式 ∥ luma 单边式混合形态第四例沿 hibiscus/rosa/rhododendron：色相两端冷绿↔暖黄绿 ≤10% + 明度 ±6%） */
const CAM_LEAF_VAR = /* glsl */ `
float camHueT = 0.5 + (fract(camLh * 6.113 + 0.43) - 0.5);
vec3 camHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.91), camHueT);
float camLuma = 0.93 + 0.13 * fract(camLh * 4.317 + 0.29);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.40m ≈
 *  丛幅 1/4〔2.5m 档缩频〕；采样偏移与先例去相关） */
const CAM_LEAF_CLUMP = /* glsl */ `
camClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.61, vTreePos.y - vTreePos.z * 0.63) * 2.5 + vec2(61.7, 39.1));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 0.40m 工程占位锚——常绿
 *  密圆冠贴地密生（2.5m 锚等比 0.16 挂高比——rosa 0.25@1.5m 同式）；带宽
 *  1.50 ≈ 丛高主体带；3c 实测同步轮回调位） */
const CAM_LEAF_SHADE = /* glsl */ `
float camShade = clamp((vTreePos.y - 0.40) / 1.50, 0.0, 1.0); // 丛冠基 ≈0.40m 工程占位（2.5m 本地锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：中脉黄绿隆起带 + 侧脉 6–9 对弱表达（"midvein yellowish green,
 *  thick, and elevated on both surfaces" + "secondary veins 6-9 … slender,
 *  and visible on both surfaces" FOC 双直句——**vs 杜鹃侧脉不显 absence 的
 *  直句反转记档**；黄绿 tint 经色层乘子承载）。纯 ALU。 */
const CAM_LEAF_VEIN = /* glsl */ `
float camVMid = 1.0 - smoothstep(0.010, 0.046, camLw); // 中脉带（lw 归一域——平顶加宽，两面隆起）
float camVLatLane = camLw - min(1.9 * camLv, 1.25); // 羽状侧脉斜带（6–9 对的统计两条——自叶基斜伸向外渐细）
float camVLat = (1.0 - smoothstep(0.024, 0.088, abs(camVLatLane))) * smoothstep(0.05, 0.13, camLv) * (1.0 - smoothstep(0.55, 0.74, camLv)); // 侧脉弱亮（slender visible——渐隐不达缘）
`;

/** High 专属：合成（叶团乘子 + 中脉黄绿/侧脉调制） */
const CAM_LEAF_MUL_HIGH = /* glsl */ `
vec3 camMul = camHue * camLuma * (0.80 + 0.20 * camShade) * (0.94 + 0.10 * camClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
camMul = mix(camMul, camMul * vec3(1.30, 1.22, 1.02), camVMid * 0.18); // 中脉黄绿弱亮（两面隆起——黄绿 tint 偏暖移）
camMul = mix(camMul, camMul * vec3(1.16, 1.14, 1.00), camVLat * 0.10); // 侧脉弱亮（slender visible 弱档）
diffuseColor.rgb *= camMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const CAM_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 camMul = camHue * camLuma * (0.80 + 0.20 * camShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= camMul;
`;

/** 叶背淡绿 tint（三档共用，纯 ALU——"abaxially pale green" FOC 直句：二面性
 *  背面弱表达记档〔裁定 4〕——背面 ×(1.12, 1.15, 1.02) 淡化 presence + 背面
 *  糙度 +0.06 见 roughnessmap 注入；棕色腺点亚像素不建记档） */
const CAM_LEAF_BACK = /* glsl */ `
diffuseColor.rgb *= mix(vec3(1.12, 1.15, 1.02), vec3(1.0), float(gl_FrontFacing)); // 下面淡绿（pale green——弱档 presence：亮度抬升 + 微黄移）
`;

// ── 花域体（default 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建；High/Mid/Low 同体——档差在 camFlowerAlpha 变体） */
const CAM_FLOWER_HEAD = /* glsl */ `
// camellia:flower —— 朵级单瓣六瓣花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔T014.10R Step 3b-2〕——v∈[3.0,5.95] 花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c）
float camFCup; float camFDot; float camFRdl; float camFVar; float camFTint; float camFBud; float camFCyx;
float camFAlpha = camFlowerAlpha(vUv, camFSpread(vTreePos, vCardNrm), vLeafRand, camFCup, camFDot, camFRdl, camFVar, camFTint, camFBud, camFCyx);
diffuseColor.a = camFAlpha;
camCardAlpha = camFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成·High（**四端点花色谱红主导 → 苞萼谷角绿缘 → 蕊环连杯黄/药深点 →
 *  蕾端绿鳞**——色锚常量 = CAMELLIA_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对
 *  赋值〔profile 上游〕；**无喉部深化**〔平展碟形 vs 杜鹃漏斗喉——absence〕；
 *  蕊锚 = 金黄端——杯亮端 ×1.05 系 / 药深端 GLSL 派生；苞萼绿 = leaf 锚 GLSL
 *  派生亮绿端——色值零手写） */
const CAM_FLOWER_COLOR = /* glsl */ `
// 花色统计谱四端点（白稀 / 粉 / 玫红 / 红主 #c0262c「山茶」红名锚——原种谱三段 mix 链；朵谱位 = 卡级偏置 + 朵 hash 混合变奏，红带主导）
vec3 camFCol = mix(mix(${v3(flowerWhiteLinear)}, ${v3(flowerPinkLinear)}, smoothstep(0.06, 0.30, camFVar)), mix(${v3(flowerRoseLinear)}, ${v3(flowerRedLinear)}, smoothstep(0.82, 0.96, camFVar)), smoothstep(0.34, 0.64, camFVar));
vec3 camCyxG = ${v3(leafLinear)} * vec3(1.35, 1.42, 1.18); // 苞萼绿（leaf 锚 GLSL 派生亮绿端——「绿色鳞状苞萼」照片双问）
camFCol = mix(camFCol, camCyxG, camFCyx * 0.40); // 苞萼谷角绿缘（两轮弱表达——外 4 小片 + 内大片合并近景弱表达）
camFCol *= vec3(camFTint); // 厚瓣微皱（瓣谷微暗 + 缘轻透亮带 + cos12θ 微皱——tint 折入）
camFCol = mix(camFCol, ${v3(stamenLinear)} * mix(vec3(1.05, 1.02, 0.86), vec3(0.80, 0.66, 0.38), camFDot), camFCup * 0.85); // 蕊环连杯（杯亮黄端 → 药深褐黄端——stamen 锚 GLSL 双端派生，12 药点环读向）
camFCol = mix(camFCol, camCyxG * vec3(0.86, 0.90, 0.82), camFBud * 0.78); // 蕾端绿鳞主导（绿色卵形花蕾——苞萼宿存的蕾相表达）
diffuseColor.rgb = camFCol;
`;

/** 花域色合成·Mid/Low 简版（盘级：谱位 + 盘级黄心 + 蕾端绿读——六瓣场/药点/
 *  谷角绿缘近景子域随档去〔族判例〕） */
const CAM_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 camFCol = mix(mix(${v3(flowerWhiteLinear)}, ${v3(flowerPinkLinear)}, smoothstep(0.06, 0.30, camFVar)), mix(${v3(flowerRoseLinear)}, ${v3(flowerRedLinear)}, smoothstep(0.82, 0.96, camFVar)), smoothstep(0.34, 0.64, camFVar)); // 四端点谱（与 High 逐式）
camFCol = mix(camFCol, ${v3(stamenLinear)} * vec3(0.94, 0.90, 0.80), camFCup * 0.80); // 盘级黄心（红盘黄心中距色征——连杯的盘级残读）
camFCol = mix(camFCol, camFCol * vec3(0.86, 0.92, 0.84), camFBud * 0.78); // 蕾端绿读（盘级）
diffuseColor.rgb = camFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调
 *  映射管线）。花域 **0.22 瓣纸质-革质间独立值**（值域链：杜鹃 0.20 纸质瓣 <
 *  本例 0.22 < 薄革质 0.24——厚瓣微厚于漏斗薄瓣）+ 暖红白透光色；叶域 **0.18
 *  厚革质低透端**（值域链：本例 0.18 < camphor 0.22 革质带 < 杜鹃 0.24 <
 *  rosa 0.27——「厚革质低透」沿族谱下探端）+ 绿黄透光色。 */
const CAM_TRANSLUCENCY_DEFAULT = /* glsl */ `
// camellia:canopy —— 背光透射（v 域双分支）：花 0.22 瓣纸质-革质间（暖红白——厚瓣逆光）/ 叶 0.18 厚革质低透（绿黄光晕）
#if NUM_DIR_LIGHTS > 0
  float camBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float camTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41); // 逐卡透光强度变奏（叶域——main 顶层声明：跨 include 域可见）
  if (vUv.y >= 3.0) {
    outgoingLight += vec3(1.00, 0.84, 0.82) * directionalLights[0].color * pow(camBackF, 3.0) * camCardAlpha * 0.22; // 厚瓣透（暖红白——瓣纸质-革质间逆光读向）
  } else {
    outgoingLight += vec3(0.48, 0.82, 0.33) * directionalLights[0].color * pow(camBackF, 3.0) * camTransVar * camCardAlpha * 0.18;
  }
#endif
`;

/** foliage 版透射（叶域 only——花域分支不编译；canopy 单式取叶域多数档 0.18——3c 转录源） */
const CAM_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// camellia:canopy:foliage —— 背光透射（叶域 only——foliage 卡零花卡）
#if NUM_DIR_LIGHTS > 0
  float camBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float camTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.731 + 0.41);
  outgoingLight += vec3(0.48, 0.82, 0.33) * directionalLights[0].color * pow(camBackF, 3.0) * camTransVar * camCardAlpha * 0.18;
#endif
`;


// ── 花域 alphatest fwidth 距离侵蚀补偿（T014.10R Step 3a→3b-2 观花族铺开——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——gardenia
 * GARD_ALPHATEST_FLOWER_COMP 直搬）：three r0.186 原式 smoothstep(alphaTest,
 * alphaTest + fwidth(α), α) 的窗以 0.5 为下阈、随 fwidth 上展——小花（M8/2m
 * 花径 8–37px）时 2×2 quad 跨越整个 SDF 坡（坡宽 0.03 卡内单位 ≈ 0.4–1.1px）
 * ⇒ quad 级 w = fwidth(α) ≈ 1–2 ⇒ 瓣内平区 α=1 的输出覆盖率被压到 0.16–0.26
 * ——α_out 作为 MSAA 覆盖率 resolve 后花色被背景稀释 = 天空幽灵（红瓣 × 透空
 * = 淡粉幽灵——camellia 014.8 红轴证伪读向的机制面）。
 *
 * 补偿（**花域 vUv.y ≥ 3.0 域限定**——冻结 v 契约）：**对称窗 + 窗宽钳 1**
 * smoothstep(0.5−0.5·w', 0.5+0.5·w', α)，w' = min(w, 1.0)——① 平区 α=1 恒满
 * 覆盖（远距恢复）；② 边缘 α=0.5 恒窗中心 = 影 pass 硬阈中心；③ AA 带屏宽
 * ≤1px。叶域（vUv.y < 3.0）保持 r0.186 原式逐位。fwidth 在顶层均匀控制流求值
 * （域路由用 mix/step 非 if）；`#else` 硬阈分支 = 原版逐位。注入方式：
 * applyTreeFadeDither 之后的第三层 hook 包装（fade 注入锚 alphatest_fragment 行
 * append-only 先行保留，本层随后替换——顺序结构性）。**default 三档专属**
 * （foliage 花域分支不编译；bark 无 alphaTest；深度材质走 #else 硬阈零改动）。
 * 缓存键追加 +fat。**无 warm 层记档**（T014.10R Step 3b-2：红/粉/紫红主导
 * albedo 对天空蓝谱结构性免疫——白端短波吸收仅 rosa 白稀端铺开，本资产不铺）。
 */
const CAM_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float camFwRaw = fwidth(diffuseColor.a);
    float camFwAA = min(camFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界——w>1 仅远距亚像素花）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + camFwRaw, diffuseColor.a), // 叶域：r0.186 原式逐位（vUv.y < 3.0——叶卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * camFwAA, alphaTest + 0.5 * camFwAA, diffuseColor.a), // 花域：对称窗（vUv.y ≥ 3.0——平区恒满覆盖 + 边缘恒半覆盖）
      step(3.0, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（T014.10R Step 3b-2——program 内容变化即键变） */
const CAM_ALPHATEST_COMP_KEY = '+fat';
// ── 枝干（组 0）配方主体（<map_fragment> 后注入）──────────────────────────────────

/** 枝干域：平滑低纹理微变 ±4%（High/Mid 共用——皮语言不立号第九例的工程处理：
 *  glabrous 光滑浅纹档〔FOC 无毛直句〕+ 纵裂/剥落全源零句 absence；Low 保留面
 *  的唯一采样） */
const CAM_BARK_TONE = /* glsl */ `
float camTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(91.7, 39.3)); // 平滑低纹理微变 ±4%（皮不立号第九例——零纵裂零剥落零毛被纹理）
`;

/** 枝龄 v 域两段门控（三档共用——euonymus 首例法第八消费者·**第八式两段弱色差
 *  档**：老灰褐 ↔ 嫩紫褐——"young branches grayish brown" + "current year
 *  branchlets purplish brown" FOC 双端直证；vs rosa 三段式少一段红紫中段。
 *  冻结编码：皮管 v∈[6,7)，v = 6.0 + ageNorm·0.97〔老 0 → 嫩 1〕——3a 枝龄
 *  映射契约；阈值 6.42/6.58 中带过渡〔中点 6.5〕） */
const CAM_BARK_AGE = /* glsl */ `
float camTwigG = smoothstep(6.42, 6.58, vUv.y); // 枝龄门控（v 域——v∈[6.0,6.5) 老灰褐 ↔ v∈[6.5,6.97] 嫩紫褐；3a 冻结编码 ageNorm）
`;

/** High 专属：黑色皮孔点弱表达（**族内皮面孔点首建账**——"covered with
 *  blackish lenticels" NC State 直句；grid hash 点列近景亚像素弱表达记档——
 *  密度/色深工程档，Step 4 视觉复核候选）。纯 ALU。 */
const CAM_BARK_LENT = /* glsl */ `
vec2 camLentCell = floor(vec2(vUv.x * 5.0, vUv.y * 3.6)); // 皮孔网格（稀散点列——细枝皮孔带）
float camLentHk = fract(sin(camLentCell.x * 127.1 + camLentCell.y * 311.7) * 43758.5453);
float camLentDot = step(0.78, camLentHk) * (1.0 - smoothstep(0.12, 0.38, length(fract(vec2(vUv.x * 5.0, vUv.y * 3.6)) - 0.5))); // 黑色皮孔细点（22% 网格位锐点）
`;

/** High：合成（两段枝龄色分置 + 平滑微变 + 皮孔点弱表达 + 基部弱暗化） */
const CAM_BARK_MUL = /* glsl */ `
vec3 camBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, camTwigG); // 枝龄色分置（老灰褐 → 嫩紫褐——两段第八式弱色差档）
camBarkMul *= vec3(0.96 + 0.08 * camTone); // 平滑低纹理微变 ±4%
camBarkMul *= mix(vec3(1.0), vec3(0.80, 0.79, 0.78), camLentDot * 0.16); // 黑色皮孔点弱表达（近景亚像素弱档）
camBarkMul *= mix(vec3(1.0), vec3(0.92, 0.91, 0.90), (1.0 - smoothstep(0.15, 0.95, vTreePos.y)) * 0.35); // 基部弱暗化（多干近地 0.15–0.95m 带——2.5m 锚等比，低调弱档）
diffuseColor.rgb *= camBarkMul;
`;

/** Mid：合成（两段分置 + 平滑微变——皮孔点/基部暗化随档去；中距身份 = 枝龄两段色分置） */
const CAM_BARK_MUL_MID = /* glsl */ `
vec3 camBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, camTwigG);
camBarkMul *= vec3(0.96 + 0.08 * camTone);
diffuseColor.rgb *= camBarkMul;
`;

/** Low：合成（两段分置三档保留——远距剪影项「冠缘紫褐嫩枝 vs 灰褐老干」；色调均值化，零噪声采样） */
const CAM_BARK_MUL_LOW = /* glsl */ `
vec3 camBarkMul = mix(${v3(oldStemLinear)}, ${v3(twigLinear)}, camTwigG); // 色调均值化（±4% 微变远距不可辨；两段分置 = 结构剪影项三档保留）
diffuseColor.rgb *= camBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（互生单叶卡 + 朵级单瓣六瓣花卡双域 v 路由——**族内最大花档 + cos6θ
 * 第二例**）。preset 双路由（冻结接口）：缺省/'default'/未知 id = default
 * **盛花疏花大朵身份卡**（冬春 1–3(–4) 月身份季盛花统计态——双域全配方：
 * v∈[3.0,5.95] 花卡〔朵位点阵 + 单瓣六瓣场 cos6θ 正确链 + 瓣基连生环 0.20–0.25
 * + 先端微凹 + 蕊环连杯 12 药点 + 苞萼两轮弱表达 + 四端点谱红主导 + 厚瓣微皱〕+
 * v∈[0,2.97] 单叶卡〔与 foliage 逐字同源——叶色两卡同源〕）；'foliage' = 无花
 * 绿叶态（叶域 only——花域分支不编译 = 材质键控兜底；花卡零人口由几何保证）。
 * level 分档（缺省 'high'）：Mid = 花域 SIMPLE（盘级 + 盘级黄心）+ 叶 SDF 去
 * 锯齿版（椭圆中峰剪影保留——中距身份 = 阔椭圆单叶）+ 去脉/叶团（透射
 * High/Mid 保留——逆光绿晕中距读向）；Low = 花域 SIMPLE + 叶 SDF 椭圆版（去
 * 包络塑形——远距簇面剪影）+ 去透射，片元零噪声。风动三档两卡同源不动（档间/
 * 卡间风相位一致 = 身份一致；快颤两档经 uv.y 域 3.0 阈值卡种路由——**花卡
 * 低频高幅首例**）。
 * 底参：default 基色 CAMELLIA_FLOWER_RED_COLOR 红（default 主读向「山茶」红名
 * 锚——记账位，GLSL 域内四端点谱绝对赋值）/ foliage CAMELLIA_LEAF_CARD_COLOR
 * 深绿 / m 0 / r **0.44 革质光亮端**（"leathery, glossy" FOC——革质光亮带
 * 0.44–0.48 下沿；花域 0.42 蜡质微亮经 roughnessmap 注入域覆写）/ DoubleSide
 * （卡面双面可见——**下面淡绿 presence**：pale green 背面 tint + 背面糙度
 * +0.06）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL
 * 域内绝对赋值）。
 */
export function createCamelliaCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: CamelliaMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? CAMELLIA_FLOWER_RED_COLOR : CAMELLIA_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.44, // 革质光亮端（"leathery, glossy"——革质光亮带 0.44–0.48 下沿；花域 0.42 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const leafSdf = level === 'low' ? CAM_LEAF_SDF_LOW : level === 'mid' ? CAM_LEAF_SDF_MID : CAM_LEAF_SDF; // SDF 三变体（全形 / 去锯齿 / 椭圆）
  const flowerAlpha = level === 'high' ? CAM_FLOWER_ALPHA : CAM_FLOWER_ALPHA_SIMPLE; // 单瓣六瓣场只在近景 High
  const flowerColor = level === 'high' ? CAM_FLOWER_COLOR : CAM_FLOWER_COLOR_SIMPLE; // 盘级色征 Mid/Low
  const leafBody = level === 'high'
    ? CAM_LEAF_HEAD + CAM_LEAF_VAR + CAM_LEAF_CLUMP + CAM_LEAF_SHADE + CAM_LEAF_VEIN + CAM_LEAF_MUL_HIGH + CAM_LEAF_BACK
    : CAM_LEAF_HEAD + CAM_LEAF_VAR + CAM_LEAF_SHADE + CAM_LEAF_MUL_SIMPLE + CAM_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入；背面 tint 两体均保留）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float camCardAlpha = 1.0; float camClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// camellia:canopy —— 双域 v 路由（花卡域 v∈[3.0,5.95] + 互生单叶卡域 v∈[0,2.97]——冻结 v 契约消费；盛花疏花大朵身份卡〔冬春 1–3(–4) 月盛花统计态——朵级时相零承诺〕；花卡 u = 逐卡相位〔花木族契约〕+ 方案 A 横向重建 / 单叶卡 u = 卡内空间坐标〔族级契约〕——两卡种 uv 契约分立）
${domainVars}if (vUv.y >= 3.0) {
${CAM_FLOWER_HEAD}${flowerColor}
} else {
${leafBody}
}`
    : /* glsl */ `
// camellia:canopy:foliage —— 叶域 only（无花绿叶态——花卡零人口由几何保证，花域分支不编译 = 材质键控兜底；叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${leafBody}`;
  // 两面糙度差（+0.06 下面淡绿端的背面糙度）全档保留——直句承重不随档去
  const leafRoughHigh = 'clamp(0.44 + (camClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.44 + (1.0 - float(gl_FrontFacing)) * 0.06, 0.05, 1.0)';
  const roughness = isDefault
    ? (level === 'high'
      ? `if (vUv.y >= 3.0) {
  roughnessFactor = 0.42; // 蜡质微亮（「瓣面蜡质光泽」——革质光亮带 0.44–0.48 之下）
} else {
  roughnessFactor = ${leafRoughHigh}; // 叶域：叶团糙度 + 背面微糙 +0.06（下面淡绿端——上面光亮下面哑）
}`
      : `if (vUv.y >= 3.0) {
  roughnessFactor = 0.42; // 蜡质微亮（Mid/Low 花域）
} else {
  roughnessFactor = ${leafRoughSimple}; // Mid/Low 叶域（叶团项随段去——两面糙度差保留）
}`)
    : (level === 'high'
      ? `roughnessFactor = ${leafRoughHigh}; // 叶域：叶团糙度 + 背面微糙（foliage High）`
      : `roughnessFactor = ${leafRoughSimple}; // Mid/Low 叶域（叶团项随段去——两面糙度差保留）`);
  const transl = isDefault ? CAM_TRANSLUCENCY_DEFAULT : CAM_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${CAM_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${CAM_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${CAM_WIND}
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
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `camellia:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // T014.10R Step 3b-2：花域 A2C fwidth 距离侵蚀补偿（第三层 hook——fade append-only
    // 先行保留 include 行，本层随后替换为 CAM_ALPHATEST_FLOWER_COMP；见该块头注的
    // 顺序论证与域限定。default 三档全注入〔Mid/Low 花域 SIMPLE 同 0.03 坡宽同侵蚀〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // camellia:canopy[:level]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        CAM_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${CAM_ALPHATEST_COMP_KEY}`;
  }
  return material;
}

/**
 * 枝干材质（组 0）：**皮语言不立号第九例维持**（纵裂/剥落全源零句——absence
 * 锁；glabrous 光滑浅纹档）。**枝龄 v 域两段门控色分置（euonymus 首例法第八
 * 消费者·第八式两段弱色差档）**：v∈[6.0,6.5) 老灰褐 ↔ v∈[6.5,6.97] 嫩紫褐
 * （"grayish brown" + "purplish brown" FOC 双端直证；3a 枝龄映射 v = 6.0 +
 * ageNorm·0.97）+ 平滑微变 ±4% + **黑色皮孔点弱表达（High only——族内首建账）**
 * + 基部弱暗化（High 低调弱档——2.5m 锚等比带 0.15–0.95m）。苔藓/地衣不做。
 * level 分档（缺省 'high'）：Mid 去皮孔点/基部暗化（两段分置保留——中距身份）；
 * Low 色调均值化 + 两段分置保留（远距剪影项），零噪声采样。风动 = 整丛缓摆与
 * 卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**枝干不随 preset（两卡同渲
 * 枝干——几何级分源归 3a，皮面跨卡恒等）**；无 roughness 注入（光滑端由底参
 * 承载）。底参：oldStem 灰褐（记账位——GLSL 域内两段分置绝对赋色；profile
 * 单源）/ m 0 / r **0.63 光滑端**（glabrous 光滑浅纹——nandina 0.64 光滑直句
 * 之下微差记档；vs 杜鹃 0.68 毛面端反转）/ FrontSide（皮管闭合实体——无裁切
 * 无 alphaTest）。
 */
export function createCamelliaBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: CAMELLIA_OLD_STEM_COLOR, // 老灰褐（记账位——GLSL 两段分置绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.63, // 光滑端（glabrous 光滑浅纹档——nandina 0.64 光滑直句之下微差记档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 枝龄域 = 皮管 uv（u=环绕一周、v∈[6,7) 枝龄编码）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  const barkBody = level === 'low'
    ? CAM_BARK_AGE + CAM_BARK_MUL_LOW // Low：零噪声采样（两段分置保留）
    : level === 'mid'
      ? CAM_BARK_TONE + CAM_BARK_AGE + CAM_BARK_MUL_MID
      : CAM_BARK_TONE + CAM_BARK_AGE + CAM_BARK_LENT + CAM_BARK_MUL;
  const body = `${barkBody}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${CAM_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${CAM_WIND}`,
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
  material.customProgramCacheKey = () => `camellia:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：camDepthAlpha 三路域路由
 * （**v < 3.0 互生单叶卡 SDF〔档内同步：High = 全形 / Mid = 去锯齿版 / Low =
 * 椭圆版〕/ v∈[3.0, 6.0) 花卡 SIMPLE alpha / v ≥ 6.0 皮组实心**——域 + rand
 * 双守卫）+ alphaTest 0.5。**深度片元不挂噪声库**——SDF 字符串零 facVnoise
 * 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。花域横向坐标
 * 重建与表面同式同名（vTreePos = position〔depth 无风动〕/ vCardNrm = 原始
 * normal——Color/Depth 裁切语义一致）。皮组守卫：rand ≡ 0 → step(0.0001) mix
 * 实心 + v≥6.0 域守卫（platanus 恒等 attribute 实心守卫先例）。**不随 preset
 * 分叉**（两卡共享深度链——foliage 几何下花域分支 = 无害死码；Runtime 跨卡
 * 共享一份，koe「深度色无关」先例同款；Low default 花面壳卡同源消费——3a
 * 花身份 Low 保留）。风动位移不进 depth pass（静态影取舍，沿先例）；影 pass
 * 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面（卡两面皆可投影）；
 * alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createCamelliaCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（双卡种 + 皮组域路由）
  const leafSdf = level === 'low' ? CAM_LEAF_SDF_LOW : level === 'mid' ? CAM_LEAF_SDF_MID : CAM_LEAF_SDF; // 档内与表面一致（全形 / 去锯齿 / 椭圆）
  material.onBeforeCompile = (shader) => {
    // 深度 pass 无 uTime 桥接（风动不进 depth——静态影取舍，沿先例；shader.uniforms 零触碰）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 皮组实心守卫双职（与表面同名同值——SDF 单一来源前提）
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
${CAM_FLOWER_SITE}
${CAM_FLOWER_ALPHA_SIMPLE}
${CAM_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = camDepthAlpha(vUv, vLeafRand); // 三路域路由：v<3.0 单叶卡 SDF / v∈[3,6) 花卡 SIMPLE / v≥6.0 皮组实心（双守卫）`,
    );
  };
  material.customProgramCacheKey = () => `camellia:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（bark / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [枝干, 冠卡] 归 asset 入口 build） */
export interface CamelliaMaterialsBundle {
  bark: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildCamelliaMaterials(level, preset) → { bark; canopy; canopyDepth }`）。
 * (level, preset) 路由序沿家族先例 createXxx(level, preset) 形态收拢：canopy 随
 * preset 双路由（default/foliage——default = 盛花双域全配方 / foliage = 叶域
 * only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；bark 无 preset 参（枝干不随卡
 * ——两卡同渲枝干，几何级分源归 3a）；canopyDepth 不随 preset 分叉（两卡共享
 * 深度链——foliage 几何下花域分支 = 无害死码）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level 缺省
 * 'high'。
 */
export function buildCamelliaMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): CamelliaMaterialsBundle {
  return {
    bark: createCamelliaBarkMaterial(level),
    canopy: createCamelliaCanopyMaterial(level, preset),
    canopyDepth: createCamelliaCanopyDepthMaterial(level),
  };
}
