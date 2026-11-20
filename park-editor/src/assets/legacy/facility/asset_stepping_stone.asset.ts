/**
 * runtime/procedural/assets/asset_stepping_stone.asset —— 程序化自然资产：汀步石
 * （T027.5 自然小物第五例——园路铺装功能轴；natural-prop family 第五消费者零扩）。
 *
 * 身份（Spec docs/research/stepping-stone-reference.md @1.0 消费摘要 #1/#3/#6）：
 * 汀步 = 浅水/草地/旱溪中间隔布设的踏脚石——**功能踏面语义**（人踩 + 步距节奏，
 * vs 置石观赏面 / 野石散布随机——族门三轴差异：功能踏面〔步行人机工程〕∥ 观赏面
 * 〔三不等群置〕∥ 散布随机〔粒径形状分工〕，体量带重叠但尺寸轴向不同：汀步以
 * **进深（行走方向短边）**为第一尺寸、置石以高为第一尺寸）。古典正宗 = 自然劈裂
 * 扁平块石（「石块较大，外形不整而上面比较平」）——不规则毛边多边形轮廓 + 层理
 * 顶面；规则方板/圆墩为现代工程主流端。步距三锚（中心距 45–70 常用 55–65 / 净缝
 * 10–30 / 高差 ≤5）为 T003 散布成链消费位记档（Spec §7——本资产不实现）。
 *
 * ── 变体机制（两级确定性，D19）────────────────────────
 * shapeFamily { size: 6 }：对象 seed → shapeSlotOf(seed, 6) 选槽（架构自动路由）
 * → build 收 morphSeedOf(assetId, slot) → mulberry32 派生形变参数。**rng 消费
 * 顺序即契约**：全部 rng 消费集中在 deriveSteppingStoneMorph（16 固定序 draw（进
 * 深/径比/出露/长宽比/微倾/倾方位/朝向/侧偏×2/毛边/顶面起伏/边缘下削/底缘收分）
 * + 每槽恒定轮廓波数 × 3 draw（频率/相位/权重）+ 每槽恒定顶面波数 × 3 draw），
 * 几何生成本体零 rng——同 morphSeed 逐位一致。params.seed 缺省回落
 * morphSeedOf(id, 0)（slot-0 锚点，field_rock 先例——无参路径 = 缓存 slot-0 路
 * 径同一块锚点石）；非槽种子回落 slot-0 谱位消费该种子（garden_rock / coreopsis
 * profileForSeed 先例同构）。
 *
 * ── 逐槽差异轴记档（形制 × 尺寸档 × 出露语境，Spec §3/摘要 #5）────────
 * 厚度-出露调和（任务书裁决位 1 指令）：全厚 T = 进深 d × 径比 r（**厚径比 1:5–
 * 1:8 = r∈[0.125,0.20] 承重锚**，Spec #6 五照片双问聚簇——照片全为板材系；槽 5
 * 圆墩 r 下段 0.11–0.125 为 Φ500×60 产品单点 r=0.12 锚的例外记档）→ 出露 E =
 * min(语境带采样, T − 0.02)（**构造钳**：出露 ≤ 全厚 − 最小埋置 2cm——垫层座置
 * 恒有埋入 +「基座不外露」）→ 埋置 B = T − E ≥ 0.02。水语境槽用大进深端
 * （0.55–0.75「石块较大」）使 T 自然落 10–20cm 全带主段（大而薄的板 = 大径板，
 * 非厚墩——「微露水面」与「扁平板状」共同成立）。
 *  槽  形制        定位（语境）                 进深 d     aspect    出露 E       径比 r        tri
 *  0  自然劈裂     水汀步·常规大石（古典正宗     0.55–0.75  1.15–1.45 0.06–0.09    0.155–0.20    432
 *     （无参锚点槽）「微露水面」#7 承重锚）      →T 0.085–0.15（全带 10–20 主段；B/T 中位 ~0.3–0.5
 *      ≈「石体大部分浸于水中，露水面稍许」）
 *  1  自然劈裂     土面步石（旱溪 3–6/草坪 2–3） 0.32–0.50  1.10–1.40 0.025–0.055 0.135–0.185   432
 *  2  自然劈裂     自然长板·大块端（长边 0.72–   0.40–0.55  1.8–2.7   0.04–0.058  0.16–0.20     432
 *     1.49「石块较大」——旱溪大块步石）
 *  3  规则方板     现代工程主流（600×300/900×300 0.30–0.50  1.8–3.0   0.02–0.045  0.14–0.175    384
 *     产品簇——同链同规格）
 *  4  规则长条板   60 厚产品档（1000–1600×400）  0.36–0.44  2.5–3.8   0.025–0.05  0.145–0.175   384
 *  5  规则圆墩     Φ500×60（日式圆飞石——土面/   0.44–0.56  1.0       0.025–0.05  0.11–0.145    256
 *     枯山水语境；直径窄带围绕产品规格）
 * 出露语境带（护栏带——槽 exposure ⊂ 语境带且两带互不相交，seed 形变不跨语境端
 * 点）：水 [0.06, 0.10]（#7 Verified）∥ 土 [0.02, 0.06]（#8 旱溪 3–6 + 草坪 2–3）。
 * 表面谱位（劈裂/剁斧/火烧/机切）归材质侧（配方/flatShading），几何侧表达 = 边缘
 * 轮廓（毛边 vs 切边——edge 带三段互不相交，见「形态护栏」）。
 *
 * ── minY/maxY 语义第五例「功能踏面」（五先例并置记档，Spec §4）──────
 * maxY = 踏面高 = 出露 E（**功能语义顶点**——水平可踏面：vs 置石观赏高 / 树桩断
 * 口）；minY = −(厚−出露) = −B（座置埋入段——**垫层构造语义**〔座浆卧置 + 基座
 * 不外露〕，非置石「生根」≥10cm 绝对强条——汀步无埋深强条，取构造层链 + 出露带
 * + 水平度三件套）。五先例并置：置石座埋（观赏高）∥ 野石球嵌（1/5–1/3 比值带）
 * ∥ 树桩根盘接地（断口顶）∥ 倒木长轴接触（≈0 沉降）∥ **汀步垫层座置 + 顶面持
 * 平（maxY=踏面高、minY=垫层底）——五者唯一带水平度强条的「人可踩水平功能面」**。
 * meta.heightRange 报**全高带（max−min = 全厚 T）**与 assetTaxonomy 实测落带口
 * 径统一（027.1 裁定）；露出高带（= 出露带 maxY 口径）记模块头工程记录。
 * **踏面水平护栏**：板体（底面 + 侧壁）严格水平座置（「安置稳固、不得拼接」——
 * 板体零倾斜），顶面微倾/微起伏/周缘下削全部由顶面场承载并钳制在小带（「上面比
 * 较平」身份 + 平整度 ≤3mm/2m 语义）：微倾 ≤2° + 顶面起伏 ≤0.022·d + 边缘下削
 * ≤0.014·d——realized 顶面 y 极差 ≤ 0.075 工程带（测试锁）。
 *
 * ── 共骨架复核结论（任务书裁决位 2——两向记档）──────────────
 * **裁定：私有实现更简，不提取共享几何工具**。027.1 预判「汀步石与景观石共骨架
 * = 共享几何工具函数〔vehicleLoft 型〕非契约层」——本资产复核**预判的前半（非
 * 契约层）成立、后半（共享几何工具）不成立**：Spec §3 证据，汀步几何读向域 =
 * 扁平板状（厚径 1:5–1:8）+ 顶面平 + 周缘薄 vs 景观石块状浑圆/棱皱——读向域差
 * 异显著；garden_rock/field_rock 的可共享候选 = deriveRockMorph 型** 3D 径向噪
 * 声位移**工具（ico/box 团块基元 → 各向异性 → 径向波 → mergeVertices），而汀步
 * 需要** 2D 轮廓挤出 + fan 径向场**管线（轮廓波/顶面条带波均 2D 波，非 3D 径向
 * 位移）——共享管线在汀步侧无真实消费点（D20.3 先有真实消费者原则），为共享而
 * 提取 = 无第二几何消费者证据。真正的共享层 = 石面噪声/材质语言（rock-grain
 * 配方——已在 facilityMaterials 层共享，本资产直复用消费）。预判否决记档：避免
 * 为共享而共享的先例价值。
 *
 * ── 形态护栏（参数域钳制，非 rng 事后过滤——沿 027.1/027.3）────────
 * **形制护栏主轴 = 轮廓噪声幅度带（edge）三段互不相交**：自然劈裂 ragged
 * [0.05, 0.11]（毛边多边形轮廓）∥ 圆墩 disc [0.006, 0.022]（产品圆度微扰）∥
 * 规则板 slab [0, 0]（**切边直棱 0 带——硬 0 常量**）——slab 恒 0 < disc 下界
 * < ragged 下界，seed 形变不跨形制端点（自然毛边 ↔ 规则切边互不相交，Spec §8
 * 「同链形制统一」护栏）。次轴：出露语境带（水/土两带互不相交，逐槽 exposure ⊂
 * 单一带）；厚径比带（槽带 ⊂ [0.11, 0.20] 包络——承重锚 1:5–1:8 主段 + disc
 * 产品端例外）；踏面水平小带（tilt/crown/rim 全小带钳制）。
 *
 * ── 材质分层表（materialIndex → 部件 → 材质）───────────────────
 * **单值材质形态**（027.3 同型——散布消费最强候选）：单基元（轮廓挤出 prism：
 * 顶面 fan + 侧壁 + 底面 fan）单材质单值返回（非数组、无 groups、无部件合并）——
 * 天然 1 draw call，成链多实例合批无组数开销；presets 换卡只换单一材质实例。
 *      0 石体（整石）——preset 消费面（唯一基调面）：facility 配方注入消费：
 *        default/ochre 卡 = **stepping-grain**（Step 2 承接评估裁定：rock-grain
 *        直复用**否决**——竖向侵蚀槽 u×34/v×2.4 在极坐标顶面帧读作放射纹 + fan
 *        极点星爆（四表面谱位无一支持）+ 矮侧面无竖直侵蚀语境（027.3 pebble
 *        读向矛盾分基面先例同构）⇒ 分基面新键：踏面平面参照各向同性麻点糙面 ×
 *        侧面弱竖纹平整面（顶糙侧平处理分离 Spec §5）× 下部湿度暗带（水线/浸水/
 *        座埋三语义合一 P1；灰青 = 青石第一石种 Spec §5 色域承接 027.1 色值链）；
 *        moss 卡 = **stepping-moss**（踩踏排除带苔覆——覆位语境链第四数据点：
 *        踏面中央排除〔低覆非零〕+ 顶面边缘富集 + 侧面水线苔藻带；rock-moss
 *        下部带/pebble-moss 上部带在汀步 uv 帧下覆位语义皆错 ⇒ 新键；苔绿基底
 *        承载苔被、排除带通道比还原灰青石本色——与 rock-moss 同源同值）。
 *        底色/糙度走材质 uniform + 按形制 flatShading（ragged 槽 true——劈裂面
 *        棱面化读向；slab/disc false——机切/剁斧平整面；flatShading 进 three
 *        program 缓存参数，与注入缓存键正交）。
 * 色卡消费（D44「冠变干不变」同则移植——**石变埋深不变**）：build 消费
 * params.preset 只改石体基调色与糙度，几何/分层/结构不变；未知卡 id 防御回落
 * default；swatch 与底色同源。卡值（027.1 色值链 + Spec §5 承接；糙度按汀步糙面
 * 防滑语义微调记档——非置石黄蜡石蜡状低糙）：
 *      default 灰青 #67707a / roughness 0.90 —— 青石板岩（汀步第一石种——灰青
 *               为主色域承接 [GR§5]，糙面防滑 #5 表面谱位）
 *      ochre   黄褐 #b08a4f / roughness 0.85 —— 黄木纹/虎皮黄碎拼系（次要色
 *               域；非蜡状光泽 → 糙度较置石 ochre 0.78 回升）
 *      moss    苔面 #7b8760 / roughness 0.95 —— 苔绿基底承载苔被（Step 2 已换
 *               stepping-moss 键：踩踏排除带苔覆——排除带通道比还原灰青石本色；
 *               swatch 与底色同源保持）
 *
 * ── uv 帧【Step 2 冻结接口——本资产苔覆键的核心依赖；Step 2 按此写配方不得改几何】──
 * 满域 [0,1]²，**v 域二分区 + 径向场 + 高度场三件套**：
 *  a) **顶/侧分区**：顶面（踏面）v ∈ [0.5, 1]；侧面+底面 v ∈ [0, 0.5)——分区线
 *     v=0.5，Step 2 按 v ≥ 0.5 分支处理踏面/侧面（顶面-侧面处理分离：踩踏糙面
 *     vs 机切/浸水侧面，Spec §5）。
 *  b) **顶面中央-边缘距离场**：顶面 v = 0.5 + 0.5·ρ，ρ = 归一径距（fan 中心
 *     ρ=0（板质心）→ 轮缘 ρ=1，片元上线性插值——fan 结构天然径向线性场，无需
 *     中间环顶点）。踩踏排除带按 v 画带：中央排除带 v∈[0.5, ~0.7]（光秃）/
 *     边缘富集带 v∈[~0.85, 1]（苔藓富集 + 周缘薄读向同域）。圆墩 = 真 ρ；方板/
 *     毛边板 = 同角缘距归一的径向场（ρ·缘距 = 中心距——uv 到边缘距离函数）。
 *  c) **侧面高度场（水线环带）**：侧面/底面 v = 0.499·(y − minY)/全高——线性于
 *     y、恒 < 0.5；水线 y=0 → v = 0.499·埋置 B/全厚 T（侧壁水线环带/浸水深色
 *     带按此画带，Spec §5 水汀步浸水分异）。
 *  d) u = atan2(x,z)/2π + 0.5 环绕（单一经线缝 u≈0/1——配方容忍环缝，先例同
 *     则）；**重力朝向天然对齐**：v 随 y 单调增（踏面恒向上——027.4 重力朝向
 *     uv 帧先例同则）。
 *
 * ── 面数账（工程记录；单槽 ≤1200 线、目标带 180–800——散布消费最强候选，
 *    027.3 同档目标带）────────────────────────────────
 * 轮廓挤出 prism：tri = 4×段数（顶 fan N + 底 fan N + 侧壁 2N）。槽 0–2 ragged
 * N=108 = 432 ／ 槽 3–4 slab N=96 = 384 ／ 槽 5 disc N=64 = 256。meta.
 * triangleCount = 432（多槽上界实数）。canonical 槽实测（探针 2026-11-03）：
 * 进深 d（局部短边构造值）= 0.730/0.410/0.508/0.399/0.401/0.484 m、maxY（出露
 * E）= 0.082/0.028/0.045/0.033/0.031/0.028 m、minY（−B）= −0.045/−0.047/
 * −0.050/−0.027/−0.030/−0.034 m、全厚 T = maxY−minY = 0.127/0.075/0.095/
 * 0.061/0.061/0.061 m、yaw 后包围盒水平长边 = 1.058/0.512/1.025/0.901/1.342/
 * 0.486 m、顶面 y 极差 = 0.037/0.014/0.016/0.006/0.020/0.007 m（≤0.075 工程
 * 带）；顶面缘法线 y 分量 ≥0.994（绕序健康面）。
 *
 * 边界：单档缺省（不声明 levels/representations；params.level 忽略——恒 high，
 * 请求他档回落本档为防御面）；每次调用 new 全部 geometry/material（所有权随
 * 调用移交调用方，缓存会 dispose，禁止模块级共享对象）；变体 jitter 不进
 * build（meta.variants 声明放置侧 scale/rotation——同链规格近齐 → scaleJitter
 * 小值 0.08；rotationJitter 180 全向——行走向摆向归散布侧消费〔错位/短曲三式
 * Spec §7 记档〕；hueJitter 不用——石色域由色卡表达）；presetSplitsGeometry
 * 不声明（色不进几何）；T003 散布成链联动（步距节奏语义）记档不实现。
 */
import * as THREE from 'three';
import { mulberry32 } from '../../../core/random';
import { DEFAULT_COLOR_PRESET_ID, morphSeedOf, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import { createFacilitySteppingMossMaterial, createFacilitySteppingStoneMaterial } from '../materials/facilityMaterials';
import type { ProceduralBuildParams } from '../types';

/**
 * 形制枚举（Spec §3 形态谱双形制——自然端与规则端）：
 * - ragged：自然劈裂/风化扁平块石（古典正宗——不规则毛边多边形轮廓 + 层理顶面）
 * - slab：规则方整板（机切直边锐棱——同链同规格产品簇）
 * - disc：规则圆墩（Φ500×60 产品端——日式圆飞石）
 * 形制护栏消费面：轮廓噪声幅度带（edge）按形制三段互不相交（§「形态护栏」）。
 */
export type StoneForm = 'ragged' | 'slab' | 'disc';

/** 槽差异轴规格（全部数值依据 = Spec @1.0 §2/§3/摘要——模块头「逐槽差异轴记档」表） */
export interface SteppingStoneSlotSpec {
  /** 形制（轮廓生成路径 + edge 带段位 + flatShading 选择） */
  form: StoneForm;
  /** 轮廓段数（结构计数——槽内恒定，tri = 4×segments、rng 消费次数随之恒等） */
  segments: number;
  /** 进深带（米）——行走向踏面短边 = 第一身份尺寸（Spec #4 进深簇；realized = 包围盒短边定尺锚） */
  depth: [number, number];
  /** 全厚径比带 T/d（Spec #6 承重锚 1:5–1:8 = [0.125, 0.20]——槽带 ⊂ 包络；disc 端产品单点例外） */
  ratio: [number, number];
  /** 出露带（米）——maxY 目标域（语境承重锚 #7 水语境 / #8 土面；构造钳 E ≤ T−0.02） */
  exposure: [number, number];
  /** 出露语境带（护栏带——槽 exposure ⊂ 此带；水 [0.06,0.10] ∥ 土 [0.02,0.06] 互不相交） */
  contextBand: [number, number];
  /** 长/进深比带（长板端 >2——长边 60–200cm 档；圆墩恒 1） */
  aspect: [number, number];
  /** 顶面微倾带（度——踏面水平护栏小带：板体座平、倾由顶面场承载） */
  tilt: [number, number];
  /** 轮廓噪声幅度带（形制护栏主轴：ragged [0.05,0.11] ∥ disc [0.006,0.022] ∥ slab [0,0] 硬 0） */
  edge: [number, number];
  /** 顶面微起伏带（进深比例——层理条带/平整度；ragged 层理读向 > slab 机切平度） */
  crown: [number, number];
  /** 顶面边缘下削带（进深比例——「周缘薄」劈裂毛边读向；规则端近 0） */
  rim: [number, number];
  /** 底缘收分带（座浆嵌固 + 基座不外露——底轮廓对质心收缩比） */
  skirt: [number, number];
  /** 中心侧偏上限（进深比例——自然块石不对称性；规则板近 0） */
  lateral: number;
  /** 轮廓波数（结构计数——槽内恒定） */
  contourWaves: number;
  /** 顶面条带波数（结构计数——槽内恒定） */
  crownWaves: number;
  /** 棱面化（ragged true——劈裂面读向；slab/disc false——机切/剁斧平整） */
  flat: boolean;
}

/** 6 槽差异轴表（见模块头「逐槽差异轴记档」——形制 × 尺寸档 × 出露语境） */
export const STEPPING_STONE_SLOTS: readonly SteppingStoneSlotSpec[] = [
  { // 槽 0 水汀步·自然劈裂块石·常规大石（古典正宗「微露水面」#7 承重锚——无参锚点槽）
    form: 'ragged', segments: 108,
    depth: [0.55, 0.75], ratio: [0.155, 0.2], exposure: [0.06, 0.09],
    contextBand: [0.06, 0.1], aspect: [1.15, 1.45], tilt: [0.2, 1.8],
    edge: [0.05, 0.11], crown: [0.01, 0.022], rim: [0.006, 0.014], skirt: [0.04, 0.1],
    lateral: 0.05, contourWaves: 3, crownWaves: 2, flat: true,
  },
  { // 槽 1 自然块石·土面步石（旱溪 3–6 / 草坪 2–3——土面出露带 #8）
    form: 'ragged', segments: 108,
    depth: [0.32, 0.5], ratio: [0.135, 0.185], exposure: [0.025, 0.055],
    contextBand: [0.02, 0.06], aspect: [1.1, 1.4], tilt: [0.2, 2.0],
    edge: [0.05, 0.11], crown: [0.01, 0.022], rim: [0.006, 0.014], skirt: [0.04, 0.1],
    lateral: 0.05, contourWaves: 3, crownWaves: 2, flat: true,
  },
  { // 槽 2 自然长板·大块端（「石块较大」长边 0.72–1.49——旱溪大块步石）
    form: 'ragged', segments: 108,
    depth: [0.4, 0.55], ratio: [0.16, 0.2], exposure: [0.04, 0.058],
    contextBand: [0.02, 0.06], aspect: [1.8, 2.7], tilt: [0.2, 1.8],
    edge: [0.045, 0.1], crown: [0.008, 0.02], rim: [0.006, 0.014], skirt: [0.04, 0.1],
    lateral: 0.05, contourWaves: 3, crownWaves: 2, flat: true,
  },
  { // 槽 3 规则方板（现代工程主流 600×300/900×300 产品簇——同链同规格）
    form: 'slab', segments: 96,
    depth: [0.3, 0.5], ratio: [0.14, 0.175], exposure: [0.02, 0.045],
    contextBand: [0.02, 0.06], aspect: [1.8, 3.0], tilt: [0.2, 1.8],
    edge: [0, 0], crown: [0.002, 0.008], rim: [0, 0.003], skirt: [0, 0.03],
    lateral: 0.015, contourWaves: 3, crownWaves: 2, flat: false,
  },
  { // 槽 4 规则长条板（60 厚产品档 1000×400–1600×400——长边端 aspect 2.5–3.8）
    form: 'slab', segments: 96,
    depth: [0.36, 0.44], ratio: [0.145, 0.175], exposure: [0.025, 0.05],
    contextBand: [0.02, 0.06], aspect: [2.5, 3.8], tilt: [0.2, 1.8],
    edge: [0, 0], crown: [0.002, 0.008], rim: [0, 0.003], skirt: [0, 0.03],
    lateral: 0.015, contourWaves: 3, crownWaves: 2, flat: false,
  },
  { // 槽 5 规则圆墩 Φ500×60（日式圆飞石——直径窄带围绕产品规格；60 厚档 T 带）
    form: 'disc', segments: 64,
    depth: [0.44, 0.56], ratio: [0.11, 0.145], exposure: [0.025, 0.05],
    contextBand: [0.02, 0.06], aspect: [1, 1], tilt: [0.2, 1.2],
    edge: [0.006, 0.022], crown: [0.002, 0.008], rim: [0, 0.003], skirt: [0, 0.03],
    lateral: 0.02, contourWaves: 3, crownWaves: 2, flat: false,
  },
];

/** 单张角向/条带波（确定性正弦分量——轮廓与顶面场的连续函数分量） */
export interface SteppingStoneWave {
  freq: number;
  phase: number;
  weight: number;
}

/** 一块汀步石的形态参数全集（deriveSteppingStoneMorph 产物——纯数据，测试护栏消费面） */
export interface SteppingStoneMorph {
  slot: number;
  form: StoneForm;
  /** 进深 d（行走向短边——realized 包围盒短边定尺锚） */
  depth: number;
  /** 长宽比（长边/进深） */
  aspect: number;
  /** 全厚径比 r = T/d（承重锚构造：T = d·r 逐位命中槽带） */
  ratio: number;
  /** 全厚 T = d·r（构造和 = 出露 + 埋置） */
  thickness: number;
  /** 出露 E = min(语境带采样, T−0.02)（maxY 直接锚——构造钳保证 E ≤ T−最小埋置） */
  exposure: number;
  /** 埋置 B = T − E ≥ 0.02（minY = −B 构造锚——垫层座置段） */
  embed: number;
  /** 顶面微倾（度——板体座平，倾由顶面场承载；踏面水平护栏小带） */
  tiltDeg: number;
  /** 顶面场倾斜方位（弧度） */
  tiltAzimuth: number;
  /** 绕 Y 随机朝向（弧度——行走向随机；成链摆向归散布侧） */
  yaw: number;
  offsetX: number;
  offsetZ: number;
  /** 轮廓噪声幅度（形制护栏钳制后的段位域内值——slab 恒 0） */
  edgeAmp: number;
  /** 顶面微起伏幅度（进深比例——层理/平整度小带） */
  crownAmp: number;
  /** 顶面边缘下削幅度（进深比例——周缘薄读向） */
  rimDip: number;
  /** 底缘收分比（座浆嵌固——底轮廓对质心收缩） */
  skirt: number;
  /** 轮廓角向波（毛边多边形轮廓——ragged/disc 消费；slab 幅度恒 0 值仍消费保序） */
  contourWaves: SteppingStoneWave[];
  /** 顶面条带波（层理起伏——沿进深向 1D 波） */
  crownWaves: SteppingStoneWave[];
}

/** 最小埋置（米）——构造钳 E ≤ T − EMBED_MIN（垫层座置恒有埋入 +「基座不外露」） */
export const MIN_EMBED = 0.02;

const TAU = Math.PI * 2;
const lerp = (band: readonly [number, number], t: number): number => band[0] + t * (band[1] - band[0]);

/**
 * (slot, seed) → 形态参数（纯函数；**rng 消费顺序即契约**）：16 固定序 draw（进深/
 * 径比/出露/长宽比/微倾/倾方位/朝向/侧偏×2/毛边/顶面起伏/边缘下削/底缘收分）+
 * 每槽恒定轮廓波数 × 3 draw（频率/相位/权重）+ 每槽恒定顶面波数 × 3 draw——同
 * seed 同结果逐位一致。全厚 T = d·r 构造锚（厚径比逐位命中槽带）；出露 E =
 * min(语境带 lerp, T − MIN_EMBED) 构造钳（正埋置恒成立）；埋置 B = T − E。全部
 * 形变参数经槽规格带 lerp 派生 = **参数域钳制**（形态护栏非事后过滤）。
 */
export function deriveSteppingStoneMorph(slot: number, seed: number): SteppingStoneMorph {
  const spec = STEPPING_STONE_SLOTS[Math.min(Math.max(slot, 0), STEPPING_STONE_SLOTS.length - 1)]!;
  const rng = mulberry32(seed);
  const depth = lerp(spec.depth, rng());
  const ratio = lerp(spec.ratio, rng());
  const thickness = depth * ratio; // 全厚构造锚（T/d 逐位命中槽 ratio 带）
  const exposureRaw = lerp(spec.exposure, rng());
  const exposure = Math.min(exposureRaw, thickness - MIN_EMBED); // 构造钳：出露 ≤ 全厚 − 最小埋置
  const embed = thickness - exposure; // ≥ MIN_EMBED 恒成立
  const aspect = lerp(spec.aspect, rng());
  const tiltDeg = lerp(spec.tilt, rng());
  const tiltAzimuth = rng() * TAU;
  const yaw = rng() * TAU;
  const offsetX = (rng() * 2 - 1) * spec.lateral;
  const offsetZ = (rng() * 2 - 1) * spec.lateral;
  const edgeAmp = lerp(spec.edge, rng()); // slab 槽带 [0,0] → 恒 0（切边直棱 0 带）
  const crownAmp = lerp(spec.crown, rng());
  const rimDip = lerp(spec.rim, rng());
  const skirt = lerp(spec.skirt, rng());
  const contourWaves: SteppingStoneWave[] = [];
  for (let k = 0; k < spec.contourWaves; k++) {
    contourWaves.push({
      // 低频多边形大形（~2–4）↔ 高频毛边细糙（~5–7）混采。**族内纪律偏离记档
      // （B7-F3 裁定）**：连续带采样 ⇒ 频率非整数 ⇒ 闭合轮廓 θ=0/2π 缝处半径调制
      // 相位不连续（stump/deadwood 轮廓波取整数频率保 θ 缝连续——族内纪律）。
      // 有意维持连续带：大形↔毛边谱连续过渡；缝位跳变经渲染复检不可辨——三 ragged
      // 槽 seam dr 0.000914/0.00528/0.02399 m 全 < 同槽毛边自然带 drP95
      // 0.02383/0.01098/0.03306 + 特写帧四类异常零发现
      // （docs/audit/quality-audit-2026-11/asset_stepping_stone/）——整数采样为
      // 可选修复未采（draw 数不变零破坏，但改频谱分布会使上述复检证据失效）。
      freq: lerp([1.8, 7.0], rng()),
      phase: rng() * TAU,
      weight: 0.6 + rng() * 0.8,
    });
  }
  const crownWaves: SteppingStoneWave[] = [];
  for (let k = 0; k < spec.crownWaves; k++) {
    crownWaves.push({
      freq: lerp([1.2, 3.6], rng()), // 沿进深归一坐标 sin(f·π·x/d)——进深向 1–4 条层理条带
      phase: rng() * TAU,
      weight: 0.6 + rng() * 0.8,
    });
  }
  return {
    slot: Math.min(Math.max(slot, 0), STEPPING_STONE_SLOTS.length - 1),
    form: spec.form,
    depth, aspect, ratio, thickness, exposure, embed,
    tiltDeg, tiltAzimuth, yaw, offsetX, offsetZ,
    edgeAmp, crownAmp, rimDip, skirt, contourWaves, crownWaves,
  };
}

/** 轮廓角向波归一值 ∈ [−1,1]（Σw·sin / Σw——半径调制连续函数） */
function contourWaveSum(morph: SteppingStoneMorph, theta: number): number {
  let s = 0;
  let wsum = 0;
  for (const w of morph.contourWaves) {
    s += w.weight * Math.sin(w.freq * theta + w.phase);
    wsum += w.weight;
  }
  return wsum > 0 ? s / wsum : 0;
}

/** 顶面条带波归一值 ∈ [−1,1]（沿进深向 1D——层理条带垂直板长向） */
function crownWaveSum(morph: SteppingStoneMorph, xLocal: number): number {
  let s = 0;
  let wsum = 0;
  for (const w of morph.crownWaves) {
    s += w.weight * Math.sin(w.freq * Math.PI * (xLocal / morph.depth) + w.phase);
    wsum += w.weight;
  }
  return wsum > 0 ? s / wsum : 0;
}

/** smoothstep（确定性钳制平滑——rim 边缘下削的径向衰减） */
function smoothstep(a: number, b: number, t: number): number {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
}

/** 顶面场（局部系，中心化前）：层理条带 + 线性微倾（板体座平、倾由场承载）− 周缘下削 */
function topField(
  morph: SteppingStoneMorph,
  xLocal: number,
  zLocal: number,
  rho: number,
): number {
  const crown = morph.crownAmp * morph.depth * crownWaveSum(morph, xLocal);
  const tiltPlane = Math.tan((morph.tiltDeg * Math.PI) / 180)
    * (xLocal * Math.cos(morph.tiltAzimuth) + zLocal * Math.sin(morph.tiltAzimuth));
  const rim = morph.rimDip * morph.depth * smoothstep(0.55, 1, rho);
  return crown + tiltPlane - rim;
}

/**
 * 石体几何生成（零 rng——morph 参数纯消费）：2D 轮廓（三形制路径：ragged 角向波
 * 调制椭圆 / slab 矩形周长均匀采样直边 / disc 圆 + 圆度微扰）→ 定尺（统一缩放至
 * 包围盒短边 = 进深 d——field_rock 定尺范式同构）→ 顶面场（层理 + 微倾 + 周缘
 * 下削；场值归顶使顶面最高点 = maxY 锚）→ 轮廓挤出 prism（顶 fan + 侧壁 + 底
 * fan；底缘 skirt 收缩；顶/侧 uv 分区所需硬边 = 独立顶点不焊接）→ yaw 绕质心
 * 旋转 + 侧偏 → maxY = E / minY = −B 构造平移（底面平面精确落 −B）→ uv 重建
 * （v 二分区 + 径向场 + 高度场——见模块头冻结契约）→ 法线。
 */
function buildSteppingStoneGeometry(morph: SteppingStoneMorph, spec: SteppingStoneSlotSpec): THREE.BufferGeometry {
  const N = spec.segments;
  const halfDepth = morph.depth / 2; // 局部 x 半轴（进深短向）
  const halfLong = (morph.depth * morph.aspect) / 2; // 局部 z 半轴（长向）

  // ── 2D 轮廓（局部系，未 yaw）：三形制路径 ──────────────────────────
  const contourX = new Float64Array(N);
  const contourZ = new Float64Array(N);
  if (spec.form === 'slab') {
    // 矩形直棱：周长弧长精确参数化（N 点沿周长均匀——直边插值点共线 = 切边直棱 realized）
    const longSide = morph.depth * morph.aspect; // z 向边长
    const shortSide = morph.depth; // x 向边长
    const perim = 2 * (longSide + shortSide);
    for (let i = 0; i < N; i++) {
      const arc = (i / N) * perim; // 弧长位置（边序：+x → +z → −x → −z 环向）
      let x = 0;
      let z = 0;
      if (arc < longSide) { x = halfDepth; z = -halfLong + arc; }
      else if (arc < longSide + shortSide) { const t = arc - longSide; x = halfDepth - t; z = halfLong; }
      else if (arc < 2 * longSide + shortSide) { const t = arc - longSide - shortSide; x = -halfDepth; z = halfLong - t; }
      else { const t = arc - 2 * longSide - shortSide; x = -halfDepth + t; z = -halfLong; }
      contourX[i] = x;
      contourZ[i] = z;
    }
  } else {
    // ragged / disc：角向均匀 + 半径调制（毛边多边形 / 产品圆度微扰）
    for (let i = 0; i < N; i++) {
      const theta = (i / N) * TAU;
      const s = 1 + morph.edgeAmp * contourWaveSum(morph, theta); // ∈ [1−amp, 1+amp]
      contourX[i] = Math.cos(theta) * halfDepth * s;
      contourZ[i] = Math.sin(theta) * halfLong * s;
    }
    // 定尺：统一缩放至包围盒短边 = 进深 d（保比例；slab 矩形构造恒等无需缩放）
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < N; i++) {
      minX = Math.min(minX, contourX[i]); maxX = Math.max(maxX, contourX[i]);
      minZ = Math.min(minZ, contourZ[i]); maxZ = Math.max(maxZ, contourZ[i]);
    }
    const shortExtent = Math.min(maxX - minX, maxZ - minZ);
    if (shortExtent > 1e-9) {
      const scale = morph.depth / shortExtent;
      for (let i = 0; i < N; i++) {
        contourX[i] *= scale;
        contourZ[i] *= scale;
      }
    }
  }

  // ── 质心（fan 中心 + 旋转/收缩中心）───────────────────────────────
  let cx = 0;
  let cz = 0;
  for (let i = 0; i < N; i++) {
    cx += contourX[i];
    cz += contourZ[i];
  }
  cx /= N;
  cz /= N;

  // ── 顶面场（局部系）：缘点场值（ρ=1 满下削）+ 质心场值（ρ=0）+ 归顶平移 ──
  const fieldRim = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    fieldRim[i] = topField(morph, contourX[i] - cx, contourZ[i] - cz, 1);
  }
  const fieldCenter = topField(morph, -cx, -cz, 0);
  let fieldMax = fieldCenter;
  for (let i = 0; i < N; i++) fieldMax = Math.max(fieldMax, fieldRim[i]);
  // 归顶：顶面最高点场值 → 0（maxY = E 构造锚精确化；底面 y = −T 平面 → minY = −B 精确）

  // ── 姿态（局部 → 世界）：yaw 绕质心 + 侧偏；y = 场值（归顶后）与底 −T ──────
  const cosYaw = Math.cos(morph.yaw);
  const sinYaw = Math.sin(morph.yaw);
  const worldX = new Float64Array(N);
  const worldZ = new Float64Array(N);
  const worldBX = new Float64Array(N); // 底缘环（skirt 收缩）
  const worldBZ = new Float64Array(N);
  const shrink = 1 - morph.skirt;
  for (let i = 0; i < N; i++) {
    const lx = contourX[i] - cx;
    const lz = contourZ[i] - cz;
    worldX[i] = lx * cosYaw - lz * sinYaw + cx + morph.offsetX * morph.depth;
    worldZ[i] = lx * sinYaw + lz * cosYaw + cz + morph.offsetZ * morph.depth;
    const bx = lx * shrink;
    const bz = lz * shrink;
    worldBX[i] = bx * cosYaw - bz * sinYaw + cx + morph.offsetX * morph.depth;
    worldBZ[i] = bx * sinYaw + bz * cosYaw + cz + morph.offsetZ * morph.depth;
  }
  const centerX = cx + morph.offsetX * morph.depth;
  const centerZ = cz + morph.offsetZ * morph.depth;

  // ── 组装（5N 顶点布局：顶心 N + 顶缘 N + 侧上 N + 侧下(=底缘) N + 底心 N）──
  const positions = new Float32Array(5 * N * 3);
  const uvs = new Float32Array(5 * N * 2);
  const index = new Uint32Array(4 * N * 3);
  // 归顶后顶面最高点场值 = 0 → +E 平移后 = E（maxY 构造锚）；底面平面 = E−T = −B（minY 构造锚）
  const yBottom = morph.exposure - morph.thickness;

  for (let i = 0; i < N; i++) {
    const yRim = fieldRim[i] - fieldMax + morph.exposure; // 顶缘/侧上缘共位同 y（uv 分区所需独立顶点）
    // [0,N) 顶面心副本（v=0.5；u = 扇区两缘均值——缝处理）
    positions[i * 3] = centerX;
    positions[i * 3 + 1] = fieldCenter - fieldMax + morph.exposure;
    positions[i * 3 + 2] = centerZ;
    uvs[i * 2] = 0; // 占位（扇区均值在 u 预计算后回填）
    uvs[i * 2 + 1] = 0.5;
    // [N,2N) 顶面缘（v=1）
    positions[(N + i) * 3] = worldX[i];
    positions[(N + i) * 3 + 1] = yRim;
    positions[(N + i) * 3 + 2] = worldZ[i];
    uvs[(N + i) * 2] = 0; // 占位（θ 预计算后回填）
    uvs[(N + i) * 2 + 1] = 1;
    // [2N,3N) 侧壁上缘（v = 高度场 < 0.5）
    positions[(2 * N + i) * 3] = worldX[i];
    positions[(2 * N + i) * 3 + 1] = yRim;
    positions[(2 * N + i) * 3 + 2] = worldZ[i];
    uvs[(2 * N + i) * 2] = 0;
    uvs[(2 * N + i) * 2 + 1] = 0; // 占位（minY/maxY 归一后回填）
    // [3N,4N) 侧壁下缘 = 底 fan 缘（v=0）
    positions[(3 * N + i) * 3] = worldBX[i];
    positions[(3 * N + i) * 3 + 1] = yBottom;
    positions[(3 * N + i) * 3 + 2] = worldBZ[i];
    uvs[(3 * N + i) * 2] = 0;
    uvs[(3 * N + i) * 2 + 1] = 0;
    // [4N,5N) 底面心副本（v=0）
    positions[(4 * N + i) * 3] = centerX;
    positions[(4 * N + i) * 3 + 1] = yBottom;
    positions[(4 * N + i) * 3 + 2] = centerZ;
    uvs[(4 * N + i) * 2] = 0;
    uvs[(4 * N + i) * 2 + 1] = 0;
  }

  // ── uv 预计算：θ 环绕 u（缘/底环）+ 心副本扇区均值 + 侧壁高度场 ──────────
  const thetaU = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    thetaU[i] = Math.atan2(worldX[i], worldZ[i]) / TAU + 0.5; // u ∈ [0,1) 环绕单缝
    const thetaB = Math.atan2(worldBX[i], worldBZ[i]) / TAU + 0.5;
    uvs[(N + i) * 2] = thetaU[i];
    uvs[(2 * N + i) * 2] = thetaU[i]; // 侧上缘与顶面缘共位同 u
    uvs[(3 * N + i) * 2] = thetaB; // 底环（skirt 收缩不改变方位语义）
  }
  for (let i = 0; i < N; i++) {
    const next = (i + 1) % N;
    uvs[i * 2] = meanU(thetaU[i], thetaU[next]); // 顶心副本 u = 扇区两缘均值（缝 wrap 处理）
    uvs[(4 * N + i) * 2] = meanU(thetaU[i], thetaU[next]); // 底心副本同扇区
  }
  const totalH = morph.thickness; // realized 全高 = 全厚（归顶 + 平底构造精确）
  for (let i = 0; i < N; i++) {
    const yRim = positions[(2 * N + i) * 3 + 1];
    uvs[(2 * N + i) * 2 + 1] = (0.499 * (yRim - yBottom)) / totalH; // 侧壁高度场：下 0 → 上 <0.5（水线环带消费域）
  }

  // ── 索引：顶 fan（法线 +y 绕序）/ 底 fan（−y）/ 侧壁 2N tri（外向）────────
  for (let i = 0; i < N; i++) {
    const next = (i + 1) % N;
    // 顶面 (c, t_next, t_i)——逆 θ 序使法线朝 +y（atan2(x,z) 环向验证）
    index[i * 3] = i;
    index[i * 3 + 1] = N + next;
    index[i * 3 + 2] = N + i;
    // 底面 (bc, b_i, b_next)——与顶面反绕（法线 −y）
    index[(N + i) * 3] = 4 * N + i;
    index[(N + i) * 3 + 1] = 3 * N + i;
    index[(N + i) * 3 + 2] = 3 * N + next;
    // 侧壁 quad：(sTop_i, sTop_next, sBot_i) + (sTop_next, sBot_next, sBot_i)——外向
    index[(2 * N + 2 * i) * 3] = 2 * N + i;
    index[(2 * N + 2 * i) * 3 + 1] = 2 * N + next;
    index[(2 * N + 2 * i) * 3 + 2] = 3 * N + i;
    index[(2 * N + 2 * i + 1) * 3] = 2 * N + next;
    index[(2 * N + 2 * i + 1) * 3 + 1] = 3 * N + next;
    index[(2 * N + 2 * i + 1) * 3 + 2] = 3 * N + i;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(new THREE.BufferAttribute(index, 1));
  geometry.computeVertexNormals(); // 顶/侧独立顶点 → 盖壁硬边天然断裂；fan 缘与侧壁环内平滑
  return geometry;
}

/** 环绕 u 均值（单一经线缝 u≈0/1 的 wrap 处理——扇区跨缝时先 ±1 再均值再回卷） */
function meanU(u1: number, u2: number): number {
  let a = u1;
  let b = u2;
  if (Math.abs(a - b) > 0.5) {
    if (a < b) a += 1;
    else b += 1;
  }
  let m = (a + b) / 2;
  if (m >= 1) m -= 1;
  if (m < 0) m += 1;
  return m;
}

/** 石体色卡（preset 私有域——build 只改石体基调底材；swatch 与此同源） */
const STEPPING_STONE_PRESETS = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0x67707a, roughness: 0.9 }, // 灰青（青石板岩第一石种——027.1 色值链承接；糙面防滑）
  ochre: { color: 0xb08a4f, roughness: 0.85 }, // 黄褐（黄木纹/虎皮黄碎拼系——非蜡状 → 糙度较置石 ochre 回升）
  moss: { color: 0x7b8760, roughness: 0.95 }, // 苔面（苔绿基底承载苔被——Step 2 已换 stepping-moss 键：踩踏排除带苔覆；swatch 同源）
} as const;

/** 卡防御面：非 'ochre'/'moss' 一律默认卡（读侧归一在 resolveDeclaredPreset；build 只认本资产三卡） */
function presetCardOf(preset: string | undefined): { color: number; roughness: number } {
  if (preset === 'ochre') return STEPPING_STONE_PRESETS.ochre;
  if (preset === 'moss') return STEPPING_STONE_PRESETS.moss;
  return STEPPING_STONE_PRESETS[DEFAULT_COLOR_PRESET_ID];
}

/** seed → 槽序号（morphSeedOf 逐位比对还原；非槽种子回落 slot-0 谱位——garden_rock 先例同构） */
function slotIndexOfSeed(seed: number): number {
  for (let slot = 0; slot < STEPPING_STONE_SLOTS.length; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return slot;
  }
  return 0;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_stepping_stone',
  name: '汀步石',
  category: 'nature',
  tags: ['自然', '汀步', '步石', 'stepping stone'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 放置侧变体：同链规格近齐（工程同链同规格簇）→ scaleJitter 小值；rotationJitter 全向
  // （行走向摆向——错位/短曲三式归散布侧消费 Spec §7 记档）；hueJitter 不用——石色域由色卡表达
  variants: { scaleJitter: 0.08, rotationJitter: 180 },
  shapeFamily: { size: 6 }, // D19：6 形态槽（形制 × 尺寸档 × 出露语境——模块头逐槽差异轴记档）
  taxonomy: { category: 'nature', family: 'natural-prop' }, // 自然小物域第五消费者（零扩——枚举与配对表已有值）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '灰青', swatch: '#67707a' }, // swatch 与 STEPPING_STONE_PRESETS default 底色同源
    { id: 'ochre', label: '黄褐', swatch: '#b08a4f' }, // 卡 id 入卡 id 域（metadata-taxonomy 记档归 Step 3 接线）
    { id: 'moss', label: '苔面', swatch: '#7b8760' }, // 苔绿基底承载苔被（Step 2 已换 stepping-moss 键——踩踏排除带苔覆）
  ],
  proceduralProfile: { heightRange: { min: 0.061, max: 0.127 }, widthRange: { min: 0.429, max: 1.342 } }, // 全高（= 全厚 T，max−min——027.1 口径统一）跨 6 槽 canonical 实测带（探针 2026-11-03，模块头面数账）；露出高带（maxY 口径）= [0.028, 0.082]
  triangleCount: 432, // 多槽上界实数 = 槽 0–2（ragged N=108 = 4×108）；槽 3–4 slab 384 / 槽 5 disc 256（模块头面数账）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.preset = 色卡 id（石变埋深不变——只改石体基调底材；非本资产三卡一律默认卡）
  const card = presetCardOf(params?.preset);
  // params.level 忽略：单档 high（不声明 levels/representations；请求他档回落本档为防御面）
  const slot = slotIndexOfSeed(seed);
  const spec = STEPPING_STONE_SLOTS[slot]!;
  const morph = deriveSteppingStoneMorph(slot, seed);
  const geometry = buildSteppingStoneGeometry(morph, spec);
  // 石体材质：facility 配方消费——default/ochre = stepping-grain（rock-grain 直复用
  // 否决——极坐标顶面帧放射纹失真 ⇒ 分基面新键，模块头材质分层表记档）；moss =
  // stepping-moss（踩踏排除带苔覆——覆位语境链第四数据点新键）。底色/糙度来自
  // 色卡走材质 uniform（配方只叠加质感不接管底材语义）
  const material = params?.preset === 'moss'
    ? createFacilitySteppingMossMaterial({ color: card.color, metalness: 0, roughness: card.roughness })
    : createFacilitySteppingStoneMaterial({ color: card.color, metalness: 0, roughness: card.roughness });
  material.flatShading = spec.flat; // ragged 槽劈裂面棱面化；slab/disc 机切/剁斧平整——flatShading 进 three program 缓存参数，与注入键正交
  return { geometry, material }; // 单材质单值形态（非数组——单基元无分组，成链散布合批 1 draw call）
}
