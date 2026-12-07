import * as THREE from 'three';
import type { LawnTextureSet } from './groundTextures';
import { applySunShade } from './projectCityLayout';

/**
 * 地面材质（项目底座）：MeshStandardMaterial 经 onBeforeCompile 接入——
 * - 反照率＝程序化草坪贴图（RGB 草叶色，A 粗糙度），切线法线来自同一高度场；
 * - 宏观色斑：按世界坐标取宏观噪声（周期远大于贴图平铺周期）调制色相与明度——
 *   打破平铺重复、消除整幅均匀的「塑料」观感；
 * - 地表覆盖（可选，外围地形用）：逐片元的反照率倍率由调用方的一段 GLSL 给出；
 * - 铺装（可选，外围地形用）：调用方的一段 GLSL 逐片元给出铺装程度与铺装表面（反照率、
 *   粗糙度），按程度整片取代草坪的反照率与粗糙度，并按同一程度压掉法线贴图；
 * - 直射阳光遮挡（可选，城市街区用）：调用方的一段 GLSL 逐片元给出被楼群遮掉的直射阳光份额，
 *   乘进平行光的光色——天空光（探针）不压，投影里留下的是天光。
 *   材质里不做距离雾霭：空气透视由大气模块按像素深度统一施加（见 projectAtmosphere.ts），
 *   地面、地形与场景里其他物体走同一套；也不设 scene.fog——自定义植被 shader 不含雾 chunk。
 *
 * 本模块被原样打入查看器 ZIP 闭包：运行时只依赖 three 与城市布点表（只借它接灯光的那段纯文本函数）。
 */

/**
 * 地表覆盖（外围地形）：一段 GLSL，接在片元着色器 <common> 之后。须定义
 * `vec3 groundCover()`——返回对反照率的逐片元倍率。可用 varying `vGroundWorldPosition`
 * （世界坐标；给了 cover、pave 或开了宏观色斑，varying 由地面材质声明）。
 */
export interface GroundCover {
  glsl: string;
  uniforms: Record<string, THREE.IUniform>;
}

/**
 * 铺装（外围地形）：一段 GLSL，接在片元着色器 <common> 之后、地表覆盖之后。须定义
 * `float paveWeight()`——铺装取代草坪的程度（0–1）；`vec4 paveSurface()`——rgb 线性反照率、
 * a 粗糙度。可用 varying `vGroundWorldPosition`（世界坐标，给了 pave 即由地面材质声明）。
 * 两个函数逐片元各调用一次，结果存在 groundPaveWeight／groundPave 里（这两个名字已被占用）。
 */
export interface GroundPave {
  glsl: string;
  uniforms: Record<string, THREE.IUniform>;
}

/**
 * 直射阳光遮挡：一段 GLSL，接在片元着色器 <common> 之后、铺装之后。须定义
 * `float sunShade(vec3 worldPosition)`——被楼群遮掉的直射阳光份额（0–1）。地面材质在
 * <lights_fragment_begin> 前按 vGroundWorldPosition 求一次（给了 shade 即由地面材质声明这个 varying），
 * 太阳灯与平行光取完光色后乘 (1 − 份额)。
 */
export interface GroundShade {
  glsl: string;
  uniforms: Record<string, THREE.IUniform>;
}

export interface GroundMaterialOptions {
  textures: LawnTextureSet;
  /** 宏观噪声图（借用引用，不持有——释放归底座）。 */
  noise: THREE.Texture;
  /** 切线法线强度。 */
  normalScale: number;
  /** 宏观色斑（场地草坪开）。 */
  macroTint: boolean;
  /** 修剪条纹（养护草坪开；外围地形是没人修剪的草甸，关）。 */
  stripes?: boolean;
  /** 顶点色 × 贴图。 */
  vertexColors?: boolean;
  cover?: GroundCover;
  pave?: GroundPave;
  shade?: GroundShade;
}

export interface GroundMaterial {
  material: THREE.MeshStandardMaterial;
  /**
   * 换皮（地面 seed 变化）：换草坪贴图集与宏观噪声图的引用（均为借用）。程序不变，不必重编译。
   */
  setSkin(textures: LawnTextureSet, noise: THREE.Texture): void;
}

// 宏观色斑：偏黄（dry）↔ 浓绿（lush），外加 ±10% 明度起伏。两色差得不多——养护草坪本就该匀，
// 色差一大、色斑又是一个网格大小时，近处读成黄绿相间的棋盘（第 1 轮审图意见）。
const TINT_DRY = new THREE.Color().setRGB(1.07, 1.03, 0.84, THREE.LinearSRGBColorSpace);
const TINT_LUSH = new THREE.Color().setRGB(0.91, 0.98, 0.93, THREE.LinearSRGBColorSpace);
/**
 * 色斑的细尺度一层按转了 TINT_ANGLE 的坐标取样，再用两个通道把取样坐标扭开 TINT_WARP：噪声图是方格上的
 * 值噪声，按世界轴直着取会在草坪上排出一格一格等大的黄绿方块（近处读成棋盘）；转角加扭曲后方块的排列就散了。
 * 尺度 TINT_FINE_SCALE 比初值小四成：色斑比场地参考网格的格子大一圈，不再一格一色。
 */
const TINT_ANGLE = THREE.MathUtils.degToRad(28);
const TINT_WARP = 0.22;
const TINT_FINE_SCALE = 0.013;

/**
 * 修剪条纹（养护草坪）：割草机往返各走一趟留下一明一暗两条，宽约一个割草幅的两倍。
 * 条纹只在草坪上开——从抬高的机位看，一块有人养护的草坪最可靠的线索就是它；明暗差很小
 * （±3.5%），不干扰读图上画的内容。
 */
const STRIPE_WIDTH = 3.2;
const STRIPE_ANGLE = THREE.MathUtils.degToRad(28);
const STRIPE_GAIN = 0.035;

/** 片元世界坐标（varying 的声明在各着色器里另行注入）。实例化网格要乘实例矩阵。 */
const GROUND_WORLD_POSITION_GLSL = /* glsl */ `
#ifdef USE_INSTANCING
  vGroundWorldPosition = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
#else
  vGroundWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif
`;

/**
 * 声明并写入片元世界坐标 varying（已声明则不动）：宏观色斑、地表覆盖与铺装共用——场地草坪
 * 只有宏观色斑，外围地形三者都有。
 */
const declareGroundWorldPosition = (
  shader: { vertexShader: string; fragmentShader: string },
): void => {
  const declaration = 'varying vec3 vGroundWorldPosition;';
  if (shader.vertexShader.includes(declaration)) return;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', `#include <common>\n${declaration}`)
    .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>\n${GROUND_WORLD_POSITION_GLSL}`);
  shader.fragmentShader = shader.fragmentShader.replace(
    '#include <common>', `#include <common>\n${declaration}`,
  );
};

export function createGroundMaterial(options: GroundMaterialOptions): GroundMaterial {
  const cover = options.cover;
  const pave = options.pave;
  const shade = options.shade;
  // 片元世界坐标的四种用途：宏观色斑、地表覆盖、铺装、直射阳光遮挡——用到任何一种就要声明 varying。
  const positioned = options.macroTint || Boolean(cover) || Boolean(pave) || Boolean(shade);
  const uniforms = {
    uGroundNoise: { value: options.noise },
    uGroundTintDry: { value: TINT_DRY },
    uGroundTintLush: { value: TINT_LUSH },
    uGroundMean: { value: options.textures.meanColor.clone() },
  };
  const material = new THREE.MeshStandardMaterial({
    map: options.textures.albedo,
    normalMap: options.textures.normal,
    normalScale: new THREE.Vector2(options.normalScale, options.normalScale),
    roughness: 1,
    metalness: 0,
    vertexColors: options.vertexColors ?? false,
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms, cover?.uniforms, pave?.uniforms, shade?.uniforms);
    // groundFine：宏观噪声在几十米尺度上的取值，交给地表覆盖做边缘参差；无宏观色斑时恒 0.5。
    const macro = options.macroTint
      ? `vec2 groundTintFrame = mat2(${Math.cos(TINT_ANGLE).toFixed(6)}, ${(-Math.sin(TINT_ANGLE)).toFixed(6)},
        ${Math.sin(TINT_ANGLE).toFixed(6)}, ${Math.cos(TINT_ANGLE).toFixed(6)}) * vGroundWorldPosition.xz;
      vec2 groundTintWarp = vec2(texture2D(uGroundNoise, vGroundWorldPosition.xz * 0.0137 + vec2(0.37, 0.11)).g,
        texture2D(uGroundNoise, vGroundWorldPosition.xz * 0.0137 + vec2(0.71, 0.53)).b) - 0.5;
      float groundFine = texture2D(uGroundNoise, groundTintFrame * ${TINT_FINE_SCALE.toFixed(4)} + groundTintWarp * ${TINT_WARP}).r;
      float groundBroad = texture2D(uGroundNoise, vGroundWorldPosition.xz * 0.0047).g;
      // 草丛斑驳：噪声图的白噪通道铺到 154 m 一周期——约 0.6 m 一块的明暗。抬高的机位下草叶
      // 贴图早被 mip 抹平，草坪成了一片平滑的色面；这一层给它草丛尺度的颗粒（远处同样被 mip 抹平）。
      float groundClump = texture2D(uGroundNoise, vGroundWorldPosition.xz * 0.0065).a;
      vec3 groundTint = mix(uGroundTintDry, uGroundTintLush, smoothstep(0.25, 0.75, groundFine))
        * (0.90 + 0.20 * groundBroad) * (0.90 + 0.20 * groundClump);`
      : 'vec3 groundTint = vec3(1.0);';
    // 条纹的明暗过渡是软的（tanh），亮条略偏黄、暗条略偏青——草叶朝向不同，反光也不同。
    const stripes = options.stripes
      ? `float groundStripe = tanh(3.0 * sin(dot(vGroundWorldPosition.xz, vec2(${Math.cos(STRIPE_ANGLE).toFixed(6)}, ${Math.sin(STRIPE_ANGLE).toFixed(6)}))
        * ${(2 * Math.PI / STRIPE_WIDTH).toFixed(6)}));
      groundTint *= (1.0 + ${STRIPE_GAIN.toFixed(4)} * groundStripe)
        * mix(vec3(0.985, 1.0, 1.015), vec3(1.015, 1.0, 0.985), groundStripe * 0.5 + 0.5);`
      : '';
    // 贴图细节按相机距离淡出：草坪贴图的平铺周期只有一米多，掠射角下远处的 mip 与法线扰动
    // 会读成顺着视线方向的细纹。反照率在 80–260 m 间过渡成平均色，法线贴图在 40–160 m 间退出
    // （只留几何法线）。场地草坪与外围地形用同一段，边界两侧一致。
    const fade = positioned
      ? `float groundCameraRange = distance(cameraPosition, vGroundWorldPosition);
      groundAlbedo.rgb = mix(groundAlbedo.rgb, uGroundMean, smoothstep(80.0, 260.0, groundCameraRange));`
      : '';
    // 铺装是压平的表面，不吃草叶的法线：法线贴图的权重再按铺装程度压掉（铺装处只剩几何法线）。
    const normalWeight = pave
      ? '(1.0 - smoothstep(40.0, 160.0, groundCameraRange)) * (1.0 - groundPaveWeight)'
      : '1.0 - smoothstep(40.0, 160.0, groundCameraRange)';
    const keepGeometryNormal = positioned
      ? `vec3 groundGeometryNormal = normal;
      #include <normal_fragment_maps>
      normal = normalize(mix(groundGeometryNormal, normal, ${normalWeight}));`
      : '#include <normal_fragment_maps>';
    // 接在 <common> 之后的调用方 GLSL：先地表覆盖、后铺装（铺装可以引用覆盖里声明的量），最后是直射阳光遮挡。
    const hooks = [cover?.glsl, pave?.glsl, shade?.glsl].filter(Boolean).join('\n');
    // 草坪一项（贴图 × 色调 × 地表覆盖）——铺装按程度取代的就是它。
    const lawn = `groundAlbedo.rgb * groundTint${cover ? ' * groundCover()' : ''}`;
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform sampler2D uGroundNoise;
uniform vec3 uGroundTintDry;
uniform vec3 uGroundTintLush;
uniform vec3 uGroundMean;
${hooks}`,
      )
      .replace(
        '#include <map_fragment>',
        `vec4 groundAlbedo = texture2D(map, vMapUv);
${fade}
${macro}
${stripes}
${pave ? 'float groundPaveWeight = paveWeight(); vec4 groundPave = paveSurface();\n' : ''}diffuseColor.rgb *= ${pave ? `mix(${lawn}, groundPave.rgb, groundPaveWeight)` : lawn};`,
      )
      // 粗糙度取反照率贴图 alpha（叶尖较光滑、叶间隙最糙），不另占一张贴图采样；铺装处换成铺装给的粗糙度。
      .replace(
        '#include <roughnessmap_fragment>',
        pave
          ? 'float roughnessFactor = mix(roughness * groundAlbedo.a, groundPave.a, groundPaveWeight);'
          : 'float roughnessFactor = roughness * groundAlbedo.a;',
      )
      .replace('#include <normal_fragment_maps>', keepGeometryNormal);
    // 直射阳光遮挡：<lights_fragment_begin> 换成平行光的光色乘 (1 − 份额) 的那一段，份额按片元世界坐标求。
    if (shade) {
      shader.fragmentShader = applySunShade(
        shader.fragmentShader, THREE.ShaderChunk.lights_fragment_begin, 'vGroundWorldPosition',
      );
    }
    // 世界坐标 varying 最后声明：它插在 <common> 正后方，须排在上面的 uniform 与地表覆盖、铺装两段 GLSL 之前。
    if (positioned) declareGroundWorldPosition(shader);
  };
  // 宏观色斑/条纹/地表覆盖/铺装/直射阳光遮挡各处注入使程序不同——按变体区分缓存键（顶点色由内建 define 区分）。
  material.customProgramCacheKey = () =>
    `park-ground:${options.macroTint ? 1 : 0}${options.stripes ? ':stripes' : ''}${cover ? ':cover' : ''}${pave ? ':pave' : ''}${shade ? ':shade' : ''}`;
  return {
    material,
    setSkin: (textures, noise) => {
      material.map = textures.albedo;
      material.normalMap = textures.normal;
      uniforms.uGroundNoise.value = noise;
      uniforms.uGroundMean.value.copy(textures.meanColor);
    },
  };
}
