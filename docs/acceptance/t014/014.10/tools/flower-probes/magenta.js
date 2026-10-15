(() => {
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
    // 花域强制洋红不透明（SDF 跳过——路由/几何/管线的仲裁注入）
    shader.fragmentShader = shader.fragmentShader.replace(
      'float gardFAlpha = gardFlowerAlpha(vUv, gardFSpread(vTreePos, vCardNrm), vLeafRand, gardFAge, gardFRdl, gardFTint, gardFBud, gardFCyx, gardFSti);',
      'float gardFAlpha = 1.0; gardFAge = 0.0; gardFRdl = 0.5; gardFTint = 1.0; gardFBud = 0.0; gardFCyx = 0.0; gardFSti = 0.0;'
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      'diffuseColor.rgb = gardFCol;',
      'diffuseColor.rgb = vec3(1.0, 0.0, 1.0);'
    );
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#magenta'; };
  canopy.needsUpdate = true;
  return 'magenta armed';
})()
