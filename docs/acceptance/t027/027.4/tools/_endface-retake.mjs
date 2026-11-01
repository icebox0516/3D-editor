// T027.4 Step 4 断口读向补拍：撕裂端（槽 0 butt）与锯切端（槽 3 butt）端向特写
// （endface-diff 全景帧判读力不足——近距深缩放重拍，沿 view+Home 协议 + wheel）。
const FRAMES = 'docs/acceptance/t027/027.4/frames/step4';
const DW = 'asset_deadwood';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5297');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02704ConsoleR = [];
    const push = (level) => (...a) => window.__t02704ConsoleR.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-r-on';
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
    await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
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
    results.push({ label, dc: st.drawCalls, tri: st.triangles, file });
  };

  // 撕裂端特写：槽 0（butt torn）——az270 端向 + el30 俯角 + 深缩放
  await shot('endface-torn-slot0', { assetId: DW, count: 1, seedBase: 6, jitter: false },
    { azimuthDeg: 270, elevationDeg: 30, distance: 3.5 }, 'endface-torn-slot0.png', () => wheel(-9));
  // 锯切端特写：槽 3（butt saw）——同口径
  await shot('endface-saw-slot3', { assetId: DW, count: 1, seedBase: 4, jitter: false },
    { azimuthDeg: 270, elevationDeg: 30, distance: 2.5 }, 'endface-saw-slot3.png', () => wheel(-7));
  // 撕裂端侧位：槽 0 az0（垂直于长轴——断口沿轴阶梯坡降剪影可读）
  await shot('endface-torn-side-slot0', { assetId: DW, count: 1, seedBase: 6, jitter: false },
    { azimuthDeg: 0, elevationDeg: 20, distance: 3 }, 'endface-torn-side-slot0.png', () => wheel(-6));

  const consoleR = await evalJs('window.__t02704ConsoleR');
  return { results, consoleR };
};
