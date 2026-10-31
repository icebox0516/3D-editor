/**
 * runtime/procedural/assets/asset_suv.asset —— 程序化车辆资产：中型 SUV（T026.3 车辆批二）。
 *
 * 职责：园区业主语境 SUV 的纯代码几何与参数化底材——两厢分段车身（下车体
 *      loft + 温室 loft + 大 DLO 玻璃带）+ 四轮组（轮胎/轮毂亮辐条）+ 轮拱开窗
 *      与内衬 + 端部灯组/格栅分区 + 车顶行李架双轨 + 下体黑色塑料包边（轮拱/
 *      侧裙哑光黑——SUV 特有身份辅锚，Spec §SUV 3）；原点 = 底面中心（y=0 是
 *      贴地面 = 轮胎接地点，车头朝 +X）。
 * 尺寸定档（Spec @1.0 §SUV 带内取值，逐值推导；带 = 长 4.59–4.97 / 宽
 *      1.84–1.93 / 高 1.66–1.75 / 轴距 2.70–2.85 / 轮径〔含胎〕0.71–0.77）：
 *      长 4.78（途观L 4735 / 探岳 4695 簇间取值——为 长/轮径 6.47 ∈ 6.4–6.7
 *      落带服务）；宽 1.86（途观L 1859 / CR-V 1866 / 探岳 1860 簇取整）；
 *      高 1.70（带中值——高/轮径 = 1.70/0.739 = 2.30 ∈ 2.27–2.37 SUV 身份
 *      带上移段，vs 轿车 2.16–2.34 谱位差）；轴距 2.80（带中值——轴距/车长
 *      = 0.586 ∈ 0.57–0.60）；前悬 0.90 / 后悬 1.08（Spec 前短后长惯例带
 *      0.85–1.0 / 1.0–1.2，总悬/车长 = 41.4% ∈ 40.6–42.6%）；轮径 0.739
 *      （235/60R18 = 739mm 最普配算术）；轮距 1.60（带 1582–1660，轮距/车宽
 *      = 0.860 ∈ 0.85–0.87）；胎宽 0.235（235 簇主档）；离地 0.20（空载带
 *      185–220 中值区——vs 轿车 0.13 谱位差身份锚，空载口径记档）。
 *      裁量记档：①轮胎 = 18 边内接圆柱（半径 = 名义轮半径，底顶点严格接地
 *      minY=0）；②三段比 = 机舱 21 : 乘员舱 62 : 尾门段 17——两厢语义（机舱
 *      短 + 乘员舱长 + 垂直尾门段低值〔trunkRatio 0.17 低档 = 行李箱并入
 *      尾门、无轿车式独立行李箱台阶——D 柱坡直接落至车尾〕）；③行李架双轨
 *      顶高 1.732 落高承重带内（车高 1.70 + 轨 0.032——规格车高不含行李架
 *      口径，取不越带处理）；④后视镜收车身包络内（同轿车先例）；⑤门缝/
 *      门把手/雨刮不建模（非中距身份面）；⑥静态停放姿态（T005 行驶动画
 *      联动位保留）。
 * 材质分层表（materialIndex → 部件 → 材质；配方实现在 procedural/materials/
 *      facilityMaterials.ts 复用谱系；uv 域：loft 自建 uv = u 环向 0–1 /
 *      v 纵向 0–1，基元 = 默认展开）：
 *      0 车漆组（下车体 loft + 温室 loft + 后视镜壳 ×2）—— 纯参数化底材
 *                          <色卡>/按卡 metalness/按卡 roughness（车漆高光泽，
 *                          SUV 体型垂直面占比大、中距大块面高光，Spec §SUV 3；
 *                          **preset 消费面（唯一随卡变层）**）
 *      1 DLO 玻璃组（前风挡 + D 柱坡后玻璃 + 侧窗面板 ×4/侧）—— 深色高反差
 *                          带：纯底材 #141a21/0.35/0.08（A 柱至尾门连续深色
 *                          窗带——SUV 身份对比面，Spec §SUV 3）
 *      2 头灯组 ×2         —— 透明罩浅调：纯底材 #bfc9d2/0.4/0.12
 *      3 尾灯组 ×2         —— 暗红罩：纯底材 #5c0e13/0.25/0.18（尾门高位灯组）
 *      4 深色塑件组（格栅 + 下进气口 + 后保下沿 + 轮拱内衬 ×4 + 轮拱包边环
 *                          ×4 + 侧裙包边 ×2 + 后视镜支脚 ×2）—— 哑光黑塑件：
 *                          纯底材 #15171a/0.1/0.65（下体黑色塑料包边带——
 *                          SUV 特有身份辅锚，Spec §SUV 3）
 *      5 亮金属组（车顶行李架双轨 ×2 + 格栅上沿亮条）—— 亮面金属：底材
 *                          #c8ccd2/0.9/0.25 + metal-brush-pole 注入（facility
 *                          配方复用——车顶双轨中距两道细线读向，Spec §SUV 3）
 *      6 轮胎组 ×4         —— 亚光黑胎侧：底材 #17181a/0/0.95 +
 *                          rubber-mold 注入（facility 配方复用；胎壁更厚读向
 *                          由大轮径承载）
 *      7 轮毂组（轮毂 ×4 + 辐条 ×20）—— 亮面金属辐条：底材 #b6bcc2/0.9/
 *                          0.3 + metal-brush-pole 注入（中距「亮辐 × 深色
 *                          胎侧」对比读向）
 * 色卡消费（build 消费 params.preset——非本资产六卡一律默认卡；只改车漆基调
 *      材质〔0 组 color 与 metalness/roughness 按卡调参〕，结构面与分层划分
 *      不变——车变轮不变，D44 #1 车辆移植同则）。卡值私有域（Spec §SUV 4：
 *      SUV 无独立占比统计，色域按中国私家车流整体分布映射——hex 引轿车同
 *      涂层体系实测簇〔pcauto 车色库，同厂域映射判断记 Spec §SUV 4〕）：
 *      default 白 #f6f7f9 —— 权重主卡（中国白 57–58%）
 *      black   黑 #101318 —— 中国黑 21%
 *      gray    灰 #83898f —— 中性色簇
 *      silver  银 #b8c0c4 —— 中国银 4%
 *      red     红 #93151f —— 点缀卡
 *      blue    蓝 #27437c —— 点缀卡（B 级带可见度高于红同读向）
 * 面数账目（实测，T026.3 探针——主代理定档线 ≤6000，工程记录口径）：
 *      2648 三角面（车漆组 1528 = 下车体 loft 1224 + 温室 loft 280 + 后视镜
 *      24；塑件 292 = 盒件 84 + 轮拱内衬 96 + 轮拱包边环 112；轮毂辐条 432；
 *      轮胎 288；灯组 48；玻璃 24；亮金属 36；六卡同几何——preset 不换面数）；
 *      包围盒长 4.820（车体 4.78 + 端部件微出 0.04）/ 宽 1.886（车身 1.86 +
 *      轮拱包边环外凸 0.026）/ 高 1.729（顶棚冠 1.695 + 行李架 0.034）；
 *      minY = 0（轮胎接地点，18 边内接圆柱底顶点）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方）；合并后
 *      部件中间体即弃；变体（jitter）不进 build（rotationJitter 180 = 停放
 *      朝向随机；hueJitter 3 = 车漆色差微漂；scaleJitter 0 显式声明 = 比例
 *      是身份承重面，同车型不做缩放抖动）；单槽形态族（变体 = 色卡）——
 *      shapeFamily {size:1} 声明闸门（缺声明 → 池键无卡段同桶 + build 收不到
 *      preset，色卡静默失效）。几何工具 = vehicle/vehicleLoft 共享模块
 *      （D49 #4——禁逐文件复制）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { createFacilityPoleMetalMaterial, createFacilityRubberMoldMaterial } from '../materials/facilityMaterials';
import { box, gridGeometry, loftGeometry, profileAt, smoothstep } from '../vehicle/vehicleLoft'; // 共享几何工具（D49 #4）
import type { VehicleShapeProfile } from '../vehicle/vehicleShapeProfile';

/** 车漆色卡（preset 私有域——build 只改车漆基调组；hex 引轿车同涂层体系实测簇，Spec §SUV 4 映射记档；swatch 与此同源） */
const PAINT_PRESETS: Record<string, { color: number; metalness: number; roughness: number }> = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0xf6f7f9, metalness: 0.05, roughness: 0.2 }, // 素白（默认卡）：素色均匀高光（轿车白区间映射）
  black: { color: 0x101318, metalness: 0.25, roughness: 0.12 }, // 黑：镜面感最强（垂直大面高光读向）
  gray: { color: 0x83898f, metalness: 0.55, roughness: 0.3 }, // 灰：金属漆
  silver: { color: 0xb8c0c4, metalness: 0.75, roughness: 0.28 }, // 银：金属漆中距最平档
  red: { color: 0x93151f, metalness: 0.4, roughness: 0.25 }, // 红：点缀卡
  blue: { color: 0x27437c, metalness: 0.5, roughness: 0.25 }, // 蓝：点缀卡
};

/**
 * SUV 形态定档（VehicleShapeProfile 转正契约消费者——契约只定参数位，全部
 * 数值依据与本注释为资产私有；推导链见模块头「尺寸定档」段）。
 */
export const SUV_PROFILE: VehicleShapeProfile = {
  // ── 轮组（Spec §SUV 2：轮径 235/60R18=739 算术 / 胎宽 235 簇 / 轮距 1582–1660）──
  wheelDiameter: 0.739, // 含胎（承重带 0.71–0.77 中值带——235/60R18 最普配）
  tireWidth: 0.235, // 235 簇主档（带 235–255）
  trackWidth: 1.6, // 轮距/车宽 0.860 ∈ 0.85–0.87
  archRadiusRatio: 1.12, // 轮拱开窗 +12%（轿车同读向）
  rimRadiusRatio: 0.58, // 18″ 轮辋/轮径可视亮面折档（胎壁更厚上移微调）
  spokeCount: 5, // 双 5 辐主流读向（轿车同簇）
  // ── 底盘（Spec §SUV 2 四车系聚簇带）──
  length: 4.78, // 途观L/探岳簇间（承重带 4.59–4.97；长/轮径 6.47 ∈ 6.4–6.7）
  width: 1.86, // 途观L 1859/CR-V 1866/探岳 1860 簇（承重带 1.84–1.93）
  height: 1.7, // 带中值；H/轮径 = 2.30 ∈ SUV 身份带 2.27–2.37（vs 轿车 2.20 谱位上移）
  wheelbase: 2.8, // 轴距/车长 0.586 ∈ 0.57–0.60（承重带 2.70–2.85）
  frontOverhang: 0.9, // 前短（0.85–1.0 惯例带）
  rearOverhang: 1.08, // 后长（1.0–1.2 惯例带；总悬/车长 41.4% ∈ 40.6–42.6%）
  rideHeight: 0.2, // 空载带 185–220 中值区（vs 轿车 0.13 谱位差身份锚；空载口径）
  // ── 车壳两厢（Spec §SUV 1/2：机舱短 + 乘员舱长 + 垂直尾门；三段比 21:62:17 和为 1）──
  hoodRatio: 0.21, // 机舱段（Spec 算术约束带 20–25%）
  cabinRatio: 0.62, // 乘员舱段（两厢长乘员舱——75–80% 舱段的大部）
  trunkRatio: 0.17, // 尾门段（两厢语义低值：行李箱并入尾门、无独立台阶——D 柱坡直落车尾）
  beltlineRatio: 0.65, // 高腰线（Spec 读向带 55–65% 上缘——粗 C/D 柱大 DLO 身份锚）
  dloBandRatio: 0.3, // DLO 大窗带（Spec 读向带 30–40% 下缘——窗带占车高比例大于轿车）
  roofHalfWidthRatio: 0.74, // 顶棚半宽/车宽半（tumblehome 上端）
  planTaperFrontRatio: 0.92, // 车头端平面收窄（工程定档）
  planTaperRearRatio: 0.94, // 车尾端平面收窄（工程定档）
  windshieldRunRatio: 0.17, // 风挡水平跨 0.81m（长坡风挡，工程定档）
  rearGlassRunRatio: 0.09, // D 柱坡水平跨 0.43m（两厢尾门坡，工程定档）
  // ── 灯组（Spec §SUV 1 端部分区读向；工程定档）──
  headlampHeightRatio: 0.55,
  taillampHeightRatio: 0.6, // 尾门高位灯组（两厢尾门读向）
  lampWidthRatio: 0.16,
  lampHeightRatio: 0.055,
};

// ── 派生常量（自 SUV_PROFILE 纯函数派生，零额外数值面）──────────────
const P = SUV_PROFILE;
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
const TRUNK_X = COWL_X - P.cabinRatio * P.length; // 乘员舱段终点（D 柱坡尾门基）
const ROOF_F_X = COWL_X - P.windshieldRunRatio * P.length; // 顶棚前沿
const ROOF_R_X = TRUNK_X + P.rearGlassRunRatio * P.length; // 顶棚后沿（D 柱坡起点）
const TIRE_R_POLY = WHEEL_R; // 18 边内接圆柱半径 = 名义轮半径（底顶点严格接地 minY=0）
const HUB_R = WHEEL_R * P.rimRadiusRatio; // 轮毂亮面半径

// 定档冗余一致性守护（rearOverhang / trunkRatio 的消费点——悬置与三段比是双描述
// 冗余参数，错档即比例身份失真；构建期暴露不留静默失配）
if (Math.abs(P.frontOverhang + P.wheelbase + P.rearOverhang - P.length) > 1e-6) {
  throw new Error('asset_suv: SUV_PROFILE 前悬 + 轴距 + 后悬 ≠ 车长（悬置冗余失配）');
}
if (Math.abs(P.hoodRatio + P.cabinRatio + P.trunkRatio - 1) > 1e-6) {
  throw new Error('asset_suv: SUV_PROFILE 三段比之和 ≠ 1（两厢分段失配）');
}

// ── 车体剪影分段键控（x 升序；工程定档——身份锚已由上方派生常量承载）──
const TOP_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 1.0], [-1.9, 1.045], [-1.2, 1.055], [0, 1.06], [0.7, 1.055], [COWL_X, 1.035],
  [1.9, 1.025], [2.24, 0.985], [HALF_L, 0.93],
]; // 下车体顶面（前保上沿 → 机舱盖高台 → 肩线面 → 尾门基平段 → 尾沿；两厢无行李箱台阶跳变）
const SHOULDER_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 1.0], [-1.85, 1.1], [-0.5, BELT], [0.8, BELT], [COWL_X, 1.098],
  [1.6, 1.085], [2.1, 1.02], [HALF_L, 0.86],
]; // 侧缘上端（高腰线沿程——SUV 腰线平直微抬读向）
const ROCKER_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.42], [-2.2, 0.33], [-2.02, 0.29], [2.02, 0.29], [2.2, 0.33], [HALF_L, 0.42],
]; // 侧裙下缘（端部保险杠下沿抬升——黑色包边带下界）
const UNDER_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.37], [-2.24, 0.26], [-2.08, P.rideHeight], [2.08, P.rideHeight], [2.24, 0.26], [HALF_L, 0.37],
]; // 下车体底面（rideHeight 空载离地 0.20——vs 轿车 0.13 高姿态差）
// 温室（greenhouse）剪影键控——两厢：D 柱坡自顶棚后沿直落车尾顶角（无三厢台阶）
const GH_TOP_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 1.36], [-2.0, 1.53], [-1.6, 1.62], [ROOF_R_X, 1.675], [-0.5, P.height], [ROOF_F_X, 1.672], [COWL_X, 1.12],
]; // 风挡斜面 → 顶棚冠 → D 柱坡 → 尾门顶角（两厢垂直尾门剪影）
const GH_BASE_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.68], [-1.0, 0.75], [0, 0.76], [0.8, 0.75], [COWL_X, 0.7],
]; // 温室基半宽（埋入肩线下）
const GH_RAIL_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.6], [-1.5, 0.63], [-0.4, P.roofHalfWidthRatio * HALF_W], [ROOF_F_X, 0.62], [COWL_X, 0.44],
]; // 顶棚侧沿半宽

// ── 资产私有形态函数（闭包本资产派生常量；通用件在 vehicleLoft，D49 #4）──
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

export const meta: ProceduralAssetMeta = {
  id: 'asset_suv',
  name: 'SUV',
  category: 'vehicle',
  tags: ['车辆', 'SUV', '运动型多用途车', 'suv'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  variants: { scaleJitter: 0, rotationJitter: 180, hueJitter: 3 }, // 朝向随机 + 车漆微漂；scaleJitter 0 显式声明——比例是身份承重面（车高/轮径 SUV 带上移、轴距/车长带），同车型不缩放抖动
  taxonomy: { category: 'vehicle', family: 'automobile' }, // 机动车聚簇（与车身契约层同界，契约转正批第二至四消费者之一）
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
  //（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默失效——轿车/锥/伞先例）。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 1.73, max: 1.73 }, widthRange: { min: 4.82, max: 4.82 } }, // 细模包围盒实测（T026.3 探针：h 1.7294 含行李架顶 / 水平展幅 = 长 4.820——max(X,Z) 口径）
  triangleCount: 2648, // 实测（≤6000 线；六卡同几何）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 车身色卡 id：未知卡一律默认卡（缺省路径逐位一致——车变轮
  // 不变，只改 0 组车漆底材 color/metalness/roughness）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const paint = PAINT_PRESETS[card] ?? PAINT_PRESETS[DEFAULT_COLOR_PRESET_ID];

  // ── 下车体 loft（0 组·车漆：两厢剪影主体 + 轮拱开窗）──────────────
  const stations = [
    HALF_L, 2.32, 2.25, 2.16, 2.06, 1.94, 1.82, 1.7, 1.58, 1.46, 1.34, 1.2, 1.06, 0.92,
    0.76, 0.6, 0.42, 0.22, 0.02, -0.18, -0.38, -0.58, -0.78, -0.98, -1.16, -1.32, -1.46,
    TRUNK_X, -1.7, -1.86, -2.02, -2.16, -2.28, -HALF_L,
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

  // ── 温室 loft（0 组·车漆：A 柱/顶棚/D 柱坡两厢后剪影）─────────────
  const baseY = 0.95; // 温室基埋入肩线下（接缝隐藏）
  const ghTopAt = (x: number) => profileAt(GH_TOP_KEYS, x);
  // 顶棚侧沿：DLO 带推导落差（RAIL_DROP）为常态；风挡下沿段（topG 贴近基线）
  // 取段高 70% 保环不退化（A 柱侧沿沿风挡斜面爬升）
  const ghRailYAt = (x: number) => Math.max(ghTopAt(x) - RAIL_DROP, baseY + (ghTopAt(x) - baseY) * 0.7);
  const ghBaseAt = (x: number) => profileAt(GH_BASE_KEYS, x);
  const ghRailZAt = (x: number) => profileAt(GH_RAIL_KEYS, x);
  const ghStations = [COWL_X, 1.05, 0.78, ROOF_F_X, 0.3, -0.1, -0.5, -0.85, ROOF_R_X, -1.35, -1.75, -2.1, -2.32, -HALF_L]; // -0.5 = 顶棚冠峰测站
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

  // ── DLO 玻璃带（1 组：前风挡 + D 柱坡后玻璃 + 侧窗 ×2/侧，proud 0.014）──
  const glassParts: THREE.BufferGeometry[] = [];
  const vp = new THREE.Vector3(0.0077, 0.0117, 0); // 前风挡斜面外法线偏移 0.014
  glassParts.push(
    gridGeometry(
      [
        [new THREE.Vector3(1.28 + vp.x, 1.165 + vp.y, -0.66), new THREE.Vector3(1.28 + vp.x, 1.165 + vp.y, 0.66)],
        [new THREE.Vector3(0.66 + vp.x, 1.575 + vp.y, -0.6), new THREE.Vector3(0.66 + vp.x, 1.575 + vp.y, 0.6)],
      ],
      false,
    ),
  );
  const rp = new THREE.Vector3(-0.0036, 0.0135, 0); // D 柱坡斜面外法线偏移 0.014
  glassParts.push(
    gridGeometry(
      [
        [new THREE.Vector3(-1.35 + rp.x, 1.585 + rp.y, -0.585), new THREE.Vector3(-1.35 + rp.x, 1.585 + rp.y, 0.585)],
        [new THREE.Vector3(-2.05 + rp.x, 1.4 + rp.y, -0.555), new THREE.Vector3(-2.05 + rp.x, 1.4 + rp.y, 0.555)],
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
      const yTop = railY - 0.045, yBot = BELT + 0.02;
      // 沿 tumblehome 直斜面（(gb, baseY) → (rz, railY)）取表面 z 后外推 0.014
      const zAt = (y: number) => gb + ((rz - gb) * (y - baseY)) / (railY - baseY);
      grid[0].push(new THREE.Vector3(x, yBot, (zAt(yBot) + 0.014) * (flip ? -1 : 1)));
      grid[1].push(new THREE.Vector3(x, yTop, (zAt(yTop) + 0.014) * (flip ? -1 : 1)));
    }
    return gridGeometry(grid, flip);
  };
  glassParts.push(sideGlass([1.12, 0.62, 0.12], false), sideGlass([1.12, 0.62, 0.12], true)); // 前门窗（L/R）
  glassParts.push(sideGlass([-0.38, -0.85, -1.32, -1.7], false), sideGlass([-0.38, -0.85, -1.32, -1.7], true)); // 后门窗 + 后三角窗（L/R——大 DLO 含后三角窗）

  // ── 端部灯组 / 格栅分区 / 饰条 / 后视镜（基原件；box = vehicleLoft 共享件）──
  const lampW = P.lampWidthRatio * P.width / 2;
  const lampH = P.lampHeightRatio * P.height;
  const headY = P.headlampHeightRatio * P.height;
  const tailY = P.taillampHeightRatio * P.height;
  const headlamps = [
    box(0.06, lampH, lampW, HALF_L - 0.01, headY, 0.62),
    box(0.06, lampH, lampW, HALF_L - 0.01, headY, -0.62),
  ];
  const taillamps = [
    box(0.05, lampH, lampW, -HALF_L + 0.015, tailY, 0.64),
    box(0.05, lampH, lampW, -HALF_L + 0.015, tailY, -0.64),
  ];
  const trimParts: THREE.BufferGeometry[] = [
    box(0.05, 0.16, 0.95, HALF_L - 0.005, 0.78, 0), // 上格栅（深色分区）
    box(0.05, 0.14, 1.15, HALF_L - 0.005, 0.42, 0), // 下进气口
    box(0.05, 0.22, 1.3, -HALF_L + 0.005, 0.42, 0), // 后保下沿深色
    box(0.09, 0.024, 0.07, 1.06, 1.09, 0.885), // 后视镜支脚 R
    box(0.09, 0.024, 0.07, 1.06, 1.09, -0.885), // 后视镜支脚 L
    box(1.9, 0.13, 0.05, 0.09, 0.285, 0.905), // 侧裙黑色包边 R（下体塑料包边带）
    box(1.9, 0.13, 0.05, 0.09, 0.285, -0.905), // 侧裙黑色包边 L
  ];
  for (const axle of [AXLE_F, AXLE_R]) {
    for (const side of [1, -1]) {
      const liner = new THREE.CylinderGeometry(ARCH_R - 0.016, ARCH_R - 0.016, 0.24, 12, 1, true, Math.PI / 2, Math.PI);
      liner.rotateX(Math.PI / 2); // 轴 → Z（轮拱上半圆内衬，遮轮拱开窗内暗面）
      liner.translate(axle, WHEEL_CY, side * (P.trackWidth / 2));
      trimParts.push(liner);
      // 轮拱黑色包边环（SUV 特有身份辅锚——轮拱哑光黑塑料包络，外凸 0.015）
      const clad = new THREE.CylinderGeometry(ARCH_R + 0.006, ARCH_R + 0.006, 0.05, 14, 1, true, Math.PI / 2, Math.PI);
      clad.rotateX(Math.PI / 2);
      clad.translate(axle, WHEEL_CY, side * (halfWidthAt(axle) - 0.012));
      trimParts.push(clad);
    }
  }
  // 车顶行李架双轨（亮金属组——中距车顶两道细线读向；顶高含轨落高承重带内）
  const railX = -0.325, railLen = 1.35;
  const railY = ghTopAt(railX) + 0.017;
  const brightParts = [
    box(0.028, 0.022, 0.97, HALF_L - 0.002, 0.875, 0), // 格栅上沿亮条
    box(railLen, 0.034, 0.05, railX, railY, 0.56), // 行李架轨 R
    box(railLen, 0.034, 0.05, railX, railY, -0.56), // 行李架轨 L
  ];
  const mirrorHeads = [
    box(0.19, 0.1, 0.08, 1.06, 1.12, 0.875),
    box(0.19, 0.1, 0.08, 1.06, 1.12, -0.875),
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
        const spoke = new THREE.BoxGeometry(0.16, 0.036, P.tireWidth - 0.035);
        spoke.translate(0.136, 0, 0); // 辐条自毂心外伸至亮环缘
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
    mergeGeometries(trimParts, false), // 4 深色塑件组（含黑色包边带）
    mergeGeometries(brightParts, false), // 5 亮金属组（行李架双轨 + 格栅亮条）
    mergeGeometries(tireParts, false), // 6 轮胎组
    mergeGeometries(hubParts, false), // 7 轮毂组
  ];
  for (const part of [...paintParts, ...glassParts, ...headlamps, ...taillamps, ...trimParts, ...brightParts, ...tireParts, ...hubParts]) part.dispose();
  const badGroup = groups.find((g) => g === null);
  if (badGroup !== undefined) throw new Error(`程序化资产 ${meta.id} 组内合并不兼容（loft/grid/Box/Cylinder 属性集应一致）`);
  const merged = mergeGeometries(groups as THREE.BufferGeometry[], true); // groups 顺序 = 输入顺序（材质对齐 materialIndex）
  for (const g of groups) g!.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（分组几何属性集应一致）`);

  const paintMaterial = new THREE.MeshStandardMaterial({ color: paint.color, metalness: paint.metalness, roughness: paint.roughness }); // 车漆色卡面（纯参数化底材：素色/金属漆两相 uniform 差异）
  const dloGlass = new THREE.MeshStandardMaterial({ color: 0x141a21, metalness: 0.35, roughness: 0.08 }); // DLO 深色高反差带（A 柱至尾门连续窗带）
  const headlampGlass = new THREE.MeshStandardMaterial({ color: 0xbfc9d2, metalness: 0.4, roughness: 0.12 }); // 头灯透明罩浅调
  const taillampRed = new THREE.MeshStandardMaterial({ color: 0x5c0e13, metalness: 0.25, roughness: 0.18 }); // 尾灯暗红罩
  const darkTrim = new THREE.MeshStandardMaterial({ color: 0x15171a, metalness: 0.1, roughness: 0.65 }); // 哑光黑塑件（下体包边带）
  const bright = createFacilityPoleMetalMaterial({ color: 0xc8ccd2, metalness: 0.9, roughness: 0.25 }); // 行李架/格栅亮条（+拉丝注入，facility 配方复用）
  const tire = createFacilityRubberMoldMaterial({ color: 0x17181a, metalness: 0, roughness: 0.95 }); // 轮胎亚光黑（+模压色斑注入，facility 配方复用）
  const hubMetal = createFacilityPoleMetalMaterial({ color: 0xb6bcc2, metalness: 0.9, roughness: 0.3 }); // 轮毂亮面辐条（+拉丝注入）
  return {
    geometry: merged,
    material: [paintMaterial, dloGlass, headlampGlass, taillampRed, darkTrim, bright, tire, hubMetal], // 0 车漆 / 1 玻璃 / 2 头灯 / 3 尾灯 / 4 塑件 / 5 亮金属 / 6 轮胎 / 7 轮毂
  };
}
