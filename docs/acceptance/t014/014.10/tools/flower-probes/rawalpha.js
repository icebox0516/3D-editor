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
    // 真实 SDF alpha 照算（gardCardAlpha = gardFAlpha 原式）；强制不裁切；
    // 末段直写 gl_FragColor = (真α, 0.5, 1−α, 1)——绕过全部光照读裸 α
    shader.fragmentShader = shader.fragmentShader.replace(
      'diffuseColor.a = gardFAlpha;\ngardCardAlpha = gardFAlpha;',
      'diffuseColor.a = 1.0;\ngardCardAlpha = gardFAlpha;'
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      'gl_FragColor = vec4( gardCardAlpha, 0.5, 1.0 - gardCardAlpha, 1.0 );'
    );
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#rawalpha'; };
  canopy.needsUpdate = true;
  return 'rawalpha armed';
})()
