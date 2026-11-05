// T027.6 Step 4 视觉验收主取证（假山叠石十项位之 1/2/3/5/6/7/8/10——身份×6 + 统一基线
// Contact Sheet + 域界并置 + 材质承接 + 尺度横照 + 多石复合结构近景 + tri/dc 契约 + 转台
// console）。位 4 苔覆差分帧在本脚本（批 D），像素量化独立脚本 pixels-moss.mjs；UI 冒烟
// 独立脚本 ui-smoke.mjs。
// 机位口径沿 027.2–027.6 _step2 实证协议：place → view(az/el 定方向) → freezeTime(25)
// → Home（place 触发自动对焦 fly-to 覆盖 view() 位置——view 只贡献方向、Home 才是落距
// 者）；近景用 wheel 缩放补偿。假山中距主消费 3–10m（Spec §9）。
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

  // ── 金丝雀：主视口 canvas 尺寸拓扑（错绑小地图即弃用——AGENTS 调试取证纪律）──────
  const canary = await evalJs(`(() => {
    const cvs = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.width, h: c.height }));
    const gl = document.createElement('canvas').getContext('webgl2');
    return { canvases: cvs, webgl2: !!gl };
  })()`);

  // ── 探针：槽种子路由 + Contact Sheet 6 连续覆盖搜索 + 同槽 N 连续搜索 ──────────
  const probe = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {}, pairs = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (pairs[slot] === undefined && mod.shapeSlotOf(s + 1, 6) === slot) pairs[slot] = s;
      if (Object.keys(first).length === 6 && Object.keys(pairs).length === 6) break;
    }
    // Contact Sheet：6 连续 seed 恰为 6 槽排列（i=0..5）
    let contactBase = null, contactOrder = null;
    for (let s = 1; s < 20000; s++) {
      const seen = new Set();
      for (let i = 0; i < 6; i++) seen.add(mod.shapeSlotOf(s + i, 6));
      if (seen.size === 6) { contactBase = s; contactOrder = [0,1,2,3,4,5].map((i) => mod.shapeSlotOf(s + i, 6)); break; }
    }
    // 同槽连续：4 连续同槽（任意槽）；不足退 3 连
    let run4 = null, run3 = null;
    for (let s = 1; s < 20000; s++) {
      const a = mod.shapeSlotOf(s, 6);
      let n = 1; while (n < 6 && mod.shapeSlotOf(s + n, 6) === a) n++;
      if (n >= 4 && !run4) run4 = { base: s, slot: a, len: n };
      if (n >= 3 && !run3) run3 = { base: s, slot: a, len: n };
      if (run4) break;
    }
    return { first, pairs, contactBase, contactOrder, run4, run3 };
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

  const results = { identity: [], contract: [], frames: [] };
  // 通用取证 shot（place → view → freeze → Home → 后补动作 → 截图 → stats → clear）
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

  const V = {
    mid: { azimuthDeg: 35, elevationDeg: 28 },     // 中距主方位（SOP N 位同型——假山 3–10m 消费带）
    card: { azimuthDeg: 90, elevationDeg: 26 },    // 三卡排侧位
    low: { azimuthDeg: 70, elevationDeg: 15 },     // 低角（山脚埋土/下部湿带）
    high: { azimuthDeg: 25, elevationDeg: 50 },    // 俯视（收顶排除位）
    side: { azimuthDeg: 110, elevationDeg: 24 },   // 侧方位（结构对照加强位——SOP az110–125 惯例）
  };
  const first = probe.first;
  // 槽全高（模块头 canonical 实测）：3.96/3.51/2.99/2.33/1.63/1.31 m → 落距分档（中距消费）
  const dist = [9.5, 8.5, 7.5, 6.0, 4.5, 4.0];

  // ── 批 A：身份 ×6（default 卡中距逐槽——多石叠合/峰峦轮廓/拉底埋土/峰型差异可辨）──
  for (let slot = 0; slot < 6; slot++) {
    const r = await shot(
      { assetId: RK, count: 1, seedBase: first[String(slot)], jitter: false },
      { ...V.mid, distance: dist[slot] },
      `slot-${slot}-identity.png`,
    );
    results.identity.push({ slot, ...r });
  }

  // ── 批 B：统一基线 Contact Sheet（6 槽 × default 固定机位一张——逐槽可辨）────────
  results.frames.push(await shot(
    { assetId: RK, count: 6, seedBase: probe.contactBase, spacing: 8.0, jitter: false },
    { azimuthDeg: 35, elevationDeg: 30, distance: 26 },
    'contact-sheet-6slots-default.png',
  ));

  // ── 批 C：域界并置（rockery vs garden_rock 特置单石——结构/体量/语义三轴 + 域内四资产横照）──
  results.frames.push(await shot(
    { assetIds: [RK, 'asset_garden_rock'], count: 4, seedBase: 61, spacing: 6.5, jitter: false },
    { ...V.mid, distance: 15 },
    'domain-rockery-vs-gardenrock.png',
  ));
  results.frames.push(await shot(
    { assetIds: [RK, 'asset_garden_rock'], count: 4, seedBase: 61, spacing: 6.5, jitter: false },
    { ...V.side, distance: 15 },
    'domain-rockery-vs-gardenrock-side.png',
  ));
  results.frames.push(await shot(
    { assetIds: [RK, 'asset_garden_rock', 'asset_field_rock', 'asset_stepping_stone'], count: 8, seedBase: 77, spacing: 5.2, jitter: false },
    { azimuthDeg: 35, elevationDeg: 32, distance: 19 },
    'domain-four-assets.png',
  ));

  // ── 批 D：苔覆位差分（moss vs default 同 seed 同机位双帧 ×2 槽 + 收顶俯视排除位）──
  // 同槽连续对 seed（pairs）使双帧同槽不同形——差分读「缝富集 + 下部/近水带 + 收顶排除」
  const mossAb = async (slot, base, view, fileMoss, fileDefault) => {
    const m = await shot(
      { assetId: RK, count: 1, seedBase: base, preset: 'moss', jitter: false },
      { ...view, distance: view.distance },
      fileMoss,
    );
    const d = await shot(
      { assetId: RK, count: 1, seedBase: base, jitter: false },
      { ...view, distance: view.distance },
      fileDefault,
    );
    return { slot, moss: { dc: m.dc, tri: m.tri }, default: { dc: d.dc, tri: d.tri }, sameTri: m.tri === d.tri };
  };
  results.frames.push(await mossAb(0, first['0'], { ...V.mid, distance: 7.0 }, 'mossAB-slot0-moss.png', 'mossAB-slot0-default.png'));
  results.frames.push(await mossAb(1, first['1'], { ...V.low, distance: 6.2 }, 'mossAB-slot1-moss-lowfoot.png', 'mossAB-slot1-default-lowfoot.png'));
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['0'], preset: 'moss', jitter: false },
    { ...V.high, distance: 7.5 },
    'moss-slot0-summit.png',
    () => wheel(-2),
  ));

  // ── 批 E：材质承接落地（rockery-grain 勾缝深色 rim 线近景 + 山脚埋土过渡 + 三卡同帧）──
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['1'], jitter: false },
    { ...V.mid, distance: 6.0 },
    'seam-rim-slot1-default.png',
    () => wheel(-4),
  ));
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['2'], jitter: false },
    { ...V.low, distance: 6.5 },
    'foot-burial-slot2-low.png',
    () => wheel(-2),
  ));
  results.frames.push(await shot(
    { assetId: RK, count: 3, seedBase: probe.pairs['0'], presets: ['default', 'weathered', 'moss'], spacing: 5.0, jitter: false },
    { ...V.card, distance: 13 },
    'cards-slot0-default-weathered-moss.png',
  ));

  // ── 批 F：尺度横照（人锚 ~1.68m 并置 + 假山 vs 乔木组景——园林组景语义）──────────
  results.frames.push(await shot(
    { assetIds: [RK, 'asset_people_standing'], count: 4, seedBase: 1185, spacing: 5.0, jitter: false },
    { azimuthDeg: 35, elevationDeg: 16, distance: 11 },
    'scale-human-anchor.png',
  ));
  results.frames.push(await shot(
    { assetIds: [RK, 'asset_tree_camphor'], count: 4, seedBase: 777, spacing: 9.0, jitter: false },
    { azimuthDeg: 35, elevationDeg: 18, distance: 24 },
    'scale-tree-context.png',
  ));

  // ── 批 G：多石复合结构近景（分层 3–4 层/错缝不贯通/缝宽宽窄不一/靠压叠压——疑点
  //    触发重点帧：zig-zag 咬合「嵌挤感 vs 均整感」判读；az35 主位 + az110 侧位仲裁）──
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['0'], jitter: false },
    { ...V.mid, distance: 7.5 },
    'structure-slot0-near-az35.png',
    () => wheel(-5),
  ));
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['1'], jitter: false },
    { ...V.mid, distance: 6.5 },
    'structure-slot1-near-az35.png',
    () => wheel(-5),
  ));
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['1'], jitter: false },
    { ...V.side, distance: 6.5 },
    'structure-slot1-near-az110.png',
    () => wheel(-5),
  ));

  // ── 批 H：tri/dc 契约（同槽 N 实例 dc 不增 + 混槽 N 实例桶数恒定）──────────────
  const run = probe.run4 || probe.run3;
  if (run) {
    const single = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: RK, count: 1, seedBase: run.base, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 12, azimuthDeg: 35, elevationDeg: 30 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(600); await pressHome(); await sleep(900);
    const stSingle = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`); await sleep(400);
    const multi = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: RK, count: run.len, seedBase: run.base, jitter: false })})`);
    await sleep(900);
    const stMulti = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`); await sleep(400);
    // 混槽 12 实例（6 槽 × 2 轮——桶数 = 槽数 ×〔主+影〕，不随实例数涨）
    const mixed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: RK, count: 12, seedBase: probe.contactBase, spacing: 8.0, jitter: false })})`);
    await sleep(900);
    const stMixed = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`); await sleep(400);
    results.contract.push({
      run,
      singlePlaced: single, multiPlaced: multi, mixedPlaced: mixed,
      single: { dc: stSingle.drawCalls, tri: stSingle.triangles },
      multi: { dc: stMulti.drawCalls, tri: stMulti.triangles },
      mixed12: { dc: stMixed.drawCalls, tri: stMixed.triangles },
    });
  }

  // ── 批 I：转台轮（az 0–300° 六向——console 零错误零警告判读）───────────────────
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
