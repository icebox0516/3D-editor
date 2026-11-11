# T030.3 Step 3b —— multiplexMaterials GLSL 真实编译验证

> 派遣：park-shader-agent（T030.3 Step 3b 材质）｜ 2026-11-11 ｜ 工具 = 030.2 `_step3b/` 先例派生（verify.html + verify-page.mjs + cdp-verify.mjs——最小挂载，几何侧并行交付不阻塞：材质置于双组测试几何〔组 0 秆管域 v∈[0,0.97] + 组 1 卡域 v∈[2,2.97]，aBend/aLeafRand 按 3a 烘焙语义填充，normal attribute 恒在位——030.2 工具教训沿承〕）。

## 结论

**PASS**：8 组合（level high/mid/low/canopy × preset default/alphonse）× 三材质件（culm / canopy / canopyDepth——customDepthMaterial 挂 mesh 走 shadow depth pass）× 30 帧 uTime 推进（风动顶点路径）+ 逆光方位（NUM_DIR_LIGHTS 透射分支编译）——**页内 issues 0 / glError 0（NO_ERROR）/ webgl2 true / tris 44 > 0（渲染有输出）**；console 全量仅 2 条 vite debug 连接日志（030.2 同型），**零错误零警告**。

## 关键对账

| 面 | 值 |
|---|---|
| cacheKeys 12 键互异 | culm 6（`multiplex:culm`[:level][:preset]+dither——high-default 空 / :mid / :low / :alphonse / :mid:alphonse / :low:alphonse）+ leaf 3（`:mid`/`:low`）+ depth 3（裸无 dither）；canopy level = 最近配方 low（`multiplex:culm:low…`——非构建档不建独立配方） |
| 跨卡共享程序 | canopy/depth 键不含 preset（leaf:low+dither / leaf-depth:low 两卡同键）——双卡共享程序的结构性保证（D44 #3） |
| 每组合恒 tris 44 | 测试几何 22 tri × 2 pass（主 + shadow depth）——渲染管线双 pass 均走通 |
| 环境基线 | clear 前环境无残留对象；每组合 dispose 后重建（D17 所有权随调用移交路径实测） |

## 环境

| 项 | 值 |
|---|---|
| Vite dev | :5173（strictPort） |
| 浏览器 | Chrome for Testing **151.0.7922.34** headless=new（`--enable-unsafe-swiftshader`——Chrome 137+ headless 软件 WebGL 必需，030.2 首跑教训沿承；路径 `C:/Users/admin/.agent-browser/chrome-for-testing/chrome.exe`） |
| CDP | :9336（临时 profile `%TMP%/chrome-0303-profile`——验证后已删） |

## 复现

```bash
# 1) vite dev
npx vite --port 5173 --strictPort
# 2) headless Chrome（临时 profile）
"C:/Users/admin/.agent-browser/chrome-for-testing/chrome.exe" --headless=new \
  --remote-debugging-port=9336 --no-first-run --no-default-browser-check \
  --enable-unsafe-swiftshader --user-data-dir="<tmp-profile>" about:blank
# 3) 驱动 + 落盘 console-readout.txt
node docs/acceptance/t030/030.3/_step3b/cdp-verify.mjs
```

## 实现侧修正记档（本会话内闭环——非阻塞）

**存在门 sin 相位流两轮结构性门互斥教训**（测试 JS 镜像 40 it 中「在场 ∈ [5,9]」断言驱动发现）：9 叶谱 k≥2 四门存在门初版 `sin(jit×13.1 + i×2.1)` 等距相位——相邻门相位差 2.1 > 正弦下尾区间宽 1.59 ⇒ 相邻两门结构性不同缺（min 在场被抬到 7）；第二轮变频 `13.1+j×1.7` + 相位 `j×2.6` —— j0/j1 相位差恒 ∈ (2.6, 4.3) 仍出下尾共同窗（min 仍 7）。终版改**独立门 hash** `fract(sin(mulJit*91.7 + mulGateJ*17.3)*43758.5453)` + `step(0.25, r)`（~75% 各独立、偏移 17.3 避 2π 整倍）——均匀网格 50000 扫描 min=5 命中 ✓（四门全缺 ≈0.39% 事件可达）。GLSL / JS 镜像 / 测试断言三侧同式收口。
