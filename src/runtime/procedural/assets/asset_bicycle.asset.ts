/**
 * runtime/procedural/assets/asset_bicycle.asset —— 程序化车辆资产：城市通勤自行车
 * （T026.4，契约定稿后首个纯消费新成员——零契约层：不建 BicycleShapeProfile、
 * 不消费 VehicleShapeProfile〔非 automobile 契约界，任务书立项选型裁定〕）。
 *
 * 职责：中国园区语境 700C 平把城市车（捷安特 Escape 级主锚，Spec @1.0 §1）的
 *      纯代码几何与参数化底材——主三角车架（上管/座管/下管/头管）+ 刚性前叉
 *      （双臂 +皇冠）+ 后上叉/后下叉 ×2 + 单轨双轮（胎/圈/辐/毂）+ 平把 + 把立
 *      + 鞍座 + 座杆 + 曲柄对置 + 脚踏 + 齿盘/飞轮/链条读向 + 挡泥板 ×2 +
 *      前车筐（网栅读向）+ 单边脚撑；原点 = 底面中心（y=0 是贴地面 = 近侧胎缘
 *      与脚撑端触地点，车头朝 +X，倾侧 = +Z 脚撑侧）。
 * 尺寸定档（Spec @1.0 消费摘要 §2 几何带，Escape 官方几何表 M 档典型值带内
 *      取值，逐值推导）：轮径含胎 0.70（承重带 0.696–0.702，ETRTO 37-622 算术）；
 *      胎宽 0.037（700C 35–40 承重带，35C 原配簇）；轴距 1.075（承重带 1054.5–
 *      1106.8 中值）；全长 = 轴距 + 轮径 = 1.775（推导带 1.75–1.81 算术）；把宽
 *      0.60（官方 580–620 带中值）；曲柄 0.17（官方 170–175 带下值）；头管角
 *      70.5°（70–71）/ 座管角 73.5°（73–74）/ 后下叉 0.445（Strong 直列值）/
 *      五通下沉 0.065（60–70 中值）→ BB 离地 = 0.35−0.065 = 0.285；车架主管径
 *      Φ0.030（28.6–31.8 视觉级带中值，Spec §2.1 Inferred 管径读向带）；堆高
 *      0.585 / 前伸量 0.400（官方带中值）→ 头管上点；座管 0.50 + 座杆 0.175
 *      沿座管角 → 鞍面高 ≈0.95 / 把手高 ≈0.91（Spec §2.3 推导带 0.91–0.99 /
 *      0.86–0.94 内——Inferred 档记档）；辐条 10/轮（预算内 8–12 真辐条）；
 *      停放倾角 10°（Spec §2.3 撑态锚——车体与地面 ≈80°）。
 * 停放姿态（任务书裁定 5）：单边脚撑自立位——全几何统一 rotateX(+10°) 倾向
 *      +Z 脚撑侧后按实测触地深度 translateY 收口 minY = 0（严格贴地不悬浮
 *      不入地）；触地点 = 近侧(+Z)胎缘双轮 + 脚撑端。「斜置倚架」姿态不建模
 *      （bike_rack 联动 = 尺寸兼容带锁 + Step 3 同场横照，入位姿态归放置）。
 * 裁量记档：①轮 = 环面开管胎（胎环心 0.3315 + 管径 0.0185——轴向宽 = 胎宽
 *      0.037 直读承重锚；主环 20 边顶点恰落 ±X/±Y 十字方位 → 最外顶点 = 环心
 *      + 管径 = 名义半径 0.35 精确触地，**零三角内折补偿**〔Step 4 终审 S-2
 *      修复：实心胎柱包蔽圈/辐 → 开管胎轮内空腔使圈辐侧视镂空可见——Spec §1
 *      近景保留项「辐条轮读向」兑现；026.1 教训规避：环心 = 名义 − 管径即
 *      无补偿，方向恒正不入地〕）+ 圈 5×18 环面（外缘 0.310 贴胎内缘 0.313
 *      ——圈胎接缝 ≤3mm 读向）+ 10 根径向直辐/轮（4 边细柱 → 0.290；面数
 *      余量内维持 10 不降 8）——编织交叉辐不建模，径向直辐 = 城市车前轮
 *      真实构型的简化档；②链罩不建模，链条 = 齿盘/
 *      飞轮切向双细条读向；③车筐 = 20 盒线栅简化（框 12 + 底栅 3 + 侧线 4 +
 *      安装板 1——网栅镂空读向，非真实编织）；④曲柄停位 = 近侧前下 35° /
 *      远侧对置（静态停放自然位）；⑤挡泥板 = loft U 形弯板弧段（前轮 20°–150° /
 *      后轮 25°–172°），支撑杆不建模；⑥鞍座 = 双盒（后宽鼻窄）读向；⑦刹车件/
 *      变速/反射片/链罩不建模（非中距身份面，Spec §1 中距三特征外）；⑧静态
 *      停放姿态（T005 行驶动画联动位保留——动画位声明不丢失）；⑨tubeBetween
 *      本地实现（parasol 同型——vehicleLoft 本任务冻结不改写，升格共享件归
 *      后续 D49 #4 轮记档）。
 * 材质分层表（materialIndex → 部件 → 材质；配方实现在 procedural/materials/
 *      facilityMaterials.ts 复用谱系——**零新配方**，uv 域 = 默认几何展开
 *      〔圆柱 u=环绕 v=高度，环面/盒默认〕，挡泥板自建 uv 同 loft 规范）：
 *      0 车架组（上管/下管/座管/头管 + 前叉 ×2 + 叉冠 + 后上叉/后下叉 ×4 +
 *                          五通壳）—— 纯参数化底材 <色卡>/按卡 metalness/
 *                          按卡 roughness（城市车全消光漆系——低光泽色块 +
 *                          细管高光棱线，Spec §5；**preset 消费面（唯一随卡
 *                          变层）**）
 *      1 金属件组（把横 + 把立 + 座杆 + 曲柄 ×2 + 齿盘 + 飞轮 + 链条 ×2 +
 *                          圈 ×2 + 辐条 ×20 + 毂 ×2 + 脚撑臂/撑脚）—— 亮面
 *                          铝件：底材 #b6bcc2/0.9/0.3 + metal-brush-pole 注入
 *                          （facility 配方复用；中距「亮辐栅格 × 深色胎圈」
 *                          对比读向，Spec §5）
 *      2 胎组 ×2          —— 亚光黑胎侧：底材 #17181a/0/0.95 + rubber-mold
 *                          注入（facility 配方复用，Spec §5）
 *      3 深色塑件组（鞍座 ×2 + 把套 ×2 + 脚踏 ×2 + 挡泥板 ×2）—— 哑光塑黑：
 *                          纯底材 #1d1f22/0/0.6（鞍面黑革/PP 塑挡泥板/把胶
 *                          脚踏黑塑同读向，Spec §5）
 *      4 车筐组（框/栅/安装板 ×20）—— 深灰网栅块：纯底材 #3f4347/0.1/0.55
 *                          （镂空深灰栅格读向，Spec §5）
 * 色卡消费（T026.4 size:1 卡链第八消费者〔D50〕——车变轮不变）：build 消费
 *      params.preset——非本资产六卡一律默认卡（读侧归一 resolveDeclaredPreset
 *      已兜底一层，build 防御面只认本资产六卡，缺省路径逐位一致）；只改车架
 *      漆基调材质（0 组底材 color 与 metalness/roughness 按卡调参——全消光
 *      城市漆系两相，结构面与分层划分不变——D44 #1「冠变干不变」车辆移植
 *      同则〔车变轮不变〕；几何不随卡变 → presetSplitsGeometry 不声明，D44 #3
 *      跨卡几何共享）。卡值私有域（hex 全落 Spec §6.2 证据色相域候选带内
 *      〔厂商色板仅色名无色值，候选带标 Inferred〕；中性 3 + 点缀 2 + 可选白 1）：
 *      default 消光炭黑 #1e2124 —— 权重主卡（传统 28″ 黑色经典相 + 厂商消光
 *                          木炭灰带双证据，#1A1D20–#23272B）
 *      silver  珍珠银灰 #b4bac0 —— 厂商星光银/钛光银带（#A8AEB4–#C5CACD）
 *      gray    消光深灰 #53585d —— 厂商大理石灰/冷钢灰带（#4A4E52–#5C6166）
 *      blue    共享蓝   #3280da —— 哈啰蓝白系点缀卡（#2E7BD6–#3E8FE0）
 *      green   青桔青绿 #35a89d —— 青桔青绿点缀卡（#2FA39A–#45B8A2）
 *      white   雪山白   #e8eaec —— 可选白卡（Escape 色板在列，#E8EAEC）
 * 面数账目（实测，T026.4 探针〔含 Step 4 S-2 环面胎修复轮〕——主代理定档线
 *      ≤2500，工程记录口径）：
 *      2228 三角面 / 2830 顶点（车架漆 296 = 主三角/叉/后叉管件 264 + 五通壳
 *      32 + 叉冠 24〔实际合并 296〕；金属件 980 = 圈环面 360 + 辐条 320 +
 *      把横/把立/座杆 72 + 传动件 144 + 毂 48 + 脚撑 36；**胎 480 = 环面
 *      6×20 ×2**〔Step 4 修复：实心柱 144 → 开管环面 480，+336〕；深色塑件
 *      232 = 挡泥板 loft 136 + 鞍座 24 + 把套 48 + 脚踏 24；车筐 240；六卡
 *      同几何——preset 不换面数）；包围盒长 1.789（后挡泥板尾 −0.902 微出
 *      后胎缘 / **前胎缘 +0.8875 = 名义半径顶点**）/ 宽（Z 向，把宽 0.60 +
 *      10° 倾角顶偏）0.597 / 高 0.947（鞍面远侧角）；minY = 0（触地顶点 =
 *      胎中面最低母点链 ×2 + 脚撑端——**触地顶点距轮心 = 0.3315+0.0185 =
 *      0.35 名义半径精确**，收口平移量 = 0〔实测残差 <1e-9 浮点级〕）。
 * 边界：每次调用 new 全部 geometry/material（所有权随调用移交调用方，缓存会
 *      dispose，禁止模块级共享对象）；合并后部件中间体即弃；变体（jitter）
 *      不进 build（T002.3 seed 掷骰烘 transform/instanceColor——rotationJitter
 *      180 = 停放朝向随机；hueJitter 3 = 车漆色差微漂；scaleJitter 0 显式
 *      声明 = **比例是身份承重面，同车型不做缩放抖动**）；单槽形态族（无形态
 *      变体，变体 = 色卡）——shapeFamily {size:1} 声明闸门与轿车/锥/伞同语义
 *      （缺声明 → 池键无卡段同桶 + build 收不到 preset，色卡静默失效）。
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { DEFAULT_COLOR_PRESET_ID, type ProceduralAssetMeta } from '../../../domain/assets';
import type { InstanceSource } from '../../instancing/InstancedAssetPool';
import type { ProceduralBuildParams } from '../types';
import { createFacilityPoleMetalMaterial, createFacilityRubberMoldMaterial } from '../materials/facilityMaterials';
import { loftGeometry } from '../vehicle/vehicleLoft'; // 共享几何工具（vehicleLoft，D49 #4——本资产消费 loftGeometry〔挡泥板弯板〕；vehicleLoft 本任务冻结不改写，消费清单登记归后续轮）

/** 车架漆色卡（preset 私有域——build 只改车架漆基调组；全消光城市漆系两相按卡调参；swatch 与此同源） */
const PAINT_PRESETS: Record<string, { color: number; metalness: number; roughness: number }> = {
  [DEFAULT_COLOR_PRESET_ID]: { color: 0x1e2124, metalness: 0.08, roughness: 0.55 }, // 消光炭黑（默认卡）：传统黑经典相 + 消光木炭灰双证据（Spec §6.2 #1A1D20–#23272B）
  silver: { color: 0xb4bac0, metalness: 0.35, roughness: 0.38 }, // 珍珠银灰：星光银/钛光银带（#A8AEB4–#C5CACD）
  gray: { color: 0x53585d, metalness: 0.15, roughness: 0.6 }, // 消光深灰：大理石灰/冷钢灰带（#4A4E52–#5C6166）
  blue: { color: 0x3280da, metalness: 0.2, roughness: 0.45 }, // 共享蓝：哈啰蓝白系点缀卡（#2E7BD6–#3E8FE0）
  green: { color: 0x35a89d, metalness: 0.2, roughness: 0.5 }, // 青桔青绿：点缀卡（#2FA39A–#45B8A2）
  white: { color: 0xe8eaec, metalness: 0.04, roughness: 0.42 }, // 雪山白：可选白卡（Escape 色板在列）
};

/**
 * 自行车形态定档（**零契约层**——纯资产私有常量面，非 VehicleShapeProfile 消费者；
 * 推导链见模块头「尺寸定档」段，数值依据 Spec @1.0 §2/消费摘要）。
 */
export const BICYCLE_FRAME = {
  // ── 轮系（Spec §2.2：700C 含胎轮径 ETRTO 算术 + 35C 原配胎 + 前筒轴 100mm）──
  wheelDiameter: 0.7, // 含胎（承重带 0.696–0.702）
  tireWidth: 0.037, // 700×35C（承重带 35–40mm）
  frontHubWidth: 0.1, // 前花鼓过锁母宽（前叉 12×100mm 筒轴，Spec §2.1 [2]）
  // ── 车架几何（Spec §2.1 Escape 官方几何表 M 档带内取值）──
  wheelbase: 1.075, // 承重带 1054.5–1106.8 中值
  headAngleDeg: 70.5, // 承重带 70–71
  seatAngleDeg: 73.5, // 承重带 73–74
  chainstay: 0.445, // Strong 直列值（BB → 后轴水平距）
  bbDrop: 0.065, // 承重带 60–70 中值（BB 低于轮心）
  mainTubeDia: 0.03, // 主管径视觉级（28.6–31.8 带中值，Spec §2.1 Inferred）
  // ── 把/鞍/曲柄（Spec §2.3：官方直列值 + 推导带）──
  barWidth: 0.6, // 官方 580–620 带中值（含握位）
  crankLength: 0.17, // 官方 170–175 带下值
  saddleTopY: 0.948, // 鞍面高（推导带 0.91–0.99 内，Inferred 档——座管 0.50 + 座杆 0.175 沿座管角）
  barTopY: 0.908, // 把手高（推导带 0.86–0.94 内，Inferred 档——堆高 0.585 + 把立抬升）
  // ── 构型与姿态（Spec §1/§2.3 + 任务书裁定 5）──
  spokesPerWheel: 10, // 预算内真辐条（8–12 带中值）
  leanDeg: 10, // 停放倾角（Spec §2.3 撑态锚——车体与地面 ≈80°）
} as const;

// ── 派生常量（自 BICYCLE_FRAME 纯函数派生，零额外数值面）──────────────
const B = BICYCLE_FRAME;
const WHEEL_R = B.wheelDiameter / 2; // 轮半径（名义）
const REAR_AXLE = new THREE.Vector3(-B.wheelbase / 2, WHEEL_R, 0); // 后轴（轴距居中）
const FRONT_AXLE = new THREE.Vector3(B.wheelbase / 2, WHEEL_R, 0); // 前轴
const BB = new THREE.Vector3(REAR_AXLE.x + B.chainstay, WHEEL_R - B.bbDrop, 0); // 五通（离地 = 轮半径 − 下沉 = 0.285）
const SEAT_DIR = new THREE.Vector3(-Math.cos(THREE.MathUtils.degToRad(B.seatAngleDeg)), Math.sin(THREE.MathUtils.degToRad(B.seatAngleDeg)), 0); // 座管轴向（BB → 鞍，后倾 73.5°）
const SEAT_CLUSTER = BB.clone().addScaledVector(SEAT_DIR, 0.5); // 座束（座管长 0.50）
const SEATPOST_TOP = BB.clone().addScaledVector(SEAT_DIR, 0.675); // 座杆顶（外露 0.175）
const HEAD_DIR = new THREE.Vector3(Math.cos(THREE.MathUtils.degToRad(B.headAngleDeg)), -Math.sin(THREE.MathUtils.degToRad(B.headAngleDeg)), 0); // 头管轴向（上 → 下，前倾 70.5°）
const HEAD_TOP = new THREE.Vector3(BB.x + 0.4, BB.y + 0.585, 0); // 头管上点（前伸量 0.400 / 堆高 0.585——官方带中值）
const HEAD_BOTTOM = HEAD_TOP.clone().addScaledVector(HEAD_DIR, 0.155); // 头管下点（头管长 0.155）
const STEM_END = HEAD_TOP.clone().add(new THREE.Vector3(0.09 * Math.cos(THREE.MathUtils.degToRad(14)), 0.09 * Math.sin(THREE.MathUtils.degToRad(14)), 0)); // 把立端（把立 0.090 上仰 14°）
const TUBE_R = B.mainTubeDia / 2; // 主管半径
const STAY_R = 0.01; // 叉臂/上叉/下叉半径
const FORK_Z = 0.052; // 前叉臂 z 位（前毂 100mm 内收）
const STAY_Z = 0.058; // 后叉臂 z 位
const RIM_R = 0.3; // 圈心半径（外缘 0.310 贴胎内缘 0.313——圈胎接缝 ≤3mm 读向）
const RIM_TUBE = 0.01; // 圈管径
const TIRE_TUBE = 0.0185; // 胎环面管半径（轴向宽 = 2×0.0185 = 胎宽 0.037 直读承重锚）
const TIRE_RING = WHEEL_R - TIRE_TUBE; // 胎环心半径（0.3315——最外顶点 = 环心 + 管径 = 名义半径 0.35 精确）
const HUB_R = 0.022; // 毂半径
const LEAN = THREE.MathUtils.degToRad(B.leanDeg); // 停放倾角（+Z 脚撑侧）
const CHAINRING_R = 0.088; // 齿盘半径
const COG_R = 0.026; // 飞轮半径
const CHAIN_Z = -0.0485; // 传动面 z（−Z 侧 = 传动侧，+Z = 脚撑侧）

// ── 资产私有几何函数（确定性纯函数，零 rng）────────────────────────────

/** 直管件：单位圆柱缩放至 from→to 后按方向摆放（parasol 同型本地件——vehicleLoft 冻结期不入共享模块，裁量记档⑨） */
function tubeBetween(radius: number, radialSegments: number, from: THREE.Vector3, to: THREE.Vector3): THREE.CylinderGeometry {
  const direction = new THREE.Vector3().subVectors(to, from);
  const length = direction.length();
  const tube = new THREE.CylinderGeometry(radius, radius, length, radialSegments);
  tube.translate(0, length / 2, 0);
  tube.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize()));
  tube.translate(from.x, from.y, from.z);
  return tube;
}

/** 平面板条：中心面 z 处、两端点 (x1,y1)–(x2,y2) 的旋转盒（链条/曲柄臂件） */
function plateBetween(x1: number, y1: number, x2: number, y2: number, h: number, t: number, z: number): THREE.BoxGeometry {
  const dx = x2 - x1, dy = y2 - y1;
  const plate = new THREE.BoxGeometry(Math.hypot(dx, dy), h, t);
  plate.rotateZ(Math.atan2(dy, dx));
  plate.translate((x1 + x2) / 2, (y1 + y2) / 2, z);
  return plate;
}

/** 挡泥板弯板：轮心上方 a0→a1 弧段 U 形条带（loft 环 = −z 缘 → −z 冠 → +z 冠 → +z 缘；缘向轮心回落 depth） */
function fenderGeometry(axle: THREE.Vector3, crownR: number, a0Deg: number, a1Deg: number, stations: number, halfW: number, depth: number): THREE.BufferGeometry {
  const a0 = THREE.MathUtils.degToRad(a0Deg);
  const a1 = THREE.MathUtils.degToRad(a1Deg);
  const rings: THREE.Vector3[][] = [];
  for (let i = 0; i < stations; i++) {
    const a = a0 + ((a1 - a0) * i) / (stations - 1);
    const cos = Math.cos(a), sin = Math.sin(a);
    const rEdge = crownR - depth;
    rings.push([
      new THREE.Vector3(axle.x + rEdge * cos, axle.y + rEdge * sin, -halfW),
      new THREE.Vector3(axle.x + crownR * cos, axle.y + crownR * sin, -halfW),
      new THREE.Vector3(axle.x + crownR * cos, axle.y + crownR * sin, halfW),
      new THREE.Vector3(axle.x + rEdge * cos, axle.y + rEdge * sin, halfW),
    ]);
  }
  return loftGeometry(rings);
}

/** 停放倾角旋转（与 geometry.rotateX(LEAN) 同变换——脚撑在倾后坐标系内构建用） */
function rollPoint(v: THREE.Vector3): THREE.Vector3 {
  const c = Math.cos(LEAN), s = Math.sin(LEAN);
  return new THREE.Vector3(v.x, v.y * c - v.z * s, v.y * s + v.z * c);
}

/** 平移盒件（尺寸 + 中心位） */
function box(sx: number, sy: number, sz: number, x: number, y: number, z: number): THREE.BoxGeometry {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  g.translate(x, y, z);
  return g;
}

export const meta: ProceduralAssetMeta = {
  id: 'asset_bicycle',
  name: '自行车',
  category: 'vehicle',
  tags: ['车辆', '自行车', '城市通勤车', 'bicycle'],
  defaultScale: { x: 1, y: 1, z: 1 },
  defaultRotation: { x: 0, y: 0, z: 0 },
  variants: { scaleJitter: 0, rotationJitter: 180, hueJitter: 3 }, // 朝向随机 + 车漆微漂；scaleJitter 0 显式声明——比例是身份承重面（车长/轮径 ≈2.54、轴距/轮径 ≈1.54 带部），同车型不缩放抖动
  taxonomy: { category: 'vehicle', family: 'bicycle' }, // 非机动车聚簇（T026.4 family 首例值——与 automobile 不同界：无机动车契约消费；与设施件 asset_bike_rack 跨 kind 并存）
  presets: [
    { id: DEFAULT_COLOR_PRESET_ID, label: '炭黑', swatch: '#1e2124' }, // 权重主卡：传统黑经典相 + 消光木炭灰双证据（swatch 与车架默认卡同源 PAINT_PRESETS）
    { id: 'silver', label: '银灰', swatch: '#b4bac0' },
    { id: 'gray', label: '深灰', swatch: '#53585d' },
    { id: 'blue', label: '蓝', swatch: '#3280da' },
    { id: 'green', label: '青绿', swatch: '#35a89d' },
    { id: 'white', label: '白', swatch: '#e8eaec' },
  ],
  // 单槽形态族（无形态变体，变体 = 色卡）——seed/preset 参数化构建路径的声明闸门：
  // resolvePoolKey / ProceduralSourceCache 均以 shapeFamily 为 seed/preset 声明面
  //（无此声明 → 池键无卡段同桶 + build 无参收不到 preset，色卡静默失效——轿车/锥/伞先例）。
  shapeFamily: { size: 1 },
  proceduralProfile: { heightRange: { min: 0.95, max: 0.95 }, widthRange: { min: 1.79, max: 1.79 } }, // 细模包围盒实测（T026.4 探针 S-2 环面开管胎后：h 0.947〔鞍面远侧角〕/ 水平展幅 = 长 1.789〔后挡泥板尾 −0.902 / 前胎缘 +0.8875 = 名义半径顶点——与模块头包围盒账逐位一致，S-2 前 1.785/0.950 为实心胎柱中间值〕——max(X,Z) 口径）
  triangleCount: 2228, // 实测（≤2500 线；六卡同几何）
};

export function build(params?: ProceduralBuildParams): InstanceSource {
  // params.preset = 车架漆色卡 id：未知卡一律默认卡（缺省路径逐位一致——车变轮
  // 不变，只改 0 组车架漆底材 color/metalness/roughness）
  const card = params?.preset ?? DEFAULT_COLOR_PRESET_ID;
  const paint = PAINT_PRESETS[card] ?? PAINT_PRESETS[DEFAULT_COLOR_PRESET_ID];

  const paintParts: THREE.BufferGeometry[] = [];
  const metalParts: THREE.BufferGeometry[] = [];
  const tireParts: THREE.BufferGeometry[] = [];
  const plasticParts: THREE.BufferGeometry[] = [];
  const basketParts: THREE.BufferGeometry[] = [];

  // ── 主三角 + 前叉 + 后叉（0 组·车架漆——直管件桁架）──────────────
  paintParts.push(tubeBetween(TUBE_R, 6, SEAT_CLUSTER, HEAD_TOP)); // 上管（座束 → 头管上点）
  paintParts.push(tubeBetween(TUBE_R, 6, HEAD_BOTTOM, BB)); // 下管（头管下点 → 五通）
  paintParts.push(tubeBetween(TUBE_R, 6, BB, SEAT_CLUSTER)); // 座管（五通 → 座束）
  paintParts.push(tubeBetween(0.017, 6, HEAD_BOTTOM, HEAD_TOP)); // 头管（略粗——转向管读向）
  {
    const shell = new THREE.CylinderGeometry(0.021, 0.021, 0.092, 8); // 五通壳（z 向短粗筒——主三角三管汇接点）
    shell.rotateX(Math.PI / 2);
    shell.translate(BB.x, BB.y, 0);
    paintParts.push(shell);
  }
  for (const side of [1, -1]) {
    paintParts.push(tubeBetween(STAY_R, 6, HEAD_BOTTOM.clone().add(new THREE.Vector3(0, -0.004, side * FORK_Z)), new THREE.Vector3(FRONT_AXLE.x, FRONT_AXLE.y, side * FORK_Z))); // 前叉臂 ×2（刚性直叉 + 偏移量读向）
    paintParts.push(tubeBetween(STAY_R, 6, BB, new THREE.Vector3(REAR_AXLE.x, REAR_AXLE.y, side * STAY_Z))); // 后下叉 ×2（后下叉 0.445 水平距承重锚）
    paintParts.push(tubeBetween(STAY_R, 6, SEAT_CLUSTER, new THREE.Vector3(REAR_AXLE.x, REAR_AXLE.y, side * 0.05))); // 后上叉 ×2（座束 → 后轴）
  }
  {
    const crown = new THREE.CylinderGeometry(0.013, 0.013, FORK_Z * 2 + 0.016, 6);
    crown.rotateX(Math.PI / 2);
    crown.translate(HEAD_BOTTOM.x, HEAD_BOTTOM.y, 0);
    paintParts.push(crown); // 叉冠（跨 z 连接双叉臂上端）
  }

  // ── 把组 + 座杆（1 组·金属件）────────────────────────────────────
  {
    const bar = new THREE.CylinderGeometry(0.014, 0.014, 0.42, 6);
    bar.rotateX(Math.PI / 2);
    bar.translate(STEM_END.x, STEM_END.y, 0);
    metalParts.push(bar); // 把横（平把，31.8 夹持径视觉级）
  }
  metalParts.push(tubeBetween(0.013, 6, HEAD_TOP, STEM_END)); // 把立（0.090 上仰 14°）
  metalParts.push(tubeBetween(0.0105, 6, SEAT_CLUSTER, SEATPOST_TOP)); // 座杆（外露 0.175，27.2 级视觉）

  // ── 传动系（1 组·金属件：曲柄对置 + 脚踏 + 齿盘/飞轮/链条读向）────
  const crankDir = new THREE.Vector3(Math.cos(THREE.MathUtils.degToRad(-35)), Math.sin(THREE.MathUtils.degToRad(-35)), 0); // 近侧曲柄停位：前下 35°
  const nearPedal = BB.clone().addScaledVector(crankDir, B.crankLength); // 近侧脚踏轴
  const farPedal = BB.clone().addScaledVector(crankDir, -B.crankLength); // 远侧脚踏轴（对置）
  metalParts.push(plateBetween(BB.x, BB.y, nearPedal.x, nearPedal.y, 0.034, 0.022, 0.075)); // 近侧曲柄臂
  metalParts.push(plateBetween(BB.x, BB.y, farPedal.x, farPedal.y, 0.034, 0.022, -0.075)); // 远侧曲柄臂
  {
    const ring = new THREE.CylinderGeometry(CHAINRING_R, CHAINRING_R, 0.007, 14);
    ring.rotateX(Math.PI / 2);
    ring.translate(BB.x, BB.y, CHAIN_Z);
    metalParts.push(ring); // 齿盘
    const cog = new THREE.CylinderGeometry(COG_R, COG_R, 0.006, 10);
    cog.rotateX(Math.PI / 2);
    cog.translate(REAR_AXLE.x, REAR_AXLE.y, CHAIN_Z);
    metalParts.push(cog); // 飞轮
  }
  metalParts.push(plateBetween(BB.x, BB.y + CHAINRING_R, REAR_AXLE.x, REAR_AXLE.y + COG_R, 0.012, 0.005, CHAIN_Z)); // 链条上段（切向读向）
  metalParts.push(plateBetween(BB.x, BB.y - CHAINRING_R, REAR_AXLE.x, REAR_AXLE.y - COG_R, 0.012, 0.005, CHAIN_Z)); // 链条下段

  // ── 轮组 ×2（1 组·金属件：圈/辐/毂 + 2 组·胎）────────────────────
  for (const axle of [FRONT_AXLE, REAR_AXLE]) {
    const hubLen = axle === FRONT_AXLE ? B.frontHubWidth : 0.125; // 前毂过锁母 100 / 后毂 125（视觉级）
    const hub = new THREE.CylinderGeometry(HUB_R, HUB_R, hubLen, 6);
    hub.rotateX(Math.PI / 2);
    hub.translate(axle.x, axle.y, 0);
    metalParts.push(hub);
    const rim = new THREE.TorusGeometry(RIM_R, RIM_TUBE, 5, 18); // 圈（XY 面环——外缘贴胎内缘，轮面即 z=0 中面）
    rim.translate(axle.x, axle.y, 0);
    metalParts.push(rim);
    const spokeLen = RIM_R - RIM_TUBE - HUB_R + 0.006; // 毂缘 → 圈内缘（端头微埋）
    for (let k = 0; k < B.spokesPerWheel; k++) {
      const spoke = new THREE.CylinderGeometry(0.0013, 0.0013, spokeLen, 4);
      spoke.translate(0, spokeLen / 2 + HUB_R - 0.003, 0);
      spoke.rotateZ((k / B.spokesPerWheel) * Math.PI * 2 + Math.PI / (2 * B.spokesPerWheel)); // 相位错开辐柱焊缝
      spoke.translate(axle.x, axle.y, 0);
      metalParts.push(spoke); // 径向直辐（裁量记档①）
    }
    // 环面开管胎（裁量记档①修复：Step 4 终审 S-2——实心胎柱包蔽圈/辐）：主环 20 边
    // 顶点恰落 ±X/±Y 十字方位 → 最外顶点 = 环心 + 管径 = 名义半径 0.35 精确触地
    //（零三角内折补偿——026.1 教训规避：环心 = 名义 − 管径即无补偿，方向恒正）；
    // 轮内空腔使圈（0.310 外缘）与 10 辐（→0.290）侧视镂空可见
    const tire = new THREE.TorusGeometry(TIRE_RING, TIRE_TUBE, 6, 20);
    tire.translate(axle.x, axle.y, 0);
    tireParts.push(tire);
  }

  // ── 深色塑件（3 组：鞍座双盒 + 把套 + 脚踏 + 挡泥板 ×2）────────────
  plasticParts.push(box(0.165, 0.016, 0.135, SEATPOST_TOP.x - 0.007, SEATPOST_TOP.y + 0.008, 0)); // 鞍座后段（宽）
  plasticParts.push(box(0.105, 0.012, 0.062, SEATPOST_TOP.x + 0.073, SEATPOST_TOP.y + 0.005, 0)); // 鞍座鼻段（窄）
  for (const side of [1, -1]) {
    const grip = new THREE.CylinderGeometry(0.0165, 0.0165, 0.085, 6);
    grip.rotateX(Math.PI / 2);
    grip.translate(STEM_END.x, STEM_END.y, side * 0.2575); // 把套（外缘 ±0.30 = 把宽 0.60）
    plasticParts.push(grip);
  }
  plasticParts.push(box(0.095, 0.016, 0.088, nearPedal.x, nearPedal.y - 0.004, 0.133)); // 近侧脚踏
  plasticParts.push(box(0.095, 0.016, 0.088, farPedal.x, farPedal.y - 0.004, -0.133)); // 远侧脚踏
  plasticParts.push(fenderGeometry(FRONT_AXLE, 0.368, 20, 150, 8, 0.0235, 0.012)); // 前挡泥板（弧 20°–150°）
  plasticParts.push(fenderGeometry(REAR_AXLE, 0.368, 25, 172, 9, 0.0235, 0.012)); // 后挡泥板（弧 25°–172°——尾部护溅偏后）

  // ── 前车筐（4 组·深灰网栅：框 12 + 底栅 3 + 侧线 4 + 安装板 1）────
  {
    const x0 = 0.335, x1 = 0.585, z = 0.145, y0 = 0.75, y1 = 0.87;
    const t = 0.009;
    for (const y of [y0 + t / 2, y1 - t / 2]) {
      basketParts.push(box(x1 - x0, t, t, (x0 + x1) / 2, y, -z)); // 框：纵边 ×2/层
      basketParts.push(box(x1 - x0, t, t, (x0 + x1) / 2, y, z));
      basketParts.push(box(t, t, z * 2 + t, x0 + t / 2, y, 0)); // 框：横边 ×2/层
      basketParts.push(box(t, t, z * 2 + t, x1 - t / 2, y, 0));
    }
    for (const sx of [x0 + t / 2, x1 - t / 2]) {
      for (const sz of [-z, z]) basketParts.push(box(t, y1 - y0, t, sx, (y0 + y1) / 2, sz)); // 角柱 ×4
    }
    for (const sz of [-0.048, 0.048]) basketParts.push(box(x1 - x0, 0.007, 0.007, (x0 + x1) / 2, y0 + t / 2, sz)); // 底栅纵线 ×2
    basketParts.push(box(0.007, 0.007, z * 2, (x0 + x1) / 2, y0 + t / 2, 0)); // 底栅横线 ×1
    for (const sz of [-z, z]) basketParts.push(box(x1 - x0, 0.007, 0.007, (x0 + x1) / 2, (y0 + y1) / 2, sz)); // 侧线纵 ×2
    for (const sx of [x0 + t / 2, x1 - t / 2]) basketParts.push(box(0.007, 0.007, z * 2, sx, (y0 + y1) / 2, 0)); // 侧线横 ×2
    basketParts.push(box(0.014, 0.14, 0.11, x0 + 0.01, 0.81, 0)); // 安装板（联头管/把立——裁量记档③）
  }

  // ── 停放倾角：全部直立件统一 rotateX(+10°)（+Z 脚撑侧）─────────────
  const upright = [...paintParts, ...metalParts, ...tireParts, ...plasticParts, ...basketParts];
  for (const part of upright) part.rotateX(LEAN);

  // 触地深度 = 近侧胎缘最低点（倾后实测——脚撑端按同深度落位 → 双触地严格收口）
  let contact = Number.POSITIVE_INFINITY;
  for (const tire of tireParts) {
    tire.computeBoundingBox();
    contact = Math.min(contact, tire.boundingBox!.min.y);
  }

  // ── 单边脚撑（1 组·金属件——倾后坐标系内构建：后下叉近侧 → 落地点）──
  {
    const mountUpright = new THREE.Vector3().subVectors(REAR_AXLE, BB).normalize().multiplyScalar(0.115).add(BB); // 后下叉近侧臂上（BB→后轴 0.115 处）
    mountUpright.z = STAY_Z; // 贴近侧下叉臂
    const mount = rollPoint(mountUpright); // 倾后安装位
    const foot = new THREE.Vector3(mount.x - 0.04, contact, 0.165); // 撑脚（触地深度 = 胎缘同深——minY 严格收口）
    metalParts.push(tubeBetween(0.0085, 6, mount, new THREE.Vector3(foot.x, foot.y + 0.006, foot.z))); // L 形撑臂（上段贴装 → 下段外落）
    metalParts.push(box(0.05, 0.008, 0.032, foot.x, contact + 0.004, foot.z)); // 撑脚垫
  }

  // ── 材质分层合并（5 组：组内同材质先合，再 groups 对齐 materialIndex）──
  const groups = [
    mergeGeometries(paintParts, false), // 0 车架组（preset 消费面）
    mergeGeometries(metalParts, false), // 1 金属件组
    mergeGeometries(tireParts, false), // 2 胎组
    mergeGeometries(plasticParts, false), // 3 深色塑件组
    mergeGeometries(basketParts, false), // 4 车筐组
  ];
  // 中间体即弃：dispose 时点内联展开（sedan/suv/shuttle/truck 同型家族纪律）——不用
  // upright 旧快照（拍于脚撑两件 push 前，会漏掉倾后坐标系内构建的撑臂/撑脚垫中间体）
  for (const part of [...paintParts, ...metalParts, ...tireParts, ...plasticParts, ...basketParts]) part.dispose();
  const badGroup = groups.find((g) => g === null);
  if (badGroup !== undefined) throw new Error(`程序化资产 ${meta.id} 组内合并不兼容（Cylinder/Torus/Box/loft 属性集应一致）`);
  const merged = mergeGeometries(groups as THREE.BufferGeometry[], true); // groups 顺序 = 输入顺序（材质对齐 materialIndex）
  for (const g of groups) g!.dispose();
  if (!merged) throw new Error(`程序化资产 ${meta.id} 部件合并不兼容（分组几何属性集应一致）`);
  merged.translate(0, -contact, 0); // minY = 0 严格收口（触地点 = 近侧胎缘 + 脚撑端）

  const paintMaterial = new THREE.MeshStandardMaterial({ color: paint.color, metalness: paint.metalness, roughness: paint.roughness }); // 车架漆色卡面（纯参数化底材：全消光城市漆系两相 uniform 差异）
  const aluMetal = createFacilityPoleMetalMaterial({ color: 0xb6bcc2, metalness: 0.9, roughness: 0.3 }); // 亮面铝件（+拉丝注入，facility 配方复用——中距亮辐栅格读向）
  const tire = createFacilityRubberMoldMaterial({ color: 0x17181a, metalness: 0, roughness: 0.95 }); // 轮胎亚光黑（+模压色斑注入，facility 配方复用）
  const darkPlastic = new THREE.MeshStandardMaterial({ color: 0x1d1f22, metalness: 0, roughness: 0.6 }); // 哑光塑黑（鞍/把套/脚踏/挡泥板同读向）
  const basketMat = new THREE.MeshStandardMaterial({ color: 0x3f4347, metalness: 0.1, roughness: 0.55 }); // 车筐深灰网栅块
  return {
    geometry: merged,
    material: [paintMaterial, aluMetal, tire, darkPlastic, basketMat], // 0 车架漆 / 1 金属件 / 2 胎 / 3 深色塑件 / 4 车筐
  };
}
