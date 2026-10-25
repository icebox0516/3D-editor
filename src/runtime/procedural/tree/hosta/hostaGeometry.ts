/**
 * runtime/procedural/tree/hosta/hostaGeometry —— 玉簪
 * （*Hosta plantaginea* (Lam.) Aschers.，天门冬科 Asparagaceae〔APG——NC State/
 * iNat 分类链〕/ 百合科 Liliaceae〔FRPS/FOC 系统〕口径分置记档消费无影响〔萱草
 * Asphodelaceae 分置先例〕；玉簪属首例，基原异名 *Hemerocallis plantaginea*
 * Lam. 1789 基原在萱草属的跨属史实记档）CPU 几何生成器（T015.4 Step 3a，
 * **地被/草本族第四成员——轻轨常轨第二例（D46：Baseline + herbFamilyHarness
 * 就位消费）+ HerbShapeProfile 转正定稿后纯消费第二例**（23 字段全锚点零缺口
 * ——四谱位承重：宽卵心形叶形谱第四端〔aspect 1.2-2.0 族内首个近等长宽宽叶
 * 端〕+ 高出型葶高域第二数据点〔0.85-1.00×h——葶顶恒为整株包络顶〕+ 茎生叶
 * 回归 caulineLeafCount 2〔vs hem/oph 双零裸葶——谱位回填 iris 1-2 端〕+
 * 纯总状 branchCount 0 零值谱位第二例〔oph 同判〕）+ 白花夜开盛花语言位
 * （观花资产 default 夜开盛花身份卡——herb 族白花首例 + bloomOpenCount 夜开
 * 开/蕾二态人口门 20/40 高比端〔vs hem 6/42 低比端〕）+ 卡序 default 夜开盛花
 * ∥ foliage 纯叶（葶系统全链路由关闭型第四例）**）。方法 = iris/hemerocallis/
 * ophiopogon 方法直接复制（同族第四例零复制豁免面仅本模块头「玉簪差分」节
 * 所列），工具面经 shared/ 层消费（D49 #4 禁逐物种复制）：
 * - cardEmit.emitCardSpatial（卡发射——u 语义按卡种分域：fan 叶/葶系统卡 =
 *   横向 0–1 空间坐标〔uPhase=false〕/ 花卡 = 卡心横向锚 s_c〔uPhase=true，
 *   014.10R 单朵卡心锚定第九资产——朵级真比例 10-13cm〕）+
 *   emitShellCardCentered（Low 丛簇壳卡）；
 * - barkEmit.emitBarkDomainTube（葶管——皮域 v ∈ [6.0, 6.97] 逐管归一弧长
 *   原样消费，四域卡组管域锚灌木皮域同址〔D49 #4 禁改写〕）；
 * - treeGeometryMath（UP/jitter/randUnit/posHash/thinStations）。
 *
 * ── 玉簪差分（vs iris/hemerocallis/ophiopogon——其余全同构复制）──────────
 *  ① **fan 构件 = 柄叶二段 + spiral 螺旋叶序 + 少叶大丛**（裁定 1/5——族内
 *     最大结构差分）：单叶 = 柄段（直立 20-40cm——petioleRatio = Min +
 *     aLeafRand×Span 确定性派生，**零额外 rng**）+ 叶片段（宽卵心形 aspect
 *     1.2-2.0 + 拱曲外弯放射——blade splay 倾角 = spread × 年龄分位〔j/(n−1)
 *     确定性递增 + jitter：螺旋莲座内叶直立/外叶平展的真实序〕）**共构单卡**
 *     （柄叶二段进卡内两域——几何侧不新开构件位；**卡弦 = 柄+叶全长拱垂共构
 *     〔hem「展开×拱垂合成」曲线族 × 全长——大叶折更多的 allometric 折减〕，
 *     段内柄直/叶弯差归 3b 卡内 SDF，分位公式 = hostaPetioleRatioOf(rand)
 *     冻结导出单源**）；叶序 = spiral（叶 j 方位 = fan.az + j×黄金角
 *     2.39996 rad 确定性旋转——vs equitant 二列的叶序实现差异记档，fan
 *     语义广义消费沿承）；卡数 16 = 族内最疏端（4 fan × 4 叶 ⊂ 照片带
 *     10-20 中位）。Step 3a 探针定档 2026-10-25（两轮回调——涌现带：
 *     丛高 0.55-0.76×h ⇒ **绝对丛高 0.33-0.45m ⊂ Spec 叶丛带 30-60cm**
 *     [7]+P3；default w/h 0.819-1.154 ⊂ 族带 [0.53, 1.235] 全槽不越界）。
 *  ② **葶系统 = 高出型 + 茎生叶回归 + 纯总状 + 大型外苞 + 总状位序着花**：
 *     葶高 0.85-1.00×h（葶恒为最高构件——高出型谱位第二数据点；探针实测
 *     max葶/丛顶 = 1.30-1.78：成熟端 1.4-1.8 ⊂ 高出带 1.5-2.5 主带〔P1/P2
 *     照片读向〕，slot-1 幼丛端 1.30 为域端读向记档〔幼丛叶直立性强 + 葶
 *     短端〕）；茎生叶 2（苞片状
 *     小卡 = 基生叶 × caulineLeafScale 0.45 缩减——「常生有 1-3 枚苞片状
 *     叶」属级直句；vs hem/oph 双零裸葶）；branchCount 0（纯总状单轴——
 *     花直接着生葶轴簇生，oph 同判零值第二例）；葶管 radial 5 × segs 5 =
 *     50 tri/管（高葶近景圆度档——从 hem 高葶带起步）；**葶分配 stride 3
 *     互素错位**（族算式 ⌊4/5⌋+1 = 1 在 4 fan 域 mod 4 恒碰撞 ⇒ 步进 3 与
 *     fanCount 4 互素 ⇒ 五葶绑定 [0,3,2,1,0] 最大散布〔5 葶 > 4 fan 一档
 *     复用不可避免——oph mod 回卷碰撞差分同型第二例〕）；**总状葶轴位序
 *     着花**：苞节 racemeNodeCount 4 × flowersPerNode 2 = 8 花位/葶（t ∈
 *     [0.65, 1.00] 位序均布——「总状花序几朵至十几朵」+「花单生或 2-3 朵
 *     簇生」工程位，零 rng）；**外苞卡 = 花位 1:1**（每花 2 苞之外苞
 *     2.5-7cm 近叶尺度绿件族内最大苞片建账——内苞很小亚像素不建模）。
 *  ③ **夜开盛花人口门（开/蕾二态——20/40 高比端）**：40 花位经确定性 hash
 *     （posHash seed × 花位）排序取前 bloomOpenCount 20 位为**开相**、余
 *     20 位为**蕾相**——人口门在卡内容路由层（不消费 rng 流：双卡 × 三档
 *     rng 消费恒等不破；单花持续 1-2 天夜开昼合 ⇒ 同刻开比率高〔夜开傍晚-
 *     夜间多数可读 + 蕾序并存；P1 盛花帧白花多数显读互证〕vs hem 单花一日
 *     6/42 低比端的寿命长高比端对位）。几何侧二态承载 = 卡幅与卡姿：开相
 *     = 全幅卡（HOSTA_FLOWER_CARD_W_MID）+ 花面轴外斜俯角 25-45° below
 *     horizontal（「常平展」[2] + D38 终审 P1 双问外斜下垂 30-70° 并域消费
 *     取斜展-平展域中位 35° ± posHash 散布）；蕾相 = 缩幅 0.55/0.70 + 轴向
 *     UP 混合 0.45（蕾斜展近平展位——vs hem 蕾直立贴葶的反对位：玉簪蕾
 *     斜展-俯垂 P2 读向）。SDF 侧蕾形（管形蕾 vs 长管骤扩钟开）归 3b。
 *  ④ **LOD 三档派生同流（档位只改发射——同 rng 流/轮廓体量连续）**：
 *     High = 全结构（缺省档 462）；Mid = 非花卡奇偶位掩码 + **花卡 40 全量**
 *     （观花资产判例——iris/hem「花卡不掩码」第三例：白花层 = 观花身份
 *     Mid 延续）+ **管拓扑不降**（iris/oph 同判——5 管 × 250 非主导且 Mid
 *     396 贴 400 下界，降管省面 ≪ 近景圆度保持）；Mid default = 396
 *     **结构性越 Mid 下界 400**——少叶构型真实面数需求低（Step 1 裁定 7
 *     预授权：bandPolicy 按卡分 measured-only，实测回填）；Low = per fan
 *     交叉双竖壳卡（族 Low 语言复制）+ **花面壳全量 40**（白花高出层远读
 *     承载沿 iris/hem 观花判例——密蕾串 + 顶位花位保 lowH 档间轮廓连续；
 *     大型绿苞 Low 不烘焙〔绿件归葶区近读——hem 同判〕）+ 管降档 radial 4
 *     × 隔站 2 → 24 tri/管 × 5 = 120（**vs oph Low 全站点的玉簪差分记档**：
 *     5 高葶 0.42-0.68m × 250 管面占 High 462 的 54% 主导——Low 降管省 130
 *     tri 成量级比〔oph 5 短管抽稀仅省 40 的反对位〕且 radial 4 圆度下限
 *     保高葶竖线剪影）——default Low = 16 + 80 + 120 = **216 ⊂ [130, 300]
 *     带内**、与 foliage Low 16 互异（管组人口差——观花资产 Low 双卡几何
 *     互异草本第四例）。
 *
 * ── 双卡分源 rng 消费恒等（hostaShapeProfile 模块头设计①②③④的几何实现，
 *    模块级承诺——「葶系统全链路由关闭型」第四例〔iris/hem/oph 同构〕）──
 *   ① 丛簇骨架（fan 位/fan 内叶位/葶位/苞节位/花位候选）生成全程不读
 *      preset——两卡源逐位同流（同 seed 同骨架；foliage 管组空〔葶系统全链
 *      关闭〕——骨架 rng 流恒等以闭包计数锁）；
 *   ② 葶分配零 rng（scape k → fan[(k×3) % 4]——互素步进错位选取〔差分②〕）
 *      + 花位零 rng 派生（自苞节位位序 + posHash）+ 外苞位-花位 1:1 零 rng
 *      派生（苞片卡自节点位直接建账）+ 开/蕾人口门零 rng（posHash 排序）+
 *      柄叶配比零 rng（aLeafRand 确定性派生——差分①）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管 +
 *      茎生叶卡 + 外苞卡 + 40 花位 → 夜开开/蕾二态长管骤扩钟花卡〔bloom
 *      OpenCount 人口门路由〕）；foliage = **葶系统全链路由关闭**
 *      （scapeClosesAtAlt 型——fan 叶卡 16 恒全〔生长季叶丛为持存结构，
 *      营养株/幼丛/花后态读向；落叶宿根 foliage 卡非全年有效注记〕；葶系统
 *      候选足额生成后不进 buffer——rng 消费恒等不破）；对账不变量：
 *      **default.卡面 106 = foliage.卡面 16 + 葶系统卡面 90（茎生叶 10 +
 *      外苞 40 + 花 40）**——结构性差分账目（双卡几何互异）；preset 维零
 *      profile 字段（HerbShapeProfile schema 封闭）。
 *
 * ── uv 契约（冻结接口 2——四域卡组：阈值 3.0/6.0/7.0 族先例同构；管域锚在
 *    [6.0, 6.97] 灌木皮域同址〔D49 #4 禁复制禁改写〕，四域单调可分：v < 3 ⇔
 *    fan 叶卡 / 3 ≤ v < 6 ⇔ 葶系统卡〔茎生叶 + 外苞〕/ 6 ≤ v < 7 ⇔ 葶管 /
 *    v ≥ 7 ⇔ 花卡〔开/蕾两态共用花卡域——二态承载在卡幅/卡姿非 v 通道，
 *    hem 同判〕；3b 材质按组域门控，深度材质可纯 v 域路由〕──
 *   - fan 叶域 v ∈ [0.0, 2.97]（卡根〔叶柄基〕0.0 → 卡尖 2.97）：u = 卡内
 *     横向 0–1 空间坐标（族级跨族契约）；**卡内柄/叶两段分位 = 弦长线性近似
 *     ——柄段占位 = hostaPetioleRatioOf(aLeafRand)/(1+ratio)（冻结导出单源，
 *     3b SDF 同式消费画柄细条 + 宽卵心形叶片两段）**；
 *   - 葶系统卡域 v ∈ [3.0, 5.95]（茎生叶卡〔苞片状缩减叶〕+ 外苞卡〔近叶
 *     尺度大型绿苞〕双卡种共域——iris 茎生叶+苞片共域同构）：u = 横向 0–1；
 *   - 葶管域 v ∈ [6.0, 6.97]（emitBarkDomainTube 原生）：葶绿归 3b 域色；
 *   - 花卡域 v ∈ [7.0, 9.95]：u = 卡心横向锚 s_c（signed 实数 6 顶点同值 =
 *     aLeafRand 同值双消费——014.10R 单朵卡心锚定第九资产）；
 *   - aLeafRand = 逐卡变奏宿主（fan 叶/葶系统卡 ∈ [0,1) rng——fan 叶卡兼
 *     柄叶配比派生源〔差分①〕；花卡 = signed 锚；管组恒 0）；aBend 卡内
 *     根→尖非降；aSeed = 实例级（Runtime 注入）。
 *
 * ── 拓扑预算（hostaShapeProfile 模块头算术摘要——本模块 + Structure/
 *    Lod 分件快照锁；结构性上限 = 实测值：全结构位无存活过滤）──
 *   fan 叶卡 = fanCount 4 × fanLeafCount 4 = **16**（真比例宽卵心形柄叶
 *    二段卡——fan 即结构，无密度采样无存活映射）；
 *   葶系统 = scapeCount 5 葶 × [葶管 1 + 茎生叶卡 caulineLeafCount 2 + 外苞
 *    卡 8（花位 1:1）+ 花 8（苞节 racemeNodeCount 4 × flowersPerNode 2）]
 *    （branchCount 0——纯总状零侧枝管）= 葶管 5 + 茎生叶卡 10 + 外苞卡 40
 *    + 花 40；
 *   全丛簇账目 = **卡面 106（fan 叶 16 + 茎生叶 10 + 外苞 40 + 花 40）+
 *   管 5**（radial 5 × segs 5 × 2 = 50 tri/管；葶基贴地无底盖记档）；
 *   **High default = 212 + 250 = 462 tri**（⊂ 草本带 High ≤ 2000——花卡
 *   单卡口径：长管骤扩钟二段拆卡上探否决〔结构同卡内两段归 3b SDF，卡面
 *   不拆〕）；
 *   **Mid default = 146 + 250 = 396**（fan 8 掩码 + 茎生叶 5 掩码 + 苞 20
 *   掩码 + 花 40 全量 ×2 + 管 250 不降——**结构性越 Mid 下界 400，
 *   measured-only 记档**〔Step 1 裁定 7 预授权——少叶构型第二型，oph
 *   default Mid 300 同判〕）；
 *   **Low default = 16 + 80 + 120 = 216 ⊂ [130, 300]**（fan 叶壳 4×2×2 +
 *   花面壳 40 全量 ×2 + 管 radial 4 × 隔站 2 = 24/管 × 5）；
 *   foliage = **32 / 16 / 16**（fan 叶卡 only 三档——结构性越 Mid/Low 下界
 *   measured-only 记档〔iris 70/40/20 ∥ hem 126/70/28 ∥ oph 160/80/32
 *   同型第四例〕）。
 *
 * 确定性纪律（家族纪律沿用）：全部 rng 消费为无条件固定次数——**2 全株 +
 *   fanCount 4×3 + 4×4 逐叶 5 + 葶 5×[1 葶高 + 2×segs 5 游走 + 侧枝 0×(3+
 *   2×segs+6) + 茎生叶 2×6 + 外苞 8×6] = 2 + 12 + 80 + 5×71 = 每丛簇
 *   449 次**（slot-0 48 组合真流闭包实测锁——任何条件跳过消费都违约；纯
 *   总状零侧枝循环零迭代零 rng）；葶分配/花位派生/外苞位/开蕾门/俯角/柄叶
 *   配比/壳卡身份全零 rng；档间/preset 间省略发射不省略消费。原点 = 底部
 *   中心（minY 精确 = 0）；每次调用 new 全部 geometry；变体 jitter 不进
 *   build（Runtime 烘焙域）。
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用）；不修改
 *      hostaShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律）；果不
 *      建模（裁定 8 三判据否决第二十例——蒴果 6×1cm + 剪葶惯例）、内苞片
 *      （亚像素）、根状茎（地下）、雄蕊/花柱细节（管内不外露）、弧形脉肋凸
 *      （SDF 载波归 3b 弱表达）、微波状缘（消费距离不可见不进几何）、
 *      quilted 绗缝面（近景弱锚归 3b）、香味维度（记档不建模——gardenia
 *      同判）、当日昼合萎蔫态（单帧夜开盛花态承诺）、品种系谱 + 近缘种紫萼
 *      组（域外记档归族门变体线）——均见 profile 模块头。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { HOSTA_FAN_LEAF_PARAMS, HOSTA_SCAPE_FLOWER_PARAMS, HOSTA_SLOT0_PROFILE } from './hostaShapeProfile';
import type { HostaCardPresetId } from './hostaShapeProfile';
import type { HerbShapeProfile } from '../herb/herbShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, posHash, thinStations } from '../shared/treeGeometryMath';
import { emitBarkDomainTube } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 1：花卡宽米制导出 + 柄叶配比派生 helper（3b 材质消费单源——
//    DAG：单源在本文件、3b import 消费禁双写禁硬编码）──

/** 花卡宽（米，单值）：朵级真比例近 1:1 直绘 + billboard 余量——全幅方卡 =
 *  花被全长主锚中位 0.115（「长10-13厘米」FRPS [1] ＝ "10-13 cm" FOC [3]
 *  志书双源中位）+ 0.02m billboard 余量（iris 0.10+0.02 / hem 0.105+0.02
 *  同构算术）= **0.135**（方卡 0.135 × 0.135：长管骤扩钟全长 ⊂ 卡长向全幅
 *  〔管 0.048-0.060 + 钟段〕+ 钟口展幅 flowerDiameter 0.058 ⊂ 卡宽向半幅；
 *  蕾相卡 = 本值 × 0.55/0.70 缩幅〔夜开人口门差分③〕；3b 横向重建
 *  s = dot(position, normalize(cross(UP, 花面法线)))/本值 的归一分母 import
 *  消费——IRIS/HEMEROCALLIS_FLOWER_CARD_W_MID 同型 DAG） */
const HOSTA_FLOWER_CARD_W = 0.135;

/** 花卡宽米制冻结导出（Step 3a/3b 冻结接口 1——派遣简报冻结名；3b import
 *  对账） */
export const HOSTA_FLOWER_CARD_W_MID = HOSTA_FLOWER_CARD_W;

/**
 * 柄叶配比确定性派生（冻结接口 1b——**零 rng 单源**：柄长/叶片长 =
 * HOSTA_FAN_LEAF_PARAMS.petioleRatioMin + rand × petioleRatioSpan ⊂
 * [1.2, 1.7]，rand = fan 叶卡 aLeafRand〔逐卡变奏宿主的双职能消费——几何
 * 侧卡全长 = 叶片长 × (1 + 本值) 涌现，3b SDF 侧柄/叶两段分位 = 本值/
 * (1+本值) 同式重派〕；导出 helper 供 3b import 消费禁双写——几何与 SDF
 * 分位逐位一致的结构性保证）。
 */
export function hostaPetioleRatioOf(rand: number): number {
  return HOSTA_FAN_LEAF_PARAMS.petioleRatioMin + rand * HOSTA_FAN_LEAF_PARAMS.petioleRatioSpan;
}

// ── 冻结接口 2：四域卡组 v 域分配常量导出（3b 材质按组域门控的单源——
//    域阈值 3.0 / 6.0 / 7.0 族先例同构；管域 [6.0, 6.97] = shared barkEmit
//    皮域原生同址〔D49 #4 禁改写〕）──

/** 四域卡组 v 域分配（fan 叶卡 ∥ 葶系统卡〔茎生叶 + 外苞〕∥ 葶管 ∥ 花卡〔开/蕾共用〕） */
export interface HostaCardVDomains {
  /** fan 叶域 [vBase, vTip]（u = 横向 0–1 空间坐标；**卡内柄/叶两段分位 =
   *  hostaPetioleRatioOf(aLeafRand)/(1+ratio)——3b SDF 同式消费**） */
  fanLeaf: { vBase: number; vTip: number };
  /** 葶系统卡域（茎生叶 + 外苞双卡种共域——iris 同构；u = 横向 0–1 空间坐标） */
  scapeCard: { vBase: number; vTip: number };
  /** 葶管域（emitBarkDomainTube 原生 [6.0, 6.97]——逐管归一弧长） */
  tube: { vBase: number; vTip: number };
  /** 花卡域（开/蕾两态共用〔二态承载在卡幅/卡姿非 v 通道〕；u = 卡心横向锚
   *  s_c——signed 实数 = aLeafRand 同值双消费，014.10R 单朵卡心锚定） */
  flower: { vBase: number; vTip: number };
}

/** 四域卡组 v 域常量（冻结导出——3b 材质域门控单源；全网格 v 单调可分：
 *  v < 3 ⇔ fan 叶 / 3≤v<6 ⇔ 葶系统卡 / 6≤v<7 ⇔ 葶管 / v≥7 ⇔ 花卡） */
export const HOSTA_CARD_V_DOMAINS: HostaCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  flower: { vBase: 7.0, vTip: 9.95 },
};

// ── fan 姿态常量（工程设定——玉簪差分①「柄叶二段 + spiral 叶序 + 少叶
//    大丛」的曲线族实现〔沿 hemerocallis 展开×拱垂合成曲线族、柄叶二段
//    改写〕；结构常数槽间恒等）──

/** spiral 叶序黄金角步进（rad——叶 j 方位 = fan.az + j×本值：4 叶旋转
 *  0°/137.5°/275°/52.5° 全圆散布——FOC 属级 "Leaves basal, spiral" 的
 *  确定性实现，零 rng；vs equitant 二列的叶序实现差异记档〔裁定 1〕） */
const FAN_SPIRAL_STEP = 2.39996;
/** fan 内叶角抖动（±rad——螺旋叶列的自然不齐位；每叶恰 1 次 rng） */
const FAN_LEAF_AZ_JITTER = 0.06;
/** 叶宽轴滚转带（±rad——宽卵心形叶面方位散布收敛带；每叶恰 1 次 rng） */
const FAN_LEAF_ROLL_BAND = 0.3;
/** **叶片段外弯分位下限（×spread——blade splay 倾角 = spread × (本值 +
 *  FAN_SPLAY_FRAC_SPAN×j/(n−1)) + jitter：螺旋莲座年龄分位〔内叶 j=0 直立 →
 *  外叶 j=n−1 平展〕确定性递增——「拱曲外弯放射」P1/P3 双读的位序实现；
 *  分位窄带探针定档 2026-10-25〔宽卵大叶丛的等径 w/h 回路：originR 基盘
 *  散布主导丛宽 + 近直立中强拱叶列——分位宽带则 16 叶丛 bbox 越族带〕） */
const FAN_SPLAY_FRAC_MIN = 0.1;
/** 叶片段外弯分位跨度（×spread——j/(n−1) 年龄递增带宽；Mid 掩码存活叶
 *  水平代表域保位〔mid/high 宽比 ⊂ familyEnvelope 的分位窄带依据〕） */
const FAN_SPLAY_FRAC_SPAN = 0.09;
/** **拱垂段外向分量系数（×fanArch×单叶全长〔柄+叶共构〕——中强拱带外向
 *  侧：柄叶二段共构单卡 ⇒ 拱曲乘全长〔大叶折更多——涌现丛高折减 0.45-
 *  0.65×h ⊂ 叶丛带 30-60cm [7]+P3 的主载体〕；段内柄直/叶弯差归 3b 卡内
 *  SDF；确定性零 rng） */
const FAN_ARCH_OUT_GAIN = 0.07;
/** **拱垂段垂向分量系数（×fanArch×单叶全长——「拱曲外弯」的下弯侧：尖端
 *  段方向垂向分量为负 ⇒ tip.y = cos(splay)·L − 本系数×fanArch×L；vs hem
 *  0.52 同档〔全长基拱垂族〕——探针定档 0.55：涌现丛高 0.55-0.76×h ⇒ 绝对
 *  0.33-0.45m ⊂ Spec 叶丛带 30-60cm 且全槽叶顶 < 葶域下沿 0.85×h〔高出型
 *  「葶恒为最高构件」的结构性保证〕；确定性零 rng） */
const FAN_ARCH_DOWN_GAIN = 0.55;
/** fan 基盘散布的近心密集因子（originR = fanBaseRadius×h×(0.15 + 0.85×rng)
 *  ——根状茎基盘散布；每 fan 恰 1 次 rng） */
const FAN_ORIGIN_NEAR = 0.15;
/** 丛形方位抖动消费系数（clumpAsymmetry × 0.88——沿族先例量级） */
const FAN_AZ_GAIN = 0.88;

// ── 花葶结构常量（工程设定——「花葶从叶丛中央抽出，常生有1-3枚苞片状叶，
//    顶端具总状花序」FRPS 属级 [2] ＝ FOC [4] 的工程侧；茎生叶回归 =
//    profile caulineLeafCount 2〔循环每叶 6 rng——iris 同构〕）──

/** 葶轴自铅垂外倾角（度——自 fan 基点近铅垂抽出、沿 fan 外向微倾的确定性
 *  常量〔零 rng——游走提供有机变化〕；「直立细绿」P1/P2 双读 + Habit Erect
 *  [7] 的直立单轴工程档） */
const SCAPE_LEAN_DEG = 4;
/** 葶轴游走幅度（randUnit × 此值——光滑单轴小幅游走；每段 2 次 rng） */
const SCAPE_WANDER = 0.05;
/** 葶管顶径锥度（基径 → 顶径比例——细圆截面单轴线性收分） */
const SCAPE_TUBE_TAPER = 0.72;
/** 茎生叶姿态常量（苞片状小卡：沿葶轴上伸外张 + 方位抖动 + 滚转——iris
 *  CAULINE_* 同构档） */
const CAULINE_AZ_JITTER = 0.6;
const CAULINE_TILT_MIN_DEG = 24;
const CAULINE_TILT_SPAN_DEG = 26;
/** 绿卡宽轴滚转带（茎生叶/外苞共用——fan 叶带同档散生位） */
const SCAPE_CARD_ROLL_BAND = 0.35;
/** 外苞片尖端外张位移系数（×苞长——大型绿苞上伸外张尖端侧；零 rng） */
const BRACT_TIP_OUT = 0.15;
/** 外苞姿态常量（卵形/披针形大型绿苞：沿宿主轴上伸外张 + 方位抖动 + 滚转） */
const BRACT_AZ_JITTER = 0.7;
const BRACT_TILT_MIN_DEG = 22;
const BRACT_TILT_SPAN_DEG = 28;

// ── 花位派生常量（零 rng——总状葶轴位序 + 近梗花位 + 外斜俯角花面）──

/** 花面轴俯角散布域（度，自水平向下——profile flowerPitchDeg 35 中位 ± 10
 *  ⊂ 并域 20-50 below horizontal〔志书「常平展」+ D38 终审 P1 双问外斜
 *  下垂 30-70° 的消费带中位〕；posHash 确定性散列，零 rng） */
const FLOWER_PITCH_MIN_DEG = 25;
const FLOWER_PITCH_SPAN_DEG = 20;
/** 花位自苞片位派生盐（posHash 分通道——方位微变/俯角） */
const FLOWER_AZ_SALT = 11.3;
const FLOWER_PITCH_SALT = 19.7;

// ── 夜开盛花人口门常量（零 rng——玉簪差分③）──

/** 开/蕾人口门排序盐（posHash 分数通道——40 花位确定性排序取前
 *  bloomOpenCount 20 位为开相〔高比端——单花持续 1-2 天夜开昼合 ⇒ 同刻
 *  开比率高；vs hem 6/42 低比端〕；同 seed 同开相集——不消费 rng 流） */
const BLOOM_GATE_SALT = 7.7;
/** 蕾相卡缩幅（宽比——全幅 HOSTA_FLOWER_CARD_W_MID × 0.55 ≈ 7.4cm 蕾级卡：
 *  未展蕾管径收窄工程档〔蕾长保持档位——长管蕾〕） */
const BUD_W_SCALE = 0.55;
/** 蕾相卡缩幅（长比——长管骤扩钟的蕾 = 管段全长近保持 + 钟段未展 ⇒ 长向
 *  缩幅弱于宽向） */
const BUD_L_SCALE = 0.7;
/** 蕾相卡姿上仰混合系数（花面轴向 UP 混合——蕾斜展近平展位：玉簪蕾斜展-
 *  俯垂 P2 读向 ⇒ 混合弱〔vs hem BUD_UP_MIX 1.2 蕾直立贴葶的反对位〕；
 *  0.35 档 ⇒ 蕾面轴垂向分量恒 < 0〔浅俯角端 25° 混合后仍 ~4° below
 *  horizontal——「蕾斜展-俯垂」全带恒俯的探针校准〕） */
const BUD_UP_MIX = 0.35;

// ── Low 壳卡常量 ──

/** Low fan 壳卡卡高系数（×fan 真包络半径〔自基点最远叶尖〕——emitShell
 *  CardCentered 卡跨 ≈ [−0.04r, +0.96r] ⊃ High 叶顶带〔拱曲外弯丛的 3D
 *  包络半径 ≈ 叶全长〕——不涨出 High bbox〔族先例同律：档间 Y 轮廓连续〕） */
const LOW_SHELL_HALF_GAIN = 1.05;
/** Low fan 壳卡竖向居中锚位（×卡高） */
const LOW_SHELL_CENTER = 0.46;
/** Low fan 壳卡 fan 平面位宽幅系数（×fan 水平外沿 hx——螺旋莲座近径向
 *  对称 ⇒ 双位同 hx 基〔vs oph 平面/正交分置的窄丛差分〕+ 少量余量） */
const LOW_SHELL_PLANE_GAIN = 1.3;
/** Low fan 壳卡正交位宽幅系数（×hx——体量位宽侧吞并径向外沿） */
const LOW_SHELL_CROSS_GAIN = 1.4;
/** Low fan 壳卡正交位宽幅下限（×fan 3D 包络半径——体量壳地板防细棍退化） */
const LOW_SHELL_CROSS_FLOOR = 0.22;

// ── LOD 发射计划（档位只改「发射」——候选生成/rng 消费对全档照常；
//   玉簪差分④：Mid 管不降〔iris/oph 同判〕+ Low 管降档 radial 4×隔站 2
//   〔vs oph Low 全站点的体量差分——5 高葶 250 管面占 High 54% 主导〕+
//   花面壳全量 + 大苞不烘焙）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/fan/叶位/葶系统决策 */
interface HostaLodPlan {
  /** 管径向段（High/Mid = 0 = profile.scape.radial 5 原值直读〔不降——
   *  5 管非主导且 Mid 396 贴 400 下界近景圆度保持优先〕；Low = 4 圆度下限） */
  tubeRadial: number;
  /** 管轴向站点抽取步长（1 = 全发射；Low = 2 隔站抽稀恒保末站） */
  tubeStationStep: number;
  /** 非花卡奇偶位掩码（Mid：j % 2 < 1 + 花卡 40 全量；High/Low false〔Low
   *  走壳卡模式不烘焙簇内卡〕） */
  cardMask: boolean;
  /** Low 壳卡模式：fan 交叉双竖壳 + 花面壳全量 40；簇内卡不烘焙（候选照常
   *  生成） */
  shellCards: boolean;
}

function lodPlanFor(level: ProceduralLevel): HostaLodPlan {
  if (level === 'high') {
    return { tubeRadial: 0, tubeStationStep: 1, cardMask: false, shellCards: false };
  }
  if (level === 'mid') {
    return { tubeRadial: 0, tubeStationStep: 1, cardMask: true, shellCards: false };
  }
  return { tubeRadial: 4, tubeStationStep: 2, cardMask: false, shellCards: true };
}

// ── 中间记录（两段式烘焙：先收集位姿 + rng 值，Y 域权重后烘焙）──

/** 卡位姿记录（fan 叶/茎生叶/外苞/花共用——烘焙阶段按 kind 路由 v 域与
 *  u 语义） */
interface HostaCardPlacement {
  kind: 'fanLeaf' | 'cauline' | 'bract' | 'flower';
  /** 根边中点（fan 叶/茎生叶/外苞 = 卡根；**花 = 卡心**〔居中卡〕） */
  root: THREE.Vector3;
  /** 卡长轴单位向（根 → 尖；花卡 = 面内上向长轴 l） */
  dir: THREE.Vector3;
  /** 卡宽轴单位向（已滚转；花卡 = 右手基水平宽轴 w） */
  side: THREE.Vector3;
  /** 卡面法线 */
  normal: THREE.Vector3;
  /** 卡宽（米——花卡开相 = HOSTA_FLOWER_CARD_W_MID / 蕾相缩幅） */
  width: number;
  /** 卡长（米） */
  length: number;
  /** 逐卡变奏（fan 叶/茎生叶/外苞 ∈ [0,1)；fan 叶兼柄叶配比派生源
   *  〔hostaPetioleRatioOf〕；花卡 = 卡心锚 s_c 同值双消费） */
  rand: number;
  /** 尖端位移向（fan 叶 = 拱垂段〔out·kx − UP·ky 联合〕/ 外苞 = 外张；
   *  花/茎生叶零向量） */
  arch: THREE.Vector3;
  /** 卡序（fan 内叶序 j / 葶内位序——Mid 奇偶位掩码位；花 = 节位×10+k） */
  ordinal: number;
  /** 花卡开相标记（夜开人口门路由——蕾相 false；非花卡 false） */
  open: boolean;
}

/** fan 记录（结构账目 + canopy 收割兼容簇表派生基） */
interface HostaFanRecord {
  /** fan 方位角（rad） */
  az: number;
  origin: THREE.Vector3;
  /** fan 展开角（rad——域抽样涌现值） */
  spread: number;
  /** fan 包络半径（自 fan 基点最远叶尖——拱曲外弯丛的 3D 真包络：canopy
   *  簇表半径 + Low 壳卡半幅的派生基） */
  radius: number;
  /** fan 水平外沿（自 fan 基点最远叶尖的水平距离——螺旋莲座的真实水平
   *  剪影宽；Low 壳卡宽幅基） */
  hx: number;
  /** fan 外向单位向（簇 dir 源） */
  outward: THREE.Vector3;
}

/** 葶记录（结构账目断言面 + 管发射数据位） */
interface HostaScapeRecord {
  /** 所属 fan 索引（互素步进 rank 错位确定性选取——零 rng） */
  fanIndex: number;
  /** 涌现葶高（米） */
  height: number;
  /** 葶管站点/半径序列（发射位——跨档同源） */
  points: THREE.Vector3[];
  radii: number[];
}

/** 生成结果：合并几何（恰 2 组：管 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface HostaGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 管组（组 0）三角数——葶管（branchCount 0 无侧枝管）；default 侧
     *  〔Low = 降档 radial 4×隔站 2〕；foliage 恒 0——葶系统全链关闭、
     *  管组空 count 0 组仍在 D15） */
    tubeTriangles: number;
    /** fan 叶卡账（Low 壳卡归账 fan 域壳卡） */
    fanLeafCards: number;
    /** 茎生叶卡账（苞片状小卡 2/葶——茎生叶回归谱位） */
    caulineLeafCards: number;
    /** 外苞卡账（花位 1:1 大型绿苞——族内最大苞片） */
    bractCards: number;
    /** 花卡账（1 卡 = 1 花位；开/蕾二态合计 40；foliage 恒 0〔结构性
     *  保证〕；Low = 花面壳全量） */
    flowerCards: number;
    /** **开相花卡账（夜开盛花人口门——bloomOpenCount 20 人口实测；foliage
     *  恒 0）** */
    bloomOpenCards: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: HostaCardPresetId;
    /** fan 结构账（方位/基点半径/展开角/包络半径） */
    fans: { azDeg: number; originR: number; spreadDeg: number; radius: number }[];
    /** 葶结构账（fan 绑定/葶高/侧枝数〔恒 0——纯总状〕/花数——花数 = 着花
     *  公式结构计数） */
    scapes: { fanIndex: number; height: number; branches: number; flowers: number }[];
    /** canopy 收割兼容簇表（fan 场扁平形态——BroadleafClusterStatsRecord
     *  同构：canopy proxy harvest 消费面〔registry 行归 3c〕；跨档/跨卡
     *  恒等——fan 场生成不读 preset/档位） */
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
    /** 涌现整株高（米——heightDomain 域涌现值；**同源风动树高锚**：3b 材质
     *  摆幅归一直读本值） */
    totalHeight: number;
  };
}

/**
 * fan 叶/茎生叶/外苞卡位姿构造（iris/hem/oph swordCardOf 同构 + **玉簪柄叶
 * 二段差分**；宽卵心形叶形语言归 3b SDF 域）：根边坐宿主基点、卡轴自铅垂
 * 展开 tiltDeg、方位 az、宽轴滚转 roll；**尖端位移向量（拱垂/外张）折入
 * 卡框**——纯重参数化：顶点位置与「dir·L + arch」逐位相同（弦向 dirChord =
 * 卡根→卡尖实际弦），但卡平面法线 = 实际四边形面（side × 弦向）⇒
 * winding·normal = +1 严格成立（014.10 修复轮右手基惯例）。卡长 = 弦长
 * （真比例弦长口径——叶尖锚定逐位不变；柄叶二段的柄直立+叶外弯共构弦）。
 */
function leafCardOf(
  root: THREE.Vector3,
  az: number,
  tiltDeg: number,
  roll: number,
  width: number,
  length: number,
  rand: number,
  archVec: THREE.Vector3,
  ordinal: number,
  kind: HostaCardPlacement['kind'],
): HostaCardPlacement {
  const h = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const dir = UP.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(h, Math.sin(tilt)).normalize();
  const tipVec = dir.clone().multiplyScalar(length).add(archVec); // 卡根→卡尖弦向量（含拱垂/外张位移）
  const chord = tipVec.length();
  const dirChord = chord > 1e-9 ? tipVec.multiplyScalar(1 / chord) : dir;
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dirChord, roll).normalize();
  const normal = side.clone().cross(dirChord).normalize();
  return { kind, root, dir: dirChord, side, normal, width, length: chord, rand, arch: new THREE.Vector3(0, 0, 0), ordinal, open: false };
}

/**
 * 花位派生（**零 rng 确定性函数**——总状葶轴位序的工程位〔「总状花序……
 * 花单生或 2-3 朵簇生」[1][3] 位序展开零 rng——iris rhipidia / hem 蝶旋聚伞
 * / oph 果位后总状式第四例〕；High 烘焙卡与 Low 花面壳卡同派生源——档间
 * 花位一致）：
 * - 每花 k = 0…n−1 位：花心（= 卡心）= 苞节根 + 外向 hF×(pedicel×(0.8 +
 *   0.4k))（花梗 ca.1cm 域内位序外移——簇生「簇」分离）+ UP×0.006（贴轴
 *   微抬）+ 花面轴 axis×(perianthTube + 0.008)（长管沿轴外伸 ⇒ 卡心 ≈
 *   朵心中位〔管段主锚 0.048-0.060 ≈ 全长一半〕）；
 * - 方位 = 苞节根方位 + 0.8 + k×2.1 + posHash 微变（±0.3 rad——朵位散布
 *   确定性散列，零 rng——族常量同构）；
 * - 花面法线 axis = 外向水平基 × **俯角 25-45° below horizontal**
 *   （flowerPitchDeg 35 中位 ± posHash 散布——「常平展」[2] + D38 终审
 *   P1 双问外斜下垂 30-70° 的并域消费带中位；**vs hem 上仰 8-28° 的反对
 *   位**）；宽轴 w = (axis.z, 0, −axis.x) 右手基水平宽轴、长轴 l = axis×w
 *   （面内上向——v 根→尖语义；winding·normal = +1 同律）；
 * - u = 卡心横向锚 s_c = pos·w/花卡宽（与 aLeafRand 同值双消费——signed，
 *   014.10R 单朵卡心锚定第九资产）；
 * - ordinal = 节位×10 + k（跨葶不碰撞——bractTag 全丛簇唯一）。
 * 开/蕾二态在 build 主流程人口门后统一路由（差分③——本函数只落开相全幅
 * 基准位姿）。
 */
function deriveFlowerPlacements(
  nodeRoot: THREE.Vector3,
  count: number,
  out: HostaCardPlacement[],
  nodeTag: number,
): void {
  const pedicel = HOSTA_SCAPE_FLOWER_PARAMS.pedicelLength;
  const tube = HOSTA_SCAPE_FLOWER_PARAMS.perianthTubeLengthMin;
  const hostAz = Math.atan2(nodeRoot.z, nodeRoot.x);
  for (let k = 0; k < count; k++) {
    const azSeed = posHash(nodeRoot.x, nodeRoot.y, nodeRoot.z, FLOWER_AZ_SALT + nodeTag * 1.7 + k * 0.9);
    const azF = hostAz + 0.8 + k * 2.1 + (azSeed - 0.5) * 0.6;
    const hF = new THREE.Vector3(Math.cos(azF), 0, Math.sin(azF));
    const pitchDeg =
      FLOWER_PITCH_MIN_DEG + posHash(nodeRoot.x, nodeRoot.y, nodeRoot.z, FLOWER_PITCH_SALT + nodeTag * 2.3 + k * 1.1) * FLOWER_PITCH_SPAN_DEG;
    const pitch = THREE.MathUtils.degToRad(pitchDeg);
    const axis = hF.clone().multiplyScalar(Math.cos(pitch)).addScaledVector(UP, -Math.sin(pitch)).normalize();
    const pos = nodeRoot
      .clone()
      .addScaledVector(hF, pedicel * (0.8 + 0.4 * k))
      .addScaledVector(UP, 0.006)
      .addScaledVector(axis, tube + 0.008);
    const w = new THREE.Vector3(axis.z, 0, -axis.x).normalize();
    const l = axis.clone().cross(w).normalize();
    const anchorS = pos.dot(w) / HOSTA_FLOWER_CARD_W_MID;
    out.push({
      kind: 'flower',
      root: pos, // 卡心（居中卡——bakeCard 花卡分支先下移半幅）
      dir: l,
      side: w,
      normal: axis,
      width: HOSTA_FLOWER_CARD_W_MID,
      length: HOSTA_FLOWER_CARD_W_MID,
      rand: anchorS, // u 与 aLeafRand 同值双消费（卡心锚 s_c——signed 实数）
      arch: new THREE.Vector3(0, 0, 0),
      ordinal: nodeTag * 10 + k,
      open: true, // 开相基准——人口门后蕾相位改写（差分③）
    });
  }
}

/**
 * 夜开盛花人口门（玉簪差分③——**零 rng**：40 花位确定性 hash 排序取前
 * bloomOpenCount 20 位为开相、余 20 位为蕾相缩幅卡——单花持续 1-2 天夜开
 * 昼合的 sequential 高重叠株级统计态工程位；同 seed 同开相集 ⇒ 确定性；
 * 不消费 rng 流〔双卡 × 三档 rng 消费恒等不破〕）。蕾相路由 = 卡幅缩
 * 0.55/0.70 + 卡姿向 UP 弱混合（BUD_UP_MIX 0.45——蕾斜展近平展位）+ 卡心
 * 锚随新宽轴重算。
 */
function applyBloomGate(placements: HostaCardPlacement[]): number {
  const flowers: HostaCardPlacement[] = [];
  for (const card of placements) {
    if (card.kind === 'flower') flowers.push(card);
  }
  const scoreOf = (card: HostaCardPlacement): number =>
    posHash(card.root.x, card.root.y, card.root.z, BLOOM_GATE_SALT + card.ordinal * 0.61);
  const ranked = [...flowers].sort((a, b) => scoreOf(b) - scoreOf(a) || a.ordinal - b.ordinal);
  const openSet = new Set(ranked.slice(0, Math.min(HOSTA_SCAPE_FLOWER_PARAMS.bloomOpenCount, ranked.length)));
  let openCount = 0;
  for (const card of flowers) {
    if (openSet.has(card)) {
      card.open = true;
      openCount++;
      continue;
    }
    // 蕾相：缩幅 + 斜展近平展卡姿（卡框重造——winding 基同式保持 +1）
    card.open = false;
    const axisB = card.normal.clone().addScaledVector(UP, BUD_UP_MIX).normalize();
    const wB = new THREE.Vector3(axisB.z, 0, -axisB.x).normalize();
    const lB = axisB.clone().cross(wB).normalize();
    card.normal = axisB;
    card.side = wB;
    card.dir = lB;
    card.width *= BUD_W_SCALE;
    card.length *= BUD_L_SCALE;
    card.rand = card.root.dot(card.side) / card.width; // 卡心锚随蕾幅重算（3b 归一分母一致）
  }
  return openCount;
}

/** 卡烘焙（emitCardSpatial 顶点流——u 语义按卡种分域：fan 叶/茎生叶/外苞 =
 *  横向 0–1 空间坐标〔uPhase=false〕/ 花卡 = 卡心锚 s_c〔uPhase=true，rand
 *  与 u 同值〕）；花卡 root = 卡心 ⇒ 根边先沿长轴下移半幅（居中卡）；hw =
 *  冠内高度权重（aBend 家族公式消费） */
function bakeCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  randArr: number[],
  bend: number[],
  card: HostaCardPlacement,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const half = card.width / 2;
  const rootEdge =
    card.kind === 'flower' ? card.root.clone().addScaledVector(card.dir, -card.length / 2) : card.root;
  const r0 = rootEdge.clone().addScaledVector(card.side, -half);
  const r1 = rootEdge.clone().addScaledVector(card.side, half);
  const t0 = r0.clone().addScaledVector(card.dir, card.length).add(card.arch);
  const t1 = r1.clone().addScaledVector(card.dir, card.length).add(card.arch);
  emitCardSpatial(
    pos, nrm, uv, randArr, bend, r0, r1, t0, t1, card.normal, card.rand,
    card.kind === 'flower', vBase, vTip, hw,
  );
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 +
 * 账目。拓扑：**根状茎丛簇 = fan 发射 → fan 内宽卵心形柄叶二段卡 spiral
 * 莲座排布〔柄直立段 + 叶片外弯段年龄分位——差分①〕→ 葶互素步进错位选取
 * → 葶管/茎生叶/外苞/花位候选全量生成（不读 preset——rng 恒等设计①；纯
 * 总状零侧枝）→ 夜开人口门开/蕾二态路由（零 rng——差分③）→ preset 消费后
 * 映射（default 葶系统全链保留 ∥ foliage 葶系统全链关闭——设计③）→ LOD
 * 发射计划（档位只改发射）→ 两段式卡烘焙（Y 域权重）→ minY 贴地**。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径）；level
 * 缺省 'high'；preset 缺省 'default'（**preset 只进消费后映射，rng 消费
 * 次数与 preset 无关**——hostaShapeProfile 模块头设计①②③④）。
 */
export function buildHostaGeometry(
  rng: () => number,
  profile: HerbShapeProfile = HOSTA_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: HostaCardPresetId = 'default',
): HostaGeometryResult {
  const lod = lodPlanFor(level);
  const isDefault = preset === 'default';
  /** default = 葶系统全链发射；foliage = 全链关闭（候选照常生成——rng 恒等） */
  const emitScapeSystem = isDefault;
  const tubeRadial = lod.tubeRadial > 0 ? lod.tubeRadial : profile.scape.radial;

  const tube: BarkSink = { pos: [], nrm: [], uv: [] };
  const placements: HostaCardPlacement[] = [];
  const fans: HostaFanRecord[] = [];
  const scapes: HostaScapeRecord[] = [];
  const segs = profile.scape.segs;

  // ── 全株形态参数（heightDomain 域 + 基相——各 1 次 rng）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!;
  const phase0 = rng() * Math.PI * 2;

  // ── fan 发射（根状茎丛簇：方位均分 + asymmetry 抖动 + 基盘圆域散布；
  //    少叶大丛 4 fan × 4 叶 spiral 莲座——差分①）──
  for (let i = 0; i < profile.fanCount; i++) {
    const az = phase0 + (i / profile.fanCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * FAN_AZ_GAIN); // 1
    const originR = profile.fanBaseRadius * totalHeight * (FAN_ORIGIN_NEAR + (1 - FAN_ORIGIN_NEAR) * rng()); // 1
    const spreadDeg = profile.fanSpreadMin + rng() * profile.fanSpreadSpan; // 1
    const spread = THREE.MathUtils.degToRad(spreadDeg);
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const outward = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    /** fan 内叶尖集（3D 真包络半径派生——canopy 簇表半径源 + Low 壳卡半幅基；
     *  跨档恒等）；叶片 splay = spread × 年龄分位 + jitter */
    const leafTips: THREE.Vector3[] = [];
    for (let j = 0; j < profile.fanLeafCount; j++) {
      // spiral 叶序：叶 j 方位 = fan.az + j×黄金角（确定性旋转——零 rng 位序）
      const azJ = az + j * FAN_SPIRAL_STEP;
      const hJ = new THREE.Vector3(Math.cos(azJ), 0, Math.sin(azJ));
      // 叶片段 splay 倾角：spread × 年龄分位（内叶直立 → 外叶平展）+ 小抖动
      const ageFrac = profile.fanLeafCount > 1 ? j / (profile.fanLeafCount - 1) : 0;
      const splay =
        spread * (FAN_SPLAY_FRAC_MIN + FAN_SPLAY_FRAC_SPAN * ageFrac) + jitter(rng, FAN_LEAF_AZ_JITTER); // 1
      const width = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight; // 1
      const bladeLen = width * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1
      const roll = (rng() * 2 - 1) * FAN_LEAF_ROLL_BAND; // 1
      const rand = rng(); // 1
      // 柄叶二段：柄长 = bladeLen × hostaPetioleRatioOf(rand)（零 rng——aLeafRand
      // 确定性派生；单叶全长 = 柄 + 叶片共构 = 卡弦长）；叶轴两段 = 面内 splay 段
      // （spread × 年龄分位——近直立中强拱叶列）+ 拱垂段（arch = out·OUT −
      // UP·DOWN 联合位移 × fanArch × 全长〔大叶折更多——柄叶二段共构单卡；
      // 段内柄直/叶弯差归 3b 卡内 SDF〕；零 rng）
      const petioleLen = bladeLen * hostaPetioleRatioOf(rand);
      const totalLeafLen = petioleLen + bladeLen;
      const arch = hJ
        .clone()
        .multiplyScalar(profile.fanArch * FAN_ARCH_OUT_GAIN * totalLeafLen)
        .addScaledVector(UP, -profile.fanArch * FAN_ARCH_DOWN_GAIN * totalLeafLen);
      const tipVec = UP.clone()
        .multiplyScalar(Math.cos(splay) * totalLeafLen)
        .addScaledVector(hJ, Math.sin(splay) * totalLeafLen)
        .add(arch);
      const chord = tipVec.length();
      placements.push(
        leafCardOf(
          origin.clone(), azJ, THREE.MathUtils.radToDeg(Math.atan2(tipVec.clone().setY(0).length(), Math.max(tipVec.y, 1e-9))),
          roll, width, chord, rand, new THREE.Vector3(0, 0, 0), j, 'fanLeaf',
        ),
      );
      leafTips.push(origin.clone().add(tipVec));
    }
    // fan 包络半径 = 自 fan 基点最远叶尖（3D 真包络——拱曲外弯丛的半径 ≈
    // 叶全长；canopy 簇表半径 + Low 壳卡半幅的派生基；跨档恒等）；水平外沿
    // hx = 同叶尖集的水平距离极值（螺旋莲座的真实剪影宽——Low 壳宽幅基）
    let radius = 0.02;
    let hx = 0.01;
    for (const t of leafTips) {
      radius = Math.max(radius, t.distanceTo(origin));
      hx = Math.max(hx, Math.hypot(t.x - origin.x, t.z - origin.z));
    }
    fans.push({ az, origin, spread, radius, hx, outward: outward.clone() });
  }

  // ── 葶系统（scapeCount 支——互素步进错位确定性选取 fan；候选生成不读
  //    preset；茎生叶回归 2/葶 + 纯总状零侧枝 + 总状位序着花——差分②）──
  // **玉簪差分记档（葶分配 stride）**：族算式 stride = ⌊fanCount/scapeCount⌋+1
  // = 1 在 4 fan 域 mod 4 恒碰撞（相邻葶同基点）⇒ 错位步进取 **3**（与
  // fanCount 4 互素 ⇒ 五葶绑定 [0,3,2,1,0] 最大散布——5 葶 > 4 fan 一档
  // 复用不可避免；oph 8 fan 域 mod 回卷碰撞差分同型第二例；rank 错位零
  // rng 语义保持）
  for (let s = 0; s < profile.scape.scapeCount; s++) {
    const fanIndex = (s * 3) % profile.fanCount; // 互素步进错位选取——零 rng
    const fan = fans[fanIndex]!;
    const scapeAz = fan.az;
    const hOut = new THREE.Vector3(Math.cos(scapeAz), 0, Math.sin(scapeAz));
    const scapeHeight = totalHeight * (profile.scape.scapeHeightMin + rng() * profile.scape.scapeHeightSpan); // 1
    const baseR = Math.max(totalHeight * profile.scape.scapeRadiusRatio, 0.0016);
    const topR = baseR * SCAPE_TUBE_TAPER;
    // 葶轴：自 fan 基点近铅垂抽出（外倾 SCAPE_LEAN_DEG 确定性）+ 游走
    const lean = THREE.MathUtils.degToRad(SCAPE_LEAN_DEG);
    let d = hOut.clone().multiplyScalar(Math.sin(lean)).addScaledVector(UP, Math.cos(lean)).normalize();
    const pts: THREE.Vector3[] = [];
    const radii: number[] = [];
    let p = fan.origin.clone();
    for (let i = 0; i <= segs; i++) {
      pts.push(p.clone());
      radii.push(baseR + (topR - baseR) * (i / segs));
      if (i < segs) {
        d.add(randUnit(rng).multiplyScalar(SCAPE_WANDER)).normalize(); // 2/段
        p = p.clone().addScaledVector(d, scapeHeight / segs);
      }
    }
    const pointAt = (t: number): THREE.Vector3 => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
    };

    // ── 侧枝管：**纯总状零侧枝**（branchCount 0 + branchT = []——「总状
    //    花序」三源 [2][4][7]：花直接着生葶轴簇生，无侧枝位；循环零迭代
    //    零 rng〔oph 零值谱位第三例的同构消费侧——hosta 第二例〕〕──

    // ── 茎生叶卡（caulineLeafCount 2 × 基生叶同构缩尺 ×0.45——「常生有
    //    1-3 枚苞片状叶」属级直句 [2][4] 的茎生叶回归谱位；每叶 6 rng——
    //    iris 同构；苞片状无柄段 ⇒ 单段小叶卡〕──
    for (let c = 0; c < profile.scape.caulineLeafCount; c++) {
      const root = pointAt(profile.scape.caulineLeafT[c]!);
      const cw = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight * HOSTA_SCAPE_FLOWER_PARAMS.caulineLeafScale; // 1
      const cl = cw * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1
      const azC = scapeAz + jitter(rng, CAULINE_AZ_JITTER); // 1
      const tiltC = CAULINE_TILT_MIN_DEG + rng() * CAULINE_TILT_SPAN_DEG; // 1
      const rollC = (rng() * 2 - 1) * SCAPE_CARD_ROLL_BAND; // 1
      const randC = rng(); // 1
      placements.push(leafCardOf(root, azC, tiltC, rollC, cw, cl, randC, new THREE.Vector3(0, 0, 0), c, 'cauline'));
    }

    // ── 总状葶轴位序着花（苞节 4 × 每节 2 花簇生 = 8 花位/葶——t ∈
    //    [racemeSegmentTMin, 1.0] 位序均布零 rng；每花 1 外苞卡 1:1 +
    //    花位零 rng 派生——差分②〕──
    const { racemeNodeCount, racemeSegmentTMin, racemeSegmentTSpan, flowersPerNode } = HOSTA_SCAPE_FLOWER_PARAMS;
    for (let m = 0; m < racemeNodeCount; m++) {
      const t = racemeSegmentTMin + ((m + 0.5) / racemeNodeCount) * racemeSegmentTSpan;
      const nodeRoot = pointAt(t);
      for (let k = 0; k < flowersPerNode; k++) {
        // 外苞卡（花位 1:1——每花 2 苞之外苞 2.5-7cm 近叶尺度绿件建账；
        // 内苞很小亚像素不建模；8 苞/葶方位逐位错开 ± 侧）
        const bl = HOSTA_SCAPE_FLOWER_PARAMS.bractLengthMin + rng() * HOSTA_SCAPE_FLOWER_PARAMS.bractLengthSpan; // 1
        const bw = HOSTA_SCAPE_FLOWER_PARAMS.bractWidthMin + rng() * HOSTA_SCAPE_FLOWER_PARAMS.bractWidthSpan; // 1
        const azBr = scapeAz + (m * flowersPerNode + k) * (Math.PI / 2) + jitter(rng, BRACT_AZ_JITTER); // 1
        const tiltBr = BRACT_TILT_MIN_DEG + rng() * BRACT_TILT_SPAN_DEG; // 1
        const rollBr = (rng() * 2 - 1) * SCAPE_CARD_ROLL_BAND; // 1
        const randBr = rng(); // 1
        placements.push(
          leafCardOf(
            nodeRoot, azBr, tiltBr, rollBr, bw, bl, randBr,
            hOut.clone().multiplyScalar(BRACT_TIP_OUT * bl), m * flowersPerNode + k, 'bract',
          ),
        );
        deriveFlowerPlacements(nodeRoot, 1, placements, s * 10 + m * flowersPerNode + k);
      }
    }

    scapes.push({ fanIndex, height: scapeHeight, points: pts, radii });
  }

  // ── 夜开盛花人口门（开/蕾二态路由——零 rng；差分③：40 花位 posHash 排序
  //    取前 bloomOpenCount 20 位开相、余 20 位蕾相缩幅——vs hem 6/42 低比端
  //    的寿命长高比端对位；开相卡账在烘焙段按 card.open 计入
  //    stats.bloomOpenCards）──
  applyBloomGate(placements);

  // ── 管发射（default 侧——foliage 葶系统全链关闭：候选已生成、不发射；
  //    Mid 不降〔iris/oph 同判〕+ Low 降档 radial 4 × 隔站 2〔差分④——5
  //    高葶 250 管面主导的预算现实〕）──
  if (emitScapeSystem) {
    for (const scape of scapes) {
      emitBarkDomainTube(tube, thinStations(scape.points, lod.tubeStationStep), thinStations(scape.radii, lod.tubeStationStep), tubeRadial);
    }
  }

  // ── 卡烘焙名单（消费后映射——preset/档位只改这里的进表位；**foliage 葶
  //    系统全链路由关闭**：茎生叶/外苞/花位候选已足额生成消费 rng，不进
  //    烘焙名单；Low 壳模式簇内卡不烘焙〔花面壳全量 40——白花高出层远读
  //    承载；大苞绿件不烘焙——hem 同判〕〕──
  const dom = HOSTA_CARD_V_DOMAINS;
  const baked: HostaCardPlacement[] = lod.shellCards
    ? placements.filter((c) => c.kind === 'flower') // Low 壳卡模式：簇内卡不烘焙（花面壳全量 40——差分④）
    : placements.filter((c) => (isDefault || c.kind === 'fanLeaf') && (lod.cardMask && c.kind !== 'flower' ? c.ordinal % 2 < 1 : true));

  // ── Y 域（aBend 高度权重派生基——烘焙卡集 Y 域；Low 壳模式并入 fan 域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  for (const card of baked) {
    const y = card.kind === 'flower' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
    crownMinY = Math.min(crownMinY, y);
    crownMaxY = Math.max(crownMaxY, y);
  }
  if (lod.shellCards) {
    for (const fan of fans) {
      crownMinY = Math.min(crownMinY, fan.origin.y);
      crownMaxY = Math.max(crownMaxY, fan.origin.y + fan.radius * LOW_SHELL_HALF_GAIN);
    }
  }
  if (!Number.isFinite(crownMinY)) {
    crownMinY = 0;
    crownMaxY = totalHeight;
  }

  const cardPos: number[] = [];
  const cardNrm: number[] = [];
  const cardUv: number[] = [];
  const cardRand: number[] = [];
  const cardBend: number[] = [];
  let fanLeafCards = 0;
  let caulineLeafCards = 0;
  let bractCards = 0;
  let flowerCards = 0;
  let bloomOpenCards = 0;
  /** 卡中点 Y（aBend 高度权重——花卡 = 卡心 / 叶卡 = 根 + 半长） */
  const midYOf = (card: HostaCardPlacement): number =>
    card.kind === 'flower' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
  const hwOf = (y: number): number =>
    THREE.MathUtils.clamp((y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);

  if (lod.shellCards) {
    // ── Low 丛簇壳卡：per fan 交叉双竖壳（螺旋莲座近径向对称 ⇒ 双位同 hx
    //    基宽幅 + 体量地板；emitShellCardCentered 簇心竖向居中锚定；半幅 =
    //    fan 3D 真包络 × 1.05——拱曲外弯丛的包络半径 ≈ 叶全长 ⇒ 壳跨 ⊃
    //    High 叶顶带〔档间 Y 轮廓连续〕；fan 叶域 v 档间 SDF 同消费；
    //    壳卡零 rng）──
    for (const fan of fans) {
      const half = fan.radius * LOW_SHELL_HALF_GAIN;
      const tangent = new THREE.Vector3(-Math.sin(fan.az), 0, Math.cos(fan.az));
      const shellCenter = fan.origin.clone().addScaledVector(UP, half * LOW_SHELL_CENTER);
      const hw = hwOf(shellCenter.y);
      const planeHalfW = fan.hx * LOW_SHELL_PLANE_GAIN;
      const crossHalfW = Math.max(fan.hx * LOW_SHELL_CROSS_GAIN, half * LOW_SHELL_CROSS_FLOOR);
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, tangent, half, THREE.MathUtils.clamp(planeHalfW / half, 0.08, 0.85),
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 3.3),
        dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, fan.outward, half, THREE.MathUtils.clamp(crossHalfW / half, 0.08, 0.85),
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 4.7),
        dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw,
      );
      fanLeafCards += 2;
    }
    // ── default 花面壳全量（白花身份 Low 保留——观花资产判例草本第三例：
    //    夜开白花高出层远读的唯一承载位；**40 位全量**〔密蕾串 + 顶位花位
    //    保 lowH 档间轮廓连续——hem 同判〕；High 花卡同派生位姿零 rng ⇒
    //    Low 双卡 rng 消费仍逐位恒等）──
    if (isDefault) {
      for (const card of baked) {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.flower.vBase, dom.flower.vTip, hwOf(card.root.y));
        flowerCards++;
        if (card.open) bloomOpenCards++;
      }
    }
  } else {
    for (const card of baked) {
      const hw = hwOf(midYOf(card));
      if (card.kind === 'fanLeaf') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw);
        fanLeafCards++;
      } else if (card.kind === 'cauline') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.scapeCard.vBase, dom.scapeCard.vTip, hw);
        caulineLeafCards++;
      } else if (card.kind === 'bract') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.scapeCard.vBase, dom.scapeCard.vTip, hw);
        bractCards++;
      } else {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.flower.vBase, dom.flower.vTip, hw);
        flowerCards++;
        if (card.open) bloomOpenCards++;
      }
    }
  }

  // ── minY 精确贴地：全株（管+卡）最低点上移至 0 ──
  let minY = Infinity;
  for (let i = 1; i < tube.pos.length; i += 3) minY = Math.min(minY, tube.pos[i]!);
  for (let i = 1; i < cardPos.length; i += 3) minY = Math.min(minY, cardPos[i]!);
  if (minY !== 0 && Number.isFinite(minY)) {
    for (let i = 1; i < tube.pos.length; i += 3) tube.pos[i]! -= minY;
    for (let i = 1; i < cardPos.length; i += 3) cardPos[i]! -= minY;
  }

  // ── 层几何组装（恰 2 组：管 0 / 卡 1——mergeGeometries useGroups；管组
  //    aLeafRand/aBend 恒 0；foliage 管组空〔count 0——组仍在，D15 免组膨胀〕）──
  const mkAttr = (arr: number[]): THREE.BufferAttribute => new THREE.BufferAttribute(new Float32Array(arr), 1);
  const tubeGeo = new THREE.BufferGeometry();
  tubeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(tube.pos), 3));
  tubeGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(tube.nrm), 3));
  tubeGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(tube.uv), 2));
  tubeGeo.setAttribute('aLeafRand', mkAttr(new Array(tube.pos.length / 3).fill(0)));
  tubeGeo.setAttribute('aBend', mkAttr(new Array(tube.pos.length / 3).fill(0)));

  const cardGeo = new THREE.BufferGeometry();
  cardGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cardPos), 3));
  cardGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(cardNrm), 3));
  cardGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(cardUv), 2));
  cardGeo.setAttribute('aLeafRand', mkAttr(cardRand));
  cardGeo.setAttribute('aBend', mkAttr(cardBend));

  const geometry = mergeGeometries([tubeGeo, cardGeo], true);
  tubeGeo.dispose();
  cardGeo.dispose();
  if (!geometry) throw new Error('程序化资产 asset_herb_hosta 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  // ── canopy 收割兼容簇表（fan 场扁平形态——BroadleafClusterStatsRecord 同构；
  //    跨档/跨卡恒等：fan 场生成不读 preset/档位；registry 行归 3c 合并面；
  //    拱曲外弯丛质心中位 0.5〔iris/oph 直立同档——vs hem 拱垂低置 0.45〕）──
  const clusters = fans.map((fan) => ({
    level: 0,
    attachX: fan.origin.x,
    attachY: fan.origin.y,
    attachZ: fan.origin.z,
    cx: fan.origin.x + fan.outward.x * fan.radius * 0.1,
    cy: fan.radius * 0.5,
    cz: fan.origin.z + fan.outward.z * fan.radius * 0.1,
    radius: fan.radius,
    dirX: fan.outward.x,
    dirY: 0,
    dirZ: fan.outward.z,
  }));

  return {
    geometry,
    stats: {
      tubeTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      fanLeafCards,
      caulineLeafCards,
      bractCards,
      flowerCards,
      bloomOpenCards,
      preset,
      fans: fans.map((f) => ({
        azDeg: THREE.MathUtils.radToDeg(f.az),
        originR: Math.hypot(f.origin.x, f.origin.z),
        spreadDeg: THREE.MathUtils.radToDeg(f.spread),
        radius: f.radius,
      })),
      scapes: scapes.map((s) => ({
        fanIndex: s.fanIndex,
        height: s.height,
        branches: 0,
        flowers: HOSTA_SCAPE_FLOWER_PARAMS.racemeNodeCount * HOSTA_SCAPE_FLOWER_PARAMS.flowersPerNode,
      })),
      clusters,
      totalHeight,
    },
  };
}
