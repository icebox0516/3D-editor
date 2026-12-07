// 临时取证脚本（写字楼 4 资产任务用，收尾删除）：对 building-probe 页逐视图截图。
// 用法：node temp/building-probe-shots.mjs <端口> <输出目录> <视图逗号串|all>
// 实测定档（2026-12-03）：有头 + 每视图独立浏览器 + 不带自定义启动参数时真
// GPU（RTX 2080 Ti）约 37fps、probe-ready 秒级到位；复用浏览器或加
// --window-size 参数会拖死 GPU 路径导致 probe-ready 超时（记档勿回退）。
import { chromium } from 'playwright';

const [port, outDir, viewsArg] = process.argv.slice(2);
const ALL_VIEWS = ['overview', 'facade', 'corner', 'street', 'overviewB', 'facadeB', 'cornerB', 'streetB', 'lobby', 'ribbedNear', 'bandNear', 'duskNear', 'podiumNear', 'glassFar'];
const views = !viewsArg || viewsArg === 'all' ? ALL_VIEWS : viewsArg.split(',');
let failed = false;

for (const view of views) {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(err.message));
  await page.goto(`http://localhost:${port}/building-probe.html?v=${view}`);
  try {
    // probe-ready 是零尺寸空 div（只摘 hidden 属性）——按属性语义等待
    // （waitForSelector 默认等可见性，空包围盒永不成立，会假超时）。
    await page.waitForFunction(
      () => !document.querySelector('[data-testid="probe-ready"]')?.hasAttribute('hidden'),
      { timeout: 60000 },
    );
  } catch {
    console.error(`[timeout] ${view}: probe-ready 未出现，跳过`);
    failed = true;
    await browser.close();
    continue;
  }
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${outDir}/${view}.png` });
  console.log(`shot: ${view}${consoleErrors.length === 0 ? ' (console clean)' : ` console errors: ${consoleErrors.join(' | ')}`}`);
  await browser.close();
}
if (failed) process.exitCode = 1;
