# asset_shrub_viburnum 渲染取证（T034 质量审计 · 疑点 B4-F2 viburnum 型像素裁定）

> 取证 + 判读：2026-11-16（渲染取证员·1）。疑点：**blossom 圆锥序卡花域（viburnumMaterials.ts:612 坡宽 0.03 + alphaTest 0.5 :842 无 fat）@M25 白点层带 41.4%（014.13 A7 / 014.3 录得——亮支 15.3 ∪ 蓝移支 26.0 白系双轴）同型侵蚀疑虑——三资产中体量最大（4.6m 级）、序级朵密度最低（朵半径 0.030–0.036s 统计表达不承诺可见性），单位站点侵蚀占比最高**。
> 通道：app 实拍路径（与 014.3 同源——`window.__viburnum` 产品句柄 + day 固定灯光 + freezeTime + M25=25/35/8 缺省；cercis 审计同法派生）——vite dev `:5175`（共享）+ headless Chrome for Testing CDP `:9344`。金丝雀 PASS：主视口 `ed-viewport__canvas` 1292×932（**与 014.3 验收时同布局**）定位 + clip 同源截图。
> 机制：花 alpha = 程序化 SDF（`clamp(vibFEdge/0.03+0.5)` 序缘级）无纹理 mip 链——经典 mip 侵蚀不存在；候选机制 = 亚像素 fragment 二值采样（cercis 裁定同型）。

## 裁定：疑点未坐实——不需补 fat（帧内单变量对照，方法与 cercis 裁定同构）

| 证据 | 值 | 判读 |
|---|---|---|
| **fat/thin 对称响应** | fat(αT 0.3) vs base(0.5) 差分 **1,990px**；thin(0.65) vs base **2,196px**（全落丛 bbox 373-541×568-723，丛实体 5,185px 参照） | 0.5 处敏感带**中位**非侵蚀 cliff；比值 0.91 无单侧塌陷。边缘效应占丛实体 ~38–42%（高于 cercis 13%——**疑点预言「单位站点侵蚀占比最高」的边缘带占比确实兑现**，但为对称双向敏感而非净损失） |
| **掩膜绝对像素** | base 5,185 → fat 5,309（**+224 / +4.3%**）→ thin 4,701（−484 / −9.3%） | fat 净增量 +4.3%——边缘碎片挽回量小量级；分布偏斜（thin 砍多/fat 回少 = 软场边缘直方图不对称）非侵蚀证据 |
| **M25 白轴复现** | whitePct 51.0% ⊂ 白点层带 **[0.30,0.55]**（014.3 录 41.4% 同带） | 录得值带内稳定（跨会话相位/口径漂移 ±10pp 内——白轴亮度类判据对 AA/风相位敏感，绝对值不作逐位基准，同 cercis 裁定口径注意位） |
| **fat 近距副作用** | 近距 5m fat vs base 差分 **32,591px / 丛实体 144,763px = 22.5%** 像素重排 | 朵缘膨胀实锤（7mm 辐状直径双志书锚——vibFRb 0.030–0.036 统计表达的视在放大）——**不应补 fat 直接反证** |
| **外观基线双卡** | 01-blossom-m25 VLM：「白花覆冠大灌木」成立——白点层带目测 40–55% 与录得带一致、冠面外层团簇分布自然、深绿叶幕底可辨、零异常；10-default-m25 VLM 无花干净 + 像素仲裁（下） | 双卡观感成立 |

## VLM「default 稀疏」读向仲裁否决（014.13 A8 判读衰减第四数据点）

10-default-m25 帧 VLM 判「叶幕稀疏/轮廓破碎」——**三路否决**：①像素账：default 掩膜 **6,095px > blossom 5,185px（+17%）**、绿支 20.9%（实体量更大非稀疏；blossom 白花盖绿 14.0% 方向正确）；②同机位矛盾读向：blossom 帧同叶幕被判「轮廓饱满」——VLM 对深色大叶对列卡 @25m 的密度判读衰减（014.3「M25 单帧 sparse 伪缺陷三路证伪」先例直接适用 + 构型差分设计位——大叶对列卡 K8 vs 轮盘簇卡族门密度谱系第三数据点）；③近距交叉：03-near-5m「花序与深绿叶幕对比清晰」密丛可读 + 014.3 near-5m/cards-11m/levels 三帧密丛 PASS 先例。归档非缺陷（M25 大灌木机位判读纪律——单帧 VLM 读向不作 FAIL 依据）。

## 白轴百分比 = 弱代理记档（口径注意位）

- default 卡（无花）M25 whitePct 亦达 46.2%——白轴读数大部分为亮背景/亮叶/AA 混色底噪，**不是花的净代理**；净花差（blossom−default）= +4.8pp（本次口径）。
- fat 下 whitePct 51.0→39.2（不升反降）= 掩膜扩张后像素重新分桶（白→绿混色桶），白轴百分比的单变量响应被桶间转移淹没——**裁定必须用帧内差分/掩膜绝对像素**（本 README 主表即此口径）。

## 帧清单（10 帧）与数据

| # | 帧 | 机位 | 用途 |
|---|---|---|---|
| 01/02 | blossom-m25 / empty | 25/35/8（M25 缺省） | 复现位 + 差分基线 |
| 03/04 | near-5m / empty | 5/35/8 | 朵级基准（014.3 near-5m 同档；VLM 花序团簇可辨/圆锥结构可读/朵级统计混色 = 设计「统计表达不承诺可见性」一致；白→黄白转色统计性弱可辨记观感位） |
| 05/06 | far-40m / empty | 40/35/8 | M25 之上观距带（whitePct 49.4% 平滑无 cliff） |
| 07 | fat-m25 | αT 0.5→0.3 | fat 对照（material[1] canopy——asset:252 [bark, canopy]） |
| 08 | thin-m25 | αT 0.65 | 反向敏感性 |
| 09 | fat-near-5m | αT 0.3 @5m | 近距副作用 |
| 10 | default-m25 | 25/35/8 | default 卡基线（无花干净 + 「稀疏」读向仲裁位） |

- **mountStats**（blossom slot-0）：皮 2,296 tri + 叶 1,572（786 卡）+ 花 1,494（**747 序卡**）= 卡 3,066/1,533。
- **renderer.info**（主视口 clip）：mounted 7 calls / 10,738 tri = 主 5,362（皮 2,296 + 卡 3,066）×2 + 14 ✓ 算术闭合；default 10,790（皮 2,296 + 叶卡全量 5,099?——default 卡叶人口高于 blossom 的残叶——stats 见 forensics-data.json）；geometries 15 / textures 5 / programs 9（αT 变体仅 uniform 不增 program）。
- **build()**（12 次）：min 4.6 / median 7.5 / mean 8.2ms。
- **alphaTest 探针**：material[0] bark 0 / material[1] canopy 0.5 ✓（:842 一致）。
- **console**：error 1 = favicon 404（app 固有）；warning = X4122 编译器噪声——零资产相关。
- coverage 同口径（014.3/tools/coverage-viburnum.mjs blossom 模式）七对读数在 console-readout（whitePct：m25 51.0 / fat 39.2 / thin 40.0 / near 22.6 / fat-near 21.5 / far40 49.4 / default 46.2）。

## 复现

```bash
# vite :5175（共享）+ chrome :9344 后：
node tools/viburnum-shoot.mjs
node ../../../acceptance/t014/014.3/tools/coverage-viburnum.mjs 02-empty-m25.png 01-blossom-m25.png blossom
```
