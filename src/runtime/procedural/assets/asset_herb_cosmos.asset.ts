/**
 * runtime/procedural/assets/asset_herb_cosmos —— 程序化植物资产：波斯菊
 * （FRPS 正名「秋英」；种口径 = **秋英 *Cosmos bipinnatus* Cav.**〔菊科
 * Asteraceae 秋英属——**族内同科第二成员**（coreopsis 015.8 开科后第二位，
 * 项目科清单零新增）；「波斯菊/大波斯菊」= FRPS 异名记名（中文泛称主档即
 * 本种）、「格桑花」藏语多源泛称收名录记档不构成换种压力；种界判据链（舌
 * 色粉紫-白 vs 黄秋英/硫华菊金黄-橙 + 末回裂片 ≤1.5mm 丝状 vs 2-5mm + 叶柄
 * 0-1cm vs 1-7cm + 瘦果 7-16 无毛 vs 15-30 被粗毛）防混入；'Sensation'/
 * 'Purity'/'Seashells'/'Sonata' 等 14 系品种域域外记档归族门变体线〕），
 * T015.9 地被/草本族**第九成员——轻轨常轨第七例（D46：herb Baseline
 * 015.1h + herbFamilyHarness 就位消费）+ HerbShapeProfile 转正定稿后纯
 * 消费第七例**（23 字段纯消费零结构改动——**五谱位承重**：①**头状双域卡
 * 第十七式第二消费者**〔朵级真比例头状复合花卡——舌轮 cos8θ 八瓣场 + 盘心
 * 点阵黄亮层 + 总苞环背衬单卡三域整卡承接 + 色轴三调 population / 舌片端部
 * 平截钝齿 / 盘心黄亮端三差分——整数瓣场第二例消费 + 朵级真比例第十二例〕
 * + ②**茎生体第二成员**〔fanCount 0 零值谱位第二例（hyl 后）+ **scape
 * ClosesAtAlt 例外行第二例**——茎管 = 株型骨架非花器不可关（foliage = 主茎
 * 管保留 160 恒 + 茎生叶保留 + 分枝管/花卡随花序层关的**双层管语义**：主茎
 * 骨架管 ∥ 分枝生殖管，vs hyl 单层茎管〕+ ③**多茎分枝株型**〔一年生直根
 * 多茎从基 4 + 每茎上部分枝 1 枝端一头——**族内分枝管第二消费**（hem 侧枝管
 * 先例后 herb 契约 branchCount > 0 第二例）+ 头数公式 scapeCount × (1 +
 * branch) = 8 ⊂ S1 每株 6-8 头带上沿〕 + ④**二回羽裂梳齿透空叶族内裂叶
 * 首例**〔整叶轮廓真比例卡 + 羽裂透空 alpha 梳齿条带归 3b——aspect 语义
 * 重构首例：字段承载整叶轮廓比 1.5-3.5、裂片丝状细度 ≤1.5mm 归 organ 组〕
 * + ⑤**粉白 population 色轴第九位**〔三调 posHash 人口门——深紫红 0.30 /
 * 玫红 0.50 / 白端 0.20（misc 穗双色门近邻扩展三档）+ 蕾-开门 budFraction
 * 0.25 前置——色层路由非几何二态〕 + 一年生自播丛生机制族内第八型 + 花建账
 * 跨族第十六例·草本第八例 + 果不建模第二十五例 + **一年生冬枯宿存轴第九点
 * 新谱位**（落叶宿根带外——营养体相非全年有效 + 冬季空档 Constraints）+
 * 秋花轴第二点（6-8 夏主窗 + 秋延至霜 9-11——epic「粉白秋花」选型承重）+
 * 花海 mass 语义（NCS mass/meadow/cottage/cutting 四位 .edu 直句）〕。
 * 入口契约组织方法复制自 asset_herb_coreopsis（同科同构最近先例：morphSeed
 * → slot → profile 路由 + preset 尾参路由 + presetSplitsGeometry 卡内容
 * 分源 + LOD 三档透传 + customDepthMaterial 通道 + 资产模块头账目口径），
 * 几何/结构语言见 ./tree/cosmos/cosmosGeometry 模块头（Step 3a 交付——
 * 一年生直根多茎从基 + 上部分枝 + 对生十字羽裂茎生叶 + 头状双域卡多枝多头
 * 花层的几何落地）。消费花海/秋花中龄盛花中丛 ≈0.93m 涌现〔config 域全典
 * 型带 [0.70, 1.05]m——Spec 工程带 0.6-1.2 主档中段收敛（NCS 2-4 ft +
 * 照片主流主档端；C1 三口径并列）；**族内体量谱大体量端第二位**：hyl
 * 0.30-0.70 与 misc 1.20-1.80 之间空档带填补——Baseline Diff 体量轴第九点；
 * **M8 机位档判定候选**（0.85m ×~7 ≈ 6m——hem 1.0m→M8 谱系对位第三点；
 * M3 不开判定候选 3c）+ VIEW_TARGET_Y ~0.55 候选〔茎生体花层带中点——预估
 * 候选非约束 3c 实测〕+ 近帧协议 1m 大花端（花径 4-5.5cm @1m ≈ 90-130px
 * ——coreopsis 同判 + <1m 不拍沿承）〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部茎高域/茎管游走/分枝姿态/茎生叶位/头状花卡花径与
 * 舌轮相位随机量（**rng 消费顺序即契约**：同 seed 逐位同结果；**双卡 × 三
 * 档六组合 rng 消费恒等 426**〔slot-0 真流闭包实测 = cosmosShapeProfile
 * 模块头算术摘要「预计 426」逐位对齐——骨架全程不读 preset + 档位只改
 * 发射 + 茎位零 rng（rank 均布 + ladder 四档梯度 + posHash 散布）+ 花卡
 * 位（茎顶直挂/分枝端派生）/头仰角/蕾-开门/三调门/盘心点阵位 posHash 零
 * rng 派生〕，结构计数类跨槽恒等 ⇒ 8 槽 × 双卡 × 三档 48 组合逐位恒等
 * 426——Slots 分件锁），几何生成全部在 ./tree/cosmos/cosmosGeometry（4
 * 主茎自直根冠基盘圆域零 rng 确定性发射〔Ø 3.6-5.5mm 中细档 radial 4 ×
 * segs 5 = 160 面〕+ 每茎上部分枝 1 枝端一头〔分枝管 radial 4 × segs 2 =
 * 16 面/枝 × 4 = 64——族内分枝管第二消费〕+ 对生十字茎生叶 12/茎 = 48
 * 真比例整叶轮廓卡〔零 rng 十字方位 + 每叶 6 rng 抖动 + 上部渐小 0.60〕+
 * 头状花卡 8〔顶生 + 分枝端各 1/茎——朵级真比例头状双域卡三域归 3b SDF〕
 * + 四域卡组 v 域 + LOD 发射计划 + minY 精确贴地）；全部数值依据 docs/
 * research/cosmos-reference.md Spec **@1.0**（2026-10-28 落盘——主代理
 * D38 终审 PASS 修正 2 项后定稿；开工校验一致），逐字段注释见 ./tree/
 * cosmos/cosmosShapeProfile（Step 2 交付——**该文件只读**）。形态参数类型
 * = 草本家族契约 ./tree/herb/herbShapeProfile（HerbShapeProfile 转正定稿
 * ——本资产 = 第九真实消费者：两扁平组 + scape 嵌套组全字段消费零增删）。
 * build 内做 morphSeed → slot → profile 路由（profileForSeed O(8) 纯查表
 * ，非槽种子回落 slot-0——公共签名不变，不扩 ProceduralBuild）。
 * params.seed 缺省回落 slot-0 锚点 morphSeed（morphSeedOf
 * ('asset_herb_cosmos', 0)——与 ProceduralSourceCache 传入值逐位一致：无参
 * 路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实草本：**消费主窗 0.70-1.05m
 * 涌现高 × 0.6-0.9m 丛径**（config 域全槽 ⊆ 候选域 [0.70, 1.05]——大体量
 * 端第二位；NCS 丛径 Width 2-3 ft 直配带）；8 槽实测涌现带〔双卡合读，
 * High 档，Step 3a 探针实测 2026-10-29（几何修复后复核值）〕高 **0.67-0.99m**
 * （default 0.72-0.99 茎顶花头整株 ∥ foliage 0.67-0.94 茎叶营养体——茎生体
 * 双卡同骨架差 8 头花层）/ 宽 **0.37-0.72m** / w/h **0.46-0.74**（**
 * recorded-band**——高茎竖向主导：茎生体高>宽相〔茎顶即包络顶 ⇒ 高径主导〕
 * 全槽低越族带下界 0.53 + 上端 slot-0/7 开散大丛 0.72-0.74——coreopsis 高
 * 出型窄叶丛同向邻带〔族带下沿外第四例〕）；原点 = 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/cosmos/
 * cosmosMaterials——3b 并行交付 **buildCosmosMaterials(level, preset)**
 * 单入口三件套 { scape; canopy; canopyDepth }〔**冻结签名——iris—
 * coreopsis buildXxxMaterials 同构**；3a/3b 合并对账归主代理收口——冻结
 * 接口①② 头状花卡宽公式 cosmosHeadCardWidthOf + RB 归一 COSMOS_HEAD_RB_
 * NORM / 四域 v 域 COSMOS_CARD_V_DOMAINS 3b 侧 import 对账〕+ 色锚单源
 * COSMOS_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结 **9 键**：
 * leaf/stem/budGreen 三器官绿〔stem 键 = 主茎管 + 分枝管材质色单源——
 * **foliage 恒消费管色键第二例**（hyl 后——scapeClosesAtAlt 例外行）〕+
 * 舌轮三调 population 色〔rayPurple 深紫红 / rayPink 玫红主档 / rayWhite
 * 白端——三调门的三档色层 = misc 双色门两键的扩展三键〕+ discGold 盘心
 * 黄亮层 + crownBlossom/crownFoliage 冠双行；3b/注册面/3c CROWN_PRESETS
 * import 消费，本表 swatch 自该导出零手写十六进制〕）；按 uv v 域四域分流
 * 〔阈值 3.0/6.0/7.0 族先例同构；单源 cosmosGeometry COSMOS_CARD_V_DOMAINS
 * ——首域 fan 叶 [0.0, 2.97] **空置**（fanCount 0 零值谱位第二例的域结构
 * 侧，hyl 先例）〕：
 *      0 茎管（主茎 4 + 分枝 4〔default〕；**两卡恒在**〔scapeClosesAtAlt
 *        例外行第二例：主茎管 = 茎生体骨架非花器——foliage 管组恒 160 ≠
 *        0 组非空，vs coreopsis 标准型管组空 D15 的差分〕）——scape 件：
 *        茎中绿单色（stem 键）
 *      1 冠卡（真比例整叶轮廓茎生叶卡 48〔两卡同保留〕+ **朵级真比例头状
 *        复合花卡 8**〔default〕）——canopy 件：叶 SDF（**二回羽裂梳齿透空
 *        族内裂叶首例**：整叶三角-卵形轮廓 + 羽裂透空 alpha 梳齿条带〔丝宽
 *        1.5mm × 齿距 3.5mm 透空率 ~57% 蕾丝身份轴〕+ 对生十字 + **aspect
 *        语义重构首例**〔整叶轮廓比 1.5-3.5 + 裂片细度 organ 组新轴〕+
 *        第十绿丝裂灰绿混相端 + 背光透射高透档候选）+ 头状花卡 SDF（**第
 *        十七式第二消费者**：舌轮 cos8θ 八瓣场 + 舌片椭圆状倒卵宽差〔外宽
 *        于内 0.45〕+ 端部平截 3-5 钝齿弱表达〔0.25 vs coreopsis 0.60 深缺
 *        刻〕+ 盘心点阵 40 黄亮层〔discGold〕+ 总苞环 8 齿背衬 + **蕾-开
 *        posHash 阈值门 + 三调 population 门**〔budFraction 0.25 ⇒ 蕾态绿
 *        苞球 budGreen / 开态 (gate−0.25)/0.75 三段 < 0.30 rayPurple /
 *        < 0.80 rayPink / ≥ 0.80 rayWhite——aLeafRand 宿主同值双消费；
 *        色层路由非几何二态〕+ 背光透射舌片中透 ∥ 盘心实心低透）+ 风动
 *        （草本三档——**高茎大花头摆幅上探档**〔Ø3-6mm × 1m 级茎 × 4-5.5cm
 *        头 ≤12-15mm 候选——coreopsis ≤9 后更长茎端〕+ 茎生叶梳齿卡摆幅
 *        ≤10-15mm 候选 + 整丛缓摆 ~5% + 分枝头随动 aBend；树高锚
 *        heightDomain 涌现值同源〔静态锚 = profile 域中值 0.875 口径〕——
 *        3b）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（管 0 / 卡 1，D15
 *      免组膨胀）；卡影裁切深度材质走 InstanceSource 契约通道
 *      customDepthMaterial（T009.5 立契）：build 返回三件套的 canopyDepth
 *      件（档位匹配；不随卡分叉——两卡共享深度链，SDF alpha 与表面材质
 *      共享同一 GLSL 字符串——shadow-visual-sop §1.4；GLSL 同源字符串归
 *      3b——几何/入口侧只透传引用）。
 *      **【3a∥3b 合并对账收口（2026-10-29——cosmosMaterials 落盘当日）】**：
 *      3a∥3b 并行期的本文件私有占位三件套整函数已删除、替换为真实 import
 *      （冻结命名 buildCosmosMaterials(level, preset) 三件套 { scape; canopy;
 *      canopyDepth } 逐位对上——nandina「冻结命名 + 合并对账校正 import」同
 *      款接线纪律）；customDepthMaterial = canopyDepth 接线（占位期「缺省不
 *      挂」的过渡态终结，T009.5 契约通道）；**冻结接口五项对账零偏离**（
 *      ①COSMOS_CARD_V_DOMAINS 3b 几何单源 re-export / ②色锚九键零内联全经
 *      COSMOS_PRESET_COLOR_ANCHORS / ③GAIN 1.30 + RB_NORM 几何单源派生 /
 *      ④tone remap 与 3a toneOf 逐式恒等 / ⑤树高锚 0.875 profile 域中值
 *      同源——明细见 3b 模块头合并对账节）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡
 *      随机茎生叶 ∈ [0,1) 同卡 6 顶点同值〔茎生叶第 6 rng draw 双职能——
 *      原始值即 aLeafRand 宿主、微尺度同值派生零额外消费〕；**头状花卡 =
 *      蕾-开 + 三调双门 posHash ∈ [0,1) 同值双消费**〔gate < budFraction
 *      0.25 ⇒ 蕾态绿苞球端——3b 色层路由；整头器官大卡位点阵语义零 s_c
 *      锚〕；管组恒 0）、aBend（风动摆幅权重，卡内根→尖非降；**头状花卡
 *      hw ≈ 1 归茎顶/分枝端随动**——高茎大花头摆动档的卡侧锚；管组恒 0）；
 *      aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类
 *      池键原生支持）；**default/foliage 两卡 geometry 不同**（default =
 *      茎系统 + 花序层全链保留〔主茎管 160 + 分枝管 64 + 茎生叶卡 48 +
 *      头状花卡 8 → 粉白花层多枝多头〕vs foliage = **花序层关闭 + 主茎管
 *      保留**〔**scapeClosesAtAlt = false 例外行第二例**（hyl 首例后）：
 *      茎管 = 茎生体骨架非花器——管面恒 160 ≠ 0 + 茎生叶 48 保留；**分枝管
 *      = 生殖分枝承头归花序层可关——foliage 恒 0**（双层管语义：主茎骨架
 *      管 ∥ 分枝生殖管，vs hyl 单层茎管 vs coreopsis 花茎全可关的谱位差
 *      分〕；花卡候选足额生成消费 rng 后不进 buffer——rng 消费恒等不破；
 *      花器官层 alt=0 断言资产测试侧自锁〕——卡内容分源；**总面互异型**：
 *      对账不变量 default.卡面 56 = foliage.卡面（茎生叶 48）+ 花序层卡面
 *      （花卡 8）——default 336 vs foliage 256 的结构性差分〔iris 502/70 ∥
 *      hem 1470/126 ∥ oph 400/160 ∥ hosta 462/32 ∥ zeph 218/50 ∥ hyl
 *      616/296 ∥ misc 504/192 ∥ coreopsis 440/60 同型第九例〕），
 *      ProceduralSourceCache 读 presetSplitsGeometry 令共享键含卡段（跨卡
 *      零共享）；Renderer resolvePoolKey 池键本含卡段无需消费。散布路径
 *      provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档
 *      ——非阻塞：default = 盛花粉白花层正是波斯菊花海/秋花散布背景主用例
 *      〔散布链恒 default〕）。
 *      **Low 侧亦互异**：default = 主茎 full 站点 160 + per 茎交叉双竖茎叶
 *      柱壳 4×2×2 = 16 + **粉白花面壳全量 8×2 = 16**（粉白花面壳 = 真实
 *      头状花卡位姿全量零重派生——粉白花层远读身份轴，观花资产判例）vs
 *      foliage = 主茎管 160 + 茎叶柱壳 only 16——粉白花面壳的 Low 侧身份
 *      轴（观花资产 Low 双卡几何互异草本第九例）。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行
 *      均 import profile 侧 COSMOS_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 盛花·粉白花层
 *      高出（**#aa7e82** = crownBlossom 粉紫白 population 花层 × 灰绿丝裂
 *      茎叶混相 (170,126,130)——三调加权花色〔rayPurple×0.30 + rayPink×
 *      0.50 + rayWhite×0.20〕× 0.65 + leaf×0.35 派生〔profile 单源算式〕：
 *      8 头 × Ø4-5.5cm on 0.70-1.05m 多茎的花层高出细裸茎上方受光〔S4
 *      远读「粉色浮层」直证——高出花层主导远读端 0.65 权重〕；**粉谱位
 *      herb 第二例登账**〔hyl 冷粉 0xa3b6ab 灰绿冷粉后饱和玫红端——符号
 *      翻转差分〕） / foliage = 纯茎叶·丝裂灰绿丛（**#8fb985** =
 *      crownFoliage 叶第十绿远距提亮派生端 (143,185,133)——族内中亮中低
 *      饱和丝裂灰绿混相端〔同绿对教训锁逐位核验〕；**一年生——foliage 卡
 *      = 生长季营养体相非全年有效**〔Annual 霜杀无宿根 + 冬季空档
 *      Constraints 记档——落叶宿根带外新谱位第九点，vs 鸢尾/麦冬常绿〕；
 *      **管面保留例外行第二例**：主茎管恒在 ⇒ 本卡同消费 stem 管色键〕；
 *      无 autumn/winter 键〔一年生冬枯 + 花身份资产键控无先例 ⇒
 *      presetSplitsGeometry 季相人口不触发〕。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存
 *      会 dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本
 *      资产不表达——详见 cosmosShapeProfile 模块头 Unknown 节）：果（三判据
 *      否决第二十五例——瘦果 8-16mm 含喙亚像素）、秋末残头（c10 dried
 *      spent heads——残头观感 Constraints 归消费态）、谢花褐变头
 *      （deadheading 消费态背书）、盘心单朵管状花（点阵统计承载）、总苞片/
 *      副萼苞单片建卡（总苞环带统计承载）、舌状花单片建卡（舌轮 cos8θ 场
 *      单卡承载）、多枝分枝管变幅（FOC ± throughout——每茎恒 1 枝、头数由
 *      scapeCount × (1 + branch) 承载）、叶柄（近无柄 0-1cm——柄段归零不
 *      建二段）、倒伏/披散态（staking 直句——工程直立-微倾 population 带
 *      承载）、纺锤状直根（地下不可见）、自播扩张行为（readily reseed——
 *      散布语义归族门/T003 线）、一年生冬枯管理（无 winter/autumn 键
 *      Constraints）、病虫/香味（不进消费主面）、品种域（'Sensation'/
 *      'Purity'/'Seashells'/'Sonata'/'Versailles' 等 14 系——域外记档归
 *      族门变体线〔iris f. alba 判例链第十例，「波斯菊/格桑花」混称域防
 *      混入〕）。
 * LOD（T015.9 三档交付，家族方法复制 + 秋英差分⑤）：build 透传
 *      params.level（缺省 'high'——旧无参路径逐位不变）到几何与三件套
 *      材质工厂；三档同 rng 流同骨架/茎位/分枝/叶位/头状花卡候选决策（档
 *      间不变量，发射计划见 cosmosGeometry 模块头；**Mid 茎生叶温和掩码
 *      ordinal%4<3 保 36/48** + 花卡 16 全量〔观花资产花卡不掩码判例〕+
 *      管不降 ⇒ **Mid default 312 越 Mid 下界 400 → measured-only 记档**
 *      〔Step 1 裁定 6 预授权——细裂掩码构型带：掩码只减不增 ⇒ 任何掩码
 *      档恒 < 400 全量 336，measured-only 唯一解；仍取温和掩码 = 族 Mid
 *      几何降质惯例〕；**Low = 主茎 full 站点 160**〔band 地板判定制——
 *      隔站 96 + 壳 32 = 128 < 130 族带下界违约否决 + 4 主茎竖线骨架剪影
 *      连续双否决〔zeph/oph/hyl full 保位同判第四例〕〕+ **分枝管不发射**
 *      〔hem 侧枝管 Low 不发射先例〕+ 茎叶柱壳 4×2×2 = 16 + **粉白花面壳
 *      全量 16** ⇒ **Low default 192 ⊂ [130, 300] 带内**；foliage = 256/
 *      232/176〔**主茎管 160 恒 + 茎生叶 only：High/Mid 结构性越下界
 *      measured-only + Low 176 ⊆ [130, 300] 带内——foliage Low band 第二
 *      例**〔hyl 216 首例后管面保留型 foliage 的结构性落带；bandPolicy.
 *      foliage.low = band 第二例〕〕）；levels 声明三档（D27 首版最小化
 *      [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算实测记档（预算制 D19.8——lod-spec §5.2 草本行消费，Step 3a
 *      探针 2026-10-29，8 槽 × 3 档 × 双卡 48 组合逐组合同值〔结构计数类
 *      跨槽恒等〕）：**High default 336 ⊂ ≤ 2000 带内**（茎生叶 48×2 =
 *      96 + 花卡 8×2 = 16 + 主茎管 160 + 分枝管 64——**Step 2 预估 336
 *      逐位对齐**；管面主导构型 224/336 ≈ 67%——多茎分枝竖线群）；**
 *      Mid default 312 越 [400, 600] 下界 measured-only**（茎生叶掩码 36
 *      + 花卡全量 + 管不降——差分⑤越下界判定记档）；**Low default 192
 *      ⊆ [130, 300] 带内**（主茎 full 站点 160〔band 地板判定制〕+ 分枝
 *      不发射 + 茎叶柱壳 16 + 粉白花面壳 16）；**foliage 256/232/176**
 *      （主茎管 160 恒 + 茎生叶 48/36/壳 8——High/Mid 越 Mid 下界
 *      measured-only〔管面保留型 foliage 第二例：hyl 296/248 后〕；**Low
 *      176 ⊆ [130, 300] 带内——foliage Low band 第二例**）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildCosmosGeometry } from '../tree/cosmos/cosmosGeometry';
import { COSMOS_PRESET_COLOR_ANCHORS, COSMOS_SHAPE_PROFILES } from '../tree/cosmos/cosmosShapeProfile';
import type { CosmosCardPresetId } from '../tree/cosmos/cosmosShapeProfile';
import { buildCosmosMaterials } from '../tree/cosmos/cosmosMaterials';
// 3b 交付（park-shader-agent Step 3b）：buildCosmosMaterials(level, preset)
// → { scape; canopy; canopyDepth } 单入口三件套（iris—coreopsis
// buildXxxMaterials 同构冻结签名）+ 色锚单源 COSMOS_PRESET_COLOR_ANCHORS
// 在 profile（Step 2 冻结 9 键——本文件 swatch 同源消费）+ 四域 v 域常量
// COSMOS_CARD_V_DOMAINS 与头状花卡宽公式 cosmosHeadCardWidthOf / RB 归一
// COSMOS_HEAD_RB_NORM（**冻结接口 1/2：3a cosmosGeometry 侧单源导出 → 3b
// import/re-export 消费 → 测试锁两侧逐位相等**——合并对账位①②，单源方向
// = 3a 几何侧）。**3a∥3b 合并对账收口 2026-10-29**：占位三件套整函数删除、
// 替换为上方真实 import（冻结命名逐位对上；五项冻结接口对账零偏离——见文
// 件头合并对账注）。

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花粉白花层混相身份卡 / foliage = ANCHORS.crownFoliage
 *  纯茎叶丝裂灰绿丛〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出〕） */
const COSMOS_PRESET_SWATCH = {
  /** default 盛花·粉白花层高出（= 锚 crownBlossom #aa7e82——三调 population
   *  花层 × 灰绿丝裂茎叶远距混相身份端；profile 单源派生算式；观花资产
   *  default 即身份卡〔散布链恒 default〕；粉谱位 herb 第二例〔hyl 冷粉后
   *  饱和玫红端〕——3c 键级计数对账实数回填承载位） */
  default: COSMOS_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 纯茎叶·丝裂灰绿丛（= 锚 crownFoliage #8fb985——叶第十绿远距
   *  提亮派生端；profile 单源；营养体相读向〔**一年生——foliage 卡 = 生长
   *  季营养体相非全年有效**：Annual 霜杀 + 冬季空档 Constraints 记档——
   *  落叶宿根带外新谱位第九点〕；scapeClosesAtAlt false 例外行第二例——
   *  主茎管保留 + 分枝管/花卡随花序层关〕；CROWN_PRESETS foliage 行同源） */
  foliage: COSMOS_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_herb_cosmos',
  name: '波斯菊',
  category: 'plant',
  tags: ['植物', '草本', '波斯菊', '秋英', '秋英属', '菊科', 'Asteraceae', '观花', '粉白花', '头状花序', '多茎分枝', '羽裂叶', '花海', '一年生', 'herb', 'cosmos', '品种谱域外记档'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T015.9 八槽形态向量——体量 × 叶:花层比例 × 丛簇密度三差异轴，茎生体多茎分枝谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 336, // 实数 = slot-0 锚点 High 档 default 结构计数（茎生叶 48×2 96 + 花卡 8×2 16 + 主茎管 160 + 分枝管 64——Step 3a 冻结账目；多档起声明面取细模档；Step 2 预估 336 逐位对齐）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（iris—coreopsis 同构通道——canopy 链 High →
  // Mid → Canopy → Culled；**M8 机位档判定候选**〔0.85m ×~7 ≈ 6m——hem
  // 1.0m→M8 谱系对位第三点；M3 不开判定候选 3c〕）；canopy 源由
  // CanopySourceCache 经 broadleafCanopyProxy 工厂提供（**双层株型簇表**
  // = buildCosmosGeometry stats.clusters〔茎生叶柱 4 行 level 0 叶幕层 +
  // 头状花冠 8 行 level 1 高出花层——BroadleafClusterStatsRecord 同构，
  // 跨档/跨卡恒等〕；物种表/CROWN_PRESETS 增行归 3c 注册面——本文件不触
  // 共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'herb' }, // herb family 第九消费者（地被/草本族第九成员——轻轨常轨第七例；注册面计数对账归 3c）
  // 色卡（T015.9 两卡——Step 1 裁定 6：default 身份卡〔盛花·粉白花层高出
  // ——观花资产散布恒 default 即盛花：蕾 0.25 绿苞球 / 0.75 开态三调粉紫-
  // 玫红-白 posHash 人口〕+ foliage 纯茎叶丝裂灰绿丛〔T024 'foliage' id 域
  // 消费者语义位；**一年生——foliage 卡 = 生长季营养体相非全年有效**：Annual
  // 霜杀 + 冬季空档 Constraints 记档——落叶宿根带外新谱位第九点〕；无
  // autumn/winter〔一年生冬枯 + 花身份资产键控无先例 ⇒ 季相新增人口不触
  // 发〕、无变体卡〔'Sensation'/'Purity'/'Seashells'/'Sonata'/'Versailles'
  // 等 14 系品种域域外记档归族门变体线——iris f. alba 判例链第十例，「波
  // 斯菊/格桑花」混称域防混入；'Purity' 白花纯系与 population 白端的重叠
  // 语义记档：品种白系域外、种内变幅白端在档〕；swatch 两处同源：default
  // = ANCHORS.crownBlossom / foliage = ANCHORS.crownFoliage——零手写十六
  // 进制）
  presets: [
    { id: 'default', label: '盛花·粉白花层高出丛', swatch: hexOf(COSMOS_PRESET_SWATCH.default) },
    { id: 'foliage', label: '纯茎叶·丝裂灰绿丛', swatch: hexOf(COSMOS_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——**花序层关闭 + 主茎管保留型
  // ·scapeClosesAtAlt false 例外行第二例**〔hyl 首例后〕，仅此一处）：
  // default/foliage 两卡 geometry 不同（default 茎系统 + 花序层全链保留 vs
  // foliage 花序层关闭 + 主茎管保留〔双层管语义：主茎骨架管 160 恒 ∥ 分枝
  // 生殖管/花卡随花序层关〕——卡内容分源；**总面互异型**：default 336 vs
  // foliage 256 的结构性差分；**Low 侧亦互异**：default 主茎 160 + 茎叶柱
  // 壳 16 + 粉白花面壳 16 vs foliage 主茎 160 + 茎叶柱壳 only——粉白花面
  // 壳的 Low 侧身份轴）——ProceduralSourceCache 读本字段令共享键含卡段
  // （跨卡零共享）；Renderer resolvePoolKey 池键本含卡段无需消费。散布路
  // 径 provideSource 不携 preset → 散布实例恒 default 卡（族先例同款记档
  // ——非阻塞）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-29（几何修复后
    // 复核值）：h 0.67-0.99 / w 0.37-0.72**——双卡合读：default 0.72-0.99
    // 茎顶花头整株〔含头状花卡心上抬 + 卡面全幅〕∥ foliage 0.67-0.94 茎叶
    // 营养体〔茎生体双卡同骨架差 8 头花层〕；外沿取整对账：min 向下 / max
    // 向上——0.6701→0.66 / 0.9940→1.0 / 0.3722→0.36 / 0.7171→0.72。物种锚
    // slot-0 default **0.93m 高**涌现（全典型带 [0.70, 1.05] 域内种子涌现
    // 的锚点株——花海中龄盛花中丛；w 0.61 ⊂ 丛径 NCS 0.6-0.9m 带；w/h 0.74
    // 高茎竖向主导 ⊂ 记档带）；物理冠幅 = 直根冠茎基散布 fanBaseRadius +
    // 分枝外伸 + 叶外展共构）
    heightRange: { min: 0.66, max: 1.0 },
    widthRange: { min: 0.36, max: 0.72 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T015.9 八槽形态向量——iris—coreopsis
 * profileForSeed 同构）：枚举 8 槽 morphSeedOf 逐位比对还原 slot 索引（O(8)
 * 纯查表，确定性）；非槽种子（如测试直传任意 seed）与未填槽一并回落 slot-0
 * 标准组合（先例前后行为兼容同构）。**不扩展 ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return COSMOS_SHAPE_PROFILES[Math.min(slot, COSMOS_SHAPE_PROFILES.length - 1)]!;
  }
  return COSMOS_SHAPE_PROFILES[0]!;
}

/**
 * **3a∥3b 并行期占位三件套〔已删除——合并对账收口 2026-10-29〕**：占位
 * 函数 buildCosmosMaterialsPlaceholder 整体移除，build 内消费 3b 真实
 * buildCosmosMaterials(level, preset) 三件套（含 canopyDepth 深度链接线
 * ——占位期「customDepthMaterial 缺省不挂」的过渡态终结；冻结接口五项
 * 对账零偏离，见文件头合并对账注）。
 */
export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（Step 1 裁定 6——观花资产卡序：default = 盛花
  // 粉白花层身份卡〔散布链恒 default 即盛花〕）：几何路由 default/foliage
  // 两卡源（foliage = 花序层关闭 + 主茎管保留〔结构级·例外行第二例〕；
  // CosmosCardPresetId 双值卡位——未知卡 id 回退 default）
  const preset: CosmosCardPresetId = params?.preset === 'foliage' ? 'foliage' : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildCosmosGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [茎管, 冠卡]——mergeGeometries 层序）：scape 两卡恒在
  // （**例外行第二例：foliage 主茎管保留——管组非空 ≠ 先例标准型空组〕）/
  // canopy 随两卡色域路由（default = 四域全配方〔羽裂叶 SDF + 头状花卡三
  // 域〕/ foliage = 茎生叶域 only 键控兜底）/ canopyDepth 不随卡分叉（两卡
  // 共享深度链——档位随 level 匹配）；
  // customDepthMaterial 通道接线（T009.5 契约通道——合并对账收口 2026-10-29：
  // 占位期缺省不挂的过渡态终结）
  const { scape, canopy, canopyDepth } = buildCosmosMaterials(level, preset);
  return {
    geometry,
    material: [scape, canopy],
    customDepthMaterial: canopyDepth,
  };
}
