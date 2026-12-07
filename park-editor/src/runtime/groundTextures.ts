import * as THREE from 'three';

/**
 * 程序化地面贴图（项目底座：养护草坪默认地面＋场地外围草地）。
 *
 * 全部在启动时按设计源 `ground.seed` 确定性生成，不携带图片资源——本模块被
 * 原样打入查看器 ZIP 闭包，只依赖 three。两类产物：
 * - 草坪贴图集（{@link acquireLawnTextures}）：俯视草冠——逐根铺撒草叶到高度场，
 *   高者遮低者，由同一高度场导出反照率（草叶色＋叶间隙暗化）、切线法线与粗糙度；
 * - 宏观噪声图（{@link acquireGroundNoiseTexture}）：可平铺多通道 fBm，供材质按
 *   世界坐标取宏观色斑（打破平铺周期、消除均匀「塑料」观感）与天空云形。
 *
 * 两者均按 seed 在模块级缓存并引用计数：内容只由 seed 决定，重挂载
 * （StrictMode 双挂载、重开项目）不重复生成，最后一个持有者释放才销毁。
 */

/**
 * 草坪贴图平铺周期（m）：512px / 1.25m ≈ 2.44mm/texel（草叶宽度可辨）。生成成本随
 * 像素数线性增长且位于启动路径——1024² 实测 200ms 量级不可接受，512² 约 1/4。
 */
export const LAWN_TILE_METERS = 1.25;
const LAWN_TEXTURE_SIZE = 512;
const NOISE_TEXTURE_SIZE = 256;

export interface LawnTextureSet {
  /** 反照率（sRGB）：RGB＝草叶色，A＝粗糙度。 */
  albedo: THREE.DataTexture;
  /** 切线空间法线（RGB，线性数据）。 */
  normal: THREE.DataTexture;
  /** 反照率的线性平均色（外围地形以顶点色归一后复用同一贴图）。 */
  meanColor: THREE.Color;
  /** 释放一次持有；最后一个持有者释放时销毁纹理。 */
  release(): void;
}

export interface GroundNoiseTexture {
  texture: THREE.DataTexture;
  release(): void;
}

interface SharedEntry<T> { value: T; refs: number; dispose(): void }

const lawnCache = new Map<number, SharedEntry<LawnTextureSet>>();
const noiseCache = new Map<number, SharedEntry<GroundNoiseTexture>>();

function acquire<T>(
  cache: Map<number, SharedEntry<T>>, seed: number, create: (release: () => void) => { value: T; dispose(): void },
): T {
  const cached = cache.get(seed);
  if (cached) {
    cached.refs += 1;
    return cached.value;
  }
  const entry = {
    ...create(() => {
      const current = cache.get(seed);
      if (!current) return;
      current.refs -= 1;
      if (current.refs <= 0) {
        cache.delete(seed);
        current.dispose();
      }
    }),
    refs: 1,
  };
  cache.set(seed, entry);
  return entry.value;
}

/** 取得草坪贴图集（引用计数；须与 `release()` 成对）。 */
export function acquireLawnTextures(seed: number): LawnTextureSet {
  return acquire(lawnCache, seed, (release) => {
    const textures = generateLawnTextures(seed);
    return { value: { ...textures, release }, dispose: () => disposeTextures(textures) };
  });
}

/** 取得宏观噪声图（引用计数；须与 `release()` 成对）。 */
export function acquireGroundNoiseTexture(seed: number): GroundNoiseTexture {
  return acquire(noiseCache, seed, (release) => {
    const texture = generateNoiseTexture(seed);
    return { value: { texture, release }, dispose: () => texture.dispose() };
  });
}

/** 宏观噪声图的 CPU 侧取样（与贴图同三个通道、同 seed）：u / v 为贴图坐标（1＝一个周期，可任意取值）。 */
export interface GroundNoiseSampler {
  red(u: number, v: number): number;
  green(u: number, v: number): number;
  blue(u: number, v: number): number;
}

/**
 * 按某个 seed 复算宏观噪声图（CPU）：与 `acquireGroundNoiseTexture(seed)` 的贴图逐通道同式——
 * 需要在 CPU 上知道「贴图上这个位置的值」的场合用它（外围地形给树丛布点：树只落在着色器
 * 判为林地的地方），不必把贴图读回。取值是格点间的精确插值；贴图是它在纹素中心的采样再
 * 双线性过滤，特征远宽于一个纹素时两者相差在百分之几以内。
 */
export function createGroundNoiseSampler(seed: number): GroundNoiseSampler {
  const size = NOISE_TEXTURE_SIZE;
  const channels = createNoiseChannels(seed);
  const wrap = (value: number): number => value - Math.floor(value);
  const channel = (sample: (x: number, y: number) => number) => (u: number, v: number): number =>
    sample(wrap(u) * size, wrap(v) * size);
  return {
    red: channel(channels.red),
    green: channel(channels.green),
    blue: channel(channels.blue),
  };
}

function disposeTextures(textures: { albedo: THREE.Texture; normal: THREE.Texture }): void {
  textures.albedo.dispose();
  textures.normal.dispose();
}

/** 可重复随机源（mulberry32）：同 seed 同序列。 */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function latticeHash(seed: number, x: number, y: number): number {
  let hash = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed | 0, 2246822519);
  hash = Math.imul(hash ^ (hash >>> 13), 1274126177);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

const wrapIndex = (value: number, period: number): number => ((value % period) + period) % period;

const quintic = (t: number): number => t * t * t * (t * (t * 6 - 15) + 10);

/**
 * 可平铺 fBm 采样器（贴图用）：倍频程格数 basePeriod·2^k（整数 → 每个倍频程自身
 * 可平铺），归一到 [0,1]。各倍频程的格点值一次性预计算成周期表——采样只做插值，
 * 不逐像素哈希。
 */
function createPeriodicFbm(seed: number, octaves: number, basePeriod: number, size: number): (x: number, y: number) => number {
  const lattices: Array<{ period: number; values: Float32Array }> = [];
  for (let octave = 0; octave < octaves; octave += 1) {
    const period = basePeriod << octave;
    const values = new Float32Array(period * period);
    for (let y = 0; y < period; y += 1) {
      for (let x = 0; x < period; x += 1) values[y * period + x] = latticeHash(seed + octave * 1013, x, y);
    }
    lattices.push({ period, values });
  }
  const norm = 2 - Math.pow(0.5, octaves - 1);
  return (x, y) => {
    let sum = 0;
    let amplitude = 1;
    for (const { period, values } of lattices) {
      const u = (x / size) * period;
      const v = (y / size) * period;
      const x0 = Math.floor(u);
      const y0 = Math.floor(v);
      const sx = quintic(u - x0);
      const sy = quintic(v - y0);
      const x1 = x0 + 1 === period ? 0 : x0 + 1;
      const y1 = y0 + 1 === period ? 0 : y0 + 1;
      const top = values[y0 * period + x0]! + (values[y0 * period + x1]! - values[y0 * period + x0]!) * sx;
      const bottom = values[y1 * period + x0]! + (values[y1 * period + x1]! - values[y1 * period + x0]!) * sx;
      sum += (top + (bottom - top) * sy) * amplitude;
      amplitude *= 0.5;
    }
    return sum / norm;
  };
}

/** 8 位 sRGB → 线性查表（与 three SRGBToLinear 同式；百万像素级累计避免逐次 pow）。 */
const SRGB_TO_LINEAR = Float32Array.from({ length: 256 }, (_, value) => {
  const channel = value / 255;
  return channel <= 0.04045 ? channel * 0.0773993808 : Math.pow(channel * 0.9478672986 + 0.0521327014, 2.4);
});

function configureTilingTexture(texture: THREE.DataTexture): THREE.DataTexture {
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  // 掠射角下的贴图清晰度依赖各向异性过滤（默认 1 → 远处糊成均匀色）。
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

// 草冠配色（sRGB 0–255）：底层＝草叶间隙的阴影冠层；草叶在「浓绿」与「黄绿」间取随机。
const CANOPY_FLOOR: [number, number, number] = [44, 60, 30];
const BLADE_LUSH: [number, number, number] = [86, 128, 48];
const BLADE_DRY: [number, number, number] = [134, 154, 64];
const FLOOR_ROUGHNESS = 246;
// 法线强度：高度 0..1 ≈ 草叶高 2.5cm、1px ≈ 2.44mm → 真实坡度约 10.2/px，取 0.15 倍入图，
// 其余由材质 normalScale 调节。
const NORMAL_STRENGTH = 10.2 * 0.15;

type Rgb = [number, number, number];

function generateLawnTextures(seed: number): { albedo: THREE.DataTexture; normal: THREE.DataTexture; meanColor: THREE.Color } {
  const size = LAWN_TEXTURE_SIZE;
  const count = size * size;
  const height = new Float32Array(count);
  const albedoData = new Uint8Array(count * 4);
  const normalData = new Uint8Array(count * 4);
  const random = createRandom(seed);
  const noiseSeed = (seed ^ 0x51ed270b) >>> 0;

  // 1) 草冠底层（草叶间隙）：暗绿褐＋低频斑驳＋细颗粒；间隙粗糙度最高。
  // 斑驳按 16px 格逐格求值（格点哈希每格一次），格内五次插值——与逐像素求值同式。
  const cells = size / 16;
  for (let cellY = 0; cellY < cells; cellY += 1) {
    const nextY = (cellY + 1) % cells;
    for (let cellX = 0; cellX < cells; cellX += 1) {
      const nextX = (cellX + 1) % cells;
      const c00 = latticeHash(noiseSeed, cellX, cellY);
      const c10 = latticeHash(noiseSeed, nextX, cellY);
      const c01 = latticeHash(noiseSeed, cellX, nextY);
      const c11 = latticeHash(noiseSeed, nextX, nextY);
      for (let j = 0; j < 16; j += 1) {
        const sy = quintic(j / 16);
        const row = (cellY * 16 + j) * size + cellX * 16;
        for (let i = 0; i < 16; i += 1) {
          const sx = quintic(i / 16);
          const top = c00 + (c10 - c00) * sx;
          const mottle = top + (c01 + (c11 - c01) * sx - top) * sy;
          const value = 0.74 + mottle * 0.34 + (random() - 0.5) * 0.18;
          const offset = (row + i) * 4;
          albedoData[offset] = CANOPY_FLOOR[0] * value;
          albedoData[offset + 1] = CANOPY_FLOOR[1] * value;
          albedoData[offset + 2] = CANOPY_FLOOR[2] * value;
          albedoData[offset + 3] = FLOOR_ROUGHNESS;
        }
      }
    }
  }

  /**
   * 铺撒一根草叶（俯视为两端收窄的条带）：高度高者遮低者，条带边缘按覆盖率
   * 抗锯齿混色；越界索引按 size 取模绕到对侧，纹理可平铺。
   * 沿草叶主轴逐列（行）只走轴线两侧的窄带——不做包围盒遍历。
   */
  const splatBlade = (
    centerX: number, centerY: number, angle: number, length: number, halfWidth: number,
    baseHeight: number, tipHeight: number, baseColor: Rgb, tipColor: Rgb, tipRoughness: number,
  ): void => {
    const dirX = Math.cos(angle);
    const dirY = Math.sin(angle);
    const halfLength = length / 2;
    const heightGain = tipHeight - baseHeight;
    // a＝主轴（|分量| 大者），b＝跨轴；轴线在 a 处的 b 坐标由斜率给出。
    const alongX = Math.abs(dirX) >= Math.abs(dirY);
    const dirA = alongX ? dirX : dirY;
    const dirB = alongX ? dirY : dirX;
    const slope = dirB / dirA;
    const centerA = alongX ? centerX : centerY;
    const centerB = alongX ? centerY : centerX;
    const first = Math.floor(centerA - Math.abs(dirA) * halfLength - 0.5);
    const last = Math.ceil(centerA + Math.abs(dirA) * halfLength + 0.5);
    for (let pa = first; pa <= last; pa += 1) {
      const da = pa + 0.5 - centerA;
      const axisB = centerB + slope * da;
      // 该列（行）处草叶的半径：沿叶位置越靠叶尖越窄；两端外只留软边余量。
      const columnT = (da * dirA + halfLength) / length;
      const columnRadius = columnT < 0 || columnT > 1 ? 0.8 : halfWidth * (1 - 0.7 * columnT) + 0.8;
      // 只走中心落在带内（|距轴| ≤ 半径＋半像素软边）的像素。
      const firstB = Math.ceil(axisB - columnRadius - 0.5);
      const lastB = Math.floor(axisB + columnRadius - 0.5);
      for (let pb = firstB; pb <= lastB; pb += 1) {
        const db = pb + 0.5 - centerB;
        // 草叶局部坐标：along＝沿叶（−halfLength..+halfLength），across＝跨叶。
        const along = da * dirA + db * dirB;
        const cap = Math.min(along + halfLength, halfLength - along) + 0.6;
        if (cap <= 0) continue;
        const t = (along + halfLength) / length;
        // 先定位并做高度比较——后铺的草叶多数像素在此被拒，省去覆盖率与混色。
        // 草叶只在贴图边缘数十像素内越界——按分支回绕，避开双重取模。
        const column = alongX ? pa : pb;
        const row = alongX ? pb : pa;
        const index = (row < 0 ? row + size : row >= size ? row - size : row) * size
          + (column < 0 ? column + size : column >= size ? column - size : column);
        const current = height[index]!;
        const bladeHeight = baseHeight + heightGain * t;
        if (bladeHeight <= current) continue;
        const radius = halfWidth * (1 - 0.7 * t) + 0.3;
        const across = Math.abs(db * dirA - da * dirB);
        const coverage = Math.min(1, radius + 0.5 - across, cap);
        if (coverage <= 0) continue;
        height[index] = current + (bladeHeight - current) * coverage;
        const offset = index * 4;
        albedoData[offset] += (baseColor[0] + (tipColor[0] - baseColor[0]) * t - albedoData[offset]!) * coverage;
        albedoData[offset + 1] += (baseColor[1] + (tipColor[1] - baseColor[1]) * t - albedoData[offset + 1]!) * coverage;
        albedoData[offset + 2] += (baseColor[2] + (tipColor[2] - baseColor[2]) * t - albedoData[offset + 2]!) * coverage;
        albedoData[offset + 3] += (FLOOR_ROUGHNESS + (tipRoughness - FLOOR_ROUGHNESS) * t - albedoData[offset + 3]!) * coverage;
      }
    }
  };

  const bladeColors = (shade: number): { base: Rgb; tip: Rgb } => {
    const mix = Math.pow(random(), 1.6);
    const base: Rgb = [
      (BLADE_LUSH[0] + (BLADE_DRY[0] - BLADE_LUSH[0]) * mix) * 0.72 * shade,
      (BLADE_LUSH[1] + (BLADE_DRY[1] - BLADE_LUSH[1]) * mix) * 0.72 * shade,
      (BLADE_LUSH[2] + (BLADE_DRY[2] - BLADE_LUSH[2]) * mix) * 0.74 * shade,
    ];
    const tip: Rgb = [
      (BLADE_LUSH[0] + (BLADE_DRY[0] - BLADE_LUSH[0]) * mix) * 1.3 * shade,
      (BLADE_LUSH[1] + (BLADE_DRY[1] - BLADE_LUSH[1]) * mix) * 1.3 * shade,
      (BLADE_LUSH[2] + (BLADE_DRY[2] - BLADE_LUSH[2]) * mix) * 1.22 * shade,
    ];
    return { base, tip };
  };

  // 2) 垫层短草（密而暗）：先铺，填满长草叶之间。
  for (let blade = 0; blade < 9_000; blade += 1) {
    const colors = bladeColors(0.82);
    splatBlade(
      random() * size, random() * size, random() * Math.PI,
      3 + random() * 5, 0.5 + random() * 0.4,
      0.04, 0.18 + random() * 0.16, colors.base, colors.tip, 236,
    );
  }
  // 3) 长草叶（养护草坪修剪留茬 3–5cm，俯视投影 2–6cm）：约 1.7 倍重叠覆盖整幅贴图。
  for (let blade = 0; blade < 16_000; blade += 1) {
    const colors = bladeColors(1);
    splatBlade(
      random() * size, random() * size, random() * Math.PI,
      10 + random() * 14, 0.8 + random() * 0.7,
      0.3, 0.72 + random() * 0.28, colors.base, colors.tip, 168,
    );
  }

  // 4) 高度场 → 切线法线（中心差分，wrap 取邻）；累计线性平均色。
  let meanR = 0; let meanG = 0; let meanB = 0;
  for (let y = 0; y < size; y += 1) {
    const rowUp = wrapIndex(y - 1, size) * size;
    const row = y * size;
    const rowDown = wrapIndex(y + 1, size) * size;
    for (let x = 0; x < size; x += 1) {
      const left = wrapIndex(x - 1, size);
      const right = wrapIndex(x + 1, size);
      const gradientX = (height[row + right]! - height[row + left]!) * NORMAL_STRENGTH;
      const gradientY = (height[rowDown + x]! - height[rowUp + x]!) * NORMAL_STRENGTH;
      const inverseLength = 1 / Math.sqrt(gradientX * gradientX + gradientY * gradientY + 1);
      const offset = (row + x) * 4;
      normalData[offset] = (-gradientX * inverseLength * 0.5 + 0.5) * 255;
      normalData[offset + 1] = (-gradientY * inverseLength * 0.5 + 0.5) * 255;
      normalData[offset + 2] = (inverseLength * 0.5 + 0.5) * 255;
      normalData[offset + 3] = 255;
      meanR += SRGB_TO_LINEAR[albedoData[offset]!]!;
      meanG += SRGB_TO_LINEAR[albedoData[offset + 1]!]!;
      meanB += SRGB_TO_LINEAR[albedoData[offset + 2]!]!;
    }
  }

  const albedo = configureTilingTexture(
    new THREE.DataTexture(albedoData, size, size, THREE.RGBAFormat, THREE.UnsignedByteType),
  );
  albedo.colorSpace = THREE.SRGBColorSpace;
  const normal = configureTilingTexture(
    new THREE.DataTexture(normalData, size, size, THREE.RGBAFormat, THREE.UnsignedByteType),
  );
  normal.colorSpace = THREE.NoColorSpace;
  return {
    albedo,
    normal,
    meanColor: new THREE.Color().setRGB(meanR / count, meanG / count, meanB / count, THREE.LinearSRGBColorSpace),
  };
}

/**
 * 宏观噪声图（256² RGBA，线性数据）：R/G＝两路独立可平铺 fBm（5 倍频程），
 * B＝第三路（3 倍频程、更平滑），A＝细颗粒白噪。
 */
/**
 * 宏观噪声图的三个通道（贴图坐标以像素计、周期 size）：R/G＝两路独立可平铺 fBm（5 倍频程），
 * B＝第三路（3 倍频程、更平滑）。贴图生成与 CPU 侧取样共用这一处。
 */
function createNoiseChannels(seed: number): {
  red: (x: number, y: number) => number;
  green: (x: number, y: number) => number;
  blue: (x: number, y: number) => number;
} {
  const size = NOISE_TEXTURE_SIZE;
  return {
    red: createPeriodicFbm(seed, 5, 4, size),
    green: createPeriodicFbm((seed ^ 0x3c6ef372) >>> 0, 5, 4, size),
    blue: createPeriodicFbm((seed ^ 0xbb67ae85) >>> 0, 3, 2, size),
  };
}

function generateNoiseTexture(seed: number): THREE.DataTexture {
  const size = NOISE_TEXTURE_SIZE;
  const data = new Uint8Array(size * size * 4);
  const random = createRandom((seed ^ 0x7f4a7c15) >>> 0);
  const { red, green, blue } = createNoiseChannels(seed);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const offset = (y * size + x) * 4;
      data[offset] = red(x, y) * 255;
      data[offset + 1] = green(x, y) * 255;
      data[offset + 2] = blue(x, y) * 255;
      data[offset + 3] = random() * 255;
    }
  }
  const texture = configureTilingTexture(
    new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType),
  );
  texture.colorSpace = THREE.NoColorSpace;
  return texture;
}
