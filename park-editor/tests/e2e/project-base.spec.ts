import { expect, test, type Page } from '@playwright/test';
import type { CameraPose } from '../../src/domain/project';
import type { DevRuntime } from '../../src/runtime/Viewport';

declare global {
  interface Window {
    __PARK_EDITOR_DEV__?: DevRuntime;
  }
}

async function readProject(page: Page) {
  const storeModulePath = '/src/state/editorStore.ts';
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      site: state.project.site,
      environment: state.project.environment,
      grid: state.project.grid,
      layers: state.project.layers,
      camera: state.project.camera,
      undo: state.undoStack.length,
      redo: state.redoStack.length,
    };
  }, storeModulePath);
}

function expectPoseClose(actual: CameraPose, expected: CameraPose) {
  for (const key of ['position', 'target'] as const) {
    for (let axis = 0; axis < 3; axis += 1) {
      expect(actual[key][axis]).toBeCloseTo(expected[key][axis], 10);
    }
  }
}

test('project base exposes ready state and commits bounded numeric settings', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  await expect(page.locator('#viewport canvas')).toBeVisible();
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  const initial = await readProject(page);
  expect(initial.site).toEqual({ width: 500, depth: 500 });
  expect(initial.environment).toEqual({ preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 });
  expect(initial.grid).toEqual({ visible: true, size: 20 });

  await page.getByRole('spinbutton', { name: '场地宽度' }).fill('100');
  await page.getByRole('spinbutton', { name: '场地深度' }).fill('80');
  await page.getByRole('spinbutton', { name: '太阳方位角' }).fill('120');
  await page.getByRole('spinbutton', { name: '太阳高度角' }).fill('35');
  await page.getByRole('spinbutton', { name: '网格尺寸' }).fill('10');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  const changed = await readProject(page);
  expect(changed.site).toEqual({ width: 100, depth: 80 });
  expect(changed.environment).toEqual({ preset: 'sunny-morning', sunAzimuth: 120, sunElevation: 35 });
  expect(changed.grid).toEqual({ visible: true, size: 10 });

  const manualWidth = page.getByRole('spinbutton', { name: '场地宽度' });
  await manualWidth.fill('');
  await manualWidth.pressSequentially('150');
  await expect(manualWidth).toHaveValue('150');
  expect((await readProject(page)).site.width).toBe(150);

  await page.screenshot({ path: 'docs/acceptance/stage1/base-default.png', animations: 'disabled' });

  await page.getByRole('spinbutton', { name: '场地宽度' }).fill('501');
  await page.getByRole('spinbutton', { name: '太阳高度角' }).fill('4');
  await page.getByRole('spinbutton', { name: '网格尺寸' }).fill('0.5');
  const invalid = await readProject(page);
  expect(invalid.site.width).toBe(150);
  expect(invalid.environment.sunElevation).toBe(35);
  expect(invalid.grid.size).toBe(10);

  expect(errors).toEqual([]);
});

test('layer visibility is a semantic command projected into the runtime', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  // 图层开关收进右栏场景树顶部（Task 1）：默认在场，无需再开抽屉。
  const layerNames = page.locator('.tree-layer-row .layer-name');
  await expect(layerNames).toHaveCount(5);
  await expect(layerNames).toHaveText(['地面', '区域', '道路', '资产', '参考底图']);
  await expect(page.getByRole('button', { name: '切换参考底图图层' })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('button', { name: '切换道路图层' })).toHaveAttribute('aria-pressed', 'true');

  const before = await readProject(page);
  await page.getByRole('button', { name: '切换道路图层' }).click();
  const hidden = await readProject(page);
  expect(hidden.layers[2]).toMatchObject({ id: 'layer-paths', visible: false });
  expect(hidden.undo).toBe(before.undo + 1);
  await expect.poll(() => page.evaluate(() => window.__PARK_EDITOR_DEV__!.isLayerVisible('layer-paths'))).toBe(false);

  await page.locator('h1').click();
  await page.keyboard.press('Control+z');
  await expect.poll(() => page.evaluate(() => window.__PARK_EDITOR_DEV__!.isLayerVisible('layer-paths'))).toBe(true);
  expect((await readProject(page)).layers[2]?.visible).toBe(true);

  await page.keyboard.press('Control+y');
  await expect.poll(() => page.evaluate(() => window.__PARK_EDITOR_DEV__!.isLayerVisible('layer-paths'))).toBe(false);
  expect((await readProject(page)).layers[2]?.visible).toBe(false);
  expect(errors).toEqual([]);
});

test('one orbit gesture commits one reversible camera command and focusBounds frames a box', async ({ page }) => {
  test.setTimeout(240_000);
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  const initial = await readProject(page);
  const before = await page.evaluate(() => window.__PARK_EDITOR_DEV__!.getCameraPose());
  expectPoseClose(initial.camera, before);

  const poseBefore = await page.getByTestId('camera-pose').textContent();
  // 中键拖拽＝环绕（计划 Task 2 Step 3：左键只留选择与工具交互）。
  await page.mouse.move(760, 420);
  await page.mouse.down({ button: 'middle' });
  await page.mouse.move(890, 455, { steps: 12 });
  await page.mouse.up({ button: 'middle' });
  await expect.poll(() => page.getByTestId('camera-pose').textContent()).not.toBe(poseBefore);

  const afterGesture = await readProject(page);
  const after = await page.evaluate(() => window.__PARK_EDITOR_DEV__!.getCameraPose());
  // 停靠布局（Task 1）改变视口高度 → 轨道手势浮点末位随画布尺寸漂移，改容差比较。
  expectPoseClose(afterGesture.camera, after);
  expect(afterGesture.undo).toBe(initial.undo + 1);

  await page.locator('h1').click();
  await page.keyboard.press('Control+z');
  await expect.poll(() => page.evaluate(() => window.__PARK_EDITOR_DEV__!.getCameraPose())).toEqual(before);
  await page.keyboard.press('Control+y');
  await expect.poll(() => page.evaluate(() => window.__PARK_EDITOR_DEV__!.getCameraPose())).toEqual(after);

  await page.evaluate(() => window.__PARK_EDITOR_DEV__!.focusBounds([-10, 0, -8], [12, 4, 6]));
  const focused = await page.evaluate(() => window.__PARK_EDITOR_DEV__!.getCameraPose());
  expect(focused.target).toEqual([1, 2, -1]);
  expect(errors).toEqual([]);
});
