# Task 12：派生资产整体脱离——验收证据

计划：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 12: 派生资产整体脱离」（以文件头部 2026-11-20 三轮裁定块为最新效力）。
语义依据：spec §4.7＋裁定「仅整体脱离、不做逐株脱离、不为派生实例建持久身份体系」＋二轮裁定「映射生命周期（N014）」。

## 实现面

| 文件 | 变更 |
|---|---|
| `src/generation/detachAssets.ts`（新） | 纯函数：`enumerateDetachAssets`（实例表稳定序枚举→独立资产：世界变换矩阵分解、`layer-assets`、名称 `<资产名>（脱离自<源名>）`、形态身份 assetId/preset/seed 原样保留）、`detachOwnerOf`/`detachOwnerOfPath`（region→区域 owner；hedge→`path-network:hedge:<id>`）、`detachSourceNameOf`（路径名与场景树同口径） |
| `src/state/editorStore.ts` | `detach-asset-layer` 语义命令动作 `detachAssetLayer(target, cache)`：单命令「置设计源 `assetsDetached` 标记＋按稳定序追加全部独立资产」；空实例表/已脱离/无派生层不产生命令 |
| `src/generation/generationController.ts` | 脱离后散布剔除：`applyGeneratedResult` 入口按 `latestProject` 的 `assetsDetached` 标记剔除 scatter artifact（缓存/画面/快照同源只留表面构造）；导出 `hedgeOwnerOf` 复用 owner id 约定 |
| `src/domain/project.ts` | `Region.assetsDetached?` / `ParkPath.assetsDetached?`（持久字段，随项目保存/重开） |
| `src/domain/generation.ts`＋`src/assets/geometryRegistry.ts` | `GeneratedArtifact.seed?`：实例类 artifact 携带形态 seed——脱离为独立资产时重建同几何（同 assetId/preset/seed ⇒ 同 artifact id），株形不变 |
| `src/persistence/projectFile.ts` | schema 扩 `assetsDetached: boolean.optional()`（区域/路径两处），脱离标记随 `.park.json` 持久 |
| `src/ui/ContextPanel.tsx` | 「脱离资产层」按钮（花坛区域/organic-band 绿篱路径属性面）：生成未就绪或已脱离禁用（title 说明）；点击带确认提示（株数＋后果），经运行时缓存只读视图读实例表 |

## 身份与撤销语义（2026-11-20 裁定落位）

- **实例身份只在脱离命令边界**：按该 owner 当前 ArtifactCache 实例表稳定序（artifacts 数组序 × 实例矩阵序，确定性生成下同源恒等）枚举，脱离时一次性分配稳定独立 ID。
- **撤销栈持有「独立资产↔原派生实例」映射**：映射由命令补丁承载（after 对象含原派生实例的世界变换与形态身份）。撤销＝一条命令删除全部独立资产＋移除标记（源已变化按源当前状态恢复派生——补丁只碰标记与 assets，不回滚源）；重做复用原独立 ID（同一补丁对象重放，不重新分配）。
- **映射生命周期（N014）**：映射只存在会话撤销/重做；`reset`（打开/新建/恢复）清空撤销栈；保存只存独立资产（ID/变换/图层/形态）与设计源脱离标记，不存命令历史。
- **执行后语义**：该 owner 后续预设/参数修改只重算表面构造（Worker 构造不变，主线程结果入口剔除散布）；表面/构造仍归设计源管理；脱离资产走独立资产既有管线（逐株可选可变换、场景树可见、随保存/重开/查看器导出保留）。

## 测试证据（本会话实测）

### 定向 unit：`tests/unit/detachAssets.test.ts`（10 it，全绿）

命令：`npx vitest run tests/unit/detachAssets.test.ts` → **10 passed**。

覆盖：稳定序枚举（层/名称/seed 保留）＋世界变换逐位分解（位置/Y 旋转/等比缩放）＋几何身份重建同 artifact id；脱离单命令＋撤销恢复派生态＋重做复用原 ID；撤销不回滚源（密度编辑保持）；空表/重复触发保护；绿篱路径脱离；controller 脱离后散布剔除（缓存/画面只留表面、撤销标记后派生恢复）；脱离后改预设/参数只重算表面；重开 rebuildAll 不重复生成散布＋快照携带独立资产（chunks 空、asset batch N 条）；保存/重开（N014）标记与资产持久、重开撤销无效果。

TDD 红灯已验证：实现前 9 失败/1 通过（模块缺失→桩后断言级失败），绿后 10/10。

### 定向 e2e：`tests/e2e/detach.spec.ts`（2 用例，全绿）

命令：`npx playwright test tests/e2e/detach.spec.ts` → **2 passed**。

- 用例 1（脱离→编辑→撤销→重做）：脱离前区域画面含散布植物；确认提示含株数；脱离后区域画面只剩表面（无实例矩阵）、N 个独立资产 owner 生成、日志含脱离后表面重算；**逐株可选可变换**（场景树点选→资产属性面→改位置 X 落 store）；**改密度→表面重算而脱离资产位置/数量不动**；撤销链 Ctrl+Z×3 后派生恢复（区域画面重新含散布植物、缓存只剩区域 owner）；重做链复用原独立资产 ID（逐位相等）。
- 用例 2（保存/重开/导出）：导出健康检查不受脱离影响（aria-disabled=false）；保存 `.park.json` 含脱离标记与全部独立资产；重开后资产/标记保留、**Ctrl+Z 无效果（撤销历史不恢复，N014）**、区域只出表面（无重复散布）；查看器 ZIP manifest：`chunks` 空、`asset:*` batch=N、区域表面 batch 在位。

### 差分截图（脱离前后，冻结材质时间 uTime=0 同帧取证）

| 文件 | 内容 |
|---|---|
| `task-12-detach-before.png` | 脱离前（花坛派生散布，分块实例池渲染） |
| `task-12-detach-after.png` | 脱离后（同机位，独立资产逐株渲染） |
| `task-12-detach-diff.png` | 页内逐像素差分图（变化像素=白） |
| `task-12-diff-stats.json` | changed=43 / total=604,992（ratio≈0.007%） |

差分 43 像素（0.007%）＝抗锯齿/实例路径边缘差异：脱离前后画面逐位几乎一致，植株（位置/形态/朝向）完整保留。

### 轻门（计划 Step 3）＋超额全量

| 门 | 命令 | 结果 |
|---|---|---|
| typecheck | `npm run typecheck` | 绿（零错） |
| 全量 unit | `npm run test:unit` | **39 文件 505 tests 全绿**（含新增 10 it） |
| 全量 e2e | `npx playwright test` | **94 tests 全绿**（default+heavy 两 project，含 detach 2 例、stage1 黄金路径、查看器 ZIP 空目录安装构建） |
| lint（附加自查） | `npm run lint` | 0 errors；4 warnings 均为既有 legacy 资产文件（deadwood/osmanthus/fortunei），非本任务引入 |

测试自起 WebServer/浏览器由 Playwright 管理，会话结束自动清理；未触碰用户已有服务。

## 偏差记档

1. 计划 Files 列出的 `snapshotBuilder.ts` 未修改：脱离资产经既有独立资产 owner 通用链路自然进入快照（batches），散布剔除发生在 generationController 结果入口（与计划「generationController.ts（脱离后散布剔除）」一致），快照消费面无需改动即满足「进入快照/导出健康检查不受影响」语义（e2e 用例 2 实证 manifest）。Files 清单为指示性触点，非承诺逐文件改动。
2. 实际触点超出 Files 清单的最小集：新增 `src/generation/detachAssets.ts`（纯函数承载命令边界身份语义）；`domain/project.ts`＋`persistence/projectFile.ts` 增持久标记 `assetsDetached`（无此标记则重开必然重复生成派生资产，违背「重开保留独立资产」）；`domain/generation.ts`＋`assets/geometryRegistry.ts` 增 `seed` 携带（脱离株形不变的形态身份单源）。
3. e2e 脱离用例花坛用 6×4 m 小面积（控制脱离资产规模约 20 株；断言语义与规格要求不变，逐株/差分/撤销链全覆盖）。

其余无偏差。
