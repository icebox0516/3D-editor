// T026.5 临时诊断：openScene 后图层面板 DOM 状态读取（rack 缺失疑点定位——只读不落盘）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5272');
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`(() => {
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
    const next = [...prev.filter((t) => t.id !== 't0265-layered'), { id: 't0265-layered', name: 'T026.5分层混植', scene }];
    localStorage.setItem('t3d-editor.templates', JSON.stringify(next));
    return 'injected';
  })()`);
  await navigate('http://localhost:5272');
  await sleep(3500);
  const menu = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const findBtn = () => [...document.querySelectorAll('.ed-menu__btn')].find((b) => b.textContent.includes('文件'));
    for (let i = 0; i < 10 && !findBtn(); i++) await sleep(500);
    findBtn().click(); await sleep(500);
    const items = () => [...document.querySelectorAll('[role="menuitem"], .ed-menu__item')];
    const sub = items().find((e) => e.textContent.includes('新建场景'));
    sub.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true })); sub.click(); await sleep(500);
    const target = items().find((e) => e.textContent.includes('T026.5分层混植'));
    if (!target) return { ok: false, step: 'tpl' };
    target.click(); await sleep(1500);
    return { ok: true };
  })()`);
  await sleep(500);
  const domState = await evalJs(`(() => {
    const all = document.body.innerText.split('\\n').map((l) => l.trim()).filter((l) => /自行车|香樟|路灯|长椅|模型/.test(l)).slice(0, 30);
    return { all };
  })()`);
  const consoleProbe = await evalJs(`(() => {
    // stats 三角账：8 对象期望总 tri（含影 pass 近似 2×）：lamp 328×2 + bench ? + rack 1084×2? + bicycle 2228×2 + camphor
    return window.__tree3aPerf.stats();
  })()`);
  await evalJs(`(() => {
    const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
    localStorage.setItem('t3d-editor.templates', JSON.stringify(prev.filter((t) => t.id !== 't0265-layered')));
    return 'cleaned';
  })()`);
  return { menu, domState, stats: consoleProbe };
};
