(() => {
  const scene = window.__envProbe.scene;
  let mesh = null;
  scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
  const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
  const orig = canopy.onBeforeCompile;
  const origKey = canopy.customProgramCacheKey;
  canopy.onBeforeCompile = (shader, renderer) => {
    orig.call(canopy, shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace(
      'gardFSpread(vTreePos, vCardNrm)',
      '(dot(vTreePos, vec3(1.0, 0.0, 0.0)) / 0.065)'
    );
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#probC'; };
  canopy.needsUpdate = true;
  return 'probC armed';
})()
