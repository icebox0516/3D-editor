// T014.10 复验轮 Phase A2 载荷：活体 HLSL 捕获（WEBGL_debug_shaders.getTranslatedShaderSource）
// —— 经 compileShader 包装在后续一切（重）编译时抓转译 HLSL；随后 unmount+mount 触发
// 产品花程序（含修复守卫）新鲜编译 → window.__hlsl（frag=true 项含 gardFlowerAlpha 即产品花程序）。
// 落盘：tmp-hlsl-live-fixed.txt（vs tmp-hlsl-orig-product.txt 修复前基线）。
(() => {
  const c = Array.from(document.querySelectorAll('canvas')).sort((a, b) => b.width * b.height - a.width * a.height)[0];
  const gl = c.getContext('webgl2');
  const ext = gl.getExtension('WEBGL_debug_shaders');
  if (!ext) return 'NO WEBGL_debug_shaders';
  window.__hlsl = [];
  const orig = gl.compileShader.bind(gl);
  gl.compileShader = function (sh) {
    orig(sh);
    try {
      const t = ext.getTranslatedShaderSource(sh);
      const isFrag = gl.getShaderParameter(sh, gl.SHADER_TYPE) === gl.FRAGMENT_SHADER;
      window.__hlsl.push({ frag: isFrag, src: t });
    } catch (e) { window.__hlsl.push({ frag: null, src: 'ERR ' + e.message }); }
  };
  window.__gardenia.unmount();
  window.__gardenia.mount();
  window.__gardenia.freezeTime();
  window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 });
  return 'hlsl hook armed on ' + c.width + 'x' + c.height;
})()
