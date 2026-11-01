// T027.4 Step 4 域界/人锚帧 tri 差额仲裁探针：tree_stump / people_standing canonical tri 实测
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5297');
  await setViewport(1920, 1080);
  await sleep(1500);
  return await evalJs(`(async () => {
    const sf = await import('/src/domain/assets/shapeFamily.ts');
    const out = {};
    const measure = async (id) => {
      const mod = await import('/src/runtime/procedural/assets/' + id + '.asset.ts');
      const rows = [];
      for (let slot = 0; slot < 6; slot++) {
        const seed = sf.morphSeedOf(id, slot);
        const src = mod.build({ seed });
        const g = src.geometry;
        const tri = Math.round((g.index ? g.index.count : g.attributes.position.count) / 3);
        rows.push(tri);
        g.dispose(); (Array.isArray(src.material) ? src.material : [src.material]).forEach((m) => m.dispose());
      }
      return rows;
    };
    out.tree_stump = await measure('asset_tree_stump');
    // people_standing：非槽资产（无 shapeFamily?）——build 缺省
    const pm = await import('/src/runtime/procedural/assets/asset_people_standing.asset.ts');
    const ps = pm.build({});
    out.people_standing_default = Math.round((ps.geometry.index ? ps.geometry.index.count : ps.geometry.attributes.position.count) / 3);
    ps.geometry.dispose(); (Array.isArray(ps.material) ? ps.material : [ps.material]).forEach((m) => m.dispose());
    return out;
  })()`);
};
