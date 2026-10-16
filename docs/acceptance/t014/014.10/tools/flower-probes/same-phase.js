// T014.10 复验轮 Phase A3 定位载荷：same-phase arm/restore v2——同一冻结挂载上武装/解除探针
// （不重挂载——风相位/机位/深度逐位恒定；探针间像素集可严格对齐）。
// v2 勘误：orig 捕获必须在 fresh mount 之后（v1 捕到上一会话 a2cviz 包装器 → 编译 throw → 渲染循环停）。
// 用法：eval 本文件 → eval gardArm('a1keep'|'a2cviz') → screenshot → eval gardRestore() → screenshot（产品对照）
(() => {
  // ① 先建冻结挂载（fresh 材质——无任何历史包装）
  window.__gardenia.unmount();
  window.__gardenia.mount();
  window.__gardenia.freezeTime();
  window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 });
  // ② 再捕获 orig（fresh 材质的 onBeforeCompile/键）
  function findCanopy() {
    const scene = window.__envProbe.scene;
    let mesh = null;
    scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
    return (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
  }
  const canopy = findCanopy();
  const S = (window.__gardSamePhase = {
    origOBC: canopy.onBeforeCompile,
    origKeyFn: canopy.customProgramCacheKey,
    baseKey: canopy.customProgramCacheKey(),
  });
  if (S.baseKey.indexOf('#') >= 0) return 'STALE MATERIAL: ' + S.baseKey + ' —— 重载页面后重试';
  const EXPR_A2CVIZ = `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
    if ( diffuseColor.a == 0.0 ) discard;
    gardDbgA = diffuseColor.a;
  #else
    if ( diffuseColor.a < alphaTest ) discard;
    gardDbgA = diffuseColor.a;
  #endif
#endif`;
  window.gardArm = function (probe) {
    const canopy = findCanopy();
    canopy.onBeforeCompile = (shader, renderer) => {
      S.origOBC.call(canopy, shader, renderer);
      if (probe === 'a1keep') {
        const headA = 'diffuseColor.a = gardFAlpha;\ngardCardAlpha = gardFAlpha;';
        if (!shader.fragmentShader.includes(headA)) throw new Error('a1keep: head not found');
        shader.fragmentShader = shader.fragmentShader.replace(headA, 'diffuseColor.a = 1.0;\ngardCardAlpha = gardFAlpha;');
      } else if (probe === 'a2cviz') {
        shader.fragmentShader = 'float gardDbgA = 0.0; float gardDbgC = 0.0;\n' + shader.fragmentShader;
        const headA = 'diffuseColor.a = gardFAlpha;\ngardCardAlpha = gardFAlpha;';
        if (!shader.fragmentShader.includes(headA)) throw new Error('a2cviz: head not found');
        shader.fragmentShader = shader.fragmentShader.replace(headA, 'diffuseColor.a = gardFAlpha; gardDbgC = fwidth(gardFAlpha);\ngardCardAlpha = gardFAlpha;');
        const headL = 'diffuseColor.a = gardAlpha;\ngardCardAlpha = gardAlpha;';
        if (shader.fragmentShader.includes(headL)) shader.fragmentShader = shader.fragmentShader.replace(headL, 'diffuseColor.a = gardAlpha; gardDbgC = -1.0;\ngardCardAlpha = gardAlpha;');
        const at = '#include <alphatest_fragment>';
        if (!shader.fragmentShader.includes(at)) throw new Error('a2cviz: alphatest not found');
        shader.fragmentShader = shader.fragmentShader.replace(at, EXPR_A2CVIZ);
        shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', 'gl_FragColor = vec4( clamp(gardDbgA, 0.0, 1.0), 0.5, clamp(1.0 - gardDbgC, 0.0, 1.0), 1.0 );');
        shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', '');
        shader.fragmentShader = shader.fragmentShader.replace('#include <colorspace_fragment>', '');
        shader.fragmentShader = shader.fragmentShader.replace('#include <fog_fragment>', '');
        shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>', '');
      } else throw new Error('unknown probe ' + probe);
    };
    canopy.customProgramCacheKey = function () { return S.origKeyFn.call(this) + '#sp-' + probe; };
    canopy.needsUpdate = true;
    return 'armed ' + probe;
  };
  window.gardRestore = function () {
    const canopy = findCanopy();
    canopy.onBeforeCompile = S.origOBC;
    canopy.customProgramCacheKey = S.origKeyFn;
    canopy.alphaToCoverage = true;
    canopy.needsUpdate = true;
    return 'restored (key=' + canopy.customProgramCacheKey() + ')';
  };
  return 'same-phase v2 ready (baseKey=' + S.baseKey + ')';
})()
