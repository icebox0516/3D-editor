// T014.3 珊瑚树 Step 3c 出图帧批（t0142-visual.mjs 同构派生：__pittosporum→__viburnum
// + 双卡并排〔default/blossom〕+ **M25 机位档**〔裁定 8：3–6m 大体量丛体量驱动双档分化
// 首例——vs 014.1/014.2 的 M8〕）。机位集：empty/baseline(default M25)/baseline-blossom
// (M25)/cards-11m(双卡对照)/slots(24m)/levels(18m)/near-5m 双卡（4–6m 朵级叶级仲裁位
// ——序级分层取证）+ 转台遍历 console 四段。day 预设 = DEFAULT_ENVIRONMENT_PRESET
// 固定态（bootstrap 缺省 + 无环境切换调用——全程 day 灯光）；freezeTime 锚点取证冻结
// 风相位。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t0143log = [];
      const push = (kind) => (...args) => window.__t0143log.push(kind + ':' + args.map(String).join(' '));
      window.__t0143origError = console.error; window.__t0143origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t014/014.3';

  for (let i = 0; i < 30 && (await evalJs('typeof window.__viburnum')) !== 'object'; i++) await sleep(500);
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { viburnumReady: !!window.__viburnum, canvasCount: canvases.length, main };
  })()`);

  // 机位先定再拍空场（M25 主方位：25/35/8——day 固定灯光缺省态）
  await evalJs('window.__viburnum.mount()');
  await evalJs('window.__viburnum.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__viburnum.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // default 常绿深绿宽幅密丛 M25 基线（D30 统一基线帧）
  await evalJs('window.__viburnum.mount()');
  await evalJs('window.__viburnum.freezeTime()');
  await evalJs('window.__viburnum.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__viburnum.stats()');
  await evalJs('window.__viburnum.unmount()');

  // blossom 花季覆冠白花 M25 基线（裁定 B 白覆盖量化对账帧）
  await evalJs('window.__viburnum.mount({ preset: "blossom" })');
  await evalJs('window.__viburnum.freezeTime()');
  await evalJs('window.__viburnum.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-blossom.png`);
  log.blossomStats = await evalJs('window.__viburnum.stats()');
  await evalJs('window.__viburnum.unmount()');

  // 双卡并排（default 左 / blossom 右——同 seed 同骨架对照）
  await evalJs('window.__viburnum.mountCards()');
  await evalJs('window.__viburnum.freezeTime()');
  await evalJs('window.__viburnum.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-11m.png`);
  log.cardsStats = await evalJs('window.__viburnum.stats()');
  await evalJs('window.__viburnum.unmount()');

  // 8 槽全景 / 三档
  await evalJs('window.__viburnum.mountSlots()');
  await evalJs('window.__viburnum.freezeTime()');
  await evalJs('window.__viburnum.viewSlots()');
  await sleep(1500);
  await screenshot(`${OUT}/slots.png`);
  log.slotsStats = await evalJs('window.__viburnum.stats()');
  await evalJs('window.__viburnum.unmount()');

  await evalJs('window.__viburnum.mountLevels()');
  await evalJs('window.__viburnum.freezeTime()');
  await evalJs('window.__viburnum.viewLevels()');
  await sleep(1500);
  await screenshot(`${OUT}/levels.png`);
  log.levelsStats = await evalJs('window.__viburnum.stats()');
  await evalJs('window.__viburnum.unmount()');

  // 近帧 5m 双卡（4–6m 朵级/叶级仲裁位——裁定 8；对列大叶卡 + 圆锥序卡主读向）
  await evalJs('window.__viburnum.mount()');
  await evalJs('window.__viburnum.freezeTime()');
  await evalJs('window.__viburnum.view({ distance: 5, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-5m.png`);
  await evalJs('window.__viburnum.unmount()');
  await evalJs('window.__viburnum.mount({ preset: "blossom" })');
  await evalJs('window.__viburnum.freezeTime()');
  await evalJs('window.__viburnum.view({ distance: 5, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-blossom-5m.png`);
  await evalJs('window.__viburnum.unmount()');

  // 转台遍历段（console 四段：加载/双卡/转台/卸载）
  await evalJs('window.__viburnum.mount()');
  await evalJs('window.__viburnum.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__viburnum.turntable(0)');
  await evalJs('window.__viburnum.mount({ preset: "blossom" })');
  await evalJs('window.__viburnum.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__viburnum.turntable(0)');
  await evalJs('window.__viburnum.mountCards()');
  await evalJs('window.__viburnum.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__viburnum.turntable(0)');
  await evalJs('window.__viburnum.mountSlots()');
  await evalJs('window.__viburnum.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__viburnum.turntable(0)');
  await evalJs('window.__viburnum.mountLevels()');
  await evalJs('window.__viburnum.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__viburnum.turntable(0)');
  await evalJs('window.__viburnum.dispose()');

  log.console = await evalJs('(function(){ console.error = window.__t0143origError; console.warn = window.__t0143origWarn; return window.__t0143log })()');
  return log;
};
