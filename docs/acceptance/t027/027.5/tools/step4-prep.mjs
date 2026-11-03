// T027.5 Step 4 取证准备探针（027.4 step4-prep 范式移植 stepping_stone）：
//   ① 金丝雀（canvas 拓扑——首位 = 主视口 ≈1292×932）＋ __tree3aPerf 可用性 ＋ WebGL2 可用性
//   ② seed 路由：每槽最小种子 / 同槽连续对 / 同槽最长 run / Contact Sheet 基（18 枚每槽恰 3）/
//      成链 9 枚基（≤2 槽子集）/ 域界并置基（SS 取种子覆盖 ≥5 槽）/ 反 canonical 校验
//   ③ 几何探针：生产路 canonical ×6（进深短边 d / maxY 出露 E / minY −B / 全厚 T / 厚径比 T/d /
//      包围盒水平长边 / 顶面 y 极差 / tri / 单材质无 groups）+ 非槽种子防御路 ×5 +
//      恒等断言（双 build 逐位 / 跨卡逐位〔presetSplits 不声明〕/ bogus 卡回落 default）
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  const canary = await evalJs(`(() => {
    const cs = [...document.querySelectorAll('canvas')].map((c) => [c.width, c.height]);
    const gl = document.createElement('canvas').getContext('webgl2');
    return { canvases: cs, hasPerf: typeof window.__tree3aPerf?.place === 'function', webgl2: !!gl };
  })()`);

  const routing = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const slotOf = (s) => mod.shapeSlotOf(s, 6);
    // first / pairs
    const first = {}, pairs = {};
    for (let s = 1; s < 20000; s++) {
      const k = slotOf(s);
      if (first[k] === undefined) first[k] = s;
      if (pairs[k] === undefined && slotOf(s + 1) === k) pairs[k] = s;
      if (Object.keys(first).length === 6 && Object.keys(pairs).length === 6) break;
    }
    // 同槽最长 run（≤60000）——「N 实例合 1 桶」取证基
    let bestRun = null;
    let cur = 1, curLen = 1;
    for (let s = 2; s <= 60000; s++) {
      if (slotOf(s) === slotOf(s - 1)) { curLen++; if (!bestRun || curLen > bestRun.len) bestRun = { base: s - curLen + 1, len: curLen, slot: slotOf(s) }; }
      else { curLen = 1; }
    }
    const runCap = Math.min(bestRun.len, 6);
    // Contact Sheet 基：18 枚每槽恰 3（6 槽 × 三卡 round-robin 每槽一卡一枚）
    let contactBase = null;
    for (let base = 200; base < 20000; base++) {
      const counts = [0,0,0,0,0,0];
      for (let i = 0; i < 18; i++) counts[slotOf(base + i)]++;
      if (counts.every((c) => c === 3)) { contactBase = { base, counts }; break; }
    }
    // 成链 9 枚基：9 连 ⊆ ≤2 槽（tri 精算 + dc 桶数面）
    let chain9 = null;
    for (let base = 200; base < 20000; base++) {
      const seen = new Set();
      for (let i = 0; i < 9; i++) seen.add(slotOf(base + i));
      if (seen.size <= 2) { chain9 = { base, slots: [...Array(9)].map((_, i) => slotOf(base + i)) }; break; }
    }
    // 域界并置基：assetIds [SS,SS,GR,GR]×4 → SS 消费 seed 偏移 {0,1,4,5,8,9,12,13} 覆盖 ≥5 槽
    let domainBase = null;
    for (let base = 200; base < 20000; base++) {
      const seen = new Set();
      for (const off of [0,1,4,5,8,9,12,13]) seen.add(slotOf(base + off));
      if (seen.size >= 5) { domainBase = base; break; }
    }
    // 反 canonical 校验：morphSeedOf(id, slot) 路由回本槽
    const back = {};
    for (let k = 0; k < 6; k++) {
      const ms = mod.morphSeedOf('asset_stepping_stone', k);
      back[k] = { morphSeed: ms, routesTo: slotOf(ms) };
    }
    return { first, pairs, bestRun, runCap, contactBase, chain9, domainBase, back };
  })()`);

  // 几何探针（生产路 = build({seed: morphSeedOf(id, slot)})——ProceduralSourceCache 契约）
  const geo = await evalJs(`(async () => {
    const mod = await import('/src/runtime/procedural/assets/asset_stepping_stone.asset.ts');
    const sf = await import('/src/domain/assets/shapeFamily.ts');
    const rows = [];
    const measure = (label, seed, preset) => {
      const src = mod.build({ seed, preset: preset ?? 'default' });
      const g = src.geometry;
      g.computeBoundingBox();
      const bb = g.boundingBox;
      const tri = Math.round((g.index ? g.index.count : g.attributes.position.count) / 3);
      const spanX = bb.max.x - bb.min.x, spanY = bb.max.y - bb.min.y, spanZ = bb.max.z - bb.min.z;
      // 顶面 y 极差：法线朝上顶点（y > bb.max.y - 0.003）的 y 覆盖带（近似——顶面场起伏带）
      const pos = g.attributes.position;
      let topMin = Infinity, topMax = -Infinity, topN = 0;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        if (y > bb.max.y - 0.01) { topMin = Math.min(topMin, y); topMax = Math.max(topMax, y); topN++; }
      }
      const mats = Array.isArray(src.material) ? src.material : [src.material];
      const row = {
        label, tri,
        minY: +bb.min.y.toFixed(3), maxY: +bb.max.y.toFixed(3),
        spanX: +spanX.toFixed(3), spanY: +spanY.toFixed(3), spanZ: +spanZ.toFixed(3),
        bboxLongH: +Math.max(spanX, spanZ).toFixed(3), bboxShortH: +Math.min(spanX, spanZ).toFixed(3),
        fullT: +(spanY).toFixed(3),
        exposureE: +bb.max.y.toFixed(3),
        topSpread: +(topMax - topMin).toFixed(3),
        materialArray: Array.isArray(src.material), materialCount: mats.length,
        groups: g.groups.length,
        programKeys: mats.map((m) => m.customProgramCacheKey?.() ?? m.type),
      };
      g.dispose(); mats.forEach((m) => m.dispose());
      return row;
    };
    // canonical ×6（含厚径比 T/d——d = 包围盒水平短边〔进深第一尺寸构造值对照模块头 d 列〕）
    for (let slot = 0; slot < 6; slot++) {
      const r = measure('slot' + slot, sf.morphSeedOf('asset_stepping_stone', slot));
      const d = r.bboxShortH;
      r.ratioTd = +(r.fullT / d).toFixed(3);
      rows.push(r);
    }
    // 防御路 ×5：非槽种子回落 slot-0 谱位
    const defense = [];
    for (const s of [7, 91, 404, 2027, 65537]) {
      const r = measure('defense-seed-' + s, s);
      defense.push({ seed: s, tri: r.tri, bboxLongH: r.bboxLongH, minY: r.minY, maxY: r.maxY });
    }
    // 恒等断言：同槽 canonical 双 build 逐位（顶点数 + 首尾顶点坐标）/ 跨卡逐位（default↔moss↔ochre）/ bogus 回落
    const idem = [];
    for (const slot of [0, 3, 5]) {
      const seed = sf.morphSeedOf('asset_stepping_stone', slot);
      const a = mod.build({ seed, preset: 'default' });
      const b = mod.build({ seed, preset: 'default' });
      const m = mod.build({ seed, preset: 'moss' });
      const o = mod.build({ seed, preset: 'ochre' });
      const bogus = mod.build({ seed, preset: 'bogus-card' });
      const pa = a.geometry.attributes.position, pb = b.geometry.attributes.position,
            pm = m.geometry.attributes.position, po = o.geometry.attributes.position,
            pz = bogus.geometry.attributes.position;
      const sameAll = pa.count === pb.count && pa.count === pm.count && pa.count === po.count && pa.count === pz.count;
      let bitwise = sameAll;
      if (sameAll) {
        for (let i = 0; i < pa.count; i++) {
          if (pa.getX(i) !== pb.getX(i) || pa.getX(i) !== pm.getX(i) || pa.getX(i) !== po.getX(i) || pa.getX(i) !== pz.getX(i)) { bitwise = false; break; }
          if (pa.getZ(i) !== pb.getZ(i) || pa.getZ(i) !== pm.getZ(i) || pa.getZ(i) !== po.getZ(i) || pa.getZ(i) !== pz.getZ(i)) { bitwise = false; break; }
        }
      }
      // bogus 底色 == default 底色（回落断言——单材质形态：比 material.color）
      const cDefault = (Array.isArray(a.material) ? a.material[0] : a.material).color.getHexString();
      const cBogus = (Array.isArray(bogus.material) ? bogus.material[0] : bogus.material).color.getHexString();
      idem.push({ slot, posCount: pa.count, crossPresetBitwise: bitwise, bogusFallsBack: cDefault === cBogus, cDefault });
      [a, b, m, o, bogus].forEach((src) => { src.geometry.dispose(); (Array.isArray(src.material) ? src.material : [src.material]).forEach((mm) => mm.dispose()); });
    }
    return { rows, defense, idem };
  })()`);

  return { canary, routing, geo };
};
