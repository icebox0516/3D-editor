import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { ParkPath, Vec2 } from '../domain/project';
import { MATERIAL_ROLES, type GeneratedArtifact } from '../domain/generation';
import { bufferGeometryToData } from '../assets/geometryData';
import { mulberry32, hashCell } from '../assets/legacy/core/random';
import { morphSeedOf } from '../assets/legacy/shapeFamily';
import { buildAssetLods } from '../assets/geometryRegistry';
import { ASSET_CATALOG, availableLevelsOf } from '../assets/catalog';
import { emitCardSpatial } from '../assets/legacy/tree/shared/cardEmit';
import { EUONYMUS_CARD_V_DOMAINS } from '../assets/legacy/tree/euonymus/materialDomains';
import { computeWallStations } from './wallPath';

/**
 * 绿篱两预设（计划 Task 8）：连续修剪绿篱＋有机绿篱带。
 *
 * - `formal-hedge` 连续修剪绿篱＝沿路径连续植物体（Worker 生成，非实例资产）：
 *   包络＝高度×厚度带噪声（低频 ±6%/±4% 呼吸——修剪面轻微起伏，非刚性
 *   棱柱），闭截面（顶部倒角）沿 miter 站位放样——分段间共享站位顶点
 *   （无缝隙）、全部截面落地 y=0（无悬空）、端头以截面多边形收边、转角由
 *   miter 斜接自然闭合（外角尖/内角收口，wallPath 同构）；表面＝叶卡壳层
 *   （emitCardSpatial 复用 legacy/ 卡发射器，uv v 域沿冬青卫矛叶卡冻结域
 *   [0, 5.95]——材质侧 role hedge 复用 euonymus clipped 卡材质，卡数随密度
 *   参数线性）；几何两材质组〔0＝致密内膛填充、1＝叶卡壳层〕。
 * - `organic-band` 有机绿篱带＝沿路资产轨道散布冬青卫矛（Task 8a 迁移资产，
 *   default 自然圆丛卡）实例：双行错位（{@link planOrganicBandPlacements}——
 *   总数 round(长度×密度)、行 1 相位落后行 0 半个行距）＋密度参数；实例表
 *   走 Task 3 分块实例池（scatter 标记＋catalog 声明全档 lods），role 沿
 *   实例源语义 `plant`；高度参数＝株高目标（uniform 缩放＝height/参考株高）、
 *   厚度参数＝双行带宽度（行心 ±width/2）、全部实例落地 y=0。
 *
 * 设计坐标 `(x, y)` → 世界 `(x, 高度, -y)`（与 roadNetwork/wallPath 同映射）。
 * 不参与路网：道路网络生成只消费 road 类别路径，绿篱路径经独立 owner
 * `path-network:hedge:<id>` 逐条生成。生成器不写本地材质角色字面量（role
 * 单源 MATERIAL_ROLES，2026-11-20 裁定）。
 */

export type HedgePresetId = 'formal-hedge' | 'organic-band';

export interface HedgePresetRecipe {
  id: HedgePresetId;
  /** UI 展示名（ContextPanel 下拉）。 */
  label: string;
  /** 默认高度（m）：formal-hedge＝绿篱体高；organic-band＝株高目标。 */
  defaultHeight: number;
  /** 默认厚度（m）：formal-hedge＝绿篱体厚；organic-band＝双行带宽度。 */
  defaultThickness: number;
  /**
   * 默认密度：formal-hedge＝叶卡面密度倍率（1＝基准 0.22m 弧长步距）；
   * organic-band＝线性密度（株/m，双行合计）。
   */
  defaultDensity: number;
}

/** 绿篱预设目录（绘制/属性面下拉顺序；首项为默认预设）。 */
export const HEDGE_PRESET_CATALOG: readonly HedgePresetRecipe[] = [
  {
    id: 'formal-hedge', label: '连续修剪绿篱',
    defaultHeight: 0.9, defaultThickness: 0.5, defaultDensity: 1,
  },
  {
    id: 'organic-band', label: '有机绿篱带',
    defaultHeight: 1.1, defaultThickness: 0.8, defaultDensity: 1.2,
  },
];

/** 按目录派生的 id→配方表。 */
export const HEDGE_PRESETS: Record<HedgePresetId, HedgePresetRecipe> = Object.fromEntries(
  HEDGE_PRESET_CATALOG.map((preset) => [preset.id, preset]),
) as Record<HedgePresetId, HedgePresetRecipe>;

/** 默认预设（绘制入口缺省）。 */
export const DEFAULT_HEDGE_PRESET: HedgePresetId = 'formal-hedge';

export function isHedgePreset(value: string): value is HedgePresetId {
  return value in HEDGE_PRESETS;
}

/** 解析预设配方；未知预设显式报错（Worker 失败保留旧画面）。 */
export function hedgePresetOf(preset: string): HedgePresetRecipe {
  const recipe = HEDGE_PRESETS[preset as HedgePresetId];
  if (!recipe) throw new Error(`未知绿篱预设：${preset}`);
  return recipe;
}

/* ------------------------------ 构造常量 ------------------------------ */

/** organic-band 实例资产（Task 8a 迁移冬青卫矛——中篱语义形态来源）。 */
export const HEDGE_ORGANIC_ASSET_ID = 'asset_shrub_euonymus';
/**
 * 参考株高（m）：迁移候选表口径「1.1m 级致密满丛」（slot-0 heightDomain 域
 * 中值同源）；organic-band 高度参数＝株高目标，uniform 缩放＝height/该值。
 */
export const HEDGE_ORGANIC_ASSET_HEIGHT = 1.1;
/** organic-band 实例卡＝default 自然圆丛（organic 读向；clipped 归 formal 视觉）。 */
const HEDGE_ORGANIC_PRESET = 'default';
/** organic-band 密度缺省（参数缺省回退值＝预设配方 defaultDensity）。 */
const BAND_DENSITY_FALLBACK = 1.2;

/** 包络放样弧长步距（m）：噪声主波长 1.2m 的 1/3，包络连续无折感。 */
export const FORMAL_HEDGE_BODY_STEP = 0.4;
/** 叶卡采样基准弧长步距（m）：密度 1 的步距（密度倍率线性收紧，限幅 0.04–0.5）；
 *  0.1m×卡条宽 0.042–0.06 ≈ 50% 沿向覆盖＋行向重叠——修剪面近满覆盖的叶幕读向。 */
export const FORMAL_HEDGE_CARD_STEP = 0.1;
/** 包络厚度噪声：低频呼吸 ±6%（波长 1.2m）。 */
const THICKNESS_BREATH = 0.06;
/** 包络高度噪声：低频呼吸 ±4%（波长 1.7m——与厚度不同相）。 */
const HEIGHT_BREATH = 0.04;
/** 顶部倒角半径上限（m）。 */
const TOP_CHAMFER_MAX = 0.15;
const DUPLICATE_EPSILON = 1e-6;

/** 有机带株间缩放抖动带（0.9–1.1×株高目标）。 */
const BAND_SCALE_MIN = 0.9;
const BAND_SCALE_RANGE = 0.2;
/** 有机带横向抖动上限（m）：带内散布（|offset| ≤ width/2＋抖动）。 */
const BAND_LATERAL_JITTER = 0.12;

/* ------------------------------ 站位与噪声 ------------------------------ */

type Vec3 = readonly [number, number, number];
/** wallPath 站位（复用 miter 斜接语义——转角封闭与 roadNetwork/wallPath 同构）。 */
type PathStation = ReturnType<typeof computeWallStations>[number];

/** 确定性 [0,1) 格点散列（包络噪声晶格）。 */
const lattice01 = (seed: number, i: number): number =>
  (hashCell(seed, i, 0x1d17) % 1000000) / 1000000;

/** 平滑 1D 值噪声（smoothstep 插值晶格；seed 流独立于实例 rng）。 */
function noise1(seed: number, s: number, wavelength: number): number {
  const t = s / wavelength;
  const index = Math.floor(t);
  const fraction = t - index;
  const a = lattice01(seed, index);
  const b = lattice01(seed, index + 1);
  const smooth = fraction * fraction * (3 - 2 * fraction);
  return a + (b - a) * smooth;
}

/**
 * 密集站位序列：弧长步距采样＋折点 miter 站位原位保留（转角封闭）。步内
 * 站位取所在段法线（miter=1）；折点沿用 computeWallStations 的角平分向与
 * miter 系数（近 180° 折返由 wallPath WALL_MITER_LIMIT 同值限幅）。
 */
function denseStations(points: ReadonlyArray<Vec2>, step: number): PathStation[] {
  const corners = computeWallStations(points);
  const total = corners[corners.length - 1]!.distance;
  const result: PathStation[] = [corners[0]!];
  let cornerIndex = 1;
  for (let s = step; s < total - DUPLICATE_EPSILON; s += step) {
    // 折点弧长先于采样点时原位推入（miter 站位保持）。
    while (cornerIndex < corners.length - 1 && corners[cornerIndex]!.distance < s - DUPLICATE_EPSILON) {
      result.push(corners[cornerIndex]!);
      cornerIndex += 1;
    }
    const next = corners[cornerIndex]!;
    const previous = corners[cornerIndex - 1]!;
    const span = next.distance - previous.distance;
    const t = span <= DUPLICATE_EPSILON ? 0 : (s - previous.distance) / span;
    result.push({
      point: {
        x: previous.point.x + (next.point.x - previous.point.x) * t,
        y: previous.point.y + (next.point.y - previous.point.y) * t,
      },
      lateral: previous.lateral,
      miter: 1,
      distance: s,
      tangent: previous.tangent,
    });
  }
  for (; cornerIndex < corners.length; cornerIndex += 1) {
    result.push(corners[cornerIndex]!);
  }
  return result;
}

/** 弧长 s 处的插值站位（切向/法向取所在段；叶卡与实例落位推导用）。 */
function stationAt(stations: ReadonlyArray<PathStation>, s: number): PathStation {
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

/** 站位处截面点 (u, y) → 世界坐标（u 沿 lateral×miter 偏移，高度为 y）。 */
function stationPoint(station: PathStation, u: number, y: number): Vec3 {
  const offset = u * station.miter;
  return [station.point.x + station.lateral.x * offset, y, -(station.point.y + station.lateral.y * offset)];
}

/** 侧向单位向量的世界映射（设计 (x,y) → 世界 (x,0,-y)）。 */
const lateralToWorld = (lateral: Vec2): Vec3 => [lateral.x, 0, -lateral.y];

/** 截面轮廓点：(u=侧向偏移 m, y=高度 m)；环序约定顺时针（u 右、y 上）。 */
interface ProfilePoint { u: number; y: number }

/** 平滑噪声包络下的绿篱截面（顶角倒角六边形；底边闭合边放样时跳过）。 */
function formalProfile(thickness: number, height: number, seed: number, s: number): ProfilePoint[] {
  const thicknessScale = 1 + (noise1(seed, s, 1.2) - 0.5) * 2 * THICKNESS_BREATH;
  const heightScale = 1 + (noise1(seed ^ 0x5f35_6495, s, 1.7) - 0.5) * 2 * HEIGHT_BREATH;
  const half = (thickness / 2) * thicknessScale;
  const top = height * heightScale;
  const chamfer = Math.min(half * 0.55, TOP_CHAMFER_MAX, top * 0.25);
  return [
    { u: -half, y: 0 },
    { u: -half, y: top - chamfer },
    { u: -half + chamfer, y: top },
    { u: half - chamfer, y: top },
    { u: half, y: top - chamfer },
    { u: half, y: 0 },
  ];
}

/* ------------------------------ 几何累积器 ------------------------------ */

/**
 * 绿篱几何累积器：内膛体（非索引三角）与叶卡（emitCardSpatial 六顶点卡）
 * 双流累积，最终 mergeGeometries(useGroups=true) 成两材质组
 * 〔0＝内膛、1＝叶卡〕；属性集两侧对齐（内膛 aLeafRand/aBend 恒 0——
 * mergeGeometries 属性集一致约束，euonymus 皮组同法）。全流非索引
 * （两侧 indexed 性一致是 merge 前提）。
 */
class HedgeGeometryBuilder {
  readonly bodyPos: number[] = [];
  readonly bodyNrm: number[] = [];
  readonly bodyUv: number[] = [];
  readonly cardPos: number[] = [];
  readonly cardNrm: number[] = [];
  readonly cardUv: number[] = [];
  readonly cardRand: number[] = [];
  readonly cardBend: number[] = [];

  /** 三角形：几何环绕与法线点积为负时翻转环绕（wallPath 同语义）。 */
  triangle(a: Vec3, b: Vec3, c: Vec3, normal: Vec3, uvs: ReadonlyArray<readonly [number, number]>): void {
    const gx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]);
    const gy = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
    const gz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const dot = gx * normal[0] + gy * normal[1] + gz * normal[2];
    if (dot === 0) return; // 共线退化（噪声包络下 chamfer 边瞬时退化守卫）
    const push = (p: Vec3, uv: readonly [number, number]): void => {
      this.bodyPos.push(p[0], p[1], p[2]);
      this.bodyNrm.push(normal[0], normal[1], normal[2]);
      this.bodyUv.push(uv[0], uv[1]);
    };
    if (dot > 0) {
      push(a, uvs[0]!); push(b, uvs[1]!); push(c, uvs[2]!);
    } else {
      push(a, uvs[0]!); push(c, uvs[2]!); push(b, uvs[1]!);
    }
  }

  /** 四边形（a→b→c→d 环序，期望法线 normal）。 */
  quad(
    a: Vec3, b: Vec3, c: Vec3, d: Vec3, normal: Vec3,
    uvs: ReadonlyArray<readonly [number, number]>,
  ): void {
    this.triangle(a, b, c, normal, [uvs[0]!, uvs[1]!, uvs[2]!]);
    this.triangle(a, c, d, normal, [uvs[0]!, uvs[2]!, uvs[3]!]);
  }

  toGeometry(): THREE.BufferGeometry {
    const body = new THREE.BufferGeometry();
    body.setAttribute('position', new THREE.Float32BufferAttribute(this.bodyPos, 3));
    body.setAttribute('normal', new THREE.Float32BufferAttribute(this.bodyNrm, 3));
    body.setAttribute('uv', new THREE.Float32BufferAttribute(this.bodyUv, 2));
    body.setAttribute('aLeafRand', new THREE.Float32BufferAttribute(
      new Array(this.bodyPos.length / 3).fill(0), 1));
    body.setAttribute('aBend', new THREE.Float32BufferAttribute(
      new Array(this.bodyPos.length / 3).fill(0), 1));
    const cards = new THREE.BufferGeometry();
    cards.setAttribute('position', new THREE.Float32BufferAttribute(this.cardPos, 3));
    cards.setAttribute('normal', new THREE.Float32BufferAttribute(this.cardNrm, 3));
    cards.setAttribute('uv', new THREE.Float32BufferAttribute(this.cardUv, 2));
    cards.setAttribute('aLeafRand', new THREE.Float32BufferAttribute(this.cardRand, 1));
    cards.setAttribute('aBend', new THREE.Float32BufferAttribute(this.cardBend, 1));
    const merged = mergeGeometries([body, cards], true);
    body.dispose();
    cards.dispose();
    if (!merged) throw new Error('绿篱几何合并失败');
    if (merged.groups.length === 2) {
      merged.groups[0]!.materialIndex = 0;
      merged.groups[1]!.materialIndex = 1;
    }
    return merged;
  }
}

/** 沿站位放样逐站位截面（相邻站位同点数轮廓点对点连接；底边闭合边跳过）。 */
function loftProfiles(
  builder: HedgeGeometryBuilder,
  stations: ReadonlyArray<PathStation>,
  profileAt: (station: PathStation) => ProfilePoint[],
): void {
  for (let i = 0; i + 1 < stations.length; i += 1) {
    const from = stations[i]!;
    const to = stations[i + 1]!;
    const edgeLength = to.distance - from.distance;
    if (edgeLength <= DUPLICATE_EPSILON) continue;
    const fromProfile = profileAt(from);
    const worldLateral = lateralToWorld(from.lateral);
    for (let j = 0; j < fromProfile.length; j += 1) {
      const nextIndex = (j + 1) % fromProfile.length;
      if (nextIndex === 0) continue; // 底边贴地不可见，省面防 z-fight
      const a = fromProfile[j]!;
      const b = fromProfile[nextIndex]!;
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

/** 端面收边：截面多边形在 (u, y) 平面三角化后经站位映射（世界退化规避同 wallPath）。 */
function capProfile(
  builder: HedgeGeometryBuilder, station: PathStation, profile: ReadonlyArray<ProfilePoint>,
  direction: 'start' | 'end',
): void {
  const worldTangent: Vec3 = [station.tangent.x, 0, -station.tangent.y];
  const normal: Vec3 = direction === 'start'
    ? [-worldTangent[0], 0, -worldTangent[2]]
    : worldTangent;
  const contour = profile.map((point) => new THREE.Vector2(point.u, point.y));
  const faces = THREE.ShapeUtils.triangulateShape(contour, []);
  for (const [i, j, k] of faces) {
    const a = profile[i]!;
    const b = profile[j]!;
    const c = profile[k]!;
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

/* ------------------------------ 叶卡壳层 ------------------------------ */

/**
 * 卡条宽度（m）与长宽比域：冬青卫矛卡契约＝宽 0.04–0.06 × 长/宽 1.5–2.2 的
 * 叶对列长条（v∈[0,5.95] 沿条高承载 decussate 对生叶对列——euonymusGeometry
 * 卡宽 profile.leafWidthMin/Span 同域）；条高＝宽×aspect ≈ 0.06–0.13m。
 */
const CARD_STRIP_WIDTH = 0.05;
const CARD_STRIP_ASPECT_MIN = 1.5;
const CARD_STRIP_ASPECT_SPAN = 0.7;
/** 侧向卡条列距（m）：条高 0.06–0.13 的列覆盖步距（相邻列重叠防内膛露底）。 */
const CARD_ROW_STEP = 0.06;
/** 侧向卡条外倾量（卡条朝向 = up + outwardH×lean，lean 0.25–0.55——修剪面
 * 朝外上仰的对生叶列读向）。 */
const CARD_SIDE_LEAN_MIN = 0.25;
const CARD_LEAN_SPAN = 0.3;
/** 顶面卡条横向位（×半厚）。 */
const TOP_ROW_OFFSETS = [-0.55, 0, 0.55] as const;
/** 顶面卡条高上限（m）：修剪顶面立叶读向的紧凑出挑（侧面卡条不设此限）。 */
const CARD_TOP_STRIP_MAX_HEIGHT = 0.08;
/** 侧面卡条高上限（m）：宽 0.042–0.06 × aspect 1.5–2.2 的契约上界。 */
const CARD_SIDE_STRIP_MAX_HEIGHT = 0.13;

/**
 * 表面叶卡壳层：沿弧长步距采样站位，侧面向（左右两法向×列距铺满全高）与
 * 顶面向（三条横向位）发射叶卡条；卡片走 emitCardSpatial 空间卡契约
 * （u = 卡内横向 [0,1]、v = 冬青卫矛叶卡冻结域 [0,5.95] 全程沿条高），材质侧
 * 由 role hedge 消费 clipped 卡材质（叶对列 SDF 逐条渲染）。卡数随弧长与密度
 * 线性（步距＝基准/密度，限幅 0.08–0.5），随高度线性（列数＝ceil(top/列距)）。
 */
function emitLeafCards(
  builder: HedgeGeometryBuilder,
  stations: ReadonlyArray<PathStation>,
  thickness: number,
  height: number,
  density: number,
  seed: number,
): void {
  const total = stations[stations.length - 1]!.distance;
  const step = Math.min(0.5, Math.max(0.04, FORMAL_HEDGE_CARD_STEP / Math.max(density, 0.01)));
  const rng = mulberry32(seed ^ 0x7a11_09ce);
  for (let s = step / 2; s < total; s += step) {
    const station = stationAt(stations, s);
    const profile = formalProfile(thickness, height, seed, s);
    const top = profile[2]!.y;
    const half = profile[4]!.u;
    const tangentWorld: Vec3 = [station.tangent.x, 0, -station.tangent.y];
    const lateralWorld = lateralToWorld(station.lateral);
    for (const sideSign of [-1, 1] as const) {
      const outwardH: Vec3 = [lateralWorld[0] * sideSign, 0, lateralWorld[2] * sideSign];
      const rows = Math.max(2, Math.ceil(top / CARD_ROW_STEP));
      for (let row = 0; row < rows; row += 1) {
        const y = top * (row + 0.5) / rows + (rng() - 0.5) * 0.02;
        const u = half * sideSign * (0.9 + rng() * 0.1);
        const root = stationPoint(station, u, Math.max(y, 0.02));
        emitHedgeCard(
          builder, root, tangentWorld, outwardH, rng(),
          Math.max(0, Math.min(1, y / Math.max(top, 1e-6))),
          CARD_SIDE_STRIP_MAX_HEIGHT,
          CARD_SIDE_LEAN_MIN + rng() * CARD_LEAN_SPAN,
        );
      }
    }
    for (const rowOffset of TOP_ROW_OFFSETS) {
      const u = half * rowOffset * (0.85 + rng() * 0.15);
      const root = stationPoint(station, u, top);
      // 顶面卡条近直立微倾（修剪顶面的立叶读向；微倾方向随机）。
      const tilt = rng() * Math.PI * 2;
      const outwardH: Vec3 = [Math.cos(tilt), 0, Math.sin(tilt)];
      emitHedgeCard(
        builder, root, tangentWorld, outwardH, rng(), 1,
        CARD_TOP_STRIP_MAX_HEIGHT, rng() * 0.35,
      );
    }
  }
}

/**
 * 单张叶卡条：根边（v=0 叶对列基）贴包络面沿路径切向铺宽，条高沿
 * up＋outwardH×lean 上仰（outwardH＝单位水平外向）；六顶点空间卡
 * （u = 卡内横向 [0,1]、v = [0,5.95] 沿条高），法线＝卡面法线（材质
 * DoubleSide 双面读向）。
 */
function emitHedgeCard(
  builder: HedgeGeometryBuilder,
  root: Vec3,
  tangentWorld: Vec3,
  outwardH: Vec3,
  cardRand: number,
  heightWeight: number,
  stripHeightMax: number,
  lean: number,
): void {
  const width = CARD_STRIP_WIDTH * (0.85 + ((cardRand * 13.7) % 1) * 0.3);
  const aspect = CARD_STRIP_ASPECT_MIN + ((cardRand * 7.31) % 1) * CARD_STRIP_ASPECT_SPAN;
  const stripHeight = Math.min(width * aspect, stripHeightMax);
  const dir = new THREE.Vector3(
    outwardH[0] * lean,
    1,
    outwardH[2] * lean,
  ).normalize();
  const halfWidth = width / 2;
  const r0 = new THREE.Vector3(
    root[0] - tangentWorld[0] * halfWidth,
    root[1] - tangentWorld[1] * halfWidth,
    root[2] - tangentWorld[2] * halfWidth,
  );
  const r1 = new THREE.Vector3(
    root[0] + tangentWorld[0] * halfWidth,
    root[1] + tangentWorld[1] * halfWidth,
    root[2] + tangentWorld[2] * halfWidth,
  );
  const rise = dir.clone().multiplyScalar(stripHeight);
  const tip0 = r0.clone().add(rise);
  const tip1 = r1.clone().add(rise);
  const along = r1.clone().sub(r0).normalize();
  const faceNormal = along.clone().cross(tip0.clone().sub(r0)).normalize();
  emitCardSpatial(
    builder.cardPos, builder.cardNrm, builder.cardUv, builder.cardRand, builder.cardBend,
    r0, r1, tip0, tip1, faceNormal, cardRand, false,
    EUONYMUS_CARD_V_DOMAINS.leafCard.vBase, EUONYMUS_CARD_V_DOMAINS.leafCard.vTip,
    heightWeight,
  );
}

function buildFormalHedgeGeometry(
  points: ReadonlyArray<Vec2>,
  thickness: number, height: number, density: number, seed: number,
): THREE.BufferGeometry {
  const stations = denseStations(points, FORMAL_HEDGE_BODY_STEP);
  const builder = new HedgeGeometryBuilder();
  const profileAt = (station: PathStation): ProfilePoint[] =>
    formalProfile(thickness, height, seed, station.distance);
  loftProfiles(builder, stations, profileAt);
  capProfile(builder, stations[0]!, profileAt(stations[0]!), 'start');
  capProfile(builder, stations[stations.length - 1]!, profileAt(stations[stations.length - 1]!), 'end');
  emitLeafCards(builder, stations, thickness, height, density, seed);
  if (builder.bodyPos.length === 0) throw new Error('绿篱体几何为空');
  if (builder.cardPos.length === 0) throw new Error('绿篱叶卡壳层为空');
  return builder.toGeometry();
}

/* ------------------------------ 有机绿篱带 ------------------------------ */

/** 双行错位落位计划（弧长 s 与行号；确定性纯函数）。 */
export interface HedgeBandPlacement { s: number; row: 0 | 1 }

/**
 * 有机带落位计划：总数 = max(2, round(长度×密度))，双行均分（奇数时行 0 多
 * 一株），行内等距（相位 0.5 起居中铺排），行 1 相位落后行 0 半个行距
 * （双行错位——两行植株在沿向上交错成带）。
 */
export function planOrganicBandPlacements(length: number, density: number): HedgeBandPlacement[] {
  if (!(length > 0) || !(density > 0)) return [];
  const count = Math.max(2, Math.round(length * density));
  const rowCounts = [Math.ceil(count / 2), Math.floor(count / 2)];
  const placements: HedgeBandPlacement[] = [];
    for (let row = 0; row < 2; row += 1) {
    const perRow = rowCounts[row]!;
    if (perRow === 0) continue;
    const spacing = length / perRow;
    for (let j = 0; j < perRow; j += 1) {
      placements.push({ s: (j + 0.5 + row * 0.5) * spacing, row: row as 0 | 1 });
    }
  }
  return placements;
}

interface BandGroup { seed: number; matrices: number[] }

/**
 * 有机带实例表：双行错位落位＋横向微抖动（hashCell 派生恒定），全部落地
 * y=0；uniform 缩放＝株高目标/参考株高×0.9–1.1 株间抖动；形态槽沿 flowerbed
 * 先例（morphSeedOf 8 槽）分组共享实例源（catalog 声明全档 lods＋scatter）。
 */
function organicBandArtifacts(path: ParkPath): GeneratedArtifact[] {
  const stations = computeWallStations(path.points);
  const total = stations[stations.length - 1]!.distance;
  const density = path.params.density ?? BAND_DENSITY_FALLBACK;
  const placements = planOrganicBandPlacements(total, density);
  const entry = ASSET_CATALOG.find((candidate) => candidate.id === HEDGE_ORGANIC_ASSET_ID);
  if (!entry) throw new Error(`有机绿篱带实例资产不在目录：${HEDGE_ORGANIC_ASSET_ID}`);
  const levels = availableLevelsOf(entry);
  const targetScale = (path.params.height ?? HEDGE_ORGANIC_ASSET_HEIGHT) / HEDGE_ORGANIC_ASSET_HEIGHT;
  const rng = mulberry32(path.seed);
  const groups = new Map<number, BandGroup>();
  placements.forEach((placement, index) => {
    const station = stationAt(stations, placement.s);
    const rowSign = placement.row === 0 ? 1 : -1;
    const jitter = ((hashCell(path.seed, index, placement.row) % 1000) / 1000 - 0.5) * 2 * BAND_LATERAL_JITTER;
    const offsetU = rowSign * (path.params.width / 2) + jitter;
    const point = stationPoint(station, offsetU, 0);
    const rotation = rng() * Math.PI * 2;
    const scale = targetScale * (BAND_SCALE_MIN + rng() * BAND_SCALE_RANGE);
    const matrix = new THREE.Matrix4().compose(
      new THREE.Vector3(point[0], 0, point[2]),
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotation),
      new THREE.Vector3(scale, scale, scale),
    );
    const morphSeed = morphSeedOf(HEDGE_ORGANIC_ASSET_ID, hashCell(path.seed, index, 0) % 8);
    let group = groups.get(morphSeed);
    if (!group) {
      group = { seed: morphSeed, matrices: [] };
      groups.set(morphSeed, group);
    }
    group.matrices.push(...matrix.elements);
  });
  return [...groups.values()].map((group) => ({
    ...buildAssetLods({
      assetId: HEDGE_ORGANIC_ASSET_ID,
      preset: HEDGE_ORGANIC_PRESET,
      seed: group.seed,
    }, levels),
    instances: Float32Array.from(group.matrices),
    scatter: true,
  }));
}

/* ------------------------------ 生成入口 ------------------------------ */

interface HedgeBuildParams {
  height: number;
  thickness: number;
  density: number;
}

function resolveHedgeParams(path: ParkPath, recipe: HedgePresetRecipe): HedgeBuildParams {
  const height = path.params.height ?? recipe.defaultHeight;
  const thickness = path.params.width;
  const density = path.params.density ?? recipe.defaultDensity;
  if (!(height > 0) || !(thickness > 0) || !(density > 0)) {
    throw new Error(`绿篱参数非法：height=${height} thickness=${thickness} density=${density}`);
  }
  return { height, thickness, density };
}

/**
 * 生成绿篱 artifact：一个 owner（一条 hedge 路径）一组——formal-hedge＝
 * 单 `hedge` artifact（内膛＋叶卡两材质组的连续植物体，role 单源
 * MATERIAL_ROLES.hedge）；organic-band＝冬青卫矛实例表 artifact（plant
 * role＋scatter 分块标记，Task 3 实例池消费）。
 */
export function buildHedgeArtifacts(path: ParkPath): GeneratedArtifact[] {
  if (path.category !== 'hedge') {
    throw new Error(`绿篱生成只接受 hedge 类别路径，实际 ${path.category}`);
  }
  if (path.points.length < 2) {
    throw new Error('绿篱路径至少需要两个点');
  }
  const recipe = hedgePresetOf(path.preset);
  const params = resolveHedgeParams(path, recipe);
  if (recipe.id === 'organic-band') {
    return organicBandArtifacts(path);
  }
  const geometry = buildFormalHedgeGeometry(
    path.points, params.thickness, params.height, params.density, path.seed,
  );
  const data = bufferGeometryToData(geometry);
  geometry.dispose();
  return [{
    id: 'hedge',
    role: MATERIAL_ROLES.hedge,
    geometry: data,
    preset: recipe.id,
  }];
}
