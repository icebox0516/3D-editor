/**
 * runtime/procedural/assets/asset_sedan.asset —— 程序化车辆资产：中型三厢轿车（T026.1，车辆域首例）。
 *
 * 职责：园区最高频车辆语义的纯代码几何与参数化底材——三厢分段车身（下车体
 *      loft + 温室 loft + DLO 玻璃带）+ 四轮组（轮胎/轮毂亮辐条）+ 轮拱开窗
 *      与内衬 + 端部灯组/格栅分区 + 腰线镀铬条 + 后视镜；原点 = 底面中心
 *      （y=0 是贴地面 = 轮胎接地点，车头朝 +X）。
 * 尺寸定档（Spec @1.0 §2 B 级带内取值，逐值推导；带 = 长 4.88–5.01 / 宽
 *      1.83–1.87 / 高 1.44–1.49 / 轴距 2.82–2.87 / 轮径〔含胎〕0.63–0.68）：
 *      长 4.92（凯美瑞 4915/天籁 4920 高频簇取整）；宽 1.85（天籁/帕萨特
 *      1850 簇）；高 1.47（带中值——为 H/轮径比落 B 级核心带服务：1.47 /
 *      0.668 = 2.20 ∈ 2.16–2.21〔B 级核心〕，带 2.16–2.34）；
 *      轴距 2.85（带中值上侧——轴距/轮径 = 2.85/0.668 = 4.26 ∈ 4.2–4.3、
 *      轴距/车长 = 0.579 ∈ 0.56–0.58）；前悬 0.95 / 后悬 1.12（典型
 *      前 0.9–1.0 / 后 1.0–1.15 Inferred 带，总悬/车长 = 42.1% ∈ 41–45%）；
 *      轮径 0.668（215/55R17 = 668mm 最普配规格）；轮距 1.585（B 级 1584–
 *      1620 簇，轮距/车宽 = 0.857 ∈ 0.84–0.87）；胎宽 0.225（225/50R17 雅阁
 *      簇）；离地 0.13（全域典型 110–150 中值）。车长/轮径 = 7.37 ∈ 7.2–7.6。
 *      裁量记档：①轮胎 = 18 边内接圆柱（半径 = 名义轮半径，底顶点严格接地
 *      minY=0；边中点矢高 5mm 视觉不可辨，视觉轮径 = 名义 0.668）；
 *      ②三段比 = 机舱 26 : 乘员舱 49 : 行李箱 25（Inferred 读向带 22–30:
 *      40–50:20–25 内取整——行李箱段取带上缘强化三厢台阶读向）；③后视镜
 *      尺寸收在车身包络内（宽 1.85 = 车身宽——规格车宽本不含后视镜口径，
 *      本资产取不越带处理，包裹盒宽实测 1.85 落 1.83–1.87 带）；④门缝/
 *      门把手/雨刮/排气不建模（非中距身份面）；⑤B 柱
 *      亮黑带 = 侧窗双面板间隙读向（7cm 车身色带），A/C 柱 = 玻璃面板与
 *      温室端部退让带；⑥静态停放姿态（T005 行驶动画联动位保留——动画位
 *      声明不丢失）。
 * 材质分层表（materialIndex → 部件 → 材质；配方实现在 procedural/materials/
 *      facilityMaterials.ts 复用谱系，uv 域：loft 自建 uv = u 环向 0–1 /
 *      v 纵向 0–1，基元 = 默认展开）：
 *      0 车漆组（下车体 loft + 温室 loft + 后视镜壳 ×2）—— 纯参数化底材
 *                          <色卡>/按卡 metalness/按卡 roughness（车漆高光泽，
 *                          Spec §3：素色均匀高光 ∥ 金属漆镜面反射带——
 *                          uniform 差异共享 program；**preset 消费面（唯一
 *                          随卡变层）**）
 *      1 DLO 玻璃组（前风挡 + 后风挡 + 侧窗面板 ×4）—— 深色高反差带：
 *                          纯底材 #141a21/0.35/0.08（中距近黑高反差，Spec §3）
 *      2 头灯组 ×2         —— 透明罩浅调：纯底材 #bfc9d2/0.4/0.12
 *      3 尾灯组 ×2         —— 暗红罩：纯底材 #5c0e13/0.25/0.18
 *      4 深色塑件组（格栅 + 下进气口 + 后保下沿 + 轮拱内衬 ×4 + 后视镜支脚
 *                          ×2）—— 哑光黑塑件：纯底材 #15171a/0.1/0.65
 *      5 镀铬组（格栅上沿亮条 + 腰线亮条 ×2）—— 亮面金属：底材 #d6dade/
 *                          0.95/0.18 + metal-brush-pole 注入（facility 配方
 *                          复用，Spec §3 窗线下缘镀铬亮线小面积高光）
 *      6 轮胎组 ×4         —— 亚光黑胎侧：底材 #17181a/0/0.95 +
 *                          rubber-mold 注入（facility 配方复用，Spec §2.3）
 *      7 轮毂组（轮毂 ×4 + 辐条 ×20）—— 亮面金属辐条：底材 #b6bcc2/0.9/
 *                          0.3 + metal-brush-pole 注入（中距「亮辐 × 深色
 *                          胎侧」对比读向，Spec §2.3）
 * 色卡消费（T026.1 车辆域首例色卡——「一资产多卡同几何」首证，resolvePoolKey
 *      扩展必答载体）：build 消费 params.preset——非本资产六卡一律默认卡
 *      （读侧归一 resolveDeclaredPreset 已兜底一层，build 防御面只认本资产
 *      六卡，缺省路径逐位一致）；只改车漆基调材质（0 组底材 color 与
 *      metalness/roughness 按卡调参——素色/金属漆两相，结构面与分层划分
 *      不变——D44 #1「冠变干不变」车辆移植同则〔车变轮不变〕）。卡值私有
 *      域（hex 全落 Spec §4.2/§4.3 实测簇区间内，中国流行度降序）：
 *      default 白 #f6f7f9 —— 权重主卡（中国白 57–58%，#F4F5F7–#FFFFFF 区间）
 *      black   黑 #101318 —— 中国黑 21%（#0B0E12–#171A1E 区间）
 *      gray    灰 #83898f —— 中性色簇（#7A7974–#8C939A 区间）
 *      silver  银 #b8c0c4 —— 中国银 4%（#9BA8AB–#C9CDD1 区间）
 *      red     红 #93151f —— 点缀卡（#880100–#9E1F2E 区间）
 *      blue    蓝 #27437c —— 点缀卡（#1D316C–#2F4E8F 区间，中国 B 级带
 *                          可见度高于红）
 * 面数账目（实测，T026.1 探针——主代理定档线 ≤6000，工程记录口径）：
 *      2556 三角面 / 2540 顶点（车漆组 1576 = 下车体 loft 1332 + 温室 220 +
 *      后视镜 24；轮胎 288 + 轮毂辐条 432 + 塑件 156 + 灯组 48 + 镀铬 36 +
 *      DLO 玻璃 20；六卡同几何——preset 不换面数）；包围盒长 4.960（车体
 *      4.92 + 前端灯/格栅件微出 0.02 + 尾灯微出 0.02）/ 宽 1.850（车身宽，
 *      后视镜收在包络内）/ 高 1.470（顶棚冠峰）；minY = 0（轮胎接地点，
 *      18 边内接圆柱底顶点）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）
 *      不进 build（T002.3 seed 掷骰烘 transform/instanceColor——rotationJitter
 *      180 = 停放朝向随机；hueJitter 3 = 车漆色差微漂；scaleJitter 0 显式
 *      声明 = **比例是身份承重面，同车型不做缩放抖动**）；单槽形态族（无形态
 *      变体，变体 = 色卡）——seed/preset 参数化构建路径声明闸门与批 A 锥
 *      同语义（shapeFamily 缺声明 → 池键无卡段同桶 + build 收不到 preset，
 *      色卡静默失效）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { createFacilityPoleMetalMaterial, createFacilityRubberMoldMaterial } from '../materials/facilityMaterials';
import type { VehicleShapeProfile } from '../vehicle/vehicleShapeProfile';

/** 车漆色卡（preset 私有域——build 只改车漆基调组；素色/金属漆两相按卡调参；swatch 与此同源） */
const PAINT_PRESETS: Record<string, { color: number; metalness: number; roughness: number }> = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0xf6f7f9, metalness: 0.05, roughness: 0.2 }, // 素白（默认卡）：素色均匀高光（Spec §4.3 白区间）
  black: { color: 0x101318, metalness: 0.25, roughness: 0.12 }, // 黑：镜面感最强（Spec §4.3 黑区间）
  gray: { color: 0x83898f, metalness: 0.55, roughness: 0.3 }, // 灰：金属漆（Spec §4.3 灰区间）
  silver: { color: 0xb8c0c4, metalness: 0.75, roughness: 0.28 }, // 银：金属漆中距最平档（Spec §4.3 银区间）
  red: { color: 0x93151f, metalness: 0.4, roughness: 0.25 }, // 红：点缀卡（Spec §4.3 红区间）
  blue: { color: 0x27437c, metalness: 0.5, roughness: 0.25 }, // 蓝：点缀卡（Spec §4.3 蓝区间）
};

/**
 * 轿车形态定档（VehicleShapeProfile 草案契约的第一实例消费点——契约只定
 * 参数位，全部数值依据与本注释为资产私有；推导链见模块头「尺寸定档」段）。
 */
export const SEDAN_PROFILE: VehicleShapeProfile = {
  // ── 轮组（Spec §2.3：轮径 215/55R17=668 / 胎宽 225 簇 / 轮距 1584–1620 簇）──
  wheelDiameter: 0.668, // 含胎（承重带 0.63–0.68，B 级核心 0.657–0.679 内）
  tireWidth: 0.225, // 225/50R17（雅阁簇；带 195–245）
  trackWidth: 1.585, // 轮距/车宽 0.857 ∈ 0.84–0.87
  archRadiusRatio: 1.12, // 轮拱开窗 +12%（Inferred 读向 +10–15%）
  rimRadiusRatio: 0.56, // 17″ 轮辋/轮径比 ≈ 0.645·0.87 实际可视亮面折档
  spokeCount: 5, // 双 5 辐 Y 形主流读向（Spec §2.3 五辐/双五辐簇）
  // ── 底盘（Spec §2.1 五车系聚簇 B 级带）──
  length: 4.92, // 凯美瑞 4915/天籁 4920 高频簇（承重带 4.88–5.01）
  width: 1.85, // 天籁/帕萨特 1850 簇（承重带 1.83–1.87，不含后视镜口径）
  height: 1.47, // 带中值；H/轮径 = 1.47/0.668 = 2.20 ∈ B 级核心 2.16–2.21
  wheelbase: 2.85, // 轴距/车长 0.579；轴距/轮径 4.26（承重带 2.82–2.87）
  frontOverhang: 0.95, // 前 0.9–1.0 Inferred 带
  rearOverhang: 1.12, // 后 1.0–1.15 Inferred 带（总悬/车长 42.1% ∈ 41–45%）
  rideHeight: 0.13, // 全域典型 110–150mm 中值（单源天籁 129–133 佐证）
  // ── 车壳三厢（Spec §2.2 Inferred 读向带；三段比 26:49:25 和为 1）──
  hoodRatio: 0.26, // 机舱段（带 22–30%）
  cabinRatio: 0.49, // 乘员舱段（带 40–50%）
  trunkRatio: 0.25, // 行李箱段（带 20–25%，取上缘强化台阶读向）
  beltlineRatio: 0.6, // 腰线（带 55–65%）
  dloBandRatio: 0.34, // DLO 玻璃带（带 25–35%）
  roofHalfWidthRatio: 0.71, // 顶棚半宽/车宽半（tumblehome 上端）
  planTaperFrontRatio: 0.925, // 车头端平面收窄（工程定档）
  planTaperRearRatio: 0.94, // 车尾端平面收窄（工程定档）
  windshieldRunRatio: 0.163, // 风挡水平跨 0.80m（工程定档）
  rearGlassRunRatio: 0.108, // C 柱水平跨 0.53m（工程定档）
  // ── 灯组（Spec §3 端部分区读向；工程定档）──
  headlampHeightRatio: 0.53,
  taillampHeightRatio: 0.56,
  lampWidthRatio: 0.15,
  lampHeightRatio: 0.062,
};

// ── 派生常量（自 SEDAN_PROFILE 纯函数派生，零额外数值面）──────────────
const P = SEDAN_PROFILE;
const HALF_L = P.length / 2; // ±X 端
const HALF_W = P.width / 2; // 最大半宽（侧围）
const BELT = P.beltlineRatio * P.height; // 腰线高
const DLO_TOP = BELT + P.dloBandRatio * P.height; // DLO 带顶 = 温室侧沿推导基
const RAIL_DROP = P.height - DLO_TOP; // 顶棚面 → 侧沿落差（dloBandRatio 反解）
const AXLE_F = HALF_L - P.frontOverhang; // 前轴 X
const AXLE_R = AXLE_F - P.wheelbase; // 后轴 X
const WHEEL_R = P.wheelDiameter / 2; // 轮半径（名义）
const WHEEL_CY = WHEEL_R; // 轮心高 = 半径（接地）
const ARCH_R = WHEEL_R * P.archRadiusRatio; // 轮拱开窗半径
const COWL_X = HALF_L - P.hoodRatio * P.length; // 机舱段终点（风挡下沿）
const TRUNK_X = COWL_X - P.cabinRatio * P.length; // 乘员舱段终点（C 柱基/台阶）
const ROOF_F_X = COWL_X - P.windshieldRunRatio * P.length; // 顶棚前沿
const ROOF_R_X = TRUNK_X + P.rearGlassRunRatio * P.length; // 顶棚后沿
const TIRE_R_POLY = WHEEL_R; // 18 边内接圆柱半径 = 名义轮半径（底顶点严格接地 minY=0，边中点矢高 5mm 视觉不可辨）
const HUB_R = WHEEL_R * P.rimRadiusRatio; // 轮毂亮面半径

// 定档冗余一致性守护（rearOverhang / trunkRatio 的消费点——悬置与三段比是双描述
// 冗余参数，错档即比例身份失真；构建期暴露不留静默失配）
if (Math.abs(P.frontOverhang + P.wheelbase + P.rearOverhang - P.length) > 1e-6) {
  throw new Error('asset_sedan: SEDAN_PROFILE 前悬 + 轴距 + 后悬 ≠ 车长（悬置冗余失配）');
}
if (Math.abs(P.hoodRatio + P.cabinRatio + P.trunkRatio - 1) > 1e-6) {
  throw new Error('asset_sedan: SEDAN_PROFILE 三段比之和 ≠ 1（三厢分段失配）');
}

// ── 车体剪影分段键控（x 升序；工程定档——身份锚已由上方派生常量承载）──
const TOP_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.9], [-2.1, 0.965], [-1.7, 1.005], [TRUNK_X, 1.015], [-1.1, 0.9],
  [0.2, 0.898], [COWL_X, 0.905], [1.7, 0.89], [2.18, 0.855], [HALF_L, 0.8],
]; // 下车体顶面（前保上沿 → 机舱盖 → 肩线面 → 行李箱台阶跳升 → 尾箱盖 → 尾沿）
const SHOULDER_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.78], [-1.8, 0.885], [TRUNK_X, 0.9], [0, BELT], [COWL_X, BELT],
  [1.6, 0.855], [2.1, 0.77], [HALF_L, 0.62],
]; // 侧缘上端（腰线沿程——后段微抬的车肩读向）
const ROCKER_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.34], [-2.32, 0.26], [-2.14, 0.22], [2.14, 0.22], [2.32, 0.26], [HALF_L, 0.34],
]; // 侧裙下缘（端部保险杠下沿抬升）
const UNDER_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.26], [-2.34, 0.18], [-2.2, P.rideHeight], [2.2, P.rideHeight], [2.34, 0.18], [HALF_L, 0.26],
]; // 下车体底面（rideHeight 离地间隙）
// 温室（greenhouse）剪影键控
const GH_TOP_KEYS: readonly (readonly [number, number])[] = [
  [TRUNK_X, 1.02], [ROOF_R_X, 1.425], [-0.1, P.height], [ROOF_F_X, 1.445], [COWL_X, 0.925],
]; // 风挡斜面 → 顶棚冠 → C 柱斜面（三厢台阶后段）
const GH_BASE_KEYS: readonly (readonly [number, number])[] = [
  [TRUNK_X, 0.745], [-0.7, 0.785], [0, 0.795], [0.7, 0.775], [COWL_X, 0.7],
]; // 温室基半宽（埋入肩线下）
const GH_RAIL_KEYS: readonly (readonly [number, number])[] = [
  [TRUNK_X, 0.52], [-0.7, 0.64], [-0.1, P.roofHalfWidthRatio * HALF_W], [ROOF_F_X, 0.6], [COWL_X, 0.44],
]; // 顶棚侧沿半宽

// ── 通用小工具（确定性纯函数）────────────────────────────────────────
/** 分段线性键控插值（keys x 升序；越界取端值） */
function profileAt(keys: readonly (readonly [number, number])[], x: number): number {
  if (x <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (x <= keys[i][0]) {
      const [x0, y0] = keys[i - 1];
      const [x1, y1] = keys[i];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return keys[keys.length - 1][1];
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
}

/** 平面收窄半宽：端部 0.55m 内余弦混合收窄（plan 视图圆角） */
function halfWidthAt(x: number): number {
  const dEnd = Math.min(HALF_L - x, x + HALF_L);
  const e = Math.max(0, 1 - dEnd / 0.55);
  const shape = e * e * (3 - 2 * e);
  const endRatio = x >= 0 ? P.planTaperFrontRatio : P.planTaperRearRatio;
  return HALF_W * (1 - (1 - endRatio) * shape);
}

/** 轮拱开窗：侧缘下缘沿轮心圆弧抬升 + 底缘内收强度（前/后拱取最大） */
function archAt(x: number): { ySide: number; tuck: number } {
  let ySide = profileAt(ROCKER_Y_KEYS, x);
  let tuck = 0;
  for (const axle of [AXLE_F, AXLE_R]) {
    const dx = Math.abs(x - axle);
    const a = 1 - smoothstep(ARCH_R, ARCH_R + 0.12, dx);
    if (a <= 0) continue;
    const curve = WHEEL_CY + Math.sqrt(Math.max(0, ARCH_R * ARCH_R - dx * dx));
    ySide = THREE.MathUtils.lerp(ySide, Math.max(ySide, curve), a);
    tuck = Math.max(tuck, a);
  }
  return { ySide, tuck };
}

/**
 * 环带 loft：rings[站][环点]（站序 = 前→后，环序 = 底心 → +z 侧 → 顶心 → −z 侧），
 * 两端平盖扇形（盖环顶点独立复制保锐边）。自建 uv：u 环向 / v 纵向。
 */
function loftGeometry(rings: THREE.Vector3[][]): THREE.BufferGeometry {
  const n = rings.length;
  const k = rings[0].length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let s = 0; s < n; s++) {
    for (let i = 0; i < k; i++) {
      positions.push(rings[s][i].x, rings[s][i].y, rings[s][i].z);
      uvs.push(i / k, s / (n - 1));
    }
  }
  for (let s = 0; s < n - 1; s++) {
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k;
      const a = s * k + i, b = s * k + j, c = (s + 1) * k + j, d = (s + 1) * k + i;
      indices.push(a, b, c, a, c, d);
    }
  }
  // 两端平盖（独立顶点 + 中心扇形；前盖绕序反转保 -X→+X 外法线）
  for (const [s, flip] of [[0, true], [n - 1, false]] as const) {
    const centerIndex = positions.length / 3;
    const cy = rings[s].reduce((sum, p) => sum + p.y, 0) / k;
    positions.push(rings[s][0].x, cy, 0);
    uvs.push(0.5, 0.5);
    const ringBase = positions.length / 3;
    for (let i = 0; i < k; i++) {
      positions.push(rings[s][i].x, rings[s][i].y, rings[s][i].z);
      uvs.push(i / k, 0.75);
    }
    for (let i = 0; i < k; i++) {
      const j = (i + 1) % k;
      const a = ringBase + i, b = ringBase + j;
      if (flip) indices.push(centerIndex, b, a);
      else indices.push(centerIndex, a, b);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** 网格面片（rows×cols 点阵，行序底→顶、列序前→后；flip 反绕供 −z 侧镜像） */
function gridGeometry(grid: THREE.Vector3[][], flip: boolean): THREE.BufferGeometry {
  const rows = grid.length, cols = grid[0].length;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      positions.push(grid[r][c].x, grid[r][c].y, grid[r][c].z);
      uvs.push(c / (cols - 1), r / (rows - 1));
    }
  }
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const a = r * cols + c, b = (r + 1) * cols + c, cc = (r + 1) * cols + c + 1, d = r * cols + c + 1;
      if (flip) indices.push(a, cc, b, a, d, cc);
      else indices.push(a, b, cc, a, cc, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_sedan',
  name: '轿车',
  category: 'vehicle',
  tags: ['车辆', '轿车', '三厢车', 'sedan'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  variants: { scaleJitter: 0, rotationJitter: 180, hueJitter: 3 }, // 朝向随机 + 车漆微漂；scaleJitter 0 显式声明——比例是身份承重面（车高/轮径、轴距/车长带），同车型不缩放抖动
  taxonomy: { category: 'vehicle', family: 'automobile' }, // 机动车聚簇（T026.1 车辆域首例；与车身契约层同界）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '白', swatch: '#f6f7f9' }, // 权重主卡：中国白 57–58%（swatch 与车漆默认卡同源 PAINT_PRESETS）
    { id: 'black', label: '黑', swatch: '#101318' },
    { id: 'gray', label: '灰', swatch: '#83898f' },
    { id: 'silver', label: '银', swatch: '#b8c0c4' },
    { id: 'red', label: '红', swatch: '#93151f' },
    { id: 'blue', label: '蓝', swatch: '#27437c' },
  ],
  // 单槽形态族（变体 = 色卡而非形态槽）——seed/preset 参数化构建路径的声明闸门：
  // resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset 声明面
  //（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默失效——锥/伞先例）。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 1.47, max: 1.47 }, widthRange: { min: 4.96, max: 4.96 } }, // 细模包围盒实测（T026.1 探针：h 1.470 / 水平展幅 = 长 4.960——max(X,Z) 口径）
  triangleCount: 2556, // 实测（≤6000 线；六卡同几何）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 车身色卡 id：未知卡一律默认卡（缺省路径逐位一致——车变轮
  // 不变，只改 0 组车漆底材 color/metalness/roughness）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const paint = PAINT_PRESETS[card] ?? PAINT_PRESETS[DEFAULT_COLOR_PRESET_ID];

  // ── 下车体 loft（0 组·车漆：三厢剪影主体 + 轮拱开窗）──────────────
  const stations = [
    HALF_L, 2.42, 2.36, 2.28, 2.18, 2.06, 1.94, 1.82, 1.7, 1.58, 1.46, 1.34, 1.22,
    1.1, 0.96, 0.78, 0.58, 0.36, 0.12, -0.12, -0.36, -0.58, -0.78, -0.94, -1.08,
    -1.18, TRUNK_X, -1.32, -1.44, -1.58, -1.72, -1.86, -2.0, -2.14, -2.28, -2.4, -HALF_L,
  ];
  const bodyRings = stations.map((x) => {
    const hw = halfWidthAt(x);
    const under = profileAt(UNDER_Y_KEYS, x);
    const deck = profileAt(TOP_Y_KEYS, x);
    const shoulder = profileAt(SHOULDER_Y_KEYS, x);
    const { ySide, tuck } = archAt(x);
    const ubZ = THREE.MathUtils.lerp(0.8 * hw, 0.6 * hw, tuck); // 轮拱段底缘内收让位轮胎
    // +z 半环（底 → 顶）：底缘 → 侧围（含轮拱抬升）→ 腰线 → 肩线 → 顶面
    const half: readonly (readonly [number, number])[] = [
      [ubZ, under],
      [hw, ySide],
      [hw * 0.999, ySide + 0.45 * (shoulder - ySide)],
      [hw * 0.997, ySide + 0.82 * (shoulder - ySide)],
      [hw * 0.984, shoulder],
      [hw * 0.952, shoulder + 0.55 * (deck - shoulder)],
      [hw * 0.92, deck - 0.018],
      [hw * 0.55, deck],
    ];
    const ring = [new THREE.Vector3(0, under, 0)];
    for (const [z, y] of half) ring.push(new THREE.Vector3(x, y, z));
    ring.push(new THREE.Vector3(x, deck, 0));
    for (let i = half.length - 1; i >= 0; i--) ring.push(new THREE.Vector3(x, half[i][1], -half[i][0]));
    return ring;
  });
  const lowerHull = loftGeometry(bodyRings);

  // ── 温室 loft（0 组·车漆：A 柱/顶棚/C 柱三厢后剪影）───────────────
  const baseY = 0.845; // 温室基埋入肩线下（接缝隐藏）
  const ghTopAt = (x: number) => profileAt(GH_TOP_KEYS, x);
  // 顶棚侧沿：DLO 带推导落差（RAIL_DROP）为常态；风挡下沿段（topG 贴近基线）
  // 取段高 70% 保环不退化（A 柱侧沿沿风挡斜面爬升）
  const ghRailYAt = (x: number) => Math.max(ghTopAt(x) - RAIL_DROP, baseY + (ghTopAt(x) - baseY) * 0.7);
  const ghBaseAt = (x: number) => profileAt(GH_BASE_KEYS, x);
  const ghRailZAt = (x: number) => profileAt(GH_RAIL_KEYS, x);
  const ghStations = [COWL_X, 0.98, 0.72, ROOF_F_X, 0.16, -0.1, -0.44, ROOF_R_X, -0.92, -1.1, TRUNK_X]; // -0.1 = 顶棚冠峰测站
  const ghRings = ghStations.map((x) => {
    const top = ghTopAt(x);
    const railY = ghRailYAt(x);
    const gb = ghBaseAt(x);
    const rz = ghRailZAt(x);
    const mid = (t: number) => new THREE.Vector3(x, baseY + (railY - baseY) * t, gb + (rz - gb) * t);
    const half = [new THREE.Vector3(x, baseY, gb), mid(0.45), new THREE.Vector3(x, railY, rz), new THREE.Vector3(x, top, rz * 0.55)];
    const ring = [new THREE.Vector3(x, baseY, 0)];
    for (const p of half) ring.push(p);
    ring.push(new THREE.Vector3(x, top, 0));
    for (let i = half.length - 1; i >= 0; i--) ring.push(new THREE.Vector3(x, half[i].y, -half[i].z));
    return ring;
  });
  const greenhouse = loftGeometry(ghRings);

  // ── DLO 玻璃带（1 组：前风挡 + 后风挡 + 侧窗 ×2/侧，proud 0.014）────
  const glassParts: THREE.BufferGeometry[] = [];
  const vp = new THREE.Vector3(0.0076, 0.0117, 0); // 前风挡斜面外法线偏移 0.014
  glassParts.push(
    gridGeometry(
      [
        [new THREE.Vector3(1.09 + vp.x, 0.965 + vp.y, -0.7), new THREE.Vector3(1.09 + vp.x, 0.965 + vp.y, 0.7)],
        [new THREE.Vector3(0.47 + vp.x, 1.405 + vp.y, -0.585), new THREE.Vector3(0.47 + vp.x, 1.405 + vp.y, 0.585)],
      ],
      false,
    ),
  );
  const rp = new THREE.Vector3(-0.009, 0.0107, 0); // 后风挡斜面外法线偏移 0.014
  glassParts.push(
    gridGeometry(
      [
        [new THREE.Vector3(-1.179 + rp.x, 1.066 + rp.y, -0.6), new THREE.Vector3(-1.179 + rp.x, 1.066 + rp.y, 0.6)],
        [new THREE.Vector3(-0.789 + rp.x, 1.396 + rp.y, -0.575), new THREE.Vector3(-0.789 + rp.x, 1.396 + rp.y, 0.575)],
      ],
      true,
    ),
  );
  const sideGlass = (xs: number[], flip: boolean): THREE.BufferGeometry => {
    const grid: THREE.Vector3[][] = [[], []];
    for (const x of xs) {
      const railY = ghRailYAt(x);
      const gb = ghBaseAt(x);
      const rz = ghRailZAt(x);
      const yTop = railY - 0.042, yBot = BELT + 0.02;
      // 沿 tumblehome 直斜面（(gb, baseY) → (rz, railY)）取表面 z 后外推 0.014
      const zAt = (y: number) => gb + ((rz - gb) * (y - baseY)) / (railY - baseY);
      grid[0].push(new THREE.Vector3(x, yBot, (zAt(yBot) + 0.014) * (flip ? -1 : 1)));
      grid[1].push(new THREE.Vector3(x, yTop, (zAt(yTop) + 0.014) * (flip ? -1 : 1)));
    }
    return gridGeometry(grid, flip);
  };
  glassParts.push(sideGlass([0.97, 0.54, 0.1], false), sideGlass([0.97, 0.54, 0.1], true)); // 前门窗（L/R）
  glassParts.push(sideGlass([0.03, -0.45, -0.92], false), sideGlass([0.03, -0.45, -0.92], true)); // 后门窗+后三角窗（L/R，B 柱亮黑带 = 双面板间隙）

  // ── 端部灯组 / 格栅分区 / 饰条 / 后视镜（基原件）───────────────────
  const box = (sx: number, sy: number, sz: number, x: number, y: number, z: number): THREE.BoxGeometry => {
    const g = new THREE.BoxGeometry(sx, sy, sz);
    g.translate(x, y, z);
    return g;
  };
  const lampW = P.lampWidthRatio * P.width / 2;
  const lampH = P.lampHeightRatio * P.height;
  const headY = P.headlampHeightRatio * P.height;
  const tailY = P.taillampHeightRatio * P.height;
  const headlamps = [
    box(0.06, lampH, lampW, HALF_L - 0.01, headY, 0.6),
    box(0.06, lampH, lampW, HALF_L - 0.01, headY, -0.6),
  ];
  const taillamps = [
    box(0.05, lampH, lampW, -HALF_L + 0.015, tailY, 0.615),
    box(0.05, lampH, lampW, -HALF_L + 0.015, tailY, -0.615),
  ];
  const trimParts: THREE.BufferGeometry[] = [
    box(0.05, 0.15, 0.95, HALF_L - 0.005, 0.71, 0), // 上格栅（深色分区）
    box(0.05, 0.115, 1.1, HALF_L - 0.005, 0.335, 0), // 下进气口
    box(0.05, 0.2, 1.15, -HALF_L + 0.005, 0.36, 0), // 后保下沿深色
    box(0.09, 0.024, 0.07, 1.02, 0.915, 0.89), // 后视镜支脚 R
    box(0.09, 0.024, 0.07, 1.02, 0.915, -0.89), // 后视镜支脚 L
  ];
  for (const axle of [AXLE_F, AXLE_R]) {
    for (const side of [1, -1]) {
      const liner = new THREE.CylinderGeometry(ARCH_R - 0.016, ARCH_R - 0.016, 0.24, 12, 1, true, Math.PI / 2, Math.PI);
      liner.rotateX(Math.PI / 2); // 轴 → Z（轮拱上半圆内衬，遮轮拱开窗内暗面）
      liner.translate(axle, WHEEL_CY, side * (P.trackWidth / 2));
      trimParts.push(liner);
    }
  }
  const chromeParts = [
    box(0.028, 0.022, 0.97, HALF_L - 0.002, 0.795, 0), // 格栅上沿亮条
    box(2.33, 0.026, 0.02, -0.025, 0.884, 0.857), // 腰线镀铬条 R（窗线下缘亮线）
    box(2.33, 0.026, 0.02, -0.025, 0.884, -0.857), // 腰线镀铬条 L
  ];
  const mirrorHeads = [
    box(0.19, 0.1, 0.08, 1.02, 0.945, 0.875),
    box(0.19, 0.1, 0.08, 1.02, 0.945, -0.875),
  ];

  // ── 轮组（轮胎 rubber-mold / 轮毂+辐条 pole-metal；接地 = minY 0）──
  const tireParts: THREE.BufferGeometry[] = [];
  const hubParts: THREE.BufferGeometry[] = [];
  for (const axle of [AXLE_F, AXLE_R]) {
    for (const side of [1, -1]) {
      const z = side * (P.trackWidth / 2);
      const tire = new THREE.CylinderGeometry(TIRE_R_POLY, TIRE_R_POLY, P.tireWidth, 18);
      tire.rotateX(Math.PI / 2);
      tire.translate(axle, WHEEL_CY, z);
      tireParts.push(tire);
      const hub = new THREE.CylinderGeometry(HUB_R, HUB_R, P.tireWidth - 0.015, 12);
      hub.rotateX(Math.PI / 2);
      hub.translate(axle, WHEEL_CY, z);
      hubParts.push(hub);
      for (let k = 0; k < P.spokeCount; k++) {
        const spoke = new THREE.BoxGeometry(0.145, 0.034, P.tireWidth - 0.035);
        spoke.translate(0.1225, 0, 0); // 辐条自毂心外伸至亮环缘
        spoke.rotateZ((k / P.spokeCount) * Math.PI * 2);
        spoke.translate(axle, WHEEL_CY, z);
        hubParts.push(spoke);
      }
    }
  }

  // ── 材质分层合并（8 组：组内同材质先合，再 groups 对齐 materialIndex）──
  const paintParts = [lowerHull, greenhouse, ...mirrorHeads];
  const groups = [
    mergeGeometries(paintParts, false), // 0 车漆组（preset 消费面）
    mergeGeometries(glassParts, false), // 1 DLO 玻璃组
    mergeGeometries(headlamps, false), // 2 头灯组
    mergeGeometries(taillamps, false), // 3 尾灯组
    mergeGeometries(trimParts, false), // 4 深色塑件组
    mergeGeometries(chromeParts, false), // 5 镀铬组
    mergeGeometries(tireParts, false), // 6 轮胎组
    mergeGeometries(hubParts, false), // 7 轮毂组
  ];
  for (const part of [...paintParts, ...glassParts, ...headlamps, ...taillamps, ...trimParts, ...chromeParts, ...tireParts, ...hubParts]) part.dispose();
  const badGroup = groups.find((g) => g === null);
  if (badGroup !== undefined) throw new Error(`程序化资产 ${meta.id} 组内合并不兼容（loft/grid/Box/Cylinder 属性集应一致）`);
  const merged = mergeGeometries(groups as THREE.BufferGeometry[], true); // groups 顺序 = 输入顺序（材质对齐 materialIndex）
  for (const g of groups) g!.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（分组几何属性集应一致）`);

  const paintMaterial = new THREE.MeshStandardMaterial({ color: paint.color, metalness: paint.metalness, roughness: paint.roughness }); // 车漆色卡面（纯参数化底材：素色/金属漆两相 uniform 差异）
  const dloGlass = new THREE.MeshStandardMaterial({ color: 0x141a21, metalness: 0.35, roughness: 0.08 }); // DLO 深色高反差带
  const headlampGlass = new THREE.MeshStandardMaterial({ color: 0xbfc9d2, metalness: 0.4, roughness: 0.12 }); // 头灯透明罩浅调
  const taillampRed = new THREE.MeshStandardMaterial({ color: 0x5c0e13, metalness: 0.25, roughness: 0.18 }); // 尾灯暗红罩
  const darkTrim = new THREE.MeshStandardMaterial({ color: 0x15171a, metalness: 0.1, roughness: 0.65 }); // 哑光黑塑件
  const chrome = createFacilityPoleMetalMaterial({ color: 0xd6dade, metalness: 0.95, roughness: 0.18 }); // 镀铬亮条（+拉丝注入，facility 配方复用）
  const tire = createFacilityRubberMoldMaterial({ color: 0x17181a, metalness: 0, roughness: 0.95 }); // 轮胎亚光黑（+模压色斑注入，facility 配方复用）
  const hubMetal = createFacilityPoleMetalMaterial({ color: 0xb6bcc2, metalness: 0.9, roughness: 0.3 }); // 轮毂亮面辐条（+拉丝注入）
  return {
    geometry: merged,
    material: [paintMaterial, dloGlass, headlampGlass, taillampRed, darkTrim, chrome, tire, hubMetal], // 0 车漆 / 1 玻璃 / 2 头灯 / 3 尾灯 / 4 塑件 / 5 镀铬 / 6 轮胎 / 7 轮毂
  };
}
