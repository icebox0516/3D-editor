// T027.6 Step 4 收顶接触带网格级仲裁（4.5V 三轮判读报「收顶石悬浮」——本地几何定论）：
// 双向 raycast 实测真实 merge 几何（含折脊噪声位移）的块界竖向间隙——
//   向下 ray 命中朝上面（各块顶面）y 降序；向上 ray 命中朝下面（各块底面）y 升序。
// 在收顶块水平投影区采样 N 点：gap = 收顶块底面 y（向上 ray 最高命中）− 其正下方最近
// 朝上面 y（向下 ray 第二命中）。gap > 0 = 真空隙；≤ 0 = 咬合穿插。
// 对照基线 = 主峰 L1→L2 层界同法间隙（4.5V 判咬合位）。三槽（0/1/3）全测。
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

    const probeSlot = (seed) => {
      const src = rockery.build({ seed });
      const geo = src.geometry.clone();
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
      const ray = new THREE.Raycaster();
      const DOWN = new THREE.Vector3(0, -1, 0);
      const UP = new THREE.Vector3(0, 1, 0);
      const cast = (ox, oz, dir) => {
        ray.set(new THREE.Vector3(ox, dir.y > 0 ? -50 : 50, oz), dir.clone());
        return ray.intersectObject(mesh, false).map((h) => +h.point.y.toFixed(4));
      };

      // slotOf：deriveRockeryMorph(slot, seed)——slot 由 seed 路由
      let slotNo = -1;
      for (let s2 = 0; s2 < 6; s2++) {
        // 与 slotIndexOfSeed 同则：seed === morphSeedOf(id, slot) 才是槽种子；first-seed 是路由种子
        // 此处直接用 place 同源路由（shapeSlotOf）得到的 slot
      }
      slotNo = mod.shapeSlotOf(seed, 6);
      const morph = rockery.deriveRockeryMorph(slotNo, seed);
      const mainIdx = morph.peaks.findIndex((p) => p.role === 'main');
      const mainBlocks = morph.blocks.filter((b) => b.peak === mainIdx);
      const maxTier = Math.max(...mainBlocks.map((b) => b.tier));
      const cap = mainBlocks.find((b) => b.tier === maxTier);
      const lower = mainBlocks.filter((b) => b.tier === maxTier - 1);
      const lowerTop = Math.max(...lower.map((b) => b.top));

      // 采样：收顶块 (cx, cz) ± 0.25 尺寸网格 5×5
      const gaps = [];
      const N = 5;
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          const ox = cap.cx + (i / (N - 1) - 0.5) * cap.w * 0.5;
          const oz = cap.cz + (j / (N - 1) - 0.5) * cap.d * 0.5;
          const downs = cast(ox, oz, DOWN); // 朝上面 y 降序
          const ups = cast(ox, oz, UP);     // 朝下面 y 升序
          if (downs.length < 2 || ups.length < 1) continue;
          const topOfLower = downs[1]; // 收顶下最近朝上面
          // 收顶底面 = 低于收顶计划 top 的最高朝下面
          const capBottom = [...ups].reverse().find((y) => y < downs[0] - 1e-3);
          if (capBottom === undefined) continue;
          gaps.push({ x: +ox.toFixed(2), z: +oz.toFixed(2), capBottom, topOfLower, gap: +(capBottom - topOfLower).toFixed(4) });
        }
      }

      // 对照基线：maxTier-1 层块（其底 vs maxTier-2 层顶）中心点同法
      const baseGaps = [];
      if (maxTier - 1 >= 1) {
        const midBlocks = mainBlocks.filter((b) => b.tier === maxTier - 1);
        const below = mainBlocks.filter((b) => b.tier === maxTier - 2);
        const belowTop = Math.max(...below.map((b) => b.top));
        for (const b of midBlocks) {
          const ox = b.cx, oz = b.cz;
          const downs = cast(ox, oz, DOWN);
          const ups = cast(ox, oz, UP);
          if (downs.length < 2 || ups.length < 1) continue;
          const topOfBelow = downs[1];
          const midTop = downs[0];
          const midBottom = [...ups].reverse().find((y) => y < midTop - 1e-3);
          if (midBottom === undefined) continue;
          baseGaps.push({ tier: b.tier, gap: +(midBottom - topOfBelow).toFixed(4) });
        }
      }

      geo.dispose(); mesh.material.dispose(); src.geometry.dispose(); src.material.dispose();
      return {
        slot: slotNo, maxTier,
        capPlan: { cx: +cap.cx.toFixed(2), cz: +cap.cz.toFixed(2), bottom: +cap.bottom.toFixed(3), top: +cap.top.toFixed(3), h: +cap.h.toFixed(3) },
        lowerTopPlan: +lowerTop.toFixed(3),
        planEmbed: +(lowerTop - cap.bottom).toFixed(3), // 计划嵌入量（正值=计划咬合）
        gapSamples: gaps,
        capGapMin: gaps.length ? Math.min(...gaps.map((g) => g.gap)) : null,
        capGapMax: gaps.length ? Math.max(...gaps.map((g) => g.gap)) : null,
        capGapMedian: gaps.length ? [...gaps.map((g) => g.gap)].sort((a, b) => a - b)[Math.floor(gaps.length / 2)] : null,
        baseGaps,
      };
    };

    return { slot0: probeSlot(first[0]), slot1: probeSlot(first[1]), slot3: probeSlot(first[3]) };
  })()`);
};
