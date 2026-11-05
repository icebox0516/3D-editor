// T027.7 族门 件① 预算全表探针（026.5 gate-budget.mjs 人车域派生 + 027.6 页面动态
// import 直读手法——本域多槽化扩展：size:6 六资产按 槽 × 卡 全表 build 实测）：
//   6 入口 × 6 槽 × 全卡（16 卡 = 石色链 default/ochre|moss|weathered ×4 + 皮相
//   default/decayed ×2）逐组合 build({seed: morphSeedOf(id,slot), preset}) 实测：
//   triangles / vertices / 材质分组数与组序 materialIndex 序列 / bbox / 全属性
//   FNV-1a hash；
//   对账三线：① 模块头面数账（工程记录槽 tri 表）vs 运行时实测 ② meta.triangleCount
//   （= 多槽上界口径）vs max(slot tri) ③ 跨卡几何逐位同构（同槽不同卡 hash 互比
//   ——「石变埋深不变」族级承证）；
//   分层分组对账：单值零分组（garden_rock/field_rock/stepping_stone/rockery）∥
//   恒色组（tree_stump/deadwood 组 1 = stump-face 断面——slot5 萌条组 2）；
//   presets 非空断言（D44：16 卡全过 + default 居首）；单档声明一致性（零
//   levels/representations + params.level 忽略恒 high 回落复证——build({level:'low'})
//   hash === build() hash）。
// 预算线（C1 域双线）：散布件五入口 ≤1200 ｜ 组景件 rockery ≤3500。
// 环境要求：dev server localhost:5274 + CDP 9340（headless chrome）。产物即时落盘
// gate-abc-budget-fulltable.result.json；stdout 纯 JSON。
import { writeFileSync, mkdirSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT_DIR = ROOT + '/docs/acceptance/t027/027.7';

// 6 入口 × 预算线归属（C1：散布件 ≤1200 线；组景主景件 rockery ≤3500 线）
// slotTriDeclared = 模块头「面数账」工程记录槽 tri 表（对账基准①）
const ENTRIES = [
  { id: 'asset_garden_rock', module: 'asset_garden_rock', budgetLine: 1200, domain: '自然小物/置石（观赏）',
    slotTriDeclared: [588, 720, 720, 320, 320, 180] },
  { id: 'asset_tree_stump', module: 'asset_tree_stump', budgetLine: 1200, domain: '自然小物/树桩（竖桩）',
    slotTriDeclared: [768, 768, 768, 768, 768, 1048] },
  { id: 'asset_field_rock', module: 'asset_field_rock', budgetLine: 1200, domain: '自然小物/野石（散布主力）',
    slotTriDeclared: [500, 768, 720, 320, 180, 180] },
  { id: 'asset_deadwood', module: 'asset_deadwood', budgetLine: 1200, domain: '自然小物/枯倒木（躺卧）',
    slotTriDeclared: [600, 788, 470, 520, 520, 324] },
  { id: 'asset_stepping_stone', module: 'asset_stepping_stone', budgetLine: 1200, domain: '自然小物/汀步（功能踏面）',
    slotTriDeclared: [432, 432, 432, 384, 384, 256] },
  { id: 'asset_rockery', module: 'asset_rockery', budgetLine: 3500, domain: '自然小物/假山（组景构筑）',
    slotTriDeclared: [2796, 3072, 2976, 1656, 1368, 1368] },
];

export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5274');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0277log = [];
      const push = (kind) => (...args) => window.__t0277log.push(kind + ':' + args.map(String).join(' '));
      window.__t0277origError = console.error; window.__t0277origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  // 预算探针无渲染依赖，金丝雀仍记 canvas 尺寸（环境记档；渲染金丝雀归件②③）
  const canary = await evalJs(`(() => {
    const c = document.querySelector('canvas');
    return { canvas: c ? [c.clientWidth, c.clientHeight] : null, window: [window.innerWidth, window.innerHeight], dpr: window.devicePixelRatio };
  })()`);
  const progress = (m) => console.error('[budget] ' + m);

  const data = await evalJs(`
    (async () => {
      const entries = ${JSON.stringify(ENTRIES.map((e) => ({ id: e.id, module: e.module })))};
      const sf = await import('/src/domain/assets/shapeFamily.ts');
      // FNV-1a 32bit hash over TypedArray——跨卡几何逐位同构判据（position/normal/uv/index 全属性）
      const fnv = (arr) => {
        let h = 0x811c9dc5;
        const u32 = new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
        for (let i = 0; i < u32.length; i++) { h ^= u32[i]; h = Math.imul(h, 0x01000193) >>> 0; }
        const tail = arr.byteLength - u32.byteLength;
        if (tail > 0) for (let i = arr.byteLength - tail; i < arr.byteLength; i++) { h ^= new Uint8Array(arr.buffer, i, 1)[0]; h = Math.imul(h, 0x01000193) >>> 0; }
        return ('0000000' + h.toString(16)).slice(-8);
      };
      const measure = (built) => {
        const g = built.geometry;
        const pos = g.getAttribute('position');
        const tris = g.index ? g.index.count / 3 : pos.count / 3;
        const groups = (g.groups || []).map((gr) => ({ start: gr.start, count: gr.count, materialIndex: gr.materialIndex }));
        let groupTriSum = 0;
        for (const gr of groups) groupTriSum += gr.count / 3;
        const hash = {
          position: fnv(pos.array),
          normal: g.getAttribute('normal') ? fnv(g.getAttribute('normal').array) : null,
          uv: g.getAttribute('uv') ? fnv(g.getAttribute('uv').array) : null,
          index: g.index ? fnv(g.index.array) : null,
        };
        g.computeBoundingBox();
        const b = g.boundingBox;
        const bbox = { minX: +b.min.x.toFixed(3), minY: +b.min.y.toFixed(3), minZ: +b.min.z.toFixed(3), maxX: +b.max.x.toFixed(3), maxY: +b.max.y.toFixed(3), maxZ: +b.max.z.toFixed(3) };
        return {
          tris, vertices: pos.count, groups: groups.length,
          groupMaterialIndexSeq: groups.map((gr) => gr.materialIndex).join(','),
          groupTriSum, groupTriSumEqTotal: groupTriSum === tris,
          materialCount: Array.isArray(built.material) ? built.material.length : 1,
          attrHashes: hash, hash: hash.position + '|' + hash.normal + '|' + hash.uv + '|' + hash.index,
          bbox,
        };
      };
      const dispose = (built) => { built.geometry.dispose(); (Array.isArray(built.material) ? built.material : [built.material]).forEach((m) => m.dispose()); };
      const out = { rows: [], entryAudit: [], identity: [], levelFallback: [], taxonomy: [], errors: [] };
      for (const e of entries) {
        const mod = await import('/src/runtime/procedural/assets/' + e.module + '.asset.ts');
        const meta = mod.meta;
        const presets = (meta.presets || []).map((p) => ({ id: p.id, label: p.label, swatch: p.swatch }));
        const cardIds = presets.map((p) => p.id);
        out.taxonomy.push({ id: e.id, taxonomy: meta.taxonomy || null, shapeFamily: meta.shapeFamily || null });
        // 单档声明一致性盘点（LOD 骨架项「单档全域」承证面）
        out.entryAudit.push({
          id: e.id, metaTriangleCount: meta.triangleCount ?? null,
          metaTriangleCountDeclared: meta.triangleCount !== undefined,
          presetCount: cardIds.length,
          presetsNonEmpty: cardIds.length >= 1,
          defaultFirst: cardIds[0] === 'default',
          levelsDeclared: meta.levels !== undefined,
          representationsDeclared: meta.representations !== undefined,
          proceduralProfile: meta.proceduralProfile || null,
          variants: meta.variants || null,
          presets,
        });
        // 槽 × 卡全表
        for (let slot = 0; slot < 6; slot++) {
          const seed = sf.morphSeedOf(e.id, slot);
          const hashes = {};
          for (const card of cardIds) {
            try {
              const built = mod.build({ seed, preset: card });
              const m = measure(built);
              hashes[card] = m.hash;
              out.rows.push({ entry: e.id, slot, seed, card, ...m });
              dispose(built);
            } catch (err) { out.errors.push(e.id + '/slot' + slot + '/' + card + ': ' + String(err)); }
          }
          // 跨卡几何逐位同构（同槽全卡 hash 互比——default 基准）
          const base = cardIds[0];
          out.identity.push({
            entry: e.id, slot, cards: cardIds,
            hashesEqualAll: cardIds.every((c) => hashes[c] === hashes[base]),
            perCardEqDefault: Object.fromEntries(cardIds.map((c) => [c, hashes[c] === hashes[base]])),
          });
          // 未知卡防御回落 default（读侧归一语义复证）
          try {
            const u = mod.build({ seed, preset: '__unknown__' });
            const um = measure(u);
            out.rows.push({ entry: e.id, slot, seed, card: '__unknown__(→default)', ...um, unknownFallsBackDefault: um.hash === hashes[base] });
            dispose(u);
          } catch (err) { out.errors.push(e.id + '/slot' + slot + '/unknown: ' + String(err)); }
        }
        // params.level 忽略恒 high 回落复证（slot-0 default 卡：{level:'low'} hash === 无 level hash）
        try {
          const seed0 = sf.morphSeedOf(e.id, 0);
          const a = mod.build({ seed: seed0 });
          const b = mod.build({ seed: seed0, level: 'low' });
          const c = mod.build({ seed: seed0, level: 'high' });
          const ma = measure(a), mb = measure(b), mc = measure(c);
          out.levelFallback.push({ id: e.id, lowEqDefault: mb.hash === ma.hash, highEqDefault: mc.hash === ma.hash });
          dispose(a); dispose(b); dispose(c);
        } catch (err) { out.errors.push(e.id + '/levelFallback: ' + String(err)); }
      }
      return out;
    })()
  `);
  progress('stage A done (6 entries x 6 slots x all cards build audit)');

  const consoleNoise = await evalJs('(function(){ console.error = window.__t0277origError; console.warn = window.__t0277origWarn; return window.__t0277log.filter(l => !l.startsWith("[budget]")) })()');

  // ── Node 侧裁定：预算线落带 + 三线对账 + 摘要 ──
  const budgetMap = Object.fromEntries(ENTRIES.map((e) => [e.id, e.budgetLine]));
  const declaredMap = Object.fromEntries(ENTRIES.map((e) => [e.id, e.slotTriDeclared]));
  const rows = data.rows.filter((r) => !r.card.startsWith('__unknown__')).map((r) => ({
    ...r,
    budgetLine: budgetMap[r.entry],
    inBudget: r.tris <= budgetMap[r.entry],
  }));
  const unknownRows = data.rows.filter((r) => r.card.startsWith('__unknown__'));

  const slotTable = ENTRIES.map((e) => {
    const perSlot = [...Array(6)].map((_, s) => {
      const slotRows = rows.filter((r) => r.entry === e.id && r.slot === s);
      const declared = e.slotTriDeclared[s];
      const measured = slotRows[0]?.tris;
      return {
        slot: s, declared, measured,
        eqDeclared: measured === declared,
        triSameAcrossCards: slotRows.every((r) => r.tris === slotRows[0].tris),
        groups: slotRows[0]?.groups,
        groupSeq: slotRows[0]?.groupMaterialIndexSeq,
        groupsSameAcrossCards: slotRows.every((r) => r.groupMaterialIndexSeq === slotRows[0].groupMaterialIndexSeq),
        bbox: slotRows[0]?.bbox,
        maxY: slotRows[0]?.bbox.maxY, minY: slotRows[0]?.bbox.minY,
      };
    });
    const audit = data.entryAudit.find((a) => a.id === e.id);
    const maxMeasured = Math.max(...perSlot.map((s) => s.measured));
    return {
      entry: e.id, domain: e.domain, budgetLine: e.budgetLine,
      metaTriangleCount: audit.metaTriangleCount,
      metaDeclared: audit.metaTriangleCountDeclared,
      maxSlotTri: maxMeasured,
      eqMetaTriangleCount: audit.metaTriangleCountDeclared ? maxMeasured === audit.metaTriangleCount : null,
      metaNote: audit.metaTriangleCountDeclared ? null : 'meta 不声明 triangleCount——027.6 任务书 meta 最小化位（模块头面数账承证；族门记档差异非缺口）',
      allSlotsEqDeclared: perSlot.every((s) => s.eqDeclared),
      perSlot,
    };
  });

  const summary = {
    combos: rows.length, // 6 入口 × 6 槽 × 卡（16 卡分布：3+2+3+2+3+3 = 16 卡面 × 6 槽 = 96 行）
    inBudget: rows.filter((r) => r.inBudget).length,
    outOfBudget: rows.filter((r) => !r.inBudget).map((r) => `${r.entry}/slot${r.slot}/${r.card}(${r.tris} > ${r.budgetLine})`),
    slotTriVsDeclared: {
      allEq: slotTable.every((s) => s.allSlotsEqDeclared),
      mismatches: slotTable.filter((s) => !s.allSlotsEqDeclared).flatMap((s) => s.perSlot.filter((p) => !p.eqDeclared).map((p) => `${s.entry}/slot${p.slot}: declared ${p.declared} vs measured ${p.measured}`)),
    },
    metaRecon: {
      declaredCount: slotTable.filter((s) => s.metaDeclared).length,
      allEqMax: slotTable.filter((s) => s.metaDeclared).every((s) => s.eqMetaTriangleCount),
      mismatches: slotTable.filter((s) => s.metaDeclared && !s.eqMetaTriangleCount).map((s) => s.id ?? s.entry + '(meta ' + s.metaTriangleCount + ' vs max ' + s.maxSlotTri + ')'),
      undeclared: slotTable.filter((s) => !s.metaDeclared).map((s) => s.entry),
    },
    identity: {
      allSlotsBitwiseIdenticalAcrossCards: data.identity.every((i) => i.hashesEqualAll),
      mismatches: data.identity.filter((i) => !i.hashesEqualAll).map((i) => i.entry + '/slot' + i.slot + ': ' + Object.entries(i.perCardEqDefault).filter(([, ok]) => !ok).map(([c]) => c).join(',')),
      checkedSlotCardCombos: data.identity.length,
    },
    unknownCardFallback: {
      allFallBackDefault: unknownRows.every((r) => r.unknownFallsBackDefault === true),
      tested: unknownRows.length,
    },
    layerGroups: {
      singleValueZeroGroups: slotTable.filter((s) => s.perSlot.every((p) => p.groups === 0)).map((s) => s.entry),
      constantGroups: slotTable.filter((s) => s.perSlot.some((p) => p.groups > 0)).map((s) => ({
        entry: s.entry,
        perSlot: s.perSlot.map((p) => ({ slot: p.slot, groups: p.groups, seq: p.groupSeq, groupTriSumEq: rows.find((r) => r.entry === s.entry && r.slot === p.slot)?.groupTriSumEqTotal })),
        groupsSameAcrossCards: s.perSlot.every((p) => p.groupsSameAcrossCards),
      })),
      note: 'tree_stump slot0–4 组 [0,1]（0 皮 preset 面 / 1 断面 stump-face 恒色）+ slot5 [0,1,2]（+2 萌条纯底材）；deadwood 全槽 [0,1]（组数恒 2 不随卡变——027.2 先例）；四石资产单值零分组（组数恒 0/材质数 1 不随卡变）',
    },
    presetsD44: {
      cardFacesTotal: data.entryAudit.reduce((s, a) => s + a.presetCount, 0),
      allNonEmpty: data.entryAudit.every((a) => a.presetsNonEmpty),
      allDefaultFirst: data.entryAudit.every((a) => a.defaultFirst),
      perEntry: data.entryAudit.map((a) => ({ id: a.id, cards: a.presets.map((p) => p.id) })),
    },
    singleLevelDeclaration: {
      allEntriesNoLevels: data.entryAudit.every((a) => !a.levelsDeclared),
      allEntriesNoRepresentations: data.entryAudit.every((a) => !a.representationsDeclared),
      entriesWithAny: data.entryAudit.filter((a) => a.levelsDeclared || a.representationsDeclared).map((a) => a.id),
      levelFallback: { allLowEqDefault: data.levelFallback.every((l) => l.lowEqDefault), allHighEqDefault: data.levelFallback.every((l) => l.highEqDefault), detail: data.levelFallback },
    },
    taxonomy: data.taxonomy,
    buildErrors: data.errors,
    consoleErrorsOrWarnings: consoleNoise,
  };

  const result = { canary, summary, slotTable, rows, entryAudit: data.entryAudit, identity: data.identity, unknownRows };
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_DIR + '/gate-abc-budget-fulltable.result.json', JSON.stringify(result, null, 2));
  progress('artifacts written: gate-abc-budget-fulltable.result.json');
  return { canary, summary, slotTri: slotTable.map((s) => ({ entry: s.entry, perSlot: s.perSlot.map((p) => p.measured), max: s.maxSlotTri, meta: s.metaTriangleCount, allEqDeclared: s.allSlotsEqDeclared })) };
};
