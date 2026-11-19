// R-asset_shrub_pittosporum 补充取证页：构建耗时 + 包围球 r + 真评估器 m 选档表
// （4/8/12/16/25/41m 扫描距的运行时表示链审计）+ 单丛 renderer.info。裸 canvas 单渲染器。
import * as THREE from 'three';
import { build, meta } from '/src/runtime/procedural/assets/asset_shrub_pittosporum.asset';
import { morphSeedOf } from '/src/domain/assets/index';
import { evaluateLodRepresentation, normalizedViewDistance } from '/src/domain/lod/lodEvaluation';

const W = 1280, H = 800;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.info.autoReset = false;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8fa8b8);
const camera = new THREE.PerspectiveCamera(50, W / H, 0.05, 600);
scene.add(new THREE.HemisphereLight(0xbfd4e0, 0x3a4632, 0.9));
const sun = new THREE.DirectionalLight(0xfff2dd, 2.2);
sun.position.set(6, 9, 4);
scene.add(sun);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: 0x55604a, roughness: 0.95 }));
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

const seed0 = morphSeedOf(meta.id, 0);
// ── 构建耗时（blossom/default × high；30 样本）──
const t = { blossomHigh: [], defaultHigh: [], blossomMid: [] };
for (let i = 0; i < 30; i++) {
  for (const [key, params] of [['blossomHigh', { preset: 'blossom' }], ['defaultHigh', {}], ['blossomMid', { preset: 'blossom', level: 'mid' }]]) {
    const t0 = performance.now();
    const s = build(params);
    t[key].push(performance.now() - t0);
    s.geometry.dispose();
    for (const m of [].concat(s.material)) m.dispose();
    s.customDepthMaterial?.dispose();
  }
}
const stat = (a) => ({ meanMs: +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(2), minMs: +Math.min(...a).toFixed(2), maxMs: +Math.max(...a).toFixed(2) });

// ── 包围球 r（选档口径——High 源几何）+ m 选档表 ──
const s = build({ preset: 'blossom' });
s.geometry.computeBoundingSphere();
const r = s.geometry.boundingSphere.radius;
const mesh = new THREE.Mesh(s.geometry, s.material);
mesh.castShadow = true;
scene.add(mesh);
const view = { kind: 'perspective', cameraPosition: { x: 0, y: 0.75, z: 8 }, fovY: (50 * Math.PI) / 180 };
const lodTable = [4, 8, 12, 16, 25, 41].map((d) => {
  const subject = { point: { x: 0, y: 0.75, z: 0 }, radius: r, scale: 1 };
  const vv = { ...view, cameraPosition: { x: 0, y: 0.75 + d * 0.139, z: d * 0.99 } };
  const m = normalizedViewDistance(vv, subject);
  const choice = evaluateLodRepresentation({ view: vv, subject, representations: ['high', 'mid', 'canopy'] });
  return { distance: d, m: +m.toFixed(2), runtimeChoice: choice };
});
// ── 单丛 renderer.info（blossom high，8m 框）──
camera.position.set(0, 0.93, 7.87);
camera.lookAt(0, 0.75, 0);
renderer.info.reset();
renderer.render(scene, camera);
const info = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures };

window.__pitAudit = {
  ready: true,
  canary: { canvasCount: document.querySelectorAll('canvas').length, rect: { w: W, h: H }, webgl2: !!renderer.domElement.getContext('webgl2') },
  timings: { blossomHigh: stat(t.blossomHigh), defaultHigh: stat(t.defaultHigh), blossomMid: stat(t.blossomMid), samples: 30 },
  boundingSphereR: +r.toFixed(4),
  lodTable,
  infoSingleShrubBlossomHigh8m: info,
};
renderer.setAnimationLoop(() => renderer.render(scene, camera));
