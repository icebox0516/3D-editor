/**
 * runtime/procedural/tree/hibiscus/hibiscusShapeProfile —— 木槿 shapeProfile
 * 数值面（T014.5 Step 2，灌木家族契约**第五实例化 = 定稿后第三纯消费成员**——
 * 契约 = ../shrub/shrubShapeProfile（ShrubShapeProfile 定稿 2026-10-05；本文件
 * **零字段增删/改名/类型变化纯消费**——51/51 逐字段消费复核（9 接口 51 声明属性：
 * 槽 profile 侧 46 + preset 维 5；014.2 定稿消费复核 + 014.3/014.4 纯消费两例后
 * **本例 = 稳定性第四轮验证续证**）；若现字段缺口即停手报主代理走 D31.2，不静默
 * 改契约。**本例结论：零缺口**——4 级链全默认（vs nandina 2 级短链）+ 腋生花位
 * 挂点派生 + 互生单叶列卡全为契约内参数位。**灌木族第五成员**（族内**观花子域
 * 首例** + **落叶灌木首例** + 夏花轴首例——观花语言沿 T013 谱系朵级大花档承接；
 * 花卡 = 朵级腋生卡〔mume 腋生列拓扑 + osmanthus 叶腋位近缘〕+ 双卡 default 盛花
 * ∥ foliage 无花（T024 'foliage' id 域第二消费者））。
 *
 * 职责：木槿（*Hibiscus syriacus* L.，锦葵科 Malvaceae **s.l.**〔APG 广义——含原
 *      梧桐科/椴树科/木棉科〕木槿属）枝干 / 包络 / 叶簇参数的**数值面**。全部数值
 *      依据 docs/research/hibiscus-reference.md（**Spec Version 1.0**，主代理 D38
 *      终审 2026-10-07 零修正）木槿自己的现实事实重定；逐字段三标注之一 + Evidence
 *      Status 同族先例组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（014.5 任务书待裁决位，2026-10-07——执行依据
 *    不再复议）──
 *   花建账 = 朵级腋生卡（裁定 1：三判据全过——Showy Morton 直句 + 7–10 月长窗
 *   身份季 + 族内首例观花/T013 谱系朵级大花档；朵级 SDF〔5 瓣 cos5θ + 中央蕊柱 +
 *   瓣内面基部洋红径向双色 f. amplissimus 锚 + 纸质瓣缘〕归 3b，参数面零花几何
 *   字段〔契约不设器官账目组〕）；卡位语义 = default 盛花绿叶同放 + foliage 无花
 *   （裁定 2：yedoensis 型 default 承接——观花资产 default 即身份卡〔散布链恒
 *   default〕；两卡 presetSplitsGeometry rng 恒等，族内第三例）；叶卡语言 = 互生
 *   单叶列卡（裁定 3：对列卡语言互生改写——π 步进 → 单侧互生螺旋序列〔nandina
 *   互生螺旋相位复用〕+ 菱形至三角状卵形轮廓〔中上部两缺刻中档三裂 + 不整齐齿缺
 *   缘 + 先端钝——SDF 归 3b〕）；果不建模（裁定 4：三判据否决——nandina 开线为
 *   个例非族规则再证）；变体不建卡（裁定 5：default = 原种单瓣淡紫粉紫谱——8 变
 *   型归族门变体线；瓣基洋红双色位进花卡 SDF 材质级差分）；落叶记档不建 winter
 *   卡（裁定 6：default = 夏花绿叶态主视觉——**无 autumn/冬季卡**，族内前四常绿
 *   成员季相卡位的实例缺席）；体量 = 8 槽 ⊆ [2.4,4.0]m + slot-0 锚 2.6 + w/h
 *   0.75–1.0 带内（裁定 7）；皮语言不立号第五例 + 老枝 Unknown 记档（裁定 8）；
 *   注册面与族档收尾执行（裁定 9——预算带第五数据点 + flowering.md 观花子域首例
 *   加行）；契约零改动纯消费（裁定 10——本文件执行：多干丛发射 + stemLean 直立
 *   开张谱 + 互生叶序 + 簇位叶腋花位挂点派生全为契约内参数位，零 D31.2）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 盛花绿叶同放 ∥ foliage 无花绿叶——
 *    「同槽同消费次数」的可断言性，3a 几何消费纪律，模块级承诺；机制承 014.1
 *    双包络 / 014.2–014.4 双卡分源同法第五例）──
 *   ① 骨架 / 干 / 枝 / 簇位 / 叶位 / 花位候选生成**全程不读 preset**——两卡源
 *      逐位同流（同 seed 同骨架）；② 每簇位卡候选 K = clusterLeavesL3/L4 = 9
 *      （结构计数类：槽间恒等**且卡源间恒等**——K 不进卡分源表 = 恒等的结构性
 *      保证；**K = 9 奇数**：Mid 掩码 j%2<1 下花位序 j = K−1 = 8 恒入选 = 花身份
 *      Mid 延续的结构位——nandina 果卡 K3 同判例）；③ preset 差异全部落在
 *      「消费后映射」——烘焙阶段卡内容路由（零新增 rng）：default = 末级（L4）
 *      保留簇候选末位（j = K−1）→ **朵级腋生花卡**（叶腋邻位派生零 rng——mume
 *      腋生列拓扑；**单生枝端叶腋间** FRPS 的挂点语义：每保留 L4 簇恰 1 朵——
 *      单生离散非覆冠满花，vs viburnum L4 满门覆冠的配比差分位）；其余候选全部
 *      叶卡；foliage = 恒全叶卡（花路由结构性关闭）⇒ 同槽两卡源 rng 消费次数
 *      逐位恒等；对账不变量：foliage.leafCards = default.leafCards +
 *      default.flowerCards（同存活集 + 路由零 rng 的守恒）。**包络恒 natural**
 *      （两卡均 envelopeType='natural'——花相类 preset 经卡内容分源不改包络，
 *      契约 ShrubEnvelopeSwitch doc 泛化句消费实证第四例；无 clipped 卡〔消费
 *      形制 = FRPS「主供园林观赏用」+ 篱障花绿篱语义归散布线修剪档——族先例
 *      euonymus clipped 先例在列，本资产消费态自然丛〕）；shearedSurface 两态
 *      零占位（专路不实现）。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/
 *    hibiscusShapeSlots.test.ts 逐项断言锚数据〔参数面自检：模块头摘要 vs 数据行
 *    一致性 + 拓扑展开，拦截笔误类缺陷——012.1 childPlan 笔误实证〕）──
 *   基干 = 6 干 → 枝级展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 均匀叉〔各含
 *   末位 1.0 延伸延续枝〕——4 级链族默认；「多干直立开张」自由分枝 = 全级链与
 *   nandina「少分枝」短链的谱系差分）；
 *   簇位 = L3 48×3 + L4 96×3 = **432**（末两级挂簇——L3 次级/L4 末级）；
 *   卡候选 = 432 × K(=9) = **3888**（双卡分源共用；K = 9 互生单叶列卡——真叶
 *   3–10cm 单叶沿枝互生节距 2–5cm × 卡长 ≈ 0.07–0.17 ⇒ 2–4 节/卡长，每簇 9
 *   候选 = 互生叶列的节位合并质量单元；簇内候选方位语言 = 黄金角互生螺旋单侧
 *   序列 3a 零 rng 确定性实现；预算折衷：3888×2 + 皮 3252 = 11028 ≤ 20000 密丛
 *   带硬上限，见预算带记档）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×6×2 + L1 12×5×4×2 + L2 24×4×3×2 +
 *   L3 48×3×2×2 + L4 96×3×2×2 = **3252**；
 *   High 总面结构性上限 = 皮 3252 + 卡候选 3888×2 = **11028 ≤ 灌木带 20000**
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测）。
 *
 * ── LOD 候选带与预算带第五数据点预记（lod-spec §5.2 灌木行 / precedents/
 *    shrub.md——High ≤ 20000 / Mid 2500–5000 / Low 800–1600；实测锁定归 3a/3c
 *    探针回填）──
 *   先验起点 = 密丛带构型（euonymus 多而小对列卡 / pittosporum K16 轮盘实测
 *   High 5934–8482 落带）：本例 = **开张多干（6 干 4 级链）+ 互生单叶列卡
 *   （中卡 0.05–0.08——euonymus 0.04–0.06 与 viburnum 0.09–0.16 之间）+ 朵级
 *   花卡（5–8cm 族内最大花档，人口 = 保留 L4 簇数的花卡附加位）**——预期落带
 *   （密丛带）；越带报回主代理不自行调带（派遣简报冻结接口 7）。
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——第五成员：从族先例索引校准
 *    终值带起步 + 簇尺度换算纪律 precedents/shrub.md）──
 *   密度基调 = **密丛**（「主供园林观赏用」消费态密植树相 + 7–10 月盛花满树统
 *   计态——非 nandina 疏朗 cane 丛）→ canopyDensity **0.92**（euonymus 0.92 /
 *   viburnum 0.93 密生带中位；疏密差异归槽 6/7 显式覆写 0.82/0.96）；
 *   cardKeepRatio **0.90**（族先例带）；clusterMinSeparation **0.13**（簇尺度
 *   换算纪律：簇 nominal 半径 0.05–0.09 ≈ euonymus 有效档 2–3× → 阈值比例带内
 *   下调记档——单叶全幅滚转非近平面伞形卡，z-fighting 下限宽松，探针回调）；
 *   channelRadius **0.07**（开张 vase 基干 1.5–3cm 干径 + 中卡半宽 0.025–0.04
 *   的折衷）+ channelLengthRatio 0.34（vase 下段保护——直立开张株型中下段干面
 *   可见度中档，vs nandina 0.42 裸茎带）。卡尺度 = 真叶宽 2–4cm × ≈2 家族单叶
 *   映射系数（euonymus 2–3→0.04–0.06 / viburnum 4–9→0.09–0.16 同口径）→
 *   **卡宽 0.05–0.08**（中卡档）+ **长宽比 1.4–2.1**（真叶长 3–10 × 宽 2–4cm
 *   独立域配对推断带中段——菱形至三角状卵形〔近菱形中长〕；另源 4–7cm [6] 带
 *   内；菱形轮廓 / 中上部两缺刻三裂 / 不整齐齿缺缘 / 先端钝归 3b SDF 内部——
 *   契约「真叶微观细节由 SDF 内部承载不进本域」）。实测偏差 3a/3c 探针回调记档
 *   （涌现值回调正常回路）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（全源零句——multi-stemmed [3][8] 定性 Verified 无数值
 *   → **工程定档带 5–7 中位 6**：直立开张 vase 的多干丛消费读向 + 密丛预算位）；
 *   分枝角绝对值（全源零句——upright spreading 定性 [3][5][8] → 工程定档
 *   stemLean 5–14° 直立开张谱〔高于 nandina 直立窄带 2–6°、低于 viburnum 宽幅
 *   5–20°——三成员谱系定位〕）；老枝干皮色（Spec §5.2 Unknown——oldStemColor
 *   灰褐端 = 工程设定记档，非现实锚）；花各色型比例（白/淡粉/淡紫/紫红谱端点
 *   Verified 无配比——3b aLeafRand 统计谱消费）；叶裂深比例（裂深浅不一至不
 *   裂 [1]——SDF 内变奏）；朝开暮落朵级时相（统计态表达零承诺——裁定 2）。
 *   不建模：果（裁定 4 三判据否决——蒴果 12mm 无 Showy 正句 + 观花长季主导 +
 *   vs nandina 红浆果 Showy 档弱）；重瓣变型卡（8 变型园艺谱归族门变体线——
 *   裁定 5）；winter 裸枝卡（落叶事实记档——非身份级色征，裁定 6）；单朵开谢
 *   时序（朝开暮落统计态——朵级零承诺）；蕊柱/副萼小苞片几何（朵级 SDF 内部
 *   3b——5 瓣 + 蕊柱 + 瓣基双色位）；绿篱修剪态（clipped 消费语义归散布线）；
 *   种锚 4m 上端老株（heightDomain 上限 3.95 ⊆ [2.4, 4.0] 消费主档）。
 *
 * 边界：木槿资产私有数值面——不进 ProceduralBuild 公共签名（build 消费
 *      params.preset 按卡内容分源路由〔default/foliage 结构级——骨架共享 rng
 *      恒等〕+ slot→profile 路由，见 assets/asset_shrub_hibiscus.asset，收尾
 *      Step 交付）；**三域卡组 v 域（叶卡 ∥ 花卡 ∥ 皮——v 域阈值沿族规范
 *      〔3.0 / 6.0 档〕）由 3a/3b 定，参数面不越界**；M14 主机位档（族内第五
 *      档位——中大灌木中档）归 3c；比率字段以 heightDomain 涌现树高为基；角度
 *      字段以度存、弧度算（childPlan.phaseStep 弧度口径）；颜色字段为 sRGB
 *      hex（0xRRGGBB），3b 材质负责工作色域转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双卡分源键（014.5 待裁决位 2——**双 preset 卡**：default = 盛花绿叶
 *  同放身份卡（7–10 月身份季——观花资产 default 即身份卡〔散布链恒 default〕）
 *  ∥ foliage = 无花绿叶态（T024 'foliage' id 域消费者——落叶灌木无季相卡位，
 *  常绿同域叶冠口径）；命名沿 yedoensis/euonymus/pittosporum/viburnum/nandina
 *  presetSplitsGeometry 先例。无 clipped 卡、无变体卡（裁定 5/6）。 */
export type HibiscusCardPresetId = 'default' | 'foliage';

/** 互生螺旋方位步进（黄金角 ≈ 137.5°——「叶：菱形至三角状卵形（互生）」FRPS
 *  的级内方位律；族内互生第三成员（pittosporum → nandina → 本例——vs
 *  euonymus/viburnum π 对生二列）。3a 确定性消费零 rng；簇内卡候选方位语言
 *  （互生单叶列——单侧螺旋序列，vs 对列卡 ±s 镜像对）同律归 3a。 */
const PHYLLOTAXIS_PHASE_STEP = Math.PI * (3 - Math.sqrt(5));

/**
 * 双卡分源切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双卡源 rng 消费恒等的结构性
 * 保证，见模块头设计 ①②③；测试锁 schema 封闭）。**两卡源包络恒 natural**：
 * foliage 卡经卡内容分源不改包络（花卡人口增删〔default〕与叶冠〔两卡同绿〕挂
 * 同一多干丛发射骨架——包络参考系 = 槽 profile 的 envelope* 字段组不变）；
 * shearedSurface 两态零占位（专路不实现——契约 doc 泛化句消费实证第四例）。
 */
export const HIBISCUS_CARD_PRESETS: Record<HibiscusCardPresetId, ShrubEnvelopeSwitch> = {
  /** default = 盛花绿叶同放身份卡（花叶同放型——cerasifera 型语义族域跨入灌木；
   *  朵级腋生花卡人口 = 保留 L4 簇候选末位路由，3a；花色谱白/淡粉/淡紫/紫红
   *  统计谱 + 瓣基洋红双色位归 3b 键控——色锚 HIBISCUS_PRESET_COLOR_ANCHORS）。 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** foliage = 无花绿叶态（T024 'foliage' id 域——花后/非盛花读向的绿叶冠；
   *  花路由结构性关闭〔恒全叶卡〕）。包络与 default 逐字段相同（卡内容分源
   *  ——零包络差异）。 */
  foliage: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**消费主档中龄直立开张密丛盛花个体**——树高锚
 * **2.6m**（体量域 2.4–4m〔8–12ft 五源 Verified〕消费中位段——中大灌木段中位；
 * 东北南部以南广泛栽培消费态）、**多干直立开张 vase 包络**（multi-stemmed,
 * upright spreading / vase-shaped [3][5][8]——干数工程带 5–7 中位 6；w/h **0.84**
 * ⊂ Spec 带 [0.75, 1.0]〔6–10ft ÷ 8–12ft 跨度比换算〕带内中位）、密丛 0.92、
 * **互生单叶列卡**（黄金角步进 + K9 单侧螺旋序列——nandina 互生相位复用）+
 * **朵级腋生花卡**（保留 L4 簇每簇 1 朵——单生叶腋离散）。结构计数类
 * （basalStemCount / stems·levels radial·segs / childPlan / 簇位数 / K /
 * stemRank 数组长度）与叶身份类（单叶卡尺寸 / 长宽比域 / 枝干色组）全槽恒等；
 * 槽差异全部落连续形态参数。
 */
export const HIBISCUS_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **2.6m**（消费主档 [2.4, 4.0]〔高 2.4–4m
   *  = 8–12ft 五源一致 [3][5] + 中文源 [1][2]〕中位段——中大灌木段中位；全槽域
   *  ⊆ [2.4, 4.0] 消费主档，裁定 7；4m 上端 = 老株语境域内上限收录）。**同源
   *  风动树高锚**：3b 材质摆幅归一直读本域涌现值（M14 档体量摆幅档归 3b）。
   *  【体量域机制 = 家族共性候选；域锚 = 木槿特有（消费主档中位段工程映射——
   *  Verified 带内）】 */
  heightDomain: [2.52, 0.16],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档全源零句——multi-stemmed [3][8]
   *  定性无数值）→ **工程定档带 5–7 中位 6**（直立开张 vase 多干丛消费读向 +
   *  密丛预算位〔6 干 × childPlan 2/2/2/2 → 簇位 432 × K9 → 结构性上限 11028
   *  ≤ 20000，模块头〕）。【结构计数类：槽间恒等】；【干数机制 = 家族共性
   *  候选；值 = 工程设定（Unknown 绝对档工程定档——5–7 带中位取档依据记档）】 */
  basalStemCount: 6,
  /** 基盘发射半径 / 树高。多干 vase 自基盘贴地发射（multi-stemmed [3]——基部分
   *  枝多干）→ 基盘散布半径 ≈ 树高 4.8%（2.6m 档 ≈ 12.5cm——6 干自紧凑基盘发
   *  射的开张丛基读向；族带 0.045–0.06 中位）。【机制 = 家族共性候选；值 =
   *  木槿特有（定性 Verified [3][8] 工程映射）】 */
  basalOriginRadius: 0.048,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）→
   *  方向 = upright spreading / vase-shaped [3][5][8] 三源一致 → **直立开张谱**
   *  工程定档 **5°** 下限（**谱系定位：高于 nandina 直立窄带 2–6°〔Erect 单值〕
   *  、低于 viburnum 宽幅 5–20°〔Dense/Rounded〕**——upright 主相 + spreading
   *  外拱的开张读向；vase 下段直立上段开张由 stemCurve 外拱共构）。
   *  【机制 = 家族共性候选；值 = 工程设定（方向 Verified 定性 [3][5][8]）】 */
  stemLeanMin: 5,
  /** 干倾角域跨度（5–14° 域——直立开张带散布：vase 干群直立主相 + 外拱个体谱；
   *  vs nandina 2–6° / viburnum 5–20° 谱系中带）。【同上】 */
  stemLeanSpan: 9,
  /** 干外拱曲率（vase 直立上段开张的曲率侧——「erect at first 后外拱」的开张
   *  读向；与 levels.arch 枝级外拱两段共构 vase 轮廓）。幅度 **0.26** = 工程设定
   *  （nandina 0.11 低拱 ↔ viburnum 0.30 宽拱的开张中带——upright spreading
   *  [3][5][8] 的干级侧）。【机制 = 家族共性候选；值 = 工程设定（方向 Verified
   *  定性）】 */
  stemCurve: 0.26,
  /** 丛心高 / 树高。vase 冠重心中上位（上段开张叶幕 + 盛花外层富集）→ 丛心
   *  **0.55 偏高**（密度场参考系中心上移；消费语义沿 T009.3 教训：不动几何只进
   *  参考系）。【机制 = 家族共性候选；值 = 木槿特有（株型 Verified 工程映射）】 */
  clumpCenterHeight: 0.55,
  /** 近地面密生地板（**灌木身份轴**）：密丛带中位 **0.42**（「主供园林观赏用」
   *  消费态密植树相——vase 中下段仍有叶幕但基干带可见〔vs euonymus 0.55–0.62
   *  近地面满密 ↔ nandina 0.18 裸茎反转——直立开张株型中档〕；与首过渡 ts 0.38
   *  上中位分枝共构 vase 下段通透带）。【机制 = 家族共性候选（身份轴字段）；
   *  幅度 = 木槿特有（株型定性工程映射）】 */
  branchDensityFloor: 0.42,
  /** 丛形不对称（干方位抖动幅度缩放）。0.34 = 工程设定（族中位；偏丛槽 3 覆写
   *  + rank 势差相干承载）。【机制 = 家族共性候选；幅度 = 工程设定】 */
  clumpAsymmetry: 0.34,
  /** 干 rank 长度乘子（6 干方位序——近均分带内温和势差；偏丛槽 3 压倒性覆写）。
   *  工程设定（多干环内势差的家族方法沿用）。【数组长度 = 结构计数类：槽间
   *  恒等；值 = 连续】【机制 = 家族共性候选；值 = 工程设定】 */
  stemRankLength: [1.12, 1.05, 1.0, 0.96, 0.92, 0.88],
  /** rank 起径乘子（与长度同向——主导干更粗）。工程设定。【同上】 */
  stemRankRadius: [1.06, 1.0, 0.97, 0.94, 0.92, 0.9],

  // ── 冠形包络（密度场参考系形态——双卡分源共享；卡分源位在 HIBISCUS_CARD_
  //    PRESETS preset 维）──
  /** 自然包络冠幅 / 树高。**w/h ⊆ [0.75, 1.0] Spec 带**（裁定 7——6–10ft ÷
   *  8–12ft 跨度比换算 Verified，族工程带 [0.74, 1.22] 带内不越带）：slot-0 =
   *  **0.84** 带内中位（upright spreading 中庸位；**涌现宽物理轴记档**〔承
   *  pittosporum/viburnum/nandina 三先例教训〕：本字段仅驱动密度场参考系，
   *  物理冠幅涌现由干姿〔stemLean 5–14° + stemCurve 0.26〕+ 枝级外拱 + 中卡
   *  半宽外伸共构——四先例同型）。【机制 = 家族共性候选；带与锚 = 木槿特有
   *  （跨度比 Verified 带内中位）】 */
  envelopeWidthRatio: 0.84,
  /** 冠顶偏置（密度场高度向调制）。vase 上段开张 + 当年生新枝成花（appear on
   *  new season growth [5]）→ 顶密 **0.04 微正偏**（新梢外上层叶花富集的弱偏置
   *  ——盛花外层读向的密度场侧）。【机制 = 家族共性候选；值 = 木槿特有（当年
   *  生枝成花 Verified [5] 工程映射）】 */
  envelopeTopBias: 0.04,
  /** 壳层满密度起点。密度先验（族先例校准终值带内起步——euonymus 0.44 /
   *  pittosporum 0.42 / nandina 0.44 满丛带中位；密丛带维持中位；探针回调）。
   *  【机制 = 家族共性候选；值 = 密度先验（工程设定记档）】 */
  envelopeShellStart: 0.42,
  /** 芯层起点。**0.20 探针回调值**（初值 0.14 族中位——Step 3a 探针实测外密内疏
 *  对比弱〔内核/外壳保留率比 0.86〕→ 芯层起点外移压低中带密度，回调正常回路；
 *  探针复核回档）。【同上】 */
  envelopeCoreStart: 0.2,
  /** 芯层地板密度（密丛内膛下端——**0.08 探针回调值**〔初值 0.10 族中位，与芯层
 *  起点联动压低内膛〕；探针回调）。【同上】 */
  envelopeCoreFloor: 0.08,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = **密丛基调**——0.92 密生带中位：euonymus 0.92 /
   *  viburnum 0.93 同带〔vs nandina 0.86 疏朗——观花密植树相差分〕；疏密差异
   *  归槽 6/7 显式覆写 0.82/0.96）。【密度乘子类 = 家族共性候选；基调 = 木槿
   *  特有（消费态密植树相工程映射 + 值工程记档）】 */
  canopyDensity: 0.92,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 × keep）。
   *  0.90 = 族先例带中位（euonymus 修复轮终值 0.95 → nandina 0.90——中卡档
   *  密丛带维持；探针回调主位）。【工程设定——账目存活率位】 */
  cardKeepRatio: 0.9,
  /** 基干通道半径（米）。vase 基干干径 1.5–3cm（2.6m 档工程比例）+ 中卡半宽
   *  0.025–0.04 的折衷 → 0.07（通道 ≈ 1.8–2.8× 卡半宽——中下段基干通透带；
   *  vs nandina 0.16 大卡让位 ↔ euonymus 0.055 小卡贴净空——中卡档中位）。
   *  【机制 = 家族共性候选；值 = 木槿特有（干径比例 + 卡宽换算工程映射）】 */
  channelRadius: 0.07,
  /** 通道保护段占干长。**0.34 中档**（vase 下段通透——首过渡 ts 0.38 上中位
   *  分枝位 + branchDensityFloor 0.42 中位地板共构下段带；vs nandina 0.42 裸茎
   *  加长 ↔ 族先例 0.40）。【机制 = 家族共性候选；值 = 木槿特有（株型工程
   *  映射）】 */
  channelLengthRatio: 0.34,
  /** 簇位数（末两级每枝——L3 次级/L4 末级各 3 位：4 级链末两级沿枝外段互生
   *  节位列——「叶互生」的挂点计划位〔工程设定：L3 48×3 + L4 96×3 = 432 ×
   *  K9 的拓扑基，模块头算术；保留簇数随 seed 由簇级抑制确定〕）。【结构
   *  计数类：槽间恒等】【工程设定——挂点采样计划位（密度探针定档）】 */
  clustersL3: 3,
  clustersL4: 3,
  /** 簇挂点 t 域下限（沿枝弧长——外段互生叶列：当年生新枝叶位外段富集〔盛花
   *  新梢位〕的中庸偏外档；vs euonymus 0.28/0.24 整枝均匀 / nandina 0.58/0.64
   *  聚顶——本例 0.40/0.46 中外档；校准回调主位）。【工程设定——挂点采样计划
   *  位（方向 Inferred 新枝成花 [5] + 分布工程）】 */
  clusterInnerStartL3: 0.4,
  clusterInnerStartL4: 0.46,
  /** 末级簇半径域（米）。单叶卡尺度共带（**卡贴挂点**纪律：簇半径 ≈ 卡半宽带
   *  〔卡宽 0.05–0.08 → 卡半径 0.025–0.04〕+ 互生螺旋展开余量 → 0.05–0.09；
   *  cap 后短枝梢簇随之缩小）。【簇半径比类机制 = 家族共性候选；绝对量级 =
   *  木槿特有（中卡尺度共带工程映射）】 */
  clusterRadiusMin: 0.05,
  clusterRadiusSpan: 0.04,
  /** 次级簇半径乘子（次末级 L3 簇略大——承接更粗次末级枝）。工程设定（家族
   *  方法沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝簇间
   *  间隙保证）。工程设定（家族沿用）。【家族共性候选；值 = 工程设定】 */
  clusterRadiusLengthCap: 0.5,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——确定性不破：挂点 rng 足额
   *  消费后丢弃）。**簇尺度换算纪律定档 0.13**（precedents/shrub.md「同量级
   *  阈值跨体量复用前先对簇半径换算」）：①换算基准——簇 nominal 半径 0.05–
   *  0.09（L3 ×1.15 → 至 0.104）≈ euonymus 有效档〔cap 后 1.6–2.6cm〕的 2–3×
   *  → 同比例即 0.24–0.36 显然过疏（密丛带失真）→ 中卡档换算下调 0.13；②
   *  z-fighting 下限——单叶卡全幅滚转〔非 nandina 近平面伞形共位〕出面机制
   *  充分，共位剔除仅需防同位重叠 → 0.13×(ri+rj ≈ 0.10–0.19) ≈ 1.3–2.5cm
   *  同簇位级剔重；③防互杀校验——同枝簇位距（L3 ~10–16cm / L4 ~3–6cm）L4 段
   *  部分被剔 = 外段节位列收疏〔单生花位密度语义〕，探针回填。【工程设定
   *  ——管线抑制位（簇尺度换算定档）】 */
  clusterMinSeparation: 0.13,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且卡源间恒等**：K 不进卡分源表 =
   *  双卡源 rng 消费恒等的结构性保证，模块头设计②）。**K = 9 互生单叶列卡**
   *  （真叶单叶沿枝互生节距 2–5cm × 卡长 ≈ 0.07–0.17 ⇒ 2–4 节/卡长——每簇
   *  9 候选 = 互生叶列节位合并的质量单元〔vs euonymus K12 小叶对列 ↔ viburnum
   *  K8 大叶对列——中卡中位〕）；**K = 9 奇数**：Mid 掩码 j%2<1 下花位序
   *  j = K−1 = 8 恒入选 = **花身份 Mid 延续的结构位**（nandina K3 果卡同判例
   *  ——奇数 K 的族掩码取整档）；簇内候选方位语言 = 黄金角互生螺旋单侧序列
   *  （3a 零 rng 确定性实现）；数值 = 预算折衷（432×9×2 + 皮 3252 = 11028
   *  ≤ 20000 密丛带，模块头）。【结构计数类：槽间恒等】【互生单叶列机制 =
   *  家族共性候选；K 值 = 工程设定（候选计划 + 预算折衷）】 */
  clusterLeavesL3: 9,
  clusterLeavesL4: 9,
  /** 叶卡宽域（米）——**互生单叶列卡尺度（中卡档）**：真叶宽 **2–4cm**（「叶
   *  菱形至三角状卵形……长3-10厘米，宽2-4厘米」FRPS [1][2]）× ≈2 家族单叶映射
   *  系数（euonymus 真叶宽 2–3→卡宽 0.04–0.06 / viburnum 4–9→0.09–0.16 同
   *  口径——卡 = 叶量质量抽象非等比复刻）→ 0.04–0.08 → **卡宽 0.05–0.08**
   *  （中卡档：euonymus 0.04–0.06 与 viburnum 0.09–0.16 之间——真叶宽谱系
   *  定位一致；菱形轮廓 / 中上部两缺刻三裂 / 不整齐齿缺缘 / 先端钝归 3b SDF
   *  内部——契约「真叶微观细节由 SDF 内部承载不进本域」）。【卡尺寸域类 =
   *  家族共性候选；绝对量级 = 木槿特有（真叶域 Verified [1][2] × 家族映射）】 */
  leafWidthMin: 0.05,
  leafWidthSpan: 0.03,
  /** 叶卡长宽比域。真叶长 3–10 × 宽 2–4cm 独立域的**配对推断带** 1.4–2.1 中段
   *  （极端组合 0.75–5.0 两端不采——宽大于长 / 狭长极端配对稀有；**菱形至
   *  三角状卵形主形** [1][2][6] 的配对主形带——菱形中长读向，介于 euonymus
   *  1.5–2.2 钝圆倒卵与 viburnum 1.6–2.4 矩圆之间略窄〔三角状卵形基部楔形收
   *  窄〕）。【长宽比域类 = 家族共性候选；值 = 木槿特有（Spec 域配对推断）】 */
  leafAspectMin: 1.4,
  leafAspectSpan: 0.7,

  /** 枝干色组（3b 消费——**皮语言不立号第五例维持**：裁定 8——多干密丛叶幕
   *  皮面近距可见度中档〔vase 中下段基干带可见但非 nandina 高可见 cane〕+
   *  老枝干皮色谱 Unknown〔Spec §5.2〕谱系弱链 → 两色字段承载两段谱系：嫩端
   *  黄绿 ↔ 老端灰褐；嫩枝黄色星状绒毛的绒面质感归 3a/3b 细节位不进色字段）。
   *  全组【槽间恒等（身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生嫩枝**灰黄绿端**——「嫩枝密被黄色星状绒毛」FRPS [1] 的星
     *  状毛灰黄绿读向〔黄色绒被的远读混色端——单根绒毛非身份级色征〕）。色值
     *  0x9b9a6c = (155,154,108) = 工程映射（R≈G 黄绿平衡 + B −58 低——灰黄绿
     *  端；【字段 = 家族共性候选；色值 = 木槿特有（FRPS 星状毛单源工程映射
     *  ——嫩端 Verified 弱链记档）】 */
    twigColor: 0x9b9a6c,
    /** 老干色（老枝/干**灰褐端**——Spec §5.2 Unknown：无权威色句 → **工程设定
     *  记档**（锦葵科木质茎灰褐常见谱工程端，非现实锚；与小枝色按枝龄梯度
     *  插值）。色值 0x83756a = (131,117,106) = 工程映射（R>G>B 灰褐低饱和）。
     *  【字段 = 家族共性候选；色值 = 工程设定（Unknown 端记档——族谱系第五例）】 */
    oldStemColor: 0x83756a,
  },

  /** 基干管拓扑（径向 6 / 环段 6——2.6–4m 档中干径近距圆度与面数预算的家族档：
   *  segs 6 与干长 ~2.4m 匹配〔vs nandina segs 5 @1.4m / euonymus segs 4
   *  @1.1m——体量同比〕）。【radial/segs = 结构计数类：槽间恒等】【工程设定
   *  （面数档）】；wander 0.03 = upright 主相干姿的族中位游走（vs nandina
   *  0.02 最直 / 族先例 0.03–0.04）。 */
  stems: { radial: 6, segs: 6, wander: 0.03 },

  /** 四级枝拓扑（L1 → 末级 L4——**4 级链族默认**：自由分枝「多干直立开张」无
   *  「少分枝」退化〔vs nandina 2 级短链〕；粗枝刚直 → 细枝纷乱主次分级；
   *  **arch 逐级增强**（L1 0.14 上冠斜出 → L4 0.26 末级外拱——vase 上段开张
   *  收缘的枝级梯度；与干级 stemCurve 0.26 两段共构）。radial/segs【结构计数
   *  类：槽间恒等】【工程设定（面数档）】；wander/arch 数值工程设定（方向
   *  Inferred [3][5][8]）。【wander/arch = 家族共性候选（连续）；值 = 工程
   *  设定】 */
  levels: [
    { radial: 5, segs: 4, wander: 0.05, arch: 0.14 },
    { radial: 4, segs: 3, wander: 0.07, arch: 0.18 },
    { radial: 3, segs: 2, wander: 0.1, arch: 0.22 },
    { radial: 3, segs: 2, wander: 0.13, arch: 0.26 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 ts 0.38 上中位分枝**——vase 下段通透带
   *  〔vs 族先例 euonymus 0.14–0.18 近地面密丛 ↔ nandina 0.42 上部裸茎的谱系
   *  中位：直立开张株型中下段分枝——multi-stemmed 基部分枝 [3] 上段开张 [5]
   *  的折衷位〕；L1→L4 逐级 ts 中外段 + 末位 1.0 延伸延续枝——外段新梢叶花位
   *  富集）。【ts = 结构计数类：槽间恒等】【工程设定（采样计划——株型定性
   *  Verified + 分布工程）】；**phaseStep = 黄金角 ≈ 137.5° 互生螺旋步进**——
   *  「叶互生」FRPS [1] 的级内方位律（pittosporum → nandina 后**互生第三成员**
   *  ——vs euonymus/viburnum π 对生二列；逐级螺旋相位 + 簇内卡候选方位〔互生
   *  单叶列〕同律归 3a 确定性实现零 rng）。【phaseStep = 家族共性候选（互生
   *  螺旋步进锚——第三消费）】 */
  childPlan: [
    { ts: [0.38, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.45, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.42, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.45, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
  ],
};

/**
 * 木槿 preset 色锚冻结表（**三处同源色锚对账导出——冻结接口：派遣简报冻结
 * 命名与键，不得单侧改值；色锚单源在本 profile**〔micromalus/viburnum/nandina
 * DAG 先例——3b 材质配方（叶绿锚 / 花色谱统计谱 / 瓣基洋红双色位 / 皮两段
 * 枝龄谱）/ 3c CROWN_PRESETS 冠色行 / 注册面 meta swatch 全部从本导出 import
 * 消费，注册面零手写十六进制**；实测涌现需回调时报回主代理对账后改——**本
 * Step 派遣简报冻结**）。数值依据 Spec §5.1/§5.3（叶盛夏浓绿 FRPS 主锚 / 花
 * 色谱白-淡粉红-淡紫-紫红四端点 Verified [1][2] / 瓣内面基部洋红 f.
 * amplissimus 锚 [2] / 皮两段谱系 [1]）。
 */
export interface HibiscusPresetColorAnchors {
  /** 叶盛夏浓绿 #3a6344（default/foliage 共用叶冠底色——「花叶同放」盛夏浓绿
   *  读向 Spec §5.1；(58,99,68)——G−R = 41 深绿主锚；**同绿对教训锁：≠
   *  euonymus 0x356844 / ≠ osmanthus 0x38683a / ≠ pittosporum 0x31623e / ≠
   *  viburnum 0x2e5e40 / ≠ nandina 0x2c5a4c 逐位**） */
  leaf: number;
  /** 花谱白端 #f5f2ec（f. totus-albus 白花端谱位——(245,242,236) 近白暖调；
   *  花谱四端点 = 3b aLeafRand 统计谱消费〔端点 Verified、配比 Unknown——
   *  default 原种单瓣淡紫粉紫谱主位归 3b〕） */
  flowerWhite: number;
  /** 花谱淡粉红端 #f0c4cd（「花淡粉红」FRPS [1]——(240,196,209) 低饱和粉） */
  flowerPink: number;
  /** 花谱淡紫端 #c9b7dd（「淡紫」[1][2] / f. violaceus 谱位——(201,183,221)
   *  B>R 紫调主相〔default 淡紫粉紫谱的中心端〕） */
  flowerLilac: number;
  /** 花谱紫红端 #ab5f92（「紫红」FRPS [1]——(171,95,146) 高饱和紫红） */
  flowerRose: number;
  /** 瓣内面基部洋红 #b0326a（f. amplissimus 双色位锚「瓣内面基部洋红」[2]——
   *  (176,50,106)：瓣基深洋红径向双色位〔micromalus 瓣内径向双色近缘〕；
   *  3b 花卡 SDF 瓣基径向梯度消费——R 通道 > flowerRose 且更深更暗的双色
   *  对比端） */
  flowerEye: number;
  /** 蕊柱乳黄 #ead9a6（column——「雄蕊多数合生成柱」FRPS/消费摘要蕊域柱色；
   *  (234,217,166) 乳黄 R−G = 17；3b 花卡 SDF 蕊柱域色消费——**合并对账项②
   *  增键**〔3b 定档值入单源表〕） */
  column: number;
  /** 盛花远距混相冠色 #c9bdd1（crownBlossom——淡紫粉花 × 浓绿叶的远距混相端
   *  (201,189,209) B−R = +8 紫端；3c CROWN_PRESETS default 行消费面，材质
   *  GLSL 零消费——**合并对账项② 增键**） */
  crownBlossom: number;
  /** 小枝灰黄绿端 #9b9a6c（profile stemMaterial.twigColor 单源再导出——DAG
   *  上游 = 槽 profile） */
  twig: number;
  /** 老干灰褐端 #83756a（profile stemMaterial.oldStemColor 单源再导出——同上；
   *  Spec Unknown 端工程设定记档） */
  oldStem: number;
}

/** 木槿 preset 色锚冻结表（**单源**——GLSL 绝对赋值 / 构造色 / 3a swatch /
 *  3c 冠色行全部经本表；twig/oldStem 两值 = 槽 profile stemMaterial 单源再导出
 *  〔DAG 上游 = HIBISCUS_SLOT0_PROFILE.stemMaterial——族先例两色字段在 profile
 *  的组织同构〕） */
export const HIBISCUS_PRESET_COLOR_ANCHORS: HibiscusPresetColorAnchors = {
  leaf: 0x3a6344,
  flowerWhite: 0xf5f2ec,
  flowerPink: 0xf0c4cd,
  flowerLilac: 0xc9b7dd,
  flowerRose: 0xab5f92,
  flowerEye: 0xb0326a,
  column: 0xead9a6,
  crownBlossom: 0xc9bdd1,
  twig: HIBISCUS_SLOT0_PROFILE.stemMaterial.twigColor,
  oldStem: HIBISCUS_SLOT0_PROFILE.stemMaterial.oldStemColor,
};

/**
 * slot-1 直立窄端组合（009.3 差量语法——沿家族先例）：**冠形轴窄端**——0.75
 * （Spec w/h 带 [0.75, 1.0] 下界——upright 主相极端端：8–12ft 高 × 6ft 窄端
 *  配对〔 upright spreading 谱的直立个体〕）。组合：冠幅比降至带下界（0.75）
 * + 冠顶偏置正（0.08 顶密——直立纵域）+ 丛心升（0.58——叶幕更高置）+ 干群最
 * 直立（stemLean 4–10°：min 4 / span 6——直立开张谱的直立端，仍高于 nandina
 * 2–6° 谱系位）+ 外拱减弱（stemCurve 0.20）+ 体量域微上移（直立端涌现偏高
 * 补偿预开）。
 */
const HIBISCUS_SLOT1_PROFILE: ShrubShapeProfile = {
  ...HIBISCUS_SLOT0_PROFILE,
  /** 体量域：直立端**下移补偿**（直立干群垂直效率高 → 涌现偏高 +15% 越锚带 →
   *  域中值下移至 ≈2.54 拉回；探针回调——nandina 窄端「上移补偿」的反向同型）。
   *  【木槿特有（冠形轴槽内展开——探针回调）】 */
  heightDomain: [2.46, 0.16],
  envelopeWidthRatio: 0.75,
  envelopeTopBias: 0.08,
  clumpCenterHeight: 0.58,
  stemLeanMin: 4,
  stemLeanSpan: 6,
  stemCurve: 0.2,
};

/**
 * slot-2 开展宽端组合（009.3 差量语法）：**冠形轴开展端**——0.98（Spec 带
 * [0.75, 1.0] 上段——6–10ft 宽端配对：vase 开张极端个体〔spreading 主相〕，
 * 不越带上界 1.0）。组合：冠幅比顶（0.98）+ 冠顶偏置转负（−0.02 顶平叶幕
 * 下压）+ 丛心降（0.52——开展叶幕下置）+ 干群斜出（stemLean 8–18°：min 8 /
 * span 10——开展散丛端；仍 ⊂ 直立开张谱〔vs viburnum 9–25° 宽幅〕）+ 外拱
 * （stemCurve 0.30 开张拱垂——vase 上段开张的开展个体端；**初值 0.34 探针回调
 *  0.30**：涌现 w/h 1.07 越 Spec 带上界 → 收一档，探针复核）+ 体量域微降（开展
 * 端偏矮——域中值 ≈2.52）。
 */
const HIBISCUS_SLOT2_PROFILE: ShrubShapeProfile = {
  ...HIBISCUS_SLOT0_PROFILE,
  /** 体量域：开展端微降（开展冠涌现偏矮补偿——域中值 ≈2.52；min 2.44 ≥ 消费
   *  主档下界 2.4）。【木槿特有（冠形轴槽内展开）】 */
  heightDomain: [2.44, 0.16],
  envelopeWidthRatio: 0.98,
  envelopeTopBias: -0.02,
  clumpCenterHeight: 0.52,
  stemLeanMin: 8,
  stemLeanSpan: 10,
  stemCurve: 0.3,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧（消费态
 * 丛株多干质心偏移读向 Inferred——沿家族先例机制）。基盘多干下偏侧相干性由
 * **stemRank 势差** 承载——rank0 ×1.36 / 弱势 ×0.79（主导比 ≈1.7 偏丛读向；
 * **初值 ×1.50/×0.72 探针回调**：主导干涌现 h 3.80 挤占 slot-5 大体量位 → 势差
 * 收一档，偏丛读向保持；6 干全序势差 → 质心稳定指向首干方位）。组合：
 * clumpAsymmetry 0.44（方位散布加大）+ rank 首位比 ×1.36（vs slot-0 ×1.12）
 * + 起径同向（×1.06）+ 冠幅比 0.86 容纳域。其余维度贴标准（偏丛 = 方位维差异）。
 */
const HIBISCUS_SLOT3_PROFILE: ShrubShapeProfile = {
  ...HIBISCUS_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 0.86,
  /** 偏丛端 rank 谱：首干 ×1.36 主导（主侧）+ 对侧干 0.79–1.03 展宽带（主导比
   *  1.36/0.79 ≈ 1.7 偏丛读向保持——先例同构量级带；探针回调值）。【值 = 工程
   *  设定（偏丛量级带内——探针回调）】 */
  stemRankLength: [1.36, 1.03, 0.96, 0.91, 0.85, 0.79],
  stemRankRadius: [1.06, 1.0, 0.96, 0.93, 0.9, 0.88],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——消费主档带内展开）：**小体量
 * 个体 ≈2.45m**（消费主档 [2.4, 4.0] 下段——年轻/新栽丛个体量级；比 slot-0
 * 2.6m 矮 0.15m、域 [2.40, 2.50] ⊆ 消费主档）。组合：heightDomain ≈2.45（体量
 * 轴主体——连续形态参数非结构计数，结构/rng 恒等不破）+ 冠幅比升（0.90 幼丛
 * 宽比更显）+ 丛心降（0.53 幼丛叶幕偏低）+ 密生地板升（0.46 幼丛叶幕下缘更低
 * ——苗态叶位下移）+ 干外拱微升（0.28 幼丛开散）。其余贴标准（小体量 = 尺度
 * 维差异非形态维）。
 */
const HIBISCUS_SLOT4_PROFILE: ShrubShapeProfile = {
  ...HIBISCUS_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈2.45m（消费主档下段；**上下限均在消费主档 [2.4, 4.0]
   *  内**）。【木槿特有（消费态体量域槽内展开）】 */
  heightDomain: [2.4, 0.1],
  envelopeWidthRatio: 0.9,
  clumpCenterHeight: 0.53,
  branchDensityFloor: 0.46,
  stemCurve: 0.28,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈3.68m**（消费主档
 * 上段——中文源 3–4m [2] 上段 + 8–12ft 上端语境；域 [3.48, 3.88] ⊆ 消费主档
 * [2.4, 4.0]——**上限 3.88 + 涌现余量 ≈3.93 ⊆ 4.0 带界**〔初值 [3.55, 0.40]
 * 涌现 4.00 微越 → 域收一档，探针回调〕）。组合：heightDomain ≈3.68 + 冠幅比
 * 收（0.80 大丛高宽比更窄〔12ft × 7–8ft 配对 ≈ 0.75–0.83 中位〕）+ 丛心升
 * （0.57 大丛叶幕上移）+ 干群开展（stemLean 6–14°：min 6 / span 8——大丛
 * 展幅；**初值 span 11 探针回调 8**：涌现 w 4.09 越体量配对 → 干群散布收一档，
 * 探针复核）+ 密生地板微收（0.38 大丛下段通透带更长——vase 随株龄强化）+ 预算位
 * 承接（keep 收口 + 通道放大——大体量干径/卡尺度同比）。
 */
const HIBISCUS_SLOT5_PROFILE: ShrubShapeProfile = {
  ...HIBISCUS_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈3.68m（消费主档上段——上限 3.88 + 涌现余量 ⊆ 4.0 带界
   *  不越〔探针回调值〕）。【木槿特有（消费态体量域槽内展开）】 */
  heightDomain: [3.48, 0.4],
  envelopeWidthRatio: 0.8,
  clumpCenterHeight: 0.57,
  stemLeanMin: 6,
  stemLeanSpan: 8,
  branchDensityFloor: 0.38,
  /** 预算位承接（**预算位非疏密身份轴**——疏密读向由 canopyDensity/壳带/地板/
   *  簇抑制承载）：大体量槽同拓扑簇间距拉开 → 簇级抑制更少触发 → 候选基数
   *  结构性偏高 → keep 0.90→0.88 收口（族先例 slot-5 同法；结构性上限 11028
   *  余量内预防性收口——探针复核回档）。通道半径放大的预算承接（0.07→0.08）：
   *  大体量档干径随树高放大 + 卡尺度同比 → 通道净空同比放大（族先例 slot-5
   *  同法）。 */
  cardKeepRatio: 0.88,
  channelRadius: 0.08,
};

/**
 * slot-6 疏朗端组合（009.3 差量语法——疏密轴疏端）：密丛定性带（0.92 密生带）
 * 的疏透个体（盛花期的叶幕透光个体——内膛间隙加深 + 花位更外显）。组合：
 * canopyDensity 0.82 + 壳带薄（shellStart 0.48）+ 芯层下探（coreStart 0.17 /
 * coreFloor 0.04——内膛最透〔slot-0 回调基 0.20/0.08 的疏端相对覆写〕）+ 密生
 * 地板收（0.34——下段通透带更长）+ 簇抑制
 * 升（0.16 疏簇更散〔基线 0.13 的相对覆写〕）+ 簇位更外移（0.46/0.52——新梢
 * 位更外段）+ 存活收（cardKeepRatio 0.86——疏端透隙最深）+ 丛形微散
 * （asymmetry 0.38）。
 */
const HIBISCUS_SLOT6_PROFILE: ShrubShapeProfile = {
  ...HIBISCUS_SLOT0_PROFILE,
  canopyDensity: 0.82,
  envelopeShellStart: 0.48,
  envelopeCoreStart: 0.17,
  envelopeCoreFloor: 0.04,
  branchDensityFloor: 0.34,
  clusterMinSeparation: 0.16,
  clusterInnerStartL3: 0.46,
  clusterInnerStartL4: 0.52,
  cardKeepRatio: 0.86,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满端组合（009.3 差量语法——疏密轴密端）：密叶幕端——密丛定性带的
 * 密实个体（「主供园林观赏用」密植树相的自然态密端——盛花满树最密读向）。
 * 组合：canopyDensity 0.96 + 壳带厚（shellStart 0.38）+ 芯层抬升（coreStart
 * 0.22 / coreFloor 0.11 叶幕内密〔slot-0 回调基 0.20/0.08 的密端相对覆写〕）
 * + 密生地板升（0.48 叶幕下缘下移——密丛身份
 * 跨槽稳定）+ 簇抑制收（0.11 密簇〔基线 0.13 的相对覆写〕）+ 簇位内移
 * （0.36/0.42 叶幕内段加密）+ 存活升（cardKeepRatio 0.92——密端结构位候选
 * 富集，结构性上限 11028 带内收口——探针复核）+ 丛形规整（asymmetry 0.30）。
 */
const HIBISCUS_SLOT7_PROFILE: ShrubShapeProfile = {
  ...HIBISCUS_SLOT0_PROFILE,
  canopyDensity: 0.96,
  envelopeShellStart: 0.38,
  envelopeCoreStart: 0.22,
  envelopeCoreFloor: 0.11,
  branchDensityFloor: 0.48,
  clusterMinSeparation: 0.11,
  clusterInnerStartL3: 0.36,
  clusterInnerStartL4: 0.42,
  cardKeepRatio: 0.92,
  clumpAsymmetry: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以 slot-0
 * 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。8 槽主轴覆盖
 * （Step 1 裁定 7——**体量 × 冠形 × 密度 × 偏丛**四差异轴，消费主档 2.4–4.0m +
 * w/h 0.75–1.0）：体量带 ≈2.45–3.75m ⊆ 消费主档 [2.4, 4.0]（slot-4 小体量
 * ≈2.45 / slot-0 锚 2.6 / slot-5 大体量 ≈3.75——**干数轴 5–7 不进槽差异**
 * 〔结构计数类跨槽恒等取 6 中位〕）× 冠形带 ⊆ Spec w/h [0.75, 1.0]（slot-0
 * 0.84 / slot-1 直立窄端 0.75 带下界 / slot-2 开展端 0.98 带上段——**全槽 ⊂
 * 族工程带 [0.74, 1.22] 不越带**：w/h 首例带内全落成员〔vs nandina 越带证伪
 * 例〕）× 密度端（slot-6/7 疏密 0.82–0.96 密丛带）× 偏丛（slot-3 rank 势差）。
 * **结构计数类**（basalStemCount / stems·levels radial·segs / childPlan /
 * clustersL3·L4 / clusterLeavesL3·L4 / stemRank 数组长度）与**叶身份类**
 * （单叶卡尺寸 / 长宽比域 / stemMaterial）由差量展开继承**逐位恒等**（皮面数
 * 恒等 3252 与 rng 消费次数恒等的结构性保证）；槽差异全部落连续形态参数；
 * **双卡分源位不在槽 profile**（preset 维——HIBISCUS_CARD_PRESETS 槽外恒定）。
 * morphSeed 路由见 assets/asset_shrub_hibiscus.asset（收尾 Step 交付）。
 */
export const HIBISCUS_SHAPE_PROFILES: ShrubShapeProfile[] = [
  HIBISCUS_SLOT0_PROFILE,
  HIBISCUS_SLOT1_PROFILE,
  HIBISCUS_SLOT2_PROFILE,
  HIBISCUS_SLOT3_PROFILE,
  HIBISCUS_SLOT4_PROFILE,
  HIBISCUS_SLOT5_PROFILE,
  HIBISCUS_SLOT6_PROFILE,
  HIBISCUS_SLOT7_PROFILE,
];
