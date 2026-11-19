import { expect, test, type Page } from '@playwright/test';
import type { CameraPose } from '../../src/domain/project';
import type { ViewportRuntime } from '../../src/runtime/viewportRuntime';

test.use({ trace: 'off' });

type ViewportTestWindow = Window & {
  __viewportRuntimeTest?: { runtime: ViewportRuntime; host: HTMLDivElement };
  __viewportRender?: () => void;
  __viewportRoot?: { unmount(): void };
  __viewportPendingRafs?: Set<number>;
  __viewportActiveObservers?: Set<ResizeObserver>;
};

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

function expectNoBrowserErrors(browser: ReturnType<typeof monitorBrowser>) {
  expect(browser.consoleErrors, 'browser console errors').toEqual([]);
  expect(browser.pageErrors, 'browser page errors').toEqual([]);
}

function expectCameraPose(actual: CameraPose, expected: CameraPose) {
  for (const key of ['position', 'target'] as const) {
    for (let axis = 0; axis < 3; axis += 1) {
      expect(actual[key][axis]).toBeCloseTo(expected[key][axis], 10);
    }
  }
}

async function setViewportState(page: Page, tool: 'select' | 'pan', gridVisible: boolean) {
  const storeModulePath = '/src/state/editorStore.ts';
  await page.evaluate(async ({ path, nextTool, nextGridVisible }) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    if (state.tool !== nextTool) state.setTool(nextTool);
    if (state.project.grid.visible !== nextGridVisible) state.toggleGrid();
  }, { path: storeModulePath, nextTool: tool, nextGridVisible: gridVisible });
}

/** Task 10：编辑过（revision>0）的页面刷新后会弹恢复对话框（全屏模态）——「忽略」后再继续原断言。 */
async function dismissRecoveryDialogIfPresent(page: Page): Promise<void> {
  const dialog = page.getByTestId('recovery-dialog');
  try {
    await dialog.waitFor({ state: 'visible', timeout: 3_000 });
  } catch {
    return;
  }
  await page.getByTestId('recovery-ignore').click();
  await dialog.waitFor({ state: 'hidden', timeout: 5_000 });
}

async function dragCanvas(page: Page, selector = '#viewport canvas') {
  const bounds = await page.locator(selector).boundingBox();
  if (!bounds) throw new Error(`No bounds for ${selector}`);
  const startX = bounds.x + bounds.width * 0.55;
  const startY = bounds.y + bounds.height * 0.45;
  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(startX + 72, startY + 28, { steps: 8 });
  await page.mouse.up();
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
}

async function remountApp(page: Page) {
  await page.evaluate(() => {
    const browserWindow = window as ViewportTestWindow;
    if (!browserWindow.__viewportRender) throw new Error('Missing test mount instrumentation');
    browserWindow.__viewportRender();
  });
  await expect(page.locator('#viewport canvas')).toHaveCount(1);
  await expect(page.locator('#viewport canvas')).toBeVisible();
}

async function unmountApp(page: Page) {
  await page.evaluate(() => {
    const browserWindow = window as ViewportTestWindow;
    if (!browserWindow.__viewportRoot) throw new Error('Missing test root instrumentation');
    browserWindow.__viewportRoot.unmount();
  });
  await expect(page.locator('#viewport canvas')).toHaveCount(0);
  await expect.poll(() => page.evaluate(() => {
    const browserWindow = window as ViewportTestWindow;
    return {
      observers: browserWindow.__viewportActiveObservers?.size,
      rafs: browserWindow.__viewportPendingRafs?.size,
    };
  })).toEqual({ observers: 0, rafs: 0 });
}

test('mounts a WebGL2 canvas, follows container size and supports grid toggle', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toBeVisible();
  const webgl2 = await canvas.evaluate((node) => Boolean((node as HTMLCanvasElement).getContext('webgl2')));
  expect(webgl2).toBe(true);
  const initial = await canvas.evaluate((node) => ({ width: (node as HTMLCanvasElement).width, height: (node as HTMLCanvasElement).height }));
  await page.setViewportSize({ width: 1100, height: 700 });
  await expect.poll(() => canvas.evaluate((node) => (node as HTMLCanvasElement).width)).not.toBe(initial.width);
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '网格', exact: true }).click();
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await expect(page.getByRole('button', { name: '网格', exact: true })).toHaveAttribute('aria-pressed', 'false');
  expect(errors).toEqual([]);
});

test('standalone runtime gets and sets camera poses and applies select/pan tools', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.goto('/');
  const runtimeModulePath = '/src/runtime/viewportRuntime.ts';
  await page.evaluate(async (path) => {
    const { createViewportRuntime } = await import(/* @vite-ignore */ path) as typeof import('../../src/runtime/viewportRuntime');
    const host = document.createElement('div');
    host.id = 'runtime-api-test';
    Object.assign(host.style, {
      position: 'fixed', inset: '0 auto auto 0', width: '360px', height: '260px',
      zIndex: '1000', background: '#171d19',
    });
    document.body.append(host);
    const runtime = createViewportRuntime(host);
    (window as ViewportTestWindow).__viewportRuntimeTest = { runtime, host };
  }, runtimeModulePath);

  try {
    const canvas = page.locator('#runtime-api-test canvas');
    await expect(canvas).toBeVisible();
    const initial = await page.evaluate(() => (window as ViewportTestWindow).__viewportRuntimeTest!.runtime.getCameraPose());
    expectCameraPose(initial, { position: [32, 28, 32], target: [0, 0, 0] });

    const requestedPose: CameraPose = { position: [12, 10, 8], target: [1, 2, 3] };
    const updated = await page.evaluate((pose) => {
      const runtime = (window as ViewportTestWindow).__viewportRuntimeTest!.runtime;
      runtime.setCameraPose(pose);
      return runtime.getCameraPose();
    }, requestedPose);
    expectCameraPose(updated, requestedPose);

    await page.evaluate(() => (window as ViewportTestWindow).__viewportRuntimeTest!.runtime.setTool('pan'));
    await dragCanvas(page, '#runtime-api-test canvas');
    const panned = await page.evaluate(() => (window as ViewportTestWindow).__viewportRuntimeTest!.runtime.getCameraPose());
    expect(panned.target).not.toEqual(updated.target);

    await page.evaluate(() => (window as ViewportTestWindow).__viewportRuntimeTest!.runtime.setTool('select'));
    await dragCanvas(page, '#runtime-api-test canvas');
    const rotated = await page.evaluate(() => (window as ViewportTestWindow).__viewportRuntimeTest!.runtime.getCameraPose());
    expect(rotated.target).toEqual(panned.target);
    expect(rotated.position).not.toEqual(panned.position);
  } finally {
    await page.evaluate(() => {
      const browserWindow = window as ViewportTestWindow;
      browserWindow.__viewportRuntimeTest?.runtime.dispose();
      browserWindow.__viewportRuntimeTest?.host.remove();
      delete browserWindow.__viewportRuntimeTest;
    });
  }
  await expect(page.locator('#runtime-api-test canvas')).toHaveCount(0);
  expectNoBrowserErrors(browser);
});

test('store updates change rendered grid pixels and the active OrbitControls tool', async ({ page }) => {
  test.setTimeout(90_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toBeVisible();
  await expect(page.getByTestId('base-ready')).toHaveText('ready');
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
  const gridVisible = await canvas.screenshot();
  await page.screenshot({ path: 'docs/acceptance/stage0/viewport-webgl2.png' });

  await setViewportState(page, 'pan', false);
  await expect(page.getByRole('button', { name: '平移', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await expect(page.getByRole('button', { name: '网格', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await expect.poll(async () => (await canvas.screenshot()).equals(gridVisible)).toBe(false);

  await setViewportState(page, 'pan', true);
  await expect.poll(async () => (await canvas.screenshot()).equals(gridVisible)).toBe(true);

  await page.reload();
  await expect(canvas).toBeVisible();
  await dismissRecoveryDialogIfPresent(page);
  await dragCanvas(page);
  const selectFrame = await canvas.screenshot();

  await page.reload();
  await expect(canvas).toBeVisible();
  await dismissRecoveryDialogIfPresent(page);
  await setViewportState(page, 'pan', true);
  await dragCanvas(page);
  const panFrame = await canvas.screenshot();
  expect(panFrame.equals(selectFrame), 'pan and rotate must produce different rendered frames').toBe(false);
  expectNoBrowserErrors(browser);
});

test('initialization failure shows role=alert with explicit expected WebGL console errors', async ({ page }) => {
  const browser = monitorBrowser(page);
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
      apply(target, thisArg, argumentsList) {
        if (argumentsList[0] === 'webgl2') return null;
        return Reflect.apply(target, thisArg, argumentsList);
      },
    });
  });
  await page.goto('/');
  const alert = page.getByRole('alert');
  await expect(alert).toBeVisible();
  await expect(alert).toContainText('三维视口初始化失败');
  await expect(alert).toContainText('WebGL');
  await expect(page.locator('#viewport canvas')).toHaveCount(0);
  expect(browser.pageErrors, 'caught initialization failure must not escape as a page error').toEqual([]);
  expect(browser.consoleErrors.length, 'WebGL initialization failure is expected to log console errors').toBeGreaterThan(0);
  for (const error of browser.consoleErrors) expect(error).toContain('WebGL');
});

test('two React root remount cycles preserve state and clean canvas, RAF and observer resources', async ({ page }) => {
  test.setTimeout(90_000);
  const browser = monitorBrowser(page);
  await page.addInitScript(() => {
    const browserWindow = window as ViewportTestWindow;
    const nativeRequestAnimationFrame = window.requestAnimationFrame.bind(window);
    const nativeCancelAnimationFrame = window.cancelAnimationFrame.bind(window);
    const pendingRafs = new Set<number>();
    browserWindow.__viewportPendingRafs = pendingRafs;
    window.requestAnimationFrame = (callback) => {
      const id = nativeRequestAnimationFrame((time) => {
        pendingRafs.delete(id);
        callback(time);
      });
      pendingRafs.add(id);
      return id;
    };
    window.cancelAnimationFrame = (id) => {
      pendingRafs.delete(id);
      nativeCancelAnimationFrame(id);
    };

    const NativeResizeObserver = window.ResizeObserver;
    const activeObservers = new Set<ResizeObserver>();
    browserWindow.__viewportActiveObservers = activeObservers;
    window.ResizeObserver = class extends NativeResizeObserver {
      override observe(target: Element, options?: ResizeObserverOptions) {
        activeObservers.add(this);
        super.observe(target, options);
      }
      override disconnect() {
        activeObservers.delete(this);
        super.disconnect();
      }
    };
  });
  await page.route('**/src/main.tsx', async (route) => {
    const response = await route.fetch();
    const source = await response.text();
    const mountCall = /createRoot\(document\.getElementById\(["']root["']\)\)\.render\(/;
    if (!mountCall.test(source)) throw new Error('Unable to instrument the real React root');
    const instrumented = source.replace(mountCall,
      'window.__viewportRender = () => { window.__viewportRoot = createRoot(document.getElementById("root")); return window.__viewportRoot.render(',
    ) + '\n};window.__viewportRender();';
    await route.fulfill({ response, body: instrumented });
  });
  await page.goto('/');
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => {
    const browserWindow = window as ViewportTestWindow;
    return {
      observers: browserWindow.__viewportActiveObservers?.size,
      rafs: browserWindow.__viewportPendingRafs?.size,
    };
  })).toEqual({ observers: 1, rafs: 1 });

  await dragCanvas(page);
  const selectFrame = await canvas.screenshot();
  await setViewportState(page, 'pan', false);
  await expect.poll(async () => (await canvas.screenshot()).equals(selectFrame)).toBe(false);
  const hiddenGridFrame = await canvas.screenshot();

  await unmountApp(page);
  await remountApp(page);
  await dismissRecoveryDialogIfPresent(page);
  await expect(page.getByRole('button', { name: '平移', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await expect(page.getByRole('button', { name: '网格', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('button', { name: '视图', exact: true }).click();
  expect((await canvas.screenshot()).equals(hiddenGridFrame), 'remount must preserve the hidden grid').toBe(true);

  await setViewportState(page, 'pan', true);
  await expect.poll(async () => (await canvas.screenshot()).equals(hiddenGridFrame)).toBe(false);
  await dragCanvas(page);
  const panFrame = await canvas.screenshot();
  expect(panFrame.equals(selectFrame), 'remount must initialize OrbitControls with the preserved pan tool').toBe(false);

  await unmountApp(page);
  await remountApp(page);
  await dismissRecoveryDialogIfPresent(page);
  await expect(page.getByRole('button', { name: '平移', exact: true })).toHaveAttribute('aria-pressed', 'true');
  expect((await canvas.screenshot()).equals(panFrame), 'second remount must restore the preserved camera and visible grid').toBe(true);
  await dragCanvas(page);
  expect(!(await canvas.screenshot()).equals(panFrame), 'a further pan gesture must move the restored camera').toBe(true);
  await unmountApp(page);
  expectNoBrowserErrors(browser);
});
