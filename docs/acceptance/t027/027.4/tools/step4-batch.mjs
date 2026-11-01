// T027.4 Step 4 视觉验收批 A（027.3 visual-batch 范式移植 deadwood）：
//   ① 身份 ×6 槽（躺卧姿态/断口读向/皮周向/腐朽读向/根盘门式/截段体量）
//   ② 断口差分（锯切年轮槽 3 vs 撕裂纤维槽 0 同帧）+ 根盘侧位
//   ③ Contact Sheet（6 槽 × 双卡 12 枚 jitter——统一基线）
//   ④ 域界并置（deadwood 躺倒组 vs tree_stump 竖桩组同场——族门预埋验收位）
//   ⑤ 苔覆位 A/B（decayed vs default 同 seed 同机位——u 周向梯度带像素承证面）
//   ⑥ 尺度横照（人锚 1.68 并置）+ 树石木野组景（garden_rock+field_rock+stump+deadwood+camphor+麦冬）
//   ⑦ tri/dc 对账（单实例 ×6 / 同槽对合批 / 9 长木批）+ decayed 分区组数探针
//   ⑧ 转台轮（console 干净轮 az 扫描）
// 机位口径沿 027.2 O-1 实证协议：place → view(方向) → freezeTime(25) → Home；近景 wheel 补偿。
const FRAMES = 'docs/acceptance/t027/027.4/frames/step4';
const DW = 'asset_deadwood', TS = 'asset_tree_stump', GR = 'asset_garden_rock', FR = 'asset_field_rock';
const CAMPHOR = 'asset_tree_camphor', OPHIO = 'asset_herb_ophiopogon', P = 'asset_people_standing';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5297');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02704ConsoleA = [];
    const push = (level) => (...a) => window.__t02704ConsoleA.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-a-on';
  })()`);

  // 页内路由计算：first 种子 / (槽3,槽0) 连续对 / 长木批槽序与 tri 和 / decayed 组数探针
  const routing = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const slotOf = (s) => mod.shapeSlotOf(s, 6);
    const first = {}; for (let s = 1; s < 20000; s++) { const k = slotOf(s); if (first[k] === undefined) first[k] = s; if (Object.keys(first).length === 6) break; }
    let sawTornPair = null;
    for (let s = 1; s < 50000; s++) { if (slotOf(s) === 3 && slotOf(s + 1) === 0) { sawTornPair = s; break; } }
    const longSlots = []; for (let i = 0; i < 9; i++) longSlots.push(slotOf(322 + i));
    const TRI = { 0: 600, 1: 788, 2: 470, 3: 520, 4: 520, 5: 324 };
    // decayed 分区组数 + 跨卡同构（顶点数同长）探针——「组数恒 2 不随卡变」在证
    const am = await import('/src/runtime/procedural/assets/asset_deadwood.asset.ts');
    const decayProbe = [];
    for (const slot of [0, 2, 3]) {
      const seed = mod.morphSeedOf('asset_deadwood', slot);
      const a = am.build({ seed, preset: 'default' }), c = am.build({ seed, preset: 'decayed' });
      decayProbe.push({
        slot, groupsDefault: a.geometry.groups.length, groupsDecayed: c.geometry.groups.length,
        posDefault: a.geometry.attributes.position.count, posDecayed: c.geometry.attributes.position.count,
        samePosCount: a.geometry.attributes.position.count === c.geometry.attributes.position.count,
      });
      a.geometry.dispose(); a.material.forEach((m) => m.dispose());
      c.geometry.dispose(); c.material.forEach((m) => m.dispose());
    }
    return { first, sawTornPair, longSlots, expectLongTri: longSlots.reduce((t, k) => t + TRI[k], 0), decayProbe };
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
    const dist = await evalJs(`window.__tree3aPerf.distribution()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    const d = dist?.instances ?? dist;
    return { label, placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs, dist: d, file };
  };

  results.push({ label: 'empty-baseline', ...(await evalJs(`window.__tree3aPerf.stats()`)) });

  // ── ① 身份帧 ×6（jitter false 纯槽形；az35 中近机位——身份三要素同判）──────────────
  const IDENT = [
    { slot: 0, d: 5, el: 45 }, { slot: 1, d: 7, el: 40 }, { slot: 2, d: 5, el: 35 },
    { slot: 3, d: 3, el: 45 }, { slot: 4, d: 2.5, el: 45 }, { slot: 5, d: 3, el: 45 },
  ];
  for (const it of IDENT) {
    results.push(await shot(`slot${it.slot}-identity`,
      { assetId: DW, count: 1, seedBase: routing.first[String(it.slot)], jitter: false },
      { azimuthDeg: 35, elevationDeg: it.el, distance: it.d },
      `slot-${it.slot}-identity.png`));
  }

  // ── ② 根盘侧位（槽 1 门式立面读向）+ 断口差分（槽3 锯切 + 槽0 撕裂 同帧端向）────────
  results.push(await shot('slot1-rootplate-side',
    { assetId: DW, count: 1, seedBase: routing.first['1'], jitter: false },
    { azimuthDeg: 270, elevationDeg: 25, distance: 7 },
    'slot-1-rootplate-side.png'));
  results.push(await shot('endface-diff-saw-vs-torn',
    { assetId: DW, count: 2, seedBase: routing.sawTornPair, spacing: 3.4, jitter: false },
    { azimuthDeg: 270, elevationDeg: 18, distance: 5 },
    'endface-diff-saw-vs-torn.png', () => wheel(-4)));

  // ── ③ Contact Sheet：12 枚 seedBase 253 双卡 round-robin（每槽 ≥2——散布消费形态 jitter on）──
  results.push(await shot('contact-sheet',
    { assetId: DW, count: 12, seedBase: 253, presets: ['default', 'decayed'], spacing: 3.6, jitter: true },
    { azimuthDeg: 35, elevationDeg: 50, distance: 16 },
    'contact-sheet-6slots-2cards.png'));

  // ── ④ 域界并置：deadwood 躺倒组（左 2 列）vs tree_stump 竖桩组（右 2 列）同场────────
  const domainIds = [DW, DW, TS, TS, DW, DW, TS, TS, DW, DW, TS, TS, DW, DW, TS, TS];
  results.push(await shot('domain-deadwood-vs-stump',
    { assetIds: domainIds, count: 16, seedBase: 200, spacing: 3.2, jitter: true },
    { azimuthDeg: 35, elevationDeg: 32, distance: 15 },
    'domain-deadwood-vs-stump.png'));
  results.push(await shot('domain-deadwood-vs-stump-side',
    { assetIds: domainIds, count: 16, seedBase: 200, spacing: 3.2, jitter: true },
    { azimuthDeg: 90, elevationDeg: 28, distance: 15 },
    'domain-deadwood-vs-stump-side.png'));

  // ── ⑤ 苔覆位 A/B：decayed vs default 同 seed 同机位（u 周向梯度带像素承证面）────────
  const mossCam = { azimuthDeg: 60, elevationDeg: 28, distance: 5 };
  results.push(await shot('moss-uscandecayed-slot0',
    { assetId: DW, count: 1, seedBase: routing.first['0'], preset: 'decayed', jitter: false },
    mossCam, 'moss-uscandecayed-slot0.png', () => wheel(-6)));
  results.push(await shot('moss-uscan-default-slot0',
    { assetId: DW, count: 1, seedBase: routing.first['0'], jitter: false },
    mossCam, 'moss-uscan-default-slot0.png', () => wheel(-6)));

  // ── ⑥ 尺度横照：人锚 1.68 并置（径级 10–40cm 及腿读向 + 长轴展幅读向）──────────────
  const anchorIds = [DW, P, DW, DW, DW, DW, DW, DW];
  results.push(await shot('scale-human-anchor',
    { assetIds: anchorIds, count: 8, seedBase: 200, spacing: 3.0, jitter: true },
    { azimuthDeg: 35, elevationDeg: 22, distance: 9 },
    'scale-human-anchor.png'));

  // ── ⑥b 树石木野组景（garden_rock+field_rock+tree_stump+deadwood+香樟+麦冬——散布消费语境）──
  const groupIds = [DW, GR, FR, TS, DW, CAMPHOR, DW, OPHIO, FR, TS, GR, DW];
  results.push(await shot('scene-group-wild',
    { assetIds: groupIds, count: 12, seedBase: 200, spacing: 3.6, jitter: true },
    { azimuthDeg: 35, elevationDeg: 25, distance: 14 },
    'scene-group-wild.png'));

  // ── ⑦ tri/dc 对账：同槽对合批（槽 0 ×2——N 实例合 1 桶 dc 不增）+ 9 长木批（Σ槽 tri 精算）──
  results.push(await shot('batch-same-slot-pair',
    { assetId: DW, count: 2, seedBase: 8, jitter: false, spacing: 3.4 },
    { azimuthDeg: 35, elevationDeg: 50, distance: 8 },
    'batch-same-slot-pair.png'));
  results.push(await shot('tri-batch-9-longslots',
    { assetId: DW, count: 9, seedBase: 322, jitter: false, spacing: 3.8 },
    { azimuthDeg: 35, elevationDeg: 50, distance: 14 },
    'tri-batch-9-longslots.png'));

  // ── ⑧ 转台轮（console 干净轮——az 扫描 × 混槽双卡，无截图）──────────────────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: DW, count: 6, seedBase: 200, presets: ['default', 'decayed'], spacing: 3.4, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 12, azimuthDeg: az, elevationDeg: 50 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs('window.__t02704ConsoleA');

  return { routing, results, turntableConsole };
};
