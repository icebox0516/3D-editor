// T014.13 灌木族族门 ① 预算全表探针（spine §5 / D46 七件套之一——T013.9
// gate-budget-probe.mjs 派生，零族级探针体系重建）：
// 12 成员 × 27 卡 × 三档 = 81 组合运行时实数——页面动态 import 直读几何（012.5
// 轻量手法：免 vitest 临时文件）。每组 bark（组 0）/ card（组 1+）/ total 三角形
// 实数 + lod-spec §5.2 灌木行落带判定（High ≤ 20000 / Mid 2500–5000 / Low
// 800–1600）+ meta.triangleCount 对账（High default 逐位一致）+ 材质级变体卡
// 恒等核验（euonymus aurea/albo ∥ pittosporum variegata → geometry 'default'）
// + 槽级涌现账（B1/B2 裁定输入：12 成员 × slot 0–7 High default bbox 高/宽/w-h
// 表 + 候选新带 [0.60,1.22] 越带标记 + 槽高越工程主窗标记）。
// 签名与 T013 同构：build{Cap}Geometry(mulberry32(morphSeedOf(id, 0)), undefined,
// level, preset)——profile 缺省 = 各资产 SLOT0_PROFILE（undefined 落默认参）。
// 环境要求：dev server localhost:5173 + CDP 9333（headless chrome）。
export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t01413log = [];
      const push = (kind) => (...args) => window.__t01413log.push(kind + ':' + args.map(String).join(' '));
      window.__t01413origError = console.error; window.__t01413origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  // 金丝雀（窗口尺寸记录——预算探针无渲染依赖，渲染金丝雀归件⑤）
  const canary = await evalJs(`(() => ({ window: [window.innerWidth, window.innerHeight], dpr: window.devicePixelRatio }))()`);

  const data = await evalJs(`
    (async () => {
      const { mulberry32 } = await import('/src/core/random.ts');
      const { morphSeedOf } = await import('/src/domain/assets/shapeFamily.ts');
      // 族谱序（precedents/shrub.md 资产总表同序）；cards = 资产卡集（27 卡）；
      // geoRoute = 资产 build 的卡→几何路由（材质级变体卡共享 default 几何——
      // euonymus aurea/albo ∥ pittosporum variegata；其余卡 id 即几何 preset id）
      const members = [
        { sp: 'euonymus',      cards: ['default', 'clipped', 'aurea', 'albo'], geoRoute: { aurea: 'default', albo: 'default' } },
        { sp: 'pittosporum',   cards: ['default', 'blossom', 'variegata'],     geoRoute: { variegata: 'default' } },
        { sp: 'viburnum',      cards: ['default', 'blossom'] },
        { sp: 'nandina',       cards: ['default', 'autumn'] },
        { sp: 'hibiscus',      cards: ['default', 'foliage'] },
        { sp: 'rosa',          cards: ['default', 'foliage'] },
        { sp: 'rhododendron',  cards: ['default', 'foliage'] },
        { sp: 'camellia',      cards: ['default', 'foliage'] },
        { sp: 'cercis',        cards: ['default', 'foliage'] },
        { sp: 'gardenia',      cards: ['default', 'foliage'] },
        { sp: 'syringa',       cards: ['default', 'foliage'] },
        { sp: 'nerium',        cards: ['default', 'foliage'] },
      ];
      const cap = (s) => s[0].toUpperCase() + s.slice(1);
      // 灌木预算带（precedents/shrub.md「密度与预算」——T014.1 实测锁定回写 lod-spec §5.2 灌木行）
      const bandOf = (lv, total) =>
        lv === 'high' ? (total <= 20000 ? 'in-band' : 'OVER')
          : lv === 'mid' ? (total >= 2500 && total <= 5000 ? 'in-band' : (total < 2500 ? 'UNDER' : 'OVER'))
          : (total >= 800 && total <= 1600 ? 'in-band' : (total < 800 ? 'UNDER' : 'OVER'));
      const out = { rows: [], metaAudit: [], slotRows: [] };
      let over = 0, under = 0, inBand = 0;
      for (const m of members) {
        const assetId = 'asset_shrub_' + m.sp;
        const geoMod = await import('/src/runtime/procedural/tree/' + m.sp + '/' + m.sp + 'Geometry.ts');
        const seed0 = morphSeedOf(assetId, 0);
        const defTotals = {}; // level -> default 卡 (bark, card, total)（恒等核验基准）
        for (const card of m.cards) {
          const geoPreset = (m.geoRoute && m.geoRoute[card]) || card;
          const sharedGeometry = card !== 'default' && geoPreset === 'default';
          for (const lv of ['high', 'mid', 'low']) {
            const built = geoMod['build' + cap(m.sp) + 'Geometry'](mulberry32(seed0), undefined, lv, geoPreset);
            const groups = built.geometry.groups || [];
            const bark = (groups[0]?.count ?? 0) / 3;
            let cardTris = 0, groupSum = 0;
            for (let i = 1; i < groups.length; i++) cardTris += groups[i].count / 3;
            for (const g of groups) groupSum += g.count / 3;
            const idxTris = built.geometry.index ? built.geometry.index.count / 3 : groupSum;
            const total = idxTris;
            built.geometry.dispose();
            const band = bandOf(lv, total);
            if (band === 'in-band') inBand++; else if (band === 'OVER') over++; else under++;
            const row = {
              member: m.sp, card, geometryPreset: geoPreset, level: lv,
              groups: groups.length, bark, cardTriangles: cardTris, groupSum, indexTriangles: idxTris,
              total, band,
              groupSumEqIndex: groupSum === idxTris,
              sharedGeometryWithDefault: sharedGeometry || undefined,
            };
            if (card === 'default') defTotals[lv] = { bark, cardTriangles: cardTris, total };
            else {
              const d = defTotals[lv];
              row.eqDefaultCard = d ? (d.bark === bark && d.cardTriangles === cardTris && d.total === total) : null;
            }
            out.rows.push(row);
          }
        }
        // meta.triangleCount 对账（声明面 = High 档实数——仅 default 卡位）
        const assetMod = await import('/src/runtime/procedural/assets/' + assetId + '.asset.ts');
        const highDefault = out.rows.find((r) => r.member === m.sp && r.card === 'default' && r.level === 'high');
        out.metaAudit.push({
          member: m.sp, metaTriangleCount: assetMod.meta.triangleCount,
          highDefaultTotal: highDefault.total,
          eq: assetMod.meta.triangleCount === highDefault.total,
        });
      }
      out.summary = {
        combos: out.rows.length, inBand, over, under,
        metaMismatch: out.metaAudit.filter((a) => !a.eq).map((a) => a.member),
      };

      // ── 槽级涌现账（B1/B2 裁定输入）：12 成员 × slot 0–7，High default，bbox 体量 ──
      for (const m of members) {
        const assetId = 'asset_shrub_' + m.sp;
        const geoMod = await import('/src/runtime/procedural/tree/' + m.sp + '/' + m.sp + 'Geometry.ts');
        for (let slot = 0; slot < 8; slot++) {
          const seed = morphSeedOf(assetId, slot);
          const built = geoMod['build' + cap(m.sp) + 'Geometry'](mulberry32(seed), undefined, 'high', 'default');
          const g = built.geometry;
          g.computeBoundingBox();
          const bb = g.boundingBox;
          const h = +(bb.max.y - bb.min.y).toFixed(3);
          const xExt = +(bb.max.x - bb.min.x).toFixed(3);
          const zExt = +(bb.max.z - bb.min.z).toFixed(3);
          const w = Math.max(xExt, zExt);
          g.dispose();
          out.slotRows.push({
            member: m.sp, slot, seed,
            height: h, xExtent: xExt, zExtent: zExt, width: +w.toFixed(3),
            wh: +(w / h).toFixed(3),
            whMean: +(((xExt + zExt) / 2) / h).toFixed(3),
          });
        }
      }
      return out;
    })()
  `);

  // ── Node 侧裁定输入计算（band 标记 / 越窗标记——原始数已在 rows/slotRows）──
  const CANDIDATE_WH_BAND = [0.60, 1.22]; // B1 候选新带（族门定带输入）
  const HEIGHT_WINDOWS = { // 工程主窗（precedents 各成员行 / Reference Spec 工程主域）
    euonymus: { min: 0.6, max: 2.2, src: 'geometry 模块注释灌木域 [0.6,2.2]（志书 3m 放任态域外）' },
    pittosporum: { min: 0.6, max: 2.3, src: 'spec 裁定 heightDomain 灌木带 [0.6,2.2] + 上探端（灌丛态典型 1.5–4m、registry 涌现带 1.05–2.3）' },
    viburnum: { min: 3.0, max: 6.0, src: 'precedents「体量 3–6m 大灌木首例」' },
    nandina: { min: 0.9, max: 2.4, src: 'NC State 0.9–2.4m Verified（precedents nandina 行）' },
    hibiscus: { min: 2.4, max: 4.0, src: 'reference spec 五源一致 2.4–4m' },
    rosa: { min: 1.0, max: 2.0, src: 'FRPS/FOC 双志书 1–2m' },
    rhododendron: { min: 1.0, max: 2.5, src: 'spec 工程主域 1–2(–2.5)m' },
    camellia: { min: 1.5, max: 4.0, src: 'spec 工程主域 1.5–4m' },
    cercis: { min: 2.4, max: 4.6, src: 'NC State multi-stemmed 2.4–4.6m（precedents 主体带）' },
    gardenia: { min: 0.6, max: 2.0, src: 'spec 工程主窗候选 0.6–2m' },
    syringa: { min: 2.0, max: 4.0, src: 'spec 工程主窗候选 2–4m' },
    nerium: { min: 2.5, max: 3.2, src: 'precedents 工程主窗 2.5–3.2m' },
  };
  const slotRows = data.slotRows.map((r) => {
    const win = HEIGHT_WINDOWS[r.member];
    return {
      ...r,
      whOutOfCandidateBand: (r.wh < CANDIDATE_WH_BAND[0] || r.wh > CANDIDATE_WH_BAND[1]) || undefined,
      whOutOfCandidateMargin: r.wh < CANDIDATE_WH_BAND[0]
        ? +(r.wh - CANDIDATE_WH_BAND[0]).toFixed(3)
        : (r.wh > CANDIDATE_WH_BAND[1] ? +(r.wh - CANDIDATE_WH_BAND[1]).toFixed(3) : undefined),
      heightWindow: win,
      heightOutOfWindow: (r.height < win.min || r.height > win.max)
        ? (r.height < win.min ? 'UNDER' : 'OVER') : undefined,
    };
  });
  const whs = slotRows.map((r) => r.wh);
  const whMeans = slotRows.map((r) => r.whMean);
  const hs = slotRows.map((r) => r.height);
  const slotSummary = {
    widthDefinition: 'w = max(xExtent, zExtent)（euonymus 资产注释「细模包围盒实测带」同口径；whMean = ((xExt+zExt)/2)/h 参考值同记）',
    candidateWhBand: CANDIDATE_WH_BAND,
    familyWhMin: Math.min(...whs), familyWhMax: Math.max(...whs),
    familyWhMeanDefMin: Math.min(...whMeans), familyWhMeanDefMax: Math.max(...whMeans),
    familyHeightMin: Math.min(...hs), familyHeightMax: Math.max(...hs),
    whOutOfCandidateBand: slotRows.filter((r) => r.whOutOfCandidateBand).map((r) => r.member + ':slot-' + r.slot + '(' + r.wh + ')'),
    heightOutOfWindow: slotRows.filter((r) => r.heightOutOfWindow)
      .map((r) => r.member + ':slot-' + r.slot + '(' + r.height + 'm,' + r.heightOutOfWindow + ')'),
    perMemberWh: Object.fromEntries([...new Set(slotRows.map((r) => r.member))].map((sp) => {
      const v = slotRows.filter((r) => r.member === sp).map((r) => r.wh);
      return [sp, [+Math.min(...v).toFixed(3), +Math.max(...v).toFixed(3)]];
    })),
    perMemberHeight: Object.fromEntries([...new Set(slotRows.map((r) => r.member))].map((sp) => {
      const v = slotRows.filter((r) => r.member === sp).map((r) => r.height);
      return [sp, [+Math.min(...v).toFixed(3), +Math.max(...v).toFixed(3)]];
    })),
  };

  // ── 已知预期越带/恒等项核实表（任务书件①差异 2——如实记数，不修复）──
  const row = (member, card, level) => data.rows.find((r) => r.member === member && r.card === card && r.level === level);
  const knownChecks = [
    { item: 'nandina Mid 越下界（少大卡构型——B2 分带重估）', ...pick(row('nandina', 'default', 'mid')) },
    { item: 'nandina Low 越下界（少大卡构型——B2 分带重估）', ...pick(row('nandina', 'default', 'low')) },
    { item: 'rosa Mid 微越下界（预期 2462 vs 2500——B2 第三数据点）', ...pick(row('rosa', 'default', 'mid')) },
    { item: 'syringa High 带内上区（预期 9282 ≤ 20000）', ...pick(row('syringa', 'default', 'high')) },
    { item: 'euonymus aurea ≡ default（材质级变体共享几何——三档恒等）', rows: ['high', 'mid', 'low'].map((lv) => pick(row('euonymus', 'aurea', lv))) },
    { item: 'euonymus albo ≡ default（材质级变体共享几何——三档恒等）', rows: ['high', 'mid', 'low'].map((lv) => pick(row('euonymus', 'albo', lv))) },
    { item: 'pittosporum variegata ≡ default（材质级变体共享几何——三档恒等）', rows: ['high', 'mid', 'low'].map((lv) => pick(row('pittosporum', 'variegata', lv))) },
  ];
  function pick(r) { return r ? { total: r.total, band: r.band, eqDefaultCard: r.eqDefaultCard ?? null } : { missing: true }; }

  const consoleNoise = await evalJs('(function(){ console.error = window.__t01413origError; console.warn = window.__t01413origWarn; return window.__t01413log })()');
  return {
    canary,
    budget: { rows: data.rows, summary: data.summary, metaAudit: data.metaAudit, knownChecks },
    slots: { rows: slotRows, summary: slotSummary, heightWindows: HEIGHT_WINDOWS },
    consoleNoise,
  };
};
