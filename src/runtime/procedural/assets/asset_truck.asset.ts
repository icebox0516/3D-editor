/**
 * runtime/procedural/assets/asset_truck.asset —— 程序化车辆资产：4.2m 厢式轻卡
 * （T026.3 车辆批二，奥铃公告级锚直用）。
 *
 * 职责：园区物流语境厢式轻卡的纯代码几何与参数化底材——**两段剪影**（低驾驶室
 *      loft + 高厢体矩形大面件，肩线台阶）+ 底盘深色裙部带（侧裙段 ×3 + 挡泥板
 *      ×4 + 前保/格栅）+ 厢体后门双开分线 + 四轮组（后轴双胎以加宽单轮表现）+
 *      驾驶室端部灯组/侧窗带；原点 = 底面中心（y=0 是贴地面 = 轮胎接地点，
 *      车头朝 +X）。
 * 尺寸定档（Spec @1.0 §货车 奥铃 BJ5049V8BEA-FA 公告值直用 + Inferred 带内
 *      取值，逐值推导）：长 5.995（公告直用——蓝牌硬上界值，车长 <6m 规则的
 *      公告贴界值）；宽 2.15（公告 2150 直用——主流厢式带 2100–2240 内）；
 *      高 2.90（公告 2900 直用——主流厢式带 ≈2.90）；轴距 3.36（公告 3360
 *      直用）；前悬 1.095 / 后悬 1.54（公告直列 1095/1540——互恰 1095+3360+
 *      1540 = 5995 逐位自洽）；轮距 1.73（公告前轮距 1730 直用；后双胎中心
 *      内移 0.06 = 1.66 等效，记档）；轮径 0.75（6.50-16/7.00-16 推导带
 *      0.736–0.762 中值——斜交 LT 码 aspect≈100% 算术，Inferred）；胎宽 0.22
 *      （6.50/7.00 断面宽 165–178 簇上取整）；离地 0.55（底盘裙部带下缘工程
 *      定档——车架侧梁底读向，四车类最高谱位）；厢体 = 长 4.165 × 宽 2.05 ×
 *      高 1.90（公告货箱内廓 4165×2050×1900 直用）× 厢底 1.00（车高 2.90 −
 *      厢高 1.90 反解 = 货箱地板位，与公告自洽）；驾驶室高 2.15（Spec Inferred
 *      带 2050–2200 中值——台阶下段）。三段比 = 平头短鼻 12 : 驾驶室主体 18.5 :
 *      厢体段 69.5（Spec 算术锚 4165/5995 = 69.5% 直用——trunkRatio 高位语义
 *      = 厢体段非行李箱）。
 *      裁量记档：①后轴双胎（公告 6 胎语义）= 每侧加宽单轮表现（轮宽 0.44 ≈
 *      2×胎宽、中心内移 0.06——中距读向「宽轮」成立，分瓣双轮不建模非身份面）；
 *      ②厢体 = 矩形平板大面单件（波纹竖纹不建模——平板厢相，Spec §货车 3）；
 *      ③厢体恒白独立分层组**不入卡**（驾驶室漆卡三张 + 灰厢变体不立卡——单
 *      varying 层纪律，任务书裁定）；④后门双开分线 = 尾面中央 + 两侧铰链竖条
 *      深色件；⑤外后视镜/门缝不建模（非中距身份面）；⑥静态停放姿态（T005
 *      行驶动画联动位保留）；⑦planTaper 落驾驶室 loft 端面（前 0.94 公面宽
 *      2.02 ∈「驾驶室宽度均超 2m」读向 ∥ 后 0.985 近方）——厢体矩形大面零
 *      收窄（身份面）。
 * 材质分层表（materialIndex → 部件 → 材质；配方实现在 procedural/materials/
 *      facilityMaterials.ts 复用谱系；uv 域：loft 自建 uv = u 环向 0–1 / v 纵向
 *      0–1，基元 = 默认展开）：
 *      0 驾驶室漆组（驾驶室 loft）—— 商用漆：纯参数化底材 <色卡>/按卡
 *                          metalness/0.3（商用漆光泽中等，Spec §货车 3；
 *                          **preset 消费面（唯一随卡变层）**）
 *      1 厢体组（厢体大面件）—— 玻钢平板白：纯底材 #f1f2f4/0.02/0.55
 *                          （**恒定组不随卡变**——厢体恒白不入卡）
 *      2 玻璃组（驾驶室风挡 + 侧窗 ×2）—— 深色带：纯底材 #141a21/0.35/0.08
 *      3 头灯组 ×2         —— 透明罩浅调：纯底材 #bfc9d2/0.4/0.12（平头
 *                          前围高位灯）
 *      4 尾灯组 ×2         —— 暗红罩：纯底材 #5c0e13/0.25/0.18（底盘尾部
 *                          低位灯）
 *      5 底盘深色组（侧裙段 ×6 + 前保险杠 + 格栅 + 挡泥板 ×4 + 厢体后门
 *                          分线 ×3）—— 深色大梁带：纯底材 #17191c/0.1/0.75
 *                          （下缘深色带读向，Spec §货车 3）
 *      6 轮胎组 ×4（前单 ×2 + 后加宽 ×2 = 6 胎语义）—— 亚光黑胎侧：底材
 *                          #17181a/0/0.95 + rubber-mold 注入（facility 配方
 *                          复用——厚胎壁钢丝胎读向）
 *      7 轮毂组（轮毂 ×4 + 辐条 ×24）—— 钢轮毂朴素盘面：底材 #b0b6bc/0.85/
 *                          0.4 + metal-brush-pole 注入（「大轮 + 朴素轮毂盖」
 *                          读向，Spec §货车 3）
 * 色卡消费（build 消费 params.preset——非本资产三卡一律默认卡；只改**驾驶室**
 *      漆基调材质〔0 组 color 与 metalness/roughness〕，厢体/底盘/轮组分层不变
 *      ——车变厢不变，车变轮不变）。卡值私有域（Spec §货车 4：驾驶室商用色域
 *      ——白主流 + 蓝/绿厂色变体；hex 为工业漆候选区间取值非实测锚〔未见轻卡
 *      OEM 色卡库，Spec 明确标档〕）：
 *      default 白驾驶室 #eef0f2 —— 权重主卡（问答「大多数用白色」+ 快筛白 ×2；
 *                          候选区间 #EEF0F2–#F8F9FA 下沿取值；厢体恒白同读向）
 *      blue    蓝驾驶室 #27529c —— 蓝厂色变体（问答「江淮的轻卡适合用蓝色」；
 *                          区间 #1F4E8C–#2E6BC6 中值）
 *      green   绿驾驶室 #468a67 —— 绿厂色变体（快筛 P5 青绿欧马可实存；区间
 *                          #3E7C5B–#4F9973 中值）
 * 面数账目（实测，T026.3 探针——主代理定档线 ≤6000，工程记录口径）：
 *      1702 三角面（驾驶室 loft 640；轮毂辐条 480；轮胎 288；底盘深色 228 =
 *      裙段盒件 132 + 挡泥板 96；灯组 48；厢体 12；玻璃 6；三卡同几何——
 *      preset 不换面数）；包围盒长 6.020（公告车长 5.995 + 端部件微出 0.025）/
 *      宽 2.150（公告车宽）/ 高 2.900（= 厢顶〔两段台阶上段〕）；minY = 0
 *      （轮胎接地点，18 边内接圆柱底顶点）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方）；合并后
 *      部件中间体即弃；变体（jitter）不进 build（rotationJitter 180 = 停放
 *      朝向随机；hueJitter 3 = 车漆色差微漂；scaleJitter 0 显式声明 = 比例
 *      是身份承重面，同车型不做缩放抖动）；单槽形态族（变体 = 色卡）——
 *      shapeFamily {size:1} 声明闸门。几何工具 = vehicle/vehicleLoft 共享模块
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

/** 驾驶室漆色卡（preset 私有域——build 只改驾驶室漆基调组；商用漆候选区间取值记 Spec §货车 4；swatch 与此同源） */
const PAINT_PRESETS: Record<string, { color: number; metalness: number; roughness: number }> = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0xeef0f2, metalness: 0.05, roughness: 0.3 }, // 白驾驶室（默认卡权重主卡——厢体恒白同读向）
  blue: { color: 0x27529c, metalness: 0.35, roughness: 0.3 }, // 蓝驾驶室（区间中值）
  green: { color: 0x468a67, metalness: 0.3, roughness: 0.3 }, // 绿驾驶室（区间中值）
};

/**
 * 货车形态定档（VehicleShapeProfile 转正契约消费者——契约只定参数位，全部
 * 数值依据与本注释为资产私有；推导链见模块头「尺寸定档」段）。
 */
export const TRUCK_PROFILE: VehicleShapeProfile = {
  // ── 轮组（Spec §货车 2：6.50-16/7.00-16 推导带 0.736–0.762 / 公告 6 胎）──
  wheelDiameter: 0.75, // 含胎（推导带中值，Inferred——斜交 LT 码 aspect≈100% 算术）
  tireWidth: 0.22, // 6.50/7.00 断面宽簇上取整；后轴加宽单轮 0.44 ≈ 2× 记档
  trackWidth: 1.73, // 公告前轮距 1730 直用（后双胎中心内移 0.06 等效 1.66 记档）
  archRadiusRatio: 1.1, // 挡泥板开窗 +10%（工程定档）
  rimRadiusRatio: 0.6, // 钢轮毂盘面亮环折档
  spokeCount: 6, // 钢轮孔位六辐读向（工程定档）
  // ── 底盘（Spec §货车 2 奥铃公告值直用 + 工程定档）──
  length: 5.995, // 公告直用（蓝牌硬上界贴界值）
  width: 2.15, // 公告 2150 直用（主流厢式带 2100–2240 内）
  height: 2.9, // 公告 2900 直用（= 厢顶——两段剪影上段）
  wheelbase: 3.36, // 公告 3360 直用
  frontOverhang: 1.095, // 公告 1095 直用（前悬/车长 18.3%）
  rearOverhang: 1.54, // 公告 1540 直用（后悬/车长 25.7%——厢体压后轴长后悬）
  rideHeight: 0.55, // 底盘裙部带下缘（车架侧梁底读向——四车类最高谱位）
  // ── 车壳两段（Spec §货车 2：驾驶室段 ≈30% / 厢体段 69.5% 公告算术锚；三段比 12:18.5:69.5 和为 1）──
  hoodRatio: 0.12, // 平头短鼻段（机舱退化——前围 + 短鼻读向）
  cabinRatio: 0.185, // 驾驶室主体段（0.305 合 = 驾驶室段 30.5% 公告算术）
  trunkRatio: 0.695, // 厢体段高位（4165/5995 公告算术锚直用——语义 = 厢体非行李箱）
  beltlineRatio: 0.5, // 驾驶室窗带下沿/整车高（1.45m——工程定档）
  dloBandRatio: 0.19, // 驾驶室窗带高/整车高（0.55m 窗带——平头驾驶室高窗位）
  roofHalfWidthRatio: 0.88, // 驾驶室顶宽/车宽半（方箱驾驶室微收）
  planTaperFrontRatio: 0.94, // 驾驶室前围收窄（公面宽 2.02——「驾驶室宽超 2m」读向）
  planTaperRearRatio: 0.985, // 驾驶室后壁近方（厢体独立件零收窄——语义落驾驶室端面记档）
  windshieldRunRatio: 0.06, // 平头风挡水平跨 0.36m（近直立微倾）
  rearGlassRunRatio: 0.02, // 驾驶室顶后沿近方 0.12m（后壁近垂直）
  // ── 灯组（Spec §货车 1 端部分区读向；工程定档）──
  headlampHeightRatio: 0.3, // 平头前围高位灯（0.87m——车高语义基含厢体段）
  taillampHeightRatio: 0.2, // 底盘尾部低位灯（0.58m）
  lampWidthRatio: 0.12,
  lampHeightRatio: 0.05,
};

// ── 派生常量（自 TRUCK_PROFILE 纯函数派生，零额外数值面）──────────────
const P = TRUCK_PROFILE;
const HALF_L = P.length / 2; // ±X 端
const HALF_W = P.width / 2; // 最大半宽（驾驶室侧围）
const BELT = P.beltlineRatio * P.height; // 驾驶室窗带下沿
const DLO_TOP = BELT + P.dloBandRatio * P.height; // 驾驶室窗带顶
const AXLE_F = HALF_L - P.frontOverhang; // 前轴 X（公告前悬直用）
const AXLE_R = AXLE_F - P.wheelbase; // 后轴 X
const WHEEL_R = P.wheelDiameter / 2; // 轮半径（名义）
const WHEEL_CY = WHEEL_R; // 轮心高 = 半径（接地）
const ARCH_R = WHEEL_R * P.archRadiusRatio; // 挡泥板开窗半径
const COWL_X = HALF_L - P.hoodRatio * P.length; // 平头短鼻段终点（风挡坡起点带）
const CAB_REAR_X = COWL_X - P.cabinRatio * P.length; // 驾驶室后壁（= 乘员舱段终点 = 厢体段起点——trunkRatio 高位语义锚：段长 = trunkRatio·车长 ≈ 公告厢长 4.165 自洽〔差 ≤3mm〕，守卫 throw 为其构建期消费点）
const ROOF_F_X = COWL_X - P.windshieldRunRatio * P.length; // 驾驶室顶前沿（风挡坡顶）
const ROOF_R_X = CAB_REAR_X + P.rearGlassRunRatio * P.length; // 驾驶室顶后沿（后壁近垂直收边）
const TIRE_R_POLY = WHEEL_R; // 18 边内接圆柱半径 = 名义轮半径（底顶点严格接地 minY=0）
const HUB_R = WHEEL_R * P.rimRadiusRatio; // 轮毂亮面半径
const CAB_H = 2.15; // 驾驶室顶高（Spec Inferred 带 2050–2200 中值——台阶下段）
const BOX_FRONT_X = -HALF_L + 4.165; // 厢体前缘（公告厢长 4165 直用——与 CAB_REAR_X 差 ≤3mm 自洽）
const BOX_W = 2.05; // 厢体宽（公告 2050 直用——窄于驾驶室 2.15）
const BOX_H = 1.9; // 厢体高（公告 1900 直用——厢底 = P.height − 1.9 = 1.00 反解）
const BOX_BOT = P.height - BOX_H; // 厢底位（货箱地板 1.00——与公告自洽）
const DUAL_W = P.tireWidth * 2; // 后轴加宽单轮宽（6 胎语义的加宽表现记档）

// 定档冗余一致性守护（rearOverhang / trunkRatio 的消费点——公告互恰 1095+3360+1540=5995
// 与厢体段 69.5% 算术锚的构建期镜像；错档即比例身份失真）
if (Math.abs(P.frontOverhang + P.wheelbase + P.rearOverhang - P.length) > 1e-6) {
  throw new Error('asset_truck: TRUCK_PROFILE 前悬 + 轴距 + 后悬 ≠ 车长（悬置冗余失配——公告互恰破缺）');
}
if (Math.abs(P.hoodRatio + P.cabinRatio + P.trunkRatio - 1) > 1e-6) {
  throw new Error('asset_truck: TRUCK_PROFILE 三段比之和 ≠ 1（两段分段失配）');
}

// ── 驾驶室剪影分段键控（x 升序；工程定档——身份锚已由上方派生常量承载）──
const TOP_Y_KEYS: readonly (readonly [number, number])[] = [
  [CAB_REAR_X, 2.13], [ROOF_R_X, 2.148], [1.55, 2.148], [ROOF_F_X, 2.14], [2.55, 1.83], [HALF_L, 1.52],
]; // 驾驶室顶面（顶棚 → 风挡坡 → 前围上沿——平头微倾风挡；顶 2.15 由 CAB_H 峰值站承载）
const ROCKER_Y_KEYS: readonly (readonly [number, number])[] = [
  [CAB_REAR_X, 0.62], [1.5, 0.5], [1.72, 0.48], [2.12, 0.5], [2.55, 0.55], [2.85, 0.5], [HALF_L, 0.45],
]; // 驾驶室侧下缘（高于底盘裙带的驾驶室地板位 + 前保下沿落位）
const UNDER_Y_KEYS: readonly (readonly [number, number])[] = [
  [CAB_REAR_X, 0.58], [1.6, P.rideHeight], [2.2, P.rideHeight], [2.7, 0.5], [HALF_L, 0.44],
]; // 驾驶室底面（车架裙部高位）

// ── 资产私有形态函数（闭包本资产派生常量；通用件在 vehicleLoft，D49 #4）──
/** 平面收窄半宽：驾驶室端部 0.45m 内余弦混合收窄（plan 视图圆角——厢体独立件零收窄） */
function halfWidthAt(x: number): number {
  const dEnd = Math.min(HALF_L - x, x - CAB_REAR_X);
  const e = Math.max(0, 1 - dEnd / 0.45);
  const shape = e * e * (3 - 2 * e);
  const endRatio = x >= (HALF_L + CAB_REAR_X) / 2 ? P.planTaperFrontRatio : P.planTaperRearRatio;
  return HALF_W * (1 - (1 - endRatio) * shape);
}

/** 前轮拱开窗：驾驶室侧下缘沿轮心圆弧抬升 + 底缘内收强度 */
function archAt(x: number): { ySide: number; tuck: number } {
  let ySide = profileAt(ROCKER_Y_KEYS, x);
  let tuck = 0;
  const dx = Math.abs(x - AXLE_F);
  const a = 1 - smoothstep(ARCH_R, ARCH_R + 0.12, dx);
  if (a > 0) {
    const curve = WHEEL_CY + Math.sqrt(Math.max(0, ARCH_R * ARCH_R - dx * dx));
    ySide = THREE.MathUtils.lerp(ySide, Math.max(ySide, curve), a);
    tuck = Math.max(tuck, a);
  }
  return { ySide, tuck };
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_truck',
  name: '厢式货车',
  category: 'vehicle',
  tags: ['车辆', '货车', '厢式货车', '轻卡', 'truck'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  variants: { scaleJitter: 0, rotationJitter: 180, hueJitter: 3 }, // 朝向随机 + 车漆微漂；scaleJitter 0 显式声明——比例是身份承重面（厢长/车长 69.5% 公告锚、悬置公告互恰），同车型不缩放抖动
  taxonomy: { category: 'vehicle', family: 'automobile' }, // 机动车聚簇（与车身契约层同界——契约转正批第二至四消费者之一）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '白', swatch: '#eef0f2' }, // 白驾驶室 + 恒白厢体（权重主卡；swatch 与驾驶室漆默认卡同源 PAINT_PRESETS）
    { id: 'blue', label: '蓝', swatch: '#27529c' }, // 蓝驾驶室 + 恒白厢体
    { id: 'green', label: '绿', swatch: '#468a67' }, // 绿驾驶室 + 恒白厢体
  ],
  // 单槽形态族（变体 = 色卡而非形态槽）——seed/preset 参数化构建路径的声明闸门：
  // resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset 声明面
  //（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默失效——轿车/锥/伞先例）。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 2.9, max: 2.9 }, widthRange: { min: 6.02, max: 6.02 } }, // 细模包围盒实测（T026.3 探针：h 2.900 = 厢顶〔台阶上段〕/ 水平展幅 = 长 6.020——max(X,Z) 口径）
  triangleCount: 1702, // 实测（≤6000 线；三卡同几何）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 驾驶室漆色卡 id：未知卡一律默认卡（缺省路径逐位一致——车变
  // 厢不变、车变轮不变，只改 0 组驾驶室漆底材 color/metalness/roughness）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const paint = PAINT_PRESETS[card] ?? PAINT_PRESETS[DEFAULT_COLOR_PRESET_ID];

  // ── 驾驶室 loft（0 组·漆：平头短鼻 + 方箱主体 + 前轮拱开窗；两端平盖 =
  //     前围 / 驾驶室后壁）───────────────────────────────────────────
  const stations = [
    HALF_L, 2.9, 2.8, 2.7, 2.58, 2.46, 2.36, COWL_X, 2.18, 2.08, 1.99, AXLE_F, 1.81, 1.72,
    1.62, 1.52, 1.42, 1.32, 1.24, CAB_REAR_X,
  ];
  const bodyRings = stations.map((x) => {
    const hw = halfWidthAt(x);
    const under = profileAt(UNDER_Y_KEYS, x);
    const top = Math.min(profileAt(TOP_Y_KEYS, x), CAB_H); // 驾驶室顶封顶（顶面平段 + 风挡坡）
    const belt = Math.min(BELT, top - 0.09); // 前围站窗带下沿随顶面下移（保环序不退化）
    const bandTop = Math.min(DLO_TOP, top - 0.03); // 风挡坡段窗带上沿收进顶面下
    const { ySide, tuck } = archAt(x);
    const ubZ = THREE.MathUtils.lerp(0.8 * hw, 0.6 * hw, tuck); // 轮拱段底缘内收让位轮胎
    // +z 半环（底 → 顶）：底缘 → 侧围（含轮拱抬升）→ 窗带下沿 → 窗带上沿 → 顶肩 → 顶面
    const half: readonly (readonly [number, number])[] = [
      [ubZ, under],
      [hw, ySide],
      [hw * 0.999, ySide + 0.5 * (belt - ySide)],
      [hw * 0.992, belt],
      [hw * 0.978, bandTop],
      [hw * P.roofHalfWidthRatio, top - 0.02],
      [hw * 0.55, top],
    ];
    const ring = [new THREE.Vector3(0, under, 0)];
    for (const [z, y] of half) ring.push(new THREE.Vector3(x, y, z));
    ring.push(new THREE.Vector3(x, top, 0));
    for (let i = half.length - 1; i >= 0; i--) ring.push(new THREE.Vector3(x, half[i][1], -half[i][0]));
    return ring;
  });
  const cabHull = loftGeometry(bodyRings);

  // ── 厢体大面件（1 组·恒白：公告内廓直用 + 厢底反解位）────────────────
  const boxBody = box(4.165, BOX_H, BOX_W, (BOX_FRONT_X - HALF_L) / 2, BOX_BOT + BOX_H / 2, 0);

  // ── 玻璃（2 组：驾驶室风挡 + 侧窗 ×2，proud 0.014）──────────────────
  const glassParts: THREE.BufferGeometry[] = [];
  const vp = new THREE.Vector3(0.0068, 0.0123, 0); // 风挡坡面外法线偏移 0.014
  glassParts.push(
    gridGeometry(
      [
        [new THREE.Vector3(2.9 + vp.x, 1.605 + vp.y, -0.72), new THREE.Vector3(2.9 + vp.x, 1.605 + vp.y, 0.72)],
        [new THREE.Vector3(2.01 + vp.x, 2.1 + vp.y, -0.66), new THREE.Vector3(2.01 + vp.x, 2.1 + vp.y, 0.66)],
      ],
      false,
    ),
  );
  for (const side of [1, -1]) {
    glassParts.push(
      gridGeometry(
        [
          [new THREE.Vector3(1.28, 1.49, side * 1.075), new THREE.Vector3(2.12, 1.49, side * 1.075)],
          [new THREE.Vector3(1.28, 1.965, side * 1.06), new THREE.Vector3(2.12, 1.965, side * 1.06)],
        ],
        side < 0,
      ),
    );
  }

  // ── 端部灯组（3/4 组：平头前围高位灯 + 底盘尾部低位灯）───────────────
  const lampW = P.lampWidthRatio * P.width / 2;
  const lampH = P.lampHeightRatio * P.height;
  const headY = P.headlampHeightRatio * P.height;
  const tailY = P.taillampHeightRatio * P.height;
  const headlamps = [
    box(0.06, lampH, lampW, HALF_L - 0.015, headY, 0.7),
    box(0.06, lampH, lampW, HALF_L - 0.015, headY, -0.7),
  ];
  const taillamps = [
    box(0.05, 0.12, 0.12, -HALF_L + 0.015, tailY, 0.9),
    box(0.05, 0.12, 0.12, -HALF_L + 0.015, tailY, -0.9),
  ];

  // ── 底盘深色带（5 组：侧裙段 + 前保/格栅 + 挡泥板 + 后门分线）────────
  const trimParts: THREE.BufferGeometry[] = [
    box(0.66, 0.4, 0.05, 2.66, 0.72, 0.84), // 前下裙段 R（前拱前）
    box(0.66, 0.4, 0.05, 2.66, 0.72, -0.84), // 前下裙段 L
    box(1.78, 0.42, 0.05, 0.26, 0.73, 0.86), // 中裙段 R（两轴间）
    box(1.78, 0.42, 0.05, 0.26, 0.73, -0.86), // 中裙段 L
    box(1.06, 0.42, 0.05, -2.45, 0.73, 0.86), // 尾裙段 R（后拱后）
    box(1.06, 0.42, 0.05, -2.45, 0.73, -0.86), // 尾裙段 L
    box(0.06, 0.28, 2.02, HALF_L - 0.04, 0.5, 0), // 前保险杠
    box(0.05, 0.42, 1.1, HALF_L - 0.026, 0.98, 0), // 前围格栅深色分区
    box(0.02, 1.84, 0.028, -HALF_L + 0.008, BOX_BOT + BOX_H / 2, 0), // 厢体后门双开中分线
    box(0.02, 1.84, 0.025, -HALF_L + 0.008, BOX_BOT + BOX_H / 2, 0.85), // 后门铰链竖条 R
    box(0.02, 1.84, 0.025, -HALF_L + 0.008, BOX_BOT + BOX_H / 2, -0.85), // 后门铰链竖条 L
  ];
  for (const axle of [AXLE_F, AXLE_R]) {
    const isRear = axle === AXLE_R;
    for (const side of [1, -1]) {
      const fender = new THREE.CylinderGeometry(ARCH_R + 0.02, ARCH_R + 0.02, isRear ? 0.34 : 0.28, 12, 1, true, Math.PI / 2, Math.PI);
      fender.rotateX(Math.PI / 2); // 轴 → Z（挡泥板上半圆——后挡泥板加宽罩双胎读向）
      fender.translate(axle, WHEEL_CY, side * (isRear ? 0.85 : 0.845));
      trimParts.push(fender);
    }
  }

  // ── 轮组（6 组轮胎 / 7 组轮毂；前单 ×2 + 后加宽 ×2 = 6 胎语义；接地 = minY 0）──
  const tireParts: THREE.BufferGeometry[] = [];
  const hubParts: THREE.BufferGeometry[] = [];
  for (const axle of [AXLE_F, AXLE_R]) {
    const isRear = axle === AXLE_R;
    const tireW = isRear ? DUAL_W : P.tireWidth;
    for (const side of [1, -1]) {
      const z = side * (isRear ? P.trackWidth / 2 - 0.06 : P.trackWidth / 2); // 后双胎中心内移记档
      const tire = new THREE.CylinderGeometry(TIRE_R_POLY, TIRE_R_POLY, tireW, 18);
      tire.rotateX(Math.PI / 2);
      tire.translate(axle, WHEEL_CY, z);
      tireParts.push(tire);
      const hub = new THREE.CylinderGeometry(HUB_R, HUB_R, tireW - 0.02, 12);
      hub.rotateX(Math.PI / 2);
      hub.translate(axle, WHEEL_CY, z);
      hubParts.push(hub);
      for (let k = 0; k < P.spokeCount; k++) {
        const spoke = new THREE.BoxGeometry(0.15, 0.03, tireW - 0.04);
        spoke.translate(0.125, 0, 0); // 辐条自毂心外伸至亮环缘
        spoke.rotateZ((k / P.spokeCount) * Math.PI * 2);
        spoke.translate(axle, WHEEL_CY, z);
        hubParts.push(spoke);
      }
    }
  }

  // ── 材质分层合并（8 组：组内同材质先合，再 groups 对齐 materialIndex）──
  const groups = [
    mergeGeometries([cabHull], false), // 0 驾驶室漆组（preset 消费面）
    mergeGeometries([boxBody], false), // 1 厢体组（恒白不随卡变）
    mergeGeometries(glassParts, false), // 2 玻璃组
    mergeGeometries(headlamps, false), // 3 头灯组
    mergeGeometries(taillamps, false), // 4 尾灯组
    mergeGeometries(trimParts, false), // 5 底盘深色组
    mergeGeometries(tireParts, false), // 6 轮胎组
    mergeGeometries(hubParts, false), // 7 轮毂组
  ];
  for (const part of [cabHull, boxBody, ...glassParts, ...headlamps, ...taillamps, ...trimParts, ...tireParts, ...hubParts]) part.dispose();
  const badGroup = groups.find((g) => g === null);
  if (badGroup !== undefined) throw new Error(`程序化资产 ${meta.id} 组内合并不兼容（loft/grid/Box/Cylinder 属性集应一致）`);
  const merged = mergeGeometries(groups as THREE.BufferGeometry[], true); // groups 顺序 = 输入顺序（材质对齐 materialIndex）
  for (const g of groups) g!.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（分组几何属性集应一致）`);

  const paintMaterial = new THREE.MeshStandardMaterial({ color: paint.color, metalness: paint.metalness, roughness: paint.roughness }); // 驾驶室漆色卡面（商用漆单相）
  const boxWhite = new THREE.MeshStandardMaterial({ color: 0xf1f2f4, metalness: 0.02, roughness: 0.55 }); // 厢体玻钢平板白（恒定组——不入卡）
  const glass = new THREE.MeshStandardMaterial({ color: 0x141a21, metalness: 0.35, roughness: 0.08 }); // 驾驶室深色玻璃带
  const headlampGlass = new THREE.MeshStandardMaterial({ color: 0xbfc9d2, metalness: 0.4, roughness: 0.12 }); // 头灯透明罩浅调
  const taillampRed = new THREE.MeshStandardMaterial({ color: 0x5c0e13, metalness: 0.25, roughness: 0.18 }); // 尾灯暗红罩
  const chassisDark = new THREE.MeshStandardMaterial({ color: 0x17191c, metalness: 0.1, roughness: 0.75 }); // 底盘深色大梁带
  const tire = createFacilityRubberMoldMaterial({ color: 0x17181a, metalness: 0, roughness: 0.95 }); // 轮胎亚光黑（+模压色斑注入，facility 配方复用——厚胎壁钢丝胎）
  const hubMetal = createFacilityPoleMetalMaterial({ color: 0xb0b6bc, metalness: 0.85, roughness: 0.4 }); // 钢轮毂朴素盘面（+拉丝注入）
  return {
    geometry: merged,
    material: [paintMaterial, boxWhite, glass, headlampGlass, taillampRed, chassisDark, tire, hubMetal], // 0 驾驶室漆 / 1 厢体 / 2 玻璃 / 3 头灯 / 4 尾灯 / 5 底盘 / 6 轮胎 / 7 轮毂
  };
}
