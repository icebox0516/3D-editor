import { expect, test, type Page } from '@playwright/test';

/**
 * 计划 Task 2 Step 5 定向 e2e：资产库卡片＝缩略图预览＋卡上预设选择。
 * 缩略图按需生成（2026-11-20 二轮裁定）：卡片展示时才离屏渲染（固定灯位机位、
 * 透明底）→ dataURL 内存缓存；空闲分帧、先占位后填充；禁启动时全量渲染；
 * 同一资产不重复渲染；不引入缩略图服务/数据库/持久缓存。
 * 点卡片进入放置工具（携带所选预设），选择资产后库保持展开。
 */

type ThumbsDev = {
  diagnostics(): { rendered: string[]; renderCalls: number; queued: number; inFlight: number };
};

type TestWindow = Window & { __PARK_EDITOR_THUMBS__?: ThumbsDev };

const storeModulePath = '/src/state/editorStore.ts';

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

async function thumbsDiagnostics(page: Page) {
  return page.evaluate(() => (window as TestWindow).__PARK_EDITOR_THUMBS__!.diagnostics());
}

/** 已填充缩略图（img＋dataURL）数量。 */
async function filledThumbnailCount(page: Page): Promise<number> {
  return page.locator('img[data-testid^="asset-thumb-"][src^="data:image/png"]').count();
}

/** 卡片总数（资产按钮数）与占位数＋渲染清单长（同一 evaluate 原子读取，防空闲填充竞态）。 */
async function cardCounts(page: Page) {
  return page.evaluate(() => ({
    cards: document.querySelectorAll('[data-testid="asset-drawer"] button.asset-entry').length,
    placeholders: document.querySelectorAll('[data-testid^="asset-thumb-placeholder-"]').length,
    filled: document.querySelectorAll('img[data-testid^="asset-thumb-"][src^="data:image/png"]').length,
    renderedLength: (window as TestWindow).__PARK_EDITOR_THUMBS__!.diagnostics().rendered.length,
  }));
}

test('资产卡片结构：分组、可达名按钮、卡上预设选择（多卡资产才有）', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  const drawer = page.getByTestId('asset-drawer');
  await expect(drawer).toBeVisible();
  // 分组沿阶段 1（§5.5 按类别聚组）：plant 组在场。
  await expect(drawer.getByTestId('asset-group-plant')).toBeVisible();

  // 卡片按钮保持精确可达名（既有 spec 以「香樟」直呼）。
  await expect(drawer.getByRole('button', { name: '香樟', exact: true })).toBeVisible();

  // 多卡资产（芒草 default+foliage）有卡上预设选择，选项＝目录 presets，缺省首卡；
  // 单卡资产（香樟）与无卡资产不渲染选择。
  const preset = drawer.getByTestId('asset-preset-asset_herb_miscanthus');
  await expect(preset).toBeVisible();
  await expect(preset).toHaveValue('default');
  expect(await preset.locator('option').allTextContents()).toEqual(['default', 'foliage']);
  await expect(drawer.getByTestId('asset-preset-asset_tree_camphor')).toHaveCount(0);

  // 无卡资产（设施批 presets: []）也不渲染选择。
  await expect(drawer.getByTestId('asset-preset-asset_bollard')).toHaveCount(0);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('缩略图按需生成：先占位后填充、不全量渲染、滚动补生成、透明底 dataURL', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  // 先占位后填充：全部卡片都有缩略位（img 或占位），可见卡空闲分帧填充为 dataURL。
  await expect.poll(() => filledThumbnailCount(page), { timeout: 30_000 }).toBeGreaterThan(0);
  // 等空闲分帧收口（在途/排队皆 0）再过一帧取快照：渲染完成与 React DOM
  // 提交之间有一拍 commit，e2e 降载后主线程更空闲、填充更快，须以收口态断言。
  await expect.poll(async () => {
    const diag = await thumbsDiagnostics(page);
    return diag.inFlight === 0 && diag.queued === 0 ? 1 : 0;
  }, { timeout: 30_000 }).toBe(1);
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));
  const initial = await cardCounts(page);
  expect(initial.placeholders + initial.filled).toBe(initial.cards);
  // 禁启动时全量渲染：默认视口只展示部分卡片，已渲染数必须小于目录总数。
  expect(initial.filled).toBeLessThan(initial.cards);
  expect(initial.renderedLength).toBe(initial.filled);

  // 滚动资产库到末尾：新展示卡片按需补生成（渲染数增长）。
  await page.evaluate(() => {
    const body = document.querySelector('.asset-drawer-body');
    if (body) body.scrollTop = body.scrollHeight;
  });
  await expect.poll(async () => (await thumbsDiagnostics(page)).rendered.length, { timeout: 30_000 })
    .toBeGreaterThan(initial.filled);

  // 折叠再展开：同一资产不重复渲染——缓存保留（展开后旧资产仍在渲染清单中），
  // 实际渲染次数只按「新展示资产数」增长（已缓存资产命中不重渲）。
  await page.getByRole('button', { name: '收起资产库', exact: true }).click();
  await expect(page.getByRole('button', { name: '展开资产库', exact: true })).toBeVisible();
  const collapsedDiag = await thumbsDiagnostics(page);
  const cachedIds = new Set(collapsedDiag.rendered);
  await page.getByRole('button', { name: '展开资产库', exact: true }).click();
  await expect(page.getByTestId('asset-group-plant')).toBeVisible();
  // 等待展开后可见卡片的请求收口（新资产渲完、已缓存立即命中）。
  await expect.poll(async () => (await thumbsDiagnostics(page)).rendered.length, { timeout: 30_000 })
    .toBeGreaterThanOrEqual(collapsedDiag.rendered.length);
  await page.waitForTimeout(600);
  const expandedDiag = await thumbsDiagnostics(page);
  for (const assetId of cachedIds) {
    expect(expandedDiag.rendered, `缓存资产 ${assetId} 展开后仍在清单`).toContain(assetId);
  }
  expect(expandedDiag.rendered.length).toBe(new Set(expandedDiag.rendered).size);
  expect(expandedDiag.renderCalls - collapsedDiag.renderCalls)
    .toBe(expandedDiag.rendered.length - collapsedDiag.rendered.length);

  // 透明底：取一张已填充缩略图解码，四角 alpha＝0 且画面非空（存在不透明像素）。
  const transparent = await page.evaluate(async () => {
    const image = document.querySelector<HTMLImageElement>('img[data-testid^="asset-thumb-"][src^="data:image/png"]');
    if (!image) return null;
    const bitmap = await new Promise<ImageBitmap | null>((resolve) => {
      const candidate = new Image();
      candidate.onload = () => resolve(candidate as unknown as ImageBitmap);
      candidate.onerror = () => resolve(null);
      candidate.src = image.src;
    });
    if (!bitmap) return null;
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const context = canvas.getContext('2d');
    if (!context) return null;
    context.drawImage(bitmap as unknown as CanvasImageSource, 0, 0);
    const { width, height } = canvas;
    const corners = [
      context.getImageData(0, 0, 1, 1).data[3],
      context.getImageData(width - 1, 0, 1, 1).data[3],
      context.getImageData(0, height - 1, 1, 1).data[3],
      context.getImageData(width - 1, height - 1, 1, 1).data[3],
    ];
    let opaque = 0;
    const all = context.getImageData(0, 0, width, height).data;
    for (let index = 3; index < all.length; index += 4) {
      if (all[index]! > 0) opaque += 1;
    }
    return { corners, opaque, width, height };
  });
  expect(transparent, '至少一张缩略图可解码').not.toBeNull();
  for (const [index, alpha] of transparent!.corners.entries()) {
    expect(alpha, `角 ${index} 应为透明（固定灯位机位、透明底）`).toBe(0);
  }
  expect(transparent!.opaque).toBeGreaterThan(0);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('点卡片进入放置工具携带所选预设；放置落点写入该预设；库保持展开', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  const drawer = page.getByTestId('asset-drawer');
  // 卡上选 foliage 预设 → 点卡片进入放置工具（携带所选预设）。
  await drawer.getByTestId('asset-preset-asset_herb_miscanthus').selectOption('foliage');
  await drawer.getByRole('button', { name: '芒草', exact: true }).click();
  await expect(drawer.getByRole('button', { name: '芒草', exact: true })).toHaveAttribute(
    'aria-pressed', 'true',
  );

  const placing = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return { tool: state.tool, placingAssetId: state.placingAssetId, placingAssetPreset: state.placingAssetPreset };
  }, storeModulePath);
  expect(placing.tool).toBe('place-asset');
  expect(placing.placingAssetId).toBe('asset_herb_miscanthus');
  expect(placing.placingAssetPreset).toBe('foliage');

  // 选择资产后库保持展开（高度不回落）。
  const dockBox = await drawer.boundingBox();
  expect(dockBox!.height).toBeGreaterThanOrEqual(270);

  // 视口单击放置：落点资产 preset 为卡上所选 foliage。
  const spot = await page.evaluate(() => {
    return (window as Window & {
      __PARK_EDITOR_DEV__?: {
        groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
      };
    }).__PARK_EDITOR_DEV__?.groundToScreen(6, -4) ?? null;
  });
  expect(spot, '设计点 (6,-4) 须投影进取景口').not.toBeNull();
  await page.mouse.move(spot!.clientX, spot!.clientY);
  await page.mouse.click(spot!.clientX, spot!.clientY);

  const placed = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      assets: state.project.assets.map((asset) => ({
        assetId: asset.assetId, preset: asset.preset, position: asset.position,
      })),
      generation: state.generation,
    };
  }, storeModulePath);
  expect(placed.assets).toHaveLength(1);
  expect(placed.assets[0]!.assetId).toBe('asset_herb_miscanthus');
  expect(placed.assets[0]!.preset).toBe('foliage');

  // 放置后生成链收口：该资产 owner ready（状态栏「生成中…」期间可见，结束消失）。
  await expect.poll(async () => {
    const generation = await page.evaluate(async (path) => {
      const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
      return useEditorStore.getState().generation;
    }, storeModulePath);
    const entries = Object.values(generation);
    return entries.length === 1 && entries[0]!.status === 'ready' ? 'ready' : 'pending';
  }, { timeout: 60_000 }).toBe('ready');

  // 库在放置完成后仍保持展开。
  expect((await drawer.boundingBox())!.height).toBeGreaterThanOrEqual(270);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
