import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { GROUND_PRESETS, type GroundPreset } from '../../src/domain/groundPreset';
import { createProjectBase, type ProjectBase, type ProjectBaseSettings } from '../../src/runtime/projectBase';

/**
 * 「默认场地、机位与铺装」改造（第 3 步）的性能预算（方案第三节「性能」）：对三种场地尺寸 × 五种地面预设各建一次
 * 项目底座，数底座里可见的可绘制对象与三角形——铺装画在地面那张网格的片元里，换预设不添绘制、不添几何。
 * 数法同 projectCityBudget.test.ts；上限一律写字面量——预算不许跟着常量放宽。
 */

/** 本步开工前底座里可见的可绘制对象：场地地面、外围地形地表与 project-city 下五张（下标即本步的基线）。 */
const DRAWABLES_BEFORE_STEP: ReadonlyArray<string> = [
  'project-city-building-ao', 'project-city-buildings', 'project-city-sidewalk', 'project-city-trees', 'project-city-trees-far',
  'project-ground', 'project-terrain-surface',
];
/** 方案点名的预算：本步新增绘制 ≤ 10 次。 */
const MAX_ADDED_DRAW_CALLS = 10;
/** 外围地形地表（环带网格）的三角形上限。 */
const MAX_SURFACE_TRIANGLES = 30000;
/** 既有预算：任何场地的 project-city 三角形 ≤ 200000。 */
const CITY_MAX_TRIANGLES = 200000;
/**
 * 各场地 project-city 三角形的上限：本步只有「中央带加横街」那一包加几何，上限＝它交接记的改前值＋100000。
 * 120×90 不在中央带切格之列（n＝1）——就钉上一轮的记档值，证明一格没动。
 */
const CITY_MAX_TRIANGLES_BY_SITE: ReadonlyArray<readonly [number, number, number]> = [
  [120, 90, 92942],
  [500, 500, 166802], // 66802 ＋ 100000
  [500, 100, 176258], // 76258 ＋ 100000
];
/** 场地的地面网格恒是这两个三角形（带洞前的整面）。 */
const GROUND_TRIANGLES = 2;

const settings = (width: number, depth: number, preset: GroundPreset): ProjectBaseSettings => ({
  site: { width, depth },
  environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
  ground: { preset, seed: 1001 },
});

type Drawable = THREE.Mesh | THREE.Line | THREE.Points;

/** 可绘制对象：网格、线、点（InstancedMesh 是 Mesh 的子类）——每个算一次绘制。 */
const isDrawable = (object: THREE.Object3D): object is Drawable =>
  object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points;

/** 自己与所有祖先都可见（traverse 不跳过隐藏的子树，可见性得沿祖先链自己判）。 */
const isVisible = (object: THREE.Object3D): boolean => {
  for (let node: THREE.Object3D | null = object; node; node = node.parent) {
    if (!node.visible) return false;
  }
  return true;
};

/** root 之下（含 root）的可绘制对象。 */
const drawablesUnder = (root: THREE.Object3D): Drawable[] => {
  const found: Drawable[] = [];
  root.traverse((object) => {
    if (isDrawable(object)) found.push(object);
  });
  return found;
};

/** 三角形数：索引数或顶点数除以 3，实例化网格再乘实例数；线与点不计三角形。 */
const triangleCount = (drawable: Drawable): number => {
  if (!(drawable instanceof THREE.Mesh)) return 0;
  const geometry = drawable.geometry;
  const perInstance = (geometry.index?.count ?? geometry.getAttribute('position').count) / 3;
  return perInstance * (drawable instanceof THREE.InstancedMesh ? drawable.count : 1);
};

/** 底座里可见的可绘制对象的名字（升序）。 */
const visibleDrawableNames = (base: ProjectBase): string[] =>
  drawablesUnder(base.group).filter(isVisible).map((drawable) => drawable.name).sort();

/** project-city 里可见的可绘制对象的三角形合计。 */
const cityTriangles = (base: ProjectBase): number =>
  drawablesUnder(base.group.getObjectByName('project-city') as THREE.Group)
    .filter(isVisible)
    .reduce((sum, drawable) => sum + triangleCount(drawable), 0);

for (const [width, depth, maxCityTriangles] of CITY_MAX_TRIANGLES_BY_SITE) {
  describe(`siteBaseBudget 默认场地、机位与铺装的性能预算：${width}×${depth}`, () => {
    let bases: ReadonlyArray<readonly [GroundPreset, ProjectBase]>;
    beforeAll(() => {
      bases = GROUND_PRESETS.map((preset) => [preset, createProjectBase(settings(width, depth, preset))] as const);
    });
    afterAll(() => {
      for (const [, base] of bases) base.dispose();
    });

    it('五种地面预设：底座里可见的可绘制对象恰是原来的七张，本步新增绘制 ≤ 10 次', () => {
      for (const [preset, base] of bases) {
        const names = visibleDrawableNames(base);
        expect(names, preset).toEqual(DRAWABLES_BEFORE_STEP);
        expect(names.length - DRAWABLES_BEFORE_STEP.length, preset).toBeLessThanOrEqual(MAX_ADDED_DRAW_CALLS);
      }
    });

    it('project-ground 恒 2 个三角形且五种预设是同一个几何；project-terrain-surface ≤ 30000', () => {
      const groundOf = (base: ProjectBase): THREE.Mesh =>
        base.group.getObjectByName('project-ground') as THREE.Mesh;
      const first = groundOf(bases[0]![1]).geometry;
      // 五个底座各建各的几何对象——比的是顶点位置与索引逐位相同。
      const verticesOf = (geometry: THREE.BufferGeometry): unknown => [
        Array.from(geometry.getAttribute('position').array as ArrayLike<number>),
        Array.from(geometry.index!.array as ArrayLike<number>),
      ];
      for (const [preset, base] of bases) {
        const ground = groundOf(base);
        expect(triangleCount(ground), preset).toBe(GROUND_TRIANGLES);
        expect(verticesOf(ground.geometry), preset).toEqual(verticesOf(first));
        const surface = base.group.getObjectByName('project-terrain-surface') as THREE.Mesh;
        expect(triangleCount(surface), preset).toBeLessThanOrEqual(MAX_SURFACE_TRIANGLES);
      }
      // 编辑器里只有一个底座，换预设走 update：来回切过五种预设，几何对象始终是同一个。
      const base = bases[0]![1];
      const geometry = groundOf(base).geometry;
      for (const preset of GROUND_PRESETS) {
        base.update(settings(width, depth, preset));
        expect(groundOf(base).geometry, preset).toBe(geometry);
      }
      expect(triangleCount(groundOf(base))).toBe(GROUND_TRIANGLES);
    });

    it(`project-city 三角形 ≤ ${maxCityTriangles}，且不超过既有的 200000`, () => {
      for (const [preset, base] of bases) {
        const triangles = cityTriangles(base);
        // 城市街区确实建出来了（不然预算是空过的）。
        expect(triangles, preset).toBeGreaterThan(0);
        expect(triangles, preset).toBeLessThanOrEqual(maxCityTriangles);
        expect(triangles, preset).toBeLessThanOrEqual(CITY_MAX_TRIANGLES);
      }
    });
  });
}
