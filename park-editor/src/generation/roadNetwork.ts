import * as THREE from 'three';
import * as ClipperLib from 'clipper-lib';
import type { SingleGeometryArtifact } from '../domain/generation';
import { MATERIAL_ROLES } from '../domain/generation';
import type { ParkPath, Vec2 } from '../domain/project';
import { bufferGeometryToData } from '../assets/geometryData';

/**
 * 道路网络与同高程十字路口（计划 Task 6）。
 *
 * Clipper 只用整数坐标（SCALE=1000）：设计坐标先乘 SCALE 取整做偏移与并集，
 * 结果除回米。所有道路（category='road'）共享单一路面：每条中心线按宽度做
 * 平头开放偏移，全部带状轮廓做 NonZero 并集，重叠路口只保留一份面。路缘沿
 * 并集 PolyTree 的外边界及洞边界生成（禁止沿中心线各自在路口内部出路缘），
 * 因此拖动交点附近顶点后路面依旧连续、无内部路缘与叠面。
 *
 * 设计坐标 `(x, y)` 统一映射为世界 `(x, 0, -y)`（ShapeGeometry rotateX(-π/2)
 * 后的映射一致），路面顶面 `y=0.06`，路缘顶面 `y=0.16`。
 */

export const CLIPPER_SCALE = 1000;
/** 路面顶面高度（m），与 `userData.supportSurface` 支撑高度一致。 */
export const ROAD_SURFACE_Y = 0.06;
/** 路缘顶面高度（m）。 */
export const ROAD_CURB_TOP_Y = 0.16;
/**
 * 路缘底基高度（m）：藏在路面之下的连续石基。导出供广场收边同源消费
 * （Task 5 重门评审处置③——「接道路无台阶/路缘同高」语义靠单源保证，
 * 不做跨文件字面量复制）。
 */
export const ROAD_CURB_BASE_Y = 0.04;
const ROAD_CURB_WIDTH = 0.08;
const MITER_LIMIT = 2;
/** 交点去重量化精度：10^-4 m。 */
const JUNCTION_DEDUP_EPSILON_EXPONENT = 4;

export function offsetCenterline(points: Vec2[], width: number): ClipperLib.Paths {
  const path = points.map((p) => ({ X: Math.round(p.x * CLIPPER_SCALE), Y: Math.round(p.y * CLIPPER_SCALE) }));
  const offset = new ClipperLib.ClipperOffset(2, 0.05 * CLIPPER_SCALE);
  offset.AddPath(path, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etOpenButt);
  const solution: ClipperLib.Paths = [];
  offset.Execute(solution, width * 0.5 * CLIPPER_SCALE);
  return solution;
}

export function unionRoadRibbons(ribbons: ClipperLib.Paths[]): ClipperLib.PolyTree {
  const clipper = new ClipperLib.Clipper();
  for (const ribbon of ribbons) clipper.AddPaths(ribbon, ClipperLib.PolyType.ptSubject, true);
  const solution = new ClipperLib.PolyTree();
  const succeeded = clipper.Execute(ClipperLib.ClipType.ctUnion, solution,
    ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  if (!succeeded) throw new Error('道路轮廓并集失败');
  return solution;
}

const toVec2 = (p: ClipperLib.IntPoint): THREE.Vector2 =>
  new THREE.Vector2(p.X / CLIPPER_SCALE, p.Y / CLIPPER_SCALE);

export function roadPolyTreeToShapes(tree: ClipperLib.PolyTree): THREE.Shape[] {
  const shapes: THREE.Shape[] = [];
  for (let node = tree.GetFirst(); node; node = node.GetNext()) {
    if (node.IsHole()) continue;
    const shape = new THREE.Shape(node.Contour().map(toVec2));
    for (const child of node.Childs()) {
      if (child.IsHole()) shape.holes.push(new THREE.Path(child.Contour().map(toVec2)));
    }
    shapes.push(shape);
  }
  return shapes;
}

export interface RoadNetworkResult {
  /** 并集 PolyTree 的全部轮廓（外边界＋洞边界，整数坐标），用于路缘与测试。 */
  surfacePaths: ClipperLib.Paths;
  surfaceShapes: THREE.Shape[];
  area: number;
  junctions: Array<{ x: number; y: number; kind: 'cross'; pathIds: string[] }>;
}

/** 从 PolyTree 收集全部轮廓：同一 GetFirst()/GetNext() 遍历，不引入额外转换 API。 */
function collectContours(tree: ClipperLib.PolyTree): ClipperLib.Paths {
  const contours: ClipperLib.Paths = [];
  for (let node = tree.GetFirst(); node; node = node.GetNext()) contours.push(node.Contour());
  return contours;
}

/** 面积 = 每个外轮廓绝对面积 − 其直接孔洞绝对面积之和。 */
function surfaceAreaOf(tree: ClipperLib.PolyTree): number {
  let area = 0;
  for (let node = tree.GetFirst(); node; node = node.GetNext()) {
    if (node.IsHole()) continue;
    area += Math.abs(ClipperLib.Clipper.Area(node.Contour()));
    for (const child of node.Childs()) {
      if (child.IsHole()) area -= Math.abs(ClipperLib.Clipper.Area(child.Contour()));
    }
  }
  return area / (CLIPPER_SCALE * CLIPPER_SCALE);
}

interface SegmentIntersection {
  x: number;
  y: number;
  alongA: number;
}

/** 参数化线段求交：平行（含共线重叠）返回 null，t、u 均取闭区间 [0,1]。 */
function intersectSegments(a1: Vec2, a2: Vec2, b1: Vec2, b2: Vec2): SegmentIntersection | null {
  const dxA = a2.x - a1.x;
  const dyA = a2.y - a1.y;
  const dxB = b2.x - b1.x;
  const dyB = b2.y - b1.y;
  const denominator = dxA * dyB - dyA * dxB;
  if (Math.abs(denominator) < 1e-12) return null;
  const t = ((b1.x - a1.x) * dyB - (b1.y - a1.y) * dxB) / denominator;
  const u = ((b1.x - a1.x) * dyA - (b1.y - a1.y) * dxA) / denominator;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return { x: a1.x + t * dxA, y: a1.y + t * dyA, alongA: t };
}

/** 线段相交 + 量化去重；同一对路径的重复交点（共享端点、顶点相接）只记一次。 */
function detectJunctions(paths: ReadonlyArray<ParkPath>): RoadNetworkResult['junctions'] {
  const junctions: Array<{ x: number; y: number; kind: 'cross'; pathIds: string[] }> = [];
  for (let i = 0; i < paths.length; i += 1) {
    for (let j = i + 1; j < paths.length; j += 1) {
      const a = paths[i]!;
      const b = paths[j]!;
      const hits: SegmentIntersection[] = [];
      for (let sa = 0; sa < a.points.length - 1; sa += 1) {
        for (let sb = 0; sb < b.points.length - 1; sb += 1) {
          const hit = intersectSegments(a.points[sa]!, a.points[sa + 1]!, b.points[sb]!, b.points[sb + 1]!);
          if (hit) hits.push(hit);
        }
      }
      const seen = new Set<string>();
      for (const hit of hits.sort((left, right) => left.alongA - right.alongA)) {
        const key = `${hit.x.toFixed(JUNCTION_DEDUP_EPSILON_EXPONENT)}:${hit.y.toFixed(JUNCTION_DEDUP_EPSILON_EXPONENT)}`;
        if (seen.has(key)) continue;
        seen.add(key);
        junctions.push({ x: hit.x, y: hit.y, kind: 'cross', pathIds: [a.id, b.id] });
      }
    }
  }
  return junctions;
}

export function buildRoadNetwork(paths: ReadonlyArray<ParkPath>): RoadNetworkResult {
  const roadPaths = paths.filter((path) => path.category === 'road' && path.points.length >= 2);
  if (roadPaths.length === 0) {
    return { surfacePaths: [], surfaceShapes: [], area: 0, junctions: [] };
  }
  const ribbons = roadPaths.map((path) => offsetCenterline(path.points, path.params.width));
  const tree = unionRoadRibbons(ribbons);
  return {
    surfacePaths: collectContours(tree),
    surfaceShapes: roadPolyTreeToShapes(tree),
    area: surfaceAreaOf(tree),
    junctions: detectJunctions(roadPaths),
  };
}

function isInsideRoadSurface(x: number, y: number, contours: ClipperLib.Paths): boolean {
  const point: ClipperLib.IntPoint = { X: Math.round(x * CLIPPER_SCALE), Y: Math.round(y * CLIPPER_SCALE) };
  let inside = false;
  for (const contour of contours) {
    if (ClipperLib.Clipper.PointInPolygon(point, contour) === 1) inside = !inside;
  }
  return inside;
}

interface ContourPoint {
  design: Vec2;
  /** 远离路面材料一侧的外移点（路缘外沿），已在设计坐标。 */
  outer: Vec2;
}

/**
 * 把轮廓顶点向外推 ROAD_CURB_WIDTH（角度平分 miter，限幅 MITER_LIMIT）。
 * 外侧方向不依赖 Clipper 输出方向约定：用边中点 ±ε 的点在路面多边形内外判定。
 */
function buildCurbContour(contour: ClipperLib.Path, contours: ClipperLib.Paths): ContourPoint[] {
  const points = contour.map(toVec2);
  const count = points.length;
  if (count < 2) return [];
  // 每条边的候选法线（垂直方向），先统一为「远离路面」的一侧。
  const edgeNormals: Vec2[] = [];
  for (let i = 0; i < count; i += 1) {
    const a = points[i]!;
    const b = points[(i + 1) % count]!;
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    if (length === 0) {
      edgeNormals.push({ x: 0, y: 0 });
      continue;
    }
    const normal: Vec2 = { x: -(b.y - a.y) / length, y: (b.x - a.x) / length };
    const midX = (a.x + b.x) / 2;
    const midY = (a.y + b.y) / 2;
    const probe = 2 / CLIPPER_SCALE; // 2mm 探针，与去重精度同级。
    if (isInsideRoadSurface(midX + normal.x * probe, midY + normal.y * probe, contours)) {
      normal.x = -normal.x;
      normal.y = -normal.y;
    }
    edgeNormals.push(normal);
  }
  // 顶点 miter：相邻两边法线的角平分方向，按 MITER_LIMIT 限幅。
  const result: ContourPoint[] = [];
  for (let i = 0; i < count; i += 1) {
    const previous = edgeNormals[(i - 1 + count) % count]!;
    const next = edgeNormals[i]!;
    const point = points[i]!;
    let sumX = previous.x + next.x;
    let sumY = previous.y + next.y;
    const length = Math.hypot(sumX, sumY);
    if (length < 1e-6) {
      sumX = previous.x;
      sumY = previous.y;
    } else {
      sumX /= length;
      sumY /= length;
    }
    // 归一化角平分向量到单位 miter 长度：|offset| = 1/cos(θ/2) = 2/(1+dot)。
    const dot = Math.max(0, previous.x * next.x + previous.y * next.y);
    const scale = Math.min(2 / (1 + dot), MITER_LIMIT);
    result.push({
      design: point,
      outer: { x: point.x + sumX * ROAD_CURB_WIDTH * scale, y: point.y + sumY * ROAD_CURB_WIDTH * scale },
    });
  }
  return result;
}

/**
 * 沿并集外边界及洞边界生成路缘条带（内竖墙 + 顶盖 + 外竖墙），
 * 顶面 ROAD_CURB_TOP_Y，底部略低于路面避免缝隙；禁止沿中心线生成路口内部路缘。
 */
function buildCurbGeometry(contours: ClipperLib.Paths): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  let distance = 0;
  let vertexCursor = 0;

  const pushQuad = (
    a: Vec2, yA: number, b: Vec2, yB: number,
    c: Vec2, yC: number, d: Vec2, yD: number,
    normal: Vec2 | 'up', edgeLength: number,
  ) => {
    positions.push(a.x, yA, -a.y, b.x, yB, -b.y, c.x, yC, -c.y, d.x, yD, -d.y);
    const faceNormal = normal === 'up' ? [0, 1, 0] : [normal.x, 0, -normal.y];
    for (let v = 0; v < 4; v += 1) normals.push(...faceNormal);
    uvs.push(0, yA, edgeLength, yB, edgeLength, yC, 0, yD);
    indices.push(vertexCursor, vertexCursor + 1, vertexCursor + 2, vertexCursor, vertexCursor + 2, vertexCursor + 3);
    vertexCursor += 4;
  };

  for (const contour of contours) {
    const ring = buildCurbContour(contour, contours);
    const count = ring.length;
    if (count < 2) continue;
    for (let i = 0; i < count; i += 1) {
      const current = ring[i]!;
      const next = ring[(i + 1) % count]!;
      const edgeLength = Math.hypot(next.design.x - current.design.x, next.design.y - current.design.y);
      if (edgeLength === 0) continue;
      const normal: Vec2 = {
        x: -(next.design.y - current.design.y) / edgeLength,
        y: (next.design.x - current.design.x) / edgeLength,
      };
      // 内竖墙（贴路面一侧）。
      pushQuad(
        current.design, ROAD_CURB_BASE_Y, next.design, ROAD_CURB_BASE_Y,
        next.design, ROAD_CURB_TOP_Y, current.design, ROAD_CURB_TOP_Y,
        normal, edgeLength,
      );
      // 顶盖。
      pushQuad(
        current.design, ROAD_CURB_TOP_Y, next.design, ROAD_CURB_TOP_Y,
        next.outer, ROAD_CURB_TOP_Y, current.outer, ROAD_CURB_TOP_Y,
        'up', edgeLength,
      );
      // 外竖墙。
      pushQuad(
        current.outer, ROAD_CURB_TOP_Y, next.outer, ROAD_CURB_TOP_Y,
        next.outer, ROAD_CURB_BASE_Y, current.outer, ROAD_CURB_BASE_Y,
        normal, edgeLength,
      );
      distance += edgeLength;
    }
  }
  if (positions.length === 0) throw new Error('道路路缘几何为空');
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.userData.curbLength = distance;
  return geometry;
}

/** 路面顶面：ShapeGeometry（UV 即世界米）rotateX(-π/2) 后平移到 ROAD_SURFACE_Y。 */
function buildSurfaceGeometry(shapes: THREE.Shape[]): THREE.BufferGeometry {
  const geometry = new THREE.ShapeGeometry(shapes);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, ROAD_SURFACE_Y, 0);
  return geometry;
}

/** 生成道路网络的 paving（单一连续路面）与 curb（沿并集边界）artifact。 */
export function generateRoadNetwork(paths: ReadonlyArray<ParkPath>): SingleGeometryArtifact[] {
  const network = buildRoadNetwork(paths);
  if (network.surfaceShapes.length === 0) return [];
  const surfaceGeometry = buildSurfaceGeometry(network.surfaceShapes);
  const curbGeometry = buildCurbGeometry(network.surfacePaths);
  const paving: SingleGeometryArtifact = {
    id: 'road-network:paving',
    role: MATERIAL_ROLES.paving,
    geometry: bufferGeometryToData(surfaceGeometry),
  };
  const curb: SingleGeometryArtifact = {
    id: 'road-network:curb',
    role: MATERIAL_ROLES.curb,
    geometry: bufferGeometryToData(curbGeometry),
  };
  surfaceGeometry.dispose();
  curbGeometry.dispose();
  return [paving, curb];
}
