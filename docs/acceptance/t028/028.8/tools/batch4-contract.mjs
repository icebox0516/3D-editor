// T028.8 Step 3b 批 4：契约对账全表（帧等待版——stats() = 上一完整帧语义）+
// 未知卡回退运行时实证 + 六门架同槽 dc 不增 + 混景精算 + clear 回基线。
// 预期：环境基线 dc 3/tri 14（clear 后取）；单门架 dc 9 = 3 + 3 groups×2 pass /
// tri 182 = 14 + 2×84；六门架 dc 9 逐位不增 / tri 1022 = 14 + 12×84；
// 混景（门架+景墙+廊架+站姿人+香樟）按实测 tri 和精算（樟槽值布局敏感实测反推）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.8/frames';
const EG = 'asset_entrance_gate';
const GW = 'asset_garden_wall';
const PG = 'asset_pergola';
const PS = 'asset_people_standing';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02808bConsole4 = [];
    const push = (level) => (...a) => window.__t02808bConsole4.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b4-on';
  })()`);

  const results = { scenes: [] };
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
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
  const clearAll = async (label) => {
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(900);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    results.scenes.push({ label, dc: st.drawCalls, tri: st.triangles, geo: st.geometries, prog: st.programs, obj: st.objects });
  };

  // 0. 环境基线（clear 后真基线）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: EG, count: 0 })})`).catch(() => {});
  await clearAll('env-baseline');
  const base = results.scenes[0];

  // 1. 单门架 default（基线参数——与批 1 同账双证）
  await scene('single-default', { assetId: EG, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'contract-single-default.png');

  // 2. 未知卡回退（place preset 'no-such-card'——读侧归一 default；同机位帧像素对比）
  await scene('single-unknown-card', { assetId: EG, count: 1, seedBase: 1, jitter: false, preset: 'no-such-card' }, { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'contract-single-unknown-card.png');

  // 3. 六门架同槽（dc 不增——3 groups 合批 × 同槽 1 桶；spacing 12 沿 X 并置 = 园区多入口并置语）
  await scene('six-same-slot', { assetId: EG, count: 6, seedBase: 1, spacing: 12, jitter: false }, { azimuthDeg: 35, elevationDeg: 16, distance: 34 }, 'contract-six.png');

  // 4. 混景（门架 + 景墙〔域内第七成员对账〕+ 廊架 + 站姿人 + 香樟——樟树槽 tri 布局敏感实测反推）
  await scene('mix-gate-wall-pergola-people-tree', { assetIds: [EG, GW, PG, PS, CAMPHOR], count: 5, seedBase: 1, spacing: 10, jitter: true }, { azimuthDeg: 35, elevationDeg: 12, distance: 32 }, 'contract-mix.png');

  // 5. clear 回基线
  await clearAll('after-clear');

  results.envBaseline = { dc: base.dc, tri: base.tri, geo: base.geometries, prog: base.programs };
  results.console = await evalJs(`window.__t02808bConsole4`);
  writeFileSync('docs/acceptance/t028/028.8/tools/batch4-contract.result.json', JSON.stringify(results, null, 2));
  return { scenes: results.scenes.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri} geo=${s.geo} prog=${s.prog} obj=${s.obj}`), consoleCount: (results.console || []).length };
};
