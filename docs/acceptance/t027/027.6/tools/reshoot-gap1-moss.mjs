// T027.6 GAP-1 修复后补拍：④ 苔覆位在屏差分帧 ×4（主代理终审发现首轮复拍遗漏——
// mossAB-slot0-moss/default + mossAB-slot1-moss/default-lowfoot + moss-slot0-summit
// 仍为修复前旧几何）。参数逐项复制 verify-main.mjs 批 D（同 seed/同机位/同卡序/同 Home
// 落距协议），同名覆盖旧帧；批次挂 console collector 回读。VLM 判读归主代理亲判 +
// 独立像素差分（本脚本只补拍）。
const FRAMES = 'docs/acceptance/t027/027.6/frames';
const RK = 'asset_rockery';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  // 等待 perf hook 就绪（首访 Vite 按需编译会拖慢 bootstrap——固定 sleep 竞态防御）
  for (let i = 0; i < 30; i++) {
    const ready = await evalJs(`typeof window.__tree3aPerf === 'object'`);
    if (ready) break;
    await sleep(1000);
  }

  await evalJs(`(() => {
    window.__t02706vConsole = [];
    const push = (level) => (...a) => window.__t02706vConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const canary = await evalJs(`(() => {
    const cvs = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.width, h: c.height }));
    const gl = document.createElement('canvas').getContext('webgl2');
    return { canvases: cvs, webgl2: !!gl };
  })()`);

  // 槽种子路由对账（first 与 Step 4 记档一致才继续）
  const probe = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (Object.keys(first).length === 6) break;
    }
    return { first };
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

  const results = { frames: [] };
  // 批 D 同参：V.mid az35/el28、V.low az70/el15、V.high az25/el50（verify-main 原值）
  const V = {
    mid: { azimuthDeg: 35, elevationDeg: 28 },
    low: { azimuthDeg: 70, elevationDeg: 15 },
    high: { azimuthDeg: 25, elevationDeg: 50 },
  };
  const first = probe.first;

  // mossAB 槽 0（moss → default 同 seed 同机位差分对）
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['0'], preset: 'moss', jitter: false },
    { ...V.mid, distance: 7.0 },
    'mossAB-slot0-moss.png',
  ));
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['0'], jitter: false },
    { ...V.mid, distance: 7.0 },
    'mossAB-slot0-default.png',
  ));
  // mossAB 槽 1 低角（低带/山脚语境）
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['1'], preset: 'moss', jitter: false },
    { ...V.low, distance: 6.2 },
    'mossAB-slot1-moss-lowfoot.png',
  ));
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['1'], jitter: false },
    { ...V.low, distance: 6.2 },
    'mossAB-slot1-default-lowfoot.png',
  ));
  // 收顶俯视排除位（moss 卡 + wheel(-2) 近补）
  results.frames.push(await shot(
    { assetId: RK, count: 1, seedBase: first['0'], preset: 'moss', jitter: false },
    { ...V.high, distance: 7.5 },
    'moss-slot0-summit.png',
    () => wheel(-2),
  ));

  const batchConsole = await evalJs(`window.__t02706vConsole`);
  return { canary, probe, results, batchConsole };
};
