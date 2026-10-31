# T026.5 族门取证笔记（代理 B：件④ 混植检视 + 件⑤ 泛化 perf）

> 主代理裁定表另行收口（README 不由本代理写）。本页记环境、方法差异与疑点，供件⑥⑦ 裁定输入。

## 环境

- Vite dev **5272**（`npm run dev -- --port 5272 --strictPort` 后台）｜ Chrome 156 headless CDP **9339**（独立 user-data-dir `t0265-chrome-profile`，与并行代理 9338/5271 隔离）｜ 1920×1080 DPR1 ｜ day 预设 ｜ freezeTime(25)。
- 金丝雀：主 canvas **1292×932**（querySelect 首位 = 主视口，未错绑）——三脚本均实测通过。
- GPU：RTX 2080 Ti（WEBGL_debug_renderer_info 实读）。**vsync 钳制态**：perf 空基线 50.9fps（并发期共享 GPU——兄弟代理同机并行取证；015.10 同 GPU 无并发曾测 913fps 非钳）→ 件⑤ 按任务书既定口径以预算账 + 同会话相对比较承重。

## 件④ 混植检视（gate-mixed-*）

**场景三份**（产出 frames/gate-mixed-* 10 帧 + _measure/ 空景参照 9 帧 + gate-mixed.json）：

1. **主场景（place() round-robin，015.10 同法）**：13 槽 × count 26（standing/worker 各 4、五车各 2、香樟/路灯/长椅/车架各 2）spacing 5；双距（15m/30m）× az35/az90 固定机位（不按 Home——近/远距差承重）+ az35 Home 全景收口帧。O-5 记档：place 网格 columns=ceil(√26)=6 群像口径，单排横照不可达（026.4 在档，不重试）。
2. **分层帧（openScene 模板链，026.4 _racklink 先例）**：前景人物带 z+5（st×3+wk×2）∥ 中景车流 z0（五车一字）∥ 设施带 z−2.5（灯×2+长椅+rack+入架自行车对）∥ 背景树冠线 z−8（香樟×3）；az35/az90 30m + az35 15m 近帧 + 设施特写帧。
3. **设施特写（az215 12m 反向机位）**：rack+入架自行车对（026.4 staged 位姿逐位复用：Δ(0.3, −0.0085, 0.5375) + rotY78°/俯仰 2.24°）——本件仅同场共存读向（尺寸兼容 026.4 已收口）。

**方法差异与修正记档**：

- **投影模型直读源码**：026.4 判读用投影逐点校验，但其相机公式未落档；本批从 `src/app/bootstrap.ts` view() 实现直读：`pos = (d·cosEl·cosAz, 3.6+d·sinEl, d·cosEl·sinAz)`——**az 自 +X 轴向 +Z 量**（az90 = 相机在 +Z 轴，非想当然的 +X）。首版投影基向量叉积写反（cross(up,fwd) 应为 cross(fwd,up)）致全屏镜像，二轮修正后以地平线带（预测 row 319.5 vs 实测白带 284-356 中心）+ 香樟顶带双向校验通过。工具 `_projector.mjs` 落盘可复用。
- **设施特写机位一轮失败**：az50/9m 下 rack 投影 x≈2613 出画；改 az35/18m 后 rack (x≈1559, rows 828-933) **被右下小地图 UI（x≥1308, rows≥848）遮挡**——DOM 图层面板证 8/8 对象在场（模型（8）+自行车架+自行车-入架），非对象缺失；az215 反向机位落屏左中带重拍成功。**记档：主视口右下 ~292×132px 为小地图 UI 常驻遮挡区，混植/联动取证机位需避开**。
- **影裙偏差**：帧对差分掩码含对象底部影裙（贴地阴影）——逐对象底行偏差呈 [−4.6, +13]px 带（正值=影裙向下撑大掩码；人像净读 −4.6~+2.2 与 026.4 ±1px 口径同量级）。高度账以 groundOffsetPx 逐对象扣除（影贴地只向下/侧撑掩码，不抬本体）。
- **列窗邻接污染**：az35 30m 下同带对象横向投影重叠（sedan x831 vs 人物 x835、suv x886 vs 灯杆 x875）——列中位 + 预测顶行门（±8/+12px）剔邻接列；4 行测量伪值显式 reject 记档（near/az90 帧窗与邻对象重叠，非对象缺陷）。

**量化结论（gate-mixed.json）**：

- **比例带可信（无玩具感/巨人感）PASS**：人 1.68 尺度锚实测 1.680-1.702m（±2%）；香樟隐含高 7.77-8.74m 落槽位带 [7.41,9.32]；truck 0.933/lamp 0.976/sedan 0.946/suv 1.039/shuttle 0.896/bicycle 0.885（影晕校正后 spec 比值带 [0.885,1.039]，中心 ~0.95——方盒体影裙含侧向分量，校正略过冲的系统性 ~5% 记档；无一对象读向漂出邻类）。
- **分层读向 PASS**：az35 30m 帧树冠线顶带 rows 367-387 vs 车流顶带 552+（**165px 空带**）vs 人物带 590-705（左侧翼）；近帧人物 101-158px 大像 vs 同帧更远车 65-156px——前景人物带 ∥ 中景车流 ∥ 背景树冠线三层分立。
- **bike_rack↔自行车联动同场 PASS**：az215 帧圈立柱簇+入架自行车共存读向成立（重叠簇并读 h/pred 1.37 属两对象叠加预期）；DOM 证 8/8 在场；接地 ∈ 影裙带。
- **穿插/悬浮/接地**：疑点触发检查（帧对差分逐对象底行）29 信任行全落 [−4.6,+13]px——无悬浮/无入地/无穿插迹象（穿插主证归 026.4 staged 位姿推导，不重跑）。
- **console**：三场景批零 error 零 warning（console-*.mixed-*.txt 全 0 字节）。

## 件⑤ 泛化 perf（gate-perf.json / gate-perf-raw.json）

**8 入口 × 5 档（1/10/50/100/500；车辆 spacing 6 / 人物 spacing 2.5——档位未调，任务书口径原样执行记档）**：

- **dc 峰 22 ≪ 2000 线（1.1%）PASS**：dc 与数量全档无关（1→500 恒 13-22）——单桶 InstancedMesh 批次行为确认。
- **tri 峰 2.648M ≪ 12M 线（22%）PASS**：逐实例 tri 精确 = meta×N×2（影 pass）：sedan 2556 / suv 2648 / shuttle 1933 / truck 1702 / bicycle 2228 / standing 976 / walking 976 / worker 1040——**C1 双线（汽车 ≤6000 / 人物·自行车 ≤2500）全带内逐位对账**。
- **p95 vs 10ms：钳制下绝对线不可判（记档非 FAIL）**——基线自身 p95 25ms（钳制周期 ~19.6ms）；相对比较：40 档 p95 22.1-26.5ms 与基线同分布、p50 18.4ms 全档恒等、无一档 fps 跌破 50.7（若有实质负载将跌破钳制下限——未发生）→ 负载不可见。
- **资源契约 PASS**：sedan/worker/bicycle（三 family 各一代表）place→clear ×10 循环 geometries/textures/programs/objects 逐位 stable + clear 后 objects=0。
- **Shadow A/B 无恶化 PASS**：混植 26 对象 off/on 51.8/51.7fps（mean 差 0.2%）；绝对成本比钳制下不可分辨（≤钳制噪声）——≤15% 线不可证伪记档。
- **console 双 dump 全零**（批前/批后）。

## 疑点回传（零阻断）

1. **p95/shadow 两线钳制环境不可绝对判**——若需绝对数（复刻 024.5 口径）须独占 GPU 空闲窗重跑；本批相对比较无恶化。是否补测归主代理裁定。
2. **小地图 UI 遮挡区**（右下 ~292×132px）——B1（O-5 取证口径线）可并档：取证机位避开右下角，或后续增加 UI 隐藏开关。
3. shuttle/bicycle 影晕校正后 ~0.89 偏低带 + 方盒体校正 ~5% 系统性——亚阈值观察位记档（单资产验收已过，不构成族级缺陷证据）。

## 帧与产物清单

- frames/：gate-mixed-main-{near,far}-{az35,az90} + hero-az35（5）｜ gate-mixed-layered-{az35,az90,near,facility}（4）｜ gate-mixed-layered-rack-zoom.png（一轮机位失败记录帧，保留供审计）。
- frames/_measure/：gate-mixed-empty-{4 机位} + gate-mixed-layered-empty-{4 机位}（帧对差分空景参照）。
- JSON：gate-mixed.json（汇总判定）/ gate-mixed-{scene,layered,facility}-raw.json / gate-mixed-measure.json / gate-mixed-analysis.json（连通域带分析）/ gate-perf.json（全档表+四线）/ gate-perf-raw.json。
- console-*：mixed-scene / mixed-layered / perf 六文件全 0 字节。
- tools/：cdp.mjs（9339）｜ _probe.mjs（026.4 同源）｜ _projector.mjs（投影+掩码测量库——**相机公式自 bootstrap 直读，后继验收可复用**）｜ gate-mixed-{scene,layered,facility,analyze,measure}.mjs ｜ gate-perf.mjs ｜ assemble.mjs ｜ _diag-rack.mjs（rack 遮挡诊断）｜ *.result.json。

## 进程清理

- dev server 5272 与 Chrome 9339 实例收尾时停掉（本页落盘后执行）；模板存储 t0265-layered 已三脚本各自清理（localStorage 尾查确认）。
