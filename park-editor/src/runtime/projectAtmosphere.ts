import * as THREE from 'three';
import {
  BlendFunction, Effect, EffectAttribute, EffectComposer, EffectPass, Pass, RenderPass, ToneMappingEffect,
  ToneMappingMode,
} from 'postprocessing';
import {
  AerialPerspectiveEffect, PrecomputedTexturesGenerator, SkyMaterial,
  IRRADIANCE_TEXTURE_HEIGHT, IRRADIANCE_TEXTURE_WIDTH,
  SCATTERING_TEXTURE_DEPTH, SCATTERING_TEXTURE_HEIGHT, SCATTERING_TEXTURE_WIDTH,
  TRANSMITTANCE_TEXTURE_HEIGHT, TRANSMITTANCE_TEXTURE_WIDTH,
} from '@takram/three-atmosphere';
import type { PrecomputedTextures, SkyLightProbe, SunDirectionalLight } from '@takram/three-atmosphere';
import {
  CLOUD_SHAPE_DETAIL_TEXTURE_SIZE, CLOUD_SHAPE_TEXTURE_SIZE, CloudShape, CloudShapeDetail, CloudsEffect, LocalWeather,
  Turbulence,
} from '@takram/three-clouds';
import type { CloudsEffectChangeEvent, Procedural3DTexture } from '@takram/three-clouds';
import {
  DataTextureLoader, EXR3DTextureLoader, EXRTextureLoader, Float16Array, isFloatLinearSupported, parseUint8Array,
  reinterpretType,
} from '@takram/three-geospatial';
import type { DataTextureLoaderOptions } from '@takram/three-geospatial';
import { ATMOSPHERE_ASSET_URLS, CLOUD_SHAPE_ASSET_URLS } from './atmosphereAssets';
import { ATMOSPHERE_PROFILE_SETTINGS, isSoftwareRendererName, type AtmosphereProfile } from './atmosphereProfile';
import { PROJECT_TONE_MAPPING_EXPOSURE } from './projectColor';

/**
 * 项目大气（编辑器视口 / 独立查看器 / 基准页三处共用）：天空板、云、空气透视、远场收敛与色调映射装进
 * 一个 postprocessing 合成器，每帧 RenderPass → CloudsSamples → EffectPass(Clouds, AerialPerspective,
 * FarFade, ToneMapping)。全部走库的原生接口，不经 React Three Fiber。本模块被原样打入查看器 ZIP 闭包，
 * 只依赖 three、四个库与闭包内的兄弟模块；数据文件的地址只从 ./atmosphereAssets 取。
 *
 * 形态规则、世界原点与两盏灯的标定倍率在 atmosphereProfile.ts（零 import）；云与画面的标定常量
 * （PROJECT_ATMOSPHERE_LOOK）只在本文件，曝光取 projectColor.ts 的单一来源。
 *
 * 两种形态的云各走一条路：
 * - 生产形态：库的时域升采样——1/4 分辨率步进、16 帧轮换子像素位置，每帧一次。
 * - 确定性形态：逐帧超采样——半分辨率步进，每个出帧画 5 个样本（4 个梅花形子像素位置＋合成效果里
 *   居中的那一次），经库的合成通道按累计算术平均合成。每个出帧只取决于相机与场景，不依赖之前出过
 *   几帧。半分辨率只画一次再升采样会留下一格一格的阶梯与斜向条纹，这是去掉它们的办法（2026-11-28）。
 *
 * 灯光走光源模式：太阳灯与天空光探针建在底座里，空气透视效果的 sunLight / skyLight 开关保持关闭——
 * 它只按像素深度给几何做透射与内散射、给远平面的像素取天空辐射并叠云。光源模式下库不把云影衰减
 * 阳光，画面是天上有云、地面与资产上没有云影（2026-11-26 裁定，已知局限）。
 *
 * 生命周期四条规矩：
 * - 规矩一（页面级文件缓存）：六个数据文件的加载是页面级的一份 Promise。同一时刻只有一个在途加载，
 *   任何实例的 dispose 都不中止它、不改写它；任一文件失败或超时，它以 reject 结束并把自己从缓存里
 *   摘掉，下一次挂载重新尝试文件路径，绝不把失败结果留在缓存里。成功的结果是与渲染器无关的 CPU
 *   数据纹理，整个页面共用，不随实例释放。
 * - 规矩二（实例的已销毁标志）：dispose() 第一件事是置已销毁；就绪流程里每个 await 之后先看它。
 *   加载期间被销毁的实例不碰合成器、也不替自己走兜底（兜底要在它的渲染器上现算，没人会用结果）；
 *   兜底算完才发现已销毁，就地释放兜底纹理。ready 永不 reject。
 * - 规矩三（与渲染器绑定的资源每实例一份）：程序化天气图、湍流图、噪声图、兜底现算的查找表、
 *   合成器缓冲都随实例释放；来自文件的纹理按规矩一共享。
 * - 规矩四（形态按环境选）：见 atmosphereProfile.ts 的 chooseAtmosphereProfile。
 */

// ── 常量 ─────────────────────────────────────────────────────────────────────

/** 单个数据文件的总超时（毫秒）：到时按失败处理，这一轮文件路径整体作废。 */
export const ATMOSPHERE_LOAD_TIMEOUT_MS = 20000;

/**
 * 世界画面末尾统一做的色调映射。three 只在直渲屏幕时才做材质内的色调映射，渲到合成器缓冲之后
 * 必须由效果接管；曝光仍是 renderer.toneMappingExposure（取 projectColor.ts 的单一来源）。
 */
export const ATMOSPHERE_TONE_MAPPING: ToneMappingMode = ToneMappingMode.ACES_FILMIC;

/** 合成器主缓冲的 MSAA 采样数：画布自身关抗锯齿，抗锯齿在这里做。 */
export const COMPOSER_MULTISAMPLING = 4;

/**
 * 远场收敛的起止距离（米）：距相机由近到远，几何像素按 smoothstep 权重换成同一视线方向的天空辐射。
 * 外围地形的尽头靠这一段淡进天空。
 */
export const FAR_FADE_RANGE: readonly [number, number] = [9000, 19000];

/** 远场收敛所用天空立方体图的边长（像素）。 */
export const FAR_FADE_CUBE_SIZE = 256;

/**
 * 中距离空气透视补强的距离尺度（米）与最大权重：几何像素朝同一方位、地平线以上的天空辐射混过去，
 * 权重＝最大权重 × (1 − e^(−距离 / 距离尺度))。库的默认大气里气溶胶很少，几公里内的几何几乎不蒙雾
 * （几百米到 6 km 的林带与近处草地一样饱和），9 km 以外才由远场收敛接手，两者之间没有过渡；这一项
 * 按能见度几十公里的晴天的量级补上这段过渡（权重 0.4 × (1 − e^(−d/2500))：600 m 处 8%、2 km 处 22%、
 * 6 km 处 36%）。实测（天空饱和度倍率为 1 时）默认机位 600–800 m 处林带的中位色由 RGB(57,120,63)
 * 变成 (93,136,101)，近处草地不变。
 */
export const HAZE_DISTANCE = 2500;
export const HAZE_STRENGTH = 0.4;
/**
 * 天空在色调映射之前的饱和度倍率，只加在远平面的像素（天空与云）和它们被当成目标色的地方。库自带的
 * 查找表按浑浊大气预计算，地平线附近（编辑器各机位看到的那一段天空）的晴空被冲成灰蓝；运行时能调的
 * 只有相函数，米氏与瑞利散射的系数在着色器里与查找表相消、改了没有用（2026-11-28 实测），换查找表
 * 又超出这一步的范围，所以在自己的通道里加一点饱和度。实测（确定性形态，倍率 1 → 1.5）：默认机位晴空
 * 最蓝的两成像素由 RGB(122,150,190) 变成 (106,151,202)，全晴空均值由 (149,169,197) 变成 (142,172,207)；
 * 仰角 45° 的晴空均值由 (94,119,166) 变成 (79,119,181)。
 */
export const SKY_SATURATION = 1.5;

/**
 * 云与画面的标定取值；两种形态共用一组。2026-11-28 在真实编辑器页、真实 GPU 上按方案
 * 「曝光与画面标定」标定（工具 scripts/atmosphere-calibration.mjs），并按审图意见复核过编辑器各机位。
 */
export interface AtmosphereLook {
  /**
   * 云量 0–1。库默认尺度的云、生产形态下，它与 24 个方向的平均天空云量（T7）近乎线性：
   * 0.36→27%、0.38→32%、0.40→39%、0.42→47%。云放大以后同样的云量在天空里铺得更开，见 cloudScale。
   *
   * 0.33 按默认机位的画面约三成取（2026-11-28 主会话裁定：以编辑器里看到的画面为准）。方案给 T7 定的
   * 目标（三个仰角等权平均 30–45%）是这句话的代理指标，与默认机位差着一套观看几何——地平线附近的云
   * 在透视里叠得密，默认机位总比 T7 的读数高十几个点；这个取值下 T7 约 21%，是已知偏差。
   */
  coverage: number;
  /**
   * 云的大小倍率：天气图、形状、形状细节三张图的重复数都按它缩小，云整体放大。库默认尺度的云在地平线
   * 附近挤成一条带（视线斜穿云层的路程长，一路上的云都叠在一起）：云量 0.38 时地平线以上
   * 5° / 10° / 15° / 20° / 45° / 70° 的云量（云覆盖缓冲 alpha>0.5，8 个方位平均）是 62 / 60 / 56 / 53 /
   * 24 / 3%，编辑器默认机位的天空 79%。云放大一倍后云与云之间空得开，各仰角均匀得多：0.33、天气图
   * 平移见 weatherOffset 时是 25 / 23 / 22 / 22 / 19 / 14%，默认机位 40%（确定性形态）。
   */
  cloudScale: number;
  /**
   * 天气图在它的两个方向上各平移多少（一张天气图瓦片的比例）。编辑器只看原点周围的天区，默认机位
   * 朝方位 220° 一带、仰角 0–15°；这一组是挑过的：既不正好压在一朵大云下面，也不是一片晴空，抬头
   * 还看得见积云（平移 ±0.1 的 25 个位置里，默认机位天空的云量在 19%–68% 之间；这一组下默认机位
   * 40%、固定低机位 31%、仰角 70° 14%）。
   */
  weatherOffset: readonly [number, number];
  /**
   * 云底亮度倍率。4 时云像素的亮度挤在 0.74–0.86，向阳面与背光面分不开；2.5 拉开到
   * 0.65–0.83，云有体积，云底也不发黑。
   */
  skyLightScale: number;
  /** 粉末效应强度；0 去掉云底发灰。 */
  powderScale: number;
  /** 天空板自画的行星地面的反照率。实测改成纯黑，地平线以上的晴空读数不变。 */
  groundAlbedo: string;
  /** 云影级联的最远距离（米）：只影响空气透视里的内散射遮蔽，光源模式下不改变地面与资产的受光。 */
  cloudShadowMaxFar: number;
}

export const PROJECT_ATMOSPHERE_LOOK: Readonly<AtmosphereLook> = {
  coverage: 0.33,
  cloudScale: 2,
  weatherOffset: [0.1, 0.05],
  skyLightScale: 2.5,
  powderScale: 0,
  groundAlbedo: '#5f7444',
  cloudShadowMaxFar: 20000,
};

/** 库默认的天气图、形状、形状细节三张图的重复数（云按 cloudScale 整体缩放时都按倍率缩小）。 */
const WEATHER_REPEAT = 100;
const SHAPE_REPEAT = 0.0003;
const SHAPE_DETAIL_REPEAT = 0.006;

/** 合成器每帧收到的帧间隔上限（秒）：按需渲染的两次出帧可能相隔很久，时域累积不按真实间隔猛推。 */
const MAX_FRAME_INTERVAL = 1 / 20;
/** 预热帧与首帧的帧间隔（秒）。 */
const WARM_UP_FRAME_INTERVAL = 1 / 60;

/**
 * 确定性形态每个出帧的云样本数。前 4 个是梅花形的子像素位置（SUPERSAMPLE_OFFSETS，由合成器里排在
 * 场景通道之后的 CloudsSamples 通道画），第 5 个是合成效果里库自己画的那一次（不抖，居中）。
 * 实测（默认机位，确定性形态）：只画一次时天空带相邻像素差「块内 / 跨块」是 0.64 / 1.03（水平），
 * 云区拉普拉斯均值 2.44；3、4、5 个样本时跨块与块内之比（水平）依次是 1.33、1.21、1.17，拉普拉斯
 * 1.44、1.34、1.26。软件渲染（SwiftShader）下每帧耗时 2.33 s → 2.95 / 3.20 / 3.49 s。
 */
export const DETERMINISTIC_CLOUD_SAMPLES = 5;
/** 前几个样本的子像素位置（云缓冲的像素为单位）。合成效果里那一次居中，五个样本合起来是梅花形。 */
const SUPERSAMPLE_OFFSETS: ReadonlyArray<readonly [number, number]> = [
  [-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25],
];

/**
 * 生产形态（high 档）把光线步进减半：起步步长 50 → 25 m，随距离的增幅每步 1% → 0.5%。时域升采样下每个
 * 输出像素只取一个样本，一步在视线方向上约占 0.01 弧度（这个视场下约 9 个像素），样本之间的抖动就成了
 * 云缘的散点颗粒；步长减半后
 * 颗粒明显变细（云区亮度拉普拉斯的均值：默认机位 7.7 → 6.5，固定低机位 7.1 → 5.8；每帧耗时在本机的
 * 读数噪声以内）。
 */
const TEMPORAL_CLOUD_MIN_STEP = 25;
const TEMPORAL_CLOUD_STEP_SCALE = 1.005;
/** 顶替蓝噪声图的噪声图边长（像素）与生产形态的切片数（逐帧轮换）。 */
const NOISE_TEXTURE_SIZE = 128;
const NOISE_DEPTH_TEMPORAL = 64;
/** 逐片偏移的步长（黄金比）：任意连续若干片在每个像素上都是一组分布均匀的取值，相邻两片相差 0.618，隔得开。 */
const NOISE_SLICE_STRIDE = 0.6180339887498949;
/** 蓝噪声掩膜的生成参数：环绕低通的标准差（像素）与迭代轮数。种子固定，逐位可复现。 */
const BLUE_NOISE_SIGMA = 1;
const BLUE_NOISE_ITERATIONS = 10;
const BLUE_NOISE_SEED = 0x5bd1e995;

// ── 纹理：类型、页面级缓存与实例侧流程 ───────────────────────────────────────

/** 云形状纹理：来自文件时是 CPU 数据纹理，兜底现算时是库的程序化生成器（自带渲染目标，随实例释放）。 */
export type CloudShapeTexture = THREE.Data3DTexture | Procedural3DTexture;

export interface AtmosphereTextures {
  transmittanceTexture: THREE.Texture;
  scatteringTexture: THREE.Data3DTexture;
  irradianceTexture: THREE.Texture;
  higherOrderScatteringTexture: THREE.Data3DTexture;
  /** 键名必须就是 shapeTexture / shapeDetailTexture：云效果上没有 cloudShapeTexture 这样的 setter。 */
  shapeTexture: CloudShapeTexture;
  shapeDetailTexture: CloudShapeTexture;
  atmosphereSource: 'files' | 'generated';
  shapeSource: 'files' | 'procedural';
  /** 兜底现算的纹理是渲染目标纹理，与算出它的那台渲染器绑定。 */
  boundToRenderer: boolean;
}

export type PageCacheState = 'empty' | 'loading' | 'ready' | 'failed';

export interface PageLevelCache<T> {
  /** 取页面级的那一份：在途或已就绪时都返回同一个 Promise。 */
  load(): Promise<T>;
  peek(): { state: PageCacheState };
}

/**
 * 规矩一：页面级缓存。同一时刻只有一个在途加载；失败即出缓存，下次 load() 重新尝试。
 * load 只在真正发起加载时被调用，调用方拿到的是同一个 Promise。
 */
export function memoizePageLevel<T>(load: () => Promise<T>): PageLevelCache<T> {
  let pending: Promise<T> | null = null;
  let state: PageCacheState = 'empty';
  return {
    load(): Promise<T> {
      if (pending != null) return pending;
      state = 'loading';
      const attempt = load().then(
        (value) => {
          state = 'ready';
          return value;
        },
        (error: unknown) => {
          // 失败不留在缓存里：下一次 load() 重新尝试。
          pending = null;
          state = 'failed';
          throw error;
        },
      );
      pending = attempt;
      return attempt;
    },
    peek(): { state: PageCacheState } {
      return { state };
    },
  };
}

export interface InstanceTextureDeps<T> {
  files: () => Promise<T>;
  fallback: () => Promise<T>;
  isDisposed: () => boolean;
  /** 释放兜底结果（与渲染器绑定）；来自文件的结果不归实例，不经这里。 */
  release: (value: T) => void;
  onFallback: (error: unknown) => void;
}

/**
 * 规矩二：实例侧流程。先等页面级文件；失败且本实例未销毁才现算兜底并通知 onFallback；每个 await
 * 之后先看 isDisposed，已销毁返回 null。兜底本身失败时以 reject 结束，由调用方决定结局。
 */
export async function resolveInstanceTextures<T>(deps: InstanceTextureDeps<T>):
  Promise<{ value: T; source: 'files' | 'generated' } | null> {
  let value: T;
  try {
    value = await deps.files();
  } catch (error) {
    // 已销毁的实例不替自己走兜底：兜底要在这台渲染器上现算，没人会来用它的结果。
    if (deps.isDisposed()) return null;
    deps.onFallback(error);
    value = await deps.fallback();
    // 兜底算完才发现已销毁：就地释放，不留给任何人。
    if (deps.isDisposed()) {
      deps.release(value);
      return null;
    }
    return { value, source: 'generated' };
  }
  // 加载期间实例被销毁：不碰合成器。文件纹理留给缓存里的下一个实例，不释放。
  if (deps.isDisposed()) return null;
  return { value, source: 'files' };
}

/** 六个数据文件的地址，键与加载器的参数对应。 */
export interface AtmosphereTextureUrls {
  transmittance: string;
  scattering: string;
  irradiance: string;
  higherOrderScattering: string;
  shape: string;
  shapeDetail: string;
}

const TEXTURE_FILE_URLS: AtmosphereTextureUrls = { ...ATMOSPHERE_ASSET_URLS, ...CLOUD_SHAPE_ASSET_URLS };

function describeError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function withTimeout<T>(work: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} 在 ${timeoutMs} ms 内没有加载完`)), timeoutMs);
  });
  return Promise.race([work, timeout]).finally(() => clearTimeout(timer));
}

let halfFloatTable: Float32Array | null = null;

/**
 * EXR 解析出的半浮点数据（Uint16 位型）→ Float32Array。结果与库的做法 new Float32Array(new Float16Array(buffer))
 * 逐位相同；换成查表是因为 Float16Array 逐元素取值很慢：散射两张查找表各四百多万个元素，库的做法在本机
 * 真实 GPU 的浏览器里阻塞主线程约 0.4 s／张，查表 7 ms／张（2026-11-27 实测，temp/atmos-module/halfcost.*）。
 * 表按库导出的 Float16Array 的换算建一次（65536 个位型）。
 */
export function halfFloatToFloat32(halves: Uint16Array): Float32Array {
  if (halfFloatTable == null) {
    const scratch = new Uint16Array(1);
    const view = new Float16Array(scratch.buffer);
    const table = new Float32Array(65536);
    for (let bits = 0; bits < 65536; bits += 1) {
      scratch[0] = bits;
      table[bits] = view[0];
    }
    halfFloatTable = table;
  }
  const table = halfFloatTable;
  const floats = new Float32Array(halves.length);
  for (let index = 0; index < halves.length; index += 1) floats[index] = table[halves[index]];
  return floats;
}

/** 交给库自己的加载器，回调形式与库 PrecomputedTexturesLoader.load 一致；失败带文件名。 */
function loadTexture<T extends THREE.Texture>(loader: THREE.Loader<T>, url: string, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    loader.load(url, resolve, undefined, (error) => {
      reject(new Error(`${label}: ${error instanceof Error && error.message ? error.message : '加载失败'}`));
    });
  });
}

/**
 * 文件路径的六张纹理。逐个文件交给库自己的加载器，参数与库 PrecomputedTexturesLoader.load、
 * R3F 的 useLoad3DTexture 逐项一致：四张 EXR 按渲染器是否支持浮点线性过滤选类型（FloatType 时
 * 转成 Float32Array）、过滤 Linear；两个云形状体数据保持 8 位、RedFormat、三向重复。
 * 每个文件各带 timeoutMs 的总超时，任一失败或超时则整体 reject。结果是与渲染器无关的 CPU 数据纹理。
 */
export function loadAtmosphereTextures(
  renderer: THREE.WebGLRenderer,
  urls: AtmosphereTextureUrls = TEXTURE_FILE_URLS,
  timeoutMs: number = ATMOSPHERE_LOAD_TIMEOUT_MS,
): Promise<AtmosphereTextures> {
  const type = isFloatLinearSupported(renderer) ? THREE.FloatType : THREE.HalfFloatType;
  const load = <T extends THREE.Texture>(loader: THREE.Loader<T>, url: string, label: string): Promise<T> =>
    withTimeout(loadTexture(loader, url, label), timeoutMs, label);
  const loadExr = <T extends THREE.Texture>(loader: THREE.Loader<T>, url: string, label: string): Promise<T> =>
    load(loader, url, label).then((texture) => {
      texture.type = type;
      // EXR 解析成 Uint16Array（半浮点）；用 FloatType 时要转成 Float32Array。
      if (type === THREE.FloatType) {
        reinterpretType<THREE.DataTextureImageData>(texture.image);
        const halves = texture.image.data;
        if (halves != null) {
          texture.image.data = halfFloatToFloat32(new Uint16Array(halves.buffer, halves.byteOffset, halves.byteLength / 2));
        }
      }
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      return texture;
    });
  const scatteringSize = { width: SCATTERING_TEXTURE_WIDTH, height: SCATTERING_TEXTURE_HEIGHT, depth: SCATTERING_TEXTURE_DEPTH };
  const shape = (size: number): DataTextureLoaderOptions => ({
    width: size, height: size, depth: size, format: THREE.RedFormat,
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
    wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, wrapR: THREE.RepeatWrapping,
    colorSpace: THREE.NoColorSpace,
  });
  return Promise.all([
    loadExr(new EXRTextureLoader({ width: TRANSMITTANCE_TEXTURE_WIDTH, height: TRANSMITTANCE_TEXTURE_HEIGHT }),
      urls.transmittance, 'transmittance.exr'),
    loadExr(new EXR3DTextureLoader(scatteringSize), urls.scattering, 'scattering.exr'),
    loadExr(new EXRTextureLoader({ width: IRRADIANCE_TEXTURE_WIDTH, height: IRRADIANCE_TEXTURE_HEIGHT }),
      urls.irradiance, 'irradiance.exr'),
    loadExr(new EXR3DTextureLoader(scatteringSize), urls.higherOrderScattering, 'higher_order_scattering.exr'),
    load(new DataTextureLoader(THREE.Data3DTexture, parseUint8Array, shape(CLOUD_SHAPE_TEXTURE_SIZE)), urls.shape, 'shape.bin'),
    load(new DataTextureLoader(THREE.Data3DTexture, parseUint8Array, shape(CLOUD_SHAPE_DETAIL_TEXTURE_SIZE)),
      urls.shapeDetail, 'shape_detail.bin'),
  ]).then(([transmittanceTexture, scatteringTexture, irradianceTexture, higherOrderScatteringTexture, shapeTexture,
    shapeDetailTexture]) => ({
    transmittanceTexture, scatteringTexture, irradianceTexture, higherOrderScatteringTexture, shapeTexture, shapeDetailTexture,
    atmosphereSource: 'files', shapeSource: 'files', boundToRenderer: false,
  }));
}

// 页面级的那一份（规矩一）：首次挂载时创建，之后每次挂载都拿同一个；任何实例的 dispose 都不碰它。
let pageTextures: PageLevelCache<AtmosphereTextures> | null = null;

function loadPageTextures(renderer: THREE.WebGLRenderer): Promise<AtmosphereTextures> {
  pageTextures ??= memoizePageLevel(() => loadAtmosphereTextures(renderer));
  return pageTextures.load();
}

/** 兜底：在这台渲染器上现算大气查找表，云形状改用程序化生成器。结果与渲染器绑定，随实例释放。 */
async function generateFallbackTextures(renderer: THREE.WebGLRenderer): Promise<AtmosphereTextures> {
  const generator = new PrecomputedTexturesGenerator(renderer);
  let generated: PrecomputedTextures;
  try {
    generated = await generator.update();
  } catch (error) {
    generator.dispose();
    throw error;
  }
  // 结果纹理留给实例用；生成器的中间渲染目标与材质当场释放。
  generator.dispose({ textures: false });
  if (generated.higherOrderScatteringTexture == null) {
    throw new Error('本机现算的大气查找表缺少高阶散射纹理');
  }
  return {
    transmittanceTexture: generated.transmittanceTexture,
    scatteringTexture: generated.scatteringTexture,
    irradianceTexture: generated.irradianceTexture,
    higherOrderScatteringTexture: generated.higherOrderScatteringTexture,
    shapeTexture: new CloudShape(),
    shapeDetailTexture: new CloudShapeDetail(),
    atmosphereSource: 'generated',
    shapeSource: 'procedural',
    boundToRenderer: true,
  };
}

/** 释放一组与渲染器绑定的纹理（规矩三）：渲染目标纹理与程序化生成器各走各的 dispose。 */
function releaseTextures(textures: AtmosphereTextures): void {
  for (const value of [
    textures.transmittanceTexture, textures.scatteringTexture, textures.irradianceTexture,
    textures.higherOrderScatteringTexture, textures.shapeTexture, textures.shapeDetailTexture,
  ]) {
    value.dispose();
  }
}

// ── 软件渲染器检测与噪声图 ───────────────────────────────────────────────────

/**
 * 软件渲染器判定：读未掩码的渲染器串（WEBGL_debug_renderer_info），取不到用 gl.RENDERER；
 * 判据是 atmosphereProfile.ts 的 SOFTWARE_RENDERER_PATTERN。
 */
export function detectSoftwareRenderer(renderer: THREE.WebGLRenderer): { name: string; software: boolean } {
  const gl = renderer.getContext();
  const extension = gl.getExtension('WEBGL_debug_renderer_info');
  const name = String(extension ? gl.getParameter(extension.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
  return { name, software: isSoftwareRendererName(name) };
}

/**
 * 128×128、可平铺的蓝噪声掩膜（0–255 各出现 64 次）：白噪声反复「减去自己的环绕低通、再按大小次序排回
 * 均匀」。库缺省的时空蓝噪声图只能联网取得，这里用「每个像素的掩码＋逐片偏移（对 1 取模）」顶替：
 * 各片的空间统计与掩码相同，差别只在哪个像素拿到哪个取值；同一个像素逐片是分布均匀的一列取值。
 * 步进起始点的抖动按「步长 × 抖动 × 2」取，抖动相差 0.5 就是相差整整一步，取值是循环量，对 1 取模
 * 的平移大体上不改变各片的误差分布。
 *
 * 2026-11-28 实测（temp/fix-r1/bluenoise.mjs）：8×8 块均值的方差是白噪声的 0.054（此前的交错梯度噪声
 * 0.089，而且带斜向格纹——确定性形态云里的规则斜纹就是它）；生成一次约 50 ms，整个页面只算一次。
 */
function buildBlueNoiseMask(): Uint8Array {
  const size = NOISE_TEXTURE_SIZE;
  const count = size * size;
  let seed = BLUE_NOISE_SEED;
  const next = (): number => {
    seed = (Math.imul(seed ^ (seed >>> 15), 1 | seed) + 0x6d2b79f5) | 0;
    seed ^= seed + Math.imul(seed ^ (seed >>> 7), 61 | seed);
    return ((seed ^ (seed >>> 14)) >>> 0) / 4294967296;
  };
  const values = new Float64Array(count);
  for (let index = 0; index < count; index += 1) values[index] = next();
  const radius = Math.ceil(3 * BLUE_NOISE_SIGMA);
  const kernel = new Float64Array(2 * radius + 1);
  let sum = 0;
  for (let tap = -radius; tap <= radius; tap += 1) {
    kernel[tap + radius] = Math.exp(-(tap * tap) / (2 * BLUE_NOISE_SIGMA * BLUE_NOISE_SIGMA));
    sum += kernel[tap + radius]!;
  }
  for (let tap = 0; tap < kernel.length; tap += 1) kernel[tap] /= sum;
  const horizontal = new Float64Array(count);
  const blurred = new Float64Array(count);
  const order = Array.from({ length: count }, (_, index) => index);
  for (let iteration = 0; iteration < BLUE_NOISE_ITERATIONS; iteration += 1) {
    // 环绕（取模）的低通：掩膜首尾相接，三向重复采样的边界上不出现接缝。
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        let accumulator = 0;
        for (let tap = -radius; tap <= radius; tap += 1) {
          accumulator += kernel[tap + radius]! * values[y * size + ((x + tap + size) % size)]!;
        }
        horizontal[y * size + x] = accumulator;
      }
    }
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        let accumulator = 0;
        for (let tap = -radius; tap <= radius; tap += 1) {
          accumulator += kernel[tap + radius]! * horizontal[((y + tap + size) % size) * size + x]!;
        }
        blurred[y * size + x] = accumulator;
      }
    }
    // 减去低通后按大小次序排回均匀：高频留得住、直方图不变，多轮之后低频能量压到很低。
    order.sort((a, b) => (values[a]! - blurred[a]!) - (values[b]! - blurred[b]!));
    for (let rank = 0; rank < count; rank += 1) values[order[rank]!] = (rank + 0.5) / count;
  }
  return Uint8Array.from(values, (value) => Math.min(255, Math.floor(value * 256)));
}

let blueNoiseMask: Uint8Array | null = null;

/** 把掩膜按逐片偏移铺满 depth 片：第 z 片＝掩码＋黄金比序列的第 z 项（对 256 取模）。 */
function fillNoiseSlices(data: Uint8Array, depth: number): void {
  blueNoiseMask ??= buildBlueNoiseMask();
  const mask = blueNoiseMask;
  const pixels = NOISE_TEXTURE_SIZE * NOISE_TEXTURE_SIZE;
  let offset = 0;
  for (let slice = 0; slice < depth; slice += 1) {
    const shift = Math.floor(offset * 256);
    for (let pixel = 0; pixel < pixels; pixel += 1) {
      data[slice * pixels + pixel] = (mask[pixel]! + shift) & 0xff;
    }
    offset += NOISE_SLICE_STRIDE;
    offset -= Math.floor(offset);
  }
}

function createNoiseTexture(data: Uint8Array, depth: number): THREE.Data3DTexture {
  const texture = new THREE.Data3DTexture(data, NOISE_TEXTURE_SIZE, NOISE_TEXTURE_SIZE, depth);
  texture.format = THREE.RedFormat;
  texture.type = THREE.UnsignedByteType;
  texture.minFilter = THREE.NearestFilter;
  texture.magFilter = THREE.NearestFilter;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.wrapR = THREE.RepeatWrapping;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}

/**
 * 顶替库缺省的时空蓝噪声图：一张 depth 片的 128² 噪声图（见 buildBlueNoiseMask），取最近邻、三向重复。
 * 库按「帧号 mod 切片数」取片。种子固定，同深度重建逐位可复现。
 */
export function createStbnReplacement(depth: number): THREE.Data3DTexture {
  const pixels = NOISE_TEXTURE_SIZE * NOISE_TEXTURE_SIZE;
  const data = new Uint8Array(pixels * depth);
  fillNoiseSlices(data, depth);
  return createNoiseTexture(data, depth);
}

/**
 * 确定性形态逐样本换片用的 count 张单片噪声图：第 k 张是同一套噪声的第 k 片。库的帧号每 update 一次
 * 加一，按帧号取片的话每个样本拿到哪一片取决于之前出过几帧；换成逐样本换图，就不依赖帧号了。
 */
export function createStbnSlices(count: number): THREE.Data3DTexture[] {
  const pixels = NOISE_TEXTURE_SIZE * NOISE_TEXTURE_SIZE;
  const data = new Uint8Array(pixels * count);
  fillNoiseSlices(data, count);
  return Array.from({ length: count }, (_, slice) => createNoiseTexture(data.subarray(slice * pixels, (slice + 1) * pixels), 1));
}

// ── 远场收敛 ─────────────────────────────────────────────────────────────────

// depthBuffer / cameraNear / cameraFar 与 readDepth 由 postprocessing 的效果材质统一提供，这里不再声明。
const FAR_FADE_FRAGMENT_SHADER = /* glsl */ `
  uniform mat4 inverseProjectionMatrix;
  uniform mat4 inverseViewMatrix;
  uniform vec3 cameraPosition;
  uniform samplerCube skyCube;
  uniform vec2 fadeRange;
  uniform float hazeDistance;
  uniform float hazeStrength;
  uniform float skySaturation;

  // 天空的饱和度：朝亮度的灰轴外推（线性 HDR 里做，后面的色调映射照常）。
  vec3 gradeSky(const in vec3 color) {
    float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
    return max(mix(vec3(luma), color, skySaturation), vec3(0.0));
  }

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    float depth = readDepth(uv);
    // 没有几何的像素（深度在远平面）：天空与云已由前面的效果画好，只做天空的饱和度。
    if (depth >= 1.0 - 1e-8) {
      outputColor = vec4(gradeSky(inputColor.rgb), inputColor.a);
      return;
    }
    vec4 clip = vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    vec4 view = inverseProjectionMatrix * clip;
    vec3 world = (inverseViewMatrix * vec4(view.xyz / view.w, 1.0)).xyz;
    float distanceToCamera = distance(world, cameraPosition);
    float farWeight = smoothstep(fadeRange.x, fadeRange.y, distanceToCamera);
    float hazeWeight = hazeStrength * (1.0 - exp(-distanceToCamera / hazeDistance));
    vec3 direction = normalize(world - cameraPosition);
    // 补进来的颜色取同一方位、地平线以上的天空辐射：视线再往下也取那儿——空气里散射进来的是天光，
    // 不是地面的颜色（世界 +Y 朝上；仰角钳到约 1.7° 以上）。
    float horizontal = max(length(direction.xz), 1e-4);
    vec3 hazeDirection = normalize(vec3(direction.x, max(direction.y, 0.03) * horizontal, direction.z));
    // 目标色与天空像素走同一档饱和度，远山淡到尽头时与旁边的天空是同一个颜色。
    vec3 hazed = mix(inputColor.rgb, gradeSky(textureCube(skyCube, hazeDirection).rgb), hazeWeight);
    // 先补强、再做远场收敛：远场那一段照旧换成同一视线方向的天空辐射。
    outputColor = vec4(mix(hazed, gradeSky(textureCube(skyCube, direction).rgb), farWeight), inputColor.a);
  }
`;

/**
 * 远场收敛与中距离的空气透视补强：距相机 range[0]–range[1] 米的几何像素，按 smoothstep 权重换成同一
 * 视线方向的天空辐射；之前先按 hazeDistance（缺省 HAZE_DISTANCE，米）为距离尺度、hazeStrength
 * （缺省 HAZE_STRENGTH）为上限的权重，朝同一方位地平线以上的天空辐射混。远端地形与外缘以外的
 * 行星地面用同一公式着色，接缝最淡。
 * skyCube 是调用方每帧在相机位置用天空材质重画的半浮点立方体图（见 createProjectAtmosphere）。
 */
export class FarFadeEffect extends Effect {
  private readonly inverseProjectionMatrix: THREE.Uniform<THREE.Matrix4>;
  private readonly inverseViewMatrix: THREE.Uniform<THREE.Matrix4>;
  private readonly cameraPosition: THREE.Uniform<THREE.Vector3>;

  constructor(options: {
    skyCube: THREE.CubeTexture; range: readonly [number, number]; hazeDistance?: number; hazeStrength?: number;
  }) {
    const inverseProjectionMatrix = new THREE.Uniform(new THREE.Matrix4());
    const inverseViewMatrix = new THREE.Uniform(new THREE.Matrix4());
    const cameraPosition = new THREE.Uniform(new THREE.Vector3());
    super('FarFade', FAR_FADE_FRAGMENT_SHADER, {
      attributes: EffectAttribute.DEPTH,
      // 输出就是这一像素的最终颜色，不按透明度混合。
      blendFunction: BlendFunction.SRC,
      uniforms: new Map<string, THREE.Uniform>([
        ['inverseProjectionMatrix', inverseProjectionMatrix],
        ['inverseViewMatrix', inverseViewMatrix],
        ['cameraPosition', cameraPosition],
        ['skyCube', new THREE.Uniform(options.skyCube)],
        ['fadeRange', new THREE.Uniform(new THREE.Vector2(options.range[0], options.range[1]))],
        ['hazeDistance', new THREE.Uniform(options.hazeDistance ?? HAZE_DISTANCE)],
        ['hazeStrength', new THREE.Uniform(options.hazeStrength ?? HAZE_STRENGTH)],
        ['skySaturation', new THREE.Uniform(SKY_SATURATION)],
      ]),
    });
    this.inverseProjectionMatrix = inverseProjectionMatrix;
    this.inverseViewMatrix = inverseViewMatrix;
    this.cameraPosition = cameraPosition;
  }

  /** 每帧出帧前更新三个相机 uniform：逆投影矩阵、相机到世界的矩阵、相机世界位置。 */
  setCamera(camera: THREE.PerspectiveCamera): void {
    this.inverseProjectionMatrix.value.copy(camera.projectionMatrixInverse);
    this.inverseViewMatrix.value.copy(camera.matrixWorld);
    camera.getWorldPosition(this.cameraPosition.value);
  }
}

/**
 * 合成器里只做一件事的通道：不换缓冲、不画东西，等前一个通道画完（场景通道已把深度拷进合成器的
 * 稳定深度图）后调一次 callback。用来把云的逐样本步进插在场景通道与合成效果之间。
 */
class CallbackPass extends Pass {
  private readonly callback: (renderer: THREE.WebGLRenderer, inputBuffer: THREE.WebGLRenderTarget) => void;

  constructor(name: string, callback: (renderer: THREE.WebGLRenderer, inputBuffer: THREE.WebGLRenderTarget) => void) {
    super(name);
    this.needsSwap = false;
    this.callback = callback;
  }

  override render(renderer: THREE.WebGLRenderer, inputBuffer: THREE.WebGLRenderTarget | null): void {
    if (inputBuffer != null) this.callback(renderer, inputBuffer);
  }
}

const savedProjection = new THREE.Matrix4();

/**
 * 把相机的投影矩阵偏到子像素位置（offset 以 width × height 的缓冲的像素为单位；写法与库的时域升采样
 * 抖动同式），返回还原的函数。库在 update 时自己读相机的两个矩阵；调用方出帧前必须还原。
 */
export function jitterProjection(
  camera: THREE.PerspectiveCamera, offset: readonly [number, number], width: number, height: number,
): () => void {
  const projection = camera.projectionMatrix;
  const inverse = camera.projectionMatrixInverse;
  savedProjection.copy(projection);
  projection.elements[8] += (offset[0] * 2) / width;
  projection.elements[9] += (offset[1] * 2) / height;
  inverse.copy(projection).invert();
  return () => {
    projection.copy(savedProjection);
    inverse.copy(projection).invert();
  };
}

// ── 实例 ─────────────────────────────────────────────────────────────────────

/**
 * 大气模块向项目底座要的成员（按结构声明，本模块不 import 底座）：世界 → ECEF 与太阳方向由底座交出，
 * 两盏灯建在底座里，查找表到位后经 setAtmosphereTextures 交给两盏灯。
 */
export interface AtmosphereBase {
  readonly worldToECEF: THREE.Matrix4;
  readonly sunDirectionECEF: THREE.Vector3;
  readonly sun: SunDirectionalLight;
  readonly skyProbe: SkyLightProbe;
  setAtmosphereTextures(textures: { transmittanceTexture: THREE.Texture; irradianceTexture: THREE.Texture }): void;
}

export interface ProjectAtmosphereOptions {
  /** 尺寸（含像素比）须在创建前设好：合成器按 drawing buffer 的大小建缓冲。 */
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  base: AtmosphereBase;
  /** 由调用方按 atmosphereProfile.ts 的 chooseAtmosphereProfile 选好传入。 */
  profile: AtmosphereProfile;
  renderMode: 'continuous' | 'on-demand';
  /**
   * 就绪流程的阶段挂点（加载界面用；不给时流程与从前逐字相同）。data-loaded 只是通知；lighting-ready 与
   * clouds-warm 返回 Promise 时流程等它结束再往下走——给加载层时间把下一条文案画出来（预热帧与首帧是同步
   * 的，刷不出画面）。等过之后照规矩二先看 disposed。
   */
  onStage?: (stage: AtmosphereStage) => void | Promise<void>;
}

/** 就绪流程走到哪一步（按发生顺序）；没有预热帧的形态不会有 clouds-warm。 */
export type AtmosphereStage =
  /** 六个数据文件取回并解析完。 */
  | 'data-loaded'
  /** 查找表挂到天空、云、空气透视与两盏灯上（预热帧之前）。 */
  | 'lighting-ready'
  /** 预热帧画完（首帧之前）。 */
  | 'clouds-warm';

export type AtmosphereState = 'loading' | 'ready' | 'error';

export interface AtmosphereSnapshot {
  state: AtmosphereState;
  failure: string | null;
  profile: AtmosphereProfile;
  qualityPreset: string;
  resolutionScale: number;
  multisampling: number;
  atmosphereSource: 'files' | 'generated' | null;
  shapeSource: 'files' | 'procedural' | null;
  rendererName: string;
  software: boolean;
  frames: number;
  renderMode: 'continuous' | 'on-demand';
}

export interface ProjectAtmosphere {
  /** 永不 reject；ready 或 error 时 resolve；实例已销毁时也 resolve，但状态仍是 loading。 */
  readonly ready: Promise<AtmosphereState>;
  /** 未就绪：记下有一帧待出并返回 false；就绪：出一帧并返回 true。 */
  render(deltaSeconds: number): boolean;
  /** 就绪后若其间有渲染请求，补画一帧；返回是否真的画了。 */
  takePendingFrame(): boolean;
  /** 改合成器缓冲尺寸（远场收敛的天空立方体图不随尺寸变）。 */
  setSize(width: number, height: number): void;
  /** 切换形态；切到生产形态且已就绪时，同步做预热。 */
  setProfile(profile: AtmosphereProfile): void;
  /** 太阳方向变了：把底座的世界 → ECEF 与太阳方向同步到天空、云、空气透视与两盏灯。 */
  syncEnvironment(): void;
  getSnapshot(): AtmosphereSnapshot;
  /** 幂等。 */
  dispose(): void;
}

type TextureConsumer = SkyMaterial | AerialPerspectiveEffect | CloudsEffect;

/** 逐个目标显式经 setter 赋值并回读断言。不要用 Object.assign：碰不到 setter 的键只会静默挂成普通属性。 */
function attachTextures(consumers: ReadonlyArray<TextureConsumer>, clouds: CloudsEffect, textures: AtmosphereTextures): void {
  for (const target of consumers) {
    target.transmittanceTexture = textures.transmittanceTexture;
    target.scatteringTexture = textures.scatteringTexture;
    target.irradianceTexture = textures.irradianceTexture;
    target.higherOrderScatteringTexture = textures.higherOrderScatteringTexture;
  }
  // 云的形状纹理叫 shapeTexture / shapeDetailTexture（没有 cloudShapeTexture 这个 setter）。
  clouds.shapeTexture = textures.shapeTexture;
  clouds.shapeDetailTexture = textures.shapeDetailTexture;
  for (const target of consumers) {
    if (target.transmittanceTexture !== textures.transmittanceTexture
      || target.scatteringTexture !== textures.scatteringTexture
      || target.irradianceTexture !== textures.irradianceTexture
      || target.higherOrderScatteringTexture !== textures.higherOrderScatteringTexture) {
      throw new Error('大气查找表没有挂上');
    }
  }
  if (clouds.shapeTexture !== textures.shapeTexture || clouds.shapeDetailTexture !== textures.shapeDetailTexture) {
    throw new Error('云的形状纹理没有挂上');
  }
}

export function createProjectAtmosphere(options: ProjectAtmosphereOptions): ProjectAtmosphere {
  const { renderer, scene, camera, base } = options;
  let profile = options.profile;
  let disposed = false;
  let state: AtmosphereState = 'loading';
  let failure: string | null = null;
  let needsFrame = false;
  let frames = 0;
  let sources: Pick<AtmosphereTextures, 'atmosphereSource' | 'shapeSource'> | null = null;
  let fallbackTextures: AtmosphereTextures | null = null;
  let fileFailure: string | null = null;
  const detected = detectSoftwareRenderer(renderer);

  let resolveReady!: (state: AtmosphereState) => void;
  const ready = new Promise<AtmosphereState>((resolve) => {
    resolveReady = resolve;
  });

  // ── 天空板：场景里一块 2×2 平面，画在远平面；纹理到位前不画（没有纹理时采样结果是未定义的）──
  const skyMaterial = new SkyMaterial({ moon: false });
  skyMaterial.groundAlbedo.set(PROJECT_ATMOSPHERE_LOOK.groundAlbedo);
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), skyMaterial);
  sky.name = 'atmosphere-sky';
  sky.frustumCulled = false;
  sky.renderOrder = 1000;
  sky.visible = false;
  scene.add(sky);

  // ── 云 ──
  const clouds = new CloudsEffect(camera);
  // 只留一层积云：其余各层的高度归零。
  for (const layer of clouds.cloudLayers.slice(1)) layer.height = 0;
  clouds.coverage = PROJECT_ATMOSPHERE_LOOK.coverage;
  clouds.skyLightScale = PROJECT_ATMOSPHERE_LOOK.skyLightScale;
  clouds.powderScale = PROJECT_ATMOSPHERE_LOOK.powderScale;
  // 云影级联缺省铺到主相机远平面；本项目远平面 2000 km，必须显式限住。
  clouds.shadow.maxFar = PROJECT_ATMOSPHERE_LOOK.cloudShadowMaxFar;
  // 云整体放大：三张图的重复数按倍率缩小。天气图再平移到选定的位置（偏移以一张天气图瓦片为单位）。
  clouds.localWeatherRepeat.setScalar(WEATHER_REPEAT / PROJECT_ATMOSPHERE_LOOK.cloudScale);
  clouds.shapeRepeat.setScalar(SHAPE_REPEAT / PROJECT_ATMOSPHERE_LOOK.cloudScale);
  clouds.shapeDetailRepeat.setScalar(SHAPE_DETAIL_REPEAT / PROJECT_ATMOSPHERE_LOOK.cloudScale);
  const [weatherU, weatherV] = PROJECT_ATMOSPHERE_LOOK.weatherOffset;
  clouds.localWeatherOffset.set(weatherU, weatherV);
  // 程序化天气图与湍流图是渲染目标纹理：与渲染器绑定，每个实例各一份（规矩三）。
  const localWeather = new LocalWeather();
  const turbulence = new Turbulence();
  clouds.localWeatherTexture = localWeather;
  clouds.turbulenceTexture = turbulence;
  const temporalAlphaDefault = clouds.cloudsPass.resolveMaterial.uniforms.temporalAlpha.value;
  const resolveAlpha = clouds.cloudsPass.resolveMaterial.uniforms.temporalAlpha;
  let noise: THREE.Data3DTexture | null = null;
  let noiseSlices: THREE.Data3DTexture[] = [];

  // ── 确定性形态的逐帧超采样（见文件头）──
  /** 一个出帧的前几个云样本：逐样本换一张噪声片、抖一次投影；库的合成通道按累计算术平均往上叠。 */
  const sampleClouds = (sampleRenderer: THREE.WebGLRenderer, inputBuffer: THREE.WebGLRenderTarget): void => {
    const { width, height } = clouds.resolution;
    for (let index = 0; index < DETERMINISTIC_CLOUD_SAMPLES - 1; index += 1) {
      clouds.stbnTexture = noiseSlices[index]!;
      resolveAlpha.value = index === 0 ? 1 : 1 / (index + 1);
      const restore = jitterProjection(camera, SUPERSAMPLE_OFFSETS[index]!, width, height);
      try {
        // 第一个样本走云效果完整的一次 update：云影级联与共享的 uniform 只在这里更新；其余只重画云。
        if (index === 0) clouds.update(sampleRenderer, inputBuffer, 0);
        else clouds.cloudsPass.update(sampleRenderer, 0, 0);
      } finally {
        restore();
      }
    }
    // 合成效果里库自己那一次 update 是最后一个样本：投影已还原（居中），换下一片、按第 N 个样本计入平均。
    clouds.stbnTexture = noiseSlices[DETERMINISTIC_CLOUD_SAMPLES - 1]!;
    resolveAlpha.value = 1 / DETERMINISTIC_CLOUD_SAMPLES;
  };

  // ── 空气透视（光源模式）与云的四路接线 ──
  const aerial = new AerialPerspectiveEffect(camera);
  aerial.moon = false;
  // 云效果把四路缓冲放进 atmosphereOverlay / Shadow / ShadowLength；这些对象在它首次 update 才产生，
  // 所以监听它的 change 事件把它们交给空气透视效果（R3F 里这一步在上下文内完成，原生接口须显式接）。
  const onCloudsChange = (event: CloudsEffectChangeEvent): void => {
    if (event.property === 'atmosphereOverlay') {
      aerial.overlay = clouds.atmosphereOverlay;
    } else if (event.property === 'atmosphereShadow') {
      aerial.shadow = clouds.atmosphereShadow;
    } else if (event.property === 'atmosphereShadowLength') {
      aerial.shadowLength = clouds.atmosphereShadowLength;
      skyMaterial.shadowLength = clouds.atmosphereShadowLength;
    }
  };
  clouds.events.addEventListener('change', onCloudsChange);

  // ── 远场收敛的天空立方体图：每帧在相机位置用同一块天空材质重画，单独一个场景只放天空板 ──
  const skyCube = new THREE.WebGLCubeRenderTarget(FAR_FADE_CUBE_SIZE, {
    type: THREE.HalfFloatType, colorSpace: THREE.NoColorSpace, generateMipmaps: false,
  });
  const skyCubeCamera = new THREE.CubeCamera(1, 10, skyCube);
  const skyCubeScene = new THREE.Scene();
  const skyCubeQuad = new THREE.Mesh(sky.geometry, skyMaterial);
  skyCubeQuad.frustumCulled = false;
  skyCubeScene.add(skyCubeQuad);
  const scratchPosition = new THREE.Vector3();
  const refreshSkyCube = (): void => {
    skyCubeCamera.position.copy(camera.getWorldPosition(scratchPosition));
    // 合成器把渲染器的 autoClear 关了；立方体图的每个面要先清干净。
    const autoClear = renderer.autoClear;
    renderer.autoClear = true;
    skyCubeCamera.update(renderer, skyCubeScene);
    renderer.autoClear = autoClear;
  };

  // ── 色调映射与合成器 ──
  const farFade = new FarFadeEffect({ skyCube: skyCube.texture, range: FAR_FADE_RANGE });
  const tone = new ToneMappingEffect({ mode: ATMOSPHERE_TONE_MAPPING });
  // three 只在直渲屏幕时才做材质内色调映射；渲到合成器缓冲后改由末尾的色调映射效果统一做。
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.toneMappingExposure = PROJECT_TONE_MAPPING_EXPOSURE;
  const composer = new EffectComposer(renderer, { frameBufferType: THREE.HalfFloatType, multisampling: COMPOSER_MULTISAMPLING });
  composer.addPass(new RenderPass(scene, camera));
  // 确定性形态在这里画云的前几个样本（生产形态下它是空的）；场景通道画完、深度已拷进稳定深度图之后才轮到它。
  const samplePass = new CallbackPass('CloudsSamples', sampleClouds);
  composer.addPass(samplePass);
  composer.addPass(new EffectPass(camera, clouds, aerial, farFade, tone));

  const consumers: ReadonlyArray<TextureConsumer> = [skyMaterial, aerial, clouds];
  const applyEnvironment = (): void => {
    skyMaterial.worldToECEFMatrix.copy(base.worldToECEF);
    skyMaterial.sunDirection.copy(base.sunDirectionECEF);
    aerial.worldToECEFMatrix.copy(base.worldToECEF);
    aerial.sunDirection.copy(base.sunDirectionECEF);
    clouds.worldToECEFMatrix.copy(base.worldToECEF);
    clouds.sunDirection.copy(base.sunDirectionECEF);
    base.sun.worldToECEFMatrix.copy(base.worldToECEF);
    base.sun.sunDirection.copy(base.sunDirectionECEF);
    base.skyProbe.worldToECEFMatrix.copy(base.worldToECEF);
    base.skyProbe.sunDirection.copy(base.sunDirectionECEF);
  };
  applyEnvironment();

  const applyProfile = (): void => {
    const settings = ATMOSPHERE_PROFILE_SETTINGS[profile];
    // 档位的 setter 会把 resolutionScale 一并重置，缩放必须在它之后再设。
    clouds.qualityPreset = settings.qualityPreset;
    clouds.resolutionScale = settings.resolutionScale;
    if (settings.temporal) {
      clouds.clouds.minStepSize = TEMPORAL_CLOUD_MIN_STEP;
      clouds.clouds.perspectiveStepScale = TEMPORAL_CLOUD_STEP_SCALE;
    }
    // 时域三个开关一起换：升采样、合成权重（1＝只取当前帧）、阴影通道的时域累积。
    clouds.temporalUpscale = settings.temporal;
    resolveAlpha.value = settings.temporal ? temporalAlphaDefault : 1;
    clouds.shadow.temporalPass = settings.temporal;
    // 噪声图跟着换。确定性形态逐样本换片，不靠库的帧号取片。
    noise?.dispose();
    noise = null;
    for (const slice of noiseSlices) slice.dispose();
    noiseSlices = [];
    if (settings.temporal) {
      noise = createStbnReplacement(NOISE_DEPTH_TEMPORAL);
      clouds.stbnTexture = noise;
    } else {
      noiseSlices = createStbnSlices(DETERMINISTIC_CLOUD_SAMPLES);
      clouds.stbnTexture = noiseSlices[0]!;
    }
    samplePass.enabled = !settings.temporal;
  };
  applyProfile();

  /** 出一帧：相机矩阵 → 远场收敛的三个 uniform 与天空立方体图 → 合成器。 */
  const draw = (deltaSeconds: number): void => {
    camera.updateMatrixWorld();
    farFade.setCamera(camera);
    refreshSkyCube();
    composer.render(deltaSeconds);
  };
  /** 生产形态给真实帧间隔（设上限）；确定性形态传 0，云场冻结，每帧只取决于相机与场景。 */
  const frameInterval = (deltaSeconds: number): number =>
    ATMOSPHERE_PROFILE_SETTINGS[profile].temporal ? THREE.MathUtils.clamp(deltaSeconds, 0, MAX_FRAME_INTERVAL) : 0;

  // ── 就绪流程（规矩二）：每个 await 之后先看 disposed ──
  const flow = (async (): Promise<void> => {
    const resolved = await resolveInstanceTextures<AtmosphereTextures>({
      files: () => loadPageTextures(renderer),
      fallback: () => generateFallbackTextures(renderer),
      isDisposed: () => disposed,
      release: releaseTextures,
      onFallback: (error) => {
        fileFailure = describeError(error);
        console.warn(`[大气] 查找表文件不可用，改为在本机现算：${fileFailure}`);
      },
    });
    if (resolved == null) return;
    const textures = resolved.value;
    if (resolved.source === 'generated') fallbackTextures = textures;
    options.onStage?.('data-loaded');
    attachTextures(consumers, clouds, textures);
    sources = { atmosphereSource: textures.atmosphereSource, shapeSource: textures.shapeSource };
    base.setAtmosphereTextures({
      transmittanceTexture: textures.transmittanceTexture,
      irradianceTexture: textures.irradianceTexture,
    });
    sky.visible = true;
    // 加载层挂点：光照挂好之后让出一次，把「计算云层」的文案画出来再去跑同步的预热帧与首帧。
    if (options.onStage) await options.onStage('lighting-ready');
    if (disposed) return;
    // 时域升采样要 16 帧一轮：先在合成器上把历史焐热，再让人看到第一帧。预热帧不计入 frames。
    const { warmUpFrames } = ATMOSPHERE_PROFILE_SETTINGS[profile];
    for (let index = 0; index < warmUpFrames; index += 1) draw(frameInterval(WARM_UP_FRAME_INTERVAL));
    if (warmUpFrames > 0 && options.onStage) {
      await options.onStage('clouds-warm');
      if (disposed) return;
    }
    draw(frameInterval(WARM_UP_FRAME_INTERVAL));
    frames = 1;
    state = 'ready';
    resolveReady(state);
  })();
  // 文件取不到、本机现算也失败才是错误结局：不显示残缺场景，原因交给调用方。已销毁的实例不再改状态。
  flow.catch((error: unknown) => {
    if (disposed) return;
    state = 'error';
    failure = fileFailure == null
      ? `大气查找表不可用：${describeError(error)}`
      : `大气查找表不可用：文件加载失败（${fileFailure}）；本机现算也失败：${describeError(error)}`;
    resolveReady(state);
  });

  return {
    ready,
    render(deltaSeconds: number): boolean {
      if (disposed) return false;
      if (state !== 'ready') {
        needsFrame = true;
        return false;
      }
      needsFrame = false;
      draw(frameInterval(deltaSeconds));
      frames += 1;
      return true;
    },
    takePendingFrame(): boolean {
      if (disposed || state !== 'ready' || !needsFrame) return false;
      needsFrame = false;
      draw(frameInterval(WARM_UP_FRAME_INTERVAL));
      frames += 1;
      return true;
    },
    setSize(width: number, height: number): void {
      if (disposed) return;
      // 合成器自己乘像素比；画布的样式尺寸由调用方管。
      composer.setSize(width, height, false);
    },
    setProfile(next: AtmosphereProfile): void {
      if (disposed || next === profile) return;
      profile = next;
      applyProfile();
      // 切到生产形态：时域历史是空的，已就绪的实例同步把预热做完再交还控制权。
      const { warmUpFrames } = ATMOSPHERE_PROFILE_SETTINGS[profile];
      if (state === 'ready') {
        for (let index = 0; index < warmUpFrames; index += 1) draw(frameInterval(WARM_UP_FRAME_INTERVAL));
      }
    },
    syncEnvironment(): void {
      if (disposed) return;
      applyEnvironment();
      // 纹理未到时这两个调用各自直接返回。
      base.sun.update();
      base.skyProbe.update();
    },
    getSnapshot(): AtmosphereSnapshot {
      const settings = ATMOSPHERE_PROFILE_SETTINGS[profile];
      return {
        state,
        failure,
        profile,
        qualityPreset: settings.qualityPreset,
        resolutionScale: settings.resolutionScale,
        multisampling: COMPOSER_MULTISAMPLING,
        atmosphereSource: sources?.atmosphereSource ?? null,
        shapeSource: sources?.shapeSource ?? null,
        rendererName: detected.name,
        software: detected.software,
        frames,
        renderMode: options.renderMode,
      };
    },
    dispose(): void {
      if (disposed) return;
      disposed = true;
      // 加载中被销毁：放行 ready 的等待者，状态仍是 loading。
      if (state === 'loading') resolveReady(state);
      clouds.events.removeEventListener('change', onCloudsChange);
      // composer.dispose 连带释放云的全屏缓冲、阴影级联、亮度缓冲与合成器缓冲。
      composer.dispose();
      // 不在其内的、与本渲染器绑定的资源，逐个显式释放（规矩三）。
      localWeather.dispose();
      turbulence.dispose();
      noise?.dispose();
      for (const slice of noiseSlices) slice.dispose();
      skyCube.dispose();
      sky.geometry.dispose();
      skyMaterial.dispose();
      scene.remove(sky);
      if (fallbackTextures != null) releaseTextures(fallbackTextures);
    },
  };
}
