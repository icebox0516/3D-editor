# Stage 1 Task 1 验收记录

记录日期：2026-11-18。范围：Worker 协议、最新任务判定与可转移 Artifact。本任务无 UI 变更，未新增 E2E 要求，也未做任何 Worker 性能提速声明；后续生成任务接入后再以实测耗时验收。

## TDD 证据

1. **RED**：`npm run test:unit -- tests/unit/taskLedger.test.ts tests/unit/artifactCache.test.ts tests/unit/workerClient.test.ts` exit 1，3 个测试文件均因 `src/generation/*` 与 `src/domain/generation` 尚不存在而失败，`Tests no tests`。
2. **GREEN**：最小实现后同一 focused 命令 exit 0，3 个文件、8 条测试通过（taskLedger 2、artifactCache 2、workerClient 4）。
3. **类型修复轮**：首轮完整质量门在 typecheck 暴露 `TS1294`——工程启用 `erasableSyntaxOnly`，不允许参数属性语法。生产与测试均改为显式字段赋值，行为不变；随后全量质量门通过。
4. **复核微调**：顺序 Standards 复核将 `ArtifactCache.entries` 的 `localeCompare` 排序改为确定性的码点比较，避免运行环境 locale 影响排序；focused 测试与 typecheck 复跑通过。

## 最终命令

| 命令 | 退出码 | 实际结果 |
| --- | ---: | --- |
| `npm run test:unit` | 0 | 7 个测试文件，57/57 通过：project 1、commands 19、editorStore 7、scaffold 22、taskLedger 2、artifactCache 2、workerClient 4。 |
| `npm run typecheck` | 0 | `tsc -b --pretty false` 无错误。 |
| `npm run check:isolation` | 0 | `Isolation scan passed`。 |
| `npm run build` | 0 | Vite 8.3.8，34 modules transformed，216ms；保留既有 786.33 kB chunk 提示。 |
| `npm run lint` | 0 | oxlint 检查 32 个文件、116 条规则，0 warning / 0 error。 |

`npm run test:e2e` 本任务未运行：未修改 UI、布局或浏览器交互，阶段 1 全局约束只要求 UI／交互任务运行受影响 E2E。既有 E2E 将在后续涉及浏览器的任务中复验。

## 覆盖的行为

- TaskLedger 按 owner 隔离最新任务；同 owner 旧 taskId 或旧 sourceRevision 均失效，无关 owner 互不影响。
- WorkerClient 默认创建 module Worker，`generate` 先登记 ledger、按 taskId resolve，不自动写 ArtifactCache；`dispose` terminate 并拒绝未完成任务。
- `collectTransferables` 收集 attributes、index、instances 的 ArrayBuffer 并去重。
- ArtifactCache 过期结果不覆盖，新结果原子替换并返回旧值；删除不影响其他 owner；entries 按 owner key 确定性排序；clear 清空。
- Worker 对尚未接入的 operation 返回包含任务身份与 `Generation operation "..." is not implemented` 的 `GenerateFailure`。

单元测试中 Worker 构造器与 worker scope 通过受控替身隔离；这是 Node 单测环境下无法真实实例化 Dedicated Worker 的最小替身，只验证本模块协议行为，不冒充真实浏览器 Worker 性能或执行证据。
