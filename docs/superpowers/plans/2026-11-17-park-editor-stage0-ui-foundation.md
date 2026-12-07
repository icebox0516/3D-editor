# Stage 0 UI/UX Product Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在严格隔离的 `park-editor/` 中建立可运行、可测试的 React 编辑器基座，具备可序列化设计源、语义命令与撤销、视口优先 UI、直接工具入口、上下文属性、覆盖式抽屉和真实 Three.js 视口。

**Architecture:** Zustand 持有设计源与界面状态，语义命令以字段旧值／新值补丁修改设计源；React 不持有 Three.js 对象，Three.js 通过独立运行时适配器挂载到视口。阶段 0 只实现已有功能的入口和状态，不提供伪造的生成按钮或空菜单；阶段 1 在此基础上接入生成、保存和导出。

**Tech Stack:** React、TypeScript、Vite、Zustand、Three.js＋WebGL2、Vitest、Playwright。

**Spec:** `docs/superpowers/specs/2026-11-16-park-rapid-editor-design.md` 第 4.1、4.7、5、9、10、11 节；`docs/superpowers/specs/2026-11-17-park-editor-architecture-design.md` 第 2–5、13–16 节；`DECISIONS.md` N001–N015、N019–N020、N022–N023、N026。

## Global Constraints

- 新版代码全部位于根目录 `park-editor/`；不得静态或动态 import 旧区 `src/`、`tests/`、`assets/`，不得依赖旧区配置、脚本、环境变量或资源 URL。
- 当前阶段不修改旧区，不删除旧区，不覆盖用户未提交修改，不停止用户已有服务。
- 依赖在 Task 1 安装时核实并写入 `park-editor/package.json` 与 `park-editor/package-lock.json`；不得使用根目录依赖解析。
- Three.js 只使用 WebGL2；不引入 React Three Fiber、SSR、全栈框架或 WebGPU 路径。
- 设计源、React 状态和 Three.js 对象分离；Three.js 对象不得进入 Zustand、命令、撤销栈或项目文件。
- 所有可编辑变更经语义命令提交；连续手势共用一个 `coalesceKey`，不得把每帧拖动写成独立历史项。
- 界面中文为主，正文 13px、控件高 32px、分组间距 10px；采用石墨灰＋苔绿、低饱和青柠活动态、暖金数值／选中辅助。
- 顶部只有文件、编辑、视图、帮助四个菜单；只显示已实现的命令，不显示“后续提供”。
- 右侧只有一套上下文属性；场景／图层和资产库为覆盖式抽屉，展开时不得改变视口尺寸。
- 删除工作模式外壳；阶段 0 仅暴露可用的选择、平移工具，绘制与资产工具在阶段 1 实现后再显示。
- 快捷键忽略输入控件；Tab 保留浏览器焦点导航，不绑定 Alt／Shift＋数字或数字工具键。
- 测试命令只运行新版：`npm run test:unit`、`npm run test:e2e`、`npm run typecheck`、`npm run build`；不得用旧测试数量作为验收标准。
- UI 验收必须在 Playwright 启动的真实 Chromium 中完成，记录截图和 console；不得以静态检查代替交互验收。
- 执行计划时不自动提交 Git；每个任务结束展示实际变更和验证结果，是否提交由用户另行授权。

---

## File Structure

```text
park-editor/
  package.json                  # 独立依赖、锁文件入口与新版脚本
  package-lock.json
  vite.config.ts               # React 与 Vitest 配置
  playwright.config.ts         # 独立 webServer、Chromium、截图配置
  tsconfig.app.json            # src 与单元测试类型检查
  scripts/check-isolation.mjs  # 静态跨区依赖检查
  src/
    main.tsx                   # React 挂载
    App.tsx                    # 固定布局组合，不含业务算法
    styles.css                 # 视觉变量、布局、抽屉与响应式规则
    domain/
      project.ts               # 设计源类型与默认项目工厂
      commands.ts              # 补丁命令、应用与合并
    state/editorStore.ts       # Zustand 设计源、选择、工具和 UI 状态
    runtime/
      viewportRuntime.ts       # Three.js 生命周期、相机、网格和资源释放
      Viewport.tsx             # React 与 Three.js 的薄适配
    ui/
      TopBar.tsx               # 四菜单及已实现命令
      LeftToolbar.tsx          # 直接工具按钮
      ContextPanel.tsx         # 唯一上下文属性面板
      Drawers.tsx              # 场景／图层和资产覆盖抽屉
      StatusBar.tsx            # 单位、坐标和选择数量
      HelpDialog.tsx           # 当前有效快捷键和关于
      useKeyboardShortcuts.ts  # 全局键与输入焦点保护
  tests/
    unit/project.test.ts
    unit/commands.test.ts
    unit/editorStore.test.ts
    e2e/layout.spec.ts
    e2e/viewport.spec.ts
    e2e/interactions.spec.ts
  docs/acceptance/stage0/      # 实际截图、console 和验收记录
```

### Task 1: 独立工程与质量门

**Files:**
- Create: `park-editor/package.json`, `park-editor/package-lock.json`, `park-editor/vite.config.ts`, `park-editor/playwright.config.ts`, `park-editor/scripts/check-isolation.mjs`
- Modify: `park-editor/tsconfig.app.json`, `park-editor/tsconfig.node.json`
- Test: `park-editor/tests/unit/scaffold.test.ts`

**Interfaces:**
- Consumes: 无。
- Produces: `npm run dev|build|typecheck|test:unit|test:e2e|check:isolation`；Vitest 只包含 `tests/unit/**/*.test.ts`，Playwright 只包含 `tests/e2e/**/*.spec.ts`。

- [ ] **Step 1: 创建独立 Vite 工程并锁定依赖**

```bash
cd /d/3D-editor
npm create vite@latest park-editor -- --template react-ts
cd park-editor
npm install
npm install three zustand
npm install -D @types/three @types/node vitest @playwright/test
npx playwright install chromium
npm pkg set scripts.typecheck="tsc -b --pretty false"
npm pkg set scripts.test:unit="vitest run"
npm pkg set scripts.test:e2e="playwright test"
npm pkg set scripts.check:isolation="node scripts/check-isolation.mjs"
```

检查 `package.json`：所有依赖带明确版本范围且 `package-lock.json` 存在；不得把依赖写到根目录 manifest。

- [ ] **Step 2: 配置独立测试入口**

```ts
// vite.config.ts
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: { environment: 'node', include: ['tests/unit/**/*.test.ts'] },
});
```

```ts
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    viewport: { width: 1440, height: 900 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4173',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
  },
});
```

将 `tsconfig.app.json` 的 `include` 设为 `["src", "tests/unit", "tests/e2e"]`，并在 `compilerOptions.types` 中合并保留 `"vite/client"`、加入 `"node"`；将 `tsconfig.node.json` 的 `include` 设为 `["vite.config.ts", "playwright.config.ts", "scripts"]`。

- [ ] **Step 3: 写静态隔离失败测试**

```ts
// tests/unit/scaffold.test.ts
import { execFileSync } from 'node:child_process';
import { expect, it } from 'vitest';

it('has no cross-zone dependency', () => {
  expect(() => execFileSync(process.execPath, ['scripts/check-isolation.mjs'], {
    cwd: process.cwd(), stdio: 'pipe',
  })).not.toThrow();
});
```

创建临时样例 `src/__isolation_probe.ts`，内容为 `import '../src/legacy';`，运行 `npm run check:isolation`，预期非零退出并显示该文件；随后删除探针。

- [ ] **Step 4: 实现静态隔离扫描**

```js
// scripts/check-isolation.mjs
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const roots = ['src', 'scripts', 'vite.config.ts', 'playwright.config.ts', 'package.json'];
const forbidden = [
  /(?:from\s*|import\s*\()\s*['"](?:\.\.\/)+(?:src|tests|assets)\//,
  /(?:url|href|src)\s*[:=(]\s*['"](?:\.\.\/)+(?:src|tests|assets)\//,
  /['"](?:\.\.\/)+(?:tsconfig|vite\.config|playwright\.config)/,
];
const files = [];
function visit(path) {
  if (!statSync(path).isDirectory()) return files.push(path);
  for (const name of readdirSync(path)) visit(join(path, name));
}
for (const root of roots) visit(root);
const violations = [];
for (const file of files) {
  if (file.endsWith('check-isolation.mjs')) continue;
  const text = readFileSync(file, 'utf8');
  for (const pattern of forbidden) if (pattern.test(text)) violations.push(relative('.', file));
}
if (violations.length) {
  console.error(`Cross-zone references:\n${violations.join('\n')}`);
  process.exit(1);
}
console.log('Isolation scan passed');
```

- [ ] **Step 5: 验证质量门**

```bash
npm run typecheck
npm run test:unit
npm run check:isolation
npm run build
```

Expected: 四条命令均 exit 0；`dist/` 由 `park-editor/` 自己的配置生成。审阅本任务文件清单，不提交 Git。

### Task 2: 设计源、语义命令与 Zustand

**Files:**
- Create: `park-editor/src/domain/project.ts`, `park-editor/src/domain/commands.ts`, `park-editor/src/state/editorStore.ts`
- Test: `park-editor/tests/unit/project.test.ts`, `park-editor/tests/unit/commands.test.ts`, `park-editor/tests/unit/editorStore.test.ts`

**Interfaces:**
- Consumes: Task 1 的 Vitest 与 TypeScript 配置。
- Produces: `createDefaultProject(id?: string): ParkProject`；`applyCommand(project, command, direction): ParkProject`；`coalesceCommands(previous, next): SemanticCommand | null`；`useEditorStore` 的 `project/revision/selection/tool/ui/undoStack/redoStack` 与 `execute/undo/redo/toggleGrid/setTool/togglePanel`。

- [ ] **Step 1: 写默认项目和命令失败测试**

```ts
// tests/unit/project.test.ts
import { describe, expect, it } from 'vitest';
import { createDefaultProject } from '../../src/domain/project';

describe('createDefaultProject', () => {
  it('creates an editable empty park with five product layers', () => {
    const project = createDefaultProject('park-test');
    expect(project).toMatchObject({
      format: 'park-project', version: 1, id: 'park-test', units: 'm',
      regions: [], paths: [], assets: [],
      environment: { preset: 'sunny-morning' },
      grid: { visible: true, size: 5 },
    });
    expect(project.layers).toEqual([
      { id: 'layer-ground', name: '地面', visible: true },
      { id: 'layer-regions', name: '区域', visible: true },
      { id: 'layer-paths', name: '道路', visible: true },
      { id: 'layer-assets', name: '资产', visible: true },
      { id: 'layer-reference', name: '参考底图', visible: false },
    ]);
    expect(project.referenceImage).toBeNull();
  });
});
```

```ts
// tests/unit/commands.test.ts
import { expect, it } from 'vitest';
import { applyCommand, coalesceCommands, type SemanticCommand } from '../../src/domain/commands';
import { createDefaultProject } from '../../src/domain/project';

const rename: SemanticCommand = {
  id: 'cmd-1', label: '修改项目名称', scope: { kind: 'project' }, coalesceKey: 'rename:park-test',
  patches: [{ path: ['name'], before: '未命名园区', after: '湖滨公园'] },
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
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npm run test:unit -- tests/unit/project.test.ts tests/unit/commands.test.ts`
Expected: FAIL，提示无法解析 `domain/project` 或 `domain/commands`。

- [ ] **Step 3: 实现设计源类型和默认项目**

```ts
// src/domain/project.ts
export type Vec2 = { x: number; y: number };
export type Vec3Tuple = [number, number, number];
export type RegionCategory = 'grass' | 'flowerbed' | 'water' | 'plaza' | 'parking';
export type PathCategory = 'road' | 'wall' | 'hedge';

export interface Region {
  id: string; kind: 'region'; name: string; outline: Vec2[];
  category: RegionCategory | null; preset: string | null;
  params: { density: number; height: number }; seed: number; layerId: string;
}
export interface ParkPath {
  id: string; kind: 'path'; points: Vec2[]; category: PathCategory;
  preset: string; params: { width: number }; seed: number; layerId: string;
}
export interface AssetInstance {
  id: string; kind: 'asset'; assetId: string; name: string; preset: string; seed: number; layerId: string;
  position: Vec3Tuple; rotationY: number; scale: number;
}
export interface CameraPose { position: Vec3Tuple; target: Vec3Tuple }
export interface ReferenceImage {
  dataUrl: string; name: string; aspectRatio: number; position: [number, number];
  rotation: number; scale: number; opacity: number; visible: boolean; locked: boolean;
}
export interface ParkProject {
  format: 'park-project'; version: 1; id: string; name: string; units: 'm';
  site: { width: number; depth: number };
  environment: { preset: 'sunny-morning'; sunAzimuth: number; sunElevation: number };
  grid: { visible: boolean; size: number };
  ground: { preset: 'maintained-lawn'; seed: number };
  layers: Array<{ id: string; name: string; visible: boolean }>;
  regions: Region[]; paths: ParkPath[]; assets: AssetInstance[];
  camera: CameraPose; referenceImage: ReferenceImage | null;
}

export function createDefaultProject(id = crypto.randomUUID()): ParkProject {
  return {
    format: 'park-project', version: 1, id, name: '未命名园区', units: 'm',
    site: { width: 120, depth: 90 },
    environment: { preset: 'sunny-morning', sunAzimuth: 135, sunElevation: 42 },
    grid: { visible: true, size: 5 }, ground: { preset: 'maintained-lawn', seed: 1001 },
    layers: [
      { id: 'layer-ground', name: '地面', visible: true },
      { id: 'layer-regions', name: '区域', visible: true },
      { id: 'layer-paths', name: '道路', visible: true },
      { id: 'layer-assets', name: '资产', visible: true },
      { id: 'layer-reference', name: '参考底图', visible: false },
    ],
    regions: [], paths: [], assets: [],
    camera: { position: [32, 28, 32], target: [0, 0, 0] }, referenceImage: null,
  };
}
```

- [ ] **Step 4: 实现补丁命令与合并**

```ts
// src/domain/commands.ts
import type { ParkProject } from './project';

export type PatchPath = ReadonlyArray<string | number>;
export interface FieldPatch { path: PatchPath; before: unknown; after: unknown }
export interface SemanticCommand {
  id: string; label: string; coalesceKey?: string;
  scope: { kind: 'project' | 'region' | 'path' | 'asset'; id?: string };
  patches: FieldPatch[];
}
function setAtPath(target: unknown, path: PatchPath, value: unknown): void {
  if (!path.length || path.some((part) => ['__proto__', 'prototype', 'constructor'].includes(String(part)))) {
    throw new Error('Unsafe patch path');
  }
  let cursor = target as Record<string | number, unknown>;
  for (const part of path.slice(0, -1)) cursor = cursor[part] as Record<string | number, unknown>;
  const key = path.at(-1)!;
  if (value === undefined) {
    if (Array.isArray(cursor) && typeof key === 'number') cursor.splice(key, 1);
    else delete cursor[key];
  } else cursor[key] = value;
}
export function applyCommand(project: ParkProject, command: SemanticCommand, direction: 'undo' | 'redo'): ParkProject {
  const next = structuredClone(project);
  for (const patch of command.patches) setAtPath(next, patch.path, direction === 'redo' ? patch.after : patch.before);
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
```

- [ ] **Step 5: 写 store 失败测试并实现**

```ts
// tests/unit/editorStore.test.ts
import { beforeEach, expect, it } from 'vitest';
import { useEditorStore } from '../../src/state/editorStore';
import { createDefaultProject } from '../../src/domain/project';

beforeEach(() => useEditorStore.getState().reset(createDefaultProject('store-test')));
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
  useEditorStore.getState().togglePanel('rightCollapsed');
  expect(useEditorStore.getState().ui.rightCollapsed).toBe(true);
});
```

```ts
// src/state/editorStore.ts
import { create } from 'zustand';
import { applyCommand, coalesceCommands, type SemanticCommand } from '../domain/commands';
import { createDefaultProject, type ParkProject } from '../domain/project';

export type ToolId = 'select' | 'pan';
export interface Selection { kind: 'region' | 'path' | 'asset'; id: string }
interface UiState { rightCollapsed: boolean; sceneOpen: boolean; assetsOpen: boolean; pure3d: boolean }
interface EditorState {
  project: ParkProject; revision: number; selection: Selection | null; tool: ToolId;
  ui: UiState; undoStack: SemanticCommand[]; redoStack: SemanticCommand[];
  reset(project: ParkProject): void; execute(command: SemanticCommand): void;
  renameProject(name: string): void; toggleGrid(): void; undo(): void; redo(): void;
  setTool(tool: ToolId): void; togglePanel(key: keyof UiState): void;
}
export const useEditorStore = create<EditorState>((set) => ({
  project: createDefaultProject(), revision: 0, selection: null, tool: 'select',
  ui: { rightCollapsed: false, sceneOpen: false, assetsOpen: false, pure3d: false },
  undoStack: [], redoStack: [],
  reset: (project) => set((state) => ({
    project, revision: 0, selection: null, tool: 'select', undoStack: [], redoStack: [],
    ui: { ...state.ui, sceneOpen: false, assetsOpen: false },
  })),
  execute: (command) => set((state) => {
    const previous = state.undoStack.at(-1);
    const merged = previous && coalesceCommands(previous, command);
    return {
      project: applyCommand(state.project, command, 'redo'), revision: state.revision + 1,
      undoStack: merged ? [...state.undoStack.slice(0, -1), merged] : [...state.undoStack, command], redoStack: [],
    };
  }),
  renameProject: (name) => useEditorStore.getState().execute({
    id: crypto.randomUUID(), label: '修改项目名称', scope: { kind: 'project' }, coalesceKey: 'project:name',
    patches: [{ path: ['name'], before: useEditorStore.getState().project.name, after: name }],
  }),
  toggleGrid: () => useEditorStore.getState().execute({
    id: crypto.randomUUID(), label: '切换网格', scope: { kind: 'project' },
    patches: [{ path: ['grid', 'visible'], before: useEditorStore.getState().project.grid.visible,
      after: !useEditorStore.getState().project.grid.visible }],
  }),
  undo: () => set((state) => {
    const command = state.undoStack.at(-1); if (!command) return state;
    return { project: applyCommand(state.project, command, 'undo'), revision: state.revision + 1,
      undoStack: state.undoStack.slice(0, -1), redoStack: [...state.redoStack, command] };
  }),
  redo: () => set((state) => {
    const command = state.redoStack.at(-1); if (!command) return state;
    return { project: applyCommand(state.project, command, 'redo'), revision: state.revision + 1,
      undoStack: [...state.undoStack, command], redoStack: state.redoStack.slice(0, -1) };
  }),
  setTool: (tool) => set({ tool }),
  togglePanel: (key) => set((state) => ({ ui: { ...state.ui, [key]: !state.ui[key] } })),
}));
```

- [ ] **Step 6: 验证任务测试**

Run: `npm run test:unit -- tests/unit/project.test.ts tests/unit/commands.test.ts tests/unit/editorStore.test.ts && npm run typecheck`
Expected: 所有测试 PASS，typecheck exit 0。审阅命令补丁和状态字段一致性，不提交 Git。

### Task 3: 视口优先布局与石墨精准创作台

**Files:**
- Create: `park-editor/src/App.tsx`, `park-editor/src/styles.css`, `park-editor/src/ui/TopBar.tsx`, `park-editor/src/ui/LeftToolbar.tsx`, `park-editor/src/ui/ContextPanel.tsx`, `park-editor/src/ui/Drawers.tsx`, `park-editor/src/ui/StatusBar.tsx`, `park-editor/src/ui/HelpDialog.tsx`
- Modify: `park-editor/src/main.tsx`
- Test: `park-editor/tests/e2e/layout.spec.ts`

**Interfaces:**
- Consumes: `useEditorStore` 的 `project/tool/ui` 和 `renameProject/setTool/togglePanel/undo/redo/reset`。
- Produces: 稳定测试入口 `data-testid="viewport|context-panel|scene-drawer|asset-drawer"`；`Viewport` 挂载容器 `<div data-testid="viewport">`。

- [ ] **Step 1: 写布局与上下文属性浏览器测试**

```ts
// tests/e2e/layout.spec.ts
import { expect, test } from '@playwright/test';

test('viewport stays primary and drawers overlay without resizing it', async ({ page }) => {
  await page.goto('/');
  const viewport = page.getByTestId('viewport');
  await expect(viewport).toBeVisible();
  const before = await viewport.boundingBox();
  expect(before!.width).toBeGreaterThan(800);
  await expect(page.getByTestId('context-panel')).toContainText('未命名园区');
  await page.getByRole('button', { name: '场景／图层' }).click();
  await expect(page.getByTestId('scene-drawer')).toBeVisible();
  expect((await viewport.boundingBox())!.width).toBe(before!.width);
  await page.screenshot({ path: 'docs/acceptance/stage0/layout-scene-open.png' });
});

test('project name is editable and idle context has no object tabs', async ({ page }) => {
  await page.goto('/');
  const name = page.getByRole('textbox', { name: '项目名称' });
  await name.fill('湖滨公园');
  await expect(name).toHaveValue('湖滨公园');
  await expect(page.getByTestId('context-panel')).toContainText('晴天上午');
  await expect(page.getByRole('tab')).toHaveCount(0);
});
```

- [ ] **Step 2: 启动测试确认失败**

Run: `npm run test:e2e -- tests/e2e/layout.spec.ts`
Expected: FAIL，找不到 `viewport`、`场景／图层` 或 `项目名称`。

- [ ] **Step 3: 实现固定布局组合**

```tsx
// src/App.tsx
import { useState } from 'react';
import { ContextPanel } from './ui/ContextPanel';
import { Drawers } from './ui/Drawers';
import { HelpDialog } from './ui/HelpDialog';
import { LeftToolbar } from './ui/LeftToolbar';
import { StatusBar } from './ui/StatusBar';
import { TopBar } from './ui/TopBar';
import { useEditorStore } from './state/editorStore';

export default function App() {
  const pure3d = useEditorStore((state) => state.ui.pure3d);
  const [helpOpen, setHelpOpen] = useState(false);
  return <div className={pure3d ? 'app pure3d' : 'app'}>
    <TopBar onHelp={() => setHelpOpen(true)} />
    <LeftToolbar />
    <main className="viewport-shell"><div data-testid="viewport" id="viewport" /></main>
    <ContextPanel />
    <Drawers />
    <StatusBar />
    {helpOpen && <HelpDialog onClose={() => setHelpOpen(false)} />}
  </div>;
}
```

```tsx
// src/ui/LeftToolbar.tsx
import { useEditorStore, type ToolId } from '../state/editorStore';
const tools: Array<{ id: ToolId; label: string }> = [{ id: 'select', label: '选择' }, { id: 'pan', label: '平移' }];
export function LeftToolbar() {
  const tool = useEditorStore((state) => state.tool);
  const setTool = useEditorStore((state) => state.setTool);
  const togglePanel = useEditorStore((state) => state.togglePanel);
  return <nav className="left-toolbar" aria-label="工具栏">
    {tools.map((item) => <button key={item.id} aria-pressed={tool === item.id} onClick={() => setTool(item.id)}>{item.label}</button>)}
    <span className="toolbar-spacer" />
    <button onClick={() => togglePanel('sceneOpen')}>场景／图层</button>
    <button onClick={() => togglePanel('assetsOpen')}>资产库</button>
  </nav>;
}
```

```tsx
// src/ui/ContextPanel.tsx
import { useEditorStore } from '../state/editorStore';
export function ContextPanel() {
  const { project, collapsed, rename, toggle } = useEditorStore((state) => ({
    project: state.project, collapsed: state.ui.rightCollapsed,
    rename: state.renameProject, toggle: state.togglePanel,
  }));
  return <aside data-testid="context-panel" className={collapsed ? 'context-panel collapsed' : 'context-panel'}>
    <button aria-label={collapsed ? '展开属性' : '收起属性'} onClick={() => toggle('rightCollapsed')}>{collapsed ? '展开' : '收起'}</button>
    {!collapsed && <div className="property-content">
      <h2>园区属性</h2>
      <label>项目名称<input aria-label="项目名称" value={project.name} onChange={(event) => rename(event.target.value)} /></label>
      <dl><dt>单位</dt><dd>米</dd><dt>场地</dt><dd className="numeric">{project.site.width} × {project.site.depth} m</dd><dt>环境</dt><dd>晴天上午</dd></dl>
    </div>}
  </aside>;
}
```

`TopBar` 首项为 `<h1>园区快速编辑器</h1>`，其后只放“文件→新建”“编辑→撤销／重做”“视图→网格／属性面板／纯三维”“帮助→快捷键／关于”；“网格”按钮读取 `project.grid.visible`、设置 `aria-pressed` 并调用 `toggleGrid()`，“属性面板”调用 `togglePanel('rightCollapsed')`，“纯三维”调用 `togglePanel('pure3d')`。新建调用 `reset(createDefaultProject())` 前用 `window.confirm` 确认。`StatusBar` 显示 `米`、`X 0.00 Y 0.00` 和 `已选 0`。`HelpDialog` 使用 `role="dialog"`、焦点循环和 Esc 关闭。

- [ ] **Step 4: 实现视觉变量与覆盖式布局**

```css
/* src/styles.css */
:root {
  font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
  font-size: 13px; color: #e3e8e2; background: #171b19;
  --panel: #202622; --panel-raised: #283029; --line: #39443b;
  --moss: #71866a; --active: #b2cb68; --gold: #d1b66f;
}
* { box-sizing: border-box; }
body { margin: 0; overflow: hidden; }
button, input, select { min-height: 32px; font: inherit; }
button { color: inherit; background: var(--panel); border: 1px solid var(--line); border-radius: 4px; }
button[aria-pressed="true"] { color: #17200f; background: var(--active); }
button:focus-visible, input:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }
.app { display: grid; grid-template: 44px minmax(0, 1fr) 28px / 48px minmax(0, 1fr) 288px; height: 100dvh; }
.topbar { grid-column: 1 / -1; display: flex; gap: 10px; align-items: center; padding: 6px 10px; border-bottom: 1px solid var(--line); }
.left-toolbar { grid-row: 2; display: flex; flex-direction: column; gap: 10px; padding: 6px; border-right: 1px solid var(--line); }
.toolbar-spacer { flex: 1; }
.viewport-shell { position: relative; grid-row: 2; min-width: 0; min-height: 0; background: #111512; }
#viewport { position: absolute; inset: 0; }
#viewport canvas { display: block; width: 100%; height: 100%; }
.context-panel { grid-row: 2; overflow: auto; padding: 10px; background: var(--panel); border-left: 1px solid var(--line); }
.context-panel.collapsed { width: 44px; }
.property-content { display: grid; gap: 10px; }
.property-content label { display: grid; gap: 6px; }
.numeric, .status-bar { font-variant-numeric: tabular-nums; }
.drawer { position: fixed; z-index: 20; background: var(--panel-raised); border: 1px solid var(--line); box-shadow: 0 12px 36px #0008; }
.scene-drawer { inset: 44px auto 28px 0; width: 280px; }
.asset-drawer { inset: auto 0 28px 48px; height: 240px; }
.status-bar { grid-column: 1 / -1; display: flex; gap: 20px; align-items: center; padding: 0 10px; border-top: 1px solid var(--line); }
.pure3d .topbar, .pure3d .left-toolbar, .pure3d .context-panel, .pure3d .status-bar { display: none; }
.pure3d { grid-template: minmax(0, 1fr) / minmax(0, 1fr); }
.pure3d .viewport-shell { grid-row: 1; }
```

在 `main.tsx` 引入 `./styles.css`。`Drawers` 用固定定位列出 `project.layers`；资产抽屉只显示准确的“当前没有可用资产”，不放禁用占位卡片。

- [ ] **Step 5: 验证浏览器布局**

Run: `npm run test:e2e -- tests/e2e/layout.spec.ts && npm run typecheck`
Expected: 两个测试 PASS；1440×900 下视口宽于 800px，抽屉前后视口尺寸完全一致，console 无错误。审阅截图，不提交 Git。

### Task 4: Three.js 视口运行时与资源生命周期

**Files:**
- Create: `park-editor/src/runtime/viewportRuntime.ts`, `park-editor/src/runtime/Viewport.tsx`
- Modify: `park-editor/src/App.tsx`
- Test: `park-editor/tests/e2e/viewport.spec.ts`

**Interfaces:**
- Consumes: Task 3 的 `#viewport`；store 的 `tool` 和 `project.grid.visible`。
- Produces: `createViewportRuntime(container): ViewportRuntime`；`ViewportRuntime.setGridVisible/setTool/getCameraPose/setCameraPose/dispose`；React `<Viewport />`。

- [ ] **Step 1: 写真实 WebGL 与 resize 测试**

```ts
// tests/e2e/viewport.spec.ts
import { expect, test } from '@playwright/test';

test('mounts a WebGL2 canvas, follows container size and supports grid toggle', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  const canvas = page.locator('#viewport canvas');
  await expect(canvas).toBeVisible();
  const webgl2 = await canvas.evaluate((node) => Boolean((node as HTMLCanvasElement).getContext('webgl2')));
  expect(webgl2).toBe(true);
  const initial = await canvas.evaluate((node) => ({ width: (node as HTMLCanvasElement).width, height: (node as HTMLCanvasElement).height }));
  await page.setViewportSize({ width: 1100, height: 700 });
  await expect.poll(() => canvas.evaluate((node) => (node as HTMLCanvasElement).width)).not.toBe(initial.width);
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await page.getByRole('button', { name: '网格', exact: true }).click();
  await page.getByRole('button', { name: '视图', exact: true }).click();
  await expect(page.getByRole('button', { name: '网格', exact: true })).toHaveAttribute('aria-pressed', 'false');
  expect(errors).toEqual([]);
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npm run test:e2e -- tests/e2e/viewport.spec.ts`
Expected: FAIL，`#viewport canvas` 不存在。

- [ ] **Step 3: 实现独立 Three.js 运行时**

```ts
// src/runtime/viewportRuntime.ts
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { CameraPose } from '../domain/project';
import type { ToolId } from '../state/editorStore';

export interface ViewportRuntime {
  setGridVisible(visible: boolean): void; setTool(tool: ToolId): void;
  getCameraPose(): CameraPose; setCameraPose(pose: CameraPose): void; dispose(): void;
}
export function createViewportRuntime(container: HTMLElement): ViewportRuntime {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#171d19');
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
  camera.position.set(32, 28, 32);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0, 0); controls.update();
  const grid = new THREE.GridHelper(120, 24, '#71866a', '#39443b');
  scene.add(grid);
  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    renderer.setSize(Math.max(1, width), Math.max(1, height), false);
    camera.aspect = width / Math.max(1, height); camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize); observer.observe(container); resize();
  let frame = 0; let disposed = false;
  const render = () => { if (disposed) return; controls.update(); renderer.render(scene, camera); frame = requestAnimationFrame(render); };
  render();
  return {
    setGridVisible: (visible) => { grid.visible = visible; },
    setTool: (tool) => { controls.mouseButtons.LEFT = tool === 'pan' ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE; },
    getCameraPose: () => ({ position: camera.position.toArray(), target: controls.target.toArray() }),
    setCameraPose: (pose) => { camera.position.fromArray(pose.position); controls.target.fromArray(pose.target); controls.update(); },
    dispose: () => {
      disposed = true; cancelAnimationFrame(frame); observer.disconnect(); controls.dispose();
      scene.traverse((object) => { if (object instanceof THREE.Mesh) { object.geometry.dispose(); for (const material of Array.isArray(object.material) ? object.material : [object.material]) material.dispose(); } });
      grid.geometry.dispose(); for (const material of Array.isArray(grid.material) ? grid.material : [grid.material]) material.dispose();
      renderer.dispose(); renderer.domElement.remove();
    },
  };
}
```

- [ ] **Step 4: 实现 React 薄挂载与错误提示**

```tsx
// src/runtime/Viewport.tsx
import { useEffect, useRef, useState } from 'react';
import { useEditorStore } from '../state/editorStore';
import { createViewportRuntime, type ViewportRuntime } from './viewportRuntime';

export function Viewport() {
  const host = useRef<HTMLDivElement>(null);
  const runtime = useRef<ViewportRuntime | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!host.current) return;
    try { runtime.current = createViewportRuntime(host.current); }
    catch (cause) { setError(`三维视口初始化失败：${cause instanceof Error ? cause.message : String(cause)}`); }
    return () => { runtime.current?.dispose(); runtime.current = null; };
  }, []);
  useEffect(() => useEditorStore.subscribe((state, previous) => {
    if (state.tool !== previous.tool) runtime.current?.setTool(state.tool);
    if (state.project.grid.visible !== previous.project.grid.visible) runtime.current?.setGridVisible(state.project.grid.visible);
  }), []);
  return <><div ref={host} className="viewport-runtime" />{error && <p role="alert">{error}</p>}</>;
}
```

在 `App.tsx` 用 `<div data-testid="viewport" id="viewport"><Viewport /></div>` 替换空容器，并添加 `.viewport-runtime { position:absolute; inset:0; }`。

- [ ] **Step 5: 验证 WebGL、resize 和资源释放**

Run: `npm run test:e2e -- tests/e2e/viewport.spec.ts tests/e2e/layout.spec.ts && npm run build`
Expected: 测试 PASS，build exit 0，WebGL2 context 创建成功，resize 后 drawing buffer 改变，console 零 error。另在测试页面执行两次 React 根卸载／重挂载，确认 canvas 数量始终为 1。审阅结果，不提交 Git。

### Task 5: 菜单、抽屉、快捷键与阶段 0 验收

**Files:**
- Create: `park-editor/src/ui/useKeyboardShortcuts.ts`, `park-editor/docs/acceptance/stage0/README.md`
- Modify: `park-editor/src/App.tsx`, `park-editor/src/ui/TopBar.tsx`, `park-editor/src/ui/Drawers.tsx`, `park-editor/src/ui/HelpDialog.tsx`
- Test: `park-editor/tests/e2e/interactions.spec.ts`

**Interfaces:**
- Consumes: 前四任务的 store、布局与视口。
- Produces: 输入焦点安全的撤销／重做、Esc 关闭顶层抽屉／对话框；可键盘操作的菜单与抽屉；阶段 0 证据目录。

- [ ] **Step 1: 写交互与边界测试**

```ts
// tests/e2e/interactions.spec.ts
import { expect, test } from '@playwright/test';

test('undo/redo works globally but not while editing text', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('textbox', { name: '项目名称' });
  await input.fill('湖滨公园');
  await input.press('Control+z');
  await expect(input).toHaveValue('湖滨公园');
  await page.locator('h1').click();
  await page.keyboard.press('Control+z');
  await expect(input).toHaveValue('未命名园区');
  await page.keyboard.press('Control+y');
  await expect(input).toHaveValue('湖滨公园');
});

test('Escape closes only the top overlay and Tab keeps normal focus navigation', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '场景／图层' }).click();
  await page.getByRole('button', { name: '资产库' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('asset-drawer')).toBeHidden();
  await expect(page.getByTestId('scene-drawer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('scene-drawer')).toBeHidden();
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => document.activeElement?.tagName)).not.toBe('BODY');
});
```

- [ ] **Step 2: 运行测试确认失败**

Run: `npm run test:e2e -- tests/e2e/interactions.spec.ts`
Expected: FAIL，Ctrl+Z 未撤销或 Esc 未按层级关闭。

- [ ] **Step 3: 实现输入安全的快捷键**

```ts
// src/ui/useKeyboardShortcuts.ts
import { useEffect } from 'react';
import { useEditorStore } from '../state/editorStore';

export function useKeyboardShortcuts() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.matches('input, textarea, select, [contenteditable="true"]')) return;
      const key = event.key.toLowerCase();
      if ((event.ctrlKey || event.metaKey) && key === 'z') {
        event.preventDefault();
        if (event.shiftKey) useEditorStore.getState().redo(); else useEditorStore.getState().undo();
      } else if ((event.ctrlKey || event.metaKey) && key === 'y') {
        event.preventDefault(); useEditorStore.getState().redo();
      } else if (event.key === 'Escape') {
        const state = useEditorStore.getState();
        if (state.ui.assetsOpen) state.togglePanel('assetsOpen');
        else if (state.ui.sceneOpen) state.togglePanel('sceneOpen');
        else if (state.ui.pure3d) state.togglePanel('pure3d');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}
```

在 `App.tsx` 调用 `useKeyboardShortcuts()`；`TopBar` 菜单使用原生 `button`＋`role="menu"`，命令执行后关闭菜单，支持 Enter、Space 和 Esc，菜单打开时不劫持 Tab。`HelpDialog` 只列 Ctrl／Cmd+Z、Ctrl／Cmd+Shift+Z、Ctrl／Cmd+Y、Esc、Tab。

- [ ] **Step 4: 完成真实浏览器验收**

```bash
npm run test:e2e
npm run test:unit
npm run typecheck
npm run check:isolation
npm run build
```

在 Playwright 中补充并保存：
- `docs/acceptance/stage0/idle-1440.png`：默认布局；
- `docs/acceptance/stage0/right-collapsed.png`：右栏手动收起；
- `docs/acceptance/stage0/drawers-overlay.png`：两个覆盖抽屉；
- `docs/acceptance/stage0/pure3d.png`：纯三维；
- `docs/acceptance/stage0/help-keyboard.png`：帮助与键盘焦点；
- `docs/acceptance/stage0/console.json`：所有测试收集的 console 错误和警告。

人工检查：正文／关键数值无 8–9px 小字；无模式选择；无空菜单；抽屉不改变视口；中文可读；焦点清晰；所有按钮均产生实际状态变化。

- [ ] **Step 5: 记录实际结果并审阅任务边界**

在 `docs/acceptance/stage0/README.md` 逐条写入上述五条命令的真实退出码、测试数量、截图路径、console 统计、浏览器版本和未通过项；只记录实际执行结果，不预写“通过”。再次核对 `git status --short`，确认旧区未被本任务修改；不提交 Git。

## Stage 0 Exit Criteria

- 独立工程可以安装、类型检查、测试、构建和启动。
- 项目设计源可序列化；项目名称命令可撤销／重做，连续输入合并为一个历史项。
- 视口优先布局、四菜单、直接工具、上下文属性、覆盖抽屉、精简 HUD、纯三维和输入安全快捷键均在真实浏览器走通。
- Three.js WebGL2 视口能 resize，卸载时取消 RAF、observer、controls 和 renderer，无重复 canvas。
- 静态隔离扫描通过；尚未执行临时目录独立实测，该证据归阶段 1 最终任务，因为阶段 0 尚无完整导出链路。
- 所有完成声明均引用本轮实际命令、测试和截图；不以旧版测试或历史完成记录代替。
