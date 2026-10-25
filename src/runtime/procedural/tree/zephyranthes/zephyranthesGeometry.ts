/**
 * runtime/procedural/tree/zephyranthes/zephyranthesGeometry —— 葱兰
 * （葱莲 *Zephyranthes candida* (Lindl.) Herb.，石蒜科 Amaryllidaceae
 * **四源一致**〔FRPS 16(1) = FOC Vol.24 = NC State = iNat APG——项目内新科
 * 首个「志卷即现代科口径」成员，无 Liliaceae 分置注记〕；葱莲属首例——属内
 * 白花狭线叶端）CPU 几何生成器（T015.5 Step 3a，**地被/草本族第五成员
 * ——轻轨常轨第三例（D46：herb Baseline 015.1h + herbFamilyHarness 就位
 * 消费）+ HerbShapeProfile 转正定稿后纯消费第三例**（23 字段全锚点零缺口
 * ——四谱位承重：**单葶单花着生谱族内新端**〔solitary 1 花/葶——iris 1-2 ∥
 * hem 总状 7 ∥ hosta 总状多花 ∥ oph 果序 ∥ zeph 单花端〕+ 近等高-微高出葶高
 * 域〔0.78-1.00×h——iris 近等高带偏上端变体〕+ 裸葶 caulineLeafCount 0 谱位
 * 第三例 + 纯总状 branchCount 0 零值谱位第四例 + 细线形近圆柱叶 aspect
 * 60-100 偏宽端〔oph 100-120 同谱位第二数据点〕+ 体量第二小端 0.15-0.30m
 * 〔与 oph 同带并列〕）+ 白花单生葶顶语言位（观花资产 default 盛花身份卡
 * ——**白花第二例**〔hosta 首例后〕：朵级真比例第十例 + 单朵卡心锚定修
 * 第十资产〔014.10R〕+ 全开式零承诺〔无 bloomOpenCount 二态门——单花持续
 * 2-3 天无开合律，iris 同判〕）+ 褐红总苞卡（族内首个非绿苞片色锚——
 * 佛焰苞状管状鞘顶 2 裂建账）+ 卡序 default 盛花 ∥ foliage 纯叶（葶系统
 * 全链路由关闭型第五例）**）。方法 = iris/hemerocallis/ophiopogon/hosta
 * 方法直接复制（同族第五例零复制豁免面仅本模块头「葱兰差分」节所列），
 * 工具面经 shared/ 层消费（D49 #4 禁逐物种复制）：
 * - cardEmit.emitCardSpatial（卡发射——u 语义按卡种分域：fan 叶/总苞卡 =
 *   横向 0–1 空间坐标〔uPhase=false〕/ 花卡 = 卡心横向锚 s_c〔uPhase=true，
 *   014.10R 单朵卡心锚定第十资产——朵级真比例开幅 4.5cm〕）+
 *   emitShellCardCentered（Low 丛簇壳卡）；
 * - barkEmit.emitBarkDomainTube（葶管——皮域 v ∈ [6.0, 6.97] 逐管归一弧长
 *   原样消费，四域卡组管域锚灌木皮域同址〔D49 #4 禁改写〕）；
 * - treeGeometryMath（UP/jitter/randUnit/posHash——**thinStations 零消费**：
 *   管三档全站点发射〔差分④——band 地板判定制〕）。
 *
 * ── 葱兰差分（vs iris/hemerocallis/ophiopogon/hosta——其余全同构复制）──────
 *  ① **fan 构件 = 细线肉质叶密丛微拱偏强端**（oph 微弯端曲线族直接沿用——
 *     幅度差分由 profile fanArch 域承载〔0.12-0.28 vs oph 0.10-0.25 整体
 *     上移半档，裁定 1 三差分之「略强外弯拱」〕；曲线族增益常量 oph 逐位
 *     同值：OUT 0.14 / DOWN 0.36——尖端段垂向分量微负 ⇒ 近直立上段外弯微拱
 *     〔「直立-外弯拱」NC State Rosulate+upright + P1 直读——P1 部分倒伏端
 *     ⊂ slot-5 疏朗强拱端谱不建专门槽〕）；fanSpread → 叶轴倾角映射增益
 *     0.62 探针定档（oph 同判——密丛窄角扇〔全槽 32-84°〕× 真比例细线叶
 *     〔0.72-1.40×h〕的等径 w/h 回路）；**fan 5 × 叶 5 = 25 卡**（族内卡数
 *     谱 16〔hosta〕< **25〔zeph〕** < 35〔iris〕< 63〔hem〕< 80〔oph〕
 *     密丛中端第五点——鳞茎分生丛密聚读向〔Offsets [8] + 叶数枚簇生 [2]〕，
 *     fanBaseRadius 0.28 密聚端 vs oph 走茎 0.34）。
 *  ② **葶系统 = 近等高单葶单花最简拓扑**：葶高 0.78-1.00×h（近等高-微高出
 *     工程带——Spec Inferred 张力带 0.8-1.5 下沿收敛，裁定 4；含葶包络语义
 *     下葶顶与拱折叶顶共构包络上沿）；**侧枝 0 + 茎生叶 0 + 总苞 1**（葶
 *     拓扑三零值最简——branchT/caulineLeafT 双空零迭代零 rng + 苞 1 族内
 *     最少〔iris 苞 2-3/oph 苞 4/hosta 外苞 8〕）；葶管 radial 4 × segs 3 =
 *     24 tri/管（oph 同档族内最简——Ø 0.8-1.7mm 族内最细管径的圆度下限）；
 *     **葶分配 stride 3 互素错位**（6 葶 > 5 fan 一档复用不可避免〔雨后
 *     多轮重复开花读向 "will bloom after a rainstorm" [8]——hosta 5 葶/4
 *     fan 同型先例〕：步进 3 与 fanCount 5 互素 ⇒ 六葶绑定 [0,3,1,4,2,0]
 *     最大散布——fan 0 承双葶〔葶 0/5〕）。
 *  ③ **葶顶单花位 + 总苞位（零 rng 确定性直挂——着生谱族内最简端）**：
 *     **花位 = 葶顶 1 位 solitary 直接挂**（「花单生于花茎顶端」FRPS [1] ＝
 *     "Flowers solitary, terminal" FOC [3][4] ＝ Inflorescence Solitary
 *     NC State [8] 四方直证——无苞节位序展开需求：花心 = 葶顶 + 葶轴向
 *     延续 × 花梗 1cm [1][3] + 花轴 ×（微管 0.004 + 0.008）；**花面轴 =
 *     直立-微外倾 15°**〔flowerPitchDeg——「直立或略下垂」[2] ＝ erect [4]
 *     直立主向双源 + P2 水平-微俯垂张力带的消费域工程档；vs hosta 35°
 *     平展外斜端〕；开幅即卡宽〔朵级真比例 4.5cm 照片端直配——vs hosta
 *     flowerDiameter 结构推定档〕；**全开式零承诺**〔单花持续 2-3 天无
 *     开合律——无 bloomOpenCount 二态门，全花位恒开 iris 同判；本模块
 *     零分支零路由〕）；**总苞位 = 花下葶顶段 1 位确定性派生**（「下有
 *     带褐红色的佛焰苞状总苞」[1]——总苞根 = 葶顶 − 葶轴向 × 总苞长 ⇒
 *     鞘位包葶顶段；蕾期显著件〔褐红 × 纯白对比〕+ 顶 2 裂归 3b SDF）。
 *  ④ **LOD 三档派生同流（档位只改发射——同 rng 流/轮廓体量连续）**：
 *     High = 全结构（缺省档 218）；Mid = **非花卡奇偶位掩码 + 花卡 6 全量**
 *     （观花资产判例——iris/hem/hosta「花卡不掩码」第三例同构：白花点阵
 *     = 观花身份 Mid 延续）+ **管拓扑不降**（iris 同判「Mid 管不降」——
 *     Mid 198 已结构性越 Mid 下界 400 ⇒ 降管无预算对价仅损近景圆度〔radial
 *     4 = 圆度下限〕）；Mid default = 198 **结构性越 Mid 下界 400**——细卡
 *     构型〔小体量 + 细线叶 + 最简管拓扑 + 单花端最简器官账目〕真实面数
 *     需求低（bandPolicy 按卡分 measured-only 记档——Step 1 裁定 7 预授权
 *     第三型：oph 第一 / hosta 第二后）；Low = per fan 交叉双竖壳卡（族
 *     Low 语言复制）+ **花面壳全量 6**（白花远读承载 iris/hem/hosta 观花
 *     判例——单花端 6 花 × 2 面预算记档；褐红总苞不烘焙〔蕾鞘绿件归葶区
 *     近读——hem/hosta 大苞同判〕）+ **管系统 full 站点发射**（**vs hosta
 *     Low 降档〔radial 4 × 隔站 2 = 96〕的葱兰差分记档——带地板判定制：
 *     隔站抽稀 Low default = 20 + 12 + 96 = **128 < 族带下界 130**（band
 *     违约——省面 48 tri 买不回带越界）+ 6 细管 × 24 最简拓扑剪影连续
 *     〔近等高白花葶竖线 = 远读身份轴；oph 全站点同判第二例〕⇒ full 站点
 *     144〕——default Low = 20 + 12 + 144 = **176 ⊂ [130, 300] 带内**，
 *     与 foliage Low 20 互异（管组人口差 + 花面壳——观花资产 Low 双卡
 *     几何互异草本第五例）。
 *
 * ── 双卡分源 rng 消费恒等（zephyranthesShapeProfile 模块头设计①②③④的
 *    几何实现，模块级承诺——「葶系统全链路由关闭型」第五例〔iris/hem/oph/
 *    hosta 同构〕）──
 *   ① 丛簇骨架（fan 位/fan 内叶位/葶位/总苞位/花位候选）生成全程不读
 *      preset——两卡源逐位同流（同 seed 同骨架；foliage 管组空〔葶系统
 *      全链关闭〕——骨架 rng 流恒等以闭包计数锁）；裸葶 + 纯总状 ⇒ 茎生
 *      叶/侧枝两循环零迭代零 rng（count 0 谱位的消费侧实现）；
 *   ② 葶分配零 rng（scape k → fan[(k×3) % 5]——互素步进错位选取〔差分②〕）
 *      + **花位零 rng**（solitary terminal——每葶顶 1 花位确定性直挂，无
 *      苞节位序展开需求——着花谱族内最简端）+ **总苞位零 rng**（花下葶顶
 *      段 1 位确定性派生——root = 葶顶 − 轴向 × 总苞长；位序自消费 rng
 *      后的总苞长涌现，非独立随机位）+ 花俯仰 15° 常量（工程档不派生）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管 +
 *      褐红总苞卡 + 6 花位 → 白花单生星状碟形卡〔全开式零承诺——无
 *      bloomOpenCount 位，单帧盛花态承诺〕）；foliage = **葶系统全链路由
 *      关闭**（scapeClosesAtAlt 型——fan 叶卡 25 恒全〔半常绿暖地叶丛为
 *      持存结构，营养株/幼丛/非花期叶毯读向——foliage 卡全年有效注记〕；
 *      葶系统候选足额生成后不进 buffer——rng 消费恒等不破；herbFamily
 *      Harness 断言消费〔015.1h——管组空 count 0 组仍在 D15〕）；
 *   ④ 对账不变量：**default.卡面 37 = foliage.卡面 25（fan 叶卡）+ 葶系统
 *      卡面 12（总苞 6 + 花 6）**——结构性差分账目（双卡几何互异；总面
 *      互异型 default 218 ∥ foliage 50）；**开幅态无人口门**（单花持续
 *      2-3 天无开合律——vs hosta 夜开 20/40 与 hem 6/42 二态人口门：葱兰
 *      全花位恒开〔盛花单帧态承诺〕，无 bloomOpenCount 位〔裁定 3〕）；
 *      preset 维零 profile 字段（herb 契约无 preset 寻址路径）= 双卡 rng
 *      恒等的结构性保证（schema 封闭纪律）。
 *
 * ── uv 契约（冻结接口 2——四域卡组：阈值 3.0/6.0/7.0 族先例同构；管域锚在
 *    [6.0, 6.97] 灌木皮域同址〔D49 #4 禁复制禁改写〕，四域单调可分：v < 3 ⇔
 *    fan 叶卡 / 3 ≤ v < 6 ⇔ 葶系统卡〔总苞〕/ 6 ≤ v < 7 ⇔ 葶管 / v ≥ 7 ⇔
 *    花卡〔观花资产的第四域 = 花，iris/hem/hosta 同位〕；3b 材质按组域门控，
 *    深度材质可纯 v 域路由〕──
 *   - fan 叶域 v ∈ [0.0, 2.97]（卡根〔叶基〕0.0 → 卡尖 2.97）：u = 卡内横向
 *     0–1 空间坐标（族级跨族契约；卡内近圆柱截面轮廓/肉质挺直感归 3b SDF
 *     ——terete 截面差分 = SDF 侧差分，裁定 1 三差分②）；
 *   - 葶系统卡域 v ∈ [3.0, 5.95]（**总苞单卡种**——裸葶无茎生叶卡，本域仅
 *     总苞卡〔oph 苞片单卡种同构——族内首个非绿苞片卡：褐红蕾鞘 + 顶 2 裂
 *     形位归 3b 总苞卡域〕）：u = 横向 0–1；
 *   - 葶管域 v ∈ [6.0, 6.97]（emitBarkDomainTube 原生）：葶绿归 3b 域色；
 *   - 花卡域 v ∈ [7.0, 9.95]：u = 卡心横向锚 s_c（signed 实数 6 顶点同值 =
 *     aLeafRand 同值双消费——014.10R 单朵卡心锚定第十资产；白花星状碟形
 *     SDF + 蕾外粉晕色层 + 橙药点层归 3b）；
 *   - aLeafRand = 逐卡变奏宿主（fan 叶/总苞 ∈ [0,1) rng；花卡 = signed 锚；
 *     管组恒 0）；aBend 卡内根→尖非降；aSeed = 实例级（Runtime 注入）。
 *
 * ── 拓扑预算（zephyranthesShapeProfile 模块头算术摘要——本模块 + Structure/
 *    Lod 分件快照锁；结构性上限 = 实测值：全结构位无存活过滤）──
 *   fan 叶卡 = fanCount 5 × fanLeafCount 5 = **25**（真比例细线形近圆柱叶卡
 *   ——fan 即结构，无密度采样无存活映射）；
 *   葶系统 = scapeCount 6 葶 × [葶管 1 + 总苞卡 involucrumCount 1 + 花
 *   flowersPerScape 1]（branchCount 0 + caulineLeafCount 0——葶拓扑三零值
 *   最简：零侧枝零茎生叶苞 1）= 葶管 6 + 总苞卡 6 + 花 6；
 *   全丛簇账目 = **卡面 37（fan 叶 25 + 总苞 6 + 花 6）+ 管 6**；
 *   葶管面公式 = scapeCount 6 × radial 4 × segs 3 × 2 = **144**（=
 *   Step 1 葶面构型预估 96-144 上沿贴齐）；
 *   **High default = 37 × 2 + 144 = 74 + 144 = 218 tri**（⊂ 草本带 High
 *   ≤ 2000——**vs Step 1 预估 300-500 下沿下探**：单花端最简器官账目
 *   〔葶 6 × 2 器官卡〕真实面数需求低的预判印证，oph「vs 预估 600-900
 *   下探至 400」同型记档）；
 *   **Mid default = 27 × 2 + 144 = 54 + 144 = 198**（fan 15 掩码 + 总苞 6
 *   〔ordinal 0 恒存〕+ 花 6 全量 ×2 + 管 144 不降——**结构性越 Mid 下界
 *   400，measured-only 记档**〔Step 1 裁定 7 预授权第三型〕）；
 *   **Low default = 20 + 12 + 144 = 176 ⊂ [130, 300]**（fan 叶壳 5×2×2 +
 *   花面壳 6 全量 ×2 + 管 full 站点 144——褐红总苞不烘焙〔蕾鞘归葶区近读〕）；
 *   foliage = **50 / 30 / 20**（fan 叶卡 only 三档——结构性越 Mid/Low 下界
 *   measured-only 记档〔iris 70/40/20 ∥ hem 126/70/28 ∥ oph 160/80/32 ∥
 *   hosta 32/16/16 同型第五例〕）。
 *
 * 确定性纪律（家族纪律沿用）：全部 rng 消费为无条件固定次数——**2 全株 +
 *   fanCount 5×3 + 5×5 逐叶 5 + 葶 6×[1 葶高 + 2×segs 3 游走 + 侧枝 0×
 *   (3+2×segs+6) + 茎生叶 0×6 + 总苞 1×5] = 2 + 15 + 125 + 6×12 = 每丛簇
 *   214 次**（slot-0 48 组合真流闭包实测锁——任何条件跳过消费都违约；裸葶/
 *   纯总状零值谱位 = 循环零迭代零消费）；葶分配/花位直挂/总苞位派生/花俯仰
 *   角/壳卡身份全零 rng；档间/preset 间省略发射不省略消费。原点 = 底部中心
 *   （minY 精确 = 0）；每次调用 new 全部 geometry；变体 jitter 不进 build
 *   （Runtime 烘焙域）。
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用）；不修改
 *      zephyranthesShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律）；
 *      果不建模（裁定 8 三判据否决第二十一例——蒴果近球形 1.2cm [1][3] 记档
 *      Constraints + 剪花惯例第二例〔"cut the flowers back at the base" [8]〕
 *      ）、鳞茎与颈部（地下不可见双判定——族内地下器官第三例：根状茎/块根/
 *      鳞茎三型集齐记档；丛簇扩展机制以 fanCount + fanBaseRadius 密聚消费
 *      承载）、雄蕊细丝/花柱柱头（内藏亚毫米——药点层归 3b 色层〔anther
 *      Orange 键〕非独立几何件）、近喉小鳞片（亚像素——裁定 3 弱表达位
 *      absence 记档归 3b）、芳香（全源无声弱证记档不建模）、韭莲与属内品种
 *      系谱（粉/黄/重瓣域外记档归族门变体线——iris f. alba 判例链第六例）
 *      ——均见 profile 模块头。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { ZEPHYRANTHES_SCAPE_FLOWER_PARAMS, ZEPHYRANTHES_SLOT0_PROFILE } from './zephyranthesShapeProfile';
import type { ZephyranthesCardPresetId } from './zephyranthesShapeProfile';
import type { HerbShapeProfile } from '../herb/herbShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, posHash } from '../shared/treeGeometryMath';
import { emitBarkDomainTube } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 1：花卡宽米制导出（3b 材质横向归一分母单源——DAG：单源在本
//    文件、3b import 消费禁双写禁硬编码；值 = 开幅主锚 0.045m〔P2 双读开幅
//    4-5cm ⊂ NC State "flowers 1\"-2\" across" 园艺带 2.5-5cm [8] 上段的
//    中值——**开幅即卡宽直绘口径锚**〔朵级真比例第十例：照片承重直配——vs
//    hosta flowerDiameter 结构推定档的差异记档，裁定 3〕〕+ 0.009m billboard
//    余量〔iris 0.10+0.02 / hem 0.105+0.02 / hosta 0.115+0.02 / oph 果
//    0.0075+0.0015 同构算术的 20% 档——星状碟形瓣尖 + fat 补偿余量〕）──

/** 花卡宽（米，单值）：朵级真比例近 1:1 直绘 + billboard 余量——方卡
 *  0.054 × 0.054（开幅 4.5cm ⊂ ±2.7cm 卡半幅；ZEPHYRANTHES_SCAPE_FLOWER_
 *  PARAMS.flowerDiameter 主锚 0.045 + 0.009 = 0.054；3b 横向重建
 *  s = dot(position, normalize(cross(UP, 花面法线)))/本值 的归一分母 import
 *  消费——iris/hem/hosta FLOWER_CARD_W_MID 同型 DAG） */
const ZEPHYRANTHES_FLOWER_CARD_W = 0.054;

/** 花卡宽米制冻结导出（Step 3a/3b 冻结接口 1——派遣简报冻结名；3b import
 *  对账 + re-export 消费，测试锁两侧） */
export const ZEPHYRANTHES_FLOWER_CARD_W_MID = ZEPHYRANTHES_FLOWER_CARD_W;

// ── 冻结接口 2：四域卡组 v 域分配常量导出（3b 材质按组域门控的单源——
//    域阈值 3.0 / 6.0 / 7.0 族先例同构；管域 [6.0, 6.97] = shared barkEmit
//    皮域原生同址〔D49 #4 禁改写〕；第四域 = 花卡域〔iris/hem/hosta 花卡
//    域同位——观花资产差分记档〕）──

/** 四域卡组 v 域分配（fan 叶卡 ∥ 葶系统卡〔总苞〕∥ 葶管 ∥ 花卡） */
export interface ZephyranthesCardVDomains {
  /** fan 叶域 [vBase, vTip]（u = 横向 0–1 空间坐标——卡内近圆柱截面/肉质
   *  挺直感归 3b SDF〔terete 截面差分 = SDF 侧差分〕） */
  fanLeaf: { vBase: number; vTip: number };
  /** 葶系统卡域（**总苞单卡种**——裸葶无茎生叶；族内首个非绿苞片卡：褐红
   *  蕾鞘 + 顶 2 裂形位归 3b；u = 横向 0–1 空间坐标） */
  scapeCard: { vBase: number; vTip: number };
  /** 葶管域（emitBarkDomainTube 原生 [6.0, 6.97]——逐管归一弧长） */
  tube: { vBase: number; vTip: number };
  /** 花卡域（u = 卡心横向锚 s_c——signed 实数 = aLeafRand 同值双消费，
   *  014.10R 单朵卡心锚定第十资产；白花星状碟形 + 蕾外粉晕 + 橙药点层
   *  归 3b 色层） */
  flower: { vBase: number; vTip: number };
}

/** 四域卡组 v 域常量（冻结导出——3b 材质域门控单源；全网格 v 单调可分：
 *  v < 3 ⇔ fan 叶 / 3≤v<6 ⇔ 葶系统卡 / 6≤v<7 ⇔ 葶管 / v≥7 ⇔ 花卡） */
export const ZEPHYRANTHES_CARD_V_DOMAINS: ZephyranthesCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  flower: { vBase: 7.0, vTip: 9.95 },
};

// ── fan 姿态常量（工程设定——葱兰差分①「细线肉质叶密丛微拱偏强端」的曲线族
//    实现〔沿 ophiopogon 微弯端曲线族、增益常量逐位同值——幅度差分由 profile
//    fanArch 域 0.12-0.28 承载（vs oph 0.10-0.25 整体上移半档，裁定 1）〕；
//    结构常数槽间恒等）──

/** fan 内叶角抖动（±rad——鳞茎分生叶簇的自然不齐位；每叶恰 1 次 rng） */
const FAN_LEAF_AZ_JITTER = 0.06;
/** 叶宽轴滚转带（±rad——近圆柱截面叶面方位散布收敛带；每叶恰 1 次 rng） */
const FAN_LEAF_ROLL_BAND = 0.3;
/** **fanSpread → 叶轴倾角映射增益（工程定档——葱兰 0.62 沿 oph 同判取档
 *  〔密丛窄角扇〔全槽 32-84°〕× 真比例细线叶〔0.72-1.40×h〕的等径 w/h
 *  回路：窄扇的角域小，外伸角直取近全值——Step 3a 探针核涌现带〕）；
 *  回调归本常数不归 profile 域（fanSpread 绝对值本为工程定档 Unknown 类
 *  ——iris/oph 同判） */
const FAN_SPREAD_TILT_GAIN = 0.62;
/** 拱垂段外向分量系数（×fanArch×叶长——oph 微弯端曲线族逐位同值：外弯拱
 *  偏强端幅度由 profile fanArch 域上移承载；确定性零 rng） */
const FAN_ARCH_OUT_GAIN = 0.14;
/** 拱垂段垂向分量系数（×fanArch×叶长——「直立-外弯拱」的下弯侧：尖端段
 *  方向垂向分量微负 ⇒ tip.y = cosθ·L − 0.36×fanArch×L（fanArch 0.12-0.28
 *  ⇒ 折减 4-10%×叶长——近直立上段外弯微拱；叶顶与葶顶共构包络上沿的
 *  近等高带结构性保证）；确定性零 rng） */
const FAN_ARCH_DOWN_GAIN = 0.36;
/** fan 基盘散布的近心密集因子（originR = fanBaseRadius×h×(0.15 + 0.85×rng)
 *  ——**鳞茎分生密聚端**：侧球紧贴母球分生成丛〔Offsets [8]〕；每 fan 恰
 *  1 次 rng） */
const FAN_ORIGIN_NEAR = 0.15;
/** 丛形方位抖动消费系数（clumpAsymmetry × 0.88——沿族先例量级） */
const FAN_AZ_GAIN = 0.88;

// ── 花葶结构常量（工程设定——近等高单葶单花最简拓扑的工程侧；裸葶 =
//    profile caulineLeafCount 0 + 纯总状 = branchCount 0〔两循环零迭代零
//    rng——零值谱位第三/第四例的消费侧实现〕）──

/** 葶轴自铅垂外倾角（度——自 fan 基点近铅垂抽出、沿 fan 外向微倾的确定性
 *  常量〔零 rng——游走提供有机变化〕；「纤细直立」[1][8]+P1/P3 的直立
 *  单轴工程档） */
const SCAPE_LEAN_DEG = 4;
/** 葶轴游走幅度（randUnit × 此值——光滑单轴小幅游走；每段 2 次 rng） */
const SCAPE_WANDER = 0.05;
/** 葶管顶径锥度（基径 → 顶径比例——细圆截面单轴线性收分） */
const SCAPE_TUBE_TAPER = 0.72;

// ── 总苞姿态常量（佛焰苞状管状鞘——蕾期显著件：褐红 × 纯白对比；近贴葶轴
//    上段直伸微外张 + 方位抖动 + 滚转；顶 2 裂归 3b SDF 形位）──

/** 总苞方位抖动（±rad——鞘位贴轴的自然微转；每苞恰 1 次 rng） */
const INVOLUCRUM_AZ_JITTER = 0.5;
/** 总苞倾角域下限（度——管状鞘近贴葶轴直伸〔「basally tubular」[4〕的
 *    微外张下限；零 rng 位序域 + 1 次 rng 抽样） */
const INVOLUCRUM_TILT_MIN_DEG = 6;
/** 总苞倾角域跨度（度——6-18° 微外张带〔蕾鞘抱葶顶的直立读向——vs oph
 *    苞片 22-50° 上伸外张的散生位差分：总苞 = 鞘非叶〕） */
const INVOLUCRUM_TILT_SPAN_DEG = 12;
/** 总苞卡宽轴滚转带（±rad——细窄卡面方位散布收敛带） */
const INVOLUCRUM_ROLL_BAND = 0.3;
/** 总苞尖端外张位移系数（×总苞长——鞘顶 2 裂微外张尖端侧；零 rng） */
const INVOLUCRUM_TIP_OUT = 0.12;

// ── 花位常量（零 rng——葶顶 solitary 直挂 + 花梗 1cm + 直立-微外倾 15°）──

/** 花心自葶顶的轴向外抬补充（米——花被微管 0.004 + 朵心居中余量 0.008：
 *  卡心 ≈ 朵心中位〔星状碟形浅碟面的几何中心〕；零 rng 确定性） */
const FLOWER_CENTER_LIFT = 0.008;

// ── Low 壳卡常量 ──

/** Low fan 壳卡卡高系数（×fan 真包络半径〔自基点最远叶尖〕——emitShell
 *  CardCentered 卡高 = half ⇒ 卡跨 ≈ [−0.05r, +0.96r] ≈ High 叶顶带〔微弯
 *  近直立丛的 3D 包络半径 ≈ 叶长 ≈ 丛高〕——不涨出 High bbox〔族先例
 *  同律：档间 Y 轮廓连续〕） */
const LOW_SHELL_HALF_GAIN = 1.05;
/** Low fan 壳卡竖向居中锚位（×卡高） */
const LOW_SHELL_CENTER = 0.46;
/** Low fan 壳卡 fan 平面位宽幅系数（×fan 水平外沿 hx——oph 差分④同判：
 *  宽基 = fan 真实水平外沿非 3D 包络半径的固定比例——近直立窄扇〔aspect
 *  60-100 细线叶〕的水平剪影 ≪ 3D 半径，固定比例壳在窄丛槽涨出 High 宽
 *  2×+〔oph 探针实测先例〕；hx 基壳 = 扇形竖剪影的真宽度 ± 少量余量〕 */
const LOW_SHELL_PLANE_GAIN = 1.4;
/** Low fan 壳卡正交位宽幅下限（×fan 3D 包络半径——正交位体量壳的窄丛
 *  地板：全 hx 基则正交壳退化成细棍；下限保体量读向） */
const LOW_SHELL_CROSS_FLOOR = 0.2;
/** Low fan 壳卡正交位宽幅系数（×hx——正交位宽轴 = fan 外向 ⇒ 承径向外沿
 *  〔plane 位宽轴 = 切向〕：吞并本 fan 叶外伸代表域 ⇒ 低档不窄于 High 宽
 *  〔档间轮廓连续〕） */
const LOW_SHELL_CROSS_GAIN = 1.25;

// ── LOD 发射计划（档位只改「发射」——候选生成/rng 消费对全档照常；
//   葱兰差分④：Mid 管不降〔iris 同判〕+ Low 管 full 站点〔band 地板判定
//   制——隔站抽稀 128 < 族带下界 130 + 最简拓扑剪影连续双否决〕+ 花面壳
//   全量 6 + 褐红总苞不烘焙）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/fan/叶位/葶系统决策 */
interface ZephyranthesLodPlan {
  /** 非花卡奇偶位掩码（Mid：j % 2 < 1 + 花卡 6 全量〔观花资产判例——
   *  iris/hem/hosta「花卡不掩码」第三例同构〕；High/Low false〔Low 走壳卡
   *  模式不烘焙簇内卡〕；总苞 ordinal = 葶序×10 恒偶位 ⇒ Mid 总苞 6 全量
   *  〔蕾鞘细窄件无掩码收益〕） */
  cardMask: boolean;
  /** Low 壳卡模式：fan 交叉双竖壳 + 花面壳全量 6；簇内卡不烘焙（候选照常
   *  生成）——**褐红总苞不烘焙**（蕾鞘绿件归葶区近读——hem/hosta 大苞
   *  同判） */
  shellCards: boolean;
}

function lodPlanFor(level: ProceduralLevel): ZephyranthesLodPlan {
  if (level === 'high') {
    return { cardMask: false, shellCards: false };
  }
  if (level === 'mid') {
    return { cardMask: true, shellCards: false };
  }
  return { cardMask: false, shellCards: true };
}

// ── 中间记录（两段式烘焙：先收集位姿 + rng 值，Y 域权重后烘焙）──

/** 卡位姿记录（fan 叶/总苞/花共用——烘焙阶段按 kind 路由 v 域与 u 语义；
 *  裸葶无茎生叶卡位〔caulineLeafCount 0 谱位〕） */
interface ZephyranthesCardPlacement {
  kind: 'fanLeaf' | 'involucrum' | 'flower';
  /** 根边中点（fan 叶/总苞 = 卡根；**花 = 卡心**〔居中卡〕） */
  root: THREE.Vector3;
  /** 卡长轴单位向（根 → 尖；花卡 = 面内上向长轴 l） */
  dir: THREE.Vector3;
  /** 卡宽轴单位向（已滚转；花卡 = 右手基水平宽轴 w） */
  side: THREE.Vector3;
  /** 卡面法线 */
  normal: THREE.Vector3;
  /** 卡宽（米——花卡 = ZEPHYRANTHES_FLOWER_CARD_W_MID） */
  width: number;
  /** 卡长（米） */
  length: number;
  /** 逐卡变奏（fan 叶/总苞 ∈ [0,1) rng；花卡 = 卡心锚 s_c 同值双消费） */
  rand: number;
  /** 尖端位移向（fan 叶 = 拱垂段〔out·kx − UP·ky 联合〕/ 总苞 = 鞘顶外张；
   *  花卡零向量） */
  arch: THREE.Vector3;
  /** 卡序（fan 内叶序 j / 葶内位序——Mid 奇偶位掩码位；总苞 = 葶序×10+苞位 /
   *  花 = 葶序×10+花位——同葶跨卡种十位共享〔测试按 scape 配对面〕） */
  ordinal: number;
}

/** fan 记录（结构账目 + canopy 收割兼容簇表派生基） */
interface ZephyranthesFanRecord {
  /** fan 方位角（rad） */
  az: number;
  origin: THREE.Vector3;
  /** fan 展开角（rad——域抽样涌现值） */
  spread: number;
  /** fan 包络半径（自 fan 基点最远叶尖——微弯近直立丛的真包络：canopy 簇表
   *  半径 + Low 壳卡半幅的派生基） */
  radius: number;
  /** fan 水平外沿（自 fan 基点最远叶尖的水平距离——近直立窄扇的真实水平
   *  剪影宽；Low 壳卡宽幅基〔oph 差分④同判：宽基 = hx 非 3D 半径〕） */
  hx: number;
  /** fan 外向单位向（簇 dir 源） */
  outward: THREE.Vector3;
}

/** 葶记录（结构账目断言面 + 管发射数据位） */
interface ZephyranthesScapeRecord {
  /** 所属 fan 索引（互素步进 rank 错位确定性选取——零 rng） */
  fanIndex: number;
  /** 涌现葶高（米） */
  height: number;
  /** 葶管站点/半径序列（发射位——跨档同源） */
  points: THREE.Vector3[];
  radii: number[];
}

/** 生成结果：合并几何（恰 2 组：管 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface ZephyranthesGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 管组（组 0）三角数——葶管（branchCount 0 无侧枝管）；三档恒 144
     *  〔Mid 不降 + Low full 站点——band 地板判定制〕；foliage 恒 0——
     *  葶系统全链关闭、管组空 count 0 组仍在 D15） */
    tubeTriangles: number;
    /** fan 叶卡账（Low 壳卡归账 fan 域壳卡） */
    fanLeafCards: number;
    /** 茎生叶卡账（**裸葶恒 0**——caulineLeafCount 0 谱位的账目面） */
    caulineLeafCards: number;
    /** 总苞卡账（佛焰苞状蕾鞘 1/葶——族内最少苞片账目；foliage 恒 0
     *  〔结构性保证〕；Low 恒 0〔蕾鞘归葶区近读不烘焙〕） */
    involucrumCards: number;
    /** 花卡账（1 卡 = 1 花位 solitary；全花位恒开〔盛花单帧态——无人口
     *  门〕；foliage 恒 0；Low = 花面壳全量 6） */
    flowerCards: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: ZephyranthesCardPresetId;
    /** fan 结构账（方位/基点半径/展开角/包络半径） */
    fans: { azDeg: number; originR: number; spreadDeg: number; radius: number }[];
    /** 葶结构账（fan 绑定/葶高/侧枝数〔恒 0——纯总状〕/花数——花数 = 着花
     *  公式结构计数 solitary 1） */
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
 * fan 叶/总苞卡位姿构造（oph swordCardOf 同构——微弯拱垂/鞘顶外张差分①③；
 * 细线形近圆柱叶形语言归 3b SDF 域）：根边坐宿主基点、卡轴自铅垂展开
 * tiltDeg（fan 叶 = fan 平面内叶角）、方位 az、宽轴滚转 roll；**尖端位移向量
 * （微弯拱垂/外张）折入卡框**——纯重参数化：顶点位置与「dir·L + arch」逐位
 * 相同（弦向 dirChord = 卡根→卡尖实际弦），但卡平面法线 = 实际四边形面
 * （side × 弦向）⇒ winding·normal = +1 严格成立（014.10 修复轮右手基惯例）
 * + 法线属性与渲染面一致（族先例同律）。卡长 = 弦长（真比例弦长口径——
 * 叶尖锚定逐位不变；弧拱鼓出弦外的叶身弯曲归 3b SDF 域内画弯）。
 */
function swordCardOf(
  root: THREE.Vector3,
  az: number,
  tiltDeg: number,
  roll: number,
  width: number,
  length: number,
  rand: number,
  archVec: THREE.Vector3,
  ordinal: number,
  kind: ZephyranthesCardPlacement['kind'],
): ZephyranthesCardPlacement {
  const h = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const dir = UP.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(h, Math.sin(tilt)).normalize();
  const tipVec = dir.clone().multiplyScalar(length).add(archVec); // 卡根→卡尖弦向量（含微弯拱垂/鞘顶外张位移）
  const chord = tipVec.length();
  const dirChord = chord > 1e-9 ? tipVec.multiplyScalar(1 / chord) : dir;
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dirChord, roll).normalize();
  const normal = side.clone().cross(dirChord).normalize();
  return { kind, root, dir: dirChord, side, normal, width, length: chord, rand, arch: new THREE.Vector3(0, 0, 0), ordinal };
}

/**
 * 葶顶单花位派生（**零 rng 确定性函数**——solitary terminal 的工程位〔「花
 * 单生于花茎顶端」[1][3][4][8] 四方直证——着花谱族内最简端：无苞节位序
 * 展开，葶顶直挂〕；High 烘焙卡与 Low 花面壳卡同派生源——档间花位一致）：
 * - 花心（= 卡心）= 葶顶 + 葶顶轴向 dTop × pedicel 0.010〔「花梗长约1厘米」
 *   [1][3] 双源——短梗近葶顶贴生〕+ 花面轴 axis ×（perianthTube 0.004 +
 *   FLOWER_CENTER_LIFT 0.008）〔卡心 ≈ 朵心中位〕；
 * - **花面轴 axis = 直立-微外倾 15°**（profile flowerPitchDeg 常量——
 *   「直立或略下垂」[2] ＝ erect [4] 直立主向双源 + P2 水平-微俯垂张力的
 *   消费域工程档，零 rng 不派生；vs hosta 35° 平展外斜端的花朝向谱位差分）
 *   = hOut × sin15° + UP × cos15°；宽轴 w = (axis.z, 0, −axis.x) 右手基
 *   水平宽轴、长轴 l = axis×w（面内上向——v 根→尖语义；winding·normal
 *   = +1 同律）；
 * - u = 卡心横向锚 s_c = pos·w/花卡宽（与 aLeafRand 同值双消费——signed，
 *   014.10R 单朵卡心锚定第十资产）；
 * - ordinal = 葶序×10（跨葶不碰撞）。
 * **开幅态无人口门**：全花位恒开（单花持续 2-3 天无开合律——vs hosta 夜开
 * 20/40 与 hem 6/42 二态门；本函数零分支零路由——盛花单帧态承诺的几何侧）。
 */
function deriveTerminalFlower(
  scapeTop: THREE.Vector3,
  dTop: THREE.Vector3,
  hOut: THREE.Vector3,
  out: ZephyranthesCardPlacement[],
  scapeTag: number,
): void {
  const pitch = THREE.MathUtils.degToRad(ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.flowerPitchDeg);
  const axis = hOut.clone().multiplyScalar(Math.sin(pitch)).addScaledVector(UP, Math.cos(pitch)).normalize();
  const pos = scapeTop
    .clone()
    .addScaledVector(dTop, ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.pedicelLength)
    .addScaledVector(axis, ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.perianthTubeLength + FLOWER_CENTER_LIFT);
  const w = new THREE.Vector3(axis.z, 0, -axis.x).normalize();
  const l = axis.clone().cross(w).normalize();
  const anchorS = pos.dot(w) / ZEPHYRANTHES_FLOWER_CARD_W_MID;
  out.push({
    kind: 'flower',
    root: pos, // 卡心（居中卡——bakeCard 花卡分支先下移半幅）
    dir: l,
    side: w,
    normal: axis,
    width: ZEPHYRANTHES_FLOWER_CARD_W_MID,
    length: ZEPHYRANTHES_FLOWER_CARD_W_MID,
    rand: anchorS, // u 与 aLeafRand 同值双消费（卡心锚 s_c——signed 实数）
    arch: new THREE.Vector3(0, 0, 0),
    ordinal: scapeTag * 10,
  });
}

/** 卡烘焙（emitCardSpatial 顶点流——u 语义按卡种分域：fan 叶/总苞 = 横向
 *  0–1 空间坐标〔uPhase=false〕/ 花卡 = 卡心锚 s_c〔uPhase=true，rand 与 u
 *  同值〕）；花卡 root = 卡心 ⇒ 根边先沿长轴下移半幅（居中卡）；hw = 冠内
 *  高度权重（aBend 家族公式消费） */
function bakeCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  randArr: number[],
  bend: number[],
  card: ZephyranthesCardPlacement,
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
 * 账目。拓扑：**鳞茎分生丛簇 = fan 发射 → fan 内细线形叶卡窄角扇形排布〔微弯
 * 拱垂映射——差分①〕→ 葶互素步进错位选取 → 葶管/总苞/花位候选全量生成
 * （不读 preset——rng 恒等设计①；裸葶零茎生叶 + 纯总状零侧枝：两循环零迭代
 * 零 rng）→ preset 消费后映射（default 葶系统全链保留 ∥ foliage 葶系统全链
 * 关闭——设计③）→ LOD 发射计划（档位只改发射）→ 两段式卡烘焙（Y 域权重）
 * → minY 贴地**。profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷
 * 路径）；level 缺省 'high'；preset 缺省 'default'（**preset 只进消费后
 * 映射，rng 消费次数与 preset 无关**——zephyranthesShapeProfile 模块头
 * 设计①②③④）。
 */
export function buildZephyranthesGeometry(
  rng: () => number,
  profile: HerbShapeProfile = ZEPHYRANTHES_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: ZephyranthesCardPresetId = 'default',
): ZephyranthesGeometryResult {
  const lod = lodPlanFor(level);
  const isDefault = preset === 'default';
  /** default = 葶系统全链发射；foliage = 全链关闭（候选照常生成——rng 恒等） */
  const emitScapeSystem = isDefault;
  const tubeRadial = profile.scape.radial;

  const tube: BarkSink = { pos: [], nrm: [], uv: [] };
  const placements: ZephyranthesCardPlacement[] = [];
  const fans: ZephyranthesFanRecord[] = [];
  const scapes: ZephyranthesScapeRecord[] = [];
  const segs = profile.scape.segs;

  // ── 全株形态参数（heightDomain 域 + 基相——各 1 次 rng）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!;
  const phase0 = rng() * Math.PI * 2;

  // ── fan 发射（鳞茎分生密丛：方位均分 + asymmetry 抖动 + 基盘圆域近心散布）──
  for (let i = 0; i < profile.fanCount; i++) {
    const az = phase0 + (i / profile.fanCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * FAN_AZ_GAIN); // 1
    const originR = profile.fanBaseRadius * totalHeight * (FAN_ORIGIN_NEAR + (1 - FAN_ORIGIN_NEAR) * rng()); // 1
    const spreadDeg = profile.fanSpreadMin + rng() * profile.fanSpreadSpan; // 1
    const spread = THREE.MathUtils.degToRad(spreadDeg);
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const outward = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    /** fan 内叶尖集（3D 真包络半径派生——canopy 簇表半径源 + Low 壳卡半幅基；
     *  跨档恒等）；叶轴倾角 = fan 平面内角位 × FAN_SPREAD_TILT_GAIN */
    const leafTips: THREE.Vector3[] = [];
    for (let j = 0; j < profile.fanLeafCount; j++) {
      // fan 平面内叶角：总展开角内均布 + 小抖动（鳞茎分生叶簇的叶位序）
      const leafAz = -spread / 2 + ((j + 0.5) / profile.fanLeafCount) * spread + jitter(rng, FAN_LEAF_AZ_JITTER); // 1
      const width = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight; // 1
      const length = width * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1
      const roll = (rng() * 2 - 1) * FAN_LEAF_ROLL_BAND; // 1
      const rand = rng(); // 1
      // 叶轴倾角（面内展开段——密丛窄角扇的等径外伸侧）+ 微弯拱垂段（oph
      // 曲线族增益逐位同值——幅度差分由 profile fanArch 域 0.12-0.28 上移
      // 承载；外向 + 垂向联合位移——尖端段方向垂向分量微负 ⇒ 近直立上段
      // 外弯微拱；零 rng）
      const tilt = leafAz * FAN_SPREAD_TILT_GAIN;
      const arch = outward
        .clone()
        .multiplyScalar(profile.fanArch * FAN_ARCH_OUT_GAIN * length)
        .addScaledVector(UP, -profile.fanArch * FAN_ARCH_DOWN_GAIN * length);
      placements.push(swordCardOf(origin.clone(), az, THREE.MathUtils.radToDeg(tilt), roll, width, length, rand, arch, j, 'fanLeaf'));
      leafTips.push(
        origin
          .clone()
          .addScaledVector(UP, Math.cos(tilt) * length)
          .addScaledVector(outward, Math.sin(tilt) * length)
          .add(arch),
      );
    }
    // fan 包络半径 = 自 fan 基点最远叶尖（3D 真包络——近直立微弯丛的半径 ≈
    // 叶长；canopy 簇表半径 + Low 壳卡半幅的派生基；跨档恒等）；水平外沿
    // hx = 同叶尖集的水平距离极值（近直立窄扇的真实剪影宽——Low 壳宽幅基）
    let radius = 0.02;
    let hx = 0.01;
    for (const t of leafTips) {
      radius = Math.max(radius, t.distanceTo(origin));
      hx = Math.max(hx, Math.hypot(t.x - origin.x, t.z - origin.z));
    }
    fans.push({ az, origin, spread, radius, hx, outward: outward.clone() });
  }

  // ── 葶系统（scapeCount 支——互素步进错位确定性选取 fan；候选生成不读
  //    preset；裸葶：caulineLeafCount 0 ⇒ 茎生叶循环零迭代零 rng；纯总状：
  //    branchCount 0 ⇒ 侧枝循环零迭代零 rng——葶最简拓扑 = 细管 + 葶顶总苞
  //    + 葶顶单花）──
  // **葱兰差分记档（葶分配 stride）**：族算式 stride = ⌊fanCount/scapeCount⌋+1
  // = 1 在 5 fan 域恒相邻碰撞（六葶两两同基点）⇒ 错位步进取 **3**（与
  // fanCount 5 互素 ⇒ 六葶绑定 [0,3,1,4,2,0] 最大散布——**6 葶 > 5 fan 一档
  // 复用不可避免**〔雨后重复开花的多轮语义 "will bloom after a rainstorm"
  // [8]——hosta 5 葶/4 fan 同型先例〕：fan 0 承双葶〔葶 0/5〕；rank 错位
  // 零 rng 语义保持）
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
    const scapeTop = pts[segs]!;
    const dTop = pts[segs]!.clone().sub(pts[segs - 1]!).normalize(); // 葶顶轴向（花梗延续向——确定性）

    // ── 侧枝管：**纯总状零侧枝**（branchCount 0 + branchT = []——solitary
    //    terminal 四方直证 [1][3][4][8]：单花生花茎顶端无侧枝位；循环零迭代
    //    零 rng〔零值谱位第四例——oph/hosta 后同构消费侧〕〕──

    // ── 茎生叶卡：**裸葶零卡位**（caulineLeafCount 0 + caulineLeafT = []——
    //    FRPS/FOC 全文零茎生叶句〔种级 [1][3] 属级 [2][4] 均无——缺位记载
    //    Verified-by-absence〕；循环零迭代零 rng〔零值谱位第三例——hem/oph
    //    后消费侧复制〕；caulineLeafCards 账目恒 0）──

    // ── 总苞卡（佛焰苞状管状鞘 1/葶——**花下葶顶段 1 位零 rng 确定性派生**
    //    〔root = 葶顶 − 葶顶轴向 × 总苞长 ⇒ 鞘位包葶顶段——「下有……总苞」
    //    [1] 位序；位序自消费 rng 后的总苞长涌现，非独立随机位〕；每苞 5
    //    rng〔长/方位/倾角/滚转/变奏——管径单值锚无 span〕──
    for (let m = 0; m < ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.involucrumCount; m++) {
      const invLen =
        ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.involucrumLengthMin +
        rng() * ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.involucrumLengthSpan; // 1
      const azInv = scapeAz + jitter(rng, INVOLUCRUM_AZ_JITTER); // 1
      const tiltInv = INVOLUCRUM_TILT_MIN_DEG + rng() * INVOLUCRUM_TILT_SPAN_DEG; // 1
      const rollInv = (rng() * 2 - 1) * INVOLUCRUM_ROLL_BAND; // 1
      const randInv = rng(); // 1
      const invRoot = scapeTop.clone().addScaledVector(dTop, -invLen); // 花下葶顶段——零 rng 派生
      placements.push(
        swordCardOf(
          invRoot, azInv, tiltInv, rollInv,
          ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.involucrumWidth, invLen, randInv,
          hOut.clone().multiplyScalar(INVOLUCRUM_TIP_OUT * invLen), s * 10 + m, 'involucrum',
        ),
      );
    }

    // ── 葶顶单花位（flowersPerScape 1 solitary 直挂——零 rng；全开式无人口
    //    门〔差分③〕〕──
    for (let f = 0; f < ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.flowersPerScape; f++) {
      deriveTerminalFlower(scapeTop, dTop, hOut, placements, s);
    }

    scapes.push({ fanIndex, height: scapeHeight, points: pts, radii });
  }

  // ── 管发射（default 侧——foliage 葶系统全链关闭：候选已生成、不发射；
  //    葱兰差分④：三档全站点发射〔管面 144 恒三档〕——band 地板判定制〔隔站
  //    抽稀 Low 128 < 族带下界 130 + 最简拓扑剪影连续双否决——oph 全站点
  //    同判第二例〕）──
  if (emitScapeSystem) {
    for (const scape of scapes) {
      emitBarkDomainTube(tube, scape.points, scape.radii, tubeRadial);
    }
  }

  // ── 卡烘焙名单（消费后映射——preset/档位只改这里的进表位；**foliage 葶
  //    系统全链路由关闭**：总苞/花位候选已足额生成消费 rng，不进烘焙名单；
  //    Low 壳模式簇内卡不烘焙〔花面壳全量 6——白花远读承载；褐红总苞不
  //    烘焙——蕾鞘归葶区近读，hem/hosta 大苞同判〕〕──
  const dom = ZEPHYRANTHES_CARD_V_DOMAINS;
  const baked: ZephyranthesCardPlacement[] = lod.shellCards
    ? placements.filter((c) => c.kind === 'flower') // Low 壳卡模式：簇内卡不烘焙（花面壳全量 6——差分④）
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
  let involucrumCards = 0;
  let flowerCards = 0;
  /** 卡中点 Y（aBend 高度权重——花卡 = 卡心 / 叶卡 = 根 + 半长） */
  const midYOf = (card: ZephyranthesCardPlacement): number =>
    card.kind === 'flower' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
  const hwOf = (y: number): number =>
    THREE.MathUtils.clamp((y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);

  if (lod.shellCards) {
    // ── Low 丛簇壳卡：per fan 交叉双竖壳（fan 平面位——扇形竖剪影 + 正交位
    //    ——体量位；emitShellCardCentered 簇心竖向居中锚定；半幅 = fan 3D 真
    //    包络 × 1.05——近直立微弯丛的包络半径 ≈ 叶长 ⇒ 壳跨 ≈ High 叶顶带
    //    〔档间 Y 轮廓连续〕；**宽幅 = hx 基**〔oph 差分④同判：fan 平面位
    //    = 水平外沿 × 1.4 ± 微弯余量 / 正交位 = max(hx × 1.25, 半径 × 0.2)
    //    ——窄丛剪影的真宽度〕；fan 叶域 v 档间 SDF 同消费；壳卡零 rng）──
    for (const fan of fans) {
      const half = fan.radius * LOW_SHELL_HALF_GAIN;
      const tangent = new THREE.Vector3(-Math.sin(fan.az), 0, Math.cos(fan.az));
      const shellCenter = fan.origin.clone().addScaledVector(UP, half * LOW_SHELL_CENTER);
      const hw = hwOf(shellCenter.y);
      const planeHalfW = fan.hx * LOW_SHELL_PLANE_GAIN + profile.fanArch * FAN_ARCH_OUT_GAIN * fan.radius * 0.3;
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
    // ── default 花面壳全量（白花身份 Low 保留——观花资产判例草本第四例：
    //    白花葶点阵远读的唯一承载位；**6 位全量**〔单花端每葶 1 花位——顶位
    //    花面壳保 lowH 档间轮廓连续〕；High 花卡同派生位姿零 rng ⇒ Low 双卡
    //    rng 消费仍逐位恒等）；**褐红总苞不烘焙**（蕾鞘绿件归葶区近读——
    //    hem/hosta 大苞同判；远读白花 × 亮绿混相归 3c crownBlossom 冠色行）──
    if (isDefault) {
      for (const card of baked) {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.flower.vBase, dom.flower.vTip, hwOf(card.root.y));
        flowerCards++;
      }
    }
  } else {
    for (const card of baked) {
      const hw = hwOf(midYOf(card));
      if (card.kind === 'fanLeaf') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw);
        fanLeafCards++;
      } else if (card.kind === 'involucrum') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.scapeCard.vBase, dom.scapeCard.vTip, hw);
        involucrumCards++;
      } else {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.flower.vBase, dom.flower.vTip, hw);
        flowerCards++;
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
  if (!geometry) throw new Error('程序化资产 asset_herb_zephyranthes 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  // ── canopy 收割兼容簇表（fan 场扁平形态——BroadleafClusterStatsRecord 同构；
  //    跨档/跨卡恒等：fan 场生成不读 preset/档位；registry 行归 3c 合并面；
  //    近直立微弯丛质心 0.5 高位〔iris/oph 直立同档〕）──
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
      involucrumCards,
      flowerCards,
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
        flowers: ZEPHYRANTHES_SCAPE_FLOWER_PARAMS.flowersPerScape,
      })),
      clusters,
      totalHeight,
    },
  };
}

