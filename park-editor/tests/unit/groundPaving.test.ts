import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { GROUND_PRESETS, type GroundPreset, type SitePavingPreset } from '../../src/domain/groundPreset';
import { SITE_PAVING_GLSL, createSitePaving } from '../../src/runtime/groundPaving';
import { createProjectBase, type ProjectBase, type ProjectBaseSettings } from '../../src/runtime/projectBase';

/**
 * 场地铺装小样（「默认场地、机位与铺装」改造第 7 包）：四种铺装共用一段 GLSL；底座按预设换材质、不换几何。
 */

const readSource = (relative: string): string =>
  readFileSync(fileURLToPath(new URL(relative, import.meta.url)), 'utf8');

/** 四种铺装与 uSitePaving 的取值（GROUND_PRESETS 去掉草坪后的先后）。 */
const PAVING_INDEX: ReadonlyArray<[SitePavingPreset, number]> = [
  ['concrete-slab', 0], ['granite-paver', 1], ['permeable-brick', 2], ['asphalt', 3],
];
const LAWN_KEY = 'park-ground:1:stripes:shade';
const PAVING_KEY = 'park-ground:0:pave:shade';

const settings = (preset: GroundPreset, seed = 1001): ProjectBaseSettings => ({
  site: { width: 120, depth: 90 },
  environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
  ground: { preset, seed },
});

type GroundMesh = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;

const groundOf = (base: ProjectBase): GroundMesh =>
  base.group.getObjectByName('project-ground') as GroundMesh;

const triangleCount = (mesh: THREE.Mesh): number => mesh.geometry.index!.count / 3;

const cacheKeyOf = (mesh: GroundMesh): string => {
  const material = mesh.material as THREE.MeshStandardMaterial & {
    customProgramCacheKey: () => string;
  };
  return material.customProgramCacheKey();
};

/** 把地面材质的 onBeforeCompile 喂给带 three 各注入点标记的假 shader：读得到接入后的源码与 uniform。 */
const compileGround = (base: ProjectBase) => {
  const shader = {
    vertexShader: '#include <common>\n#include <worldpos_vertex>',
    fragmentShader: [
      '#include <common>', '#include <map_fragment>',
      '#include <roughnessmap_fragment>', '#include <normal_fragment_maps>', '#include <lights_fragment_begin>',
    ].join('\n'),
    uniforms: {} as Record<string, THREE.IUniform>,
  };
  (groundOf(base).material.onBeforeCompile as unknown as (target: typeof shader) => void)(shader);
  return shader;
};

/** 旧材质的 dispose 事件计数（three 的 Material.dispose() 会派发 'dispose'）。 */
const countDispose = (material: THREE.Material): (() => number) => {
  let count = 0;
  material.addEventListener('dispose', () => { count += 1; });
  return () => count;
};

describe('groundPaving 铺装小样的 GLSL', () => {
  it('SITE_PAVING_GLSL：pave 钩子的两个函数、预设开关 uniform、逐单元随机量、缝与淡出', () => {
    for (const snippet of [
      'uniform int uSitePaving',
      'float paveWeight()',
      'vec4 paveSurface()',
      'texelFetch(uGroundNoise',
      // 缝（修复轮）：像素比缝宽时是宽度准确的方波；缝比像素窄时是一条一个像素宽的线，深度按覆盖比例的 hold 次方
      // （混凝土 0.12、小单元两种 0.3）；单元密于 3.5 像素起淡、2 像素淡尽。
      'float siteJoint(float toLine, float jointHalf, float fw, float pitch, float hold)',
      'float line = 1.0 - smoothstep(max(jointHalf - 0.5 * fw, 0.0), max(jointHalf + 0.5 * fw, fw), toLine);',
      'float depth = pow(min(1.0, 2.0 * jointHalf / fw), hold);',
      'float density = 1.0 - smoothstep(1.0 / 3.5, 0.5, fw / pitch);',
      'float hold = uSitePaving == 0 ? 0.12 : 0.3;',
      'float joint = keep * max(siteJoint(toLine.x, jointHalf, fw.x, unit.x, hold),',
      '  siteJoint(toLine.y, jointHalf, fw.y, unit.y, hold));',
      // 逐单元随机量的两路：近处取纹素，远处换成同一张噪声图按「一个纹素＝一个单元」的过滤取样；保留量按两向足迹
      // 的几何平均值算。
      'float randomSmooth = texture2D(uGroundNoise, cell2 / 256.0).a;',
      'smoothstep(1.0 / 3.0, 0.5, max(fw.x, fw.y) / side));',
      'float keep = 1.0 - smoothstep(0.3, 0.8, sqrt(fw.x * fw.y) / side);',
    ]) {
      expect(SITE_PAVING_GLSL, snippet).toContain(snippet);
    }
    // 被替换掉的旧写法都不在了：缝按相机距离 80–300 m 淡出（默认机位离场地 280 m 起，一条缝都没有）、旧的缝函数
    // 与按最大足迹门控的旧 keep。
    for (const old of ['jointFade', 'smoothstep(80.0, 300.0', 'siteJointLine', 'footprint', 'jointHalf - fw, jointHalf + fw']) {
      expect(SITE_PAVING_GLSL, old).not.toContain(old);
    }
    // 铺装程度恒为 1：场地的地面整幅是铺装。
    expect(SITE_PAVING_GLSL).toMatch(/float paveWeight\(\)\s*\{\s*return 1\.0;\s*\}/);
    // 有单元的三种：透水砖顺砖（奇数行错半砖）、缝按两向像素足迹抗锯齿。
    expect(SITE_PAVING_GLSL).toContain('cell2.x += 0.5 * mod(floor(cell2.y), 2.0);');
    expect(SITE_PAVING_GLSL).toContain('vec2 toLine = min(within, 1.0 - within) * unit;');
    // 四种铺装各占一个分支（uSitePaving 0–3），分支里只有常量——换预设不必重编译。
    for (const index of [0, 1, 2, 3]) {
      expect(SITE_PAVING_GLSL).toContain(`uSitePaving == ${index}`);
    }
  });

  it('四种铺装取到的是同一段 GLSL；uSitePaving 按取值表先后 0／1／2／3', () => {
    for (const [preset, index] of PAVING_INDEX) {
      const paving = createSitePaving(preset);
      expect(paving.glsl, preset).toBe(SITE_PAVING_GLSL);
      expect(paving.uniforms.uSitePaving!.value, preset).toBe(index);
    }
  });

  it('基色是 sRGB 色值转成线性后的 vec3 字面量', () => {
    const literal = (hex: number): string => {
      const color = new THREE.Color(hex);
      return `vec3(${color.r.toFixed(6)}, ${color.g.toFixed(6)}, ${color.b.toFixed(6)})`;
    };
    // 混凝土大板、花岗岩小方砖、透水砖、沥青；花岗岩色偏的冷灰、暖灰。
    // 混凝土基色原断言 0x9e9a92（方案小样取值）：小样太亮，第 8 包设为默认时压暗——主会话先给 0x8a867f，量得 default
    // 机位下仍比紧邻的街区地面亮 9–12 级（目标 ≤8），再压到 0x73706a；第 1 轮审图量得屏上偏蓝紫，修复轮配暖到
    // 0x78725c 去抵灯光的蓝；其余五种没动。
    for (const hex of [0x78725c, 0x8e9093, 0x9a8b7d, 0x55575a, 0x8a8c90, 0x94918c]) {
      expect(SITE_PAVING_GLSL, hex.toString(16)).toContain(literal(hex));
    }
    expect(SITE_PAVING_GLSL).not.toContain(literal(0x9e9a92));
    expect(SITE_PAVING_GLSL).not.toContain(literal(0x8a867f));
    expect(SITE_PAVING_GLSL).not.toContain(literal(0x73706a));
    // 线性值确实比 sRGB 小（0x55＝85/255≈0.333 → 线性 ≈0.091）：没有把 sRGB 数值直接写进着色器。
    expect(SITE_PAVING_GLSL).toContain('vec3(0.090842, 0.095307, 0.102242)');
  });

  it('混凝土大板这一支的数：逐板明暗 ±30%、缝内 ×0.60，斑驳 ±4% 同受 keep 门控，细颗粒 6 cm ±6%，中尺度 ±8%、大尺度 ±7%', () => {
    // 原为逐板 ±8%、细颗粒 ±4%、没有斑驳（方案小样取值）；小样近看像刷了漆的光滑地面，第 8 包按主会话的调整改成
    // 逐板 ±11%。第 1 轮审图：±11% 在 default 机位下近角板面明度标准差只有 2–3 级、看不出板，修复轮提到 ±20%，
    // 中尺度 30 m ±4%→±6%、大尺度 180 m ±5%→±7%（远半边逐板明暗淡尽后靠它们）。
    // 第 2 轮审图：近角板面亮度的四分位差仍只有中位的 7.5%、板缝一条都看不出（缝深按覆盖比例的 0.3 次方只剩
    // 0.33–0.42）——逐板提到 ±30%，中尺度提到 ±8%，缝内 ×0.70→×0.60、缝深指数 0.3→0.12（见 siteJoint）。
    // 只取 uSitePaving == 0 到 uSitePaving == 1 之间这一段，钉的就是混凝土这一支。
    const start = SITE_PAVING_GLSL.indexOf('if (uSitePaving == 0) {');
    const end = SITE_PAVING_GLSL.indexOf('} else if (uSitePaving == 1) {');
    expect(start).toBeGreaterThan(0);
    const concrete = SITE_PAVING_GLSL.slice(start, end);
    // 逐板明暗（系数 2×30%＝0.60）与斑驳（噪声图 .g、周期 16 m、系数 0.08）一起 mix(1, …, keep)；缝内 ×0.60。
    expect(concrete).toContain('* mix(1.0, siteRise(random, 0.60) * siteRise(texture2D(uGroundNoise, xz / 16.0).g, 0.08), keep)');
    expect(concrete).toContain('* mix(1.0, 0.60, joint);');
    // 细颗粒：噪声图 A 通道、一个纹素 0.06 m（256×0.06＝15.360）、系数 2×6%＝0.12。
    expect(concrete).toContain('* siteRise(texture2D(uGroundNoise, xz / 15.360).a, 0.12)');
    // 中尺度（.r，周期 30 m，系数 0.16）、大尺度（.b，周期 180 m，系数 0.14）。
    expect(concrete).toContain('* siteRise(texture2D(uGroundNoise, xz / 30.0).r, 0.16)');
    expect(concrete).toContain('* siteRise(texture2D(uGroundNoise, xz / 180.0).b, 0.14)');
    // 旧系数都不在了：逐板 0.16、0.22、0.40，细颗粒 0.08，中尺度 0.08、0.12，大尺度 0.10，缝内 0.70。
    for (const old of ['siteRise(random, 0.16)', 'siteRise(random, 0.22)', 'siteRise(random, 0.40)', '.a, 0.08)',
      '30.0).r, 0.08)', '30.0).r, 0.12)', '180.0).b, 0.10)', 'mix(1.0, 0.70, joint)']) {
      expect(concrete, old).not.toContain(old);
    }
    const rest = SITE_PAVING_GLSL.slice(end);
    // 小单元的两种（花岗岩、透水砖）没跟着动：缝内照旧 ×0.75／×0.80。
    expect(rest).toContain('* mix(1.0, 0.75, joint);');
    expect(rest).toContain('* mix(1.0, 0.80, joint);');
    // 斑驳只加在混凝土这一支：花岗岩、透水砖两支照旧不取 .g 通道。
    expect(rest).not.toContain(').g,');
  });

  it('模块只 import three 的 Color 与两个类型（查看器 ZIP 闭包里的依赖面不变）', () => {
    const imports = [...readSource('../../src/runtime/groundPaving.ts').matchAll(/^import .*$/gm)].map((match) => match[0]);
    expect(imports).toEqual([
      "import { Color } from 'three';",
      "import type { GroundPave } from './groundMaterial';",
      "import type { SitePavingPreset } from '../domain/groundPreset';",
    ]);
  });

  it('标识符不撞 GLSL ES 3.00 的保留字（着色器只在浏览器里才真编译——cast 之类在单测里先挡一道）', () => {
    // 去掉注释后按整词找：这些是 GLSL ES 3.00 留作日后用的词（不是关键字，写错了要到真编译才报）。
    const reserved = [
      'active', 'asm', 'cast', 'class', 'common', 'filter', 'fixed', 'half', 'input', 'interface', 'long', 'output',
      'packed', 'partition', 'resource', 'sample', 'short', 'sizeof', 'superp', 'this', 'union', 'using',
    ];
    const code = SITE_PAVING_GLSL.replace(/\/\/[^\n]*/g, '');
    for (const word of reserved) {
      expect(code, word).not.toMatch(new RegExp(`\\b${word}\\b`));
    }
  });
});

describe('projectBase 场地地面按预设换材质', () => {
  it('五种预设各建一次：project-ground 都是同一张 2 个三角形的网格；铺装材质 park-ground:0:pave:shade 且 uSitePaving 对得上，草坪仍是 park-ground:1:stripes:shade', () => {
    let reference: Float32Array | undefined;
    for (const preset of GROUND_PRESETS) {
      const base = createProjectBase(settings(preset));
      const ground = groundOf(base);
      expect(triangleCount(ground), preset).toBe(2);
      // 几何不随预设变：五种预设的顶点逐位相同（同一张 PlaneGeometry(1,1)，UV 按场地尺寸）。
      const positions = new Float32Array(ground.geometry.getAttribute('position').array as ArrayLike<number>);
      if (reference === undefined) reference = positions;
      expect([...positions], preset).toEqual([...reference]);
      const shader = compileGround(base);
      const paving = PAVING_INDEX.find(([name]) => name === preset);
      expect(cacheKeyOf(ground), preset).toBe(paving === undefined ? LAWN_KEY : PAVING_KEY);
      if (paving === undefined) {
        expect(shader.uniforms.uSitePaving, preset).toBeUndefined();
      } else {
        expect(shader.uniforms.uSitePaving!.value, preset).toBe(paving[1]);
      }
      base.dispose();
    }
  });

  it('铺装材质不吃草坪的条纹与宏观色斑，粗糙度取铺装给的；同草坪一样按楼宇投影压直射阳光', () => {
    const paving = compileGround(createProjectBase(settings('concrete-slab')));
    // 地面材质按铺装程度整片取代草坪的反照率与粗糙度。
    expect(paving.fragmentShader).toContain('float groundPaveWeight = paveWeight(); vec4 groundPave = paveSurface();');
    expect(paving.fragmentShader).toContain('diffuseColor.rgb *= mix(groundAlbedo.rgb * groundTint, groundPave.rgb, groundPaveWeight);');
    expect(paving.fragmentShader).toContain('float roughnessFactor = mix(roughness * groundAlbedo.a, groundPave.a, groundPaveWeight);');
    expect(paving.fragmentShader).toContain('float sunShadeAmount = sunShade(vGroundWorldPosition);');
    // 宏观色斑关：groundTint 恒为 1，没有条纹。
    expect(paving.fragmentShader).toContain('vec3 groundTint = vec3(1.0);');
    expect(paving.fragmentShader).not.toContain('groundTintFrame');
    expect(paving.fragmentShader).not.toContain('groundStripe');
    // 草坪材质一个字不变：条纹与宏观色斑照旧。
    const lawn = compileGround(createProjectBase(settings('maintained-lawn')));
    expect(lawn.fragmentShader).toContain('groundTintFrame');
    expect(lawn.fragmentShader).toContain('float groundStripe = tanh(');
    expect(lawn.fragmentShader).not.toContain('paveSurface()');
  });

  it('update 来回切预设：旧材质被 dispose、换上新材质，几何不换；seed 与预设都没变时材质不动', () => {
    const base = createProjectBase(settings('maintained-lawn'));
    const ground = groundOf(base);
    const geometry = ground.geometry;
    let material = ground.material;
    expect(cacheKeyOf(ground)).toBe(LAWN_KEY);
    // 没变：同一个材质对象、不 dispose。
    let disposed = countDispose(material);
    base.update(settings('maintained-lawn'));
    expect(ground.material).toBe(material);
    expect(disposed()).toBe(0);
    // 草坪 → 混凝土大板 → 沥青 → 草坪（－1＝草坪材质、没有 uSitePaving）：每一步旧材质 dispose 一次、新材质的
    // 缓存键与 uSitePaving 对得上。
    const steps: Array<[GroundPreset, number]> = [['concrete-slab', 0], ['asphalt', 3], ['maintained-lawn', -1]];
    for (const [preset, index] of steps) {
      disposed = countDispose(material);
      base.update(settings(preset));
      expect(disposed(), preset).toBe(1);
      expect(ground.material, preset).not.toBe(material);
      material = ground.material;
      const shader = compileGround(base);
      expect(cacheKeyOf(ground), preset).toBe(index < 0 ? LAWN_KEY : PAVING_KEY);
      expect(shader.uniforms.uSitePaving?.value ?? -1, preset).toBe(index);
      // 几何不动：始终是同一个对象、仍是 2 个三角形。
      expect(ground.geometry).toBe(geometry);
      expect(triangleCount(ground)).toBe(2);
    }
    base.dispose();
  });

  it('seed 与预设同一帧都变：材质只换一次，新材质带新预设，噪声图也是新 seed 的', () => {
    const base = createProjectBase(settings('maintained-lawn'));
    const ground = groundOf(base);
    const before = compileGround(base);
    const disposed = countDispose(ground.material);
    base.update(settings('granite-paver', 2002));
    expect(disposed()).toBe(1);
    const after = compileGround(base);
    expect(after.uniforms.uSitePaving!.value).toBe(1);
    // 旧材质没有被新噪声图换皮（它已 dispose）；新材质的噪声图是按新 seed 生成的那一张。
    expect(after.uniforms.uGroundNoise!.value).not.toBe(before.uniforms.uGroundNoise!.value);
    base.dispose();
  });

  it('传非法字符串不抛错、按草坪画；回到草坪不再换材质', () => {
    const illegal = 'gold' as unknown as GroundPreset;
    const base = createProjectBase(settings(illegal));
    const ground = groundOf(base);
    expect(cacheKeyOf(ground)).toBe(LAWN_KEY);
    expect(compileGround(base).uniforms.uSitePaving).toBeUndefined();
    // 铺装 → 非法字符串：换成草坪材质。
    base.update(settings('permeable-brick'));
    expect(cacheKeyOf(ground)).toBe(PAVING_KEY);
    const paving = ground.material;
    const disposed = countDispose(paving);
    expect(() => base.update(settings(illegal))).not.toThrow();
    expect(disposed()).toBe(1);
    expect(ground.material).not.toBe(paving);
    expect(cacheKeyOf(ground)).toBe(LAWN_KEY);
    // 非法字符串与草坪记成同一类：回到草坪不再建材质。
    const lawn = ground.material;
    const lawnDisposed = countDispose(lawn);
    base.update(settings('maintained-lawn'));
    expect(ground.material).toBe(lawn);
    expect(lawnDisposed()).toBe(0);
    base.dispose();
  });

  it('查看器 ZIP：显式清单含 groundPaving.ts 与 groundPreset.ts 两个新路径，底座从它们取运行时的函数', () => {
    const zip = readSource('../../src/snapshot/viewerZip.ts');
    expect(zip).toContain("'src/runtime/groundPaving.ts': groundPavingSource");
    expect(zip).toContain("'src/domain/groundPreset.ts': domainGroundPresetSource");
    expect(zip).toContain("import groundPavingSource from '../runtime/groundPaving.ts?raw';");
    // ZIP 内容本身（解包后的路径与传递 import 解析）在 viewerZip.test.ts 里验。
    const projectBase = readSource('../../src/runtime/projectBase.ts');
    expect(projectBase).toContain("from './groundPaving'");
    expect(projectBase).toContain("import { isSitePavingPreset, type GroundPreset, type SitePavingPreset } from '../domain/groundPreset';");
  });
});
