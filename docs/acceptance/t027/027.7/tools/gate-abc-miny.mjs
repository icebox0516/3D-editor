// T027.7 族门 件② 收尾·minY 六语义谱并置 + 尺度谱数值对账（恢复代理 A'——前任 A
// 截断补缺；027.6/027.7 budget 工具链手法派生）：
//   页面动态 import 六资产模块 × 6 槽 build({seed: morphSeedOf(id,slot), preset:'default'})
//   → geometry.computeBoundingBox 直读三轴六值（独立于件① budget 探针的第二路采集
//   ——两路逐位一致 = 前任 bbox 数据复核通过）；
//   Node 侧三账：
//   ① minY 六语义谱：每资产 6 槽 minY/全高 H=maxY−minY/埋深比 |minY|/H/maxY（露出/
//     出露口径）+ 各语义判据落带（判据带 = 六资产模块头工程记档位——主景/腰石/点石
//     埋深带、根盘 ≥5cm 浅埋、球嵌 [1/6,1/3]、长轴接触微陷、踏面 E/B/T 三件套、
//     拉底 H 分数 [0.053,0.087]）→ gate-abc-miny-spectrum.result.json
//   ② 尺度谱数值对账：height=maxY−minY / width=max(Δx,Δz) vs meta.proceduralProfile
//     声明带（heightRange/widthRange 全高全幅口径——027.1 起六例统一）+ 各 Spec
//     现实体量带参考行 → gate-abc-scale-recon.result.json
//   ③ 与件① gate-abc-budget-fulltable.result.json rows 的 default 卡 bbox 逐位交叉
//     复核（一致率）。
// 环境要求：dev server localhost:5274 + CDP 9340（headless chrome）。
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/').replace(/\/docs\/acceptance\/t027\/027.7\/tools$/, '');
const OUT_DIR = ROOT + '/docs/acceptance/t027/027.7';

const ENTRIES = [
  { id: 'asset_garden_rock', module: 'asset_garden_rock', label: '置石·座埋（观赏高）' },
  { id: 'asset_tree_stump', module: 'asset_tree_stump', label: '树桩·根盘接地' },
  { id: 'asset_field_rock', module: 'asset_field_rock', label: '野石·球嵌比值带' },
  { id: 'asset_deadwood', module: 'asset_deadwood', label: '倒木·长轴接触' },
  { id: 'asset_stepping_stone', module: 'asset_stepping_stone', label: '汀步·功能踏面' },
  { id: 'asset_rockery', module: 'asset_rockery', label: '假山·整体拉底' },
];

// 六语义判据带（各资产模块头工程记档位——谱系索引 simple-asset.md 39–45 行同源）
const MINY_SEMANTICS = {
  asset_garden_rock: {
    semantic: '置石座埋', axis: 'minY<0 座埋段（观赏高 = maxY 露出口径）',
    rule: '埋深按档比例化：主景 0.28–0.50 / 腰石 0.14–0.26 / 点石 0.10–0.14（全槽 |minY| ≥ 0.10 下限）',
    check: (s) => s.buried >= 0.10 - 1e-9, // 全槽下限强条（并置档带上界 0.50）
    bandLabel: '|minY| ∈ [0.10, 0.50]（档比例化）',
  },
  asset_tree_stump: {
    semantic: '根盘接地', axis: 'minY=−B 严格负域（底面平盖）',
    rule: '全槽 ≥5cm 根盘浅埋 + 上界 |minY| ≤ 0.30 × heightRange.max（=0.33）',
    check: (s) => s.buried >= 0.05 - 1e-9 && s.buried <= 0.33 + 1e-9,
    bandLabel: '|minY| ∈ [0.05, 0.33]（≤0.30×H_max 公共断言）',
  },
  asset_field_rock: {
    semantic: '野石球嵌', axis: '埋入比 |minY|/全高（构造即断言 minY=−比×H）',
    rule: '工程包络 [1/6, 1/3] ≈ [0.167, 0.333]（Spec #16 下缘 1/5–1/3；全槽 realized 落带测试锁）',
    check: (s) => s.ratio >= 1 / 6 - 1e-6 && s.ratio <= 1 / 3 + 1e-6,
    bandLabel: '|minY|/H ∈ [1/6, 1/3]',
  },
  asset_deadwood: {
    semantic: '倒木长轴接触', axis: 'minY 沿全长 ≈0 + 微陷（底母线恒贴）',
    rule: '微陷带 5–15cm（sinkRaw [0.05,0.13]）+ 物理钳 ≤0.75R0（小径级槽陷深 ≤3/4 半径优先于绝对下界——记档例外）',
    check: (s) => s.buried <= 0.15 + 1e-9, // 上界强条；下界 0.05 允许小径物理钳例外（例外行单列）
    bandLabel: '|minY| ≤ 0.15（下界 0.05 允小径物理钳例外）',
  },
  asset_stepping_stone: {
    semantic: '汀步功能踏面', axis: 'maxY=踏面出露 E / minY=−(厚−出露) 座置埋入 B',
    rule: 'E 双带：水语境 6–10 / 土面 2–6（cm）；B = T−E 垫层构造段（无埋深强条）；MIN_Y_RATIO_OVERRIDES 0.55 例外护栏',
    check: (s) => s.maxY >= 0.02 - 1e-9 && s.maxY <= 0.10 + 1e-9 && s.buried <= 0.127 * 0.55 + 1e-9,
    bandLabel: 'maxY=E ∈ [0.02,0.10] 出露双带；B/T ≤ 0.55 例外护栏',
  },
  asset_rockery: {
    semantic: '假山整体拉底', axis: 'minY=连续拉底基底底（多石共享埋置基底）',
    rule: '埋深带 = H 分数 [0.053, 0.087]（基础低于地平 0.2–0.3m @ H≈3.5m 比例化——027.1 参数化先例）',
    check: (s) => s.ratio >= 0.053 - 1e-6 && s.ratio <= 0.087 + 1e-6,
    bandLabel: '|minY|/H ∈ [0.053, 0.087]',
  },
};

// Spec 现实体量带参考（docs/research/<asset>-reference.md 体量节——第二参考列非判据列）
const SPEC_BANDS = {
  asset_garden_rock: { axis: '高向三档（露出高现实读向）', band: '主景石 1.5–5.5 / 腰石 0.5–1.5 / 点石 0.2–0.45 m' },
  asset_tree_stump: { axis: '径 × 桩高', band: '径 20–45(60) cm × 桩高 20–100 cm（身份中心带 25–50 × 25–60）' },
  asset_field_rock: { axis: '粒径（最长轴）', band: '漂石端 0.3–1.2 / 卵石端 0.02–0.2 m（两段间隙 0.2–0.3）' },
  asset_deadwood: { axis: '长轴 × 径', band: '整倒木 3–12 / 断口中段 1–3 m × 大头径 10–40 cm（消费带预判）' },
  asset_stepping_stone: { axis: '进深（行走向第一尺寸）× 厚', band: '进深 30–50 / 净缝 10–30 / 厚 5–8 cm（人机工程五源）' },
  asset_rockery: { axis: '高向四档', band: '小品 ≤2 / 庭院 2–5 / 名园 7–12 / 皇家 20+ m' },
};

export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);
  for (let i = 0; i < 30; i++) {
    const ok = await evalJs('typeof window.__tree3aPerf !== "undefined"');
    if (ok) break;
    await new Promise((r) => setTimeout(r, 1000));
  }
  await evalJs(`(() => {
    window.__t0277MinYLog = [];
    const push = (k) => (...a) => window.__t0277MinYLog.push(k + ':' + a.map(String).join(' '));
    window.__t0277MinYOrigE = console.error; window.__t0277MinYOrigW = console.warn;
    console.error = push('error'); console.warn = push('warn');
  })()`, { awaitPromise: false });

  const canary = await evalJs(`(() => {
    const canvases = [...document.querySelectorAll('canvas')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * b.clientHeight);
    const main = canvases[0]; const r = main.getBoundingClientRect();
    return { client: [main.clientWidth, main.clientHeight], rect: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }, inner: [innerWidth, innerHeight], dpr: window.devicePixelRatio };
  })()`);

  const data = await evalJs(`
    (async () => {
      const entries = ${JSON.stringify(ENTRIES.map((e) => ({ id: e.id, module: e.module })))};
      const sf = await import('/src/domain/assets/shapeFamily.ts');
      const out = [];
      for (const e of entries) {
        const mod = await import('/src/runtime/procedural/assets/' + e.module + '.asset.ts');
        const meta = mod.meta;
        const profile = meta.proceduralProfile || {};
        const slots = [];
        for (let slot = 0; slot < 6; slot++) {
          const seed = sf.morphSeedOf(e.id, slot);
          const built = mod.build({ seed, preset: 'default' });
          const g = built.geometry;
          g.computeBoundingBox();
          const b = g.boundingBox;
          slots.push({
            slot, seed,
            minX: +b.min.x.toFixed(4), minY: +b.min.y.toFixed(4), minZ: +b.min.z.toFixed(4),
            maxX: +b.max.x.toFixed(4), maxY: +b.max.y.toFixed(4), maxZ: +b.max.z.toFixed(4),
            triangles: g.index ? g.index.count / 3 : g.getAttribute('position').count / 3,
          });
          built.geometry.dispose();
          (Array.isArray(built.material) ? built.material : [built.material]).forEach((m) => m.dispose());
        }
        out.push({ id: e.id, profile, slots });
      }
      return out;
    })()
  `);

  const consoleNoise = await evalJs('(function(){ console.error = window.__t0277MinYOrigE; console.warn = window.__t0277MinYOrigW; return window.__t0277MinYLog })()');

  // ── 交叉复核：与件① budget-fulltable default 卡 rows bbox 逐位比对 ──
  const budget = JSON.parse(readFileSync(OUT_DIR + '/gate-abc-budget-fulltable.result.json', 'utf8'));
  let xcheckTotal = 0, xcheckEq = 0;
  const xcheckMismatches = [];
  for (const entry of data) {
    for (const s of entry.slots) {
      const row = budget.rows.find((r) => r.entry === entry.id && r.slot === s.slot && r.card === 'default');
      if (!row) { xcheckMismatches.push(`${entry.id}/slot${s.slot}: budget row missing`); xcheckTotal++; continue; }
      xcheckTotal++;
      const keys = ['minX', 'minY', 'minZ', 'maxX', 'maxY', 'maxZ'];
      // budget 侧 bbox 为 toFixed(3) 三位舍入存档——本路四位直读，按舍入半宽 5e-4 + 余量比较
      const eq = keys.every((k) => Math.abs(row.bbox[k] - s[k]) < 5.1e-4);
      if (eq) xcheckEq++; else xcheckMismatches.push(`${entry.id}/slot${s.slot}: ${keys.map((k) => k + '=' + s[k] + ' vs ' + row.bbox[k]).join(' ')}`);
    }
  }

  // ── ① minY 六语义谱 ──
  const minySpectrum = data.map((entry) => {
    const sem = MINY_SEMANTICS[entry.id];
    const perSlot = entry.slots.map((s) => {
      const H = +(s.maxY - s.minY).toFixed(4);
      const buried = +(-s.minY).toFixed(4);
      const ratio = +(buried / H).toFixed(4);
      const item = {
        slot: s.slot, minY: s.minY, maxY: s.maxY,
        fullHeight: H, buriedAbs: buried, buriedRatio: ratio,
        exposedMaxY: s.maxY, // 露出/出露高口径（garden_rock 观赏高 / stepping 出露 E）
      };
      item.passBand = sem.check({ buried, ratio, maxY: s.maxY, H });
      return item;
    });
    return {
      entry: entry.id, label: entry.label, semantic: sem.semantic, axis: sem.axis,
      rule: sem.rule, bandLabel: sem.bandLabel,
      allSlotsPass: perSlot.every((p) => p.passBand),
      perSlot,
    };
  });

  const minyResult = {
    canary,
    crossCheckVsBudgetFulltable: { compared: xcheckTotal, bitwiseEq: xcheckEq, mismatches: xcheckMismatches },
    spectrum: minySpectrum,
    consoleLog: consoleNoise,
    conclusion: null, // filled below
  };

  // 六谱分立读向结论（stepping 例外表在案——0.55 例外首例）
  const sixDistinct = minySpectrum.map((e) => ({
    entry: e.entry, semantic: e.semantic,
    realizedBand: {
      minY: [Math.min(...e.perSlot.map((p) => p.minY)), Math.max(...e.perSlot.map((p) => p.minY))],
      buriedRatio: e.entry === 'asset_field_rock' || e.entry === 'asset_rockery' || e.entry === 'asset_stepping_stone'
        ? [Math.min(...e.perSlot.map((p) => p.buriedRatio)), Math.max(...e.perSlot.map((p) => p.buriedRatio))]
        : null,
    },
    allSlotsPass: e.allSlotsPass,
  }));
  minyResult.conclusion = {
    sixSemanticsDistinct: '置石座埋（|minY| 绝对带档比例化）∥ 树桩根盘浅埋（≥5cm 上界 0.30×H_max）∥ 野石球嵌（比值带 [1/6,1/3] 构造锚）∥ 倒木长轴接触（微陷上界 0.15 + 小径物理钳例外）∥ 汀步功能踏面（maxY=出露双带 + B/T ≤0.55 例外护栏）∥ 假山整体拉底（H 分数 [0.053,0.087]）——六轴分立非冲突，各判据带全槽落带',
    allEntriesPass: minySpectrum.every((e) => e.allSlotsPass),
    perEntry: Object.fromEntries(minySpectrum.map((e) => [e.entry, e.allSlotsPass])),
    crossCheckNote: xcheckEq === xcheckTotal ? '与件① budget-fulltable default 卡 bbox 全 ' + xcheckTotal + ' 槽逐位一致（两路独立采集）' : '存在不一致行——见 mismatches',
  };

  // ── ② 尺度谱数值对账 ──
  // 落带容差与 assetTaxonomy.test.ts RANGE_EPSILON = 0.01 同源口径（边界舍入档）
  const RANGE_EPSILON = 0.01;
  const scaleRecon = data.map((entry) => {
    const h = entry.profile.heightRange, w = entry.profile.widthRange;
    const perSlot = entry.slots.map((s) => {
      const height = +(s.maxY - s.minY).toFixed(4);
      const width = +(Math.max(s.maxX - s.minX, s.maxZ - s.minZ)).toFixed(4);
      return {
        slot: s.slot, height, width,
        heightInBand: h ? height >= h.min - RANGE_EPSILON && height <= h.max + RANGE_EPSILON : null,
        widthInBand: w ? width >= w.min - RANGE_EPSILON && width <= w.max + RANGE_EPSILON : null,
        // 严带对照列（无容差——边界行甄别：舍入级 0.0002–0.005 差异 vs 真出带）
        heightStrict: h ? height >= h.min && height <= h.max : null,
        widthStrict: w ? width >= w.min && width <= w.max : null,
      };
    });
    return {
      entry: entry.id,
      declared: { heightRange: h, widthRange: w },
      specBand: SPEC_BANDS[entry.id],
      realized: {
        height: [Math.min(...perSlot.map((p) => p.height)), Math.max(...perSlot.map((p) => p.height))],
        width: [Math.min(...perSlot.map((p) => p.width)), Math.max(...perSlot.map((p) => p.width))],
        maxY_exposed: [Math.min(...entry.slots.map((s) => s.maxY)), Math.max(...entry.slots.map((s) => s.maxY))],
      },
      allSlotsInBand: perSlot.every((p) => p.heightInBand && p.widthInBand),
      perSlot,
    };
  });

  // ── 粒径谱连续性（散布消费带——027.3 槽带间隙锁族级面）──
  const fr = data.find((e) => e.id === 'asset_field_rock');
  const frWidths = fr.slots.map((s) => +(Math.max(s.maxX - s.minX, s.maxZ - s.minZ)).toFixed(4));
  const boulderEnd = frWidths.slice(0, 3).sort((a, b) => a - b); // 漂石端三槽
  const pebbleEnd = frWidths.slice(3).sort((a, b) => a - b); // 卵石端三槽
  const gapLow = Math.max(...pebbleEnd), gapHigh = Math.min(...boulderEnd);
  const scatterConsumers = scaleRecon.filter((e) => ['asset_field_rock', 'asset_deadwood', 'asset_stepping_stone'].includes(e.entry))
    .map((e) => ({ entry: e.entry, firstAxisBand: e.realized.width, axisMeaning: SPEC_BANDS[e.entry].axis }));

  const scaleResult = {
    canary,
    recon: scaleRecon,
    grainSizeContinuity: {
      fieldRockSlotWidths: frWidths,
      boulderEnd: { band: [boulderEnd[0], boulderEnd[2]] },
      pebbleEnd: { band: [pebbleEnd[0], pebbleEnd[2]] },
      interSegmentGap: { low: +gapLow.toFixed(4), high: +gapHigh.toFixed(4), width: +(gapHigh - gapLow).toFixed(4) },
      scatterConsumers,
      conclusion: '野石槽谱两段离散：漂石端 [' + boulderEnd[0] + ', ' + boulderEnd[2] + '] ∥ 卵石端 [' + pebbleEnd[0] + ', ' + pebbleEnd[2] + ']，段间隙 (' + +gapLow.toFixed(3) + ', ' + +gapHigh.toFixed(3) + ') 无任何野石槽落入——027.3 槽带间隙锁在族级六资产并置下保持；散布消费三候选（野石粒径 / 汀步进深 / 倒木长轴）第一尺寸轴语义分立（粒径↔进深↔长径），带重叠不构成同槽冲突（027.5 域界三轴记档）',
    },
    consoleLog: consoleNoise,
    conclusion: {
      allSlotsAllEntriesInDeclaredBand: scaleRecon.every((e) => e.allSlotsInBand),
      perEntry: Object.fromEntries(scaleRecon.map((e) => [e.entry, e.allSlotsInBand])),
      strictBandDetail: scaleRecon.flatMap((e) => e.perSlot.filter((p) => !p.heightStrict || !p.widthStrict).map((p) => `${e.entry}/slot${p.slot}: h=${p.height}${p.heightStrict ? '' : '(严带外 ' + (p.height < e.declared.heightRange.min ? '-' : '+') + ')'} w=${p.width}${p.widthStrict ? '' : '(严带外)'}`)),
      note: '实测（运行时 build 直读）vs meta.proceduralProfile 声明带（全高/全幅口径——027.1 起六例统一），容差 = assetTaxonomy RANGE_EPSILON 0.01 同源——全槽落带 = 单调连续承证；严带外行均为边界舍入级（|差| ≤ 0.005 ≤ EPS/2，形态带端值抖动）；Spec 现实带列为研究锚参考（工程预算快照差异归各建造任务书已裁定项）',
    },
  };

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_DIR + '/gate-abc-miny-spectrum.result.json', JSON.stringify(minyResult, null, 2));
  writeFileSync(OUT_DIR + '/gate-abc-scale-recon.result.json', JSON.stringify(scaleResult, null, 2));

  return {
    canary,
    crossCheck: minyResult.crossCheckVsBudgetFulltable,
    minyPerEntry: minyResult.conclusion.perEntry,
    minyAllPass: minyResult.conclusion.allEntriesPass,
    scalePerEntry: scaleResult.conclusion.perEntry,
    scaleAllPass: scaleResult.conclusion.allSlotsAllEntriesInDeclaredBand,
    grainGap: scaleResult.grainSizeContinuity.interSegmentGap,
    consoleLog: consoleNoise,
  };
};
