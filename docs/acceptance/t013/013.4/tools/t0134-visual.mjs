// T013.4 3c 像素量化交付批（M25 双卡基线帧 + 量化输入 + slots/levels 出图面 + console
// 全程收集含转台段）。工具沿 013.3 t0133-visual.mjs 同构派生（__persica→__mume；视心
// 3.7 = slot-0 冠域 2.06–5.48 / 1.92–5.45 冠心 ≈3.77/3.69——3c 探针实测定档，
// mumeStage 模块头「树高参考」）。本批 = 3c 交付面（Step 4 主代理判读的量化输入）：
// 空场差分帧（覆盖量化输入）+ 双卡各自 M25 基线 + 双卡并排取证 + **8 槽全景 +
// LOD 三档档间取证**（013.4 交付面新增两帧——mountSlots 缺省 default / mountLevels
// 三档一字排开，档间连续判读的量化输入）+ 转台 console 检视。启动 = dev server
// localhost:5173 + day 预设固定灯光（启动缺省）+ freezeTime 冻结风相位。
// 金丝雀：每批入口回读页面 canvas 清单 + 主视口 canvas 客户区尺寸（canvas ≈ 主视口
//         才可信——错绑小地图即弃用；截图为整页 CDP 帧非 canvas 直读，canary 记档
//         进返回值供 README 落档）。
// 机位集：empty.png（空场——差分基线，同机位纪律：先 mount→view 定 M25→unmount 再拍）
//         / baseline.png（default 白-淡粉单瓣满壳裸枝 M25 冻结——D30 统一基线帧）
//         / baseline-foliage.png（花后绿叶相同参数）/ cards-14m.png（双卡并排
//         viewCards 缺省 14m——两卡横向总跨 12.5m 的留边档）/ slots.png（8 槽 4×2
//         viewSlots 缺省 32m）/ levels.png（三档 viewLevels 缺省 24m）
//         + 转台遍历段（console 零错误零警告口径）。
// 量化：node crownband-mume.mjs <empty> <mounted> <default|foliage>（白-淡粉带/绿
//         分卡判据冠带覆盖——crownband-white 口径直接复用〔MUME_M25_WHITE_COVERAGE_
//         BAND [0.75,0.90]——013.1 yedoensis 同带白系第二点〕，从 crownband-persica.mjs
//         结构派生 + 花色域按 MUME_FLOWER_CARD_COLOR 0xf2e1e5 白-淡粉系带提取，3c 记档）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0134log = [];
      const push = (kind) => (...args) => window.__t0134log.push(kind + ':' + args.map(String).join(' '));
      window.__t0134origError = console.error; window.__t0134origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t013/013.4';

  // ── 金丝雀：window.__mume 就位 + 页面 canvas 清单（主视口 canvas 客户区 ≈ 大视口
  //    才可信；小地图 canvas 记档排除）──
  for (let i = 0; i < 10 && !(await evalJs('typeof window.__mume')); i++) await sleep(500);
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({
      w: c.clientWidth, h: c.clientHeight, attrW: c.width, attrH: c.height,
    }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { mumeReady: !!window.__mume, canvasCount: canvases.length, canvases, main };
  })()`);

  // ── 机位先定再拍空场（差分基线——覆盖量化分母掩膜输入；**机位必须与挂树帧逐位
  //    相同**：先 mount→view 定 M25 → unmount → 拍空场，杜绝相机位移污染差分〔013.1
  //    3c 修正口径承接〕）──
  await evalJs('window.__mume.mount()');
  await evalJs('window.__mume.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__mume.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // ── default 白-淡粉单瓣满壳裸枝 M25 基线（D30 统一基线帧：M25 + day 固定灯光 + freezeTime）──
  await evalJs('window.__mume.mount()'); // 缺省 default 卡（花期主视觉）
  await evalJs('window.__mume.freezeTime()');
  await evalJs('window.__mume.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__mume.stats()');
  await evalJs('window.__mume.unmount()');

  // ── foliage 花后绿叶相同参数基线（双卡对照面——绿叶满冠相）──
  await evalJs('window.__mume.mount({ preset: "foliage" })');
  await evalJs('window.__mume.freezeTime()');
  await evalJs('window.__mume.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-foliage.png`);
  log.foliageStats = await evalJs('window.__mume.stats()');
  await evalJs('window.__mume.unmount()');

  // ── 双卡并排（Step 4 双卡验收载体预验：同 seed 同骨架 rng 69690、只差卡人口与材质）──
  await evalJs('window.__mume.mountCards()');
  await evalJs('window.__mume.freezeTime()');
  await evalJs('window.__mume.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-14m.png`);
  log.cardsStats = await evalJs('window.__mume.stats()');
  await evalJs('window.__mume.unmount()');

  // ── 8 槽全景（013.4 交付面新增：mountSlots 缺省 default 花期主视觉 + viewSlots 32m）──
  await evalJs('window.__mume.mountSlots()');
  await evalJs('window.__mume.freezeTime()');
  await evalJs('window.__mume.viewSlots()');
  await sleep(1500);
  await screenshot(`${OUT}/slots.png`);
  log.slotsStats = await evalJs('window.__mume.stats()');
  await evalJs('window.__mume.unmount()');

  // ── LOD 三档档间取证（013.4 交付面新增：mountLevels 缺省 slot-0/default + viewLevels 24m
  //    ——high 左 / mid 中 / low 右一字排开，档间色/形连续判读的取证面）──
  await evalJs('window.__mume.mountLevels()');
  await evalJs('window.__mume.freezeTime()');
  await evalJs('window.__mume.viewLevels()');
  await sleep(1500);
  await screenshot(`${OUT}/levels.png`);
  log.levelsStats = await evalJs('window.__mume.stats()');
  await evalJs('window.__mume.unmount()');

  // ── 转台遍历段（console 全程口径：挂载 + 转台 + 双卡/槽/档重挂收集）──
  await evalJs('window.__mume.mount()');
  await evalJs('window.__mume.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__mume.turntable(0)');
  await evalJs('window.__mume.mount({ preset: "foliage" })');
  await evalJs('window.__mume.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__mume.turntable(0)');
  await evalJs('window.__mume.mountSlots()');
  await evalJs('window.__mume.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__mume.turntable(0)');
  await evalJs('window.__mume.mountLevels()');
  await evalJs('window.__mume.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__mume.turntable(0)');
  await evalJs('window.__mume.dispose()');

  log.console = await evalJs('(function(){ console.error = window.__t0134origError; console.warn = window.__t0134origWarn; return window.__t0134log })()');
  return log;
};
