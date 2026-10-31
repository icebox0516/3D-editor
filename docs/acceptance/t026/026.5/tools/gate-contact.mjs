// T026.5 族门 件③ 基线帧拼图双问 + 色卡链横向·帧采集：
//   问一 身份互异：8 入口 az35 群像（O-5 记档口径——place count=8 → 3 列网格近行
//     遮挡远行，沿 026.4 复拍先例改 az35 群像）+ 8 入口 az35 单放帧（离线 montage
//     拼图——零遮挡身份对照，gate-montage.mjs 离线合成）；
//   问二 零新增族级类别：群像 clear 后同机位空参照帧；
//   色卡链横向（family-specific①）：5 车 × 6/6/3/3/6 卡 + 人物 3 入口 × 6/6/4 卡 =
//     40 逐卡单放帧（固定机位 az90/8m/el6 不按 Home——026.4 card-* 同法）+ 每帧 stats
//    （跨卡同 tri 对账）+ 双机位空参照帧（az35 / az90-8m——离线 diff 采样基线）。
// 环境要求：dev server localhost:5271 + CDP 9338（gate-cdp.mjs）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5271');
  await setViewport(1920, 1080);
  await sleep(3500);
  const out = {};

  await evalJs(`(() => {
    window.__t0265ContactConsole = [];
    const push = (level) => (...a) => window.__t0265ContactConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    const r = c.getBoundingClientRect();
    return { client: [c.clientWidth, c.clientHeight], rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, inner: [innerWidth, innerHeight], dpr: window.devicePixelRatio };
  })()`);
  out.canary = canary;

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const ENTRIES = [
    'asset_bicycle', 'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck',
    'asset_people_standing', 'asset_people_walking', 'asset_people_worker',
  ];

  // ── A. 问一/问二：az35 群像 + 空参照 + 8 单放帧（montage 素材）────────────
  const placedGroup = await evalJs(`window.__tree3aPerf.place(${JSON.stringify({
    assetIds: ENTRIES, count: 8, spacing: 5, jitter: false, seedBase: 11,
  })})`);
  await evalJs(`window.__tree3aPerf.view({ distance: 32, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.5/frames/gate-contact-sheet-az35.png');
  out.groupStats = await evalJs(`window.__tree3aPerf.stats()`);
  // 问二：clear 后同机位空参照帧（相机不动——Home 后位姿保持）
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(600);
  await screenshot('docs/acceptance/t026/026.5/frames/gate-contact-empty-az35.png');

  // 8 单放帧（az35 15m el12 中距身份口径 + Home）
  out.singles = [];
  for (const id of ENTRIES) {
    await evalJs(`window.__tree3aPerf.place({ assetId: '${id}', count: 1, seedBase: 11, spacing: 4, jitter: false })`);
    await evalJs(`window.__tree3aPerf.view({ distance: 15, azimuthDeg: 35, elevationDeg: 12 })`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(800);
    await pressHome();
    await sleep(900);
    await screenshot(`docs/acceptance/t026/026.5/frames/gate-contact-${id}.png`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    out.singles.push({ id, stats: st });
  }

  // ── B. 色卡链横向：40 逐卡单放帧（固定机位 az90/8m/el6 不按 Home）──────────
  await evalJs(`window.__tree3aPerf.view({ distance: 8, azimuthDeg: 90, elevationDeg: 6 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(600);
  await screenshot('docs/acceptance/t026/026.5/frames/_measure/card-empty-az90-8m.png');

  const CARD_SETS = {
    asset_sedan: null, asset_suv: null, asset_shuttle: null, asset_truck: null,
    asset_bicycle: null, asset_people_standing: null, asset_people_walking: null, asset_people_worker: null,
  };
  // presets 从页面注册表读（与 gate-budget 同源）
  const presetsMap = await evalJs(`(async () => {
    const ids = ${JSON.stringify(Object.keys(CARD_SETS))};
    const out = {};
    for (const id of ids) {
      const mod = await import('/src/runtime/procedural/assets/' + id + '.asset.ts');
      out[id] = (mod.meta.presets || []).map((p) => p.id);
    }
    return out;
  })()`);
  out.cards = [];
  for (const id of Object.keys(CARD_SETS)) {
    for (const card of presetsMap[id]) {
      await evalJs(`window.__tree3aPerf.place({ assetId: '${id}', count: 1, preset: '${card}', seedBase: 3, spacing: 4, jitter: false })`);
      await sleep(1800);
      await screenshot(`docs/acceptance/t026/026.5/frames/card-${id.replace('asset_', '')}-${card}.png`);
      const st = await evalJs(`window.__tree3aPerf.stats()`);
      await evalJs(`window.__tree3aPerf.clear()`);
      await sleep(200);
      out.cards.push({ id, card, triangles: st.triangles, drawCalls: st.drawCalls, objects: st.objects });
    }
  }

  out.placedGroup = placedGroup;
  out.consoleLog = await evalJs('window.__t0265ContactConsole');
  return out;
};
