// T027.3 Step 4 取证准备探针：金丝雀（canvas 拓扑）+ seed 路由 + 几何埋深探针（生产 morphSeed × 6 槽 + 非槽种子防御路）。
// 机位口径沿 027.2 O-1 实证协议：place → view(方向) → freezeTime(25) → Home（place 自动对焦覆盖 view 落距）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);

  // 金丝雀：canvas 拓扑（主视口 ≈ 1292×932 三 canvas 首位口径，027.1/027.2 实测）
  const canary = await evalJs(`(() => {
    const cs = [...document.querySelectorAll('canvas')].map((c) => [c.width, c.height]);
    return { canvases: cs, hasPerf: typeof window.__tree3aPerf?.place === 'function' };
  })()`);

  // seed 路由：每槽最小种子 + 同槽连续对 + Contact Sheet 基候选（027.2 惯例口径）
  const routing = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {}, pairs = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (pairs[slot] === undefined && mod.shapeSlotOf(s + 1, 6) === slot) pairs[slot] = s;
      if (Object.keys(first).length === 6 && Object.keys(pairs).length === 6) break;
    }
    let contactBase = null;
    for (let base = 200; base < 20000; base++) {
      const counts = [0,0,0,0,0,0];
      for (let i = 0; i < 18; i++) counts[mod.shapeSlotOf(base + i, 6)]++;
      if (Math.min(...counts) >= 2) { contactBase = { base, counts }; break; }
    }
    // 域界并置组基：field_rock 随机组（8 枚槽覆盖 ≥5）候选
    let groupBase = null;
    for (let base = 200; base < 20000; base++) {
      const seen = new Set();
      for (let i = 0; i < 8; i++) seen.add(mod.shapeSlotOf(base + i, 6));
      if (seen.size >= 5) { groupBase = base; break; }
    }
    const back = {};
    for (let k = 0; k < 6; k++) {
      const ms = mod.morphSeedOf('asset_field_rock', k);
      back[k] = { morphSeed: ms, routesTo: mod.shapeSlotOf(ms, 6) };
    }
    return { first, pairs, contactBase, groupBase, back };
  })()`);

  // 几何探针：生产路（每槽 canonical morphSeed——ProceduralSourceCache 契约第一锁）+ 非槽种子防御路（回落 slot-0 消费该种子）
  const geo = await evalJs(`(async () => {
    const mod = await import('/src/runtime/procedural/assets/asset_field_rock.asset.ts');
    const sf = await import('/src/domain/assets/shapeFamily.ts');
    const rows = [];
    const measure = (label, seed, preset) => {
      const src = mod.build({ seed, preset: preset ?? 'default' });
      const g = src.geometry;
      g.computeBoundingBox();
      const bb = g.boundingBox;
      const tri = Math.round((g.index ? g.index.count : g.attributes.position.count) / 3);
      const size = [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z];
      const row = {
        label, seed, preset: preset ?? 'default', tri, groups: g.groups?.length ?? 0,
        minY: +bb.min.y.toFixed(4), maxY: +bb.max.y.toFixed(4),
        sx: +size[0].toFixed(4), sy: +size[1].toFixed(4), sz: +size[2].toFixed(4),
      };
      row.H = +(row.maxY - row.minY).toFixed(4);
      row.burial = +(Math.abs(row.minY) / row.H).toFixed(4);
      row.dia = +Math.max(row.sx, row.sy, row.sz).toFixed(4);
      g.dispose();
      src.material.dispose();
      rows.push(row);
    };
    // 生产路：6 槽 canonical（PSC 契约 build({seed: morphSeedOf(id, slot)})）
    for (let slot = 0; slot < 6; slot++) {
      measure('canon-slot' + slot, sf.morphSeedOf('asset_field_rock', slot));
    }
    // 防御路：非槽种子回落 slot-0 谱位消费该种子（5 枚抽样——埋入比带 [0.17,0.25] 槽 0 带内）
    for (const s of [7, 91, 404, 2027, 65537]) {
      measure('fallback-seed' + s, s);
    }
    // 几何恒等断言：同槽 canonical 双 build 逐位一致 + 双卡（preset）同几何
    const a = mod.build({ seed: sf.morphSeedOf('asset_field_rock', 2), preset: 'default' });
    const b = mod.build({ seed: sf.morphSeedOf('asset_field_rock', 2), preset: 'default' });
    const c = mod.build({ seed: sf.morphSeedOf('asset_field_rock', 2), preset: 'moss' });
    const same = (x, y) => {
      const px = x.geometry.attributes.position.array, py = y.geometry.attributes.position.array;
      if (px.length !== py.length) return false;
      for (let i = 0; i < px.length; i++) if (px[i] !== py[i]) return false;
      return true;
    };
    const identity = { rebuild: same(a, b), crossCard: same(a, c) };
    [a, b, c].forEach((x) => { x.geometry.dispose(); x.material.dispose(); });
    // 未知卡回落 default 断言（材质色同源）
    const d1 = mod.build({ seed: sf.morphSeedOf('asset_field_rock', 0), preset: 'bogus' }).material;
    const d2 = mod.build({ seed: sf.morphSeedOf('asset_field_rock', 0), preset: 'default' }).material;
    const bogusFallsBack = d1.color.getHexString() === d2.color.getHexString();
    d1.dispose(); d2.dispose();
    return { rows, identity, bogusFallsBack };
  })()`);

  return { canary, routing, geo };
};
