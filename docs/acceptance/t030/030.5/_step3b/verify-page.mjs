// T030.5 Step 3b GLSL 编译验证模块（030.4 _step3b/verify-page.mjs 派生——
// Vite dev 服务，bare 'three' 经 Vite 解析）。
// 面：**4 组合（level high/mid/low/canopy × preset default——单卡成员 presets
// = ['default'] 唯一位 3）** × 三材质件（culm/canopy/canopyDepth——
// customDepthMaterial 挂 mesh 走 shadow depth pass）。
// 网格 = 双组 BufferGeometry（组 0 秆管域 v∈[0,0.97] + 组 1 卡域 v∈[2,2.97]，
// aBend/aLeafRand 按 3a 烘焙语义：管组 aBend = 弧长²、aLeafRand = ageT 常值
// 0.47（弱-中谱中段——culmAgeMix 0.45 谱宽烘焙示例值）；卡组 aBend = 挂点
// 弧长、aLeafRand = per-card posHash——aSeed 不设 = 缺省 0 安全路径）。
// **normal attribute 恒在位**（3a 真实几何契约模拟——MeshStandardMaterial 光照
// 依赖；030.2 工具教训沿承）。每组合 30 帧 uTime 推进（风动顶点路径——含
// vntStiff 畸形段刚度衰减 + 满秆门控）+ 逆光方位（NUM_DIR_LIGHTS 透射分支
// 编译）。**1.6m 树高锚域几何**（ventricosa 体量——slot-0 heightDomain
// [1.2, 0.8] 域中值族内最小：秆条带 y = v × 1.6 ⇒ vntH 畸形段窗 [0,0.32]
// 满幅段 + 上段正常段均走到）。
// 结果挂 window.__ventricosaVerify（CDP 侧轮询消费）。
import * as THREE from 'three';
import { createVentricosaMaterials } from '/src/runtime/procedural/tree/ventricosa/ventricosaMaterials';
import { VENTRICOSA_SLOT0_PROFILE } from '/src/runtime/procedural/tree/ventricosa/ventricosaShapeProfile';

const issues = [];

/** 双组测试几何：组 0 = 秆管条带（4 quad 竖条 × 2 段）+ 组 1 = 三张叶簇卡 quad */
function buildTestGeometry() {
  const culmPos = [];
  const culmUv = [];
  const culmBend = [];
  const culmRand = [];
  const ageT = 0.47; // per-culm 龄相参数（3a 烘焙语义示例值——弱-中谱中段）
  // 秆管条带：u 周向 [0,1]，v 归一弧长 [0.02, 0.95]（4 竖条 × 2 段）
  for (let s = 0; s < 4; s++) {
    const u0 = s / 4;
    const u1 = (s + 1) / 4;
    for (const [v0, v1] of [[0.02, 0.5], [0.5, 0.95]]) {
      const y0 = v0 * 1.6; // 1.6m 树高锚域（ventricosa 体量——slot-0 域中值族内最小；v ∈ [0.02,0.95] ⇒ 畸形段窗 [0,0.32] 满幅段 + 衰减段 + 上段正常段均走到）
      const y1 = v1 * 1.6;
      const x0 = (u0 - 0.5) * 0.15;
      const x1 = (u1 - 0.5) * 0.15;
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
    const cx = (i - 1) * 0.3;
    const cy = 0.9 + i * 0.2; // 1.6m 丛冠带（满秆枝叶——叶幕沿全秆分布）
    const hw = 0.08;
    const hl = 0.06; // 卡面（竖向披垂——近景特写消费档尺度）
    cardPos.push(cx - hw, cy - hl, 0.1, cx + hw, cy - hl, 0.1, cx + hw, cy + hl, 0.1, cx - hw, cy - hl, 0.1, cx + hw, cy + hl, 0.1, cx - hw, cy + hl, 0.1);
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
  const camera = new THREE.PerspectiveCamera(50, 720 / 480, 0.01, 50);
  camera.position.set(1.2, 1.1, 2.2);
  camera.lookAt(0, 0.8, 0);
  const amb = new THREE.AmbientLight(0xffffff, 0.4);
  scene.add(amb);
  const sun = new THREE.DirectionalLight(0xfff4e0, 2.2);
  sun.position.set(-1.5, 2.0, -1.2); // 逆光方位（透射分支 pow(vntBackF,3) 编译）
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  scene.add(sun);
  scene.add(new THREE.HemisphereLight(0xbcd4e0, 0x506048, 0.5));

  const geo = buildTestGeometry();
  const combos = [];
  let lastInfo = null;
  const t0 = performance.now();
  for (const level of ['high', 'mid', 'low', 'canopy']) {
    for (const preset of ['default']) { // 单卡成员——presets = ['default'] 唯一（位 3）
      const bundle = createVentricosaMaterials(VENTRICOSA_SLOT0_PROFILE, level, preset);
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
  window.__ventricosaVerify = {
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
  window.__ventricosaVerify = { done: true, ok: false, issues: [...issues, String(err?.stack ?? err)] };
});
