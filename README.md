# park-editor — 个人三维园区快速编辑器

空白绘制、「类别 + 预设」、程序化资产、独立查看器导出。新版主线在 `main`；旧版编辑器的完整历史在 `V1` 分支。

## 运行

```bash
cd park-editor
npm ci              # 按 package-lock.json 安装
npm run dev         # 开发服务器
npm run build       # 类型检查 + 生产构建
npm run test:unit   # Vitest
npm run test:e2e    # Playwright；自起 4173 端口的开发服务器，性能用例会弹出有头浏览器窗口
```

## 文档地图

| 想知道什么 | 看哪里 |
|---|---|
| 规则、命令、质量门、禁改清单 | [AGENTS.md](AGENTS.md) |
| 现在做什么、待裁定、待办 | [TASKS.md](TASKS.md) |
| 现在在哪、验证基线、遗留 | [PROGRESS.md](PROGRESS.md) |
| 为什么这样定 | [DECISIONS.md](DECISIONS.md) |
| 产品要做成什么样 | [产品规格](docs/superpowers/specs/2026-11-16-park-rapid-editor-design.md) |
| 技术架构 | [技术架构](docs/superpowers/specs/2026-11-17-park-editor-architecture-design.md) |
| 以前做过什么 | [完成记录](docs/history/README.md) |
| 某次验收的证据 | `park-editor/docs/acceptance/` |
| 产品与资产的研究依据 | `docs/research/` |
| 旧版编辑器 | `git worktree add <路径> V1` |

## 工程结构

`park-editor/` 是唯一在维护的工程，其下有 `src/`、`tests/`、`viewer-template/`、`docs/acceptance/`、`scripts/`。模块职责见 DECISIONS N020。
