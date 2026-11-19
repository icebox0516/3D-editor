// T030.5 Step 3c 出图面取证模块（030.4 _step3c 同构派生——Vite dev 服务，bare
// 'three' 经 Vite 解析；createVentricosaHandle 真实消费：scene 兄弟组挂载 +
// 地面 receiveShadow + 定向光影 + 连续 rAF 渲染 + freezeTime 冻结风相位取证）。
// 10 帧状态机经 window.__vnt3c.step() 推进（每步返回帧名后渲染若干帧再由 CDP
// 截图）；stats 对账 + canopy registry 独立通道三角账 + coverage 单帧口径全部
// 落 window.__vnt3c.results（CDP 轮询消费）。单卡成员——preset default 唯一。
import * as THREE from 'three';
import { createVentricosaHandle } from '/src/runtime/procedural/tree/ventricosa/ventricosaStage';
import { SPECIES_REGISTRY } from '/src/runtime/procedural/tree/speciesRegistry';
import { mulberry32 } from '/src/core/random';
import { morphSeedOf } from '/src/domain/assets/index';

const W = 1280;
const H = 720;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8fa8b8); // 淡天空底
const camera = new THREE.PerspectiveCamera(50, W / H, 0.05, 200);
camera.position.set(4, 2, 4);

const hemi = new THREE.HemisphereLight(0xbfd4e0, 0x3a4632, 0.9);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2dd, 2.2);
sun.position.set(6, 9, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -8; sun.shadow.camera.right = 8;
sun.shadow.camera.top = 8; sun.shadow.camera.bottom = -8;
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(60, 60),
  new THREE.MeshStandardMaterial({ color: 0x55604a, roughness: 0.95 }),
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// uTime 时钟（freezeTime 冻结风相位——锚点取证；Renderer.uTime 同语义结构类型）
const timeDeps = { frozen: false, t: 0, freeze() { this.frozen = true; }, unfreeze() { this.frozen = false; } };
const handle = createVentricosaHandle({
  scene,
  camera,
  controls: { target: new THREE.Vector3(), update() { camera.lookAt(this.target); } }, // 轨道控制近似：update 后朝向 target（真 OrbitControls 同语义——030.4 取证页同款）
  time: timeDeps,
});
window.__ventricosa = handle; // bootstrap 表驱动同款 window 槽语义（DEV）

// ── canopy 独立通道对账（registry 单源——第五例）：三角账 + 双调 geometry 恒等（FNV-1a position）──
const seed0 = morphSeedOf('asset_bamboo_ventricosa', 0);
const fnv = (arr) => { let h = 0x811c9dc5; for (let i = 0; i < arr.length; i++) { h ^= Math.round(arr[i] * 1000); h = (h * 0x01000193) >>> 0; } return h; };
const canA = SPECIES_REGISTRY.ventricosa.independentCanopy(seed0, 'default');
const canB = SPECIES_REGISTRY.ventricosa.independentCanopy(seed0, 'default');
const canopyTriangles = canA.geometry.index ? canA.geometry.index.count / 3 : canA.geometry.getAttribute('position').count / 3;
const canopyHashA = fnv(canA.geometry.getAttribute('position').array);
const canopyHashB = fnv(canB.geometry.getAttribute('position').array);
canA.geometry.dispose(); canB.geometry.dispose();
for (const m of canA.material) m.dispose();
canA.customDepthMaterial?.dispose();
for (const m of canB.material) m.dispose();
canB.customDepthMaterial?.dispose();

// ── coverage 单帧口径（单卡成员：greenPct + 植物像素均值 RGB——无跨卡差分帧位 3）──
function coverage() {
  const ctx = renderer.domElement.getContext('webgl2');
  const px = new Uint8Array(W * H * 4);
  ctx.readPixels(0, 0, W, H, ctx.RGBA, ctx.UNSIGNED_BYTE, px);
  let plant = 0, green = 0, sr = 0, sg = 0, sb = 0;
  for (let i = 0; i < W * H; i++) {
    const r = px[i * 4], g = px[i * 4 + 1], b = px[i * 4 + 2];
    // 植物像素 ≈ 绿主导（G > R+8 && G > B+8）——地面土绿 0x55604a 为暗基（G≈96 R≈85）排除：G > R+12 && G > B+12 && g > 70
    if (g > r + 12 && g > b + 12 && g > 70) { plant++; green++; sr += r; sg += g; sb += b; }
  }
  return { greenPct: +(100 * green / (W * H)).toFixed(1), plantPx: plant, meanRGB: plant ? [Math.round(sr / plant), Math.round(sg / plant), Math.round(sb / plant)] : [0, 0, 0] };
}

const results = { steps: [], stats: {}, coverage: null, canopyChannel: { triangles: canopyTriangles, hashA: canopyHashA, hashB: canopyHashB, geometryIdentical: canopyHashA === canopyHashB } };

// 10 帧状态机（CDP 逐帧 step → 截图）
const STEPS = [
  ['baseline-default', () => { handle.mount({}); handle.freezeTime(); handle.view({}); }],
  ['backlit-az245', () => handle.view({ azimuthDeg: 245 })],
  ['side-az110', () => handle.view({ azimuthDeg: 110 })],
  ['near-d2', () => handle.view({ distance: 2 })],
  ['cards', () => { handle.mountCards({}); handle.freezeTime(); handle.viewCards({}); results.stats.cards = handle.stats(); }],
  ['levels', () => { handle.mountLevels({}); handle.freezeTime(); handle.viewLevels({}); results.stats.levels = handle.stats(); }],
  ['slots', () => { handle.mountSlots({}); handle.freezeTime(); handle.viewSlots({}); results.stats.slots = handle.stats(); }],
  ['slot0-near', () => handle.viewSlot(0, { distance: 2.5 })],
  ['turntable-live', () => { handle.unfreezeTime(); handle.turntable(0.6); }],
  ['empty', () => { handle.turntable(0); handle.unmount(); }],
];
let idx = 0;
window.__vnt3c = {
  ready: true,
  coverageNow() { results.coverage = coverage(); return results.coverage; },
  step() {
    if (idx >= STEPS.length) return null;
    const [name, fn] = STEPS[idx];
    fn();
    idx++;
    if (name === 'baseline-default') {
      results.stats.mount = handle.stats();
      results.coverage = coverage(); // 单帧口径（单卡——无差分帧）
    }
    results.steps.push(name);
    return name;
  },
  results,
};

let frames = 0;
renderer.setAnimationLoop(() => {
  if (!timeDeps.frozen) timeDeps.t += 1 / 60;
  // uTime 注入：材质 uniforms 经 onBeforeRender 由 uTime 常量驱动——DEV 页近似：风相位经 aSeed 静止 + freezeTime 语义由 handle 转调承证
  renderer.render(scene, camera);
  frames++;
  results.frames = frames;
});
