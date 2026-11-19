import { expect, test, type Page } from '@playwright/test';
import type { Vec2 } from '../../src/domain/project';

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  screenToGround(clientX: number, clientY: number): { x: number; y: number } | null;
};
type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge };

const storeModulePath = '/src/state/editorStore.ts';

interface RegionStateSnapshot {
  regionCount: number;
  region: {
    id: string; name: string; category: string | null; preset: string | null;
    outline: Vec2[]; params: { density: number; height: number }; layerId: string;
  } | null;
  selection: { kind: string; id: string } | null;
  draft: { points: Vec2[]; errors: string[] } | null;
  undoCount: number;
  tool: string;
}

async function readRegionState(page: Page): Promise<RegionStateSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      regionCount: state.project.regions.length,
      region: state.project.regions[0] ?? null,
      selection: state.selection,
      draft: state.draft,
      undoCount: state.undoStack.length,
      tool: state.tool,
    };
  }, storeModulePath);
}

async function groundToScreen(page: Page, x: number, y: number): Promise<{ clientX: number; clientY: number }> {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
}

function expectOutline(outline: Vec2[] | undefined, expected: ReadonlyArray<[number, number]>) {
  const actual = outline ?? [];
  expect(actual, 'outline vertex count').toHaveLength(expected.length);
  for (const [index, [x, y]] of expected.entries()) {
    expect(actual[index]!.x).toBeCloseTo(x, 1);
    expect(actual[index]!.y).toBeCloseTo(y, 1);
  }
}

async function drawRegionByClicks(page: Page, points: ReadonlyArray<[number, number]>) {
  for (const point of points.slice(0, -1)) {
    const screen = await groundToScreen(page, point[0], point[1]);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = points[points.length - 1]!;
  const screen = await groundToScreen(page, last[0], last[1]);
  await page.mouse.dblclick(screen.clientX, screen.clientY);
}

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

test('four clicks plus double-click create a neutral region that stays category-less', async ({ page }) => {
  test.setTimeout(90_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready');
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toBeVisible();
  const emptyFrame = await canvas.screenshot();

  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await expect(page.getByRole('button', { name: '绘制区域', exact: true })).toHaveAttribute('aria-pressed', 'true');

  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);

  const state = await readRegionState(page);
  expect(state.regionCount).toBe(1);
  expect(state.region?.name).toBe('未分类区域');
  expect(state.region?.category).toBeNull();
  expect(state.region?.preset).toBeNull();
  expect(state.region?.layerId).toBe('layer-regions');
  expect(state.region?.params).toEqual({ density: 1, height: 0.18 });
  expectOutline(state.region?.outline, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  expect(state.selection).toEqual({ kind: 'region', id: state.region?.id });
  expect(state.draft).toBeNull();
  expect(state.undoCount).toBe(1);

  await expect(page.getByTestId('status-area')).toContainText(/^面积 9[56]\.\d{2} m²$/);
  await expect(page.getByTestId('status-selection')).toHaveText('已选 1');
  await expect(page.getByRole('combobox', { name: '区域类别' })).toHaveValue('');
  await expect.poll(
    async () => (await canvas.screenshot()).equals(emptyFrame),
    'the neutral outline must become visible in the canvas',
  ).toBe(false);

  await page.screenshot({ path: 'docs/acceptance/stage1/region-neutral.png', animations: 'disabled' });
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('self-intersecting drafts stay visible for repair, create nothing and Escape cancels', async ({ page }) => {
  test.setTimeout(90_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready');
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();

  await drawRegionByClicks(page, [[-4, -3], [4, 3], [4, -3], [-4, 3]]);

  const invalid = await readRegionState(page);
  expect(invalid.regionCount).toBe(0);
  expect(invalid.undoCount).toBe(0);
  expect(invalid.draft?.errors).toContain('轮廓不能自交');
  expectOutline(invalid.draft?.points, [[-4, -3], [4, 3], [4, -3], [-4, 3]]);
  await expect(page.getByTestId('status-draft-error')).toContainText('轮廓不能自交');

  await page.keyboard.press('Escape');
  const cancelled = await readRegionState(page);
  expect(cancelled.draft).toBeNull();
  expect(cancelled.regionCount).toBe(0);
  expect(cancelled.undoCount).toBe(0);
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('flowerbed choice reveals density params and one vertex drag is one undoable command', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready');
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  const created = await readRegionState(page);
  expect(created.regionCount).toBe(1);
  await expect(page.getByRole('spinbutton', { name: '区域密度' })).toHaveCount(0);

  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
  const categorized = await readRegionState(page);
  expect(categorized.region?.category).toBe('flowerbed');
  expect(categorized.region?.preset).toBe('natural-mixed');
  await expect(page.getByRole('combobox', { name: '区域预设' })).toHaveValue('natural-mixed');
  await expect(page.getByRole('spinbutton', { name: '区域密度' })).toBeVisible();
  await expect(page.getByRole('spinbutton', { name: '区域高度' })).toBeVisible();

  await page.getByRole('button', { name: '选择', exact: true }).click();
  const start = await groundToScreen(page, 6, 4);
  const end = await groundToScreen(page, 9, 6);
  await page.mouse.move(start.clientX, start.clientY);
  await page.mouse.down();
  await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
  await page.mouse.up();

  const dragged = await readRegionState(page);
  expect(dragged.region?.outline).toHaveLength(4);
  expect(dragged.region?.outline[2]!.x).toBeCloseTo(9, 1);
  expect(dragged.region?.outline[2]!.y).toBeCloseTo(6, 1);
  expect(dragged.undoCount).toBe(created.undoCount + 2);

  await page.keyboard.press('Control+z');
  const undone = await readRegionState(page);
  expect(undone.region?.outline[2]!.x).toBeCloseTo(6, 1);
  expect(undone.region?.outline[2]!.y).toBeCloseTo(4, 1);
  await expect(page.getByTestId('status-area')).toContainText(/^面积 9[56]\.\d{2} m²$/);

  await page.screenshot({ path: 'docs/acceptance/stage1/region-selected.png', animations: 'disabled' });
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
