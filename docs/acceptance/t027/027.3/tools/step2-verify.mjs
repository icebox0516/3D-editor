// T027.3 Step 2 材质真实编译验证（field_rock 多卡多槽 + console 零错零警）。
// 机位口径沿 027.2 实证协议：place → view(方向 az/el) → freezeTime(25) → Home
//（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献方向、Home 才是落距者）；
// 近景用 wheel 缩放补偿（OrbitControls 滚轮路径，无 pointer capture 介入）。
// 谱系覆盖面（本批必编译 program 全集）：rock-grain+flat（槽 0/1 干石）/
// pebble-smooth+nonflat（槽 2–5 干石）/ pebble-moss+flat（槽 0/1 moss）/
// pebble-moss+nonflat（槽 2–5 moss）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5293');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02703Console = [];
    const push = (level) => (...a) => window.__t02703Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 槽种子探针：shapeSlotOf 最小种子/槽 + 同槽连续对（seedBase 对 count:2 → 同槽两枚）
  const probe = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {}, pairs = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (pairs[slot] === undefined && mod.shapeSlotOf(s + 1, 6) === slot) pairs[slot] = s;
      if (Object.keys(first).length === 6 && Object.keys(pairs).length === 6) break;
    }
    return { first, pairs };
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

  const results = [];
  const shot = async (label, placeOpts, viewOpts, file, postHome = null) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1200);
    if (postHome) { await postHome(); await sleep(600); }
    await screenshot(`docs/acceptance/t027/027.3/frames/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { label, placed, stats: { dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs }, file };
  };

  const ROCK = 'asset_field_rock';
  const V = { az35: { azimuthDeg: 35, elevationDeg: 55 }, az70: { azimuthDeg: 70, elevationDeg: 60 }, az90: { azimuthDeg: 90, elevationDeg: 45 } };
  const first = probe.first, pairs = probe.pairs;

  // ── 身份：6 槽 default（槽 0/1 rock-grain+flat、槽 2–5 pebble-smooth+nonflat）──────
  for (let slot = 0; slot < 6; slot++) {
    results.push(await shot(`slot${slot}-default`, { assetId: ROCK, count: 1, seedBase: first[String(slot)], jitter: false }, { ...V.az35, distance: 5 }, `slot-${slot}-default.png`));
  }

  // ── 谱位分基面差分：槽 1（棱角·rock-grain 竖向侵蚀槽）vs 槽 3（圆·pebble 零方向槽）近景 ──
  results.push(await shot('slot1-grain-closeup', { assetId: ROCK, count: 1, seedBase: first['1'], jitter: false }, { ...V.az70, distance: 5 }, 'recipe-split-slot1-grain.png', () => wheel(-5)));
  results.push(await shot('slot3-pebble-closeup', { assetId: ROCK, count: 1, seedBase: first['3'], jitter: false }, { ...V.az70, distance: 5 }, 'recipe-split-slot3-pebble.png', () => wheel(-5)));

  // ── moss 卡野外语境覆位（上部+侧面苔被带）：圆槽 2/3 + 棱槽 0/1（flat 变体 program）────
  results.push(await shot('moss-slot2', { assetId: ROCK, count: 1, seedBase: first['2'], preset: 'moss', jitter: false }, { ...V.az35, distance: 5 }, 'moss-band-slot2.png', () => wheel(-3)));
  results.push(await shot('moss-slot3', { assetId: ROCK, count: 1, seedBase: first['3'], preset: 'moss', jitter: false }, { ...V.az70, distance: 5 }, 'moss-band-slot3.png', () => wheel(-4)));
  results.push(await shot('moss-slot1-flat', { assetId: ROCK, count: 1, seedBase: first['1'], preset: 'moss', jitter: false }, { ...V.az35, distance: 5 }, 'moss-slot1-flatvariant.png'));

  // ── 同槽双卡 A/B（同槽连续对——slot2/3 圆槽 default↔moss 与 default↔ochre）────────
  results.push(await shot('pair2-default-moss', { assetId: ROCK, count: 2, seedBase: pairs['2'], presets: ['default', 'moss'], spacing: 2.2, jitter: false }, { ...V.az90, distance: 5 }, 'cards2-slot2-default-moss.png'));
  results.push(await shot('pair3-ochre-moss', { assetId: ROCK, count: 2, seedBase: pairs['3'], presets: ['ochre', 'moss'], spacing: 1.4, jitter: false }, { ...V.az90, distance: 4 }, 'cards2-slot3-ochre-moss.png'));

  // ── 多卡多槽混排（三卡 round-robin × 9 枚自然槽铺开——散布消费形态）────────────
  results.push(await shot('scatter-3cards', { assetId: ROCK, count: 9, seedBase: 440, presets: ['default', 'ochre', 'moss'], spacing: 2.6, jitter: true }, { ...V.az35, distance: 12 }, 'scatter-3cards-9.png'));

  // ── 转台轮（console 干净轮 az 扫描——无合成 pointer/wheel 外动作）──────────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: ROCK, count: 4, seedBase: 440, presets: ['default', 'ochre', 'moss'], spacing: 2.6, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 9, azimuthDeg: az, elevationDeg: 55 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02703Console`);

  return { probe, results, turntableConsole };
};
