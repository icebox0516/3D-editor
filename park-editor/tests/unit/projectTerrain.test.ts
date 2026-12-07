import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { createProjectBase, type ProjectBaseSettings } from '../../src/runtime/projectBase';
import {
  CITY_BLOCK_MAP_SIZE, CITY_BLOCK_PARKING_RATIO, CITY_SHADE_PER_CELL, CITY_SLAB_SHADE, CITY_TREE_FADE, CITY_TREE_FAR,
  CITY_TREE_PITCH, CITY_TREE_SEED, cityCellIndex, cityMetrics, planCityBlocks,
  type CityMetrics,
} from '../../src/runtime/projectCityLayout';

const settings = (width: number, depth: number): ProjectBaseSettings => ({
  site: { width, depth },
  environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
  ground: { preset: 'maintained-lawn', seed: 1001 },
});

/** 外围地形只剩两张网格：起伏的地表与场地下垫面——近处的林（冠层壳、孤树）已删。 */
const SURFACE_AND_UNDERLAY = ['project-terrain-surface', 'project-terrain-underlay'];

/** 底座里名为 project-terrain-* 的对象名：整棵场景树递归找，排序后比较。 */
const terrainObjectNames = (root: THREE.Object3D): string[] => {
  const names: string[] = [];
  root.traverse((object) => {
    if (object.name.startsWith('project-terrain-')) names.push(object.name);
  });
  return names.sort();
};

const surfaceOf = (root: THREE.Object3D): THREE.Mesh =>
  root.getObjectByName('project-terrain-surface') as THREE.Mesh;

/** 地表各顶点的 [离场地中心的距离 r, 高度 y]。 */
const surfaceProfile = (surface: THREE.Mesh): Array<[number, number]> => {
  const position = surface.geometry.getAttribute('position');
  return Array.from({ length: position.count }, (_, index) => [
    Math.hypot(position.getX(index), position.getZ(index)), position.getY(index),
  ]);
};

const triangleCount = (surface: THREE.Mesh): number => surface.geometry.index!.count / 3;

/**
 * 把地表材质的 onBeforeCompile 喂给带 three 各注入点标记的假 shader：读得到接入地貌后的源码与
 * uniform（不需要渲染器）。
 */
const compileSurface = (surface: THREE.Mesh) => {
  const shader = {
    vertexShader: '#include <common>\n#include <worldpos_vertex>',
    fragmentShader: [
      '#include <common>', '#include <map_fragment>',
      '#include <roughnessmap_fragment>', '#include <normal_fragment_maps>', '#include <lights_fragment_begin>',
    ].join('\n'),
    uniforms: {} as Record<string, THREE.IUniform>,
  };
  const material = surface.material as THREE.MeshStandardMaterial;
  (material.onBeforeCompile as unknown as (target: typeof shader) => void)(shader);
  return shader;
};

/** 地表着色器里远林渐多的起止：uCityWoods＝vec2(woodNear, woodFull)。 */
const woodsOf = (root: THREE.Object3D): [number, number] => {
  const woods = compileSurface(surfaceOf(root)).uniforms.uCityWoods!.value as THREE.Vector2;
  return [woods.x, woods.y];
};

/**
 * 平地带按离场地中心的距离量，外沿与 cityMetrics 的 buildFar 对上：buildFar 以内的顶点都是平的
 * （只有内缘压边下沉 2 cm）；最外的零高顶点不超出它、最内的非零顶点落在它之外。那一带的环距是
 * 百米量级，外沿只能卡到一环之内。
 */
const expectFlatOutTo = (surface: THREE.Mesh, city: CityMetrics): void => {
  const { buildFar, halfWidth, halfDepth } = city;
  const profile = surfaceProfile(surface);
  const inside = profile.filter(([radius]) => radius <= buildFar);
  expect(inside.length).toBeGreaterThan(0);
  for (const [, y] of inside) {
    expect(y).toBeGreaterThanOrEqual(-0.03);
    expect(y).toBeLessThanOrEqual(1e-6);
  }
  // 零高顶点＝城市带（高度直接写 0，不经噪声场）。只看缓坡升起带以内：更远的环距大到把短波
  // 滤尽，山脚线以下的高度本来也是 0。
  const flat = profile.filter(([radius, y]) => radius <= buildFar + 1000 && y === 0);
  // 非零顶点从场地半对角线以外数：内缘压边环下沉 2 cm，不算起伏。
  const halfDiagonal = Math.hypot(halfWidth, halfDepth);
  const raised = profile.filter(([radius, y]) => radius > halfDiagonal && y !== 0);
  expect(flat.length).toBeGreaterThan(0);
  expect(raised.length).toBeGreaterThan(0);
  expect(Math.max(...flat.map(([radius]) => radius))).toBeLessThanOrEqual(buildFar);
  expect(Math.min(...raised.map(([radius]) => radius))).toBeGreaterThan(buildFar);
};

describe('projectTerrain 外围地形：城市带改平、郊野底色', () => {
  it('默认场地上名为 project-terrain-* 的对象只有 surface 与 underlay', () => {
    const base = createProjectBase(settings(120, 90));
    expect(terrainObjectNames(base.group)).toEqual(SURFACE_AND_UNDERLAY);
    // 地形组里直接挂着的就是这两张网格：没有实例化的孤树，也没有冠层壳。
    const terrain = base.group.getObjectByName('project-terrain') as THREE.Group;
    expect(terrain.children.map((child) => child.name).sort()).toEqual(SURFACE_AND_UNDERLAY);
  });

  it('setSite 到 500×500 后仍然如此', () => {
    const base = createProjectBase(settings(120, 90));
    const geometryBefore = surfaceOf(base.group).geometry;
    base.update(settings(500, 500));
    expect(terrainObjectNames(base.group)).toEqual(SURFACE_AND_UNDERLAY);
    // 地表换了新几何，说明 setSite 真的走到了重建这一步（不是尺寸没变而原样跳过）。
    expect(surfaceOf(base.group).geometry).not.toBe(geometryBefore);
  });

  it('城市带是平的：buildFar 以内的顶点高度为 0，外沿就是 cityMetrics 给的 buildFar', () => {
    const base = createProjectBase(settings(120, 90));
    expectFlatOutTo(surfaceOf(base.group), cityMetrics({ width: 120, depth: 90 }));
  });

  it('setSite 到 500×500 后三角形数不变，平地带外沿仍是 cityMetrics 给的 buildFar', () => {
    const base = createProjectBase(settings(120, 90));
    const triangles = triangleCount(surfaceOf(base.group));
    base.update(settings(500, 500));
    expect(triangleCount(surfaceOf(base.group))).toBe(triangles);
    expectFlatOutTo(surfaceOf(base.group), cityMetrics({ width: 500, depth: 500 }));
  });

  it('setSite 后远林的起止按新的城市半径重算并写进 uCityWoods', () => {
    const base = createProjectBase(settings(120, 90));
    const before = cityMetrics({ width: 120, depth: 90 });
    expect(woodsOf(base.group)).toEqual([before.woodNear, before.woodFull]);
    // 产品里场地最大 500 m，城市半径恒为下限 2000：500×500 与 120×90 算出来一样，看不出 setSite
    // 有没有重算。这里用一个超出产品范围的场地，只为走到重算这条路。
    const beyond = cityMetrics({ width: 2400, depth: 2400 });
    expect(beyond.cityRadius).toBeGreaterThan(before.cityRadius);
    base.update(settings(2400, 2400));
    expect(woodsOf(base.group)).toEqual([beyond.woodNear, beyond.woodFull]);
    expectFlatOutTo(surfaceOf(base.group), beyond);
  });

  it('远山还在：7000 m 以外最高的顶点不低于 100 m', () => {
    const base = createProjectBase(settings(120, 90));
    const far = surfaceProfile(surfaceOf(base.group)).filter(([radius]) => radius > 7000);
    expect(far.length).toBeGreaterThan(0);
    expect(Math.max(...far.map(([, y]) => y))).toBeGreaterThanOrEqual(100);
  });

  it('地表的三角形数不超过 3 万', () => {
    const base = createProjectBase(settings(120, 90));
    expect(triangleCount(surfaceOf(base.group))).toBeLessThanOrEqual(30000);
  });

  it('地表着色器不再带手布的林，远林着色仍在', () => {
    const base = createProjectBase(settings(120, 90));
    const shader = compileSurface(surfaceOf(base.group));
    // 手布的林：uniform 数组与它在林地场里的求和循环都已随几何删掉。
    expect(shader.fragmentShader).not.toContain('uTerrainWoods');
    expect(shader.fragmentShader).not.toContain('grove');
    expect(Object.keys(shader.uniforms)).not.toContain('uTerrainWoods');
    // 远林照旧在着色器里画：地表覆盖仍接进反照率，林冠色与它取的噪声图仍在。
    expect(shader.fragmentShader).toContain('* groundCover()');
    for (const name of ['uTerrainCanopy', 'uTerrainNoise']) {
      expect(shader.fragmentShader).toContain(name);
      expect(Object.keys(shader.uniforms)).toContain(name);
    }
  });

  it('草甸四色与枯草斑已删，郊野底色取自两档灰绿，远林只看离场地中心的距离', () => {
    const base = createProjectBase(settings(120, 90));
    const shader = compileSurface(surfaceOf(base.group));
    // 草甸四色（Deep / Lush / Pale / Dry 共用一个前缀）与枯草斑都不再出现。
    expect(shader.fragmentShader).not.toContain('uTerrainMeadow');
    expect(Object.keys(shader.uniforms)).not.toContain('uTerrainMeadow');
    // 远林那段原来的 uTerrainSite（场地半宽半深）已删：远林按离场地中心的距离算。片元里量到场地边界
    // 距离的只剩铺装钩子自己的 uCitySite（见下一组用例）。
    expect(shader.fragmentShader).not.toContain('uTerrainSite');
    expect(Object.keys(shader.uniforms)).not.toContain('uTerrainSite');
    // 郊野的两档灰绿与林冠色仍是相对草坪平均色的倍率（uniform）；远林渐多的起止取 uCityWoods。
    for (const name of ['uTerrainCanopy', 'uTerrainCountryPale', 'uTerrainCountryDeep']) {
      expect(shader.fragmentShader).toContain(`uniform vec3 ${name};`);
      expect(Object.keys(shader.uniforms)).toContain(name);
    }
    // natural＝smoothstep(woodNear, woodFull, r)：r 是离场地中心的距离。
    expect(shader.fragmentShader).toContain('uniform vec2 uCityWoods;');
    expect(shader.fragmentShader).toContain('smoothstep(uCityWoods.x, uCityWoods.y, radius)');
    expect(Object.keys(shader.uniforms)).toContain('uCityWoods');
  });
});

/** 地表着色器里城市地面的一个 uniform（Vector2 / Vector4），展开成数组比较。 */
const paveUniformOf = (root: THREE.Object3D, name: string): number[] => {
  const value = compileSurface(surfaceOf(root)).uniforms[name]!.value as THREE.Vector2 | THREE.Vector4;
  return value.toArray();
};

describe('projectTerrain 外围地形：城市地面（铺装钩子）', () => {
  it('地表材质接上了铺装钩子：缓存键带 pave，片元里有 paveWeight / paveSurface 与城市地面的 uniform', () => {
    const base = createProjectBase(settings(120, 90));
    const surface = surfaceOf(base.group);
    // 底座把 projectCity 的投影借给了地形：缓存键再带 shade（见下面「楼宇投影」一段）。
    expect((surface.material as THREE.MeshStandardMaterial).customProgramCacheKey())
      .toBe('park-ground:1:cover:pave:shade');
    const shader = compileSurface(surface);
    for (const text of [
      'float paveWeight()', 'vec4 paveSurface()',
      'uniform vec4 uCityLattice;', 'uniform vec4 uCityCentral;', 'uniform vec4 uCityRing;',
      'uniform vec2 uCityFade;', 'uniform vec2 uCitySite;',
    ]) {
      expect(shader.fragmentShader).toContain(text);
    }
    // 铺装接在地表覆盖之后：它取环境噪声图要靠覆盖里声明的 uTerrainNoise 与 terrainRotate。
    expect(shader.fragmentShader.indexOf('vec4 paveSurface()'))
      .toBeGreaterThan(shader.fragmentShader.indexOf('vec2 terrainRotate('));
    for (const name of ['uCityLattice', 'uCityCentral', 'uCityRing', 'uCityFade', 'uCitySite']) {
      expect(Object.keys(shader.uniforms)).toContain(name);
    }
    // 铺装自己逐片元取值、没有循环：灯光段（three 的 lights_fragment_begin，里面自带各种灯的循环）之前，
    // 源码里唯一的循环是接进来的楼宇投影那段（sunShade）。
    const beforeLights = shader.fragmentShader.slice(0, shader.fragmentShader.indexOf('float sunShadeAmount'));
    expect(beforeLights.match(/\b(?:for|while)\s*\(/g) ?? []).toHaveLength(1);
    expect(beforeLights.indexOf('for (int k = 0;'))
      .toBeGreaterThan(beforeLights.indexOf('float sunShade(vec3 worldPosition)'));
  });

  it('默认场地上格网原点与铺装淡出的起止就是 cityMetrics 算出的值', () => {
    const base = createProjectBase(settings(120, 90));
    const city = cityMetrics({ width: 120, depth: 90 });
    // uCityLattice＝(latticeX, latticeZ, 街距, 半街宽)；uCityFade＝(R, R＋1000)。
    expect(paveUniformOf(base.group, 'uCityLattice')).toEqual([city.latticeX, city.latticeZ, 170, 4.5]);
    expect(paveUniformOf(base.group, 'uCityFade')).toEqual([city.cityRadius, city.fadeEnd]);
    // 当前取值：格网原点在半宽半深各加 10 处；城市半径取下限 2000，铺装淡到 3000。
    expect(paveUniformOf(base.group, 'uCityLattice')).toEqual([70, 55, 170, 4.5]);
    expect(paveUniformOf(base.group, 'uCityFade')).toEqual([2000, 3000]);
    // uCityCentral＝(x 向中央带子格数, z 向子格数, x 向节距, z 向节距)：120×90 的中央带不切，各 1 格、节距 140 / 110。
    expect(paveUniformOf(base.group, 'uCityCentral'))
      .toEqual([city.centralCellsX, city.centralCellsZ, city.centralPitchX, city.centralPitchZ]);
    expect(paveUniformOf(base.group, 'uCityCentral')).toEqual([1, 1, 140, 110]);
    // 场地半宽半深；环路＝(内沿 4, 人行道外沿的圆角半径, 中心线 10, 街侧人行道带宽 3)。
    expect(paveUniformOf(base.group, 'uCitySite')).toEqual([60, 45]);
    expect(paveUniformOf(base.group, 'uCityRing')).toEqual([4, 6, 10, 3]);
  });

  it('setSite 到 500×500 后格网原点、场地半宽半深与中央带的切格跟着换', () => {
    const base = createProjectBase(settings(120, 90));
    base.update(settings(500, 500));
    const city = cityMetrics({ width: 500, depth: 500 });
    expect(paveUniformOf(base.group, 'uCityLattice')).toEqual([city.latticeX, city.latticeZ, 170, 4.5]);
    expect(paveUniformOf(base.group, 'uCityLattice')).toEqual([260, 260, 170, 4.5]);
    expect(paveUniformOf(base.group, 'uCitySite')).toEqual([250, 250]);
    // 中央带各切 3 格、节距 173.333（子格净宽 164.33）：街心在 ±86.67。方案写作 (3, 3, 173.333, 173.333)，
    // 节距的精确值是 (511−9×2)/3＋9，不照 173.333 写逐位断言。
    expect(paveUniformOf(base.group, 'uCityCentral'))
      .toEqual([city.centralCellsX, city.centralCellsZ, city.centralPitchX, city.centralPitchZ]);
    expect(paveUniformOf(base.group, 'uCityCentral').slice(0, 2)).toEqual([3, 3]);
    expect(paveUniformOf(base.group, 'uCityCentral')[2]).toBeCloseTo(173.333, 3);
    expect(paveUniformOf(base.group, 'uCityCentral')[3]).toBeCloseTo(173.333, 3);
  });

  it('setSite 后铺装淡出的起止按新的城市半径重算并写进 uCityFade', () => {
    const base = createProjectBase(settings(120, 90));
    // 产品里城市半径恒为下限 2000，看不出重算；同 uCityWoods 那条，用一个超出产品范围的场地走到它。
    const beyond = cityMetrics({ width: 2400, depth: 2400 });
    base.update(settings(2400, 2400));
    expect(paveUniformOf(base.group, 'uCityFade')).toEqual([beyond.cityRadius, beyond.fadeEnd]);
    expect(paveUniformOf(base.group, 'uCityFade')).not.toEqual([2000, 3000]);
  });
});

/** 场地草坪（project-ground）的假 shader：同 compileSurface。 */
const compileLawn = (root: THREE.Object3D) => {
  const shader = {
    vertexShader: '#include <common>\n#include <worldpos_vertex>',
    fragmentShader: '#include <common>\n#include <map_fragment>\n#include <lights_fragment_begin>',
    uniforms: {} as Record<string, THREE.IUniform>,
  };
  const material = (root.getObjectByName('project-ground') as THREE.Mesh).material as THREE.MeshStandardMaterial;
  (material.onBeforeCompile as unknown as (target: typeof shader) => void)(shader);
  return shader;
};

describe('projectTerrain 外围地形：街区绿化与楼宇投影', () => {
  it('街区类型表：32×32 的 RGBA 浮点纹理，每个街区的格里写着它的类型，场地自己的格是 −1；setSite 后换了一张', () => {
    const base = createProjectBase(settings(120, 90));
    const textureOf = (): THREE.DataTexture =>
      compileSurface(surfaceOf(base.group)).uniforms.uCityBlockMap!.value as THREE.DataTexture;
    const first = textureOf();
    expect([first.image.width, first.image.height, first.format, first.type])
      .toEqual([CITY_BLOCK_MAP_SIZE, CITY_BLOCK_MAP_SIZE, THREE.RGBAFormat, THREE.FloatType]);
    const data = first.image.data as Float32Array;
    const texel = (ix: number, iz: number): number[] => {
      const offset = ((iz + 16) * CITY_BLOCK_MAP_SIZE + (ix + 16)) * 4;
      return Array.from(data.subarray(offset, offset + 4));
    };
    // 场地自己 (0, 0)：四个分量都是 −1。
    expect(texel(0, 0)).toEqual([-1, -1, -1, -1]);
    // 每个街区：它中心所在格的纹素 r＝类型，g、b、a 都在 [0, 1)。
    const blocks = planCityBlocks({ width: 120, depth: 90 });
    const metrics = cityMetrics({ width: 120, depth: 90 });
    for (const block of blocks) {
      const [type, ...picks] = texel(cityCellIndex(block.x, metrics, 'x'), cityCellIndex(block.z, metrics, 'z'));
      expect(type).toBe(block.type);
      for (const pick of picks) {
        expect(pick).toBeGreaterThanOrEqual(0);
        expect(pick).toBeLessThan(1);
      }
    }
    // 贴环路那一圈（正北那块，格 (0, 1)）是第一圈街区：只有低层或多层。
    expect(texel(0, 1)[0]).toBeLessThanOrEqual(1);
    expect(texel(0, 1)[0]).toBeGreaterThanOrEqual(0);
    base.update(settings(500, 500));
    expect(textureOf()).not.toBe(first);
    // 换成 500×500 后：中央带切开，正北贴环路的那一带是三个子格（格 (−2, 1)、(−1, 1)、(0, 1)）而不是一格，
    // 场地自己是 3×3 的九个格（下标 −2…0）——都是 −1；每个街区中心所在格的纹素 r 仍是它的类型。
    const next = textureOf();
    const nextTexel = (ix: number, iz: number): number[] => {
      const nextData = next.image.data as Float32Array;
      const offset = ((iz + 16) * CITY_BLOCK_MAP_SIZE + ix + 16) * 4;
      return Array.from(nextData.subarray(offset, offset + 4));
    };
    const nextMetrics = cityMetrics({ width: 500, depth: 500 });
    const nextBlocks = planCityBlocks({ width: 500, depth: 500 });
    for (const block of nextBlocks) {
      expect(nextTexel(cityCellIndex(block.x, nextMetrics, 'x'), cityCellIndex(block.z, nextMetrics, 'z'))[0])
        .toBe(block.type);
    }
    for (let ix = -2; ix <= 0; ix++) {
      for (let iz = -2; iz <= 0; iz++) expect(nextTexel(ix, iz)).toEqual([-1, -1, -1, -1]);
    }
  });

  it('街区地面以硬质为主：片元里的街区地面带停车场、解析值噪声的草坪、树影与树冠；树位的键与 planCityTrees 同式，灌木冠与按贴图取的草坪色斑已删', () => {
    const base = createProjectBase(settings(120, 90));
    const fragment = compileSurface(surfaceOf(base.group)).fragmentShader;
    for (const text of [
      'vec4 cityBlockGround(vec2 xz, vec2 cell, vec4 hard, float paving, float markingFade)',
      'float cityValueNoise(vec2 position, uint seed)',
      'vec3 cityLawn(vec2 xz)',
      'float cityTreeShadow(vec2 xz, vec2 treeXz, float radius, float footprint)',
      'vec4 cityTreeCrown(vec2 xz, vec2 treeXz, float radius, float tint, float footprint)',
      `const uint CITY_TREE_SEED = ${CITY_TREE_SEED}u;`,
      `const float CITY_TREE_PITCH = ${CITY_TREE_PITCH.toFixed(1)};`,
      `const vec2 CITY_TREE_FADE = vec2(${CITY_TREE_FADE.toFixed(1)}, ${CITY_TREE_FAR.toFixed(1)});`,
      // 树位：键＝(格下标 z×4＋行号, 格下标 x×64＋序号)，去留看第 5 个 seed 的哈希——与 planCityTrees 同式。
      'key = ivec2(int(cell.y) * 4 + int(side), int(cell.x) * 64 + int(index));',
      'return step(cityHash(key, CITY_TREE_SEED + 5u), 1.0 - smoothstep(CITY_TREE_FADE.x, CITY_TREE_FADE.y, r));',
      // 停车场：只低层街区（g 分量不大于比例）、楼排两侧各一片。
      `step(info.y, ${CITY_BLOCK_PARKING_RATIO.toFixed(2)})`,
    ]) {
      expect(fragment).toContain(text);
    }
    expect(fragment).not.toContain('shrub');
    expect(fragment).not.toContain('lawnFrame');
    expect(fragment).not.toContain('lawnTone');
  });

  it('街区地面逐板明暗 ±14%：按板格下标哈希（种子不变），像素足迹超过板宽的 1/5 起淡、到 1/2 回到平均值', () => {
    const fragment = compileSurface(surfaceOf(createProjectBase(settings(120, 90)).group)).fragmentShader;
    // 淡出看「像素足迹 ÷ 板宽」，两轴取宽的那个；板宽混凝土大板与暖色铺装各取各的（slab）。
    expect(fragment).toContain('float plateKeep = 1.0 - smoothstep(0.2, 0.5, max(gridFw.x, gridFw.y) / slab);');
    // 系数＝2×CITY_SLAB_SHADE；哈希仍取板格下标 floor(grid) 与原来的种子 PAVE_PLATE_SEED——它是 projectTerrain 的
    // 模块内常量，这里按十进制钉 0xb5297a4d。
    expect(fragment).toContain(`float plateShade = mix(1.0, 1.0 + ${(2 * CITY_SLAB_SHADE).toFixed(2)} * `
      + '(cityHash(ivec2(floor(grid)), 3039394381u) - 0.5), plateKeep);');
    // 不带淡出的旧式已删；明暗仍乘在街区地面的颜色上。
    expect(fragment).not.toContain('float plateShade = 1.0 + ');
    expect(fragment).toContain('* paving * plateShade;');
  });

  it('地表材质接了 projectCity 的投影：片元里有 sunShade 与压平行光的那一行，四个 uniform 都在', () => {
    const base = createProjectBase(settings(120, 90));
    const shader = compileSurface(surfaceOf(base.group));
    for (const text of [
      'float sunShade(vec3 worldPosition)', 'float sunShadeAmount = sunShade(vGroundWorldPosition);',
      'directLight.color *= 1.0 - sunShadeAmount;',
    ]) {
      expect(shader.fragmentShader).toContain(text);
    }
    // three 的那段原文里太阳灯与平行光各有一处取光，两处都压；项目里的太阳灯是平行光，走的是后一处。
    expect(shader.fragmentShader.match(/directLight\.color \*= 1\.0 - sunShadeAmount;/g)).toHaveLength(2);
    expect(shader.fragmentShader)
      .toContain('getDirectionalLightInfo( directionalLight, directLight );\n\t\tdirectLight.color *= 1.0 - sunShadeAmount;');
    const keys = Object.keys(shader.uniforms);
    for (const name of ['uCityShadeSlots', 'uCityShadeBoxes', 'uCityShadeGrid', 'uCityShadeSun']) {
      expect(keys).toContain(name);
    }
    // 默认机位：太阳方位角 135°、仰角 42°——世界方向 (cos42·sin135, sin42, cos42·cos135)。
    const sun = shader.uniforms.uCityShadeSun!.value as THREE.Vector3;
    const elevation = (Math.PI * 42) / 180;
    expect(sun.x).toBeCloseTo(Math.cos(elevation) * Math.SQRT1_2, 6);
    expect(sun.y).toBeCloseTo(Math.sin(elevation), 6);
    expect(sun.z).toBeCloseTo(-Math.cos(elevation) * Math.SQRT1_2, 6);
    // 索引格边长与每格槽数取自统一取值：槽纹理的行数＝格数²×每格槽数÷2048 向上取整。
    const grid = shader.uniforms.uCityShadeGrid!.value as THREE.Vector4;
    expect(grid.w).toBe(16);
    const slots = shader.uniforms.uCityShadeSlots!.value as THREE.DataTexture;
    expect([slots.image.width, slots.format, slots.type]).toEqual([2048, THREE.RedFormat, THREE.FloatType]);
    expect(slots.image.height).toBe(Math.ceil(grid.z * grid.z * CITY_SHADE_PER_CELL / 2048));
  });

  it('场地草坪的材质也接了投影（缓存键带 shade）；改太阳方向后 uCityShadeSun 跟着换', () => {
    const base = createProjectBase(settings(120, 90));
    const material = (base.group.getObjectByName('project-ground') as THREE.Mesh).material as THREE.MeshStandardMaterial;
    expect(material.customProgramCacheKey()).toBe('park-ground:1:stripes:shade');
    const shader = compileLawn(base.group);
    expect(shader.fragmentShader).toContain('float sunShadeAmount = sunShade(vGroundWorldPosition);');
    const sun = shader.uniforms.uCityShadeSun!.value as THREE.Vector3;
    const before = sun.clone();
    base.update({ ...settings(120, 90), environment: { preset: 'sunny-morning', sunAzimuth: 200, sunElevation: 20 } });
    const next = (Math.PI * 20) / 180;
    expect(sun.x).toBeCloseTo(Math.cos(next) * Math.sin((Math.PI * 200) / 180), 6);
    expect(sun.z).toBeCloseTo(Math.cos(next) * Math.cos((Math.PI * 200) / 180), 6);
    expect(sun.equals(before)).toBe(false);
  });
});
