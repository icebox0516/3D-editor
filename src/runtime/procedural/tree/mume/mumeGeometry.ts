/**
 * runtime/procedural/tree/mume/mumeGeometry —— 梅花（*Armeniaca mume* Sieb. var.
 * *mume*〔FRPS 38 原变种口径，现口径 *Prunus mume*〕，蔷薇科落叶小乔木——**花木族
 * 第四成员·白系回环第二点 + 单生朵卡布局第三式〔腋生节位列〕+ zigzag 强表达首例
 * 〔新骨架枝姿语言位〕+ 先花后叶满壳双卡（yedoensis 型）方法复制第三例**）CPU 几何
 * 生成器（T013.4 Step 3a，阔叶家族第十七实例——方法复制自紫叶李 T013.2 通路 ../
 * cerasifera/cerasiferaGeometry〔单生朵卡 + 双卡分源 + 圆头姿态最近先例〕+ 碧桃
 * T013.3〔先花后叶满壳 default/foliage 卡位语义 + 5.5m 树高档〕，契约字段语义不变：
 * 五级递归分枝拓扑 / 锥度管状枝干 / 枝梢驱动卡簇 / 冠内通透三规则 / 树皮近景微起伏 /
 * LOD 三档同流派生全部沿用；梅花数值与算法差异点见下）。
 *
 * 职责：morphRng（mulberry32 流，消费顺序即契约——同 seed 逐位同结果）驱动的五级递归
 *      分枝拓扑 → 锥度管状枝干（平行传输标架）→ 枝梢驱动**双卡分源卡组**（default =
 *      花卡满壳 + 零星叶 + 裸枝小档；foliage = 绿叶满冠——卡人口见 mumeShapeProfile
 *      的 MUME_CARD_POPULATIONS），产出树皮/卡两层非索引几何；层间
 *      mergeGeometries(useGroups=true) 恰 2 组（D15 免组膨胀：皮 0 / 卡 1——**花卡入
 *      卡组（组 1）**：v 域分配冻结要求花卡域从 v=0 起〔见 uv 契约〕，与皮管弧长域
 *      v≤≈1.6 不可同材质共存——三先例同款组归属）。形态参数类型 = 阔叶家族契约
 *      ../broadleaf/broadleafShapeProfile（第十七实例）+ 资产侧扩展 MumeShapeProfile
 *      （heightDomain 逐槽体量域），数值与槽组合见 ./mumeShapeProfile（全部数值依据
 *      docs/research/mume-reference.md Spec 1.0——主代理采样终审零修正 2026-10-02；
 *      **该文件只读——参数面缺陷回传主代理裁决，Step 3a 纪律**）。
 *
 * ── 双卡 rng 消费恒等（profile 模块头设计①②③的几何实现，模块级承诺——rng 恒等
 *    设计锁第三例，yedoensis/cerasifera/persica 同法直接复制）──
 *   ① 骨架/干/簇位生成**不读 preset**——两卡逐位同流（同 seed 同骨架的卡间骨架一致性
 *      验收项的几何侧保证：default/foliage 两卡皮组 position 逐位相等——测试锁）；
 *   ② 每簇位卡候选 K = clusterLeavesL5/L4 = 6（槽间恒等**且卡间恒等**——K 不进双卡
 *      人口表 = 恒等的结构性保证），每候选固定消费 8 次（簇内位形 φ 1 + 球面抖动 2 +
 *      壳偏置 r̂ 1 + 滚转 1 + 宽度抽样 1 + 长宽比抽样 1 + 卡随机 1）——消费次数与
 *      preset / 角色映射无关；
 *   ③ preset 差异全部落在「消费后映射」——零新增 rng：
 *      - 卡种角色（花卡/零星叶/裸枝 vs 绿叶卡）= 候选中心确定性散列 posHash + 卡人口
 *        配比阈值（MUME_CARD_POPULATIONS 键控——koelreuteria 花果零 rng 账目法的
 *        双卡推广，三先例同法）；
 *      - 卡尺寸域按 (preset 无关, 角色) 键控映射——**同一尺寸抽样 u 的值域改写**：
 *        叶卡宽 = leafWidthMin + u×span、长 = 宽×(aspectMin + u'×aspectSpan)（profile
 *        契约域——default 零星叶与 foliage 满冠叶共用同域）；花卡宽 =
 *        MUME_FLOWER_CARD.cardWidthMin + u×span、长 = 宽/cardWidthLengthRatio
 *        （0.85 冻结）——消费数不变（花卡不消费 aspectU 值但照常消费）；
 *      - default 壳带存活地板 0.98 = 密度场键控抬升（q ≥ crownShellStart 时存活阈值
 *        max(密度场值, shellSurvivalFloor)——**数据分支不回卷 rng**，roll 每候选无
 *        条件恰 1 次消费；foliage floor 0 不抬升，密度场原值直行）；
 *      - **zigzag 折角全确定性零 rng**（方位角交替折角 = posHash 逐枝幅度 + 段序奇偶
 *        交替符号——preset/level 均不进折叠决策，档间卡间骨架逐位同源）。
 *      ⇒ 同槽 default/foliage 两卡 rng 消费次数逐位恒等（测试锁）；跨槽/跨 seed 随
 *      保留簇数浮动（通透 roll 计数 = 存活候选数——家族机制）。
 *
 * ── zigzag 强表达（**新骨架枝姿语言位首例——本资产核心新语义**，Step 1 裁定 3 的
 *    几何侧；MUME_ZIGZAG 参数面承载）──
 *    **末级枝（L4/L5）方位角交替折角 + 节间短缩**：每枝折角幅度 = 25° + 逐枝确定性
 *    散列 × 15°（枝内恒定——同枝同折角读向），段序奇偶交替符号（+θ/−θ 锯齿——net
 *    航向守恒、横向锯齿偏移 ≈ 段长×sin θ ≈ 2–3cm/折）；**零 rng**（posHash + 奇偶
 *    ——确定性纪律与双卡/档间恒等不破）；wander 末级压低 0.12（profile——zigzag 为
 *    末级角度性格主体，随机游走压低使折角读向连贯〔coherent angular vs fuzzy
 *    random〕）。**节间短缩 = 段数承重**：L4 六段 / L5 四段（段长 = 枝长/段数 →
 *    3–5cm 实测落 2–5cm 带双问承重——探针实测记档见模块尾）。大枝层斜伸-开张宽缓弧
 *    = 既有参数域（挂点分级 + 角度梯度 + upturn 链——宽缓弧非折角，FRPS「枝条直立
 *    或斜展」纲领）；**花期裸枝态 zigzag 直接可见 = 与花壳同帧身份**（L5/L4 管在
 *    High/Mid 档发射——Low 档枝端并入壳卡剪影）。stats.zigzag 账目（L4/L5 折角计数/
 *    幅度带/交替率/段长带 + L1–L3 对照组）= 新语言位测试锁（mumeStructure）。
 *
 * ── 花卡语言（单生朵卡复制第二例 + **布局第三式 = 腋生节位列**——Step 1 裁定 2 的
 *    几何侧；朵/瓣/蕊心/萼环/蕾渐变归 mumeMaterials SDF 层〔3b 已交付〕）──
 *    1 卡 = 1 朵单生花（稀同芽 2 朵并生——FRPS「花单生或有时2朵同生于1芽内」三源
 *    Verified，cerasifera 同型第二例）。**挂点语义 = 末级 zigzag 枝节位**：簇位沿
 *    L5 外段三节 + 枝端（clustersL5 = 3——节距 ≈ 4–8cm 与真实节间 2–5cm 同量级）
 *    + L4 一节；簇半径 0.06–0.09 ≈ 卡半宽（**卡贴节位**——近无梗 FRPS「花梗短，
 *    长约1-3毫米」的布置球收紧读向，vs cerasifera 冠面点阵散布 / persica 贴枝竖卡
 *    宽轴切向——布局第三式）。卡面 = 竖直四边形（2 tri）：**法线 n = 候选位自簇心
 *    外向水平方向**（腋生花面朝枝外读向——**朝外定向**；近零外向的确定性回退 =
 *    posHash 散列方位〔零 rng〕；**合并对账项②：卡法线与 UP 非共线——n 恒水平**）
 *    + 宽轴 w = UP × n（n = w × UP 的 emitCard 法线口径恒成立）；根边中点 = 候选
 *    中心（通透过滤判定口径），卡向上伸 height（花自节位向上绽开）。视觉列由节位
 *    簇沿 zigzag 枝排布共构（满壳密布 = Spec 双问 85–90% 承重）；朵级 SDF（单瓣 5
 *    圆瓣平开碟形 + 蕊心 + 萼环 + 蕾渐变）按卡域绘制归材质，几何只出卡面与节位账目。
 *
 * ── uv 契约（本资产冻结接口——沿 yedoensis/cerasifera/persica 冻结契约逐字镜像）──
 *    - 花卡与叶卡 **uv.u = 逐卡相位（候选 rand，卡内 6 顶点同值）——不得当横向空间
 *      坐标用**（011.6 缺陷根因）；横向重建归材质方案 A（dot(position, cross(UP,
 *      卡法线))——卡法线 = 本文件 normal attribute，恒水平）；
 *    - **v 域分配冻结：花卡域 v ∈ [0.0, 6.0)（卡根 0.0 → 卡尖 5.95，<6 守卫）/ 叶域
 *      v ∈ [6.0, 7.0)（卡根 6.0 → 卡尖 6.97，<7 守卫）**——default 零星叶与 foliage
 *      满冠叶同叶域；蕾/开瓣区分归材质 SDF 内子域非 v 分域；两域在卡组（组 1）内由
 *      材质按 v 分流（花卡入卡组〔花域自 v=0 起与皮管弧长域不可同材质共存〕，皮组
 *      （组 0）回归纯拓扑面 25966）；
 *    - 干/枝皮面 uv 沿家族先例（u = 环向 θ/2π、v = 累计弧长 × 0.5）。
 *
 * ── 材质接线（3b 已交付 mumeMaterials——冻结接口逐名消费，主代理合并对账）──
 *    深度材质 SDF alpha 与表面材质共享同一 GLSL 字符串（shadow-visual-sop §1.4）——
 *    几何侧提供材质所需 attribute：**树位通道 vTreePos = position（风前树位）、卡法线
 *    通道 vCardNrm = normal（原始卡面法线——恒水平，与 UP 非共线为卡姿态前提〔合并
 *    对账项②〕）**（3b 材质侧 varying 命名与本约定一致）；aLeafRand/aBend 契约字段
 *    沿用（aSeed 实例相位归 Runtime/D20.4 几何零提供）：
 *    - aLeafRand：Float32 itemSize 1，逐卡 ∈ [0,1) 同卡 6 顶点同值（花卡与叶卡同规
 *      ——组 1 全卡真实值；皮组恒 0）；
 *    - aBend：卡内根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw，hw = 冠内高度权重）——
 *      **花卡随卡组消费 aBend 契约值**（近无梗 → 颤幅最小档归 3b〔23–33 rad/s ×
 *      ≤2mm〕；花壳风动两层对花壳成立的顶点域基础；皮组恒 0）；
 *    - 材质工厂（3b 落地名——冻结接口）：createMumeBarkMaterial(level) /
 *      createMumeCanopyMaterial(level, preset) / createMumeCanopyDepthMaterial(level)
 *      ——按 v 域分流花/叶配方 + preset 双路由（foliage 花域分支不编译）+ 深度不随
 *      卡分叉（v 域双分支恒在——Runtime 跨卡共享一份）。
 *
 * 梅花算法细节差异点（vs cerasifera/persica 模板，逐条 Spec 引用见 mumeShapeProfile
 * 内联注释）：
 *   - 尺度锚：**树高生产锚 4–10 m（三源承重），slot-0 目标 ≈5.5 m**（NC 15–20ft
 *     公园典型中值——**材质树高锚 5.5 m 预定〔×0.18182〕对账：涌现须落 5.5 ±2%**，
 *     persica 校准先例教训的锚准纪律）→ totalHeight = profile.heightDomain
 *     （slot-0 域 5.6–6.0 m——**回调轮：首版 5.4–5.8 涌现 5.33 偏低 3.1% → 域上抬
 *     0.2 对锚**；逐槽体量轴 slot-4 4.55–4.95 / slot-5 6.46–6.86——profile 承载）；
 *     根径 0.15–0.19m（DBH Unknown——工程设定，5.5m 级小乔木瘦干读向）；干长份额
 *     0.50–0.56（家族方法常量——挂高段 0.42–0.64 × 份额 → 首枝高 ≈ 树高 0.21–0.36，
 *     中庸分枝位圆头冠，探针校准记档）。
 *   - 树形：**圆头-椭圆开张冠（幅比 [0.9, 1.1] 宽≈高）**——几何侧驱动链（T009.3
 *     消费语义）：**无拱起外倾漂移**（SCAFFOLD_ARCH 为 yedoensis 伞形专属语言——
 *     013.2 推算失效记档直承，本资产圆头姿态同判不用）+ **upturn 链 [0.09,0.07,
 *     0.04,0.01,-0.02] 单调递减低正→微负**（大枝斜上 → 中级平伸 → 枝梢平展微收的
 *     圆头先端闭合；profile levels——**L4/L5 段上叠加 zigzag 交替折角**，见上）+
 *     干向挂点高度分级（SCAFFOLD_LENGTH_TAPER ×1.08→×0.76 低枝长高枝短——koe
 *     开展圆头档）+ 角度梯度（低枝 +10…+12° 平展 / 高枝 −5…−7° 圆头闭合收角——
 *     koe 档）+ 散布方位 + 领导中庸 0.46（圆头顶由骨架链共构、领导不翻转树顶）。
 *   - **zigzag 末级枝**（见上节——本资产核心差异①）。
 *   - **腋生节位列花卡**（见上节——本资产核心差异②）。
 *   - **果不建模**（Step 1 裁定 4——三判据全否，零果字段——Constraints 记档 profile
 *     模块头）。
 *   - 树皮近景微起伏：**第 19 皮语言（灰绿平滑带）几何侧**（barkRelief 0.011/
 *     {3,5}/drift 3——**平滑缓变浅浮雕**：低谐波 + 低游走〔轴向去相关 ≈ 2.1m 长波
 *     缓变——vs 第 18 横纹系 drift 10 的 0.63m 高频断裂〕；零皮孔横纹语 = 机制不同
 *    系；基色灰绿 #8a8f83 / 光泽档 / 小枝 polished shiny green / 干基暗化由 3b 材质
 *     消费——profile 只留皮拓扑位；机制不变：纯确定性零 rng、幅度 ∝ 局部半径
 *     （0.011 下起径 <0.137m 管平滑发射——主干基环 0.15–0.19m × flare → 峰幅度
 *     ≈1.7–2.1mm，仅主干有效起伏））。
 *   - 密度语言：yedoensis/persica 满壳校准终值带起步（canopyDensity 0.90 / 壳带
 *     0.46 / 芯层地板 0.10 / 空腔 2 + 0.26–0.44 小腔域 / clusterShellBias 0.44）；
 *     **default 花壳密度档 = 壳带存活地板 0.98 + 花卡配比 0.95**（满壳最高档——
 *     双问 85–90% 起步；M25 白覆盖带 [0.75, 0.90] crownband-white 口径判据复用，
 *     校准归 Step 3c）；foliage 无地板（满冠由密度场承载）。
 * 不建模（Spec 有事实、几何不表达——记档见 mumeShapeProfile 模块头）：蕊心淡黄/
 * 萼紫红褐环/蕾粉端渐变/花梗贴节收窄带（归材质 SDF 3b）、小锐锯齿单级载波/卵-椭圆
 *   逐叶变奏/两面色差/背光透射/叶柄腺点（归材质 SDF 3b）、小枝 polished shiny
 *   green/干基灰绿/光泽档/老化剥落沟洼（归材质 3b）、果（零果字段——三判据）、芳香、
 *   照水/龙游/杏梅/果梅/深红端/复瓣/绿萼洒金/野生变种（口径排除域外）。
 * 结构计数：皮拓扑（枝数/环数/径向段）槽间恒定 → 皮面数恒等（High 25966：主干 406
 *   （14 段 ×14 + 底盖 14）+ L1 864（6 枝 ×9 段 ×8）+ L2 2016（18 ×8 段 ×7）+
 *   L3 3240（54 ×5 段 ×6）+ L4 7776（162 ×8 段 ×3——zigzag 八段三边管）+ L5 11664
 *   （324 ×6 段 ×3——zigzag 六段三边管）；枝数 [6,18,54,162,324]——5 骨架 + 1 领导）；
 *   簇位数 **1134**（L4 162×1 + L5 324×3——腋生三节位列拓扑）/ 每簇 K=6 卡候选为
 *   计数类（rng 消费次数恒定——槽间卡间恒等），**卡角色映射零 rng**（确定性散列 +
 *   配比阈值），保留簇数与实际卡数随 seed 由簇级距离抑制 + 通透规则 + 卡人口配比
 *   确定（同槽同 seed 恒等——确定性不破）。High 总面结构性上限 = 皮 25966 + 卡候选
 *   6804×2 = **39574 ≤ 家族行 40000**（100% 存活最坏情形——profile 模块头算术摘要，
 *   default 卡满壳档的预算结构性保证，不依赖实测）。
 * 确定性纪律（家族纪律原样沿用）：簇生成与卡候选的 rng 消费均为无条件固定次数（每簇
 *   2 次 + 每候选 8 次），被簇级距离抑制丢弃的簇位足额消费后丢弃；通透 roll 每候选
 *   无条件 1 次——任何条件跳过都禁止（档间同理：Mid/Low 的发射省略不省略消费；**双卡
 *   同理：preset 只改消费后映射与密度阈值，不改消费次数**）。**探针闭包教训
 *   （011.3 ③）**：rng 消费计数必须用包裹 rng 闭包实测（每次调用即计数），不得事后
 *   重建流复算——消费次数以测试锁定快照为准。
 * LOD 三档（家族方法复制：level 为 Runtime 可选参数——不参与 shapeSlot/morphSeed/
 *   sourceKey 形态身份计算；档位缓存维度归 ProceduralSourceCache）：三档共用**同一条
 *   rng 消费流**与同一套骨架/簇位/卡候选决策路径，Mid/Low 只在「发射」阶段降密度/降
 *   段数——被省略发射的站点/卡候选照常决策（卡角色映射零 rng + zigzag 零 rng，决策
 *   = 同一候选表 + 同一散列 + 同一配比——逐位同源），枝路径/簇位/卡角色/冠形包络/
 *   通透过滤决策逐位同源：
 *   - High：全发射（缺省档；皮面数 25966）；树皮微起伏保留；卡组全量烘焙（花卡
 *     腋生朝外 + 叶卡按角色映射）；
 *   - Mid：径向段数降（主干/五级 14/8/7/6/4/3 → 6/5/4/3/3/3——粗枝保圆度、细枝三边
 *     管）+ 轴向站点隔 1 抽 1 发射（站点全算·游走 rng 全消费——**zigzag 折角照常
 *     施加于全分辨率路径**，发射管为同一折线的弦近似）+ L5 末梢管不发射（末梢径
 *     亚厘米，Mid 观距亚像素；簇位/卡决策照常派生）+ 簇内卡掩码 j % 2 < 1（6 选 3
 *     〔50%〕——被弃候选足额消费 rng 后不进烘焙；通透过滤与角色映射对全候选照常
 *     执行 → Mid 存活卡 ⊂ High 存活卡逐位同位）+ 树皮微起伏保留；皮 5826；
 *   - Low：主干 + L1 骨架极简管（径向 6/4、隔 1 抽 1；递归照常走完消费 rng）+ 冠 =
 *     High 簇位表驱动的壳层卡（每保留簇 2 张交叉竖卡，半幅 = 簇半径 + 0.10m 余量
 *     （小卡尺度：花卡半长 0.059–0.088 / 叶卡半长 0.04–0.09 + 簇内常态伸出——极值
 *     叶尖仍由 High 决定冠包络）；宽轴比与 v 域**随卡语言走**：**default = 花域**
 *     （0.85 花比例——花卡 0.95 近满布的簇内多数恒花，Low 花壳与 High 卡语言一致）
 *     / **foliage = 叶域**（0.59 叶比例中值〔1/aspect 域 [0.556, 0.625] 中带〕——
 *     档间剪影/颜色语义按卡延续、确定性零 rng）；皮 330。
 *   预算锁定账目（8 槽 × 3 档 × 双卡实测带 + 锁定依据）见
 *   ../assets/asset_tree_mume.asset 模块头（预算制 D19.8，家族行沿用）。
 * 实测快照（2026-10-02 Step 3a 探针五轮回调收口——zigzag 八/六段拓扑终版 + 逐槽
 *   heightDomain/cwr/minSep 回调记档见 mumeShapeProfile 各槽注释；规范种子
 *   morphSeedOf，账目详情见 asset 模块头）：
 *   **slot-0 树高锚**：涌现 5.480（default）/ 5.453（foliage）——**偏差 −0.4%/−0.9%
 *   ⊂ 5.5 ±2% 材质锚带**（mumeMaterials ×0.18182 预定锚一次锚准——persica 校准
 *   先例教训吸收；w 5.243/5.492 → w/h 0.957/1.007 ⊂ 生产锚 [0.9, 1.1]）；
 *   8 槽 × 双卡 w/h 全带 **0.904–1.051 ⊂ [0.9, 1.1]**；涌现树高带 4.608–6.516
 *   （体量轴 slot-4 ≈4.7 / slot-5 ≈6.4–6.5，生产锚 4–10 m 内）；
 *   High 总面 30378–32350 / Mid 7996–9082 / Low 2270–2862（全槽双卡落家族行
 *   预算带）；皮面数恒等 25966（High）/ 5826（Mid）/ 330（Low）；rng 消费 slot-0
 *   三档 × 双卡恒等 **69690**（快照锁——任何条件跳过消费都违约）、跨槽带
 *   69324–70212（随保留簇数浮动）；**zigzag 语言位实测**：L4 折角均值 28.5°/
 *   交替率 1.000/段长 1.9–6.2cm（均值 3.4）、L5 26.9°/0.996/1.4–5.4cm（均值 2.7）
 *   ——主体落 2–5cm 双问带 + 旺枝尾部 ≈6cm 容差；L1–L3 对照组均值 4.7°/交替率
 *   0.506（语言作用域分征）；主干皮起伏环极差/均径 1.34–2.61%、最大极差 4.58mm
 *   （平滑缓变浅浮雕）；皮管弧长域 v ≤ 1.432；default 卡人口 slot-0 花 2513/
 *   零星叶 66/裸枝 ~66（配比 0.950/0.025/0.025 实现读数）。
 * 边界：零外部模型（D13）；每次调用全部数据现算（无模块级缓存对象，D17 所有权随调用
 *      移交）；原点 = 底部中心（整体 Y 平移使 minY 精确 = 0）；不修改
 *      mumeShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律；涌现值已五轮
 *      探针回调收口——后续偏差归 3c/Step 4 视觉校准轮回传主代理）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  MUME_CARD_POPULATIONS,
  MUME_FLOWER_CARD,
  MUME_SLOT0_PROFILE,
  MUME_ZIGZAG,
  type MumePresetId,
  type MumeShapeProfile,
} from './mumeShapeProfile';
import type { BroadleafBarkRelief, BroadleafShapeProfile } from '../broadleaf/broadleafShapeProfile';
import type { BroadleafClusterRecord } from '../broadleaf/broadleafClusterField';
import type { ProceduralLevel } from '../../../../domain/assets';

/** 卡候选描述子：烘焙前先收集（候选 → 通透过滤 → 角色映射 → 两段式烘焙，冠内高度
 *  权重需存活卡 Y 域）。尺寸/朝向 rng 无条件消费后存 **u 值**（不落域）——花卡/叶卡
 *  的尺寸域映射在烘焙阶段按角色键控（双卡 rng 恒等设计③：同一 u 值域改写） */
interface CardCandidate {
  center: THREE.Vector3;
  /** 叶卡长方向（根→尖；黄金角互生平展——族默认取向语言；花卡不消费此朝向〔腋生
   *  朝外竖卡另有派生〕但照常消费其 rng） */
  leafDir: THREE.Vector3;
  /** 叶卡宽方向（滚转随机） */
  leafSide: THREE.Vector3;
  /** 宽度抽样 u ∈ [0,1)（消费后映射：叶卡 → leafWidth 域 / 花卡 → cardWidth 域） */
  widthU: number;
  /** 长宽比抽样 u ∈ [0,1)（叶卡 aspect 域消费；花卡冻结比例不消费此值——消费数不变） */
  aspectU: number;
  /** aLeafRand + uv.u 逐卡相位（卡内 6 顶点同值——冻结契约：u 不当横向空间坐标用） */
  rand: number;
  /** 簇内归一化半径（shellBias 归一——结构证据账目） */
  rhat: number;
  /** 所属簇（存活后归账 clusterLeaves——两角色合并记账；**腋生朝外法线的派生源**：
   *  烘焙花卡外向 = 候选位自所属簇心外向） */
  clusterIndex: number;
  /** 簇内候选序：Mid 发射掩码 j % 2 < 1 的选择位——候选生成/通透过滤/角色映射/rng
   *  消费对全候选照常，掩码只在烘焙阶段生效（Mid 存活卡 ⊂ High 逐位同位） */
  emitOrdinal: number;
}

/** 卡种角色（消费后映射——确定性散列 + 卡人口配比阈值，零 rng）：default = 花卡
 *  满壳 + 零星叶 + 裸枝小档 / foliage = 绿叶卡满冠（MUME_CARD_POPULATIONS 键控） */
type CardRole = 'flower' | 'leaf' | 'bare';

/** 叶簇记录：挂点 + 簇中心 + 簇方向（= 挂点枝切向）+ 半径（枝梢驱动叶簇——家族方法
 *  沿用；梅花语义 = **末级 zigzag 枝节位簇**：default = 花卡贴节位列布 + foliage =
 *  叶卡满冠；簇心 = 腋生朝外法线派生原点〔花面自节位朝枝外〕） */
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

/** zigzag 逐级账目累加器（L4/L5 语言位 + L1–L3 对照组——方位角折角与段长实测） */
interface ZigzagAccumulator {
  branches: number;
  folds: number;
  deltaAbsSum: number; // 方位角变化绝对值累计（rad）
  deltaAbsMin: number;
  deltaAbsMax: number;
  alternations: number; // 相邻折角符号交替数
  alternationPairs: number; // 可判符号对数（|δ| > 1e-4 的相邻对）
  segLenSum: number;
  segLenMin: number;
  segLenMax: number;
}

function makeZigzagAccumulator(): ZigzagAccumulator {
  return {
    branches: 0,
    folds: 0,
    deltaAbsSum: 0,
    deltaAbsMin: Infinity,
    deltaAbsMax: 0,
    alternations: 0,
    alternationPairs: 0,
    segLenSum: 0,
    segLenMin: Infinity,
    segLenMax: 0,
  };
}

/** 构建上下文：发射槽 + 簇表 + 候选表 + 通道表 + 逐级统计（全树共享，逐枝累加） */
interface BuildCtx {
  bark: BarkSink;
  clusters: ClusterRecord[];
  clustersCulled: number; // 簇级距离抑制丢弃的簇位数（工程账目）
  candidates: CardCandidate[];
  channels: ChannelSeg[];
  levelBranches: number[]; // L1–L5 枝数（L1 含领导枝）
  levelRadiusSum: number[]; // 各级起径和（均值 = sum / branches——主次分级证据）
  maxY: number; // 全树枝干站点最高点（冠参考系上界）
  zigzagL4: ZigzagAccumulator; // zigzag 语言位账目（L4）
  zigzagL5: ZigzagAccumulator; // zigzag 语言位账目（L5）
  zigzagContrast: ZigzagAccumulator; // L1–L3 对照组（非 zigzag 级的方位角变化底噪）
}

/** 生成结果：合并几何（恰 2 组）+ 面数/结构账目（测试与预算锁定消费） */
export interface MumeGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    barkTriangles: number;
    /** 花卡账目（组 1——v∈[0,6) 花域；2 tri/卡；default 主视觉 + Low 壳卡花域归账） */
    flowerCards: number;
    flowerTriangles: number;
    /** 叶卡账目（组 1——v∈[6,7) 叶域；2 tri/卡；default 零星叶与 foliage 满冠叶同域） */
    leafCards: number;
    leafTriangles: number;
    /** 角色映射 bare 账目（存活候选中划归裸枝的候选数——default 2.5% 配比的实现读数） */
    bareCards: number;
    /** 消费 preset 回显（账目口径） */
    preset: MumePresetId;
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
     *  世界坐标 = 贴地平移前，与 channels 同口径——**簇心 = 腋生朝外法线派生原点**，
     *  贴节位断言的消费面）与簇级距离抑制丢弃数 */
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
    /** 逐簇烘焙卡数（索引对齐 clusters——花卡 + 叶卡合并记账）与 min/mean/max */
    clusterLeaves: number[];
    clusterLeafMin: number;
    clusterLeafMean: number;
    clusterLeafMax: number;
    /** 逐烘焙卡簇内归一化半径（对齐烘焙卡序——两角色合并；Low 壳卡 = 壳面恒 1.0） */
    cardRhat: number[];
    /** 逐花卡所属簇索引（对齐花卡烘焙序——腋生节位断言：卡根 ↔ 簇心距离与朝外法线
     *  的消费面；叶卡不适用〔族默认取向〕；Low 壳卡 = 逐簇两卡的簇序展开） */
    flowerCardClusters: number[];
    /** **zigzag 语言位账目**（新语义测试锁——L4/L5 折角计数/幅度带/交替率/段长带 +
     *  L1–L3 对照组；全分辨率站点路径实测，跨档跨卡恒等） */
    zigzag: {
      l4: ZigzagSummary;
      l5: ZigzagSummary;
      contrast: ZigzagSummary;
    };
  };
}

/** zigzag 账目快照（累加器 → 派生均值/率——stats 序列化面） */
export interface ZigzagSummary {
  branches: number;
  folds: number;
  meanDeltaDeg: number;
  minDeltaDeg: number;
  maxDeltaDeg: number;
  alternationRate: number;
  segLenMin: number;
  segLenMean: number;
  segLenMax: number;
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

/** 位置确定性散列（salt 分通道——卡角色/腋生回退方位/壳卡身份/zigzag 逐枝幅度共用，零 rng） */
function posHash(px: number, py: number, pz: number, salt: number): number {
  return fract01(Math.sin(px * 12.9898 + py * 78.233 + pz * 37.719 + salt * 53.71) * 43758.5453);
}

// ── 梅花骨架姿态常量（结构常数：槽间恒等——连续形态方法常量，非槽差异维度）──

/** 黄金角（互生叶序螺旋步进——族默认簇内方位语言：φ_j = j×137.5° + 抖动） */
const GOLDEN_ANGLE = 2.39996;
/** 叶卡取向常量（互生平展语言——族默认沿承，三先例同值）：平展上举 0.10 +
 *  前倾 0.24 + 弱抖动 0.15 */
const ALT_FORWARD_TILT = 0.24;
const ALT_WOBBLE = 0.15;
const PLANE_LIFT = 0.1;

/** 干向挂点高度分级锥度（圆头剪影驱动：挂点低枝 ×1.08 → 高枝 ×0.76 的确定性线性
 *  分级，零 rng——低枝长（冠基放张）/ 高枝短（圆头闭合收拢）；与 rank 环内势差正交；
 *  koe 开展圆头档带值（triadica/cerasifera/persica 圆头开展同型先例——vs yedoensis
 *  伞形加深档 [1.20, 0.68]）。幅度工程设定 */
const SCAFFOLD_LENGTH_TAPER = [1.08, 0.76] as const;
/** 干向挂点高度角度梯度（圆头闭合收角——低枝 +10…+12° 平展（冠基放张）× 高枝
 *  −5…−7° 收角（圆顶圆化——koe 圆头档）。确定性零 rng（作用于 profile 角域两端，
 *  槽间角域差异保持）。幅度工程设定 */
const SCAFFOLD_ANGLE_TAPER = { minLow: 10, minHigh: -5, maxLow: 12, maxHigh: -7 } as const;

// ── zigzag 语言常量（新骨架枝姿语言位——参数面真相源 = mumeShapeProfile.MUME_ZIGZAG）──

/** zigzag 生效的最低枝级索引（levels[3]/levels[4] = L4/L5 末级——一年生细枝层；
 *  大枝 L1–L3 = 宽缓弧参数域，不折角） */
const ZIGZAG_MIN_LEVEL = 3;
/** zigzag 逐枝幅度散列盐（posHash 分通道——与角色/方位盐错开） */
const ZIGZAG_MAG_SALT = 17.3;
/** zigzag 起始符号散列盐（枝间折角起向多样性——奇偶交替的初始相位） */
const ZIGZAG_SIGN_SALT = 23.9;

// ── 卡语言常量（冻结接口的几何实现位——数值真相源 = mumeShapeProfile 导出）──

/** 花卡宽/长比（**冻结 0.85**——MUME_FLOWER_CARD.cardWidthLengthRatio；材质-几何
 *  冻结接口〔合并对账项①〕：花 SDF 按此比例设计，尺寸抖动仅缩放不改比例） */
const FLOWER_CARD_RATIO = MUME_FLOWER_CARD.cardWidthLengthRatio;

/** 花域 uv 常量（v 域分配冻结：花卡域 v ∈ [0.0, 6.0)）：卡根（下缘/节位基）0.0 →
 *  卡尖（上缘）5.95（<6 守卫——与叶域 v ≥ 6.0 严格隔离）；u = 逐卡相位（候选 rand，
 *  卡内 6 顶点同值——材质相位/变奏通道，**不得当横向空间坐标用**〔011.6 根因〕） */
const FLOWER_UV_V_BASE = 0.0;
const FLOWER_UV_V_TOP = 5.95;
/** 叶域 uv 常量（v 域分配冻结：叶卡域 v ∈ [6.0, 7.0)）：卡根（叶基）6.0 → 卡尖（叶尖）
 *  6.97（<7 守卫）；u = 逐卡相位（同上契约——default 零星叶与 foliage 满冠叶同叶域） */
const LEAF_UV_V_BASE = 6.0;
const LEAF_UV_V_TIP = 6.97;

/** 卡角色判定盐（posHash 分通道——与腋生回退方位盐错开） */
const ROLE_SALT = 31.7;
/** 腋生朝外法线近零回退的散列方位盐（候选近簇心正上方的确定性回退——零 rng） */
const FLOWER_AXIS_SALT = 7.1;

// ── LOD 三档发射计划（家族方法复制——档位只改「发射」，不改骨架决策/rng 消费序）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/簇位/卡候选决策（zigzag 折角亦
 *  确定性零 rng——档间路径逐位同源），差异全在发射密度 */
interface LodEmissionPlan {
  /** 逐管径向段 [主干, L1..L5]（High = profile 原值；Mid/Low 为降段阶梯——粗枝保圆度、
   *  细枝三边管） */
  radial: number[];
  /** 逐管轴向发射站点抽取步长（1 = 全发射；>1 = 每隔 step 站发射一站 + 恒保末站——
   *  站点全算·游走 rng 全消费·zigzag 全施加，路径逐位同 High，发射管为同一折线的
   *  弦近似） */
  stationStep: number[];
  /** L1..L5 逐级是否发射管（false = 只递归不发射——子枝/簇位/卡候选/rng 照常派生；主干恒发射） */
  emitTube: boolean[];
  /** 簇内卡发射掩码（每簇 K=6 候选中，仅 j % cardEmitEvery < cardEmitKeep 者进烘焙；
   *  候选生成/通透过滤/角色映射/rng 消费对全候选照常——Mid 存活卡 ⊂ High 逐位同位；
   *  Mid 2/6 选 1（50%）档率 = 实测 Mid 总面落 6–10K 家族带的定档——密槽 67% 掩码越上限） */
  cardEmitEvery: number;
  cardEmitKeep: number;
  /** Low 壳卡模式：不烘焙簇内卡（候选/过滤/角色映射照常），逐保留簇发射交叉壳卡
   *  （宽轴比与 v 域随卡语言走——default 花域 / foliage 叶域，见模块头） */
  shellCards: boolean;
}

/**
 * 档位 → 发射计划（结构依据见模块头 LOD 段；预算记账 = 8 槽 × 双卡实测口径，正式
 * 预算带锁定见 ../assets/asset_tree_mume.asset 模块头）：
 * - High 皮 25966（拓扑恒等不动：主干 406 + L1 864 + L2 2016 + L3 3240 + L4 7776
 *   〔zigzag 八段三边管〕+ L5 11664〔zigzag 六段三边管〕）；Mid 皮 5826 = 主干 90
 *   + L1 300 + L2 576 + L3 972 + L4 3888，L5 不发射；Low 皮 330 = 主干 90 + L1 240。
 * - Mid 卡 = High 存活卡 × 掩码率（6 选 3 = 50%）——两角色同掩码（角色映射在掩码前
 *   对全候选照常执行，档间卡身份逐位同源）。
 * - Low 卡 = 保留簇 × 2 壳卡 × 2 三角（簇内卡省略——Low 观距簇粒度团块读向）。
 */
function lodPlanFor(profile: BroadleafShapeProfile, level: ProceduralLevel): LodEmissionPlan {
  if (level === 'high') {
    // 缺省档全发射：profile 原值直读 + 步长 1（thinStations 原数组透传）——皮面数
    // 25966 / rng 消费快照（mumeLod 测试锁）延续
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
    // 径向 14/8/7/6/4/3 → 6/5/4/3/3/3（骨架枝 5 边保中景圆度）+ 隔 1 抽 1（zigzag
    // 折线弦近似——折角读向在中距保留）+ L5 末梢不发射（亚厘米径亚像素）+ 卡掩码
    // j%2 < 1（6 选 3——实测 Mid 总面落 6–10K 家族带：密簇槽 High 卡 ~4.7K 下 67%
    // 掩码越 10K 上限，50% 掩码全槽带内）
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
  // L2–L5 不发射（递归照常走完消费 rng/派生簇位与卡候选——zigzag 折角照常施加于
  // 路径决策）；冠层转壳卡模式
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

/** Low 壳卡半幅余量（米）：High 卡自簇心的常态伸出 ≈ r̂×簇半径 + 半卡长（花卡半长
 *  0.059–0.088 / 叶卡半长 0.04–0.09——本资产小卡尺度）——取 0.10（三先例同值）使壳卡
 *  吞并簇半径 + 常态伸出域，极值叶尖仍由 High 决定冠包络（Low 不涨出） */
const LOW_SHELL_MARGIN = 0.1;
/** Low 每保留簇壳卡数（交叉双竖卡：任意水平方位至少一卡正面可读——确定性几何，非 billboard） */
const LOW_SHELL_CARDS_PER_CLUSTER = 2;
/** Low 壳卡宽轴比（档间剪影语义按卡语言延续）：花卡语言 = 冻结比例 0.85（default
 *  花壳）；叶卡语言 = 叶比例中值 0.59（1/aspect 域 [0.556, 0.625] 的中带——aspect
 *  域 1.6–1.8 中值 1.7 的倒数；foliage 绿叶壳） */
const LOW_SHELL_RATIO_LEAF = 0.59;

/** Low 壳卡逐卡身份（aLeafRand 契约值 ∈ [0,1)）：簇心 sin 散列 + 第二卡派生错相（零 rng
 *  ——簇位表跨档同源，壳卡身份随簇确定；同簇双卡色相微错开避免同色块读向） */
function shellCardRandOf(cx: number, cy: number, cz: number, derive: number): number {
  const base = fract01(Math.sin(cx * 12.9898 + cy * 78.233 + cz * 37.719) * 43758.5453);
  return derive === 0 ? base : fract01(base * 7.31 + 0.37);
}

// ── 树皮近景微起伏：固定形态常数（方法层，家族沿用）——非槽差异维度，可调面
//    全在 shapeProfile.barkRelief 三字段（梅花 0.011/{3,5}/3 见 mumeShapeProfile）──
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
 *  （近景不可辨的亚毫米层，兼免低径向段细枝上高次谐波混叠成无意义计算——梅花
 *  amplitudeRatio 0.011 下起径 < 0.137m 的管（L1 以下细枝典型域）平滑发射，仅主干
 *  有效起伏（主干基环 0.15–0.19m × flare → 峰幅度 ≈1.7–2.1mm——平滑缓变浅浮雕显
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
  /** 轴向游走率（±drift 域内确定性取值——梅花 drift 3：平滑树皮起伏的轴向长波缓变
   *  〔轴向去相关 ≈2π/3 ≈ 2.1m——低游走，vs 第 18 横纹系 10 的 0.63m 高频断裂〕。
   *  速率值 = profile.barkRelief.drift） */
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
 * 半径；d_θ/d_s 为解析导数（法线修正源）。φₘ(s) = ψₘ + driftₘ·s + wander 正弦项（梅花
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
 * （族先例：皮面 v = 弧长 × 0.5 ≤ ≈1.43（5.5m 级最长枝弧实测——组 0 皮材质私有域）。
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
  // 亚视觉地板：起径 × 幅度比 < 1.5mm 的管（梅花 0.011 幅度下 L1 以下细枝典型域）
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
 *  preset 卡人口配比阈值比较——花卡（h < flowerFraction）/ 叶卡（h < flowerFraction
 *  + leafFraction）/ 裸枝（其余——default 2.5% 裸枝小档；foliage leafFraction = 1
 *  恒全叶〔结构性零花卡零裸枝〕） */
function roleOf(center: THREE.Vector3, flowerFraction: number, leafFraction: number): CardRole {
  const h = posHash(center.x, center.y, center.z, ROLE_SALT);
  if (h < flowerFraction) return 'flower';
  if (h < flowerFraction + leafFraction) return 'leaf';
  return 'bare';
}

// ── 卡发射（组 1——花卡 v∈[0,5.95] / 叶卡 v∈[6.0,6.97]；u = 逐卡相位恒值）──

/**
 * 单卡发射（6 顶点 2 tri 四边形；根边 → 尖边）。uv 契约（冻结接口）：**u = 逐卡相位
 * （candidate.rand，卡内 6 顶点同值——材质相位/变奏通道，不得当横向空间坐标用）**、
 * v = 沿卡长轴根 → 尖（花域 [0.0, 5.95] / 叶域 [6.0, 6.97]）。aLeafRand = rand；
 * aBend 根→尖非降（根 0.12·hw / 尖 0.52+0.44·hw——**花卡与叶卡同契约**〔卡组语义：
 *  花壳/叶冠风动两层成立——3b 近无梗颤幅最小档的顶点域基础〕）。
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
  const bendRoot = 0.12 * hw; // 根边（节位端语义）≈ 0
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
 *  语言比例在 Low 壳卡延续**——default 花比例 0.85〔花壳〕/ foliage 叶比例 0.59〔绿叶
 *  壳〕）、高轴 UP × 半幅；六顶点卡 / uv u = 壳卡身份散列（逐卡恒值）/ v 域随卡语言
 *  域（花域 [0, 5.95] / 叶域 [6.0, 6.97]——档间颜色语义与 High 卡组同卡同域）/
 *  aLeafRand / aBend 契约与 High 卡同构（同公式同常数——档间风相位/摆幅语义一致）；
 *  卡面法线 = w × UP（水平——竖卡双面读向 + 方案 A 重建前提）。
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

/** 累加器 → stats 快照（均值/率派生；空组防除零） */
function summarizeZigzag(acc: ZigzagAccumulator): ZigzagSummary {
  return {
    branches: acc.branches,
    folds: acc.folds,
    meanDeltaDeg: acc.folds > 0 ? (acc.deltaAbsSum / acc.folds) * (180 / Math.PI) : 0,
    minDeltaDeg: acc.folds > 0 ? acc.deltaAbsMin * (180 / Math.PI) : 0,
    maxDeltaDeg: acc.folds > 0 ? acc.deltaAbsMax * (180 / Math.PI) : 0,
    alternationRate: acc.alternationPairs > 0 ? acc.alternations / acc.alternationPairs : 0,
    segLenMin: acc.folds > 0 ? acc.segLenMin : 0,
    segLenMean: acc.folds > 0 ? acc.segLenSum / acc.folds : 0,
    segLenMax: acc.folds > 0 ? acc.segLenMax : 0,
  };
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 + 账目。
 * 拓扑：主干（含根部 flare）→ 5 骨架枝 + 1 领导枝（L1）→ 逐级递归（L2×3 / L3×3 / L4×3 /
 * L5×2 末梢）；枝角/长度/粗度/曲率 rng 驱动（骨架枝起角 46–62° 对铅垂斜伸-开张〔profile
 * 角域——「枝条直立或斜展」纲领 + 宽缓弧：挂点高度分级 ×1.08→×0.76 + 角度梯度
 * +10…12°→−5…−7° + upturn 链，**无拱起漂移**〔伞形专属语言不采用〕〕+ **末级 L4/L5
 * zigzag 方位角交替折角**〔25–40° 逐枝散列 + 奇偶交替——零 rng，见模块头〕；领导枝
 * 0.46 中庸续顶——圆头顶由骨架链共构）。卡挂点：**末级 zigzag 枝节位簇**（L5 外段
 * 三节 + L4 一节——腋生节位列，簇半径 ≈ 卡半宽贴节位）+ 通透过滤 + **卡人口配比角色
 * 映射**（default = 花卡 0.95 + 零星叶 0.025 + 裸枝 0.025 + 壳带地板 0.98；foliage =
 * 叶卡满冠——MUME_CARD_POPULATIONS）。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径，资产路径显式传槽
 * profile）。level 缺省 = 'high'（三档同流派生——档位只改发射密度，不改骨架决策/
 * rng 消费序，见 lodPlanFor）。preset 缺省 = 'default'（花期满壳裸枝相——**preset
 * 只进消费后映射与密度阈值，rng 消费次数与 preset 无关**，模块头设计①②③）。
 */
export function buildMumeGeometry(
  rng: () => number,
  profile: MumeShapeProfile = MUME_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: MumePresetId = 'default',
): MumeGeometryResult {
  const lod = lodPlanFor(profile, level);
  const population = MUME_CARD_POPULATIONS[preset];
  const ctx: BuildCtx = {
    bark: { pos: [], nrm: [], uv: [] },
    clusters: [],
    clustersCulled: 0,
    candidates: [],
    channels: [],
    levelBranches: [0, 0, 0, 0, 0],
    levelRadiusSum: [0, 0, 0, 0, 0],
    maxY: 0,
    zigzagL4: makeZigzagAccumulator(),
    zigzagL5: makeZigzagAccumulator(),
    zigzagContrast: makeZigzagAccumulator(),
  };
  const bark = ctx.bark;

  // ── 全树形态参数（shapeProfile 域 + rng 连续抖动——皮结构计数固定）──
  const totalHeight = profile.heightDomain[0] + rng() * profile.heightDomain[1]; // 形态参数域树高（逐槽体量轴——slot-0 5.4–5.8m 中值 5.6 对锚 5.5m 目标；**材质树高锚 5.5 预定对账**：涌现带 5.5 ±2% 探针实测记档 asset 模块头，persica 校准先例教训的锚准纪律）
  const crownRadius = (totalHeight * profile.crownWidthRatio * 0.5) * (0.94 + rng() * 0.12); // 冠幅半径 = 冠幅比驱动（含 ±6% 抖动）——预期涌现 w/h ⊂ 生产锚 [0.9, 1.1]（探针实测记档 asset 模块头）
  const trunkBaseR = 0.15 + rng() * 0.04; // 根径 0.15–0.19m（DBH Unknown——工程设定，5.5m 级小乔木瘦干读向；cerasifera/persica 同档）
  const trunkH = totalHeight * (0.5 + rng() * 0.06); // 干高份额 0.50–0.56（家族方法常量——挂高段 0.42–0.64 × 本份额 ≈ 首枝高树高 0.21–0.36：中庸分枝位圆头冠的换算承载；探针校准记档）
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

  // ── L1 骨架枝 ×5（起角 46–62° 对铅垂斜伸-开张〔「枝条直立或斜展」纲领中带〕+
  //    方位均分 + asymmetry 散布抖动（散布互生——骨架排列 Unknown，Spec §6 域扩展记档）；
  //    挂高 0.42–0.64 干高段 span 0.22（中庸分枝位）；rank 乘子承担环内势差 + 干向挂点
  //    高度分级 SCAFFOLD_LENGTH_TAPER ×1.08→×0.76 + 角度梯度低枝 +10…12° 平展 /
  //    高枝 −5…−7° 圆头闭合收角；**无拱起漂移**（圆头姿态由 upturn 链承载——大枝宽缓
  //    弧 = 参数域，折角归末级 zigzag 语言）──
  const scaffoldCount = profile.scaffoldCount;
  const phase0 = rng() * Math.PI * 2;
  for (let i = 0; i < scaffoldCount; i++) {
    const rank = Math.min(i, profile.scaffoldRankLength.length - 1);
    const az = phase0 + (i / scaffoldCount) * Math.PI * 2 + jitter(rng, profile.asymmetry * 0.88); // 方位抖动 ±25°·(asymmetry/0.5)——互生散布
    const attachT = profile.scaffoldAttachMin + (i / scaffoldCount) * profile.scaffoldAttachSpan + jitter(rng, 0.06);
    // 干向挂点高度分级（圆头剪影）：挂点在挂高段内归一位置——低枝长且平展（冠基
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
  // ── L1 领导枝 ×1（中庸 0.46 续顶——圆头顶由骨架链共构、领导不翻转树顶（T009.3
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
  //    确定性；**default 壳带存活地板 = 密度场键控抬升**（q ≥ crownShellStart 时阈值
  //    max(密度场值, shellSurvivalFloor)——满壳实现位；数据分支不回卷 rng：roll 每候选
  //    无条件恰 1 次消费，preset 只改阈值比较，消费次数与 preset 无关；foliage
  //    floor 0 = 不抬升，密度场原值直行——满冠由 canopyDensity 承载）──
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
      let threshold = profile.canopyDensity * density * heightBias;
      // default 壳带存活地板（满壳密度档——MUME_CARD_POPULATIONS 键控；foliage
      // floor 0 = 不抬升，家族密度场原值直行——满冠相）
      if (population.shellSurvivalFloor > 0 && q >= profile.crownShellStart) {
        threshold = Math.max(threshold, population.shellSurvivalFloor);
      }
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

  // ── 烘焙名单：High = 全存活卡；Mid = 簇内候选序掩码子集（j % 2 < 1——6 候选 3 张；
  //    通透过滤与角色映射对全候选照常执行 → Mid 存活卡 ⊂ High 存活卡逐位同位）；
  //    Low 壳卡模式不烘焙簇内卡（候选生成/通透过滤/角色映射已照常走完）──
  const bakedCards: CardCandidate[] = lod.shellCards
    ? []
    : survivors.filter((c) => c.emitOrdinal % lod.cardEmitEvery < lod.cardEmitKeep);

  // ── 卡角色映射（消费后——确定性散列 + 配比阈值，零 rng；档间/卡间决策逐位同源）：
  //    花卡（v∈[0,5.95] 花域）+ 叶卡（v∈[6.0,6.97] 叶域）+ 裸枝（不发射——default
  //    2.5% 裸枝小档；foliage 配比 1 恒全叶）──
  let flowerCards = 0;
  let leafCards = 0;
  let bareCards = 0;
  for (const card of survivors) {
    const role = roleOf(card.center, population.flowerFraction, population.leafFraction);
    if (role === 'bare') bareCards++;
    else if (role === 'flower') flowerCards++;
    else leafCards++;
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
  /** Low 壳卡账目归卡（卡语言键控：default = 花壳〔花卡 0.95 近满布——簇内多数恒花〕/
   *  foliage = 绿叶壳〔全叶〕；花壳 × 每簇 2 卡归账，与烘焙壳卡数一致——stats 归账
   *  与组 1 三角守恒一致） */
  const shellCardsCount = lod.shellCards ? ctx.clusters.length * LOW_SHELL_CARDS_PER_CLUSTER : 0;
  const statsFlowerCards = lod.shellCards
    ? (preset === 'default' ? shellCardsCount : 0)
    : bakedFlowerCards;
  const statsLeafCards = lod.shellCards ? (preset === 'default' ? 0 : shellCardsCount) : bakedLeafCards;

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
  /** 逐花卡所属簇索引（腋生节位断言消费面——烘焙花卡序对齐；Low 壳卡 = 逐簇两卡
   *  的簇序展开） */
  const flowerCardClusters: number[] = [];
  if (lod.shellCards) {
    // ── Low 壳卡烘焙：逐保留簇交叉双竖卡——宽轴 = 簇切向水平投影 / 其水平垂直（任意
    //    水平方位至少一卡正面可读——确定性几何非 billboard）；簇位/簇半径与 High 同源，
    //    半幅吞并簇半径（LOW_SHELL_MARGIN）；比例与 v 域随卡语言走（default = 花域
    //    0.85 花壳——花卡 0.95 近满布的簇内多数恒花 / foliage = 叶域 0.59 绿叶壳——
    //    档间剪影/颜色语义按卡延续）──
    const flowerShell = preset === 'default';
    const ratio = flowerShell ? FLOWER_CARD_RATIO : LOW_SHELL_RATIO_LEAF;
    const vBase = flowerShell ? FLOWER_UV_V_BASE : LEAF_UV_V_BASE;
    const vTip = flowerShell ? FLOWER_UV_V_TOP : LEAF_UV_V_TIP;
    for (let ci = 0; ci < ctx.clusters.length; ci++) {
      const cluster = ctx.clusters[ci]!;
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
    // ── 花卡烘焙（v∈[0.0,5.95] 花域——**腋生节位竖卡**：法线 n = 候选位自所属簇心
    //    外向水平方向〔腋生花面朝枝外——合并对账项②：n 恒水平与 UP 非共线〕；近零
    //    外向的确定性回退 = posHash 散列方位〔零 rng〕；宽轴 w = UP × n（n = w × UP
    //    的 emitCard 法线口径恒成立）；卡宽 0.10–0.15 × 长 = 宽/0.85 冻结比例——尺寸
    //    域 = MUME_FLOWER_CARD 消费后映射；1 卡 = 1 朵单生花〔稀同芽 2 朵并生——朵
    //    级 SDF 归材质层〕）──
    for (const card of bakedFlower) {
      const hw = THREE.MathUtils.clamp((card.center.y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);
      const width =
        MUME_FLOWER_CARD.cardWidthMin + card.widthU * MUME_FLOWER_CARD.cardWidthSpan;
      const height = width / FLOWER_CARD_RATIO; // 冻结比例 0.85（尺寸抖动仅缩放不改比例）
      const cluster = ctx.clusters[card.clusterIndex]!;
      // 腋生朝外法线：候选位自簇心（= 节位）外向水平方向；竖卡双面读向 + 方案 A
      // 重建前提（横向坐标 dot(position, cross(UP, n)) 的几何基础）
      const outward = new THREE.Vector3(card.center.x - cluster.center.x, 0, card.center.z - cluster.center.z);
      let n: THREE.Vector3;
      if (outward.lengthSq() > 1e-8) {
        n = outward.normalize();
      } else {
        // 近簇心正上方的确定性回退：posHash 散列方位（零 rng——确定性同 seed 同回退）
        const az = posHash(card.center.x, card.center.y, card.center.z, FLOWER_AXIS_SALT) * Math.PI * 2;
        n = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
      }
      const w = new THREE.Vector3().crossVectors(UP, n); // 宽轴 = UP × n → n = w × UP
      const halfW = width / 2;
      // 单侧向上发射：根边（下缘）过候选中心、卡向上伸 height——根边中点 = 通透过滤
      // 判定点（候选中心——与叶卡「根边含中心」口径对齐；花自节位向上绽放读向）
      const r0 = card.center.clone().addScaledVector(w, -halfW);
      const r1 = card.center.clone().addScaledVector(w, halfW);
      const t1 = r1.clone().addScaledVector(UP, height);
      const t0 = r0.clone().addScaledVector(UP, height);
      emitCard(cardPos, cardNrm, cardUv, cardRand, cardBend, r0, r1, t0, t1, n, card.rand, FLOWER_UV_V_BASE, FLOWER_UV_V_TOP, hw);
      flowerCardClusters.push(card.clusterIndex);
    }
    // ── 叶卡烘焙（v∈[6.0,6.97] 叶域——族默认取向〔黄金角互生 + 平展 + 滚转〕；卡宽
    //    0.05–0.10 × 长/宽 1.6–1.8 = profile 契约域消费后映射；default 零星叶与
    //    foliage 满冠叶同域同取向）──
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

  const geometry = mergeGeometries([barkGeo, cardGeo], true); // 层间成组 → 恰 2 组（皮 0 / 卡 1——花卡入卡组）
  barkGeo.dispose(); // 合并拷贝数据，层中间体即弃
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_tree_mume 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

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
      zigzag: {
        l4: summarizeZigzag(ctx.zigzagL4),
        l5: summarizeZigzag(ctx.zigzagL5),
        contrast: summarizeZigzag(ctx.zigzagContrast),
      },
    },
  };
  // 账目口径记档：组 0 = 纯皮拓扑（25966 恒等——花卡入卡组后回归）、组 1 = 卡组
  // （三角 = 花 + 叶卡 × 2——守恒断言消费几何 groups，先例同款口径）
}

/** 通道线段构造（半径平方预热） */
function segOf(a: THREE.Vector3, b: THREE.Vector3, radius: number): ChannelSeg {
  return { ax: a.x, ay: a.y, az: a.z, bx: b.x, by: b.y, bz: b.z, r2: radius * radius };
}

/**
 * 分枝递归：level 0–4（L1–L5）；路径 = 起点方向 + 每步游走 + 上举/下垂偏置（梅花
 * upturn 链 [0.09,0.07,0.04,0.01,-0.02]——单调递减低正→微负：大枝斜上 → 中级平伸 →
 * 枝梢平展微收的圆头闭合，profile levels；**无拱起漂移参数**——伞形专属语言不采用）
 * + **末级 L4/L5 zigzag 方位角交替折角**（幅度 = MUME_ZIGZAG.foldDegMin + 逐枝
 * posHash 散列 × span（枝内恒定）、符号按段序奇偶交替——**确定性零 rng**：不读
 * preset/level，双卡三档骨架逐位同源；折角绕 UP 旋转保留竖向分量 = 方位角交替语义）；
 * 起径 = 父径 × profile.radiusRatio[level]、末径 = 起径 × profile.endRatio[level]；
 * 子枝挂点内埋父径内（起点回退 2.5×子径，杜绝接缝黑洞——树皮微起伏幅度 ≈ 1.1%
 * 局部半径，≪ 内埋余量，接缝安全不变）；末两级 = **腋生节位簇**（L5 外段三节 +
 * L4 一节——簇空间 + K=6 候选，花卡/叶卡角色映射见主生成段）；通透过滤在收冠后
 * 统一执行，内层稀疏由密度场接管。
 * LOD：站点序列全分辨率计算（游走 rng 全消费 + zigzag 全施加——档间逐位同源），管
 * 发射按 lod 计划抽稀（径向降段 + 站点隔 1 抽 1 + 未发射级跳过 emitTube——Mid 的
 * zigzag 发射管 = 同一折线的弦近似，折角读向保留）；簇决策/簇内候选生成/卡角色映射
 * 与档位、preset 均无关（角色映射零 rng、候选表驱动——发射省略不省略消费）。
 * zigzag 账目：全分辨率站点路径实测（段长 = 站点距、方位角变化 = 相邻段水平航向差）
 * ——L4/L5 归语言位账目、L1–L3 归对照组（语言作用域断言的测量面）。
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
  // zigzag 逐枝确定性状态（零 rng）：幅度 = foldDegMin + 散列 × span（枝内恒定）、
  // 起始符号 = 散列奇偶（枝间折角起向多样性）——段序奇偶交替
  const isZigzag = level >= ZIGZAG_MIN_LEVEL;
  let foldSign = 1;
  let foldMag = 0;
  if (isZigzag) {
    foldSign = posHash(start.x, start.y, start.z, ZIGZAG_SIGN_SALT) < 0.5 ? 1 : -1;
    foldMag = THREE.MathUtils.degToRad(
      MUME_ZIGZAG.foldDegMin + posHash(start.x, start.y, start.z, ZIGZAG_MAG_SALT) * MUME_ZIGZAG.foldDegSpan,
    );
  }
  // 子枝起点内埋（回退进父枝体内；末级细枝回退量加大遮梢孔）
  const p0 = start.clone().addScaledVector(d, -(startR * 2.5 + 0.015));
  let p = p0;
  for (let i = 0; i <= spec.segs; i++) {
    const t = i / spec.segs;
    pts.push(p.clone());
    radii.push(startR + (endR - startR) * t); // 线性锥度（连续到子级）
    if (i < spec.segs) {
      d.add(randUnit(rng).multiplyScalar(spec.wander)).normalize();
      // 上举/下垂偏置随 t 增强（upturn 链——L4/L5 微负 = 枝梢平展微收的圆头闭合语言）
      d.add(UP.clone().multiplyScalar(spec.upturn * t * 0.5)).normalize();
      // zigzag 方位角交替折角（末级 L4/L5——零 rng：绕 UP 旋转保留竖向分量，符号按
      // 段序奇偶交替 → net 航向守恒 + 横向锯齿偏移；确定性纪律与双卡/档间恒等不破）
      if (isZigzag) {
        d.applyAxisAngle(UP, foldSign * foldMag);
        foldSign = -foldSign;
      }
      p = p.clone().addScaledVector(d, length / spec.segs);
    }
  }
  // zigzag 账目（全分辨率站点路径实测——档间/卡间恒等）：段长 + 相邻段水平航向差
  const acc =
    level === 4 ? ctx.zigzagL5 : level === 3 ? ctx.zigzagL4 : ctx.zigzagContrast;
  acc.branches++;
  let prevDelta = 0;
  for (let i = 1; i < pts.length; i++) {
    const segLen = pts[i]!.distanceTo(pts[i - 1]!);
    acc.folds++;
    acc.segLenSum += segLen;
    acc.segLenMin = Math.min(acc.segLenMin, segLen);
    acc.segLenMax = Math.max(acc.segLenMax, segLen);
    if (i >= 2) {
      const h1 = Math.atan2(pts[i - 1]!.z - pts[i - 2]!.z, pts[i - 1]!.x - pts[i - 2]!.x);
      const h2 = Math.atan2(pts[i]!.z - pts[i - 1]!.z, pts[i]!.x - pts[i - 1]!.x);
      let delta = h2 - h1;
      while (delta > Math.PI) delta -= Math.PI * 2;
      while (delta <= -Math.PI) delta += Math.PI * 2;
      const abs = Math.abs(delta);
      acc.deltaAbsSum += abs;
      acc.deltaAbsMin = Math.min(acc.deltaAbsMin, abs);
      acc.deltaAbsMax = Math.max(acc.deltaAbsMax, abs);
      if (i >= 3) {
        if (Math.abs(prevDelta) > 1e-4 && abs > 1e-4) {
          acc.alternationPairs++;
          if (Math.sign(delta) !== Math.sign(prevDelta)) acc.alternations++;
        }
      }
      prevDelta = delta;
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

  // ── 腋生节位簇（末两级 L4/L5——**梅花节位列拓扑**：L5 外段三节〔沿途两节 + 枝端
  //    一节，clustersL5 = 3——节距 ≈ 枝长 × 0.35 ≈ 4–8cm 与真实节间 2–5cm 带同量级〕/
  //    L4 一节；簇空间 = 节位布置球（簇半径 ≈ 卡半宽——卡贴节位）；黄金角互生螺旋
  //    K=6 候选（default 花卡贴节位列布 + foliage 叶卡满冠——同一候选流，角色与配比
  //    由 MUME_CARD_POPULATIONS 键控）；簇间间距抑制 = 拓扑共位保险（节列近邻档
  //    clusterMinSeparation——同枝节位近邻不被误杀，见 profile）──
  const clusterCount = level === 3 ? profile.clustersL4 : level === 4 ? profile.clustersL5 : 0;
  if (clusterCount > 0) {
    const isL5 = level === 4;
    const inner = isL5 ? profile.clusterInnerStartL5 : profile.clusterInnerStartL4;
    const candidatesPerCluster = isL5 ? profile.clusterLeavesL5 : profile.clusterLeavesL4;
    for (let i = clusterCount - 1; i >= 0; i--) {
      // 簇沿枝 t：末位簇 = 枝端（t=1），其余在外段均匀散布（+抖动）；生成序枝端簇优先
      // （倒序）——簇级抑制先保证枝端簇位，沿途簇让位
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
      // 簇级显式剔除：与已保留簇中心距 < clusterMinSeparation×(ri+rj) 的簇位丢弃（父子/
      // 兄弟枝梢拓扑共位——后生成者让位；**节列近邻档 0.34**：同枝节距 4–8cm 不被误杀，
      // 抑制目标收窄为跨枝共位）；簇位与候选 rng 仍无条件消费，消费次数与数据分支无关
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
        // 外壳偏置：r̂ = mix(1−shellBias, 1, rng^γ)——卡位宽域平摊分布（簇心 = 节位；
        //  壳位 = 花卡主布区〔着花位 = 冠壳层一年生枝 Spec §4〕与叶卡外密内疏的共用值）1 次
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
        // 法线不变），叶尖恒指簇外——「叶自节位向外生长」读向（根边 v = 叶域基端
        // = aBend 低端 = 叶基）
        if (cardDir.dot(offsetDir) < 0) {
          cardDir.negate();
          side.negate();
        }
        // 尺寸抽样无条件消费（含被剔除簇位——消费次数与 kept 分支无关，调
        // clusterMinSeparation 等参数时候选随机流不重排——确定性纪律）；**存 u 值不落
        // 域**——花卡/叶卡尺寸域映射在烘焙阶段按角色键控（双卡 rng 恒等设计③：
        // 同一 u 值域改写，消费数与角色/preset 无关）
        const widthU = rng(); // 1 次
        const aspectU = rng(); // 1 次（花卡冻结比例不消费此值——消费数不变）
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
        // branch_angle 度数 Unknown（「枝条直立或斜展」定性 Verified，读向由 upturn 链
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
