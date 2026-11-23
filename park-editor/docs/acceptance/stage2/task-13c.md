# Task 13c：接触阴影定档（N025 框架内近景接触增强）——验收证据

计划：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 13: 技术卫生与阶段 1 遗留清理（重门⑥）」Steps 项 5（以文件头部 2026-11-20 三轮裁定块为最新效力）。
本批范围＝项 5（接触阴影定档）唯一一项；项 1–2 已由 task-13a 承担、项 3–4 已由 task-13b 承担，重门⑥（全量门＋独立评审）不在本批。
验收口径＝**纯视觉观察指标**：固定 seed/机位/环境前后对比截图＋人工判读（N026 口径）——不设数值门槛、不增加任何数值测量流程（2026-11-20 用户裁定降级并二轮收紧；规格本无该数值要求；阶段 1 亮度比 0.87 仅历史记录，本轮未测量任何亮度比/ROI）。

## 实现面

| 文件 | 变更 |
|---|---|
| `src/runtime/projectBase.ts` | 接触阴影定档（Task 13 项 5，计划 Files 点名的光照模块）：半球补光 `HemisphereLight('#d9ecff', '#526044', 1.25 → 1.00)`，其余光照/阴影参数不动（太阳 3.0、PCF 2048、阴影偏差 bias/normalBias 保持 0）。变更随模块原样流入查看器 ZIP 闭包（`src/snapshot/viewerZip.ts:249` raw import）与基准场景（`src/benchmark/main.ts:152` 复用同一 `createProjectBase`），零适配 |

**选档依据（N025 框架内）**：

- 阶段 1 观察记录（`docs/acceptance/stage1/task-7.md:63`）：树基接触阴影「存在但偏弱」，成因＝整场 PCF 2048（覆盖全场 texel ≈8cm 软影）＋半球补光 1.25 对阴影区的填充。
- 性能约束（`docs/acceptance/stage2/perf-smoke.md`）：100k-dgpu 档平均 36.71fps、门 30fps 仅 +6.7fps 余量，且负载集中记档点名「整场阴影 pass」——升阴影分辨率/扩 pass 不在定档手段内（N025 也不允许无条件全量高精度）。
- 计划列出的候选机制「阴影偏差/近距 bias **或** 补光项」中取**补光项**：阴影区（树基接触带/投影内）近似只受半球照明，减档 20% 对阴影区的暗化幅度远大于受光面（受光面以太阳 3.0 主导）——接触感与投影读向增强，太阳主照与阴影 pass 成本不变。
- **阴影偏差保持 0（不为改而改）**：基线帧判读无自阴影条纹（acne）、无投影脱离基部（peter-panning）伪影（见下判读记录）；在 texel ≈8cm 的整场图上微调 depth bias（1 texel ≈0.00032 归一化深度）或加 normalBias 只会引入「接触带被推离基部」的反向风险，无伪影可修。

## 视觉验收协议（固定 seed/机位/环境/时间状态；N026）

- **场景（确定性）**：默认项目环境（太阳方位 135°/高度角 42°、草地 seed 1001、场地 120×90m——`createDefaultProject` 缺省，未改任何设置）＋ 3 株香樟 `asset_tree_camphor`（`placeAsset` 直放：A(0,0,0) 旋转 0、B(9,0,5) 旋转 π/3、C(-7,0,-8) 旋转 π/4；形态槽 0/1/2 → seed 确定）；编辑网格隐藏（`toggleGrid`，防取证帧叠加网格线）。
- **机位（固定两组）**：近景 `position [6.5, 2.2, -4] → target [-1.2, 0.9, 1.6]`（距树 A ≈7.9m 低位，视线覆盖树干基部＋落影带——太阳 135° → 落影朝 (-x,+z)）；中景 `position [22, 11, 22] → target [2, 1, 0]`（11m 高俯瞰三株群影图式）。经 store `recordCameraGesture` 落位。
- **时间状态**：风动冻结 `setMaterialTime(0)`（`evidenceFrame` 同款先例）。
- **采集方式**：Playwright 自起 WebServer（`webServer` 4173 端口）＋**有头真实浏览器窗口**运行一个临时取证 spec（`tests/e2e/_tmp-task13c-visual.spec.ts`，采集后已删除——计划裁定本步无新增定向测试文件，最终态零新增测试文件；spec 全协议＝本文档所述）；运行命令 `TASK13C_TAG=before|after npx playwright test tests/e2e/_tmp-task13c-visual.spec.ts --project=default --headed`。
- **BEFORE 帧**：改动前工作区（T13a/T13b 未提交改动在场、`projectBase.ts` 未动）采集；**AFTER 帧**：仅 `projectBase.ts` 本变更后同命令采集。
- **确定性自证**：前后两次运行页内读回 `WEBGL_debug_renderer_info` 渲染器串与相机位姿逐位一致（`task-13c-{before,after}-meta.json`：渲染器串同为 `ANGLE (NVIDIA, NVIDIA GeForce RTX 2080 Ti (0x00001E07) Direct3D11 vs_5_0 ps_5_0, D3D11)`＝真实 GPU 硬件渲染非 SwiftShader；位姿读回同为 `[22,11,22]→[2,1,0]`）。spec 内断言渲染器串非软件渲染，console/pageerror 零错误零警告。

### 前后对比截图（视口 1440×900，canvas 元素截图）

| 文件 | 内容 |
|---|---|
| `task-13c-before-near.png` | 近景·改动前（树 A 基部＋落影带） |
| `task-13c-after-near.png` | 近景·改动后（同机位/同 seed/同环境/同冻结时间） |
| `task-13c-before-mid.png` | 中景·改动前（三株群影图式） |
| `task-13c-after-mid.png` | 中景·改动后（同上） |
| `task-13c-{before,after}-meta.json` / `-renderer.txt` | 渲染后端与位姿读回留档（前后一致性自证） |

## 人工判读记录（N026 口径·纯视觉定性·无数值门槛）

判读通道＝VLM 图像通道逐帧独立判读（本会话通道可用；阶段 1 task-7 曾遇通道 400 故障记档，本轮 4 帧全部成功）。**未执行任何亮度比/ROI/像素统计测量**（2026-11-20 二轮裁定），以下全部为定性读向：

| 观察项 | BEFORE（基线） | AFTER（定档后） |
|---|---|---|
| 近景·树基接触带 | 存在但弱：树干基部仅一圈「柔和微脏的环」，与日晒草坪差别小，树身贴地锚定感不强 | 明显成立：基部暗带加深并与落影连成一体，树「扎根」读向成立，投影不脱离基部 |
| 近景·投影读向 | 偏弱洗白：投影仅比受光草坪略暗，草坪斑纹在影内几乎同样清晰，如「薄半透明叠加」 | 明显更深：投影与受光面拉开明显档次，冠层镂空的斑驳叶影可辨，影内细节仍可读（不闷不糊） |
| 中景·群影图式 | 三株投影可辨、方向一致，贴地接触弱 | 投影明显更深、各树基部接触暗斑成立，影缘软影自然（PCF 特性，与基线一致） |
| 伪影（回归观察） | 无自阴影条纹/无脱离/无断层 | 同样无（bias 未动，阴影图参数零变化） |
| 整体观感 | 明亮但偏「平」 | 仍明亮自然（受光面几乎不变），明暗对比增强，无过暗/发闷区域 |

结论：**定档达成**——近景接触读向增强成立、无伪影回归、整体观感保持明亮自然；机制落在计划列出的「补光项」内，N025「优先保证近景、中景主要物体的接触感与投影」得到加强而阴影 pass 成本与性能基线零变化。

## 完成定义·定向门（本会话实测）

| 门 | 命令 | 结果 |
|---|---|---|
| typecheck | `npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run typecheck` | **exit 0 零错** |
| 受影响 unit（projectBase 消费面） | `npx vitest run tests/unit/grassWater.test.ts tests/unit/sceneTree.test.ts tests/unit/viewerZip.test.ts` | **3 文件 39 tests 全绿** |
| 受影响 e2e | `npx playwright test tests/e2e/project-base.spec.ts --project=default` | **3 passed (11.7s)** |
| 全量 unit（增测自证，非本批完成定义） | `npm run test:unit` | **40 文件 517 tests 全绿**（＝T13b 收口基线 517，算术闭合，42.81s） |
| lint | **未验证**（非本批完成定义；T13 重门⑥由编排器复跑） | — |
| 全量 e2e / viewer-export / perf | **未验证**（非本批完成定义；归 T13 重门⑥与 Task 14 正式双档验收。补光常数变化不新增任何 pass/绘制成本，projectBase 源码原样进查看器 ZIP 无需适配，风险面由重门全量覆盖） | — |
| 受影响 e2e 的既有副作用（评审后补记，见下节） | `git diff HEAD --numstat -- park-editor/docs/acceptance/stage1/base-default.png` | 二进制改写 625484→620303 字节，处置见「重门评审处置」 |

本步无新增定向测试文件（计划裁定）；临时取证 spec 采集后已删除（最终态 `tests/` 零新增）。

## 重门评审处置（2026-11-23，评审单条·severity low）

**发现**：Task 13c 的受影响 e2e 门复跑（`npx playwright test tests/e2e/project-base.spec.ts --project=default`）再生了阶段 1 验收证据图 `docs/acceptance/stage1/base-default.png`（625484→620303 字节），当时零记档。

**事实核（本会话实测）**：
- 写入点＝`tests/e2e/project-base.spec.ts:66` 的无条件 `page.screenshot({ path: 'docs/acceptance/stage1/base-default.png', … })`——凡含该 spec 的 e2e 运行必然改写该产物；
- 该再生成是既有行为而非本批引入：`git log --oneline -- …/base-default.png` 显示 Task 8（bd01e00）/Task 11（65f6fa1）/Task 12（3620915）提交均携带该产物的二进制改写（历次全量/受影响 e2e 运行再生后随任务提交）；
- 再生图内容核验（VLM 通道）：完整非破损帧——三区 UI＋3D 视口俱在，草坪地面＋网格叠加正常（spec 自身流程先填场地宽度 150/太阳方位角 120 再截图，与读回一致），无渲染伪影；
- 尺寸变小与光照定档方向一致（阴影/接触带区域更平滑、PNG 压缩率更高）。

**处置＝修复（补记档＋保留再生图）**：
1. 本节即补记档：变更来源（T13c 受影响 e2e 门复跑）、性质（反映当前代码真值的再生，与本批近景/中景判读的「阴影更深、整体仍明亮」读向一致）、量化口径不变（阶段 1 `task-2.md:44` 的像素统计是当时运行的量化记录，维持历史记录属性，本轮未做任何数值测量）。
2. 保留再生图而非回滚 HEAD 版：沿既有「e2e 再生产物随任务提交」先例（Task 8/11/12 同型）；回滚反而使产物与当前代码产出脱节。
3. 观察位记档（不另改测试）：写入点无条件再生属既有设计，任何后续含该 spec 的运行（含重门全量 e2e）都会再次改写该产物——如需固定为「仅显式取证时写盘」的门控，归后续卫生批裁定，本批不改测试文件（裁定：本步无新增/修改定向测试）。

## 偏差记档

1. **临时取证 spec（采集后删除）**：计划裁定本步无新增定向测试文件，前后帧取证以临时 spec 经 Playwright 自起 WebServer/浏览器执行后删除交付，协议与命令在本文档全量记录可复现；最终态零新增测试文件、零新增 npm 依赖。
2. **阴影偏差/近距 bias 未动（计划机制三选一）**：计划文字为「阴影偏差/近距 bias **或** 补光项」——基线帧判读无 acne/脱离伪影可修，且在整场 8cm texel 图上微调 depth bias/加 normalBias 有把接触带推离基部的反向风险，定档取补光项单机制，其余保持出厂值，理由记档于实现面。
3. **判读为逐帧独立判读（非并排差分）**：VLM 通道对 4 帧分别判读后由本表对照；未做并排/差分图（裁定取消数值测量流程，辅助像素差分亦未启用以防口径漂移）。判读结论全部为定性读向，阶段 1 的 0.87 亮度比未复测、不作指标。
4. **重门⑥不在本批**：本批为 T13 项 5 实现批次，全量门（lint/check:isolation/全量 unit/全量 e2e/build）＋独立评审由编排器在任务边界执行。
5. **（评审处置）受影响 e2e 复跑再生 `stage1/base-default.png` 且初始零记档**：评审单条（severity low）核实成立——写入点 `project-base.spec.ts:66` 无条件写盘、Task 8/11/12 提交均同型再生（先例）；处置＝本文件「重门评审处置」节补记档＋保留再生图（反映当前定档真值）＋无条件再生写入点作为观察位记档归后续卫生批，本批不改测试文件；再生图内容经 VLM 通道核验完整非破损。
