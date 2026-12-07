import { expect, test, type FileChooser, type Page } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import type { ReferenceImage } from '../../src/domain/project';

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  getReferencePlaneState(): {
    visible: boolean; width: number; depth: number;
    positionX: number; positionZ: number; rotationY: number; opacity: number;
  } | null;
};
type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge };

const storeModulePath = '/src/state/editorStore.ts';
const fixturePath = fileURLToPath(new URL('../fixtures/reference.png', import.meta.url));

interface ReferenceStateSnapshot {
  reference: ReferenceImage | null;
  referenceLayerVisible: boolean;
  undoCount: number;
  regionCount: number;
  selection: { kind: string; id: string } | null;
}

async function readReferenceState(page: Page): Promise<ReferenceStateSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      reference: state.project.referenceImage,
      referenceLayerVisible: state.project.layers.find((layer) => layer.id === 'layer-reference')?.visible ?? false,
      undoCount: state.undoStack.length,
      regionCount: state.project.regions.length,
      selection: state.selection,
    };
  }, storeModulePath);
}

async function getPlaneState(page: Page) {
  return page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__?.getReferencePlaneState() ?? null);
}

/** 文件菜单 → 导入参考底图 → 选择给定文件。 */
async function importReference(page: Page, files: Parameters<FileChooser['setFiles']>[0]) {
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '导入参考底图' }).click();
  const picker = await chooser;
  await picker.setFiles(files);
}

async function groundToScreen(page: Page, x: number, y: number): Promise<{ clientX: number; clientY: number }> {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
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

test('importing a real PNG shows a 20×15 plane with original aspect and one undo reverts it', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  await importReference(page, fixturePath);

  await expect.poll(async () => (await readReferenceState(page)).reference?.name).toBe('reference.png');
  const imported = await readReferenceState(page);
  expect(imported.reference?.aspectRatio).toBeCloseTo(200 / 150, 5);
  expect(imported.reference?.dataUrl.startsWith('data:image/png;base64,')).toBe(true);
  expect(imported.reference?.position).toEqual([0, 0]);
  expect(imported.reference?.rotation).toBe(0);
  expect(imported.reference?.scale).toBe(1);
  expect(imported.reference?.opacity).toBeCloseTo(0.55, 5);
  expect(imported.reference?.visible).toBe(true);
  expect(imported.reference?.locked).toBe(false);
  // 导入命令同时点亮默认隐藏的参考图层，且只产生一条命令。
  expect(imported.referenceLayerVisible).toBe(true);
  expect(imported.undoCount).toBe(1);

  const plane = await getPlaneState(page);
  expect(plane).not.toBeNull();
  expect(plane!.visible).toBe(true);
  expect(plane!.width).toBeCloseTo(20, 3);
  expect(plane!.depth).toBeCloseTo(20 / (200 / 150), 3);
  expect(plane!.positionX).toBeCloseTo(0, 3);
  expect(plane!.positionZ).toBeCloseTo(0, 3);
  expect(plane!.opacity).toBeCloseTo(0.55, 5);

  // 一次撤销恢复导入前状态：底图移除、参考图层回到默认隐藏。
  await page.keyboard.press('Control+z');
  const undone = await readReferenceState(page);
  expect(undone.reference).toBeNull();
  expect(undone.referenceLayerVisible).toBe(false);
  expect(undone.undoCount).toBe(0);

  await page.keyboard.press('Control+y');
  const redone = await readReferenceState(page);
  expect(redone.reference?.name).toBe('reference.png');
  expect(redone.referenceLayerVisible).toBe(true);
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('transform inputs update the plane and panel readings; reset restores defaults in one undoable command', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await importReference(page, fixturePath);
  await expect.poll(async () => (await readReferenceState(page)).reference?.name).toBe('reference.png');
  // 单一上下文（Task 1）：场景树点选底图节点后右侧展示既有底图属性面。
  await page.getByTestId('tree-node-reference-image').click();
  await expect(page.getByTestId('reference-fields')).toBeVisible();

  // 移动 X / Z、旋转、等比缩放、透明度均更新平面与右侧读数。
  await page.getByRole('spinbutton', { name: '底图位置 X' }).fill('5');
  await expect(page.getByRole('spinbutton', { name: '底图位置 X' })).toHaveValue('5');
  await expect.poll(async () => (await getPlaneState(page))?.positionX).toBeCloseTo(5, 2);

  await page.getByRole('spinbutton', { name: '底图位置 Z' }).fill('-3');
  await expect.poll(async () => (await getPlaneState(page))?.positionZ).toBeCloseTo(-3, 2);

  await page.getByRole('spinbutton', { name: '底图旋转' }).fill('90');
  await expect.poll(async () => (await getPlaneState(page))?.rotationY).toBeCloseTo(Math.PI / 2, 2);

  await page.getByRole('spinbutton', { name: '底图缩放' }).fill('2');
  await expect.poll(async () => (await getPlaneState(page))?.width).toBeCloseTo(40, 1);
  await expect.poll(async () => (await getPlaneState(page))?.depth).toBeCloseTo(30, 1);

  await page.getByRole('spinbutton', { name: '底图透明度' }).fill('0.3');
  await expect.poll(async () => (await getPlaneState(page))?.opacity).toBeCloseTo(0.3, 2);

  const edited = await readReferenceState(page);
  expect(edited.reference?.position).toEqual([5, -3]);
  expect(edited.reference?.rotation).toBeCloseTo(Math.PI / 2, 5);
  expect(edited.reference?.scale).toBeCloseTo(2, 5);
  expect(edited.reference?.opacity).toBeCloseTo(0.3, 5);

  // 复位底图：位置/旋转/缩放/透明度回初值，Data URL 与文件名不变。
  await page.getByRole('button', { name: '复位底图' }).click();
  await expect.poll(async () => (await readReferenceState(page)).reference?.position).toEqual([0, 0]);
  const reset = await readReferenceState(page);
  expect(reset.reference?.rotation).toBe(0);
  expect(reset.reference?.scale).toBe(1);
  expect(reset.reference?.opacity).toBeCloseTo(0.55, 5);
  expect(reset.reference?.dataUrl).toBe(edited.reference?.dataUrl);
  expect(reset.reference?.name).toBe('reference.png');
  expect(reset.undoCount).toBe(edited.undoCount + 1);
  await expect.poll(async () => (await getPlaneState(page))?.width).toBeCloseTo(20, 1);
  await expect.poll(async () => (await getPlaneState(page))?.opacity).toBeCloseTo(0.55, 2);

  // 一次撤销恢复复位前的修改状态。
  await page.keyboard.press('Control+z');
  const restored = await readReferenceState(page);
  expect(restored.reference?.position).toEqual([5, -3]);
  expect(restored.reference?.rotation).toBeCloseTo(Math.PI / 2, 5);
  expect(restored.reference?.scale).toBeCloseTo(2, 5);
  expect(restored.reference?.opacity).toBeCloseTo(0.3, 5);
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('drawing over the reference locks it, tracing still works and the lock can be unlocked manually', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await importReference(page, fixturePath);
  await expect.poll(async () => (await readReferenceState(page)).reference?.name).toBe('reference.png');
  // 底图属性面需先经场景树选中（单一上下文）。
  await page.getByTestId('tree-node-reference-image').click();
  await expect(page.getByRole('checkbox', { name: '锁定底图' })).toBeVisible();

  // 激活“绘制区域”自动锁定底图。
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await expect.poll(async () => (await readReferenceState(page)).reference?.locked).toBe(true);

  // 在底图正上方描摹一个区域：绘制射线不受底图干扰
  // （前 3 点单击、末点双击结束——双击的第二次按下会产生一个由
  // dropTrailingDuplicate 去除的重复末点，与 region-editing 同一手势）。
  for (const [x, y] of [[-6, -4], [6, -4], [6, 4]]) {
    const screen = await groundToScreen(page, x, y);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = await groundToScreen(page, -6, 4);
  await page.mouse.dblclick(last.clientX, last.clientY);

  const traced = await readReferenceState(page);
  expect(traced.regionCount).toBe(1);
  expect(traced.selection?.kind).toBe('region');
  // 绘制结束保持锁定。
  expect(traced.reference?.locked).toBe(true);

  // 选择工具下点击底图本身（区域之外的底图区域）不会选中任何对象。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const onReference = await groundToScreen(page, 8, 0);
  await page.mouse.click(onReference.clientX, onReference.clientY);
  const afterClick = await readReferenceState(page);
  expect(afterClick.selection).toBeNull();

  // 用户可手动解锁，再次激活绘制区域又会锁定（先经场景树回到底图属性面）。
  await page.getByTestId('tree-node-reference-image').click();
  await expect(page.getByRole('checkbox', { name: '锁定底图' })).toBeVisible();
  await page.getByRole('checkbox', { name: '锁定底图' }).uncheck();
  await expect.poll(async () => (await readReferenceState(page)).reference?.locked).toBe(false);
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await expect.poll(async () => (await readReferenceState(page)).reference?.locked).toBe(true);

  await page.getByRole('button', { name: '选择', exact: true }).click();
  await page.screenshot({ path: 'docs/acceptance/stage1/reference-tracing.png', animations: 'disabled' });
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('toggling the reference layer hides the plane without touching the Data URL', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await importReference(page, fixturePath);
  await expect.poll(async () => (await readReferenceState(page)).reference?.name).toBe('reference.png');
  const dataUrlBefore = (await readReferenceState(page)).reference?.dataUrl;

  // 图层开关收进场景树顶部（Task 1）：无需再开抽屉。
  await page.getByTestId('layer-toggle-layer-reference').click();
  const hidden = await readReferenceState(page);
  expect(hidden.referenceLayerVisible).toBe(false);
  expect(hidden.reference?.dataUrl).toBe(dataUrlBefore);
  expect(hidden.reference?.visible).toBe(true);
  await expect.poll(async () => (await getPlaneState(page))?.visible).toBe(false);

  await page.getByTestId('layer-toggle-layer-reference').click();
  await expect.poll(async () => (await getPlaneState(page))?.visible).toBe(true);
  expect((await readReferenceState(page)).reference?.dataUrl).toBe(dataUrlBefore);
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('rejecting a non-PNG upload shows an error and leaves the project unchanged', async ({ page }) => {
  test.setTimeout(120_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  await importReference(page, {
    name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('not an image'),
  });

  await expect(page.getByTestId('reference-error')).toContainText('仅支持 PNG 或 JPEG 底图');
  const state = await readReferenceState(page);
  expect(state.reference).toBeNull();
  expect(state.referenceLayerVisible).toBe(false);
  expect(state.undoCount).toBe(0);
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
