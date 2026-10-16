// T014.10 修复轮 3（park-shader-agent）定位载荷：活体光照链数值读回（lightviz）
// ——petviz 同款运行时覆写（onBeforeCompile 包 orig + 末段直写 gl_FragColor + 四后处理
// include 置空），零字面量折叠——在真实光照输出位读回：
//   ndl     R = 0.5+0.5·clamp(dot(geometryNormal, normalize(directionalLights[0].direction)),−1,1)
//           （0.5 = N·L 0；>0.5 朝光——geometryNormal 含 DoubleSide faceDirection 翻转后的实效着色法线）
//           G = gl_FrontFacing（1 前 / 0 背）/ B = length(vNormal)
//   direct  RGB = clamp(reflectedLight.directDiffuse, 0, 1)（直射漫射——含 N·L × 阴影 × albedo）
//   indirect RGB = clamp(reflectedLight.indirectDiffuse, 0, 1)（环境漫射——IBL/ambient）
// 用法：eval 本文件 → lightvizFrame('<mode>') → screenshot → 像素读回。
(() => {
  window.__lightVizMode = '';
  window.lightvizFrame = function (mode) {
    if (!['ndl', 'direct', 'indirect'].includes(mode)) return 'unknown mode ' + mode;
    window.__lightVizMode = mode;
    window.__gardenia.unmount();
    window.__gardenia.mount();
    window.__gardenia.freezeTime();
    const scene = window.__envProbe.scene;
    let mesh = null;
    scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
    const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
    const orig = canopy.onBeforeCompile;
    const origKey = canopy.customProgramCacheKey;
    canopy.onBeforeCompile = (shader, renderer) => {
      orig.call(canopy, shader, renderer);
      if (mode === 'ndl') {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          'gl_FragColor = vec4( 0.5 + 0.5 * clamp(dot(geometryNormal, normalize(directionalLights[0].direction)), -1.0, 1.0), gl_FrontFacing ? 1.0 : 0.0, clamp(length(vNormal), 0.0, 1.0), 1.0 );',
        );
      } else if (mode === 'direct') {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          'gl_FragColor = vec4( clamp(reflectedLight.directDiffuse, 0.0, 1.0), 1.0 );',
        );
      } else {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          'gl_FragColor = vec4( clamp(reflectedLight.indirectDiffuse, 0.0, 1.0), 1.0 );',
        );
      }
      shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <colorspace_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <fog_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>', '');
    };
    canopy.customProgramCacheKey = function () { return origKey.call(this) + '#lightviz-' + mode; };
    canopy.needsUpdate = true;
    return 'lightviz ' + mode + ' armed';
  };
  // hug 正对指定 N·L 排序序的花卡（rank 0 = 最强日照；2 = 开朵主证卡 2）
  window.lightvizHug = function (rank) {
    const scene = window.__envProbe.scene;
    let mesh = null;
    scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
    const g = mesh.geometry, uv = g.attributes.uv.array, pos = g.attributes.position.array, nrmA = g.attributes.normal.array;
    const cards = [];
    for (let i = 0; i < uv.length / 2; i++) { const v = uv[i * 2 + 1]; if (v >= 3.0 && v < 6.0) { const card = Math.floor(i / 6); (cards[card] ??= []).push(i); } }
    const L = [80, 120, 60]; const Ll = Math.hypot(...L); const Ld = L.map(x => x / Ll);
    const list = cards.filter(Boolean).map((idx, ci) => {
      const c = [0, 1, 2].map(k => (pos[idx[0] * 3 + k] + pos[idx[1] * 3 + k] + pos[idx[2] * 3 + k] + pos[idx[5] * 3 + k]) / 4);
      const n = [0, 1, 2].map(k => nrmA[idx[0] * 3 + k]); const nl = Math.hypot(...n); const nn = n.map(x => x / nl);
      return { ci, center: c, normal: nn, nDotL: +(nn[0] * Ld[0] + nn[1] * Ld[1] + nn[2] * Ld[2]).toFixed(3) };
    });
    list.sort((a, b) => b.nDotL - a.nDotL);
    const pick = list[rank];
    const cam = window.__envProbe.camera;
    const camPos = pick.center.map((v, k) => v + pick.normal[k] * 0.18);
    window.__envProbe.controls.minDistance = 0.05;
    cam.position.set(camPos[0], camPos[1], camPos[2]);
    window.__envProbe.controls.target.set(pick.center[0], pick.center[1], pick.center[2]);
    window.__envProbe.controls.update();
    cam.updateMatrixWorld();
    const V = cam.matrixWorldInverse.elements, P = cam.projectionMatrix.elements;
    const pv = [V[0] * pick.center[0] + V[4] * pick.center[1] + V[8] * pick.center[2] + V[12], V[1] * pick.center[0] + V[5] * pick.center[1] + V[9] * pick.center[2] + V[13], V[2] * pick.center[0] + V[6] * pick.center[1] + V[10] * pick.center[2] + V[14], V[3] * pick.center[0] + V[7] * pick.center[1] + V[11] * pick.center[2] + V[15]];
    const pc = [P[0] * pv[0] + P[4] * pv[1] + P[8] * pv[2] + P[12], P[1] * pv[0] + P[5] * pv[1] + P[9] * pv[2] + P[13], P[3] * pv[0] + P[7] * pv[1] + P[11] * pv[2] + P[15]];
    const rect = document.querySelector('canvas').getBoundingClientRect();
    return JSON.stringify({ ci: pick.ci, nDotL: pick.nDotL, pageX: Math.round(rect.left + (pc[0] / pc[2] * 0.5 + 0.5) * rect.width), pageY: Math.round(rect.top + (-pc[1] / pc[2] * 0.5 + 0.5) * rect.height) });
  };
  return 'lightviz ready: ndl,direct,indirect';
})()
