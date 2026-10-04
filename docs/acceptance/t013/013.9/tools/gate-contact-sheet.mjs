// T013.9 花木族族门 ③ 基线帧同源拼图（spine §5 / D46 七件套之三）：
// 8 成员 slot-0 双卡各一张基线帧（4×2 拼图两张：contact-default.png / contact-blossom.png）
// ——同源基线协议 = M25 机位（25m / az35 / el8，各自 VIEW_TARGET_Y 由 handle.view 内源
// 持有）+ day 预设固定灯光（启动缺省）+ freezeTime 冻结风相位；逐成员
// mount→freezeTime→view(M25)→screenshot→unmount 循环后 file:// 拼接。
// 成员序 = 族谱序 yedoensis→osmanthus（与 ① 预算表 / ④ 混植同序）；格内标注资产名。
// 第二卡位：foliage（花先叶 yedoensis/persica/mume）/ blossom（花叶同放其余五）——
// 承接清单③花期 presets 语义矩阵的卡位语义。
// 金丝雀：入口回读页面 canvas 清单（主视口 canvas ≈ 1920×1080 才可信——错绑小地图即弃用）。
// 环境要求：dev server localhost:5173 + CDP 9333。
const OUT = 'docs/acceptance/t013/013.9';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0139logc = [];
      const push = (kind) => (...args) => window.__t0139logc.push(kind + ':' + args.map(String).join(' '));
      window.__t0139origError = console.error; window.__t0139origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};

  // ── 金丝雀：8 句柄就位 + 主视口 canvas 客户区尺寸 ──
  const members = ['yedoensis', 'cerasifera', 'persica', 'mume', 'spectabilis', 'micromalus', 'lagerstroemia', 'osmanthus'];
  for (const m of members) {
    for (let i = 0; i < 40 && (await evalJs(`typeof window.__${m}`)) !== 'object'; i++) await sleep(500);
  }
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * b.h)[0] || null;
    return { handlesReady: ${JSON.stringify(members)}.every((m) => typeof window['__' + m] === 'object'), canvasCount: canvases.length, main };
  })()`);

  // ── 逐成员双卡循环（mount→freeze→view M25→shot→unmount）──
  // 第二卡位（承接清单③）：花先叶 yedoensis/persica/mume = 'foliage'；花叶同放其余五 = 'blossom'
  const secondCardOf = (m) => (['yedoensis', 'persica', 'mume'].includes(m) ? 'foliage' : 'blossom');
  log.frames = {};
  for (const m of members) {
    log.frames[m] = {};
    for (const card of ['default', secondCardOf(m)]) {
      await evalJs(`window.__${m}.mount({ preset: "${card}" })`);
      await evalJs(`window.__${m}.freezeTime()`);
      await evalJs(`window.__${m}.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })`);
      await sleep(1500);
      await screenshot(`${OUT}/frames/contact-${m}-${card}.png`);
      log.frames[m][card] = await evalJs(`window.__${m}.stats()`);
      await evalJs(`window.__${m}.unmount()`);
      await sleep(300);
    }
  }

  log.console = await evalJs('(function(){ console.error = window.__t0139origError; console.warn = window.__t0139origWarn; return window.__t0139logc })()');
  return log;
};
