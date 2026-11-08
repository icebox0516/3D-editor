// T028.9 族门 件③：基线帧同源拼图（8 入口 Contact Sheet 双问）+ 统一基线帧/复拍
// + A1 跨会话通道（门架 az35/el10/d14 与 028.8 baseline 同参数）
// + family-specific① 建筑材质面横向（木/金属/石·陶 近帧）+ 增量位③ 色卡分层谱横照
// （7 双卡资产 default/alt 并置帧；亭单卡记档不拍）。
// 协议沿 028.1–028.8：place → view(az/el) → freezeTime(25) → Home → 截图。
import { writeFileSync } from 'node:fs';

const F = 'docs/acceptance/t028/028.9/frames';
const EIGHT = ['asset_pergola', 'asset_guard_booth', 'asset_power_cabinet', 'asset_garden_pavilion',
  'asset_pergola_corridor', 'asset_garden_bridge', 'asset_garden_wall', 'asset_entrance_gate'];

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  const consoleLog = await evalJs(`(() => {
    window.__t02809Console = [];
    const push = (level) => (...a) => window.__t02809Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const results = { scenes: [] };
  const shot = async (label, placeOpts, viewOpts, file) => {
    const placed = await evalJs(`window.__tree3aPerf.place(${JSON.stringify(placeOpts)})`);
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(viewOpts)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(600);
    await pressHome();
    await sleep(1300);
    await screenshot(`${F}/${file}`);
    await sleep(250);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    results.scenes.push({ label, ok: placed !== false, dc: st.drawCalls, tri: st.triangles, obj: st.objects, file });
  };

  // ── Contact Sheet（8 入口 3×3 网格 round-robin，一次各一件）+ 域界并置帧 ──
  await shot('eight-mid', { assetIds: EIGHT, count: 8, seedBase: 1, spacing: 16, jitter: false },
    { azimuthDeg: 35, elevationDeg: 16, distance: 62 }, 'contact-eight-mid.png');
  await shot('eight-az110', { assetIds: EIGHT, count: 8, seedBase: 1, spacing: 16, jitter: false },
    { azimuthDeg: 110, elevationDeg: 10, distance: 62 }, 'contact-eight-az110.png');
  await shot('eight-far', { assetIds: EIGHT, count: 8, seedBase: 1, spacing: 16, jitter: false },
    { azimuthDeg: 35, elevationDeg: 16, distance: 95 }, 'contact-eight-far.png');

  // ── 统一基线帧（族级多资产基线 = 八件同场 az35/el16/d62）+ 复拍 ──
  await shot('family-baseline', { assetIds: EIGHT, count: 8, seedBase: 1, spacing: 16, jitter: false },
    { azimuthDeg: 35, elevationDeg: 16, distance: 62 }, 'baseline-family.png');
  await shot('family-baseline-retake', { assetIds: EIGHT, count: 8, seedBase: 1, spacing: 16, jitter: false },
    { azimuthDeg: 35, elevationDeg: 16, distance: 62 }, 'baseline-family-retake.png');

  // ── A1 跨会话通道：门架单件，与 028.8 baseline.png 同参数（az35/el10/d14 + freezeTime25）──
  await shot('gate-session', { assetId: 'asset_entrance_gate', count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 35, elevationDeg: 10, distance: 14 }, 'baseline-gate-session.png');

  // ── family-specific① 建筑材质面横向（三系近帧；az/el/d 按资产尺度）──
  await shot('mat-wood-pergola', { assetId: 'asset_pergola', count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 35, elevationDeg: 8, distance: 9 }, 'mat-wood-pergola.png');
  await shot('mat-ceramic-pavilion', { assetId: 'asset_garden_pavilion', count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 35, elevationDeg: 14, distance: 11 }, 'mat-ceramic-pavilion.png');
  await shot('mat-stone-bridge', { assetId: 'asset_garden_bridge', count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 90, elevationDeg: 8, distance: 13 }, 'mat-stone-bridge.png');
  await shot('mat-stone-wall', { assetId: 'asset_garden_wall', count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 90, elevationDeg: 6, distance: 8 }, 'mat-stone-wall.png');
  await shot('mat-metal-gate', { assetId: 'asset_entrance_gate', count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 35, elevationDeg: 8, distance: 11 }, 'mat-metal-gate.png');
  await shot('mat-metal-booth', { assetId: 'asset_guard_booth', count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 35, elevationDeg: 8, distance: 7 }, 'mat-metal-booth.png');
  await shot('mat-metal-cabinet', { assetId: 'asset_power_cabinet', count: 1, seedBase: 1, jitter: false },
    { azimuthDeg: 35, elevationDeg: 8, distance: 5 }, 'mat-metal-cabinet.png');

  // ── 增量位③ 色卡分层谱横照（7 双卡资产 default|alt 并置；presets 轮转）──
  await shot('cards-pergola', { assetId: 'asset_pergola', count: 2, seedBase: 1, spacing: 12, jitter: false, presets: ['default', 'carbonized'] },
    { azimuthDeg: 35, elevationDeg: 10, distance: 15 }, 'cards-pergola.png');
  await shot('cards-booth', { assetId: 'asset_guard_booth', count: 2, seedBase: 1, spacing: 7, jitter: false, presets: ['default', 'police'] },
    { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'cards-booth.png');
  await shot('cards-cabinet', { assetId: 'asset_power_cabinet', count: 2, seedBase: 1, spacing: 4, jitter: false, presets: ['default', 'teal-green'] },
    { azimuthDeg: 35, elevationDeg: 10, distance: 6 }, 'cards-cabinet.png');
  await shot('cards-corridor', { assetId: 'asset_pergola_corridor', count: 2, seedBase: 1, spacing: 22, jitter: false, presets: ['default', 'carbonized'] },
    { azimuthDeg: 35, elevationDeg: 12, distance: 26 }, 'cards-corridor.png');
  await shot('cards-bridge', { assetId: 'asset_garden_bridge', count: 2, seedBase: 1, spacing: 16, jitter: false, presets: ['default', 'marble-white'] },
    { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'cards-bridge.png');
  await shot('cards-wall', { assetId: 'asset_garden_wall', count: 2, seedBase: 1, spacing: 9, jitter: false, presets: ['default', 'sesame-grey'] },
    { azimuthDeg: 35, elevationDeg: 8, distance: 10 }, 'cards-wall.png');
  await shot('cards-gate', { assetId: 'asset_entrance_gate', count: 2, seedBase: 1, spacing: 16, jitter: false, presets: ['default', 'dark-grey'] },
    { azimuthDeg: 35, elevationDeg: 10, distance: 18 }, 'cards-gate.png');

  await evalJs(`window.__tree3aPerf.clear()`);
  results.console = await evalJs(`window.__t02809Console`);
  results.collectorInit = consoleLog;
  writeFileSync('docs/acceptance/t028/028.9/tools/batch2-contact.result.json', JSON.stringify(results, null, 2));
  return { scenes: results.scenes.map((s) => `${s.label}: ok=${s.ok} dc=${s.dc} tri=${s.tri} obj=${s.obj}`), consoleCount: (results.console || []).length };
};
