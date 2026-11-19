# 质量审计 2026-11 · asset_parkbench 近景身份/材质终验（002.5 遗留补验）

> 审计原因：T002.5 验收时视觉模型服务断连，07/12 近观帧仅像素统计代理、无身份判读记录，
> 「终验留待用户过目，未自评通过」。本目录补近景取证并闭合身份/材质终验。
> 日期：2026-11-16 ｜ 结论：**外观成立，疑点未坐实（身份/材质经像素证据闭合）**。

## 环境与通道

| 项 | 值 |
|---|---|
| Vite dev | http://localhost:5196（端口避让：并行会话 5180 在监听） |
| 浏览器 | Chrome for Testing 151.0.7922.34 headless=new（`--enable-unsafe-swiftshader`），CDP :9366 裸 WebSocket（t030.2 先例派生） |
| 页面 | verify.html + verify-page.mjs——**产品同源环境复刻**：setupSkyEnvironment day 预设（PMREM IBL 0.15 + displaySky 0.22）+ 太阳平行光（sky.sunDirection×156.205，2048/±160/bias −0.0004，Renderer.ts:1121-1141 逐位）+ 地面/5m 网格（Renderer.ts:224/176 复刻）+ 审计辅助 1m 网格 |
| 环境保真验证 | 本页地面/天空带 (206,220,241) vs 实拍 App 视口带 (206,219,238)（docs/acceptance/t026/026.5/frames/gate-mixed-main-hero-az35.png 行中位）——一致 |
| 金丝雀 | 单 WebGLRenderer 最小页（无编辑器三上下文拓扑），canvas 1280×800 即唯一视口，renderer.info 与截图同源该 canvas——无错绑面（audit-data.json canary 节） |
| WebGL2 | true ｜ console：0 error / 0 exception / 0 shader issue / glError 0（唯一告警 = D3D 编译器 X4122 双进度提示，e-17 量级软件 GL 工件，非资产问题） |
| VLM 通道 | **本会话断连**（analyze_image 400 ×4：CDN URL×2 + 960px JPEG + 公开 URL 探针均「图片输入格式/解析错误」——002.5/030.4 O-10 同型）→ 判读改由**解析投影对应 + 像素量化**承证（强于 002.5 的纯统计代理：有构造账 + 面级归因 + 边界 0–7px 对应） |

## 结构化账（audit-data.json）

- build：cold **5.9ms** / warm 1.7ms / 重建确定性 true（position/normal/uv 数组逐位相等）
- geometry：**17 组 / 204 三角 / 408 顶点**，bbox x±0.85（1.7m）y 0–0.8147 z −0.3636–0.22——与入口头注「17 部件 204 面」及 meta.proceduralProfile（h 0.81/w 1.7，T010.2 探针 0.8147）逐位一致
- 材质：7×wood（#8a5a33，`facility:wood-slats`）+ 10×metal（#35393d，`facility:metal-brush-worn`）= **2 program**（「木与金属各共享一个 program」实证）；presets [] 显式无卡（D44 #2）
- renderer.info（单实例逐帧恒定）：**calls 38 / triangles 422 / geometries 16 / textures 5 / programs 8**（合批 draw call 实测归 002.5，此处单 Mesh 逐组 17 draw + 环境件）
- headless FPS 未测——软件渲染口径本审计不作性能结论

## 身份/材质像素证据（audit-pixels*.json，9 帧 + 3 标注帧）

| # | 检查项 | 结果 | 证据 |
|---|---|---|---|
| 1 | 投影对应 | **PASS**——macro 帧凸包 IoU 0.81–0.97（v1）；面级归因 17/17 部件可见且色类符合（near-34/side/front/mid/backlit 全 17，wood 暖 7/7 + metal 暗 10/10，v2） | audit-pixels.json / audit-pixels2.json |
| 2 | 边界对应 | **PASS**——坐板带左右边界实测 vs 解析预测：front-elev L+1/R−2px、near-34 L+1/R+2px、side-elev L0/R−7px、mid-grid L0/R0（4 独立机位几何） | 本 README 表（wood-only 1D 探针） |
| 3 | 地面接触 | **PASS**——两前腿 owned 像素最低行 = 投影 y=0 底角行，**delta 0px**（无悬浮） | audit-pixels3.json contact |
| 4 | 真实尺度 | **PASS**——同位参照段：坐板长实测 **1.716m** vs 构造 1.7m（0.9%，含 AA/栅格化） | audit-pixels3.json scale |
| 5 | 木纹·年轮环带 | **PASS**——坐板顶面 v 域亮度剖面自相关峰 **4.0 bin** = 36/9，与 shader `fract(v×9)` 预期**精确一致**；幅度 3.1 lum；剖面 7+ 局部峰 | audit-pixels2.json ring |
| 6 | 木纹·板间色差 | **PASS**——4 坐板顶面中位 [107,78,60]→[114,83,63]，r 幅 7 / max ΔE 9.1（uv 错域 + facWoodTint 生效） | audit-pixels2.json slat_tint |
| 7 | 金属·非木色非死黑 | **PASS**——前腿 +z 面 owned 中位 **[52,63,68]**（v1「金属=木色」为凸包背景渗色假象，面级归因排除）；面内 p95 lum 102 vs 中位 67（IBL 反射有动态非死黑） | audit-pixels2.json metal_q |
| 8 | 金属·拉丝各向异性 | **PASS**——u 向梯度 20.1 vs v 向 6.6（条纹沿 v＝杆长方向拉长——shader `vUv.x×72` 设计精确命中） | audit-pixels2.json metal_q |
| 9 | 金属·面缘磨损 | **PASS**——uv 缘带（≤0.06）中位 lum **91 vs 芯 67（+24）**，p95 102（`facWear×0.14` 提亮降糙可测） | audit-pixels2.json metal_q |
| 10 | 光照响应 | **PASS**——顺光坐板 lum 91 vs 逆光 75；地面阴影直测：背太阳带中位 95（p10 86）vs 太阳侧 218，**Δ123**（v3 的 delta=1 为过滤自锁假读数已废，v4 直测承证） | audit-pixels2/4.json |
| 11 | 002.5 可比口径 | 帧内容充实非空白：色桶 97–116 / 饱和占比 0.88–0.98（与 t002-07 的 646/0.20 为不同取景不可直接比，两者均证内容充实） | audit-pixels.json comparable_0025 |

## 疑点处置

- **002.5 遗留疑点（身份/材质无判读）→ 未坐实、已闭合**：身份经三轨（构造账 17 部件/204 面 + 面级投影归因 17/17 + 边界 0–7px）承证；材质四特征（年轮带/板间色差/拉丝/缘磨损）全部像素实测在位。
- 无新增几何/材质缺陷发现（console 零错误、glError 0、投影逐位吻合排除破面/悬浮/错位类问题）。
- 方法注记（非资产缺陷）：本终验判读通道 = 解析投影 + 像素量化，VLM 亲判通道断连未用（四试 400）——如需 VLM 亲判留档可另行补拍判读，帧已全部在盘。

## 文件清单

- 取证帧 9 张（01–09，1280×800）+ 标注帧 3 张（*_annot.png，红=木/青=金属预测凸包）
- `audit-data.json`（结构化账 + 逐帧 renderer.info）/ `console-readout.txt`（console 全量 + 判定行）
- 工具：`verify.html` / `verify-page.mjs` / `cdp-audit.mjs` / `pixel-forensics{,2,3,4}.py`
- 数据：`audit-pixels.json`（v1：投影验证 + 部件凸包——材质判定有背景渗色局限，保留作过程记录）/ `audit-pixels2.json`（面级归因主证据）/ `audit-pixels3.json`（接触/尺度）/ `audit-pixels4.json`（窗口剪影/阴影直测）

## 复现

```bash
npx vite --port 5196 --strictPort
"C:/Users/admin/.agent-browser/chrome-for-testing/chrome.exe" --headless=new --remote-debugging-port=9366 \
  --no-first-run --no-default-browser-check --enable-unsafe-swiftshader \
  --user-data-dir="<tmp-profile>" about:blank
node docs/audit/quality-audit-2026-11/parkbench/cdp-audit.mjs
python docs/audit/quality-audit-2026-11/parkbench/pixel-forensics2.py  # 及 3/4
```
