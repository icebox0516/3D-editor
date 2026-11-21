import * as THREE from 'three';
import type { ParkPath, Vec2 } from '../domain/project';
import { MATERIAL_ROLES, type SingleGeometryArtifact } from '../domain/generation';
import { bufferGeometryToData } from '../assets/geometryData';

/**
 * 围墙两预设（计划 Task 7）：实体围墙＋铁艺围栏。
 *
 * 两者都是沿折线路径的连续构造（Worker 端纯几何）：
 * - 实体围墙＝基础（base）＋连续墙身（body）＋压顶（cap）——闭截面轮廓沿
 *   miter 站位放样：分段间共享站位顶点（无缝隙）、全部截面落地 y=0（无悬空）、
 *   端头以截面多边形封边、转角由 miter 斜接自然闭合（外角尖、内角收口）；
 * - 铁艺围栏＝按柱距立柱＋重复栏板模块——柱位由路径总长与柱距均分推导
 *   （`planWallPosts`：端柱严格对齐路径两端，柱距就近均分），每跨栏板＝上下
 *   横梁沿子折线放样（跨内转角跟随 miter 站位，梁连续无缺口）＋跨内均布
 *   竖条；立柱/竖条为轴向对齐路径切向的方断面柱体。
 *
 * 设计坐标 `(x, y)` → 世界 `(x, 高度, -y)`（与 roadNetwork 同映射）。不参与
 * 路网：道路网络生成只消费 road 类别路径，围墙路径经独立 owner
 * `path-network:wall:<id>` 逐条生成。材质走单源 role `wall`（2026-11-20 裁定，
 * preset 随行驱动 materialRegistry 视觉配方，生成器不写本地角色字面量）。
 */

export type WallPresetId = 'solid-wall' | 'iron-fence';

export interface WallPresetRecipe {
  id: WallPresetId;
  /** UI 展示名（ContextPanel 下拉）。 */
  label: string;
  /** 默认高度（m）：绘制与预设切换均取该值。 */
  defaultHeight: number;
  /** 默认厚度（m）：写入 ParkPath.params.width（沿路径法向的构造厚度）。 */
  defaultThickness: number;
  /** 默认柱距（m）：铁艺围栏专属；实体围墙无柱距语义（null）。 */
  defaultPostSpacing: number | null;
}

/** 围墙预设目录（绘制/属性面下拉顺序；首项为默认预设）。 */
export const WALL_PRESET_CATALOG: readonly WallPresetRecipe[] = [
  {
    id: 'solid-wall', label: '实体围墙',
    defaultHeight: 2.2, defaultThickness: 0.24, defaultPostSpacing: null,
  },
  {
    id: 'iron-fence', label: '铁艺围栏',
    defaultHeight: 1.6, defaultThickness: 0.09, defaultPostSpacing: 2.5,
  },
];

/** 按目录派生的 id→配方表。 */
export const WALL_PRESETS: Record<WallPresetId, WallPresetRecipe> = Object.fromEntries(
  WALL_PRESET_CATALOG.map((preset) => [preset.id, preset]),
) as Record<WallPresetId, WallPresetRecipe>;

/** 默认预设（绘制入口缺省）。 */
export const DEFAULT_WALL_PRESET: WallPresetId = 'solid-wall';

export function isWallPreset(value: string): value is WallPresetId {
  return value in WALL_PRESETS;
}

/** 解析预设配方；未知预设显式报错（Worker 失败保留旧画面）。 */
export function wallPresetOf(preset: string): WallPresetRecipe {
  const recipe = WALL_PRESETS[preset as WallPresetId];
  if (!recipe) throw new Error(`未知围墙预设：${preset}`);
  return recipe;
}

/* ------------------------------ 构造常量 ------------------------------ */

/** 实体围墙基础高（m）：连续石基，略高于地表。 */
export const SOLID_WALL_BASE_HEIGHT = 0.35;
/** 实体围墙基础两侧外扩（m）：基础比墙身厚一圈的台座出挑。 */
export const SOLID_WALL_BASE_OUTSET = 0.06;
/** 实体围墙压顶高（m）：墙顶压顶条。 */
export const SOLID_WALL_CAP_HEIGHT = 0.06;
/** 实体围墙压顶两侧外扩（m）：压顶比墙身挑出的滴水沿。 */
export const SOLID_WALL_CAP_OUTSET = 0.05;
/** 铁艺立柱高出栏板顶的柱头加高（m）。 */
export const IRON_FENCE_POST_TOP_EXTENSION = 0.05;
/** 铁艺横梁方断面边长（m）：上梁顶＝栏板高，下梁贴地布置。 */
export const IRON_FENCE_RAIL_SIZE = 0.05;
/** 铁艺下横梁底边高度（m）。 */
export const IRON_FENCE_BOTTOM_RAIL_Y = 0.18;
/** 铁艺竖条目标间距（m）：跨内均布（planWallPosts 同型就近均分）。 */
export const IRON_FENCE_PICKET_SPACING = 0.13;
/** 铁艺竖条方断面边长（m）。 */
export const IRON_FENCE_PICKET_SIZE = 0.018;
/** miter 限幅（与 roadNetwork MITER_LIMIT 同值）：近 180° 折返时外角尖截止。 */
const WALL_MITER_LIMIT = 2;
const DUPLICATE_EPSILON = 1e-6;

/* ------------------------------ 几何工具 ------------------------------ */

type Vec3 = readonly [number, number, number];

/** 索引化几何累积器：位置/法线/UV/索引，法线由构造方显式提供（平面着色）。 */
class WallGeometryBuilder {
  private readonly positions: number[] = [];
  private readonly normals: number[] = [];
  private readonly uvs: number[] = [];
  private readonly indices: number[] = [];
  private cursor = 0;

  private vertex(position: Vec3, normal: Vec3, u: number, v: number): number {
    this.positions.push(position[0], position[1], position[2]);
    this.normals.push(normal[0], normal[1], normal[2]);
    this.uvs.push(u, v);
    this.cursor += 1;
    return this.cursor - 1;
  }

  /**
   * 四边形（a→b→c→d 环序，期望法线 normal）：几何环绕与法线点积为负时翻转
   * 环绕，保证外向面不因轮廓方向书序而翻转。
   */
  quad(
    a: Vec3, b: Vec3, c: Vec3, d: Vec3, normal: Vec3,
    uv: ReadonlyArray<readonly [number, number]>,
  ): void {
    const abx = b[0] - a[0], aby = b[1] - a[1], abz = b[2] - a[2];
    const acx = c[0] - a[0], acy = c[1] - a[1], acz = c[2] - a[2];
    const gx = aby * acz - abz * acy;
    const gy = abz * acx - abx * acz;
    const gz = abx * acy - aby * acx;
    const facing = gx * normal[0] + gy * normal[1] + gz * normal[2];
    const ia = this.vertex(a, normal, uv[0]![0], uv[0]![1]);
    const ib = this.vertex(b, normal, uv[1]![0], uv[1]![1]);
    const ic = this.vertex(c, normal, uv[2]![0], uv[2]![1]);
    const id = this.vertex(d, normal, uv[3]![0], uv[3]![1]);
    if (facing >= 0) this.indices.push(ia, ib, ic, ia, ic, id);
    else this.indices.push(ia, ic, ib, ia, id, ic);
  }

  /** 单三角形：几何环绕与法线点积为负时翻转环绕（与 quad 同语义）。 */
  triangle(a: Vec3, b: Vec3, c: Vec3, normal: Vec3, uv: ReadonlyArray<readonly [number, number]>): void {
    const abx = b[0] - a[0], aby = b[1] - a[1], abz = b[2] - a[2];
    const acx = c[0] - a[0], acy = c[1] - a[1], acz = c[2] - a[2];
    const gx = aby * acz - abz * acy;
    const gy = abz * acx - abx * acz;
    const gz = abx * acy - aby * acx;
    const facing = gx * normal[0] + gy * normal[1] + gz * normal[2];
    const ia = this.vertex(a, normal, uv[0]![0], uv[0]![1]);
    const ib = this.vertex(b, normal, uv[1]![0], uv[1]![1]);
    const ic = this.vertex(c, normal, uv[2]![0], uv[2]![1]);
    if (facing >= 0) this.indices.push(ia, ib, ic);
    else this.indices.push(ia, ic, ib);
  }

  get empty(): boolean {
    return this.indices.length === 0;
  }

  toGeometry(): THREE.BufferGeometry {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2));
    geometry.setIndex(this.indices);
    return geometry;
  }
}

/** 折线站位：位置、miter 侧向单位向量、miter 长度（≥1）、累计弧长。 */
interface WallStation {
  point: Vec2;
  /** 侧向单位向量（设计坐标，两相邻边法线角平分向）。 */
  lateral: Vec2;
  /** miter 长度系数：1/cos(θ/2)，近 180° 折返时按 WALL_MITER_LIMIT 截止。 */
  miter: number;
  /** 距路径起点的累计弧长（UV 与柱位推导共用）。 */
  distance: number;
  /** 该站位处的路径切向（设计坐标，端点取相邻段）。 */
  tangent: Vec2;
}

const perp = (direction: Vec2): Vec2 => ({ x: -direction.y, y: direction.x });
const lengthOf = (a: Vec2, b: Vec2): number => Math.hypot(b.x - a.x, b.y - a.y);

/** 去除连续重复点（零长段会让切向未定义）。 */
function dedupePoints(points: ReadonlyArray<Vec2>): Vec2[] {
  const result: Vec2[] = [];
  for (const point of points) {
    const last = result[result.length - 1];
    if (last && Math.abs(point.x - last.x) < DUPLICATE_EPSILON && Math.abs(point.y - last.y) < DUPLICATE_EPSILON) {
      continue;
    }
    result.push({ x: point.x, y: point.y });
  }
  return result;
}

/**
 * 逐顶点站位：端点取单边法线；内部顶点取相邻边法线角平分向并放大
 * 1/cos(θ/2)（miter 斜接——转角处两侧偏移线自然交汇，外角尖/内角收口）。
 */
export function computeWallStations(points: ReadonlyArray<Vec2>): WallStation[] {
  const cleaned = dedupePoints(points);
  if (cleaned.length < 2) throw new Error('围墙路径至少需要两个不同的点');
  const tangents: Vec2[] = [];
  const segmentLengths: number[] = [];
  for (let i = 0; i + 1 < cleaned.length; i += 1) {
    const length = lengthOf(cleaned[i]!, cleaned[i + 1]!);
    tangents.push({
      x: (cleaned[i + 1]!.x - cleaned[i]!.x) / length,
      y: (cleaned[i + 1]!.y - cleaned[i]!.y) / length,
    });
    segmentLengths.push(length);
  }
  const stations: WallStation[] = [];
  let distance = 0;
  for (let vertex = 0; vertex < cleaned.length; vertex += 1) {
    const previousIndex = Math.max(0, vertex - 1);
    const nextIndex = Math.min(tangents.length - 1, vertex);
    const previousNormal = perp(tangents[previousIndex]!);
    const nextNormal = perp(tangents[nextIndex]!);
    const dot = previousNormal.x * nextNormal.x + previousNormal.y * nextNormal.y;
    let lateral: Vec2;
    let miter = 1;
    if (vertex === 0 || vertex === cleaned.length - 1 || dot <= 0) {
      lateral = nextNormal;
    } else {
      const sumX = previousNormal.x + nextNormal.x;
      const sumY = previousNormal.y + nextNormal.y;
      const sumLength = Math.hypot(sumX, sumY);
      if (sumLength < 1e-9) {
        lateral = nextNormal;
      } else {
        lateral = { x: sumX / sumLength, y: sumY / sumLength };
        // |offset| = 1/cos(θ/2) = sqrt(2/(1+dot))，限幅防近 180° 折返外角尖爆长。
        miter = Math.min(Math.sqrt(2 / (1 + dot)), WALL_MITER_LIMIT);
      }
    }
    stations.push({
      point: cleaned[vertex]!,
      lateral, miter, distance,
      tangent: tangents[nextIndex]!,
    });
    if (vertex + 1 < cleaned.length) distance += segmentLengths[vertex]!;
  }
  return stations;
}

/** 站位处截面点 (u, y) → 世界坐标（u 沿 lateral×miter 偏移，高度为 y）。 */
function stationPoint(station: WallStation, u: number, y: number): Vec3 {
  const offset = u * station.miter;
  return [station.point.x + station.lateral.x * offset, y, -(station.point.y + station.lateral.y * offset)];
}

/** 侧向单位向量的世界映射（设计 (x,y) → 世界 (x,0,-y)）。 */
const lateralToWorld = (lateral: Vec2): Vec3 => [lateral.x, 0, -lateral.y];

/** 截面轮廓点：(u=侧向偏移 m, y=高度 m)；环序约定顺时针（u 右、y 上）。 */
interface ProfilePoint { u: number; y: number }

/**
 * 沿站位放样闭截面轮廓。`skipClosingEdge` 时首尾点之间的边不生成面
 * （实体围墙底边贴地不可见，省面防与地面 z-fight）。分段间共享站位截面
 * 顶点序列（同一 stationPoint 结果），构造上无 缝隙/悬空。
 */
function loftProfile(
  builder: WallGeometryBuilder,
  stations: ReadonlyArray<WallStation>,
  profile: ReadonlyArray<ProfilePoint>,
  options: { skipClosingEdge?: boolean } = {},
): void {
  for (let i = 0; i + 1 < stations.length; i += 1) {
    const from = stations[i]!;
    const to = stations[i + 1]!;
    const edgeLength = to.distance - from.distance;
    if (edgeLength <= DUPLICATE_EPSILON) continue;
    const worldLateral = lateralToWorld(from.lateral);
    for (let j = 0; j < profile.length; j += 1) {
      const nextIndex = (j + 1) % profile.length;
      if (options.skipClosingEdge && nextIndex === 0) continue;
      const a = profile[j]!;
      const b = profile[nextIndex]!;
      const du = b.u - a.u;
      const dy = b.y - a.y;
      const edge = Math.hypot(du, dy);
      if (edge < 1e-9) continue;
      // 顺时针环的截面外法向 = (-dy, du)/|·|（u 右、y 上）。
      const outwardU = -dy / edge;
      const outwardY = du / edge;
      const normal: Vec3 = [
        outwardU * worldLateral[0],
        outwardY,
        outwardU * worldLateral[2],
      ];
      builder.quad(
        stationPoint(from, a.u, a.y),
        stationPoint(to, a.u, a.y),
        stationPoint(to, b.u, b.y),
        stationPoint(from, b.u, b.y),
        normal,
        [
          [from.distance, a.y], [to.distance, a.y],
          [to.distance, b.y], [from.distance, b.y],
        ],
      );
    }
  }
}

/**
 * 端面封边：把截面多边形（闭合环，含未放样的底边）在截面平面 (u, y) 内
 * 三角化，再经站位映射到世界——直接在世界坐标三角化会在直线路径上退化
 * （截面共面于法向平面，世界 (x,y) 投影为线段）。
 */
function capProfile(
  builder: WallGeometryBuilder, station: WallStation, profile: ReadonlyArray<ProfilePoint>,
  direction: 'start' | 'end',
): void {
  const tangent = station.tangent;
  const worldTangent: Vec3 = [tangent.x, 0, -tangent.y];
  const normal: Vec3 = direction === 'start'
    ? [-worldTangent[0], 0, -worldTangent[2]]
    : worldTangent;
  const contour = profile.map((point) => new THREE.Vector2(point.u, point.y));
  const faces = THREE.ShapeUtils.triangulateShape(contour, []);
  for (const [i, j, k] of faces) {
    const a = profile[i]!, b = profile[j]!, c = profile[k]!;
    builder.triangle(
      stationPoint(station, a.u, a.y),
      stationPoint(station, b.u, b.y),
      stationPoint(station, c.u, c.y),
      normal,
      [
        [a.u + station.distance, a.y],
        [b.u + station.distance, b.y],
        [c.u + station.distance, c.y],
      ],
    );
  }
}

/** 轴对齐路径切向的方断面柱体（立柱/竖条）：四面＋可选顶盖，底面贴地不生成。 */
function addAxisBox(
  builder: WallGeometryBuilder,
  center: Vec2, tangent: Vec2, arc: number,
  halfAlong: number, halfAcross: number,
  yBottom: number, yTop: number, options: { topCap: boolean },
): void {
  const along: Vec2 = tangent;
  const across: Vec2 = perp(tangent);
  const corner = (signAlong: number, signAcross: number): Vec3 => [
    center.x + along.x * halfAlong * signAlong + across.x * halfAcross * signAcross,
    0,
    -(center.y + along.y * halfAlong * signAlong + across.y * halfAcross * signAcross),
  ];
  const yAt = (corner: Vec3, y: number): Vec3 => [corner[0], y, corner[2]];
  const uvAt = (u: number, v: number): [number, number] => [u, v];
  // 四个侧向角（沿 +a、+l / +a、−l / −a、−l / −a、−a、+l）。
  const cPlusPlus = corner(1, 1);
  const cPlusMinus = corner(1, -1);
  const cMinusMinus = corner(-1, -1);
  const cMinusPlus = corner(-1, 1);
  const acrossWorld = lateralToWorld(across);
  const alongWorld: Vec3 = [along.x, 0, -along.y];
  const pushSide = (first: Vec3, second: Vec3, normal: Vec3): void => {
    builder.quad(
      yAt(first, yBottom), yAt(second, yBottom), yAt(second, yTop), yAt(first, yTop),
      normal,
      [[arc, yBottom], [arc, yBottom], [arc, yTop], [arc, yTop]],
    );
  };
  pushSide(cMinusMinus, cMinusPlus, [-alongWorld[0], 0, -alongWorld[2]]);
  pushSide(cPlusPlus, cPlusMinus, alongWorld);
  pushSide(cMinusPlus, cPlusPlus, acrossWorld);
  pushSide(cPlusMinus, cMinusMinus, [-acrossWorld[0], 0, -acrossWorld[2]]);
  if (options.topCap) {
    builder.quad(
      yAt(cMinusMinus, yTop), yAt(cMinusPlus, yTop), yAt(cPlusPlus, yTop), yAt(cPlusMinus, yTop),
      [0, 1, 0],
      [
        uvAt(arc - halfAlong, yTop), uvAt(arc - halfAlong, yTop),
        uvAt(arc + halfAlong, yTop), uvAt(arc + halfAlong, yTop),
      ],
    );
  }
}

/** 弧长 s 处的插值站位（切向取所在段；柱位/竖条位姿推导用）。 */
function stationAt(stations: ReadonlyArray<WallStation>, s: number): WallStation {
  const last = stations[stations.length - 1]!;
  if (s <= stations[0]!.distance) return stations[0]!;
  if (s >= last.distance) return last;
  for (let i = 0; i + 1 < stations.length; i += 1) {
    const from = stations[i]!;
    const to = stations[i + 1]!;
    if (s >= from.distance && s <= to.distance) {
      const span = to.distance - from.distance;
      const t = span <= DUPLICATE_EPSILON ? 0 : (s - from.distance) / span;
      return {
        point: {
          x: from.point.x + (to.point.x - from.point.x) * t,
          y: from.point.y + (to.point.y - from.point.y) * t,
        },
        lateral: from.lateral,
        miter: 1,
        distance: s,
        tangent: from.tangent,
      };
    }
  }
  return last;
}

/** 截取弧长区间 [s0, s1] 的站位序列（含端点插值；跨内原顶点保留 miter 站位）。 */
function stationsBetween(
  stations: ReadonlyArray<WallStation>, s0: number, s1: number,
): WallStation[] {
  const result: WallStation[] = [stationAt(stations, s0)];
  for (const station of stations) {
    if (station.distance > s0 + DUPLICATE_EPSILON && station.distance < s1 - DUPLICATE_EPSILON) {
      result.push(station);
    }
  }
  result.push(stationAt(stations, s1));
  return result;
}

/* ------------------------------ 实体围墙 ------------------------------ */

/** 实体围墙闭截面轮廓（顺时针，u 右 y 上；底边闭合边放样时跳过）。 */
function solidWallProfile(thickness: number, height: number): ProfilePoint[] {
  const half = thickness / 2;
  // 极矮墙（高度接近基础＋压顶）时基础按比例压缩，保证墙身仍有构造高度。
  const baseTop = Math.min(SOLID_WALL_BASE_HEIGHT, (height - SOLID_WALL_CAP_HEIGHT) * 0.6);
  const capBottom = height - SOLID_WALL_CAP_HEIGHT;
  return [
    { u: -(half + SOLID_WALL_BASE_OUTSET), y: 0 },
    { u: -(half + SOLID_WALL_BASE_OUTSET), y: baseTop },
    { u: -half, y: baseTop },
    { u: -half, y: capBottom },
    { u: -(half + SOLID_WALL_CAP_OUTSET), y: capBottom },
    { u: -(half + SOLID_WALL_CAP_OUTSET), y: height },
    { u: half + SOLID_WALL_CAP_OUTSET, y: height },
    { u: half + SOLID_WALL_CAP_OUTSET, y: capBottom },
    { u: half, y: capBottom },
    { u: half, y: baseTop },
    { u: half + SOLID_WALL_BASE_OUTSET, y: baseTop },
    { u: half + SOLID_WALL_BASE_OUTSET, y: 0 },
  ];
}

function buildSolidWallGeometry(points: ReadonlyArray<Vec2>, thickness: number, height: number): THREE.BufferGeometry {
  const stations = computeWallStations(points);
  const profile = solidWallProfile(thickness, height);
  const builder = new WallGeometryBuilder();
  loftProfile(builder, stations, profile, { skipClosingEdge: true });
  capProfile(builder, stations[0]!, profile, 'start');
  capProfile(builder, stations[stations.length - 1]!, profile, 'end');
  if (builder.empty) throw new Error('实体围墙几何为空');
  return builder.toGeometry();
}

/* ------------------------------ 铁艺围栏 ------------------------------ */

/**
 * 立柱弧长位置（端柱对齐）：跨数 = round(length/spacing)，柱距 = length/跨数
 * （就近均分，柱距在请求值的 [0.5×, 1.5×) 带内），首末柱严格落在 0 与 length。
 */
export function planWallPosts(length: number, spacing: number): number[] {
  if (!(length > 0)) return [0];
  const effective = spacing > 0 ? spacing : length;
  const bays = Math.max(1, Math.round(length / effective));
  return Array.from({ length: bays + 1 }, (_, index) => (length * index) / bays);
}

/** 竖条弧长位置：跨内均布（避开两端柱位），跨内条数 = round(跨长/目标间距)。 */
function planBayPickets(bayLength: number): number[] {
  if (!(bayLength > 0)) return [];
  const count = Math.max(1, Math.round(bayLength / IRON_FENCE_PICKET_SPACING));
  return Array.from({ length: count }, (_, index) => (bayLength * (index + 1)) / (count + 1));
}

function buildIronFenceGeometry(
  points: ReadonlyArray<Vec2>,
  thickness: number, height: number, postSpacing: number,
): THREE.BufferGeometry {
  const stations = computeWallStations(points);
  const total = stations[stations.length - 1]!.distance;
  const halfPost = thickness / 2;
  const halfRail = IRON_FENCE_RAIL_SIZE / 2;
  const picketBottom = IRON_FENCE_BOTTOM_RAIL_Y + IRON_FENCE_RAIL_SIZE;
  const picketTop = height - IRON_FENCE_RAIL_SIZE;
  const builder = new WallGeometryBuilder();

  // 立柱：方断面、柱头高出栏板顶；贴地无底面。
  const postTop = height + IRON_FENCE_POST_TOP_EXTENSION;
  for (const s of planWallPosts(total, postSpacing)) {
    const station = stationAt(stations, s);
    addAxisBox(
      builder, station.point, station.tangent, s,
      halfPost, halfPost, 0, postTop, { topCap: true },
    );
  }

  // 栏板模块（逐跨）：上下横梁沿子折线放样（跨内转角跟随 miter 站位），
  // 端面封边；跨内竖条均布（贴上下梁，无顶底面）。
  const topRailProfile: ProfilePoint[] = [
    { u: -halfRail, y: height - IRON_FENCE_RAIL_SIZE },
    { u: -halfRail, y: height },
    { u: halfRail, y: height },
    { u: halfRail, y: height - IRON_FENCE_RAIL_SIZE },
  ];
  const bottomRailProfile: ProfilePoint[] = [
    { u: -halfRail, y: IRON_FENCE_BOTTOM_RAIL_Y },
    { u: -halfRail, y: IRON_FENCE_BOTTOM_RAIL_Y + IRON_FENCE_RAIL_SIZE },
    { u: halfRail, y: IRON_FENCE_BOTTOM_RAIL_Y + IRON_FENCE_RAIL_SIZE },
    { u: halfRail, y: IRON_FENCE_BOTTOM_RAIL_Y },
  ];
  const postArcs = planWallPosts(total, postSpacing);
  for (let bay = 0; bay + 1 < postArcs.length; bay += 1) {
    const s0 = postArcs[bay]!;
    const s1 = postArcs[bay + 1]!;
    if (s1 - s0 <= DUPLICATE_EPSILON) continue;
    const bayStations = stationsBetween(stations, s0, s1);
    for (const profile of [topRailProfile, bottomRailProfile]) {
      loftProfile(builder, bayStations, profile);
      capProfile(builder, bayStations[0]!, profile, 'start');
      capProfile(builder, bayStations[bayStations.length - 1]!, profile, 'end');
    }
    for (const offset of planBayPickets(s1 - s0)) {
      const station = stationAt(stations, s0 + offset);
      addAxisBox(
        builder, station.point, station.tangent, s0 + offset,
        IRON_FENCE_PICKET_SIZE / 2, IRON_FENCE_PICKET_SIZE / 2,
        picketBottom, picketTop, { topCap: false },
      );
    }
  }
  if (builder.empty) throw new Error('铁艺围栏几何为空');
  return builder.toGeometry();
}

/* ------------------------------ 生成入口 ------------------------------ */

interface WallBuildParams {
  height: number;
  thickness: number;
  postSpacing: number;
}

function resolveWallParams(path: ParkPath, recipe: WallPresetRecipe): WallBuildParams {
  const height = path.params.height ?? recipe.defaultHeight;
  const thickness = path.params.width;
  const postSpacing = path.params.postSpacing ?? recipe.defaultPostSpacing ?? 2.5;
  if (!(height > 0) || !(thickness > 0) || !(postSpacing > 0)) {
    throw new Error(`围墙参数非法：height=${height} thickness=${thickness} postSpacing=${postSpacing}`);
  }
  return { height, thickness, postSpacing };
}

/**
 * 生成围墙 artifact（单几何构造类）：一个 owner（一条 wall 路径）一个
 * `wall` artifact——实体围墙或铁艺围栏的完整几何，role 走单源
 * MATERIAL_ROLES.wall、preset 随行驱动材质视觉。
 */
export function buildWallArtifacts(path: ParkPath): SingleGeometryArtifact[] {
  if (path.category !== 'wall') {
    throw new Error(`围墙生成只接受 wall 类别路径，实际 ${path.category}`);
  }
  if (path.points.length < 2) {
    throw new Error('围墙路径至少需要两个点');
  }
  const recipe = wallPresetOf(path.preset);
  const params = resolveWallParams(path, recipe);
  const geometry = recipe.id === 'solid-wall'
    ? buildSolidWallGeometry(path.points, params.thickness, params.height)
    : buildIronFenceGeometry(path.points, params.thickness, params.height, params.postSpacing);
  const data = bufferGeometryToData(geometry);
  geometry.dispose();
  return [{
    id: 'wall',
    role: MATERIAL_ROLES.wall,
    geometry: data,
    preset: recipe.id,
  }];
}
