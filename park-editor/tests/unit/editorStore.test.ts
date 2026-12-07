import { beforeEach, describe, expect, it } from 'vitest';
import { useEditorStore } from '../../src/state/editorStore';
import {
  cameraFitsSite, computeSiteCameraPose, createDefaultProject, type CameraPose, type ParkProject,
} from '../../src/domain/project';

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

/**
 * setSiteDimension 一组用例的基准场地：旧默认 120×90。新项目的默认场地已是 500×500，这组用例显式
 * 钉住 120×90（「140 装得下、150 装不下」的分界线只在它上面成立），不跟着默认值走。
 * POSE_150 是 150×90 的默认机位（方案取值保留两位小数）。
 */
const DEFAULT_SITE = { width: 120, depth: 90 };
const POSE_150: CameraPose = { position: [93.30, 31.49, 115.45], target: [0, 10.50, 0] };
/** 凑近看局部的机位：120×90 的近侧两角落在相机背后，装不下。 */
const CLOSE_UP: CameraPose = { position: [12, 9, 16], target: [1, 2, 3] };

/** 场地为 120×90 的工程；机位不传就是它的默认机位。 */
const projectAtSite = (camera: CameraPose = computeSiteCameraPose(DEFAULT_SITE)): ParkProject => ({
  ...createDefaultProject('store-test'), site: { ...DEFAULT_SITE }, camera,
});

const expectPoseClose = (pose: CameraPose, expected: CameraPose, tolerance: number) => {
  for (const key of ['position', 'target'] as const) {
    pose[key].forEach((value, axis) => {
      expect(Math.abs(value - expected[key][axis])).toBeLessThan(tolerance);
    });
  }
};

describe('setSiteDimension', () => {
  // 每条用例前显式复位成 120×90 的工程（机位是它的默认机位），下面的既有断言一条不动。
  beforeEach(() => {
    useEditorStore.getState().reset(projectAtSite());
  });

  it('keeps the camera while the site still fits and moves it in the same command once it does not', () => {
    const initial = useEditorStore.getState().project.camera;
    useEditorStore.getState().setSiteDimension('width', 140);
    let state = useEditorStore.getState();
    expect(state.project.site).toEqual({ width: 140, depth: 90 });
    expect(state.project.camera).toEqual(initial);
    expect(state.undoStack).toHaveLength(1);
    expect(state.undoStack[0]?.patches).toEqual([{ path: ['site', 'width'], before: 120, after: 140 }]);

    // 140 装得下、150 装不下：尺寸补丁后追加机位补丁，值就是按新尺寸算的默认机位。
    useEditorStore.getState().setSiteDimension('width', 150);
    state = useEditorStore.getState();
    expect(state.project.site).toEqual({ width: 150, depth: 90 });
    expectPoseClose(state.project.camera, POSE_150, 0.01);
    expect(state.project.camera).toEqual(computeSiteCameraPose({ width: 150, depth: 90 }));
    expect(state.undoStack).toHaveLength(2);
    expect(state.undoStack[1]?.patches.map((patch) => patch.path)).toEqual([['site', 'width'], ['camera']]);

    // 撤销：场地与机位一起复原；重做：一起回到 150×90 的状态。
    useEditorStore.getState().undo();
    state = useEditorStore.getState();
    expect(state.project.site).toEqual({ width: 140, depth: 90 });
    expect(state.project.camera).toEqual(initial);
    useEditorStore.getState().undo();
    state = useEditorStore.getState();
    expect(state.project.site).toEqual(DEFAULT_SITE);
    expect(state.project.camera).toEqual(initial);
    useEditorStore.getState().redo();
    useEditorStore.getState().redo();
    state = useEditorStore.getState();
    expect(state.project.site).toEqual({ width: 150, depth: 90 });
    expectPoseClose(state.project.camera, POSE_150, 0.01);
  });

  it('coalesces consecutive resizes into one command that restores the camera too', () => {
    const initial = useEditorStore.getState().project.camera;
    useEditorStore.getState().setSiteDimension('width', 150);
    useEditorStore.getState().setSiteDimension('width', 250);
    const state = useEditorStore.getState();
    expect(state.undoStack).toHaveLength(1);
    expect(state.project.site).toEqual({ width: 250, depth: 90 });
    expect(state.project.camera).toEqual(computeSiteCameraPose({ width: 250, depth: 90 }));

    useEditorStore.getState().undo();
    expect(useEditorStore.getState().project.site).toEqual(DEFAULT_SITE);
    expect(useEditorStore.getState().project.camera).toEqual(initial);
  });

  it('leaves a close-up camera alone when the site grows', () => {
    useEditorStore.getState().reset(projectAtSite(CLOSE_UP));
    expect(cameraFitsSite(CLOSE_UP, DEFAULT_SITE)).toBe(false);

    useEditorStore.getState().setSiteDimension('width', 300);
    const state = useEditorStore.getState();
    expect(state.project.site).toEqual({ width: 300, depth: 90 });
    expect(state.project.camera).toEqual(CLOSE_UP);
    expect(state.undoStack[0]?.patches.map((patch) => patch.path)).toEqual([['site', 'width']]);
  });

  it('leaves a close-up camera alone when the site shrinks', () => {
    useEditorStore.getState().reset(projectAtSite(CLOSE_UP));
    expect(cameraFitsSite(CLOSE_UP, DEFAULT_SITE)).toBe(false);

    useEditorStore.getState().setSiteDimension('depth', 10);
    const state = useEditorStore.getState();
    expect(state.project.site).toEqual({ width: 120, depth: 10 });
    expect(state.project.camera).toEqual(CLOSE_UP);
    expect(state.undoStack[0]?.patches.map((patch) => patch.path)).toEqual([['site', 'depth']]);
  });

  it('commits only the size patch while a dimension is not a finite positive number', () => {
    const initial = useEditorStore.getState().project.camera;
    for (const bad of [Number.NaN, 0, -1, Number.POSITIVE_INFINITY]) {
      useEditorStore.getState().reset(projectAtSite());
      useEditorStore.getState().setSiteDimension('width', bad);
      const state = useEditorStore.getState();
      expect(state.project.site).toEqual({ width: bad, depth: 90 });
      expect(state.project.camera).toEqual(initial);
      expect(state.undoStack).toHaveLength(1);
      expect(state.undoStack[0]?.patches).toEqual([{ path: ['site', 'width'], before: 120, after: bad }]);
    }
  });
});

describe('setGroundPreset', () => {
  // 每条用例前复位成默认工程：它的默认地面是混凝土大板（concrete-slab）。
  beforeEach(() => {
    useEditorStore.getState().reset(createDefaultProject('store-test'));
  });

  it('switches the ground preset as one undoable command and restores it on undo', () => {
    const initial = useEditorStore.getState();
    expect(initial.project.ground).toEqual({ preset: 'concrete-slab', seed: 1001 });

    useEditorStore.getState().setGroundPreset('granite-paver');
    const switched = useEditorStore.getState();
    expect(switched.project.ground).toEqual({ preset: 'granite-paver', seed: 1001 });
    expect(switched.revision).toBe(initial.revision + 1);
    expect(switched.undoStack).toHaveLength(1);
    expect(switched.undoStack[0]).toMatchObject({ label: '切换地面', scope: { kind: 'project' } });
    expect(switched.undoStack[0]?.patches).toEqual([
      { path: ['ground', 'preset'], before: 'concrete-slab', after: 'granite-paver' },
    ]);
    // 只动地面预设：场地的其余设置照旧。
    expect(switched.project.site).toEqual(initial.project.site);
    expect(switched.project.grid).toEqual(initial.project.grid);

    useEditorStore.getState().undo();
    expect(useEditorStore.getState().project.ground).toEqual({ preset: 'concrete-slab', seed: 1001 });
    useEditorStore.getState().redo();
    expect(useEditorStore.getState().project.ground.preset).toBe('granite-paver');
  });

  it('walks back to the lawn and on through every preset in the table, one history entry per switch', () => {
    for (const preset of ['maintained-lawn', 'permeable-brick', 'asphalt']) {
      useEditorStore.getState().setGroundPreset(preset);
      expect(useEditorStore.getState().project.ground.preset, preset).toBe(preset);
    }
    expect(useEditorStore.getState().undoStack).toHaveLength(3);
    for (const expected of ['permeable-brick', 'maintained-lawn', 'concrete-slab']) {
      useEditorStore.getState().undo();
      expect(useEditorStore.getState().project.ground.preset, expected).toBe(expected);
    }
  });

  it('ignores a value that is not a ground preset without touching the project, revision or history', () => {
    const before = useEditorStore.getState();
    // 'gold' 不是任何预设；'permeable-paver' 是道路预设、'natural-meadow' 是草地区域预设，都不是地面预设。
    for (const bad of ['gold', 'permeable-paver', 'natural-meadow']) {
      useEditorStore.getState().setGroundPreset(bad);
      const after = useEditorStore.getState();
      expect(after.project.ground.preset, bad).toBe('concrete-slab');
      expect(after.revision, bad).toBe(before.revision);
      expect(after.undoStack, bad).toBe(before.undoStack);
      expect(after.redoStack, bad).toBe(before.redoStack);
    }
  });
});
