import { useState } from 'react';
import { Viewport } from './runtime/Viewport';
import { useEditorStore } from './state/editorStore';
import { ContextPanel } from './ui/ContextPanel';
import { Drawers } from './ui/Drawers';
import { HelpDialog } from './ui/HelpDialog';
import { LeftToolbar } from './ui/LeftToolbar';
import { StatusBar } from './ui/StatusBar';
import { TopBar } from './ui/TopBar';
import { useKeyboardShortcuts } from './ui/useKeyboardShortcuts';

export default function App() {
  const pure3d = useEditorStore((state) => state.ui.pure3d);
  const rightCollapsed = useEditorStore((state) => state.ui.rightCollapsed);
  const [helpOpen, setHelpOpen] = useState(false);
  useKeyboardShortcuts();
  const className = `app${pure3d ? ' pure3d' : ''}${rightCollapsed ? ' right-collapsed' : ''}`;

  return (
    <div className={className}>
      <TopBar onHelp={() => setHelpOpen(true)} />
      <LeftToolbar />
      <main className="viewport-shell">
        <div data-testid="viewport" id="viewport"><Viewport /></div>
      </main>
      <ContextPanel />
      <Drawers />
      <StatusBar />
      {helpOpen && <HelpDialog onClose={() => setHelpOpen(false)} />}
    </div>
  );
}
