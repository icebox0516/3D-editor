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
    // 花域：α≥0.5 → 白 / α<0.5 → 黑；不裁切
    shader.fragmentShader = shader.fragmentShader.replace(
      'diffuseColor.a = gardFAlpha;\ngardCardAlpha = gardFAlpha;',
      'diffuseColor.a = 1.0;\ngardCardAlpha = gardFAlpha;'
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      'diffuseColor.rgb = gardFCol;',
      'diffuseColor.rgb = vec3( step(0.5, gardFAlpha) );'
    );
    // 叶域：暗蓝基色（区分）
    shader.fragmentShader = shader.fragmentShader.replace(
      'diffuseColor.a = gardAlpha;\ngardCardAlpha = gardAlpha;',
      'diffuseColor.a = 1.0;\ngardCardAlpha = gardAlpha;'
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      'diffuseColor.rgb = vec3(0.05286, 0.16827, 0.04231);',
      'diffuseColor.rgb = vec3(0.02, 0.02, 0.45);'
    );
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#final'; };
  canopy.needsUpdate = true;
  return 'final probe armed';
})()
