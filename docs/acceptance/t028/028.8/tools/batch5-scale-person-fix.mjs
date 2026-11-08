// T028.8 Step 3b 批 5（终审补拍）：人真正落位门洞中的尺度横照帧。
// 缘起：批 2 原 scale-person-through 帧 place spacing 5 → 门架 x=−2.5/人 x=+2.5
//（bootstrap.ts:800 网格居中 ((i−(columns−1)/2)×spacing)），人相对门架中心 +5.0m
// = 右柱内面（+4.0）外 1.0m——人在右柱旁非门洞内（终审推翻 + 本会话像素复核：
// 门心 944/右柱内面 ≈1160/人像暗团中心 ≈1210 = +4.9m）。
// 补拍参数：spacing **2** → 门架 x=−1.0/人 x=+1.0 → 人相对门架中心 +2.0m，
// 门洞内（内面 ±4.0）右半 2.0m 余量、z=0 门架平面「其间通过」位。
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
    results.shots.push({ label, placed: placed?.placed ?? placed, dc: st.drawCalls, tri: st.triangles, file });
  };

  const placeOpts = { assetIds: [EG, PS], count: 2, seedBase: 1, spacing: 2, jitter: false };

  // 正对门面（与 identity-front-az90 同 az90/el6 协议——像素交叉核对人位）
  await shot('person-mid-az90', placeOpts, { azimuthDeg: 90, elevationDeg: 6, distance: 14 }, 'scale-person-mid-az90-v2.png');
  // 斜向（人门同读 + 双柱前后关系）
  await shot('person-mid-az60', placeOpts, { azimuthDeg: 60, elevationDeg: 8, distance: 14 }, 'scale-person-mid-az60-v2.png');
  // 三向主方位（园区语境同场）
  await shot('person-mid-az35', placeOpts, { azimuthDeg: 35, elevationDeg: 8, distance: 14 }, 'scale-person-mid-az35-v2.png');

  results.console = await evalJs(`window.__t02808bConsole5`);
  writeFileSync('docs/acceptance/t028/028.8/tools/batch5-scale-person-fix.result.json', JSON.stringify(results, null, 2));
  return { shots: results.shots.map((s) => `${s.label}: dc=${s.dc} tri=${s.tri}`), consoleCount: (results.console || []).length };
};
