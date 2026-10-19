/**
 * runtime/procedural/assets/asset_shrub_nerium —— 程序化植物资产：夹竹桃
 * （*Nerium oleander* L.〔夹竹桃科 Apocynaceae 夹竹桃属常绿直立大灌木——
 * FRPS 63:147 / FOC 16:173；单种属——FOC 属描述 "One species"；种下归并口径
 * 钉死 *N. oleander* 学名域〔旧 N. indicum 异名〕；重瓣品种群 + 白花 cv.
 * Paihua 域外记档归族门变体线——presets 主锚原种单瓣 5 裂红粉谱〕），
 * T014.12 灌木族**第十二成员**——**族内观花子域第八例（轻轨常轨第六例）
 * + 夹竹桃科 Apocynaceae 族内首例〔第十二科——项目级新科〕+ 单种属
 * （nandina 同型）+ 窄披针叶形首例（族内最窄单叶 aspect 4.4–6.4）+ 轮生
 * 叶序首例（叶序三态族内首次集齐：π 对生 ↔ 黄金角互生 ↔ 2π/3 轮生——对列卡
 * 语言轮生改写，hibiscus 互生改写同型第二种）+ 副花冠（corona）花型新语言
 * （漏斗长筒 + 喉部弱表达位——花型谱系第十式）+ 连续花轴第二例（rosa「月月
 * 红」后——「花期几乎全年，夏秋为最盛」株级统计态）+ 常绿观花第二例（山茶后）
 * + 朵级真比例花卡第六例·带下端贴边档（花径主锚 3–3.8cm 近 1:1——rosa 集生
 * 簇方法 + 杜鹃枝顶位第二跳：簇人口 n ∈ {4,…,8} + 总梗/花梗差分位）+ 外冠壳
 * 路由门 FLOWER_SHELL_Q（q≥0.72）消费第五例 + 单朵卡心锚定修（014.10R 公共
 * 修）第六资产 + 枝龄两段门控第十二式（弱色差——嫩绿灰 ↔ 老灰绿）+ 果不建模
 * 第十三例（「栽培很少结果」物理缺席强否决）+ 卡序 default 盛花 ∥ foliage
 * 惯例第八例（置换守恒型）**。方法复制自 syringa asset_shrub_syringa
 * （同构 6 干 4 级链骨架〔6 干 / 簇位 432 / K9 / 皮面 3252〕：入口契约组织 +
 * preset 尾参路由 + presetSplitsGeometry 卡内容分源 + LOD 三档 + 资产模块头
 * 账目口径）；花卡集生簇语言自 rosa、轮生节列卡自 hibiscus 改写先例——
 * 3a 差异位见 ./tree/nerium/neriumGeometry 模块头），消费造型档南方公园/
 * 道路旁中龄多干密丛常绿盛花个体 ≈2.8m〔Spec 消费摘要体量工程主窗
 * [2.5, 3.2]m——FRPS「高达5米」域外老株端 + NC State 1.5–5.9m × rounded
 * 典型栽培态锚定；w/h 1.00 rounded 近等主锚 ⊂ 本资产裁定谱 [0.90, 1.10]
 * ⊆ 族工程带 [0.74, 1.22]〕。
 *
 * 职责：D19 契约链上的 slot-0 锚点形态资产——build(params?) 以 mulberry32
 * (params.seed) 驱动全部分枝/簇位/卡候选随机量（**rng 消费顺序即契约**：同
 * seed 逐位同结果；**双卡 rng 恒等**：default/foliage 同槽同 seed 消费次数
 * 逐位恒等〔slot-0 三档 × 双卡六组合真流实测 **36813**——骨架/干/枝/簇位/
 * 轮生叶位/花位候选生成不读 preset，preset 只进「消费后映射」〔default 入门
 * L4 顶位簇候选末 n 位 → 朵级集生花卡 ∥ foliage 恒全轮生叶卡——花路由结构性
 * 关闭，neriumGeometry 模块头设计①②③〕），几何生成全部在
 * ./tree/nerium/neriumGeometry（常绿直立开展 rounded 密丛多干发射骨架
 * 〔6 干 4 级链 + 首过渡 ts 0.18 近地面分枝位〕+ 轮生节列窄披针叶卡/朵级
 * 集生花卡双卡语言〔+ 下段对生域门控回退〕+ 三域卡组 v 域 + 通透过滤 +
 * minY 精确贴地）；全部数值依据 docs/research/nerium-reference.md Spec
 * **@1.0**（2026-10-19 落盘——主代理 D38 终审通过零修正；开工校验一致），
 * 逐字段注释见 ./tree/nerium/neriumShapeProfile（Step 2 交付——**该文件
 * 只读**）。形态参数类型 = 灌木家族契约定稿 ./tree/shrub/shrubShapeProfile
 * （**定稿后第十纯消费成员**——51/51 逐字段消费零字段增删/改名/类型变化
 * 〔9 接口 51 声明属性：槽 profile 侧 46 + preset 维 5〕，稳定性第十一轮
 * 续证——零 D31.2）；build 内做 morphSeed → slot → profile 路由
 * （profileForSeed O(8) 纯查表，非槽种子回落 slot-0——公共签名不变，不扩
 * ProceduralBuild）。params.seed 缺省回落 slot-0 锚点 morphSeed
 * （morphSeedOf('asset_shrub_nerium', 0)——与 ProceduralSourceCache 传入值
 * 逐位一致：无参路径 = 缓存路径 = 同一棵锚点株）。尺度参照真实灌木：
 * **消费主窗 2.5–3.2m × 常绿直立开展 rounded 密丛**（config 域全槽 ⊆ 主窗；
 * 8 槽实测涌现带〔双卡合读，High 档，Step 3a 探针 2026-10-19 三轮收档后〕
 * 高 **2.750–3.583m** / 宽 **2.548–3.581m**——**体量带上溢记档**：slot-1/3/5
 * 涌现 3.24/3.45/3.58 超工程主窗上沿 3.2〔种子涌现因子高端 × 体量域上段
 * 乘积端——报主代理记档；config 域本体 ⊆ 主窗、域值面归 Step 2 冻结不
 * 回调〕；**涌现 w/h 0.786–1.209 ⊆ 族工程带 [0.74, 1.22] 无越带槽**
 * （slot-0 锚涌现 2.750 = 锚 2.8 −1.8% ⊂ ±10% 锚准带；物理冠幅 = 干姿 +
 * 枝级外拱 + 中长卡外伸 + 花位外冠共构〔十先例同型〕）；**M14 机位档**
 * （2.8m 主体 ×5.2 ≈ 14.5m²——hibiscus/山茶/紫荆/紫丁香/夹竹桃中大窗
 * 第五例观花；VIEW_TARGET_Y 丛心中点 ~1.4 归 3c Stage 定档）；原点 =
 * 底部中心 minY 精确 0。
 * 材质分层表（materialIndex → 部件 → 材质；配方在 ./tree/nerium/
 * neriumMaterials——**3b 交付（park-shader-agent 并行 Step）+ 合并对账归
 * 3c 派遣前**：buildNeriumMaterials(level, preset) 单入口三件套 { bark;
 * canopy; canopyDepth } + 族工厂 createNeriumCanopyMaterial /
 * createNeriumBarkMaterial（speciesRegistry 冠色代理面——3c 注册面）+ 色锚
 * 单源 NERIUM_PRESET_COLOR_ANCHORS **在 profile**〔Step 2 冻结十键：
 * flowerRed/flowerPink/flowerWhite/flowerYellow/throat/leaf/crownBlossom/
 * crownFoliage/twig/oldStem；3b/注册面/3c CROWN_PRESETS import 消费，本表
 * swatch 自该导出零手写十六进制〕；按 uv v 域三域分流〔**族内三域卡组规范
 * 第十二数据点**：轮生叶域 v ∈ [0.0, 2.97]（u = 卡内横向 0–1 空间坐标——
 * 族级跨族契约）/ 花卡域 v ∈ [3.0, 5.95]（u = **卡心横向锚 s_c**〔014.10R
 * 单朵卡心锚定——朵级真比例卡适用第六资产：s_c = dot(卡心, 右手基宽轴)/
 * NERIUM_FLOWER_CARD_W_MID，SDF 朵位锚定卡 uv 中心；**归一分母 = 几何侧
 * 冻结导出 NERIUM_FLOWER_CARD_W_MID = 0.035**〔neriumGeometry 单源——
 * 3b import 消费禁硬编码，已对账一致〕〕）/ 皮域 v ∈ [6.0, 6.97]（逐管
 * 归一弧长——**枝龄两段 v 域门控第十二式**：v = 6.0 + ageNorm·0.97 单调
 * 〔**老 0 ↔ 嫩 1**〕，嫩端绿灰 twigColor ↔ 老端灰绿 oldStemColor——两段
 * 弱色差谱无中段，域阈值 3.0 / 6.0〕）：
 *      0 树皮（6 基干 + 四级枝 + 底盖——纯拓扑 3252 恒等口径）—— bark 件：
 *        **皮语言不立号第十二例维持**（裁定 7——多干密丛皮面可见度低
 *        euonymus 先例；两段弱色差谱由枝龄 v 域门控两端承载；**bark 配方
 *        不读 preset**〔皮面跨卡恒等的材质面保证〕）
 *      1 冠卡（轮生节列窄披针叶卡 + 朵级集生花卡〔default〕——三域卡组）
 *        —— canopy 件：叶 SDF（**族内最窄单叶首例**：窄披针轮廓〔长 11–15
 *        × 宽 2–2.5cm FRPS 域〕+ 先端急尖 + 基部楔形 + 全缘零齿载波
 *        + 中脉凹凸二面色层 + 平行密脉弱表达 + 革质光亮端 + 叶缘反卷缘带
 *        暗弱表达 + 叶面深绿/叶背浅绿二面 + 背光透射）+ 花 SDF（**漏斗
 *        长筒构型第十式**：筒长/全长 ≈0.5 长筒端 + 5 裂倒卵圆瓣 + **副花冠
 *        喉部弱表达位**〔5 尖齿环带 SDF 域存在性 + 材质测试锁、可见性不
 *        承诺——mume 亚像素纪律谱〕+ 蕊 5 内藏减法位 + 红粉双主/白稀/黄稀
 *        统计谱 + 朵级统计变奏 aLeafRand）+ 风动（aSeed 整丛缓摆〔M14
 *        2.8m 档〕+ aBend 卡级两档 v 域路由——花卡面卡快颤档 ∥ 轮生叶卡
 *        中频中幅）——全归 3b SDF 域。
 *      注：层间 mergeGeometries useGroups=true → 恰 2 组（皮 0 / 卡 1，D15 免组
 *      膨胀）；卡影裁切深度材质走 InstanceSource 契约通道 customDepthMaterial
 *      （T009.5 立契）：build 返回三件套的 canopyDepth 件（档位匹配；**不随卡
 *      分叉**——两卡共享深度链，SDF alpha 与表面材质共享同一 GLSL 字符串——
 *      shadow-visual-sop §1.4；GLSL 同源字符串归 3b——几何/入口侧只透传引用）。
 * 卡顶点属性（几何固有，冻结契约沿用——本资产零新增）：aLeafRand（逐卡随机
 *      ∈ [0,1) 同卡 6 顶点同值——两卡种共用变奏宿主；花卡 uv.u 与 aLeafRand
 *      同值双消费〔锚定 + 统计谱一源，signed 实数〕；皮组恒 0）、aBend（风动
 *      摆幅权重，卡内根→尖非降——两卡种同公式，花卡面卡的顶点契约实值；皮组
 *      恒 0）；aSeed = 实例级个体相位（Runtime/D20.4 注入，几何零提供）；
 *      vTreePos/vCardNrm = 3b varying 接线（几何侧零额外属性）。
 * **双卡缓存契约（D19.2/D44 结构级变体——presetSplitsGeometry: true）**：
 *      preset 进 sourceKey 分桶（sourceKeyOf(assetId, slot, preset)——树类池
 *      键原生支持）；**default/foliage 两卡 geometry 不同**（default 轮生叶 +
 *      朵级集生花卡混布人口 vs foliage 全轮生叶卡人口——卡内容分源；**卡序
 *      惯例第八例**〔default = 盛花常绿花叶同放满冠身份卡 ∥ foliage = 纯叶
 *      无花——**置换守恒型**：foliage.leafCards = default.leafCards +
 *      default.flowerCards——1:1 置换守恒，High/Mid 总面与 preset 无关〕，
 *      pittosporum/…/紫丁香结构级分源后**第十一例**），ProceduralSourceCache
 *      读 presetSplitsGeometry 令共享键含卡段（跨卡零共享）；Renderer
 *      resolvePoolKey 池键本含卡段无需消费。散布路径 provideSource 不携
 *      preset → 散布实例恒 default 卡（族先例同款记档——非阻塞：default =
 *      盛花红粉花簇正是观花资产散布背景主用例〔观花身份资产 default 即身份卡
 *      ——任务书裁定 2〕）。**派遣简报「presetSplitsGeometry 不声明」句的
 *      对账裁定记档（合并对账项）**：任务书/Profile 的「presetSplitsGeometry
 *      人口不触发」实指 **nandina 式 autumn 季相键新增卡人口不触发**（本资产
 *      无 autumn/winter 键——裁定 8），非「不声明缓存分源位」；双卡几何互异
 *      （花卡人口 + Low 花面壳）在 ProceduralSourceCache 的 D44 #3 共享键语义
 *      下**必须**声明 true（gardenia/rosa/rhododendron/hibiscus/camellia/
 *      syringa 全链 19 资产同判——不声明 = foliage 条目错配 default 几何的
 *      伪分源缺陷），故本表声明 true——偏离派遣简报字面、依代码现状与全先例
 *      链，报主代理合并对账终裁。
 * **色卡两卡（D44——三处同源纪律：本表 swatch 与 3c CROWN_PRESETS 冠色行均
 *      import profile 侧 NERIUM_PRESET_COLOR_ANCHORS 消费〔单源在
 *      profile〕，色值零双写零手写十六进制）**：default = 盛花·红粉花簇（**
 *      #966a6f** = crownBlossom 红粉双主混相端 (150,106,111)——红粉花簇群 ×
 *      深绿叶幕的远距混相〔连续盛花满冠被覆——株级统计态的花盖度高位〕；
 *      **rosa #a05855 红单主对位——本资产深红粉双主取混相值**〔裁定 5〕；
 *      **红粉键登账承载行**〔裁定 9——键级计数 55→57 预期，3c 实数回填〕）
 *      / foliage = 无花·绿叶丛（**#377b4d** = crownFoliage 叶绿锚远距提亮
 *      派生端 (55,123,77)——观花资产无花态冠色 = 远距读向端〔rosa/山茶同构〕
 *      ；叶色两卡同源〔材质叶域 GLSL 逐字同源〕，foliage = 花后/非盛花读向
 *      的绿叶冠〔T024 'foliage' id 域——第八例〕；**冠变干不变**：两卡干/
 *      骨架/皮相同渲）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象，D17）；不建模记档（Spec 有事实、本资产
 *      不表达）：果（裁定 6 三判据否决**第十三例**——蓇葖 2 圆柱状 + **「栽培
 *      很少结果」物理缺席强否决** + 果期冬春错位 + 无观果权威句）、winter 卡
 *      + **autumn 键**（裁定 8——常绿处置沿承山茶/栀子/海桐/珊瑚树链第五例
 *      + 花身份资产键控无族内先例 ⇒ nandina 式 presetSplitsGeometry 季相新增
 *      人口不触发）、clipped 卡（消费形制 = 南方公园/风景区/道路旁自然栽培丛
 *      ——绿篱修剪态归散布线）、变体卡（重瓣品种群〔FOC 科级「重瓣仅栽培
 *      形式」+ FRPS 15–18 枚三轮构型〕+ 白花 cv. Paihua 花色全域翻转——域外
 *      记档归族门变体线，裁定 5）、芳香（FOC "fragrant" + FRPS「花芳香」——
 *      非视觉身份轴记档不建模〔osmanthus/gardenia/syringa 先例链第四例〕）、
 *      **毒性**（FRPS/FOC/NC State 三源「毒性极强」——**Constraints 层记档
 *      不入建模面**〔种植禁忌语境，非视觉身份轴；参数面与色锚零涉及〕）、
 *      朵级细构（花萼红色细裂片 3–4mm / 蕊 5 内藏 / 嫩枝稜与微毛 / 侧脉
 *      平行密生每边 120 条 / 叶柄腺体——近景亚像素档记档不建模〔rosa 皮刺
 *      亚像素否决判例法同判〕）、朵级开谢时相（连续盛花株级统计态——朵级
 *      零承诺，裁定 2）——详见 neriumShapeProfile 模块头。
 * LOD（T014.12 三档交付，家族方法复制）：build 透传 params.level（缺省
 *      'high'——旧无参路径逐位不变）到几何与三件套材质工厂；三档同 rng 流
 *      同骨架/簇位决策（档间不变量、发射计划见 neriumGeometry 模块头；
 *      **Mid 轮生叶卡掩码 j%2<1 奇偶位减载 + 花位末 n 位段 ⊇ j=8 恒入选保
 *      花身份 Mid 延续**〔每入门簇 ≥ 2 朵 Mid 存活——K9 奇数判例 nandina
 *      K3/hibiscus K9/rosa K7 同构〕；**Low = 逐保留簇横展叶壳卡〔窄长放射
 *      叶幕的水平剪影——两余量各吞并 High bbox 两侧代表域〕+ default 朵级
 *      花面壳卡隔簇访问**〔观花资产红粉花冠混相无叶色承载位 ⇒ 花域壳卡 =
 *      唯一承载——**Low 双卡几何互异**〔花面壳卡人口差——hibiscus/rosa/
 *      杜鹃/栀子/紫丁香后**第五例**〕〕）；levels 声明三档（D27 首版最小化
 *      [{id}]——调度阈值归 Runtime 常量不进 Profile）。
 * LOD 预算锁定账目（预算制 D19.8——灌木族带 014.1 终态：High ≤ 20000 / Mid
 *      2500–5000 / Low 800–1600）。8 槽 × 3 档 × 双卡实测带（Step 3a 探针
 *      2026-10-19 三轮收档后，规范种子 morphSeedOf；nerium Structure/Lod
 *      分件锁 + 基线 JSON nerium 成员行回填归主会话收口）：**High 总面
 *      6770–8864 ≤ 20000**（slot-0 default 皮 3252 + 轮生叶 2032×2 + 花卡
 *      217×2 = **7750** / foliage 皮 3252 + 轮生叶 2249×2 = 7750——**双卡
 *      同值**：花卡 1:1 置换伴生叶 ⇒ 总面与 preset 无关的结构性保证〔对账
 *      不变量 foliage.leafCards 2249 = default.leaf 2032 + flower 217——
 *      rosa/杜鹃/山茶/栀子/紫丁香守恒式后续〕；结构性上限 11028〔皮 3252 +
 *      卡候选 3888×2〕；任务书预期带 ~6000–9800 带内）；**Mid 2868–3928
 *      ⊆ [2500, 5000]**（K9 候选计划下 Mid 结构性足量——9 选 5 = 56% 掩码
 *      档）；**Low default 1186–1282 ∥ foliage 1168–1248 ⊆ [800, 1600]**
 *      （Low 双卡互异 = default 花面壳卡人口）；rng 消费 slot-0 三档 × 双卡
 *      六组合真流恒等 **36813**（快照锁——Structure/Lod 测试）；minY 三档 ×
 *      双卡全 0；档间轮廓连续 Δmid ≤ 0.101 / ΔlowH ≤ 0.280 / ΔlowW ≤
 *      0.334 ⊆ familyEnvelope 包络〔新成员起步容差〕。
 * 涌现带校准记档：slot-0 涌现 2.750（default/foliage 同值——骨架同源；对
 *      profile slot-0 锚 2.8 偏差 −1.8% ⊂ ±10% 宽带——**三轮收档后**〔BOOST
 *      0.633→0.68 + 干/枝外拱下垂双收窄 + CHILD_H_MIX 0.52→0.42 + 上举下限
 *      0.32→0.38 + 叶卡上举 0.48——窄长卡宽轴补偿的五杠杆组，见
 *      neriumGeometry 模块头定档记档〕）；3b 材质树高锚 2.80m 本地单源直读
 *      （profile heightDomain 域中值 2.80 = 涌现 2.750 偏差 1.8% < 2% 容差
 *      锚维持——**合并对账项**：越 ±2% 锚准带归校准轮记档 neriumMaterials
 *      模块头）。
 */
import { mulberry32 } from '../../../core/random';
import { morphSeedOf } from '../../../domain/assets';
import type { ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { buildNeriumGeometry } from '../tree/nerium/neriumGeometry';
import {
  NERIUM_CARD_PRESETS,
  NERIUM_PRESET_COLOR_ANCHORS,
  NERIUM_SHAPE_PROFILES,
} from '../tree/nerium/neriumShapeProfile';
import type { NeriumCardPresetId } from '../tree/nerium/neriumShapeProfile';
// 3b 交付（park-shader-agent 并行 Step 3b）+ 合并对账归 3c 派遣前（冻结接口）：
// buildNeriumMaterials(level, preset) → { bark; canopy; canopyDepth } 单入口
// 三件套 + 族工厂 createNeriumCanopyMaterial(level, preset) /
// createNeriumBarkMaterial(level)（speciesRegistry 冠色代理面——3c 注册面）+
// 色锚单源 NERIUM_PRESET_COLOR_ANCHORS 在 profile（Step 2 冻结十键：
// flowerRed/flowerPink/flowerWhite/flowerYellow/throat/leaf/crownBlossom/
// crownFoliage/twig/oldStem；twig/oldStem = 槽 profile stemMaterial 单源再导出）
// + 花卡宽几何派生导出 NERIUM_FLOWER_CARD_W_MID = 0.035（冻结接口 1——几何侧
// 单源，材质 import 消费禁双写；**已对账一致**：3b 侧 import 本导出〔2026-10-19
// 落地〕）+ 外冠壳门 NERIUM_FLOWER_SHELL_Q = 0.72（冻结常量——材质侧零消费，
// 测试消费单源）+ 树高锚 2.80m（域中值——涌现 2.750 偏差 1.8% < 2% 容差锚
// 维持）+ 三域 v 域阈值 3.0 / 6.0（几何 v 域生成与材质域门一致）——冻结命名
// 逐位对上，本侧零偏离。
import { buildNeriumMaterials } from '../tree/nerium/neriumMaterials';

/** 色锚 → '#rrggbb' swatch 派生工具（注册面数据色——T024 纪律；零手写十六进制） */
function hexOf(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`;
}

/** 两卡 swatch 表（单源 = profile 色锚冻结表 import——default = ANCHORS.
 *  crownBlossom 盛花红粉花簇远距混相身份卡 / foliage = ANCHORS.crownFoliage
 *  无花绿叶态〔CROWN_PRESETS foliage 行同源——3c 接线经同一导出；观花资产
 *  无花态冠色 = 远距读向端 crownFoliage 非 leaf 记账位——rosa/山茶同构〕） */
const NERIUM_PRESET_SWATCH = {
  /** default 盛花·红粉花簇（= 锚 crownBlossom #966a6f——红粉双主混相远距
   *  身份端；profile 单源；观花资产 default 即身份卡〔散布链恒 default〕；
   *  **红粉键登账承载行**——族内观花红粉混相冠色行的人口〔3c 键级计数
   *  55→57 预期承载位〕） */
  default: NERIUM_PRESET_COLOR_ANCHORS.crownBlossom,
  /** foliage 无花·绿叶丛（= 锚 crownFoliage #377b4d——叶绿锚远距提亮派生端；
   *  profile 单源；叶色两卡同源——花后/非盛花读向的绿叶冠；CROWN_PRESETS
   *  foliage 行同源） */
  foliage: NERIUM_PRESET_COLOR_ANCHORS.crownFoliage,
} as const;

export const meta: ProceduralAssetMeta = {
  id: 'asset_shrub_nerium',
  name: '夹竹桃',
  category: 'plant',
  tags: ['植物', '灌木', '夹竹桃', '夹竹桃属', '夹竹桃科', 'Apocynaceae', '观花', '常绿', '夏秋花', '红花', '粉花', '聚伞花序', '轮生叶', '窄披针叶', '单种属', '有毒', '南方栽培', 'shrub'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  shapeFamily: { size: 8 }, // D19：8 形态槽（T014.12 八槽形态向量——体量 × 冠形 × 密度 × 偏丛四差异轴，常绿直立开展 rounded 密丛谱系）
  variants: { scaleJitter: 0.16, rotationJitter: 180, hueJitter: 9 }, // 参照族内先例量级（D13 无新增依赖）
  triangleCount: 7750, // 实数 = slot-0 锚点 High 档结构计数（皮 3252 恒定 + 轮生叶卡 2032×2 + 花卡 217×2——Step 3a 探针 2026-10-19 三轮收档后；多档起声明面取细模档；双卡同值——花卡 1:1 置换伴生叶守恒；见模块头预算锁定账目）
  levels: [{ id: 'high' }, { id: 'mid' }, { id: 'low' }], // LOD 三档（D27 首版最小化 [{id}]——阈值归 Runtime 常量，不进 Profile）
  // Runtime 表示能力声明（T021.7 接线，D41 §三.2）：canopy 链 High → Mid → Canopy →
  // Culled（**灌木第十二例入链**——2.5–3.2m 常绿直立开展密丛的远距剪影 + 红粉
  // 花簇冠混相远读〔CROWN_PRESETS default/foliage 双行 3c 接线——经 ANCHORS.
  // crownBlossom/crownFoliage 与本表 swatch 同源〕）；canopy 源由 CanopySourceCache
  // 经 broadleafCanopyProxy 工厂提供（物种表/CROWN_PRESETS 增行归 3c 注册面
  // ——本文件不触共享注册表）
  representations: ['high', 'mid', 'canopy'],
  taxonomy: { category: 'plant', family: 'shrub' }, // **shrub family 第十二消费者**（注册面计数对账归 3c——定稿后第十纯消费成员：51/51 零字段增删的稳定性第十一轮续证）
  // 色卡（T014.12 两卡——裁定 2/5/8：default 身份卡〔盛花红粉花簇——观花资产
  // default 即身份卡，散布链恒 default〕+ foliage 纯叶无花态〔T024 'foliage' id
  // 域——hibiscus/rosa/杜鹃/山茶/紫荆/栀子/紫丁香后第八消费者语义位〕；无
  // autumn〔常绿 + 花身份资产键控无族内先例——裁定 8 ⇒ nandina 式季相新增人口
  // 不触发〕、无 clipped〔消费形制 = 南方公园/道路旁自然栽培丛〕、无变体卡
  // 〔重瓣品种群 + 白花 cv. Paihua 域外记档归族门变体线——裁定 5〕；swatch
  // 两处同源：default = ANCHORS.crownBlossom / foliage = ANCHORS.crownFoliage
  // ——零手写十六进制；**冠变干不变**：两卡干/皮相同渲）
  presets: [
    { id: 'default', label: '盛花·红粉花簇', swatch: hexOf(NERIUM_PRESET_SWATCH.default) },
    { id: 'foliage', label: '无花·绿叶丛', swatch: hexOf(NERIUM_PRESET_SWATCH.foliage) },
  ],
  // 双卡分源几何激活位（D19.2/D44 结构级变体——pittosporum/viburnum/nandina/
  // hibiscus/rosa/杜鹃/山茶/紫荆/栀子/紫丁香同例第十二数据点，仅此一处）：default/foliage 两卡 geometry 不同（default
  // 轮生叶 + 朵级集生花卡混布人口 vs foliage 全轮生叶卡人口——卡内容分源；
  // **Low 侧亦互异**：default 花面壳卡人口——观花资产红粉花冠混相无叶色
  // 承载位 ⇒ 花域壳卡唯一承载——hibiscus/rosa/杜鹃/栀子/紫丁香后第五例）
  // ——ProceduralSourceCache 读本字段令共享键含卡段（跨卡零共享）；
  // Renderer resolvePoolKey 池键本含卡段无需消费。**派遣简报字面「不声明」
  // 的对账裁定记档见模块头双卡缓存契约节**（任务书本意 = nandina 式季相
  // 新增人口不触发；缓存分源位依 D44 #3 语义与全先例链必须声明——报主代理
  // 合并对账终裁）
  presetSplitsGeometry: true,
  proceduralProfile: {
    // 跨 8 槽细模包围盒实测带（**Step 3a 探针实测 2026-10-19 三轮收档后：
    // h 2.750–3.583 / w 2.548–3.581**——双卡合读〔骨架 rng 恒等，花卡 1:1
    // 置换守恒 ⇒ 双卡同 bbox〕）。物种锚 slot-0 **2.750m 高**（工程主窗
    // [2.5, 3.2] 的锚 2.8 −1.8% ⊂ ±10% 宽带）；**体量带上溢记档**：slot-1/
    // 3/5 涌现 3.24/3.45/3.58 超主窗上沿 3.2〔种子涌现因子高端 × 体量域上段
    // 乘积端——config 域本体 ⊆ 主窗、域值面归 Step 2 冻结；报主代理记档不
    // 自行调带〕；**涌现 w/h 0.786–1.209 ⊆ 族工程带 [0.74, 1.22] 无越带槽**
    // （物理冠幅 = 干姿 + 枝级外拱 + 中长卡外伸 + 花位外冠共构，
    // envelopeWidthRatio 仅密度场参考系〔十一先例同型〕）
    heightRange: { min: 2.75, max: 3.59 },
    widthRange: { min: 2.54, max: 3.59 },
  },
};

/**
 * morphSeed → shapeProfile 路由（T014.12 八槽形态向量）：枚举 8 槽 morphSeedOf
 * 逐位比对还原 slot 索引（O(8) 纯查表，确定性）；非槽种子（如测试直传任意 seed）
 * 与未填槽一并回落 slot-0 标准组合（先例前后行为兼容同构）。**不扩展
 * ProceduralBuild 公共签名**。
 */
function profileForSeed(seed: number) {
  for (let slot = 0; slot < 8; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return NERIUM_SHAPE_PROFILES[Math.min(slot, NERIUM_SHAPE_PROFILES.length - 1)]!;
  }
  return NERIUM_SHAPE_PROFILES[0]!;
}

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.level = LOD 档位（D23/D27.7 Runtime 参数，缺省 'high' = 旧路径逐位不变；
  // 不参与 shapeSlot/morphSeed/sourceKey 形态身份——档位缓存维度归 ProceduralSourceCache）
  const level = params?.level ?? 'high';
  // params.preset = 两卡卡位 id（T014.12 裁定 2——**卡序惯例第八例**：default =
  // 盛花红粉花簇身份卡）：几何路由 default/foliage 两卡源（foliage = 卡内容
  // 分源〔结构级〕；卡位键域消费 NERIUM_CARD_PRESETS 表——冻结接口 2 的
  // import 消费位，未知卡 id 回退 default）
  const preset: NeriumCardPresetId =
    params?.preset != null && params.preset in NERIUM_CARD_PRESETS
      ? (params.preset as NeriumCardPresetId)
      : 'default';
  const rng = mulberry32(seed);
  const { geometry } = buildNeriumGeometry(rng, profileForSeed(seed), level, preset);
  // 三件套（契约序 [皮, 冠卡]——mergeGeometries 层序）：bark 不随卡 / canopy 随
  // 两卡色域路由（default = 双域全配方〔朵级集生花卡 SDF + 轮生窄披针叶卡〕/
  // foliage = 叶域 only 键控兜底——叶色两卡同源）/ canopyDepth 不随卡分叉（两卡
  // 共享深度链——档位随 level 匹配）；customDepthMaterial 通道接线（T009.5
  // 契约通道——合并对账归 3c）
  const { bark, canopy, canopyDepth } = buildNeriumMaterials(level, preset);
  return {
    geometry,
    material: [bark, canopy],
    customDepthMaterial: canopyDepth,
  };
}
