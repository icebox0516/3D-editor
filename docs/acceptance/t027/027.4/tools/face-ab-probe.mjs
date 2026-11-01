// T027.4 Step 2 断面恒色仲裁探针：VLM 判读双卡断口「颜色不同」vs 设计「两卡同值同键」
// ——浏览器内 import 资产模块 build 双卡，比组 1 材质 color hex / program key / 逐 uniform。
export default async ({ navigate, evalJs, sleep }) => {
  await navigate('http://localhost:5297');
  await sleep(2500);
  return await evalJs(`(async () => {
    const mod = await import('/src/runtime/procedural/assets/asset_deadwood.asset.ts');
    const a = mod.build({ seed: 8 });           // slot0 连续对（pairs['0']=8 同槽两枚）
    const b = mod.build({ seed: 8, preset: 'decayed' });
    const face = (s) => (Array.isArray(s.material) ? s.material : [s.material])[1];
    const bark = (s) => (Array.isArray(s.material) ? s.material : [s.material])[0];
    const fa = face(a), fb = face(b);
    const out = {
      faceColorDefault: fa.color.getHexString(),
      faceColorDecayed: fb.color.getHexString(),
      faceColorEqual: fa.color.getHexString() === fb.color.getHexString(),
      faceKeyDefault: fa.customProgramCacheKey(),
      faceKeyDecayed: fb.customProgramCacheKey(),
      faceKeyEqual: fa.customProgramCacheKey() === fb.customProgramCacheKey(),
      faceRoughEqual: fa.roughness === fb.roughness,
      barkKeyDefault: bark(a).customProgramCacheKey(),
      barkKeyDecayed: bark(b).customProgramCacheKey(),
      groupCountEqual: a.geometry.groups.length === b.geometry.groups.length,
      groupsLen: a.geometry.groups.length,
    };
    a.geometry.dispose(); b.geometry.dispose();
    for (const m of [fa, fb, bark(a), bark(b)]) m.dispose();
    return out;
  })()`);
};
