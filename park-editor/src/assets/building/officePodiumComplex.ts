/**
 * officePodiumComplex —— 裙楼综合体（asset_office_podium_complex，新区原创批）。
 *
 * 设计依据：generator_city 体量学 + GLSL 幕墙配方转译（officeGeometryKit /
 * officeMaterials 文件头）；原点 = 底面中心（y=0 贴地，裙楼底面）。
 *
 * 体量定档（米）：裙楼 46×34×20（4 层 × 5.0，石墙 + 玻璃带读向——shader
 *      podium 档承担，几何零表达）；塔楼 26×26 至 83m（15 层 × 4.2 = 63 =
 *      83-20 裙楼顶起算，记档总高 83）；退台一次（任务书面「60m 处」与
 *      「上段 8 层」与 15×4.2 三者算术不可同真——8×4.2=33.6 使顶面 93.6 超
 *      记档带 83±2 达 8.6m；按「15 层 × 4.2 至 83m」收口：下段 10 层 26×26
 *      （20→62，退台位 62 ≈ 记档 60，偏差 2m）、上段 5 层 24×24（62→83 顶
 *      面精确落记档值），记档偏差）；屋顶机房 ×2（塔顶 6×5×1.6 顶 84.6 带
 *      内收口、裙楼顶 10×7×3.0——任务书面未给尺寸，工程定档记档）。
 * 收边定档：退台圈（62→62.9 贴 26×26 屋沿，退台收边读向）+ 塔顶女儿墙圈
 *      （83→83.9）+ 裙楼女儿墙圈（20→20.9）+ 裙楼屋面板；上段塔身转角收边
 *      因与下段共材质（uHalfA 取下段 13）而无 trim 像素（上段半宽 12 < 13
 *      ——trim 只画在 |u|>12.55 的不存在区域，无错位伪影，记档）。
 * 屋顶/入口增补（三轮 B4，high 档）：裙楼屋面设备 3.5×2.5×1.8 ×2（x=−14 /
 *      +15，z=+10）+ 2.4×1.8×1.4 ×1（x=−15，z=−10，均底在裙楼屋面板顶
 *      20.25）；入口门框——雨棚下 +Z 面立柱 0.3×4.3×0.3 ×2（x=±3.4，
 *      z=17.15）+ 横梁 7.1×0.3×0.3（y=4.45，z=17.15）。入口雨棚改归 solid
 *      金属组（三轮 A3b）。
 * 碰撞记档（五轮复核，既定不修）：裙楼顶机房盒 10×7×3.0（x=10,z=8）的 x 向
 *      5..15 有 8/10 在塔下段轮廓（|x|≤13）内、仅 +X 侧露出 2 m；裙楼屋面设备
 *      x=15,z=10 的盒（x 13.25..16.75）与该露出段相交；x=−14,z=10 的盒
 *      （x −15.75..−12.25）切进塔墙 0.75 m——均为既定摆位（屋顶设备拥挤的
 *      自然读向），不改几何。
 * 材质分层表（materialIndex → 部件 → 材质）：
 *      0 塔身组（下段 + 上段盒）—— 幕墙玻璃 shader（unitized 档）
 *      1 裙楼组（裙楼盒）—— 石材/玻璃带 shader（podium 档：5.0 层周期，
 *        玻璃带 [2.2,4.2)，余为石材层间带）
 *      2 solid 组（三道女儿墙圈 + 退台圈 + 退台板 + 裙楼屋面板 + 机房 ×2 +
 *        雨棚 + 门框 + 裙楼屋面设备 ×3）—— 深色金属 solid 伴材（solid shader
 *        以 uRoofMinY=20.25 分区：裙楼屋面板顶以上水平面 = 屋面砖格，其余
 *        金属——塔楼各层水平面照金属档读向）
 * 面数账目（Box=12 tri；四轮 LOD 连续性——查看器按距离切档下 low 档占远景
 *      多数画面，本资产全档 ≤400 三角形、LOD 省不出面数只带来跳变，三档同构
 *      全部部件）：high/mid/low 均 312 = 塔身 24 + 裙楼 12 + solid 276（三圈
 *      144 + 退台板 12 + 裙楼屋面板 12 + 机盒 24 + 雨棚 12 + 门框 36 + 屋面
 *      设备 36）（测试锁「三档 position 逐位相同」）。
 * bbox（四轮起三档一致）：y.max = 塔顶机盒顶 84.6（原 low 两盒顶 83 的档差
 *      取消）；y.min=0、xz 居中（檐口出挑容差）。
 * 确定性：seed 不消费（静态直构记档）；preset 只校验域（几何跨卡恒等）。
 */
import * as THREE from 'three';
import type { ProceduralLevel } from '../types';
import { parseOfficePodiumComplexPreset } from './officePresets';
import { boxPart, mergePartsByMaterial, ringParts } from './officeGeometryKit';

/** 裙楼 footprint/高（46×34×20，4 层 × 5.0）。 */
export const OFFICE_PODIUM_PODIUM = { width: 46, depth: 34, height: 20 } as const;
/** 塔楼下段/上段 footprint 与分段高度（20→62→83，记档总高 83）。 */
export const OFFICE_PODIUM_TOWER_LOWER = { width: 26, depth: 26, bottom: 20, top: 62 } as const;
export const OFFICE_PODIUM_TOWER_UPPER = { width: 24, depth: 24, bottom: 62, top: 83 } as const;
export const OFFICE_PODIUM_TOTAL_HEIGHT = 83;
/** 机房盒 ×2（塔顶 / 裙楼顶——裙楼顶盒 80% 在塔身轮廓内、仅 +X 侧露出 2 m，既定见文件头碰撞记档）。 */
export const OFFICE_PODIUM_MACHINES = [
  { width: 6, depth: 5, height: 1.6, x: 4, z: -4 },
  { width: 10, depth: 7, height: 3.0, x: 10, z: 8 },
] as const;

const PARAPET_THICKNESS = 0.22;
const PARAPET_HEIGHT = 0.9;
const ROOF_SLAB_INSET = 0.5;
const CANOPY = { width: 16, thickness: 0.4, depth: 4.0, top: 4.6 } as const;
// 三轮 B4 high 档增补件（裙楼屋面设备 / 门框——solid 件）。
const DOOR_COLUMN = { width: 0.3, height: 4.3, depth: 0.3, x: 3.4, y: 2.15, z: 17.15 } as const;
const DOOR_BEAM = { width: 7.1, height: 0.3, depth: 0.3, y: 4.45, z: 17.15 } as const;
/** 裙楼屋面设备（底在屋面板顶 20.25 = podium.height + slab 0.25；x=15,z=10 的盒与机房盒露出段相交、x=−14,z=10 的盒切进塔墙 0.75 m——既定，见文件头碰撞记档）。 */
const PODIUM_ROOF_UNITS = [
  { width: 3.5, height: 2.5, depth: 1.8, x: -14, z: 10 },
  { width: 3.5, height: 2.5, depth: 1.8, x: 15, z: 10 },
  { width: 2.4, height: 1.8, depth: 1.4, x: -15, z: -10 },
] as const;
/** 裙楼屋面板顶面（20.25，solid 的 uRoofMinY 分区锚——构建器与单测共用单源）。 */
export const OFFICE_PODIUM_ROOF_TOP = OFFICE_PODIUM_PODIUM.height + 0.25;

/**
 * 构建裙楼综合体几何（四轮 LOD 连续性：三档同构全部部件——level 参数保留
 * 签名但不影响几何；preset 只做域校验——几何跨卡恒等）。
 * 组序 = [塔身玻璃, 裙楼, solid]（三档同序）。
 */
export function buildOfficePodiumComplexGeometry(_level: ProceduralLevel, preset?: string): THREE.BufferGeometry {
  parseOfficePodiumComplexPreset(preset);
  const podium = OFFICE_PODIUM_PODIUM;
  const lower = OFFICE_PODIUM_TOWER_LOWER;
  const upper = OFFICE_PODIUM_TOWER_UPPER;

  const tower = [
    boxPart(lower.width, lower.top - lower.bottom, lower.depth, 0, (lower.top + lower.bottom) / 2, 0),
    boxPart(upper.width, upper.top - upper.bottom, upper.depth, 0, (upper.top + upper.bottom) / 2, 0),
  ];
  const podiumParts = [boxPart(podium.width, podium.height, podium.depth, 0, podium.height / 2, 0)];
  const solid = ringParts(lower.width, lower.depth, PARAPET_THICKNESS, upper.bottom, PARAPET_HEIGHT);

  // 裙楼女儿墙圈 + 裙楼屋面板 + 塔顶女儿墙圈。
  solid.push(...ringParts(podium.width, podium.depth, PARAPET_THICKNESS, podium.height, PARAPET_HEIGHT));
  // 裙楼屋面板（顶面 20.25 = uRoofMinY 分区锚）。
  solid.push(boxPart(
    podium.width - 2 * ROOF_SLAB_INSET, 0.25, podium.depth - 2 * ROOF_SLAB_INSET,
    0, podium.height + 0.125, 0,
  ));
  solid.push(...ringParts(upper.width, upper.depth, PARAPET_THICKNESS, upper.top, PARAPET_HEIGHT));
  // 退台板（下段屋面沿上段塔脚外露环带）。
  solid.push(boxPart(
    lower.width - 0.6, 0.25, lower.depth - 0.6,
    0, upper.bottom + 0.125, 0,
  ));
  // 裙楼入口雨棚（三轮 A3b：归 2 组金属件——不再走 podium shader 玻璃读向）。
  solid.push(boxPart(CANOPY.width, CANOPY.thickness, CANOPY.depth, 0, CANOPY.top - CANOPY.thickness / 2, podium.depth / 2 + CANOPY.depth / 2 - 0.25));
  // 入口门框（三轮 B4：雨棚下 +Z 面——两立柱 + 横梁）。
  solid.push(boxPart(DOOR_COLUMN.width, DOOR_COLUMN.height, DOOR_COLUMN.depth, DOOR_COLUMN.x, DOOR_COLUMN.y, DOOR_COLUMN.z));
  solid.push(boxPart(DOOR_COLUMN.width, DOOR_COLUMN.height, DOOR_COLUMN.depth, -DOOR_COLUMN.x, DOOR_COLUMN.y, DOOR_COLUMN.z));
  solid.push(boxPart(DOOR_BEAM.width, DOOR_BEAM.height, DOOR_BEAM.depth, 0, DOOR_BEAM.y, DOOR_BEAM.z));
  // 裙楼屋面设备 ×3（三轮 B4：底在裙楼屋面板顶 20.25）。
  for (const unit of PODIUM_ROOF_UNITS) {
    solid.push(boxPart(
      unit.width, unit.height, unit.depth,
      unit.x, OFFICE_PODIUM_ROOF_TOP + unit.height / 2, unit.z,
    ));
  }

  for (const machine of OFFICE_PODIUM_MACHINES) {
    solid.push(boxPart(
      machine.width, machine.height, machine.depth,
      machine.x, (machine.z >= 0 ? podium.height : upper.top) + machine.height / 2, machine.z,
    ));
  }

  return mergePartsByMaterial([tower, podiumParts, solid]);
}
