import * as THREE from 'three';

/**
 * 项目底座显示基线（编辑器视口 / 独立查看器 / 基准页三处渲染器共用单源）。
 *
 * 曝光是做 ACES 色调映射时的取值：世界画面渲进大气实例的合成器缓冲，由末尾的色调映射效果
 * 统一做，渲染器自身的色调映射关着（见 projectAtmosphere.ts）。取值 5 与两盏灯的标定倍率
 * （atmosphereProfile.ts 的 SUN_INTENSITY / SKY_PROBE_INTENSITY）、云的标定常量
 * （projectAtmosphere.ts 的 PROJECT_ATMOSPHERE_LOOK）是同一组，取自探针页上的实测，
 * 2026-11-28 在真实编辑器页上复核过、取值没动。天空与远处雾霭不再按显示色编写、也不再有
 * 显示色到场景值的反解：它们由大气库按物理量算出。本模块被原样打入查看器 ZIP 闭包，只依赖 three。
 *
 * 界面叠加物（参考网格、草稿线、手柄、选区预览）与参考图不进色调映射，按显示色直接画到
 * 屏幕上（2026-11-26 裁定，只有编辑器视口有）；原先被色调映射过的界面色经
 * {@link sceneLinearToDisplay} 换算，屏幕上的样子不变。
 */
export const PROJECT_TONE_MAPPING_EXPOSURE = 5;

// ACES 拟合（three ShaderChunk `tonemapping_pars_fragment` 的 JS 逐项移植）。
// GLSL `mat3(c0, c1, c2) * v` 的第 i 行 = c0[i]·v0 + c1[i]·v1 + c2[i]·v2。
const ACES_INPUT: ReadonlyArray<readonly [number, number, number]> = [
  [0.59719, 0.35458, 0.04823],
  [0.07600, 0.90834, 0.01566],
  [0.02840, 0.13383, 0.83777],
];
const ACES_OUTPUT: ReadonlyArray<readonly [number, number, number]> = [
  [1.60475, -0.53108, -0.07367],
  [-0.10208, 1.10813, -0.00605],
  [-0.00327, -0.07276, 1.07602],
];

type Rgb = [number, number, number];

function acesToneMap(color: Rgb, exposure: number): Rgb {
  const scale = exposure / 0.6;
  const fitted = ACES_INPUT.map((row): number => {
    const value = (row[0]! * color[0] + row[1]! * color[1] + row[2]! * color[2]) * scale;
    const numerator = value * (value + 0.0245786) - 0.000090537;
    const denominator = value * (0.983729 * value + 0.432951) + 0.238081;
    return numerator / denominator;
  });
  return ACES_OUTPUT.map((row) =>
    THREE.MathUtils.clamp(row[0]! * fitted[0]! + row[1]! * fitted[1]! + row[2]! * fitted[2]!, 0, 1),
  ) as Rgb;
}

/**
 * 场景线性值 → 显示域线性值：渲染器直渲屏幕时材质内色调映射（给定曝光下的 ACES 拟合）
 * 的 JS 等价式，即一个不透明像素经 sRGB 编码之前的样子。曝光必须显式给出——调用方
 * 自己认定换算所对照的显示基线，不跟着 {@link PROJECT_TONE_MAPPING_EXPOSURE} 漂。
 */
export function sceneLinearToDisplay(color: Rgb, exposure: number): Rgb {
  return acesToneMap(color, exposure);
}
