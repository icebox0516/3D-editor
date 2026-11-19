import { expect, test, type Page } from '@playwright/test';

const consoleErrors = new WeakMap<Page, string[]>();

test.beforeEach(({ page }) => {
  const errors: string[] = [];
  consoleErrors.set(page, errors);
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
});

test.afterEach(({ page }) => {
  expect(consoleErrors.get(page), 'browser console errors').toEqual([]);
});

test('viewport stays primary and drawers overlay without resizing it', async ({ page }) => {
  await page.goto('/');
  const viewport = page.getByTestId('viewport');
  await expect(viewport).toBeVisible();
  const before = await viewport.boundingBox();
  expect(before!.width).toBeGreaterThan(800);
  await expect(page.getByTestId('context-panel')).toContainText('未命名园区');
  await page.getByRole('button', { name: '场景／图层' }).click();
  await expect(page.getByTestId('scene-drawer')).toBeVisible();
  expect((await viewport.boundingBox())!.width).toBe(before!.width);
  await page.screenshot({ path: 'docs/acceptance/stage0/layout-scene-open.png' });
});

test('project name is editable and idle context has no object tabs', async ({ page }) => {
  await page.goto('/');
  const name = page.getByRole('textbox', { name: '项目名称' });
  await name.fill('湖滨公园');
  await expect(name).toHaveValue('湖滨公园');
  await expect(page.getByTestId('context-panel')).toContainText('晴天上午');
  await expect(page.getByRole('tab')).toHaveCount(0);
});

test('tool selection updates the pressed state', async ({ page }) => {
  await page.goto('/');
  const select = page.getByRole('button', { name: '选择', exact: true });
  const pan = page.getByRole('button', { name: '平移', exact: true });
  await expect(select).toHaveAttribute('aria-pressed', 'true');
  await pan.click();
  await expect(pan).toHaveAttribute('aria-pressed', 'true');
  await expect(select).toHaveAttribute('aria-pressed', 'false');
  await select.click();
  await expect(select).toHaveAttribute('aria-pressed', 'true');
});

test('four menu triggers expose native popup state', async ({ page }) => {
  await page.goto('/');
  for (const label of ['文件', '编辑', '视图', '帮助'] as const) {
    const trigger = page.getByRole('button', { name: label, exact: true });
    const menu = page.getByRole('menu', { name: `${label}菜单`, exact: true });
    await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).toBeVisible();
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toHaveCount(0);
  }
});

test('view menu supports the downstream grid flow', async ({ page }) => {
  await page.goto('/');
  const view = page.getByRole('button', { name: '视图', exact: true });
  const grid = page.getByRole('button', { name: '网格', exact: true });
  await view.click();
  await expect(grid).toHaveAttribute('aria-pressed', 'true');
  await grid.click();
  await expect(view).toHaveAttribute('aria-expanded', 'false');
  await view.click();
  await expect(grid).toHaveAttribute('aria-pressed', 'false');
});

test('native Enter and Space operate menu triggers and commands', async ({ page }) => {
  await page.goto('/');
  const view = page.getByRole('button', { name: '视图', exact: true });
  const grid = page.getByRole('button', { name: '网格', exact: true });
  await view.focus();
  await page.keyboard.press('Enter');
  await expect(view).toHaveAttribute('aria-expanded', 'true');
  await grid.focus();
  await page.keyboard.press('Space');
  await expect(view).toHaveAttribute('aria-expanded', 'false');
  await view.focus();
  await page.keyboard.press('Space');
  await expect(grid).toHaveAttribute('aria-pressed', 'false');
  await grid.focus();
  await page.keyboard.press('Enter');
  await expect(view).toHaveAttribute('aria-expanded', 'false');
  await view.click();
  await expect(grid).toHaveAttribute('aria-pressed', 'true');
});

test('grid, undo and redo controls use editor state', async ({ page }) => {
  await page.goto('/');
  const view = page.getByRole('button', { name: '视图', exact: true });
  const grid = page.getByRole('button', { name: '网格', exact: true });
  await view.click();
  await expect(grid).toHaveAttribute('aria-pressed', 'true');
  await grid.click();
  await expect(view).toHaveAttribute('aria-expanded', 'false');
  await view.click();
  await expect(grid).toHaveAttribute('aria-pressed', 'false');
  await view.click();
  await page.getByRole('textbox', { name: '项目名称' }).fill('湖滨公园');
  const edit = page.getByRole('button', { name: '编辑', exact: true });
  await edit.click();
  await page.getByRole('button', { name: '撤销', exact: true }).click();
  await expect(edit).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('textbox', { name: '项目名称' })).toHaveValue('未命名园区');
  await edit.click();
  await page.getByRole('button', { name: '重做', exact: true }).click();
  await expect(edit).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('textbox', { name: '项目名称' })).toHaveValue('湖滨公园');
});

test('right properties collapse from the panel and view control', async ({ page }) => {
  await page.goto('/');
  const name = page.getByRole('textbox', { name: '项目名称' });
  const view = page.getByRole('button', { name: '视图', exact: true });
  const viewToggle = page.getByRole('button', { name: '属性面板', exact: true });
  await page.getByRole('button', { name: '收起属性' }).click();
  await expect(name).toHaveCount(0);
  await view.click();
  await expect(viewToggle).toHaveAttribute('aria-pressed', 'false');
  await viewToggle.click();
  await expect(view).toHaveAttribute('aria-expanded', 'false');
  await expect(name).toBeVisible();
  await view.click();
  await viewToggle.click();
  await expect(name).toHaveCount(0);
  await page.getByRole('button', { name: '展开属性' }).click();
  await expect(name).toBeVisible();
});

test('asset drawer lists the Stage 1 catalog entries', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: '资产库', exact: true });
  await toggle.click();
  const drawer = page.getByTestId('asset-drawer');
  await expect(drawer).toBeVisible();
  // Task 7 起资产抽屉成为放置入口：列出阶段 1 资产目录。
  await expect(drawer.getByRole('button', { name: '香樟', exact: true })).toBeVisible();
  await expect(drawer.getByRole('button', { name: '芒草', exact: true })).toBeVisible();
  await expect(drawer.getByRole('button', { name: '葱莲', exact: true })).toBeVisible();
  await toggle.click();
  await expect(drawer).toHaveCount(0);
});

test('pure3d hides chrome and preserves the viewport DOM node', async ({ page }) => {
  await page.goto('/');
  const viewport = page.getByTestId('viewport');
  const original = await viewport.elementHandle();
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '纯三维', exact: true }).click();
  await expect(page.locator('.topbar')).toBeHidden();
  await expect(page.locator('.left-toolbar')).toBeHidden();
  await expect(page.getByTestId('context-panel')).toBeHidden();
  await expect(page.locator('.status-bar')).toBeHidden();
  await expect(viewport).toBeVisible();
  expect(await original!.evaluate((node) => node.isConnected && node === document.getElementById('viewport'))).toBe(true);
  const bounds = await viewport.boundingBox();
  expect(bounds!.width).toBe(1440);
  expect(bounds!.height).toBe(900);
});

test('collapsed properties then pure3d uses the full viewport and preserves collapse on exit', async ({ page }) => {
  await page.goto('/');
  const viewport = page.getByTestId('viewport');
  const original = await viewport.elementHandle();
  await page.getByRole('button', { name: '收起属性', exact: true }).click();
  await expect(page.locator('.app')).toHaveClass(/right-collapsed/);
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '纯三维', exact: true }).click();
  await expect(page.locator('.app')).toHaveClass(/pure3d right-collapsed/);
  await expect(viewport).toBeVisible();
  const bounds = await viewport.boundingBox();
  expect(bounds).toEqual({ x: 0, y: 0, width: 1440, height: 900 });
  expect(await original!.evaluate((node) => node.isConnected && node === document.getElementById('viewport'))).toBe(true);

  const storeModulePath = '/src/state/editorStore.ts';
  await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    useEditorStore.getState().togglePanel('pure3d');
  }, storeModulePath);

  await expect(page.locator('.app')).toHaveClass(/right-collapsed/);
  await expect(page.locator('.app')).not.toHaveClass(/pure3d/);
  await expect(page.getByRole('button', { name: '展开属性', exact: true })).toBeVisible();
  await expect(page.getByRole('textbox', { name: '项目名称' })).toHaveCount(0);
  expect(await viewport.boundingBox()).toEqual({ x: 48, y: 44, width: 1348, height: 828 });
  expect(await original!.evaluate((node) => node.isConnected && node === document.getElementById('viewport'))).toBe(true);
});

test('primary property values and layer names use 13px text', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.property-content label')).toHaveCSS('font-size', '13px');
  await expect(page.getByRole('textbox', { name: '项目名称' })).toHaveCSS('font-size', '13px');
  await expect(page.locator('.property-content dt').first()).toHaveCSS('font-size', '13px');
  await expect(page.locator('.property-content dd').first()).toHaveCSS('font-size', '13px');
  await page.getByRole('button', { name: '场景／图层', exact: true }).click();
  await expect(page.locator('.layer-list li').first()).toHaveCSS('font-size', '13px');
});

test('new project requires confirmation and resets only after acceptance', async ({ page }) => {
  await page.goto('/');
  const name = page.getByRole('textbox', { name: '项目名称' });
  const file = page.getByRole('button', { name: '文件', exact: true });
  await name.fill('湖滨公园');
  page.once('dialog', (dialog) => dialog.dismiss());
  await file.click();
  await page.getByRole('button', { name: '新建', exact: true }).click();
  await expect(file).toHaveAttribute('aria-expanded', 'false');
  await expect(name).toHaveValue('湖滨公园');
  page.once('dialog', (dialog) => dialog.accept());
  await file.click();
  await page.getByRole('button', { name: '新建', exact: true }).click();
  await expect(file).toHaveAttribute('aria-expanded', 'false');
  await expect(name).toHaveValue('未命名园区');
});

test('help dialog traps focus, closes with Esc and restores focus', async ({ page }) => {
  await page.goto('/');
  const help = page.getByRole('button', { name: '帮助', exact: true });
  await help.click();
  await page.getByRole('button', { name: '快捷键', exact: true }).click();
  const dialog = page.getByRole('dialog');
  const close = page.getByRole('button', { name: '关闭', exact: true });
  await expect(dialog).toBeVisible();
  await expect(help).toHaveAttribute('aria-expanded', 'false');
  await expect(close).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(help).toBeFocused();
  await help.click();
  await page.getByRole('button', { name: '关于', exact: true }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(help).toBeFocused();
});
