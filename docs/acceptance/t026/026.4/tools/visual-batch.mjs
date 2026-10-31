// T026.4 视觉取证批（静态批）：asset_bicycle 三必做 + 色卡链横向 + 族内五车谱位 + 尺度横照 + 联动疑点预备。
// 机位口径沿 026.3（view Nm/az/el → freezeTime(25) → Home 全景键=focusAll 保方向重对焦距）：
//   身份三特征 = 中距 15m 侧视 az90 / 3/4 视 az35 / 后视 az215（el12，任务书 §Acceptance el 8-15° 带内）
//   + 近帧 4m 细读（主三角节点/辐条/挡泥板/车筐/脚撑可辨性——az90 近距低仰角）。
// 谱位差分（族内五车同场横照）：bicycle+sedan+suv+shuttle+truck 一排 spacing 4（高度谱
//   0.95→1.47→1.73→2.04→2.90 单调升序排布，az90 侧视读剪影谱——细管桁架 vs 满实体块面）。
// 色卡链：六卡六辆同几何横排（default/silver/gray/blue/green/white——池分桶端到端承证，
//   size:1 闸门第八消费者 D50）；尺度横照：bicycle+person+sedan+bike_rack+香樟+路灯（20m 档）。
// 倾角/接地：az0 el5 近距（10° 倾角读向 = 沿 ±X 轴读——侧视 az90 下倾角朝镜头不可读，
//   az0 迎面读菱形车架倾斜 + 双触地点贴合；接地侧细节另由 az90 近帧承担）。
// 判据：逐帧可辨 + console 全批零错误零警告（收集器装于导航后，本批单页无重载）。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5264');
  await setViewport(1920, 1080);
  await sleep(3500); // 程序化缩略图离屏快照回填

  await evalJs(`(() => {
    window.__t02604Console = [];
    const push = (level) => (...a) => window.__t02604Console.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  // 金丝雀：主 canvas 尺寸 ≈ 视口才可信（AGENTS 调试纪律；026.3 实测主视口 1292×932）
  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    return { cw: c.clientWidth, ch: c.clientHeight, iw: innerWidth, ih: innerHeight };
  })()`);

  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  // 单件帧标准链：place(1) → view(N/az/el) → freeze(25) → Home → 截图 → stats → clear
  const shotSingle = async (assetId, azDeg, file, key, extraView = {}) => {
    const placed = await evalJs(
      `window.__tree3aPerf.place({ assetId: '${assetId}', count: 1, seedBase: 1, spacing: 4, jitter: false })`,
    );
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify({ distance: 15, azimuthDeg: azDeg, elevationDeg: 12, ...extraView })})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(800);
    await pressHome();
    await sleep(1000);
    await screenshot(`docs/acceptance/t026/026.4/frames/${file}`);
    const st = await evalJs(`window.__tree3aPerf.stats()`);
    await evalJs(`window.__tree3aPerf.clear()`);
    return { placed, stats: st, key };
  };

  const results = [];

  // ── 1-3. 身份三特征帧（中距 15m：侧视 az90 / 3/4 视 az35 / 后视 az215，el12）─────
  results.push(await shotSingle('asset_bicycle', 35, 'close-asset_bicycle.png', 'bicycle-34'));
  results.push(await shotSingle('asset_bicycle', 90, 'close-asset_bicycle-side.png', 'bicycle-side'));
  results.push(await shotSingle('asset_bicycle', 215, 'close-asset_bicycle-rear.png', 'bicycle-rear'));

  // ── 4. 近帧 4m 细读（az90 低仰角近距——主三角节点/辐条/挡泥板/车筐/脚撑可辨性）────
  results.push(await shotSingle('asset_bicycle', 90, 'bicycle-detail-4m.png', 'bicycle-detail', { distance: 4, elevationDeg: 6 }));

  // ── 5. 族内五车同场横照（统一基线 Contact Sheet·谱位差分承重帧）────────────────
  // round-robin [bicycle,sedan,suv,shuttle,truck] × spacing 4 → 自左向右高度谱升序；
  // az90 侧视同场读「细管桁架 × 双轮」vs 汽车族满实体块面的构型谱位。
  const placedSheet = await evalJs(
    `window.__tree3aPerf.place({ assetIds: ['asset_bicycle', 'asset_sedan', 'asset_suv', 'asset_shuttle', 'asset_truck'], count: 5, spacing: 4, jitter: false, seedBase: 2 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 30, azimuthDeg: 90, elevationDeg: 10 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.4/frames/bicycle-family-sheet.png');
  const sheetStats = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);

  // ── 6. 色卡链横向（六卡六辆同几何横排——池分桶端到端，D50 size:1 第八消费者）────
  const placedCards = await evalJs(
    `window.__tree3aPerf.place(${JSON.stringify({ assetId: 'asset_bicycle', count: 6, presets: ['default', 'silver', 'gray', 'blue', 'green', 'white'], spacing: 2.2, jitter: false, seedBase: 3 })})`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 15, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.4/frames/bicycle-6cards.png');
  const cardsStats = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);

  // ── 7. 尺度横照（bicycle+person+sedan+bike_rack+香樟+路灯，20m 中距档）──────────
  // 人 1.678 / 车 0.95 / 轿车 1.47 / 架 0.36 / 香樟 7.41-9.32 / 路灯 4.21 比例带目检；
  // spacing 5（026.3 教训：spacing 8 经 Home 全景拟合后过远不可判读）。
  const placedScale = await evalJs(
    `window.__tree3aPerf.place({ assetIds: ['asset_bicycle', 'asset_people_standing', 'asset_sedan', 'asset_bike_rack', 'asset_tree_camphor', 'asset_streetlamp'], count: 6, spacing: 5, jitter: false, seedBase: 5 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 20, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.4/frames/bicycle-scale-context.png');
  const scaleStats = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);

  // ── 8. 倾角/接地帧（az0 el5 近距迎面——10° 倾角沿 ±X 轴读向 + 双触地点贴合目检）──
  results.push(await shotSingle('asset_bicycle', 0, 'bicycle-lean-ground.png', 'bicycle-lean', { distance: 3.5, elevationDeg: 5 }));

  const consoleLog = await evalJs('window.__t02604Console');
  return { canary, placedSheet, sheetStats, placedCards, cardsStats, placedScale, scaleStats, frames: results, consoleLog };
};
