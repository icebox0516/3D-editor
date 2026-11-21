import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { GeneratedArtifact, SingleGeometryArtifact } from '../domain/generation';
import { MATERIAL_ROLES } from '../domain/generation';
import type { Region } from '../domain/project';
import { bufferGeometryToData } from '../assets/geometryData';
import { ROAD_CURB_BASE_Y, ROAD_CURB_TOP_Y, ROAD_SURFACE_Y } from './roadNetwork';

/**
 * 广场生成（Task 5，Worker 端纯函数）。
 *
 * 广场＝铺装层＋收边（产品规格 §4.4「铺装层、分格或砖缝、收边、材质和轻微
 * 表面变化」）。四预设（混凝土默认/透水砖/石材/沥青）共享同一构造几何：
 * - 铺装层＝轮廓 ShapeGeometry 顶面，位于 {@link PLAZA_SURFACE_Y}（与道路路面
 *   同高——广场接道路无台阶）；「分格/砖缝」与「轻微表面变化」在材质侧程序化
 *   生成（格线入 shader、UV 按世界坐标——ShapeGeometry 的 UV 即世界米，铺装
 *   分格不进几何，多区域拼接时格线在世界空间连续）；
 * - 收边＝沿轮廓每边的连续路缘石条（role curb），顶面与道路路缘同高。
 *
 * 「铺装分格几何＋材质双承载」＝分格差异由几何层（铺装面片，世界坐标 UV）与
 * 材质层（shader 格线/逐格明度差/细噪波）共同承载：几何确定铺装在哪里、材质
 * 按世界坐标画出分格与表面变化。seed 只进材质噪声（descriptor id 派生，恒定），
 * 构造几何与 seed 无关（同轮廓同预设逐位恒定）。
 */

/**
 * 铺装顶面高度（m）＝道路路面单源（重门评审处置③：「接道路无台阶」语义靠
 * 引用同一常量保证，不做跨文件字面量复制；单测跨断言两侧恒等）。
 */
export const PLAZA_SURFACE_Y = ROAD_SURFACE_Y;
/** 收边路缘石宽（m）。 */
export const PLAZA_CURB_WIDTH = 0.15;
/** 收边底基（m）＝道路路缘底基单源（藏在铺装面之下的连续石基）。 */
export const PLAZA_CURB_BASE_Y = ROAD_CURB_BASE_Y;
/** 收边顶面（m）＝道路路缘顶单源（「路缘同高」语义）。 */
export const PLAZA_CURB_TOP_Y = ROAD_CURB_TOP_Y;

const PLAZA_PRESETS = ['concrete', 'permeable-brick', 'stone', 'asphalt'] as const;
type PlazaPreset = (typeof PLAZA_PRESETS)[number];

function parsePlazaPreset(preset: string): PlazaPreset {
  const value = PLAZA_PRESETS.find((candidate) => candidate === preset);
  if (!value) throw new Error(`未知广场预设：${preset}`);
  return value;
}

/**
 * 铺装顶面：ShapeGeometry（UV＝设计坐标＝世界米）rotateX(-π/2) 后平移到
 * {@link PLAZA_SURFACE_Y}；单材质面类统一补一个全区间组（无组＝零绘制）。
 */
function buildPavingTopGeometry(outline: ReadonlyArray<Region['outline'][number]>): THREE.BufferGeometry {
  const shape = new THREE.Shape(outline.map((point) => new THREE.Vector2(point.x, point.y)));
  const top = new THREE.ShapeGeometry(shape);
  top.rotateX(-Math.PI / 2); // 设计 (x, y) → 世界 (x, 0, -y)，UV 保持 (x, y)
  top.translate(0, PLAZA_SURFACE_Y, 0);
  top.clearGroups();
  top.addGroup(0, top.index!.count, 0);
  return top;
}

/**
 * 收边：沿轮廓每边的连续路缘石长方体（补角＝长度加一个石宽，角部闭合）。
 * 构造同花坛边缘（flowerbed.buildBorderGeometry 同型），y 定位换成道路路缘带。
 */
function buildPlazaCurbGeometry(outline: ReadonlyArray<Region['outline'][number]>): THREE.BufferGeometry {
  const boxes: THREE.BufferGeometry[] = [];
  const height = PLAZA_CURB_TOP_Y - PLAZA_CURB_BASE_Y;
  for (let i = 0; i < outline.length; i += 1) {
    const a = outline[i]!;
    const b = outline[(i + 1) % outline.length]!;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy);
    if (length === 0) continue;
    const box = new THREE.BoxGeometry(length + PLAZA_CURB_WIDTH, height, PLAZA_CURB_WIDTH);
    box.rotateY(Math.atan2(dy, dx));
    box.translate((a.x + b.x) / 2, PLAZA_CURB_BASE_Y + height / 2, -(a.y + b.y) / 2);
    boxes.push(box);
  }
  const merged = mergeGeometries(boxes, false);
  for (const box of boxes) box.dispose();
  if (!merged) throw new Error('广场收边几何合并失败');
  return merged;
}

/**
 * 生成广场 artifact：铺装层（role paving，preset 随行驱动 shader 分格）＋
 * 收边（role curb）。铺装为落面支撑（sceneReconciler 按 role 标记）。
 */
export function buildPlazaRegion(region: Region, preset: string): GeneratedArtifact[] {
  const plazaPreset = parsePlazaPreset(preset);
  const pavingGeometry = buildPavingTopGeometry(region.outline);
  const curbGeometry = buildPlazaCurbGeometry(region.outline);
  const paving: SingleGeometryArtifact = {
    id: `plaza:${region.id}:paving`,
    role: MATERIAL_ROLES.paving,
    geometry: bufferGeometryToData(pavingGeometry),
    preset: plazaPreset,
  };
  const curb: SingleGeometryArtifact = {
    id: `plaza:${region.id}:curb`,
    role: MATERIAL_ROLES.curb,
    geometry: bufferGeometryToData(curbGeometry),
    preset: plazaPreset,
  };
  pavingGeometry.dispose();
  curbGeometry.dispose();
  return [paving, curb];
}
