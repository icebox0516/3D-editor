// T015.10 地被/草本族族门 ③ 基线帧同源拼图取证（spine §5 / D46 七件套之三）：
// **T014.13 gate-contact-sheet.mjs 结构逐字派生**——差异三处：
// ① 成员 12 灌木 → 9 草本（族谱序 iris→cosmos——015.1–015.9 全成员）；
// ② 机位 = **各成员自己的主距离档**（草本族 M3/M7/M8 三档并存——iris/oph/hosta/
//    zeph/hyl/coreopsis M3 / hemerocallis M7 / miscanthus/cosmos M8；
//    主距离 + 视心高 = 各 Stage 源码 VIEW_DISTANCE / VIEW_TARGET_Y 常量实测，行号记档）：
//      iris 3 (L302) / hemerocallis 7 (L320) / ophiopogon 3 (L323) / hosta 3 (L359) /
//      zephyranthes 3 (L368) / hylotelephium 3 (L382) / miscanthus 8 (L401) /
//      coreopsis 3 (L416) / cosmos 8 (L416)
// ③ 第二卡位：9 员全 foliage（草本族全成员恰 [default, foliage] 双卡——015 族
//    卡序恒定，无 014.13 clipped/blossom/autumn 特例卡位）。
// 同源基线协议不变：day 预设固定灯光（启动缺省）+ freezeTime 冻结风相位 +
// az35/el8 统一 + 逐成员 mount→freezeTime→view(主距离)→screenshot→unmount 循环。
// 金丝雀：主视口 canvas 客户区 ≈ 1920×1080 才可信（错绑小地图即弃用）。
// 环境要求：dev server localhost:5173 + CDP 9333；stdout 重定向 = contact-frames-log.json。
const OUT = 'docs/procedural-assets/probes/herb/out';

// 主距离 + 视心高实测表（源码常量 VIEW_DISTANCE / VIEW_TARGET_Y——各成员 {sp}Stage.ts）：
const MEMBERS = {
  iris: { d: 3, ty: 0.2 },
  hemerocallis: { d: 7, ty: 0.6 },
  ophiopogon: { d: 3, ty: 0.15 },
  hosta: { d: 3, ty: 0.3 },
  zephyranthes: { d: 3, ty: 0.1 },
  hylotelephium: { d: 3, ty: 0.2 },
  miscanthus: { d: 8, ty: 0.8 },
  coreopsis: { d: 3, ty: 0.25 },
  cosmos: { d: 8, ty: 0.45 },
};
const members = Object.keys(MEMBERS);

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t01510logc = [];
      const push = (kind) => (...args) => window.__t01510logc.push(kind + ':' + args.map(String).join(' '));
      window.__t01510origError = console.error; window.__t01510origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};

  // ── 金丝雀：9 句柄就位 + 主视口 canvas 客户区尺寸 ──
  for (const m of members) {
    for (let i = 0; i < 40 && (await evalJs(`typeof window.__${m}`)) !== 'object'; i++) await sleep(500);
  }
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { handlesReady: ${JSON.stringify(members)}.every((m) => typeof window['__' + m] === 'object'), canvasCount: canvases.length, main };
  })()`);

  // ── 逐成员双卡循环（mount→freeze→view 主距离档→shot→unmount）──
  // 双卡恒 [default, foliage]（015 族全成员卡序——default 身份卡 ∥ foliage 纯叶对照）
  log.frames = {};
  for (const m of members) {
    log.frames[m] = { distance: MEMBERS[m].d, targetY: MEMBERS[m].ty };
    for (const card of ['default', 'foliage']) {
      await evalJs(`window.__${m}.mount({ preset: "${card}" })`);
      await evalJs(`window.__${m}.freezeTime()`);
      await evalJs(`window.__${m}.view({ distance: ${MEMBERS[m].d}, azimuthDeg: 35, elevationDeg: 8 })`);
      await sleep(1500);
      await screenshot(`${OUT}/frames/contact-${m}-${card}.png`);
      log.frames[m][card] = await evalJs(`window.__${m}.stats()`);
      await evalJs(`window.__${m}.unmount()`);
      await sleep(300);
    }
  }

  log.console = await evalJs('(function(){ console.error = window.__t01510origError; console.warn = window.__t01510origWarn; return window.__t01510logc })()');
  return log;
};
