// T014.10 复验轮 Phase A3 定位载荷：a2cviz——alphatest/A2C 变换后 α 与 fwidth 读回
// —— 三 r186 ALPHA_TO_COVERAGE 路径逐字复刻：diffuseColor.a = smoothstep(alphaTest, alphaTest + fwidth(a), a);
//    if (a == 0.0) discard;——真 α 全程走真变换（零强制零折叠）；仅末段覆写输出满覆盖（幸存片元读回）。
// 通道：R = 变换后 α（幸存片元；被 discard 位 = 背景）/ B = 1−clamp(fwidth(α),0,1)（B<1 ⇔ fwidth>0）/
//    G = 0.5 标记；叶域 B 恒 1（gardDbgC=-1 标记——区分来源）。
// 判读：幸存率/分布 vs petviz α 帧（44.8% ≥0.5）——塌零 ⇒ 灭片段层 = A2C smoothstep/fwidth 变换；
//    B≈0 位 = fwidth ≥1（整瓣被平滑区）；R 与 petviz 一致 ⇒ α 链全通，缺陷在色路/混合（不可能区收口）。
(() => {
  window.__gardenia.unmount();
  window.__gardenia.mount();
  window.__gardenia.freezeTime();
  window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 });
  const scene = window.__envProbe.scene;
  let mesh = null;
  scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
  const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
  const orig = canopy.onBeforeCompile;
  const origKey = canopy.customProgramCacheKey;
  canopy.onBeforeCompile = (shader, renderer) => {
    orig.call(canopy, shader, renderer);
    // ① 全局暂存（片元串首——先于一切使用点）
    shader.fragmentShader = 'float gardDbgA = 0.0; float gardDbgC = 0.0;\n' + shader.fragmentShader;
    // ② 花域：真 α 照算 + fwidth 暂存（不裁切不强制——保真产品语义）
    const headA = 'diffuseColor.a = gardFAlpha;\ngardCardAlpha = gardFAlpha;';
    if (!shader.fragmentShader.includes(headA)) throw new Error('a2cviz: flower head not found');
    shader.fragmentShader = shader.fragmentShader.replace(headA, 'diffuseColor.a = gardFAlpha; gardDbgC = fwidth(gardFAlpha);\ngardCardAlpha = gardFAlpha;');
    // 叶域来源标记（B 通道恒 1——不入花域读数）
    const headL = 'diffuseColor.a = gardAlpha;\ngardCardAlpha = gardAlpha;';
    if (shader.fragmentShader.includes(headL)) shader.fragmentShader = shader.fragmentShader.replace(headL, 'diffuseColor.a = gardAlpha; gardDbgC = -1.0;\ngardCardAlpha = gardAlpha;');
    // ③ alphatest/A2C 变换逐字复刻 + 变换后 α 暂存（两分支同暂存）
    const at = '#include <alphatest_fragment>';
    if (!shader.fragmentShader.includes(at)) throw new Error('a2cviz: alphatest include not found');
    shader.fragmentShader = shader.fragmentShader.replace(at, `
#ifdef USE_ALPHATEST
  #ifdef ALPHA_TO_COVERAGE
    diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
    if ( diffuseColor.a == 0.0 ) discard;
    gardDbgA = diffuseColor.a;
  #else
    if ( diffuseColor.a < alphaTest ) discard;
    gardDbgA = diffuseColor.a;
  #endif
#endif`);
    // ④ 末段直写：R = 变换后 α / B = 1−fwidth / G = 0.5（α=1 满覆盖——幸存片元读回）
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', 'gl_FragColor = vec4( clamp(gardDbgA, 0.0, 1.0), 0.5, clamp(1.0 - gardDbgC, 0.0, 1.0), 1.0 );');
    shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', '');
    shader.fragmentShader = shader.fragmentShader.replace('#include <colorspace_fragment>', '');
    shader.fragmentShader = shader.fragmentShader.replace('#include <fog_fragment>', '');
    shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>', '');
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#a2cviz'; };
  canopy.needsUpdate = true;
  return 'a2cviz armed';
})()
