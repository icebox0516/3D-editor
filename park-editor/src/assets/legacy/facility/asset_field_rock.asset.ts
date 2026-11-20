/**
 * runtime/procedural/assets/asset_field_rock.asset —— 程序化自然资产：野石
 * （T027.3 自然小物第三例——散布消费主力；natural-prop family 第三消费者零扩）。
 *
 * 身份（Spec docs/research/field-rock-reference.md @1.0 消费摘要 #1）：野石 =
 * 自然散布语义的无机石块——**无观赏面朝向、无三不等成组、姿态随机、大小混杂**
 * （与 027.1 置石的域界互补：置石 = 观赏语义，野石 = 散布语义——族门横向差异
 * 预埋）。粒径谱两段离散段：**漂石端 0.3–1.2m + 卵石端 0.02–0.2m**；砾石端
 * ≤6cm 连续覆盖归表面配方线（Style 层，裁决位 2 记档——本资产不做槽；卵石端
 * 小带离散消费〔驳岸/旱溪床〕证据成立照建，Spec §2 #6/#8）。
 *
 * ── 与 garden_rock 域界记档（任务书裁决位 8）────────────────────
 * 本资产**不复用置石槽谱数值带**（点石 0.2–0.45 / 腰石 0.5–1.5 为观赏置石带）：
 * 野石带按本 Spec 独立锚定（漂石端 = 草坪缀石 0.3–0.5 / 旱溪边石 0.5–0.8 /
 * 水冲石 0.8–1.2；卵石端 = 床面 0.1–0.25 / 驳岸 0.02–0.08）。漂石端与置石
 * 点石带数值部分重叠但**语义正交**（散布 vs 观赏，Spec 摘要 #3）；磨圆谱由
 * 置石三档（圆/中/棱）细化为沉积学四级谱（本域 Spec #5 新证）；埋深由置石
 * ≥10cm 绝对强条改为**埋入比带**（1/6–1/3，见下）。
 *
 * ── 变体机制（两级确定性，D19）────────────────────────
 * shapeFamily { size: 6 }：对象 seed → shapeSlotOf(seed, 6) 选槽（架构自动路由）
 * → build 收 morphSeedOf(assetId, slot) → mulberry32 派生形变参数。**rng 消费
 * 顺序即契约**：全部 rng 消费集中在 deriveFieldRockMorph（10 固定序 draw（粒径/
 * 高比/厚比/埋入比/倾角/倾角方位/朝向/侧偏×2/幅度）+ 每槽恒定波数 × 7 draw
 * （方向×3/频率/相位/权重）），几何生成本体零 rng——同 morphSeed 逐位一致。
 * params.seed 缺省回落 morphSeedOf(id, 0)（slot-0 锚点，garden_rock 先例——
 * 无参路径 = 缓存 slot-0 路径同一块锚点石）；非槽种子回落 slot-0 谱位消费该
 * 种子（garden_rock / coreopsis profileForSeed 先例同构）。
 *
 * ── 逐槽差异轴记档（粒径档 × 磨圆谱位 × 姿态随机，Spec #2/#3/§3）────
 * 结构性依据（Spec §3）：同语境粒径-形状分工——旱溪床小卵石圆状 ↔ 边缘大点
 * 景石棱角状（P3 双问）——**小石取浑圆读向、大石取棱角读向**为档位搭配现实
 * 结构；大水冲石（P1 顶置漂石 + [8] 水冲石）为圆状大石变体位。
 *  槽  定位（读向）              粒径带 d     磨圆谱位    基元/细分      埋入比带     tri
 *  0  草地缀石（无参锚点槽）      0.30–0.50   次棱角      Ico d4         0.17–0.25   500
 *     （[7] 草坪石 30–50cm + P2 轮廓次棱-次圆；散布主力消费位 0.05–0.5 上段）
 *  1  旱溪边石·块状/板状棱角      0.45–0.80   棱角        Box 8×8×8      0.22–0.33   768
 *     （P3 边缘点景石 50–80cm 块状/板状棱角、下部 ~1/3 埋入 + [14] 两侧点景石）
 *  2  大水冲石（顶置漂石·圆）     0.70–1.20   圆          Ico d5         0.17–0.25   720
 *     （[8] 水冲石 0.8–1.2m + P1 河滩顶置漂石水磨浑圆——上端 Single-source
 *      交叉构成，终审记档收紧裁量内）
 *  3  床面卵石（河磨）            0.10–0.20   圆          Ico d3         0.20–0.30   320
 *     （P3 床面 10–25cm 圆状卵石浮于细砾基质 + GB 卵石上带 200mm）
 *  4  山野圆砾                    0.06–0.14   次圆        Ico d2         0.20–0.30   180
 *     （[2] 圆砾/角砾定名对 + P3 细砾上端离散——山野中短距搬运过渡带）
 *  5  驳岸小卵石                  0.03–0.08   圆          Ico d2         0.20–0.30   180
 *     （[6] 卵石驳岸取材 20–80mm 圆状——连续满铺消费归表面线，离散护岸/
 *      床面点缀归本槽）
 * 名义粒径 d = 包围盒最长轴（散布件无立姿语义，最长轴即粒径读向）；磨圆四级
 * 谱全采样（棱角×1 / 次棱×1 / 次圆×1 / 圆×3——河磨读向在卵石端证据占优）。
 *
 * ── 埋深语义（Spec #16 Inferred 照片判读——自然嵌土）────────────
 * 几何 minY < 0：下缘自然嵌土，**埋入比 |minY|/全高 ∈ [1/6, 1/3]**（Spec #16
 * 下缘 1/5–1/3 + P2 读数 1/6–1/4 的工程带包络；较置石 ≥10cm 绝对强条更浅的
 * **比值带语义**——野石无人工稳定强条，比值带为锚、不设绝对下限）。构造即
 * 断言：minY = −比×H、maxY = (1−比)×H（H = 姿态后全高），全槽 realized 比
 * 落槽带 ⊂ [1/6, 1/3]（测试锁）。meta.heightRange 报**全高带（max−min 含
 * 埋深段）**（027.1 口径统一）；露出高带（maxY 口径）= 模块头工程记录位。
 *
 * ── 形态护栏（参数域钳制，非 rng 事后过滤——沿 027.1；Spec §7）────
 * 磨圆谱位幅度带互不相交（ROUNDNESS_BANDS 单源派生——seed 形变只在谱位邻域
 * 内变，河磨浑圆 ↔ 风化棱角不可同槽跳变）：
 *      圆    amp [0.025, 0.055] ／ freq [1.2, 2.2]（大弧面包裹，微起伏）
 *      次圆  amp [0.070, 0.110] ／ freq [1.8, 3.0]
 *      次棱  amp [0.130, 0.180] ／ freq [2.6, 4.2]
 *      棱角  amp [0.200, 0.270] ／ freq [3.4, 5.4]（折脊波 + 棱面化——节理面读向）
 * 谱位另驱动 ridged（棱角折脊）/ flatShading（棱角·次棱棱面化）——法线表达
 * 与幅度域双轴承载磨圆读向。
 *
 * ── 材质分层表（materialIndex → 部件 → 材质）───────────────────
 * **单值材质形态声明（散布主力性能位——任务书裁决位 3 评估结论：成立）**：
 * 野石单材质面（无树桩式断面/皮分区、无苔面独立几何层）——**单基元单材质单值
 * 返回**（非数组、无 groups、无部件合并；较 pedestrian_barrier 的
 * mergeGeometries(parts, false) 更简——天然 1 draw call，散布高频件合批无组数
 * 开销）；presets 换卡只换该单一材质实例的配方/底色（材质组数恒 1 不随卡变）。
 *      0 石体（整石）——preset 消费面（唯一基调面）：facility 配方注入消费
 *        （Step 2 终态 = **磨圆谱位分基面 + 苔卡野外语境覆位**，新增谱系键
 *        pebble-smooth / pebble-moss 两枚）：干石卡（default/ochre）按谱位分面——
 *        棱角/次棱槽（0/1）= **rock-grain** 风化粗面直复用（竖向侵蚀槽 = 风化
 *        立石语言，草地缀石/旱溪边石语境成立）；圆/次圆槽（2–5）= **pebble-smooth**
 *        河磨水磨光滑面（**零方向槽**——rock-grain 竖向侵蚀槽与「水磨浑圆 >95%、
 *        大弧面包裹、哑光-缎光」读向矛盾，Spec §3/§4 + [P1] 双问，任务书裁决位 4
 *        裁定矛盾成立；磨圆光泽走底色/roughness 参数面）；moss 卡全槽 =
 *        **pebble-moss**（水磨基 + **上部+侧面苔被带** ~70% 暴露面积——野外阴湿
 *        语境覆位 [P5]+[GR§4]，与 rock-moss 观赏置石**下部带**语境相反，直复用
 *        记档否决 ⇒ 独立键；下部按线性工作色域通道比 #7b8760→#727d85 还原本资产
 *        default 灰青石本色——先例级修正同 027.1；带位/基面裁定依据全文记
 *        facilityMaterials PATTERN_PEBBLE_MOSS 注释）。底色/糙度走材质 uniform +
 *        按槽谱位 flatShading（棱角/次棱 true——节理面 = 磨圆谱位的材质侧表达；
 *        flatShading 进 three program 缓存参数，与注入缓存键正交——moss 卡跨
 *        flat/non-flat 槽同键两 program）。
 * 色卡消费（D44「冠变干不变」同则移植——**石变埋深不变**）：build 消费
 * params.preset 只改石体基调色与糙度，几何/分层/结构不变；未知卡 id 防御回落
 * default；swatch 与底色同源。卡值（Spec §5 色卡证据节——野石露面灰白-浅灰
 * 读向 P1/P5，同灰青族较置石微提亮；黄褐 = P1 锈橙/褐灰非蜡状）：
 *      default 灰青 #727d85 / roughness 0.90 —— 灰、灰蓝、青灰主调 + 溪流石
 *               露面灰白-浅灰（P1/P5 快筛；同置石灰青族兼容混场景）
 *      ochre   黄褐 #b08a4f / roughness 0.84 —— 锈橙/褐灰河卵石（P1 双问；
 *               非置石黄蜡石蜡状光泽 ⇒ 糙度回升干态哑光-缎光档）
 *      moss    苔面 #7b8760 / roughness 0.95 —— 苔绿基底承载上部+侧面苔被带
 *               （pebble-moss 终态见「材质分层表」；swatch 与底色同源保持）
 *
 * ── uv 策略（Step 2 配方依赖）──────────────────────────
 * 位移后按最终顶点位置重建 uv（garden_rock 先例范式）：u = 绕 Y 方位角/2π+0.5
 * （0–1 环绕，**单一经线缝在 u≈0/1 处**——配方需容忍环缝）；v = 全高归一
 * （0 = 埋土底端 minY，1 = 顶端 maxY）——苔面/湿润相配方的 v 域消费前提
 * （地平线 y=0 ≈ v = 埋入比 ∈ [1/6, 1/3]）。uv 满 [0,1]²。
 *
 * ── 面数账（工程记录；单槽 ≤1200 线、目标带 ≤800——任务书裁决位 3 散布
 *    高频档，较 027.1 的 1500 收紧）────────────────────────────
 * 槽 0 Ico d4 = 500 ／ 槽 1 Box 8 = 768 ／ 槽 2 Ico d5 = 720 ／ 槽 3 Ico d3 =
 * 320 ／ 槽 4–5 Ico d2 = 180（three ico detail = 每面 (d+1)² 细分 × 20 面；
 * Box s 段 = 6s² 四边形 ×2）。meta.triangleCount = 768（多槽上界实数 = 槽 1）；
 * 全槽 ≤800 目标带内。canonical 槽实测（探针 2026-11-01）：粒径 d =
 * 0.337/0.792/0.887/0.130/0.105/0.071 m、maxY = 0.224/0.406/0.565/0.072/
 * 0.061/0.043 m、minY = −0.063/−0.147/−0.129/−0.024/−0.024/−0.015 m、
 * 埋入比 = 0.220/0.266/0.186/0.254/0.277/0.258、全高 H = 0.287/0.553/0.694/
 * 0.096/0.085/0.058 m（露出高带 = maxY 口径 [0.043, 0.565] m）。
 *
 * 边界：单档缺省（不声明 levels/representations；params.level 忽略——恒 high，
 * 请求他档回落本档为防御面）；每次调用 new 全部 geometry/material（所有权随
 * 调用移交调用方，缓存会 dispose，禁止模块级共享对象）；变体 jitter 不进
 * build（meta.variants 声明放置侧 scale/rotation——组内大小混杂 1.5–2× 级差
 * 由散布侧槽混排 + scaleJitter 承载；rotationJitter 180 全向 = 无观赏面朝向；
 * hueJitter 不用——石色域由色卡表达，hue 漂移会跨石种色相）；presetSplits
 * Geometry 不声明（色不进几何）。
 */
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32 } from '../../../core/random';
import { DEFAULT_COLOR_PRESET_ID, morphSeedOf, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import {
  createFacilityPebbleMossMaterial,
  createFacilityPebbleSmoothMaterial,
  createFacilityRockMaterial,
} from '../materials/facilityMaterials';
import type { ProceduralBuildParams } from '../types';

/**
 * 磨圆谱位枚举（沉积学四级谱——Spec #5 Verified：棱角状→次棱角状→次圆状→圆状；
 * 磨圆度与搬运距离正相关 #6：圆 = 远源河磨、棱角 = 近源山野/风化）。
 * 形态护栏消费面：幅度/频率钳制域按谱位分带互不相交（§7 护栏——seed 形变
 * 不得跨读向端点：河磨浑圆 ↔ 风化棱角不可同槽跳变）。
 */
export type RoundnessLevel = 'angular' | 'subangular' | 'subrounded' | 'rounded';

/** 磨圆谱位 → 噪声钳制域（单源表——护栏带互不相交按构造成立；ridged/flat 为谱位材质/波形表达轴） */
export const ROUNDNESS_BANDS: Readonly<
  Record<RoundnessLevel, { amp: readonly [number, number]; freq: readonly [number, number]; ridged: boolean; flat: boolean }>
> = {
  // 棱角：近源风化/崩落——节理面 + 折脊波 + 棱面化（P3 边石块状/板状棱角）
  angular: { amp: [0.2, 0.27], freq: [3.4, 5.4], ridged: true, flat: true },
  // 次棱：短距搬运——棱角钝化但棱线可辨（P2 草地野石轮廓次棱角-次圆）
  subangular: { amp: [0.13, 0.18], freq: [2.6, 4.2], ridged: false, flat: true },
  // 次圆：中短距搬运过渡带（[2] 圆砾定名位）
  subrounded: { amp: [0.07, 0.11], freq: [1.8, 3.0], ridged: false, flat: false },
  // 圆：远源河磨——大弧面包裹、光滑微起伏（P1 水磨浑圆 >95%）
  rounded: { amp: [0.025, 0.055], freq: [1.2, 2.2], ridged: false, flat: false },
};

/** 槽差异轴规格（全部数值依据 = Spec @1. §2/#16/§3——模块头「逐槽差异轴记档」表） */
export interface FieldRockSlotSpec {
  /** 磨圆谱位（幅度/频率钳制域 + ridged/flatShading 选择——ROUNDNESS_BANDS 单源） */
  roundness: RoundnessLevel;
  /** 基元：box = 分段盒（块状/板状棱角读向——旱溪边石）/ ico = 细分二十面体（团块读向） */
  base: 'ico' | 'box';
  /** ico 细分级 或 box 每向分段数 */
  detail: number;
  /** 名义粒径带 d（米）= 包围盒最长轴（Spec #2 粒组 + 园林实尺——两段离散段：漂石端 ≥0.3 / 卵石端 ≤0.2） */
  diameter: [number, number];
  /** 高/粒径比例带（x 最长轴归一——躺卧件高恒 < 长） */
  heightRatio: [number, number];
  /** 厚/粒径比例带（板状读向槽取低带——P3 块状/板状） */
  depthRatio: [number, number];
  /** 埋入比带（|minY|/全高——Spec #16 下缘 1/5–1/3；全槽带 ⊂ [1/6, 1/3] 工程包络） */
  burialRatio: [number, number];
  /** 倾角带（度——姿态随机：躺卧为主微倾，无立姿语义） */
  tilt: [number, number];
  /** 中心侧偏上限（粒径比例——不对称性，「块块不同」） */
  lateral: number;
  /** 波数（结构计数——槽内恒定，rng 消费次数随之恒等） */
  waves: number;
}

/** 6 槽差异轴表（见模块头「逐槽差异轴记档」——两段粒径 × 四级磨圆谱全采样 × 姿态随机） */
export const FIELD_ROCK_SLOTS: readonly FieldRockSlotSpec[] = [
  { // 槽 0 草地缀石·次棱（无参锚点槽——[7] 草坪石 30–50cm + P2 次棱-次圆轮廓；散布主力位上段）
    roundness: 'subangular', base: 'ico', detail: 4,
    diameter: [0.3, 0.5], heightRatio: [0.65, 0.85], depthRatio: [0.7, 0.92],
    burialRatio: [0.17, 0.25], tilt: [2, 18], lateral: 0.06, waves: 5,
  },
  { // 槽 1 旱溪边石·棱角块状/板状（P3 边石 50–80cm 块状/板状棱角 + 下部 ~1/3 埋入 + [14] 点景石）
    roundness: 'angular', base: 'box', detail: 8,
    diameter: [0.45, 0.8], heightRatio: [0.55, 0.8], depthRatio: [0.45, 0.7],
    burialRatio: [0.22, 0.33], tilt: [3, 22], lateral: 0.06, waves: 6,
  },
  { // 槽 2 大水冲石·圆（[8] 水冲石 0.8–1.2m + P1 河滩顶置漂石水磨浑圆——圆状大石变体位）
    roundness: 'rounded', base: 'ico', detail: 5,
    diameter: [0.7, 1.2], heightRatio: [0.7, 0.88], depthRatio: [0.78, 0.95],
    burialRatio: [0.17, 0.25], tilt: [2, 15], lateral: 0.06, waves: 5,
  },
  { // 槽 3 床面卵石·圆（P3 床面 10–25cm 圆状 + GB 卵石上带 200mm——同语境小石浑圆读向端）
    roundness: 'rounded', base: 'ico', detail: 3,
    diameter: [0.1, 0.2], heightRatio: [0.68, 0.85], depthRatio: [0.72, 0.92],
    burialRatio: [0.2, 0.3], tilt: [1, 14], lateral: 0.06, waves: 4,
  },
  { // 槽 4 山野圆砾·次圆（[2] 圆砾/角砾定名对 + P3 细砾上端离散——坡积/洪积过渡带）
    roundness: 'subrounded', base: 'ico', detail: 2,
    diameter: [0.06, 0.14], heightRatio: [0.62, 0.8], depthRatio: [0.68, 0.88],
    burialRatio: [0.2, 0.3], tilt: [1, 14], lateral: 0.06, waves: 4,
  },
  { // 槽 5 驳岸小卵石·圆（[6] 驳岸取材 20–80mm 圆状——离散护岸/床面点缀；连续满铺归表面线记档）
    roundness: 'rounded', base: 'ico', detail: 2,
    diameter: [0.03, 0.08], heightRatio: [0.66, 0.84], depthRatio: [0.7, 0.9],
    burialRatio: [0.2, 0.3], tilt: [1, 12], lateral: 0.06, waves: 4,
  },
];

/** 单张噪声波（确定性正弦/折脊波——位移连续函数的分量） */
export interface FieldRockWave {
  dir: THREE.Vector3;
  freq: number;
  phase: number;
  weight: number;
}

/** 一块野石的形态参数全集（deriveFieldRockMorph 产物——纯数据，测试护栏消费面） */
export interface FieldRockMorph {
  slot: number;
  /** 名义粒径 d（包围盒最长轴目标） */
  diameter: number;
  /** 埋入比（minY = −比×H、maxY = (1−比)×H 构造锚） */
  burialRatio: number;
  heightRatio: number;
  depthRatio: number;
  tiltDeg: number;
  tiltAzimuth: number;
  yaw: number;
  offsetX: number;
  offsetZ: number;
  /** 噪声幅度（护栏钳制后的谱位域内值） */
  amp: number;
  waves: FieldRockWave[];
}

const TAU = Math.PI * 2;
const lerp = (band: readonly [number, number], t: number): number => band[0] + t * (band[1] - band[0]);

/**
 * (slot, seed) → 形态参数（纯函数；**rng 消费顺序即契约**）：10 固定序 draw
 * （d/高比/厚比/埋入比/倾角/倾角方位/朝向/侧偏×2/幅度）+ 每波 7 draw（方向×3/
 * 频率/相位/权重）× 槽内恒定波数——同 seed 同结果逐位一致。幅度/频率经
 * ROUNDNESS_BANDS 谱位域 lerp 派生 = **参数域钳制**（形态护栏非事后过滤）。
 */
export function deriveFieldRockMorph(slot: number, seed: number): FieldRockMorph {
  const spec = FIELD_ROCK_SLOTS[Math.min(Math.max(slot, 0), FIELD_ROCK_SLOTS.length - 1)]!;
  const band = ROUNDNESS_BANDS[spec.roundness];
  const rng = mulberry32(seed);
  const diameter = lerp(spec.diameter, rng());
  const heightRatio = lerp(spec.heightRatio, rng());
  const depthRatio = lerp(spec.depthRatio, rng());
  const burialRatio = lerp(spec.burialRatio, rng());
  const tiltDeg = lerp(spec.tilt, rng());
  const tiltAzimuth = rng() * TAU;
  const yaw = rng() * TAU;
  const offsetX = (rng() * 2 - 1) * spec.lateral;
  const offsetZ = (rng() * 2 - 1) * spec.lateral;
  const amp = lerp(band.amp, rng());
  const waves: FieldRockWave[] = [];
  for (let k = 0; k < spec.waves; k++) {
    let dx = rng() * 2 - 1;
    let dy = rng() * 2 - 1;
    let dz = rng() * 2 - 1;
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-4) {
      dx = 1;
      dy = 0;
      dz = 0; // 方向退化防御（mulberry 流上概率近零；定值保确定性）
    } else {
      dx /= len;
      dy /= len;
      dz /= len;
    }
    waves.push({
      dir: new THREE.Vector3(dx, dy, dz),
      freq: lerp(band.freq, rng()),
      phase: rng() * TAU,
      weight: 0.6 + rng() * 0.8,
    });
  }
  return {
    slot: Math.min(Math.max(slot, 0), FIELD_ROCK_SLOTS.length - 1),
    diameter, burialRatio, heightRatio, depthRatio,
    tiltDeg, tiltAzimuth, yaw, offsetX, offsetZ, amp, waves,
  };
}

/**
 * 石体几何生成（零 rng——morph 参数纯消费）：
 * 基元（x 最长轴归一包络 × 高/厚比例各向异性）→ 径向噪声位移（位置连续函数
 * ——共位顶点同位移无缝；乘性 d·|p|；棱角谱位折脊波）→ 姿态（倾角水平轴按
 * 方位角取向 + 绕 Y 随机朝向——无观赏面语义）→ mergeVertices 焊接 → 定尺
 * （统一缩放至包围盒最长轴 = 名义粒径 d）→ 中心侧偏 → 埋入比平移（minY =
 * −比×H）→ uv 重建（u 方位角 / v 全高归一）→ 法线。
 */
function buildFieldRockGeometry(morph: FieldRockMorph, spec: FieldRockSlotSpec): THREE.BufferGeometry {
  const band = ROUNDNESS_BANDS[spec.roundness];
  // ── 基元：x 最长轴归一（ico 半径 1 / box 半长 1），高/厚比进包络 ──────
  let base: THREE.BufferGeometry;
  if (spec.base === 'box') {
    base = new THREE.BoxGeometry(2, 2 * morph.heightRatio, 2 * morph.depthRatio, spec.detail, spec.detail, spec.detail);
  } else {
    base = new THREE.IcosahedronGeometry(1, spec.detail);
    base.scale(1, morph.heightRatio, morph.depthRatio);
  }
  base.deleteAttribute('normal');
  base.deleteAttribute('uv');

  // ── 径向噪声位移（逐顶点、位置的纯函数——确定性且共位一致）──────────
  const pos = base.getAttribute('position') as THREE.BufferAttribute;
  const p = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const weightSum = morph.waves.reduce((s, w) => s + w.weight, 0);
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    const radius = p.length();
    dir.copy(p).normalize();
    let d = 0;
    for (const w of morph.waves) {
      const s = Math.sin(w.freq * dir.dot(w.dir) + w.phase);
      d += w.weight * (band.ridged ? 1 - Math.abs(s) - 0.5 : s); // 折脊波中心化 [−0.5, 0.5] / 正弦 [−1, 1]
    }
    d = ((d / weightSum) * morph.amp * radius); // 乘性位移：p' = p·(1 + d)
    p.addScaledVector(dir, d);
    pos.setXYZ(i, p.x, p.y, p.z);
  }

  // ── 姿态：倾角（水平轴按方位角取向）+ 绕 Y 随机朝向（无观赏面）────────
  const tiltAxis = new THREE.Vector3(Math.cos(morph.tiltAzimuth), 0, Math.sin(morph.tiltAzimuth));
  base.applyMatrix4(new THREE.Matrix4().makeRotationAxis(tiltAxis, (morph.tiltDeg * Math.PI) / 180));
  base.rotateY(morph.yaw);

  // ── 焊接共位顶点（平滑法线前提；位移为位置连续函数本就无缝）──────────
  const welded = mergeVertices(base, 1e-4);
  base.dispose(); // 焊接拷贝数据，中间体即弃
  welded.clearGroups(); // Box 基元原生 6 面分组清除——单值材质形态零分组（散布合批 1 draw call 契约面）

  // ── 定尺：统一缩放至包围盒最长轴 = 名义粒径 d（保比例）→ 中心侧偏 ────
  welded.computeBoundingBox();
  const size = new THREE.Vector3();
  welded.boundingBox!.getSize(size);
  const extent = Math.max(size.x, size.y, size.z);
  const scale = morph.diameter / extent;
  welded.scale(scale, scale, scale);
  welded.translate(morph.offsetX * morph.diameter, 0, morph.offsetZ * morph.diameter); // 侧偏（粒径比例）

  // ── 埋入比锚（构造即断言）：minY = −比×H、maxY = (1−比)×H ───────────
  welded.computeBoundingBox();
  const minY = welded.boundingBox!.min.y;
  const H = welded.boundingBox!.max.y - minY;
  welded.translate(0, -morph.burialRatio * H - minY, 0);

  // ── uv 重建（满 [0,1]²；u 环绕单缝 / v 全高归一——苔面/湿润相配方的 v 域消费域）
  welded.computeBoundingBox();
  const { min, max } = welded.boundingBox!;
  const height = max.y - min.y;
  const uvPos = welded.getAttribute('position') as THREE.BufferAttribute;
  const uvArray = new Float32Array(uvPos.count * 2);
  for (let i = 0; i < uvPos.count; i++) {
    const x = uvPos.getX(i);
    const y = uvPos.getY(i);
    const z = uvPos.getZ(i);
    uvArray[i * 2] = Math.atan2(x, z) / (Math.PI * 2) + 0.5;
    uvArray[i * 2 + 1] = height > 0 ? (y - min.y) / height : 0;
  }
  welded.setAttribute('uv', new THREE.BufferAttribute(uvArray, 2));

  welded.computeVertexNormals(); // 平滑法线（棱谱位由材质 flatShading 覆盖——几何法线恒在，健康面不变）
  return welded;
}

/** 石体色卡（preset 私有域——build 只改石体基调底材；swatch 与此同源） */
const FIELD_ROCK_PRESETS = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0x727d85, roughness: 0.9 }, // 灰青（灰/灰蓝/青灰 + 露面灰白-浅灰 P1/P5——较置石 #67707a 微提亮，同族兼容）
  ochre: { color: 0xb08a4f, roughness: 0.84 }, // 黄褐（P1 锈橙/褐灰河卵石；非黄蜡石蜡状 → 糙度回升干态哑光-缎光档）
  moss: { color: 0x7b8760, roughness: 0.95 }, // 苔面（苔绿基底承载上部苔被、pebble-moss 下部还原 default 灰青——swatch 同源）
} as const;

/** 卡防御面：非 'ochre'/'moss' 一律默认卡（读侧归一在 resolveDeclaredPreset；build 只认本资产三卡） */
function presetCardOf(preset: string | undefined): { color: number; roughness: number } {
  if (preset === 'ochre') return FIELD_ROCK_PRESETS.ochre;
  if (preset === 'moss') return FIELD_ROCK_PRESETS.moss;
  return FIELD_ROCK_PRESETS[DEFAULT_COLOR_PRESET_ID];
}

/** seed → 槽序号（morphSeedOf 逐位比对还原；非槽种子回落 slot-0 谱位——garden_rock 先例同构） */
function slotIndexOfSeed(seed: number): number {
  for (let slot = 0; slot < FIELD_ROCK_SLOTS.length; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return slot;
  }
  return 0;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_field_rock',
  name: '野石',
  category: 'nature',
  tags: ['自然', '野石', '卵石', '漂石', 'field rock'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 放置侧变体：比例散布（组内大小混杂 1.5–2× 级差的近端微扰——级差主体由散布侧槽混排承载）
  // + 全向朝向（无观赏面——姿态随机）；hueJitter 不用——石色域由色卡表达（模块头「边界」）
  variants: { scaleJitter: 0.18, rotationJitter: 180 },
  shapeFamily: { size: 6 }, // D19：6 形态槽（粒径两段 × 磨圆四级谱 × 姿态随机——模块头逐槽差异轴记档）
  taxonomy: { category: 'nature', family: 'natural-prop' }, // 自然小物域第三消费者（零扩——枚举与配对表已有值）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '灰青', swatch: '#727d85' }, // swatch 与 FIELD_ROCK_PRESETS default 底色同源
    { id: 'ochre', label: '黄褐', swatch: '#b08a4f' }, // 卡 id 入卡 id 域（metadata-taxonomy 记档归 Step 3 接线）
    { id: 'moss', label: '苔面', swatch: '#7b8760' }, // 苔绿基底 + pebble-moss 上部苔被带（Step 2 终态——swatch 与底色同源）
  ],
  proceduralProfile: { heightRange: { min: 0.058, max: 0.694 }, widthRange: { min: 0.071, max: 0.887 } }, // 全高（max−min 含埋深段——027.1 口径统一）跨 6 槽 canonical 实测带（探针 2026-11-01，模块头面数账）；露出高带（maxY 口径）= [0.043, 0.565]
  triangleCount: 768, // 多槽上界实数 = 槽 1（Box 8 = 6×64×2）；槽 0 d4=500 / 槽 2 d5=720 / 槽 3 d3=320 / 槽 4–5 d2=180（模块头面数账）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.preset = 色卡 id（石变埋深不变——只改石体基调底材；非本资产三卡一律默认卡）
  const card = presetCardOf(params?.preset);
  // params.level 忽略：单档 high（不声明 levels/representations；请求他档回落本档为防御面）
  const slot = slotIndexOfSeed(seed);
  const spec = FIELD_ROCK_SLOTS[slot]!;
  const morph = deriveFieldRockMorph(slot, seed);
  const geometry = buildFieldRockGeometry(morph, spec);
  // 石体材质：facility 配方消费（Step 2 终态——磨圆谱位分基面 + 苔卡野外语境覆位）：
  // 干石卡按谱位分面——棱角/次棱（0/1）= rock-grain 风化粗面直复用（侵蚀槽 = 风化立石
  // 语言）；圆/次圆（2–5）= pebble-smooth 河磨光滑面（零方向槽——水磨浑圆读向与侵蚀槽
  // 矛盾，裁决记档见模块头）；moss 卡全槽 = pebble-moss（上部+侧面苔被带——野外阴湿
  // 语境覆位，与 rock-moss 观赏置石下部带镜像）。底色/糙度来自色卡走材质 uniform
  // （配方只叠加质感不接管底材语义）；单值形态 = 组数恒 1 不随卡变
  const waterWorn = spec.roundness === 'rounded' || spec.roundness === 'subrounded';
  const material = params?.preset === 'moss'
    ? createFacilityPebbleMossMaterial({ color: card.color, metalness: 0, roughness: card.roughness })
    : waterWorn
      ? createFacilityPebbleSmoothMaterial({ color: card.color, metalness: 0, roughness: card.roughness })
      : createFacilityRockMaterial({ color: card.color, metalness: 0, roughness: card.roughness });
  material.flatShading = ROUNDNESS_BANDS[spec.roundness].flat; // 棱谱位棱面化（节理面读向）；圆/次圆槽平滑——flatShading 进 three program 缓存参数，与注入键正交
  return { geometry, material }; // 单材质单值形态（非数组——单基元无分组，散布合批 1 draw call）
}
