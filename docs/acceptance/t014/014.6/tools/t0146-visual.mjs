// T014.6 月季 Step 3c 出图帧批（t0145-visual.mjs 同构派生：__hibiscus→__rosa
// + 双卡并排〔default 连续盛花绿叶同放 / foliage 无花——**卡序反转第二例**〕+ **M8
// 机位档族内回归第五例**〔裁定 7：1.5m 主体 @8m ≈ 5.3× 与 euonymus 同档〕）。机位集：
// empty/baseline(default M8)/baseline-foliage(M8)/cards-5m(双卡对照——双卡跨 ≈4.3m
// 「distance ≈ 实宽上取留边」)/slots-11m(4×2×3m 网格含冠幅实宽 ≈10.8m——nandina
// 11/10.65 同式档)/levels-8m/near-3m 双卡（**朵级半重瓣判读位——M14 教训承接：花径
// 4–5cm 真比例第二例的瓣场判读需近帧** + foliage 无花对照）/near-2m（奇数羽状复叶
// 3–5 小叶 + 锐锯齿 + 枝龄三段谱红紫嫩端族内首例判读位）+ 转台遍历 console 四段
// （**含 GLSL 真实编译冒烟**——default/foliage 两卡程序 + mountLevels 三档程序 +
// 影 pass 深度 GLSL 全编译路径）。day 预设 = DEFAULT_ENVIRONMENT_PRESET 固定态
// （bootstrap 缺省 + 无环境切换调用——全程 day 灯光）；freezeTime 锚点取证冻结
// 风相位。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t0146log = [];
      const push = (kind) => (...args) => window.__t0146log.push(kind + ':' + args.map(String).join(' '));
      window.__t0146origError = console.error; window.__t0146origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t014/014.6';

  for (let i = 0; i < 30 && (await evalJs('typeof window.__rosa')) !== 'object'; i++) await sleep(500);
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { rosaReady: !!window.__rosa, canvasCount: canvases.length, main };
  })()`);

  // 机位先定再拍空场（M8 主方位：8/35/8——day 固定灯光缺省态）
  await evalJs('window.__rosa.mount()');
  await evalJs('window.__rosa.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__rosa.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // default 连续盛花绿叶同放 M8 基线（D30 统一基线帧——像素量化红粉花色冠混相对账帧）
  await evalJs('window.__rosa.mount()');
  await evalJs('window.__rosa.freezeTime()');
  await evalJs('window.__rosa.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__rosa.stats()');
  await evalJs('window.__rosa.unmount()');

  // foliage 无花绿叶丛 M8 基线（像素量化绿覆盖对账帧——花人口零的结构性保证读向）
  await evalJs('window.__rosa.mount({ preset: "foliage" })');
  await evalJs('window.__rosa.freezeTime()');
  await evalJs('window.__rosa.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-foliage.png`);
  log.foliageStats = await evalJs('window.__rosa.stats()');
  await evalJs('window.__rosa.unmount()');

  // 双卡并排（default 左 / foliage 右——同 seed 同骨架对照〔冠变干不变〕）
  await evalJs('window.__rosa.mountCards()');
  await evalJs('window.__rosa.freezeTime()');
  await evalJs('window.__rosa.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-5m.png`);
  log.cardsStats = await evalJs('window.__rosa.stats()');
  await evalJs('window.__rosa.unmount()');

  // 8 槽全景 / 三档
  await evalJs('window.__rosa.mountSlots()');
  await evalJs('window.__rosa.freezeTime()');
  await evalJs('window.__rosa.viewSlots()');
  await sleep(1500);
  await screenshot(`${OUT}/slots-11m.png`);
  log.slotsStats = await evalJs('window.__rosa.stats()');
  await evalJs('window.__rosa.unmount()');

  await evalJs('window.__rosa.mountLevels()');
  await evalJs('window.__rosa.freezeTime()');
  await evalJs('window.__rosa.viewLevels()');
  await sleep(1500);
  await screenshot(`${OUT}/levels-8m.png`);
  log.levelsStats = await evalJs('window.__rosa.stats()');
  await evalJs('window.__rosa.unmount()');

  // 近帧 3m 双卡（朵级半重瓣特写判读位——M14 教训：4.0–4.3cm 物理花径真比例直绘
  // 瓣场判读〔外轮 5 瓣 + 内轮错半相位 + 蕊心残存黄〕+ foliage 无花对照）
  await evalJs('window.__rosa.mount()');
  await evalJs('window.__rosa.freezeTime()');
  await evalJs('window.__rosa.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-3m.png`);
  await evalJs('window.__rosa.unmount()');
  await evalJs('window.__rosa.mount({ preset: "foliage" })');
  await evalJs('window.__rosa.freezeTime()');
  await evalJs('window.__rosa.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-foliage-3m.png`);
  await evalJs('window.__rosa.unmount()');

  // 近帧 2m（奇数羽状复叶判读位——3–5 小叶羽列 + 锐锯齿载波 + 托叶贴生 + 枝龄
  // 三段谱 v 域门控：嫩红紫 → 绿 → 褐〔红紫嫩端族内首例〕+ 密丛中下段带）
  await evalJs('window.__rosa.mount()');
  await evalJs('window.__rosa.freezeTime()');
  await evalJs('window.__rosa.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })');
  await sleep(1200);
  await screenshot(`${OUT}/near-2m.png`);
  await evalJs('window.__rosa.unmount()');

  // 转台遍历段（console 四段：加载/双卡/转台/卸载——GLSL 真实编译冒烟兜底：
  // default/foliage 两卡程序 + 三档（mountLevels）+ 影 pass 深度链全部编译路径覆盖）
  await evalJs('window.__rosa.mount()');
  await evalJs('window.__rosa.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__rosa.turntable(0)');
  await evalJs('window.__rosa.mount({ preset: "foliage" })');
  await evalJs('window.__rosa.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__rosa.turntable(0)');
  await evalJs('window.__rosa.mountCards()');
  await evalJs('window.__rosa.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__rosa.turntable(0)');
  await evalJs('window.__rosa.mountSlots()');
  await evalJs('window.__rosa.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__rosa.turntable(0)');
  await evalJs('window.__rosa.mountLevels()');
  await evalJs('window.__rosa.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__rosa.turntable(0)');
  await evalJs('window.__rosa.dispose()');

  log.console = await evalJs('(function(){ console.error = window.__t0146origError; console.warn = window.__t0146origWarn; return window.__t0146log })()');
  return log;
};
