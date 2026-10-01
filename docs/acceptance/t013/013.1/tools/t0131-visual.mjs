// T013.1 3c 像素量化交付批（M25 双卡基线帧 + 量化输入 + console 全程收集含转台段）
// 工具沿 011.12 t01112-visual.mjs 同构（__salix→__yedoensis；视心 6.0 = slot-0 冠域
// 2.655–9.258 冠心 ≈5.96——3c 探针实测定档，yedoensisStage 模块头「树高参考」）。
// 本批 = 3c 交付面（Step 4 主代理判读的量化输入）：双卡基线 + 空场差分帧（覆盖量化
// 输入）+ 双卡并排取证（Step 4 载体预验）+ 转台 console 检视。启动 = dev server
// localhost:5173 + day 预设固定灯光（启动缺省）+ freezeTime 冻结风相位。
// 机位集：empty.png（空场——差分基线）/ baseline.png（default 花相 M25 冻结——D30
//         统一基线帧）/ baseline-foliage.png（foliage 叶相同参数）/ cards-24m.png
//         （双卡并排 viewCards 缺省）+ 转台遍历段（console 零错误零警告口径）。
// 量化：node crownband-white.mjs <empty> <mounted>（白/绿双判据冠带覆盖——conifer
//         crownband 族先例手法 + 观花白判据扩展，3c 记档）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0131log = [];
      const push = (kind) => (...args) => window.__t0131log.push(kind + ':' + args.map(String).join(' '));
      window.__t0131origError = console.error; window.__t0131origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t013/013.1';

  // ── 机位先定再拍空场（差分基线——覆盖量化分母掩膜输入；**机位必须与挂树帧逐位
  //    相同**：先 mount→view 定 M25 → unmount → 拍空场，杜绝相机位移污染差分〔3c
  //    修正记档：首版空场在 view 前拍，全局位移差分 518k 假像素〕）──
  await evalJs('window.__yedoensis.mount()');
  await evalJs('window.__yedoensis.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__yedoensis.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // ── default 花相 M25 基线（D30 统一基线帧：M25 + day 固定灯光 + freezeTime）──
  await evalJs('window.__yedoensis.mount()'); // 缺省 default 卡（花期主视觉）
  await evalJs('window.__yedoensis.freezeTime()');
  await evalJs('window.__yedoensis.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__yedoensis.stats()');
  await evalJs('window.__yedoensis.unmount()');

  // ── foliage 叶相同参数基线（双卡对照面——花先叶开放的镜像卡）──
  await evalJs('window.__yedoensis.mount({ preset: "foliage" })');
  await evalJs('window.__yedoensis.freezeTime()');
  await evalJs('window.__yedoensis.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-foliage.png`);
  log.foliageStats = await evalJs('window.__yedoensis.stats()');
  await evalJs('window.__yedoensis.unmount()');

  // ── 双卡并排（Step 4 双卡验收载体预验：同 seed 同骨架、只差卡人口与材质）──
  await evalJs('window.__yedoensis.mountCards()');
  await evalJs('window.__yedoensis.freezeTime()');
  await evalJs('window.__yedoensis.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-24m.png`);
  log.cardsStats = await evalJs('window.__yedoensis.stats()');
  await evalJs('window.__yedoensis.unmount()');

  // ── 转台遍历段（console 全程口径：挂载 + 转台 + 双卡重挂收集）──
  await evalJs('window.__yedoensis.mount()');
  await evalJs('window.__yedoensis.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__yedoensis.turntable(0)');
  await evalJs('window.__yedoensis.mount({ preset: "foliage" })');
  await evalJs('window.__yedoensis.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__yedoensis.turntable(0)');
  await evalJs('window.__yedoensis.dispose()');

  log.console = await evalJs('(function(){ console.error = window.__t0131origError; console.warn = window.__t0131origWarn; return window.__t0131log })()');
  return log;
};
