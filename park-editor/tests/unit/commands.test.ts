import { expect, it } from 'vitest';
import { applyCommand, coalesceCommands, type SemanticCommand } from '../../src/domain/commands';
import { createDefaultProject } from '../../src/domain/project';

const rename: SemanticCommand = {
  id: 'cmd-1', label: '修改项目名称', scope: { kind: 'project' }, coalesceKey: 'rename:park-test',
  patches: [{ path: ['name'], before: '未命名园区', after: '湖滨公园' }],
};

it('applies and undoes patches without mutating the source', () => {
  const source = createDefaultProject('park-test');
  const changed = applyCommand(source, rename, 'redo');
  expect(changed.name).toBe('湖滨公园');
  expect(source.name).toBe('未命名园区');
  expect(applyCommand(changed, rename, 'undo').name).toBe('未命名园区');
});

it('coalesces a continuous rename into first-before and last-after', () => {
  const next = { ...rename, id: 'cmd-2', patches: [{ path: ['name'] as const, before: '湖滨公园', after: ' final ' }] };
  expect(coalesceCommands(rename, next)?.patches[0]).toEqual({ path: ['name'], before: '未命名园区', after: ' final ' });
});

it('rejects unsafe patch paths', () => {
  const unsafe = { ...rename, patches: [{ path: ['__proto__', 'polluted'], before: undefined, after: true }] };
  expect(() => applyCommand(createDefaultProject('park-test'), unsafe, 'redo')).toThrow('Unsafe patch path');
});

it('adds and removes array entries without leaving undefined holes', () => {
  const source = createDefaultProject('park-test');
  const region = { id: 'r1', kind: 'region', name: '花坛', outline: [], category: null, preset: null,
    params: { density: 1, height: 0.18 }, seed: 1, layerId: 'layer-regions' } as const;
  const create: SemanticCommand = { id: 'create-r1', label: '绘制区域', scope: { kind: 'region', id: 'r1' },
    patches: [{ path: ['regions', 0], before: undefined, after: region }] };
  const created = applyCommand(source, create, 'redo');
  expect(created.regions).toEqual([region]);
  expect(applyCommand(created, create, 'undo').regions).toEqual([]);
  const remove: SemanticCommand = { id: 'remove-r1', label: '删除区域', scope: { kind: 'region', id: 'r1' },
    patches: [{ path: ['regions', 0], before: region, after: undefined }] };
  expect(applyCommand(created, remove, 'redo').regions).toEqual([]);
  expect(applyCommand(applyCommand(created, remove, 'redo'), remove, 'undo').regions).toEqual([region]);
});

function makeRegion(id: string) {
  return {
    id, kind: 'region' as const, name: id, outline: [], category: null, preset: null,
    params: { density: 1, height: 0.18 }, seed: 1, layerId: 'layer-regions',
  };
}

function projectWithRegions(ids: string[]) {
  return { ...createDefaultProject('array-test'), regions: ids.map(makeRegion) };
}

function regionIds(project: { regions: ReadonlyArray<{ id: string }> }): string[] {
  return project.regions.map((region) => region.id);
}

function arrayCommand(id: string, patches: SemanticCommand['patches']): SemanticCommand {
  return { id, label: id, scope: { kind: 'project' }, patches };
}

it.each([
  { index: 0, remaining: ['B', 'C'] },
  { index: 1, remaining: ['A', 'C'] },
  { index: 2, remaining: ['A', 'B'] },
])('round-trips deletion of the array entry at index $index', ({ index, remaining }) => {
  const source = projectWithRegions(['A', 'B', 'C']);
  const remove = arrayCommand(`remove-${index}`, [{
    path: ['regions', index], before: source.regions[index], after: undefined,
  }]);

  const changed = applyCommand(source, remove, 'redo');
  expect(regionIds(changed)).toEqual(remaining);
  const restored = applyCommand(changed, remove, 'undo');
  expect(regionIds(restored)).toEqual(['A', 'B', 'C']);
  expect(applyCommand(restored, remove, 'redo').regions).toEqual(changed.regions);
});

it.each([
  { index: 0, expected: ['X', 'A', 'B'] },
  { index: 1, expected: ['A', 'X', 'B'] },
  { index: 2, expected: ['A', 'B', 'X'] },
])('round-trips insertion at an occupied or final array index $index', ({ index, expected }) => {
  const source = projectWithRegions(['A', 'B']);
  const create = arrayCommand(`insert-${index}`, [{
    path: ['regions', index], before: undefined, after: makeRegion('X'),
  }]);

  const changed = applyCommand(source, create, 'redo');
  expect(regionIds(changed)).toEqual(expected);
  const restored = applyCommand(changed, create, 'undo');
  expect(regionIds(restored)).toEqual(['A', 'B']);
  expect(applyCommand(restored, create, 'redo').regions).toEqual(changed.regions);
});

it('uses assignment rather than insertion for an array entry replacement', () => {
  const source = projectWithRegions(['A', 'B', 'C']);
  const replace = arrayCommand('replace', [{
    path: ['regions', 1], before: source.regions[1], after: makeRegion('X'),
  }]);

  const changed = applyCommand(source, replace, 'redo');
  expect(regionIds(changed)).toEqual(['A', 'X', 'C']);
  expect(regionIds(applyCommand(changed, replace, 'undo'))).toEqual(['A', 'B', 'C']);
});

it.each([{ order: [0, 1] }, { order: [1, 0] }])(
  'round-trips compound array creation with patch order $order',
  ({ order }) => {
    const source = projectWithRegions([]);
    const entries = [
      { path: ['regions', 0] as const, before: undefined, after: makeRegion('A') },
      { path: ['regions', 1] as const, before: undefined, after: makeRegion('B') },
    ];
    const create = arrayCommand('compound-create', order.map((index) => entries[index]!));

    const changed = applyCommand(source, create, 'redo');
    expect(regionIds(changed)).toEqual(['A', 'B']);
    const restored = applyCommand(changed, create, 'undo');
    expect(regionIds(restored)).toEqual([]);
    expect(applyCommand(restored, create, 'redo').regions).toEqual(changed.regions);
  },
);

it.each([{ order: [0, 1] }, { order: [1, 0] }])(
  'round-trips compound array deletion with patch order $order',
  ({ order }) => {
    const source = projectWithRegions(['A', 'B', 'C']);
    const entries = [
      { path: ['regions', 0] as const, before: source.regions[0], after: undefined },
      { path: ['regions', 1] as const, before: source.regions[1], after: undefined },
    ];
    const remove = arrayCommand('compound-delete', order.map((index) => entries[index]!));

    const changed = applyCommand(source, remove, 'redo');
    expect(regionIds(changed)).toEqual(['C']);
    const restored = applyCommand(changed, remove, 'undo');
    expect(regionIds(restored)).toEqual(['A', 'B', 'C']);
    expect(applyCommand(restored, remove, 'redo').regions).toEqual(changed.regions);
  },
);

it.each([{ order: [0, 1, 2] }, { order: [2, 1, 0] }])(
  'round-trips interleaved delete, rename, delete with patch order $order',
  ({ order }) => {
    const source = projectWithRegions(['A', 'B', 'C']);
    const entries = [
      { path: ['regions', 0] as const, before: source.regions[0], after: undefined },
      { path: ['name'] as const, before: source.name, after: 'Renamed park' },
      { path: ['regions', 1] as const, before: source.regions[1], after: undefined },
    ];
    const command = arrayCommand('interleaved-delete', order.map((index) => entries[index]!));

    const changed = applyCommand(source, command, 'redo');
    expect(regionIds(changed)).toEqual(['C']);
    expect(changed.name).toBe('Renamed park');
    const restored = applyCommand(changed, command, 'undo');
    expect(restored).toEqual(source);
    expect(applyCommand(restored, command, 'redo')).toEqual(changed);
  },
);

it.each([{ order: [0, 1, 2] }, { order: [2, 1, 0] }])(
  'round-trips interleaved creation in a non-empty array with patch order $order',
  ({ order }) => {
    const source = projectWithRegions(['A', 'D']);
    const entries = [
      { path: ['regions', 1] as const, before: undefined, after: makeRegion('B') },
      { path: ['name'] as const, before: source.name, after: 'Renamed park' },
      { path: ['regions', 2] as const, before: undefined, after: makeRegion('C') },
    ];
    const command = arrayCommand('interleaved-create', order.map((index) => entries[index]!));

    const changed = applyCommand(source, command, 'redo');
    expect(regionIds(changed)).toEqual(['A', 'B', 'C', 'D']);
    expect(changed.name).toBe('Renamed park');
    const restored = applyCommand(changed, command, 'undo');
    expect(restored).toEqual(source);
    expect(applyCommand(restored, command, 'redo')).toEqual(changed);
  },
);
