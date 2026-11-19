# Stage 1 Task 11 验收记录

记录日期：2026-11-19。范围：版本化查看器快照——`src/snapshot/manifest.ts`（格式定义、完整性与路径校验、纯数据二进制读取器）、`src/snapshot/snapshotBuilder.ts`（从 `ArtifactCache.entries()` 构建确定性快照）、`tests/unit/snapshot.test.ts`（17 用例）。本任务纯数据层，无浏览器用例（计划 Files 仅列 unit 测试）；零新增依赖。

## TDD 轨迹

1. **RED**：先写 `tests/unit/snapshot.test.ts`（17 用例）后 `npm run test:unit -- tests/unit/snapshot.test.ts` → **Failed Suites: Cannot find module '../../src/snapshot/manifest'**——因模块不存在而失败，符合预期红灯。
2. **GREEN 首轮 3/17**：实现两文件后复跑，3 过 14 红，失败全部为实现缺陷（如实记录）：
   - `let index` 与 geometries map 回调参数 `index` 重名（PARSE_ERROR）→ 局部变量改名 `geometryIndex`；
   - `validateBinaryAttribute` 强制要求 `itemSize`，但 `index`/`instances` manifest 条目按计划 schema 本无 `itemSize` 字段 → 拆出 `validateBinaryBase`（file/arrayType/bytesPerElement/count 公共校验），attribute 路径额外要求 itemSize，index/instances 各走专字段；
   - `readBinary` 以 `count × itemSize × bytesPerElement` 推字节数，对无 itemSize 的 index/instances 产出 NaN → 改为显式传入 `elements`。
3. **GREEN 终轮**：`npm run test:unit -- tests/unit/snapshot.test.ts` → **17 passed (17)**。

## 核心行为（17 用例承证）

- **确定性（计划 Step 1 字面测试）**：同一 project+cache 两次构建 manifest 与全部二进制逐位一致；全新构造的相同内容输入同样逐位一致（不依赖对象身份）。
- **纯度**：manifest 不含 `referenceImage` 字段、不含底图 Data URL 载荷、不含 `assetLibraryVersion`；图层清单排除 `layer-reference`（计划 Task 8「平面只在编辑器层，不进入 ArtifactCache 或快照」），查看器只拿到 地面/区域/道路/资产 四层。
- **二进制布局完整性（计划字面循环）**：每个 attribute 文件 `byteLength === count × itemSize × bytesPerElement`；index `byteLength === count × 4`；instances `byteLength === count × 16 × 4`。
- **共享几何与独立实例 batch**：两个花坛 owner（r1/r2）引用同一 plant artifact ID（`plant:asset_herb_miscanthus:default:mid:12345`）——manifest.geometries 中该 ID 只有 **1 份**；batches 有 **2 个**（`region:r1/…` 与 `region:r2/…`），`readInstances` 分别还原各自矩阵（平移 1/2 与 10/20），互不覆盖。
- **稳定排序**：几何按 ID、属性按键名、batch 按 ID 排序（含跨 owner kind：asset < path-network < region）。
- **无实例几何**：土壤/边缘/路面/路缘 batch 不写 `instances`（查看器按单位矩阵/普通 Mesh 渲染——Worker 产出即世界坐标）。
- **batch 描述符**：`layerId` 从项目对象解析（region→`layer-regions`、path-network→`layer-paths`、asset→`layer-assets`）；`material` = `{id, role, assetId?, preset?, level?}` 与场景协调器消费的 descriptor 同构；阶段 1 只见香樟 `high` 与草本 `mid`，不伪造 LOD。
- **arrayType 真实性**：`arrayType` 取自 `array.constructor.name`（Float32/Uint16/Uint32 白名单外抛错）、`bytesPerElement` 取自 `BYTES_PER_ELEMENT` 并断言与类型一致；索引统一 Uint32；文件路径 `geometries/<encoded-id>/<attribute>.bin` 与 `instances/<encoded-batch-id>.bin`，编码 = `encodeURIComponent` + `!'()*~` 补转义（`:`→`%3A`）。
- **与当前项目一致**：缓存含项目已不存在的 owner（区域被删后残留）→ `快照导出中止：缓存包含项目已不存在的区域 ghost-region`。
- **往返校验**：`readGeometry` 对 fixture 的全部 8 个几何（含共享几何、无索引几何、仅 position 几何、Uint16 属性）逐位还原 `GeometryData`（attributes/index/groups/bounds `toEqual` 源数据）。
- **篡改必报错（计划 Step 1 尾句）**：format≠park-viewer、version=2、endian=big、批引用不存在几何、批引用未声明图层、实例 stride=12、arrayType=Int8Array、bytesPerElement 与类型不符、文件路径含 `..`/反斜杠/绝对路径/协议（含 `instances/../../secret.bin`）——各自命中明确错误消息；二进制截断/缺失 → `二进制长度与 manifest 声明不一致` / `快照缺少二进制文件`。
- **读取器纯数据**：`readGeometry`/`readInstances` 只用 `{Float32Array, Uint16Array, Uint32Array}` 白名单构造数组（复制到独立缓冲区，避免对齐问题），无 Three.js import、无 `Scene.toJSON()`。

## 实现要点

- `manifest.ts`：`ViewerManifest`/`GeometryEntry`/`BatchEntry`/`BinaryAttribute` 等类型按计划字面定义；`parseManifest(value: unknown)` 手写严格校验（错误消息含字段定位）；`assertSafeSnapshotPath` 白名单两种布局并拒绝 `..`、`\`、前导 `/`、`:`（覆盖协议）；`INSTANCE_STRIDE = 16` 常量单源。
- `snapshotBuilder.ts`：`buildSnapshot(project, cache)` 消费 `cache.entries()`（真实 `ArtifactCache`，经 `TaskLedger.begin + accept` 走入）；同 artifact ID 几何首见写入、后续 batch 复用；`bytesOf` 共享底层缓冲不复制；构建前断言平台小端（大端平台直接拒绝，与 manifest `endian: 'little'` 一致）；manifest 以 2 空格缩进序列化，键序固定 → 输出逐字节确定。
- `package.json`：新增 `snapshot:example` 脚本（`vitest run tests/unit/snapshot.test.ts -t "记录 manifest 示例"`），按需重建验收示例；这是计划 Files 列出「Modify package.json」的落地（计划正文未规定具体内容，本任务无依赖安装）。
- 验收示例：`docs/acceptance/stage1/snapshot-manifest.json` 由测试每次运行重建（确定性内容），即「两个共享 plant artifact 的花坛 + 十字路网 + 香樟」fixture 的真实 manifest。

## 对计划的偏差与记档

1. **`src/generation/artifactCache.ts` 未修改**：计划 Files 列出 Modify，但 Step 3 的要求「缓存 entries 必须含 owner、sourceRevision 和 artifacts」由既有 `GenerateSuccess` 结构原生满足（Task 1 已实现 `entries()` 按 owner key 排序返回），「与当前项目一致」的守卫落在 builder 的 `layerIdOf`（缓存 owner 无法定位项目对象即抛错）。无实际改动需求，如实记档。
2. **快照图层排除参考底图层**：计划 manifest schema 未明说过滤；按 Task 8「底图只在编辑器层，不进入 ArtifactCache 或快照」及本任务注意「快照不得含底图」，`layers` 过滤 `layer-reference`（硬编码常量 + 注释）。若 Task 12 查看器需要五层清单，改一行即可。
3. **`parseManifest` 手写校验而非 zod**：Task 9 的 zod 只用于 `.park.json`；快照模块保持零依赖，便于 Task 12 查看器侧按同一 schema 复用/对照，错误消息也可精确到「批 X 引用了不存在的几何」粒度。
4. **GREEN 首轮 3/17 的实现缺陷两处修正**（见 TDD 轨迹第 2 条），非测试侧修正。

## 质量门自测汇总（本会话实测命令与结果）

| 命令 | 结果 |
| --- | --- |
| `npm run test:unit -- tests/unit/snapshot.test.ts`（计划 Step 4 字面命令） | RED（模块不存在）→ GREEN **17 passed (17)** |
| `npm run typecheck` | exit 0 零错 |
| `npm run lint` | 0 warnings 0 errors（95 文件） |
| `npm run check:isolation` | Isolation scan passed |
| `npm run test:unit`（全量） | **14 文件 149 用例全绿**（= Task 10 基线 132 + 本任务 17，算术闭合） |
| `npm run snapshot:example` | 1 passed（示例 manifest 重建） |

## 结论

计划 Task 11 四个 Step 全部按 TDD 完成：确定性布局、二进制完整性、共享几何单份 + 双 owner 独立实例 batch、往返逐位还原、篡改明确报错、路径安全白名单均由单测承证；示例 manifest 已记录到 `docs/acceptance/stage1/snapshot-manifest.json`（无底图、无编辑器状态、无资产库版本）。Task 12 的 `buildViewerZip` 与查看器 `snapshotLoader` 可直接消费 `buildSnapshot`/`parseManifest`/`readGeometry`/`readInstances`。
