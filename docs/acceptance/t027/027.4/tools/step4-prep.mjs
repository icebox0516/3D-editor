// T027.4 Step 4 取证准备探针（027.3 _prep.mjs 范式移植 deadwood）：
//   ① 金丝雀（canvas 拓扑——首位 = 主视口 ≈1292×932）＋ __tree3aPerf 可用性
//   ② seed 路由：每槽最小种子 / 同槽连续对 / Contact Sheet 基（6 槽 × 2 卡每槽 ≥2）/
//      长木批基（9 连 ⊂ 槽 {0,1,2}）/ 域界并置基 / 组景基 / 同槽三连
//   ③ 几何探针：生产路 canonical ×6（bbox 长轴 X / Y 高 / Z 宽 + minY + tri + groups 恒 2）
//      + 非槽种子防御路 ×5 + 恒等断言（双 build 逐位 / 跨卡逐位 / bogus 回落 default）
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5297');
  await setViewport(1920, 1080);
  await sleep(3500);

  const canary = await evalJs(`(() => {
    const cs = [...document.querySelectorAll('canvas')].map((c) => [c.width, c.height]);
    return { canvases: cs, hasPerf: typeof window.__tree3aPerf?.place === 'function' };
  })()`);

  const routing = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {}, pairs = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (pairs[slot] === undefined && mod.shapeSlotOf(s + 1, 6) === slot) pairs[slot] = s;
      if (Object.keys(first).length === 6 && Object.keys(pairs).length === 6) break;
    }
    // Contact Sheet 基：12 枚每槽 ≥2（6 槽 × 双卡 round-robin）
    let contactBase = null;
    for (let base = 200; base < 20000; base++) {
      const counts = [0,0,0,0,0,0];
      for (let i = 0; i < 12; i++) counts[mod.shapeSlotOf(base + i, 6)]++;
      if (Math.min(...counts) >= 2) { contactBase = { base, counts }; break; }
    }
    // 长木批基：9 连全 ⊂ {0,1,2}（×N tri 精算）
    let longBase = null;
    for (let base = 200; base < 20000; base++) {
      let ok = true;
      for (let i = 0; i < 9; i++) if (mod.shapeSlotOf(base + i, 6) > 2) { ok = false; break; }
      if (ok) { longBase = base; break; }
    }
    // 域界并置基：8 枚 deadwood 槽覆盖 ≥5（vs 树桩同框）
    let domainBase = null;
    for (let base = 200; base < 20000; base++) {
      const seen = new Set();
      for (let i = 0; i < 8; i++) seen.add(mod.shapeSlotOf(base + i, 6));
      if (seen.size >= 5) { domainBase = base; break; }
    }
    // 同槽三连基（槽 0——双卡 trio + 合批 dc 面用；树桩域界对照亦用连续对）
    let trioBase = null;
    for (let base = 200; base < 20000; base++) {
      if (mod.shapeSlotOf(base, 6) === 0 && mod.shapeSlotOf(base + 1, 6) === 0 && mod.shapeSlotOf(base + 2, 6) === 0) { trioBase = base; break; }
    }
    // 同槽对（每槽——身份帧备用 + 合批验证）
    const pairAll = {};
    for (let s = 1; s < 50000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (pairAll[slot] === undefined && mod.shapeSlotOf(s + 1, 6) === slot) pairAll[slot] = s;
      if (Object.keys(pairAll).length === 6) break;
    }
    const back = {};
    for (let k = 0; k < 6; k++) {
      const ms = mod.morphSeedOf('asset_deadwood', k);
      back[k] = { morphSeed: ms, routesTo: mod.shapeSlotOf(ms, 6) };
    }
    return { first, pairs, pairAll, contactBase, longBase, domainBase, trioBase, back };
  })()`);

  // 几何探针（生产路 = build({seed: morphSeedOf(id, slot)})——ProceduralSourceCache 契约）
  const geo = await evalJs(`(async () => {
    const mod = await import('/src/runtime/procedural/assets/asset_deadwood.asset.ts');
    const sf = await import('/src/domain/assets/shapeFamily.ts');
    const rows = [];
    const measure = (label, seed, preset) => {
      const src = mod.build({ seed, preset: preset ?? 'default' });
      const g = src.geometry;
      g.computeBoundingBox();
      const bb = g.boundingBox;
      const tri = Math.round((g.index ? g.index.count : g.attributes.position.count) / 3);
      const size = [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z];
      const mats = Array.isArray(src.material) ? src.material : [src.material];
      const row = {
        label, seed, preset: preset ?? 'default', tri, groups: g.groups?.length ?? 0,
        minX: +bb.min.x.toFixed(4), minY: +bb.min.y.toFixed(4),
        maxX: +bb.max.x.toFixed(4), maxY: +bb.max.y.toFixed(4),
        lenX: +size[0].toFixed(4), spanY: +size[1].toFixed(4), spanZ: +size[2].toFixed(4),
        mats: mats.length,
        matKeys: mats.map((m) => m.customProgramCacheKey ? m.customProgramCacheKey() : (m.type + ':' + (m.uuid ? 'inst' : ''))),
      };
      // 躺卧断言面：X 长轴展幅 ≥1.4×Y（模块头域界构造锁）+ 长径比（D≈spanY 非盘槽）
      row.xOverY = +(row.lenX / row.spanY).toFixed(2);
      g.dispose(); mats.forEach((m) => m.dispose());
      rows.push(row);
    };
    for (let slot = 0; slot < 6; slot++) measure('canon-slot' + slot, sf.morphSeedOf('asset_deadwood', slot));
    for (const s of [7, 91, 404, 2027, 65537]) measure('fallback-seed' + s, s);
    // 恒等断言：同槽 canonical 双 build / 跨卡（default↔decayed）/ bogus 卡回落
    const a = mod.build({ seed: sf.morphSeedOf('asset_deadwood', 0), preset: 'default' });
    const b = mod.build({ seed: sf.morphSeedOf('asset_deadwood', 0), preset: 'default' });
    const c = mod.build({ seed: sf.morphSeedOf('asset_deadwood', 0), preset: 'decayed' });
    const same = (x, y) => {
      const px = x.geometry.attributes.position.array, py = y.geometry.attributes.position.array;
      if (px.length !== py.length) return false;
      for (let i = 0; i < px.length; i++) if (px[i] !== py[i]) return false;
      return true;
    };
    const identity = { rebuild: same(a, b), crossCard: same(a, c) };
    [a, b, c].forEach((x) => { x.geometry.dispose(); (Array.isArray(x.material) ? x.material : [x.material]).forEach((m) => m.dispose()); });
    const d1 = mod.build({ seed: sf.morphSeedOf('asset_deadwood', 1), preset: 'bogus' }).material;
    const d2 = mod.build({ seed: sf.morphSeedOf('asset_deadwood', 1), preset: 'default' }).material;
    const c1 = (m) => (Array.isArray(m) ? m[0] : m).color.getHexString();
    const bogusFallsBack = c1(d1) === c1(d2);
    [d1, d2].forEach((m) => (Array.isArray(m) ? m : [m]).forEach((x) => x.dispose()));
    // uv 苔覆帧对齐（站点切片顶点 u≈0.5 = 重力上面——模块头 uv 策略锁）
    const e = mod.build({ seed: sf.morphSeedOf('asset_deadwood', 0), preset: 'default' });
    const uv = e.geometry.attributes.uv, pos = e.geometry.attributes.position;
    let topU = 0, topN = 0;
    for (let i = 0; i < uv.count; i++) {
      if (Math.abs(pos.getY(i)) > 0.05) { topU += Math.abs(uv.getX(i) - 0.5); topN++; }
    }
    e.geometry.dispose(); e.material.forEach?.((m) => m.dispose()) ?? (Array.isArray(e.material) ? e.material.forEach((m) => m.dispose()) : e.material.dispose());
    return { rows, identity, bogusFallsBack, uvTopAbsMean: +(topU / Math.max(1, topN)).toFixed(4) };
  })()`);

  return { canary, routing, geo };
};
