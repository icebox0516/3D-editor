// T026.1 视觉取证批：轿车三必做 + 六卡色卡链横向 + 尺度横照 + 疑点触发俯角帧。
// 机位：统一基线帧口径沿 024.3/025.1/025.2（view 16m / 方位 35° / 仰角 12°）+ Home 全景键
//（camera.focusAll，产品键位——小件不触 near 裁剪）；后视帧 = 方位 +180°（尾部灯组分区判读）。
// 冻结：freezeTime(25)（DEV 面确定性相位；车辆静态无风动，冻结为取证口径统一）。
// 六卡帧承证 resolvePoolKey 立项必答收口：六枚异色同几何 = size:1 单槽闸门下
// preset 进池键分桶的端到端实证（锥/伞先例第三消费者——D50 记档依据）。
// 尺度横照 = 轿车 + 香樟（乔木）+ 路灯（设施竖向）+ 公园长椅（设施低平）同场
//——车辆与树/设施的比例关系为园区可信度承重面（vehicle Workflow §Step 3）。
// 俯角帧 = Step 1 自报风险位 2（轮拱开窗内面极端俯角可辨性）疑点触发补图。
// 判据：逐帧可辨 + console 全批零错误零警告。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5261');
  await setViewport(1920, 1080);
  await sleep(3500); // 程序化缩略图离屏快照回填

  await evalJs(`(() => {
    window.__t02601Console = [];
    const push = (level) => (...a) => window.__t02601Console.push(level + ':' + a.map(String).join(' '));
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

  // ── 1. 近景身份帧（1 件 + Home 全景聚焦；az35/el12 基线）────────────
  const placedClose = await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_sedan', count: 1, seedBase: 1, spacing: 4, jitter: false })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 16, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(1000);
  await pressHome();
  await sleep(1000);
  await screenshot('docs/acceptance/t026/026.1/frames/close-asset_sedan.png');
  await evalJs('window.__tree3aPerf.clear()');

  // ── 2. 后视帧（方位 +180°——尾灯分区 + 行李箱台阶剪影判读）──────────
  await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_sedan', count: 1, seedBase: 1, spacing: 4, jitter: false })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 16, azimuthDeg: 215, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1000);
  await screenshot('docs/acceptance/t026/026.1/frames/close-asset_sedan-rear.png');
  await evalJs('window.__tree3aPerf.clear()');

  // ── 3. 六卡色卡链横向（default/黑/灰/银/红/蓝 round-robin ×6——池分桶端到端）──
  const placedCards = await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_sedan', count: 6, presets: ['default', 'black', 'gray', 'silver', 'red', 'blue'], spacing: 4.0, jitter: false, seedBase: 3 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 16, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.1/frames/sedan-6cards.png');
  const cardsStats = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs('window.__tree3aPerf.clear()');

  // ── 4. 尺度横照（轿车 + 香樟 + 路灯 + 公园长椅——人车树设施比例带）────
  const placedScale = await evalJs(
    `window.__tree3aPerf.place({ assetIds: ['asset_sedan', 'asset_tree_camphor', 'asset_streetlamp', 'asset_parkbench'], count: 4, spacing: 10, jitter: false, seedBase: 5 })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 24, azimuthDeg: 35, elevationDeg: 12 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1200);
  await screenshot('docs/acceptance/t026/026.1/frames/sedan-scale-context.png');
  await evalJs('window.__tree3aPerf.clear()');

  // ── 5. 疑点触发俯角帧（el 45°——轮拱内面观察位，Step 1 风险位 2）─────
  await evalJs(
    `window.__tree3aPerf.place({ assetId: 'asset_sedan', count: 1, seedBase: 1, spacing: 4, jitter: false })`,
  );
  await evalJs(`window.__tree3aPerf.view({ distance: 16, azimuthDeg: 35, elevationDeg: 45 })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  await sleep(800);
  await pressHome();
  await sleep(1000);
  await screenshot('docs/acceptance/t026/026.1/frames/sedan-elevated-45.png');
  await evalJs('window.__tree3aPerf.clear()');

  const consoleLog = await evalJs('window.__t02601Console');
  return { canary, placedClose, placedCards, cardsStats, placedScale, consoleLog };
};
