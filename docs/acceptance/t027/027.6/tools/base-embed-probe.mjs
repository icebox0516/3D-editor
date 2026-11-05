// T027.6 Step 4 补充复核：全槽全块（含拉底环 tier0 与次/配峰收顶）实际 y 底账——
// 判据：拉底块实际底应 = −burial（连续基底埋置，数学恒定）；各峰收顶层脱开范围。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1280, 800);
  await sleep(3000);

  return evalJs(`(async () => {
    let THREE;
    try { THREE = await import('/node_modules/.vite/deps/three.js?v=d53dc4e6'); }
    catch { THREE = await import('/node_modules/.vite/deps/three.js'); }
    const rockery = await import('/src/runtime/procedural/assets/asset_rockery.asset.ts');
    const domain = await import('/src/domain/assets/index.ts');
    const anchorSeed = (slot) => domain.morphSeedOf('asset_rockery', slot);

    const probe = (slotNo) => {
      const seed = anchorSeed(slotNo);
      const src = rockery.build({ seed });
      const pos = src.geometry.getAttribute('position');
      const spec = rockery.ROCKERY_SLOTS[slotNo];
      const morph = rockery.deriveRockeryMorph(slotNo, seed);
      const segOf = (tier) => (tier === 0 ? spec.seg[0] : tier === 1 ? spec.seg[1] : spec.seg[2]);
      const vcount = (tier) => 6 * (segOf(tier) + 1) ** 2;

      const out = [];
      let off = 0;
      for (const b of morph.blocks) {
        const n = vcount(b.tier);
        let minY = Infinity, maxY = -Infinity;
        for (let v = 0; v < n; v++) {
          const i = (off + v) * 3;
          const y = pos.array[i + 1];
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
        out.push({ tier: b.tier, peak: b.peak, planB: +b.bottom.toFixed(3), planT: +b.top.toFixed(3), actB: +minY.toFixed(3), actT: +maxY.toFixed(3) });
        off += n;
      }
      src.geometry.dispose(); src.material.dispose();
      // 拉底块底一致性 + 各峰收顶脱开
      const base = out.filter((b) => b.tier === 0);
      const baseBottoms = [...new Set(base.map((b) => b.actB))];
      const caps = [];
      for (let pk = 0; pk < morph.peaks.length; pk++) {
        const pkBlocks = out.filter((b) => b.peak === pk);
        if (!pkBlocks.length) continue;
        const maxT = Math.max(...pkBlocks.map((b) => b.tier));
        const cap = pkBlocks.find((b) => b.tier === maxT);
        const lowerTop = Math.max(...pkBlocks.filter((b) => b.tier === maxT - 1).map((b) => b.actT));
        caps.push({ peak: pk, role: morph.peaks[pk].role, capTier: maxT, capActB: cap.actB, lowerActT: +lowerTop.toFixed(3), netGap: +(cap.actB - lowerTop).toFixed(3) });
      }
      return { slot: slotNo, burial: +morph.burial.toFixed(3), baseBottoms, baseN: base.length, caps };
    };

    const res = {};
    for (let s = 0; s < 6; s++) res['slot' + s] = probe(s);
    return res;
  })()`);
};
