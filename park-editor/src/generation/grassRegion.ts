import * as THREE from 'three';
import type { GeneratedArtifact, SingleGeometryArtifact } from '../domain/generation';
import { MATERIAL_ROLES } from '../domain/generation';
import type { Region, Vec2 } from '../domain/project';
import { bufferGeometryToData } from '../assets/geometryData';

/**
 * 草地生成（Task 4，Worker 端纯函数）。
 *
 * 草皮层＝与场地齐平的整片草面：整体抬升 {@link GRASS_SURFACE_Y} 防与 y=0
 * 地面 z-fight；「轻微起伏」是纯视觉的草面隆起——只影响本 artifact 顶点，
 * 不进任何高程/支撑语义输入（无实例表、无档位表，单几何表面类）。为保证
 * 起伏可分辨，ShapeGeometry 三角化后按跨度自适应细分（目标边长约 1.25m，
 * 上限 5 级），顶点位移用种子哈希值噪声（同 seed 同输入逐位恒定），并在
 * 轮廓 0.5m 内平滑收敛到基面（边界不开缝、不露出地面）。
 *
 * 两预设参数差异（§4.4）：养护草坪＝均匀深绿细密草纹、默认起伏 0.02m；
 * 自然草地＝黄绿混杂粗草纹、默认起伏 0.05m。草纹/粗糙度噪声在
 * materialRegistry 的 grass 角色材质内程序化生成（preset 驱动）。
 */

/** 草皮基面高度（m）：整体抬升防与地面 z-fight（路面顶面 0.06 之下）。 */
export const GRASS_SURFACE_Y = 0.012;
/** 起伏幅度带（m）：轻微起伏 2–5cm（计划 Task 4），越界夹取。 */
export const GRASS_UNDULATION_MIN = 0.02;
export const GRASS_UNDULATION_MAX = 0.05;
/** 两预设默认起伏（params.undulation 缺省时取用）。 */
export const GRASS_UNDULATION_DEFAULTS: Record<'maintained-lawn' | 'natural-meadow', number> = {
  'maintained-lawn': 0.02,
  'natural-meadow': 0.05,
};
/** 轮廓附近起伏收敛带（m）：贴边顶点回到基面，防止与地面开缝。 */
const GRASS_EDGE_TAPER = 0.5;
/** 细分目标边长（m）与级数上限（每级 4 分三角形）。 */
const TARGET_EDGE_LENGTH = 1.25;
const MAX_SUBDIVISION_LEVELS = 5;
/** 起伏噪声波长（m）。 */
const NOISE_WAVELENGTH = 2.4;

const GRASS_PRESETS = ['maintained-lawn', 'natural-meadow'] as const;
type GrassPreset = (typeof GRASS_PRESETS)[number];

function parseGrassPreset(preset: string): GrassPreset {
  const value = GRASS_PRESETS.find((candidate) => candidate === preset);
  if (!value) throw new Error(`未知草地预设：${preset}`);
  return value;
}

/** 种子哈希（xi, yi → [0,1)）：乘法散列，同输入恒定。 */
function hash2(seed: number, xi: number, yi: number): number {
  let h = Math.imul(xi, 374761393) ^ Math.imul(yi, 668265263) ^ Math.imul(seed | 0, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const smoothstep = (t: number): number => {
  const clamped = Math.min(1, Math.max(0, t));
  return clamped * clamped * (3 - 2 * clamped);
};

/** 平滑值噪声（[0,1]）：格点哈希＋平滑插值，波长由采样缩放控制。 */
function valueNoise(seed: number, x: number, z: number): number {
  const fx = x / NOISE_WAVELENGTH;
  const fz = z / NOISE_WAVELENGTH;
  const x0 = Math.floor(fx);
  const z0 = Math.floor(fz);
  const tx = smoothstep(fx - x0);
  const tz = smoothstep(fz - z0);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const v00 = hash2(seed, x0, z0);
  const v10 = hash2(seed, x0 + 1, z0);
  const v01 = hash2(seed, x0, z0 + 1);
  const v11 = hash2(seed, x0 + 1, z0 + 1);
  return lerp(lerp(v00, v10, tx), lerp(v01, v11, tx), tz);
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

/** 按跨度选择细分级数：目标边长 ≈1.25m，封顶 5 级（大区域分辨率平滑降级）。 */
function subdivisionLevelsOf(outline: ReadonlyArray<Vec2>): number {
  let minX = Infinity; let minY = Infinity; let maxX = -Infinity; let maxY = -Infinity;
  for (const point of outline) {
    minX = Math.min(minX, point.x); maxX = Math.max(maxX, point.x);
    minY = Math.min(minY, point.y); maxY = Math.max(maxY, point.y);
  }
  const span = Math.max(maxX - minX, maxY - minY);
  return Math.min(MAX_SUBDIVISION_LEVELS, Math.max(1, Math.ceil(Math.log2(Math.max(span, 1) / TARGET_EDGE_LENGTH))));
}

/** 每三角形按边中点一分为四（共享边顶点合并，保持流形）。 */
function subdivideIndexed(geometry: THREE.BufferGeometry, levels: number): THREE.BufferGeometry {
  for (let level = 0; level < levels; level += 1) {
    const source = geometry.attributes.position as THREE.BufferAttribute;
    const sourceUv = geometry.attributes.uv as THREE.BufferAttribute | undefined;
    const index = geometry.index!;
    const positions: number[] = Array.from(source.array as Float32Array);
    const uvs: number[] = sourceUv ? Array.from(sourceUv.array as Float32Array) : [];
    const midpoints = new Map<string, number>();
    const midpointOf = (a: number, b: number): number => {
      const key = a < b ? `${a}:${b}` : `${b}:${a}`;
      const cached = midpoints.get(key);
      if (cached !== undefined) return cached;
      const created = positions.length / 3;
      positions.push(
        (source.getX(a) + source.getX(b)) / 2,
        (source.getY(a) + source.getY(b)) / 2,
        (source.getZ(a) + source.getZ(b)) / 2,
      );
      if (sourceUv) {
        uvs.push(
          (sourceUv.getX(a) + sourceUv.getX(b)) / 2,
          (sourceUv.getY(a) + sourceUv.getY(b)) / 2,
        );
      }
      midpoints.set(key, created);
      return created;
    };
    const next: number[] = [];
    for (let triangle = 0; triangle < index.count / 3; triangle += 1) {
      const a = index.getX(triangle * 3);
      const b = index.getX(triangle * 3 + 1);
      const c = index.getX(triangle * 3 + 2);
      const ab = midpointOf(a, b);
      const bc = midpointOf(b, c);
      const ca = midpointOf(c, a);
      next.push(a, ab, ca, ab, b, bc, ca, bc, c, ab, bc, ca);
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    if (sourceUv) geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(new THREE.Uint32BufferAttribute(next, 1));
  }
  return geometry;
}

/**
 * 构建草皮几何：轮廓 ShapeGeometry → 自适应细分 → 顶点隆起
 * （y＝基面＋幅度×噪声×贴边收敛）→ 重算法线。
 */
function buildTurfGeometry(
  outline: ReadonlyArray<Vec2>,
  seed: number,
  amplitude: number,
): THREE.BufferGeometry {
  const shape = new THREE.Shape(outline.map((point) => new THREE.Vector2(point.x, point.y)));
  const geometry = new THREE.ShapeGeometry(shape);
  geometry.rotateX(-Math.PI / 2); // 设计 (x, y) → 世界 (x, 0, -y)
  subdivideIndexed(geometry, subdivisionLevelsOf(outline));

  const positions = geometry.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < positions.count; i += 1) {
    const x = positions.getX(i);
    const z = positions.getZ(i);
    const edgeFade = smoothstep(distanceToOutline({ x, y: -z }, outline) / GRASS_EDGE_TAPER);
    // 隆起只向上（噪声 [0,1]）：草面任意处不低于基面，杜绝与地面穿插。
    const rise = amplitude * edgeFade * valueNoise(seed, x, z);
    positions.setY(i, GRASS_SURFACE_Y + rise);
  }
  positions.needsUpdate = true;
  // 细分后顶点数已变：丢弃三角化时的旧法线，按隆起后的顶点整体重算。
  geometry.deleteAttribute('normal');
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  geometry.clearGroups();
  geometry.addGroup(0, geometry.index!.count, 0);
  return geometry;
}

/** 起伏幅度：params 显式值优先（夹取 2–5cm 带），缺省取预设默认。 */
function undulationOf(region: Region, preset: GrassPreset): number {
  const requested = region.params.undulation ?? GRASS_UNDULATION_DEFAULTS[preset];
  return Math.min(GRASS_UNDULATION_MAX, Math.max(GRASS_UNDULATION_MIN, requested));
}

/**
 * 生成草地 artifact：单几何草皮层（role grass，preset 随行驱动材质差异）。
 * 起伏是纯视觉面——不产实例表/档位表，也不作任何高程输入。
 */
export function buildGrassRegion(region: Region, preset: string): GeneratedArtifact[] {
  const grassPreset = parseGrassPreset(preset);
  const turfGeometry = buildTurfGeometry(
    region.outline,
    region.seed,
    undulationOf(region, grassPreset),
  );
  const artifact: SingleGeometryArtifact = {
    id: `grass:${region.id}:turf`,
    role: MATERIAL_ROLES.grass,
    geometry: bufferGeometryToData(turfGeometry),
    preset: grassPreset,
  };
  turfGeometry.dispose();
  return [artifact];
}
