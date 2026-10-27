/**
 * runtime/procedural/tree/miscanthus/miscanthusGeometry —— 芒（园艺语境
 * 泛称「芒草」*Miscanthus sinensis* Andersson，禾本科 Poaceae（= Gramineae
 * 异名同科）芒属——**项目新科第七位**）CPU 几何生成器（T015.7 Step 3a，
 * **地被/草本族第七成员——轻轨常轨第五例（D46：herb Baseline 015.1h +
 * herbFamilyHarness 就位消费）+ HerbShapeProfile 转正定稿后纯消费第五例**
 * （23 字段纯消费零结构改动；若现字段缺口即停手报主代理走 D31.2，不静默
 * 改契约）。**五谱位承重**：①**禾草双层株型族内首次显式**（fan 密丛 96 卡
 * 族内纯结构卡最密端新高〔vs oph 80〕= 叶丛层 + 秆穗高出层〔两层高差
 * ≥0.4m S2 双问直证〕——分蘖密丛 caespitose 族内第六型）②**穗轴形态语言
 * 族内首例**（序级真比例穗面卡·花型谱系第十六式候选「圆锥穗系羽穗卡」
 * ——整序大卡 1:1，vs hyl 花点统计卡〔1cm 小花 × 40 密簇〕的整序大卡
 * 差分）③长带状禾草叶 aspect 第七位（30-55 中间带）④体量族内最大端
 * 新高（heightDomain 1.2-1.8m——跨成员差至 12×）⑤银白穗色轴第七位
 * （穗双色人口门 posHash——色层路由非几何二态）。方法 = iris/hemerocallis/
 * ophiopogon/hosta/zephyranthes/hylotelephium 方法直接复制（同族第七例零
 * 复制豁免面仅本模块头「芒草差分」节所列），工具面经 shared/ 层消费
 * （D49 #4 禁逐物种复制）：
 * - cardEmit.emitCardSpatial（卡发射——**全卡种 u = 卡内横向 0–1 空间坐标**
 *   〔uPhase=false——穗面卡 = 序级器官大卡位点阵语义零 s_c 锚：卡内 SDF
 *   画整序扇形轮廓，fan 叶 = 叶卡位点阵语义〕）+ emitShellCardCentered
 *   （Low fan 壳卡）；
 * - barkEmit.emitBarkDomainTube（秆管——皮域 v ∈ [6.0, 6.97] 逐管归一弧长
 *   原样消费，卡组管域锚灌木皮域同址〔D49 #4 禁改写〕）；
 * - treeGeometryMath（UP/jitter/randUnit/posHash/thinStations——Low 管隔站
 *   抽稀消费 thinStations〔差分④〕）。
 *
 * ── 芒草差分（vs 六先例——其余全同构复制）────────────────────────────
 *  ① **fan = 密丛大 fan 弓垂拱喷泉姿**（裁定 2：fanCount 8 × fanLeafCount
 *     12 = **96 卡族内纯结构卡最密端新高**〔oph 80 / hem 63 / hyl 48+160 花
 *     点后——分蘖密丛 S2 叶层茂密承重〕）；**曲线族 = hem 升级版弓垂拱曲线族
 *     直接承接**（外向 + 垂向联合位移 ⇒ 尖端段方向垂向分量为负——「上半
 *     明显拱垂、外弯……略呈喷泉状」S3 双问实读的喷泉姿），增益改写为喷泉
 *     谱位：TILT_GAIN 0.42（开展中宽档扇的等径外伸侧——hem 0.16 密丛直立
 *     主轴 / iris 0.32 / oph·zeph 0.62 窄角细线叶的中间带）/ OUT 0.30·
 *     DOWN 0.50（外向-垂向喷泉双臂——hem 0.10/0.52 的外向大幅放开〔等径
 *     偏宽丛 w 预算〕× 垂向同档强下弯）；**每叶 5 rng**（宽域/长宽比域/
 *     扇内方位偏移/俯仰/微尺度——hyl 6 draw 谱去扭转位的 fan 叶版：禾草
 *     扁平叶扭转弱表达 + fan 姿态曲率由 fanArch fan 级承载；第 5 draw 双
 *     职能——原始 rng 值即 aLeafRand 宿主、微尺度同值派生，零额外消费）；
 *     俯仰位 = fan 平面内叶角 × TILT_GAIN 基 tilt + 逐叶 tiltJit 抖动
 *     （±0.15 rad——喷泉叶列的自然不齐位）。
 *  ② **秆穗高出层 = 葶广义化承体 + 秆位 ladder 零 rng**（裁定 1）：6 粗秆
 *     （Ø 5.3-7.9mm ⊂ FOC 3-10mm 工程涌现）自**丛心区**发射高出叶丛
 *     （scapeHeight 0.92-1.00 秆顶即包络顶——hem/hyl 高出型同型）；**秆位
 *     零 rng 确定性规则双承**：fan 绑定 = 族基线 rank 错位选取（fanStride
 *     1 ⇒ fanIndex = (s×2)%8 = [0,2,4,6,1,3]——秆方位随 fan 方位）+ 基点
 *     半径 = CULM_RADIUS_LADDER 6 档 rank 梯度 ×fanBaseRadius×h（hyl
 *     STEM_RADIUS_LADDER 先例同构——分蘖节丛心区逐代外移谱 + seed 依赖
 *     旋转错位保逐株变化；梯距 0.30-0.94 ⇒ 秆群 ⊂ 丛心区-基盘中环，穗冠
 *     居丛心上方读向）；秆轴近铅垂（外倾 3° 确定性）+ 低柔度微游走
 *     （STEM_WANDER 0.03——粗秆档收敛半档）；branchCount 0 + cauline
 *     LeafCount 0 双零值（FOC unbranched 直证 + 裸秆读向——两循环零迭代
 *     零 rng，穗分枝不建管归序内部穗面卡梳齿纹理〔裁定 1〕）。
 *  ③ **秆顶序级真比例穗面卡（第十六式候选——羽穗卡）**：每秆 1 序顶生
 *     （paniclesPerScape 1——顶生属级直证；序位 = 秆顶 t 1.0 确定性直挂
 *     零 rng）；**穗面卡位姿 = 竖直卡面 + 外向开展轴**：卡面 = 秆方位竖直
 *     平面（法线水平切向——「卡竖直」），卡轴 = 外向 hOut × cos(elev) +
 *     UP × sin(elev)（**仰角域 10-30° posHash 确定性**——「外向展开为主」
 *     的穗面读向：垂直分量 = L×sin(elev) ≈ 0.02-0.22m 小位，「秆顶即包络
 *     顶」谱位不破〔穗面卡扇形垂直分量 ⊂ scapeHeightSpan 0.08×h 余量内〕
 *     ；「微倾」= 卡面绕轴 ±0.08 rad posHash 滚转）；**卡尺寸 = 序真比例
 *     派生**：卡长 = 序长 ×1.10 + 0.03（梳齿端部余量）、卡宽 = 2×(序长 ×
 *     sin(开展角/2) ×1.10 + 0.025)（开展扇形横幅 + 丝毛边缘余量——**冻结
 *     接口 1 单源公式导出**，3b import 消费禁双写）；**穗双色人口门 = 色
 *     层路由非几何二态**（gate = posHash(穗位, SPIKE_GATE_SALT) ∈ [0,1)
 *     存 aLeafRand 宿主同值双消费——gate < newSpikeFraction 0.35 ⇒ 粉紫
 *     新穗端色层〔3b 消费面〕；几何侧零读零分支——hyl 蕾-开门先例同构）
 *     ；卡面 SDF（放射分枝梳齿纹理 / 小穗点阵 / 丝毛边缘蓬松 / 膝曲芒细丝
 *     / 双色门）归 3b；穗卡双面（材质 side 位归 3b）。
 *  ④ **LOD 三档派生同流（档位只改发射——同 rng 流/轮廓体量连续）**：
 *     High = 全结构（缺省档 **504** = fan 96×2 192 + 管 6×50 300 + 穗面卡
 *     6×2 12——**Step 1 预估 450-510 带内上段逐位对齐**；管面主导构型
 *     〔hem 1470 后 herb 第二例端〕）；Mid = **fan 掩码 j%3<2（64/96 保
 *     2/3）+ 穗面卡 12 全量**〔观穗资产花卡不掩码判例——hosta/hyl 观花
 *     先例沿承〕+ 管 300 不降 ⇒ **Mid default 440 ⊂ [400, 600] 带内**
 *     （掩码档选择记档：j%2<1 半掩 48/96 ⇒ Mid 408 贴带下界 400 余量仅
 *     8——密丛 96 卡大账目的稳健带中段档取 j%3<2 保 64 ⇒ 440；Step 2
 *     「掩码 56-64 → 424-440」上段兑现）；Low = **管降档 band 上界地板
 *     驱动**（full 管 300 + 叶壳 32 + 穗面壳 12 = 344 **越 Low 上界 300
 *     band 违约 ⇒ 降档必选**——族内首例 Low 真降档 = band 上界驱动型
 *     〔vs zeph/oph/hyl band 下界地板的 full 保位反向判定制〕；radial 4
 *     = 族圆度下限〔zeph/oph/hosta Low 同档——6 粗秆竖线剪影连续〕× 隔站
 *     2（6 站 → 4 站 = 3 段：1.1-1.8m 近铅垂粗秆远距观感段数下限）= 24
 *     面/管 × 6 = **144**）+ per fan 交叉双竖壳卡 8×2×2 = 32（族 Low 语言
 *     hx 基壳惯例——zeph/oph 式）+ 穗面壳全量 12（序级银白色块壳远读承载
 *     ——观花资产判例；真实穗面卡位姿零重派生）⇒ **Low default 188 ⊂
 *     [130, 300] 带内**；foliage = fan only 三档（管面恒 0——scape
 *     ClosesAtAlt **true 标准型**：生殖秆 = 花器承体可关〔vs hyl 例外行
 *     false 的茎生体骨架差分——芒草 fan 密丛即株型本体，秆穗 = 生殖高出
 *     层〕；foliage 192/128/32 越带 measured-only 同型 iris/hem/oph/hosta/
 *     zeph 后第七例记档）。
 *
 * ── 双卡分源 rng 消费恒等（miscanthusShapeProfile 模块头设计①②③④的
 *    几何实现，模块级承诺——「葶系统全链路由关闭型」标准型第七例〔hyl
 *    例外行后回标准〕）──
 *   ① 丛簇骨架（fan 位/fan 内叶位/秆位/穗面卡候选）生成**全程不读
 *      preset**——两卡源逐位同流（同 seed 同骨架；foliage 管组空〔葶系统
 *      全链关闭〕——骨架 rng 流恒等以闭包计数锁）；
 *   ② **秆位零 rng**（rank 错位 fan 绑定 + ladder 梯度 + seed 依赖旋转
 *      错位——差分②）+ **穗面卡位零 rng**（秆顶 t 1.0 确定性直挂）+
 *      **穗仰角/微倾/穗双色门 posHash 零 rng**（确定性派生不进流）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（秆管 +
 *      穗面卡 → 银白/粉紫双色 posHash 路由 + 丝毛梳齿点阵纹理归 3b）；
 *      foliage = **葶系统全链路由关闭**（scapeClosesAtAlt = true 标准型
 *      ——管面恒 0；葶系统候选足额生成后不进 buffer——rng 消费恒等不破；
 *      herbFamilyHarness dualCard 断言标准型消费〔基线成员行 true〕，穗
 *      器官层 alt=0 断言资产测试侧自锁〔本 Step〕）；
 *   ④ 对账不变量：**default.卡面 102 = foliage.卡面（fan 叶卡 96）+ 葶系统
 *      卡面（穗面卡 6）**——结构性差分账目（双卡几何互异）；**管面
 *      default 300 / foliage 0**（标准型管随葶系统关）；**穗双色门无人口
 *      门参数几何二态**（posHash 门不消费 rng 流——色层路由）；preset 维
 *      零 profile 字段（HerbShapeProfile schema 封闭）= 双卡 rng 恒等的
 *      结构性保证。
 *
 * ── uv 契约（冻结接口 2——四域卡组：阈值 3.0/6.0/7.0 族先例同构；管域锚在
 *    [6.0, 6.97] 灌木皮域同址〔D49 #4 禁复制禁改写〕，四域单调可分：v < 3 ⇔
 *    fan 叶卡 / 3 ≤ v < 6 ⇔ 葶系统卡域〔**芒草本例空置**——cauline 0 无
 *    葶系统卡，域留沿族序〕/ 6 ≤ v < 7 ⇔ 秆管 / v ≥ 7 ⇔ 穗面卡〔后置器官
 *    域 [7.0, 9.95] 族锁定〕；3b 材质按组域门控，深度材质可纯 v 域路由）──
 *   - fan 叶域 v ∈ [0.0, 2.97]（卡根〔叶基〕0.0 → 卡尖 2.97）：u = 卡内
 *     横向 0–1 空间坐标（族级跨族契约）；卡内线形扁平轮廓/基部渐窄/顶端
 *     渐尖/中肋白亮线色层/缘 scabrid 归 3b SDF 内部；
 *   - 葶系统卡域 v ∈ [3.0, 5.95]：**零几何**（裸秆零茎生叶零苞片——域
 *     结构沿族序保留，3b 域门控零消费）；
 *   - 秆管域 v ∈ [6.0, 6.97]（emitBarkDomainTube 原生）：秆绿归 3b 域色
 *     （stem 键——default 单卡消费位）；
 *   - 穗面卡域 v ∈ [7.0, 9.95]：u = 卡内横向 0–1 空间坐标（**序级器官大卡
 *     位点阵语义零 s_c 锚**——SDF 在卡内画整序开展扇形轮廓/梳齿/点阵/
 *     丝毛/双色门，卡面竖直微倾）；aLeafRand = 穗双色门 posHash 宿主
 *     同值双消费（gate ∈ [0,1)）；
 *   - aBend 卡内根→尖非降（穗面卡 hw ≈ 1 归秆顶随动——3b 风动路由消费
 *     〔冻结接口 5〕）；aSeed = 实例级（Runtime 注入）。
 *
 * ── 拓扑预算（miscanthusShapeProfile 模块头算术摘要——本模块 + Structure/
 *    Lod 分件快照锁；结构性上限 = 实测值：全结构位无存活过滤）──
 *   fan 叶卡 = fanCount 8 × fanLeafCount 12 = **96**（族内纯结构卡最密端
 *   新高——真比例长带状禾草叶卡，fan 即结构无密度采样）；
 *   秆系统 = scapeCount 6 秆 × [秆管 1 + 茎生叶卡 0 + 穗面卡 1 × panicles
 *   PerScape 1]（branchCount 0——不分枝 FOC 直证的零侧枝管）= 秆管 6 +
 *   穗面卡 6；
 *   全丛簇账目 = **卡面 102（fan 叶 96 + 穗面卡 6）+ 管 6**；
 *   秆管面公式 = scapeCount 6 × radial 5 × segs 5 × 2 = **300**（承体粗秆
 *   圆度档——hyl/hosta 同拓扑 5×5；秆穗层高出冠层读向的轮廓承重位）；
 *   **High default = 96×2 + 300 + 6×2 = 192 + 300 + 12 = 504 tri**（⊂ 草本
 *   带 High ≤ 2000——**Step 1 预估 450-510 带内上段逐位对齐**；族内结构
 *   性上限谱 218〔zeph〕< 462〔hosta〕< 616〔hyl〕间位——双层账目：密丛
 *   卡面 204 + 管面 300）；
 *   **Mid default = 64×2 + 300 + 12 = 440 ⊂ [400, 600] 带内**（fan 掩码
 *   j%3<2 保 2/3 + 穗面卡全量 + 管不降——Step 2「424-440」上段兑现）；
 *   **Low default = 144 + 32 + 12 = 188 ⊂ [130, 300] 带内**（管降档 144
 *   + fan 壳 8×2×2 + 穗面壳全量——band 上界地板驱动降档记档差分④）；
 *   foliage = **192 / 128 / 32**（fan only 三档——结构性越 Mid/Low 下界
 *   measured-only 记档第七例〔iris 70/40/20 ∥ hem 126/70/28 ∥ oph 160/80/
 *   32 ∥ hosta 32/16/16 ∥ zeph 50/30/20 ∥ hyl 296/248/216 后——标准型
 *   管面恒 0 ⇒ foliage 面 = fan 卡面 only〕）。
 *
 * 确定性纪律（家族纪律沿用）：全部 rng 消费为无条件固定次数——**2 全株 +
 *   fanCount 8 × 3 + 8 × 12 逐叶 5 + 秆 6 × [1 秆高域 + 2×segs 5 游走 +
 *   branchCount 0 × (3 + 2×segs + 6) + caulineLeafCount 0 × 6 + 穗面卡 2
 *   （序长域 1 + 序开展角域 1）] = 2 + 24 + 480 + 78 = 每丛簇 584 次**
 *   （slot-0 48 组合真流闭包实测锁——任何条件跳过消费都违约；裸秆/不分枝
 *   两循环零迭代零消费）；秆位（fan 绑定/ladder/旋转错位）/穗面卡位/穗
 *   仰角/微倾/穗双色门/壳卡身份全零 rng（posHash 确定性派生）；档间/
 *   preset 间省略发射不省略消费。原点 = 底部中心（minY 精确 = 0）；每次
 *   调用 new 全部 geometry；变体 jitter 不进 build（Runtime 烘焙域）。
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用）；不修改
 *      miscanthusShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律）；
 *      果不建模（裁定 7 三判据否决第二十三例——颖果 2mm 亚像素 + 观穗资产
 *      穗主语境 + 无观果权威句）、短根茎/分蘖节地下（地下不可见双判定——
 *      丛簇扩展机制以 fanCount + fanBaseRadius 消费承载）、穗分枝管 + 小穗
 *      柄（mm 级亚像素/面数爆炸——穗面卡统计纹理承载〔裁定 1〕）、小穗/
 *      颖/外稃/内稃/雄蕊/花柱/柱头（mm-亚毫米级——穗面卡统计承载）、叶舌
 *      （1-3mm 亚像素）、秋色转铜黄谱（季相无 autumn 键——域外记档归
 *      Constraints/族门）、冬态宿存枯株相（无 winter 键——Constraints 记
 *      档归族门变体线）、品种域（'Gracillimus' 等 + 斑叶/矮型谱域外记档
 *      归族门）——均见 profile 模块头。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MISCANTHUS_PLUME_PARAMS, MISCANTHUS_SLOT0_PROFILE } from './miscanthusShapeProfile';
import type { MiscanthusCardPresetId } from './miscanthusShapeProfile';
import type { HerbShapeProfile } from '../herb/herbShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, posHash, thinStations } from '../shared/treeGeometryMath';
import { emitBarkDomainTube } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 1：穗面卡尺寸米制公式导出（3b 材质卡内重建/横向归一单源——
//    DAG：单源在本文件、3b import 消费禁双写禁硬编码；穗面卡宽随序长与
//    开展角逐卡涌现 ⇒ 单源 = **公式导出**〔vs 先例花卡常量 W_MID 的整序
//    大卡变宽差分——序级真比例的尺寸面〕：卡长 = 序长 ×1.10 + 0.03（梳齿
//    端部余量——分枝长 8-30cm 沿主轴比例排布的端部带）；卡宽半幅 = 序长 ×
//    sin(开展角/2) ×1.10 + 0.025（开展扇形横幅 + 丝毛边缘余量——基盘丝状
//    毛超过小穗的蓬松外沿〔FOC 5-8mm〕+ billboard 补偿的统计档）──

/**
 * 穗面卡长（米）：序长 × 1.10 + 0.03 梳齿端部余量——穗面卡长轴覆盖整序
 * 开展扇形的轴向外沿（主轴 6-16cm + 分枝 8-30cm 的径向极值 ⊂ 序长）。
 * 冻结接口 1（Step 3a/3b 派遣简报冻结名）；3b import 消费禁双写。
 */
export function miscanthusPlumeCardLengthOf(plumeLength: number): number {
  return plumeLengthGuard(plumeLength) * 1.1 + 0.03;
}

/**
 * 穗面卡宽（米）：开展扇形横幅 ×1.10 + 丝毛边缘余量 0.05（半幅 0.025 ×2）
 * ——卡宽轴覆盖 ±(序长 × sin(开展角/2)) 的扇形横展 + 丝毛蓬松外沿。
 * 冻结接口 1；3b import 消费禁双写（整序大卡变宽——序级真比例尺寸面）。
 */
export function miscanthusPlumeCardWidthOf(plumeLength: number, spreadDeg: number): number {
  const half = Math.sin(THREE.MathUtils.degToRad(spreadDeg) / 2) * plumeLengthGuard(plumeLength) * 1.1 + 0.025;
  return half * 2;
}

/** 序长下限守卫（防退化零长卡——工程防御面非形态参数） */
function plumeLengthGuard(plumeLength: number): number {
  return Math.max(plumeLength, 0.02);
}

// ── 冻结接口 2：四域卡组 v 域分配常量导出（3b 材质按组域门控的单源——
//    域阈值 3.0 / 6.0 / 7.0 族先例同构；管域 [6.0, 6.97] = shared barkEmit
//    皮域原生同址〔D49 #4 禁改写〕；葶系统卡域空置沿族序保留；后置器官域
//    = 穗面卡域 [7.0, 9.95] 族锁定〕──

/** 四域卡组 v 域分配（fan 叶卡 ∥ 葶系统卡〔空置〕∥ 秆管 ∥ 穗面卡） */
export interface MiscanthusCardVDomains {
  /** fan 叶域 [vBase, vTip]（u = 横向 0–1 空间坐标——叶卡位点阵语义；卡内
   *  线形扁平轮廓/基部渐窄/顶端渐尖/中肋白亮线归 3b SDF） */
  fanLeaf: { vBase: number; vTip: number };
  /** 葶系统卡域（**本资产空置零几何**——裸秆零茎生叶零苞片；域结构沿族序
   *  保留：全网格 v 单调可分的域门控完整性，3b 零消费） */
  scapeCard: { vBase: number; vTip: number };
  /** 秆管域（emitBarkDomainTube 原生 [6.0, 6.97]——逐管归一弧长；default
   *  单卡消费〔scapeClosesAtAlt true 标准型：foliage 管面恒 0〕） */
  tube: { vBase: number; vTip: number };
  /** 穗面卡域（u = 横向 0–1 空间坐标——序级器官大卡位点阵语义零 s_c 锚；
   *  开展扇形轮廓/梳齿/小穗点阵/丝毛/膝曲芒细丝/双色门归 3b SDF 内部） */
  plume: { vBase: number; vTip: number };
}

/** 四域卡组 v 域常量（冻结导出——3b 材质域门控单源；全网格 v 单调可分：
 *  v < 3 ⇔ fan 叶 / 3≤v<6 ⇔ 葶系统卡〔空置〕/ 6≤v<7 ⇔ 秆管 / v≥7 ⇔ 穗面卡） */
export const MISCANTHUS_CARD_V_DOMAINS: MiscanthusCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  plume: { vBase: 7.0, vTip: 9.95 },
};

// ── fan 姿态常量（工程设定——芒草差分①「密丛大 fan 弓垂拱喷泉姿」的曲线族
//    实现〔hem 升级版弓垂拱曲线族承接 + 喷泉谱位增益改写〕；结构常数槽间
//    恒等——fanArch 幅度差分由 profile 域 0.72-0.88 承载）──

/** fan 内叶角抖动（±rad——分蘖密丛叶列的自然不齐位；每叶恰 1 次 rng） */
const FAN_LEAF_AZ_JITTER = 0.06;
/** 逐叶俯仰抖动（±rad——喷泉叶列的俯仰散布带；每叶恰 1 次 rng〔芒草 5
 *  draw 谱的俯仰位——vs hem 无俯仰位的 4 位差分：密丛大 fan 的层次感〕） */
const FAN_TILT_JITTER = 0.15;
/** 叶宽轴滚转带（±rad——扁平禾草叶面方位散布收敛带；**去扭转位**——禾草
 *  扁平叶扭转弱表达，滚转由微尺度假借面方位自然散布〔差分①：hyl 6 draw
 *  去扭转位的 fan 叶版〕；本常量 = 俯仰抖动的从动收敛带，零独立 rng） */
const FAN_LEAF_ROLL_BAND = 0.3;
/** fanSpread → 叶轴倾角映射增益（工程定档——芒草 0.42：开展中宽档扇
 *  〔全槽 54-114°〕× 真比例长带状叶〔0.27-0.99×h〕的等径偏宽回路
 *  〔hem 0.16 直立主轴 / iris 0.32 / oph·zeph 0.62 窄角细线的中间带
 *  ——Step 3a 探针定档；回调归本常数不归 profile 域〕） */
const FAN_SPREAD_TILT_GAIN = 0.42;
/** 拱垂段外向分量系数（×fanArch×叶长——**喷泉谱位外向臂**：hem 0.10 的
 *  大幅放开〔等径偏宽丛 w/h 预算——外向分量是涌现冠幅第二杠杆〕） */
const FAN_ARCH_OUT_GAIN = 0.3;
/** 拱垂段垂向分量系数（×fanArch×叶长——「上半明显拱垂外弯」的垂臂：
 *  尖端段方向垂向分量为负 ⇒ tip.y = cosθ·L − 0.38×fanArch×L（fanArch
 *  0.80 ⇒ 折减 0.30×叶长——**探针定档记档**：初档 0.50 的叶丛层垂直涌现
 *  0.23-0.41×h 低于 profile 几何自洽节预估带 0.35-0.55×h 下段 ⇒ 回调至
 *  0.38 后全槽 0.30-0.47（S2 叶层带下段-中段贴齐 + 喷泉垂臂保持〔弦端
 *  垂向分量仍为负——弧内弯曲下垂归 3b SDF〕）；确定性零 rng） */
const FAN_ARCH_DOWN_GAIN = 0.38;
/** fan 基盘散布的近心密集因子（originR = fanBaseRadius×h×(0.15 + 0.85×rng)
 *  ——分蘖密丛丛心区密集谱〔族先例同构〕；每 fan 恰 1 次 rng） */
const FAN_ORIGIN_NEAR = 0.15;
/** 丛形方位抖动消费系数（clumpAsymmetry × 0.88——沿族先例量级） */
const FAN_AZ_GAIN = 0.88;
/** 叶微尺度抖动（±比例——逐叶尺度微变奏〔宽长同乘保 aspect 身份〕；第 5
 *  draw 双职能：原始 rng 值即 aLeafRand 宿主，微尺度同值派生零额外消费） */
const FAN_MICRO_SCALE_SPAN = 0.12;

// ── 秆（葶广义化承体）结构常量（工程设定——芒草差分②「秆穗高出层」；
//    秆位零 rng 确定性规则 = rank 错位 fan 绑定 + ladder 梯度基点）──

/** 秆基半径 rank 梯度（×fanBaseRadius×h——hyl STEM_RADIUS_LADDER 先例
 *  同构第六例：分蘖节丛心区逐代外移谱〔梯距 0.30-0.94 ⇒ 秆群 ⊂ 丛心区
 *  -基盘中环〕+ seed 依赖旋转错位保逐株变化；**穗冠居丛心上方读向**的
 *  结构位；零 rng） */
const CULM_RADIUS_LADDER = [0.3, 0.44, 0.58, 0.7, 0.82, 0.94] as const;
/** 秆基半径 ladder 旋转盐（seed 依赖错位——posHash(floor(×6)) 确定性；零 rng） */
const CULM_R_SALT = 7.3;
/** 秆轴自铅垂外倾角（度——粗壮直立秆近铅垂微外倾的确定性常量〔零 rng——
 *  游走提供有机变化〕；「秆直立……unbranched」FOC 直证的直立单轴工程档） */
const CULM_LEAN_DEG = 3;
/** 秆轴游走幅度（randUnit × 此值——粗秆低柔度微幅游走〔vs 族 0.05 细葶管
 *  的收敛半档——观赏草「穗头摇曳」的静态微弯基础〕；每段 2 次 rng） */
const CULM_WANDER = 0.03;
/** 秆管顶径锥度（基径 → 顶径比例——实心粗秆缓收分〔穗序承重位〕） */
const CULM_TUBE_TAPER = 0.75;

// ── 穗面卡姿态常量（零 rng——芒草差分③；仰角/微倾/双色门全 posHash 确定性
//    派生不进 rng 流）──

/** 穗面卡轴仰角域下限（度，自水平面上仰——「外向展开为主」的穗面读向：
 *  垂直分量 = L×sin(elev) ⊂ scapeHeightSpan 余量内〔秆顶即包络顶不破〕） */
const PLUME_ELEV_MIN_DEG = 10;
/** 穗面卡轴仰角域跨度（度——10-30° 开展仰带；posHash 确定性抽样零 rng） */
const PLUME_ELEV_SPAN_DEG = 20;
/** 穗面卡仰角 posHash 盐（逐穗确定性抽样——posHash 分通道） */
const PLUME_ELEV_SALT = 13.7;
/** 穗面卡面微倾滚转带（±rad——竖直卡面绕轴微倾的有机散布；posHash 零 rng） */
const PLUME_ROLL_BAND = 0.08;
/** 穗面卡面微倾 posHash 盐 */
const PLUME_ROLL_SALT = 17.9;
/** 穗双色人口门盐（gate = posHash(穗位, 本盐) < newSpikeFraction ⇒ 粉紫
 *  新穗端色层〔3b 消费面〕——aLeafRand 宿主同值双消费；零 rng 不进流，
 *  hyl budFraction 蕾-开门先例同构） */
const SPIKE_GATE_SALT = 9.2;

// ── Low 壳卡常量（族 hx 基壳惯例——zeph/oph 式平面位 + 正交位）──

/** Low fan 壳卡卡高系数（×fan 3D 真包络半径〔自基点最远叶尖〕——emitShell
 *  CardCentered 卡高 = half ⇒ 卡跨 ≈ [−0.05r, +0.96r] ≈ High 叶顶带〔弓垂
 *  丛的 3D 包络半径 ≈ 叶层高——不涨出 High bbox〔族先例同律〕） */
const LOW_SHELL_HALF_GAIN = 1.05;
/** Low fan 壳卡竖向居中锚位（×卡高） */
const LOW_SHELL_CENTER = 0.46;
/** Low fan 壳卡平面位宽幅系数（×fan 水平外沿 hx——扇形竖剪影的真宽度） */
const LOW_SHELL_PLANE_GAIN = 1.4;
/** Low fan 壳卡正交位宽幅系数（×hx——正交位吞并叶外伸代表域） */
const LOW_SHELL_CROSS_GAIN = 1.25;
/** Low fan 壳卡正交位宽幅下限（×壳半高——体量壳地板防细棍退化） */
const LOW_SHELL_CROSS_FLOOR = 0.2;

// ── LOD 发射计划（档位只改「发射」——候选生成/rng 消费对全档照常；
//   芒草差分④：Mid fan 掩码 j%3<2 保 64 + 穗面卡全量 + 管不降；Low 管降档
//   band 上界地板 + fan 壳 + 穗面壳全量）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/fan/叶位/秆位/穗面卡候选决策 */
interface MiscanthusLodPlan {
  /** 管径向段（High/Mid = 0 = profile.scape.radial 原值直读；Low = 4——族
   *  圆度下限〔band 上界地板驱动的降档必选：full 300 + 壳 44 = 344 越上界
   *  300——族内首例 Low 真降档〕） */
  tubeRadial: number;
  /** 管轴向站点抽取步长（1 = 全发射；Low = 2——6 站 → 4 站 = 3 段 ⇒
   *  24 面/管） */
  tubeStationStep: number;
  /** fan 叶奇偶位掩码（Mid：j % 3 < 2 → 64/96 保 2/3 + 穗面卡 12 全量
   *  〔观穗资产花卡不掩码判例〕；High/Low false〔Low 走壳卡模式不烘焙
   *  簇内叶卡〕） */
  cardMask: boolean;
  /** Low 壳卡模式：fan 交叉双竖壳 + 穗面壳全量；簇内叶卡不烘焙（候选照常
   *  生成） */
  shellCards: boolean;
}

function lodPlanFor(level: ProceduralLevel): MiscanthusLodPlan {
  if (level === 'high') {
    return { tubeRadial: 0, tubeStationStep: 1, cardMask: false, shellCards: false };
  }
  if (level === 'mid') {
    return { tubeRadial: 0, tubeStationStep: 1, cardMask: true, shellCards: false };
  }
  return { tubeRadial: 4, tubeStationStep: 2, cardMask: false, shellCards: true };
}

// ── 中间记录（两段式烘焙：先收集位姿 + rng 值，Y 域权重后烘焙）──

/** 卡位姿记录（fan 叶/穗面卡共用——烘焙阶段按 kind 路由 v 域；裸秆无茎生
 *  叶/苞片卡位〔caulineLeafCount 0 + branchT [] 双零值谱位〕） */
interface MiscanthusCardPlacement {
  kind: 'fanLeaf' | 'plume';
  /** 根边中点（fan 叶 = 叶基〔fan 基点〕；穗面卡 = 秆顶直挂根心） */
  root: THREE.Vector3;
  /** 卡长轴单位向（根 → 尖；穗面卡 = 外向仰角轴 dir） */
  dir: THREE.Vector3;
  /** 卡宽轴单位向（已滚转；穗面卡 = 水平切向基绕轴微倾） */
  side: THREE.Vector3;
  /** 卡面法线（side × 弦向 ⇒ winding·normal = +1 严格成立） */
  normal: THREE.Vector3;
  /** 卡宽（米——穗面卡 = miscanthusPlumeCardWidthOf 涌现值） */
  width: number;
  /** 卡长（米） */
  length: number;
  /** 逐卡变奏（fan 叶 ∈ [0,1) rng 宿主；穗面卡 = 穗双色门 posHash 同值
   *  双消费〔gate < newSpikeFraction ⇒ 粉紫新穗端——3b 色层路由〕） */
  rand: number;
  /** 尖端位移向（已折入弦向〔swordCardOf 弦重参数化〕——本记录恒零向量） */
  arch: THREE.Vector3;
  /** 卡序（fan 内叶序 j + fan 序偏移 / 秆序——Mid 掩码位；跨 fan/秆不碰撞） */
  ordinal: number;
}

/** fan 记录（结构账目 + canopy 收割兼容簇表派生基 + Low 壳卡派生基） */
interface MiscanthusFanRecord {
  /** fan 方位角（rad） */
  az: number;
  origin: THREE.Vector3;
  /** fan 展开角（rad——域抽样涌现值） */
  spread: number;
  /** fan 包络半径（自 fan 基点最远叶尖 3D 真包络——canopy 簇表半径 + Low
   *  壳卡半幅派生基；跨档恒等） */
  radius: number;
  /** fan 水平外沿（自 fan 基点最远叶尖的水平距离——弓垂喷泉丛的真实水平
   *  剪影宽；Low 壳宽幅基〔zeph/oph hx 基壳惯例〕） */
  hx: number;
  /** fan 外向单位向（簇 dir 源） */
  outward: THREE.Vector3;
}

/** 秆记录（结构账目断言面 + 管发射数据位 + 穗面卡/簇表派生基） */
interface MiscanthusScapeRecord {
  /** 所属 fan 索引（rank 错位确定性选取——零 rng；fanIndex = (s×2)%8） */
  fanIndex: number;
  /** 秆方位角（rad——随 fan 方位 + ladder 基点） */
  az: number;
  /** 秆基点（丛心区 ladder 梯度圆域——零 rng 确定性散布） */
  origin: THREE.Vector3;
  /** 涌现秆高（米） */
  height: number;
  /** 秆管站点/半径序列（发射位——跨档同源） */
  points: THREE.Vector3[];
  radii: number[];
  /** 穗面卡记录位（秆顶直挂——candidates 数组索引；跨档跨卡恒等） */
  plume: MiscanthusCardPlacement;
  /** 穗面卡涌现账（序长/开展角——rng 域抽样值；结构账目断言面） */
  plumeLength: number;
  plumeSpreadDeg: number;
}

/** 生成结果：合并几何（恰 2 组：管 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface MiscanthusGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 管组（组 0）三角数——秆管（branchCount 0 无侧枝管）；**default 三档
     *  300 → 300 → 144**〔Mid 不降 + Low 降档 band 上界地板〕；foliage 恒
     *  0——葶系统全链路由关闭、管组空 count 0 组仍在 D15 */
    tubeTriangles: number;
    /** fan 叶卡账（Low 壳卡归账 fan 域壳卡） */
    fanLeafCards: number;
    /** 穗面卡账（1 卡 = 1 序/秆顶生单位；foliage 恒 0〔结构性保证〕；
     *  Low = 穗面壳全量 6） */
    plumeCards: number;
    /** 粉紫新穗端人口账（穗双色 posHash 门确定性计数——gate < newSpike
     *  Fraction 0.35；色层路由非几何二态〔卡面/位姿与银白端相同〕；
     *  foliage 恒 0；3b spikeCopper 层人口对账面） */
    newSpikeCards: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: MiscanthusCardPresetId;
    /** fan 结构账（方位/基点半径/展开角/包络半径） */
    fans: { azDeg: number; originR: number; spreadDeg: number; radius: number }[];
    /** 秆结构账（fan 绑定/方位/基点半径/秆高/侧枝数〔恒 0〕/每秆穗数 = 着序
     *  公式结构计数 1/序长/开展角涌现） */
    scapes: {
      fanIndex: number;
      azDeg: number;
      originR: number;
      height: number;
      branches: number;
      plumes: number;
      plumeLength: number;
      plumeSpreadDeg: number;
    }[];
    /** canopy 收割兼容簇表（BroadleafClusterStatsRecord 同构：canopy proxy
     *  harvest 消费面〔registry 行归 3c〕；跨档/跨卡恒等——场生成不读
     *  preset/档位；**双层株型簇表**：fan 场 8 行 level 0〔叶丛层〕+ 秆顶
     *  穗冠 6 行 level 1〔高出冠层——银白穗冠远读身份的 canopy 承载位〕） */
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
 * 叶/穗面卡位姿构造（hem swordCardOf 同构——**弓垂拱喷泉姿曲线族承接**
 * 〔差分①〕+ 穗面卡竖直微倾〔差分③〕；线形禾草叶形/羽穗扇形语言归 3b SDF
 * 域）：根边坐宿主基点、卡轴自铅垂展开 tiltDeg（fan 叶 = fan 平面内叶角）
 * / 穗面卡 = 仰角域、方位 az、宽轴滚转 roll；**尖端位移向量（拱垂）折入
 * 卡框**——纯重参数化：顶点位置与「dir·L + arch」逐位相同（弦向 dirChord
 * = 卡根→卡尖实际弦），但卡平面法线 = 实际四边形面（side × 弦向）⇒
 * winding·normal = +1 严格成立（014.10 修复轮右手基惯例）+ 法线属性与渲染
 * 面一致。卡长 = 弦长（真比例弦长口径；弧拱鼓出弦外的叶身弯曲归 3b SDF
 * 域内画弯）。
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
  kind: MiscanthusCardPlacement['kind'],
): MiscanthusCardPlacement {
  const h = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const dir = UP.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(h, Math.sin(tilt)).normalize();
  const tipVec = dir.clone().multiplyScalar(length).add(archVec); // 卡根→卡尖弦向量（含拱垂位移）
  const chord = tipVec.length();
  const dirChord = chord > 1e-9 ? tipVec.multiplyScalar(1 / chord) : dir;
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dirChord, roll).normalize();
  const normal = side.clone().cross(dirChord).normalize();
  return { kind, root, dir: dirChord, side, normal, width, length: chord, rand, arch: new THREE.Vector3(0, 0, 0), ordinal };
}

/**
 * 秆顶穗面卡位姿构造（**零 rng 确定性函数**——芒草差分③：序级真比例
 * 穗面卡·第十六式候选「圆锥穗系羽穗卡」；High 烘焙卡与 Low 穗面壳卡同
 * 派生源——档间穗位一致）：
 * - 卡根心 = 秆顶（t 1.0 确定性直挂——paniclesPerScape 1 顶生直证）；
 * - **卡轴 = 外向仰角域 10-30°**（posHash 确定性——「外向展开为主」：
 *  垂直分量 ⊂ scapeHeightSpan 余量〔秆顶即包络顶不破〕）；
 * - **卡面竖直微倾**：宽轴基 = 水平切向，绕卡轴 ±0.08 rad posHash 滚转
 *  （竖直卡面的有机散布）；
 * - 卡尺寸 = miscanthusPlumeCardLengthOf / WidthOf（序长 + 开展角逐卡
 *  涌现——**冻结接口 1 单源公式**；穗面卡域 v [7.0, 9.95] 后置器官域）；
 * - aLeafRand = 穗双色门 gate（posHash 宿主同值双消费——色层路由非几何
 *  二态；几何侧零读）；
 * - ordinal = fanCount×100 + 秆序（跨 fan 叶序不碰撞）。
 */
function plumeCardOf(
  top: THREE.Vector3,
  az: number,
  hOut: THREE.Vector3,
  plumeLength: number,
  spreadDeg: number,
  scapeTag: number,
): MiscanthusCardPlacement {
  const elevDeg = PLUME_ELEV_MIN_DEG + posHash(top.x, top.y, top.z, PLUME_ELEV_SALT + scapeTag * 1.3) * PLUME_ELEV_SPAN_DEG;
  const roll = (posHash(top.x, top.y, top.z, PLUME_ROLL_SALT + scapeTag * 0.7) - 0.5) * 2 * PLUME_ROLL_BAND;
  const elev = THREE.MathUtils.degToRad(elevDeg);
  const dir = hOut.clone().multiplyScalar(Math.cos(elev)).addScaledVector(UP, Math.sin(elev)).normalize();
  const width = miscanthusPlumeCardWidthOf(plumeLength, spreadDeg);
  const length = miscanthusPlumeCardLengthOf(plumeLength);
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dir, roll).normalize();
  const normal = side.clone().cross(dir).normalize();
  const gate = posHash(top.x, top.y, top.z, SPIKE_GATE_SALT + scapeTag * 2.1);
  return { kind: 'plume', root: top.clone(), dir, side, normal, width, length, rand: gate, arch: new THREE.Vector3(0, 0, 0), ordinal: scapeTag };
}

/** 卡烘焙（emitCardSpatial 顶点流——u = 卡内横向 0–1 空间坐标〔uPhase=
 *  false：fan 叶 = 叶卡位点阵语义 / 穗面卡 = 序级器官大卡位点阵语义零
 *  s_c 锚〕）；hw = 冠内高度权重（aBend 家族公式消费） */
function bakeCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  randArr: number[],
  bend: number[],
  card: MiscanthusCardPlacement,
  vBase: number,
  vTip: number,
  hw: number,
): void {
  const half = card.width / 2;
  const r0 = card.root.clone().addScaledVector(card.side, -half);
  const r1 = card.root.clone().addScaledVector(card.side, half);
  const t0 = r0.clone().addScaledVector(card.dir, card.length).add(card.arch);
  const t1 = r1.clone().addScaledVector(card.dir, card.length).add(card.arch);
  emitCardSpatial(pos, nrm, uv, randArr, bend, r0, r1, t0, t1, card.normal, card.rand, false, vBase, vTip, hw);
}

/**
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 +
 * 账目。拓扑：**分蘖密丛双层株型 = fan 发射〔密丛 96 卡弓垂拱喷泉姿——
 * 差分①〕→ 秆 rank 错位选取 + ladder 丛心区基点〔零 rng——差分②〕→ 秆
 * 管游走 + 秆顶穗面卡候选全量生成（序长/开展角 2 rng——不读 preset；裸
 * 秆/不分枝两循环零迭代零 rng）→ preset 消费后映射（default 葶系统全链
 * 保留 ∥ foliage 葶系统全链路由关闭——scapeClosesAtAlt true 标准型）→
 * LOD 发射计划（档位只改发射）→ 两段式卡烘焙（Y 域权重）→ minY 贴地**。
 * profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径）；level
 * 缺省 'high'；preset 缺省 'default'（**preset 只进消费后映射，rng 消费
 * 次数与 preset 无关**——miscanthusShapeProfile 模块头设计①②③④）。
 */
export function buildMiscanthusGeometry(
  rng: () => number,
  profile: HerbShapeProfile = MISCANTHUS_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: MiscanthusCardPresetId = 'default',
): MiscanthusGeometryResult {
  const lod = lodPlanFor(level);
  const isDefault = preset === 'default';
  /** default = 葶系统全链发射；foliage = 全链关闭（候选照常生成——rng 恒等） */
  const emitScapeSystem = isDefault;
  const tubeRadial = lod.tubeRadial > 0 ? lod.tubeRadial : profile.scape.radial;
  const inflo = MISCANTHUS_PLUME_PARAMS;

  const tube: BarkSink = { pos: [], nrm: [], uv: [] };
  const placements: MiscanthusCardPlacement[] = [];
  const fans: MiscanthusFanRecord[] = [];
  const scapes: MiscanthusScapeRecord[] = [];
  const segs = profile.scape.segs;

  // ── 全株形态参数（heightDomain 域 + 基相——各 1 次 rng）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!; // 1
  const phase0 = rng() * Math.PI * 2; // 1

  // ── fan 发射（分蘖密丛：方位均分 + asymmetry 抖动 + 基盘圆域近心散布）──
  for (let i = 0; i < profile.fanCount; i++) {
    const az = phase0 + (i / profile.fanCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * FAN_AZ_GAIN); // 1
    const originR = profile.fanBaseRadius * totalHeight * (FAN_ORIGIN_NEAR + (1 - FAN_ORIGIN_NEAR) * rng()); // 1
    const spreadDeg = profile.fanSpreadMin + rng() * profile.fanSpreadSpan; // 1
    const spread = THREE.MathUtils.degToRad(spreadDeg);
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const outward = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    /** fan 内叶尖集（3D 真包络半径 + 水平外沿派生——canopy 簇表半径源 +
     *  Low 壳卡宽幅基；跨档恒等）；叶轴倾角 = fan 平面内角位 × GAIN + 逐叶
     *  俯仰抖动（芒草 5 draw 谱的俯仰位） */
    const leafTips: THREE.Vector3[] = [];
    for (let j = 0; j < profile.fanLeafCount; j++) {
      const width = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight; // 1 宽域
      const length = width * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1 长宽比域
      // 扇内方位偏移：总展开角内均布 + 小抖动（分蘖叶列的叶位序）
      const leafAz = -spread / 2 + ((j + 0.5) / profile.fanLeafCount) * spread + jitter(rng, FAN_LEAF_AZ_JITTER); // 1
      // 俯仰：面内展开段基 tilt（fanSpread → 叶轴倾角映射）+ 逐叶俯仰抖动
      const tilt = leafAz * FAN_SPREAD_TILT_GAIN + (rng() * 2 - 1) * FAN_TILT_JITTER; // 1
      // 第 5 draw 双职能（hyl 同构零额外消费）：原始 rng 值即 aLeafRand 宿主，
      // 微尺度 = 1 ± span 同值派生（宽长同乘保 aspect 身份）
      const rand = rng(); // 1
      const micro = 1 + (rand - 0.5) * 2 * FAN_MICRO_SCALE_SPAN;
      const roll = (rand - 0.5) * 2 * FAN_LEAF_ROLL_BAND; // 滚转从动收敛带——零独立 rng
      // 拱垂段（曲线族升级差分①：外向 + 垂向联合位移——尖端段方向垂向分量
      // 为负 ⇒ 叶尖垂向地面读向〔喷泉姿〕；确定性零 rng）
      const arch = outward
        .clone()
        .multiplyScalar(profile.fanArch * FAN_ARCH_OUT_GAIN * length)
        .addScaledVector(UP, -profile.fanArch * FAN_ARCH_DOWN_GAIN * length);
      placements.push(
        swordCardOf(
          origin.clone(),
          az,
          THREE.MathUtils.radToDeg(tilt),
          roll,
          width * micro,
          length * micro,
          rand,
          arch,
          i * 100 + j,
          'fanLeaf',
        ),
      );
      leafTips.push(
        origin
          .clone()
          .addScaledVector(UP, Math.cos(tilt) * length * micro)
          .addScaledVector(outward, Math.sin(tilt) * length * micro)
          .add(arch),
      );
    }
    // fan 包络半径 = 自 fan 基点最远叶尖（3D 真包络——弓垂喷泉丛的半径 ≈
    // 叶层高量级；canopy 簇表半径 + Low 壳卡半幅的派生基；跨档恒等）；水平
    // 外沿 hx = 同叶尖集的水平距离极值（弓垂丛的真实剪影宽——Low 壳宽幅基）
    let radius = 0.02;
    let hx = 0.01;
    for (const t of leafTips) {
      radius = Math.max(radius, t.distanceTo(origin));
      hx = Math.max(hx, Math.hypot(t.x - origin.x, t.z - origin.z));
    }
    fans.push({ az, origin, spread, radius, hx, outward: outward.clone() });
  }

  // ── 秆系统（scapeCount 6 支——rank 错位确定性选取 fan + ladder 丛心区
  //    基点〔双承零 rng——差分②〕；候选生成不读 preset；裸秆 + 不分枝：
  //    茎生叶/侧枝两循环零迭代零 rng——最简拓扑 = 粗管 + 秆顶穗面卡）──
  const fanStride = Math.max(1, Math.floor(profile.fanCount / profile.scape.scapeCount));
  // ladder 旋转错位（seed 依赖——每丛恒有外代秆的散布保底 + 逐株变化；零 rng）
  const ladderShift = Math.floor(posHash(phase0 * 3.7, 0.41, 0.29, CULM_R_SALT) * CULM_RADIUS_LADDER.length);
  for (let s = 0; s < profile.scape.scapeCount; s++) {
    const fanIndex = (s * (fanStride + 1)) % profile.fanCount; // rank 错位选取——零 rng
    const fan = fans[fanIndex]!;
    const scapeAz = fan.az; // 秆方位随 fan 方位（族基线：葶方位 = fan 方位）
    const hOut = new THREE.Vector3(Math.cos(scapeAz), 0, Math.sin(scapeAz));
    // 秆基点：丛心区 ladder 梯度圆域（×fanBaseRadius×h——hyl ladder 先例同构；
    // 梯距 0.30-0.94 ⇒ 秆群 ⊂ 丛心区-基盘中环；零 rng）
    const originR =
      profile.fanBaseRadius * totalHeight * CULM_RADIUS_LADDER[(s + ladderShift) % CULM_RADIUS_LADDER.length]!;
    const origin = new THREE.Vector3(Math.cos(scapeAz) * originR, 0, Math.sin(scapeAz) * originR);

    const scapeHeight = totalHeight * (profile.scape.scapeHeightMin + rng() * profile.scape.scapeHeightSpan); // 1
    const baseR = Math.max(totalHeight * profile.scape.scapeRadiusRatio, 0.0016);
    const topR = baseR * CULM_TUBE_TAPER;
    // 秆轴：自基点近铅垂抽出（外倾 CULM_LEAN_DEG 确定性）+ 低柔度微游走
    const lean = THREE.MathUtils.degToRad(CULM_LEAN_DEG);
    let d = hOut.clone().multiplyScalar(Math.sin(lean)).addScaledVector(UP, Math.cos(lean)).normalize();
    const pts: THREE.Vector3[] = [];
    const radii: number[] = [];
    let p = origin.clone();
    for (let i = 0; i <= segs; i++) {
      pts.push(p.clone());
      radii.push(baseR + (topR - baseR) * (i / segs));
      if (i < segs) {
        d.add(randUnit(rng).multiplyScalar(CULM_WANDER)).normalize(); // 2/段
        p = p.clone().addScaledVector(d, scapeHeight / segs);
      }
    }
    const top = pts[segs]!;

    // ── 侧枝管：**不分枝零侧枝**（branchCount 0 + branchT = []——FOC
    //    "culm … erect, … unbranched" 直证〔零值谱位第五例〕；穗分枝
    //    (4-)10-40(-100) 枚不建管归序内部穗面卡梳齿纹理承载〔裁定 1——
    //    mm 级径建管面数爆炸 + 远读不可辨单枝〕；循环零迭代零 rng）──

    // ── 茎生叶卡：**裸秆零卡位**（caulineLeafCount 0 + caulineLeafT = []
    //    ——FOC "leaves basal and cauline" 存在但秆高出段裸出〔S2 叶层集中
    //    于下部〕+ 茎生叶弱小归叶丛层不单独建账〔裁定 1——vs hyl 12 大值
    //    体量主体层的反对位〕；循环零迭代零 rng；零值谱位第四例）──

    // ── 秆顶穗面卡（paniclesPerScape 1 顶生直挂——序长/开展角 2 rng 是
    //    organ 组仅有的 rng 消费；仰角/微倾/双色门 posHash 零 rng；候选
    //    生成不读 preset——foliage 足额生成后不进烘焙名单）──
    for (let m = 0; m < inflo.paniclesPerScape; m++) {
      const plumeLength = totalHeight * (inflo.plumeLengthRatioMin + rng() * inflo.plumeLengthRatioSpan); // 1 序长域
      const plumeSpreadDeg = inflo.plumeSpreadMin + rng() * inflo.plumeSpreadSpan; // 1 序开展角域
      const plume = plumeCardOf(top, scapeAz, hOut, plumeLength, plumeSpreadDeg, s * inflo.paniclesPerScape + m);
      placements.push(plume);
      scapes.push({ fanIndex, az: scapeAz, origin, height: scapeHeight, points: pts, radii, plume, plumeLength, plumeSpreadDeg });
    }
  }

  // ── 管发射（default 侧——foliage 葶系统全链关闭：候选已生成、不发射；
  //    芒草差分④：Mid full 站点不降〔Mid 440 带内降管无预算对价〕+ Low
  //    降档 radial 4 × 隔站 2 = 24 面/管 × 6 = 144——**band 上界地板驱动
  //    的降档必选**〔full 300 + 壳 44 = 344 越上界 300——族内首例 Low 真
  //    降档；radial 4 = 族圆度下限保粗秆竖线剪影连续〕）──
  if (emitScapeSystem) {
    for (const scape of scapes) {
      emitBarkDomainTube(
        tube,
        thinStations(scape.points, lod.tubeStationStep),
        thinStations(scape.radii, lod.tubeStationStep),
        tubeRadial,
      );
    }
  }

  // ── 卡烘焙名单（消费后映射——preset/档位只改这里的进表位；**foliage
  //    葶系统全链路由关闭**：穗面卡候选已足额生成消费 rng，不进烘焙名单；
  //    Low 壳模式簇内叶卡不烘焙〔穗面壳全量 6——序级银白色块远读承载；
  //    真实穗面卡位姿零重派生〕〕──
  const dom = MISCANTHUS_CARD_V_DOMAINS;
  const baked: MiscanthusCardPlacement[] = lod.shellCards
    ? placements.filter((c) => c.kind === 'plume') // Low 壳卡模式：穗面壳全量（簇内叶卡不烘焙）
    : placements.filter((c) => {
        if (!isDefault && c.kind === 'plume') return false; // foliage：葶系统全链关闭
        if (lod.cardMask && c.kind === 'fanLeaf') return c.ordinal % 3 < 2; // Mid fan 掩码 j%3<2 保 2/3
        return true;
      });

  // ── Y 域（aBend 高度权重派生基——烘焙卡集 Y 域；Low 壳模式并入 fan 域）──
  let crownMinY = Infinity;
  let crownMaxY = -Infinity;
  for (const card of baked) {
    const y = card.root.y + card.dir.y * card.length * 0.5;
    crownMinY = Math.min(crownMinY, card.root.y);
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
  let plumeCards = 0;
  let newSpikeCards = 0;
  /** 卡中点 Y（aBend 高度权重——穗面卡 hw ≈ 1 归秆顶随动〔冻结接口 5〕） */
  const midYOf = (card: MiscanthusCardPlacement): number => card.root.y + card.dir.y * card.length * 0.5;
  const hwOf = (y: number): number =>
    THREE.MathUtils.clamp((y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);

  if (lod.shellCards) {
    // ── Low fan 壳卡：per fan 交叉双竖壳（fan 平面位——扇形竖剪影 + 正交位
    //    ——体量位；emitShellCardCentered 簇心竖向居中锚定；半幅 = fan 3D 真
    //    包络 × 1.05 ⇒ 壳跨 ≈ High 叶顶带〔档间 Y 轮廓连续〕；**宽幅 = hx
    //    基**〔zeph/oph 族 hx 基壳惯例：fan 真实水平外沿 × 1.4 + 拱垂外向
    //    余量 / 正交位 = max(hx × 1.25, 半幅 × 0.2)——弓垂喷泉丛剪影真宽〕；
    //    fan 叶域 v 档间 SDF 同消费；壳卡零 rng）──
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
    // ── default 穗面壳全量（银白穗冠身份 Low 保留——观穗资产判例：穗面卡
    //    本即整序大卡远读剪影，Low 壳 = 真实穗面卡位姿零重派生全量 6——
    //    vs hyl 花点壳化的子集式差分〔大卡端全量更省：子集壳损穗冠轮廓〕；
    //    High 同派生位姿零 rng ⇒ Low 双卡 rng 消费仍逐位恒等）──
    if (isDefault) {
      for (const card of baked) {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.plume.vBase, dom.plume.vTip, hwOf(midYOf(card)));
        plumeCards++;
        if (card.rand < inflo.newSpikeFraction) newSpikeCards++;
      }
    }
  } else {
    for (const card of baked) {
      const hw = hwOf(midYOf(card));
      if (card.kind === 'fanLeaf') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw);
        fanLeafCards++;
      } else {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.plume.vBase, dom.plume.vTip, hw);
        plumeCards++;
        if (card.rand < inflo.newSpikeFraction) newSpikeCards++;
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
  //    aLeafRand/aBend 恒 0；foliage 管组空〔count 0——组仍在，D15 免组
  //    膨胀〕）──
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
  if (!geometry) throw new Error('程序化资产 asset_herb_miscanthus 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  // ── canopy 收割兼容簇表（**双层株型簇表**：fan 场 8 行 level 0〔叶丛层
  //    ——弓垂喷泉丛质心低置 0.40×半径带〕+ 秆顶穗冠 6 行 level 1〔高出
  //    冠层——穗面卡中心/开展扇形外沿的银白穗冠 canopy 承载位〕；跨档/
  //    跨卡恒等：场生成不读 preset/档位；registry 行归 3c 合并面〕──
  const fanClusters = fans.map((fan) => ({
    level: 0,
    attachX: fan.origin.x,
    attachY: fan.origin.y,
    attachZ: fan.origin.z,
    cx: fan.origin.x + fan.outward.x * fan.radius * 0.1,
    cy: fan.radius * 0.4, // 弓垂喷泉丛质心低置（垂端 tip 丛高 ≈ 0.35-0.45×半径带——hem 0.45 的弓垂加深端）
    cz: fan.origin.z + fan.outward.z * fan.radius * 0.1,
    radius: fan.radius,
    dirX: fan.outward.x,
    dirY: 0,
    dirZ: fan.outward.z,
  }));
  const plumeClusters = scapes.map((scape) => {
    const card = scape.plume;
    const center = card.root.clone().addScaledVector(card.dir, card.length * 0.45);
    const horizontalReach = Math.hypot(card.dir.x, card.dir.z) * card.length + card.width / 2;
    return {
      level: 1,
      attachX: scape.origin.x,
      attachY: scape.origin.y,
      attachZ: scape.origin.z,
      cx: center.x,
      cy: center.y,
      cz: center.z,
      radius: Math.max(horizontalReach * 1.05, 0.08),
      dirX: Math.cos(scape.az),
      dirY: 0,
      dirZ: Math.sin(scape.az),
    };
  });

  return {
    geometry,
    stats: {
      tubeTriangles: (geometry.groups[0]?.count ?? 0) / 3,
      fanLeafCards,
      plumeCards,
      newSpikeCards,
      preset,
      fans: fans.map((f) => ({
        azDeg: THREE.MathUtils.radToDeg(f.az),
        originR: Math.hypot(f.origin.x, f.origin.z),
        spreadDeg: THREE.MathUtils.radToDeg(f.spread),
        radius: f.radius,
      })),
      scapes: scapes.map((s) => ({
        fanIndex: s.fanIndex,
        azDeg: THREE.MathUtils.radToDeg(s.az),
        originR: Math.hypot(s.origin.x, s.origin.z),
        height: s.height,
        branches: 0,
        plumes: inflo.paniclesPerScape,
        plumeLength: s.plumeLength,
        plumeSpreadDeg: s.plumeSpreadDeg,
      })),
      clusters: [...fanClusters, ...plumeClusters],
      totalHeight,
    },
  };
}
