# Task 3b 验收证据：分块实例池段（chunkGrid / instancedPool / 花坛分块接线）

> 范围＝计划 Task 3 Step 4 分块接线段＋Step 1 中分块/裁剪/切档断言面（N024/N025）。
> LOD 契约与缓存段（domain lods / artifactCache 合并失效 / registry 三档 / worker levels）见 `task-3a.md`；
> 基准配方（benchmarkRecipe）、性能冒烟（perf-benchmark spec + Step 6 实测）、查看器 v2（snapshotLoader 分块加载，Step 7）归 Task 3 其余切片，不在本文件。
> 计划依据：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 3: 分块实例化、LOD、基准场景脚手架与双档冒烟」节（文件头部 2026-11-20 三轮裁定块为最新效力；计划文件只读未改）。

## 实现清单

| 文件 | 动作 | 说明 |
| --- | --- | --- |
| `src/instancing/chunkGrid.ts` | 新建 | `buildChunkGrid(sources, cellSize)`：同 cell 实例聚为一个 chunk（含包围球＝实例点外扩源几何半径的包络盒对角线之半）；跨 cell 正确切分（`floor(world/cellSize)`，边界值归较高 cell）；chunk 按 (cellX,cellZ) 升序、源按输入首现序（确定性）；`DEFAULT_CHUNK_CELL_SIZE = 8` |
| `src/instancing/instancedPool.ts` | 新建 | `InstancedPool`：`sync(owner, chunks, parent)` 按 owner 局部替换（块内每实例源恰一组 InstancedMesh；几何按 (sourceId,level) 共享、材质按 (assetId,preset,level) 共享〔N025〕、owner 引用计数释放）；`update(camera)` 块级 frustum＋距离裁剪＋LOD 距离切换带滞后；`resolveRenderLevel` 缺档就近向较高质量档回退；`DEFAULT_LEVEL_ENTER_DISTANCES = {high:35, mid:80}`、`DEFAULT_HYSTERESIS_FACTOR = 1.2`、`DEFAULT_CULL_DISTANCE = 400` |
| `src/domain/generation.ts` | 修改 | `GeneratedArtifact.scatter?: boolean` 散布产物标记（控制器组块判别面；快照 v2〔Step 7〕按此携带分块） |
| `src/generation/flowerbed.ts` | 修改 | 植物实例 artifact 置 `scatter: true`（实例表→分块的判别标记；几何仍只经 lods 承载，T3a 契约不动） |
| `src/generation/generationController.ts` | 修改 | `applyGeneratedResult` 中 scatter artifact 经 `buildChunkGrid(scatter, DEFAULT_CHUNK_CELL_SIZE)` 组块传 reconciler（Task 3 Step 4「generationController 组块」落位） |
| `src/runtime/sceneReconciler.ts` | 修改 | 持有 `InstancedPool`；`apply(owner, artifacts, chunks?)`：scatter artifact 不进逐个渲染（有 scatter 无 chunks＝显式报错）、先池同步（自身原子）再替换逐个对象；`frameUpdate(camera)` 每帧驱动；remove/dispose 经池释放 |
| `src/runtime/viewportRuntime.ts` | 修改 | `onFrame(listener)` 每帧钩子（渲染前调用；返回取消订阅）；dispose 清空监听 |
| `src/runtime/Viewport.tsx` | 修改 | 订阅 `onFrame → reconciler.frameUpdate(camera)`（cleanup 取消订阅） |
| `src/dev/diagnostics.ts` | 修改 | `ownerSnapshot` 指纹改按可渲染叶对象（Mesh/InstancedMesh）深度优先收集——散布植物嵌 chunk 组后容器组不进指纹，e2e 断言语义保留 |
| `tests/unit/chunkGrid.test.ts` | 新建 | 7 it：cell 参数锁／同 cell 聚块＋实例数守恒／包围球覆盖性＋确定性核对面／跨 cell 切分（边界值 8.0→cell 1、-0.1→cell -1，无丢失无重复）／同源跨 cell 切片与 lods 共享／空表与非法输入显式报错／两次组块逐位一致 |
| `tests/unit/instancedPool.test.ts` | 新建 | 9 it：初始值锁（35/80/1.2/400）与 `resolveRenderLevel` 回退／块内每源恰一组＋几何跨块共享＋材质按 (assetId,preset,level) 共享／sync 局部替换与空表清空／remove 引用计数（跨 owner 共享几何最后释放者才 dispose）／一级滞后带（30→high、40 带→high、43→mid、40 带→mid、34→high；切档后同一 mesh 对象与实例矩阵逐位不变＝业务 ID 稳定）／二级滞后（80m×1.2）与缺档回退（只 high 渲染 high、只 low 渲染 low）／frustum 裁剪（出视锥整组隐藏、数据与输入 chunk 逐位不变）／距离裁剪（超 400 隐藏、回近恢复） |
| `tests/unit/generationController.test.ts` | 修改 | 新增 1 it 接线断言：真件编排（真 SceneReconciler + 花坛产物）——散布实例全部走分块（InstancedMesh 只存在于 chunk 组内、chunkId/sourceId 元数据齐全、实例数守恒）、土壤/边缘仍逐个 Mesh、`frameUpdate` 远离超裁剪整块隐藏回近恢复、独立资产 owner（无 scatter）InstancedMesh 直挂不进分块 |

## 设计要点（与计划/N024 逐条对位）

| 计划/N024 要求 | 落位 |
| --- | --- |
| 同 cell 实例聚为 chunk（含包围球） | `buildChunkGrid`：cell＝`floor(worldX/cellSize)`×`floor(worldZ/cellSize)`；包围球＝全部实例点 ± 源几何半径（各档 bounds 对角线之半取最大，档位无关保守）的包络盒，中心＝盒心、半径＝对角线之半 |
| 跨 cell 正确切分 | 实例归属含它的 cell；矩阵切片新建数组（不改动源实例表），lods 共享源几何表引用 |
| 块级 frustum＋距离裁剪 | `update(camera)`：`Frustum.intersectsSphere`（相机 `updateMatrixWorld` 后投影×视逆矩阵）；距离＝相机到球心距离 − 半径（≥0），超 `cullDistance` 隐藏整块；只改 chunk group `visible`，实例矩阵与块数据不动（测试断言输入 chunk 与实例矩阵逐位不变） |
| 块内同组恰一组 InstancedMesh | 每（chunk × 实例源）恰一组；**组键细化＝实例源 (assetId,preset,seed)＋渲染档**——见偏差①（N024「按相同几何、材质和 LOD 组成 InstancedMesh」：seed 选形态槽＝不同几何，一个 InstancedMesh 恰一几何；材质仍按 (assetId,preset,level) 共享〔N025〕，测试断言同键材质对象同一） |
| LOD 距离切换带滞后（进入 d1、退出 1.2×d1） | 每块无状态候选档（取首个距离小于其进入阈值的最高质量档，全不满足取 low）＋有状态步进：候选高于当前立即升档；候选低于当前需距离 > 当前档进入阈值×1.2 才降档（带内保持）；初始 high、首次 update 校正 |
| 切档不改变实例业务 ID | 切档只换 mesh.geometry/material 引用：mesh 对象、name（＝源 id）、userData（sourceId/chunkId）与 instanceMatrix 缓冲全部不动（测试以对象同一性＋矩阵逐位相等断言） |
| 裁剪只影响渲染不影响数据 | 块数据由 chunkGrid 纯函数产出、池零写入；`stats().instances`＝数据侧计数与裁剪无关 |
| 缺档就近向较高质量档回退不报错 | `resolveRenderLevel(available, target)`：可用档中质量不低于目标档的最近者；目标高于全部可用档取最高可用档（T3a `resolveAssetLevels` 同域规则，渲染侧消费） |
| 花坛散布改走分块、独立资产仍逐个 Mesh | flowerbed plant artifact 置 `scatter`；控制器组块→reconciler 池渲染；asset owner artifact 无 scatter → 原逐个 InstancedMesh 路径不变（接线测试双向断言） |
| 初始值 cell 8m／切换 35m/80m，冒烟后按数据定档 | `DEFAULT_CHUNK_CELL_SIZE=8`、`DEFAULT_LEVEL_ENTER_DISTANCES={high:35,mid:80}`（常量锁测试）；**定档依据待 Task 3 冒烟切片（Step 5–6）实测后记档**——本切片只落初始值 |

## 测试证据（TDD 红→绿）

### 红灯（实现前）

```
npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit -- \
  tests/unit/chunkGrid.test.ts tests/unit/instancedPool.test.ts tests/unit/generationController.test.ts
→ Test Files 3 failed (3) / Tests 1 failed | 3 passed (4)
```

失败原因均为新能力缺失：两新文件 `Cannot find module '../../src/instancing/chunkGrid'`（模块未建）；接线测试断言失败 `expected 14 to be 2`（现状花坛植物按整域 InstancedMesh 直挂 owner Group，14 个直挂 mesh vs 期望土壤/边缘 2 个＋植物入 chunk 组）。

### 绿灯（实现后，同命令）

```
→ Test Files 3 passed (3) / Tests 20 passed (20)
```

### 全量 unit（本切片收口）

```
npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit
→ Test Files 27 passed (27) / Tests 269 passed (269)
```

（T3a 基线 25 文件 252 测试 ＋ 本切片 2 文件 17 测试〔chunkGrid 7＋instancedPool 9＋接线 1〕＝ 27/269，算术闭合零意外红。）

### typecheck

```
npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run typecheck
→ exit 0（零错误）
```

### 命名红线

```
grep -rn "lodLevel" park-editor/src park-editor/tests park-editor/viewer-template
→ 零命中（docs 命中仅为 task-3a.md 引用 grep 命令本身的自证文字，非代码）
```

### 受影响 e2e（超完成定义的自查，非重门）

```
npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:e2e -- tests/e2e/flowerbed-generation.spec.ts
→ 4 passed (48.0s)（生成/失败保留/点击派生植物选中花坛/20 轮局部重算时延预算/近中景截图）
   其中 flowerbed-perf feedbackMs p50=71.8ms p95=218.6ms（预算内；Playwright 自起 4173 端口服务，跑后复核端口已关闭）
```

### 隔离自查（超完成定义的自查）

```
npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run check:isolation
→ Isolation scan passed
```

## 修复记录（红灯捕获）

- `resolveRenderLevel` 首版以遍历序返回第一个「质量不低于目标档」候选，误取最高质量档导致目标 mid 坍缩为 high（定向测试红灯捕获：`expected 'mid' to be 'high'` 反向、滞后带断言连锁失败）；改为取满足条件的最后一个候选（＝最接近目标档的可用高档）——与 T3a `resolveAssetLevels` 首版同类缺陷同型修复。
- chunkGrid 包围球测试夹具首版把点 (2,-2) 误当 cell(0,0)（实际 `floor(-2/8)=-1` 落 cell(0,-1)，排序后成为首块致中心断言差 2.5）——测试夹具错误（实现行为正确），改夹具点集为全 z≥0 后转绿。
- `apply()` 首版在池同步抛错路径泄漏已构建 items——补 try/catch 就地释放（旧画面 items 与池均不动）。

## 偏差记档

1. **组键细化**：计划 Interfaces/Step 1 字面「块内按 `(assetId,preset,level)` 恰一组」在本仓数据模型下细化为「块内按实例源 `(assetId,preset,seed)`＋渲染档恰一组；材质按 `(assetId,preset,level)` 共享」。依据：N024 原文「块内按**相同几何**、材质和 LOD 组成 InstancedMesh」——seed 选形态槽（morph slot）＝不同几何，一个 InstancedMesh 恰承载一个 geometry，按字面组键将被迫丢弃形态多样性或错并几何；N025 材质共享语义按字面保留（测试断言同 (assetId,preset,level) 材质对象跨源跨块同一）。
2. **池同步签名**：计划 Interfaces 字面 `InstancedPool.sync(chunks)` 细化为 `sync(owner, chunks, parent)`（按 owner 局部替换）。依据：N024「局部编辑只重算受影响内容」——全池整体替换会使任一区域编辑重建全部 owner 的块组。
3. **flowerbed.ts 增改**：计划 Task 3 Files 的 Modify 清单未列 flowerbed.ts，但 Step 4「flowerbed.ts 输出实例表→generationController 组块」需要散布产物的判别标记（`scatter`），故在 T3a 已改基础上追加一行标记＋注释；几何/lods 契约零触碰。
4. **dev/diagnostics.ts 适配**：`ownerSnapshot` 指纹由「直挂子对象」改为「深度优先可渲染叶对象」——散布植物嵌入 chunk 组后直挂面不再含植物；e2e 断言语义（土壤支撑面唯一、植物实例矩阵在场、指纹确定性）保留。
5. **未验证项**：性能实测（Task 3 Step 6 冒烟，真实 GPU 双档帧率）未执行——归 Task 3 冒烟切片；查看器 v2 分块加载（Step 7）未实现——归查看器切片；快照仍为 v1 单几何（T3a 边界不变，本切片 scatter 标记已为其预留携带面）。块大小/LOD 阈值/裁剪距离均为初始值，定档依据待冒烟数据。
