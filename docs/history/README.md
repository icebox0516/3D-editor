# 完成记录索引

> 只增不改。异模型评审通过或用户验收后，主代理把 TASKS 卡片移到这里，按交付、证据、验收、遗留写成摘要；不复抄数字。提交说明写任务号，用 `git log --grep <任务号>` 查对应提交。2026-12-07 之前的逐任务叙事用 `git show 9893648:TASKS.md` 和 `git show 9893648:PROGRESS.md` 查看。

### 2026-12-07 · T043 治理清理与默认代理

- 交付：规则、任务、进度、决策、完成记录分层重写并设预算，新增 `scripts/check-docs.mjs` 把关；新增 `cross-reviewer`、`explorer`、`planner` 三个代理定义，连同 8 个项目技能放行入库；两份规格删除保存与查看器的验收条款（DECISIONS N035）；DECISIONS 追加 N029–N035；用户级三份代理文件开头的死文本一并清掉。改动截至收口时未提交。
- 证据：`scripts/check-docs.mjs` 的实跑输出、`DECISIONS.md` 的 N031–N035、两份规格相对 `9893648` 的 diff；12-07 的基线日志只在本机 `temp/`，未入库。
- 验收：reviewer（GLM-5.4，与施工同模型，不计异模型交叉审查）分两个范围各复核一轮，共 4 条阻断、19 条建议，阻断全部改掉；修订处的复核按用户 2026-12-07 的指令停止。用户于 2026-12-07 指令收口。
- 遗留：TASKS「待裁定」5 项；`shader-specialist` 未加载的原因未查明；停跑保存与查看器的相关测试、移除旧区，都在 TASKS 待办池。

### 2026-12-07 · 阶段 2 收尾、T041 写字楼资产、园区底景扩展（main 换锚）

- 交付：提交 `9893648`；分支换锚，旧版历史转入 `V1`。
- 证据：`park-editor/docs/acceptance/stage2/`、`park-editor/docs/acceptance/office-buildings/`；园区底景扩展没有独立证据目录。
- 验收：施工件由 builder（GLM-5.3-Flash）施工、reviewer（GLM-5.4）复核，有条件通过，应修项已闭合；主代理起草的两件由另一个 builder 实例复核通过。收口前主代理在最终源码上复验，reviewer 的增量复验按用户 12-04 的指令提前停止、未出完整报告。用户于 2026-12-07 验收。
- 遗留：查看器实机 LOD 切档与 LOD 阈值缩放，随保存与查看器功能重构处理（DECISIONS N035）；底景扩展补证据目录，在 TASKS 待办池。

### 2026-11-20 – 24 · 阶段 2 完整首版生成能力（14 任务）

- 交付：提交 `88ca53e`（Task 0 预检）与 `b91c7e8` → `6403eb1`（Task 1 – 14b）。
- 证据：`park-editor/docs/acceptance/stage2/`。
- 验收：各任务由实现者施工，7 个重门节点各有一轮独立评审。用户于 2026-12-07 验收。
- 遗留：e2e 直读 DEV store、核显档性能、6 个观察位，见 `park-editor/docs/acceptance/stage2/README.md` §6。

### 2026-11-19 – 20 · 旧程序化资产全量迁移（N028）

- 交付：收口提交 `00b75e1`。
- 证据：`park-editor/docs/acceptance/asset-migration/`（b1–b7）；收口提交另刷新了 `park-editor/docs/acceptance/stage1/isolation/`。
- 验收：未单独验收，随已交付的阶段 0–2 由用户于 2026-12-07 验收。

### 2026-11-17 – 19 · 阶段 0 与阶段 1（规格、架构、13 任务）

- 交付：阶段 0+1 基线 `4d291a1`。当时记下的四个审查树对象已不可达，不再引用。
- 证据：`park-editor/docs/acceptance/stage0/`、`park-editor/docs/acceptance/stage1/`。
- 验收：阶段 1 经用户验收，2026-11-19 通过；阶段 0 由用户于 2026-12-07 裁定验收。
