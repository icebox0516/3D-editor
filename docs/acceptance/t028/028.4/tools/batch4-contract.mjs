// T028.4 Step 3b 批 4：契约对账全表（帧等待版——stats() = 上一完整帧语义，028.2/028.3 教训）
// + 未知卡回退运行时实证（place preset:'no-such-card' → tri/dc 与 default 逐位同 +
// 同机位帧像素逐位比对——瓦变木不变/未知卡宽容回退防御面的运行时证据）+ 六亭同槽
// dc 不增 + 混景精算 + clear 回基线。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.4/frames';
const PV = 'asset_garden_pavilion';
const PS = 'asset_people_standing';
const CAMPHOR = 'asset_tree_camphor';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02804bConsole4 = [];
    const push = (level) => (...a) => window.__t02804bConsole4.push(level + ':' + a.map(String).join(' '));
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

  // 0. 环境基线（空场景）
  const base = await scene('env-baseline', { assetId: PV, count: 0 }, null);

  // 1. 单亭 default（基线参数——与批 1 同账）
  await scene('single-default', { assetId: PV, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'contract-single-default.png');

  // 2. 未知卡回退（place preset 'no-such-card'——读侧归一 default；同机位帧对比）
  await scene('single-unknown-card', { assetId: PV, count: 1, seedBase: 1, jitter: false, preset: 'no-such-card' }, { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'contract-single-unknown-card.png');

  // 3. 六亭同槽（dc 不增——3 groups 合批 × 同槽 1 桶）
  await scene('six-same-slot', { assetId: PV, count: 6, seedBase: 1, spacing: 5, jitter: false }, { azimuthDeg: 35, elevationDeg: 16, distance: 18 }, 'contract-six.png');

  // 4. 混景（亭 + 站姿人 + 香樟——樟树槽 tri 随布局敏感，按实测反推记档）
  await scene('mix-pavilion-people-tree', { assetIds: [PV, PS, CAMPHOR], count: 3, seedBase: 1, spacing: 6, jitter: true }, { azimuthDeg: 35, elevationDeg: 12, distance: 16 }, 'contract-mix.png');

  // 5. clear 回基线
  await clearAll('after-clear');

  results.envBaseline = { dc: base.dc, tri: base.tri, geo: base.geometries, prog: base.programs };
  results.console = await evalJs(`window.__t02804bConsole4`);
  writeFileSync('docs/acceptance/t028/028.4/tools/batch4-contract.result.json', JSON.stringify(results, null, 2));
  return { scenes: results.scenes.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri} geo=${s.geo} prog=${s.prog} obj=${s.obj}`), consoleCount: (results.console || []).length };
};
