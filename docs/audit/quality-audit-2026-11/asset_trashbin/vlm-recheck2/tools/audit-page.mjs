// R-asset_trashbin 独立复核取证页（渲染取证员·2——前序取证员·1 已闭合，本轮独立
// 复跑 + VLM 亲判）。环境 = 产品同源复刻（parkbench/signpost 审计页同源：day PMREM
// IBL 0.15 + 太阳平行光逐位 + 地面/5m 网格 + 审计 1m 网格）。单 Mesh 直挂 build()。
import * as THREE from 'three';
import { build, meta } from '/src/runtime/procedural/assets/trashbin.asset';
import { setupSkyEnvironment, createRendererPmremFactory, defaultSkyCoreFactory } from '/src/runtime/environment/environmentSetup';
import { environmentPresetOf } from '/src/runtime/environment/environmentPresets';
import { sunDirectionOf, DAY_SUN_ELEVATION_DEG, DAY_SUN_AZIMUTH_DEG, LEGACY_SUN_DISTANCE } from '/src/runtime/environment/sunDirection';

const issues = [];
const W = 1280;
const H = 800;

// 机位表（资产 0.9m 级：近景 1m 档；太阳方位 53.1°——near-34 顺光 / shell-b 逆光）
const VIEWS = {
  'near-34': { fov: 40, pos: [0.85, 0.78, 0.95], look: [0, 0.45, 0] }, // 身份近景 3/4
  'shell-macro': { fov: 32, pos: [0.12, 0.55, 0.86], look: [0, 0.44, 0.02] }, // 桶身正对（漆斑驳/划痕/棱）
  'shell-macro-b': { fov: 32, pos: [-0.5, 0.6, -0.72], look: [0, 0.45, 0] }, // 桶身第二方位（逆光侧）
  'inlet-macro': { fov: 30, pos: [0.02, 1.28, 0.62], look: [0, 0.855, 0.02] }, // 投口俯近（翻盖/暗腔）
  'lid-macro': { fov: 30, pos: [0.5, 1.15, 0.5], look: [0, 0.82, 0] }, // 盖近景（车削环纹）
  'side-elev': { fov: 38, pos: [1.9, 0.5, 0.02], look: [0, 0.45, 0] }, // 侧立面 + 1m 网格标高
  'context-6m': { fov: 42, pos: [3.9, 1.7, 4.5], look: [0, 0.4, 0] }, // 6m 语境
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
  const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 5000);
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

  // 构建计时 ×30 + 确定性 + 结构账
  const t = [];
  for (let i = 0; i < 30; i++) {
    const t0 = performance.now();
    const s = build();
    t.push(performance.now() - t0);
    s.geometry.dispose();
    for (const m of s.material) m.dispose();
  }
  const stat = (a) => ({ meanMs: +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(3), minMs: +Math.min(...a).toFixed(3), maxMs: +Math.max(...a).toFixed(3) });
  const src = build();
  const src2 = build();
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
  for (const name of Object.keys(VIEWS)) setView(name);

  window.__tbAudit = {
    ready: true,
    canvas: { w: canvas.width, h: canvas.height },
    webgl2: renderer.capabilities.isWebGL2 === true,
    env: { mode: skyEnv.mode, preset: 'day', iblIntensity: scene.environmentIntensity },
    meta: { id: meta.id, name: meta.name, taxonomy: meta.taxonomy, presets: meta.presets, proceduralProfile: meta.proceduralProfile },
    timings: { ...stat(t), samples: 30 },
    build: {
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
  window.__tbAudit = { ready: true, failed: String(err?.stack ?? err) };
});
