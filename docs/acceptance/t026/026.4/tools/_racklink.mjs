// T026.4 bike_rack 联动帧采集（前轮入卡位走廊——任务书 §Acceptance 联动承重帧）。
// 放置路径：place() 为居中网格 API，无法表达「车在架位走廊内」的相对位姿（Δz ≈0.54m
// + 车 90° 转向）→ 走用户模板链：localStorage['t3d-editor.templates'] 注入模板 → 重载
//（干净链非 dirty，直通零弹层）→ 菜单 文件→新建场景▾→模板项 → openScene（组合根全量
// 替换语义，系统级例外不入编辑历史——AGENTS 记档）。
// 位姿推导（消费 asset_bike_rack 常量：槽位 x=±0.3、低/高圈 x=slot∓0.1325、圈口拱跨 z±0.22、
// 法兰顶 0.012；asset_bicycle：前轴 local (0.5375,0.35,0)、倾角 +Z 侧）：
//   架：原点 (0, 0.03, 0) 恒等（0.03 = MODEL_BASE_HEIGHT，与 place() 产品落点同款防 z-fight）。
//   车：rotY(+90°)（车头 −Z，local +Z 倾侧 → 世界 +X = 高圈侧——「车架倚高圈」读向）；
//       位置 x=0.3（= 槽位走廊中心：圈对 x∈[0.1875,0.4125] 净宽 0.225，轮宽 0.037 居中
//       两侧各裕 ~0.09m）、z=0.5375（前轮心 z≈0 落拱跨中心）。
//       俯仰修正 rot_x(+2.24°)：前轮触点抬上法兰顶（0.042）、后轮+脚撑落地面 0——
//       刚性 see-saw 绕前触点（Δh 0.042 / 触点距 ~1.075），y=0.0215 收口（前 0.0425 /
//       后 0.0005；脚撑端中段浮 ~1.2cm=staged pose 亚可见级——「斜置倚架」姿态不建模
//       裁定 5，联动帧语义 = 尺寸兼容目检非姿态仿真）。
// 判据：轮宽 vs 走廊/圈口高带裕度目检（裕度带内 PASS，物理穿插 FAIL）。
// 另拍同机位固定相机（不按 Home）架单体参考帧 → 与联动帧像素差分离出车身做穿插判定。
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5264');
  await setViewport(1920, 1080);
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02604RackConsole = [];
    const push = (level) => (...a) => window.__t02604RackConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    return { cw: c.clientWidth, ch: c.clientHeight };
  })()`);

  // ── 0. 同机位「架单体」参考帧（place() 网格中心 = 原点恒等，与模板架逐位同位姿）────
  // 固定相机（无 Home）：联动帧同参拍摄后差分即得车身本体掩码。
  const fixedViews = [
    { distance: 9, azimuthDeg: 25, elevationDeg: 10, tag: 'side' },
    { distance: 9, azimuthDeg: 60, elevationDeg: 10, tag: '34' },
  ];
  const rackPlaced = await evalJs(`window.__tree3aPerf.place({ assetId: 'asset_bike_rack', count: 1, seedBase: 1, spacing: 4, jitter: false })`);
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  for (const v of fixedViews) {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(v)})`);
    await sleep(900);
    await screenshot(`docs/acceptance/t026/026.4/frames/_measure/rack-ref-${v.tag}.png`);
  }
  const rackStats = await evalJs(`window.__tree3aPerf.stats()`);
  await evalJs(`window.__tree3aPerf.clear()`);
  await sleep(300);

  // ── 1. 注入用户模板（localStorage → 重载读入菜单数据源）─────────────────────────
  const templateInjected = await evalJs(`(() => {
    const layerId = 'layer-t0264-link';
    const layer = { id: layerId, name: '模型', visible: true, locked: false, opacity: 1, order: 0, objectIds: [] };
    const mkT = (id, name, assetId, t) => ({
      id, type: 'model', name, parentId: null, layerId, visible: true, locked: false,
      transform: t, properties: {}, asset: { assetId },
    });
    const D = Math.PI / 180;
    const rack = mkT('model-t0264-rack', '自行车架', 'asset_bike_rack', {
      position: { x: 0, y: 0.03, z: 0 }, rotation: { x: 0, y: 0, z: 0 }, scale: { x: 1, y: 1, z: 1 },
    });
    const bike = mkT('model-t0264-bicycle', '自行车', 'asset_bicycle', {
      position: { x: 0.3, y: 0.0215, z: 0.5375 },
      rotation: { x: 2.24 * D, y: 90 * D, z: 0 },
      scale: { x: 1, y: 1, z: 1 },
    });
    const scene = {
      version: '2.0', id: 'scene-t0264-link', name: 'T026.4 架位联动',
      environment: { preset: 'day' }, layers: [layer], objects: [rack, bike],
    };
    const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
    const next = [...prev.filter((t) => t.id !== 't0264-racklink'), { id: 't0264-racklink', name: 'T026.4架位联动', scene }];
    localStorage.setItem('t3d-editor.templates', JSON.stringify(next));
    return { templates: next.length };
  })()`);
  await navigate('http://localhost:5264');
  await sleep(3500);

  await evalJs(`(() => {
    window.__t02604RackConsole = [];
    const push = (level) => (...a) => window.__t02604RackConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on-2';
  })()`);

  // ── 2. 菜单链：文件 → 新建场景 ▾ → 模板项（干净链非 dirty → 直通零弹层）────────
  const menuResult = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const findBtn = () => [...document.querySelectorAll('.ed-menu__btn')].find((b) => b.textContent.includes('文件'));
    for (let i = 0; i < 10 && !findBtn(); i++) await sleep(500);
    const fileBtn = findBtn();
    if (!fileBtn) return { ok: false, step: 'file-btn' };
    fileBtn.click();
    await sleep(500);
    const items = () => [...document.querySelectorAll('[role="menuitem"], .ed-menu__item')];
    const sub = items().find((e) => e.textContent.includes('新建场景'));
    if (!sub) return { ok: false, step: 'submenu-trigger', count: items().length };
    sub.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    sub.click();
    await sleep(500);
    const target = items().find((e) => e.textContent.includes('T026.4架位联动'));
    if (!target) return { ok: false, step: 'template-item', count: items().length };
    target.click();
    await sleep(1200);
    return { ok: true, step: 'clicked' };
  })()`);

  // ── 3. 联动帧：同两机位固定相机（与参考帧逐位一致，供差分）+ Home 收视双帧 ──────
  const linkStatsAfterOpen = await evalJs(`window.__tree3aPerf.stats()`);
  for (const v of fixedViews) {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(v)})`);
    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    await sleep(900);
    await screenshot(`docs/acceptance/t026/026.4/frames/_measure/link-nofit-${v.tag}.png`);
  }
  const pressHome = () => evalJs(
    `document.querySelector('canvas').dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }))`,
  );
  const heroShots = [];
  for (const [v, file] of [
    [{ distance: 8, azimuthDeg: 25, elevationDeg: 10 }, 'bike-rack-link-side.png'],
    [{ distance: 8, azimuthDeg: 60, elevationDeg: 10 }, 'bike-rack-link-34.png'],
  ]) {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(v)})`);
    await sleep(500);
    await pressHome();
    await sleep(1100);
    await screenshot(`docs/acceptance/t026/026.4/frames/${file}`);
    heroShots.push(await evalJs(`window.__tree3aPerf.stats()`));
  }

  // ── 4. 清理模板存储（不留跨会话残留）───────────────────────────────────────────
  const cleanup = await evalJs(`(() => {
    const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
    localStorage.setItem('t3d-editor.templates', JSON.stringify(prev.filter((t) => t.id !== 't0264-racklink')));
    return 'template-removed';
  })()`);

  const consoleLog = await evalJs('window.__t02604RackConsole');
  return { canary, rackPlaced, rackStats, templateInjected, menuResult, linkStatsAfterOpen, heroShots, cleanup, consoleLog };
};
