/**
 * 写字楼资产视觉探针（临时 DEV 取证页——中国大城市写字楼 4 资产任务用，任务
 * 收尾由主代理删除；vehicleProbe.ts 同构）：生产链装配（createProjectBase
 * 晴天环境 + createProjectAtmosphere 合成出帧，地面走工程默认铺装
 * concrete-slab）+ 四资产两排（默认卡一排 / 对照卡一排——smoke/champagne/
 * white/grey），几何走 buildAssetGeometry + 材质走 createArtifactMaterials
 * （与 worker/渲染端同一注册表路径，缩略图/放置链同源）；query/evaluate 双
 * 通道相机取景：`?v=<view>` 首帧即取景，`window.__probe.setView(name)` 免
 * 重载切换（Playwright 逐帧截图）。
 */
import * as THREE from 'three';
import { materialClock } from '../assets/materialClock';
import { ASSET_CATALOG, morphSeedOf } from '../assets/catalog';
import { buildAssetGeometry } from '../assets/geometryRegistry';
import { geometryDataToBuffer } from '../assets/geometryData';
import { createArtifactMaterials, type ArtifactMaterials } from '../assets/materialRegistry';
import { DEFAULT_SITE } from '../domain/project';
import { createProjectBase, type ProjectBase } from '../runtime/projectBase';
import { createProjectAtmosphere, detectSoftwareRenderer, type ProjectAtmosphere } from '../runtime/projectAtmosphere';
import { chooseAtmosphereProfile } from '../runtime/atmosphereProfile';

/** 四资产与两排卡位（id → 默认卡 / 对照卡）。 */
const PROBE_ASSETS = [
  { id: 'asset_office_glass_tower', altPreset: 'smoke' },
  { id: 'asset_office_ribbed_tower', altPreset: 'champagne' },
  { id: 'asset_office_band_block', altPreset: 'white' },
  { id: 'asset_office_podium_complex', altPreset: 'grey' },
] as const;

const ROW_SPACING = 90;
const ROW_B_OFFSET_Z = -70;

interface ProbeSpot {
  assetId: string;
  preset: string;
  x: number;
  z: number;
}

/** 两排八栋 + dusk 取证位：行 A 默认卡（z=0）、行 B 对照卡（z=-70）、行 A 第
 * 五列玻璃塔 dusk 卡（二轮取证位——间距 90 顺延 x=360），朝向一致。 */
const SPOTS: readonly ProbeSpot[] = [
  ...PROBE_ASSETS.flatMap((asset, index) => [
    { assetId: asset.id, preset: 'default', x: index * ROW_SPACING, z: 0 },
    { assetId: asset.id, preset: asset.altPreset, x: index * ROW_SPACING, z: ROW_B_OFFSET_Z },
  ]),
  { assetId: 'asset_office_glass_tower', preset: 'dusk', x: 4 * ROW_SPACING, z: 0 },
];

const VIEWS: Record<string, { pos: [number, number, number]; target: [number, number, number] }> = {
  // 全景斜俯 45°（两排尽收）。
  overview: { pos: [135, 210, 330], target: [135, 40, -30] },
  // 近距低角仰视塔身（看幕墙分格——行 A 玻璃幕墙塔楼）。
  facade: { pos: [30, 10, 55], target: [0, 44, 0] },
  // 转角棱线特写（行 A 玻璃幕墙塔楼 +Z/+X 角）。
  corner: { pos: [38, 11, 34], target: [16, 34, 15] },
  // 街面人视高 1.7m 看天际线（沿行 A 屋檐线望向行 B）。
  street: { pos: [18, 1.7, 26], target: [150, 58, -34] },
};
// 行 B 对照卡四视图（同机位关系平移到 z=-70 排）。
VIEWS.overviewB = { pos: [135, 210, -30], target: [135, 40, -100] };
VIEWS.facadeB = { pos: [30, 10, -15], target: [0, 44, -70] };
VIEWS.cornerB = { pos: [38, 11, -36], target: [16, 34, -55] };
VIEWS.streetB = { pos: [18, 1.7, -44], target: [150, 58, -104] };
// 二轮取证视图：大堂段（y≈2m 人视看 0–6m 通高玻璃）、竖纹塔近距、板楼正面
// 近距（验窗台 0.9/带高 2.1/1.2m 竖分格）。
VIEWS.lobby = { pos: [8, 2.0, 32], target: [0, 3.5, 15] };
VIEWS.ribbedNear = { pos: [112, 12, 50], target: [90, 48, 14] };
VIEWS.bandNear = { pos: [196, 10, 34], target: [180, 22, 7.5] };
// 三轮取证视图：dusk 卡近距（行 A 第五列 x=360）、裙楼综合体近距（行 A
// x=270）、玻璃塔远距（roof 设备/桅杆剪影 + 屋面砖格远读向）。
VIEWS.duskNear = { pos: [400, 14, 58], target: [360, 46, 0] };
VIEWS.podiumNear = { pos: [312, 9, 54], target: [270, 28, 4] };
VIEWS.glassFar = { pos: [60, 24, 150], target: [0, 40, 0] };

function main(): void {
  const root = document.querySelector<HTMLElement>('#probe-root');
  const hud = document.querySelector<HTMLElement>('#probe-hud');
  if (!root || !hud) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 2_000_000);
  const renderer = new THREE.WebGLRenderer({ antialias: false, stencil: false, depth: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  root.appendChild(renderer.domElement);

  const projectBase: ProjectBase = createProjectBase({
    site: { ...DEFAULT_SITE },
    environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
    // 地面铺装用工程默认（domain/project.DEFAULT_GROUND_PRESET 同值）。
    ground: { preset: 'concrete-slab', seed: 1001 },
  });
  scene.add(projectBase.group);

  const buildingsGroup = new THREE.Group();
  buildingsGroup.name = 'probe-buildings';
  scene.add(buildingsGroup);
  const bundles: ArtifactMaterials[] = [];
  const meshes: THREE.Mesh[] = [];
  for (const spot of SPOTS) {
    const entry = ASSET_CATALOG.find((candidate) => candidate.id === spot.assetId);
    if (!entry) throw new Error(`probe: 未知资产 ${spot.assetId}`);
    const artifact = buildAssetGeometry({
      assetId: spot.assetId, preset: spot.preset, level: 'high', seed: morphSeedOf(spot.assetId, 0),
    });
    const geometry = geometryDataToBuffer(artifact.geometry);
    geometry.computeBoundingBox();
    const bundle = createArtifactMaterials({
      id: artifact.id, role: artifact.role, assetId: spot.assetId, preset: spot.preset, level: 'high',
    });
    bundles.push(bundle);
    const mesh = new THREE.Mesh(geometry, bundle.materials);
    mesh.name = `${spot.assetId}:${spot.preset}`;
    // 取证钩子（临时）：捕获玻璃塔 default 卡 0 号材质编译期 fragment 源与
    // uniform 快照，定位 shader 落地问题（只挂第一栋，避免被后续覆盖）。
    if (spot.assetId === 'asset_office_glass_tower' && spot.preset === 'default') {
      const facadeMaterial = (mesh.material as THREE.Material[])[0] as THREE.Material & {
        onBeforeCompile: (shader: { fragmentShader: string; uniforms: Record<string, unknown> }) => void;
      };
      const originalHook = facadeMaterial.onBeforeCompile;
      facadeMaterial.onBeforeCompile = (shader) => {
        originalHook.call(facadeMaterial, shader);
        (window as unknown as { __probeFrag?: string }).__probeFrag = shader.fragmentShader;
        // 活体 uniform 引用（取证实验用——同对象引用，改 value 即时生效）。
        (window as unknown as { __probeFacadeUniforms?: Record<string, { value: unknown }> }).__probeFacadeUniforms =
          shader.uniforms as Record<string, { value: unknown }>;
        (window as unknown as { __probeUniforms?: Record<string, unknown> }).__probeUniforms = {
          uClosureRate: (shader.uniforms as Record<string, { value: unknown }>).uClosureRate?.value,
          uGlassTint: String((shader.uniforms as Record<string, { value: THREE.Color }>).uGlassTint?.value?.getHexString?.()),
          uLitRate: (shader.uniforms as Record<string, { value: unknown }>).uLitRate?.value,
        };
      };
    }
    mesh.position.set(spot.x, 0, spot.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    buildingsGroup.add(mesh);
    meshes.push(mesh);
  }

  const applySize = (instance: ProjectAtmosphere | null) => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    instance?.setSize(w, h);
  };
  // 尺寸（含像素比）须在建大气实例前设好——它按 drawing buffer 大小建合成器缓冲（benchmark 同序）。
  applySize(null);

  const atmosphere: ProjectAtmosphere = createProjectAtmosphere({
    renderer,
    scene,
    camera,
    base: projectBase,
    profile: chooseAtmosphereProfile({ renderMode: 'continuous', frozen: false, software: detectSoftwareRenderer(renderer).software }),
    renderMode: 'continuous',
  });
  window.addEventListener('resize', () => applySize(atmosphere));

  const setView = (name: string): boolean => {
    const view = VIEWS[name];
    if (!view) return false;
    camera.position.set(...view.pos);
    camera.lookAt(...view.target);
    hud.textContent = `view: ${name}`;
    return true;
  };
  const params = new URLSearchParams(window.location.search);
  setView(params.get('v') ?? 'overview');
  (window as { __probe?: unknown }).__probe = {
    setView,
    views: Object.keys(VIEWS),
    bounds: meshes.map((mesh) => {
      const box = mesh.geometry.boundingBox!;
      return { id: mesh.name, min: box.min.toArray(), max: box.max.toArray() };
    }),
    // 取证辅助：八栋包围盒中心按当前相机投影到屏幕像素（四资产可见性证据）。
    projectCenters: () => {
      const projected = new THREE.Vector3();
      return meshes.map((mesh) => {
        const center = mesh.geometry.boundingBox!.getCenter(new THREE.Vector3()).add(mesh.position);
        projected.copy(center).project(camera);
        return {
          id: mesh.name,
          x: Math.round((projected.x * 0.5 + 0.5) * window.innerWidth),
          y: Math.round((-projected.y * 0.5 + 0.5) * window.innerHeight),
          inFrontOfCamera: projected.z < 1,
        };
      });
    },
    // 取证辅助：世界坐标点表 → 屏幕像素坐标（像素取证的反投影基准，metrics 脚本消费）。
    projectPoints: (points: [number, number, number][]) => {
      const projected = new THREE.Vector3();
      return points.map((point) => {
        projected.set(point[0], point[1], point[2]).project(camera);
        return {
          x: Math.round((projected.x * 0.5 + 0.5) * window.innerWidth),
          y: Math.round((-projected.y * 0.5 + 0.5) * window.innerHeight),
          inFrontOfCamera: projected.z < 1,
        };
      });
    },
  };

  // 取证钩子（临时）：质感设计探索用——主代理经 Playwright 在运行时替换材质
  // onBeforeCompile 做 shader 原型（产品源码不动，定稿后交 builder 移植）。
  (window as unknown as { __probeDebug?: unknown }).__probeDebug = {
    THREE, scene, camera, renderer, atmosphere, meshes, bundles,
  };

  let frames = 0;
  let last = 0;
  const loop = (now: number): void => {
    const deltaSeconds = last === 0 ? 0 : (now - last) / 1000;
    last = now;
    materialClock.update(now / 1000);
    atmosphere.render(deltaSeconds);
    frames += 1;
    if (frames === 12) document.querySelector('[data-testid="probe-ready"]')?.removeAttribute('hidden');
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

main();
