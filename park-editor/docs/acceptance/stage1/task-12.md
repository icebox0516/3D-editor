# Stage 1 Task 12 验收记录

记录日期：2026-11-19。范围：独立查看器模板与 ZIP 源码项目导出——`viewer-template/`（Vanilla TS + Three + Vite 模板工程与锁文件，8 文件）、`src/snapshot/viewerZip.ts`（fflate ZIP 构建 + `assertExportReady` 导出健康检查）、`src/ui/ExportButton.tsx`（文件菜单导出命令）、`scripts/check-isolation.mjs`（扫描 roots 增 `viewer-template`）、`tests/unit/viewerZip.test.ts`（14 用例）、`tests/e2e/viewer-export.spec.ts`（独立安装/构建/运行全链路 1 用例）。新增依赖：`fflate@0.8.3`（计划指定版本）。

## TDD 轨迹

1. **Step 1 模板先建**：`viewer-template/package.json` 先写 `{ "version": "1.0.0" }`，再按计划命令 `npm pkg set` 补齐固定字段（name/private/type/scripts + four versions 读自工程 `package.json`），`npm install --package-lock-only` 生成锁文件。`npm pkg set private=true` 在本机 npm 写出字符串 `"true"`，用 node 改回布尔后重新生成锁文件。
2. **RED**：`tests/unit/viewerZip.test.ts`（14 用例）→ `npm run test:unit -- tests/unit/viewerZip.test.ts` → **Failed Suites: Cannot find module '../../src/snapshot/viewerZip'**——因模块不存在而失败，符合预期红灯。
3. **GREEN 首轮 12/14**：实现 viewerZip + 接线后复跑，2 失败均为测试自身缺陷（如实记录）：`/生成中/` 正则与实现文案「正在生成」不匹配；传递 import 解析的路径拼接漏 `/` 分隔符。修正测试断言与 `resolvePosix` 后 **14 passed (14)**。
4. **模板独立编译冒烟（写 e2e 前提前暴露模板缺陷）**：临时 vitest 用例生成真实 ZIP → 解压 → `npm ci` + `npm run typecheck` + `npm run build`。首轮 typecheck 暴露 6 个模板 TS 错误（never 窄化需 const 变量显式类型注解、`Promise.all` 元素类型、manifest preset 字面量类型）+ 重解压后暴露 `let index` 与 map 回调参数重名；逐项修复后独立 typecheck/build 全过（build 产物 657KB chunk 警告为性能提示非错误），冒烟产物随即清理。

## 模板工程与锁文件（计划 Step 1）

- `viewer-template/`：package.json、package-lock.json、index.html、vite.config.ts（`base:'./'`）、tsconfig.json（`target/module: ESNext`、`moduleResolution: Bundler`、`lib:[ES2022,DOM,DOM.Iterable]`、`types:["vite/client"]`、`strict/noEmit`、`include:["src"]`）、`src/main.ts`、`src/viewer.ts`、`src/snapshotLoader.ts`。只依赖 `three`/`vite`/`typescript`/`@types/three`，无 React、Worker 或编辑器 store。
- 版本逐位一致（单测直接比较字段，非隐式对齐）：模板 `dependencies.three === "^0.187.0"`、`devDependencies["@types/three"] === "^0.187.0"`、`vite === "^8.3.6"`、`typescript === "~7.0.2"`；锁文件解析版本 three 0.187.0 / @types/three 0.187.0 / typescript 7.0.2 / vite 8.3.8，与工程 `package-lock.json` 逐项相同。
- `viewer.ts` 提供 OrbitControls 相机、图层 checkbox、复位视图按钮、`#viewer-error` 错误显示、`?freezeTime=<秒>` 冻结 uTime；`snapshotLoader.ts` 以 `${import.meta.env.BASE_URL}snapshot/manifest.json` 为 manifest URL、二进制相对同一根路径加载，按 Task 11 schema 校验（format/version/endian、批引用、路径安全拒绝 `..`/反斜杠/绝对/协议、二进制长度、arrayType 白名单）并创建 InstancedMesh/Mesh（plant role 实例化 + customDepthMaterial + frustumCulled=false，与编辑器 sceneReconciler 同构）；快照缺失或版本不支持时显示错误且不渲染残缺场景（全部二进制下载校验完成前不挂任何内容）。
- `check-isolation.mjs` roots 增 `viewer-template`；`npm run check:isolation` 通过（模板与 raw 源同样禁止旧区静态/动态 import、绝对路径和 URL 引用）。配套：`tests/unit/scaffold.test.ts` 的最小复刻 fixture 增 `viewer-template/src` 目录（否则临时目录扫描 root 缺失 ENOENT）。

## ZIP 内容与导出暂停（计划 Step 2，单测 14 用例承证）

- **必备文件**：`package.json`、`package-lock.json`、`src/main.ts`、`src/viewer.ts`、`public/snapshot/manifest.json`、`index.html`、`vite.config.ts`（+ tsconfig.json、src/snapshotLoader.ts）全部在位；模板源码过滤 `node_modules/`、`dist/`、`public/` 与测试产物目录后放 ZIP 根目录。
- **raw 源显式清单**（16 项，路径与 ZIP 内目录一一对应；缺任一项构建即失败——`import ... from '...?raw'` 静态 import）：计划 15 项 + 补 `src/assets/legacy/core/random.ts`（`materialRegistry.ts:11` `hashString` 的传递依赖；不补则「传递 import 均能在 ZIP 内解析」不成立，见偏差记档 1）。ZIP 内不含任何 `*Geometry.ts`、geometryRegistry、生成器、Worker、设计源、ArtifactCache、React store 或底图。
- **源码文本断言（计划字面测试）**：全部 `.ts/.json/.html` 源拼合后不含 `generation.worker`、不含 `createFlowerbed`、不含底图 dataUrl、不匹配 `/\.\.\/\.\.\/src|D:\\3D-editor/`。
- **传递 import 可解析**：ZIP 内每个 `.ts` 文件的相对 import（含 type import）经 posix 规约后能命中 ZIP 条目（补 `.ts`/`/index.ts`）；裸说明符（`three`、`three/examples/...`）均在模板 package.json 依赖内。
- **快照一致**：ZIP 内 manifest 可被编辑器 `parseManifest` 校验，相机 = 导出时固化值，二进制字节数与声明逐项一致，图层为 地面/区域/道路/资产 四层（无参考底图层）。
- **确定性**：同一输入两次 `buildViewerZip` 输出逐字节相等（fflate `zipSync(files, { level: 6 })` 不写时间戳，实测两次 Buffer equals）。
- **导出暂停**：pending → `导出暂停：region:r1 正在生成`；failed → 含 owner 与失败消息；stale（项目对象应有结果但缓存缺失）→ `region:r1 画面已过期（尚无生成结果）` / `asset:a1 ...`；全部 ready 且缓存齐备不抛；pending 时 `buildViewerZip` rejects（不产生 ZIP）。`buildViewerZip` 顺序固定：`captureInitialCamera()` → `await recoveryService.flush()` → `assertExportReady()` → 从接受后的最新 store（capture 可能刚提交 set-camera 命令）调 `buildSnapshot`。

## 独立安装、构建与运行（计划 Step 4，e2e 承证）

`npm run test:e2e -- tests/e2e/viewer-export.spec.ts` **两跑均 1 passed（1.2m）**。链路：

1. 编辑器建完整场景（花坛 + 十字路 + 香樟 + 参考底图）→ settled；注入 `failNextGeneration` + 改密度制造 failed → 导出按钮 `aria-disabled="true"`（暂停）；中间值脱离失败态、回填初始密度两次重算后全 ready → `aria-disabled="false"`。
2. 下载 ZIP：`suggestedFilename === '导出验收园区-viewer.zip'`，状态栏「已导出」；ZIP 内 manifest 无 `data:image`、无 `referenceImage`（底图不进查看器）。
3. `mkdtemp` 空目录解压 → 顺序 `npm ci`（10s，25 packages，日志 `viewer-install.log`）→ `npm run typecheck`（`viewer-typecheck.log`）→ `npm run build`（`viewer-build.log`）。
4. `net.createServer().listen(0,'127.0.0.1')` 取空闲端口 → `spawn(process.execPath, [viewerDir/node_modules/vite/bin/vite.js, --host,--port,--strictPort])` 直接启动 Vite Node 入口（不经 npm 子进程链）→ `waitForHttp` → `page.goto(?freezeTime=0)`。
5. 断言：`[data-viewer-ready="true"]` 可见、`canvas` 可见、`#viewer-error` 隐藏；图层 checkbox 恰 4 个且初始全勾选（地面/区域/道路/资产，无「参考底图」）。
6. 交互：取消「区域」→ 截图变化（buffer 不等）；恢复 → 拖动相机 → 截图变化 → 点「复位视图」→ 截图与初始**逐字节相等**（freezeTime=0 确定性渲染）。
7. 控制台零错误零 pageerror；finally 仅 kill 本测试保存的 vite PID（`once('exit')` 等待）并删除本次 `mkdtemp` 目录。

## 视觉对照（人工判读为主，像素差辅助）

- **editor-view.png**（编辑器冻结 uTime=0 的 canvas）与 **viewer-view.png**（查看器 `?freezeTime=0` 同固化机位）经图像模型判读：同一 30–45° 斜俯视机位、同向光照（树影同向）、同内容——中央深褐花坛 + 浅色十字交叉道路 + 左侧孤立树（褐干稀疏枝叶）+ 大面积草地 + 上部浅天空；查看器 overlay 显示「导出验收园区 · 园区查看器」+ 四层 checkbox + 复位按钮。编辑器帧额外含 UI 面板、网格与参考底图（编辑器专属，正确未进查看器）。
- **viewer-layers.png**（关闭「区域」层）：图像模型通道 MCP 400（两次重试，同 030.x 先例记档）；以像素差替代辅助——零依赖 PNG 解码（zlib inflate + unfilter）差分：23,387 像素变化（1.8%），bbox [20,65]–[867,535]，覆盖左上 overlay（checkbox 状态变化）与中央画面（花坛/植物消失），与「区域层关闭」构造账一致。
- 复位 byte-equal 与图层 buffer 差异断言均在 e2e 内硬性验证（两跑均过）。

## 对计划的偏差与记档

1. **raw 清单补 `src/assets/legacy/core/random.ts`**：计划清单 15 项不含它，但 `materialRegistry.ts:11` 传递依赖 `hashString`；计划同时要求「raw 清单的传递 import 均能在 ZIP 内或 npm 包中解析」与独立 typecheck 通过——不补则两者矛盾。补入后清单 16 项，单测对清单有逐项断言。
2. **`assertExportReady` 签名具体化为 `(project, cache)`**：计划 Interfaces 写 `assertExportReady()`；generation 状态从 store 读取，但 `ArtifactCache` 不在 store（Viewport 闭包内），必须传参。`buildViewerZip(project, cache)` 签名与计划一致。
3. **运行时桥扩展**：`editorRuntime.ts` 的 `EditorRuntimeHandle` 增 `cache: SnapshotCacheSource`（`get/entries` 只读视图）并新增 `getEditorRuntime()`；`Viewport.tsx` 注册时传入。这是计划 Files 未列出的 `editorRuntime.ts`/`Viewport.tsx`/`TopBar.tsx` 小幅接线改动（导出按钮需要拿到缓存与菜单入口）。
4. **Windows e2e 的 npm 调用经 `cmd /c npm`**：Node 安全补丁（CVE-2024-27980）禁止 `execFile` 直接执行 `.cmd`（spawn EINVAL）；`runLogged` 在 win32 分支用 `execFile('cmd', ['/c','npm', ...])`，仍为 execFile 顺序执行。
5. **模板代码在工程内不独立 typecheck**：`viewer-template/src/viewer.ts` import `./assets/materialRegistry` 等只在 ZIP 解压后成立（raw 源与模板同放 ZIP `src/` 下）；工程 `tsc -b` 的 include（src/tests）不含 viewer-template，模板的独立 `npm ci/typecheck/build` 由 e2e 临时目录完整承担（上述第 3 步）。
6. **scaffold.test.ts fixture 增目录**：check-isolation roots 扩展的配套最小改动，21 个隔离探针用例恢复全绿。
7. **图像模型通道故障记档**：viewer-layers.png 判读 MCP 400 ×3（另两张正常），按 030.x 先例以像素量化 + e2e byte 级断言三轨承证闭环。
8. **viewer-template/tsconfig.json 含计划未列的三项参数（2026-11-19 裁决补记）**：`skipLibCheck`/`noUnusedLocals`/`noUnusedParameters`——计划 Step 1 的参数清单未列，属合理增强（模板独立 typecheck 零噪声），当时漏记档，此处补记。

## 命令与结果（本任务实际执行）

| 命令 | 结果 |
| --- | --- |
| `npm install fflate@0.8.3` | 0.8.3 装入 dependencies |
| `npm install --package-lock-only`（viewer-template） | 锁文件生成，解析版本与工程 lock 逐项一致 |
| `npm run test:unit -- tests/unit/viewerZip.test.ts` | RED（模块缺失）→ **14 passed (14)** |
| `npm run test:unit` | **15 文件 163 passed** |
| `npm run test:e2e -- tests/e2e/viewer-export.spec.ts` | **1 passed（1.2m）×2 次** |
| `npm run test:e2e -- layout/project-file/interactions` | **25 passed（2.5m）** |
| `npm run typecheck` / `npm run lint` / `npm run check:isolation` | 0 错误 / 0 警告 / 通过 |
