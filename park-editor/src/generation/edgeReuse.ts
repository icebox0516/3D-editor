import * as ClipperLib from 'clipper-lib';
import type { Vec2 } from '../domain/project';
import { CLIPPER_SCALE } from './roadNetwork';

/**
 * 轮廓边线转路径快照纯函数（计划 Task 10）。
 *
 * 消费 `Region.outline`（单一外环——schema 无洞环，「内环默认不选」即链只取
 * 该外环）与 Clipper 闭合多边形偏移（与 roadNetwork 同 SCALE/取向约定）：
 * - `chainEdges`：全外环＝闭合链；起止边＝沿轮廓方向的连续边链（支持环绕；
 *   点序保持外环书序，链点是源轮廓拷贝）；
 * - `offsetChain`：闭合环走 Clipper jtMiter 偏移（CCW 归一后 inner＝负 delta、
 *   outer＝正 delta；凹多边形收缩可能分裂时取面积最大主环、取向恒 CCW 不翻转；
 *   过度内缩返回空数组）；开放链走逐顶点 miter 横向偏移（内侧方向由外环书序
 *   决定——CCW 内侧＝行进左侧；miter 限幅 2 与 wallPath 同值）；
 * - `applyOpenings`：开口段移除切分（闭合环以弧长 [0,L) 区间表达、环绕拆分＋
 *   重叠合并，保留弧＝相邻开口之间；开放折线两端夹取）。闭合环约定不重复
 *   首顶点，故显式携带 `closed` 标志；
 * - `buildEdgeReusePreview`：链→偏移→开口三段合成（快照点集单一推导，预览
 *   与确认共用，见 editorStore.confirmEdgeReuse）。设计坐标语义与其他生成器
 *   一致：`(x, y)` → 世界 `(x, h, −y)`。
 */

const EPS = 1e-6;
/** 开放链 miter 限幅（与 wallPath WALL_MITER_LIMIT / roadNetwork 同值）。 */
const MITER_LIMIT = 2;

export type EdgeOffsetSide = 'inner' | 'outer';

/** 连续边链：点为外环书序拷贝；closed＝全外环，否则为起止边之间的边段。 */
export interface EdgeChain {
  points: Vec2[];
  closed: boolean;
  /** 选中的边索引（沿外环方向，可环绕）。 */
  edgeIndices: number[];
  /** 源外环书序（shoelace>0＝CCW）：开放链的内侧＝该侧法线。 */
  outlineCCW: boolean;
}

/** 开口：中心弧长位置（m）＋宽度（m）；宽度≤0 不生效。 */
export interface ChainOpening { at: number; width: number }

/** 有向面积（shoelace／2；>0＝CCW）。 */
function signedArea(points: ReadonlyArray<Vec2>): number {
  let sum = 0;
  for (let i = 0; i < points.length; i += 1) {
    const a = points[i]!;
    const b = points[(i + 1) % points.length]!;
    sum += a.x * b.y - b.x * a.y;
  }
  return sum / 2;
}

function requireEdgeIndex(value: number | null | undefined, count: number, name: string): number {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0 || value >= count) {
    throw new Error(`无效边索引 ${name}=${String(value)}（外环共 ${count} 条边）`);
  }
  return value;
}

/**
 * 边链选取：起止边缺省（null）＝全外环闭合链；否则取 startEdge..endEdge 沿
 * 轮廓方向的连续边段（startEdge===endEdge＝单边；支持环绕）。链点为源轮廓
 * 拷贝（含末边的终点顶点）。
 */
export function chainEdges(
  outline: ReadonlyArray<Vec2>,
  startEdge?: number | null,
  endEdge?: number | null,
): EdgeChain {
  if (outline.length < 3) throw new Error('轮廓至少需要三个顶点');
  const count = outline.length;
  const points = outline.map((point) => ({ x: point.x, y: point.y }));
  const outlineCCW = signedArea(points) > 0;
  if (startEdge == null && endEdge == null) {
    return {
      points, closed: true, outlineCCW,
      edgeIndices: Array.from({ length: count }, (_, index) => index),
    };
  }
  const start = requireEdgeIndex(startEdge, count, 'startEdge');
  const end = requireEdgeIndex(endEdge, count, 'endEdge');
  const edgeIndices: number[] = [];
  for (let index = start; ; index = (index + 1) % count) {
    edgeIndices.push(index);
    if (index === end) break;
  }
  const chainPoints: Vec2[] = [points[start]!];
  for (const edge of edgeIndices) chainPoints.push(points[(edge + 1) % count]!);
  return { points: chainPoints, closed: false, edgeIndices, outlineCCW };
}

/** 折线弧长（m）；closed 时计入闭合段（末顶点→首顶点）。 */
export function polylineArcLength(points: ReadonlyArray<Vec2>, closed: boolean): number {
  let total = 0;
  for (let i = 0; i + 1 < points.length; i += 1) {
    total += Math.hypot(points[i + 1]!.x - points[i]!.x, points[i + 1]!.y - points[i]!.y);
  }
  if (closed && points.length > 2) {
    const first = points[0]!;
    const last = points[points.length - 1]!;
    total += Math.hypot(last.x - first.x, last.y - first.y);
  }
  return total;
}

/** 闭合环 Clipper 偏移：CCW 归一后 inner＝负 delta／outer＝正 delta。 */
function offsetClosedRing(points: ReadonlyArray<Vec2>, side: EdgeOffsetSide, distance: number): Vec2[] {
  const path = points.map((point) => ({
    X: Math.round(point.x * CLIPPER_SCALE), Y: Math.round(point.y * CLIPPER_SCALE),
  }));
  if (!ClipperLib.Clipper.Orientation(path)) path.reverse();
  const offset = new ClipperLib.ClipperOffset(MITER_LIMIT, 0.05 * CLIPPER_SCALE);
  offset.AddPath(path, ClipperLib.JoinType.jtMiter, ClipperLib.EndType.etClosedPolygon);
  const solution: ClipperLib.Paths = [];
  offset.Execute(solution, (side === 'inner' ? -distance : distance) * CLIPPER_SCALE);
  if (solution.length === 0) return [];
  // 凹多边形深缩可能分裂出多环：取面积最大主环（不翻转、不产出次生环）。
  let best = solution[0]!;
  let bestArea = Math.abs(ClipperLib.Clipper.Area(best));
  for (const candidate of solution.slice(1)) {
    const area = Math.abs(ClipperLib.Clipper.Area(candidate));
    if (area > bestArea) { best = candidate; bestArea = area; }
  }
  if (!ClipperLib.Clipper.Orientation(best)) best = [...best].reverse();
  return best.map((point) => ({ x: point.X / CLIPPER_SCALE, y: point.Y / CLIPPER_SCALE }));
}

const leftNormal = (direction: Vec2): Vec2 => ({ x: -direction.y, y: direction.x });

/** 开放链逐顶点 miter 横向偏移：内侧＝外环书序的内部侧（CCW＝行进左侧）。 */
function offsetOpenChain(chain: EdgeChain, side: EdgeOffsetSide, distance: number): Vec2[] {
  const points = chain.points;
  if (points.length < 2) return points.map((point) => ({ ...point }));
  // inner 沿内侧法线；CW 书序时内侧在行进右侧（＝左法线取反）。
  const towardInner = side === 'inner' ? 1 : -1;
  const orientation = chain.outlineCCW ? 1 : -1;
  const normalSign = towardInner * orientation;
  const normals: Vec2[] = [];
  for (let i = 0; i + 1 < points.length; i += 1) {
    const dx = points[i + 1]!.x - points[i]!.x;
    const dy = points[i + 1]!.y - points[i]!.y;
    const length = Math.hypot(dx, dy);
    if (length <= EPS) throw new Error('边链包含零长段');
    const normal = leftNormal({ x: dx / length, y: dy / length });
    normals.push({ x: normal.x * normalSign, y: normal.y * normalSign });
  }
  const result: Vec2[] = [];
  for (let vertex = 0; vertex < points.length; vertex += 1) {
    const point = points[vertex]!;
    if (vertex === 0) {
      const normal = normals[0]!;
      result.push({ x: point.x + normal.x * distance, y: point.y + normal.y * distance });
      continue;
    }
    if (vertex === points.length - 1) {
      const normal = normals[normals.length - 1]!;
      result.push({ x: point.x + normal.x * distance, y: point.y + normal.y * distance });
      continue;
    }
    // 角平分向 miter：位移＝bisector × distance / cos(θ/2)，限幅 2×distance。
    const previous = normals[vertex - 1]!;
    const next = normals[vertex]!;
    const sumX = previous.x + next.x;
    const sumY = previous.y + next.y;
    const sumLength = Math.hypot(sumX, sumY);
    if (sumLength <= EPS) {
      // 近 180° 折返（法线相反）：退化为单边法线（限幅语义）。
      result.push({ x: point.x + previous.x * distance, y: point.y + previous.y * distance });
      continue;
    }
    const bisectorX = sumX / sumLength;
    const bisectorY = sumY / sumLength;
    const cosHalf = bisectorX * previous.x + bisectorY * previous.y;
    const scale = cosHalf <= EPS ? MITER_LIMIT : Math.min(1 / cosHalf, MITER_LIMIT);
    const offset = distance * scale;
    result.push({ x: point.x + bisectorX * offset, y: point.y + bisectorY * offset });
  }
  return result;
}

/**
 * 边链偏移：闭合环走 Clipper（结果恒 CCW 主环；过度内缩＝空数组）；开放链走
 * miter 横向偏移。距离≤0 返回原链点拷贝。
 */
export function offsetChain(chain: EdgeChain, side: EdgeOffsetSide, distance: number): Vec2[] {
  const clamped = Math.max(0, distance);
  if (clamped <= EPS) return chain.points.map((point) => ({ ...point }));
  return chain.closed
    ? offsetClosedRing(chain.points, side, clamped)
    : offsetOpenChain(chain, side, clamped);
}

/**
 * 弧长插值：位置 s（m）落在折线第几段、段内比例 t。闭合环位置可超 L（按
 * 周长取模回绕）；开放折线两端钳位（端点落末顶点，不回绕）。
 */
function locateOnWalk(
  s: number, closed: boolean, walkVertices: ReadonlyArray<Vec2>, cumulative: ReadonlyArray<number>,
): Vec2 {
  const total = cumulative[cumulative.length - 1]!;
  const target = total <= EPS
    ? 0
    : closed ? ((s % total) + total) % total : Math.min(total, Math.max(0, s));
  for (let i = 0; i + 1 < cumulative.length; i += 1) {
    if (target <= cumulative[i + 1]! || i + 2 === cumulative.length) {
      const span = cumulative[i + 1]! - cumulative[i]!;
      const t = span <= EPS ? 0 : (target - cumulative[i]!) / span;
      const a = walkVertices[i]!;
      const b = walkVertices[i + 1]!;
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
  }
  return { ...walkVertices[walkVertices.length - 1]! };
}

/**
 * 开口段移除切分。闭合环（closed=true、点不重复首顶点）以弧长区间 [0,L) 表达
 * 开口，环绕拆分＋重叠合并后保留相邻开口之间的弧；开放折线开口区间两端夹取。
 * 返回保留段数组（各段开放；闭合环单开口＝1 段、开放折线单开口＝2 段；折线
 * 被完全消耗＝空数组）。
 */
export function applyOpenings(
  points: ReadonlyArray<Vec2>,
  closed: boolean,
  openings: ReadonlyArray<ChainOpening>,
): Vec2[][] {
  const copied = points.map((point) => ({ x: point.x, y: point.y }));
  if (copied.length < 2) return [copied];
  const total = polylineArcLength(copied, closed);
  if (total <= EPS) return [copied];
  const walkVertices = closed ? [...copied, copied[0]!] : copied;
  const cumulative: number[] = [0];
  for (let i = 0; i + 1 < walkVertices.length; i += 1) {
    cumulative.push(cumulative[i]!
      + Math.hypot(walkVertices[i + 1]!.x - walkVertices[i]!.x, walkVertices[i + 1]!.y - walkVertices[i]!.y));
  }

  const intervals: Array<[number, number]> = [];
  for (const opening of openings) {
    if (!(opening.width > EPS)) continue;
    const at = ((opening.at % total) + total) % total;
    const start = at - opening.width / 2;
    const end = at + opening.width / 2;
    if (closed) {
      if (start < 0) {
        intervals.push([0, Math.min(end, total)]);
        intervals.push([Math.max(0, total + start), total]);
      } else if (end > total) {
        intervals.push([start, total]);
        intervals.push([0, Math.min(end - total, total)]);
      } else {
        intervals.push([start, end]);
      }
    } else {
      intervals.push([Math.max(0, start), Math.min(total, end)]);
    }
  }
  if (intervals.length === 0) return [copied];
  intervals.sort((a, b) => a[0] - b[0]);
  const merged: Array<[number, number]> = [];
  for (const [start, end] of intervals) {
    const last = merged[merged.length - 1];
    if (last && start <= last[1] - EPS) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
  }

  // 保留弧：闭合环＝开口 i 的终点 → 下一开口的起点（环绕）；开放＝两端＋口间。
  const keptArcs: Array<[number, number]> = [];
  if (closed) {
    for (let i = 0; i < merged.length; i += 1) {
      const start = merged[i]![1];
      const next = merged[(i + 1) % merged.length]!;
      const end = i + 1 === merged.length ? next[0] + total : next[0];
      keptArcs.push([start, end]);
    }
  } else {
    keptArcs.push([0, merged[0]![0]]);
    for (let i = 0; i + 1 < merged.length; i += 1) {
      keptArcs.push([merged[i]![1], merged[i + 1]![0]]);
    }
    keptArcs.push([merged[merged.length - 1]![1], total]);
  }

  const samePoint = (a: Vec2, b: Vec2) => Math.abs(a.x - b.x) < EPS && Math.abs(a.y - b.y) < EPS;
  // 游走顶点序列（闭合环＝首顶点复写收尾，再折返一圈补第二圈弧位；两圈拼接
  // 后位置单调不减，第二圈跳过 0 与 L 两个圈点避免与首圈重复）。
  const walkPositions: Array<{ position: number; vertex: Vec2 }> = [];
  for (let i = 0; i < walkVertices.length; i += 1) {
    walkPositions.push({ position: cumulative[i]!, vertex: walkVertices[i]! });
  }
  if (closed) {
    for (let i = 1; i + 1 < walkVertices.length; i += 1) {
      walkPositions.push({ position: cumulative[i]! + total, vertex: walkVertices[i]! });
    }
  }
  const segments: Vec2[][] = [];
  for (const [start, end] of keptArcs) {
    if (end - start <= EPS) continue;
    const segment: Vec2[] = [locateOnWalk(start, closed, walkVertices, cumulative)];
    for (const { position, vertex } of walkPositions) {
      if (position > start + EPS && position < end - EPS) {
        segment.push({ x: vertex.x, y: vertex.y });
      }
    }
    segment.push(locateOnWalk(end, closed, walkVertices, cumulative));
    const deduped: Vec2[] = [];
    for (const point of segment) {
      if (deduped.length === 0 || !samePoint(deduped[deduped.length - 1]!, point)) deduped.push(point);
    }
    if (deduped.length >= 2 && polylineArcLength(deduped, false) > EPS) segments.push(deduped);
  }
  return segments;
}

/** 点到边段距离（含端点夹取）。 */
function distanceToSegment(point: Vec2, a: Vec2, b: Vec2): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared <= EPS) return Math.hypot(point.x - a.x, point.y - a.y);
  const t = Math.min(1, Math.max(0, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
  return Math.hypot(point.x - (a.x + dx * t), point.y - (a.y + dy * t));
}

/** 边拾取：距点最近的边索引（距离≤maxDistance），无命中返回 null。 */
export function nearestOutlineEdge(
  outline: ReadonlyArray<Vec2>, point: Vec2, maxDistance: number,
): number | null {
  let bestIndex: number | null = null;
  let bestDistance = maxDistance;
  for (let i = 0; i < outline.length; i += 1) {
    const distance = distanceToSegment(point, outline[i]!, outline[(i + 1) % outline.length]!);
    if (distance <= bestDistance) {
      bestDistance = distance;
      bestIndex = i;
    }
  }
  return bestIndex;
}

/** 边线转路径参数（预览与确认共用的工作区状态形状）。 */
export interface EdgeReuseSettings {
  startEdge: number | null;
  endEdge: number | null;
  side: EdgeOffsetSide;
  /** 偏移距离（m，≥0）。 */
  distance: number;
  /** 开口中心（0–1 沿偏移后链的弧长比例）。 */
  openingAt: number;
  /** 开口宽度（m）；≤0 不开口。 */
  openingWidth: number;
}

/** 快照点集推导结果：segments＝待建路径的开放折线；closed＝单段闭合环。 */
export interface EdgeReusePreview { segments: Vec2[][]; closed: boolean }

/**
 * 预览链归一：点选交互存在半选态（已点起始边、未点结束边）——该态链未定义，
 * 统一归一回全外环（闭合）预览；起止齐备或缺省才取对应边链。预览、状态文本
 * 与确认共用本入口，保证三处对同一预览态的读法一致。
 */
export function resolveEdgeChainForPreview(
  outline: ReadonlyArray<Vec2>, startEdge: number | null, endEdge: number | null,
): EdgeChain {
  const complete = (startEdge == null && endEdge == null) || (startEdge != null && endEdge != null);
  return complete
    ? chainEdges(outline, startEdge ?? undefined, endEdge ?? undefined)
    : chainEdges(outline);
}

/** 链→偏移→开口合成：预览与确认共用的单一推导（不触碰设计源）。 */
export function buildEdgeReusePreview(
  outline: ReadonlyArray<Vec2>,
  settings: EdgeReuseSettings,
): EdgeReusePreview {
  const chain = resolveEdgeChainForPreview(outline, settings.startEdge, settings.endEdge);
  const offset = offsetChain(chain, settings.side, settings.distance);
  if (offset.length < 2) return { segments: [], closed: false };
  if (!(settings.openingWidth > EPS)) return { segments: [offset], closed: chain.closed };
  const total = polylineArcLength(offset, chain.closed);
  const at = Math.min(1, Math.max(0, settings.openingAt)) * total;
  return {
    segments: applyOpenings(offset, chain.closed, [{ at, width: settings.openingWidth }]),
    closed: false,
  };
}
