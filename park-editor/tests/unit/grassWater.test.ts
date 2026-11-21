import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import type { SingleGeometryArtifact } from '../../src/domain/generation';
import type { Region, Vec2 } from '../../src/domain/project';
import { buildGrassRegion, GRASS_SURFACE_Y } from '../../src/generation/grassRegion';
import {
  buildWaterRegion,
  NATURAL_SHORE_BAND,
  unionWaterOutlines,
  WATER_RIM_DROP,
} from '../../src/generation/waterRegion';
import { createArtifactMaterials } from '../../src/assets/materialRegistry';
import type { MaterialRole } from '../../src/domain/generation';
import { createProjectBase, type ProjectBaseSettings } from '../../src/runtime/projectBase';

function grassFixture(overrides: Partial<Region> = {}): Region {
  return {
    id: 'grass-1',
    kind: 'region',
    name: '草地',
    outline: [{ x: -6, y: -4 }, { x: 6, y: -4 }, { x: 6, y: 4 }, { x: -6, y: 4 }],
    category: 'grass',
    preset: 'maintained-lawn',
    params: { density: 1, height: 0.18 },
    seed: 12345,
    layerId: 'layer-regions',
    ...overrides,
  };
}

function waterFixture(overrides: Partial<Region> = {}): Region {
  return {
    id: 'water-1',
    kind: 'region',
    name: '水面',
    outline: [{ x: -6, y: -4 }, { x: 6, y: -4 }, { x: 6, y: 4 }, { x: -6, y: 4 }],
    category: 'water',
    preset: 'natural-shoreline',
    params: { density: 1, height: 0.18 },
    seed: 777,
    layerId: 'layer-regions',
    ...overrides,
  };
}

function distanceToEdge(point: Vec2, a: Vec2, b: Vec2): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSquared = dx * dx + dy * dy;
  if (lengthSquared === 0) return Math.hypot(point.x - a.x, point.y - a.y);
  const t = Math.min(1, Math.max(0, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
  return Math.hypot(point.x - (a.x + t * dx), point.y - (a.y + t * dy));
}

function distanceToOutline(point: Vec2, outline: ReadonlyArray<Vec2>): number {
  let best = Infinity;
  for (let i = 0; i < outline.length; i += 1) {
    best = Math.min(best, distanceToEdge(point, outline[i]!, outline[(i + 1) % outline.length]!));
  }
  return best;
}

describe('buildGrassRegion 草皮层', () => {
  it('seed 恒定输出恒定；换 seed 后起伏场变化', () => {
    const region = grassFixture();
    const a = buildGrassRegion(region, 'maintained-lawn');
    const b = buildGrassRegion(region, 'maintained-lawn');
    expect(a).toEqual(b);

    const changed = buildGrassRegion({ ...region, seed: region.seed + 1 }, 'maintained-lawn');
    expect((changed[0] as SingleGeometryArtifact).geometry.attributes.position.array)
      .not.toEqual((a[0] as SingleGeometryArtifact).geometry.attributes.position.array);
  });

  it('与场地齐平：整体抬升防 z-fight，xz 包络与轮廓一致，纯视觉面无实例表', () => {
    const region = grassFixture({ params: { density: 1, height: 0.18, undulation: 0.02 } });
    const [turf] = buildGrassRegion(region, 'maintained-lawn') as [SingleGeometryArtifact];
    expect(turf.role).toBe('grass');
    expect(turf.id).toBe('grass:grass-1:turf');
    expect(turf.preset).toBe('maintained-lawn');
    // 单几何表面类：无 lods、无实例、无散布标记。
    expect(turf.geometry).toBeDefined();
    expect(turf.lods).toBeUndefined();
    expect(turf.instances).toBeUndefined();
    expect(turf.scatter).toBeUndefined();

    const { min, max } = turf.geometry.bounds;
    expect(min[0]).toBeCloseTo(-6, 5);
    expect(max[0]).toBeCloseTo(6, 5);
    expect(min[2]).toBeCloseTo(-4, 5);
    expect(max[2]).toBeCloseTo(4, 5);
    // 草皮整体位于场地之上（z-fight 偏移），起伏只向上隆起不下穿地面。
    // bounds 存 float：0.012 有 ~1e-10 量化差，取 8 位小数精度。
    expect(min[1]).toBeCloseTo(GRASS_SURFACE_Y, 8);
    expect(max[1]).toBeGreaterThan(GRASS_SURFACE_Y);
    expect(max[1]).toBeLessThanOrEqual(GRASS_SURFACE_Y + 2 * 0.02 + 1e-9);
  });

  it('边界顶点齐平：贴轮廓的顶点 y 恒等于草皮基面（不与地面开缝）', () => {
    const region = grassFixture();
    const [turf] = buildGrassRegion(region, 'natural-meadow') as [SingleGeometryArtifact];
    const positions = turf.geometry.attributes.position!;
    let boundaryVertices = 0;
    for (let i = 0; i < positions.array.length; i += positions.itemSize) {
      const x = positions.array[i]!;
      const z = positions.array[i + 2]!;
      if (distanceToOutline({ x, y: -z }, region.outline) > 1e-7) continue;
      boundaryVertices += 1;
      // 顶点存 Float32：0.012 有 ~1e-10 量化差，取 8 位小数精度。
      expect(positions.array[i + 1]!).toBeCloseTo(GRASS_SURFACE_Y, 8);
    }
    expect(boundaryVertices).toBeGreaterThanOrEqual(4);
  });

  it('两预设参数差异：养护草坪与自然草地的几何与材质描述不同（默认起伏 0.02 vs 0.05）', () => {
    const region = grassFixture();
    const maintained = buildGrassRegion(region, 'maintained-lawn')[0] as SingleGeometryArtifact;
    const natural = buildGrassRegion(region, 'natural-meadow')[0] as SingleGeometryArtifact;
    expect(maintained.preset).toBe('maintained-lawn');
    expect(natural.preset).toBe('natural-meadow');
    expect(natural.geometry.attributes.position.array)
      .not.toEqual(maintained.geometry.attributes.position.array);
    expect(natural.geometry.bounds.max[1]).toBeGreaterThan(maintained.geometry.bounds.max[1]);
  });

  it('起伏参数可调且夹取在 2–5cm 带内（0.08 输入按 0.05 截断）', () => {
    const low = buildGrassRegion(
      grassFixture({ params: { density: 1, height: 0.18, undulation: 0.02 } }),
      'maintained-lawn',
    )[0] as SingleGeometryArtifact;
    const high = buildGrassRegion(
      grassFixture({ params: { density: 1, height: 0.18, undulation: 0.05 } }),
      'maintained-lawn',
    )[0] as SingleGeometryArtifact;
    const clamped = buildGrassRegion(
      grassFixture({ params: { density: 1, height: 0.18, undulation: 0.08 } }),
      'maintained-lawn',
    )[0] as SingleGeometryArtifact;
    expect(high.geometry.bounds.max[1]).toBeGreaterThan(low.geometry.bounds.max[1]);
    expect(clamped.geometry.bounds.max[1]).toBeCloseTo(high.geometry.bounds.max[1], 9);
  });

  it('未知预设显式报错（Worker 失败路径可见）', () => {
    expect(() => buildGrassRegion(grassFixture(), 'unknown-preset' as string)).toThrow(/草地预设/);
  });

  it('草地材质：两预设产出可渲染材质且纹理互异（程序化草纹/粗糙度噪声）', () => {
    for (const preset of ['maintained-lawn', 'natural-meadow'] as const) {
      const bundle = createArtifactMaterials({ id: `grass:grass-1:turf`, role: 'grass' as MaterialRole, preset });
      expect(bundle.materials).toHaveLength(1);
      const material = bundle.materials[0] as THREE.MeshStandardMaterial;
      expect(material.map).toBeDefined();
      expect(material.roughnessMap).toBeDefined();
      bundle.dispose();
    }
    const a = createArtifactMaterials({ id: 'grass:a:turf', role: 'grass', preset: 'maintained-lawn' });
    const b = createArtifactMaterials({ id: 'grass:b:turf', role: 'grass', preset: 'natural-meadow' });
    const mapA = (a.materials[0] as THREE.MeshStandardMaterial).map!;
    const mapB = (b.materials[0] as THREE.MeshStandardMaterial).map!;
    expect(mapA.uuid).not.toBe(mapB.uuid);
    a.dispose();
    b.dispose();
  });
});

describe('buildWaterRegion 浅水盆体', () => {
  it('seed 恒定输出恒定；产出盆体＋水面两个 artifact 且 id/role 稳定', () => {
    const region = waterFixture();
    const a = buildWaterRegion(region, 'natural-shoreline');
    const b = buildWaterRegion(region, 'natural-shoreline');
    expect(a).toEqual(b);
    expect(a.map((artifact) => artifact.id)).toEqual(['water:water-1:basin', 'water:water-1:surface']);
    expect(a.map((artifact) => artifact.role)).toEqual(['waterShore', 'water']);
    expect(a.every((artifact) => artifact.preset === 'natural-shoreline')).toBe(true);
    expect(a.every((artifact) => artifact.geometry !== undefined && artifact.lods === undefined)).toBe(true);
  });

  it('盆体与水面几何都带材质组（材质数组按组渲染——无组＝零绘制）', () => {
    const region = waterFixture({ preset: 'hard-shoreline' });
    const artifacts = buildWaterRegion(region, 'hard-shoreline') as SingleGeometryArtifact[];
    for (const artifact of artifacts) {
      expect(artifact.geometry.groups.length).toBeGreaterThanOrEqual(1);
      const indexCount = artifact.geometry.index
        ? artifact.geometry.index.length
        : artifact.geometry.attributes.position!.array.length / artifact.geometry.attributes.position!.itemSize;
      expect(artifact.geometry.groups[0]!.count).toBe(indexCount);
    }
  });

  it('硬质驳岸：直壁收边——盆体从地面沉到 -depth，水面与轮廓同大且低于地面', () => {
    const depth = 0.35;
    const region = waterFixture({ preset: 'hard-shoreline', params: { density: 1, height: 0.18, depth } });
    const [basin, surface] = buildWaterRegion(region, 'hard-shoreline') as [SingleGeometryArtifact, SingleGeometryArtifact];
    expect(basin.geometry.bounds.min[1]).toBeCloseTo(-depth, 5);
    expect(basin.geometry.bounds.max[1]).toBeCloseTo(0, 5);
    expect(basin.geometry.bounds.min[0]).toBeCloseTo(-6, 4);
    expect(basin.geometry.bounds.max[0]).toBeCloseTo(6, 4);
    expect(surface.geometry.bounds.min[1]).toBeCloseTo(-WATER_RIM_DROP, 5);
    expect(surface.geometry.bounds.max[1]).toBeCloseTo(-WATER_RIM_DROP, 5);
    expect(surface.geometry.bounds.min[0]).toBeCloseTo(-6, 4);
    expect(surface.geometry.bounds.max[0]).toBeCloseTo(6, 4);
  });

  it('自然驳岸：0.4m 渐变带——盆体不出轮廓，水面按水深比例内缩', () => {
    const depth = 0.35;
    const region = waterFixture({ params: { density: 1, height: 0.18, depth } });
    const [basin, surface] = buildWaterRegion(region, 'natural-shoreline') as [SingleGeometryArtifact, SingleGeometryArtifact];
    // 盆体（坡带＋底）仍在轮廓内：渐变带向内收。
    expect(basin.geometry.bounds.min[0]).toBeCloseTo(-6, 3);
    expect(basin.geometry.bounds.max[0]).toBeCloseTo(6, 3);
    expect(basin.geometry.bounds.min[1]).toBeCloseTo(-depth, 3);
    expect(basin.geometry.bounds.max[1]).toBeCloseTo(0, 3);
    // 水面内缩：坡面在 -RIM_DROP 处的等高线 ≈ band × RIM_DROP/depth（每侧）。
    const expectedSpan = 12 - 2 * (NATURAL_SHORE_BAND * WATER_RIM_DROP / depth);
    const actualSpan = surface.geometry.bounds.max[0]! - surface.geometry.bounds.min[0]!;
    expect(actualSpan).toBeGreaterThan(11);
    expect(actualSpan).toBeLessThan(expectedSpan + 0.02);
    expect(actualSpan).toBeGreaterThanOrEqual(expectedSpan - 0.02);
  });

  it('自然/硬质两预设盆体几何不同（直壁 vs 渐变坡带）', () => {
    const region = waterFixture();
    const natural = buildWaterRegion(region, 'natural-shoreline')[0] as SingleGeometryArtifact;
    const hard = buildWaterRegion({ ...region, preset: 'hard-shoreline' }, 'hard-shoreline')[0] as SingleGeometryArtifact;
    expect(natural.geometry.attributes.position.array)
      .not.toEqual(hard.geometry.attributes.position.array);
  });

  it('下沉深度参数可调：depth 0.6 盆底更深、水面高度不变', () => {
    const shallow = buildWaterRegion(
      waterFixture({ params: { density: 1, height: 0.18, depth: 0.35 } }),
      'hard-shoreline',
    )[0] as SingleGeometryArtifact;
    const deep = buildWaterRegion(
      waterFixture({ params: { density: 1, height: 0.18, depth: 0.6 } }),
      'hard-shoreline',
    )[0] as SingleGeometryArtifact;
    expect(shallow.geometry.bounds.min[1]).toBeCloseTo(-0.35, 5);
    expect(deep.geometry.bounds.min[1]).toBeCloseTo(-0.6, 5);
    expect(deep.geometry.bounds.max[1]).toBeCloseTo(0, 5);
    // 缺省 depth＝0.35。
    const defaulted = buildWaterRegion(waterFixture(), 'hard-shoreline')[0] as SingleGeometryArtifact;
    expect(defaulted.geometry.bounds.min[1]).toBeCloseTo(-0.35, 5);
  });

  it('水面材质半透明带轻微水波噪声；驳岸材质两预设不同', () => {
    const water = createArtifactMaterials({ id: 'water:water-1:surface', role: 'water', preset: 'natural-shoreline' });
    const waterMaterial = water.materials[0] as THREE.MeshStandardMaterial;
    expect(waterMaterial.transparent).toBe(true);
    expect(waterMaterial.opacity).toBeGreaterThan(0.3);
    expect(waterMaterial.opacity).toBeLessThan(1);
    expect(waterMaterial.bumpMap).toBeDefined();
    water.dispose();

    const naturalShore = createArtifactMaterials({ id: 'water:w:basin', role: 'waterShore', preset: 'natural-shoreline' });
    const hardShore = createArtifactMaterials({ id: 'water:w:basin', role: 'waterShore', preset: 'hard-shoreline' });
    const naturalMap = (naturalShore.materials[0] as THREE.MeshStandardMaterial).map!;
    const hardMap = (hardShore.materials[0] as THREE.MeshStandardMaterial).map!;
    expect(naturalMap.uuid).not.toBe(hardMap.uuid);
    naturalShore.dispose();
    hardShore.dispose();
  });

  it('未知预设显式报错', () => {
    expect(() => buildWaterRegion(waterFixture(), 'unknown-preset' as string)).toThrow(/水面预设/);
  });
});

describe('projectBase 地面开洞（水面盆体可见性）', () => {
  const baseSettings = (waterOutlines: Vec2[][]): ProjectBaseSettings => ({
    site: { width: 20, depth: 20 },
    environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
    ground: { preset: 'maintained-lawn', seed: 1001 },
    waterOutlines,
  });

  const groundMeshOf = (settings: ProjectBaseSettings): THREE.Mesh => {
    const base = createProjectBase(settings);
    const ground = base.group.getObjectByName('project-ground') as THREE.Mesh;
    expect(ground).toBeDefined();
    // 未挂场景/renderer 时手动更新世界矩阵（raycast 消费 matrixWorld）。
    ground.updateWorldMatrix(true, false);
    return ground;
  };

  /** 世界 (x, z) 竖直向下射线是否命中地面。 */
  const hitsGround = (ground: THREE.Mesh, x: number, z: number): boolean => {
    const raycaster = new THREE.Raycaster(
      new THREE.Vector3(x, 10, z),
      new THREE.Vector3(0, -1, 0),
    );
    return raycaster.intersectObject(ground, false).length > 0;
  };

  it('无水面区域时地面为整面（默认路径不回归）', () => {
    const ground = groundMeshOf(baseSettings([]));
    expect(hitsGround(ground, 0, 0)).toBe(true);
    expect(hitsGround(ground, 9, 9)).toBe(true);
  });

  it('水面轮廓处地面开洞：洞内射线穿空、洞外仍命中（盆体从地面下可见）', () => {
    const outline: Vec2[] = [{ x: -6, y: -4 }, { x: 6, y: -4 }, { x: 6, y: 4 }, { x: -6, y: 4 }];
    const ground = groundMeshOf(baseSettings([outline]));
    // 洞内（世界 z = -design y，洞覆盖 x∈[-6,6]、z∈[-4,4]）。
    expect(hitsGround(ground, 0, 0)).toBe(false);
    expect(hitsGround(ground, 5.9, 3.9)).toBe(false);
    // 洞外。
    expect(hitsGround(ground, 7.5, 0)).toBe(true);
    expect(hitsGround(ground, 0, 5.5)).toBe(true);
    expect(hitsGround(ground, 9.9, 9.9)).toBe(true);
  });

  it('重叠水面轮廓并集开洞（单洞不破面）；更新设置动态重建洞形', () => {
    const a: Vec2[] = [{ x: -6, y: -4 }, { x: 6, y: -4 }, { x: 6, y: 4 }, { x: -6, y: 4 }];
    const b: Vec2[] = [{ x: 0, y: -2 }, { x: 9, y: -2 }, { x: 9, y: 3 }, { x: 0, y: 3 }];
    // Viewport 派生路径：重叠轮廓先并集再交给 projectBase（单洞不破坏三角化）。
    const unioned = unionWaterOutlines([a, b]);
    expect(unioned).toHaveLength(1);
    const base = createProjectBase(baseSettings(unioned));
    const ground = base.group.getObjectByName('project-ground') as THREE.Mesh;
    ground.updateWorldMatrix(true, false);
    // 重叠带与两区域内部均穿空；并集外仍命中。
    expect(hitsGround(ground, 3, 0)).toBe(false);
    expect(hitsGround(ground, -5, 0)).toBe(false);
    expect(hitsGround(ground, 8.5, 0)).toBe(false);
    expect(hitsGround(ground, 9.5, 0)).toBe(true);

    // 分离水面区域＝两个独立洞（世界 z＝-设计 y）。
    const disjoint = unionWaterOutlines([
      [{ x: -6, y: -4 }, { x: -2, y: -4 }, { x: -2, y: 0 }, { x: -6, y: 0 }],
      [{ x: 2, y: 0 }, { x: 6, y: 0 }, { x: 6, y: 4 }, { x: 2, y: 4 }],
    ]);
    expect(disjoint).toHaveLength(2);
    base.update(baseSettings(disjoint));
    ground.updateWorldMatrix(true, false);
    // 洞 A：世界 x∈[-6,-2]、z∈[0,4]；洞 B：世界 x∈[2,6]、z∈[-4,0]。
    expect(hitsGround(ground, -4, 2)).toBe(false);
    expect(hitsGround(ground, 4, -2)).toBe(false);
    expect(hitsGround(ground, 0, 2)).toBe(true);

    // 动态更新：撤掉水面 → 地面恢复整面（不残留洞）。
    base.update(baseSettings([]));
    ground.updateWorldMatrix(true, false);
    expect(hitsGround(ground, 3, 0)).toBe(true);
    base.dispose();
  });
});
