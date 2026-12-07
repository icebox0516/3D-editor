import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { createProjectBase, type ProjectBase, type ProjectBaseSettings } from '../../src/runtime/projectBase';
import { CITY_MAX_DRAW_CALLS, CITY_MAX_TRIANGLES } from '../../src/runtime/projectCityLayout';

/**
 * 城市街区环境的性能预算（方案第三节「性能」）：对三种场地尺寸各建一次项目底座，数 project-city 里可见的
 * 可绘制对象（网格 / 实例化网格 / 线 / 点）与三角形；再钉住外围地形地表的三角形数，以及底座里
 * project-city 之外没有添过网格。上限一律写字面量——预算不许跟着常量放宽。
 */

/** 方案点名的预算：新增绘制 ≤ 20 次、新增三角形 ≤ 200000。 */
const MAX_DRAW_CALLS = 20;
const MAX_TRIANGLES = 200000;
/** 外围地形地表（环带网格）的三角形上限。 */
const MAX_SURFACE_TRIANGLES = 30000;
/** 城市街区环境之前底座里就有的三张网格：project-city 之外只许有它们。 */
const BASE_DRAWABLES = ['project-ground', 'project-terrain-surface', 'project-terrain-underlay'];
/** 三种场地尺寸：产品默认、产品上限、极小。 */
const SITES: ReadonlyArray<readonly [number, number]> = [[120, 90], [500, 500], [10, 10]];

type Drawable = THREE.Mesh | THREE.Line | THREE.Points;

const settings = (width: number, depth: number): ProjectBaseSettings => ({
  site: { width, depth },
  environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
  ground: { preset: 'maintained-lawn', seed: 1001 },
});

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

/** root 之下（含 root）的可绘制对象；skip 与它的子孙不计。 */
const drawablesUnder = (root: THREE.Object3D, skip?: THREE.Object3D): Drawable[] => {
  const found: Drawable[] = [];
  const walk = (object: THREE.Object3D): void => {
    if (object === skip) return;
    if (isDrawable(object)) found.push(object);
    for (const child of object.children) walk(child);
  };
  walk(root);
  return found;
};

/** 三角形数：索引数或顶点数除以 3，实例化网格再乘实例数；线与点不计三角形。 */
const triangleCount = (drawable: Drawable): number => {
  if (!(drawable instanceof THREE.Mesh)) return 0;
  const geometry = drawable.geometry;
  const perInstance = (geometry.index?.count ?? geometry.getAttribute('position').count) / 3;
  return perInstance * (drawable instanceof THREE.InstancedMesh ? drawable.count : 1);
};

for (const [width, depth] of SITES) {
  describe(`projectCityBudget 城市街区环境的性能预算：${width}×${depth}`, () => {
    let base: ProjectBase;
    beforeAll(() => {
      base = createProjectBase(settings(width, depth));
    });
    afterAll(() => {
      base.dispose();
    });

    it('project-city 里可见的可绘制对象 ≤ 20 个、三角形 ≤ 200000', () => {
      const city = base.group.getObjectByName('project-city') as THREE.Group;
      const visible = drawablesUnder(city).filter(isVisible);
      const triangles = visible.reduce((sum, drawable) => sum + triangleCount(drawable), 0);
      // 城市街区环境确实建出来了（不然预算是空过的）。
      expect(visible.length).toBeGreaterThan(0);
      expect(triangles).toBeGreaterThan(0);
      expect(visible.length).toBeLessThanOrEqual(MAX_DRAW_CALLS);
      expect(triangles).toBeLessThanOrEqual(MAX_TRIANGLES);
    });

    it('底座里 project-city 之外只有原有的三张网格，没有新增', () => {
      const city = base.group.getObjectByName('project-city') as THREE.Group;
      const others = drawablesUnder(base.group, city).map((drawable) => drawable.name).sort();
      expect(others).toEqual(BASE_DRAWABLES);
    });

    it('project-terrain-surface ≤ 30000 个三角形', () => {
      const surface = base.group.getObjectByName('project-terrain-surface') as THREE.Mesh;
      expect(triangleCount(surface)).toBeLessThanOrEqual(MAX_SURFACE_TRIANGLES);
    });
  });
}

it('预算常量就是方案点名的 20 与 200000（常量与这里写字面量的上限须一致）', () => {
  expect(CITY_MAX_DRAW_CALLS).toBe(MAX_DRAW_CALLS);
  expect(CITY_MAX_TRIANGLES).toBe(MAX_TRIANGLES);
});

/** 从着色器源码里取出以 signature 开头的那个函数的全文（到顶格的右花括号为止）。 */
const glslFunction = (source: string, signature: string): string => {
  const start = source.indexOf(signature);
  expect(start, `片元里没有 ${signature}`).toBeGreaterThanOrEqual(0);
  return source.slice(start, source.indexOf('\n}\n', start) + 2);
};

describe('projectCityBudget 回归守卫：楼宇着色器的编译警告', () => {
  // 第 8 包接线后编辑器控制台每编一次楼宇着色器出一条 X4000（cityWindows 可能未初始化）：D3D11 的 FXC
  // 对「分支里多个提前 return」的误报。改成「初值＋if / else if 里赋值＋末尾一次 return」后消失——
  // 无头的探针里看不到这条警告，只能在这里钉住写法。
  it('cityWindows 只在末尾 return 一次', () => {
    const base = createProjectBase(settings(120, 90));
    const buildings = base.group.getObjectByName('project-city-buildings') as THREE.Mesh<
      THREE.BufferGeometry, THREE.MeshStandardMaterial
    >;
    const shader = {
      vertexShader: '#include <common>\n#include <begin_vertex>',
      fragmentShader: '#include <common>\n#include <color_fragment>\n#include <roughnessmap_fragment>',
      uniforms: {} as Record<string, THREE.IUniform>,
    };
    (buildings.material.onBeforeCompile as unknown as (target: typeof shader) => void)(shader);
    base.dispose();
    const body = glslFunction(shader.fragmentShader, 'vec4 cityWindows(');
    expect(body).toContain('vec4 windows = vec4(0.0, 0.0, CITY_LOW_FLOOR, 1.0);');
    expect(body.match(/\breturn\b/g)).toHaveLength(1);
    expect(body.endsWith('return windows;\n}')).toBe(true);
  });
});
