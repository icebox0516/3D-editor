# Task 3d 验收证据：查看器同步 v2（manifest v2 / snapshotLoader v2 / 分块切档 / 同机位对照 / 多档全链合拢）

> 范围＝计划 Task 3 Step 7＋多档全链合拢（2026-11-20 终审裁定 1「验收升级为生成→缓存→保存→加载→切换全链」＋二轮裁定 3「快照 manifest 只记实含档位」）。
> LOD 契约与缓存段（T3a）、分块实例池（T3b）、基准配方与性能冒烟（T3c）见 `task-3a.md` / `task-3b.md` / `task-3c.md`。
> 计划依据：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 3」节（文件头部 2026-11-20 三轮裁定块为最新效力；计划文件只读未改）。

## 交付物

| 文件 | 动作 | 内容 |
|---|---|---|
| `src/snapshot/manifest.ts` | 修改 | **v2 格式**：`SNAPSHOT_VERSION=2`＋`lodStrategy`（chunkCellSize/levelEnterDistances/hysteresisFactor/cullDistance）＋`chunks`（`ChunkEntry`/`ChunkSourceEntry`——owner 图层、包围球、按源实含档位→几何寻址表、块实例矩阵）＋`leveledGeometryId(id,level)`＝`` `${id}.${level}` ``＋`chunkInstanceFile`＋`readChunkInstances`＋路径布局 `chunks/<chunkId>/<sourceId>.bin`（三种布局白名单＋路径安全校验）；版本门＝只支持 2，**v1 与未知版本明确报错**（N022 口径，不静默降级）；档位校验（level ∈ high/mid/low、块源档位与几何 level 一致、重复/空表报错） |
| `src/snapshot/snapshotBuilder.ts` | 修改 | v2 构建：**scatter artifact 与 generationController.buildChunksOf 同一谓词＋同一纯函数 `buildChunkGrid`＋`DEFAULT_CHUNK_CELL_SIZE` 组块**为 chunks（实例矩阵按块切片，不再进平铺 batch）；多档几何按实含档各记一条（`ensureGeometry` 去重、档位质量序确定性排列）；非散布 lods artifact 取最高实含档（`renderGeometryOf`，与 sceneReconciler 渲染档一致）；`lodStrategy` 写自编辑器 InstancedPool 常量（**同一策略单源**）；散布源 lods 为空→明确报错「无任何实含档位」（缺档不冒充） |
| `src/snapshot/viewerChunks.ts` | 新建 | **ZIP 安全分块 LOD 运行时**：`ViewerChunkRuntime.add/update/dispose`＋`resolveViewerLevel`——块级 frustum＋距离裁剪、距离切档带滞后（进入阈值内立即升档、退出需越过 滞后系数×进入阈值）、缺档就近向较高质量档回退不报错、切档只换 geometry/material（mesh 对象/实例矩阵/块数据不动）、几何按 (sourceId,level) 共享、材质按 (assetId,preset,level) 共享（N025）。只 import three 与 `src/assets`（ZIP 既有闭包），不 import 编辑器 domain/instancing（保持查看器 ZIP 边界） |
| `src/snapshot/viewerZip.ts` | 修改 | RAW_SOURCES 增 `src/snapshot/viewerChunks.ts`（查看器模板消费同一运行时源码） |
| `viewer-template/src/snapshotLoader.ts` | 修改 | **v2 加载**：`SUPPORTED_VERSION=2`（v1 明确报错「不支持的快照格式版本：1…v1 快照请用导出它时的查看器打开」）；解析 `lodStrategy`＋`chunks`（与编辑器 parseManifest 同规则：owner 图层引用、档位白名单、几何档位一致性、重复 ID、stride/路径安全）；二进制批量拉取扩展块实例矩阵；块→`ViewerChunkRuntime.add(chunk, layerGroup)`（几何按 manifest 条目只建一份、跨块跨档共享）；`LoadedSnapshot` 增 `chunkRuntime` |
| `viewer-template/src/viewer.ts` | 修改 | 渲染循环每帧 `snapshot?.chunkRuntime.update(camera)`（controls.update 后、render 前）；修复 render 首调引用后置声明（`snapshot` 声明前移） |
| `tests/unit/snapshot.test.ts` | 修改 | 26 it（原 17 it 重写/扩展＋新增 manifest v2／全链 describe）；详见下节 |
| `tests/e2e/viewer-export.spec.ts` | 修改 | 同机位对照截图落 stage2（编辑器帧＋查看器初始相机帧＋查看器远距 LOD 帧）；导出场景为 v2 快照（花坛散布走 chunks），ZIP 内独立安装、typecheck、build、serve、渲染全链过门 |
| `src/generation/flowerbed.ts` | 修改（重门处置②） | 散布植物请求档位＝物种 catalog 声明全档（`plantLevelsOf`→`availableLevelsOf` 单源；缺省单档物种仍单档）——编辑器花坛 LOD 距离切档可见 |
| `playwright.config.ts` | 修改（重门处置①） | perf project `dependencies: ['default','heavy']`——全量门中 perf 在 heavy 收口后串行（probe 实测无序 project 并行、依赖完成才启动依赖方）；单跑 `--project=perf --no-deps` 不受影响 |
| `src/instancing/chunkGrid.ts` | 修改（重门处置⑤） | `DEFAULT_CHUNK_CELL_SIZE` 注释补记 8m（编辑器/快照）与 12m（基准配方）两层取值依据与同源关系 |

## 多档全链断言（验收不以「Worker 返回多档」为满足）

`tests/unit/snapshot.test.ts`「多档全链」describe，三 it：

1. **同一设计对象三档全链**：真实 `buildAssetLods`（香樟、固定 seed 4242）先 high 单档、再补 mid/low——**ArtifactCache 同修订号两次接受合并成全档单 artifact**（缓存补齐语义在全链中的实况）→ `buildSnapshot` → `parseManifest`：
   - 快照 chunks 只记实含档（合并补齐后三档齐）；
   - **加载侧逐档还原**：三档几何经 `readGeometry`（manifest 声明×二进制文件）与生成器输出逐位相等；
   - **距离切档带滞后**：加载重建的块进 `ViewerChunkRuntime`（manifest lodStrategy 驱动），相机表面距离序列 30→40→50→36→30→90→50 断言档位 high→high→mid→mid→high→low→mid（40/36 两步为滞后带内保持）；
   - 切档不换 mesh 对象、实例矩阵逐位不变（业务 ID 稳定）；
   - 同块只有 mid 档的第二实例源在任何目标档下渲染 mid（**缺档就近向较高质量档回退不报错**）；
   - 超 `cullDistance` 整块隐藏、块数据与矩阵不变（裁剪只影响渲染），回近恢复。
2. **查看器切档策略与编辑器 InstancedPool 逐步等价**：同一 scatter 输入经同一 `buildChunkGrid` 进编辑器池、经快照加载重建进查看器运行时，同相机距离序列（30…200）逐步断言两者渲染档位相等——「同一策略」的行为锁（非仅常量比对）。
3. **`resolveViewerLevel` 与编辑器 `resolveRenderLevel` 全组合等价**：7 种可用档集×3 目标档逐一相等＋三条回退样例（['mid'] 目标 high→mid、['high','low'] 目标 mid→high、['low'] 目标 high→low）。

另：manifest v2 describe 断言 `lodStrategy` 与编辑器常量（`DEFAULT_CHUNK_CELL_SIZE`/`DEFAULT_LEVEL_ENTER_DISTANCES`/`DEFAULT_HYSTERESIS_FACTOR`/`DEFAULT_CULL_DISTANCE`）逐位一致；v1（version:1）与未知版本（3/99）均明确报错。

## TDD 红→绿

- **红灯 1**（新运行时缺失）：`npm run test:unit -- tests/unit/snapshot.test.ts` → `Cannot find module '../../src/snapshot/viewerChunks'`（suite 加载失败）。
- **红灯 2**（manifest v2 契约缺失）：占位 stub 后复跑 → `TypeError: leveledGeometryId is not a function`（manifest.ts 尚无 v2 导出）。
- **绿灯**：实现后同命令 `Test Files 1 passed / Tests 26 passed`。

## 门与实测（本会话实际执行）

| 门 | 命令 | 结果 |
|---|---|---|
| 定向 unit（完成定义） | `npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit -- tests/unit/snapshot.test.ts` | **26 passed**（`.` 分隔符修正后复跑同样 26 passed） |
| typecheck（完成定义） | `npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run typecheck` | **exit 0**（首轮红 6 处 TS2571＝篡改测试的 unknown 索引，修 typed 访问器后绿） |
| 全量 unit | `npm --prefix …/park-editor run test:unit` | **27 文件 / 278 passed**（T3c 基线 269 − 旧 snapshot 17 ＋ 新 26＝278，算术闭合零意外红） |
| 隔离 | `npm --prefix …/park-editor run check:isolation` | **Isolation scan passed** |
| 命名红线 | `grep -rn "lodLevel" park-editor/src park-editor/tests park-editor/viewer-template` | **零命中**（docs 命中仅 task-3a/3b 引用 grep 命令的自证文字） |
| 重门段自查·查看器导出 e2e | `npx playwright test tests/e2e/viewer-export.spec.ts --project=heavy --no-deps` | **1 passed（1.1m）**——导出 v2 ZIP（315 条目）在空目录 `npm ci`＋`npm run typecheck`＋`npm run build`＋vite serve＋渲染全过；图层交互/复位逐字节恢复等既有断言保留 |

## 同机位对照截图（人工判读留档，非像素比对）

| 文件 | 内容 |
|---|---|
| `task-3d-editor-frame.png` | 编辑器导出时视口帧（freezeTime=0；`captureInitialCamera` 在导出时把该机位固化进 manifest.camera） |
| `task-3d-viewer-frame.png` | 查看器初始相机帧（＝manifest.camera＝同一机位，freezeTime=0）——花坛散布植物经 v2 chunks 渲染、香樟经 batch 最高档渲染 |
| `task-3d-viewer-far-lod.png` | 查看器远距帧（初始相机距离 ≈53m〔√(32²+28²+32²)〕，滚轮拉远 26 步 ≈200m，越过 mid 进入带×1.2＝96m、未超 400m 距离裁剪）——花坛散布源实含声明全档（重门处置②），此时按 manifest lodStrategy 渲染 **low 档**。页面无档位激活探针（模板不带 dev bridge）：切档发生由机制承证（lodStrategy 消费＋resolveViewerLevel 语义＋全链单测同距离序列断言），本帧只作对照留档，不作档位激活断言 |

三帧 PNG 均经解码校验非空（IHDR/IDAT 可解、字节值分布 85/85/41——远距帧介于近距帧与裁剪空景〔25〕之间，与远景低档几何仍可见一致）。**分辨率不同**（编辑器视口 1104×548 vs 查看器全窗 1440×900）：同机位＝同相机 position/target（e2e 复位逐字节恢复断言承证确定性），跨产品不做像素级比对。编辑器帧含网格线/选中描边等编辑器叠加，判读以场景物体（花坛/香樟/道路/阴影）对照为准。

## 门失败修复轮（如实记档，2 轮）

1. **ZIP 内 typecheck 红 1 处**（首轮 heavy e2e）：模板 `snapshotLoader.ts` 以原始 `level: string` 索引 `Partial<Record<LevelName,…>>`（TS7053）——编辑器 typecheck 不含 viewer-template（tsconfig 边界），由 ZIP 内 `tsc --noEmit` 捕获；修＝档位白名单已由 parseManifest 校验，显式 `level as LevelName`。
2. **查看器运行时二进制长度不符**（第 2 轮 heavy e2e）：`aBend.bin 需要 404424 字节，实际 2254 字节`——2254＝vite dev 的 SPA 回退 index.html。**取证**（导出 ZIP 落盘比对＋temp 目录起 vite curl）：ZIP 本身 manifest×条目全一致（0 问题）；vite 8.3.8 静态服务对 `%3A`（`:`）/`%2F`（`/`）转义路径正常服务、**对 `%7C`（`|`）转义路径回退 index.html**。首版 `leveledGeometryId` 分隔符取 `|` 触发。**修**＝分隔符改 `.`（encodeSnapshotId 保留字符集 [A-Za-z0-9-_.] 内、不产生转义；生成器 id 文法不含 `.`，理论撞名由 manifest 唯一几何 ID 校验兜底明确报错）。修复后定向 unit 26 绿＋heavy e2e 1 passed。
3. 模板 `viewer.ts` render 首调引用后置 `let snapshot`（TDZ 隐患）——实现期内自查发现并前移声明（无红灯暴露，如实记档）。

## 重门独立评审处置（2026-11-21，五条逐条处置）

| # | 评审问题（severity） | 处置 | 结论 |
|---|---|---|---|
| 1 | perf 与 heavy project 都只依赖 default、互不排序，全量 e2e 门可并发——perf fps 采样被 heavy（npm ci/build/浏览器负载）污染（playwright.config.ts:60,69）（medium） | **修复**。先用本仓 probe 实测验明评审事实：三个 6s spec、两个无依赖 project＋一个带依赖——无序 project 同拍启动（ALPHA/GAMMA 起始差 19ms＝并行），dependencies 完成后才启动依赖方（BETA 在 GAMMA 结束后 +509ms）——「只排 default 会让 perf 与 heavy 并发」成立。修＝perf `dependencies: ['default','heavy']`（多依赖串行语义再经 probe 验证：BETA〔deps alpha+gamma〕在两者都结束后才启动）。单跑 perf 仍可 `--project=perf --no-deps`（T3c 既有用法不受影响）。配置注释同步记档 probe 依据 | 已修复＋实测验明 |
| 2 | 编辑器内唯一散布生产者（花坛）只请求 [mid] 单档，catalog 三档声明在编辑器散布链路未消费——花坛 LOD 切档恒为缺档回退（flowerbed.ts:51,248-252）（low） | **修复**。T3a 的「花坛实含 mid 档」边界在 T3b 分块接线后失效为能力缺口：分块池的切档对花坛不可见。修＝`plantLevelsOf(assetId)` 请物种 catalog 声明全档（`availableLevelsOf` 单源；缺省单档物种仍单档——缺档不冒充），TDD 红（`toEqual(['mid'])` vs `['high','mid','low']`）→绿。实测代价：花坛 e2e 20 轮局部重算 worker elapsedMs p95 15.2ms／feedbackMs p95 79.8ms（预算 <2000ms，远低于门）；全量 unit 278 绿 | 已修复＋预算实测 |
| 3 | task-3d「查看器远距 LOD 帧」切档声明与场景能力不符——散布源只有 mid 档时拉远不发生切档（回退 mid），该帧不是切档证据（task-3d.md:59 与 spec:338-339）（low） | **修复**（两层）。①评审时点属实：当时导出场景散布源单档 mid，帧非切档证据——如实认领为证据声明缺陷。②处置②修复后导出场景散布源实含三档，~200m（低档带内、未超 400m 裁剪——首版 48 步拉到 ~620m 会整块裁隐，步数修正为 26 步）下拉远即渲染 low 档；spec 注释与本文档该行改写为「无页内档位激活探针（模板不带 dev bridge），切档发生由机制承证（lodStrategy 消费＋resolveViewerLevel 语义＋全链单测同距离序列断言），帧只作对照留档」。heavy e2e 重跑 1 passed，帧刷新（36KB 裁剪空景→117KB 低档可见，解码校验字节值分布 41 介于近距 85/裁剪 25 之间） | 已修复（声明改真＋场景能力补齐） |
| 4 | 计划 Step 7 字面「携带分块与各 LOD 几何」落地为仅散布产物按档携带；非散布多档 artifact（独立资产）只写最高实含档（snapshotBuilder 非散布分支）——已声明偏差，报备确认（low） | **书面反驳，维持现状**。依据：①消费面对齐——查看器与编辑器对独立资产均为单 mesh 定档渲染（编辑器 sceneReconciler `renderGeometryOf` 最高实含档＝T3a 落位，查看器 v2 同策略），距离切档的唯一消费面是分块散布产物；快照为独立资产携带全部档位后**无任何代码路径消费**（无切档触发面），只增 ZIP 体积与加载字节。②缺档不冒充语义两侧一致：非渲染档 id 不写入，读取缺失档明确报错有测试断言（snapshot.test「readGeometry 纯数据往返」非散布非渲染档 toThrow「不存在的几何」）。③扩面点明确：若后续需要独立资产距离切档，变更点＝builder 非散布分支写全部实含档＋模板为 batch 建多档表，v2 格式已具备按档寻址能力、不需升版。原偏差 3 记档保留 | 反驳成立，维持记档偏差 |
| 5 | 冒烟定档 cell 12m 只写入基准配方；编辑器组块与快照 lodStrategy.chunkCellSize 仍 8——两层取值未在常量注释记档依据（benchmarkRecipe:76,102 与 chunkGrid.ts:12）（low） | **修复（注释记档）**。两层取值为有意分层：12m 依据＝10 万级实例/百米级基准场地冒烟迭代（perf-smoke.md §4：cell 8→12 绘制调用 −47%）；编辑器首版场景（花坛尺度数米–数十米、实例密度远低）未做编辑器尺度实测，维持 8m，后续 N024/N025 迭代可按编辑器实测再定档。chunkGrid.ts `DEFAULT_CHUNK_CELL_SIZE` 注释已补记分层依据与同源关系（快照 lodStrategy.chunkCellSize 与该常量同源）。不在无编辑器尺度实测的情况下把 12 抄进编辑器缺省（无数据定档反而违背「按数据定档」） | 已记档（注释），取值维持分层 |

### 处置轮门复跑（本会话实际执行）

| 门 | 命令 | 结果 |
|---|---|---|
| 定向 unit（处置②红→绿） | `npm run test:unit -- tests/unit/flowerbed.test.ts` | 红 1 failed（`['mid']` ≠ `['high','mid','low']`）→ 修复后 **8 passed** |
| typecheck | `npm run typecheck` | **exit 0**（含 flowerbed 新类型引用） |
| 全量 unit | `npm run test:unit` | **27 文件 / 278 passed**（处置后复跑，零回归） |
| 花坛 e2e（处置②预算验证） | `npx playwright test tests/e2e/flowerbed-generation.spec.ts --project=default --no-deps` | **4 passed（32s）**——20 轮局部重算 worker elapsedMs p50 10.7/p95 15.2ms、feedbackMs p50 68.4/p95 79.8ms（预算 <2000ms） |
| heavy 查看器导出（处置③帧刷新） | `npx playwright test tests/e2e/viewer-export.spec.ts --project=heavy --no-deps` | **1 passed（1.1m）**×2（步数修正前后各一次，最终帧＝26 步 ~200m 低档带） |
| project 并行/依赖语义（处置①依据） | temp probe（3 spec×3 project 时间戳，两次） | 无序 project 并行（同拍启动）／dependencies 串行（含多依赖）——已验明后清理 temp |
| perf project | 未复跑（配置仅增排序依赖；单跑命令 --no-deps 语义不变，probe 已验依赖行为） | 未验证项如实记档 |

## 偏差记档

1. **模板运行时为镜像实现而非共享模块**：查看器分块 LOD 运行时（`src/snapshot/viewerChunks.ts`，随 ZIP 打包给模板消费）与编辑器 `InstancedPool` 是两份实现——编辑器池携带 owner 引用计数/局部替换生命周期且类型闭包牵连 domain（domain/project 在 ZIP 禁入清单），整体打包违反 Task 12 查看器边界。同策略由三重锁定承证：manifest `lodStrategy` 数据单源（builder 写自池常量）＋同距离序列逐步等价测试＋回退函数全组合等价测试。
2. **同机位对照为人工判读材料**：编辑器视口与查看器全窗分辨率/叠加层不同，不做像素级比对（机位同一性由 captureInitialCamera→manifest.camera→查看器复位逐字节恢复断言承证）；远距 LOD 帧无档位激活断言（模板无页内档位探针，见重门处置③）。
3. **非散布 lods artifact（独立资产）快照只记渲染档**（最高实含档、与编辑器 sceneReconciler 渲染档一致）——「携带各 LOD 几何」按消费面落位在分块散布产物（距离切档的唯一消费面）；独立资产在编辑器与查看器均为单 mesh 定档渲染，携带未消费档位只会徒增 ZIP 体积。缺档不冒充两侧一致（读取缺失档明确报错有测试）。〔重门评审 #4 报备确认，书面反驳维持——见处置表〕
4. **快照 manifest v2 携带的 `lodStrategy.chunkCellSize` 为组块时实际值**（查看器消费预组块数据、不重切 cell；该字段作快照溯源面），切档/裁剪值由查看器运行时实际消费。编辑器 8m/基准 12m 两层取值依据已记档 chunkGrid 常量注释（重门处置⑤）。
5. stage1 验收 PNG（editor-view/viewer-view 等 18 件）与 `stage1/snapshot-manifest.json`（现为 v2 内容）由本任务 e2e/spec 重写刷新——同一场景的确定性刷新取证（T3c 偏差 5 同型）。
6. **未验证项**：`local-regeneration` heavy spec 与 perf 项目未在本切片执行（归编排器任务边界重门全量 e2e；perf 经重门处置①增排序依赖后未复跑——probe 已验依赖语义，单跑 --no-deps 语义不变）；模板代码不在编辑器 typecheck 边界内，其类型面由 ZIP 内 `npm run typecheck`（e2e 步骤）承证。
7. **花坛散布请求档位变更**（重门处置②）：由单档 mid 改为物种 catalog 声明全档（当前三资产＝三档）——T3a「花坛实含 mid 档」边界记档由本处置闭合；代价实测远低于预算（见处置轮门表）。

## 附：v2 manifest 示例

`snapshot-manifest-v2.json`（验收目录，由测试写入；fixture 场景）：version 2、8 几何（含 `plant:…:mid:12345.mid` 档位条目）、7 batch、3 chunks（`region:r1/0:0` 等、levels=mid 只记实含档）、`lodStrategy`＝`{"chunkCellSize":8,"levelEnterDistances":{"high":35,"mid":80},"hysteresisFactor":1.2,"cullDistance":400}`。
