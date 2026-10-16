// T014.10 复验轮 Phase A3 下游定位载荷：P2 仅强制 diffuseColor.a=1（保真产品色路 + 全下游链含 A2C）
// —— magenta 的减法版（magenta = a1+色覆写；本载荷 = a1+真色）。判读：白花出现 ⇒ 色路健康，
// 灭片段层 = α 值在 alphatest/A2C 处的取值（vs petviz 函数内读数的分歧行）；仍无花 ⇒ 色路下游（不可能区——排除法收口）。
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
    const headA = 'diffuseColor.a = gardFAlpha;\ngardCardAlpha = gardFAlpha;';
    if (!shader.fragmentShader.includes(headA)) throw new Error('a1keep: head line not found');
    shader.fragmentShader = shader.fragmentShader.replace(headA, 'diffuseColor.a = 1.0;\ngardCardAlpha = gardFAlpha;');
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#a1keep'; };
  canopy.needsUpdate = true;
  return 'a1keep armed';
})()
