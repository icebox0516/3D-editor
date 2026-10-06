// T014.4 南天竹 Step 3c 出图帧批（t0143-visual.mjs 同构派生：__viburnum→__nandina
// + 双卡并排〔default/autumn——族内首例 autumn id 卡〕+ **M8 机位档回归第四例**〔裁定 8：
// 1.335m 主体 @8m ≈ euonymus 同档〕）。机位集：empty/baseline(default M8)/baseline-autumn
// (M8)/cards-5m(双卡对照)/slots(11m)/levels(8m)/near-4m 双卡（复叶结构判读位——三回羽轴
// 分区分档 SDF + autumn 果序红点层判读）/near-2m（cane 皮 2m——枝龄两段谱系判读位）+
// 转台遍历 console 四段（**含 GLSL 真实编译首验**——3b 中断态 GPU 冒烟兜底：mount
// default/autumn × mountLevels 三档程序 + 影 pass 深度 GLSL 全编译路径）。day 预设 =
// DEFAULT_ENVIRONMENT_PRESET 固定态（bootstrap 缺省 + 无环境切换调用——全程 day 灯光）；
// freezeTime 锚点取证冻结风相位。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t0144log = [];
      const push = (kind) => (...args) => window.__t0144log.push(kind + ':' + args.map(String).join(' '));
      window.__t0144origError = console.error; window.__t0144origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t014/014.4';

  for (let i = 0; i < 30 && (await evalJs('typeof window.__nandina')) !== 'object'; i++) await sleep(500);
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { nandinaReady: !!window.__nandina, canvasCount: canvases.length, main };
  })()`);

  // 机位先定再拍空场（M8 主方位：8/35/8——day 固定灯光缺省态）
  await evalJs('window.__nandina.mount()');
  await evalJs('window.__nandina.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__nandina.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // default 常绿深绿疏朗丛 M8 基线（D30 统一基线帧——像素量化 default 绿覆盖对账帧）
  await evalJs('window.__nandina.mount()');
  await evalJs('window.__nandina.freezeTime()');
  await evalJs('window.__nandina.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__nandina.stats()');
  await evalJs('window.__nandina.unmount()');

  // autumn 秋冬红叶红果同窗 M8 基线（像素量化红紫复合覆盖对账帧——果卡线开线首例验收位）
  await evalJs('window.__nandina.mount({ preset: "autumn" })');
  await evalJs('window.__nandina.freezeTime()');
  await evalJs('window.__nandina.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-autumn.png`);
  log.autumnStats = await evalJs('window.__nandina.stats()');
  await evalJs('window.__nandina.unmount()');

  // 双卡并排（default 左 / autumn 右——同 seed 同骨架对照〔冠变干不变〕）
  await evalJs('window.__nandina.mountCards()');
  await evalJs('window.__nandina.freezeTime()');
  await evalJs('window.__nandina.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-5m.png`);
  log.cardsStats = await evalJs('window.__nandina.stats()');
  await evalJs('window.__nandina.unmount()');

  // 8 槽全景 / 三档
  await evalJs('window.__nandina.mountSlots()');
  await evalJs('window.__nandina.freezeTime()');
  await evalJs('window.__nandina.viewSlots()');
  await sleep(1500);
  await screenshot(`${OUT}/slots.png`);
  log.slotsStats = await evalJs('window.__nandina.stats()');
  await evalJs('window.__nandina.unmount()');

  await evalJs('window.__nandina.mountLevels()');
  await evalJs('window.__nandina.freezeTime()');
  await evalJs('window.__nandina.viewLevels()');
  await sleep(1500);
  await screenshot(`${OUT}/levels.png`);
  log.levelsStats = await evalJs('window.__nandina.stats()');
  await evalJs('window.__nandina.unmount()');

  // 近帧 4m 双卡（复叶结构判读位——三回羽轴分区分档 + autumn 果序红点层同窗判读）
  await evalJs('window.__nandina.mount()');
  await evalJs('window.__nandina.freezeTime()');
  await evalJs('window.__nandina.view({ distance: 4, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-4m.png`);
  await evalJs('window.__nandina.unmount()');
  await evalJs('window.__nandina.mount({ preset: "autumn" })');
  await evalJs('window.__nandina.freezeTime()');
  await evalJs('window.__nandina.view({ distance: 4, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-autumn-4m.png`);
  await evalJs('window.__nandina.unmount()');

  // 近帧 2m（cane 皮判读位——枝龄 v 域门控两段谱系：幼枝红 ↔ 老干灰 + 下部裸茎带）
  await evalJs('window.__nandina.mount()');
  await evalJs('window.__nandina.freezeTime()');
  await evalJs('window.__nandina.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-2m.png`);
  await evalJs('window.__nandina.unmount()');

  // 转台遍历段（console 四段：加载/双卡/转台/卸载——GLSL 真实编译首验兜底：
  // default/autumn 两卡程序 + 三档（mountLevels）+ 影 pass 深度链全部编译路径覆盖）
  await evalJs('window.__nandina.mount()');
  await evalJs('window.__nandina.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__nandina.turntable(0)');
  await evalJs('window.__nandina.mount({ preset: "autumn" })');
  await evalJs('window.__nandina.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__nandina.turntable(0)');
  await evalJs('window.__nandina.mountCards()');
  await evalJs('window.__nandina.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__nandina.turntable(0)');
  await evalJs('window.__nandina.mountSlots()');
  await evalJs('window.__nandina.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__nandina.turntable(0)');
  await evalJs('window.__nandina.mountLevels()');
  await evalJs('window.__nandina.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__nandina.turntable(0)');
  await evalJs('window.__nandina.dispose()');

  log.console = await evalJs('(function(){ console.error = window.__t0144origError; console.warn = window.__t0144origWarn; return window.__t0144log })()');
  return log;
};
