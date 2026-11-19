import { writeFile } from 'node:fs/promises';
import { expect, test, type Page } from '@playwright/test';

interface ConsoleEntry {
  test: string;
  type: 'error' | 'warning' | 'pageerror';
  text: string;
}

const consoleEntries: ConsoleEntry[] = [];
const testTitles = new Set<string>();
let browserVersion = 'unknown';

test.beforeEach(({ page, browser }) => {
  browserVersion = browser.version();
  const title = test.info().title;
  testTitles.add(title);
  page.on('console', (message) => {
    const type = message.type();
    if (type === 'error' || type === 'warning') {
      consoleEntries.push({ test: title, type, text: message.text() });
    }
  });
  page.on('pageerror', (error) => {
    consoleEntries.push({ test: title, type: 'pageerror', text: error.message });
  });
});

test.afterEach(() => {
  const title = test.info().title;
  const errors = consoleEntries.filter((entry) => entry.test === title && entry.type !== 'warning');
  expect(errors, 'normal interaction flows must not produce browser errors').toEqual([]);
});

test.afterAll(async () => {
  const errors = consoleEntries.filter((entry) => entry.type === 'error').length;
  const warnings = consoleEntries.filter((entry) => entry.type === 'warning').length;
  const pageErrors = consoleEntries.filter((entry) => entry.type === 'pageerror').length;
  await writeFile('docs/acceptance/stage0/console.json', `${JSON.stringify({
    scope: 'tests/e2e/interactions.spec.ts',
    browser: { name: 'Chromium', version: browserVersion },
    viewport: { width: 1440, height: 900 },
    tests: [...testTitles],
    totals: { errors, warnings, pageErrors },
    entries: consoleEntries,
  }, null, 2)}\n`);
});

async function readProjectHistory(page: Page) {
  const storeModulePath = '/src/state/editorStore.ts';
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return { name: state.project.name, undo: state.undoStack.length, redo: state.redoStack.length };
  }, storeModulePath);
}

test('undo and redo work globally but not while editing the project name', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('textbox', { name: '项目名称' });
  await input.fill('湖滨公园');
  await input.press('Control+z');
  await expect(input).toHaveValue('湖滨公园');
  await page.locator('h1').click();
  await page.keyboard.press('Control+z');
  await expect(input).toHaveValue('未命名园区');
  await page.keyboard.press('Control+y');
  await expect(input).toHaveValue('湖滨公园');
  await page.keyboard.press('Control+z');
  await expect(input).toHaveValue('未命名园区');
  await page.keyboard.press('Control+Shift+z');
  await expect(input).toHaveValue('湖滨公园');
});

test('Meta undo and redo shortcuts follow the same command history', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('textbox', { name: '项目名称' });
  await input.fill('湖滨公园');
  await page.locator('h1').click();
  await page.keyboard.press('Meta+z');
  await expect(input).toHaveValue('未命名园区');
  await page.keyboard.press('Meta+Shift+z');
  await expect(input).toHaveValue('湖滨公园');
  await page.keyboard.press('Meta+z');
  await expect(input).toHaveValue('未命名园区');
  await page.keyboard.press('Meta+y');
  await expect(input).toHaveValue('湖滨公园');
});

test('textarea, select and nested contenteditable input never run project undo', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('textbox', { name: '项目名称' });
  await input.fill('湖滨公园');
  await page.locator('h1').click();
  const before = await readProjectHistory(page);
  expect(before).toEqual({ name: '湖滨公园', undo: 1, redo: 0 });

  await page.evaluate(() => {
    const host = document.createElement('div');
    host.innerHTML = '<textarea id="shortcut-textarea">文本</textarea>'
      + '<select id="shortcut-select"><option>选项</option></select>'
      + '<div id="shortcut-editable" contenteditable="true"><span id="shortcut-editable-child">可编辑文本</span></div>';
    document.body.append(host);
  });
  for (const selector of ['#shortcut-textarea', '#shortcut-select', '#shortcut-editable']) {
    await page.locator(selector).focus();
    await page.keyboard.press('Control+z');
    expect(await readProjectHistory(page)).toEqual(before);
  }
  await page.locator('#shortcut-editable-child').evaluate((element) => {
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', ctrlKey: true, bubbles: true, cancelable: true }));
  });
  expect(await readProjectHistory(page)).toEqual(before);
});

test('Escape closes only the top drawer and otherwise leaves pure3d', async ({ page }) => {
  await page.goto('/');
  const assets = page.getByRole('button', { name: '资产库', exact: true });
  const scene = page.getByRole('button', { name: '场景／图层', exact: true });
  await assets.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('asset-drawer')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(page.getByTestId('asset-drawer')).toHaveCount(0);
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('asset-drawer')).toBeVisible();
  await scene.focus();
  await page.keyboard.press('Space');
  await expect(page.getByTestId('scene-drawer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('asset-drawer')).toHaveCount(0);
  await expect(page.getByTestId('scene-drawer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('scene-drawer')).toHaveCount(0);

  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '纯三维', exact: true }).click();
  await expect(page.locator('.app')).toHaveClass(/pure3d/);
  await page.keyboard.press('Escape');
  await expect(page.locator('.app')).not.toHaveClass(/pure3d/);
  await expect(page.getByTestId('viewport')).toBeVisible();
});

test('menu Escape, outside click and Tab preserve separate overlay and focus behavior', async ({ page }) => {
  await page.goto('/');
  const scene = page.getByRole('button', { name: '场景／图层', exact: true });
  const view = page.getByRole('button', { name: '视图', exact: true });
  const grid = page.getByRole('button', { name: '网格', exact: true });
  await scene.click();
  await view.click();
  await grid.focus();
  await page.keyboard.press('Escape');
  await expect(view).toHaveAttribute('aria-expanded', 'false');
  await expect(view).toBeFocused();
  await expect(page.getByTestId('scene-drawer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('scene-drawer')).toHaveCount(0);

  await view.focus();
  await page.keyboard.press('Enter');
  await expect(view).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(view).toHaveAttribute('aria-expanded', 'true');
  expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('BODY');
  await page.keyboard.press('Escape');
  await expect(view).toHaveAttribute('aria-expanded', 'false');
  await expect(view).toBeFocused();

  await view.click();
  await expect(view).toHaveAttribute('aria-expanded', 'true');
  await page.locator('h1').click();
  await expect(view).toHaveAttribute('aria-expanded', 'false');

  await view.click();
  await grid.focus();
  await page.keyboard.press('Enter');
  await expect(view).toHaveAttribute('aria-expanded', 'false');
  await expect(view).toBeFocused();
});

test('help lists exactly five shortcuts and Escape closes only the dialog first', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '资产库', exact: true }).click();
  await page.getByRole('button', { name: '场景／图层', exact: true }).click();
  const help = page.getByRole('button', { name: '帮助', exact: true });
  await help.click();
  await page.getByRole('button', { name: '快捷键', exact: true }).click();
  const rows = page.locator('.shortcut-list > div');
  await expect(rows).toHaveCount(5);
  for (const [index, key] of ['Z', 'Shift', 'Y', 'Esc', 'Tab'].entries()) {
    await expect(rows.nth(index)).toContainText(key);
  }
  for (const index of [0, 1, 2]) {
    await expect(rows.nth(index)).toContainText('Ctrl');
    await expect(rows.nth(index)).toContainText('Cmd');
  }
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(help).toBeFocused();
  await expect(page.getByTestId('asset-drawer')).toBeVisible();
  await expect(page.getByTestId('scene-drawer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('asset-drawer')).toHaveCount(0);
  await expect(page.getByTestId('scene-drawer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('scene-drawer')).toHaveCount(0);
});

test('real Chromium captures all Stage 0 acceptance states without viewport resize', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#viewport canvas')).toBeVisible();
  await page.screenshot({ path: 'docs/acceptance/stage0/idle-1440.png', animations: 'disabled' });

  await page.getByRole('button', { name: '收起属性', exact: true }).click();
  await expect(page.locator('.app')).toHaveClass(/right-collapsed/);
  await page.screenshot({ path: 'docs/acceptance/stage0/right-collapsed.png', animations: 'disabled' });
  await page.getByRole('button', { name: '展开属性', exact: true }).click();

  const viewport = page.getByTestId('viewport');
  const before = await viewport.boundingBox();
  await page.getByRole('button', { name: '资产库', exact: true }).click();
  await page.getByRole('button', { name: '场景／图层', exact: true }).click();
  await expect(page.getByTestId('scene-drawer')).toBeVisible();
  await expect(page.getByTestId('asset-drawer')).toBeVisible();
  expect(await viewport.boundingBox()).toEqual(before);
  await page.screenshot({ path: 'docs/acceptance/stage0/drawers-overlay.png', animations: 'disabled' });
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '纯三维', exact: true }).click();
  await expect(page.locator('.app')).toHaveClass(/pure3d/);
  await page.screenshot({ path: 'docs/acceptance/stage0/pure3d.png', animations: 'disabled' });
  await page.keyboard.press('Escape');

  const help = page.getByRole('button', { name: '帮助', exact: true });
  await help.focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: '快捷键', exact: true })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('button', { name: '关闭', exact: true })).toBeFocused();
  await page.screenshot({ path: 'docs/acceptance/stage0/help-keyboard.png', animations: 'disabled' });
});
