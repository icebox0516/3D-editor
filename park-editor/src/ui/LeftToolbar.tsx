import { useEditorStore, type ToolId } from '../state/editorStore';

const tools: Array<{ id: ToolId; label: string }> = [
  { id: 'select', label: '选择' },
  { id: 'pan', label: '平移' },
  { id: 'draw-region', label: '绘制区域' },
  { id: 'draw-path', label: '绘制道路' },
];

/** 左工具栏（计划 Task 1）：只承载工具；场景树收进右栏、资产库停靠底部。 */
export function LeftToolbar() {
  const tool = useEditorStore((state) => state.tool);
  const setTool = useEditorStore((state) => state.setTool);

  return (
    <nav className="left-toolbar" aria-label="工具栏">
      {tools.map((item) => (
        <button
          type="button"
          key={item.id}
          aria-pressed={tool === item.id}
          onClick={() => setTool(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
