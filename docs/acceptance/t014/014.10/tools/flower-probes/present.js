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
  canopy.onBeforeCompile = (shader, renderer) => {
    orig.call(canopy, shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace(
      'float gardFPresent = step(0.02, fract(gardFHm * 7.3));',
      'float gardFPresent = 1.0;'
    );
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#present'; };
  canopy.needsUpdate = true;
  return 'present-forced armed';
})()
