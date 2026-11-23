import { useEffect } from 'react';
import { saveProject } from '../runtime/editorRuntime';
import { useEditorStore } from '../state/editorStore';

function isEditingTarget(target: EventTarget | null): boolean {
  return target instanceof HTMLElement && (target.matches('input, textarea, select') || target.isContentEditable);
}

export function useKeyboardShortcuts() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;

      const key = event.key.toLowerCase();
      // Ctrl/Cmd+S 在输入焦点 guard 之前处理（计划 Task 9）：阻止浏览器
      // 默认保存页，输入框聚焦时也执行同一次项目保存；保存中不并发下载。
      if ((event.ctrlKey || event.metaKey) && !event.altKey && key === 's') {
        event.preventDefault();
        void saveProject();
        return;
      }

      const historyModifier = (event.ctrlKey || event.metaKey) && !event.altKey;
      const undo = historyModifier && key === 'z' && !event.shiftKey;
      const redo = historyModifier && ((key === 'z' && event.shiftKey) || (key === 'y' && !event.shiftKey));
      if (undo || redo) {
        event.preventDefault();
        if (isEditingTarget(event.target)) return;
        if (undo) useEditorStore.getState().undo();
        else useEditorStore.getState().redo();
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const state = useEditorStore.getState();
      // 输入控件与绘制草稿优先消费自己的键盘事件。
      if (!isEditingTarget(event.target) && !state.draft) {
        // Q 回到选择工具（gizmo 卸下）。
        if (key === 'q') {
          event.preventDefault();
          state.setTool('select');
          return;
        }
        // 非输入焦点下 Delete 删除当前选中对象。
        if (event.key === 'Delete' || event.key === 'Backspace') {
          if (!state.selection) return;
          event.preventDefault();
          state.deleteSelection();
          return;
        }
        // W/E/R 切换 gizmo 模式（计划 Task 2 Step 4）：对区域/路径/资产/底图选择生效；
        // 底图锁定时不进入变换（底图手势全禁）；放置预览中的 R 只旋转预览
        // （由 DrawingController 消费），此处跳过。
        const referenceLocked = state.selection?.kind === 'reference-image'
          && state.project.referenceImage?.locked === true;
        const transformable = state.tool !== 'place-asset' && state.selection && !referenceLocked;
        if (transformable) {
          if (key === 'w') {
            event.preventDefault();
            state.setTool('move');
            return;
          }
          if (key === 'e') {
            event.preventDefault();
            state.setTool('rotate');
            return;
          }
          if (key === 'r') {
            event.preventDefault();
            state.setTool('scale');
            return;
          }
        }
      }

      // Esc：工具/绘制激活时取消回选择工具（计划 Task 2 Step 3）；
      // 边线转路径预览态取消（计划 Task 10）；无活动工具时维持既有行为（pure3d 退出）。
      if (event.key !== 'Escape' || isEditingTarget(event.target)) return;
      const live = useEditorStore.getState();
      if (live.edgeReuse) {
        event.preventDefault();
        live.cancelEdgeReuse();
        return;
      }
      if (live.draft || live.tool !== 'select') {
        event.preventDefault();
        if (live.draft) live.setDraft(null);
        if (live.tool !== 'select') live.setTool('select');
      } else if (live.ui.pure3d) {
        event.preventDefault();
        live.togglePanel('pure3d');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
