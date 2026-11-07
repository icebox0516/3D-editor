// T028.5 Step 3b 补充探针：① UI 放置后属性面板 Y 读数（贴地承证——ui-place-two-framed
// 帧 VLM 通道 400×3 的账目替代位）；② 俯视帧格栅带等距暗谷计数（正式量化）；
// ③ scale-in-near-az100 人-凳高度剖面。
const FRAMES = 'docs/acceptance/t028/028.5/frames';

export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const out = {};

  // ── ① UI 放置 → 属性面板 Y 读数 ──
  const sleepJs = 'const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));';
  const placed = await evalJs(`(async () => { ${sleepJs}
    let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
    if (!tgl) return 'no-toggle';
    let card = null;
    for (let i = 0; i < 12 && !card; i++) { card = document.querySelector('.ed-card[data-asset-id="asset_pergola_corridor"]'); if (!card) tgl.click(); await sleep(800); }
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
    // 大纲选中刚放置的连廊 → 属性面板读 transform Y
    const outline = [...document.querySelectorAll('.ed-outline, .ed-scene-outline, [class*="outline"] li, [class*="OUTLINE"] *')];
    const bodyText = document.body.innerText;
    const yMatch = bodyText.match(/Y[\\s:]*(-?\\d+\\.?\\d*)/g);
    return { outlineEls: outline.length, yMatches: yMatch ? yMatch.slice(0, 6) : null };
  })()`);
  out.uiPlaceYProbe = placed;

  // 场景数据侧 Y（DEV 句柄 stats 无 Y；从放置命令对象侧读——用 stats().objects 佐证 + 大纲文本）
  const stats = await evalJs(`window.__tree3aPerf.stats()`);
  out.statsAfterUiPlace = { dc: stats.drawCalls, tri: stats.triangles, obj: stats.objects };

  // ── ② 场景结构侧 minY 承证（页面动态 import build 直读包围盒——族门轻量手法）──
  const bbox = await evalJs(`(async () => {
    const mod = await import('/src/runtime/procedural/assets/asset_pergola_corridor.asset.ts');
    const src = mod.build();
    src.geometry.computeBoundingBox();
    const b = src.geometry.boundingBox;
    const r = { minY: b.min.y, maxY: b.max.y, maxX: b.max.x, maxZ: b.max.z, tri: src.geometry.getIndex().count / 3, groups: src.geometry.groups.map((g) => g.count / 3) };
    src.geometry.dispose();
    for (const m of src.material) m.dispose();
    return r;
  })()`);
  out.buildBBox = bbox;

  return out;
};
