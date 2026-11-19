import type { Vec2 } from './project';

const EPSILON = 1e-12;
const DUPLICATE_EPSILON = 1e-9;

/** 鞋带公式面积，返回绝对值（平方米，与设计坐标同单位）。 */
export function polygonArea(points: ReadonlyArray<Vec2>): number {
  return Math.abs(signedPolygonArea(points));
}

function signedPolygonArea(points: ReadonlyArray<Vec2>): number {
  let sum = 0;
  for (let i = 0; i < points.length; i += 1) {
    const a = points[i]!;
    const b = points[(i + 1) % points.length]!;
    sum += a.x * b.y - b.x * a.y;
  }
  return sum / 2;
}

function orientation(a: Vec2, b: Vec2, c: Vec2): number {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}

function onSegment(a: Vec2, b: Vec2, point: Vec2): boolean {
  return point.x >= Math.min(a.x, b.x) - EPSILON && point.x <= Math.max(a.x, b.x) + EPSILON
    && point.y >= Math.min(a.y, b.y) - EPSILON && point.y <= Math.max(a.y, b.y) + EPSILON;
}

/** 方向测试线段相交；共享端点或共线重叠都算相交（相邻边由调用方排除）。 */
export function segmentsIntersect(p1: Vec2, p2: Vec2, p3: Vec2, p4: Vec2): boolean {
  const d1 = orientation(p3, p4, p1);
  const d2 = orientation(p3, p4, p2);
  const d3 = orientation(p1, p2, p3);
  const d4 = orientation(p1, p2, p4);
  if (((d1 > EPSILON && d2 < -EPSILON) || (d1 < -EPSILON && d2 > EPSILON))
    && ((d3 > EPSILON && d4 < -EPSILON) || (d3 < -EPSILON && d4 > EPSILON))) {
    return true;
  }
  if (Math.abs(d1) <= EPSILON && onSegment(p3, p4, p1)) return true;
  if (Math.abs(d2) <= EPSILON && onSegment(p3, p4, p2)) return true;
  if (Math.abs(d3) <= EPSILON && onSegment(p1, p2, p3)) return true;
  if (Math.abs(d4) <= EPSILON && onSegment(p1, p2, p4)) return true;
  return false;
}

/** 射线法点内测试（even-odd 规则）。 */
export function pointInPolygon(point: Vec2, polygon: ReadonlyArray<Vec2>): boolean {
  if (polygon.length < 3) return false;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const a = polygon[j]!;
    const b = polygon[i]!;
    const crosses = (b.y > point.y) !== (a.y > point.y);
    if (!crosses) continue;
    const intersectX = ((a.x - b.x) * (point.y - b.y)) / (a.y - b.y) + b.x;
    if (point.x < intersectX) inside = !inside;
  }
  return inside;
}

function isDuplicate(a: Vec2, b: Vec2): boolean {
  return Math.abs(a.x - b.x) < DUPLICATE_EPSILON && Math.abs(a.y - b.y) < DUPLICATE_EPSILON;
}

/**
 * 依次检查顶点数、相邻重复点、非有限数、面积和自交，返回全部命中的中文错误消息；
 * 有效轮廓返回空数组。
 */
export function validatePolygon(points: ReadonlyArray<Vec2>): string[] {
  if (points.length < 3) return ['至少需要 3 个顶点'];

  const messages: string[] = [];
  let hasDuplicateNeighbour = false;
  let hasNonFinite = false;
  for (let i = 0; i < points.length; i += 1) {
    const current = points[i]!;
    const next = points[(i + 1) % points.length]!;
    if (!Number.isFinite(current.x) || !Number.isFinite(current.y)) hasNonFinite = true;
    if (isDuplicate(current, next)) hasDuplicateNeighbour = true;
  }
  if (hasNonFinite) {
    messages.push('顶点坐标必须是有限数');
    return messages;
  }
  if (hasDuplicateNeighbour) messages.push('相邻顶点不能重复');
  if (polygonArea(points) <= 0) messages.push('轮廓面积必须大于 0');
  if (!hasDuplicateNeighbour && hasSelfIntersection(points)) messages.push('轮廓不能自交');
  return messages;
}

function hasSelfIntersection(points: ReadonlyArray<Vec2>): boolean {
  const count = points.length;
  for (let i = 0; i < count; i += 1) {
    const a1 = points[i]!;
    const a2 = points[(i + 1) % count]!;
    for (let j = i + 2; j < count; j += 1) {
      if (i === 0 && j === count - 1) continue;
      const b1 = points[j]!;
      const b2 = points[(j + 1) % count]!;
      if (segmentsIntersect(a1, a2, b1, b2)) return true;
    }
  }
  return false;
}
