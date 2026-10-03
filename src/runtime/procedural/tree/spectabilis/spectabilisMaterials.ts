/**
 * runtime/procedural/tree/spectabilis/spectabilisMaterials —— 海棠花
 * （*Malus spectabilis* (Ait.) Borkh.〔FRPS 36:385 条目 10〕，asset_tree_spectabilis）
 * 冠卡（花簇 + 叶双域）/ 皮 / 冠卡影深度材质（T013.5 Step 3b，阔叶族第十九材质实例——
 * **花木族第五成员·苹果属首例 + 团簇卡结构第二消费者 + 花叶同放双卡第二例 + 皮第 19
 * 语言同系变体〔灰褐平滑〕**）。
 *
 * 职责：复制十八先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：replaceOnce
 * 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后追加 /
 * <color_fragment> 绝不触碰），物种配方按海棠花自己的 Reference Spec 换装——Spec
 * docs/research/spectabilis-reference.md **1.0**（任务书锚点 1.0，开工前已校验一致；
 * 生产一律以「消费摘要」区为准，花器官/叶/皮色值域下钻 §5）。
 *
 * 【与几何侧的冻结接口（主代理简报冻结，不得偏离；**偏离清单见文件尾「镜像偏离
 *   记档」——全部为简报明示的设计差异，非契约破例**）】
 *   - 三工厂签名（简报冻结）：createSpectabilisCanopyMaterial(preset, level) /
 *     createSpectabilisBarkMaterial(...) / createSpectabilisCanopyDepthMaterial(...)
 *     => MeshStandardMaterial / MeshDepthMaterial；每次调用全部 new（D17）。**双卡双
 *     路由（cerasifera 型镜像第二例——花叶同放型）**：default = 绿叶满冠长季主视觉
 *     （叶卡 only——canopy 工厂叶域 only 配方，花域分支不编译）；blossom = 花季花叶
 *     同放混布相（花簇卡 + 幼叶嫩绿混布——v 域双分支全配方）。缺省/'default'/未知
 *     id → default 配方；'blossom' → blossom 配方。
 *   - **色锚四值（简报冻结：flower 0xf4eaed / bud 0xe7abc0 / leaf 0x6aa14d / bark
 *     0x8d8a85）**：**2026-10-03 合并对账收口 = mume 型 DAG**——数值单源在本文件
 *     四常量（上方导出），asset 入口 import 组装 SPECTABILIS_PRESET_COLOR_ANCHORS
 *     （聚合导出归 asset 入口，本文件已删除中断期的临时本地聚合导出）。
 *   - **uv 契约（yedoensis/cerasifera/persica/mume 冻结契约逐字镜像）**：花簇卡
 *     uv.u = 逐卡相位（序内同值，**不得当横向空间坐标用**——011.6 缺陷根因）；横向
 *     重建走平移不变方案 A：s = dot(风前 position, normalize(cross(UP, 卡法线)))/
 *     0.23。**v 域分配冻结：花簇卡域 v∈[0.0,6.0) / 叶卡域 v∈[6.0,7.0)**——材质域
 *     阈值 6.0；叶域归一 (v−6.0)/0.97（顶边 0.03 安全边，koe 果域同款）。蕾/开瓣/
 *     萼区分 = 花簇域内 SDF 子域（hash 子域，非 v 分域）；花簇域 v 采原始域坐标平移
 *     不变场消费。**uv 帧域档位表（模块头记档——供几何侧对账）**：v∈[0,6) 花簇卡
 *     （团级 alpha + 朵级色层）/ v∈[6,7) 叶卡（归一 0.97）/ 皮组 = 圆柱 uv（u 环绕
 *     / v 累计弧长，aLeafRand ≡ 0 恒等实心）。
 *   - attribute 接线：树位 vTreePos（风前 position）/ 卡法线 vCardNrm（原始 normal
 *     attribute——花簇卡横向重建专用；**卡法线与 UP 非共线为几何侧卡姿态前提**，
 *     合并对账项②）；aSeed/aBend/aLeafRand 契约字段沿用（aSeed 恒 0 缺省路径安全；
 *     卡内 aBend 根<尖）；**树高锚 = 6.0m 写死（×0.16667——简报冻结：与几何侧
 *     heightDomain slot-0 对齐 ±2%，3c Stage 实测后偏差 >2% 归校准轮同步回调〔回调
 *     位 = SPC_WIND position.y × 0.16667 行 + 皮门控两带 SPC_BARK_TWIG 两行 +
 *     SPC_LEAF_SHADE 冠基行；摆幅 0.035 / 频率 1.22 为绝对物理量不随锚联动〕）**；
 *     冠基 2.3m 工程占位（6.0m 档 0.38 挂高段读向）。两卡同渲干皮故树高锚与 preset
 *     无关。
 *   - 深度材质同源 GLSL：SDF alpha 与表面材质共享同一 GLSL 字符串
 *     （shadow-visual-sop §1.4）；表面/深度 vTreePos/vCardNrm 同名同值接线；深度
 *     材质不随卡分叉（v 域双分支恒在——**Runtime 跨卡共享一份深度材质**，koe 先例
 *     「深度色无关跨卡共享」同款）。
 *
 * 【花簇卡 SDF——团簇卡结构第二消费者（yedoensis 团簇结构原典复制 + 参数改写，
 *   Step 1 裁定 2；限定文件内最小扩展）】
 *   结构 = **斜枝列梳 + 伞房团链 + 朵级卵形带爪五瓣场**三层平移不变 SDF（全 ALU
 *   零噪声）：
 *   ① 横向重建 spcFSpread：花簇卡 uv 无横向空间坐标（u = 逐卡相位）→ 取绝对横向量
 *      s = dot(position, 卡水平轴)/0.23（卡水平轴 = normalize(cross(UP, 卡法线))；
 *      /0.23 = 花簇卡宽域中值本地单源——簇体量大于樱簇〔0.20〕一档：花径 4–5cm 族内
 *      最大端主导簇体量 + 长梗 2–3cm，合并对账项①；±号对 |s| 结构无关）。表面/深度
 *      两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal）。
 *   ② 斜枝列梳（yedoensis yedFStrand 同型复制 + 疏松档改写）：枝列间距 0.45–0.51
 *      s 单位（vs 樱 0.34–0.40——**疏松读向之一·两档上探**；恢复轮回调一档：原
 *      0.41–0.47 下卡窗填充 0.679 越同型带上界 0.66）+ 逐卡相干倾角 ±0.22 + 折算回
 *      竖直梳帧；枝列基底 v 全域散布 + 长度 3.0–5.2（参差收边源）；细带连枝半宽
 *      0.014–0.019（花梗网络——长梗 2–3cm 略宽于樱带 0.012–0.017）。
 *   ③ 伞房团链（结构 = 伞房轴缩短近伞形——几何差异弱 vs 伞形，参数化承载）：团距
 *      0.33–0.39 沿枝（vs 樱 0.25–0.31——**疏松读向之二**，且为朵数带 4–6 归属承重
 *      不回调）、团径 0.25–0.28（**大花档簇体量·恢复轮疏松一档回调**：花径 4–5cm
 *      族内最大端主导——vs 樱 0.18–0.24 整带仍高一档；真簇视觉 9–11cm → 卡抽象
 *      ≈12–13cm billboard 放大记档〔族先例「真比例尺直绘 → 覆盖带不可达 → 绘制
 *      尺寸放大」同判〕）、94% 团位有团（缺席 = 团链断口）；各向同性比 ASP = 1/0.85
 *      进团距度量。**JS 镜像锚（调参收口值）：每团朵数中位 5 / p10 3 / p90 6——
 *      「花序近伞形，有花4-6朵」三源 Verified 的统计实现（朵存在率 92% 为朵数带
 *      优先的统计代价——疏松读向由枝列间距上探承载记档）；卡窗填充率
 *      ≈0.618（团簇卡同型带 0.48–0.66 vs yedoensis ≈0.56）**。
 *   ④ 朵级卵形带爪五瓣场（**色层——不影响 alpha**，yedoensis 同判：朵级真实裁切
 *      破影 pass 亚像素稳定 + 拉低 M25 花覆盖〔初值 0.50–0.70 → 重标 0.75–0.90〕）：朵格 0.170 ≈ 花径
 *      4–5cm/卡宽 0.23 下沿（格即朵距）；格中心链场门控（团内朵存在）+ 92% 格有朵
 *      （8% 留白——疏松孔隙）；**五瓣免 atan 复数幂 z⁵→cos5θ**（族内共用第五例）
 *      + **瓣形场改写点 = 卵形带爪**（vs 先例倒卵圆瓣——mume/yedoensis「倒卵形」）：
 *      瓣缘半径场 r(θ) = Rb·(0.47 + 0.40·P^0.60)——**谷 0.47 族内最深（瓣基窄爪
 *      读向——FRPS「花瓣卵形……基部有短爪」Verified）+ pow0.60 瓣端圆**（卵形最宽
 *      偏上 + 先端圆钝）；朵半径 0.082–0.096（花径 4–5cm 直读）。
 *   ⑤ **蕾粉→开白双色时相强化**（族内独有蕾-花强对比——Spec §5.1 三源 + 照片双问）：
 *      蕾子域 hash < budFrac → 蕾盘（0.032–0.044 实盘）整域**绝对混合蕾深粉**
 *      SPECTABILIS_FLOWER_BUD_COLOR #e7abc0（R−G = 60 族内最深蕾端——vs mume 56 /
 *      yedoensis 复合 ≈30）；budFrac = 0.20 + 0.12·冠面带场 → 0.20–0.32；开白基色
 *      #f4eaed（R−G = 10——白系近白端第二点：yedoensis 8 → spectabilis 10 → mume
 *      17 → cerasifera 20 → persica 36；**蕾-花 R−G 对比 Δ50 vs mume Δ39——强化
 *      读向数值锚**）；逐朵白-极淡粉谱位乘子（谱位不越粉晕端）。
 *   ⑥ 蕊盘黄 20–25 瓣半长（yedoensis 蕊盘先例复用——FRPS「雄蕊20-25，花丝长短不
 *      等，长约花瓣之半」Verified → 外露可见）：开朵中心黄盘 d∈[0.016,0.038] ×
 *      (1.00,0.88,0.46)·0.80。
 *   ⑦ **萼宿存弱表达域**（苹果属身份点——vs 桃梅萼脱落四先例；FRPS「萼片三角卵形
 *      ……persistent」+ FOC「2–4 mm」Verified，**萼色 Unknown 绿萼工程档**；mume 亚
 *      像素纪律：SDF 域存在性进材质测试锁定，可见性不承诺——0.0x% 像素预期不构成
 *      缺陷判据）：开朵瓣间谷心环带（d∈[0.040,0.115] × 谷权重——三角卵形 2–4mm
 *      工程档）+ 蕾下半盘（萼片包裹蕾基读向），绿萼 ×(0.55,0.82,0.52)·0.45；
 *      **Mid/Low/depth 随档去**（近景子域）。
 *   ⑧ 花梗淡绿细位（Spec 照片 B「花梗细淡绿」单证弱读 + FRPS「花梗长2-3厘米，被柔
 *      毛」长度承重）：细带连枝域 ×(0.44,0.58,0.40)·0.55（vs yedoensis 花梗暗红——
 *      苹果属绿梗分化记档）。
 *
 * 【叶 SDF——椭圆-长椭圆紧贴细锯齿单级细载波（default 满冠主卡 + blossom 幼叶共用
 *   域——两卡逐字同源，无 preset 键控红端〔Spec 新叶红褐否定性结论——零记载 + 照片
 *   三读纯绿，cerasifera 键控先例不引入〕）】
 *   - 包络：椭圆↔长椭圆逐叶变奏（FRPS「椭圆形至长椭圆形」Verified——指数 0.92–
 *     1.06 逐叶 rand，峰 v 0.47–0.52 中带；**长宽比 2.3–2.6:1 归几何侧**，SDF 只管
 *     包络）+ 变指数收口 mix(0.80→1.14)（基部宽楔形-近圆形 0.80——介于 mume 宽楔-
 *     圆 0.79 / cerasifera 楔-近圆 0.82 / 先端短渐尖-圆钝 1.14——弱于 cerasifera
 *     急尖 1.18 一档，FRPS「先端短渐尖或圆钝」双端中带）。
 *   - **紧贴细锯齿单级细载波**（FRPS「边缘有紧贴细锯齿，有时部分近于全缘」＝ FOC
 *     "adpressed serrulate"＝ Bean's "small adpressed teeth" 三源）：载波 2π·11 =
 *     69.12（**11 齿/侧——族内最密档**：vs mume 8 / cerasifera 7.5 / yedoensis 主
 *     齿 9 / zelkova 10；「细密」直读 + zelkova 62.83 载波不撞号）pow **1.8 钝细**
 *     （贴伏齿不尖锐——vs mume 小锐 2.4 / zelkova 尖头 2.6；「紧贴贴伏」读向）+
 *     **峰幅 0.012 = 坡宽 30%（全族最小幅**——vs mume 0.016「小」档再收一档：细弱
 *     齿 +「有时部分近于全缘」弱端记档）；齿布全缘端部渐隐（族同型 gate）。**vs
 *     yedoensis 重锯齿两级（56.55/131.9）不串种**。
 *   - Mid = **齿带版**（族判例镜像：中距 11 齿/侧细齿亚像素化 → 粗齿带剪影保锯齿
 *      身份——载波 28.27〔4.5 齿/侧〕pow 2.0 峰幅 0.018）；Low = SDF_LOW 去载波
 *      （包络逐字同源——去细节不改形）。
 *   - 绿叶两面色差弱档（FRPS「幼时两面疏生短柔毛，后脱落」成叶近无毛 → 弱档）：
 *      背面 ×(1.04,1.06,1.02) + 两面糙度差 +0.04；**无叶柄腺点**（Spec「无腺体记
 *      载——vs mume/persica 叶柄腺点苹果属无腺位点分化」——腺点层整段不进，测试
 *      锁定 absence）。
 *   - 背光透射（普通薄叶中带——无 translucent 证据不取上带，工程设定标注）：透射
 *      峰值 **0.325**（家族值域链：朴 0.30 < mume 0.31 < 栾 0.32 < **spectabilis
 *      = 国槐/碧桃 0.325** < 东京樱花 = 乌桕 0.33 < 银杏 = 紫叶李 0.34——中带）+
 *      透射色 (0.58,0.89,0.38) 绿黄；花域弱透射 0.14 暖白（大花白瓣厚——族内最低
 *      一档，vs mume 0.15 再收）。
 *   - 脉型（High，中距档弱表达；侧脉对数 Spec 无载——载波 43.98 ≈ 2π·7 工程设定
 *      弱层，不立对数锚）：中脉亮带 0.36 + 侧脉 0.22；脉淡绿亮读向 ×(1.42,1.20,
 *      1.06)。roughness 0.64（叶质未载——家族 0.62–0.72 中带，嫩绿叶微泽端记档）。
 *   - 叶色锚 #6aa14d 嫩绿带（Spec 成叶色文字缺口——中绿工程档 + 照片 bright green
 *      读向佐证；亮度链 国槐 #568a3e < 碧桃 #5f9247 < mume #649a4c < **spectabilis**
 *      < 东京樱花 #6fa24a < 银杏 #8ab45d——mume 与东京樱花之间的嫩绿中上带；幼叶
 *      与成叶共用色域无键控）。
 *
 * 【皮 = 第 19 语言同系变体（灰褐平滑——Step 1 裁定 7：三志书零树皮句弱证据不立
 *   第 20 新语言号，第 19 平滑机制同型复制 + 基色灰褐端去绿偏；【工程设定无现实
 *   基准】标注）】
 *   - **零皮孔横纹语**（第 19 语言机制同型：第 18 系横纹皮孔带场整段不进——三志书
 *     零皮孔/lenticel 记载〔文字缺口——照片弱读灰-灰褐较光滑不承重〕；High 档皮面
 *     = 平滑主态 + 单色调微变 ±4%）。
 *   - **基色灰褐 #8d8a85**（照片弱读「灰-暗灰褐、较光滑」工程定档——R−G = 3 微暖
 *     灰〔**去绿偏**：vs mume #8a8f83 G−R = +5 谱系唯一绿偏——同系变体反向偏移〕；
 *     亮度链 yedoensis #88867f 134 < **spectabilis 138** < mume #8a8f83 140——第 19
 *     带内中间位）。
 *   - **平滑主态光泽档**：roughness **0.63**（mume 第 19 平滑机制同型同值——平滑
 *     主态读向；光泽词锚在小枝端非干皮，工程设定记档）。
 *   - **小枝老时红褐-紫褐两档**（三源 Verified 近景身份点——FRPS「小枝粗壮……老时
 *     红褐色或紫褐色，无毛」＝ FOC "branchlets ageing reddish or purplish brown"＝
 *     Bean's 三源同构；**vs mume 小枝光泽绿读向对照——苹果属 vs 李属小枝色分化**）：
 *     中高位小枝红褐 ×(1.20,0.84,0.80)·0.50（「老时红褐色」主锚）+ 末梢紫褐
 *     ×(1.10,0.85,0.95)·0.40（「紫褐色」端 + 冬芽紫褐邻系）+ **降糙 −0.10 光泽档**
 *     （「无毛」老枝光滑直译）；高度带门控 2.8/4.2 + 4.2/5.6（6.0m 写死锚联动——
 *     3c 实测同步轮回调位，模块头记档）。
 *   - **老化路径无记载不进**（三志书零老化句——纵裂/剥落/沟洼均不编造）；苔藓/
 *     地衣不做；微起伏归几何层（barkRelief profile 承载）。
 *
 * 【风动两层 + 花叶双档（uv.y 域路由——卡种差异化记档）】
 *   整树缓摆 ~0.19Hz / 顶部 ~3.5cm（aSeed 相位，hash 常数 107.213/85.933 与十八先
 *   例相位流去相关）+ 卡级快颤**两档**（uv.y ≥ 6.0 域开关）：**花簇卡 = 快颤档 +
 *   长梗斜展摆幅放大档**（21–31 rad/s ≈ 3.3–4.9Hz × ≤5.5mm——**梗 2–3cm 工程定档：
 *   摆幅 > 贴节系先例〔mume 2mm / persica 3mm〕、< 悬垂串档〔koe 11mm〕；vs
 *   yedoensis 4.5mm / cerasifera 4mm 同带略放**）/ 叶卡 = 中频中幅常档（14–20
 *   rad/s × ≤5mm）；aBend 权重（卡根≈0 尖大）。**树高锚 6.0m 写死（×0.16667——
 *   简报冻结：与几何侧 heightDomain 对齐 ±2%；3c 实测后偏差 >2% 归校准轮同步回调；
 *   摆幅 0.035 / 频率 1.22 为绝对物理量不随锚联动）**。风动三档两卡同源不动（档间/
 *   卡间风相位一致 = 身份一致）。
 *
 * 【分档记档（3 工厂；canopy 键维度 = level × preset，bark/depth = level）】
 *   - canopy blossom：花域 High = 团簇 alpha（梳 + 团链）+ 朵级卵形带爪五瓣色层 +
 *     蕊盘黄 + 萼宿存绿子域 + 蕾深粉绝对混合 + 花梗淡绿；Mid/Low = 花域 SIMPLE
 *     （团级 alpha + 团级色统计——中距身份 = 白团 + 深粉蕾点 + 谱位；萼/蕊近景子域
 *     随档去）；叶域三档 = High 全形（紧贴细锯齿 + 脉 + 叶团）/ Mid 齿带版 + 去叶脉
 *     /叶团（透射 High/Mid 保留——逆光绿晕中距读向）/ Low SDF_LOW + 去透射 + 片元
 *     零噪声。
 *   - canopy default：叶域 only（**花域分支不编译**，program 更瘦；叶域 GLSL 与
 *     blossom 逐字同源——叶身份跨卡恒定〔无 preset 键控红端——两卡同色域〕）。
 *   - bark：High/Mid = 色调微变 + 小枝红褐/紫褐两档（+High 干基暗化；**无纹带段
 *     ——第 19 语言零皮孔**）；Low = 色调均值化 + 小枝红褐档（远距剪影项），1×→0×
 *     噪声。
 *   - depth：leaf SDF 档内同步（Mid = SDF_MID 齿带版 / Low = SDF_LOW）+ 花域
 *     SIMPLE 版三档同体 + 干皮实心守卫（aLeafRand ≡ 0 → step(0.0001) mix，
 *     platanus 先例）；**不随卡分叉**（v 域双分支恒在——Runtime 跨卡共享一份）。
 *   - customProgramCacheKey：'spectabilis:canopy'[:level][:blossom] /
 *     'spectabilis:bark'[:level] / 'spectabilis:canopy-depth'[:level]（12 键全异；
 *     spectabilis 前缀不与十八先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy blossom High 片元（域互斥取最重）：叶路径 = 1× vnoise（叶团）3× + 紧贴
 *     细锯齿 SDF ≈2× + 脉 ≈1.5× + 透射/两面/hue ≈2× ≈ **8.5×**；花路径 = 团簇场
 *     ×2（片段 + 朵格中心）≈ 3× + 朵级五瓣场（复数幂单套 + hash）≈ 3× + 色合成
 *     （萼/蕊/蕾/谱位/花梗五层）≈ 1.5× ≈ **7.5×** → **8.5×**（取叶路径——与
 *     yedoensis/mume 同量级）；Mid ≈ 5.5× / Low ≈ 3×；
 *   - bark High/Mid 片元 = 1× vnoise + 色调/门控 ALU ≈ 1× ≈ **4×** / Low ≈ 1×
 *     （**无纹带格 hash——第 19 语言皮面最瘦档与 mume 同型**）；
 *   - 深度片元 = 团簇场 SIMPLE + 叶 SDF 纯 ALU ≈ **5×**，**零噪声采样**（SDF/花簇
 *     字符串零 facVnoise——保护性约束，引入即深度编译暴雷）；
 *   - 顶点 = 两次 sin + 一次法线乘（uv.y 域开关 mix），无循环。
 *
 * 【镜像偏离记档（vs yedoensis 团簇复制源 + cerasifera 取档镜像——简报明示项，
 *   非契约破例）】
 *   ① **双卡角色 cerasifera 型镜像第二例**（default = 叶域 only 绿叶满冠长季主视觉
 *      / blossom = v 域全域花叶同放混布——花叶同放型〔cerasifera 型〕第二例；vs
 *      yedoensis/mume/persica 先花后叶型 default 全域镜像翻转）；缺省路由 =
 *      default。
 *   ② **色锚所有权已收口（mume 型 DAG）**：数值单源在本文件四常量，聚合导出
 *      SPECTABILIS_PRESET_COLOR_ANCHORS 归 3a asset 入口 import 组装（2026-10-03
 *      合并对账主代理裁定；中断期「临时本地单源」解除）。
 *   ③ **冻结接口派生数已收口**（卡宽中值 /0.23 = 3a 探针回调终值卡宽域 0.20–0.26
 *      中值〔合并对账 2026-10-03 主代理裁定——简报原值 0.24 为并行隔离未随 3a 回调
 *      同步〕+ ASP 1/0.85 家族冻结比——profile 已落地且与 geometry/asset 入口注释
 *      三处自洽；对账项①解除）。
 *   ④ 花簇 SDF = yedoensis 团簇结构复制 + 参数改写（枝列间距/团距疏松两档上探 +
 *      团径大花档 + **朵级卵形带爪瓣形场**〔谷 0.47 族内最深 + pow0.60 瓣端圆——vs
 *      先例倒卵圆瓣〕+ 蕾深粉绝对混合强化 + 萼宿存绿子域〔新色通道〕+ 花梗淡绿
 *      〔vs yedoensis 暗红〕五改写点）。
 *   ⑤ 树高锚 6.0m 写死（×0.16667——简报冻结非预定值）+ 皮门控两带 2.8/4.2、
 *      4.2/5.6 + 冠基 2.3m = 工程占位（3c Stage 实测同步轮回调位记档）。
 *
 * 【契约缺口候选（归 013 族级收口；本文件零公共抽象扩展）】
 *   ① 团簇朵数 4–6 的统计近似（GLSL 真值归属 med 5 / p10 3 / p90 6——朵存在率
 *      92% 为朵数带 Verified 优先的统计代价；疏松读向由枝列间距/团距两档上探承载
 *      记档；yedoensis 朵格统计同型缺口）；
 *   ② 朵级真实 alpha 裁切不做（影 pass 亚像素稳定 + M25 花覆盖〔重标带 0.75–0.90〕保护
 *      ——瓣形以色层表达，yedoensis 同判记档取舍）；
 *   ③ **色锚四值 DAG 已收口**（2026-10-03 合并对账主代理裁定 = mume 型：数值单源
 *      在本文件四常量、SPECTABILIS_PRESET_COLOR_ANCHORS 聚合导出在 asset 入口
 *      import 组装——中断期「临时本地单源」对账项解除，非缺口候选）；
 *   ④ 树高锚 6.0m 写死 + 冠基 2.3m 工程占位（3c Stage 实测同步轮回调——简报 ±2%
 *      对齐目标；yedoensis 已收口对照 = 0.1080 实测锚）；
 *   ⑤ 花簇卡 v 域满铺假设（卡 v 跨度 ≈1 域单位——平移不变场对任意窗口稳健；若 3a
 *      采非 1 单位跨度需密度对账——合并对账项①）；
 *   ⑥ 卡法线与 UP 非共线前提（近水平法线卡横向重建退化——3a 卡姿态契约项，合并
 *      对账项②）；
 *   ⑦ 萼宿存/蕊半长/蕾端深粉三弱表达位亚像素预期（mume 纪律沿用——SDF 域存在性
 *      归材质测试锁定，可见性不承诺）。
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
 *   双卡两行）归 3c 接线，meta swatch 归 3a——两者消费 SPECTABILIS_PRESET_COLOR_
 *   ANCHORS（三处同源锚点，合并对账用）。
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
  if (!source.includes(target)) throw new Error(`spectabilis 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（本地单源——几何侧 spectabilisShapeProfile 并行交付未落地；合并对账项①）──

/**
 * 花簇卡宽域中值（横向归一分母）：cardWidth 域中值 = **0.23**（= 3a 探针回调终值
 * 卡宽域 0.20–0.26 中值——合并对账 2026-10-03 主代理裁定；首版简报值 0.24 为并行
 * 隔离未随 3a 回调同步；簇体量大于樱簇〔yedoensis 0.20〕一档——花径 4–5cm 族内
 * 最大端 + 长梗 2–3cm 主导）。
 */
const SPC_CARD_W_MID = 0.23;
/** 卡各向同性比（t 单位/s 单位物理换算）：卡长/卡宽 = 1/cardWidthLengthRatio = 1/0.85
 *  （家族冻结比——cerasifera/persica/yedoensis/mume 四先例一致；合并对账项①） */
const SPC_CARD_ASP = 1 / 0.85;

// ── 色锚四值（简报冻结——数值单源在本文件；2026-10-03 合并对账收口 = mume 型 DAG：
//    聚合导出 SPECTABILIS_PRESET_COLOR_ANCHORS 归 asset 入口 import 本四常量组装，
//    本文件不再聚合导出——中断期「临时本地单源」对账项解除）────────────────────────

/** 花期卡基色：开白 #f4eaed（R−G = 10——白系近白端第二点：yedoensis 8 → spectabilis 10 → mume 17 → cerasifera 20 → persica 36；白主调极淡粉晕端） */
export const SPECTABILIS_FLOWER_CARD_COLOR = 0xf4eaed;
/** 蕾深粉端 #e7abc0（R−G = 60 族内最深蕾端 / 亮度 191.3 低于基色 237.3——蕾粉→开白双色时相强化端） */
export const SPECTABILIS_FLOWER_BUD_COLOR = 0xe7abc0;
/** 叶卡基色：嫩绿带 #6aa14d（Spec 成叶色文字缺口中绿工程档 + 照片 bright green 读向——亮度链 mume #649a4c < spectabilis < 东京樱花 #6fa24a；幼叶/成叶共用色域无键控） */
export const SPECTABILIS_LEAF_CARD_COLOR = 0x6aa14d;
/** 皮基色：灰褐 #8d8a85（R−G = 3 微暖灰去绿偏〔vs mume G−R = +5〕/ 亮度 138——第 19 带内 yedoensis 134 与 mume 140 之间；照片弱读灰褐较光滑工程定档） */
export const SPECTABILIS_BARK_COLOR = 0x8d8a85;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const flowerLinear = new THREE.Color(SPECTABILIS_FLOWER_CARD_COLOR);
const budLinear = new THREE.Color(SPECTABILIS_FLOWER_BUD_COLOR);
const leafLinear = new THREE.Color(SPECTABILIS_LEAF_CARD_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整树缓摆（aSeed 个体相位）+ 卡级快颤两档（uv.y 域路由——花簇卡
 * 快颤 + 长梗斜展摆幅放大档 / 叶卡中频中幅常档）。公式方法沿先例验收配方；数值记
 * 档：hash 常数 107.213/85.933（与十八先例相位流去相关）+ 树高锚 **6.0m 写死**
 * （×0.16667——简报冻结：与几何侧 heightDomain slot-0 对齐 ±2%；**同步轮纪律记档
 * 位：3c Stage 实测后偏差 >2% 归校准轮同步回调**；摆幅 0.035 / 频率 1.22 为绝对
 * 物理量不随锚联动）。
 */
const SPC_WIND = /* glsl */ `
// spectabilis wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float spcWindPhase = fract(sin(aSeed * 107.213 + 6.4) * 43758.5453);
float spcWindH = clamp(position.y * 0.16667, 0.0, 1.0); // /6.0m 写死锚（简报冻结——与几何侧 heightDomain 对齐 ±2%；3c 实测偏差 >2% 归校准轮同步回调，模块头记档）
float spcSway = spcWindH * spcWindH * 0.035 * sin(uTime * 1.22 + spcWindPhase * 6.28318 + spcWindH * 1.4); // 摆幅 0.035 / 频率 1.22（6.0m 档——绝对物理量不随锚联动）
// 卡级快颤两档（uv.y 域路由——冻结 v 契约消费）：花簇卡快颤 + 长梗斜展摆幅放大档（21–31 rad/s × ≤5.5mm——梗 2–3cm：> 贴节系 mume 2mm/persica 3mm、< 悬垂串 koe 11mm）/ 叶卡中频中幅常档（14–20 × ≤5mm）
float spcCardTier = step(6.0, uv.y); // 0 = 花簇卡 / 1 = 叶卡
float spcFlutterPhase = fract(sin((aSeed + aLeafRand) * 85.933 + 8.8) * 43758.5453);
float spcFlutterAmp = mix(0.0055, 0.005, spcCardTier);
float spcFlutterW = mix(21.0 + 10.0 * spcFlutterPhase, 14.0 + 6.0 * spcFlutterPhase, spcCardTier);
float spcFlutter = aBend * spcFlutterAmp * sin(uTime * spcFlutterW + spcFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (spcSway + spcFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(spcSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * spcFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const SPC_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────────

/**
 * 海棠花单叶覆盖率（叶卡 uv：u 横 0–1 空间坐标 / v 域 [6,7) 归一 0 基 → 1 先端；
 * 长宽比 2.3–2.6:1 归几何侧，SDF 只管包络）：椭圆↔长椭圆逐叶变奏包络（峰 v
 * 0.47–0.52 中带）+ 基部宽楔-近圆形→先端短渐尖-圆钝收口 + **紧贴细锯齿单级细载波**
 * （11 齿/侧族内最密 pow1.8 钝细 + 峰幅 0.012 全族最小幅——「紧贴细锯齿，有时部分
 * 近于全缘」三源直读）；**零 facVnoise 引用是深度材质不挂噪声库的前提（引入即
 * 深度编译暴雷——保护性约束）**；返回近似符号距离的覆盖率坡（edge/0.04——单叶卡
 * 家族坡宽口径）。
 */
const SPC_LEAF_SDF = /* glsl */ `
float spcLeafAlpha(vec2 spcLUv, float spcLRand) {
  vec2 spcLP = vec2(spcLUv.x - 0.5, spcLUv.y);
  float spcLPow = mix(0.92, 1.06, fract(spcLRand * 3.617 + 0.35)); // 椭圆↔长椭圆逐叶变奏（峰 v 0.47–0.52 中带——FRPS「椭圆形至长椭圆形」Verified）
  float spcLEnvSin = sin(3.14159 * pow(clamp(spcLP.y, 0.001, 0.999), spcLPow));
  float spcLEnv = 0.5 * pow(spcLEnvSin, mix(0.80, 1.14, smoothstep(0.30, 0.94, spcLP.y))); // 基部宽楔-近圆 0.80 → 先端短渐尖-圆钝 1.14（弱于 cerasifera 急尖 1.18 一档——FRPS「先端短渐尖或圆钝」双端中带）
  // 紧贴细锯齿单级细载波（FRPS「紧贴细锯齿」＝ FOC adpressed serrulate＝ Bean's small adpressed teeth 三源）：11 齿/侧族内最密 pow1.8 钝细（贴伏不尖锐——vs mume 小锐 2.4）+ 峰幅 0.012 全族最小（「有时部分近于全缘」弱端）
  float spcLTooth = pow(0.5 + 0.5 * cos(spcLP.y * 69.12 - spcLRand * 6.28), 1.8);
  float spcLGate = smoothstep(0.02, 0.10, spcLP.y) * (1.0 - smoothstep(0.88, 0.96, spcLP.y)); // 齿布全缘端部渐隐
  float spcLSerr = (spcLTooth - 0.5) * 0.024 * spcLGate; // 峰幅 0.012 = 坡宽 30%（全族最小幅——细弱贴伏齿）
  float spcLEdge = spcLEnv + spcLSerr - abs(spcLP.x);
  return clamp(spcLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Mid 档叶形覆盖率（SDF 单一来源第二变体——**齿带版**，族判例镜像：中距 11 齿/侧
 * 细齿在观距亚像素化 + alphaToCoverage 半透明边 → 碎点/纱窗风险——中距身份 =
 * 粗齿带剪影〔4.5 齿/侧〕保锯齿辨识）；与 High/Low 并列同函数名同签名，深度材质
 * 按档取用。包络/收口/变奏三项与 High 逐字同源。零 facVnoise（深度同源前提）。
 */
const SPC_LEAF_SDF_MID = /* glsl */ `
float spcLeafAlpha(vec2 spcLUv, float spcLRand) {
  vec2 spcLP = vec2(spcLUv.x - 0.5, spcLUv.y);
  float spcLPow = mix(0.92, 1.06, fract(spcLRand * 3.617 + 0.35)); // （与 High 逐字同源）
  float spcLEnvSin = sin(3.14159 * pow(clamp(spcLP.y, 0.001, 0.999), spcLPow));
  float spcLEnv = 0.5 * pow(spcLEnvSin, mix(0.80, 1.14, smoothstep(0.30, 0.94, spcLP.y)));
  // 齿带版（Mid）：4.5 齿/侧粗带 pow2.0（峰幅 0.018）——中距细齿亚像素 → 粗带剪影
  float spcLTooth = pow(0.5 + 0.5 * cos(spcLP.y * 28.27 - spcLRand * 6.28), 2.0);
  float spcLGate = smoothstep(0.02, 0.10, spcLP.y) * (1.0 - smoothstep(0.88, 0.96, spcLP.y));
  float spcLSerr = (spcLTooth - 0.5) * 0.036 * spcLGate; // 峰幅 0.018 = 坡宽 45%（粗带档）
  float spcLEdge = spcLEnv + spcLSerr - abs(spcLP.x);
  return clamp(spcLEdge / 0.04 + 0.5, 0.0, 1.0);
}
`;

/**
 * Low 档叶形覆盖率（SDF 单一来源分档——与 High 版同函数名同签名，深度材质按档取
 * 用）：包络 + 变奏即可——去齿载波（**锯齿细化**：远距齿不可辨 Spec §7 牺牲顺序
 * 首位；片元零噪声先天成立）。包络/收口/变奏三项与 High 逐字同源（档间叶形身份
 * 一致的去细节不改形原则）。
 */
const SPC_LEAF_SDF_LOW = /* glsl */ `
float spcLeafAlpha(vec2 spcLUv, float spcLRand) {
  vec2 spcLP = vec2(spcLUv.x - 0.5, spcLUv.y);
  float spcLPow = mix(0.92, 1.06, fract(spcLRand * 3.617 + 0.35)); // （与 High 逐字同源）
  float spcLEnvSin = sin(3.14159 * pow(clamp(spcLP.y, 0.001, 0.999), spcLPow));
  float spcLEnv = 0.5 * pow(spcLEnvSin, mix(0.80, 1.14, smoothstep(0.30, 0.94, spcLP.y)));
  float spcLEdge = spcLEnv - abs(spcLP.x); // 去齿载波（spcLRand 保留双参签名沿家族契约、Low 不用）
  return clamp(spcLEdge / 0.04 + 0.5, 0.0, 1.0); // 坡宽与 High 同步（档间 AA 边一致）
}
`;

// ── 花簇卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）──────────────────────

/**
 * 花簇卡结构核心（方案 A 平移不变——yedoensis 团簇结构原典复制 + 伞房参数改写）：
 * spcFSpread = 横向坐标重建；spcFStrand = 斜枝列梳 + 伞房团链（单返回 packed vec4
 * = (合成 edge, 距枝轴 l, 距团心 lv, 枝列活动 act)——单返回零 out 参，X4000 规避
 * 纪律）；**零 facVnoise**（inline sin-hash ALU——深度同源红线）。v 采原始域坐标
 * （平移不变场——卡内任意 v 窗口统计等价，对几何卡 v 基位稳健）。
 */
const SPC_FLOWER_STRAND = /* glsl */ `
// 横向坐标重建（方案 A）：花簇卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/卡宽中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关）。表面/深度两材质
// 同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float spcFSpread(vec3 spcFWPos, vec3 spcFWNrm) {
  return dot(spcFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), spcFWNrm))) / ${fmt(SPC_CARD_W_MID)};
}
// 斜枝列梳 + 伞房团链（yedoensis yedFStrand 团簇结构第二消费者——伞房近伞形参数改写：
// 枝列间距 0.45–0.51 / 团距 0.33–0.39 疏松上探 + 团径 0.25–0.28 大花档 / 94% 团位有团）
vec4 spcFStrand(float spcFS, float spcFT, float spcFPh) {
  float spcFSig = 0.45 + 0.06 * fract(spcFPh * 9.1 + 0.27); // 枝列间距（疏松读向之一——vs 樱 0.34–0.40 两档上探；恢复轮回调：0.41–0.47 卡窗填充 0.679 越同型带上界 0.66，疏松一档后实测 ≈0.618）
  float spcFLean = (fract(spcFPh * 4.3 + 0.19) - 0.5) * 0.44; // 逐卡相干倾角 ±0.22（分枝斜展读向；间距/倾角/错位三相位去相关）
  float spcFU = spcFS - spcFPh * 0.57 - spcFLean * spcFT; // 沿倾角折算回竖直梳帧
  float spcFTc = spcFU / spcFSig;
  float spcFK = floor(spcFTc + 0.5);
  float spcFL = (spcFTc - spcFK) * spcFSig; // 距最近枝轴有符号距离
  float spcFH = fract(sin(spcFK * 297.3 + 19.7 + spcFPh * 9.1) * 43758.5453); // 逐枝 hash（u 相位通道）
  float spcFLen = 3.0 + 2.2 * fract(spcFH * 5.17); // 枝列长度 3.0–5.2（参差收边源）
  float spcFV0 = fract(spcFH * 3.13) * (6.0 - spcFLen); // 枝列基底全域散布（域内均匀覆盖——任意卡窗统计等价）
  float spcFTv = spcFT - spcFV0;
  float spcFAct = smoothstep(0.0, 0.05, spcFTv) * smoothstep(0.0, 0.05, spcFLen - spcFTv);
  float spcFRb = mix(-1.0, 0.014 + 0.005 * fract(spcFH * 7.17) - abs(spcFL), spcFAct); // 细带连枝（半宽 0.014–0.019——花梗网络，长梗 2–3cm 略宽于樱带）
  float spcFBsp = 0.33 + 0.06 * fract(spcFH * 9.07); // 团距（疏松读向之二——vs 樱 0.25–0.31 两档上探）
  float spcFBt = spcFTv / spcFBsp;
  float spcFKb = floor(spcFBt + 0.5);
  float spcFLv = (spcFBt - spcFKb) * spcFBsp; // 距最近团心（沿枝）
  float spcFHb = fract(sin((spcFK * 7.0 + spcFKb) * 297.3 + 19.7 + spcFPh * 9.1) * 43758.5453); // 逐团 hash
  float spcFRt = 0.25 + 0.03 * fract(spcFHb * 5.17); // 团径 0.25–0.28（大花档簇体量·恢复轮疏松一档回调——vs 樱 0.18–0.24 整带仍高一档；花径 4–5cm 族内最大端主导，真簇视觉 9–11cm → 卡抽象 ≈12–13cm billboard 放大记档〔原 0.28–0.31 → 卡抽象 13–15cm 填充过密〕）
  float spcFPresent = step(0.06, fract(spcFHb * 7.1)); // 94% 团位有团（缺席 = 团链断口——枝间团间真实裁穿）
  float spcFBlob = mix(-1.0, spcFRt - length(vec2(spcFL, spcFLv * ${fmt(SPC_CARD_ASP)})), spcFAct * spcFPresent); // 各向同性比 ASP = 1/0.85 冻结接口
  return vec4(max(spcFRb, spcFBlob), spcFL, spcFLv, spcFAct);
}
`;

/**
 * 花簇覆盖率（High 全形）：alpha = 梳 + 团（单一来源核心 spcFStrand——**团级
 * alpha**）；朵级卵形带爪五瓣场为**色层**（cen 蕊盘 / bud 蕾罩 / var 逐朵白-极淡
 * 粉谱位 / tint 瓣谷微暗 / sep 萼宿存绿——不影响 alpha：朵级真实裁切破影 pass
 * 亚像素稳定 + 拉低 M25 花覆盖，yedoensis 同判）。五瓣极坐标免 atan（复数幂 z⁵
 * 实部/|z|⁵ = cos5θ）；**瓣形改写点 = 卵形带爪**（谷 0.47 族内最深——瓣基窄爪
 * 「基部有短爪」Verified + pow0.60 瓣端圆——「瓣端圆、卵形最宽偏上」vs 先例倒卵
 * 圆瓣）。out 参五通道无条件覆写（X4000 口径——深度调用以哑元接收）。零
 * facVnoise（深度同源红线）。
 */
const SPC_FLOWER_ALPHA = /* glsl */ `
float spcFlowerAlpha(vec2 spcFUv, float spcFS, float spcFBudFrac, out float spcFCen, out float spcFBud, out float spcFVar, out float spcFTint, out float spcFSep) {
  spcFCen = 0.0; spcFBud = 0.0; spcFVar = 0.0; spcFTint = 1.0; spcFSep = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性白）
  float spcFT = spcFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float spcFPh = spcFUv.x; // 逐卡相位（几何冻结契约）
  vec4 spcFCh = spcFStrand(spcFS, spcFT, spcFPh);
  // 朵级格（色层）：格距 0.170 ≈ 花径 4–5cm/卡宽 0.23 下沿（格即朵距——族内最大花直读）；格中心链场门控（团内朵存在）+ 92% 格有朵（8% 留白——疏松孔隙）
  float spcFBs = 0.170;
  float spcFBx = floor(spcFS / spcFBs + 0.5) * spcFBs;
  float spcFBy = floor(spcFT / spcFBs + 0.5) * spcFBs;
  vec4 spcFChc = spcFStrand(spcFBx, spcFBy, spcFPh);
  vec2 spcFBp = vec2(spcFS - spcFBx, (spcFT - spcFBy) * ${fmt(SPC_CARD_ASP)}); // 朵内坐标（各向同性折算）
  float spcFD = length(spcFBp);
  float spcFBh = fract(sin((spcFBx * 127.1 + spcFBy * 311.7) + spcFPh * 9.1) * 43758.5453); // 逐朵 hash（u 相位变奏——每卡花簇排布差异）
  float spcFIn = step(0.0, spcFChc.x) * step(0.08, fract(spcFBh * 3.17)); // 团内且 ~92% 格有朵（瓣间留白——朵数带 4–6 Verified 优先的统计存在率）
  float spcFBudOn = step(fract(spcFBh * 5.31), spcFBudFrac); // 蕾子域（冠面粉晕带驱动蕾比——SDF 子域非 v 分域）
  // 单瓣 5 枚卵形带爪朵形（免 atan 复数幂 z⁵→cos5θ——族内共用第五例）：瓣端圆 pow0.60 + 基部收爪谷 0.47（族内最深——「花瓣卵形……基部有短爪」FRPS Verified；vs 先例倒卵圆瓣谷 0.52–0.55）
  float spcFRot = fract(spcFBh * 7.91) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float spcFCR = cos(spcFRot);
  float spcFSR = sin(spcFRot);
  vec2 spcFZ = vec2(spcFBp.x * spcFCR + spcFBp.y * spcFSR, spcFBp.y * spcFCR - spcFBp.x * spcFSR); // 朵内旋转
  vec2 spcFZ2 = vec2(spcFZ.x * spcFZ.x - spcFZ.y * spcFZ.y, 2.0 * spcFZ.x * spcFZ.y);
  vec2 spcFZ4 = vec2(spcFZ2.x * spcFZ2.x - spcFZ2.y * spcFZ2.y, 2.0 * spcFZ2.x * spcFZ2.y);
  float spcFRe5 = spcFZ4.x * spcFZ.x - spcFZ4.y * spcFZ.y; // Re(z⁵)
  float spcFR2 = max(dot(spcFBp, spcFBp), 0.000001);
  float spcFC5 = spcFRe5 / (spcFR2 * spcFR2 * sqrt(spcFR2)); // cos5θ（五瓣角载波——朵心 0 除守卫）
  float spcFPet = 0.5 + 0.5 * spcFC5; // 五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  float spcFRb = 0.082 + 0.014 * fract(spcFBh * 7.13); // 朵半径 0.082–0.096（花径 4–5cm/卡宽 0.23 直读）
  float spcFRad = spcFRb * (0.47 + 0.40 * pow(spcFPet, 0.60)); // 卵形带爪半径场（谷 0.47 收爪 + pow0.60 瓣端圆——无波缘载波/无缺口负陷/无内轮层）
  // 色通道：蕊盘中心（雄蕊 20–25 瓣半长外露——yedoensis 蕊盘先例复用）/ 蕾罩（深粉端绝对混合）/ 逐朵白-极淡粉谱位 / 瓣谷微暗 + 瓣缘外留白深一档 / 萼宿存绿子域
  spcFCen = (1.0 - smoothstep(0.016, 0.038, spcFD)) * spcFIn * (1.0 - spcFBudOn); // 蕊盘黄（开朵中心——蕾不带；瓣半长 → 外露可见）
  float spcFBudR = 0.032 + 0.012 * fract(spcFBh * 9.13);
  spcFBud = (1.0 - smoothstep(spcFBudR, spcFBudR + 0.014, spcFD)) * spcFIn * spcFBudOn; // 蕾盘（深粉端——蕾粉→开白双色时相的蕾端）
  spcFVar = spcFIn * fract(spcFBh * 4.71); // 逐朵白-极淡粉谱位（0 = 纯白端 / 1 = 极淡粉晕端——白主调不越粉晕端）
  spcFTint = (mix(0.78, 1.0, pow(spcFPet, 0.55)) - 0.08 * step(spcFRad, spcFD)) * spcFIn + (1.0 - spcFIn); // 瓣谷微暗 + 瓣缘外留白深一档（结构外中性白 1.0）
  // 萼宿存绿萼子域（苹果属身份点——vs 桃梅萼脱落；萼色 Unknown 绿萼工程档；mume 亚像素纪律：域存在性锁定、可见性不承诺）：开朵瓣间谷心环带（三角卵形 2–4mm 工程档）+ 蕾下半盘（萼片包裹蕾基读向）
  float spcFSepOpen = (1.0 - spcFBudOn) * (1.0 - smoothstep(0.25, 0.75, spcFPet)) * smoothstep(0.040, 0.055, spcFD) * (1.0 - smoothstep(0.085, 0.115, spcFD));
  float spcFSepBud = spcFBudOn * (1.0 - smoothstep(-0.05, 0.01, spcFBp.y)) * (1.0 - smoothstep(spcFBudR * 0.9, spcFBudR * 1.1, spcFD));
  spcFSep = spcFIn * max(spcFSepOpen, spcFSepBud);
  return clamp(spcFCh.x / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（团缘级——koe/yedoensis 花卡同档）
}
`;

/**
 * 花簇覆盖率（Mid/Low 简版）：alpha 核心（梳 + 团）与 High 逐字同源；朵级格随档
 * 去（中距朵级亚像素——簇粒度团链 = 中距身份），色通道降为团级统计（var = 团内
 * 白-极淡粉谱位 / bud = 团级蕾染弱层；**萼/蕊近景子域随档去**——mume 同判）。深度
 * 材质按档取用本版（影 texel ~16cm 下朵级不可辨——影 pass 不吃朵级账）。
 */
const SPC_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float spcFlowerAlpha(vec2 spcFUv, float spcFS, float spcFBudFrac, out float spcFCen, out float spcFBud, out float spcFVar, out float spcFTint, out float spcFSep) {
  spcFCen = 0.0; spcFBud = 0.0; spcFVar = 0.0; spcFTint = 1.0; spcFSep = 0.0;
  float spcFT = spcFUv.y;
  float spcFPh = spcFUv.x;
  vec4 spcFCh = spcFStrand(spcFS, spcFT, spcFPh);
  // 团级色通道（朵级格随档去——中距身份 = 簇粒度团链 + 白-粉晕色带 + 深粉蕾点）
  float spcFHb2 = fract(spcFT * 12.3 + spcFS * 7.3 + spcFPh * 9.1); // 团位近似 hash（轻量——色统计不承形）
  float spcFIn2 = step(0.0, spcFCh.x);
  spcFVar = spcFIn2 * fract(spcFHb2 * 4.71); // 团内白-极淡粉谱位
  spcFBud = spcFIn2 * step(fract(spcFHb2 * 5.31), spcFBudFrac * 0.7); // 团级蕾染（弱层）
  return clamp(spcFCh.x / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 双分支 + 实心守卫（冠卡影深度材质的域路由）：v≥6.0 叶域（aLeafRand>0
 * → 叶 SDF；干皮组 rand≡0 → 实心守卫——platanus 恒等 attribute 先例）；v<6.0 花
 * 簇卡 alpha（SIMPLE 版——影 pass 不吃朵级账）。**不随卡分叉**（v 域双分支恒在
 * ——Runtime 跨卡共享一份深度材质，koe「深度色无关」先例）。单返回形态 + 声明处
 * 初始化（T021.8 X4000 修复口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest
 * 误裁影几何）。
 */
const SPC_DEPTH_ALPHA = /* glsl */ `
float spcDepthAlpha(vec2 spcUv, float spcRand) {
  float spcD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径）
  if (spcUv.y >= 6.0) {
    spcD = mix(1.0, spcLeafAlpha(vec2(spcUv.x, clamp((spcUv.y - 6.0) / 0.97, 0.001, 0.999)), spcRand), step(0.0001, spcRand)); // 叶卡裁切（干皮守卫 rand≡0）
  } else {
    float spcDCen = 0.0; float spcDBud = 0.0; float spcDVar = 0.0; float spcDTint = 1.0; float spcDSep = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    spcD = mix(1.0, spcFlowerAlpha(vec2(spcUv.x, spcUv.y), spcFSpread(vTreePos, vCardNrm), 0.26, spcDCen, spcDBud, spcDVar, spcDTint, spcDSep), step(0.0001, spcRand)); // 花簇卡裁切（色通道哑元）
  }
  return spcD;
}
`;

// ── 叶域体（default/blossom 两卡共享段——叶身份跨卡恒定，无 preset 键控红端）────────

/** 叶片元头（<map_fragment> 后注入；v 域归一 (v−6.0)/0.97——顶边 0.03 安全边） */
const SPC_LEAF_HEAD = /* glsl */ `
// spectabilis:leaf —— 紧贴细锯齿 SDF 裁切 + 逐叶变奏（叶域 v∈[6,7) 归一——冻结 v 契约消费）
float spcLAlpha = spcLeafAlpha(vec2(vUv.x, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)), vLeafRand);
diffuseColor.a = spcLAlpha;
spcCardAlpha = spcLAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 嫩绿带基（绝对赋值——花/叶两域并存的冠卡材质结构；幼叶/成叶共用色域无键控——Spec 新叶红褐否定性结论）
// 逐叶身份（aLeafRand）：色相两端（冷绿 ↔ 暖黄绿——嫩绿带变幅；通道摆幅 ≤15% 纪律）+ 明度 ±7%
vec3 spcLHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.90), fract(vLeafRand * 6.313 + 0.31));
float spcLLuma = 0.90 + 0.14 * fract(vLeafRand * 4.217 + 0.45);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；采样偏移与先例去相关） */
const SPC_LEAF_CLUMP = /* glsl */ `
// 冠内：中频叶团斑块（波长 ≈0.86m ≈ 团块 1/7–1/14 冠幅〔6.0m 档〕——叶幕层叠复合质感；采样偏移与先例去相关）
spcClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 1.16 + vec2(47.9, 39.1));
`;

/** 冠内竖向自遮蔽（三档共用——颜色层次保留面；冠基 2.3m 工程占位锚——3c 同步轮记档位） */
const SPC_LEAF_SHADE = /* glsl */ `
float spcLShade = clamp((vTreePos.y - 2.3) / 1.9, 0.0, 1.0); // 冠基 ≈2.3m 工程占位（6.0m 写死档——挂高段 0.38 读向；3c 未出冠基实测占位保留，同步轮回调位见模块头）；带宽 1.9 家族量级
`;

/** High 专属：脉型（中脉亮带 + 侧脉斜伸——侧脉对数 Spec 无载，工程设定弱层不立对数锚，
 *  中距档弱表达）。纯 ALU。 */
const SPC_LEAF_VEIN = /* glsl */ `
// 叶脉（侧脉对数 Spec 无载——工程设定弱层，中距档弱表达不承重）：中脉亮带 + 羽状
// 侧脉斜伸（载波 43.98 ≈ 2π·7——椭圆-长椭圆分布带）；纯 ALU
vec2 spcLVP = vec2(vUv.x - 0.5, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999));
float spcLVeinMid = 1.0 - smoothstep(0.012, 0.040, abs(spcLVP.x)); // 中脉带（平顶加宽——家族口径）
float spcLVeinLat = pow(max(0.0, sin(spcLVP.y * 43.98 - abs(spcLVP.x) * 24.0 + (vLeafRand - 0.5) * 0.6)), 5.0)
  * (1.0 - spcLVeinMid)
  * smoothstep(0.035, 0.10, spcLVP.y) * (1.0 - smoothstep(0.84, 0.94, spcLVP.y)); // 侧脉斜伸（纤细不达缘；椭圆-长椭圆分布带）
`;

/** High 专属：合成（叶团乘子 + 脉两件调制——弱表达 0.36/0.22） */
const SPC_LEAF_MUL_HIGH = /* glsl */ `
vec3 spcLMul = spcLHue * spcLLuma * (0.80 + 0.20 * spcLShade) * (0.94 + 0.12 * spcClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
spcLMul = mix(spcLMul, spcLMul * vec3(1.42, 1.20, 1.06), spcLVeinMid * 0.36 + spcLVeinLat * 0.22); // 中脉身份层 + 侧脉弱层（淡绿亮读向）
diffuseColor.rgb *= spcLMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const SPC_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 spcLMul = spcLHue * spcLLuma * (0.80 + 0.20 * spcLShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= spcLMul;
`;

/** 叶背淡绿弱档（三档共用，纯 ALU 零采样零分支——FRPS「幼时两面疏生短柔毛，后脱落」
 *  成叶近无毛 → 弱档〔近 mume 最弱档一档之隔〕；无叶柄腺点〔苹果属无腺位点分化〕） */
const SPC_LEAF_BACK = /* glsl */ `
// 叶背淡绿弱档（成叶近无毛——弱档；vs yedoensis (1.13,1.15,1.05) 显著弱、近 mume 最弱档
// (1.03,1.05,1.01) 一档之隔）：gl_FrontFacing 区分背面（背面法线由 three 双面光照自动翻转，
// 只调固有色）；两面糙度差 +0.04（残毛最弱档——见 roughnessmap 注入）；纯 ALU 零采样零分支
diffuseColor.rgb *= mix(vec3(1.04, 1.06, 1.02), vec3(1.0), float(gl_FrontFacing));
`;

// ── 花域体（blossom 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用 + 冠面粉晕带场；High/Mid/Low 同体——档差在 spcFlowerAlpha 变体） */
const SPC_FLOWER_HEAD = /* glsl */ `
// spectabilis:flower —— 花簇卡 SDF 裁切（方案 A 平移不变——v<6.0 花簇域，冻结 v 契约消费）
float spcFBudFrac = 0.20 + 0.12 * (0.5 + 0.5 * sin(vTreePos.x * 0.78 + vTreePos.z * 0.52) * sin(vTreePos.y * 0.60 - vTreePos.x * 0.42 + 1.9)); // 冠面粉晕带（ALU 低频场调制蕾比 0.20–0.32——蕾粉→开白双色时相强化带，略上 mume 0.16–0.28 一档）
float spcFCen; float spcFBud; float spcFVar; float spcFTint; float spcFSep;
float spcFAlpha = spcFlowerAlpha(vUv, spcFSpread(vTreePos, vCardNrm), spcFBudFrac, spcFCen, spcFBud, spcFVar, spcFTint, spcFSep);
diffuseColor.a = spcFAlpha;
spcCardAlpha = spcFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成（开白主调 × 谱位 × 瓣谷微暗 → 萼宿存绿子域 → 蕊盘黄 → 蕾深粉绝对混合
 *  → 花梗淡绿细位——三档同体；色锚常量 = 本文件单源直进 GLSL 绝对赋值） */
const SPC_FLOWER_COLOR = /* glsl */ `
// 开白主调（白系近白端第二点——R−G = 10 谱系链记档见常量区）：逐朵谱位 + 瓣谷微暗 + 萼宿存绿 + 蕊盘黄 + 蕾深粉绝对混合 + 花梗淡绿
vec3 spcFCol = ${v3(flowerLinear)} * mix(vec3(1.0), vec3(1.0, 0.972, 0.980), spcFVar); // 逐朵白-极淡粉谱位（谱位不越粉晕端——白主调）
spcFCol *= vec3(spcFTint); // 瓣谷微暗（朵级五瓣角载波——High；Mid/Low 恒 1.0 中性）
spcFCol = mix(spcFCol, spcFCol * vec3(0.55, 0.82, 0.52), spcFSep * 0.45); // 萼宿存绿萼（苹果属身份点——萼色 Unknown 绿萼工程档近景弱表达）
spcFCol = mix(spcFCol, spcFCol * vec3(1.00, 0.88, 0.46), spcFCen * 0.80); // 蕊盘黄（雄蕊 20–25 瓣半长外露——yedoensis 蕊盘先例复用）
spcFCol = mix(spcFCol, ${v3(budLinear)}, spcFBud); // 蕾深粉（蕾盘整域绝对混合——蕾粉→开白双色时相强化端：R−G 60 族内最深 × 开白 R−G 10 = 对比 Δ50 族内独有）
vec4 spcFPedCh = spcFStrand(spcFSpread(vTreePos, vCardNrm), vUv.y, vUv.x); // 花梗淡绿细位（细带连枝域——第二次场求值取 l/act 通道，yedoensis 同法）
float spcFPed = spcFPedCh.w * (1.0 - smoothstep(0.012, 0.022, abs(spcFPedCh.y))); // 细带罩（半宽内）
spcFCol = mix(spcFCol, spcFCol * vec3(0.44, 0.58, 0.40), spcFPed * 0.55); // 花梗淡绿（照片 B 绿梗单证弱读 + 梗 2–3cm 承重——vs yedoensis 花梗暗红苹果属分化）
diffuseColor.rgb = spcFCol;
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  叶域：0.325 家族中带（朴 0.30 < mume 0.31 < 栾 0.32 < **spectabilis = 国槐/碧桃
 *  0.325** < 东京樱花 = 乌桕 0.33——普通薄叶中带无 translucent 证据，工程设定标注）
 *  + 绿黄透射色；花域：0.14 暖白弱透（大花白瓣厚——族内最低一档，工程设定）。 */
const SPC_CANOPY_TRANSLUCENCY = /* glsl */ `
// spectabilis:canopy —— 背光透射（v 域双分支）：叶 0.325（家族中带：栾 0.32 < spectabilis 0.325 < 东京樱花 0.33）绿黄光晕 / 花 0.14 暖白（大花白瓣厚——族内最低档）
#if NUM_DIR_LIGHTS > 0
  float spcBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  if (vUv.y >= 6.0) {
    float spcTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.49); // 逐叶透光强度变奏
    outgoingLight += vec3(0.58, 0.89, 0.38) * directionalLights[0].color * pow(spcBackF, 3.0) * spcTransVar * spcCardAlpha * 0.325;
  } else {
    outgoingLight += vec3(1.00, 0.94, 0.93) * directionalLights[0].color * pow(spcBackF, 3.0) * spcCardAlpha * 0.14; // 白瓣弱透（暖白——逆光白冠读向）
  }
#endif
`;

/** default 卡透射（叶域 only——花域分支不编译） */
const SPC_DEFAULT_TRANSLUCENCY = /* glsl */ `
// spectabilis:canopy:default —— 背光透射（叶域 only——default 卡零花簇卡）
#if NUM_DIR_LIGHTS > 0
  float spcBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float spcTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.49);
  outgoingLight += vec3(0.58, 0.89, 0.38) * directionalLights[0].color * pow(spcBackF, 3.0) * spcTransVar * spcCardAlpha * 0.325;
#endif
`;

// ── 皮（组 0）配方主体（<map_fragment> 后注入）────────────────────────────────────

/**
 * 皮域：灰褐单色调微变（三档共用——Low 保留面的唯一采样）。**第 19 语言同系变体零
 * 皮孔横纹语**：第 18 系的横纹皮孔带场（格 hash 抖动）整段不进——平滑主态唯一采样
 * 面即本微变（±4% 弱于横纹族 ±5%——mume 第 19 平滑机制同型同值）。
 */
const SPC_BARK_TONE = /* glsl */ `
float spcTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(63.1, 37.7)); // 单色调微变 ±4%（灰褐平滑单色系——第 19 语言零皮孔零横纹零三色带；照片弱读「灰-灰褐较光滑」工程定档）`;

/**
 * 小枝红褐-紫褐两档门控（三档共用——结构剪影项 + 近景身份点；**苹果属小枝色身份**：
 * FRPS「小枝粗壮……老时红褐色或紫褐色，无毛」三源 Verified——vs mume 小枝光泽绿
 * 读向对照）。fraxinus/mume 两档先例语法；高度带门控按树高锚 **6.0m 写死**标定
 * （3c 实测同步轮回调位——模块头记档）；皮管 v = 累计弧长契约注记——细枝管 v 小。
 */
const SPC_BARK_TWIG = /* glsl */ `
// 小枝红褐-紫褐两档（FRPS「老时红褐色或紫褐色」+ FOC branchlets ageing reddish or purplish brown 三源 Verified）：
// 中高位小枝红褐（「老时红褐色」主锚）+ 末梢紫褐（「紫褐色」端 + 冬芽紫褐邻系）；6.0m 写死锚
// 门控带（3c 实测同步轮回调位）；皮管 v = 累计弧长契约注记——细枝管 v 小
float spcTwigRb = smoothstep(2.8, 4.2, vTreePos.y) * (1.0 - smoothstep(0.44, 0.92, vUv.y)); // 小枝红褐域（6.0m 写死带）
float spcTwigPu = smoothstep(4.2, 5.6, vTreePos.y) * (1.0 - smoothstep(0.40, 0.88, vUv.y)); // 末梢紫褐域（6.0m 写死带）
`;

/** High：合成（色调微变 + 干基暗化 + 小枝红褐/紫褐两档；**无纹带段——第 19 语言零皮孔**） */
const SPC_BARK_MUL = /* glsl */ `
vec3 spcBarkMul = vec3(0.96 + 0.08 * spcTone); // 灰褐基底（平滑主态——微变 ±4% 弱于横纹族 ±5%）
spcBarkMul *= mix(vec3(1.0), vec3(0.90, 0.89, 0.88), (1.0 - smoothstep(0.3, 1.5, vTreePos.y)) * 0.6); // 干基暗化（家族惯例低调项）
spcBarkMul = mix(spcBarkMul, spcBarkMul * vec3(1.20, 0.84, 0.80), spcTwigRb * 0.50); // 小枝红褐（老时红褐色——三源 Verified 近景身份点）
spcBarkMul = mix(spcBarkMul, spcBarkMul * vec3(1.10, 0.85, 0.95), spcTwigPu * 0.40); // 末梢紫褐（紫褐色端 + 冬芽紫褐邻系）
diffuseColor.rgb *= spcBarkMul;
`;

/** Mid：合成（去干基暗化——低调项；小枝两档保留——中距「灰褐平滑干 + 冠缘红褐细枝」身份） */
const SPC_BARK_MUL_MID = /* glsl */ `
vec3 spcBarkMul = vec3(0.96 + 0.08 * spcTone);
spcBarkMul = mix(spcBarkMul, spcBarkMul * vec3(1.20, 0.84, 0.80), spcTwigRb * 0.50);
spcBarkMul = mix(spcBarkMul, spcBarkMul * vec3(1.10, 0.85, 0.95), spcTwigPu * 0.40);
diffuseColor.rgb *= spcBarkMul;
`;

/** Low：合成（色调均值化常量 + 小枝红褐档保留——远距剪影项；零噪声采样） */
const SPC_BARK_MUL_LOW = /* glsl */ `
vec3 spcBarkMul = vec3(1.0); // 色调均值化（±4% 微变远距不可辨）
spcBarkMul = mix(spcBarkMul, spcBarkMul * vec3(1.20, 0.84, 0.80), spcTwigRb * 0.50); // 小枝红褐档（结构剪影项三档保留——冠缘红褐细枝读向）
diffuseColor.rgb *= spcBarkMul;
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（花簇 + 叶双域 v 路由——**团簇卡结构第二消费者 + 花叶同放双卡第二例**）。
 * preset 双路由（几何侧按卡分源，cerasifera 型镜像）：缺省/'default'/未知 id =
 * default 绿叶满冠长季主视觉相（叶域 only——**花域分支不编译**，program 更瘦；叶
 * 色端 = 嫩绿带，与 blossom 幼叶共用色域无键控）；'blossom' = 花季花叶同放混布相
 * （v<6.0 花簇域〔斜枝列梳 + 伞房团链 + 朵级卵形带爪五瓣色层 + 蕊盘黄 + 萼宿存绿
 * + 蕾深粉绝对混合〕+ v≥6.0 幼叶域〔嫩绿带——花叶同放照片双问四读承重〕）。level
 * 分档（缺省 'high'）：Mid 花域 SIMPLE（朵级场随档去——团级 + 萼/蕊近景子域随档
 * 去）+ 叶域换 SDF_MID 齿带版（中距紧贴细齿亚像素→粗齿带剪影）+ 去叶脉/叶团（透射
 * High/Mid 保留——逆光绿晕中距读向）；Low 再换叶 SDF_LOW（去齿载波）+ 去透射，
 * 片元零噪声。风动三档两卡同源不动（档间/卡间风相位一致 = 身份一致；花簇卡快颤 +
 * 长梗斜展摆幅放大档经 uv.y 域开关与叶档差异化）。
 * 底参：blossom 基色 SPECTABILIS_FLOWER_CARD_COLOR 开白 / default
 * SPECTABILIS_LEAF_CARD_COLOR 嫩绿（三处同源——CROWN_PRESETS 行〔3c 接线〕↔ meta
 * presets swatch〔3a〕，经 SPECTABILIS_PRESET_COLOR_ANCHORS）/ m 0 / r 0.64（叶质
 * 未载家族中带——嫩绿叶微泽端；花域 0.74 经 roughnessmap 注入域覆写）/ DoubleSide
 * （卡面双面可见）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位
 * （GLSL 域内绝对赋值——花/叶基色不共享 uniform 通道）。
 */
export function createSpectabilisCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const isBlossom = preset === 'blossom';
  const material = new THREE.MeshStandardMaterial({
    color: isBlossom ? SPECTABILIS_FLOWER_CARD_COLOR : SPECTABILIS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = 简报冻结四值临时本地单源）
    metalness: 0,
    roughness: 0.64, // 叶域底参（叶质未载家族中带——嫩绿叶微泽端；花域 0.74 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  // 叶 SDF 三变体（SDF 单一来源分档——Mid 齿带版族判例镜像 / Low 去载波）
  const leafSdf = level === 'low' ? SPC_LEAF_SDF_LOW : level === 'mid' ? SPC_LEAF_SDF_MID : SPC_LEAF_SDF;
  const flowerAlpha = level === 'high' ? SPC_FLOWER_ALPHA : SPC_FLOWER_ALPHA_SIMPLE; // 朵级卵形带爪场只在近景 High
  const leafBody = level === 'high'
    ? SPC_LEAF_HEAD + SPC_LEAF_CLUMP + SPC_LEAF_SHADE + SPC_LEAF_VEIN + SPC_LEAF_MUL_HIGH + SPC_LEAF_BACK
    : SPC_LEAF_HEAD + SPC_LEAF_SHADE + SPC_LEAF_MUL_SIMPLE + SPC_LEAF_BACK; // Mid/Low 同体（档差在 SDF / 透光注入）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl 分支消费——块外声明防作用域遮蔽）
  const domainVars = 'float spcCardAlpha = 1.0; float spcClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isBlossom
    ? /* glsl */ `
// spectabilis:canopy:blossom —— 冠卡双域 v 路由（花簇卡域 v∈[0,6) + 幼叶域 v∈[6,7)——冻结 v 契约消费；花季花叶同放混布相）
${domainVars}if (vUv.y >= 6.0) {
${leafBody}
} else {
${SPC_FLOWER_HEAD}${SPC_FLOWER_COLOR}
}`
    : /* glsl */ `
// spectabilis:canopy —— 叶域 only（default 卡零花簇卡——花域分支不编译；绿叶满冠长季主视觉相，叶色端与 blossom 幼叶共用嫩绿带无键控）
${domainVars}${leafBody}`;
  const transl = isBlossom ? SPC_CANOPY_TRANSLUCENCY : SPC_DEFAULT_TRANSLUCENCY;
  const roughness = isBlossom
    ? (level === 'high'
      ? `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.64 + (spcClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（成叶近无毛弱档）
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`
      : `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.64 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`)
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.64 + (spcClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（成叶近无毛弱档）'
      : 'roughnessFactor = clamp(0.64 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）');
  // 顶点/片元声明段预拼装（isBlossom 分支——花域 varying/函数不进 default 程序）
  const vCardNrmDecl = isBlossom ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isBlossom ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isBlossom ? `${SPC_FLOWER_STRAND}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${SPC_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${SPC_WIND}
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
  material.customProgramCacheKey = () => `spectabilis:canopy${levelKeySuffix(level)}${isBlossom ? ':blossom' : ''}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 皮材质（组 0）：**第 19 语言同系变体「灰褐平滑带」**（Step 1 裁定 7——mume 第 19
 * 平滑机制同型复制 + 基色灰褐端去绿偏；三志书零树皮句弱证据不立第 20 新语言号，
 * 【工程设定无现实基准】标注）。**小枝老时红褐-紫褐两档**（三源 Verified 近景身份
 * 点——vs mume 小枝光泽绿读向对照：苹果属 vs 李属小枝色分化）+ 老时无毛降糙 −0.10
 * 光泽档；高度带门控按树高锚 6.0m 写死标定（3c 实测同步轮回调位）。**老化路径无
 * 记载不进**（三志书零老化句——纵裂/剥落/沟洼均不编造）。level 分档（缺省
 * 'high'）：Mid 去干基暗化（低调项；小枝两档保留——中距「灰褐平滑干 + 冠缘红褐细
 * 枝」身份）；Low 色调均值化 + 小枝红褐档保留（远距剪影项），零噪声采样。风动 =
 * 整树缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用）。**干变不随卡**（两卡
 * 同渲——preset 无参）。
 * 底参：灰褐主调 #8d8a85（照片弱读「灰-暗灰褐、较光滑」工程定档——R−G = 3 微暖灰
 * 去绿偏〔vs mume G−R = +5 谱系唯一绿偏〕；亮度链 yedoensis 134 < spectabilis 138
 * < mume 140——第 19 带内中间位）/ m 0 / r **0.63 平滑主态光泽档**（mume 第 19 同
 * 型同值——光泽词锚在小枝端非干皮，工程设定记档；小枝降糙见注入）/ FrontSide
 * （皮管闭合实体——无裁切无 alphaTest）。
 */
export function createSpectabilisBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: SPECTABILIS_BARK_COLOR, // 灰褐（照片弱读灰-灰褐较光滑工程定档——R−G=3 去绿偏 / 亮度 138 第 19 带内中间位：yedoensis 134 < spectabilis < mume 140）
    metalness: 0,
    roughness: 0.63, // 平滑主态光泽档（第 19 平滑机制同型同值——光泽词锚在小枝非干皮，工程设定记档；小枝降糙见注入）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 纹带域 = 皮圆柱 uv（u=环绕一周、v=累计弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  // 第 19 语言零纹带段——barkBody 无 BAND 段（色调微变 + 小枝两档 + 合成）
  const barkBody = level === 'low'
    ? SPC_BARK_TWIG + SPC_BARK_MUL_LOW // Low：零噪声采样（色调均值化常量 + 小枝红褐档）
    : level === 'mid'
      ? SPC_BARK_TONE + SPC_BARK_TWIG + SPC_BARK_MUL_MID
      : SPC_BARK_TONE + SPC_BARK_TWIG + SPC_BARK_MUL;
  const body = `${barkBody}`;
  const barkRoughness = level === 'high'
    ? 'roughnessFactor = clamp(0.63 - max(spcTwigRb, spcTwigPu) * 0.10 + (1.0 - smoothstep(0.3, 1.5, vTreePos.y)) * 0.02, 0.05, 1.0); // 小枝老时无毛降糙（三源「无毛」直译——光泽档）+ 干基微糙（平滑主态 0.63 底）'
    : level === 'mid'
      ? 'roughnessFactor = clamp(0.63 - max(spcTwigRb, spcTwigPu) * 0.10, 0.05, 1.0); // Mid：小枝降糙保留'
      : 'roughnessFactor = 0.63; // Low：平滑光泽档基底（远距镜面剪影不可辨——键一致性保留底参）';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${SPC_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${SPC_WIND}`,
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
  material.customProgramCacheKey = () => `spectabilis:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：spcDepthAlpha 双分支（花簇卡
 * SIMPLE alpha / 叶卡 SDF / 干皮实心守卫）+ alphaTest 0.5。level 分档（leaf SDF 档
 * 内同步——Mid = SDF_MID 齿带版 / Low = SDF_LOW；花域 SIMPLE 三档同体——影 texel
 * ~16cm 下朵级不可辨，影 pass 不吃朵级账）。**深度片元不挂噪声库**——SDF/花簇
 * 字符串零 facVnoise 引入（inline sin-hash ALU；引入即深度编译暴雷——保护性约束）。
 * 花域横向坐标重建与表面同式同名（vTreePos = position（depth 无风动）/ vCardNrm =
 * 原始 normal——Color/Depth 裁切语义一致）。干皮守卫：皮组（aLeafRand 恒 0）→
 * step(0.0001) mix 实心——多材质网格共用本深度材质时皮组不被卡 SDF 误裁
 * （platanus 恒等 attribute 实心守卫先例）。**不随卡分叉**（v 域双分支恒在——
 * Runtime 跨卡共享一份深度材质，koe「深度色无关」先例同款）。风动位移不进 depth
 * pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写
 * 为双面（卡两面皆可投影）；alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写
 * 为 0.5（与本值一致）。
 */
export function createSpectabilisCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  const leafSdf = level === 'low' ? SPC_LEAF_SDF_LOW : level === 'mid' ? SPC_LEAF_SDF_MID : SPC_LEAF_SDF; // Mid 深度 = SDF_MID（齿带版——档内与表面一致）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand;
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花簇 SDF 单一来源前提）`,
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
${SPC_FLOWER_STRAND}
${SPC_FLOWER_ALPHA_SIMPLE}
${SPC_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = spcDepthAlpha(vUv, vLeafRand); // 双分支：花簇 SIMPLE alpha / 叶卡 SDF / 干皮实心守卫`,
    );
  };
  material.customProgramCacheKey = () => `spectabilis:canopy-depth${levelKeySuffix(level)}`;
  return material;
}
