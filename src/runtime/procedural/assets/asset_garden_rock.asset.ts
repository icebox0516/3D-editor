/**
 * runtime/procedural/assets/asset_garden_rock.asset —— 程序化自然资产：园林置石
 * （T027.1 自然小物首例 + 石材质语言首证 + 形态变体轴首证）。
 *
 * 身份（Spec docs/research/garden-rock-reference.md @1.0 §0-1）：园林置石 = 零散
 * 布置的天然山石观赏单体；类型学档位 = **抽象岩石骨架打底 + 真实石种特征作
 * 变体读向**（2026-10-01 用户裁定；黄蜡石圆浑 / 英石折皱记档为读向）。单石识别
 * 三要素的几何侧落点：天然块石形态（忌纯几何形 / 机磨面——§1）+ **下端埋土
 * 「山有脉石有根」**（本资产 minY < 0，见下「埋深语义」）+ 观赏面朝向（变体
 * 不对称性 + 放置侧 rotationJitter 全向朝向自由）。
 *
 * ── 变体机制（两级确定性，D19）────────────────────────
 * shapeFamily { size: 6 }：对象 seed → shapeSlotOf(seed, 6) 选槽（架构自动路由）
 * → build 收 morphSeedOf(assetId, slot) → mulberry32 派生形变参数。**rng 消费
 * 顺序即契约**：全部 rng 消费集中在 deriveRockMorph（11 固定序 + 每槽恒定波数 ×
 * 7 draws），几何生成本体零 rng——同 morphSeed 逐位一致。params.seed 缺省回落
 * morphSeedOf(id, 0)（slot-0 锚点，herb 先例——无参路径 = 缓存 slot-0 路径同一
 * 块锚点石）；非槽种子回落 slot-0 谱位消费该种子（coreopsis profileForSeed
 * 先例同构）。
 *
 * ── 逐槽差异轴记档（体量档 × 姿态 × 圆/棱谱位采样，Spec §0-2/§0-4/§3）────
 *  槽  体量档      姿态      谱位（读向）                基元/细分        露出高带      埋深带
 *  0  主景石      立·敦厚   棱（黄石棱角分明读向）      Box 7×7×7 棱面   2.2–3.0 m    0.30–0.50 m
 *  1  主景石      卧        中（大弧面包裹，组景卧位）  Ico d5 平滑      1.4–1.8 m    0.28–0.42 m
 *  2  腰石        立        圆（黄蜡石圆浑读向）        Ico d5 平滑      0.8–1.2 m    0.16–0.26 m
 *  3  腰石        斜倚      棱（英石折皱·纵向褶皱读向）  Ico d3 棱面      0.55–0.8 m   0.14–0.22 m
 *  4  点石        立·墩实   中偏圆（道旁兼坐凳石）      Ico d3 平滑      0.38–0.45 m  0.10–0.13 m
 *  5  点石        卧        圆（卵石浑圆读向）          Ico d2 平滑      0.22–0.30 m  0.10–0.14 m
 * 比例带（W:D 按总高比，Spec §3 照片读数：立石 H:W:D ≈ 1:0.7:0.5 / 墩实 1:1:0.5、
 * 卧石 ≈ 1:1.8:1.2；施加于含埋深总高——可见比例较照片读数略宽 ~埋深/总高，rng
 * 带宽内吸收）+ 收分（立峰读向顶部收窄）+ 倾角带（立 ≤8° / 斜倚 10–20° / 卧
 * ≤10°）+ 中心侧偏（不对称性——「每一块石头形状都不一样」§7）。
 *
 * ── 埋深语义（Spec §2 #4 + 身份要素）────────────────────
 * 几何 minY < 0：下端埋土段——**maxY = 露出高**（观赏高；道旁坐凳槽 4 露出带即
 * 坐凳高 40–45cm 锚）。meta.heightRange 报**全高带（max−min 含埋深段）**与
 * assetTaxonomy 实测落带口径统一（T027.1 主代理裁定），露出高带 [0.22, 2.27]
 * 为观赏体量记账位记档于此。埋深取值 = ≥10cm 第一强条
 * （§2 #4 Single-source 数值 + 多源定性）按档位比例化：主景深埋 0.28–0.50 /
 * 腰石 0.14–0.26 / 点石 0.10–0.14（**全槽 ≥0.10m 下限不破**；点石埋深比升至
 * ~1/3 系「至少 10cm」绝对下限对小石优先所致——照片判读 1/5–1/4 与坐凳高
 * 40–45cm 两证在小石段互斥，取强条下限，记档）。贴地纪律让位于埋深语义：
 * 本资产正确形态 = minY ∈ 埋深负域而非 minY = 0。
 *
 * ── 形态护栏（Spec §7——变体不得跨石种读向端点跳变）────
 * 实现为**参数域钳制**（非 rng 事后过滤）：噪声幅度域按谱位分带且互不相交——
 * 圆 [0.04, 0.08] < 中 [0.10, 0.15] < 棱 [0.17, 0.24]；频率域圆 [1.3, 2.4] /
 * 中 [1.8, 3.4] / 棱 [3.0, 5.2]。槽内 seed 形变只在槽谱位邻域内变（同族读向
 * 保持），圆↔棱不跳变。
 *
 * ── 材质分层表（materialIndex → 部件 → 材质）────────────
 * 单部件单材质（单值形态非数组、无分组——seedstack 先例）：
 *      0 石体（整石）——preset 消费面（唯一基调面）：facility 配方注入消费
 *        （Step 2 石材质语言首证——facilityMaterials 谱系新键 rock-grain /
 *        rock-moss）：default/ochre 卡 = rock-grain 石面粗面配方（中性乘子：
 *        中低频矿物色斑 + 竖向侵蚀槽 + 粗颗粒 + 基部土接壤微暗带）；moss 卡 =
 *        rock-moss 配方（同石面粗面 + 下部苔被混合——苔绿底色承载下部苔被、
 *        上部按 #7b8760→#67707a 线性工作色域通道比还原灰青石本色，Spec §4 苔
 *        以下部为主上部露石本色）；底色/糙度仍走材质 uniform（三卡色值与 swatch
 *        原则不动）+ 按槽谱位 flatShading（棱槽 true / 圆中槽 false——棱面化
 *        = 「棱角分明」的材质侧表达；flatShading 进 three program 缓存参数，
 *        与注入缓存键正交——两谱位勿假设合成同一 program）。
 * 色卡消费（D44「冠变干不变」同则移植——**石变埋深不变**）：build 消费
 * params.preset 只改石体基调色与糙度，几何/分层/结构不变；未知卡 id 防御回落
 * default；swatch 与底色同源。卡值（Spec §5 色卡证据节）：
 *      default 灰青 #67707a / roughness 0.90 —— 最常见证据（英石青灰黑/青石
 *               青灰/湖石灰 ≥4 源；色相锚 P3 亮部灰白→青灰→蓝黑冷向衰减）
 *      ochre   黄褐 #b08a4f / roughness 0.78 —— 黄蜡石黄中透亮/橙黄—蜡黄
 *               （≥4 源 + P1/P2 双问一致；蜡状光泽 → 糙度低档，§4）
 *      moss    苔面 #7b8760 / roughness 0.95 —— 苔覆 Verified（§4：阴湿渐覆
 *               整面、下部为主 50–67%）；底色语义（Step 2 终态裁定）= 苔绿基底
 *               承载下部苔被 + rock-moss 配方上部还原石本色（swatch 与底色同源保持）
 *
 * ── Step 2 材质配方消费（已接线——facilityMaterials rock-grain / rock-moss）────
 * 1) 岩石噪声 → rock-grain：中低频矿物色斑 + 竖向侵蚀槽（u 高频/v 低频各向异性）
 *    + 粗颗粒哑光起伏 + 基部土接壤微暗带；零法线调制（棱面感归 flatShading，
 *    配方不叠加棱面感——需求面 1 的实现边界）。
 * 2) 苔面相（moss 卡）→ rock-moss：v 域破碎边缘苔被带（过渡带 [0.34,0.58] ±
 *    噪声破碎——地平线 v = 埋深/总高 ∈ [0.15,0.35]，苔带覆盖露出段下部 1/3–1/2）。
 * 3) 水锈条带（§4 Single-source，优先级低）：不建独立配方——rock-grain 基部微
 *    暗带已提供下部条带结构，专色锈染证据单源不承重，留待后续用户裁定增卡。
 *
 * ── uv 策略（Step 2 配方依赖）──────────────────────────
 * 位移后按最终顶点位置重建 uv：u = 绕 Y 方位角/2π+0.5（0–1 环绕，单一经线缝
 * 在 u≈0/1 处——配方需容忍环缝，streetlamp 圆柱 u 缝同则）；v = 全高归一
 * （0 = 埋土底端 minY，1 = 顶端 maxY）——**苔面「下部混合」可直接消费 v 域**
 * （地平线 y=0 ≈ v = 埋深/总高 ∈ [0.15, 0.35]，Step 2 阈值在此带之上标定）。
 * uv 满 [0,1]²。
 *
 * ── 面数账（工程记录；单槽 ≤1500 线——主代理定档，设施件档参照）────
 * 槽 0 Box 7 段 = 588 tri ／ 槽 1–2 Ico d5 = 720 tri ／ 槽 3–4 Ico d3 = 320
 * tri ／ 槽 5 Ico d2 = 180 tri（three ico detail = 每面 (d+1)² 细分，非 4^d）；
 * meta.triangleCount = 720（多槽上界实数 = 槽 1/2）；细分服务曲面质量不服务
 * 形态识别（照片判读低模 12–16 显著面保识别，§3）。canonical 槽实测（探针）：
 * maxY = 2.273/1.559/0.919/0.668/0.427/0.225 m、minY = −0.496/−0.360/−0.223/
 * −0.151/−0.116/−0.101 m、水平展幅 2.58/2.99/0.84/0.70/0.52/0.57 m。
 *
 * 边界：单档缺省（不声明 levels/representations；params.level 忽略——恒 high，
 * 请求他档回落本档为防御面）；每次调用 new 全部 geometry/material（所有权随
 * 调用移交调用方，缓存会 dispose，禁止模块级共享对象）；变体 jitter 不进
 * build（meta.variants 声明放置侧 scale/rotation——散置组「三不等」的放置侧
 * 供给；hueJitter 不用——石色域由色卡表达，hue 漂移会跨石种色相）；
 * presetSplitsGeometry 不声明（色不进几何）。
 */
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mulberry32 } from '../../../core/random';
import { DEFAULT_COLOR_PRESET_ID, morphSeedOf, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import { createFacilityRockMaterial, createFacilityRockMossMaterial } from '../materials/facilityMaterials';
import type { ProceduralBuildParams } from '../types';

/** 谱位枚举（圆↔棱连续谱的采样位——形态护栏幅度/频率域按谱位分带） */
export type RockSpectrum = 'round' | 'mid' | 'angular';

/** 槽差异轴规格（全部数值依据 = Spec @1.0 §2/§3/§7——模块头「逐槽差异轴记档」表） */
export interface RockSlotSpec {
  /** 谱位（幅度/频率钳制域 + flatShading/折脊波选择） */
  spectrum: RockSpectrum;
  /** 基元：box = 分段盒（敦厚棱角读向）/ ico = 细分二十面体（团块读向） */
  base: 'ico' | 'box';
  /** ico 细分级 或 box 每向分段数 */
  detail: number;
  /** 露出高带（米）——maxY 目标域（Spec §2 #1–#3 三档体量域） */
  exposed: [number, number];
  /** 埋深带（米）——|minY| 域（Spec §2 #4 ≥10cm 锚档位比例化，全槽下限 0.10） */
  burial: [number, number];
  /** 宽/深对总高比例带（Spec §3 立卧照片读数） */
  widthRatio: [number, number];
  depthRatio: [number, number];
  /** 顶部收分带（0 = 不收；立峰读向） */
  taper: [number, number];
  /** 倾角带（度；斜倚槽最高 20°） */
  tilt: [number, number];
  /** 中心侧偏上限（半高比例——不对称性） */
  lateral: number;
  /** 噪声幅度钳制域（形态护栏——谱位分带互不相交，Spec §7） */
  amp: [number, number];
  /** 噪声频率钳制域 */
  freq: [number, number];
  /** 波数（结构计数——槽内恒定，rng 消费次数随之恒定） */
  waves: number;
  /** 折脊波（1-|sin| 脊形——英石折皱读向；false = 正弦平滑波） */
  ridged: boolean;
  /** 棱面化（flatShading——黄石/英石棱角读向） */
  flat: boolean;
}

/** 6 槽差异轴表（见模块头「逐槽差异轴记档」——体量三档全覆盖、姿态立/倚/卧、圆中棱谱位各双槽） */
export const GARDEN_ROCK_SLOTS: readonly RockSlotSpec[] = [
  { // 槽 0 主景石·立·敦厚棱角（黄石读向；无参锚点槽）
    spectrum: 'angular', base: 'box', detail: 7,
    exposed: [2.2, 3.0], burial: [0.3, 0.5],
    widthRatio: [0.85, 1.05], depthRatio: [0.5, 0.65],
    taper: [0.1, 0.2], tilt: [2, 7], lateral: 0.06,
    amp: [0.17, 0.24], freq: [3.0, 5.2], waves: 6, ridged: true, flat: true,
  },
  { // 槽 1 主景石·卧·大弧面（中谱——组景「一立一平一卧」卧位主石）
    spectrum: 'mid', base: 'ico', detail: 5,
    exposed: [1.4, 1.8], burial: [0.28, 0.42],
    widthRatio: [1.6, 2.0], depthRatio: [1.0, 1.3],
    taper: [0.0, 0.05], tilt: [0, 8], lateral: 0.08,
    amp: [0.1, 0.15], freq: [1.8, 3.4], waves: 5, ridged: false, flat: false,
  },
  { // 槽 2 腰石·立·浑圆（黄蜡石圆浑读向）
    spectrum: 'round', base: 'ico', detail: 5,
    exposed: [0.8, 1.2], burial: [0.16, 0.26],
    widthRatio: [0.65, 0.85], depthRatio: [0.5, 0.7],
    taper: [0.08, 0.18], tilt: [2, 8], lateral: 0.05,
    amp: [0.04, 0.08], freq: [1.3, 2.4], waves: 4, ridged: false, flat: false,
  },
  { // 槽 3 腰石·斜倚·棱皱（英石折皱·纵向褶皱读向）
    spectrum: 'angular', base: 'ico', detail: 3,
    exposed: [0.55, 0.8], burial: [0.14, 0.22],
    widthRatio: [0.8, 1.1], depthRatio: [0.55, 0.8],
    taper: [0.05, 0.15], tilt: [10, 20], lateral: 0.07,
    amp: [0.17, 0.24], freq: [3.0, 5.2], waves: 6, ridged: true, flat: true,
  },
  { // 槽 4 点石·立墩（道旁兼坐凳石——露出带 = 坐凳高 40–45cm 锚）
    spectrum: 'mid', base: 'ico', detail: 3,
    exposed: [0.38, 0.45], burial: [0.1, 0.13],
    widthRatio: [0.9, 1.1], depthRatio: [0.55, 0.75],
    taper: [0.02, 0.1], tilt: [0, 5], lateral: 0.04,
    amp: [0.1, 0.15], freq: [1.8, 3.4], waves: 5, ridged: false, flat: false,
  },
  { // 槽 5 点石·卧·浑圆（卵石读向）
    spectrum: 'round', base: 'ico', detail: 2,
    exposed: [0.22, 0.3], burial: [0.1, 0.14],
    widthRatio: [1.5, 1.9], depthRatio: [1.0, 1.25],
    taper: [0.0, 0.04], tilt: [0, 10], lateral: 0.06,
    amp: [0.04, 0.08], freq: [1.3, 2.4], waves: 4, ridged: false, flat: false,
  },
];

/** 单张噪声波（确定性正弦/折脊波——位移连续函数的分量） */
export interface RockWave {
  dir: THREE.Vector3;
  freq: number;
  phase: number;
  weight: number;
}

/** 一块石的形态参数全集（deriveRockMorph 产物——纯数据，测试护栏消费面） */
export interface RockMorph {
  slot: number;
  /** 露出高 E（maxY 目标） */
  exposedHeight: number;
  /** 埋深 B（|minY| 目标） */
  burialDepth: number;
  widthRatio: number;
  depthRatio: number;
  taper: number;
  tiltDeg: number;
  tiltAzimuth: number;
  yaw: number;
  offsetX: number;
  offsetZ: number;
  /** 噪声幅度（护栏钳制后的槽域内值） */
  amp: number;
  waves: RockWave[];
}

const lerp = (band: readonly [number, number], t: number): number => band[0] + t * (band[1] - band[0]);

/**
 * (slot, seed) → 形态参数（纯函数；**rng 消费顺序即契约**）：
 * 11 固定序 draw（E/B/宽深比/收分/倾角/倾角方位/朝向/侧偏×2/幅度）+ 每波 7
 * draw（方向×3/频率/相位/权重）× 槽内恒定波数——同 seed 同结果逐位一致。
 * 全部形变参数经槽规格带 lerp 派生 = **参数域钳制**（形态护栏非事后过滤）。
 */
export function deriveRockMorph(slot: number, seed: number): RockMorph {
  const spec = GARDEN_ROCK_SLOTS[Math.min(Math.max(slot, 0), GARDEN_ROCK_SLOTS.length - 1)]!;
  const rng = mulberry32(seed);
  const exposedHeight = lerp(spec.exposed, rng());
  const burialDepth = lerp(spec.burial, rng());
  const widthRatio = lerp(spec.widthRatio, rng());
  const depthRatio = lerp(spec.depthRatio, rng());
  const taper = lerp(spec.taper, rng());
  const tiltDeg = lerp(spec.tilt, rng());
  const tiltAzimuth = rng() * Math.PI * 2;
  const yaw = rng() * Math.PI * 2;
  const offsetX = (rng() * 2 - 1) * spec.lateral;
  const offsetZ = (rng() * 2 - 1) * spec.lateral;
  const amp = lerp(spec.amp, rng());
  const waves: RockWave[] = [];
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
      freq: lerp(spec.freq, rng()),
      phase: rng() * Math.PI * 2,
      weight: 0.6 + rng() * 0.8,
    });
  }
  return {
    slot: Math.min(Math.max(slot, 0), GARDEN_ROCK_SLOTS.length - 1),
    exposedHeight, burialDepth, widthRatio, depthRatio, taper,
    tiltDeg, tiltAzimuth, yaw, offsetX, offsetZ, amp, waves,
  };
}

/**
 * 石体几何生成（零 rng——morph 参数纯消费）：
 * 基元（单位竖向包络 [-1,1]×比例各向异性）→ 径向噪声位移（位置连续函数——
 * 共位顶点同位移无缝；乘性 d·|p|）→ 收分（顶部收窄）→ 倾角 + 朝向 →
 * mergeVertices 焊接 → 定尺（统一缩放至总高 E+B）→ 侧偏 → maxY = E 平移 →
 * uv 重建（u 方位角 / v 全高归一）→ 法线。
 */
function buildRockGeometry(morph: RockMorph, spec: RockSlotSpec): THREE.BufferGeometry {
  // ── 基元：竖向包络 ±1，W/D 比例进包络（卧/墩读向的横展比例）────────
  let base: THREE.BufferGeometry;
  if (spec.base === 'box') {
    base = new THREE.BoxGeometry(2 * morph.widthRatio, 2, 2 * morph.depthRatio, spec.detail, spec.detail, spec.detail);
  } else {
    base = new THREE.IcosahedronGeometry(1, spec.detail);
    base.scale(morph.widthRatio, 1, morph.depthRatio);
  }
  base.deleteAttribute('normal');
  base.deleteAttribute('uv');

  // ── 径向噪声位移 + 收分（逐顶点、位置的纯函数——确定性且共位一致）────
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
      d += w.weight * (spec.ridged ? 1 - Math.abs(s) - 0.5 : s); // 折脊波中心化 [−0.5, 0.5] / 正弦 [−1, 1]
    }
    d = ((d / weightSum) * morph.amp * radius); // 乘性位移：p' = p·(1 + d)
    p.addScaledVector(dir, d);
    const ny = Math.min(1, Math.max(-1, p.y)); // 包络域钳制（位移微出 ±1 的近似收口）
    const taperFactor = 1 - (morph.taper * (ny + 1)) / 2; // 底 1.0 → 顶 1−taper（埋端保宽，立峰读向）
    p.x *= taperFactor;
    p.z *= taperFactor;
    pos.setXYZ(i, p.x, p.y, p.z);
  }

  // ── 姿态：倾角（水平轴按方位角取向）+ 绕 Y 随机朝向 ──────────────
  const tiltAxis = new THREE.Vector3(Math.cos(morph.tiltAzimuth), 0, Math.sin(morph.tiltAzimuth));
  base.applyMatrix4(new THREE.Matrix4().makeRotationAxis(tiltAxis, (morph.tiltDeg * Math.PI) / 180));
  base.rotateY(morph.yaw);

  // ── 焊接共位顶点（平滑法线前提；位移为位置连续函数本就无缝）────────
  const welded = mergeVertices(base, 1e-4);
  base.dispose(); // 焊接拷贝数据，中间体即弃

  // ── 定尺：统一缩放至总高 E+B（保比例）→ 中心侧偏 → maxY = 露出高 E ──
  welded.computeBoundingBox();
  const extentY = welded.boundingBox!.max.y - welded.boundingBox!.min.y;
  const scale = (morph.exposedHeight + morph.burialDepth) / extentY;
  welded.scale(scale, scale, scale);
  welded.translate(morph.offsetX * scale, 0, morph.offsetZ * scale); // 侧偏（半高比例 × 包络半高 1 × scale）
  welded.computeBoundingBox();
  welded.translate(0, morph.exposedHeight - welded.boundingBox!.max.y, 0); // maxY = 露出高；minY = −埋深

  // ── uv 重建（满 [0,1]²；u 环绕单缝 / v 全高归一——苔面下部混合的 Step 2 消费域）
  welded.computeBoundingBox();
  const { min, max } = welded.boundingBox!;
  const height = max.y - min.y;
  const uv = welded.getAttribute('position') as THREE.BufferAttribute;
  const uvArray = new Float32Array(uv.count * 2);
  for (let i = 0; i < uv.count; i++) {
    const x = uv.getX(i);
    const y = uv.getY(i);
    const z = uv.getZ(i);
    uvArray[i * 2] = Math.atan2(x, z) / (Math.PI * 2) + 0.5;
    uvArray[i * 2 + 1] = height > 0 ? (y - min.y) / height : 0;
  }
  welded.setAttribute('uv', new THREE.BufferAttribute(uvArray, 2));

  welded.computeVertexNormals(); // 平滑法线（棱槽由材质 flatShading 覆盖——几何法线恒在，健康面不变）
  return welded;
}

/** 石体色卡（preset 私有域——build 只改石体基调底材；swatch 与此同源） */
const STONE_PRESETS = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0x67707a, roughness: 0.9 }, // 灰青（最常见——英石青灰/青石青灰/湖石灰）
  ochre: { color: 0xb08a4f, roughness: 0.78 }, // 黄褐（黄蜡石橙黄—蜡黄；蜡状光泽 → 糙度低档）
  moss: { color: 0x7b8760, roughness: 0.95 }, // 苔面（苔绿基底承载下部苔被——rock-moss 配方上部还原石本色；swatch 同源）
} as const;

/** 卡防御面：非 'ochre'/'moss' 一律默认卡（读侧归一在 resolveDeclaredPreset；build 只认本资产三卡） */
function presetCardOf(preset: string | undefined): { color: number; roughness: number } {
  if (preset === 'ochre') return STONE_PRESETS.ochre;
  if (preset === 'moss') return STONE_PRESETS.moss;
  return STONE_PRESETS[DEFAULT_COLOR_PRESET_ID];
}

/** seed → 槽序号（morphSeedOf 逐位比对还原；非槽种子回落 slot-0 谱位——coreopsis 先例同构） */
function slotIndexOfSeed(seed: number): number {
  for (let slot = 0; slot < GARDEN_ROCK_SLOTS.length; slot++) {
    if (seed === morphSeedOf(meta.id, slot)) return slot;
  }
  return 0;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_garden_rock',
  name: '景观石',
  category: 'nature',
  tags: ['自然', '景观石', '置石', 'garden rock'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  // 放置侧变体：比例散布（散置组「三不等」大小不等）+ 全向朝向（观赏面朝向自由）；
  // hueJitter 不用——石色域由色卡表达，hue 漂移会跨石种色相（模块头「边界」）
  variants: { scaleJitter: 0.12, rotationJitter: 180 },
  shapeFamily: { size: 6 }, // D19：6 形态槽（体量三档 × 姿态 × 圆/棱谱位——模块头逐槽差异轴记档）
  taxonomy: { category: 'nature', family: 'natural-prop' }, // 自然小物域首例（nature 大类首个真实消费者 + natural-prop family 首例值——D21 预留值启用）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '灰青', swatch: '#67707a' }, // swatch 与 STONE_PRESETS default 底色同源
    { id: 'ochre', label: '黄褐', swatch: '#b08a4f' }, // 卡 id 入卡 id 域（metadata-taxonomy 记档归 Step 3 接线）
    { id: 'moss', label: '苔面', swatch: '#7b8760' }, // 苔绿基底 + rock-moss 下部苔被混合（Step 2 终态——swatch 与底色同源）
  ],
  proceduralProfile: { heightRange: { min: 0.32, max: 2.77 }, widthRange: { min: 0.52, max: 2.99 } }, // 全高（max−min 含埋深段——assetTaxonomy 实测落带口径统一，T027.1 主代理裁定）跨 6 槽 canonical 实测带；露出高带（maxY 口径）= [0.22, 2.27]（数值见模块头面数账——观赏体量记账位）
  triangleCount: 720, // 多槽上界实数 = 槽 1/2（Ico d5 = 每面 36 细分 × 20 面）；槽 0 Box7=588 / 槽 3–4 d3=320 / 槽 5 d2=180（模块头面数账）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.seed = morphSeed（SourceCache 传 morphSeedOf(assetId, slot)；缺省 = slot-0 锚点）
  const seed = params?.seed ?? morphSeedOf(meta.id, 0);
  // params.preset = 色卡 id（石变埋深不变——只改石体基调底材；非本资产三卡一律默认卡）
  const card = presetCardOf(params?.preset);
  // params.level 忽略：单档 high（不声明 levels/representations；请求他档回落本档为防御面）
  const slot = slotIndexOfSeed(seed);
  const spec = GARDEN_ROCK_SLOTS[slot]!;
  const morph = deriveRockMorph(slot, seed);
  const geometry = buildRockGeometry(morph, spec);
  // 石体材质：facility 配方消费（Step 2）——moss 卡走苔被混合配方、干石卡（default/ochre）
  // 走中性粗面配方；底色/糙度来自色卡走材质 uniform（配方只叠加质感不接管底材语义）
  const material = params?.preset === 'moss'
    ? createFacilityRockMossMaterial({ color: card.color, metalness: 0, roughness: card.roughness })
    : createFacilityRockMaterial({ color: card.color, metalness: 0, roughness: card.roughness });
  material.flatShading = spec.flat; // 棱槽棱面化（黄石/英石读向）；圆/中槽平滑——flatShading 进 three program 缓存参数，与注入键正交（两谱位不合成同 program 假设）
  return { geometry, material }; // 单材质单值形态（非数组——单部件无分组）
}
