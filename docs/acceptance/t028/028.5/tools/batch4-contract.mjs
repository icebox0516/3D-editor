// T028.5 Step 3b 批 4：契约对账全表（帧等待版——stats() = 上一完整帧语义，028.2–028.4
// 教训）+ 未知卡回退运行时实证（place preset:'no-such-card' → tri/dc 与 default
// 逐位同 + 同机位帧像素逐位比对——木变栓不变/未知卡宽容回退防御面运行时证据）
// + 六廊同槽 dc 不增 + 混景精算 + clear 回基线。
// 预期：环境基线 dc 3/tri 14（clear 后取——place({count:0}) 被 bootstrap.ts:770
// 钳 1，028.4 O-9 教训）；单廊 dc 7 = 3 + 2 groups×2 / tri 2902 = 14 + 2×1444；
// 六廊 dc 7 逐位不增 / tri 17342 = 14 + 12×1444；混景按实测资产 tri 和精算。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.5/frames';
const PC = 'asset_pergola_corridor';
const PG = 'asset_pergola';
const PS = 'asset_people_standing';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02805bConsole4 = [];
    const push = (level) => (...a) => window.__t02805bConsole4.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-b4-on';
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  const results = { scenes: [] };
  // place → view → freeze → Home → 等帧 → stats（帧等待：截图驱动渲染后再读）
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
    return st;
  };
  const clearAll = async (label) => {
    await evalJs(`window.__tree3aPerf.clear()`);
    await sleep(900);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    results.scenes.push({ label, dc: st.drawCalls, tri: st.triangles, geo: st.geometries, prog: st.programs, obj: st.objects });
  };

  // 0. 环境基线（clear 后真基线——place({count:0}) 钳 1 教训不重蹈）
  await evalJs(`window.__tree3aPerf.place(${JSON.stringify({ assetId: PC, count: 0 })})`).catch(() => {});
  await clearAll('env-baseline');
  const base = results.scenes[0];

  // 1. 单廊 default（基线参数——与批 1 同账）
  await scene('single-default', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'contract-single-default.png');

  // 2. 未知卡回退（place preset 'no-such-card'——读侧归一 default；同机位帧对比）
  await scene('single-unknown-card', { assetId: PC, count: 1, seedBase: 1, jitter: false, preset: 'no-such-card' }, { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'contract-single-unknown-card.png');

  // 3. 六廊同槽（dc 不增——2 groups 合批 × 同槽 1 桶）
  await scene('six-same-slot', { assetId: PC, count: 6, seedBase: 1, spacing: 21, jitter: false }, { azimuthDeg: 35, elevationDeg: 16, distance: 42 }, 'contract-six.png');

  // 4. 混景（连廊 + 廊架〔同语言最强同构对账〕+ 站姿人 + 香樟——樟树槽 tri 随布局敏感，按实测反推记档）
  await scene('mix-corridor-pergola-people-tree', { assetIds: [PC, PG, PS, CAMPHOR], count: 4, seedBase: 1, spacing: 10, jitter: true }, { azimuthDeg: 35, elevationDeg: 12, distance: 30 }, 'contract-mix.png');

  // 5. clear 回基线
  await clearAll('after-clear');

  results.envBaseline = { dc: base.dc, tri: base.tri, geo: base.geometries, prog: base.programs };
  results.console = await evalJs(`window.__t02805bConsole4`);
  writeFileSync('docs/acceptance/t028/028.5/tools/batch4-contract.result.json', JSON.stringify(results, null, 2));
  return { scenes: results.scenes.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri} geo=${s.geo} prog=${s.prog} obj=${s.obj}`), consoleCount: (results.console || []).length };
};
