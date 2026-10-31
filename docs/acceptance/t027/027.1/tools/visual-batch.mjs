// T027.1 视觉取证静态批（asset_garden_rook 三必做 + 疑点面全档）。
// 机位口径沿 026.4（view Nm/az/el → freezeTime(25) → Home 全景键=focusAll 保方向重对焦距）：
//   身份帧 = 逐槽单放 az35 el12 + Home（自动构图——形态/埋深/材质细节判读）
//   中距材质帧 = 固定观距 25m 不按 Home（10-30m 观距带材质可辨判读——观距不被 focusAll 重置）
// seed 路由（_prep.result.json 实测）：firstSeed {0:6,1:3,2:1,3:4,4:2,5:10}；
//   Contact Sheet seedBase=212（六连续置换）；三卡同槽 seedBase=203（槽0×3）；组景 seedBase=190
//   （位0→槽0 主景石 / 位2→槽2 腰石圆 / 位4→槽5 点石卵——assetIds round-robin 1/3/5/6 落树/树/草/人）。
// tri 对账口径：单件含影 pass = 2×槽tri+14（槽0 1190 实测已证）。
// 判据：逐帧可辨 + console 全批零错误零警告（收集器装于导航后，本批单页无重载）。
const FRAMES = 'docs/acceptance/t027/027.1/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5281');
  await setViewport(1920, 1080);
  await sleep(3500); // 程序化缩略图离屏快照回填

  await evalJs(`(() => {
    window.__t02701Console = [];
    const push = (level) => (...a) => window.__t02701Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    return { cw: c.clientWidth, ch: c.clientHeight, iw: innerWidth, ih: innerHeight };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  // 单件帧标准链：place(1) → view(N/az/el) → freeze(25) → [home?] → 截图 → stats → clear
  const ROCK = 'asset_garden_rock';
  const shot = async (label, placeOpts, viewOpts, file, useHome = true) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(800);
    if (useHome) { await pressHome(); await sleep(1000); }
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { label, placed, stats: st, file };
  };

  const results = [];

  // ── 统一基线：slot-0 基线帧 + 侧视（棱面 flatShading 读向）──────────────────
  results.push(await shot('slot0-baseline', { assetId: ROCK, count: 1, seedBase: 6, jitter: false }, { distance: 15, azimuthDeg: 35, elevationDeg: 12 }, 'slot-0-baseline.png'));
  results.push(await shot('slot0-side', { assetId: ROCK, count: 1, seedBase: 6, jitter: false }, { distance: 15, azimuthDeg: 90, elevationDeg: 10 }, 'slot-0-side.png'));

  // ── 身份判定逐槽帧（az35 + Home 自动构图；小石近观距方向位）─────────────────
  results.push(await shot('slot1-lying', { assetId: ROCK, count: 1, seedBase: 3, jitter: false }, { distance: 15, azimuthDeg: 35, elevationDeg: 12 }, 'slot-1-identity.png'));
  results.push(await shot('slot2-round', { assetId: ROCK, count: 1, seedBase: 1, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 12 }, 'slot-2-identity.png'));
  results.push(await shot('slot3-lean', { assetId: ROCK, count: 1, seedBase: 4, jitter: false }, { distance: 8, azimuthDeg: 35, elevationDeg: 12 }, 'slot-3-identity.png'));
  results.push(await shot('slot4-stub', { assetId: ROCK, count: 1, seedBase: 2, jitter: false }, { distance: 4, azimuthDeg: 35, elevationDeg: 12 }, 'slot-4-identity.png'));
  results.push(await shot('slot5-pebble', { assetId: ROCK, count: 1, seedBase: 10, jitter: false }, { distance: 4, azimuthDeg: 35, elevationDeg: 12 }, 'slot-5-identity.png'));

  // ── 埋深判读：低角度近距（底缘入地非硬接触线悬浮——el3 近地平线）────────────
  results.push(await shot('slot0-lowangle', { assetId: ROCK, count: 1, seedBase: 6, jitter: false }, { distance: 6, azimuthDeg: 35, elevationDeg: 3 }, 'slot-0-lowangle.png'));

  // ── Contact Sheet：6 槽置换同场（seedBase 212——统一基线一张拼图逐槽可辨）─────
  results.push(await shot('contact-sheet', { assetId: ROCK, count: 6, seedBase: 212, spacing: 6, jitter: false }, { distance: 28, azimuthDeg: 35, elevationDeg: 12 }, 'contact-sheet-6slots.png'));

  // ── 色卡三卡横照：default/ochre/moss 同几何（槽0×3——seedBase 203）──────────
  results.push(await shot('cards3', { assetId: ROCK, count: 3, seedBase: 203, presets: ['default', 'ochre', 'moss'], spacing: 5, jitter: false }, { distance: 18, azimuthDeg: 35, elevationDeg: 12 }, 'rock-3cards.png'));

  // ── moss 苔被带中近距：槽 2（腰石圆浑）+ 槽 0（大石苔带长读向）───────────────
  results.push(await shot('moss-slot2', { assetId: ROCK, count: 1, seedBase: 1, preset: 'moss', jitter: false }, { distance: 3, azimuthDeg: 35, elevationDeg: 8 }, 'moss-closeup.png'));
  results.push(await shot('moss-slot0', { assetId: ROCK, count: 1, seedBase: 6, preset: 'moss', jitter: false }, { distance: 5, azimuthDeg: 35, elevationDeg: 10 }, 'moss-closeup-slot0.png'));

  // ── 材质语言中距可辨：25m 固定观距不按 Home（竖向侵蚀槽/矿物色斑 10-30m 带）──
  results.push(await shot('mid-25m', { assetId: ROCK, count: 1, seedBase: 6, jitter: false }, { distance: 25, azimuthDeg: 35, elevationDeg: 8 }, 'rock-mid-25m.png', false));

  // ── 材质语言差异化位：rock-grain vs cast-iron（manhole）/ rubber-mold（speedbump）──
  results.push(await shot('matlang-diff', { assetIds: [ROCK, 'asset_manhole', 'asset_speedbump'], count: 3, seedBase: 203, spacing: 4, jitter: false }, { distance: 12, azimuthDeg: 35, elevationDeg: 12 }, 'rock-matlang-diff.png'));

  // ── 尺度谱横照：6 槽 + 人物参照（seedBase 212 位 6 落人）───────────────────
  results.push(await shot('scale-spectrum', { assetIds: [ROCK, ROCK, ROCK, ROCK, ROCK, ROCK, 'asset_people_standing'], count: 7, seedBase: 212, spacing: 5, jitter: false }, { distance: 30, azimuthDeg: 35, elevationDeg: 10 }, 'rock-scale-spectrum.png'));

  // ── 树石组景：主景石+腰石+点石 + 香樟(常绿)+银杏(落叶) + 麦冬收脚 + 人尺度锚 ──
  //    （seedBase 190：位0 槽0 / 位2 槽2 / 位4 槽5；jitter=true 群置「三不等」放置侧变体在位）
  const GROUP = [ROCK, 'asset_tree_camphor', ROCK, 'asset_tree_ginkgo', ROCK, 'asset_herb_ophiopogon', 'asset_people_standing'];
  results.push(await shot('tree-group', { assetIds: GROUP, count: 7, seedBase: 190, spacing: 7, jitter: true }, { distance: 24, azimuthDeg: 35, elevationDeg: 10 }, 'rock-tree-group.png'));
  results.push(await shot('tree-group-side', { assetIds: GROUP, count: 7, seedBase: 190, spacing: 7, jitter: true }, { distance: 24, azimuthDeg: 90, elevationDeg: 10 }, 'rock-tree-group-side.png'));

  const consoleLog = await evalJs('window.__t02701Console');
  return { canary, results, consoleLog };
};
