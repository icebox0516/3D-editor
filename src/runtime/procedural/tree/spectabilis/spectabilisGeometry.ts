/**
 * runtime/procedural/tree/spectabilis/spectabilisGeometry —— 海棠花（*Malus
 * spectabilis* (Ait.) Borkh.，蔷薇科苹果属落叶小乔木——**花木族第五成员·苹果属首例 +
 * 团簇卡方法复制第二消费者〔伞房聚簇〕+ 花叶同放混布双卡（cerasifera 型）第二例 +
 * heightDomain 逐槽体量域机制复制第二例〔mume 首例〕**）CPU 几何生成器（T013.5
 * Step 3a，阔叶家族第十八实例——方法复制自梅花 T013.4 通路 ../mume/mumeGeometry
 * 〔骨架/皮/通透/LOD 方法与五级递归结构直接模板——heightDomain 消费同构〕+ 东京
 * 樱花 T013.1〔**团簇卡语言结构复制源**——花簇卡竖卡 + 散列方位轴 + v 域冻结契约〕
 * + 紫叶李 T013.2〔default/blossom 卡位语义 + 逐簇混布壳——花叶同放型镜像第二例〕，
 * 契约字段语义不变：五级递归分枝拓扑 / 锥度管状枝干 / 枝梢驱动卡簇 / 冠内通透三
 * 规则 / 树皮近景微起伏 / LOD 三档同流派生全部沿用；海棠花数值与算法差异点见下）。
 *
 * 职责：morphRng（mulberry32 流，消费顺序即契约——同 seed 逐位同结果）驱动的五级递归
 *      分枝拓扑 → 锥度管状枝干（平行传输标架）→ 枝梢驱动**双卡分源卡组**（default =
 *      绿叶满冠〔叶卡 only 无地板〕；blossom = 花簇卡 + 幼叶卡混布〔0.60/0.35/0.05
 *      无地板〕——卡人口见 spectabilisShapeProfile 的 SPECTABILIS_CARD_POPULATIONS），
 *      产出树皮/卡两层非索引几何；层间 mergeGeometries(useGroups=true) 恰 2 组
 *      （D15 免组膨胀：皮 0 / 卡 1——**花簇卡入卡组（组 1）**：v 域分配冻结要求花簇域
 *      从 v=0 起〔见 uv 契约〕，与皮管弧长域 v≤≈1.5 不可同材质共存——四花木先例
 *      同款组归属）。形态参数类型 = 阔叶家族契约 ../broadleaf/broadleafShapeProfile
 *      （第十八实例）+ 资产侧扩展 SpectabilisShapeProfile（heightDomain 逐槽体量域
 *      ——mume 机制复制第二例），数值与槽组合见 ./spectabilisShapeProfile（全部数值
 *      依据 docs/research/spectabilis-reference.md Spec 1.0——主代理采样终审零修正
 *      2026-10-03；**该文件只读——参数面缺陷回传主代理裁决，Step 3a 纪律**）。
 *
 * ── 双卡 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺——rng 恒等
 *    设计锁第四例，yedoensis/cerasifera/persica/mume 同法直接复制）──
 *   ① 骨架/干/簇位生成**不读 preset**——两卡逐位同流（同 seed 同骨架的卡间骨架一致性
 *      验收项的几何侧保证：default/blossom 两卡皮组 position 逐位相等——测试锁）；
 *   ② 每簇位卡候选 K = clusterLeavesL5/L4 = 10（槽间恒等**且卡间恒等**——K 不进双卡
 *      人口表 = 恒等的结构性保证），每候选固定消费 8 次（簇内位形 φ 1 + 球面抖动 2 +
 *      壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）——消费次数与
 *      preset / 角色映射无关；
 *   ③ preset 差异全部落在「消费后映射」——零新增 rng：
 *      - 卡种角色（花簇卡/幼叶卡/裸枝 vs 绿叶卡）= 候选中心确定性散列 posHash + 卡人口
 *        配比阈值（SPECTABILIS_CARD_POPULATIONS 键控——koelreuteria 花果零 rng 账目法
 *        的双卡推广，四先例同法）；
 *      - 卡尺寸域按 (preset 无关, 角色) 键控映射——**同一尺寸抽样 u 的值域改写**：
 *        叶卡宽 = leafWidthMin + u×span、长 = 宽×(aspectMin + u'×aspectSpan)（profile
 *        契约域——default 成叶与 blossom 幼叶共用同域）；花簇卡宽 =
 *        SPECTABILIS_FLOWER_CLUSTER_CARD.cardWidthMin + u×span、长 = 宽/
 *        cardWidthLengthRatio（0.85 冻结）——消费数不变（花簇卡不消费 aspectU 值但
 *        照常消费）；
 *      - 两卡壳带存活地板全 0（default 满冠无地板同 yedoensis foliage / blossom 混布
 *        相无地板——密度场原值直行，无键控抬升分支；roll 每候选无条件恰 1 次消费）。
 *      ⇒ 同槽 default/blossom 两卡 rng 消费次数逐位恒等（测试锁）；跨槽/跨 seed 随
 *      保留簇数浮动（通透 roll 计数 = 存活候选数——家族机制）。
 *
 * ── 花簇卡语言（**团簇卡方法复制第二消费者 + 参数改写**——Step 1 裁定 2 的几何侧；
 *    朵数/瓣形/蕾粉→开白双色/蕊盘黄/萼宿存/长梗斜展朵位布点归 spectabilisMaterials
 *    SDF 层〔3b 并行交付〕）──
 *    1 卡 = **1 个顶生伞房聚簇（近伞形 4–6 朵）**——FRPS「花序近伞形，有花4-6朵」
 *    三源 Verified（yedoensis 团簇卡结构复制：竖直四边形 2 tri、方位轴 = 候选中心
 *    确定性散列方位〔零 rng〕、法线水平 n = axis×UP——平移不变 SDF 方案 A 的几何
 *    前提）；**卡宽 0.20–0.26 大花档** × 长 = 宽/0.85（冻结比例——花径 4–5cm 族内
 *    最大档 + 花序径 4–6cm 主导的簇径档）；**长梗斜展疏松聚簇**（梗 2–3cm 等长基点
 *    辐射球冠面、簇内孔隙大——vs 樱密团；「下垂」不成立〔halliana 专属反证〕——
 *    斜展多向）= 3b SDF 朵位布点语义（pedicelLength 域 0.02–0.03 m 换算锚），几何
 *    只出卡面与簇位账目。**簇位拓扑 = 顶生聚簇**：L5 枝端一簇〔t=1 倒序先生成优先
 *    保留〕+ 外段近端一簇候选〔同枝短梢由簇级距离抑制让位——顶生读向的确定性实现〕
 *    + L4 次级枝近端一位（clustersL5=2/clustersL4=1、clusterInnerStartL5 0.62 枝端
 *    聚簇档——vs yedoensis 0.44 全长散布 / mume 0.30 节位列）。
 *
 * ── uv 契约（本资产冻结接口——沿 yedoensis/cerasifera/persica/mume 冻结契约逐字
 *    镜像；v 分段色档表：**组 0 皮域〔u = 环向 θ/2π、v = 累计弧长 × 0.5〕/ 组 1
 *    卡域〔花簇域 v ∈ [0.0, 6.0) / 叶域 v ∈ [6.0, 7.0)〕——3b 材质按同表消费**）──
 *    - 花簇卡与叶卡 **uv.u = 逐卡相位（候选 rand，卡内 6 顶点同值）——不得当横向空间
 *      坐标用**（011.6 缺陷根因）；横向重建归材质方案 A（dot(position, cross(UP,
 *      卡法线))——卡法线 = 本文件 normal attribute，恒水平）；
 *    - **v 域分配冻结：花簇域 v ∈ [0.0, 6.0)（卡根 0.0 → 卡尖 5.95，<6 守卫）/ 叶域
 *      v ∈ [6.0, 7.0)（卡根 6.0 → 卡尖 6.97，<7 守卫）**——blossom 幼叶与 default
 *      成叶同叶域；蕾/开瓣区分归材质 SDF 内子域非 v 分域；两域在卡组（组 1）内由
 *      材质按 v 分流（花簇卡入卡组〔花域自 v=0 起与皮管弧长域不可同材质共存〕，皮组
 *      （组 0）回归纯拓扑面 22402）；
 *    - 干/枝皮面 uv 沿家族先例（u = 环向 θ/2π、v = 累计弧长 × 0.5）。
 *
 * ── 材质接线（与 3b 并行交付的冻结命名——vTreePos/vCardNrm 同名同值接线先例）──
 *    深度材质 SDF alpha 与表面材质共享同一 GLSL 字符串（shadow-visual-sop §1.4）——
 *    几何侧提供材质所需 attribute：**树位通道 vTreePos = position（风前树位）、卡法线
 *    通道 vCardNrm = normal（原始卡面法线——恒水平，与 UP 非共线为卡姿态前提）**
 *    （3b 材质侧 varying 命名与本约定一致）；aLeafRand/aBend 契约字段沿用（aSeed
 *    实例相位归 Runtime/D20.4 几何零提供；aCrownQ 为远景 canopy 代理〔共享
 *    BroadleafCanopyProxy——3c 域〕的卡属性，本树几何不涉及——mume 同构）：
 *    - aLeafRand：Float32 itemSize 1，逐卡 ∈ [0,1) 同卡 6 顶点同值（花簇卡与叶卡同规
 *      ——组 1 全卡真实值；皮组恒 0）；
 *    - aBend：卡内根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw，hw = 冠内高度权重）——
 *      **花簇卡随卡组消费 aBend 契约值**（长梗斜展 → blossom 花簇卡快颤摆幅放大档
 *      归 3b〔梗 2–3cm 摆幅长梗放大语义〕；default 叶卡常档；皮组恒 0）；
 *    - 材质工厂（3b 落地名——冻结接口，派遣简报冻结声明）：createSpectabilis
 *      BarkMaterial / createSpectabilisCanopyMaterial(preset, level) /
 *      createSpectabilisCanopyDepthMaterial——按 v 域分流花簇/叶配方 + preset 双路由
 *      （default 花域分支不编译）+ 深度不随卡分叉（v 域双分支恒在——Runtime 跨卡
 *      共享一份）。
 *
 * 海棠花算法细节差异点（vs mume/yedoensis/cerasifera 模板，逐条 Spec 引用见
 * spectabilisShapeProfile 内联注释）：
 *   - 尺度锚：**树高生产锚 5–8 m（上限 8m 三源承重），slot-0 目标 ≈6.0 m**（公园
 *     典型中值——**材质树高锚 6.0 预定〔×1/6.0 写死〕对账：涌现须落 6.0 ±2%**，
 *     heightDomain 逐槽承载〔mume 机制复制第二例——树高锚前置一次锚准〕；体量档
 *     差异轴 slot-4 ≈5.0 / slot-5 ≈7.2）；根径 0.16–0.20m（DBH Unknown——工程设定，
 *     6m 级小乔木瘦干读向）；干长份额 0.50–0.56（家族方法常量——挂高段 0.42–0.64 ×
 *     份额 → 首枝高 ≈ 树高 0.21–0.36，中庸分枝位宽圆冠）。
 *   - 树形：**宽圆-不规则开张冠（幅比 [0.9, 1.1] 宽≈高）+ 梢端略上翘**——几何侧
 *     驱动链（T009.3 消费语义）：**无拱起外倾漂移**（SCAFFOLD_ARCH 为 yedoensis
 *     伞形专属语言——圆头/宽圆姿态不用，mume 同判）+ **upturn 链 [0.09,0.07,0.05,
 *     0.04,0.03] 单调递减全正低链**（大枝斜上 → 中级平伸 → **枝梢微上翘**〔vase-
 *     to-spreading 梢端上翘双问承重——vs mume 圆头闭合微负链〕；profile levels）+
 *     干向挂点高度分级（SCAFFOLD_LENGTH_TAPER ×1.08→×0.76 低枝长高枝短——koe 圆头
 *     开展档）+ 角度梯度（低枝 +10…+12° 平展 / 高枝 −5…−7° 圆头闭合收角）+ 散布
 *     方位 + 领导中庸 0.46（宽圆顶由骨架链共构、领导不翻转树顶）。
 *   - **顶生聚簇簇位**（见上节——本资产核心差异①）。
 *   - **团簇卡大花档**（见上节——本资产核心差异②）。
 *   - **果不建模**（Step 1 裁定 4——三判据全否，零果字段——Constraints 记档 profile
 *     模块头）。
 *   - 树皮近景微起伏：**第 19 皮语言同系变体（灰褐平滑——去绿偏）几何侧**
 *     （barkRelief 0.011/{3,5}/drift 3——**平滑缓变浅浮雕**：低谐波 + 低游走〔轴向
 *     去相关 ≈2.1m 长波缓变〕，mume 同款机制值；零皮孔横纹语 = 机制不同系；基色
 *     灰褐 0x8d8a85〔**asset 入口 SPECTABILIS_PRESET_COLOR_ANCHORS.bark——冻结
 *     接口**〕/ 小枝老时红褐-紫褐〔三源 Verified〕归 3b 材质消费——profile 只留皮
 *     拓扑位；机制不变：纯确定性零 rng、幅度 ∝ 局部半径（0.011 下起径 <0.136m 管
 *     平滑发射——主干基环 0.16–0.20m × flare → 峰幅度 ≈1.8–2.2mm，仅主干有效起伏））。
 *   - 密度语言：满冠带三先例终值起步（canopyDensity 0.90 / 壳带 0.46 / 芯层地板
 *     0.10 / 空腔 2 + 0.30–0.50 域 / clusterShellBias 0.44）；**两卡均无壳带地板**
 *     （default 满冠无地板同 yedoensis foliage / blossom 混布相无地板——cerasifera
 *     blossom 同判；M25 花覆盖带 [0.50,0.70] 初值 → 3c 实测重标 [0.75,0.90]〔2026-10-03〕）。
 * 不建模（Spec 有事实、几何不表达——记档见 spectabilisShapeProfile 模块头）：蕾粉→
 *   开白双色/朵级卵形带爪瓣/蕊盘黄 20–25 瓣半长/萼宿存/苞片早落（归材质 SDF 3b）、
 *   紧贴细锯齿单级细载波/椭圆-长椭圆逐叶变奏/两面色差/背光透射（归材质 SDF 3b）、
 *   小枝红褐-紫褐/干基灰褐暗化/光泽档（归材质 3b——第 19 语言色主体在材质层）、果
 *   （零果字段——三判据）、芳香、新叶红褐（否定性——零字段）、重瓣品种/垂丝/西府/
 *   北美品种群（口径排除域外）。
 * 结构计数：皮拓扑（枝数/环数/径向段）槽间恒定 → 皮面数恒等（High 22402：主干 406
 *   （14 段 ×14 + 底盖 14）+ L1 864（6 枝 ×9 段 ×8）+ L2 2016（18 ×8 段 ×7）+
 *   L3 3240（54 ×5 段 ×6）+ L4 8100（162 ×5 段 ×5）+ L5 7776（324 ×3 段 ×4）；
 *   枝数 [6,18,54,162,324]——5 骨架 + 1 领导）；簇位数 **810**（L4 162×1 + L5 324×2
 *   ——顶生聚簇拓扑：枝端簇倒序优先 + 近端候选让位）/ 每簇 K=10 卡候选为计数类
 *   （rng 消费次数恒定——槽间卡间恒等），**卡角色映射零 rng**（确定性散列 + 配比
 *   阈值），保留簇数与实际卡数随 seed 由簇级距离抑制 + 通透规则 + 卡人口配比确定
 *   （同槽同 seed 恒等——确定性不破）。High 总面结构性上限 = 皮 22402 + 卡候选
 *   8100×2 = **38602 ≤ 家族行 40000**（100% 存活最坏情形——profile 模块头算术摘要，
 *   blossom 卡混布档的预算结构性保证，不依赖实测）。
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数（每簇
 *   2 次 + 每候选 8 次），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透 roll 每候选
 *   无条件 1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射省略不省略消费；**双卡
 *   同理：preset 只改消费后映射，不改消费次数**）。**探针闭包教训（011.3 ③）**：rng
 *   消费计数必须用包裹 rng 闭包实测（每次调用即计数），不得事后重建流复算——消费
 *   次数以测试锁定快照为准。
 * LOD 三档（家族方法复制：level 为 Runtime 可选参数——不参与 shapeSlot/morphSeed/
 *   sourceKey 形态身份计算；档位缓存维度归 ProceduralSourceCache）：三档共用**同一条
 *   rng 消费流**与同一套骨架/簇位/卡候选决策路径，Mid/Low 只在「发射」阶段降密度/降
 *   段数——被省略发射的站点/卡候选照常决策（卡角色映射零 rng，决策 = 同一候选表 +
 *   同一散列 + 同一配比——逐位同源），枝路径/簇位/卡角色/冠形包络/通透过滤决策逐位
 *   同源：
 *   - High：全发射（缺省档；皮面数 23022）；树皮微起伏保留；卡组全量烘焙（花簇卡 +
 *     幼叶/成叶卡按角色映射）；
 *   - Mid：径向段数降（主干/五级 14/8/7/6/5/4 → 6/5/4/3/3/3——粗枝保圆度、细枝三边
 *     管）+ 轴向站点隔 1 抽 1 发射（站点全算·游走 rng 全消费——发射管为同一曲线的
 *     弦近似）+ L5 末梢管不发射（末梢径亚厘米，Mid 观距亚像素；簇位/卡决策照常
 *     派生）+ 簇内卡掩码 j % 2 < 1（10 选 5〔50%〕——被弃候选足额消费 rng 后不进
 *     烘焙；通透过滤与角色映射对全候选照常执行 → Mid 存活卡 ⊂ High 存活卡逐位
 *     同位）+ 树皮微起伏保留；皮 4854；
 *   - Low：主干 + L1 骨架极简管（径向 6/4、隔 1 抽 1；递归照常走完消费 rng）+ 冠 =
 *     High 簇位表驱动的壳层卡（每保留簇 2 张交叉竖卡，半幅 = 簇半径 + 0.14m 余量
 *     （大卡尺度：花簇卡半长 0.12–0.15 + 簇内常态伸出——极值叶尖仍由 High 决定冠
 *     包络）；宽轴比与 v 域**随卡语言走**：**default = 叶域**（0.41 叶比例中值
 *     〔1/aspect 域 [0.400, 0.435] 中带——aspect 域 2.3–2.6 中值 2.45 的倒数〕——
 *     default 零花卡的绿叶满冠身份跨档延续）/ **blossom = 逐簇混布壳**（簇内存活
 *     候选多数角色〔花 0.85 / 叶 0.41——cerasifera 同法〕——混布身份在 Low 延续，
 *     档间同源）；皮 330。
 *   预算锁定账目（8 槽 × 3 档 × 双卡实测带 + 锁定依据）见
 *   ../assets/asset_tree_spectabilis.asset 模块头（预算制 D19.8，家族行沿用）。
 * 实测快照（2026-10-03 Step 3a 探针回调收口——逐槽 heightDomain/cwr 回调记档见
 *   spectabilisShapeProfile 各槽注释；规范种子 morphSeedOf，账目详情见 asset 模块头）：
 *   **slot-0 树高锚**：涌现 5.901（default）/ 6.086（blossom）——**偏差 −1.6%/
 *   +1.4% ⊂ 6.0 ±2% 材质锚带**（spectabilisMaterials ×1/6.0 预定锚一次锚准；两卡
 *   差 = 花簇卡 0.24–0.31 卡长 > 叶卡 0.09–0.16 的卡尖上伸带——锚带对两卡各自成立）；
 *   8 槽 × 双卡 w/h 全带 **0.932–1.078 ⊂ 生产锚 [0.9, 1.1]**；涌现树高带
 *   5.015–7.146（体量轴 slot-4 ≈5.0 / slot-5 ≈7.0–7.15，生产锚 5–8 m 内）；
 *   High 总面 27758–30248 / Mid 7538–8786 / Low 1918–2190（全槽双卡落家族行预算带
 *   ——实测带见 asset 模块头）；皮面数恒等 22402（High）/ 4854（Mid）/ 330（Low）；
 *   rng 消费 slot-0 三档 × 双卡恒等 **77728**（快照锁——任何条件跳过消费都违约）、
 *   跨槽带随保留簇数浮动（通透 roll 计数 = 存活候选数——家族机制）；皮管弧长域
 *   v ≤ 1.64；blossom 卡人口 slot-0 花簇 2219/ 幼叶 1309/ 裸枝 166（配比
 *   0.601/0.354/0.045——0.60/0.35/0.05 实现读数）；**顶生聚簇簇位账**：保留簇
 *   397–465 / 簇位 810（近端候选让位 + 跨枝共位剔除——枝端簇倒序优先保留）；空腔
 *   规则③命中随 seed 浮动（slot-0/2/6 seed 空腔落候选死区 voidRejects = 0、其余
 *   槽 21–296——候选云小球化现象记档，机制与 rng 消费恒定）。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所有权随调用
 *      移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；不修改
 *      spectabilisShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；涌现值已
 *      探针回调收口——后续偏差归 3c/Step 4 视觉校准轮回传主代理）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  SPECTABILIS_CARD_POPULATIONS,
  SPECTABILIS_FLOWER_CLUSTER_CARD,
  SPECTABILIS_SLOT0_PROFILE,
  type SpectabilisPresetId,
  type SpectabilisShapeProfile,
} from './spectabilisShapeProfile';
import type { BroadleafBarkRelief, BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';
import type { BroadleafClusterRecord } from '../broadleaf/broadleafClusterField';
import type { ProceduralLevel } from '../../../../domain/assets';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 角色映射 → 两段式烘焙，冠内高度
 *  权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——花簇卡/
 *  叶卡的尺寸域映射在烘焙阶段按角色键控（双卡 rng 恒等设计③：同一 u 值域改写） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 叶卡长方向（根→尖；黄金角互生平展——族默认取向语言；花簇卡不消费此朝向〔散列
   *  方位轴竖卡另有派生〕但照常消费其 rng） */
  leafDir: THREE.Vector3;
  /** 叶卡宽方向（滚转随机） */
  leafSide: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：叶卡 → leafWidth 域 / 花簇卡 → cardWidth 域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（叶卡 aspect 域消费；花簇卡冻结比例不消费此值——消费数不变） */
  aspectU: number;
  /** aLeafRand + uv.u 逐卡相位（卡内 6 顶点同值——冻结契约：u 不当横向空间坐标用） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两角色合并记账） */
  clusterIndex: number;
  /** 簇内候选序：Mid 发射掩码 j % 2 < 1 的选择位——候选生成/通透过滤/角色映射/rng
   *  消费对全候选照常，掩码只在烘焙阶段生效（Mid 存活卡 ⊂ High 逐位同位） */
  emitOrdinal: number;
}

/** 卡种角色（消费后映射——确定性散列 + 卡人口配比阈值，零 rng）：default = 绿叶卡
 *  满冠（零花卡零裸枝）/ blossom = 花簇卡 + 幼叶卡 + 裸枝小档
 *  （SPECTABILIS_CARD_POPULATIONS 键控） */
type CardRole = 'flower' | 'leaf' | 'bare';

/** 叶簇记录：挂点 + 簇中心 + 簇方向（= 挂点枝切向）+ 半径（枝梢驱动叶簇——家族方法
 *  沿用；海棠花语义 = **末级枝顶生聚簇位**：default = 叶卡满冠布点 + blossom = 花簇卡
 *  与幼叶卡混布；簇心 = 花簇卡布位原点〔顶生伞房聚簇贴枝端〕） */
type ClusterRecord = BroadleafClusterRecord;

/** 枝干发射槽：非索引三角形流（pos/normal/uv 三数组同步追加） */
interface BarkSink {
  pos: number[];
  nrm: number[];
  uv: number[];
}

/** 枝干通道线段（点到线段距离 < r 即硬抑制——冠内通透规则①） */
interface ChannelSeg {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  r2: number; // 半径平方（判定预热）
}

/** 局部空腔球（冠内通透规则③） */
interface CavitySphere {
  center: THREE.Vector3;
  radius: number;
}

/** 构建上下文：发射槽 + 簇表 + 候选表 + 通道表 + 逐级统计（全树共享，逐枝累加） */
interface BuildCtx {
  bark: BarkSink;
  clusters: ClusterRecord[];
  clustersCulled: number; // 簇级距离抑制丢弃的簇位数（工程账目——顶生聚簇的近端让位计入）
  candidates: CardCandidate[];
  channels: ChannelSeg[];
  levelBranches: number[]; // L1–L5 枝数（L1 含领导枝）
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  maxY: number; // 全树枝干站点最高点（冠参考系上界）
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（测试与预算锁定消费） */
export interface SpectabilisGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 花簇卡账目（组 1——v∈[0,6) 花域；2 tri/卡；blossom 主视觉 + Low 混布壳花壳归账） */
    flowerCards: number;
    flowerTriangles: number;
    /** 叶卡账目（组 1——v∈[6,7) 叶域；2 tri/卡；blossom 幼叶与 default 成叶同域） */
    leafCards: number;
    leafTriangles: number;
    /** 角色映射 bare 账目（存活候选中划归裸枝的候选数——blossom 5% 配比的实现读数） */
    bareCards: number;
    /** 消费 preset 回显（账目口径） */
    preset: SpectabilisPresetId;
    /** 通透账目：候选数与三条规则的剔卡数（按首个命中规则计——通道 > 空腔 > 密度） */
    cardCandidates: number;
    channelRejects: number;
    voidRejects: number;
    gradientRejects: number;
    /** 主次分级证据：各级枝数与平均起径（米；L1 含领导枝） */
    levelBranches: number[];
    levelMeanStartRadius: number[];
    /** 冠参考系（密度场判定基准，米；世界坐标 = 贴地平移前） */
    crownCenterY: number;
    crownRadius: number;
    crownHalfHeight: number;
    /** 冠内归一化径向深度 q 五分桶（0–0.2 … 0.8+）：候选数与存活数——保留率随 q 递增
     *  即外密内疏的结构化证据 */
    qCandidates: number[];
    qSurvived: number[];
    /** 通道线段表（诊断/测试口径：ax..bz + 半径 r；世界坐标 = 贴地平移前） */
    channels: { ax: number; ay: number; az: number; bx: number; by: number; bz: number; r: number }[];
    /** 叶簇账目：簇列表（挂簇枝级 / 挂点 / 簇中心 / 半径 / 簇方向 = 挂点枝切向单位向量；
     *  世界坐标 = 贴地平移前，与 channels 同口径——**簇心 = 花簇卡布位原点**，顶生
     *  聚簇断言的消费面）与簇级距离抑制丢弃数（同枝近端让位 + 跨枝共位） */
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
    clustersCulled: number;
    /** 逐簇烘焙卡数（索引对齐 clusters——花簇卡 + 叶卡合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两角色合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐花簇卡所属簇索引（对齐花簇卡烘焙序——团簇布位断言：卡中心 ↔ 簇心距离与
     *  簇壳偏置的消费面；叶卡不适用〔族默认取向〕；Low 壳卡 = 逐簇两卡的簇序展开） */
    flowerCardClusters: number[];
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

/** x → [0,1)（确定性散列分量） */
function fract01(x: number): number {
  return x - Math.floor(x);
}

/** 位置确定性散列（salt 分通道——卡角色/花簇方位轴/壳卡身份共用，零 rng） */
function posHash(px: number, py: number, pz: number, salt: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + salt * 53.71) * 43758.5453);
}

// ── 海棠花骨架姿态常量（结构常数：槽间恒等——连续形态方法常量，非槽差异维度）──

/** 黄金角（互生叶序螺旋步进——族默认簇内方位语言：φ_j = j×137.5° + 抖动） */
const GOLDEN_ANGLE = 2.39996;
/** 叶卡取向常量（互生平展语言——族默认沿承，四先例同值）：平展上举 0.10 +
 *  前倾 0.24 + 弱抖动 0.15 */
const ALT_FORWARD_TILT = 0.24;
const ALT_WOBBLE = 0.15;
const PLANE_LIFT = 0.1;

/** 干向挂点高度分级锥度（宽圆剪影驱动：挂点低枝 ×1.08 → 高枝 ×0.76 的确定性线性
 *  分级，零 rng——低枝长（冠基放张）/ 高枝短（圆头闭合收拢）；与 rank 环内势差正交；
 *  koe 开展圆头档带值（triadica/cerasifera/persica/mume 圆头开展同型先例——vs
 *  yedoensis 伞形加深档 [1.20, 0.68]）。幅度工程设定 */
const SCAFFOLD_LENGTH_TAPER = [1.08, 0.76] as const;
/** 干向挂点高度角度梯度（圆头闭合收角——低枝 +10…+12° 平展（冠基放张）× 高枝
 *  −5…−7° 收角（圆顶圆化——koe 圆头档）。确定性零 rng（作用于 profile 角域两端，
 *  槽间角域差异保持）。幅度工程设定 */
const SCAFFOLD_ANGLE_TAPER = { minLow: 10, minHigh: -5, maxLow: 12, maxHigh: -7 } as const;

// ── 卡语言常量（冻结接口的几何实现位——数值真相源 = spectabilisShapeProfile 导出）──

/** 花簇卡宽/长比（**冻结 0.85**——SPECTABILIS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio；
 *  材质-几何冻结接口：花簇 SDF 按此比例设计，尺寸抖动仅缩放不改比例） */
const FLOWER_CARD_RATIO = SPECTABILIS_FLOWER_CLUSTER_CARD.cardWidthLengthRatio;

/** 花簇域 uv 常量（v 域分配冻结：花簇域 v ∈ [0.0, 6.0)）：卡根（下缘）0.0 → 卡尖
 *  （上缘）5.95（<6 守卫——与叶域 v ≥ 6.0 严格隔离）；u = 逐卡相位（候选 rand，
 *  卡内 6 顶点同值——材质相位/变奏通道，**不得当横向空间坐标用**〔011.6 根因〕） */
const FLOWER_UV_V_BASE = 0.0;
const FLOWER_UV_V_TOP = 5.95;
/** 叶域 uv 常量（v 域分配冻结：叶卡域 v ∈ [6.0, 7.0)）：卡根（叶基）6.0 → 卡尖（叶尖）
 *  6.97（<7 守卫）；u = 逐卡相位（同上契约——blossom 幼叶与 default 成叶同叶域） */
const LEAF_UV_V_BASE = 6.0;
const LEAF_UV_V_TIP = 6.97;

/** 卡角色判定盐（posHash 分通道——与花簇方位盐错开） */
const ROLE_SALT = 31.7;
/** 花簇卡方位轴判定盐（竖卡水平轴方位——确定性散列，零 rng；yedoensis 团簇卡同盐
 *  同法——方法复制的实现位） */
const FLOWER_AXIS_SALT = 7.1;

// ── LOD 三档发射计划（家族方法复制——档位只改「发射」，不改骨架决策/rng 消费序）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/簇位/卡候选决策（档间路径逐位
 *  同源），差异全在发射密度 */
interface LodEmissionPlan {
  /** 逐管径向段 [主干, L1..L5]（High = profile 原值；Mid/Low 为降段阶梯——粗枝保圆度、
   *  细枝三边管） */
  radial: number[];
  /** 逐管轴向发射站点抽取步长（1 = 全发射；>1 = 每隔 step 站发射一站 + 恒保末站——
   *  站点全算·游走 rng 全消费，路径逐位同 High，发射管为同一曲线的弦近似） */
  stationStep: number[];
  /** L1..L5 逐级是否发射管（false = 只递归不发射——子枝/簇位/卡候选/rng 照常派生；主干恒发射） */
  emitTube: boolean[];
  /** 簇内卡发射掩码（每簇 K=10 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙；
   *  候选生成/通透过滤/角色映射/rng 消费对全候选照常——Mid 存活卡 ⊂ High 逐位同位；
   *  Mid 2/10 选 1（50%）档率 = 实测 Mid 总面落 6–10K 家族带的定档） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/角色映射照常），逐保留簇发射交叉壳卡
   *  （宽轴比与 v 域随卡语言走——default 叶域 / blossom 逐簇混布，见模块头） */
  shellCards: boolean;
}

/**
 * 档位 → 发射计划（结构依据见模块头 LOD 段；预算记账 = 8 槽 × 双卡实测口径，正式
 * 预算带锁定见 ../assets/asset_tree_spectabilis.asset 模块头）：
 * - High 皮 22402（拓扑恒等不动：主干 406 + L1 864 + L2 2016 + L3 3240 + L4 8100
 *   〔5×5〕+ L5 7776〔4×3〕）；Mid 皮 4854 = 主干 90 + L1 300 + L2 576 + L3 972 +
 *   L4 2916，L5 不发射；Low 皮 330 = 主干 90 + L1 240。
 * - Mid 卡 = High 存活卡 × 掩码率（10 选 5 = 50%）——两角色同掩码（角色映射在掩码前
 *  对全候选照常执行，档间卡身份逐位同源）。
 * - Low 卡 = 保留簇 × 2 壳卡 × 2 三角（簇内卡省略——Low 观距簇粒度团块读向）。
 */
function lodPlanFor(profile: BroadleafShapeProfile, level: ProceduralLevel): LodEmissionPlan {
  if (level === 'high') {
    // 缺省档全发射：profile 原值直读 + 步长 1（thinStations 原数组透传）——皮面数
    // 22402 / rng 消费快照（spectabilisLod 测试锁）延续
    return {
      radial: [profile.trunk.radial, ...profile.levels.map((l) => l.radial)],
      stationStep: [1, 1, 1, 1, 1, 1],
      emitTube: [true, true, true, true, true],
      cardEmitEvery: 1,
      cardEmitKeep: 1,
      shellCards: false,
    };
  }
  if (level === 'mid') {
    // 径向 14/8/7/6/5/4 → 6/5/4/3/3/3（骨架枝 5 边保中景圆度）+ 隔 1 抽 1（曲线弦
    // 近似）+ L5 末梢不发射（亚厘米径亚像素）+ 卡掩码 j%2 < 1（10 选 5——实测 Mid
    // 总面落 6–10K 家族带）
    return {
      radial: [6, 5, 4, 3, 3, 3],
      stationStep: [2, 2, 2, 2, 2, 2],
      emitTube: [true, true, true, true, false],
      cardEmitEvery: 2,
      cardEmitKeep: 1,
      shellCards: false,
    };
  }
  // Low：主干 + L1 骨架极简管（径向 6/4——干身剪影保圆度、骨架枝 4 边够远距读向）；
  // L2–L5 不发射（递归照常走完消费 rng/派生簇位与卡候选）；冠层转壳卡模式
  return {
    radial: [6, 4, 3, 3, 3, 3],
    stationStep: [2, 2, 2, 2, 2, 2],
    emitTube: [true, false, false, false, false],
    cardEmitEvery: 1,
    cardEmitKeep: 1,
    shellCards: true,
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

/** Low 壳卡半幅余量（米）：High 卡自簇心的常态伸出 ≈ r̂×簇半径 + 半卡长（花簇卡半长
 *  0.13–0.18 / 叶卡半长 0.05–0.15——本资产大卡尺度）——取 0.14（yedoensis 大卡档
 *  同值）使壳卡吞并簇半径 + 常态伸出域，极值叶尖仍由 High 决定冠包络（Low 不涨出） */
const LOW_SHELL_MARGIN = 0.14;
/** Low 每保留簇壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 壳卡宽轴比（档间剪影语义按卡语言延续）：叶卡语言 = 叶比例中值 0.41（1/aspect
 *  域 [0.400, 0.435] 的中带——aspect 域 2.3–2.6 中值 2.45 的倒数；default 绿叶满冠
 *  身份跨档延续）；花簇卡语言 = 冻结比例 0.85（blossom 混布壳的花簇位） */
const LOW_SHELL_RATIO_LEAF = 0.41;

/** Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 第二卡派生错相（零 rng
 *  ——簇位表跨档同源，壳卡身份随簇确定；同簇双卡色相微错开避免同色块读向） */
function shellCardRandOf(cx: number, cy: number, cz: number, derive: number): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

// ── 树皮近景微起伏：固定形态常数（方法层，家族沿用）——非槽差异维度，可调面
//    全在 shapeProfile.barkRelief 三字段（海棠花 0.011/{3,5}/3 见
//    spectabilisShapeProfile——第 19 语言同系变体平滑缓变档）──
/** 谐波权重基线（低次主导；按 harmonics 序循环取用后归一） */
const BARK_RELIEF_WEIGHT_BASE = [0.42, 0.33, 0.25];
/** 相位游走正弦项频率（rad/m）/幅度（rad）——沿轴缓变游走分量 */
const BARK_RELIEF_WANDER_FREQ = 1.6;
const BARK_RELIEF_WANDER_AMP = 0.5;
/** 脊深呼吸（权重沿轴调制）频率（rad/m）/幅度——起伏深浅沿干交错（平滑基底缓变
 *  浅浮雕的交错读向；幅度工程设定） */
const BARK_RELIEF_BREATHE_FREQ = 2.4;
const BARK_RELIEF_BREATHE_AMP = 0.3;
/** 亚视觉幅度地板（米，峰值）：管起径 × amplitudeRatio < 此值 → 该管整体跳过起伏
 *  （近景不可辨的亚毫米层，兼免低径向段细枝上高次谐波混叠成无意义计算——海棠花
 *  amplitudeRatio 0.011 下起径 < 0.136m 的管（L1 以下细枝典型域）平滑发射，仅主干
 *  有效起伏（主干基环 0.16–0.20m × flare → 峰幅度 ≈1.8–2.2mm——平滑缓变浅浮雕显
 *  于干，皮语言色主体在材质层） */
const BARK_RELIEF_MIN_EFFECTIVE = 0.0015;

/** 管起点确定性相位源：位置 + 起径的 sin 散列（零 rng；同位同相位——确定性不破，
 *  跨 seed 因起径/站位差异自然去克隆——主干起点虽恒原点，r0 随 seed 变化） */
function barkReliefPhaseSeed(px: number, py: number, pz: number, r0: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + r0 * 53.71) * 43758.5453);
}

/** 单谐波沿轴缓变函数的常量系数（由管起点散列派生） */
interface ReliefHarmonic {
  /** 环向谐波数（整数——θ 周期性的来源） */
  k: number;
  /** 相位原点 */
  psi: number;
  /** 轴向游走率（±drift 域内确定性取值——海棠花 drift 3：平滑树皮起伏的轴向长波
   *  缓变〔轴向去相关 ≈2π/3 ≈ 2.1m——低游走，第 19 机制同型直承〕。速率值 =
   *  profile.barkRelief.drift） */
  driftRate: number;
  /** 游走正弦相位 */
  chi: number;
  /** 呼吸正弦相位 */
  omega: number;
  /** 权重基线（归一） */
  baseW: number;
}

/** 单环起伏预算：径向各 θ 位的位移与解析导数（顶点位置/法线共用；cos/sin 一并预算） */
interface ReliefRing {
  d: Float64Array;
  dTheta: Float64Array;
  dS: Float64Array;
  cos: Float64Array;
  sin: Float64Array;
}

/** 逐站点谐波沿轴相位/权重状态（emitTube 单管私有 scratch，避免逐环分配） */
interface ReliefPhaseScratch {
  phi: Float64Array;
  dPhi: Float64Array;
  w: Float64Array;
  dW: Float64Array;
}

/** 管谐波状态：harmonics 序 → 权重基线（循环取 BARK_RELIEF_WEIGHT_BASE 后归一）+
 *  相位/游走/呼吸系数（管起点散列派生的确定性纯函数，零 rng） */
function buildReliefHarmonics(origin: THREE.Vector3, r0: number, relief: BroadleafBarkRelief): ReliefHarmonic[] {
  const seed = barkReliefPhaseSeed(origin.x, origin.y, origin.z, r0);
  const raw = relief.harmonics.map((_, m) => BARK_RELIEF_WEIGHT_BASE[m % BARK_RELIEF_WEIGHT_BASE.length]!);
  const wSum = raw.reduce((sum, w) => sum + w, 0);
  return relief.harmonics.map((k, m) => ({
    k,
    psi: Math.PI * 2 * fract01(seed * (7.31 + 2.93 * m)),
    driftRate: relief.drift * (2 * fract01(seed * (3.77 + 1.71 * m)) - 1),
    chi: Math.PI * 2 * fract01(seed * (5.13 + 2.37 * m)),
    omega: Math.PI * 2 * fract01(seed * (9.29 + 3.17 * m)),
    baseW: raw[m]! / wSum,
  }));
}

/**
 * 填充单环起伏预算：d(θ,s) = A·Σₘ wₘ(s)·cos(kₘθ + φₘ(s))，A = amplitudeRatio × 环基准
 * 半径；d_θ/d_s 为解析导数（法线修正源）。φₘ(s) = ψₘ + driftₘ·s + wander 正弦项（海棠花
 * driftₘ ±3 rad/m——低游走长波缓变）、wₘ(s) = baseWₘ·(1 + breathe 正弦项)（浅浮雕
 * 深浅呼吸）——均弧长 s 的缓变函数。amplitudeRatio ≤ 0（亚视觉地板跳过路径）时三数组
 * 清零——环 cos/sin 仍预算（发射共享）。
 */
function computeReliefRing(
  out: ReliefRing,
  scratch: ReliefPhaseScratch,
  radial: number,
  s: number,
  rBase: number,
  harmonics: ReliefHarmonic[],
  amplitudeRatio: number,
): void {
  for (let j = 0; j < radial; j++) {
    const th = (j / radial) * Math.PI * 2;
    out.cos[j] = Math.cos(th);
    out.sin[j] = Math.sin(th);
  }
  if (amplitudeRatio <= 0) {
    out.d.fill(0);
    out.dTheta.fill(0);
    out.dS.fill(0);
    return;
  }
  const M = harmonics.length;
  for (let m = 0; m < M; m++) {
    const h = harmonics[m]!;
    const wanderArg = BARK_RELIEF_WANDER_FREQ * s + h.chi;
    const breatheArg = BARK_RELIEF_BREATHE_FREQ * s + h.omega;
    scratch.phi[m] = h.psi + h.driftRate * s + BARK_RELIEF_WANDER_AMP * Math.sin(wanderArg);
    scratch.dPhi[m] = h.driftRate + BARK_RELIEF_WANDER_AMP * BARK_RELIEF_WANDER_FREQ * Math.cos(wanderArg);
    scratch.w[m] = h.baseW * (1 + BARK_RELIEF_BREATHE_AMP * Math.sin(breatheArg));
    scratch.dW[m] = h.baseW * BARK_RELIEF_BREATHE_AMP * BARK_RELIEF_BREATHE_FREQ * Math.cos(breatheArg);
  }
  const A = amplitudeRatio * rBase;
  for (let j = 0; j < radial; j++) {
    const th = (j / radial) * Math.PI * 2;
    let d = 0;
    let dTheta = 0;
    let dS = 0;
    for (let m = 0; m < M; m++) {
      const h = harmonics[m]!;
      const arg = h.k * th + scratch.phi[m]!;
      const ca = Math.cos(arg);
      const sa = Math.sin(arg);
      const w = scratch.w[m]!;
      d += w * ca;
      dTheta -= w * h.k * sa;
      dS += scratch.dW[m]! * ca - w * scratch.dPhi[m]! * sa;
    }
    out.d[j] = A * d;
    out.dTheta[j] = A * dTheta;
    out.dS[j] = A * dS;
  }
}

/**
 * 发射单个起伏管顶点：位置 = p + R·(cosθ·N + sinθ·B)（R = r + d——位移沿环向外向）；
 * 法线 = 参数面 X(θ,s) = C(s) + R·e(θ) 导数的解析修正：n ∝ e − (d_θ/R)·ē − d_s·T
 * （ē = −sinθ·N + cosθ·B；量纲：θ 的米制弧长 = R·dθ → 环向坡度 = d_θ/R，s 已是米 →
 * 轴向坡度 = d_s 直接使用不除 R；锥度项沿现状约定忽略——起伏坡度倾斜进法线、平滑
 * 外向、禁平面着色化）；uv 透传不变。
 */
function emitReliefVertex(
  sink: BarkSink,
  ring: ReliefRing,
  j: number,
  p: THREE.Vector3,
  n: THREE.Vector3,
  b: THREE.Vector3,
  t: THREE.Vector3,
  rBase: number,
  u: number,
  vT: number,
): void {
  const c = ring.cos[j]!;
  const s = ring.sin[j]!;
  const R = rBase + ring.d[j]!;
  const g = ring.dTheta[j]! / R; // 环向坡度（θ 米制弧长 = R·dθ → 除 R）
  const h = ring.dS[j]!; // 轴向坡度（s 已是米——不除 R）
  const nx = c + g * s;
  const ny = s - g * c;
  const nz = -h;
  const inv = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
  sink.pos.push(p.x + (n.x * c + b.x * s) * R, p.y + (n.y * c + b.y * s) * R, p.z + (n.z * c + b.z * s) * R);
  sink.nrm.push(
    (nx * n.x + ny * b.x + nz * t.x) * inv,
    (nx * n.y + ny * b.y + nz * t.y) * inv,
    (nx * n.z + ny * b.z + nz * t.z) * inv,
  );
  sink.uv.push(u, vT);
}

/**
 * 锥度管发射：沿站点序列（points/radii 等长）平行传输标架，逐段发射外向绕制四边形
 * （三角形 (a0,b1,b0)/(a0,a1,b1)——右手系 (N,B,T) 下外向），uv = 环向 θ/2π × 累计弧长
 * ×0.5（族先例：皮面 v = 弧长 × 0.5 ≤ ≈1.64〔6m 级最长枝弧实测——组 0 皮材质私有域〕）。
 * 树皮近景微起伏：每环预算 ReliefRing（位移 + 导数 + cos/sin）后发射——同一环顶点跨
 * 相邻四边形复用同一预算值，wrap 位（j=radial−1 的 th1）直接取 j=0 的预算值，
 * 环向浮点级无缝（顶点位置差恰为 0）；拓扑/绕序/uv 与无起伏路径完全一致。
 */
function emitTube(
  sink: BarkSink,
  points: THREE.Vector3[],
  radii: number[],
  radial: number,
  vScale: number,
  relief: BroadleafBarkRelief,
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

  // 起伏预算流：逐管谐波状态（起点散列派生）+ 双环 ping-pong（环 A 沿段间传递复用）。
  // 亚视觉地板：起径 × 幅度比 < 1.5mm 的管（海棠花 0.011 幅度下 L1 以下细枝典型域）
  // 整体按 0 起伏发射——仅主干有效起伏（平滑缓变浅浮雕显于干，皮语言色主体在材质层）
  const effectiveAmplitude =
    relief.amplitudeRatio * radii[0]! >= BARK_RELIEF_MIN_EFFECTIVE ? relief.amplitudeRatio : 0;
  const harmonics = buildReliefHarmonics(points[0]!, radii[0]!, relief);
  const scratch: ReliefPhaseScratch = {
    phi: new Float64Array(harmonics.length),
    dPhi: new Float64Array(harmonics.length),
    w: new Float64Array(harmonics.length),
    dW: new Float64Array(harmonics.length),
  };
  const makeRing = (): ReliefRing => ({
    d: new Float64Array(radial),
    dTheta: new Float64Array(radial),
    dS: new Float64Array(radial),
    cos: new Float64Array(radial),
    sin: new Float64Array(radial),
  });
  let ringA = makeRing();
  let ringB = makeRing();
  computeReliefRing(ringA, scratch, radial, arcs[0]!, radii[0]!, harmonics, effectiveAmplitude);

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
    const vA = arcs[i]! * vScale;
    const vB = arcs[i + 1]! * vScale;
    computeReliefRing(ringB, scratch, radial, arcs[i + 1]!, rB, harmonics, effectiveAmplitude);
    for (let j = 0; j < radial; j++) {
      const j1 = (j + 1) % radial; // wrap 位取 j=0 预算值——θ=2π ≡ 0 浮点级一致
      const u0 = j / radial;
      const u1 = (j + 1) / radial;
      // 顶点流：a0 a1 b1 | a0 b1 b0（外向绕制——绕序与起伏无关，保持不变）
      emitReliefVertex(sink, ringA, j, pA, nA, bA, tA, rA, u0, vA);
      emitReliefVertex(sink, ringA, j1, pA, nA, bA, tA, rA, u1, vA);
      emitReliefVertex(sink, ringB, j1, pB, nB, bB, tB, rB, u1, vB);
      emitReliefVertex(sink, ringA, j, pA, nA, bA, tA, rA, u0, vA);
      emitReliefVertex(sink, ringB, j1, pB, nB, bB, tB, rB, u1, vB);
      emitReliefVertex(sink, ringB, j, pB, nB, bB, tB, rB, u0, vB);
    }
    const swap = ringA;
    ringA = ringB;
    ringB = swap;
  }
}

/** 主干底盖：封住从上方斜看进空心干身的可见洞；扇面 (c, V_j, V_{j+1})，法线 +Y。
 *  保持无起伏（近地视角不可见——树基 minY=0 贴地，盖沿与管壁首环的 ≤ 4mm 环形错位
 *  由地面遮挡；封洞功能不受影响）。 */
function emitBaseCapTri(sink: BarkSink, center: THREE.Vector3, radius: number, radial: number): void {
  const tangent = new THREE.Vector3(0, 1, 0); // 主干首站切向恒近 +Y（lean 幅度 ≤2.9°）
  const seed = Math.abs(tangent.y) < 0.9 ? UP : new THREE.Vector3(1, 0, 0);
  const n = seed.clone().sub(tangent.clone().multiplyScalar(tangent.dot(seed))).normalize();
  const b = tangent.clone().cross(n);
  for (let j = 0; j < radial; j++) {
    const th0 = (j / radial) * Math.PI * 2;
    const th1 = ((j + 1) / radial) * Math.PI * 2;
    const v0 = center.clone().addScaledVector(n, radius * Math.cos(th0)).addScaledVector(b, radius * Math.sin(th0));
    const v1 = center.clone().addScaledVector(n, radius * Math.cos(th1)).addScaledVector(b, radius * Math.sin(th1));
    for (const [vtx, u, vv] of [
      [center, 0.5, 0.5],
      [v0, 0.5 + 0.5 * Math.cos(th0), 0.5 + 0.5 * Math.sin(th0)],
      [v1, 0.5 + 0.5 * Math.cos(th1), 0.5 + 0.5 * Math.sin(th1)],
    ] as const) {
      sink.pos.push(vtx.x, vtx.y, vtx.z);
      sink.nrm.push(tangent.x, tangent.y, tangent.z);
      sink.uv.push(u, vv);
    }
  }
}

/** 卡角色判定（消费后映射——双卡 rng 恒等设计③；零 rng）：候选中心确定性散列 h 与
 *  preset 卡人口配比阈值比较——花簇卡（h < flowerFraction）/ 叶卡（h <
 *  flowerFraction + leafFraction）/ 裸枝（其余——blossom 5% 裸枝小档；default
 *  leafFraction = 1 恒全叶〔结构性零花卡零裸枝〕） */
function roleOf(center: THREE.Vector3, flowerFraction: number, leafFraction: number): CardRole {
  const h = posHash(center.x, center.y, center.z, ROLE_SALT);
  if (h < flowerFraction) return 'flower';
  if (h < flowerFraction + leafFraction) return 'leaf';
  return 'bare';
}

// ── 卡发射（组 1——花簇卡 v∈[0,5.95] / 叶卡 v∈[6.0,6.97]；u = 逐卡相位恒值）──

/**
 * 单卡发射（6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约（冻结接口）：**u = 逐卡相位
 * （candidate.rand，卡内 6 顶点同值——材质相位/变奏通道，不得当横向空间坐标用）**、
 * v = 沿卡长轴根 → 尖（花簇域 [0.0, 5.95] / 叶域 [6.0, 6.97]）。aLeafRand = rand；
 * aBend 根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——**花簇卡与叶卡同契约**〔卡组语义：
 *  混布/满冠风动两层成立——3b blossom 花簇卡长梗摆幅放大档的顶点域基础〕）。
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
  phase: number,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const bendRoot = 0.12 * hw; // 根边（簇位端语义）≈ 0
  const bendTip = 0.52 + 0.44 * hw; // 尖边大；树顶卡 > 树底卡（家族公式）
  const verts: [THREE.Vector3, number, number, number][] = [
    [r0, phase, vBase, bendRoot],
    [r1, phase, vBase, bendRoot],
    [t1, phase, vTip, bendTip],
    [r0, phase, vBase, bendRoot],
    [t1, phase, vTip, bendTip],
    [t0, phase, vTip, bendTip],
  ];
  for (const [v, u, vv, b] of verts) {
    pos.push(v.x, v.y, v.z);
    nrm.push(normal.x, normal.y, normal.z);
    uv.push(u, vv);
    rand.push(phase);
    bend.push(b);
  }
}

/**
 * Low 壳卡发射：簇心交叉竖卡——宽轴 w（水平单位向量）× 宽半幅 = ratio × 半幅（**卡
 *  语言比例在 Low 壳卡延续**——default 叶比例 0.41〔绿叶满冠〕/ blossom 混布壳按簇内
 *  多数角色〔花 0.85 / 叶 0.41——cerasifera 同法〕）、高轴 UP × 半幅；六顶点卡 /
 *  uv u = 壳卡身份散列（逐卡恒值）/ v 域随卡语言域（花簇域 [0, 5.95] / 叶域
 *  [6.0, 6.97]——档间颜色语义与 High 卡组同卡同域）/ aLeafRand / aBend 契约与 High
 *  卡同构（同公式同常数——档间风相位/摆幅语义一致）；卡面法线 = w × UP（水平——竖卡
 *  双面读向 + 方案 A 重建前提）。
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
  vBase: number,
  vTip: number,
): void {
  const halfW = half * ratio; // 卡语言比例延续（宽轴）
  const r0 = center.clone().addScaledVector(w, -halfW);
  const r1 = center.clone().addScaledVector(w, halfW);
  const t0 = r0.clone().addScaledVector(UP, half);
  const t1 = r1.clone().addScaledVector(UP, half);
  const n = w.clone().cross(UP).normalize();
  emitCard(pos, nrm, uv, rand, bend, r0, r1, t0, t1, n, cardRand, vBase, vTip, hw);
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 + 账目。
 * 拓扑：主干（含根部 flare）→ 5 骨架枝 + 1 领导枝（L1）→ 逐级递归（L2×3 / L3×3 / L4×3 /
 * L5×2 末梢）；枝角/长度/粗度/曲率 rng 驱动（骨架枝起角 44–60° 对铅垂斜伸-开张〔profile
 * 角域——双问 30–60° 带中带 + 宽缓弧：挂点高度分级 ×1.08→×0.76 + 角度梯度
 * +10…12°→−5…−7° + upturn 全正低链〔梢端略上翘——vase-to-spreading〕；**无拱起
 * 漂移**〔伞形专属语言不采用〕〕）；领导枝 0.46 中庸续顶——宽圆顶由骨架链共构。
 * 卡挂点：**末级枝顶生聚簇位**（L5 枝端一簇倒序优先 + 外段近端候选让位 + L4 近端
 * 一位——伞房花序顶生枝端语义）+ 通透过滤 + **卡人口配比角色映射**（default = 绿叶
 * 卡满冠〔零花卡零裸枝无地板〕；blossom = 花簇卡 0.60 + 幼叶卡 0.35 + 裸枝 0.05
 * 〔无地板〕——SPECTABILIS_CARD_POPULATIONS）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（长季绿叶满冠相——**preset
 * 只进消费后映射，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildSpectabilisGeometry(
  rng: () => number,
  profile: SpectabilisShapeProfile = SPECTABILIS_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: SpectabilisPresetId = 'default',
): SpectabilisGeometryResult {
  const lod = lodPlanFor(profile, level);
  const population = SPECTABILIS_CARD_POPULATIONS[preset];
  const ctx: BuildCtx = {
    bark: { pos: [], nrm: [], uv: [] },
    clusters: [],
    clustersCulled: 0,
    candidates: [],
    channels: [],
    levelBranches: [0, 0, 0, 0, 0],
    levelRadiusSum: [0, 0, 0, 0, 0],
    maxY: 0,
  };
  const bark = ctx.bark;

  // ── 全树形态参数（shapeProfile 域 + rng 连续抖动——皮结构计数固定）──
  const totalHeight = profile.heightDomain[0] + rng() * profile.heightDomain[1]; // 形态参数域树高（逐槽体量轴——slot-0 域 5.9–6.26m 中值 6.08 对锚 6.0m 目标；**材质树高锚 6.0 预定〔×1/6.0〕对账**：涌现带 6.0 ±2% 探针实测记档 asset 模块头——heightDomain 机制〔mume 复制第二例〕：域回调不破结构/rng 恒等）
  const crownRadius = (totalHeight * profile.crownWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 冠幅半径 = 冠幅比驱动（含 ±6% 抖动）——预期涌现 w/h ⊂ 生产锚 [0.9, 1.1]（探针实测记档 asset 模块头）
  const trunkBaseR = 0.16 + rng() * 0.04; // 根径 0.16–0.20m（DBH Unknown——工程设定，6m 级小乔木瘦干读向；cerasifera/mume 同档）
  const trunkH = totalHeight * (0.5 + rng() * 0.06); // 干高份额 0.50–0.56（家族方法常量——挂高段 0.42–0.64 × 本份额 ≈ 首枝高树高 0.21–0.36：中庸分枝位宽圆冠的换算承载；探针校准记档）
  const lean = randUnit(rng).multiplyScalar(jitter(rng, 0.05)); // 主干倾轴（≤2.9°——单干主导；干型 Unknown 单干工程口径族惯例）

  // ── 主干：14 环段锥度曲线（根部 flare 1.18×指数衰减 × 0.42 顶径锥度——家族常量）──
  const trunkPts: THREE.Vector3[] = [];
  const trunkRadii: number[] = [];
  const trunkTopR = trunkBaseR * 0.42;
  let dir = new THREE.Vector3(0, 1, 0).add(lean).normalize();
  let p = new THREE.Vector3(0, 0, 0);
  for (let i = 0; i <= profile.trunk.segs; i++) {
    const t = i / profile.trunk.segs;
    trunkPts.push(p.clone());
    const taper = trunkBaseR + (trunkTopR - trunkBaseR) * Math.pow(t, 0.85);
    const flare = 1 + 0.18 * Math.exp(-t * 7); // 根部张拉（轻度——家族常量）
    trunkRadii.push(Math.max(taper * flare, 0.01));
    if (i < profile.trunk.segs) {
      dir.add(randUnit(rng).multiplyScalar(profile.trunk.wander)).add(UP.clone().multiplyScalar(profile.trunk.upturn * 0.1)).normalize();
      p = p.clone().addScaledVector(dir, trunkH / profile.trunk.segs);
    }
  }
  emitTube(
    bark,
    thinStations(trunkPts, lod.stationStep[0]!),
    thinStations(trunkRadii, lod.stationStep[0]!),
    lod.radial[0]!,
    0.5,
    profile.barkRelief,
  );
  emitBaseCapTri(bark, trunkPts[0]!, trunkRadii[0]!, lod.radial[0]!);
  ctx.maxY = Math.max(ctx.maxY, trunkPts[trunkPts.length - 1]!.y);

  /** 主干半径插值（挂点处子枝起径连续源） */
  const trunkRadiusAt = (t: number): number => {
    const idx = t * profile.trunk.segs;
    const i = Math.min(profile.trunk.segs - 1, Math.floor(idx));
    return THREE.MathUtils.lerp(trunkRadii[i]!, trunkRadii[i + 1]!, idx - i);
  };
  const trunkPointAt = (t: number): THREE.Vector3 => {
    const idx = t * profile.trunk.segs;
    const i = Math.min(profile.trunk.segs - 1, Math.floor(idx));
    return trunkPts[i]!.clone().lerp(trunkPts[i + 1]!, idx - i);
  };

  // ── L1 骨架枝 ×5（起角 44–60° 对铅垂斜伸-开张〔双问 30–60° 带中带〕+ 方位均分 +
  //    asymmetry 散布抖动（散布互生——骨架排列 Unknown，Spec §6 域扩展记档）；挂高
  //    0.42–0.64 干高段 span 0.22（中庸分枝位）；rank 乘子承担环内势差 + 干向挂点
  //    高度分级 SCAFFOLD_LENGTH_TAPER ×1.08→×0.76 + 角度梯度低枝 +10…12° 平展 /
  //    高枝 −5…−7° 圆头闭合收角；**无拱起漂移**（宽圆姿态由 upturn 全正低链承载
  //    ——梢端略上翘，vs 伞形拱起外倾语言不采用）──
  const scaffoldCount = profile.scaffoldCount;
  const phase0 = rng() * Math.PI * 2;
  for (let i = 0; i < scaffoldCount; i++) {
    const rank = Math.min(i, profile.scaffoldRankLength.length - 1);
    const az = phase0 + (i / scaffoldCount) * Math.PI * 2 + jitter(rng, profile.asymmetry * 0.88); // 方位抖动 ±25°·(asymmetry/0.5)——互生散布
    const attachT = profile.scaffoldAttachMin + (i / scaffoldCount) * profile.scaffoldAttachSpan + jitter(rng, 0.06);
    // 干向挂点高度分级（宽圆剪影）：挂点在挂高段内归一位置——低枝长且平展（冠基
    // 放张）/ 高枝短且收角（圆头闭合），确定性随 attachNorm 插值
    const attachNorm = THREE.MathUtils.clamp(
      (attachT - profile.scaffoldAttachMin) / Math.max(profile.scaffoldAttachSpan, 1e-4),
      0,
      1,
    );
    // 起角（对铅垂）→ 方向分量：水平 sin / 铅垂 cos；角度梯度：挂点低端平展
    // （+10…+12°——冠基放张）/ 高端收角（−5…−7°——圆头闭合），确定性随 attachNorm 插值
    const tiltMin =
      profile.scaffoldAngleMin +
      THREE.MathUtils.lerp(SCAFFOLD_ANGLE_TAPER.minLow, SCAFFOLD_ANGLE_TAPER.minHigh, attachNorm);
    const tiltMax = Math.max(
      tiltMin + 2,
      profile.scaffoldAngleMax +
        THREE.MathUtils.lerp(SCAFFOLD_ANGLE_TAPER.maxLow, SCAFFOLD_ANGLE_TAPER.maxHigh, attachNorm),
    );
    const tilt = THREE.MathUtils.degToRad(tiltMin + rng() * (tiltMax - tiltMin));
    const conicalGrade = THREE.MathUtils.lerp(SCAFFOLD_LENGTH_TAPER[0], SCAFFOLD_LENGTH_TAPER[1], attachNorm);
    const length = crownRadius * profile.scaffoldRankLength[rank]! * (0.94 + rng() * 0.12) * conicalGrade;
    const attach = trunkPointAt(attachT);
    const dirH = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    const bDir = dirH.clone().multiplyScalar(Math.sin(tilt)).add(UP.clone().multiplyScalar(Math.cos(tilt))).normalize();
    const startR = trunkRadiusAt(attachT) * profile.scaffoldThickness * profile.scaffoldRankRadius[rank]!;
    growBranch(ctx, rng, profile, lod, 0, attach, bDir, length, startR, az);
    // 枝干通道②：骨架枝基段保护带（初方向直线近似——主干大枝进冠不被封死）
    ctx.channels.push(
      segOf(attach, attach.clone().addScaledVector(bDir, length * profile.channelLengthRatio), profile.channelRadius * profile.channelBranchScale),
    );
  }
  // ── L1 领导枝 ×1（中庸 0.46 续顶——宽圆顶由骨架链共构、领导不翻转树顶（T009.3
  //    警示安全带内）；leaderLengthRatio 表达强度，直立系数 0.92 为家族方法常量）──
  const leaderAz = rng() * Math.PI * 2;
  const leaderDir = new THREE.Vector3(Math.cos(leaderAz) * 0.4, 0.92, Math.sin(leaderAz) * 0.4).normalize();
  const leaderLen = (totalHeight - trunkH) * (profile.leaderLengthRatio + rng() * 0.08);
  const leaderAttach = trunkPointAt(0.98);
  const leaderProtectEnd = leaderAttach.clone().addScaledVector(leaderDir, leaderLen * profile.channelLengthRatio);
  growBranch(ctx, rng, profile, lod, 0, leaderAttach, leaderDir, leaderLen, trunkRadiusAt(0.98) * 0.62, leaderAz);
  // 枝干通道①：主干→领导枝保护段终点 = 连续中轴保护带（主干近直立 + 领导枝 0.92 直立，
  // 近共线直线近似）——主干大枝进冠不被封死；骨架枝基段保护带见上
  ctx.channels.push(segOf(new THREE.Vector3(0, 0, 0), leaderProtectEnd, profile.channelRadius));
  ctx.channels.push(segOf(leaderAttach, leaderProtectEnd, profile.channelRadius * profile.channelBranchScale));

  // ── 冠参考系（密度场判定基准）：中心/半高按 profile 比例 × 全树实际高，半径 = 冠幅生成参数 ──
  const treeTopY = ctx.maxY;
  const crownCenterY = treeTopY * profile.crownCenterRatio;
  const crownHalfH = treeTopY * profile.crownHeightRatio * 0.5;
  const crownR = crownRadius * 1.06; // 叶位径向外扩余量

  // ── 局部空腔（规则③）：rng 固定消费（每腔 4 次）——同 seed 同空腔 ──
  const voids: CavitySphere[] = [];
  for (let i = 0; i < profile.voidCount; i++) {
    const d = randUnit(rng); // 2 次
    const rr = profile.voidCenterBias * (0.25 + 0.75 * Math.sqrt(rng())); // 偏内分布
    const center = new THREE.Vector3(
      d.x * rr * crownR,
      crownCenterY + d.y * rr * crownHalfH * 0.8, // 垂直向压扁（冠形）
      d.z * rr * crownR,
    );
    voids.push({ center, radius: profile.voidRadiusMin + rng() * (profile.voidRadiusMax - profile.voidRadiusMin) });
  }

  // ── 冠内通透过滤：通道（硬）→ 空腔（硬）→ 密度场（rng 概率；每卡无条件消费 1 次——
  //    确定性；**两卡均无壳带地板**（default 满冠无地板同 yedoensis foliage / blossom
  //    混布相无地板——密度场原值直行：roll 每候选无条件恰 1 次消费，preset 不进
  //    阈值比较，消费次数与 preset 无关）──
  const survivors: CardCandidate[] = [];
  let channelRejects = 0;
  let voidRejects = 0;
  let gradientRejects = 0;
  const qCandidates = [0, 0, 0, 0, 0];
  const qSurvived = [0, 0, 0, 0, 0];
  /** 冠内归一化径向深度（与密度场同口径：水平半径 / 该高度冠壳半径，端盖保护 0.3） */
  const qOf = (c: THREE.Vector3): number => {
    const dy = (c.y - crownCenterY) / crownHalfH;
    const shellFactor = Math.sqrt(Math.max(0, 1 - dy * dy));
    const rShell = Math.max(shellFactor, 0.3) * crownR;
    return Math.hypot(c.x, c.z) / rShell;
  };
  for (const card of ctx.candidates) {
    const c = card.center;
    const qBucket = Math.min(4, Math.floor(qOf(c) / 0.2));
    qCandidates[qBucket]!++;
    const roll = rng(); // 无条件消费（消费次数与数据分支/preset 无关）
    let keep = true;
    if (keep) {
      for (const ch of ctx.channels) {
        if (distToSegmentSq(c.x, c.y, c.z, ch.ax, ch.ay, ch.az, ch.bx, ch.by, ch.bz) < ch.r2) {
          keep = false;
          channelRejects++;
          break;
        }
      }
    }
    if (keep) {
      for (const v of voids) {
        if (c.distanceToSquared(v.center) < v.radius * v.radius) {
          keep = false;
          voidRejects++;
          break;
        }
      }
    }
    if (keep) {
      // 内层密度衰减（规则②）：q = 冠内归一化径向深度（与 qOf 同口径）
      const q = qOf(c);
      let density: number;
      if (q >= profile.crownShellStart) density = 1;
      else if (q <= profile.crownCoreStart) density = profile.coreDensityFloor;
      else {
        density =
          profile.coreDensityFloor +
          (1 - profile.coreDensityFloor) *
            ((q - profile.crownCoreStart) / (profile.crownShellStart - profile.crownCoreStart));
      }
      const heightBias = 1 + profile.crownTopBias * ((c.y / treeTopY) * 2 - 1); // 冠顶偏置
      const threshold = profile.canopyDensity * density * heightBias;
      if (roll >= Math.min(1, Math.max(0, threshold))) {
        keep = false;
        gradientRejects++;
      }
    }
    if (keep) {
      survivors.push(card);
      qSurvived[qBucket]!++;
    }
  }

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——10 候选
  //    5 张；通透过滤与角色映射对全候选照常执行 → Mid 存活卡 ⊂ High 存活卡逐位
  //    同位）；Low 壳卡模式不烘焙簇内卡（候选生成/通透过滤/角色映射已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  // ── 卡角色映射（消费后——确定性散列 + 配比阈值，零 rng；档间/卡间决策逐位同源）：
  //    花簇卡（v∈[0,5.95] 花域）+ 叶卡（v∈[6.0,6.97] 叶域）+ 裸枝（不发射——blossom
  //    5% 裸枝小档；default 配比 1 恒全叶）──
  let flowerCards = 0;
  let leafCards = 0;
  let bareCards = 0;
  /** 逐簇存活角色计数（Low 逐簇混布壳的多数角色判定源——cerasifera 同法，档间同源） */
  const clusterFlowerSurv = new Array(ctx.clusters.length).fill(0);
  const clusterLeafSurv = new Array(ctx.clusters.length).fill(0);
  for (const card of survivors) {
    const role = roleOf(card.center, population.flowerFraction, population.leafFraction);
    if (role === 'bare') bareCards++;
    else if (role === 'flower') {
      flowerCards++;
      clusterFlowerSurv[card.clusterIndex]!++;
    } else {
      leafCards++;
      clusterLeafSurv[card.clusterIndex]!++;
    }
  }
  /** 烘焙过滤（Mid 掩码 × 角色 bare 剔除——bare 候选不进烘焙；两角色同掩码） */
  const bakedFlower: CardCandidate[] = [];
  const bakedLeaf: CardCandidate[] = [];
  for (const card of bakedCards) {
    const role = roleOf(card.center, population.flowerFraction, population.leafFraction);
    if (role === 'flower') bakedFlower.push(card);
    else if (role === 'leaf') bakedLeaf.push(card);
  }
  const bakedFlowerCards = bakedFlower.length;
  const bakedLeafCards = bakedLeaf.length;
  /** Low 壳卡账目归卡（卡语言键控：default = 恒绿叶壳〔零花卡的满冠身份跨档延续〕/
   *  blossom = 逐簇混布壳〔簇内存活候选多数角色——花壳/叶壳，混布身份在 Low 延续〕；
   *  花壳 × 每簇 2 卡归账，与烘焙壳卡数一致——stats 归账与组 1 三角守恒一致） */
  const shellCardsCount = lod.shellCards ? ctx.clusters.length * LOW_SHELL_CARDS_PER_CLUSTER : 0;
  const shellFlowerClusters = lod.shellCards
    ? ctx.clusters.filter((_, ci) => clusterFlowerSurv[ci]! > clusterLeafSurv[ci]!).length
    : 0;
  const statsFlowerCards = lod.shellCards
    ? (preset === 'blossom' ? shellFlowerClusters * LOW_SHELL_CARDS_PER_CLUSTER : 0)
    : bakedFlowerCards;
  const statsLeafCards = lod.shellCards ? shellCardsCount - statsFlowerCards : bakedLeafCards;

  // ── 簇账目：逐簇烘焙卡数（两角色合并）+ 逐烘焙卡簇内归一化半径（烘焙序对齐；Low 壳
  //    卡无簇内径向分布语义——r̂ 记壳面恒 1.0，账目长度与烘焙卡数的既有不变量延续）──
  const clusterLeaves: number[] = new Array(ctx.clusters.length).fill(0);
  const cardRhat: number[] = [];
  if (lod.shellCards) {
    clusterLeaves.fill(LOW_SHELL_CARDS_PER_CLUSTER);
  } else {
    for (const card of bakedCards) {
      if (roleOf(card.center, population.flowerFraction, population.leafFraction) === 'bare') continue; // bare 不入簇账
      clusterLeaves[card.clusterIndex]!++;
      cardRhat.push(card.rhat);
    }
  }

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
  /** 逐花簇卡所属簇索引（团簇布位断言消费面——烘焙花簇卡序对齐；Low 壳卡 = 逐簇
   *  两卡的簇序展开〔blossom 花壳簇〕） */
  const flowerCardClusters: number[] = [];
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：逐保留簇交叉双竖卡——宽轴 = 簇切向水平投影 / 其水平垂直（任意
    //    水平方位至少一卡正面可读——确定性几何非 billboard）；簇位/簇半径与 High 同源，
    //    半幅吞并簇半径（LOW_SHELL_MARGIN）；比例与 v 域随卡语言走（default = 叶域
    //    0.41 绿叶壳〔零花卡满冠身份跨档延续〕/ blossom = 逐簇混布〔花 0.85 / 叶 0.41
    //    按簇内存活候选多数角色——cerasifera 同法，档间剪影/颜色语义按卡延续 + 混布
    //    身份在 Low 延续〕）──
    for (let ci = 0; ci < ctx.clusters.length; ci++) {
      const cluster = ctx.clusters[ci]!;
      const flowerShell = preset === 'blossom' && clusterFlowerSurv[ci]! > clusterLeafSurv[ci]!;
      const ratio = flowerShell ? FLOWER_CARD_RATIO : LOW_SHELL_RATIO_LEAF;
      const vBase = flowerShell ? FLOWER_UV_V_BASE : LEAF_UV_V_BASE;
      const vTip = flowerShell ? FLOWER_UV_V_TOP : LEAF_UV_V_TIP;
      const half = cluster.radius + LOW_SHELL_MARGIN;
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
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        cluster.center, h, half, ratio,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 0), hw, vBase, vTip,
      );
      emitShellCard(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        cluster.center, perp, half, ratio,
        shellCardRandOf(cluster.center.x, cluster.center.y, cluster.center.z, 1), hw, vBase, vTip,
      );
      cardRhat.push(1, 1); // 壳面 r̂ 恒 1.0（壳即簇外壳）
      if (flowerShell) flowerCardClusters.push(ci, ci);
    }
  } else {
    // ── 花簇卡烘焙（v∈[0.0,5.95] 花域——**团簇卡竖卡**：方位轴 = 候选中心确定性散列
    //    方位（零 rng——yedoensis 团簇卡结构复制位）、法线水平 n = axis×UP〔方案 A
    //    横向重建前提〕；卡宽 0.22–0.30 大花档 × 长 = 宽/0.85 冻结比例——尺寸域 =
    //    SPECTABILIS_FLOWER_CLUSTER_CARD 消费后映射；1 卡 = 1 个顶生伞房聚簇〔4–6 朵
    //    ——朵位布点/瓣形/蕾-花双色归材质 SDF 层〕）──
    for (const card of bakedFlower) {
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      const width =
        SPECTABILIS_FLOWER_CLUSTER_CARD.cardWidthMin + card.widthU * SPECTABILIS_FLOWER_CLUSTER_CARD.cardWidthSpan;
      const height = width / FLOWER_CARD_RATIO; // 冻结比例 0.85（尺寸抖动仅缩放不改比例）
      const az = posHash(card.center.x, card.center.y, card.center.z, FLOWER_AXIS_SALT) * Math.PI * 2;
      const axis = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
      const n = axis.clone().cross(UP).normalize(); // 水平法线——竖卡双面读向 + 方案 A 重建前提
      const halfW = width / 2;
      // 单侧向上发射：根边（下缘）过候选中心、卡向上伸 height——根边中点 = 通透过滤
      // 判定点（候选中心——与叶卡「根边含中心」口径对齐；聚簇自枝梢向上外绽放读向）
      const r0 = card.center.clone().addScaledVector(axis, -halfW);
      const r1 = card.center.clone().addScaledVector(axis, halfW);
      const t1 = r1.clone().addScaledVector(UP, height);
      const t0 = r0.clone().addScaledVector(UP, height);
      emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, FLOWER_UV_V_BASE, FLOWER_UV_V_TOP, hw);
      flowerCardClusters.push(card.clusterIndex);
    }
    // ── 叶卡烘焙（v∈[6.0,6.97] 叶域——族默认取向〔黄金角互生 + 平展 + 滚转〕；卡宽
    //    0.04–0.06 × 长/宽 2.3–2.6 = profile 契约域消费后映射；blossom 幼叶与
    //    default 成叶同域同取向）──
    for (const card of bakedLeaf) {
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      const width = profile.leafWidthMin + card.widthU * profile.leafWidthSpan;
      const height = width * (profile.leafAspectMin + card.aspectU * profile.leafAspectSpan);
      const half = width / 2;
      const r0 = card.center.clone().addScaledVector(card.leafSide, -half);
      const r1 = card.center.clone().addScaledVector(card.leafSide, half);
      const t0 = r0.clone().addScaledVector(card.leafDir, height);
      const t1 = r1.clone().addScaledVector(card.leafDir, height);
      const n = card.leafSide.clone().cross(card.leafDir).normalize();
      emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, LEAF_UV_V_BASE, LEAF_UV_V_TIP, hw);
    }
  }

  // ── minY 精确贴地：全树（皮+卡）最低点上移至 0 ──
  let minY = Infinity;
  for (let i = 1; i < bark.pos.length; i += 3) minY = Math.min(minY, bark.pos[i]!);
  for (let i = 1; i < cardPos.length; i += 3) minY = Math.min(minY, cardPos[i]!);
  if (minY !== 0 && Number.isFinite(minY)) {
    for (let i = 1; i < bark.pos.length; i += 3) bark.pos[i]! -= minY;
    for (let i = 1; i < cardPos.length; i += 3) cardPos[i]! -= minY;
  }

  // ── 层几何组装：树皮（aLeafRand/aBend 恒 0——mergeGeometries 属性集一致）──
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

  const geometry = mergeGeometries([barkGeo, cardGeo], true); // 层间成组 → 恰 2 组（皮 0 / 卡 1——花簇卡入卡组）
  barkGeo.dispose(); // 合并拷贝数据，层中间体即弃
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_tree_spectabilis 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  return {
    geometry,
    stats: {
      barkTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      flowerCards: statsFlowerCards,
      flowerTriangles: statsFlowerCards * 2,
      leafCards: statsLeafCards,
      leafTriangles: statsLeafCards * 2,
      bareCards,
      preset,
      cardCandidates: ctx.candidates.length,
      channelRejects,
      voidRejects,
      gradientRejects,
      levelBranches: ctx.levelBranches,
      levelMeanStartRadius: ctx.levelBranches.map((n, i) => (n > 0 ? ctx.levelRadiusSum[i]! / n : 0)),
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
      })),
      clustersCulled: ctx.clustersCulled,
      clusterLeaves,
      clusterLeafMin: clusterLeaves.length > 0 ? Math.min(...clusterLeaves) : 0,
      clusterLeafMean:
        clusterLeaves.length > 0 ? clusterLeaves.reduce((s, n) => s + n, 0) / clusterLeaves.length : 0,
      clusterLeafMax: clusterLeaves.length > 0 ? Math.max(...clusterLeaves) : 0,
      cardRhat,
      flowerCardClusters,
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（22402 恒等——花簇卡入卡组后回归）、组 1 = 卡组
  // （三角 = 花簇 + 叶卡 × 2——守恒断言消费几何 groups，先例同款口径）
}

/** 通道线段构造（半径平方预热） */
function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 分枝递归：level 0–4（L1–L5）；路径 = 起点方向 + 每步游走 + 上举偏置（海棠花
 * upturn 链 [0.09,0.07,0.05,0.04,0.03] 单调递减**全正低链**——大枝斜上 → 中级平伸 →
 * 枝梢微上翘的 vase-to-spreading 语言，profile levels；**无拱起漂移参数**——伞形
 * 专属语言不采用）；起径 = 父径 × profile.radiusRatio[level]、末径 = 起径 ×
 * profile.endRatio[level]；子枝挂点内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞——
 * 树皮微起伏幅度 ≈ 1.1% 局部半径，≪ 内埋余量，接缝安全不变）；末两级 = **顶生聚簇
 * 位**（L5 枝端一簇 + 外段近端候选 + L4 近端一位——簇空间 + K=10 候选，花簇卡/叶卡
 * 角色映射见主生成段）；通透过滤在收冠后统一执行，内层稀疏由密度场接管。
 * LOD：站点序列全分辨率计算（游走 rng 全消费——档间逐位同源），管发射按 lod 计划
 * 抽稀（径向降段 + 站点隔 1 抽 1 + 未发射级跳过 emitTube——Mid 的发射管 = 同一曲线
 * 的弦近似）；簇决策/簇内候选生成/卡角色映射与档位、preset 均无关（角色映射零 rng、
 * 候选表驱动——发射省略不省略消费）。
 */
function growBranch(
  ctx: BuildCtx,
  rng: () => number,
  profile: BroadleafShapeProfile,
  lod: LodEmissionPlan,
  level: number,
  start: THREE.Vector3,
  dirIn: THREE.Vector3,
  length: number,
  startR: number,
  phase: number,
): void {
  const spec = profile.levels[level]!;
  const endR = Math.max(startR * profile.endRatio[level]!, 0.004);
  const pts: THREE.Vector3[] = [];
  const radii: number[] = [];
  let d = dirIn.clone().normalize();
  // 子枝起点内埋（回退进父枝体内；末级细枝回退量加大遮梢孔）
  const p0 = start.clone().addScaledVector(d, -(startR * 2.5 + 0.015));
  let p = p0;
  for (let i = 0; i <= spec.segs; i++) {
    const t = i / spec.segs;
    pts.push(p.clone());
    radii.push(startR + (endR - startR) * t); // 线性锥度（连续到子级）
    if (i < spec.segs) {
      d.add(randUnit(rng).multiplyScalar(spec.wander)).normalize();
      // 上举偏置随 t 增强（upturn 链——L4/L5 低正 = 枝梢微上翘的 vase-to-spreading 语言）
      d.add(UP.clone().multiplyScalar(spec.upturn * t * 0.5)).normalize();
      p = p.clone().addScaledVector(d, length / spec.segs);
    }
  }
  // 管发射按档位计划：未发射级（Mid L5 / Low L2–L5）只递归不发射——站点/簇位/卡候选/rng 照常
  if (lod.emitTube[level]) {
    emitTube(
      ctx.bark,
      thinStations(pts, lod.stationStep[1 + level]!),
      thinStations(radii, lod.stationStep[1 + level]!),
      lod.radial[1 + level]!,
      0.5,
      profile.barkRelief,
    );
  }
  ctx.levelBranches[level]!++;
  ctx.levelRadiusSum[level]! += startR;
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

  // ── 顶生聚簇位（末两级 L4/L5——**海棠花顶生聚簇拓扑**：L5 枝端一簇〔t=1，倒序
  //    先生成优先保留——伞房花序顶生枝端语义〕+ 外段近端一簇候选〔t ≈
  //    clusterInnerStartL5，同枝短梢由簇级距离抑制让位〕；L4 次级枝近端一位；簇空间
  //    = 聚簇布置球（簇半径 ≈ 0.08–0.14，大花簇卡 0.22–0.30 自簇心常态伸出——卡贴
  //    簇位）；黄金角互生螺旋 K=10 候选（default 叶卡满冠 + blossom 花簇卡/幼叶卡
  //    混布——同一候选流，角色与配比由 SPECTABILIS_CARD_POPULATIONS 键控）；簇间
  //    间距抑制 = 聚簇近邻档 clusterMinSeparation 0.46（同枝近端位让位枝端位 + 跨枝
  //    共位保险，见 profile）──
  const clusterCount = level === 3 ? profile.clustersL4 : level === 4 ? profile.clustersL5 : 0;
  if (clusterCount > 0) {
    const isL5 = level === 4;
    const inner = isL5 ? profile.clusterInnerStartL5 : profile.clusterInnerStartL4;
    const candidatesPerCluster = isL5 ? profile.clusterLeavesL5 : profile.clusterLeavesL4;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1，顶生聚簇主位），其余在外段均匀散布（+抖动）；
      // 生成序枝端簇优先（倒序）——簇级抑制先保证枝端簇位，近端簇让位（顶生读向）
      const spread = clusterCount === 1 ? 0.6 : i / (clusterCount - 1);
      const t = THREE.MathUtils.clamp(inner + spread * (1 - inner) + jitter(rng, 0.05), 0, 1);
      const attach = pointAt(t);
      // 簇方向承接挂点局部切向（簇-枝梢生长关系；t 端点自动退化为单侧差分）
      const tangent = pointAt(Math.min(1, t + 0.15)).sub(pointAt(Math.max(0, t - 0.15))).normalize();
      // 簇半径：profile 域抽样 × 挂簇枝长比例上限 cap（rng 先消费再 cap——消费次数恒定；
      //  短枝梢簇随之缩小：簇尺度随枝条活力，且同枝两簇中心距 > 半径和——簇间间隙成立）
      const radius = Math.min(
        (profile.clusterRadiusMinL5 + rng() * profile.clusterRadiusSpanL5) *
          (isL5 ? 1 : profile.clusterRadiusScaleL4),
        length * profile.clusterRadiusLengthCap,
      );
      // 簇中心 = 挂点沿簇方向前移（极近——簇坐枝梢稍前方，卡量越枝端）
      const center = attach.clone().addScaledVector(tangent, radius * profile.clusterForwardOffset);
      // 簇级显式剔除：与已保留簇中心距 < clusterMinSeparation×(ri+rj) 的簇位丢弃（同枝
      // 近端位让位枝端位〔顶生聚簇语义〕+ 父子/兄弟枝梢拓扑共位——后生成者让位）；
      // 簇位与候选 rng 仍无条件消费，消费次数与数据分支无关
      let kept = true;
      for (const k of ctx.clusters) {
        if (center.distanceTo(k.center) < profile.clusterMinSeparation * (radius + k.radius)) {
          kept = false;
          break;
        }
      }
      const clusterIndex = ctx.clusters.length;
      if (kept) {
        ctx.clusters.push({ level, attach: attach.clone(), center: center.clone(), radius, dir: tangent.clone() });
      } else {
        ctx.clustersCulled++;
      }
      // 簇平面基（⊥ 簇方向 = 挂点枝切向——互生平展摊开的簇平面，族默认）
      let u1 = tangent.clone().cross(UP);
      if (u1.lengthSq() < 1e-4) u1 = new THREE.Vector3(1, 0, 0); // 近铅垂切向的确定性回退
      u1.normalize();
      const u2 = tangent.clone().cross(u1).normalize();
      for (let j = 0; j < candidatesPerCluster; j++) {
        // 互生螺旋方位：黄金角步进 + 抖动（「叶互生」族默认的簇内方位语言——φ_j =
        //  j×137.5° + 抖动）1 次
        const phi = j * GOLDEN_ANGLE + jitter(rng, 0.45);
        const wobble = randUnit(rng); // 2 次（互生自然不齐的弱球面抖动）
        // 外壳偏置：r̂ = mix(1−shellBias, 1, rng^γ)——卡位宽域平摊分布（簇心 = 聚簇位；
        //  壳位 = 花簇卡主布区〔顶生聚簇 = 冠壳层一年生枝端〕与叶卡外密内疏的共用值）1 次
        const rhat =
          1 - profile.clusterShellBias + profile.clusterShellBias * Math.pow(rng(), profile.clusterShellGamma);
        // 互生偏移方向：簇平面辐射 + 沿枝向前倾（FORWARD_TILT）+ 弱抖动
        const offsetDir = u1
          .clone()
          .multiplyScalar(Math.cos(phi))
          .add(u2.clone().multiplyScalar(Math.sin(phi)))
          .add(tangent.clone().multiplyScalar(ALT_FORWARD_TILT))
          .add(wobble.clone().multiplyScalar(ALT_WOBBLE))
          .normalize();
        const cardCenter = center.clone().addScaledVector(offsetDir, rhat * radius);
        // 叶卡尖方向：辐射外向 + 平展上举（族默认平展——PLANE_LIFT 0.10）
        const cardDir = offsetDir.clone().add(UP.clone().multiplyScalar(PLANE_LIFT)).normalize();
        let side = cardDir.clone().cross(UP);
        if (side.lengthSq() < 1e-4) side = new THREE.Vector3(1, 0, 0);
        side.normalize();
        const roll = rng() * Math.PI; // 卡面滚转（取向随机——打散规则感；族默认沿用）1 次
        side.applyAxisAngle(cardDir, roll).normalize();
        // 卡根朝内：cardDir 与簇内偏移方向反向时 dir/side 同取负（卡面不变、根尖互换、
        // 法线不变），叶尖恒指簇外——「叶自簇位向外生长」读向（根边 v = 叶域基端
        // = aBend 低端 = 叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关，调
        // clusterMinSeparation 等参数时候选随机流不重排——确定性纪律）；**存 u 值不落
        // 域**——花簇卡/叶卡尺寸域映射在烘焙阶段按角色键控（双卡 rng 恒等设计③：
        // 同一 u 值域改写，消费数与角色/preset 无关）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次（花簇卡冻结比例不消费此值——消费数不变）
        const rand = rng(); // 1 次（aLeafRand + uv.u 逐卡相位）
        if (kept) {
          ctx.candidates.push({
            center: cardCenter,
            leafDir: cardDir,
            leafSide: side,
            widthU,
            aspectU,
            rand,
            rhat,
            clusterIndex,
            emitOrdinal: j, // 簇内候选序（Mid 掩码位——见 CardCandidate.emitOrdinal 注释）
          });
        }
      }
    }
  }

  // 子级递归（L5 末级无子）
  if (level < profile.levels.length - 1) {
    const plan = profile.childPlan[level]!;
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
        // 延伸枝：延续父向 + 轻微上扬与游走
        childDir = tTan.clone().add(UP.clone().multiplyScalar(0.18)).add(randUnit(rng).multiplyScalar(0.25)).normalize();
      } else {
        // 侧枝：方位按父相位角均分展开（冠向四周填充 + 抖动；二级枝对一级枝张角——
        // branch_angle 度数 Unknown（枝姿斜伸-开张定性 Verified，读向由 upturn 链
        // + 挂点分级承载），家族方法常量承载
        childPhase = phase + i * plan.phaseStep + jitter(rng, 0.35);
        const h = new THREE.Vector3(Math.cos(childPhase), 0, Math.sin(childPhase));
        childDir = h
          .multiplyScalar(0.8)
          .add(UP.clone().multiplyScalar(0.2 + rng() * 0.35))
          .add(tTan.clone().multiplyScalar(0.25))
          .normalize();
      }
      const lenRatio = profile.lengthRatioBase + rng() * profile.lengthRatioSpan + (level + 1) * 0.03; // 逐级长度衰减
      growBranch(
        ctx,
        rng,
        profile,
        lod,
        level + 1,
        attach,
        childDir,
        length * lenRatio,
        attachR * profile.radiusRatio[level]!,
        childPhase,
      );
    }
  }
}
