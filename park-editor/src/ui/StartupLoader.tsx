import { useLayoutEffect, useRef, useSyncExternalStore, type CSSProperties } from 'react';
import {
  STARTUP_LEAVE_MS, STARTUP_STAGES, type StartupProgress, type StartupSnapshot,
} from '../runtime/startupProgress';

/**
 * 三维视口的加载层（启动进度）：盖在 #viewport 上、不透明底。产品名 → 阶段清单（已完成的暗下来并打勾，
 * 当前行亮，没到的更暗）→ 细进度条（前导光点＋流光）与百分比。状态来自 StartupProgress（按阶段订阅，不走
 * editorStore）。顶栏、工具栏等外壳不归它管，照常立即可点。
 *
 * 动画只用 transform 与 opacity：同步段和首帧绘制会卡住主线程，这两个属性由合成线程推进，照常动。
 * 退场用 Web Animations API 播（不喜爱动效时时长为 0），播完才通知撤层——不留定时器，也不依赖
 * transitionend。
 *
 * 结束时由 Viewport 把本组件从树上摘掉（isDone() 变真）：组件必须真的卸载，卸载通知才会发出；组件自己
 * 渲染成 null 是不够的（那样它还挂在树上，不会卸载）。
 */

/** 进度条轨道的宽度（CSS 里按卡片内宽定死；前导光点按它平移）。 */
type TrackStyle = CSSProperties & { '--p': number };

/** 退场：整层淡出，卡片轻微缩小。返回的 Promise 在动画结束时结束。 */
function playLeave(overlay: HTMLElement, card: HTMLElement): Promise<void> {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const options: KeyframeAnimationOptions = {
    duration: still ? 0 : STARTUP_LEAVE_MS,
    easing: 'cubic-bezier(.4, 0, .2, 1)',
    fill: 'forwards',
  };
  const fade = overlay.animate([{ opacity: 1 }, { opacity: 0 }], options);
  const shrink = card.animate([{ transform: 'scale(1)' }, { transform: 'scale(0.985)' }], options);
  return Promise.all([fade.finished, shrink.finished]).then(() => undefined, () => undefined);
}

export function StartupLoader({ startup }: { startup: StartupProgress }) {
  const snapshot: StartupSnapshot = useSyncExternalStore(startup.subscribe, startup.getSnapshot, startup.getSnapshot);
  const overlay = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  // 卸载＝加载层离开 DOM：通知启动流程（base-ready 以它为准）。
  useLayoutEffect(() => () => startup.notifyRemoved(), [startup]);

  // 退场：进度走完、停留之后进入 leaving；动画播完才撤层。
  useLayoutEffect(() => {
    if (snapshot.phase !== 'leaving') return;
    const overlayNode = overlay.current;
    const cardNode = card.current;
    if (!overlayNode || !cardNode) return;
    let cancelled = false;
    void playLeave(overlayNode, cardNode).then(() => {
      if (!cancelled) startup.notifyLeft();
    });
    return () => {
      cancelled = true;
    };
  }, [snapshot.phase, startup]);

  if (snapshot.phase === 'done') return null;  const complete = snapshot.current >= STARTUP_STAGES.length;
  const trackStyle: TrackStyle = { '--p': snapshot.progress };
  return (
    <div
      ref={overlay}
      className="startup-loader"
      data-testid="startup-loader"
      data-phase={snapshot.phase}
      data-complete={complete ? 'true' : 'false'}
      role="status"
      aria-live="polite"
      aria-busy={complete ? 'false' : 'true'}
    >
      <div ref={card} className="startup-loader-card">
        <p className="startup-loader-title">园区快速编辑器</p>
        <ol className="startup-loader-stages">
          {STARTUP_STAGES.map((stage, index) => {
            const state = index < snapshot.current ? 'done' : index === snapshot.current ? 'active' : 'pending';
            return (
              <li
                key={stage.id}
                className="startup-loader-stage"
                data-state={state}
                data-stage={stage.id}
                style={{ animationDelay: `${120 + index * 45}ms` }}
              >
                <span className="startup-loader-mark" aria-hidden="true" />
                <span className="startup-loader-label">{stage.label}</span>
              </li>
            );
          })}
        </ol>
        <div className="startup-loader-meter">
          <div className="startup-loader-track" style={trackStyle}>
            <div className="startup-loader-fill" />
            <div className="startup-loader-dot" />
          </div>
          <span className="startup-loader-percent numeric" data-testid="startup-percent">
            {Math.round(snapshot.progress * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
}
