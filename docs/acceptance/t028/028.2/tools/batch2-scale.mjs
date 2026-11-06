// T028.2 Step 3b 批 2：尺度横照含值守人锚（任务书待裁决位 6 / architecture workflow Step 3
// 「与行人同场——门可入/亭内可立语义读向」）+ 近缘差分（与廊架/遮阳伞同场——Spec §1 近缘
// 差分三判据的视觉实证）+ 与树比例读向。布局法沿 028.1 批 2：place assetIds round-robin 网格
// count=N → 沿 X 轴等距展开（i=0 在 -X 端）。
import { writeFileSync } from 'node:fs';

const FRAMES = 'docs/acceptance/t028/028.2/frames';
const GB = 'asset_guard_booth', PG = 'asset_pergola';
const PS = 'asset_people_standing', PW = 'asset_people_walking';
const CAMPHOR = 'asset_tree_camphor', PARASOL = 'asset_parasol';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02802ConsoleB2 = [];
    const push = (level) => (...a) => window.__t02802ConsoleB2.push(level + ':' + a.map(String).join(' '));
    return 'collector-b2-on';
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

  // ── 值守人锚 · 亭内可立（人置于亭体中心 = 亭内：上身经半透玻璃可见 + 头部落窗带——
  //    有人值守语义首证：玻璃半透低配「亭内可立/穿窗可视」读向）──
  await shot('duty-inside',
    { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false },
    { azimuthDeg: 35, elevationDeg: 8, distance: 7 }, 'duty-inside-az35.png');
  // 仲裁帧：az90 长面正视（人经长面窗带可见——纵深读向）
  await shot('duty-inside-az90',
    { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 0.03, jitter: false },
    { azimuthDeg: 90, elevationDeg: 7, distance: 7.5 }, 'duty-inside-az90.png');

  // ── 值守人锚 · 门可入（人立于 +X 门面正前方——门 0.85×2.0 vs 人 1.68 的可入读向）──
  await shot('duty-door',
    { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 3.4, jitter: false },
    { azimuthDeg: 12, elevationDeg: 7, distance: 6.5 }, 'duty-door-az12.png');

  // ── 值守人锚 · 站姿眼高对位（人立亭侧——总高 ≈ 人高 1.6–1.8×〔P3 照片锚〕+
  //    头部 1.68 落窗洞带 [0.95, 2.0] 站姿扫视读向）──
  await shot('duty-beside',
    { assetIds: [GB, PS], count: 2, seedBase: 1, spacing: 3.6, jitter: false },
    { azimuthDeg: 35, elevationDeg: 8, distance: 7.5 }, 'duty-beside-az35.png');

  // ── 双人（一立一行——值守 + 通行双语义位）──
  await shot('duty-two-people',
    { assetIds: [GB, PS, PW], count: 3, seedBase: 1, spacing: 3.4, jitter: false },
    { azimuthDeg: 35, elevationDeg: 10, distance: 9 }, 'duty-two-people.png');

  // ── 近缘差分 1：vs 廊架（028.1 同域首例——全围护封闭箱体 vs 线式通透格架）──
  await shot('diff-pergola',
    { assetIds: [GB, PG], count: 2, seedBase: 1, spacing: 8, jitter: false },
    { azimuthDeg: 35, elevationDeg: 12, distance: 16 }, 'diff-vs-pergola.png');

  // ── 近缘差分 2：vs 遮阳伞（026 设施件——封闭围护门窗 vs 单面开放遮阳；两域判据同场）──
  await shot('diff-parasol',
    { assetIds: [GB, PARASOL], count: 2, seedBase: 1, spacing: 5.5, jitter: true },
    { azimuthDeg: 35, elevationDeg: 10, distance: 10 }, 'diff-vs-parasol.png');

  // ── 与树比例读向（香樟 ~8-10m vs 岗亭 2.8m——园区可信度）──
  await shot('with-tree',
    { assetIds: [GB, CAMPHOR], count: 2, seedBase: 1, spacing: 9, jitter: true },
    { azimuthDeg: 35, elevationDeg: 12, distance: 15 }, 'scale-with-tree.png');

  results.console = await evalJs(`window.__t02802ConsoleB2`);
  writeFileSync('docs/acceptance/t028/028.2/tools/batch2-scale.result.json', JSON.stringify(results, null, 2));
  return { shotCount: results.shots.length, consoleCount: (results.console || []).length };
};
