// T026.5 族门 件③ 补充：工装恒反光条近景抽验（briefing「验证点抽 1-2 例」）。
// 8m 中距下反光条亚像素（bright 簇 n≤10）——5m/az90/el4 + **Home 重对焦**（保方向重对焦距；
// view() 裸调对焦目标在 ~(0,3.57,0)，人物腿出画贴底——见 gate-abc-notes 方法记档）拍 2 卡
//（default 草绿黄 / security 深藏青——明暗制服各一）+ clear 后同机位空参照；
// 离线 gate-contact-analyze2.mjs 采样（马甲带亮中性簇，跨卡恒定 = 恒反光条）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5271');
  await setViewport(1920, 1080);
  await sleep(3500);
  const out = {};
  await evalJs(`(() => {
    window.__t0265StripConsole = [];
    const push = (level) => (...a) => window.__t0265StripConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);
  out.canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    const r = c.getBoundingClientRect();
    return { client: [c.clientWidth, c.clientHeight], rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  await evalJs(`window.__tree3aPerf.view({ distance: 5, azimuthDeg: 90, elevationDeg: 4 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);

  out.frames = [];
  // default 卡：place → Home → 截图 → clear → 同机位空参照
  await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_people_worker', count: 1, preset: 'default', seedBase: 3, spacing: 4, jitter: false })`);
  await sleep(1800);
  await pressHome();
  await sleep(900);
  await screenshot('docs/acceptance/t026/026.5/frames/worker-strip-default.png');
  out.frames.push({ card: 'default', stats: await evalJs(`window.__tree3aPerf.stats()`) });
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(500);
  await screenshot('docs/acceptance/t026/026.5/frames/_measure/worker-strip-empty.png');
  // security 卡：place → Home（同几何同对焦距——跨卡机位一致）→ 截图
  await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_people_worker', count: 1, preset: 'security', seedBase: 3, spacing: 4, jitter: false })`);
  await sleep(1800);
  await pressHome();
  await sleep(900);
  await screenshot('docs/acceptance/t026/026.5/frames/worker-strip-security.png');
  out.frames.push({ card: 'security', stats: await evalJs(`window.__tree3aPerf.stats()`) });
  await evalJs(`window.__tree3aPerf.clear()`);

  out.consoleLog = await evalJs('window.__t0265StripConsole');
  return out;
};
