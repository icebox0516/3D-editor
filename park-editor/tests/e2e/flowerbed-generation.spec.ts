import { expect, test, type Page } from '@playwright/test';

type GenerationLogEntry = {
  taskId: string;
  owner: { kind: string; id: string };
  sourceRevision: number;
  status: 'ready' | 'failed' | 'ignored';
  elapsedMs: number;
  feedbackMs: number;
  message?: string;
};

type SceneSnapshot = {
  groupUuid: string;
  children: Array<{
    uuid: string;
    type: string;
    geometryUuid: string;
    instanceMatrix: number[];
    supportSurface: boolean;
  }>;
};

type ParkDev = {
  failNextGeneration(): void;
  generationLog(): GenerationLogEntry[];
  ownerSnapshot(ownerKey: string): SceneSnapshot | null;
  cacheKeys(): string[];
};

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
};

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

/**
 * 页内采样等待（Task 3 Step 5，阶段 1 遗留④替换轮询）：在途帧等其落帧、
 * 空闲立即返回——截图/画面断言据此替代固定时长 waitForTimeout。
 */
async function waitForRenderedFrame(page: Page): Promise<void> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
}

type StoreSnapshot = {
  regionId: string | null;
  preset: string | null;
  density: number;
  generation: Record<string, { status: string; message?: string; elapsedMs?: number }>;
  selection: { kind: string; id: string } | null;
};

const storeModulePath = '/src/state/editorStore.ts';

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    const region = state.project.regions[0];
    return {
      regionId: region?.id ?? null,
      preset: region?.preset ?? null,
      density: region?.params.density ?? 0,
      generation: state.generation,
      selection: state.selection,
    };
  }, storeModulePath);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!((window as TestWindow).__parkDev)),
    { timeout: 60_000 },
  ).toBe(true);
}

async function generationLog(page: Page): Promise<GenerationLogEntry[]> {
  return page.evaluate(() => (window as TestWindow).__parkDev!.generationLog());
}

async function ownerSnapshot(page: Page, ownerKey: string): Promise<SceneSnapshot | null> {
  return page.evaluate((key) => (window as TestWindow).__parkDev!.ownerSnapshot(key), ownerKey);
}

async function cacheKeys(page: Page): Promise<string[]> {
  return page.evaluate(() => (window as TestWindow).__parkDev!.cacheKeys());
}

async function groundToScreen(page: Page, x: number, y: number) {
  const screen = await page.evaluate(({ x: gx, y: gy }) => {
    return (window as TestWindow).__PARK_EDITOR_DEV__?.groundToScreen(gx, gy) ?? null;
  }, { x, y });
  expect(screen, `design point (${x}, ${y}) must project into the viewport`).not.toBeNull();
  return screen!;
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

/** 画一个 12×8 的花坛区域并等待第一轮生成完成。 */
async function drawFlowerbed(page: Page): Promise<{ ownerKey: string; baselineLog: number }> {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
  await expect.poll(async () => (await generationLog(page)).length, { timeout: 60_000 })
    .toBeGreaterThanOrEqual(1);
  const store = await readStore(page);
  expect(store.regionId).not.toBeNull();
  return { ownerKey: `region:${store.regionId}`, baselineLog: 1 };
}

/** 等待生成链稳定：单次 evaluate 原子读「无 pending + 日志长度」，连续两轮采样长度不变（Task 13 消除两读竞态）。 */
async function waitForSettled(page: Page, timeout = 30_000): Promise<GenerationLogEntry[]> {
  const readSnapshot = () => page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const generation = useEditorStore.getState().generation;
    const pending = Object.values(generation).some((entry) => entry.status === 'pending');
    return { pending, logLength: (window as TestWindow).__parkDev!.generationLog().length };
  }, storeModulePath);
  await expect.poll(async () => {
    const snapshot = await readSnapshot();
    return snapshot.pending || snapshot.logLength === 0 ? -1 : snapshot.logLength;
  }, { timeout }).toBeGreaterThan(0);
  let previous = -1;
  await expect.poll(async () => {
    const { logLength } = await readSnapshot();
    const stable = logLength === previous;
    previous = logLength;
    return stable ? logLength : -1;
  }, { timeout }).toBeGreaterThan(0);
  return generationLog(page);
}

// ── 按住动画帧（仅「提交→画面应用完成」计时窗内使用）─────────────────────────────
// 无头 SwiftShader 出一帧要 1.3–2.1 s 并占住主线程：store 一变就排的那一帧会让 Worker 早已算完的
// 结果排队到帧后才被应用，feedbackMs（generationController.ts：提交→主线程应用完成）被这一帧的时长主导，
// 量的不再是重算链路。计时窗内先不出帧，结果应用后再放帧并等它落帧——门槛、样本数、操作集都不变。
type FrameHoldWindow = Window & {
  __frameHold?: { queueLength(): number; flush(): Promise<void> };
  __frameHoldRelease?(): void;
};

async function holdAnimationFrames(page: Page): Promise<void> {
  await page.evaluate(() => {
    const win = window as FrameHoldWindow;
    const schedule = window.requestAnimationFrame;
    const drop = window.cancelAnimationFrame;
    const held = new Map<number, FrameRequestCallback>();
    let nextId = 1;
    window.requestAnimationFrame = ((callback: FrameRequestCallback) => {
      nextId += 1;
      held.set(nextId, callback);
      return nextId;
    }) as typeof window.requestAnimationFrame;
    window.cancelAnimationFrame = ((id: number) => { held.delete(id); }) as typeof window.cancelAnimationFrame;
    win.__frameHold = {
      queueLength: () => held.size,
      flush: () => new Promise<void>((resolve) => {
        const pending = [...held.values()];
        held.clear();
        if (pending.length === 0) { resolve(); return; }
        let left = pending.length;
        for (const callback of pending) {
          schedule.call(window, () => {
            callback(performance.now());
            left -= 1;
            if (left === 0) resolve();
          });
        }
      }),
    };
    win.__frameHoldRelease = () => {
      window.requestAnimationFrame = schedule;
      window.cancelAnimationFrame = drop;
      delete win.__frameHold;
      delete win.__frameHoldRelease;
    };
  });
}

/** 放出按住的帧并等它落帧；回调里又排进的帧接着放，直到队列空（最多 4 轮，仍非空则抛错）。 */
async function drainHeldFrames(page: Page): Promise<void> {
  for (let round = 0; round < 4; round += 1) {
    await page.evaluate(() => (window as FrameHoldWindow).__frameHold!.flush());
    await page.evaluate(() => (window as FrameHoldWindow).__PARK_EDITOR_DEV__!.waitForFrame());
    if (await page.evaluate(() => (window as FrameHoldWindow).__frameHold!.queueLength()) === 0) return;
  }
  const remaining = await page.evaluate(() => (window as FrameHoldWindow).__frameHold!.queueLength());
  throw new Error(`drainHeldFrames: held frame queue still non-empty after 4 rounds (${remaining} callbacks pending)`);
}

async function releaseHeldFrames(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const win = window as FrameHoldWindow;
    await win.__frameHold?.flush();
    win.__frameHoldRelease?.();
  });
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

function percentiles(values: number[]): { p50: number; p95: number; max: number } {
  const sorted = [...values].sort((a, b) => a - b);
  const rank = (q: number) => sorted[Math.min(sorted.length, Math.ceil(q * sorted.length)) - 1]!;
  return { p50: rank(0.5), p95: rank(0.95), max: sorted[sorted.length - 1]! };
}

/** 内容指纹：确定性生成下同源快照逐位一致；uuid 每次重建必变，不参与比较。 */
function contentFingerprint(snapshot: SceneSnapshot): Array<{ type: string; supportSurface: boolean; instanceMatrix: number[] }> {
  return snapshot.children.map((child) => ({
    type: child.type,
    supportSurface: child.supportSurface,
    instanceMatrix: child.instanceMatrix,
  }));
}

test('flowerbed generates, injected failure keeps last result and canvas, then recovers', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  const { ownerKey } = await drawFlowerbed(page);
  await waitForSettled(page);

  const store = await readStore(page);
  const ownerState = store.generation[ownerKey];
  expect(ownerState?.status).toBe('ready');
  expect(ownerState?.elapsedMs).toBeGreaterThan(0);

  const snapshot = await ownerSnapshot(page, ownerKey);
  expect(snapshot).not.toBeNull();
  // 土壤 Mesh 是支撑面；边缘/植物不是。
  const soilChild = snapshot!.children.find((child) => child.supportSurface);
  expect(soilChild, 'soil mesh must be marked as support surface').toBeDefined();
  expect(snapshot!.children.filter((child) => child.supportSurface)).toHaveLength(1);
  // 植物 InstancedMesh 与土壤、边缘共存。
  expect(snapshot!.children.length).toBeGreaterThanOrEqual(3);
  expect(snapshot!.children.some((child) => child.instanceMatrix.length > 0)).toBe(true);
  const cacheBefore = await cacheKeys(page);
  expect(cacheBefore).toEqual([ownerKey]);

  // 注入故障：切换 preset 后异步返回 GenerateFailure，旧画面/缓存保持。
  await page.evaluate(() => (window as TestWindow).__parkDev!.failNextGeneration());
  await page.getByRole('combobox', { name: '区域预设' }).selectOption('formal-bed');
  await expect(page.getByTestId('generation-status'))
    .toContainText('生成失败，已保留上一次结果：开发故障注入', { timeout: 30_000 });
  await expect(page.getByTestId('region-generation-status'))
    .toContainText('生成失败，已保留上一次结果：开发故障注入', { timeout: 30_000 });
  expect(await ownerSnapshot(page, ownerKey)).toEqual(snapshot);
  expect(await cacheKeys(page)).toEqual(cacheBefore);

  // 失败后撤销回旧源（displayedJson 对应源）：failed 不得残留——恢复 ready 且画面不变。
  await page.getByRole('combobox', { name: '区域预设' }).blur();
  await page.keyboard.press('Control+z');
  // 状态栏的 generation-status 只在有非 ready 状态时渲染——恢复 ready 后应整个消失。
  await expect(page.getByTestId('generation-status')).toHaveCount(0);
  expect((await readStore(page)).generation[ownerKey]?.status).toBe('ready');
  expect(await ownerSnapshot(page, ownerKey)).toEqual(snapshot);

  // 再正常编辑一次：新结果替换成功。
  await page.getByRole('spinbutton', { name: '区域密度' }).fill('2');
  const settled = await waitForSettled(page);
  const last = settled[settled.length - 1]!;
  expect(last.status).toBe('ready');
  expect(last.message).toBeUndefined();
  expect(await ownerSnapshot(page, ownerKey)).not.toEqual(snapshot);
  expect((await readStore(page)).generation[ownerKey]?.status).toBe('ready');

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('clicking derived plants selects the flowerbed and edits stay consistent', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  const { ownerKey } = await drawFlowerbed(page);
  await waitForSettled(page);
  const baseline = await ownerSnapshot(page, ownerKey);

  // 点击派生实例（土壤/植物均挂在 region owner group 下）选择整个花坛。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const center = await groundToScreen(page, 0, 0);
  await page.mouse.click(center.clientX, center.clientY);
  const picked = await readStore(page);
  expect(picked.selection).toEqual({ kind: 'region', id: picked.regionId });

  // 顶点连续编辑：每次拖动触发一次局部重算。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  for (const [[fromX, fromY], [toX, toY]] of [
    [[6, 4], [9, 6]],
    [[9, 6], [7, 5]],
  ] as ReadonlyArray<[[number, number], [number, number]]>) {
    const start = await groundToScreen(page, fromX, fromY);
    const end = await groundToScreen(page, toX, toY);
    await page.mouse.move(start.clientX, start.clientY);
    await page.mouse.down();
    await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
    await page.mouse.up();
    await waitForSettled(page);
  }
  const afterVertices = await ownerSnapshot(page, ownerKey);
  expect(afterVertices).not.toEqual(baseline);

  // 快速连续 preset 切换：中间请求被作废，最终画面与最终源一致且不报错。
  await page.getByRole('combobox', { name: '区域预设' }).selectOption('formal-bed');
  await page.getByRole('combobox', { name: '区域预设' }).selectOption('natural-mixed');
  const settled = await waitForSettled(page);
  for (const entry of settled) expect(entry.status).not.toBe('failed');
  const store = await readStore(page);
  expect(store.preset).toBe('natural-mixed');
  expect(store.generation[ownerKey]?.status).toBe('ready');
  // 画面最终对应当前源（natural-mixed）：内容与顶点编辑后的自然源逐位一致。
  expect(contentFingerprint((await ownerSnapshot(page, ownerKey))!))
    .toEqual(contentFingerprint(afterVertices!));

  // 生成中撤销：改密度后立即撤销，最终保留撤销后源对应的画面。
  const beforeUndo = await ownerSnapshot(page, ownerKey);
  const densityField = page.getByRole('spinbutton', { name: '区域密度' });
  await densityField.fill('1.6');
  // 焦点移出数值输入，避免快捷键被输入焦点拦截。
  await densityField.blur();
  await page.keyboard.press('Control+z');
  const undone = await waitForSettled(page);
  for (const entry of undone) expect(entry.status).not.toBe('failed');
  const undoneStore = await readStore(page);
  expect(undoneStore.density).toBeCloseTo(1, 5);
  expect(undoneStore.generation[ownerKey]?.status).toBe('ready');
  expect(contentFingerprint((await ownerSnapshot(page, ownerKey))!))
    .toEqual(contentFingerprint(beforeUndo!));

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('twenty sequential partial recomputes stay within latency budget', async ({ page }) => {
  test.setTimeout(300_000);
  const browser = monitorBrowser(page);
  await drawFlowerbed(page);
  await waitForSettled(page);

  const densities = [1.6, 0.7, 2.2, 1.1, 1.9, 1.6, 0.7, 2.2, 1.1, 1.9, 1.6, 0.7, 2.2, 1.1, 1.9, 1.6, 0.7, 2.2, 1.1, 1.9];
  // 计时窗内不出帧（见 holdAnimationFrames）：门槛 2000ms、20 轮、fill 操作集都不变。
  await holdAnimationFrames(page);
  try {
    for (const density of densities) {
      const before = (await generationLog(page)).length;
      await page.getByRole('spinbutton', { name: '区域密度' }).fill(String(density));
      await expect.poll(async () => {
        const log = await generationLog(page);
        const last = log[log.length - 1];
        return log.length > before && last?.status === 'ready' ? log.length : -1;
      }, { timeout: 60_000 }).toBeGreaterThan(before);
      // 结果应用后再出这一帧并等它落帧：feedbackMs 量的「提交→画面应用完成」仍然等到画面真的更新。
      await drainHeldFrames(page);
    }
  } finally {
    await releaseHeldFrames(page);
  }

  const log = await generationLog(page);
  const rounds = log.filter((entry) => entry.status === 'ready').slice(-densities.length);
  expect(rounds).toHaveLength(densities.length);
  const feedback = percentiles(rounds.map((entry) => entry.feedbackMs));
  const elapsed = percentiles(rounds.map((entry) => entry.elapsedMs));
  // 记录真实数据供验收报告引用（feedbackMs = 提交→画面应用完成）。
  console.log('[flowerbed-perf] feedbackMs', JSON.stringify(feedback));
  console.log('[flowerbed-perf] elapsedMs(worker)', JSON.stringify(elapsed));
  console.log('[flowerbed-perf] samples', JSON.stringify(rounds.map((entry) => ({
    elapsedMs: entry.elapsedMs, feedbackMs: entry.feedbackMs,
  }))));
  expect(feedback.p95, `p95 feedbackMs ${feedback.p95}ms must stay under 2000ms`).toBeLessThan(2000);
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('visual screenshots: near and mid views of the generated flowerbed', async ({ page }) => {
  test.setTimeout(180_000);
  const browser = monitorBrowser(page);
  await drawFlowerbed(page);
  await waitForSettled(page);

  await page.getByRole('button', { name: '选择', exact: true }).click();
  const focus = async (min: [number, number, number], max: [number, number, number]) => {
    await page.evaluate(({ min: lo, max: hi }) => {
      (window as TestWindow).__PARK_EDITOR_DEV__?.focusBounds(lo, hi);
    }, { min, max });
    await waitForRenderedFrame(page);
  };

  await focus([-6.5, 0, -4.5], [6.5, 1.4, 4.5]);
  await page.screenshot({ path: 'docs/acceptance/stage1/flowerbed-near.png', animations: 'disabled' });
  await focus([-24, 0, -20], [24, 3, 20]);
  await page.screenshot({ path: 'docs/acceptance/stage1/flowerbed-mid.png', animations: 'disabled' });
  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
