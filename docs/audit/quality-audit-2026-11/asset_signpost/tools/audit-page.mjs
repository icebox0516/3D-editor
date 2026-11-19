// R-asset_signpost 近景身份/结构基线取证页（质量审计 2026-11——无 Spec + 无专属
// 近景帧双缺补口）。环境 = 产品同源复刻（docs/audit/quality-audit-2026-11/parkbench/
// verify-page.mjs 同源：setupSkyEnvironment day 预设 PMREM IBL 0.15 + 太阳平行光
// Renderer.ts:1121-1141 逐位 + 地面/5m 产品网格 + 审计 1m 网格）——金属件
// metalness 0.75/0.85 依赖 IBL，缺环境会误判发黑。单 Mesh 直挂 build() 产物。
import * as THREE from 'three';
import { build, meta } from '/src/runtime/procedural/assets/signpost.asset';
import { setupSkyEnvironment, createRendererPmremFactory, defaultSkyCoreFactory } from '/src/runtime/environment/environmentSetup';
import { environmentPresetOf } from '/src/runtime/environment/environmentPresets';
import { sunDirectionOf, DAY_SUN_ELEVATION_DEG, DAY_SUN_AZIMUTH_DEG, LEGACY_SUN_DISTANCE } from '/src/runtime/environment/sunDirection';

const issues = [];
const W = 1280;
const H = 800;

// 机位表：牌面朝 +Z（近景 3/4 从 +X+Z 象限）；太阳方位 53.1°（+X+Z）⇒ 顺光侧
const VIEWS = {
  'near-34': { fov: 42, pos: [1.35, 1.75, 1.6], look: [0, 1.25, 0] }, // 身份近景 3/4
  'face-macro': { fov: 34, pos: [0.0, 1.87, 1.05], look: [0, 1.9, 0.03] }, // 牌面正对（天底版）
  'face-macro-down': { fov: 34, pos: [0.0, 2.75, 1.15], look: [0, 1.83, 0.03] }, // 牌面正对俯角（暗地底——比例/蓝带测量主位）
  'measure-ortho': { fov: 20, pos: [0.0, 1.02, 6.0], look: [0, 1.02, 0] }, // 近正交正面全高（暗背板——比例/标高测量主位，审计辅助件）
  'front-elev': { fov: 40, pos: [0, 1.1, 3.4], look: [0, 1.05, 0] }, // 正立面全高
  'side-elev': { fov: 40, pos: [3.4, 1.15, 0.02], look: [0, 1.02, 0] }, // 侧立面 + 1m 网格标高
  'context-8m': { fov: 45, pos: [5.05, 2.2, 6.15], look: [0, 1.0, 0] }, // 8m 级语境
  'backlit-34': { fov: 42, pos: [-1.35, 1.75, -1.6], look: [0, 1.25, 0] }, // 逆光 3/4（背面=无牌面侧）
};

function makeGrid(size, divisions, major, minor) {
  const g = new THREE.GridHelper(size, divisions, major, minor);
  const m = g.material;
  m.transparent = true;
  m.opacity = 0.45;
  m.depthWrite = false;
  m.polygonOffset = true;
  m.polygonOffsetFactor = -1;
  m.polygonOffsetUnits = -1;
  g.position.y = 0.02;
  return g;
}

async function main() {
  const canvas = document.createElement('canvas');
  document.body.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.debug.onShaderError = (gl, program, glVs, glFs) => {
    issues.push(`onShaderError: vs=${gl.getShaderInfoLog(glVs) ?? ''} fs=${gl.getShaderInfoLog(glFs) ?? ''}`);
  };
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 5000);
  const envGroup = new THREE.Group();
  scene.add(envGroup);

  const preset = environmentPresetOf('day');
  const skyEnv = setupSkyEnvironment({
    scene, envGroup, preset,
    createSky: defaultSkyCoreFactory,
    createPmrem: createRendererPmremFactory(renderer),
  });
  const sunDir = skyEnv.mode === 'sky' ? skyEnv.sky.sunDirection : sunDirectionOf(DAY_SUN_ELEVATION_DEG, DAY_SUN_AZIMUTH_DEG);
  const sun = new THREE.DirectionalLight(preset.sun.color, preset.sun.intensity);
  sun.position.set(sunDir.x * LEGACY_SUN_DISTANCE, sunDir.y * LEGACY_SUN_DISTANCE, sunDir.z * LEGACY_SUN_DISTANCE);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -160; sun.shadow.camera.right = 160;
  sun.shadow.camera.top = 160; sun.shadow.camera.bottom = -160;
  sun.shadow.camera.near = 1; sun.shadow.camera.far = 400;
  sun.shadow.bias = -0.0004;
  envGroup.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(2000, 2000),
    new THREE.MeshStandardMaterial({ color: preset.groundColor, roughness: 0.95, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  envGroup.add(ground);
  envGroup.add(makeGrid(2000, 400, preset.gridMajor, preset.gridMinor));
  const auditGrid = makeGrid(10, 10, 0x5d89a6, 0x5d89a6);
  auditGrid.position.y = 0.021;
  envGroup.add(auditGrid);
  // 审计辅助暗背板（非产品——measure-ortho 帧 white/sky 对比度位：牌面白色对亮天空
  // 在任何平视机位均低反差，背板使牌面各部件全高反差可测）
  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 3.2),
    new THREE.MeshStandardMaterial({ color: 0x404448, roughness: 0.95, metalness: 0 }),
  );
  backdrop.position.set(0, 1.6, -1.5);
  envGroup.add(backdrop);

  // 构建计时 + 确定性 + 结构账
  const t0 = performance.now();
  const src = build();
  const coldBuildMs = performance.now() - t0;
  const t1 = performance.now();
  const src2 = build();
  const warmBuildMs = performance.now() - t1;
  const attrs = ['position', 'normal', 'uv'];
  let rebuildIdentical = true;
  for (const name of attrs) {
    const a = src.geometry.getAttribute(name);
    const b = src2.geometry.getAttribute(name);
    if (!a || !b || a.array.length !== b.array.length || a.array.some((v, i) => v !== b.array[i])) rebuildIdentical = false;
  }
  src2.geometry.dispose();
  for (const m of src2.material) m.dispose();
  src.geometry.computeBoundingBox();
  const bb = src.geometry.boundingBox;

  const mesh = new THREE.Mesh(src.geometry, src.material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  scene.add(mesh);

  let lastInfo = null;
  const setView = (name) => {
    const v = VIEWS[name];
    if (!v) return `unknown view: ${name}`;
    camera.fov = v.fov;
    camera.position.set(...v.pos);
    camera.lookAt(...v.look);
    camera.updateProjectionMatrix();
    renderer.info.reset();
    renderer.render(scene, camera);
    lastInfo = {
      view: name,
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      programs: renderer.info.programs?.length ?? -1,
    };
    return true;
  };
  for (const name of Object.keys(VIEWS)) setView(name); // 预热（shader 编译进预热）

  window.__spAudit = {
    ready: true,
    canvas: { w: canvas.width, h: canvas.height },
    webgl2: renderer.capabilities.isWebGL2 === true,
    env: { mode: skyEnv.mode, preset: 'day', iblIntensity: scene.environmentIntensity },
    meta: { id: meta.id, name: meta.name, taxonomy: meta.taxonomy, presets: meta.presets, proceduralProfile: meta.proceduralProfile },
    build: {
      coldMs: Math.round(coldBuildMs * 100) / 100,
      warmMs: Math.round(warmBuildMs * 100) / 100,
      rebuildIdentical,
      groups: src.geometry.groups.length,
      triangles: src.geometry.index.count / 3,
      positions: src.geometry.getAttribute('position').count,
      boundingBox: bb
        ? { min: [bb.min.x, bb.min.y, bb.min.z].map((n) => Math.round(n * 1e4) / 1e4), max: [bb.max.x, bb.max.y, bb.max.z].map((n) => Math.round(n * 1e4) / 1e4) }
        : null,
      materials: src.material.map((m) => ({
        color: `#${m.color.getHexString()}`,
        metalness: m.metalness,
        roughness: m.roughness,
        cacheKey: m.customProgramCacheKey?.() ?? null,
      })),
      distinctCacheKeys: [...new Set(src.material.map((m) => m.customProgramCacheKey?.() ?? null))],
    },
    views: Object.keys(VIEWS),
    setView,
    get lastInfo() { return lastInfo; },
    get issues() { return issues; },
    get glError() { return renderer.getContext().getError(); },
  };
}
main().catch((err) => {
  window.__spAudit = { ready: true, failed: String(err?.stack ?? err) };
});
