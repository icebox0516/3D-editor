// T027.6 GAP-1 修复后复拍（校准护栏终态复拍口径——只拍受影响机位 + 一张基线帧，不整套
// 重拍）。修复 = isMainCap 实现支撑面就座 + y 微缩放保 maxY=H；视觉影响面 = 每槽收顶石
// 下移 ~0.13–0.73m（峰顶轮廓/顶部区域）+ uv v 场随实现高度重算（苔覆 v 分带微移）。
// 复拍清单：身份 ×6（同参覆盖）+ 基线 Contact Sheet ×1 + 收顶仲裁 ×3（cap-slot1-front/
// side + cap-slot3-lowangle）+ 转台 az 0–300 六向 console 判读。机位/落距口径逐参数复制
// 自 verify-main.mjs（批 A/B/I）与 cap-arbitration.mjs——同参 = 同 seed/同 view/同 wheel/
// 同 Home 落距协议，旧帧同名覆盖。
const FRAMES = 'docs/acceptance/t027/027.6/frames';
const RK = 'asset_rockery';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02706vConsole = [];
    const push = (level) => (...a) => window.__t02706vConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // ── 金丝雀（环境协议复检：主视口 canvas 拓扑 + webgl2）────────────────────────
  const canary = await evalJs(`(() => {
    const cvs = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.width, h: c.height }));
    const gl = document.createElement('canvas').getContext('webgl2');
    return { canvases: cvs, webgl2: !!gl };
  })()`);

  // ── 探针：槽种子路由（first/contactBase——与 Step 4 记档 {0:6,1:3,2:1,3:4,4:2,5:10} / 212 对账）──
  const probe = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (Object.keys(first).length === 6) break;
    }
    let contactBase = null, contactOrder = null;
    for (let s = 1; s < 20000; s++) {
      const seen = new Set();
      for (let i = 0; i < 6; i++) seen.add(mod.shapeSlotOf(s + i, 6));
      if (seen.size === 6) { contactBase = s; contactOrder = [0,1,2,3,4,5].map((i) => mod.shapeSlotOf(s + i, 6)); break; }
    }
    return { first, contactBase, contactOrder };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const wheel = (n) => evalJs(`(() => {
    const c = document.querySelector('canvas');
    for (let i = 0; i < Math.abs(${n}); i++) {
      c.dispatchEvent(new WheelEvent('wheel', { deltaY: ${n} < 0 ? -120 : 120, clientX: 960, clientY: 500, bubbles: true, cancelable: true }));
    }
    return 'wheel';
  })()`);

  // 通用取证 shot（与 verify-main.mjs 逐行同式：place → view → freeze → Home → 后补 → 截图 → stats → clear）
  const shot = async (placeOpts, viewOpts, file, postHome = null) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    if (postHome) { await postHome(); await sleep(600); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs, file };
  };

  const results = { identity: [], frames: [] };

  // ── 复拍 1：身份 ×6（verify-main 批 A 同参——first 槽锚 + V.mid az35/el28 + 槽分档落距）──
  const V = { mid: { azimuthDeg: 35, elevationDeg: 28 } };
  const dist = [9.5, 8.5, 7.5, 6.0, 4.5, 4.0];
  for (let slot = 0; slot < 6; slot++) {
    results.identity.push(await shot(
      { assetId: RK, count: 1, seedBase: probe.first[String(slot)], jitter: false },
      { ...V.mid, distance: dist[slot] },
      `slot-${slot}-identity.png`,
    ));
  }

  // ── 复拍 2：统一基线 Contact Sheet（批 B 同参——base 212 + az35/el30/d26 + spacing 8）──
  results.frames.push(await shot(
    { assetId: RK, count: 6, seedBase: probe.contactBase, spacing: 8.0, jitter: false },
    { azimuthDeg: 35, elevationDeg: 30, distance: 26 },
    'contact-sheet-6slots-default.png',
  ));

  // ── 复拍 3：收顶仲裁 ×3（cap-arbitration.mjs 同参——front/side + slot3-lowangle；
  //    cap-slot1-lowangle 不在本批复拍清单内，旧帧保留）──────────────────────────
  const caps = [
    { seed: 3, view: { azimuthDeg: 35, elevationDeg: 30, distance: 5.0 }, wheel: -6, file: 'cap-slot1-front.png' },
    { seed: 3, view: { azimuthDeg: 110, elevationDeg: 18, distance: 4.6 }, wheel: -5, file: 'cap-slot1-side.png' },
    { seed: 4, view: { azimuthDeg: 35, elevationDeg: 8, distance: 3.4 }, wheel: -4, file: 'cap-slot3-lowangle.png' },
  ];
  for (const s of caps) {
    results.frames.push(await shot(
      { assetId: RK, count: 1, seedBase: s.seed, jitter: false },
      s.view,
      s.file,
      () => wheel(s.wheel),
    ));
  }

  // ── 复拍 4：转台轮 az 0–300 六向（批 I 同参——console 零错误零警告判读）──────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: RK, count: 4, seedBase: 212, presets: ['default', 'weathered', 'moss'], spacing: 6.0, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 12, azimuthDeg: az, elevationDeg: 30 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02706vConsole`);

  return { canary, probe, results, turntableConsole };
};
