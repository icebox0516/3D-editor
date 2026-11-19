// R-asset_tree_platanus 果序可见性判定页：叶材质 opacity→0（透明）后果序+枝干裸露，
// 与全叶帧同机位对照——投影命中判定（果序在位但被叶幕遮挡 vs 缺失/错位）。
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
  'bare-6m-az35': { d: 6, az: 35, el: 0 },
  'bare-4m-az90': { d: 4, az: 90, el: 5 },
  // 果序特写：对准探针最大簇 (0.69, 4.03, -0.92) 距 1.4m（球 5.5cm ≈ 43px）
  'fruit-close': { target: [0.69, 4.03, -0.92], from: [1.5, 4.0, -0.2] },
  // 冠下仰视（产品观叶态 + 裸态各拍——el -18 仰角看叶幕底面）
  'under-canopy': { d: 8, az: 35, el: -18 },
};
window.__plBare = {
  ready: true,
  canary: { canvasCount: document.querySelectorAll('canvas').length, w: W, h: H },
  setView(name, leavesVisible) {
    const v = VIEWS[name];
    if (!v) return 'unknown';
    const leaf = src.material[1];
    leaf.transparent = !leavesVisible;
    leaf.opacity = leavesVisible ? 1 : 0;
    leaf.needsUpdate = true;
    if (v.target) {
      camera.position.set(...v.from);
      camera.lookAt(...v.target);
    } else {
      const az = (v.az * Math.PI) / 180, el = (v.el * Math.PI) / 180, ty = 7.5;
      camera.position.set(v.d * Math.cos(el) * Math.cos(az), ty + v.d * Math.sin(el), v.d * Math.cos(el) * Math.sin(az));
      camera.lookAt(0, ty, 0);
    }
    renderer.render(scene, camera);
    return true;
  },
  views: Object.keys(VIEWS),
};
renderer.setAnimationLoop(() => renderer.render(scene, camera));
