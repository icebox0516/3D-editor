// T014.10 复验轮 Phase A1 载荷：活体花 SDF 求值链数值读回（petviz）
// —— 模式 = magenta 式运行时覆写（onBeforeCompile 注入 + 末段直写 gl_FragColor），
// **禁字面量折叠**（allforce 伪影教训）：表达式在真实 varying 输入上求值，只改输出路由。
// 通道：R = clamp(V,0,1) / G = 0.5 标记 / B = 1−R（花域裸值；叶域全局初值 → (0,0.5,1)）。
// 末段绕过：光照（opaque_fragment 覆写）+ tonemapping/colorspace/fog/dithering 四 include 置空
//   → 读数 = 求值链裸值（仅 8-bit 量化 ±0.002）；MSAA 内像素解析同值（alpha 强制 1 → 满覆盖）。
// 模式（求值链位次）：mask 几何掩膜（常数 1——非输入折叠，无下游消费） / siw gardFSi.w 存在位 /
//   d gardFD 距点心（÷0.9 归一） / c6raw 原始除式复算 gardFRe6/(r²)³（修复前语义——越界/NaN 探测）/
//   pet gardFPet（pow 入参） / pow pow(gardFPet,0.72)（嫌疑算子本体） / rad gardFRad×2（pow 端到端）/
//   alpha 最终 gardFAlpha（对照 JS 锚 45.9% 覆盖）。
// 用法：eval 本文件 → 逐模式 eval petvizFrame('<mode>') → screenshot → tools/petviz-analyze.mjs 读回。
(() => {
  window.__petVizExpr = {
    mask: '1.0',
    siw: 'gardFSi.w',
    d: 'clamp(gardFD / 0.9, 0.0, 1.0)',
    c6raw: 'clamp(0.5 + 0.5 * (gardFRe6 / (gardFR2 * gardFR2 * gardFR2)), 0.0, 1.0)',
    pet: 'gardFPet',
    pow: 'pow(gardFPet, 0.72)',
    rad: 'clamp(gardFRad * 2.0, 0.0, 1.0)',
    alpha: 'clamp(max(max(gardFDiscO, gardFCyxE), gardFDiscB) / 0.03 + 0.5, 0.0, 1.0)',
  };
  window.petvizFrame = function (mode) {
    const expr = window.__petVizExpr[mode];
    if (!expr) return 'unknown mode ' + mode;
    window.__gardenia.unmount();
    window.__gardenia.mount();
    window.__gardenia.freezeTime();
    window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 });
    const scene = window.__envProbe.scene;
    let mesh = null;
    scene.traverse((n) => { if (!mesh && n.isMesh && n.geometry && n.geometry.attributes && n.geometry.attributes.aLeafRand && n.geometry.attributes.aLeafRand.array.some((v) => v > 0)) mesh = n; });
    const canopy = (Array.isArray(mesh.material) ? mesh.material : [mesh.material])[1];
    const orig = canopy.onBeforeCompile;
    const origKey = canopy.customProgramCacheKey;
    canopy.onBeforeCompile = (shader, renderer) => {
      orig.call(canopy, shader, renderer);
      // ① 全局调试变量（片元串首——预声明先于一切函数体使用点）
      shader.fragmentShader = 'float gardDbgV = 0.0;\n' + shader.fragmentShader;
      // ② High 变体 return 前暂存目标量（真实输入求值——零输入折叠）
      const ret = 'return clamp(max(max(gardFDiscO, gardFCyxE), gardFDiscB) / 0.03 + 0.5, 0.0, 1.0);';
      if (!shader.fragmentShader.includes(ret)) throw new Error('petviz: High return line not found');
      shader.fragmentShader = shader.fragmentShader.replace(ret, 'gardDbgV = ' + expr + ';\n  ' + ret);
      // ③ 花域不裁切（整四边形可见——值域读回前提；alpha 通道照算存 gardCardAlpha）
      const headA = 'diffuseColor.a = gardFAlpha;\ngardCardAlpha = gardFAlpha;';
      if (!shader.fragmentShader.includes(headA)) throw new Error('petviz: flower head line not found');
      shader.fragmentShader = shader.fragmentShader.replace(headA, 'diffuseColor.a = 1.0;\ngardCardAlpha = gardFAlpha;');
      // ④ 末段直写（绕过全部后处理——裸值通道）
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', 'gl_FragColor = vec4( gardDbgV, 0.5, 1.0 - gardDbgV, 1.0 );');
      shader.fragmentShader = shader.fragmentShader.replace('#include <tonemapping_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <colorspace_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <fog_fragment>', '');
      shader.fragmentShader = shader.fragmentShader.replace('#include <dithering_fragment>', '');
    };
    canopy.customProgramCacheKey = function () { return origKey.call(this) + '#petviz-' + mode; };
    canopy.needsUpdate = true;
    return 'petviz ' + mode + ' armed (canopy key base ok)';
  };
  return 'petviz ready: ' + Object.keys(window.__petVizExpr).join(',');
})()
