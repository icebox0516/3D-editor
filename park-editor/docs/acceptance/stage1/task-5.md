# Stage 1 Task 5 验收记录

记录日期：2026-11-18。范围：实体自然混植花坛、确定性散布与局部更新。真实浏览器为 Playwright 启动的 Chromium（webServer `npm run dev` @127.0.0.1:4173，视口 1440×900）。

## TDD 轨迹

1. **RED（unit）**：新建 `tests/unit/flowerbed.test.ts` 后 `npm run test:unit -- tests/unit/flowerbed.test.ts` 失败于 `Cannot find module '../../src/generation/flowerbed'`（7 个断言未运行）。
2. **GREEN（unit）**：实现 `src/generation/flowerbed.ts`（土壤顶面 ShapeGeometry + 侧面裙边、边缘石块、mulberry32 单流确定性散布、形态槽分组 artifact）后 7/7 通过。期间两处实现修正：土壤顶面（indexed）与侧面（先 non-indexed）merge 失败 → 侧面补索引；测试自身一处 `ids.size`（数组应为 `.length`）笔误修正。
3. **e2e**：新建 `tests/e2e/flowerbed-generation.spec.ts` 4 个测试，覆盖：生成+故障注入保留旧画面/缓存+恢复编辑、点击派生实例选中花坛+顶点连续编辑+快速连续 preset 切换+生成中撤销、20 次顺序局部重算性能、近/中景截图。

## 局部重算性能（计划 Step 5：≥20 次实测，p95 目标 <2000ms）

单跑（`npx playwright test tests/e2e/flowerbed-generation.spec.ts -g "latency budget"`，Playwright Chromium，硬件 WebGL2，dev 模式 Vite）20 次顺序密度切换重算（12×8m 花坛、density 1.6↔0.7↔2.2↔1.1↔1.9 循环，葱莲最多 190 株/轮）：

| 口径 | p50 | p95（nearest-rank） | max |
| --- | ---: | ---: | ---: |
| feedbackMs（提交→主线程画面应用完成） | 88.5 | **93.9** | 94.6 |
| elapsedMs（Worker 内生成） | 5.1 | 8.1 | 8.5 |

**p95 = 93.9ms < 2000ms，达标**（约为目标的 1/21）。20 个样本明细见测试 stdout（feedbackMs 75.3–94.6）。

并行负载参考（`--workers=2` 全量套件内同测试，同机多浏览器竞争）：feedbackMs p50 ≈131 / p95 ≈150.8 / max ≈155.3；worker elapsedMs p95 60.4 / max 87.5。两组环境均远低于目标。

## DEV 故障注入与生产隔离

- `window.__parkDev.failNextGeneration()` 由 `src/dev/diagnostics.ts` 提供，`Viewport.tsx` 仅在 `import.meta.env.DEV` 下动态 import 安装。armed 时下一次生成在 `ledger.begin` 后异步返回同 owner/taskId/sourceRevision 的 `GenerateFailure('开发故障注入')`，随后自动恢复（一次性）。
- e2e 断言：注入后状态栏与右栏显示「生成失败，已保留上一次结果：开发故障注入」；场景快照（children uuid/geometry uuid/实例矩阵）与 `ArtifactCache` 键完全不变；再正常编辑一次后新结果替换成功且状态回 ready。
- 生产构建：`npm run build`（✓ built in 275ms）后 `grep -r "parkDev|failNextGeneration|开发故障注入" dist/` 零命中（grep exit 1）——故障入口未进入生产产物。

## 局部更新与隔离行为（e2e 承证）

- 每区域 `sourceRevision` 单调递增；结果返回核对 `ledger.isLatest`，过期结果记 `ignored` 且不改错误状态（快速 preset 切换场景中中间请求被哨兵作废，最终画面内容与最终源逐位一致）。
- 生成中撤销：密度修改立即 Ctrl+z 后无 failed、状态 ready、画面内容指纹与撤销前一致（撤销回 displayedJson 时不重算）。
- `SceneReconciler` 按 owner Group 原子替换：土壤 Mesh 标记 `userData.supportSurface=true`（唯一支撑面），植物 InstancedMesh 携实例矩阵与 customDepthMaterial；旧 geometry/material/texture/实例缓冲替换后 dispose。
- 点击派生植物/土壤命中即选中所属花坛（沿 owner 链解析）。

## 视觉检查（flowerbed-near.png / flowerbed-mid.png）

近景与中景均经 VLM 亲判 + 像素佐证：花坛抬升于草地之上（0.18m，投影可见）✓；种植土为深褐噪波质感、非平面绿色 ✓；两类植物高矮混植（芒草稀疏高大 + 葱莲细密低矮）✓；植株落土无悬空/穿地 ✓；无黑块、破面、异常色带 ✓。
观察项（非阻塞）：边缘石块几何存在且位置/尺寸由单测锁定（y∈[height, height+0.12]、宽 0.08m），但 0.08m 宽在 12m 花坛上仅占约 0.7%，中景下仅隐约可辨、近景不可辨——视觉偏弱，宽度为计划字面值未调整，如需增强归后续微调。

## 过程中发现并修复的两处真实缺陷

1. **THREE.Clock 弃用警告**：本任务在渲染循环引入 `new THREE.Clock()` 驱动 uTime，three 0.187 已弃用该类，导致既有 `herb-shaders.spec.ts` 的「console 警告仅允许 GPU stall」断言稳定失败。改为 `performance.now()` 计时后该测试恢复通过（复跑 1 passed）。
2. **StrictMode 双挂载下诊断入口被旧实例覆盖**：并行负载下首次动态 import 慢于 effect cleanup，mount1 的延迟回调会用已 dispose 的 controller 覆盖 mount2 已安装的 `window.__parkDev`，导致 generationLog 恒 0、flowerbed e2e 在并行全量中间歇超时（单跑不触发）。修复：effect cleanup 置位后延迟回调直接放弃安装。修复前 3/4 轮并行全量失败，修复后 `--workers=2` 连续两轮 37/37 全绿。

## 全量 e2e 并行波动如实记录

修复上述两项后：`--workers=2` 两轮均 37/37 通过（3.9m/3.9m）。默认并行度（多 worker）一轮 33 passed / 4 failed，失败全部为 Stage 0/Task 2/Task 4 既有测试的 30s 超时或 5s predicate 超时（layout/project-base/region-editing/viewport），无断言差异、单跑均通过——与 Task 4 记录的本机并行负载波动同型，非本任务回归；本任务 4 个 flowerbed 测试在该轮全部通过。

## 最终命令

| 命令 | 退出码 | 实际结果 |
| --- | ---: | --- |
| `npm run test:unit -- tests/unit/flowerbed.test.ts` | 0 | 7/7 通过 |
| `npx playwright test tests/e2e/flowerbed-generation.spec.ts` | 0 | 4/4 通过（1.4m） |
| `npm run typecheck` | 0 | 无错误 |
| `npm run lint` | 0 | oxlint 72 files / 116 rules，0 warning / 0 error |
| `npm run check:isolation` | 0 | `Isolation scan passed` |
| `npm run test:unit`（全量） | 0 | 10 文件 90/90（Task 4 基线 83 + flowerbed 7） |
| `npx playwright test --workers=2`（全量） | 0 | 37/37 通过 ×2 轮 |
| `npx playwright test`（默认并行全量） | 1 | 33 passed / 4 failed（既有测试负载超时，单跑均过；见上节） |
| `npm run build` + dist grep | 0 / 1(无匹配) | ✓ built in 275ms；`parkDev/failNextGeneration/开发故障注入` 零命中 |

## 行为覆盖摘要

- `flowerbed.ts`：土壤顶面（ShapeGeometry rotateX(-π/2) 后位于 params.height，UV 世界米）+ 侧面裙边（0→顶面，外法线，DoubleSide 材质组）+ 底面不渲染；边缘沿轮廓每边石质长方体（宽 0.08、高 0.12、中心 height+0.06、补角 +0.08 长）；散布 mulberry32(region.seed) 单流、先芒草后葱莲，数量 max(1, floor(area·0.08·density)) / floor(area·0.9·density)，最小间距 0.7/0.22，离边 ≥0.25，包围盒采样每株最多 30 次失败即跳过；每株平移+Y 旋转+0.85–1.10 等比缩放，世界位 `[x, height, -y]`；形态 seed `morphSeedOf(assetId, hashCell(seed, index, speciesIndex) % 8)`，按 `{assetId, preset:'default', level:'mid', seed}` 分组，artifact ID 即 `plant:...`，同 seed 合并实例矩阵。
- `generation.worker.ts`：flowerbed 分支调用 generateFlowerbed，成功带 transferable 回传，异常转 GenerateFailure；未实现 operation 维持明确失败。
- `generationController.ts`：区域级 sourceRevision 与 displayedJson 快照 diff；无效/删除作废+清缓存+移除 Group 回中性轮廓；同源在途不重复提交；源变化先哨兵作废再按需重发；结果核对 isLatest；失败保留旧画面与缓存；feedbackMs/elapsedMs 实测日志。
- `sceneReconciler.ts`：owner Group 原子替换，构建失败保留旧画面；soil/paving 标 supportSurface；植物 InstancedMesh（实例矩阵、customDepthMaterial、禁视锥剔除）；旧资源 dispose。
- `materialRegistry.ts` 扩展 soil/border：seed 驱动 64×64 噪波 DataTexture（颜色/粗糙度/凹凸），土壤顶/侧双材质组，石质边缘单材质，dispose 释放纹理。
- `viewportRuntime.ts`：渲染循环驱动 `materialClock.update`（performance.now 计时，uTime 风动）。
- store/UI：`generation` 瞬态（pending/ready/failed + elapsedMs，非撤销数据）；StatusBar 显示「生成中…/生成失败，已保留上一次结果：{msg}」；ContextPanel 选中区域显示生成状态与耗时。
- `Viewport.tsx`：装配共享 WorkerClient（模块级单例 `getWorkerClient()`，与 materialClock 单例同模式，避免 StrictMode 重挂载下 terminate→重建 worker 的偶发脚本加载挂起）+ ArtifactCache + SceneReconciler + GenerationController，订阅 project 修订触发 reconcile，卸载时清理（worker 单例跨挂载复用）。
