/**
 * runtime/procedural/tree/ophiopogon/ophiopogonMaterials —— 麦冬
 * （*Ophiopogon japonicus* (L.f.) Ker-Gawl.，天门冬科 Asparagaceae〔APG——NC
 * State/iNat〕/ 百合科 Liliaceae〔FRPS/FOC〕口径分置记档，沿阶草属首例，
 * asset_herb_ophiopogon）细线形 fan 叶卡 / 葶系统卡（苞片单卡种——裸葶零茎
 * 生叶）/ 果序蓝点盘卡 / 葶管 / 冠卡影深度材质（T015.3 Step 3b，**草本族第三
 * 成员材质实例·轻轨 D46 首例消费者 + 沿阶草属首例 + herb 族果卡线首例〔nandina
 * 果序统计档跨族承接第二例〕+ 观果资产材质面首例（花不建模——裁定 2/3）**）：
 * **细线形近等宽高原包络**（萱草「线形带状」的极窄端改写——渐尖带占比收窄
 * 0.16–0.26 + 渐尖指数上探 1.35–1.65 的细尖读向 + **全缘零齿载波 absence 锁**
 * 〔细锯齿志书双源承重但消费距离不可见不进几何——Spec 记档〕）+ **平行纵脉
 * 极弱表达 High only**（「具3-7条脉」FRPS＝FOC 双源直句——Nv 3–7 真实脉数
 * × 幅值 0.016 细线上更弱〔vs 萱草 8–12 × 0.024〕）+ **深绿-墨绿主调**
 * 〔**R−B = −6 中性深绿·族内叶绿谱最深端第三绿**（R−B 逐位互异：iris 50 /
 * hem 12 / oph −6——荫生端「shade-grown plants have dark green leaves」
 * Clemson 直句）+ **背面粉绿弱表达**（属级「背面常为粉绿色」FRPS/FOC——
 * 两面微差异近景弱档 0.55 混合，vs hem 两面色差 absence 的差分位）〕+ 葶系统
 * 卡 = 苞片鳞状-披针形 SDF（披针小型化）+ 葶管光滑深绿无枝龄门控（低出短管
 * 藏叶下）+ **果序蓝点盘卡**（球形统计盘 + 光泽高光读向）+ 风动草本三档
 * （细线叶族内最高敏感候选——aSeed/aBend 契约字段零改动）。
 *
 * 【裁定 2/3 专属位——果序蓝点盘卡 SDF（herb 族果卡线首例 + nandina 果序统计
 *   档跨族承接第二例；实现裁定记档）】果卡 = **序级统计表达**（「果为浆果状
 *   外露种子球形 7-8mm 暗蓝/钴蓝/金属蓝四源 + NC State Showy 观果权威句」Spec
 *   消费摘要/§5.2——**不逐果真比例建模**：逐果卡 = 球形统计盘〔盘半径 0.40–0.46
 *   卡半幅 + billboard 余量 ~10%〕，点簇层读向由 3a 果位几何布点承载〔苞片位
 *   序确定性展开零 rng——profile 设计②〕；7-8mm 亚像素零承诺〔nandina 5-8mm
 *   统计档同构——果级真实裁切破影 pass 亚像素稳定，色层不影响 alpha 的族判例
 *   同判：本例盘形即 alpha，光泽为色层〕）+ **单色主锚 fruit 0x3d63cd 真钴蓝**
 * （B−R = 144 高饱和 B 主导〔vs iris flowerViolet B−R = 62 淡紫域——真蓝 vs
 *   蓝紫轴差分〕；**果色人口 = 单色主锚记档裁定**：熟度绿端属发育过程态不建
 *   人口键——同果深浅双谱 = aLeafRand 统计谱 luma 双谱〔hue 不摆：蓝紫漂移
 *   禁〕）+ **光泽高光读向**（opalescent or metallic blue NC State——盘心亮
 *   1.06 → 盘缘暗 0.90 球面读向色层〔High only〕+ 域糙度 0.32 亮泽档〔vs
 *   nandina 蜡质浆果 0.40——钴蓝金属光泽更亮两档〕）；果下垂藏叶下的姿态侧
 *   归 3a（几何已定 60° nod——材质侧无额外姿态）；**无花材质**（花不建模裁定
 *   2/3：5mm 微花三判据否决——键面记档 = 无花色键 + 无 014.10R 花卡锚定语义
 *   + 无 fat 补偿 + 无开/蕾二态位）。
 *
 * 职责：复制 hemerocallis（**族内最近先例**〔草本第二成员——方法管线全套
 * 同构〕：onBeforeCompile 注入工厂全套纪律 / 深度域路由守卫架构 / GLSL 真实
 * 编译纪律〔本步以 tsc + 单元绿 + GLSL 静态守卫收口，活体 console 验证归 3c
 * 合并后——两段验证法〕）/ iris（细线 SDF 的剑叶-带状谱系基座 + 风动草本档
 * 参数参照）/ nandina（**果序统计卡跨族主源**——统计表达不逐果真比例 + 果级
 * 亚像素零承诺 + 光泽色层位的语言承接；差分 = 逐果小盘卡〔40 果位逐卡〕vs
 * nandina 单卡单序大卡〔方案 A 重建〕——本资产果卡 u = 卡内坐标免重建零
 * W_MID 依赖）先例已验收的配方方法，物种配方按麦冬自己的 Reference Spec
 * docs/research/ophiopogon-reference.md **@1.0** 换装（开工前已校验任务书锚点
 * @1.0 = 当前 Spec 1.0 一致；生产一律以「消费摘要」区为准）。
 *
 * 【与几何侧（3a）的冻结接口——**ophiopogonGeometry 已并行落地，本文件按
 *   冻结名单源 import 即时消费，合并对账见模块尾「合并对账记档」**】
 *   - 四工厂签名（3a 入口 import 消费）：createOphiopogonCanopyMaterial(level,
 *     preset) / createOphiopogonScapeMaterial(level) /
 *     createOphiopogonCanopyDepthMaterial(level) => MeshStandardMaterial /
 *     MeshDepthMaterial + 单入口三件套 buildOphiopogonMaterials(level, preset)
 *     → { scape; canopy; canopyDepth }；每次调用全部 new（D17）。
 *   - **OPHIOPOGON_CARD_V_DOMAINS（3a 四域卡组冻结导出——本文件 import 消费）**：
 *     fan 叶卡 ∥ 葶系统卡〔**苞片单卡种**——裸葶 caulineLeafCount 0 谱位，hem
 *     同构〕∥ 葶管 ∥ 果卡——**阈值沿族先例 3.0/6.0/7.0 同构**（派遣简报冻结；
 *     span 2.97/2.95/0.97/2.95 = iris/hemerocallis 逐位同值；**葶管域 [6.0,
 *     6.97] = shared emitBarkDomainTube 皮域原生同址〔D49 #4 禁改写〕⇒ 果卡域
 *     恒后置 [7.0, 9.95]——域序结构性锁定**）；本 SDF 按 v 域路由与
 *     iris/hemerocallis 一致（canopy 三卡分支 / 深度四路 / 风动卡种路由 / 透射
 *     域路由——阈值全部经本常量派生零硬编码）。
 *   - preset 双卡路由（卡内容分源——几何分源归 3a）：缺省/'default'/未知 id →
 *     default **盛果观果身份卡**（观果子域卡序反转惯例——散布恒 default 即盛果；
 *     **三卡域全配方**：fan 叶卡〔与 foliage 逐字同源——叶色两卡同源〕+ 葶系
 *     统卡〔苞片〕+ 果序蓝点盘卡）；'foliage' → 纯叶常绿丛簇态（**fan 叶域
 *     only 配方——葶系统全链路由结构性关闭由几何保证〔scapeClosesAtAlt 型〕，
 *     材质键控兜底**：v ≥ 3.0 分支全部不编译；**常绿——foliage 卡全年有效**
 *     〔vs 萱草冬枯〕）。
 *   - **卡 uv 契约（族先例——全卡种 u = 卡内横向空间坐标 [0,1]）**（014.1
 *     修复轮族规范：SDF 消费 s = u−0.5 卡心居中，非周期图案禁相位式误用/禁
 *     世界投影；fan 叶卡/葶系统卡/果盘卡三卡种统一；**本资产零方案 A 重建零
 *     s_c 锚**〔无花卡——014.10R 花木族锚定语义整类 absence〕⇒ 零 vCardNrm
 *     varying/零横向重建/零果卡宽 W_MID 依赖——果卡宽单源〔profile 记档 3a
 *     几何导出〕在材质侧零消费面记档）；v = 域原始坐标各自归一 lv ∈ [0,1]
 *     基 0 → 尖 1；葶管 = 实心组（rand 恒 0 守卫）。
 *   - attribute 接线：vTreePos（风前 position——叶团噪声/丛内自遮蔽消费面）
 *     全卡声明；aSeed/aBend/aLeafRand 契约字段沿族先例（aSeed 几何零提供恒 0
 *     缺省安全；fan 叶卡 aBend 契约实值高值域〔叶自基部铰接摆动读向——3a 卡
 *     基 0 → 尖权重〕；葶管 aBend/aLeafRand 恒 0）。
 *   - 色锚单源（冻结——一律 import OPHIOPOGON_PRESET_COLOR_ANCHORS，禁手写
 *     十六进制禁双写；profile Step 2 已交付 6 键冻结表〔观果资产裁减位——无
 *     花色键〕）：材质侧四消费键 = leaf 深绿-墨绿 0x2c5132（default/foliage
 *     共用密丛毯底色——荫生端族内最深第三绿）+ fruit 钴蓝 0x3d63cd（default
 *     盛果身份色——真蓝域）+ bract 苞绿 0x467c4b（叶锚提亮一档——iris/hem
 *     bract 同构派生）+ scape 葶绿 0x284a2d（略深于叶锚的绿同调——藏叶下低出
 *     管材质色）；crownBlossom/crownFoliage 两键 = 3c CROWN_PRESETS 双行消费
 *     面（**本文件 GLSL 零消费不导入消费**——材质/冠色分面纪律）。**
 *     OPHIOPOGON_FRUIT_PARAMS（着果公式账目——苞 4 × 2 = 8 果位/葶 × 葶 5 =
 *     40）= 几何侧消费面（3a 果位布点/拓扑账目），材质侧零消费记档**（果卡
 *     SDF 全卡内 uv 域工作——果径/果位计数不进材质）。
 *
 * 【细线形叶 SDF——fan 叶卡专用（萱草「线形带状」的极窄端改写——同高原结构
 *   参数带收窄；vs iris 剑叶双域共用的单函数谱系：麦冬葶系统卡 = 苞片独立
 *   SDF〔hem 同构〕）】结构 = 单叶平直包络（卡内 lv ∈ [0,1] 基 0 → 尖 1）+
 *   三差分位：
 *   ① **细线近等宽高原**（「禾叶状」FRPS＝ grasslike FOC——taper = clamp
 *      ((1−lv)/lc) 高原：lv ≤ 1−lc 恒满宽 hw——萱草高原结构直接承续〔渐尖带
 *      收窄 ⇒ 高原更长——细线主体读向〕；基端满宽 = equitant 鞘基全宽展出
 *      读向）；
 *   ② **apex acute 渐尖端·细尖参数带**（「先端渐尖」语境——渐尖带占比 lc
 *      **0.16–0.26**〔vs hem 0.30–0.42——细线叶先端渐尖段占比小〕× 渐尖指数
 *      ap **1.35–1.65**〔vs hem 1.25–1.55——凸渐尖更陡的细尖收窄〕）；
 *   ③ **全缘零齿载波（absence 锁）**（「边缘具细锯齿」FRPS＝ margin
 *      serrulate FOC 志书双源承重但 **1.5–4mm 细线上消费距离不可见——Spec
 *      裁定不进几何**〔消费摘要叶条〕；alpha 零齿载波，测试锁 absence）。
 *   平行纵脉极弱表达归色层（Nv 3–7 **真实脉数**〔「具3-7条脉」双源直句——
 *   vs hem 8–12 统计密度带〕× 幅值 **0.016** 亚像素弱档〔细线上更弱〕× 叶内
 *   域门控，High only + 记档）。aspect 100–120 细线纵长主形由 3a 卡幅物理比
 *   承载（SDF 在卡 uv 域工作——fan 卡 hw 0.42–0.47 卡半宽，真叶宽 1.35–3.24mm
 *   直配卡宽）。逐卡变奏 hash = aLeafRand（hw/lc/ap 三参抖动 + 色层 hue/luma）。
 *   坡宽 0.022（小卡 AA 档——gardenia/iris/hem 同值）。光滑无毛（Hairs
 *   Present: No NC State——roughness 0.46 光滑微泽 + 背面糙度 +0.04 物理面
 *   处理〔族先例〕）+ **背面粉绿弱表达**（色层位——见模块头裁定记档带）。
 *
 * 【葶系统卡配方——苞片单卡种（3a 裸葶冻结的材质侧落位，hem 同构）】**鳞状-
 *   披针形小苞片 SDF**（「苞片披针形，先端渐尖，最下面的长可达 7-8 毫米」
 *   FRPS＝ FOC——披针峰前位 pw 0.76–0.88〔包络峰中位前——披针形读向〕+
 *   纺锤指数 0.85–1.05 + **双端收窄零 floor**〔小苞无宽鞘基——hem 同构〕）
 *   + **苞绿基色 bract 0x467c4b**（草质色淡端 = 叶锚提亮一档〔iris/hem bract
 *   同构派生〕）+ 弱表达位（5–8mm 小苞近景亚像素缘带不建〔志书无膜质缘句
 *   ——absence〕，变奏 + shade 承载）。
 *
 * 【葶管材质（皮语言组不设——器官账目判定：草本无皮；葶面即材质色，hem/iris
 *   同判第三例）】scape 深绿 0x284a2d 光滑单色（葶无色直句〔FRPS/FOC〕——
 *   草本绿葶 Inferred 工程档；**无枝龄门控**〔当季单轴无老化段〕）+ 平滑微变
 *   ±4%（High/Mid）+ 基部微暗（High——0.02–0.09m 近丛带 ×0.90 低调弱档
 *   〔0.225m 锚等比——hem 0.10–0.42/1.075 同比〕）。roughness 0.55 光滑端。
 *   FrontSide 闭合实体。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层
 *   天然不作用——**低出短管近零**〔裁定 9〕：葶弹性摆动由整丛缓摆承载）。
 *
 * 【风动两层——草本三档参数档（裁定 9：细线叶族内最高敏感候选；aSeed/aBend
 *   契约字段零改动）】整丛缓摆 ~1.75Hz / 顶梢 ~1.4cm（**体量最小端草本档**：
 *   摆幅 **0.014**——绝对值随体量缩〔vs iris 0.020/0.39m、hem 0.060/1.075m〕
 *   而**相对摆幅 6.2%**〔0.014/0.225——**iris 5.1% 基准上探**：细长比族内
 *   最大 100–300 的最高敏感候选〕；频率 **1.75**——体量最小端轻质量高频档
 *   〔vs iris 1.60 / hem 1.35——体量越小频率越高〕）+ 卡级快颤**两卡种档**
 *   （uv.y 阈值 3.0 冻结 v 契约派生——苞片/果卡同微摆档〔裁定 9 归并〕）：
 *   **fan 细线叶卡 = 大摆幅档 9–14 rad/s × ≤12mm**（80 张细线薄叶铰接摆
 *   ——**频率带高于 iris 7–11**〔细长比最大——最高敏感候选的频率侧承载〕；
 *   aBend 高值域契约实值〔3a 冻结〕）∥ **苞片·果卡 = 微摆档 6–9 rad/s ×
 *   ≤3mm**（贴葶小件随动——葶顶果序段微摆读向）；葶管域 aBend 恒 0 恒静
 *   （近零——整丛缓摆承载）。aSeed 个体相位，hash 常数 111.317/57.431（与
 *   先例相位流去相关）。**树高锚 0.225m 同源**（×4.44444——profile slot-0
 *   heightDomain [0.15, 0.15] 域中值直读〔草本锚同步，无独立锚值；3c Stage
 *   实测后偏差 >2% 归校准轮同步回调〕；摆幅/频率为绝对物理量不随锚联动）。
 *   风动两卡种档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【OPH_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位 fan 叶卡多数档常数转录：fan 叶卡 80 ⊂ 卡面 140 多数档）】
 *   ① 树高锚 0.225 m（倒数 4.44444——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.014（体量最小端草本档——相对摆幅 6.2% 上探语义）；③ 缓摆频率 1.75 Hz
 *   级；④ 整丛相位 hash 常数 111.317（偏移 2.6）；⑤ 快颤相位 hash 常数
 *   57.431（偏移 4.9）；⑥ fan 叶卡幅值 0.012（≤12mm 大摆幅档）；⑦ 苞片·
 *   果卡幅值 0.003（≤3mm 微摆档——两卡种归并档）；⑧ 频率带 fan 9.0+5.0
 *   （9–14）/ 微摆档 6.0+3.0（6–9 rad/s）；⑨ 风标 (0.894, 0.447) + 下垂
 *   分量 0.15 + 法线扑 0.9；⑩ v 域路由阈值 3.0（fan ∥ 葶系统+果两档分界
 *   ——冻结 v 契约派生）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，scape/depth =
 *   level 各 3 键——全 12 键互异）】
 *   - canopy default：果域 High = 盘卡全形（统计盘 + 光泽色层 + 双谱）/ Mid·
 *     Low 果域 = 盘级（**光泽色层随档去**〔近景位〕+ 双谱统计保留〔远读钴蓝
 *     身份主承载〕——盘 alpha 单变体三档同体）；fan 叶域三档同体 SDF（全缘
 *     ⇒ 无 alpha 档差）+ 色层档差（High = 叶团 + 纵脉 + 粉绿 / Mid·Low 去
 *     叶团/纵脉〔粉绿全档保留——fan 直立微弯两面翻转中距亦读〕/ Low = 去透射
 *     片元零噪声）；葶系统卡 = 苞片 SDF 三档同体 + 变奏/shade 色层。
 *   - canopy foliage：fan 叶域三档与 default 逐字同源（叶色两卡同源冻结）；
 *     葶系统/果域分支不编译。
 *   - scape：High = 平滑微变 + 基部微暗；Mid = 平滑微变；Low = 色调均值化
 *     零噪声采样。
 *   - depth：细线叶 SDF + 苞片 SDF + 果盘 SDF 三函数三档同体 + 葶管实心
 *     （不随 preset 分叉——两卡共享深度链，foliage 几何下葶系统/果域分支 =
 *     无害死码，koe「深度色无关」先例同款）。
 *   - customProgramCacheKey：'ophiopogon:canopy'[:level][:preset]（default
 *     三档 × '+dither' / foliage 三键 × '+dither'）+ 'ophiopogon:scape'
 *     [:level]+dither + depth 3 键裸 = 12 键全异。**无 '+fat' 补偿键**（无花
 *     卡域——014.10R 观花族公共修整类 absence，测试锁）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 细线叶 SDF（pow×2 +
 *     clamp ≈ 3×）+ 色合成（变奏/shade/纵脉/粉绿 ≈ 2.5×）+ 叶团 1× vnoise
 *     3× ≈ **8.5×**（hem 叶路径 8× 同量级——粉绿 tint +0.5×）；苞片路径 ≈
 *     纺锤 pow×2 + 色合成 + 无叶团 ≈ **5.5×**；果路径 = 盘 length + ALU +
 *     双谱/光泽色层 ≈ **3×** → 取 **8.5×**（叶路径）；Mid ≈ 5× / Low ≈ 3×；
 *   - scape High/Mid 片元 = 1× vnoise + ALU ≈ **4.5×** / Low ≈ 1×；
 *   - 深度片元 = 细线叶/苞片 SDF + 果盘 纯 ALU ≈ **3.5×**（vs hem 6×——无
 *     花序 strand 链），**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（细线平直包络无角向场 + 果盘各向同性 length）。
 *
 * 【镜像偏离记档（vs hemerocallis/iris/nandina 复制源——简报明示项，非契约
 *   破例）】
 *   ① vs hemerocallis（最近成员主源）：**细线叶参数带收窄**（渐尖带 0.16–0.26
 *      / 渐尖指数 1.35–1.65——极窄端细尖改写〔vs hem 0.30–0.42/1.25–1.55〕）；
 *      **纵脉真实脉数**（Nv 3–7 志书直句 vs hem 8–12 统计带 + 幅值 0.016 更弱）；
 *      **深绿主调 + 背面粉绿弱表达**（R−B = −6 深绿第三绿 vs hem 亮绿 12——
 *      hue 变奏两端收窄〔暖端 (1.02, 1.02, 0.98) vs hem (1.03, 1.02, 0.97)〕
 *      + luma 幅度收窄 0.92+0.10〔深绿域变奏幅度记档裁量〕+ 粉绿背面 tint
 *      〔hem 两面色差 absence 的差分位——本种属级有直句〕）；**果盘卡 vs 漏斗
 *      花卡**（观果资产材质面：无花型谱系位/无开蕾二态/无蕊柱件——果盘统计
 *      卡 + 钴蓝双谱 + 光泽色层〔nandina 承接〕）；**风动体量最小端档**
 *      （0.014/1.75Hz/≤12mm——相对摆幅 6.2% 上探 + 频率带 9–14 上探；苞片·
 *      果卡归并微摆档〔裁定 9 归并——hem 苞片/花卡两档〕）；**零方案 A 重建
 *      链**（无 vCardNrm/无 s_c/无 fat——观花族公共修整类 absence）。
 *   ② vs iris（细线谱系基座 + 草本档参照）：带状-剑叶→细线高原结构承续
 *      （iris 纺锤 sin 包络 → hem 平直高原 → oph 高原参数收窄的三步谱系）；
 *      风动相对摆幅上探谱系（iris 5.1% → hem 5.6% → oph 6.2%——细长比谱
 *      12.5–15 → 26–36 → 100–300 的敏感度承载）。
 *   ③ vs nandina（果序统计卡跨族主源）：**统计表达语言承接**（不逐果真比例
 *      + 果级亚像素零承诺 + 光泽色层位〔盘心亮缘暗——nanFTin 同法对位〕）；
 *      差分 = **逐果小盘卡**〔40 果位逐卡，卡内坐标免重建零 W_MID〕vs
 *      nandina 单卡单序大卡〔方案 A 平移不变重建 + strand 三层链〕——细线
 *      藏叶下果点层 vs 顶生圆锥果序的构型差分；**真钴蓝 vs 鲜红**（B 主导
 *      vs R 主导的色相轴差分）+ 光泽档差（0.32 vs 蜡质 0.40）。
 *
 * 【契约缺口候选（归 015 族级收口；本文件零公共抽象扩展）】
 *   ① 细线叶 aspect 100–120 全谱带由 3a 卡幅域承载（SDF 侧零逐卡 aspect
 *      通道，族先例同判）；
 *   ② 果卡宽单源（profile 记档 3a 几何导出）材质侧零消费面（卡内坐标免
 *      重建）——3a 落地后合并对账确认卡 uv 契约即可，无值依赖；
 *   ③ 外果皮早裂机制 / 宿存花柱（Spec 发育过程态 + 亚细节——absence 记档）；
 *   ④ 果熟度绿端人口（单色主锚记档裁定——绿→蓝熟度谱不进色锚表，族门评估
 *      再议〔profile 果序记档带〕）；
 *   ⑤ 'Nana' 矮型 / 彩叶品种 / 山麦冬属域外（裁定 6 承载——归族门变体线）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——**ophiopogonGeometry 已落地，
 *   3b 侧逐位核对 2026-10-24 收口**）】
 *   ① **OPHIOPOGON_CARD_V_DOMAINS〔已对账 ✓〕**：3a 四域 = fanLeaf [0, 2.97]
 *      ∥ scapeCard [3.0, 5.95]〔苞片单卡种〕∥ tube [6.0, 6.97]〔barkEmit 皮域
 *      原生同址〕∥ fruit [7.0, 9.95]——与本侧派遣简报冻结约定（阈值 3.0/6.0/
 *      7.0 + 族先例 span）**逐位一致零回调**；本文件 import 单源消费（族 DAG
 *      方向 = 几何单源），测试锁再导出恒等；
 *   ② **域序结构性锁定〔已核验 ✓〕**：tube [6.0, 6.97] = emitBarkDomainTube
 *      皮域原生同址（D49 #4 禁改写）⇒ 果卡域恒后置 [7.0, 9.95]——与 hem 序
 *      （管前花后）同构，无两序分叉面；
 *   ③ **卡 uv 契约〔已对账 ✓〕**：三卡种 u = 卡内横向空间坐标 [0,1] + v 域
 *      原始坐标（3a emitCardSpatial **uPhase=false 全卡种**——观果统计卡零
 *      s_c 锚，与本侧「零方案 A 重建」设计逐位对齐）；fan 叶卡 aBend 卡基
 *      0 → 尖权重（hw 家族公式）✓；葶管组 aLeafRand/aBend 恒 0 ✓；
 *   ④ **OPHIOPOGON_FRUIT_CARD_W_MID〔已对账——零消费面记档〕**：3a = 果径
 *      主锚 0.0075 + billboard 余量 0.0015 = **0.009**（方卡 0.009 × 0.009，
 *      果径半径 ~3.75mm ⊂ ±4.5mm 卡半幅——盘半径 0.40–0.46 卡半幅 ⇔ 物理
 *      3.6–4.14mm ⊂ 果径域 ✓）；本 SDF 全卡内 uv 域工作**零物理宽消费**
 *      （vs nandina 果序大卡方案 A 重建的构型差分）——果位布点/60° nod
 *      下垂归 3a，合并对账确认果卡存在于 v ≥ 7.0 域即可；
 *   ⑤ **树高锚 0.225m**：profile slot-0 heightDomain 域中值直读（锚同步轮
 *      ——3c 实测偏差 >2% 归校准轮同步回调〔回调位 = OPH_WIND position.y
 *      行 + OPH_LEAF_SHADE 丛冠基行〕）。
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
 *   ——3c 接线 default=盛果钴蓝混相 / foliage=深绿密丛）与 meta swatch（3a）
 *   消费 OPHIOPOGON_PRESET_COLOR_ANCHORS（多处同源锚点，合并对账用）；树高锚
 *   直读 profile slot-0 heightDomain（锚同步轮无独立锚值）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../types';
import { applyTreeFadeDither } from '../treeFadeDither';
import { OPHIOPOGON_CARD_V_DOMAINS } from './materialDomains'; // 冻结接口（Task 5a 迁移第四文件——单源自几何侧下沉，miscanthus 阶段 1 同型；import 单源消费，合并对账见模块尾记档①）
import {
  OPHIOPOGON_PRESET_COLOR_ANCHORS,
  OPHIOPOGON_SLOT0_PROFILE,
} from './ophiopogonShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`ophiopogon 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口派生数（materialDomains 单源 import 派生——DAG 上游 = 3a 冻结
//    导出，Task 5a 下沉；合并对账位①已收口见模块尾记档）────────────────────

/** 四域卡组 v 域分配（fan 叶卡 ∥ 葶系统卡〔苞片〕∥ 葶管 ∥ 果卡）。
 * **materialDomains 单源 import 再导出**（派遣简报冻结阈值 3.0/6.0/7.0 + 族
 * 先例 span 逐位同值〔iris/hemerocallis〕——3a 交付值与本侧冻结约定逐位一致，
 * 合并对账位①已收口免回调）。tube [6.0, 6.97] = emitBarkDomainTube 皮域原生
 * 同址（D49 #4 禁改写）⇒ 果卡域恒后置 [7.0, 9.95]——域序结构性锁定（合并
 * 对账位②）。
 */
export { OPHIOPOGON_CARD_V_DOMAINS };
export type { OphiopogonCardVDomains } from './materialDomains';

/** 路由阈值：fan 叶卡 → 葶系统卡（苞片单卡种起点） */
const V_LEAF_SCAPE = OPHIOPOGON_CARD_V_DOMAINS.scapeCard.vBase;
/** 葶管域起点（深度实心分支——冻结值派生） */
const TUBE_BASE = OPHIOPOGON_CARD_V_DOMAINS.tube.vBase;
/** 果卡域起点（canopy 果分支 / 深度果分支 / 风动微摆档上域 / 透射果域——冻结值派生） */
const FRUIT_BASE = OPHIOPOGON_CARD_V_DOMAINS.fruit.vBase;

/** fan 叶卡 v 跨度（lv 归一分母） */
const FAN_LEAF_SPAN = OPHIOPOGON_CARD_V_DOMAINS.fanLeaf.vTip - OPHIOPOGON_CARD_V_DOMAINS.fanLeaf.vBase;
/** 葶系统卡域基位与跨度（苞片单卡种） */
const SCAPE_CARD_BASE = OPHIOPOGON_CARD_V_DOMAINS.scapeCard.vBase;
const SCAPE_CARD_SPAN = OPHIOPOGON_CARD_V_DOMAINS.scapeCard.vTip - OPHIOPOGON_CARD_V_DOMAINS.scapeCard.vBase;
/** 果卡 v 跨度（tv 归一分母） */
const FRUIT_SPAN = OPHIOPOGON_CARD_V_DOMAINS.fruit.vTip - OPHIOPOGON_CARD_V_DOMAINS.fruit.vBase;

/**
 * 树高锚（风动摆幅归一 / 丛内自遮蔽参考）：profile slot-0 heightDomain 域
 * 中值 **0.225m** 同源直读（[0.15, 0.15] → 0.225——草本锚同步；锚同步轮直读
 * 涌现值无独立锚值——**族内最小端成员**；3c 实测后偏差 >2% 归校准轮同步回调）。
 */
const OPHIOPOGON_TREE_HEIGHT = OPHIOPOGON_SLOT0_PROFILE.heightDomain[0] + OPHIOPOGON_SLOT0_PROFILE.heightDomain[1] / 2;

// ── 色锚单源（冻结接口——OPHIOPOGON_PRESET_COLOR_ANCHORS 单源 import 消费，禁手写
//    十六进制禁双写；DAG 上游 = ophiopogonShapeProfile 冻结表——6 键中四键材质侧
//    消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零消费〕）──────────

export { OPHIOPOGON_PRESET_COLOR_ANCHORS };
export type { OphiopogonPresetColorAnchors } from './ophiopogonShapeProfile';

/** fan 叶卡基色：深绿-墨绿 #2c5132（leaf——default/foliage 两卡同源；"dark green" NC State＝Clemson + 荫生深绿机制直句「shade-grown plants have dark green leaves」Clemson〔林下荫生端消费〕；(44,81,50)——G−R = 37 绿主相 + **R−B = −6 中性深绿**〔低 luma ≈71——族内叶绿谱最深端第三绿：vs iris R−B = 50 / hem 12 逐位互异〕） */
export const OPHIOPOGON_LEAF_CARD_COLOR = OPHIOPOGON_PRESET_COLOR_ANCHORS.leaf;
/** 果钴蓝-金属蓝 #3d63cd（fruit——**default 盛果身份卡主色**：果色单色主锚记档裁定〔熟度绿端不建人口键〕；"opalescent or metallic blue" + Quick ID "Fruits are cobalt blue" NC State + 「成熟后常呈暗蓝色」FRPS + "usually blue" FOC + Clemson + P4 五源；(61,99,205)——**B−R = 144 高饱和 B 主导真钴蓝域** + B−G = 106〔vs iris flowerViolet B−R = 62 淡紫——真蓝 vs 蓝紫轴差分〕；同果深浅双谱 = aLeafRand 统计谱 luma 双谱） */
export const OPHIOPOGON_FRUIT_CARD_COLOR = OPHIOPOGON_PRESET_COLOR_ANCHORS.fruit;
/** 苞片绿 #467c4b（bract——「苞片披针形，先端渐尖」FRPS＝FOC 绿色草质小苞弱表达位；(70,124,75) 草质色淡端 = 叶锚提亮一档〔iris/hem bract 同构派生〕；葶系统卡基色） */
export const OPHIOPOGON_BRACT_COLOR = OPHIOPOGON_PRESET_COLOR_ANCHORS.bract;
/** 花葶绿 #284a2d（scape——葶无色直句〔FRPS/FOC〕草本绿葶 Inferred 工程档；(40,74,45) 略深于叶锚的绿同调——藏叶下低出管的材质色单源键） */
export const OPHIOPOGON_SCAPE_COLOR = OPHIOPOGON_PRESET_COLOR_ANCHORS.scape;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a 卡内容路由〕——本类型 = 材质侧路由面） */
export type OphiopogonMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(OPHIOPOGON_LEAF_CARD_COLOR);
const fruitLinear = new THREE.Color(OPHIOPOGON_FRUIT_CARD_COLOR);
const bractLinear = new THREE.Color(OPHIOPOGON_BRACT_COLOR);
const scapeLinear = new THREE.Color(OPHIOPOGON_SCAPE_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

// ── 风动 GLSL（canopy/scape 共用：同公式同相位同常数——管卡同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆体量最小端草本档（aSeed 个体相位）+ 卡级快颤**两卡种
 * 档**（uv.y 阈值 3.0 = 冻结 v 契约派生——苞片/果卡同微摆档〔裁定 9 归并〕）：
 * fan 细线叶卡**大摆幅**（细线薄叶 9–14 rad/s × ≤12mm——**频率带高于 iris 7–11**
 * 〔细长比 100–300 族内最大的最高敏感候选〕+ aBend 高值域契约实值）/ 苞片·果卡
 * **微摆**（贴葶小件 6–9 rad/s × ≤3mm）。葶管域 aBend ≡ 0 恒静（**近零**——
 * 低出短管，葶弹性摆动由整丛缓摆承载）。公式方法沿先例验收配方；数值记档：
 * hash 常数 111.317/57.431（与先例相位流去相关）+ 树高锚 **0.225m 同源**
 * （×4.44444——profile slot-0 heightDomain 域中值直读）。
 */
const OPH_WIND = /* glsl */ `
// ophiopogon wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float ophWindPhase = fract(sin(aSeed * 111.317 + 2.6) * 43758.5453);
float ophWindH = clamp(position.y * ${fmt(1 / OPHIOPOGON_TREE_HEIGHT)}, 0.0, 1.0); // /0.225m 同源锚（profile slot-0 heightDomain [0.15, 0.15] 域中值直读——族内最小端成员，草本锚同步，3c 实测偏差 >2% 归校准轮）
float ophSway = ophWindH * ophWindH * 0.014 * sin(uTime * 1.75 + ophWindPhase * 6.28318 + ophWindH * 1.7); // 摆幅 0.014 体量最小端草本档（绝对值随体量缩 / 相对摆幅 6.2%〔0.014/0.225——iris 5.1% 基准上探：细长比族内最大 100–300 的最高敏感候选〕）/ 频率 1.75（体量最小端轻质量高频档〔vs iris 1.60 / hem 1.35〕）
// 卡级快颤两卡种档（卡种域路由 uv.y 阈值 = 冻结 v 契约派生；葶管域 aBend ≡ 0 恒静——低出短管近零〔裁定 9〕，葶弹性摆动由整丛缓摆承载）：fan 细线叶卡大摆幅（薄细线叶铰接摆 9–14 rad/s × ≤12mm——频率带高于 iris 7–11〔细长比最大〕+ aBend 高值域契约实值）/ 苞片·果卡微摆（贴葶小件随动 6–9 rad/s × ≤3mm——裁定 9 两卡种归并档）
float ophIsAboveLeaf = step(${fmt(V_LEAF_SCAPE)}, uv.y);
float ophFlutterPhase = fract(sin((aSeed + aLeafRand) * 57.431 + 4.9) * 43758.5453);
float ophFlutterAmp = mix(0.012, 0.003, ophIsAboveLeaf); // 大摆幅 ≤12mm（fan 细线叶卡）/ 微摆 ≤3mm（苞片·果卡归并档）
float ophFlutterW = mix(9.0 + 5.0 * ophFlutterPhase, 6.0 + 3.0 * ophFlutterPhase, ophIsAboveLeaf); // 9–14 / 6–9 rad/s 两档（微摆档苞片·果卡共享）
float ophFlutter = aBend * ophFlutterAmp * sin(uTime * ophFlutterW + ophFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (ophSway + ophFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(ophSway) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * ophFlutter * 0.9; // 卡面沿法线微扑（葶管 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/scape 共用同一常量——葶管组 aLeafRand/aBend 恒 0 契约） */
const OPH_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 细线形叶 SDF（fan 叶卡专用——表面材质与深度材质共用，单一来源禁复制粘贴）──────

/**
 * 麦冬细线形叶覆盖率·全缘版（fan 叶卡 uv：**u = 卡内横向空间坐标 [0,1]（s =
 * u−0.5 卡心居中——014.1 修复轮族规范，禁相位式误用/零世界投影）**；v = 域
 * 原始坐标 [fanLeaf 域] 归一 lv ∈ [0,1] 基 0 → 尖 1：1 卡 = 1 叶真比例〔无
 * 节点列无位点阵——fan 即结构〕；逐卡 hash 源 = **aLeafRand**）：**细线近
 * 等宽高原包络**三差分位 = 细线高原（taper = clamp((1−lv)/lc)：lv ≤ 1−lc
 * 恒满宽 hw——**萱草高原结构承续〔渐尖带收窄 ⇒ 高原更长——细线主体读向〕，
 * vs iris 纺锤 sin 包络**；基端满宽 = equitant 鞘基全宽展出读向）+ **apex
 * acute 渐尖端·细尖参数带**（渐尖带占比 lc **0.16–0.26**〔vs hem 0.30–0.42
 * ——细线叶先端渐尖段占比小〕× 渐尖指数 ap **1.35–1.65**〔vs hem 1.25–1.55
 * ——更陡的凸渐细细尖〕）+ **全缘零齿载波（absence 锁）**（「边缘具细锯齿」
 * FRPS＝FOC 双源承重但细线上消费距离不可见——Spec 裁定不进几何）；平行纵脉
 * 极弱表达归色层（Nv 3–7 **真实脉数** × 幅值 0.016——细线上更弱）。**零
 * facVnoise 引用是深度材质不挂噪声库的前提**；返回近似符号距离的覆盖率坡
 * （edge/0.022——小卡 AA 口径，gardenia/iris/hem 同值）。out 参三通道无条件
 * 覆写（X4000 口径——深度调用以哑元接收）。**单一变体三档同体**（全缘 ⇒ 无
 * alpha 档差位；档差全在色层）。
 */
const OPH_LEAF_SDF = /* glsl */ `
float ophLeafAlpha(vec2 ophUv, float ophR, out float ophLw, out float ophLv, out float ophLh) {
  ophLw = 0.0; ophLv = 0.5; ophLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float ophS = ophUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中）
  float ophLn = ophUv.y * ${fmt(1 / FAN_LEAF_SPAN)}; // fan 叶域归一（fan [vBase, vTip] → lv 基 0 → 尖 1）
  float ophLvN = clamp(ophLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：半宽 0.42–0.47（真比例满幅——真叶宽 1.35–3.24mm 直配卡宽）+ 渐尖带占比 0.16–0.26 + 渐尖指数 1.35–1.65
  float ophH1 = fract(ophR * 7.61);
  float ophHwm = 0.42 + 0.05 * fract(ophH1 * 4.13);
  float ophLc = 0.16 + 0.10 * fract(ophH1 * 6.17); // 渐尖带占比（apex acute 细尖段——细线叶渐尖段占比小〔vs hem 0.30–0.42〕）
  float ophAp = 1.35 + 0.30 * fract(ophH1 * 8.37); // 渐尖指数（凸渐尖——端部加速收窄的细尖读向〔vs hem 1.25–1.55 上探〕）
  // 细线近等宽高原包络（apex acute 细尖端 + 全缘零齿载波——absence：细锯齿消费距离不可见不进几何〔Spec 记档〕，alpha 零齿项）
  float ophTaper = clamp((1.0 - ophLvN) / ophLc, 0.0, 1.0); // 高原归一（lv ≤ 1−lc 恒 1 平直——渐尖带收窄 ⇒ 高原更长的细线主体）
  float ophWidth = ophHwm * pow(ophTaper, ophAp);
  float ophEdge = ophWidth - abs(ophS);
  ophLw = clamp(abs(ophS) / max(ophWidth, 0.0001), 0.0, 1.5); // 横向归一（0 中脉 → 1 叶缘——纵脉色层消费）
  ophLv = ophLvN;
  ophLh = ophH1; // 逐卡 hash（变奏色层消费）
  return clamp(ophEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（小卡 AA——三档同步）
}
`;

// ── 苞片 SDF（葶系统卡专用——鳞状-披针形小苞；表面/深度共用）────────────────────

/**
 * 麦冬苞片覆盖率（葶系统卡 uv：u = 卡内横向空间坐标 [0,1]；v = 葶系统卡域
 * [scapeCard] 归一 lv ∈ [0,1] 基 0 → 尖 1）：**鳞状-披针形纺锤包络**（「苞片
 * 披针形，先端渐尖，最下面的长可达 7-8 毫米」FRPS＝ FOC——披针峰前位 pw
 * 0.76–0.88〔包络峰中位前——披针形最宽处中位前读向，hem 同构微收〕+ 纺锤指数
 * 0.85–1.05 + **双端收窄零 floor**〔小苞无宽鞘基——vs iris 苞片剑鞘 floor 并
 * 集的卡种差分位〕）。1 卡 = 1 苞片（5–8mm 小苞弱表达位——真比例）。逐卡
 * hash 源 = aLeafRand；坡宽 0.022 同 leaf（小卡 AA 档）。out 参三通道无条件
 * 覆写。**单一变体三档同体**。零 facVnoise（深度同源红线）。
 */
const OPH_BRACT_SDF = /* glsl */ `
float ophBractAlpha(vec2 ophUv, float ophR, out float ophLw, out float ophLv, out float ophLh) {
  ophLw = 0.0; ophLv = 0.5; ophLh = 0.0; // 无条件覆写基线（X4000 口径）
  float ophS = ophUv.x - 0.5; // 卡内横向空间坐标（族规范）
  float ophLn = (ophUv.y - ${fmt(SCAPE_CARD_BASE)}) * ${fmt(1 / SCAPE_CARD_SPAN)}; // 葶系统卡域归一（苞片单卡种）
  float ophLvN = clamp(ophLn, 0.0, 1.0);
  // 逐卡变奏：半宽 0.42–0.48（小苞满幅）+ 披针峰前位 0.76–0.88 + 纺锤指数 0.85–1.05
  float ophH1 = fract(ophR * 8.53);
  float ophHwm = 0.42 + 0.06 * fract(ophH1 * 4.13);
  float ophPw = 0.76 + 0.12 * fract(ophH1 * 6.17); // 披针峰前位（「披针形」——最宽处中位前）
  float ophSp = 0.85 + 0.20 * fract(ophH1 * 5.29); // 纺锤指数（sin 包络腰身）
  // 鳞状-披针形纺锤包络（双端收窄零 floor——小苞无宽鞘基）
  float ophEnv = ophHwm * pow(sin(3.14159 * pow(ophLvN, ophPw)), ophSp);
  float ophEdge = ophEnv - abs(ophS);
  ophLw = clamp(abs(ophS) / max(ophEnv, 0.0001), 0.0, 1.5);
  ophLv = ophLvN;
  ophLh = ophH1;
  return clamp(ophEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（小卡 AA——三档同步）
}
`;

// ── 果盘卡 SDF（序级统计盘——herb 族果卡线首例；表面/深度共用）──────────────────

/**
 * 果序蓝点盘卡覆盖率（**序级统计表达——不逐果真比例建模**：逐果卡 = 球形统计
 * 盘，点簇层读向由 3a 果位布点承载〔苞片位序确定性展开〕；7-8mm 亚像素零承诺
 * 〔nandina 5-8mm 统计档同构〕；果卡 uv：**u = 卡内横向空间坐标 [0,1]〔零
 * s_c 锚——无花卡锚定语义〕**，v = 果卡域归一卡心框 tv ∈ [-0.5, 0.5]）：
 * **球形统计盘**（盘半径 0.40–0.46 卡半幅〔billboard 余量 ~10%〕+ 逐卡 hash
 * 变奏；globose 球形——各向同性 length 零 pow 纺锤零角向场）+ 坡宽 0.03（果
 * 缘级——nandina 果卡同档）。out 参双通道（ophFr 归一径向 0 盘心 → 1 盘缘
 * ——光泽色层消费 / ophFh 逐卡 hash——双谱色层消费）无条件覆写。**单一变体
 * 三档同体**（盘形即 alpha——档差全在色层）。零 facVnoise（深度同源红线）。
 */
const OPH_FRUIT_ALPHA = /* glsl */ `
float ophFruitAlpha(vec2 ophUv, float ophR, out float ophFr, out float ophFh) {
  ophFr = 1.5; ophFh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性〔径向 = 盘缘外〕）
  float ophFS = ophUv.x - 0.5; // 卡内横向空间坐标（族规范——果卡零 s_c 锚，果位布点归 3a）
  float ophFTv = (ophUv.y - ${fmt(FRUIT_BASE)}) * ${fmt(1 / FRUIT_SPAN)} - 0.5; // 果卡域归一卡心框（[0,1] − 0.5 → [-0.5, 0.5]）
  // 逐卡变奏（aLeafRand 通道）：盘半径 0.40–0.46 卡半幅（球形统计盘——billboard 余量 ~10%）
  float ophH1 = fract(ophR * 6.89);
  float ophFRd = 0.40 + 0.06 * fract(ophH1 * 4.13); // 盘半径（globose 球形——各向同性无纺锤无角向）
  float ophFd = length(vec2(ophFS, ophFTv)); // 盘心距（各向同性——真钴蓝球形读向）
  float ophEdge = ophFRd - ophFd;
  ophFr = ophFd / max(ophFRd, 0.0001); // 归一径向（0 盘心 → 1 盘缘——光泽色层消费）
  ophFh = ophH1; // 逐卡 hash（双谱色层消费）
  return clamp(ophEdge / 0.03 + 0.5, 0.0, 1.0); // 坡宽 0.03（果缘级——nandina 果卡同档）
}
`;

/**
 * 深度 alpha 四路域路由 + 实心守卫（冠卡影深度材质）：**v < 3.0 细线叶 SDF
 * 〔fan 域〕/ [3.0, 6.0) 苞片 SDF〔葶系统卡域〕/ [6.0, 7.0) 葶管实心〔守卫
 * 赋值 1.0〕/ v ≥ 7.0 果盘 SDF〔果域〕**（域守卫 + rand 守卫双保险——叶/苞/
 * 果三卡域 rand 判零 = 管组 aLeafRand 恒 0 实心守卫〔platanus 恒等 attribute
 * 先例〕；**无 abs 守卫位**——本资产全卡种 u = 卡内坐标零 signed 锚〔无花卡
 * s_c——014.10R 锚定语义整类 absence〕）。**不随 preset 分叉**（两卡共享深度
 * 链——foliage 几何下葶系统/果域分支 = 无害死码）。单返回形态 + 声明处初始化
 * （T021.8 X4000 修复口径——初值 1.0 = 守卫方向：未初始化读绝不 < alphaTest
 * 误裁影几何）。域序结构性锁定（tube = emitBarkDomainTube 原生 [6.0,6.97] ⇒
 * 果恒后置——合并对账位②）。
 */
const OPH_DEPTH_ALPHA = /* glsl */ `
float ophDepthAlpha(vec2 ophUv, float ophRand) {
  float ophD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (ophUv.y < ${fmt(V_LEAF_SCAPE)}) {
    float ophDLw = 0.0; float ophDLv = 0.5; float ophDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    ophD = mix(1.0, ophLeafAlpha(vec2(ophUv.x, ophUv.y), ophRand, ophDLw, ophDLv, ophDLh), step(0.0001, ophRand)); // fan 叶卡细线裁切（域 + rand 双守卫）
  } else if (ophUv.y < ${fmt(TUBE_BASE)}) {
    float ophDBw = 0.0; float ophDBv = 0.5; float ophDBh = 0.0; // 哑元 out 参
    ophD = mix(1.0, ophBractAlpha(vec2(ophUv.x, ophUv.y), ophRand, ophDBw, ophDBv, ophDBh), step(0.0001, ophRand)); // 葶系统卡苞片裁切（域 + rand 双守卫）
  } else if (ophUv.y < ${fmt(FRUIT_BASE)}) {
    ophD = 1.0; // 葶管实心（低出短管无裁切——emitBarkDomainTube 皮域原生实心〔D49 #4〕）
  } else {
    float ophDFr = 1.5; float ophDFh = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃果级账）
    ophD = mix(1.0, ophFruitAlpha(vec2(ophUv.x, ophUv.y), ophRand, ophDFr, ophDFh), step(0.0001, ophRand)); // 果盘裁切（域 + rand 双守卫；盘单变体三档同体）
  }
  return ophD;
}
`;

// ── 叶域体（fan 叶卡骨架）────────────────────────────────────────────────────────

/** 细线叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域原始坐标——冻结 uv 契约消费） */
const ophLeafHead = (baseColor: string): string => /* glsl */ `
// ophiopogon:leaf —— 细线叶 SDF 裁切 + 基色（卡内横向坐标〔卡心居中〕+ v 域原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand〔ophLh 域〕）
float ophLw; float ophLv; float ophLh;
float ophAlpha = ophLeafAlpha(vUv, vLeafRand, ophLw, ophLv, ophLh);
diffuseColor.a = ophAlpha;
ophCardAlpha = ophAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${baseColor}; // 基色（绝对赋值；fan 叶 = leaf 深绿-墨绿——色锚单源）
`;

/** 逐卡变奏（SDF 逐卡 hash ophLh 域——hue 中心阻尼式 ∥ luma 单边式：**色相
 *  两端钳绿轴·深绿域收窄摆幅**（冷绿 ↔ 中性绿——暖端 (1.02, 1.02, 0.98)
 *  R−B 上探 ≤ +4%〔深绿荫生端禁黄绿——vs hem 暖端 +6% 的收窄档；iris 黄绿
 *  端整类 absence〕）+ 明度 ±5%〔**深绿域变奏幅度收窄**——0.92+0.10 vs hem
 *  0.94+0.12，暗端下探 +2% 荫生层次读向；记档裁量〕） */
const OPH_LEAF_VAR = /* glsl */ `
float ophHueT = 0.5 + (fract(ophLh * 5.317 + 0.37) - 0.5);
vec3 ophHue = mix(vec3(0.96, 1.00, 1.04), vec3(1.02, 1.02, 0.98), ophHueT);
float ophLuma = 0.92 + 0.10 * fract(ophLh * 7.113 + 0.19);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.038m
 *  ≈ 丛幅 1/6〔0.225m 锚等比——hem ×6.0/1.075m 同比换算〕；采样偏移与先例去相关） */
const OPH_LEAF_CLUMP = /* glsl */ `
ophClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.53, vTreePos.y * 1.9 - vTreePos.z * 0.47) * 26.0 + vec2(41.3, 67.7));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 ≈0.026m 工程占位锚
 *  〔0.225m 锚等比 0.115——fan 基盘密生带；hem 0.12/1.075 同比〕；带宽 0.11
 *  ≈ 丛高半带〔叶丛主体 0–0.14m〕；3c 实测同步轮回调位） */
const OPH_LEAF_SHADE = /* glsl */ `
float ophShade = clamp((vTreePos.y - 0.026) / 0.11, 0.0, 1.0); // 丛冠基 ≈0.026m 工程占位（0.225m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：**平行纵脉极弱表达**（「具3-7条脉」FRPS＝FOC 双源直句——**真实
 *  脉数带** Nv 3–7〔vs hem 8–12 统计密度带〕× 幅值 0.016 亚像素弱档〔细线上
 *  更弱——vs hem 0.024〕× 叶内域门控〔自中脉向叶缘〕）。纯 ALU。 */
const OPH_LEAF_VEIN = /* glsl */ `
float ophVNv = 3.0 + 4.0 * fract(ophLh * 3.71); // 平行纵脉密度带（「具3-7条脉」双源直句——真实脉数 3–7 逐卡变奏；记档：逐脉不复刻）
float ophVein = cos(ophLw * 3.14159 * ophVNv); // 平行纵脉载波（沿叶长平行排列——cos 含中脉位 lw=0 峰）
float ophVGate = smoothstep(0.03, 0.10, ophLw) * (1.0 - smoothstep(0.82, 1.0, ophLw)) * smoothstep(0.05, 0.15, ophLv) * (1.0 - smoothstep(0.72, 0.86, ophLv)); // 纵脉域门控（叶内中段——细线渐尖段短上界收早〔vs hem 0.80–0.92〕）
`;

/** 背面粉绿弱表达（**全档保留**——属级「上面绿色、背面常为粉绿色」FRPS＝FOC
 *  「usually whitish streaked abaxially」；近景弱档 0.55 混合 × 粉绿位移
 *  (1.08, 1.03, 1.12)〔提亮去饱和的粉绿读向〕；fan 直立微弯两面翻转中距亦
 *  读故全档在位——vs hem 两面色差 absence 的差分位；记档裁量） */
const OPH_LEAF_BACK = /* glsl */ `
diffuseColor.rgb *= mix(vec3(1.0), vec3(1.08, 1.03, 1.12), (1.0 - float(gl_FrontFacing)) * 0.55); // 背面粉绿弱表达（属级直句——0.55 混合近景弱档裁量记档；正面恒 1.0）
`;

/** fan 叶 High：合成（叶团乘子 + 纵脉微载波 + 粉绿背面） */
const OPH_LEAF_MUL_HIGH = /* glsl */ `
vec3 ophMul = ophHue * ophLuma * (0.78 + 0.22 * ophShade) * (0.94 + 0.10 * ophClumpR); // shade 地板 0.78（沿先例宏距暗叶可读性口径）
ophMul *= vec3(1.0 + ophVein * ophVGate * 0.016); // 平行纵脉微载波（亚像素弱档 ×0.016——细线上更弱）
diffuseColor.rgb *= ophMul;
`;

/** fan 叶 Mid/Low：合成（去叶团/纵脉——叶团乘子均值化消去，值噪声均值 0.5 精确保均；粉绿保留） */
const OPH_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 ophMul = ophHue * ophLuma * (0.78 + 0.22 * ophShade); // Mid/Low：叶团乘子均值化消去
diffuseColor.rgb *= ophMul;
`;

/** fan 叶域体组装（基色 = leaf 深绿；档位差在色层段） */
const fanLeafBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? ophLeafHead(v3(leafLinear)) + OPH_LEAF_VAR + OPH_LEAF_CLUMP + OPH_LEAF_SHADE + OPH_LEAF_VEIN + OPH_LEAF_MUL_HIGH + OPH_LEAF_BACK
    : ophLeafHead(v3(leafLinear)) + OPH_LEAF_VAR + OPH_LEAF_SHADE + OPH_LEAF_MUL_SIMPLE + OPH_LEAF_BACK;

/** 葶系统卡合成（变奏 + shade——小型披针苞弱表达位：缘带不建〔志书无膜质缘
 *  句——absence〕，变奏 + shade 承载；三档同体） */
const bractCardBody = (): string => /* glsl */ `
// ophiopogon:bract —— 苞片 SDF 裁切 + 基色（鳞状-披针形小苞——葶系统卡单卡种〔裸葶零茎生叶〕；u = 卡内横向坐标 + v 域原始坐标）
float ophLw; float ophLv; float ophLh;
float ophAlpha = ophBractAlpha(vUv, vLeafRand, ophLw, ophLv, ophLh);
diffuseColor.a = ophAlpha;
ophCardAlpha = ophAlpha;
diffuseColor.rgb = ${v3(bractLinear)}; // 苞绿基色（绝对赋值——色锚单源）
${OPH_LEAF_VAR}${OPH_LEAF_SHADE}vec3 ophMul = ophHue * ophLuma * (0.80 + 0.20 * ophShade); // 苞片变奏 + shade（小苞弱表达位）
diffuseColor.rgb *= ophMul;
`;

// ── 果域体（default 卡专属段）──────────────────────────────────────────────────

/** 果域头（alpha 调用——三档同体；u = 卡内坐标零重建链） */
const OPH_FRUIT_HEAD = /* glsl */ `
// ophiopogon:fruit —— 果序蓝点盘卡 SDF 裁切（序级统计盘——逐果小卡卡内坐标〔零 s_c 锚零重建链〕；果卡域，冻结 v 契约消费）
float ophFr; float ophFh;
float ophAlpha = ophFruitAlpha(vUv, vLeafRand, ophFr, ophFh);
diffuseColor.a = ophAlpha;
ophCardAlpha = ophAlpha; // 跨 include 域变量（透光消费）
`;

/** 果域色合成·High（**钴蓝主锚 + 同果深浅双谱 + 光泽高光色层**——色锚常量 =
 *  OPHIOPOGON_PRESET_COLOR_ANCHORS 单源直进 GLSL 绝对赋值〔profile 上游〕；
 * 双谱 = aLeafRand 统计谱 luma 双谱〔hue 不摆——蓝紫漂移禁〕；光泽 = 盘心亮
 * → 盘缘暗的球面读向〔opalescent or metallic blue NC State〕） */
const OPH_FRUIT_COLOR = /* glsl */ `
float ophFLuma = 0.86 + 0.24 * fract(ophFh * 7.31); // 同果深浅双谱（aLeafRand 统计谱——钴蓝域内 luma 双谱；单色主锚裁定〔熟度绿端不建人口键〕）
vec3 ophFCol = ${v3(fruitLinear)} * ophFLuma; // 钴蓝主锚 × 双谱
ophFCol *= mix(1.06, 0.90, smoothstep(0.45, 1.0, ophFr)); // 光泽高光读向（盘心亮 1.06 → 盘缘暗 0.90——opalescent/metallic blue 球面读向色层；High only）
diffuseColor.rgb = ophFCol;
`;

/** 果域色合成·Mid/Low 简版（**光泽色层随档去**〔近景位〕+ 双谱统计保留——远
 *  读钴蓝身份主承载；盘 alpha 与 High 逐字同体） */
const OPH_FRUIT_COLOR_SIMPLE = /* glsl */ `
float ophFLuma = 0.86 + 0.24 * fract(ophFh * 7.31); // 双谱统计保留（远读钴蓝身份）
vec3 ophFCol = ${v3(fruitLinear)} * ophFLuma;
diffuseColor.rgb = ophFCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight）。**fan 叶域
 *  0.28 草质薄叶透**（值域链：camellia 0.18 厚革质 < nerium 0.185 < syringa
 *  0.192 < nandina 0.24 薄革质 < iris 0.30 ＝ hem 0.30 草质带 < **本例 0.28
 *  深绿荫生端微收**〔密丛毯读向裁量记档——深绿叶色素更浓 vs hem/hem 同判
 *  亮绿 0.30 微降〕）+ 深绿透光色；葶系统卡 0.24 草质；果域 **0.10 浆果汁液
 *  微透**（亚像素弱档——蓝透光色）。
 */
const OPH_TRANSLUCENCY_DEFAULT = /* glsl */ `
// ophiopogon:canopy —— 背光透射（域分档 v 路由：fan 叶域 0.28 草质薄叶 / 葶系统卡 0.24 / 果域 0.10 浆果微透）
#if NUM_DIR_LIGHTS > 0
  float ophBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float ophTransVar = 0.55 + 0.45 * fract(vLeafRand * 8.913 + 0.41); // 逐卡透光强度变奏（main 顶层声明：跨 include 域可见）
  if (vUv.y >= ${fmt(FRUIT_BASE)}) {
    outgoingLight += vec3(0.30, 0.45, 0.95) * directionalLights[0].color * pow(ophBackF, 3.0) * ophTransVar * ophCardAlpha * 0.10; // 果域浆果微透（钴蓝透光色——汁液读向弱档）
  } else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
    outgoingLight += vec3(0.58, 0.86, 0.28) * directionalLights[0].color * pow(ophBackF, 3.0) * ophTransVar * ophCardAlpha * 0.24; // 葶系统卡草质透
  } else {
    outgoingLight += vec3(0.50, 0.82, 0.32) * directionalLights[0].color * pow(ophBackF, 3.0) * ophTransVar * ophCardAlpha * 0.28; // fan 叶域草质薄叶透（深绿荫生端透光色——vs hem 亮绿 (0.62,0.90,0.26) 微收）
  }
#endif
`;

/** foliage 版透射（fan 叶域 only——葶系统/果域分支不编译；canopy 单式取叶域 0.28——3c 转录源） */
const OPH_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// ophiopogon:canopy:foliage —— 背光透射（fan 叶域 only——foliage 卡零葶系统）
#if NUM_DIR_LIGHTS > 0
  float ophBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float ophTransVar = 0.55 + 0.45 * fract(vLeafRand * 8.913 + 0.41);
  outgoingLight += vec3(0.50, 0.82, 0.32) * directionalLights[0].color * pow(ophBackF, 3.0) * ophTransVar * ophCardAlpha * 0.28;
#endif
`;

// ── 葶管（实心组）配方主体（<map_fragment> 后注入）──────────────────────────────

/** 葶管域：平滑低纹理微变 ±4%（High/Mid 共用——**皮语言组不设**的材质侧
 *  落位：葶面即材质色〔葶无色直句 Inferred 工程档〕；无枝龄门控〔当季单轴
 *  无老化段——iris/hem 同判第三例〕；零沟脊/零皮孔/零毛被〔光滑 + 藏叶下
 *  亚像素判例〕；Low 保留面的唯一采样） */
const OPH_SCAPE_TONE = /* glsl */ `
float ophTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(77.9, 33.1)); // 平滑低纹理微变 ±4%（葶面光滑——零皮孔零沟脊零毛被；偏移盐与先例去相关）
`;

/** High：合成（平滑微变 + 基部微暗——0.02–0.09m 近丛带 = 0.225m 锚等比〔hem
 *  0.10–0.42/1.075 同比〕低调弱档） */
const OPH_SCAPE_MUL = /* glsl */ `
vec3 ophScapeMul = vec3(0.96 + 0.08 * ophTone); // 平滑微变
ophScapeMul *= mix(vec3(1.0), vec3(0.90, 0.91, 0.90), (1.0 - smoothstep(0.02, 0.09, vTreePos.y)) * 0.35); // 基部微暗（0.02–0.09m 近丛带——0.225m 锚等比〔hem 0.10–0.42/1.075 同比〕，低调弱档）
diffuseColor.rgb *= ophScapeMul;
`;

/** Mid：合成（平滑微变——基部微暗随档去） */
const OPH_SCAPE_MUL_MID = /* glsl */ `
vec3 ophScapeMul = vec3(0.96 + 0.08 * ophTone);
diffuseColor.rgb *= ophScapeMul;
`;

/** Low：合成（色调均值化，零噪声采样） */
const OPH_SCAPE_MUL_LOW = /* glsl */ `
diffuseColor.rgb *= vec3(1.0); // 色调均值化（±4% 微变远距不可辨；葶深绿单色 = 远距剪影项）
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（三卡域 v 路由——fan 细线叶卡 ∥ 葶系统卡〔苞片单卡种：鳞状-披针
 * SDF + 苞绿〕∥ 果序蓝点盘卡〔herb 族果卡线首例〕）。preset 双路由（冻结
 * 接口）：缺省/'default'/未知 id = default **盛果观果身份卡**（观果子域卡序
 * 反转惯例——散布恒 default 即盛果〔果期 8-9 月主窗 + 跨年宿存侧证——季节
 * 诚实性记档归 profile 裁定 6〕；**三卡域全配方**）；'foliage' = 纯叶常绿
 * 丛簇态（**fan 叶域 only——葶系统/果域分支不编译 = 材质键控兜底**；结构性
 * 关闭由几何保证〔scapeClosesAtAlt 型〕）。level 分档（缺省 'high'）：Mid =
 * 果域去光泽色层 + 去叶团/纵脉（**透射 High/Mid 保留**——逆光草质薄叶中距
 * 读向；粉绿全档保留）；Low = 去透射，片元零噪声。**叶/苞/盘 SDF 单变体三档
 * 同体**（全缘/统计盘 ⇒ 无 alpha 档差位——档差全在色层）。风动两卡种档两卡
 * 同源不动（快颤经 uv.y 域 3.0 阈值卡种路由——fan 细线叶卡大摆幅档）。
 * 底参：default 基色 OPHIOPOGON_FRUIT_CARD_COLOR 钴蓝（default 主读向盛果
 * 身份——记账位，GLSL 域内绝对赋值）/ foliage OPHIOPOGON_LEAF_CARD_COLOR
 * 深绿 / m 0 / r **0.46 光滑微泽**（「光滑无毛」NC State Hairs No——草叶
 * 光滑带）/ DoubleSide（卡面双面可见——背面糙度 +0.04 物理面处理 + 粉绿
 * 弱 tint 色层）/ alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为
 * 记账位（GLSL 域内绝对赋值）。
 */
export function createOphiopogonCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: OphiopogonMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? OPHIOPOGON_FRUIT_CARD_COLOR : OPHIOPOGON_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.46, // 光滑微泽（Hairs Present: No NC State + 深绿光滑带）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const fruitColor = level === 'high' ? OPH_FRUIT_COLOR : OPH_FRUIT_COLOR_SIMPLE; // 光泽色层只在近景 High（双谱统计三档保留——远读钴蓝身份主承载）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness 消费——块外声明防作用域遮蔽）
  const domainVars = 'float ophCardAlpha = 1.0; float ophClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// ophiopogon:canopy —— 三卡域 v 路由（fan 细线叶卡 ∥ 葶系统卡〔苞片单卡种〕∥ 果序蓝点盘卡——阈值 ${fmt(V_LEAF_SCAPE)}/${fmt(FRUIT_BASE)} 冻结 v 契约派生；盛果身份卡全链；全卡种 u = 卡内横向坐标〔014.1 族规范——本资产零方案 A 重建零 s_c 锚〕）
${domainVars}if (vUv.y >= ${fmt(FRUIT_BASE)}) {
${OPH_FRUIT_HEAD}${fruitColor}
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
${bractCardBody()}
} else {
${fanLeafBody(level)}
}`
    : /* glsl */ `
// ophiopogon:canopy:foliage —— fan 叶域 only（纯叶常绿丛簇态——葶系统全链结构性关闭由几何保证，v ≥ ${fmt(V_LEAF_SCAPE)} 分支不编译 = 材质键控兜底；fan 叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${fanLeafBody(level)}`;
  // 两面糙度差（背面 +0.04 物理面处理）全档保留——细线叶两面糙度微差非色差（粉绿 tint 在色层 OPH_LEAF_BACK）
  const leafRoughHigh = 'clamp(0.46 + (ophClumpR - 0.5) * 0.04 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.46 + (1.0 - float(gl_FrontFacing)) * 0.04, 0.05, 1.0)';
  const leafRough = level === 'high' ? leafRoughHigh : leafRoughSimple;
  const roughness = isDefault
    ? `if (vUv.y >= ${fmt(FRUIT_BASE)}) {
  roughnessFactor = 0.32; // 浆果钴蓝光泽（opalescent/metallic blue——比 nandina 蜡质 0.40 亮泽两档）
} else if (vUv.y >= ${fmt(V_LEAF_SCAPE)}) {
  roughnessFactor = 0.52; // 草质苞片（小苞微哑端）
} else {
  roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙 +0.04
}`
    : `roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面微糙（foliage）`;
  const transl = isDefault ? OPH_TRANSLUCENCY_DEFAULT : OPH_TRANSLUCENCY_FOLIAGE;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${OPH_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽消费面（风前 position——图案不随风游走）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${OPH_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}
${OPH_LEAF_SDF}
${isDefault ? `${OPH_BRACT_SDF}\n${OPH_FRUIT_ALPHA}` : ''}`,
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
  material.customProgramCacheKey = () => `ophiopogon:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  return material;
}

/**
 * 葶管材质（实心组）：**皮语言组不设的材质侧落位**（器官账目判定——草本无
 * 皮；葶面即材质色〔iris/hem 同判第三例〕）。scape 深绿 0x284a2d 光滑单色
 * （葶无色直句 Inferred 工程档——**无枝龄门控**〔当季单轴无老化段语义，vs
 * nerium 枝龄两段式差分〕）+ 平滑微变 ±4% + 基部微暗（High 低调弱档
 * 0.02–0.09m 带——0.225m 锚等比）。零皮孔/沟脊/毛被（光滑 + 藏叶下亚像素
 * 判例——absence 测试锁）。level 分档（缺省 'high'）：Mid 去基部微暗；Low
 * 色调均值化零噪声采样。风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层
 * 天然不作用——**低出短管近零**〔裁定 9〕）。**不随 preset（两卡同渲葶管
 * ——几何级分源归 3a；foliage 几何下葶管组不存在 = 材质无害多余件）**；
 * FrontSide 闭合实体（无裁切无 alphaTest）。底参：scape 深绿（记账位——
 * GLSL 域内绝对赋色；profile 单源）/ m 0 / r **0.55 光滑端**（光滑圆截面
 * 细管——iris/hem 0.55 同值带〔草茎 vs 木干的光泽差〕）。
 */
export function createOphiopogonScapeMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: OPHIOPOGON_SCAPE_COLOR, // 葶深绿（记账位——GLSL 域内绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.55, // 光滑端（草茎光滑圆截面——微哑于木干档）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 微变域 = 葶管自身 uv（几何侧 unwrap）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const scapeBody = level === 'low'
    ? OPH_SCAPE_MUL_LOW // Low：零噪声采样（色调均值化）
    : level === 'mid'
      ? OPH_SCAPE_TONE + OPH_SCAPE_MUL_MID
      : OPH_SCAPE_TONE + OPH_SCAPE_MUL;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${OPH_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${OPH_WIND}`,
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
diffuseColor.rgb = ${v3(scapeLinear)}; // 葶深绿基（绝对赋值——光滑单色；色锚单源）
${scapeBody}`,
    );
  };
  material.customProgramCacheKey = () => `ophiopogon:scape${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：ophDepthAlpha 四路域路由
 * （**v < 葶系统卡起点 细线叶 SDF〔fan 域〕/ [3.0, 6.0) 苞片 SDF〔葶系统卡〕
 * / [6.0, 7.0) 葶管实心 / v ≥ 7.0 果盘 SDF〔果域〕**——域 + rand 双守卫；
 * **无 abs 守卫位**——全卡种卡内坐标零 signed 锚）+ alphaTest 0.5。**深度
 * 片元不挂噪声库**——SDF 字符串零 facVnoise 引入（保护性约束）。**本资产
 * 深度零重建链**（无花卡方案 A——vTreePos/vCardNrm 均不需：三 SDF 全卡内
 * uv 域工作，唯一 varying = vLeafRand 与表面同名同值——SDF 单一来源前提）。
 * 葶管守卫：rand ≡ 0 → step(0.0001) mix 实心 + 域守卫（platanus 恒等
 * attribute 实心守卫先例）。**不随 preset 分叉**（两卡共享深度链——foliage
 * 几何下葶系统/果域分支 = 无害死码；Runtime 跨卡共享一份，koe「深度色无关」
 * 先例同款）。风动位移不进 depth pass（静态影取舍，沿先例）；影 pass 侧向
 * 由 shadowMap 按主材质 DoubleSide 覆写为双面；alphaTest 由 shadowMap 按主
 * 材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createOphiopogonCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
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
${OPH_LEAF_SDF}
${OPH_BRACT_SDF}
${OPH_FRUIT_ALPHA}
${OPH_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = ophDepthAlpha(vUv, vLeafRand); // 四路域路由：fan 细线叶 / 葶系统卡苞片 / 葶管实心 / 果盘（冻结 v 序派生——管前果后结构性锁定）`,
    );
  };
  material.customProgramCacheKey = () => `ophiopogon:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（scape / canopy / canopyDepth 为 3a 侧声明的冻结件名——契约序 [葶管, 冠卡] 归 asset 入口 build；命名沿 iris/hemerocallis { scape; canopy; canopyDepth } 同构〔草本无 bark → scape〕） */
export interface OphiopogonMaterialsBundle {
  scape: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildOphiopogonMaterials(level, preset) → { scape; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 iris/hemerocallis/nandina 对应函数同构（冻结接口）：
 * canopy 随 preset 双路由（default/foliage——default = 盛果三卡域全配方 /
 * foliage = fan 叶域 only 键控兜底；叶 SDF 与叶色跨 preset 恒同）；scape 无
 * preset 参（葶管不随卡——两卡同渲葶管，几何级分源归 3a；foliage 几何下葶管
 * 组不存在 = 材质无害多余件）；canopyDepth 不随 preset 分叉（两卡共享深度链
 * ——foliage 几何下葶系统/果域分支 = 无害死码）。每次调用三件全部 new（D17
 * 所有权随调用移交，禁止模块级共享对象——缓存 dispose 语义）；level 缺省
 * 'high'。
 */
export function buildOphiopogonMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): OphiopogonMaterialsBundle {
  return {
    scape: createOphiopogonScapeMaterial(level),
    canopy: createOphiopogonCanopyMaterial(level, preset),
    canopyDepth: createOphiopogonCanopyDepthMaterial(level),
  };
}
