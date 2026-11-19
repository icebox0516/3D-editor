# asset_hydrant 渲染取证（T034 质量审计 · 视觉终验闭环）

> 取证 + 判读：2026-11-16（渲染取证员·1）。取证原因：**同 parkbench——shoot.mjs 十帧方案（含 08）在盘但从未执行、零帧零判读记录落档，视觉终验未闭环**。本次闭环 = 执行既有 shoot.mjs 全十帧 + 三身份轴（红漆缘磨损 / 铸铁底座 / 双栓口剪影）近景终验判读 + 本 README 落档。
> 通道：**app 实拍路径**（trashbin 同款）——vite dev `:5175`（项目 dev server，并行会话共享、本会话未新起）+ headless Chrome for Testing 151 CDP `:9340`（本会话自起，`--enable-unsafe-swiftshader`）。
> 金丝雀：PASS——canvas 拓扑三渲染器（主视口 **972×752 @ (308,66)** / 轴指示 88×88 / 小地图 200×140，forensics-data.json canvasTopology）；截图 = clip 主视口区域，与主视口同源非小地图。机位/截图/renderer.info 全经主视口（`__envProbe.info()`）。

## 判读结论（三身份轴全过，外观成立）

| 身份轴 | 帧 | 判定 | 证据 |
|---|---|---|---|
| **基线身份** | 01-baseline-3m（2.6m/az30） | ✅ 过 | VLM 四问：一眼读作消防栓；6 部件 5 件清晰（锥台座/微锥栓身/两圈凸筋/顶球/双栓口）+ 顶帽小尖偏弱记档；红主深座配色分域干净；比例无玩具感/巨物感；零渲染缺陷（无 z-fighting/破面/阴影断裂） |
| **红漆缘磨损** | 02/03 近景（0.72m 双方位）+ 06/07/08 A/B | ✅ 过（强度温和观感位记档） | 像素：06 vs 07 同机位同几何仅差注入差分 **1,020px = 0.14% 全幅**、幅度 ≤60/255、分布集中 4 个 v 缘行带（240–559 = 凸筋两端面/栓口/顶球带——设计位）；VLM 08 并排：肉眼可辨（左注入版更有使用痕迹感、磨损斑驳集中法兰环/凸台转折处）+ 几何轮廓完全一致 + 无 UV 接缝/平铺/噪点 artifacts；03 逆光帧：磨损「有雏形、对比度偏弱」+ 无大面积剥落（范围控制合格） |
| **铸铁底座** | 05-base-close（0.55m 低机位） | ✅ 过（颗粒偏弱观感位记档） | VLM：深灰黑非纯色塑料（metalness 0.7 反射带工作）、接地无悬浮无穿模、零缺陷；高频砂粒/低频色斑近景存在感不足（强度可 +10–20% 观感建议） |
| **双栓口剪影** | 04-outlet-silhouette（az0 正视） | ✅ 过 | VLM 四项全过（对称/等高/水平/正面剪影无歧义）；像素：红色主体行宽 max/栓身中位 = **2.079** vs 构造账 0.38/0.176 = **2.159**（-3.7%，透视投影口径内闭合） |

## 帧清单（10 帧，tools/shoot.mjs 既有方案照跑）

| # | 帧 | 机位 | 用途 |
|---|---|---|---|
| 01 | baseline-3m | 2.6m/az30/el10 | 基线（五件剪影 + 比例 + 落地） |
| 02 | body-close-a | 0.72m/az105 | 红漆缘磨损主证面（CDN 亲判通道 400 ×2——030.4 同型故障记档；03 同用途帧 + A/B 差分承证闭合） |
| 03 | body-close-b | 0.72m/az215 | 逆向光磨损读向（亲判过） |
| 04 | outlet-silhouette | 0.85m/az0 | 双栓口剪影（亲判 + 像素比） |
| 05 | base-close | 0.55m/az40 低机位 | 铸铁底座（亲判过） |
| 06/07 | ab-injected / ab-plain | 2.4m/az15 同机位 | 注入 A/B 差分对（1,020px @ v 缘带） |
| 08 | ab-pair | 3.2m 并排 | A/B 肉眼对照（**原「08 无判读」疑点位——本帧亲判落档**：可辨左旧右新、几何一致、无 artifacts） |
| 09 | variants-row | 5.0m | 8 实例 jitter 变体行（旋Y 栓口朝向各异） |
| 10 | scatter-field | 30m/az35/el16 | 散布场 134 实例（产品散布管线，4 chunk 全 high） |

## 数据（forensics-data.json + console-readout.txt）

- **renderer.info**（主视口，含地面/网格底账 14 tri + 802 lines）：单实例 1,302 tri = 644×2（主+shadow）+14 **算术闭合**（模块头「约 644 三角面」）；A/B 并排 2,590 = 2 实例 × 644 × 2 pass + 14 ✓；变体行 8 实例 10,318 = 8×644×2+14 ✓；散布场 134 实例 172,606 = 134×644×2+14 ✓（lod 全 high/4 chunks）。
- **build() 耗时**（12 次）：min 0.1ms / median 0.2ms / mean 0.408ms。
- **headless FPS**：9.9（swiftshader 软件渲染口径，只记录不作性能结论）。
- **console 判定**：error 1 条 = `GET /favicon.ico 404`（app dev server 固有，`curl :5175/favicon.ico → 404` 复核，与资产无关）；warning 2 条 = `Multiple instances of Three.js`（shoot.mjs A/B 段二级 three import 自致——trashbin 同款先例）+ `X4122 双精度 ULP`（D3D 编译器噪声）；**零资产相关错误/异常**。

## 观感调优位（非缺陷，记档）

- 缘磨损注入强度温和（03 近帧「对比度不足」+ A/B 差分 0.14%/幅度 ≤60）——注入方向与分布正确，强度可上调候选归微调轮。
- 铸铁高频颗粒/低频色斑近景偏弱（05 VLM 建议 +10–20%）。
- 顶帽小尖 3/4 视角下与顶球融合偏弱；栓口直径观感略粗（01 VLM 建议 −5%）——均为观感建议非缺陷。

## 复现

```bash
# vite :5175 项目 dev server（已起则复用）+ chrome :9340
node tools/shoot.mjs   # 十帧 + forensics-data.json + console-readout.txt
```
