// T014.2 海桐 Step 4 像素量化交付批（014.1 t0141-visual.mjs 同构派生：__euonymus→
// __pittosporum + 三卡并排〔default/blossom/variegata〕+ blossom 基线帧 + 对照组
// euonymus 自家档 M8）。机位集：empty/baseline(default M8)/baseline-blossom/
// cards-8m(三卡)/slots(12m)/levels(9m)/near-2m/canopy-empty+far(80m 产品路径)
// + 转台遍历 console 四段 + 对照组 control-euonymus-baseline(M8)。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t0142log = [];
      const push = (kind) => (...args) => window.__t0142log.push(kind + ':' + args.map(String).join(' '));
      window.__t0142origError = console.error; window.__t0142origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t014/014.2';

  for (let i = 0; i < 30 && (await evalJs('typeof window.__pittosporum')) !== 'object'; i++) await sleep(500);
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * b.h)[0] || null;
    return { pittosporumReady: !!window.__pittosporum, canvasCount: canvases.length, main };
  })()`);

  // 机位先定再拍空场
  await evalJs('window.__pittosporum.mount()');
  await evalJs('window.__pittosporum.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__pittosporum.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // default 深绿叶态 M8 基线（D30 统一基线帧）
  await evalJs('window.__pittosporum.mount()');
  await evalJs('window.__pittosporum.freezeTime()');
  await evalJs('window.__pittosporum.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__pittosporum.stats()');
  await evalJs('window.__pittosporum.unmount()');

  // blossom 花相基线（4–5 月白→乳黄顶生簇）
  await evalJs('window.__pittosporum.mount({ preset: "blossom" })');
  await evalJs('window.__pittosporum.freezeTime()');
  await evalJs('window.__pittosporum.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-blossom.png`);
  log.blossomStats = await evalJs('window.__pittosporum.stats()');
  await evalJs('window.__pittosporum.unmount()');

  // variegata 银边基线（材质级——几何与 default 共享）
  await evalJs('window.__pittosporum.mount({ preset: "variegata" })');
  await evalJs('window.__pittosporum.freezeTime()');
  await evalJs('window.__pittosporum.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-variegata.png`);
  log.variegataStats = await evalJs('window.__pittosporum.stats()');
  await evalJs('window.__pittosporum.unmount()');

  // 三卡并排（default 左 / blossom 中 / variegata 右）
  await evalJs('window.__pittosporum.mountCards()');
  await evalJs('window.__pittosporum.freezeTime()');
  await evalJs('window.__pittosporum.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-8m.png`);
  log.cardsStats = await evalJs('window.__pittosporum.stats()');
  await evalJs('window.__pittosporum.unmount()');

  // 8 槽全景 / 三档 / 近距
  await evalJs('window.__pittosporum.mountSlots()');
  await evalJs('window.__pittosporum.freezeTime()');
  await evalJs('window.__pittosporum.viewSlots()');
  await sleep(1500);
  await screenshot(`${OUT}/slots.png`);
  log.slotsStats = await evalJs('window.__pittosporum.stats()');
  await evalJs('window.__pittosporum.unmount()');

  await evalJs('window.__pittosporum.mountLevels()');
  await evalJs('window.__pittosporum.freezeTime()');
  await evalJs('window.__pittosporum.viewLevels()');
  await sleep(1500);
  await screenshot(`${OUT}/levels.png`);
  log.levelsStats = await evalJs('window.__pittosporum.stats()');
  await evalJs('window.__pittosporum.unmount()');

  await evalJs('window.__pittosporum.mount()');
  await evalJs('window.__pittosporum.freezeTime()');
  await evalJs('window.__pittosporum.view({ distance: 2, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-2m.png`);
  await evalJs('window.__pittosporum.unmount()');

  // canopy 产品路径 @80m（同机位先空场）
  await evalJs('window.__tree3aPerf.view({ distance: 80, azimuthDeg: 35, elevationDeg: 3 })');
  await sleep(1200);
  await screenshot(`${OUT}/canopy-empty.png`);
  const placed = await evalJs('window.__tree3aPerf.place({ assetId: "asset_shrub_pittosporum", count: 1 })');
  await evalJs('window.__tree3aPerf.freezeTime(1.5)');
  await sleep(1500);
  await screenshot(`${OUT}/canopy-far.png`);
  log.canopyPlaced = placed;
  log.canopyDistribution = await evalJs('window.__tree3aPerf.distribution()');
  await evalJs('window.__tree3aPerf.clear()');

  // 转台遍历段（console 四段：加载/双卡/转台/卸载）
  await evalJs('window.__pittosporum.mount()');
  await evalJs('window.__pittosporum.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__pittosporum.turntable(0)');
  await evalJs('window.__pittosporum.mount({ preset: "blossom" })');
  await evalJs('window.__pittosporum.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__pittosporum.turntable(0)');
  await evalJs('window.__pittosporum.mountCards()');
  await evalJs('window.__pittosporum.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__pittosporum.turntable(0)');
  await evalJs('window.__pittosporum.mountSlots()');
  await evalJs('window.__pittosporum.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__pittosporum.turntable(0)');
  await evalJs('window.__pittosporum.mountLevels()');
  await evalJs('window.__pittosporum.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__pittosporum.turntable(0)');
  await evalJs('window.__pittosporum.dispose()');

  // 对照组：euonymus 自家档 M8（已验收资产像素锚——族内对照）
  for (let i = 0; i < 24 && (await evalJs('typeof window.__euonymus')) !== 'object'; i++) await sleep(500);
  await evalJs('window.__euonymus.mount()');
  await evalJs('window.__euonymus.freezeTime()');
  await evalJs('window.__euonymus.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/control-euonymus-baseline.png`);
  await evalJs('window.__euonymus.unmount()');

  log.console = await evalJs('(function(){ console.error = window.__t0142origError; console.warn = window.__t0142origWarn; return window.__t0142log })()');
  return log;
};
