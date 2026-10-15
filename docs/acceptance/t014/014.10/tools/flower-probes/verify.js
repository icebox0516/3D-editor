(() => {
  window.__gardenia.unmount();
  window.__gardenia.mount();
  window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 });
  const scene = window.__envProbe.scene;
  let mesh = null;
  scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
  const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
  const orig = canopy.onBeforeCompile;
  const origKey = canopy.customProgramCacheKey;
  window.__gardVerify = null;
  canopy.onBeforeCompile = (shader, renderer) => {
    orig.call(canopy, shader, renderer);
    const before1 = shader.fragmentShader.includes('float gardFRh = fract(sin(gardFKy * 293.3 + 37.9 + gardFPh * 7.3) * 43758.5453);');
    const r1 = shader.fragmentShader.replace('float gardFRh = fract(sin(gardFKy * 293.3 + 37.9 + gardFPh * 7.3) * 43758.5453);', 'float gardFRh = 0.5;');
    const after1 = !r1.includes('fract(sin(gardFKy * 293.3');
    shader.fragmentShader = r1;
    const r2 = shader.fragmentShader.replace('float gardFPresent = step(0.02, fract(gardFHm * 7.3));', 'float gardFPresent = 1.0;');
    const r3 = r2.replace('float gardFBudOn = step(fract(gardFSi.z * 5.71), 0.18);', 'float gardFBudOn = 0.0;');
    shader.fragmentShader = r3;
    window.__gardVerify = { rhPatternFound: before1, rhReplaced: after1, presentForced: r3.includes('gardFPresent = 1.0'), budForced: r3.includes('gardFBudOn = 0.0'), rhCount: (r3.match(/gardFRh = 0.5/g) || []).length };
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#verify'; };
  canopy.needsUpdate = true;
  return 'verify armed';
})()
