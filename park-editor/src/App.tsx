import { useState } from 'react';
import { Viewport } from './runtime/Viewport';
import { useEditorStore } from './state/editorStore';
import { AssetLibrary } from './ui/AssetLibrary';
import { ContextPanel } from './ui/ContextPanel';
import { HelpDialog } from './ui/HelpDialog';
import { LeftToolbar } from './ui/LeftToolbar';
import { SceneTree } from './ui/SceneTree';
import { StatusBar } from './ui/StatusBar';
import { TopBar } from './ui/TopBar';
import { useKeyboardShortcuts } from './ui/useKeyboardShortcuts';

/**
 * 三区停靠布局（N027 / 计划 Task 1）：
 * 顶栏 / 左工具栏 /（视口＋右栏〔上场景树 40%、下上下文 60%，各自可折叠〕）/
 * 底部资产库（展开约 280px、可折叠成窄条）/ 状态栏。pure3d 隐藏全部 UI。
 */
export default function App() {
  const pure3d = useEditorStore((state) => state.ui.pure3d);
  const layout = useEditorStore((state) => state.ui.layout);
  const toggleLayoutPanel = useEditorStore((state) => state.toggleLayoutPanel);
  const [helpOpen, setHelpOpen] = useState(false);
  useKeyboardShortcuts();
  const className = pure3d ? 'app pure3d' : 'app';
  const rightDockClassName = [
    'right-dock',
    layout.sceneTreeCollapsed ? 'scene-tree-collapsed' : '',
    layout.contextCollapsed ? 'context-collapsed' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={className}>
      <TopBar onHelp={() => setHelpOpen(true)} />
      <LeftToolbar />
      <main className="viewport-shell">
        <div data-testid="viewport" id="viewport"><Viewport /></div>
      </main>
      <div className={rightDockClassName}>
        <SceneTree />
        <ContextPanel />
      </div>
      <section
        data-testid="asset-drawer"
        className={layout.assetLibraryCollapsed
          ? 'asset-library-dock collapsed'
          : 'asset-library-dock'}
        aria-label="资产库"
      >
        <header className="pane-header">
          <h2>资产库</h2>
          <button
            type="button"
            aria-label={layout.assetLibraryCollapsed ? '展开资产库' : '收起资产库'}
            onClick={() => toggleLayoutPanel('assetLibraryCollapsed')}
          >
            {layout.assetLibraryCollapsed ? '展开' : '收起'}
          </button>
        </header>
        {!layout.assetLibraryCollapsed && <AssetLibrary />}
      </section>
      <StatusBar />
      {helpOpen && <HelpDialog onClose={() => setHelpOpen(false)} />}
    </div>
  );
}
