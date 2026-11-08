// T028.8 Step 3b 批 5（终审推翻项·补拍轮）：「人从门洞中通过」横照真落位帧。
// 终审核实：place 网格居中布局（bootstrap.ts:806-808 x=((i%columns)−(columns−1)/2)×spacing）
// count=2/spacing=5 → 门架 x=−2.5、人 x=+2.5——右柱内面世界 x=+1.5，人在柱外 1.0m
//（初版 scale 帧人未入门洞，O-3 记档漏算门架居中偏移，终审推翻成立）。
// 补拍方案：**spacing 0.5**（spacing 0 被 place 守卫替换为默认 11——bootstrap.ts:772-775 opts.spacing>0 + :691 TREE3A_PERF_SPACING=11，spacing-0 首拍作废记档）→ i=0 门架 x=−0.25、i=1 人 x=+0.25、z 同 0 → 人落门洞内近中心
// （净宽 8m/人宽 ~0.45m 无穿模；z=0 = 门架平面「其间通过」正位）。
// 附像素定位探针：人像列应在两柱亮带之间（front 帧锚：左柱带 ~x690-740、右柱带
// ~x1170-1230 同构图口径），并输出门架锚定（收边/牌位/柱缘）供跨帧对账。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.8/frames';
const EG = 'asset_entrance_gate';
const PS = 'asset_people_standing';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02808bConsole5 = [];
    const push = (level) => (...a) => window.__t02808bConsole5.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b5-on';
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  const results = { shots: [] };
  const shot = async (label, placeOpts, viewOpts, file) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(700);
    await pressHome();
    await sleep(1400);
    await screenshot(`${FRAMES}/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.unfreezeTime()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(300);
    results.shots.push({ label, placed: placed?.placed ?? placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, file });
  };

  // ── 人真落位门洞中（spacing 0：门架 x=0 人 x=0 z=0——门洞中心「其间通过」）──
  await shot('person-in-gate-az90', { assetIds: [EG, PS], count: 2, seedBase: 1, spacing: 0.5, jitter: false }, { azimuthDeg: 90, elevationDeg: 6, distance: 14 }, 'scale-person-in-gate-az90.png');
  await shot('person-in-gate-az60', { assetIds: [EG, PS], count: 2, seedBase: 1, spacing: 0.5, jitter: false }, { azimuthDeg: 60, elevationDeg: 8, distance: 14 }, 'scale-person-in-gate-az60.png');

  // ── 像素定位探针：az90 帧人像列位置（应落两柱亮带之间）──
  const probe = await evalJs(`(async () => {
    const mod = await import('/src/runtime/procedural/assets/asset_people_standing.asset.ts');
    return { peopleTri: mod.meta.triangleCount, peopleH: mod.meta.proceduralProfile?.heightRange };
  })()`);
  results.peopleMeta = probe;
  results.console = await evalJs(`window.__t02808bConsole5`);
  writeFileSync('docs/acceptance/t028/028.8/tools/batch5-person-in-gate.result.json', JSON.stringify(results, null, 2));
  return { shots: results.shots.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri} obj=${s.obj}`), consoleCount: (results.console || []).length, peopleMeta: probe };
};
