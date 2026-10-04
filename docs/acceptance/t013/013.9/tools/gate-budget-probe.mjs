// T013.9 花木族族门 ① 预算全表探针（spine §5 / D46 七件套之一）：
// 8 成员 × 双卡 × 三档 = 48 组合运行时实数——页面动态 import 直读几何（012.5 预算探针
// 轻量手法：免 vitest 临时文件，沿先例派生 + 花木族差异 = preset 第四参 + bark/card
// 双组分解）。每组 bark（组 0）/ card（组 1）/ total 三角形实数 + lod-spec §5.2 阔叶行
// 落带判定（High ≤ 40000 / Mid 6000–10000 / Low 1500–3000）+ meta.triangleCount 对账
// （High default 逐位一致复证）。slot-0 锚点 seed = morphSeedOf(assetId, 0)。
// 双卡位：yedoensis/persica/mume = default|foliage（花先叶型）；其余五成员 =
// default|blossom（花叶同放型）——013.9 任务书承接清单③卡位语义。
// 环境要求：dev server localhost:5173 + CDP 9333（headless chrome）。
export default async ({ navigate, setViewport, evalJs }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);

  await evalJs(`
    (function () {
      window.__t0139log = [];
      const push = (kind) => (...args) => window.__t0139log.push(kind + ':' + args.map(String).join(' '));
      window.__t0139origError = console.error; window.__t0139origWarn = console.warn;
      console.error = push('error'); console.warn = push('warn');
    })()
  `, { awaitPromise: false });

  const budget = await evalJs(`
    (async () => {
      const { mulberry32 } = await import('/src/core/random.ts');
      const { morphSeedOf } = await import('/src/domain/assets/shapeFamily.ts');
      // 族谱序（拼图/混植同序）；altCard = 第二卡位（花先叶 foliage / 花叶同放 blossom）
      const members = [
        { sp: 'yedoensis',      alt: 'foliage' },
        { sp: 'cerasifera',     alt: 'blossom' },
        { sp: 'persica',        alt: 'foliage' },
        { sp: 'mume',           alt: 'foliage' },
        { sp: 'spectabilis',    alt: 'blossom' },
        { sp: 'micromalus',     alt: 'blossom' },
        { sp: 'lagerstroemia',  alt: 'blossom' },
        { sp: 'osmanthus',      alt: 'blossom' },
      ];
      const cap = (s) => s[0].toUpperCase() + s.slice(1);
      const bandOf = (lv, total) =>
        lv === 'high' ? (total <= 40000 ? 'in-band' : 'OVER')
          : lv === 'mid' ? (total >= 6000 && total <= 10000 ? 'in-band' : (total < 6000 ? 'UNDER' : 'OVER'))
          : (total >= 1500 && total <= 3000 ? 'in-band' : (total < 1500 ? 'UNDER' : 'OVER'));
      const out = { rows: [], summary: null };
      let over = 0, under = 0, inBand = 0, metaMismatch = [];
      for (const m of members) {
        const geoMod = await import('/src/runtime/procedural/tree/' + m.sp + '/' + m.sp + 'Geometry.ts');
        const assetMod = await import('/src/runtime/procedural/assets/asset_tree_' + m.sp + '.asset.ts');
        const seed = morphSeedOf('asset_tree_' + m.sp, 0);
        for (const preset of ['default', m.alt]) {
          for (const lv of ['high', 'mid', 'low']) {
            const built = geoMod['build' + cap(m.sp) + 'Geometry'](mulberry32(seed), undefined, lv, preset);
            const bark = (built.geometry.groups[0]?.count ?? 0) / 3;
            const card = (built.geometry.groups[1]?.count ?? 0) / 3;
            const total = bark + card;
            built.geometry.dispose();
            const band = bandOf(lv, total);
            if (band === 'in-band') inBand++; else if (band === 'OVER') over++; else under++;
            const row = { member: m.sp, preset, level: lv, bark, card, total, band };
            // meta.triangleCount 对账（声明面 = High 档实数——仅 default 卡位对账）
            if (lv === 'high' && preset === 'default') {
              row.metaTriangleCount = assetMod.meta.triangleCount;
              row.metaEqHigh = assetMod.meta.triangleCount === total;
              if (!row.metaEqHigh) metaMismatch.push(m.sp);
            }
            out.rows.push(row);
          }
        }
      }
      out.summary = { combos: out.rows.length, inBand, over, under, metaMismatch,
        conclusion: over === 0 && under === 0
          ? '48/48 全落阔叶行带内（High ≤40K / Mid 6–10K / Low 1.5–3K）'
          : over + ' 组越上带 / ' + under + ' 组落下带（详见 rows band 列）' };
      return out;
    })()
  `);

  const consoleNoise = await evalJs('(function(){ console.error = window.__t0139origError; console.warn = window.__t0139origWarn; return window.__t0139log })()');
  return { budget, consoleNoise };
};
