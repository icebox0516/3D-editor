// T027.7 族门件④ 混植检视取证（spine §5 七件套之四——检视口径非性能口径）：
//   ① 树石混植语境横照（epic Requirements 点名）：香樟树冠线背景 + 六自然小物分层组景
//      ——园林语义读向（树冠线 vs 石组带分层可辨）+ 接地信任行核查（026.5 件④ 口径）
//   ② 六资产域界并置帧：石轴四分同帧（置石∥野石∥汀步成链∥假山）+ 木轴两分同帧
//      （树桩竖∥倒木躺）——每资产代表槽（含 slot0 锚点），同机位同光照 + DOM 语义轴标注
//   ③ 人锚尺度横照：六资产 + people_standing（1.68m 锚）一字 lineup——跨粒径谱
//      0.06m 汀步 → 4.6m 假山无玩具/巨人感
// 方法：026.5 gate-mixed-layered.mjs 模板链派生（localStorage 模板注入 → 重载 →
// 文件→新建场景▾→模板项 openScene）；空参照帧同机位先拍（掩码测量基）。种子 = 每槽
// 最小种子（shapeSlotOf 扫描——027.5 step4-prep 同法，路由资产无关恒同表）。
// 机位口径沿 027.2 O-1 协议：view → freezeTime(25)；DOM 标签投影定位（projector 数学）。
// 环境要求：dev server localhost:5275 + CDP 9341；stdout 纯 JSON、进度走 stderr。
import { writeFileSync, mkdirSync } from 'node:fs';
import { camera } from './gate-mixed-projector.mjs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT = ROOT + '/docs/acceptance/t027/027.7';
const FRAMES = OUT + '/frames';
const PORT = 'http://localhost:5275';

const GR = 'asset_garden_rock', TS = 'asset_tree_stump', FR = 'asset_field_rock',
      DW = 'asset_deadwood', SS = 'asset_stepping_stone', RK = 'asset_rockery',
      CAM = 'asset_tree_camphor', P = 'asset_people_standing', OPH = 'asset_herb_ophiopogon';

const D = Math.PI / 180;
const Y0 = 0.03; // MODEL_BASE_HEIGHT（产品链五路落点同源——026.5 同款）

/** 对象定义：slot = 形态槽（seed = 每槽最小种子，路由资产无关）；无 slot = 缺省路径（slot0） */
const mk = (id, name, assetId, x, z, { ry = 0, slot = null } = {}) => ({
  id, name, type: 'model', parentId: null, layerId: 'layer-t0277', visible: true, locked: false,
  transform: { position: { x, y: Y0, z }, rotation: { x: 0, y: ry * D, z: 0 }, scale: { x: 1, y: 1, z: 1 } },
  properties: {}, asset: slot === null ? { assetId } : { assetId, seed: '__SEED_SLOT' + slot + '__' },
});

// ── 场景 T：树石混植语境横照（分层园林组景）────────────────────────────────────
const treestone = [
  // 背景树冠线：香樟 ×3（缺省路径 slot0）
  mk('t-cam-1', '香樟-1', CAM, -8, -10), mk('t-cam-2', '香樟-2', CAM, 0, -11), mk('t-cam-3', '香樟-3', CAM, 8, -10),
  // 中景石组带：假山主景（群峰环抱式 slot2）+ 置石组（主景石 slot0 + 腰石 slot2）
  mk('t-rk', '假山', RK, -4, -4, { slot: 2 }),
  mk('t-gr-0', '置石-主景', GR, 3.5, -3.5, { ry: 25, slot: 0 }),
  mk('t-gr-2', '置石-腰石', GR, 5.4, -2.0, { ry: -15, slot: 2 }),
  // 草坪散布野石：缀石 slot0 + 圆砾 slot4 + 卵石 slot3
  mk('t-fr-0', '野石-缀石', FR, -4.6, -0.8, { ry: 40, slot: 0 }),
  mk('t-fr-4', '野石-圆砾', FR, -1.9, 3.9, { slot: 4 }),
  mk('t-fr-3', '野石-卵石', FR, -4.3, 4.4, { slot: 3 }),
  // 前景汀步链 ×5（slot0 水汀步常规大石，0.65m 中心距）
  ...[-3.0, -2.35, -1.7, -1.05, -0.4].map((x, i) => mk('t-ss-' + i, '汀步-' + (i + 1), SS, x, 3, { slot: 0 })),
  // 木轴：树桩竖（坐凳桩 slot0 + 萌蘖桩 slot5）+ 倒木躺（整倒木 slot0 + 截段 slot3）
  mk('t-ts-0', '树桩-坐凳', TS, 6.2, 2.6, { ry: 20, slot: 0 }),
  mk('t-ts-5', '树桩-萌蘖', TS, 7.4, 1.0, { ry: -30, slot: 5 }),
  mk('t-dw-0', '倒木-整木', DW, 0.6, -0.2, { ry: 25, slot: 0 }),
  mk('t-dw-3', '倒木-截段', DW, 3.0, 0.9, { ry: -10, slot: 3 }),
  // 地被语境：麦冬 ×2（贴边）
  mk('t-oph-1', '麦冬-1', OPH, -6.5, 1.5), mk('t-oph-2', '麦冬-2', OPH, 2.2, 4.6),
];

// ── 场景 D1：石轴四分同帧（置石∥野石∥汀步成链∥假山）────────────────────────
const domainsStone = [
  mk('d1-gr', '置石（观赏）', GR, -12, 0, { ry: 20, slot: 0 }),
  mk('d1-fr-0', '野石-缀石', FR, -4.5, 0.4, { ry: 15, slot: 0 }),
  mk('d1-fr-1', '野石-缀石', FR, -3.6, -0.5, { ry: -25, slot: 0 }),
  mk('d1-fr-2', '野石-缀石', FR, -5.2, -0.6, { ry: 50, slot: 0 }),
  ...[2.0, 2.65, 3.3, 3.95].map((x, i) => mk('d1-ss-' + i, '汀步-' + (i + 1), SS, x, 0, { slot: 0 })),
  mk('d1-rk', '假山（构筑）', RK, 11, -0.5, { slot: 0 }),
];

// ── 场景 D2：木轴两分同帧（树桩竖∥倒木躺）────────────────────────────────────
const domainsWood = [
  mk('d2-ts-0', '树桩-坐凳', TS, -4.0, 0, { ry: 15, slot: 0 }),
  mk('d2-ts-4', '树桩-高桩撕裂', TS, -1.6, 0.3, { ry: -20, slot: 4 }),
  mk('d2-dw-0', '倒木-整木', DW, 1.8, -0.2, { ry: 20, slot: 0 }),
  mk('d2-dw-3', '倒木-截段', DW, 4.6, 0.5, { ry: -15, slot: 3 }),
];

// ── 场景 H：人锚尺度横照（一字 lineup，跨粒径谱）──────────────────────────────
const humanScale = [
  mk('h-rk', '假山', RK, -9, 0, { slot: 0 }),
  mk('h-gr', '置石', GR, -4.5, 0, { ry: 20, slot: 0 }),
  mk('h-dw', '倒木', DW, -1.8, 0, { slot: 0 }),
  mk('h-p', '人物锚', P, 0, 0, { ry: 180 }),
  mk('h-ts', '树桩', TS, 1.8, 0, { ry: 10, slot: 0 }),
  mk('h-fr', '野石', FR, 3.6, 0, { slot: 0 }),
  mk('h-ss-0', '汀步-1', SS, 5.4, 0, { slot: 0 }),
  mk('h-ss-1', '汀步-2', SS, 6.0, 0, { slot: 0 }),
];

// ── 机位与标注（DOM 标签世界锚点：标签文字 + 世界坐标 + 顶高占位〔capture 后几何实测回填〕）──
const SCENES = [
  {
    id: 'treestone', tplName: 'T027.7树石混植', objects: treestone,
    shots: [
      { tag: 'az35', distance: 30, azimuthDeg: 35, elevationDeg: 14, file: 'gate-mixed-treestone.png',
        labels: [
          { text: '树冠线（香樟背景层）', wx: -8, wz: -10, wh: 9.5, dy: -14 },
          { text: '石组带（假山·置石·野石中景层）', wx: -4, wz: -4, wh: 3.2, dy: -14 },
          { text: '前景（汀步链·树桩·倒木）', wx: -1, wz: 3, wh: 0.5, dy: 30 },
        ] },
      { tag: 'az90', distance: 32, azimuthDeg: 90, elevationDeg: 10, file: 'gate-mixed-treestone-side.png' },
      { tag: 'near', distance: 13, azimuthDeg: 35, elevationDeg: 8, file: 'gate-mixed-treestone-near.png' },
    ],
  },
  {
    id: 'domains-stone', tplName: 'T027.7石轴四分', objects: domainsStone,
    shots: [
      { tag: 'az35', distance: 30, azimuthDeg: 35, elevationDeg: 14, file: 'gate-mixed-domains-stone.png',
        labels: [
          { text: '置石 garden_rock（观赏）', wx: -12, wz: 0, wh: 2.8, dy: -12 },
          { text: '野石 field_rock（散布）', wx: -4.4, wz: 0, wh: 0.6, dy: -12 },
          { text: '汀步链 stepping_stone（功能）', wx: 3, wz: 0, wh: 0.15, dy: -12 },
          { text: '假山 rockery（构筑）', wx: 11, wz: -0.5, wh: 4.4, dy: -12 },
        ] },
      { tag: 'az90', distance: 30, azimuthDeg: 90, elevationDeg: 12, file: 'gate-mixed-domains-stone-side.png' },
    ],
  },
  {
    id: 'domains-wood', tplName: 'T027.7木轴两分', objects: domainsWood,
    shots: [
      { tag: 'az35', distance: 12, azimuthDeg: 35, elevationDeg: 18, file: 'gate-mixed-domains-wood.png',
        labels: [
          { text: '树桩竖（断面顶）', wx: -2.8, wz: 0.1, wh: 1.0, dy: -12 },
          { text: '倒木躺（长轴贴地）', wx: 3.2, wz: 0.1, wh: 0.4, dy: -12 },
        ] },
      { tag: 'az90', distance: 12, azimuthDeg: 90, elevationDeg: 14, file: 'gate-mixed-domains-wood-side.png' },
    ],
  },
  {
    id: 'human-scale', tplName: 'T027.7人锚尺度', objects: humanScale,
    shots: [
      { tag: 'az90', distance: 17, azimuthDeg: 90, elevationDeg: 8, file: 'gate-mixed-human-scale.png',
        labels: [
          { text: '假山 4.6m 级', wx: -9, wz: 0, wh: 4.4, dy: -12 },
          { text: '置石 2-3m', wx: -4.5, wz: 0, wh: 2.6, dy: -12 },
          { text: '倒木', wx: -1.8, wz: 0, wh: 0.45, dy: -12 },
          { text: '人 1.68m 锚', wx: 0, wz: 0, wh: 1.68, dy: -12 },
          { text: '树桩', wx: 1.8, wz: 0, wh: 0.45, dy: -12 },
          { text: '野石', wx: 3.6, wz: 0, wh: 0.45, dy: -12 },
          { text: '汀步 6-9cm', wx: 5.7, wz: 0, wh: 0.15, dy: -12 },
        ] },
      { tag: 'az35', distance: 17, azimuthDeg: 35, elevationDeg: 10, file: 'gate-mixed-human-scale-az35.png' },
    ],
  },
];

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  const progress = (m) => console.error('[mixed] ' + m);
  await navigate(PORT);
  await setViewport(1920, 1080);
  await sleep(3500);
  await evalJs(`localStorage.removeItem('t3d-editor.asset-presets'); localStorage.removeItem('t3d-editor.templates'); 'ls-cleared'`);
  await navigate(PORT);
  await sleep(3500);
  await evalJs(`(() => {
    window.__t02707mConsole = [];
    const push = (l) => (...a) => window.__t02707mConsole.push(l + ':' + a.map(String).join(' '));
    console.error = push('error'); console.warn = push('warn');
    return 'collector-on';
  })()`);

  const log = {};

  // ── 金丝雀：canvas 拓扑（首位主视口）+ __tree3aPerf 就绪 ─────────────────────
  log.canary = await evalJs(`(() => {
    const cs = [...document.querySelectorAll('canvas')];
    const c = document.querySelector('canvas');
    const r = c.getBoundingClientRect();
    const gl = document.createElement('canvas').getContext('webgl2');
    return { canvases: cs.map((x) => [x.width, x.height, x.clientWidth, x.clientHeight]),
             rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
             viewport: [window.innerWidth, window.innerHeight], webgl2: !!gl,
             hasPerf: typeof window.__tree3aPerf?.place === 'function' };
  })()`);
  if (log.canary.rect.w < 800 || log.canary.rect.h < 600) throw new Error('canary failed: main canvas not dominant ' + JSON.stringify(log.canary));
  const GEOM = { x: log.canary.rect.x, y: log.canary.rect.y, w: log.canary.rect.w, h: log.canary.rect.h };
  writeFileSync(OUT + '/gate-mixed-canvas.json', JSON.stringify(GEOM, null, 2));
  progress('canvas geom ' + JSON.stringify(GEOM));
  for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);
  if ((await evalJs(`typeof window.__tree3aPerf`)) !== 'object') throw new Error('__tree3aPerf not ready');

  // ── 槽种子表（每槽最小种子——shapeSlotOf 扫描，size 6）+ 布局用 (资产,槽) 几何 spec 实测 ──
  const WANT = { [GR]: [0, 2], [TS]: [0, 4, 5], [FR]: [0, 3, 4], [DW]: [0, 3], [SS]: [0], [RK]: [0, 2], [CAM]: [0], [P]: [0], [OPH]: [0] };
  const seedSpec = await evalJs(`(async () => {
    const sf = await import('/src/domain/assets/shapeFamily.ts');
    const first = {};
    for (let s = 1; s < 200000; s++) { const k = sf.shapeSlotOf(s, 6); if (first[k] === undefined) first[k] = s; if (Object.keys(first).length === 6) break; }
    const want = ${JSON.stringify(WANT)};
    const spec = {};
    for (const [id, slots] of Object.entries(want)) {
      const m = await import('/src/runtime/procedural/assets/' + id + '.asset.ts');
      const size = m.meta?.shapeFamily?.size ?? 1;
      const row = { size, slots: {} };
      for (const slot of slots) {
        const src = m.build({ seed: sf.morphSeedOf(id, slot) });
        const g = src.geometry; g.computeBoundingBox();
        const bb = g.boundingBox;
        row.slots[slot] = {
          tri: Math.round((g.index ? g.index.count : g.attributes.position.count) / 3),
          minY: +bb.min.y.toFixed(3), maxY: +bb.max.y.toFixed(3),
          spanX: +(bb.max.x - bb.min.x).toFixed(3), spanZ: +(bb.max.z - bb.min.z).toFixed(3),
        };
        g.dispose(); (Array.isArray(src.material) ? src.material : [src.material]).forEach((x) => x.dispose());
      }
      spec[id] = row;
    }
    return { first, spec };
  })()`);
  log.seedFirst = seedSpec.first;
  log.geoSpec = seedSpec.spec;

  // 布局种子回填：__SEED_SLOTn__ → first[n] 实数（页内注入前字符串替换）
  const materialize = (objects) => objects.map((o) => {
    const a = { ...o.asset };
    if (typeof a.seed === 'string') {
      const m = /^__SEED_SLOT(\d+)__$/.exec(a.seed);
      a.seed = seedSpec.first[m[1]];
    }
    return { ...o, asset: a };
  });

  const pressView = (p) => evalJs(`window.__tree3aPerf.view(${JSON.stringify(p)})`);

  // ── 空参照帧：全部唯一机位（注入前默认空场景）────────────────────────────────
  await evalJs(`window.__tree3aPerf.freezeTime(25)`);
  const allPoses = [...new Set(SCENES.flatMap((s) => s.shots.map((sh) => sh.tag + '|' + sh.distance + '|' + sh.azimuthDeg + '|' + sh.elevationDeg)))];
  mkdirSync(FRAMES + '/_refs', { recursive: true });
  for (const pose of allPoses) {
    const [tag, distance, azimuthDeg, elevationDeg] = pose.split('|');
    await pressView({ distance: +distance, azimuthDeg: +azimuthDeg, elevationDeg: +elevationDeg });
    await sleep(800);
    await screenshot(`${FRAMES}/_refs/ref-${tag}-${distance}-${azimuthDeg}-${elevationDeg}.png`);
  }
  progress('empty refs done: ' + allPoses.length);

  // ── 逐场景：模板注入 → 重载 → openScene 菜单链 → 取景拍帧 + stats ─────────────
  log.scenes = {};
  for (const scene of SCENES) {
    const TPL_ID = 't0277-' + scene.id, TPL_NAME = scene.tplName;
    const objs = materialize(scene.objects);
    const injected = await evalJs(`(() => {
      const layer = { id: 'layer-t0277', name: '模型', visible: true, locked: false, opacity: 1, order: 0, objectIds: [] };
      const scn = { version: '2.0', id: 'scene-t0277-${scene.id}', name: ${JSON.stringify(TPL_NAME)},
                    environment: { preset: 'day' }, layers: [layer], objects: ${JSON.stringify(objs)} };
      const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
      const next = [...prev.filter((t) => t.id !== '${TPL_ID}'), { id: '${TPL_ID}', name: ${JSON.stringify(TPL_NAME)}, scene: scn }];
      localStorage.setItem('t3d-editor.templates', JSON.stringify(next));
      return { objects: scn.objects.length };
    })()`);
    await navigate(PORT);
    await sleep(3500);
    await evalJs(`(() => {
      window.__t02707mConsole = window.__t02707mConsole || [];
      const push = (l) => (...a) => window.__t02707mConsole.push(l + ':' + a.map(String).join(' '));
      console.error = push('error'); console.warn = push('warn');
      return 'collector-2';
    })()`);
    for (let i = 0; i < 40 && (await evalJs(`typeof window.__tree3aPerf`)) !== 'object'; i++) await sleep(500);

    const menuResult = await evalJs(`(async () => {
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const findBtn = () => [...document.querySelectorAll('.ed-menu__btn')].find((b) => b.textContent.includes('文件'));
      for (let i = 0; i < 10 && !findBtn(); i++) await sleep(500);
      const fileBtn = findBtn();
      if (!fileBtn) return { ok: false, step: 'file-btn' };
      fileBtn.click(); await sleep(500);
      const items = () => [...document.querySelectorAll('[role="menuitem"], .ed-menu__item')];
      const sub = items().find((e) => e.textContent.includes('新建场景'));
      if (!sub) return { ok: false, step: 'submenu-trigger' };
      sub.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true })); sub.click(); await sleep(500);
      const target = items().find((e) => e.textContent.includes('${TPL_NAME}'));
      if (!target) return { ok: false, step: 'template-item', count: items().length };
      target.click(); await sleep(1800);
      return { ok: true, step: 'clicked' };
    })()`);
    if (!menuResult.ok) throw new Error('openScene menu failed for ' + scene.id + ': ' + JSON.stringify(menuResult));

    await evalJs(`window.__tree3aPerf.freezeTime(25)`);
    const frames = {};
    for (const sh of scene.shots) {
      await pressView({ distance: sh.distance, azimuthDeg: sh.azimuthDeg, elevationDeg: sh.elevationDeg });
      await sleep(1100);
      // DOM 语义轴标签（projector 数学定位——世界锚点投影到页面坐标）
      if (sh.labels) {
        const cam = camera({ distance: sh.distance, azimuthDeg: sh.azimuthDeg, elevationDeg: sh.elevationDeg },
                           { CX0: GEOM.x, CY0: GEOM.y, CW: GEOM.w, CH: GEOM.h });
        const labels = sh.labels.map((l) => {
          const p = cam.project([l.wx, l.wh, l.wz]);
          return { text: l.text, x: Math.round(p.x), y: Math.round(p.y) + l.dy };
        });
        await evalJs(`(() => {
          document.querySelectorAll('.t0277-label').forEach((e) => e.remove());
          const host = document.createElement('div');
          host.className = 't0277-label';
          host.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:99999;';
          host.innerHTML = ${JSON.stringify(labels)}.map((l) =>
            '<div style="position:absolute;left:' + l.x + 'px;top:' + l.y + 'px;transform:translate(-50%,0);font:600 15px/1.3 system-ui,sans-serif;color:#fff;background:rgba(20,30,40,.62);padding:3px 8px;border-radius:4px;white-space:nowrap;">' + l.text + '</div>').join('');
          document.body.appendChild(host);
          return 'labels-on:' + ${JSON.stringify(labels.length)};
        })()`);
        await sleep(250);
      }
      await screenshot(`${FRAMES}/${sh.file}`);
      if (sh.labels) await evalJs(`document.querySelectorAll('.t0277-label').forEach((e) => e.remove()); 'labels-off'`);
      frames[sh.tag] = { pose: { distance: sh.distance, azimuthDeg: sh.azimuthDeg, elevationDeg: sh.elevationDeg },
                         stats: await evalJs(`window.__tree3aPerf.stats()`), file: sh.file };
    }

    // 模板清理（不留跨会话残留）
    const cleanup = await evalJs(`(() => {
      const prev = JSON.parse(localStorage.getItem('t3d-editor.templates') || '[]');
      localStorage.setItem('t3d-editor.templates', JSON.stringify(prev.filter((t) => t.id !== '${TPL_ID}')));
      return 'template-removed';
    })()`);
    log.scenes[scene.id] = { injected, menuResult, frames, cleanup,
      layout: objs.map((o) => ({ id: o.id, asset: o.asset.assetId, seed: o.asset.seed ?? null, pos: o.transform.position, ryDeg: +(o.transform.rotation.y / D).toFixed(1) })) };
    progress(scene.id + ' done: ' + Object.keys(frames).map((k) => frames[k].stats.drawCalls + 'dc').join('/'));
  }

  await evalJs(`window.__tree3aPerf.unfreezeTime()`);
  const consoleRaw = await evalJs('window.__t02707mConsole');
  log.consoleRaw = consoleRaw || [];
  writeFileSync(OUT + '/gate-mixed-capture-raw.json', JSON.stringify(log, null, 2));
  const errs = log.consoleRaw.filter((l) => l.startsWith('error:')), warns = log.consoleRaw.filter((l) => l.startsWith('warn:'));
  writeFileSync(OUT + '/gate-mixed-console-error.txt', errs.join('\n') + (errs.length ? '\n' : ''));
  writeFileSync(OUT + '/gate-mixed-console-warn.txt', warns.join('\n') + (warns.length ? '\n' : ''));
  return { canary: { rect: GEOM, canvases: log.canary.canvases.length, webgl2: log.canary.webgl2 },
           seedFirst: log.seedFirst,
           scenes: Object.fromEntries(Object.entries(log.scenes).map(([k, v]) => [k, { menuOk: v.menuResult.ok, files: Object.values(v.frames).map((f) => f.file), stats: Object.fromEntries(Object.entries(v.frames).map(([t, f]) => [t, { dc: f.stats.drawCalls, tri: f.stats.triangles }])) }])),
           consoleCounts: { error: errs.length, warn: warns.length, raw: log.consoleRaw.length } };
};
