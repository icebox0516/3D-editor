# T012.4 白皮松（bungeana）重轨成本基线快照

> 性质：**一次性归档保险**（2026-09-30 会话共识定稿 R3-Q1）——不是监控流程，不含任何未来资产需要执行的动作。
> 用途：T031 流程基建后的「轻轨试点（第五成员龙柏）事后被动成本对账」的重轨对照组。db.sqlite / rollout 日志存在滚动清理风险，故在试点前封存本快照。

## Git 锚点

| 提交 | 时间 (UTC) | 事件 |
|---|---|---|
| `e88704c` | 2026-09-30 01:45 | 立项 |
| `9dd2ce2` `a6a4b5c` `2fa18b9` `6a83b23` `a288cb0` `0831299` | — | Research → Step 1 → Step 2 → 3a/3b → 3c → Step 4 |
| `7920c79` | 2026-09-30 08:22 | 收口 |

主会话：`sess_6f690d30-891d-4eb8-a5a9-f27bda1d8ed8`（本地 `C:/Users/admin/.zcode/cli/agents/`）。

## 文件清单

- `subagents/agent_*.metadata.json`（8 份原件复制）+ `subagents/index.json`（人读索引）
- `model-usage/main-session.csv` —— 主会话全部 90 条模型请求（started_at / duration / token 分类 / turn_id）
- `model-usage/subagents.csv` —— 8 个子代理会话全部 450 条模型请求（含两个 failed 首跑的回填）
- `model-usage/sessions.csv` —— 会话表锚点（title / parent / 起止）
- `summary.json` —— 汇总与口径说明（机器可读）

## Token 总量（口径见下）

| 口径 | tokens |
|---|---:|
| 7 个 in-scope 子代理（完成态，metadata） | 35,444,160 |
| 7 个 in-scope 子代理（db 口径，含 3a/3b 失败首跑回填） | 66,796,490 |
| — 其中 3a/3b 失败首跑实际烧掉（中断/恢复成本） | 31,354,545 |
| 主会话（全会话上界，含少量非白皮松 turn） | 18,304,496 |
| **任务级上界（子代理 db + 主会话上界）** | **≈ 85,100,986** |

单点集中：Step 3c 出图面 22.94M（134 请求）；3a 失败首跑 22.21M（88 请求）。

## 口径与归因 caveat（对账前必读）

1. **Step 3b 材质的成功执行无独立子代理**——按 012.4 完成记录为并行会话主代理代跑、恢复后按裁定免重验；其成本计入该并行会话主代理 token，本快照**无法单独归因**（任务级上界因此偏低估，不是高估）。
2. 3a/3b 首跑 `status=failed` 且 metadata 无 usage，token 由 `db.model_usage` 按 `childSessionId` 回填——首跑并非空烧（合计约 31.4M，≈ 任务上界的 37%，全部属于中断/恢复成本）。
3. `agent_5d7ee117`（09-20 城市树种清单权威调研，2.64M）为**族级前置调研**，服务整个 T012 epic（含后续成员选型），`scopeTag=preflight-family-level`——对账时计入与否需显式裁定，未计入上表 in-scope 7 项合计。
4. 时长双口径并存：`metadata.totalDurationMs` = 代理生命周期；`db duration_ms` 之和 = 请求时长累计（不含等待/中断）。对账用哪个口径须先声明。
5. 所有时间戳为 UTC ISO；主会话 18.3M 为上界，事后按 turn 内容过滤可缩小。

## 数据链

`db.sqlite.model_usage`（`immutable=1` 只读导出）+ `agents/sess_*/agent_*/metadata.json`（原件复制）+ `git log`。本快照之后新增的被动数据（龙柏试点侧）按同法导出即可对账。
