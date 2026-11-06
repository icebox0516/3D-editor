// T028.2 Step 3b 批 4b：差分定位补拍 v2——三帧同批次相邻序列（消除跨批次 Home 落距漂移：
// 批 1 与批 4 同 rig 帧取景不一致的实测教训——差分仲裁帧必须在同一 place/clear 序列中相邻拍）。
//   ① identity-az90b-default.png  ② identity-az90b-police.png（卡色差分对）
//   ③ duty-inside-az90b.png（亭内人差分对 = 穿窗可视掩码）
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.2/frames';
const GB = 'asset_guard_booth', PS = 'asset_people_standing';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02802ConsoleB4B = [];
    const push = (level) => (...a) => window.__t02802ConsoleB4B.push(level + ':' + a.map(String).join(' '));
    return 'collector-b4b-on';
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
    results.shots.push({ label, placed, dc: st.drawCalls, tri: st.triangles, obj: st.objects, file });
  };

  const rig = { azimuthDeg: 90, elevationDeg: 10, distance: 8 };

  await shot('az90b-default', { assetId: GB, count: 1, seedBase: 1, jitter: false }, rig, 'identity-az90b-default.png');
  await shot('az90b-police', { assetId: GB, count: 1, seedBase: 1, preset: 'police', jitter: false }, rig, 'identity-az90b-police.png');
  await shot('az90b-inside', { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, rig, 'duty-inside-az90b.png');

  results.console = await evalJs(`window.__t02802ConsoleB4B`);
  writeFileSync('docs/acceptance/t028/028.2/tools/batch4b-diff-probe.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
