# PROGRESS

> 极短项目快照：重新打开项目 30 秒知道现在在哪。任务地图看 [TASKS.md](TASKS.md)；任务历史看各任务书「完成记录」；架构原因看 [DECISIONS.md](DECISIONS.md)（定向读取：索引定位 → 只读该条）。本文件不追加历史流水（D24）。

- **项目**：浏览器端三维园区编辑器（React 19 + Three.js WebGL2 + zustand + Vite）。一期收官稳定；二期 = Feature/Style/Asset 三层程序化内容体系（0 外部模型文件）。
- **测试基线**：4961 全绿（`npm test` 302 文件 / `check:layers` 688 / `typecheck` 零错 / `check:tasks` warning 56·102 份任务书——三门槛判据式口径见 AGENTS.md，D40；4961 = T031 Step 3 基线〔conifer 族级 Harness +2 文件 +57 用例〕）。
- **当前任务**：**T031 树资产生产流程轻量化基建 in-progress（Step 1+2+3 done 2026-09-30）**——①规则修订 8 项 done〔D46 决策锚〕②ConiferBaseline + Diff 生成器 done〔`docs/procedural-assets/baselines/` 双源三产物 + `scripts/conifer-baseline.mjs`〕③**共享 Harness done**〔`tests/support/procedural-tree/coniferFamilyHarness.ts` 族级断言面（期望值唯一源 = 工程基线，双向对账）+ 4 成员全绿 25 例 + mutation 四类必红 32 例；juniperus band 带缘实测重锁（主代理裁定）〕④族级 Visual Probe〔旧 9 份冻结〕——④待执行；后继 = 第五成员龙柏轻轨试点 + 事后被动成本对账〔三选二——重轨对照组已封存 `docs/process-baseline/`，任务级上界 ≈85.1M〕。**T025 园区设施扩充 in-progress**（批 A/B/C done 2026-09-29–30 已合入 main——13 资产零新配方交付 + family 裁定收口；批 D 消防小件 + 道闸待续，收官门 025.6 未至）。
- **最近 Epic**：T012 针叶乔木族（**epic 收官 2026-09-30**：012.1–012.4 四成员 + 012.5 族门全链——契约草案→转正定稿 80 位零后续修订、四叶语言〔莲座/羽列/绳列/针束〕、17 树皮语言族谱、uv 帧域族级规范、密度谱系定量带；后续增补走 D33.7——第五成员龙柏 = T031 后轻轨试点）｜ T025 园区设施扩充（in-progress：批 A/B/C done 并已合入 main、批 D + 道闸待续，收官门未至）；上一 Epic：T024 资产色卡预设（5/5 收官 2026-09-28，D44+D45）。
- **最近任务**：T012.5 族级验收门（done 2026-09-30——七项全过零 D31.2 修订，T012 Epic 收官）；T012.4 白皮松（done 2026-09-30）；T030 流程优化（done 2026-09-30 关闭）。
- **下一步**：资产扩充线（2026-09-24 共识顺序锁定 + R3-Q1 执行序 2026-09-30）：**T031 流程基建（in-progress——四 Step 结构见任务书）→ 龙柏轻轨试点 + 事后成本对账** → T013–T015 植物族（各族族门承接 presets 非空断言〔D44〕）→ T025 设施（批 D 消防可视五件 + 道闸 025.5 待续；收官门 025.6）→ T026 人车（车辆复用 preset 车身色——**有卡无形态族须扩 resolvePoolKey，记 T026 立项必答**；自行车架停放姿态联动在档）→ T027 自然小物 → T028 建筑/设备（T016 已取消〔T022/D42〕、T019 为 Tone Mapping 占位与色卡无关）。散布链 fade-out 同型驻留随 T003 恢复裁定（D45 #1）。
- **已知阻塞/冻结**：T003 剩余（003.5/003.6/设施返工 + fade-out 散布链随动）待排期；T002.4 遗留②（长椅 GLB 与公园长椅并存策展）建议并入 T004。
- **工作区残留（防误判）**：`screenshots/` 整目录已按 D31.9 入 .gitignore（ref-tmp 参考照片 + 取证工作副本；正式取证已终档 docs/acceptance/）——非任务进行中标志。
- **参考**：宿主架构现状审计 `docs/architecture-audit/`（14 文档，2026-09-15，集成事实参考）。
