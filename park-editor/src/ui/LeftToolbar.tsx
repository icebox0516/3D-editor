import { useEditorStore, type ToolId } from '../state/editorStore';

const tools: Array<{ id: ToolId; label: string }> = [
  { id: 'select', label: '选择' },
  { id: 'pan', label: '平移' },
  { id: 'draw-region', label: '绘制区域' },
  { id: 'draw-path', label: '绘制道路' },
];

export function LeftToolbar() {
  const tool = useEditorStore((state) => state.tool);
  const sceneOpen = useEditorStore((state) => state.ui.sceneOpen);
  const assetsOpen = useEditorStore((state) => state.ui.assetsOpen);
  const setTool = useEditorStore((state) => state.setTool);
  const togglePanel = useEditorStore((state) => state.togglePanel);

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
      <span className="toolbar-spacer" />
      <button type="button" aria-pressed={sceneOpen} onClick={() => togglePanel('sceneOpen')}>场景／图层</button>
      <button type="button" aria-pressed={assetsOpen} onClick={() => togglePanel('assetsOpen')}>资产库</button>
    </nav>
  );
}
