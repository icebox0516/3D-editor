// T028.7 Step 3b 批 4：契约对账全表（帧等待版——stats() = 上一完整帧语义）+
// 未知卡回退运行时实证 + 六墙同槽 dc 不增 + 混景精算 + clear 回基线。
// 预期：环境基线 dc 3/tri 14（clear 后取）；单墙 dc 7 = 3 + 2 groups×2 pass /
// tri 342 = 14 + 2×164；六墙 dc 7 逐位不增 / tri 1982 = 14 + 12×164；
// 混景（墙+廊架+站姿人+香樟）按实测 tri 和精算（樟槽值布局敏感实测反推）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.7/frames';
const GW = 'asset_garden_wall';
const PG = 'asset_pergola';
const PS = 'asset_people_standing';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02807bConsole4 = [];
    const push = (level) => (...a) => window.__t02807bConsole4.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b4-on';
  })()`);

  const results = { scenes: [] };
  const scene = async (label, placeOpts, viewOpts, file = null) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    if (viewOpts) {
      await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
      await evalJs(`window.__tree3aPerf.freezeTime(25)`);
      await sleep(700);
      await pressHome();
      await sleep(1400);
    } else {
      await sleep(1500);
    }
    if (file) { await screenshot(`${FRAMES}/${file}`); await sleep(300); }
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    results.scenes.push({ label, placed: placed?.placed ?? placed, dc: st.drawCalls, tri: st.triangles, geo: st.geometries, prog: st.programs, obj: st.objects, file });
  };
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const clearAll = async (label) => {
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(900);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    results.scenes.push({ label, dc: st.drawCalls, tri: st.triangles, geo: st.geometries, prog: st.programs, obj: st.objects });
  };

  // 0. 环境基线（clear 后真基线）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: GW, count: 0 })})`).catch(() => {});
  await clearAll('env-baseline');
  const base = results.scenes[0];

  // 1. 单墙 default（基线参数——与批 1 同账双证）
  await scene('single-default', { assetId: GW, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 7 }, 'contract-single-default.png');

  // 2. 未知卡回退（place preset 'no-such-card'——读侧归一 default；同机位帧像素对比）
  await scene('single-unknown-card', { assetId: GW, count: 1, seedBase: 1, jitter: false, preset: 'no-such-card' }, { azimuthDeg: 35, elevationDeg: 10, distance: 7 }, 'contract-single-unknown-card.png');

  // 3. 六墙同槽（dc 不增——2 groups 合批 × 同槽 1 桶；spacing 7 沿 X 并置 = 连续式排列语）
  await scene('six-same-slot', { assetId: GW, count: 6, seedBase: 1, spacing: 7, jitter: false }, { azimuthDeg: 35, elevationDeg: 16, distance: 30 }, 'contract-six.png');

  // 4. 混景（墙 + 廊架〔域内首例对账〕+ 站姿人 + 香樟——樟树槽 tri 布局敏感实测反推）
  await scene('mix-wall-pergola-people-tree', { assetIds: [GW, PG, PS, CAMPHOR], count: 4, seedBase: 1, spacing: 10, jitter: true }, { azimuthDeg: 35, elevationDeg: 12, distance: 30 }, 'contract-mix.png');

  // 5. clear 回基线
  await clearAll('after-clear');

  results.envBaseline = { dc: base.dc, tri: base.tri, geo: base.geometries, prog: base.programs };
  results.console = await evalJs(`window.__t02807bConsole4`);
  writeFileSync('docs/acceptance/t028/028.7/tools/batch4-contract.result.json', JSON.stringify(results, null, 2));
  return { scenes: results.scenes.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri} geo=${s.geo} prog=${s.prog} obj=${s.obj}`), consoleCount: (results.console || []).length };
};
