/**
 * runtime/procedural/tree/lagerstroemia/lagerstroemiaMaterials —— 紫薇
 * （*Lagerstroemia indica* Linn.〔FRPS 52(2):94 条目 1〕，asset_tree_lagerstroemia）
 * 冠卡（圆锥序卡 + 叶双域）/ 皮 / 冠卡影深度材质（T013.7 Step 3b，阔叶族第二十一材质
 * 实例——**花木族第七成员·千屈菜科首例 + 夏花轴首例〔6–9 月〕+ 圆锥序卡花型谱系第
 * 四式 + 六瓣皱波首变〔瓣数 5→6〕+ 皮第 4 语言同系变体冷灰域**）。
 *
 * 职责：复制 micromalus 先例已验收的配方方法（onBeforeCompile 注入工厂全套纪律：
 * replaceOnce 缺失即抛 / customProgramCacheKey 必写且键唯一 / 原生 chunk 原句保留后
 * 追加 / <color_fragment> 绝不触碰），物种配方按紫薇自己的 Reference Spec 换装——
 * Spec docs/research/lagerstroemia-reference.md **1.0**（任务书锚点 1.0，开工前已
 * 校验一致；生产一律以「消费摘要」区为准，花色/叶/皮色值域下钻 §5）。
 *
 * 【与几何侧的冻结接口（主代理简报冻结，不得偏离；偏离清单见文件尾「镜像偏离记档」
 *   ——全部为简报明示的设计差异，非契约破例）】
 *   - 三工厂签名（简报冻结⑤）：createLagerstroemiaCanopyMaterial(level, preset) /
 *     createLagerstroemiaBarkMaterial(...) / createLagerstroemiaCanopyDepthMaterial
 *     (...) => MeshStandardMaterial / MeshDepthMaterial；每次调用全部 new（D17）。
 *     **双卡双路由（cerasifera 型第四例——花叶同放型）**：default = 绿叶满冠长季
 *     （叶域 only 配方，花域分支不编译）；blossom = 夏花花叶同放混布（v 域双分支全
 *     配方——成叶同域零键控〔夏花无幼叶相：blossom 叶卡 = 成叶域〕）；缺省/
 *     'default'/未知 id → default；'blossom' → blossom。远景 canopy 快颤两档取
 *     **叶档**（default 零花卡——镜像转录第四例，**注册面归 3c**）。
 *   - **色锚八值（简报冻结①——单源 = lagerstroemiaShapeProfile 的
 *     LAGERSTROEMIA_PRESET_COLOR_ANCHORS import 再导出〔合并对账① 2026-10-04
 *     收口：profile 已落地，八值与简报冻结值逐位一致零偏差〕）**：petalEdge 开瓣缘浅
 *     0xe1deeb（R−G=3, B−R=+10）/ petalCore 开瓣心深 0xc8bedc（R−G=10, B−R=+20——
 *     **心深缘浅朵内径向双色：与 micromalus 缘深心浅方向相反记档**，朵内真径向
 *     0 = 瓣缘浅 → 1 = 朵心深或按 SDF 极向约定实现——本实装 rdl 0 = 朵心〔深端〕
 *     → 1 = 瓣缘〔浅端〕，方向锚在锚值本身〔core 深 / edge 浅〕非 mix 参数序）/ bud
 *     蕾深 mauve 0xb5a3cf（R−G=18, B−R=+26）/ leaf 成叶中绿 0x55924d / bark 皮基
 *     灰褐 0x908d86 + exfoliateLight 剥落斑灰白 0xb5b2aa + exfoliateDark 内皮褐
 *     0x7a7268 / crownBlossom 远距混相 0xcbbfd4（3c CROWN_PRESETS 消费面，材质
 *     GLSL 零消费——多处同源锚点）。
 *   - **uv 契约（族冻结逐字镜像——简报冻结③）**：花序卡 uv.u = 逐卡相位（**不得当
 *     横向空间坐标用**——011.6 缺陷根因）；横向重建方案 A：s = dot(风前 position,
 *     normalize(cross(UP, 卡法线)))/卡宽域中值（**卡宽域中值 = LAGERSTROEMIA_
 *     PANICLE_CARD 单源派生 = 比域中值 0.625 × 卡长域 [0.10,0.19] 中值 0.145 =
 *     0.090625m〔合并对账② 2026-10-04 收口：简报期按真序域 0.07–0.20 推定
 *     0.084375，profile 卡域落地后随卡域修正——s 归一分母应取实际建卡宽度域〕**）。
 *     **v 域分配：花序卡域 v∈[0.0,6.0) / 叶卡
 *     域 v∈[6.0,7.0)——材质域阈值 6.0**；叶域归一 (v−6.0)/0.97（顶边 0.03 安全
 *     边）；蕾/开瓣/蕊/爪区分 = 花序域内 SDF 子域（hash 子域非 v 分域）。
 *   - attribute 接线（简报冻结④）：vTreePos（风前 position）/ vCardNrm（原始
 *     normal attribute——卡法线与 UP 非共线为 3a 卡姿态前提）；aSeed/aBend/
 *     aLeafRand 契约沿用（aSeed 恒 0 缺省安全；卡内 aBend 根<尖）；**树高锚 =
 *     4.2m 写死（×0.23810）**——摆幅 0.035/频率 1.22 为绝对物理量不随锚联动（回调
 *     位 = LGR_WIND position.y 行 + 皮门控带〔老干带 1.40/2.80 + 小枝两带 1.96/
 *     2.94/3.92〕+ LGR_LEAF_SHADE 冠基行）；冠基 ≈1.6m 工程占位；两卡同渲干皮故
 *     树高锚与 preset 无关。⑥皮面跨卡恒等（bark 工厂无 preset 参）。**无新顶点
 *     属性**（蕊/爪/径向全 SDF 域内——rdl 为纯 SDF 派生通道，vs micromalus
 *     aPetalRadial 顶点属性先例）。
 *   - 深度材质同源 GLSL（shadow-visual-sop §1.4）：SDF alpha 与表面材质共享同一
 *     GLSL 字符串；表面/深度 vTreePos/vCardNrm 同名同值；深度材质不随卡分叉跨卡
 *     共享一份（koe 先例）。
 *
 * 【圆锥序卡 SDF——花型谱系第四式（Step 1 裁定 2；本任务核心新面，方案 A 平移不变
 *   全 ALU 零噪声）】三层结构：
 *   ① 主轴列 + 侧枝列梳：竖直主轴线（主轴列间距 1.04–1.14 s 单位 ≈ 一卡一序——
 *      序卡宽域中值归一）+ 2–4 级侧枝斜列（hash 级数——沿 y 锥形分布；序轴竖直无
 *      剪切，微垂读向由侧枝 droop 斜率承载〔侧枝自轴向外斜展微下垂〕）；
 *   ② 沿列团链：朵粒沿列排布 25–40 朵/序（朵位 hash——侧枝链 + 主轴顶链双链；朵
 *      距基段密化 = 低级枝分枝密读向；主轴链止于轴尖裸段——1−ss(0.82,0.88,at) 与
 *      级位步距「顶部留轴尖段」同款设计语）；
 *   ③ 锥形包络：宽基窄顶 subpyramidal——侧枝 reach 沿级位 tl 收窄（pow0.62 锥度）
 *      + 逐级参差（reach 逐级 hash ±）+ 朵存在率断口（95% 朵 / 92% 级——参差收边）。
 *   序内竖向局部坐标 tl = fract(v − 逐序基偏)（0 = 序基 → 1 = 序顶；**周期 1.0 =
 *   卡 v 跨度 ≈1 域单位假设**——平移不变场对任意窗口稳健，与 3a 对账〔合并对账
 *   项③〕）。
 *
 * 【数值锚收敛记档（3b 补缺会话 2026-10-04——JS 镜像锚全指标复算驱动，五参数一
 *   次收敛，全部 Spec 带内移档不越带）】① 每序朵数 median 20 → 23（带 [22,36]——密
 *   花 densely flowered 三源 + 25–40 双问身份承重锚）：朵距基 0.085+0.025 → 0.080+
 *   0.024（7.3–9.4mm 花梗带内）+ 基段密化 ×0.58 → ×0.48 + 主轴链距 0.14+0.03 →
 *   0.12+0.025（10.9–13.1mm 带内）；② 宽基窄顶锥形读向 bf/tf 1.22 → 1.72（>1.5
 *   subpyramidal FOC 直证身份锚——潜伏断言，fill 首断言修复后显形）：主轴顶链加轴
 *   尖裸段封顶〔同款设计语——顶链原跑到 tl=1.0 侵入级位预留轴尖段，等高匀质轴链
 *   朵稀释锥形比〕；③ 卡窗填充 0.237 → 0.253（带 0.24–0.52）：朵粒半径 0.175 →
 *   0.185（花径直读 3.35–3.99cm，3–4cm 四源带内取中上段）+ 上述密化；④ 瓣身端圆
 *   pow 0.60 → 0.40（瓣峰带内半径摆幅 0.039 → 0.026 越平滑锚 0.03 的收敛——皱缩
 *   双载波未泄漏进半径场，系 pow 曲率自身，抬平指数 = 圆瓣端圆读向同向）。
 *
 * 【朵级六瓣皱波场（色层——不影响 alpha，族判例：朵级真实裁切破影 pass 亚像素稳定
 *   + 拉低 M25 花覆盖）——Step 1 裁定 3 五件改写】
 *   - **六瓣场 cos6θ**（z⁶ 复数幂免 atan——z→z²→z³→z⁶ 链；瓣数 5→6 族内首变；
 *     cos6/sin6 双通道免 atan 供角向载波与蕊点消费）+ 逐朵旋转 hash。
 *   - **全瓣面皱缩载波**（crimped entire surface 四源——强度档 vs cerasifera 缘波
 *     档/persica 皱波缘档：波及全瓣面非仅缘）：径向载波 sin(rr·21.7) × 角向 12θ
 *     载波（sin(12θ+φ) 三角展开免 atan）双载波 + 缘参差（rim 段载波暗化）。
 *   - **长爪域两段**（爪 6–9mm 占瓣长 1/3–1/2 FOC 直读——爪域界 0.34–0.50 逐朵
 *     hash）：爪段半径场（狭缩窄条——谷深幅 0.24）→ 瓣身扩展段（圆瓣——峰 0.94
 *     端圆；orbicular-obovate 两形并载主形取圆-倒卵中位）两段 smoothstep 过渡。
 *   - **蕊显性域层**（蕊长超瓣双问承重——蕊域扩大档 vs 族内蕊弱表达亚像素档）：
 *     蕊环带 rr∈[0.24,0.98] 越瓣谷界 + 瓣间谷富集（蕊自心穿出无瓣遮挡位）+ 18θ
 *     药点 fringe（z¹²×z⁶ = z¹⁸ 免 atan——36–42 蕊可辨读向）；花药黄 (1.00,
 *     0.86,0.40) + 花丝白绿 (0.93,0.96,0.90)〔Inferred 工程档〕。
 *   - **蕾/开 hash 子域**（蕾深 mauve → 开瓣时相；蕾比 0.20–0.32 冠面粉晕带调制 +
 *     序顶富集 ×1.35——圆锥序自基向顶开放读向）+ **心深缘浅朵内径向渐变**（rdl
 *     = 朵心距/瓣形半径场归一：mix(#c8bedc 心深, #e1deeb 缘浅, pow(rdl,0.92))——
 *     **方向与 micromalus 缘深心浅相反记档**：亮度链 bud 173 < core 196 < edge
 *     224）。
 *   - 序轴/侧枝绿褐细位（结构骨架罩 skel 通道——中轴被柔毛 + 花梗 3–15mm FRPS；
 *     第二次场求值取通道，micromalus 花梗同法）。
 *
 * 【叶 SDF——ligustrum 对位复制 + 倒卵端变幅（全缘谱位第三例：camphor 革质 /
 *   ligustrum 简化 / 紫薇 椭圆-阔矩圆-倒卵）】
 *   - 包络：椭圆↔阔矩圆↔倒卵逐叶变奏（指数 0.96–1.30——峰位 v 0.49–0.58 中带
 *     偏上〔倒卵端〕，vs ligustrum v^0.84 峰 0.438 偏基卵形）；基部阔楔形-近圆
 *     0.78 → 先端短尖/钝 1.04–1.26 逐叶变幅；**微凹端弱表达**（~38% 叶 hash 门控
 *     顶中缝浅豁 0.030——FRPS「顶端短尖或钝形，有时微凹」；亚像素纪律：域在弱
 *     表达不承重）；长宽比 1.6–2.0:1 归几何侧卡长/宽参数，SDF 只管包络。
 *   - **零载波全缘**（「not toothed/无齿语」三源——无齿载波无噪声无 cos；**零
 *     facVnoise + 零 cos 是深度材质不挂噪声库的前提**）；**三档同一 SDF 字符串**
 *     （全缘无载波 → 无档间细节可去——ligustrum 先例「档位坍缩」，键仍分档）。
 *   - 成叶色中绿 #55924d（Spec 成叶色文字缺口中绿工程档——**避开既有 24 冠色值
 *     取值**，Step 1 Unknown 定档）；近无柄（无柄或叶柄很短——归几何侧记档）。
 *   - 脉型（High 弱层）：中脉亮带 + 侧脉 31.4 ≈ 2π·5（**侧脉 3–7 对 FRPS 直读
 *     中值——族内首个有对数锚的侧脉载波**）×0.32/0.18 中距弱表达；纸质叶透光
 *     0.32 家族中带（koelreuteria 纸质同档——链 ligustrum 0.21/camphor 0.22 革质
 *     弱端 < … < 0.32 < spectabilis 0.325 < 樱 0.33）+ 两面色差弱档（「无毛或
 *     下面沿中脉有微柔毛」——近无毛弱档）。
 *
 * 【皮 = 第 4 语言同系变体冷灰域（Step 1 裁定 5——zelkova「光滑 + 暖色剥落斑驳」
 *   同机制不同色域：基 #908d86 灰褐 + 剥落斑灰白 #b5b2aa × 内皮褐 #7a7268 双色域
 *   〔绝对线性赋值逐位落锚〕vs zelkova 橙锈暖域；19 系纯平滑不适用——剥落为
 *   identity 点〔无皮树〕；【工程设定无现实基准】——斑块尺度/密度 Unknown）】
 *   - 平滑主态零纹带零皮孔（第 18 系横纹皮孔带场整段不进；zelkova 平滑基底同型
 *     ——基调无独立微变采样，剥落斑系统为唯一近景采样面）+ roughness 0.63 平滑
 *     光泽档（spectabilis/micromalus 同型同值）。
 *   - 剥落斑块域（zelkova 斑域机制同型）：值噪声高带软阈值 smoothstep(0.60,0.72)
 *     斑域 × 斑内双色（独立第二采样 smoothstep(0.30,0.70) 双色混合）× 斑缘缝暗
 *     （薄片翘曲边缝——×0.10 弱档）。
 *   - **斑块密度随干径门控**（幼干近光滑→老干斑驳渐显——**中龄弱档 ×0.62**）：
 *     干径无 attribute → 以高度带代门控记档（老干带 1.40–2.80m——干段 + 下部骨架
 *     枝；4.2m 锚等比，3c 实测同步轮回调位）。
 *   - **小枝四棱翅状弱表达位**（四源 Verified——近景记档**不承重不进 shader**：
 *     横截面几何属性归几何侧，缺口候选⑤记档）；**小枝绿转微红端**（果帧弱读
 *     Inferred 弱档）：小枝绿 ×(0.86,1.05,0.80)·0.40 + 末梢微红 ×(1.05,0.93,
 *     0.90)·0.25 两档高度带门控（4.2m 锚等比：1.96/2.94 + 2.94/3.92）。
 *   - 老化路径除剥落斑外无记载不进（纵裂/沟洼不编造）；苔藓/地衣不做。
 *
 * 【风动两层 + 花叶双档（uv.y 域路由）】
 *   整树缓摆 ~0.19Hz / 顶部 ~3.5cm（aSeed 相位，hash 常数 115.917/86.711 与先例
 *   相位流去相关）+ 卡级快颤**两档**（uv.y ≥ 6.0 域开关）：**花序卡快颤中档
 *   （序轴硬无长梗——16–24 rad/s × ≤5mm 工程定档，vs micromalus 花簇卡长梗摆幅
 *   放大档 21–31 rad/s × ≤5.5mm：频率低于长梗档、幅值不放大）** / 叶卡中频中幅
 *   常档（14–20 rad/s × ≤5mm）；aBend 权重（卡根≈0 尖大）。**树高锚 4.2m 写死
 *   （×0.23810——简报冻结 slot-0 ≈4.2m 预定〔heightDomain 第四例：≤7m 双源上
 *   限 + 公园单干中龄典型带 3–5m 中值偏上；族内对照 micromalus 3.8/mume 5.5/
 *   spectabilis 6.0〕；3c 实测后偏差 >2% 归校准轮同步回调；摆幅 0.035 / 频率
 *   1.22 为绝对物理量不随锚联动）**。风动三档两卡同源不动（档间/卡间风相位一致
 *   = 身份一致）。
 *
 * 【分档记档（3 工厂；canopy 键维度 = level × preset，bark/depth = level）】
 *   - canopy blossom：花域 High = 序级 alpha（主轴列 + 侧枝列 + 团链）+ 朵级六瓣
 *     皱波色层（cos6θ + 皱缩双载波 + 长爪两段 + 蕊显性 + 心深缘浅渐变 + 蕾
 *     mauve + 序轴绿褐）；Mid/Low = 花域 SIMPLE（序级 alpha 同源 + 团级色统计——
 *     中距身份 = 锥形序剪影 + 均值紫团 + mauve 蕾点；朵级/蕊/爪/渐变近景子域随档
 *     去——rdl 恒 0.5 中点均值色）；叶域三档 = High 全形（包络 + 微凹 + 脉 + 叶
 *     团）/ Mid 齿带无——去叶脉/叶团（透射 High/Mid 保留——逆光绿晕中距读向）/
 *     Low 去透射片元零噪声（**叶 SDF 三档同一字符串——全缘零载波档位坍缩，
 *     ligustrum 先例**）。
 *   - canopy default：叶域 only（花域分支不编译，program 更瘦；叶域 GLSL 与
 *     blossom 逐字同源——叶身份跨卡恒定〔成叶同域零键控〕）。
 *   - bark：High/Mid = 剥落斑系统（斑域 + 双色 + 缝暗）+ 小枝两档（+High 干基暗
 *     化）；Low = 均值化 + 小枝绿档（远距剪影项），零噪声采样。
 *   - depth：**三档 GLSL 恒等（叶 SDF 单串 + 花域 SIMPLE 三档同体——档位坍缩
 *     void level，键仍分档，ligustrum 先例）** + 干皮实心守卫（aLeafRand ≡ 0 →
 *     step(0.0001) mix，platanus 先例）；**不随卡分叉**（v 域双分支恒在——
 *     Runtime 跨卡共享一份）。
 *   - customProgramCacheKey：'lagerstroemia:canopy'[:level][:blossom] /
 *     'lagerstroemia:bark'[:level] / 'lagerstroemia:canopy-depth'[:level]（12 键
 *     全异；lagerstroemia 前缀不与先例混缓存）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy blossom High 片元（域互斥取最重）：花路径 = 圆锥序 strand（4× sin-hash
 *     + 格点 ALU）≈ 6× + 朵级六瓣场（z⁶ 链 3 复乘 + z¹²/z¹⁸ 角通道 2 复乘）≈ 3×
 *     + 皱缩双载波/爪/蕊/蕾色合成 ≈ 2× ≈ **11×**（花型谱系第四式核心新面——谱系
 *     最重花路径，取叶路径〔≈7×〕之上）；叶路径 = 1× vnoise（叶团）3× + 全缘 SDF
 *     ≈1.5× + 脉 ≈1.5× + 透射/两面/hue ≈2× ≈ **8×**；Mid ≈ 6.5× / Low ≈ 3.5×；
 *   - bark High/Mid 片元 = 2× vnoise（斑域 + 斑内双色）6× + 门控/双色 ALU ≈ 1× ≈
 *     **7×**（zelkova 剥落斑同型带）/ Low ≈ 1×；
 *   - 深度片元 = 圆锥序 strand + 叶 SDF 纯 ALU ≈ **6.5×**，**零噪声采样**（SDF/
 *     花序字符串零 facVnoise——保护性约束，引入即深度编译暴雷）；
 *   - 顶点 = 两次 sin + 一次法线乘（uv.y 域开关 mix），无循环。
 *
 * 【镜像偏离记档（vs micromalus 复制源——简报明示项，非契约破例）】
 *   ① 双卡角色 cerasifera 型**第四例**（default = 叶域 only 绿叶满冠长季 / blossom
 *      = v 域全域夏花花叶同放混布）；缺省路由 = default。
 *   ② 色锚**八值**（vs micromalus 六值——皮剥落双色斑新增 exfoliateLight/
 *      exfoliateDark 两锚）冻结先行副本（profile 单源待合并对账①）。
 *   ③ 花序 SDF = **圆锥序卡新式**（花型谱系第四式——主轴列 + 侧枝列梳 + 沿列团
 *      链 + 锥形包络；vs micromalus/spectabilis 团簇卡斜枝列梳 + 伞房团链结构参
 *      数零改写路径**完全分源**：序轴竖直无剪切 + 级位/包络/双链朵粒为新结构）；
 *      朵级 = 六瓣 cos6θ（z⁶ 链）+ 全瓣面皱缩 + 长爪两段 + 蕊显性 + 心深缘浅
 *      （方向翻转第二例）五改写点。
 *   ④ 叶 SDF = ligustrum 对位复制 + 倒卵端变幅 + 微凹弱表达 + **零载波全缘三档
 *      同串**（vs micromalus 尖锐锯齿三档变体）。
 *   ⑤ 皮 = **第 4 语言冷灰变体**（剥落斑双色锚 + 干径门控中龄弱档；vs micromalus
 *      第 19 语言 spectabilis 变体直接复制）。
 *   ⑥ 树高锚 4.2m 写死（×0.23810）+ 皮门控带等比重算（老干带 1.40/2.80 + 小枝
 *      1.96/2.94/3.92）+ 冠基 1.6m 工程占位。
 *   ⑦ 无新顶点属性（rdl 纯 SDF 派生——vs micromalus aPetalRadial 顶点属性）。
 *
 * 【合并对账项（**①② 2026-10-04 收口**——profile 落地后本会话完成接线与恒等锁定；
 *   ③稳健性假设维持；④留 3c 同步轮）】
 *   ① **色锚八值〔已收口〕**：单源 = lagerstroemiaShapeProfile.LAGERSTROEMIA_
 *      PRESET_COLOR_ANCHORS（冻结接口①）——本文件八常量已改 import 再导出（测试
 *      锁 materials↔profile 双源恒等——与 micromalus 合并对账①同法）；
 *   ② **序卡宽域中值/冻结比〔已收口〕**：LAGERSTROEMIA_PANICLE_CARD 单源派生
 *      0.090625m（= mid(0.55,0.70) × mid(0.10,0.19)——profile 卡域，简报期真序域
 *      推定 0.084375 随卡域修正）+ ASP = 1/0.625 = 1.6——材质侧 s 归一分母与 t→s
 *      折算两处单源联动（测试锁 GLSL 字面 ↔ profile 派生恒等）；
 *   ③ **序 v 跨度 ≈1 域单位假设**：tl 周期 1.0 平移不变场对任意窗口稳健；若 3a
 *      采非 1 单位跨度需序体量/密度对账（vs micromalus 缺口⑦同位）；
 *   ④ 树高锚 4.2m 写死 + 冠基 1.6m 工程占位（3c Stage 实测同步轮回调——简报
 *      ±2% 对齐目标）。
 *
 * 【契约缺口候选（归 013 族级收口；本文件零公共抽象扩展）】
 *   ① 每序朵数 25–40 的统计近似（照片单帧 Inferred 带——GLSL 真值归属级数/朵距/
 *      存在率三参数统计实现，JS 镜像锁定中位带）；
 *   ② 朵级真实 alpha 裁切不做（影 pass 亚像素稳定 + M25 花覆盖带 [0.60,0.80] 起步
 *      保护——瓣形以色层表达，族判例记档取舍）；
 *   ③ 小枝四棱翅状（四源 Verified 横截面属性）——归几何侧（近景记档不承重不进
 *      shader）；
 *   ④ 干形扭曲 twist 轴 / 混生叶序对生对 / 花外缘层人口配比（0.55/0.40/0.05）——
 *      全归几何侧（3a 派遣面），材质侧零消费；
 *   ⑤ 剥落斑 cm 级尺度/形状/分布（Spec Unknown——NC State thin/peeling 定性承载
 *      【工程设定无现实基准】；像素取证归 3c/Step 4 校准轮）；
 *   ⑥ 秋相红叶（Bean's「autumn colouring invariably good」双源弱——辅位记档不进
 *      长季 default 卡；秋相卡线归族门候选）；
 *   ⑦ 果不建模第七例（任务书裁定 10——蒴果 1–1.3cm 亚像素 + 花果同窗张力记档归
 *      任务书）；
 *   ⑧ 蕊色照片弱证（花丝白绿-黄绿端 + 花药黄 Inferred）——工程档定值记档，Step 4
 *      校准轮可调；
 *   ⑨ 卡法线与 UP 非共线前提（近水平法线卡横向重建退化——3a 卡姿态契约项，合并
 *      对账项②同位）。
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
 *   双卡两行——**快颤两档取叶档**）归 3c 接线，meta swatch 归 3a——两者消费
 *   LAGERSTROEMIA_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { LAGERSTROEMIA_PANICLE_CARD, LAGERSTROEMIA_PRESET_COLOR_ANCHORS } from './lagerstroemiaShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`lagerstroemia 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（**合并对账② 2026-10-04 收口**：profile LAGERSTROEMIA_PANICLE_CARD
//    单源 import 派生——本段由简报期本地推定 0.084375 改为卡域派生 **0.090625**，
//    micromalus MCM_CARD_W_MID 同款接线）──────────────────────────────────────────

/**
 * 序卡宽域中值（横向归一分母）：= 宽长比域中值 × 序卡长域中值 = mid(0.55, 0.70) ×
 * mid(0.10, 0.19) = 0.625 × 0.145 = **0.090625m**（profile LAGERSTROEMIA_PANICLE_CARD
 * 单源派生——panicleLengthMin+span/2 × cardWidthLengthRatioMin+span/2；**合并对账项②
 * 已收口**：简报期按真序域 0.07–0.20m 推定 0.084375，profile 落地为卡域 0.10–0.19
 * 〔卡映射 ≈1.0 + 0.15m 锚带窗收档〕——s 归一分母应取实际建卡宽度域，随卡域单源修正；
 * 物理锚复验：朵径 0.185–0.220 s → 花径 3.35–3.99cm 四源带内 / 朵距 7.3–9.4mm 花梗
 * 3–15mm 带内 / 主轴列间距 9.4–10.3cm ≈ 一卡宽——几何侧改域即随动）。
 */
const LGR_CARD_W_MID =
  (LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioMin + LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioSpan / 2) *
  (LAGERSTROEMIA_PANICLE_CARD.panicleLengthMin + LAGERSTROEMIA_PANICLE_CARD.panicleLengthSpan / 2);
/**
 * 卡各向同性比（t 单位/s 单位物理换算）：序长/序宽 = 1/0.625 = **1.6**（宽长比域中值
 * 倒数——材质-几何冻结比；合并对账②收口：profile 单源 import 派生）。
 */
const LGR_CARD_ASP = 1 / (LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioMin + LAGERSTROEMIA_PANICLE_CARD.cardWidthLengthRatioSpan / 2);

// ── 色锚八值（冻结接口①——**单源 = lagerstroemiaShapeProfile 的
//    LAGERSTROEMIA_PRESET_COLOR_ANCHORS，本文件 import 消费**；合并对账① 2026-10-04
//    收口：profile 已落地，八值与简报冻结值逐位一致零偏差，本地冻结字面先行副本已替换
//    为 import——以下八常量为便捷再导出〔测试/3c 消费面〕，数值单源在 profile）───────

/** 花期卡基色：开瓣缘浅 #e1deeb（petalEdge——R−G = 3, B−R = +10 紫端特征轴；照片双问 缘 (225,222,235) 主读端） */
export const LAGERSTROEMIA_PETAL_EDGE_COLOR = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.petalEdge;
/** 开瓣心深 #c8bedc（petalCore——R−G = 10, B−R = +20；**心深缘浅径向双色深端——与 micromalus 缘深心浅方向相反记档**；照片双问 心 (200,190,220)） */
export const LAGERSTROEMIA_PETAL_CORE_COLOR = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.petalCore;
/** 蕾深 mauve #b5a3cf（bud——R−G = 18, B−R = +26 谱系链最紫端；蕾深于开瓣照片双问同向；亮度链 bud 173 < core 196 < edge 224） */
export const LAGERSTROEMIA_FLOWER_BUD_COLOR = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.bud;
/** 叶卡基色：成叶中绿 #55924d（leaf——G−R = 61 标准绿；Spec 成叶色文字缺口中绿工程档 Step 1 Unknown 定档——避开既有 24 冠色值全仓零碰撞） */
export const LAGERSTROEMIA_LEAF_CARD_COLOR = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.leaf;
/** 皮基色：灰褐 #908d86（bark——第 4 语言冷灰域；R−G = 3, |R−G| ≤ 5 平滑带低饱和；FRPS「树皮平滑，灰色或灰褐色」） */
export const LAGERSTROEMIA_BARK_COLOR = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.bark;
/** 剥落斑灰白 #b5b2aa（exfoliateLight——NC State「peeling, exfoliating」灰白新露端；【工程设定无现实基准】双色斑浅端） */
export const LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.exfoliateLight;
/** 内皮褐 #7a7268（exfoliateDark——「exposing hues of brown to gray」褐端；【工程设定无现实基准】双色斑深端） */
export const LAGERSTROEMIA_BARK_EXFOLIATE_DARK_COLOR = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.exfoliateDark;
/** 远距混相冠色 #cbbfd4（crownBlossom——紫粉混相端 R−G = 12, B−R = +9；3c CROWN_PRESETS blossom 行消费面，材质 GLSL 零消费） */
export const LAGERSTROEMIA_CROWN_BLOSSOM_COLOR = LAGERSTROEMIA_PRESET_COLOR_ANCHORS.crownBlossom;

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const petalEdgeLinear = new THREE.Color(LAGERSTROEMIA_PETAL_EDGE_COLOR);
const petalCoreLinear = new THREE.Color(LAGERSTROEMIA_PETAL_CORE_COLOR);
const budLinear = new THREE.Color(LAGERSTROEMIA_FLOWER_BUD_COLOR);
const leafLinear = new THREE.Color(LAGERSTROEMIA_LEAF_CARD_COLOR);
const exfLightLinear = new THREE.Color(LAGERSTROEMIA_BARK_EXFOLIATE_LIGHT_COLOR);
const exfDarkLinear = new THREE.Color(LAGERSTROEMIA_BARK_EXFOLIATE_DARK_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/bark 共用：同公式同相位同常数——皮叶同摆）────────────────────

/**
 * 风动顶点核心：整树缓摆（aSeed 个体相位）+ 卡级快颤两档（uv.y 域路由——花序卡
 * 快颤**中档**〔序轴硬无长梗：16–24 rad/s × ≤5mm 工程定档——vs micromalus 花簇卡
 * 长梗摆幅放大档 21–31 rad/s × ≤5.5mm：频率低于长梗档幅值不放大〕/ 叶卡中频中幅
 * 常档）。公式方法沿先例验收配方；数值记档：hash 常数 115.917/86.711（与先例相位
 * 流去相关）+ 树高锚 **4.2m 写死**（×0.23810——简报冻结 slot-0 ≈4.2m 预定
 * 〔heightDomain 第四例：≤7m 双源 + 公园单干中龄典型 3–5m 中值偏上〕；**同步轮
 * 纪律记档位：3c Stage 实测后偏差 >2% 归校准轮同步回调**；摆幅 0.035 / 频率
 * 1.22 为绝对物理量不随锚联动）。
 */
const LGR_WIND = /* glsl */ `
// lagerstroemia wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵树个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float lgrWindPhase = fract(sin(aSeed * 115.917 + 6.7) * 43758.5453);
float lgrWindH = clamp(position.y * 0.23810, 0.0, 1.0); // /4.2m 写死锚（简报冻结 slot-0 预定——与几何侧 heightDomain 对齐 ±2%；3c 实测偏差 >2% 归校准轮同步回调，模块头记档）
float lgrSway = lgrWindH * lgrWindH * 0.035 * sin(uTime * 1.22 + lgrWindPhase * 6.28318 + lgrWindH * 1.4); // 摆幅 0.035 / 频率 1.22（绝对物理量不随锚联动）
// 卡级快颤两档（uv.y 域路由——冻结 v 契约消费）：花序卡快颤中档（序轴硬无长梗——16–24 rad/s × ≤5mm 工程定档 vs micromalus 长梗放大档 21–31）/ 叶卡中频中幅常档（14–20 × ≤5mm）——幅值两档同 5mm（序轴硬无摆幅放大）
float lgrCardTier = step(6.0, uv.y); // 0 = 花序卡 / 1 = 叶卡
float lgrFlutterPhase = fract(sin((aSeed + aLeafRand) * 86.711 + 8.1) * 43758.5453);
float lgrFlutterW = mix(16.0 + 8.0 * lgrFlutterPhase, 14.0 + 6.0 * lgrFlutterPhase, lgrCardTier);
float lgrFlutter = aBend * 0.005 * sin(uTime * lgrFlutterW + lgrFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (lgrSway + lgrFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(lgrSway) * 0.18; // 摆动弧线下垂分量
transformed += objectNormal * lgrFlutter * 0.9; // 卡面沿法线微扑（皮组 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/bark 共用同一常量——皮组 aLeafRand/aBend 恒 0 契约） */
const LGR_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 叶 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴；全缘零载波三档同串〔ligustrum 先例〕）──

/**
 * 紫止单叶覆盖率（叶卡 uv：u 横 0–1 空间坐标 / v 域 [6,7) 归一 0 基 → 1 先端；
 * 长宽比 1.6–2.0:1 与近无柄归几何侧卡长/宽参数，SDF 只管包络）：ligustrum 对位
 * 复制 + 倒卵端变幅——椭圆↔阔矩圆↔倒卵逐叶变奏包络（指数 0.96–1.30——峰位
 * v 0.49–0.58 中带偏上〔倒卵端〕，vs ligustrum v^0.84 峰 0.438 偏基卵形）+ 基部
 * 阔楔形-近圆 → 先端短尖/钝逐叶变幅收口 + **微凹端弱表达**（~38% 叶 hash 门控
 * 顶中缝浅豁——FRPS「顶端短尖或钝形，有时微凹」；亚像素纪律域在弱表达不承重）
 * + **零载波全缘**（「not toothed/无齿语」三源——camphor/ligustrum 全缘谱位第三
 * 例；无齿载波无噪声无 cos；**零 facVnoise 引用是深度材质不挂噪声库的前提（引入
 * 即深度编译暴雷——保护性约束）**；返回近似符号距离的覆盖率坡（edge/0.04——单
 * 叶卡家族坡宽口径）。三档同一字符串（全缘无载波 → 无档间细节可去——档位坍缩
 * ligustrum 先例，键仍分档）。
 */
const LGR_LEAF_SDF = /* glsl */ `
float lgrLeafAlpha(vec2 lgrLUv, float lgrLRand) {
  vec2 lgrLP = vec2(lgrLUv.x - 0.5, lgrLUv.y);
  float lgrLPow = mix(0.96, 1.30, fract(lgrLRand * 3.617 + 0.35)); // 椭圆↔阔矩圆↔倒卵逐叶变奏（峰 v 0.49–0.58 中带偏上——FRPS「椭圆形、阔矩圆形或倒卵形」倒卵列序端；ligustrum v^0.84 偏基卵形对位改写）
  float lgrLEnvSin = sin(3.14159 * pow(clamp(lgrLP.y, 0.001, 0.999), lgrLPow));
  float lgrLApx = 1.04 + 0.22 * fract(lgrLRand * 5.317 + 0.29); // 先端变指数逐叶 [1.04, 1.26]（钝 → 短尖——FRPS「顶端短尖或钝形」双态变幅）
  float lgrLEnv = 0.5 * pow(lgrLEnvSin, mix(0.78, lgrLApx, smoothstep(0.30, 0.94, lgrLP.y))); // 基部阔楔形-近圆 0.78（FRPS「基部阔楔形或近圆形」）→ 先端短尖-钝
  // 微凹端弱表达（「有时微凹」——~38% 叶 hash 门控 + 顶中缝浅豁 0.030：宽 0.055 内 × 顶段 0.955+；亚像素纪律域在弱表达不承重）
  float lgrLRetuse = (1.0 - smoothstep(0.0, 0.055, abs(lgrLP.x))) * smoothstep(0.955, 0.995, lgrLP.y) * step(0.62, fract(lgrLRand * 7.313 + 0.51));
  float lgrLEdge = lgrLEnv - 0.030 * lgrLRetuse - abs(lgrLP.x); // 全缘零载波（camphor/ligustrum 全缘谱位第三例——无齿无噪声无 cos）
  return clamp(lgrLEdge / 0.04 + 0.5, 0.0, 1.0); // 坡宽 0.04（单叶卡家族 AA 口径）
}
`;

// ── 圆锥序卡 SDF（表面材质与深度材质共用——单一来源，禁复制粘贴）────────────────────

/**
 * 圆锥序卡结构核心（花型谱系第四式——方案 A 平移不变全 ALU 零噪声）：横向重建
 * lgrFSpread + 三层结构 lgrFStrand（主轴列 + 侧枝列梳 + 沿列团链 + 锥形包络）。
 * 返回合成 edge（近似符号距离）；**out 五通道 = 朵级色场输入（最近朵归属 hash/
 * 朵内坐标/朵粒半径/序内竖向 tl）+ 结构骨架罩 skel**——单返回主值 + out 通道无条
 * 件覆写（X4000 口径——哑元调用零回读安全，koe/micromalus 先例）。v 采原始域坐标
 * （平移不变场——序周期 1.0 = 卡 v 跨度 ≈1 域单位假设，合并对账项③）。
 */
const LGR_FLOWER_STRAND = /* glsl */ `
// 横向坐标重建（方案 A）：花序卡 uv.u = 逐卡相位（序内同值，非空间坐标——011.6 教训），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/序卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——卡法线与 UP 非共线为几何侧卡姿态前提；±号对 |s| 结构无关）。表面/深度两材质
// 同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float lgrFSpread(vec3 lgrFWPos, vec3 lgrFWNrm) {
  return dot(lgrFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), lgrFWNrm))) / ${fmt(LGR_CARD_W_MID)};
}
// 三层结构（Step 1 裁定 2）：①主轴列（竖直——序轴竖直读向，无剪切）+ 侧枝列梳（2–4 级 hash
// + 锥形包络宽基窄顶 pow0.62 + 微垂 droop 斜率）②沿列团链（侧枝链 + 主轴顶链双链——朵粒
// 25–40/序 hash 位；朵距基段密化 = 低级枝分枝密读向）③锥形包络 + 参差收边（逐级 reach hash ±
// + 95% 朵/92% 级存在断口）。全 ALU 零噪声（inline sin-hash——深度同源红线）。
float lgrFStrand(float lgrFS, float lgrFT, float lgrFPh, out float lgrFBh, out vec2 lgrFBp, out float lgrFBRt, out float lgrFSkel, out float lgrFTl) {
  lgrFBh = 0.0; lgrFBp = vec2(1.0, 0.0); lgrFBRt = 0.19; lgrFSkel = 0.0; lgrFTl = 0.0; // 无条件覆写基线（X4000 口径——结构外中性）
  // ① 主轴列梳：竖直主轴间距 1.04–1.14 s 单位（≈一卡一序——序卡宽域中值归一）；逐卡相位错位（u 相位通道）
  float lgrFSig = 1.04 + 0.10 * fract(lgrFPh * 9.1 + 0.27);
  float lgrFU = lgrFS - lgrFPh * 0.63;
  float lgrFTc = lgrFU / lgrFSig;
  float lgrFK = floor(lgrFTc + 0.5);
  float lgrFL = (lgrFTc - lgrFK) * lgrFSig; // 距最近主轴有符号横向距离（s 单位）
  float lgrFH = fract(sin(lgrFK * 297.3 + 23.7 + lgrFPh * 9.1) * 43758.5453); // 逐序 hash
  lgrFTl = fract(lgrFT - fract(lgrFH * 3.13)); // 序内竖向局部坐标（0 = 序基 → 1 = 序顶；周期 1.0 平移不变——卡 v 跨度 ≈1 域单位假设）
  float lgrFAxisW = 0.026 + 0.010 * fract(lgrFH * 7.17); // 主轴带宽（序轴硬——中轴被柔毛细轴；vs 花簇卡细带连枝）
  float lgrFAxis = lgrFAxisW - abs(lgrFL);
  // ①b 侧枝列梳：2–4 级（hash）锥形分布 + 微垂斜线（侧枝自轴向外斜展微下垂——序轴竖直-微垂读向）
  float lgrFNlv = 2.0 + floor(2.0 * fract(lgrFH * 5.17)); // 2/3/4 级侧枝（照片双问 main axis + 2–4 级）
  float lgrFLvs = 1.0 / (lgrFNlv + 0.72); // 级位步距（顶部留轴尖段）
  float lgrFLvj = floor(lgrFTl / lgrFLvs + 0.44);
  float lgrFLvc = (lgrFLvj + 0.44) * lgrFLvs; // 最近级位 tl
  float lgrFLvh = fract(sin((lgrFK * 7.0 + lgrFLvj) * 311.7 + lgrFPh * 5.3) * 43758.5453); // 逐级 hash
  float lgrFReach = 0.31 * pow(max(0.0, 1.0 - lgrFLvc), 0.62) * (0.88 + 0.22 * fract(lgrFLvh * 5.11)); // ③锥形包络（宽基窄顶 subpyramidal——pow0.62 锥度 + 逐级参差 ±）
  float lgrFDroop = 0.10 + 0.08 * fract(lgrFLvh * 7.31); // 微垂斜率（t/s——侧枝斜展下垂）
  float lgrFLatD = abs(lgrFTl - lgrFLvc + lgrFDroop * abs(lgrFL)) * ${fmt(LGR_CARD_ASP)}; // 距侧枝斜线（s 单位——ASP t→s 折算）
  float lgrFLatHalf = 0.020 + 0.010 * fract(lgrFLvh * 9.13); // 侧枝带半宽
  float lgrFLatIn = smoothstep(0.0, 0.03, lgrFReach - abs(lgrFL)) * step(0.08, fract(lgrFLvh * 3.71)); // 包络门控 + 92% 级有侧枝（缺席 = 参差断口）
  float lgrFLat = mix(-1.0, lgrFLatHalf - lgrFLatD, lgrFLatIn);
  // ② 沿列团链——侧枝链（朵距基段密化：低级枝分枝密读向——序基段 bsp ×0.48）
  float lgrFBspBase = 0.080 + 0.024 * fract(lgrFLvh * 9.07);
  float lgrFBsp = mix(lgrFBspBase * 0.48, lgrFBspBase, smoothstep(0.30, 0.55, lgrFLvc)); // 朵距（s 单位——花梗 3–15mm FRPS 尺度带：0.080–0.104 s × 0.090625 = 7.3–9.4mm）
  float lgrFBk = floor(abs(lgrFL) / lgrFBsp + 0.5);
  float lgrFBuj = (lgrFBk + 0.15 + 0.7 * fract(lgrFLvh * 4.17 + lgrFBk)) * lgrFBsp; // 朵位沿枝 hash 抖动
  float lgrFBhc = fract(sin((lgrFK * 13.7 + lgrFBk * 71.3 + lgrFLvj * 7.0) + lgrFPh * 9.1) * 43758.5453); // 逐朵 hash（侧枝链——局部名 hc 避让 out 通道）
  float lgrFBt = lgrFLvc - lgrFDroop * lgrFBuj + (lgrFBhc - 0.5) * 0.05; // 朵心竖向（含抖动）
  float lgrFBd = length(vec2(abs(lgrFL) - lgrFBuj, (lgrFTl - lgrFBt) * ${fmt(LGR_CARD_ASP)})); // 朵心距（s 单位）
  float lgrFBRtc = 0.185 + 0.035 * fract(lgrFBhc * 5.13); // 朵粒半径（花径 3–4cm 四源/序卡宽 9.1cm 直读——0.185–0.220 s × 2 × 0.090625 = 3.35–3.99cm 带内中上段；局部名 Rtc 避让 out 通道）
  float lgrFBIn = lgrFLatIn * step(0.05, fract(lgrFBhc * 3.19)) * smoothstep(0.0, 0.02, lgrFReach - lgrFBuj); // 枝上 + 95% 朵存在 + 包络内（参差收边源）
  float lgrFBlob = mix(-1.0, lgrFBRtc - lgrFBd, lgrFBIn);
  // ②b 主轴顶链（轴端成序读向——上段沿轴朵链；基段归侧枝；**止于轴尖裸段** 1−ss(0.82,0.88,at)
  //    ——与级位步距「顶部留轴尖段」同款设计语：subpyramidal 窄顶收口，宽基窄顶锥形读向承重）
  float lgrFAbsp = 0.12 + 0.025 * fract(lgrFH * 8.13);
  float lgrFAk = floor(lgrFTl / lgrFAbsp + 0.5);
  float lgrFAh = fract(sin((lgrFK * 17.3 + lgrFAk * 53.1) + lgrFPh * 9.1) * 43758.5453); // 逐朵 hash（轴链）
  float lgrFAt = (lgrFAk + 0.2 + 0.6 * fract(lgrFAh * 3.17)) * lgrFAbsp;
  float lgrFAd = length(vec2(lgrFL, (lgrFTl - lgrFAt) * ${fmt(LGR_CARD_ASP)}));
  float lgrFARt = 0.185 + 0.035 * fract(lgrFAh * 5.13);
  float lgrFAIn = smoothstep(0.10, 0.18, lgrFAt) * (1.0 - smoothstep(0.82, 0.88, lgrFAt)) * step(0.05, fract(lgrFAh * 3.19)); // 上段门控 + 轴尖裸段封顶 + 95% 朵存在
  float lgrFAxisBlob = mix(-1.0, lgrFARt - lgrFAd, lgrFAIn);
  // 结构骨架罩（序轴 + 侧枝带——序轴/花梗绿褐细位消费通道）+ 朵级最近朵归属（edge 大者为朵主——链归属）
  lgrFSkel = max(smoothstep(-0.004, 0.004, lgrFAxis), lgrFLatIn * smoothstep(-0.004, 0.004, lgrFLat));
  float lgrFAx = step(lgrFBlob, lgrFAxisBlob); // 1 = 主轴朵
  lgrFBh = mix(lgrFBhc, lgrFAh, lgrFAx);
  lgrFBRt = mix(lgrFBRtc, lgrFARt, lgrFAx);
  lgrFBp = mix(vec2(lgrFL - sign(lgrFL) * lgrFBuj, (lgrFTl - lgrFBt) * ${fmt(LGR_CARD_ASP)}), vec2(lgrFL, (lgrFTl - lgrFAt) * ${fmt(LGR_CARD_ASP)}), lgrFAx); // 朵内坐标（s 单位，ASP 折算）
  return max(max(lgrFAxis, lgrFLat), max(lgrFBlob, lgrFAxisBlob)); // 合成 edge（坡宽 0.03 序缘级——花卡同档）
}
`;

/**
 * 圆锥序覆盖率（High 全形）：alpha = 序级三层结构（主轴列 + 侧枝列 + 团链——
 * 单一来源核心 lgrFStrand）；朵级六瓣皱波场为**色层**（cen 蕊环 / stm 药点
 * fringe / bud 蕾罩 / var 逐朵深浅谱位 / tint 皱缩明暗+瓣谷+缘参差 / **rdl 朵内
 * 径向坐标 0→1〔0 = 朵心〔深端〕→ 1 = 瓣缘〔浅端〕——心深缘浅消费端，方向与
 * micromalus 相反冻结接口①记档〕** / claw 长爪域罩——不影响 alpha：朵级真实
 * 裁切破影 pass 亚像素稳定 + 拉低 M25 花覆盖，族判例）。六瓣极坐标免 atan（复数
 * 幂 z→z²→z³→z⁶ 链——瓣数 5→6 族内首变；cos6/sin6 双通道）；角向 12θ 载波
 * 三角展开免 atan；蕊点 18θ（z¹²×z⁶）。out 参七通道无条件覆写（X4000 口径——
 * 深度调用以哑元接收）。零 facVnoise（深度同源红线）。
 */
const LGR_FLOWER_ALPHA = /* glsl */ `
float lgrFlowerAlpha(vec2 lgrFUv, float lgrFS, float lgrFBudFrac, out float lgrFCen, out float lgrFStm, out float lgrFBud, out float lgrFVar, out float lgrFTint, out float lgrFRdl, out float lgrFClaw) {
  lgrFCen = 0.0; lgrFStm = 0.0; lgrFBud = 0.0; lgrFVar = 0.0; lgrFTint = 1.0; lgrFRdl = 0.5; lgrFClaw = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性：rdl 0.5 = 径向渐变中点均值色）
  float lgrFT = lgrFUv.y; // 原始域坐标（平移不变场——卡内任意 v 窗口统计等价）
  float lgrFPh = lgrFUv.x; // 逐卡相位（几何冻结契约）
  float lgrFBh; vec2 lgrFBp; float lgrFBRt; float lgrFSkel; float lgrFTl;
  float lgrFEdge = lgrFStrand(lgrFS, lgrFT, lgrFPh, lgrFBh, lgrFBp, lgrFBRt, lgrFSkel, lgrFTl);
  float lgrFD = length(lgrFBp); // 距朵心（s 单位）
  float lgrFIn = step(lgrFD, lgrFBRt) * step(0.05, fract(lgrFBh * 3.19)); // 朵内（最近朵盘内 + 朵存在 hash）
  // 蕾/开 hash 子域（蕾深 mauve→开瓣时相 + 序顶富集 ×1.35——圆锥序自基向顶开放读向）
  float lgrFBudOn = step(fract(lgrFBh * 5.31), lgrFBudFrac * (1.0 + 0.35 * smoothstep(0.45, 0.95, lgrFTl)));
  // 六瓣场（z⁶ 复数幂免 atan——瓣数 5→6 族内首变）+ 逐朵旋转
  float lgrFRot = fract(lgrFBh * 7.91) * 6.28318; // 逐朵旋转（与存在/蕾 hash 去相关）
  float lgrFCR = cos(lgrFRot);
  float lgrFSR = sin(lgrFRot);
  vec2 lgrFZ = vec2(lgrFBp.x * lgrFCR + lgrFBp.y * lgrFSR, lgrFBp.y * lgrFCR - lgrFBp.x * lgrFSR); // 朵内旋转
  vec2 lgrFZ2 = vec2(lgrFZ.x * lgrFZ.x - lgrFZ.y * lgrFZ.y, 2.0 * lgrFZ.x * lgrFZ.y);
  vec2 lgrFZ3 = vec2(lgrFZ2.x * lgrFZ.x - lgrFZ2.y * lgrFZ.y, lgrFZ2.x * lgrFZ.y + lgrFZ2.y * lgrFZ.x);
  vec2 lgrFZ6 = vec2(lgrFZ3.x * lgrFZ3.x - lgrFZ3.y * lgrFZ3.y, 2.0 * lgrFZ3.x * lgrFZ3.y);
  float lgrFR2 = max(dot(lgrFBp, lgrFBp), 0.000001);
  float lgrFR6 = lgrFR2 * lgrFR2 * lgrFR2;
  float lgrFCos6 = lgrFZ6.x / lgrFR6; // cos6θ（六瓣角载波——朵心 0 除守卫）
  float lgrFSin6 = lgrFZ6.y / lgrFR6; // sin6θ（角向载波/蕊点免 atan 第二通道）
  float lgrFPet = 0.5 + 0.5 * lgrFCos6; // 六瓣波（峰 = 瓣心 / 谷 = 瓣间）
  // 长爪域两段（爪 6–9mm 占瓣长 1/3–1/2 FOC 直读——爪域界 0.34–0.50 逐朵 hash；两段 smoothstep 过渡）
  float lgrFRr0 = clamp(lgrFD / lgrFBRt, 0.0, 1.4); // 裸径向（朵粒半径归一——蕊缘 fringe 越界保留）
  float lgrFClawR = 0.34 + 0.16 * fract(lgrFBh * 6.71); // 爪域界（瓣长 1/3–1/2——FOC「including claw 6-9 mm」/瓣 1.2–2cm 直读带）
  float lgrFPetClaw = 0.30 + 0.24 * pow(lgrFPet, 0.75); // 爪段半径场（基部狭缩——窄条深谷幅 0.24）
  float lgrFPetBody = 0.52 + 0.42 * pow(lgrFPet, 0.40); // 瓣身扩展段（圆瓣端圆——orbicular-obovate 两形并载主形中位；pow 0.40 抬平瓣峰带〔0.60 → 瓣峰带内半径摆幅 0.039 越平滑锚 0.03；0.40 = 0.026 带内〕端圆读向）
  float lgrFPetR = mix(lgrFPetClaw, lgrFPetBody, smoothstep(lgrFClawR * 0.80, lgrFClawR * 1.10, lgrFRr0)); // 两段瓣形（爪狭缩 → 瓣身扩展）
  // 全瓣面皱缩载波（crimped entire surface 四源——径向×角向双载波 + 缘参差；vs cerasifera 缘波档/persica 皱波缘档：全瓣面强度档）
  float lgrFSin12 = 2.0 * lgrFSin6 * lgrFCos6; // sin12θ（三角展开免 atan）
  float lgrFCos12 = 2.0 * lgrFCos6 * lgrFCos6 - 1.0; // cos12θ
  float lgrFCPhi = lgrFRr0 * 9.4 + lgrFBh * 6.28;
  float lgrFCrimpA = lgrFSin12 * cos(lgrFCPhi) + lgrFCos12 * sin(lgrFCPhi); // 角向 12θ 载波（瓣向波纹）
  float lgrFCrimpR = sin(lgrFRr0 * 21.7 + lgrFBh * 6.28); // 径向载波（沿瓣长涟漪 ~3.5 波）
  float lgrFCrimp = 0.5 + 0.5 * (0.62 * lgrFCrimpR + 0.38 * lgrFCrimpA); // 双载波合成
  // 色通道：蕊显性域层（蕊长超瓣双问承重——蕊域扩大档 vs 族内蕊弱表达）/ 蕾罩（mauve 端绝对混合）/ 逐朵深浅谱位 / 皱缩明暗+瓣谷+缘参差 / 朵内径向坐标 / 长爪域罩
  float lgrFStRing = smoothstep(0.24, 0.36, lgrFRr0) * (1.0 - smoothstep(0.78, 0.98, lgrFRr0)); // 蕊环带（越过瓣谷界——蕊长超瓣读向）
  lgrFCen = lgrFStRing * (0.35 + 0.65 * (1.0 - lgrFPet)) * lgrFIn * (1.0 - lgrFBudOn); // 蕊环（瓣间谷富集——蕊自心穿出无瓣遮挡位）
  vec2 lgrFZ12 = vec2(lgrFCos12, lgrFSin12); // 单位 z¹²（归一复乘免除法）
  vec2 lgrFZ18 = vec2(lgrFZ12.x * lgrFCos6 - lgrFZ12.y * lgrFSin6, lgrFZ12.x * lgrFSin6 + lgrFZ12.y * lgrFCos6); // (cos18θ, sin18θ)
  lgrFStm = lgrFIn * (1.0 - lgrFBudOn) * pow(max(0.0, 0.5 + 0.5 * lgrFZ18.x), 3.0) * lgrFStRing; // 药点 fringe（18θ 点列——36–42 蕊可辨读向）
  float lgrFBudR = 0.10 + 0.025 * fract(lgrFBh * 9.13); // 蕾盘半径（朵粒 ~0.55——蕾小于开朵）
  lgrFBud = (1.0 - smoothstep(lgrFBudR, lgrFBudR + 0.03, lgrFD)) * lgrFIn * lgrFBudOn; // 蕾盘（mauve 端——蕾深于开瓣双色时相蕾端）
  lgrFVar = lgrFIn * fract(lgrFBh * 4.71); // 逐朵深浅谱位（紫端微移——不越蕾端 B−R +26）
  lgrFTint = lgrFIn * (0.86 + 0.22 * lgrFCrimp) * mix(0.88, 1.0, pow(lgrFPet, 0.5)) // 全瓣面皱缩明暗（crepe 载波）+ 瓣谷微暗
    - 0.10 * lgrFIn * lgrFCrimpR * smoothstep(0.78, 1.05, lgrFRr0) // 缘参差（皱缩缘暗化读向）
    + (1.0 - lgrFIn); // 结构外中性 1.0
  lgrFRdl = mix(0.5, clamp(lgrFD / max(lgrFBRt * lgrFPetR, 0.001), 0.0, 1.0), lgrFIn); // 朵内径向坐标 0→1（0 = 朵心〔深端〕→ 1 = 瓣缘〔浅端〕——心深缘浅消费端；结构外 0.5 中性中点）
  lgrFClaw = lgrFIn * (1.0 - lgrFBudOn) * (1.0 - smoothstep(lgrFClawR * 0.85, lgrFClawR * 1.15, lgrFRr0)); // 长爪域罩（开朵爪段——基部狭缩爪条读向；蕾无爪）
  return clamp(lgrFEdge / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（序缘级——koe/yedoensis/spectabilis/micromalus 花卡同档）
}
`;

/**
 * 圆锥序覆盖率（Mid/Low 简版）：alpha 核心（三层结构）与 High 逐字同源（lgrFStrand
 * 单一来源）；朵级六瓣皱波场随档去（中距朵级亚像素——序级锥形剪影 = 中距身份），
 * 色通道降为团级统计（var = 团内深浅谱位 / bud = 团级蕾染弱层 / **rdl 恒 0.5 中点
 * 均值色**——径向渐变为近景层随档去；**蕊/爪/皱缩近景子域随档去**——族判例）。
 * 深度材质按档取用本版（影 texel ~16cm 下朵级不可辨——影 pass 不吃朵级账）。
 */
const LGR_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float lgrFlowerAlpha(vec2 lgrFUv, float lgrFS, float lgrFBudFrac, out float lgrFCen, out float lgrFStm, out float lgrFBud, out float lgrFVar, out float lgrFTint, out float lgrFRdl, out float lgrFClaw) {
  lgrFCen = 0.0; lgrFStm = 0.0; lgrFBud = 0.0; lgrFVar = 0.0; lgrFTint = 1.0; lgrFRdl = 0.5; lgrFClaw = 0.0; // rdl 0.5 = 径向渐变中点（中距开瓣 = 心深缘浅混相均值紫——近景层随档去）
  float lgrFT = lgrFUv.y;
  float lgrFPh = lgrFUv.x;
  float lgrFBh; vec2 lgrFBp; float lgrFBRt; float lgrFSkel; float lgrFTl;
  float lgrFEdge = lgrFStrand(lgrFS, lgrFT, lgrFPh, lgrFBh, lgrFBp, lgrFBRt, lgrFSkel, lgrFTl);
  // 团级色通道（朵级场随档去——中距身份 = 序级锥形剪影 + 均值紫团 + mauve 蕾点）
  float lgrFHb2 = fract(lgrFT * 11.9 + lgrFS * 7.7 + lgrFPh * 9.4); // 团位近似 hash（轻量——色统计不承形）
  float lgrFIn2 = step(0.0, lgrFEdge);
  lgrFVar = lgrFIn2 * fract(lgrFHb2 * 4.71); // 团内深浅谱位
  lgrFBud = lgrFIn2 * step(fract(lgrFHb2 * 5.31), lgrFBudFrac * 0.7); // 团级蕾染（弱层）
  return clamp(lgrFEdge / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 双分支 + 实心守卫（冠卡影深度材质的域路由）：v≥6.0 叶域（aLeafRand>0
 * → 叶 SDF；干皮组 rand≡0 → 实心守卫——platanus 恒等 attribute 先例）；v<6.0 花
 * 序卡 alpha（SIMPLE 版——影 pass 不吃朵级账）。**不随卡分叉**（v 域双分支恒在
 * ——Runtime 跨卡共享一份深度材质，koe「深度色无关」先例）。单返回形态 + 声明处
 * 初始化（T021.8 X4000 修复口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest
 * 误裁影几何）。
 */
const LGR_DEPTH_ALPHA = /* glsl */ `
float lgrDepthAlpha(vec2 lgrUv, float lgrRand) {
  float lgrD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径）
  if (lgrUv.y >= 6.0) {
    lgrD = mix(1.0, lgrLeafAlpha(vec2(lgrUv.x, clamp((lgrUv.y - 6.0) / 0.97, 0.001, 0.999)), lgrRand), step(0.0001, lgrRand)); // 叶卡裁切（干皮守卫 rand≡0）
  } else {
    float lgrDCen = 0.0; float lgrDStm = 0.0; float lgrDBud = 0.0; float lgrDVar = 0.0; float lgrDTint = 1.0; float lgrDRdl = 0.5; float lgrDClaw = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe/micromalus 先例）
    lgrD = mix(1.0, lgrFlowerAlpha(vec2(lgrUv.x, lgrUv.y), lgrFSpread(vTreePos, vCardNrm), 0.26, lgrDCen, lgrDStm, lgrDBud, lgrDVar, lgrDTint, lgrDRdl, lgrDClaw), step(0.0001, lgrRand)); // 花序卡裁切（色通道哑元）
  }
  return lgrD;
}
`;

// ── 叶域体（default/blossom 两卡共享段——叶身份跨卡恒定，成叶同域零键控）──────────

/** 叶片元头（<map_fragment> 后注入；v 域归一 (v−6.0)/0.97——顶边 0.03 安全边） */
const LGR_LEAF_HEAD = /* glsl */ `
// lagerstroemia:leaf —— 全缘 SDF 裁切 + 逐叶变奏（叶域 v∈[6,7) 归一——冻结 v 契约消费）
float lgrLAlpha = lgrLeafAlpha(vec2(vUv.x, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999)), vLeafRand);
diffuseColor.a = lgrLAlpha;
lgrCardAlpha = lgrLAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${v3(leafLinear)}; // 成叶中绿基（绝对赋值——花/叶两域并存的冠卡材质结构；成叶同域零键控——夏花无幼叶相）
// 逐叶身份（aLeafRand）：色相两端（冷绿 ↔ 暖黄绿——中绿带变幅；通道摆幅 ≤15% 纪律）+ 明度 ±6.5%
vec3 lgrLHue = mix(vec3(0.95, 1.00, 1.05), vec3(1.06, 1.04, 0.90), fract(vLeafRand * 5.831 + 0.37));
float lgrLLuma = 0.91 + 0.13 * fract(vLeafRand * 3.917 + 0.53);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；采样偏移与先例去相关） */
const LGR_LEAF_CLUMP = /* glsl */ `
// 冠内：中频叶团斑块（波长 ≈1/1.08 ≈ 0.93m ≈ 团块 1/6–1/12 冠幅〔4.2m 档〕——叶幕层叠复合质感；采样偏移与先例去相关）
lgrClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.71, vTreePos.y - vTreePos.z * 0.57) * 1.08 + vec2(57.1, 39.3));
`;

/** 冠内竖向自遮蔽（三档共用——颜色层次保留面；冠基 1.6m 工程占位锚——3c 同步轮记档位） */
const LGR_LEAF_SHADE = /* glsl */ `
float lgrLShade = clamp((vTreePos.y - 1.6) / 1.30, 0.0, 1.0); // 冠基 ≈1.6m 工程占位（4.2m 写死档 0.38 挂高段读向——spectabilis 2.3/6.0 等比；3c 未出冠基实测占位保留，同步轮回调位见模块头）；带宽 1.30 等比缩放
`;

/** High 专属：脉型（中脉亮带 + 侧脉斜伸——**侧脉 3–7 对 FRPS 直读中值 5：载波
 *  31.4 ≈ 2π·5 族内首个有对数锚**；纸质叶中距档弱表达）。纯 ALU。 */
const LGR_LEAF_VEIN = /* glsl */ `
// 叶脉（侧脉 3–7 对 FRPS 直读——载波 31.4 ≈ 2π·5 中值对数；纸质叶两面稍凸弱表达档）：
// 中脉亮带 + 羽状侧脉斜伸（纤细不达缘）；纯 ALU
vec2 lgrLVP = vec2(vUv.x - 0.5, clamp((vUv.y - 6.0) / 0.97, 0.001, 0.999));
float lgrLVeinMid = 1.0 - smoothstep(0.012, 0.040, abs(lgrLVP.x)); // 中脉带（平顶加宽——家族口径）
float lgrLVeinLat = pow(max(0.0, sin(lgrLVP.y * 31.4 - abs(lgrLVP.x) * 24.0 + (vLeafRand - 0.5) * 0.6)), 5.0)
  * (1.0 - lgrLVeinMid)
  * smoothstep(0.035, 0.10, lgrLVP.y) * (1.0 - smoothstep(0.82, 0.92, lgrLVP.y)); // 侧脉斜伸（纤细不达缘；椭圆-倒卵分布带）
`;

/** High 专属：合成（叶团乘子 + 脉两件调制——弱表达 0.32/0.18） */
const LGR_LEAF_MUL_HIGH = /* glsl */ `
vec3 lgrLMul = lgrLHue * lgrLLuma * (0.80 + 0.20 * lgrLShade) * (0.94 + 0.12 * lgrClumpR); // shade 地板 0.80（沿先例宏距暗叶可读性口径）
lgrLMul = mix(lgrLMul, lgrLMul * vec3(1.42, 1.20, 1.06), lgrLVeinMid * 0.32 + lgrLVeinLat * 0.18); // 中脉身份层 + 侧脉弱层（淡绿亮读向）
diffuseColor.rgb *= lgrLMul;
`;

/** Mid/Low：合成（去叶团/脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const LGR_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 lgrLMul = lgrLHue * lgrLLuma * (0.80 + 0.20 * lgrLShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= lgrLMul;
`;

/** 叶背淡绿弱档（三档共用，纯 ALU 零采样零分支——FRPS「无毛或下面沿中脉有微柔毛」
 *  成叶近无毛 → 弱档沿 micromalus/spectabilis） */
const LGR_LEAF_BACK = /* glsl */ `
// 叶背淡绿弱档（近无毛——弱档；沿 micromalus (1.04,1.06,1.02) 同档）：gl_FrontFacing 区分背面（背面法线由 three 双面光照自动翻转，
// 只调固有色）；两面糙度差 +0.04（中脉微柔毛最弱档——见 roughnessmap 注入）；纯 ALU 零采样零分支
diffuseColor.rgb *= mix(vec3(1.04, 1.06, 1.02), vec3(1.0), float(gl_FrontFacing));
`;

// ── 花域体（blossom 卡专属段）────────────────────────────────────────────────────

/** 花域头（alpha 调用 + 冠面粉晕带场；High/Mid/Low 同体——档差在 lgrFlowerAlpha 变体） */
const LGR_FLOWER_HEAD = /* glsl */ `
// lagerstroemia:flower —— 圆锥序卡 SDF 裁切（方案 A 平移不变——v<6.0 花序域，冻结 v 契约消费）
float lgrFBudFrac = 0.20 + 0.12 * (0.5 + 0.5 * sin(vTreePos.x * 0.83 + vTreePos.z * 0.47) * sin(vTreePos.y * 0.55 - vTreePos.x * 0.38 + 2.3)); // 冠面粉晕带（ALU 低频场调制蕾比基带 0.20–0.32——蕾 mauve→开瓣双色时相带，沿 spectabilis/micromalus 常档）
float lgrFCen; float lgrFStm; float lgrFBud; float lgrFVar; float lgrFTint; float lgrFRdl; float lgrFClaw;
float lgrFAlpha = lgrFlowerAlpha(vUv, lgrFSpread(vTreePos, vCardNrm), lgrFBudFrac, lgrFCen, lgrFStm, lgrFBud, lgrFVar, lgrFTint, lgrFRdl, lgrFClaw);
diffuseColor.a = lgrFAlpha;
lgrCardAlpha = lgrFAlpha; // 跨 include 域变量（透光消费）
`;

/** 花域色合成（**心深缘浅径向双色〔方向与 micromalus 相反记档〕** × 逐朵谱位 ×
 *  皱缩明暗 → 长爪域微暗 → 蕊显性〔丝白绿→药黄〕→ 蕾 mauve 绝对混合 → 序轴/
 *  侧枝绿褐细位——三档同体；色锚常量 = 冻结接口①八值先行副本直进 GLSL 绝对赋值） */
const LGR_FLOWER_COLOR = /* glsl */ `
// 开瓣基色 = 心深缘浅朵内径向双色（冻结接口①——方向与 micromalus 缘深心浅相反记档：
// rdl 0 = 朵心深 #c8bedc → 1 = 瓣缘浅 #e1deeb；pow 0.92 近线性——照片双问 心 (200,190,220) → 缘 (225,222,235)；
// 亮度链 bud 173 < core 196 < edge 224——蕾最深 → 心 → 缘浅）
vec3 lgrFCol = mix(${v3(petalCoreLinear)}, ${v3(petalEdgeLinear)}, pow(lgrFRdl, 0.92));
lgrFCol = mix(lgrFCol, lgrFCol * vec3(0.96, 0.95, 1.01), lgrFVar); // 逐朵深浅谱位（紫端微移——不越蕾端 B−R +26）
lgrFCol *= vec3(lgrFTint); // 全瓣面皱缩明暗（crepe 双载波）+ 瓣谷微暗 + 缘参差（High；Mid/Low 恒 1.0 中性）
lgrFCol = mix(lgrFCol, lgrFCol * vec3(0.88, 0.86, 0.94), lgrFClaw * 0.38); // 长爪域微暗冷（基部狭缩爪条读向——瓣长 1/3–1/2；High 近景层）
// 蕊显性域层（蕊长超瓣双问承重——蕊域扩大档 vs 族内蕊弱表达亚像素档）：花丝白绿 → 花药黄点 fringe（蕊色 Inferred 工程档）
vec3 lgrFStCol = mix(vec3(0.93, 0.96, 0.90), vec3(1.00, 0.86, 0.40), lgrFStm);
lgrFCol = mix(lgrFCol, lgrFStCol, lgrFCen * 0.85);
lgrFCol = mix(lgrFCol, ${v3(budLinear)}, lgrFBud); // 蕾深 mauve（蕾盘整域绝对混合——蕾深于开瓣照片双问同向）
// 序轴/侧枝绿褐细位（结构骨架罩——第二次场求值取 skel 通道，micromalus 花梗同法；中轴被柔毛 + 花梗 3–15mm FRPS）
float lgrFRachDh; vec2 lgrFRachDp; float lgrFRachDr; float lgrFSkel; float lgrFRachDt;
lgrFStrand(lgrFSpread(vTreePos, vCardNrm), vUv.y, vUv.x, lgrFRachDh, lgrFRachDp, lgrFRachDr, lgrFSkel, lgrFRachDt);
lgrFCol = mix(lgrFCol, lgrFCol * vec3(0.52, 0.62, 0.42), lgrFSkel * 0.55); // 花梗/序轴绿褐（细带罩——朵间绿位读向）
diffuseColor.rgb = lgrFCol;
`;

/** 背光透射（<opaque_fragment> 前注入 outgoingLight——透射项走完整色调映射管线）。
 *  叶域：**0.32 家族中带**（纸质叶——koelreuteria 纸质同档；链 ligustrum 0.21/
 *  camphor 0.22 革质弱端 < platanus 0.28 < 0.32 < spectabilis 0.325 < yedoensis
 *  0.33）+ 绿黄透射色；花域：**0.12 弱档**（紫瓣厚实 + 皱缩散射读向——工程定档
 *  ≤0.12 记档，族内最低一档 vs micromalus 0.14）。 */
const LGR_CANOPY_TRANSLUCENCY = /* glsl */ `
// lagerstroemia:canopy —— 背光透射（v 域双分支）：叶 0.32 家族中带（纸质叶）绿黄光晕 / 花 0.12 弱档（紫瓣厚实 + 皱缩散射——工程定档）
#if NUM_DIR_LIGHTS > 0
  float lgrBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  if (vUv.y >= 6.0) {
    float lgrTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.49); // 逐叶透光强度变奏
    outgoingLight += vec3(0.55, 0.90, 0.35) * directionalLights[0].color * pow(lgrBackF, 3.0) * lgrTransVar * lgrCardAlpha * 0.32;
  } else {
    outgoingLight += vec3(0.90, 0.89, 0.95) * directionalLights[0].color * pow(lgrBackF, 3.0) * lgrCardAlpha * 0.12; // 紫瓣弱透（淡紫白——逆光紫冠读向）
  }
#endif
`;

/** default 卡透射（叶域 only——花域分支不编译） */
const LGR_DEFAULT_TRANSLUCENCY = /* glsl */ `
// lagerstroemia:canopy:default —— 背光透射（叶域 only——default 卡零花序卡）
#if NUM_DIR_LIGHTS > 0
  float lgrBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float lgrTransVar = 0.55 + 0.45 * fract(vLeafRand * 7.413 + 0.49);
  outgoingLight += vec3(0.55, 0.90, 0.35) * directionalLights[0].color * pow(lgrBackF, 3.0) * lgrTransVar * lgrCardAlpha * 0.32;
#endif
`;

// ── 皮（组 0）配方主体（<map_fragment> 后注入）────────────────────────────────────

/**
 * 剥落斑块域 + 小枝两档门控（High/Mid 共用段——Low 去斑驳系统只留小枝绿档）。
 * **第 4 语言同系变体冷灰域**（Step 1 裁定 5）：zelkova「光滑 + 暖色剥落斑驳」同
 * 机制不同色域（灰白 #b5b2aa × 内皮褐 #7a7268 双色斑——绝对线性赋值逐位落锚
 * 〔冻结接口①〕vs zelkova 奶油白→浅褐→锈橙三色带暖域）。斑块密度随**干径门控**
 * （幼干近光滑→老干斑驳渐显——中龄弱档 ×0.62；干径无 attribute → 以高度带代门
 * 控记档：老干带 1.40–2.80m = 干段 + 下部骨架枝，4.2m 锚等比，3c 实测同步轮回调
 * 位）；**平滑主态零纹带零皮孔**（第 18 系横纹皮孔带场整段不进——三志书零皮孔
 * 干皮记载 + NC State 并载句剥落语为 identity 位）。
 */
const LGR_BARK_FLAKE = /* glsl */ `
// 剥落斑块域（zelkova 斑域机制同型——冷灰双色变体；斑块尺度/密度【工程设定无现实基准】Spec Unknown：
// NC State「thin, smooth, pale brown to gray, peeling, and exfoliating」定性承载 + 民俗名「无皮树」侧证）
float lgrFlakeDomain = facVnoise(vec2(vUv.x * 5.0, vUv.y * 4.2) + vec2(17.9, 11.3)); // 斑域噪声（不规则斑块）
float lgrFlakeTone = facVnoise(vec2(vUv.x * 5.0, vUv.y * 4.2) + vec2(41.3, 29.7)); // 斑内双色 hash（独立第二采样）
float lgrFlake0 = smoothstep(0.60, 0.72, lgrFlakeDomain); // 软阈值斑域（边缘渐变 = 薄片剥落过渡读向）
// 干径门控：幼干（高位细枝段）近光滑 → 老干（低位粗径段）斑驳渐显（干径无 attribute——以高度带代门控记档）；×0.62 中龄弱档（任务书裁定 5）
float lgrTrunkOld = 1.0 - smoothstep(1.40, 2.80, vTreePos.y); // 老干带（4.2m 写死锚——干段 + 下部骨架枝；3c 实测同步轮回调位）
float lgrFlake = lgrFlake0 * lgrTrunkOld * 0.62;
`;

/**
 * 小枝两档门控（三档共用——结构剪影项 + 近景身份点；**小枝绿转微红端**果帧弱读
 * Inferred 弱档；高度带门控按树高锚 **4.2m 写死等比重算**〔= spectabilis 2.8/4.2 +
 * 4.2/5.6 × 4.2/6.0〕——3c 实测同步轮回调位，模块头记档）；皮管 v = 累计弧长契约
 * 注记——细枝管 v 小。
 */
const LGR_BARK_TWIG = /* glsl */ `
// 小枝两档（Inferred 弱档——果帧弱读「幼嫩小枝绿色至微红端」；无文字直句 Unknown 色值工程定档）：
// 中高位小枝绿（绿读向端）+ 末梢微红（「绿转微红」端——弱档）；4.2m 写死锚门控带（= spectabilis 2.8/4.2 + 4.2/5.6 × 4.2/6.0 等比重算；
// 3c 实测同步轮回调位）；皮管 v = 累计弧长契约注记——细枝管 v 小
float lgrTwigGn = smoothstep(1.96, 2.94, vTreePos.y) * (1.0 - smoothstep(0.40, 0.86, vUv.y)); // 小枝绿域（4.2m 写死带）
float lgrTwigRd = smoothstep(2.94, 3.92, vTreePos.y) * (1.0 - smoothstep(0.34, 0.78, vUv.y)); // 末梢微红域（4.2m 写死带）
`;

/** High：合成（剥落双色斑绝对落锚 + 斑缘缝暗 + 干基暗化 + 小枝两档；**无纹带段——第 4 语言平滑基底零皮孔**） */
const LGR_BARK_MUL = /* glsl */ `
// 双色斑（冻结接口①：灰白新露 #b5b2aa × 内皮褐 #7a7268——绝对线性赋值逐位落锚，斑内 smoothstep 双色混合）
vec3 lgrFlakeCol = mix(${v3(exfLightLinear)}, ${v3(exfDarkLinear)}, smoothstep(0.30, 0.70, lgrFlakeTone));
diffuseColor.rgb = mix(diffuseColor.rgb, lgrFlakeCol, lgrFlake);
diffuseColor.rgb *= 1.0 - lgrFlake0 * (1.0 - lgrFlake0) * 4.0 * 0.10; // 斑缘缝暗（薄片翘曲边缝——zelkova 同型弱档）
diffuseColor.rgb *= mix(vec3(1.0), vec3(0.91, 0.90, 0.89), (1.0 - smoothstep(0.21, 1.00, vTreePos.y)) * 0.5); // 干基暗化（家族惯例低调项——4.2m 档等比）
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 1.05, 0.80), lgrTwigGn * 0.40); // 小枝绿（Inferred 弱档）
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 0.93, 0.90), lgrTwigRd * 0.25); // 末梢微红端（果帧弱读 Inferred 弱档）
`;

/** Mid：合成（去干基暗化——低调项；剥落斑驳本体 + 缝暗 + 小枝两档保留——中距「平滑灰干 + 剥落斑色块 + 冠缘绿细枝」身份） */
const LGR_BARK_MUL_MID = /* glsl */ `
vec3 lgrFlakeCol = mix(${v3(exfLightLinear)}, ${v3(exfDarkLinear)}, smoothstep(0.30, 0.70, lgrFlakeTone));
diffuseColor.rgb = mix(diffuseColor.rgb, lgrFlakeCol, lgrFlake);
diffuseColor.rgb *= 1.0 - lgrFlake0 * (1.0 - lgrFlake0) * 4.0 * 0.10;
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 1.05, 0.80), lgrTwigGn * 0.40);
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 0.93, 0.90), lgrTwigRd * 0.25);
`;

/** Low：合成（剥落斑远距不可辨整段去（zelkova Low 同裁）；小枝绿档保留——远距剪影项，零噪声采样） */
const LGR_BARK_MUL_LOW = /* glsl */ `
diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 1.05, 0.80), lgrTwigGn * 0.40); // 小枝绿档（结构剪影项三档保留——冠缘绿细枝读向）
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（圆锥序卡 + 叶双域 v 路由——**花型谱系第四式 + 花叶同放双卡第四例
 * 〔cerasifera 型〕**）。preset 双路由（几何侧按卡分源，cerasifera 型镜像第四例）：
 * 缺省/'default'/未知 id = default 绿叶满冠长季主视觉相（叶域 only——**花域分支
 * 不编译**，program 更瘦；叶色端 = 成叶中绿，与 blossom 成叶共用色域零键控〔夏花
 * 无幼叶相〕）；'blossom' = 夏花花叶同放混布相（v<6.0 花序域〔主轴列 + 侧枝列梳
 * + 沿列团链 + 锥形包络 + 朵级六瓣皱波色层 + 蕊显性 + 心深缘浅渐变 + 蕾 mauve
 * 绝对混合〕+ v≥6.0 成叶域〔中绿——花叶同放多帧同向承重〕）。level 分档（缺省
 * 'high'）：Mid 花域 SIMPLE（朵级场随档去——序级 + 径向渐变/蕊/爪近景子域随档
 * 去）+ 叶域去叶脉/叶团（**叶 SDF 三档同串——全缘零载波档位坍缩 ligustrum 先例**；
 * 透射 High/Mid 保留——逆光绿晕中距读向）；Low 再去透射，片元零噪声。风动三档
 * 两卡同源不动（档间/卡间风相位一致 = 身份一致；花序卡快颤中档经 uv.y 域开关与
 * 叶档差异化——幅值同 5mm 序轴硬无放大）。
 * 底参：blossom 基色 LAGERSTROEMIA_PETAL_EDGE_COLOR 开瓣缘浅（开瓣主读端）/
 * default LAGERSTROEMIA_LEAF_CARD_COLOR 中绿（多处同源——CROWN_PRESETS 行〔3c
 * 接线〕↔ meta presets swatch〔3a〕，经 LAGERSTROEMIA_PRESET_COLOR_ANCHORS）/
 * m 0 / r 0.64（纸质叶家族中带；花域 0.74 经 roughnessmap 注入域覆写）/
 * DoubleSide（卡面双面可见）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造
 * 色为记账位（GLSL 域内绝对赋值——花/叶基色不共享 uniform 通道）。
 */
export function createLagerstroemiaCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const isBlossom = preset === 'blossom';
  const material = new THREE.MeshStandardMaterial({
    color: isBlossom ? LAGERSTROEMIA_PETAL_EDGE_COLOR : LAGERSTROEMIA_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = 冻结接口①八值先行副本〔合并对账项①〕）
    metalness: 0,
    roughness: 0.64, // 叶域底参（纸质叶家族中带；花域 0.74 经 roughnessmap 注入覆写）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime }; // 材质级（TimeUniformService 扫描面）
  const flowerAlpha = level === 'high' ? LGR_FLOWER_ALPHA : LGR_FLOWER_ALPHA_SIMPLE; // 朵级六瓣皱波场只在近景 High
  const leafBody = level === 'high'
    ? LGR_LEAF_HEAD + LGR_LEAF_CLUMP + LGR_LEAF_SHADE + LGR_LEAF_VEIN + LGR_LEAF_MUL_HIGH + LGR_LEAF_BACK
    : LGR_LEAF_HEAD + LGR_LEAF_SHADE + LGR_LEAF_MUL_SIMPLE + LGR_LEAF_BACK; // Mid/Low 同体（档差在透光注入；叶 SDF 三档同串——全缘档位坍缩）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl 分支消费——块外声明防作用域遮蔽）
  const domainVars = 'float lgrCardAlpha = 1.0; float lgrClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isBlossom
    ? /* glsl */ `
// lagerstroemia:canopy:blossom —— 冠卡双域 v 路由（花序卡域 v∈[0,6) + 成叶域 v∈[6,7)——冻结 v 契约消费；夏花花叶同放混布相）
${domainVars}if (vUv.y >= 6.0) {
${leafBody}
} else {
${LGR_FLOWER_HEAD}${LGR_FLOWER_COLOR}
}`
    : /* glsl */ `
// lagerstroemia:canopy —— 叶域 only（default 卡零花序卡——花域分支不编译；绿叶满冠长季主视觉相，叶色端与 blossom 成叶共用中绿域零键控〔夏花无幼叶相〕）
${domainVars}${leafBody}`;
  const transl = isBlossom ? LGR_CANOPY_TRANSLUCENCY : LGR_DEFAULT_TRANSLUCENCY;
  const roughness = isBlossom
    ? (level === 'high'
      ? `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.64 + (lgrClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（近无毛弱档）
} else {
  roughnessFactor = 0.74; // 花瓣微泽（皱缩瓣面漫射）
}`
      : `if (vUv.y >= 6.0) {
  roughnessFactor = clamp(0.64 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）
} else {
  roughnessFactor = 0.74; // 花瓣微泽
}`)
    : (level === 'high'
      ? 'roughnessFactor = clamp(0.64 + (lgrClumpR - 0.5) * 0.05 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // 叶域：叶团糙度 + 两面糙度差（近无毛弱档）'
      : 'roughnessFactor = clamp(0.64 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0); // Mid/Low 叶域（两面糙度差保留）');
  // 顶点/片元声明段预拼装（isBlossom 分支——花域 varying/函数不进 default 程序）
  const vCardNrmDecl = isBlossom ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isBlossom ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isBlossom ? `${LGR_FLOWER_STRAND}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${LGR_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${LGR_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${LGR_LEAF_SDF}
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
  material.customProgramCacheKey = () => `lagerstroemia:canopy${levelKeySuffix(level)}${isBlossom ? ':blossom' : ''}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 皮材质（组 0）：**第 4 语言同系变体冷灰域**（Step 1 裁定 5——zelkova「光滑 +
 * 暖色剥落斑驳」同机制不同色域；基 #908d86 灰褐〔FRPS「树皮平滑，灰色或灰褐色」
 * 三志书平滑语〕+ 剥落斑灰白 #b5b2aa × 内皮褐 #7a7268 双色域〔NC State 并载句
 * 剥落语 + 「无皮树」民俗名侧证〕；【工程设定无现实基准】——斑块尺度/密度
 * Unknown）。**平滑主态零纹带零皮孔**（第 18 系横纹皮孔带场整段不进）+ 斑块密度
 * 随干径门控（高度带代门控——幼干近光滑→老干斑驳渐显中龄弱档 ×0.62）+ 斑缘缝
 * 暗（薄片翘曲边缝 zelkova 同型弱档）+ **小枝绿转微红端两档**（Inferred 弱档）
 * 高度带门控 4.2m 锚等比重算（1.96/2.94 + 2.94/3.92）。**小枝四棱翅状弱表达位
 * 记档不进 shader**（横截面几何属性归几何侧——缺口候选③）；**老化路径除剥落
 * 斑外无记载不进**。level 分档（缺省 'high'）：Mid 去干基暗化（低调项；剥落斑
 * 驳本体 + 缝暗 + 小枝两档保留——中距「平滑灰干 + 剥落斑色块」身份）；Low 剥落
 * 斑整段去 + 小枝绿档保留（远距剪影项），零噪声采样。风动 = 整树缓摆与卡同公式
 * 同相位（aBend 恒 0 快颤层天然不作用）。**干变不随卡（冻结接口⑥——两卡同渲
 * 干皮，preset 无参）**。
 * 底参：灰褐主调 #908d86（R−G = 3 冷灰去绿偏——vs zelkova 暖域 / micromalus
 * 第 19 带同 |R−G|）/ m 0 / r **0.63 平滑主态光泽档**（spectabilis/micromalus
 * 同型同值——「树皮平滑」三志书直读；剥落新露斑微降糙见注入）/ FrontSide（皮管
 * 闭合实体——无裁切无 alphaTest）。
 */
export function createLagerstroemiaBarkMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: LAGERSTROEMIA_BARK_COLOR, // 灰褐（第 4 语言冷灰域基锚——R−G=3 去绿偏；剥落双色斑 GLSL 域内绝对赋值）
    metalness: 0,
    roughness: 0.63, // 平滑主态光泽档（「树皮平滑」三志书直读——spectabilis/micromalus 同型同值）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 纹带域 = 皮圆柱 uv（u=环绕一周、v=累计弧长）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime: uTime };
  // 第 4 语言零纹带段——barkBody 无横纹皮孔带（剥落斑系统 + 小枝两档 + 合成）
  const barkBody = level === 'low'
    ? LGR_BARK_TWIG + LGR_BARK_MUL_LOW // Low：零噪声采样（剥落斑远距不可辨整段去 + 小枝绿档）
    : level === 'mid'
      ? LGR_BARK_FLAKE + LGR_BARK_TWIG + LGR_BARK_MUL_MID
      : LGR_BARK_FLAKE + LGR_BARK_TWIG + LGR_BARK_MUL;
  const body = `${barkBody}`;
  const barkRoughness = level === 'high'
    ? 'roughnessFactor = clamp(0.63 - lgrFlake * 0.05 + (1.0 - smoothstep(0.21, 1.00, vTreePos.y)) * 0.02, 0.05, 1.0); // 剥落新露斑微降糙（新露内皮光滑读向）+ 干基微糙（平滑主态 0.63 底）'
    : level === 'mid'
      ? 'roughnessFactor = clamp(0.63 - lgrFlake * 0.05, 0.05, 1.0); // Mid：剥落斑降糙保留'
      : 'roughnessFactor = 0.63; // Low：平滑光泽档基底（远距镜面剪影不可辨——键一致性保留底参）';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${LGR_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${LGR_WIND}`,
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
  material.customProgramCacheKey = () => `lagerstroemia:bark${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：lgrDepthAlpha 双分支（花序卡
 * SIMPLE alpha / 叶卡 SDF / 干皮实心守卫）+ alphaTest 0.5。**三档 GLSL 恒等**
 * （叶 SDF 三档同串〔全缘档位坍缩〕+ 花域 SIMPLE 三档同体——影 texel ~16cm 下
 * 朵级不可辨，影 pass 不吃朵级账；void level 档位坍缩 ligustrum 先例，键仍分档）。
 * **深度片元不挂噪声库**——SDF/花序字符串零 facVnoise 引入（inline sin-hash
 * ALU；引入即深度编译暴雷——保护性约束）。花域横向坐标重建与表面同式同名
 * （vTreePos = position〔depth 无风动〕/ vCardNrm = 原始 normal——Color/Depth
 * 裁切语义一致）。干皮守卫：皮组（aLeafRand 恒 0）→ step(0.0001) mix 实心——
 * 多材质网格共用本深度材质时皮组不被卡 SDF 误裁（platanus 恒等 attribute 实心
 * 守卫先例）。**不随卡分叉**（v 域双分支恒在——Runtime 跨卡共享一份深度材质，
 * koe「深度色无关」先例同款）。风动位移不进 depth pass（静态影取舍，沿先例）；
 * 影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面（卡两面皆可投影）；
 * alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createLagerstroemiaCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv
  void level; // 档位坍缩：三档同一 GLSL 字符串（叶 SDF 单串 + 花域 SIMPLE 三档同体——键仍分档，见模块头记档）
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand;
varying vec3 vTreePos; // 花域横向坐标重建用（= position——depth 无风动，与表面风前捕获同值）
varying vec3 vCardNrm; // 原始 normal attribute（与表面材质同名同值——花序 SDF 单一来源前提）`,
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
${LGR_LEAF_SDF}
${LGR_FLOWER_STRAND}
${LGR_FLOWER_ALPHA_SIMPLE}
${LGR_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = lgrDepthAlpha(vUv, vLeafRand); // 双分支：花序 SIMPLE alpha / 叶卡 SDF / 干皮实心守卫`,
    );
  };
  material.customProgramCacheKey = () => `lagerstroemia:canopy-depth${levelKeySuffix(level)}`;
  return material;
}
