/**
 * runtime/procedural/tree/iris/irisGeometry —— 鸢尾
 * （*Iris tectorum* Maxim.，鸢尾科 Iridaceae 鸢尾属鸡冠状附属物亚属——
 * 多年生常绿草本；FRPS 16(1):180 / FOC 16(1):180；Spec @1.0 2026-10-22 落盘、
 * 开工校验一致）CPU 几何生成器（T015.1 Step 3a，**地被/草本族首成员 +
 * 鸢尾属首例 + Iridaceae 族内首例〔第十三科——项目级新科〕+ 草本株型首证
 * （HerbShapeProfile 草案第一实例化——第四参考系：根状茎丛簇 + 基生叶扇
 * fan + 直立花葶；无木质骨架轴 / 无分枝递归 / 苞片鞘内 sequential 着花 /
 * 体量中心在基部）+ 花建账跨族第九例·草本首例（18 朵/丛簇 × 花径 10cm
 * 真比例近 1:1 花卡——T013 花卡链跨域承接首证）+ 卡序 default 盛花 ∥
 * foliage 纯叶惯例跨族第七例（**葶系统全链路由关闭型**——vs 灌木置换守恒
 * 型的草本差分：fan 叶非伴生叶、葶系统整链关闭）+ 果不建模第十八例**）。
 * 方法承接（Step 1 先例基线——工具面经 shared/ 层消费，D49 #4 禁逐物种复制）：
 * - **neriumGeometry〔灌木族最近成员——fan/卡/管发射写法参照〕**：双卡分源
 *   rng 恒等三段式设计①②③（骨架全程不读 preset + 零 rng 确定性派生 +
 *   preset 只进消费后映射）、LOD 发射计划（档位只改发射不改 rng 消费序）、
 *   朵级真比例花卡 + 单朵卡心锚定 s_c（014.10R——u = dot(卡心, 右手基宽轴)/
 *   花卡宽单源导出，signed 实数与 aLeafRand 同值双消费）、低档花面壳卡
 *   花身份保留（观花资产 Low 双卡几何互异——hibiscus/rosa 后草本首例）；
 * - **shared/ 层〔D49 #4 几何工具单源〕**：cardEmit.emitCardSpatial（卡发射
 *   ——u 语义按卡种分域：fan 叶/葶系统卡 = 横向 0–1 空间坐标〔uPhase=false〕/
 *   花卡 = 卡心横向锚 s_c〔uPhase=true〕）、cardEmit.emitShellCardCentered
 *   （Low 丛簇壳卡——簇心竖向居中锚定）、barkEmit.emitBarkDomainTube
 *   （葶管/侧枝管——**皮域 v ∈ [6.0, 6.97] 逐管归一弧长原样消费**：本资产
 *   四域卡组把葶管域锚在灌木皮域同址〔见 uv 契约节裁定〕，工具零改动零
 *   复制）、treeGeometryMath（UP/jitter/randUnit/posHash/thinStations——
 *   确定性与 rng 派生原语）。
 *
 * ── 骨架语言（草本第四参考系——Step 1 裁定 3 四轴结论的几何落地）──
 *   **根状茎丛簇 = fanCount 个 fan 自基盘圆域发射**（fanBaseRadius×整株高
 *   圆域内散布〔近心密集〕+ 方位均分 + clumpAsymmetry 抖动——二歧分枝 fan
 *   间散布的丛簇机制侧；**无木质干轴**：fan 即结构——叶片 equitant 套迭互撑）；
 *   每 fan = fanLeafCount 枚**大型真比例剑叶卡**自基盘放射成扇：fan 平面 =
 *   过基点的竖直面（方位 = fan 方位角——equitant 套迭 2 列基生成扇的方位全周
 *   分布），叶轴在 fan 平面内自铅垂向两侧展开（fanSpread 总展开角 72–98° 域
 *   抽样 + fan 内均布 + 小抖动）+ **fanArch 外弯拱**（叶尖沿 fan 外向的确定性
 *   外弓——「稍弯曲」读向的曲率侧；叶轴展开 + 尖端外弓两段共构 fan 姿态）；
 *   **花葶 = scapeCount 支自 fan 基点抽出的近等高直立单轴**（scapeHeight
 *   比率域 × 整株高——近等高竖线穿插；葶分配到 fan = **rank 错位确定性选取
 *   零 rng**：scape k → fan[(k × (⌊fanCount/scapeCount⌋ + 1)) % fanCount]
 *   ——fan 发射序确定性规则，不消费 rng）；葶上构件：侧枝管 branchCount
 *   （branchT 挂点 + 短侧枝管——无递归的一次性二歧位，同拓扑 radial/segs）+
 *   茎生叶卡 caulineLeafCount（caulineLeafT 挂点 × caulineLeafScale 缩尺）+
 *   主轴苞片卡 bractCountMain（MAIN_BRACT_T 顶部采样位）+ 侧枝苞片卡
 *   （每枝 1——BRANCH_BRACT_T 顶位鞘）+ 花（**花位自苞片位零 rng 派生**：
 *   每苞 flowersPerBract 朵按位序确定性展开——rhipidia 蝎尾聚伞 sequential
 *   读向的工程位；posHash 微变零 rng）。
 *
 * ── 双卡分源 rng 消费恒等（irisShapeProfile 模块头设计①②③的几何实现，
 *    模块级承诺——草本首例「葶系统全链路由关闭型」）──
 *   ① 丛簇骨架（fan 位 / fan 内叶位 / 葶位 / 侧枝位 / 茎生叶位 / 苞片位 /
 *      花位候选）生成**全程不读 preset**——两卡源逐位同流（同 seed 同骨架；
 *      foliage 的管组空〔葶系统全链关闭〕——骨架 rng 流恒等以闭包计数锁）；
 *   ② **葶分配零 rng**（rank 错位选取）+ **花位零 rng 派生**（自苞片位按
 *      位序 + posHash 确定性散列——花俯角/方位微变全零 rng）；
 *   ③ preset 差异全部落在「消费后映射」：default = 葶系统全链保留（葶管 +
 *      侧枝管 + 茎生叶卡 + 苞片卡 + 花位 → 朵级花卡）；foliage = **葶系统
 *      全链路由关闭**（fan 叶卡恒全——常绿宿存叶扇为持存结构，营养株/花后
 *      态读向；葶系统候选足额生成消费 rng 后不进 buffer）；对账不变量：
 *      **default.卡面 71 = foliage.卡面 35 + 葶系统卡面 36**（茎生叶 6 +
 *      苞片 12 + 花 18——结构性差分账目；vs 灌木置换守恒型：草本 fan 叶非
 *      伴生叶、无 1:1 置换语义——双卡总面互异型记档）；**preset 维零
 *      profile 字段**（HerbShapeProfile 无 preset 寻址路径——schema 封闭）。
 *
 * ── 卡语言（1 卡 = 1 枚真比例剑叶 ∥ 1 卡 = 1 枚绿鞘苞片 ∥ 1 卡 = 1 朵三层
 *    花被大花）──
 *   剑叶卡（fan 基生叶 ∥ 葶生茎生叶同构缩尺）：真比例 1:1（卡宽 =
 *   leafWidthRatio 域 × 整株高涌现值 ≈ 0.020–0.029m ⊂ 真叶宽 2–3cm 主窗；
 *   卡长 = 宽 × leafAspect 域 12.5–15.0 ≈ 0.25–0.43m ⊂ 真叶长典型带
 *   30–45cm——allometric 定比，config 注记档）；卡内剑形轮廓/中部略宽纺锤
 *   加宽/平行纵脉/黄绿两色调归 3b SDF。根边坐 fan 基点（v = 域基端 = 叶基），
 *   叶轴 fan 平面内展开 + 尖端 fanArch 外弓（确定性零 rng）+ 宽轴滚转
 *   ±0.3 rad（套迭 2 列的出面配额）。
 *   苞片卡：绝对尺度（bractLength 0.050–0.075 × bractWidth 0.020–0.025m
 *   ——「苞片绿色草质大型鞘、蕾期似第二层叶」的尺度基）；根边坐宿主轴面，
 *   叶轴沿轴上伸外张 22–50° + 尖端外张——绿剑鞘读向。
 *   朵级花卡（1 卡 = 1 朵三层花被大花整冠面——真比例近 1:1 直绘）：**卡宽
 *   单值 IRIS_FLOWER_CARD_W_MID = 0.12m**（花径主锚 10cm + billboard 余量
 *   ——冻结接口 1），方卡、**卡心居中锚定**（root 语义 = 卡心——花被冠面
 *   视觉重心）；花位 = 苞片位零 rng 派生（花被管 perianthTubeLength 位序
 *   上移 + 近贴葶 pedicelLength 域内外向偏移——rhipidia sequential 位序）；
 *   花面法线 = 外向水平基 × 俯角 8–22°（垂瓣反折下垂的朵级俯读向——
 *   posHash 零 rng）；**垂瓣/旗瓣双层异姿态 SDF 表达归 3b**（裁定 4 新语言
 *   位——本侧只保证花卡域存在与卡心锚定）；u = 卡心横向锚 s_c（014.10R——
 *   s_c = dot(卡心, 右手基宽轴)/IRIS_FLOWER_CARD_W_MID，与 aLeafRand 同值
 *   双消费，signed 实数）。
 *
 * ── uv 契约（冻结接口 2——四域卡组：草本三卡种 + 葶管对灌木三域卡的扩展；
 *    **管域锚在 [6.0, 6.97] 灌木皮域同址**——裁定记档：shared/barkEmit 的
 *    皮域 v 归一映射 [6.0, 6.97] 是冻结发射位模式〔D49 #4 禁复制禁改写〕，
 *    本资产管域锚同址、花卡域上移至第四段 [7.0, 9.95]——四域单调可分：
 *    v < 3 ⇔ fan 叶卡 / 3 ≤ v < 6 ⇔ 葶系统卡〔茎生叶 + 苞片〕/ 6 ≤ v < 7 ⇔
 *    葶管 / v ≥ 7 ⇔ 花卡；3b 材质按组域门控，深度材质可纯 v 域路由）──
 *   - **fan 叶域 v ∈ [0.0, 2.97]**（卡根〔叶基〕0.0 → 卡尖 2.97）：u = 卡内
 *     横向 0–1 空间坐标（族级跨族契约）；
 *   - **葶系统卡域 v ∈ [3.0, 5.95]**（茎生叶卡 + 苞片卡共用——绿剑卡同构
 *     双消费，色差经 3b aLeafRand/域门控区分）：u = 卡内横向 0–1 空间坐标；
 *   - **葶管域 v ∈ [6.0, 6.97]**（emitBarkDomainTube 原生——逐管归一弧长
 *     单调）：葶管绿归 3b 域色（无枝龄门控——「花茎光滑」单色直读）；
 *   - **花卡域 v ∈ [7.0, 9.95]**：u = 卡心横向锚 s_c（signed 实数 6 顶点
 *     同值 = aLeafRand 同值双消费）；
 *   - aLeafRand = 逐卡变奏宿主（fan 叶/葶系统卡 ∈ [0,1)；花卡 = signed 锚
 *     同值双消费；管组恒 0）；aBend 卡内根→尖非降（emitCardSpatial 家族
 *     公式——薄叶大摆幅档归 3b uniforms 消费）；aSeed = 实例级个体相位
 *     （Runtime/D20.4 注入，几何零提供）。
 *
 * ── 拓扑预算（irisShapeProfile 模块头算术摘要——本模块 + Structure/Lod
 *    分件快照锁）──
 *   fan 叶卡 = fanCount 5 × fanLeafCount 7 = **35**（真比例剑叶卡——无密度
 *   采样无存活映射，fan 即结构）；
 *   葶系统 = scapeCount 3 × [葶管 1 + 侧枝管 branchCount 2 + 茎生叶卡 2 +
 *   主轴苞片卡 2 + 侧枝苞片卡 2×1 + 花（2×2 + 2×1）= 6]；
 *   全丛簇账目 = **卡面 71（fan 叶 35 + 茎生叶 6 + 苞片 12 + 花 18）+
 *   管 9**（葶管 3 + 侧枝管 6——radial 5 × segs 4 同拓扑 = 40 tri/管；葶基
 *   贴地无底盖〔贴地面〕记档）；
 *   High 面数 = 卡面 71 × 2 + 管面 9 × 40 = 142 + 360 = **502 tri**
 *   （结构性上限 = 实测值——全结构位无存活过滤）。
 *
 * ── LOD 三档（草本候选带 lod-spec §5.3——档位只改「发射」，不改骨架决策/
 *    rng 消费序；候选照常生成）──
 *   - High = 全结构（缺省档）：管 9 × 40 = 360 + 卡 71 × 2 = 142 = **502**
 *     （default；foliage = 35 × 2 = **70**）；
 *   - Mid = **卡子集 + 花身份全量延续**（观花资产判例——hibiscus K9「花卡
 *     不掩码」）：非花卡奇偶位掩码（fan 叶 j%2<1 → 20/35；茎生叶/苞片按
 *     位序偶位 → 各 3/6）+ 花卡 18 全量 = 卡 47 × 2 = 94；**管拓扑 Mid
 *     不降**（工程记档：葶管 40 tri/管 = 5.5mm 径近景圆度下限档——降管省面
 *     ≪ 卡掩码省面且破近距圆度；Mid 总面 **454** ⊂ 草本候选带 Mid
 *     [400, 1700] 的带内适配取舍——§5.3「Mid 出带调几何重测」SOP 侧）；
 *     foliage Mid = 20 × 2 = 40（越下界结构性记档——葶系统全链关闭）；
 *   - Low = **丛簇壳卡 + 花面壳卡保留**（观花资产 Low 双卡几何互异——
 *     hibiscus/rosa 先例草本首例）：per fan 交叉双竖壳卡 2 枚（fan 平面位
 *     + 正交位——扇形竖剪影 + 体量位；fan 叶卡/葶系统卡不烘焙）+ default
 *     花面壳卡（每苞首位花 4/葶 × 3 = 12——High 花卡同派生函数零 rng）+
 *     管系统隔站抽稀（radial 4 + stationStep 2 → 16 tri/管 × 9 = 144——
 *     葶竖线身份轴的低档剪影保留）；Low default = 144 + 20 + 24 = **188**
 *     ⊂ 候选带 Low [130, 530]；Low foliage = **20**（壳卡 only——葶系统
 *     全链关闭含 Low ⇒ 越下界结构性记档）。
 *   **预算带记档（探针实测——报主代理不自行调带，§5.3 判据）**：High
 *   default 502 **< 推算带 High 下界 ~3300**（少大卡构型结构性越下界——
 *   nandina 同型：草本大卡真比例构型卡少面少属结构性，vs 灌木 3888 小卡
 *   候选）；Mid default 454 ⊂ [400, 1700] 带内；Low default 188 ⊂
 *   [130, 530] 带内；foliage 侧 High 70 / Mid 40 / Low 20 全越下界
 *   （葶系统全链关闭的结构性结果——非密度缺陷）。回写 §5.2 草本行归主
 *   代理锁定轮。
 *
 * 确定性纪律（家族纪律沿用）：全部 rng 消费为无条件固定次数——fan 位 3 +
 *   逐叶 5 + 葶高 1 + 葶游走 2×segs + 侧枝 3 + 2×segs 游走 + 苞片 6 × 4 +
 *   茎生叶 6 × 2 = 每丛簇 **393 次**（slot-0 六组合真流闭包实测锁——任何
 *   条件跳过消费都违约）；葶分配/花位派生/俯角/壳卡身份全零 rng；档间/
 *   preset 间省略发射不省略消费。原点 = 底部中心（minY 精确 = 0）；每次调用
 *   new 全部 geometry；变体 jitter（scaleJitter/rotationJitter/hueJitter）
 *   不进 build（Runtime 烘焙域）。
 * 边界：零 GLSL 字符串（材质/深度材质归 3b——入口侧只透传引用）；不修改
 *      irisShapeProfile（参数面缺陷回传主代理裁决——Step 3a 纪律）；果不
 *      建模（三判据否决第十八例）、根状茎/老鞘纤维/子房亚像素不建模、白花
 *      f. alba 承载机制否决（域外记档归族门变体线）——均见 profile 模块头。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { IRIS_SCAPE_FLOWER_PARAMS, IRIS_SLOT0_PROFILE } from './irisShapeProfile';
import type { IrisCardPresetId } from './irisShapeProfile';
import type { HerbShapeProfile } from '../herb/herbShapeProfile';
import type { ProceduralLevel } from '../../../../domain/assets';
import { UP, jitter, randUnit, posHash, thinStations } from '../shared/treeGeometryMath';
import { emitBarkDomainTube } from '../shared/barkEmit';
import type { BarkSink } from '../shared/barkEmit';
import { emitCardSpatial, emitShellCardCentered } from '../shared/cardEmit';

// ── 冻结接口 1：花卡宽米制导出（3b 材质横向归一分母单源——DAG：单源在本
//    文件、3b import 消费禁双写禁硬编码；值 = 花径主锚 0.10m〔FRPS「直径
//    约10厘米」＝ FOC "ca. 10 cm in diam." 志书主锚〕+ 0.02m billboard 余量）──

/** 花卡宽（米，单值）：朵级真比例近 1:1 直绘 + 必要 billboard 余量——
 *  = flowerDiameter 主锚 0.10 + 0.02 余量 = **0.12**（方卡 0.12 × 0.12：
 *  垂瓣尖 −5cm / 旗瓣顶 +4.5cm ⊂ ±6cm 卡半幅〔config 花器官域上界〕；
 *  3b 方案 A 横向重建 s = dot(position, normalize(cross(UP, 花面法线)))/本值
 *  的归一分母 import 消费——nerium NERIUM_FLOWER_CARD_W_MID 同型 DAG） */
const IRIS_FLOWER_CARD_W = 0.12;

/** 花卡宽米制冻结导出（Step 3a/3b 冻结接口 1——派遣简报冻结名；3b import
 *  对账） */
export const IRIS_FLOWER_CARD_W_MID = IRIS_FLOWER_CARD_W;

// ── 冻结接口 2：四域卡组 v 域分配常量导出（3b 材质按组域门控的单源——
//    域阈值 3.0 / 6.0 / 7.0；管域 [6.0, 6.97] = shared barkEmit 皮域原生
//    同址〔D49 #4 禁改写——裁定记档见模块头 uv 契约节〕）──

/** 四域卡组 v 域分配（fan 叶卡 ∥ 葶系统卡〔茎生叶+苞片〕∥ 葶管 ∥ 花卡） */
export interface IrisCardVDomains {
  /** fan 叶域 [vBase, vTip]（u = 横向 0–1 空间坐标） */
  fanLeaf: { vBase: number; vTip: number };
  /** 葶系统卡域（茎生叶 + 苞片共用；u = 横向 0–1 空间坐标） */
  scapeCard: { vBase: number; vTip: number };
  /** 葶管域（emitBarkDomainTube 原生 [6.0, 6.97]——逐管归一弧长） */
  tube: { vBase: number; vTip: number };
  /** 花卡域（u = 卡心横向锚 s_c——signed 实数 = aLeafRand 同值双消费） */
  flower: { vBase: number; vTip: number };
}

/** 四域卡组 v 域常量（冻结导出——3b 材质域门控单源；全网格 v 单调可分：
 *  v < 3 ⇔ fan 叶 / 3≤v<6 ⇔ 葶系统卡 / 6≤v<7 ⇔ 葶管 / v≥7 ⇔ 花卡） */
export const IRIS_CARD_V_DOMAINS: IrisCardVDomains = {
  fanLeaf: { vBase: 0.0, vTip: 2.97 },
  scapeCard: { vBase: 3.0, vTip: 5.95 },
  tube: { vBase: 6.0, vTip: 6.97 },
  flower: { vBase: 7.0, vTip: 9.95 },
};

// ── fan 姿态常量（工程设定——结构常数槽间恒等；profile 连续参数侧见
//    irisShapeProfile 注记档）──

/** fan 内叶角抖动（±rad——fan 平面内叶位均布的小抖动；equitant 套迭叶列的
 *  自然不齐位；每叶恰 1 次 rng） */
const FAN_LEAF_AZ_JITTER = 0.06;
/** 叶宽轴滚转带（±rad——套迭 2 列的出面配额：fan 平面内 3D 放射已由展开角
 *  承载，收敛带保留套迭同面读向；每叶恰 1 次 rng） */
const FAN_LEAF_ROLL_BAND = 0.3;
/** **fanSpread → 叶轴倾角映射增益（工程定档——探针回调记档位）**：fanSpread
 *  域语义 = 叶**尖向**散布带（「扇形放射」的读向单位——外层叶尖方向自铅垂
 *  的散布角），叶轴倾角 = fan 平面内角位 × 本增益 + fanArch 尖端外弓共构尖向
 *  ——叶轴直取全角（增益 1）时 0.30–0.43m 真比例长叶 × ±49° 倾角的水平外伸
 *  使涌现 w/h 达 1.87–1.97，**violates 等径丛簇主锚**（NC State 高幅同带
 *  0.3–0.45m Verified——profile clumpWidthRatio 1.0 的「探针核涌现 w/h 对
 *  本值，越带即回调物理轴」回路）；0.32 = 探针定档（涌现 w/h ≈ 0.95–1.2；
 *  fanSpread 槽差异经增益连续保留——疏密轴语义不损）。回调归本常数不归
 *  profile 域（fanSpread 绝对值本为工程定档 Unknown 类） */
const FAN_SPREAD_TILT_GAIN = 0.32;
/** fanArch 的尖端外弓消费系数（×叶长 ×fanArch——「稍弯曲」外弯拱的曲率侧
 *  尖端位移；确定性零 rng；0.32 = 与展开增益同档收窄〔等径回路的弓侧杠杆〕） */
const FAN_ARCH_TIP_GAIN = 0.32;
/** fan 基盘散布的近心密集因子（originR = fanBaseRadius×h×(0.15 + 0.85×rng)
 *  ——丛基收聚读向；每 fan 恰 1 次 rng） */
const FAN_ORIGIN_NEAR = 0.15;
/** 丛形方位抖动消费系数（clumpAsymmetry × 0.88——沿族先例量级） */
const FAN_AZ_GAIN = 0.88;

// ── 花葶结构常量（工程设定——「花茎光滑，高 20-40 厘米，顶部常有 1-2 个
//    短侧枝，中、下部有 1-2 枚茎生叶；苞片 2-3 枚」FRPS [1] 的工程侧）──

/** 葶轴自铅垂外倾角（度——自 fan 基点近铅垂抽出、沿 fan 外向微倾的确定性
 *  常量〔零 rng——游走提供有机变化〕；「直立单轴」读向的工程档） */
const SCAPE_LEAN_DEG = 4;
/** 葶/侧枝轴游走幅度（randUnit × 此值——光滑直立单轴的小幅游走；每段 2 次 rng） */
const SCAPE_WANDER = 0.05;
/** 葶管顶径锥度（基径 → 顶径比例——细圆截面单轴的线性收分） */
const SCAPE_TUBE_TAPER = 0.72;
/** 侧枝管：方位 = 葶外向基 ± 0.5 rad 抖动（1 rng）/ 自铅垂倾角 28–54°
 *  （1 rng）/ 长度 = 葶高 × 0.13 × (0.85 + 0.3 rng)（1 rng）/ 游走同葶 */
const BRANCH_AZ_JITTER = 0.5;
const BRANCH_TILT_MIN_DEG = 28;
const BRANCH_TILT_SPAN_DEG = 26;
const BRANCH_LEN_RATIO = 0.13;
const BRANCH_LEN_JITTER = 0.3;
/** 侧枝管起径比例（对葶管挂点径——一次性二歧短枝的细缩档） */
const BRANCH_RADIUS_RATIO = 0.7;
/** 主轴苞片挂点 t 序列（沿葶轴弧长——「苞片 2-3 枚」主轴顶部采样计划；
 *  位置确定性常量零 rng；上端 0.90 与花栈共构整株上沿——涌现带记档） */
const MAIN_BRACT_T = [0.8, 0.9] as const;
/** 侧枝苞片挂点 t（沿侧枝轴弧长——短枝顶位鞘） */
const BRANCH_BRACT_T = 0.82;
/** 苞片/茎生叶姿态常量（绿剑鞘：沿宿主轴上伸外张 + 方位抖动 + 滚转） */
const BRACT_AZ_JITTER = 0.7;
const BRACT_TILT_MIN_DEG = 22;
const BRACT_TILT_SPAN_DEG = 28;
const CAULINE_AZ_JITTER = 1.3;
const CAULINE_TILT_MIN_DEG = 35;
const CAULINE_TILT_SPAN_DEG = 30;
/** 绿剑卡宽轴滚转带（苞片/茎生叶共用——fan 叶带 0.35 略宽：非套迭列散生位） */
const SCAPE_CARD_ROLL_BAND = 0.35;
/** 苞片尖端外张位移系数（×苞长——绿鞘上伸外张读向的尖端侧；零 rng） */
const BRACT_TIP_OUT = 0.15;

// ── 花位派生常量（零 rng——rhipidia sequential 位序 + 近贴葶花梗上界）──

/** 花俯角域（度，自水平向下——垂瓣反折下垂的朵级俯读向；posHash 确定性
 *  散列，零 rng） */
const FLOWER_NOD_MIN_DEG = 8;
const FLOWER_NOD_SPAN_DEG = 14;
/** 花位自苞片位派生盐（posHash 分通道——方位微变/俯角） */
const FLOWER_AZ_SALT = 11.3;
const FLOWER_NOD_SALT = 19.7;

// ── Low 壳卡常量 ──

/** Low fan 壳卡卡高系数（×fan 真包络半径〔自基点最远叶尖〕——emitShell
 *  CardCentered 卡高 = half〔居中跨 cy ± half/2〕⇒ 卡跨 ≈ [−0.05r, +1.0r]
 *  ≈ High 叶顶带——不涨出 High bbox〔族先例同律：档间 Y 轮廓连续〕） */
const LOW_SHELL_HALF_GAIN = 1.05;
/** Low fan 壳卡竖向居中锚位（×卡高——壳基微沉 −0.05r 由 minY 贴地平移吸收） */
const LOW_SHELL_CENTER = 0.46;
/** Low fan 壳卡正交位宽比（体量位常数）；fan 平面位宽比逐 fan 派生自
 *  展开角 × 映射增益（扇形竖剪影的宽侧 = 外伸水平半幅 / 包络半径） */
const LOW_SHELL_CROSS_RATIO = 0.42;

// ── LOD 发射计划（档位只改「发射」——候选生成/rng 消费对全档照常）──

/** LOD 发射档：三档共用同一条 rng 流与同一套骨架/fan/叶位/葶系统决策 */
interface IrisLodPlan {
  /** 管径向段（High/Mid = 0 = profile.scape.radial 原值直读〔Mid 不降——
   *  近景圆度下限档，模块头记档〕；Low = 4） */
  tubeRadial: number;
  /** 管轴向站点抽取步长（1 = 全发射；2 = 隔 1 抽 1 恒保末站） */
  tubeStationStep: number;
  /** 非花卡奇偶位掩码（Mid：j % 2 < 1 + 花卡全量；High/Low false〔Low 走
   *  壳卡模式不烘焙簇内卡〕） */
  cardMask: boolean;
  /** Low 壳卡模式：fan 交叉双竖壳 + default 花面壳卡（每苞首位花）；
   *  簇内卡不烘焙（候选照常生成） */
  shellCards: boolean;
}

function lodPlanFor(level: ProceduralLevel): IrisLodPlan {
  if (level === 'high') {
    return { tubeRadial: 0, tubeStationStep: 1, cardMask: false, shellCards: false };
  }
  if (level === 'mid') {
    return { tubeRadial: 0, tubeStationStep: 1, cardMask: true, shellCards: false };
  }
  return { tubeRadial: 4, tubeStationStep: 2, cardMask: false, shellCards: true };
}

// ── 中间记录（两段式烘焙：先收集位姿 + rng 值，Y 域权重后烘焙）──

/** 卡位姿记录（fan 叶/茎生叶/苞片/花共用——烘焙阶段按 kind 路由 v 域与 u 语义） */
interface IrisCardPlacement {
  kind: 'fanLeaf' | 'cauline' | 'bract' | 'flower';
  /** 根边中点（fan 叶/茎生叶/苞片 = 卡根；**花 = 卡心**〔居中卡〕） */
  root: THREE.Vector3;
  /** 卡长轴单位向（根 → 尖；花卡 = 面内上向长轴 l） */
  dir: THREE.Vector3;
  /** 卡宽轴单位向（已滚转；花卡 = 右手基水平宽轴 w） */
  side: THREE.Vector3;
  /** 卡面法线 */
  normal: THREE.Vector3;
  /** 卡宽（米——花卡 = IRIS_FLOWER_CARD_W_MID） */
  width: number;
  /** 卡长（米） */
  length: number;
  /** 逐卡变奏（fan 叶/葶系统卡 ∈ [0,1)；花卡 = 卡心锚 s_c 同值双消费） */
  rand: number;
  /** 尖端外弓位移向（fan 叶/苞片；花/茎生叶零向量） */
  arch: THREE.Vector3;
  /** 卡序（fan 内叶序 j / 葶内位序——Mid 奇偶位掩码位；花 = bractTag×10+k
   *  ——Low 花面壳卡每苞首位〔%10 = 0〕判别位） */
  ordinal: number;
}

/** fan 记录（结构账目 + canopy 收割兼容簇表派生基） */
interface IrisFanRecord {
  /** fan 方位角（rad） */
  az: number;
  origin: THREE.Vector3;
  /** fan 展开角（rad——域抽样涌现值） */
  spread: number;
  /** fan 包络半径（自 fan 基点最远叶尖——真包络：canopy 簇表半径 + Low 壳卡
   *  半幅的派生基） */
  radius: number;
  /** fan 外向单位向（簇 dir 源） */
  outward: THREE.Vector3;
}

/** 葶记录（结构账目断言面 + 管发射数据位） */
interface IrisScapeRecord {
  /** 所属 fan 索引（rank 错位确定性选取——零 rng） */
  fanIndex: number;
  /** 涌现葶高（米） */
  height: number;
  /** 葶管站点/半径序列（发射位——跨档同源） */
  points: THREE.Vector3[];
  radii: number[];
  /** 侧枝记录（发射位） */
  branches: { points: THREE.Vector3[]; radii: number[] }[];
}

/** 生成结果：合并几何（恰 2 组：管 0 / 卡 1）+ 结构账目（测试与预算锁定消费） */
export interface IrisGeometryResult {
  geometry: THREE.BufferGeometry;
  stats: {
    /** 管组（组 0）三角数——葶管 + 侧枝管（default 侧；foliage 恒 0——
     *  葶系统全链关闭、管组空） */
    tubeTriangles: number;
    /** fan 叶卡账（Low 壳卡归账 fan 域壳卡） */
    fanLeafCards: number;
    /** 茎生叶卡账 */
    caulineLeafCards: number;
    /** 苞片卡账（主轴 + 侧枝） */
    bractCards: number;
    /** 花卡账（1 卡 = 1 朵；foliage 恒 0〔结构性保证〕；Low = 花面壳卡） */
    flowerCards: number;
    /** 消费 preset 回显（账目口径——几何路由值） */
    preset: IrisCardPresetId;
    /** fan 结构账（方位/基点半径/展开角/包络半径） */
    fans: { azDeg: number; originR: number; spreadDeg: number; radius: number }[];
    /** 葶结构账（fan 绑定/葶高/侧枝数/花数——花数 = 着花公式结构计数） */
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
 * 剑叶/苞片卡位姿构造（fan 基生叶 ∥ 葶生茎生叶 ∥ 苞片同构）：根边坐宿主
 * 基点、叶轴自铅垂展开 tiltDeg（fan 叶 = fan 平面内叶角）、方位 az、宽轴
 * 滚转 roll；面法线 = side × dir（绕向 winding·normal = +1——014.10 修复轮
 * 右手基惯例同式）。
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
  kind: IrisCardPlacement['kind'],
): IrisCardPlacement {
  const h = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
  const tilt = THREE.MathUtils.degToRad(tiltDeg);
  const dir = UP.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(h, Math.sin(tilt)).normalize();
  const side = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az)).applyAxisAngle(dir, roll).normalize();
  const normal = side.clone().cross(dir).normalize();
  return { kind, root, dir, side, normal, width, length, rand, arch: archVec, ordinal };
}

/**
 * 花位派生（**零 rng 确定性函数**——rhipidia sequential 位序的工程位；High
 * 烘焙卡与 Low 花面壳卡同派生源——档间花位一致）：
 * - 每苞 k = 0…n−1 朵：花心（= 卡心）= 苞片根 + UP×(perianthTube×(0.5 +
 *   0.6k) + 0.01)（花被管逐位序上移——sequential 开放位 + 近景冠面微抬）+
 *   外向 hF×(0.006 + 0.012k)（近贴葶花梗上界域内的位序外移——「花梗甚短」
 *   pedicel ≤1cm 读向）；
 * - 方位 = 苞片根方位 + 0.8 + k×2.1 + posHash 微变（±0.3 rad——朵位散布的
 *   确定性散列，零 rng）；
 * - 花面法线 axis = 外向水平基 × 俯角 8–22°（垂瓣反折下垂的朵级俯读向——
 *   posHash 确定性散列）；宽轴 w = (axis.z, 0, −axis.x) 右手基水平宽轴
 *   （014.10 修复轮：w×l = axis 绕向 winding·normal −1→+1；w 水平 ⇒ minY
 *   贴地平移〔纯 y 向〕不改 dot 值）；长轴 l = axis×w（面内上向——v 根→尖
 *   语义）；
 * - u = 卡心横向锚 s_c = pos·w/IRIS_FLOWER_CARD_W_MID（与 aLeafRand 同值
 *   双消费——signed 实数，消费面 hash 式安全）；
 * - ordinal = bractTag×10 + k（Low 花面壳卡的每苞首位〔k=0 ⇒ %10 = 0〕
 *   判别位；bractTag 全丛簇唯一——跨葶/主侧枝不碰撞）。
 */
function deriveFlowerPlacements(
  bractRoot: THREE.Vector3,
  count: number,
  out: IrisCardPlacement[],
  bractTag: number,
): void {
  const perianthTube = IRIS_SCAPE_FLOWER_PARAMS.perianthTubeLength;
  const hostAz = Math.atan2(bractRoot.z, bractRoot.x);
  for (let k = 0; k < count; k++) {
    const azSeed = posHash(bractRoot.x, bractRoot.y, bractRoot.z, FLOWER_AZ_SALT + bractTag * 1.7 + k * 0.9);
    const azF = hostAz + 0.8 + k * 2.1 + (azSeed - 0.5) * 0.6;
    const hF = new THREE.Vector3(Math.cos(azF), 0, Math.sin(azF));
    const pos = bractRoot
      .clone()
      .addScaledVector(UP, perianthTube * (0.5 + 0.6 * k) + 0.01)
      .addScaledVector(hF, 0.006 + 0.012 * k);
    const nodDeg =
      FLOWER_NOD_MIN_DEG + posHash(pos.x, pos.y, pos.z, FLOWER_NOD_SALT + bractTag * 2.3 + k * 1.1) * FLOWER_NOD_SPAN_DEG;
    const nod = THREE.MathUtils.degToRad(nodDeg);
    const axis = hF.clone().multiplyScalar(Math.cos(nod)).addScaledVector(UP, -Math.sin(nod)).normalize();
    const w = new THREE.Vector3(axis.z, 0, -axis.x).normalize();
    const l = axis.clone().cross(w).normalize();
    const anchorS = pos.dot(w) / IRIS_FLOWER_CARD_W_MID;
    out.push({
      kind: 'flower',
      root: pos, // 卡心（居中卡——bakeCard 花卡分支先下移半幅）
      dir: l,
      side: w,
      normal: axis,
      width: IRIS_FLOWER_CARD_W_MID,
      length: IRIS_FLOWER_CARD_W_MID,
      rand: anchorS, // u 与 aLeafRand 同值双消费（卡心锚 s_c——signed 实数）
      arch: new THREE.Vector3(0, 0, 0),
      ordinal: bractTag * 10 + k,
    });
  }
}

/** 卡烘焙（emitCardSpatial 顶点流——u 语义按卡种分域：fan 叶/葶系统卡 = 横向
 *  0–1 空间坐标〔uPhase=false〕/ 花卡 = 卡心锚 s_c〔uPhase=true，rand 与 u
 *  同值〕）；花卡 root = 卡心 ⇒ 根边先沿长轴下移半幅（居中卡）；hw = 冠内
 *  高度权重（aBend 家族公式消费） */
function bakeCard(
  pos: number[],
  nrm: number[],
  uv: number[],
  randArr: number[],
  bend: number[],
  card: IrisCardPlacement,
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
 * 主生成入口：rng（morphRng）+ shapeProfile + level + preset → 合并几何 + 账目。
 * 拓扑：**根状茎丛簇 = fan 发射 → fan 内剑叶卡扇形排布 → 葶 rank 错位选取 →
 * 葶管/侧枝管/茎生叶/苞片/花位候选全量生成（不读 preset——rng 恒等设计①）→
 * preset 消费后映射（default 葶系统全链保留 ∥ foliage 葶系统全链关闭——
 * 设计③）→ LOD 发射计划（档位只改发射）→ 两段式卡烘焙（Y 域权重）→ minY
 * 贴地**。profile 缺省 = slot-0 标准组合（锚点回落——单测直调便捷路径）；
 * level 缺省 'high'（三档同流派生）；preset 缺省 'default'（**preset 只进
 * 消费后映射，rng 消费次数与 preset 无关**——irisShapeProfile 模块头
 * 设计①②③）。
 */
export function buildIrisGeometry(
  rng: () => number,
  profile: HerbShapeProfile = IRIS_SLOT0_PROFILE,
  level: ProceduralLevel = 'high',
  preset: IrisCardPresetId = 'default',
): IrisGeometryResult {
  const lod = lodPlanFor(level);
  const isDefault = preset === 'default';
  /** default = 葶系统全链发射；foliage = 全链关闭（候选照常生成——rng 恒等） */
  const emitScapeSystem = isDefault;
  const tubeRadial = lod.tubeRadial > 0 ? lod.tubeRadial : profile.scape.radial;

  const tube: BarkSink = { pos: [], nrm: [], uv: [] };
  const placements: IrisCardPlacement[] = [];
  const fans: IrisFanRecord[] = [];
  const scapes: IrisScapeRecord[] = [];
  const segs = profile.scape.segs;

  // ── 全株形态参数（heightDomain 域 + 基相——各 1 次 rng）──
  const totalHeight = profile.heightDomain[0]! + rng() * profile.heightDomain[1]!;
  const phase0 = rng() * Math.PI * 2;

  // ── fan 发射（根状茎丛簇：方位均分 + asymmetry 抖动 + 基盘圆域散布）──
  for (let i = 0; i < profile.fanCount; i++) {
    const az = phase0 + (i / profile.fanCount) * Math.PI * 2 + jitter(rng, profile.clumpAsymmetry * FAN_AZ_GAIN); // 1
    const originR = profile.fanBaseRadius * totalHeight * (FAN_ORIGIN_NEAR + (1 - FAN_ORIGIN_NEAR) * rng()); // 1
    const spreadDeg = profile.fanSpreadMin + rng() * profile.fanSpreadSpan; // 1
    const spread = THREE.MathUtils.degToRad(spreadDeg);
    const origin = new THREE.Vector3(Math.cos(az) * originR, 0, Math.sin(az) * originR);
    const outward = new THREE.Vector3(Math.cos(az), 0, Math.sin(az));
    /** fan 内叶尖集（包络半径派生——canopy 簇表半径源 + Low 壳卡半幅基；
     *  跨档恒等）；叶轴倾角 = fan 平面内角位 × FAN_SPREAD_TILT_GAIN */
    const leafTips: THREE.Vector3[] = [];
    for (let j = 0; j < profile.fanLeafCount; j++) {
      // fan 平面内叶角：总展开角内均布 + 小抖动（equitant 2 列成扇的叶位序）
      const leafAz = -spread / 2 + ((j + 0.5) / profile.fanLeafCount) * spread + jitter(rng, FAN_LEAF_AZ_JITTER); // 1
      const width = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight; // 1
      const length = width * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1
      const roll = (rng() * 2 - 1) * FAN_LEAF_ROLL_BAND; // 1
      const rand = rng(); // 1
      // 叶轴倾角（尖向散布带 → 轴位的工程映射）+ 叶尖外弓（fanArch 曲率侧——零 rng）
      const tilt = leafAz * FAN_SPREAD_TILT_GAIN;
      const arch = outward.clone().multiplyScalar(profile.fanArch * FAN_ARCH_TIP_GAIN * length);
      placements.push(swordCardOf(origin.clone(), az, THREE.MathUtils.radToDeg(tilt), roll, width, length, rand, arch, j, 'fanLeaf'));
      leafTips.push(
        origin
          .clone()
          .addScaledVector(UP, Math.cos(tilt) * length)
          .addScaledVector(outward, Math.sin(tilt) * length)
          .add(arch),
      );
    }
    // fan 包络半径 = 自 fan 基点最远叶尖（真包络——canopy 簇表半径 + Low 壳卡
    // 半幅的派生基；跨档恒等）
    let radius = 0.02;
    for (const t of leafTips) radius = Math.max(radius, t.distanceTo(origin));
    fans.push({ az, origin, spread, radius, outward: outward.clone() });
  }

  // ── 葶系统（scapeCount 支——rank 错位确定性选取 fan；候选生成不读 preset）──
  const fanStride = Math.max(1, Math.floor(profile.fanCount / profile.scape.scapeCount));
  for (let s = 0; s < profile.scape.scapeCount; s++) {
    const fanIndex = (s * (fanStride + 1)) % profile.fanCount; // rank 错位选取——零 rng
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
    const radiusAt = (t: number): number => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return THREE.MathUtils.lerp(radii[i]!, radii[i + 1]!, idx - i);
    };
    const pointAt = (t: number): THREE.Vector3 => {
      const idx = t * segs;
      const i = Math.min(segs - 1, Math.floor(idx));
      return pts[i]!.clone().lerp(pts[i + 1]!, idx - i);
    };

    const branches: IrisScapeRecord['branches'] = [];
    for (let b = 0; b < profile.scape.branchCount; b++) {
      const t = profile.scape.branchT[b]!;
      const azB = scapeAz + jitter(rng, BRANCH_AZ_JITTER); // 1
      const tiltB = THREE.MathUtils.degToRad(BRANCH_TILT_MIN_DEG + rng() * BRANCH_TILT_SPAN_DEG); // 1
      const lenB = scapeHeight * BRANCH_LEN_RATIO * (0.85 + rng() * BRANCH_LEN_JITTER); // 1
      const hB = new THREE.Vector3(Math.cos(azB), 0, Math.sin(azB));
      let db = UP.clone().multiplyScalar(Math.cos(tiltB)).addScaledVector(hB, Math.sin(tiltB)).normalize();
      const baseRB = radiusAt(t) * BRANCH_RADIUS_RATIO;
      const topRB = baseRB * SCAPE_TUBE_TAPER;
      const ptsB: THREE.Vector3[] = [];
      const radiiB: number[] = [];
      let pb = pointAt(t).addScaledVector(db, -radiusAt(t) * 2); // 子管起点内埋父管壁
      for (let i = 0; i <= segs; i++) {
        ptsB.push(pb.clone());
        radiiB.push(baseRB + (topRB - baseRB) * (i / segs));
        if (i < segs) {
          db.add(randUnit(rng).multiplyScalar(SCAPE_WANDER)).normalize(); // 2/段
          pb = pb.clone().addScaledVector(db, lenB / segs);
        }
      }
      const pointAtB = (tb: number): THREE.Vector3 => {
        const idx = tb * segs;
        const i = Math.min(segs - 1, Math.floor(idx));
        return ptsB[i]!.clone().lerp(ptsB[i + 1]!, idx - i);
      };
      branches.push({ points: ptsB, radii: radiiB });
      // ── 侧枝苞片卡（每枝 1——绿剑鞘；绝对尺度域）+ 侧枝花位派生 ──
      const bractRootB = pointAtB(BRANCH_BRACT_T);
      const blB = IRIS_SCAPE_FLOWER_PARAMS.bractLengthMin + rng() * IRIS_SCAPE_FLOWER_PARAMS.bractLengthSpan; // 1
      const bwB = IRIS_SCAPE_FLOWER_PARAMS.bractWidthMin + rng() * IRIS_SCAPE_FLOWER_PARAMS.bractWidthSpan; // 1
      const azBrB = azB + jitter(rng, BRACT_AZ_JITTER); // 1
      const tiltBrB = BRACT_TILT_MIN_DEG + rng() * BRACT_TILT_SPAN_DEG; // 1
      const rollBrB = (rng() * 2 - 1) * SCAPE_CARD_ROLL_BAND; // 1
      const randBrB = rng(); // 1
      placements.push(
        swordCardOf(
          bractRootB, azBrB, tiltBrB, rollBrB, bwB, blB, randBrB,
          hB.clone().multiplyScalar(BRACT_TIP_OUT * blB), b, 'bract',
        ),
      );
      deriveFlowerPlacements(
        bractRootB,
        IRIS_SCAPE_FLOWER_PARAMS.bractCountBranch * IRIS_SCAPE_FLOWER_PARAMS.flowersPerBractBranch,
        placements,
        100 + s * 10 + b,
      );
    }

    // ── 茎生叶卡（caulineLeafCount × 基生叶同构缩尺——「中、下部」挂点）──
    for (let c = 0; c < profile.scape.caulineLeafCount; c++) {
      const root = pointAt(profile.scape.caulineLeafT[c]!);
      const cw = (profile.leafWidthRatioMin + rng() * profile.leafWidthRatioSpan) * totalHeight * IRIS_SCAPE_FLOWER_PARAMS.caulineLeafScale; // 1
      const cl = cw * (profile.leafAspectMin + rng() * profile.leafAspectSpan); // 1
      const azC = scapeAz + jitter(rng, CAULINE_AZ_JITTER); // 1
      const tiltC = CAULINE_TILT_MIN_DEG + rng() * CAULINE_TILT_SPAN_DEG; // 1
      const rollC = (rng() * 2 - 1) * SCAPE_CARD_ROLL_BAND; // 1
      const randC = rng(); // 1
      placements.push(swordCardOf(root, azC, tiltC, rollC, cw, cl, randC, new THREE.Vector3(0, 0, 0), c, 'cauline'));
    }

    // ── 主轴苞片卡（bractCountMain × 顶部采样位——双苞对位 ± 侧）+ 主轴花位派生 ──
    for (let m = 0; m < IRIS_SCAPE_FLOWER_PARAMS.bractCountMain; m++) {
      const t = MAIN_BRACT_T[Math.min(m, MAIN_BRACT_T.length - 1)]!;
      const bractRoot = pointAt(t);
      const bl = IRIS_SCAPE_FLOWER_PARAMS.bractLengthMin + rng() * IRIS_SCAPE_FLOWER_PARAMS.bractLengthSpan; // 1
      const bw = IRIS_SCAPE_FLOWER_PARAMS.bractWidthMin + rng() * IRIS_SCAPE_FLOWER_PARAMS.bractWidthSpan; // 1
      const azBr = scapeAz + m * Math.PI + jitter(rng, BRACT_AZ_JITTER); // 1（双苞对位 ± 侧）
      const tiltBr = BRACT_TILT_MIN_DEG + rng() * BRACT_TILT_SPAN_DEG; // 1
      const rollBr = (rng() * 2 - 1) * SCAPE_CARD_ROLL_BAND; // 1
      const randBr = rng(); // 1
      placements.push(
        swordCardOf(
          bractRoot, azBr, tiltBr, rollBr, bw, bl, randBr,
          hOut.clone().multiplyScalar(BRACT_TIP_OUT * bl), m, 'bract',
        ),
      );
      deriveFlowerPlacements(bractRoot, IRIS_SCAPE_FLOWER_PARAMS.flowersPerBractMain, placements, 200 + s * 10 + m);
    }

    scapes.push({ fanIndex, height: scapeHeight, points: pts, radii, branches });
  }

  // ── 管发射（default 侧——foliage 葶系统全链关闭：候选已生成、不发射）──
  if (emitScapeSystem) {
    for (const scape of scapes) {
      emitBarkDomainTube(tube, thinStations(scape.points, lod.tubeStationStep), thinStations(scape.radii, lod.tubeStationStep), tubeRadial);
      for (const branch of scape.branches) {
        emitBarkDomainTube(tube, thinStations(branch.points, lod.tubeStationStep), thinStations(branch.radii, lod.tubeStationStep), tubeRadial);
      }
    }
  }

  // ── 卡烘焙名单（消费后映射——preset/档位只改这里的进表位；**foliage 葶系统
  //    全链路由关闭**：茎生叶/苞片/花位候选已足额生成消费 rng，不进烘焙名单）──
  const dom = IRIS_CARD_V_DOMAINS;
  const baked: IrisCardPlacement[] = lod.shellCards
    ? placements.filter((c) => c.kind === 'flower') // Low 壳卡模式：簇内卡不烘焙（花壳在壳卡节派生）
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
  /** 卡中点 Y（aBend 高度权重——花卡 = 卡心 / 叶卡 = 根 + 半长） */
  const midYOf = (card: IrisCardPlacement): number =>
    card.kind === 'flower' ? card.root.y : card.root.y + card.dir.y * card.length * 0.5;
  const hwOf = (y: number): number =>
    THREE.MathUtils.clamp((y - crownMinY) / Math.max(0.01, crownMaxY - crownMinY), 0, 1);

  if (lod.shellCards) {
    // ── Low 丛簇壳卡：per fan 交叉双竖壳（fan 平面位——扇形竖剪影〔宽比逐
    //    fan 派生自展开角〕+ 正交位——体量位；emitShellCardCentered 簇心
    //    竖向居中锚定；半幅 = fan 真包络〔自基点最远叶尖〕× 1.05——吞并叶长
    //    + 外弓代表域（档间 Y 轮廓连续）；fan 叶域 v 档间 SDF 同消费；
    //    壳卡零 rng）──
    for (const fan of fans) {
      const half = fan.radius * LOW_SHELL_HALF_GAIN;
      const tangent = new THREE.Vector3(-Math.sin(fan.az), 0, Math.cos(fan.az));
      const shellCenter = fan.origin.clone().addScaledVector(UP, half * LOW_SHELL_CENTER);
      const hw = hwOf(shellCenter.y);
      // fan 平面位宽比 = 展开角 × 映射增益的外伸侧 + 外弓余量（扇形竖剪影的宽读向）
      const fanPlaneRatio = THREE.MathUtils.clamp(
        Math.sin((fan.spread / 2) * FAN_SPREAD_TILT_GAIN) * 1.6 + profile.fanArch * 0.3,
        0.5,
        0.85,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, tangent, half, fanPlaneRatio,
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 3.3),
        dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw,
      );
      emitShellCardCentered(
        cardPos, cardNrm, cardUv, cardRand, cardBend,
        shellCenter, fan.outward, half, LOW_SHELL_CROSS_RATIO,
        posHash(fan.origin.x, fan.origin.y, fan.origin.z, 4.7),
        dom.fanLeaf.vBase, dom.fanLeaf.vTip, hw,
      );
      fanLeafCards += 2;
    }
    // ── default 花面壳卡（花身份 Low 保留——观花资产判例草本首例：蓝紫花
    //    远读的唯一承载位；每苞首位花〔ordinal % 10 = 0〕= 4/葶 × 3 = 12；
    //    High 花卡同派生位姿零 rng ⇒ Low 双卡 rng 消费仍逐位恒等）──
    if (isDefault) {
      for (const card of baked) {
        if (card.ordinal % 10 !== 0) continue; // 每苞首位（k=0）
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
      } else if (card.kind === 'cauline') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.scapeCard.vBase, dom.scapeCard.vTip, hw);
        caulineLeafCards++;
      } else if (card.kind === 'bract') {
        bakeCard(cardPos, cardNrm, cardUv, cardRand, cardBend, card, dom.scapeCard.vBase, dom.scapeCard.vTip, hw);
        bractCards++;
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
  if (!geometry) throw new Error('程序化资产 asset_herb_iris 层合并不兼容（属性集应一致：position/normal/uv/aLeafRand/aBend）');

  // ── canopy 收割兼容簇表（fan 场扁平形态——BroadleafClusterStatsRecord 同构；
  //    跨档/跨卡恒等：fan 场生成不读 preset/档位；registry 行归 3c 合并面）──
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
        branches: s.branches.length,
        flowers:
          IRIS_SCAPE_FLOWER_PARAMS.bractCountMain * IRIS_SCAPE_FLOWER_PARAMS.flowersPerBractMain +
          profile.scape.branchCount * IRIS_SCAPE_FLOWER_PARAMS.bractCountBranch * IRIS_SCAPE_FLOWER_PARAMS.flowersPerBractBranch,
      })),
      clusters,
      totalHeight,
    },
  };
}
