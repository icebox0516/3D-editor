import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { GeneratedArtifact } from '../domain/generation';
import { MATERIAL_ROLES } from '../domain/generation';
import type { Region, Vec2 } from '../domain/project';
import { pointInPolygon, polygonArea } from '../domain/polygon';
import { mulberry32, hashCell } from '../assets/legacy/core/random';
import { morphSeedOf } from '../assets/legacy/shapeFamily';
import { buildAssetLods } from '../assets/geometryRegistry';
import { ASSET_CATALOG, availableLevelsOf } from '../assets/catalog';
import { bufferGeometryToData } from '../assets/geometryData';
import type { HerbAssetId, ProceduralLevel } from '../assets/types';

/**
 * 实体自然混植花坛生成（Worker 侧纯函数）。
 *
 * 设计坐标 `(x, y)` 统一映射为世界 `(x, height, -y)`（与 ShapeGeometry rotateX(-π/2)
 * 后的映射一致）。散布用 `mulberry32(region.seed)` 单随机流、固定物种顺序（先芒草后
 * 葱莲），每株带平移、Y 旋转与 0.85–1.10 等比缩放；形态 seed 经
 * `morphSeedOf(assetId, hashCell(seed, index, speciesIndex) % 8)` 只取 8 个形态槽，
 * 同 seed 的植株合并为同一 artifact 的实例矩阵。
 */

interface SpeciesSpec {
  assetId: HerbAssetId;
  speciesIndex: number;
  minSpacing: number;
  countFor(area: number, density: number): number;
}

const SPECIES: readonly SpeciesSpec[] = [
  {
    assetId: 'asset_herb_miscanthus',
    speciesIndex: 0,
    minSpacing: 0.7,
    countFor: (area, density) => Math.max(1, Math.floor(area * 0.08 * density)),
  },
  {
    assetId: 'asset_herb_zephyranthes',
    speciesIndex: 1,
    minSpacing: 0.22,
    countFor: (area, density) => Math.floor(area * 0.9 * density),
  },
];

const EDGE_CLEARANCE = 0.25;
const MAX_ATTEMPTS = 30;
const SCALE_MIN = 0.85;
const SCALE_RANGE = 0.25;
const BORDER_WIDTH = 0.08;
const BORDER_HEIGHT = 0.12;
const PLANT_PRESET = 'default';

/**
 * 散布植物请求档位＝物种 catalog 声明全档（重门评审处置②：Task 3 Step 4 分块
 * 接线后花坛是编辑器内 LOD 距离切档的消费面，只请求单档会使 InstancedPool 的
 * 切档对花坛恒为缺档回退、不可见）。声明面单源 catalog（availableLevelsOf），
 * 缺省单档物种仍为单档——缺档不冒充。
 */
function plantLevelsOf(assetId: HerbAssetId): readonly ProceduralLevel[] {
  const entry = ASSET_CATALOG.find((candidate) => candidate.id === assetId);
  if (!entry) throw new Error(`花坛物种不在资产目录：${assetId}`);
  return availableLevelsOf(entry);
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

function distanceToEdge(point: Vec2, a: Vec2, b: Vec2): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return Math.hypot(point.x - a.x, point.y - a.y);
  const t = Math.min(1, Math.max(0, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
  return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
}

/** 点到多边形边界的最短距离（用于“离边至少 0.25m”收缩）。 */
function distanceToOutline(point: Vec2, outline: ReadonlyArray<Vec2>): number {
  let best = Infinity;
  for (let i = 0; i < outline.length; i += 1) {
    const a = outline[i]!;
    const b = outline[(i + 1) % outline.length]!;
    best = Math.min(best, distanceToEdge(point, a, b));
  }
  return best;
}

interface ScatterOptions {
  outline: ReadonlyArray<Vec2>;
  count: number;
  minSpacing: number;
}

/**
 * 在包围盒内均匀采样候选点，最多尝试 {@link MAX_ATTEMPTS} 次/株，失败即跳过；
 * 接受条件：在多边形内、离边 ≥ 0.25m、与同物种已放置株距 ≥ minSpacing。
 */
function scatterSpecies(rng: () => number, { outline, count, minSpacing }: ScatterOptions): Vec2[] {
  let minX = Infinity; let minY = Infinity; let maxX = -Infinity; let maxY = -Infinity;
  for (const point of outline) {
    minX = Math.min(minX, point.x); maxX = Math.max(maxX, point.x);
    minY = Math.min(minY, point.y); maxY = Math.max(maxY, point.y);
  }
  const placed: Vec2[] = [];
  for (let target = 0; target < count; target += 1) {
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
      const candidate: Vec2 = { x: minX + rng() * (maxX - minX), y: minY + rng() * (maxY - minY) };
      if (!pointInPolygon(candidate, outline)) continue;
      if (distanceToOutline(candidate, outline) < EDGE_CLEARANCE) continue;
      let tooClose = false;
      for (const other of placed) {
        if (Math.hypot(candidate.x - other.x, candidate.y - other.y) < minSpacing) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;
      placed.push(candidate);
      break;
    }
  }
  return placed;
}

/** 土壤顶面 ShapeGeometry（世界米 UV）+ 侧面裙边；底面不渲染。 */
function buildSoilGeometry(outline: ReadonlyArray<Vec2>, height: number): THREE.BufferGeometry {
  const shape = new THREE.Shape(outline.map((point) => new THREE.Vector2(point.x, point.y)));
  const top = new THREE.ShapeGeometry(shape);
  top.rotateX(-Math.PI / 2);
  top.translate(0, height, 0);

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const ccw = signedArea(outline) > 0;
  for (let i = 0; i < outline.length; i += 1) {
    const a = outline[i]!;
    const b = outline[(i + 1) % outline.length]!;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy);
    if (length === 0) continue;
    const nx = ccw ? dy / length : -dy / length;
    const ny = ccw ? -dx / length : dx / length;
    // 外法线（设计平面）→ 世界 (nx, 0, -ny)。
    positions.push(
      a.x, 0, -a.y, b.x, 0, -b.y, b.x, height, -b.y,
      a.x, 0, -a.y, b.x, height, -b.y, a.x, height, -a.y,
    );
    for (let v = 0; v < 6; v += 1) normals.push(nx, 0, -ny);
    uvs.push(0, 0, length, 0, length, height, 0, 0, length, height, 0, height);
  }
  const side = new THREE.BufferGeometry();
  side.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  side.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  side.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  side.setIndex(Array.from({ length: positions.length / 3 }, (_, i) => i));

  const merged = mergeGeometries([top, side], true);
  top.dispose();
  side.dispose();
  if (!merged) throw new Error('土壤几何合并失败');
  merged.groups[0]!.materialIndex = 0;
  merged.groups[1]!.materialIndex = 1;
  return merged;
}

/** 沿轮廓每边的石质长方体，宽 0.08、高 0.12，中心位于土壤顶面之上。 */
function buildBorderGeometry(outline: ReadonlyArray<Vec2>, height: number): THREE.BufferGeometry {
  const boxes: THREE.BufferGeometry[] = [];
  for (let i = 0; i < outline.length; i += 1) {
    const a = outline[i]!;
    const b = outline[(i + 1) % outline.length]!;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy);
    if (length === 0) continue;
    const box = new THREE.BoxGeometry(length + BORDER_WIDTH, BORDER_HEIGHT, BORDER_WIDTH);
    box.rotateY(Math.atan2(dy, dx));
    box.translate((a.x + b.x) / 2, height + BORDER_HEIGHT / 2, -(a.y + b.y) / 2);
    boxes.push(box);
  }
  const merged = mergeGeometries(boxes, false);
  for (const box of boxes) box.dispose();
  if (!merged) throw new Error('边缘几何合并失败');
  return merged;
}

interface PlantGroup {
  assetId: HerbAssetId;
  seed: number;
  matrices: number[];
}

interface PlantInstanceRecord {
  key: string;
  assetId: HerbAssetId;
  seed: number;
  matrix: THREE.Matrix4;
}

/** 先记录每株完整几何键，再按键分组；同 seed 合并为一份实例矩阵。 */
function scatterPlantInstances(region: Region): PlantInstanceRecord[] {
  const rng = mulberry32(region.seed);
  const height = region.params.height;
  const area = polygonArea(region.outline);
  const records: PlantInstanceRecord[] = [];
  for (const species of SPECIES) {
    const points = scatterSpecies(rng, {
      outline: region.outline,
      count: species.countFor(area, region.params.density),
      minSpacing: species.minSpacing,
    });
    for (const [index, point] of points.entries()) {
      const seed = morphSeedOf(
        species.assetId,
        hashCell(region.seed, index, species.speciesIndex) % 8,
      );
      const rotation = rng() * Math.PI * 2;
      const scale = SCALE_MIN + rng() * SCALE_RANGE;
      const matrix = new THREE.Matrix4().compose(
        new THREE.Vector3(point.x, height, -point.y),
        new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotation),
        new THREE.Vector3(scale, scale, scale),
      );
      records.push({
        key: `plant:${species.assetId}:${PLANT_PRESET}:${seed}`,
        assetId: species.assetId,
        seed,
        matrix,
      });
    }
  }
  return records;
}

function groupPlantArtifacts(records: ReadonlyArray<PlantInstanceRecord>): GeneratedArtifact[] {
  const groups = new Map<string, PlantGroup>();
  for (const record of records) {
    let group = groups.get(record.key);
    if (!group) {
      group = { assetId: record.assetId, seed: record.seed, matrices: [] };
      groups.set(record.key, group);
    }
    group.matrices.push(...record.matrix.elements);
  }
  const artifacts: GeneratedArtifact[] = [];
  for (const group of groups.values()) {
    // Task 3 LOD 契约：实例类植物 artifact 几何只经 lods 承载（多档＝单
    // Artifact/单实例源），请求档位＝物种声明全档（见 plantLevelsOf 注释）。
    // Task 3 Step 4 分块接线：散布产物标记 scatter——主线程
    // generationController 组块、InstancedPool 渲染（块级裁剪/LOD 距离切档）。
    const base = buildAssetLods({
      assetId: group.assetId,
      preset: PLANT_PRESET,
      seed: group.seed,
    }, plantLevelsOf(group.assetId));
    artifacts.push({ ...base, instances: Float32Array.from(group.matrices), scatter: true });
  }
  return artifacts;
}

/** 生成一个自然混植花坛的全部 artifact：土壤、边缘与按形态槽分组的植物实例。 */
export function generateFlowerbed(region: Region): GeneratedArtifact[] {
  const height = region.params.height;
  const soilGeometry = buildSoilGeometry(region.outline, height);
  const borderGeometry = buildBorderGeometry(region.outline, height);
  const soil = {
    id: `flowerbed:${region.id}:soil`,
    role: MATERIAL_ROLES.soil,
    geometry: bufferGeometryToData(soilGeometry),
  };
  const border = {
    id: `flowerbed:${region.id}:border`,
    role: MATERIAL_ROLES.border,
    geometry: bufferGeometryToData(borderGeometry),
  };
  soilGeometry.dispose();
  borderGeometry.dispose();
  return [soil, border, ...groupPlantArtifacts(scatterPlantInstances(region))];
}
