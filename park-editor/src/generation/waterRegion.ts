import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as ClipperLib from 'clipper-lib';
import type { GeneratedArtifact, SingleGeometryArtifact } from '../domain/generation';
import { MATERIAL_ROLES } from '../domain/generation';
import type { Region, Vec2 } from '../domain/project';
import { bufferGeometryToData } from '../assets/geometryData';
import { CLIPPER_SCALE } from './roadNetwork';

/**
 * 水面生成（Task 4，Worker 端纯函数）。
 *
 * 浅水盆体＝壁面＋底：整体下沉 {@link depthOf}（params.depth，缺省 0.35m），
 * 水面在地面下 {@link WATER_RIM_DROP} 处的半透明水平面（材质 role water，
 * 波纹/透明在 materialRegistry 程序化生成）。两预设（§4.4）：
 * - `natural-shoreline` 自然驳岸：轮廓内 {@link NATURAL_SHORE_BAND} 0.4m 宽
 *   渐变坡带（地面 0 平滑收到盆底 -depth），盆底＝内缩轮廓；水面＝坡面在
 *   水位线处的等高线（band×RIM_DROP/depth 等比内缩，Clipper 偏移）。
 * - `hard-shoreline` 硬质驳岸：轮廓处直壁收到盆底，水面与轮廓同大。
 *
 * 内缩用 Clipper 整数偏移（与 roadNetwork 同一 SCALE 纪律）；区域过小内缩
 * 塌缩时确定性降级为直壁构造（不产半截坡带）。
 */

/** 水面低于地面的固定水位落差（m）。 */
export const WATER_RIM_DROP = 0.05;
/** 下沉深度带（m）与缺省值。 */
export const WATER_DEPTH_DEFAULT = 0.35;
export const WATER_DEPTH_MIN = 0.1;
export const WATER_DEPTH_MAX = 1.0;
/** 自然驳岸渐变带宽度（m）。 */
export const NATURAL_SHORE_BAND = 0.4;

const WATER_PRESETS = ['natural-shoreline', 'hard-shoreline'] as const;
type WaterPreset = (typeof WATER_PRESETS)[number];

function parseWaterPreset(preset: string): WaterPreset {
  const value = WATER_PRESETS.find((candidate) => candidate === preset);
  if (!value) throw new Error(`未知水面预设：${preset}`);
  return value;
}

/** 下沉深度：params 显式值优先，夹取 [0.1, 1.0]。 */
export function depthOf(region: Region): number {
  const requested = region.params.depth ?? WATER_DEPTH_DEFAULT;
  return Math.min(WATER_DEPTH_MAX, Math.max(WATER_DEPTH_MIN, requested));
}

function signedArea(points: ReadonlyArray<Vec2>): number {
  let sum = 0;
  for (let i = 0; i < points.length; i += 1) {
    const a = points[i]!;
    const b = points[(i + 1) % points.length]!;
    sum += a.x * b.y - b.x * a.y;
  }
  return sum / 2;
}

/** 统一按 CCW 消费（壁面绕序与 Clipper 内缩方向都按 CCW 推导）。 */
function normalizedOutline(outline: ReadonlyArray<Vec2>): Vec2[] {
  return signedArea(outline) >= 0 ? [...outline] : [...outline].reverse();
}

/** 点到多边形边界最短距离（设计坐标）。 */
function distanceToOutline(point: Vec2, outline: ReadonlyArray<Vec2>): number {
  let best = Infinity;
  for (let i = 0; i < outline.length; i += 1) {
    const a = outline[i]!;
    const b = outline[(i + 1) % outline.length]!;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lengthSquared = dx * dx + dy * dy;
    if (lengthSquared === 0) continue;
    const t = Math.min(1, Math.max(0, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
    best = Math.min(best, Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy)));
  }
  return best;
}

/**
 * 轮廓内缩（Clipper 整数偏移，jtRound 圆角）：取结果中面积最大的一环；
 * 塌缩（空结果/退化）返回 null，由调用方确定性降级。
 */
function insetPolygon(outline: ReadonlyArray<Vec2>, distance: number): Vec2[] | null {
  const path = outline.map((point) => ({
    X: Math.round(point.x * CLIPPER_SCALE),
    Y: Math.round(point.y * CLIPPER_SCALE),
  }));
  const offset = new ClipperLib.ClipperOffset(2, 0.05 * CLIPPER_SCALE);
  offset.AddPath(path, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etClosedPolygon);
  const solution: ClipperLib.Paths = [];
  offset.Execute(solution, -distance * CLIPPER_SCALE);
  let best: Vec2[] | null = null;
  let bestArea = 0;
  for (const contour of solution) {
    const points = contour.map((point) => ({ x: point.X / CLIPPER_SCALE, y: point.Y / CLIPPER_SCALE }));
    const area = Math.abs(signedArea(points));
    if (area > bestArea) {
      bestArea = area;
      best = points;
    }
  }
  return best;
}

/**
 * 水面轮廓并集（Task 4 地面开洞输入）：重叠水面区域合并为单洞，避免重叠
 * 洞破坏地面三角化。各输入为单环简单多边形——并集结果只含外环（每个外环
 * 成为地面一个洞）。主线程消费（Viewport 派生 projectBase 设置）；本模块
 * 不进查看器 ZIP 闭包，ClipperLib 依赖不外泄。
 */
export function unionWaterOutlines(outlines: ReadonlyArray<ReadonlyArray<Vec2>>): Vec2[][] {
  if (outlines.length === 0) return [];
  const clipper = new ClipperLib.Clipper();
  for (const outline of outlines) {
    clipper.AddPath(
      outline.map((point) => ({
        X: Math.round(point.x * CLIPPER_SCALE),
        Y: Math.round(point.y * CLIPPER_SCALE),
      })),
      ClipperLib.PolyType.ptSubject,
      true,
    );
  }
  const solution: ClipperLib.Paths = [];
  clipper.Execute(
    ClipperLib.ClipType.ctUnion,
    solution,
    ClipperLib.PolyFillType.pftNonZero,
    ClipperLib.PolyFillType.pftNonZero,
  );
  return solution
    .filter((contour) => contour.length >= 3)
    .map((contour) => contour.map((point) => ({
      x: point.X / CLIPPER_SCALE,
      y: point.Y / CLIPPER_SCALE,
    })));
}

/** 设计平面多边形 → 世界 XZ 顶面（y=height），法线朝上。 */
function buildTopGeometry(outline: ReadonlyArray<Vec2>, height: number): THREE.BufferGeometry {
  const shape = new THREE.Shape(outline.map((point) => new THREE.Vector2(point.x, point.y)));
  const top = new THREE.ShapeGeometry(shape);
  top.rotateX(-Math.PI / 2); // 设计 (x, y) → 世界 (x, 0, -y)
  top.translate(0, height, 0);
  return top;
}

/**
 * 硬质直壁：沿轮廓从地面 y=0 直收到盆底 y=-depth，法线朝盆内
 * （CCW 轮廓下 (a0, b0, bD)/(a0, bD, aD) 绕序面朝内）。
 */
function buildWallGeometry(outline: ReadonlyArray<Vec2>, depth: number): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i < outline.length; i += 1) {
    const a = outline[i]!;
    const b = outline[(i + 1) % outline.length]!;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy);
    if (length === 0) continue;
    // CCW 下盆壁内法线（设计）＝(-dy, dx)/len → 世界 (-dy/len, 0, -dx/len)。
    const nx = -dy / length;
    const ny = dx / length;
    const base = positions.length / 3;
    // 世界坐标：a0/b0 在地面，aD/bD 在盆底；UV：沿边长度×高度（世界米）。
    positions.push(a.x, 0, -a.y, b.x, 0, -b.y, b.x, -depth, -b.y, a.x, -depth, -a.y);
    for (let v = 0; v < 4; v += 1) normals.push(nx, 0, -ny);
    uvs.push(0, 0, length, 0, length, depth, 0, depth);
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }
  const wall = new THREE.BufferGeometry();
  wall.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  wall.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  wall.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  wall.setIndex(indices);
  return wall;
}

/**
 * 自然驳岸渐变坡带：外环＝轮廓（y=0）、内环＝0.4m 内缩轮廓（y=-depth）。
 * 环面 ShapeGeometry（带洞三角化）后按「到轮廓距离/带宽」把顶点沉到
 * [-depth, 0] 的线性坡面，贴边顶点恰在地面、内环顶点恰在盆底。
 */
function buildSlopeRingGeometry(outline: ReadonlyArray<Vec2>, inner: ReadonlyArray<Vec2>, depth: number): THREE.BufferGeometry {
  const outerShape = new THREE.Shape(outline.map((point) => new THREE.Vector2(point.x, point.y)));
  outerShape.holes.push(new THREE.Path(inner.map((point) => new THREE.Vector2(point.x, point.y))));
  const ring = new THREE.ShapeGeometry(outerShape);
  ring.rotateX(-Math.PI / 2);
  const positions = ring.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < positions.count; i += 1) {
    const x = positions.getX(i);
    const z = positions.getZ(i);
    const gradient = Math.min(1, distanceToOutline({ x, y: -z }, outline) / NATURAL_SHORE_BAND);
    positions.setY(i, -depth * gradient);
  }
  positions.needsUpdate = true;
  ring.deleteAttribute('normal');
  ring.computeVertexNormals();
  return ring;
}

function mergedBasin(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const part of parts) part.dispose();
  if (!merged) throw new Error('水面盆体几何合并失败');
  merged.clearGroups();
  merged.addGroup(0, merged.index ? merged.index.count : merged.attributes.position.count, 0);
  return merged;
}

/** 盆体（壁面/坡带＋底）：natural 用 0.4m 渐变带，内缩塌缩时降级直壁。 */
function buildBasinGeometry(outline: ReadonlyArray<Vec2>, depth: number, preset: WaterPreset): THREE.BufferGeometry {
  if (preset === 'hard-shoreline') {
    return mergedBasin([
      buildTopGeometry(outline, -depth),
      buildWallGeometry(outline, depth),
    ]);
  }
  const inner = insetPolygon(outline, NATURAL_SHORE_BAND);
  if (!inner) {
    // 区域过小（渐变带内缩塌缩）：确定性降级为直壁构造。
    return mergedBasin([
      buildTopGeometry(outline, -depth),
      buildWallGeometry(outline, depth),
    ]);
  }
  return mergedBasin([
    buildSlopeRingGeometry(outline, inner, depth),
    buildTopGeometry(inner, -depth),
  ]);
}

/** 水面多边形：硬质＝轮廓本身；自然＝坡面水位线等高线（band×落差/水深 等比内缩）。 */
function buildWaterSurfaceGeometry(outline: ReadonlyArray<Vec2>, depth: number, preset: WaterPreset): THREE.BufferGeometry {
  let waterline: ReadonlyArray<Vec2> = outline;
  if (preset === 'natural-shoreline') {
    const inset = insetPolygon(outline, NATURAL_SHORE_BAND * (WATER_RIM_DROP / depth));
    if (inset) waterline = inset;
  }
  const surface = buildTopGeometry(waterline, -WATER_RIM_DROP);
  // 材质以数组形式注入 Mesh：three 按几何组逐段绘制——无组＝零绘制
  //（Task 4 实测定档），单材质面类几何统一补一个全区间组。
  surface.clearGroups();
  surface.addGroup(0, surface.index!.count, 0);
  return surface;
}

/**
 * 生成水面 artifact：盆体（role waterShore）＋水面（role water）。
 * 盆体为不透明构造，水面为半透明面——两者均为单几何表面类。
 */
export function buildWaterRegion(region: Region, preset: string): GeneratedArtifact[] {
  const waterPreset = parseWaterPreset(preset);
  const outline = normalizedOutline(region.outline);
  const depth = depthOf(region);
  const basinGeometry = buildBasinGeometry(outline, depth, waterPreset);
  const surfaceGeometry = buildWaterSurfaceGeometry(outline, depth, waterPreset);
  const basin: SingleGeometryArtifact = {
    id: `water:${region.id}:basin`,
    role: MATERIAL_ROLES.waterShore,
    geometry: bufferGeometryToData(basinGeometry),
    preset: waterPreset,
  };
  const surface: SingleGeometryArtifact = {
    id: `water:${region.id}:surface`,
    role: MATERIAL_ROLES.water,
    geometry: bufferGeometryToData(surfaceGeometry),
    preset: waterPreset,
  };
  basinGeometry.dispose();
  surfaceGeometry.dispose();
  return [basin, surface];
}
