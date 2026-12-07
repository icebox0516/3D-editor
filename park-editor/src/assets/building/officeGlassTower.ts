/**
 * officeGlassTower —— 玻璃幕墙塔楼（asset_office_glass_tower，新区原创批）。
 *
 * 设计依据：generator_city 体量学（体量盒 + shader 立面，officeGeometryKit
 * 文件头）+ 桌面 15_glass_curtain_wall.glsl 幕墙配方转译（officeMaterials
 * 文件头）；原点 = 底面中心（y=0 贴地），主体长轴 X、进深 Z。
 *
 * 体量定档（米；任务书面值 + 工程收口记档）：
 *      塔身 32×30；首层大堂挑空 6.0（通高玻璃——shader 立面 y<6 走大堂
 *      玻璃档：略绿调 + 暖暗底）；其上 22 层 × 4.2 = 92.4 → 塔身顶 98.4；
 *      女儿墙 1.05 + 压顶 0.15 = 1.2 → 压顶面 99.6（「总高 ≈99.6」记档带
 *      99.6±2 的锚面）；屋顶机房盒 10×8×3.0（任务书面 ×4——4.0 高时顶面
 *      102.4 超出记档带上缘 101.6 达 0.8m，按 bbox 契约收口 3.0，记档偏差），
 *      居中偏后 z=-6；roof slab 内缩板盖住塔身顶面（防 shader 玻璃顶面透底）。
 * 细节定档（high 档，三轮 B1 增补）：大堂雨棚 14×0.35×4.5 悬挑于 +Z 主立面
 *      （顶 4.725——三轮 A3b 雨棚改归 1 组金属件，顶面不再走幕墙玻璃读向）；
 *      机房百叶带 10.2×0.9×0.06 贴机盒 +Z 面；入口门框——雨棚下 +Z 主立面
 *      两根立柱 0.35×4.2×0.35（x=±3.2，z=15.175）+ 门头横梁 6.75×0.35×0.35
 *      （y=4.175，z=15.175）；屋顶设备——冷却塔盒 4.2×2.4×2.2 ×2（x=±9，
 *      z=+9）+ 空调机组 2.4×1.6×1.3 ×2（x=±5，z=+11.5，均底在屋面板顶
 *      98.65）；桅杆 CylinderGeometry(0.08, 0.3, 8, 8)（底在机盒顶面 101.4，
 *      中心 y=105.4——顶 109.4 为 bbox 新锚）。
 * 材质分层表（materialIndex → 部件 → 材质，officeMaterials.ts 同文件头）：
 *      0 幕墙组（塔身）—— 幕墙玻璃 shader（unitized 档：板宽 1.5 × 层高
 *        4.2，玻璃可见段 2.7 + 层间带 1.5）
 *      1 solid 组（女儿墙圈 + 压顶圈 + roof slab + 机房盒 + 百叶带 + 雨棚 +
 *        门框 + 屋顶设备 + 桅杆）—— 金属/屋面双分区 solid 伴材（solid shader
 *        以 uRoofMinY=98.65 分区：屋面板顶以上水平面 = 屋面砖格，其余金属）
 * 面数账目（Box=12 tri、Cylinder(8 seg)=32 tri 口径；四轮 LOD 连续性——查看器
 *      按「块到相机距离」切档（阈值 35/80 m）下 low 档占远景绝大多数画面，
 *      编辑器恒取最高实含档；本资产全档 ≤400 三角形、LOD 省不出面数只带来
 *      跳变，故三档同构全部部件）：high/mid/low 均 272 = 塔身 12 + 女儿墙 48
 *      + 压顶 48 + slab 12 + 机盒 12 + 百叶 12 + 雨棚 12 + 门框 36 + 冷却塔
 *      24 + 空调 24 + 桅杆 32（测试锁「三档 position 逐位相同」）。
 * bbox（四轮起三档一致）：y.max = 桅杆顶 109.4（原 mid/low 单盒顶 99.6 的档
 *      差取消）；y.min=0、xz 居中（檐口出挑容差）。
 * 确定性：seed 不消费（静态直构——车辆/人物批「无 rng 消费」同型，注记）；
 *      preset 只校验域（几何跨卡恒等，卡值在材质侧消费）。
 */
import * as THREE from 'three';
import type { ProceduralLevel } from '../types';
import { parseOfficeGlassTowerPreset } from './officePresets';
import { boxPart, cylinderPart, mergePartsByMaterial, ringParts } from './officeGeometryKit';

/** 塔身 footprint（X × Z，米）。 */
export const OFFICE_GLASS_TOWER_FOOTPRINT = { width: 32, depth: 30 } as const;
/** 大堂挑空高（通高玻璃段）。 */
export const OFFICE_GLASS_TOWER_LOBBY_HEIGHT = 6.0;
/** 层高与层数（22 层 × 4.2 = 92.4）。 */
export const OFFICE_GLASS_TOWER_FLOOR_HEIGHT = 4.2;
export const OFFICE_GLASS_TOWER_FLOORS = 22;
/** 塔身顶（6 + 92.4 = 98.4）与压顶面（99.6 = 记档主体顶，high 档桅杆再 +8）。 */
export const OFFICE_GLASS_TOWER_SHAFT_TOP = 98.4;
export const OFFICE_GLASS_TOWER_TOTAL_HEIGHT = 99.6;
/** 机房盒 footprint/高与「居中偏后」位（-Z 向）。 */
export const OFFICE_GLASS_TOWER_MACHINE = { width: 10, depth: 8, height: 3.0, offsetZ: -6 } as const;
/** 屋面板顶面（slab 顶 98.4 + 0.25 = 98.65——solid shader uRoofMinY 分区锚）。 */
export const OFFICE_GLASS_TOWER_ROOF_TOP = 98.65;
/** 桅杆顶（机盒顶 101.4 + 桅杆 8 = 109.4——bbox 契约锚，测试锁 109.4±0.5）。 */
export const OFFICE_GLASS_TOWER_MAST_TOP = 109.4;

const PARAPET_THICKNESS = 0.25;
const PARAPET_HEIGHT = 1.05;
const COPING_HEIGHT = 0.15;
const COPING_OVERHANG = 0.08;
const ROOF_SLAB_INSET = 0.7;
const CANOPY = { width: 14, thickness: 0.35, depth: 4.5, top: 4.725 } as const;
const LOUVER = { width: 10.2, height: 0.9, thickness: 0.06 } as const;
// 三轮 B1 high 档增补件（门框 / 屋顶设备 / 桅杆）。
const DOOR_COLUMN = { width: 0.35, height: 4.2, depth: 0.35, x: 3.2, y: 2.1, z: 15.175 } as const;
const DOOR_BEAM = { width: 6.75, height: 0.35, depth: 0.35, y: 4.175, z: 15.175 } as const;
const COOLING_TOWER = { width: 4.2, height: 2.4, depth: 2.2, x: 9, z: 9 } as const;
const AC_UNIT = { width: 2.4, height: 1.6, depth: 1.3, x: 5, z: 11.5 } as const;
const MAST = { radiusTop: 0.08, radiusBottom: 0.3, height: 8, segments: 8, x: 0, z: -6 } as const;

/**
 * 构建玻璃幕墙塔楼几何（四轮 LOD 连续性：三档同构全部部件——level 参数保留
 * 签名但不影响几何，注册表按档调用面不变；preset 只做域校验——几何跨卡恒等）。
 */
export function buildOfficeGlassTowerGeometry(_level: ProceduralLevel, preset?: string): THREE.BufferGeometry {
  parseOfficeGlassTowerPreset(preset);
  const { width, depth } = OFFICE_GLASS_TOWER_FOOTPRINT;

  // 塔身（大堂段含在塔身盒内，通高玻璃由 shader 立面 y<6 档承担）。
  const glass = [boxPart(width, OFFICE_GLASS_TOWER_SHAFT_TOP, depth, 0, OFFICE_GLASS_TOWER_SHAFT_TOP / 2, 0)];

  const solid = ringParts(width, depth, PARAPET_THICKNESS, OFFICE_GLASS_TOWER_SHAFT_TOP, PARAPET_HEIGHT);
  const machine = OFFICE_GLASS_TOWER_MACHINE;
  solid.push(boxPart(machine.width, machine.height, machine.depth, 0, OFFICE_GLASS_TOWER_SHAFT_TOP + machine.height / 2, machine.offsetZ));

  // 压顶盖帽（出挑 0.08，顶面收在 99.6 记档总高）。
  solid.push(...ringParts(width, depth, PARAPET_THICKNESS, OFFICE_GLASS_TOWER_SHAFT_TOP + PARAPET_HEIGHT, COPING_HEIGHT, COPING_OVERHANG));
  // roof slab（内缩板盖住塔身顶面，防玻璃顶面透底；顶面 98.65 = uRoofMinY）。
  solid.push(boxPart(
    width - 2 * ROOF_SLAB_INSET, 0.25, depth - 2 * ROOF_SLAB_INSET,
    0, OFFICE_GLASS_TOWER_SHAFT_TOP + 0.125, 0,
  ));
  // 大堂雨棚（三轮 A3b：归 1 组金属件——不再走幕墙玻璃读向）。
  solid.push(boxPart(CANOPY.width, CANOPY.thickness, CANOPY.depth, 0, CANOPY.top - CANOPY.thickness / 2, depth / 2 + CANOPY.depth / 2 - 0.25));
  // 机房百叶带（贴机盒 +Z 面）。
  solid.push(boxPart(
    LOUVER.width, LOUVER.height, LOUVER.thickness,
    0, OFFICE_GLASS_TOWER_SHAFT_TOP + machine.height / 2,
    machine.offsetZ + machine.depth / 2 + LOUVER.thickness / 2,
  ));
  // 入口门框（三轮 B1：雨棚下 +Z 主立面——两立柱 + 门头横梁）。
  solid.push(boxPart(DOOR_COLUMN.width, DOOR_COLUMN.height, DOOR_COLUMN.depth, DOOR_COLUMN.x, DOOR_COLUMN.y, DOOR_COLUMN.z));
  solid.push(boxPart(DOOR_COLUMN.width, DOOR_COLUMN.height, DOOR_COLUMN.depth, -DOOR_COLUMN.x, DOOR_COLUMN.y, DOOR_COLUMN.z));
  solid.push(boxPart(DOOR_BEAM.width, DOOR_BEAM.height, DOOR_BEAM.depth, 0, DOOR_BEAM.y, DOOR_BEAM.z));
  // 屋顶设备（三轮 B1：冷却塔 ×2 + 空调机组 ×2，底在屋面板顶 98.65）。
  solid.push(boxPart(COOLING_TOWER.width, COOLING_TOWER.height, COOLING_TOWER.depth, COOLING_TOWER.x, OFFICE_GLASS_TOWER_ROOF_TOP + COOLING_TOWER.height / 2, COOLING_TOWER.z));
  solid.push(boxPart(COOLING_TOWER.width, COOLING_TOWER.height, COOLING_TOWER.depth, -COOLING_TOWER.x, OFFICE_GLASS_TOWER_ROOF_TOP + COOLING_TOWER.height / 2, COOLING_TOWER.z));
  solid.push(boxPart(AC_UNIT.width, AC_UNIT.height, AC_UNIT.depth, AC_UNIT.x, OFFICE_GLASS_TOWER_ROOF_TOP + AC_UNIT.height / 2, AC_UNIT.z));
  solid.push(boxPart(AC_UNIT.width, AC_UNIT.height, AC_UNIT.depth, -AC_UNIT.x, OFFICE_GLASS_TOWER_ROOF_TOP + AC_UNIT.height / 2, AC_UNIT.z));
  // 桅杆（三轮 B1：底在机盒顶 101.4，中心 y=105.4——Cylinder 经 cylinderPart
  // toNonIndexed 后并入 solid 组）。
  solid.push(cylinderPart(MAST.radiusTop, MAST.radiusBottom, MAST.height, MAST.segments, MAST.x, OFFICE_GLASS_TOWER_SHAFT_TOP + machine.height + MAST.height / 2, MAST.z));

  return mergePartsByMaterial([glass, solid]);
}
