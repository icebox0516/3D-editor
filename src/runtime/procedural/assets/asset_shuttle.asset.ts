/**
 * runtime/procedural/assets/asset_shuttle.asset —— 程序化车辆资产：园区电动接驳车
 * （T026.3 车辆批二，11–14 座带主锚）。
 *
 * 职责：园区摆渡语境电动接驳车的纯代码几何与参数化底材——**单厢构型**（机舱段
 *      退化为短前凸头 + 平头前围 + 整圈大侧窗带 + 高顶窄体）= 下车体 loft（地板
 *      到腰线的矮基座）+ 窗带框架结构（柱 ×12 + 腰线上沿轨条 ×2 + 浅色顶棚板 +
 *      后壁）+ 浅色微反光透明侧窗带（窗带内米色座椅色块可见——Spec §接驳车 3
 *      「窗带内彩色点块」低模表达：2-3 排盒体）+ 四小轮组 + 端部灯组；原点 =
 *      底面中心（y=0 是贴地面 = 轮胎接地点，车头朝 +X）。
 * 尺寸定档（Spec @1.0 §接驳车 电动带承重值 + Inferred 带内取值，逐值推导；主锚
 *      带 = 长 4270–5020 / 宽 1445–1513 / 高 1950–2080，四厂商聚簇 Verified）：
 *      长 4.80（带中值——11 座 4295 与 14 座 5020 之间取整，轴距/车长 = 0.615
 *      ∈ Inferred 0.60–0.62）；宽 1.49（益高 1490 双型号簇——场内窄体独立特征
 *      位，vs 轿车 1.85 / SUV 1.86 / 货车 2.15 谱位差）；高 2.04（EG6088K 2040
 *      第一方直用——高/轮径 = 2.04/0.512 = 3.98 ≈ 4.0 高顶身份锚，四车类最高
 *      比值）；轴距 2.95（Inferred 外推带 2900–3200 内取值——23 座 3235 单点
 *      比例 0.614 外推 14 座 ≈3083 的带下段取整，推导链记 Spec §接驳车 2）；
 *      前悬 0.82 / 后悬 1.03（平头短前悬 + 单厢长后悬读向，和恰车长）；轮径
 *      0.512（165/55R13 = 511.7mm 电动观光车胎产品证据算术，Inferred——场内
 *      小轮独立特征位）；轮距 1.26（窄体配小轮工程定档）；胎宽 0.165（165 规格
 *      直用）；离地 0.15（场内低速低地板工程定档）。
 *      裁量记档：①三段比 = 机舱退化段 10 : 乘员舱 84 : 后壁段 6（Spec 单厢
 *      退化带 8–15% 内取整——机舱段退化为前围 + 短前凸头；后壁段 6% 低值为
 *      单厢后垂直壁位，trunkRatio 语义 = 后壁段非行李箱）；②侧窗带 = 浅色微
 *      反光**透明**底材（opacity 0.5 双面）——座椅色块真实置于窗带内侧（低模
 *      盒体嵌腰线板 0.08、露出 0.18——「透过侧窗可辨的彩色点块」读向）；③顶
 *      棚浅色独立分层组（白/米色顶篷，Spec §接驳车 3——不随车漆卡变）；④后
 *      视镜不建模（非中距身份面——窄体小车身语境）；⑤敞开观光构型变体不建
 *      （本资产 = 封闭款单构型，变体归色卡）；⑥静态停放姿态（T005 行驶动画
 *      联动位保留）。
 * 材质分层表（materialIndex → 部件 → 材质；配方实现在 procedural/materials/
 *      facilityMaterials.ts 复用谱系；uv 域：loft 自建 uv = u 环向 0–1 / v 纵向
 *      0–1，基元 = 默认展开）：
 *      0 车漆组（下车体 loft + A 柱 ×2 + 窗带中柱 ×10 + 腰线上沿轨条 ×2 +
 *                          后壁）—— 工业漆素色：纯参数化底材 <色卡>/0–0.05/
 *                          0.35（工业漆光泽中等弱于轿车金属漆，Spec §接驳车 3；
 *                          **preset 消费面（唯一随卡变层）**）
 *      1 顶棚组（顶棚板）—— 浅色顶篷：纯底材 #e8e4da/0.02/0.6（白/米色中距
 *                          亮面，Spec §接驳车 3——恒定组不随卡变）
 *      2 侧窗玻璃组（前风挡 + 整圈侧窗 ×2 + 后窗）—— 浅色微反光透明带：
 *                          纯底材 #b9c8d2/0.2/0.15 + transparent 0.5 双面
 *                          （封闭款整圈透明侧窗读向，Spec §接驳车 3）
 *      3 座椅组 ×6（3 排 × 2）—— 米色座椅色块：纯底材 #d8c9a6/0/0.85
 *                          （窗带内彩色点块——P2 米色座椅快筛）
 *      4 头灯组 ×2         —— 透明罩浅调：纯底材 #bfc9d2/0.4/0.12
 *      5 尾灯组 ×2         —— 暗红罩：纯底材 #5c0e13/0.25/0.18
 *      6 深色塑件组（前/后保下沿 + 轮拱内衬 ×4 + 窗带内侧暗色背板 ×2 + 后
 *                          背板）—— 哑光黑塑件：纯底材 #15171a/0.1/0.65
 *      7 轮胎组 ×4         —— 亚光黑胎侧：底材 #17181a/0/0.95 +
 *                          rubber-mold 注入（facility 配方复用）
 *      8 轮毂组（轮毂 ×4 + 辐条 ×20）—— 白边轮毂盖亮面：底材 #c8ccd2/0.85/
 *                          0.3 + metal-brush-pole 注入（小轮大毂盖读向）
 * 色卡消费（build 消费 params.preset——非本资产三卡一律默认卡；只改车漆基调
 *      材质〔0 组 color 与 metalness/roughness〕，结构面与分层划分不变——车变
 *      轮不变）。卡值私有域（Spec §接驳车 4：园区/景区语境——白主导 + 青绿/
 *      明黄变体；**hex 为工业漆候选区间取值非实测锚**〔未见接驳车 OEM 色卡库，
 *      Spec 明确标档〕）：
 *      default 白 #eff1f3 —— 工业素色白权重主卡（台骏列表「颜色 白色」+ 快筛
 *                          白 ×2/4；候选区间 #EFF1F3–#F7F8FA 下沿取值）
 *      green   青绿 #4a9786 —— 青绿变体（快筛 P3 湖北新众诚实存；区间
 *                          #3F8E7C–#57A08E 中值）
 *      yellow  明黄 #e8c22e —— 园区/机场警示语境明黄（区间 #E8C22E–#F2D644
 *                          下沿；语境推断卡记档）
 * 面数账目（实测，T026.3 探针——主代理定档线 ≤6000，工程记录口径）：
 *      1918 三角面（车漆组 900 = 下车体 loft 720 + 窗带框架 180；轮毂辐条
 *      432；轮胎 288；塑件 136；座椅 72；玻璃 30；灯组 48；顶棚 12；三卡同
 *      几何——preset 不换面数）；包围盒长 4.840（车体 4.80 + 端部件微出
 *      0.04）/ 宽 1.490（车身宽——窗带/柱件收包络内）/ 高 2.040（顶棚板
 *      顶面 = 车高承重位）；minY = 0（轮胎接地点，18 边内接圆柱底顶点）。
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

/** 车漆色卡（preset 私有域——build 只改车漆基调组；工业漆素色单相 + 候选区间取值记 Spec §接驳车 4；swatch 与此同源） */
const PAINT_PRESETS: Record<string, { color: number; metalness: number; roughness: number }> = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0xeff1f3, metalness: 0.0, roughness: 0.35 }, // 工业素色白（默认卡权重主卡）
  green: { color: 0x4a9786, metalness: 0.05, roughness: 0.35 }, // 青绿变体（区间中值）
  yellow: { color: 0xe8c22e, metalness: 0.05, roughness: 0.35 }, // 明黄变体（区间下沿）
};

/**
 * 接驳车形态定档（VehicleShapeProfile 转正契约消费者——契约只定参数位，全部
 * 数值依据与本注释为资产私有；推导链见模块头「尺寸定档」段）。
 */
export const SHUTTLE_PROFILE: VehicleShapeProfile = {
  // ── 轮组（Spec §接驳车 2：165/55R13=511.7 算术 Inferred / 胎宽 165 直用）──
  wheelDiameter: 0.512, // 含胎（Inferred 推导——场内小轮独立特征位，四车类最小）
  tireWidth: 0.165, // 165 规格直用
  trackWidth: 1.26, // 窄体配小轮工程定档（轮距/车宽 0.846）
  archRadiusRatio: 1.15, // 「小轮 + 大轮拱开口」构型读向（Spec §接驳车 3）
  rimRadiusRatio: 0.62, // 小轮大毂盖/白边轮毂盖亮面折档
  spokeCount: 5, // 简单五辐小毂
  // ── 底盘（Spec §接驳车 2 电动带承重值 + Inferred 外推）──
  length: 4.8, // 带中值（承重带 4270–5020）
  width: 1.49, // 益高 1490 双型号簇（承重带 1445–1513——场内窄体）
  height: 2.04, // EG6088K 2040 第一方直用；H/轮径 = 3.98 ≈ 4.0 高顶身份锚
  wheelbase: 2.95, // Inferred 外推带 2900–3200 内取值（23 座比例 0.614 外推记档）
  frontOverhang: 0.82, // 平头短前悬（工程定档）
  rearOverhang: 1.03, // 单厢长后悬（工程定档；轴距/车长 0.615 ∈ 0.60–0.62）
  rideHeight: 0.15, // 场内低速低地板（工程定档）
  // ── 车壳单厢（Spec §接驳车 1/2：机舱退化 8–15% + 乘员舱吞没 + 后壁段；三段比 10:84:6 和为 1）──
  hoodRatio: 0.1, // 机舱退化段（承重带 8–15% 内——前围 + 短前凸头）
  cabinRatio: 0.84, // 乘员舱段（单厢吞没高位——85–92% 带下段）
  trunkRatio: 0.06, // 后壁段（单厢后垂直壁低值位——非行李箱语义记档）
  beltlineRatio: 0.5, // 低腰线大窗带（工程定档——窗带自低处起）
  dloBandRatio: 0.4, // 整圈大侧窗带（工程定档——四车类最大窗带比）
  roofHalfWidthRatio: 0.84, // 高顶窄墙微收（工程定档）
  planTaperFrontRatio: 0.95, // 平头前围近方（工程定档）
  planTaperRearRatio: 0.95, // 后壁近方（工程定档）
  windshieldRunRatio: 0.075, // 前风挡水平跨 0.36m（平头近直立微倾）
  rearGlassRunRatio: 0.035, // 顶棚后沿至后壁 0.17m（近直立）
  // ── 灯组（Spec §接驳车 1 端部分区读向；工程定档）──
  headlampHeightRatio: 0.58, // 平头前围高位灯
  taillampHeightRatio: 0.52,
  lampWidthRatio: 0.14,
  lampHeightRatio: 0.05,
};

// ── 派生常量（自 SHUTTLE_PROFILE 纯函数派生，零额外数值面）────────────
const P = SHUTTLE_PROFILE;
const HALF_L = P.length / 2; // ±X 端
const HALF_W = P.width / 2; // 最大半宽（侧围）
const BELT = P.beltlineRatio * P.height; // 腰线高 = 窗带下沿
const DLO_TOP = BELT + P.dloBandRatio * P.height; // 窗带顶 = 顶棚轨条推导基
const AXLE_F = HALF_L - P.frontOverhang; // 前轴 X
const AXLE_R = AXLE_F - P.wheelbase; // 后轴 X
const WHEEL_R = P.wheelDiameter / 2; // 轮半径（名义）
const WHEEL_CY = WHEEL_R; // 轮心高 = 半径（接地）
const ARCH_R = WHEEL_R * P.archRadiusRatio; // 轮拱开窗半径
const COWL_X = HALF_L - P.hoodRatio * P.length; // 前凸头终点（风挡下沿）
const TRUNK_X = COWL_X - P.cabinRatio * P.length; // 乘员舱段终点（后壁基）
const ROOF_F_X = COWL_X - P.windshieldRunRatio * P.length; // 顶棚前沿
const ROOF_R_X = TRUNK_X + P.rearGlassRunRatio * P.length; // 顶棚后沿
const TIRE_R_POLY = WHEEL_R; // 18 边内接圆柱半径 = 名义轮半径（底顶点严格接地 minY=0）
const HUB_R = WHEEL_R * P.rimRadiusRatio; // 轮毂亮面半径

// 定档冗余一致性守护（rearOverhang / trunkRatio 的消费点——构建期暴露不留静默失配）
if (Math.abs(P.frontOverhang + P.wheelbase + P.rearOverhang - P.length) > 1e-6) {
  throw new Error('asset_shuttle: SHUTTLE_PROFILE 前悬 + 轴距 + 后悬 ≠ 车长（悬置冗余失配）');
}
if (Math.abs(P.hoodRatio + P.cabinRatio + P.trunkRatio - 1) > 1e-6) {
  throw new Error('asset_shuttle: SHUTTLE_PROFILE 三段比之和 ≠ 1（单厢分段失配）');
}

// ── 车体剪影分段键控（x 升序；工程定档——身份锚已由上方派生常量承载）──
const TOP_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 1.005], [-2.1, 1.05], [0, 1.055], [1.4, 1.05], [COWL_X, 1.06], [2.25, 1.045], [HALF_L, 1.02],
]; // 下车体顶面（前凸头平顶 → 乘员舱地板位平段 → 尾沿；单厢无台阶跳变）
const SHOULDER_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.98], [-1.9, 1.035], [-0.8, 1.045], [0.6, 1.045], [1.6, 1.04], [2.2, 1.02], [HALF_L, 0.99],
]; // 侧缘上端（低腰线平直沿程）
const ROCKER_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.33], [-2.25, 0.27], [-2.08, 0.24], [2.08, 0.24], [2.25, 0.27], [HALF_L, 0.33],
]; // 侧裙下缘（端部保险杠下沿抬升）
const UNDER_Y_KEYS: readonly (readonly [number, number])[] = [
  [-HALF_L, 0.28], [-2.28, 0.18], [-2.12, P.rideHeight], [2.12, P.rideHeight], [2.28, 0.18], [HALF_L, 0.28],
]; // 下车体底面（低地板 rideHeight 0.15）
// 窗带带位（腰带 BELT → 带顶 DLO_TOP；tumblehome 内收——工程定档）
const BAND_Z_BOT = HALF_W * 0.96; // 窗带底半宽（贴侧围）
const BAND_Z_TOP = P.roofHalfWidthRatio * HALF_W - 0.018; // 窗带顶半宽（tumblehome 收窄端）

// ── 资产私有形态函数（闭包本资产派生常量；通用件在 vehicleLoft，D49 #4）──
/** 平面收窄半宽：端部 0.4m 内余弦混合收窄（plan 视图圆角——平头弱收窄） */
function halfWidthAt(x: number): number {
  const dEnd = Math.min(HALF_L - x, x + HALF_L);
  const e = Math.max(0, 1 - dEnd / 0.4);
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
    const a = 1 - smoothstep(ARCH_R, ARCH_R + 0.1, dx);
    if (a <= 0) continue;
    const curve = WHEEL_CY + Math.sqrt(Math.max(0, ARCH_R * ARCH_R - dx * dx));
    ySide = THREE.MathUtils.lerp(ySide, Math.max(ySide, curve), a);
    tuck = Math.max(tuck, a);
  }
  return { ySide, tuck };
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_shuttle',
  name: '接驳车',
  category: 'vehicle',
  tags: ['车辆', '接驳车', '摆渡车', 'shuttle'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  variants: { scaleJitter: 0, rotationJitter: 180, hueJitter: 3 }, // 朝向随机 + 车漆微漂；scaleJitter 0 显式声明——比例是身份承重面（高/轮径 ≈4.0 高顶锚、窄体带宽），同车型不缩放抖动
  taxonomy: { category: 'vehicle', family: 'automobile' }, // 机动车聚簇（与车身契约层同界——单样本不另立 bus family，任务书待裁决位 2）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '白', swatch: '#eff1f3' }, // 工业素色白权重主卡（swatch 与车漆默认卡同源 PAINT_PRESETS）
    { id: 'green', label: '青绿', swatch: '#4a9786' },
    { id: 'yellow', label: '明黄', swatch: '#e8c22e' },
  ],
  // 单槽形态族（变体 = 色卡而非形态槽）——seed/preset 参数化构建路径的声明闸门：
  // resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset 声明面
  //（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默失效——轿车/锥/伞先例）。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 2.04, max: 2.04 }, widthRange: { min: 4.84, max: 4.84 } }, // 细模包围盒实测（T026.3 探针：h 2.040 / 水平展幅 = 长 4.840——max(X,Z) 口径）
  triangleCount: 1918, // 实测（≤6000 线；三卡同几何）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 车身色卡 id：未知卡一律默认卡（缺省路径逐位一致——车变轮
  // 不变，只改 0 组车漆底材 color/metalness/roughness）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const paint = PAINT_PRESETS[card] ?? PAINT_PRESETS[DEFAULT_COLOR_PRESET_ID];

  // ── 下车体 loft（0 组·车漆：单厢基座 = 底板到腰线的矮箱体 + 轮拱开窗；
  //     前端平盖即平头前围）──────────────────────────────────────────
  const stations = [
    HALF_L, 2.32, 2.24, 2.14, 2.02, 1.88, 1.74, 1.62, 1.5, 1.36, 1.2, 1.02, 0.82, 0.6,
    0.36, 0.1, -0.16, -0.42, -0.68, -0.92, -1.14, -1.3, -1.44, -1.58, -1.74, -1.9, -2.06, -2.2, -2.32, -HALF_L,
  ];
  const bodyRings = stations.map((x) => {
    const hw = halfWidthAt(x);
    const under = profileAt(UNDER_Y_KEYS, x);
    const deck = profileAt(TOP_Y_KEYS, x);
    const shoulder = profileAt(SHOULDER_Y_KEYS, x);
    const { ySide, tuck } = archAt(x);
    const ubZ = THREE.MathUtils.lerp(0.8 * hw, 0.6 * hw, tuck); // 轮拱段底缘内收让位轮胎
    // +z 半环（底 → 顶）：底缘 → 侧围（含轮拱抬升）→ 腰线 → 顶面（箱体近方）
    const half: readonly (readonly [number, number])[] = [
      [ubZ, under],
      [hw, ySide],
      [hw * 0.998, ySide + 0.5 * (shoulder - ySide)],
      [hw * 0.985, shoulder],
      [hw * 0.62, deck],
    ];
    const ring = [new THREE.Vector3(0, under, 0)];
    for (const [z, y] of half) ring.push(new THREE.Vector3(x, y, z));
    ring.push(new THREE.Vector3(x, deck, 0));
    for (let i = half.length - 1; i >= 0; i--) ring.push(new THREE.Vector3(x, half[i][1], -half[i][0]));
    return ring;
  });
  const lowerHull = loftGeometry(bodyRings);

  // ── 窗带框架结构（0 组·车漆：A 柱 + 中柱 + 轨条 + 后壁）─────────────
  const frameParts: THREE.BufferGeometry[] = [];
  // A 柱 ×2：沿前风挡斜面（(COWL, BELT+0.04) → (ROOF_F, DLO_TOP+0.13)）
  const wsRun = COWL_X - ROOF_F_X, wsRise = DLO_TOP + 0.13 - (BELT + 0.04);
  const aPillarLen = Math.hypot(wsRun, wsRise) + 0.04;
  for (const side of [1, -1]) {
    const aPillar = new THREE.BoxGeometry(0.07, aPillarLen, 0.06);
    aPillar.rotateZ(Math.atan2(wsRun, wsRise));
    aPillar.translate((COWL_X + ROOF_F_X) / 2, (BELT + 0.04 + DLO_TOP + 0.13) / 2, side * 0.645);
    frameParts.push(aPillar);
  }
  // 窗带中柱 ×10（5/侧——整圈窗带的分柱读向）
  for (const px of [0.78, 0.02, -0.74, -1.5, -2.24]) {
    for (const side of [1, -1]) {
      frameParts.push(box(0.07, DLO_TOP - BELT - 0.02, 0.055, px, (BELT + DLO_TOP) / 2, side * ((BAND_Z_BOT + BAND_Z_TOP) / 2 + 0.008)));
    }
  }
  // 腰线上沿轨条 ×2（窗带顶 → 顶棚底之间的漆面收边，封窗带上缘）
  const railY0 = DLO_TOP - 0.015, railY1 = P.height - 0.045; // 玻璃顶缘 → 顶棚板底
  for (const side of [1, -1]) {
    frameParts.push(box(ROOF_F_X - 0.02 - (ROOF_R_X - 0.36), railY1 - railY0, 0.045, (ROOF_F_X - 0.02 + ROOF_R_X - 0.36) / 2, (railY0 + railY1) / 2, side * (BAND_Z_TOP + 0.017)));
  }
  // 后壁（单厢后垂直壁——后窗载体，顶接顶棚板）
  frameParts.push(box(0.07, P.height - 0.04 - 0.97, BAND_Z_TOP * 2 + 0.04, -HALF_L + 0.035, (0.97 + P.height - 0.04) / 2, 0));

  // ── 顶棚板（1 组·浅色顶篷：整段平顶，顶面 = 车高承重位）─────────────
  const roofSlab = box(ROOF_F_X + 0.05 - (ROOF_R_X - 0.38), 0.05, P.roofHalfWidthRatio * HALF_W * 2 + 0.012, (ROOF_F_X + 0.05 + ROOF_R_X - 0.38) / 2, P.height - 0.025, 0);

  // ── 玻璃带（2 组·浅色微反光透明：前风挡 + 整圈侧窗 ×2 + 后窗）────────
  const glassParts: THREE.BufferGeometry[] = [];
  const vp = new THREE.Vector3(0.0132, 0.0047, 0); // 前风挡斜面外法线偏移 0.014
  glassParts.push(
    gridGeometry(
      [
        [new THREE.Vector3(COWL_X - 0.02 + vp.x, BELT + 0.04 + vp.y, -0.66), new THREE.Vector3(COWL_X - 0.02 + vp.x, BELT + 0.04 + vp.y, 0.66)],
        [new THREE.Vector3(ROOF_F_X + 0.02 + vp.x, DLO_TOP + 0.125 + vp.y, -0.615), new THREE.Vector3(ROOF_F_X + 0.02 + vp.x, DLO_TOP + 0.125 + vp.y, 0.615)],
      ],
      false,
    ),
  );
  const sideGlass = (flip: boolean): THREE.BufferGeometry => {
    const xs = [COWL_X - 0.5, 0.66, -0.1, -0.86, ROOF_R_X - 0.37]; // 前柱后沿 → 后壁前（整圈连续窗带）
    const grid: THREE.Vector3[][] = [[], []];
    for (const x of xs) {
      grid[0].push(new THREE.Vector3(x, BELT + 0.02, BAND_Z_BOT * (flip ? -1 : 1)));
      grid[1].push(new THREE.Vector3(x, DLO_TOP - 0.015, BAND_Z_TOP * (flip ? -1 : 1)));
    }
    return gridGeometry(grid, flip);
  };
  glassParts.push(sideGlass(false), sideGlass(true));
  glassParts.push(box(0.02, 0.55, 0.9, -HALF_L - 0.002, (BELT + DLO_TOP) / 2 + 0.05, 0)); // 后窗（后壁外侧）

  // ── 座椅色块（3 组·米色：3 排 × 2——窗带内彩色点块低模表达）──────────
  const seatParts: THREE.BufferGeometry[] = [];
  for (const sx of [1.05, 0.25, -0.55]) {
    for (const side of [1, -1]) {
      seatParts.push(box(0.48, 0.26, 0.42, sx, BELT + 0.08, side * 0.27)); // 嵌腰线板 0.08、露 0.18——透过透明窗带可辨
    }
  }

  // ── 端部灯组 / 保险杠 / 轮拱内衬 / 窗带内侧暗色背板（6 组·深色塑件）──
  const lampW = P.lampWidthRatio * P.width / 2;
  const lampH = P.lampHeightRatio * P.height;
  const headY = P.headlampHeightRatio * P.height;
  const tailY = P.taillampHeightRatio * P.height;
  const headlamps = [
    box(0.06, lampH, lampW, HALF_L - 0.01, headY, 0.52),
    box(0.06, lampH, lampW, HALF_L - 0.01, headY, -0.52),
  ];
  const taillamps = [
    box(0.05, lampH, lampW, -HALF_L + 0.005, tailY, 0.5),
    box(0.05, lampH, lampW, -HALF_L + 0.005, tailY, -0.5),
  ];
  const trimParts: THREE.BufferGeometry[] = [
    box(0.06, 0.2, 1.34, HALF_L - 0.03, 0.33, 0), // 前保下沿
    box(0.06, 0.2, 1.3, -HALF_L + 0.03, 0.32, 0), // 后保下沿
    box(0.04, 0.82, 1.22, -HALF_L + 0.1, (BELT + DLO_TOP) / 2, 0), // 后背板（后窗内侧暗面）
  ];
  for (const side of [1, -1]) {
    // 窗带内侧暗色背板（车厢中央暗色隔层——座椅色块的对比底；z 内移 0.6→0.05，原外侧位（座椅外、车侧内）遮挡座椅透窗视线〔T026.3 视觉验收 S-1 修复〕）
    trimParts.push(
      gridGeometry(
        [
          [new THREE.Vector3(COWL_X - 0.5, BELT + 0.03, side * 0.05), new THREE.Vector3(ROOF_R_X - 0.36, BELT + 0.03, side * 0.05)],
          [new THREE.Vector3(COWL_X - 0.5, DLO_TOP - 0.02, side * 0.04), new THREE.Vector3(ROOF_R_X - 0.36, DLO_TOP - 0.02, side * 0.04)],
        ],
        side < 0,
      ),
    );
  }
  for (const axle of [AXLE_F, AXLE_R]) {
    for (const side of [1, -1]) {
      const liner = new THREE.CylinderGeometry(ARCH_R - 0.014, ARCH_R - 0.014, 0.18, 12, 1, true, Math.PI / 2, Math.PI);
      liner.rotateX(Math.PI / 2); // 轴 → Z（轮拱上半圆内衬，遮轮拱开窗内暗面）
      liner.translate(axle, WHEEL_CY, side * (P.trackWidth / 2));
      trimParts.push(liner);
    }
  }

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
        const spoke = new THREE.BoxGeometry(0.125, 0.026, P.tireWidth - 0.03);
        spoke.translate(0.105, 0, 0); // 辐条自毂心外伸至亮环缘
        spoke.rotateZ((k / P.spokeCount) * Math.PI * 2);
        spoke.translate(axle, WHEEL_CY, z);
        hubParts.push(spoke);
      }
    }
  }

  // ── 材质分层合并（9 组：组内同材质先合，再 groups 对齐 materialIndex）──
  const groups = [
    mergeGeometries([lowerHull, ...frameParts], false), // 0 车漆组（preset 消费面）
    mergeGeometries([roofSlab], false), // 1 顶棚组（浅色恒定）
    mergeGeometries(glassParts, false), // 2 侧窗玻璃组（浅色透明）
    mergeGeometries(seatParts, false), // 3 座椅组（米色色块）
    mergeGeometries(headlamps, false), // 4 头灯组
    mergeGeometries(taillamps, false), // 5 尾灯组
    mergeGeometries(trimParts, false), // 6 深色塑件组（含窗带内侧背板）
    mergeGeometries(tireParts, false), // 7 轮胎组
    mergeGeometries(hubParts, false), // 8 轮毂组
  ];
  for (const part of [lowerHull, ...frameParts, roofSlab, ...glassParts, ...seatParts, ...headlamps, ...taillamps, ...trimParts, ...tireParts, ...hubParts]) part.dispose();
  const badGroup = groups.find((g) => g === null);
  if (badGroup !== undefined) throw new Error(`程序化资产 ${meta.id} 组内合并不兼容（loft/grid/Box/Cylinder 属性集应一致）`);
  const merged = mergeGeometries(groups as THREE.BufferGeometry[], true); // groups 顺序 = 输入顺序（材质对齐 materialIndex）
  for (const g of groups) g!.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（分组几何属性集应一致）`);

  const paintMaterial = new THREE.MeshStandardMaterial({ color: paint.color, metalness: paint.metalness, roughness: paint.roughness }); // 车漆色卡面（工业漆素色单相）
  const roofCanvas = new THREE.MeshStandardMaterial({ color: 0xe8e4da, metalness: 0.02, roughness: 0.6 }); // 浅色顶篷（白/米色中距亮面——恒定组）
  const bandGlass = new THREE.MeshStandardMaterial({ color: 0xb9c8d2, metalness: 0.2, roughness: 0.15, transparent: true, opacity: 0.5, side: THREE.DoubleSide }); // 浅色微反光透明窗带（座椅色块透窗可辨）
  const seatPad = new THREE.MeshStandardMaterial({ color: 0xd8c9a6, metalness: 0, roughness: 0.85 }); // 米色座椅色块
  const headlampGlass = new THREE.MeshStandardMaterial({ color: 0xbfc9d2, metalness: 0.4, roughness: 0.12 }); // 头灯透明罩浅调
  const taillampRed = new THREE.MeshStandardMaterial({ color: 0x5c0e13, metalness: 0.25, roughness: 0.18 }); // 尾灯暗红罩
  const darkTrim = new THREE.MeshStandardMaterial({ color: 0x15171a, metalness: 0.1, roughness: 0.65 }); // 哑光黑塑件
  const tire = createFacilityRubberMoldMaterial({ color: 0x17181a, metalness: 0, roughness: 0.95 }); // 轮胎亚光黑（+模压色斑注入，facility 配方复用）
  const hubMetal = createFacilityPoleMetalMaterial({ color: 0xc8ccd2, metalness: 0.85, roughness: 0.3 }); // 白边轮毂盖亮面（+拉丝注入）
  return {
    geometry: merged,
    material: [paintMaterial, roofCanvas, bandGlass, seatPad, headlampGlass, taillampRed, darkTrim, tire, hubMetal], // 0 车漆 / 1 顶棚 / 2 玻璃 / 3 座椅 / 4 头灯 / 5 尾灯 / 6 塑件 / 7 轮胎 / 8 轮毂
  };
}
