// T013.3 3c 像素量化交付批（M25 双卡基线帧 + 量化输入 + console 全程收集含转台段）
// 工具沿 013.2 t0132-visual.mjs 同构（__cerasifera→__persica；视心 3.2 = slot-0 冠域
// 1.41–4.91 / 1.26–4.99 冠心 ≈3.16/3.12——3c 探针实测定档，persicaStage 模块头「树高
// 参考」）。本批 = 3c 交付面（Step 4 主代理判读的量化输入）：双卡基线 + 空场差分帧
// （覆盖量化输入）+ 双卡并排取证（Step 4 载体预验）+ 转台 console 检视。启动 =
// dev server localhost:5173 + day 预设固定灯光（启动缺省）+ freezeTime 冻结风相位。
// 机位集：empty.png（空场——差分基线）/ baseline.png（default 淡红重瓣满壳 M25 冻结
//         ——D30 统一基线帧）/ baseline-foliage.png（花后绿叶相同参数）/ cards-14m.png
//         （双卡并排 viewCards 缺省——冠幅缩档 14m 版〔先例 cards-16m 同构，树矮半档
//         按包围球体量同比例收〕）+ 转台遍历段（console 零错误零警告口径）。
// 量化：node crownband-persica.mjs <empty> <mounted>（淡红/绿分卡判据冠带覆盖
//         ——013.2 crownband-cerasifera 族先例手法 + 淡红带/荫档绿判据扩展，3c 记档）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0133log = [];
      const push = (kind) => (...args) => window.__t0133log.push(kind + ':' + args.map(String).join(' '));
      window.__t0133origError = console.error; window.__t0133origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t013/013.3';

  // ── 机位先定再拍空场（差分基线——覆盖量化分母掩膜输入；**机位必须与挂树帧逐位
  //    相同**：先 mount→view 定 M25 → unmount → 拍空场，杜绝相机位移污染差分〔013.1
  //    3c 修正口径承接〕）──
  await evalJs('window.__persica.mount()');
  await evalJs('window.__persica.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__persica.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // ── default 淡红重瓣满壳 M25 基线（D30 统一基线帧：M25 + day 固定灯光 + freezeTime）──
  await evalJs('window.__persica.mount()'); // 缺省 default 卡（花期主视觉）
  await evalJs('window.__persica.freezeTime()');
  await evalJs('window.__persica.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__persica.stats()');
  await evalJs('window.__persica.unmount()');

  // ── foliage 花后绿叶相同参数基线（双卡对照面——绿叶满冠相）──
  await evalJs('window.__persica.mount({ preset: "foliage" })');
  await evalJs('window.__persica.freezeTime()');
  await evalJs('window.__persica.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-foliage.png`);
  log.foliageStats = await evalJs('window.__persica.stats()');
  await evalJs('window.__persica.unmount()');

  // ── 双卡并排（Step 4 双卡验收载体预验：同 seed 同骨架、只差卡人口与材质）──
  await evalJs('window.__persica.mountCards()');
  await evalJs('window.__persica.freezeTime()');
  await evalJs('window.__persica.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-14m.png`);
  log.cardsStats = await evalJs('window.__persica.stats()');
  await evalJs('window.__persica.unmount()');

  // ── 转台遍历段（console 全程口径：挂载 + 转台 + 双卡重挂收集）──
  await evalJs('window.__persica.mount()');
  await evalJs('window.__persica.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__persica.turntable(0)');
  await evalJs('window.__persica.mount({ preset: "foliage" })');
  await evalJs('window.__persica.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__persica.turntable(0)');
  await evalJs('window.__persica.dispose()');

  log.console = await evalJs('(function(){ console.error = window.__t0133origError; console.warn = window.__t0133origWarn; return window.__t0133log })()');
  return log;
};
