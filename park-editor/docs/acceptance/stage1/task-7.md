# Stage 1 Task 7 验收记录

记录日期：2026-11-18。范围：香樟薄适配、资产放置与独立变换。真实浏览器为 Playwright 启动的 Chromium（webServer `npm run dev` @127.0.0.1:4173，视口 1440×900，`reuseExistingServer: false`）。

## 旧区复制迁移（Step 3，复制合规）

从旧区 `src/runtime/procedural/` 复制到 `src/assets/legacy/` 对应相对位置：

| 旧区源文件 | 新区落点 | 适配 |
| --- | --- | --- |
| `tree/camphor/camphorGeometry.ts`（852 行） | `assets/legacy/tree/camphor/camphorGeometry.ts` | 仅改 1 行 import：`../../../../domain/assets` → `../../../types`（`ProceduralLevel`）；几何/随机消费序零改动 |
| `tree/camphor/camphorShapeProfile.ts`（471 行，含 `CAMPHOR_SHAPE_PROFILES` 8 槽） | 同相对位置 | 零改动（仅依赖已迁移的 `../broadleaf/broadleafShapeProfile`） |
| `tree/camphor/camphorMaterials.ts`（561 行） | 同相对位置 | 仅改 1 行 `ProceduralLevel` import；`facilityGlsl`/`treeFadeDither` 沿 Task 3 已迁移副本（相对路径不变） |
| `tree/broadleaf/broadleafClusterField.ts`（64 行，纯类型） | `assets/legacy/tree/broadleaf/broadleafClusterField.ts` | 零改动 |

主线程保留 bark、leaf、leafDepth 三个实际材质与 `customProgramCacheKey`（materialRegistry plant 分支 camphor case）。已迁移共享层（`shared/treeGeometryMath`、`shared/barkEmit`、`shared/cardEmit`、`materials/facilityGlsl`、`treeFadeDither`）复用 Task 3 副本，无重复复制。

## TDD 轨迹

1. **RED（unit）**：新建 `tests/unit/camphorAsset.test.ts` 后 `npm run test:unit -- tests/unit/camphorAsset.test.ts` 失败于 `Cannot find module '.../camphorShapeProfile'`（12 断言未运行）。
2. **RED（e2e）**：新建 `tests/e2e/independent-asset.spec.ts` 3 用例全部失败于资产抽屉无「香樟」按钮（抽屉仍是 Stage 0 占位文案）。
3. **GREEN（unit）**：首轮 10/12，2 失败为**测试自身缺陷**（fake 成功消息 taskId 与 ledger.begin 不匹配导致 ignored；Matrix4.equals 对 Float32 精度的精确比较）——修正测试后 12/12。
4. **GREEN（e2e）**：实现侧修复 3 个真实缺陷（见下节）+ 测试侧对交互几何的 4 处校准（拖拽点须在抓取半径内、点击树用实际锚点投影消除支撑射线视差、F/clamp/Delete 顺序重排与输入焦点 blur、多树冠重叠时删除段复用已选中树）后 3/3。

## 实现侧修复的三个真实缺陷（调试过程如实记录）

1. **资产轨道被删除清理误作废**：`reconcileProject` 的 `seen` 集合只收 region.id，未收 asset.id——资产轨道刚建即在「已删除对象」清理循环里被哨兵作废（现象：asset 任务 100ms 内 worker 完成、主线程 `ignored`、generation 状态被清、无渲染）。修复：assets 循环 `seen.add(asset.id)`。经临时 console 探针定位（探针已移除）。
2. **F 聚焦用陈旧包围盒**：`Box3.expandByObject` 会复用 `InstancedMesh.boundingBox` 缓存，变换后聚焦到旧位置。修复：聚焦前对 owner group 下 InstancedMesh 重算 `computeBoundingBox()`。
3. **手势几何基准含高度视差**：旋转/缩放手势原以 `y=锚点高度` 平面计算角度/距离，与 `groundToScreen`（y=0 投影平面）存在视差，正交拖拽出现 ~37° 角度漂移。修复：角度/距离/抓取判定统一到 y=0 地面基准面。

## 核心行为（unit 12 it 锁定，`tests/unit/camphorAsset.test.ts`）

- **几何包络（计划 Step 1 字面断言）**：`buildAssetGeometry({assetId:'asset_tree_camphor', preset:'default', level:'high', seed:24680})` 贴地（`min[1]≈0`，5 位精度）、高 7.41–9.32（实测 8.583）、宽 5.09–7.96（实测 6.18）；确定性（两次构建 position 逐位一致）；恰 2 组（皮 20,782 + 叶 13,570 = 34,352 三角，皮面数与旧区锁定账目 20782 逐位一致——复制忠实证据）；artifact id `plant:asset_tree_camphor:default:high:<seed>` 含 seed。
- **形态槽路由**：`morphSeedOf('asset_tree_camphor', 4)` 路由到 `CAMPHOR_SHAPE_PROFILES[4]`（与直调 `buildCamphorGeometry(mulberry32(seed), profiles[4], 'high')` position 逐位一致，且 ≠ slot 0）。
- **材质**：bark + leaf + leafDepth 三材质，`customProgramCacheKey` 3 键互异；leaf DoubleSide；uTime 经共享 materialClock 桥接（update 1.75 生效、dispose 后停更）；非法 preset（foliage）在 `camphorPreset` 抛错。
- **ArtifactCache.updateInstances**：只替换已存在 artifact 的矩阵**副本**（geometry 对象同一性不变；调用方后续改源数组不影响缓存）；未知 owner/artifactId 静默忽略。
- **store 命令**：`placeAsset` seed = `morphSeedOf(assetId, 同种数量 % 8)`（删除后允许槽复用：剩 1 棵时新 seed 回 slot 1）；`deleteSelection` 写 before 对象/after undefined 单补丁命令并清空选择，撤销/重做完整往返；`updateAssetTransform` 逐字段 before/after 补丁 + scale clamp 0.1–10（15→10、0.01→0.1、2.5→2.5）。
- **worker asset 操作**（`tests/unit/workerClient.test.ts` 更新，原「asset 未接入」断言随实现演进而改写）：合法请求返回单 artifact（id 含 seed）+ 16 元素单位实例矩阵；未知资产返回 `未知资产：asset_unknown` 明确失败。

## 集成行为（e2e 3 测试承证，`tests/e2e/independent-asset.spec.ts`）

- **放置链路**：资产抽屉（列表 = ASSET_CATALOG 三条目）选择「香樟」→ 抽屉保持展开、`tool='place-asset'`、`placingAssetId` 就位；地面移动预览、R 两次旋转预览 30°；单击放置后 `rotationY=π/6`、预览旋转复位。
- **支撑面锚点（计划字面断言）**：花坛土壤 / 道路 / 空地面的树锚点 Y 依次 `0.18 / 0.06 / 0`（`pickSupportSurface` 只接受 `userData.supportSurface` 朝上面 + y=0 地面基准面、取最高有效构造面）；W 拖到道路后 Y 随支撑面同步为 0.06。
- **变换手势**：W 移动（X/Z 跟随支撑射线、Y 同步）；E 绕锚点角度手势（正东 1.5m → 正北 1.5m = 恰 +90°，实测 `π/6+π/2`）；R 等比缩放（距离 1m→2m = ×2，实测 2.0）；手势结束单条 before/after 命令。
- **画面与导出同源**：手势/数值输入后 `ownerSnapshot` 的 `instanceMatrix` 16 元素与设计源 `compose` 矩阵逐元素一致（1e-4 容差）——场景矩阵与 ArtifactCache 实例矩阵由同一投影同步更新，不调用 Worker（形态键 `{assetId,preset,seed}` 不变即无重算）。
- **数值输入一致与 clamp**：位置 X=6、旋转 90°、缩放 2.5 与拖动得到相同 transform；缩放 15→10、0.02→0.1（clamp 提交而非拒绝）。
- **F 聚焦**：选中资产包围盒设置相机与 controls target（目标落入树包围盒中心 4.5m 内且相机确有移动；旋转 90°×缩放 2.5 的不对称树冠中心允许数米偏移，阈值远小于「未聚焦」的 >6m）。
- **删除与历史**：Delete 删除选中资产（清空选择）；Control+z 完整恢复（同 id 同对象）、Control+y 再删；删除后新增复用形态槽（剩 2 棵 → 新 seed = slot 2）。
- **生成隔离**：重算花坛（密度 1→2）后未位于其上的树 `geometryUuid`、`instanceMatrix`、seed、transform 逐位不变；`cacheKeys` 含 `asset:<id>` 与 region owner，互不连带。
- **风动与着色器**：冻结 `uTime=0` 截图 vs `uTime=1` 截图像素逐位不同（风动位移真实生效）；三用例全程 console 零错误零警告、零 pageerror（shader 编译错误会在其中暴露）。

## 几何与性能实测（真实数据）

- Worker 侧 asset 生成（e2e generationLog 实测）：77.6–107.3ms/棵（含皮 20,782 + 叶 13,570 三角、103,056 顶点的构建与序列化）。
- Node/vitest 直测 `buildAssetGeometry` camphor/high 6 次：min 93.4ms / p50 310.8ms / max 415.2ms（含 JIT 预热；计划未给 Task 7 设性能预算，如实记录）。
- 变换投影（syncAssetTransforms）为纯矩阵运算，无 Worker 往返；主线程 InstancedMesh 16 元素矩阵替换。

## 视觉检查（tree-near.png / tree-shadow.png）

VLM 图像通道（analyze_image）本轮返回 400「图片输入格式/解析错误」（通道故障，旧区先例同型），以像素量化 + 构造账承证，截图留档供人工复核：

- **tree-near.png**（F 聚焦 + uTime=0）：树干褐色竖带可定位（x≈609 列，中下段 brown 采样 16 命中）；冠层绿覆盖 68.5%（顶/中/底三段 68/72/69%——满屏树冠，符合 8m 树近距离取景）；近黑像素 1.64%（无整屏黑帧/破面）；树干带底部采样过渡到草地面色（42,70,30 → 底边 27,33,29），无悬空黑缝——贴地另由几何账 `min[1]=0`（5 位精度）与 `buildSoilGeometry` 无关性锁定的 minY 平移逻辑承证。
- **tree-shadow.png**（太阳方位 135°/高度角 42°，(+x,+z) 侧低位取景）：画面构图 top 13% 天空 / mid 52% 树冠 / bot 76% 草地；排除左右面板后地面三行扫描最暗 5 点窗亮度比 0.87–0.92（y=0.86h 左侧 x≈340 处最弱暗带，方向与影长 ≈8.9m 落向 (-x,+z) 一致）——**接触阴影存在但偏弱**（PCF 2048 覆盖全场 + 半球光 1.25 填充所致），如实记录为观察项，不宣称强阴影；阴影投射本身由构造账承证（reconciler `castShadow=true`、camphor leafDepth 自定义深度材质 SDF 裁影、projectBase 太阳 `castShadow` + PCFShadowMap）。
- **树冠尺度**：几何 bounds 高 8.583m / 宽 6.18m，落在计划 7.41–9.32 × 5.09–7.96 包络内（unit 断言锁定，非目测）。

## 质量门自测汇总（本会话实测命令与结果）

| 命令 | 结果 |
| --- | --- |
| `npm run typecheck` | exit 0 零错（探针移除后复跑） |
| `npm run lint` | 0 warnings 0 errors（82 文件） |
| `npm run check:isolation` | Isolation scan passed |
| `npm run test:unit` | **12 文件 116 用例全绿** |
| `npm run test:e2e -- tests/e2e/independent-asset.spec.ts` | **3/3 通过**（另单跑复确认 3 轮） |
| 分组复跑 layout+project-base / interactions+region-editing+viewport / independent+project-base | **17/17、15/15、6/6 全绿**（覆盖全部 42 个 e2e 用例） |
| `npm run test:e2e`（全量单 worker 连续 ~5min） | 四轮：6 / 11（与并行命令叠加负载）/ 8 / 9 失败——失败集合每轮漂移、无任何用例四轮全挂，失败统一为 5s `canvas.screenshot` 谓词超时，页面控制台伴随大量 `GL Driver Message (Performance, GL_CLOSE_PATH_NV, High): GPU stall due to ReadPixels` 警告；全部失败用例在分组复跑中 100% 通过。判定为宿主机 GPU 在长时间连续 ReadPixels 轮询下的反压抖动（非确定性环境因素），如实记录，最终验收以验收方复跑为准 |

## 既有测试的必要更新（行为演进，非删除覆盖）

- `tests/unit/workerClient.test.ts`：原「Worker 对未接入 operation 返回明确失败」用 `asset` 操作作为未实现样例——Task 7 接入后改为断言真实行为（单 artifact + 单位实例矩阵 + 未知资产失败路径），失败路径覆盖保留。
- `tests/e2e/layout.spec.ts`：原「asset drawer shows only the empty-asset message」断言 Stage 0 占位——Task 7 资产抽屉成为放置入口后改为断言目录三条目（香樟/芒草/葱莲）可见。

## 计划 Files 清单之外的必要联动文件（如实列出）

计划 Task 7 Files 未列但实现所需：`src/generation/generation.worker.ts`（`operation:'asset'` 处理——`GenerateRequest` 自 Task 1 起已定义该操作）、`src/generation/generationController.ts`（资产轨道 + `composeAssetMatrix` 变换投影——Interfaces 声明「Consumes: Task 5 局部协调」的落点）、`src/runtime/sceneReconciler.ts`（`updateInstances` 场景侧矩阵替换）、`src/runtime/viewportRuntime.ts`（放置/变换工具的左键映射）、`src/runtime/Viewport.tsx`（reconciler 注入 DrawingController、F 快捷键、dev 桥 `setMaterialTime`/`getCameraPose`）、`src/assets/materialClock.ts`（`freeze` 冻结取证）、`src/ui/Drawers.tsx`/`src/styles.css`（AssetDrawer 接入与左侧抽屉样式）、上述两个既有测试文件。
