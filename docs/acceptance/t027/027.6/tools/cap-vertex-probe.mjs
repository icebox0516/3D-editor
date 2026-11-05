// T027.6 Step 4 收顶接触带仲裁 v2（顶点聚类法——v1 raycast 自比伪影废弃）：
// merge 几何顶点按「水平最近块心 + y ∈ 计划带 ±0.6h 容差」分配回 morph 计划块，
// 实测各块真实 y 范围；判据 = 收顶块实际底 minY vs 下层块（其水平投影区内）实际顶 maxY：
// 负 = 穿插咬合 / 小正 = 贴合 / 大正 = 真脱开。三槽 + 计划对账。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1280, 800);
  await sleep(3000);

  return evalJs(`(async () => {
    let THREE;
    try { THREE = await import('/node_modules/.vite/deps/three.js?v=d53dc4e6'); }
    catch { THREE = await import('/node_modules/.vite/deps/three.js'); }
    const rockery = await import('/src/runtime/procedural/assets/asset_rockery.asset.ts');
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (Object.keys(first).length === 6) break;
    }

    const probe = (seed) => {
      const src = rockery.build({ seed });
      const pos = src.geometry.getAttribute('position');
      const slotNo = mod.shapeSlotOf(seed, 6);
      const morph = rockery.deriveRockeryMorph(slotNo, seed);
      const mainIdx = morph.peaks.findIndex((p) => p.role === 'main');
      const main = morph.blocks.filter((b) => b.peak === mainIdx);
      const maxTier = Math.max(...main.map((b) => b.tier));
      const cap = main.find((b) => b.tier === maxTier);

      // 顶点 → 块分配（水平最近 + y 容差带）
      const assign = new Map(); // blockIdx in morph.blocks -> {minY, maxY, n}
      const p = new THREE.Vector3();
      for (let v = 0; v < pos.count; v++) {
        p.fromBufferAttribute(pos, v);
        let best = -1, bestD = Infinity;
        for (let bi = 0; bi < morph.blocks.length; bi++) {
          const b = morph.blocks[bi];
          const dx = p.x - b.cx, dz = p.z - b.cz;
          const dd = dx * dx + dz * dz;
          const tol = 0.6 * b.h + 0.35;
          if (p.y < b.bottom - tol || p.y > b.top + tol) continue;
          if (dd < bestD) { bestD = dd; best = bi; }
        }
        if (best < 0) continue;
        const rec = assign.get(best) || { minY: Infinity, maxY: -Infinity, n: 0 };
        if (p.y < rec.minY) rec.minY = p.y;
        if (p.y > rec.maxY) rec.maxY = p.y;
        rec.n++;
        assign.set(best, rec);
      }

      const capRec = assign.get(morph.blocks.indexOf(cap));
      // 下层块（主峰 maxTier-1）实际顶 maxY（全块）+ 水平投影区内的顶点 maxY（更严格：
      // 距收顶心 < 0.6×(cap.w/2 + cap.d/2) 的下层顶点）
      const lowers = main.filter((b) => b.tier === maxTier - 1);
      const lowerInfo = lowers.map((b) => {
        const rec = assign.get(morph.blocks.indexOf(b));
        return { tier: b.tier, planTop: +b.top.toFixed(3), planBottom: +b.bottom.toFixed(3),
                 actMinY: rec ? +rec.minY.toFixed(3) : null, actMaxY: rec ? +rec.maxY.toFixed(3) : null, n: rec?.n || 0 };
      });

      // 收顶水平投影区内的下层顶点 maxY（逐顶点精筛）
      let projMaxY = -Infinity;
      const rr = 0.75 * Math.max(cap.w, cap.d);
      for (let v = 0; v < pos.count; v++) {
        p.fromBufferAttribute(pos, v);
        const dx = p.x - cap.cx, dz = p.z - cap.cz;
        if (dx * dx + dz * dz > rr * rr) continue;
        if (p.y > cap.bottom + 0.35) continue;           // 只看收顶计划底以下的顶点
        if (p.y > projMaxY) projMaxY = p.y;
      }

      // 主峰各层块的实际范围表
      const tiers = [];
      for (let t = 0; t <= maxTier; t++) {
        const bs = main.filter((b) => b.tier === t);
        tiers.push(bs.map((b) => {
          const rec = assign.get(morph.blocks.indexOf(b));
          return { planB: +b.bottom.toFixed(2), planT: +b.top.toFixed(2),
                   actB: rec ? +rec.minY.toFixed(2) : null, actT: rec ? +rec.maxY.toFixed(2) : null };
        }));
      }

      src.geometry.dispose(); src.material.dispose();
      return {
        slot: slotNo, H: +morph.height.toFixed(3),
        capPlan: { bottom: +cap.bottom.toFixed(3), top: +cap.top.toFixed(3), h: +cap.h.toFixed(3) },
        capActual: capRec ? { minY: +capRec.minY.toFixed(3), maxY: +capRec.maxY.toFixed(3), n: capRec.n } : null,
        lowerInfo, projLowerMaxY: +projMaxY.toFixed(3),
        gapCapBottomVsProjLower: capRec ? +(capRec.minY - projMaxY).toFixed(3) : null,
        tiers,
      };
    };

    return { slot0: probe(first[0]), slot1: probe(first[1]), slot3: probe(first[3]) };
  })()`);
};
