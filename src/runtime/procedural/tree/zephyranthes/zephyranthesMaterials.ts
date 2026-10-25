/**
 * runtime/procedural/tree/zephyranthes/zephyranthesMaterials —— 葱兰
 * （葱莲 *Zephyranthes candida* (Lindl.) Herb.，石蒜科 Amaryllidaceae **四源
 * 一致**〔FRPS 16(1) = FOC Vol.24 = NC State = iNat APG——项目内新科首个
 * 「志卷即现代科口径」成员〕，葱莲属首例，asset_herb_zephyranthes）细线
 * terete 近圆柱 fan 叶卡 / 葶系统卡（**总苞单卡种**——裸葶零茎生叶 + 苞 1
 * 族内最少）/ 离生六瓣星状碟形花卡 / 葶管 / 冠卡影深度材质（T015.5 Step 3b，
 * **草本族第五成员材质实例·轻轨常轨第三例 + 葱莲属首例 + 观花子域跨族第
 * 十二例·herb 第四例〔花型谱系新式第十四式候选——离生六瓣星状碟形 + 白花
 * 身份轴第二例〕**）：**细线形 terete 近圆柱高原包络**（oph 极窄细线谱位
 * 第二数据点直接承接三差分——①aspect 60-100 偏宽端〔更短更挺〕②**terete
 * 近圆柱截面差分**：圆润指数 0.55-0.85 凹向 dome〔近圆柱端半球读向——vs
 * oph 渐尖指数 1.35-1.65 凸细尖〕+ 扁叶两面微色差 absence〔terete 圆柱无
 * 正背两面——oph 背面粉绿 tint 的对位 absence〕+ 无中脉凹槽〔纵脉归色层
 * 极弱表达〕③亮绿第五绿 0x45ab58〔G−R = 102 族内绿通道主导最强鲜亮端——
 * 五重互异见 profile 色锚表〕）+ **肉质厚叶偏泽档**（roughness 0.43——
 * fleshy 双源肉质的光泽档；透射 0.26 肉质厚壁组织散射微收〔vs oph 0.28
 * 薄草质〕）+ 全缘零齿载波 absence 锁（细线端消费距离不可见——沿 oph 判例）
 * + 葶系统卡 = **褐红总苞卡**（佛焰苞状管状鞘 + 顶 2 裂 + involucrumRed
 * 0x8a4638——**族内首个非绿苞片色锚**，蕾期显著件与白花对比）+ 花卡 =
 * **离生六瓣星状碟形场**（cos6θ 六瓣 z⁶ 正确链 + 近无管微残余环 + 披针
 * 片 pow 档 + 顶钝-短尖两可域 + 蕾外粉晕色层 + 橙药内藏点环）+ 风动草本
 * 三档（肉质细叶刚度较高 → fan 摆幅族内最低端第一例——aSeed/aBend 契约
 * 字段零改动）。
 *
 * 【裁定 1 专属位——细线叶 SDF 第二数据点（oph 谱位直接承接 + 三差分；实现
 *   裁定记档）】结构 = oph 细线近等宽高原包络直接承续（taper = clamp((1−lv)/lc)
 *   高原：lv ≤ 1−lc 恒满宽 hw），三差分落位：
 *   ① **aspect 60-100 偏宽端**（叶 20-30cm×2-4mm ⊂ oph 100-300 带宽端重叠
 *      但主带偏宽——更短更挺）：hw **0.43-0.48** 肉质满幅微宽（vs oph
 *      0.42-0.47）+ 端带占比 lc **0.18-0.28**（vs oph 0.16-0.26 带内上移
 *      ——高原更长 = 肉质挺直主体读向）；aspect 物理由 3a 卡幅域承载（SDF
 *      归一域工作——族先例同判）；
 *   ② **terete 近圆柱截面差分**（FOC 直句 terete-linear + P3 丝状圆柱直读
 *      ——vs 麦冬扁线 flat 两面 / oph 背面粉绿）：**圆润指数 ap 0.55-0.85**
 *      （< 1 凹向 dome——pow(taper, ap<1) 端部椭圆圆润 = 近圆柱端半球读向；
 *      vs oph ap 1.35-1.65 凸渐细细尖的截面二分）+ **扁叶两面微色差
 *      absence**（terete 圆柱无正背两面——零 gl_FrontFacing 色差 tint 零
 *      背面糙度差，测试锁）+ **无中脉凹槽**（SDF 零凹槽结构位——纵脉归
 *      色层极弱表达 0.012〔terete 圆柱面脉脊读向最弱档〕）；
 *   ③ **亮绿第五绿 0x45ab58**（三源 bright green——G−R = 102 绿通道主导
 *      最强 + R−B = −19 微负鲜绿：hue 变奏两端钳绿轴禁黄绿外推〔暖端
 *      (1.02, 1.01, 0.98)——族内最黄尾已归 hosta〕+ luma ±5% 亮绿域微差）。
 *   肉质厚叶偏泽档：roughness **0.43**（「肥厚」fleshy 双源——oph 0.46
 *   薄叶光滑与 hosta 0.40 glossy 之间的肉质偏泽档）；透射 **0.26**（肉质
 *   厚壁组织散射——厚叶微收 vs oph 0.28 薄草质；记档依据：fleshy 直句 +
 *   厚度-透射负相关的族值域链）；全缘零齿载波 absence 锁（Hairs No +
 *   Leaf Entire NC State——细线端消费距离不可见不进几何，沿 oph 判例）。
 *
 * 【裁定 3 专属位——花型谱系新式第十四式候选（离生六瓣星状碟形；实现裁定
 *   记档归 flowering.md 族线）】**面视径向单层六瓣场**（vs hosta 十三式侧
 *   视纵剖面——回到 iris/camellia 面视轴但**离生至基**差分）：六特征 =
 *   ① **cos6θ 六瓣场 z⁶ 正确链**（z→z²→z³→z⁶：Re(z⁶) = Re((z³)²) =
 *   z3.x²−z3.y²——lagerstroemia/camellia 正确链复制；**禁 Re(z³) 类错链**
 *   〔viburnum 修正参照〕+ 逐朵旋转 hash）；
 *   ② **披针片 pow 档 0.85-1.25**（「披针形」3-5cm×1cm 窄长
 *      片——开幅态投影宽 ≈ 满宽 1cm 的 0.6-0.75 开放态读向〔构件宽 vs 开
 *      放态投影的 Spec 口径分置记档〕）；
 *   ③ **顶钝-短尖两可域**（「顶端钝或具短尖头」志书双源——端圆档 0.92-
 *      0.96 钝端主档 + ~38% 个体短尖延伸 +0.035·Rb·pet¹⁶ 弱档〔两可域谱
 *      内个体差 hash 门记档〕）；
 *   ④ **近无管**（「几无花被管」检索表直句 + lobes ± free 裂至基离生——
 *      微残余环 Kf 0.08-0.12〔perianthTubeLength 0.004 / 被片长主锚 0.04
 *      = 0.10 派生〕；**无合生管基域进 alpha**〔vs hem 十二式管基 2-3cm
 *      域进 alpha / hosta 长管 40-55%——absence 测试锁〕）；
 *   ⑤ **白面 + 蕾外粉晕色层**（flowerWhite 0xf3f5f6 微冷银白主调 × 双谱
 *      + budBlush 0xeab8c2 乘性 tint 色层——外被侧主账 0.85 + 瓣缘弱带
 *      0.25 + 「常带」~70% 个体 hash 门 + 强度 budBlushStrength 0.30 ×
 *      逐花变异〔organ 组单源〕——**非全瓣翻色**：上限 ~0.33 乘性 tint）；
 *   ⑥ **橙药内藏点环**（antherOrange 0xf2a63c——雄蕊 6 内藏约花被 1/2：
 *      r/Rb ∈ [0.225, 0.40]〔stamenLengthRatio 0.5 派生域——r/Rb < 0.5
 *      恒成立〕× pet³ 角锐化 6 点环 + High only 弱表达候选档〔mume/iris
 *      蕊位纪律谱——可见性不承诺〕；Mid/Low 降盘级橙心统计位〔camellia
 *      盘级黄心同判〕）。
 *   **喉部小鳞片亚像素判定制**（"tiny scales near throat"——nerium
 *   corona 同判记档：SDF 域零结构位，测试锁 absence，可见性不承诺）。
 *   直立-微外倾朝向（flowerPitchDeg 15°——几何侧俯仰，材质不干预）。
 *   **朵级真比例第十例**（开幅 4-5cm 照片端直配：Rb = flowerDiameter/2 ÷
 *   W_MID ÷ 端圆中值 0.94 派生——涌现开幅 ⊂ 4-5cm 照片带〔JS 镜像测试锁〕；
 *   开幅态零承诺——无 bloomOpenCount 位〔单花持续 2-3 天无开合律，全开式
 *   iris 同判〕）。
 *
 * 【裁定 2/4 专属位——褐红总苞卡 SDF（族内首个非绿苞片；实现裁定记档）】
 *   佛焰苞状总苞 1 枚/葶（involumCount 1——族内最少苞片账目：iris 苞 2-3 /
 *   oph 苞 4 / hosta 外苞 8）：**带限管状鞘**（"basally tubular"——基部
 *   收窄 0.62 抱茎 → 中段满宽鞘管 → 顶段微收 0.82；鞘管带限 lv ∈ [0,
 *   ts 0.60-0.68]〔带外恒负——鞘不贯通裂片区，hosta 柄段带限同构——
 *   蕾鞘半包读向〕）+ **顶 2 裂**（"apically 2-notched"——双裂片端
 *   ±0.34·hw + 中央凹口〔|s| 对称免 atan；involucrumApexNotches 2 消费〕）
 *   + **involucrumRed 0x8a4638 褐红基色**（R−B = 82 / R−G = 68 褐红端
 *   ——蕾期显著件与白花对比〔Spec §7〕+ 蕾鞘基部微暗弱档 + 褐红域 hue
 *   摆动禁漂绿）。
 *
 * 【014.10R 三公共修强制消费（第十资产——观花族铺开第十例）】
 *   ① **单朵卡心锚定修**（Site 结构 gardenia/nerium/iris/hem/hosta 逐字
 *      复制——bx = s − s_c / by = (t − v_center)·ASP2 / hash 源 =
 *      fract(s_c·4093.7) 散列预处理 / present 恒 1〔株级疏布归 3a 人口层
 *      ——花位 = 葶顶 1 位确定性直挂零 rng〕）；
 *   ② **fat 补偿**（花域 A2C fwidth 距离侵蚀对称阈补偿——gardenia/iris/
 *      hem/hosta 逐字结构，域门 = step(FLOWER_BASE, vUv.y)；default 三档
 *      '+fat'）；
 *   ③ **白短波吸收修第二强制消费**（hosta 首例后 herb 第二例——白花卡
 *      day IBL 冷白缺陷修：花域白端罩 zepFWarmM 上间接光（indirectDiffuse
 *      主账 + indirectSpecular 镜面同罩）短波吸收/暖白环境响应 ramp
 *      vec3(1.8, 0.7, 0.16) 频率单调衰减 + **直射两项零触碰**；flowerWhite
 *      B−R = +3 微冷基色——修后暖端翻转预期〔活体验证归 3c/Step 4〕。
 *      **罩 ≡ 1.0 全罩**（开幅态零承诺全花位恒开——hosta mix(0.45, 1.0,
 *      open) 的 open ≡ 1 退化端；无 bloomOpenCount 位 ⇒ 无蕾白份额分罩面〕。
 *
 * 【与几何侧（3a）的冻结接口——**zephyranthesGeometry 已并行落地，本文件按
 *   冻结名单源 import 即时消费，合并对账见模块尾「合并对账记档」（已收口）**】
 *   - 四工厂签名（3a 入口 import 消费）：createZephyranthesCanopyMaterial(
 *     level, preset) / createZephyranthesScapeMaterial(level) /
 *     createZephyranthesCanopyDepthMaterial(level) => MeshStandardMaterial /
 *     MeshDepthMaterial + 单入口三件套 buildZephyranthesMaterials(level,
 *     preset) → { scape; canopy; canopyDepth }；每次调用全部 new（D17）。
 *   - **ZEPHYRANTHES_CARD_V_DOMAINS（3a 四域卡组冻结导出——本文件 import
 *     消费）**：fan 叶卡 ∥ 葶系统卡〔**总苞单卡种**——裸葶 caulineLeaf
 *     Count 0 谱位，oph/hem 同构〕∥ 葶管 ∥ 花卡——**阈值沿族先例 3.0/6.0/
 *     7.0 同构**（派遣简报冻结；span 2.97/2.95/0.97/2.95 = iris/
 *     hemerocallis/ophiopogon/hosta 逐位同值；葶管域 [6.0, 6.97] =
 *     shared emitBarkDomainTube 皮域原生同址〔D49 #4 禁改写〕⇒ 花卡域恒
 *     后置 [7.0, 9.95]——域序结构性锁定）；本 SDF 按 v 域路由与族先例一致
 *     （canopy 三卡分支 / 深度四路 / 风动卡种路由 / 透射域路由——阈值全部
 *     经本常量派生零硬编码）。
 *   - **ZEPHYRANTHES_FLOWER_CARD_W_MID（花卡宽单源——3a 几何导出，本文件
 *     re-export 消费）**：朵级真比例第十例的方案 A 横向重建归一分母（开幅
 *     主锚 + billboard 余量的方卡宽——3a 派生式；**材质侧零本地数值零双写**
 *     ——Rb/Kf/药点环域全部经 import 值 JS 派生注入）。
 *   - preset 双卡路由（卡内容分源——几何分源归 3a）：缺省/'default'/未知
 *     id → default **盛花身份卡**（观花子域卡序反转惯例——散布恒 default
 *     即盛花〔秋花轴 8-10 月盛花单帧态承诺〕；**三卡域全配方**：fan 叶卡
 *     〔与 foliage 逐字同源——叶色两卡同源〕+ 葶系统卡〔褐红总苞〕+ 离生
 *     六瓣星状花卡）；'foliage' → 纯叶密丛毯态（**fan 叶域 only 配方——
 *     葶系统全链路由结构性关闭由几何保证〔scapeClosesAtAlt 型〕，材质键控
 *     兜底**：v ≥ 3.0 分支全部不编译；**半常绿——foliage 卡全年有效**〔vs
 *     hosta 落叶冬枯〕）。
 *   - **卡 uv 契约（族先例）**：fan 叶卡/葶系统卡 u = 卡内横向空间坐标
 *     [0,1]（s = u−0.5 卡心居中——014.1 族规范，禁相位式误用/禁世界投影）
 *     + **花卡 u = 卡心横向锚 s_c**（014.10R Step 2——3a cardEmit
 *     uPhase=true 判别）+ 方案 A 横向重建归一分母单源 = ZEPHYRANTHES_
 *     FLOWER_CARD_W_MID；v = 域原始坐标（花卡面视径向场对 v 向无方向敏感
 *     ——Site 卡心锚定 + 各向同性 length，3a 仰面外向卡即可）；葶管 = 实心
 *     组（rand 恒 0 守卫）；fan 叶卡 aBend 卡基 0 → 尖权重（hw 家族公式）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声/丛内自遮蔽/花卡
 *     横向重建消费面）全卡声明；aSeed/aBend/aLeafRand 契约字段沿族先例
 *     （aSeed 几何零提供恒 0 缺省安全；fan 叶卡 aBend 契约实值高值域；葶管
 *     aBend/aLeafRand 恒 0）；vCardNrm（原始 normal——花域横向重建，仅
 *     default 编译）。
 *   - 色锚单源（冻结——一律 import ZEPHYRANTHES_PRESET_COLOR_ANCHORS，禁
 *     手写十六进制禁双写；profile Step 2 已交付 8 键冻结表）：材质侧六消费
 *     键 = leaf 亮绿 0x45ab58（default/foliage 共用密丛毯底色——第五绿鲜
 *     亮端）+ scape 葶绿 0x2f7a44（略深于叶锚的鲜绿同调）+ involucrumRed
 *     褐红 0x8a4638（族内首个非绿苞片）+ flowerWhite 白 0xf3f5f6（白花身份
 *     轴第二例——微冷银白）+ budBlush 蕾外粉晕 0xeab8c2（色层键——白锚
 *     派生乘性 tint，零新 hex）+ antherOrange 橙药 0xf2a63c（花心点层）；
 *     crownBlossom/crownFoliage 两键 = 3c CROWN_PRESETS 双行消费面（**本
 *     文件 GLSL 零消费不导入消费**——材质/冠色分面纪律）。
 *   - **organ 参数单源**（ZEPHYRANTHES_SCAPE_FLOWER_PARAMS import 消费——
 *     五处派生消费位）：flowerDiameter → 朵半径 Rb 域（开幅直配口径）/
 *     perianthTubeLength + 被片长域 → 近无管微环 Kf 域 / stamenLengthRatio
 *     → 药点环内外沿 / budBlushStrength → 粉晕层强度 / perianthLobeCount
 *     → 六瓣场瓣数（cos6θ 链结构位——测试一致性锁）+ involucrumApex
 *     Notches → 顶 2 裂结构（测试一致性锁）。
 *
 * 【葶管材质（皮语言组不设——器官账目判定：草本无皮；葶面即材质色，
 *   iris/hem/oph/hosta 同判第五例）】scape 绿 0x2f7a44 光滑单色（葶无色
 *   直句〔FRPS/FOC 仅「纤细中空」定性〕，草本绿葶 Inferred 工程档）+
 *   **无枝龄门控**（当季单轴无老化段）+ 平滑微变 ±4%（High/Mid）+ 基部
 *   微暗（High——0.02-0.09m 近丛带 ×0.90 低调弱档〔0.225m 锚等比——oph
 *   同带同值〕）。roughness 0.55 光滑端（**族内最细管径 Ø 0.8-1.7mm**——
 *   中空膜质纤细直句的细管光滑档）。FrontSide 闭合实体。风动 = 整丛缓摆
 *   与卡同公式同相位（aBend 恒 0 快颤层天然不作用——**纤细中空膜质葶的
 *   弹性摆动由整丛缓摆 h² 顶权承载**〔近等高葶顶 0.78-1.00×h 与拱折叶顶
 *   同权——vs oph 低出短管近零的对位〕）。
 *
 * 【风动两层——草本三档参数档（裁定 1/7：肉质细叶刚度较高 → fan 摆幅族内
 *   最低端第一例；aSeed/aBend 契约字段零改动）】整丛缓摆 ~1.8Hz / 顶梢
 *   ~1.1cm（**体量最小端草本档 + 肉质刚度**：摆幅 **0.011**——绝对值随
 *   体量缩〔vs oph 0.014/iris 0.020/hem 0.060/hosta 0.034〕而**相对摆幅
 *   4.9%〔0.011/0.225——族内最低端第一例：oph 6.2% / iris 5.1% / hem
 *   5.6% / hosta 5.8% 的肉质 fleshy 厚叶刚度下探——vs oph 细线叶最高敏感
 *   候选的对位，裁定 1 记档定档〕；频率 **1.8**——体量最小端轻质量 +
 *   肉质刚度较高的自然频率上探〔vs oph 1.75 / iris 1.60 / hem 1.35〕）+
 *   卡级快颤三档域路由（uv.y 阈值 3.0/7.0 = 冻结 v 契约派生）：**fan 肉质
 *   细线叶卡 = 摆幅下探档 9-13 rad/s × ≤8mm**（25 张肉质细线叶铰接摆
 *   ——频率带 9-13〔vs oph 9-14 微收〕+ **幅值 ≤8mm〔vs oph ≤12mm 下探
 *   ——肉质 fleshy 刚度较高记档依据：厚叶惯量摆幅收窄〕**；aBend 高值域
 *   契约实值〔3a 冻结〕）∥ **总苞卡 = 微摆档 6-9 rad/s × ≤3mm**（贴葶
 *   蕾鞘小件随动——oph 苞片·果卡归并微摆档同档）∥ **花卡 = 微摆档
 *   7-11 rad/s × ≤4mm**（星状碟形单花轻件 + 近等高纤细葶端弹性——比
 *   hosta 长管花 ≤6mm 轻）；葶管域 aBend 恒 0 恒静。aSeed 个体相位，hash
 *   常数 103.719/61.827（与先例相位流去相关）。**树高锚 0.225m 同源**
 *   （×4.44444——profile slot-0 heightDomain [0.15, 0.15] 域中值直读〔与
 *   oph 同带并列最小端；草本锚同步，无独立锚值；3c 实测后偏差 >2% 归校准
 *   轮同步回调〕；摆幅/频率为绝对物理量不随锚联动）。风动三档两卡同源
 *   不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【ZEP_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位 fan 叶卡 25 ⊂ 卡面 37 多数档常数转录）】
 *   ① 树高锚 0.225 m（倒数 4.44444——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.011（肉质刚度族内最低端——相对摆幅 4.9% 下探语义）；③ 缓摆频率
 *   1.8 Hz 级；④ 整丛相位 hash 常数 103.719（偏移 3.7）；⑤ 快颤相位
 *   hash 常数 61.827（偏移 5.2）；⑥ fan 叶卡幅值 0.008（≤8mm 摆幅下探
 *   档）；⑦ 总苞卡幅值 0.003（≤3mm 微摆）；⑧ 花卡幅值 0.004（≤4mm 微摆）；
 *   ⑨ 频率带 fan 9.0+4.0（9-13）/ 总苞卡 6.0+3.0（6-9）/ 花卡 7.0+4.0
 *   （7-11 rad/s）；⑩ 风标 (0.894, 0.447) + 下垂分量 0.15 + 法线扑 0.9；
 *   ⑪ v 域路由阈值 3.0/7.0（fan ∥ 总苞卡 ∥ 花卡三档分界——冻结 v 契约
 *   派生）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，scape/depth
 *   = level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = 离生六瓣星状全形（cos6θ 链 + 披针 pow +
 *     近无管微环 + 顶钝-短尖 + 药点环 + 粉晕色层）/ Mid·Low 花域 SIMPLE
 *     （**盘级剪影 + 盘级橙心统计 + 粉晕外被侧项保留**——远读白花橙蕊
 *     主承载）；fan 叶域三档同体 SDF（全缘 ⇒ 无 alpha 档差）+ 色层档差
 *     （High = 叶团 + 纵脉 / Mid·Low 去叶团/纵脉 / Low = 去透射片元零噪声）；
 *     葶系统卡 = 总苞 SDF 三档同体 + 变奏/shade 色层。'+fat'（014.10R 花
 *     域对称阈补偿）+ '+warm'（014.10R 白短波吸收）三档追加——default
 *     三档 × '+dither+fat+warm'。
 *   - canopy foliage：fan 叶域三档与 default 逐字同源（叶色两卡同源冻结）；
 *     葶系统/花域分支不编译（键控兜底——结构性关闭由几何保证）。
 *   - scape：High = 平滑微变 + 基部微暗；Mid = 平滑微变；Low = 色调均值化
 *     零噪声采样。
 *   - depth：terete 叶 SDF + 总苞 SDF + 花卡 SIMPLE 三函数三档同体 + 葶管
 *     实心（不随 preset 分叉——两卡共享深度链，foliage 几何下葶系统/花域
 *     分支 = 无害死码，koe「深度色无关」先例同款）。
 *   - customProgramCacheKey：'zephyranthes:canopy'[:level][:preset]（default
 *     三档 × '+dither+fat+warm' / foliage 三键 × '+dither'）+
 *     'zephyranthes:scape'[:level]+dither + depth 3 键裸 = 12 键全异。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = terete SDF（pow×1
 *     + clamp ≈ 2.5×）+ 色合成（变奏/shade/纵脉 ≈ 2.5×）+ 叶团 1× vnoise
 *     3× ≈ **8×**（oph 叶路径 8.5× 同量级微降——无粉绿 tint）；总苞路径
 *     ≈ 鞘包络 smoothstep×2 + 裂片盘 length ≈ **6×**；花路径 = z⁶ 链
 *     （复乘 ≈ 10 mul ≈ 3×）+ 瓣形 pow×2 + 色层（粉晕/药点 ≈ 1.5×）≈
 *     **6×** → 取 **8×**（叶路径）；Mid ≈ 5× / Low ≈ 3×；
 *   - scape High/Mid 片元 = 1× vnoise + ALU ≈ **4.5×** / Low ≈ 1×；
 *   - 深度片元 = terete 叶/总苞 SDF + 花盘级 纯 ALU ≈ **3.5×**（SIMPLE
 *     无 z⁶ 链——影 pass 不吃朵级账族判例），**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（z⁶ 复数幂链免角向 + 总苞 2 裂 |s| 对称 + 纵脉直出载波）。
 *
 * 【镜像偏离记档（vs ophiopogon/hosta/iris/camellia/lagerstroemia 复制源
 *   ——简报明示项，非契约破例）】
 *   ① vs ophiopogon（细线谱位基座）：**terete 三差分**（圆润指数 0.55-0.85
 *      dome vs oph 1.35-1.65 凸细尖——截面二分；两面微色差 absence vs oph
 *      背面粉绿 tint；肉质满幅微宽 hw 0.43-0.48 + 端带 0.18-0.28 上移）；
 *      **亮绿第五绿 vs 深绿第三绿**（hue 暖端 (1.02, 1.01, 0.98) 双通道
 *      微调——oph (1.02, 1.02, 0.98)；luma 0.94+0.10 亮域微差 vs oph
 *      0.92+0.10 深绿收窄）；**风动 fan 摆幅下探**（≤8mm vs oph ≤12——
 *      肉质刚度对位最高敏感候选；缓摆 0.011 相对 4.9% 族内最低端 vs oph
 *      6.2% 最高）；**葶系统卡 = 褐红总苞 vs 绿苞片**（族内首个非绿苞片
 *      ——SDF 佛焰苞鞘 + 2 裂 vs oph 鳞状披针小苞）；**观花 vs 观果**
 *      （花卡 Site 链 + fat + warm 三公共修全消费 vs oph 整类 absence）。
 *   ② vs hosta（白花修宿主 + 最近轻轨先例）：**面视径向六瓣场 vs 侧视
 *      纵剖双段场**（第十四式 vs 第十三式的结构轴差分——星状碟形面视 vs
 *      长管钟侧视；z⁶ 链回归〔camellia 谱系〕vs 双段拼段）；**近无管 vs
 *      长管 40-55%**（微残余环 Kf 0.08-0.12 vs 管基域进 alpha——离生至
 *      基 absence 锁的对位）；**warm 修第二例消费**（hosta 首例后——
 *      罩 ≡ 1.0 全罩〔开幅态零承诺全开〕vs hosta mix(0.45, 1.0, open)
 *      蕾份额分罩）；**粉晕色层 vs 开蕾二态**（色层位非人口位——葱兰
 *      无 bloomOpenCount 二态机制〔裁定 3 零承诺〕vs hosta 20/40 夜开
 *      人口门）。
 *   ③ vs iris（面视径向场谱系基座）：**单层六瓣 vs 双层三瓣异姿态**
 *      （z⁶ 单链 vs 双 z³ 错相位链——6 恒定 vs 3+3 互生轮）；**离生至
 *      基 vs 爪环两档**（Kf 0.08-0.12 微残余 vs 爪环 0.20-0.32 瓣基连合
 *      域）；**白花橙蕊 vs 蓝紫瓣化**（warm 修强制消费 vs 结构性免疫——
 *      iris「不适用记档」端）。
 *   ④ vs camellia（cos6θ 链与面视碟形最近形态先例）：**z⁶ 链逐字复制**
 *      （z→z²→z³→Re((z³)²)）+ **离生 vs 基部连生**（Kf 0.08-0.12 vs
 *      0.20-0.25 连生环——裂至基差分位）+ **披针端圆 vs 倒卵阔瓣端圆**
 *      （pow 0.85-1.25 vs pow 0.58）+ **无凹缺 vs 先端微凹**（顶钝-短尖
 *      vs emarginate pow18）+ 药点 6 点环 vs 12 点环（雄蕊 6 vs 连杯外轮
 *      蕊群）。
 *
 * 【契约缺口候选（归 015 族级收口；本文件零公共抽象扩展）】
 *   ① 细线 aspect 60-100 全谱带由 3a 卡幅域承载（SDF 侧零逐卡 aspect
 *      通道，族先例同判）；
 *   ② 披针片开幅态投影宽 ≈ 构件满宽 1cm 的 0.6-0.75（开放态投影 vs 构件
 *      尺度的 Spec 口径分置——近景真比例复核归 3c 固定机位）；
 *   ③ 顶钝-短尖两可域个体比 62/38（志书「或」两可域无频度直句——工程
 *      谱记档，族门横向复核）；
 *   ④ 蕾外粉晕「常带」个体门 ~70%（「常」无定量——工程谱记档；逐花变异
 *      归 aLeafRand 统计谱〔profile Unknown 节〕）；
 *   ⑤ 韭莲粉花端 + 属内品种系谱（粉/黄/重瓣域）域外记档归族门变体线
 *      （iris f. alba 判例链第六例——「风雨兰」混称域防混入）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——**zephyranthesGeometry 已
 *   落地，3b 侧逐位核对 2026-10-26 收口**）】
 *   ① **ZEPHYRANTHES_CARD_V_DOMAINS〔已对账 ✓〕**：3a 四域 = fanLeaf
 *      [0, 2.97] ∥ scapeCard [3.0, 5.95]〔总苞单卡种〕∥ tube [6.0, 6.97]
 *      〔emitBarkDomainTube 皮域原生同址〕∥ flower [7.0, 9.95]——与简报
 *      冻结阈值 3.0/6.0/7.0 + 族先例 span 逐位一致；本文件 import 单源消费
 *      （族 DAG 方向 = 几何单源），测试锁 re-export 恒等；tube 皮域原生
 *      同址（D49 #4 禁改写）⇒ 花卡域恒后置——域序结构性锁定；
 *   ② **ZEPHYRANTHES_FLOWER_CARD_W_MID = 0.054〔已对账 ✓〕**：3a = 开幅
 *      主锚 flowerDiameter 0.045 + billboard 余量 0.009（iris/hem/hosta
 *      同构算术 20% 档——星状碟形瓣尖 + fat 补偿余量）；方卡 0.054 ×
 *      0.054（开幅 4.5cm ⊂ ±2.7cm 卡半幅）；本文件 re-export 单源消费，
 *      Rb/Kf/药点环域全部经 import 值派生（材质侧零内联数值）；测试锁
 *      派生式恒等（W − flowerDiameter = 0.009）；
 *   ③ **花卡 v 向语义〔无方向敏感——结构性免对账风险〕**：面视径向场
 *      对 v 向无方向敏感（Site 卡心锚定 + 各向同性 length）——3a 仰面外
 *      向卡（俯仰 15° 微外倾 = flowerPitchDeg 消费），无 hosta 位③式
 *      「反向发射即红」风险；3a deriveTerminalFlower 的 w 轴 = (axis.z, 0,
 *      −axis.x) 与本侧 zepFSpread 的 cross(UP, normal) 同式同值 ✓；
 *   ④ **花卡 rand 双消费〔已核验 ✓〕**：3a 花卡 u = s_c signed 实数 =
 *      aLeafRand 同值双消费（anchorS = pos·w/W 同式）⇒ 深度 abs 判零守卫
 *      正确消费；fan 叶/总苞 uPhase = false 卡内坐标〔014.1 族规范〕✓；
 *      Low 花面壳卡走 bakeCard 花卡分支（uPhase = true s_c 锚）✓ / Low
 *      总苞不烘焙（3a 判例——材质分支无害死码）；
 *   ⑤ **树高锚 0.225m**：profile slot-0 heightDomain 域中值直读（锚同步
 *      轮——3c 实测偏差 >2% 归校准轮同步回调〔回调位 = ZEP_WIND
 *      position.y 行 + ZEPH_CANOPY_SHADE 丛冠基行〕）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；多参 max 一律嵌套双参 max(a, max(b, c))（GLSL ES 无三参重载——hem 3b
 *   编译失败教训锁）；与先例的通用段（风动公式等）为复制改造非 import（资产
 *   私有，跨资产不耦合——organization.md 边界）；canopy 冠色行（CROWN 双行
 *   ——3c 接线 default=盛花白花混相 crownBlossom / foliage=亮绿密丛
 *   crownFoliage）与 meta swatch（3a）消费 ZEPHYRANTHES_PRESET_COLOR_
 *   ANCHORS（多处同源锚点，合并对账用）；树高锚直读 profile slot-0
 *   heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { ZEPHYRANTHES_CARD_V_DOMAINS, ZEPHYRANTHES_FLOWER_CARD_W_MID } from './zephyranthesGeometry'; // 冻结接口（3a 已并行落地——import 单源消费，合并对账见模块尾记档）
import {
  ZEPHYRANTHES_PRESET_COLOR_ANCHORS,
  ZEPHYRANTHES_SCAPE_FLOWER_PARAMS,
  ZEPHYRANTHES_SLOT0_PROFILE,
} from './zephyranthesShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`zephyranthes 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口落点（3a zephyranthesGeometry 单源 import 派生——DAG 上游 = 3a 冻结
//    导出；合并对账记档①②③ 见模块尾）────────────────────────────────────────

/** 四域卡组 v 域（3a 冻结导出再导出——测试锁恒等）。fan 叶卡 ∥ 葶系统卡〔总苞
 * 单卡种〕∥ 葶管 ∥ 花卡。阈值 3.0/6.0/7.0 + span 2.97/2.95/0.97/2.95 与
 * iris/hemerocallis/ophiopogon/hosta 逐位同值（派遣简报冻结接口）；tube
 * [6.0, 6.97] = emitBarkDomainTube 皮域原生同址（D49 #4 禁改写）⇒ 花域恒后置
 * [7.0, 9.95]——域序结构性锁定。
 */
export { ZEPHYRANTHES_CARD_V_DOMAINS };
export type { ZephyranthesCardVDomains } from './zephyranthesGeometry';

/** 花卡宽域中值（横向归一分母——方案 A）：**几何侧单源 import 再导出**（3a
 * zephyranthesGeometry = 开幅主锚 0.045 + billboard 余量 ~0.02 的方卡宽——开幅
 * 即卡宽锚〔朵级真比例第十例直配口径〕；iris/hem/hosta 同构算术）。本文件零
 * 本地数值零双写——测试锁 import 恒等。 */
export { ZEPHYRANTHES_FLOWER_CARD_W_MID };

/** 路由阈值：fan 叶卡 → 葶系统卡（总苞单卡种起点） */
const V_LEAF_SCAPE = ZEPHYRANTHES_CARD_V_DOMAINS.scapeCard.vBase;
/** 葶管域起点（深度实心分支——冻结值派生） */
const TUBE_BASE = ZEPHYRANTHES_CARD_V_DOMAINS.tube.vBase;
/** 花卡域起点（canopy 花分支 / 深度花分支 / 风动花档路由 / 透射花域 / fat·warm 域门——冻结值派生） */
const FLOWER_BASE = ZEPHYRANTHES_CARD_V_DOMAINS.flower.vBase;

/** fan 叶卡 v 跨度（lv 归一分母） */
const FAN_LEAF_SPAN = ZEPHYRANTHES_CARD_V_DOMAINS.fanLeaf.vTip - ZEPHYRANTHES_CARD_V_DOMAINS.fanLeaf.vBase;
/** 葶系统卡域基位与跨度（总苞单卡种） */
const SCAPE_CARD_BASE = ZEPHYRANTHES_CARD_V_DOMAINS.scapeCard.vBase;
const SCAPE_CARD_SPAN = ZEPHYRANTHES_CARD_V_DOMAINS.scapeCard.vTip - ZEPHYRANTHES_CARD_V_DOMAINS.scapeCard.vBase;
/** 花卡 v 域基位/上界/跨度（Site 纵向锚派生） */
const FLOWER_TIP = ZEPHYRANTHES_CARD_V_DOMAINS.flower.vTip;
const FLOWER_SPAN = FLOWER_TIP - FLOWER_BASE;

/**
 * 花卡 v 域卡心（014.10R Step 2 单朵卡心锚定——gardenia/nerium/iris/hem/
 * hosta 逐字结构）：(vBase + vTip) / 2——朵位锚定卡 uv 中心的纵向锚（v 域
 * 数值不动——域路由判定依赖 vBase）。
 */
const ZEPH_FLOWER_V_CENTER = (FLOWER_BASE + FLOWER_TIP) / 2;

/** 花卡纵向折算 ASP2（v 单位 → 卡宽单位——族先例同型：名义 1/span） */
const ZEPH_FLOWER_V_TO_S = 1 / FLOWER_SPAN;

/**
 * 树高锚（风动摆幅归一 / 丛内自遮蔽参考）：profile slot-0 heightDomain 域
 * 中值 **0.225m** 同源直读（[0.15, 0.15] → 0.225——与 oph 同带并列最小端；
 * 草本锚同步；锚同步轮直读涌现值无独立锚值；3c 实测后偏差 >2% 归校准轮
 * 同步回调）。
 */
const ZEPHYRANTHES_TREE_HEIGHT = ZEPHYRANTHES_SLOT0_PROFILE.heightDomain[0] + ZEPHYRANTHES_SLOT0_PROFILE.heightDomain[1] / 2;

// ── organ 参数单源派生（ZEPHYRANTHES_SCAPE_FLOWER_PARAMS 五处消费位——花卡
//    几何域全部经 profile 器官组派生注入，零本地魔法数）──────────────────────

/** 花被片长主锚（profile 单源派生——perianthLobeLength 域 [0.03, 0.05] 中值
 * 0.04；朵级真比例第十例构件主锚；**导出供测试单源消费**〔测试派生式对账
 * import 锁〕） */
export const ZEPHYRANTHES_PERIANTH_LOBE_MAIN =
  ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.perianthLobeLengthMin + ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.perianthLobeLengthSpan / 2;

/** 端圆档中值（顶钝主档 0.92-0.96 中值 0.94——Rb 的开幅端圆补偿基准） */
const ZEPH_TIP_MID = 0.94;

/**
 * 朵半径主锚（卡宽单位）＝ **开幅直配口径**：flowerDiameter/2 ÷ W_MID ÷
 * 端圆中值——瓣心尖达 = Rb × Tip ≈ 开幅半幅 0.0225m（朵级真比例第十例：
 * 开幅 4-5cm 照片端直配，涌现开幅 ⊂ 照片带〔JS 镜像测试锁〕）。W_MID 为
 * 3a 几何单源 import——派生随导入值自适应（零本地数值）。
 */
export const ZEPHYRANTHES_FLOWER_RB_MAIN =
  ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.flowerDiameter / 2 / ZEPHYRANTHES_FLOWER_CARD_W_MID / ZEPH_TIP_MID;
/** 朵半径域下限/跨度（±4.5% 逐朵变奏带——Rb ∈ [0.955, 1.045]×主锚） */
const ZEPH_FLOWER_RB_MIN = ZEPHYRANTHES_FLOWER_RB_MAIN * 0.955;
const ZEPH_FLOWER_RB_SPAN = ZEPHYRANTHES_FLOWER_RB_MAIN * 0.09;

/**
 * 近无管微残余环主锚（perianthTubeLength 0.004 ÷ 被片长主锚 0.04 = 0.10——
 * 「几无花被管」检索表直句的 SDF 落位：裂至基离生 ± free 的微残余连合环；
 * vs camellia 连生环 0.20-0.25 / iris 爪环 0.20-0.32——**族内最小环端**；
 * **无合生管基域进 alpha**〔vs hem 管基 2-3cm / hosta 长管 40-55%——
 * absence〕）。
 */
export const ZEPHYRANTHES_FLOWER_KF_MAIN =
  ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.perianthTubeLength / ZEPHYRANTHES_PERIANTH_LOBE_MAIN;
/** 微残余环域下限/跨度（±20% 逐朵变奏——Kf ∈ [0.08, 0.12]） */
const ZEPH_FLOWER_KF_MIN = ZEPHYRANTHES_FLOWER_KF_MAIN * 0.8;
const ZEPH_FLOWER_KF_SPAN = ZEPHYRANTHES_FLOWER_KF_MAIN * 0.4;

/**
 * 橙药点环径向域（**内藏 1/2——stamenLengthRatio 0.5 派生**：外沿 = 0.8×
 * 0.5 = 0.40〔r/Rb < 0.5 恒成立——雄蕊内藏半长的环位收缩〕/ 内沿 = 0.45×
 * 0.5 = 0.225〔喉部着生位〕；「雄蕊6，长约为花被的1/2」双源承重的环域换算）。
 */
export const ZEPHYRANTHES_ANTHER_RING_OUT = 0.8 * ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.stamenLengthRatio;
export const ZEPHYRANTHES_ANTHER_RING_IN = 0.45 * ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.stamenLengthRatio;

/** 蕾外粉晕层强度（organ 组 budBlushStrength 0.30 直读——「常带」谱工程中位档） */
const ZEPH_BUD_BLUSH_STRENGTH = ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.budBlushStrength;

// ── 色锚单源（冻结接口——ZEPHYRANTHES_PRESET_COLOR_ANCHORS 单源 import 消费，
//    禁手写十六进制禁双写；DAG 上游 = zephyranthesShapeProfile 冻结表——8 键中
//    六键材质侧消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零消费〕）──

export { ZEPHYRANTHES_PRESET_COLOR_ANCHORS };
export type { ZephyranthesPresetColorAnchors } from './zephyranthesShapeProfile';

/** fan 叶卡基色：亮绿鲜端 #45ab58（leaf——default/foliage 两卡同源；「亮绿色」FRPS ＝ bright green FOC ＝ "Narrow, bright green grass-like leaves" NC State **三源直证**；(69,171,88)——G−R = 102 族内绿通道主导最强 + **R−B = −19 微负鲜绿**〔族内叶绿五重互异第五绿——vs iris 0x7a9a48 R−B=+50 / hem 0x58a24c +12 / oph 0x2c5132 深绿 / hosta 0x9dbe50 +77 最黄尾〕+ luma ≈131 亮端；terete 圆润轮廓/肉质光泽归本 SDF/roughness 位） */
export const ZEPHYRANTHES_LEAF_CARD_COLOR = ZEPHYRANTHES_PRESET_COLOR_ANCHORS.leaf;
/** 花葶绿 #2f7a44（scape——葶无色直句〔FRPS/FOC 仅「纤细中空」定性〕草本绿葶 Inferred 工程档；(47,122,68) 略深于叶锚的鲜绿同调——近等高白花葶阵管的材质色单源键） */
export const ZEPHYRANTHES_SCAPE_COLOR = ZEPHYRANTHES_PRESET_COLOR_ANCHORS.scape;
/** 褐红总苞 #8a4638（involucrumRed——**族内首个非绿苞片色锚**：「带褐红色的佛焰苞状总苞」FRPS ＝ Involucres red-brown FOC 双源直证；(138,70,56) R−B = 82 / R−G = 68 褐红端——蕾期显著件与白花对比〔Spec §7〕；葶系统卡〔总苞单卡种〕基色） */
export const ZEPHYRANTHES_INVOLUCRUM_RED_COLOR = ZEPHYRANTHES_PRESET_COLOR_ANCHORS.involucrumRed;
/** 花白 #f3f5f6（flowerWhite——**花色主锚 = 白花身份轴第二例**〔hosta 首例后〕：「花白色」FRPS ＝ Perianth white FOC ＝ White NC State 三源 + "Silvery white" 银白直句 + 种加词 candida「shining white」；(243,245,246) **B−R = +3 微冷银白**——vs hosta 0xf7f6f2（R−B = +5 微暖）白花两例冷暖分置；**白短波吸收修（014.10R）第二强制消费锚**——修后暖端翻转预期归 3c/Step 4 活体） */
export const ZEPHYRANTHES_FLOWER_WHITE_COLOR = ZEPHYRANTHES_PRESET_COLOR_ANCHORS.flowerWhite;
/** 蕾外粉晕层 #eab8c2（budBlush——「外面常带淡红色」FRPS ＝ "often tinged with rose abaxially" FOC + P2 外粉晕双问；外被淡红晕色层的层色键〔非全瓣翻色——乘性 tint〕；(234,184,194) R−B = 40 柔粉端） */
export const ZEPHYRANTHES_BUD_BLUSH_COLOR = ZEPHYRANTHES_PRESET_COLOR_ANCHORS.budBlush;
/** 橙药点层 #f2a63c（antherOrange——"orange stamens" NC State + P2 双问鲜黄-亮黄药——黄-橙药域取橙金端；(242,166,60) R−B = 182 高饱暖橙——白花橙蕊花心近景识别点〔内藏 1/2 深度位 = stamenLengthRatio 配对〕） */
export const ZEPHYRANTHES_ANTHER_ORANGE_COLOR = ZEPHYRANTHES_PRESET_COLOR_ANCHORS.antherOrange;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a 卡内容路由〕——本类型 = 材质侧路由面） */
export type ZephyranthesMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(ZEPHYRANTHES_LEAF_CARD_COLOR);
const scapeLinear = new THREE.Color(ZEPHYRANTHES_SCAPE_COLOR);
const involucrumRedLinear = new THREE.Color(ZEPHYRANTHES_INVOLUCRUM_RED_COLOR);
const whiteLinear = new THREE.Color(ZEPHYRANTHES_FLOWER_WHITE_COLOR);
const blushLinear = new THREE.Color(ZEPHYRANTHES_BUD_BLUSH_COLOR);
const antherLinear = new THREE.Color(ZEPHYRANTHES_ANTHER_ORANGE_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

/**
 * 蕾外粉晕乘性 tint（线性域 blush/white 逐通道比——**两锚派生零新 hex**；
 * 乘性色层保持白瓣明度关系非翻色：mix(vec3(1.0), tint, amount) 的 amount
 * 上限 ~0.33）。**导出供测试单源消费**（派生式对账 import 锁）。
 */
export const ZEPHYRANTHES_BUD_BLUSH_MULTIPLIER: readonly [number, number, number] = [
  blushLinear.r / Math.max(whiteLinear.r, 1e-4),
  blushLinear.g / Math.max(whiteLinear.g, 1e-4),
  blushLinear.b / Math.max(whiteLinear.b, 1e-4),
];
const blushTintV3 = `vec3(${fmt(ZEPHYRANTHES_BUD_BLUSH_MULTIPLIER[0])}, ${fmt(ZEPHYRANTHES_BUD_BLUSH_MULTIPLIER[1])}, ${fmt(ZEPHYRANTHES_BUD_BLUSH_MULTIPLIER[2])})`;

// ── 风动 GLSL（canopy/scape 共用：同公式同相位同常数——管卡同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆肉质刚度最低端档（aSeed 个体相位）+ 卡级快颤三档
 * **卡种域路由**（uv.y 阈值 3.0/7.0 = 冻结 v 契约派生）：fan 肉质细线叶卡
 * **摆幅下探档**（9-13 rad/s × ≤8mm——肉质 fleshy 刚度较高〔裁定 1〕：
 * 频率带同 oph 9-14 微收 + 幅值 ≤12mm 下探 + aBend 高值域契约实值）/ 总苞卡
 * **微摆**（贴葶蕾鞘小件 6-9 rad/s × ≤3mm——oph 苞片·果卡归并微摆档同档）/
 * 花卡**微摆**（星状碟形单花轻件 7-11 rad/s × ≤4mm）。葶管域 aBend ≡ 0
 * 恒静（**纤细中空膜质葶的弹性摆动由整丛缓摆 h² 顶权承载**——近等高葶顶
 * 0.78-1.00×h 与拱折叶顶同权）。公式方法沿先例验收配方；数值记档：hash
 * 常数 103.719/61.827（与先例相位流去相关）+ 树高锚 **0.225m 同源**
 * （×4.44444——profile slot-0 heightDomain 域中值直读）。
 */
const ZEP_WIND = /* glsl */ `
// zephyranthes wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float zepWindPhase = fract(sin(aSeed * 103.719 + 3.7) * 43758.5453);
float zepWindH = clamp(position.y * ${fmt(1 / ZEPHYRANTHES_TREE_HEIGHT)}, 0.0, 1.0); // /0.225m 同源锚（profile slot-0 heightDomain [0.15, 0.15] 域中值直读——与 oph 同带并列最小端，草本锚同步，3c 实测偏差 >2% 归校准轮）
float zepSway = zepWindH * zepWindH * 0.011 * sin(uTime * 1.8 + zepWindPhase * 6.28318 + zepWindH * 1.7); // 摆幅 0.011 肉质刚度族内最低端档（相对摆幅 4.9%〔0.011/0.225——族内最低端第一例：oph 6.2% / iris 5.1% / hem 5.6% / hosta 5.8% 的肉质 fleshy 厚叶刚度下探——vs oph 细线叶最高敏感候选的对位〕）/ 频率 1.8（体量最小端轻质量 + 肉质刚度的自然频率上探〔vs oph 1.75〕）；纤细中空膜质葶的弹性摆动由本层 h² 顶权承载（近等高葶顶与叶顶同权）
// 卡级快颤三档（卡种域路由 uv.y 阈值 3.0/7.0 = 冻结 v 契约派生；葶管域 aBend ≡ 0 恒静——葶弹性摆动由整丛缓摆承载）：fan 肉质细线叶摆幅下探档（9–13 rad/s × ≤8mm——幅值 vs oph ≤12mm 下探〔肉质刚度记档依据〕+ aBend 高值域契约实值）/ 总苞卡微摆（贴葶蕾鞘小件 6–9 × ≤3mm）/ 花卡微摆（星状碟形单花轻件 7–11 × ≤4mm）
float zepIsFlower = step(${fmt(FLOWER_BASE)}, uv.y);
float zepIsScapeCard = step(${fmt(V_LEAF_SCAPE)}, uv.y) * (1.0 - zepIsFlower);
float zepFlutterPhase = fract(sin((aSeed + aLeafRand) * 61.827 + 5.2) * 43758.5453);
float zepFlutterAmp = mix(mix(0.008, 0.003, zepIsScapeCard), 0.004, zepIsFlower); // 摆幅下探 ≤8mm（fan 肉质细线叶卡）/ 微摆 ≤3mm（总苞卡）/ 微摆 ≤4mm（花卡）
float zepFlutterW = mix(mix(9.0 + 4.0 * zepFlutterPhase, 6.0 + 3.0 * zepFlutterPhase, zepIsScapeCard), 7.0 + 4.0 * zepFlutterPhase, zepIsFlower); // 9–13 / 6–9 / 7–11 rad/s 三档
float zepFlutter = aBend * zepFlutterAmp * sin(uTime * zepFlutterW + zepFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (zepSway + zepFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(zepSway) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * zepFlutter * 0.9; // 卡面沿法线微扑（葶管 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/scape 共用同一常量——葶管组 aLeafRand/aBend 恒 0 契约） */
const ZEP_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 细线 terete 近圆柱叶 SDF（fan 叶卡专用——表面材质与深度材质共用，单一来源禁复制粘贴）──────

/**
 * 葱兰细线叶覆盖率·全缘版（fan 叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u−0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）**；v =
 * 域原始坐标 [fanLeaf 域] 归一 lv ∈ [0,1] 基 0 → 尖 1：1 卡 = 1 叶真比例
 * 〔fan 即结构〕；逐卡 hash 源 = **aLeafRand**）：**oph 细线近等宽高原包络
 * 直接承续 + terete 三差分** = 细线高原（taper = clamp((1−lv)/lc)：lv ≤
 * 1−lc 恒满宽 hw——**肉质挺直主体**〔端带 0.18-0.28 vs oph 0.16-0.26 带内
 * 上移〕；基端满宽 = 肉质鳞茎颈鞘基抱合读向）+ **圆润指数 ap 0.55-0.85**
 * （**terete 差分②——圆润轮廓读向**：pow(taper, ap<1) 凹向 dome = 近圆柱
 * 端半球端头〔vs oph 渐尖指数 1.35-1.65 凸细尖——扁线 vs 圆柱线的截面
 * 二分 SDF 落位〕+ **无中脉凹槽**〔凹槽结构位 absence〕）+ **全缘零齿载波
 * absence 锁**（Leaf Entire + Hairs No NC State——细线端消费距离不可见不进
 * 几何〔沿 oph 判例〕）+ **肉质满幅微宽 hw 0.43-0.48**（aspect 60-100 偏宽
 * 端差分①）。**扁叶两面微色差 absence**（terete 圆柱无正背两面——零
 * gl_FrontFacing 消费，色层/糙度双侧同值；oph 背面粉绿 tint 的对位
 * absence）。平行纵脉极弱表达归色层（统计密度带 4-8 × 幅值 0.012——
 * terete 圆柱面脉脊最弱档）。**零 facVnoise 引用是深度材质不挂噪声库的
 * 前提**；返回近似符号距离的覆盖率坡（edge/0.022——小卡 AA 口径，族同值）。
 * out 参三通道无条件覆写（X4000 口径）。**单一变体三档同体**（全缘 ⇒ 无
 * alpha 档差位；档差全在色层）。
 */
const ZEPH_LEAF_SDF = /* glsl */ `
float zepLeafAlpha(vec2 zepUv, float zepR, out float zepLw, out float zepLv, out float zepLh) {
  zepLw = 0.0; zepLv = 0.5; zepLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float zepS = zepUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中）
  float zepLn = zepUv.y * ${fmt(1 / FAN_LEAF_SPAN)}; // fan 叶域归一（fan [vBase, vTip] → lv 基 0 → 尖 1）
  float zepLvN = clamp(zepLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：半宽 0.43–0.48（肉质满幅微宽——真叶宽 2–4mm 主窗直配卡宽）+ 端带占比 0.18–0.28（更短更挺——高原更长）+ 圆润指数 0.55–0.85（terete 差分②）
  float zepH1 = fract(zepR * 7.61);
  float zepHwm = 0.43 + 0.05 * fract(zepH1 * 4.13);
  float zepLc = 0.18 + 0.10 * fract(zepH1 * 6.17); // 端带占比（细线肉质挺直——带内上移〔vs oph 0.16–0.26〕）
  float zepAp = 0.55 + 0.30 * fract(zepH1 * 8.37); // 圆润指数（**< 1 凹向 dome——近圆柱端半球读向**；vs oph 渐尖指数 1.35–1.65 凸细尖的截面差分；无中脉凹槽）
  // 近圆柱高原包络（terete 端圆 + 全缘零齿载波——absence：细线端消费距离不可见不进几何）
  float zepTaper = clamp((1.0 - zepLvN) / zepLc, 0.0, 1.0); // 高原归一（lv ≤ 1−lc 恒 1 平直——肉质挺直主体）
  float zepWidth = zepHwm * pow(zepTaper, zepAp);
  float zepEdge = zepWidth - abs(zepS);
  zepLw = clamp(abs(zepS) / max(zepWidth, 0.0001), 0.0, 1.5); // 横向归一（0 中轴 → 1 叶缘——纵脉色层消费；terete 无正背两面）
  zepLv = zepLvN;
  zepLh = zepH1; // 逐卡 hash（变奏色层消费）
  return clamp(zepEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（小卡 AA——三档同步）
}
`;

// ── 褐红总苞 SDF（葶系统卡专用——佛焰苞状管状鞘 + 顶 2 裂；表面/深度共用）──────────

/**
 * 葱兰总苞覆盖率（葶系统卡 uv：u = 卡内横向空间坐标 [0,1]；v = 葶系统卡域
 * [scapeCard] 归一 lv ∈ [0,1] 基 0 → 尖 1；总苞单卡种——裸葶零茎生叶 +
 * 苞 1 族内最少）：**带限管状鞘**（「下有带褐红色的佛焰苞状总苞」FRPS ＝
 * "basally tubular" FOC——基部收窄 0.62 抱茎 → 中段满宽鞘管 → 顶段微收
 * 0.82；鞘管带限 [0, ts 0.60-0.68]〔带外恒负——鞘不贯通裂片区，hosta 柄
 * 段带限同构；蕾鞘半包读向〕）+ **顶 2 裂**（"apically 2-notched"——双
 * 裂片端 ±0.34·hw + 中央凹口〔|s| 对称免 atan；involucrumApexNotches 2
 * 消费〕）。1 卡 = 1 总苞（蕾鞘半包读向——总苞长 0.020-0.028 工程推定带，
 * 卡幅归 3a）。逐卡 hash 源 = aLeafRand；坡宽 0.022 同 leaf（小卡 AA 档）。
 * out 参三通道无条件覆写。**单一变体三档同体**。零 facVnoise（深度同源
 * 红线）。
 */
const ZEPH_INVOLUCRUM_SDF = /* glsl */ `
float zepInvAlpha(vec2 zepUv, float zepR, out float zepLw, out float zepLv, out float zepLh) {
  zepLw = 0.0; zepLv = 0.5; zepLh = 0.0; // 无条件覆写基线（X4000 口径）
  float zepS = zepUv.x - 0.5; // 卡内横向空间坐标（族规范）
  float zepLn = (zepUv.y - ${fmt(SCAPE_CARD_BASE)}) * ${fmt(1 / SCAPE_CARD_SPAN)}; // 葶系统卡域归一（总苞单卡种）
  float zepLvN = clamp(zepLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：鞘半宽 0.40–0.46 + 鞘管带顶 0.60–0.68 + 裂片心 0.78–0.84 + 裂片半径 0.10–0.13
  float zepH1 = fract(zepR * 8.53);
  float zepHwm = 0.40 + 0.06 * fract(zepH1 * 4.13);
  float zepTs = 0.60 + 0.08 * fract(zepH1 * 6.71); // 鞘管带顶（管状鞘占卡高 0.60–0.68——蕾鞘半包读向）
  float zepLobeY = 0.78 + 0.06 * fract(zepH1 * 9.13);
  float zepLobeR = 0.10 + 0.03 * fract(zepH1 * 5.29);
  // 佛焰苞状管状鞘（basally tubular——基部收窄 0.62 抱茎 → 中段满宽鞘管 → 顶段微收 0.82；带限〔带外恒负——鞘不贯通裂片区，hosta 柄段带限同构〕）
  float zepSheathW = zepHwm * mix(0.62, 1.0, smoothstep(0.0, 0.16, zepLvN)) * (1.0 - 0.18 * smoothstep(0.30, zepTs, zepLvN));
  float zepSheathBand = 1.0 - smoothstep(zepTs - 0.03, zepTs + 0.03, zepLvN); // 鞘管带门（0.03 平滑 AA）
  float zepSheathEdge = mix(-0.06, zepSheathW - abs(zepS), zepSheathBand);
  // 顶 2 裂（apically 2-notched——双裂片端 ±0.34·hw + 中央凹口；|s| 对称免 atan）
  float zepLobeD = length(vec2(abs(zepS) - zepHwm * 0.34, (zepLvN - zepLobeY) * 0.7));
  float zepEdge = max(zepSheathEdge, zepLobeR - zepLobeD);
  zepLw = clamp(abs(zepS) / max(zepSheathW, 0.0001), 0.0, 1.5);
  zepLv = zepLvN;
  zepLh = zepH1;
  return clamp(zepEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（小卡 AA——三档同步）
}
`;

// ── 花卡结构核心（单朵卡心锚定——014.10R；表面/深度共用）──────────────────────────

/**
 * 花卡结构核心（**014.10R Step 2 单朵卡心锚定——gardenia/nerium/iris/hem/
 * hosta 逐字结构，第十资产**）：zepFSpread = 横向坐标重建保留（方案 A——
 * s 为位心绝对坐标，表面/深度两材质同名同值）；**zepFSite = 朵位锚定卡 uv
 * 中心**——bx = s − s_c、by = (t − v_center)·ASP2〔名义 1/span〕、变奏
 * hash 源 = 散列预处理 fract(s_c·4093.7)（signed 实数散列——CPU/GPU 逐位
 * 一致）、present 恒 1（株级疏布归 3a 人口层〔花位 = 葶顶 1 位确定性直挂
 * 零 rng——solitary terminal〕；卡级缺席语义废止）。**零 facVnoise**
 * （inline ALU——深度同源红线）。v 采原始域坐标（域路由判定 v ≥
 * FLOWER_BASE 依赖）。
 */
const ZEPH_FLOWER_SITE = /* glsl */ `
// 横向坐标重建（方案 A 保留）：花卡 uv.u = 卡心横向锚 s_c（014.10R Step 2 花木族语义——观花族铺开第十资产；signed 实数，与 aLeafRand 同值双消费），
// 取绝对横向量 s = dot(风前位置, 卡水平轴)/花卡宽域中值（卡水平轴 = normalize(cross(UP, 卡法线))
// ——3a 外向仰面卡法线恒与 UP 非共线〔俯仰 15° 微外倾〕，前提结构性成立；归一分母单源 = ZEPHYRANTHES_FLOWER_CARD_W_MID）。
// 表面/深度两材质同名同值（vTreePos = 风前 position / vCardNrm = 原始 normal attribute）。
float zepFSpread(vec3 zepFWPos, vec3 zepFWNrm) {
  return dot(zepFWPos, normalize(cross(vec3(0.0, 1.0, 0.0), zepFWNrm))) / ${fmt(ZEPHYRANTHES_FLOWER_CARD_W_MID)};
}
// 朵位锚定（014.10R Step 2 单朵卡心锚定——第十资产）：1 卡 = 1 朵（朵级真比例第十例）⇒ 位心 = 卡 uv 中心；
// bx = s − s_c（卡内横向坐标）/ by = (t − v_center)·ASP2（卡心纵向锚 + 名义折算；面视径向场对 v 向无方向敏感）/
// hash 源 = fract(s_c·4093.7) 散列预处理 / present 恒 1（株级疏布归 3a 人口层——花位 = 葶顶 1 位确定性直挂）。
vec4 zepFSite(float zepFS, float zepFT, float zepFPh) {
  float zepFHm = fract(zepFPh * 4093.7); // 散列预处理（s_c signed 实数 → [0,1) 变奏 hash 源；乘法散列 CPU/GPU 逐位一致）
  return vec4(zepFS - zepFPh, (zepFT - ${fmt(ZEPH_FLOWER_V_CENTER)}) * ${fmt(ZEPH_FLOWER_V_TO_S)}, zepFHm, 1.0);
}
`;

/**
 * 花卡覆盖率（High 全形——**离生六瓣星状碟形场直接驱动 alpha**，花型谱系
 * 新式第十四式候选）：alpha = 六瓣场唯一驱动（色层不进 disc——族判例）。
 * - **cos6θ 六瓣场 z⁶ 正确链**（z→z²→z³→z⁶：Re(z⁶) = Re((z³)²) = z3.x²−
 *   z3.y²——lagerstroemia/camellia 正确链复制；**禁 Re(z³) 类错链**
 *   〔viburnum 修正参照〕；瓣数 6 恒定 = perianthLobeCount）+ 逐朵旋转；
 * - **近无管微残余环 Kf 0.08-0.12**（几无花被管——管长/被片长 0.10 派生；
 *   **无合生管基域进 alpha**——裂至基离生 ± free，vs hem 管基/hosta 长管
 *   的 absence）；
 * - **披针片 pow 档 0.85-1.25**（3-5cm×1cm 窄长片的开放态投影读向）；
 * - **顶钝-短尖两可域**（端圆档 0.92-0.96 钝端主档 + ~38% 个体短尖延伸
 *   +0.035·Rb·pet¹⁶ 弱档——「顶端钝或具短尖头」两可域谱内个体差记档）；
 * - **橙药内藏点环**（色层：r/Rb ∈ [0.225, 0.40]〔stamenLengthRatio 0.5
 *   派生——r/Rb < 0.5 恒成立〕× pet³ 角锐化 6 点环——内藏 1/2 喉生位；
 *   High only 弱表达候选〔mume/iris 蕊位纪律谱——可见性不承诺〕）；
 * - **蕾外粉晕**（色层：外被侧主账 + 瓣缘弱带——色合成段消费 zepFRdl）；
 * - 朵半径 Rb = 开幅主锚派生（flowerDiameter/2 ÷ W_MID ÷ 0.94——涌现开幅
 *   ⊂ 4-5cm 照片带，朵级真比例第十例）。
 * **喉部小鳞片亚像素判定制 absence**（tiny scales near throat——nerium
 * corona 同判：SDF 零结构位，测试锁）。out 参四通道（var 双谱 / anth 药点
 * 环 / rdl 朵内径向 / fh 逐朵 hash 透传）无条件覆写（X4000 口径）。零
 * facVnoise 零 atan（深度同源红线）。坡宽 0.03（朵缘级——族花卡同档）。
 */
const ZEPH_FLOWER_ALPHA = /* glsl */ `
float zepFlowerAlpha(vec2 zepFUv, float zepFS, float zepFRand, out float zepVar, out float zepAnth, out float zepFRdl, out float zepFh) {
  zepVar = 0.5; zepAnth = 0.0; zepFRdl = 0.5; zepFh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float zepFT = zepFUv.y; // 原始域坐标（域路由判定依赖）
  float zepFPh = zepFUv.x; // 卡心横向锚 s_c（014.10R Step 2 几何冻结契约；signed 实数）
  vec4 zepFSi = zepFSite(zepFS, zepFT, zepFPh);
  vec2 zepFBp = vec2(zepFSi.x, zepFSi.y); // 朵内坐标（各向同性折算——面视径向场）
  float zepFD = length(zepFBp);
  float zepHm = zepFSi.z;
  zepFh = zepHm; // 逐朵 hash 透传（粉晕层门/强度消费——色合成段）
  // 朵级谱位（同花深浅双谱——aLeafRand 统计谱）
  zepVar = zepFSi.w * clamp(0.35 + (fract(zepHm * 4.13) - 0.5) * 0.70 + (fract(zepHm * 6.37) - 0.5) * 0.30, 0.0, 1.0);
  // —— 离生六瓣星状场（cos6θ z→z²→z³→z⁶ 正确链——Re(z⁶) = Re((z³)²)；禁 Re(z³) 错链〔viburnum 修正参照〕）+ 逐朵旋转 ——
  float zepFRot = fract(zepHm * 7.61) * 6.28318; // 逐朵旋转（与双谱/药点 hash 去相关）
  float zepFCR = cos(zepFRot);
  float zepFSR = sin(zepFRot);
  vec2 zepFZ = vec2(zepFBp.x * zepFCR + zepFBp.y * zepFSR, zepFBp.y * zepFCR - zepFBp.x * zepFSR); // 朵内旋转
  vec2 zepFZ2 = vec2(zepFZ.x * zepFZ.x - zepFZ.y * zepFZ.y, 2.0 * zepFZ.x * zepFZ.y); // z²
  vec2 zepFZ3 = vec2(zepFZ2.x * zepFZ.x - zepFZ2.y * zepFZ.y, zepFZ2.x * zepFZ.y + zepFZ2.y * zepFZ.x); // z³ = z²·z
  float zepFRe6 = zepFZ3.x * zepFZ3.x - zepFZ3.y * zepFZ3.y; // Re(z⁶) = Re((z³)²)——正确链终点（瓣数 6 恒定 = perianthLobeCount）
  float zepFR2 = max(dot(zepFBp, zepFBp), 0.000001);
  float zepFC6 = clamp(zepFRe6 / (zepFR2 * zepFR2 * zepFR2), -1.0, 1.0); // cos6θ 显式界 [-1,1]（|z|⁶ = (r²)³；朵心 0 除守卫）
  float zepFPet = 0.5 + 0.5 * zepFC6; // 六瓣波（峰 = 瓣心 / 谷 = 瓣间）
  // —— 瓣形域（朵级真比例——开幅主锚 flowerDiameter 派生 Rb + 近无管微环 + 披针 pow + 顶钝-短尖两可域）——
  float zepFRb = ${fmt(ZEPH_FLOWER_RB_MIN)} + ${fmt(ZEPH_FLOWER_RB_SPAN)} * fract(zepHm * 6.11); // 朵半径（开幅 4–5cm 主锚 × 端圆补偿派生——涌现开幅 ⊂ 照片带）
  float zepFKf = ${fmt(ZEPH_FLOWER_KF_MIN)} + ${fmt(ZEPH_FLOWER_KF_SPAN)} * fract(zepHm * 8.53); // 近无管微残余环（几无花被管——管长/被片长 0.10 派生；裂至基离生 ± free）
  float zepFPw = 0.85 + 0.40 * fract(zepHm * 3.67); // 披针片 pow 档（窄长片开放态投影读向）
  float zepFTip = 0.92 + 0.04 * fract(zepHm * 7.41); // 端圆档（顶钝 obtuse 主档）
  float zepFMucroOn = step(0.62, fract(zepHm * 9.31)); // 短尖头个体门（~38%——「顶端钝或具短尖头」两可域谱内个体差）
  float zepFRad = zepFRb * (zepFKf + (zepFTip - zepFKf) * pow(zepFPet, zepFPw)) + zepFRb * 0.035 * zepFMucroOn * pow(zepFPet, 16.0); // 星状碟形瓣场 + 短尖弱延伸（瓣心角端部）
  // —— 橙药内藏点环（雄蕊 6 内藏 1/2——r/Rb ∈ [0.225, 0.40] stamenLengthRatio 派生域〔r/Rb < 0.5 恒成立〕；6 点 = pet³ 角锐化；High only 弱表达候选档）——
  float zepFRr = zepFD / max(zepFRb, 0.0001); // 裸径向（Rb 归一）
  zepAnth = zepFSi.w * pow(zepFPet, 3.0) * smoothstep(${fmt(ZEPHYRANTHES_ANTHER_RING_IN)}, ${fmt(ZEPHYRANTHES_ANTHER_RING_IN + 0.06)}, zepFRr) * (1.0 - smoothstep(${fmt(ZEPHYRANTHES_ANTHER_RING_OUT - 0.05)}, ${fmt(ZEPHYRANTHES_ANTHER_RING_OUT)}, zepFRr));
  // 朵内径向（粉晕瓣缘带消费；结构外 0.5 中性）
  zepFRdl = mix(0.5, clamp(zepFD / max(zepFRad, 0.0001), 0.0, 1.0), zepFSi.w); // 0 = 朵心 → 1 = 瓣缘
  // alpha = 六瓣场唯一驱动（色层不进 disc——族判例）
  float zepEdge = zepFRad - zepFD;
  float zepDisc = mix(-1.0, zepEdge, zepFSi.w);
  return clamp(zepDisc / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花卡覆盖率（Mid/Low 简版）：alpha 核心 = **盘级**（Rb·0.88 缓坡圆——影
 * pass 不吃瓣级账族判例，六瓣场/药点环/短尖随档去）；色通道降为盘级统计
 * （var 双谱位统计保留——白花层远读主承载 + **盘级橙心**〔白花橙蕊远读
 * 对比——camellia 盘级黄心同判〕+ fh 透传〔粉晕外被侧项保留〕）。深度
 * 材质三档同体取用本版。
 */
const ZEPH_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float zepFlowerAlpha(vec2 zepFUv, float zepFS, float zepFRand, out float zepVar, out float zepAnth, out float zepFRdl, out float zepFh) {
  zepVar = 0.5; zepAnth = 0.0; zepFRdl = 0.5; zepFh = 0.0; // 中性（近景子域随档去）
  float zepFT = zepFUv.y;
  float zepFPh = zepFUv.x;
  vec4 zepFSi = zepFSite(zepFS, zepFT, zepFPh);
  vec2 zepFBp = vec2(zepFSi.x, zepFSi.y);
  float zepFD = length(zepFBp);
  float zepHm = zepFSi.z;
  zepFh = zepHm;
  float zepFRb = ${fmt(ZEPH_FLOWER_RB_MIN)} + ${fmt(ZEPH_FLOWER_RB_SPAN)} * fract(zepHm * 6.11);
  zepVar = zepFSi.w * clamp(0.35 + (fract(zepHm * 4.13) - 0.5) * 0.70 + (fract(zepHm * 6.37) - 0.5) * 0.30, 0.0, 1.0); // 双谱位统计保留（远读白花身份主承载）
  float zepDiscR = zepFRb * 0.88; // 盘级 alpha（六瓣场随档去——影 texel 与中距下不可辨）
  zepAnth = zepFSi.w * (1.0 - smoothstep(0.14, 0.20, zepFD / max(zepFRb, 0.0001))); // 盘级橙心（白花橙蕊远读统计位）
  float zepDisc = mix(-1.0, zepDiscR - zepFD, zepFSi.w);
  return clamp(zepDisc / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 四路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 terete 叶
 * SDF〔fan 域〕/ [3.0, 6.0) 总苞 SDF〔葶系统卡域〕/ [6.0, 7.0) 葶管实心
 * 〔守卫赋值 1.0〕/ v ≥ 7.0 花卡 SIMPLE alpha〔花域〕**（域守卫 + rand
 * 守卫双保险——叶/总苞卡域 rand 判零 = 管组 aLeafRand 恒 0 实心守卫
 * 〔platanus 恒等 attribute 先例〕；**花卡域 rand 守卫 = abs 判零**
 * 〔014.10R Step 2——花卡 rand = 卡心横向锚 s_c 为 signed 实数，负锚卡
 * 不误判实心〕）。**不随 preset 分叉**（两卡共享深度链——foliage 几何下
 * 葶系统/花域分支 = 无害死码）。单返回形态 + 声明处初始化（T021.8 X4000
 * 修复口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。
 * 域序结构性锁定（tube = emitBarkDomainTube 原生 [6.0,6.97] ⇒ 花恒后置）。
 */
const ZEPH_DEPTH_ALPHA = /* glsl */ `
float zepDepthAlpha(vec2 zepUv, float zepRand) {
  float zepD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (zepUv.y < ${fmt(V_LEAF_SCAPE)}) {
    float zepDLw = 0.0; float zepDLv = 0.5; float zepDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    zepD = mix(1.0, zepLeafAlpha(vec2(zepUv.x, zepUv.y), zepRand, zepDLw, zepDLv, zepDLh), step(0.0001, zepRand)); // fan 叶卡 terete 裁切（域 + rand 双守卫）
  } else if (zepUv.y < ${fmt(TUBE_BASE)}) {
    float zepDIw = 0.0; float zepDIv = 0.5; float zepDIh = 0.0; // 哑元 out 参
    zepD = mix(1.0, zepInvAlpha(vec2(zepUv.x, zepUv.y), zepRand, zepDIw, zepDIv, zepDIh), step(0.0001, zepRand)); // 葶系统卡总苞裁切（域 + rand 双守卫）
  } else if (zepUv.y < ${fmt(FLOWER_BASE)}) {
    zepD = 1.0; // 葶管实心（光滑圆截面细管无裁切——emitBarkDomainTube 皮域原生实心〔D49 #4〕）
  } else {
    float zepDVar = 0.5; float zepDAnth = 0.0; float zepDRdl = 0.5; float zepDFh = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃朵级账）
    zepD = mix(1.0, zepFlowerAlpha(vec2(zepUv.x, zepUv.y), zepFSpread(vTreePos, vCardNrm), zepRand, zepDVar, zepDAnth, zepDRdl, zepDFh), step(0.0001, abs(zepRand))); // 花卡裁切（SIMPLE 三档同体；abs 判零——s_c signed）
  }
  return zepD;
}
`;

// ── 叶域体（fan 叶卡骨架）────────────────────────────────────────────────────────

/** 细线叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域原始坐标——冻结 uv 契约消费） */
const zepLeafHead = (baseColor: string): string => /* glsl */ `
// zephyranthes:leaf —— terete 细线叶 SDF 裁切 + 基色（卡内横向坐标〔卡心居中〕+ v 域原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand〔zepLh 域〕）
float zepLw; float zepLv; float zepLh;
float zepAlpha = zepLeafAlpha(vUv, vLeafRand, zepLw, zepLv, zepLh);
diffuseColor.a = zepAlpha;
zepCardAlpha = zepAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${baseColor}; // 基色（绝对赋值；fan 叶 = leaf 亮绿鲜端——色锚单源）
`;

/** 逐卡变奏（SDF 逐卡 hash zepLh 域——hue 中心阻尼式 ∥ luma 单边式：**色相
 *  两端钳绿轴·亮绿域禁黄绿外推**（冷绿 ↔ 中性绿——暖端 (1.02, 1.01, 0.98)
 *  R−B 上探 ≤ +4%〔基色 G−R = 102 绿通道主导最强——变奏不漂黄尾：族内最
 *  黄尾已归 hosta；vs iris 暖端 +14% 的收窄档〕）+ 明度 ±5%〔亮绿域微差
 *  读向——luma ≈131 亮端的窄摆幅记档〕） */
const ZEPH_LEAF_VAR = /* glsl */ `
float zepHueT = 0.5 + (fract(zepLh * 5.317 + 0.37) - 0.5);
vec3 zepHue = mix(vec3(0.96, 1.00, 1.04), vec3(1.02, 1.01, 0.98), zepHueT);
float zepLuma = 0.94 + 0.10 * fract(zepLh * 7.113 + 0.19);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.038m
 *  ≈ 丛幅 1/6〔0.225m 锚等比——oph ×26.0 同比换算〕；采样偏移与先例去相关） */
const ZEPH_LEAF_CLUMP = /* glsl */ `
zepClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.53, vTreePos.y * 1.9 - vTreePos.z * 0.47) * 26.0 + vec2(59.3, 81.7));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 ≈0.026m 工程占位锚
 *  〔0.225m 锚等比 0.115——fan 基盘密生带；oph 同带同值〕；带宽 0.11 ≈
 *  丛高半带〔叶丛主体 0–0.14m〕；3c 实测同步轮回调位；fan 叶/总苞两卡种
 *  共用） */
const ZEPH_CANOPY_SHADE = /* glsl */ `
float zepShade = clamp((vTreePos.y - 0.026) / 0.11, 0.0, 1.0); // 丛冠基 ≈0.026m 工程占位（0.225m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：**平行纵脉极弱表达**（terete 细线无脉数直句——统计密度带
 *  Nv 4-8〔oph「3-7 条脉」志书直句的对位工程统计档；记档：逐脉不复刻〕×
 *  幅值 **0.012** 最弱档〔terete 圆柱面脉脊读向最弱——vs oph 0.016〕× 叶
 *  内域门控。纯 ALU。 */
const ZEPH_LEAF_VEIN = /* glsl */ `
float zepVNv = 4.0 + 4.0 * fract(zepLh * 3.71); // 平行纵脉统计密度带（terete 无直句——工程统计档；记档：逐脉不复刻）
float zepVein = cos(zepLw * 3.14159 * zepVNv); // 平行纵脉载波（沿叶长平行排列——中轴位 lw=0 峰）
float zepVGate = smoothstep(0.03, 0.10, zepLw) * (1.0 - smoothstep(0.82, 1.0, zepLw)) * smoothstep(0.05, 0.15, zepLv) * (1.0 - smoothstep(0.76, 0.90, zepLv)); // 纵脉域门控（叶内中段——terete 圆润端上界收早〔vs oph 0.72–0.86〕）
`;

/** fan 叶 High：合成（叶团乘子 + 纵脉微载波；**terete 两面微色差 absence**——
 * 圆柱无正背两面：零 gl_FrontFacing 色差 tint 零背面糙度差〔oph 背面粉绿
 * 的对位 absence——测试锁〕） */
const ZEPH_LEAF_MUL_HIGH = /* glsl */ `
vec3 zepMul = zepHue * zepLuma * (0.78 + 0.22 * zepShade) * (0.94 + 0.10 * zepClumpR); // shade 地板 0.78（沿先例宏距暗叶可读性口径）
zepMul *= vec3(1.0 + zepVein * zepVGate * 0.012); // 平行纵脉微载波（最弱档 ×0.012——terete 圆柱面脉脊）
diffuseColor.rgb *= zepMul;
`;

/** fan 叶 Mid/Low：合成（去叶团/纵脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const ZEPH_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 zepMul = zepHue * zepLuma * (0.78 + 0.22 * zepShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= zepMul;
`;

/** fan 叶域体组装（基色 = leaf 亮绿鲜端；档位差在色层段） */
const fanLeafBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? zepLeafHead(v3(leafLinear)) + ZEPH_LEAF_VAR + ZEPH_LEAF_CLUMP + ZEPH_CANOPY_SHADE + ZEPH_LEAF_VEIN + ZEPH_LEAF_MUL_HIGH
    : zepLeafHead(v3(leafLinear)) + ZEPH_LEAF_VAR + ZEPH_CANOPY_SHADE + ZEPH_LEAF_MUL_SIMPLE;

/** 葶系统卡合成（**褐红总苞**——佛焰苞状管状鞘 + 顶 2 裂 SDF + involucrumRed
 * 基色〔族内首个非绿苞片〕；褐红域 hue 摆动禁漂绿 + 蕾鞘基部微暗弱档；
 * 变奏 + shade 承载；三档同体） */
const involucrumCardBody = (): string => /* glsl */ `
// zephyranthes:involucrum —— 佛焰苞状总苞 SDF 裁切 + 基色（管状鞘 + 顶 2 裂——葶系统卡单卡种〔裸葶零茎生叶 + 苞 1 族内最少〕；u = 卡内横向坐标 + v 域原始坐标）
float zepLw; float zepLv; float zepLh;
float zepAlpha = zepInvAlpha(vUv, vLeafRand, zepLw, zepLv, zepLh);
diffuseColor.a = zepAlpha;
zepCardAlpha = zepAlpha;
diffuseColor.rgb = ${v3(involucrumRedLinear)}; // 褐红基色（绝对赋值——色锚单源；族内首个非绿苞片）
${ZEPH_CANOPY_SHADE}float zepIHueT = 0.5 + (fract(zepLh * 5.317 + 0.37) - 0.5);
vec3 zepIHue = mix(vec3(0.98, 1.00, 1.02), vec3(1.05, 1.00, 0.94), zepIHueT); // 褐红域 hue（暖端 R 抬 B 压——褐红相内摆动禁漂绿）
float zepILuma = 0.90 + 0.14 * fract(zepLh * 7.113 + 0.19);
vec3 zepIMul = zepIHue * zepILuma * (0.80 + 0.20 * zepShade) * mix(0.88, 1.0, smoothstep(0.0, 0.30, zepLv)); // 总苞变奏 + shade + 蕾鞘基部微暗（鞘基抱茎带——弱档）
diffuseColor.rgb *= zepIMul;
`;

// ── 花域体（default 卡专属段）──────────────────────────────────────────────────

/** 花域头（alpha 调用——方案 A 横向重建 + 卡心锚定；三档同体头——档差在 zepFlowerAlpha 变体） */
const ZEPH_FLOWER_HEAD = /* glsl */ `
// zephyranthes:flower —— 离生六瓣星状碟形花卡 SDF 裁切（方案 A 横向重建 + 卡心锚定〔014.10R Step 2 第十资产〕——花卡域，冻结 v 契约消费；u = 卡心横向锚 s_c；面视径向场）
float zepVar; float zepAnth; float zepFRdl; float zepFh;
float zepFAlpha = zepFlowerAlpha(vUv, zepFSpread(vTreePos, vCardNrm), vLeafRand, zepVar, zepAnth, zepFRdl, zepFh);
diffuseColor.a = zepFAlpha;
zepCardAlpha = zepFAlpha; // 跨 include 域变量（透光消费）
zepFWarmM = 1.0; // 白端短波吸收罩（014.10R warm——**开幅态零承诺全花位恒开 ⇒ 恒全罩 1.0**：无 bloomOpenCount 位〔裁定 3〕，hosta mix(0.45, 1.0, open) 的 open ≡ 1 退化端）
`;

/** 花域色合成·High（**白主调 + 双谱 + 蕾外粉晕乘性色层 + 橙药点环**——色锚
 * 常量 = ZEPHYRANTHES_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对赋值〔profile
 * 上游〕；粉晕 tint = budBlush/flowerWhite 两锚线性域派生乘子〔零新 hex〕；
 * **喉部小鳞片 absence**——亚像素判定制零结构位〔nerium corona 同判〕） */
const ZEPH_FLOWER_COLOR = /* glsl */ `
// 蕾外粉晕色层（「外面常带淡红色」双源 + P2 外粉晕——外被侧主账 + 瓣缘弱带；「常带」~70% 个体 hash 门；非全瓣翻色：乘性 tint 上限 ~0.33）
float zepBlushOn = step(0.30, fract(zepFh * 5.31)); // 「常带」个体门（~70%——志书频度词的工程谱）
float zepBlushAmt = ${fmt(ZEPH_BUD_BLUSH_STRENGTH)} * zepBlushOn * (0.55 + 0.45 * fract(zepFh * 8.913)); // 层强度（organ 组 budBlushStrength 单源 × 逐花变异谱）
float zepBlushFace = (1.0 - float(gl_FrontFacing)) * 0.85 + zepFRdl * zepFRdl * 0.25; // 外被侧主账 0.85（abaxial——蕾态/外被读向）+ 瓣缘弱带 0.25（开放态外缘读向）
vec3 zepFCol = ${v3(whiteLinear)} * (0.92 + 0.14 * zepVar); // 白主调 + 同花深浅双谱（微冷银白——B−R = +3）
zepFCol *= mix(vec3(1.0), ${blushTintV3}, zepBlushAmt * zepBlushFace); // 蕾外粉晕乘性色层（两锚派生 tint）
zepFCol = mix(zepFCol, ${v3(antherLinear)} * 1.05, zepAnth * 0.85); // 橙药点环（内藏 1/2 花心——High only 全形；白瓣 × 橙蕊对比 = 单花特写主读向）
diffuseColor.rgb = zepFCol;
`;

/** 花域色合成·Mid/Low 简版（双谱统计 + 白主调谱位 + **粉晕外被侧项保留**
 * 〔中距背面读向〕+ 盘级橙心——白花橙蕊远读对比的统计位；药点环/瓣缘带/
 * 短尖随档去〔族判例〕） */
const ZEPH_FLOWER_COLOR_SIMPLE = /* glsl */ `
vec3 zepFCol = ${v3(whiteLinear)} * (0.94 + 0.10 * zepVar); // 白主调远读（与 High 双谱底同锚）
float zepBlushOn = step(0.30, fract(zepFh * 5.31));
zepFCol *= mix(vec3(1.0), ${blushTintV3}, ${fmt(ZEPH_BUD_BLUSH_STRENGTH)} * zepBlushOn * (1.0 - float(gl_FrontFacing)) * 0.85); // 粉晕外被侧项保留（瓣缘带随档去）
zepFCol = mix(zepFCol, ${v3(antherLinear)}, zepAnth * 0.7); // 盘级橙心（远读白花橙蕊对比——近中距识别点统计位）
diffuseColor.rgb = zepFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight）。**fan 叶域
 *  0.26 肉质厚叶透**（值域链：camellia 0.18 厚革质 < nerium 0.185 < syringa
 *  0.192 < nandina 0.24 薄革 < **本例 0.26 肉质厚叶** < oph 0.28 < iris
 *  0.30 ＝ hem 0.30 草质带 < hosta 0.32 大薄叶——**fleshy 厚壁组织散射的
 *  厚叶微降档**：厚于草质薄叶、薄于革质——肉质多汁叶片的散射透射读向）
 *  + 亮绿透光色；葶系统卡 0.24 膜质草透（族同值）；花域 **0.18 白瓣微透**
 *  （hosta 0.16 蜡质白薄瓣 < 本例 0.18 非蜡质白瓣微透 < gardenia 0.20 蜡
 *  厚瓣——「Silvery white」无蜡质直句的中位档）+ 中性偏暖白透光色。 */
const ZEPH_TRANSLUCENCY_DEFAULT = /* glsl */ `
// zephyranthes:canopy —— 背光透射（域分档 v 路由：fan 叶域 0.26 肉质厚叶 / 葶系统卡 0.24 膜质草透 / 花域 0.18 白瓣微透）
#if NUM_DIR_LIGHTS > 0
  float zepBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float zepTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63); // 逐卡透光强度变奏（main 顶层声明：跨 include 域可见）
  if (vUv.y >= ${fmt(FLOWER_BASE)}) {
    outgoingLight += vec3(1.00, 0.97, 0.92) * directionalLights[0].color * pow(zepBackF, 3.0) * zepTransVar * zepCardAlpha * 0.18; // 花域白瓣微透（中性偏暖白透光色——silvery white 微透档）
  } else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
    outgoingLight += vec3(0.58, 0.86, 0.28) * directionalLights[0].color * pow(zepBackF, 3.0) * zepTransVar * zepCardAlpha * 0.24; // 葶系统卡膜质草透（总苞鞘——族同值）
  } else {
    outgoingLight += vec3(0.56, 0.88, 0.30) * directionalLights[0].color * pow(zepBackF, 3.0) * zepTransVar * zepCardAlpha * 0.26; // fan 叶域肉质厚叶透（亮绿透光色——厚壁组织散射微收 vs oph 0.28 薄草质）
  }
#endif
`;

/** foliage 版透射（fan 叶域 only——葶系统/花域分支不编译；canopy 单式取叶域 0.26——3c 转录源） */
const ZEPH_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// zephyranthes:canopy:foliage —— 背光透射（fan 叶域 only——foliage 卡零葶系统）
#if NUM_DIR_LIGHTS > 0
  float zepBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float zepTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63);
  outgoingLight += vec3(0.56, 0.88, 0.30) * directionalLights[0].color * pow(zepBackF, 3.0) * zepTransVar * zepCardAlpha * 0.26;
#endif
`;

// ── 花域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修强制消费——default canopy 专属）────

/**
 * alphatest_fragment 花域补偿替换块（A2C 分支域限定改写——**gardenia/iris/
 * hem/hosta 实现逐字复制〔域门常量改本资产花域 vBase 冻结值派生〕**，观花
 * 族公共修消费第十资产）：three r0.186 原式 `smoothstep(alphaTest,
 * alphaTest + fwidth(α), α)` 的窗以 0.5 为下阈、随 fwidth 上展——朵
 * @近帧物理亚像素时 quad 级 w = fwidth(α) ≈ 1-2 ⇒ 平区 α=1 覆盖率被压到
 * 0.16-0.26 = 天空幽灵（gardenia Step 2 读数同型——白瓣 × 透空 = 冷灰蓝
 * 幽灵，zephyranthes 白花同判直接适用）。补偿 = **对称窗 + 窗宽钳 1**（平
 * 区恒满覆盖 / 边缘恒半覆盖 = AA 判定中心 = 硬阈中心 = 影 pass 中心——
 * Color/Depth 裁切语义一致 / AA 带屏宽 ≤1px）。非花域（vUv.y < 花域起点
 * ——fan 叶/葶系统卡）保持 r0.186 原式逐位。fwidth 在顶层均匀控制流求值
 * （域路由 step 非 if）；`#else` 硬阈分支与原 chunk 逐句一致。注入方式 =
 * **applyTreeFadeDither 之后的第三层 hook 包装**（fade append-only 先行
 * 保留 include 行，本层随后替换——顺序结构性）。default 三档专属。缓存键
 * 追加 '+fat'。
 */
const ZEPH_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float zepFwRaw = fwidth(diffuseColor.a);
    float zepFwAA = min(zepFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + zepFwRaw, diffuseColor.a), // 非花域：r0.186 原式逐位（花域起点以下——叶/葶系统卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * zepFwAA, alphaTest + 0.5 * zepFwAA, diffuseColor.a), // 花域：对称窗（花域起点以上——平区恒满覆盖 + 边缘恒半覆盖）
      step(${fmt(FLOWER_BASE)}, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花域补偿缓存键后缀（014.10R 观花族公共修——program 内容变化即键变） */
const ZEPH_ALPHATEST_COMP_KEY = '+fat';

// ── 花域白端短波吸收（014.10R warm 层——herb 第二强制消费；default canopy 专属第四层 hook）────

/**
 * 白瓣短波吸收注入块（`<lights_fragment_end>` 行后 append——include 行保留；
 * **gardenia/hosta 结构逐字跨族移植，herb 族第二消费者**〔hosta 首例后——
 * 白花身份轴第二例的对位兑现〕）：reflectedLight.**indirectDiffuse（主账）
 * + indirectSpecular（镜面同罩——白瓣天空镜反不读冷蓝）** 施短波吸收/暖白
 * 环境响应 ramp **vec3(1.8, 0.7, 0.16)**（r 暖白补偿 / g 温和衰减 / b 强
 * 衰减——短波吸收随频率单调的物理序）。物理叙事 + 实测幅度依据见
 * gardenia 模块头【白瓣蜡质短波吸收】节（day 预设天空 IBL 蓝谱与直射近等
 * 强——白 albedo 对环境谱全谱吸收致冷白 b−r +38 ≈ 天空族远读混辨）。
 * **域限定**：白端罩 zepFWarmM ≡ 1.0（**开幅态零承诺全花位恒开——恒全罩**：
 * 无 bloomOpenCount 位〔裁定 3——单花持续 2-3 天无开合律〕；hosta
 * mix(0.45, 1.0, open) 蕾份额分罩的退化端）——叶域罩恒 0 零影响。
 * flowerWhite 0xf3f5f6 **B−R = +3 微冷银白基色**——修后暖端翻转预期（活体
 * 验证归 3c/Step 4：console + 像素）。**直射两项零触碰**。default 三档专属
 * （foliage 花域分支不编译 + 罩恒 0 零声明 = 程序零花域痕迹；深度材质纯色
 * 路零涉）。缓存键 '+warm'（default 三档 → +dither+fat+warm）。
 */
const ZEPH_FLOWER_WARM_ABSORB = /* glsl */ `
// zephyranthes 白瓣短波吸收（014.10R——herb 第二强制消费）——花域白端罩 zepFWarmM 上间接光（漫射主账 + 镜面同罩）短波衰减（day 天空 IBL 蓝谱的资产材质面暖白恢复；叶域罩恒 0 零影响；直射零触碰）
reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), zepFWarmM);
reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), zepFWarmM);
`;

/** 白瓣短波吸收缓存键后缀（014.10R——program 内容变化即键变） */
const ZEPH_WARM_ABSORB_KEY = '+warm';

// ── 葶管（实心组）配方主体（<map_fragment> 后注入）──────────────────────────────

/** 葶管域：平滑低纹理微变 ±4%（High/Mid 共用——**皮语言组不设**的材质侧
 *  落位：葶面即材质色〔葶无色直句 Inferred 工程档〕；无枝龄门控〔当季单轴
 *  无老化段——iris/hem/oph/hosta 同判第五例〕；零沟脊/零皮孔/零毛被〔光滑
 *  + 族内最细管径亚像素判例〕；Low 保留面的唯一采样） */
const ZEPH_SCAPE_TONE = /* glsl */ `
float zepTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(83.9, 27.1)); // 平滑低纹理微变 ±4%（葶面光滑——零皮孔零沟脊零毛被；偏移盐与先例去相关）
`;

/** High：合成（平滑微变 + 基部微暗——0.02-0.09m 近丛带 = 0.225m 锚等比〔oph
 *  同带同值〕低调弱档） */
const ZEPH_SCAPE_MUL = /* glsl */ `
vec3 zepScapeMul = vec3(0.96 + 0.08 * zepTone); // 平滑微变
zepScapeMul *= mix(vec3(1.0), vec3(0.90, 0.91, 0.90), (1.0 - smoothstep(0.02, 0.09, vTreePos.y)) * 0.35); // 基部微暗（0.02–0.09m 近丛带——0.225m 锚等比〔oph 同带同值〕，低调弱档）
diffuseColor.rgb *= zepScapeMul;
`;

/** Mid：合成（平滑微变——基部微暗随档去） */
const ZEPH_SCAPE_MUL_MID = /* glsl */ `
vec3 zepScapeMul = vec3(0.96 + 0.08 * zepTone);
diffuseColor.rgb *= zepScapeMul;
`;

/** Low：合成（色调均值化，零噪声采样） */
const ZEPH_SCAPE_MUL_LOW = /* glsl */ `
diffuseColor.rgb *= vec3(1.0); // 色调均值化（±4% 微变远距不可辨；葶绿单色 = 远距竖线剪影项）
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（三卡域 v 路由——fan terete 细线叶卡 ∥ 葶系统卡〔总苞单卡种：
 * 佛焰苞状管状鞘 + 顶 2 裂 + 褐红〕∥ 离生六瓣星状碟形花卡〔新式第十四式〕）。
 * preset 双路由（冻结接口）：缺省/'default'/未知 id = default **盛花身份卡**
 * （观花子域卡序反转跨族第十二例·herb 第四例——散布恒 default 即盛花〔秋花
 * 轴 8-10 月盛花单帧态承诺——无 bloomOpenCount 二态位〕；**三卡域全配方**）；
 * 'foliage' = 纯叶密丛毯态（**fan 叶域 only 配方——葶系统全链路由结构性关闭
 * 由几何保证，材质键控兜底**：v ≥ 3.0 分支全部不编译；**半常绿——foliage 卡
 * 全年有效**〔Zones 7-10 暖地常绿——vs hosta 落叶冬枯〕）。level 分档（缺省
 * 'high'）：Mid = 花域 SIMPLE + 去叶团/纵脉（**透射 High/Mid 保留**——逆光
 * 肉质厚叶中距读向）；Low = 花域 SIMPLE + 去透射，片元零噪声。**叶/总苞
 * SDF 单变体三档同体**（全缘 ⇒ 无 alpha 档差位——档差全在色层）。风动三档
 * 两卡同源不动（快颤三档经 uv.y 域阈值 3.0/7.0 卡种路由——fan 肉质细线叶
 * 摆幅下探档）。底参：default 基色 ZEPHYRANTHES_FLOWER_WHITE_COLOR 花白
 * （default 主读向白花身份——记账位，GLSL 域内绝对赋值）/ foliage
 * ZEPHYRANTHES_LEAF_CARD_COLOR 亮绿 / m 0 / r **0.43 肉质偏泽**（「肥厚」
 * fleshy 双源——oph 0.46 薄叶光滑与 hosta 0.40 glossy 之间的肉质档；花域
 * 0.50 / 总苞 0.54 经 roughnessmap 注入覆写）/ DoubleSide（卡面双面可见
 * ——terete 叶零两面差；花卡粉晕外被侧读向需双面）/ alphaTest 0.5 +
 * alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createZephyranthesCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: ZephyranthesMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? ZEPHYRANTHES_FLOWER_WHITE_COLOR : ZEPHYRANTHES_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.43, // 肉质偏泽（fleshy 双源——薄叶光滑 0.46 与 glossy 0.40 之间的肉质档）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const flowerAlpha = level === 'high' ? ZEPH_FLOWER_ALPHA : ZEPH_FLOWER_ALPHA_SIMPLE; // 离生六瓣星状场全形只在近景 High
  const flowerColor = level === 'high' ? ZEPH_FLOWER_COLOR : ZEPH_FLOWER_COLOR_SIMPLE; // 粉晕外被侧项 + 盘级橙心 Mid/Low 统计保留
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness·lights 消费——块外声明防作用域遮蔽）；
  // zepFWarmM 仅 default（014.10R warm 白端短波吸收罩——花域分支赋值 / lights_fragment_end 后消费；
  // foliage 无花域分支零消费零声明 = 程序零花域痕迹）
  const domainVars = isDefault
    ? 'float zepCardAlpha = 1.0; float zepClumpR = 0.5; float zepFWarmM = 0.0; // 透光 alpha / 叶团 / 白端短波吸收罩（014.10R——叶域恒 0）\n'
    : 'float zepCardAlpha = 1.0; float zepClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// zephyranthes:canopy —— 三卡域 v 路由（fan terete 细线叶卡 ∥ 葶系统卡〔总苞单卡种〕∥ 花卡——阈值 ${fmt(V_LEAF_SCAPE)}/${fmt(FLOWER_BASE)} 冻结 v 契约派生；盛花身份卡全链；卡种 uv 契约分立：叶/葶系统卡 u = 卡内空间坐标〔014.1 族规范〕/ 花卡 u = 卡心横向锚 s_c〔014.10R Step 2〕+ 方案 A 横向重建）
${domainVars}if (vUv.y >= ${fmt(FLOWER_BASE)}) {
${ZEPH_FLOWER_HEAD}${flowerColor}
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
${involucrumCardBody()}
} else {
${fanLeafBody(level)}
}`
    : /* glsl */ `
// zephyranthes:canopy:foliage —— fan 叶域 only（纯叶密丛毯态——葶系统全链结构性关闭由几何保证，v ≥ ${fmt(V_LEAF_SCAPE)} 分支不编译 = 材质键控兜底；fan 叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${fanLeafBody(level)}`;
  // 肉质糙度（叶域 High 含叶团 ±；**terete 两面糙度差 absence**——圆柱无正背两面，双侧同值）
  const leafRoughHigh = 'clamp(0.43 + (zepClumpR - 0.5) * 0.04, 0.05, 1.0)';
  const leafRoughSimple = '0.43';
  const leafRough = level === 'high' ? leafRoughHigh : leafRoughSimple;
  const roughness = isDefault
    ? `if (vUv.y >= ${fmt(FLOWER_BASE)}) {
  roughnessFactor = 0.50; // 白瓣微哑（非蜡质白瓣——hosta 0.52 蜡质微泽与薄瓣之间的中性档）
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
  roughnessFactor = 0.54; // 膜质总苞鞘（蕾鞘微哑端）
} else {
  roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 ± ' : ''}肉质偏泽 0.43（fleshy）
}`
    : `roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 ± ' : ''}肉质偏泽 0.43（foliage）`;
  const transl = isDefault ? ZEPH_TRANSLUCENCY_DEFAULT : ZEPH_TRANSLUCENCY_FOLIAGE;
  // 顶点/片元声明段预拼装（isDefault 分支——花域 varying/函数不进 foliage 程序：vCardNrm 零重建链 + 总苞/花域键控兜底）
  const vCardNrmDecl = isDefault ? 'varying vec3 vCardNrm; // 花域横向坐标重建用（原始 normal attribute——深度材质同名同值）\n' : '';
  const vCardNrmAssign = isDefault ? 'vCardNrm = normal;\n' : '';
  const flowerFuncs = isDefault ? `${ZEPH_INVOLUCRUM_SDF}\n${ZEPH_FLOWER_SITE}\n${flowerAlpha}` : '';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${ZEP_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽/花卡横向重建消费面（风前 position——图案不随风游走）
${vCardNrmDecl}`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${vCardNrmAssign}${ZEP_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${vCardNrmDecl}${FACILITY_GLSL_NOISE}
${ZEPH_LEAF_SDF}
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
    if (level !== 'low') { // Low 去透光（远距逆光透射不可辨）；High/Mid 注入（域分档透射）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${transl}
#include <opaque_fragment>`,
      );
    }
  };
  const presetKeySuffix = presetId === 'default' ? '' : `:${presetId}`;
  material.customProgramCacheKey = () => `zephyranthes:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // 014.10R 观花族公共修强制消费一：花域 A2C fwidth 距离侵蚀补偿（第三层
    // hook——fade append-only 先行保留 include 行，本层随后替换为
    // ZEPH_ALPHATEST_FLOWER_COMP；default 三档全注入〔Mid/Low 花域 SIMPLE 同
    // 0.03 坡宽同侵蚀——gardenia/iris/hem/hosta 同判〕）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // zephyranthes:canopy[:level][:preset]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        ZEPH_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${ZEPH_ALPHATEST_COMP_KEY}`;
    // 014.10R 观花族公共修强制消费二：白瓣短波吸收 warm 层（第四层 hook——
    // lights 注入 + 键 +warm；**herb 第二强制消费**〔hosta 首例后——白花身份
    // 轴第二例的对位兑现〕。default 三档全注入：Mid/Low 花域 SIMPLE 同一
    // 天空 IBL 蓝谱暴露——白端罩在 ZEPH_FLOWER_HEAD 层三档同式）
    const fatHook = material.onBeforeCompile;
    const fatKeyFn = material.customProgramCacheKey as () => string;
    const fatBaseKey = fatKeyFn.call(material); // zephyranthes:canopy[:level]+dither+fat
    material.onBeforeCompile = (shader, renderer) => {
      fatHook.call(material, shader, renderer); // 前层注入先行（各层锚点独立——append 无序依赖）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
${ZEPH_FLOWER_WARM_ABSORB}`,
      );
    };
    material.customProgramCacheKey = () => `${fatBaseKey}${ZEPH_WARM_ABSORB_KEY}`;
  }
  return material;
}

/**
 * 葶管材质（实心组）：**皮语言组不设的材质侧落位**（器官账目判定——草本无
 * 皮；葶面即材质色〔iris/hem/oph/hosta 同判第五例〕）。scape 绿 0x2f7a44
 * 光滑单色（葶无色直句〔FRPS/FOC〕草本绿葶 Inferred 工程档——**无枝龄门
 * 控**〔当季单轴无老化段语义，vs nerium 枝龄两段式差分〕）+ 平滑微变 ±4%
 * + 基部微暗（High 低调弱档 0.02-0.09m 带——0.225m 锚等比〔oph 同带同值〕）。
 * 零皮孔/沟脊/毛被（光滑 + **族内最细管径 Ø 0.8-1.7mm** 亚像素判例——
 * absence 测试锁）。level 分档（缺省 'high'）：Mid 去基部微暗；Low 色调均
 * 值化零噪声采样。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层天然
 * 不作用——**纤细中空膜质葶的弹性摆动由整丛缓摆 h² 顶权承载**〔近等高葶
 * 顶与叶顶同权〕）。**不随 preset（两卡同渲葶管——几何级分源归 3a；
 * foliage 几何下葶管组不存在 = 材质无害多余件）**；FrontSide 闭合实体
 * （无裁切无 alphaTest）。底参：scape 绿（记账位——GLSL 域内绝对赋色；
 * profile 单源）/ m 0 / r **0.55 光滑端**（光滑圆截面细管——iris/hem/oph/
 * hosta 0.55 同值带〔草茎 vs 木干的光泽差〕）。
 */
export function createZephyranthesScapeMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: ZEPHYRANTHES_SCAPE_COLOR, // 葶绿（记账位——GLSL 域内绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.55, // 光滑端（草茎光滑圆截面——族内最细管的微哑档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 微变域 = 葶管自身 uv（几何侧 unwrap）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const scapeBody = level === 'low'
    ? ZEPH_SCAPE_MUL_LOW // Low：零噪声采样（色调均值化）
    : level === 'mid'
      ? ZEPH_SCAPE_TONE + ZEPH_SCAPE_MUL_MID
      : ZEPH_SCAPE_TONE + ZEPH_SCAPE_MUL;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${ZEP_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${ZEP_WIND}`,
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
diffuseColor.rgb = ${v3(scapeLinear)}; // 葶绿基（绝对赋值——光滑单色；色锚单源）
${scapeBody}`,
    );
  };
  material.customProgramCacheKey = () => `zephyranthes:scape${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：zepDepthAlpha 四路域路由
 * （**v < 3.0 terete 叶 SDF〔fan 域〕/ [3.0, 6.0) 总苞 SDF〔葶系统卡〕/
 * [6.0, 7.0) 葶管实心 / v ≥ 7.0 花卡 SIMPLE alpha〔花域〕**——域 + rand
 * 双守卫，**花卡域 abs 判零**〔014.10R Step 2：花卡 rand = 卡心横向锚
 * s_c 为 signed 实数——负锚卡不误判实心〕）+ alphaTest 0.5。**深度片元
 * 不挂噪声库**——SDF 字符串零 facVnoise 引入（保护性约束）。花域横向坐标
 * 重建与表面同式同名（vTreePos = position〔depth 无风动〕/ vCardNrm =
 * 原始 normal——Color/Depth 裁切语义一致）。葶管守卫：rand ≡ 0 →
 * step(0.0001) mix 实心 + 域守卫（platanus 恒等 attribute 实心守卫先例）。
 * **不随 preset 分叉**（两卡共享深度链——foliage 几何下葶系统/花域分支 =
 * 无害死码；Runtime 跨卡共享一份，koe「深度色无关」先例同款）。风动位移
 * 不进 depth pass（静态影取舍，沿先例）；影 pass 侧向由 shadowMap 按主
 * 材质 DoubleSide 覆写为双面；alphaTest 由 shadowMap 按主材质
 * alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createZephyranthesCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（三卡域 + 葶管域路由）
  material.onBeforeCompile = (shader) => {
    // 深度 pass 无 uTime 桥接（风动不进 depth——静态影取舍，沿先例；shader.uniforms 零触碰）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 实心守卫双职（与表面同名同值——SDF 单一来源前提）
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
${ZEPH_LEAF_SDF}
${ZEPH_INVOLUCRUM_SDF}
${ZEPH_FLOWER_SITE}
${ZEPH_FLOWER_ALPHA_SIMPLE}
${ZEPH_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = zepDepthAlpha(vUv, vLeafRand); // 四路域路由：fan terete 叶 / 葶系统卡总苞 / 葶管实心 / 花 SIMPLE（abs 守卫——s_c signed；冻结 v 序派生——管前花后结构性锁定）`,
    );
  };
  material.customProgramCacheKey = () => `zephyranthes:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（scape / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [葶管, 冠卡] 归 asset 入口 build；命名沿 iris/hemerocallis/ophiopogon/hosta { scape; canopy; canopyDepth } 同构〔草本无 bark → scape〕） */
export interface ZephyranthesMaterialsBundle {
  scape: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildZephyranthesMaterials(level, preset) → { scape; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 iris/hemerocallis/ophiopogon/hosta 对应函数同构
 * （冻结接口）：canopy 随 preset 双路由（default/foliage——default = 盛花
 * 三卡域全配方 / foliage = fan 叶域 only 键控兜底；叶 SDF 与叶色跨 preset
 * 恒同）；scape 无 preset 参（葶管不随卡——两卡同渲葶管，几何级分源归 3a；
 * foliage 几何下葶管组不存在 = 材质无害多余件）；canopyDepth 不随 preset
 * 分叉（两卡共享深度链——foliage 几何下葶系统/花域分支 = 无害死码）。每次
 * 调用三件全部 new（D17 所有权随调用移交，禁止模块级共享对象——缓存
 * dispose 语义）；level 缺省 'high'。
 */
export function buildZephyranthesMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): ZephyranthesMaterialsBundle {
  return {
    scape: createZephyranthesScapeMaterial(level),
    canopy: createZephyranthesCanopyMaterial(level, preset),
    canopyDepth: createZephyranthesCanopyDepthMaterial(level),
  };
}
