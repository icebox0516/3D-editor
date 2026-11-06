// T028.2 Step 3b 批 4：差分定位补拍（像素仲裁供帧）——
//   ① identity-az90-long-police.png：与 identity-az90-long.png 完全同机位（az90/el10/d8）的
//      警务卡单亭帧 → 离线差分 = 板面变化掩码（裙板/上楣）+ 框/玻/底架恒定域；
//   ② duty-inside-az90-rig2.png：同机位 + 亭内人（spacing 0.03 共点）→ 差分 = 人像透过玻璃
//      的可见掩码（穿窗可视决定性仲裁帧）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.2/frames';
const GB = 'asset_guard_booth', PS = 'asset_people_standing';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02802ConsoleB4 = [];
    const push = (level) => (...a) => window.__t02802ConsoleB4.push(level + ':' + a.map(String).join(' '));
    return 'collector-b4-on';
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

  const rig = { azimuthDeg: 90, elevationDeg: 10, distance: 8 }; // 与 identity-az90-long 完全一致

  await shot('az90-police', { assetId: GB, count: 1, seedBase: 1, preset: 'police', jitter: false }, rig, 'identity-az90-long-police.png');
  await shot('az90-inside-person', { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false }, rig, 'duty-inside-az90-rig2.png');

  results.console = await evalJs(`window.__t02802ConsoleB4`);
  writeFileSync('docs/acceptance/t028/028.2/tools/batch4-diff-probe.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
