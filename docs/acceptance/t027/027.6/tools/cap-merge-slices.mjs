// T027.6 Step 4 收顶接触带仲裁 v3（merge 顺序切片——决定性；v1 raycast 自比 / v2 容差
// 聚类互污染 两版废弃）：buildRockeryGeometry 的块序 = morph.blocks 序，每块 =
// BoxGeometry(2,2,2,seg,seg,seg) 变换——顶点数恒 6×(seg+1)² 不随变换变。按序切
// position 得每块真实 bbox；判据 = 收顶块真实底 vs 下层块真实顶（穿插/贴合/脱开定论）。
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
    // build 的 params.seed = 槽锚 morphSeed（SourceCache 同源口径——路由种子会被
    // slotIndexOfSeed 回落 slot-0，探针 v3 首版因此错位，本版修正）
    const anchorSeed = (slot) => domain.morphSeedOf('asset_rockery', slot);

    const probe = (slotNo) => {
      const seed = anchorSeed(slotNo);
      const src = rockery.build({ seed });
      const pos = src.geometry.getAttribute('position');
      const spec = rockery.ROCKERY_SLOTS[slotNo];
      const morph = rockery.deriveRockeryMorph(slotNo, seed);
      const segOf = (tier) => (tier === 0 ? spec.seg[0] : tier === 1 ? spec.seg[1] : spec.seg[2]);
      const vcount = (tier) => 6 * (segOf(tier) + 1) ** 2;

      const blocks = [];
      let off = 0;
      for (const b of morph.blocks) {
        const n = vcount(b.tier);
        let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
        for (let v = 0; v < n; v++) {
          const i = (off + v) * 3;
          const x = pos.array[i], y = pos.array[i + 1], z = pos.array[i + 2];
          if (y < minY) minY = y; if (y > maxY) maxY = y;
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
        }
        blocks.push({ tier: b.tier, peak: b.peak, course: b.course,
          planB: +b.bottom.toFixed(3), planT: +b.top.toFixed(3),
          actB: +minY.toFixed(3), actT: +maxY.toFixed(3),
          cx: +b.cx.toFixed(2), cz: +b.cz.toFixed(2),
          spanX: +(maxX - minX).toFixed(2), spanZ: +(maxZ - minZ).toFixed(2), n });
        off += n;
      }
      const consumed = off, total = pos.count;

      const mainIdx = morph.peaks.findIndex((p) => p.role === 'main');
      const main = blocks.map((b, i) => ({ ...b, i })).filter((b) => b.peak === mainIdx);
      const maxTier = Math.max(...main.map((b) => b.tier));
      const cap = main.find((b) => b.tier === maxTier);
      const lowers = main.filter((b) => b.tier === maxTier - 1);
      // 下层顶 = 下层块真实顶的最大值
      const lowerActTop = Math.max(...lowers.map((b) => b.actT));

      src.geometry.dispose(); src.material.dispose();
      return {
        slot: slotNo, H: +morph.height.toFixed(3), vertexAccount: { consumed, total, match: consumed === total },
        mainBlocks: main,
        cap: { tier: cap.tier, actBottom: cap.actB, actTop: cap.actT, planBottom: cap.planB, planTop: cap.planT },
        lowerActTopMax: +lowerActTop.toFixed(3),
        netGap: +(cap.actB - lowerActTop).toFixed(3), // <0 穿插咬合 / ≈0 贴合 / >0 脱开
      };
    };

    const out = {};
    for (const s of [0, 1, 2, 3, 4, 5]) out['slot' + s] = probe(s);
    return out;
  })()`);
};
