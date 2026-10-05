# T014.1 冬青卫矛 取证与判定（014.1 · 含中断恢复 + 渲染缺陷修复轮）

> 会话轨迹：2026-10-04 前任会话交付 Step 0–3 + Step 4 取证帧拍摄后**跨会话中断**（完成记录/README/同步未落）→ 2026-10-05 04:30 定时任务恢复会话「重验+补缺」：Step 4 判读时发现**叶卡渲染不可见灾难级缺陷** → 像素+CDP 根因定位 → 双专业代理并行修复 → 重拍重判收口。

## Step 4 视觉验证判定表（修复轮终判 2026-10-05）

| 判定项 | 结果 | 证据 |
|---|---|---|
| **身份判定·灌木多干丛生** | **PASS** | baseline.png——基入多干放射可读 + 近地面至冠顶枝叶连续密生（无裸干空腿）——多干丛生骨架身份轴首证成立 |
| **身份判定·密实常绿** | **PASS** | baseline.png 密实度 ~85–90% 实体感（远程判读）——「密实可剪」六源定性读向成立；coverage-default.json 绿支 38.4% / 绿支均值 g−r 30.3（vs 叶锚 #356844 g−r 51 方向一致） |
| **身份判定·自然圆丘轮廓** | **PASS** | baseline.png 圆丘/半球丛生轮廓 |
| **双形语义·clipped 修剪几何球** | **PASS** | baseline-clipped.png + cards-8m.png 左二——规则球形轮廓明显可辨 vs default 自然态（clipped 表面密实度高于 default = 修剪态设计位；贴地上举修复后无干基悬空） |
| **四卡分化（default/clipped/aurea/albo）** | **PASS** | cards-8m.png——四株可数、同 seed 骨架姿态高度一致；aurea 绿中带金斑驳 ∥ albo 银绿观感与 default/C 三向可分 |
| **近距叶语言** | **PASS** | near-2m.png——叶片形态可读（非点状/须状）：倒卵-椭圆轮廓 + 钝圆先端成立 + 深绿蜡亮 + 对生节奏；密实体感 ~85% |
| **LOD 档间连续** | **PASS** | levels.png 三档一字排开档间色/形连续（测试锁：Mid \|Δ\|≤0.05 / Low \|Δh\|≤0.10） |
| **8 槽形态向量** | **PASS** | slots.png——体量三段 + 冠形/密度/偏丛差量可读（w/h 带 0.74–1.22 = 槽设计位谱带） |
| **canopy 产品路径** | **PASS** | canopy-far.png @80m（place 经命令管线 → 实例化池 → LOD Runtime 选 canopy 桶=1）vs canopy-empty.png 差分 0.31% 可见 + distribution 探针佐证 |
| **canopy 代理字节连续** | **PASS** | broadleafCanopyProxy 测试 8/8（euonymus 簇场散列重建分支 + groundShift 账目完备化修复） |
| **缺陷扫描** | **PASS** | 四帧判读零缺陷类别命中（矩形面片/条纹/重复图案/纸片感/悬浮碎片全无） |
| **console 口径** | **PASS** | 全程四段（加载/四卡/转台/卸载）零错误零警告（run-log console 空） |
| **对照组参照** | 记档 | control-osmanthus-* 两帧（已验收资产像素锚——M25 基线 + 12m 双卡；本轮无仲裁需求未触发对照组仲裁法） |

## 渲染缺陷修复轮记录（2026-10-05 恢复会话——方法事故留痕）

**现象**：前任会话取证帧经像素差分 + 远程判读判**灾难级缺陷**——叶卡渲染不可见（baseline 植株掩膜 0.24% 灰蓝细笔画；近距「点状/须状簇」；canopy-only 贡献 0.13%；canopy-far 与空场逐位同值）。几何/账目/renderer.info 全正常（draw calls 含卡 2244 tri）→ 缺陷锁定片元阶段。

**根因（双层，主代理像素+CDP 定位）**：
1. **叶卡 uv.u 契约违约（3a）**：叶卡误用花卡契约（u = 逐卡相位常值）——族级叶卡契约 = u 卡内横向空间坐标 [0,1]（osmanthus OSM_LEAF_SDF / yedoensis yedLeafAlpha 双先例）。
2. **SDF 绝对投影无折叠（3b）**：横向重建用未折叠绝对世界投影 dot(position, 卡水平轴)/0.05，而叶对图案非周期（011.6 方案 A 仅适用周期图案——koe 列梳/团链有折叠加）→ 叶半宽 ±0.083–0.14 s 单位 ≈ ±4–7mm 世界距，除过原点平面窄带外全片元 alpha<0.5 丢弃 → 裸枝 + 须状残点。
3. **卡存活率过度击杀（3a 附带）**：候选 6048 实测存活 1122（18.6%，Step 2 预估 ~60%）——簇距阈值 0.30 在灌木小簇半径上等效 ~1cm 误杀密生枝链 + 通道半径错位击杀 + keepRatio 偏低，三旋钮复合。

**修复（双专业代理并行，冻结接口由主代理裁定）**：3a 侧 uv 发射改横向 0–1 + 密度三旋钮（clusterMinSeparation 0.30→0.12 / channelRadius 0.10→0.055 / cardKeepRatio 0.72→0.95——存活率 18.6%→55.1%、slot-0 High 3330 卡 10370 tri）+ Mid 掩码回归族标准（j%2<1，Mid 3188–4906 ⊂ 带）+ clipped 下半球贴地衍生修复（下半球 newR 贴面带 + 剪切上举——干基悬空消除）；3b 侧 SDF 横向域 s = uv.x−0.5 + 变奏 hash 全源迁移 aLeafRand（六处）+ euoSpread/vCardNrm 删除（varying 净省两条）+ 两档 SDF/深度/快颤 tier 同步；3c 侧 proxy groundShift 账目完备化。**修复后重拍全帧 PASS（上表）。**

**教训（流程分流——归任务完成记录，不入先例索引）**：①数值锚不证渲染域——54 项材质测试全绿但 GLSL 光栅化实况未验，「GLSL 真实编译」测编译不测光栅；首例资产的 Step 4 必须含**远程判读或像素差分的渲染域证据**，中断恢复轮「重验」必须含帧判读不可只重跑测试。②跨契约复制须过「契约适用面」——花卡方案 A 复制到叶卡时未检查图案周期性前提。③密度旋钮量纲须对簇尺度换算（阈值绝对值跨体量不可直搬）。

## 像素量化（coverage-euonymus.mjs——013.8 同法，无冠带窗版）

| 帧 | rawDiff 物质像 | 绿支 % | 绿支均值 RGB | g−r | selfBox % |
|---|---|---|---|---|---|
| default 8m | 2279 | 38.4 | (76.9, 107.2, 86.5) | 30.3 | 1.3 |
| clipped 8m | 2444 | 27.3 | (73.2, 96.9, 77.8) | 23.7 | 1.4 |
| cards 8m（四株合读） | 9054 | 54.3 | (89.0, 115.2, 90.0) | 26.2 | 2.4 |
| canopy 80m | 5974 | 1.3 | (108.4, 130.5, 102.0) | 22.1 | 0.3 |

> 灌木族首例无族级覆盖带先例——数值落本表供族级口径候选定档（族门多成员后定带）。

## 帧清单

empty.png（差分基线）/ baseline.png（default M8 统一基线帧）/ baseline-clipped.png / cards-8m.png（四卡）/ slots.png（8 槽 12m）/ levels.png（三档 9m）/ near-2m.png（近距叶卡）/ canopy-empty.png + canopy-far.png（80m 产品路径）/ control-osmanthus-baseline-M25.png + control-osmanthus-cards-12m.png（对照组）+ diag-\*（修复轮诊断帧三张：结构对账 / 线框二分 / canopy-only 归因——保留为方法事故证据）。

## 工具

cdp.mjs（CDP 驱动）/ t0141-visual.mjs（机位集 + run-log）/ coverage-euonymus.mjs（绿覆盖量化）/ diag-render.mjs + diag-render2.mjs（修复轮诊断——结构对账 + 线框二分 + 归因差分）/ t0141-run-log.json + coverage-\*.json（量化产物）。
