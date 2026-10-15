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
  window.__gardV2 = null;
  canopy.onBeforeCompile = (shader, renderer) => {
    orig.call(canopy, shader, renderer);
    let fs = shader.fragmentShader;
    const flags = {
      ftPatternFound: fs.includes('float gardFT = gardFUv.y;'),
      phPatternFound: fs.includes('float gardFPh = gardFUv.x;'),
      spreadCallFound: fs.includes('gardFSpread(vTreePos, vCardNrm)'),
    };
    fs = fs.replace('float gardFT = gardFUv.y;', 'float gardFT = 4.5;');
    fs = fs.replace('float gardFPh = gardFUv.x;', 'float gardFPh = 0.25;');
    fs = fs.replace('gardFSpread(vTreePos, vCardNrm)', '(0.0 - 4.48)');
    flags.ftForced = fs.includes('gardFT = 4.5');
    flags.phForced = fs.includes('gardFPh = 0.25');
    flags.sForced = fs.includes('(0.0 - 4.48), vLeafRand');
    shader.fragmentShader = fs;
    window.__gardV2 = flags;
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#verify2'; };
  canopy.needsUpdate = true;
  return 'verify2 armed';
})()
