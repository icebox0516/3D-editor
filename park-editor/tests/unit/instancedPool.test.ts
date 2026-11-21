import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import type { GeometryData } from '../../src/domain/generation';
import type { ProceduralLevel } from '../../src/assets/types';
import { buildChunkGrid, type Chunk, type ChunkSourceInput } from '../../src/instancing/chunkGrid';
import {
  DEFAULT_CULL_DISTANCE,
  DEFAULT_HYSTERESIS_FACTOR,
  DEFAULT_LEVEL_ENTER_DISTANCES,
  InstancedPool,
  resolveRenderLevel,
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
