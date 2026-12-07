import { expect, test, type Page } from '@playwright/test';
import { ASSET_CATALOG } from '../../src/assets/catalog';

/**
 * 写字楼 4 资产定向 e2e（T041，2026-12-04「本次任务测试只涉及这几个楼」）：只走这 4 栋楼的链路。
 * ① 资产库「建筑」组的四张卡片与卡上预设选项 = 目录声明；
 * ② 缩略图管线（独立渲染器、材质内 ACES——幕墙 shader 的 TONE_MAPPING 分支）渲染成功且非纯色；
 * ③ 编辑器放置链：点卡片进放置工具 → 单击落点 → Worker 构建就绪 → InstancedMesh（USE_INSTANCING
 *    分支的幕墙 shader）上屏，画面里出现楼体；
 * ④ 卡位切换：玻璃塔 dusk 卡近景里暖色点亮格的占比显著高于 default 卡（卡位确实换到画面上）。
 * LOD 三档几何与材质矩阵由 tests/unit/buildingAssets.test.ts 锁定，这里不重复。
 */

type ThumbsDev = {
  diagnostics(): { rendered: string[]; renderCalls: number; queued: number; inFlight: number };
};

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
  children: Array<{
    type: string;
    bounds: [number, number, number, number, number, number] | null;
    instanceMatrix: number[];
  }>;
};

type ParkDev = {
  generationLog(): GenerationLogEntry[];
  ownerSnapshot(ownerKey: string): SceneSnapshot | null;
};

type DevBridge = {
  groundToScreen(x: number, y: number): { clientX: number; clientY: number } | null;
  worldToScreen(x: number, y: number, z: number): { clientX: number; clientY: number } | null;
  focusBounds(min: [number, number, number], max: [number, number, number]): void;
  waitForFrame(): Promise<number>;
};

type LabStats = {
  width: number;
  height: number;
  opaque: number;
  mean: number[];
  std: number[];
  /** 不透明像素的亮度均值（Rec.709：0.2126R + 0.7152G + 0.0722B）。 */
  meanLum: number;
  /** 亮度 ≥ 224 的不透明像素个数（过曝白化计数——五轮 D2）。 */
  nearWhite: number;
};
type LabDiff = { pixels: number; strong: number; maxDelta: number };
type LabBox = { x: number; y: number; w: number; h: number };

/** 页内解码 / 统计器（createImageBitmap＋OffscreenCanvas，写法同 independent-asset.spec 的 frameLab，无新依赖）。 */
type OfficeLab = {
  /** 不透明像素的个数与逐通道均值 / 标准差、亮度均值与近白计数（透明像素不计）。 */
  stats(url: string): Promise<LabStats>;
  /** rect 内的帧差：pixels = 框内像素数（只比取景口——五轮 D1）。 */
  difference(urlA: string, urlB: string, noiseLevels: number, rect: LabBox): Promise<LabDiff>;
  /** 框内暖色像素占比：r > 150 且 r − b > 24（点亮格的奶油暖色；遮帘的中性灰蓝与日光闪烁的白色不计）。 */
  warmRatio(url: string, box: LabBox): Promise<number>;
};
type LabWindow = Window & { __officeLab?: OfficeLab };

const OFFICE_ASSETS = [
  { id: 'asset_office_glass_tower', label: '玻璃幕墙塔楼', point: [-95, 20] as const },
  { id: 'asset_office_ribbed_tower', label: '竖纹幕墙塔楼', point: [-45, 20] as const },
  { id: 'asset_office_band_block', label: '横带窗板楼', point: [20, 22] as const },
  { id: 'asset_office_podium_complex', label: '裙楼综合体', point: [90, 25] as const },
] as const;

/** dusk 卡第五栋（玻璃塔）：卡上选 dusk → 放置 → 与 default 卡近景对照。 */
const DUSK_SPOT = { point: [20, -40] as const, focusHeight: 50 };
/** default 卡玻璃塔的近景对照点（同一层高）。 */
const DEFAULT_SPOT = { point: OFFICE_ASSETS[0].point, focusHeight: 50 };

// 无头 SwiftShader 上确定性大气的云通道相邻帧有 ≤4 级噪声（independent-asset.spec 实测）：强差异 = 通道差 > 8。
const FRAME_NOISE_LEVELS = 8;
/** 楼体上屏的最低要求：四栋楼在默认机位下各占上千像素，强差异像素远大于噪声能凑出的量。 */
const FRAME_MIN_BUILDING_PIXELS = 1500;
const FRAME_MIN_VISIBLE_LEVELS = 16;
/** 暖色点亮格占比：default 卡 5% 点亮率的近景里应有零星暖格，dusk 卡（55%）应成片。 */
const WARM_RATIO_MIN_DUSK = 0.08;
const WARM_RATIO_DUSK_OVER_DEFAULT = 2;

const storeModulePath = '/src/state/editorStore.ts';

function monitorBrowser(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));
  return { consoleErrors, pageErrors };
}

type StoreSnapshot = {
  assets: Array<{ id: string; assetId: string; name: string; preset: string; position: number[]; scale: number }>;
  tool: string;
  placingAssetId: string | null;
  placingAssetPreset: string | null;
};

async function readStore(page: Page): Promise<StoreSnapshot> {
  return page.evaluate(async (path) => {
    const { useEditorStore } = await import(/* @vite-ignore */ path) as typeof import('../../src/state/editorStore');
    const state = useEditorStore.getState();
    return {
      assets: state.project.assets.map((asset) => ({
        id: asset.id, assetId: asset.assetId, name: asset.name, preset: asset.preset,
        position: [...asset.position] as unknown as number[], scale: asset.scale,
      })),
      tool: state.tool,
      placingAssetId: state.placingAssetId ?? null,
      placingAssetPreset: state.placingAssetPreset ?? null,
    };
  }, storeModulePath);
}

async function parkDevReady(page: Page): Promise<void> {
  await expect.poll(
    async () => page.evaluate(() => !!((window as Window & { __parkDev?: ParkDev })).__parkDev).catch(() => false),
    { timeout: 60_000 },
  ).toBe(true);
}

/** 生成链收口：无 pending 且生成日志条数连续两次读数相同；日志里不得有 failed。 */
async function waitForGenerationSettled(page: Page, timeout = 120_000): Promise<GenerationLogEntry[]> {
  const readSnapshot = () => page.evaluate(async (modulePath) => {
    const { useEditorStore } = await import(/* @vite-ignore */ modulePath) as typeof import('../../src/state/editorStore');
    const generation = useEditorStore.getState().generation;
    const pending = Object.values(generation).some((entry) => entry.status === 'pending');
    return { pending, logLength: (window as Window & { __parkDev?: ParkDev }).__parkDev!.generationLog().length };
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
  const settled = await page.evaluate(() =>
    (window as Window & { __parkDev?: ParkDev }).__parkDev!.generationLog());
  for (const entry of settled) expect(entry.status, entry.message ?? 'generation entry').not.toBe('failed');
  return settled;
}

async function installOfficeLab(page: Page): Promise<void> {
  await page.evaluate(() => {
    const win = window as LabWindow;
    if (win.__officeLab) return;
    const decode = async (url: string) => {
      const bitmap = await createImageBitmap(await (await fetch(url)).blob());
      const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
      const context = canvas.getContext('2d')!;
      context.drawImage(bitmap, 0, 0);
      return context.getImageData(0, 0, bitmap.width, bitmap.height);
    };
    const deltaAt = (a: ImageData, b: ImageData, index: number) => Math.max(
      Math.abs(a.data[index]! - b.data[index]!),
      Math.abs(a.data[index + 1]! - b.data[index + 1]!),
      Math.abs(a.data[index + 2]! - b.data[index + 2]!),
    );
    win.__officeLab = {
      stats: async (url) => {
        const image = await decode(url);
        const sums = [0, 0, 0];
        const squares = [0, 0, 0];
        let opaque = 0;
        let lumSum = 0;
        let nearWhite = 0;
        for (let index = 0; index < image.data.length; index += 4) {
          if (image.data[index + 3]! === 0) continue;
          opaque += 1;
          const r = image.data[index]!;
          const g = image.data[index + 1]!;
          const b = image.data[index + 2]!;
          for (const [channel, value] of [[0, r], [1, g], [2, b]] as const) {
            sums[channel]! += value;
            squares[channel]! += value * value;
          }
          // 亮度（Rec.709）与过曝白化计数（五轮 D2：≥ 224 记入 nearWhite）。
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          lumSum += lum;
          if (lum >= 224) nearWhite += 1;
        }
        const mean = sums.map((sum) => (opaque === 0 ? 0 : sum / opaque));
        const std = squares.map((square, channel) =>
          (opaque === 0 ? 0 : Math.sqrt(Math.max(0, square / opaque - mean[channel]! ** 2))));
        return {
          width: image.width,
          height: image.height,
          opaque,
          mean,
          std,
          meanLum: opaque === 0 ? 0 : lumSum / opaque,
          nearWhite,
        };
      },
      difference: async (urlA, urlB, noiseLevels, rect) => {
        const a = await decode(urlA);
        const b = await decode(urlB);
        if (a.width !== b.width || a.height !== b.height) {
          throw new Error(`截图尺寸不一致：${a.width}×${a.height} vs ${b.width}×${b.height}`);
        }
        // 帧差只在取景口内比（五轮 D1）：放置 / 选中后右侧上下文属性面板与底部
        // 资产库也会变化，全帧比会把 UI 变化算进「楼体上屏」。整数像素边界
        // （floor/ceil + 钳制，同 warmRatio 写法）。
        const x0 = Math.max(0, Math.floor(rect.x));
        const y0 = Math.max(0, Math.floor(rect.y));
        const x1 = Math.min(a.width, Math.ceil(rect.x + rect.w));
        const y1 = Math.min(a.height, Math.ceil(rect.y + rect.h));
        let strong = 0;
        let maxDelta = 0;
        let pixels = 0;
        for (let y = y0; y < y1; y += 1) {
          for (let x = x0; x < x1; x += 1) {
            const index = (y * a.width + x) * 4;
            const delta = deltaAt(a, b, index);
            pixels += 1;
            if (delta > noiseLevels) strong += 1;
            if (delta > maxDelta) maxDelta = delta;
          }
        }
        return { pixels, strong, maxDelta };
      },
      warmRatio: async (url, box) => {
        const image = await decode(url);
        let warm = 0;
        let counted = 0;
        // 像素下标必须取整：投影出的 clientX/Y 带浮点尾数（如 600.0000000000002），
        // 小数下标读 imageData 全是 undefined，判据会恒假（无头环境实测占比恒 0）。
        const x0 = Math.max(0, Math.floor(box.x));
        const y0 = Math.max(0, Math.floor(box.y));
        const x1 = Math.min(image.width, Math.ceil(box.x + box.w));
        const y1 = Math.min(image.height, Math.ceil(box.y + box.h));
        for (let y = y0; y < y1; y += 1) {
          for (let x = x0; x < x1; x += 1) {
            const index = (y * image.width + x) * 4;
            const r = image.data[index]!;
            const g = image.data[index + 1]!;
            const b = image.data[index + 2]!;
            counted += 1;
            if (r > 150 && r - b > 24 && r >= g) warm += 1;
          }
        }
        return counted === 0 ? 0 : warm / counted;
      },
    };
  });
}

const pngDataUrl = (png: Buffer): string => `data:image/png;base64,${png.toString('base64')}`;

/** 等在途帧落帧后截一张图（测试模式挂起连续渲染，截图前须经页内采样等到帧）。 */
async function captureFrame(page: Page): Promise<Buffer> {
  await page.evaluate(() => (window as Window & { __PARK_EDITOR_DEV__?: DevBridge }).__PARK_EDITOR_DEV__!.waitForFrame());
  return page.screenshot();
}

/** 帧差只在取景口（data-testid="viewport"）内比：放置 / 选中后右侧上下文属性面板与底部资产库也变化，全帧比会把 UI 变化算进「楼体上屏」（五轮 D1）。 */
async function frameDifference(page: Page, left: Buffer, right: Buffer): Promise<LabDiff> {
  await installOfficeLab(page);
  const viewport = await page.getByTestId('viewport').boundingBox();
  expect(viewport, '取景口 boundingBox').not.toBeNull();
  const rect: LabBox = { x: viewport!.x, y: viewport!.y, w: viewport!.width, h: viewport!.height };
  return page.evaluate(async ([a, b, noise, box]) => (window as LabWindow).__officeLab!.difference(a, b, noise, box),
    [pngDataUrl(left), pngDataUrl(right), FRAME_NOISE_LEVELS, rect] as const);
}

/** 把相机对到一栋楼的层高中段（塔身立面占满取景口），返回画面里该点的屏幕框。 */
async function focusTowerMid(page: Page, point: Readonly<[number, number]>, height: number): Promise<LabBox> {
  const [designX, designY] = point;
  const worldZ = -designY;
  await page.evaluate(([x, z, y]) => {
    (window as Window & { __PARK_EDITOR_DEV__?: DevBridge }).__PARK_EDITOR_DEV__!.focusBounds(
      [x - 14, y - 18, z - 12], [x + 14, y + 18, z + 12],
    );
  }, [designX, worldZ, height] as const);
  const screen = await page.evaluate(([x, y, z]) =>
    (window as Window & { __PARK_EDITOR_DEV__?: DevBridge }).__PARK_EDITOR_DEV__!.worldToScreen(x, y, z) ?? null,
    [designX, height, worldZ] as const);
  expect(screen, `世界点 (${designX}, ${height}, ${worldZ}) 须投影进取景口`).not.toBeNull();
  // 框原点取整（投影坐标带浮点尾数——见 warmRatio 的下标说明）。
  return { x: Math.round(screen!.clientX) - 70, y: Math.round(screen!.clientY) - 90, w: 140, h: 180 };
}

test('资产库建筑组：四张写字楼卡片与预设选项 = 目录声明；缩略图经材质内色调映射管线渲染且非纯色', async ({ page }) => {
  test.setTimeout(300_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  const drawer = page.getByTestId('asset-drawer');
  await expect(drawer).toBeVisible();
  const group = drawer.getByTestId('asset-group-building');
  await expect(group).toBeVisible();

  for (const asset of OFFICE_ASSETS) {
    const entry = ASSET_CATALOG.find((candidate) => candidate.id === asset.id);
    expect(entry, `目录须含 ${asset.id}`).toBeDefined();
    expect(entry!.category).toBe('building');
    await expect(group.getByRole('button', { name: asset.label, exact: true })).toBeVisible();
    // 卡上预设选项 = 目录 presets（缺省首卡 default）。
    const preset = drawer.getByTestId(`asset-preset-${asset.id}`);
    await expect(preset).toBeVisible();
    expect(await preset.locator('option').allTextContents()).toEqual([...entry!.presets]);
    await expect(preset).toHaveValue('default');
  }

  // 缩略图按需生成：把四张卡片滚进视口，等空闲分帧把四张都渲出来。
  for (const asset of OFFICE_ASSETS) {
    await drawer.getByTestId(`asset-entry-${asset.id}`).scrollIntoViewIfNeeded();
  }
  await expect.poll(async () => {
    const rendered = await page.evaluate(() =>
      (window as Window & { __PARK_EDITOR_THUMBS__?: ThumbsDev }).__PARK_EDITOR_THUMBS__!.diagnostics().rendered);
    return OFFICE_ASSETS.every((asset) => rendered.includes(asset.id)) ? 1 : 0;
  }, { timeout: 60_000 }).toBe(1);

  // 缩略图管线 = 独立渲染器 + 材质内 ACES（曝光 0.9）：幕墙 shader 的 TONE_MAPPING 分支要在
  // 这条管线里编译并画出楼体——透明底、楼体像素够多、逐通道有起伏。std > 4 只证明
  // 「楼体带明暗起伏（非纯色）」，并不单独隔离幕墙分格（五轮注释改实）。
  await installOfficeLab(page);
  for (const asset of OFFICE_ASSETS) {
    const dataUrl = await page.evaluate((id) =>
      document.querySelector<HTMLImageElement>(`img[data-testid="asset-thumb-${id}"]`)?.src ?? null, asset.id);
    expect(dataUrl, `${asset.id} 的缩略图应已填充 dataURL`).toMatch(/^data:image\/png/);
    const stats = await page.evaluate(async (url) => (window as LabWindow).__officeLab!.stats(url), dataUrl!);
    const pixels = stats.width * stats.height;
    expect(stats.opaque, `${asset.id} 缩略图楼体像素`).toBeGreaterThan(pixels * 0.03);
    for (const [channel, name] of ['r', 'g', 'b'].entries()) {
      expect(stats.std[channel]!, `${asset.id} 缩略图 ${name} 通道标准差（楼体带明暗起伏，非纯色）`).toBeGreaterThan(4);
    }
    // 不过曝白化（五轮 D2）：缩略图楼体不得成片过曝白化（首轮「玻璃白板」= 辐射
    // 标定错误——TONE_MAPPING 分支回归）。参考实测（归档缩略图 128×96）：四张
    // nearWhite 均 0%、亮度上限 202，阈值 2% 留足余量。
    expect(stats.nearWhite / stats.opaque, `${asset.id} 缩略图楼体不得成片过曝白化（首轮「玻璃白板」= 辐射标定错误——TONE_MAPPING 分支回归）`)
      .toBeLessThanOrEqual(0.02);
  }

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});

test('放置链：四栋写字楼 + dusk 卡第五栋经 Worker 构建后以 InstancedMesh 上屏；卡位切换换到画面', async ({ page }) => {
  test.setTimeout(600_000);
  const browser = monitorBrowser(page);
  await page.goto('/');
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });
  await parkDevReady(page);
  const before = await captureFrame(page);

  const drawer = page.getByTestId('asset-drawer');
  const place = async (assetId: string, label: string, preset: string, point: Readonly<[number, number]>) => {
    const presetSelect = drawer.getByTestId(`asset-preset-${assetId}`);
    await presetSelect.selectOption(preset);
    await drawer.getByRole('button', { name: label, exact: true }).click();
    const arming = await readStore(page);
    expect(arming.tool).toBe('place-asset');
    expect(arming.placingAssetId).toBe(assetId);
    expect(arming.placingAssetPreset).toBe(preset);
    const screen = await page.evaluate(([x, y]) =>
      (window as Window & { __PARK_EDITOR_DEV__?: DevBridge }).__PARK_EDITOR_DEV__!.groundToScreen(x, y) ?? null, point);
    expect(screen, `设计点 (${point[0]}, ${point[1]}) 须投影进取景口`).not.toBeNull();
    await page.mouse.move(screen!.clientX, screen!.clientY);
    await page.mouse.click(screen!.clientX, screen!.clientY);
  };

  for (const asset of OFFICE_ASSETS) {
    await place(asset.id, asset.label, 'default', asset.point);
  }
  await place('asset_office_glass_tower', '玻璃幕墙塔楼', 'dusk', DUSK_SPOT.point);
  await waitForGenerationSettled(page);

  // 设计源：五栋、卡位与落点如实写入。
  const store = await readStore(page);
  expect(store.assets).toHaveLength(OFFICE_ASSETS.length + 1);
  const expectedPlacements = [
    ...OFFICE_ASSETS.map((asset) => ({ id: asset.id, preset: 'default', point: asset.point as Readonly<[number, number]> })),
    { id: 'asset_office_glass_tower', preset: 'dusk', point: DUSK_SPOT.point },
  ];
  for (const [index, expected] of expectedPlacements.entries()) {
    const asset = store.assets[index]!;
    expect(asset.assetId).toBe(expected.id);
    expect(asset.preset).toBe(expected.preset);
    expect(asset.position[0]).toBeCloseTo(expected.point[0], 1);
    expect(asset.position[2]).toBeCloseTo(-expected.point[1], 1);
    expect(asset.scale).toBe(1);
  }

  // 生成日志：五条资产 owner 全部 ready（Worker 侧三档构建没有抛错）。Worker 传输
  // 由应用硬接线保证（Viewport.tsx getWorkerClient()），本用例以生成日志 ready
  // 间接覆盖，不直接断言传输。
  const log = await page.evaluate(() =>
    (window as Window & { __parkDev?: ParkDev }).__parkDev!.generationLog());
  const assetEntries = log.filter((entry) => entry.owner.kind === 'asset');
  expect(assetEntries).toHaveLength(OFFICE_ASSETS.length + 1);
  for (const entry of assetEntries) expect(entry.status, entry.message ?? 'asset generation').toBe('ready');

  // 场景指纹：每栋一个 InstancedMesh（放置链对 plant role 一律实例化——幕墙 shader 的 USE_INSTANCING
  // 分支），包围盒贴地且有楼体高度，实例矩阵平移 = 落点。three r187 的 InstancedMesh.type 仍是
  // 'Mesh'（InstancedMesh.js 构造器），实例化形态按 instanceMatrix（16 个数）区分。
  for (const asset of store.assets) {
    const snapshot = await page.evaluate((key) =>
      (window as Window & { __parkDev?: ParkDev }).__parkDev!.ownerSnapshot(key), `asset:${asset.id}`);
    expect(snapshot, `资产 ${asset.id} 的 owner Group`).not.toBeNull();
    expect(snapshot!.children).toHaveLength(1);
    const leaf = snapshot!.children[0]!;
    expect(leaf.type).toBe('Mesh');
    expect(leaf.instanceMatrix, '实例化形态（InstancedMesh 的 4×4 实例矩阵）').toHaveLength(16);
    expect(leaf.bounds, '几何包围盒').not.toBeNull();
    const [minX, minY, , , maxY] = leaf.bounds!;
    expect(Math.abs(minY), '包围盒底面贴地').toBeLessThan(0.02);
    expect(maxY, '楼体高度').toBeGreaterThan(40);
    expect(minX).toBeLessThan(0);
    expect(leaf.instanceMatrix[12]).toBeCloseTo(asset.position[0], 3);
    expect(leaf.instanceMatrix[14]).toBeCloseTo(asset.position[2], 3);
  }

  // 画面：楼体上屏（与放置前的空场地帧比，强差异像素成片）。
  const after = await captureFrame(page);
  const difference = await frameDifference(page, before, after);
  expect(difference.maxDelta).toBeGreaterThanOrEqual(FRAME_MIN_VISIBLE_LEVELS);
  expect(difference.strong, '放置后画面里出现楼体').toBeGreaterThanOrEqual(FRAME_MIN_BUILDING_PIXELS);

  // 卡位切换：近景对照——dusk 卡的暖色点亮格成片，default 卡只有零星。
  await installOfficeLab(page);
  const defaultBox = await focusTowerMid(page, DEFAULT_SPOT.point, DEFAULT_SPOT.focusHeight);
  const defaultFrame = pngDataUrl(await captureFrame(page));
  const defaultWarm = await page.evaluate(
    async ([url, box]) => (window as LabWindow).__officeLab!.warmRatio(url, box), [defaultFrame, defaultBox] as const);
  const duskBox = await focusTowerMid(page, DUSK_SPOT.point, DUSK_SPOT.focusHeight);
  const duskFrame = pngDataUrl(await captureFrame(page));
  const duskWarm = await page.evaluate(
    async ([url, box]) => (window as LabWindow).__officeLab!.warmRatio(url, box), [duskFrame, duskBox] as const);
  expect(duskWarm, 'dusk 卡近景的暖色点亮格占比').toBeGreaterThanOrEqual(WARM_RATIO_MIN_DUSK);
  expect(duskWarm, 'dusk 卡点亮格应显著多于 default 卡').toBeGreaterThan(defaultWarm * WARM_RATIO_DUSK_OVER_DEFAULT);

  expect(browser.consoleErrors).toEqual([]);
  expect(browser.pageErrors).toEqual([]);
});
