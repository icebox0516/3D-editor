import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import type { GeometryData } from '../../src/domain/generation';
import type { ProceduralLevel } from '../../src/assets/types';
import { computeSiteCameraPose } from '../../src/domain/project';
import { buildChunkGrid, type Chunk, type ChunkSourceInput } from '../../src/instancing/chunkGrid';
import {
  CAMERA_CULL_FLOOR_FACTOR,
  DEFAULT_CULL_DISTANCE,
  DEFAULT_HYSTERESIS_FACTOR,
  DEFAULT_LEVEL_ENTER_DISTANCES,
  InstancedPool,
  resolveRenderLevel,
  siteCullDistance,
  type InstancedPoolOptions,
} from '../../src/instancing/instancedPool';

/**
 * 分块实例池（计划 Task 3 Step 1/4，N024/N025）：块级 frustum＋距离裁剪、
 * 块内每实例源恰一组 InstancedMesh、LOD 距离切换带滞后（进入阈值 d1、退出
 * 阈值 1.2×d1）、切档不改变实例业务 ID、裁剪只影响渲染不影响数据。
 * 夹具几何半宽 ≤0.02m（包围球半径 ≤0.035m），距离断言阈值余量充足。
 */

function lodGeometry(half: number): GeometryData {
  return {
    attributes: {
      position: { array: new Float32Array([0, 0, 0, 1, 0, 0, 0, 1, 0]), itemSize: 3 },
    },
    groups: [{ start: 0, count: 3, materialIndex: 0 }],
    bounds: { min: [-half, -half, -half], max: [half, half, half] },
  };
}

function fullLods(): Partial<Record<ProceduralLevel, GeometryData>> {
  return { high: lodGeometry(0.02), mid: lodGeometry(0.015), low: lodGeometry(0.01) };
}

function matrixAt(x: number, z: number): Float32Array {
  const matrix = new Float32Array(16);
  matrix[0] = 1;
  matrix[5] = 1;
  matrix[10] = 1;
  matrix[15] = 1;
  matrix[12] = x;
  matrix[14] = z;
  return matrix;
}

function sourceOf(
  id: string,
  points: ReadonlyArray<readonly [number, number]>,
  lods: Partial<Record<ProceduralLevel, GeometryData>> = fullLods(),
  assetId = 'asset_herb_miscanthus',
): ChunkSourceInput {
  const instances = new Float32Array(points.length * 16);
  points.forEach(([x, z], index) => instances.set(matrixAt(x, z), index * 16));
  return { id, assetId, preset: 'default', lods, instances };
}

const chunksOf = (sources: readonly ChunkSourceInput[]): Chunk[] => buildChunkGrid(sources, 8);
const OWNER = { kind: 'region', id: 'region-1' } as const;

function cameraLookingFrom(position: readonly [number, number, number]): THREE.PerspectiveCamera {
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 10_000);
  camera.position.set(position[0], position[1], position[2]);
  camera.lookAt(0, 0, 0);
  return camera;
}

describe('InstancedPool 初始档参数与档位回退', () => {
  it('初始值锁：切换 35m/80m、滞后 1.2、距离裁剪 400m（冒烟后按数据定档）', () => {
    expect(DEFAULT_LEVEL_ENTER_DISTANCES).toEqual({ high: 35, mid: 80 });
    expect(DEFAULT_HYSTERESIS_FACTOR).toBe(1.2);
    expect(DEFAULT_CULL_DISTANCE).toBe(400);
  });

  it('resolveRenderLevel：缺档就近向较高质量档回退、请求档高于全部可用档取最高可用档', () => {
    expect(resolveRenderLevel(['high', 'mid', 'low'], 'mid')).toBe('mid');
    expect(resolveRenderLevel(['high', 'low'], 'mid')).toBe('high');
    expect(resolveRenderLevel(['high'], 'low')).toBe('high');
    expect(resolveRenderLevel(['low'], 'high')).toBe('low');
    expect(resolveRenderLevel([], 'high')).toBeUndefined();
  });
});

/** 默认机位（computeSiteCameraPose）到场地四角的距离，最大者即最远角。 */
function cornerDistances(site: { width: number; depth: number }): number[] {
  const [px, py, pz] = computeSiteCameraPose(site).position;
  return [-site.width / 2, site.width / 2].flatMap((x) => [-site.depth / 2, site.depth / 2]
    .map((z) => Math.hypot(x - px, -py, z - pz)));
}

describe('siteCullDistance 块级距离裁剪半径按场地联动', () => {
  // 缺省 400 m 是按对角线 150 m（120×90）定的；默认机位改为按场地算之后，500×500 的机位到目标约
  // 606 m，整块场地几乎都在 400 m 之外——半径跟着机位的倍率（siteScale）放大，两条路（编辑器
  // 实例池、快照 lodStrategy.cullDistance）都从这个函数取值。
  it('120×90 仍是 400：对角线不超过 150 m 的场地一律取缺省值（只放大不缩小）', () => {
    expect(siteCullDistance({ width: 120, depth: 90 })).toBe(400);
    expect(siteCullDistance({ width: 120, depth: 90 })).toBe(DEFAULT_CULL_DISTANCE);
    for (const site of [{ width: 10, depth: 10 }, { width: 60, depth: 45 }, { width: 90, depth: 120 }, { width: 100, depth: 100 }]) {
      expect(siteCullDistance(site), `${site.width}×${site.depth}`).toBe(400);
    }
  });

  it('500×500：＝400×对角线÷150≈1885.6 m，默认机位下整个场地含最远角都在半径内，余量近 2 倍', () => {
    const site = { width: 500, depth: 500 };
    const cull = siteCullDistance(site);
    expect(cull).toBeCloseTo((400 * 500 * Math.SQRT2) / 150, 9);
    expect(cull).toBeCloseTo(1885.618, 2);
    const far = Math.max(...cornerDistances(site));
    // 最远角约 960.8 m：在缺省 400 m 之外（修前被裁），在联动后的半径之内。
    expect(far).toBeGreaterThan(DEFAULT_CULL_DISTANCE);
    expect(far).toBeLessThan(cull);
    expect(cull / far).toBeGreaterThan(1.9);
    expect(cull / far).toBeLessThan(2);
  });

  it('任意形状的场地：默认机位到最远角 ≤ 205.2k，半径 400k，余量 ≥ 1.9（k＝对角线÷150）', () => {
    for (const site of [
      { width: 500, depth: 500 }, { width: 500, depth: 100 }, { width: 100, depth: 500 },
      { width: 1000, depth: 100 }, { width: 100, depth: 1000 }, { width: 1000, depth: 1000 },
      { width: 2000, depth: 500 }, { width: 500, depth: 2000 }, { width: 4000, depth: 4000 }, { width: 300, depth: 40 },
    ]) {
      const k = Math.hypot(site.width, site.depth) / 150;
      const far = Math.max(...cornerDistances(site));
      expect(far, `${site.width}×${site.depth} 最远角`).toBeLessThanOrEqual(205.2 * k);
      expect(siteCullDistance(site)).toBeCloseTo(400 * k, 6);
      expect(siteCullDistance(site) / far, `${site.width}×${site.depth} 余量`).toBeGreaterThan(1.9);
    }
  });

  it('更大的场地只放大：宽、深各自单调不降；同形场地边长翻倍，半径翻倍', () => {
    expect(siteCullDistance({ width: 1000, depth: 1000 })).toBeCloseTo(2 * siteCullDistance({ width: 500, depth: 500 }), 9);
    expect(siteCullDistance({ width: 121, depth: 90 })).toBeGreaterThan(400);
    for (const site of [
      { width: 10, depth: 10 }, { width: 120, depth: 90 }, { width: 500, depth: 500 }, { width: 500, depth: 100 },
      { width: 100, depth: 500 }, { width: 1000, depth: 1000 }, { width: 4000, depth: 2500 },
    ]) {
      const base = siteCullDistance(site);
      for (const factor of [1.01, 1.5, 3, 10]) {
        expect(siteCullDistance({ ...site, width: site.width * factor }), `${site.width}×${site.depth} 宽×${factor}`)
          .toBeGreaterThanOrEqual(base);
        expect(siteCullDistance({ ...site, depth: site.depth * factor }), `${site.width}×${site.depth} 深×${factor}`)
          .toBeGreaterThanOrEqual(base);
      }
    }
  });

  it('尺寸非法（非有限或 ≤0）的一向按 120／90 算：结果仍是有限正数，不小于 400', () => {
    for (const bad of [Number.NaN, Number.POSITIVE_INFINITY, 0, -5]) {
      for (const site of [{ width: bad, depth: 90 }, { width: 120, depth: bad }, { width: bad, depth: 500 }, { width: 500, depth: bad }]) {
        const cull = siteCullDistance(site);
        expect(Number.isFinite(cull), `${site.width}×${site.depth}`).toBe(true);
        expect(cull, `${site.width}×${site.depth}`).toBeGreaterThanOrEqual(400);
      }
      // 回退逐向生效（与机位、网格同一规则）：非法的一向按 120／90，另一向照常参与。
      expect(siteCullDistance({ width: bad, depth: 90 })).toBe(400);
      expect(siteCullDistance({ width: 500, depth: bad })).toBe(siteCullDistance({ width: 500, depth: 90 }));
      expect(siteCullDistance({ width: bad, depth: 500 })).toBe(siteCullDistance({ width: 120, depth: 500 }));
    }
  });
});

describe('InstancedPool.setCullDistance（场地尺寸联动入口）', () => {
  // 500×500 的默认机位：到目标约 606 m、到原点约 613 m，场地中心的一块在缺省 400 m 之外。
  const DEFAULT_POSE_500 = [377.12, 127.28, 466.69] as const;

  it('改半径后下一次 update 按新半径裁剪；块组、实例矩阵与输入 chunk 不动', () => {
    const pool = new InstancedPool();
    const parent = new THREE.Group();
    const sources = [sourceOf('plant:a:default:1', [[0, 0]])];
    const chunks = chunksOf(sources);
    pool.sync(OWNER, chunks, parent);
    const mesh = pool.meshesOf(OWNER)[0]!;
    const chunkGroup = mesh.parent!;
    const matrices = Array.from(mesh.instanceMatrix.array as Float32Array);

    pool.update(cameraLookingFrom(DEFAULT_POSE_500));
    expect(chunkGroup.visible).toBe(false);
    expect(pool.stats().distanceCulledChunks).toBe(1);

    pool.setCullDistance(siteCullDistance({ width: 500, depth: 500 }));
    pool.update(cameraLookingFrom(DEFAULT_POSE_500));
    expect(chunkGroup.visible).toBe(true);
    expect(pool.stats().distanceCulledChunks).toBe(0);
    expect(pool.meshesOf(OWNER)[0]).toBe(mesh);
    expect(Array.from(mesh.instanceMatrix.array as Float32Array)).toEqual(matrices);
    expect(chunks).toEqual(chunksOf(sources));

    // 改小的半径也照常生效：100 m 半径下，150 m 处的块隐藏。
    pool.setCullDistance(100);
    pool.update(cameraLookingFrom([0, 0, 150]));
    expect(chunkGroup.visible).toBe(false);
    pool.dispose();
  });

  it('非法半径（非有限、≤0）忽略：仍按上一次的半径裁剪', () => {
    const pool = new InstancedPool();
    const parent = new THREE.Group();
    pool.sync(OWNER, chunksOf([sourceOf('plant:a:default:1', [[0, 0]])]), parent);
    const chunkGroup = pool.meshesOf(OWNER)[0]!.parent!;
    for (const bad of [Number.NaN, Number.POSITIVE_INFINITY, 0, -400]) pool.setCullDistance(bad);
    pool.update(cameraLookingFrom(DEFAULT_POSE_500));
    expect(chunkGroup.visible).toBe(false);
    pool.setCullDistance(2000);
    pool.update(cameraLookingFrom(DEFAULT_POSE_500));
    expect(chunkGroup.visible).toBe(true);
    for (const bad of [Number.NaN, 0, -1]) pool.setCullDistance(bad);
    pool.update(cameraLookingFrom(DEFAULT_POSE_500));
    expect(chunkGroup.visible).toBe(true);
    pool.dispose();
  });
});

describe('InstancedPool 随相机的裁剪保底（cameraCullFloorFactor，默认关闭）', () => {
  /** 500×500 默认机位（离原点 613.4 m）与旧工程机位 (32, 28, 32)（离原点 53.2 m）。 */
  const POSE_500: readonly [number, number, number] = computeSiteCameraPose({ width: 500, depth: 500 }).position;
  const POSE_LEGACY: readonly [number, number, number] = [32, 28, 32];
  /** 机位沿「原点 → 机位」挪到离原点 distance 米处（方向不变）。 */
  const scaled = (position: readonly [number, number, number], distance: number): readonly [number, number, number] => {
    const length = Math.hypot(position[0], position[1], position[2]);
    return [
      position[0] * distance / length, position[1] * distance / length, position[2] * distance / length,
    ];
  };
  /** 地面上的点：从机位水平望向原点的方向上、离相机的三维距离为 distance（可越过原点）。 */
  const groundAhead = (position: readonly [number, number, number], distance: number): [number, number] => {
    const flat = Math.hypot(position[0], position[2]);
    const reach = Math.sqrt(distance * distance - position[1] * position[1]);
    return [position[0] * (1 - reach / flat), position[2] * (1 - reach / flat)];
  };
  /**
   * 宽视角相机（看向原点）：下面用到的探针块都落在视锥里，块可见与否只取决于距离裁剪。
   */
  const wideCameraFrom = (position: readonly [number, number, number]): THREE.PerspectiveCamera => {
    const camera = cameraLookingFrom([...position]);
    camera.fov = 170;
    camera.updateProjectionMatrix();
    return camera;
  };
  type Probe = { id: string; point: [number, number] };
  /** 每个探针一个单实例源（各占一块）建池。 */
  const rigOf = (probes: readonly Probe[], options: InstancedPoolOptions = {}) => {
    const pool = new InstancedPool(options);
    const chunks = chunksOf(probes.map((probe) => sourceOf(probe.id, [[probe.point[0], probe.point[1]]])));
    pool.sync(OWNER, chunks, new THREE.Group());
    const chunkOf = (id: string) => chunks.find((chunk) => chunk.sources.some((source) => source.sourceId === id))!;
    /** 块到相机的表面距离（相机到块包围球球心的距离减半径，与池内同一算式）。 */
    const surfaceOf = (id: string, position: readonly [number, number, number]) => {
      const chunk = chunkOf(id);
      return Math.hypot(
        chunk.center[0] - position[0], chunk.center[1] - position[1], chunk.center[2] - position[2],
      ) - chunk.radius;
    };
    const visibleOf = (id: string) =>
      pool.meshesOf(OWNER).find((mesh) => mesh.userData.sourceId === id)!.parent!.visible;
    return { pool, surfaceOf, visibleOf };
  };

  it('系数 1.3：500×500 默认机位 1.3×613≈797，小于场地半径 1886；旧工程 53 米机位 1.3×53≈69，小于 400', () => {
    expect(CAMERA_CULL_FLOOR_FACTOR).toBe(1.3);
    expect(Math.hypot(...POSE_500)).toBeCloseTo(613.4, 1);
    expect(CAMERA_CULL_FLOOR_FACTOR * Math.hypot(...POSE_500)).toBeCloseTo(797, 0);
    expect(CAMERA_CULL_FLOOR_FACTOR * Math.hypot(...POSE_500))
      .toBeLessThan(siteCullDistance({ width: 500, depth: 500 }));
    expect(Math.hypot(...POSE_LEGACY)).toBeCloseTo(53.2, 1);
    expect(CAMERA_CULL_FLOOR_FACTOR * Math.hypot(...POSE_LEGACY)).toBeCloseTo(69, 0);
    expect(CAMERA_CULL_FLOOR_FACTOR * Math.hypot(...POSE_LEGACY)).toBeLessThan(DEFAULT_CULL_DISTANCE);
  });

  it('选项关闭（缺省，或系数非法）时行为逐位不变：只按 cullDistance 裁，相机再远也不放宽', () => {
    // 一串机位：53 m（旧工程）、613 m（500×500 默认）、1840 m（3 倍）、3000 m。
    const positions = [POSE_LEGACY, POSE_500, scaled(POSE_500, 1840), scaled(POSE_500, 3000)];
    // 探针块沿 500×500 默认机位的视线放在离相机 200／390／410／613／800／2000／4500 m 处（机位离地 127 m，再近的落不到地面）。
    const distances = [200, 390, 410, 613, 800, 2000, 4500];
    const optionsList: InstancedPoolOptions[] = [
      {}, { cullDistance: 400 }, { cullDistance: 1886 },
      { cameraCullFloorFactor: Number.NaN }, { cameraCullFloorFactor: 0 },
      { cameraCullFloorFactor: -1.3 }, { cameraCullFloorFactor: Number.POSITIVE_INFINITY },
    ];
    for (const options of optionsList) {
      const cullDistance = options.cullDistance ?? DEFAULT_CULL_DISTANCE;
      // 每个探针单独建池：distanceCulledChunks 直接读距离裁剪的判定，不掺视锥。
      const rigs = distances.map((distance, index) => ({
        id: `probe-${index}`,
        rig: rigOf([{ id: `probe-${index}`, point: groundAhead(POSE_500, distance) }], options),
      }));
      for (const position of positions) {
        for (const { id, rig } of rigs) {
          rig.pool.update(wideCameraFrom(position));
          // 实际生效的半径就是 cullDistance 本身（同一个数，不是算出来相等的另一个数）。
          expect(rig.pool.effectiveCullDistance).toBe(cullDistance);
          const surface = rig.surfaceOf(id, position);
          // 裁剪规则与引入保底之前逐位相同：表面距离 > cullDistance 才裁。
          expect(rig.pool.stats().distanceCulledChunks,
            `半径 ${cullDistance}，机位 ${position.map((value) => value.toFixed(0)).join('/')}，块 ${id} 表面距离 ${surface.toFixed(1)} m`)
            .toBe(surface > cullDistance ? 1 : 0);
        }
      }
      // 相机在 3 km 外、块离相机约 2566 m（超出 cullDistance，落在保底会放宽到的 3900 m 之内）：保底关着照样裁。
      const farCamera = scaled(POSE_500, 3000);
      const near = rigs[0]!;
      near.rig.pool.update(wideCameraFrom(farCamera));
      expect(near.rig.surfaceOf(near.id, farCamera)).toBeGreaterThan(options.cullDistance ?? DEFAULT_CULL_DISTANCE);
      expect(near.rig.surfaceOf(near.id, farCamera)).toBeLessThan(3900);
      expect(near.rig.pool.stats().distanceCulledChunks).toBe(1);
      for (const { rig } of rigs) rig.pool.dispose();
    }
  });

  it('打开后：500×500 默认机位（约 613 米）下半径仍是 1886——保底 797 压不过场地半径，默认画面不变', () => {
    const radius = siteCullDistance({ width: 500, depth: 500 });
    const rig = rigOf(
      [1880, 1892].map((distance, index) => ({ id: `probe-${index}`, point: groundAhead(POSE_500, distance) })),
      { cameraCullFloorFactor: CAMERA_CULL_FLOOR_FACTOR },
    );
    rig.pool.setCullDistance(radius);
    rig.pool.update(wideCameraFrom(POSE_500));
    expect(rig.pool.effectiveCullDistance).toBe(radius);
    expect(rig.visibleOf('probe-0')).toBe(true);
    expect(rig.visibleOf('probe-1')).toBe(false);
    rig.pool.dispose();
  });

  it('打开后：场地改成 120×90、机位不动时半径约 797——中心与远角的块可见，更远的照裁', () => {
    const rig = rigOf([
      { id: 'centre', point: [0, 0] },
      { id: 'corner-120x90', point: [-58, -43] },
      { id: 'corner-500x500', point: [-248, -248] },
      { id: 'just-inside', point: groundAhead(POSE_500, 790) },
      { id: 'just-outside', point: groundAhead(POSE_500, 805) },
    ], { cameraCullFloorFactor: CAMERA_CULL_FLOOR_FACTOR });
    // Viewport 挂载时按 500×500 设半径；改场地时按 120×90 设回 400（机位按「装得下就不动」不换）。
    rig.pool.setCullDistance(siteCullDistance({ width: 500, depth: 500 }));
    rig.pool.update(wideCameraFrom(POSE_500));
    expect(rig.pool.effectiveCullDistance).toBeCloseTo(1885.618, 2);
    rig.pool.setCullDistance(siteCullDistance({ width: 120, depth: 90 }));
    rig.pool.update(wideCameraFrom(POSE_500));
    expect(rig.pool.effectiveCullDistance).toBeCloseTo(797, 0);
    // 场地中心离相机约 613 m、120×90 场地的远角约 682 m：原先都在缩回的 400 m 之外，现在在保底之内。
    expect(rig.surfaceOf('centre', POSE_500)).toBeCloseTo(613.4, 0);
    expect(rig.surfaceOf('corner-120x90', POSE_500)).toBeCloseTo(682, 0);
    for (const id of ['centre', 'corner-120x90', 'just-inside']) {
      expect(rig.visibleOf(id), id).toBe(true);
    }
    // 500×500 的远角（约 958 m，在 120×90 场地之外）与 805 m 处的块：保底之外，照裁。
    for (const id of ['corner-500x500', 'just-outside']) {
      expect(rig.visibleOf(id), id).toBe(false);
    }
    rig.pool.dispose();
  });

  it('打开后：相机在 3 公里外时半径约 3900，500×500 场地的远角可见', () => {
    const far = scaled(POSE_500, 3000);
    const rig = rigOf([
      { id: 'corner-500x500', point: [-248, -248] },
      { id: 'just-inside', point: groundAhead(far, 3890) },
      { id: 'just-outside', point: groundAhead(far, 3910) },
    ], {
      cameraCullFloorFactor: CAMERA_CULL_FLOOR_FACTOR,
      cullDistance: siteCullDistance({ width: 500, depth: 500 }),
    });
    rig.pool.update(wideCameraFrom(far));
    expect(Math.hypot(...far)).toBeCloseTo(3000, 6);
    expect(rig.pool.effectiveCullDistance).toBeCloseTo(3900, 0);
    // 远角离相机约 3342 m：超出场地半径 1886（只按场地裁时被裁），在保底之内。
    expect(rig.surfaceOf('corner-500x500', far)).toBeCloseTo(3342, 0);
    expect(rig.visibleOf('corner-500x500')).toBe(true);
    expect(rig.visibleOf('just-inside')).toBe(true);
    expect(rig.visibleOf('just-outside')).toBe(false);
    rig.pool.dispose();
  });

  it('打开后：旧工程 53 米机位时半径仍是 400（1.3×53≈69 压不过缺省半径）', () => {
    const rig = rigOf(
      [390, 410].map((distance, index) => ({ id: `probe-${index}`, point: groundAhead(POSE_LEGACY, distance) })),
      { cameraCullFloorFactor: CAMERA_CULL_FLOOR_FACTOR },
    );
    rig.pool.update(wideCameraFrom(POSE_LEGACY));
    expect(rig.pool.effectiveCullDistance).toBe(DEFAULT_CULL_DISTANCE);
    expect(rig.visibleOf('probe-0')).toBe(true);
    expect(rig.visibleOf('probe-1')).toBe(false);
    rig.pool.dispose();
  });

  it('场地半径与场地相称时，任意机位下场地最远角都不被裁（场地半径与保底两段首尾相接）', () => {
    let culledWithoutFloor = 0;
    let checked = 0;
    for (const site of [
      { width: 60, depth: 45 }, { width: 120, depth: 90 }, { width: 500, depth: 500 }, { width: 1000, depth: 1000 },
      { width: 500, depth: 100 }, { width: 100, depth: 500 }, { width: 2000, depth: 500 },
    ]) {
      const radius = siteCullDistance(site);
      for (const [dx, dz] of [[1, 1], [1, 0], [0, 1], [0.6, 0.8], [-1, 0.3]]) {
        // 最远角：与机位水平方向相对的场地角。
        const corner: [number, number] = [
          dx > 0 ? -site.width / 2 : site.width / 2, dz > 0 ? -site.depth / 2 : site.depth / 2,
        ];
        const on = rigOf([{ id: 'corner', point: corner }], { cameraCullFloorFactor: CAMERA_CULL_FLOOR_FACTOR, cullDistance: radius });
        const off = rigOf([{ id: 'corner', point: corner }], { cullDistance: radius });
        const flat = Math.hypot(dx, dz);
        for (const distance of [10, 30, 75, 150, 300, 600, 1000, 1500, 2000, 3000, 5000]) {
          // 机位离原点 distance 米，仰角 15°。
          const position: readonly [number, number, number] = [
            dx / flat * distance * Math.cos(0.26), distance * Math.sin(0.26), dz / flat * distance * Math.cos(0.26),
          ];
          on.pool.update(wideCameraFrom(position));
          off.pool.update(wideCameraFrom(position));
          expect(on.visibleOf('corner'), `${site.width}×${site.depth} 机位 ${position.map((value) => value.toFixed(0)).join('/')} 半径 ${radius.toFixed(0)} 表面距离 ${on.surfaceOf('corner', position).toFixed(0)}`)
            .toBe(true);
          if (!off.visibleOf('corner')) culledWithoutFloor += 1;
          checked += 1;
        }
        on.pool.dispose();
        off.pool.dispose();
      }
    }
    // 这条保证是保底给的：同一串机位下关着保底时，确有最远角被裁的情况。
    expect(checked).toBe(385);
    expect(culledWithoutFloor).toBeGreaterThan(0);
  });
});

describe('InstancedPool 组网与共享（N025）', () => {
  it('块内每实例源恰一组 InstancedMesh；几何按源共享、材质按 (assetId,preset,level) 共享', () => {
    const pool = new InstancedPool();
    const parent = new THREE.Group();
    const sources = [
      sourceOf('plant:a:default:1', [[1, 1], [20, 20]]),
      sourceOf('plant:a:default:2', [[2, 2]]),
    ];
    pool.sync(OWNER, chunksOf(sources), parent);

    const meshes = pool.meshesOf(OWNER);
    // 源 1 两个 cell、源 2 一个 cell → 3 组，每（块×源）恰一组。
    expect(meshes.length).toBe(3);
    for (const mesh of meshes) {
      expect(mesh.userData.sourceId).toMatch(/^plant:a:default:[12]$/);
      expect(mesh.userData.chunkId).toMatch(/^-?\d+:-?\d+$/);
    }
    const bySource = new Map<string, THREE.InstancedMesh[]>();
    for (const mesh of meshes) {
      const key = mesh.userData.sourceId as string;
      bySource.set(key, [...(bySource.get(key) ?? []), mesh]);
    }
    expect(bySource.get('plant:a:default:1')!.length).toBe(2);
    expect(bySource.get('plant:a:default:2')!.length).toBe(1);

    // 同源跨块共享同一 geometry 对象；同 (assetId,preset,level) 共享材质数组。
    const [meshA1a, meshA1b] = bySource.get('plant:a:default:1')!;
    expect(meshA1b!.geometry).toBe(meshA1a!.geometry);
    expect(meshA1a!.material).toBe(meshA1b!.material);
    expect(meshA1a!.material).toBe(bySource.get('plant:a:default:2')![0]!.material);
    // 初始渲染档＝最高质量档 high（首次 update 前的缺省，切档归 update）。
    expect(meshA1a!.userData.level).toBe('high');

    const stats = pool.stats();
    expect(stats.chunks).toBe(2);
    expect(stats.instancedMeshes).toBe(3);
    expect(stats.instances).toBe(3);
    expect(stats.sharedGeometries).toBe(2);
    expect(stats.sharedMaterialBundles).toBe(1);
    pool.dispose();
  });

  it('sync 局部替换该 owner：旧块组从父节点移除、新块组挂载；空表清空', () => {
    const pool = new InstancedPool();
    const parent = new THREE.Group();
    pool.sync(OWNER, chunksOf([sourceOf('plant:a:default:1', [[1, 1]])]), parent);
    expect(parent.children.length).toBe(1);
    expect(pool.stats().chunks).toBe(1);

    pool.sync(OWNER, chunksOf([
      sourceOf('plant:a:default:1', [[9, 9]]),
      sourceOf('plant:a:default:2', [[10, 10]]),
    ]), parent);
    expect(parent.children.length).toBe(1);
    expect(pool.stats().chunks).toBe(1);
    expect(pool.stats().instancedMeshes).toBe(2);

    pool.sync(OWNER, [], parent);
    expect(parent.children.length).toBe(0);
    expect(pool.stats().chunks).toBe(0);
    expect(pool.stats().instances).toBe(0);
    pool.dispose();
  });

  it('remove 按引用计数释放：跨 owner 共享的几何在最后一个 owner 移除后才 dispose', () => {
    const pool = new InstancedPool();
    const parentA = new THREE.Group();
    const parentB = new THREE.Group();
    const ownerB = { kind: 'region', id: 'region-2' } as const;
    const shared = [sourceOf('plant:a:default:1', [[1, 1]])];
    pool.sync(OWNER, chunksOf(shared), parentA);
    pool.sync(ownerB, chunksOf(shared), parentB);
    expect(pool.stats().sharedGeometries).toBe(1);

    const geometryB = pool.meshesOf(ownerB)[0]!.geometry;
    const geometryA = pool.meshesOf(OWNER)[0]!.geometry;
    expect(geometryB).toBe(geometryA);
    const disposed = vi.fn();
    geometryA.addEventListener('dispose', disposed);

    pool.remove(OWNER);
    expect(parentA.children.length).toBe(0);
    expect(pool.stats().chunks).toBe(1);
    expect(disposed).not.toHaveBeenCalled();

    pool.remove(ownerB);
    expect(pool.stats().chunks).toBe(0);
    expect(pool.stats().sharedGeometries).toBe(0);
    expect(disposed).toHaveBeenCalledTimes(1);
    pool.dispose();
  });
});

describe('InstancedPool LOD 距离切换（滞后带）', () => {
  it('进入阈值 d1、退出阈值 1.2×d1：带内保持当前档，切档不改实例业务 ID', () => {
    const pool = new InstancedPool();
    const parent = new THREE.Group();
    pool.sync(OWNER, chunksOf([sourceOf('plant:a:default:1', [[0, 0]])]), parent);
    const mesh = pool.meshesOf(OWNER)[0]!;
    const matrixSnapshot = Array.from(mesh.instanceMatrix.array as Float32Array);
    const nameSnapshot = mesh.name;

    const step = (z: number) => {
      const camera = cameraLookingFrom([0, 0, z]);
      pool.update(camera);
      return mesh.userData.level as ProceduralLevel;
    };

    expect(step(30)).toBe('high'); // <35：进入 high
    expect(step(40)).toBe('high'); // 35–42 滞后带：保持 high
    expect(step(43)).toBe('mid'); // >42（1.2×35）：退出 high
    expect(step(40)).toBe('mid'); // 同距离带内：不立即切回（滞后）
    expect(step(34)).toBe('high'); // <35：重新进入 high

    // 切档只换 geometry/material：同一 mesh 对象、实例矩阵与名字不变（业务 ID 稳定）。
    expect(pool.meshesOf(OWNER)[0]).toBe(mesh);
    expect(mesh.name).toBe(nameSnapshot);
    expect(Array.from(mesh.instanceMatrix.array as Float32Array)).toEqual(matrixSnapshot);
    expect(mesh.count).toBe(1);
    pool.dispose();
  });

  it('第二级滞后（mid/low，80m×1.2）与档位回退：缺档源就近向较高质量档渲染', () => {
    const pool = new InstancedPool();
    const parent = new THREE.Group();
    pool.sync(OWNER, chunksOf([
      sourceOf('plant:full:default:1', [[0, 0]]),
      sourceOf('plant:only-high:default:2', [[0.5, 0.5]], { high: lodGeometry(0.02) }),
      sourceOf('plant:only-low:default:3', [[1, 1]], { low: lodGeometry(0.01) }),
    ]), parent);
    const levelOf = (sourceId: string) =>
      pool.meshesOf(OWNER).find((mesh) => mesh.userData.sourceId === sourceId)!.userData.level;

    pool.update(cameraLookingFrom([0, 0, 30]));
    expect(levelOf('plant:full:default:1')).toBe('high');
    expect(levelOf('plant:only-low:default:3')).toBe('low'); // 请求 high，可用仅 low → 回退
    pool.update(cameraLookingFrom([0, 0, 100]));
    expect(levelOf('plant:full:default:1')).toBe('low');
    expect(levelOf('plant:only-high:default:2')).toBe('high'); // 请求 low，缺档就近回退 high
    // 85m 落在 80–96 滞后带：从 low 升到 mid 需 <80，从 mid 退到 low 需 >96。
    pool.update(cameraLookingFrom([0, 0, 70]));
    expect(levelOf('plant:full:default:1')).toBe('mid');
    pool.update(cameraLookingFrom([0, 0, 85]));
    expect(levelOf('plant:full:default:1')).toBe('mid'); // 带内保持
    pool.update(cameraLookingFrom([0, 0, 100]));
    expect(levelOf('plant:full:default:1')).toBe('low');
    pool.dispose();
  });
});

describe('InstancedPool 块级裁剪（只影响渲染不影响数据）', () => {
  it('frustum 裁剪：出视锥的块整组隐藏，数据与实例矩阵不动', () => {
    const pool = new InstancedPool();
    const parent = new THREE.Group();
    const sources = [sourceOf('plant:a:default:1', [[1, 1]])];
    const chunks = chunksOf(sources);
    pool.sync(OWNER, chunks, parent);
    const mesh = pool.meshesOf(OWNER)[0]!;
    const chunkGroup = mesh.parent!;

    const camera = cameraLookingFrom([0, 0, 50]);
    pool.update(camera);
    expect(chunkGroup.visible).toBe(true);
    expect(pool.stats().visibleChunks).toBe(1);

    camera.rotateY(Math.PI); // 背向块
    pool.update(camera);
    expect(chunkGroup.visible).toBe(false);
    expect(pool.stats().visibleChunks).toBe(0);
    expect(pool.stats().frustumCulledChunks).toBe(1);
    // 裁剪只影响渲染：实例数据与输入 chunk 不被改动。
    expect(pool.stats().instances).toBe(1);
    expect(pool.stats().instancedMeshes).toBe(1);
    expect(chunks).toEqual(chunksOf(sources));
    expect(Array.from(mesh.instanceMatrix.array as Float32Array))
      .toEqual(Array.from(sources[0]!.instances));
    pool.dispose();
  });

  it('距离裁剪：超出 cullDistance 隐藏、回近恢复；输入 chunk 全程逐位不变', () => {
    const pool = new InstancedPool({ cullDistance: 100 });
    const parent = new THREE.Group();
    const sources = [sourceOf('plant:a:default:1', [[1, 1]])];
    const chunks = chunksOf(sources);
    pool.sync(OWNER, chunks, parent);
    const chunkGroup = pool.meshesOf(OWNER)[0]!.parent!;

    pool.update(cameraLookingFrom([0, 0, 90]));
    expect(chunkGroup.visible).toBe(true);
    pool.update(cameraLookingFrom([0, 0, 150]));
    expect(chunkGroup.visible).toBe(false);
    expect(pool.stats().distanceCulledChunks).toBe(1);
    pool.update(cameraLookingFrom([0, 0, 60]));
    expect(chunkGroup.visible).toBe(true);
    expect(chunks).toEqual(chunksOf(sources));
    pool.dispose();
  });
});
