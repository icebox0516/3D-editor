# T028.4 Step 2 材质真实编译验证记档（2026-11-07，park-shader-agent 会话）

> 本目录 = 028.4 亭（四角攒尖）Step 2（材质配方——**一新增两复用**三裁定）会话产物。
> **改名记档（Step 3a 主代理裁定 2026-11-07）**：本目录产物取证时资产 id 为 `asset_pavilion`；因 `assets/manifest.json` GLB `asset_pavilion`（凉亭 placeholder）真撞名，程序化侧让名 → **`asset_garden_pavilion`**（任务书待裁决位 10）——README/工具脚本 id 引用已机械同步，**已拍帧与 result 文件名不重拍**（帧内资产几何/材质零变化，改名纯标识层）。
> cdp.mjs 源流：026.1→…→028.2 _step2（9358）→028.2 Step 3b（9359）→028.3 _step2（9360）→028.4（**DEBUG_PORT 9361**）。

## Step 2 三裁定（裁定链：复用优先——直复用成立时零新键零注入；任务书待裁决位 5）

| 分层组（Step 1 冻结接口） | Step 2 裁定 | 依据（语义域 + 帧域检验 + Spec §5 做法域） |
|---|---|---|
| 0 瓦面组（四坡攒尖屋面网格 ×4 面 432 tri，preset 唯一随卡变层，DoubleSide） | **新键 tile-course**（底材 <色卡>/0/0.85——default 青灰 #667079 单卡） | 瓦垄 = 构造等距可数排布条纹（Spec §1 #9「屋面瓦垄顺坡向平行、角部放射」/§4 层级 6「远中近全档·第一身份面」/[P1][P4] 瓦垄清晰可数）——**grain-fine（Step 1 基线）否决**：全各向同性零方向槽（028.3 消费注释定位原文「条数节奏由几何横条承载」），而瓦垄几何已被 Step 1 裁归材质面（26 垄×4 面波形几何将破 1500 tri 线）⇒ 直复用 = 第一身份面读向零承载；**rock-grain 否决**：竖向侵蚀槽 vnoise(u×34) 帧域形态恰同型（v 长条×u 重复）但 ①语义 = 风化立石雨水侵蚀 vs 陶瓦构造搭接（smoothstep 噪声阈值沟脊宽窄随机 → 中近距不可数，[P1][P4] 可数是承重读向）②附带层语义错误（facRockSoil 埋土暗带画在檐口 + 矿物斑 0.15 岩面语感）③共享 program 约束（ROCK 段服务 garden_rock 中）⇒ 分基面新键（pebble/stepping/rockery 先例同构——帧域检验链第五案例）；**wood-slats 否决**：年轮环带横向条纹垂直于垄向。新键结构：fract(u×26) 三角波平方垄/沟（26 周期/坡 × 檐口 4.78m ≈ 0.18m 垄距——小青瓦垄距常识带工程定档，Spec 无垄距硬锚记档）+ vnoise 轻铺设不齐（±0.15 周期，可数性保持）+ fract(v×12) 横向搭接缝行（~3cm 暗线）+ u 两端垂脊暗带 −12%（4 垂脊深色线汇于宝顶——#23 承重锚材质侧呼应）+ 陶面微颗粒；糙度垄凸 −0.05/沟谷 +0.05/缝 +0.04（底材 0.85 无釉哑光域保持——Spec #25）；角部放射由面片局部走向承载（Step 1 冻结 uv 帧 + 分层表声明）；成本 4× hash21 等效（rubber-mold 同档） |
| 1 木构组（柱×4+下枋×4+上枋×4+檐檩×4+角梁×4+坐凳板×4+凳下枋×4+檐口椽头×40 = 68 部件 896 tri，跨卡恒定） | **timber-planed 直复用**（底材 #684630/0/0.55——028.1 廊架键零改动） | 碳化木亭柱梁 = Spec §5 木构主调（木主域深棕红棕 Verified [P2 栗皮/Q1 深棕褐/Q3]——Q1 深棕褐直证）；盒式六面帧轴向混向面族分闸承接（028.1 首证帧）：柱 Y 长轴四侧面 v 竖纹成立（2.4m 竖向身份面）/ 檐檩圆柱侧面 v=长轴沿轴纤维成立 / 角梁近竖直高度基 ±Y 面沿长轴成立 / 坐凳板 ±Y 面沿长轴成立（廊架坐凳同位）；额枋 ±Z 侧面低带 0.2–0.24m 横向细纹 = 廊架梁/坐凳同取舍记档；椽头 0.11m 小件方向非显性——028.1 螺栓 O-1 消费距极限同则；木油缎面 roughness 0.55 = 028.1 首轮实测校准终值直用 |
| 2 宝顶组（方座+收分锥+顶珠 3 部件 108 tri，跨卡恒定） | **grain-fine 直复用**（底材 #4a4f55/0/0.8） | 无釉哑光陶质微颗粒 = Spec #25「无釉，哑光，粗糙的陶土质感」域（宝顶陶质座同域）；0.28m 小件中距顶点收束读向（Spec §4 层级 7）无方向性条纹需求，各向同性安全；跨资产共享 program（grain-fine 消费者序：灯壳→垃圾桶翻盖板→配电柜百叶/基座→亭宝顶）——**Step 1「与瓦面同配方异底材」设计随瓦面换键解体，宝顶独持 grain-fine**（分层表注释同步改写） |

底材参数复核（Step 1 冻结值全部保持——瓦面 <色卡>/0/0.85 / 木构 #684630/0/0.55 / 宝顶 #4a4f55/0/0.8；瓦垄幅度域首轮实测在带内不触发校准轮——见下「像素定量」段，一轮封顶纪律 028.1 O-2 同则）。

## 真实编译验证（2026-11-07 实测，CDP 9361 + Vite 5173，Chrome 151.0.7922.34 / Vite 8.2.2）

- **console 零错误零警告**：转台 6 向（az 0/60/120/180/240/300，双亭并置 d10）+ 全部取证机位 `turntableConsole: []`。
- **金丝雀通过**：canvases = 1292×932（主视口）+ 88×88（轴指示器）+ 200×140（小地图）——主 canvas ≈ 主视口级（028.2/028.3 同构）。
- **契约对账**：单亭 tri 2886 = 环境基线 14 + 2×1436（meta.triangleCount × 双 pass）；双亭同槽 tri 5758 = 14 + 4×1436；dc 9 = 基线 3 + 3 groups × 2 pass（0/1/2 三层各一 InstancedMesh 槽，双亭合桶 dc 逐位不增）；**programs 恒 9** 全机位（中距/双亭/近景/俯视/仰视/转台——瓦/木/宝三配方 program 跨实例跨机位共享运行时实证；028.3 记 10 为其场景配方集，本场景 = 基线 + tile-course + timber-planed + grain-fine 三新编译 program）。
- **VLM 亲判四帧全过**：`pavilion-mid.png`（六项：瓦垄沿坡向平行条纹从檐口向顶部辐射可辨 ✓ / 四垂脊斜线汇聚可辨 ✓ / 屋面下凹曲线檐缓顶陡非直坡 ✓ / 宝顶方座+锥+珠 ✓ / 木构深棕褐+柱身竖向木纹感 ✓ / 零渲染错误 ✓）+ `pavilion-roof-near.png`（条纹规则等距构造排布感非随机破碎 ✓ / 哑光无镜面无塑料感 ✓ / 零渲染错误 ✓）+ `pavilion-corner-near.png`（翼角起翘存在〔含蓄中间带——Spec §6「起翘明显但不极端」主消费档 ✓〕/ 角部瓦垄收拢转向角尖扇形放射渐变自然无断裂 ✓ / 老角梁端头疑似可见 / 椽头带四边连续规整 ✓ / 木纹正常 ✓ / 哑光青灰 ✓ / 零渲染错误 ✓）+ `pavilion-eave-underside.png`（檐下无透视穿透露天——屋面几何封闭 ✓ / 椽头深色小体块可辨 ✓ / 木构正常 ✓ / 零渲染错误 ✓）。

## 像素定量（027.6「先量化场分布」纪律——瓦垄 tile-course 配方的数值承证）

- **工具**：`tools/stripe-measure.mjs`（纯 Node PNG 解码 + 31px 滑动均值去趋势〔慢变明度场：阴影/渐变/宝顶暗区全剔除〕+ 自相关 + 过零计数）；`tools/rgb-grid.mjs` / `classify-map.mjs`（瓦面窗定位——VLM bbox 不可靠〔首投树影区〕，最终以数值色网格自定位 x 850–1240 / y 455–725 瓦面带 ~#64748a）。
- **垄沟对比度**：去趋势纹波 std 7.51 亮度级 / 均值 111.8 = **6.72%**（正弦近似峰峰 ≈ 19%）——设计 ±8% 明度调制经 PBR+色调映射后在带内（028.1 wood-slats ±9% 读平教训的对照位：本例间距 0.18m 大间距 + 19% 峰峰实测中距 VLM「明显可辨」）。
- **可数构造排布**（zoomroof 帧 177px 纯瓦面窗逐行过零计数）：y600→y700 六行计数 13/12/10/10/9/8 条、行内间距 std 0.9–1.9px（**规则等距**——rock-grain 噪声破碎型预计 std ≥ pitch/3）、pitch 沿坡向下行 14.1→21px 递增（退远平面透视缩短 = 放射垄投影应有形态——透视一致性自证）；pitch 直方图弥散 10–23px 同因（逐行深度差）。
- **望板底面（DoubleSide）**：仰视帧三层结构连贯（顶天蓝 / 望板暗带 8e929e / 地面）+ 两帧 VLM 零透视穿透 = 底面渲染无缺失承证；**底面条纹未获净定量**（区域狭窄 + 掠射角 + 天空边界污染如实记档）——底面条纹可见性不承证（parasol 伞面 DoubleSide 双面同纹记档取舍，配方注释已记）。

## 测试与门槛

- `tests/runtime/procedural/assets/facilityMaterials.test.ts` +4 it（66→**70 全绿**）：tile-course 工厂直出（注入存在性/USE_UV/键/零纹理）+ 键互异与 pavilion 接线（三级否决键级证据〔grain-fine/rock-grain/wood-slats〕+ 跨底色共享键〔青灰/树脂深灰黑代表值〕+ 0 组新键/1 组 timber-planed↔廊架同键/2 组 grain-fine↔配电柜同键异底材 + DoubleSide 接线面 + 未知卡回退瓦变木/宝不变〔D44 #1 建筑件第四例〕+ 五资产键集仍收敛 9 零扰动）+ 源组装（u×26 频率证据 + facTileCourse/facTileWarp/facTileLapSeam/facTileHip 变量 + 零侵蚀槽〔不含 rock 公共段〕+ 不含 grain-fine 变量〔独立主体〕+ 跨底色源逐字一致 + 顶点无 vFacNormal）+ 完整片元源展开配平。
- `npx vitest run facilityMaterials.test.ts asset_garden_pavilion.test.ts` = **79 passed**（70 + pavilion 9——Step 1 测试只断言色值与分层，瓦面换键零冲突）。
- `npm run check:layers` = 1052 文件通过（028.3 基线 1050 + pavilion 资产/测试 2 新文件〔Step 1 交付〕）；`npm run typecheck` 零错。
- `npm test` 全量 = **480 文件 / 9044 tests：9041 passed + 3 failed（Step 3 未执行的既有中间态，非 Step 2 引入）**——`*.asset.ts` 落地即自动注册 ⇒ ①`assetTaxonomy.test.ts:126`（EXPECTED_TAXONOMY 整表锁——pavilion 未登表）②`assetColorPresets.test.ts`（EXPECTED_PRESETS 整表锁 79→80）③`bootstrap.test.ts` 幂等计数（`expected Array(86) to deeply equal Array(85)`——期望 85 实收 86）——三者全为 pavilion 登表/计数加行，architecture.md §Step 3 与任务书 Scope 明示归 Step 3 主代理机械面（028.3 同型分工，其时 4 failed）；本 Step 2 改动（facilityMaterials.ts + facilityMaterials.test.ts + pavilion build 行材质接线）与三个失败文件零交集。

## 观察位记档（非阻塞——归族门横向复核）

- **O-1 搭接缝行中近距不可辨**：v×12 缝行设计 −6%/~3cm——zoomroof 帧沿坡向列扫描 r 0.13–0.15 未获净周期（该机位坡向深度压缩）；近距档细节层非身份承重（Spec §9 近距读向主位 = 瓦垄排列），1–2m 更近消费距预期可见；若需增强走幅度域一轮校准路径（结构/频率零变化）。
- **O-2 垂脊暗带非独立可量测**：u 两端 −12% 带 ~0.2m——中距 VLM 读「垂脊斜线可辨（转折对比）」由几何折角明暗主承读、材质带为辅（zoomroof 帧边缘带 113.5 vs 中央 116 差 2% 在噪声带内）；#23 承重锚读向已成立，材质带独立增强留幅度域路径。
- **O-3 檐下望板底面专拍未取得**：view()/Home 机位协议下仰角受限（el −8 与 el −25 两试，后者帧结构三层连贯但非正仰拍）——底面渲染正确性由 DoubleSide 接线断言〔测试〕+ 两帧零透视穿透明暗承证；正仰拍归 view() 句柄扩展提案候选（028.1 O-3 同列）。
- **O-4 探针首投 VLM bbox 落偏**（给到 690,415–905,590 实为树影区，调制 84% 假读）——像素定位最终走数值色网格自定位；028.3 O-6「VLM 通道个别帧不可靠」同型，判读纪律以像素定量为准。
- **O-5 翼角起翘幅度 VLM 读「含蓄」**：设计 cornerLift 0.30 = 柱高 12.5% 中间带（Spec §6「起翘明显但不极端」主消费档带内）——非偏差，记档供族门横照参考。

## 产物清单

- `tools/step2-verify.mjs` + `step2-verify.result.json`：主验证（中距/双亭/屋面近景/对角近景/檐下仰视 5 帧 + 转台 6 向 console 干净轮；机位协议沿 028.1–028.3：place → view → freezeTime(25) → Home 落距；近景 wheel 补偿）。
- `tools/zoom-roof.mjs`（el 55 + wheel(-6) 推近瓦面满幅帧——像素定量取帧）+ `topview-shot.mjs` / `underside-shot.mjs`（俯视/仰视补帧）。
- `tools/stripe-measure.mjs`（去趋势定量——本 README 像素定量段数值来源）+ `pixel-probe.mjs` / `pixel-probe-top.mjs`（探针迭代中间版，保留源流）+ `rgb-grid.mjs` / `classify-map.mjs` / `dump-strip.mjs`（瓦面窗定位与像素转储）+ `scene-probe.mjs`（perf 暴露面探查）。
- `tools/cdp.mjs`：CDP 直驱（DEBUG_PORT 9361）；`tools/dev-server.log` / `tools/chrome.log`：环境日志。
- `frames/` 8 帧（1920×1080）：pavilion-mid / pavilion-two / pavilion-roof-near / pavilion-corner-near / pavilion-eave-underside / pavilion-topview / pavilion-zoomroof-full / pavilion-underside2。

## 代码面

- `src/runtime/procedural/materials/facilityMaterials.ts`：**新配方 PATTERN_TILE_COURSE（key: tile-course）+ 工厂 createFacilityTileCourseMaterial** + 模块头 T028.4 消费记档行（一新增两复用——三级直复用否决论证 + 帧域检验链第五案例记档）。
- `src/runtime/procedural/assets/asset_garden_pavilion.asset.ts`：瓦面 build 行重接线（createFacilityFineGrainMaterial → **createFacilityTileCourseMaterial**，底材/DoubleSide 不变）+ 分层表 0/2 行与材质接线注释更新（宝顶「与瓦面同配方异底材」表述随换键解体改写）。
- `tests/runtime/procedural/assets/facilityMaterials.test.ts`：头部 T028.4 增补段 + 4 it。

## 进程收尾

dev server 5173 + CDP Chrome 9361 + 临时 profile（%TEMP%/t0284-cdp-profile）已清理（详见收口段实测复检）。
