/**
 * runtime/procedural/tree/hylotelephium/hylotelephiumMaterials —— 八宝
 * （园艺语境混称「八宝景天」；*Hylotelephium erythrostictum* (Miq.) H. Ohba，
 * 景天科 Crassulaceae **项目内新科**〔FRPS 34(1) = FOC Vol.8 = NC State =
 * iNat APG 四源一致〕，八宝属首例，asset_herb_hylotelephium）茎生叶长圆-
 * 卵状长圆肉质卡 / 茎顶平顶聚伞花点统计卡 / 茎管 / 冠卡影深度材质
 * （T015.6 Step 3b，**草本族第六成员材质实例·轻轨常轨第四例 + 八宝属首例
 * + 观花子域跨族第十三例·herb 第五例〔花型谱系新式第十五式——平顶聚伞
 * 密簇序统计卡·花点版首例〕+ 长圆肉质叶 SDF 族内第五位 + 冷粉花色轴族内
 * 首例·第六绿蓝绿蜡被端**）：**茎生体变体**（fan 缺位——体量主体 = 茎 +
 * 茎生叶；葶广义化承体下茎管 = 骨架本体〔scapeClosesAtAlt 例外行——两卡
 * 恒在〕）的三卡域材质：**长圆-卵状长圆形肉质叶 SDF**（族内叶形谱第五位
 * ——剑形 12.5-15 / 带状 26-36 / 细线 100-120 / 宽卵心形 1.2-2.0 后的
 * 长圆中带：峰位中位 + **基部渐狭 base attenuate**〔vs hosta 心形基内凹
 * 的基部二分〕+ **钝圆端近等宽高原带**〔vs hem 带状渐尖端〕+ **先端急尖-
 * 钝两可域 population 层**〔逐卡 hash 门〕+ 无柄全长〔sessile——零柄段，
 * vs hosta 柄叶两段〕+ **蓝绿-灰绿蜡被第六绿 0x7fa38d**〔族内首个 B 通道
 * 抬升叶绿端——R−B = −14 灰绿相〕+ **两面近同色 absence**〔肉质叶无正背
 * 两面色差直句——zeph terete 同判记档〕+ **缘疏锯齿判定 = 色层弱载波
 * High only**〔双源直证 + 叶宽 2-5.5cm 宽叶端的消费距离档——近景 1-1.5m
 * 齿 1-2mm ≈ 2-3px 弱可辨：色层位非 alpha 位〔影 pass 亚像素稳定 + 叶 SDF
 * 单变体三档同体保持——判定依据记档〕〕+ 零脉载波 absence〔志书面缺位
 * ——肉质叶脉序不显，工程不编造依据〕）+ **平顶聚伞花点统计卡 SDF**
 * （花型第十五式——**cos5θ 五瓣星形 z⁵ 正确链**〔star-shaped NC State +
 * 瓣 5 离生宽披针志书；z→z²→z⁴→z⁵：Re(z⁵) = Re(z⁴·z)——viburnum 修正
 * 参照链；禁 Re(z⁴) 半链〕+ **统计表达零承诺**〔花径 1cm @M3 ≈5px 亚像素
 * / @1m ≈30px 弱可辨——序级主读向；位点阵语义 014.10R 单朵锚定修不适用
 * ——零 Site 链零 s_c 零横向重建零 vCardNrm，oph 果统计卡同构〕+ **蕾-开
 * 双色梯度色层**〔budFraction 0.30 posHash 门：蕾微紫晕深 budTint 乘性
 * tint → 盛放冷粉近白 flowerPink——蕾深花浅照片端 Inferred；色层路由非
 * 几何二态〕+ **紫药点层**〔antherPurple 花心暗紫统计——strength 0.35；
 * 雄蕊 10 内藏不伸出的 5 峰弱环〕+ **冷粉白端短波吸收修适用**〔D30
 * 校准轮修正 Step 3b「不适用」预判——适用面广义化：弱染色近白端（白 +
 * 冷粉等低饱和 albedo）对 day IBL 蓝谱不免疫（@M3 活体实测花序带 r−g
 * −30~−42 翻冷侧＝gardenia 白花冷白缺陷粉端同构；iris/hem 饱和色免疫
 * 不迁移）——gardenia→hosta→zeph→本例冷粉第四消费者〔herb 第三·非白
 * 花首例〕；蕾/紫药色锚绕过 + 直射零触碰 + '+warm' 键；GLSL 记档〕）
 * + **茎管材质**（stem 0x6a9a64 粗壮肉质光滑绿茎——光滑无毛无棱；皮语言
 * 组不设沿族 + **茎管透射注入族内首例**〔茎生体变体——茎即体量的可见
 * 粗茎低透 0.20〕）+ 风动草本档（肉质厚叶高刚度 + 粗壮茎低柔度——整丛
 * 缓摆族内最低相对摆幅端续探；aSeed/aBend 契约字段零改动）。
 *
 * 【域路由组织（冻结 v 契约三域——阈值消费五处：深度三路 / 风动路由 /
 *   透射 / fat 域门 / canopy 分支）】**v 域卡组三域** = 茎生叶域
 *   [3.0, 5.95] ∥ 茎管域 [6.0, 6.97] ∥ 花点域 [7.0, 9.95]（fan 缺位——
 *   v ∈ [0, 3.0) 为零卡死区零采样；阈值 3.0/6.0/7.0 + span 2.95/0.97/2.95
 *   与 iris/hemerocallis/ophiopogon/hosta/zephyranthes 族先例逐位同构；
 *   tube = emitBarkDomainTube 皮域原生同址〔D49 #4 禁改写〕⇒ 花点域恒后置
 *   ——域序结构性锁定）。canopy 分支两路（v ≥ 7.0 花点 ∥ else 茎生叶）；
 *   深度三路（v < 6.0 叶 SDF / [6.0, 7.0) 茎管实心 / v ≥ 7.0 花点 SIMPLE）；
 *   风动路由 step(7.0)（茎生叶 ∥ 花点两档；茎管域 aBend ≡ 0 恒静）；透射
 *   域路由 7.0（canopy）+ 茎管独立注入（scape 材质）；fat 域门 step(7.0)
 *   （花点微卡 @M3 ≈5px——族内最强 A2C 侵蚀端，014.10R 补偿强制消费）。
 *
 * 【裁定 2 专属位——长圆肉质叶 SDF 第五位（实现裁定记档）】结构 =
 *   单叶平直包络（卡内 lv ∈ [0,1] 卡基 0 → 叶尖 1；1 卡 = 1 叶真比例
 *   ——体量主体层）+ 五差分位：
 *   ① **基部渐狭 base attenuate**（「基部渐狭」FRPS ＝ base attenuate FOC
 *      双源——基宽比 bwf 0.36-0.52 起弓 → 峰位满宽的弓升段；vs hosta 心形
 *      基内凹 notch〔负曲率缺口〕的基部二分——本例正曲率渐狭 + 无柄抱茎
 *      〔卡基直接贴茎〕；vs zeph/oph 基端满宽高原的肉质鞘基读向反向）；
 *   ② **峰位中位 pk 0.42-0.56**（长圆形对称读向——最宽处中部；vs hosta
 *      卵形峰前位 0.30-0.36 下 1/3 的宽卵差分）；
 *   ③ **钝圆端近等宽高原带**（「先端急尖，钝」+ oblong 近平行侧边——端带
 *      占比 ac 0.14-0.22 短段收窄，[pk, 1−ac] 恒满宽高原〔近等宽主体〕；
 *      vs hem 带状渐尖带 0.30-0.42 的长渐尖差分）；
 *   ④ **急尖-钝两可域 population 层**（志书双端无频度直句——逐卡 hash 门
 *      ~50% 对半工程谱记档：钝端 dome 指数 0.55-0.85〔zeph terete 圆润端
 *      同带〕∥ 急尖凸锥指数 1.45-1.95〔短凸加速收窄〕）；
 *   ⑤ **蓝绿-灰绿蜡被第六绿**（leaf 0x7fa38d——R−B = −14 B 抬升灰绿相 +
 *      G−R = 36 低饱和 + luma ≈150 中亮；hue 变奏两端钳绿轴**禁黄绿外推**
 *      〔暖端 R−B 上探 ≤ +2%——族内最黄尾已归 hosta/iris〕；蜡被微霜质感
 *      = hue 域内表达〔锚本身 B 抬升〕+ roughness **0.42 蜡被微泽弱档**
 *      〔hosta 0.40 glossy 与 zeph 0.43 肉质偏泽之间的低强度 gloss 变体
 *      ——「低强度 specular/gloss 变体或 hue 域内表达」弱档记档路径〕；
 *      白粉霜 bloom 独立色层不设〔两帧张力不承重沿 profile〕）。
 *   aspect 1.3-3.5 全谱带由 3a 卡幅域承载（SDF 归一域工作——族先例同判）；
 *   **零脉载波 absence**（志书无脉直句——肉质叶脉序不显；vs oph 3-7 直句
 *   /zeph 统计档，测试锁）；**两面近同色 absence**（零 gl_FrontFacing 叶面
 *   消费——全 canopy 域零正背面语义，测试锁）。
 *
 * 【裁定 5 专属位——花点统计卡第十五式（花点版序级统计卡首例；实现裁定
 *   记档归 flowering.md 族线）】**位点阵语义**（1 卡 = 1 花点统计位〔40 点/
 *   序 × 4 序——点簇层读向由 3a posHash 布点承载〕；014.10R 单朵卡心锚定
 *   修**整类不适用**——零 Site 函数/零 s_c 锚/零 4093.7 散列/零方案 A 横向
 *   重建/零 vCardNrm/零 W_MID 依赖〔卡内归一域工作——oph 果统计卡同构〕）：
 *   五特征 =
 *   ① **cos5θ 五瓣星形 z⁵ 正确链**（z→z²→z⁴→z⁵：z⁴ = (z²)²、Re(z⁵) =
 *      Re(z⁴·z) = z4.x·z.x − z4.y·z.y——素数幂链的两步平方式；**禁
 *      Re(z⁴) 半链**〔四瓣错形——viburnum 修正参照链同判〕；|z|⁵ =
 *      (r²)^2.5 显式界 clamp + 朵心 0 除守卫）+ 逐点旋转 hash；
 *   ② **星径 Rb 0.40-0.46 卡幅**（花径 1cm 真比例统计档——瓣尖物理达
 *      ≈ 花径半径 5mm ⇔ 3a 卡宽 = flowerPointSize + billboard 余量〔合并
 *      对账〕；@M3 ≈5px 亚像素零朵级承诺）+ **谷底 Kf 0.07-0.12 深谷**
 *      （「花瓣 5 离生」——瓣间近裂至心的星形读向）+ **宽披针 pow 0.75-
 *      1.15**（「宽披针形」瓣片——瓣尖达 = Rb 的渐尖瓣形〔apex acuminate
 *      志书直句入瓣形 pow，无独立短尖位〕）；
 *   ③ **蕾-开双色梯度色层**（budFraction 0.30 organ 单源 posHash 门〔3a
 *      逐卡 aLeafRand = posHash 派生非零——hash 源消费〕：蕾相卡乘性深端
 *      tint budTint/flowerPink 两锚派生 × budTintStrength 0.30 × 逐点变异
 *      ——非全序翻色；Mid/Low 保留〔蕾深花浅的序级统计远读身份〕）；
 *   ④ **紫药点层**（「花药紫色」双源——antherPurple 0x744a86 花心暗紫：
 *      High = pet³ 角锐化 5 峰弱环 r/Rb ∈ [0.16, 0.30]〔雄蕊 10 内藏不伸出
 *      种界判据①的 5 峰统计简化〕× strength 0.35；Mid/Low = 盘级中心暗点
 *      统计 r/Rb < 0.18）；
 *   ⑤ **冷粉白端短波吸收修适用**（D30 校准轮修正 Step 3b「不适用」预判
 *      ——适用面广义化：修宿主 = 弱染色近白端 albedo〔白 + 冷粉等低饱和〕
 *      对 day IBL 间接漫射蓝谱敏感；flowerPink 0xe9dce4 冷粉近白端 spread
 *      13 活体实测翻冷侧淡蓝紫白〔iris/hem 饱和色免疫不迁移——「染色免疫」
 *      预判被活体证伪〕；warm 层注入 + '+warm' 键——蕾相/紫药色锚绕过
 *      〔gardenia 色锚绕过法〕+ 直射零触碰，GLSL 记档 + 测试锚定）。
 *   **统计表达零承诺**：Mid/Low + 深度 = 盘级 SIMPLE（Rb·0.88 缓坡盘 +
 *   盘级紫心——影 pass 不吃朵级账族判例）；High 全形近景弱可辨识别点。
 *
 * 【茎管材质（葶广义化承体——皮语言组不设沿族第六例；器官账目判定：草本
 *   无皮）】stem 0x6a9a64 粗壮肉质光滑绿茎（「光滑无毛无棱」近缘参照 +
 *   照片——Stem Green NC State + P1/P3 绿茎；**无枝龄门控**〔当季单轴无
 *   老化段〕+ 零沟脊/零皮孔/零毛被〔光滑 + Ø 6-14mm cm 级粗茎的近景光滑
 *   端〕）+ 平滑微变 ±4%（High/Mid）+ 基部微暗（High——0.05-0.22m 近丛带
 *   ×0.90 低调弱档〔0.50m 锚等比——zeph 0.02-0.09/0.225 同比换算〕）+
 *   **茎管透射 0.20 低透**（**茎生体变体首例透射注入**：茎即体量的可见
 *   粗壮肉质茎——厚壁圆柱截面光程长于叶面 ⇒ 低透档 0.20 < 叶 0.22；先例
 *   葶管零透射〔花器承体细管亚像素〕的对位差分——uv 域变奏〔管组
 *   aLeafRand 恒 0 不用〕）+ roughness **0.50 肉质茎微泽**（粗壮肉质光滑
 *   茎的微光泽——vs 先例草茎 0.55〔肉质多汁茎面 vs 干草茎面的光泽差〕）。
 *   FrontSide 闭合实体。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤
 *   层天然不作用——**粗茎更刚：葶弹性摆动由整丛缓摆 h² 顶权承载**〔先例
 *   葶管 aBend 恒 0 沿承记档〕）。**不随 preset**（茎管 = 株型骨架——
 *   scapeClosesAtAlt 例外行：两卡恒在；foliage 恒消费〔族内首个 foliage
 *   恒消费葶管色键记档沿 profile〕）。
 *
 * 【透射三域——茎生体变体（值域链记档）】**茎生叶 0.22 肉质厚叶低透**
 *   （景天科 succulent 科级「肥厚肉质的茎叶」直证——族内叶片最厚端的
 *   低透档：camellia 0.18 厚革质 < nerium 0.185 < syringa 0.192 < nandina
 *   0.24 薄革 < **本例 0.22 景天科多肉厚壁**〔值序内插于 nandina 前后——
 *   机理差分记档：多肉厚壁散射 vs 薄革质〕< zeph 0.26 肉质厚叶〔石蒜科
 *   细叶肉质——本例科级多肉更厚再降〕< oph 0.28 < iris 0.30 ＝ hem 0.30
 *   < hosta 0.32 大薄叶；蓝绿透光色）∥ **茎管 0.20 低透**（厚壁圆柱长
 *   光程端 < 叶 0.22）∥ **花点 0.16 花瓣薄组织微透**（瓣 5-6mm 薄组织
 *   非蜡质冷粉——0.14-0.18 档中位：hosta 0.16 蜡质白薄瓣同值不同机理
 *   〔蜡质 vs 薄肉质〕、zeph 0.18 非蜡白瓣微透的低半档——「微透」主读向
 *   瓣缘微亮弱档；冷粉透光色）。
 *
 * 【风动两层——草本档·茎生体变体（aSeed/aBend 契约字段零改动）】整丛
 *   缓摆 ~1.7Hz / 顶梢 ~2.2cm（**体量中端 0.50m + 肉质厚叶高刚度 + 粗壮
 *   直立茎低柔度**：摆幅 **0.022**——绝对值随体量升〔vs zeph 0.011/0.225、
 *   iris 0.020/0.39、hosta 0.034/0.59〕而**相对摆幅 4.4%**〔0.022/0.50
 *   ——**族内最低端续探第一例**：zeph 4.9%〔肉质 fleshy 细叶〕→ 本例
 *   4.4%〔肉质厚叶 + 粗茎双刚度〕；oph 6.2% / iris 5.1% / hem 5.6% /
 *   hosta 5.8% 谱带下探〕；频率 **1.7**——体量中端轻质量与刚度平衡档
 *   〔hosta 1.55 中体量与 zeph 1.8 小体量刚度端之间〕）+ **整丛缓摆归属
 *   记档**（fan 空缺——整丛缓摆 = canopy/scape 共用 wind core 的 h² 顶权
 *   〔茎顶即包络顶 0.92-1.00×h：茎顶序冠 + 茎生叶上段最大摆幅、茎基近零
 *   ——粗壮茎低柔度语义〕；无独立 fan 缓摆层）+ 卡级快颤**两档域路由**
 *   （uv.y 阈值 7.0 = 冻结 v 契约派生）：**茎生叶卡 = 摆幅下探档 7-11
 *   rad/s × ≤6mm**（48 张肉质厚叶铰接摆——**幅值 ≤6mm〔zeph fan ≤8mm
 *   的厚叶再下探：宽厚肉质叶惯性大铰接摆幅收窄记档依据〕+ 频率带 7-11
 *   〔厚叶质量增大频带下移——iris 剑叶档同带，vs zeph 细叶 9-13〕；
 *   aBend 卡基 0 → 尖权重契约实值〔3a〕〕∥ **花点卡 = 微摆档 6-9 rad/s
 *   × ≤4mm**（序面小件随动——贴顶密簇点阵的低频微摆〔oph 苞·果归并档
 *   同带〕）；茎管域 aBend 恒 0 恒静。aSeed 个体相位，hash 常数
 *   107.317/59.831（与先例相位流去相关）。**树高锚 0.50m 同源**（×2.0
 *   ——profile slot-0 heightDomain [0.30, 0.40] 域中值直读〔茎高即整株
 *   高的直读端〕；3c 实测后偏差 >2% 归校准轮同步回调）。风动两档两卡
 *   同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【HYL_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位茎生叶卡 48 ⊂ 卡面 208 多数档常数转录）】
 *   ① 树高锚 0.50 m（倒数 2.0——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.022（相对摆幅 4.4% 族内最低端续探——双刚度语义）；③ 缓摆频率
 *   1.7 Hz 级；④ 整丛相位 hash 常数 107.317（偏移 4.1）；⑤ 快颤相位
 *   hash 常数 59.831（偏移 5.7）；⑥ 茎生叶卡幅值 0.006（≤6mm 摆幅下探
 *   档）；⑦ 花点卡幅值 0.004（≤4mm 序面微摆）；⑧ 频率带 茎生叶 7.0+4.0
 *   （7-11）/ 花点卡 6.0+3.0（6-9 rad/s）；⑨ 风标 (0.894, 0.447) + 下垂
 *   分量 0.15 + 法线扑 0.9；⑩ v 域路由阈值 7.0（茎生叶 ∥ 花点两档分界
 *   ——冻结 v 契约派生）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，scape/depth
 *   = level 各 3 键——全 12 键互异）】
 *   - canopy default：花域 High = cos5θ 五瓣星形全形（z⁵ 链 + 谷底 + 宽披
 *     形 pow + 5 峰紫药弱环 + 蕾-开 tint）/ Mid·Low 花域 SIMPLE（**盘级
 *     剪影 + 盘级紫心 + 蕾-开 tint 保留**——远读冷粉密簇 + 蕾深花浅统计
 *     身份主承载）；茎生叶域三档同体 SDF（**缘疏锯齿不进 alpha ⇒ 无
 *     alpha 档差位**——档差全在色层）+ 色层档差（High = 叶团 + 缘齿色层
 *     载波 / Mid·Low 去叶团/缘齿 / Low = 去透射片元零噪声）；'+fat'
 *     （014.10R 花点域对称阈补偿——@M3 ≈5px 族内最强侵蚀端）三档追加
 *     + '+warm'（D30 校准轮冷粉白端短波吸收——弱染色近白端第三例适用，
 *     蕾/紫药色锚绕过）追加——default 三档 × '+dither+fat+warm'。
 *   - canopy foliage：茎生叶域三档与 default 逐字同源（叶色两卡同源冻结）；
 *     花点域分支不编译（键控兜底——结构性关闭由几何保证〔花点卡候选足额
 *     生成后不进 buffer，rng 恒等不破〕）；**茎管 = scape 材质恒在**
 *     （scapeClosesAtAlt 例外行——材质侧无管关闭面）。
 *   - scape：High = 平滑微变 + 基部微暗 + 透射 0.20；Mid = 平滑微变 +
 *     透射；Low = 色调均值化零噪声采样 + 去透射。
 *   - depth：长圆叶 SDF + 花点 SIMPLE 两函数三档同体 + 茎管实心（不随
 *     preset 分叉——两卡共享深度链，foliage 几何下花点域分支 = 无害死码，
 *     koe「深度色无关」先例同款）。
 *   - customProgramCacheKey：'hylotelephium:canopy'[:level][:preset]
 *     （default 三档 × '+dither+fat+warm' / foliage 三键 × '+dither'）+
 *     'hylotelephium:scape'[:level]+dither + depth 3 键裸 = 12 键全异。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 长圆 SDF
 *     （smoothstep×1 + pow×2 + min ≈ 4×）+ 色合成（变奏/shade/缘齿 ≈
 *     2.5×）+ 叶团 1× vnoise 3× ≈ **9.5×**（zeph 叶路径 8× 同量级微升
 *     ——min 双侧拼接 +0.5×）；花点路径 = z⁵ 链（z²/z⁴ 复乘 ≈ 7 mul +
 *     pow(r², 2.5) ≈ 3×）+ 瓣形 pow×2 + 色层（蕾-开/紫药 ≈ 1.5×）+ warm
 *     修（D30 校准轮——lights 段 2× mix 纯 ALU ≈ +1×）≈ **7.5×** → 取
 *     **9.5×**（叶路径仍最重——max 不变）；Mid ≈ 5× / Low ≈ 3×；
 *   - scape High/Mid 片元 = 1× vnoise + ALU ≈ **4.5×**（透射注入纯 ALU
 *     +0） / Low ≈ 1×；
 *   - 深度片元 = 长圆叶 SDF + 花点盘级 纯 ALU ≈ **3.5×**（SIMPLE 无 z⁵
 *     链——影 pass 不吃朵级账族判例），**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（z⁵ 复数幂链免角向 + 缘齿直出载波 + |s| 对称）。
 *
 * 【镜像偏离记档（vs zephyranthes/ophiopogon/hosta 复制源——简报明示项，
 *   非契约破例）】
 *   ① vs zephyranthes（最近成员——肉质叶谱位对位）：**长圆宽叶 vs terete
 *      细线**（第五叶形语言位：峰位中位弓升 + 基渐狭 + 端带两可域 vs 高原
 *      + dome 单态；aspect 1.3-3.5 vs 60-100）；**缘疏锯齿色层弱载波 vs
 *      全缘 absence**（消费距离档差分判定：叶宽 2-5.5cm 宽叶端近景齿
 *      2-3px 弱可辨 vs 细线端亚像素——双源承重进色层 High only 不进
 *      alpha）；**蓝绿蜡被第六绿 vs 亮绿第五绿**（hue 暖端 (1.01, 1.01,
 *      0.99) R−B ≤ +2% 收窄 vs zeph (1.02, 1.01, 0.98)——B 抬升灰绿域
 *      禁黄绿外推更严）；**花点统计卡 vs 单朵 Site 卡**（第十五式位点阵
 *      vs 第十四式朵级锚定——零 Site 链/零重建/零 vCardNrm vs 三公共修
 *      Site 链；fat 补偿两者同消费〔域门 7.0 同构〕；**warm 修 D30 校准轮
 *      适用 vs 交付即适用**〔冷粉弱染色近白端活体证伪后修 vs 白花交付即修
 *      ——罩形态差分：zeph 恒全罩 1.0 vs 本例蕾/紫药色锚绕过混合罩〕）。
 *   ② vs ophiopogon（统计卡基座）：**花点版统计卡首例**（cos5θ z⁵ 星形
 *      + 蕾-开色层 + 紫药点层 vs 球形盘 + 光泽层——观花 vs 观果的统计卡
 *      差分）；位点阵语义/卡内坐标/亚像素零承诺/深度盘级语言逐字承接；
 *      **fat 补偿消费 vs absence**（观花族公共修——花点 @M3 ≈5px 比果
 *      @M3 更侵蚀）。
 *   ③ vs hosta（宽叶近邻）：**基渐狭 vs 心形内凹**（基部二分——正曲率
 *      弓升 vs 负曲率 notch + 柄条回填；min 双侧拼接结构承接）；**无柄
 *      全长 vs 柄叶两段**（sessile 双源——零柄段域）；**长圆中带峰位 vs
 *      卵形峰前位**（pk 0.42-0.56 vs 0.30-0.36）。
 *   ④ 茎生体变体：**透射三域含茎管**（scape 材质透射注入族内首例——
 *      茎即体量的可见粗茎；先例葶管零透射）；**fan 空缺风动**（整丛缓摆
 *      归属 canopy/scape 共用 wind core h² 顶权——无 fan 缓摆层；快颤
 *      两档 vs 三档〔无总苞卡档〕）。
 *
 * 【契约缺口候选（归 015 族级收口；本文件零公共抽象扩展）】
 *   ① aspect 1.3-3.5 全谱带由 3a 卡幅域承载（SDF 侧零逐卡 aspect 通道，
 *      族先例同判）；
 *   ② 急尖-钝两可域频度无直句——对半工程谱记档（族门横向复核候选）；
 *   ③ 缘疏锯齿判定 = 色层 High only 弱载波（双源 + 宽叶端消费距离档
 *      依据记档——族门横向复核候选）；
 *   ④ 花点卡宽单源 = 3a 几何导出（flowerPointSize + billboard 余量——
 *      材质零消费面〔卡内归一域〕，合并对账确认星径 ⇔ 物理花径半径换算）；
 *   ⑤ 'Autumn Joy'/'Herbstfreude' 品种谱 + 近缘紫红端（spectabile/
 *      telephium）域外归族门变体线（iris f. alba 判例链第七例——「八宝
 *      景天/景天」混称域防混入）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——**hylotelephiumGeometry 已
 *   并行落地 2026-10-26 12:54，3b 侧逐位核对当日收口——族常例 DAG = 几何
 *   单源 import〔中断期本地冻结值与 3a 交付值逐位一致零回调，方向翻转
 *   收口为族常例〕**）】
 *   ① **HYLOTELEPHIUM_CARD_V_DOMAINS〔已对账 ✓〕**：3a 三域 = caulineLeaf
 *      [3.0, 5.95] ∥ tube [6.0, 6.97] ∥ flower [7.0, 9.95]——与派遣简报
 *      冻结约定（阈值 3.0/6.0/7.0 + 族先例 span 2.95/0.97/2.95）**逐位
 *      一致零回调**；本文件 import 单源消费（族 DAG 方向 = 几何单源），
 *      测试锁 re-export 恒等；字段名从 3a（flower）；
 *   ② **HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID = 0.012〔已对账——零 GLSL
 *      消费面记档〕**：3a = flowerPointSize 0.010 + billboard 余量 0.002
 *      （方卡 0.012 × 0.012——瓣尖物理达 4.8-5.5mm ⊂ 花径半径 5mm ✓）；
 *      本 SDF 全卡内归一域工作**零物理宽消费**（oph 果卡零消费同构）——
 *      本文件 re-export 单源 + 测试锁物理涌现换算对账；
 *   ③ **卡 uv 契约〔已对账 ✓〕**：全卡种 u = 卡内横向空间坐标 [0,1]（3a
 *      emitCardSpatial uPhase=false 全卡种——统计卡位点阵零 s_c 锚，与本侧
 *      「零方案 A 重建」设计逐位对齐）；茎生叶卡 aBend 卡基 0 → 尖权重
 *      （hw 家族公式——3a hwOf 同式）✓；茎管组 aLeafRand/aBend 恒 0 ✓；
 *      **花点卡 aLeafRand = posHash ∈ [0,1) raw 值**（蕾-开人口门 = raw
 *      rand < budFraction 直读——3a budPointCards 人口账同式对账 ✓）；
 *   ④ **茎管保留例外行〔已对账 ✓〕**：foliage 几何管组恒在（3a stats
 *      tubeTriangles 两卡恒 200——scapeClosesAtAlt 例外行）⇒ scape 材质
 *      两卡恒渲（foliage 恒消费——族内首个 foliage 恒消费葶管色键）；
 *   ⑤ **树高锚 0.50m**：profile slot-0 heightDomain 域中值直读（锚同步
 *      轮——3c 实测偏差 >2% 归校准轮同步回调〔回调位 = HYL_WIND
 *      position.y 行 + HYL_CANOPY_SHADE 丛冠基行〕）。
 *
 * uTime 接线（业界标准模式，沿先例）：材质级 material.uniforms.uTime
 *   （TimeUniformService 的扫描面）与 onBeforeCompile 里 shader.uniforms.uTime 挂同一对象
 *   引用——服务写一次，程序 uniform 即时生效，不触发重编译。
 *
 * 边界：工厂每次调用 new 全部材质（D17 所有权随调用移交，禁止模块级共享对象）；
 *   零贴图/零 DataTexture（D13）；GLSL float 字面量全带小数点；aSeed=0（DEV 普通
 *   Mesh 无该属性，WebGL 缺省属性值 0）路径相位退化为正常数——hash 无除法无
 *   NaN；多参 max 一律嵌套双参 max(a, max(b, c))（GLSL ES 无三参重载——hem 3b
 *   编译失败教训锁；本文件 max/min 全双参）；与先例的通用段（风动公式等）为
 *   复制改造非 import（资产私有，跨资产不耦合——organization.md 边界）；canopy
 *   冠色行（CROWN 双行——3c 接线 default=冷粉序冠混相 crownBlossom / foliage=
 *   灰绿茎叶丛 crownFoliage）与 meta swatch（3a）消费 HYLOTELEPHIUM_PRESET_
 *   COLOR_ANCHORS（多处同源锚点，合并对账用）；树高锚直读 profile slot-0
 *   heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import {
  HYLOTELEPHIUM_CARD_V_DOMAINS,
  HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID,
} from './hylotelephiumGeometry'; // 冻结接口（3a 已并行落地 2026-10-26 12:54——import 单源消费，合并对账见模块尾记档①②〔已收口〕）
import {
  HYLOTELEPHIUM_INFLORESCENCE_PARAMS,
  HYLOTELEPHIUM_PRESET_COLOR_ANCHORS,
  HYLOTELEPHIUM_SLOT0_PROFILE,
} from './hylotelephiumShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`hylotelephium 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口落点（3a hylotelephiumGeometry **已并行落地**——族常例 DAG =
//    几何单源 import 消费〔iris/hem/oph/hosta/zeph 同构〕；合并对账记档
//    ①②③ 见模块尾〔2026-10-26 收口——值逐位一致零回调〕〕──────────────────

/** 三域卡组 v 域分配（茎生叶卡 ∥ 茎管 ∥ 花点统计卡——fan 缺位三域构型）。
 * **3a 几何冻结导出再导出**（测试锁 re-export 恒等——族 DAG 单源）；字段名
 * = 3a 冻结命名：caulineLeaf / tube / flower。 */
export { HYLOTELEPHIUM_CARD_V_DOMAINS };
export type { HylotelephiumCardVDomains } from './hylotelephiumGeometry';

/**
 * 花点卡宽米制（3a 冻结导出再导出 = flowerPointSize 0.010 + billboard 余量
 * 0.002 = **0.012** 方卡——族 FLOWER/FRUIT_CARD_W_MID 同型 DAG）。**本 SDF
 * 零 GLSL 消费面记档**（全卡内归一域工作——星径 Rb 0.40-0.46 卡幅 ⇔ 瓣尖
 * 物理达 4.8-5.5mm ≈ 花径半径 5mm 的换算面；oph 果卡零消费同构——测试锁
 * re-export 恒等 + 物理涌现换算对账）。
 */
export { HYLOTELEPHIUM_FLOWER_POINT_CARD_W_MID };

/** 茎生叶域基位（lv 归一基——冻结值派生） */
const LEAF_CARD_BASE = HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vBase;
/** 茎生叶域跨度（lv 归一分母） */
const LEAF_CARD_SPAN = HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vTip - HYLOTELEPHIUM_CARD_V_DOMAINS.caulineLeaf.vBase;
/** 茎管域起点（深度实心分支——冻结值派生） */
const TUBE_BASE = HYLOTELEPHIUM_CARD_V_DOMAINS.tube.vBase;
/** 花点域起点（canopy 花分支 / 深度花分支 / 风动花档路由 / 透射花域 / fat·域门——冻结值派生） */
const FLOWER_BASE = HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vBase;
/** 花点域跨度（tv 归一分母） */
const FLOWER_SPAN = HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vTip - HYLOTELEPHIUM_CARD_V_DOMAINS.flower.vBase;

/**
 * 树高锚（风动摆幅归一 / 丛内自遮蔽参考）：profile slot-0 heightDomain 域
 * 中值 **0.50m** 同源直读（[0.30, 0.40] → 0.30 + 0.20 = 0.50——茎高即
 * 整株高的直读端；草本锚同步；锚同步轮直读涌现值无独立锚值；3c 实测后
 * 偏差 >2% 归校准轮同步回调）。
 */
const HYLOTELEPHIUM_TREE_HEIGHT = HYLOTELEPHIUM_SLOT0_PROFILE.heightDomain[0] + HYLOTELEPHIUM_SLOT0_PROFILE.heightDomain[1] / 2;

// ── organ 参数单源派生（HYLOTELEPHIUM_INFLORESCENCE_PARAMS 三消费位——蕾-开
//    人口门 / 蕾色层强度 / 紫药层强度全部经 profile 器官组派生注入，零本地
//    魔法数）──────────────────────────────────────────────────────────────

/** 蕾期人口比（organ 组 budFraction 0.30 单源直读——蕾-开 posHash 门的色层
 * 路由阈值；**导出供测试单源消费**〔派生式对账 import 锁〕） */
export const HYLOTELEPHIUM_BUD_FRACTION = HYLOTELEPHIUM_INFLORESCENCE_PARAMS.budFraction;
/** 蕾色层强度（organ 组 budTintStrength 0.30 单源直读——蕾相乘性 tint 量） */
export const HYLOTELEPHIUM_BUD_TINT_STRENGTH = HYLOTELEPHIUM_INFLORESCENCE_PARAMS.budTintStrength;
/** 紫药点层强度（organ 组 antherPurpleStrength 0.35 单源直读——花心暗紫混合量） */
export const HYLOTELEPHIUM_ANTHER_PURPLE_STRENGTH = HYLOTELEPHIUM_INFLORESCENCE_PARAMS.antherPurpleStrength;

/**
 * 紫药点环径向域（**内藏位工程域**：雄蕊 10 与花瓣同长或稍短不伸出〔种界
 * 判据①——志书双源〕⇒ 药环内藏于瓣基半长内的统计简化带 r/Rb ∈ [0.16,
 * 0.30]；无 stamenLengthRatio 型 organ 位——工程域记档，族门横向复核
 * 候选）。
 */
export const HYLOTELEPHIUM_ANTHER_RING_OUT = 0.3;
export const HYLOTELEPHIUM_ANTHER_RING_IN = 0.16;

// ── 色锚单源（冻结接口——HYLOTELEPHIUM_PRESET_COLOR_ANCHORS 单源 import 消费，
//    禁手写十六进制禁双写；DAG 上游 = hylotelephiumShapeProfile 冻结表——7 键中
//    五键材质侧消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零消费〕）──

export { HYLOTELEPHIUM_PRESET_COLOR_ANCHORS };
export type { HylotelephiumPresetColorAnchors } from './hylotelephiumShapeProfile';

/** 茎生叶卡基色：蓝绿-灰绿蜡被 #7fa38d（leaf——default/foliage 两卡同源；志书本种无叶色直句〔缺位〕→ P3 蓝绿 + P4 微蜡照片端 Inferred 弱档 + 属级 gray-green NC State 域支持；(127,163,141)——**R−B = −14 族内首个 B 通道抬升叶绿端·第六绿** + G−R = 36 低饱和灰绿 + luma ≈150 中亮；五先例六重互异逐位见 profile 色锚表；蜡被微霜 = 本锚 hue 域内表达 + roughness 0.42 微泽弱档） */
export const HYLOTELEPHIUM_LEAF_CARD_COLOR = HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.leaf;
/** 茎管基色：粗壮肉质绿茎 #6a9a64（stem——**葶广义化承体的茎管材质色单源键**；Stem Green NC State 近缘参照 [9] + P1/P3 绿茎照片；(106,154,100)——R−B = +6 中性鲜绿 + G−R = 48：**vs leaf −14 灰绿蜡被的器官对比**〔光滑鲜绿茎 vs 蜡被灰绿叶〕；管面两卡恒在〔scapeClosesAtAlt 例外行〕⇒ foliage 恒消费——族内首个 foliage 恒消费葶管色键） */
export const HYLOTELEPHIUM_STEM_COLOR = HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.stem;
/** 冷粉花点主锚 #e9dce4（flowerPink——**花色主锚 = 冷粉花色轴族内首例第六位**：「花瓣5，白色或粉红色」FRPS ＝ "Petals dense white or pink" FOC + 照片端冷淡粉近白带微紫晕〔P3 双问 + D38 终审双问三问一致——lavender-white 冷端非暖粉非紫红〕；(233,220,228)——R−G = +13 ∧ B−G = +8 双高〔净粉轴信号窗候选第五型的读向锚——口径归 3c/4〕+ luma ≈224 近白端；**冷粉白端短波吸收修适用**〔D30 校准轮——弱染色近白端（白 + 冷粉等低饱和 albedo）适用面：spread 13 对 day IBL 蓝谱不免疫活体实证（花序带 r−g −30~−42 翻冷），gardenia→hosta→zeph 后第四消费者〕；default 花点卡主体色〔蕾-开色层路由的盛放相端〕） */
export const HYLOTELEPHIUM_FLOWER_PINK_COLOR = HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.flowerPink;
/** 蕾微紫晕色层 #caa2b8（budTint——蕾深花浅双色梯度的深端层色键：蕾期-初开色深于盛放色〔微紫/灰粉晕蕾 → 盛放冷粉近白——P3/P4 照片端 Inferred〕；(202,162,184)——R−G = +40 / **B−G = +22 紫晕结构**；层位语义非全序翻色〔budTintStrength 配对 + budFraction 人口——蕾相点位的乘性色层路由〕） */
export const HYLOTELEPHIUM_BUD_TINT_COLOR = HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.budTint;
/** 紫药点层 #744a86（antherPurple——「雄蕊10……花药紫色」FRPS ＝ "anthers purple" FOC **双源直证**；(116,74,134)——**B−G = +60 紫端主导**：冷粉近白序面上的花心暗紫统计点〔近景序识别点 Spec §7〕；雄蕊 10 内藏不伸出〔种界判据①〕的药点环位简化；antherPurpleStrength 配对） */
export const HYLOTELEPHIUM_ANTHER_PURPLE_COLOR = HYLOTELEPHIUM_PRESET_COLOR_ANCHORS.antherPurple;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a 卡内容路由〕——本类型 = 材质侧路由面） */
export type HylotelephiumMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(HYLOTELEPHIUM_LEAF_CARD_COLOR);
const stemLinear = new THREE.Color(HYLOTELEPHIUM_STEM_COLOR);
const flowerPinkLinear = new THREE.Color(HYLOTELEPHIUM_FLOWER_PINK_COLOR);
const budTintLinear = new THREE.Color(HYLOTELEPHIUM_BUD_TINT_COLOR);
const antherPurpleLinear = new THREE.Color(HYLOTELEPHIUM_ANTHER_PURPLE_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

/**
 * 蕾相乘性 tint（线性域 budTint/flowerPink 逐通道比——**两锚派生零新 hex**；
 * 蕾深花浅：budTint 三通道均低于 flowerPink ⇒ 乘子全 < 1 的深端收暗方向
 * 〔非增亮非翻色——蕾相卡保持冷粉明度序〕）。**导出供测试单源消费**。
 */
export const HYLOTELEPHIUM_BUD_TINT_MULTIPLIER: readonly [number, number, number] = [
  budTintLinear.r / Math.max(flowerPinkLinear.r, 1e-4),
  budTintLinear.g / Math.max(flowerPinkLinear.g, 1e-4),
  budTintLinear.b / Math.max(flowerPinkLinear.b, 1e-4),
];
const budTintMulV3 = `vec3(${fmt(HYLOTELEPHIUM_BUD_TINT_MULTIPLIER[0])}, ${fmt(HYLOTELEPHIUM_BUD_TINT_MULTIPLIER[1])}, ${fmt(HYLOTELEPHIUM_BUD_TINT_MULTIPLIER[2])})`;

// ── 风动 GLSL（canopy/scape 共用：同公式同相位同常数——管卡同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆双刚度最低相对摆幅端档（aSeed 个体相位）+ 卡级
 * 快颤**两档域路由**（uv.y 阈值 7.0 = 冻结 v 契约派生——fan 空缺无总苞
 * 卡档）：茎生叶肉质厚叶卡**摆幅下探档**（7-11 rad/s × ≤6mm——zeph fan
 * ≤8mm 的厚叶再下探 + aBend 卡基 0 → 尖权重契约实值〔3a〕）/ 花点统计卡
 * **微摆**（序面小件随动 6-9 rad/s × ≤4mm——oph 苞·果归并档同带）。茎管
 * 域 aBend ≡ 0 恒静（**粗茎更刚记档——先例葶管 aBend 恒 0 沿承**：粗壮
 * 茎弹性摆动由整丛缓摆 h² 顶权承载〔茎顶即包络顶 0.92-1.00×h 与序冠
 * 同权〕）。**整丛缓摆归属记档**：fan 空缺下整丛缓摆 = 本 wind core 的
 * h² 顶权（茎顶序冠 + 茎生叶上段最大摆幅、茎基近零——无独立 fan 缓摆
 * 层）。公式方法沿先例验收配方；数值记档：hash 常数 107.317/59.831
 * （与先例相位流去相关）+ 树高锚 **0.50m 同源**（×2.0——profile slot-0
 * heightDomain 域中值直读）。
 */
const HYL_WIND = /* glsl */ `
// hylotelephium wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float hyWindPhase = fract(sin(aSeed * 107.317 + 4.1) * 43758.5453);
float hyWindH = clamp(position.y * ${fmt(1 / HYLOTELEPHIUM_TREE_HEIGHT)}, 0.0, 1.0); // /0.5m 同源锚（profile slot-0 heightDomain [0.30, 0.40] 域中值 0.50 直读——茎高即整株高直读端；3c 实测偏差 >2% 归校准轮）
float hySway = hyWindH * hyWindH * 0.022 * sin(uTime * 1.7 + hyWindPhase * 6.28318 + hyWindH * 1.7); // 摆幅 0.022 双刚度最低相对摆幅端档（相对摆幅 4.4%〔0.022/0.50——族内最低端续探第一例：zeph 4.9% 肉质细叶 → 本例 4.4% 肉质厚叶 + 粗茎双刚度；oph 6.2% / iris 5.1% / hem 5.6% / hosta 5.8%〕）/ 频率 1.7（体量中端 0.50m 轻质量与刚度平衡档——hosta 1.55 与 zeph 1.8 之间）；粗壮茎弹性摆动由本层 h² 顶权承载（茎顶序冠与茎生叶上段同权）
// 卡级快颤两档（域路由 uv.y 阈值 7.0 = 冻结 v 契约派生；茎管域 aBend ≡ 0 恒静——粗茎更刚记档）：茎生叶肉质厚叶摆幅下探档（7–11 rad/s × ≤6mm——zeph ≤8mm 的厚叶再下探〔宽厚肉质叶惯性大〕+ aBend 卡基 0 → 尖权重契约实值）/ 花点统计卡微摆（序面小件随动 6–9 × ≤4mm）
float hyIsFlower = step(${fmt(FLOWER_BASE)}, uv.y);
float hyFlutterPhase = fract(sin((aSeed + aLeafRand) * 59.831 + 5.7) * 43758.5453);
float hyFlutterAmp = mix(0.006, 0.004, hyIsFlower); // 摆幅下探 ≤6mm（茎生叶肉质厚叶卡）/ 微摆 ≤4mm（花点统计卡）
float hyFlutterW = mix(7.0 + 4.0 * hyFlutterPhase, 6.0 + 3.0 * hyFlutterPhase, hyIsFlower); // 7–11 / 6–9 rad/s 两档
float hyFlutter = aBend * hyFlutterAmp * sin(uTime * hyFlutterW + hyFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (hySway + hyFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(hySway) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * hyFlutter * 0.9; // 卡面沿法线微扑（茎管 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/scape 共用同一常量——茎管组 aLeafRand/aBend 恒 0 契约） */
const HYL_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 长圆-卵状长圆形肉质叶 SDF（茎生叶卡专用——表面材质与深度材质共用，单一来源禁复制粘贴）──────

/**
 * 八宝茎生叶覆盖率·全缘版（茎生叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u−0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）**；v = 域
 * 原始坐标 [caulineLeaf 域] 归一 lv ∈ [0,1] 卡基 0 → 叶尖 1：1 卡 = 1 叶
 * 真比例〔茎生叶 = 体量主体层〕；逐卡 hash 源 = **aLeafRand**）：**长圆-
 * 卵状长圆形肉质包络**（族内叶形谱第五位）= 基部渐狭弓升（base
 * attenuate——基宽比 bwf 0.36-0.52 起弓 → 峰位满宽；无柄抱茎〔卡基直接
 * 贴茎——sessile 双源零柄段〕）+ 峰位中位 pk 0.42-0.56（长圆对称读向）
 * + **钝圆端近等宽高原带**（端带占比 ac 0.14-0.22 短段——[pk, 1−ac] 恒
 * 满宽高原〔近等宽主体，vs hem 长渐尖带〕）+ **急尖-钝两可域个体门**
 * （~50% 对半工程谱——志书双端无频度直句记档：钝 dome 指数 0.55-0.85 ∥
 * 急尖凸锥 1.45-1.95）——半宽 = hw·min(基侧弓升, 端带锥)。**缘疏锯齿
 * 判定 = 色层弱载波 High only 不进 alpha**（双源直证 + 宽叶端消费距离档
 * ——近景齿 2-3px 弱可辨；alpha 保持单变体三档同体 + 影 pass 亚像素稳定
 * ——判定依据记档模块头裁定 2 位）；**零脉载波 absence**（志书面缺位——
 * 肉质叶脉序不显，工程不编造依据）；**两面近同色 absence**（零
 * gl_FrontFacing——全 canopy 域零正背面语义）。**零 facVnoise 引用是
 * 深度材质不挂噪声库的前提**；返回近似符号距离的覆盖率坡（edge/0.022
 * ——大卡 AA 口径，族同值）。out 参三通道无条件覆写（X4000 口径）。
 */
const HYL_LEAF_SDF = /* glsl */ `
float hyLeafAlpha(vec2 hyUv, float hyR, out float hyLw, out float hyLv, out float hyLh) {
  hyLw = 0.0; hyLv = 0.5; hyLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float hyS = hyUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中）
  float hyLn = (hyUv.y - ${fmt(LEAF_CARD_BASE)}) * ${fmt(1 / LEAF_CARD_SPAN)}; // 茎生叶域归一（caulineLeaf [3.0, 5.95] → lv 卡基 0 → 叶尖 1）
  float hyLvN = clamp(hyLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：最宽半幅 0.44–0.49（真比例满幅——真叶宽 2–5.5cm 直配卡宽）+ 峰位 0.42–0.56（中位——长圆对称）+ 基宽比 0.36–0.52（渐狭抱茎）+ 端带占比 0.14–0.22（短端带——近等宽主体）+ 端形两可域个体门
  float hyH1 = fract(hyR * 7.61);
  float hyHwm = 0.44 + 0.05 * fract(hyH1 * 4.13);
  float hyPk = 0.42 + 0.14 * fract(hyH1 * 3.37); // 峰位中位（长圆形最宽处中部——vs hosta 卵形峰前位 0.30–0.36 的宽卵差分）
  float hyBwf = 0.36 + 0.16 * fract(hyH1 * 6.53); // 基宽比（base attenuate 基部渐狭——基端起弓宽）
  float hyAc = 0.14 + 0.08 * fract(hyH1 * 8.37); // 端带占比（oblong 近等宽——端带短段收窄）
  float hyObtuseOn = step(0.5, fract(hyH1 * 9.31)); // 急尖-钝两可域个体门（~50% 对半工程谱——「先端急尖，钝」双端无频度直句记档）
  float hyAp = mix(1.45 + 0.50 * fract(hyH1 * 5.29), 0.55 + 0.30 * fract(hyH1 * 7.41), hyObtuseOn); // 端形指数（急尖凸锥 1.45–1.95 ∥ 钝 dome 圆端 0.55–0.85——两可域个体差）
  // 长圆-卵状长圆包络（基部渐狭弓升 ∥ 端带锥——min 双侧拼接：峰前弓升 / [pk, 1−ac] 近等宽高原 / 端带收窄）
  float hyLow = hyBwf + (1.0 - hyBwf) * smoothstep(0.0, hyPk, hyLvN); // 基部渐狭（attenuate——基端 bwf 起弓 → pk 满宽）
  float hyTaper = clamp((1.0 - hyLvN) / hyAc, 0.0, 1.0); // 端带归一（lv ≤ 1−ac 恒 1 平直——近等宽高原段）
  float hyUp = pow(hyTaper, hyAp); // 端带锥（急尖凸加速 ∥ 钝 dome 凹圆润——两可域）
  float hyWidth = hyHwm * min(hyLow, hyUp); // 包络半宽（峰位 = 弓升与锥的 min 交点域）
  float hyEdge = hyWidth - abs(hyS);
  hyLw = clamp(abs(hyS) / max(hyWidth, 0.0001), 0.0, 1.5); // 横向归一（0 中轴 → 1 叶缘——缘齿色层消费）
  hyLv = hyLvN;
  hyLh = hyH1; // 逐卡 hash（变奏色层消费）
  return clamp(hyEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（大卡 AA——三档同步；缘疏锯齿不进 alpha——色层位判定记档）
}
`;

// ── 花点统计卡 SDF（茎顶平顶聚伞密簇——序级统计·花点版首例；表面/深度共用）──────────

/**
 * 花点统计卡覆盖率·High 全形（花点卡 uv：**u = 卡内横向空间坐标 [0,1]〔位
 * 点阵语义——零 s_c 锚零重建链，014.10R 单朵锚定修整类不适用〕**；v = 花点
 * 域归一卡心框 tv ∈ [-0.5, 0.5]；逐点 hash 源 = **aLeafRand**〔3a posHash
 * 派生非零——蕾-开人口门 hash 源〕）：**cos5θ 五瓣星形统计场**（第十五式）
 * = **z⁵ 正确链**（z→z²→z⁴→z⁵：z⁴ = (z²)² 平方链、Re(z⁵) = Re(z⁴·z) =
 * z4.x·z.x − z4.y·z.y——素数幂两步平方式；**禁 Re(z⁴) 半链**〔四瓣错形
 * ——viburnum 修正参照链同判〕；|z|⁵ = (r²)^2.5 显式界 clamp + 朵心 0 除
 * 守卫）+ 逐点旋转 + **星径 Rb 0.40-0.46 卡幅**（花径 1cm 真比例统计档
 * ——瓣尖物理达 ≈ 花径半径 5mm ⇔ 3a 卡宽换算〔合并对账位②〕）+ **谷底
 * Kf 0.07-0.12 深谷**（「花瓣 5 离生」——瓣间近裂至心）+ **宽披针 pow
 * 0.75-1.15**（「宽披针形」瓣片 + apex acuminate 渐尖入瓣形——瓣尖达 =
 * Rb 无独立短尖位）+ **紫药 5 峰弱环**（色层：pet³ 角锐化 × r/Rb ∈
 * [0.16, 0.30]〔雄蕊 10 内藏不伸出种界判据①的 5 峰统计简化〕——色合成
 * 段消费 hyFAnth）。**统计表达零承诺**：@M3 ≈5px 亚像素 / @1m ≈30px 弱
 * 可辨——序级主读向。out 参三通道（var 逐点双谱 / anth 药环 / fh 逐点
 * hash——蕾-开门消费）无条件覆写（X4000 口径）。零 facVnoise 零 atan
 * （深度同源红线）。坡宽 0.03（朵缘级——族花卡同档）。
 */
const HYL_FLOWER_ALPHA = /* glsl */ `
float hyFlowerAlpha(vec2 hyFUv, float hyFR, out float hyFVar, out float hyFAnth, out float hyFh) {
  hyFVar = 0.5; hyFAnth = 0.0; hyFh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float hyFS = hyFUv.x - 0.5; // 卡内横向空间坐标（统计卡位点阵——卡心居中零 s_c 锚）
  float hyFTv = (hyFUv.y - ${fmt(FLOWER_BASE)}) * ${fmt(1 / FLOWER_SPAN)} - 0.5; // 花点域归一卡心框（[0,1] − 0.5 → [-0.5, 0.5]）
  float hyH1 = fract(hyFR * 6.89);
  hyFh = hyH1; // 逐点 hash 透传（蕾-开人口门/双谱消费——色合成段）
  // 逐点深浅双谱（aLeafRand 统计谱——序内深浅读向）
  hyFVar = clamp(0.35 + (fract(hyH1 * 4.13) - 0.5) * 0.70 + (fract(hyH1 * 6.37) - 0.5) * 0.30, 0.0, 1.0);
  vec2 hyFBp = vec2(hyFS, hyFTv); // 点内坐标（各向同性——面视径向场）
  float hyFD = length(hyFBp);
  // —— cos5θ 五瓣星形场（z⁵ 正确链：z→z²→z⁴→z⁵——Re(z⁵) = Re(z⁴·z)；禁 Re(z⁴) 半链〔viburnum 修正参照〕）+ 逐点旋转 ——
  float hyFRot = fract(hyH1 * 7.61) * 6.28318; // 逐点旋转（与双谱/药环 hash 去相关）
  float hyFCR = cos(hyFRot);
  float hyFSR = sin(hyFRot);
  vec2 hyFZ = vec2(hyFS * hyFCR + hyFTv * hyFSR, hyFTv * hyFCR - hyFS * hyFSR); // 点内旋转
  vec2 hyFZ2 = vec2(hyFZ.x * hyFZ.x - hyFZ.y * hyFZ.y, 2.0 * hyFZ.x * hyFZ.y); // z²
  vec2 hyFZ4 = vec2(hyFZ2.x * hyFZ2.x - hyFZ2.y * hyFZ2.y, 2.0 * hyFZ2.x * hyFZ2.y); // z⁴ = (z²)²
  float hyFRe5 = hyFZ4.x * hyFZ.x - hyFZ4.y * hyFZ.y; // Re(z⁵) = Re(z⁴·z)——正确链终点（瓣数 5 恒定）
  float hyFR2 = max(dot(hyFBp, hyFBp), 0.000001);
  float hyFC5 = clamp(hyFRe5 / pow(hyFR2, 2.5), -1.0, 1.0); // cos5θ 显式界 [-1,1]（|z|⁵ = (r²)^2.5；点心 0 除守卫）
  float hyFPet = 0.5 + 0.5 * hyFC5; // 五瓣波（峰 = 瓣心 / 谷 = 瓣间）
  // —— 瓣形域（星径 Rb 0.40–0.46 卡幅 + 谷底 Kf 0.07–0.12 离生深谷 + 宽披针 pow 0.75–1.15——瓣尖达 = Rb 渐尖读向）——
  float hyFRb = 0.40 + 0.06 * fract(hyH1 * 6.11); // 星径（花径 1cm 真比例统计档）
  float hyFKf = 0.07 + 0.05 * fract(hyH1 * 8.53); // 谷底（花瓣 5 离生——瓣间近裂至心）
  float hyFPw = 0.75 + 0.40 * fract(hyH1 * 3.67); // 宽披针片 pow 档（broadly lanceolate + apex acuminate 入瓣形）
  float hyFRad = hyFRb * (hyFKf + (1.0 - hyFKf) * pow(hyFPet, hyFPw)); // 五瓣星形瓣场
  // —— 紫药 5 峰弱环（雄蕊 10 内藏不伸出〔种界判据①〕——r/Rb ∈ [0.16, 0.30] 内藏药环域 × pet³ 角锐化；色层不进 alpha）——
  float hyFRr = hyFD / max(hyFRb, 0.0001); // 裸径向（Rb 归一）
  hyFAnth = pow(hyFPet, 3.0) * smoothstep(${fmt(HYLOTELEPHIUM_ANTHER_RING_IN)}, ${fmt(HYLOTELEPHIUM_ANTHER_RING_IN + 0.06)}, hyFRr) * (1.0 - smoothstep(${fmt(HYLOTELEPHIUM_ANTHER_RING_OUT - 0.05)}, ${fmt(HYLOTELEPHIUM_ANTHER_RING_OUT)}, hyFRr));
  // alpha = 五瓣星形场唯一驱动（色层不进 disc——族判例）
  float hyEdge = hyFRad - hyFD;
  return clamp(hyEdge / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（朵缘级——族花卡同档）
}
`;

/**
 * 花点统计卡覆盖率（Mid/Low 简版 + 深度三档同体）：alpha 核心 = **盘级**
 * （Rb·0.88 缓坡圆——影 pass 不吃朵级账族判例，z⁵ 链/药环随档去）；色通道
 * 降为盘级统计（var 双谱位统计保留——冷粉远读主承载 + **盘级紫心** r/Rb <
 * 0.18〔花心暗点统计——远读识别位〕+ fh 透传〔蕾-开 tint 项保留——序级
 * 统计身份〕）。
 */
const HYL_FLOWER_ALPHA_SIMPLE = /* glsl */ `
float hyFlowerAlpha(vec2 hyFUv, float hyFR, out float hyFVar, out float hyFAnth, out float hyFh) {
  hyFVar = 0.5; hyFAnth = 0.0; hyFh = 0.0; // 中性（近景子域随档去）
  float hyFS = hyFUv.x - 0.5; // 卡内横向空间坐标（统计卡位点阵）
  float hyFTv = (hyFUv.y - ${fmt(FLOWER_BASE)}) * ${fmt(1 / FLOWER_SPAN)} - 0.5;
  float hyH1 = fract(hyFR * 6.89);
  hyFh = hyH1;
  hyFVar = clamp(0.35 + (fract(hyH1 * 4.13) - 0.5) * 0.70 + (fract(hyH1 * 6.37) - 0.5) * 0.30, 0.0, 1.0); // 双谱位统计保留（远读冷粉身份主承载）
  float hyFRb = 0.40 + 0.06 * fract(hyH1 * 6.11);
  float hyFD = length(vec2(hyFS, hyFTv));
  float hyDiscR = hyFRb * 0.88; // 盘级 alpha（五瓣星形随档去——影 texel 与中距下不可辨）
  hyFAnth = 1.0 - smoothstep(0.12, 0.18, hyFD / max(hyFRb, 0.0001)); // 盘级紫心（花心暗紫统计——远读识别位）
  return clamp((hyDiscR - hyFD) / 0.03 + 0.5, 0.0, 1.0);
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 6.0 长圆叶
 * SDF〔茎生叶域——v ∈ [0, 3.0) fan 缺位零卡死区零采样〕/ [6.0, 7.0) 茎管
 * 实心〔守卫赋值 1.0〕/ v ≥ 7.0 花点卡 SIMPLE alpha〔花点域〕**（域守卫 +
 * rand 守卫双保险——叶/花点卡域 rand 判零 = 管组 aLeafRand 恒 0 实心守卫
 * 〔platanus 恒等 attribute 先例〕；**无 abs 守卫位**——本资产全卡种
 * u = 卡内坐标零 signed 锚〔统计卡位点阵——014.10R 锚定语义整类
 * absence〕）。**不随 preset 分叉**（两卡共享深度链——foliage 几何下花点
 * 域分支 = 无害死码）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径
 * ——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。域序
 * 结构性锁定（tube = emitBarkDomainTube 原生 [6.0,6.97] ⇒ 花点恒后置）。
 */
const HYL_DEPTH_ALPHA = /* glsl */ `
float hyDepthAlpha(vec2 hyUv, float hyRand) {
  float hyD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (hyUv.y < ${fmt(TUBE_BASE)}) {
    float hyDLw = 0.0; float hyDLv = 0.5; float hyDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    hyD = mix(1.0, hyLeafAlpha(vec2(hyUv.x, hyUv.y), hyRand, hyDLw, hyDLv, hyDLh), step(0.0001, hyRand)); // 茎生叶卡长圆裁切（域 + rand 双守卫；v < 3.0 fan 缺位死区零卡零采样）
  } else if (hyUv.y < ${fmt(FLOWER_BASE)}) {
    hyD = 1.0; // 茎管实心（粗壮肉质茎圆截面无裁切——emitBarkDomainTube 皮域原生实心〔D49 #4〕）
  } else {
    float hyDVar = 0.5; float hyDAnth = 0.0; float hyDFh = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃朵级账）
    hyD = mix(1.0, hyFlowerAlpha(vec2(hyUv.x, hyUv.y), hyRand, hyDVar, hyDAnth, hyDFh), step(0.0001, hyRand)); // 花点卡盘级裁切（SIMPLE 三档同体；统计卡 rand = posHash 派生非零）
  }
  return hyD;
}
`;

// ── 叶域体（茎生叶卡骨架）────────────────────────────────────────────────────────

/** 茎生叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域原始坐标——冻结 uv 契约消费） */
const hyLeafHead = (baseColor: string): string => /* glsl */ `
// hylotelephium:leaf —— 长圆肉质叶 SDF 裁切 + 基色（卡内横向坐标〔卡心居中〕+ v 域原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand〔hyLh 域〕）
float hyLw; float hyLv; float hyLh;
float hyAlpha = hyLeafAlpha(vUv, vLeafRand, hyLw, hyLv, hyLh);
diffuseColor.a = hyAlpha;
hyCardAlpha = hyAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${baseColor}; // 基色（绝对赋值；茎生叶 = leaf 蓝绿-灰绿蜡被第六绿——色锚单源）
`;

/** 逐卡变奏（SDF 逐卡 hash hyLh 域——hue 中心阻尼式 ∥ luma 单边式：**色相
 * 两端钳绿轴·灰绿蜡被域禁黄绿外推**（蓝绿 ↔ 中性绿——暖端 (1.01, 1.01,
 * 0.99) R−B 上探 ≤ +2%〔基色 R−B = −14 B 抬升灰绿相——变奏不漂黄绿：族内
 * 最黄尾已归 hosta/iris；vs zeph 暖端 +4% 的收窄档〕）+ 明度 ±5%〔灰绿
 * 中亮域微差——luma ≈150 中亮端的窄摆幅记档〕） */
const HYL_LEAF_VAR = /* glsl */ `
float hyHueT = 0.5 + (fract(hyLh * 5.317 + 0.37) - 0.5);
vec3 hyHue = mix(vec3(0.97, 1.00, 1.05), vec3(1.01, 1.01, 0.99), hyHueT);
float hyLuma = 0.94 + 0.10 * fract(hyLh * 7.113 + 0.19);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.085m
 * ≈ 丛幅 1/6〔0.50m 锚等比——zeph ×26.0/0.225 同比换算 11.7〕；采样偏移
 * 与先例去相关） */
const HYL_LEAF_CLUMP = /* glsl */ `
hyClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.53, vTreePos.y * 1.9 - vTreePos.z * 0.47) * 11.7 + vec2(73.3, 49.1));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 ≈0.058m 工程占位锚
 *  〔0.50m 锚等比 0.115——茎基密叶带；zeph 0.026/0.225 同比〕；带宽 0.24
 *  ≈ 丛高半带〔茎生叶主体 0–0.35m〕；3c 实测同步轮回调位） */
const HYL_CANOPY_SHADE = /* glsl */ `
float hyShade = clamp((vTreePos.y - 0.058) / 0.24, 0.0, 1.0); // 丛冠基 ≈0.058m 工程占位（0.50m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：**缘疏锯齿色层弱载波**（判定记档：双源直证「边缘有疏锯齿」
 *  FRPS ＝ margin sparsely serrate FOC + 叶宽 2-5.5cm 宽叶端的消费距离档
 *  ——近景 1-1.5m 齿 1-2mm ≈ 2-3px 弱可辨 ⇒ **色层位非 alpha 位**〔叶
 *  SDF 单变体三档同体保持 + 影 pass 亚像素稳定 + A2C 侵蚀不敏感〕；统计
 *  密度 Nt 5-9 齿/侧〔「疏」的工程谱〕× 幅值 0.014 弱档 × 缘带 + 主体段
 *  门控〔齿沿近等宽平行侧缘——基部渐狭段与端带无齿〕）。纯 ALU。 */
const HYL_LEAF_SERR = /* glsl */ `
float hyNt = 5.0 + 4.0 * fract(hyLh * 3.71); // 缘齿统计密度（「疏锯齿」——5–9 齿/侧工程谱；记档：逐齿不复刻）
float hySerr = cos(hyLv * 6.28318 * hyNt); // 缘齿载波（沿叶长排列——近等宽侧缘的齿列读向）
float hySerrGate = smoothstep(0.84, 0.94, hyLw) * smoothstep(0.12, 0.20, hyLv) * (1.0 - smoothstep(0.82, 0.93, hyLv)); // 缘带 + 主体段门控（缘带 lw 近缘 / 主体段 lv——基渐狭段与端带无齿）
`;

/** 茎生叶 High：合成（叶团乘子 + 缘齿微载波；**两面近同色 absence**——
 * 肉质叶无正背两面色差直句：零 gl_FrontFacing 色差 tint 零背面糙度差
 * 〔zeph terete 同判记档——全 canopy 域零正背面语义，测试锁〕；**零脉
 * 载波 absence**——志书面缺位肉质叶脉序不显） */
const HYL_LEAF_MUL_HIGH = /* glsl */ `
vec3 hyMul = hyHue * hyLuma * (0.78 + 0.22 * hyShade) * (0.94 + 0.10 * hyClumpR); // shade 地板 0.78（沿先例宏距暗叶可读性口径）
hyMul *= vec3(1.0 + hySerr * hySerrGate * 0.014); // 缘疏锯齿色层微载波（弱档 ×0.014——判定记档：色层位非 alpha）
diffuseColor.rgb *= hyMul;
`;

/** 茎生叶 Mid/Low：合成（去叶团/缘齿——叶团乘子均值化消去，值噪声均值 0.5 精确保均） */
const HYL_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 hyMul = hyHue * hyLuma * (0.78 + 0.22 * hyShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= hyMul;
`;

/** 茎生叶域体组装（基色 = leaf 蓝绿灰绿蜡被；档位差在色层段） */
const caulineLeafBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? hyLeafHead(v3(leafLinear)) + HYL_LEAF_VAR + HYL_LEAF_CLUMP + HYL_CANOPY_SHADE + HYL_LEAF_SERR + HYL_LEAF_MUL_HIGH
    : hyLeafHead(v3(leafLinear)) + HYL_LEAF_VAR + HYL_CANOPY_SHADE + HYL_LEAF_MUL_SIMPLE;

// ── 花点域体（default 卡专属段）────────────────────────────────────────────────

/** 花点域头（alpha 调用——三档同体头；档差在 hyFlowerAlpha 变体；统计卡位点阵零重建链） */
const HYL_FLOWER_HEAD = /* glsl */ `
// hylotelephium:flower —— 花点统计卡 SDF 裁切（位点阵语义——零 s_c 锚零重建链〔014.10R 单朵锚定修整类不适用〕；花点域，冻结 v 契约消费；cos5θ 五瓣星形〔第十五式〕）
float hyFVar; float hyFAnth; float hyFh;
float hyFAlpha = hyFlowerAlpha(vUv, vLeafRand, hyFVar, hyFAnth, hyFh);
diffuseColor.a = hyFAlpha;
hyCardAlpha = hyFAlpha; // 跨 include 域变量（透光消费）
float hyBudOn = step(vLeafRand, ${fmt(HYLOTELEPHIUM_BUD_FRACTION)}); // 蕾-开人口 posHash 门（**raw aLeafRand 直读**——3a budPointCards 人口账同式对账〔card.rand < budFraction ⇒ 蕾相〕；budFraction organ 单源；色层路由非几何二态〔统计卡〕；色合成段消费）
hyFWarmM = (1.0 - hyBudOn) * (1.0 - hyFAnth); // 冷粉白端短波吸收罩（D30 校准轮——弱染色近白端第三例适用，gardenia 色锚绕过法）：盛放冷粉瓣面全罩 1.0；蕾相点（budTint 深端 r−g +40 已饱和暖向——衰减推过暖红）与紫药环（antherPurple 暗紫 b−g +60——b 强衰减偏暖紫）不经衰减路径；茎生叶/茎管域不进本分支恒 0
`;

/**
 * 花点域色合成（三档同体——色层无档差：蕾-开 tint/紫心统计为远读身份主
 * 承载〔档差只在 alpha 形态〕）：**冷粉主锚 + 逐点深浅双谱 + 蕾-开双色
 * 梯度乘性 tint + 紫药点层**——色锚常量 = HYLOTELEPHIUM_PRESET_COLOR_
 * ANCHORS 单源直进 GLSL 绝对赋值〔profile 上游〕；蕾 tint = budTint/
 * flowerPink 两锚线性域派生乘子〔零新 hex——全通道 < 1 深端收暗方向〕；
 * 蕾-开人口门 = budFraction organ 单源（色层路由非几何二态——统计卡）；
 * 紫药 = antherPurpleStrength organ 单源。
 * **冷粉白端短波吸收修（014.10R warm 同款）适用（D30 校准轮修正记档）**：
 * 适用面广义化 = 弱染色近白端 albedo（白 + 冷粉等低饱和）——flowerPink
 * 0xe9dce4 冷粉近白端（spread 13：r−g +13 ∧ b−g +8）对 day IBL 间接漫射
 * 蓝谱不免疫，@M3 活体实测花序带 r−g −30~−42 翻冷侧淡蓝紫白〔iris/hem
 * 饱和色免疫不迁移；Step 3b「不适用」预判证伪〕⇒ warm 层注入
 * （HYL_FLOWER_WARM_ABSORB）+ '+warm' 键；罩 hyFWarmM 花域头赋值（蕾相/
 * 紫药色锚绕过——测试锚定本注释行）。
 */
const HYL_FLOWER_COLOR = /* glsl */ `
// hylotelephium:flower-color —— 冷粉主调 + 蕾-开双色梯度 + 紫药点层（三档同体——色层无档差；蕾深花浅 = 序级统计远读身份）
// 冷粉白端短波吸收修（014.10R warm 同款）适用记档（D30 校准轮）：弱染色近白端（冷粉 spread 13）对 day IBL 蓝谱不免疫——活体证伪 Step 3b「不适用」预判；warm 层注入见 lights 段（罩赋值在花域头）
vec3 hyFCol = ${v3(flowerPinkLinear)} * (0.90 + 0.14 * hyFVar); // 冷粉主调 + 逐点深浅双谱（近白端窄幅）
hyFCol *= mix(vec3(1.0), ${budTintMulV3}, hyBudOn * ${fmt(HYLOTELEPHIUM_BUD_TINT_STRENGTH)} * (0.8 + 0.2 * fract(hyFh * 8.913))); // 蕾相乘性深端 tint（budTintStrength 单源 × 逐点变异——蕾微紫晕深 → 盛放冷粉近白）
hyFCol = mix(hyFCol, ${v3(antherPurpleLinear)}, hyFAnth * ${fmt(HYLOTELEPHIUM_ANTHER_PURPLE_STRENGTH)}); // 紫药点层（antherPurpleStrength 单源——花心暗紫统计：High 5 峰弱环 ∥ Mid/Low 盘级中心）
diffuseColor.rgb = hyFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight）。**茎生叶域
 *  0.22 肉质厚叶低透**（景天科 succulent 科级「肥厚肉质的茎叶」——族内
 *  叶片最厚端：值域链 camellia 0.18 厚革 < nerium 0.185 < syringa 0.192 <
 *  **本例 0.22 多肉厚壁散射** < nandina 0.24 薄革 < zeph 0.26 肉质厚叶
 *  〔石蒜科细叶肉质——本例科级多肉更厚再降〕< oph 0.28 < iris 0.30 ＝
 *  hem 0.30 < hosta 0.32 大薄叶）+ 蓝绿透光色；花点域 **0.16 花瓣薄组织
 *  微透**（0.14-0.18 档中位——hosta 0.16 蜡质白薄瓣同值不同机理〔蜡质 vs
 *  薄肉质〕、zeph 0.18 非蜡白瓣的低半档；瓣 5-6mm 薄组织非蜡质冷粉——
 *  「微透」主读向瓣缘微亮弱档）+ 冷粉透光色。**茎管 0.20 低透归 scape
 *  材质独立注入**（透射三域的管域——茎生体变体首例）。 */
const HYL_TRANSLUCENCY_DEFAULT = /* glsl */ `
// hylotelephium:canopy —— 背光透射（域分档 v 路由：茎生叶域 0.22 肉质厚叶低透 / 花点域 0.16 花瓣薄组织微透；茎管 0.20 归 scape 材质）
#if NUM_DIR_LIGHTS > 0
  float hyBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float hyTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63); // 逐卡透光强度变奏（main 顶层声明：跨 include 域可见）
  if (vUv.y >= ${fmt(FLOWER_BASE)}) {
    outgoingLight += vec3(1.00, 0.92, 0.96) * directionalLights[0].color * pow(hyBackF, 3.0) * hyTransVar * hyCardAlpha * 0.16; // 花点域花瓣薄组织微透（冷粉透光色——瓣缘微亮弱档）
  } else {
    outgoingLight += vec3(0.50, 0.82, 0.38) * directionalLights[0].color * pow(hyBackF, 3.0) * hyTransVar * hyCardAlpha * 0.22; // 茎生叶域肉质厚叶低透（蓝绿透光色——景天科多肉厚壁散射 vs zeph 0.26 再降）
  }
#endif
`;

/** foliage 版透射（茎生叶域 only——花点域分支不编译；canopy 单式取叶域 0.22——3c 转录源） */
const HYL_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// hylotelephium:canopy:foliage —— 背光透射（茎生叶域 only——foliage 卡零花点层）
#if NUM_DIR_LIGHTS > 0
  float hyBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float hyTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63);
  outgoingLight += vec3(0.50, 0.82, 0.38) * directionalLights[0].color * pow(hyBackF, 3.0) * hyTransVar * hyCardAlpha * 0.22;
#endif
`;

// ── 花点域 alphatest fwidth 距离侵蚀补偿（014.10R 观花族公共修强制消费——default canopy 专属）────

/**
 * alphatest_fragment 花点域补偿替换块（A2C 分支域限定改写——**gardenia/
 * iris/hem/hosta/zephyranthes 实现逐字结构〔域门常量改本资产花点域 vBase
 * 冻结值派生〕**，观花族公共修消费第十一资产）：three r0.186 原式
 * `smoothstep(alphaTest, alphaTest + fwidth(α), α)` 的窗以 0.5 为下阈、
 * 随 fwidth 上展——花点微卡 @M3 ≈5px 时 quad 级 w = fwidth(α) ≈ 1-3 ⇒
 * 平区 α=1 覆盖率被大幅压低 = 天空幽灵（**族内最强 A2C 侵蚀端**——1cm
 * 花径统计卡比 zeph 4.5cm 单朵卡更侵蚀，补偿强制消费）。补偿 = **对称窗
 * + 窗宽钳 1**（平区恒满覆盖 / 边缘恒半覆盖 = AA 判定中心 = 硬阈中心 =
 * 影 pass 中心——Color/Depth 裁切语义一致 / AA 带屏宽 ≤1px）。非花点域
 * （vUv.y < 花点域起点——茎生叶卡大卡）保持 r0.186 原式逐位。fwidth 在
 * 顶层均匀控制流求值（域路由 step 非 if）；`#else` 硬阈分支与原 chunk
 * 逐句一致。注入方式 = **applyTreeFadeDither 之后的第三层 hook 包装**
 * （fade append-only 先行保留 include 行，本层随后替换——顺序结构性）。
 * default 三档专属。缓存键追加 '+fat'。
 */
const HYL_ALPHATEST_FLOWER_COMP = /* glsl */ `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    float hyFwRaw = fwidth(diffuseColor.a);
    float hyFwAA = min(hyFwRaw, 1.0); // 窗宽钳 1（AA 带屏宽 ≤1px 的物理上界）
    diffuseColor.a = mix(
      smoothstep(alphaTest, alphaTest + hyFwRaw, diffuseColor.a), // 非花点域：r0.186 原式逐位（花点域起点以下——茎生叶大卡 AA 零影响）
      smoothstep(alphaTest - 0.5 * hyFwAA, alphaTest + 0.5 * hyFwAA, diffuseColor.a), // 花点域：对称窗（花点域起点以上——平区恒满覆盖 + 边缘恒半覆盖）
      step(${fmt(FLOWER_BASE)}, vUv.y)); // 冻结 v 契约域路由（非 if——fwidth 顶层均匀控制流）
    if (diffuseColor.a == 0.0) discard;
  #else
    if (diffuseColor.a < alphaTest) discard;
  #endif
#endif
`;

/** 花点域补偿缓存键后缀（014.10R 观花族公共修——program 内容变化即键变） */
const HYL_ALPHATEST_COMP_KEY = '+fat';

// ── 花点域冷粉白端短波吸收（D30 校准轮——default canopy 专属第四层 hook）────────

/**
 * 冷粉白端短波吸收注入块（`<lights_fragment_end>` 行后 append——include 行
 * 保留；gardenia GARD_FLOWER_WARM_ABSORB / hosta / zephyranthes 同款结构）：
 * 花点域冷粉罩 hyFWarmM（HYL_FLOWER_HEAD 赋值——跨 include 域变量）上对
 * reflectedLight.**indirectDiffuse（主账）+ indirectSpecular（镜面同罩——薄
 * 瓣天空镜反不读冷蓝）** 施短波吸收/暖白环境响应 ramp **vec3(1.8, 0.7,
 * 0.16)**（r 暖白补偿 / g 温和衰减 / b 强衰减——短波吸收随频率单调；b 强
 * 衰减 → r 相对抬升 → r−g 回正；mix 平滑罩缘无接缝）。**适用判据（D30
 * 校准轮修正 Step 3b「不适用」预判）**：白短波吸收修适用面 = 弱染色近白端
 * （白 + 冷粉等低饱和 albedo）——冷粉 spread 13 对 day 预设天空 IBL 间接
 * 漫射蓝谱敏感（@M3 活体实测花序带 r−g −30~−42 翻冷侧淡蓝紫白＝gardenia
 * 014.10R 白花冷白缺陷 b−r +38 的粉端同构）；iris/hem 饱和色 albedo 结构性
 * 免疫不迁移到弱染色近白端。gardenia→hosta→zeph→本例冷粉**第四消费者**
 * （herb 第三强制消费·非白花弱染色近白端首例）。**色锚绕过**（gardenia
 * 「萼绿/柱头/蕾外环色锚不经此路」同款）：蕾相点（budTint 深端 r−g +40
 * 已饱和暖向——衰减推过暖红）与紫药环（antherPurple 0x744a86 暗紫——b 强
 * 衰减偏暖紫）经罩因子绕过。**default 三档专属**（foliage 花点域分支不编译
 * + hyFWarmM 声明不进 foliage 程序——注入 = 恒等死码，不注入；scape/深度
 * 纯色路零涉——**深度链零改动**〔影 pass 不吃色账；花点 SIMPLE SDF 字符串
 * 共享面零变化〕）。直射两项零触碰（直射零触碰判据沿 014.10R——暖白基础
 * 不在直射侧）。缓存键 '+warm'（default 三档 → +dither+fat+warm）。
 * 纯 ALU 2× mix（成本记账 ≈ +1×）。
 */
const HYL_FLOWER_WARM_ABSORB = /* glsl */ `
// hylotelephium 冷粉白端短波吸收（D30 校准轮——弱染色近白端第三例适用/herb 第三强制消费）——花点域冷粉罩 hyFWarmM 上间接光（漫射主账 + 镜面同罩）短波衰减（day 天空 IBL 蓝谱的资产材质面冷粉恢复 r−g 回正；蕾相/紫药色锚绕过；叶域罩恒 0 零影响；直射零触碰）
reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), hyFWarmM);
reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), hyFWarmM);
`;

/** 冷粉白端短波吸收缓存键后缀（D30 校准轮——program 内容变化即键变） */
const HYL_WARM_ABSORB_KEY = '+warm';

// ── 茎管（实心组）配方主体（<map_fragment> 后注入）──────────────────────────────

/** 茎管域：平滑低纹理微变 ±4%（High/Mid 共用——**皮语言组不设**的材质侧
 *  落位：茎面即材质色〔近缘参照 Green + 照片〕；无枝龄门控〔当季单轴无
 *  老化段〕；零沟脊/零皮孔/零毛被〔光滑无毛无棱 + Ø 6-14mm cm 级粗茎
 *  近景光滑端〕；Low 保留面的唯一采样） */
const HYL_STEM_TONE = /* glsl */ `
float hyTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(91.7, 35.3)); // 平滑低纹理微变 ±4%（茎面光滑——零皮孔零沟脊零毛被；偏移盐与先例去相关）
`;

/** High：合成（平滑微变 + 基部微暗——0.05-0.22m 近丛带 = 0.50m 锚等比
 *  〔zeph 0.02-0.09/0.225 同比〕低调弱档） */
const HYL_STEM_MUL = /* glsl */ `
vec3 hyStemMul = vec3(0.96 + 0.08 * hyTone); // 平滑微变
hyStemMul *= mix(vec3(1.0), vec3(0.90, 0.91, 0.90), (1.0 - smoothstep(0.05, 0.22, vTreePos.y)) * 0.35); // 基部微暗（0.05–0.22m 近丛带——0.50m 锚等比，低调弱档）
diffuseColor.rgb *= hyStemMul;
`;

/** Mid：合成（平滑微变——基部微暗随档去） */
const HYL_STEM_MUL_MID = /* glsl */ `
vec3 hyStemMul = vec3(0.96 + 0.08 * hyTone);
diffuseColor.rgb *= hyStemMul;
`;

/** Low：合成（色调均值化，零噪声采样） */
const HYL_STEM_MUL_LOW = /* glsl */ `
diffuseColor.rgb *= vec3(1.0); // 色调均值化（±4% 微变远距不可辨；茎绿单色 = 远距竖线剪影项）
`;

/**
 * 茎管透射（**茎生体变体首例透射注入**——<opaque_fragment> 前注入；
 * High/Mid 专属，Low 去透光）：粗壮肉质茎的可见低透 **0.20**（茎即体量
 * 的承体本体〔管即骨架〕——厚壁圆柱截面光程长于叶面 ⇒ 低透档 < 叶 0.22
 * ＋ 微暗绿透光色；先例葶管零透射〔花器承体细管亚像素〕的对位差分记档；
 * uv 域变奏——管组 aLeafRand ≡ 0 契约不用 attribute 相位）。
 */
const HYL_STEM_TRANSLUCENCY = /* glsl */ `
// hylotelephium:stem —— 茎管背光透射（茎生体变体首例：粗壮肉质茎低透 0.20 < 叶 0.22——厚壁圆柱长光程端；uv 域变奏）
#if NUM_DIR_LIGHTS > 0
  float hyBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float hyTransVar = 0.55 + 0.45 * fract(vUv.y * 3.17 + 0.41); // 沿管长透光变奏（管组 aLeafRand 恒 0 契约——uv 域 hash）
  outgoingLight += vec3(0.52, 0.84, 0.36) * directionalLights[0].color * pow(hyBackF, 3.0) * hyTransVar * 0.20;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（两卡域 v 路由——茎生叶长圆肉质卡 ∥ 花点统计卡〔第十五式〕）。
 * preset 双路由（冻结接口）：缺省/'default'/未知 id = default **盛花身份卡**
 * （观花子域卡序反转惯例跨族第十三例·herb 第五例——散布恒 default 即盛花
 * 〔秋花轴 8-10 月盛花单帧态承诺〕；**两卡域全配方**：茎生叶卡〔与
 * foliage 逐字同源——叶色两卡同源〕+ 花点统计卡〔cos5θ 星形 + 蕾-开色层
 * + 紫药点层〕）；'foliage' = 纯茎叶营养丛态（**茎生叶域 only 配方——
 * 花点域分支不编译 = 材质键控兜底**；结构性关闭由几何保证〔花点卡候选
 * 足额生成后不进 buffer，rng 恒等〕；**茎管保留 = scape 材质恒在**
 * 〔scapeClosesAtAlt 例外行——管即骨架，材质侧无管关闭面〕；**落叶宿根
 * ——foliage 卡非全年有效**〔Deciduous 参照 + 冬枯 Constraints 记档沿
 * profile〕）。level 分档（缺省 'high'）：Mid = 花点域 SIMPLE + 去叶团/
 * 缘齿（**透射 High/Mid 保留**——逆光肉质厚叶中距读向）；Low = 花点域
 * SIMPLE + 去透射，片元零噪声。**叶 SDF 单变体三档同体**（缘疏锯齿不进
 * alpha ⇒ 无 alpha 档差位——档差全在色层）。风动两档两卡同源不动（快颤
 * 经 uv.y 域阈值 7.0 卡种路由——茎生叶摆幅下探档）。底参：default 基色
 * HYLOTELEPHIUM_FLOWER_PINK_COLOR 冷粉（default 主读向粉序冠身份——记账
 * 位，GLSL 域内绝对赋值）/ foliage HYLOTELEPHIUM_LEAF_CARD_COLOR 蓝绿 /
 * m 0 / r **0.42 蜡被肉质微泽**（「低强度 gloss 变体」弱档——hosta 0.40
 * glossy 与 zeph 0.43 肉质偏泽之间；花点域 0.50 薄瓣微哑经 roughnessmap
 * 注入覆写）/ DoubleSide（卡面双面可见——**两面近同色零正背面语义**：
 * 叶/花点双侧同色同糙度）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。
 * 构造色为记账位（GLSL 域内绝对赋值）。
 */
export function createHylotelephiumCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: HylotelephiumMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? HYLOTELEPHIUM_FLOWER_PINK_COLOR : HYLOTELEPHIUM_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.42, // 蜡被肉质微泽（「低强度 gloss 变体」弱档——灰绿蜡被 + 肉质厚叶）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const flowerAlpha = level === 'high' ? HYL_FLOWER_ALPHA : HYL_FLOWER_ALPHA_SIMPLE; // cos5θ 五瓣星形全形只在近景 High（SIMPLE 盘级三档同体含深度）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness·lights 消费——块外声明防作用域遮蔽）；
  // hyFWarmM 仅 default（D30 校准轮冷粉白端短波吸收罩——花点域分支赋值 / lights_fragment_end 后消费；
  // foliage 无花点域分支零消费零声明 = 程序零花点域痕迹）
  const domainVars = isDefault
    ? 'float hyCardAlpha = 1.0; float hyClumpR = 0.5; float hyFWarmM = 0.0; // 透光 alpha / 叶团 / 冷粉白端短波吸收罩（D30 校准轮——叶域恒 0）\n'
    : 'float hyCardAlpha = 1.0; float hyClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// hylotelephium:canopy —— 两卡域 v 路由（茎生叶长圆肉质卡 ∥ 花点统计卡——阈值 ${fmt(FLOWER_BASE)} 冻结 v 契约派生；盛花身份卡全链；全卡种 u = 卡内横向坐标〔014.1 族规范——本资产零方案 A 重建零 s_c 锚：统计卡位点阵〕；v ∈ [0, 3.0) fan 缺位零卡死区零采样）
${domainVars}if (vUv.y >= ${fmt(FLOWER_BASE)}) {
${HYL_FLOWER_HEAD}${HYL_FLOWER_COLOR}
} else {
${caulineLeafBody(level)}
}`
    : /* glsl */ `
// hylotelephium:canopy:foliage —— 茎生叶域 only（纯茎叶营养丛态——花点域结构性关闭由几何保证，v ≥ ${fmt(FLOWER_BASE)} 分支不编译 = 材质键控兜底；茎生叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；茎管保留 = scape 材质恒在〔scapeClosesAtAlt 例外行〕；u = 卡内横向坐标〔族级契约〕）
${domainVars}${caulineLeafBody(level)}`;
  // 蜡被肉质糙度（叶域 High 含叶团 ±；**两面糙度差 absence**——两面近同色：双侧同值）
  const leafRoughHigh = 'clamp(0.42 + (hyClumpR - 0.5) * 0.04, 0.05, 1.0)';
  const leafRoughSimple = '0.42';
  const leafRough = level === 'high' ? leafRoughHigh : leafRoughSimple;
  const roughness = isDefault
    ? `if (vUv.y >= ${fmt(FLOWER_BASE)}) {
  roughnessFactor = 0.50; // 冷粉薄瓣微哑（5-6mm 薄肉质瓣——非蜡质微哑端）
} else {
  roughnessFactor = ${leafRough}; // 茎生叶域：${level === 'high' ? '叶团糙度 ± ' : ''}蜡被肉质微泽 0.42（低强度 gloss 弱档）
}`
    : `roughnessFactor = ${leafRough}; // 茎生叶域：${level === 'high' ? '叶团糙度 ± ' : ''}蜡被肉质微泽 0.42（foliage）`;
  const transl = isDefault ? HYL_TRANSLUCENCY_DEFAULT : HYL_TRANSLUCENCY_FOLIAGE;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${HYL_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽消费面（风前 position——图案不随风游走）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${HYL_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}
${HYL_LEAF_SDF}
${isDefault ? flowerAlpha : ''}`,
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
  material.customProgramCacheKey = () => `hylotelephium:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  if (isDefault) {
    // 014.10R 观花族公共修强制消费：花点域 A2C fwidth 距离侵蚀补偿（第三层
    // hook——fade append-only 先行保留 include 行，本层随后替换为
    // HYL_ALPHATEST_FLOWER_COMP；default 三档全注入〔Mid/Low 花点域 SIMPLE 同
    // 0.03 坡宽同侵蚀——gardenia/iris/hem/hosta/zeph 同判〕；**花点微卡
    // @M3 ≈5px 族内最强侵蚀端**）
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // hylotelephium:canopy[:level][:preset]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——本层替换目标因此存在）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <alphatest_fragment>',
        HYL_ALPHATEST_FLOWER_COMP,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${HYL_ALPHATEST_COMP_KEY}`;
    // D30 校准轮：冷粉白端短波吸收（第四层 hook——lights 注入 + 键 +warm；
    // 见 HYL_FLOWER_WARM_ABSORB 块头注。**修正 Step 3b「不适用」预判**——
    // @M3 活体实测冷粉近白 albedo（spread 13）经 day IBL 蓝谱翻冷侧淡蓝紫白
    // （gardenia 014.10R 白花冷白缺陷的粉端同构），弱染色近白端适用面第三例
    // /herb 第三强制消费。default 三档全注入：Mid/Low 花点域 SIMPLE 同一
    // 天空 IBL 蓝谱暴露——冷粉罩在 HYL_FLOWER_HEAD 层三档同式）
    const fatHook = material.onBeforeCompile;
    const fatKeyFn = material.customProgramCacheKey as () => string;
    const fatBaseKey = fatKeyFn.call(material); // hylotelephium:canopy[:level]+dither+fat
    material.onBeforeCompile = (shader, renderer) => {
      fatHook.call(material, shader, renderer); // 前层注入先行（各层锚点独立——append 无序依赖）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
${HYL_FLOWER_WARM_ABSORB}`,
      );
    };
    material.customProgramCacheKey = () => `${fatBaseKey}${HYL_WARM_ABSORB_KEY}`;
  }
  return material;
}

/**
 * 茎管材质（实心组——**葶广义化承体：茎 = 承体本体**）：**皮语言组不设**
 * 的材质侧落位（器官账目判定——草本无皮；iris/hem/oph/hosta/zeph 同判
 * 第六例）。stem 0x6a9a64 粗壮肉质光滑绿茎（光滑无毛无棱——近缘参照 +
 * 照片；**无枝龄门控**〔当季单轴无老化段〕）+ 平滑微变 ±4% + 基部微暗
 * （High 低调弱档 0.05-0.22m 带——0.50m 锚等比）+ **茎管透射 0.20 低透
 * （茎生体变体首例注入——High/Mid；Low 去透光）**。零皮孔/沟脊/毛被
 * （光滑 + cm 级粗茎近景光滑端——absence 测试锁）。level 分档（缺省
 * 'high'）：Mid 去基部微暗；Low 色调均值化零噪声采样。风动 = 整丛缓摆
 * 与卡同公式同相位（aBend 恒 0 快颤层天然不作用——**粗茎更刚**：弹性
 * 摆动由整丛缓摆 h² 顶权承载）。**不随 preset**（茎管 = 株型骨架——
 * scapeClosesAtAlt 例外行：两卡恒在〔foliage 恒消费——族内首个 foliage
 * 恒消费葶管色键记档沿 profile〕）；FrontSide 闭合实体（无裁切无
 * alphaTest）。底参：stem 绿（记账位——GLSL 域内绝对赋色；profile 单源）/
 * m 0 / r **0.50 肉质茎微泽**（粗壮肉质光滑茎的微光泽——vs 先例草茎
 * 0.55〔肉质多汁茎面 vs 干草茎面的光泽差〕）。
 */
export function createHylotelephiumScapeMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: HYLOTELEPHIUM_STEM_COLOR, // 茎绿（记账位——GLSL 域内绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.5, // 肉质茎微泽（粗壮肉质光滑茎——vs 先例草茎 0.55 微哑）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 微变域/透射变奏域 = 茎管自身 uv（几何侧 unwrap）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const stemBody = level === 'low'
    ? HYL_STEM_MUL_LOW // Low：零噪声采样（色调均值化）+ 去透光
    : level === 'mid'
      ? HYL_STEM_TONE + HYL_STEM_MUL_MID
      : HYL_STEM_TONE + HYL_STEM_MUL;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${HYL_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${HYL_WIND}
`,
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
diffuseColor.rgb = ${v3(stemLinear)}; // 茎绿基（绝对赋值——光滑单色；色锚单源）
${stemBody}`,
    );
    if (level !== 'low') { // Low 去透光；High/Mid 茎管透射（茎生体变体首例）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${HYL_STEM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `hylotelephium:scape${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：hyDepthAlpha 三路域路由
 * （**v < 6.0 长圆叶 SDF〔茎生叶域——fan 缺位死区无害〕/ [6.0, 7.0) 茎管
 * 实心 / v ≥ 7.0 花点卡 SIMPLE alpha〔花点域〕**——域 + rand 双守卫；
 * **无 abs 守卫位**——全卡种卡内坐标零 signed 锚）+ alphaTest 0.5。**深度
 * 片元不挂噪声库**——SDF 字符串零 facVnoise 引入（保护性约束）。**本资产
 * 深度零重建链**（无花卡方案 A——vTreePos/vCardNrm 均不需：两 SDF 全卡内
 * uv 域工作，唯一 varying = vLeafRand 与表面同名同值——SDF 单一来源前提）。
 * 茎管守卫：rand ≡ 0 → step(0.0001) mix 实心 + 域守卫（platanus 恒等
 * attribute 实心守卫先例）。**不随 preset 分叉**（两卡共享深度链——
 * foliage 几何下花点域分支 = 无害死码；Runtime 跨卡共享一份，koe「深度
 * 色无关」先例同款）。风动位移不进 depth pass（静态影取舍，沿先例）；
 * 影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面；alphaTest 由
 * shadowMap 按主材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createHylotelephiumCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（两卡域 + 茎管域路由）
  material.onBeforeCompile = (shader) => {
    // 深度 pass 无 uTime 桥接（风动不进 depth——静态影取舍，沿先例；shader.uniforms 零触碰）
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
attribute float aLeafRand;
varying float vLeafRand; // SDF 逐卡 hash 源 + 实心守卫双职（与表面同名同值——SDF 单一来源前提）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
${HYL_LEAF_SDF}
${HYL_FLOWER_ALPHA_SIMPLE}
${HYL_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = hyDepthAlpha(vUv, vLeafRand); // 三路域路由：茎生叶长圆 SDF / 茎管实心 / 花点 SIMPLE（冻结 v 序派生——管前花点后结构性锁定）`,
    );
  };
  material.customProgramCacheKey = () => `hylotelephium:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（scape/canopy/canopyDepth 为 3a 侧声明的冻结件名——契约序 [茎管, 冠卡] 归 asset 入口 build；命名沿 iris/hemerocallis/ophiopogon/hosta/zephyranthes { scape; canopy; canopyDepth } 同构〔草本无 bark → scape = 葶广义化承体茎管——键名沿族契约序，语义 = stem〕） */
export interface HylotelephiumMaterialsBundle {
  scape: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildHylotelephiumMaterials(level, preset) → { scape; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 iris/hemerocallis/ophiopogon/hosta/zephyranthes
 * 对应函数同构（冻结接口）：canopy 随 preset 双路由（default/foliage——
 * default = 盛花两卡域全配方 / foliage = 茎生叶域 only 键控兜底；叶 SDF
 * 与叶色跨 preset 恒同）；scape 无 preset 参（**茎管两卡恒渲**——
 * scapeClosesAtAlt 例外行：管即骨架〔vs 先例「foliage 几何下葶管组不存在
 * = 材质无害多余件」的反向差分〕）；canopyDepth 不随 preset 分叉（两卡
 * 共享深度链——foliage 几何下花点域分支 = 无害死码）。每次调用三件全部
 * new（D17 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；
 * level 缺省 'high'。
 */
export function buildHylotelephiumMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): HylotelephiumMaterialsBundle {
  return {
    scape: createHylotelephiumScapeMaterial(level),
    canopy: createHylotelephiumCanopyMaterial(level, preset),
    canopyDepth: createHylotelephiumCanopyDepthMaterial(level),
  };
}
