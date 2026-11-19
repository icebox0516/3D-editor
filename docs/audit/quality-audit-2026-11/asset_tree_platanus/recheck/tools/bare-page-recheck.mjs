// R-asset_tree_platanus-1 整改复检 · 裸判页（复检版——与 ../tools/bare-page.mjs 场景参数
// 逐位同款，仅扩 VIEWS 到冠缘三方位：az110/az245 裸帧用于严格口径判定
// （空帧天空位 ∧ 叶帧≈裸帧同位 = 前物为果）。读当前工作树代码（整改后几何）。
import * as THREE from 'three';
import { build } from '/src/runtime/procedural/assets/asset_tree_platanus.asset';
import { morphSeedOf } from '/src/domain/assets/index';

const W = 1292, H = 932;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H);
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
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

const seed = morphSeedOf('asset_tree_platanus', 0);
const src = build({ seed, level: 'high' });
const mesh = new THREE.Mesh(src.geometry, src.material);
mesh.frustumCulled = false;
scene.add(mesh);

const VIEWS = {
  'bare-11m-az35': { d: 11, az: 35, el: 3 },
  'bare-11m-az110': { d: 11, az: 110, el: 3 },
  'bare-11m-az245': { d: 11, az: 245, el: 3 },
};
window.__plBareR = {
  ready: true,
  canary: { canvasCount: document.querySelectorAll('canvas').length, w: W, h: H },
  setView(name, leavesVisible) {
    const v = VIEWS[name];
    if (!v) return 'unknown';
    const leaf = src.material[1];
    leaf.transparent = !leavesVisible;
    leaf.opacity = leavesVisible ? 1 : 0;
    leaf.needsUpdate = true;
    const az = (v.az * Math.PI) / 180, el = (v.el * Math.PI) / 180, ty = 7.5;
    camera.position.set(v.d * Math.cos(el) * Math.cos(az), ty + v.d * Math.sin(el), v.d * Math.cos(el) * Math.sin(az));
    camera.lookAt(0, ty, 0);
    renderer.render(scene, camera);
    return true;
  },
  views: Object.keys(VIEWS),
};
renderer.setAnimationLoop(() => renderer.render(scene, camera));
