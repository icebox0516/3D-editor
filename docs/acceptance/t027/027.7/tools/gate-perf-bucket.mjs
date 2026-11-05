// T027.7 族门件⑤-b 合桶族级复证：同槽 N 实例合 1 桶 dc 不增——三资产同会话横照
// （field_rock + stepping_stone + rockery 各一组，N=8 同槽 slot0）。
// 面一（产品放置路径 place() N 扩展性）：每资产 count 6 vs 60 自然槽铺开——桶数不随 N 增；
// 面二（同槽并桶 openScene 模板路径）：场景 S1 = 三资产各 1 件（slot0）vs S2 = 各 8 件
// （全 slot0）——dc 逐位相等承证「同槽 N 实例合 1 桶」。环境：5275 + CDP 9341。
import { writeFileSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT = ROOT + '/docs/acceptance/t027/027.7';
const PORT = 'http://localhost:5275';
const SLOT0_SEED = 6; // shapeSlotOf(6,6)=0（件④ capture-raw seedFirst 同源）
const Y0 = 0.03;

const GROUPS = [
  { id: 'fr', assetId: 'asset_field_rock', spacing: 1.6, cx: -6, cz: 0 },
  { id: 'ss', assetId: 'asset_stepping_stone', spacing: 2.0, cx: 2, cz: 0 },
  { id: 'rk', assetId: 'asset_rockery', spacing: 6.0, cx: 16, cz: 0 },
];
// 面二专用紧凑布局（同槽 dc 探针——非视觉验收，同槽几何相同允许近距网格；d18 下
// FR slot0（r≈0.25）m≈34 / SS slot0 m≈13 / RK slot0 m≈4 全部 < 60 提交）
const GROUPS2 = [
  { id: 'fr', assetId: 'asset_field_rock', spacing: 0.6, cx: -4.5, cz: 0 },
  { id: 'ss', assetId: 'asset_stepping_stone', spacing: 1.2, cx: 0, cz: 0 },
  { id: 'rk', assetId: 'asset_rockery', spacing: 3.0, cx: 5.5, cz: 0 },
];
const SKIP_PLACE = process.env.T0277_SKIP_PLACE === '1';

const mkObj = (id, assetId, x, z) => ({
  id, name: id, type: 'model', parentId: null, layerId: 'layer-t0277b', visible: true, locked: false,
  transform: { position: { x, y: Y0, z }, rotation: { x: 0, y: 0, z: 0 }, scale: { x: 1, y: 1, z: 1 } },
  properties: {}, asset: { assetId, seed: SLOT0_SEED },
});

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  const progress = (m) => console.error('[perf-bucket] ' + m);
  await navigate(PORT);
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t0277bConsole = [];
    const push = (l) => (...a) => window.__t0277bConsole.push(l + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);

  const result = { batch: SKIP_PLACE ? 'perf-bucket-sameslot-rerun' : 'perf-bucket', port: PORT };

  // ── 面一：place() 路径 N 扩展性（count 6 vs 60，自然槽铺开）────────────────────
  const empty = await evalJs(`window.__tree3aPerf.stats()`);
  result.empty = { dc: empty.drawCalls, tri: empty.triangles };
  result.placePath = [];
  if (!SKIP_PLACE) {
  for (const g of GROUPS) {
    for (const count of [6, 60]) {
      await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: g.assetId, count, seedBase: 1, spacing: g.spacing, jitter: true })})`);
      await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ azimuthDeg: 35, elevationDeg: 16 })})`);
      await sleep(1100);
      const st = await evalJs(`window.__tree3aPerf.stats()`);
      const d = await evalJs(`window.__tree3aPerf.distribution()`);
      result.placePath.push({ assetId: g.assetId, count, dc: st.drawCalls, tri: st.triangles,
        bucketsHigh: d.buckets.high ?? 0, instances: d.instances });
      progress(`place ${g.assetId} x${count}: dc=${st.drawCalls} bucketHigh=${d.buckets.high}`);
    }
  }
  }
  await evalJs(`window.__tree3aPerf.clear()`);

  // ── 面二：同槽并桶（openScene 模板注入——件④ 同款产品链）──────────────────────
  // S1 = 三资产各 1 件 slot0；S2 = 各 8 件全 slot0（组内网格 spacing 同资产展幅）
  const layout = (perGroup) => GROUPS2.flatMap((g) =>
    Array.from({ length: perGroup }, (_, i) => {
      const cols = perGroup === 1 ? 1 : Math.ceil(Math.sqrt(perGroup));
      const x = g.cx + ((i % cols) - (cols - 1) / 2) * g.spacing;
      const z = g.cz + (Math.floor(i / cols) - (Math.ceil(perGroup / cols) - 1) / 2) * g.spacing;
      return mkObj(`${g.id}-${i}`, g.assetId, x, z);
    }));

  const openScene = async (tplId, tplName, objects) => {
    await evalJs(`(() => {
      const layer = { id: 'layer-t0277b', name: '模型', visible: true, locked: false, opacity: 1, order: 0, objectIds: [] };
      const scn = { version: '2.0', id: 'scene-${tplId}', name: ${JSON.stringify(tplName)},
                    environment: { preset: 'day' }, layers: [layer], objects: ${JSON.stringify(objects)} };
      const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
      localStorage.setItem('t3d-editor.templates', JSON.stringify([...prev.filter((t) => t.id !== '${tplId}'), { id: '${tplId}', name: ${JSON.stringify(tplName)}, scene: scn }]));
      return 'tpl-set';
    })()`);
    await navigate(PORT);
    await sleep(3500);
    await evalJs(`(() => {
      window.__t0277bConsole = window.__t0277bConsole || [];
      const push = (l) => (...a) => window.__t0277bConsole.push(l + ':' + a.map(String).join(' '));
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
      const target = items().find((e) => e.textContent.includes(${JSON.stringify(tplName)}));
      if (!target) return { ok: false };
      target.click(); await sleep(1800);
      return { ok: true };
    })()`);
    if (!menu.ok) throw new Error('openScene failed for ' + tplId);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 14, azimuthDeg: 35, elevationDeg: 16 })})`);
    await sleep(1400);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    const d = await evalJs(`window.__tree3aPerf.distribution()`);
    // 模板清理
    await evalJs(`(() => {
      const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
      localStorage.setItem('t3d-editor.templates', JSON.stringify(prev.filter((t) => t.id !== '${tplId}')));
      return 'tpl-removed';
    })()`);
    return { objects: objects.length, dc: st.drawCalls, tri: st.triangles, geometries: st.geometries,
             bucketsHigh: d.buckets.high ?? 0, instances: d.instances };
  };

  result.sameSlot = {
    s1_oneEach: await openScene('t0277b-s1', 'T027.7桶证S1', layout(1)),
    s2_eightEach: await openScene('t0277b-s2', 'T027.7桶证S2', layout(8)),
  };
  progress(`S1 dc=${result.sameSlot.s1_oneEach.dc} tri=${result.sameSlot.s1_oneEach.tri} | S2 dc=${result.sameSlot.s2_eightEach.dc} tri=${result.sameSlot.s2_eightEach.tri}`);

  result.consoleRaw = await evalJs('window.__t0277bConsole');
  const outFile = SKIP_PLACE ? '/gate-perf-bucket-sameslot.result.json' : '/gate-perf-bucket.result.json';
  writeFileSync(OUT + outFile, JSON.stringify(result, null, 2));
  return { placePath: result.placePath.map((r) => `${r.assetId} x${r.count}: dc${r.dc} bk${r.bucketsHigh}`),
           s1: result.sameSlot.s1_oneEach, s2: result.sameSlot.s2_eightEach,
           console: { error: result.consoleRaw.filter((l) => l.startsWith('error:')).length, warn: result.consoleRaw.filter((l) => l.startsWith('warn:')).length } };
};
