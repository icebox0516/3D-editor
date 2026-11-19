// B6-F1 整改复检出图页（渲染复检员·B6，2026-11-17）——tools/audit-page.mjs 同构派生：
// 同机位同参复现原取证全部判定帧（修复前帧保留于上级目录作对照），新增一帧
// slot-1 近景 canopy 构型帧（修复面 = 壳带几何，需近景承证构型不破）。
// 修复 = ventricosaGeometry.ts SHELL_RATIO_CAP 0.85→2.3 + 上带壳顶下限钳
// （:308/:1149-1161）——canopy 壳带收回轴顶，y 比 +37.3%→+1.4%。
import * as THREE from 'three';
import { build, meta } from '/src/runtime/procedural/assets/asset_bamboo_ventricosa.asset';
import { SPECIES_REGISTRY } from '/src/runtime/procedural/tree/speciesRegistry';
import { morphSeedOf } from '/src/domain/assets/index';
import { evaluateLodRepresentation, normalizedViewDistance } from '/src/domain/lod/lodEvaluation';

const W = 1920;
const H = 1080;
const FOV_DEG = 50;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.info.autoReset = false;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8fa8b8);
const camera = new THREE.PerspectiveCamera(FOV_DEG, W / H, 0.05, 600);

const hemi = new THREE.HemisphereLight(0xbfd4e0, 0x3a4632, 0.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2dd, 2.2);
sun.position.set(6, 9, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -20; sun.shadow.camera.right = 20;
sun.shadow.camera.top = 20; sun.shadow.camera.bottom = -20;
sun.shadow.camera.far = 80;
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(400, 400),
  new THREE.MeshStandardMaterial({ color: 0x55604a, roughness: 0.95 }),
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

let mounted = [];
function disposeAll() {
  for (const m of mounted) {
    scene.remove(m.mesh);
    m.source.geometry.dispose();
    const mat = m.source.material;
    if (Array.isArray(mat)) for (const x of mat) x.dispose(); else mat.dispose();
    m.source.customDepthMaterial?.dispose();
  }
  mounted = [];
}
function makeMesh(source) {
  const mesh = new THREE.Mesh(source.geometry, source.material);
  mesh.castShadow = true;
  if (source.customDepthMaterial) mesh.customDepthMaterial = source.customDepthMaterial;
  return mesh;
}
function mountBuild(slot, level, x = 0, z = 0) {
  const t0 = performance.now();
  const seed = morphSeedOf(meta.id, slot);
  const source = build({ seed, level, preset: 'default' });
  const dt = performance.now() - t0;
  const mesh = makeMesh(source);
  mesh.position.set(x, 0, z);
  scene.add(mesh);
  mounted.push({ mesh, source, slot, repr: level });
  return dt;
}
function mountCanopy(slot, x = 0, z = 0) {
  const t0 = performance.now();
  const seed = morphSeedOf(meta.id, slot);
  const source = SPECIES_REGISTRY.ventricosa.independentCanopy(seed, 'default');
  const dt = performance.now() - t0;
  const mesh = makeMesh(source);
  mesh.position.set(x, 0, z);
  scene.add(mesh);
  mounted.push({ mesh, source, slot, repr: 'canopy' });
  return dt;
}

const radiiCache = {};
function radiusOf(slot) {
  if (!(slot in radiiCache)) {
    const seed = morphSeedOf(meta.id, slot);
    const s = build({ seed, level: 'high' });
    s.geometry.computeBoundingSphere();
    radiiCache[slot] = s.geometry.boundingSphere.radius;
    s.geometry.dispose();
    for (const m of [].concat(s.material)) m.dispose();
    s.customDepthMaterial?.dispose();
  }
  return radiiCache[slot];
}
function placeCamera(dist, azDeg, elDeg, tx, ty, tz) {
  const az = (azDeg * Math.PI) / 180, el = (elDeg * Math.PI) / 180;
  camera.position.set(
    tx + dist * Math.cos(el) * Math.cos(az),
    ty + dist * Math.sin(el),
    tz + dist * Math.sin(az),
  );
  camera.lookAt(tx, ty, tz);
}
function lodAudit() {
  const view = {
    kind: 'perspective',
    cameraPosition: { x: camera.position.x, y: camera.position.y, z: camera.position.z },
    fovY: (FOV_DEG * Math.PI) / 180,
  };
  return mounted.map((m) => {
    const point = { x: m.mesh.position.x, y: 0.95, z: m.mesh.position.z };
    const subject = { point, radius: radiusOf(m.slot), scale: 1 };
    const metric = normalizedViewDistance(view, subject);
    const outcome = evaluateLodRepresentation({ view, subject, representations: ['high', 'mid', 'canopy'] });
    return { slot: m.slot, reprShown: m.repr, m: +metric.toFixed(2), runtimeChoice: outcome?.representation ?? outcome };
  });
}
function captureInfo() {
  renderer.info.reset();
  renderer.render(scene, camera);
  const info = renderer.info;
  return {
    calls: info.render.calls, triangles: info.render.triangles,
    lines: info.render.lines, points: info.render.points,
    geometries: info.memory.geometries, textures: info.memory.textures,
  };
}

const results = { canary: null, steps: [], info: {}, lod: {}, timings: null, notes: [] };
const STEPS = [
  // 身份基线（原帧同参——high 档零触碰的近景读位）
  ['baseline-slot0-high-4m', () => { mountBuild(0, 'high'); placeCamera(4, 35, 8, 0, 0.95, 0); }],
  ['baseline-slot1-high-4m', () => { mountBuild(1, 'high'); placeCamera(4, 35, 8, 0, 0.95, 0); }],
  // 【新增】修复面近景承证：slot-1 canopy 构型（壳带收回后管 + 壳卡构型/贴地检查）
  ['baseline-slot1-canopy-4m', () => { mountCanopy(1); placeCamera(4, 35, 8, 0, 0.95, 0); }],
  // 同机位侧向远距并排（B6-F1 主证位——修复后应左右同高）
  ['pair-high-canopy-48m', () => { mountBuild(1, 'high', -3.2, 0); mountCanopy(1, 3.2, 0); placeCamera(48, 90, 2, 0, 0.95, 0); }],
  ['pair-mid-canopy-48m', () => { mountBuild(1, 'mid', -3.2, 0); mountCanopy(1, 3.2, 0); placeCamera(48, 90, 2, 0, 0.95, 0); }],
  // 单丛 A/B 同相机（剪影像素计量位）
  ['ab-high-48m', () => { mountBuild(1, 'high'); placeCamera(48, 90, 2, 0, 0.95, 0); }],
  ['ab-canopy-48m', () => { mountCanopy(1); placeCamera(48, 90, 2, 0, 0.95, 0); }],
  ['empty-48m', () => { placeCamera(48, 90, 2, 0, 0.95, 0); }],
  ['ab-high-90m', () => { mountBuild(1, 'high'); placeCamera(90, 90, 2, 0, 0.95, 0); }],
  ['ab-canopy-90m', () => { mountCanopy(1); placeCamera(90, 90, 2, 0, 0.95, 0); }],
  ['empty-90m', () => { placeCamera(90, 90, 2, 0, 0.95, 0); }],
  // 大规模散布消费距语境（场级回归位）
  ['grove-canopy-57m', () => {
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) {
      mountCanopy((r * 9 + c) % 8, (c - 4) * 3, -r * 3);
    }
    placeCamera(63, 90, 3, 0, 1.0, -6);
  }],
  ['grove-mid-57m', () => {
    for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) {
      mountBuild((r * 9 + c) % 8, 'mid', (c - 4) * 3, -r * 3);
    }
    placeCamera(63, 90, 3, 0, 1.0, -6);
  }],
  ['grove-empty-57m', () => { placeCamera(63, 90, 3, 0, 1.0, -6); }],
];
let idx = 0;
window.__vntRecheck = {
  ready: true,
  step() {
    if (idx >= STEPS.length) return null;
    const [name, fn] = STEPS[idx];
    disposeAll();
    fn();
    renderer.render(scene, camera);
    results.lod[name] = lodAudit();
    results.info[name] = captureInfo();
    results.steps.push(name);
    idx++;
    return name;
  },
  timings() {
    const t = { high: [], canopy: [] };
    const seed = morphSeedOf(meta.id, 1);
    for (let i = 0; i < 30; i++) {
      let t0 = performance.now();
      const s = build({ seed, level: 'high', preset: 'default' });
      t.high.push(performance.now() - t0);
      s.geometry.dispose(); for (const m of [].concat(s.material)) m.dispose(); s.customDepthMaterial?.dispose();
      t0 = performance.now();
      const c = SPECIES_REGISTRY.ventricosa.independentCanopy(seed, 'default');
      t.canopy.push(performance.now() - t0);
      c.geometry.dispose(); for (const m of [].concat(c.material)) m.dispose(); c.customDepthMaterial?.dispose();
    }
    const stat = (a) => ({
      meanMs: +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(2),
      minMs: +Math.min(...a).toFixed(2),
      maxMs: +Math.max(...a).toFixed(2),
    });
    results.timings = { high: stat(t.high), canopy: stat(t.canopy), samples: 30 };
    return results.timings;
  },
  canary() {
    const canvases = document.querySelectorAll('canvas');
    const rect = renderer.domElement.getBoundingClientRect();
    results.canary = {
      canvasCount: canvases.length,
      canvasRect: { w: rect.width, h: rect.height, x: rect.x, y: rect.y },
      viewport: { w: window.innerWidth, h: window.innerHeight },
      dpr: window.devicePixelRatio,
      webgl2: !!renderer.domElement.getContext('webgl2'),
      drawingBufferSize: { w: renderer.domElement.width, h: renderer.domElement.height },
    };
    return results.canary;
  },
  results,
};

results.canary = window.__vntRecheck.canary();
renderer.setAnimationLoop(() => { renderer.render(scene, camera); });
