import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { unzipSync } from 'fflate';

/**
 * Task 12 定向 e2e：派生资产整体脱离。
 * - 脱离后独立资产逐株可选可变换；原区域改密度→表面重算而脱离资产不动；
 * - 撤销恢复派生关系（整体重算）、重做复用原独立资产 ID；
 * - 脱离资产随保存/重开保留（N014：重开不恢复撤销历史）、进入查看器快照；
 * - 导出健康检查不受脱离影响；脱离前后差分截图归档。
 */

type GenerationLogEntry = {
  taskId: string;
  owner: { kind: string; id: string };
  sourceRevision: number;
  status: 'ready' | 'failed' | 'ignored';
  elapsedMs: number;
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
  generationLog(): GenerationLogEntry[];
  ownerSnapshot(ownerKey: string): SceneSnapshot | null;
  cacheKeys(): string[];
};

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  setMaterialTime(seconds: number | null): void;
  requestFrame(): void;
  waitForFrame(): Promise<number>;
};

type TestWindow = Window & { __PARK_EDITOR_DEV__?: DevBridge; __parkDev?: ParkDev };

type StoreSnapshot = {
  project: {
    id: string;
    name: string;
    regions: Array<{
      id: string; name: string; assetsDetached?: boolean;
      params: { density: number };
    }>;
    paths: unknown[];
    assets: Array<{
      id: string; name: string; layerId: string; assetId: string;
      position: [number, number, number];
    }>;
  };
  undoCount: number;
  generation: Record<string, { status: string; message?: string }>;
};

const storeModulePath = '/src/state/editorStore.ts';

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      project: state.project,
      undoCount: state.undoStack.length,
      generation: state.generation,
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

async function waitForSettled(page: Page, timeout = 120_000): Promise<void> {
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

/** 画一个 6×4 花坛并等待首轮生成完成（小面积控制脱离资产规模，断言与语义不变）。 */
async function drawFlowerbed(page: Page): Promise<string> {
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  await page.getByRole('button', { name: '绘制区域', exact: true }).click();
  for (const point of [[-3, -2], [3, -2], [3, 2]] as const) {
    const screen = await groundToScreen(page, point[0], point[1]);
    await page.mouse.click(screen.clientX, screen.clientY);
  }
  const last = await groundToScreen(page, -3, 2);
  await page.mouse.dblclick(last.clientX, last.clientY);
  await page.getByRole('combobox', { name: '区域类别' }).selectOption('flowerbed');
  await waitForSettled(page);
  const store = await readStore(page);
  expect(store.project.regions[0]!.id).toBeTruthy();
  return store.project.regions[0]!.id;
}

const acceptanceDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'docs', 'acceptance', 'stage2');

/** 页内像素差分（无新依赖）：两帧 PNG → 逐像素比较，返回变化数与差分图 dataURL。 */
async function pixelDiff(page: Page, before: Buffer, after: Buffer): Promise<{
  changed: number; total: number; diffDataUrl: string;
}> {
  return page.evaluate(async ([beforeUrl, afterUrl]) => {
    const decode = async (dataUrl: string) => {
      const bitmap = await createImageBitmap(await (await fetch(dataUrl)).blob());
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      const context = canvas.getContext('2d')!;
      context.drawImage(bitmap, 0, 0);
      return { data: context.getImageData(0, 0, bitmap.width, bitmap.height), width: bitmap.width, height: bitmap.height };
    };
    const left = await decode(beforeUrl);
    const right = await decode(afterUrl);
    if (left.width !== right.width || left.height !== right.height) {
      throw new Error(`截图尺寸不一致：${left.width}×${left.height} vs ${right.width}×${right.height}`);
    }
    const diffCanvas = new OffscreenCanvas(left.width, left.height);
    const diffContext = diffCanvas.getContext('2d')!;
    const diffImage = diffContext.createImageData(left.width, left.height);
    let changed = 0;
    for (let index = 0; index < left.data.data.length; index += 4) {
      const same = left.data.data[index] === right.data.data[index]
        && left.data.data[index + 1] === right.data.data[index + 1]
        && left.data.data[index + 2] === right.data.data[index + 2];
      if (same) {
        diffImage.data[index] = 0; diffImage.data[index + 1] = 0;
        diffImage.data[index + 2] = 0; diffImage.data[index + 3] = 255;
        continue;
      }
      changed += 1;
      diffImage.data[index] = 255; diffImage.data[index + 1] = 255;
      diffImage.data[index + 2] = 255; diffImage.data[index + 3] = 255;
    }
    diffContext.putImageData(diffImage, 0, 0);
    const blob = await diffCanvas.convertToBlob({ type: 'image/png' });
    const reader = new FileReader();
    const diffDataUrl = await new Promise<string>((resolve) => {
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(blob);
    });
    return { changed, total: left.data.data.length / 4, diffDataUrl };
  }, [`data:image/png;base64,${before.toString('base64')}`, `data:image/png;base64,${after.toString('base64')}`]);
}

/** 稳定取证帧：冻结材质时间后等一帧再截图。 */
async function evidenceFrame(page: Page, file: string): Promise<Buffer> {
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.setMaterialTime(0));
  await page.evaluate(() => (window as TestWindow).__PARK_EDITOR_DEV__!.waitForFrame());
  const shot = await page.locator('canvas').screenshot();
  writeFileSync(path.join(acceptanceDir, file), shot);
  return shot;
}

function ownerKeyOf(owner: { kind: string; id: string }): string {
  return `${owner.kind}:${owner.id}`;
}

test('detach converts derived plants to per-plant editable assets; undo restores derivation, redo reuses ids', async ({ page }) => {
  test.setTimeout(300_000);
  const browser = monitorBrowser(page);
  mkdirSync(acceptanceDir, { recursive: true });
  const confirmMessages: string[] = [];
  page.on('dialog', async (dialog) => {
    confirmMessages.push(dialog.message());
    await dialog.accept();
  });

  const regionId = await drawFlowerbed(page);
  const regionKey = `region:${regionId}`;
  const regionName = (await readStore(page)).project.regions[0]!.name;

  // 脱离前：派生植物在区域 owner 画面内（散布实例表），无独立资产。
  const derived = await ownerSnapshot(page, regionKey);
  expect(derived!.children.some((child) => child.instanceMatrix.length > 16)).toBe(true);
  expect((await cacheKeys(page))).toEqual([regionKey]);
  const beforeShot = await evidenceFrame(page, 'task-12-detach-before.png');

  // 脱离（确认提示→接受）：单命令置标记＋稳定序追加独立资产。
  const undoBeforeDetach = (await readStore(page)).undoCount;
  const detachButton = page.getByTestId('detach-asset-layer');
  await expect(detachButton).toBeEnabled();
  await detachButton.click();
  expect(confirmMessages).toHaveLength(1);
  expect(confirmMessages[0]).toContain('株派生植物转为独立资产');
  await expect.poll(async () => (await readStore(page)).project.regions[0]!.assetsDetached, { timeout: 30_000 })
    .toBe(true);

  const detachedStore = await readStore(page);
  const assets = detachedStore.project.assets;
  expect(assets.length).toBeGreaterThan(0);
  expect(detachedStore.undoCount).toBe(undoBeforeDetach + 1);
  // 图层与独立资产一致、名称带来源。
  expect(new Set(assets.map((asset) => asset.layerId))).toEqual(new Set(['layer-assets']));
  expect(assets.every((asset) => asset.name.includes(regionName))).toBe(true);

  await waitForSettled(page);
  // 区域只重算表面构造（画面无散布实例）；脱离资产逐个以 asset owner 生成。
  const surfaceOnly = await ownerSnapshot(page, regionKey);
  expect(surfaceOnly!.children.every((child) => child.instanceMatrix.length === 0)).toBe(true);
  const keys = await cacheKeys(page);
  expect(keys).toEqual([...assets.map((asset) => `asset:${asset.id}`).sort(), regionKey].sort());
  const regionReady = (await generationLog(page)).filter(
    (entry) => ownerKeyOf(entry.owner) === regionKey && entry.status === 'ready',
  );
  expect(regionReady.length).toBeGreaterThanOrEqual(2); // 首轮＋脱离后表面重算

  // 脱离前后差分截图：画面整体保持（变化像素占比小），差分图归档。
  const afterShot = await evidenceFrame(page, 'task-12-detach-after.png');
  const diff = await pixelDiff(page, beforeShot, afterShot);
  writeFileSync(
    path.join(acceptanceDir, 'task-12-detach-diff.png'),
    Buffer.from(diff.diffDataUrl.slice('data:image/png;base64,'.length), 'base64'),
  );
  writeFileSync(
    path.join(acceptanceDir, 'task-12-diff-stats.json'),
    JSON.stringify({ changed: diff.changed, total: diff.total, ratio: diff.changed / diff.total }, null, 2),
  );
  expect(diff.changed).toBeLessThan(diff.total * 0.3);

  // 逐株可选可变换：场景树点第一株→资产属性面→改位置 X→store 与实例矩阵同步。
  const firstAsset = assets[0]!;
  await page.getByTestId(`tree-node-${firstAsset.id}`).click();
  await expect(page.getByTestId('asset-fields')).toBeVisible();
  await page.getByRole('spinbutton', { name: '资产位置 X' }).fill(String(firstAsset.position[0] + 1.5));
  await expect.poll(async () => (await readStore(page)).project.assets[0]!.position[0], { timeout: 30_000 })
    .toBeCloseTo(firstAsset.position[0] + 1.5, 3);

  // 原区域改密度→表面重算而脱离资产不动（位置/数量不变）。
  const positionsBefore = (await readStore(page)).project.assets.map((asset) => asset.position);
  await page.getByTestId(`tree-node-${regionId}`).click();
  await expect(page.getByTestId('region-fields')).toBeVisible();
  await page.getByRole('spinbutton', { name: '区域密度' }).fill('2');
  // 输入焦点在 number 控件内时 Ctrl+Z 会让位给原生文本撤销——先 blur。
  await page.getByRole('spinbutton', { name: '区域密度' }).blur();
  await waitForSettled(page);
  const afterDensity = await readStore(page);
  expect(afterDensity.project.regions[0]!.params.density).toBe(2);
  expect(afterDensity.project.assets.map((asset) => asset.position)).toEqual(positionsBefore);
  expect((await ownerSnapshot(page, regionKey))!.children
    .every((child) => child.instanceMatrix.length === 0)).toBe(true);

  // 撤销链：Ctrl+Z×3（先密度、再资产移动、最后脱离）→派生关系恢复（区域整体重算出散布植物）。
  const detachedIds = afterDensity.project.assets.map((asset) => asset.id);
  await page.keyboard.press('Control+z');
  await expect.poll(async () => (await readStore(page)).project.regions[0]!.params.density, { timeout: 30_000 })
    .toBe(1);
  await page.keyboard.press('Control+z');
  await page.keyboard.press('Control+z');
  await expect.poll(async () => (await readStore(page)).project.assets.length, { timeout: 30_000 }).toBe(0);
  await expect.poll(async () => (await readStore(page)).undoCount, { timeout: 30_000 }).toBe(undoBeforeDetach);
  await waitForSettled(page);
  const restored = await ownerSnapshot(page, regionKey);
  expect(restored!.children.some((child) => child.instanceMatrix.length > 16)).toBe(true);
  expect(await cacheKeys(page)).toEqual([regionKey]);

  // 重做链：脱离重新生效且复用原独立资产 ID（不重新分配）。
  await page.keyboard.press('Control+Shift+z');
  await page.keyboard.press('Control+Shift+z');
  await page.keyboard.press('Control+Shift+z');
  await expect.poll(async () => (await readStore(page)).project.assets.length, { timeout: 30_000 })
    .toBe(detachedIds.length);
  const redone = await readStore(page);
  expect(redone.project.assets.map((asset) => asset.id)).toEqual(detachedIds);
  expect(redone.project.regions[0]!.assetsDetached).toBe(true);
  await waitForSettled(page);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('detached assets persist through save/reopen and enter the viewer snapshot; export health check unaffected', async ({ page }) => {
  test.setTimeout(300_000);
  const browser = monitorBrowser(page);
  page.on('dialog', async (dialog) => dialog.accept());

  const regionId = await drawFlowerbed(page);
  await page.getByTestId('detach-asset-layer').click();
  await expect.poll(async () => (await readStore(page)).project.regions[0]!.assetsDetached, { timeout: 30_000 })
    .toBe(true);
  await waitForSettled(page);
  const detached = await readStore(page);
  const detachedIds = detached.project.assets.map((asset) => asset.id);
  expect(detachedIds.length).toBeGreaterThan(0);

  // 导出健康检查不受脱离影响：脱离后全部 owner ready → 导出按钮可点。
  await page.getByRole('button', { name: '文件', exact: true }).click();
  const exportButton = page.getByTestId('export-viewer');
  await expect(exportButton).toHaveAttribute('aria-disabled', 'false');
  await page.keyboard.press('Escape');

  // 保存→重开：独立资产与脱离标记持久；撤销历史不恢复（Ctrl+Z 无效果）。
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '保存项目', exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('未命名园区.park.json');
  const savedPath = (await download.path())!;
  const saved = JSON.parse((await (await import('node:fs/promises')).readFile(savedPath, 'utf8')) as string) as {
    regions: Array<{ assetsDetached?: boolean }>;
    assets: Array<{ id: string }>;
  };
  expect(saved.regions[0]!.assetsDetached).toBe(true);
  expect(saved.assets.map((asset) => asset.id)).toEqual(detachedIds);

  await page.reload();
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  const recoveryDialog = page.getByTestId('recovery-dialog');
  try {
    await recoveryDialog.waitFor({ state: 'visible', timeout: 3_000 });
    await page.getByTestId('recovery-ignore').click();
  } catch {
    // 无恢复提示则继续。
  }
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await page.getByRole('button', { name: '打开项目' }).click();
  await (await chooser).setFiles(savedPath);
  await expect(page.getByTestId('file-status')).toContainText('已打开项目 未命名园区');
  await waitForSettled(page);

  const reopened = await readStore(page);
  expect(reopened.project.regions[0]!.assetsDetached).toBe(true);
  expect(reopened.project.assets.map((asset) => asset.id)).toEqual(detachedIds);
  expect(reopened.undoCount).toBe(0);
  // 重开不恢复撤销历史：无命令可撤销，独立资产保持。
  await page.keyboard.press('Control+z');
  expect((await readStore(page)).project.assets.length).toBe(detachedIds.length);
  // 重开全量重算：区域只出表面（不重复生成散布），独立资产逐个生成。
  expect(await cacheKeys(page)).toEqual([...detachedIds.map((id) => `asset:${id}`).sort(), `region:${regionId}`].sort());
  expect((await ownerSnapshot(page, `region:${regionId}`))!.children
    .every((child) => child.instanceMatrix.length === 0)).toBe(true);

  // 查看器导出：脱离资产进快照（独立 batch），区域散布分块为零。
  const zipPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '文件', exact: true }).click();
  await exportButton.click();
  const zipDownload = await zipPromise;
  expect(zipDownload.suggestedFilename()).toBe('未命名园区-viewer.zip');
  await expect(page.getByTestId('file-status')).toContainText('已导出 未命名园区-viewer.zip');
  const zipBytes = new Uint8Array((await (await import('node:fs/promises')).readFile((await zipDownload.path())!)) as Buffer);
  const entries = unzipSync(zipBytes);
  const manifestPath = Object.keys(entries).find((name) => name.endsWith('public/snapshot/manifest.json'));
  expect(manifestPath).toBeDefined();
  const manifest = JSON.parse(new TextDecoder().decode(entries[manifestPath!])) as {
    batches: Array<{ id: string }>;
    chunks: Array<{ id: string }>;
  };
  expect(manifest.chunks).toEqual([]);
  expect(manifest.batches.filter((batch) => batch.id.startsWith('asset:'))).toHaveLength(detachedIds.length);
  expect(manifest.batches.some((batch) => batch.id.startsWith(`region:${regionId}/`))).toBe(true);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
