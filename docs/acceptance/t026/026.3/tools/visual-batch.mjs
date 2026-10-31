// T026.3 视觉取证批：车辆批二（SUV/接驳车/货车）三必做 + 色卡链横向 ×3 + 统一基线 Contact Sheet + 尺度横照 + 疑点触发帧。
// 机位：统一基线帧口径沿 024.3/025.x/026.1（view 16m / 方位 35° / 仰角 12°）+ Home 全景键
//（camera.focusAll，产品键位——小件不触 near 裁剪）；后视帧 = 方位 +180°（尾部判读：
// SUV 两厢尾门高位灯组 ∥ shuttle 后壁大窗 ∥ truck 厢体后门双开分线）。
// 冻结：freezeTime(25)（DEV 面确定性相位；车辆静态无风动，冻结为取证口径统一——沿 026.1）。
// 色卡帧承证 resolvePoolKey size:1 闸门语义（026.1 第三消费者先例）：SUV 六枚异色同几何 ∥
// shuttle 三卡 ∥ truck 三卡（厢体跨卡恒白为判读点）——preset 进池键分桶端到端实证。
// Contact Sheet = 三车同场（round-robin assetIds，车间距 4m）——四车类谱位差分承重帧之一。
// 尺度横照 = 四车（sedan/suv/shuttle/truck）+ 香樟 + 路灯 + 站立人同场——车与树/灯/人
// 比例关系为园区可信度承重面（vehicle Workflow；沿 026.1 sedan-scale-context 做法扩四车）。
// 疑点触发帧：SUV 极端俯角 el45（轮拱内面观察位，026.1 O-3 同型）+ shuttle 侧窗近帧
//（纯侧方位 az90 低仰角近距——透明窗带内座椅色块可辨性判读）。
// 判据：逐帧可辨 + console 全批零错误零警告（收集器重载后安装沿 025.1 教训，本批单页无重载）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5261');
  await setViewport(1920, 1080);
  await sleep(3500); // 程序化缩略图离屏快照回填

  await evalJs(`(() => {
    window.__t02603Console = [];
    const push = (level) => (...a) => window.__t02603Console.push(level + ':' + a.map(String).join(' '));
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
  // 单件近景帧标准链：place(1) → view(16/az/el12) → freeze(25) → Home → 截图 → stats → clear
  const shotSingle = async (assetId, azDeg, file, key, extraView = {}) => {
    const placed = await evalJs(
      `window.__tree3aPerf.place({ assetId: '${assetId}', count: 1, seedBase: 1, spacing: 4, jitter: false })`,
    );
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 16, azimuthDeg: azDeg, elevationDeg: 12, ...extraView })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(800);
    await pressHome();
    await sleep(1000);
    await screenshot(`docs/acceptance/t026/026.3/frames/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { placed, stats: st, key };
  };

  const results = [];

  // ── 1-6. 三车 × (前侧 az35 + 后视 az215) 近景身份帧 ────────────────────
  results.push(await shotSingle('asset_suv', 35, 'close-asset_suv.png', 'suv'));
  results.push(await shotSingle('asset_suv', 215, 'close-asset_suv-rear.png', 'suv-rear'));
  results.push(await shotSingle('asset_shuttle', 35, 'close-asset_shuttle.png', 'shuttle'));
  results.push(await shotSingle('asset_shuttle', 215, 'close-asset_shuttle-rear.png', 'shuttle-rear'));
  results.push(await shotSingle('asset_truck', 35, 'close-asset_truck.png', 'truck'));
  results.push(await shotSingle('asset_truck', 215, 'close-asset_truck-rear.png', 'truck-rear'));

  // ── 7. 统一基线 Contact Sheet（三车同场 round-robin，间距 4m，2x2 网格缺角位）──
  const placedSheet = await evalJs(
    `window.__tree3aPerf.place({ assetIds: ['asset_suv', 'asset_shuttle', 'asset_truck'], count: 3, spacing: 4, jitter: false, seedBase: 2 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 18, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.3/frames/batch2-contact-sheet.png');
  const sheetStats = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);

  // ── 8-10. 色卡链横向（SUV 六卡 ∥ shuttle 三卡 ∥ truck 三卡——池分桶端到端）──
  const shotCards = async (assetId, presets, file, key, dist) => {
    const placed = await evalJs(
      `window.__tree3aPerf.place(${JSON.stringify({ assetId, count: presets.length, presets, spacing: 4, jitter: false, seedBase: 3 })})`,
    );
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: dist, azimuthDeg: 35, elevationDeg: 12 })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(800);
    await pressHome();
    await sleep(1200);
    await screenshot(`docs/acceptance/t026/026.3/frames/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { placed, stats: st, key };
  };
  results.push(await shotCards('asset_suv', ['default', 'black', 'gray', 'silver', 'red', 'blue'], 'suv-6cards.png', 'suv-6cards', 16));
  results.push(await shotCards('asset_shuttle', ['default', 'green', 'yellow'], 'shuttle-3cards.png', 'shuttle-3cards', 16));
  results.push(await shotCards('asset_truck', ['default', 'blue', 'green'], 'truck-3cards.png', 'truck-3cards', 16));

  // ── 11. 尺度横照（四车 + 香樟 + 路灯 + 站立人——车/树/灯/人比例带）────────
  // spacing 8 → Home(focusAll) 全景拟合后过远不可判读（首拍复核发现），收紧到 5m 组距。
  const placedScale = await evalJs(
    `window.__tree3aPerf.place({ assetIds: ['asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck', 'asset_tree_camphor', 'asset_streetlamp', 'asset_people_standing'], count: 7, spacing: 5, jitter: false, seedBase: 5 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 18, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.3/frames/batch2-scale-context.png');
  const scaleStats = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);

  // ── 12. 疑点触发：SUV 极端俯角 el45（轮拱内面观察位——026.1 O-3 同型）─────
  results.push(await shotSingle('asset_suv', 35, 'suv-elevated-45.png', 'suv-el45', { elevationDeg: 45 }));

  // ── 13. 疑点触发：shuttle 侧窗近帧（纯侧 az90 低仰角近距——座椅色块可辨性）──
  results.push(await shotSingle('asset_shuttle', 90, 'shuttle-window-close.png', 'shuttle-window', { distance: 7, elevationDeg: 6 }));

  const consoleLog = await evalJs('window.__t02603Console');
  return { canary, placedSheet, sheetStats, placedScale, scaleStats, frames: results, consoleLog };
};
