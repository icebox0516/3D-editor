// T028.3 Step 3b 批 5：疑点触发补拍（spine §4——az35-mid 帧身份判定疑点：9m 中距下
// 主要误读对象 = 户外垃圾箱。本库已有 asset_trashbin（T016/T025 域）→ 拍配电柜 vs
// 垃圾桶差分帧裁定中距身份锚定（近缘差分补帧——误读疑点以并置对照收敛）。
// 同时拍 d6 中距档（散布主力消费带内）复核警示黄块身份锚。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.3/frames';
const PC = 'asset_power_cabinet';
const TB = 'asset_trashbin';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02803bConsole5 = [];
    const push = (level) => (...a) => window.__t02803bConsole5.push(level + ':' + a.map(String).join(' '));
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
    results.shots.push({ label, dc: st.drawCalls, tri: st.triangles, obj: st.objects, file });
  };

  // 误读距离带差分（d9 = az35-mid 疑点距离；柜+垃圾桶并置，az35 主方位）
  await shot('diff-vs-trashbin-d9', { assetIds: [PC, TB], count: 2, seedBase: 1, spacing: 2.2, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'diff-vs-trashbin-d9.png');
  // 散布主力消费带（d6）中距档——警示黄块锚定复核
  await shot('identity-d6-az35', { assetId: PC, count: 1, seedBase: 1, jitter: false }, { azimuthDeg: 35, elevationDeg: 10, distance: 6 }, 'identity-d6-az35.png');

  results.console = await evalJs(`window.__t02803bConsole5`);
  writeFileSync('docs/acceptance/t028/028.3/tools/batch5-diff-trashbin.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
