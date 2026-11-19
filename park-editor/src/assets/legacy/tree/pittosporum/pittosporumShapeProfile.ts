/**
 * runtime/procedural/tree/pittosporum/pittosporumShapeProfile —— 海桐 shapeProfile
 * 数值面（T014.2 Step 2，灌木家族契约**第二实例化**——契约定稿同 Step 转正 =
 * ../shrub/shrubShapeProfile（ShrubShapeProfile **定稿 2026-10-05**：本例消费复核
 * 51/51 全消费零字段增删 + 两 doc 泛化；字段语义 / 槽间恒等纪律 / 【家族共性候选】
 * /【工程设定】标注见契约文件）。**灌木族第二成员**（体量偏高段 + 宽冠 + 枝顶
 * 假轮盘聚顶挂点 + 花入身份四差分轴）+ **海桐科/属首例**；跨族方法承接：骨架 =
 * 族内 euonymus 多干基盘丛发射全链（014.1——ShrubShapeProfile 零修改消费）；
 * 轮盘簇卡方法 = cedrus 莲座簇卡跨族复制（放射组织 + 逐叶 sin-hash 抖动 + hub
 * 实心——3a/3b 实现位）；花卡语言 = 团簇卡跨族承接（flowering.md——spectabilis
 * 顶生伞形聚簇同型第四消费者带外，3b 位）。
 *
 * 职责：海桐（*Pittosporum tobira* (Thunb.) W. T. Aiton in Hort. Kew.，海桐科
 *      Pittosporaceae 海桐属常绿灌木或小乔木——FRPS 35(2):6 条目 3；「常绿灌木或
 *      小乔木，高达6米」志书锚 = 两型合并上限〔6m 小乔木化 = 老株/单干语境域外
 *      记档——灌丛态典型取下层带〕）枝干 / 包络 / 叶簇参数的**数值面**。全部数值
 *      依据 docs/research/pittosporum-reference.md（**Spec Version 1.0**，主代理
 *      D38 终审 2026-10-05 零语义修正）海桐自己的现实事实重定；逐字段三标注之一
 *      + Evidence Status 同 euonymus 组织。**先例的数值是证据不是家族真理。**
 *
 * ── Step 1 十项裁定 → 字段落位（014.2 任务书完成记录，2026-10-05）──
 *   契约转正定稿（本文件同 Step——第二例消费 51/51 + 两 doc 泛化，裁定 1）；
 *   体量偏高段（裁定 2：8 槽 ⊆ [0.9, 2.2]，slot-0 锚 **1.5m**——P1 灌丛帧中位
 *   〔1.2–1.5×1.5–2m〕+ 宣城「圆形」树冠直句 [7〕）；叶语言 = **新轮盘簇卡**
 *   （裁定 3：挂点律差分承重——枝顶假轮盘聚顶〔互生假轮生聚顶四源 [1][2][3][5]
 *   + sympodial 合轴机理锚 [5]〕vs euonymus 整枝对生连续，复用列卡即抹平族内
 *   差分主轴）；花建模成立（裁定 4：**族内首例观花常绿灌木**——Showy 权威 [5]
 *   + 白→黄转色四源 + 顶生伞形 5–7.6cm [4][5]；blossom 双卡 = cerasifera 型
 *   第六例花叶同放，同簇白→乳黄转色双色场归 3b 花卡 SDF）；果不建模（裁定 5：
 *   非观果被叶遮 [5] 权威句 + 栽培结实率低志书级 [1]——果卡线候选第三数据点
 *   记档归族门）；香零代理（裁定 6：花簇即载体——osmanthus 代理先例反向判定）；
 *   presets 三卡（裁定 7：default 叶态 ∥ blossom 花相 = **结构级卡内容分源**——
 *   本文件 PITTOPORUM_CARD_PRESETS；variegata 银边 = 材质级归一 default **不入表**
 *   〔'Variegatum' [4] / 'Variegata' [5] 双源建卡证据成立——3b 色卡承接〕；
 *   blossom × variegata 组合维度缺口第二例记档归族门，承 014.1 金边×clipped）；
 *   皮不立号第二例维持（裁定 8：嫩枝褐端 twigColor 消费——契约 doc 泛化句本例
 *   实证）；M8 档第二例确认（裁定 9：1.5m 主体 @8m ≈ 乔木 M25——3c 位）；注册面
 *   shrub 1→2（裁定 10——Step 3a/4）。
 *
 * ── 双卡分源 rng 消费恒等设计（default 叶态 ∥ blossom 花相——「同槽同消费次数」
 *    的可断言性，3a 几何消费纪律，模块级承诺；机制复制 014.1 双包络 / yedoensis
 *    双卡同法）──
 *   ① 骨架 / 干 / 枝 / 簇位生成**不读 preset**——default 与 blossom 两卡源逐位
 *      同流（同 seed 同骨架）；② 每簇位卡候选 K = clusterLeavesL3/L4 = 16（结构
 *      计数类：槽间恒等**且卡源间恒等**——K 不进卡分源表 = 恒等的结构性保证）；
 *   ③ preset 差异全部落在「卡内容分源」——叶 SDF ∥ 花 SDF 团簇（3b 材质分源 +
 *      3a 卡路由），零新增 rng ⇒ 同槽两卡源 rng 消费次数逐位恒等。**包络恒
 *   natural**（envelopeType 开关不消费——花相类 preset 经卡内容分源不改包络，
 *   契约 ShrubEnvelopeSwitch doc 泛化句 014.2 消费实证；绿篱/球修剪消费态〔Spec
 *   §3 耐重剪直句 + 海桐球照片帧 Verified〕本任务不建 clipped 包络卡——Step 1
 *   裁定 7 三卡组织，消费形制归族门组合维度评估域外记档）。
 *
 * ── 拓扑预算（模块头算术摘要——tests/runtime/procedural/tree/pittosporumShapeSlots
 *    .test.ts 逐项断言锚数据〔参数面自检：模块头摘要 vs 数据行一致性 + 拓扑展开，
 *    拦截笔误类缺陷——012.1 childPlan 笔误实证〕）──
 *   基干 = 6 干 → 枝级展开 [6, 12, 24, 48, 96]（childPlan 2/2/2/2 叉——首过渡
 *   干→L1 近地面分枝位 + 逐级合轴接续）；
 *   簇位 = L3 48×2 + L4 96×2 = **288**（末两级聚顶两位——顶位 + 亚顶合轴段位，
 *   「crowded to twig apex」[5] 读向的挂点侧）；
 *   卡候选 = 288 × K(=16) = **4608**（双卡分源共用；K = 2 代 × 8 放射位——二年生
 *   两代叶轮盘 [1][2]「叶聚生于枝顶，二年生」× 8 方位放射轮序〔簇内候选方位语言
 *   归 3a 零 rng 确定性实现〕；预算折衷：K=20 时 288×20×2 + 皮 3180 = 14700 贴
 *   预估带上段无回调余量 → 收 16——「大叶轮盘卡数少尺度大」Step 1 裁定，探针
 *   复核）；
 *   皮面 = 基盖 6×6 + 基干管 6×6×4×2 + L1 12×5×3×2 + L2 24×4×3×2 + L3 48×4×2×2
 *          + L4 96×3×2×2 = **3180**；
 *   High 总面结构性上限 = 皮 3180 + 卡候选 4608×2 = **12396 ≤ 灌木候选带 20000**
 *   （100% 存活最坏情形——双卡分源共享同一结构性保证，不依赖实测；余量 7604
 *   探针回调；预估实测 High ≈ 8–9.5K ∈ Step 1 预估带 8–12K 下段——**探针实测
 *   回填**）。
 *
 * ── LOD 候选带（lod-spec §5.3 / precedents/shrub.md 灌木预算带——High ≤ 20000 /
 *    Mid 2500–5000 / Low 800–1600 / Canopy ≤ 500；实测锁定归 3a/3c 探针）──
 *
 * ── 密度 / 卡尺度初值先验记档（tree.md §Step 2——第二成员：密度三旋钮从 014.1
 *    修复轮终值起步〔cardKeepRatio 0.95 / channelRadius 0.055 / clusterMin
 *    Separation 0.12〕+ **簇尺度换算纪律**〔precedents/shrub.md：「同量级阈值跨
 *    体量复用前先对簇半径换算」——014.1 的 0.30→0.12 修复轮教训上收〕）──
 *   密度 = Dense/Mounding 三源 [4][5][7] + 枝叶近地面 P1 双问一致 → canopyDensity
 *   高位起步 0.94 + branchDensityFloor 0.62（vs euonymus 0.92/0.55——密生身份 +
 *   覆地照片级依据）；簇距换算 = **轮盘簇 nominal 半径 0.06–0.104（L3 ×1.15）vs
 *   euonymus cap 后 0.016–0.026 ≈ 3–4×** → clusterMinSeparation 上调 0.12 →
 *   **0.16**（绝对阈值 ≈ 1.9–3.4cm：①轮盘卡 = 近平面整簇盘〔vs 单叶卡〕，同心
 *   堆叠即盘面 z-fighting 重影——阈值须 ≥ ~0.4× 卡半径 5cm；②cap 后同枝两位
 *   间距 ~1.9–2.9cm〔挂簇枝长 cap 0.55 × 聚顶两位段〕> 阈值下段不误杀；③邻枝
 *   顶簇间距 ≈ 末级枝长 8–12cm >> 阈值——探针回填，字段注详）；卡尺度 = 轮盘径
 *   0.08–0.12（真叶核心带 4–9×1.5–4cm [1][2] **双志书逐字同——族内最齐叶尺寸
 *   锚**的枝顶放射对径映射；栽培宽带至 10.2cm [4][5] 极端端域外不采）。
 *
 * ── Unknown / 不消费记档（Spec 明示，工程不编造依据）──
 *   Unknown：干数绝对档（照片弱读 5–7 P1 Inferred——工程定档 6 带中位：stiff
 *   habit [4] 直立丛干少于 euonymus 7 上沿 + 大卡预算位差分记档）；分枝角绝对值
 *   （全源零句——stiff/Erect [4][5] 形态词读向工程定档 7–22°）；绿篱档位绝对值
 *   （宣城语义级「作绿篱或盆栽」[7] + 照片带 0.8–1.5m——工程域）；老干皮谱系
 *   （§5.2 Unknown——近景枝色按嫩枝褐毛读向取灰褐带）；叶背色差（无直句不作
 *   Inferred 立）；花序朵数绝对值（P2 弱读 8–12 单通道——3b 花卡侧工程带）；
 *   单花径精确值（≈2–2.5cm 推算档 Inferred）。
 *   不建模：果（球形 12mm 3 裂 + 红籽 4mm 黏质 [1][2]——非观果被叶遮 [5] 权威句
 *   + 栽培结实率低 [1] 志书级 + @25m 亚像素——**果卡线候选第三数据点记档归族门**
 *   ，零果字段）；芳香独立代理（花 Showy 本身可见 = 花簇即芳香视觉载体——
 *   osmanthus 香花代理先例〔花不可辨才需代理〕反向判定）；老株单干小乔木化 6m+
 *   （两型合并上限的老株语境域外记档）；'Wheeler's Dwarf' 矮密丘 / 'Compacta'
 *   等园艺品种群（§6 记档域外）；台湾花期 6–8 月弱读（不可溯源不入锚）；
 *   blossom × variegata 组合卡（超单维 preset——组合维度缺口第二例记档归族门，
 *   承 014.1 金边×clipped）；红籽近景点彩层（果卡线族门开线评估位）。
 *
 * 边界：海桐资产私有数值面——不进 ProceduralBuild 公共签名（build 消费 params.
 *      preset 按卡内容分源路由〔default/blossom 结构级——骨架共享 rng 恒等〕+
 *      slot→profile 路由，见 assets/asset_shrub_pittosporum.asset，Step 3a 交付）；
 *      比率字段以 heightDomain 涌现树高为基；角度字段以度存、弧度算（childPlan.
 *      phaseStep 弧度口径）；颜色字段为 sRGB hex（0xRRGGBB），3b 材质负责工作色域
 *      转换。
 */
import type { ShrubShapeProfile, ShrubEnvelopeSwitch } from '../shrub/shrubShapeProfile';

/** 结构级双卡分源键（014.2 Step 1 裁定 4/7——**双 preset 卡**：default = 常绿深绿
 *  叶态身份卡 ∥ blossom = 4–5 月白→乳黄花相卡（花叶同放——cerasifera 型第六例）；
 *  命名沿 yedoensis/euonymus presetSplitsGeometry 先例。variegata（银边）= 材质级
 *  变体卡（'Variegatum' [4] / 'Variegata' [5] 双源——白–乳白边 on 深绿底，建卡
 *  证据成立 Spec §6），几何与 default 共享、归 3b 色卡——**不入本表**（材质级
 *  preset 零结构足迹，入表即死重；卡分源表只收结构级卡源——组织记档）。 */
export type PittosporumCardPresetId = 'default' | 'blossom';

/** 互生螺旋叶序方位步进（黄金角 ≈ 137.5°——FRPS「互生」[1] ＝ FOC 属级「Leaves
 *  alternate」[3] ＝ NC State「alternate」[5] 的级内方位律；vs euonymus π 对生
 *  二列——族内叶序差分挂点侧之一。3a 确定性消费零 rng）。 */
const PHYLLOTAXIS_PHASE_STEP = Math.PI * (3 - Math.sqrt(5));

/**
 * 双卡分源切换表（**preset 维：槽间恒等**——schema 封闭：仅 envelopeType +
 * shearedSurface 两键、无任何结构计数 / 候选数字段 = 双卡源 rng 消费恒等的结构性
 * 保证，见模块头设计 ①②③；测试锁 schema 封闭）。**两卡源包络恒 natural**：花相
 * preset 经卡内容分源不改包络（白花伞房顶生 on 深绿冠面 [1][4][5]——花簇挂在
 * 同一假轮盘丛发射骨架的枝顶位，包络参考系 = 槽 profile 的 envelope* 字段组不
 * 变）；shearedSurface 两态零占位（专路不实现——契约 doc 泛化句 014.2 消费实证）。
 */
export const PITTOPORUM_CARD_PRESETS: Record<PittosporumCardPresetId, ShrubEnvelopeSwitch> = {
  /** default = 常绿叶态身份卡（深绿光亮圆头密丛——「上面深绿色，发亮」[1] 四源）。 */
  default: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
  /** blossom = 4–5 月花相卡（白→乳黄转色顶生伞房——Showy [5] + 转色四源 [1][2][4]
   *  [5]；花卡 SDF 团簇 + 同簇双色统计归 3b）。包络与 default 逐字段相同（卡内容
   *  分源——零包络差异）。 */
  blossom: {
    envelopeType: 'natural',
    shearedSurface: { shearRadiusRatio: 0, shearCenterRatio: 0, shearFuzz: 0 },
  },
};

/**
 * slot-0 标准组合初值（锚点形态）：**灌丛态中龄圆头密丛个体**——树高锚 **1.5m**
 * （P1 上海佘山自然灌丛帧 1.2–1.5×1.5–2m 高位中位 [P1 承重] + 宣城「圆形」树冠
 * 直句 [7]——Spec §2 照片灌丛态带；消费绿篱/球带 0.8–1.5m 上段 + 灌丛典型带
 * 1.5–4m 下段合域的中位）、**多干密生宽冠圆头包络**（干数带 5–7 照片弱读 [P1]
 * 中位 6——stiff habit [4] 直立丛；w/h 1.08 宽端——P1 宽略大于高 1.1–1.6 读向
 * ⊂ 族工程带 [0.74, 1.22] 宽端；密生 0.94 高位起步——Dense/Mounding [4][5][7]
 * 三源）、**近地面分枝 + 覆地密生地板**（P1「foliage nearly to ground」双问一致
 * ——branchDensityFloor 0.62 高位 + childPlan 首过渡 ts 0.14 低位分枝）、**枝顶
 * 假轮盘聚顶挂点**（clusterInnerStart 高位 + 轮盘簇卡 K16 + 互生螺旋 phaseStep）。
 * 结构计数类（basalStemCount / stems·levels radial·segs / childPlan / 簇位数 /
 * K / stemRank 数组长度）与叶身份类（轮盘卡尺寸 / 长宽比域 / 枝干色组）全槽恒等；
 * 槽差异全部落连续形态参数。
 */
export const PITTOPORUM_SLOT0_PROFILE: ShrubShapeProfile = {
  // ── 体量与多干丛姿（骨架轴）──
  /** 逐槽体量域 [min, span]：slot-0 锚 **1.5m**（域中值 = P1 灌丛帧 1.2–1.5m 高位
   *  中位 [P1 承重——Spec §2 照片灌丛态双读]——偏高段主锚；全槽域 ⊆ 偏高段
   *  [0.9, 2.2] ⊂ 灌木域 [0.6, 2.2]〔Step 1 裁定 2〕：下端 = 消费绿篱/球带
   *  0.8–1.5m 上段〔宣城 [7] + P1/P4〕、上端 = 灌丛典型带 1.5–4m 下段上探——
   *  6m 小乔木化 = 老株语境域外记档〔志书两型合并上限，Spec §2〕）。**同源风动
   *  树高锚**：3b 材质摆幅归一直读本域涌现值。【体量域机制 = 家族共性候选；域锚
   *  = 海桐特有（P1 照片承重 Inferred + 消费态/自然态合域 Verified 语境）】 */
  heightDomain: [1.42, 0.16],
  /** 基部分枝干数。Spec Unknown ①（干数绝对档无志书锚——P1 照片双读「multi-
   *  stemmed (5–7 basal stems)」Inferred 弱读）→ **工程定档带 5–7 中位 6**（vs
   *  euonymus 4–7 带上沿 7：stiff habit [4]「硬直」直立丛干数收敛 + 多干丛生
   *  自然默认态〔bushy [4] + Dense/Mounding [5] 三源 Inferred——弱于冬青卫矛
   *  Verified 级记档〕+ 大卡预算位〔轮盘卡 4× 单叶卡面积 → 干数让位卡尺度〕）。
   *  【结构计数类：槽间恒等】；【干数机制 = 家族共性候选；值 = 工程设定（Unknown
   *  绝对档工程定档——5–7 带中位取档依据记档）】 */
  basalStemCount: 6,
  /** 基盘发射半径 / 树高。P1 整株帧多干自基入冠 + 宽冠开展（宽 1.5–2m vs 高
   *  1.2–1.5m）→ 基盘散布半径 ≈ 树高 6%（1.5m 档 ≈ 9cm——6 干自基盘发射的
   *  宽丛基读向；vs euonymus 0.05 紧凑基盘——宽冠差分的发射侧）。【机制 = 家族
   *  共性候选；值 = 海桐特有（照片弱读 Inferred 工程映射）】 */
  basalOriginRadius: 0.06,
  /** 干倾角域下限（度，自垂直）。Spec Unknown ②（分枝角绝对值全源零句）→ 方向
   *  = Bean's「bushy shrub of **stiff habit**」[4]（枝硬直）+ NC State Habit
   * 「Erect / Dense」[5] → **直立-斜出混合**读向工程定档 7° 下限（stiff 略高于
   *  euonymus 6° 直立端）。【机制 = 家族共性候选；值 = 工程设定（方向 Verified
   *  定性 [4][5]）】 */
  stemLeanMin: 7,
  /** 干倾角域跨度（7–22° 域——直立端到斜出端的干群散布；P1 圆头丛姿中位带）。
   *  【同上】 */
  stemLeanSpan: 15,
  /** 干外拱曲率（stiff habit [4] 的后段侧 + Mounding/Rounded [5] 圆头丛——干先
   *  直立后外拱成圆头丛；与 levels.arch 枝级外拱两段共构）。幅度 0.30 = 工程设定
   *  （stiff 略低于 euonymus 0.32——硬直枝拱垂收敛）。【机制 = 家族共性候选；
   *  值 = 工程设定（方向 Inferred [4][5]）】 */
  stemCurve: 0.3,
  /** 丛心高 / 树高。圆头密丛中位（Rounded [5] + P1 圆丘双读 + 宣城「圆形」[7]）
   *  → 丛心近半高 0.48（密度场参考系中心 + 干拱顶参考——消费语义沿 T009.3 教训：
   *  不动几何只进参考系）。【机制 = 家族共性候选；值 = 工程设定（圆头中位带）】 */
  clumpCenterHeight: 0.48,
  /** 近地面密生地板（**灌木身份轴**——海桐强化档：P1「foliage nearly to ground」
   *  双问一致照片承重 + 「下枝覆地」弱读同向——枝叶近地面 = 密生地板高位 0.62
   *  〔vs euonymus 0.55——覆地照片级依据差分〕；绿篱密实底部的照片级依据）。
   *  【机制 = 家族共性候选（身份轴字段）；幅度 = 工程设定（方向照片承重）】 */
  branchDensityFloor: 0.62,
  /** 丛形不对称（干方位抖动幅度缩放——基盘发射方位规整度）。0.34 = 工程设定
   *  （密生圆头丛的中位规整；偏丛槽 3 覆写 + rank 势差相干承载）。【机制 = 家族
   *  共性候选；幅度 = 工程设定】 */
  clumpAsymmetry: 0.34,
  /** 干 rank 长度乘子（6 干方位序——近均分带内温和势差；偏丛槽 3 压倒性覆写）。
   *  工程设定（多干环内势差的家族方法沿用）。【数组长度 = 结构计数类：槽间恒等；
   *  值 = 连续】【机制 = 家族共性候选；值 = 工程设定】 */
  stemRankLength: [1.08, 1.02, 0.98, 0.95, 0.92, 0.89],
  /** rank 起径乘子（与长度同向——主导干更粗）。工程设定。【同上】 */
  stemRankRadius: [1.04, 1.0, 0.97, 0.94, 0.92, 0.9],

  // ── 冠形包络（密度场参考系形态——双卡分源共享；卡分源位在 PITTOPORUM_CARD_
  //    PRESETS preset 维）──
  /** 自然包络冠幅 / 树高。**宽冠读向主锚**：P1 灌丛帧高 1.2–1.5 × 宽 1.5–2m
   *  （宽略大于高 w/h ≈ 1.1–1.6）+ NC State 带内比例「冠幅典型 ≈ 高 0.7–1 倍」
   *  [5]（宽可略大于高）→ slot-0 = 1.08 宽端中位（⊂ 族工程带 [0.74, 1.22]——
   *  precedents/shrub.md 实测带；宽端为主，窄端归槽 1）。【机制 = 家族共性候选；
   *  带与锚 = 海桐特有（P1 承重 Inferred + NC State Verified 带内比例）】 */
  envelopeWidthRatio: 1.08,
  /** 冠顶偏置（密度场高度向调制）。Mounding/Rounded 丘状圆头 [5] → 顶密丘圆
   *  微正 0.04。【机制 = 家族共性候选；值 = 工程设定（方向 Inferred）】 */
  envelopeTopBias: 0.04,
  /** 壳层满密度起点（外密内疏壳带厚度）。密度先验（014.1 阔叶满冠带先例终值带
   *  内起步——Dense 三源密生读向下外密壳带中位；探针回调）。【机制 = 家族共性
   *  候选；值 = 密度先验（工程设定记档）】 */
  envelopeShellStart: 0.42,
  /** 芯层起点。密度先验（同上——密生丛保留外密内疏梯度的芯端起点）。【同上】 */
  envelopeCoreStart: 0.14,
  /** 芯层地板密度（密生身份下保留梯度——「compact to broad-spreading」冠面 [5]
   *  密实读向的内膛下端；二年生叶簇密度 Spec §4 志书级弱表达位）。【同上】 */
  envelopeCoreFloor: 0.1,

  // ── 叶簇挂点与密度轴 ──
  /** 基准密度乘子（slot-0 = 密生高位起步——**Step 1 裁定**：Dense/Erect/Mounding
   *  [5] + bushy [4] + 「圆形」密丛 [7] 三源 + P1 密实圆头读向 → 0.94〔vs
   *  euonymus 0.92——密生身份强化档〕；疏密差异归槽 6/7 显式覆写）。
   *  【密度乘子类 = 家族共性候选；基调 = 工程设定（定性 Verified + 值工程记档）】 */
  canopyDensity: 0.94,
  /** 卡候选存活比例（账目法连续侧——预算旋钮；kept ≈ 候选 × 密度场 × keep）。
   *  **014.1 修复轮终值起步 0.95**（0.72 首版使壳带满密度阈值塌陷的教训承接——
   *  0.95 → 壳带阈值 ≈ 0.89 保留自然散在透隙；结构上限 12396 余量充足〔vs
   *  euonymus 15806〕，密生观感优先，探针回调）。【工程设定——账目存活率位】 */
  cardKeepRatio: 0.95,
  /** 基干通道半径（米）。干径带（1.5m 档六干基径 ≈ 2–3.5cm 工程估）+ 轮盘卡
   *  半宽 5cm 的贴干净空折衷 → 0.06（vs euonymus 0.055——卡半宽放大同比）；
   *  **枝叶近地面 P1 双问一致 → 通道收窄至上限档**（裸带读向弱化——枝叶覆地
   *  承重高于基部裸干读向，枝叶覆地由 branchDensityFloor 0.62 高位承载；通道
   *  仅保留贴干净空）。【机制 = 家族共性候选；值 = 海桐特有（照片承重工程映射）】 */
  channelRadius: 0.06,
  /** 通道保护段占干长。工程设定（家族量级沿用——基段保护；覆地读向下不延长）。
   *  【机制 = 家族共性候选；值 = 工程设定】 */
  channelLengthRatio: 0.4,
  /** 簇位数（末两级每枝——L3/L4 各 2 位：**顶位 + 亚顶合轴段位**——「crowded
   *  to twig apex」[5] + sympodial 合轴段结构 [5]〔枝顶终止→侧芽接续→每段枝顶
   *  成簇〕的挂点计划位；vs euonymus 每枝 3 位内布点——聚顶差分）。工程设定
   *  （挂点采样计划位：聚顶两位 × K16 的拓扑基，模块头算术；保留簇数随 seed
   *  由簇级抑制确定）。【结构计数类：槽间恒等】【工程设定——挂点采样计划位
   *  （密度探针定档）】 */
  clustersL3: 2,
  clustersL4: 2,
  /** 簇挂点 t 域下限（沿枝弧长——**聚顶高位**：「叶聚生于枝顶，簇生于枝顶呈假
   *  轮生状」[1] ＝「clustered at branchlet apex」[2][3] ＝「crowded to twig
   *  apex」[5] 四源 → 挂点域自外段高位起布〔vs euonymus 0.28/0.24 内布点——
   *  挂点律差分的 t 域侧〕；校准回调主位）。【工程设定——挂点采样计划位（方向
   *  Verified 四源聚顶 + 分布工程）】 */
  clusterInnerStartL3: 0.52,
  clusterInnerStartL4: 0.58,
  /** 末级簇半径域（米）。轮盘簇卡尺度共带（**卡贴挂点**纪律：簇半径 ≈ 卡半径
   *  〔轮盘径 0.08–0.12 → 卡半径 0.04–0.06〕+ 放射轮序展开余量 → 0.06–0.09，
   *  ≈ 1.4–1.6× 卡半径；cap 后短枝梢簇随之缩小）。【簇半径比类机制 = 家族共性
   *  候选；绝对量级 = 海桐特有（轮盘卡尺度共带工程映射）】 */
  clusterRadiusMin: 0.06,
  clusterRadiusSpan: 0.03,
  /** 次级簇半径乘子（L3 簇略大——承接更粗次级枝）。工程设定（家族方法沿用）。
   *  【家族共性候选；值 = 工程设定】 */
  clusterRadiusScaleL3: 1.15,
  /** 簇半径 / 挂簇枝长 cap（短枝梢簇随之缩小——簇尺度随枝条活力 + 同枝簇间间隙
   *  保证；聚顶两位间距的下限来源）。工程设定（家族沿用）。【家族共性候选；值 =
   *  工程设定】 */
  clusterRadiusLengthCap: 0.55,
  /** 簇级显式剔除间距（簇心距 < 此值×(ri+rj) 丢弃——确定性不破：挂点 rng 足额
   *  消费后丢弃）。**簇尺度换算纪律定档 0.16**（precedents/shrub.md「同量级阈值
   *  跨体量复用前先对簇半径换算」——014.1 修复轮 0.30→0.12 教训上收）：①换算
   *  基准——euonymus 终值 0.12 的绝对阈值 ≈ 0.4–0.6cm 系在其 cap 后簇半径
   *  1.6–2.6cm 上标定（≈ 0.24× 单簇半径）；海桐轮盘簇 nominal 半径 0.06–0.104
   *  （L3 ×1.15）= euonymus 的 3–4× → 同比例即 0.12，但**轮盘卡 = 近平面整簇
   *  盘**（5–8 叶放射整簇 vs 单叶卡），同心堆叠即盘面 z-fighting 重影——共位
   *  剔除须保中心距 ≥ ~0.4× 卡半径（5cm）≈ 2cm → **0.16×(ri+rj ≈ 0.12–0.21) ≈
   *  1.9–3.4cm**；②不误杀校验——cap 后同枝聚顶两位间距 ≈ 1.9–2.9cm（挂簇枝长
   *  cap 0.55 × 外段两三位分布）≥ 阈值下段，邻枝顶簇间距 ≈ 末级枝长 8–12cm >>
   *  阈值上限；③疏密槽 6/7 相对覆写（0.24/0.12）。探针实测回填（euonymus 同位
   *  旋钮 3a/3c 回调先例）。【工程设定——管线抑制位（簇尺度换算定档）】 */
  clusterMinSeparation: 0.16,
  /** 每簇卡候选数 K（L3/L4 相等——**槽间恒等且卡源间恒等**：K 不进卡分源表 =
   *  双卡源 rng 消费恒等的结构性保证，模块头设计②）。**K = 16 = 2 代 × 8 放射
   *  位**：二年生两代叶轮盘（「叶聚生于枝顶，二年生」[1]＝[2] 志书级——枝顶簇
   *  含两代叶的密度依据）× 每代 8 方位放射轮序（簇内候选方位语言 = **放射轮序
   *  归 3a 零 rng 确定性实现**——vs euonymus decussate 对生成对，族内挂点律差分
   *  的簇内组织侧；5–8 叶/轮盘的叶数带归 3b SDF 内部）；数值 = 预算折衷（288×
   *  16×2 + 皮 3180 = 12396 ≤ 20000 留实测回调余量——vs K=20 贴预估带上段，
   *  模块头）。【结构计数类：槽间恒等】【放射轮序机制 = 家族共性候选；K 值 =
   *  工程设定（候选计划 + 预算折衷）】 */
  clusterLeavesL3: 16,
  clusterLeavesL4: 16,
  /** 叶卡宽域（米）——**轮盘卡尺度**（1 卡 = 枝顶假轮盘整簇，Step 1 裁定 3：
   *  卡宽 = 轮盘对径）。真叶核心带 **4–9×1.5–4cm**（「倒卵形或倒卵状披针形，
   *  长4-9厘米，宽1.5-4厘米」[1]＝[2] **双志书逐字同——族内最齐叶尺寸锚**）的
   *  枝顶放射对径映射 → **卡宽 0.08–0.12**（对径 ≈ 2×叶长 × 0.6–0.75 收敛——
   *  革质硬叶斜出放射非水平全展，大叶端 9cm 收敛；**大叶种上探 vs euonymus 卡宽
   *  0.04–0.06 一档**）；栽培宽带至 10.2cm [4][5] 极端端域外不采。**单叶宽 1.5–4
   *  带与单叶形（圆钝微凹先端 + 全缘反卷 [1][2][5]）归 3b SDF 内部**——契约「真
   *  叶微观细节由 SDF 内部承载不进本域」。【卡尺寸域类 = 家族共性候选；绝对量级
   *  = 海桐特有（真叶域 Verified × 轮盘放射映射）】 */
  leafWidthMin: 0.08,
  leafWidthSpan: 0.04,
  /** 叶卡长宽比域——**轮盘卡近圆带**（放射组织 → 卡面近各向同性：1.0–1.12；
   *  单叶长宽比 4–9/1.5–4 ≈ 1.8–2.7 的倒卵谱归 3b SDF 内部单叶形——不进卡域，
   *  同上契约句）。【长宽比域类 = 家族共性候选；值 = 海桐特有（轮盘卡几何）】 */
  leafAspectMin: 1.0,
  leafAspectSpan: 0.12,

  /** 枝干色组（3b 消费——**皮语言不立号第二例维持**：Step 1 裁定 8——多干灌木
   *  叶幕密生皮面近距可见度低同判 + 老干谱系 Unknown〔Spec §5.2 同型缺口先例
   *  承接〕→ 两色字段承载；嫩枝褐毛 + 皮孔 [1][2] 双志书 = 3a 皮孔细节/3b 微
   *  表面位，不进色字段）。全组【槽间恒等（身份）】。 */
  stemMaterial: {
    /** 小枝色（当年生小枝**褐端**——「嫩枝被褐色柔毛，有皮孔」[1]＝「Young
     *  branchlets lenticellate」[2] 双志书；**契约 doc 泛化句本例消费实证**：
     *  端色相归资产 Spec〔绿 euonymus ∥ 褐 pittosporum 被褐毛读向〕）。色值
     *  0x8a6a4c = 工程映射（褐端表征）。【字段 = 家族共性候选；色值 = 海桐特有
     *  （双志书 Verified 工程映射）】 */
    twigColor: 0x8a6a4c,
    /** 老干色（老枝/干灰褐端——与小枝色按枝龄梯度插值）。老干谱系 Unknown（§5.2
     *  ——零句缺口）→ Spec 弱证据裁定句「近景枝色按嫩枝褐毛读向取灰褐带」承接。
     *  色值 0x7a7264 = 工程映射（灰褐带）。【字段 = 家族共性候选；色值 = 海桐
     *  特有（Unknown 谱系弱证据承接工程映射）】 */
    oldStemColor: 0x7a7264,
  },

  /** 基干管拓扑（径向 6 / 环段 4——1.5m 档细干近距圆度与面数预算的家族缩档同
   *  euonymus；segs 4 与短干长匹配）。【radial/segs = 结构计数类：槽间恒等】
   *  【工程设定（面数档）】；wander 0.03 = stiff habit [4] 干硬直（低游走——
   *  vs euonymus 0.04 再收敛一档）。 */
  stems: { radial: 6, segs: 4, wander: 0.03 },

  /** 四级枝拓扑（L1 → L4 末级——灌木四级链同 euonymus，级数为实例口径）。
   *  radial/segs【结构计数类：槽间恒等】【工程设定（面数档——小体量缩档同
   *  euonymus）】；wander 主次分级（粗枝刚直 → 细枝纷乱）；**arch = 末级外拱
   *  姿态**（stiff habit 后段外拱 [4] + Rounded/Mounding 拱垂收缘 [5]——硬直
   *  枝系外拱幅度低于 euonymus 一档：L1 0.08 → L4 0.30〔vs 0.10→0.34〕——
   *  枝硬直斜出的圆头平拱读向）。数值工程设定（方向 Inferred [4][5]）。
   *  【wander/arch = 家族共性候选（连续）；值 = 工程设定】 */
  levels: [
    { radial: 5, segs: 3, wander: 0.08, arch: 0.08 },
    { radial: 4, segs: 3, wander: 0.12, arch: 0.16 },
    { radial: 4, segs: 2, wander: 0.18, arch: 0.24 },
    { radial: 3, segs: 2, wander: 0.24, arch: 0.3 },
  ],

  /** 子枝挂点计划（**首过渡 = 干→L1 近地面分枝位**——ts 0.14 低起点：P1 枝叶
   *  近地面双问一致〔vs euonymus 0.18 再低一档——覆地读向〕；逐级 ts 外移——
   *  合轴接续的外段侧芽链〔sympodial [5]：枝顶终止→侧芽接续→外段成簇〕；末位
   *  1.0 = 延伸延续枝）。【ts = 结构计数类：槽间恒等】【工程设定（采样计划——
   *  方向 Verified 近地面分枝 + 合轴外段链 + 分布工程）】；**phaseStep = 黄金角
   *  ≈ 137.5°（π(3−√5) rad）互生螺旋步进**——「互生」[1][3][5] 三源叶序的级内
   *  方位律（vs euonymus π 对生二列——族内叶序差分；逐级螺旋相位归 3a 确定性
   *  实现零 rng）。【phaseStep = 家族共性候选（互生螺旋步进锚——本例提供）】 */
  childPlan: [
    { ts: [0.14, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.36, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.42, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
    { ts: [0.48, 1.0], phaseStep: PHYLLOTAXIS_PHASE_STEP },
  ],
};

/**
 * slot-1 直立窄端组合（009.3 差量语法——沿家族先例）：**冠形轴窄端**——族工程带
 * [0.74, 1.22] 低段 0.88（NC State Habit「**Erect**」[5] 直立窄丛读向 + 西方典型
 * 带高 2.4–4m × 宽 1.2–2.4m 的窄比例端〔w/h 0.5–0.6 志书典型——工程带上收至
 * 0.88 带内〕）。组合：冠幅比降（0.88 窄端）+ 冠顶偏置正（0.08 顶密——直立纵
 * 域）+ 丛心升（0.52）+ 干群最直立（stemLean 4–15°：min 4 / span 11——stiff
 * 直立相）+ 外拱减弱（stemCurve 0.24）+ 体量域微上移（窄端直立涌现偏高补偿预开）。
 */
const PITTOPORUM_SLOT1_PROFILE: ShrubShapeProfile = {
  ...PITTOPORUM_SLOT0_PROFILE,
  /** 体量域：直立窄端微高（直立干群涌现偏高补偿——域中值 ≈1.54 贴 P1 带上沿）。
   *  【海桐特有（冠形轴槽内展开）】 */
  heightDomain: [1.46, 0.16],
  envelopeWidthRatio: 0.88,
  envelopeTopBias: 0.08,
  clumpCenterHeight: 0.52,
  stemLeanMin: 4,
  stemLeanSpan: 11,
  stemCurve: 0.24,
};

/**
 * slot-2 宽扁开展端组合（009.3 差量语法）：**冠形轴宽端顶**——**回调 2026-10-05
 * （主代理裁定：回调非记档——首版涌现 w/h 1.35 无 Spec 承重〔NC State 典型高>宽
 * 0.5–0.6 + P1 照片 1.0–1.1 + Spec「冠幅 ≈ 高 0.7–1 倍」〕且越族工程带 [0.74,
 * 1.22] 上端〕。**回调杠杆记档（3a 探针发现，报主代理）**：envelopeWidthRatio 仅
 * 驱动密度场参考系（q 壳芯判定的包络半径），**对物理冠幅涌现惯性为零**——涌现宽
 * 由干姿物理轴〔stemLean 斜出 + stemCurve 外拱〕+ 轮盘大卡〔0.08–0.12 对径〕径
 * 向外伸项共构（1.35 的越带主因 = 大卡外伸 + 12–30° 斜出带 + curve 0.44 拱垂的
 * 叠加）。故本回调落在物理轴：**stemLean 12–30°→10–26°（仍 ⊂ 全槽最斜出端带）
 * + stemCurve 0.44→0.36（仍全槽最高拱垂档）**；envelopeWidthRatio **1.22 保持
 * （裁定句「族带上端 1.22 已含宽冠设计意图」——config 宽端设计位不动 + 冠幅比
 * 全槽最大语义保持）**。回调后涌现 w/h ≈1.2 ⊂ 带内宽端且仍全槽最宽〔> slot-5
 * ≈1.16〕；NC State Habit「**Spreading**」[5] 开展读向承载保持。组合：冠幅比
 * 顶（1.22）+ 冠顶偏置负（−0.08 底密扁展）+ 丛心降（0.42——最宽带下压）+ 干群
 * 斜出（stemLean 10–26°：min 10 / span 16——开展散丛）+ 外拱（stemCurve 0.36
 * 宽展拱垂）+ 体量域微降（宽扁端偏矮）。
 */
const PITTOPORUM_SLOT2_PROFILE: ShrubShapeProfile = {
  ...PITTOPORUM_SLOT0_PROFILE,
  /** 体量域：宽扁端微降（开展冠涌现偏矮补偿——域中值 ≈1.46）。【海桐特有（冠形
   *  轴槽内展开）】 */
  heightDomain: [1.38, 0.16],
  envelopeWidthRatio: 1.22,
  envelopeTopBias: -0.08,
  clumpCenterHeight: 0.42,
  stemLeanMin: 10,
  stemLeanSpan: 16,
  stemCurve: 0.36,
};

/**
 * slot-3 偏丛组合（009.3 差量语法——偏丛轴）：一侧干群展显著强于对侧（P1 灌丛
 * 帧多干质心偏移读向 Inferred——方向采信 [P1]；幅度工程设定）。沿家族先例机制：
 * 基盘多干下偏侧相干性由 **stemRank 势差** 承载——rank0 ×1.50 / 弱势 ×0.72
 * （主导比 ≈2.1 偏丛读向；6 干全序势差 → 质心稳定指向首干方位）。组合：
 * clumpAsymmetry 0.44（方位散布加大）+ rank 首位比 ×1.50（vs slot-0 ×1.08）+
 * 起径同向（×1.10）+ 冠幅比 1.04 容纳域。其余维度贴标准（偏丛 = 方位维差异）。
 */
const PITTOPORUM_SLOT3_PROFILE: ShrubShapeProfile = {
  ...PITTOPORUM_SLOT0_PROFILE,
  clumpAsymmetry: 0.44,
  envelopeWidthRatio: 1.04,
  /** 偏丛端 rank 谱：首干 ×1.50 主导（主侧）+ 对侧干 0.72–1.02 展宽带（主导比
   *  1.50/0.72 ≈ 2.1 偏丛读向保持——先例同构量级带）。【值 = 工程设定（偏丛
   *  量级带内）】 */
  stemRankLength: [1.5, 1.02, 0.94, 0.88, 0.82, 0.72],
  stemRankRadius: [1.1, 0.99, 0.95, 0.92, 0.9, 0.87],
};

/**
 * slot-4 小体量端组合（**本资产体量档差异轴**——消费态带内展开）：**小体量个体
 * ≈1.0m**（消费绿篱/球带 0.8–1.5m [P1/P4 + 7 语义级] 下段——年轻/新栽丛苗个体
 * 量级；比 slot-0 1.5m 矮 0.5m、域 [0.96, 1.12] ⊆ 偏高段下界〔Step 1 裁定 2 的
 * 消费态下段〕）。组合：heightDomain ≈1.0（体量轴主体——连续形态参数非结构
 * 计数，结构/rng 恒等不破）+ 冠幅比升（1.12 小丛宽圆读向——小体量宽冠比例更
 * 显）+ 丛心降（0.46 小丛冠位偏低）+ 密生地板升（0.66 小丛更贴地密——苗态满裙，
 * 枝叶覆地 [P1] 强化）。其余贴标准（小体量 = 尺度维差异非形态维）。
 */
const PITTOPORUM_SLOT4_PROFILE: ShrubShapeProfile = {
  ...PITTOPORUM_SLOT0_PROFILE,
  /** 体量域：小体量端 ≈1.0m（消费绿篱/球带下段；**上下限均在偏高段 [0.9, 2.2]
   *  内**——Step 1 裁定 2 偏高段不越下界）。【海桐特有（消费态体量域槽内展开
   *  ——P1/P4 照片带 + 宣城消费语义 [7]）】 */
  heightDomain: [0.96, 0.16],
  envelopeWidthRatio: 1.12,
  clumpCenterHeight: 0.46,
  branchDensityFloor: 0.66,
};

/**
 * slot-5 大体量端组合（体量档差异轴上端）：**大体量个体 ≈2.05m**（灌丛态典型带
 * 1.5–4m [4][5] 下段上探——西方典型 2.4–4m 逼近端 + P1 上沿合域；域 [1.9, 2.2]
 * ⊆ 偏高段上界——**上限 2.2 = 契约灌木域硬界，6m 小乔木化/老株语境域外记档**
 * 〔Spec §2 两型分置〕）。组合：heightDomain ≈2.05 + 冠幅比微收（1.02 大丛
 * 高圆读向——典型带 w/h 0.5–0.6 的工程带上收端）+ 丛心升（0.50 大丛冠位上移）
 * + 干群微开展（stemLean 9–26°：min 9 / span 17——大丛展幅）+ 密生地板微收
 * （0.56 大丛裙幅自然上收）。
 */
const PITTOPORUM_SLOT5_PROFILE: ShrubShapeProfile = {
  ...PITTOPORUM_SLOT0_PROFILE,
  /** 体量域：大体量端 ≈2.05m（灌丛典型带下段上探——上限 2.2 不越契约灌木域
   *  硬界）。【海桐特有（NC State 典型带 [5] + P1 上沿合域）】 */
  heightDomain: [1.9, 0.3],
  envelopeWidthRatio: 1.02,
  clumpCenterHeight: 0.5,
  stemLeanMin: 9,
  stemLeanSpan: 17,
  branchDensityFloor: 0.56,
  /** 预算位承接（**预算位非疏密身份轴**——疏密读向由 canopyDensity/壳带/地板/
   *  簇抑制承载）：大体量槽同拓扑簇间距拉开 → 簇级抑制更少触发 → 候选基数结构
   *  性偏高 → keep 0.95→0.90 收口（euonymus slot-5 同法先例；结构上限 12396
   *  余量内预防性收口——探针复核回档）。
   *  通道半径放大的预算承接（0.06 → 0.07）：大体量档干径随树高放大（2m 档干径
   *  ≈ slot-0 的 1.3 倍）→ 通道净空同比放大（botanical 一致性档——euonymus
   *  slot-5 同法先例；覆地读向仍由 branchDensityFloor 承载）。 */
  cardKeepRatio: 0.9,
  channelRadius: 0.07,
};

/**
 * slot-6 疏松组合（009.3 差量语法——疏密轴疏端）：密生定性带（Dense/Mounding
 * [4][5][7] 三源 + P1 密实读向起步 0.94）的疏朗个体（内衬透度 + 冠缘参差加深
 * ——密生身份跨槽稳定下的缝隙读向个体）。组合：canopyDensity 0.84 + 壳带薄
 * （shellStart 0.50）+ 芯层下探（coreStart 0.10 / coreFloor 0.05——内衬更透）
 * + 密生地板收（0.48——下段裙幅透隙）+ **簇抑制 0.18（回调 2026-10-05 主代理
 * 裁定：首版 0.24 使 Low 716 / Mid 2450 出族带硬界〔lod-spec §5.2：Low ≥800 /
 * Mid ≥2500〕——簇抑制消费过重〔保留簇 148/288〕下调至 0.18〔仍 > slot-0 0.16
 * 基线，疏端相对语义保持 + canopyDensity 0.84 全槽最低承载疏端身份〕）**+ 簇位
 * 更外移（0.56/0.62 聚顶带内外移档）+ **存活 0.88（同轮回调：0.85→0.88 量级，
 * Mid 落带 2500+ 的账目侧配套）**+ 丛形微散（asymmetry 0.38）。
 */
const PITTOPORUM_SLOT6_PROFILE: ShrubShapeProfile = {
  ...PITTOPORUM_SLOT0_PROFILE,
  canopyDensity: 0.84,
  envelopeShellStart: 0.5,
  envelopeCoreStart: 0.1,
  envelopeCoreFloor: 0.05,
  branchDensityFloor: 0.48,
  clusterMinSeparation: 0.18,
  clusterInnerStartL3: 0.56,
  clusterInnerStartL4: 0.62,
  cardKeepRatio: 0.88,
  clumpAsymmetry: 0.38,
};

/**
 * slot-7 丰满组合（009.3 差量语法——疏密轴密端）：密团丛端——密生定性带的密实
 * 个体（Dense/Erect/Mounding [5] + bushy [4] + 「圆形」密丛 [7] 三源读向端；
 * 最密圆头丛——绿篱密实观感消费语义的自然态端）。组合：canopyDensity 0.97 +
 * 壳带厚（shellStart 0.38）+ 芯层抬升（coreStart 0.16 / coreFloor 0.14 团丛感
 * ——二年生两代叶簇的密实内膛 [1][2]）+ 密生地板升（0.68 满贴裙幅——枝叶覆
 * 地 [P1] 密端）+ 簇抑制收（0.12 密簇〔基线 0.16 的相对覆写——密端收窄；绝对
 *  阈值 ≈ 1.4–2.5cm 仍 > euonymus 终值的换算档〕）+ 簇位内移（0.48/0.54 聚顶
 * 带内加密）+ 存活收口（cardKeepRatio 0.92——预算位：密端结构位使候选基数全槽
 * 最高，预防性收口〔结构上限 12396 带内——探针复核〕）+ 丛形规整
 * （asymmetry 0.30）。
 */
const PITTOPORUM_SLOT7_PROFILE: ShrubShapeProfile = {
  ...PITTOPORUM_SLOT0_PROFILE,
  canopyDensity: 0.97,
  envelopeShellStart: 0.38,
  envelopeCoreStart: 0.16,
  envelopeCoreFloor: 0.14,
  branchDensityFloor: 0.68,
  clusterMinSeparation: 0.12,
  clusterInnerStartL3: 0.48,
  clusterInnerStartL4: 0.54,
  cardKeepRatio: 0.92,
  clumpAsymmetry: 0.3,
};

/**
 * 形态槽路由表：索引 = shapeSlot（009.3 八槽差量语法复制——slot-1…7 以 slot-0
 * 锚点为底展开定义；方向名仅为标签，槽身份 = 多维取值整体组合）。8 槽主轴覆盖
 * （Step 1 裁定 2——**体量 × 冠形 × 密度 × 偏丛**四差异轴，体量偏高段）：体量
 * 带 ≈1.0–2.2m ⊆ 偏高段 [0.9, 2.2]（slot-4 小体量 ≈1.0〔消费带下段 P1/P4〕/
 * slot-0 锚 1.5〔P1 灌丛帧中位承重〕/ slot-5 大体量 ≈2.05〔灌丛典型带下段上探
 * [4][5]——6m 老株域外记档〕——**干数轴 5–7 不进槽差异**〔结构计数类跨槽恒等
 * 取 6 中位——表观丛密度差异由密生/疏密连续参数承载，缺口候选归族门〕）× 冠形
 * 宽端为主（slot-0 1.08 宽端中位 / slot-1 直立窄端 0.88〔Erect 5〕/ slot-2 宽扁
 * 顶 1.22〔Spreading 5——回调 2026-10-05 落物理轴（stemLean 10–26/curve 0.36）：
 * 涌现 w/h 1.35 → ≈1.2 带内宽端；envelopeWidthRatio 对物理冠幅惯性零记档，
 * 详见 slot-2 注〕——**海桐宽冠读向宽端为主** ⊂ 族工程带 [0.74, 1.22]）
 * × 密度端（slot-6/7 疏密——密生身份跨槽稳定）× 偏丛（slot-3 rank 势差）。
 * **结构计数类**（basalStemCount / stems·levels radial·segs / childPlan /
 * clustersL3·L4 / clusterLeavesL3·L4 / stemRank 数组长度）与**叶身份类**（轮盘
 * 卡尺寸 / 长宽比域 / stemMaterial）由差量展开继承**逐位恒等**（皮面数恒等 3180
 * 与 rng 消费次数恒等的结构性保证）；槽差异全部落连续形态参数；**双卡分源位不在
 * 槽 profile**（preset 维——PITTOPORUM_CARD_PRESETS 槽外恒定）。morphSeed 路由
 * 见 assets/asset_shrub_pittosporum.asset（Step 3a 交付）。
 */
export const PITTOPORUM_SHAPE_PROFILES: ShrubShapeProfile[] = [
  PITTOPORUM_SLOT0_PROFILE,
  PITTOPORUM_SLOT1_PROFILE,
  PITTOPORUM_SLOT2_PROFILE,
  PITTOPORUM_SLOT3_PROFILE,
  PITTOPORUM_SLOT4_PROFILE,
  PITTOPORUM_SLOT5_PROFILE,
  PITTOPORUM_SLOT6_PROFILE,
  PITTOPORUM_SLOT7_PROFILE,
];
