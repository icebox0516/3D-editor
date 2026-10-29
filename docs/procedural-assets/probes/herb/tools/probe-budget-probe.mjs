// T015.10 地被/草本族族门 ① 预算全表探针（spine §5 / D46 七件套之一——T014.13
// gate-budget-probe.mjs 派生，零族级探针体系重建）：
// 9 成员 × 2 卡 [default, foliage] × 三档 = 54 组合运行时实数——页面动态 import
// 直读几何（012.5 轻量手法：免 vitest 临时文件）。每组 管（组 0）/ 卡（组 1+）/
// total 三角形实数 + lod-spec §5.2 草本行落带判定（High ≤ 2000 硬上限 / Mid
// 400–600 / Low 130–300——**bandPolicy 按卡分**：herb-engineering-baseline.json
// bandPolicy.members 记档的 measured-only 细卡/管保留构型例外行按该成员口径判，
// 不按死带硬判）+ herb-engineering-baseline.json 逐位对账（triSweep totals /
// tubeTopology / rngLedger / metaTriangleCount / presets——族门强校验面）+
// 双卡 rng 恒等复证（default vs foliage × 三档 6 组合消费计数恒等 + baseline
// rngLedger 期望值）+ w/h 同源涌现账（B1 终态输入：9 成员 × 8 槽 × High 双卡
// bbox，w = max(xExtent, zExtent)，vs 族带 [0.53, 1.235] 全族入带/越带逐槽标记
// + recorded-band 成员按各自记档带判）+ presets 非空断言（D44 族门承接——18 卡
// 集非空 + default 居首）。
// 签名与 T014 同构（已核实 9 成员一致）：build{Cap}Geometry(rng, profile =
// SLOT0_PROFILE 缺省, level, preset)——profile 传 undefined 落 slot-0 默认参。
// 环境要求：dev server localhost:5173 + CDP 9333（headless chrome）。产物即时
// 落盘（budget-matrix.json + console 双 dump error/warn txt）；stdout 纯 JSON。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT_DIR = ROOT + '/docs/procedural-assets/probes/herb/out';
const BASELINE = JSON.parse(readFileSync(ROOT + '/docs/procedural-assets/baselines/herb-engineering-baseline.json', 'utf8'));

export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t01510log = [];
      const push = (kind) => (...args) => window.__t01510log.push(kind + ':' + args.map(String).join(' '));
      window.__t01510origError = console.error; window.__t01510origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  // 金丝雀（窗口尺寸记录——预算探针无渲染依赖，渲染金丝雀归件⑤）
  const canary = await evalJs(`(() => ({ window: [window.innerWidth, window.innerHeight], dpr: window.devicePixelRatio }))()`);
  const progress = (m) => console.error('[budget] ' + m);

  // ── 阶段 A：54 组合实数 + rng 计数 + meta/presets 审计（页面内构建）──
  const data = await evalJs(`
    (async () => {
      const { mulberry32 } = await import('/src/core/random.ts');
      const { morphSeedOf } = await import('/src/domain/assets/shapeFamily.ts');
      const members = ['iris','hemerocallis','ophiopogon','hosta','zephyranthes','hylotelephium','miscanthus','coreopsis','cosmos'];
      const cap = (s) => s[0].toUpperCase() + s.slice(1);
      const out = { rows: [], metaAudit: [], presetsAudit: [] };
      for (const sp of members) {
        const assetId = 'asset_herb_' + sp;
        const geoMod = await import('/src/runtime/procedural/tree/' + sp + '/' + sp + 'Geometry.ts');
        const seed0 = morphSeedOf(assetId, 0);
        for (const card of ['default', 'foliage']) {
          for (const lv of ['high', 'mid', 'low']) {
            let n = 0;
            const base = mulberry32(seed0);
            const rng = () => { n++; return base(); };
            const built = geoMod['build' + cap(sp) + 'Geometry'](rng, undefined, lv, card);
            const groups = built.geometry.groups || [];
            const tube = (groups[0] && groups[0].count || 0) / 3;
            let cardTris = 0, groupSum = 0;
            for (let i = 1; i < groups.length; i++) cardTris += groups[i].count / 3;
            for (const g of groups) groupSum += g.count / 3;
            const idxTris = built.geometry.index ? built.geometry.index.count / 3 : groupSum;
            built.geometry.dispose();
            out.rows.push({
              member: sp, card, level: lv, seed: seed0,
              groups: groups.length, tube, cardTriangles: cardTris, groupSum, indexTriangles: idxTris,
              total: idxTris, groupSumEqIndex: groupSum === idxTris, rngCount: n,
            });
          }
        }
        const assetMod = await import('/src/runtime/procedural/assets/asset_herb_' + sp + '.asset.ts');
        const presets = (assetMod.meta.presets || []).map((p) => p.id);
        out.presetsAudit.push({
          member: sp, presets,
          nonEmpty: presets.length > 0,
          defaultFirst: presets[0] === 'default',
          cardCount: presets.length,
        });
        out.metaAudit.push({ member: sp, metaTriangleCount: assetMod.meta.triangleCount });
      }
      return out;
    })()
  `);
  progress('stage A done (54 combos + meta/presets)');

  // ── 阶段 B：w/h 槽级涌现账（B1 终态输入——9 成员 × 8 槽 × High 双卡 bbox；
  //    profile 走资产同源路由：import <SP>_SHAPE_PROFILES 按 slot 取——与 asset
  //    build 的 profileForSeed 查表逐位同源〔undefined 落 slot-0 参只反映 rng 流
  //    变异，漏 profile 谱位轴——首跑实测发现后修正记档〕）──
  const slotData = await evalJs(`
    (async () => {
      const { mulberry32 } = await import('/src/core/random.ts');
      const { morphSeedOf } = await import('/src/domain/assets/shapeFamily.ts');
      const members = ['iris','hemerocallis','ophiopogon','hosta','zephyranthes','hylotelephium','miscanthus','coreopsis','cosmos'];
      const cap = (s) => s[0].toUpperCase() + s.slice(1);
      const upper = (s) => s.toUpperCase();
      const rows = [];
      for (const sp of members) {
        const assetId = 'asset_herb_' + sp;
        const geoMod = await import('/src/runtime/procedural/tree/' + sp + '/' + sp + 'Geometry.ts');
        const profMod = await import('/src/runtime/procedural/tree/' + sp + '/' + sp + 'ShapeProfile.ts');
        const profiles = profMod[upper(sp) + '_SHAPE_PROFILES'];
        for (let slot = 0; slot < 8; slot++) {
          for (const card of ['default', 'foliage']) {
            const seed = morphSeedOf(assetId, slot);
            const built = geoMod['build' + cap(sp) + 'Geometry'](mulberry32(seed), profiles[Math.min(slot, profiles.length - 1)], 'high', card);
            const g = built.geometry;
            g.computeBoundingBox();
            const bb = g.boundingBox;
            const h = +(bb.max.y - bb.min.y).toFixed(3);
            const xExt = +(bb.max.x - bb.min.x).toFixed(3);
            const zExt = +(bb.max.z - bb.min.z).toFixed(3);
            const w = Math.max(xExt, zExt);
            g.dispose();
            rows.push({
              member: sp, slot, card, seed,
              height: h, xExtent: xExt, zExtent: zExt, width: +w.toFixed(3),
              wh: +(w / h).toFixed(3),
            });
          }
        }
      }
      return rows;
    })()
  `);
  progress('stage B done (144 slot builds)');

  // ── Node 侧裁定：bandPolicy 口径落带判定 + baseline 逐位对账 + rng 恒等 + w/h 带标记 ──
  const LEVELS = ['high', 'mid', 'low'];
  const BANDS = BASELINE.budgetRow; // high {max:2000} / mid {min:400,max:600} / low {min:130,max:300}
  const bandPolicy = BASELINE.budgetRow.bandPolicy.members;

  // 对账期望值（triSweep 16 键跨槽恒等 ⇒ slot-0 行即全键期望）
  const expectedTotal = (sp, card, lv) => BASELINE.triSweep.members[sp].totals['0/' + card][LEVELS.indexOf(lv)];
  const expectedTube = (sp, card, lv) => BASELINE.tubeTopology.members[sp][card][lv];

  const rows = data.rows.map((r) => {
    const policy = r.level === 'high'
      ? 'band' // high 恒为硬上限（bandPolicy 按卡分不豁免 High——baseline budgetRow.bandPolicy.note）
      : bandPolicy[r.member][r.level][r.card];
    const b = r.level === 'high' ? BANDS.high : BANDS[r.level];
    let band;
    if (r.level === 'high') band = r.total <= b.max ? 'in-band' : 'OVER';
    else if (policy === 'measured-only') band = 'measured-only';
    else band = (r.total >= b.min && r.total <= b.max) ? 'in-band' : (r.total < b.min ? 'UNDER' : 'OVER');
    // measured-only 行的 High 上限恒检已在 high 分支覆盖；mid/low measured-only 仍记原始值
    return {
      ...r,
      policy,
      band,
      expTotal: expectedTotal(r.member, r.card, r.level),
      totalEqBaseline: r.total === expectedTotal(r.member, r.card, r.level),
      expTube: expectedTube(r.member, r.card, r.level),
      tubeEqBaseline: r.tube === expectedTube(r.member, r.card, r.level),
    };
  });

  // rng 恒等复证（default vs foliage × 三档 6 组合同值 + baseline rngLedger）
  const rngAudit = Object.keys(BASELINE.rngLedger.members).map((sp) => {
    const counts = rows.filter((r) => r.member === sp).map((r) => r.rngCount);
    const exp = BASELINE.rngLedger.members[sp].rngConstantAcrossCombos;
    return {
      member: sp, expected: exp,
      observed: counts[0],
      constantAcrossSixCombos: counts.every((c) => c === counts[0]),
      eqBaseline: counts[0] === exp && counts.every((c) => c === exp),
      counts,
    };
  });

  // meta.triangleCount 对账（9/9 High default 逐位一致 + baseline triSweep.metaTriangleCount）
  const metaAudit = data.metaAudit.map((a) => {
    const highDefault = rows.find((r) => r.member === a.member && r.card === 'default' && r.level === 'high');
    return {
      ...a,
      highDefaultTotal: highDefault.total,
      eqRuntime: a.metaTriangleCount === highDefault.total,
      expBaseline: BASELINE.triSweep.members[a.member].metaTriangleCount,
      eqBaseline: a.metaTriangleCount === BASELINE.triSweep.members[a.member].metaTriangleCount,
    };
  });

  // presets 非空断言（D44 族门承接——18 卡集非空 + default 居首 + baseline presets 对账）
  const presetsAudit = data.presetsAudit.map((a) => ({
    ...a,
    eqBaseline: JSON.stringify(a.presets) === JSON.stringify(BASELINE.presets.members[a.member]),
  }));

  // w/h 带标记（族带 [0.53, 1.235] 逐槽 + recorded-band 成员按各自记档带判——B1 终态输入）
  const FAMILY_BAND = BASELINE.whBand.familyBand;
  const memberWhMeta = BASELINE.whBand.members;
  const slotRows = slotData.map((r) => {
    const meta = memberWhMeta[r.member];
    const band = meta.kind === 'family-band' ? FAMILY_BAND : meta.band;
    const outOfFamily = r.wh < FAMILY_BAND[0] || r.wh > FAMILY_BAND[1];
    const outOfOwn = r.wh < band[0] || r.wh > band[1];
    return {
      ...r,
      bandKind: meta.kind,
      bandApplied: band,
      whOutOfFamilyBand: outOfFamily || undefined,
      whOutOfFamilyMargin: outOfFamily
        ? +(r.wh < FAMILY_BAND[0] ? (r.wh - FAMILY_BAND[0]).toFixed(3) : (r.wh - FAMILY_BAND[1]).toFixed(3))
        : undefined,
      whOutOfOwnBand: (meta.kind === 'recorded-band' && outOfOwn) || undefined,
    };
  });

  const summary = {
    combos: rows.length,
    bandCounts: {
      inBand: rows.filter((r) => r.band === 'in-band').length,
      under: rows.filter((r) => r.band === 'UNDER').length,
      over: rows.filter((r) => r.band === 'OVER').length,
      measuredOnly: rows.filter((r) => r.band === 'measured-only').length,
    },
    bandViolations: rows
      .filter((r) => r.band === 'UNDER' || r.band === 'OVER')
      .map((r) => r.member + '/' + r.card + '/' + r.level + '(' + r.total + ',' + r.band + ')'),
    recon: {
      totalEqBaseline: rows.filter((r) => r.totalEqBaseline).length + '/' + rows.length,
      tubeEqBaseline: rows.filter((r) => r.tubeEqBaseline).length + '/' + rows.length,
      totalMismatches: rows.filter((r) => !r.totalEqBaseline).map((r) => r.member + '/' + r.card + '/' + r.level + '(got ' + r.total + ' exp ' + r.expTotal + ')'),
      tubeMismatches: rows.filter((r) => !r.tubeEqBaseline).map((r) => r.member + '/' + r.card + '/' + r.level + '(got ' + r.tube + ' exp ' + r.expTube + ')'),
    },
    rngIdentity: {
      allConstantAcrossSixCombos: rngAudit.every((a) => a.constantAcrossSixCombos),
      allEqBaseline: rngAudit.every((a) => a.eqBaseline),
      mismatches: rngAudit.filter((a) => !a.eqBaseline).map((a) => a.member + '(got ' + a.observed + ' exp ' + a.expected + ')'),
    },
    metaRecon: {
      allEqRuntime: metaAudit.every((a) => a.eqRuntime),
      allEqBaseline: metaAudit.every((a) => a.eqBaseline),
      mismatches: metaAudit.filter((a) => !a.eqRuntime || !a.eqBaseline).map((a) => a.member),
    },
    presetsD44: {
      allNonEmpty: presetsAudit.every((a) => a.nonEmpty),
      allDefaultFirst: presetsAudit.every((a) => a.defaultFirst),
      allEqBaseline: presetsAudit.every((a) => a.eqBaseline),
      familyCardTotal: presetsAudit.reduce((s, a) => s + a.cardCount, 0),
    },
    whB1: {
      familyBand: FAMILY_BAND,
      slotBuilds: slotRows.length,
      outOfFamilyBandCount: slotRows.filter((r) => r.whOutOfFamilyBand).length,
      outOfFamilyBandByMember: Object.fromEntries(
        [...new Set(slotRows.map((r) => r.member))].map((sp) => {
          const v = slotRows.filter((r) => r.member === sp);
          return [sp, {
            kind: v[0].bandKind,
            band: v[0].bandApplied,
            whRange: [+Math.min(...v.map((r) => r.wh)).toFixed(3), +Math.max(...v.map((r) => r.wh)).toFixed(3)],
            defaultRange: (() => { const d = v.filter((r) => r.card === 'default').map((r) => r.wh); return [+Math.min(...d).toFixed(3), +Math.max(...d).toFixed(3)]; })(),
            outOfFamilySlots: v.filter((r) => r.whOutOfFamilyBand).map((r) => r.card + ':slot-' + r.slot + '(' + r.wh + ')'),
            outOfOwnBandSlots: v.filter((r) => r.whOutOfOwnBand).map((r) => r.card + ':slot-' + r.slot + '(' + r.wh + ')'),
          }];
        })),
    },
  };

  const consoleNoise = await evalJs('(function(){ console.error = window.__t01510origError; console.warn = window.__t01510origWarn; return window.__t01510log })()');

  const result = {
    canary,
    summary,
    rows,
    metaAudit,
    presetsAudit,
    rngAudit,
    slots: { rows: slotRows },
    consoleNoise,
  };

  // 产物即时落盘（防中断丢失）
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_DIR + '/budget-matrix.json', JSON.stringify(result, null, 2));
  writeFileSync(OUT_DIR + '/console-error.budget.txt', consoleNoise.filter((l) => l.startsWith('error:')).join('\n') + (consoleNoise.some((l) => l.startsWith('error:')) ? '\n' : ''));
  writeFileSync(OUT_DIR + '/console-warn.budget.txt', consoleNoise.filter((l) => l.startsWith('warn:')).join('\n') + (consoleNoise.some((l) => l.startsWith('warn:')) ? '\n' : ''));
  progress('artifacts written: budget-matrix.json + console dumps');

  return result;
};
