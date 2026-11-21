import * as THREE from 'three';
import * as ClipperLib from 'clipper-lib';
import type { SingleGeometryArtifact } from '../domain/generation';
import { MATERIAL_ROLES } from '../domain/generation';
import type { ParkPath, Vec2 } from '../domain/project';
import { bufferGeometryToData } from '../assets/geometryData';
import { ROAD_PRESET_CATALOG, roadPresetOf, roadPrecedenceOf } from './roadPresets';

/**
 * 道路网络与同高程十字路口（计划 Task 6：四预设差异化）。
 *
 * Clipper 只用整数坐标（SCALE=1000）：设计坐标先乘 SCALE 取整做偏移与并集，
 * 结果除回米。所有道路（category='road'）共享同一网络几何：每条中心线按宽度做
 * 平头开放偏移，全部带状轮廓做 NonZero 并集，重叠路口只保留一份面。路缘沿
 * 并集 PolyTree 的外边界及洞边界生成（禁止沿中心线各自在路口内部出路缘），
 * 因此拖动交点附近顶点后路面依旧连续、无内部路缘与叠面。
 *
 * Task 6 起并集路面按预设分层：路口铺装归属规则＝车行＞步行、同级取先建
 * 道路（roadPresets.roadPrecedenceOf 全序，数组序＝创建序）——高优先级路面
 * 先占，低优先级路面扣除高优先级部分后成层，各层互不重叠且层面积和＝并集
 * 面积（无叠面/无漏面）；每层一个 paving artifact（preset＝表面 id）。
 * 车行预设另在路缘外侧生成双侧人行道带（外扩偏移−路面并集，穿越步行路在
 * 带上开口）。路缘带宽取网络内最高优先级预设的路缘配方（与归属规则同构）。
 *
 * 设计坐标 `(x, y)` 统一映射为世界 `(x, 0, -y)`（ShapeGeometry rotateX(-π/2)
 * 后的映射一致），路面顶面 `y=0.06`，路缘顶面 `y=0.16`，人行道顶面
 * `y=0.13`（高于路面、低于路缘顶）。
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
/** 人行道顶面高度（m）：高于路面防齐平面闪、低于路缘顶读作后侧步行面。 */
export const ROAD_SIDEWALK_TOP_Y = 0.13;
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

/** 通用布尔（NonZero）：subject 与 clip 求交/差/并，返回 PolyTree。 */
function clipPathsToTree(
  subject: ClipperLib.Paths, clip: ClipperLib.Paths, clipType: ClipperLib.ClipType,
): ClipperLib.PolyTree {
  const clipper = new ClipperLib.Clipper();
  clipper.AddPaths(subject, ClipperLib.PolyType.ptSubject, true);
  if (clip.length > 0) clipper.AddPaths(clip, ClipperLib.PolyType.ptClip, true);
  const solution = new ClipperLib.PolyTree();
  const succeeded = clipper.Execute(clipType, solution,
    ClipperLib.PolyFillType.pftNonZero, ClipperLib.PolyFillType.pftNonZero);
  if (!succeeded) throw new Error('道路布尔运算失败');
  return solution;
}

/** 闭合多边形外扩（正 delta 膨胀，jtRound 圆角）：外环先按 Clipper 正向归一。 */
function dilateOutward(contours: ClipperLib.Path[], delta: number): ClipperLib.Paths {
  const offset = new ClipperLib.ClipperOffset(2, 0.05 * CLIPPER_SCALE);
  for (const contour of contours) {
    const oriented = ClipperLib.Clipper.Orientation(contour)
      ? contour
      : [...contour].reverse();
    offset.AddPath(oriented, ClipperLib.JoinType.jtRound, ClipperLib.EndType.etClosedPolygon);
  }
  const solution: ClipperLib.Paths = [];
  offset.Execute(solution, delta * CLIPPER_SCALE);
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

/** 预设分层后的单一路面层（同一表面 id 的所有份额合并，归属序插入）。 */
export interface RoadSurfaceLayer {
  surfacePreset: string;
  /** 本层多边形全部轮廓（整数坐标）：测试做叠面/漏面断言用。 */
  paths: ClipperLib.Paths;
  area: number;
  shapes: THREE.Shape[];
}

export interface RoadSidewalkBand {
  surfacePreset: string;
  paths: ClipperLib.Paths;
  area: number;
  shapes: THREE.Shape[];
}

/**
 * 预设归属结果（Task 6）：`layers` 互不重叠且面积和＝`unionArea`（无叠面/
 * 无漏面）；`sidewalk` 仅在有车行预设时非空（带内已扣除全部路面并集——穿越
 * 步行路在带上开口）；`curbWidth` 取最高优先级预设的路缘配方宽。
 */
export interface RoadSurfaceAttribution {
  layers: RoadSurfaceLayer[];
  sidewalk: RoadSidewalkBand | null;
  unionPaths: ClipperLib.Paths;
  unionArea: number;
  curbWidth: number;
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

interface PreparedRoadPath {
  ribbon: ClipperLib.Paths;
  /** 路口归属全序键（等级先行、创建序次之）：小者先占。 */
  precedence: number;
}

/**
 * 预设归属分层（Task 6 记档规则：车行＞步行、同级取先建道路）。
 *
 * 按归属全序从高到低逐条「先占」：本层＝自身带状轮廓 − 已被更高优先级占据的
 * 部分（同级同面自然并入同一层）。任何路面点取覆盖它的最高优先级道路的预设，
 * 层间互不重叠、层面积和＝并集面积；同表面 id 的份额合并为一个层。
 */
export function attributeRoadSurfaces(paths: ReadonlyArray<ParkPath>): RoadSurfaceAttribution {
  const prepared: Array<PreparedRoadPath & {
    surface: string; tier: 'pedestrian' | 'vehicle';
    curbWidth: number; sidewalk: { width: number; surfacePreset: string } | null;
  }> = [];
  paths.forEach((path, index) => {
    if (path.category !== 'road' || path.points.length < 2) return;
    const recipe = roadPresetOf(path.preset);
    prepared.push({
      ribbon: offsetCenterline(path.points, path.params.width),
      precedence: roadPrecedenceOf(recipe.tier, index),
      surface: recipe.surfacePreset,
      tier: recipe.tier,
      curbWidth: recipe.curb.width,
      sidewalk: recipe.sidewalk,
    });
  });
  const emptyCurbWidth = ROAD_PRESET_CATALOG[0]!.curb.width;
  if (prepared.length === 0) {
    return { layers: [], sidewalk: null, unionPaths: [], unionArea: 0, curbWidth: emptyCurbWidth };
  }
  const ordered = [...prepared].sort((a, b) => a.precedence - b.precedence);
  const unionTree = unionRoadRibbons(prepared.map((entry) => entry.ribbon));
  const unionPaths = collectContours(unionTree);

  // 先占式分层：同表面份额合并（Map 按首次出现序＝归属序迭代）。
  const layerBySurface = new Map<string, { paths: ClipperLib.Paths; shapes: THREE.Shape[]; area: number }>();
  for (let rank = 0; rank < ordered.length; rank += 1) {
    const entry = ordered[rank]!;
    const higherRibbons = ordered.slice(0, rank).map((candidate) => candidate.ribbon);
    const layerTree = higherRibbons.length > 0
      ? clipPathsToTree(entry.ribbon, collectContours(unionRoadRibbons(higherRibbons)),
        ClipperLib.ClipType.ctDifference)
      : unionRoadRibbons([entry.ribbon]);
    const area = surfaceAreaOf(layerTree);
    if (area < 1e-9) continue;
    const merged = layerBySurface.get(entry.surface);
    if (merged) {
      merged.paths.push(...collectContours(layerTree));
      merged.shapes.push(...roadPolyTreeToShapes(layerTree));
      merged.area += area;
    } else {
      layerBySurface.set(entry.surface, {
        paths: collectContours(layerTree),
        shapes: roadPolyTreeToShapes(layerTree),
        area,
      });
    }
  }
  const layers: RoadSurfaceLayer[] = [...layerBySurface.entries()]
    .map(([surfacePreset, layer]) => ({ surfacePreset, ...layer }));

  // 车行路缘外双侧人行道带：车行并集外扩（路缘宽＋人行道宽）− 全部路面并集
  //（穿越步行路在带上开口；内环洞的同侧边带随膨胀语义自然成带）。
  const curbWidth = ordered[0]!.curbWidth;
  let sidewalk: RoadSidewalkBand | null = null;
  const vehicleEntries = ordered.filter((entry) => entry.tier === 'vehicle');
  const sidewalkRecipe = ordered.find((entry) => entry.sidewalk !== null);
  if (vehicleEntries.length > 0 && sidewalkRecipe) {
    const vehicleTree = unionRoadRibbons(vehicleEntries.map((entry) => entry.ribbon));
    const outerContours: ClipperLib.Path[] = [];
    for (let node = vehicleTree.GetFirst(); node; node = node.GetNext()) {
      if (!node.IsHole()) outerContours.push(node.Contour());
    }
    const delta = curbWidth + sidewalkRecipe.sidewalk!.width;
    const bandTree = clipPathsToTree(
      dilateOutward(outerContours, delta), unionPaths, ClipperLib.ClipType.ctDifference,
    );
    const area = surfaceAreaOf(bandTree);
    if (area >= 1e-9) {
      sidewalk = {
        surfacePreset: sidewalkRecipe.sidewalk!.surfacePreset,
        paths: collectContours(bandTree),
        area,
        shapes: roadPolyTreeToShapes(bandTree),
      };
    }
  }

  return { layers, sidewalk, unionPaths, unionArea: surfaceAreaOf(unionTree), curbWidth };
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
 * 把轮廓顶点向外推 `curbWidth`（角度平分 miter，限幅 MITER_LIMIT）。
 * 外侧方向不依赖 Clipper 输出方向约定：用边中点 ±ε 的点在路面多边形内外判定。
 */
function buildCurbContour(
  contour: ClipperLib.Path, contours: ClipperLib.Paths, curbWidth: number,
): ContourPoint[] {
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
      outer: { x: point.x + sumX * curbWidth * scale, y: point.y + sumY * curbWidth * scale },
    });
  }
  return result;
}

/**
 * 沿并集外边界及洞边界生成路缘条带（内竖墙 + 顶盖 + 外竖墙），
 * 顶面 ROAD_CURB_TOP_Y，底部略低于路面避免缝隙；禁止沿中心线生成路口内部路缘。
 * 石宽＝网络最高优先级预设的路缘配方（Task 6：与路口归属规则同构）。
 */
function buildCurbGeometry(contours: ClipperLib.Paths, curbWidth: number): THREE.BufferGeometry {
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
    const ring = buildCurbContour(contour, contours, curbWidth);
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

/**
 * 落面顶面：ShapeGeometry（UV 即世界米）rotateX(-π/2) 后平移到 topY。
 * ShapeGeometry 对每个 shape 生成一个 materialIndex 组（多段层/被路口切开的
 * 步行层是多 shape）——单材质消费面统一改写为全区间单组（Task 5 广场同型：
 * 材质数组按组渲染，组索引越界＝零绘制/拾取崩溃）。
 */
function buildSurfaceGeometry(shapes: THREE.Shape[], topY: number): THREE.BufferGeometry {
  const geometry = new THREE.ShapeGeometry(shapes);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, topY, 0);
  geometry.clearGroups();
  geometry.addGroup(0, geometry.index!.count, 0);
  return geometry;
}

/**
 * 生成道路网络 artifact（Task 6 预设分层）：每个归属层一个 paving artifact
 * （preset＝表面 id 随行驱动材质）＋ curb（沿并集边界，宽度取最高优先级
 * 预设路缘配方）＋有车行时的 sidewalk（路缘外双侧人行道带，顶面 0.13）。
 */
export function generateRoadNetwork(paths: ReadonlyArray<ParkPath>): SingleGeometryArtifact[] {
  const attribution = attributeRoadSurfaces(paths);
  if (attribution.layers.length === 0) return [];
  const artifacts: SingleGeometryArtifact[] = [];
  for (const layer of attribution.layers) {
    if (layer.shapes.length === 0) continue;
    const surfaceGeometry = buildSurfaceGeometry(layer.shapes, ROAD_SURFACE_Y);
    artifacts.push({
      id: `road-network:paving:${layer.surfacePreset}`,
      role: MATERIAL_ROLES.paving,
      geometry: bufferGeometryToData(surfaceGeometry),
      preset: layer.surfacePreset,
    });
    surfaceGeometry.dispose();
  }
  const curbGeometry = buildCurbGeometry(attribution.unionPaths, attribution.curbWidth);
  artifacts.push({
    id: 'road-network:curb',
    role: MATERIAL_ROLES.curb,
    geometry: bufferGeometryToData(curbGeometry),
  });
  curbGeometry.dispose();
  if (attribution.sidewalk && attribution.sidewalk.shapes.length > 0) {
    const sidewalkGeometry = buildSurfaceGeometry(
      attribution.sidewalk.shapes, ROAD_SIDEWALK_TOP_Y,
    );
    artifacts.push({
      id: 'road-network:sidewalk',
      role: MATERIAL_ROLES.paving,
      geometry: bufferGeometryToData(sidewalkGeometry),
      preset: attribution.sidewalk.surfacePreset,
    });
    sidewalkGeometry.dispose();
  }
  return artifacts;
}
