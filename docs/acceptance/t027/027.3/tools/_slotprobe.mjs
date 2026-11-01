export default async ({ navigate, evalJs, sleep }) => {
  await navigate('http://localhost:5293');
  await sleep(2500);
  const probe = await evalJs(`(async () => {
    const mod = await import('/src/domain/assets/shapeFamily.ts');
    const first = {}, pairs = {};
    for (let s = 1; s < 20000; s++) {
      const slot = mod.shapeSlotOf(s, 6);
      if (first[slot] === undefined) first[slot] = s;
      if (pairs[slot] === undefined && mod.shapeSlotOf(s + 1, 6) === slot) pairs[slot] = s;
      if (Object.keys(first).length === 6 && Object.keys(pairs).length === 6) break;
    }
    const back = {};
    for (let k = 0; k < 6; k++) {
      const ms = mod.morphSeedOf('asset_field_rock', k);
      back[k] = { morphSeed: ms, routesTo: mod.shapeSlotOf(ms, 6) };
    }
    return { first, pairs, back };
  })()`);
  return probe;
};
