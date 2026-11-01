// T027.3 Step 4 视觉验收批 A：身份 6 槽 + 同帧棱圆差分 + Contact Sheet（6 槽×3 卡）+
// 域界并置（field_rock 散布随机组 vs garden_rock 观赏置石）+ 材质三件（pebble-smooth 定义 /
// 棱圆同帧差分 / moss 上部苔带）+ 埋低角 + 粒径谱 + 人锚横照 + tri/dc 对账。
// 机位口径沿 027.2 O-1 实证协议：place → view(方向) → freezeTime(25) → Home；近景 wheel 补偿。
const FRAMES = 'docs/acceptance/t027/027.3/frames';
const F = 'asset_field_rock', G = 'asset_garden_rock', S = 'asset_tree_stump', P = 'asset_people_standing';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02703ConsoleA = [];
    const push = (level) => (...a) => window.__t02703ConsoleA.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-a-on';
  })()`);

  // 页内路由计算：first 种子 / 组合配对 / 组内槽序 / 期望 tri 和
  const routing = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const slotOf = (s) => mod.shapeSlotOf(s, 6);
    const first = {}; for (let s = 1; s < 20000; s++) { const k = slotOf(s); if (first[k] === undefined) first[k] = s; if (Object.keys(first).length === 6) break; }
    const pair13 = { seeds: [3, 4], slots: [slotOf(3), slotOf(4)] };
    const contact = []; for (let i = 0; i < 18; i++) contact.push({ i, seed: 200 + i, slot: slotOf(200 + i), card: ['default','ochre','moss'][i % 3] });
    const spectrum = []; for (let i = 0; i < 6; i++) spectrum.push({ i, seed: 212 + i, slot: slotOf(212 + i) });
    const domainField = []; for (let i = 0; i < 8; i++) domainField.push(slotOf(200 + i));
    const domainGarden = []; for (let i = 8; i < 16; i++) domainGarden.push(slotOf(200 + i));
    const anchor = []; for (let i = 0; i < 12; i++) anchor.push(slotOf(200 + i));
    const TRI = { 0: 500, 1: 768, 2: 720, 3: 320, 4: 180, 5: 180 };
    const sumTri = (arr) => arr.reduce((t, k) => t + TRI[k], 0);
    return { first, pair13, contact, spectrum, domainField, domainGarden, anchor,
      expect: { contactTri: sumTri(contact.map((c) => c.slot)), batch9Tri: sumTri(contact.slice(0, 9).map((c) => c.slot)), spectrumIsPerm: new Set(spectrum.map((s) => s.slot)).size === 6 } };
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
    if (postHome) { await postHome(); await sleep(700); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    return { label, placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs, file };
  };

  // 空场景基线
  results.push({ label: 'empty-baseline', ...(await evalJs(`window.__tree3aPerf.stats()`)) });

  // ── ① 身份帧 ×6（jitter false = 纯槽形；az35 el45 轮廓/磨圆/嵌土同判）──────────────
  const IDENT_DIST = [5, 5, 5, 2.5, 2.5, 2.5];
  for (let slot = 0; slot < 6; slot++) {
    results.push(await shot(`slot${slot}-identity`,
      { assetId: F, count: 1, seedBase: routing.first[String(slot)], jitter: false },
      { azimuthDeg: 35, elevationDeg: 45, distance: IDENT_DIST[slot] },
      `slot-${slot}-identity.png`));
  }

  // ── ② 同帧棱圆差分（seeds 3/4 → 槽1棱角 + 槽3圆 同帧并置）────────────────────
  results.push(await shot('ident-diff-angular-vs-round',
    { assetId: F, count: 2, seedBase: 3, spacing: 2.0, jitter: false },
    { azimuthDeg: 70, elevationDeg: 35, distance: 3.5 },
    'ident-diff-angular-vs-round.png'));

  // ── ③ Contact Sheet：18 枚 seedBase 200 三卡 round-robin（散布消费形态 jitter on）────
  results.push(await shot('contact-sheet',
    { assetId: F, count: 18, seedBase: 200, presets: ['default', 'ochre', 'moss'], spacing: 2.2, jitter: true },
    { azimuthDeg: 35, elevationDeg: 50, distance: 14 },
    'contact-sheet-6slots-3cards.png'));

  // ── ④ 域界并置：左 2 列 field_rock（散布随机组）vs 右 2 列 garden_rock（观赏置石）────
  const domainIds = [F, F, G, G, F, F, G, G, F, F, G, G, F, F, G, G];
  results.push(await shot('domain-field-vs-garden',
    { assetIds: domainIds, count: 16, seedBase: 200, spacing: 2.4, jitter: true },
    { azimuthDeg: 35, elevationDeg: 35, distance: 12 },
    'domain-field-vs-garden.png'));
  results.push(await shot('domain-field-vs-garden-side',
    { assetIds: domainIds, count: 16, seedBase: 200, spacing: 2.4, jitter: true },
    { azimuthDeg: 90, elevationDeg: 30, distance: 12 },
    'domain-field-vs-garden-side.png'));

  // ── ⑤ 材质三件：pebble-smooth 定义近景（槽 2 圆 · 零方向槽 + 缎面）────────────
  results.push(await shot('pebble-smooth-slot2',
    { assetId: F, count: 1, seedBase: routing.first['2'], jitter: false },
    { azimuthDeg: 60, elevationDeg: 35, distance: 4 },
    'pebble-smooth-slot2.png', () => wheel(-6)));
  // moss 上部苔带近景（v 向 g−b 采样面——027.1 moss 下部带方向相反）
  results.push(await shot('moss-band-slot2-step4',
    { assetId: F, count: 1, seedBase: routing.first['2'], preset: 'moss', jitter: false },
    { azimuthDeg: 60, elevationDeg: 30, distance: 3.5 },
    'moss-band-slot2-step4.png', () => wheel(-5)));

  // ── ⑥ 埋深低角（el10 贴地平视——下缘嵌土读向）────────────────────────────
  results.push(await shot('burial-lowangle-slot1',
    { assetId: F, count: 1, seedBase: routing.first['1'], jitter: false },
    { azimuthDeg: 90, elevationDeg: 10, distance: 3 },
    'burial-lowangle-slot1.png'));
  results.push(await shot('burial-lowangle-slot2',
    { assetId: F, count: 1, seedBase: routing.first['2'], jitter: false },
    { azimuthDeg: 90, elevationDeg: 10, distance: 3.5 },
    'burial-lowangle-slot2.png'));

  // ── ⑦ 粒径谱（seedBase 212 六连续 = 0-5 置换——027.2 同款口径）────────────────
  results.push(await shot('size-spectrum',
    { assetId: F, count: 6, seedBase: 212, spacing: 1.6, jitter: false },
    { azimuthDeg: 35, elevationDeg: 30, distance: 7 },
    'size-spectrum-6slots.png'));

  // ── ⑧ 人锚横照（人 1.68 + 野石组 + 置石/树桩组景——漂石不过人头）──────────────
  const anchorIds = [F, G, F, S, F, P, F, G, S, F, G, F];
  results.push(await shot('scale-human-anchor',
    { assetIds: anchorIds, count: 12, seedBase: 200, spacing: 2.4, jitter: true },
    { azimuthDeg: 35, elevationDeg: 25, distance: 8 },
    'scale-human-anchor.png'));

  // ── ⑨ tri ×N 对账批（9 枚 default 卡 jitter false——期望和 = Σ槽 tri）────────────
  results.push(await shot('tri-batch-9',
    { assetId: F, count: 9, seedBase: 200, jitter: false },
    { azimuthDeg: 35, elevationDeg: 50, distance: 10 },
    'tri-batch-9.png'));

  const consoleA = await evalJs('window.__t02703ConsoleA');
  return { routing, results, consoleA };
};
