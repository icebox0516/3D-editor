(() => {
  const scene = window.__envProbe.scene;
  let mesh = null;
  scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
  const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
  const orig = canopy.onBeforeCompile;
  window.__gardSDF = null;
  canopy.onBeforeCompile = (shader, renderer) => {
    orig.call(canopy, shader, renderer);
    const fs = shader.fragmentShader;
    const i1 = fs.indexOf('vec4 gardFSite(');
    const i2 = fs.indexOf('float gardFlowerAlpha(');
    const i3 = fs.indexOf('}', fs.indexOf('return clamp(max(max(gardFDiscO'));
    window.__gardSDF = fs.slice(i1, i3 + 1);
  };
  const origKey = canopy.customProgramCacheKey;
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#sdfdump'; };
  canopy.needsUpdate = true;
  return 'sdf dump armed';
})()
