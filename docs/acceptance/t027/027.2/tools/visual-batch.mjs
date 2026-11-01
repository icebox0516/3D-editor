// T027.2 视觉取证静态批 v2（asset_tree_stump 三必做 + 疑点面全档）。
// 机位口径（沿 027.1 实证协议）：place → view(方向 az/el) → freezeTime(25) → Home
// （focusAll 保方向重对焦距——**实测当前构建 place() 触发自动对焦 fly-to 会覆盖
// view() 的位置写入，view() 只贡献方向、Home 才是落距者**；纯固定机位在本构建不可用，
// 见 tools/_camprobe*.mjs 排查链与 README「取证口径」节）。
// seed 路由（_prep.result.json 实测）：firstSeed {0:6,1:3,2:1,3:4,4:2,5:10}；
//   Contact Sheet seedBase=212（六连续置换）；双卡 pairSlot0=8（槽0×2）/ pairSlot3=4（槽3×2）；
//   组景 groupBase=196（位1→槽0 坐凳桩 / 位3→槽3 中桩心腐 decayed / 位5→槽5 萌蘖桩）。
// tri 对账口径：单件含影 pass = 2×槽tri+14（槽0-4=1550 / 槽5=2110）。
// console：收集器装于导航后单页无重载——本批即「干净轮」（纯加载 + place + setView/Home 渲染）。
const FRAMES = 'docs/acceptance/t027/027.2/frames';
const STUMP = 'asset_tree_stump';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5291');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02702Console = [];
    const push = (level) => (...a) => window.__t02702Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  // Wheel 缩放补偿（OrbitControls 滚轮路径——无 pointer capture 介入；n<0 放大 / n>0 缩小）
  const wheel = (n) => evalJs(`(() => {
    const c = document.querySelector('canvas');
    for (let i = 0; i < Math.abs(${n}); i++) {
      c.dispatchEvent(new WheelEvent('wheel', { deltaY: ${n} < 0 ? -120 : 120, clientX: 960, clientY: 500, bubbles: true, cancelable: true }));
    }
    return 'wheel';
  })()`);

  const results = [];
  // 标准链：place → view(方向) → freeze → Home → sleep → 截图 → stats → clear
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
    return { label, placed, stats: { dc: st.drawCalls, tri: st.triangles, obj: st.objects }, file };
  };

  // ── 统一基线：slot-0 坐凳桩（O-1 俯斜 + O-2 侧视 + O-3 低角）────────────────
  results.push(await shot('slot0-baseline', { assetId: STUMP, count: 1, seedBase: 6, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 55 }, 'slot-0-baseline.png'));
  results.push(await shot('slot0-side', { assetId: STUMP, count: 1, seedBase: 6, jitter: false }, { distance: 8, azimuthDeg: 90, elevationDeg: 55 }, 'slot-0-side.png'));
  results.push(await shot('slot0-lowangle', { assetId: STUMP, count: 1, seedBase: 6, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 12 }, 'slot-0-lowangle.png'));

  // ── 身份判定逐槽帧（O-1 同构俯斜机位）────────────────────────────────────
  results.push(await shot('slot1-wide', { assetId: STUMP, count: 1, seedBase: 3, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 55 }, 'slot-1-identity.png'));
  results.push(await shot('slot2-stub', { assetId: STUMP, count: 1, seedBase: 1, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 55 }, 'slot-2-identity.png'));
  results.push(await shot('slot3-mid', { assetId: STUMP, count: 1, seedBase: 4, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 55 }, 'slot-3-identity.png'));
  results.push(await shot('slot4-tall', { assetId: STUMP, count: 1, seedBase: 2, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 55 }, 'slot-4-identity.png'));
  results.push(await shot('slot5-shoots', { assetId: STUMP, count: 1, seedBase: 10, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 55 }, 'slot-5-identity.png'));

  // ── 断面近景（O-4 高俯近拍——同心环 + 心腐 + 径裂三面；Home 后滚轮放大 ×2 段）──
  results.push(await shot('face-slot0-top', { assetId: STUMP, count: 1, seedBase: 6, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 80 }, 'face-top-slot0.png', () => wheel(-6)));
  results.push(await shot('face-slot1-heartrot', { assetId: STUMP, count: 1, seedBase: 3, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 75 }, 'face-heartrot-slot1.png', () => wheel(-6)));
  results.push(await shot('face-slot3-heartrot', { assetId: STUMP, count: 1, seedBase: 4, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 75 }, 'face-heartrot-slot3.png', () => wheel(-6)));
  results.push(await shot('cracks-slot1', { assetId: STUMP, count: 1, seedBase: 3, jitter: false }, { distance: 8, azimuthDeg: 70, elevationDeg: 70 }, 'cracks-slot1.png', () => wheel(-6)));

  // ── 撕裂槽 4（O-5 斜俯 + 侧视台阶落差）────────────────────────────────────
  results.push(await shot('torn-slot4-oblique', { assetId: STUMP, count: 1, seedBase: 2, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 60 }, 'torn-slot4.png'));
  results.push(await shot('torn-slot4-side', { assetId: STUMP, count: 1, seedBase: 2, jitter: false }, { distance: 8, azimuthDeg: 90, elevationDeg: 35 }, 'torn-slot4-side.png'));

  // ── 萌蘖槽 5（O-6 俯视环布 + 侧视放射轮廓）────────────────────────────────
  results.push(await shot('shoots-top', { assetId: STUMP, count: 1, seedBase: 10, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 65 }, 'shoots-slot5.png'));
  results.push(await shot('shoots-profile', { assetId: STUMP, count: 1, seedBase: 10, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 35 }, 'shoots-slot5-profile.png'));

  // ── Contact Sheet：6 槽置换同场（seedBase 212；O-7）────────────────────────
  results.push(await shot('contact-sheet', { assetId: STUMP, count: 6, seedBase: 212, spacing: 5, jitter: false }, { distance: 16, azimuthDeg: 35, elevationDeg: 55 }, 'contact-sheet-6slots.png'));

  // ── 双卡横照 1：default/decayed 同槽并排（槽 3 高桩——苔覆带长读向；O-8 az90 侧排）──
  results.push(await shot('cards2-side-by-side', { assetId: STUMP, count: 2, seedBase: 4, presets: ['default', 'decayed'], spacing: 2.5, jitter: false }, { distance: 6, azimuthDeg: 90, elevationDeg: 55 }, 'cards2-side-by-side.png'));

  // ── 双卡横照 2：A/B 同 seed 同机位（槽 0——断面跨卡恒色差分判读面；O-9）─────
  results.push(await shot('ab-default', { assetId: STUMP, count: 1, seedBase: 8, preset: 'default', jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 60 }, 'cards2-ab-default.png'));
  results.push(await shot('ab-decayed', { assetId: STUMP, count: 1, seedBase: 8, preset: 'decayed', jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 60 }, 'cards2-ab-decayed.png'));

  // ── 皮近景：camphor 纵裂竖沟（default）vs 剥落 + 苔覆带（decayed）（O-10 滚轮放大）──
  results.push(await shot('bark-default', { assetId: STUMP, count: 1, seedBase: 4, preset: 'default', jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 45 }, 'bark-closeup-default.png', () => wheel(-4)));
  results.push(await shot('bark-decayed', { assetId: STUMP, count: 1, seedBase: 4, preset: 'decayed', jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 45 }, 'bark-closeup-decayed.png', () => wheel(-4)));

  // ── 树石木组景横照（任务书 Acceptance：三材聚拢 + decayed 桩生态语境 + 人锚 O-11）──
  const GROUP = ['asset_garden_rock', STUMP, 'asset_tree_camphor', STUMP, 'asset_herb_ophiopogon', STUMP, 'asset_people_standing'];
  const GROUP_PRESETS = ['default', 'default', 'default', 'decayed', 'default', 'default', 'default'];
  results.push(await shot('group-front', { assetIds: GROUP, presets: GROUP_PRESETS, count: 7, seedBase: 196, spacing: 7, jitter: true }, { distance: 16, azimuthDeg: 35, elevationDeg: 28 }, 'stump-rock-tree-group.png'));
  results.push(await shot('group-side', { assetIds: GROUP, presets: GROUP_PRESETS, count: 7, seedBase: 196, spacing: 7, jitter: true }, { distance: 16, azimuthDeg: 90, elevationDeg: 28 }, 'stump-rock-tree-group-side.png'));

  // ── 尺度谱横照：6 槽 0.23–0.98m + 人 1.68m 锚（sheetBase 212 位 6 落人；O-12）──
  results.push(await shot('scale-spectrum', { assetIds: [STUMP, STUMP, STUMP, STUMP, STUMP, STUMP, 'asset_people_standing'], count: 7, seedBase: 212, spacing: 4, jitter: false }, { distance: 14, azimuthDeg: 35, elevationDeg: 45 }, 'stump-scale-spectrum.png'));

  // ── 转台轮（console 干净轮 az 扫描 + 双卡 place + Home——无合成 pointer/wheel 外动作）──
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: STUMP, count: 2, seedBase: 4, presets: ['default', 'decayed'], spacing: 3, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 8, azimuthDeg: az, elevationDeg: 55 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(400);
  await evalJs(`window.__tree3aPerf.clear()`);

  const consoleLog = await evalJs('window.__t02702Console');
  return { results, consoleLog };
};
