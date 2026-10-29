// T026.2 视觉取证批：人物三入口三必做 + 双组色卡链横向 + 尺度横照（人 = 尺度锚承重）
// + 疑点触发侧视帧（行走帧后足拖行离地读向）+ 人群自然感组帧。
// 机位：沿 024.3/025.x/026.1 统一基线口径（方位 35°/仰角 12° + Home 全景键）；
// 距离档按人体量缩放（16m 车距档 → 6m 人近景档 / 10m 色卡组 / 26m 横照带——
// 人 1.68m @6m ≈ 轿车 1.47m @16m 的像素占位档，尺度差记 README）。
// 冻结：freezeTime(25)（人物静态无风动——取证口径统一沿 026.1）。
// 双组色卡帧承证「有卡无形态族」第二例消费：便装六卡 + worker 四卡 = 同人多色
// 池分桶端到端（size:1 单槽闸门第四消费者——D50）。
// 尺度横照 = 人（standing/walking/worker 三入口）+ 轿车 + 香樟 + 路灯 + 长椅同场
//——人 = 园区全场景尺度锚，人体工程学对照基准（people Workflow §Step 3 承重面）。
// 判据：逐帧可辨 + console 全批零错误零警告。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5262');
  await setViewport(1920, 1080);
  await sleep(3500); // 程序化缩略图离屏快照回填

  await evalJs(`(() => {
    window.__t02602Console = [];
    const push = (level) => (...a) => window.__t02602Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀：主 canvas 尺寸 ≈ 视口才可信（AGENTS 调试纪律）
  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    return { cw: c.clientWidth, ch: c.clientHeight, iw: innerWidth, ih: innerHeight };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );

  // ── 1-3. 近景身份帧（三入口各一 + Home 全景聚焦；az35/el12 基线 6m 人距档）──
  const closeStats = {};
  for (const id of ['asset_people_standing', 'asset_people_walking', 'asset_people_worker']) {
    await evalJs(
      `window.__tree3aPerf.place({ assetId: '${id}', count: 1, seedBase: 1, spacing: 4, jitter: false })`,
    );
    await evalJs(`window.__tree3aPerf.view({ distance: 6, azimuthDeg: 35, elevationDeg: 12 })`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(900);
    await pressHome();
    await sleep(900);
    await screenshot(`docs/acceptance/t026/026.2/frames/close-${id}.png`);
    closeStats[id] = await evalJs('window.__tree3aPerf.stats()');
    await evalJs('window.__tree3aPerf.clear()');
  }

  // ── 4. 便装六卡色卡链横向（standing ×6 round-robin——同人多色池分桶端到端）──
  const placedCasual = await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_people_standing', count: 6, presets: ['default', 'black', 'white', 'gray', 'khaki', 'blue'], spacing: 2.2, jitter: false, seedBase: 3 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 10, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.2/frames/people-6cards.png');
  await evalJs('window.__tree3aPerf.clear()');

  // ── 5. worker 四卡色卡链横向（制服身份组——荧光黄绿/橘红/深蓝/灰）────────
  const placedWorker = await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_people_worker', count: 4, presets: ['default', 'sanitation', 'security', 'cleaner'], spacing: 2.5, jitter: false, seedBase: 5 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 10, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.2/frames/worker-4cards.png');
  await evalJs('window.__tree3aPerf.clear()');

  // ── 6. 尺度横照（人 ×3 + 轿车 + 香樟 + 路灯 + 长椅——人车树设施比例带）────
  const placedScale = await evalJs(
    `window.__tree3aPerf.place({ assetIds: ['asset_people_standing', 'asset_people_walking', 'asset_people_worker', 'asset_sedan', 'asset_tree_camphor', 'asset_streetlamp', 'asset_parkbench'], count: 7, spacing: 9, jitter: false, seedBase: 7 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 26, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1400);
  await screenshot('docs/acceptance/t026/026.2/frames/people-scale-context.png');
  await evalJs('window.__tree3aPerf.clear()');

  // ── 7. 疑点触发侧视帧（walking 后足拖行离地读向——Step 1 疑点观察位）─────
  await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_people_walking', count: 1, seedBase: 1, spacing: 4, jitter: false })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 4.5, azimuthDeg: 90, elevationDeg: 6 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(900);
  await screenshot('docs/acceptance/t026/026.2/frames/walking-side-foot.png');
  await evalJs('window.__tree3aPerf.clear()');

  // ── 8. 人群自然感组帧（三入口混排 ×12 + jitter——中距人群语义填充读向）────
  const placedGroup = await evalJs(
    `window.__tree3aPerf.place({ assetIds: ['asset_people_standing', 'asset_people_walking', 'asset_people_worker'], count: 12, spacing: 3, jitter: true, seedBase: 11 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 14, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.2/frames/people-group.png');
  const groupStats = await evalJs('window.__tree3aPerf.stats()');
  await evalJs('window.__tree3aPerf.clear()');

  const consoleLog = await evalJs('window.__t02602Console');
  return { canary, placedCasual, placedWorker, placedScale, placedGroup, closeStats, groupStats, consoleLog };
};
