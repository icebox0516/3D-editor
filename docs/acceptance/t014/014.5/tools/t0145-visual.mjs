// T014.5 木槿 Step 3c 出图帧批（t0144-visual.mjs 同构派生：__nandina→__hibiscus
// + 双卡并排〔default 盛花绿叶同放 / foliage 无花——族内观花子域首例双卡〕+ **M14
// 机位档族内新档**〔裁定 7：2.6m 主体 @14m ≈ 5.4× 族视角比——族视角比带 5.3–5.6×
// 的中大灌木中档首例〕）。机位集：empty/baseline(default M14)/baseline-foliage
// (M14)/cards-7m(双卡对照)/slots-10m(任务书机位集给定值——4×2×4m 网格紧凑全景档)
// /levels-8m/near-4m 双卡（朵级花特写判读位——5.5–5.9cm 物理花径真比例直绘的瓣场
// 判读 + foliage 无花对照）/near-2m（菱形 3 裂叶 + 枝龄两段谱系皮判读位）+ 转台遍历
// console 四段（**含 GLSL 真实编译冒烟**——default/foliage 两卡程序 + mountLevels
// 三档程序 + 影 pass 深度 GLSL 全编译路径）。day 预设 = DEFAULT_ENVIRONMENT_PRESET
// 固定态（bootstrap 缺省 + 无环境切换调用——全程 day 灯光）；freezeTime 锚点取证
// 冻结风相位。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t0145log = [];
      const push = (kind) => (...args) => window.__t0145log.push(kind + ':' + args.map(String).join(' '));
      window.__t0145origError = console.error; window.__t0145origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t014/014.5';

  for (let i = 0; i < 30 && (await evalJs('typeof window.__hibiscus')) !== 'object'; i++) await sleep(500);
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { hibiscusReady: !!window.__hibiscus, canvasCount: canvases.length, main };
  })()`);

  // 机位先定再拍空场（M14 主方位：14/35/8——day 固定灯光缺省态）
  await evalJs('window.__hibiscus.mount()');
  await evalJs('window.__hibiscus.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__hibiscus.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // default 盛花绿叶同放 M14 基线（D30 统一基线帧——像素量化淡紫粉花色冠混相对账帧）
  await evalJs('window.__hibiscus.mount()');
  await evalJs('window.__hibiscus.freezeTime()');
  await evalJs('window.__hibiscus.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__hibiscus.stats()');
  await evalJs('window.__hibiscus.unmount()');

  // foliage 无花浓绿叶丛 M14 基线（像素量化浓绿覆盖对账帧——花人口零的结构性保证读向）
  await evalJs('window.__hibiscus.mount({ preset: "foliage" })');
  await evalJs('window.__hibiscus.freezeTime()');
  await evalJs('window.__hibiscus.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-foliage.png`);
  log.foliageStats = await evalJs('window.__hibiscus.stats()');
  await evalJs('window.__hibiscus.unmount()');

  // 双卡并排（default 左 / foliage 右——同 seed 同骨架对照〔冠变干不变〕）
  await evalJs('window.__hibiscus.mountCards()');
  await evalJs('window.__hibiscus.freezeTime()');
  await evalJs('window.__hibiscus.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-7m.png`);
  log.cardsStats = await evalJs('window.__hibiscus.stats()');
  await evalJs('window.__hibiscus.unmount()');

  // 8 槽全景 / 三档
  await evalJs('window.__hibiscus.mountSlots()');
  await evalJs('window.__hibiscus.freezeTime()');
  await evalJs('window.__hibiscus.viewSlots()');
  await sleep(1500);
  await screenshot(`${OUT}/slots-10m.png`);
  log.slotsStats = await evalJs('window.__hibiscus.stats()');
  await evalJs('window.__hibiscus.unmount()');

  await evalJs('window.__hibiscus.mountLevels()');
  await evalJs('window.__hibiscus.freezeTime()');
  await evalJs('window.__hibiscus.viewLevels()');
  await sleep(1500);
  await screenshot(`${OUT}/levels-8m.png`);
  log.levelsStats = await evalJs('window.__hibiscus.stats()');
  await evalJs('window.__hibiscus.unmount()');

  // 近帧 4m 双卡（朵级花特写判读位——5.5–5.9cm 物理花径真比例直绘瓣场判读 +
  // 3b 契约缺口候选③「Mid 档瓣场保留」的 Step 4 判读输入；foliage 无花对照）
  await evalJs('window.__hibiscus.mount()');
  await evalJs('window.__hibiscus.freezeTime()');
  await evalJs('window.__hibiscus.view({ distance: 4, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-4m.png`);
  await evalJs('window.__hibiscus.unmount()');
  await evalJs('window.__hibiscus.mount({ preset: "foliage" })');
  await evalJs('window.__hibiscus.freezeTime()');
  await evalJs('window.__hibiscus.view({ distance: 4, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-foliage-4m.png`);
  await evalJs('window.__hibiscus.unmount()');

  // 近帧 2m（菱形 3 裂叶判读位——中上部两缺刻三裂 + 不整齐齿缺缘载波 + 枝龄 v 域
  // 门控两段谱系：嫩枝灰黄绿 ↔ 老枝灰褐 + vase 中下段通透带）
  await evalJs('window.__hibiscus.mount()');
  await evalJs('window.__hibiscus.freezeTime()');
  await evalJs('window.__hibiscus.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-2m.png`);
  await evalJs('window.__hibiscus.unmount()');

  // 转台遍历段（console 四段：加载/双卡/转台/卸载——GLSL 真实编译冒烟兜底：
  // default/foliage 两卡程序 + 三档（mountLevels）+ 影 pass 深度链全部编译路径覆盖）
  await evalJs('window.__hibiscus.mount()');
  await evalJs('window.__hibiscus.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__hibiscus.turntable(0)');
  await evalJs('window.__hibiscus.mount({ preset: "foliage" })');
  await evalJs('window.__hibiscus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__hibiscus.turntable(0)');
  await evalJs('window.__hibiscus.mountCards()');
  await evalJs('window.__hibiscus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__hibiscus.turntable(0)');
  await evalJs('window.__hibiscus.mountSlots()');
  await evalJs('window.__hibiscus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__hibiscus.turntable(0)');
  await evalJs('window.__hibiscus.mountLevels()');
  await evalJs('window.__hibiscus.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__hibiscus.turntable(0)');
  await evalJs('window.__hibiscus.dispose()');

  log.console = await evalJs('(function(){ console.error = window.__t0145origError; console.warn = window.__t0145origWarn; return window.__t0145log })()');
  return log;
};
