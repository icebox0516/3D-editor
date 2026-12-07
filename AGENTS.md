# AGENTS.md — 新版项目规则

## 权威入口

- 产品目标、领域语言与首版范围：[`docs/superpowers/specs/2026-11-16-park-rapid-editor-design.md`](docs/superpowers/specs/2026-11-16-park-rapid-editor-design.md)。该文件已于 2026-11-17 通过，是新版产品基线。
- 当前工作看 [`TASKS.md`](TASKS.md)；新版治理决策看 [`DECISIONS.md`](DECISIONS.md)；当前状态看 [`PROGRESS.md`](PROGRESS.md)。
- 每次任务先读本文件和 TASKS，再按任务读取产品规格或相关新版决策。旧资料只在任务明确需要历史参考时定点读取，不作为启动必读。
- 冲突处理：用户当前明确指令 > 本文件 > 已确认的新产品规格与新版决策 > TASKS / PROGRESS。TASKS 与 PROGRESS 只导航和记录状态，不产生新规则；不得回退到旧裁定解释新版。

## 同仓双区与严格隔离

- 新版在同一仓库重建，新区命名与目录方案由后续新版技术架构决定；方案确定前不预设代码结构。
- 新版不得直接 import 旧区代码，也不得依赖旧区配置、测试或脚本才能开发、运行、测试、构建或导出。
- 隔离检查须覆盖静态与动态 import、路径别名、URL 与资源引用、环境配置、构建和测试脚本，以及查看器导出包。
- 复用旧成果的含义是：复制迁移到新区、按新需求改造，并由新版测试和验收接管。阅读旧代码或选用旧素材不构成跨区依赖授权。
- 新版独立的最终证据是：在临时排除旧区的环境中，开发、运行、测试、构建和查看器导出仍全部成立。旧区长期保留或移除另行决定。

## 旧体系的现行效力

- 现有 `src/`、`tests/`、`assets/`、`tasks/`、`docs/procedural-assets/` 及其专用配置和脚本属于旧版实现或历史资料；旧版可以继续作为参考程序存在，但不是新版架构基线。
- 旧任务中的 Current / Next / 冻结状态不再驱动工作。未完成的旧任务表示其执行路线已被新版取代，不表示已经完成。
- 旧 Scene / Command 实现、九层 DAG、固定专业代理路由、Research Gate、asset-production Workflow、Family / Harness / 族门、LOD 基线、旧测试数量和旧完成记录均不是新版义务。
- 旧规则的备份与归档索引见 [`docs/archive/legacy-editor/README.md`](docs/archive/legacy-editor/README.md)。归档资料保持只读，不通过逐条修补恢复其效力。

## 当前工作边界

- 规则按「产品需求 → 新版技术架构 → 新版开发与验收规则 → 实施任务」重新产生，不继承旧技术答案。
- 不删除旧区；任何扩大范围的动作须先获得用户明确指令。
- 文档变更保持聚焦并保留可追溯性；代码阶段按变更面建立新版验证，不以历史测试全绿代替新功能验收。
- 调试与验收只清理由当前任务启动的进程和页面，不停止用户已有服务。

## 工程命令、目录约定与禁改清单（2026-12-03 追加）

> 本节只补充命令、目录与禁改清单，不改变上文各条规则；执行位置与分支以 [`TASKS.md`](TASKS.md)「Current」为准。

### 构建 / 测试命令

- **新版工程 `park-editor/`** 是独立 npm 工程，下列命令一律在该目录内执行：`npm run lint`（oxlint）、`npm run typecheck`（`tsc -b`）、`npm run test:unit`（Vitest）、`npm run test:e2e`（Playwright）、`npm run build`（`tsc -b && vite build`）、`npm run check:isolation`、`npm run verify:isolation`；本地预览 `npm run dev`。
- 只跑局部：`npm run test:unit -- <文件或过滤串>`、`npm run test:e2e -- <spec 路径>`。
- 质量门口径（记录见 TASKS「最近完成」）：每任务过 `typecheck` / `test:unit` / `test:e2e`；重门任务加 `lint` / `check:isolation` / `build`；全量门 = lint、typecheck、check:isolation、全量 unit、全量 e2e、build 六连。
- **根目录 `package.json` 的脚本（`npm test`、`npm run typecheck`、`npm run check:layers`、`npm run build` 等）属于旧版参考工程**，跑的是旧版页面与旧测试，不作为新版验收依据。

### 目录约定

- 根目录 `src/`、`tests/`、`assets/`、`tasks/`、`docs/procedural-assets/` 及其专用配置与脚本（含根 `scripts/`、根 `package.json`）= 旧版参考工程。
- 新版 = `park-editor/`：`src/`（`domain` / `state` / `generation` / `assets` / `instancing` / `runtime` / `snapshot` / `persistence` / `ui` / `benchmark` / `dev`，职责划分见 DECISIONS N020）、`tests/`（`unit` / `e2e` / `fixtures`）、`docs/acceptance/`（验收证据）、`viewer-template/`（导出查看器的独立源码工程模板）、`scripts/`。
- 根目录 `AGENTS.md` / `TASKS.md` / `DECISIONS.md` / `PROGRESS.md` = 新版规则与导航；`docs/superpowers/` = 规格与计划；`docs/archive/legacy-editor/` = 只读归档。
- **当前位置**：`park-editor/` 目前只存在于 worktree `D:/3D-editor/.worktrees/park-editor-rebuild`（分支 `feature/park-editor-rebuild`），`main` 上没有；新版施工与测试都在该 worktree 内进行。

### 不许改的文件与动作

- `docs/archive/legacy-editor/`：只读归档，不改。
- 已通过的产品规格 `docs/superpowers/specs/2026-11-16-park-rapid-editor-design.md` 与 [`DECISIONS.md`](DECISIONS.md) 的已确认条目：只能经用户裁定修改，代理不得自行改写。
- 旧区 `src/`、`tests/`、`assets/`、`tasks/`、`docs/procedural-assets/` 及其专用配置与脚本：不改、不删。
- 依赖：根目录与 `park-editor/` 的 `package.json`、`package-lock.json` 不新增、不升级；确需新依赖先获用户明确指令。
- 新区文件不得添加指向旧区的 import、路径别名、URL 或资源引用。
- Git：不 `commit`、不 `push`、不改写历史，不动用户未提交的改动；提交与否由用户裁定。
