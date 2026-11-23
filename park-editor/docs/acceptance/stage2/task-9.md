# Task 9 验收证据：T 字与端点连接、连通网络局部重算与撤销

计划节：`docs/superpowers/plans/2026-11-19-park-editor-stage2-full-generation.md`「Task 9」（2026-11-20 两轮裁定逐字生效：裁定 3 连通分量局部重算／裁定 4 旧分量 Owner 清理）。日期：2026-11-23。worktree：`park-editor/`。

## 实现摘要

| 面 | 文件 | 内容 |
|---|---|---|
| junction kind | `src/generation/roadNetwork.ts` | `RoadJunctionKind = 'cross' \| 'tee' \| 'corner' \| 'end'`；`detectRoadJunctions(paths, snapDistance)` 沿用既有线段求交（未建第二套连接规则），扩端点容差候选：端点距段内 ≤ 容差＝tee（垂足）、端点接端点＝corner（折角）／end（向内方向点积 ≤ −0.9 判顺接）；精确交点按「交点距两端点是否在容差内」分类；同一位置量化去重只记一个 kind（近距不误判多 kind）。`ROAD_SNAP_DISTANCE = 0.5`（参数化默认值，≤ 最窄路面半宽 1m ⇒ 容差内落点恒落在本路面带内、合并后几何连续） |
| 连通分量 | `src/generation/roadNetwork.ts` | `partitionRoadNetworks(paths, snapDistance)`：union-find 按 junction 连通分组（沿用同一检测与容差）；分量内成员保持项目序（创建序＝路口归属全序依据）；分量列表按分量 ID 排序。`roadNetworkOwnerId(ids)`＝`road:` 前缀＋成员 ID 排序 `+` 连接——纯由成员 ID 集合决定，保存/重开/重生成恒等（N018）；合并/分离＝成员集合变化＝新分量 ID（定义行为）。`roadNetworkIdOfPath` 供属性面定位 |
| 分量 owner 派发 | `src/generation/generationController.ts` | `reconcilePathNetwork` 替换单一 `path-network:main` 全网重算：每分量一个 `{kind:'path-network', id:'road:<…>'}` owner、请求只携带本分量成员；修改某网络内道路只重算该网络（源快照 diff），不连通网络零重生成。旧分量 Owner 清理：分量消亡（合并/分离/删除/清空）即在途任务作废（哨兵任务覆盖 ledger——迟到结果 `isLatest=false` 记 ignored，不写回已消亡 Owner，N022「过期丢弃」）、`ArtifactCache` 缓存清除、`SceneReconciler` 场景 Group 回收、store 状态清除 |
| 多网络 owner 消费 | `src/runtime/sceneReconciler.ts` | 既有按 owner 分 Group 的设计天然多例化（`resolveParent` 按 `owner.kind` 挂 layer-paths，任意数量分量 owner 各自 Group；消亡 owner 经 `remove` 回收）——本任务无代码改动，由控制器清理路径与 e2e 断言承证 |
| 消费面接线 | `src/snapshot/viewerZip.ts`、`src/ui/ContextPanel.tsx` | `assertExportReady` 期待 owner 从单一 main 改为逐分量推导（stale 检查随分量多例化）；选中道路的生成状态键改为所属分量 owner 键（`roadNetworkIdOfPath`） |
| 无叠面（阶段 1 遗留①） | 既有并集路面路径 | 四 kind 均经「带状偏移 NonZero 并集＋先占分层（层面积和＝并集面积）＋路缘沿并集边界＋人行道带＝外扩−全部路面并集」数学闭合——不按 kind 写第二套几何分支；unit 以面积级断言锁定（见下） |

记档（计划原文要求）：连通分量粒度＝N011「只重算受影响路段和相连路口」的首版落地粒度（网络内并集路面使段级隔离无独立几何意义），不改 N011 原文。

## TDD 记录（红→绿）

- 定向 unit：`tests/unit/roadNetworkJunctions.test.ts`（26 it）
  - 红灯（实现前）：`npm --prefix …/park-editor run test:unit -- tests/unit/roadNetworkJunctions.test.ts` → **22 failed / 4 passed**，失败固因＝新 API 缺失（`detectRoadJunctions is not a function` / `partitionRoadNetworks` / `roadNetworkOwnerId` / 控制器仍单 owner 派发）；4 个通过项为并集几何不变量回归锁（tee/corner/end 面积解析值＋人行道带不叠面——实现前后都应成立）。
  - 绿灯（实现后）：同命令 → **26 passed (26)**。
- 实现中途红灯一次：隔离①测试 fixture 自身缺陷（干线中间加节点上移 1m 反而断开 tee），改为端点拖拽（连接保持）后绿——如实记档。
- e2e 为单元红绿后补写（偏差记档见下）；其断言所依赖的 API（`partitionRoadNetworks`/`detectRoadJunctions`/分量 owner）实现前不存在，无法先行运行。

## 测试证据（本会话实测）

| 门 | 命令 | 结果 |
|---|---|---|
| 定向 unit | `npm --prefix D:/3D-editor/.worktrees/park-editor-rebuild/park-editor run test:unit -- tests/unit/roadNetworkJunctions.test.ts` | 1 file / **26 passed**（终跑复验） |
| 全量 unit（波及面复核） | `npm --prefix …/park-editor run test:unit` | 36 files / **434 passed**（含更新的 roadNetwork/transformCommit/viewerZip 既有断言） |
| typecheck | `npm --prefix …/park-editor run typecheck`（`tsc -b`） | **exit 0 零错**（终跑复验） |
| 定向 e2e | `npx playwright test tests/e2e/junction-extensions.spec.ts --project=default` | **3 passed (39.6s)**（Playwright 自起 WebServer 4173＋浏览器，进程随测试退出回收） |
| 受影响 e2e | `npx playwright test tests/e2e/road-junction.spec.ts tests/e2e/road-presets.spec.ts tests/e2e/wall.spec.ts tests/e2e/hedge.spec.ts --project=default` | **8 passed (30.0s)** |

### 定向 unit 覆盖点（`tests/unit/roadNetworkJunctions.test.ts`）

- 四 kind 分类：tee 精确/容差 0.3m/越界 0.7m 无 junction/snap=0.25 参数化不连通；corner 精确＋0.28m 容差；end 精确＋0.3m 错位顺接（交点取中点）；cross 保持；穿越点在端点容差内按端点语义归 tee；同一位置唯一 kind；`buildRoadNetwork` 全量入口透出。
- 连通分量与分量 ID：相交同分量/独立各自分量；ID 排序确定性＋输入顺序无关（N018）；成员保持项目序；非 road 不参与；`roadNetworkIdOfPath`。
- 控制器编排（真件 ledger/cache/reconciler＋可控 transport）：两网络各自派发（请求只携带本分量成员、owner id＝分量确定性 ID）；隔离①改 A 只重算 A（B 零新请求＋缓存条目对象恒等＋场景子对象未重建）；隔离②改 B 不触发 A；隔离③a 新增桥接路合并→新分量 ID＋旧两 owner 缓存/场景/状态全清；隔离③b 删除成员分离→分量 ID 更新＋旧 owner 清理；旧 owner 在途任务迟到结果记 `ignored` 且不写缓存不上屏（N022）；`rebuildAll` 重开恒等（owner 集合与分量 ID 不变）。
- 无叠面：tee 54m²/corner 39m²/end 40m² 面积解析值＋paving 恰一层；车行×步行 tee 人行道带与全部路面层并集面积＝分项面积和（数学证明互不叠面）。

### 定向 e2e 覆盖点（`tests/e2e/junction-extensions.spec.ts`）

1. **tee**：干线＋支线端点落段内（容差）→ 页内真实检测器归类 `tee`（位置 ≈(0,0)）；两路连通＝恰一个分量 owner（键含双路 ID）、单一连续路面（恰 paving＋curb）；近/中景截图。
2. **corner＋end**：L 形端点接端点→`corner`；共线顺接→`end`（分类经页内 `detectRoadJunctions`，不在测试里重复实现规则）；两对互不连通网络各一 owner、各自单一连续路面；近景截图。
3. **节点拖动→仅所属网络重算→撤销/重做**：网络 A（tee 对）＋网络 B（独立路）——拖 A 支线远端节点（连接保持）→ 新生成日志全部 owner＝A 合并键、B 场景指纹逐位不变（零重生成）；撤销→A 基线恢复；拖离 tee 端点（0,0→0,-4，超吸附距离）→ 网络分离成 3 分量、旧合并 owner 的 cacheKeys 消失＋场景快照 null；撤销→同 ID 合并分量恢复且指纹＝基线；重做→再次分离。全链无 failed 日志、无 console/page error。

### 截图判读（VLM 亲判）

| 文件 | 判读 |
|---|---|
| `task-9-tee-near.png` / `task-9-tee-mid.png` | PASS：路面连续无断裂、路口无 z-fighting 叠面、路缘沿合并外边界连续、路口内部无残留横穿路缘 |
| `task-9-corner-near.png` | PASS：L 形一体连续、无闪面/缺口、接缝无横穿路缘；内角区域被顶点手柄（编辑器 UI）部分遮挡——无横穿路缘已由「恰 paving＋curb」结构断言＋并集数学承证 |
| `task-9-end-near.png` | PASS：对接缝无叠面/无缝隙/无高差、接缝处无横穿路缘；两段落点像素级偏差致轻微偏角（方向连续容差内，分类仍为 end）；判读通道一次 400 后重试成功 |

## 既有测试更新（Task 9 定义行为替换，非回归）

- `tests/unit/roadNetwork.test.ts`：共享端点 L 形从 `cross` 改断 `corner`（junction kind 扩展的定义行为）。
- `tests/unit/transformCommit.test.ts`：道路整体移动的 owner 断言 `path-network:main` → `path-network:road:path-1`（分量派生）。
- `tests/unit/viewerZip.test.ts`：导出就绪 fixture 的路网 owner/状态键 `main` → `road:p1`（`assertExportReady` 分量多例化）。
- e2e `road-junction` / `road-presets` / `wall` / `hedge`：`ROAD_OWNER` 硬编码 `path-network:main` 改为页内 `partitionRoadNetworks` 实算键（新增 `roadOwnerKeys` helper，全部经真实模块导入，不在测试里重复推导规则）。

## 偏差记档

1. **e2e 红灯未先行实测**：定向 e2e 规格在单元红绿之后补写（TDD 红门由定向 unit 承担）；e2e 断言依赖的 API 实现前不存在（页内导入即抛错），故其「实现前必红」由构造保证而非实测。如实记档。
2. **Playwright 解析限制**：e2e helper 中跨行的 `as typeof import(…)` 类型断言被 Playwright 解析器拒绝（`Missing semicolon`），改与既有 helper 相同的单行形式——纯书写形式，无行为差异。
3. **阶段 1 遗留①闭合方式**：无叠面由既有并集＋先占分层＋外扩差集数学闭合，未按 kind 写几何分支（计划 Interfaces 只要求「各 kind 路缘与人行道重算不叠面」，union 语义天然覆盖四 kind）；以 unit 面积级断言＋e2e 结构断言＋截图判读三轨承证。
4. **`ROAD_SNAP_DISTANCE=0.5` 定档**：计划未给数值，取「≤ 最窄路面半宽（步行 2m/2＝1m）」保证容差内落点恒在路面带内、网络合并后几何连续；参数化默认值，调用方可覆盖。
5. **end 近景轻微偏角**：绘制落点像素级偏差（非缺陷；方向连续容差内分类正确）——观察位记档。
6. **MCP 判读通道一次 400**（`task-9-end-near.png` 首判 `图片输入格式/解析错误`），重试成功——通道记档（历史任务同型观察位）。
7. 隔离①单元测试 fixture 一次返工（中间节点上移断开 tee）——实现无涉，如实记档。

## 未验证项

- 全量 e2e／lint／build／check:isolation／独立评审：属任务边界重门（编排器执行），本任务未跑。
