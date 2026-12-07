/**
 * 启动进度（三维视口加载界面的阶段表与排队逻辑）：只管「哪些阶段、显示到哪一个、进度多少」，不碰
 * React、three 与 DOM。Viewport 挂载时建一份，加载界面用 useSyncExternalStore 订阅它——不走 editorStore，
 * 否则每个阶段都要把整个应用重渲染一遍。
 *
 * 阶段与真实环节的对应（里程碑＝该环节的真实工作完成）：
 * - scene     正在创建场景与城市环境…  渲染器、相机、控制器、地形与城市街区、大气实例、各编辑控制器建完。
 * - data      正在加载大气数据…        六个数据文件取回并解析完（大气实例的就绪流程）。
 * - lighting  正在创建光照…            查找表挂到天空、云、空气透视与两盏灯上。
 * - clouds    正在计算云层…            生产形态：预热帧（时域累积）画完；确定性形态：首帧里的云步进画完。
 * - compose   正在合成画面…            深度预通道与叠加物画完，首帧上屏。
 *
 * 两条规矩：
 * - 进度只由真实里程碑推进：一个阶段只有在它的里程碑到达之后才走完，所以不回退，也到不了「假 100%」。
 * - 真实模式下每个阶段至少停留 minStageMs（缺省 200 ms）：里程碑先到了就排队，一个一个依次显示；
 *   测试模式（minStageMs＝0）不排队、不停留。
 *
 * 阶段之间靠让出主线程换画面：工作侧在做某个阶段的重活之前先 `enter(stage)`，等它的文案显示出来并
 * 绘制过一次再继续（同步段刷不出画面，文案必须先上屏）。测试模式只在启动前让出一次绘制。
 */

export type StartupStageId = 'scene' | 'data' | 'lighting' | 'clouds' | 'compose';

export interface StartupStage {
  readonly id: StartupStageId;
  /** 界面文案；句尾的省略号是文案的一部分。 */
  readonly label: string;
}

/** 阶段表，按发生顺序。 */
export const STARTUP_STAGES: readonly StartupStage[] = [
  { id: 'scene', label: '正在创建场景与城市环境…' },
  { id: 'data', label: '正在加载大气数据…' },
  { id: 'lighting', label: '正在创建光照…' },
  { id: 'clouds', label: '正在计算云层…' },
  { id: 'compose', label: '正在合成画面…' },
];

/** 真实模式下每个阶段的最短停留（毫秒）。 */
export const STARTUP_STAGE_DWELL_MS = 200;
/** 审图用放慢档（仅开发构建，?parkStartupPace=slow）：每个阶段约 700 ms。 */
export const STARTUP_STAGE_DWELL_SLOW_MS = 700;
/** 进度到 100% 之后的停留（毫秒），之后开始淡出。 */
export const STARTUP_HOLD_MS = 150;
/** 退场淡出时长（毫秒）；加载界面据此播放退场动画。 */
export const STARTUP_LEAVE_MS = 450;

export type StartupPhase = 'loading' | 'leaving' | 'done';

export interface StartupSnapshot {
  readonly phase: StartupPhase;
  /** 当前显示的阶段下标；等于阶段数表示全部走完（进度 100%）。 */
  readonly current: number;
  /** 各阶段是否已走完（界面打勾）：下标小于 current 的都已走完。 */
  readonly done: readonly boolean[];
  /** 0–1：已走完的阶段数 ÷ 阶段数。 */
  readonly progress: number;
}

// ── 排队逻辑（纯函数） ─────────────────────────────────────────────────────────

/** 阶段表的排队状态。 */
export interface StageQueueState {
  /** 当前显示的阶段下标；等于阶段数表示全部走完。 */
  current: number;
  /** 各阶段的真实里程碑是否已到达。 */
  arrived: readonly boolean[];
  /** 当前阶段成为当前的时刻（毫秒）。 */
  currentSince: number;
}

export type StageQueueEvent =
  /** 某阶段的真实里程碑到达。 */
  | { readonly type: 'milestone'; readonly stage: number; readonly now: number }
  /** 最短停留到时。 */
  | { readonly type: 'dwell-elapsed'; readonly now: number };

export interface StageQueueTransition {
  readonly state: StageQueueState;
  /** 这次事件走完了几个阶段（有最短停留时至多一个）。 */
  readonly advanced: number;
  /** 走完之后当前阶段的里程碑已到、但最短停留还没满：还要等多少毫秒；不用等时为 null。 */
  readonly dwellRemainingMs: number | null;
  /** 这次事件让进度刚好到 100%。 */
  readonly completed: boolean;
}

export function initialStageQueue(stageCount: number, now: number): StageQueueState {
  return { current: 0, arrived: Array.from({ length: stageCount }, () => false), currentSince: now };
}

/**
 * 排队规则：
 * - 不停留（minStageMs ≤ 0）：一口气走完所有里程碑已到的阶段。
 * - 有最短停留：一次只走一个，而且当前阶段的里程碑已到、停留已满才走；走完一个，下一个重新计时。
 *   后面的里程碑早就到了也没用——它们排队，等下一次「停留到时」再依次显示。
 */
export function reduceStageQueue(
  state: StageQueueState, event: StageQueueEvent, minStageMs: number,
): StageQueueTransition {
  const stageCount = state.arrived.length;
  const arrived = [...state.arrived];
  if (event.type === 'milestone') arrived[event.stage] = true;
  const before = state.current;
  let current = before;
  let currentSince = state.currentSince;
  if (minStageMs > 0) {
    if (current < stageCount && arrived[current] && event.now - currentSince >= minStageMs) {
      current += 1;
      currentSince = event.now;
    }
  } else {
    while (current < stageCount && arrived[current]) current += 1;
    currentSince = event.now;
  }
  let dwellRemainingMs: number | null = null;
  if (minStageMs > 0 && current < stageCount && arrived[current]) {
    const remaining = minStageMs - (event.now - currentSince);
    if (remaining > 0) dwellRemainingMs = remaining;
  }
  return {
    state: { current, arrived, currentSince },
    advanced: current - before,
    dwellRemainingMs,
    completed: current === stageCount && before < stageCount,
  };
}

// ── 节奏设置 ───────────────────────────────────────────────────────────────────

export interface StartupPacing {
  readonly minStageMs: number;
  readonly holdMs: number;
}

/**
 * 审图用放慢档（仅开发构建，查询参数 parkStartupPace）：“slow”＝每个阶段约 700 ms，也可以直接给毫秒数
 * （200–6000）。放慢时 100% 之后的停留按 0.75 倍跟着放长，好把「进度到 100%」那一帧拍下来。
 * 生产构建、测试模式与不带参数时都是 null。
 */
export function startupReviewPaceMs(): number | null {
  const dev = typeof import.meta.env !== 'undefined' && import.meta.env.DEV;
  if (!dev || typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('parkStartupPace');
  if (raw == null) return null;
  if (raw === 'slow') return STARTUP_STAGE_DWELL_SLOW_MS;
  const ms = Number(raw);
  return Number.isFinite(ms) && ms >= 200 && ms <= 6000 ? Math.round(ms) : null;
}

/**
 * 节奏：测试模式不停留、不排队；否则每个阶段至少停留 STARTUP_STAGE_DWELL_MS。开发构建带 ?parkStartupPace=slow
 * 时放慢（仅供审图：生产构建与测试模式都不受它影响）。
 */
export function resolveStartupPacing(testMode: boolean): StartupPacing {
  if (testMode) return { minStageMs: 0, holdMs: STARTUP_HOLD_MS };
  const review = startupReviewPaceMs();
  if (review != null) return { minStageMs: review, holdMs: Math.round(review * 0.75) };
  return { minStageMs: STARTUP_STAGE_DWELL_MS, holdMs: STARTUP_HOLD_MS };
}

// ── 订阅源 ─────────────────────────────────────────────────────────────────────

/** 请求「绘制过一次」的通知，返回取消函数。浏览器里是 rAF 之后排一个宏任务：样式提交、绘制之后才轮到它。 */
export type RequestPaint = (painted: () => void) => () => void;

const browserRequestPaint: RequestPaint = (painted) => {
  if (typeof requestAnimationFrame !== 'function') {
    const timer = setTimeout(painted, 0);
    return () => clearTimeout(timer);
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  const frame = requestAnimationFrame(() => {
    timer = setTimeout(painted, 0);
  });
  return () => {
    cancelAnimationFrame(frame);
    if (timer !== undefined) clearTimeout(timer);
  };
};

export interface StartupProgressOptions extends StartupPacing {
  now?: () => number;
  requestPaint?: RequestPaint;
}

export interface StartupProgress {
  getSnapshot(): StartupSnapshot;
  subscribe(listener: () => void): () => void;
  /**
   * 加载层是否已结束。给 useSyncExternalStore 当快照用（布尔值，只在结束时变一次）：父组件据此把加载层
   * 组件从树上摘掉——组件必须真的卸载，它才会在卸载时通知 whenRemoved。
   */
  isDone(): boolean;
  /** 某阶段的真实工作完成（里程碑到达）。重复报告同一阶段没有影响。 */
  milestone(stage: StartupStageId): void;
  /**
   * 某阶段的重活开始之前调用：等它的文案显示出来并绘制过一次再继续。真实模式下显示还排在前面时等排队；
   * 测试模式除 scene（启动前的那一次绘制）外立即继续。加载层已撤时也立即继续。
   */
  enter(stage: StartupStageId): Promise<void>;
  /**
   * 测试模式的收尾：不走出场过渡，加载层立即撤出 DOM；返回的 Promise 在它离开 DOM 之后结束。
   * 真实模式不用它——进度到 100% 后自己走「停留 → 淡出」。
   */
  finishNow(): Promise<void>;
  /** 加载层已经从 DOM 移除（界面组件卸载时通知）；之后 whenRemoved 结束。 */
  notifyRemoved(): void;
  /** 退场动画播完（界面组件通知）：加载层可以撤出 DOM。 */
  notifyLeft(): void;
  /** 出错：不等任何过渡，立即撤层，把提示露出来。 */
  dismiss(): void;
  /** 加载层离开 DOM 之后结束；界面已卸载时由它通知。 */
  whenRemoved: Promise<void>;
  /**
   * 取消在途的让出与定时器（挂载被撤销、或界面卸载时调用）。之后仍可继续用：StrictMode 双挂载下
   * 同一份数据会被第二次挂载接着用。
   */
  cancelPending(): void;
}

/** performance 打点（名字统一以 park:startup: 开头，量测脚本据此取时间）。 */
const mark = (name: string): void => {
  performance.mark(`park:startup:${name}`);
};

export function createStartupProgress(options: StartupProgressOptions): StartupProgress {
  const { minStageMs, holdMs } = options;
  const now = options.now ?? (() => performance.now());
  const requestPaint = options.requestPaint ?? browserRequestPaint;
  const stageCount = STARTUP_STAGES.length;
  const stageIndex = (stage: StartupStageId): number => STARTUP_STAGES.findIndex((entry) => entry.id === stage);
  const entered = new Set<number>();

  let queue = initialStageQueue(stageCount, now());
  let phase: StartupPhase = 'loading';
  /** 当前显示的阶段是否已经绘制过一次（每次推进后重新算）。 */
  let painted = false;
  let snapshot = buildSnapshot();
  const listeners = new Set<() => void>();
  const waiters: Array<{ index: number; resolve: () => void }> = [];
  let dwellTimer: ReturnType<typeof setTimeout> | undefined;
  let holdTimer: ReturnType<typeof setTimeout> | undefined;
  let cancelPaint: (() => void) | undefined;
  let resolveRemoved!: () => void;
  const removed = new Promise<void>((resolve) => { resolveRemoved = resolve; });

  function buildSnapshot(): StartupSnapshot {
    return {
      phase,
      current: queue.current,
      done: Array.from({ length: stageCount }, (_, index) => index < queue.current),
      progress: queue.current / stageCount,
    };
  }

  const publish = (): void => {
    snapshot = buildSnapshot();
    for (const listener of listeners) listener();
  };

  const clearTimers = (): void => {
    clearTimeout(dwellTimer);
    clearTimeout(holdTimer);
    dwellTimer = undefined;
    holdTimer = undefined;
  };

  const resolveWaiters = (): void => {
    const pending = waiters.splice(0);
    for (const waiter of pending) waiter.resolve();
  };

  /** 有工作侧的人在等某个阶段显示出来：够得着了就放行，够不着先等排队，差一次绘制就排一次。 */
  const drain = (): void => {
    if (phase === 'done') {
      resolveWaiters();
      return;
    }
    for (let index = waiters.length - 1; index >= 0; index -= 1) {
      const waiter = waiters[index]!;
      if (queue.current < waiter.index) continue;
      if (!painted) {
        if (!cancelPaint) {
          cancelPaint = requestPaint(() => {
            cancelPaint = undefined;
            painted = true;
            drain();
          });
        }
        continue;
      }
      waiters.splice(index, 1);
      waiter.resolve();
    }
  };

  const finish = (): void => {
    clearTimers();
    cancelPaint?.();
    cancelPaint = undefined;
    phase = 'done';
    resolveWaiters();
    publish();
  };

  /** 进度到 100%：测试模式立即撤层；真实模式停一会儿再淡出。 */
  const complete = (): void => {
    mark('full');
    if (minStageMs <= 0) {
      finish();
      return;
    }
    holdTimer = setTimeout(() => {
      holdTimer = undefined;
      if (phase !== 'loading') return;
      mark('leaving');
      phase = 'leaving';
      publish();
    }, holdMs);
  };

  const advance = (event: StageQueueEvent): void => {
    if (phase !== 'loading') return;
    const before = queue.current;
    const transition = reduceStageQueue(queue, event, minStageMs);
    queue = transition.state;
    if (queue.current !== before) {
      painted = false;
      publish();
      drain();
    }
    if (transition.dwellRemainingMs != null && dwellTimer === undefined && phase === 'loading') {
      dwellTimer = setTimeout(() => {
        dwellTimer = undefined;
        advance({ type: 'dwell-elapsed', now: now() });
      }, transition.dwellRemainingMs);
    }
    if (transition.completed) complete();
  };

  return {
    getSnapshot: () => snapshot,
    isDone: () => phase === 'done',
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    milestone: (stage) => {
      if (phase !== 'loading') return;
      const index = stageIndex(stage);
      if (queue.arrived[index]) return;
      mark(stage);
      advance({ type: 'milestone', stage: index, now: now() });
    },
    enter: (stage) => {
      const index = stageIndex(stage);
      if (!entered.has(index)) {
        entered.add(index);
        mark(`enter:${stage}`);
      }
      // 测试模式不排队：除启动前那一次绘制（scene）外立即继续。
      if (phase === 'done' || (minStageMs <= 0 && index > 0)) return Promise.resolve();
      return new Promise<void>((resolve) => {
        waiters.push({ index, resolve });
        drain();
      });
    },
    finishNow: () => {
      if (phase !== 'done') finish();
      return removed;
    },
    notifyRemoved: () => {
      // StrictMode 双挂载会在挂载时模拟一次卸载：那时加载层还在（phase 不是 done），不算撤出，也不打点。
      if (phase !== 'done') return;
      mark('removed');
      resolveRemoved();
      try {
        performance.measure('park:startup:settle', 'park:startup:first-frame', 'park:startup:removed');
      } catch {
        // 起点打点不在（不是经首帧挂点撤的层）就不量。
      }
    },
    notifyLeft: () => {
      if (phase === 'leaving') finish();
    },
    dismiss: () => {
      if (phase !== 'done') finish();
    },
    whenRemoved: removed,
    cancelPending: () => {
      clearTimers();
      cancelPaint?.();
      cancelPaint = undefined;
      resolveWaiters();
    },
  };
}
