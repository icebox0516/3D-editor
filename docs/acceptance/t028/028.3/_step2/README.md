# T028.3 Step 2 材质真实编译验证记档（2026-11-07，park-shader-agent 会话）

> 本目录 = 028.3 Step 2（材质配方——**零新键零注入**四裁定）会话产物。
> cdp.mjs 源流：026.1→…→028.1（9357）→028.2 _step2（9358）→028.2 Step 3b（9359）→028.3（**DEBUG_PORT 9360**）。

## Step 2 四裁定（裁定链：复用优先——直复用成立时零新键零注入；任务书待裁决位 3）

| 分层组（Step 1 冻结接口） | Step 2 裁定 | 依据（语义域 + 帧域检验 + Spec §5 做法域） |
|---|---|---|
| 0 板面组（柜体+门扇+檐板 3 部件，preset 唯一随卡变层） | **paint-matte-fade 直复用**（底材 <色卡>/0.2/0.6） | 静电粉末喷涂「桔纹/平光/砂纹多纹理」（Spec §5 + [8 快照] 环氧粉末 >50μm）与喷涂漆做法域同构——粉末桔纹 = 配方橘皮颗粒（facPeel 70×40 近各向同性）读向；028.2 围护板直复用先例承接（消费者序 标识牌→岗亭→配电柜）；柜体/门扇竖直面帧 v=高度轴日晒褪色成立（柜体 1.65m 竖向身份面）；檐板 ±Y 面褪色沿进深向 ±0.035 于 0.06m 高带（1.90m+）消费距不可辨——028.2 檐顶同取舍记档。**否决对照**：paint-bin-shell（斑驳+露金属划痕 = 使用磨损语境过强，园区态完好涂装 [P1][P2][P3]）/ paint-edge-worn（凸缘磨损构造无对应）/ metal-brush-pole 全板（裸金属拉丝与 Spec #20「哑光–半哑光喷塑」Verified 矛盾——**金属主调由 metalness 0.2 uniform + 喷塑桔纹承载非裸拉丝**，「全金属基调面」无新配方位）/ metal-brush-worn（框架棱线磨蹭语境无对应）/ cast-iron（浇铸斑 vs 钣金折弯 Spec §5） |
| 1 深色构件组（百叶暗背板+叶片×8+黑边衬底 10 部件）+ 3 基座混凝土组 | **grain-fine 直复用 ×2 槽**（#1f2326/0.1/0.75 与 #9a958c/0/0.92 同配方异底材共享 program） | 各向同性橘皮微起伏+白噪微点 = 哑光涂装构件面（[P3] 黑框/黑铰链分色「板变框不变」+ [P2] 白格栅带深色反差同则）+ C25 混凝土细骨料浮浆面；零方向槽——百叶条数节奏由几何横条承载（Spec §9 近距读向），黑边衬底棱柱柱面帧各向同性安全；基座 0.25m 贴地带视觉从属。**rock-grain 否决**（混凝土候选评估）：竖向侵蚀槽 = 风化立石语言（ROCK 段注释原文），0.25m 贴地窄带读作密集竖纹 + facRockSoil 基部暗带语义不对位（基座本身即埋土层） |
| 2 金属五金组（竖把手+锁芯块） | **metal-brush-pole 直复用**（#8a8f94/0.85/0.38） | [Q4] 银色把手/锁 → 杆件/条形金属拉丝谱位（路灯杆→标识牌柱→028.1 螺栓→028.2 框架→本例）；竖把手 0.32m Y 长轴四侧面 v=Y **拉丝竖纹成立**（把手竖条身份面）；锁芯块 3.2×5cm 小件拉丝方向非显性——028.1 螺栓 O-1 消费距极限 + 028.2 窗台压条横短轴取舍同则 |
| 4 警示黄 / 5 牌面白 | **plain 不注入维持**（#f2c00e/0/0.5 与 #f4f3ee/0/0.55） | GB 2894 安全色块纯色读向（Spec §9 中距「警示牌色块」身份面）——注入颗粒伤害标准安全色辨识；质感承重面全在 uniform 平光糙度——最小集纪律不建键（028.2 玻璃 plain 域内先例同则） |

底材参数复核（Step 1 冻结值全部保持——无实测证据不动，幅度域校准需一轮实测证据〔027.5/028.1/028.2 纪律〕）：板面 <色卡>/0.2/0.6（喷塑涂层中档金属感+哑光半哑光谱中值）/ 深色构件 #1f2326/0.1/0.75 / 五金 #8a8f94/0.85/0.38 / 基座 #9a958c/0/0.92 / 警示黄 #f2c00e/0/0.5 / 牌面白 #f4f3ee/0/0.55。

## 真实编译验证（2026-11-07 实测，CDP 9360 + Vite 5173）

- **console 零错误零警告**：转台 6 向（az 0/60/120/180/240/300，两卡并置 d6）+ 全部取证机位 `turntableConsole: []`；补拍轮 `consoleLog: []`。
- **金丝雀通过**：canvases = 1292×932（主视口）+ 88×88（轴指示器）+ 200×140（小地图）——主 canvas ≈ 主视口级（028.1/028.2 同构）。
- **契约对账**：单实例 tri 446 = 环境基线 14 + 2×216（meta.triangleCount × 双 pass）；两实例 878 = 14 + 4×216；dc 15 = 基线 3 + 6 groups × 2 pass（color+shadow）；两卡两桶 dc 27 = 15 + 6×2（跨卡分桶各一 InstancedMesh，同卡合桶同则）；**programs 恒 10** 全机位（单卡/换卡/两卡并置/近景零新增——跨卡共享 program 运行时实证，键级断言的承证）。
- **VLM 亲判三帧全过**：`cabinet-two-cards.png`（两柜完整〔电气灰/青绿〕+ 基座/门扇/檐板 + 百叶带/警示三角/白牌/把手 + 板变框不变〔其余五件同色同构〕+ 零渲染错误 + HUD TRIANGLES 878 与 CDP 对账一致）+ `cabinet-doorfront-near.png`（az 90 门面正对近景七项：门缝可读/警示三角黑边+白牌清晰/百叶 8 条节奏可辨/竖把手可辨/哑光喷塑成立〔无镜面高光〕/基座贴地自然/零渲染错误）+ `cabinet-front-near.png`（az 0 侧向——门面件侧向不可见为机位属性，two-cards/doorfront 两帧已证门面全件正常）。
- 观察位记档（非阻塞）：O-1 门缝折边对比度偏弱 = paint-matte-fade 哑光面物理属性（喷塑门缝本为弱对比，[P1]「门缝即转角折边」几何读向已由门扇凸厚 0.03 承载）；O-2 锁芯块辨识度偏低 = 3.2×5cm 小件消费距极限（028.1 螺栓 O-1 同型）；O-3 文字牌内容不呈现 = Step 1 裁量记档（中距色块身份读向，文字不建模）。

## 测试与门槛

- `tests/runtime/procedural/assets/facilityMaterials.test.ts` +1 it（power_cabinet 接线：0 组 paint-matte-fade 跨卡共享键 + 1/3 组 grain-fine 同键异底材〔色值互异证据〕+ 2 组 metal-brush-pole + 直复用同键证据〔↔ 标识牌牌面/垃圾桶翻盖板/路灯杆〕+ 4/5 组 plain 断言〔色值/零纹理/无 USE_UV〕+ 跨卡板变框不变〔D44 #1 建筑件第三例〕+ 零新键 ⊆ 既有九键集）——文件 66 tests 全绿（65→66）。
- `npx vitest run facilityMaterials.test.ts asset_power_cabinet.test.ts` = 74 passed；`npm run check:layers` 1050 文件通过；`npm run typecheck` 零错。
- `npm test` 全量 = 9027 passed / **4 failed（Step 3 未执行的既有中间态，非 Step 2 引入）**：`*.asset.ts` 落地即自动注册 ⇒ bootstrap.test.ts:431（期望 84 实际 85）/ phase1.acceptance.test.ts:157（95→96）/ assetColorPresets EXPECTED_PRESETS（82→83）/ assetTaxonomy EXPECTED_TAXONOMY（81→82）——四者全为 power_cabinet 登表/计数加行，architecture.md §Step 3 与任务书 Scope 明示归 Step 3 主代理机械面（028.1/028.2 同型分工）；本 Step 2 改动（facilityMaterials.ts 注释 + facilityMaterials.test.ts）与四个失败文件零交集。

## 产物清单

- `tools/step2-verify.mjs`：主验证脚本（两卡中距 + 两卡并置 + 正面/侧斜近景 ×2 + 转台 6 向 console 干净轮；机位协议沿 028.1/028.2：place → view → freezeTime(25) → Home 落距；近景 wheel 补偿）。
- `tools/step2-verify-b.mjs` + `tools/step2-verify.result.json`：az 90 门面正对近景补拍（front-near az 0 为 +X 侧向机位——门面朝 +Z，警示组合/把手侧向不可见为机位属性非资产缺陷）。
- `tools/cdp.mjs`：CDP 直驱（DEBUG_PORT 9360）。
- `tools/dev-server.log` / `tools/chrome.log`：环境日志（v8.2.2 / Chrome 151.0.7922.34）。
- `frames/` 6 帧（1920×1080）。

## 代码面

- `src/runtime/procedural/materials/facilityMaterials.ts`：模块头 T028.3 消费记档行（零新键——三键直复用 ×2 槽 + plain 两层；配方主体零改动）。
- `tests/runtime/procedural/assets/facilityMaterials.test.ts`：头部 T028.3 增补段 + power_cabinet build 接线 it。

## 进程收尾

dev server 5173 + CDP Chrome 9360 + 临时 profile（%TEMP%/t0283-cdp-profile）已清理（taskkill + 端口复检零 LISTENING）。
