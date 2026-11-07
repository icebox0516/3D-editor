// 探针：亭卡 DOM 结构（单卡资产——色点条渲染与否/类名）
export default async ({ navigate, setViewport, evalJs, screenshot, sleep }) => {
  await navigate('http://localhost:5173');
  await setViewport(1920, 1080);
  await sleep(3500);
  const r = await evalJs(`(async () => {
    const sleep=(ms)=>new Promise((r)=>setTimeout(r,ms));
    let tgl = null; for (let i = 0; i < 30 && !tgl; i++) { tgl = document.querySelector('.ed-browser__toggle'); if (!tgl) await sleep(500); }
    if (!tgl) return 'no-toggle';
    let card = null;
    for (let i = 0; i < 12 && !card; i++) { card = document.querySelector('.ed-card[data-asset-id="asset_garden_pavilion"]'); if (!card) tgl.click(); await sleep(800); }
    if (!card) return 'no-card';
    const bld = [...document.querySelectorAll('.ed-chip')].find((c) => c.textContent.trim().startsWith('building'));
    if (bld) { bld.click(); await sleep(700); }
    return {
      name: card.querySelector('.ed-card__name')?.textContent ?? null,
      html: card.innerHTML.slice(0, 600),
      dotCount: card.querySelectorAll('.ed-card__preset-dot').length,
      presetEls: [...card.querySelectorAll('[class*="preset"]')].map((e) => e.className + '|' + (e.title ?? '')),
    };
  })()`);
  return r;
};
