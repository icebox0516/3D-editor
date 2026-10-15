(() => {
  window.__gardenia.unmount();
  window.__gardenia.mount();
  window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 });
  const scene = window.__envProbe.scene;
  let mesh = null;
  scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
  const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
  const orig = canopy.onBeforeCompile;
  window.__gardFade = null;
  canopy.onBeforeCompile = (shader, renderer) => {
    orig.call(canopy, shader, renderer);
    const fs = shader.fragmentShader;
    const i = fs.indexOf('#include <alphatest_fragment>');
    window.__gardFade = fs.slice(i, i + 1200);
  };
  const origKey = canopy.customProgramCacheKey;
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#fadedump'; };
  canopy.needsUpdate = true;
  return 'fade dump armed';
})()
