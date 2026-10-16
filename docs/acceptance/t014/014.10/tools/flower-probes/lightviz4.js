// T014.10 修复轮 3（park-shader-agent）花色末段重算载荷 lightviz4：
// 在 opaque_fragment 位用与 GARD_FLOWER_COLOR 逐式同源的重算（新 out 参——
// 不依赖 map_fragment 域内局部变量作用域）读回花域色公式的实际输出；
// 叶域写纯黑对照。若重算为暖白而 albedo 探针为冷/暗 → map_fragment 注入的
// 赋值在光照前被覆写/丢失；若重算也冷/暗 → 公式输入（site 场）异常。
(() => {
  window.lightvizReflower = function () {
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
      const expr = `
if (vUv.y >= 3.0) {
  float lvzA; float lvzR; float lvzT; float lvzB; float lvzC; float lvzS;
  float lvzAlpha = gardFlowerAlpha(vUv, gardFSpread(vTreePos, vCardNrm), vLeafRand, lvzA, lvzR, lvzT, lvzB, lvzC, lvzS);
  vec3 lvzFCol = mix(vec3(0.92158, 0.89627, 0.82279), vec3(0.80695, 0.67244, 0.35153), lvzA);
  lvzFCol *= vec3(lvzT);
  lvzFCol = mix(lvzFCol, vec3(0.69387, 0.44520, 0.04971), lvzS * 0.92);
  lvzFCol = mix(lvzFCol, vec3(0.04231, 0.10224, 0.03310), lvzC * 0.88);
  vec3 lvzBudCol = mix(vec3(0.83880, 0.83077, 0.74540), vec3(0.04231, 0.10224, 0.03310), smoothstep(0.12, 0.30, lvzR));
  lvzFCol = mix(lvzFCol, lvzBudCol, lvzB * 0.92);
  gl_FragColor = vec4(clamp(lvzFCol, 0.0, 1.0), 1.0);
} else {
  gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
}`;
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', expr);
      shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <colorspace_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <fog_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>', '');
    };
    canopy.customProgramCacheKey = function () { return origKey.call(this) + '#lightviz4-reflower'; };
    canopy.needsUpdate = true;
    return 'lightviz4 reflower armed';
  };
  return 'lightviz4 ready';
})()
