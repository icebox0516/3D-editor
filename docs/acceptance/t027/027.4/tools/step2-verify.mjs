// T027.4 Step 2 材质真实编译验证（deadwood 双卡 6 槽 + 苔覆 u 域梯度带 + 与树桩/野石
// 混排 + 转台——console 零错零警）。机位口径沿 027.2/027.3 实证协议：
// place → view(az/el 定方向) → freezeTime(25) → Home（place 触发自动对焦 fly-to
// 覆盖 view() 位置——view 只贡献方向、Home 才是落距者）；近景用 wheel 缩放补偿。
// 谱系覆盖面（本批必编译 program 全集）：stump-bark（default 6 槽——与 tree_stump
// 跨资产共享 program）/ deadwood-bark-decayed（decayed 6 槽——新键首编译）/
// stump-face（全部端面+弦面——与 tree_stump 共享）。
const FRAMES = 'docs/acceptance/t027/027.4/frames/step2';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5297');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02704Console = [];
    const push = (level) => (...a) => window.__t02704Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 槽种子探针（size:6 路由——027.2/027.3 实测 first {0:6,1:3,2:1,3:4,4:2,5:10} 复核）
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

  const DW = 'asset_deadwood';
  const V = { az35: { azimuthDeg: 35, elevationDeg: 55 }, az70: { azimuthDeg: 70, elevationDeg: 60 }, az90: { azimuthDeg: 90, elevationDeg: 45 } };
  const first = probe.first, pairs = probe.pairs;

  // ── 批 1：6 槽身份（default 卡——stump-bark 直复用 program 全槽编译）──────────
  for (let slot = 0; slot < 6; slot++) {
    results.push(await shot(`slot${slot}-default`, { assetId: DW, count: 1, seedBase: first[String(slot)], jitter: false }, { ...V.az35, distance: 6 }, `slot-${slot}-default.png`));
  }

  // ── 批 2：双卡差分（同槽连续对 default↔decayed——剥落+苔覆梯度带差分读向）──────
  results.push(await shot('pair0-default-decayed', { assetId: DW, count: 2, seedBase: pairs['0'], presets: ['default', 'decayed'], spacing: 2.4, jitter: false }, { ...V.az90, distance: 6 }, 'cards-slot0-default-decayed.png'));
  results.push(await shot('pair3-default-decayed', { assetId: DW, count: 2, seedBase: pairs['3'], presets: ['default', 'decayed'], spacing: 1.6, jitter: false }, { ...V.az90, distance: 4 }, 'cards-slot3-default-decayed.png'));

  // ── 批 3：苔覆梯度带近景（decayed 上面→侧面→底面递减——az70 侧俯视 + 沿轴近景）──
  results.push(await shot('moss-gradient-slot0', { assetId: DW, count: 1, seedBase: first['0'], preset: 'decayed', jitter: false }, { ...V.az70, distance: 6 }, 'moss-gradient-slot0.png', () => wheel(-4)));
  results.push(await shot('moss-gradient-slot2-split', { assetId: DW, count: 1, seedBase: first['2'], preset: 'decayed', jitter: false }, { ...V.az70, distance: 5 }, 'moss-gradient-slot2-split.png', () => wheel(-3)));
  results.push(await shot('moss-gradient-slot1-plate', { assetId: DW, count: 1, seedBase: first['1'], preset: 'decayed', jitter: false }, { ...V.az35, distance: 7 }, 'moss-gradient-slot1-plate.png'));

  // ── 批 4：与 tree_stump / 野石混排（石木野趣散布语境 + 跨资产 program 共享在证；
  //     assetIds round-robin × seedBase 单值——对象 i 资产 = [i%2] 种子 = seedBase+i）──
  results.push(await shot('mix-stump', { assetIds: [DW, 'asset_tree_stump'], count: 4, seedBase: 3, presets: ['default', 'default', 'decayed', 'decayed'], spacing: 3.2, jitter: false }, { ...V.az35, distance: 9 }, 'mix-deadwood-stump.png'));
  results.push(await shot('mix-rock', { assetIds: [DW, 'asset_field_rock'], count: 4, seedBase: 440, presets: ['decayed', 'moss', 'default', 'default'], spacing: 3.0, jitter: false }, { ...V.az35, distance: 9 }, 'mix-deadwood-rock.png'));

  // ── 批 5：林下散置组景（多实例 jitter + 双卡 round-robin——散布消费形态）────────
  results.push(await shot('scatter', { assetId: DW, count: 9, seedBase: 212, presets: ['default', 'decayed'], spacing: 2.8, jitter: true }, { ...V.az35, distance: 13 }, 'scatter-9.png'));

  // ── 批 6：转台轮（console 干净轮 az 扫描——无合成 pointer/wheel 外动作）────────
  for (const az of [0, 60, 120, 180, 240, 300]) {
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: DW, count: 4, seedBase: 212, presets: ['default', 'decayed'], spacing: 2.8, jitter: false })})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 10, azimuthDeg: az, elevationDeg: 55 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(400);
    await pressHome();
    await sleep(700);
  }
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  const turntableConsole = await evalJs(`window.__t02704Console`);

  return { probe, results, turntableConsole };
};
