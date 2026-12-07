/**
 * officeRibbedTower —— 竖纹幕墙塔楼（asset_office_ribbed_tower，新区原创批）。
 *
 * 设计依据：generator_city 体量学 + GLSL 幕墙配方转译（officeGeometryKit /
 * officeMaterials 文件头）；原点 = 底面中心，主体长轴 X。
 *
 * 体量定档（米）：塔身 36×28；25 层 × 4.2 = 105 → 塔身顶 105；冠部竖向
 *      收头圈 3.0（105→108 = 记档总高 108，冠圈即女儿墙职能——不加圈重复）。
 *      机房盒 9×7×2.2 落在冠圈内（顶 107.2 < 108，bbox 契约带 108±2 内）。
 * 翼板定档（任务书面 0.25 宽 × 0.35 深 @ 中距 1.75 满高环绕、大堂段断开；
 * 二轮判读 P1-9① 可读化收口：间距 1.714→1.5、宽 0.25→0.45——street 距离
 * 竖纹周期 ≥2px 明暗差为准，间距/宽度二选一改为两者同调）：
 *      翼板沿 ±Z 主立面 24 条（36/1.5 = 24 精确）、沿 ±X 端面 18 条（内跨
 *      27/1.5 = 18 精确）；翼板从大堂顶 6.0 起到塔身顶 105（净高 99——大堂段
 *      断开读向）；端面翼板内收 0.5 让开转角（避免与主立面端头翼板打架）。
 * 屋顶增补（三轮 B2，high 档）：冷却塔盒 3.6×2.2×2.0 ×2（x=±6，z=+8，底
 *      在屋面板顶 105.25）+ 桅杆 CylinderGeometry(0.08, 0.3, 7, 8)（底在机
 *      盒顶面 107.2，中心 y=110.7——顶 114.2 为 bbox 新锚）。
 * 材质分层表（materialIndex → 部件 → 材质）：
 *      0 幕墙组（塔身盒）—— 幕墙玻璃 shader（unitized 档）
 *      1 金属组（翼板 ×84 + 冠圈 + roof slab + 机房盒 + 百叶带 + 冷却塔 +
 *        桅杆）—— 铝板/金属 solid 伴材（卡值随卡：default 银 / champagne
 *        香槟金；solid shader 以 uRoofMinY=105.25 分区：屋面板顶以上水平面
 *        = 屋面砖格，其余金属）
 * 面数账目（Box=12 tri、Cylinder(8 seg)=32 tri；二轮翼板 84 条 + 三轮屋顶
 *      增补 + 四轮 LOD 连续性收口）：high/mid 均 1160 = 塔身 12 + 翼板
 *      84×12=1008 + 冠圈 48 + slab 12 + 机盒 12 + 百叶 12 + 冷却塔 24 + 桅杆
 *      32（翼板 1008 ≤ mid 预算 2600——四轮起 mid 与 high 同构，本资产是
 *      唯一面数显著超 low 预算的：翼板是辨识度本体，不能丢）；low 84 = 塔身
 *      12 + 冠圈 48 + 机盒 12 + slab 12（不带翼板/百叶/冷却塔/桅杆——翼板
 *      观感由幕墙 shader 画在立面接管：officeMaterials
 *      OFFICE_RIBBED_TOWER_FIN_PAINT 同节距条带，反射式与 solid 金属档同式）。
 *      预算 high ≤8000 / mid ≤2600 / low ≤400 全满足（测试锁）。
 * bbox（四轮起分档）：high/mid y.max = 桅杆顶 114.2；low y.max = 冠圈顶
 *      108（无桅杆）；y.min=0、xz 居中。
 * 确定性：seed 不消费（静态直构记档）；preset 只校验域（几何跨卡恒等）。
 */
import * as THREE from 'three';
import type { ProceduralLevel } from '../types';
import { parseOfficeRibbedTowerPreset } from './officePresets';
import { boxPart, cylinderPart, mergePartsByMaterial, ringParts } from './officeGeometryKit';

/** 塔身 footprint（X × Z）。 */
export const OFFICE_RIBBED_TOWER_FOOTPRINT = { width: 36, depth: 28 } as const;
/** 大堂挑空高（翼板断开段）。 */
export const OFFICE_RIBBED_TOWER_LOBBY_HEIGHT = 6.0;
/** 层数 × 层高 = 105（塔身顶）；冠部收头 3.0 → 记档总高 108（high 档桅杆再 +7）。 */
export const OFFICE_RIBBED_TOWER_SHAFT_TOP = 105;
export const OFFICE_RIBBED_TOWER_CROWN_HEIGHT = 3.0;
export const OFFICE_RIBBED_TOWER_TOTAL_HEIGHT = 108;
/** 翼板截面（沿立面宽 × 出挑深）与名义中距（二轮 P1-9①：1.5/0.45 可读化）。 */
export const OFFICE_RIBBED_TOWER_FIN = { width: 0.45, depth: 0.35, spacing: 1.5 } as const;
/** 机房盒（落冠圈内）。 */
export const OFFICE_RIBBED_TOWER_MACHINE = { width: 9, depth: 7, height: 2.2, offsetZ: -4 } as const;
/** 屋面板顶面（105 + 0.25 = 105.25——solid shader uRoofMinY 分区锚）。 */
export const OFFICE_RIBBED_TOWER_ROOF_TOP = 105.25;
/** 桅杆顶（机盒顶 107.2 + 桅杆 7 = 114.2——bbox 契约锚，测试锁 114.2±0.5）。 */
export const OFFICE_RIBBED_TOWER_MAST_TOP = 114.2;

const FIN_THICKNESS_SLICE = 0.45;
const ROOF_SLAB_INSET = 0.5;
const LOUVER = { width: 9.2, height: 0.8, thickness: 0.06 } as const;
// 三轮 B2 high 档增补件（屋顶冷却塔 / 桅杆）。
const COOLING_TOWER = { width: 3.6, height: 2.2, depth: 2.0, x: 6, z: 8 } as const;
const MAST = { radiusTop: 0.08, radiusBottom: 0.3, height: 7, segments: 8, x: 0, z: -4 } as const;

/** 沿立面长度均布 n 条的位置（中点序列）。 */
function evenPositions(length: number, count: number): number[] {
  const positions: number[] = [];
  for (let index = 0; index < count; index += 1) {
    positions.push(-length / 2 + ((index + 0.5) * length) / count);
  }
  return positions;
}

/**
 * 构建竖纹幕墙塔楼几何（level 切两档形态：low 减配体量组，mid/high 全量同构
 * ——四轮 LOD 连续性收口；preset 只做域校验——几何跨卡恒等）。
 */
export function buildOfficeRibbedTowerGeometry(level: ProceduralLevel, preset?: string): THREE.BufferGeometry {
  parseOfficeRibbedTowerPreset(preset);
  const { width, depth } = OFFICE_RIBBED_TOWER_FOOTPRINT;
  const fin = OFFICE_RIBBED_TOWER_FIN;
  const machine = OFFICE_RIBBED_TOWER_MACHINE;

  // low：塔身盒 + 冠部收头圈 + 机房盒 + roof slab（84 三角形；不带翼板/百叶/
  // 冷却塔/桅杆——翼板观感由幕墙 shader 画在立面接管，见文件头）。
  if (level === 'low') {
    const glass = [boxPart(width, OFFICE_RIBBED_TOWER_SHAFT_TOP, depth, 0, OFFICE_RIBBED_TOWER_SHAFT_TOP / 2, 0)];
    const metal = [
      // 冠部竖向收头圈（即女儿墙职能，105→108 = 记档总高顶面）。
      ...ringParts(width, depth, FIN_THICKNESS_SLICE, OFFICE_RIBBED_TOWER_SHAFT_TOP, OFFICE_RIBBED_TOWER_CROWN_HEIGHT),
      boxPart(machine.width, machine.height, machine.depth, 0, OFFICE_RIBBED_TOWER_SHAFT_TOP + machine.height / 2, machine.offsetZ),
      boxPart(
        width - 2 * ROOF_SLAB_INSET, 0.25, depth - 2 * ROOF_SLAB_INSET,
        0, OFFICE_RIBBED_TOWER_SHAFT_TOP + 0.125, 0,
      ),
    ];
    return mergePartsByMaterial([glass, metal]);
  }

  // mid/high：全量部件（四轮起两档同构——翼板 1008 ≤ mid 预算 2600）。
  const glass = [boxPart(width, OFFICE_RIBBED_TOWER_SHAFT_TOP, depth, 0, OFFICE_RIBBED_TOWER_SHAFT_TOP / 2, 0)];
  const metal: THREE.BufferGeometry[] = [];

  // 翼板（0.45 宽 × 0.35 深 @1.5，大堂段断开——自 6.0 起到塔身顶）。
  const finHeight = OFFICE_RIBBED_TOWER_SHAFT_TOP - OFFICE_RIBBED_TOWER_LOBBY_HEIGHT;
  const finCy = OFFICE_RIBBED_TOWER_LOBBY_HEIGHT + finHeight / 2;
  for (const x of evenPositions(width, Math.round(width / fin.spacing))) {
    metal.push(boxPart(fin.width, finHeight, fin.depth, x, finCy, depth / 2 + fin.depth / 2));
    metal.push(boxPart(fin.width, finHeight, fin.depth, x, finCy, -depth / 2 - fin.depth / 2));
  }
  const innerSpan = depth - 2 * 0.5;
  for (const z of evenPositions(innerSpan, Math.round(innerSpan / fin.spacing))) {
    metal.push(boxPart(fin.depth, finHeight, fin.width, width / 2 + fin.depth / 2, finCy, z));
    metal.push(boxPart(fin.depth, finHeight, fin.width, -width / 2 - fin.depth / 2, finCy, z));
  }

  // 冠部竖向收头圈（即女儿墙职能，105→108 = 记档总高顶面）。
  metal.push(...ringParts(width, depth, FIN_THICKNESS_SLICE, OFFICE_RIBBED_TOWER_SHAFT_TOP, OFFICE_RIBBED_TOWER_CROWN_HEIGHT));

  metal.push(boxPart(machine.width, machine.height, machine.depth, 0, OFFICE_RIBBED_TOWER_SHAFT_TOP + machine.height / 2, machine.offsetZ));

  metal.push(boxPart(
    width - 2 * ROOF_SLAB_INSET, 0.25, depth - 2 * ROOF_SLAB_INSET,
    0, OFFICE_RIBBED_TOWER_SHAFT_TOP + 0.125, 0,
  ));
  metal.push(boxPart(
    LOUVER.width, LOUVER.height, LOUVER.thickness,
    0, OFFICE_RIBBED_TOWER_SHAFT_TOP + machine.height / 2,
    machine.offsetZ + machine.depth / 2 + LOUVER.thickness / 2,
  ));
  // 屋顶冷却塔 ×2（三轮 B2：底在屋面板顶 105.25）。
  metal.push(boxPart(COOLING_TOWER.width, COOLING_TOWER.height, COOLING_TOWER.depth, COOLING_TOWER.x, OFFICE_RIBBED_TOWER_ROOF_TOP + COOLING_TOWER.height / 2, COOLING_TOWER.z));
  metal.push(boxPart(COOLING_TOWER.width, COOLING_TOWER.height, COOLING_TOWER.depth, -COOLING_TOWER.x, OFFICE_RIBBED_TOWER_ROOF_TOP + COOLING_TOWER.height / 2, COOLING_TOWER.z));
  // 桅杆（三轮 B2：底在机盒顶 107.2，中心 y=110.7）。
  metal.push(cylinderPart(MAST.radiusTop, MAST.radiusBottom, MAST.height, MAST.segments, MAST.x, OFFICE_RIBBED_TOWER_SHAFT_TOP + machine.height + MAST.height / 2, MAST.z));

  return mergePartsByMaterial([glass, metal]);
}
