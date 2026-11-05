// T027.6 Step 2 材质真实编译验证（假山叠石三卡 6 槽 + 缝场苔覆 + 缝带勾缝 + 与置石
// 域界并置 + 转台——console 零错零警）。机位口径沿 027.2–027.5 实证协议：
// place → view(az/el 定方向) → freezeTime(25) → Home（place 触发自动对焦 fly-to
// 覆盖 view() 位置——view 只贡献方向、Home 才是落距者）；近景用 wheel 缩放补偿。
// 谱系覆盖面（本批必编译 program 全集）：rockery-grain（default 土黄/weathered 灰褐
// 6 槽——新键首编译，跨底色共享 program）/ rockery-moss（moss 6 槽——缝场主导
// 复合富集带苔覆新键）。
// 假山 = 手放置主景件（全高 1.3–4.0m、横向展幅 1.8–4.0m）——中距主消费 3–10m 口径
//（vs 027.5 汀步 2–4m、027.4 倒木 4–13m）；山脚湿带/埋土过渡帧用低角 el15。
const FRAMES = 'docs/acceptance/t027/027.6/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02706Console = [];
    const push = (level) => (...a) => window.__t02706Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 槽种子探针（size:6 路由——027.2–027.5 实测 first {0:6,1:3,2:1,3:4,4:2,5:10} 复核）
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
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { label, placed, stats: { dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs }, file };
  };

  const RK = 'asset_rockery';
  const V = { mid: { azimuthDeg: 35, elevationDeg: 28 }, card: { azimuthDeg: 90, elevationDeg: 26 }, low: { azimuthDeg: 70, elevationDeg: 15 }, high: { azimuthDeg: 25, elevationDeg: 50 } };
  const first = probe.first, pairs = probe.pairs;
  // 槽全高（模块头面数账 canonical 实测）：3.96/3.51/2.99/2.33/1.63/1.31 m → 落距分档
  const dist = [9.5, 8.5, 7.5, 6.0, 4.5, 4.0];

  // ── 批 1：6 槽身份（default 卡——rockery-grain program 全槽编译）────────────
  for (let slot = 0; slot < 6; slot++) {
    results.push(await shot(`slot${slot}-default`, { assetId: RK, count: 1, seedBase: first[String(slot)], jitter: false }, { ...V.mid, distance: dist[slot] }, `slot-${slot}-default.png`));
  }

  // ── 批 2：三卡排（同槽连续对——default 土黄 / weathered 灰褐 / moss 苔面）──────
  results.push(await shot('trio0-three-cards', { assetId: RK, count: 3, seedBase: pairs['0'], presets: ['default', 'weathered', 'moss'], spacing: 4.5, jitter: false }, { ...V.card, distance: 13 }, 'cards-slot0-default-weathered-moss.png'));
  results.push(await shot('trio3-three-cards', { assetId: RK, count: 3, seedBase: pairs['3'], presets: ['default', 'weathered', 'moss'], spacing: 3.2, jitter: false }, { ...V.card, distance: 9.5 }, 'cards-slot3-default-weathered-moss.png'));

  // ── 批 3：苔覆近景（moss 卡——缝场富集 + 收顶排除 + 下部湿带读向）────────────
  results.push(await shot('moss-slot1-mid', { assetId: RK, count: 1, seedBase: first['1'], preset: 'moss', jitter: false }, { ...V.mid, distance: 6.5 }, 'moss-slot1-mid.png', () => wheel(-3)));
  results.push(await shot('moss-slot0-summit', { assetId: RK, count: 1, seedBase: first['0'], preset: 'moss', jitter: false }, { ...V.high, distance: 7.5 }, 'moss-slot0-summit.png', () => wheel(-2)));
  results.push(await shot('moss-slot3-lowfoot', { assetId: RK, count: 1, seedBase: first['3'], preset: 'moss', jitter: false }, { ...V.low, distance: 4.2 }, 'moss-slot3-lowfoot.png', () => wheel(-2)));

  // ── 批 4：缝带勾缝近景（default 卡——缝壁/叠压面深暗读向）────────────────────
  results.push(await shot('seam-slot1-default', { assetId: RK, count: 1, seedBase: first['1'], jitter: false }, { ...V.mid, distance: 6.0 }, 'seam-slot1-default.png', () => wheel(-4)));
  results.push(await shot('seam-slot3-weathered', { assetId: RK, count: 1, seedBase: first['3'], preset: 'weathered', jitter: false }, { ...V.mid, distance: 4.6 }, 'seam-slot3-weathered.png', () => wheel(-3)));

  // ── 批 5：域界并置混排（假山多石叠合 vs garden_rock 特置单石 + 自然小物混排）────
  results.push(await shot('mix-rockery-gardenrock', { assetIds: [RK, 'asset_garden_rock'], count: 4, seedBase: 61, presets: ['default', 'moss'], spacing: 5.0, jitter: false }, { ...V.mid, distance: 14 }, 'mix-rockery-gardenrock.png'));
  results.push(await shot('mix-natural', { assetIds: [RK, 'asset_garden_rock', 'asset_stepping_stone'], count: 6, seedBase: 77, presets: ['default', 'weathered', 'moss'], spacing: 4.6, jitter: false }, { ...V.mid, distance: 16 }, 'mix-rockery-natural.png'));

  // ── 批 6：转台轮（console 干净轮 az 扫描——无合成 pointer/wheel 外动作）────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: RK, count: 4, seedBase: 212, presets: ['default', 'weathered', 'moss'], spacing: 5.0, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 11, azimuthDeg: az, elevationDeg: 30 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02706Console`);

  return { probe, results, turntableConsole };
};
