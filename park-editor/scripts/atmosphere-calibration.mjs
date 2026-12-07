#!/usr/bin/env node
/**
 * 画面标定（手动工具：不进 e2e、不进 CI）。在真实编辑器页上量方案「曝光与画面标定」的七项
 * 指标，出各机位截图。有头浏览器、真实 GPU；页面走按需渲染（?parkTestMode=1），帧由本脚本
 * 经 DEV 桥连画、在出帧的同一个任务里回读画布（画布不保留绘制缓冲，隔一个任务再读是透明的）。
 *
 * 七项指标（全部是显示域 0–1 的值，经色调映射与 sRGB 之后回读）：
 *   T1 受光草坪  默认机位近地区（x 40–60%、y 80–96%）平均亮度；目标 0.52–0.65
 *   T2 晴空      只留天空、关云，仰角 45°、方位 200° 的中心区：亮度 0.30–0.60、饱和度 ≥ 0.35、B−R ≥ 0.15
 *   T3 地平线    只留天空、关云平视，逐行平均亮度的峰值 ≤ 0.92（不得出纯白带）
 *   T4 云        默认机位视线只留天空，云覆盖缓冲 alpha>0.5 的像素：p10 ≥ 0.45、p90 0.80–0.95、>0.97 占比为 0
 *   T5 植被冠层  「植被可见 / 隐藏」逐像素差分出地平线以上的植被像素：p10 ≥ 0.25、均值 ≥ 0.55；
 *                乔木、灌木、草、花、竹五类各两种，受光面与背光面各一机位（资产排量法，沿用探针页
 *                的做法：用工程自己的资产构建器与材质登记处现建一件，摆在原点，机位按株高定比例）
 *   T6 投影      草坪上被乔木遮住的像素与无遮挡时的亮度比 0.35–0.55
 *   T7 云量      只留天空，仰角 20/45/70° × 方位每 45° 共 24 个方向，覆盖缓冲 alpha>0.5 的像素占地平线
 *                以上的比例，24 个方向的平均 30–45%
 *
 * 量测约定：
 * - 云场冻结。生产形态的云随帧间隔飘移，不冻结则同一机位每次量的云都不同、方案之间没法比：
 *   把飘移速度置零、偏移复位（确定性形态本来就冻结）。
 * - 植被关云量。光源模式下云不改变植被的受光，背景换成纯晴空后掩膜与读数不随云场变。
 * - T5、T6 另给两组参考值：冠层去掉枝干只留叶幕（多拍一张「只留枝干」的帧求差），投影去掉
 *   叶幕盖住的像素。判定照方案的字面量法，参考值只用来看枝干与叶幕各自的贡献。
 * - 编辑器机位的云量另给一行参考值（不进七项）：默认机位与几个看得到天空的固定机位上，同一口径
 *   （云覆盖缓冲 alpha>0.5 占地平线以上的比例）。T7 的三个仰角都在 20° 以上，云几乎都堆在低仰角，
 *   而编辑器各机位看到的是地平线以上 0–20° 这一段，两个数要对着看。
 *
 * 画面内部的入口不另加 DEV 桥方法：合成器经后处理库的 EffectComposer.prototype.render 截获一次
 * （导入的是页面已加载的同一个模块实例），云、空气透视、天空板、场景、相机、渲染器与两盏灯都从
 * 它取。对画面只读；写入的只有量测必需的几样：场景几何显隐、空气透视效果的云叠加输入摘接、
 * --override 给的临时覆盖值。
 *
 * 用法（park-editor/ 下；开发服务须在线）：
 *   node scripts/atmosphere-calibration.mjs [--label 名称] [--profiles production,deterministic]
 *        [--override '<JSON>'] [--sweep '<JSON>'] [--only sky|plants] [--skip-views] [--frames 64]
 *        [--base http://127.0.0.1:5173/]
 *     --sweep       扫描方案 [{ name, ...覆盖项 }]：同一页面、同一形态里逐个设覆盖值并各量一遍（找旋钮用）
 *     --only       只量其中一段（sky＝T1–T4、T7 与固定机位；plants＝T5、T6）
 *     --frames     生产形态每个机位连画的帧数（默认 64；调大用来看时域累积收敛后的画面）
 *     --override   页内临时覆盖（试旋钮用，不改源码）：{ exposure, sunIntensity, skyProbeIntensity,
 *                 coverage, skyLightScale, powderScale, groundBounceScale, groundAlbedo,
 *                 aerialOpacity, farFadeRange }。定稿必须不带它跑一次，量的才是源码里的常量。
 * 输出：temp/atmosphere-calibration/<名称>/ 下的 metrics.json、各机位截图（文件名带形态）与两种
 *       形态的并排对照图；指标表打到标准输出。
 */
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const projectDir = resolve(here, '..');
const { chromium } = createRequire(import.meta.url)('@playwright/test');

// ── 命令行 ───────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const index = args.indexOf(name);
  return index === -1 ? fallback : args[index + 1];
};
const label = option('--label', 'latest');
const base = option('--base', 'http://127.0.0.1:5173/');
const override = JSON.parse(option('--override', '{}'));
/** 扫描方案：[{ name, ...覆盖项 }]，同一页面里逐个设覆盖值并量一遍。 */
const sweep = JSON.parse(option('--sweep', '[]'));
const profiles = option('--profiles', 'production,deterministic').split(',').filter(Boolean);
/** 只量植被时天空侧仍量晴空与受光草坪（看旋钮的整体影响），不量地平线、云与云量。 */
const plantsOnly = option('--only', 'all') === 'plants';
const skipPlants = option('--only', 'all') === 'sky';
const skipViews = args.includes('--skip-views') || plantsOnly;
const out = join(projectDir, 'temp', 'atmosphere-calibration', label);
mkdirSync(out, { recursive: true });

const DEG = Math.PI / 180;
/** 从 position 朝给定的仰角、方位角看（方位角与底座一致：x＝sin·cos、z＝cos·cos）。 */
const lookFrom = (position, elevationDeg, azimuthDeg) => {
  const elevation = elevationDeg * DEG;
  const azimuth = azimuthDeg * DEG;
  return {
    position,
    target: [
      position[0] + Math.sin(azimuth) * Math.cos(elevation) * 1000,
      position[1] + Math.sin(elevation) * 1000,
      position[2] + Math.cos(azimuth) * Math.cos(elevation) * 1000,
    ],
  };
};
const DEFAULT_POSE = { position: [80, 27, 99], target: [0, 9, 0] };
const POSES = {
  default: DEFAULT_POSE,
  sky45: lookFrom([0, 2, 0], 45, 200),
  horizon: lookFrom([0, 2, 0], 0, 200),
};
/** 看画面用的固定机位（与 temp/base-opt/capture.mjs 同一组）。 */
const VIEW_POSES = [
  { name: 'fixed-low', position: [58, 9, 64], target: [0, 5, 0] },
  { name: 'fixed-near', position: [6, 1.2, 8], target: [-6, 0.2, -8] },
  { name: 'fixed-overview', position: [150, 120, 150], target: [0, 0, 0] },
  { name: 'fixed-edge', position: [70, 2, 60], target: [-40, 2, -30] },
  { name: 'fixed-below', position: [60, -25, 60], target: [0, 0, 0] },
];
/**
 * 植被机位按株高定，比例取自探针页的那一组（42 m 远、相机离地 6 m、看向 5 m 高处——对 8.6 m 的香樟
 * 逐位相同）：相机离地 0.70 h、看向 0.58 h 高处、离植株 4.9 h。相机高过枝干，枝干落在地平线以下、
 * 不进冠层；地平线以上是株顶那一段叶幕，以天空为背景。太阳在 (+x, −z) 方向，受光面朝 +x/−z：
 * 从 −z 侧看是受光面；从 +z 侧看是背光面，投影朝相机来。
 */
const plantPoses = (height) => {
  const distance = Math.min(45, Math.max(1.5, 4.9 * height));
  const position = (z) => [0, 0.7 * height, z];
  const target = [0, 0.58 * height, 0];
  return {
    sunlit: { position: position(-distance), target },
    shaded: { position: position(distance), target },
  };
};
/** 五类各两种。投影（T6）只看乔木：草与花的叶片本身就是「A 比 B 暗的地面像素」，不是投影。 */
const SPECIES = [
  { group: '乔木', assetId: 'asset_tree_camphor', label: '香樟' },
  { group: '乔木', assetId: 'asset_tree_ginkgo', label: '银杏' },
  { group: '灌木', assetId: 'asset_shrub_camellia', label: '山茶' },
  { group: '灌木', assetId: 'asset_shrub_gardenia', label: '栀子' },
  { group: '草', assetId: 'asset_herb_miscanthus', label: '芒草' },
  { group: '草', assetId: 'asset_herb_ophiopogon', label: '麦冬' },
  { group: '花', assetId: 'asset_herb_cosmos', label: '波斯菊' },
  { group: '花', assetId: 'asset_herb_coreopsis', label: '金鸡菊' },
  { group: '竹', assetId: 'asset_bamboo_moso', label: '毛竹' },
  { group: '竹', assetId: 'asset_bamboo_nigra', label: '紫竹' },
];
/** 每个机位连画的帧数：确定性形态云场冻结，几帧就稳；生产形态的时域升采样 16 帧一轮，多画几轮让历史收敛。 */
const FRAMES = { production: Number(option('--frames', 64)), deterministic: 4 };
const T7_ELEVATIONS = [20, 45, 70];
const T7_AZIMUTHS = [0, 45, 90, 135, 180, 225, 270, 315];
const TARGETS = {
  t1: [0.52, 0.65], t2Luma: [0.30, 0.60], t2Sat: [0.35, Infinity], t2BR: [0.15, Infinity],
  t3: [-Infinity, 0.92], t4P10: [0.45, Infinity], t4P90: [0.80, 0.95], t4Hot: [-Infinity, 0],
  t5P10: [0.25, Infinity], t5Mean: [0.55, Infinity], t6: [0.35, 0.55], t7: [0.30, 0.45],
};
const PROFILE_LABEL = { production: '生产形态', deterministic: '确定性形态' };

// ── 页内工具：一次装好，挂在 window.__calibration 上 ─────────────────────────
const installCalibration = async ({ override }) => {
  const dev = window.__PARK_EDITOR_DEV__;
  const resourceUrl = (pattern) => performance.getEntriesByType('resource')
    .map((entry) => entry.name).filter((name) => pattern.test(name)).pop();
  // 必须是页面已经加载的那一份：开发服务预构建的模块按 URL 认实例，类才是同一个。
  const postprocessingUrl = resourceUrl(/\/postprocessing\.js/);
  const threeUrl = resourceUrl(/\/three\.js/);
  if (!postprocessingUrl || !threeUrl) throw new Error('页面的资源表里找不到后处理库或 three 的模块地址');
  const [{ EffectComposer }, THREE] = await Promise.all([import(postprocessingUrl), import(threeUrl)]);
  let composer = null;
  const prototype = EffectComposer.prototype;
  const originalRender = prototype.render;
  prototype.render = function (...args) {
    composer = this;
    return originalRender.apply(this, args);
  };
  try {
    dev.renderFrames(1);
  } finally {
    prototype.render = originalRender;
  }
  if (!composer) throw new Error('没能截到合成器');

  // 后处理库的通道不带类型标记，按名字认（Pass 基类的构造参数）。
  const renderPass = composer.passes.find((pass) => pass.name === 'RenderPass');
  const effectPass = composer.passes.find((pass) => pass.name === 'EffectPass');
  const byName = (name) => effectPass.effects.find((effect) => effect.name === name);
  const { scene, camera } = renderPass;
  const renderer = composer.renderer;
  const clouds = byName('CloudsEffect');
  const aerial = byName('AerialPerspectiveEffect');
  const skyMaterial = scene.getObjectByName('atmosphere-sky').material;
  let sun = null;
  let skyProbe = null;
  scene.traverse((object) => {
    if (object.isDirectionalLight) sun = object;
    if (object.isLightProbe) skyProbe = object;
  });
  if (!clouds || !aerial || !skyMaterial || !sun || !skyProbe) {
    throw new Error('场景里没找齐云、空气透视、天空板与两盏灯');
  }

  // ── 云场冻结：生产形态的云随帧间隔飘移，不冻结则同一机位每次量的云都不一样、方案之间没法比。
  // 飘移速度置零，偏移在每次出帧前复位到初始值（确定性形态本来就冻结）。──
  clouds.localWeatherVelocity.set(0, 0);
  clouds.shapeVelocity.set(0, 0, 0);
  clouds.shapeDetailVelocity.set(0, 0, 0);
  const freezeClouds = () => {
    clouds.parameterUniforms.localWeatherOffset.value.copy(clouds.localWeatherOffset);
    clouds.parameterUniforms.shapeOffset.value.copy(clouds.shapeOffset);
    clouds.parameterUniforms.shapeDetailOffset.value.copy(clouds.shapeDetailOffset);
  };

  // ── 场景几何显隐：藏最外层的非灯容器。含灯的容器只下钻（灯藏了场景就黑了）；实例池每帧改写
  // 块组的可见性，所以不碰块组本身，只藏它的上层。天空板留着。──
  const hidden = new Map();
  let sceneHidden = false;
  const containsLight = (object) => object.isLight || object.children.some(containsLight);
  const applySceneHidden = () => {
    for (const [object, visible] of hidden) object.visible = visible;
    hidden.clear();
    if (!sceneHidden) return;
    const visit = (object) => {
      if (object.isLight || object.name === 'atmosphere-sky') return;
      if (containsLight(object) || object.name.startsWith('chunk:')) {
        object.children.forEach(visit);
        return;
      }
      hidden.set(object, object.visible);
      object.visible = false;
    };
    scene.children.forEach(visit);
  };

  // ── 关云：摘掉空气透视效果的云叠加输入（光源模式下云只经它叠到画面上）。形态切换后库会重建
  // 这一路缓冲、应用重新接上，所以每次出帧前都按当前状态对一遍。──
  let cloudsEnabled = true;
  const applyClouds = () => {
    const overlay = cloudsEnabled ? clouds.atmosphereOverlay : null;
    if (aerial.overlay !== overlay) aerial.overlay = overlay;
  };

  // ── 临时覆盖值：每个旋钮先记下源码常量在页面里的实际取值，设覆盖时从这份基线出发（不叠加）──
  const fadeRange = byName('FarFade').uniforms.get('fadeRange');
  const defaults = {
    exposure: renderer.toneMappingExposure,
    sunIntensity: sun.intensity,
    skyProbeIntensity: skyProbe.intensity,
    coverage: clouds.coverage,
    skyLightScale: clouds.skyLightScale,
    powderScale: clouds.powderScale,
    groundBounceScale: clouds.groundBounceScale,
    groundAlbedo: `#${skyMaterial.groundAlbedo.getHexString()}`,
    aerialOpacity: aerial.blendMode.opacity.value,
    farFadeRange: fadeRange.value.toArray(),
  };
  const applyOverride = (values) => {
    for (const [key, value] of Object.entries(values)) {
      switch (key) {
        case 'exposure': renderer.toneMappingExposure = value; break;
        case 'sunIntensity': sun.intensity = value; break;
        case 'skyProbeIntensity': skyProbe.intensity = value; break;
        case 'coverage': clouds.coverage = value; break;
        case 'skyLightScale': clouds.skyLightScale = value; break;
        case 'powderScale': clouds.powderScale = value; break;
        case 'groundBounceScale': clouds.groundBounceScale = value; break;
        case 'groundAlbedo': skyMaterial.groundAlbedo.set(value); break;
        case 'aerialOpacity': aerial.blendMode.opacity.value = value; break;
        case 'farFadeRange': fadeRange.value.set(value[0], value[1]); break;
        default: throw new Error(`未知的覆盖项：${key}`);
      }
    }
    sun.update();
    skyProbe.update();
  };
  applyOverride(override);

  // ── 出帧与回读 ──
  let frameCount = 4;
  const canvas = renderer.domElement;
  const c2d = document.createElement('canvas');
  const ctx = c2d.getContext('2d', { willReadFrequently: true });
  let image = null;
  const grab = () => {
    applySceneHidden();
    applyClouds();
    freezeClouds();
    dev.renderFrames(frameCount);
    if (c2d.width !== canvas.width || c2d.height !== canvas.height) {
      c2d.width = canvas.width;
      c2d.height = canvas.height;
    }
    ctx.drawImage(canvas, 0, 0);
    image = ctx.getImageData(0, 0, c2d.width, c2d.height);
    return { width: c2d.width, height: c2d.height };
  };
  const png = () => c2d.toDataURL('image/png');
  const lumaAt = (data, index) => (0.2126 * data[index] + 0.7152 * data[index + 1] + 0.0722 * data[index + 2]) / 255;
  /** 两帧同一像素任一通道相差超过 6（0–255）即算「变了」。 */
  const differs = (left, right, index) => Math.max(
    Math.abs(left[index] - right[index]),
    Math.abs(left[index + 1] - right[index + 1]),
    Math.abs(left[index + 2] - right[index + 2]),
  ) > 6;
  const quantile = (sorted, fraction) => (sorted.length
    ? sorted[Math.min(sorted.length - 1, Math.floor(fraction * sorted.length))] : NaN);
  const stats = (values) => {
    const sorted = Float64Array.from(values).sort();
    let sum = 0;
    for (const value of sorted) sum += value;
    return {
      n: sorted.length,
      mean: sorted.length ? sum / sorted.length : NaN,
      p10: quantile(sorted, 0.1),
      p50: quantile(sorted, 0.5),
      p90: quantile(sorted, 0.9),
    };
  };
  /** 分区统计：归一化坐标，左上角为原点。饱和度取 HSV 的 (max−min)/max。 */
  const region = (x0, y0, x1, y1) => {
    const { width, height } = c2d;
    const data = image.data;
    const minX = Math.floor(x0 * width); const maxX = Math.max(minX + 1, Math.floor(x1 * width));
    const minY = Math.floor(y0 * height); const maxY = Math.max(minY + 1, Math.floor(y1 * height));
    let r = 0; let g = 0; let b = 0; let luma = 0; let sat = 0; let n = 0;
    for (let y = minY; y < maxY; y += 1) {
      for (let x = minX; x < maxX; x += 1) {
        const index = (y * width + x) * 4;
        const R = data[index] / 255; const G = data[index + 1] / 255; const B = data[index + 2] / 255;
        r += R; g += G; b += B;
        luma += 0.2126 * R + 0.7152 * G + 0.0722 * B;
        const max = Math.max(R, G, B); const min = Math.min(R, G, B);
        sat += max > 0 ? (max - min) / max : 0;
        n += 1;
      }
    }
    return {
      rgb: [r / n, g / n, b / n].map((value) => Math.round(value * 255)),
      luma: luma / n,
      sat: sat / n,
    };
  };
  /** 逐行平均亮度。 */
  const rowLumas = () => {
    const { width, height } = c2d;
    const data = image.data;
    const rows = new Float64Array(height);
    for (let y = 0; y < height; y += 1) {
      let sum = 0;
      for (let x = 0; x < width; x += 1) {
        const index = (y * width + x) * 4;
        sum += 0.2126 * data[index] + 0.7152 * data[index + 1] + 0.0722 * data[index + 2];
      }
      rows[y] = sum / width / 255;
    }
    return rows;
  };
  /** 地平线所在的行（相机无滚转，地平线是水平线）：把视方位上 1000 km 远、与相机等高的一点投影出来。 */
  const horizonRow = () => {
    const direction = new THREE.Vector3();
    camera.getWorldDirection(direction);
    direction.y = 0;
    const point = camera.getWorldPosition(new THREE.Vector3()).addScaledVector(direction, 1e6);
    return (1 - point.project(camera).y) / 2 * c2d.height;
  };

  // ── 云覆盖缓冲回读：把云效果的叠加缓冲拷进一个半浮点渲染目标再读（与探针页同一做法）──
  let copyTarget = null;
  const copyScene = new THREE.Scene();
  const copyMaterial = new THREE.ShaderMaterial({
    uniforms: { map: { value: null } }, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main(){ gl_FragColor = texture2D(map, vUv); }',
  });
  copyScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), copyMaterial));
  const copyCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const halfToNumber = (value) => {
    const sign = (value & 0x8000) ? -1 : 1;
    const exponent = (value >> 10) & 0x1f;
    const fraction = value & 0x3ff;
    if (exponent === 0) return sign * fraction * 2 ** -24;
    if (exponent === 31) return fraction ? NaN : sign * Infinity;
    return sign * (1 + fraction / 1024) * 2 ** (exponent - 15);
  };
  /** 最近一回读的覆盖缓冲：{ width, height, buffer }。 */
  let coverage = null;
  const readCoverage = () => {
    const map = clouds.atmosphereOverlay?.map;
    if (!map?.image) throw new Error('云效果还没有叠加缓冲');
    const { width, height } = map.image;
    if (!copyTarget || copyTarget.width !== width || copyTarget.height !== height) {
      copyTarget?.dispose();
      copyTarget = new THREE.WebGLRenderTarget(width, height, { depthBuffer: false, type: THREE.HalfFloatType });
    }
    copyMaterial.uniforms.map.value = map;
    const autoClear = renderer.autoClear;
    renderer.autoClear = true;
    renderer.setRenderTarget(copyTarget);
    renderer.render(copyScene, copyCamera);
    const buffer = new Uint16Array(width * height * 4);
    renderer.readRenderTargetPixels(copyTarget, 0, 0, width, height, buffer);
    renderer.setRenderTarget(null);
    renderer.autoClear = autoClear;
    coverage = { width, height, buffer };
  };
  /** 画面像素 (x, y) 处的云覆盖 alpha；缓冲按行翻转（渲染目标回读的原点在左下角）。 */
  const coverageAlpha = (x, y) => {
    const { width, height, buffer } = coverage;
    const mapX = Math.min(width - 1, Math.floor((x + 0.5) / c2d.width * width));
    const mapY = height - 1 - Math.min(height - 1, Math.floor((y + 0.5) / c2d.height * height));
    return halfToNumber(buffer[(mapY * width + mapX) * 4 + 3]);
  };
  /** T4：云像素（覆盖缓冲 alpha>0.5）在成片里的亮度分布，隔行隔列取样。 */
  const cloudStats = () => {
    readCoverage();
    const data = image.data;
    const lumas = [];
    for (let y = 0; y < c2d.height; y += 2) {
      for (let x = 0; x < c2d.width; x += 2) {
        if (coverageAlpha(x, y) > 0.5) lumas.push(lumaAt(data, (y * c2d.width + x) * 4));
      }
    }
    return { ...stats(lumas), above097: lumas.length ? lumas.filter((value) => value > 0.97).length / lumas.length : NaN };
  };
  /** T7：云像素占地平线以上像素的比例，隔行隔列取样。 */
  const skyCloudFraction = () => {
    readCoverage();
    const limit = horizonRow();
    let cloud = 0;
    let sky = 0;
    for (let y = 0; y < limit; y += 2) {
      for (let x = 0; x < c2d.width; x += 2) {
        sky += 1;
        if (coverageAlpha(x, y) > 0.5) cloud += 1;
      }
    }
    return { cloud, sky, fraction: sky ? cloud / sky : NaN, horizonRow: limit };
  };

  // ── 植被：资产排量法。用工程自己的构建器现建一件摆在原点（与探针页同一做法）。──
  // 只认模块本身（地址尾上至多带开发服务的时间戳）：查看器 ZIP 导出还会以 ?raw 取同一文件的原文，
  // 那一份的导出是字符串。
  const assetModule = (name) => {
    const found = resourceUrl(new RegExp(`/src/assets/${name}[.]ts(?:\\?t=\\d+)?$`));
    return import(found ?? `/src/assets/${name}.ts`);
  };
  const [catalog, geometryRegistry, geometryData, materialRegistry] = await Promise.all(
    ['catalog', 'geometryRegistry', 'geometryData', 'materialRegistry'].map(assetModule));
  const plants = new THREE.Group();
  plants.name = 'calibration-plants';
  scene.add(plants);
  let foliageMaterial = null;
  const setPlant = (assetId) => {
    for (const mesh of [...plants.children]) {
      plants.remove(mesh);
      mesh.geometry.dispose();
      for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) material.dispose();
    }
    foliageMaterial = null;
    if (!assetId) return;
    const entry = catalog.ASSET_CATALOG.find((item) => item.id === assetId);
    if (!entry) throw new Error(`资产目录里没有：${assetId}`);
    const preset = entry.presets[0] ?? 'default';
    const artifact = geometryRegistry.buildAssetGeometry({
      assetId: entry.id, preset, level: entry.level, seed: catalog.morphSeedOf(entry.id, 0),
    });
    const bundle = materialRegistry.createArtifactMaterials({
      id: `calibration:${entry.id}`, role: 'plant', assetId: entry.id, preset, level: entry.level,
    });
    for (const material of bundle.materials) {
      if (material.uniforms?.uTime) material.uniforms.uTime.value = 0;
    }
    // 叶幕材质＝材质包里双面的那一个（叶卡双面、枝干单面）；认不出时取最后一个。
    foliageMaterial = bundle.materials.find((material) => material.side === THREE.DoubleSide)
      ?? bundle.materials[bundle.materials.length - 1];
    const geometry = geometryData.geometryDataToBuffer(artifact.geometry);
    geometry.computeBoundingBox();
    const mesh = new THREE.Mesh(geometry, bundle.materials);
    mesh.name = `calibration-plant-${entry.id}`;
    // 阴影设置照产品的植被路径：投阴影、不接收阴影（冠层内的明暗由材质自己的冠内遮蔽承担），
    // 带裁切卡的叶片按深度材质投阴影。
    mesh.castShadow = true;
    if (bundle.depthMaterial) mesh.customDepthMaterial = bundle.depthMaterial;
    plants.add(mesh);
    return geometry.boundingBox.max.y - geometry.boundingBox.min.y;
  };
  /** 汇总池：各件的逐像素亮度留到最后一起算分位数。 */
  const pool = {
    sunlit: { crown: [], foliage: [], shadow: [], shadowLit: [], pure: [], pureLit: [] },
    shaded: { crown: [], foliage: [], shadow: [], shadowLit: [], pure: [], pureLit: [] },
  };
  const resetPool = () => {
    for (const lists of Object.values(pool)) for (const list of Object.values(lists)) list.length = 0;
  };
  /**
   * 同一机位拍三帧：「植被可见」A、「植被隐藏」B、「只留枝干」C，逐像素（隔行隔列）求差。
   * - 冠层（照方案的字面量法）＝A 对 B 有差且在地平线以上的像素；
   * - 叶幕＝A 对 C 有差且在地平线以上（枝干不算），只作参考；
   * - 投影（照方案的字面量法）＝A 对 B 有差、在地平线以下、B 是草坪（亮度 > 0.3）而 A 暗了两成以上；
   * - 纯投影＝投影里去掉叶幕盖住的像素，只作参考。
   * poolShadow：这件的投影像素进不进汇总池（只有乔木的投影才是「草坪被树遮住」）。
   */
  const plantPair = (view, poolShadow) => {
    const limit = horizonRow();
    const { width, height } = c2d;
    plants.visible = true;
    grab();
    const a = image.data;
    const shot = png();
    plants.visible = false;
    grab();
    const b = image.data;
    plants.visible = true;
    foliageMaterial.visible = false;
    grab();
    const c = image.data;
    foliageMaterial.visible = true;
    const lists = pool[view];
    const crown = []; const foliage = []; const shadow = []; const shadowLit = []; const pure = []; const pureLit = [];
    // 冠层的平均色与两个极端的占比：近白（发白、过曝）与近黑（不受光）。
    const rgb = [0, 0, 0]; let white = 0; let black = 0;
    for (let y = 0; y < height; y += 2) {
      for (let x = 0; x < width; x += 2) {
        const index = (y * width + x) * 4;
        if (!differs(a, b, index)) continue;
        const la = lumaAt(a, index); const lb = lumaAt(b, index);
        const hasFoliage = differs(a, c, index);
        if (y < limit) {
          crown.push(la);
          if (hasFoliage) foliage.push(la);
          rgb[0] += a[index]; rgb[1] += a[index + 1]; rgb[2] += a[index + 2];
          if (Math.min(a[index], a[index + 1], a[index + 2]) >= 235) white += 1;
          if (Math.max(a[index], a[index + 1], a[index + 2]) <= 30) black += 1;
        } else if (lb > 0.3 && la < 0.8 * lb) {
          shadow.push(la); shadowLit.push(lb);
          if (!hasFoliage) { pure.push(la); pureLit.push(lb); }
        }
      }
    }
    for (const value of crown) lists.crown.push(value);
    for (const value of foliage) lists.foliage.push(value);
    if (poolShadow) {
      for (let index = 0; index < shadow.length; index += 1) {
        lists.shadow.push(shadow[index]); lists.shadowLit.push(shadowLit[index]);
      }
      for (let index = 0; index < pure.length; index += 1) {
        lists.pure.push(pure[index]); lists.pureLit.push(pureLit[index]);
      }
    }
    const count = crown.length || 1;
    return {
      crown: stats(crown),
      foliage: stats(foliage),
      crownRgb: rgb.map((value) => Math.round(value / count)),
      whiteShare: white / count,
      blackShare: black / count,
      shadow: stats(shadow), shadowLit: stats(shadowLit),
      pure: stats(pure), pureLit: stats(pureLit),
      horizonRow: limit, png: shot,
    };
  };
  const poolSummary = () => Object.fromEntries(Object.entries(pool).map(([view, lists]) => [view, {
    crown: stats(lists.crown), foliage: stats(lists.foliage),
    shadow: stats(lists.shadow), shadowLit: stats(lists.shadowLit),
    pure: stats(lists.pure), pureLit: stats(lists.pureLit),
  }]));

  /** 并排对照图：各格等宽缩放到画面宽度的一半，顶部写标签；顺带给出逐像素差（隔行隔列取样）。 */
  const compose = async (entries) => {
    const load = (url) => new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('对照图载入失败'));
      img.src = url;
    });
    const images = await Promise.all(entries.map((entry) => load(entry.url)));
    const cellWidth = Math.round(c2d.width / 2);
    const cellHeights = images.map((img) => Math.round(img.height / img.width * cellWidth));
    const canvas2 = document.createElement('canvas');
    canvas2.width = cellWidth * images.length; canvas2.height = Math.max(...cellHeights) + 28;
    const context = canvas2.getContext('2d');
    context.fillStyle = '#20242b'; context.fillRect(0, 0, canvas2.width, canvas2.height);
    images.forEach((img, index) => {
      context.drawImage(img, index * cellWidth, 28, cellWidth, cellHeights[index]);
      context.fillStyle = '#ffffff'; context.font = '18px sans-serif';
      context.fillText(entries[index].label, index * cellWidth + 10, 20);
    });
    let difference = null;
    if (images.length === 2) {
      const sample = (img) => {
        const cell = document.createElement('canvas');
        cell.width = img.width; cell.height = img.height;
        const context2 = cell.getContext('2d', { willReadFrequently: true });
        context2.drawImage(img, 0, 0);
        return context2.getImageData(0, 0, img.width, img.height).data;
      };
      const [first, second] = images.map(sample);
      let sum = 0; let count = 0; let changed = 0;
      for (let index = 0; index < first.length; index += 8) {
        const delta = (Math.abs(first[index] - second[index])
          + Math.abs(first[index + 1] - second[index + 1]) + Math.abs(first[index + 2] - second[index + 2])) / 3;
        sum += delta; count += 1;
        if (delta > 8) changed += 1;
      }
      difference = { meanAbs: +(sum / count).toFixed(2), changedShare: +(changed / count).toFixed(4) };
    }
    return { png: canvas2.toDataURL('image/png'), difference };
  };
  /** T7 的 24 个方向拼成一张联络表（每格缩到 1/4）。 */
  const sheet = { canvas: null, context: null, index: 0 };
  const sheetReset = (columns, rows) => {
    sheet.canvas = document.createElement('canvas');
    sheet.canvas.width = Math.round(c2d.width / 4) * columns; sheet.canvas.height = Math.round(c2d.height / 4) * rows;
    sheet.context = sheet.canvas.getContext('2d');
    sheet.context.fillStyle = '#20242b'; sheet.context.fillRect(0, 0, sheet.canvas.width, sheet.canvas.height);
    sheet.index = 0;
  };
  const sheetAdd = (label, columns) => {
    const width = Math.round(c2d.width / 4); const height = Math.round(c2d.height / 4);
    const x = (sheet.index % columns) * width; const y = Math.floor(sheet.index / columns) * height;
    sheet.context.drawImage(c2d, x, y, width, height);
    sheet.context.fillStyle = '#ffffff'; sheet.context.font = '14px sans-serif';
    sheet.context.fillText(label, x + 6, y + 18);
    sheet.index += 1;
  };

  window.__calibration = {
    grab, png, region, rowLumas, horizonRow, cloudStats, skyCloudFraction,
    setFrames: (count) => { frameCount = count; },
    setSceneHidden: (value) => { sceneHidden = value; },
    setClouds: (value) => { cloudsEnabled = value; },
    setPlant, plantPair, resetPool, poolSummary, compose, sheetReset, sheetAdd,
    sheetPng: () => sheet.canvas.toDataURL('image/png'),
    info: () => ({
      size: [c2d.width, c2d.height],
      fov: camera.fov,
      exposure: renderer.toneMappingExposure,
      sunIntensity: sun.intensity,
      sunColor: sun.color.toArray().map((value) => +value.toFixed(4)),
      skyProbeIntensity: skyProbe.intensity,
      coverage: clouds.coverage,
      skyLightScale: clouds.skyLightScale,
      powderScale: clouds.powderScale,
      groundAlbedo: `#${skyMaterial.groundAlbedo.getHexString()}`,
      aerialOpacity: aerial.blendMode.opacity.value,
      farFadeRange: fadeRange.value.toArray(),
      snapshot: dev.getAtmosphereSnapshot(),
    }),
    /** 从源码常量的基线出发设一组覆盖值（没给的旋钮回到基线）。 */
    setOverride: (values) => applyOverride({ ...defaults, ...values }),
  };
  return window.__calibration.info();
};

// ── Node 侧 ──────────────────────────────────────────────────────────────────
const writePng = (dataUrl, name) => {
  writeFileSync(join(out, name), Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64'));
};
const readPng = (name) => `data:image/png;base64,${readFileSync(join(out, name)).toString('base64')}`;
const overrideText = (values) => (Object.keys(values).length > 0 ? '（带临时覆盖）' : '');

/** 应用正在用的那份 store 模块的地址（开发服务热更新后带 ?t= 时间戳，直接 import 路径会得到另一个实例）。 */
const storeModuleUrl = (page) => page.evaluate(() => {
  const pattern = new RegExp('/src/state/editorStore[.]ts');
  return performance.getEntriesByType('resource').map((entry) => entry.name).filter((name) => pattern.test(name)).pop()
    ?? '/src/state/editorStore.ts';
});

/** 经 store 摆机位，读回运行时相机核对；没生效就中止。 */
const setPose = async (page, pose) => {
  const moduleUrl = await storeModuleUrl(page);
  await page.evaluate(async ({ next, moduleUrl }) => {
    const { useEditorStore } = await import(/* @vite-ignore */ moduleUrl);
    useEditorStore.setState((state) => ({ project: { ...state.project, camera: next } }));
  }, { next: { position: pose.position, target: pose.target }, moduleUrl });
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const actual = await page.evaluate(async () => {
      const dev = window.__PARK_EDITOR_DEV__;
      dev.requestFrame();
      await dev.waitForFrame();
      return dev.getCameraPose();
    });
    const applied = [0, 1, 2].every(
      (index) => near(actual.position[index], pose.position[index]) && near(actual.target[index], pose.target[index]),
    );
    if (applied) return;
  }
  throw new Error(`机位未生效：期望 ${JSON.stringify(pose)}（store 模块 ${moduleUrl}）`);
};

const grabShot = async (page, name) => {
  const dataUrl = await page.evaluate(() => { window.__calibration.grab(); return window.__calibration.png(); });
  writePng(dataUrl, name);
};

const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;

/** 天空三项、云量、受光草坪与看画面的固定机位。tag 是截图文件名里的形态与方案名。 */
const measureSky = async (page, tag, result) => {
  // T2 晴空、T3 地平线：只留天空、关云。
  await page.evaluate(() => { window.__calibration.setSceneHidden(true); window.__calibration.setClouds(false); });
  await setPose(page, POSES.sky45);
  result.t2 = await page.evaluate(() => { window.__calibration.grab(); return window.__calibration.region(0.3, 0.3, 0.7, 0.7); });
  await grabShot(page, `t2-sky-${tag}.png`);
  if (plantsOnly) {
    await page.evaluate(() => window.__calibration.setSceneHidden(false));
    await setPose(page, POSES.default);
    result.t1 = await page.evaluate(() => { window.__calibration.grab(); return window.__calibration.region(0.4, 0.8, 0.6, 0.96); });
    return;
  }
  await setPose(page, POSES.horizon);
  result.t3 = await page.evaluate(() => {
    const calibration = window.__calibration;
    calibration.grab();
    let peak = { row: 0, luma: 0 };
    calibration.rowLumas().forEach((luma, row) => { if (luma > peak.luma) peak = { row, luma }; });
    return { peakLuma: peak.luma, peakRow: peak.row, horizonRow: calibration.horizonRow() };
  });
  await grabShot(page, `t3-horizon-${tag}.png`);

  // T4 云：默认机位视线、只留天空、开云。
  await page.evaluate(() => window.__calibration.setClouds(true));
  await setPose(page, POSES.default);
  result.t4 = await page.evaluate(() => { window.__calibration.grab(); return window.__calibration.cloudStats(); });
  await grabShot(page, `t4-sky-${tag}.png`);

  // T7 云量：24 个方向。
  result.t7 = { directions: [] };
  await page.evaluate(({ columns, rows }) => window.__calibration.sheetReset(columns, rows),
    { columns: T7_AZIMUTHS.length, rows: T7_ELEVATIONS.length });
  for (const elevation of T7_ELEVATIONS) {
    for (const azimuth of T7_AZIMUTHS) {
      await setPose(page, lookFrom([0, 2, 0], elevation, azimuth));
      result.t7.directions.push(await page.evaluate(({ elevation, azimuth, columns }) => {
        const calibration = window.__calibration;
        calibration.grab();
        calibration.sheetAdd(`仰角 ${elevation}° 方位 ${azimuth}°`, columns);
        return { elevation, azimuth, ...calibration.skyCloudFraction() };
      }, { elevation, azimuth, columns: T7_AZIMUTHS.length }));
    }
  }
  result.t7.mean = mean(result.t7.directions.map((direction) => direction.fraction));
  result.t7.byElevation = T7_ELEVATIONS.map((elevation) => ({
    elevation,
    fraction: mean(result.t7.directions.filter((direction) => direction.elevation === elevation).map((direction) => direction.fraction)),
  }));
  writePng(await page.evaluate(() => window.__calibration.sheetPng()), `t7-sheet-${tag}.png`);

  // T1 受光草坪与默认画面。
  await page.evaluate(() => window.__calibration.setSceneHidden(false));
  await setPose(page, POSES.default);
  result.t1 = await page.evaluate(() => { window.__calibration.grab(); return window.__calibration.region(0.4, 0.8, 0.6, 0.96); });
  await grabShot(page, `default-${tag}.png`);
  // 编辑器机位的云量（只作参考）：默认机位与几个看得到天空的固定机位。
  result.viewCloud = { default: await page.evaluate(() => window.__calibration.skyCloudFraction()) };

  if (!skipViews) {
    for (const pose of VIEW_POSES) {
      await setPose(page, pose);
      await grabShot(page, `${pose.name}-${tag}.png`);
      if (pose.name !== 'fixed-overview' && pose.name !== 'fixed-below') {
        result.viewCloud[pose.name] = await page.evaluate(() => window.__calibration.skyCloudFraction());
      }
    }
  }
};

/** T5 冠层、T6 投影：逐件、受光与背光两个机位。 */
const measurePlants = async (page, tag, result) => {
  // 关云量植被：光源模式下云不改变植被的受光，背景换成纯晴空后掩膜与读数不随云场变。
  await page.evaluate(() => { window.__calibration.setSceneHidden(false); window.__calibration.setClouds(false); window.__calibration.resetPool(); });
  result.plants = [];
  for (const species of SPECIES) {
    const height = await page.evaluate((assetId) => window.__calibration.setPlant(assetId), species.assetId);
    const entry = { ...species, height: +height.toFixed(2) };
    for (const [view, pose] of Object.entries(plantPoses(height))) {
      await setPose(page, pose);
      const measured = await page.evaluate(
        ({ view, poolShadow }) => window.__calibration.plantPair(view, poolShadow),
        { view, poolShadow: species.group === '乔木' },
      );
      writePng(measured.png, `plant-${species.assetId}-${view}-${tag}.png`);
      delete measured.png;
      entry[view] = measured;
    }
    result.plants.push(entry);
  }
  result.pool = await page.evaluate(() => window.__calibration.poolSummary());
  await page.evaluate(() => { window.__calibration.setPlant(null); window.__calibration.setClouds(true); });
};

/** 摆好一种形态并读出此刻各旋钮的取值。 */
const enterProfile = async (page, profile) => {
  await page.evaluate(({ next, frames }) => {
    window.__PARK_EDITOR_DEV__.setAtmosphereProfile(next);
    window.__calibration.setFrames(frames);
  }, { next: profile, frames: FRAMES[profile] });
  await page.evaluate(() => window.__calibration.grab());
  return page.evaluate(() => window.__calibration.info());
};

/** 量一种形态（源码常量）：先天空三项与云量，再整幅画面，最后植被。 */
const measureProfile = async (page, profile) => {
  const startedAt = Date.now();
  const result = { profile, tag: profile, frames: FRAMES[profile], override: {} };
  result.info = await enterProfile(page, profile);
  await measureSky(page, result.tag, result);
  if (!skipPlants) await measurePlants(page, result.tag, result);
  result.seconds = +((Date.now() - startedAt) / 1000).toFixed(1);
  return result;
};

/** 扫描：同一页面、同一形态下逐个方案设覆盖值，只量天空三项、云量与受光草坪。 */
const measureSweep = async (page, profile) => {
  const results = [];
  for (const variant of sweep) {
    const startedAt = Date.now();
    const { name, ...values } = variant;
    await page.evaluate((next) => window.__calibration.setOverride(next), values);
    const tag = `${profile}-${name}`;
    const result = { profile, tag, variant: name, frames: FRAMES[profile], override: values };
    result.info = await enterProfile(page, profile);
    if (!skipViews) {
      await setPose(page, POSES.default);
      await page.evaluate(() => window.__calibration.grab());
    }
    await measureSky(page, result.tag, result);
    if (!skipPlants) await measurePlants(page, result.tag, result);
    result.seconds = +((Date.now() - startedAt) / 1000).toFixed(1);
    results.push(result);
  }
  return results;
};

const format = (value, digits = 3) => (Number.isFinite(value) ? value.toFixed(digits) : '   -  ');
const verdict = (value, [low, high]) => (Number.isFinite(value) && value >= low && value <= high ? '✓' : '✗');
/** 投影比：同一批像素，被乔木遮住时与无遮挡时的平均亮度之比。 */
const shadowRatio = (view) => (view?.shadow.n ? view.shadow.mean / view.shadowLit.mean : NaN);
const pureShadowRatio = (view) => (view?.pure.n ? view.pure.mean / view.pureLit.mean : NaN);

/** 七项里过了几项，以及逐项的判定。 */
const judge = (result) => {
  const t2BR = result.t2 ? (result.t2.rgb[2] - result.t2.rgb[0]) / 255 : NaN;
  const sunlit = result.pool?.sunlit ?? null;
  const shaded = result.pool?.shaded ?? null;
  const shadowView = sunlit && shaded ? ((shaded.shadow.n ?? 0) >= (sunlit.shadow.n ?? 0) ? 'shaded' : 'sunlit') : null;
  const values = {
    t1: result.t1?.luma,
    t2Luma: result.t2?.luma, t2Sat: result.t2?.sat, t2BR,
    t3: result.t3?.peakLuma,
    t4P10: result.t4?.p10, t4P90: result.t4?.p90, t4Hot: result.t4?.above097,
    t5SunlitP10: sunlit?.crown.p10, t5SunlitMean: sunlit?.crown.mean,
    t5ShadedP10: shaded?.crown.p10, t5ShadedMean: shaded?.crown.mean,
    t6: shadowView ? shadowRatio(result.pool[shadowView]) : NaN,
    t6Pure: shadowView ? pureShadowRatio(result.pool[shadowView]) : NaN,
    t5FoliageSunlitP10: sunlit?.foliage.p10, t5FoliageSunlitMean: sunlit?.foliage.mean,
    t5FoliageShadedP10: shaded?.foliage.p10, t5FoliageShadedMean: shaded?.foliage.mean,
    t7: result.t7?.mean,
  };
  const passes = {
    T1: verdict(values.t1, TARGETS.t1) === '✓',
    T2: verdict(values.t2Luma, TARGETS.t2Luma) === '✓' && verdict(values.t2Sat, TARGETS.t2Sat) === '✓' && verdict(values.t2BR, TARGETS.t2BR) === '✓',
    T3: verdict(values.t3, TARGETS.t3) === '✓',
    T4: verdict(values.t4P10, TARGETS.t4P10) === '✓' && verdict(values.t4P90, TARGETS.t4P90) === '✓' && verdict(values.t4Hot, TARGETS.t4Hot) === '✓',
    T5: verdict(values.t5SunlitP10, TARGETS.t5P10) === '✓' && verdict(values.t5SunlitMean, TARGETS.t5Mean) === '✓'
      && verdict(values.t5ShadedP10, TARGETS.t5P10) === '✓' && verdict(values.t5ShadedMean, TARGETS.t5Mean) === '✓',
    T6: verdict(values.t6, TARGETS.t6) === '✓',
    T7: verdict(values.t7, TARGETS.t7) === '✓',
  };
  return { ...values, shadowView, passes, passed: Object.values(passes).filter(Boolean).length };
};

/** 报表里一行的名字：形态名，扫描时再带上方案名。 */
const rowLabel = (result) => (result.variant ? `${PROFILE_LABEL[result.profile]}·${result.variant}` : (PROFILE_LABEL[result.profile] ?? result.profile));

const printReport = (report) => {
  const lines = [];
  const first = report.profiles[0];
  lines.push(`画面标定 · 真实编辑器页 · ${report.gpu}`);
  lines.push(`画布 ${first.info.size.join('×')} · 视场 ${first.info.fov}° · 曝光 ${first.info.exposure} · 太阳 ${first.info.sunIntensity} · 探针 ${first.info.skyProbeIntensity}`
    + ` · 云量 ${first.info.coverage} · 云底亮度 ${first.info.skyLightScale} · powder ${first.info.powderScale} · 地面反照率 ${first.info.groundAlbedo}`);
  if (Object.keys(report.override).length > 0) lines.push(`页内临时覆盖：${JSON.stringify(report.override)}`);
  for (const result of report.profiles) {
    if (!result.variant) continue;
    lines.push(`  ${rowLabel(result)}：曝光 ${result.info.exposure} · 太阳 ${result.info.sunIntensity} · 探针 ${result.info.skyProbeIntensity} · 云量 ${result.info.coverage}`
      + ` · 云底亮度 ${result.info.skyLightScale} · powder ${result.info.powderScale} · 地面反照率 ${result.info.groundAlbedo} · 空气透视 ${result.info.aerialOpacity} · 远场收敛 ${result.info.farFadeRange.join('–')} m`);
  }
  lines.push('（亮度为显示域 0–1；云像素＝云覆盖缓冲 alpha>0.5；T5 取十件汇总，T6 取乔木汇总里投影像素多的那一侧；量测时云场冻结）');
  lines.push(`${'形态'.padEnd(13)}| ${'T1 受光草坪'.padEnd(20)}| ${'T2 晴空 亮度/饱和/B−R'.padEnd(28)}| ${'T3 地平线峰值'.padEnd(13)}| ${'T4 云 p10 / p90 / >0.97'.padEnd(28)}| ${'T5 冠层 p10 / 均值（受光 | 背光）'.padEnd(34)}| ${'T6 投影比'.padEnd(10)}| ${'T7 云量'.padEnd(9)}| 七项`);
  for (const result of report.profiles) {
    const values = judge(result);
    const cell = (value, target, digits) => `${format(value, digits)} ${verdict(value, target)}`;
    lines.push(
      `${(result.variant ? `${PROFILE_LABEL[result.profile]}·${result.variant}` : (PROFILE_LABEL[result.profile] ?? result.profile)).slice(0, 24).padEnd(9)}| `
      + `${result.t1 ? `${cell(values.t1, TARGETS.t1)} (${result.t1.rgb.join(',')})` : format(values.t1)}`.padEnd(20)
      + '| '
      + `${[cell(values.t2Luma, TARGETS.t2Luma), cell(values.t2Sat, TARGETS.t2Sat), cell(values.t2BR, TARGETS.t2BR, 2)].join(' / ').padEnd(28)}| `
      + `${cell(values.t3, TARGETS.t3).padEnd(13)}| `
      + `${[cell(values.t4P10, TARGETS.t4P10), cell(values.t4P90, TARGETS.t4P90), cell(values.t4Hot, TARGETS.t4Hot)].join(' / ').padEnd(28)}| `
      + `${`${cell(values.t5SunlitP10, TARGETS.t5P10)} / ${cell(values.t5SunlitMean, TARGETS.t5Mean)} | ${cell(values.t5ShadedP10, TARGETS.t5P10)} / ${cell(values.t5ShadedMean, TARGETS.t5Mean)}`.padEnd(34)}| `
      + `${`${cell(values.t6, TARGETS.t6)}${values.shadowView ? `（${values.shadowView === 'shaded' ? '背光机位' : '受光机位'}）` : ''}`.padEnd(10)}| `
      + `${Number.isFinite(values.t7) ? `${(100 * values.t7).toFixed(1)}% ${verdict(values.t7, TARGETS.t7)}` : format(values.t7)}`.padEnd(9)
      + `| ${values.passed}/${7 - (skipPlants ? 2 : 0)}${skipPlants ? '（未量植被，T5、T6 不计）' : ''}`,
    );
  }
  for (const result of report.profiles) {
    if (!result.t7) continue;
    lines.push(`  ${rowLabel(result)} T7 分仰角：${result.t7.directions.length} 个方向，`
      + result.t7.byElevation.map((entry) => `${entry.elevation}° → ${(100 * entry.fraction).toFixed(1)}%`).join('，'));
    if (result.t3) lines.push(`  ${rowLabel(result)} T3：峰值在第 ${result.t3.peakRow} 行（亮度 ${format(result.t3.peakLuma)}），地平线在第 ${format(result.t3.horizonRow, 1)} 行`);
    if (result.viewCloud) {
      lines.push(`  ${rowLabel(result)} 编辑器机位的云量（同一口径，只作参考）：${Object.entries(result.viewCloud)
        .map(([name, entry]) => `${name} ${(100 * entry.fraction).toFixed(1)}%`).join('，')}`);
    }
  }
  for (const result of report.profiles) {
    if (!result.pool) continue;
    const sunlit = result.pool.sunlit; const shaded = result.pool.shaded;
    const view = (shaded.shadow.n ?? 0) >= (sunlit.shadow.n ?? 0) ? '背光机位' : '受光机位';
    lines.push(`  ${rowLabel(result)} 参考：冠层去掉枝干后 p10 / 均值 受光 ${format(sunlit.foliage.p10)} / ${format(sunlit.foliage.mean)}（${sunlit.foliage.n}）`
      + ` 背光 ${format(shaded.foliage.p10)} / ${format(shaded.foliage.mean)}（${shaded.foliage.n}）；纯投影比（${view}，去掉叶幕盖住的像素）`
      + ` ${format(judge(result).t6Pure)}（${(shaded.shadow.n ?? 0) >= (sunlit.shadow.n ?? 0) ? shaded.pure.n : sunlit.pure.n} 像素）`);
  }
  for (const result of report.profiles) {
    if (!result.plants) continue;
    lines.push(`  ${rowLabel(result)} 逐件（株高 m；冠层 p10 / 均值（像素数）rgb 近白占比·近黑占比；投影亮度 / 无遮挡（像素数））：`);
    for (const entry of result.plants) {
      const part = (view) => `${format(entry[view].crown.p10)} / ${format(entry[view].crown.mean)}（${entry[view].crown.n}）rgb(${entry[view].crownRgb.join(',')})`
        + ` 近白 ${(100 * entry[view].whiteShare).toFixed(0)}% 近黑 ${(100 * entry[view].blackShare).toFixed(0)}% 去枝干 ${format(entry[view].foliage.p10)} / ${format(entry[view].foliage.mean)}`;
      const shadow = (view) => (entry[view].shadow.n
        ? `${format(entry[view].shadow.mean)} / ${format(entry[view].shadowLit.mean)}（${entry[view].shadow.n}）纯 ${format(entry[view].pure.n ? entry[view].pure.mean / entry[view].pureLit.mean : NaN)}（${entry[view].pure.n}）`
        : '-');
      lines.push(`    ${`${entry.group} ${entry.label}`.padEnd(8)} ${String(entry.height).padEnd(6)} 受光 ${part('sunlit')} ｜ 背光 ${part('shaded')} ｜ 投影 受光 ${shadow('sunlit')} 背光 ${shadow('shaded')}`);
    }
  }
  console.log(lines.join('\n'));
};

const run = async () => {
  const browser = await chromium.launch({
    headless: false,
    args: [
      '--window-size=1936,1096',
      '--disable-background-timer-throttling',
      '--disable-backgrounding-occluded-windows',
      '--disable-renderer-backgrounding',
    ],
  });
  const consoleEntries = [];
  const watch = (page) => {
    page.on('console', (message) => {
      if ((message.type() === 'error' || message.type() === 'warning') && !message.text().includes('willReadFrequently')) {
        consoleEntries.push(`${message.type()}: ${message.text()}`);
      }
    });
    page.on('pageerror', (error) => consoleEntries.push(`pageerror: ${error.message}`));
  };
  try {
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    // 资源表默认只留 250 条，编辑器页的模块数远不止；按地址找模块要靠它。
    await context.addInitScript(() => { performance.setResourceTimingBufferSize(20000); });
    const page = await context.newPage();
    page.setDefaultTimeout(120_000);
    watch(page);
    await page.goto(`${base}?parkTestMode=1`, { waitUntil: 'domcontentloaded', timeout: 120_000 });
    await page.waitForFunction(() => Boolean(window.__PARK_EDITOR_DEV__), null, { timeout: 60_000 });
    const readyState = await page.evaluate(() => Promise.race([
      window.__PARK_EDITOR_DEV__.whenAtmosphereReady(),
      new Promise((resolve) => setTimeout(() => resolve('timeout'), 180_000)),
    ]));
    if (readyState !== 'ready') {
      throw new Error(`大气没有就绪：${JSON.stringify(await page.evaluate(() => window.__PARK_EDITOR_DEV__.getAtmosphereSnapshot()))}`);
    }
    // 风动冻结、参考网格隐藏：量的与看的都是纯世界画面。
    await page.evaluate(() => window.__PARK_EDITOR_DEV__.setMaterialTime(0));
    const moduleUrl = await storeModuleUrl(page);
    await page.evaluate(async (url) => {
      const { useEditorStore } = await import(/* @vite-ignore */ url);
      if (useEditorStore.getState().project.grid.visible) useEditorStore.getState().toggleGrid();
    }, moduleUrl);
    const info = await page.evaluate(installCalibration, { override });
    if (info.snapshot.software) throw new Error(`检测到软件渲染器，标定要在真实 GPU 上做：${info.snapshot.rendererName}`);
    const gpu = await page.evaluate(() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      const extension = gl?.getExtension('WEBGL_debug_renderer_info');
      return gl && extension ? String(gl.getParameter(extension.UNMASKED_RENDERER_WEBGL)) : info.snapshot.rendererName;
    });

    const report = { label, base, override, gpu, profiles: [] };
    if (sweep.length > 0) {
      for (const profile of profiles) report.profiles.push(...await measureSweep(page, profile));
    } else {
      for (const profile of profiles) report.profiles.push(await measureProfile(page, profile));
    }

    // 两种形态的并排对照与逐像素差。
    report.comparisons = [];
    if (profiles.length === 2 && sweep.length === 0) {
      const names = ['default', 't2-sky', 't3-horizon', 't4-sky', ...VIEW_POSES.map((pose) => pose.name)];
      for (const name of names) {
        const files = profiles.map((profile) => `${name}-${profile}.png`);
        if (files.some((file) => !existsSync(join(out, file)))) continue;
        const entries = profiles.map((profile, index) => ({
          url: readPng(files[index]),
          label: `${name} · ${PROFILE_LABEL[profile] ?? profile}${overrideText(report.override)}`,
        }));
        const composed = await page.evaluate((items) => window.__calibration.compose(items), entries);
        writePng(composed.png, `compare-${name}.png`);
        report.comparisons.push({ name, ...composed.difference });
      }
    }

    // 扫描恰好两个方案、一种形态时：同一机位、同一冻结云场下两张图并排，留给审图对照。
    if (sweep.length === 2 && profiles.length === 1) {
      const names = ['default', 't2-sky', 't3-horizon', 't4-sky', 't7-sheet', ...VIEW_POSES.map((pose) => pose.name)];
      for (const name of names) {
        const files = sweep.map((variant) => `${name}-${profiles[0]}-${variant.name}.png`);
        if (files.some((file) => !existsSync(join(out, file)))) continue;
        const entries = files.map((file, index) => ({ url: readPng(file), label: `${name} · ${sweep[index].name}` }));
        const composed = await page.evaluate((items) => window.__calibration.compose(items), entries);
        writePng(composed.png, `compare-${name}.png`);
        report.comparisons.push({ name, ...composed.difference });
      }
    }

    // 连续渲染（不带测试开关）的默认画面：用户在有真实 GPU 的机器上实际看到的那一路。
    if (profiles.includes('production') && !skipViews) {
      // 另开一个浏览器上下文：同一上下文里的第二个页面会读到前一个页面的自动保存记录、弹出恢复点对话框挡住画面。
      const liveContext = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
      const live = await liveContext.newPage();
      watch(live);
      await live.goto(base, { waitUntil: 'domcontentloaded', timeout: 120_000 });
      await live.waitForFunction(() => Boolean(window.__PARK_EDITOR_DEV__), null, { timeout: 60_000 });
      const liveState = await live.evaluate(() => Promise.race([
        window.__PARK_EDITOR_DEV__.whenAtmosphereReady(),
        new Promise((resolve) => setTimeout(() => resolve('timeout'), 180_000)),
      ]));
      if (liveState !== 'ready') throw new Error(`连续渲染的页面大气没有就绪：${liveState}`);
      await live.evaluate(() => window.__PARK_EDITOR_DEV__.setMaterialTime(0));
      await live.waitForTimeout(3000);
      await live.locator('#viewport canvas').screenshot({ path: join(out, 'continuous-default.png') });
      await liveContext.close();
    }

    report.console = consoleEntries;
    writeFileSync(join(out, 'metrics.json'), JSON.stringify(report, null, 2));
    printReport(report);
    for (const entry of report.comparisons) {
      console.log(`对照 ${entry.name}：并排两张图逐像素平均差 ${entry.meanAbs}（0–255），差超过 8 的像素占 ${(100 * entry.changedShare).toFixed(1)}%`);
    }
    console.log(`输出：${out}`);
    console.log(`控制台错误/警告：${consoleEntries.length}`);
    for (const entry of consoleEntries.slice(0, 10)) console.log(`   ${entry.slice(0, 300)}`);
  } finally {
    await browser.close();
  }
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
