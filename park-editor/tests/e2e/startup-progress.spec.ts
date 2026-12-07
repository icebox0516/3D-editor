import { expect, test, type Page } from '@playwright/test';

/**
 * 启动进度（三维视口加载层）：加载层出现、阶段文案按顺序出现、base-ready 为 ready 时加载层已不在 DOM 里、
 * 画布可见；连续渲染（heavy 项目，无 parkTestMode）下每个阶段至少停留、退场结束之后 base-ready 才变 ready；
 * 启动中途卸载释放 GL 上下文、被撤销的那次挂载不建 GL 资源；初始化失败时撤层露出提示。
 *
 * 阶段顺序取自产品代码的阶段表（零依赖的纯模块，e2e 用 Node 直接加载）。
 */
import { STARTUP_STAGES } from '../../src/runtime/startupProgress';

type GlTracker = {
  contexts: WebGL2RenderingContext[];
  lost: Set<WebGL2RenderingContext>;
  /** 画布被挂进过 #viewport 的上下文（视口渲染器）；被撤销的挂载若建过渲染器，也会记在这里。 */
  viewport: WebGL2RenderingContext[];
};
type TestWindow = Window & {
  __startupRecord?: Array<{ at: number; sig: string }>;
  __startupGl?: GlTracker;
  __viewportRender?: () => void;
  __viewportRoot?: { unmount(): void };
  __viewportPendingRafs?: Set<number>;
};

const loaderFor = (page: Page) => page.getByTestId('startup-loader');
const orderedIds: string[] = STARTUP_STAGES.map((stage) => stage.id);

type Entry = { at: number; present: boolean; phase: string | null; active: string | null; percent: string | null; ready: string };

/** 把记录器写的签名词解成字段（在场：阶段｜阶段表｜百分比｜标记；不在场：absent｜标记）。 */
function parse(entry: { at: number; sig: string }): Entry {
  const [head, stages = '', percent = '', ready = ''] = entry.sig.split('|');
  if (head === 'absent') return { at: entry.at, present: false, phase: null, active: null, percent: null, ready: stages };
  const active = stages.split(',').find((item) => item.endsWith(':active'))?.split(':')[0] ?? null;
  return { at: entry.at, present: true, phase: head, active, percent, ready };
}

const readEntries = async (page: Page): Promise<Entry[]> => {
  const raw = await page.evaluate(() => (window as TestWindow).__startupRecord ?? []);
  return raw.map(parse);
};

/** 页内记录加载层与 base-ready 的每一次变化（DOM 上一变就记，不等绘制）。 */
async function recordStartup(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const record: Array<{ at: number; sig: string }> = [];
    (window as TestWindow).__startupRecord = record;
    const signature = (): string => {
      const ready = document.querySelector('[data-testid="base-ready"]')?.textContent ?? 'none';
      const loader = document.querySelector('[data-testid="startup-loader"]');
      if (!loader) return `absent|${ready}`;
      const stages = Array.from(loader.querySelectorAll('.startup-loader-stage'))
        .map((item) => `${item.getAttribute('data-stage')}:${item.getAttribute('data-state')}`)
        .join(',');
      const percent = loader.querySelector('[data-testid="startup-percent"]')?.textContent ?? '';
      return `${loader.getAttribute('data-phase')}|${stages}|${percent}|${ready}`;
    };
    let last = '';
    const check = () => {
      const next = signature();
      if (next === last) return;
      last = next;
      record.push({ at: performance.now(), sig: next });
    };
    new MutationObserver(check).observe(document, {
      subtree: true, childList: true, attributes: true, characterData: true,
    });
    document.addEventListener('DOMContentLoaded', check);
  });
}

/** 页内数 WebGL 上下文：建了几个、哪些收到过 webglcontextlost、哪些的画布进过 #viewport。 */
async function trackWebGL(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const tracker: GlTracker = { contexts: [], lost: new Set(), viewport: [] };
    (window as TestWindow).__startupGl = tracker;
    const contextOfCanvas = new WeakMap<HTMLCanvasElement, WebGL2RenderingContext>();
    const native = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      const context = (native as (this: HTMLCanvasElement, ...args: unknown[]) => unknown).call(this, type, ...rest) as WebGL2RenderingContext | null;
      if ((type === 'webgl2' || type === 'webgl') && context) {
        tracker.contexts.push(context);
        contextOfCanvas.set(this, context);
        context.canvas.addEventListener('webglcontextlost', () => { tracker.lost.add(context); });
      }
      return context;
    } as typeof HTMLCanvasElement.prototype.getContext;
    // 画布挂进 #viewport 的那一刻记下来（即便同一次挂载随后就被撤销、画布又摘掉，记录也在）。
    const markViewportCanvases = (nodes: NodeList, target: Node) => {
      const inside = target instanceof Element && target.closest('#viewport') != null;
      if (!inside) return;
      for (const node of nodes) {
        if (!(node instanceof HTMLCanvasElement)) continue;
        const context = contextOfCanvas.get(node);
        if (context && !tracker.viewport.includes(context)) tracker.viewport.push(context);
      }
    };
    new MutationObserver((records) => {
      for (const record of records) markViewportCanvases(record.addedNodes, record.target);
    }).observe(document, { subtree: true, childList: true });
  });
}

/** 当前在途的 rAF 个数（测试模式空闲时应为 0：就绪后不留循环）。 */
async function trackRafs(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const nativeRequest = window.requestAnimationFrame.bind(window);
    const nativeCancel = window.cancelAnimationFrame.bind(window);
    const pending = new Set<number>();
    (window as TestWindow).__viewportPendingRafs = pending;
    window.requestAnimationFrame = (callback) => {
      const id = nativeRequest((time) => {
        pending.delete(id);
        callback(time);
      });
      pending.add(id);
      return id;
    };
    window.cancelAnimationFrame = (id) => {
      pending.delete(id);
      nativeCancel(id);
    };
  });
}

/** 与 viewport.spec.ts「two React root remount cycles」同一办法：把真实的 React 根交给页面，好手动卸载／重挂。 */
async function instrumentReactRoot(page: Page): Promise<void> {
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
}

/** 加载层在 DOM 里期间出现过的「当前阶段」序列（去重、保持先后）。 */
function activeSequence(entries: Entry[]): string[] {
  const sequence: string[] = [];
  for (const entry of entries) {
    if (!entry.present || !entry.active) continue;
    if (sequence[sequence.length - 1] !== entry.active) sequence.push(entry.active);
  }
  return sequence;
}

const viewportGl = (page: Page) => page.evaluate(() => {
  const gl = (window as TestWindow).__startupGl!;
  return { viewport: gl.viewport.length, lostInViewport: gl.viewport.filter((context) => gl.lost.has(context)).length };
});

test('default：加载层出现、阶段文案按顺序出现，base-ready 为 ready 时加载层已不在 DOM 里、画布可见', async ({ page }) => {
  test.skip(test.info().project.name !== 'default', '测试模式（parkTestMode）下的用例');
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('pageerror', (error) => errors.push(error.message));
  await recordStartup(page);
  await trackRafs(page);
  await page.goto('/');
  const loader = loaderFor(page);
  await expect(loader).toBeVisible();
  await expect(loader).toHaveAttribute('data-phase', 'loading');
  // （第一个画面就是第一阶段、0%：由下面的记录断言——这里轮询到时第一阶段可能已经走完。）
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 60_000 });

  // 首帧已出，而且加载层已经从 DOM 里移除；画布可见；没有出错提示。
  await expect(loader).toHaveCount(0);
  await expect(page.locator('#viewport canvas')).toBeVisible();
  await expect(page.getByRole('alert')).toBeHidden();
  // 就绪后零残留：测试模式空闲时没有在途的 rAF。
  await expect.poll(() => page.evaluate(() => (window as TestWindow).__viewportPendingRafs?.size ?? -1)).toBe(0);

  const entries = await readEntries(page);
  const present = entries.filter((entry) => entry.present);
  expect(present.length, '加载层出现过的记录').toBeGreaterThan(0);
  expect(present[0]).toMatchObject({ phase: 'loading', active: 'scene', percent: '0%', ready: 'loading' });
  expect(entries.at(-1)).toMatchObject({ present: false, ready: 'ready' });
  // 撤层在前、base-ready 变 ready 在后：加载层在 DOM 里的时候，标记从没写过 ready。
  expect(present.some((entry) => entry.ready === 'ready'), '加载层在场时 base-ready 不得是 ready').toBe(false);
  // 阶段文案按阶段表的顺序出现：测试模式不排队，中间的阶段可能同一个任务里连着走完，只要求先后不乱、不缺首尾。
  const sequence = activeSequence(entries);
  expect(sequence[0]).toBe('scene');
  expect(sequence).toContain('data');
  let cursor = -1;
  for (const id of sequence) {
    const index = orderedIds.indexOf(id);
    expect(index, `阶段 ${id} 不在阶段表里`).toBeGreaterThanOrEqual(0);
    expect(index, `阶段 ${id} 走到了 ${orderedIds[cursor]} 前面`).toBeGreaterThan(cursor);
    cursor = index;
  }
  // 首帧上屏之前不许走到 100%：测试模式下撤层时最后一帧还没发布，所以从没显示过 100%。
  expect(present.some((entry) => entry.percent === '100%')).toBe(false);
  // 测试模式带来的额外等待：启动前让出的一次绘制＋就绪后撤层。
  const overhead = await page.evaluate(() => {
    const measure = (name: string) => performance.getEntriesByName(name, 'measure')[0]?.duration ?? null;
    return { yieldMs: measure('park:startup:yield'), settleMs: measure('park:startup:settle') };
  });
  expect(overhead.yieldMs, '启动前让出的那次绘制有打点').not.toBeNull();
  expect(overhead.settleMs, '就绪后撤层有打点').not.toBeNull();
  // 专用量测（单跑、无并发）要求合计 ≤ 50 ms；这里两个 worker 并行、软件渲染，帧会拖长，只拦粗的回归。
  expect(overhead.yieldMs! + overhead.settleMs!, '测试模式的额外等待').toBeLessThan(120);
  expect(errors).toEqual([]);
});

test('heavy：连续渲染下每个阶段至少停留、按顺序显示，退场结束之后 base-ready 才变 ready', async ({ page }) => {
  test.skip(test.info().project.name !== 'heavy', '连续渲染、不带 parkTestMode 的用例');
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('pageerror', (error) => errors.push(error.message));
  await recordStartup(page);
  await page.goto('/');
  const loader = loaderFor(page);
  await expect(loader).toBeVisible();
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 120_000 });
  await expect(loader).toHaveCount(0);
  await expect(page.locator('#viewport canvas')).toBeVisible();

  const entries = await readEntries(page);
  const present = entries.filter((entry) => entry.present);
  expect(present[0]).toMatchObject({ phase: 'loading', active: 'scene', percent: '0%', ready: 'loading' });
  // 五个阶段都显示过，顺序同阶段表。
  expect(activeSequence(entries)).toEqual(orderedIds);
  // 每个阶段至少停留约 200 ms：以它成为当前到下一个阶段成为当前（或走到 100%）计。
  for (const id of orderedIds) {
    const shownAt = present.find((entry) => entry.active === id)!.at;
    const next = present.find((entry) => entry.at > shownAt && (entry.active !== id || entry.percent === '100%'));
    expect(next, `${id} 之后要有后续记录`).toBeDefined();
    expect(next!.at - shownAt, `${id} 的停留`).toBeGreaterThanOrEqual(180);
  }
  // 进度到 100% 时五个都打勾，之后才进入退场。
  const full = present.find((entry) => entry.percent === '100%');
  expect(full, '走到过 100%').toBeDefined();
  expect(full!.phase).toBe('loading');
  const leaving = present.find((entry) => entry.phase === 'leaving');
  expect(leaving, '有退场过渡').toBeDefined();
  expect(leaving!.at - full!.at, '100% 之后停一会儿再淡出').toBeGreaterThanOrEqual(120);
  // 撤层之后 base-ready 才变 ready：加载层在场时标记一直是 loading。
  expect(present.some((entry) => entry.ready === 'ready'), '加载层在场时 base-ready 不得是 ready').toBe(false);
  // 撤层的那条记录＝加载层最后一次在场之后的那一条（开场还有一条「都还没挂出来」的记录，不算）。
  const gone = entries[entries.indexOf(present.at(-1)!) + 1];
  expect(gone?.present, '加载层最后一次在场之后就不在场了').toBe(false);
  // 标记与撤层同一次界面提交落定：加载层刚不在场，标记就是 ready（不必等恢复出帧后的下一帧）。
  expect(gone.ready, '撤层的同时标记就是 ready').toBe('ready');
  // 退场淡出有过程（450 ms），而且不被出帧拖长：退场期间停帧，软件渲染下也该在一秒内走完。
  expect(gone.at - leaving!.at, '退场淡出有过程').toBeGreaterThanOrEqual(400);
  expect(gone.at - leaving!.at, '退场不被重帧拖长').toBeLessThan(1_000);
  expect(entries.at(-1)).toMatchObject({ present: false, ready: 'ready' });
  expect(errors).toEqual([]);
});

test('default：启动中途卸载释放 GL 上下文，被撤销的那次挂载不建 GL 资源，重挂后照常就绪', async ({ page }) => {
  test.skip(test.info().project.name !== 'default', '测试模式（parkTestMode）下的用例');
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  // 把六个数据文件的请求扣住：卸载之前大气不可能就绪——卸载一定发生在启动中途。只扣不带查询串的那一批
  // （加载器真正的 fetch）；开发服务器把同名地址当模块取的那一批（?import&url）挡的是页面的 load 事件，不能扣。
  let release!: () => void;
  const gate = new Promise<void>((resolve) => { release = resolve; });
  await page.route(/\.(?:exr|bin)$/, async (route) => {
    await gate;
    await route.continue();
  });
  await trackWebGL(page);
  await instrumentReactRoot(page);
  await page.goto('/');
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toHaveCount(1);
  // 开发服务器跑的是 StrictMode：第一次挂载的启动在加载层画出来之前就被撤销，没有建过 GL 资源——
  // 进过 #viewport 的渲染器上下文只有这一个（改造前是两个）。
  await expect.poll(() => viewportGl(page)).toEqual({ viewport: 1, lostInViewport: 0 });
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
  expect(await viewportGl(page)).toEqual({ viewport: 1, lostInViewport: 0 });
  // 大气还在加载（数据文件被扣着，标记仍是 loading）：此时卸载。
  await expect(page.getByTestId('base-ready')).toHaveText('loading');

  await page.evaluate(() => (window as TestWindow).__viewportRoot!.unmount());
  await expect(canvas).toHaveCount(0);
  await expect(loaderFor(page)).toHaveCount(0);
  await expect.poll(() => viewportGl(page), '卸载要丢掉渲染器的 WebGL 上下文')
    .toEqual({ viewport: 1, lostInViewport: 1 });
  await expect(page.getByTestId('base-ready')).toHaveCount(0);
  // 放行数据文件：已卸载的那次启动拿到了文件也不再往下走——没有新的上下文，标记不再出现。
  release();
  await page.waitForTimeout(1500);
  await expect(page.getByTestId('base-ready')).toHaveCount(0);
  expect(await viewportGl(page), '卸载后不该再冒出新的启动').toEqual({ viewport: 1, lostInViewport: 1 });

  await page.evaluate(() => (window as TestWindow).__viewportRender!());
  await expect(page.getByTestId('base-ready')).toHaveText('ready', { timeout: 120_000 });
  await expect(loaderFor(page)).toHaveCount(0);
  await expect(canvas).toBeVisible();
  expect(await viewportGl(page), '重挂：一个新的渲染器上下文，旧的已丢失').toEqual({ viewport: 2, lostInViewport: 1 });

  await page.evaluate(() => (window as TestWindow).__viewportRoot!.unmount());
  await expect(canvas).toHaveCount(0);
  await expect.poll(() => viewportGl(page), '再卸载：第二个渲染器上下文也丢掉')
    .toEqual({ viewport: 2, lostInViewport: 2 });
  expect(errors).toEqual([]);
});

test('default：初始化失败时撤掉加载层，露出 role=alert 提示', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
      apply(target, thisArg, argumentsList) {
        if (argumentsList[0] === 'webgl2') return null;
        return Reflect.apply(target, thisArg, argumentsList);
      },
    });
  });
  await page.goto('/');
  await expect(page.getByRole('alert')).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('三维视口初始化失败');
  await expect(page.locator('#viewport canvas')).toHaveCount(0);
  await expect(loaderFor(page)).toHaveCount(0);
  await expect(page.getByTestId('base-ready')).toHaveText('loading');
});
