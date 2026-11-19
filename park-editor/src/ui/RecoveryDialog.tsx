import { useEffect, useRef } from 'react';
import type { RecoveryRecord } from '../persistence/recoveryDb';

interface RecoveryDialogProps {
  record: RecoveryRecord;
  /** 该项目最近显式保存时间；null 表示无法可靠比较（仍由用户选择）。 */
  lastSavedAt: number | null;
  onRestore(): void;
  onIgnore(): void;
}

function formatSavedAt(savedAt: number): string {
  return new Date(savedAt).toLocaleString(undefined, {
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
}

/**
 * 启动恢复选择对话框（计划 Task 10 Step 3/4）：
 * - 展示恢复记录的项目名、恢复时间，以及与最近显式保存的比较结论
 *   （无法可靠比较时也交由用户选择，不自动消失）；
 * - 「恢复」使用记录自己的项目 ID 替换当前项目；「忽略」只删除该记录，
 *   两者都不写任何文件；
 * - 键盘可达：打开时聚焦「恢复」，Tab/Shift+Tab 在按钮间循环；
 *   刻意不监听 Esc——Esc 不代替用户选择，backdrop 点击同样不关闭。
 */
export function RecoveryDialog({ record, lastSavedAt, onRestore, onIgnore }: RecoveryDialogProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const restoreRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    restoreRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      const focusable = Array.from(dialog?.querySelectorAll<HTMLButtonElement>('button:not([disabled])') ?? []);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0]!;
      const last = focusable.at(-1)!;
      const active = document.activeElement;
      if (!dialog?.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const comparison = lastSavedAt === null
    ? '无法与最近一次显式保存比较，请自行确认。'
    : record.savedAt > lastSavedAt
      ? '该恢复点晚于最近一次显式保存，可能包含未保存的修改。'
      : '该恢复点不晚于最近一次显式保存。';

  return (
    <div className="help-backdrop" data-testid="recovery-backdrop">
      <section
        ref={dialogRef}
        className="help-dialog recovery-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="recovery-title"
        data-testid="recovery-dialog"
      >
        <h2 id="recovery-title">发现未保存的恢复点</h2>
        <p className="recovery-hint">检测到上次编辑的自动保存记录，可以选择恢复或忽略（忽略只删除该记录，不写任何文件）。</p>
        <dl className="shortcut-list recovery-record">
          <div><dt>项目</dt><dd data-testid="recovery-project-name">{record.project.name}</dd></div>
          <div><dt>恢复时间</dt><dd data-testid="recovery-saved-at">{formatSavedAt(record.savedAt)}</dd></div>
          <div><dt>与显式保存比较</dt><dd>{comparison}</dd></div>
        </dl>
        <div className="recovery-actions">
          <button ref={restoreRef} type="button" data-testid="recovery-restore" onClick={onRestore}>恢复</button>
          <button type="button" data-testid="recovery-ignore" onClick={onIgnore}>忽略</button>
        </div>
      </section>
    </div>
  );
}
