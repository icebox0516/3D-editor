# asset_parkbench VLM 亲判复检轮（002.5 终验补口的补拍判读）

> 渲染取证员·2（2026-11-16）。承接关系：002.5（2026-09-16）验收当日视觉模型断连，
> 07/12 近观帧仅像素统计代理、「终验留待用户过目，未自评通过」（tasks/002.5-acceptance.md:68）；
> 前序审计会话（../）已用解析投影 + 像素量化闭合但 VLM 通道同断（其 README「如需 VLM
> 亲判留档可另行补拍判读」）。本轮 = **VLM 亲判补口**：自跑出图 + 亲判 + 像素佐证。
> 结论：**外观成立；002.5 遗留疑点（身份/材质无判读）未坐实——已排除**。

## 环境与金丝雀

- Vite dev `:5184` + Chrome for Testing 151 headless CDP `:9348`（并行会话端口避让）。
- 复用 ../verify-page.mjs **零改动**（产品同源环境：setupSkyEnvironment day 预设 PMREM IBL 0.15
  + 太阳平行光 2048/±160/bias −0.0004 + 地面/5m 网格——前序会话已对账产品 Renderer 逐位）。
- **金丝雀 PASS**：单 canvas 1280×800 全视口 @(0,0)、webgl2、dpr 1（recheck-data.json canary）。

## 自跑结构化账（recheck-data.json）

- build：cold **2.2ms** / warm **0.7ms** / 重建确定性 **true**（position/normal/uv 逐位相等）。
- geometry：**17 组 / 204 三角 / 408 顶点**，bbox x±0.85 / y 0–0.8147 / z −0.3636–0.22
  ——入口头注与 meta.proceduralProfile 逐位（h 0.81 / w 1.7）。
- 材质：wood 7×`facility:wood-slats`（#8a5a33）+ metal 10×`facility:metal-brush-worn`
  （#35393d）= 2 distinct cacheKey（「木与金属各共享一个 program」）。
- renderer.info（9 机位逐帧恒定）：**calls 38 / triangles 422 / geometries 16 / textures 5 / programs 8**。
- console：**0 console.error / 0 exception / 0 shader issue / glError 0**；4 条 GL Driver
  「GPU stall due to ReadPixels」= CDP 截图回读性能提示（软件 GL 工件，非资产问题——
  驱动脚本判定行的 error 计数 4 为本轮正则把 log.warning 误归 error 类，实测零错误级条目）。

## VLM 亲判（本会话通道可用——前序会话断连缺口的补口）

| 帧 | 判读 | 要点 |
|---|---|---|
| 01-near-34（身份近景） | **PASS** | 一眼读作公园长椅；结构逐项清点 = **4 坐板条 + 3 靠背条（后仰可感）+ 两侧腿架（前直后仰）+ 扶手含立柱 + 座下纵梁，无缺失无多余**；比例真实（成人座椅尺度，网格对照协调）；木/金属材质区分一眼可辨；无悬浮/穿插/错位/破面/闪烁，阴影方向连续 |
| 02-seat-macro（木纹） | **PASS**（附微调建议） | 读作木质非塑料/噪声（方向性条纹 + 域扭曲约束）；沿板长纤维条主导、**年轮横带「局部隐约」**；板间色差存在（顶偏红褐/中偏黄褐/底略深）但相位差弱；近景强度偏保守（建议纤维对比 +15–25%——微调候选非缺陷） |
| 04-metal-macro（金属） | **PASS**（附微调建议） | 读作金属非塑料/木色（IBL 反射梯度亮→暗连续过渡）；**无死黑**；拉丝条纹沿杆长可辨（对比偏低）+ 棱缘磨损亮带可辨（偏含蓄）；「常规景别完全绰绰有余」 |
| 08-context-12m（语境） | **PASS** | 12m 仍一眼读作公园长椅；**5m 网格对照 ≈1.6–1.8m vs 构造 1.7m**；四腿落地无悬浮、配色无冲突 |

判读纪律沿 precedents/bamboo.md：VLM 仅导航——年轮带/板间色差/拉丝/磨损四特征的存在性由
像素与构造账主裁（前序会话 audit-pixels2：环带自相关 4.0bin=fract(v×9)、slat ΔE 9.1、
u/v 梯度 20.1/6.6、缘带 lum +24；本轮 VLM 亲判四特征全部可辨，两轨同向）。

## 本轮像素佐证（recheck-pixels.json）

- 06-front-elev：**3 条靠背条行带实测**（y259-296/299-335/339-375，各 ~37px ≈ 0.105m @352px/m）
  + 第 4 带坐板前立面（正前方 4 坐板 Z 叠列互遮挡 = 几何读向，4 条计数由 01-near-34 VLM 目检承证）。
- 03-back-macro：行亮度剖面**三峰区 ~104px 间距 ≈ 0.115m 板心距**（3 条周期性）；0.01m 缝 + AA 无骤谷（近贴合设计）。
- 02-seat-macro：62° 斜俯下 0.02m 板缝被视差闭合（几何必然非缺陷）；板间色差 VLM 可辨 + ΔE 9.1 承证。

## 帧清单（9 帧自跑重拍，1280×800）

01-near-34 / 02-seat-macro / 03-back-macro / 04-metal-macro / 05-side-elev / 06-front-elev /
07-mid-grid / 08-context-12m / 09-backlit-34（机位表 = ../verify-page.mjs VIEWS 单源）。

## 进程清理

vite :5184 与 Chrome CDP :9348（临时 profile `$TEMP/pb-recheck-9348`）取证毕已停，
端口复核 clean（见会话记录；在役 5173/5175/5180 等为并行会话所有未触碰）。
