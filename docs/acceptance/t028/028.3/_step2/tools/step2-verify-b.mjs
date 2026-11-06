// T028.3 Step 2 补拍：az 90 正对门面近景（front-near az 0 为 +X 侧向机位——警示
// 组合/把手在 +Z 门面，侧向不可见为机位属性非资产缺陷；two-cards az 90 已证门面
// 全件正常，本帧补近距读向证据）。
const FRAMES = 'docs/acceptance/t028/028.3/_step2/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02803bConsole = [];
    const push = (level) => (...a) => window.__t02803bConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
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

  const PC = 'asset_power_cabinet';
  const results = [];

  // az 90 正对门面近景（警示组合 + 竖把手锁 + 百叶带 + 门缝近读）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PC, count: 1, seedBase: 1, jitter: false })})`);
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 90, elevationDeg: 8, distance: 2.5 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(700);
  await pressHome();
  await sleep(1200);
  await wheel(-1);
  await sleep(600);
  await screenshot(`${FRAMES}/cabinet-doorfront-near.png`);
  const st = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  results.push({ label: 'doorfront-near', stats: { dc: st.drawCalls, tri: st.triangles, obj: st.objects, prog: st.programs }, file: 'cabinet-doorfront-near.png' });

  await sleep(500);
  const consoleLog = await evalJs(`window.__t02803bConsole`);
  return { results, consoleLog };
};
