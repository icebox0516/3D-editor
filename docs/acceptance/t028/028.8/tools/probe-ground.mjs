// T028.7 Step 3b 就位探针：① UI 放置后属性面板 Y 读数（贴地承证）；
// ② 运行时包围盒直读（页面动态 import build 直读——minY/maxY/maxX/maxZ/tri/groups
// 逐位对 meta：minY≈0 float32 残差 −5.96e-9 / maxY 2.40 / maxX 2.06×2 = 4.12 /
// maxZ 0.18×2 = 0.36 / tri 164 / groups [140,24]）。
export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const out = {};

  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';
  const placed = await evalJs(`(async () => { ${sleepJs}
    let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
    if (!tgl) return 'no-toggle';
    let card = null;
    for (let i = 0; i < 12 && !card; i++) { card = document.querySelector('.ed-card[data-asset-id="asset_entrance_gate"]'); if (!card) tgl.click(); await sleep(800); }
    if (!card) return 'no-card';
    card.querySelector('.ed-card__main').click();
    await sleep(500);
    const c = document.querySelector('canvas');
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: 900, clientY: 430, button: 0, bubbles: true }));
    await sleep(1200);
    c.dispatchEvent(new PointerEvent('pointerdown', { clientX: 900, clientY: 430, button: 0, bubbles: true }));
    c.dispatchEvent(new PointerEvent('pointerup', { clientX: 900, clientY: 430, button: 0, bubbles: true }));
    await sleep(1500);
    c.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await sleep(800);
    const bodyText = document.body.innerText;
    const yMatch = bodyText.match(/Y[\\s:]*(-?\\d+\\.?\\d*)/g);
    return { yMatches: yMatch ? yMatch.slice(0, 6) : null };
  })()`);
  out.uiPlaceYProbe = placed;

  const stats = await evalJs(`window.__tree3aPerf.stats()`);
  out.statsAfterUiPlace = { dc: stats.drawCalls, tri: stats.triangles, obj: stats.objects };

  const bbox = await evalJs(`(async () => {
    const mod = await import('/src/runtime/procedural/assets/asset_entrance_gate.asset.ts');
    const src = mod.build();
    src.geometry.computeBoundingBox();
    const b = src.geometry.boundingBox;
    const tri = src.geometry.getIndex() ? src.geometry.getIndex().count / 3 : src.geometry.getAttribute('position').count / 3; // 墙合并几何非索引（Extrude/Box toNonIndexed）
    const r = { minY: b.min.y, maxY: b.max.y, maxX: b.max.x, minX: b.min.x, maxZ: b.max.z, tri, groups: src.geometry.groups.map((g) => g.count / 3) };
    src.geometry.dispose();
    for (const m of src.material) m.dispose();
    return r;
  })()`);
  out.buildBBox = bbox;

  return out;
};
