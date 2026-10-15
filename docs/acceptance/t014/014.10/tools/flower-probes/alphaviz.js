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
    // 真 SDF alpha 照算，但强制不裁切 + 把 alpha 画成灰度
    shader.fragmentShader = shader.fragmentShader.replace(
      'diffuseColor.a = gardFAlpha;\ngardCardAlpha = gardFAlpha;',
      'diffuseColor.a = 1.0;\ngardCardAlpha = gardFAlpha;'
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      'diffuseColor.rgb = gardFCol;',
      'diffuseColor.rgb = vec3(gardFAlpha);'
    );
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#alphaviz'; };
  canopy.needsUpdate = true;
  return 'alphaviz armed';
})()
