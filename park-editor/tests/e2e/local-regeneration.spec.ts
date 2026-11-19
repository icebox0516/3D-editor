import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import type { ParkProject } from '../../src/domain/project';

/**
 * 计划 Task 13 Step 2：可见反馈、局部重算与资源释放验收。
 * - DEV 诊断（`__parkDev`）暴露 feedbackMs / elapsedMs / renderer.info.memory / 当前任务数；
 * - 30 次顶点编辑：操作后状态/预览可见反馈 <100ms；局部重算 p95 <2000ms（报告 p50/p95/max）；
 * - 无关资产 geometry UUID 与 seed 不变；
 * - 20 轮替换后 geometry/texture 数量不持续无界增长；
 * - 过期任务不会覆盖撤销后的状态。
 * 阶段 2 的 2 万/10 万实例双档性能不在本文件范围（未验收，归阶段 2）。
 */

type GenerationLogEntry = {
  taskId: string;
  owner: { kind: string; id: string };
  sourceRevision: number;
  status: 'ready' | 'failed' | 'ignored';
  elapsedMs: number;
  feedbackMs: number;
  message?: string;
};

type RendererInfo = { geometries: number; textures: number };

type SceneSnapshotChild = {
  uuid: string;
  type: string;
  geometryUuid: string;
  instanceMatrix: number[];
  supportSurface: boolean;
};

type SceneSnapshot = { groupUuid: string; children: SceneSnapshotChild[] };

type ParkDev = {
  generationLog(): GenerationLogEntry[];
  failNextGeneration(): void;
  ownerSnapshot(ownerKey: string): SceneSnapshot | null;
  cacheKeys(): string[];
  rendererInfo(): RendererInfo;
  pendingTaskCount(): number;
};

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
};

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

const storeModulePath = '/src/state/editorStore.ts';
const acceptanceDir = fileURLToPath(new URL('../../docs/acceptance/stage1', import.meta.url));

interface StateSnapshot {
  project: ParkProject;
  generation: Record<string, { status: string; message?: string }>;
  undoCount: number;
}

async function readProjectState(page: Page): Promise<StateSnapshot> {
  return page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      project: state.project,
      generation: state.generation,
      undoCount: state.undoStack.length,
    };
  }, storeModulePath);
}

/** 等待 DEV 诊断安装完成（返回值经 JSON 序列化，方法须每次 evaluate 内联调用）。 */
async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!(window as TestWindow).__parkDev),
    { timeout: 60_000 },
  ).toBe(true);
}

async function ownerSnapshot(page: Page, ownerKey: string): Promise<SceneSnapshot | null> {
  return page.evaluate((key) => (window as TestWindow).__parkDev!.ownerSnapshot(key), ownerKey);
}

async function rendererInfo(page: Page): Promise<RendererInfo> {
  return page.evaluate(() => (window as TestWindow).__parkDev!.rendererInfo());
}

async function pendingTaskCount(page: Page): Promise<number> {
  return page.evaluate(() => (window as TestWindow).__parkDev!.pendingTaskCount());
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

async function generationLog(page: Page): Promise<GenerationLogEntry[]> {
  return page.evaluate(() => (window as TestWindow).__parkDev!.generationLog());
}

/** 等待生成链稳定：单次 evaluate 原子读「无 pending + 日志长度」，连续两轮采样长度不变（Task 13 消除两读竞态）。 */
async function waitForSettled(page: Page, timeout = 60_000): Promise<GenerationLogEntry[]> {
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

async function drawRegionByClicks(page: Page, points: ReadonlyArray<[number, number]>) {
  for (const point of points.slice(0, -1)) {
    const screen = await groundToScreen(page, point[0], point[1]);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = points[points.length - 1]!;
  const screen = await groundToScreen(page, last[0], last[1]);
  await page.mouse.dblclick(screen.clientX, screen.clientY);
}

/** 建立测量场景：一个花坛（region owner）+ 一棵无关香樟（asset owner）。 */
async function buildMeasuredScene(page: Page): Promise<void> {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready');
  await parkDevReady(page);
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  await drawRegionByClicks(page, [[-6, -4], [6, -4], [6, 4], [-6, 4]]);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
  await page.getByRole('button', { name: '资产库', exact: true }).click();
  await page.getByTestId('asset-drawer').getByRole('button', { name: '香樟', exact: true }).click();
  const spot = await groundToScreen(page, -12, -8);
  await page.mouse.click(spot.clientX, spot.clientY);
  await waitForSettled(page);
}

/**
 * 在页面内安装一次反馈测量：下一次 pointer/mouse up 之后的第一次项目修订
 * 到下一帧渲染完成（rAF 回调）的耗时，即「操作后状态/预览可见反馈」。
 */
async function armFeedbackProbe(page: Page): Promise<void> {
  await page.evaluate((modulePath) => {
    const w = window as unknown as { __parkFeedbackProbe?: Promise<number> };
    w.__parkFeedbackProbe = new Promise((resolve) => {
      let upAt = 0;
      const mark = () => { upAt = performance.now(); };
      window.addEventListener('pointerup', mark, { capture: true, once: true });
      window.addEventListener('mouseup', mark, { capture: true, once: true });
      void import(/* @vite-ignore */ modulePath).then(({ useEditorStore }) => {
        const unsubscribe = useEditorStore.subscribe((state: { revision: number }, previous: { revision: number }) => {
          if (upAt > 0 && state.revision !== previous.revision) {
            requestAnimationFrame(() => {
              unsubscribe();
              resolve(performance.now() - upAt);
            });
          }
        });
      });
    });
  }, storeModulePath);
}

async function readFeedbackProbe(page: Page): Promise<number> {
  return page.evaluate(() => (window as unknown as { __parkFeedbackProbe?: Promise<number> }).__parkFeedbackProbe!);
}

function percentile(sorted: ReadonlyArray<number>, q: number): number {
  if (!sorted.length) return Number.NaN;
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil((q / 100) * sorted.length) - 1));
  return sorted[index]!;
}

function stats(values: ReadonlyArray<number>) {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    count: sorted.length,
    p50: percentile(sorted, 50),
    p95: percentile(sorted, 95),
    max: sorted[sorted.length - 1]!,
  };
}

test('30 次顶点编辑：反馈 <100ms、局部重算 p95 <2000ms、无关资产不变', async ({ page }) => {
  // Task 13：30 轮拖拽+settle 在高负载下实测可超 420s；预算校准。性能断言是页面内
  // 实测 feedbackMs/elapsedMs（<100ms/<2000ms），与墙钟预算无关。
  test.setTimeout(600_000);
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await buildMeasuredScene(page);
  await parkDevReady(page);

  const before = await readProjectState(page);
  expect(before.project.regions).toHaveLength(1);
  expect(before.project.assets).toHaveLength(1);
  const regionId = before.project.regions[0]!.id;
  const assetId = before.project.assets[0]!.id;
  const assetSeedBefore = before.project.assets[0]!.seed;
  const assetSnapshotBefore = await ownerSnapshot(page, `asset:${assetId}`);
  expect(assetSnapshotBefore, 'asset owner must be rendered before editing').not.toBeNull();

  // 顶点手柄只在选中区域时显示：先切「选择」工具并点花坛中心选中它。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const center = await groundToScreen(page, 0, 0);
  await page.mouse.click(center.clientX, center.clientY);
  await expect.poll(async () => (await readProjectState(page)).project.regions[0]?.outline.length)
    .toBe(4);

  // 30 次顶点编辑：花坛顶点 (6,4) 与 (9,6) 之间交替拖拽。
  const feedbackSamples: number[] = [];
  for (let index = 0; index < 30; index += 1) {
    const from: [number, number] = index % 2 === 0 ? [6, 4] : [9, 6];
    const to: [number, number] = index % 2 === 0 ? [9, 6] : [6, 4];
    await armFeedbackProbe(page);
    const probe = readFeedbackProbe(page);
    const start = await groundToScreen(page, from[0], from[1]);
    const end = await groundToScreen(page, to[0], to[1]);
    await page.mouse.move(start.clientX, start.clientY);
    await page.mouse.down();
    await page.mouse.move(end.clientX, end.clientY, { steps: 6 });
    await page.mouse.up();
    feedbackSamples.push(await probe);
    await waitForSettled(page);
  }

  const after = await readProjectState(page);
  expect(after.project.regions[0]!.id).toBe(regionId);

  // 无关资产：geometry UUID 与实例矩阵逐位不变、seed 不变、缓存键不变。
  const assetSnapshotAfter = await ownerSnapshot(page, `asset:${assetId}`);
  expect(assetSnapshotAfter!.groupUuid).toBe(assetSnapshotBefore!.groupUuid);
  expect(assetSnapshotAfter!.children.length).toBe(assetSnapshotBefore!.children.length);
  for (const [index, childBefore] of assetSnapshotBefore!.children.entries()) {
    const childAfter = assetSnapshotAfter!.children[index]!;
    expect(childAfter.geometryUuid, `asset child ${index} geometry UUID must not change`).toBe(childBefore.geometryUuid);
    expect(childAfter.instanceMatrix, `asset child ${index} instance matrix must not change`)
      .toEqual(childBefore.instanceMatrix);
  }
  expect(after.project.assets[0]!.seed).toBe(assetSeedBefore);
  expect(await cacheKeys(page)).toContain(`asset:${assetId}`);

  // 30 次编辑全部由 region owner 局部重算承接；道路与资产 owner 无新任务。
  const log = await generationLog(page);
  const regionEntries = log.filter((entry) => entry.owner.kind === 'region' && entry.status === 'ready');
  expect(regionEntries.length).toBeGreaterThanOrEqual(30);
  const logBeforeEdit = log.slice(0, log.length - regionEntries.length);
  expect(logBeforeEdit.filter((entry) => entry.owner.kind === 'path-network').length)
    .toBe(log.filter((entry) => entry.owner.kind === 'path-network').length);

  const regionElapsed = stats(regionEntries.map((entry) => entry.elapsedMs));
  const regionFeedback = stats(regionEntries.map((entry) => entry.feedbackMs));
  const feedback = stats(feedbackSamples);

  // 计划目标：操作后状态/预览可见反馈 <100ms；局部重算 p95 <2000ms。
  expect(feedback.max, `操作后可见反馈 max 必须小于 100ms（实测 p50/p95/max = ${feedback.p50}/${feedback.p95}/${feedback.max}）`)
    .toBeLessThan(100);
  expect(regionElapsed.p95, `局部重算 p95 必须小于 2000ms（实测 p50/p95/max = ${regionElapsed.p50}/${regionElapsed.p95}/${regionElapsed.max}）`)
    .toBeLessThan(2000);

  await mkdir(acceptanceDir, { recursive: true });
  await writeFile(path.join(acceptanceDir, 'local-regeneration.json'), `${JSON.stringify({
    scenario: '30 次花坛顶点拖拽编辑（(6,4)↔(9,6) 交替）',
    visibleFeedbackMs: feedback,
    regionRegeneration: {
      elapsedMs: regionElapsed,
      endToEndFeedbackMs: regionFeedback,
      samples: regionEntries.length,
    },
    untouchedAsset: {
      assetId,
      seed: assetSeedBefore,
      geometryUuidsStable: true,
      instanceMatricesStable: true,
    },
  }, null, 2)}\n`);

  expect(consoleErrors, `控制台错误：${consoleErrors.join(' | ')}`).toHaveLength(0);
});

test('20 轮替换后 geometry/texture 数量不持续无界增长', async ({ page }) => {
  // Task 13：同上，高负载下预算校准。
  test.setTimeout(600_000);
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await buildMeasuredScene(page);

  // 选中花坛（点击中心）以便用属性面板调密度。
  await page.getByRole('button', { name: '选择', exact: true }).click();
  const center = await groundToScreen(page, 0, 0);
  await page.mouse.click(center.clientX, center.clientY);
  const densityField = page.getByRole('spinbutton', { name: '区域密度' });
  await expect(densityField).toBeVisible();

  const memorySamples: RendererInfo[] = [];
  const pendingSamples: number[] = [];
  memorySamples.push(await rendererInfo(page));
  for (let round = 0; round < 20; round += 1) {
    await densityField.fill(round % 2 === 0 ? '2' : '1');
    await waitForSettled(page);
    memorySamples.push(await rendererInfo(page));
    pendingSamples.push(await pendingTaskCount(page));
  }

  // settle 后当前任务数必须为 0（无泄漏在途任务）。
  expect(pendingSamples.every((count) => count === 0), `每轮 settle 后 pendingTaskCount 必须为 0：${pendingSamples.join(',')}`).toBe(true);

  const geometries = memorySamples.map((sample) => sample.geometries);
  const textures = memorySamples.map((sample) => sample.textures);
  const firstFive = (values: number[]) => values.slice(0, 5).reduce((a, b) => a + b, 0) / 5;
  const lastFive = (values: number[]) => values.slice(-5).reduce((a, b) => a + b, 0) / 5;
  // 不持续无界增长：末 5 轮均值不超过首 5 轮均值 +1（一轮替换的瞬时余量），整体极差有界。
  expect(lastFive(geometries), `geometry 数量不得持续增长：首5均值 ${firstFive(geometries)} 末5均值 ${lastFive(geometries)} 全序 ${geometries.join(',')}`)
    .toBeLessThanOrEqual(firstFive(geometries) + 1);
  expect(lastFive(textures), `texture 数量不得持续增长：首5均值 ${firstFive(textures)} 末5均值 ${lastFive(textures)} 全序 ${textures.join(',')}`)
    .toBeLessThanOrEqual(firstFive(textures) + 1);
  expect(Math.max(...geometries) - Math.min(...geometries)).toBeLessThanOrEqual(4);
  expect(Math.max(...textures) - Math.min(...textures)).toBeLessThanOrEqual(4);

  await mkdir(acceptanceDir, { recursive: true });
  await writeFile(path.join(acceptanceDir, 'resource-release.json'), `${JSON.stringify({
    scenario: '20 轮密度替换（1↔2 交替，每轮 settle 后采样）',
    geometries,
    textures,
    pendingTaskCountAfterEachRound: pendingSamples,
  }, null, 2)}\n`);

  expect(consoleErrors, `控制台错误：${consoleErrors.join(' | ')}`).toHaveLength(0);
});

test('生成在途时撤销：过期任务不会覆盖撤销后的状态', async ({ page }) => {
  test.setTimeout(180_000);
  const consoleErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(error.message));

  await buildMeasuredScene(page);

  await page.getByRole('button', { name: '选择', exact: true }).click();
  const center = await groundToScreen(page, 0, 0);
  await page.mouse.click(center.clientX, center.clientY);
  const densityField = page.getByRole('spinbutton', { name: '区域密度' });
  await expect(densityField).toBeVisible();
  const initialDensity = (await readProjectState(page)).project.regions[0]!.params.density;

  // 改密度触发重算，趁任务在途立即撤销（先离开输入框，Ctrl+Z 才作用于项目命令）。
  await densityField.fill('2');
  await page.locator('h1').click();
  await page.keyboard.press('Control+z');
  await waitForSettled(page);

  const state = await readProjectState(page);
  expect(state.project.regions[0]!.params.density, '撤销必须把密度回到初始值').toBe(initialDensity);

  // settle 后再等待两个静默周期，断言没有迟到的旧结果再改写状态。
  await page.waitForTimeout(800);
  const stable = await readProjectState(page);
  expect(stable.project.regions[0]!.params.density, '过期任务不得覆盖撤销后的状态').toBe(initialDensity);
  expect(Object.values(stable.generation).every((entry) => entry.status === 'ready')).toBe(true);

  // 日志里存在被作废/忽略的过期任务（或源回退后重算回旧值），画面与设计源一致。
  const log = await generationLog(page);
  const regionEntries = log.filter((entry) => entry.owner.kind === 'region');
  expect(regionEntries.length).toBeGreaterThanOrEqual(2);
  const finalEntry = regionEntries[regionEntries.length - 1]!;
  expect(['ready', 'ignored']).toContain(finalEntry.status);

  expect(consoleErrors, `控制台错误：${consoleErrors.join(' | ')}`).toHaveLength(0);
});
