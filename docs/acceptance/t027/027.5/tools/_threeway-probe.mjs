// T027.5 Step 4 三方并置帧 canonical triSum 补算（恢复代理——批 A result 只存了
// expectDomain/expectChain，domain-three-way 帧 12006 的期望源缺失；本探针页内重挂
// step4-batch.mjs 同款 triOf helper 补算 expectThreeWay）。
import { writeFileSync } from 'node:fs';

export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const TRI_SS = { 0: 432, 1: 432, 2: 432, 3: 384, 4: 384, 5: 256 };
  const helper = await evalJs(`(async () => {
    const sf = await import('/src/domain/assets/shapeFamily.ts');
    const TRI_SS = ${JSON.stringify(TRI_SS)};
    const cache = {};
    const triOf = async (assetId, seed) => {
      if (assetId === 'asset_stepping_stone') return TRI_SS[sf.shapeSlotOf(seed, 6)];
      const mods = { asset_garden_rock: () => import('/src/runtime/procedural/assets/asset_garden_rock.asset.ts'),
                     asset_field_rock: () => import('/src/runtime/procedural/assets/asset_field_rock.asset.ts') };
      if (!cache[assetId]) {
        const m = await mods[assetId]();
        cache[assetId] = { mod: m, size: m.GARDEN_ROCK_SLOTS?.length ?? m.FIELD_ROCK_SLOTS?.length ?? null };
      }
      const sz = cache[assetId].size;
      if (!sz) return null;
      const slot = sf.shapeSlotOf(seed, sz);
      const key = assetId + ':' + slot;
      if (!cache[key]) {
        const src = cache[assetId].mod.build({ seed: sf.morphSeedOf(assetId, slot) });
        cache[key] = Math.round((src.geometry.index ? src.geometry.index.count : src.geometry.attributes.position.count) / 3);
        src.geometry.dispose(); (Array.isArray(src.material) ? src.material : [src.material]).forEach((m) => m.dispose());
      }
      return cache[key];
    };
    const threeWay = ['asset_stepping_stone', 'asset_garden_rock', 'asset_field_rock'];
    let t = 0; const slots = [];
    for (let i = 0; i < 15; i++) {
      const id = threeWay[i % 3], seed = 201 + i;
      const tri = await triOf(id, seed);
      if (tri === null) return { error: 'null-tri', at: i };
      t += tri;
      slots.push(id === 'asset_stepping_stone' ? sf.shapeSlotOf(seed, 6) : tri);
    }
    return { triSum: t, detail: slots };
  })()`);
  writeFileSync('docs/acceptance/t027/027.5/tools/_threeway-probe.result.json', JSON.stringify({ expectThreeWay: helper }, null, 2));
  return helper;
};
