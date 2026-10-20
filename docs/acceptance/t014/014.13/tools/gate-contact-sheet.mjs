// T014.13 灌木族族门 ③ 基线帧同源拼图取证（spine §5 / D46 七件套之三）：
// **T013.9 gate-contact-sheet.mjs 结构逐字派生**——差异三处：
// ① 成员 8→12（灌木族全成员族谱序 euonymus→nerium）；
// ② 机位 M25 统一 → **各成员自己的主距离档**（灌木族 M8/M14/M25 三档并存——
//    viburnum M25 / hibiscus·camellia·cercis·syringa·nerium M14 / 其余 M8 类），
//    主距离 = 各 Stage 源码 VIEW_DISTANCE 常量实测（见 DISTANCES 表注——源码为准）；
// ③ 第二卡位：euonymus→clipped（绿篱修剪球）/ pittosporum→blossom / viburnum→blossom
//    / nandina→autumn（观叶身份键控）/ 其余 8 员→foliage（观花成员无花对照卡——
//    承接 epic 观花花卡链横向 D1 卡位语义）。
// 同源基线协议不变：day 预设固定灯光（启动缺省）+ freezeTime 冻结风相位 +
// az35/el8 统一 + 逐成员 mount→freezeTime→view(主距离)→screenshot→unmount 循环。
// 金丝雀：主视口 canvas 客户区 ≈ 1920×1080 才可信（错绑小地图即弃用）。
// 环境要求：dev server localhost:5173 + CDP 9333；stdout 重定向 = contact-frames-log.json。
const OUT = 'docs/acceptance/t014/014.13';

// 主距离实测表（源码常量 VIEW_DISTANCE——各成员 {sp}Stage.ts 行号记档）：
//   euonymus 8 (L246) / pittosporum 8 (L277) / viburnum 25 (L284) / nandina 8 (L283) /
//   hibiscus 14 (L289) / rosa 8 (L287) / rhododendron 8 (L295) / camellia 14 (L304) /
//   cercis 17 (L323) / gardenia 7 (L326) / syringa 14.5 (L323) / nerium 14.5 (L329)
const DISTANCES = {
  euonymus: 8, pittosporum: 8, viburnum: 25, nandina: 8,
  hibiscus: 14, rosa: 8, rhododendron: 8, camellia: 14,
  cercis: 17, gardenia: 7, syringa: 14.5, nerium: 14.5,
};
const members = Object.keys(DISTANCES);

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t01413logc = [];
      const push = (kind) => (...args) => window.__t01413logc.push(kind + ':' + args.map(String).join(' '));
      window.__t01413origError = console.error; window.__t01413origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = {};

  // ── 金丝雀：12 句柄就位 + 主视口 canvas 客户区尺寸 ──
  for (const m of members) {
    for (let i = 0; i < 40 && (await evalJs(`typeof window.__${m}`)) !== 'object'; i++) await sleep(500);
  }
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { handlesReady: ${JSON.stringify(members)}.every((m) => typeof window['__' + m] === 'object'), canvasCount: canvases.length, main };
  })()`);

  // ── 逐成员双卡循环（mount→freeze→view 主距离档→shot→unmount）──
  // 第二卡位：euonymus clipped / pittosporum·viburnum blossom / nandina autumn / 其余 foliage
  const secondCardOf = (m) =>
    m === 'euonymus' ? 'clipped' : (m === 'pittosporum' || m === 'viburnum') ? 'blossom' : m === 'nandina' ? 'autumn' : 'foliage';
  log.frames = {};
  for (const m of members) {
    log.frames[m] = { distance: DISTANCES[m] };
    for (const card of ['default', secondCardOf(m)]) {
      await evalJs(`window.__${m}.mount({ preset: "${card}" })`);
      await evalJs(`window.__${m}.freezeTime()`);
      await evalJs(`window.__${m}.view({ distance: ${DISTANCES[m]}, azimuthDeg: 35, elevationDeg: 8 })`);
      await sleep(1500);
      await screenshot(`${OUT}/frames/contact-${m}-${card}.png`);
      log.frames[m][card] = await evalJs(`window.__${m}.stats()`);
      await evalJs(`window.__${m}.unmount()`);
      await sleep(300);
    }
  }

  log.console = await evalJs('(function(){ console.error = window.__t01413origError; console.warn = window.__t01413origWarn; return window.__t01413logc })()');
  return log;
};
