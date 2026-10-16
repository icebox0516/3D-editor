// T014.10 修复轮 3（park-shader-agent）env-off 范围仲裁：camellia 对照载荷（lightviz 同款，
// 仅 __gardenia→__camellia 替换——探针逻辑逐行同源，对照口径一致）。
// 用法：eval 本文件 → lightvizCamellia('direct') → screenshot → 像素读回。
(() => {
  window.__lightVizModeCam = '';
  window.lightvizCamellia = function (mode) {
    if (!['ndl', 'direct', 'indirect'].includes(mode)) return 'unknown mode ' + mode;
    window.__lightVizModeCam = mode;
    window.__camellia.unmount();
    window.__camellia.mount();
    window.__camellia.freezeTime();
    const scene = window.__envProbe.scene;
    let mesh = null;
    scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
    const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
    const orig = canopy.onBeforeCompile;
    const origKey = canopy.customProgramCacheKey;
    canopy.onBeforeCompile = (shader, renderer) => {
      orig.call(canopy, shader, renderer);
      if (mode === 'ndl') {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          'gl_FragColor = vec4( 0.5 + 0.5 * clamp(dot(geometryNormal, normalize(directionalLights[0].direction)), -1.0, 1.0), gl_FrontFacing ? 1.0 : 0.0, clamp(length(vNormal), 0.0, 1.0), 1.0 );',
        );
      } else if (mode === 'direct') {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          'gl_FragColor = vec4( clamp(reflectedLight.directDiffuse, 0.0, 1.0), 1.0 );',
        );
      } else {
        shader.fragmentShader = shader.fragmentShader.replace(
          '#include <opaque_fragment>',
          'gl_FragColor = vec4( clamp(reflectedLight.indirectDiffuse, 0.0, 1.0), 1.0 );',
        );
      }
      shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <colorspace_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <fog_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>', '');
    };
    canopy.customProgramCacheKey = function () { return origKey.call(this) + '#lightvizcam-' + mode; };
    canopy.needsUpdate = true;
    return 'lightviz-camellia ' + mode + ' armed';
  };
  return 'lightviz-camellia ready: ndl,direct,indirect';
})()
