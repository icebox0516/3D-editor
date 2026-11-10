// T030.2 Step 3b GLSL 真实编译验证模块（030.1 _step3b-tools/verify-page.mjs
// 派生——Vite dev 服务，bare 'three' 经 Vite 解析）。
// 面：8 组合（level high/mid/low/canopy × preset default/mature）× 三材质件
// （culm/canopy/canopyDepth——customDepthMaterial 挂 mesh 走 shadow depth pass）。
// 网格 = 双组 BufferGeometry（组 0 秆管域 v∈[0,0.97] + 组 1 卡域 v∈[2,2.97]，
// aBend/aLeafRand 按 3a 烘焙语义：管组 aBend = 弧长²、aLeafRand = ageT 常值
// （双值 0.18/0.72——S1-S4 四点谱两段均走到）；卡组 aBend = 挂点弧长、
// aLeafRand = per-card posHash——aSeed 不设 = 缺省 0 安全路径）。**normal
// attribute 恒在位**（3a 真实几何契约模拟——MeshStandardMaterial 光照依赖；
// 缺 normal 时 three 判定 FLAT_SHADED 剔除 vNormal 声明，ramp 段消费面失活
// ——与 030.1 工具差异记档：moso GLSL 零 vNormal 消费故当时无影响）。
// 每组合 30 帧 uTime 推进（风动顶点路径）+ 逆光方位（NUM_DIR_LIGHTS 透射
// 分支 + ramp 双向路径编译）。结果挂 window.__nigraVerify（CDP 侧轮询消费）。
import * as THREE from 'three';
import { createNigraMaterials } from '/src/runtime/procedural/tree/nigra/nigraMaterials';
import { NIGRA_SLOT0_PROFILE } from '/src/runtime/procedural/tree/nigra/nigraShapeProfile';

const issues = [];

/** 双组测试几何：组 0 = 秆管条带（4 quad 竖条 × 2 段）+ 组 1 = 三张叶簇卡 quad */
function buildTestGeometry() {
  const culmPos = [];
  const culmUv = [];
  const culmBend = [];
  const culmRand = [];
  const ageT = 0.42; // per-culm 龄相参数（3a 烘焙语义示例值——四点谱 S2-S3 段内）
  // 秆管条带：u 周向 [0,1]，v 归一弧长 [0.02, 0.95]（4 竖条 × 2 段）
  for (let s = 0; s < 4; s++) {
    const u0 = s / 4;
    const u1 = (s + 1) / 4;
    for (const [v0, v1] of [[0.02, 0.5], [0.5, 0.95]]) {
      const y0 = v0 * 6; // 6.0m 树高锚域（nigra 体量）
      const y1 = v1 * 6;
      const x0 = (u0 - 0.5) * 0.6;
      const x1 = (u1 - 0.5) * 0.6;
      culmPos.push(x0, y0, 0, x1, y0, 0, x1, y1, 0, x0, y0, 0, x1, y1, 0, x0, y1, 0);
      culmUv.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
      const b0 = v0 * v0; // 管组 aBend = (归一弧长)² 悬臂模态（3a 语义）
      const b1 = v1 * v1;
      culmBend.push(b0, b1, b1, b0, b1, b1);
      for (let k = 0; k < 6; k++) culmRand.push(ageT);
    }
  }
  const cardPos = [];
  const cardUv = [];
  const cardBend = [];
  const cardRand = [];
  const cardRandValues = [0.13, 0.55, 0.91]; // per-card posHash（3a 烘焙语义示例值）
  cardRandValues.forEach((rand, i) => {
    const cx = (i - 1) * 1.4;
    const cy = 4.6 + i * 0.9; // 6m 丛冠带（枝下高 0.60 × 6m 上段）
    const hw = 0.22;
    const hl = 0.16; // 卡面（竖向披垂）
    cardPos.push(cx - hw, cy - hl, 0.3, cx + hw, cy - hl, 0.3, cx + hw, cy + hl, 0.3, cx - hw, cy - hl, 0.3, cx + hw, cy + hl, 0.3, cx - hw, cy + hl, 0.3);
    cardUv.push(0, 2.0, 1, 2.0, 1, 2.97, 0, 2.0, 1, 2.97, 0, 2.97); // 卡域 v∈[2,2.97]（家族契约域）
    const bend = 0.45 + i * 0.2; // 卡组 aBend = 挂点弧长 hw（3a 语义）
    for (let k = 0; k < 6; k++) cardBend.push(bend);
    for (let k = 0; k < 6; k++) cardRand.push(rand);
  });
  const pos = [...culmPos, ...cardPos];
  const uv = [...culmUv, ...cardUv];
  const bend = [...culmBend, ...cardBend];
  const rand = [...culmRand, ...cardRand];
  const normals = pos.map((_, i) => (i % 3 === 2 ? 1 : 0)); // (0,0,1) 面法线填充（attribute 在位承重——值不承重，测试片近似）
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setAttribute('aBend', new THREE.Float32BufferAttribute(bend, 1));
  geo.setAttribute('aLeafRand', new THREE.Float32BufferAttribute(rand, 1));
  geo.addGroup(0, culmPos.length / 3, 0); // 组 0 秆管
  geo.addGroup(culmPos.length / 3, cardPos.length / 3, 1); // 组 1 叶簇卡
  return geo;
}

async function main() {
  const canvas = document.createElement('canvas');
  document.body.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); // MSAA → alphaToCoverage 路径
  renderer.setPixelRatio(1);
  renderer.setSize(720, 480);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.debug.onShaderError = (gl, program, glVertexShader, glFragmentShader) => {
    issues.push(`onShaderError: vs=${gl.getShaderInfoLog(glVertexShader) ?? ''} fs=${gl.getShaderInfoLog(glFragmentShader) ?? ''} program=${gl.getProgramInfoLog(program) ?? ''}`);
  };
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x30383a);
  const camera = new THREE.PerspectiveCamera(50, 720 / 480, 0.1, 100);
  camera.position.set(5, 5, 9);
  camera.lookAt(0, 3.5, 0);
  const amb = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(amb);
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.2);
  sun.position.set(-6, 8, -5); // 逆光方位（透射分支 pow(nigBackF,3) + ramp nigLit 双向路径编译）
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  scene.add(sun);
  scene.add(new THREE.HemisphereLight(0xbcd4e0, 0x506048, 0.5));

  const geo = buildTestGeometry();
  const combos = [];
  let lastInfo = null;
  const t0 = performance.now();
  for (const level of ['high', 'mid', 'low', 'canopy']) {
    for (const preset of ['default', 'mature']) {
      const bundle = createNigraMaterials(NIGRA_SLOT0_PROFILE, level, preset);
      const mesh = new THREE.Mesh(geo, [bundle.culm, bundle.canopy]);
      mesh.castShadow = true;
      mesh.customDepthMaterial = bundle.canopyDepth;
      mesh.frustumCulled = false;
      scene.add(mesh);
      const frames = [];
      for (let f = 0; f < 30; f++) {
        const t = f / 30 * 2.5;
        bundle.culm.uniforms.uTime.value = t;
        bundle.canopy.uniforms.uTime.value = t;
        renderer.render(scene, camera);
        if (f === 29) {
          lastInfo = {
            calls: renderer.info.render.calls,
            triangles: renderer.info.render.triangles,
            programs: renderer.info.programs ? renderer.info.programs.length : -1,
          };
          frames.push(`calls=${lastInfo.calls} tris=${lastInfo.triangles}`);
        }
      }
      combos.push({ level, preset, cacheKeys: [bundle.culm.customProgramCacheKey(), bundle.canopy.customProgramCacheKey(), bundle.canopyDepth.customProgramCacheKey()], lastFrame: frames.join(';') });
      scene.remove(mesh);
      bundle.culm.dispose();
      bundle.canopy.dispose();
      bundle.canopyDepth.dispose();
      await new Promise((r) => requestAnimationFrame(r));
    }
  }
  const gl = renderer.getContext();
  const glErr = gl.getError();
  window.__nigraVerify = {
    done: true,
    ok: issues.length === 0 && glErr === gl.NO_ERROR && lastInfo !== null && lastInfo.triangles > 0,
    issues,
    glError: glErr,
    webgl2: renderer.capabilities.isWebGL2 === true,
    lastInfo,
    combos,
    elapsedMs: Math.round(performance.now() - t0),
  };
  renderer.dispose();
  geo.dispose();
}
main().catch((err) => {
  window.__nigraVerify = { done: true, ok: false, issues: [...issues, String(err?.stack ?? err)] };
});
