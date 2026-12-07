import { describe, expect, it, vi } from 'vitest';
import * as THREE from 'three';
import {
  CITY_AO_INNER,
  CITY_AO_OUTER,
  CITY_AO_WIDTH,
  CITY_BASE_DARK,
  CITY_BASE_DARK_HEIGHT,
  CITY_CURB_RADIUS,
  CITY_CURB_STONE_COLOR,
  CITY_CURB_STONE_TOP_COLOR,
  CITY_CURB_STONE_WIDTH,
  CITY_GLASS_REFLECT,
  CITY_GLASS_ROUGHNESS,
  CITY_GLASS_SKY_COLOR,
  CITY_KIND_MACHINE,
  CITY_LOW_WALL_COLORS,
  CITY_MAX_TRIANGLES,
  CITY_METALNESS,
  CITY_MID_WALL_COLORS,
  CITY_PODIUM_HEIGHT,
  CITY_SLAB_LINE_HEIGHT,
  CITY_SIDEWALK_COLOR,
  CITY_SIDEWALK_INNER_COLOR,
  CITY_SIDEWALK_INNER_DROP,
  CITY_SIDEWALK_INNER_INSET,
  CITY_SIDEWALK_JOINT,
  CITY_SIDEWALK_JOINT_FADE,
  CITY_SIDEWALK_RISE,
  CITY_SIDEWALK_SLAB,
  CITY_SIDEWALK_WIDTH,
  CITY_SHADE_CELL,
  CITY_SHADE_PER_CELL,
  CITY_SHADE_SUN_MIN,
  CITY_TOWER_WALL_COLORS,
  CITY_TREE_COLORS,
  CITY_WALL_ROUGHNESS,
  CITY_WINDOW_FADE,
  cityMetrics,
  planCityBuildings,
  planCityTrees,
  type CityMetrics,
} from '../../src/runtime/projectCityLayout';
import { createProjectCity, type ProjectCity } from '../../src/runtime/projectCity';

const SHADE_UNIFORMS = ['uCityShadeSlots', 'uCityShadeBoxes', 'uCityShadeGrid', 'uCityShadeSun'];

/** 投影索引的一张槽纹理里某个格（自场地中心量起的世界坐标）登记的楼盒下标（0 起；空槽不计）。 */
const shadeSlotsAt = (city: ProjectCity, x: number, z: number): number[] => {
  const grid = city.shade.uniforms.uCityShadeGrid!.value as THREE.Vector4;
  const cells = grid.z;
  const cx = Math.floor(x / CITY_SHADE_CELL + cells / 2);
  const cz = Math.floor(z / CITY_SHADE_CELL + cells / 2);
  if (cx < 0 || cz < 0 || cx >= cells || cz >= cells) return [];
  const slots = (city.shade.uniforms.uCityShadeSlots!.value as THREE.DataTexture).image.data as Float32Array;
  const base = (cx * cells + cz) * CITY_SHADE_PER_CELL;
  return Array.from(slots.subarray(base, base + CITY_SHADE_PER_CELL)).filter((value) => value > 0).map((value) => value - 1);
};

/** 索引里第 index 个楼盒：[中心 x, 中心 z, 盒底 y, 半宽, 半深, 高]。 */
const shadeBoxAt = (city: ProjectCity, index: number): number[] => {
  const boxes = (city.shade.uniforms.uCityShadeBoxes!.value as THREE.DataTexture).image.data as Float32Array;
  return Array.from(boxes.subarray(index * 8, index * 8 + 6));
};

const create = (width: number, depth: number): ProjectCity =>
  createProjectCity({ site: { width, depth } });

const DEFAULT = cityMetrics({ width: 120, depth: 90 });

/** 整棵子树递归找到的、满足条件的对象。 */
const collect = (root: THREE.Object3D, pick: (object: THREE.Object3D) => boolean): THREE.Object3D[] => {
  const found: THREE.Object3D[] = [];
  root.traverse((object) => {
    if (pick(object)) found.push(object);
  });
  return found;
};

const isMesh = (object: THREE.Object3D): boolean => (object as THREE.Mesh).isMesh;
const isLight = (object: THREE.Object3D): boolean => (object as THREE.Light).isLight;

const sidewalkOf = (city: ProjectCity): THREE.Mesh =>
  city.group.getObjectByName('project-city-sidewalk') as THREE.Mesh;
const buildingsOf = (city: ProjectCity): THREE.Mesh =>
  city.group.getObjectByName('project-city-buildings') as THREE.Mesh;
const buildingAoOf = (city: ProjectCity): THREE.Mesh =>
  city.group.getObjectByName('project-city-building-ao') as THREE.Mesh;
/** 行道树的实例网格：level 0＝全档（带树干），1＝简档（只有树冠）。 */
const treesOf = (city: ProjectCity, level: 0 | 1): THREE.InstancedMesh =>
  city.group.getObjectByName(level === 0 ? 'project-city-trees' : 'project-city-trees-far') as THREE.InstancedMesh;

/** 一张非索引网格的三角形数（每三个顶点一个）。 */
const triangleCount = (mesh: THREE.Mesh): number => mesh.geometry.getAttribute('position').count / 3;

interface Vertex {
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  part: number;
  outer: number;
  along: number;
}

/** 人行道板的逐顶点数据（非索引，每三个顶点一个三角形）。 */
const verticesOf = (mesh: THREE.Mesh): Vertex[] => {
  const geometry = mesh.geometry;
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const part = geometry.getAttribute('aPart');
  const outer = geometry.getAttribute('aOuter');
  const along = geometry.getAttribute('aAlong');
  return Array.from({ length: position.count }, (_, index) => ({
    x: position.getX(index), y: position.getY(index), z: position.getZ(index),
    nx: normal.getX(index), ny: normal.getY(index), nz: normal.getZ(index),
    part: part.getX(index), outer: outer.getX(index), along: along.getX(index),
  }));
};

/** 点到场地矩形的距离（矩形内为 0）。 */
const rectangleDistance = (x: number, z: number, city: CityMetrics): number => Math.hypot(
  Math.max(Math.abs(x) - city.halfWidth, 0), Math.max(Math.abs(z) - city.halfDepth, 0),
);

/** 路缘线的周长：四条直边各 2×(半宽＋板宽−圆角半径)，四个圆弧合成一个整圆。 */
const curbPerimeter = (city: CityMetrics): number =>
  4 * (city.halfWidth + city.halfDepth + 2 * (CITY_SIDEWALK_WIDTH - city.curbRadius))
  + 2 * Math.PI * city.curbRadius;

/** 外沿那一行（aOuter＝0）里落在 ±x 两条直边上的顶点。 */
const onSideEdges = (vertices: Vertex[], city: CityMetrics): Vertex[] => vertices.filter((vertex) =>
  Math.abs(vertex.z) <= city.halfDepth + CITY_SIDEWALK_WIDTH - city.curbRadius - 1);

/** 直段上的断言：外沿离场地矩形 4.0，整块板不出 4 m 的带（圆角半径不足 4 m 的小场地，角上比 4 m 宽）。 */
const expectSidewalkBand = (city: ProjectCity, metrics: CityMetrics): void => {
  const top = verticesOf(sidewalkOf(city)).filter((vertex) => vertex.part === 0);
  const outer = onSideEdges(top.filter((vertex) => Math.abs(vertex.outer) < 1e-4), metrics);
  expect(outer.length).toBeGreaterThan(10);
  for (const vertex of outer) {
    expect(Math.abs(vertex.x)).toBeCloseTo(metrics.halfWidth + CITY_SIDEWALK_WIDTH, 5);
    expect(rectangleDistance(vertex.x, vertex.z, metrics)).toBeCloseTo(CITY_SIDEWALK_WIDTH, 5);
  }
  const bound = metrics.curbRadius >= CITY_SIDEWALK_WIDTH ? CITY_SIDEWALK_WIDTH + 1e-4 : Infinity;
  for (const vertex of top) {
    const distance = rectangleDistance(vertex.x, vertex.z, metrics);
    expect(distance).toBeGreaterThanOrEqual(-1e-4);
    expect(distance).toBeLessThanOrEqual(bound);
  }
};

/**
 * 把人行道板材质的 onBeforeCompile 喂给带 three 各注入点标记的假 shader：读得到接入后的源码与
 * uniform（不需要渲染器）。
 */
const compileSidewalk = (city: ProjectCity) => {
  const shader = {
    vertexShader: '#include <common>\n#include <begin_vertex>',
    fragmentShader: '#include <common>\n#include <color_fragment>\n#include <lights_fragment_begin>',
    uniforms: {} as Record<string, THREE.IUniform>,
  };
  const material = sidewalkOf(city).material as THREE.MeshStandardMaterial;
  (material.onBeforeCompile as unknown as (target: typeof shader) => void)(shader);
  return shader;
};

const glslColor = (hex: string): string => {
  const color = new THREE.Color(hex);
  return `vec3(${color.r.toFixed(6)}, ${color.g.toFixed(6)}, ${color.b.toFixed(6)})`;
};

interface FacadeVertex {
  x: number;
  y: number;
  z: number;
  nx: number;
  ny: number;
  nz: number;
  /** aFacade：u、v、墙宽、墙高（顶面上换成局部 x、z 与占地的 w、d）。 */
  facade: [number, number, number, number];
  /** aInfo：种类、种子、压暗、0。 */
  info: [number, number, number, number];
}

/** 楼宇的逐顶点数据（非索引；每个盒体 30 个顶点：+z、−z、+x、−x 四面墙与顶面各 6 个）。 */
const facadeVerticesOf = (mesh: THREE.Mesh): FacadeVertex[] => {
  const geometry = mesh.geometry;
  const position = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const facade = geometry.getAttribute('aFacade');
  const info = geometry.getAttribute('aInfo');
  return Array.from({ length: position.count }, (_, index) => ({
    x: position.getX(index), y: position.getY(index), z: position.getZ(index),
    nx: normal.getX(index), ny: normal.getY(index), nz: normal.getZ(index),
    facade: [facade.getX(index), facade.getY(index), facade.getZ(index), facade.getW(index)],
    info: [info.getX(index), info.getY(index), info.getZ(index), info.getW(index)],
  }));
};

interface AoVertex {
  x: number;
  y: number;
  z: number;
  /** 顶点色（三通道同值）：墙脚 0.55、外沿 1.0。 */
  tint: number;
}

/** 楼脚暗边环的逐顶点数据（非索引；每个盒体 24 个顶点，即四面各一个梯形）。 */
const aoVerticesOf = (mesh: THREE.Mesh): AoVertex[] => {
  const geometry = mesh.geometry;
  const position = geometry.getAttribute('position');
  const color = geometry.getAttribute('color');
  return Array.from({ length: position.count }, (_, index) => ({
    x: position.getX(index), y: position.getY(index), z: position.getZ(index), tint: color.getX(index),
  }));
};

type Point = { x: number; y: number; z: number };

/** 三角形 (a, b, c) 的几何法线（叉积，未归一化）。 */
const faceNormal = (a: Point, b: Point, c: Point): [number, number, number] => [
  (b.y - a.y) * (c.z - a.z) - (b.z - a.z) * (c.y - a.y),
  (b.z - a.z) * (c.x - a.x) - (b.x - a.x) * (c.z - a.z),
  (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x),
];

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1);
  return t * t * (3 - 2 * t);
};

/**
 * 把楼宇材质的 onBeforeCompile 喂给带 three 各注入点标记的假 shader：读得到接入后的源码与 uniform
 * （不需要渲染器）。
 */
const compileBuildings = (city: ProjectCity) => {
  const shader = {
    vertexShader: '#include <common>\n#include <begin_vertex>',
    fragmentShader: '#include <common>\n#include <color_fragment>\n#include <roughnessmap_fragment>\n#include <lights_fragment_begin>',
    uniforms: {} as Record<string, THREE.IUniform>,
  };
  const material = buildingsOf(city).material as THREE.MeshStandardMaterial;
  (material.onBeforeCompile as unknown as (target: typeof shader) => void)(shader);
  return shader;
};

describe('projectCity 城市街区环境：场地人行道板', () => {
  it('group 名 project-city，里面恰有五个可见网格（楼宇、楼脚暗边环、人行道板、两档行道树），没有任何灯', () => {
    const city = create(120, 90);
    expect(city.group.name).toBe('project-city');
    const meshes = collect(city.group, isMesh);
    expect(meshes.map((mesh) => mesh.name)).toEqual([
      'project-city-buildings', 'project-city-building-ao', 'project-city-sidewalk', 'project-city-trees',
      'project-city-trees-far',
    ]);
    expect(meshes.every((mesh) => mesh.visible)).toBe(true);
    expect(collect(city.group, isLight)).toEqual([]);
    // 不设 userData.layerId；人行道板既接收也投影，楼宇、暗边环与行道树都不投影不接收。
    for (const object of [city.group, ...meshes]) expect(object.userData.layerId).toBeUndefined();
    const sidewalk = sidewalkOf(city);
    expect(sidewalk.receiveShadow).toBe(true);
    expect(sidewalk.castShadow).toBe(true);
    for (const mesh of [buildingsOf(city), buildingAoOf(city), treesOf(city, 0), treesOf(city, 1)]) {
      expect(mesh.receiveShadow).toBe(false);
      expect(mesh.castShadow).toBe(false);
    }
  });

  it('stats.drawCalls＝5，triangles 是五张网格的三角形数之和（实例网格乘实例数）', () => {
    const city = create(120, 90);
    expect(city.stats.drawCalls).toBe(5);
    expect(city.stats.triangles).toBe(
      triangleCount(sidewalkOf(city)) + triangleCount(buildingsOf(city)) + triangleCount(buildingAoOf(city))
      + triangleCount(treesOf(city, 0)) * treesOf(city, 0).count
      + triangleCount(treesOf(city, 1)) * treesOf(city, 1).count,
    );
    expect(city.stats.triangles).toBeGreaterThan(0);
  });

  it('人行道顶面顶点 y＝0.15，直段上路缘线离场地矩形 4.0', () => {
    const city = create(120, 90);
    const top = verticesOf(sidewalkOf(city)).filter((vertex) => vertex.part === 0);
    expect(top.length).toBeGreaterThan(0);
    // 位置存成 Float32：0.15 落到最近的单精度值上
    for (const vertex of top) expect(vertex.y).toBeCloseTo(CITY_SIDEWALK_RISE, 6);
    expectSidewalkBand(city, DEFAULT);
    // ±z 两条直边同上
    const sideEdges = top.filter((vertex) => Math.abs(vertex.outer) < 1e-4
      && Math.abs(vertex.x) <= DEFAULT.halfWidth + CITY_SIDEWALK_WIDTH - CITY_CURB_RADIUS - 1);
    expect(sideEdges.length).toBeGreaterThan(10);
    for (const vertex of sideEdges) {
      expect(Math.abs(vertex.z)).toBeCloseTo(DEFAULT.halfDepth + CITY_SIDEWALK_WIDTH, 5);
    }
    // 角上外沿落在圆弧上：两个方向都过了内缩矩形的角（路缘线半宽半深各减圆角半径）的顶点，到那个角顶点
    // 的距离＝圆角半径
    const innerX = DEFAULT.halfWidth + CITY_SIDEWALK_WIDTH - CITY_CURB_RADIUS;
    const innerZ = DEFAULT.halfDepth + CITY_SIDEWALK_WIDTH - CITY_CURB_RADIUS;
    const arcs = top.filter((vertex) => Math.abs(vertex.outer) < 1e-4
      && Math.abs(vertex.x) > innerX + 0.5 && Math.abs(vertex.z) > innerZ + 0.5);
    expect(arcs.length).toBeGreaterThan(10);
    for (const vertex of arcs) {
      expect(Math.hypot(Math.abs(vertex.x) - innerX, Math.abs(vertex.z) - innerZ)).toBeCloseTo(CITY_CURB_RADIUS, 4);
    }
    // 内沿在场地矩形上；顶面三带的带边是路缘线的等距线（aOuter 即到路缘线的距离）
    const inner = onSideEdges(top.filter((vertex) => rectangleDistance(vertex.x, vertex.z, DEFAULT) < 1e-4), DEFAULT);
    expect(inner.length).toBeGreaterThan(10);
    for (const vertex of inner) expect(vertex.outer).toBeCloseTo(CITY_SIDEWALK_WIDTH, 4);
    for (const [inset, expected] of [
      [CITY_CURB_STONE_WIDTH, 3.7],
      [CITY_CURB_STONE_WIDTH + CITY_SIDEWALK_SLAB, 1.7],
    ] as const) {
      const row = onSideEdges(top.filter((vertex) => Math.abs(vertex.outer - inset) < 1e-4), DEFAULT);
      expect(row.length).toBeGreaterThan(10);
      for (const vertex of row) {
        expect(rectangleDistance(vertex.x, vertex.z, DEFAULT)).toBeCloseTo(expected, 4);
      }
    }
  });

  it('aAlong 是沿路缘线的米数：自 (半宽＋板宽, 0) 朝 +z 量，一周首尾接在整数块板上', () => {
    const city = create(120, 90);
    const outer = verticesOf(sidewalkOf(city)).filter((vertex) => vertex.part === 0 && Math.abs(vertex.outer) < 1e-4);
    // +x 直边的上段：米数就是 z（按周长配成整数块板后伸缩不到千分之一；收口那块的起点带上了整周）；
    // 相邻取样点不超过 3 m
    const fitted = CITY_SIDEWALK_SLAB * Math.round(curbPerimeter(DEFAULT) / CITY_SIDEWALK_SLAB);
    const upper = outer.filter((vertex) => vertex.x > DEFAULT.halfWidth + 3 && vertex.z >= 0
      && vertex.z <= DEFAULT.halfDepth + CITY_SIDEWALK_WIDTH - DEFAULT.curbRadius);
    expect(upper.length).toBeGreaterThan(10);
    for (const vertex of upper) {
      expect(Math.min(Math.abs(vertex.along - vertex.z), Math.abs(vertex.along - vertex.z - fitted))).toBeLessThan(0.05);
    }
    const sorted = upper.map((vertex) => vertex.z).sort((a, b) => a - b);
    for (let index = 1; index < sorted.length; index++) expect(sorted[index] - sorted[index - 1]).toBeLessThanOrEqual(3.0001);
    // 收口那一块跨过接缝：起点的米数加上整周（配板后的），接缝两侧的板缝对得上
    const alongs = outer.map((vertex) => vertex.along);
    expect(Math.min(...alongs)).toBeCloseTo(0, 5);
    expect(Math.max(...alongs)).toBeCloseTo(fitted, 4);
    expect(fitted).toBeGreaterThan(curbPerimeter(DEFAULT) * 0.99);
    expect(fitted).toBeLessThan(curbPerimeter(DEFAULT) * 1.01);
  });

  it('每个三角形的绕向与法线一致（正面朝外，没有退化的三角形）', () => {
    for (const [width, depth] of [[120, 90], [10, 10]] as const) {
      const vertices = verticesOf(sidewalkOf(create(width, depth)));
      for (let index = 0; index < vertices.length; index += 3) {
        const [a, b, c] = vertices.slice(index, index + 3);
        const crossX = (b.y - a.y) * (c.z - a.z) - (b.z - a.z) * (c.y - a.y);
        const crossY = (b.z - a.z) * (c.x - a.x) - (b.x - a.x) * (c.z - a.z);
        const crossZ = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
        expect(crossX * (a.nx + b.nx + c.nx) + crossY * (a.ny + b.ny + c.ny) + crossZ * (a.nz + b.nz + c.nz))
          .toBeGreaterThan(0);
      }
    }
  });

  it('路缘石立面自 0.15 落到路面的 0，内侧立面斜着垫到草坪下面', () => {
    const vertices = verticesOf(sidewalkOf(create(120, 90)));
    const curbFace = vertices.filter((vertex) => vertex.part === 1);
    expect(curbFace.length).toBeGreaterThan(0);
    expect(Math.max(...curbFace.map((vertex) => vertex.y))).toBeCloseTo(CITY_SIDEWALK_RISE, 6);
    expect(Math.min(...curbFace.map((vertex) => vertex.y))).toBeCloseTo(0, 6);
    // 路缘石立面在路缘线上，法线水平朝外
    for (const vertex of curbFace) {
      expect(Math.abs(vertex.outer)).toBeLessThan(1e-4);
      expect(vertex.ny).toBe(0);
      expect(vertex.nx * vertex.x + vertex.nz * vertex.z).toBeGreaterThan(0);
    }
    const innerFace = vertices.filter((vertex) => vertex.part === 2);
    const tops = innerFace.filter((vertex) => vertex.y > 0);
    const bottoms = innerFace.filter((vertex) => vertex.y < 0);
    expect(tops.length).toBeGreaterThan(0);
    expect(tops.length).toBe(bottoms.length);
    for (const vertex of tops) expect(vertex.y).toBeCloseTo(CITY_SIDEWALK_RISE, 6);
    for (const vertex of bottoms) expect(vertex.y).toBeCloseTo(-CITY_SIDEWALK_INNER_DROP, 6);
    for (const vertex of tops) expect(rectangleDistance(vertex.x, vertex.z, DEFAULT)).toBeCloseTo(0, 4);
    // 底点在场地内、沿射线离边界 0.1 m：沿射线向外 0.1 回到场地边界
    for (const vertex of bottoms) {
      const reach = Math.hypot(vertex.x, vertex.z);
      const scale = (reach + CITY_SIDEWALK_INNER_INSET) / reach;
      expect(rectangleDistance(vertex.x * scale, vertex.z * scale, DEFAULT)).toBeCloseTo(0, 4);
    }
    // 内侧立面的法线朝场地内并朝上
    for (const vertex of innerFace) {
      expect(vertex.ny).toBeGreaterThan(0);
      expect(vertex.nx * vertex.x + vertex.nz * vertex.z).toBeLessThan(0);
    }
  });

  it('假 shader：顶点带三个属性，片元按属性画反照率（自己没有循环），uniform 只有楼宇投影的四个', () => {
    const city = create(120, 90);
    const shader = compileSidewalk(city);
    for (const name of ['aPart', 'aOuter', 'aAlong']) {
      expect(shader.vertexShader).toContain(`attribute float ${name};`);
      expect(shader.vertexShader).toContain(`vSidewalk${name.slice(1)} = ${name};`);
    }
    for (const name of ['vSidewalkPart', 'vSidewalkOuter', 'vSidewalkAlong']) {
      expect(shader.vertexShader).toContain(`varying float ${name};`);
      expect(shader.fragmentShader).toContain(`varying float ${name};`);
    }
    for (const source of [shader.vertexShader, shader.fragmentShader]) {
      expect(source).toContain('varying vec3 vSidewalkWorld;');
    }
    expect(shader.vertexShader).toContain('#include <begin_vertex>\n\nvSidewalkPart = aPart;');
    const fragment = shader.fragmentShader;
    expect(fragment).toContain('#include <color_fragment>\n  diffuseColor.rgb = sidewalkAlbedo();');
    for (const text of [
      'vec3 sidewalkAlbedo()',
      'float sidewalkJoint(',
      'float sidewalkHash(',
      `const vec3 CITY_SIDEWALK = ${glslColor(CITY_SIDEWALK_COLOR)};`,
      `const vec3 CITY_CURB_STONE = ${glslColor(CITY_CURB_STONE_COLOR)};`,
      `const vec3 CITY_CURB_STONE_TOP = ${glslColor(CITY_CURB_STONE_TOP_COLOR)};`,
      `const vec3 CITY_SIDEWALK_INNER = ${glslColor(CITY_SIDEWALK_INNER_COLOR)};`,
      `const float CITY_CURB_STONE_WIDTH = ${CITY_CURB_STONE_WIDTH.toFixed(2)};`,
      `const float CITY_SIDEWALK_SLAB = ${CITY_SIDEWALK_SLAB.toFixed(1)};`,
      `const float CITY_SIDEWALK_JOINT_HALF = ${(CITY_SIDEWALK_JOINT / 2).toFixed(4)};`,
      `const vec2 CITY_SIDEWALK_JOINT_FADE = vec2(${CITY_SIDEWALK_JOINT_FADE[0].toFixed(1)}, ${CITY_SIDEWALK_JOINT_FADE[1].toFixed(1)});`,
      'distance(cameraPosition, vSidewalkWorld)',
    ]) {
      expect(fragment).toContain(text);
    }
    // 画反照率的那段自己没有循环；源码里唯一的循环是接进来的楼宇投影（sunShade，逐格最多 CITY_SHADE_PER_CELL 次）。
    // 灯光段（three 的 lights_fragment_begin）之前只有投影那一个循环。
    const loops = fragment.slice(0, fragment.indexOf('float sunShadeAmount')).match(/\b(?:for|while)\s*\(/g) ?? [];
    expect(loops).toHaveLength(1);
    expect(fragment).toContain(`for (int k = 0; k < ${CITY_SHADE_PER_CELL}; k++)`);
    expect(fragment).toContain('float sunShadeAmount = sunShade(vSidewalkWorld);');
    // 着色器文本是常量：uniform 只有楼宇投影那四个（索引两张纹理、格数、太阳方向），都借自 city.shade。
    expect(Object.keys(shader.uniforms)).toEqual(['uCityShadeSlots', 'uCityShadeBoxes', 'uCityShadeGrid', 'uCityShadeSun']);
    const material = sidewalkOf(city).material as THREE.MeshStandardMaterial;
    expect(material.customProgramCacheKey()).toBe('park-city-sidewalk:2');
  });

  it('setSite 到 500×500 后仍是五个网格、几何都换了（boundingSphere 有限），板贴着新的场地边界', () => {
    const city = create(120, 90);
    const before = [sidewalkOf(city), buildingsOf(city), buildingAoOf(city)];
    const geometries = before.map((mesh) => mesh.geometry);
    const materials = before.map((mesh) => mesh.material);
    const treesBefore = [treesOf(city, 0), treesOf(city, 1)];
    city.setSite({ width: 500, depth: 500 });
    const meshes = collect(city.group, isMesh);
    expect(meshes.length).toBe(5);
    expect(city.stats.drawCalls).toBe(5);
    // 行道树换成了新的实例网格，名字照旧。棵数不与 120×90 比多少：第 4 包把中央带切开、中央子格与另一向
    // 各圈都枚举后，500×500 近处（950 m 内）的街区变多，两档一少一多——第 4 包切开中央带时的实测值是
    // 120×90 为 301 / 1657、500×500 为 116 / 2021（近档 / 简档），只是当时的数，不是规则。
    const treesAfter = [treesOf(city, 0), treesOf(city, 1)];
    for (const [level, mesh] of treesAfter.entries()) {
      expect(mesh).not.toBe(treesBefore[level]);
      expect(mesh.geometry).toBe(treesBefore[level]!.geometry);
      expect(mesh.material).toBe(treesBefore[level]!.material);
      expect(mesh.count).toBe(planCityTrees({ width: 500, depth: 500 }).filter((tree) => tree.level === level).length);
      expect(Number.isFinite(mesh.boundingSphere!.radius)).toBe(true);
    }
    const after = [sidewalkOf(city), buildingsOf(city), buildingAoOf(city)];
    for (const [index, mesh] of after.entries()) {
      expect(mesh).toBe(before[index]);
      expect(mesh.geometry).not.toBe(geometries[index]);
      expect(mesh.material).toBe(materials[index]);
      mesh.geometry.computeBoundingSphere();
      expect(Number.isFinite(mesh.geometry.boundingSphere!.radius)).toBe(true);
    }
    const geometry = sidewalkOf(city).geometry;
    expect(geometry.boundingSphere!.radius).toBeGreaterThan(250);
    // 取样点左右不对称，包围球的球心略偏离场地中心：只要半径合理地包住整圈板（500×500 的半对角线≈354）
    expect(geometry.boundingSphere!.radius).toBeGreaterThan(350);
    expect(geometry.boundingSphere!.radius).toBeLessThan(365);
    // 500×500 上场地更大、贴环路的街区更少：楼宇跟着重新布点，三角形数变了，仍是每个盒体 10 个加每个暗边环 8 个
    const boxes = planCityBuildings({ width: 500, depth: 500 });
    expect(triangleCount(buildingsOf(city))).toBe(boxes.length * 10);
    expect(triangleCount(buildingAoOf(city))).toBe(boxes.filter((box) => box.kind !== CITY_KIND_MACHINE).length * 8);
    expectSidewalkBand(city, cityMetrics({ width: 500, depth: 500 }));
  });

  it('setSite 尺寸没变或非法时不换几何', () => {
    const city = create(120, 90);
    const before = [sidewalkOf(city), buildingsOf(city), buildingAoOf(city)].map((mesh) => mesh.geometry);
    city.setSite({ width: 120, depth: 90 });
    city.setSite({ width: 0, depth: 90 });
    city.setSite({ width: Number.NaN, depth: 90 });
    expect([sidewalkOf(city), buildingsOf(city), buildingAoOf(city)].map((mesh) => mesh.geometry)).toEqual(before);
  });

  it('场地尺寸非法时按默认场地算', () => {
    const fallback = createProjectCity({ site: { width: 0, depth: Number.NaN } });
    const expected = verticesOf(sidewalkOf(create(120, 90)));
    expect(verticesOf(sidewalkOf(fallback))).toEqual(expected);
  });

  it('120×90、500×500、10×10 的三角形数都不超过预算，坐标都是有限数', () => {
    for (const [width, depth] of [[120, 90], [500, 500], [10, 10]] as const) {
      const city = create(width, depth);
      expect(city.stats.triangles).toBeLessThanOrEqual(CITY_MAX_TRIANGLES);
      for (const mesh of [sidewalkOf(city), buildingsOf(city), buildingAoOf(city), treesOf(city, 0), treesOf(city, 1)]) {
        const positions = mesh.geometry.getAttribute('position').array as Float32Array;
        expect(positions.every(Number.isFinite)).toBe(true);
      }
      expectSidewalkBand(city, cityMetrics({ width, depth }));
    }
  });

  it('dispose 不抛错：释放自有的几何与材质，把 group 从父节点摘掉', () => {
    const city = create(120, 90);
    const parent = new THREE.Group();
    parent.add(city.group);
    const meshes = [sidewalkOf(city), buildingsOf(city), buildingAoOf(city)];
    const geometryDisposes = meshes.map((mesh) => vi.spyOn(mesh.geometry, 'dispose'));
    const materialDisposes = meshes.map((mesh) => vi.spyOn(mesh.material as THREE.Material, 'dispose'));
    expect(() => city.dispose()).not.toThrow();
    for (const spy of [...geometryDisposes, ...materialDisposes]) expect(spy).toHaveBeenCalledTimes(1);
    expect(city.group.parent).toBeNull();
    expect(parent.children).toEqual([]);
    expect(city.group.children).toEqual([]);
    expect(() => city.dispose()).not.toThrow();
    for (const spy of [...geometryDisposes, ...materialDisposes]) expect(spy).toHaveBeenCalledTimes(1);
    expect(() => city.setSite({ width: 500, depth: 500 })).not.toThrow();
  });

  it('dispose 释放两档行道树的几何、实例与共用的一份材质', () => {
    const city = create(120, 90);
    const trees = [treesOf(city, 0), treesOf(city, 1)];
    expect(trees[0]!.material).toBe(trees[1]!.material);
    const geometryDisposes = trees.map((mesh) => vi.spyOn(mesh.geometry, 'dispose'));
    const materialDispose = vi.spyOn(trees[0]!.material as THREE.Material, 'dispose');
    const instanceDisposes = trees.map((mesh) => vi.spyOn(mesh, 'dispose'));
    city.dispose();
    for (const spy of geometryDisposes) expect(spy).toHaveBeenCalledTimes(1);
    for (const spy of instanceDisposes) expect(spy).toHaveBeenCalledTimes(1);
    expect(materialDispose).toHaveBeenCalledTimes(2);
  });
});

describe('projectCity 城市街区环境：行道树', () => {
  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const rotation = new THREE.Quaternion();
  const scale = new THREE.Vector3();

  it('两档实例网格的实例数等于布点表各档的棵数；逐棵的平移＝树冠中心、缩放＝冠半径、没有旋转', () => {
    const city = create(120, 90);
    const plan = planCityTrees({ width: 120, depth: 90 });
    for (const level of [0, 1] as const) {
      const mesh = treesOf(city, level);
      const trees = plan.filter((tree) => tree.level === level);
      expect(mesh.isInstancedMesh).toBe(true);
      expect(mesh.count).toBe(trees.length);
      expect(trees.length).toBeGreaterThan(0);
      for (const [index, tree] of trees.entries()) {
        mesh.getMatrixAt(index, matrix);
        matrix.decompose(position, rotation, scale);
        expect(position.x).toBeCloseTo(tree.x, 4);
        expect(position.z).toBeCloseTo(tree.z, 4);
        expect(position.y).toBe(0);
        expect(rotation.angleTo(new THREE.Quaternion())).toBeCloseTo(0, 6);
        expect(scale.x).toBeCloseTo(tree.radius, 6);
        expect(scale.y).toBeCloseTo(tree.radius, 6);
        expect(scale.z).toBeCloseTo(tree.radius, 6);
      }
    }
  });

  it('实例色是两色树冠之间的一色', () => {
    const city = create(120, 90);
    const plan = planCityTrees({ width: 120, depth: 90 });
    const from = new THREE.Color(CITY_TREE_COLORS[0]);
    const to = new THREE.Color(CITY_TREE_COLORS[1]);
    const color = new THREE.Color();
    for (const level of [0, 1] as const) {
      const mesh = treesOf(city, level);
      const trees = plan.filter((tree) => tree.level === level);
      expect(mesh.instanceColor).not.toBeNull();
      for (const [index, tree] of trees.entries()) {
        mesh.getColorAt(index, color);
        const expected = from.clone().lerp(to, tree.tint);
        expect(color.r).toBeCloseTo(expected.r, 6);
        expect(color.g).toBeCloseTo(expected.g, 6);
        expect(color.b).toBeCloseTo(expected.b, 6);
      }
    }
  });

  it('几何：全档是 80 面的树冠加 10 个三角形的树干，简档只有 20 面的树冠；法线是单位长的面法线、朝外', () => {
    const city = create(120, 90);
    const near = treesOf(city, 0).geometry;
    const far = treesOf(city, 1).geometry;
    expect(triangleCount(treesOf(city, 0))).toBe(90);
    expect(triangleCount(treesOf(city, 1))).toBe(20);
    expect(near.getAttribute('position').count).toBe(270);
    expect(far.getAttribute('position').count).toBe(60);
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();
    const face = new THREE.Vector3();
    const corner = new THREE.Vector3();
    const outward = new THREE.Vector3();
    for (const [geometry, crownVertices] of [[near, 240], [far, 60]] as const) {
      expect(geometry.index).toBeNull();
      const position = geometry.getAttribute('position');
      const normal = geometry.getAttribute('normal');
      const color = geometry.getAttribute('color');
      for (let index = 0; index < position.count; index += 3) {
        a.fromBufferAttribute(position, index);
        b.fromBufferAttribute(position, index + 1);
        c.fromBufferAttribute(position, index + 2);
        face.crossVectors(b.clone().sub(a), c.clone().sub(a)).normalize();
        // 树冠的面：面法线自冠心朝外。
        if (index < crownVertices) {
          outward.set(a.x, a.y - 1.6, a.z);
          expect(face.dot(outward)).toBeGreaterThan(0);
        }
        for (const vertex of [index, index + 1, index + 2]) {
          corner.fromBufferAttribute(normal, vertex);
          expect(corner.length()).toBeCloseTo(1, 5);
          // 三个顶点的法线都与面法线同向（平直着色）。
          expect(corner.dot(face)).toBeGreaterThan(0.99);
          expect(Number.isFinite(color.getX(vertex))).toBe(true);
          expect(color.getX(vertex)).toBeGreaterThan(0);
          // 树冠的顶点色是灰白的明暗起伏（0.73–1.27）；树干的是「树干色 ÷ 平均冠色」，三个通道各不相同。
          if (vertex < crownVertices) {
            expect(color.getX(vertex)).toBeLessThan(1.3);
            expect(color.getY(vertex)).toBe(color.getX(vertex));
          } else {
            expect(color.getX(vertex)).not.toBe(color.getY(vertex));
          }
        }
      }
    }
    // 树干（全档的第 241 个顶点起）：10 个三角形，在冠的下面伸进冠里，底略埋进地面，离树根轴不超过 8 cm。
    const trunk = near.getAttribute('position');
    let lowest = Number.POSITIVE_INFINITY;
    let highest = Number.NEGATIVE_INFINITY;
    for (let index = 240; index < trunk.count; index += 1) {
      lowest = Math.min(lowest, trunk.getY(index));
      highest = Math.max(highest, trunk.getY(index));
      expect(Math.hypot(trunk.getX(index), trunk.getZ(index))).toBeLessThan(0.08);
    }
    expect(lowest).toBeLessThan(0);
    expect(highest).toBeGreaterThan(1);
    expect(highest).toBeLessThan(1.6);
  });

  it('树材质：顶点色开、金属度 0；假 shader 里世界坐标乘了实例矩阵，片元接了楼宇投影的四个 uniform；缓存键 park-city-trees:1', () => {
    const city = create(120, 90);
    const material = treesOf(city, 0).material as THREE.MeshStandardMaterial;
    expect(material.vertexColors).toBe(true);
    expect(material.metalness).toBe(0);
    const shader = {
      vertexShader: '#include <common>\n#include <begin_vertex>',
      fragmentShader: '#include <common>\n#include <lights_fragment_begin>',
      uniforms: {} as Record<string, THREE.IUniform>,
    };
    (material.onBeforeCompile as unknown as (target: typeof shader) => void)(shader);
    expect(shader.vertexShader).toContain('varying vec3 vTreeWorld;');
    // 片元里也要有这个 varying：投影求交在片元里做（第一次截图时漏了它，真实 WebGL2 报 undeclared identifier）。
    expect(shader.fragmentShader).toContain('varying vec3 vTreeWorld;');
    expect(shader.vertexShader).toContain(
      '#include <begin_vertex>\n\nvTreeWorld = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;',
    );
    expect(shader.fragmentShader).toContain('float sunShade(vec3 worldPosition)');
    expect(shader.fragmentShader.match(/directLight\.color \*= 1\.0 - sunShadeAmount;/g)).toHaveLength(2);
    expect(Object.keys(shader.uniforms)).toEqual(SHADE_UNIFORMS);
    expect(material.customProgramCacheKey()).toBe('park-city-trees:1');
  });

  it('setSite 尺寸没变或非法时不换实例网格；dispose 之后 setSite 是空操作', () => {
    const city = create(120, 90);
    const before = [treesOf(city, 0), treesOf(city, 1)];
    city.setSite({ width: 120, depth: 90 });
    city.setSite({ width: 0, depth: 90 });
    expect([treesOf(city, 0), treesOf(city, 1)]).toEqual(before);
    city.dispose();
    expect(() => city.setSite({ width: 500, depth: 500 })).not.toThrow();
    expect(city.group.children).toEqual([]);
  });
});

describe('projectCity 城市街区环境：楼宇与楼脚暗边环', () => {
  /** 120×90 上布点表的全部盒体。 */
  const BOXES = planCityBuildings({ width: 120, depth: 90 });

  it('布点表的每个盒体是 4 面墙＋1 面顶（没有底）：非索引、平直法线，墙自 y＝0 起到盒顶，三角形绕向与法线一致', () => {
    expect(BOXES.length).toBeGreaterThan(1000);
    const city = create(120, 90);
    const geometry = buildingsOf(city).geometry;
    expect(geometry.index).toBeNull();
    expect(Object.keys(geometry.attributes).sort()).toEqual(['aFacade', 'aInfo', 'normal', 'position']);
    const vertices = facadeVerticesOf(buildingsOf(city));
    expect(vertices.length).toBe(BOXES.length * 30);
    const broken: number[] = [];
    for (const [index, box] of BOXES.entries()) {
      const x0 = box.x - box.w / 2;
      const x1 = box.x + box.w / 2;
      const z0 = box.z - box.d / 2;
      const z1 = box.z + box.d / 2;
      const top = box.y + box.h;
      // 每面两个三角形：+z、−z、+x、−x 四面墙，顶面。
      const faces = [0, 6, 12, 18, 24].map((start) => vertices.slice(index * 30 + start, index * 30 + start + 6));
      const near = (a: number, b: number): boolean => Math.abs(a - b) < 1e-3;
      const onPlane = (face: FacadeVertex[], pick: (vertex: FacadeVertex) => boolean): boolean =>
        face.every(pick);
      let ok = true;
      for (const [side, face] of faces.entries()) {
        const normal = face[0];
        // 平直法线；没有朝下的面。
        ok = ok && face.every((vertex) => vertex.nx === normal.nx && vertex.ny === normal.ny && vertex.nz === normal.nz);
        for (const start of [0, 3]) {
          const [a, b, c] = face.slice(start, start + 3);
          const cross = faceNormal(a, b, c);
          ok = ok && cross[0] * normal.nx + cross[1] * normal.ny + cross[2] * normal.nz > 1e-6;
        }
        if (side < 4) {
          // 墙自 y＝0 起、到盒顶；整面在这个盒体的那个侧面上。
          ok = ok && face.filter((vertex) => vertex.y === 0).length === 3;
          ok = ok && face.filter((vertex) => near(vertex.y, top)).length === 3;
          // 位置存成 Float32：范围两端留出舍入余量
          const within = (value: number, low: number, high: number): boolean => value >= low - 1e-3 && value <= high + 1e-3;
          ok = ok && onPlane(face, (vertex) => within(vertex.y, 0, top));
          const walls = [
            (vertex: FacadeVertex): boolean => near(vertex.z, z1) && within(vertex.x, x0, x1),
            (vertex: FacadeVertex): boolean => near(vertex.z, z0) && within(vertex.x, x0, x1),
            (vertex: FacadeVertex): boolean => near(vertex.x, x1) && within(vertex.z, z0, z1),
            (vertex: FacadeVertex): boolean => near(vertex.x, x0) && within(vertex.z, z0, z1),
          ];
          ok = ok && onPlane(face, walls[side]);
          ok = ok && [normal.nx, normal.ny, normal.nz].join() === [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]][side].join();
        } else {
          ok = ok && [normal.nx, normal.ny, normal.nz].join() === [0, 1, 0].join();
          ok = ok && onPlane(face, (vertex) => near(vertex.y, top)
            && (near(vertex.x, x0) || near(vertex.x, x1)) && (near(vertex.z, z0) || near(vertex.z, z1)));
          // 顶面四个角各出现一次以上（两个三角形共六个顶点）
          ok = ok && new Set(face.map((vertex) => `${near(vertex.x, x0) ? 'x0' : 'x1'}${near(vertex.z, z0) ? 'z0' : 'z1'}`)).size === 4;
        }
      }
      if (!ok) broken.push(index);
    }
    expect(broken.slice(0, 10)).toEqual([]);
  });

  it('aFacade：墙顶点的 (沿墙距离 u、离地高 v、墙宽、墙高)——v 就是 y、落在 [0, 墙高] 里，墙高是盒顶；顶面换成局部 x、z 与占地 w、d', () => {
    const vertices = facadeVerticesOf(buildingsOf(create(120, 90)));
    const broken: number[] = [];
    for (const [index, box] of BOXES.entries()) {
      const own = vertices.slice(index * 30, index * 30 + 30);
      const top = box.y + box.h;
      const near = (a: number, b: number): boolean => Math.abs(a - b) < 1e-3;
      let ok = true;
      for (const [n, vertex] of own.entries()) {
        const [u, v, width, height] = vertex.facade;
        if (n < 24) {
          // 墙：离地高就是高度坐标，自 0（墙脚）到墙高（盒顶）；墙宽是这面墙的长。
          const side = Math.floor(n / 6);
          const length = side < 2 ? box.w : box.d;
          ok = ok && v === vertex.y && v >= 0 && v <= height && near(height, top) && near(width, length);
          // 沿墙距离自这面墙的左端（从外面看）量起
          const expected = [vertex.x - (box.x - box.w / 2), box.x + box.w / 2 - vertex.x,
            box.z + box.d / 2 - vertex.z, vertex.z - (box.z - box.d / 2)][side];
          ok = ok && near(u, expected);
        } else {
          ok = ok && near(u, vertex.x - box.x) && near(v, vertex.z - box.z) && near(width, box.w) && near(height, box.d);
        }
        if (!ok) break;
      }
      if (!ok) broken.push(index);
    }
    expect(broken.slice(0, 10)).toEqual([]);
    // 全部墙顶点的离地高都在自己那面墙的 [0, 墙高] 里，墙高里含塔楼与机房脚下那段（盒底标高）。
    const walls = vertices.filter((vertex) => vertex.ny === 0);
    expect(walls.length).toBe(BOXES.length * 24);
    for (const vertex of walls) {
      expect(vertex.facade[1]).toBeGreaterThanOrEqual(0);
      expect(vertex.facade[1]).toBeLessThanOrEqual(vertex.facade[3]);
    }
    const elevated = BOXES.filter((box) => box.y > 0);
    expect(elevated.length).toBeGreaterThan(100);
    for (const [index, box] of BOXES.entries()) {
      if (box.y === 0) continue;
      const heights = new Set(vertices.slice(index * 30, index * 30 + 24).map((vertex) => vertex.facade[3]));
      expect(heights.size).toBe(1);
      expect([...heights][0]).toBeCloseTo(box.y + box.h, 3);
    }
  });

  it('aInfo：(种类、量化到 1/4096 的种子、压暗、0)——墙上的压暗是 0.78＋0.22×smoothstep(0, 3.5, v)，顶面是 1', () => {
    const vertices = facadeVerticesOf(buildingsOf(create(120, 90)));
    const broken: number[] = [];
    for (const [index, box] of BOXES.entries()) {
      const own = vertices.slice(index * 30, index * 30 + 30);
      const seed = Math.floor(box.seed * 4096) / 4096;
      const ok = own.every((vertex, n) => vertex.info[0] === box.kind && vertex.info[1] === seed
        && (n < 24
          ? Math.abs(vertex.info[2] - (CITY_BASE_DARK + (1 - CITY_BASE_DARK) * smoothstep(0, CITY_BASE_DARK_HEIGHT, vertex.y))) < 1e-6
          : vertex.info[2] === 1)
        && vertex.info[3] === 0);
      if (!ok) broken.push(index);
    }
    expect(broken.slice(0, 10)).toEqual([]);
    // 墙脚 0.78、3.5 m 以上 1
    const foot = vertices.filter((vertex) => vertex.ny === 0 && vertex.y === 0);
    expect(foot.length).toBeGreaterThan(100);
    for (const vertex of foot) expect(vertex.info[2]).toBeCloseTo(CITY_BASE_DARK, 6);
  });

  it('楼脚暗边环：除机房外每个盒体脚下一圈 8 个三角形的平环，画在盒底之上 0.03 m，顶点色自墙脚 0.55 渐到外沿 1.0', () => {
    const ringed = BOXES.filter((box) => box.kind !== CITY_KIND_MACHINE);
    expect(ringed.length).toBeGreaterThan(500);
    const city = create(120, 90);
    const geometry = buildingAoOf(city).geometry;
    expect(geometry.index).toBeNull();
    expect(Object.keys(geometry.attributes).sort()).toEqual(['color', 'position']);
    const vertices = aoVerticesOf(buildingAoOf(city));
    expect(vertices.length).toBe(ringed.length * 24);
    const broken: number[] = [];
    for (const [index, box] of ringed.entries()) {
      const own = vertices.slice(index * 24, index * 24 + 24);
      const x0 = box.x - box.w / 2;
      const x1 = box.x + box.w / 2;
      const z0 = box.z - box.d / 2;
      const z1 = box.z + box.d / 2;
      const near = (a: number, b: number): boolean => Math.abs(a - b) < 1e-3;
      // 顶点色存成 Float32（0.55 落到最近的单精度值上），按大小分内外
      const inner = own.filter((vertex) => vertex.tint < 0.8);
      const outer = own.filter((vertex) => vertex.tint >= 0.8);
      let ok = own.every((vertex) => near(vertex.y, box.y + 0.03));
      ok = ok && inner.every((vertex) => Math.abs(vertex.tint - CITY_AO_INNER) < 1e-6) && outer.every((vertex) => vertex.tint === CITY_AO_OUTER);
      // 内沿贴着墙脚（盒体四角），外沿在四面各让出环宽
      ok = ok && inner.length === 12 && outer.length === 12;
      ok = ok && inner.every((vertex) => (near(vertex.x, x0) || near(vertex.x, x1)) && (near(vertex.z, z0) || near(vertex.z, z1)));
      ok = ok && outer.every((vertex) => (near(vertex.x, x0 - CITY_AO_WIDTH) || near(vertex.x, x1 + CITY_AO_WIDTH))
        && (near(vertex.z, z0 - CITY_AO_WIDTH) || near(vertex.z, z1 + CITY_AO_WIDTH)));
      for (let start = 0; start < 24; start += 3) {
        const [a, b, c] = vertices.slice(index * 24 + start, index * 24 + start + 3);
        // 朝上的面：俯视逆时针，面积不为零
        ok = ok && faceNormal(a, b, c)[1] > 1e-3;
      }
      if (!ok) broken.push(index);
    }
    expect(broken.slice(0, 10)).toEqual([]);
    // 落地的盒体 0.03、塔楼 9.03；机房没有环
    const heights = new Set(vertices.map((vertex) => vertex.y.toFixed(2)));
    expect([...heights].sort()).toEqual(['0.03', (CITY_PODIUM_HEIGHT + 0.03).toFixed(2)]);
  });

  it('假 shader：顶点带两个属性，片元按属性画立面（含窗格函数）并换玻璃的粗糙度（自己没有循环），uniform 只有楼宇投影的四个', () => {
    const city = create(120, 90);
    const shader = compileBuildings(city);
    for (const name of ['aFacade', 'aInfo']) {
      expect(shader.vertexShader).toContain(`attribute vec4 ${name};`);
      expect(shader.vertexShader).toContain(`v${name.slice(1)} = ${name};`);
    }
    for (const name of ['vFacade', 'vInfo']) {
      expect(shader.vertexShader).toContain(`varying vec4 ${name};`);
      expect(shader.fragmentShader).toContain(`varying vec4 ${name};`);
    }
    for (const source of [shader.vertexShader, shader.fragmentShader]) {
      expect(source).toContain('varying vec3 vBuildingWorld;');
      expect(source).toContain('varying float vFacadeUp;');
    }
    expect(shader.vertexShader).toContain('#include <begin_vertex>\n\nvFacade = aFacade;');
    const fragment = shader.fragmentShader;
    expect(fragment).toContain('#include <color_fragment>\n  diffuseColor.rgb = buildingFacade();');
    expect(fragment).toContain(
      '#include <roughnessmap_fragment>\n  roughnessFactor = mix(roughnessFactor, CITY_GLASS_ROUGHNESS, buildingGlass);',
    );
    for (const text of [
      `const float CITY_GLASS_ROUGHNESS = ${CITY_GLASS_ROUGHNESS.toFixed(2)};`,
      'vec3 buildingFacade()',
      'vec4 cityWindows(',
      'float citySpan(',
      'float buildingHash(',
      `const vec3 CITY_LOW_WALL_0 = ${glslColor(CITY_LOW_WALL_COLORS[0])};`,
      `const vec3 CITY_MID_WALL_0 = ${glslColor(CITY_MID_WALL_COLORS[0])};`,
      `const vec3 CITY_TOWER_WALL_1 = ${glslColor(CITY_TOWER_WALL_COLORS[1])};`,
      `const vec2 CITY_WINDOW_FADE = vec2(${CITY_WINDOW_FADE[0].toFixed(1)}, ${CITY_WINDOW_FADE[1].toFixed(1)});`,
      'length(viewOffset)',
      // 第 2 轮修图的立面细节：玻璃按格掺「映着天」的亮色并随视线掠射加强；每层一道暗线、竖向拼缝、半米一格的细颗粒。
      `const vec3 CITY_GLASS_SKY = ${glslColor(CITY_GLASS_SKY_COLOR)};`,
      `const vec2 CITY_GLASS_REFLECT = vec2(${CITY_GLASS_REFLECT[0].toFixed(2)}, ${CITY_GLASS_REFLECT[1].toFixed(2)});`,
      'vec3 glassColor = mix(glass, glassSky, reflect) * (shade * dark);',
      `const float CITY_SLAB_LINE_HEIGHT = ${CITY_SLAB_LINE_HEIGHT.toFixed(2)};`,
      'citySpan(cityCell(v, windows.z), 0.0, CITY_SLAB_LINE_HEIGHT, windows.z, vFootprint)',
      'const float CITY_WALL_JOINT_WIDTH = 0.08;',
      'citySpan(cityCentered(center, panePitch), -0.5 * CITY_WALL_JOINT_WIDTH, 0.5 * CITY_WALL_JOINT_WIDTH,',
      'BUILDING_GRAIN_SEED) - 0.5) * 2.0 * CITY_WALL_GRAIN * grainKeep;',
    ]) {
      expect(fragment).toContain(text);
    }
    // 画立面的那段自己没有循环；源码里唯一的循环是接进来的楼宇投影（sunShade）。
    // 灯光段（three 的 lights_fragment_begin）之前只有投影那一个循环。
    const loops = fragment.slice(0, fragment.indexOf('float sunShadeAmount')).match(/\b(?:for|while)\s*\(/g) ?? [];
    expect(loops).toHaveLength(1);
    expect(fragment).toContain(`for (int k = 0; k < ${CITY_SHADE_PER_CELL}; k++)`);
    // 墙与屋面沿法线抬 5 cm 再求交：射线不从自己的盒体里出发（否则受光墙整面被判成自遮）。
    expect(fragment).toContain('float sunShadeAmount = sunShade(vBuildingWorld + vBuildingNormal * 0.05);');
    for (const source of [shader.vertexShader, shader.fragmentShader]) {
      expect(source).toContain('varying vec3 vBuildingNormal;');
    }
    expect(shader.vertexShader).toContain('vBuildingNormal = objectNormal;');
    // 着色器文本是常量：uniform 只有楼宇投影那四个。
    expect(Object.keys(shader.uniforms)).toEqual(['uCityShadeSlots', 'uCityShadeBoxes', 'uCityShadeGrid', 'uCityShadeSun']);
    const material = buildingsOf(city).material as THREE.MeshStandardMaterial;
    expect(material.customProgramCacheKey()).toBe('park-city-buildings:3');
    expect(material.roughness).toBe(CITY_WALL_ROUGHNESS);
    expect(material.metalness).toBe(CITY_METALNESS);
  });

  it('暗边环材质：顶点色正片叠底（预乘 alpha、不写深度、polygonOffset −1／−4、不参与色调映射与雾）', () => {
    const material = buildingAoOf(create(120, 90)).material as THREE.MeshBasicMaterial;
    expect(material.isMeshBasicMaterial).toBe(true);
    expect(material.vertexColors).toBe(true);
    expect(material.transparent).toBe(true);
    // three 的 MultiplyBlending 须配预乘 alpha：顶点色的 alpha 是 1，预乘不改色
    expect(material.premultipliedAlpha).toBe(true);
    expect(material.depthWrite).toBe(false);
    expect(material.blending).toBe(THREE.MultiplyBlending);
    expect(material.polygonOffset).toBe(true);
    expect(material.polygonOffsetFactor).toBe(-1);
    expect(material.polygonOffsetUnits).toBe(-4);
    expect(material.toneMapped).toBe(false);
    expect(material.fog).toBe(false);
  });
});

describe('projectCity 城市街区环境：楼宇投影的索引', () => {
  /** 默认机位的太阳：方位角 135°、仰角 42°（世界坐标）。 */
  const elevation = (Math.PI * 42) / 180;
  const SUN = {
    x: Math.cos(elevation) * Math.SQRT1_2, y: Math.sin(elevation), z: -Math.cos(elevation) * Math.SQRT1_2,
  };
  const slotsOf = (city: ProjectCity): Float32Array =>
    (city.shade.uniforms.uCityShadeSlots!.value as THREE.DataTexture).image.data as Float32Array;
  const sunOf = (city: ProjectCity): THREE.Vector3 => city.shade.uniforms.uCityShadeSun!.value as THREE.Vector3;

  it('没调过 setSun 时索引为空（槽全 0、方向为 0）；两处材质拿到的是 city.shade 的同一份 uniform', () => {
    const city = create(120, 90);
    expect(Array.from(slotsOf(city)).every((value) => value === 0)).toBe(true);
    expect(sunOf(city).equals(new THREE.Vector3())).toBe(true);
    const sidewalk = compileSidewalk(city).uniforms;
    const buildings = compileBuildings(city).uniforms;
    for (const name of SHADE_UNIFORMS) {
      expect(sidewalk[name]).toBe(city.shade.uniforms[name]);
      expect(buildings[name]).toBe(city.shade.uniforms[name]);
    }
    expect(city.shade.glsl).toContain('float sunShade(vec3 worldPosition)');
  });

  it('setSun 后索引按太阳方向重建：每个楼盒落到地面的影子尖端所在的格登记着它（溢出的格只留盒顶最高的几个，不少于九成五）', () => {
    const city = create(120, 90);
    city.setSun(SUN);
    const boxes = planCityBuildings({ width: 120, depth: 90 });
    let found = 0;
    for (let index = 0; index < boxes.length; index += 1) {
      const box = boxes[index]!;
      // 影子尖端＝盒顶中心沿日光落到地面：从那里朝太阳看正好穿过盒顶中心，必被这个盒遮住。
      const tipX = box.x - (SUN.x / SUN.y) * (box.y + box.h);
      const tipZ = box.z - (SUN.z / SUN.y) * (box.y + box.h);
      if (shadeSlotsAt(city, tipX, tipZ).includes(index)) found += 1;
    }
    expect(found / boxes.length).toBeGreaterThan(0.95);
    // 楼盒数据：中心、盒底、半宽半深、高都对得上布点表（机房也在里面——它往屋面上落影）。
    // 楼盒数据存成单精度：中心、盒底、半宽半深、高都对得上布点表（五位小数内）。
    const first = shadeBoxAt(city, 0);
    [boxes[0]!.x, boxes[0]!.z, boxes[0]!.y, boxes[0]!.w / 2, boxes[0]!.d / 2, boxes[0]!.h].forEach((value, axis) => {
      expect(first[axis]).toBeCloseTo(value, 5);
    });
    expect((city.shade.uniforms.uCityShadeBoxes!.value as THREE.DataTexture).image.height)
      .toBe(Math.ceil((boxes.length * 2) / 2048));
    // 方向写进 uniform（各分量都过下限）；格边长 16，索引正方形盖到楼宇消尽处。
    const sun = sunOf(city);
    expect([sun.x, sun.y, sun.z]).toEqual([SUN.x, SUN.y, SUN.z]);
    const grid = city.shade.uniforms.uCityShadeGrid!.value as THREE.Vector4;
    expect(grid.w).toBe(CITY_SHADE_CELL);
    expect(grid.z * CITY_SHADE_CELL / 2).toBeGreaterThanOrEqual(DEFAULT.buildFar);
    // 槽纹理按 2048 宽折行，末行补零到整行。
    expect(slotsOf(city).length).toBe(2048 * Math.ceil(grid.z * grid.z * CITY_SHADE_PER_CELL / 2048));
  });

  // 建整张城市投影索引再逐格检查：机器安静时 1.7 秒，别的会话在跑重活时会超过 Vitest 默认的 5 秒；只放时限，断言不变。
  it('槽的排列：每格里非空槽都在空槽之前；同一个格里的楼盒按盒顶高从高到低', () => {
    const city = create(120, 90);
    city.setSun(SUN);
    const slots = slotsOf(city);
    const cells = (city.shade.uniforms.uCityShadeGrid!.value as THREE.Vector4).z;
    for (let cell = 0; cell < cells * cells; cell += 1) {
      const list = Array.from(slots.subarray(cell * CITY_SHADE_PER_CELL, (cell + 1) * CITY_SHADE_PER_CELL));
      const firstEmpty = list.indexOf(0);
      if (firstEmpty >= 0) expect(list.slice(firstEmpty).every((value) => value === 0)).toBe(true);
      const tops = list.filter((value) => value > 0).map((value) => {
        const box = shadeBoxAt(city, value - 1);
        return box[2]! + box[5]!;
      });
      for (let i = 1; i < tops.length; i += 1) expect(tops[i]).toBeLessThanOrEqual(tops[i - 1]!);
    }
  }, 30_000);

  it('setSun：方向没变不重建；方向变了换两张新纹理并写新方向（各分量绝对值过下限）；太阳在地平线以下时索引为空、方向置零', () => {
    const city = create(120, 90);
    city.setSun(SUN);
    const slots = city.shade.uniforms.uCityShadeSlots!.value as THREE.DataTexture;
    const boxes = city.shade.uniforms.uCityShadeBoxes!.value as THREE.DataTexture;
    city.setSun({ ...SUN });
    expect(city.shade.uniforms.uCityShadeSlots!.value).toBe(slots);
    city.setSun({ x: 0, y: 1, z: 0 });
    expect(city.shade.uniforms.uCityShadeSlots!.value).not.toBe(slots);
    expect(city.shade.uniforms.uCityShadeBoxes!.value).not.toBe(boxes);
    expect(sunOf(city).toArray()).toEqual([CITY_SHADE_SUN_MIN, 1, CITY_SHADE_SUN_MIN]);
    // 太阳正上方：每个楼盒的影子就是它的占地——影子尖端落在占地中心，那一格登记着它。
    const boxesPlan = planCityBuildings({ width: 120, depth: 90 });
    let found = 0;
    for (let index = 0; index < boxesPlan.length; index += 1) {
      if (shadeSlotsAt(city, boxesPlan[index]!.x, boxesPlan[index]!.z).includes(index)) found += 1;
    }
    expect(found / boxesPlan.length).toBeGreaterThan(0.95);
    city.setSun({ x: SUN.x, y: -0.1, z: SUN.z });
    expect(Array.from(slotsOf(city)).every((value) => value === 0)).toBe(true);
    expect(sunOf(city).toArray()).toEqual([0, 0, 0]);
  });

  it('setSite 后索引按新场地重建；dispose 释放索引的两张纹理', () => {
    const city = create(120, 90);
    city.setSun(SUN);
    const boxes = city.shade.uniforms.uCityShadeBoxes!.value as THREE.DataTexture;
    const disposed: THREE.Texture[] = [];
    boxes.addEventListener('dispose', () => disposed.push(boxes));
    city.setSite({ width: 500, depth: 500 });
    expect(city.shade.uniforms.uCityShadeBoxes!.value).not.toBe(boxes);
    expect(disposed).toHaveLength(1);
    const last = city.shade.uniforms.uCityShadeBoxes!.value as THREE.DataTexture;
    last.addEventListener('dispose', () => disposed.push(last));
    city.dispose();
    expect(disposed).toHaveLength(2);
  });
});
