// T015.10 族门 ③-b A1 levels 正交机位探针（族门新探针——九员沿承项收口）：
// 逐成员 mountLevels（slot-0 同 seed 三档 high/mid/low 沿 X 一字排开）+
// **正交等距机位帧** + 双源量测：
//   ① 几何同源实数（页面动态 import 直读——012.5/014.13 轻量手法）：三档 default 卡
//      geometry bbox h/xExt/zExt → mid/high span 比 + lowH/lowW 比率（herb 档间
//      比率带口径 = herb-engineering-baseline.json spanRatio——对比记档）；
//   ② 像素量测（真帧）：**az90 broadside + el0** 正交等效机位（**记档偏差**：任务书
//      简报 az0 按家族 placeCamera 公式 = 相机落 +X 轴——沿排行深度堆叠、三档无法
//      横排同框；「消除 az35 透视不均」的实质 = 行向正交 + 等距，故取 az90〔相机
//      +Z 正对排，high 左/mid 中/low 右〕+ el0〔真高无透视缩短〕；透视残差对称
//      ~1-2%（±s vs 0 距差 d/√(d²+s²)），量测以比率承重不受影响）；
//      setSunShadow(false) 摘地面投影 → mount 帧 vs unmount 空场帧差分 →
//      列直方图三簇分段 → 逐簇像素 bbox w/h + 比率（几何实数交叉验证）。
// 同时覆盖 D3：iris Low 壳「密实圆丘 vs 放射剪影」单帧观感判读（viewLevel low 主距档）。
// 距离 = 各成员 Stage 源码 LEVELS_VIEW_DISTANCE；间距 = LEVELS_DEFAULT_SPACING（mountLevels 缺省同值）。
// 环境要求：dev server localhost:5173 + CDP 9333；stdout → ortho-levels-frames-log.json。
const OUT = 'docs/procedural-assets/probes/herb/out';

// Stage 源码常量实测：LEVELS_VIEW_DISTANCE / LEVELS_DEFAULT_SPACING（{sp}Stage.ts）
const MEMBERS = {
  iris: { lvDist: 3, spacing: 1 },
  hemerocallis: { lvDist: 3.5, spacing: 1.2 },
  ophiopogon: { lvDist: 1.8, spacing: 0.6 },
  hosta: { lvDist: 3.5, spacing: 1.1 },
  zephyranthes: { lvDist: 1.5, spacing: 0.5 },
  hylotelephium: { lvDist: 2, spacing: 0.7 },
  miscanthus: { lvDist: 6, spacing: 2 },
  coreopsis: { lvDist: 2.5, spacing: 0.8 },
  cosmos: { lvDist: 3.0, spacing: 0.95 },
};
const members = Object.keys(MEMBERS);

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t01510logo = [];
      const push = (kind) => (...args) => window.__t01510logo.push(kind + ':' + args.map(String).join(' '));
      window.__t01510oErr = console.error; window.__t01510oWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const log = { pose: 'az90 broadside / el0（正交等效——az0 沿排行堆叠不可同框，偏差记档见脚本头注）', members: {} };

  // 句柄就位
  for (const m of members) {
    for (let i = 0; i < 40 && (await evalJs(`typeof window.__${m}`)) !== 'object'; i++) await sleep(500);
  }
  log.canary = await evalJs(`(function () {
    const canvases = [...document.querySelectorAll('canvas')].map((c) => ({ w: c.clientWidth, h: c.clientHeight }));
    const main = canvases.slice().sort((a, b) => b.w * b.h - a.w * a.h)[0] || null;
    return { handlesReady: ${JSON.stringify(members)}.every((m) => typeof window['__' + m] === 'object'), main };
  })()`);

  // ── ① 几何同源实数（动态 import 直读——无渲染参与）──
  log.geometry = await evalJs(`
    (async () => {
      const { mulberry32 } = await import('/src/core/random.ts');
      const { morphSeedOf } = await import('/src/domain/assets/shapeFamily.ts');
      const members = ${JSON.stringify(MEMBERS)};
      const out = {};
      for (const sp of Object.keys(members)) {
        const assetId = 'asset_herb_' + sp;
        const cap = s => s[0].toUpperCase() + s.slice(1);
        const geoMod = await import('/src/runtime/procedural/tree/' + sp + '/' + sp + 'Geometry.ts');
        const seed0 = morphSeedOf(assetId, 0);
        const levels = {};
        for (const lv of ['high', 'mid', 'low']) {
          const built = geoMod['build' + cap(sp) + 'Geometry'](mulberry32(seed0), undefined, lv, 'default');
          const g = built.geometry;
          g.computeBoundingBox();
          const bb = g.boundingBox;
          levels[lv] = {
            h: +(bb.max.y - bb.min.y).toFixed(3),
            xExt: +(bb.max.x - bb.min.x).toFixed(3),
            zExt: +(bb.max.z - bb.min.z).toFixed(3),
          };
          g.dispose();
        }
        const r = (a, b) => +(a / b).toFixed(3);
        out[sp] = {
          levels,
          span: {
            midSpanX: r(levels.mid.xExt, levels.high.xExt), midSpanZ: r(levels.mid.zExt, levels.high.zExt),
            midSpanY: r(levels.mid.h, levels.high.h),
            lowH: r(levels.low.h, levels.high.h),
            lowW: r(Math.max(levels.low.xExt, levels.low.zExt), Math.max(levels.high.xExt, levels.high.zExt)),
          },
        };
      }
      return out;
    })()
  `);

  // ── ② 正交等效帧 + 空场差分底片（shadow off 摘投影）──
  await evalJs('window.__tree3aPerf.setSunShadow(false)');
  for (const m of members) {
    const { lvDist } = MEMBERS[m];
    await evalJs(`window.__${m}.mountLevels({ slot: 0 })`);
    await evalJs(`window.__${m}.freezeTime()`);
    await evalJs(`window.__${m}.viewLevels({ distance: ${lvDist}, azimuthDeg: 90, elevationDeg: 0 })`);
    await sleep(1400);
    await screenshot(`${OUT}/frames/ortho-levels-${m}.png`);
    const levelsStats = await evalJs(`window.__${m}.stats()`);
    await evalJs(`window.__${m}.unmount()`);
    await sleep(400);
    // 空场同位姿（viewLevels 未挂时按组位回退 (0,0)——同 pose 复算）
    await evalJs(`window.__${m}.viewLevels({ distance: ${lvDist}, azimuthDeg: 90, elevationDeg: 0 })`);
    await sleep(900);
    await screenshot(`${OUT}/frames/ortho-empty-${m}.png`);
    log.members[m] = { viewDistance: lvDist, levelsStats };
  }

  // ── D3 iris Low 壳观感单帧（主距档 az35/el8 家族协议机位）──
  await evalJs('window.__tree3aPerf.setSunShadow(true)');
  await evalJs('window.__iris.mountLevels({ slot: 0 })');
  await evalJs('window.__iris.freezeTime()');
  await evalJs('window.__iris.viewLevel("low", { distance: 3, azimuthDeg: 35, elevationDeg: 8 })');
  await sleep(1400);
  await screenshot(`${OUT}/frames/iris-low-d3.png`);
  log.irisLowD3 = await evalJs('window.__iris.stats()');
  await evalJs('window.__iris.unmount()');

  log.console = await evalJs('(function(){ console.error = window.__t01510oErr; console.warn = window.__t01510oWarn; return window.__t01510logo })()');
  return log;
};
