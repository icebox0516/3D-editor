# AGENTS.md — park-editor 项目规则

> 只写读仓库发现不了、又容易反复违反的规则。

## 开工

1. 依次读本文件、[TASKS.md](TASKS.md)、[PROGRESS.md](PROGRESS.md)。
2. 按任务再读：[产品规格](docs/superpowers/specs/2026-11-16-park-rapid-editor-design.md)、[技术架构](docs/superpowers/specs/2026-11-17-park-editor-architecture-design.md)、[DECISIONS.md](DECISIONS.md) 相关条目。
3. 冲突序：用户当前明确指令 > 本文件 > 已通过的规格与 DECISIONS > TASKS、PROGRESS。不得拿旧版裁定解释新版。

## 文档更新纪律

由主代理执行；子代理不改 TASKS、PROGRESS、`docs/history/`、DECISIONS。

- 需要验收的工作才建卡：接到任务即在 TASKS「进行中」建卡，五行齐全（目标、锚点、边界、完成、状态）。单点小改（不超过 3 个文件，不改接口与依赖）不建卡，在待办池留一行，做完即删。
- 发现问题写 TASKS「待办池」；要用户拍板写「待裁定」并附推荐。
- 改变结构、依赖、接口或验收口径的决定写 DECISIONS，新条目须经用户确认；一条不超过 500 字符，正文不改，修订用新条目。
- 异模型评审通过或用户验收后，卡片移入 `docs/history/README.md`，按交付、证据、验收、遗留写成摘要，不复抄数字。提交由用户决定，有卡时提交说明写任务号。
- 预算按 LF 计，注释也算：本文件 2,400 字符，TASKS 2,500，PROGRESS 1,200。TASKS 超了先压措辞，仍超就把要删的待办列进「待裁定」。当前分支、提交与推送状态只写 PROGRESS。

## 工程命令（在 `park-editor/` 内执行）

- `npm run` + `dev`、`lint`、`typecheck`、`check:isolation`、`test:unit`、`test:e2e`、`build`、`verify:isolation`。局部：`npm run test:unit -- <文件>`、`npm run test:e2e -- <spec>`。

测试默认只跑受影响的，全量只在重门里跑。质量门只有两档：

- **轻门**（完整独立的任务，即一张任务卡，结束时跑一次）：`typecheck` + 受影响的 `test:unit`；界面或交互任务加受影响的 `test:e2e`。不碰 `park-editor/` 源码、测试、配置与依赖的任务，只在仓库根跑 `node scripts/check-docs.mjs`。
- **重门**（只在用户点名时）：`lint` + `typecheck` + `check:isolation` + 全量 `test:unit` + 全量 `test:e2e` + `build`，并由与施工异模型的评审者对完整 diff 做一轮评审。按用户说明加 `verify:isolation`。
- 任务进行中只做自检，结果不作依据。受影响范围拿不准时先问用户，不自行跑全量。
- 门由主代理或验收者跑，一次只跑一个门的命令，期间不并行其他负载；任何失败先单跑复核再判。
- 用户限定测试范围时照办，记入任务卡「完成」行。
- e2e 会改写已跟踪的证据文件，跑完默认还原；阶段收口时由用户决定取证入库。

## 目录

- `park-editor/` 是唯一在维护的工程；模块职责见 DECISIONS N020。
- `docs/superpowers/` 放规格与计划，`docs/history/` 放完成记录，`docs/research/` 放资产参数依据，`.zcode/` 放项目代理与技能。
- 旧版以 `V1` 分支为准，查看用 `git worktree add <路径> V1`。根目录若仍有旧版的 src、tests、assets、tasks 等目录和 `package.json`，不改不删、不作新版依据。新版不 import、不依赖旧版代码、配置、脚本或资产；来源注释里的旧区路径以 V1 为准。

## 禁改与须先问

绝不改：

- `docs/history/` 只增不改。
- 已通过的产品规格与架构设计，只能经用户裁定修改；`DECISIONS.md` 已确认条目的正文。
- `package.json`、`package-lock.json` 不新增、不升级依赖。
- 不动用户未提交的改动；只清理本任务启动的进程和页面，不停用户已有服务。

须先问用户：

- Git：`commit`、`push`、改写历史。
- 删除或移动整片目录；历史换锚。
- 扩大任务范围：规格外功能、新依赖。

## 代理与验收

- 施工与验收必须异模型，同模型自查不算验收：`builder` → `reviewer`；主代理或同模型代理的改动 → `cross-reviewer`。不建卡的小改，改了代码或脚本也要验收，纯文字改动不用。
- 验收一轮即止：阻断改完、自检通过就收口，不为建议再开复核。
- 完成声明引用实际命令与输出；没运行的标「未验证」，不以历史测试数量充数。
- 视觉与性能：固定 seed、机位、环境；真实 GPU 的有头浏览器，近中远截图由验收者判读，质感取舍交用户过目；不用 headless 软件渲染或静态检查代替。
