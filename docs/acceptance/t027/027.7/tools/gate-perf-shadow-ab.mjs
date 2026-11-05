// T027.7 族门件⑤-d Shadow A/B：代表性组景（复用件④ treestone 场景 20 对象——香樟×3 +
// 六小物全谱 + 麦冬×2，seed/槽位/机位逐位同源 gate-mixed-capture-raw.json）开关太阳
// castShadow 的 dc/tri/p95 差（setSunShadow 产品驱动面；重编译 warmup 自理）。
// 本批 console 段同时充当件④ 重验轮 dump（同 openScene 模板产品链）。环境：5275 + CDP 9341。
import { writeFileSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT = ROOT + '/docs/acceptance/t027/027.7';
const PORT = 'http://localhost:5275';
const Y0 = 0.03;
const D = Math.PI / 180;

// 件④ treestone 布局逐位转录（gate-mixed-capture-raw.json scenes.treestone.layout）
const LAYOUT = [
  ['t-cam-1', 'asset_tree_camphor', null, -8, -10, 0],
  ['t-cam-2', 'asset_tree_camphor', null, 0, -11, 0],
  ['t-cam-3', 'asset_tree_camphor', null, 8, -10, 0],
  ['t-rk', 'asset_rockery', 1, -4, -4, 0],
  ['t-gr-0', 'asset_garden_rock', 6, 3.5, -3.5, 25],
  ['t-gr-2', 'asset_garden_rock', 1, 5.4, -2.0, -15],
  ['t-fr-0', 'asset_field_rock', 6, -4.6, -0.8, 40],
  ['t-fr-4', 'asset_field_rock', 2, -1.9, 3.9, 0],
  ['t-fr-3', 'asset_field_rock', 4, -4.3, 4.4, 0],
  ['t-ss-0', 'asset_stepping_stone', 6, -3.0, 3, 0],
  ['t-ss-1', 'asset_stepping_stone', 6, -2.35, 3, 0],
  ['t-ss-2', 'asset_stepping_stone', 6, -1.7, 3, 0],
  ['t-ss-3', 'asset_stepping_stone', 6, -1.05, 3, 0],
  ['t-ss-4', 'asset_stepping_stone', 6, -0.4, 3, 0],
  ['t-ts-0', 'asset_tree_stump', 6, 6.2, 2.6, 20],
  ['t-ts-5', 'asset_tree_stump', 10, 7.4, 1.0, -30],
  ['t-dw-0', 'asset_deadwood', 6, 0.6, -0.2, 25],
  ['t-dw-3', 'asset_deadwood', 4, 3.0, 0.9, -10],
  ['t-oph-1', 'asset_herb_ophiopogon', null, -6.5, 1.5, 0],
  ['t-oph-2', 'asset_herb_ophiopogon', null, 2.2, 4.6, 0],
].map(([id, assetId, seed, x, z, ry]) => ({
  id, name: id, type: 'model', parentId: null, layerId: 'layer-t0277s', visible: true, locked: false,
  transform: { position: { x, y: Y0, z }, rotation: { x: 0, y: ry * D, z: 0 }, scale: { x: 1, y: 1, z: 1 } },
  properties: {}, asset: seed === null ? { assetId } : { assetId, seed },
}));

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  const progress = (m) => console.error('[perf-shadow] ' + m);
  await navigate(PORT);
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`localStorage.removeItem('t3d-editor.templates'); 'ls-cleared'`);
  await navigate(PORT);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t0277sConsole = [];
    const push = (l) => (...a) => window.__t0277sConsole.push(l + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);

  // 模板注入 → openScene（件④ 同款产品链）
  await evalJs(`(() => {
    const layer = { id: 'layer-t0277s', name: '模型', visible: true, locked: false, opacity: 1, order: 0, objectIds: [] };
    const scn = { version: '2.0', id: 'scene-t0277-shadow', name: 'T027.7阴影AB',
                  environment: { preset: 'day' }, layers: [layer], objects: ${JSON.stringify(LAYOUT)} };
    localStorage.setItem('t3d-editor.templates', JSON.stringify([{ id: 't0277-shadow', name: 'T027.7阴影AB', scene: scn }]));
    return 'tpl-set';
  })()`);
  await navigate(PORT);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t0277sConsole = window.__t0277sConsole || [];
    const push = (l) => (...a) => window.__t0277sConsole.push(l + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-2';
  })()`);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);
  const menu = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const findBtn = () => [...document.querySelectorAll('.ed-menu__btn')].find((b) => b.textContent.includes('文件'));
    for (let i = 0; i < 10 && !findBtn(); i++) await sleep(500);
    findBtn().click(); await sleep(500);
    const items = () => [...document.querySelectorAll('[role="menuitem"], .ed-menu__item')];
    const sub = items().find((e) => e.textContent.includes('新建场景'));
    sub.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true })); sub.click(); await sleep(500);
    const target = items().find((e) => e.textContent.includes('T027.7阴影AB'));
    if (!target) return { ok: false };
    target.click(); await sleep(2000);
    return { ok: true };
  })()`);
  if (!menu.ok) throw new Error('openScene failed');
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 30, azimuthDeg: 35, elevationDeg: 14 })})`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(1200);

  const leg = async (label) => {
    // 平衡态门：连续两次 stats 读取 dc/tri 一致才采样（首测 A2 发现 transition 双提交
    // 态可滞留数秒——dither 迁移未收口时不承证 A/B）
    let st = null, stable = false, tries = 0;
    for (; tries < 8 && !stable; tries++) {
      const a = await evalJs(`window.__tree3aPerf.stats()`);
      await sleep(900);
      const b = await evalJs(`window.__tree3aPerf.stats()`);
      if (a.drawCalls === b.drawCalls && a.triangles === b.triangles) { st = b; stable = true; }
    }
    if (!stable) throw new Error('no equilibrium for leg ' + label);
    const dist = await evalJs(`window.__tree3aPerf.distribution()`);
    await sleep(600); // 重编译 warmup（sampleFrames 另丢 30 预热帧）
    const fr = await evalJs(`window.__tree3aPerf.sampleFrames(3000)`);
    const post = await evalJs(`window.__tree3aPerf.stats()`);
    progress(`${label}: dc=${st.drawCalls} tri=${st.triangles} p95=${fr.p95.toFixed(2)}ms fps=${fr.fps.toFixed(1)} (eq after ${tries} tries; post-sample dc=${post.drawCalls}/tri=${post.triangles})`);
    return { dc: st.drawCalls, tri: st.triangles, geometries: st.geometries, textures: st.textures, programs: st.programs,
             fps: +fr.fps.toFixed(1), p95: +fr.p95.toFixed(2), p50: +fr.p50.toFixed(2), max: +fr.max.toFixed(2), frames: fr.frames, eqTries: tries,
             postSample: { dc: post.drawCalls, tri: post.triangles },
             dist: { instances: dist.instances, buckets: dist.buckets, transitionInstances: dist.transition?.instances ?? dist.transitionInstances, dualSubmitBuckets: dist.transition?.dualSubmitBuckets } };
  };

  const result = { batch: 'perf-shadow-ab + mixed-reverify-round', scene: 'treestone-20obj', pose: { distance: 30, azimuthDeg: 35, elevationDeg: 14 }, freezeTime: 25 };
  // 首测教训记档：openScene 默认装配太阳 castShadow=ON——A 腿必须先显式关（首轮「A off」
  // 实为 on 态 33dc；on/off 差 = 太阳 shadow pass 全场景加渲一遍 +15dc/+113k tri）。
  await evalJs(`window.__tree3aPerf.setSunShadow(false)`);
  await sleep(1500);
  result.shadowOff = await leg('A off');
  await evalJs(`window.__tree3aPerf.setSunShadow(true)`);
  await sleep(2000);
  result.shadowOn = await leg('B on');
  await evalJs(`window.__tree3aPerf.setSunShadow(false)`);
  await sleep(2000);
  result.shadowOff2 = await leg('A2 off 复测');
  await evalJs(`window.__tree3aPerf.setSunShadow(true)`);
  await sleep(2000);
  result.shadowOn2 = await leg('B2 on 复测（沉降态）');
  await screenshot(`${ROOT}/docs/acceptance/t027/027.7/frames/gate-perf-shadow-on.png`);
  result.delta = {
    dcOnMinusOff: result.shadowOn.dc - result.shadowOff.dc,
    triOnMinusOff: result.shadowOn.tri - result.shadowOff.tri,
    p95OnMinusOff: +(result.shadowOn.p95 - result.shadowOff.p95).toFixed(2),
    p95OnMinusOff2: +(result.shadowOn.p95 - result.shadowOff2.p95).toFixed(2),
  };
  result.deltaSettled = {
    note: '权威 A/B：B2 on − A2 off（差值 = 太阳 shadow pass 全 caster 场景加渲一遍；vsync 钳制下 p95 绝对差不硬判）',
    dc: result.shadowOn2.dc - result.shadowOff2.dc,
    tri: result.shadowOn2.tri - result.shadowOff2.tri,
    p95: +(result.shadowOn2.p95 - result.shadowOff2.p95).toFixed(2),
    p50: +(result.shadowOn2.p50 - result.shadowOff2.p50).toFixed(2),
  };
  // 清理模板 + 解冻
  await evalJs(`(() => {
    localStorage.setItem('t3d-editor.templates', JSON.stringify(JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]').filter((t) => t.id !== 't0277-shadow')));
    window.__tree3aPerf.unfreezeTime();
    return 'cleanup';
  })()`);
  result.consoleRaw = await evalJs('window.__t0277sConsole');
  writeFileSync(OUT + '/gate-perf-shadow-ab.result.json', JSON.stringify(result, null, 2));
  return { off: result.shadowOff, on: result.shadowOn, off2: result.shadowOff2, on2: result.shadowOn2,
           delta: result.delta, deltaSettled: result.deltaSettled,
           console: { error: result.consoleRaw.filter((l) => l.startsWith('error:')).length, warn: result.consoleRaw.filter((l) => l.startsWith('warn:')).length } };
};
