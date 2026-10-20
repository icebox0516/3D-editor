// T014.13 族门承接 A3 观花覆盖带重测·取证帧拍摄（014.10R 修复后五资产）：
// **014.12 t01412-capture-cli.sh 的三帧组语义 CDP 化派生**——五资产
// hibiscus/rosa/rhododendron/camellia/gardenia 各拍三帧组：
//   empty（空场——先 mount→view 定机位再 unmount，锁同机位底场）→ default（盛花
//   帧）→ foliage（无花帧——净差减数项）；各帧 mount→freezeTime→view(主距离档)
//   →1.5s→screenshot→unmount。机位 = 各资产自己的主距离档（任务 A 实测表——
//   Stage VIEW_DISTANCE 常量）+ az35/el8 统一 + day 预设（启动缺省）。
// 分析件 = coverage-gate-retest.mjs（本地 node 双帧差分——nerium 工具信号窗换装派生）。
// 金丝雀：主视口 canvas 客户区 ≈ 1920×1080 才可信。环境：dev :5173 + CDP 9333。
const OUT = 'docs/acceptance/t014/014.13';

// 主距离实测表（{sp}Stage.ts VIEW_DISTANCE 常量——与 gate-contact-sheet.mjs 同源）：
//   hibiscus 14 (L289) / rosa 8 (L287) / rhododendron 8 (L295) / camellia 14 (L304) / gardenia 7 (L326)
const DISTANCES = { hibiscus: 14, rosa: 8, rhododendron: 8, camellia: 14, gardenia: 7 };
const members = Object.keys(DISTANCES);

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t01413logr = [];
      const push = (kind) => (...args) => window.__t01413logr.push(kind + ':' + args.map(String).join(' '));
      window.__t01413origErrR = console.error; window.__t01413origWarnR = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};

  for (const m of members) {
    for (let i = 0; i < 40 && (await evalJs(`typeof window.__${m}`)) !== 'object'; i++) await sleep(500);
  }
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { handlesReady: ${JSON.stringify(members)}.every((m) => typeof window['__' + m] === 'object'), canvasCount: canvases.length, main };
  })()`);

  log.frames = {};
  for (const m of members) {
    const d = DISTANCES[m];
    log.frames[m] = { distance: d };
    // empty：先定机位再卸（锁同机位底场）
    await evalJs(`window.__${m}.mount()`);
    await evalJs(`window.__${m}.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`);
    await evalJs(`window.__${m}.unmount()`);
    await sleep(1500);
    await screenshot(`${OUT}/frames/retest-${m}-empty.png`);
    // default / foliage 双卡
    for (const preset of ['default', 'foliage']) {
      await evalJs(`window.__${m}.mount({ preset: "${preset}" }); window.__${m}.freezeTime(); window.__${m}.view({ distance: ${d}, azimuthDeg: 35, elevationDeg: 8 })`);
      await sleep(1500);
      await screenshot(`${OUT}/frames/retest-${m}-${preset}.png`);
      log.frames[m][preset] = await evalJs(`window.__${m}.stats()`);
      await evalJs(`window.__${m}.unmount()`);
      await sleep(300);
    }
  }

  log.console = await evalJs('(function(){ console.error = window.__t01413origErrR; console.warn = window.__t01413origWarnR; return window.__t01413logr })()');
  return log;
};
