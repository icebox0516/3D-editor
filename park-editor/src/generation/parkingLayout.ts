import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { GeneratedArtifact, SingleGeometryArtifact } from '../domain/generation';
import { MATERIAL_ROLES } from '../domain/generation';
import { pointInPolygon, segmentsIntersect } from '../domain/polygon';
import type { Region, Vec2 } from '../domain/project';
import { bufferGeometryToData } from '../assets/geometryData';
import { ROAD_SURFACE_Y } from './roadNetwork';

/**
 * 停车场布局（计划 Task 11，纯函数＋Worker 侧 builder）。
 *
 * `layoutParking(outline, params)` 是与渲染无关的纯几何推导：内缩边距 → 主轴
 * 条带切分 → 排/通道交替 → 车位填充 → 降级规则。算法约定：
 *
 * - **布局坐标系**：主排列方向 0°＝排沿设计 X 轴延伸、沿 Y 轴堆叠；90°＝排沿
 *   设计 Y 轴（内部做轴交换，无三角函数误差，两方向逐位可手算）。
 * - **模块（module）**：排/通道交替的重复单元。单排＝车位条带＋通道
 *   （md＋aisle）；双排＝车位＋通道＋车位（闭端朝模块外侧、背靠背，2·md＋aisle）。
 *   模块从内缩矩形底边起逐个铺设，余量留在顶边（确定性）。
 * - **车位角度 θ**（车位长轴与排方向的夹角，0＝平行）：车位矩形 2.5×5.5 旋转 θ
 *   后恰好内切于「间距 s × 条带深 md」的槽位：
 *   md＝w·cosθ＋d·sinθ（条带深度）、s＝w·sinθ＋d·cosθ（沿排间距）。
 *   θ＝90° 退化为垂直停车（md＝d、s＝w），θ＝0 退化为平行停车（md＝w、s＝d）。
 * - **降级规则**：放不下完整模块时零车位提示不生成（不出半截排）；轮廓内放不
 *   下的车位整位剔除（不出半截车位），通道面保留（减车位保通道）。
 * - **seed 边界**：布局完全与 seed 无关；seed 只进入标线噪声
 *   （{@link parkingMarkingJitter}，±2cm 级线长扰动）。
 */

/** 铺装顶面高度（m）＝道路路面单源（停车接道路无台阶，与广场同约定）。 */
export const PARKING_SURFACE_Y = ROAD_SURFACE_Y;
/** 标线中心高度（m）：铺装面之上薄漆层，避免与路面共面闪烁。 */
export const PARKING_MARK_Y = ROAD_SURFACE_Y + 0.012;
/** 标线漆厚（m）。 */
export const PARKING_MARK_THICKNESS = 0.012;
/** 标线线宽（m）：白色停车位划线常用 10cm。 */
export const PARKING_MARK_LINE_WIDTH = 0.1;
/** 角位括线臂长（m）：闭端两角 L 形短线。 */
export const PARKING_MARK_BRACKET_ARM = 0.6;
/** 标线噪声幅度（m）：seed 驱动的线长扰动上限。 */
export const PARKING_MARK_JITTER = 0.02;

/** 停车两预设（与 editorStore REGION_PRESET_CATALOG parking 预设一致）。 */
const PARKING_PRESETS = ['asphalt-marked', 'paving-only'] as const;
type ParkingPreset = (typeof PARKING_PRESETS)[number];

function parseParkingPreset(preset: string): ParkingPreset {
  const value = PARKING_PRESETS.find((candidate) => candidate === preset);
  if (!value) throw new Error(`未知停车预设：${preset}`);
  return value;
}

/** 布局参数（全部可选字段由 {@link PARKING_PARAM_DEFAULTS} 补齐）。 */
export interface ParkingLayoutParams {
  /** 车位角度（度）：90 垂直 / 60 / 45 / 0 平行。 */
  parkingAngle: number;
  /** 单双排：1 单排 / 2 双排（背靠背）。 */
  parkingRows: number;
  /** 主排列方向（度）：0 排沿 X / 90 排沿 Y。 */
  parkingDirection: number;
  /** 边距（m）：轮廓内缩。 */
  parkingMargin: number;
  /** 车位宽（m，沿排向尺寸）。 */
  stallWidth: number;
  /** 车位深（m，车位长轴尺寸）。 */
  stallDepth: number;
  /** 通道宽（m）。 */
  aisleWidth: number;
}

/** 参数默认（计划 Task 11：车位 2.5×5.5m、通道 6m、90° 双排）。 */
export const PARKING_PARAM_DEFAULTS: Required<ParkingLayoutParams> = {
  parkingAngle: 90,
  parkingRows: 2,
  parkingDirection: 0,
  parkingMargin: 0.5,
  stallWidth: 2.5,
  stallDepth: 5.5,
  aisleWidth: 6,
};

/** 数值参数夹取域（UI 输入与持久化值归一，避免逐处硬编码）。 */
export const PARKING_PARAM_LIMITS = {
  parkingMargin: { min: 0, max: 5 },
  stallWidth: { min: 2, max: 4 },
  stallDepth: { min: 4.5, max: 7 },
  aisleWidth: { min: 4, max: 10 },
} as const;

const VALID_ANGLES = new Set([0, 45, 60, 90]);
const VALID_DIRECTIONS = new Set([0, 90]);

/** 单个车位（设计坐标）。 */
export interface ParkingStall {
  /** 排序号（沿堆叠轴全局递增）。 */
  row: number;
  /** 排内序号。 */
  index: number;
  center: Vec2;
  /** 四角（设计坐标、CCW）。 */
  corners: [Vec2, Vec2, Vec2, Vec2];
  /** 闭端边中点（划线角位所在端；开侧朝相邻通道）。 */
  closedEnd: Vec2;
  /** 闭端边两角（标线角位与侧线起点）。 */
  closedCorners: [Vec2, Vec2];
  /** 闭端→开侧单位向量（标线沿线方向）。 */
  axis: Vec2;
  /** 车位长轴线方向（弧度，设计坐标；线方向 mod π）。 */
  angleRad: number;
  width: number;
  depth: number;
  /** 闭端→开侧的沿线跨度（m）：垂直/斜列＝车位深、平行＝车位宽（标线侧线长）。 */
  axisSpan: number;
}

/** 通道面（内缩布局坐标系下的轴对齐矩形，映射回设计坐标仍轴对齐）。 */
export interface ParkingAisle {
  index: number;
  rect: { min: Vec2; max: Vec2 };
}

export interface ParkingStats { stalls: number; rows: number; aisles: number }

export interface ParkingResult {
  stalls: ParkingStall[];
  aisles: ParkingAisle[];
  stats: ParkingStats;
  /** 降级标记：有车位被剔除或完全放不下时为真。 */
  degraded: boolean;
  /** 因轮廓不完整被剔除的车位数。 */
  droppedStalls: number;
  /** 降级提示（无降级为 null）。 */
  hint: string | null;
}

function validateParams(filled: Required<ParkingLayoutParams>): void {
  if (!VALID_ANGLES.has(filled.parkingAngle)) {
    throw new Error(`停车角度只支持 0/45/60/90 度（0＝平行），实际 ${filled.parkingAngle}`);
  }
  if (filled.parkingRows !== 1 && filled.parkingRows !== 2) {
    throw new Error(`停车排布只支持单排（1）/双排（2），实际 ${filled.parkingRows}`);
  }
  if (!VALID_DIRECTIONS.has(filled.parkingDirection)) {
    throw new Error(`主排列方向只支持 0/90 度，实际 ${filled.parkingDirection}`);
  }
  if (!(filled.stallWidth > 0) || !(filled.stallDepth > 0)) {
    throw new Error(`车位尺寸必须为正（宽 ${filled.stallWidth}×深 ${filled.stallDepth}）`);
  }
  if (!(filled.aisleWidth > 0)) {
    throw new Error(`通道宽度必须为正，实际 ${filled.aisleWidth}`);
  }
  if (!(filled.parkingMargin >= 0)) {
    throw new Error(`边距不能为负，实际 ${filled.parkingMargin}`);
  }
}

/** 点到线段距离（ containment 容差用）。 */
function distanceToSegment(point: Vec2, a: Vec2, b: Vec2): number {
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const lengthSquared = abx * abx + aby * aby;
  if (lengthSquared === 0) return Math.hypot(point.x - a.x, point.y - a.y);
  const t = Math.min(1, Math.max(0, ((point.x - a.x) * abx + (point.y - a.y) * aby) / lengthSquared));
  return Math.hypot(point.x - (a.x + abx * t), point.y - (a.y + aby * t));
}

const CONTAINMENT_EPSILON = 1e-6;

/**
 * 车位矩形是否完整落在轮廓内：四角收缩 1e-6 后内测试（贴边算内）＋边不与
 * 轮廓边相交（凹口跨切剔除）。半截车位在此被整位拒绝。
 */
function rectangleInsidePolygon(corners: ReadonlyArray<Vec2>, outline: ReadonlyArray<Vec2>): boolean {
  const cx = (corners[0]!.x + corners[1]!.x + corners[2]!.x + corners[3]!.x) / 4;
  const cy = (corners[0]!.y + corners[1]!.y + corners[2]!.y + corners[3]!.y) / 4;
  const shrunk = corners.map((corner) => {
    const dx = cx - corner.x;
    const dy = cy - corner.y;
    const length = Math.hypot(dx, dy);
    if (length === 0) return { x: cx, y: cy };
    return { x: corner.x + (dx / length) * CONTAINMENT_EPSILON, y: corner.y + (dy / length) * CONTAINMENT_EPSILON };
  });
  for (const point of shrunk) {
    let onBoundary = false;
    for (let i = 0; i < outline.length; i += 1) {
      const a = outline[i]!;
      const b = outline[(i + 1) % outline.length]!;
      if (distanceToSegment(point, a, b) <= 1e-7) {
        onBoundary = true;
        break;
      }
    }
    if (!onBoundary && !pointInPolygon(point, outline)) return false;
  }
  for (let i = 0; i < 4; i += 1) {
    const a = shrunk[i]!;
    const b = shrunk[(i + 1) % 4]!;
    for (let j = 0; j < outline.length; j += 1) {
      const p = outline[j]!;
      const q = outline[(j + 1) % outline.length]!;
      if (segmentsIntersect(a, b, p, q)) return false;
    }
  }
  return true;
}

/** 模块与车位投影尺寸（角度 θ 的解析几何，见模块头注释）。 */
function projectionOf(angleDeg: number, width: number, depth: number): { moduleDepth: number; pitch: number } {
  const theta = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  return {
    moduleDepth: width * cos + depth * sin,
    pitch: width * sin + depth * cos,
  };
}

/** floor(x) with tiny tolerance：容忍浮点尘埃（如 18/18 的表示误差）。 */
function floorTolerant(value: number): number {
  return Math.floor(value + 1e-9);
}

/**
 * 停车场布局纯函数：内缩边距→主轴条带切分→排/通道交替→车位填充→降级。
 * 布局与 seed 无关（seed 只进标线噪声）；统计数字与列表严格一致。
 */
export function layoutParking(
  outline: ReadonlyArray<Vec2>,
  params: Partial<ParkingLayoutParams> = {},
): ParkingResult {
  if (outline.length < 3) throw new Error('停车布局轮廓至少需要 3 个顶点');
  const filled: Required<ParkingLayoutParams> = { ...PARKING_PARAM_DEFAULTS, ...params };
  validateParams(filled);

  // 布局坐标系：90° 方向＝交换设计轴（排沿设计 Y）。
  const swap = filled.parkingDirection === 90;
  const toLayout = (point: Vec2): Vec2 => (swap ? { x: point.y, y: point.x } : point);
  const toDesign = (point: Vec2): Vec2 => (swap ? { x: point.y, y: point.x } : point);

  // 内缩边距：布局坐标系 AABB 收缩 margin。
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const raw of outline) {
    const point = toLayout(raw);
    minX = Math.min(minX, point.x);
    maxX = Math.max(maxX, point.x);
    minY = Math.min(minY, point.y);
    maxY = Math.max(maxY, point.y);
  }
  const x0 = minX + filled.parkingMargin;
  const x1 = maxX - filled.parkingMargin;
  const y0 = minY + filled.parkingMargin;
  const y1 = maxY - filled.parkingMargin;
  const alongWidth = x1 - x0;
  const stackDepth = y1 - y0;

  const { moduleDepth, pitch } = projectionOf(filled.parkingAngle, filled.stallWidth, filled.stallDepth);
  const rowsPerModule = filled.parkingRows;
  const moduleHeight = rowsPerModule * moduleDepth + filled.aisleWidth;

  // 降级提示按实际失败原因分岔（评审处置⑤）：沿排宽度不足说宽度、进深不足
  // 说进深，数字与原因一致（宽度不足时「进深可用 X m」与失败无关、误导排障）。
  const widthInsufficient = alongWidth < pitch;
  const empty: ParkingResult = {
    stalls: [], aisles: [], stats: { stalls: 0, rows: 0, aisles: 0 },
    degraded: true, droppedStalls: 0,
    hint: widthInsufficient
      ? `场地过窄，无法放下整排车位（不出半截车位；当前需要 ${pitch.toFixed(2)}m 沿排宽度，内缩后可用 ${Math.max(0, alongWidth).toFixed(2)}m）`
      : `场地过小，无法生成完整停车模块（不出半截车位；当前需要 ${moduleHeight.toFixed(2)}m 进深，内缩后可用 ${Math.max(0, stackDepth).toFixed(2)}m）`,
  };
  if (widthInsufficient || stackDepth < moduleHeight) return empty;

  const stalls: ParkingStall[] = [];
  const aisles: ParkingAisle[] = [];
  const moduleCount = floorTolerant(stackDepth / moduleHeight);
  const stallsPerRow = floorTolerant(alongWidth / pitch);
  // 车位居中铺设（余量两侧均分，确定性）。
  const stallOffset = (alongWidth - stallsPerRow * pitch) / 2;

  // 主轴条带切分：模块从底边（y0）起铺设，余量留顶。模块内部＝排/通道/排
  // （单排只有首排）：通道居中、两侧排开侧朝通道，闭端朝模块外侧——相邻模块
  // 的闭端在模块边界背靠背相接。
  const theta = (filled.parkingAngle * Math.PI) / 180;
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  // 布局系车位轴：v̂＝长轴、û＝短轴。闭端边（背离通道的外侧边）法向：
  // 斜列/垂直（θ≥45°）＝±v̂（车位端面），平行（θ＝0°）＝±û（车位长边）。
  const parallel = filled.parkingAngle === 0;
  const depthAxisLayout = parallel ? { x: -sin, y: cos } : { x: cos, y: sin };
  const halfW = filled.stallWidth / 2;
  const halfD = filled.stallDepth / 2;
  const closedOffset = parallel ? halfW : halfD;

  let rowIndex = 0;
  for (let module = 0; module < moduleCount; module += 1) {
    const moduleY = y0 + module * moduleHeight;
    for (let rowInModule = 0; rowInModule < rowsPerModule; rowInModule += 1) {
      const rowY = moduleY + rowInModule * (moduleDepth + filled.aisleWidth);
      const closedAtTop = rowInModule === 1;
      for (let i = 0; i < stallsPerRow; i += 1) {
        const slotX = x0 + stallOffset + i * pitch;
        const centerLayout = {
          x: slotX + pitch / 2,
          y: rowY + moduleDepth / 2,
        };
        const cornersLayout = [
          { x: centerLayout.x + halfW * -sin + halfD * cos, y: centerLayout.y + halfW * cos + halfD * sin },
          { x: centerLayout.x + halfW * -sin - halfD * cos, y: centerLayout.y + halfW * cos - halfD * sin },
          { x: centerLayout.x - halfW * -sin - halfD * cos, y: centerLayout.y - halfW * cos - halfD * sin },
          { x: centerLayout.x - halfW * -sin + halfD * cos, y: centerLayout.y - halfW * cos + halfD * sin },
        ];
        // 设计坐标恒 CCW：90° 方向的 toDesign 轴交换是反射（det＝−1，布局系
        // CCW 经交换变 CW），swap 时反转角序恢复逆时针（评审处置①）。
        const orderedLayout = swap ? [...cornersLayout].reverse() : cornersLayout;
        const corners: [Vec2, Vec2, Vec2, Vec2] = [
          toDesign(orderedLayout[0]!), toDesign(orderedLayout[1]!),
          toDesign(orderedLayout[2]!), toDesign(orderedLayout[3]!),
        ];
        const center = toDesign(centerLayout);
        const closedSign = closedAtTop ? 1 : -1;
        const closedLayout = {
          x: centerLayout.x + closedSign * closedOffset * depthAxisLayout.x,
          y: centerLayout.y + closedSign * closedOffset * depthAxisLayout.y,
        };
        const closedEnd = toDesign(closedLayout);
        // 闭端边：沿边方向（深度方向旋转 90°）、半长与 closedOffset 互补。
        const edgeDirLayout = { x: -depthAxisLayout.y, y: depthAxisLayout.x };
        const edgeHalf = parallel ? halfD : halfW;
        const closedCorners: [Vec2, Vec2] = [
          toDesign({
            x: closedLayout.x + edgeHalf * edgeDirLayout.x,
            y: closedLayout.y + edgeHalf * edgeDirLayout.y,
          }),
          toDesign({
            x: closedLayout.x - edgeHalf * edgeDirLayout.x,
            y: closedLayout.y - edgeHalf * edgeDirLayout.y,
          }),
        ];
        // 闭端→开侧单位向量（标线方向）与沿线跨度。
        const axisRaw = toDesign({
          x: -closedSign * depthAxisLayout.x,
          y: -closedSign * depthAxisLayout.y,
        });
        const axisLength = Math.hypot(axisRaw.x, axisRaw.y);
        const axis = { x: axisRaw.x / axisLength, y: axisRaw.y / axisLength };
        const axisDesign = { x: swap ? sin : cos, y: swap ? cos : sin };
        stalls.push({
          row: rowIndex, index: i, center, corners, closedEnd, closedCorners, axis,
          angleRad: Math.atan2(axisDesign.y, axisDesign.x),
          width: filled.stallWidth, depth: filled.stallDepth,
          axisSpan: closedOffset * 2,
        });
      }
      rowIndex += 1;
    }
    const aisleMinLayout = { x: x0, y: moduleY + moduleDepth };
    const aisleMaxLayout = { x: x1, y: aisleMinLayout.y + filled.aisleWidth };
    aisles.push({
      index: module,
      rect: {
        min: { x: Math.min(toDesign(aisleMinLayout).x, toDesign(aisleMaxLayout).x), y: Math.min(toDesign(aisleMinLayout).y, toDesign(aisleMaxLayout).y) },
        max: { x: Math.max(toDesign(aisleMinLayout).x, toDesign(aisleMaxLayout).x), y: Math.max(toDesign(aisleMinLayout).y, toDesign(aisleMaxLayout).y) },
      },
    });
  }

  // 降级：整位剔除放不下的车位（不出半截车位），通道面保留（保通道）。
  const retained: ParkingStall[] = [];
  let dropped = 0;
  for (const stall of stalls) {
    if (rectangleInsidePolygon(stall.corners, outline)) retained.push(stall);
    else dropped += 1;
  }
  const rowsWithStalls = new Set(retained.map((stall) => stall.row)).size;
  const degraded = retained.length === 0 || dropped > 0;
  let hint: string | null = null;
  if (retained.length === 0) {
    // 到这里两维均已放得下模块（否则已提前返回）：零保留只可能全部被轮廓
    // 剔除——按形状受限提示（不引用 empty.hint 的尺寸文案，避免原因错配）。
    hint = '车位无法完整落入场地轮廓，未生成车位（不出半截车位）';
  } else if (dropped > 0) {
    hint = `场地形状受限，已减 ${dropped} 个车位保通道（不出半截车位）`;
  }
  return {
    stalls: retained,
    aisles: retained.length === 0 ? [] : aisles,
    stats: { stalls: retained.length, rows: rowsWithStalls, aisles: retained.length === 0 ? 0 : aisles.length },
    degraded,
    droppedStalls: dropped,
    hint,
  };
}

/**
 * 从区域设计源解析布局参数（缺省补齐＋域内夹取＋非法枚举回落默认）：
 * ContextPanel 统计面板与 Worker builder 共用，保证两侧数字一致。
 */
export function parkingParamsOf(region: Region): Required<ParkingLayoutParams> {
  const requested = region.params;
  const clamp = (value: number | undefined, limits: { min: number; max: number }, fallback: number): number => {
    const base = typeof value === 'number' && Number.isFinite(value) ? value : fallback;
    return Math.min(limits.max, Math.max(limits.min, base));
  };
  return {
    parkingAngle: typeof requested.parkingAngle === 'number' && VALID_ANGLES.has(requested.parkingAngle)
      ? requested.parkingAngle
      : PARKING_PARAM_DEFAULTS.parkingAngle,
    parkingRows: requested.parkingRows === 1 || requested.parkingRows === 2
      ? requested.parkingRows
      : PARKING_PARAM_DEFAULTS.parkingRows,
    parkingDirection: typeof requested.parkingDirection === 'number' && VALID_DIRECTIONS.has(requested.parkingDirection)
      ? requested.parkingDirection
      : PARKING_PARAM_DEFAULTS.parkingDirection,
    parkingMargin: clamp(requested.parkingMargin, PARKING_PARAM_LIMITS.parkingMargin, PARKING_PARAM_DEFAULTS.parkingMargin),
    stallWidth: clamp(requested.stallWidth, PARKING_PARAM_LIMITS.stallWidth, PARKING_PARAM_DEFAULTS.stallWidth),
    stallDepth: clamp(requested.stallDepth, PARKING_PARAM_LIMITS.stallDepth, PARKING_PARAM_DEFAULTS.stallDepth),
    aisleWidth: clamp(requested.aisleWidth, PARKING_PARAM_LIMITS.aisleWidth, PARKING_PARAM_DEFAULTS.aisleWidth),
  };
}

// ── 标线几何（白线/角位；seed 只影响噪声不影响布局） ─────────────────────────

/** 确定性标线噪声：seed＋盐 → [-1, 1)。布局不消费本函数。 */
export function parkingMarkingJitter(seed: number, salt: number): number {
  let h = (seed ^ Math.imul(salt + 1, 0x9e3779b1)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35) >>> 0;
  h = (h ^ (h >>> 16)) >>> 0;
  return (h / 0xffffffff) * 2 - 1;
}

/** 铺装顶面：ShapeGeometry（UV＝设计坐标＝世界米，同广场约定）。 */
function buildParkingSurfaceGeometry(outline: ReadonlyArray<Vec2>): THREE.BufferGeometry {
  const shape = new THREE.Shape(outline.map((point) => new THREE.Vector2(point.x, point.y)));
  const top = new THREE.ShapeGeometry(shape);
  top.rotateX(-Math.PI / 2); // 设计 (x, y) → 世界 (x, 0, -y)
  top.translate(0, PARKING_SURFACE_Y, 0);
  top.clearGroups();
  top.addGroup(0, top.index!.count, 0);
  return top;
}

/** 设计坐标细长线段 → 世界坐标漆条 BoxGeometry（中心 MARK_Y）。 */
function markingBar(from: Vec2, to: Vec2): THREE.BufferGeometry {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  const bar = new THREE.BoxGeometry(length, PARKING_MARK_THICKNESS, PARKING_MARK_LINE_WIDTH);
  bar.rotateY(Math.atan2(dy, dx));
  bar.translate((from.x + to.x) / 2, PARKING_MARK_Y, -(from.y + to.y) / 2);
  return bar;
}

/**
 * 标线几何：每车位两条侧线（相邻车位共享线去重）＋闭端两角 L 形角位短线；
 * 线长按 seed 加 ±2cm 噪声（worn 划线读向）。布局几何不进本函数。
 */
export function buildParkingMarkings(layout: ParkingResult, seed: number): THREE.BufferGeometry | null {
  if (layout.stalls.length === 0) return null;
  const bars: THREE.BufferGeometry[] = [];
  const sideLineKeys = new Set<string>();
  let salt = 0;
  const jitterLength = (span: number): number => span + parkingMarkingJitter(seed, salt++) * PARKING_MARK_JITTER;
  for (const stall of layout.stalls) {
    const [cornerA, cornerB] = stall.closedCorners;
    // 闭端边沿方向（角位横臂用）。
    const edgeLength = Math.hypot(cornerB.x - cornerA.x, cornerB.y - cornerA.y);
    const edgeDir = {
      x: (cornerB.x - cornerA.x) / edgeLength,
      y: (cornerB.y - cornerA.y) / edgeLength,
    };
    // 侧线：闭端角 → 沿开侧方向全长（共享线按闭端角 1e-6 网格键去重）。
    for (const corner of [cornerA, cornerB]) {
      const key = `${Math.round(corner.x * 1e6)},${Math.round(corner.y * 1e6)}`;
      if (sideLineKeys.has(key)) continue;
      sideLineKeys.add(key);
      const length = jitterLength(stall.axisSpan);
      bars.push(markingBar(corner, {
        x: corner.x + stall.axis.x * length,
        y: corner.y + stall.axis.y * length,
      }));
    }
    // 角位：闭端两角各一条 L 形短线（沿开侧＋沿闭端边向车位内）。
    for (const [corner, inward] of [[cornerA, edgeDir], [cornerB, {
      x: -edgeDir.x, y: -edgeDir.y,
    }] as const]) {
      const alongArm = jitterLength(PARKING_MARK_BRACKET_ARM);
      const crossArm = jitterLength(PARKING_MARK_BRACKET_ARM);
      bars.push(markingBar(corner, {
        x: corner.x + stall.axis.x * alongArm,
        y: corner.y + stall.axis.y * alongArm,
      }));
      bars.push(markingBar(corner, {
        x: corner.x + inward.x * crossArm,
        y: corner.y + inward.y * crossArm,
      }));
    }
  }
  if (bars.length === 0) return null;
  const merged = mergeGeometries(bars, false);
  for (const bar of bars) bar.dispose();
  if (!merged) throw new Error('停车标线几何合并失败');
  merged.clearGroups();
  merged.addGroup(0, merged.index!.count, 0);
  return merged;
}

/**
 * 生成停车场 artifacts：铺装面（role paving，preset 随行驱动沥青材质）＋
 * 标线（role parkingMark，仅 asphalt-marked 预设；仅铺装可关闭标线）。
 */
export function buildParkingRegion(region: Region, preset: string): GeneratedArtifact[] {
  const parkingPreset = parseParkingPreset(preset);
  const surfaceGeometry = buildParkingSurfaceGeometry(region.outline);
  const surface: SingleGeometryArtifact = {
    id: `parking:${region.id}:surface`,
    role: MATERIAL_ROLES.paving,
    geometry: bufferGeometryToData(surfaceGeometry),
    preset: parkingPreset,
  };
  surfaceGeometry.dispose();
  if (parkingPreset === 'paving-only') return [surface];

  const layout = layoutParking(region.outline, parkingParamsOf(region));
  const markingsGeometry = buildParkingMarkings(layout, region.seed);
  if (!markingsGeometry) return [surface];
  const markings: SingleGeometryArtifact = {
    id: `parking:${region.id}:markings`,
    role: MATERIAL_ROLES.parkingMark,
    geometry: bufferGeometryToData(markingsGeometry),
    preset: parkingPreset,
  };
  markingsGeometry.dispose();
  return [surface, markings];
}
