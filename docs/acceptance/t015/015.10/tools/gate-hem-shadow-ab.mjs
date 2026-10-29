// T015.10 族门 D4 Shadow 观感帧对（hem「暗叶形阴影微浮偏移」@2m 观感候选——015.2 首提归族门）：
// 3 株 hem 群植（density 同构 spacing 1.2）@2m 近帧，sun shadow on/off 双帧对照判读。
// fps 面归件⑤（gate-perf.mjs shadowAB 已过）；本工具仅观感帧对。
// 环境要求：dev server localhost:5173 + CDP 9333。
import { writeFileSync } from 'node:fs';

const OUT = 'docs/acceptance/t015/015.10';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await evalJs(`
    (function () {
      window.__t01510d4log = [];
      const push = (kind) => (...args) => window.__t01510d4log.push(kind + ':' + args.map(String).join(' '));
      window.__t01510d4Err = console.error; window.__t01510d4Warn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__hemerocallis`)) !== 'object'; i++) await sleep(500);
  const canary = await evalJs('(function(){ return { window: [window.innerWidth, window.innerHeight], dpr: window.devicePixelRatio }; })()');

  await evalJs('window.__tree3aPerf.freezeTime(3.5)');
  await evalJs(`window.__tree3aPerf.place({ count: 3, assetId: 'asset_herb_hemerocallis', spacing: 1.2 })`);
  await sleep(900);
  await evalJs(`window.__hemerocallis.view({ distance: 2, azimuthDeg: 35, elevationDeg: 12 })`);
  await sleep(900);

  await evalJs('window.__tree3aPerf.setSunShadow(true)');
  await sleep(1200);
  await screenshot(`${OUT}/hem-shadow-on.png`);
  await evalJs('window.__tree3aPerf.setSunShadow(false)');
  await sleep(1200);
  await screenshot(`${OUT}/hem-shadow-off.png`);

  const stats = await evalJs('window.__tree3aPerf.stats()');
  await evalJs('window.__tree3aPerf.clear()');
  const noise = await evalJs('(function(){ console.error = window.__t01510d4Err; console.warn = window.__t01510d4Warn; return window.__t01510d4log })()');
  writeFileSync(`${OUT}/hem-shadow-ab-log.json`, JSON.stringify({ canary, pose: { distance: 2, azimuthDeg: 35, elevationDeg: 12, spacing: 1.2, count: 3 }, stats, consoleNoise: noise }, null, 1));
  writeFileSync(`${OUT}/console-error.d4.txt`, noise.filter((l) => l.startsWith('error:')).join('\n') + (noise.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(`${OUT}/console-warn.d4.txt`, noise.filter((l) => l.startsWith('warn:')).join('\n') + (noise.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  return { canary, frames: ['hem-shadow-on.png', 'hem-shadow-off.png'], consoleNoise: noise.length };
};
