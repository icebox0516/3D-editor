// T027.5 Step 2 材质真实编译验证（汀步石三卡 6 槽 + 踩踏排除带 + 与置石/野石混排
// + 转台——console 零错零警）。机位口径沿 027.2/027.3/027.4 实证协议：
// place → view(az/el 定方向) → freezeTime(25) → Home（place 触发自动对焦 fly-to
// 覆盖 view() 位置——view 只贡献方向、Home 才是落距者）；近景用 wheel 缩放补偿。
// 谱系覆盖面（本批必编译 program 全集）：stepping-grain（default/ochre 6 槽——新键
// 首编译，跨底色共享 program）/ stepping-moss（moss 6 槽——踩踏排除带苔覆新键）。
// 汀步 = 贴地平件（进深 0.3–0.75m、出露 0.03–0.09m）——俯视/低角度小距离口径
//（distance 2–4m，vs 027.4 倒木 4–13m）；侧水线带帧用低角 el18。
const FRAMES = 'docs/acceptance/t027/027.5/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02705Console = [];
    const push = (level) => (...a) => window.__t02705Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 槽种子探针（size:6 路由——027.2/027.3/027.4 实测 first {0:6,1:3,2:1,3:4,4:2,5:10} 复核）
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

  const SS = 'asset_stepping_stone';
  const V = { top: { azimuthDeg: 35, elevationDeg: 55 }, top65: { azimuthDeg: 25, elevationDeg: 65 }, low: { azimuthDeg: 70, elevationDeg: 18 } };
  const first = probe.first, pairs = probe.pairs;

  // ── 批 1：6 槽身份（default 卡——stepping-grain program 全槽编译）────────────
  for (let slot = 0; slot < 6; slot++) {
    results.push(await shot(`slot${slot}-default`, { assetId: SS, count: 1, seedBase: first[String(slot)], jitter: false }, { ...V.top, distance: 2.4 }, `slot-${slot}-default.png`));
  }

  // ── 批 2：三卡差分（同槽连续对——moss 踩踏排除带 vs default 干石；三卡排）──────
  results.push(await shot('pair0-default-moss', { assetId: SS, count: 2, seedBase: pairs['0'], presets: ['default', 'moss'], spacing: 1.1, jitter: false }, { azimuthDeg: 90, elevationDeg: 55, distance: 2.6 }, 'cards-slot0-default-moss.png'));
  results.push(await shot('trio3-three-cards', { assetId: SS, count: 3, seedBase: pairs['3'], presets: ['default', 'ochre', 'moss'], spacing: 0.9, jitter: false }, { azimuthDeg: 90, elevationDeg: 55, distance: 2.8 }, 'cards-slot3-default-ochre-moss.png'));

  // ── 批 3：踩踏排除带近景（moss 卡俯视——踏面中央露石/边缘苔富集读向）+ 侧水线带 ──
  results.push(await shot('exclusion-slot0-top', { assetId: SS, count: 1, seedBase: first['0'], preset: 'moss', jitter: false }, { ...V.top65, distance: 2.2 }, 'exclusion-slot0-moss-top.png', () => wheel(-3)));
  results.push(await shot('exclusion-slot5-top', { assetId: SS, count: 1, seedBase: first['5'], preset: 'moss', jitter: false }, { ...V.top65, distance: 1.9 }, 'exclusion-slot5-moss-top.png', () => wheel(-3)));
  results.push(await shot('waterline-slot0-low', { assetId: SS, count: 1, seedBase: first['0'], preset: 'moss', jitter: false }, { ...V.low, distance: 1.6 }, 'waterline-slot0-moss-low.png', () => wheel(-2)));
  results.push(await shot('waterline-slot3-default-low', { assetId: SS, count: 1, seedBase: first['3'], jitter: false }, { ...V.low, distance: 1.8 }, 'waterline-slot3-default-low.png', () => wheel(-2)));

  // ── 批 4：与置石/野石/树桩混排（域界并置 + 跨资产石语言协调在证）──────────────
  results.push(await shot('mix-garden-rock', { assetIds: [SS, 'asset_garden_rock'], count: 4, seedBase: 61, presets: ['default', 'moss'], spacing: 2.2, jitter: false }, { ...V.top, distance: 5.5 }, 'mix-stepping-gardenrock.png'));
  results.push(await shot('mix-natural', { assetIds: [SS, 'asset_field_rock', 'asset_tree_stump'], count: 6, seedBase: 77, presets: ['default', 'ochre', 'moss'], spacing: 2.4, jitter: false }, { ...V.top, distance: 7 }, 'mix-stepping-natural.png'));

  // ── 批 5：成链散布（步距 ~0.6m 语义 + jitter 全向——散布消费形态）────────────
  results.push(await shot('chain-9', { assetId: SS, count: 9, seedBase: 212, presets: ['default', 'moss', 'ochre'], spacing: 1.9, jitter: true }, { ...V.top, distance: 8 }, 'chain-9.png'));

  // ── 批 6：转台轮（console 干净轮 az 扫描——无合成 pointer/wheel 外动作）────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: SS, count: 4, seedBase: 212, presets: ['default', 'moss'], spacing: 1.9, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 4.5, azimuthDeg: az, elevationDeg: 40 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02705Console`);

  return { probe, results, turntableConsole };
};
