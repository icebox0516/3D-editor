import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  createGroundMaterial,
  type GroundCover,
  type GroundMaterialOptions,
  type GroundPave,
  type GroundShade,
} from '../../src/runtime/groundMaterial';

// 材质只存贴图的引用：假的 1×1 贴图就够了，不需要真实像素。
const textures = {
  albedo: new THREE.DataTexture(new Uint8Array(4), 1, 1),
  normal: new THREE.DataTexture(new Uint8Array(4), 1, 1),
  meanColor: new THREE.Color(0.5, 0.5, 0.5),
  release: () => {},
};
const noise = new THREE.DataTexture(new Uint8Array(4), 1, 1);

const cover: GroundCover = {
  glsl: 'vec3 groundCover() { return vec3(1.0); }',
  uniforms: { uCover: { value: new THREE.Vector2(1, 1) } },
};

const pave: GroundPave = {
  glsl: [
    'uniform vec4 uPave;',
    'float paveWeight() { return uPave.r; }',
    'vec4 paveSurface() { return uPave; }',
  ].join('\n'),
  uniforms: { uPave: { value: new THREE.Vector4() } },
};

type Hooks = Pick<GroundMaterialOptions, 'macroTint' | 'stripes' | 'cover' | 'pave'>;

/** 贴图、噪声图、法线强度都取定值，只换钩子开关。 */
const build = (hooks: Hooks): THREE.MeshStandardMaterial =>
  createGroundMaterial({ textures, noise, normalScale: 1, ...hooks }).material;

/**
 * 把材质的 onBeforeCompile 喂给带 three 各注入点标记的假 shader：读得到注入后的源码与
 * uniform（不需要渲染器）。
 */
const compile = (material: THREE.MeshStandardMaterial) => {
  const shader = {
    vertexShader: '#include <common>\n#include <worldpos_vertex>',
    fragmentShader: [
      '#include <common>', '#include <map_fragment>',
      '#include <roughnessmap_fragment>', '#include <normal_fragment_maps>',
    ].join('\n'),
    uniforms: {} as Record<string, THREE.IUniform>,
  };
  (material.onBeforeCompile as unknown as (target: typeof shader) => void)(shader);
  return shader;
};

/** 子串在源码里的位置；找不到时断言失败（免得 -1 被当成「排在最前面」）。 */
const positionOf = (source: string, text: string): number => {
  const index = source.indexOf(text);
  expect(index, `源码里找不到：${text}`).toBeGreaterThanOrEqual(0);
  return index;
};

describe('groundMaterial 铺装钩子', () => {
  it('没有 pave：带地表覆盖的材质生成的源码与从前逐字相同，不含铺装', () => {
    const material = build({ macroTint: true, cover });
    const shader = compile(material);
    expect(shader.fragmentShader).toContain('diffuseColor.rgb *= groundAlbedo.rgb * groundTint * groundCover();');
    expect(shader.fragmentShader).toContain('float roughnessFactor = roughness * groundAlbedo.a;');
    expect(shader.fragmentShader).toContain(
      'normal = normalize(mix(groundGeometryNormal, normal, 1.0 - smoothstep(40.0, 160.0, groundCameraRange)));',
    );
    expect(shader.fragmentShader).not.toMatch(/pave/i);
    expect(shader.vertexShader).not.toMatch(/pave/i);
    expect(material.customProgramCacheKey()).toBe('park-ground:1:cover');
  });

  it('没有 pave：场地草坪与不带宏观色斑的材质同样不含铺装，缓存键不变', () => {
    const shapes: Array<[Hooks, string, string]> = [
      [{ macroTint: false }, 'park-ground:0', 'diffuseColor.rgb *= groundAlbedo.rgb * groundTint;'],
      [{ macroTint: true, stripes: true }, 'park-ground:1:stripes', 'diffuseColor.rgb *= groundAlbedo.rgb * groundTint;'],
    ];
    for (const [hooks, cacheKey, albedoLine] of shapes) {
      const material = build(hooks);
      const shader = compile(material);
      expect(shader.fragmentShader, cacheKey).toContain(albedoLine);
      expect(shader.fragmentShader).toContain('float roughnessFactor = roughness * groundAlbedo.a;');
      expect(shader.fragmentShader).not.toMatch(/pave/i);
      expect(material.customProgramCacheKey()).toBe(cacheKey);
    }
    // 不带宏观色斑也没有钩子：法线贴图那一段原样留着，不声明世界坐标 varying。
    const bare = compile(build({ macroTint: false }));
    expect(bare.fragmentShader).toContain('#include <normal_fragment_maps>');
    expect(bare.fragmentShader).not.toContain('vGroundWorldPosition');
    expect(bare.vertexShader).not.toContain('vGroundWorldPosition');
  });

  it('有 pave：反照率与粗糙度按铺装程度在草坪与铺装之间取 mix，法线贴图权重再乘 (1 - 铺装程度)', () => {
    const material = build({ macroTint: true, cover, pave });
    const shader = compile(material);
    expect(shader.fragmentShader).toContain(
      'float groundPaveWeight = paveWeight(); vec4 groundPave = paveSurface();',
    );
    expect(shader.fragmentShader).toContain(
      'diffuseColor.rgb *= mix(groundAlbedo.rgb * groundTint * groundCover(), groundPave.rgb, groundPaveWeight);',
    );
    expect(shader.fragmentShader).toContain(
      'float roughnessFactor = mix(roughness * groundAlbedo.a, groundPave.a, groundPaveWeight);',
    );
    expect(shader.fragmentShader).toContain(
      'normal = normalize(mix(groundGeometryNormal, normal, (1.0 - smoothstep(40.0, 160.0, groundCameraRange)) * (1.0 - groundPaveWeight)));',
    );
    expect(material.customProgramCacheKey()).toBe('park-ground:1:cover:pave');
  });

  it('有 pave：铺装程度先算出来，粗糙度段与法线段才用得到', () => {
    // three 的标准片元里这三段依次都在 main 里——前一段声明的局部变量后一段才读得到。
    const fragment = compile(build({ macroTint: true, cover, pave })).fragmentShader;
    const declared = positionOf(fragment, 'float groundPaveWeight = paveWeight();');
    expect(declared).toBeGreaterThan(positionOf(fragment, 'vec4 groundAlbedo = texture2D(map, vMapUv);'));
    expect(positionOf(fragment, 'float roughnessFactor = mix(')).toBeGreaterThan(declared);
    expect(positionOf(fragment, '* (1.0 - groundPaveWeight)')).toBeGreaterThan(declared);
  });

  it('有 pave：铺装的 GLSL 接在 <common> 与地表覆盖之后、片元 main 之前，uniforms 并入 shader.uniforms', () => {
    const shader = compile(build({ macroTint: true, cover, pave }));
    const fragment = shader.fragmentShader;
    const common = positionOf(fragment, '#include <common>');
    const varying = positionOf(fragment, 'varying vec3 vGroundWorldPosition;');
    const coverGlsl = positionOf(fragment, cover.glsl);
    const paveGlsl = positionOf(fragment, pave.glsl);
    const main = positionOf(fragment, 'vec4 groundAlbedo = texture2D(map, vMapUv);');
    // 世界坐标 varying 紧跟 <common>，排在两段调用方 GLSL 之前（它们都要用）。
    expect(varying).toBeGreaterThan(common);
    expect(varying).toBeLessThan(coverGlsl);
    expect(paveGlsl).toBeGreaterThan(coverGlsl);
    expect(paveGlsl).toBeLessThan(main);
    // 并入的是同一批对象（借用引用）：调用方改 value 即生效。
    expect(shader.uniforms.uPave).toBe(pave.uniforms.uPave);
    expect(shader.uniforms.uCover).toBe(cover.uniforms.uCover);
    expect(shader.uniforms.uGroundNoise?.value).toBe(noise);
  });

  it('只有 pave（没有地表覆盖、没有宏观色斑）：也声明并写入世界坐标 varying，mix 里没有 groundCover', () => {
    const material = build({ macroTint: false, pave });
    const shader = compile(material);
    expect(shader.fragmentShader).toContain(
      'diffuseColor.rgb *= mix(groundAlbedo.rgb * groundTint, groundPave.rgb, groundPaveWeight);',
    );
    expect(shader.fragmentShader.match(/varying vec3 vGroundWorldPosition;/g)).toHaveLength(1);
    expect(shader.fragmentShader).not.toContain('vGroundWorldPosition =');
    // 写入插在顶点 <worldpos_vertex> 之后（非实例化那一支）。
    const vertex = shader.vertexShader;
    const write = positionOf(vertex, 'vGroundWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    expect(write).toBeGreaterThan(positionOf(vertex, '#include <worldpos_vertex>'));
    expect(material.customProgramCacheKey()).toBe('park-ground:0:pave');
  });

  it('缓存键按变体区分：宏观色斑、条纹、地表覆盖、铺装各占一段', () => {
    const cases: Array<[Hooks, string]> = [
      [{ macroTint: false }, 'park-ground:0'],
      [{ macroTint: true }, 'park-ground:1'],
      [{ macroTint: true, stripes: true }, 'park-ground:1:stripes'],
      [{ macroTint: true, cover }, 'park-ground:1:cover'],
      [{ macroTint: false, pave }, 'park-ground:0:pave'],
      [{ macroTint: true, cover, pave }, 'park-ground:1:cover:pave'],
      [{ macroTint: true, stripes: true, cover, pave }, 'park-ground:1:stripes:cover:pave'],
    ];
    for (const [hooks, cacheKey] of cases) {
      expect(build(hooks).customProgramCacheKey(), JSON.stringify(hooks)).toBe(cacheKey);
    }
  });
});

describe('groundMaterial 直射阳光遮挡钩子', () => {
  const shade: GroundShade = {
    glsl: 'uniform vec3 uShadeSun;\nfloat sunShade(vec3 p) { return uShadeSun.x; }',
    uniforms: { uShadeSun: { value: new THREE.Vector3(0.5, 1, 0.5) } },
  };
  /** 带灯光注入点的假 shader：遮挡接在 <lights_fragment_begin> 上。 */
  const compileLit = (material: THREE.MeshStandardMaterial) => {
    const shader = {
      vertexShader: '#include <common>\n#include <worldpos_vertex>',
      fragmentShader: '#include <common>\n#include <map_fragment>\n#include <lights_fragment_begin>',
      uniforms: {} as Record<string, THREE.IUniform>,
    };
    (material.onBeforeCompile as unknown as (target: typeof shader) => void)(shader);
    return shader;
  };

  it('给了 shade：<lights_fragment_begin> 换成 three 那段原文、取光的行后压平行光的光色；GLSL 接在铺装之后、uniform 并入；缓存键带 shade', () => {
    const material = createGroundMaterial({ textures, noise, normalScale: 1, macroTint: true, cover, pave, shade }).material;
    const shader = compileLit(material);
    const fragment = shader.fragmentShader;
    expect(fragment).toContain('float sunShadeAmount = sunShade(vGroundWorldPosition);');
    expect(fragment).toContain('getDirectionalLightInfo( directionalLight, directLight );\n\t\tdirectLight.color *= 1.0 - sunShadeAmount;');
    expect(fragment).toContain('getSunLightInfo( sunLight, directLight );\n\t\tdirectLight.color *= 1.0 - sunShadeAmount;');
    expect(fragment).not.toContain('#include <lights_fragment_begin>');
    expect(fragment).toContain('float sunShade(vec3 p) { return uShadeSun.x; }');
    // 排在地表覆盖、铺装之后（铺装可以引用遮挡里声明的量，反过来不行）。
    expect(positionOf(fragment, 'float sunShade(vec3 p)'))
      .toBeGreaterThan(positionOf(fragment, 'vec4 paveSurface()'));
    expect(positionOf(fragment, 'varying vec3 vGroundWorldPosition;'))
      .toBeLessThan(positionOf(fragment, 'float sunShade(vec3 p)'));
    expect(shader.uniforms.uShadeSun).toBe(shade.uniforms.uShadeSun);
    expect(shader.uniforms.uPave).toBe(pave.uniforms.uPave);
    expect(material.customProgramCacheKey()).toBe('park-ground:1:cover:pave:shade');
  });

  it('只给 shade（场地草坪那种：没有 cover、pave）：也声明世界坐标 varying，缓存键 park-ground:1:stripes:shade', () => {
    const material = createGroundMaterial({ textures, noise, normalScale: 1, macroTint: true, stripes: true, shade }).material;
    const shader = compileLit(material);
    expect(shader.fragmentShader).toContain('float sunShadeAmount = sunShade(vGroundWorldPosition);');
    expect(shader.vertexShader).toContain('varying vec3 vGroundWorldPosition;');
    expect(material.customProgramCacheKey()).toBe('park-ground:1:stripes:shade');
  });

  it('宏观色斑的细尺度一层：转角取样再用另两个通道扭开（不再是按世界轴直取）', () => {
    const fragment = compile(build({ macroTint: true })).fragmentShader;
    expect(fragment).toContain('vec2 groundTintFrame = mat2(');
    expect(fragment).toMatch(/float groundFine = texture2D\(uGroundNoise, groundTintFrame \* 0\.0130 \+ groundTintWarp \* 0\.22\)\.r;/);
    expect(fragment).not.toContain('vGroundWorldPosition.xz * 0.021).r');
  });
});
