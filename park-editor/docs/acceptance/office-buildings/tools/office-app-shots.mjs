// 临时（收尾删除）：真实编辑器 App（非探针页）的写字楼取证截图——资产库缩略图 + 九卡放置
// 全景 + 逐卡近景。放置流程与 tests/e2e/office-buildings.spec.ts 用例 2 相同（点卡片 → 单击落点）。
// 用法（cwd = park-editor，需已有 dev 服务）：node temp/office-app-shots.mjs [port]
import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const port = process.argv[2] ?? process.env.OFFICE_PROBE_PORT ?? '5183';
const out = 'temp/building-probe/app';
mkdirSync(out, { recursive: true });

const LINEUP = [
  { id: 'asset_office_glass_tower', label: '玻璃幕墙塔楼', preset: 'default', x: -150 },
  { id: 'asset_office_glass_tower', label: '玻璃幕墙塔楼', preset: 'smoke', x: -90 },
  { id: 'asset_office_glass_tower', label: '玻璃幕墙塔楼', preset: 'dusk', x: -30 },
  { id: 'asset_office_ribbed_tower', label: '竖纹幕墙塔楼', preset: 'default', x: 35 },
  { id: 'asset_office_ribbed_tower', label: '竖纹幕墙塔楼', preset: 'champagne', x: 95 },
  { id: 'asset_office_band_block', label: '横带窗板楼', preset: 'default', x: 155 },
  { id: 'asset_office_band_block', label: '横带窗板楼', preset: 'white', x: 215 },
  { id: 'asset_office_podium_complex', label: '裙楼综合体', preset: 'default', x: 285 },
  { id: 'asset_office_podium_complex', label: '裙楼综合体', preset: 'grey', x: 350 },
];
const GROUND_Y = 30; // groundToScreen 的第二轴（世界 z = -GROUND_Y）

const browser = await chromium.launch({ headless: false });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
const issues = [];
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') issues.push(`[${msg.type()}] ${msg.text().slice(0, 500)}`);
});
page.on('pageerror', (err) => issues.push(`[pageerror] ${err.message.slice(0, 500)}`));

// 主 App 的模块图在冷 dev 服务上首次转换很慢（type=module 脚本执行完才 DOMContentLoaded）：
// 只等 commit，再轮询 base-ready。
await page.goto(`http://localhost:${port}/`, { waitUntil: 'commit', timeout: 60000 });
await page.waitForFunction(() => document.querySelector('[data-testid="base-ready"]')?.textContent?.trim() === 'ready', null, { timeout: 300000 });
await page.waitForFunction(() => !!window.__parkDev && !!window.__PARK_EDITOR_DEV__, null, { timeout: 60000 });
console.log('app ready');

const drawer = page.locator('[data-testid="asset-drawer"]');
// 资产库缩略图：四张写字楼卡片滚进视口，等空闲分帧渲出来。
for (const id of new Set(LINEUP.map((item) => item.id))) {
  await drawer.locator(`[data-testid="asset-entry-${id}"]`).scrollIntoViewIfNeeded();
}
await page.waitForFunction((ids) => {
  const rendered = window.__PARK_EDITOR_THUMBS__?.diagnostics().rendered ?? [];
  return ids.every((id) => rendered.includes(id));
}, [...new Set(LINEUP.map((item) => item.id))], { timeout: 90000 });
await page.waitForTimeout(800);
await drawer.screenshot({ path: `${out}/thumbs-drawer.png` });
for (const id of new Set(LINEUP.map((item) => item.id))) {
  const dataUrl = await page.evaluate((assetId) =>
    document.querySelector(`img[data-testid="asset-thumb-${assetId}"]`)?.src ?? null, id);
  if (dataUrl) {
    writeFileSync(`${out}/thumb-${id.replace('asset_office_', '')}.png`, Buffer.from(dataUrl.split(',')[1], 'base64'));
  }
}
console.log('thumbs:', JSON.stringify(await page.evaluate(() => window.__PARK_EDITOR_THUMBS__.diagnostics())));

// 放置九卡：先取景整块场地，保证落点投影进取景口。
await page.evaluate(() => window.__PARK_EDITOR_DEV__.focusBounds([-260, 0, -260], [260, 1, 260]));
await page.evaluate(() => window.__PARK_EDITOR_DEV__.waitForFrame());
for (const item of LINEUP) {
  await drawer.locator(`[data-testid="asset-preset-${item.id}"]`).selectOption(item.preset);
  await drawer.getByRole('button', { name: item.label, exact: true }).click();
  const screen = await page.evaluate(([x, y]) => window.__PARK_EDITOR_DEV__.groundToScreen(x, y), [item.x, GROUND_Y]);
  if (!screen) throw new Error(`落点 (${item.x}, ${GROUND_Y}) 不在取景口内`);
  await page.mouse.move(screen.clientX, screen.clientY);
  await page.mouse.click(screen.clientX, screen.clientY);
}
// 生成链收口：无 pending 且日志条数连续两次读数相同。
let stable = 0;
let last = -1;
for (let i = 0; i < 180 && stable < 3; i++) {
  const snapshot = await page.evaluate(async () => {
    const { useEditorStore } = await import('/src/state/editorStore.ts');
    const generation = useEditorStore.getState().generation;
    return {
      pending: Object.values(generation).some((entry) => entry.status === 'pending'),
      log: window.__parkDev.generationLog().length,
      assets: useEditorStore.getState().project.assets.length,
    };
  });
  if (!snapshot.pending && snapshot.log > 0 && snapshot.log === last) stable += 1; else stable = 0;
  last = snapshot.log;
  await page.waitForTimeout(500);
}
const logSummary = await page.evaluate(() => {
  const log = window.__parkDev.generationLog();
  const byStatus = {};
  for (const entry of log) byStatus[entry.status] = (byStatus[entry.status] ?? 0) + 1;
  return { total: log.length, byStatus, failed: log.filter((entry) => entry.status === 'failed').map((entry) => entry.message) };
});
console.log('generation:', JSON.stringify(logSummary));

async function shot(name, min, max, wait = 1200) {
  await page.evaluate(([a, b]) => window.__PARK_EDITOR_DEV__.focusBounds(a, b), [min, max]);
  await page.evaluate(() => window.__PARK_EDITOR_DEV__.waitForFrame());
  await page.waitForTimeout(wait);
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log('shot ->', `${out}/${name}.png`);
}
await shot('app-lineup-viewport', [-200, 0, -95], [400, 115, 20]);
await shot('app-lineup-page', [-200, 0, -95], [400, 115, 20]);
await shot('app-mid-glass-default', [-195, 0, -75], [-75, 75, 25]);
await shot('app-street-glass', [-150, 0, -50], [-30, 70, 110]);
for (const item of LINEUP) {
  const z = -GROUND_Y;
  await shot(`app-near-${item.id.replace('asset_office_', '')}-${item.preset}`, [item.x - 16, 16, z - 14], [item.x + 16, 56, z + 14]);
}
if (issues.length) {
  console.log(`console issues (${issues.length}):`);
  for (const line of issues.slice(0, 8)) console.log('  ' + line);
} else {
  console.log('console clean');
}
await browser.close();
