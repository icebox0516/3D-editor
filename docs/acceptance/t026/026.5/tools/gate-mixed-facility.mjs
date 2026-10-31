// T026.5 件④ 补拍：设施带特写帧（az35 18m el10——rack+docked bike 落屏右带 x~1500，
// 首轮 az50/9m 机位 rack 出画投影复核后修正记档）。同链：模板注入 → openScene → 帧 + 空参照。
import { writeFileSync } from 'node:fs';

const OUT = 'docs/acceptance/t026/026.5';
const PORT = 'http://localhost:5272';
const TPL_ID = 't0265-layered';
const TPL_NAME = 'T026.5分层混植';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate(PORT);
  await setViewport(1920, 1080);
  await sleep(3500);

  // 空参照（默认空场景同参）——先拍
  await evalJs('window.__tree3aPerf.freezeTime(25)');
  const POSE = { distance: 12, azimuthDeg: 215, elevationDeg: 10 }; // az215 = rack/bike 落屏左中带（az35 下投影被右下小地图 UI 遮挡——诊断记档）
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify(POSE)})`);
  await sleep(700);
  await screenshot(`${OUT}/frames/_measure/gate-mixed-layered-empty-facility.png`);

  // 模板注入 → 重载 → openScene
  const injected = await evalJs(`(() => {
    const layer = { id: 'layer-t0265', name: '模型', visible: true, locked: false, opacity: 1, order: 0, objectIds: [] };
    const mk = (id, name, assetId, x, y, z, ry = 0, rx = 0) => ({ id, type: 'model', name, parentId: null, layerId: layer.id, visible: true, locked: false, transform: { position: { x, y, z }, rotation: { x: rx, y: ry, z: 0 }, scale: { x: 1, y: 1, z: 1 } }, properties: {}, asset: { assetId } });
    const D = Math.PI / 180;
    const objects = [
      mk('f-lamp-1', '路灯-1', 'asset_streetlamp', -9, 0.03, -2.5, 0),
      mk('f-lamp-2', '路灯-2', 'asset_streetlamp', 3, 0.03, -2.5, 0),
      mk('f-bench', '长椅', 'asset_parkbench', -1, 0.03, -2.8, -25 * D),
      mk('f-rack', '自行车架', 'asset_bike_rack', 9.5, 0.03, -2.5, -12 * D),
      mk('f-bike', '自行车-入架', 'asset_bicycle', 9.8, 0.0215, -1.963, 78 * D, 2.24 * D),
      mk('f-tree-1', '香樟-1', 'asset_tree_camphor', -7, 0, -8, 0),
      mk('f-tree-2', '香樟-2', 'asset_tree_camphor', 0, 0, -8.6, 0),
      mk('f-tree-3', '香樟-3', 'asset_tree_camphor', 7, 0, -8, 0),
    ];
    const scene = { version: '2.0', id: 'scene-t0265-facility', name: 'T026.5 设施带', environment: { preset: 'day' }, layers: [layer], objects };
    const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
    const next = [...prev.filter((t) => t.id !== '${TPL_ID}'), { id: '${TPL_ID}', name: '${TPL_NAME}', scene }];
    localStorage.setItem('t3d-editor.templates', JSON.stringify(next));
    return { objects: objects.length };
  })()`);
  await navigate(PORT);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02605fConsole = [];
    const push = (level) => (...a) => window.__t02605fConsole.push(level + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);
  const menuResult = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const findBtn = () => [...document.querySelectorAll('.ed-menu__btn')].find((b) => b.textContent.includes('文件'));
    for (let i = 0; i < 10 && !findBtn(); i++) await sleep(500);
    findBtn().click();
    await sleep(500);
    const items = () => [...document.querySelectorAll('[role="menuitem"], .ed-menu__item')];
    const sub = items().find((e) => e.textContent.includes('新建场景'));
    sub.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    sub.click();
    await sleep(500);
    const target = items().find((e) => e.textContent.includes('${TPL_NAME}'));
    if (!target) return { ok: false, step: 'template-item' };
    target.click();
    await sleep(1500);
    return { ok: true };
  })()`);

  await evalJs('window.__tree3aPerf.freezeTime(25)');
  await evalJs(`window.__tree3aPerf.view(${JSON.stringify(POSE)})`);
  await sleep(1000);
  await screenshot(`${OUT}/frames/gate-mixed-layered-facility.png`);
  const stats = await evalJs('window.__tree3aPerf.stats()');

  const cleanup = await evalJs(`(() => {
    const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
    localStorage.setItem('t3d-editor.templates', JSON.stringify(prev.filter((t) => t.id !== '${TPL_ID}')));
    return 'template-removed';
  })()`);
  const consoleNoise = await evalJs('window.__t02605fConsole');
  writeFileSync(`${OUT}/gate-mixed-facility-raw.json`, JSON.stringify({ injected, menuResult, stats, cleanup, consoleNoise }, null, 2));
  return { menuResult, stats, cleanup, consoleCount: consoleNoise.length };
};
