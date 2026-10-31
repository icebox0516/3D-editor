# T026.5 族门取证代理 A 工作记档（件① 预算全表 + 件② 尺度谱横照 + 件③ 基线帧拼图双问与色卡链横向）

> 主代理裁定表统一收口归 README（本文件不写判定，只记环境/方法/疑点）。
> 取证代理 A 只取证不修码：src/ 与 tests/ 零触碰。

## 环境记档

- Vite dev **5271**（`npx vite --port 5271 --strictPort`）｜ Chrome 156 headless CDP **9338**（user-data-dir `C:/tmp/t0265-chrome-profile`）｜ 1920×1080 DPR=1 ｜ day 预设 ｜ freezeTime(25)。
- 金丝雀：主 canvas **1292×932**（rect x308 y66——与 026.3/026.4 实测一致），每批记录于各 result.json `canary` 字段，全批可信。
- **工具命名冲突记档**：本目录 `tools/cdp.mjs` 被并行取证代理 B 改写为 **9339/5272** 实例（其 runner）。代理 A 的 runner = `tools/gate-cdp.mjs`（**9338** + 5 次重试）。两 runner 并存、互不覆盖；A 方脚本一律 `gate-` 前缀（B 方另有 gate-mixed-*/gate-perf* 归其名下，非 A 产物）。
- `*.result.json` = 各批原始返回（stdout 落盘）；gate-budget / gate-spectrum / gate-contact 三个 JSON 为三件判定工件。

## 与 026.4 方法的差异（判读链同源，采样面修正记档）

1. **件① 预算探针 = 页面动态 import 直读几何**（015.10 gate-budget-probe 同法，免 CDP 渲染）：8 入口 × meta.presets 全卡（40 组合）逐组合 `build({preset})` 实数 + **FNV-1a hash 跨卡全属性逐位同构**（position/normal/uv/index——比 026.4「跨卡 geometry 逐元素相等的测试锁」多一层运行时复核）。
2. **件② 接地行口径**：沿用 026.4 已发布谱位口径（接地行 674 = 车体中线距离投影接触行，026.4 投影模型理论 674.8）。**本批自洽复核**：8 入口 `top + geoH×PPM` 最小二乘 mean **674.88**（spread 5——suv 673/shuttle 678 为薄顶读带 ±1px 级抖动源）。
3. **diff 窗口法两项新发现（026.4 O-5 的细化）**：
   - 主 canvas 区内 **右下角小地图**（约 x1389-1586 × rows 847-984）随放置更新——列簇过滤（取距 canvas 水平中心最近簇）剔除；
   - **选择足迹框**（地面透视矩形，远边 ~row 662 起）与**接触带下方地面影子**会污染 X 展幅——跨度行窗收至 `[top,660]`；近侧轮组因 track 视差下探至 ~677-679（darkSilhouetteBottomRow 透明记录），非高度面。
4. **白漆卡 X 展幅读数偏大 ±3-4%**（sedan 5.08/suv 4.95/shuttle 4.95/truck 6.25 m vs spec 4.96/4.82/4.84/6.02）：白漆与天色近同色（O-4 家族观察组同源现象），diff 边缘含 AA 混合带——以件① 几何 bbox（与 meta.proceduralProfile 全等）为权威对账，像素值为旁证（全部仍在 ±5% 带内）。
5. **view() 近距裸调对焦目标在 ~(0,3.57,0)**（空场景默认焦点）：5m/el4 下人物腿出画贴底（首轮 worker-strip 废帧，tri 1054 = 仅影 pass）——**近景帧必须 place 后按 Home 重对焦**（保方向重对焦距）；8m 以上（焦点张角内）裸调可用（026.4 card-* 先例即 8m 裸调）。
6. **件③ 采样域分化**：主面色簇窗按域取（bicycle 细管桁架 = 中心窗非近黑簇；truck = 左右端带——厢体恒白主导全车主面 by design，卡变面在驾驶室端带）；轮胎暗簇过滤 = **lum<75 且 chroma≤25**（首轮 lum<90 误捕暗红/蓝车漆）；反光条 = **亮(lum≥150)且中性(chroma≤35)** 双条件（排除肤色 chroma~45 / 亮制服），且实带位在**腰带**（rows 548-572 ≈ fy 52-57%，非首轮假设的胸带）。
7. montage 为**离线 PNG 合成**（零依赖编码器 gate-montage.mjs）：4×2 网格 + 3×5 点阵序号；每格素材 = az35/15m/el12 + Home 单放帧 **vs 逐帧同机位空参照** diff 裁剪（Home 按对象尺寸重对焦距，各资产机位互异——群像空参照不可代用，故补采 single-empty-*×8）。

## 三件产物索引

- **件①**：`gate-budget.json`（40 组合全表 + entryAudit presets 40 卡 + identity hash + 单档盘点）｜ 工具 `gate-budget.mjs`。
- **件②**：`frames/_measure/o-empty.png + spec-*.png ×8` ｜ `gate-spectrum.json`（高度实测/谱单调/跨度/色卡域谱 40 卡分类/同名色跨资产横照）｜ 工具 `gate-spectrum.mjs`（采集）+ `gate-spectrum-measure.mjs`（离线测量）。
- **件③**：`frames/gate-contact-sheet-az35.png`（群像）+ `gate-contact-empty-az35.png`（问二空参照）+ `gate-contact-<id>.png ×8`（单放）+ `frames/gate-contact-montage.png`（4×2 拼图+序号）+ `frames/card-<asset>-<preset>.png ×40` + `frames/_measure/card-empty-az90-8m.png` + `frames/worker-strip-{default,security}.png` + `_measure/worker-strip-empty.png` + `_measure/single-*/single-empty-* ×16` ｜ `gate-contact.json`（拼图双问坐标 + 40 卡采样 + 跨卡恒等 + workerStripCheck）｜ 工具 `gate-contact.mjs` + `gate-contact-analyze.mjs` + `gate-contact-analyze2.mjs` + `gate-contact-worker-strip.mjs` + `gate-montage-frames.mjs` + `gate-montage.mjs`。

## 疑点记档（回传主代理，非阻断）

1. **shuttle 运行时单件 tri 3880 ≠ 2×1918+14=3850（+30）**——与 026.3 已验收记档值逐位一致（026.3 README tri 契约表：「shuttle | 1918 | ≤6000 | 3880」），含影 pass 口径的既有记档非族门新缺口；其余 7 入口均精确 = 2×meta+14。对账全表见 gate-spectrum.json runtimeStats。
2. **群像 tri 28132 vs 八单放和 28230（−98）**——群像帧 Home 全景拟合下疑似个别对象影子/远端小面被视锥裁剪（检视口径非性能口径，8 物体全部在场：diff 前景带 + tri 量级对账）。记档不判。
3. **suv 顶行 604 vs 026.4 记录 603（±1px）**——suv 行李架薄顶读带的已知量化噪声（026.4 记 +4.2% 实测偏差同源）；本批 dev +2.7% 仍在带内。
4. **问一群像帧投影密集**：az35/spacing5 下 8 物体投影连成带（列簇 820-1260 合并）——O-5 已记档的网格口径限制；per-asset 互异判定以 montage（零遮挡）为主证据、群像为同场混排在场证据。
5. **contact-sheet 空参照帧后接续的 minimap 更新**：群像帧与空参照帧 diff 含右下小地图区变化（对象清除回写）——问二判读时以主视口区（x<1380）为准，已在方法记档注明。
6. **bicycle default 炭黑卡主面采样不可分辨车架 vs 胎暗系**（同带 by design，026.4 O-3/O-4 同源）——六卡链辨异由 026.4 card-* 采样先例承证（不重跑）；本批 40 卡采样中 bicycle 彩卡以中心窗非近黑簇承证。

## console 取证

全五批（budget / spectrum / contact / worker-strip / montage-frames）console 收集器均 `[]` 零 error 零 warning（各 result.json `consoleLog` 字段）。

## 进程清理

收尾时停掉：Vite 5271（npx vite 进程）、Chrome CDP 9338 实例（含 user-data-dir `C:/tmp/t0265-chrome-profile`）——不留跨会话残留（并行代理 B 的 5272/9339 由其自清）。
