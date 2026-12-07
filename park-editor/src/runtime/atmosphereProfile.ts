/**
 * 大气形态规则与底座常量：零 import 的纯规则模块，编辑器视口、独立查看器、基准页与 e2e 共用
 * 一份定义。独立成零依赖文件的原因：e2e 用 Node 原生加载 spec，认不了 Vite 别名与 ?url，只能
 * 直接 import 本文件；projectBase.ts 也只依赖本文件、不依赖渲染模块，Node 里构造底座的单测
 * 不必连带加载后处理栈。本模块被原样打入查看器 ZIP 闭包。
 *
 * 形态（2026-11-26 裁定）只由 {@link chooseAtmosphereProfile} 按环境决定：按需渲染、查看器带
 * freezeTime、检测到软件渲染器，任一成立用确定性形态，否则生产形态。
 */

/** 大气形态：生产形态（时域累积，画面平滑）与确定性形态（云场冻结，同一机位逐帧相同）。 */
export type AtmosphereProfile = 'production' | 'deterministic';

/**
 * 软件渲染器的渲染器串特征：含 tests/e2e/perf-benchmark.spec.ts 禁软件渲染断言的全部字样，
 * 另列 softpipe 与 basic render。
 */
export const SOFTWARE_RENDERER_PATTERN = /SwiftShader|Software Adapter|llvmpipe|Microsoft Basic|softpipe|basic render/i;

/** 渲染器串（WEBGL_debug_renderer_info 的未掩码串，取不到时为 gl.RENDERER）是否来自软件渲染器。 */
export function isSoftwareRendererName(name: string): boolean {
  return SOFTWARE_RENDERER_PATTERN.test(name);
}

/** 形态选择的输入：渲染模式、画面是否冻结（查看器带 freezeTime）、是否软件渲染。 */
export interface AtmosphereProfileInput {
  renderMode: 'continuous' | 'on-demand';
  frozen: boolean;
  software: boolean;
}

/** 按需渲染、冻结、软件渲染任一成立 → 确定性形态；否则生产形态。 */
export function chooseAtmosphereProfile(input: AtmosphereProfileInput): AtmosphereProfile {
  return input.renderMode === 'on-demand' || input.frozen || input.software ? 'deterministic' : 'production';
}

/** 一种形态的画面取值：云的档位、云的渲染分辨率缩放、时域累积开关、就绪前的预热帧数。 */
export interface AtmosphereProfileSettings {
  qualityPreset: 'low' | 'high';
  resolutionScale: number;
  temporal: boolean;
  warmUpFrames: number;
}

/** 两种形态的档位表（单一来源；云与画面的标定常量在 projectAtmosphere.ts）。 */
export const ATMOSPHERE_PROFILE_SETTINGS: Readonly<Record<AtmosphereProfile, AtmosphereProfileSettings>> = {
  production: { qualityPreset: 'high', resolutionScale: 1, temporal: true, warmUpFrames: 32 },
  deterministic: { qualityPreset: 'low', resolutionScale: 0.5, temporal: false, warmUpFrames: 0 },
};

/**
 * 世界原点（局部平地坐标系 → ECEF 的锚点）：WGS84 椭球面上东经 120°、北纬 31°、高 0 m 的一点。
 * 世界 +X＝北、+Y＝上、+Z＝东，单位米；相机高度由库从相机世界位置自算。
 */
export const WORLD_ORIGIN_GEODETIC: Readonly<{ longitude: number; latitude: number; height: number }> = {
  longitude: 120,
  latitude: 31,
  height: 0,
};

/**
 * 两盏灯的标定倍率：太阳灯与天空光探针的 intensity（灯在 projectBase.ts 里建，倍率从这里取）。
 * 库给的天空光相对阳光偏弱，所以各带一个倍率并配曝光 5。这一组取自探针页上的实测，
 * 2026-11-28 在真实编辑器页上复核过（受光草坪、植被冠层、投影比都在方案的目标带内），没有再动。
 */
export const SUN_INTENSITY = 0.4;
export const SKY_PROBE_INTENSITY = 6;
