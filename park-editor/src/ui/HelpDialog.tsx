import { useEffect, useRef } from 'react';

interface HelpDialogProps {
  onClose: () => void;
}

const focusableSelector = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export function HelpDialog({ onClose }: HelpDialogProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const dialog = dialogRef.current;
      const focusable = Array.from(dialog?.querySelectorAll<HTMLElement>(focusableSelector) ?? []);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0]!;
      const last = focusable.at(-1)!;
      if (!dialog?.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <div className="help-backdrop">
      <section ref={dialogRef} className="help-dialog" role="dialog" aria-modal="true" aria-labelledby="help-title">
        <h2 id="help-title">快捷键与关于</h2>
        <dl className="shortcut-list">
          <div><dt>撤销</dt><dd><kbd>Ctrl/Cmd+Z</kbd></dd></div>
          <div><dt>重做</dt><dd><kbd>Ctrl/Cmd+Shift+Z</kbd></dd></div>
          <div><dt>重做</dt><dd><kbd>Ctrl/Cmd+Y</kbd></dd></div>
          <div><dt>关闭对话框</dt><dd><kbd>Esc</kbd></dd></div>
          <div><dt>循环焦点</dt><dd><kbd>Tab</kbd> / <kbd>Shift + Tab</kbd></dd></div>
        </dl>
        <div className="about-copy">
          <strong>园区快速编辑器</strong>
          <p>视口优先的石墨精准创作台 · 阶段 0</p>
        </div>
        <button ref={closeRef} type="button" className="dialog-close" onClick={onClose}>关闭</button>
      </section>
    </div>
  );
}
