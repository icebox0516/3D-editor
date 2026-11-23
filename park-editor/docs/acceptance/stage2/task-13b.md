# Task 13b：snapshotBuilder 三项 / MOUSE 断言 / viewerZip 三元——验收证据

计划：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 13: 技术卫生与阶段 1 遗留清理（重门⑥）」Steps 项 3–4（以文件头部 2026-11-20 三轮裁定块为最新效力）。
本批范围＝项 3（snapshotBuilder 三项）＋项 4（类型卫生：MOUSE／viewerZip 三元）；项 1–2 已由 task-13a 承担，项 5（接触阴影）与重门⑥不在本批。

## 实现面

| 文件 | 变更 |
|---|---|
| `src/snapshot/snapshotBuilder.ts` | ① 构建前自检：`buildSnapshot` 在写出任何二进制文件前，先对 `cache.entries()` 逐一解析图层归属（缺失 owner／不可落层即抛错），不再边写边查；② `layerIdOf` path-network 分支重写——`memberPathsOf` 按生成链同一单源推导回查三族 owner（道路连通分量 `roadNetworkOwnerId`＝Task 9 成员 ID 排序确定性推导；围墙 `wallOwnerOf`＝Task 7 逐条；绿篱 `hedgeOwnerOf`＝Task 8 逐条），消亡 owner 显式报错（`缓存包含项目已不存在的路径生成源 <id>`，取代阶段 1「借 `paths[0]` 图层」与不含 owner id 的「项目中没有道路」泛化消息）；多图层：按 owner 对应路径各自的 `layerId` 解析，同一道路分量成员跨图层时显式报错（单一 layerId 不冒充）；③ `REFERENCE_LAYER_ID` 私有常量删除，改 import `domain/project` 单源 |
| `src/domain/project.ts` | 新增导出 `REFERENCE_LAYER_ID = 'layer-reference'`（置于既有 `REFERENCE_DEFAULT_OPACITY` 同区），`createDefaultProject` 图层声明行同源消费 |
| `src/domain/sceneTree.ts` | 底图节点 `layerId`、`layerVisible` 与 `layerChildren` 键三处字面量改引用同一单源常量 |
| `src/generation/generationController.ts` | `wallOwnerOf` 加 export（快照自检复用同一 id 单源，不复制 `wall:` 前缀字面量；`hedgeOwnerOf` 原已导出） |
| `src/snapshot/viewerZip.ts` | 冗余三元删除：`storeProject === project ? project : storeProject` 恒等于 `storeProject`，收敛为 `buildSnapshot(useEditorStore.getState().project, cache)`（等价性由既有 viewerZip 测试守卫） |
| `tests/unit/snapshot.test.ts` | fixture 道路 owner `'main'`→`'road:p1'`（对齐 Task 9 分量 ID 语义）＋新增 6 it（见红绿记录）；验收示例 manifest 由测试再生（diff 恰为 batch id `path-network:main/→path-network:road:p1/` 两处×两文件） |
| `tests/e2e/viewport.spec.ts` | **零改动**（MOUSE 项核实为已收敛，见偏差①） |

## TDD 红绿记录（本会话实测）

### 项 3a+3b：构建前路径自检＋多图层落位

- **红**：`npx vitest run tests/unit/snapshot.test.ts` → **4 failed / 26 passed**——①消亡分量 owner `road:p1+p2` 未抛错（静默落 `paths[0]` 图层）；②`paths=[]` 时旧消息「项目中没有道路」不含 owner id（`/road:p1/` 不匹配）；③第二不连通网络在 `layer-assets` 的 batch 错拿 `paths[0]` 的 `'layer-paths'`（expected 'layer-assets' received 'layer-paths'）；④同分量跨图层未抛错。fixture 对齐（`road:p1`）的既有 26 例全绿——红全部来自新断言。
- **绿（首轮）**：同命令 → **30 passed**。
- **回归暴露（诚实记档）**：首轮实现只覆盖道路分量族；`npm run test:unit` → **2 failed / 514 passed**（`hedgePath.test.ts`/`wallPath.test.ts` 快照链用例报 `缓存包含项目已不存在的道路网络 hedge:hedge-x|wall:wall-x`）——path-network 实为三族 owner（Task 7 围墙/Task 8 绿篱逐条），自检须全族回查。
- **绿（终版）**：`memberPathsOf` 三族单源回查＋新增围墙/绿篱落位与消亡 it 后：`npx vitest run tests/unit/snapshot.test.ts tests/unit/hedgePath.test.ts tests/unit/wallPath.test.ts tests/unit/viewerZip.test.ts` → **4 文件 98 tests 全绿**。

### 项 3c：REFERENCE_LAYER_ID 收敛单源

- **红**：测试 import `REFERENCE_LAYER_ID`（尚无该导出）→ **1 failed / 30 passed**（「Task 13 技术卫生：REFERENCE_LAYER_ID 单源」用例红）。
- **绿**：`domain/project` 导出＋三模块接线后并入上轮全绿（同源断言＝默认图层声明含该常量＋sceneTree 底图节点 `layerId`===常量＋manifest 图层清单不含该常量——任一模块漂移为私有字面量即红）。

### 项 4a：viewerZip 冗余三元

- 纯重构（计划明示「diff 等价性由既有测试守卫」）：删除前 `npx vitest run tests/unit/viewerZip.test.ts` → **14 passed**；删除后同命令 → **14 passed**（守卫套件前后一致；计划文字「既有 16 测试」与实际 14 it 的计数出入见偏差②）。

### 项 4b：MOUSE 双重断言

- **零代码改动，核实已收敛**（证据链）：
  - 阶段 1 基线（commit `4d291a1`）`src/runtime/viewportRuntime.ts` setTool 内即「MOUSE 双重断言」本体：`null as unknown as THREE.MOUSE`（双重类型断言）；
  - 阶段 2 Task 2（commit `7bb3913`，导航手势重写）已删除该双重断言——`git log --oneline -S "null as unknown as THREE.MOUSE" -- park-editor/src` 仅两笔：`4d291a1`（引入）→`7bb3913`（移除）；
  - HEAD 复核：`git grep -n "MOUSE" HEAD -- park-editor/src park-editor/tests | grep -i "as unknown|as any"` 零命中；现行赋值 `controls.mouseButtons.LEFT = … ? THREE.MOUSE.ROTATE : null` 对 `@types/three` 的 `mouseButtons: { LEFT?: MOUSE | null | undefined; … }`（`node_modules/@types/three/examples/jsm/controls/OrbitControls.d.ts:178-182`）零断言类型安全——收敛度优于计划的「一次类型安全断言」（零断言）；
  - 计划 Files 指向的 `tests/e2e/viewport.spec.ts` 在基线与 HEAD 均**无任何 MOUSE 断言**（`git grep -c "MOUSE" 4d291a1|HEAD -- …/viewport.spec.ts` 双零命中），无可收敛对象。类型安全由本批 typecheck exit 0 自证。

## 完成定义·定向门（本会话实测）

| 门 | 命令 | 结果 |
|---|---|---|
| 定向 unit（快照） | `npx vitest run tests/unit/snapshot.test.ts` | **32 passed**（含新增 6 it） |
| 定向 unit（双文件） | `npx vitest run tests/unit/snapshot.test.ts tests/unit/viewerZip.test.ts` | **2 文件 46 passed**（32＋14） |
| typecheck | `npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run typecheck` | **exit 0 零错** |
| 全量 unit | `npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit` | **40 文件 / 517 tests 全绿**（T13a 基线 511＋本批新增 6，算术闭合；42.8s） |
| lint（增测自证，非本批完成定义） | `npm run lint` | exit 0；4 warning 全在既有 legacy 迁移资产（与 T13a 记录同集），零涉及本批文件 |

## 偏差记档

1. **MOUSE 项零代码改动**：计划「MOUSE 双重断言收敛为一次类型安全断言」的目标状态（消除 `null as unknown as THREE.MOUSE` 双重断言）经 git 取证已由阶段 2 Task 2 的导航重写达成（基线引入→Task 2 移除，见上），HEAD 零残留、现行写法零断言类型安全；计划 Files 指向的 `tests/e2e/viewport.spec.ts` 在基线与 HEAD 均无 MOUSE 断言可改。本批按「未为改而改」处理（同 T13a 偏差② recoveryDb 先例），以取证＋typecheck 绿交付。
2. **「既有 16 测试」计数出入**：viewerZip.test.ts 实际 14 it（ZIP 内容 8＋assertExportReady 5＋锁文件 1）；三元删除的等价性由该 14 例前后双绿守卫，守卫语义不变。
3. **自检范围覆盖三族 owner（计划文字只点名「路径」）**：path-network owner 实为道路分量/围墙/绿篱三族（Task 7/8/9）；首轮仅覆盖道路族在全量 unit 现红（hedge/wall 快照链 2 例），终版按「构建前自检」语义全族回查——属对计划语义的完整落位，红绿过程如实记档于上。
4. **计划 Files 未列的两处最小增改**：`src/generation/generationController.ts`（`wallOwnerOf` 加 export，一行——快照自检复用 id 单源、避免复制 `wall:` 前缀字面量）与 `tests/unit/snapshot.test.ts` fixture 道路 owner `'main'`→`'road:p1'`（阶段 1 硬编码 id 对齐 Task 9 分量确定性推导语义；`docs/acceptance/stage1|stage2/snapshot-manifest*.json` 由验收用例再生，diff 恰为 batch id 前缀替换）。
5. **`layer-reference` 其余字面量未收敛（观察位，非本批范围）**：计划文字为「两模块同源」，本批收敛 sceneTree＋snapshotBuilder（经 domain/project 单源）；`viewportRuntime.ts`/`Viewport.tsx`/`editorStore.ts`/`ContextPanel.tsx` 仍有该字面量（编辑器 UI 侧消费点），未扩面——如需全域收敛归后续卫生批记档。
