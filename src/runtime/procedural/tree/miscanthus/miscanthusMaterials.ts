/**
 * runtime/procedural/tree/miscanthus/miscanthusMaterials —— 芒（园艺语境
 * 泛称「芒草」；*Miscanthus sinensis* Andersson，禾本科 Poaceae（= Gramineae
 * 异名同科）芒属——项目新科第七位，asset_herb_miscanthus）长带状禾草 fan 叶
 * 卡 / 秆顶序级穗面卡 / 秆管 / 冠卡影深度材质（T015.7 Step 3b，**草本族第七
 * 成员材质实例·轻轨常轨第五例 + 芒属首例 + 穗轴形态语言族内首例〔花型谱系
 * 第十六式「圆锥穗系羽穗卡」——序级真比例整序大卡首例〕+ 长带状禾草叶 SDF
 * 第七位 + 第八绿中绿-灰绿带粉霜端 + 银白穗色轴第七位（穗双色 posHash 门）
 * + 风动禾草高摆幅端**）：禾草双层株型（fan 密丛 96 卡 + 秆穗高出层 6 序）
 * 的两卡域材质：**长带状禾草叶 SDF**（族内叶形谱第七位——剑 12.5-15 / 带
 * 26-36 / 细线 60-120 / 宽卵 1.2-2.0 / 长圆 1.3-3.5 / 细线二 60-100 后长带
 * 状 30-55 中间带：近等宽带 + **基部渐窄收鞘**〔FOC「基部渐窄或圆」+ 鞘抱
 * 读向——vs hem 带状基端满宽高原的带状近邻差分〕+ 顶端渐尖〔apex 渐尖带
 * 0.28-0.40 × 凸渐尖指数〕+ **中肋显著凸起**〔FOC midrib prominent 直句
 * ——SDF 中轴归一通道 + 伪浮雕色层脊线弱表达 + **中肋乳白亮线色层**〔园艺
 * 共识 Inferred 档——沿叶长中轴乳白亮线正背面一致；色源 = leaf×spikeSilvery
 * 两锚派生零新 hex〕〕+ **缘细锯齿 scabrid absence**〔双源直证但消费距离
 * 不可见——沿 oph 判例，alpha 与色层双零，测试锁〕+ **叶背白粉 glaucous
 * 两面微色差弱档**〔FRPS「下面疏生柔毛及被白粉」——背面微亮灰白 tint +
 * 背面糙度 +0.03；vs zeph terete 同判记档（zeph 仅糙度）更弱半档〕+ **第八
 * 绿 leaf 0x8aa878**〔中绿-灰绿带粉霜端——R−B = +18 微黄尾 + G−R = 30 低
 * 饱和 + luma ≈154 中亮；族内叶绿八重互异逐位核验注释见 profile 色锚表；
 * hue 变奏两端钳绿轴**禁黄绿外推**（暖端 R 抬升 ≤ +3%——族内最黄尾已归
 * hosta/iris）〕）+ **序级穗面卡 SDF 第十六式「圆锥穗系羽穗卡」**（穗域
 * [7.0, 9.95]——**整序 1:1 大卡**〔序 15-40cm 大型丝毛体即视觉主体——vs
 * hyl 花点统计卡〔1cm 小花 × 40 密簇〕的整序大卡差分〕：**开展扇形穗轮廓**
 * = 主轴延伸中脊〔misAxis 半宽带 + 轴延伸位 ≤ 0.52——FOC「主轴延伸至花
 * 序中部以下」≤1/2 序长的种界判据轮廓位（vs 五节芒 >2/3）〕+ 两侧放射展开
 * 楔形包络〔开展角 60-100° 工程域的卡幅端 + 序顶穹收圆钝——枝端穹顶〕+ **放射分枝梳
 * 齿条带 14 条**〔racemeLineCount organ 单源——带位 = 卡幅归一横向坐标
 * 〔**免 atan 的放射梳齿等价**：线性楔形包络下带位 ∝ 角位——扇收束于基〕
 * + **小穗点阵 6 点/带 = 84 点/卡**〔spikeletDotsPerRaceme organ 单源；
 * 点位带内单侧偏移——「小穗沿小枝单侧排列、梳齿状」S1 双问直证读向；
 * 点隙透空 0.42——羽穗绒透观感〕〕+ **丝毛边缘蓬松**〔穗缘毛缘噪声外扩
 * ——基盘丝状毛 5-8mm 超小穗的羽穗蓬松观感主锚；silkEdgeStrength 0.60
 * organ 单源 × 毛缘噪声 ±9% 幅；**影 pass 毛缘软 = SIMPLE 坡宽 0.10 承载
 * （噪声不进深度——影 pass 不吃噪声族判例）**〕+ **膝曲芒细丝微表达**
 * 〔awnBrown 色层 × 0.30 弱强度 × 每带 ~50% 载芒 × 径向外端带——亚像素
 * 零承诺档，色层位非 alpha 位〕+ **穗双色 posHash 门**〔newSpikeFraction
 * 0.35 organ 单源——raw aLeafRand 直读 ≤ 0.35 → 粉紫新穗端 spikeCopper /
 * 余 0.65 银白成熟端 spikeSilvery；**色层路由非几何二态**（hyl 蕾-开门先
 * 例同构——门在色层路由层零 rng）〕+ 穗面 alpha = 扇形包络 × 梳齿点阵调
 * 制（毛缘软过渡坡宽 0.05））+ **秆管材质**（stem 0x7f9668 粗秆绿-微灰光
 * 滑〔**光泽差分位**：秆光滑微泽 r 0.52 vs 叶粉霜微哑 r 0.48 的器官对比
 * ——「秆微暖微深同调差分」profile 锚注释的糙度侧落位〕+ 平滑微变 ±4% +
 * 基部微暗 High + **节弱表达记档 = 节间纹理 absence**〔节远读不可辨——
 * 测试锁〕+ **秆管透射 0.12 低透**〔厚壁实心秆（FOC solid 直证）长光程端
 * ——scape 材质透射注入 hyl 0.20 后第二例〕）+ 风动禾草高摆幅端（fan 叶
 * 摆幅族内最高端 0.070 + 穗头摇曳高频低幅 + 秆管 aBend 恒 0——aSeed/aBend
 * 契约字段零改动）。
 *
 * 【域路由组织（冻结 v 契约三域——阈值消费五处：canopy 分支 / 深度三路 /
 *   风动路由 / 透射 / 叶 SDF 域内归一）】**v 域卡组三域** = fan 叶域
 *   [0.0, 2.97] ∥ 秆管域 [6.0, 6.97] ∥ 穗面卡域 [7.0, 9.95]（**葶系统卡域
 *   [3.0, 6.0) 本例空置**——branchT/caulineLeafT 双空数组的域位空置死区零
 *   卡零采样；阈值 6.0/7.0 + span 2.97/0.97/2.95 与 iris/hemerocallis/
 *   ophiopogon/hosta/zephyranthes/hylotelephium 族先例逐位同构；tube =
 *   皮域原生同址〔D49 #4 禁改写〕⇒ 穗面卡域恒后置——域序结构性锁定）。
 *   canopy 分支两路（v ≥ 7.0 穗面卡 ∥ else fan 叶卡）；深度三路（v < 6.0
 *   叶 SDF〔v ∈ [3.0, 6.0) 死区无害〕/ [6.0, 7.0) 秆管实心 / v ≥ 7.0 穗面
 *   卡 SIMPLE）；风动路由 step(7.0)（fan 叶 ∥ 穗面卡两档；秆管域 aBend ≡ 0
 *   恒静）；透射域路由 7.0（穗面卡 0.36 ∥ fan 叶 0.29）+ 秆管独立注入
 *   （scape 材质）。**零 fat 补偿**（观花族公共修整类 absence 记档——序级
 *   大卡 15-40cm 非微卡侵蚀端：@M3-M8 数百 px 级，无花点微卡 @M3 ≈5px 的
 *   A2C 侵蚀形态；fan 叶窄条带沿族判例（oph 细线更窄同零补偿）——测试锁
 *   '+fat' absence）。
 *
 * 【冻结接口记档（3a 并行对账基准——派遣简报六项逐位）】
 *   ① **色锚单源** = profile MISCANTHUS_PRESET_COLOR_ANCHORS 七键（leaf
 *      0x8aa878 / stem 0x7f9668 / spikeSilvery 0xd8d5cc / spikeCopper
 *      0xc59a92 / crownBlossom 0xabbb9b / crownFoliage 0x9fbe8c / awnBrown
 *      0x99795b）——**3b 定档零微调记档**（工程候选值七键逐位采纳：第八绿
 *      互异核验 / 穗双端 NCS 谱位 / 秆同调差分均已在位，无回调需求）；键集
 *      与单源结构不变；材质侧五键消费〔crownBlossom/crownFoliage = 3c 冠色
 *      行消费面本文件零 GLSL 消费〕；
 *   ② **v 域**：**3a 已并行落地——DAG 翻转为几何单源 import 再导出**
 *      （合并对账 2026-10-27 收口：fanLeaf [0.0,2.97] / tube [6.0,6.97] /
 *      plume [7.0,9.95] 三域值与中断期本地冻结值**逐位一致零回调**；差分
 *      两项从 3a：字段名 flower→**plume**（序级器官卡命名）+ **scapeCard
 *      [3.0,5.95] 域位正式保留**〔空置——branchT/caulineLeafT 双空零卡零
 *      采样，域留沿族序〕）；测试锁 re-export 恒等；
 *   ③ **穗双色门** = newSpikeFraction 0.35 organ 单源 posHash 阈值门
 *      （**3a 几何不读——3b 独占消费**；raw aLeafRand ≤ 0.35 → spikeCopper
 *      粉紫新穗端 / else spikeSilvery 银白成熟端）；
 *   ④ **attribute**：aSeed/aBend 沿族契约；穗面卡 aBend = 秆顶随动语义
 *      （风动路由——穗头摇曳档 + 整丛缓摆 h² 顶权共构）；fan 叶卡 aBend
 *      卡基 0 → 尖权重（hw 家族公式 3a）；穗面卡 aLeafRand = posHash raw
 *      值〔双色门 raw 直读〕；秆管组 aLeafRand/aBend 恒 0；
 *   ⑤ **深度材质**：SDF alpha 与表面材质共享同一 GLSL 字符串（shadow-
 *      visual-sop §1.4）三档同式（SIMPLE 坡宽 0.10 毛缘软——影 pass 投影
 *      毛缘软；零噪声进深度）；
 *   ⑥ **材质键分档**：customProgramCacheKey 档位唯一（族先例惯例——
 *      12 键全异，见分档记档节）。
 *
 * 【风动两层——草本档·禾草高摆幅端（Step 1 裁定 8 落位；aSeed/aBend 契约
 *   字段零改动）】整丛缓摆 ~1.25Hz / 顶梢 ~9cm（**体量最大端 1.50m + 细长
 *   拱垂柔叶**：摆幅 **0.092**——相对摆幅 **6.13%**〔0.092/1.50——候选带
 *   5.5-6.5% 内定档：oph 6.2% / hosta 5.8% / hem 5.6% / iris 5.1% / zeph
 *   4.9% / hyl 4.4% 后**族内最高端续探**——禾草柔叶高摆幅端〕；频率
 *   **1.25**——体量最大端轻质量长叶慢摆低档〔1.2-1.6Hz 带下段：1.5m 大丛
 *   质量档——vs iris 1.60 小丛 / hem 1.35 中体量〕）+ 卡级快颤**两档域路由**
 *   （uv.y 阈值 7.0 = 冻结 v 契约派生）：**fan 叶卡 = 族内最高端 5-8 rad/s
 *   × ≤70mm**（96 张长带状柔叶铰接摆——幅值 0.070〔iris ≤26/hem ≤42/
 *   hosta ≤48 后上探 60-80mm 候选带中值；aBend 卡基 0 → 尖权重契约实值
 *   〔3a hw 家族公式〕〕+ 频率带 5.0+3.0〔**长叶慢摆**——40-75cm 柔叶质量
 *   大频带下移，vs hem 6-10 / zeph 9-13〕）∥ **穗面卡 = 穗头摇曳档 9-14
 *   rad/s × ≤6mm**（秆顶随动语义——微幅高频晃动 0.006〔穗头摇曳观感——
 *   观赏草风动核心读向；整丛缓摆 h² 顶权承载秆顶位移（秆顶 0.92-1.00×h
 *   ⇒ 顶权近满）+ 本档高频微晃共构〕）；**秆管域 aBend 恒 0 恒静**（粗秆
 *   低柔度——hyl 同判沿承：Ø 5.3-7.9mm 实心粗秆的弹性摆动由整丛缓摆承载）。
 *   aSeed 个体相位，hash 常数 113.729/67.417（与先例相位流去相关）。
 *   **树高锚 1.50m 同源**（×0.66667——profile slot-0 heightDomain [1.20,
 *   0.60] 域中值直读〔族内最大端新高锚〕；3c 实测后偏差 >2% 归校准轮同步
 *   回调）。风动两档两卡同源不动（档间/卡间风相位一致 = 身份一致）。
 *
 * 【MISC_WIND 十常数清单（3c species registry 消费转录源——canopy 单式取
 *   default 卡位 fan 叶卡 96 ⊂ 卡面 102 多数档常数转录）】
 *   ① 树高锚 1.50 m（倒数 0.66667——species 表/漂移锁同源）；② 缓摆摆幅
 *   0.092（相对摆幅 6.13% 禾草高摆幅端）；③ 缓摆频率 1.25 Hz 级；④ 整丛
 *   相位 hash 常数 113.729（偏移 4.3）；⑤ 快颤相位 hash 常数 67.417（偏移
 *   5.2）；⑥ fan 叶卡幅值 0.070（≤70mm 族内最高端）；⑦ 穗面卡幅值 0.006
 *   （≤6mm 穗头摇曳）；⑧ 频率带 fan 5.0+3.0（5-8）/ 穗面卡 9.0+5.0（9-14
 *   rad/s）；⑨ 风标 (0.894, 0.447) + 下垂分量 0.15 + 法线扑 0.9；⑩ v 域
 *   路由阈值 7.0（fan 叶 ∥ 穗面卡两档分界——冻结 v 契约派生）。
 *
 * 【透射三域——丝毛穗面族内新高（值域链记档）】**穗面卡 0.36 丝毛高透**
 *   （基盘丝状毛半透明穗面观感——**族内新高**：hosta 0.32 大薄叶后上探
 *   〔0.34-0.40 候选带中值定档〕；银白暖透光色）∥ **fan 叶 0.29 禾草叶
 *   中透**（0.28-0.30 候选带中值——细长薄叶草质带〔hem/iris 0.30 近邻〕；
 *   灰绿透光色）∥ **秆管 0.12 低透**（0.10-0.14 候选带中值——厚壁实心秆
 *   长光程端〔FOC solid 直证〕；scape 材质独立注入〔hyl 0.20 茎管注入先例
 *   后第二例〕；微绿透光色）。
 *
 * 【银白穗端短波吸收修适用记档（D30 校准轮——活体证伪 3b「不适用」预判）】
 *   银白穗端 spikeSilvery 0xd8d5cc = 弱染色近白端（luma ≈213 + spread r−g
 *   = +3 低饱——hyl 冷粉适用广义化先例沿承）：**Step 3c/4 活体实测翻冷实证
 *   = 适用**（M8 silveryMean (166.5,191.7,187.9) **b−r +21.4** / 近帧 2m
 *   (180.8,198.6,201.1) **b−r +20.3** 系统性翻冷——锚为微暖灰白 r−b +12，
 *   活体反转约 32 = day IBL 短波污染〔gardenia 未修 +38 冷白同构·幅度约
 *   半〕）⇒ 3b「不适用」预判记档依据（丝毛绒面高粗糙度散射端 + 双色混生
 *   谱暖端占 35%）**被证伪**——双色门铜端绕过后银白端暴露面与 hyl 冷粉纯
 *   端同构。gardenia→hosta→zeph→hylotelephium→**本例银白穗端第五消费者**
 *   〔herb 第四强制消费·银白谱位首例〕。warm 层注入
 *   （MISC_PLUME_WARM_ABSORB——lights_fragment_end 后 append）+ '+warm' 键
 *   （default 三档 +dither+warm）；**铜端绕过**（spikeCopper r−g +43 暖端
 *   饱和色不经衰减路径——双色门 copper 侧罩排除〔gardenia「色锚不经此路」
 *   + hyl 蕾/紫药绕过同构〕）+ **芒丝按混入量部分绕过**（awnBrown R−B +62
 *   暖棕端 × 0.30 弱强度亚像素档——罩削减量 = 色合成 mix 混入量逐位对应，
 *   全绕过会在芒丝外端带产生罩 1→0 跳变色带，判定记档）+ 直射零触碰 +
 *   深度链零影响（SDF alpha 不变）。
 *
 * 【分档记档（3+1 工厂；canopy 键维度 = level × preset = 6 键，scape/depth
 *   = level 各 3 键——全 12 键互异）】
 *   - canopy default：穗域 High = 羽穗全形（扇形包络 + 主轴中脊 + 梳齿 14
 *     条带 + 小穗点阵 84 点 + 毛缘噪声外扩 + 膝曲芒丝微表达 + 穗双色门）/
 *     Mid·Low 穗域 SIMPLE（**序级楔形剪影 + 坡宽 0.10 毛缘软 + 卡级双谱
 *     统计 + 穗双色门保留**——远读银白/粉紫混生谱身份主承载）；fan 叶域
 *     三档同体 SDF（**缘 scabrid 不进 alpha 与色层 ⇒ 无 alpha 档差位**）
 *     + 色层档差（High = 叶团 + 中肋亮线 + 伪浮雕脊线 + 背面粉霜 / Mid·Low
 *     去叶团/中肋/脊线〔背面粉霜微色差与糙度全档保留——两面读向〕 /
 *     Low = 去透射片元零噪声）；'+dither'（fade 一层）+ '+warm'（D30 校准
 *     轮银白穗端短波吸收——第五消费者·herb 第四强制消费，铜端/芒丝绕过）
 *     ——default 三档 '+dither+warm'（穗面分支三档同式注入：SIMPLE 档银白
 *     端同一 day IBL 蓝谱暴露）。
 *   - canopy foliage：fan 叶域三档与 default 逐字同源（叶色两卡同源冻结）；
 *     穗面卡域分支不编译（键控兜底——结构性关闭由几何保证〔穗面卡候选足额
 *     生成后不进 buffer，rng 恒等不破——scapeClosesAtAlt 标准型〕）；**秆管
 *     = scape 材质 default 单卡消费**（foliage 管面恒 0——vs hyl 例外行两
 *     卡恒在的分置记档沿 profile；材质侧无预设参）。
 *   - scape：High = 平滑微变 + 基部微暗 + 透射 0.12；Mid = 平滑微变 + 透射
 *     （去基部微暗）；Low = 色调均值化零噪声采样 + 去透射。
 *   - depth：长带叶 SDF + 穗面卡 SIMPLE 两函数三档同体 + 秆管实心（不随
 *     preset 分叉——两卡共享深度链，foliage 几何下穗面卡域分支 = 无害死码，
 *     koe「深度色无关」先例同款）。
 *   - customProgramCacheKey：'miscanthus:canopy'[:level][:preset]（default
 *     三档 × '+dither+warm' / foliage 三键 × '+dither'）+ 'miscanthus:scape'
 *     [:level]+dither + depth 3 键裸 = 12 键全异（+warm 只改 default 三档
 *     键尾字符串——键计数 12 维持，hyl 校准轮同构）。
 *
 * 【成本记账（10 万实例每像素纪律，hash21=1× / vnoise=3× 口径）】
 *   - canopy High default 片元（域互斥取最重）：叶路径 = 长带 SDF（pow×2 +
 *     smoothstep + min ≈ 4×）+ 色合成（变奏/shade/中肋亮线/粉霜 ≈ 3×）+
 *     叶团 1× vnoise 3× ≈ **10×**；穗面路径 = 扇形包络（pow + smoothstep
 *     ×2 + max ≈ 3.5×）+ 梳齿/点阵（fract/floor/length ≈ 5×）+ 毛缘 1×
 *     vnoise 3× + 色合成（双色门/芒丝 ≈ 1.5×）+ warm 修（D30 校准轮——
 *     lights 段 2× mix 纯 ALU ≈ +1×）≈ **14×** → 取 **14×**（穗
 *     面路径最重——穗面卡仅 6 面/丛簇屏占小端，族成本纪律内）；Mid ≈ 6× /
 *     Low ≈ 4×；
 *   - scape High/Mid 片元 = 1× vnoise + ALU ≈ **4.5×**（透射注入纯 ALU
 *     +0）/ Low ≈ 1×；
 *   - 深度片元 = 长带叶 SDF + 穗面 SIMPLE 纯 ALU ≈ **5.5×**（SIMPLE 楔形
 *     含 pow + smoothstep 链），**零噪声采样**；
 *   - 顶点 = 两次 sin + 一次法线乘 + 卡种域开关 mix，无循环。**全资产零
 *     atan**（扇形梳齿 = 卡幅归一横向坐标带位——线性楔形包络下带位 ∝ 角位
 *     免角向场；叶包络 |s| 对称；max/min 全双参）。
 *
 * 【镜像偏离记档（vs hemerocallis/hylotelephium 复制源——简报明示项，非
 *   契约破例）】
 *   ① vs hemerocallis（带状叶最近邻）：**基部渐窄收鞘 vs 基端满宽高原**
 *      （长带状差分主位——misLow 弓升段 bwf 0.55-0.72 起弓〔FOC「基部渐窄
 *      或圆」+ 鞘抱读向〕vs hem taper 基端恒 1〔equitant 鞘基全宽展出〕；
 *      顶端渐尖带微调 0.28-0.40/1.35-1.65 vs hem 0.30-0.42/1.25-1.55）；
 *      **中肋白亮线 + 伪浮雕脊线 vs 平行纵脉载波**（禾草中肋凸起 FOC 直句
 *      的单脊表达 vs hem「带状平行脉」多脉弱载波——中肋 = 色层主锚 + 纵脉
 *      absence）；**缘 scabrid 双零 vs 全缘 absence**（双源直证但消费距离
 *      不可见——沿 oph 判例 alpha 与色层双零记档 vs hem 全缘锁）；**叶背
 *      glaucous 微色差 vs 两面无二色**（FRPS 白粉直句的弱档 tint + 糙度
 *      vs hem 背面仅糙度 +0.04）；**fan 摆幅上探**（0.070/5-8 rad/s vs hem
 *      0.042/6-10——长带状柔叶高摆幅端 + 频带下移）。
 *   ② vs hylotelephium（族最新组织 + 双色门先例）：**穗面卡双色门 vs 蕾-开
 *      门**（newSpikeFraction 0.35 raw 直读同式承接——穗卡位 posHash 色层
 *      路由；差分 = 序级整卡路由〔1 卡 = 1 序双色门〕vs 花点逐点门）；**
 *      整序大卡 vs 花点统计微卡**（第十六式 vs 第十五式——15-40cm 序级大卡
 *      的扇形 + 梳齿 + 点阵 + 毛缘四层 vs 1cm 花径 z⁵ 星形微卡；**fat 补偿
 *      absence vs 强制消费**〔序级大卡非微卡侵蚀端〕）；**秆管透射第二例**
 *      （0.12 < hyl 0.20——实心粗秆更长光程再降）；**warm 修 D30 校准轮活体
 *      证伪后适用 vs hyl 交付即适用**（本例预判期占位交付 → 3c/4 活体翻冷
 *      实证（b−r +21.4/+20.3）→ 校准轮改写适用——时序与 hyl 冷粉同构
 *      〔hyl 亦活体证伪后修〕；罩形态差分：hyl 蕾/紫药绕过 vs 本例铜端整卡
 *      绕过 + 芒丝按混入量部分绕过）。
 *   ③ 禾草双层株型首显式：**风动三档**（fan 高摆幅端 + 穗头摇曳随动 + 秆
 *      管恒静）vs hyl 两档（茎生体变体——fan 空缺）；**透射三域**（穗面
 *      新高 0.36 ∥ 叶中透 ∥ 管低透）vs hyl（叶 0.22 ∥ 茎管 0.20 ∥ 花点
 *      0.16）。
 *
 * 【契约缺口候选（归 015 族级收口；本文件零公共抽象扩展）】
 *   ① 长带状 aspect 30-55 全谱带由 3a 卡幅域承载（SDF 侧零逐卡 aspect 通道，
 *      族先例同判）；
 *   ② 中肋凸起的 2D 覆盖卡物理约束（凸起以伪浮雕色层 + 乳白亮线承载——
 *      几何宽度不表达脊凸；真浮雕需位移/法线通道 = 族门横向复核候选）；
 *   ③ 缘 scabrid 判定 = alpha 与色层双零（双源直证 + 消费距离不可见——沿
 *      oph 判例；近距刺手感语义域外记档）；
 *   ④ 穗分枝梳齿的放射几何近似（带位 ∝ 角位的线性楔形等价——真放射场需
 *      atan〔禁〕或逐带循环〔禁〕；中距统计读向等价记档）；
 *   ⑤ 'Gracillimus'/'Morning Light'/'Zebrinus'/'Silberfeder' 品种谱 + 五节
 *      芒/荻近缘域外归族门变体线（iris f. alba 判例链第八例沿 profile——
 *      「芒草」混称域防混入）。
 *
 * 【合并对账记档（3a∥3b 冻结接口单显式对账——**miscanthusGeometry 已并行
 *   落地，DAG 翻转 2026-10-27 当日收口——族常例 DAG = 几何单源 import 再导出
 *   〔iris/hem/oph/hosta/zeph/hyl 同构〕**）】
 *   ① **MISCANTHUS_CARD_V_DOMAINS〔已对账 ✓——DAG 翻转收口〕**：3a 四域 =
 *      fanLeaf [0.0, 2.97] ∥ scapeCard [3.0, 5.95]〔**空置域位沿族序保留**
 *      ——branchT/caulineLeafT 双空零卡零采样〕∥ tube [6.0, 6.97] ∥ plume
 *      [7.0, 9.95]——与中断期本地冻结三域值**逐位一致零回调**；差分两项从
 *      3a：字段名 flower→plume（序级器官卡命名）+ scapeCard 域位正式保留；
 *      本文件 import 单源消费（测试锁 re-export 恒等）；
 *   ② **穗面卡宽零 GLSL 消费面〔已对账 ✓〕**：3a = miscanthusPlumeCard
 *      LengthOf/WidthOf 公式单源（序长 ×1.10 + 0.03 梳齿端部余量 ∥ 2×(序长
 *      × sin(开展角/2) ×1.10 + 0.025 丝毛边缘余量)——vs 先例花卡常量 W_MID
 *      的序级真比例尺寸面差分）；本 SDF 全卡内归一域工作零物理宽消费——
 *      开展满幅半宽 0.44-0.49 卡幅 + 毛缘噪声外扩 ≤ +2.7% ⊂ 3a 丝毛边缘
 *      余量（0.025m ≈ 半幅 5-8%）✓ 换算自洽；
 *   ③ **穗面卡 aLeafRand = posHash raw ∈ [0,1)〔已对账 ✓〕**：3a gate =
 *      posHash(穗位, SPIKE_GATE_SALT) 存 aLeafRand 宿主同值双消费 + gate <
 *      newSpikeFraction 0.35 ⇒ 粉紫端——与本侧 `step(vLeafRand, 0.35)` raw
 *      直读**同式对账**（rand < 0.35 → spikeCopper 粉紫新穗端 ✓ 方向一致）；
 *      fan 叶卡 aLeafRand = 逐卡变奏 hash；秆管组恒 0；
 *   ④ **卡 uv 契约〔已对账 ✓〕**：全卡种 emitCardSpatial uPhase=false 卡内
 *      横向空间坐标 [0,1]（族规范——序级位点阵零 s_c 锚零重建链，与本侧
 *      「零方案 A 重建」设计逐位对齐）；穗面卡 aBend ≈ 1 秆顶随动（3a 卡内
 *      根→尖非降实值——本侧风动路由穗头摇曳档消费位 ✓）；fan 叶卡 aBend
 *      卡基 0 → 尖权重（hw 家族公式 ✓）；
 *   ⑤ **管组保留标准型〔已对账 ✓〕**：foliage 几何管组不存在
 *      （scapeClosesAtAlt 标准型管面恒 0）⇒ scape 材质 foliage 下 = 无害
 *      多余件（hem 先例同判）；3a 入口消费 buildMiscanthusMaterials(level,
 *      preset) → { scape; canopy; canopyDepth } 冻结名逐位一致 ✓；
 *   ⑥ **树高锚 1.50m**：profile slot-0 heightDomain 域中值直读（锚同步轮
 *      ——3c 实测偏差 >2% 归校准轮同步回调〔回调位 = MISC_WIND position.y
 *      行 + MISC_CANOPY_SHADE 丛冠基行〕）。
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
 *   冠色行（CROWN 双行——3c 接线 default=银白穗冠混相 crownBlossom / foliage=
 *   灰绿叶丛 crownFoliage）与 meta swatch（3a）消费 MISCANTHUS_PRESET_COLOR_
 *   ANCHORS（多处同源锚点，合并对账用）；树高锚直读 profile slot-0
 *   heightDomain（锚同步轮无独立锚值）；色锚七键 3b 定档零微调（冻结接口①
 *   记档——实测涌现需回调时报回主代理对账后改）。
 */
import * as THREE from 'three';
import { FACILITY_GLSL_NOISE } from '../../materials/facilityGlsl';
import type { ProceduralLevel } from '../../../../domain/assets';
import { applyTreeFadeDither } from '../treeFadeDither';
import { MISCANTHUS_CARD_V_DOMAINS } from './miscanthusGeometry'; // 冻结接口（3a 已并行落地——**几何单源 import，合并对账 2026-10-27 收口：三域值逐位一致零回调**，记档见模块尾①）
import {
  MISCANTHUS_PLUME_PARAMS,
  MISCANTHUS_PRESET_COLOR_ANCHORS,
  MISCANTHUS_SLOT0_PROFILE,
} from './miscanthusShapeProfile';

/** onBeforeCompile 材质的 uTime 桥接面（TimeUniformService 扫描材质级 uniforms.uTime） */
type TimeBridgedMaterial = THREE.MeshStandardMaterial & {
  uniforms?: Record<string, { value: number }>;
};

/** 单次替换（目标缺失即抛——注入点漂移在首次渲染前暴雷，不静默失效；沿 plantMaterials 范式） */
function replaceOnce(source: string, target: string, replacement: string): string {
  if (!source.includes(target)) throw new Error(`miscanthus 材质注入点缺失: ${target}`);
  return source.replace(target, replacement);
}

/** 档位缓存键后缀（High 空；配方变即键变纪律） */
const levelKeySuffix = (level: ProceduralLevel): string => (level === 'high' ? '' : `:${level}`);

/** GLSL float 字面量（全带小数点；五位有效截断） */
const fmt = (x: number): string => {
  const s = x.toFixed(5).replace(/0+$/, '');
  return s.endsWith('.') ? `${s}0` : s;
};

// ── 冻结接口落点（3a miscanthusGeometry **已并行落地**——族常例 DAG = 几何
//    单源 import 再导出〔iris/hem/oph/hosta/zeph/hyl 同构〕；合并对账记档①
//    见模块尾〔2026-10-27 收口——三域值逐位一致零回调〕〕──────────────────────

/**
 * 四域卡组 v 域（fan 长带状禾草叶卡 ∥ 葶系统卡域〔**空置域位沿族序保留**
* ——branchT/caulineLeafT 双空数组零卡零采样〕∥ 秆管 ∥ 秆顶穗面卡——禾草
 * 双层株型四域构型）。**3a 几何冻结导出再导出**（测试锁 re-export 恒等——
 * 族 DAG 单源）；字段名从 3a 冻结命名：fanLeaf / scapeCard / tube / plume
 * （穗面卡域 = plume——序级器官卡命名，vs 先例 flower 朵级命名的序级差分）。
 */
export { MISCANTHUS_CARD_V_DOMAINS };
export type { MiscanthusCardVDomains } from './miscanthusGeometry';

/** fan 叶域跨度（lv 归一分母） */
const FAN_LEAF_SPAN = MISCANTHUS_CARD_V_DOMAINS.fanLeaf.vTip - MISCANTHUS_CARD_V_DOMAINS.fanLeaf.vBase;
/** 秆管域起点（深度实心分支——3a 冻结值派生） */
const TUBE_BASE = MISCANTHUS_CARD_V_DOMAINS.tube.vBase;
/** 穗面卡域起点（canopy 穗分支 / 深度穗分支 / 风动穗档路由 / 透射穗域——3a 冻结值派生） */
const FLOWER_BASE = MISCANTHUS_CARD_V_DOMAINS.plume.vBase;
/** 穗面卡域跨度（tv 归一分母） */
const FLOWER_SPAN = MISCANTHUS_CARD_V_DOMAINS.plume.vTip - MISCANTHUS_CARD_V_DOMAINS.plume.vBase;

/**
 * 树高锚（风动摆幅归一 / 丛内自遮蔽参考）：profile slot-0 heightDomain 域
 * 中值 **1.50m** 同源直读（[1.20, 0.60] → 1.20 + 0.30 = 1.50——**族内最大
 * 端新高锚**；草本锚同步；锚同步轮直读涌现值无独立锚值；3c 实测后偏差
 * >2% 归校准轮同步回调）。**导出供测试单源对账**。
 */
export const MISCANTHUS_TREE_HEIGHT =
  MISCANTHUS_SLOT0_PROFILE.heightDomain[0] + MISCANTHUS_SLOT0_PROFILE.heightDomain[1] / 2;

// ── organ 参数单源派生（MISCANTHUS_PLUME_PARAMS 四消费位——穗双色人口门 /
//    梳齿条带数 / 每带点数 / 丝毛强度全部经 profile 器官组派生注入，零本地
//    魔法数；3a 几何不读双色门——3b 独占消费〔冻结接口③〕）──────────────────

/** 穗双色人口比（organ 组 newSpikeFraction 0.35 单源直读——粉紫新穗端 posHash
 *  阈值门；**导出供测试单源消费**〔派生式对账 import 锁〕；3a 零消费——3b
 *  独占〔冻结接口③〕）。 */
export const MISCANTHUS_NEW_SPIKE_FRACTION = MISCANTHUS_PLUME_PARAMS.newSpikeFraction;
/** 分枝梳齿纹理数（organ 组 racemeLineCount 14 单源直读——穗面卡 SDF 条带数）。 */
export const MISCANTHUS_RACEME_LINE_COUNT = MISCANTHUS_PLUME_PARAMS.racemeLineCount;
/** 每梳齿条带小穗点数（organ 组 spikeletDotsPerRaceme 6 单源直读——84 点/卡）。 */
export const MISCANTHUS_SPIKELET_DOTS_PER_RACEME = MISCANTHUS_PLUME_PARAMS.spikeletDotsPerRaceme;
/** 丝毛边缘强度（organ 组 silkEdgeStrength 0.60 单源直读——毛缘噪声外扩幅）。 */
export const MISCANTHUS_SILK_EDGE_STRENGTH = MISCANTHUS_PLUME_PARAMS.silkEdgeStrength;

// ── 色锚单源（冻结接口①——MISCANTHUS_PRESET_COLOR_ANCHORS 单源 import 消费，
//    禁手写十六进制禁双写；DAG 上游 = miscanthusShapeProfile 冻结表——7 键中
//    五键材质侧消费〔crownBlossom/crownFoliage = 3c 冠色行消费面本文件零消费〕；
//    **3b 定档零微调记档**〔七键工程候选值逐位采纳〕〕──────────────────────────

export { MISCANTHUS_PRESET_COLOR_ANCHORS };
export type { MiscanthusPresetColorAnchors } from './miscanthusShapeProfile';

/** fan 叶卡基色：中绿-灰绿带粉霜第八绿 #8aa878（leaf——default/foliage 两卡同源；志书本种叶色无直句〔缺位〕→ glaucous 白粉 [1][2] + 灰绿谱位园艺共识 Inferred 弱档〔裁定 3〕；(138,168,120)——R−B = +18 微黄尾 + G−R = 30 低饱和灰绿 + luma ≈154 中亮；族内叶绿八重互异逐位核验注释见 profile 色锚表） */
export const MISCANTHUS_LEAF_CARD_COLOR = MISCANTHUS_PRESET_COLOR_ANCHORS.leaf;
/** 秆管基色：粗秆绿-微灰 #7f9668（stem——**葶广义化承体的秆管材质色单源键**；志书秆色无直句〔缺位〕→ 秆绿照片读向 Inferred 弱档；(127,150,104)——R−B = +23 微暖 + G−R = 23 低饱和——vs leaf（R−B = +18/G−R = 30）秆 = 微暖微深的同调差分〔光泽差分位：r 0.52 光滑微泽 vs 叶 0.48 粉霜微哑〕；default 单卡消费位〔scapeClosesAtAlt 标准型 foliage 管面恒 0——vs hyl stem 键 foliage 恒消费的分置记档沿 profile〕） */
export const MISCANTHUS_STEM_COLOR = MISCANTHUS_PRESET_COLOR_ANCHORS.stem;
/** 穗银白成熟端锚 #d8d5cc（spikeSilvery——**穗色主锚 = 银白穗色轴族内首例第七位主档端**；"maturing to fluffy cream/silvery-white plumes" NCS + S3 银白丝光实读 → (216,213,204)——luma ≈213 高亮 + R−G = +3/B−G = −9 低饱暖中性绢丝调；default 穗面卡主体色〔0.65 人口——posHash 双色路由成熟端〕；**银白穗端短波吸收修适用**〔D30 校准轮——弱染色近白端第五消费者·herb 第四强制消费：活体双帧 b−r +21.4/+20.3 翻冷实证改写 3b「不适用」预判，模块头适用记档节〕；兼中肋乳白亮线派生源〔两锚派生零新 hex〕） */
export const MISCANTHUS_SPIKE_SILVERY_COLOR = MISCANTHUS_PRESET_COLOR_ANCHORS.spikeSilvery;
/** 穗粉紫新穗端锚 #c59a92（spikeCopper——转色初花段深端层色键；"tiny reddish-copper flowers" NCS + S1 粉紫红初穗实读 → (197,154,146)——R−B = +51 红铜主导暖灰粉结构；层位语义 = 穗卡间 posHash 人口路由新穗端〔newSpikeFraction 0.35 配对〕非穗内渐变承诺；vs hyl budTint 0xcaa2b8 冷粉紫 B−G = +22——本锚暖端符号差分） */
export const MISCANTHUS_SPIKE_COPPER_COLOR = MISCANTHUS_PRESET_COLOR_ANCHORS.spikeCopper;
/** 膝曲芒细丝色层锚 #99795b（awnBrown——「芒……膝曲，芒柱稍扭曲」FRPS「棕色」+ S4 深褐细芒冬态实读 → (153,121,91)——R−B = +62 暖棕端；穗面卡梳齿径向外端的细丝微表达色层〔亚像素零承诺档 × 0.30 弱强度〕；与 spikeSilvery/spikeCopper 共构穗面卡三层色） */
export const MISCANTHUS_AWN_BROWN_COLOR = MISCANTHUS_PRESET_COLOR_ANCHORS.awnBrown;

/** canopy 工厂 preset 参合法值（default/foliage = 结构级双卡分源〔3a 卡内容路由〕——本类型 = 材质侧路由面） */
export type MiscanthusMaterialPresetId = 'default' | 'foliage';

/** 线性空间字面量（GLSL 绝对赋值用——THREE.Color 按 sRGB→linear 工作空间换算） */
const leafLinear = new THREE.Color(MISCANTHUS_LEAF_CARD_COLOR);
const stemLinear = new THREE.Color(MISCANTHUS_STEM_COLOR);
const spikeSilveryLinear = new THREE.Color(MISCANTHUS_SPIKE_SILVERY_COLOR);
const spikeCopperLinear = new THREE.Color(MISCANTHUS_SPIKE_COPPER_COLOR);
const awnBrownLinear = new THREE.Color(MISCANTHUS_AWN_BROWN_COLOR);
const v3 = (c: THREE.Color): string => `vec3(${fmt(c.r)}, ${fmt(c.g)}, ${fmt(c.b)})`;

/**
 * 中肋乳白亮线色（**两锚派生零新 hex**——leaf × 0.45 + spikeSilvery × 0.55
 * 线性域逐通道混色；园艺共识 Inferred 档〔'Morning Light' 白边为品种域外，
 * 种级中肋白 = 乳白亮线谱位〕；正背面一致〔无 gl_FrontFacing 门控〕）。
 * **导出混色比与线性三元组供测试单源消费**。
 */
export const MISCANTHUS_MIDRIB_CREAM_MIX = 0.55;
export const MISCANTHUS_MIDRIB_CREAM_LINEAR: readonly [number, number, number] = [
  leafLinear.r * (1 - MISCANTHUS_MIDRIB_CREAM_MIX) + spikeSilveryLinear.r * MISCANTHUS_MIDRIB_CREAM_MIX,
  leafLinear.g * (1 - MISCANTHUS_MIDRIB_CREAM_MIX) + spikeSilveryLinear.g * MISCANTHUS_MIDRIB_CREAM_MIX,
  leafLinear.b * (1 - MISCANTHUS_MIDRIB_CREAM_MIX) + spikeSilveryLinear.b * MISCANTHUS_MIDRIB_CREAM_MIX,
];
const midribCreamV3 = `vec3(${fmt(MISCANTHUS_MIDRIB_CREAM_LINEAR[0])}, ${fmt(MISCANTHUS_MIDRIB_CREAM_LINEAR[1])}, ${fmt(MISCANTHUS_MIDRIB_CREAM_LINEAR[2])})`;

// ── 风动 GLSL（canopy/scape 共用：同公式同相位同常数——管卡同摆）────────────────────

/**
 * 风动顶点核心：整丛缓摆禾草高摆幅端（aSeed 个体相位）+ 卡级快颤**两档域
 * 路由**（uv.y 阈值 7.0 = 冻结 v 契约派生）：fan 长带状柔叶卡**族内最高端**
 * （5-8 rad/s × ≤70mm——细长拱垂 40-75cm 柔叶铰接摆 + aBend 卡基 0 → 尖权重
 * 契约实值〔3a hw 家族公式〕）/ 穗面卡**秆顶随动**（穗头摇曳高频低幅 9-14
 * rad/s × ≤6mm——观赏草风动核心观感；整丛缓摆 h² 顶权承载秆顶位移〔秆顶
 * 0.92-1.00×h ⇒ 顶权近满〕+ 本档高频微晃共构）。秆管域 aBend ≡ 0 恒静
 * （**粗秆低柔度 hyl 同判沿承**：Ø 5.3-7.9mm 实心粗秆弹性摆动由整丛缓摆
 * h² 顶权承载）。公式方法沿先例验收配方；数值记档：hash 常数 113.729/
 * 67.417（与先例相位流去相关）+ 树高锚 **1.50m 同源**（×0.66667——profile
 * slot-0 heightDomain 域中值直读）。
 */
const MISC_WIND = /* glsl */ `
// miscanthus wind —— uTime = 全局风帧（D19.7）；aSeed = 每棵丛个体相位（缺省属性 0 → 常数相位，无除法无 NaN）
float misWindPhase = fract(sin(aSeed * 113.729 + 4.3) * 43758.5453);
float misWindH = clamp(position.y * ${fmt(1 / MISCANTHUS_TREE_HEIGHT)}, 0.0, 1.0); // /1.5m 同源锚（profile slot-0 heightDomain [1.20, 0.60] 域中值 1.50 直读——族内最大端新高锚；3c 实测偏差 >2% 归校准轮）
float misSway = misWindH * misWindH * 0.092 * sin(uTime * 1.25 + misWindPhase * 6.28318 + misWindH * 1.7); // 摆幅 0.092 禾草柔叶高摆幅端（相对摆幅 6.13%〔0.092/1.50——候选带 5.5-6.5% 定档：oph 6.2% / hosta 5.8% / hem 5.6% / iris 5.1% / zeph 4.9% / hyl 4.4% 后族内最高端续探〕）/ 频率 1.25 体量最大端轻质量长叶慢摆低档（1.2-1.6Hz 带下段——1.5m 大丛质量档）；秆穗层高出冠层与 fan 上段经 h² 顶权共构（秆顶 0.92-1.00×h ⇒ 顶权近满）
// 卡级快颤两档（域路由 uv.y 阈值 7.0 = 冻结 v 契约派生；秆管域 aBend ≡ 0 恒静——粗秆低柔度 hyl 同判沿承）：fan 长带状柔叶族内最高端（5-8 rad/s × ≤70mm——40-75cm 柔叶铰接摆 + aBend 卡基 0 → 尖权重契约实值）/ 穗面卡秆顶随动（穗头摇曳高频低幅 9-14 × ≤6mm）
float misIsPlume = step(${fmt(FLOWER_BASE)}, uv.y);
float misFlutterPhase = fract(sin((aSeed + aLeafRand) * 67.417 + 5.2) * 43758.5453);
float misFlutterAmp = mix(0.070, 0.006, misIsPlume); // 族内最高端 ≤70mm（fan 长带状柔叶〔iris ≤26/hem ≤42/hosta ≤48 后上探〕）/ 秆顶随动 ≤6mm（穗头摇曳）
float misFlutterW = mix(5.0 + 3.0 * misFlutterPhase, 9.0 + 5.0 * misFlutterPhase, misIsPlume); // 5-8（长叶慢摆频带下移）/ 9-14 rad/s（穗头摇曳高频档）两档
float misFlutter = aBend * misFlutterAmp * sin(uTime * misFlutterW + misFlutterPhase * 6.28318);
transformed.xz += vec2(0.894, 0.447) * (misSway + misFlutter); // 全局风标 normalize(2,1)（相干阵风）
transformed.y -= abs(misSway) * 0.15; // 摆动弧线下垂分量
transformed += objectNormal * misFlutter * 0.9; // 卡面沿法线微扑（秆管 aBend=0 → 恒 0）
`;

/** 顶点声明（canopy/scape 共用同一常量——秆管组 aLeafRand/aBend 恒 0 契约） */
const MISC_WIND_DECLARE = /* glsl */ `
attribute float aSeed;
attribute float aBend;
attribute float aLeafRand;
uniform float uTime;
`;

// ── 长带状禾草叶 SDF（fan 叶卡专用——表面材质与深度材质共用，单一来源禁复制粘贴）──────

/**
 * 芒草长带状禾草叶覆盖率·全缘 scabrid-absence 版（fan 叶卡 uv：**u = 卡内
 * 横向空间坐标 [0,1]（s = u−0.5 卡心居中——014.1 修复轮族规范，禁相位式
 * 误用/零世界投影）**；v = 域原始坐标 [fanLeaf 域 0.0-2.97] 归一 lv ∈ [0,1]
 * 卡基 0 → 叶尖 1：1 卡 = 1 叶真比例〔无节点列无位点阵——fan 即结构〕；逐
 * 卡 hash 源 = **aLeafRand**）：**长带状禾草包络**（族内叶形谱第七位）=
 * **近等宽中带高原**（taper = clamp((1−lv)/ac)：lv ≤ 1−ac 恒满宽——hem 带
 * 状同构）+ **基部渐窄收鞘弓升**（bwf 0.55-0.72 起弓 → 基带 bk 0.10-0.18
 * 满宽——FOC「基部渐窄或圆」+ 基生鞘抱读向〔**vs hem 基端满宽高原的带状
 * 近邻差分主位**〕）+ **顶端渐尖带**（ac 0.28-0.40 × 凸渐尖指数 ap 1.35-
 * 1.65——「顶端渐尖」端部加速收窄）——半宽 = hw·min(基侧弓升, 渐尖锥)。
 * **中肋显著凸起 = lw 中轴归一通道**（0 中轴 → 1 叶缘——中肋亮线/伪浮雕
 * 脊线色层消费位；2D 覆盖卡几何宽度不表达脊凸——契约缺口候选②）。**缘
 * scabrid absence**（双源直证但消费距离不可见〔刺手感近距可感远距不可辨
 * ——沿 oph 判例〕：alpha 与色层双零，测试锁）。**零 facVnoise 引用是深度
 * 材质不挂噪声库的前提**；返回近似符号距离的覆盖率坡（edge/0.022——窄带
 * 小卡 AA 口径，族同值）。out 参三通道无条件覆写（X4000 口径——深度调用
 * 以哑元接收）。**单一变体三档同体**（scabrid 不进 alpha ⇒ 无 alpha 档差
 * 位；档差全在色层）。
 */
const MISC_LEAF_SDF = /* glsl */ `
float misLeafAlpha(vec2 misUv, float misR, out float misLw, out float misLv, out float misLh) {
  misLw = 0.0; misLv = 0.5; misLh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float misS = misUv.x - 0.5; // 卡内横向空间坐标（014.1 修复轮族规范——u [0,1] 卡心居中）
  float misLn = misUv.y * ${fmt(1 / FAN_LEAF_SPAN)}; // fan 叶域归一（fan [0.0, 2.97] → lv 卡基 0 → 叶尖 1）
  float misLvN = clamp(misLn, 0.0, 1.0);
  // 逐卡变奏（aLeafRand 通道）：最宽半幅 0.40-0.46（近等宽带满幅——真叶宽 6-20mm 直配卡宽）+ 基宽比 0.55-0.72（基部渐窄收鞘）+ 基带占比 0.10-0.18 + 渐尖带 0.28-0.40 + 渐尖指数 1.35-1.65
  float misH1 = fract(misR * 8.17);
  float misHwm = 0.40 + 0.06 * fract(misH1 * 4.13);
  float misBwf = 0.55 + 0.17 * fract(misH1 * 6.31); // 基宽比（基部渐窄收鞘——FOC「基部渐窄或圆」+ 鞘抱读向；vs hem 基端满宽的带状近邻差分）
  float misBk = 0.10 + 0.08 * fract(misH1 * 5.47); // 基带占比（渐窄弓升段）
  float misAc = 0.28 + 0.12 * fract(misH1 * 8.37); // 渐尖带占比（「顶端渐尖」渐尖段）
  float misAp = 1.35 + 0.30 * fract(misH1 * 7.19); // 渐尖指数（凸渐尖——端部加速收窄）
  // 长带状禾草包络（近等宽中带高原 + 基部渐窄收鞘 ∥ 顶端渐尖——min 双侧拼接）
  float misLow = misBwf + (1.0 - misBwf) * smoothstep(0.0, misBk, misLvN); // 基部渐窄弓升（收鞘段）
  float misTaper = clamp((1.0 - misLvN) / misAc, 0.0, 1.0); // 渐尖带归一（lv ≤ 1-ac 恒 1 平直——近等宽高原段）
  float misUp = pow(misTaper, misAp); // 渐尖锥
  float misWidth = misHwm * min(misLow, misUp); // 包络半宽（中带近等宽——峰位 = 弓升与锥的 min 交点域）
  float misEdge = misWidth - abs(misS);
  misLw = clamp(abs(misS) / max(misWidth, 0.0001), 0.0, 1.5); // 横向归一（0 中轴 → 1 叶缘——中肋亮线/伪浮雕脊线色层消费）
  misLv = misLvN;
  misLh = misH1; // 逐卡 hash（变奏色层消费）
  return clamp(misEdge / 0.022 + 0.5, 0.0, 1.0); // 坡宽 0.022（窄带小卡 AA——三档同步；缘 scabrid 不进 alpha〔absence 沿 oph 判例〕）
}
`;

// ── 序级穗面卡 SDF（第十六式「圆锥穗系羽穗卡」——表面 High 全形 / Mid·Low·深度 SIMPLE 共用族）──────────

/**
 * 穗面卡覆盖率·High 全形（穗面卡 uv：**u = 卡内横向空间坐标 [0,1]〔序级
 * 位点阵——零 s_c 锚零重建链〕**；v = 穗面卡域归一 tv ∈ [0,1] 卡基 0 秆顶
 * 挂点 → 1 序顶；逐卡 hash 源 = **aLeafRand**〔3a posHash 派生 raw 非零
 * ——穗双色门 raw 直读同源〕）：**圆锥穗系羽穗卡**（第十六式）四层：
 * ① **开展扇形穗轮廓**（主轴延伸中脊 misAxis 半宽带〔轴延伸位 axExt
 * 0.42-0.52 ≤ 1/2 序长——FOC axis ≤1/2 panicle 种界判据轮廓位 vs 五节芒
 * >2/3〕+ 两侧放射展开楔形包络〔fanE 0.80-1.05 开展-收拢谱 + 序顶穹收
 * 0.16 圆钝〕——max 双侧联合）；
 * ② **放射分枝梳齿条带 14 条**（racemeLineCount organ 单源——**带位 =
 * 卡幅归一横向坐标**〔免 atan 的放射梳齿等价：线性楔形包络下带位 ∝ 角位
 * ——带随扇收束于基〕+ 单侧偏移 0.22〔「小穗沿小枝单侧排列、梳齿状」S1
 * 双问直证读向〕）+ **小穗点阵 6 点/带 = 84 点/卡**（spikeletDotsPerRaceme
 * organ 单源——径向 fract 相位 × 逐带 hash 去相关；点核 cov 1.0 / 点隙
 * 0.42 透空——羽穗绒透观感；轴域与近基区实心旁路）；
 * ③ **丝毛边缘蓬松**（穗缘毛缘噪声外扩 misHwS ±9% 幅——基盘丝状毛 5-8mm
 * 超小穗的羽穗蓬松观感主锚；silkEdgeStrength 0.60 organ 单源 × 0.30 系数
 * × facVnoise；**噪声不进深度**——影 pass 毛缘软由 SIMPLE 坡宽 0.10 承载）；
 * ④ **膝曲芒细丝微表达**（awnCov 色层——径向外端带 0.84-1.03 × 带中侧翼
 * × 每带 ~50% 载芒门；亚像素零承诺档，色层位非 alpha 位）。
 * **统计表达零承诺**：@近帧 2-2.5m 大序细读位弱可辨——序级主读向。out 参
 * 三通道（dot 逐点双谱 / awn 芒丝覆盖 / h 逐卡 hash）无条件覆写（X4000
 * 口径）。零 facVnoise 依赖位仅毛缘一处（SIMPLE 版零噪声）。坡宽 0.05
 * （大卡毛绒软边）。
 */
const MISC_PLUME_ALPHA = /* glsl */ `
float misPlumeAlpha(vec2 misPUv, float misPR, out float misPDot, out float misPAwn, out float misPh) {
  misPDot = 0.5; misPAwn = 0.0; misPh = 0.0; // 无条件覆写基线（X4000 口径——结构外哑值 = 中性）
  float misPS = misPUv.x - 0.5; // 卡内横向空间坐标（序级位点阵——卡心居中零 s_c 锚）
  float misPTv = (misPUv.y - ${fmt(FLOWER_BASE)}) * ${fmt(1 / FLOWER_SPAN)}; // 穗面卡域归一（flower [7.0, 9.95] → tv 卡基 0 秆顶挂点 → 1 序顶）
  float misH1 = fract(misPR * 6.89); // 逐卡 hash（穗卡位 posHash——双色门 raw 直读同源）
  misPh = misH1;
  // 卡级形变：扇辐射原点（秆顶位）/ 开展满幅半宽 / 开展指数 / 主轴延伸位（≤ 1/2 序长——种界判据）/ 主轴半宽
  float misT0 = 0.10 + 0.05 * fract(misH1 * 3.71);
  float misFanW = 0.44 + 0.05 * fract(misH1 * 5.13); // 开展满幅半宽（开展角 60-100 度工程域的卡幅端）
  float misFanE = 0.80 + 0.25 * fract(misH1 * 7.29); // 开展指数（开展 ↔ 收拢谱）
  float misAxExt = 0.42 + 0.10 * fract(misH1 * 4.57); // 主轴延伸位（≤ 0.52——FOC 主轴 ≤ 1/2 序长种界判据轮廓位）
  float misAxW = 0.045 + 0.02 * fract(misH1 * 6.71); // 主轴中脊半宽
  float misRad = clamp((misPTv - misT0) / (1.0 - misT0), 0.0, 1.0); // 辐射进度（自秆顶位 0 → 序顶 1）
  // ① 开展扇形穗轮廓（主轴延伸中脊 + 两侧放射展开 + **序顶穹收**——枝端穹顶圆钝读向：峰值带宽带 rad ~0.65-0.75 / 顶部收 38%——max 双侧联合）
  float misFan = misFanW * pow(misRad, misFanE) * (1.0 - 0.38 * smoothstep(0.62, 1.0, misRad)); // 扇形半宽（序顶穹收因子——顶部净收窄不外扩尖出）
  float misAxis = misAxW * (1.0 - smoothstep(misAxExt - 0.10, misAxExt, misPTv)); // 主轴中脊半宽（延伸 ≤ 1/2 序长）
  float misHw = max(misFan, misAxis); // 包络半宽（双参 max——GLSL ES 无三参重载）
  // ③ 丝毛边缘蓬松（穗缘毛缘噪声外扩——silkEdgeStrength organ 单源 × 0.30 系数 ±9% 幅）
  float misFrN = facVnoise(vec2(misPS * 21.0, misPTv * 7.0) + vec2(31.7, 57.3) + misH1 * 13.7);
  float misHwS = misHw * (1.0 + ${fmt(MISCANTHUS_SILK_EDGE_STRENGTH)} * 0.30 * (misFrN - 0.5));
  // ② 放射分枝梳齿条带 + 小穗点阵（14 条带 × 6 点 = 84 点/卡——organ 双单源；带位 = 卡幅归一横向坐标〔免 atan 的放射梳齿等价〕）
  float misXn = misPS / max(misHw, 0.0001); // 卡幅归一横向（扇内 -1 → 1）
  float misBandPos = (misXn + 1.0) * ${fmt(MISCANTHUS_RACEME_LINE_COUNT / 2)}; // 14 条带（racemeLineCount 单源）
  float misBandF = fract(misBandPos + 0.22); // 带内相位（单侧梳齿偏移——S1 双问直证读向）
  float misBandId = fract(floor(misBandPos) * 7.31 + misH1 * 9.17); // 逐带 hash（与卡 hash 去相关）
  float misDotF = fract(misRad * ${fmt(MISCANTHUS_SPIKELET_DOTS_PER_RACEME)} + misBandId * 0.618); // 6 点/带径向相位（spikeletDotsPerRaceme 单源 × 逐带去相关）
  vec2 misDxy = vec2((misBandF - 0.5) / 0.34, (misDotF - 0.5) / 0.30); // 点内坐标（带向/径向双归一）
  float misDotD = length(misDxy);
  float misDotCov = 1.0 - smoothstep(0.55, 1.0, misDotD); // 小穗点核覆盖（点核 1.0 / 点隙 0）
  // 逐点双谱（84 点统计——远读穗面深浅；misPDot 色层消费）
  float misDotId = floor(misRad * ${fmt(MISCANTHUS_SPIKELET_DOTS_PER_RACEME)} + misBandId * 0.618);
  float misDotH = fract(misDotId * 4.79 + misBandId * 3.13);
  misPDot = clamp(0.35 + (fract(misDotH * 4.13) - 0.5) * 0.70 + (fract(misDotH * 6.37) - 0.5) * 0.30, 0.0, 1.0);
  // ④ 膝曲芒细丝微表达（径向外端带 × 带中侧翼 × 每带 ~50% 载芒门——亚像素零承诺档色层）
  misPAwn = smoothstep(0.84, 0.90, misRad) * (1.0 - smoothstep(0.97, 1.03, misRad)) * smoothstep(0.30, 0.38, misBandF) * (1.0 - smoothstep(0.62, 0.70, misBandF)) * step(0.5, fract(misBandId * 9.41));
  // alpha = 扇形包络（毛缘噪声外扩）× 梳齿点阵调制（点隙 0.42 透空——羽穗绒透；轴域与近基区实心旁路）
  float misAxisCov = 1.0 - smoothstep(misAxW, misAxW + 0.05, abs(misPS)); // 主轴中脊域（实心旁路带）
  float misCombGate = step(0.12, misRad) * (1.0 - misAxisCov); // 梳齿调制门（扇区 rad > 0.12 且轴域外）
  float misComb = mix(1.0, 0.42 + 0.58 * misDotCov, misCombGate); // 点隙 0.42 透空（绒透羽穗观感）
  float misEnv = clamp((misHwS - abs(misPS)) / 0.05 + 0.5, 0.0, 1.0); // 扇形包络覆盖率（毛缘软过渡坡宽 0.05——大卡毛绒软边）
  return clamp(misEnv * misComb, 0.0, 1.0);
}
`;

/**
 * 穗面卡覆盖率（Mid/Low 简版 + 深度三档同体）：alpha 核心 = **序级楔形剪影**
 * （开展扇形包络 + 主轴中脊 max 联合——梳齿/点阵/毛缘噪声随档去，**影 pass
 * 不吃噪声与点阵账族判例**）+ **坡宽 0.10 毛缘软**（影 pass 投影毛缘软的
 * 承载位——表面 High 的噪声外扩在影侧以软坡统计等价）；色通道降为卡级双谱
 * 统计（misPDot 卡级——远读穗色身份主承载）+ awn 恒 0 + h 透传（双色门项
 * 保留——穗双色混生谱远读身份三档同体）。
 */
const MISC_PLUME_ALPHA_SIMPLE = /* glsl */ `
float misPlumeAlpha(vec2 misPUv, float misPR, out float misPDot, out float misPAwn, out float misPh) {
  misPDot = 0.5; misPAwn = 0.0; misPh = 0.0; // 中性（近景子域随档去）
  float misPS = misPUv.x - 0.5; // 卡内横向空间坐标（序级位点阵）
  float misPTv = (misPUv.y - ${fmt(FLOWER_BASE)}) * ${fmt(1 / FLOWER_SPAN)};
  float misH1 = fract(misPR * 6.89);
  misPh = misH1; // 卡 hash 透传（双色门消费——混生谱远读身份三档同体）
  misPDot = clamp(0.35 + (fract(misH1 * 4.13) - 0.5) * 0.70 + (fract(misH1 * 6.37) - 0.5) * 0.30, 0.0, 1.0); // 卡级双谱统计保留（远读穗色身份主承载）
  float misT0 = 0.10 + 0.05 * fract(misH1 * 3.71);
  float misFanW = 0.44 + 0.05 * fract(misH1 * 5.13);
  float misFanE = 0.80 + 0.25 * fract(misH1 * 7.29);
  float misAxExt = 0.42 + 0.10 * fract(misH1 * 4.57);
  float misAxW = 0.045 + 0.02 * fract(misH1 * 6.71);
  float misRad = clamp((misPTv - misT0) / (1.0 - misT0), 0.0, 1.0);
  float misFan = misFanW * pow(misRad, misFanE) * (1.0 - 0.38 * smoothstep(0.62, 1.0, misRad)); // 扇形半宽（序顶穹收因子——与 High 逐式同源）
  float misAxis = misAxW * (1.0 - smoothstep(misAxExt - 0.10, misAxExt, misPTv));
  float misHw = max(misFan, misAxis);
  float misEdge = misHw - abs(misPS);
  return clamp(misEdge / 0.10 + 0.5, 0.0, 1.0); // 坡宽 0.10（毛缘软——影 pass 投影毛缘软承载位；梳齿/点阵/噪声随档去）
}
`;

/**
 * 深度 alpha 三路域路由 + 实心守卫（冠卡影深度材质）：**v < 6.0 长带叶
 * SDF〔fan 叶域——v ∈ [3.0, 6.0) 葶系统卡域空置死区零卡零采样〕/ [6.0,
 * 7.0) 秆管实心〔守卫赋值 1.0〕/ v ≥ 7.0 穗面卡 SIMPLE alpha〔穗面卡域〕**
 * （域守卫 + rand 守卫双保险——叶/穗面卡域 rand 判零 = 秆管组 aLeafRand
 * 恒 0 实心守卫〔platanus 恒等 attribute 先例〕；**无 abs 守卫位**——全卡
 * 种 u = 卡内坐标零 signed 锚〔序级位点阵——014.10R 锚定语义整类 absence〕）。
 * **不随 preset 分叉**（两卡共享深度链——foliage 几何下穗面卡域分支 = 无害
 * 死码）。单返回形态 + 声明处初始化（T021.8 X4000 修复口径——初值 1.0 =
 * 守卫方向：未初始化读绝不 < alphaTest 误裁影几何）。域序结构性锁定（tube
 * = 皮域原生 [6.0,6.97] ⇒ 穗面卡恒后置）。
 */
const MISC_DEPTH_ALPHA = /* glsl */ `
float misDepthAlpha(vec2 misUv, float misRand) {
  float misD = 1.0; // 守卫初值（单返回——T021.8 X4000 口径；未匹配域 → 守卫方向实心）
  if (misUv.y < ${fmt(TUBE_BASE)}) {
    float misDLw = 0.0; float misDLv = 0.5; float misDLh = 0.0; // 哑元 out 参（callee 无条件覆写 + 深度路径零回读——koe 先例）
    misD = mix(1.0, misLeafAlpha(vec2(misUv.x, misUv.y), misRand, misDLw, misDLv, misDLh), step(0.0001, misRand)); // fan 叶卡长带状裁切（域 + rand 双守卫；v ∈ [3.0, 6.0) 葶系统卡域空置死区零卡零采样）
  } else if (misUv.y < ${fmt(FLOWER_BASE)}) {
    misD = 1.0; // 秆管实心（粗秆圆截面无裁切——皮域原生实心〔D49 #4〕）
  } else {
    float misDDot = 0.5; float misDAwn = 0.0; float misDPh = 0.0; // 哑元 out 参（色通道哑元——影 pass 不吃点阵账）
    misD = mix(1.0, misPlumeAlpha(vec2(misUv.x, misUv.y), misRand, misDDot, misDAwn, misDPh), step(0.0001, misRand)); // 穗面卡 SIMPLE 裁切（三档同体坡宽 0.10 毛缘软；序级统计卡 rand = posHash 派生非零）
  }
  return misD;
}
`;

// ── 叶域体（fan 叶卡骨架）────────────────────────────────────────────────────────

/** fan 叶卡头（<map_fragment> 后注入；u = 卡内横向坐标 / v 域原始坐标——冻结 uv 契约消费） */
const misLeafHead = (baseColor: string): string => /* glsl */ `
// miscanthus:leaf —— 长带状禾草叶 SDF 裁切 + 基色（卡内横向坐标〔卡心居中〕+ v 域原始坐标——冻结 uv 契约消费；逐卡 hash 源 = vLeafRand〔misLh 域〕）
float misLw; float misLv; float misLh;
float misAlpha = misLeafAlpha(vUv, vLeafRand, misLw, misLv, misLh);
diffuseColor.a = misAlpha;
misCardAlpha = misAlpha; // 跨 include 域变量（透光消费——域分支外预声明）
diffuseColor.rgb = ${baseColor}; // 基色（绝对赋值；fan 叶 = leaf 第八绿中绿-灰绿带粉霜——色锚单源）
`;

/** 逐卡变奏（SDF 逐卡 hash misLh 域——hue 中心阻尼式 ∥ luma 单边式：**色相
 *  两端钳绿轴·绿域禁黄绿外推**（冷端 (0.98, 1.00, 1.04) ↔ 暖端 (1.01,
 *  1.00, 0.98)——基色 R−B = +18 微黄尾的暖端 R 抬升 ≤ +3%〔族内最黄尾已归
 *  hosta/iris 的收窄档〕）+ 明度 ±5%〔中亮灰绿域窄摆幅——luma ≈154 端〕） */
const MISC_LEAF_VAR = /* glsl */ `
float misHueT = 0.5 + (fract(misLh * 5.317 + 0.37) - 0.5);
vec3 misHue = mix(vec3(0.98, 1.00, 1.04), vec3(1.01, 1.00, 0.98), misHueT);
float misLuma = 0.95 + 0.10 * fract(misLh * 7.113 + 0.19);
`;

/** High 专属：中频叶团斑块（位置域 1× vnoise——Mid/Low 去采样；波长 ≈0.23m
 *  ≈ 丛幅 1/6〔1.32m 丛径档〕；采样偏移与先例去相关） */
const MISC_LEAF_CLUMP = /* glsl */ `
misClumpR = facVnoise(vec2(vTreePos.x + vTreePos.z * 0.53, vTreePos.y * 1.9 - vTreePos.z * 0.47) * 4.3 + vec2(41.3, 77.9));
`;

/** 丛内竖向自遮蔽（三档共用——颜色层次保留面；丛冠基 ≈0.17m 工程占位锚
 *  〔1.50m 锚等比 0.113——密丛基盘带；hem 0.12/1.075 同比〕；带宽 0.68 ≈
 *  叶丛主体带 0.4-0.9m〔双层株型叶丛层〕；3c 实测同步轮回调位） */
const MISC_CANOPY_SHADE = /* glsl */ `
float misShade = clamp((vTreePos.y - 0.17) / 0.68, 0.0, 1.0); // 丛冠基 ≈0.17m 工程占位（1.50m 锚等比——3c 未出实测占位保留，同步轮回调位见模块头）
`;

/** High 专属：**中肋乳白亮线 + 伪浮雕脊线**（「中肋显著凸起」FOC 直句的
 *  色层承载——Inferred 档乳白亮线〔两锚派生零新 hex〕沿叶长中轴正背面一致
 *  + 脊线两侧微阴影伪浮雕弱表达〔2D 覆盖卡几何宽度不表达脊凸——契约缺口
 *  候选②〕；中肋半宽横向归一域 0.09-0.13 × 逐卡变异）。纯 ALU。 */
const MISC_LEAF_MIDRIB = /* glsl */ `
float misMidW = 0.09 + 0.04 * fract(misLh * 3.71); // 中肋亮线半宽（横向归一域）
float misMidCov = 1.0 - smoothstep(misMidW * 0.4, misMidW, misLw); // 中肋乳白亮线覆盖（沿叶长中轴——正背面一致〔无 gl_FrontFacing 门控〕）
float misFlank = smoothstep(misMidW, misMidW * 1.3, misLw) * (1.0 - smoothstep(misMidW * 2.6, misMidW * 3.8, misLw)); // 脊线两侧微阴影带（伪浮雕弱表达）
`;

/** fan 叶 High：合成（叶团乘子 + 中肋亮线 + 伪浮雕脊线 + **叶背白粉
 *  glaucous 微色差弱档**〔FRPS「下面疏生柔毛及被白粉」——背面微亮灰白
 *  tint；vs zeph terete 同判记档（zeph 仅糙度）更弱半档；正背面语义全档
 *  在位〕） */
const MISC_LEAF_MUL_HIGH = /* glsl */ `
vec3 misMul = misHue * misLuma * (0.78 + 0.22 * misShade) * (0.94 + 0.10 * misClumpR); // shade 地板 0.78（沿先例宏距暗叶可读性口径）
misMul = mix(misMul, ${midribCreamV3}, misMidCov * 0.30 * (0.75 + 0.25 * fract(misLh * 9.313))); // 中肋乳白亮线（Inferred 档——两锚派生色源 × 强度 0.30 × 逐卡变异）
misMul *= vec3(1.0 - misFlank * 0.05); // 脊线两侧微阴影（伪浮雕弱表达——中脉脊线读向）
misMul *= mix(vec3(1.0), vec3(1.045, 1.03, 1.01), 1.0 - float(gl_FrontFacing)); // 叶背白粉 glaucous 微亮（两面微色差弱档——R>G>B 灰白提亮端）
diffuseColor.rgb *= misMul;
`;

/** fan 叶 Mid/Low：合成（去叶团/中肋/脊线——叶团乘子均值化消去，值噪声
 *  均值 0.5 精确保均；**背面粉霜微色差保留**——两面读向全档在位） */
const MISC_LEAF_MUL_SIMPLE = /* glsl */ `
vec3 misMul = misHue * misLuma * (0.78 + 0.22 * misShade); // Mid/Low：叶团乘子均值化消去
misMul *= mix(vec3(1.0), vec3(1.045, 1.03, 1.01), 1.0 - float(gl_FrontFacing)); // 叶背白粉微色差保留（两面读向全档在位——glaucous 弱档）
diffuseColor.rgb *= misMul;
`;

/** fan 叶域体组装（基色 = leaf 第八绿中绿-灰绿带粉霜；档位差在色层段） */
const fanLeafBody = (level: ProceduralLevel): string =>
  level === 'high'
    ? misLeafHead(v3(leafLinear)) + MISC_LEAF_VAR + MISC_LEAF_CLUMP + MISC_CANOPY_SHADE + MISC_LEAF_MIDRIB + MISC_LEAF_MUL_HIGH
    : misLeafHead(v3(leafLinear)) + MISC_LEAF_VAR + MISC_CANOPY_SHADE + MISC_LEAF_MUL_SIMPLE;

// ── 穗面卡域体（default 卡专属段）────────────────────────────────────────────────

/** 穗面卡域头（alpha 调用 + 双色门 + 银白罩——三档同体头；档差在 misPlumeAlpha 变体；序级位点阵零重建链） */
const MISC_PLUME_HEAD = /* glsl */ `
// miscanthus:plume —— 序级真比例穗面卡 SDF 裁切（第十六式圆锥穗系羽穗卡——位点阵零重建链；穗面卡域，冻结 v 契约消费）
float misPDot; float misPAwn; float misPh;
float misPAlpha = misPlumeAlpha(vUv, vLeafRand, misPDot, misPAwn, misPh);
diffuseColor.a = misPAlpha;
misCardAlpha = misPAlpha; // 跨 include 域变量（透光消费）
float misNewOn = step(vLeafRand, ${fmt(MISCANTHUS_NEW_SPIKE_FRACTION)}); // 穗双色人口门（**raw aLeafRand 直读**——newSpikeFraction organ 单源；rand ≤ 0.35 → 粉紫新穗端 spikeCopper / else 银白成熟端 spikeSilvery——转色中期混生谱〔NCS reddish-copper → silvery-white〕；色层路由非几何二态〔3a 零消费——3b 独占，冻结接口③〕；3a 穗卡人口账同式对账）
misPWarmM = (1.0 - misNewOn) * (1.0 - misPAwn * 0.30); // 银白穗端短波吸收罩（D30 校准轮——弱染色近白端第五消费者/herb 第四强制消费，gardenia 色锚绕过法）：银白成熟端全罩 1.0；粉紫铜端（spikeCopper r−g +43 暖端饱和色——双色门 copper 侧整卡罩排除）零衰减路径；膝曲芒丝（awnBrown R−B +62 暖棕）按色合成混入量 0.30 部分绕过〔罩削减 = mix 混入量逐位对应，全绕过会在芒丝外端带产生罩 1→0 跳变色带——判定记档〕；fan 叶/秆管域不进本分支恒 0
`;

/**
 * 穗面卡色合成（三档同体——色层无档差：穗双色门 + 逐点双谱 + 膝曲芒丝为
 * 远读身份主承载〔档差只在 alpha 形态〕）：**双色门路由主调 + 逐点深浅
 * 双谱 + 芒丝棕端点**——色锚常量 = MISCANTHUS_PRESET_COLOR_ANCHORS 单源直进
 * GLSL 绝对赋值〔profile 上游〕；双色门 = newSpikeFraction organ 单源（0.35
 * 粉紫新穗端 / 0.65 银白成熟端——**穗色域双端钳**〔变奏域记档：粉紫端禁漂
 * 红紫饱和端 = hue 双端 ±2% 钳制 + 银白端禁漂冷灰 = B 端抑制——穗面色变奏
 * 全归 luma ±7% 单边式，零 hue 载波〕——misPDot 双谱已是纯 luma 谱 + 主调
 * 乘性结构零 hue 项）。
 * **银白穗端短波吸收修（014.10R warm 同款）适用（D30 校准轮改写记档）**：
 * 适用面 = 弱染色近白端 albedo——spikeSilvery 0xd8d5cc（luma ≈213 / spread
 * 12 绢丝暖中性）对 day IBL 间接漫射蓝谱不免疫，Step 3c/4 活体双帧翻冷实证
 * （b−r +21.4/+20.3——3b「不适用」预判证伪）⇒ warm 层注入
 * （MISC_PLUME_WARM_ABSORB）+ '+warm' 键；罩 misPWarmM 穗面卡域头赋值（铜端
 * 整卡绕过/芒丝按混入量部分绕过——测试锚定本注释行）。
 */
const MISC_PLUME_COLOR = /* glsl */ `
// miscanthus:plume-color —— 穗双色门路由主调 + 逐点双谱 + 膝曲芒丝微表达（三档同体——色层无档差；银白/粉紫混生谱远读身份主承载；穗色域双端钳——变奏纯 luma 谱零 hue 载波）
// 银白穗端短波吸收修（014.10R warm 同款）适用（D30 校准轮改写记档）：弱染色近白端（spikeSilvery spread 12）对 day IBL 蓝谱不免疫——活体双帧 b−r +21.4/+20.3 翻冷实证证伪 3b「不适用」预判；warm 层注入见 lights 段（罩赋值在穗面卡域头）
vec3 misPBase = mix(${v3(spikeSilveryLinear)}, ${v3(spikeCopperLinear)}, misNewOn); // 穗双色门路由（银白成熟端 0.65 人口 / 粉紫新穗端 0.35——NCS 转色序列混生谱）
vec3 misPCol = misPBase * (0.90 + 0.14 * misPDot); // 逐点深浅双谱（84 点统计——luma 单边式；粉紫端禁漂红紫饱和端/银白端禁漂冷灰的双端钳由纯乘性结构承载）
misPCol = mix(misPCol, ${v3(awnBrownLinear)}, misPAwn * 0.30); // 膝曲芒细丝微表达（awnBrown 棕端——亚像素零承诺档 × 0.30 弱强度）
diffuseColor.rgb = misPCol;
`;

/** 背光透射·default（<opaque_fragment> 前注入 outgoingLight）。**穗面卡域
 *  0.36 丝毛高透**（**族内新高**——hosta 0.32 大薄叶后上探〔0.34-0.40
 *  候选带中值定档〕：基盘丝状毛半透明穗面观感——绢丝绒面散射端；银白暖
 *  透光色）∥ **fan 叶域 0.29 禾草叶中透**（0.28-0.30 候选带中值——细长
 *  薄叶草质带〔hem/iris 0.30 近邻微降〕；灰绿透光色）。**秆管 0.12 低透
 *  归 scape 材质独立注入**（透射三域的管域——hyl 0.20 茎管注入后第二例）。 */
const MISC_TRANSLUCENCY_DEFAULT = /* glsl */ `
// miscanthus:canopy —— 背光透射（域分档 v 路由：穗面卡域 0.36 丝毛高透〔族内新高〕/ fan 叶域 0.29 禾草叶中透；秆管 0.12 归 scape 材质）
#if NUM_DIR_LIGHTS > 0
  float misBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float misTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63); // 逐卡透光强度变奏（main 顶层声明：跨 include 域可见）
  if (vUv.y >= ${fmt(FLOWER_BASE)}) {
    outgoingLight += vec3(1.00, 0.95, 0.87) * directionalLights[0].color * pow(misBackF, 3.0) * misTransVar * misCardAlpha * 0.36; // 穗面卡域丝毛高透（银白暖透光色——基盘丝状毛半透明观感）
  } else {
    outgoingLight += vec3(0.60, 0.88, 0.34) * directionalLights[0].color * pow(misBackF, 3.0) * misTransVar * misCardAlpha * 0.29; // fan 叶域禾草叶中透（灰绿透光色——细长薄叶草质带）
  }
#endif
`;

/** foliage 版透射（fan 叶域 only——穗面卡域分支不编译；canopy 单式取叶域 0.29——3c 转录源） */
const MISC_TRANSLUCENCY_FOLIAGE = /* glsl */ `
// miscanthus:canopy:foliage —— 背光透射（fan 叶域 only——foliage 卡零穗面层）
#if NUM_DIR_LIGHTS > 0
  float misBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float misTransVar = 0.55 + 0.45 * fract(vLeafRand * 9.713 + 0.63);
  outgoingLight += vec3(0.60, 0.88, 0.34) * directionalLights[0].color * pow(misBackF, 3.0) * misTransVar * misCardAlpha * 0.29;
#endif
`;

// ── 穗面卡域银白穗端短波吸收（D30 校准轮——default canopy 专属第二层 hook）──────

/**
 * 银白穗端短波吸收注入块（`<lights_fragment_end>` 行后 append——include 行
 * 保留；gardenia GARD_FLOWER_WARM_ABSORB / hosta / zephyranthes / hylotelephium
 * 同款结构〔hyl 校准轮母版——活体证伪「不适用」预判后改写适用的同构第五例〕）：
 * 穗面卡域银白罩 misPWarmM（MISC_PLUME_HEAD 赋值——跨 include 域变量）上对
 * reflectedLight.**indirectDiffuse（主账）+ indirectSpecular（镜面同罩——丝毛
 * 穗面高粗糙度的天空镜反不读冷蓝）** 施短波吸收/暖白环境响应 ramp
 * **vec3(1.8, 0.7, 0.16)**（r 暖白补偿 / g 温和衰减 / b 强衰减——短波吸收
 * 随频率单调；b 强衰减 → r 相对抬升 → 银白端 b−r 回正；mix 平滑罩缘无接缝）。
 * **适用判据（D30 校准轮——Step 3c/4 活体实证改写 3b「不适用」预判）**：
 * spikeSilvery 0xd8d5cc 弱染色近白端（luma ≈213 / spread 12 绢丝暖中性）对
 * day 预设天空 IBL 间接漫射蓝谱不免疫——活体双帧系统性翻冷（M8 silveryMean
 * b−r +21.4 / 近帧 2m b−r +20.3，锚微暖灰白 r−b +12 活体反转约 32 = gardenia
 * 未修 +38 冷白缺陷的同构·幅度约半）；3b 预判依据（丝毛绒面高粗糙度散射端
 * + 双色混生谱暖端 35%）被证伪——铜端绕过后银白端暴露面与 hyl 冷粉纯端同构。
 * gardenia→hosta→zeph→hyl→本例银白穗端**第五消费者**（herb 第四强制消费·
 * 银白谱位首例）。**色锚绕过**（gardenia「萼绿/柱头/蕾外环色锚不经此路」
 * 同款 + hyl 蕾/紫药绕过同构）：粉紫铜端（spikeCopper r−g +43 暖端饱和色
 * ——衰减推过暖红）经双色门 copper 侧罩排除整卡绕过；膝曲芒丝（awnBrown
 * R−B +62 暖棕端 × 0.30 弱强度亚像素档）按色合成混入量部分绕过（罩削减 =
 * misPAwn × 0.30 与色合成 mix 量逐位对应——全绕过会在芒丝外端带产生罩
 * 1→0 跳变色带，判定记档）。**default 三档专属**（foliage 穗面卡域分支不
 * 编译 + misPWarmM 声明不进 foliage 程序——注入 = 恒等死码，不注入；
 * scape/深度纯色路零涉——**深度链零改动**〔影 pass 不吃色账；SIMPLE SDF
 * 字符串共享面零变化〕）。直射两项零触碰（直射零触碰判据沿 014.10R——暖白
 * 基础不在直射侧）。缓存键 '+warm'（default 三档 → +dither+warm——fade 后
 * 第二层 hook，miscanthus 无 fat 层）。纯 ALU 2× mix（成本记账 ≈ +1×）。
 */
const MISC_PLUME_WARM_ABSORB = /* glsl */ `
// miscanthus 银白穗端短波吸收（D30 校准轮——弱染色近白端第五消费者/herb 第四强制消费）——穗面卡域银白罩 misPWarmM 上间接光（漫射主账 + 镜面同罩）短波衰减（day 天空 IBL 蓝谱的银白穗端冷白恢复 b−r 回正；粉紫铜端整卡绕过/芒丝按混入量部分绕过；fan 叶域罩恒 0 零影响；直射零触碰）
reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, reflectedLight.indirectDiffuse * vec3(1.8, 0.7, 0.16), misPWarmM);
reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, reflectedLight.indirectSpecular * vec3(1.8, 0.7, 0.16), misPWarmM);
`;

/** 银白穗端短波吸收缓存键后缀（D30 校准轮——program 内容变化即键变） */
const MISC_WARM_ABSORB_KEY = '+warm';

// ── 秆管（实心组）配方主体（<map_fragment> 后注入）──────────────────────────────

/** 秆管域：平滑低纹理微变 ±4%（High/Mid 共用——**皮语言组不设**的材质侧
 *  落位：秆面即材质色〔志书秆色缺位照片读向 Inferred〕；**节弱表达记档 =
 *  节间纹理 absence**〔秆节远读不可辨——零节环/零节间载波，测试锁〕；零
 *  沟脊/零皮孔/零毛被〔光滑粗秆近景光滑端〕；Low 保留面的唯一采样） */
const MISC_STEM_TONE = /* glsl */ `
float misTone = facVnoise(vec2(vUv.x * 2.0, vUv.y * 1.7) + vec2(87.3, 33.9)); // 平滑低纹理微变 ±4%（秆面光滑——零节环零节间载波〔节弱表达 absence 记档〕；偏移盐与先例去相关）
`;

/** High：合成（平滑微变 + 基部微暗——0.24-0.85m 近丛带 = 1.50m 锚等比
 *  〔hem 0.10-0.42/1.075 同比〕低调弱档） */
const MISC_STEM_MUL = /* glsl */ `
vec3 misStemMul = vec3(0.96 + 0.08 * misTone); // 平滑微变
misStemMul *= mix(vec3(1.0), vec3(0.90, 0.91, 0.90), (1.0 - smoothstep(0.24, 0.85, vTreePos.y)) * 0.35); // 基部微暗（0.24-0.85m 近丛带——1.50m 锚等比，低调弱档）
diffuseColor.rgb *= misStemMul;
`;

/** Mid：合成（平滑微变——基部微暗随档去） */
const MISC_STEM_MUL_MID = /* glsl */ `
vec3 misStemMul = vec3(0.96 + 0.08 * misTone);
diffuseColor.rgb *= misStemMul;
`;

/** Low：合成（色调均值化，零噪声采样） */
const MISC_STEM_MUL_LOW = /* glsl */ `
diffuseColor.rgb *= vec3(1.0); // 色调均值化（±4% 微变远距不可辨；秆绿单色 = 高出竖线层剪影项）
`;

/**
 * 秆管透射（**scape 材质透射注入第二例——hyl 0.20 首例后**；<opaque_
 * fragment> 前注入；High/Mid 专属，Low 去透光）：粗秆低透 **0.12**（0.10-
 * 0.14 候选带中值——Ø 5.3-7.9mm **实心**厚壁粗秆〔FOC solid 直证〕截面
 * 光程长于叶面与丝毛穗面 ⇒ 族内透射值域最低端；微绿透光色；uv 域变奏
 * ——管组 aLeafRand ≡ 0 契约不用 attribute 相位）。
 */
const MISC_STEM_TRANSLUCENCY = /* glsl */ `
// miscanthus:stem —— 秆管背光透射（实心厚壁粗秆低透 0.12——透射三域管域；uv 域变奏）
#if NUM_DIR_LIGHTS > 0
  float misBackF = saturate(dot(normalize(vViewPosition), -directionalLights[0].direction));
  float misTransVar = 0.55 + 0.45 * fract(vUv.y * 3.17 + 0.41); // 沿管长透光变奏（管组 aLeafRand 恒 0 契约——uv 域 hash）
  outgoingLight += vec3(0.54, 0.82, 0.38) * directionalLights[0].color * pow(misBackF, 3.0) * misTransVar * 0.12;
#endif
`;

// ── 工厂（每次调用 new 材质 + 独立注入闭包；键不变则共享 program）──────────────────

/**
 * 冠卡材质（两卡域 v 路由——fan 长带状禾草叶卡 ∥ 秆顶穗面卡〔第十六式〕）。
 * preset 双路由（冻结接口）：缺省/'default'/未知 id = default **盛穗身份卡**
 * （观穗资产卡序反转惯例跨族第十四例·herb 第七例——散布恒 default 即盛穗
 * 〔秋穗轴 8-10 月盛穗单帧态承诺〕；**两卡域全配方**：fan 叶卡〔与 foliage
 * 逐字同源——叶色两卡同源〕+ 穗面卡〔扇形羽穗 + 梳齿点阵 + 毛缘 + 穗双色
 * 门 + 芒丝〕）；'foliage' = 纯叶丛营养态（**fan 叶域 only 配方——穗面卡
 * 域分支不编译 = 材质键控兜底**；结构性关闭由几何保证〔穗面卡候选足额生成
 * 后不进 buffer，rng 恒等不破〕；**落叶宿根——foliage 卡非全年有效**〔冬
 * 态保留 Constraints 记档沿 profile〕）。level 分档（缺省 'high'）：Mid =
 * 穗域 SIMPLE + 去叶团/中肋/脊线（**透射 High/Mid 保留**——逆光丝毛穗
 * 中距读向）；Low = 穗域 SIMPLE + 去透射，片元零噪声。**叶 SDF 单变体三档
 * 同体**（缘 scabrid 不进 alpha ⇒ 无 alpha 档差位——档差全在色层）。风动
 * 两档两卡同源不动（快颤经 uv.y 域阈值 7.0 卡种路由——fan 叶族内最高端
 * 档）。底参：default 基色 MISCANTHUS_SPIKE_SILVERY_COLOR 银白（default 主
 * 读向银白穗冠身份——记账位，GLSL 域内绝对赋值）/ foliage MISCANTHUS_LEAF_
 * CARD_COLOR 第八绿 / m 0 / r **0.48 粉霜微哑**（叶面粉霜哑光端——vs 秆
 * 0.52 的光泽差分位；穗面卡域 0.76 丝毛高哑经 roughnessmap 注入覆写）/
 * DoubleSide（卡面双面可见——正背面经 gl_FrontFacing 微色差/微糙度差）/
 * alphaTest 0.5 + alphaToCoverage（SDF 裁切）。构造色为记账位（GLSL 域内
 * 绝对赋值）。
 */
export function createMiscanthusCanopyMaterial(
  level: ProceduralLevel = 'high',
  preset?: string,
): THREE.MeshStandardMaterial {
  const presetId: MiscanthusMaterialPresetId = preset === 'foliage' ? 'foliage' : 'default';
  const isDefault = presetId === 'default';
  const material = new THREE.MeshStandardMaterial({
    color: isDefault ? MISCANTHUS_SPIKE_SILVERY_COLOR : MISCANTHUS_LEAF_CARD_COLOR, // 基色随卡（记账位——GLSL 域内绝对赋值；色锚 = profile 单源）
    metalness: 0,
    roughness: 0.48, // 粉霜微哑（叶背白粉霜面——vs 秆 0.52 光滑微泽的器官光泽差分位）
    side: THREE.DoubleSide,
    alphaTest: 0.5,
    alphaToCoverage: true, // MSAA 覆盖率抗锯边（WebGL2；非 MSAA 目标退化为硬裁切仍正确）
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（无贴图材质默认无 USE_UV，显式打开）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const plumeAlpha = level === 'high' ? MISC_PLUME_ALPHA : MISC_PLUME_ALPHA_SIMPLE; // 羽穗全形（梳齿/点阵/毛缘噪声）只在近景 High（SIMPLE 序级剪影三档同体含深度）
  // 跨 include 域变量预声明（map 域分支内赋值 / transl·roughness·lights 消费——块外声明防作用域遮蔽）；
  // misPWarmM 仅 default（D30 校准轮银白穗端短波吸收罩——穗面卡域分支赋值 / lights_fragment_end 后消费；
  // foliage 无穗面卡域分支零消费零声明 = 程序零穗面域痕迹）
  const domainVars = isDefault
    ? 'float misCardAlpha = 1.0; float misClumpR = 0.5; float misPWarmM = 0.0; // 透光 alpha / 叶团 / 银白穗端短波吸收罩（D30 校准轮——叶域恒 0）\n'
    : 'float misCardAlpha = 1.0; float misClumpR = 0.5; // 透光 alpha / 叶团（跨 include 域变量——域分支外预声明）\n';
  const body = isDefault
    ? /* glsl */ `
// miscanthus:canopy —— 两卡域 v 路由（fan 长带状禾草叶卡 ∥ 穗面卡〔第十六式〕——阈值 ${fmt(FLOWER_BASE)} 冻结 v 契约派生；盛穗身份卡全链；全卡种 u = 卡内横向坐标〔014.1 族规范——序级位点阵零重建链〕；v ∈ [3.0, 6.0) 葶系统卡域空置零卡零采样）
${domainVars}if (vUv.y >= ${fmt(FLOWER_BASE)}) {
${MISC_PLUME_HEAD}${MISC_PLUME_COLOR}
} else {
${fanLeafBody(level)}
}`
    : /* glsl */ `
// miscanthus:canopy:foliage —— fan 叶域 only（纯叶丛营养态——穗面卡域结构性关闭由几何保证，v ≥ ${fmt(FLOWER_BASE)} 分支不编译 = 材质键控兜底；fan 叶域 GLSL 与 default 逐字同源——叶色两卡同源冻结；u = 卡内横向坐标〔族级契约〕）
${domainVars}${fanLeafBody(level)}`;
  // 两面糙度差（背面 +0.03 glaucous 粉霜物理面处理——更弱于 hem/zeph +0.04 的弱半档）全档保留
  const leafRoughHigh = 'clamp(0.48 + (misClumpR - 0.5) * 0.04 + (1.0 - float(gl_FrontFacing)) * 0.03, 0.05, 1.0)';
  const leafRoughSimple = 'clamp(0.48 + (1.0 - float(gl_FrontFacing)) * 0.03, 0.05, 1.0)';
  const leafRough = level === 'high' ? leafRoughHigh : leafRoughSimple;
  const roughness = isDefault
    ? `if (vUv.y >= ${fmt(FLOWER_BASE)}) {
  roughnessFactor = 0.76; // 丝毛穗面高哑（绢丝绒面散射端——基盘丝状毛絮面）
} else {
  roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面粉霜 +0.03
}`
    : `roughnessFactor = ${leafRough}; // fan 叶域：${level === 'high' ? '叶团糙度 + ' : ''}背面粉霜（foliage）`;
  const transl = isDefault ? MISC_TRANSLUCENCY_DEFAULT : MISC_TRANSLUCENCY_FOLIAGE;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime; // 同一对象引用——服务写一次两边生效
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MISC_WIND_DECLARE}varying float vLeafRand;
varying vec3 vTreePos; // 叶团噪声域/丛内自遮蔽消费面（风前 position——图案不随风游走）`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vLeafRand = aLeafRand;
vTreePos = position; // 风动位移前捕获（噪声域稳定——图案不随风游走）
${MISC_WIND}
`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <common>',
      `#include <common>
varying float vLeafRand;
varying vec3 vTreePos;
${FACILITY_GLSL_NOISE}
${MISC_LEAF_SDF}
${isDefault ? plumeAlpha : ''}`,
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
  material.customProgramCacheKey = () => `miscanthus:canopy${levelKeySuffix(level)}${presetKeySuffix}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧；aFadeOut 缺省 0 = 行为逐位不变，键 +dither）
  // 零 fat 补偿（观花族公共修整类 absence——序级大卡 15-40cm 非微卡侵蚀端，
  // @M3-M8 数百 px 级无花点微卡 @M3 ≈5px 的 A2C 侵蚀形态；fan 叶窄条带沿族
  // 判例〔oph 细线更窄同零补偿〕——测试锁 '+fat' absence）
  if (isDefault) {
    // D30 校准轮：银白穗端短波吸收（fade 后第二层 hook——lights 注入 + 键
    // +warm，miscanthus 无 fat 层；见 MISC_PLUME_WARM_ABSORB 块头注。**Step
    // 3c/4 活体实证改写 3b「不适用」预判**——银白穗端双帧 b−r +21.4/+20.3
    // 系统性翻冷（day IBL 蓝谱；gardenia 未修 +38 同构·幅度约半），铜端绕过
    // 后银白端暴露面与 hyl 冷粉纯端同构 ⇒ 弱染色近白端第五消费者/herb 第四
    // 强制消费。default 三档全注入：Mid/Low 穗面域 SIMPLE 同一 day IBL 蓝谱
    // 暴露——银白罩在 MISC_PLUME_HEAD 层三档同式
    const fadeHook = material.onBeforeCompile;
    const fadeKeyFn = material.customProgramCacheKey as () => string;
    const fadeBaseKey = fadeKeyFn.call(material); // miscanthus:canopy[:level]+dither
    material.onBeforeCompile = (shader, renderer) => {
      fadeHook.call(material, shader, renderer); // fade 注入先行（append-only——锚点独立无序依赖）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <lights_fragment_end>',
        `#include <lights_fragment_end>
${MISC_PLUME_WARM_ABSORB}`,
      );
    };
    material.customProgramCacheKey = () => `${fadeBaseKey}${MISC_WARM_ABSORB_KEY}`;
  }
  return material;
}

/**
 * 秆管材质（实心组——**葶广义化承体：秆 = 生殖高出层承体**）：**皮语言组
 * 不设**的材质侧落位（器官账目判定——草本无皮；iris/hem/oph/hosta/zeph/
 * hyl 同判第七例）。stem 0x7f9668 粗秆绿-微灰光滑（志书秆色缺位照片读向
 * Inferred；**无枝龄门控**〔当季单轴无老化段〕+ **节弱表达记档 = 节间纹理
 * absence**〔秆节远读不可辨——零节环零节间载波，测试锁〕+ 零沟脊/零皮孔/
 * 零毛被〔光滑粗秆近景光滑端〕）+ 平滑微变 ±4% + 基部微暗（High 低调弱档
 * 0.24-0.85m 带——1.50m 锚等比）+ **秆管透射 0.12 低透**（实心厚壁粗秆长
 * 光程端——scape 材质透射注入第二例〔hyl 0.20 后〕；High/Mid；Low 去透光）。
 * level 分档（缺省 'high'）：Mid 去基部微暗；Low 色调均值化零噪声采样。
 * 风动 = 整丛缓摆与卡同公式同相位（aBend 恒 0 快颤层天然不作用——**粗秆
 * 低柔度**：秆穗层弹性摆动由整丛缓摆 h² 顶权承载〔秆顶 0.92-1.00×h 顶权
 * 近满〕）。**不随 preset（无 preset 参——default 单卡消费位：scapeClosesAtAlt
 * 标准型 foliage 管面恒 0，foliage 几何下秆管组不存在 = 材质无害多余件，
 * hem 先例同判）**；FrontSide 闭合实体（无裁切无 alphaTest）。底参：秆绿
 * （记账位——GLSL 域内绝对赋色；profile 单源）/ m 0 / r **0.52 光滑微泽**
 * （光滑粗秆微泽端——vs 叶 0.48 粉霜微哑的器官光泽差分位）。
 */
export function createMiscanthusScapeMaterial(level: ProceduralLevel = 'high'): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    color: MISCANTHUS_STEM_COLOR, // 秆绿（记账位——GLSL 域内绝对赋色；profile 单源）
    metalness: 0,
    roughness: 0.52, // 光滑微泽（光滑粗秆——vs 叶 0.48 粉霜微哑的器官对比）
    side: THREE.FrontSide,
  });
  material.defines = { USE_UV: '' }; // 微变域/透射变奏域 = 秆管自身 uv（几何侧 unwrap）
  const uTime = { value: 0 };
  (material as TimeBridgedMaterial).uniforms = { uTime };
  const stemBody = level === 'low'
    ? MISC_STEM_MUL_LOW // Low：零噪声采样（色调均值化）+ 去透光
    : level === 'mid'
      ? MISC_STEM_TONE + MISC_STEM_MUL_MID
      : MISC_STEM_TONE + MISC_STEM_MUL;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <common>',
      `#include <common>
${MISC_WIND_DECLARE}varying vec3 vTreePos;`,
    );
    shader.vertexShader = replaceOnce(
      shader.vertexShader,
      '#include <begin_vertex>',
      `#include <begin_vertex>
vTreePos = position;
${MISC_WIND}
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
diffuseColor.rgb = ${v3(stemLinear)}; // 秆绿基（绝对赋值——光滑单色；色锚单源）
${stemBody}`,
    );
    if (level !== 'low') { // Low 去透光；High/Mid 秆管透射（第二例注入）
      shader.fragmentShader = replaceOnce(
        shader.fragmentShader,
        '#include <opaque_fragment>',
        `${MISC_STEM_TRANSLUCENCY}
#include <opaque_fragment>`,
      );
    }
  };
  material.customProgramCacheKey = () => `miscanthus:scape${levelKeySuffix(level)}`;
  applyTreeFadeDither(material); // T021.3 dither fade（direct 侧）
  return material;
}

/**
 * 冠卡影裁切深度材质（customDepthMaterial 用）：misDepthAlpha 三路域路由
 * （**v < 6.0 长带叶 SDF〔fan 域——v ∈ [3.0, 6.0) 葶系统卡域空置死区无害〕
 * / [6.0, 7.0) 秆管实心 / v ≥ 7.0 穗面卡 SIMPLE alpha〔穗面卡域〕**——域
 * + rand 双守卫；**无 abs 守卫位**——全卡种卡内坐标零 signed 锚）+
 * alphaTest 0.5。**深度片元不挂噪声库**——SDF 字符串零 facVnoise 引入
 * （SIMPLE 版毛缘噪声随档去；影 pass 毛缘软由坡宽 0.10 统计承载——保护性
 * 约束）。**本资产深度零重建链**（无花卡方案 A——vTreePos/vCardNrm 均不
 * 需：两 SDF 全卡内 uv 域工作，唯一 varying = vLeafRand 与表面同名同值
 * ——SDF 单一来源前提）。秆管守卫：rand ≡ 0 → step(0.0001) mix 实心 +
 * 域守卫（platanus 恒等 attribute 实心守卫先例）。**不随 preset 分叉**
 * （两卡共享深度链——foliage 几何下穗面卡域分支 = 无害死码；Runtime 跨卡
 * 共享一份，koe「深度色无关」先例同款）。风动位移不进 depth pass（静态影
 * 取舍，沿先例）；影 pass 侧向由 shadowMap 按主材质 DoubleSide 覆写为双面；
 * alphaTest 由 shadowMap 按主材质 alphaToCoverage 覆写为 0.5（与本值一致）。
 */
export function createMiscanthusCanopyDepthMaterial(level: ProceduralLevel = 'high'): THREE.MeshDepthMaterial {
  const material = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    alphaTest: 0.5,
  });
  material.defines = { USE_UV: '' }; // SDF 域 = 卡 uv（两卡域 + 秆管域路由）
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
${MISC_LEAF_SDF}
${MISC_PLUME_ALPHA_SIMPLE}
${MISC_DEPTH_ALPHA}`,
    );
    shader.fragmentShader = replaceOnce(
      shader.fragmentShader,
      '#include <map_fragment>',
      `#include <map_fragment>
diffuseColor.a = misDepthAlpha(vUv, vLeafRand); // 三路域路由：fan 长带叶 / 秆管实心 / 穗面 SIMPLE（毛缘软坡宽 0.10——冻结 v 序派生：管前穗后结构性锁定）`,
    );
  };
  material.customProgramCacheKey = () => `miscanthus:canopy-depth${levelKeySuffix(level)}`;
  return material;
}

// ── 单入口三件套（3a asset 入口声明的冻结消费面）──────────────────────────────────

/** 三件套返回形（scape/canopy/canopyDepth 为 3a 侧声明的冻结件名——契约序 [秆管, 冠卡] 归 asset 入口 build；命名沿 iris/hemerocallis/ophiopogon/hosta/zephyranthes/hylotelephium { scape; canopy; canopyDepth } 同构〔草本无 bark → scape = 葶广义化承体秆管——键名沿族契约序，语义 = stem〕） */
export interface MiscanthusMaterialsBundle {
  scape: THREE.MeshStandardMaterial;
  canopy: THREE.MeshStandardMaterial;
  canopyDepth: THREE.MeshDepthMaterial;
}

/**
 * 单入口三件套聚合工厂（3a asset 入口 build 的冻结消费面：
 * `buildMiscanthusMaterials(level, preset) → { scape; canopy; canopyDepth }`）。
 * (level, preset) 路由序与 iris/hemerocallis/ophiopogon/hosta/zephyranthes/
 * hylotelephium 对应函数同构（冻结接口）：canopy 随 preset 双路由
 * （default/foliage——default = 盛穗两卡域全配方 / foliage = fan 叶域 only
 * 键控兜底；叶 SDF 与叶色跨 preset 恒同）；scape 无 preset 参（**秆管 =
 * default 单卡消费位**——scapeClosesAtAlt 标准型 foliage 管面恒 0〔vs hyl
 * 例外行两卡恒在的反向差分〕：foliage 几何下 scape 材质 = 无害多余件）；
 * canopyDepth 不随 preset 分叉（两卡共享深度链——foliage 几何下穗面卡域
 * 分支 = 无害死码）。每次调用三件全部 new（D17 所有权随调用移交，禁止模块
 * 级共享对象——缓存 dispose 语义）；level 缺省 'high'。
 */
export function buildMiscanthusMaterials(
  level: ProceduralLevel = 'high',
  preset?: string,
): MiscanthusMaterialsBundle {
  return {
    scape: createMiscanthusScapeMaterial(level),
    canopy: createMiscanthusCanopyMaterial(level, preset),
    canopyDepth: createMiscanthusCanopyDepthMaterial(level),
  };
}
