import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  STARTUP_HOLD_MS,
  STARTUP_STAGE_DWELL_MS,
  STARTUP_STAGES,
  createStartupProgress,
  initialStageQueue,
  reduceStageQueue,
  resolveStartupPacing,
  type StageQueueEvent,
  type StageQueueState,
  type StartupPacing,
  type StartupProgress,
} from '../../src/runtime/startupProgress';

/**
 * 启动进度（加载界面的阶段表与排队逻辑）：排队规则的真值表、节奏设置、订阅源在「工作比显示快」「工作
 * 比显示慢」「测试模式」三种情形下的时间线，以及退场、出错、撤销与就绪后零残留。时间与绘制请求都注入，
 * 不依赖真实计时器。
 */

/** 等所有已排队的微任务跑完。 */
const flush = async (): Promise<void> => {
  for (let round = 0; round < 6; round += 1) await Promise.resolve();
};

// ── 阶段表与节奏 ───────────────────────────────────────────────────────────────

describe('阶段表', () => {
  it('五个阶段按发生顺序排列，文案以省略号结尾', () => {
    expect(STARTUP_STAGES.map((stage) => stage.id)).toEqual(['scene', 'data', 'lighting', 'clouds', 'compose']);
    for (const stage of STARTUP_STAGES) {
      expect(stage.label.startsWith('正在')).toBe(true);
      expect(stage.label.endsWith('…')).toBe(true);
    }
    expect(new Set(STARTUP_STAGES.map((stage) => stage.id)).size).toBe(STARTUP_STAGES.length);
  });
});

describe('resolveStartupPacing 节奏', () => {
  const paceWith = (search: string): StartupPacing => {
    vi.stubGlobal('window', { location: { search } });
    try {
      return resolveStartupPacing(false);
    } finally {
      vi.unstubAllGlobals();
    }
  };

  it('测试模式不停留；真实模式每个阶段至少停留缺省值；停留时长都是同一个值', () => {
    expect(resolveStartupPacing(true)).toEqual({ minStageMs: 0, holdMs: STARTUP_HOLD_MS });
    expect(resolveStartupPacing(false)).toEqual({ minStageMs: STARTUP_STAGE_DWELL_MS, holdMs: STARTUP_HOLD_MS });
    expect(STARTUP_STAGE_DWELL_MS).toBe(200);
    expect(STARTUP_HOLD_MS).toBe(150);
  });

  it('审图放慢档只认开发构建下的查询参数：slow 与毫秒数（200–6000），放慢时 100% 之后的停留跟着放长', () => {
    // vitest 下 import.meta.env.DEV 为真，等价于开发构建。
    expect(import.meta.env.DEV).toBe(true);
    expect(paceWith('?parkStartupPace=slow')).toEqual({ minStageMs: 700, holdMs: 525 });
    expect(paceWith('?parkStartupPace=1500')).toEqual({ minStageMs: 1500, holdMs: 1125 });
    // 不合法的取值、不带参数：照默认节奏。
    for (const search of ['?parkStartupPace=99', '?parkStartupPace=abc', '?parkStartupPace=99999', '']) {
      expect(paceWith(search), search).toEqual({ minStageMs: 200, holdMs: 150 });
    }
    // 测试模式不受放慢参数影响。
    vi.stubGlobal('window', { location: { search: '?parkStartupPace=slow' } });
    try {
      expect(resolveStartupPacing(true).minStageMs).toBe(0);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

// ── 排队规则（纯函数） ─────────────────────────────────────────────────────────

describe('reduceStageQueue 排队规则', () => {
  const milestone = (stage: number, now: number): StageQueueEvent => ({ type: 'milestone', stage, now });
  const dwell = (now: number): StageQueueEvent => ({ type: 'dwell-elapsed', now });

  it('不停留：里程碑一到就走完，一口气走完所有里程碑已到的阶段', () => {
    let state = initialStageQueue(5, 0);
    // 后面的阶段先到：走不动——前面的还没到。
    let transition = reduceStageQueue(state, milestone(3, 10), 0);
    expect(transition.state.current).toBe(0);
    expect(transition.advanced).toBe(0);
    state = transition.state;
    // 前面的到了：每个里程碑事件都走到底——3 号早已到，所以 2 号一到就连着走到 4；4 号没到，停在 4。
    state = transition.state;
    let advanced = 0;
    for (const stage of [0, 1, 2]) {
      transition = reduceStageQueue(state, milestone(stage, 20), 0);
      advanced += transition.advanced;
      state = transition.state;
    }
    expect(state.current).toBe(4);
    expect(advanced).toBe(4);
    transition = reduceStageQueue(state, dwell(20), 0);
    expect(transition.advanced).toBe(0);
    expect(transition.completed).toBe(false);
    transition = reduceStageQueue(transition.state, milestone(4, 30), 0);
    expect(transition.state.current).toBe(5);
    expect(transition.advanced).toBe(1);
    expect(transition.completed).toBe(true);
    expect(transition.dwellRemainingMs).toBeNull();
  });

  it('有最短停留：停留没满时里程碑到了也不走，并给出还要等的毫秒数', () => {
    const state = { ...initialStageQueue(5, 1000), current: 2 };
    // 成为当前 150 ms 后里程碑到了：还差 50 ms。
    const transition = reduceStageQueue(state, milestone(2, 1150), 200);
    expect(transition.advanced).toBe(0);
    expect(transition.state.current).toBe(2);
    expect(transition.state.arrived[2]).toBe(true);
    expect(transition.dwellRemainingMs).toBe(50);
    expect(transition.completed).toBe(false);
  });

  it('有最短停留：停留到时一次只走一个；后面的里程碑早已到，就一个一个排队显示', () => {
    // 0、1 号早已走完并显示中；2、3、4 号的里程碑都已经到了。
    let state: StageQueueState = {
      current: 2, currentSince: 1000,
      arrived: [true, true, true, true, true],
    };
    let transition = reduceStageQueue(state, dwell(1200), 200);
    expect(transition.state.current).toBe(3);
    expect(transition.state.currentSince).toBe(1200);
    expect(transition.advanced).toBe(1);
    expect(transition.dwellRemainingMs).toBe(200);
    // 下一个要再等满 200 ms：160 ms 时还没到。
    state = transition.state;
    transition = reduceStageQueue(state, dwell(1360), 200);
    expect(transition.advanced).toBe(0);
    expect(transition.dwellRemainingMs).toBe(40);
    transition = reduceStageQueue(state, dwell(1400), 200);
    expect(transition.state.current).toBe(4);
    expect(transition.completed).toBe(false);
    transition = reduceStageQueue(transition.state, dwell(1600), 200);
    expect(transition.state.current).toBe(5);
    expect(transition.completed).toBe(true);
    expect(transition.dwellRemainingMs).toBeNull();
  });

  it('有最短停留：里程碑到时停留已满，立即走', () => {
    const state = { ...initialStageQueue(5, 1000), current: 1, currentSince: 1000, arrived: [true, false, false, false, false] };
    const transition = reduceStageQueue(state, milestone(1, 1200), 200);
    expect(transition.state.current).toBe(2);
    expect(transition.state.currentSince).toBe(1200);
    // 2 号没到：不用排停留。
    expect(transition.dwellRemainingMs).toBeNull();
  });

  it('重复的里程碑与多余的停留到时都不改变状态', () => {
    const state = { current: 1, currentSince: 1000, arrived: [true, true, false, false, false] };
    const again = reduceStageQueue(state, milestone(1, 1100), 200);
    expect(again.state).toEqual(state);
    expect(again.advanced).toBe(0);
    // 没有里程碑在等的阶段上，「停留到时」无事发生。
    const idle = { current: 1, currentSince: 1000, arrived: [true, false, false, false, false] };
    expect(reduceStageQueue(idle, dwell(5000), 200).state.current).toBe(1);
    expect(reduceStageQueue(idle, dwell(5000), 200).dwellRemainingMs).toBeNull();
  });

  it('不回退：任何事件序列下 current 只增不减，且永远不超过阶段数', () => {
    const events: StageQueueEvent[] = [
      milestone(4, 5), milestone(0, 30), dwell(100), milestone(2, 150), milestone(1, 260), dwell(300),
      milestone(3, 450), dwell(520), dwell(700), dwell(900), dwell(1100), dwell(1300),
    ];
    for (const minStageMs of [0, 200]) {
      let state = initialStageQueue(5, 0);
      let previous = 0;
      for (const event of events) {
        state = reduceStageQueue(state, event, minStageMs).state;
        expect(state.current).toBeGreaterThanOrEqual(previous);
        expect(state.current).toBeLessThanOrEqual(5);
        previous = state.current;
      }
      expect(state.current).toBe(5);
    }
  });
});

// ── 订阅源 ─────────────────────────────────────────────────────────────────────

/** 注入绘制请求的测试台；时间用假定时器自己的时钟（Date.now 跟着 advance 走）。 */
function harness(options: { minStageMs: number; holdMs?: number }) {
  const paints: Array<() => void> = [];
  const cancelled: Array<() => void> = [];
  const now = (): number => Date.now();
  const progress: StartupProgress = createStartupProgress({
    minStageMs: options.minStageMs,
    holdMs: options.holdMs ?? 150,
    now,
    requestPaint: (painted) => {
      paints.push(painted);
      return () => {
        const index = paints.indexOf(painted);
        if (index >= 0) paints.splice(index, 1);
        cancelled.push(painted);
      };
    },
  });
  return {
    progress,
    paints,
    cancelled,
    now,
    /** 时间过去 ms：假定时器跟着走。 */
    elapse: async (ms: number) => {
      await vi.advanceTimersByTimeAsync(ms);
    },
    /** 浏览器画完了一帧：所有在途的绘制请求都送达。 */
    paint: async () => {
      const pending = paints.splice(0);
      for (const painted of pending) painted();
      await flush();
    },
  };
}

describe('createStartupProgress 订阅源', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('状态不变时 getSnapshot 返回同一个对象；变化时通知订阅者，退订后不再通知', () => {
    const { progress } = harness({ minStageMs: 0 });
    expect(progress.getSnapshot()).toEqual({
      phase: 'loading', current: 0, done: [false, false, false, false, false], progress: 0,
    });
    expect(progress.getSnapshot()).toBe(progress.getSnapshot());
    const listener = vi.fn();
    const unsubscribe = progress.subscribe(listener);
    progress.milestone('scene');
    expect(listener).toHaveBeenCalledTimes(1);
    expect(progress.getSnapshot()).toEqual({
      phase: 'loading', current: 1, done: [true, false, false, false, false], progress: 0.2,
    });
    unsubscribe();
    progress.milestone('data');
    expect(listener).toHaveBeenCalledTimes(1);
    // isDone 给 useSyncExternalStore 当布尔快照：只在结束时变一次。
    expect(progress.isDone()).toBe(false);
    progress.dismiss();
    expect(progress.isDone()).toBe(true);
  });

  it('测试模式：启动前让出一次绘制，之后的 enter 立即继续；finishNow 等界面通知卸载才结束', async () => {
    const { progress, paint } = harness({ minStageMs: 0 });
    let started = false;
    const start = progress.enter('scene').then(() => { started = true; });
    await flush();
    expect(started, '绘制之前不启动').toBe(false);
    await paint();
    await start;
    expect(started).toBe(true);
    // 之后不再让出：不等绘制、不等定时器。
    const settled = vi.fn();
    void progress.enter('clouds').then(settled);
    await flush();
    expect(settled).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);

    progress.milestone('clouds');
    let removed = false;
    const removal = progress.finishNow().then(() => { removed = true; });
    await flush();
    expect(progress.getSnapshot().phase).toBe('done');
    expect(removed, '界面还在 DOM 里时不结束').toBe(false);
    progress.notifyRemoved();
    await removal;
    expect(removed).toBe(true);
    await expect(progress.whenRemoved).resolves.toBeUndefined();
  });

  it('真实模式，工作比显示快：阶段每 200 ms 依次显示一个，全到齐后停 150 ms 开始退场', async () => {
    const { progress, paint, elapse } = harness({ minStageMs: 200, holdMs: 150 });
    const seen: number[] = [];
    progress.subscribe(() => { seen.push(progress.getSnapshot().current); });
    const start = progress.enter('scene');
    await paint();
    await start;
    // 五个里程碑在同一瞬间全部到达：显示只受最短停留约束。
    for (const stage of STARTUP_STAGES) progress.milestone(stage.id);
    expect(progress.getSnapshot().current, '第一个阶段还在停留中').toBe(0);
    expect(progress.getSnapshot().progress).toBe(0);
    await elapse(199);
    expect(progress.getSnapshot().current).toBe(0);
    await elapse(1);
    expect(progress.getSnapshot().current).toBe(1);
    for (let index = 2; index <= 5; index += 1) {
      await elapse(199);
      expect(progress.getSnapshot().current).toBe(index - 1);
      await elapse(1);
      expect(progress.getSnapshot().current).toBe(index);
    }
    expect(progress.getSnapshot().progress).toBe(1);
    expect(progress.getSnapshot().phase).toBe('loading');
    expect(seen).toEqual([1, 2, 3, 4, 5]);
    // 停留 150 ms 后开始退场；退场动画播完（界面通知）才撤层。
    await elapse(149);
    expect(progress.getSnapshot().phase).toBe('loading');
    await elapse(1);
    expect(progress.getSnapshot().phase).toBe('leaving');
    let removed = false;
    void progress.whenRemoved.then(() => { removed = true; });
    await flush();
    expect(removed).toBe(false);
    progress.notifyLeft();
    expect(progress.getSnapshot().phase).toBe('done');
    progress.notifyRemoved();
    await flush();
    expect(removed).toBe(true);
  });

  it('真实模式，工作比显示慢：里程碑一到就推进；enter 等到自己的阶段显示并绘制过才继续', async () => {
    const { progress, paint, elapse, paints, now } = harness({ minStageMs: 200, holdMs: 150 });
    const start = progress.enter('scene');
    await paint();
    await start;

    // 场景建了 230 ms：停留早已满，里程碑一到就推进到「加载大气数据」。
    await elapse(230);
    progress.milestone('scene');
    expect(progress.getSnapshot().current).toBe(1);
    // 50 ms 后数据就到了：还没停满，得等到满 200 ms。
    await elapse(50);
    progress.milestone('data');
    expect(progress.getSnapshot().current).toBe(1);
    await elapse(150);
    expect(progress.getSnapshot().current).toBe(2);

    // 光照挂好，要在「计算云层」之前让出：先等「创建光照」停满，再等一次绘制。
    progress.milestone('lighting');
    const enteredAt: number[] = [];
    let entered = false;
    const clouds = progress.enter('clouds').then(() => { entered = true; enteredAt.push(now()); });
    await flush();
    expect(entered).toBe(false);
    await elapse(200);
    expect(progress.getSnapshot().current).toBe(3);
    expect(entered, '文案还没画出来').toBe(false);
    expect(paints).toHaveLength(1);
    await paint();
    await clouds;
    expect(entered).toBe(true);
    expect(enteredAt).toEqual([now()]);

    // 预热 600 ms 后云算完：停留早已满，立即推进到「合成画面」；再进一次要等一次绘制。
    await elapse(600);
    progress.milestone('clouds');
    expect(progress.getSnapshot().current).toBe(4);
    let composed = false;
    const compose = progress.enter('compose').then(() => { composed = true; });
    await flush();
    expect(composed).toBe(false);
    await paint();
    await compose;
    expect(composed).toBe(true);
    // 已经画过一次了：同一个阶段再进，不再让出。
    let again = false;
    void progress.enter('compose').then(() => { again = true; });
    await flush();
    expect(again).toBe(true);
    expect(paints).toHaveLength(0);
  });

  it('进度到不了 100%：首帧上屏（最后一个里程碑）没到之前，其余全到也只是 80%', async () => {
    const { progress, paint, elapse } = harness({ minStageMs: 200, holdMs: 150 });
    const start = progress.enter('scene');
    await paint();
    await start;
    for (const stage of STARTUP_STAGES.slice(0, 4)) progress.milestone(stage.id);
    await elapse(1000);
    expect(progress.getSnapshot().progress).toBe(0.8);
    expect(progress.getSnapshot().current).toBe(4);
    expect(progress.getSnapshot().phase).toBe('loading');
    expect(vi.getTimerCount(), '没有可等的里程碑了：不留定时器').toBe(0);
    await elapse(500);
    expect(progress.getSnapshot().progress).toBe(0.8);
    progress.milestone('compose');
    await elapse(200);
    expect(progress.getSnapshot().progress).toBe(1);
  });

  it('出错 dismiss：不等停留与退场，立即 done；之后里程碑与 enter 都没有影响', async () => {
    const { progress, paint } = harness({ minStageMs: 200 });
    const start = progress.enter('scene');
    await flush();
    progress.dismiss();
    await start;
    expect(progress.getSnapshot().phase).toBe('done');
    progress.milestone('scene');
    await progress.enter('clouds');
    expect(progress.getSnapshot().phase).toBe('done');
    expect(progress.getSnapshot().current).toBe(0);
    expect(vi.getTimerCount()).toBe(0);
    await paint();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('cancelPending（StrictMode 双挂载的模拟卸载）：清掉定时器与让出请求、放行等待者，之后还能接着用', async () => {
    const { progress, paint, elapse, paints, cancelled } = harness({ minStageMs: 200, holdMs: 150 });
    let firstRun = false;
    const first = progress.enter('scene').then(() => { firstRun = true; });
    await flush();
    expect(paints).toHaveLength(1);
    progress.cancelPending();
    await first;
    expect(firstRun, '等待者被放行（调用方自己判断这次挂载是否已撤销）').toBe(true);
    expect(paints).toHaveLength(0);
    expect(cancelled).toHaveLength(1);
    // 第二次挂载接着用同一份：重新让出一次绘制。
    let secondRun = false;
    const second = progress.enter('scene').then(() => { secondRun = true; });
    await flush();
    expect(secondRun).toBe(false);
    await paint();
    await second;
    expect(secondRun).toBe(true);

    // 退场停留中也一样能撤。
    progress.milestone('scene');
    await elapse(200);
    for (const stage of STARTUP_STAGES.slice(1)) progress.milestone(stage.id);
    await elapse(900);
    expect(progress.getSnapshot().progress).toBe(1);
    expect(vi.getTimerCount(), '正在等 150 ms 的停留').toBe(1);
    progress.cancelPending();
    expect(vi.getTimerCount()).toBe(0);
    expect(progress.getSnapshot().phase).toBe('loading');
  });

  it('就绪后零残留：done 之后没有定时器、没有在途的绘制请求、订阅全部退订后不再有监听者', async () => {
    const { progress, paint, elapse, paints } = harness({ minStageMs: 200, holdMs: 150 });
    const listener = vi.fn();
    const unsubscribe = progress.subscribe(listener);
    const start = progress.enter('scene');
    await paint();
    await start;
    for (const stage of STARTUP_STAGES) progress.milestone(stage.id);
    await elapse(2000);
    progress.notifyLeft();
    progress.notifyRemoved();
    unsubscribe();
    expect(progress.getSnapshot().phase).toBe('done');
    expect(vi.getTimerCount()).toBe(0);
    expect(paints).toHaveLength(0);
    // 之后再推时间也不该有任何回调。
    const calls = listener.mock.calls.length;
    await elapse(5000);
    expect(listener).toHaveBeenCalledTimes(calls);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('StrictMode 挂载时模拟的那次卸载（phase 仍是 loading）不算撤出：whenRemoved 不结束', async () => {
    const { progress } = harness({ minStageMs: 0 });
    let removed = false;
    void progress.whenRemoved.then(() => { removed = true; });
    progress.notifyRemoved();
    await flush();
    expect(removed).toBe(false);
    progress.dismiss();
    progress.notifyRemoved();
    await flush();
    expect(removed).toBe(true);
  });
});
