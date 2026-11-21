import { beforeEach, expect, it } from 'vitest';
import { useEditorStore } from '../../src/state/editorStore';
import { createDefaultProject } from '../../src/domain/project';

beforeEach(() => {
  useEditorStore.getState().reset(createDefaultProject('store-test'));
  useEditorStore.setState({
    selection: null,
    ui: {
      layout: { sceneTreeCollapsed: false, contextCollapsed: false, assetLibraryCollapsed: false },
      pure3d: false,
    },
  });
});
it('executes, undoes and redoes a semantic rename', () => {
  const store = useEditorStore.getState();
  store.renameProject('中央公园');
  expect(useEditorStore.getState().project.name).toBe('中央公园');
  useEditorStore.getState().undo();
  expect(useEditorStore.getState().project.name).toBe('未命名园区');
  useEditorStore.getState().redo();
  expect(useEditorStore.getState().project.name).toBe('中央公园');
});
it('clears redo after a new branch and keeps panels manually controlled', () => {
  const store = useEditorStore.getState();
  store.renameProject('A'); store.undo(); store.renameProject('B');
  expect(useEditorStore.getState().redoStack).toHaveLength(0);
  useEditorStore.getState().toggleLayoutPanel('contextCollapsed');
  expect(useEditorStore.getState().ui.layout.contextCollapsed).toBe(true);
});

it('tracks revision through history and ignores empty undo/redo no-ops', () => {
  const initial = useEditorStore.getState();
  initial.undo();
  initial.redo();
  expect(useEditorStore.getState().revision).toBe(0);
  expect(useEditorStore.getState().project).toBe(initial.project);

  useEditorStore.getState().renameProject('中央公园');
  expect(useEditorStore.getState().revision).toBe(1);
  useEditorStore.getState().undo();
  expect(useEditorStore.getState().revision).toBe(2);
  useEditorStore.getState().redo();
  expect(useEditorStore.getState().revision).toBe(3);
});

it('resets project history and transient state while preserving manual view preferences', () => {
  const store = useEditorStore.getState();
  store.renameProject('A');
  store.undo();
  store.setTool('draw-region');
  store.toggleLayoutPanel('contextCollapsed');
  store.toggleLayoutPanel('sceneTreeCollapsed');
  store.toggleLayoutPanel('assetLibraryCollapsed');
  store.togglePanel('pure3d');
  useEditorStore.setState({ selection: { kind: 'region', id: 'r1' } });
  const replacement = createDefaultProject('replacement');

  useEditorStore.getState().reset(replacement);

  const state = useEditorStore.getState();
  expect(state.project).toBe(replacement);
  expect(state.revision).toBe(0);
  expect(state.selection).toBeNull();
  expect(state.tool).toBe('select');
  expect(state.undoStack).toEqual([]);
  expect(state.redoStack).toEqual([]);
  expect(state.ui).toEqual({
    layout: {
      sceneTreeCollapsed: true, contextCollapsed: true, assetLibraryCollapsed: true,
    },
    pure3d: true,
  });
});

it('executes grid toggles as undoable commands', () => {
  expect(useEditorStore.getState().project.grid.visible).toBe(true);
  useEditorStore.getState().toggleGrid();
  expect(useEditorStore.getState().project.grid.visible).toBe(false);
  expect(useEditorStore.getState().revision).toBe(1);
  expect(useEditorStore.getState().undoStack).toHaveLength(1);

  useEditorStore.getState().undo();
  expect(useEditorStore.getState().project.grid.visible).toBe(true);
  useEditorStore.getState().redo();
  expect(useEditorStore.getState().project.grid.visible).toBe(false);
  expect(useEditorStore.getState().revision).toBe(3);
});

it('changes tools without touching project data, revision, or history', () => {
  const before = useEditorStore.getState();
  before.setTool('draw-path');
  const after = useEditorStore.getState();
  expect(after.tool).toBe('draw-path');
  expect(after.project).toBe(before.project);
  expect(after.revision).toBe(before.revision);
  expect(after.undoStack).toBe(before.undoStack);
  expect(after.redoStack).toBe(before.redoStack);
});

it('coalesces consecutive store renames into one reversible history entry', () => {
  useEditorStore.getState().renameProject('A');
  useEditorStore.getState().renameProject('B');

  const state = useEditorStore.getState();
  expect(state.project.name).toBe('B');
  expect(state.revision).toBe(2);
  expect(state.undoStack).toHaveLength(1);
  expect(state.undoStack[0]?.patches).toEqual([{
    path: ['name'], before: '未命名园区', after: 'B',
  }]);

  useEditorStore.getState().undo();
  expect(useEditorStore.getState().project.name).toBe('未命名园区');
  useEditorStore.getState().redo();
  expect(useEditorStore.getState().project.name).toBe('B');
});
