(() => {
  const scene = window.__envProbe.scene;
  let mesh = null;
  scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
  const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
  const orig = canopy.onBeforeCompile;
  window.__gardVS = null;
  canopy.onBeforeCompile = (shader, renderer) => {
    orig.call(canopy, shader, renderer);
    const vs = shader.vertexShader;
    window.__gardVS = {
      vCardNrmDecl: vs.includes('varying vec3 vCardNrm'),
      vCardNrmAssign: vs.includes('vCardNrm = normal'),
      commonRegion: vs.slice(vs.indexOf('#include <common>'), vs.indexOf('#include <common>') + 400),
      beginRegion: vs.slice(vs.indexOf('#include <begin_vertex>'), vs.indexOf('#include <begin_vertex>') + 400),
    };
  };
  const origKey = canopy.customProgramCacheKey;
  canopy.customProgramCacheKey = function () { return origKey.call(this) + '#vsdump'; };
  canopy.needsUpdate = true;
  return 'vs dump armed';
})()
