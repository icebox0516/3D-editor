// T013.2 3c 像素量化交付批（M25 双卡基线帧 + 量化输入 + console 全程收集含转台段）
// 工具沿 013.1 t0131-visual.mjs 同构（__yedoensis→__cerasifera；视心 4.0 = slot-0 冠域
// 1.97–6.01 冠心 ≈3.99——3c 探针实测定档，cerasiferaStage 模块头「树高参考」）。
// 本批 = 3c 交付面（Step 4 主代理判读的量化输入）：双卡基线 + 空场差分帧（覆盖量化
// 输入）+ 双卡并排取证（Step 4 载体预验）+ 转台 console 检视。启动 = dev server
// localhost:5173 + day 预设固定灯光（启动缺省）+ freezeTime 冻结风相位。
// 机位集：empty.png（空场——差分基线）/ baseline.png（default 紫叶满冠 M25 冻结——D30
//         统一基线帧）/ baseline-blossom.png（blossom 花叶同放相同参数）/ cards-16m.png
//         （双卡并排 viewCards 缺省——冠幅缩档 16m 版）+ 转台遍历段（console 零错误
//         零警告口径）。
// 量化：node crownband-cerasifera.mjs <empty> <mounted>（紫红/花/绿多判据冠带覆盖
//         ——013.1 crownband-white 族先例手法 + 紫红带判据扩展，3c 记档）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0132log = [];
      const push = (kind) => (...args) => window.__t0132log.push(kind + ':' + args.map(String).join(' '));
      window.__t0132origError = console.error; window.__t0132origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};
  const OUT = 'docs/acceptance/t013/013.2';

  // ── 机位先定再拍空场（差分基线——覆盖量化分母掩膜输入；**机位必须与挂树帧逐位
  //    相同**：先 mount→view 定 M25 → unmount → 拍空场，杜绝相机位移污染差分〔013.1
  //    3c 修正口径承接〕）──
  await evalJs('window.__cerasifera.mount()');
  await evalJs('window.__cerasifera.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await evalJs('window.__cerasifera.unmount()');
  await sleep(1200);
  await screenshot(`${OUT}/empty.png`);

  // ── default 紫叶满冠 M25 基线（D30 统一基线帧：M25 + day 固定灯光 + freezeTime）──
  await evalJs('window.__cerasifera.mount()'); // 缺省 default 卡（长季紫叶主视觉）
  await evalJs('window.__cerasifera.freezeTime()');
  await evalJs('window.__cerasifera.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline.png`);
  log.defaultStats = await evalJs('window.__cerasifera.stats()');
  await evalJs('window.__cerasifera.unmount()');

  // ── blossom 花叶同放相同参数基线（双卡对照面——花叶同放混布相）──
  await evalJs('window.__cerasifera.mount({ preset: "blossom" })');
  await evalJs('window.__cerasifera.freezeTime()');
  await evalJs('window.__cerasifera.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1500);
  await screenshot(`${OUT}/baseline-blossom.png`);
  log.blossomStats = await evalJs('window.__cerasifera.stats()');
  await evalJs('window.__cerasifera.unmount()');

  // ── 双卡并排（Step 4 双卡验收载体预验：同 seed 同骨架、只差卡人口与材质）──
  await evalJs('window.__cerasifera.mountCards()');
  await evalJs('window.__cerasifera.freezeTime()');
  await evalJs('window.__cerasifera.viewCards()');
  await sleep(1500);
  await screenshot(`${OUT}/cards-16m.png`);
  log.cardsStats = await evalJs('window.__cerasifera.stats()');
  await evalJs('window.__cerasifera.unmount()');

  // ── 转台遍历段（console 全程口径：挂载 + 转台 + 双卡重挂收集）──
  await evalJs('window.__cerasifera.mount()');
  await evalJs('window.__cerasifera.turntable(0.3)');
  await sleep(3000);
  await evalJs('window.__cerasifera.turntable(0)');
  await evalJs('window.__cerasifera.mount({ preset: "blossom" })');
  await evalJs('window.__cerasifera.turntable(0.3)');
  await sleep(2000);
  await evalJs('window.__cerasifera.turntable(0)');
  await evalJs('window.__cerasifera.dispose()');

  log.console = await evalJs('(function(){ console.error = window.__t0132origError; console.warn = window.__t0132origWarn; return window.__t0132log })()');
  return log;
};
