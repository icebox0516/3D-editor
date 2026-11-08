// T028.9 族门 件① 预算全表探针：8 入口 × 15 卡页面动态 import 直读几何（spine §5 轻量手法）。
// 每资产：meta 身份（presets/taxonomy/triangleCount/proceduralProfile/variants/levels）
// + build 直读（tri 实数 / groups 组序与恒色组 / 包围盒 H,W / minY）
// + 跨卡几何同构（position+index FNV 哈希逐位）+ 未知卡回退 + presets 非空（D44）。
// 探针几何不进场景，读后 dispose。
import { writeFileSync } from 'node:fs';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3000);

  const out = await evalJs(`(async () => {
    const IDS = ['asset_pergola','asset_guard_booth','asset_power_cabinet','asset_garden_pavilion',
      'asset_pergola_corridor','asset_garden_bridge','asset_garden_wall','asset_entrance_gate'];
    const fnv = (arr) => { let h = 0x811c9dc5; for (let i = 0; i < arr.length; i++) { h ^= arr[i]; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); };
    const geoHash = (g) => {
      const pos = g.getAttribute('position');
      const idx = g.getIndex();
      return fnv(new Float32Array(pos.array)) + '/' + (idx ? fnv(new Uint32Array(idx.array)) : '-');
    };
    const results = [];
    for (const id of IDS) {
      const mod = await import('/src/runtime/procedural/assets/' + id + '.asset.ts');
      const meta = mod.meta;
      const cardIds = [null, ...meta.presets.map((p) => p.id), 'no-such-card'];
      const perCard = [];
      for (const card of cardIds) {
        const src = mod.build(card ? { seed: 1, preset: card } : { seed: 1 });
        const g = src.geometry;
        g.computeBoundingBox();
        const bb = g.boundingBox;
        const mats = Array.isArray(src.material) ? src.material : [src.material];
        const groups = (g.groups || []).map((gr, i) => ({
          gi: i, materialIndex: gr.materialIndex, tri: gr.count / 3,
          color: '#' + mats[gr.materialIndex].color.getHexString(),
          roughness: +mats[gr.materialIndex].roughness.toFixed(3),
          metalness: +mats[gr.materialIndex].metalness.toFixed(3),
          matType: mats[gr.materialIndex].type,
        }));
        perCard.push({
          card: card ?? '(default)',
          tri: g.getIndex() ? g.getIndex().count / 3 : g.getAttribute('position').count / 3,
          groups,
          hash: geoHash(g),
          minY: +bb.min.y.toFixed(6), maxY: +bb.max.y.toFixed(6),
          minX: +bb.min.x.toFixed(4), maxX: +bb.max.x.toFixed(4),
          minZ: +bb.min.z.toFixed(4), maxZ: +bb.max.z.toFixed(4),
        });
        g.dispose();
        mats.forEach((m) => m.dispose());
        if (src.customDepthMaterial) src.customDepthMaterial.dispose();
      }
      const def = perCard[0];
      const H = +(def.maxY - def.minY).toFixed(3);
      const W = +Math.max(def.maxX - def.minX, def.maxZ - def.minZ).toFixed(3);
      // 恒色组/变卡组：跨全部已声明卡比对每组 color（unknown 回退应与 default 全同）
      const declared = perCard.slice(0, 1 + meta.presets.length);
      const varyingGroups = [], constantGroups = [];
      for (let gi = 0; gi < def.groups.length; gi++) {
        const colors = new Set(declared.map((c) => c.groups[gi].color));
        (colors.size > 1 ? varyingGroups : constantGroups).push(gi);
      }
      const unknown = perCard[perCard.length - 1];
      results.push({
        id, name: meta.name, taxonomy: meta.taxonomy,
        presets: meta.presets.map((p) => ({ id: p.id, label: p.label, swatch: '#' + p.color?.toString?.(16) ?? p.swatch })),
        presetsNonEmpty: meta.presets.length >= 1,
        triMeta: meta.triangleCount, triRuntime: def.tri,
        groupsRuntime: def.groups.map((gr) => gr.tri),
        groupSumEqualsTri: def.groups.reduce((s, gr) => s + gr.tri, 0) === def.tri,
        levelsDeclared: meta.levels ?? null, representations: meta.representations ?? null,
        scaleJitter: meta.variants?.scaleJitter ?? '(undeclared)',
        proceduralProfile: meta.proceduralProfile,
        runtimeBounds: { minY: def.minY, maxY: def.maxY, H, W, X: +(def.maxX - def.minX).toFixed(3), Z: +(def.maxZ - def.minZ).toFixed(3) },
        crossCardGeometryIsomorphic: new Set(perCard.map((c) => c.hash)).size === 1,
        crossCardTriIdentical: new Set(perCard.map((c) => c.tri)).size === 1,
        varyingGroups, constantGroups,
        unknownCardFallsBack: unknown.hash === def.hash && unknown.groups.map((g) => g.color).join() === def.groups.map((g) => g.color).join(),
        perCard: perCard.map((c) => ({ card: c.card, tri: c.tri, colors: c.groups.map((g) => g.color) })),
        groupDetail: def.groups,
      });
    }
    return { assets: results, timestamp: new Date().toISOString() };
  })()`);

  writeFileSync('docs/acceptance/t028/028.9/tools/batch1-budget-probe.result.json', JSON.stringify(out, null, 2));
  return {
    summary: out.assets.map((a) => `${a.name}: tri ${a.triRuntime}/${a.triMeta} groups [${a.groupsRuntime}] H ${a.runtimeBounds.H} W ${a.runtimeBounds.W} minY ${a.runtimeBounds.minY} iso ${a.crossCardGeometryIsomorphic} vary [${a.varyingGroups}] const [${a.constantGroups}] unknown-fallback ${a.unknownCardFallsBack} presets ${a.presets.length} levels ${a.levelsDeclared}`),
  };
};
