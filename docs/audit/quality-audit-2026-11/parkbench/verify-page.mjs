// 质量审计 2026-11 · asset_parkbench 近景身份/材质终验模块（Vite dev 服务）。
// 环境 = 产品同源复刻（不另造灯光口径——金属 metalness 0.8 依赖 IBL，缺环境会误判发黑）：
//   - setupSkyEnvironment day 预设（PMREM IBL intensity 0.15 + displaySky）——
//     src/runtime/environment/environmentSetup.ts:101（Renderer.applyEnvironment 同调用面）
//   - 太阳平行光（sky.sunDirection × LEGACY_SUN_DISTANCE、2048/±160/1/400/bias -0.0004）
//     —— Renderer.ts:1121-1141 逐位
//   - 地面 makeGroundMaterial 语义（roughness .95 / polygonOffset 1/1）——Renderer.ts:224
//     （纯构造函数 9 行，为免拖入整个 Renderer 模块就地复刻，漂移面仅颜色入参）
//   - 产品 5m 网格（GridHelper 2000/400 + 透明抬升/polygonOffset）——Renderer.ts:176-208
//     简化复刻（省 onBeforeCompile 距离衰减——12m 取景内无效应差）
//   - 审计辅助（非产品）：1m 细网格（10/10）作尺度参照，颜色区分产品网格
// 挂载 = 单 Mesh 直挂 build() 产物（产品经 InstancedAssetPool 合批——合批 draw call
// 实测 002.5 已证；本页单实例逐组 draw，材质/几何渲染面等价）。
// 视图机位表 + setView(name) 由 CDP 驱动逐帧截图；数据挂 window.__pbAudit。
import * as THREE from 'three';
import { build, meta } from '/src/runtime/procedural/assets/parkbench.asset';
import { setupSkyEnvironment, createRendererPmremFactory, defaultSkyCoreFactory } from '/src/runtime/environment/environmentSetup';
import { environmentPresetOf } from '/src/runtime/environment/environmentPresets';
import { sunDirectionOf, DAY_SUN_ELEVATION_DEG, DAY_SUN_AZIMUTH_DEG, LEGACY_SUN_DISTANCE } from '/src/runtime/environment/sunDirection';

const issues = [];
const W = 1280;
const H = 800;

// ── 机位表（fov/pos/lookAt；near-34 与 backlit-34 关于原点对称——太阳在 +X+Z 象限，
//    azimuth 53.1° ⇒ near-34 顺光、backlit-34 逆光）──────────────────────
const VIEWS = {
  'near-34': { fov: 42, pos: [1.9, 1.2, 2.1], look: [0, 0.4, 0] }, // 身份近景 3/4
  'seat-macro': { fov: 34, pos: [0.1, 1.72, 0.72], look: [0.05, 0.41, 0.02] }, // 坐板木纹俯近
  'back-macro': { fov: 36, pos: [0.35, 1.05, -1.25], look: [0, 0.62, -0.22] }, // 靠背木条 + 后仰
  'metal-macro': { fov: 33, pos: [1.02, 0.72, 0.52], look: [0.72, 0.44, 0.06] }, // 腿架/扶手金属
  'side-elev': { fov: 40, pos: [2.9, 0.55, 0.02], look: [0, 0.45, 0] }, // 侧立面（后仰角/前腿直立）
  'front-elev': { fov: 40, pos: [0, 0.55, 2.9], look: [0, 0.42, 0] }, // 正立面（4 板条排布）
  'mid-grid': { fov: 45, pos: [3.1, 1.8, 3.3], look: [0, 0.32, 0] }, // 中景 + 1m 网格尺度
  'context-12m': { fov: 45, pos: [7.6, 3.9, 8.3], look: [0, 0.3, 0] }, // 12m 级语境
  'backlit-34': { fov: 42, pos: [-1.9, 1.2, -2.1], look: [0, 0.4, 0] }, // 逆光 3/4（阴影/背光面）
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
  renderer.outputColorSpace = THREE.SRGBColorSpace; // Renderer.ts:407
  renderer.shadowMap.enabled = true; // Renderer.ts:408
  renderer.shadowMap.type = THREE.PCFShadowMap; // Renderer.ts:410
  renderer.debug.onShaderError = (gl, program, glVs, glFs) => {
    issues.push(`onShaderError: vs=${gl.getShaderInfoLog(glVs) ?? ''} fs=${gl.getShaderInfoLog(glFs) ?? ''} program=${gl.getProgramInfoLog(program) ?? ''}`);
  };

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 5000);
  const envGroup = new THREE.Group();
  scene.add(envGroup);

  // ── 产品环境（day 预设）────────────────────────────────────────
  const preset = environmentPresetOf('day');
  const skyEnv = setupSkyEnvironment({
    scene,
    envGroup,
    preset,
    createSky: defaultSkyCoreFactory,
    createPmrem: createRendererPmremFactory(renderer),
  });
  const sunDir = skyEnv.mode === 'sky' ? skyEnv.sky.sunDirection : sunDirectionOf(DAY_SUN_ELEVATION_DEG, DAY_SUN_AZIMUTH_DEG);
  const sun = new THREE.DirectionalLight(preset.sun.color, preset.sun.intensity);
  sun.position.set(sunDir.x * LEGACY_SUN_DISTANCE, sunDir.y * LEGACY_SUN_DISTANCE, sunDir.z * LEGACY_SUN_DISTANCE);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -160;
  sun.shadow.camera.right = 160;
  sun.shadow.camera.top = 160;
  sun.shadow.camera.bottom = -160;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 400;
  sun.shadow.bias = -0.0004;
  envGroup.add(sun);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(2000, 2000),
    new THREE.MeshStandardMaterial({ color: preset.groundColor, roughness: 0.95, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  envGroup.add(ground);
  envGroup.add(makeGrid(2000, 400, preset.gridMajor, preset.gridMinor)); // 产品 5m 网格
  const auditGrid = makeGrid(10, 10, 0x5d89a6, 0x5d89a6); // 审计辅助 1m 网格（非产品）
  auditGrid.position.y = 0.021;
  envGroup.add(auditGrid);

  // ── 资产构建（计时 + 确定性对账）──────────────────────────────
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
  mesh.frustumCulled = false; // 微距机位贴近包围盒，关剔除防整帧漏拍
  scene.add(mesh);

  // ── 视图驱动面（CDP 逐帧消费）────────────────────────────────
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
  // 启动预热：全部机位各渲一帧（shader 编译进预热，正式取证帧 console 干净、账目稳定）
  for (const name of Object.keys(VIEWS)) setView(name);

  window.__pbAudit = {
    ready: true,
    canvas: { w: canvas.width, h: canvas.height },
    webgl2: renderer.capabilities.isWebGL2 === true,
    env: { mode: skyEnv.mode, reason: skyEnv.mode === 'legacy' ? skyEnv.reason : undefined, preset: 'day', iblIntensity: scene.environmentIntensity },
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
  window.__pbAudit = { ready: true, failed: String(err?.stack ?? err) };
});
