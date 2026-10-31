// T026.5 人车族门 件④ 混植检视 · 分层读向帧（受控排布——O-5 记档先例 openScene 模板链）：
// 前景人物带（standing×3 + worker×2，z≈+5）∥ 中景车流（五车一字 z≈0，沿 X 排开）∥
// 背景树冠线（香樟×3，z≈-8）+ 设施带（路灯×2 / 长椅×1 / bike_rack+自行车联动对 1 组，z≈-2.5）。
// bike_rack↔自行车联动同场：026.4 _racklink.mjs 已验 staged 位姿（车 rotY90/俯仰 2.24°，
// 相对位姿 Δ(0.3, -0.0085, 0.5375)）逐位复用——本件仅同场共存读向（尺寸兼容 026.4 已收口）。
// 放置路径：localStorage 模板注入 → 重载 → 文件→新建场景▾→模板项 openScene（026.4 先例链）。
// 机位：az35 深度分层主判帧（~30m）+ az90 侧向带状帧 + 近 15m az35 前景细读帧。
import { writeFileSync } from 'node:fs';

const OUT = 'docs/acceptance/t026/026.5';
const PORT = 'http://localhost:5272';
const TPL_ID = 't0265-layered';
const TPL_NAME = 'T026.5分层混植';

const mk = (id, name, assetId, x, y, z, ry = 0, rx = 0) => ({
  id, type: 'model', name, parentId: null, layerId: 'layer-t0265', visible: true, locked: false,
  transform: { position: { x, y, z }, rotation: { x: rx, y: ry, z: 0 }, scale: { x: 1, y: 1, z: 1 } },
  properties: {}, asset: { assetId },
});
const D = Math.PI / 180;
const Y0 = 0.03; // MODEL_BASE_HEIGHT 防地面 z-fight（026.4 同款）

// 场景组装（world 布局，az35 相机自 +X+Z 象限看原点 → +Z 侧为前景）
const objects = [
  // 前景人物带 z=+5：standing ×3（x -4/0/4）+ worker ×2（x -2/2）
  mk('l-people-1', '站立-1', 'asset_people_standing', -4, Y0, 5, -18 * D),
  mk('l-people-2', '站立-2', 'asset_people_standing', 0, Y0, 5.4, 8 * D),
  mk('l-people-3', '站立-3', 'asset_people_standing', 4, Y0, 5, 25 * D),
  mk('l-worker-1', '工人-1', 'asset_people_worker', -2, Y0, 5.6, -30 * D),
  mk('l-worker-2', '工人-2', 'asset_people_worker', 2, Y0, 5.2, 15 * D),
  // 中景车流 z=0：五车一字沿 X（sedan -8 / suv -4 / shuttle 0.5 / truck 6 / bicycle 10）
  mk('l-sedan', '轿车', 'asset_sedan', -8, Y0, 0, 90 * D),
  mk('l-suv', 'SUV', 'asset_suv', -4, Y0, 0, 90 * D),
  mk('l-shuttle', '接驳车', 'asset_shuttle', 0.5, Y0, 0, 90 * D),
  mk('l-truck', '货车', 'asset_truck', 6.5, Y0, 0, 90 * D),
  mk('l-bicycle-free', '自行车-散置', 'asset_bicycle', 10.5, Y0, 1.5, 60 * D),
  // 设施带 z=-2.5：路灯×2 + 长椅×1 + bike_rack+自行车联动对（026.4 staged 位姿）
  mk('l-lamp-1', '路灯-1', 'asset_streetlamp', -9, Y0, -2.5, 0),
  mk('l-lamp-2', '路灯-2', 'asset_streetlamp', 3, Y0, -2.5, 0),
  mk('l-bench', '长椅', 'asset_parkbench', -1, Y0, -2.8, -25 * D),
  mk('l-rack', '自行车架', 'asset_bike_rack', 9.5, Y0, -2.5, -12 * D),
  // 联动自行车：相对架原点 Δ(0.3, -0.0085, 0.5375) + 架自身 rotY 合成（架 -12°，车朝向
  // 保持架局部坐标 rotY90 → 世界 78°；俯仰 2.24° 沿 026.4 staged 刚性收口）
  mk('l-bicycle-docked', '自行车-入架', 'asset_bicycle', 9.5 + 0.3, 0.0215, -2.5 + 0.5375, 78 * D, 2.24 * D),
  // 背景树冠线 z=-8：香樟 ×3（x -7/0/7）
  mk('l-tree-1', '香樟-1', 'asset_tree_camphor', -7, 0, -8, 0),
  mk('l-tree-2', '香樟-2', 'asset_tree_camphor', 0, 0, -8.6, 0),
  mk('l-tree-3', '香樟-3', 'asset_tree_camphor', 7, 0, -8, 0),
];

const SHOTS = [
  { distance: 30, azimuthDeg: 35, elevationDeg: 12, tag: 'az35' },
  { distance: 30, azimuthDeg: 90, elevationDeg: 10, tag: 'az90' },
  { distance: 15, azimuthDeg: 35, elevationDeg: 10, tag: 'near' },
  { distance: 9, azimuthDeg: 50, elevationDeg: 8, tag: 'rack-zoom' },
];

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate(PORT);
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02605lConsole = [];
    const push = (level) => (...a) => window.__t02605lConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    return { cw: c.clientWidth, ch: c.clientHeight };
  })()`);

  // ── 1. 空景参考帧（注入模板前——默认空场景，四机位与分层帧逐位同参）────────────────
  await evalJs('window.__tree3aPerf.freezeTime(25)');
  for (const p of SHOTS) {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(p)})`);
    await sleep(700);
    await screenshot(`${OUT}/frames/_measure/gate-mixed-layered-empty-${p.tag}.png`);
  }

  // ── 2. 模板注入（重载读入菜单数据源；重载后收集器重装）──────────────────────────
  const injected = await evalJs(`(() => {
    const layer = { id: 'layer-t0265', name: '模型', visible: true, locked: false, opacity: 1, order: 0, objectIds: [] };
    const scene = {
      version: '2.0', id: 'scene-t0265-layered', name: 'T026.5 分层混植',
      environment: { preset: 'day' }, layers: [layer], objects: ${JSON.stringify(objects)},
    };
    const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
    const next = [...prev.filter((t) => t.id !== '${TPL_ID}'), { id: '${TPL_ID}', name: '${TPL_NAME}', scene }];
    localStorage.setItem('t3d-editor.templates', JSON.stringify(next));
    return { objects: scene.objects.length, templates: next.length };
  })()`);
  await navigate(PORT);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02605lConsole = [];
    const push = (level) => (...a) => window.__t02605lConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on-2';
  })()`);

  // ── 3. 菜单链 openScene（文件→新建场景▾→模板项——干净链直通零弹层）────────────────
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
    const target = items().find((e) => e.textContent.includes('${TPL_NAME}'));
    if (!target) return { ok: false, step: 'template-item', count: items().length };
    target.click();
    await sleep(1500);
    return { ok: true, step: 'clicked' };
  })()`);

  const log = { canary, injected, menuResult, layout: objects.map((o) => ({ id: o.id, asset: o.asset.assetId, pos: o.transform.position, rotDeg: { x: +(o.transform.rotation.x / Math.PI * 180).toFixed(2), y: +(o.transform.rotation.y / Math.PI * 180).toFixed(2) } })), note: 'openScene 对象非 place() 句柄所出——stats().objects 恒 0（026.4 联动帧 * 注记同例），对象账以 drawCalls/triangles 承证', frames: {} };

  await evalJs('window.__tree3aPerf.freezeTime(25)');
  for (const p of SHOTS) {
    await evalJs(`window.__tree3aPerf.view(${JSON.stringify(p)})`);
    await sleep(1000);
    await screenshot(`${OUT}/frames/gate-mixed-layered-${p.tag}.png`);
    log.frames[p.tag] = { stats: await evalJs('window.__tree3aPerf.stats()'), pose: p };
  }

  // ── 4. 模板清理（不留跨会话残留）───────────────────────────────────────────────
  const cleanup = await evalJs(`(() => {
    const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
    localStorage.setItem('t3d-editor.templates', JSON.stringify(prev.filter((t) => t.id !== '${TPL_ID}')));
    return 'template-removed';
  })()`);

  log.consoleNoise = await evalJs('window.__t02605lConsole');
  writeFileSync(`${OUT}/gate-mixed-layered-raw.json`, JSON.stringify(log, null, 2));
  writeFileSync(`${OUT}/console-error.mixed-layered.txt`, log.consoleNoise.filter((l) => l.startsWith('error:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(`${OUT}/console-warn.mixed-layered.txt`, log.consoleNoise.filter((l) => l.startsWith('warn:')).join('\n') + (log.consoleNoise.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  return { canary, menuResult, cleanup, consoleCount: log.consoleNoise.length };
};
