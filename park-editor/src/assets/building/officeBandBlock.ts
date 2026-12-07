/**
 * officeBandBlock —— 横带窗板楼（asset_office_band_block，新区原创批）。
 *
 * 设计依据：generator_city 体量学 + GLSL 幕墙配方转译（officeGeometryKit /
 * officeMaterials 文件头）；原点 = 底面中心，板楼长轴 X（横带读向）。
 *
 * 体量定档（米）：板身 54×15；首层 4.5 + 10 层 × 4.05 = 45.0 → 板身顶 45.0
 *      （记档总高 45）；女儿墙 0.75 + 压顶 0.15 → 压顶面 45.9；机房盒 ×2
 *      8×4×3.2 / 5×3×3.2（二轮判读 P1-9③ 自 1.4 提到 3.2——屋面设备高度
 *      档；顶 48.2 出记档结构带，bbox 断言带同步放宽至 [43,48.6] 记档）。
 * 立面横带（shader 承担，几何零表达）：每层窗台 0.9 + 玻璃带 2.1，带间为
 *      铝板层间带（4.05 层周期内 [0,0.9) 窗台 / [0.9,3.0) 玻璃 / [3.0,4.05)
 *      铝板）；带内竖分格 1.2——全部在 officeMaterials 的 band 档 uniforms。
 * 屋顶/入口增补（三轮 B3，high 档）：屋顶空调机组 3.0×2.0×1.5 ×3（x=−4 /
 *      3 / 9，z=+3.5，底在屋面板顶 45.25）；入口门框——雨棚下 +Z 面立柱
 *      0.3×3.9×0.3 ×2（x=±2.6，z=7.65）+ 横梁 5.5×0.3×0.3（y=4.05，
 *      z=7.65）。首层雨棚改归 solid 金属组（三轮 A3b）。
 * 材质分层表（materialIndex → 部件 → 材质）：
 *      0 板身组（板身盒）—— 横带窗 shader（与单元式同一工厂 band 档 uniforms）
 *      1 solid 组（女儿墙圈 + 压顶圈 + roof slab + 机房盒 ×2 + 百叶带 ×2 +
 *        雨棚 + 门框 + 屋顶空调 ×3）—— 铝板 solid 伴材（solid shader 以
 *        uRoofMinY=45.25 分区：屋面板顶以上水平面 = 屋面砖格，其余金属）
 * 面数账目（Box=12 tri；四轮 LOD 连续性——查看器按距离切档下 low 档占远景
 *      多数画面，本资产全档 ≤400 三角形、LOD 省不出面数只带来跳变，三档同构
 *      全部部件）：high/mid/low 均 252 = 板身 12 + 女儿墙 48 + 机盒 24 + 压顶
 *      48 + slab 12 + 雨棚 12 + 门框 36 + 屋顶空调 36 + 百叶 24（测试锁「三档
 *      position 逐位相同」）。
 * bbox（四轮起三档一致）：y.max = 机盒顶 48.2（原 mid/low 单盒顶 45.0 的档差
 *      取消）；y.min=0、xz 居中（檐口出挑容差）。
 * 确定性：seed 不消费（静态直构记档）；preset 只校验域（几何跨卡恒等）。
 */
import * as THREE from 'three';
import type { ProceduralLevel } from '../types';
import { parseOfficeBandBlockPreset } from './officePresets';
import { boxPart, mergePartsByMaterial, ringParts } from './officeGeometryKit';

/** 板楼 footprint（X × Z）。 */
export const OFFICE_BAND_BLOCK_FOOTPRINT = { width: 54, depth: 15 } as const;
/** 首层 4.5 + 10 层 × 4.05 → 板身顶 45.0（记档总高）。 */
export const OFFICE_BAND_BLOCK_SHAFT_TOP = 45.0;
export const OFFICE_BAND_BLOCK_TOTAL_HEIGHT = 45.0;
/** 屋面板顶面（45.25 = SHAFT_TOP + slab 0.25，solid 的 uRoofMinY 分区锚——构建器与单测共用单源）。 */
export const OFFICE_BAND_BLOCK_ROOF_TOP = OFFICE_BAND_BLOCK_SHAFT_TOP + 0.25;
/** 首层（雨棚高度参考位）。 */
export const OFFICE_BAND_BLOCK_LOBBY_HEIGHT = 4.5;
/** 机房盒 ×2（屋面设备，二轮 P1-9③ 高 3.2；顶 48.2 记档）。 */
export const OFFICE_BAND_BLOCK_MACHINES = [
  { width: 8, depth: 4, height: 3.2, x: 14, z: -3 },
  { width: 5, depth: 3, height: 3.2, x: -12, z: -3.5 },
] as const;

const PARAPET_THICKNESS = 0.22;
const PARAPET_HEIGHT = 0.75;
const COPING_HEIGHT = 0.15;
const COPING_OVERHANG = 0.06;
const ROOF_SLAB_INSET = 0.5;
const CANOPY = { width: 10, thickness: 0.3, depth: 3.0, top: 4.4 } as const;
const LOUVER = { height: 0.9, thickness: 0.05 } as const;
// 三轮 B3 high 档增补件（门框 / 屋顶空调机组——solid 件）。
const DOOR_COLUMN = { width: 0.3, height: 3.9, depth: 0.3, x: 2.6, y: 1.95, z: 7.65 } as const;
const DOOR_BEAM = { width: 5.5, height: 0.3, depth: 0.3, y: 4.05, z: 7.65 } as const;
/** 屋顶空调机组（底在屋面板顶 45.25 = SHAFT_TOP + slab 0.25）。 */
const ROOF_AC_UNITS = { width: 3.0, height: 2.0, depth: 1.5, xs: [-4, 3, 9], z: 3.5 } as const;

/**
 * 构建横带窗板楼几何（四轮 LOD 连续性：三档同构全部部件——level 参数保留
 * 签名但不影响几何；preset 只做域校验——几何跨卡恒等）。
 */
export function buildOfficeBandBlockGeometry(_level: ProceduralLevel, preset?: string): THREE.BufferGeometry {
  parseOfficeBandBlockPreset(preset);
  const { width, depth } = OFFICE_BAND_BLOCK_FOOTPRINT;

  const glass = [boxPart(width, OFFICE_BAND_BLOCK_SHAFT_TOP, depth, 0, OFFICE_BAND_BLOCK_SHAFT_TOP / 2, 0)];
  const solid = ringParts(width, depth, PARAPET_THICKNESS, OFFICE_BAND_BLOCK_SHAFT_TOP, PARAPET_HEIGHT);

  for (const machine of OFFICE_BAND_BLOCK_MACHINES) {
    solid.push(boxPart(
      machine.width, machine.height, machine.depth,
      machine.x, OFFICE_BAND_BLOCK_SHAFT_TOP + machine.height / 2, machine.z,
    ));
  }

  solid.push(...ringParts(width, depth, PARAPET_THICKNESS, OFFICE_BAND_BLOCK_SHAFT_TOP + PARAPET_HEIGHT, COPING_HEIGHT, COPING_OVERHANG));
  // roof slab（顶面 = OFFICE_BAND_BLOCK_ROOF_TOP 45.25，uRoofMinY 分区锚）。
  solid.push(boxPart(
    width - 2 * ROOF_SLAB_INSET, 0.25, depth - 2 * ROOF_SLAB_INSET,
    0, OFFICE_BAND_BLOCK_ROOF_TOP - 0.125, 0,
  ));
  // 首层雨棚（三轮 A3b：归 1 组金属件——不再走幕墙玻璃读向）。
  solid.push(boxPart(CANOPY.width, CANOPY.thickness, CANOPY.depth, 0, CANOPY.top - CANOPY.thickness / 2, depth / 2 + CANOPY.depth / 2 - 0.25));
  // 入口门框（三轮 B3：雨棚下 +Z 面——两立柱 + 横梁）。
  solid.push(boxPart(DOOR_COLUMN.width, DOOR_COLUMN.height, DOOR_COLUMN.depth, DOOR_COLUMN.x, DOOR_COLUMN.y, DOOR_COLUMN.z));
  solid.push(boxPart(DOOR_COLUMN.width, DOOR_COLUMN.height, DOOR_COLUMN.depth, -DOOR_COLUMN.x, DOOR_COLUMN.y, DOOR_COLUMN.z));
  solid.push(boxPart(DOOR_BEAM.width, DOOR_BEAM.height, DOOR_BEAM.depth, 0, DOOR_BEAM.y, DOOR_BEAM.z));
  // 屋顶空调机组 ×3（三轮 B3：底在屋面板顶 45.25）。
  for (const x of ROOF_AC_UNITS.xs) {
    solid.push(boxPart(
      ROOF_AC_UNITS.width, ROOF_AC_UNITS.height, ROOF_AC_UNITS.depth,
      x, OFFICE_BAND_BLOCK_ROOF_TOP + ROOF_AC_UNITS.height / 2, ROOF_AC_UNITS.z,
    ));
  }
  for (const machine of OFFICE_BAND_BLOCK_MACHINES) {
    solid.push(boxPart(
      machine.width + 0.2, LOUVER.height, LOUVER.thickness,
      machine.x, OFFICE_BAND_BLOCK_SHAFT_TOP + machine.height / 2,
      machine.z + machine.depth / 2 + LOUVER.thickness / 2,
    ));
  }

  return mergePartsByMaterial([glass, solid]);
}
