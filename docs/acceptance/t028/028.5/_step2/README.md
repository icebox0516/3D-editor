# T028.5 Step 2 材质真实编译验证记档（2026-11-07，park-shader-agent 会话）

> 本目录 = 028.5 花架连廊 Step 2（材质配方——**零新键两直复用**两裁定）会话产物。
> cdp.mjs 源流：026.1→…→028.2 _step2（9358）→028.2 Step 3b（9359）→028.3 _step2（9360）→028.4 _step2（9361）→028.5（**DEBUG_PORT 9362**）。

## Step 2 两裁定（裁定链：复用优先——直复用成立时零新键零注入；任务书待裁决位 5「timber-planed 直复用优先 + 谱系复用优先零新键预期」裁定落地）

| 分层组（Step 1 冻结接口） | Step 2 裁定 | 依据（语义域 + 帧域检验 + Spec §5 做法域） |
|---|---|---|
| 0 木面组（67 部件预合并 1 dc：柱 ×10 + 横向主梁 ×5 + 纵向连系梁 ×3 + 格栅条 ×41 + 坐凳段 ×8 = 804 tri，preset 唯一随卡变层） | **timber-planed 直复用**（底材 `<色卡>/0/0.55`——028.1 廊架键零改动；消费者序 廊架→亭木构→连廊） | 防腐木刨面 = Spec §5 防腐木主调沿承 Verified（「木纹显著 + 两遍防腐木油/清漆罩面」[B5][B14][B9][B4]）——**任务书身份①「廊架构件语言直线复用」的材质侧承证（域内最强同构消费者：同语言不同形制共享同一配方 program）**；盒式六面帧面族分闸（objectNormal 通路）在连廊构件上成立位与廊架同构：**柱列竖纹**（10 柱 Y 长轴四侧面 along=v=Y——中距第一木面身份承重，柱截面 150² 与廊架同值、生长带 8 周期/0.15m ≈ 1.9cm 道距同构）+ **纵梁顶/坐凳坐面 ±Y 面沿长轴 along=u=X**（近距承重面；纵梁 16m 归一化纤维 4 周期 ≈ 4m 纤维色区——跨件尺度折衷记档，廊架 6.5m 梁同则；坐面 0.40 归一 8 周期 ≈ 5cm 道距，廊架 0.45 同档）；取舍位同型：格栅各面横纹细理（±Y 面单部件双面族轴向互斥——028.1 分闸记档原文同则，41 条 Z 长轴与廊架 19 条同构）/ 横梁±Z·纵梁±Z·坐凳±Z 侧面 0.15–0.42m 低高度带竖纹细理（廊架 0.1–0.45 带同取舍）/ 端面端理小件（±X 端帽 v=Y 竖纹近似端理）；**梁位谱位差新失真位记档**——廊架主梁（沿长轴 X 通长）±Y 面 u=X 位成立，连廊横梁（每柱线横向跨廊宽、长轴 Z）长轴落 v ⇒ ±Y 顶/底面木纹横过梁宽 0.07m 窄带：三道纵梁叠盖（覆盖带 ±0.075/±[1.125,1.275]）+ 格栅层上方遮挡（檐口缝隙瞥见档）+ 消费距 ≥3m 物理视觉极限——028.1 螺栓 O-1 同则，不为小件面破坏跨成员共享 program 建新键（梁位语义位移「长轴通长↔每柱线横向」= 契约 Beam 组第五消费者读向的材质侧对应记档）；木油缎面 roughness 0.55 = 028.1 首轮实测校准终值直用（一轮封顶纪律，同键直复用不重开校准轮） |
| 1 连接件金属组（梁柱节点螺栓头 ×20 预合并 1 dc = 640 tri，跨卡恒定） | **metal-brush-pole 直复用**（底材 `#9aa0a6/0.85/0.4`——**廊架同值逐位一致**〔`asset_pergola.asset.ts:288` ↔ `asset_pergola_corridor.asset.ts:295`〕） | 不锈钢连接件面 = Spec §7 连接件锚（承口螺栓/不锈钢连接 [B4][B9] 沿承）；螺栓 Cylinder v=轴向拉丝成立——轴向 X（rotateZ(π/2)）vs 廊架轴向 Z（rotateX(π/2)）= **沿轴拉丝语义同构位移位**（旋转轴向不改「拉丝沿杆轴」读向）；Φ12mm 小件方向非显性——028.1 螺栓 O-1 消费距 ≥3.6m 物理视觉极限同则；消费者序 路灯杆→标识牌柱→岗亭框架→配电柜五金→廊架螺栓→连廊螺栓 |

底材 Step 1 冻结值全部保持（木面 `<色卡>/0/0.55` + 金属 `#9aa0a6/0.85/0.4`）——两键直复用零改动，跨卡底色走材质 uniform 共享 program（rock-grain 跨卡同则）。色卡沿承 028.1 双卡（Spec §5 色卡节「无新卡 Verified 证据 → 不建卡」：default 红棕 #8a5a3a / carbonized 碳化棕 #5e3a28）。

## 真实编译验证（2026-11-07 实测，CDP 9362 + Vite 5173，Chrome 156.0.8078.80 / Vite 8.2.2）

- **console 零错误零警告**：转台 6 向（az 0/60/120/180/240/300，双廊并置 spacing 20 d18）`turntableConsole: []` + 全部取证机位收集器零记录。
- **金丝雀通过**：canvases = 1292×932（主视口）+ 88×88（轴指示器）+ 200×140（小地图）——主 canvas ≈ 主视口级（028.2/028.3/028.4 同构口径）。
- **契约对账全表**（`step2-verify.result.json` + `baseline-probe.result.json`）：
  - 环境基线：dc 3 / tri 14 / **programs 5**（空场景实测；`afterClear` 同值——before 即空场景）；
  - 单廊：dc **7** = 3 + 2 groups × 2 pass；tri **2902** = 14 + 2×1444（meta.triangleCount 1444 × 双 pass）；obj 1；
  - 双廊并置：dc **7 逐位不增**（同槽合桶——2 groups 静态合批档）；tri **5790** = 14 + 4×1444；obj 2；
  - **programs 恒 8 全机位**（中距/双廊/柱列近景/格栅近景/檐下仰视/俯视/碳化卡七帧一致）= 基线 5 + timber-planed + metal-brush-pole + instanced-depth（阴影 pass depth program）——两配方 program 跨实例跨机位跨卡共享运行时实证；与 028.4 场景 9 = 基线 5 + 4（三配方键 + depth）交叉一致；
  - 碳化卡：tri/dc/prog 与 default 逐位同（2902/7/8）——跨卡几何同构 + 共享 program（木变栓不变运行时证据）。
- **place 替换语义发现记档**（`baseline-probe.result.json` 的 `mixed` 字段）：连续两次 `place()` 只留最后一个对象（obj 1 / tri 2902 = 连廊单独）——place 为替换式放置预览非叠加；廊架×连廊真正同场混景属 Step 3b 验收面（028.4 混景同位），跨资产共享 program 的键级证据由测试断言（timber ↔ 廊架/亭同键）+ programs 恒定运行时实证承担。

## VLM 亲判四帧全过（远程视觉模型对 CDN URL——本会话 Read 帧走 CDN 上传不回显，Spec 通道备注同则）

- `corridor-mid.png`（六项：多开间连续柱列可数〔斜视近排 5 柱/4–5 开间——设计 10 柱 4 开间斜视遮挡读向一致〕✓ / 格栅透空条板节奏可读 ✓ / 红棕主调 ✓ / **柱面竖向木纹感**〔面族分闸身份承重面中距可读〕✓ / 坐凳带沿柱列连续 ✓ / 零渲染错误 ✓）。
- `corridor-column-near.png`（五项：**柱面竖纹沿柱高** ✓ / **坐面木纹沿凳长** ✓——分闸两身份承重面近景确认；横梁窄条表面均匀无异常〔±Y 失真位消费距读作均匀 = 记档预期〕✓ / 零渲染错误 ✓；螺栓头不可见——Φ12mm 消费距极限 **028.1 螺栓 O-1 同则**，渲染存在性由 tri 账目 640 = 20×32 + 测试断言承证；判读通道自述「距离较远细部有限」如实记档）。
- `corridor-lattice-near.png`（五项：单向平行阵列等间距节奏可读〔Spec #17 主锚带消费读向〕✓ / **纵梁顶面木纹沿梁长延伸、与条板方向成 90° 交叉——纹理方向逻辑正确**〔timber-planed ±Y 面族 along=u 长轴成立的直接视觉证据〕✓ / 梁交接处无破面无穿插 ✓ / 木色均匀无突变 ✓ / 零渲染错误 ✓）。
- `corridor-carbonized.png`（三项：深碳化棕明显深于红棕卡 ✓ / 几何完整 ✓ / 零渲染错误 ✓——木变栓不变色卡链视觉证据）。

## 测试与门槛

- `tests/runtime/procedural/assets/facilityMaterials.test.ts` +1 it（70→**71**）：pergola_corridor 接线（0 组 timber-planed 与廊架/亭木构同键跨资产共享——**建筑件域最强同构复用的键级证据** + 底材逐位同值〔非仅键同：roughness 0.55/金属 #9aa0a6·0.85·0.4〕+ 1 组 metal-brush-pole 与廊架螺栓/路灯杆同键 + 跨卡共享 program〔木变栓不变——D44 #1 建筑件第五例：廊架→岗亭→配电柜→亭→连廊〕+ 碳化卡色值 5e3a28 沿承 + 未知卡回退默认卡〔键与色逐位同〕+ 零新键键级证据〔连廊注入键 ⊆ 既有消费者键并集——五资产 9 + 廊架 timber-planed + 亭 tile-course = 11 键零扩张〕）。首轮 1 红 = pavilion 分层序解构位（组 0 瓦面 ≠ 木构组 1）修正后绿。
- `npx vitest run facilityMaterials.test.ts asset_pergola_corridor.test.ts` = **80 passed**（71 + 连廊 9——Step 1 测试只断言几何/色值/契约，两直复用零冲突）。
- `npm run check:layers` = 1054 文件通过（028.4 基线 1052 + 连廊资产/测试 2 新文件〔Step 1 交付〕——本轮零新增文件）；`npm run typecheck` 零错。
- `npm test` 全量 = **481 文件 / 9054 tests：9050 passed + 4 failed（Step 3a 接线面既有中间态，非 Step 2 引入）**——`*.asset.ts` 落地即自动注册 ⇒ ①`assetTaxonomy.test.ts`（EXPECTED_TAXONOMY 整表锁 84→85）②`assetColorPresets.test.ts`（EXPECTED_PRESETS 84→85）③`phase1.acceptance.test.ts`（资产计数 97→98）④`bootstrap.test.ts`（幂等清单 86→87）——四者全为登表/计数加行，architecture.md §Step 3 与任务书 Scope 明示归 Step 3 主代理机械面（028.4 同型 3 红）；**stash 对照确证**（暂存本轮 facilityMaterials.ts + facilityMaterials.test.ts 改动后复跑四文件 = 4 failed | 49 passed 同批）——与本 Step 2 改动零交集。计数对账：9054 = 028.4 基线 9044 + 连廊资产 9（Step 1）+ facilityMaterials 1（本轮）逐位吻合。

## 观察位记档（非阻塞——归族门横向复核）

- **O-1 螺栓头 Φ12mm 全机位不可辨**：028.1 螺栓 O-1 消费距 ≥3.6m 物理视觉极限同则再现（VLM 近景帧「未见」如实记档）——渲染存在性由 tri 账目 640 = 20 螺栓 × 32 + facilityMaterials 测试断言（metal-brush-pole 键级接线）承证；后续需螺栓视觉证据时需临时相机句柄（028.1 同列提案位）。
- **O-2 横梁 ±Y 顶/底面木纹横过梁宽（谱位差失真位）**：本 README 裁定表详档——0.07m 窄带 + 纵梁叠盖 + 格栅遮挡 + 消费距极限四重弱化，VLM 近景判读「横梁窄条表面均匀无异常」= 失真位消费距不可辨的实证；若族门横照需该面读向，走幅度域校准路径（结构/方向零变化）或接受为「每柱线横梁」形制的固有材质侧代价。
- **O-3 VLM 判读通道细部局限**：柱纹「可辨但不够锐利」（判读通道自述距离受限）——方向判读（竖向/沿长轴）两帧一致成立，细节质感层次归 Step 3b 基线帧像素统计复核。
- **O-4 place 替换语义**：Step 2 取证工具链发现记档（见上「契约对账」段）——非缺陷（DEV place 本为单资产放置预览），跨资产同场走 UI 放置链（Step 3b 冒烟面）。

## 产物清单

- `tools/step2-verify.mjs` + `step2-verify.result.json`：主验证（中距/双廊并置/柱列近景/格栅近景/檐下仰视/俯视/碳化卡 7 帧 + 转台 6 向 console 干净轮；机位协议沿 028.1–028.4：place → view → freezeTime(25) → Home 落距；近景 wheel 补偿）。
- `tools/baseline-probe.mjs` + `baseline-probe.result.json`：环境基线探针（programs 账目闭环——基线 5 → 场景 8 = 5 + 两配方键 + depth；place 替换语义发现记档）。
- `tools/cdp.mjs`：CDP 直驱（DEBUG_PORT 9362）；`tools/dev-server.log` / `tools/chrome.log`：环境日志。
- `frames/` 7 帧（1920×1080）：corridor-mid / corridor-two / corridor-column-near / corridor-lattice-near / corridor-underside / corridor-topview / corridor-carbonized。

## 代码面

- `src/runtime/procedural/materials/facilityMaterials.ts`：模块头 T028.5 消费记档行（零新键两直复用——帧域检验逐构件记档 + 梁位谱位差失真位记档 + 消费者序更新）；**配方区零改动**（git diff 证实）。
- `src/runtime/procedural/assets/asset_pergola_corridor.asset.ts`：材质分层表注释段 + build 接线注释更新为 Step 2 收口口径（代码行零改动——Step 1 预接直复用值即终值）。
- `tests/runtime/procedural/assets/facilityMaterials.test.ts`：头部 T028.5 增补段 + 1 it。

## 进程收尾

dev server 5173 / Chrome CDP 9362 / 临时 profile `t0285-step2-profile` 会话尾全部清理（见收口核验）。
