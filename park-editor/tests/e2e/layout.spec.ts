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

const storeModulePath = '/src/state/editorStore.ts';

/** 经 DEV 模块路径播种设计源（阶段 1 既例）：区域/底图不入撤销栈，仅用于布局断言。 */
async function seedRegionAndReference(page: Page) {
  await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    const project = structuredClone(state.project);
    project.regions.push({
      id: 'region-layout', kind: 'region', name: '入口花境',
      outline: [{ x: -6, y: -4 }, { x: -2, y: -4 }, { x: -2, y: -1 }, { x: -6, y: -1 }],
      category: 'flowerbed', preset: 'natural-mixed',
      params: { density: 1, height: 0.3 }, seed: 11, layerId: 'layer-regions',
    });
    project.referenceImage = {
      dataUrl: 'data:image/png;base64,layout', name: 'layout-site.png', aspectRatio: 4 / 3,
      position: [0, 0], rotation: 0, scale: 1, opacity: 0.55, visible: true, locked: true,
    };
    const referenceLayer = project.layers.find((layer) => layer.id === 'layer-reference');
    if (referenceLayer) referenceLayer.visible = true;
    useEditorStore.setState({ project });
  }, storeModulePath);
}

test('三区默认全开：场景树、上下文属性与底部资产库同时可见', async ({ page }) => {
  await page.goto('/');
  const sceneTree = page.getByTestId('scene-tree');
  const context = page.getByTestId('context-panel');
  const assetLibrary = page.getByTestId('asset-drawer');
  await expect(sceneTree).toBeVisible();
  await expect(context).toBeVisible();
  await expect(assetLibrary).toBeVisible();
  // 空闲态：上下文显示园区全局属性（项目名称可编辑），无并列对象标签。
  await expect(context).toContainText('园区属性');
  await expect(page.getByRole('textbox', { name: '项目名称' })).toHaveValue('未命名园区');
  await expect(page.getByRole('tab')).toHaveCount(0);
  // 底部资产库默认展开约 280px。
  const dockBox = await assetLibrary.boundingBox();
  expect(dockBox!.height).toBeGreaterThanOrEqual(270);
  expect(dockBox!.height).toBeLessThanOrEqual(290);
  // 场景树顶部即图层入口：五个图层开关在场。
  for (const layerId of ['layer-ground', 'layer-regions', 'layer-paths', 'layer-assets', 'layer-reference']) {
    await expect(page.getByTestId(`layer-toggle-${layerId}`)).toBeVisible();
  }
  await expect(sceneTree.getByText('项目底座')).toBeVisible();
  // 截整窗之前先等启动加载层撤掉（base-ready＝首帧已出且加载层已移除），视口里是真实画面。
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await page.screenshot({ path: 'docs/acceptance/stage2/task-1-layout-default.png', animations: 'disabled' });
});

test('折叠场景树后上下文占满右栏，再展开恢复 40/60', async ({ page }) => {
  await page.goto('/');
  const dock = page.locator('.right-dock');
  const sceneTree = page.getByTestId('scene-tree');
  const context = page.getByTestId('context-panel');
  const dockHeight = (await dock.boundingBox())!.height;

  await page.getByRole('button', { name: '收起场景树' }).click();
  await expect(page.getByRole('button', { name: '展开场景树' })).toBeVisible();
  const collapsedTreeHeight = (await sceneTree.boundingBox())!.height;
  expect(collapsedTreeHeight).toBeLessThanOrEqual(40);
  const contextHeight = (await context.boundingBox())!.height;
  expect(contextHeight).toBeGreaterThanOrEqual(dockHeight - collapsedTreeHeight - 2);

  await page.getByRole('button', { name: '展开场景树' }).click();
  await expect(page.getByRole('button', { name: '收起场景树' })).toBeVisible();
  const restoredTreeHeight = (await sceneTree.boundingBox())!.height;
  expect(restoredTreeHeight).toBeGreaterThanOrEqual(dockHeight * 0.38);
  expect(restoredTreeHeight).toBeLessThanOrEqual(dockHeight * 0.42);
});

test('折叠上下文属性后场景树占满右栏，且不随选择自动开合', async ({ page }) => {
  await page.goto('/');
  await seedRegionAndReference(page);
  const dock = page.locator('.right-dock');
  const sceneTree = page.getByTestId('scene-tree');
  const dockHeight = (await dock.boundingBox())!.height;

  await page.getByRole('button', { name: '收起上下文属性' }).click();
  await expect(page.getByRole('button', { name: '展开上下文属性' })).toBeVisible();
  const contextHeight = (await page.getByTestId('context-panel').boundingBox())!.height;
  expect(contextHeight).toBeLessThanOrEqual(40);
  const treeHeight = (await sceneTree.boundingBox())!.height;
  expect(treeHeight).toBeGreaterThanOrEqual(dockHeight - contextHeight - 2);

  // 保持用户折叠态：场景树点选区域不自动展开属性面。
  await page.getByTestId('tree-node-region-layout').click();
  await expect(page.getByTestId('context-panel')).not.toContainText('区域属性');
  await page.getByRole('button', { name: '展开上下文属性' }).click();
  await expect(page.getByTestId('region-fields')).toBeVisible();
});

test('底部资产库折叠成窄条再展开', async ({ page }) => {
  await page.goto('/');
  const dock = page.getByTestId('asset-drawer');
  await expect(dock.getByRole('button', { name: '香樟', exact: true })).toBeVisible();

  await page.getByRole('button', { name: '收起资产库' }).click();
  const collapsed = await dock.boundingBox();
  expect(collapsed!.height).toBeLessThanOrEqual(40);
  await expect(dock.getByRole('button', { name: '香樟', exact: true })).toHaveCount(0);

  await page.getByRole('button', { name: '展开资产库' }).click();
  const expanded = await dock.boundingBox();
  expect(expanded!.height).toBeGreaterThanOrEqual(270);
  await expect(dock.getByRole('button', { name: '香樟', exact: true })).toBeVisible();
});

test('场景树点选区域设置语义选择并同步视口与状态栏', async ({ page }) => {
  await page.goto('/');
  await seedRegionAndReference(page);
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  const node = page.getByTestId('tree-node-region-layout');
  await expect(node).toHaveText('入口花境');
  await expect(page.getByTestId('region-fields')).toHaveCount(0);
  await node.click();

  await expect(node).toHaveAttribute('data-selected', 'true');
  const selection = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    return useEditorStore.getState().selection;
  }, storeModulePath);
  expect(selection).toEqual({ kind: 'region', id: 'region-layout' });
  await expect(page.getByTestId('status-selection')).toHaveText('已选 1');
  // 单一上下文：选中面在场，园区全局面不再并列。
  await expect(page.getByTestId('region-fields')).toBeVisible();
  await expect(page.getByTestId('global-fields')).toHaveCount(0);
});

test('场景树点选参考底图展示既有底图属性面', async ({ page }) => {
  await page.goto('/');
  await seedRegionAndReference(page);

  const node = page.getByTestId('tree-node-reference-image');
  await expect(node).toHaveText('layout-site.png');
  await node.click();
  await expect(page.getByTestId('reference-fields')).toBeVisible();
  await expect(page.getByRole('group', { name: '参考底图属性' })).toBeVisible();
  await expect(page.getByRole('spinbutton', { name: '底图透明度' })).toBeVisible();
  // 底图显隐走同一图层开关：勾选框反映参考图层态。
  const layerSwitch = page.getByRole('checkbox', { name: '显示参考底图' });
  await expect(layerSwitch).toBeChecked();
  // 不提供删除出口：Delete 不改变底图。
  await page.keyboard.press('Delete');
  const reference = await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    return useEditorStore.getState().project.referenceImage;
  }, storeModulePath);
  expect(reference?.name).toBe('layout-site.png');
  expect(reference?.dataUrl).toBe('data:image/png;base64,layout');
});

test('图层开关是显隐唯一权威入口', async ({ page }) => {
  await page.goto('/');
  await seedRegionAndReference(page);

  const toggle = page.getByTestId('layer-toggle-layer-reference');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  // 场景树节点 visible 仅反映有效态：图层关 → 底图节点暗显。
  await expect(page.getByTestId('tree-node-reference-image'))
    .toHaveAttribute('data-visible', 'false');
  const layerVisible = await page.evaluate(() => window.__PARK_EDITOR_DEV__!.isLayerVisible('layer-reference'));
  expect(layerVisible).toBe(false);
  // 底图属性面的显隐勾选与图层开关联动（同一开关）。
  await page.getByTestId('tree-node-reference-image').click();
  await expect(page.getByRole('checkbox', { name: '显示参考底图' })).not.toBeChecked();
  await page.getByRole('checkbox', { name: '显示参考底图' }).click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  const restored = await page.evaluate(() => window.__PARK_EDITOR_DEV__!.isLayerVisible('layer-reference'));
  expect(restored).toBe(true);
});

test('project name is editable and idle context has no object tabs', async ({ page }) => {
  await page.goto('/');
  const name = page.getByRole('textbox', { name: '项目名称' });
  await name.fill('湖滨公园');
  await expect(name).toHaveValue('湖滨公园');
  await expect(page.getByTestId('context-panel')).toContainText('晴天上午');
  await expect(page.getByRole('tab')).toHaveCount(0);
});

test('tool selection updates the pressed state and the pan tool is gone', async ({ page }) => {
  await page.goto('/');
  const select = page.getByRole('button', { name: '选择', exact: true });
  const drawRegion = page.getByRole('button', { name: '绘制区域', exact: true });
  // 「平移」工具已删（计划 Task 2 Step 3）：导航改由中键/滚轮手势承担。
  await expect(page.getByRole('button', { name: '平移', exact: true })).toHaveCount(0);
  await expect(select).toHaveAttribute('aria-pressed', 'true');
  await drawRegion.click();
  await expect(drawRegion).toHaveAttribute('aria-pressed', 'true');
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

test('context properties collapse from the panel and view control', async ({ page }) => {
  await page.goto('/');
  const name = page.getByRole('textbox', { name: '项目名称' });
  const view = page.getByRole('button', { name: '视图', exact: true });
  const viewToggle = page.getByRole('button', { name: '属性面板', exact: true });
  await page.getByRole('button', { name: '收起上下文属性' }).click();
  await expect(name).toHaveCount(0);
  await view.click();
  await expect(viewToggle).toHaveAttribute('aria-pressed', 'false');
  await viewToggle.click();
  await expect(view).toHaveAttribute('aria-expanded', 'false');
  await expect(name).toBeVisible();
  await view.click();
  await viewToggle.click();
  await expect(name).toHaveCount(0);
  await page.getByRole('button', { name: '展开上下文属性' }).click();
  await expect(name).toBeVisible();
});

test('pure3d hides all chrome and preserves the viewport DOM node', async ({ page }) => {
  await page.goto('/');
  const viewport = page.getByTestId('viewport');
  const original = await viewport.elementHandle();
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '纯三维', exact: true }).click();
  await expect(page.locator('.topbar')).toBeHidden();
  await expect(page.locator('.left-toolbar')).toBeHidden();
  await expect(page.locator('.right-dock')).toBeHidden();
  await expect(page.getByTestId('asset-drawer')).toBeHidden();
  await expect(page.locator('.status-bar')).toBeHidden();
  await expect(viewport).toBeVisible();
  expect(await original!.evaluate((node) => node.isConnected && node === document.getElementById('viewport'))).toBe(true);
  const bounds = await viewport.boundingBox();
  expect(bounds!.width).toBe(1440);
  expect(bounds!.height).toBe(900);
});

test('collapsed context then pure3d uses the full viewport and preserves collapse on exit', async ({ page }) => {
  await page.goto('/');
  const viewport = page.getByTestId('viewport');
  const original = await viewport.elementHandle();
  await page.getByRole('button', { name: '收起上下文属性' }).click();
  await expect(page.locator('.right-dock')).toHaveClass(/context-collapsed/);
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '纯三维', exact: true }).click();
  await expect(page.locator('.app')).toHaveClass(/pure3d/);
  await expect(viewport).toBeVisible();
  const bounds = await viewport.boundingBox();
  expect(bounds).toEqual({ x: 0, y: 0, width: 1440, height: 900 });
  expect(await original!.evaluate((node) => node.isConnected && node === document.getElementById('viewport'))).toBe(true);

  await page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    useEditorStore.getState().togglePanel('pure3d');
  }, storeModulePath);

  await expect(page.locator('.app')).not.toHaveClass(/pure3d/);
  await expect(page.locator('.right-dock')).toHaveClass(/context-collapsed/);
  await expect(page.getByRole('button', { name: '展开上下文属性' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: '项目名称' })).toHaveCount(0);
  expect(await original!.evaluate((node) => node.isConnected && node === document.getElementById('viewport'))).toBe(true);
});

test('primary property values and layer rows use 13px text', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.property-content > label')).toHaveCSS('font-size', '13px');
  await expect(page.getByRole('textbox', { name: '项目名称' })).toHaveCSS('font-size', '13px');
  await expect(page.locator('.property-content dt').first()).toHaveCSS('font-size', '13px');
  await expect(page.locator('.property-content dd').first()).toHaveCSS('font-size', '13px');
  await expect(page.locator('.tree-layer-row .layer-name').first()).toHaveCSS('font-size', '13px');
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
