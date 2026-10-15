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
      'diffuseColor.a = gardFAlpha;\ngardCardAlpha = gardFAlpha;',
      'diffuseColor.a = 1.0;\ngardCardAlpha = gardFAlpha;'
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      'gl_FragColor = vec4( step(0.5, gardCardAlpha), step(0.5, gardCardAlpha), step(0.5, gardCardAlpha), 1.0 );'
    );
  };
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#binalpha'; };
  canopy.needsUpdate = true;
  return 'binalpha armed';
})()
