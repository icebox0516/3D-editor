import type { ParkProject } from './project';

export type PatchPath = ReadonlyArray<string | number>;
export interface FieldPatch { path: PatchPath; before: unknown; after: unknown }
export interface SemanticCommand {
  id: string; label: string; coalesceKey?: string;
  scope: { kind: 'project' | 'region' | 'path' | 'asset'; id?: string };
  patches: FieldPatch[];
}
function setAtPath(target: unknown, path: PatchPath, value: unknown, replacement: boolean): void {
  if (!path.length || path.some((part) => ['__proto__', 'prototype', 'constructor'].includes(String(part)))) {
    throw new Error('Unsafe patch path');
  }
  let cursor = target as Record<string | number, unknown>;
  for (const part of path.slice(0, -1)) cursor = cursor[part] as Record<string | number, unknown>;
  const key = path.at(-1)!;
  if (Array.isArray(cursor) && typeof key === 'number') {
    if (value === undefined) cursor.splice(key, 1);
    else if (replacement) cursor[key] = value;
    else cursor.splice(key, 0, value);
  } else if (value === undefined) delete cursor[key];
  else cursor[key] = value;
}
function normalizeRedoPatches(patches: FieldPatch[]): FieldPatch[] {
  const parentRanks = new Map<string, number>();
  const decorated = patches.map((patch, order) => {
    const parent = JSON.stringify(patch.path.slice(0, -1));
    if (!parentRanks.has(parent)) parentRanks.set(parent, parentRanks.size);
    const key = patch.path.at(-1);
    const operationRank = typeof key !== 'number' || (patch.before !== undefined && patch.after !== undefined)
      ? 0
      : patch.after === undefined ? 1 : 2;
    return { patch, order, parentRank: parentRanks.get(parent)!, operationRank, key };
  });
  decorated.sort((a, b) => {
    if (a.parentRank !== b.parentRank) return a.parentRank - b.parentRank;
    if (a.operationRank !== b.operationRank) return a.operationRank - b.operationRank;
    if (a.operationRank > 0 && typeof a.key === 'number' && typeof b.key === 'number' && a.key !== b.key) {
      return a.operationRank === 1 ? b.key - a.key : a.key - b.key;
    }
    return a.order - b.order;
  });
  return decorated.map(({ patch }) => patch);
}
export function applyCommand(project: ParkProject, command: SemanticCommand, direction: 'undo' | 'redo'): ParkProject {
  const next = structuredClone(project);
  const redoPatches = normalizeRedoPatches(command.patches);
  const patches = direction === 'redo' ? redoPatches : redoPatches.reverse();
  for (const patch of patches) {
    const replacement = patch.before !== undefined && patch.after !== undefined;
    setAtPath(next, patch.path, direction === 'redo' ? patch.after : patch.before, replacement);
  }
  return next;
}
export function coalesceCommands(previous: SemanticCommand, next: SemanticCommand): SemanticCommand | null {
  if (!previous.coalesceKey || previous.coalesceKey !== next.coalesceKey) return null;
  if (previous.patches.length !== next.patches.length) return null;
  const patches = previous.patches.map((patch, index) => {
    const later = next.patches[index]!;
    if (JSON.stringify(patch.path) !== JSON.stringify(later.path) ||
      JSON.stringify(patch.after) !== JSON.stringify(later.before)) return null;
    return { ...patch, after: later.after };
  });
  if (patches.some((patch) => patch === null)) return null;
  return { ...previous, patches: patches as FieldPatch[] };
}
