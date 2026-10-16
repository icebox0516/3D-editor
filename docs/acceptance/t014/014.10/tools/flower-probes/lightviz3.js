// T014.10 修复轮 3（park-shader-agent）深挖载荷 lightviz3：直射链各因子数值读回。
// 模式：
//   chain  R = directionalLights[0].color.r / 2.4（1.0 = 色 (2.4,…) 健康）
//          G = length(directionalLights[0].direction)（1.0 = 单位向量）
//          B = saturate(dot(geometryNormal, directionalLights[0].direction))（未归一 dir 的原始 N·L）
//   manual RGB = 手工复算直射漫射 = dotNL·color·BRDF_Lambert(diffuseColor.rgb·(1−metalness))（saturate 后）
//   albedo RGB = diffuseColor.rgb（光照消费位 albedo）
//   refl   RGB = normalize(geometryNormal)·0.5+0.5（实效着色法线朝向 sanity）
// 用法：eval 本文件 → lightvizDeep('<mode>') → lightvizHug(2) → screenshot → 像素读回。
(() => {
  window.lightvizDeep = function (mode) {
    if (!['chain', 'manual', 'albedo', 'refl'].includes(mode)) return 'unknown mode ' + mode;
    window.__gardenia.unmount();
    window.__gardenia.mount();
    window.__gardenia.freezeTime();
    const scene = window.__envProbe.scene;
    let mesh = null;
    scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
    const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
    const orig = canopy.onBeforeCompile;
    const origKey = canopy.customProgramCacheKey;
    canopy.onBeforeCompile = (shader, renderer) => {
      orig.call(canopy, shader, renderer);
      let expr = '';
      if (mode === 'chain') {
        expr = 'gl_FragColor = vec4( clamp( directionalLights[0].color.r / 2.4, 0.0, 1.0 ), clamp( length( directionalLights[0].direction ), 0.0, 1.0 ), saturate( dot( geometryNormal, directionalLights[0].direction ) ), 1.0 );';
      } else if (mode === 'manual') {
        expr = 'gl_FragColor = vec4( saturate( saturate( dot( geometryNormal, directionalLights[0].direction ) ) * directionalLights[0].color * BRDF_Lambert( diffuseColor.rgb * ( 1.0 - metalnessFactor ) ) ), 1.0 );';
      } else if (mode === 'albedo') {
        expr = 'gl_FragColor = vec4( clamp( diffuseColor.rgb, 0.0, 1.0 ), 1.0 );';
      } else {
        expr = 'gl_FragColor = vec4( normalize( geometryNormal ) * 0.5 + 0.5, 1.0 );';
      }
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', expr);
      shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <colorspace_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <fog_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>', '');
    };
    canopy.customProgramCacheKey = function () { return origKey.call(this) + '#lightviz3-' + mode; };
    canopy.needsUpdate = true;
    return 'lightviz3 ' + mode + ' armed';
  };
  return 'lightviz3 ready: chain,manual,albedo,refl';
})()
