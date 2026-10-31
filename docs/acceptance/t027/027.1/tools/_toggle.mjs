export default async ({ navigate, setViewport, evalJs, sleep }) => {
  await navigate('http://localhost:5281');
  await setViewport(1920, 1080);
  await sleep(5000);
  const probe = await evalJs(`(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const tog = document.querySelectorAll('.ed-browser__toggle').length;
    let expandedByClick = null;
    const btns = [...document.querySelectorAll('button')].map((b) => b.className).filter((c) => c.includes('browser') || c.includes('toggle'));
    const t = document.querySelector('.ed-browser__toggle');
    if (t) { t.click(); await sleep(1000); }
    const card = document.querySelector('.ed-asset-card[data-asset-id="asset_garden_rock"]');
    return { toggleCount: tog, buttonClasses: btns.slice(0, 8), cardAfterClick: !!card, panelClasses: [...document.querySelectorAll('[class*=ed-browser]')].slice(0, 3).map((e) => e.className) };
  })()`);
  return probe;
};
