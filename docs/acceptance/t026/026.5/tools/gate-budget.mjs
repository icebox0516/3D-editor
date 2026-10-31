// T026.5 族门 件① 预算全表探针（015.10 gate-budget-probe.mjs 人车域派生——页面动态
// import 直读几何，比 CDP 渲染轻）：
//   8 入口 × meta.presets 全卡枚举（40 组合）逐组合 build({preset}) 实测：
//   triangles / vertices / 材质分组数 groups.length 与组序 materialIndex 序列；
//   meta.triangleCount 逐入口对账；跨卡几何逐位同构（position/normal/uv/index 全属性
//   FNV-1a hash 互比——确定性纯函数 + 车变轮不变/服装色卡承证）；presets 非空断言
//  （D44）；单档声明一致性（8 入口 meta 零 levels/representations 声明——LOD 骨架项
//   「单档全域」盘点记档面）。
// 预算线（C1 域双线）：automobile（sedan/suv/shuttle/truck）≤6000 ｜ people+bicycle
//  （standing/walking/worker/bicycle）≤2500。
// 环境要求：dev server localhost:5271 + CDP 9338（headless chrome）。产物即时落盘
// gate-budget.json；stdout 纯 JSON。
import { writeFileSync, mkdirSync } from 'node:fs';

const ROOT = process.cwd().replace(/\\/g, '/');
const OUT_DIR = ROOT + '/docs/acceptance/t026/026.5';

// 8 入口 × 预算线归属（C1：汽车四入口 ≤6000 线；人物三入口 + 自行车 ≤2500 线）
const ENTRIES = [
  { id: 'asset_sedan', module: 'asset_sedan', budgetLine: 6000, domain: 'vehicle/automobile' },
  { id: 'asset_suv', module: 'asset_suv', budgetLine: 6000, domain: 'vehicle/automobile' },
  { id: 'asset_shuttle', module: 'asset_shuttle', budgetLine: 6000, domain: 'vehicle/automobile' },
  { id: 'asset_truck', module: 'asset_truck', budgetLine: 6000, domain: 'vehicle/automobile' },
  { id: 'asset_bicycle', module: 'asset_bicycle', budgetLine: 2500, domain: 'vehicle/bicycle' },
  { id: 'asset_people_standing', module: 'asset_people_standing', budgetLine: 2500, domain: 'people' },
  { id: 'asset_people_walking', module: 'asset_people_walking', budgetLine: 2500, domain: 'people' },
  { id: 'asset_people_worker', module: 'asset_people_worker', budgetLine: 2500, domain: 'people' },
];

export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5271');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0265log = [];
      const push = (kind) => (...args) => window.__t0265log.push(kind + ':' + args.map(String).join(' '));
      window.__t0265origError = console.error; window.__t0265origWarn = console.warn;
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
      // FNV-1a 32bit hash over TypedArray——跨卡几何逐位同构判据（position/normal/uv/index 全属性）
      const fnv = (arr) => {
        let h = 0x811c9dc5;
        const u32 = new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
        for (let i = 0; i < u32.length; i++) { h ^= u32[i]; h = Math.imul(h, 0x01000193) >>> 0; }
        // 尾部不足 4 字节逐字节补
        const tail = arr.byteLength - u32.byteLength;
        if (tail > 0) for (let i = arr.byteLength - tail; i < arr.byteLength; i++) { h ^= new Uint8Array(arr.buffer, i, 1)[0]; h = Math.imul(h, 0x01000193) >>> 0; }
        return ('0000000' + h.toString(16)).slice(-8);
      };
      const out = { rows: [], entryAudit: [], identity: [], errors: [] };
      for (const e of entries) {
        const mod = await import('/src/runtime/procedural/assets/' + e.module + '.asset.ts');
        const meta = mod.meta;
        const presets = (meta.presets || []).map((p) => ({ id: p.id, label: p.label, swatch: p.swatch }));
        const cardIds = presets.map((p) => p.id);
        // 单档声明一致性盘点（LOD 骨架项「单档全域」承证面）
        out.entryAudit.push({
          id: e.id, metaTriangleCount: meta.triangleCount,
          presetCount: cardIds.length,
          presetsNonEmpty: cardIds.length >= 1,
          defaultFirst: cardIds[0] === 'default',
          levelsDeclared: meta.levels !== undefined,
          representationsDeclared: meta.representations !== undefined,
          proceduralProfile: meta.proceduralProfile || null,
          presets,
        });
        // 逐卡 build 实测
        const hashes = {};
        for (const card of cardIds) {
          try {
            const built = mod.build({ preset: card });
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
            hashes[card] = hash.position + '|' + hash.normal + '|' + hash.uv + '|' + hash.index;
            const mats = Array.isArray(built.material) ? built.material.length : 1;
            out.rows.push({
              entry: e.id, card, triangles: tris, vertices: pos.count,
              groups: groups.length,
              groupMaterialIndexSeq: groups.map((gr) => gr.materialIndex).join(','),
              groupTriSum, groupTriSumEqTotal: groupTriSum === tris,
              materialCount: mats,
              attrHashes: hash,
              bbox: (() => { g.computeBoundingBox(); const b = g.boundingBox; return { minX: +b.min.x.toFixed(3), minY: +b.min.y.toFixed(3), minZ: +b.min.z.toFixed(3), maxX: +b.max.x.toFixed(3), maxY: +b.max.y.toFixed(3), maxZ: +b.max.z.toFixed(3) }; })(),
            });
            g.dispose();
            const mlist = Array.isArray(built.material) ? built.material : [built.material];
            for (const m of mlist) m.dispose();
          } catch (err) { out.errors.push(e.id + '/' + card + ': ' + String(err)); }
        }
        // 跨卡几何逐位同构：全卡 hash 互比（默认卡为基准）
        const base = cardIds[0];
        out.identity.push({
          entry: e.id,
          cards: cardIds,
          hashesEqualAll: cardIds.every((c) => hashes[c] === hashes[base]),
          perCardEqDefault: Object.fromEntries(cardIds.map((c) => [c, hashes[c] === hashes[base]])),
        });
      }
      return out;
    })()
  `);
  progress('stage A done (8 entries x all cards build audit)');

  const consoleNoise = await evalJs('(function(){ console.error = window.__t0265origError; console.warn = window.__t0265origWarn; return window.__t0265log.filter(l => !l.startsWith("[budget]")) })()');

  // ── Node 侧裁定：预算线落带 + meta 对账 + 摘要 ──
  const budgetMap = Object.fromEntries(ENTRIES.map((e) => [e.id, e.budgetLine]));
  const metaMap = Object.fromEntries(ENTRIES.map((e) => [e.id, e]));
  const rows = data.rows.map((r) => ({
    ...r,
    budgetLine: budgetMap[r.entry],
    inBudget: r.triangles <= budgetMap[r.entry],
    marginPct: +(((budgetMap[r.entry] - r.triangles) / budgetMap[r.entry]) * 100).toFixed(1),
  }));

  const entryAudit = data.entryAudit.map((a) => {
    const entryRows = rows.filter((r) => r.entry === a.id);
    return {
      ...a,
      eqMetaTriangleCount: entryRows.every((r) => r.triangles === a.metaTriangleCount),
      triAllSameAcrossCards: entryRows.every((r) => r.triangles === entryRows[0].triangles),
      groupsAllSameAcrossCards: entryRows.every((r) => r.groupMaterialIndexSeq === entryRows[0].groupMaterialIndexSeq),
    };
  });

  const summary = {
    combos: rows.length,
    inBudget: rows.filter((r) => r.inBudget).length,
    outOfBudget: rows.filter((r) => !r.inBudget).map((r) => `${r.entry}/${r.card}(${r.triangles} > ${r.budgetLine})`),
    measuredSpectrum: ENTRIES.map((e) => {
      const v = rows.filter((r) => r.entry === e.id);
      return { entry: e.id, domain: e.domain, budgetLine: e.budgetLine, triangles: v[0]?.triangles, vertices: v[0]?.vertices, groups: v[0]?.groups };
    }),
    metaRecon: {
      allEqMeta: entryAudit.every((a) => a.eqMetaTriangleCount),
      mismatches: entryAudit.filter((a) => !a.eqMetaTriangleCount).map((a) => a.id + '(meta ' + a.metaTriangleCount + ' vs runtime ' + rows.find((r) => r.entry === a.id)?.triangles + ')'),
    },
    identity: {
      allEntriesBitwiseIdenticalAcrossCards: data.identity.every((i) => i.hashesEqualAll),
      mismatches: data.identity.filter((i) => !i.hashesEqualAll).map((i) => i.entry + ': ' + Object.entries(i.perCardEqDefault).filter(([, ok]) => !ok).map(([c]) => c).join(',')),
    },
    presetsD44: {
      allNonEmpty: entryAudit.every((a) => a.presetsNonEmpty),
      allDefaultFirst: entryAudit.every((a) => a.defaultFirst),
      familyCardTotal: entryAudit.reduce((s, a) => s + a.presetCount, 0),
    },
    singleLevelDeclaration: {
      allEntriesNoLevels: entryAudit.every((a) => !a.levelsDeclared),
      allEntriesNoRepresentations: entryAudit.every((a) => !a.representationsDeclared),
      entriesWithLevels: entryAudit.filter((a) => a.levelsDeclared || a.representationsDeclared).map((a) => a.id),
    },
    groupOrderConsistentAcrossCards: entryAudit.every((a) => a.groupsAllSameAcrossCards),
    buildErrors: data.errors,
    consoleErrorsOrWarnings: consoleNoise,
  };

  const result = { canary, summary, rows, entryAudit, identity: data.identity };
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_DIR + '/gate-budget.json', JSON.stringify(result, null, 2));
  progress('artifacts written: gate-budget.json');
  return result;
};
