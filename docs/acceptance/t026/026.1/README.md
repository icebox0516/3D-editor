# T026.1 轿车 · 验收记录

> 车辆域首例（vehicle Workflow 首例消费者，2026-10-29 创建本剖面）。
> Spec：`docs/research/sedan-reference.md` @1.0（终审 PASS 2026-10-29——curl 独立重拉凯美瑞/帕萨特配置页，尺寸域承重锚逐位一致零修正）。

## 三必做

### ① 身份判定（对照 Spec §1 中距可辨三特征）

| 特征 | 判读 | 帧 |
|---|---|---|
| 三箱分段剪影（机舱/乘员舱/行李箱台阶） | **成立**——侧帧三段可辨；尾部台阶感 rear 帧仲裁确认（C 柱下沉过渡至短尾箱盖，未读作掀背——close 帧「台阶偏弱」孤证按多帧仲裁纪律推翻） | close + close-rear |
| 低矮长轴比例带（车高 ≈ 2.2 轮径 / 轴距 ≈ 57% 车长） | **成立**——bbox 4.960×1.850×1.470 实测落 B 级承重带，比例锚 6 项全带内（测试锁）；无「玩具车」读感 | 全帧 + asset_sedan.test.ts |
| 白/黑/银/灰主导色 + 深色 DLO 玻璃带 | **成立**——六卡色块可辨 + DLO 带深色高反差 | sedan-6cards |

### ② 统一基线验证（固定机位 16m/az35/el12 + 冻结 freezeTime(25)，5 帧 + UI 6 帧）

| 帧 | 判定 | 要点 |
|---|---|---|
| close-asset_sedan.png | PASS | 三厢剪影/比例/贴地/车漆光泽（非哑光塑料）；灯组分区与格栅可辨 |
| close-asset_sedan-rear.png | PASS | 行李箱端仲裁帧；尾灯暗红分区可辨；保险杠衔接生硬为低模简化风格内（记档非缺陷） |
| sedan-6cards.png | PASS | **六色全可辨且对应卡组**（default 白/black 黑/gray 灰/silver 银/red 红/blue 蓝），六枚同几何、间距一致、无碰撞穿模——**池分桶端到端实证**（D50 依据） |
| sedan-scale-context.png | PASS | 车与香樟/路灯/长椅比例协调（车高 ≈ 路灯 1/3、树冠 3-4 倍车宽）；中远景仍可辨；无悬浮穿地闪烁 |
| sedan-elevated-45.png | PASS | 俯视读向良好（车顶/车窗带/灯组/四轮布局）；轮拱内面见观察项 O-3 |
| ui-01…ui-06 | PASS | 冒烟判据链见下节 |

stats（六卡帧）：drawCalls 99 / triangles 30686 / objects 6。

### ③ 契约缺口记档（有无都记）

零阻断缺口。三项观察位（亚阈值不修，沿 T025.2 O-1~O-4 体例）：

- **O-1 素色/金属漆卡间分化弱**（Step 1 风险 1 实测落点）：六色主语义完全达成；素色 vs 金属漆的微观光泽分化在无 envmap 场景光照下弱表达——不破坏中距身份；若需强化 = 车漆注入配方升格位（park-shader-agent 补派遣触发条件：用户异议或近景档立项）。
- **O-2 轮毂亮暗对比读向偏弱**：近景下辐条接近纯黑圆盘（几何辐条在账——432 tri；pole-metal 底材光照依赖同族观察）——与 O-1 同归「纯底材金属面光照依赖」观察组。
- **O-3 轮拱内面车身色**（Step 1 风险 2 实测落点）：45° 俯角特写可见车身色内面；中距常规视角（12° 基线机位）不可见——真实车为深色轮拱衬里，近景档立项时再议内衬色，中距不修。

## UI 冒烟（cdp.mjs + ui-smoke.mjs，1920×1080 headless）

判据链全绿（DOM 数据 + 像素双证）：

1. `asset_sedan` 六色点渲染（titles：当前色卡：白 / 切换到黑/灰/银/红/蓝——与 presets 声明序一致），干净链 storeBefore=null；
2. 点第二点（黑）→ localStorage = `{"asset_sedan":"black"}`；
3. 点卡片 → Ghost 带卡（ui-03）→ 左键落地黑车像素（ui-04）；
4. 重载激活态补读 active=[false,true,false,false,false,false]（afterClick 读到 [true,false,...] = React 渲染滞后旧态已知现象沿 025.2，以 store + 重载双证为准）；
5. 持久化黑卡端到端：重载 → UI 点击放置 → Home 近景（ui-06）——storage → preset → 池分桶 → 渲染全链；
6. console 全动作零错误零警告：visual-batch + ui-smoke 两批 consoleLog 全 `[]`（含六卡真实编译与 Ghost/放置/重载链）。

## tri 契约

2556 三角面（≤6000 线——主代理定档：车壳曲面轮廓承重高于设施件一倍预算）；六卡同几何（跨卡 geometry 逐元素相等测试锁）。分账：车漆组 1576（车体 1332 + 温室 220 + 后视镜 24）/ 轮胎 288 / 轮毂辐条 432 / 塑件 156 / 灯组 48 / 镀铬 36 / 玻璃 20。

## 契约层与接线

- `vehicle/vehicleShapeProfile.ts` 契约草案（D37 六步第 3 步）：27 字段全标【家族共性候选】（轮组 6 / 底盘 7 / 车壳 10 / 灯组 4），数值零出现、零运行时、preset 零字段（结构性保证）——SUV/接驳车/货车为第二消费者转正候选。
- taxonomy：`automobile` family 落型（FAMILY_MAJOR + EXPECTED_TAXONOMY/PRESETS 锁行，Step 1 交付）+ 文档表 §3/§4/§5 同步（Step 3 主代理）。
- **resolvePoolKey 立项必答收口 = 零扩展裁定**（D50）：size:1 单槽闸门第三消费者实证——见六卡帧 + UI 持久化链；锥/伞/轿车三消费者同构语义正式化。
