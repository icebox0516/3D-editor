import { createReadStream } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it, vi, type Mock } from 'vitest';
import * as THREE from 'three';
import { BlendFunction, EffectAttribute, EffectComposer, ToneMappingMode } from 'postprocessing';
import {
  AtmosphereParameters,
  IRRADIANCE_TEXTURE_HEIGHT,
  IRRADIANCE_TEXTURE_WIDTH,
  SCATTERING_TEXTURE_DEPTH,
  SCATTERING_TEXTURE_HEIGHT,
  SCATTERING_TEXTURE_WIDTH,
  SkyLightProbe,
  SunDirectionalLight,
  TRANSMITTANCE_TEXTURE_HEIGHT,
  TRANSMITTANCE_TEXTURE_WIDTH,
} from '@takram/three-atmosphere';
import { CLOUD_SHAPE_DETAIL_TEXTURE_SIZE, CLOUD_SHAPE_TEXTURE_SIZE } from '@takram/three-clouds';
import { Ellipsoid, Float16Array } from '@takram/three-geospatial';
import {
  ATMOSPHERE_LOAD_TIMEOUT_MS,
  ATMOSPHERE_TONE_MAPPING,
  COMPOSER_MULTISAMPLING,
  DETERMINISTIC_CLOUD_SAMPLES,
  FAR_FADE_CUBE_SIZE,
  FAR_FADE_RANGE,
  HAZE_DISTANCE,
  HAZE_STRENGTH,
  PROJECT_ATMOSPHERE_LOOK,
  SKY_SATURATION,
  createProjectAtmosphere,
  createStbnReplacement,
  createStbnSlices,
  detectSoftwareRenderer,
  jitterProjection,
  loadAtmosphereTextures,
  memoizePageLevel,
  resolveInstanceTextures,
  FarFadeEffect,
  halfFloatToFloat32,
  type AtmosphereBase,
  type AtmosphereTextureUrls,
} from '../../src/runtime/projectAtmosphere';
import {
  ATMOSPHERE_PROFILE_SETTINGS,
  SKY_PROBE_INTENSITY,
  SUN_INTENSITY,
  WORLD_ORIGIN_GEODETIC,
  chooseAtmosphereProfile,
  isSoftwareRendererName,
  type AtmosphereProfile,
  type AtmosphereProfileInput,
} from '../../src/runtime/atmosphereProfile';
import { PROJECT_TONE_MAPPING_EXPOSURE } from '../../src/runtime/projectColor';
import { createProjectBase, type ProjectBaseSettings } from '../../src/runtime/projectBase';

/**
 * 大气核心模块（vitest 的 node 环境，无 WebGL）：形态规则的真值表、软件渲染器判定、页面级缓存与实例侧
 * 流程的四种结局、文件路径加载器（本机起一个 HTTP 服务喂真实的六个数据文件）、远场收敛效果的装配、
 * 实例在没有渲染器时的构造与销毁、标定常量与曝光是单源、项目底座在没有渲染器时可构造且世界 → ECEF
 * 标架与两盏灯的接线正确。出画面与真实 GPU 上的生命周期由探针页 park-editor/temp/atmos-module/
 * 另行取证。
 */

// 实例测试里「文件取不到」要能在 Node 里反复重演：数据文件地址换成 Node 的 fetch 会异步拒绝的 file 地址。
// 不换的话，?url 在 vitest 下是根相对地址，three 的 FileLoader 构造 Request 时同步抛错，并在它的在途请求表里
// 留下一条永不结算的记录，第二次加载同一个地址就永远不返回（浏览器里根相对地址合法，没有这个问题）。
vi.mock('../../src/runtime/atmosphereAssets', () => ({
  ATMOSPHERE_ASSET_URLS: {
    transmittance: 'file:///nowhere/transmittance.exr',
    scattering: 'file:///nowhere/scattering.exr',
    irradiance: 'file:///nowhere/irradiance.exr',
    higherOrderScattering: 'file:///nowhere/higher_order_scattering.exr',
  },
  CLOUD_SHAPE_ASSET_URLS: {
    shape: 'file:///nowhere/shape.bin',
    shapeDetail: 'file:///nowhere/shape_detail.bin',
  },
}));

// Node 22 没有全局的 ProgressEvent，而 three 的 FileLoader 流式读取响应时要构造它上报进度；不补一个最小的
// 替身，经 HTTP 的加载在 Node 里就永远不结算（浏览器里不存在这个问题，产品代码不受影响）。
if (typeof globalThis.ProgressEvent === 'undefined') {
  (globalThis as { ProgressEvent: unknown }).ProgressEvent = class ProgressEventShim {
    readonly type: string;
    readonly lengthComputable: boolean;
    readonly loaded: number;
    readonly total: number;
    constructor(type: string, init: { lengthComputable?: boolean; loaded?: number; total?: number } = {}) {
      this.type = type;
      this.lengthComputable = init.lengthComputable ?? false;
      this.loaded = init.loaded ?? 0;
      this.total = init.total ?? 0;
    }
  };
}

// ── 测试替身 ─────────────────────────────────────────────────────────────────

/** 本机实测的两个渲染器串（探针页 getSnapshot().rendererName，2026-11-27；硬件串与 perf 证据 JSON 相同）。 */
const HARDWARE_RENDERER =
  'ANGLE (NVIDIA, NVIDIA GeForce RTX 2080 Ti (0x00001E07) Direct3D11 vs_5_0 ps_5_0, D3D11)';
const SWIFTSHADER_RENDERER =
  'ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)';
const UNMASKED_RENDERER_WEBGL = 0x9246;

interface FakeRendererOptions {
  /** 渲染器是否支持浮点线性过滤（决定四张 EXR 用 FloatType 还是 HalfFloatType）。 */
  floatLinear: boolean;
  /** WEBGL_debug_renderer_info 给出的未掩码渲染器串。 */
  rendererName?: string;
  /** 为 true 时取不到 WEBGL_debug_renderer_info：应退回 gl.RENDERER 的串。 */
  withoutDebugInfo?: boolean;
}

/** 只带本模块构造路径会用到的几个成员的渲染器替身；浮点线性过滤的判据两条分支（WebGL 扩展／WebGPU 特性）都给答案。 */
function fakeRenderer(options: FakeRendererOptions): THREE.WebGLRenderer {
  const gl = {
    RENDERER: 0x1f01,
    getExtension: (name: string): unknown => {
      if (name === 'WEBGL_debug_renderer_info') {
        return options.withoutDebugInfo ? null : { UNMASKED_RENDERER_WEBGL: UNMASKED_RENDERER_WEBGL };
      }
      return name === 'OES_texture_float_linear' && options.floatLinear ? {} : null;
    },
    getContextAttributes: () => ({ alpha: true }),
    getParameter: (parameter: number): unknown =>
      (parameter === UNMASKED_RENDERER_WEBGL ? options.rendererName ?? HARDWARE_RENDERER : 'llvmpipe (LLVM 15.0.7, 256 bits)'),
  };
  return {
    toneMapping: THREE.ACESFilmicToneMapping,
    toneMappingExposure: 1,
    autoClear: true,
    outputColorSpace: THREE.SRGBColorSpace,
    backend: { hasFeature: (feature: string) => feature === 'float32-filterable' && options.floatLinear },
    getContext: () => gl,
    getSize: (target: THREE.Vector2) => target.set(640, 360),
    getDrawingBufferSize: (target: THREE.Vector2) => target.set(640, 360),
    setSize: () => {},
  } as unknown as THREE.WebGLRenderer;
}

type FakeBase = AtmosphereBase & { setAtmosphereTextures: Mock<AtmosphereBase['setAtmosphereTextures']> };

function fakeBase(): FakeBase {
  return {
    worldToECEF: new THREE.Matrix4().makeRotationY(0.5),
    sunDirectionECEF: new THREE.Vector3(0.2, 0.9, 0.3).normalize(),
    sun: new SunDirectionalLight(),
    skyProbe: new SkyLightProbe(),
    setAtmosphereTextures: vi.fn<AtmosphereBase['setAtmosphereTextures']>(),
  };
}

/** 一个可以由测试手动结算的 Promise。 */
function deferred<T>(): {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (error: unknown) => void;
} {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

/** 等宏任务队列走一轮（让已经结算的 Promise 的续体跑完）。 */
const flush = (): Promise<void> => new Promise((resolve) => {
  setTimeout(resolve, 0);
});

// ── 文件路径加载器用的本机 HTTP 服务 ─────────────────────────────────────────

/** 包目录：用 Node 的包解析拿到入口再上两级（不把依赖目录的层级写死，与两份 vite.config.ts 同一办法）。 */
const require = createRequire(import.meta.url);
const packageRoot = (name: string): string => dirname(dirname(require.resolve(name)));
const atmosphereAssets = join(packageRoot('@takram/three-atmosphere'), 'assets');
const cloudsAssets = join(packageRoot('@takram/three-clouds'), 'assets');
const ASSET_FILES: Readonly<Record<string, string>> = {
  'transmittance.exr': join(atmosphereAssets, 'transmittance.exr'),
  'scattering.exr': join(atmosphereAssets, 'scattering.exr'),
  'irradiance.exr': join(atmosphereAssets, 'irradiance.exr'),
  'higher_order_scattering.exr': join(atmosphereAssets, 'higher_order_scattering.exr'),
  'shape.bin': join(cloudsAssets, 'shape.bin'),
  'shape_detail.bin': join(cloudsAssets, 'shape_detail.bin'),
};
/** 请求这个路径的服务端永不回应：演练单个文件的超时。 */
const HANG_PATH = '/hang';
/** 服务端没有的文件：演练 404。 */
const MISSING_PATH = '/missing.bin';

let server: Server;
let baseUrl = '';

beforeAll(async () => {
  server = createServer((request, response) => {
    const path = request.url ?? '';
    if (path === HANG_PATH) return;
    const file = ASSET_FILES[path.slice(1)];
    // 每个响应后关连接：测试里 EXR 解码会短暂阻塞事件循环，复用长连接会撞上服务端的保活超时（read ECONNRESET）。
    if (file === undefined) {
      response.writeHead(404, { Connection: 'close' }).end();
      return;
    }
    response.writeHead(200, { 'Content-Type': 'application/octet-stream', Connection: 'close' });
    createReadStream(file).pipe(response);
  });
  await new Promise<void>((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });
  baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

afterAll(async () => {
  server.closeAllConnections();
  await new Promise<void>((resolve) => {
    server.close(() => resolve());
  });
});

const assetUrls = (overrides: Partial<AtmosphereTextureUrls> = {}): AtmosphereTextureUrls => ({
  transmittance: `${baseUrl}/transmittance.exr`,
  scattering: `${baseUrl}/scattering.exr`,
  irradiance: `${baseUrl}/irradiance.exr`,
  higherOrderScattering: `${baseUrl}/higher_order_scattering.exr`,
  shape: `${baseUrl}/shape.bin`,
  shapeDetail: `${baseUrl}/shape_detail.bin`,
  ...overrides,
});

// ── 形态规则 ─────────────────────────────────────────────────────────────────

describe('atmosphereProfile 形态规则', () => {
  const rows: Array<[AtmosphereProfileInput, AtmosphereProfile]> = [
    [{ renderMode: 'continuous', frozen: false, software: false }, 'production'],
    [{ renderMode: 'on-demand', frozen: false, software: false }, 'deterministic'],
    [{ renderMode: 'continuous', frozen: true, software: false }, 'deterministic'],
    [{ renderMode: 'continuous', frozen: false, software: true }, 'deterministic'],
    [{ renderMode: 'on-demand', frozen: true, software: false }, 'deterministic'],
    [{ renderMode: 'on-demand', frozen: false, software: true }, 'deterministic'],
    [{ renderMode: 'continuous', frozen: true, software: true }, 'deterministic'],
    [{ renderMode: 'on-demand', frozen: true, software: true }, 'deterministic'],
  ];

  it.each(rows)('chooseAtmosphereProfile(%j) → %s', (input, expected) => {
    expect(chooseAtmosphereProfile(input)).toBe(expected);
  });

  it('两种形态的档位表：生产＝high 档、缩放 1、时域开、预热 32 帧；确定性＝low 档、缩放 0.5、时域关、不预热', () => {
    expect(ATMOSPHERE_PROFILE_SETTINGS.production).toEqual({
      qualityPreset: 'high', resolutionScale: 1, temporal: true, warmUpFrames: 32,
    });
    expect(ATMOSPHERE_PROFILE_SETTINGS.deterministic).toEqual({
      qualityPreset: 'low', resolutionScale: 0.5, temporal: false, warmUpFrames: 0,
    });
  });

  it('两盏灯的标定倍率与形态表取自 atmosphereProfile.ts', () => {
    expect(SUN_INTENSITY).toBe(0.4);
    expect(SKY_PROBE_INTENSITY).toBe(6);
  });
});

// ── 软件渲染器判定 ───────────────────────────────────────────────────────────

describe('软件渲染器判定', () => {
  it('本机实测的 SwiftShader 串判为软件渲染，硬件串不判', () => {
    expect(isSoftwareRendererName(SWIFTSHADER_RENDERER)).toBe(true);
    expect(isSoftwareRendererName(HARDWARE_RENDERER)).toBe(false);
  });

  it('判据覆盖规则里的全部字样，不分大小写', () => {
    for (const name of [
      'SwiftShader', 'ANGLE (Software Adapter Microsoft Basic Render Driver)', 'llvmpipe (LLVM 15.0.7, 256 bits)',
      'Microsoft Basic Render Driver', 'softpipe', 'Mozilla/5.0 ... basic render driver',
    ]) {
      expect(isSoftwareRendererName(name), name).toBe(true);
      expect(isSoftwareRendererName(name.toUpperCase()), `${name} 大写`).toBe(true);
    }
    for (const name of ['WebKit WebGL', 'ANGLE (Intel, Intel(R) UHD Graphics 630 Direct3D11 vs_5_0 ps_5_0)', '']) {
      expect(isSoftwareRendererName(name), name).toBe(false);
    }
  });

  it('detectSoftwareRenderer 读未掩码的渲染器串', () => {
    const software = detectSoftwareRenderer(fakeRenderer({ floatLinear: false, rendererName: SWIFTSHADER_RENDERER }));
    expect(software).toEqual({ name: SWIFTSHADER_RENDERER, software: true });
    const hardware = detectSoftwareRenderer(fakeRenderer({ floatLinear: false, rendererName: HARDWARE_RENDERER }));
    expect(hardware).toEqual({ name: HARDWARE_RENDERER, software: false });
  });

  it('取不到 WEBGL_debug_renderer_info 时退回 gl.RENDERER 的串', () => {
    expect(detectSoftwareRenderer(fakeRenderer({ floatLinear: false, withoutDebugInfo: true })))
      .toEqual({ name: 'llvmpipe (LLVM 15.0.7, 256 bits)', software: true });
  });
});

// ── 页面级缓存（规矩一）与实例侧流程（规矩二） ───────────────────────────────

describe('memoizePageLevel 页面级缓存', () => {
  it('成功：并发的 load() 拿到同一个 Promise，只加载一次，之后一直用缓存', async () => {
    const gate = deferred<string>();
    let loads = 0;
    const cache = memoizePageLevel(() => {
      loads += 1;
      return gate.promise;
    });
    expect(cache.peek()).toEqual({ state: 'empty' });
    const first = cache.load();
    const second = cache.load();
    expect(second).toBe(first);
    expect(loads).toBe(1);
    expect(cache.peek()).toEqual({ state: 'loading' });
    gate.resolve('textures');
    await expect(first).resolves.toBe('textures');
    expect(cache.peek()).toEqual({ state: 'ready' });
    expect(cache.load()).toBe(first);
    expect(loads).toBe(1);
  });

  it('失败出缓存：reject 后状态是 failed，下一次 load() 重新加载并能成功', async () => {
    const first = deferred<string>();
    const second = deferred<string>();
    let loads = 0;
    const cache = memoizePageLevel(() => {
      loads += 1;
      return loads === 1 ? first.promise : second.promise;
    });
    const failed = cache.load();
    const rejected = expect(failed).rejects.toThrow('文件 404');
    first.reject(new Error('文件 404'));
    await rejected;
    expect(cache.peek()).toEqual({ state: 'failed' });
    // 失败不留在缓存里：下一次挂载重新发起加载。
    const retried = cache.load();
    expect(loads).toBe(2);
    expect(retried).not.toBe(failed);
    expect(cache.peek()).toEqual({ state: 'loading' });
    second.resolve('textures');
    await expect(retried).resolves.toBe('textures');
    expect(cache.peek()).toEqual({ state: 'ready' });
  });
});

describe('resolveInstanceTextures 实例侧流程', () => {
  function harness(): {
    deps: Parameters<typeof resolveInstanceTextures<number>>[0];
    files: ReturnType<typeof deferred<number>>;
    fallback: ReturnType<typeof deferred<number>>;
    calls: { fallback: number; release: number[]; onFallback: unknown[] };
    dispose: () => void;
  } {
    const files = deferred<number>();
    const fallback = deferred<number>();
    let disposed = false;
    const calls = { fallback: 0, release: [] as number[], onFallback: [] as unknown[] };
    return {
      files,
      fallback,
      calls,
      dispose: () => {
        disposed = true;
      },
      deps: {
        files: () => files.promise,
        fallback: () => {
          calls.fallback += 1;
          return fallback.promise;
        },
        isDisposed: () => disposed,
        release: (value) => {
          calls.release.push(value);
        },
        onFallback: (error) => {
          calls.onFallback.push(error);
        },
      },
    };
  }

  it('结局一（成功）：拿到文件纹理，不走兜底、不通知、不释放', async () => {
    const { deps, files, calls } = harness();
    const pending = resolveInstanceTextures(deps);
    files.resolve(7);
    await expect(pending).resolves.toEqual({ value: 7, source: 'files' });
    expect(calls).toEqual({ fallback: 0, release: [], onFallback: [] });
  });

  it('结局二（失败出缓存，实例还在）：通知原因后走兜底，拿到现算的结果', async () => {
    const { deps, files, fallback, calls } = harness();
    const error = new Error('文件 404');
    const pending = resolveInstanceTextures(deps);
    files.reject(error);
    await flush();
    expect(calls.onFallback).toEqual([error]);
    expect(calls.fallback).toBe(1);
    fallback.resolve(9);
    await expect(pending).resolves.toEqual({ value: 9, source: 'generated' });
    expect(calls.release).toEqual([]);
  });

  it('结局三（加载中被销毁）：文件失败时不替自己走兜底，返回 null，不释放文件纹理', async () => {
    const { deps, files, calls, dispose } = harness();
    const pending = resolveInstanceTextures(deps);
    dispose();
    files.reject(new Error('文件 404'));
    await expect(pending).resolves.toBeNull();
    expect(calls).toEqual({ fallback: 0, release: [], onFallback: [] });
  });

  it('结局三（加载中被销毁）：文件成功也不碰结果，返回 null，纹理留给页面级缓存', async () => {
    const { deps, files, calls, dispose } = harness();
    const pending = resolveInstanceTextures(deps);
    dispose();
    files.resolve(7);
    await expect(pending).resolves.toBeNull();
    expect(calls).toEqual({ fallback: 0, release: [], onFallback: [] });
  });

  it('结局四（兜底完成后才发现已销毁）：就地释放兜底纹理，返回 null', async () => {
    const { deps, files, fallback, calls, dispose } = harness();
    const pending = resolveInstanceTextures(deps);
    files.reject(new Error('文件 404'));
    await flush();
    expect(calls.fallback).toBe(1);
    dispose();
    fallback.resolve(9);
    await expect(pending).resolves.toBeNull();
    expect(calls.release).toEqual([9]);
  });

  it('兜底本身失败：以 reject 结束，交给调用方定结局', async () => {
    const { deps, files, fallback, calls } = harness();
    const pending = resolveInstanceTextures(deps);
    files.reject(new Error('文件 404'));
    await flush();
    fallback.reject(new Error('现算失败'));
    await expect(pending).rejects.toThrow('现算失败');
    expect(calls.release).toEqual([]);
  });
});

// ── 文件路径的加载器 ─────────────────────────────────────────────────────────

/** 一组数里的最大值（不用展开传参：噪声图有百万个元素）。 */
function maxOf(values: ArrayLike<number>): number {
  let max = -Infinity;
  for (let index = 0; index < values.length; index += 1) max = Math.max(max, values[index]!);
  return max;
}

function minOf(values: ArrayLike<number>): number {
  let min = Infinity;
  for (let index = 0; index < values.length; index += 1) min = Math.min(min, values[index]!);
  return min;
}

/**
 * 两个类数组第一处不相等的下标（长度不同按较短的那个算），完全相等返回 -1。大数组不用 toEqual 比：
 * 几百万个元素的深比较会把事件循环阻塞好几秒。
 */
function firstMismatch(left: ArrayLike<number>, right: ArrayLike<number>): number {
  if (left.length !== right.length) return Math.min(left.length, right.length);
  for (let index = 0; index < left.length; index += 1) {
    if (left[index] !== right[index]) return index;
  }
  return -1;
}

describe('loadAtmosphereTextures 文件路径的加载器', () => {
  // 四张查找表的尺寸与两个体数据的大小都取库自己的常量：加载器的参数与库 PrecomputedTexturesLoader.load、
  // R3F 的 useLoad3DTexture 逐项一致。散射纹理把 mu_s × nu 两个维度打包进宽度（32 × 8 = 256）。
  const SCATTERING_TEXELS = SCATTERING_TEXTURE_WIDTH * SCATTERING_TEXTURE_HEIGHT * SCATTERING_TEXTURE_DEPTH;
  const TRANSMITTANCE_TEXELS = TRANSMITTANCE_TEXTURE_WIDTH * TRANSMITTANCE_TEXTURE_HEIGHT;
  const IRRADIANCE_TEXELS = IRRADIANCE_TEXTURE_WIDTH * IRRADIANCE_TEXTURE_HEIGHT;

  it('半浮点：四张 EXR 是 HalfFloatType 的 CPU 数据纹理，两个云形状体数据是 8 位 RedFormat', async () => {
    const textures = await loadAtmosphereTextures(fakeRenderer({ floatLinear: false }), assetUrls(), 20_000);
    expect([textures.atmosphereSource, textures.shapeSource, textures.boundToRenderer]).toEqual(['files', 'files', false]);

    const transmittance = textures.transmittanceTexture as THREE.DataTexture;
    const irradiance = textures.irradianceTexture as THREE.DataTexture;
    const flat: Array<[THREE.DataTexture, number, number, number]> = [
      [transmittance, TRANSMITTANCE_TEXTURE_WIDTH, TRANSMITTANCE_TEXTURE_HEIGHT, TRANSMITTANCE_TEXELS],
      [irradiance, IRRADIANCE_TEXTURE_WIDTH, IRRADIANCE_TEXTURE_HEIGHT, IRRADIANCE_TEXELS],
    ];
    for (const [texture, width, height, texels] of flat) {
      expect(texture.isDataTexture).toBe(true);
      expect([texture.image.width, texture.image.height]).toEqual([width, height]);
      expect(texture.type).toBe(THREE.HalfFloatType);
      expect(texture.image.data).toBeInstanceOf(Uint16Array);
      expect(texture.image.data).toHaveLength(texels * 4);
      expect([texture.minFilter, texture.magFilter]).toEqual([THREE.LinearFilter, THREE.LinearFilter]);
    }
    // 解出来的值在 0–1：透过率靠近 1（短光程）不为零。
    const transmittanceValues = new Float16Array(transmittance.image.data!.buffer as ArrayBuffer);
    expect(maxOf(transmittanceValues)).toBeGreaterThan(0.5);
    expect(minOf(transmittanceValues)).toBeGreaterThanOrEqual(0);

    for (const texture of [textures.scatteringTexture, textures.higherOrderScatteringTexture]) {
      expect(texture.isData3DTexture).toBe(true);
      expect([texture.image.width, texture.image.height, texture.image.depth])
        .toEqual([SCATTERING_TEXTURE_WIDTH, SCATTERING_TEXTURE_HEIGHT, SCATTERING_TEXTURE_DEPTH]);
      expect(texture.type).toBe(THREE.HalfFloatType);
      expect(texture.image.data).toBeInstanceOf(Uint16Array);
      expect(texture.image.data).toHaveLength(SCATTERING_TEXELS * 4);
    }

    const shapes = [
      [textures.shapeTexture, CLOUD_SHAPE_TEXTURE_SIZE],
      [textures.shapeDetailTexture, CLOUD_SHAPE_DETAIL_TEXTURE_SIZE],
    ] as const;
    for (const [shape, size] of shapes) {
      const texture = shape as THREE.Data3DTexture;
      expect(texture.isData3DTexture).toBe(true);
      expect([texture.image.width, texture.image.height, texture.image.depth]).toEqual([size, size, size]);
      expect(texture.format).toBe(THREE.RedFormat);
      // 形状体数据保持 8 位，不跟着 EXR 换类型（库的 useLoad3DTexture 同此）。
      expect(texture.type).toBe(THREE.UnsignedByteType);
      const data = texture.image.data as Uint8Array;
      expect(data).toBeInstanceOf(Uint8Array);
      expect(data).toHaveLength(size * size * size);
      // 形状体数据非常数（实测 shape.bin 112–253、shape_detail.bin 81–251）。
      expect(minOf(data)).toBeLessThan(maxOf(data));
      expect([texture.wrapS, texture.wrapT, texture.wrapR])
        .toEqual([THREE.RepeatWrapping, THREE.RepeatWrapping, THREE.RepeatWrapping]);
      expect([texture.minFilter, texture.magFilter, texture.colorSpace])
        .toEqual([THREE.LinearFilter, THREE.LinearFilter, THREE.NoColorSpace]);
    }
  }, 30_000);

  it('浮点线性过滤：四张 EXR 转成 FloatType 的 Float32Array，与半浮点路径的数据逐位一致，形状体数据不受影响', async () => {
    const float = await loadAtmosphereTextures(fakeRenderer({ floatLinear: true }), assetUrls(), 20_000);
    const half = await loadAtmosphereTextures(fakeRenderer({ floatLinear: false }), assetUrls(), 20_000);
    const texels = [TRANSMITTANCE_TEXELS, SCATTERING_TEXELS, IRRADIANCE_TEXELS, SCATTERING_TEXELS];
    type ExrTexture = THREE.DataTexture | THREE.Data3DTexture;
    const exr = [
      float.transmittanceTexture, float.scatteringTexture, float.irradianceTexture, float.higherOrderScatteringTexture,
    ] as ExrTexture[];
    const reference = [
      half.transmittanceTexture, half.scatteringTexture, half.irradianceTexture, half.higherOrderScatteringTexture,
    ] as ExrTexture[];
    for (const [index, texture] of exr.entries()) {
      expect(texture.type).toBe(THREE.FloatType);
      const data = texture.image.data as Float32Array;
      expect(data).toBeInstanceOf(Float32Array);
      expect(data).toHaveLength(texels[index]! * 4);
      // 按 32 位视图比，不经 Float16Array 逐元素取值（那会把主线程阻塞数秒）。两张小的 2D 查找表直接拿库的
      // 换算当参照；两张各四百多万个元素的 3D 查找表用模块的换算（它与库的做法在全部位型上逐位相同，见下一条）。
      const halves = reference[index]!.image.data as Uint16Array;
      const expected = index === 0 || index === 2
        ? new Uint32Array(new Float32Array(new Float16Array(halves.buffer, halves.byteOffset, halves.length)).buffer)
        : new Uint32Array(halfFloatToFloat32(halves).buffer);
      expect(firstMismatch(new Uint32Array(data.buffer, data.byteOffset, data.length), expected)).toBe(-1);
    }
    expect((float.shapeTexture as THREE.Data3DTexture).type).toBe(THREE.UnsignedByteType);
    expect((float.shapeDetailTexture as THREE.Data3DTexture).type).toBe(THREE.UnsignedByteType);
  }, 30_000);

  it('半浮点换算与库的做法在全部 65536 个位型上逐位相同', () => {
    const all = new Uint16Array(65536);
    for (let bits = 0; bits < 65536; bits += 1) all[bits] = bits;
    const viaLibrary = new Uint32Array(new Float32Array(new Float16Array(all.buffer)).buffer);
    expect(firstMismatch(new Uint32Array(halfFloatToFloat32(all).buffer), viaLibrary)).toBe(-1);
    // 非零偏移的视图按元素个数换算：1、-2、0、10 里取后三个。
    const padded = new Uint16Array([0x3c00, 0xc000, 0x0000, 0x4900]);
    expect(Array.from(halfFloatToFloat32(padded.subarray(1, 4)))).toEqual([-2, 0, 10]);
  });

  it('单个文件超时按失败处理：到时整体 reject，原因带文件名与超时值', async () => {
    const started = Date.now();
    await expect(loadAtmosphereTextures(
      fakeRenderer({ floatLinear: false }),
      assetUrls({ scattering: `${baseUrl}${HANG_PATH}` }),
      400,
    )).rejects.toThrow('scattering.exr 在 400 ms 内没有加载完');
    expect(Date.now() - started).toBeGreaterThanOrEqual(400);
    // 加载器不留任何状态：同样的地址再加载一次照常成功。
    await expect(loadAtmosphereTextures(fakeRenderer({ floatLinear: false }), assetUrls(), 20_000)).resolves.toBeDefined();
  }, 30_000);

  it('单个文件 404：整体 reject，原因带文件名与状态码', async () => {
    await expect(loadAtmosphereTextures(
      fakeRenderer({ floatLinear: false }),
      assetUrls({ shape: `${baseUrl}${MISSING_PATH}` }),
      20_000,
    )).rejects.toThrow(/^shape\.bin: .*404/);
  }, 30_000);
});

// ── 噪声图与远场收敛效果 ─────────────────────────────────────────────────────

describe('createStbnReplacement 噪声图', () => {
  it('128³、RedFormat、8 位、最近邻、三向重复', () => {
    const frozen = createStbnReplacement(1);
    const temporal = createStbnReplacement(64);
    for (const [texture, depth] of [[frozen, 1], [temporal, 64]] as const) {
      expect(texture.isData3DTexture).toBe(true);
      expect([texture.image.width, texture.image.height, texture.image.depth]).toEqual([128, 128, depth]);
      expect(texture.format).toBe(THREE.RedFormat);
      expect(texture.type).toBe(THREE.UnsignedByteType);
      expect(texture.image.data).toBeInstanceOf(Uint8Array);
      expect(texture.image.data).toHaveLength(128 * 128 * depth);
      expect([texture.minFilter, texture.magFilter]).toEqual([THREE.NearestFilter, THREE.NearestFilter]);
      expect([texture.wrapS, texture.wrapT, texture.wrapR]).toEqual([THREE.RepeatWrapping, THREE.RepeatWrapping, THREE.RepeatWrapping]);
      expect(texture.unpackAlignment).toBe(1);
      // needsUpdate 只有 setter：置位后版本号前进。
      expect(texture.version).toBeGreaterThan(0);
    }
    const data = temporal.image.data as Uint8Array;
    expect(minOf(data)).toBe(0);
    expect(maxOf(data)).toBe(255);
    // 固定种子：同深度重建逐位相同；首片与 1 片的那张逐位相同（第 z 片＝掩码＋黄金比序列的第 z 项）。
    expect(firstMismatch(createStbnReplacement(64).image.data as Uint8Array, data)).toBe(-1);
    expect(firstMismatch(data.subarray(0, 128 * 128), frozen.image.data as Uint8Array)).toBe(-1);
  });

  it('掩码本身是蓝噪声：8×8 块均值的方差不到白噪声的六分之一，相邻像素差大于白噪声', () => {
    // 第 0 片就是掩码；其余各片是掩码逐像素加一个偏移（对 1 取模），空间统计与它相同。
    const data = createStbnReplacement(1).image.data as Uint8Array;
    const means: number[] = [];
    for (let by = 0; by < 16; by += 1) {
      for (let bx = 0; bx < 16; bx += 1) {
        let sum = 0;
        for (let y = 0; y < 8; y += 1) {
          for (let x = 0; x < 8; x += 1) sum += data[(by * 8 + y) * 128 + bx * 8 + x]!;
        }
        means.push(sum / 64);
      }
    }
    const mean = means.reduce((a, b) => a + b, 0) / means.length;
    const variance = means.reduce((a, b) => a + (b - mean) * (b - mean), 0) / means.length;
    // 白噪声的块均值方差是 (255² / 12) / 64 ≈ 85（以 0–255 计）；实测是它的 0.054 倍。
    expect(variance / 85).toBeLessThan(1 / 6);
    // 白噪声的相邻像素差是 255 / 3 = 85；实测 104。
    let difference = 0;
    for (let y = 0; y < 128; y += 1) {
      for (let x = 0; x < 128; x += 1) {
        difference += Math.abs(data[y * 128 + x]! - data[y * 128 + ((x + 1) % 128)]!);
        difference += Math.abs(data[y * 128 + x]! - data[((y + 1) % 128) * 128 + x]!);
      }
    }
    expect(difference / (2 * 128 * 128)).toBeGreaterThan(95);
  });

  it('每一片取值都均匀（0–255 各出现 64 次），局部环形均匀度在每一片上相同且好于白噪声', () => {
    const temporal = createStbnReplacement(64).image.data as Uint8Array;
    const pixels = 128 * 128;
    for (const slice of [0, 1, 31, 63]) {
      const data = temporal.subarray(slice * pixels, (slice + 1) * pixels);
      const histogram = new Array<number>(256).fill(0);
      for (const value of data) histogram[value]! += 1;
      expect(Math.min(...histogram)).toBe(64);
      expect(Math.max(...histogram)).toBe(64);
      // 把取值看成圆周上的角度，每 8×8 块的合成矢量长度平方取平均：白噪声期望 1 / 64 ≈ 0.0156，实测 0.012。
      let resultant = 0;
      for (let by = 0; by < 16; by += 1) {
        for (let bx = 0; bx < 16; bx += 1) {
          let real = 0;
          let imaginary = 0;
          for (let y = 0; y < 8; y += 1) {
            for (let x = 0; x < 8; x += 1) {
              const angle = (data[(by * 8 + y) * 128 + bx * 8 + x]! / 256) * 2 * Math.PI;
              real += Math.cos(angle);
              imaginary += Math.sin(angle);
            }
          }
          resultant += (real * real + imaginary * imaginary) / (64 * 64);
        }
      }
      expect(resultant / 256).toBeLessThan(0.014);
    }
  });

  it('同一个像素逐片是分布均匀的一列：64 片互不相同，排序后相邻之差（含首尾绕回）不超过 8', () => {
    const temporal = createStbnReplacement(64).image.data as Uint8Array;
    const pixels = 128 * 128;
    for (const pixel of [0, 1, 127, 128, 4096, pixels - 1]) {
      const column = Array.from({ length: 64 }, (_, slice) => temporal[slice * pixels + pixel]!);
      expect(new Set(column).size).toBe(64);
      // 黄金比序列的 64 项是等分布的一组：跨度 1/32（＝8 级）上下。
      const sorted = [...column].sort((a, b) => a - b);
      for (let index = 1; index < sorted.length; index += 1) expect(sorted[index]! - sorted[index - 1]!).toBeLessThanOrEqual(8);
      expect(sorted[0]! + 256 - sorted[63]!).toBeLessThanOrEqual(8);
    }
  });

  it('createStbnSlices：count 张深度 1 的图，第 k 张与整卷的第 k 片逐位相同', () => {
    const slices = createStbnSlices(DETERMINISTIC_CLOUD_SAMPLES);
    expect(slices).toHaveLength(DETERMINISTIC_CLOUD_SAMPLES);
    const temporal = createStbnReplacement(DETERMINISTIC_CLOUD_SAMPLES).image.data as Uint8Array;
    const pixels = 128 * 128;
    slices.forEach((slice, index) => {
      expect([slice.image.width, slice.image.height, slice.image.depth]).toEqual([128, 128, 1]);
      expect([slice.format, slice.type, slice.minFilter, slice.magFilter])
        .toEqual([THREE.RedFormat, THREE.UnsignedByteType, THREE.NearestFilter, THREE.NearestFilter]);
      expect(firstMismatch(slice.image.data as Uint8Array, temporal.subarray(index * pixels, (index + 1) * pixels))).toBe(-1);
    });
    // 逐样本换片要各有各的抖动：任意两张都不相同。
    expect(firstMismatch(slices[0]!.image.data as Uint8Array, slices[1]!.image.data as Uint8Array)).toBeGreaterThanOrEqual(0);
  });
});

describe('FarFadeEffect 远场收敛', () => {
  it('带深度属性、直接输出、三个相机 uniform 由 setCamera 每帧更新', () => {
    const skyCube = new THREE.CubeTexture();
    const effect = new FarFadeEffect({ skyCube, range: FAR_FADE_RANGE });
    expect(effect.getAttributes()).toBe(EffectAttribute.DEPTH);
    expect(effect.blendMode.blendFunction).toBe(BlendFunction.SRC);
    expect(effect.uniforms.get('skyCube')?.value).toBe(skyCube);
    expect(effect.uniforms.get('fadeRange')?.value.toArray()).toEqual([9000, 19000]);
    // 中距离的空气透视补强与天空的饱和度：缺省取模块常量，显式给了就用给的。
    expect(effect.uniforms.get('hazeDistance')?.value).toBe(HAZE_DISTANCE);
    expect(effect.uniforms.get('hazeStrength')?.value).toBe(HAZE_STRENGTH);
    expect(effect.uniforms.get('skySaturation')?.value).toBe(SKY_SATURATION);
    const custom = new FarFadeEffect({ skyCube, range: FAR_FADE_RANGE, hazeDistance: 1234, hazeStrength: 0.25 });
    expect(custom.uniforms.get('hazeDistance')?.value).toBe(1234);
    expect(custom.uniforms.get('hazeStrength')?.value).toBe(0.25);
    expect(custom.uniforms.get('skySaturation')?.value).toBe(SKY_SATURATION);
    // depthBuffer / cameraNear / cameraFar 与 readDepth 由 postprocessing 统一提供：重复声明会让 program 无效。
    const shader = effect.getFragmentShader();
    expect(shader).toContain('void mainImage(');
    expect(shader).not.toMatch(/uniform\s+\w+\s+(?:depthBuffer|cameraNear|cameraFar)\s*;/);
    expect(shader).not.toMatch(/float\s+(?:readDepth|getViewZ)\s*\(/);
  });

  it('setCamera 抄下相机的逆投影矩阵、相机到世界的矩阵与世界位置', () => {
    const effect = new FarFadeEffect({ skyCube: new THREE.CubeTexture(), range: FAR_FADE_RANGE });
    const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 2_000_000);
    camera.position.set(10, 20, 30);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    effect.setCamera(camera);
    const uniform = (name: string): unknown => effect.uniforms.get(name)?.value;
    expect((uniform('inverseProjectionMatrix') as THREE.Matrix4).equals(camera.projectionMatrixInverse)).toBe(true);
    expect((uniform('inverseViewMatrix') as THREE.Matrix4).equals(camera.matrixWorld)).toBe(true);
    expect((uniform('cameraPosition') as THREE.Vector3).toArray()).toEqual([10, 20, 30]);
  });

  it('jitterProjection 把投影矩阵偏到子像素位置、逆矩阵跟着变，还原后两个矩阵逐位回到原样', () => {
    const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 2_000_000);
    const projection = camera.projectionMatrix.clone();
    const inverse = camera.projectionMatrixInverse.clone();
    // 偏移以 100×50 的缓冲的像素为单位：NDC 的偏移是偏移量 × 2 / 边长。
    const restore = jitterProjection(camera, [0.25, -0.25], 100, 50);
    expect(camera.projectionMatrix.elements[8]! - projection.elements[8]!).toBeCloseTo(0.005, 12);
    expect(camera.projectionMatrix.elements[9]! - projection.elements[9]!).toBeCloseTo(-0.01, 12);
    expect(camera.projectionMatrixInverse.equals(inverse)).toBe(false);
    expect(camera.projectionMatrixInverse.equals(camera.projectionMatrix.clone().invert())).toBe(true);
    restore();
    expect(camera.projectionMatrix.equals(projection)).toBe(true);
    expect(camera.projectionMatrixInverse.equals(inverse)).toBe(true);
    const centered = jitterProjection(camera, [0, 0], 100, 50);
    expect(camera.projectionMatrix.equals(projection)).toBe(true);
    centered();
    expect(camera.projectionMatrix.equals(projection)).toBe(true);
  });
});

// ── 实例：没有渲染器时的构造、销毁与错误结局 ─────────────────────────────────

function createScene(): { scene: THREE.Scene; camera: THREE.PerspectiveCamera } {
  return {
    scene: new THREE.Scene(),
    camera: new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 2_000_000),
  };
}

describe('createProjectAtmosphere 实例（无渲染器）', () => {
  it('创建后未就绪：天空板不画、渲染器侧的色调映射与曝光已设、底座与形态表被抄到各处', () => {
    const renderer = fakeRenderer({ floatLinear: false, rendererName: HARDWARE_RENDERER });
    const { scene, camera } = createScene();
    const base = fakeBase();
    const atmosphere = createProjectAtmosphere({
      renderer, scene, camera, base, profile: 'deterministic', renderMode: 'on-demand',
    });
    try {
      // 曝光是单源：渲染器侧取的是 projectColor.ts 的常量，模块自己不带曝光值。
      expect(renderer.toneMapping).toBe(THREE.NoToneMapping);
      expect(renderer.toneMappingExposure).toBe(PROJECT_TONE_MAPPING_EXPOSURE);
      const sky = scene.getObjectByName('atmosphere-sky');
      expect(sky).toBeDefined();
      expect(sky?.visible).toBe(false);
      expect(atmosphere.render(1 / 60)).toBe(false);
      expect(atmosphere.takePendingFrame()).toBe(false);
      expect(atmosphere.getSnapshot()).toEqual({
        state: 'loading', failure: null, profile: 'deterministic', qualityPreset: 'low', resolutionScale: 0.5,
        multisampling: COMPOSER_MULTISAMPLING, atmosphereSource: null, shapeSource: null,
        rendererName: HARDWARE_RENDERER, software: false, frames: 0, renderMode: 'on-demand',
      });
      for (const light of [base.sun, base.skyProbe]) {
        expect(light.worldToECEFMatrix.equals(base.worldToECEF)).toBe(true);
        expect(light.sunDirection.equals(base.sunDirectionECEF)).toBe(true);
      }
      expect(base.setAtmosphereTextures).not.toHaveBeenCalled();
      // 未就绪时这些调用都不抛错：尺寸、同步环境、切形态。
      atmosphere.setSize(320, 200);
      atmosphere.syncEnvironment();
      atmosphere.setProfile('production');
      expect(atmosphere.getSnapshot()).toMatchObject({
        profile: 'production', qualityPreset: 'high', resolutionScale: 1, state: 'loading',
      });
    } finally {
      atmosphere.dispose();
    }
    expect(scene.getObjectByName('atmosphere-sky')).toBeUndefined();
    expect(base.setAtmosphereTextures).not.toHaveBeenCalled();
  });

  it('合成器里场景通道与合成效果之间有一个不换缓冲的 CloudsSamples 通道：确定性形态启用，切到生产形态停用', () => {
    const added = vi.spyOn(EffectComposer.prototype, 'addPass');
    const renderer = fakeRenderer({ floatLinear: false });
    const { scene, camera } = createScene();
    const base = fakeBase();
    const atmosphere = createProjectAtmosphere({
      renderer, scene, camera, base, profile: 'deterministic', renderMode: 'on-demand',
    });
    try {
      const composer = added.mock.contexts[0] as EffectComposer;
      const names = composer.passes.map((pass) => pass.name);
      expect(names).toEqual(['RenderPass', 'CloudsSamples', 'EffectPass']);
      const samples = composer.passes[1]!;
      expect(samples.needsSwap).toBe(false);
      expect(samples.enabled).toBe(true);
      atmosphere.setProfile('production');
      expect(samples.enabled).toBe(false);
      atmosphere.setProfile('deterministic');
      expect(samples.enabled).toBe(true);
    } finally {
      atmosphere.dispose();
      added.mockRestore();
    }
  });

  it('syncEnvironment 把底座的新太阳方向同步到两盏灯', () => {
    const renderer = fakeRenderer({ floatLinear: false });
    const { scene, camera } = createScene();
    const base = fakeBase();
    const atmosphere = createProjectAtmosphere({
      renderer, scene, camera, base, profile: 'deterministic', renderMode: 'continuous',
    });
    try {
      base.worldToECEF.identity();
      base.sunDirectionECEF.set(0, 1, 0);
      atmosphere.syncEnvironment();
      for (const light of [base.sun, base.skyProbe]) {
        expect(light.worldToECEFMatrix.equals(new THREE.Matrix4())).toBe(true);
        expect(light.sunDirection.toArray()).toEqual([0, 1, 0]);
      }
      // 太阳灯按新方向重新定位（距离取灯自己的 distance）。
      expect(base.sun.position.toArray().map((value) => Number(value.toFixed(6)))).toEqual([0, base.sun.distance, 0]);
    } finally {
      atmosphere.dispose();
    }
  });

  it('加载中被销毁：ready 以 loading 结束，状态仍是 loading；dispose 幂等，之后的方法都不抛错', async () => {
    const renderer = fakeRenderer({ floatLinear: false });
    const { scene, camera } = createScene();
    const atmosphere = createProjectAtmosphere({
      renderer, scene, camera, base: fakeBase(), profile: 'deterministic', renderMode: 'on-demand',
    });
    atmosphere.dispose();
    await expect(atmosphere.ready).resolves.toBe('loading');
    // 文件加载的结局在销毁之后才到：实例不再动。
    await flush();
    expect(atmosphere.getSnapshot()).toMatchObject({ state: 'loading', frames: 0, failure: null });
    expect(() => {
      atmosphere.dispose();
      atmosphere.setSize(320, 200);
      atmosphere.syncEnvironment();
      atmosphere.setProfile('production');
    }).not.toThrow();
    expect(atmosphere.render(1 / 60)).toBe(false);
    expect(atmosphere.takePendingFrame()).toBe(false);
    expect(atmosphere.getSnapshot().profile).toBe('deterministic');
  });

  it('文件取不到且本机现算也失败 → error 结局：ready 以 error 结束，failure 带两段原因，没有出过帧', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const renderer = fakeRenderer({ floatLinear: false, rendererName: SWIFTSHADER_RENDERER });
    const { scene, camera } = createScene();
    const base = fakeBase();
    const atmosphere = createProjectAtmosphere({
      renderer, scene, camera, base, profile: 'deterministic', renderMode: 'continuous',
    });
    try {
      await expect(atmosphere.ready).resolves.toBe('error');
      const snapshot = atmosphere.getSnapshot();
      expect(snapshot).toMatchObject({
        state: 'error', frames: 0, atmosphereSource: null, shapeSource: null, software: true, renderMode: 'continuous',
      });
      expect(snapshot.failure).toMatch(/^大气查找表不可用：文件加载失败（.+）；本机现算也失败：.+/);
      // 只有一条说明原因的 warn（改为本机现算）；没有把残缺场景画出来。
      expect(warn).toHaveBeenCalledTimes(1);
      expect(String(warn.mock.calls[0]?.[0])).toMatch(/^\[大气\] 查找表文件不可用，改为在本机现算：/);
      expect(base.setAtmosphereTextures).not.toHaveBeenCalled();
      expect(scene.getObjectByName('atmosphere-sky')?.visible).toBe(false);
      expect(atmosphere.render(1 / 60)).toBe(false);
    } finally {
      atmosphere.dispose();
      warn.mockRestore();
    }
  });
});

// ── 项目底座：大气模块向它要的五个成员 ───────────────────────────────────────

describe('projectBase 底座（无渲染器）', () => {
  const baseSettings = (
    environment: Partial<ProjectBaseSettings['environment']> = {},
  ): ProjectBaseSettings => ({
    site: { width: 120, depth: 90 },
    environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42, ...environment },
    ground: { preset: 'maintained-lawn', seed: 1001 },
  });
  /** 世界坐标里指向太阳的单位方向（底座的约定：方位角 / 仰角按度给）。 */
  const worldSunDirection = (azimuth: number, elevation: number): THREE.Vector3 =>
    new THREE.Vector3().setFromSphericalCoords(
      1, THREE.MathUtils.degToRad(90 - elevation), THREE.MathUtils.degToRad(azimuth),
    );
  /** 1×1 的浮点数据纹理（库在 CPU 上读 image.data）。 */
  const pixelTexture = (r: number, g: number, b: number): THREE.DataTexture => {
    const texture = new THREE.DataTexture(
      new Float32Array([r, g, b, 1]), 1, 1, THREE.RGBAFormat, THREE.FloatType,
    );
    texture.needsUpdate = true;
    return texture;
  };

  it('在 Node 里可构造：旧天空与半球灯已退场，场景里只有库的太阳灯与天空光探针', () => {
    const base = createProjectBase(baseSettings());
    expect(base.sun).toBeInstanceOf(SunDirectionalLight);
    expect(base.sun.castShadow).toBe(true);
    expect(base.sun.shadow.mapSize.toArray()).toEqual([2048, 2048]);
    expect([base.sun.shadow.camera.near, base.sun.shadow.camera.far]).toEqual([1, 260]);
    expect(base.sun.distance).toBe(90);
    expect(base.sun.intensity).toBe(SUN_INTENSITY);
    expect(base.skyProbe).toBeInstanceOf(SkyLightProbe);
    expect(base.skyProbe.intensity).toBe(SKY_PROBE_INTENSITY);
    const lights: THREE.Light[] = [];
    base.group.traverse((object) => {
      if ((object as THREE.Light).isLight) lights.push(object as THREE.Light);
    });
    expect(lights).toHaveLength(2);
    expect(lights).toEqual(expect.arrayContaining([base.sun, base.skyProbe]));
    expect(base.group.getObjectByName('project-sky')).toBeUndefined();
    for (const light of [base.sun, base.skyProbe]) {
      expect(light.worldToECEFMatrix.equals(base.worldToECEF)).toBe(true);
    }
    expect(typeof base.setAtmosphereTextures).toBe('function');
    expect(() => base.dispose()).not.toThrow();
  });

  it('worldToECEF 三轴单位正交：+X 北、+Y 椭球法线、+Z 东，原点在 120°E / 31°N 的椭球面上', () => {
    const { worldToECEF } = createProjectBase(baseSettings());
    const axis = (index: number): THREE.Vector3 => new THREE.Vector3().setFromMatrixColumn(worldToECEF, index);
    const north = axis(0);
    const up = axis(1);
    const east = axis(2);
    for (const direction of [north, up, east]) expect(direction.length()).toBeCloseTo(1, 12);
    expect(north.dot(up)).toBeCloseTo(0, 12);
    expect(up.dot(east)).toBeCloseTo(0, 12);
    expect(east.dot(north)).toBeCloseTo(0, 12);
    // 右手系：北 × 上 = 东。
    expect(new THREE.Vector3().crossVectors(north, up).distanceTo(east)).toBeLessThan(1e-9);

    // 不经库、按标准公式独立算一遍：旋转椭球上一点的测地线法线与东、北方向只由经纬度决定。
    const longitude = THREE.MathUtils.degToRad(WORLD_ORIGIN_GEODETIC.longitude);
    const latitude = THREE.MathUtils.degToRad(WORLD_ORIGIN_GEODETIC.latitude);
    const expectedUp = new THREE.Vector3(
      Math.cos(latitude) * Math.cos(longitude), Math.cos(latitude) * Math.sin(longitude), Math.sin(latitude),
    );
    const expectedEast = new THREE.Vector3(-Math.sin(longitude), Math.cos(longitude), 0);
    const expectedNorth = new THREE.Vector3().crossVectors(expectedUp, expectedEast);
    expect(north.distanceTo(expectedNorth)).toBeLessThan(1e-9);
    expect(up.distanceTo(expectedUp)).toBeLessThan(1e-9);
    expect(east.distanceTo(expectedEast)).toBeLessThan(1e-9);

    // 原点：WGS84 椭球面上高 0 m 的点（卯酉圈曲率半径 N = a / √(1 − e² sin²φ)）。
    const [equatorial, , polar] = Ellipsoid.WGS84.radii.toArray();
    const eccentricitySquared = 1 - (polar * polar) / (equatorial * equatorial);
    const primeVertical = equatorial / Math.sqrt(1 - eccentricitySquared * Math.sin(latitude) ** 2);
    const expectedOrigin = new THREE.Vector3(
      primeVertical * Math.cos(latitude) * Math.cos(longitude),
      primeVertical * Math.cos(latitude) * Math.sin(longitude),
      primeVertical * (1 - eccentricitySquared) * Math.sin(latitude),
    );
    const origin = new THREE.Vector3().setFromMatrixPosition(worldToECEF);
    expect(origin.distanceTo(expectedOrigin)).toBeLessThan(1e-6);
    expect(origin.length()).toBeGreaterThan(polar);
    expect(origin.length()).toBeLessThan(equatorial);
  });

  it('update 按太阳方位角 / 仰角改写 ECEF 太阳方向并定位太阳灯；setAtmosphereTextures 交表后两盏灯按表取色', () => {
    const base = createProjectBase(baseSettings());
    const expectSun = (azimuth: number, elevation: number): void => {
      const world = worldSunDirection(azimuth, elevation);
      expect(base.sunDirectionECEF.length()).toBeCloseTo(1, 12);
      expect(base.sunDirectionECEF.distanceTo(world.clone().transformDirection(base.worldToECEF))).toBeLessThan(1e-9);
      expect(base.sun.sunDirection.equals(base.sunDirectionECEF)).toBe(true);
      expect(base.skyProbe.sunDirection.equals(base.sunDirectionECEF)).toBe(true);
      // 太阳灯停在目标（原点）上方 90 m；阴影范围按场地尺寸定（沿用：半宽 = 最大边长 × 0.62 + 12）。
      expect(base.sun.target.position.toArray()).toEqual([0, 0, 0]);
      expect(base.sun.position.distanceTo(world.multiplyScalar(90))).toBeLessThan(1e-9);
      expect(base.sun.shadow.camera.left).toBeCloseTo(-86.4, 10);
      expect(base.sun.shadow.camera.right).toBeCloseTo(86.4, 10);
      expect(base.sun.shadow.camera.top).toBeCloseTo(86.4, 10);
      expect(base.sun.shadow.camera.bottom).toBeCloseTo(-86.4, 10);
    };
    expectSun(135, 42);
    // e2e project-base 的同一组取值：方向与灯位跟着变。
    base.update(baseSettings({ sunAzimuth: 120, sunElevation: 35 }));
    expectSun(120, 35);
    // 太阳在正上方：ECEF 方向就是标架的 +Y（椭球法线）。
    base.update(baseSettings({ sunAzimuth: 0, sunElevation: 90 }));
    expectSun(0, 90);
    expect(base.sunDirectionECEF.distanceTo(new THREE.Vector3().setFromMatrixColumn(base.worldToECEF, 1)))
      .toBeLessThan(1e-9);

    // 两张表取不同的像素：接反了就对不上。太阳灯颜色 = 透射 × 太阳辐照度 × 换算系数（库的算法）。
    const transmittance = pixelTexture(1, 0.5, 0.25);
    const irradiance = pixelTexture(0.2, 0.4, 0.8);
    base.setAtmosphereTextures({ transmittanceTexture: transmittance, irradianceTexture: irradiance });
    expect(base.sun.transmittanceTexture).toBe(transmittance);
    expect(base.skyProbe.irradianceTexture).toBe(irradiance);
    const parameters = AtmosphereParameters.DEFAULT;
    const expectedSun = new THREE.Vector3(1, 0.5, 0.25)
      .multiply(parameters.solarIrradiance)
      .multiply(parameters.sunRadianceToRelativeLuminance);
    expect(base.sun.color.r).toBeCloseTo(expectedSun.x, 5);
    expect(base.sun.color.g).toBeCloseTo(expectedSun.y, 5);
    expect(base.sun.color.b).toBeCloseTo(expectedSun.z, 5);
    // 探针：常数项 = 辐照 × 换算系数 ÷ √π（只取决于辐照表，接不上就仍是 0）。三个线性项还取决于库
    // 算的探针法线，不属于底座的接线，这里不断言。
    const expectedConstant = new THREE.Vector3(0.2, 0.4, 0.8)
      .multiply(parameters.skyRadianceToRelativeLuminance)
      .divideScalar(Math.sqrt(Math.PI));
    const [constant] = base.skyProbe.sh.coefficients;
    for (const key of ['x', 'y', 'z'] as const) {
      expect(constant[key]).toBeCloseTo(expectedConstant[key], 5);
    }
    // 表到位后再改太阳方向：两盏灯按新方向重算，不丢表。
    base.update(baseSettings({ sunAzimuth: 135, sunElevation: 42 }));
    expect(base.sun.color.r).toBeCloseTo(expectedSun.x, 5);
    expect(constant.x).toBeCloseTo(expectedConstant.x, 5);
    base.dispose();
  });

  it('真实底座直接满足大气实例要的成员：创建、同步环境、销毁全程不抛错', () => {
    const renderer = fakeRenderer({ floatLinear: false });
    const { scene, camera } = createScene();
    const base = createProjectBase(baseSettings());
    scene.add(base.group);
    // 实参类型就是 createProjectBase 的返回值：ProjectBase 对 AtmosphereBase 的结构兼容由类型检查核对。
    const atmosphere = createProjectAtmosphere({
      renderer, scene, camera, base, profile: 'deterministic', renderMode: 'on-demand',
    });
    try {
      expect(atmosphere.getSnapshot().state).toBe('loading');
      base.update(baseSettings({ sunAzimuth: 120, sunElevation: 35 }));
      atmosphere.syncEnvironment();
      expect(base.sun.position.distanceTo(worldSunDirection(120, 35).multiplyScalar(90))).toBeLessThan(1e-9);
      for (const light of [base.sun, base.skyProbe]) {
        expect(light.worldToECEFMatrix.equals(base.worldToECEF)).toBe(true);
        expect(light.sunDirection.equals(base.sunDirectionECEF)).toBe(true);
      }
    } finally {
      atmosphere.dispose();
      scene.remove(base.group);
      base.dispose();
    }
  });
});

// ── 常量 ─────────────────────────────────────────────────────────────────────

describe('projectAtmosphere 常量', () => {
  it('标定常量与曝光是单源', () => {
    expect(PROJECT_ATMOSPHERE_LOOK).toEqual({
      coverage: 0.33, cloudScale: 2, weatherOffset: [0.1, 0.05], skyLightScale: 2.5, powderScale: 0,
      groundAlbedo: '#5f7444', cloudShadowMaxFar: 20000,
    });
    expect(FAR_FADE_RANGE).toEqual([9000, 19000]);
    expect(HAZE_DISTANCE).toBe(2500);
    expect(HAZE_STRENGTH).toBe(0.4);
    expect(SKY_SATURATION).toBe(1.5);
    expect(DETERMINISTIC_CLOUD_SAMPLES).toBe(5);
    expect(FAR_FADE_CUBE_SIZE).toBe(256);
    expect(COMPOSER_MULTISAMPLING).toBe(4);
    expect(ATMOSPHERE_LOAD_TIMEOUT_MS).toBe(20000);
    expect(ATMOSPHERE_TONE_MAPPING).toBe(ToneMappingMode.ACES_FILMIC);
  });
});
