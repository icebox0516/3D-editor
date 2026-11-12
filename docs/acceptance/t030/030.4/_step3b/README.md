# T030.4 Step 3b —— propinquaMaterials GLSL 真实编译验证

> 派遣：park-shader-agent（T030.4 Step 3b 材质）｜ 2026-11-12 ｜ 工具 = 030.3 `_step3b/` 先例派生（verify.html + verify-page.mjs + cdp-verify.mjs——最小挂载，几何侧并行交付不阻塞：材质置于双组测试几何〔组 0 秆管域 v∈[0,0.97] + 组 1 卡域 v∈[2,2.97]，aBend/aLeafRand 按 3a 烘焙语义填充，normal attribute 恒在位——030.2 工具教训沿承〕）。

## 结论

**PASS**：8 组合（level high/mid/low/canopy × preset default/powder）× 三材质件（culm / canopy / canopyDepth——customDepthMaterial 挂 mesh 走 shadow depth pass）× 30 帧 uTime 推进（风动顶点路径）+ 逆光方位（NUM_DIR_LIGHTS 透射分支编译）——**页内 issues 0 / glError 0（NO_ERROR）/ webgl2 true / tris 44 > 0（渲染有输出）**；console 全量仅 2 条 vite debug 连接日志（030.2/030.3 同型），**零错误零警告**。

## 关键对账

| 面 | 值 |
|---|---|
| cacheKeys 12 键互异 | culm 6（`propinqua:culm`[:level][:preset]+dither——high-default 空 / :mid / :low / :powder / :mid:powder / :low:powder）+ leaf 3（`:mid`/`:low`）+ depth 3（裸无 dither）；canopy level = 最近配方 low（`propinqua:culm:low…`——非构建档不建独立配方） |
| 跨卡共享程序 | canopy/depth 键不含 preset（leaf:low+dither / leaf-depth:low 两卡同键）——双卡共享程序的结构性保证（D44 #3） |
| 每组合恒 tris 44 | 测试几何 22 tri × 2 pass（主 + shadow depth）——渲染管线双 pass 均走通 |
| 环境基线 | clear 前环境无残留对象；每组合 dispose 后重建（D17 所有权随调用移交路径实测）；ageT 样本 0.42（弱谱中段；powder 重映射后 0.168 幼端走到） |
| 7.0m 树高锚域 | 测试几何 y = v × 7.0（slot-0 heightDomain [6.0, 2.0] 域中值直读——PROPINQUA_TREE_HEIGHT 同源） |

## 环境

| 项 | 值 |
|---|---|
| Vite dev | :5174（strictPort——**端口避让并行 3a 会话**：030.2/030.3 先例 5173，本会话 3a 并行派遣中取 5174） |
| 浏览器 | Chrome for Testing **151.0.7922.34** headless=new（`--enable-unsafe-swiftshader`——Chrome 137+ headless 软件 WebGL 必需，030.2 首跑教训沿承；路径 `C:/Users/admin/.agent-browser/chrome-for-testing/chrome.exe`——与 030.3 同版 151 跨会话基线同版口径） |
| CDP | :9337（**端口避让**——030.3 用 9336；临时 profile `%TEMP%/chrome-0304-profile`——验证后已删） |

## 复现

```bash
# 1) vite dev
npx vite --port 5174 --strictPort
# 2) headless Chrome（临时 profile）
"C:/Users/admin/.agent-browser/chrome-for-testing/chrome.exe" --headless=new \
  --remote-debugging-port=9337 --no-first-run --no-default-browser-check \
  --enable-unsafe-swiftshader --user-data-dir="<tmp-profile>" about:blank
# 3) 驱动 + 落盘 console-readout.txt
node docs/acceptance/t030/030.4/_step3b/cdp-verify.mjs
```

## 验证后进程全清（三项核验留痕）

| 项 | 核验 |
|---|---|
| vite :5174 | curl exit=7（connection refused）+ netstat 无 LISTEN（仅 TIME_WAIT 残留瞬态）✓ closed |
| Chrome CDP :9337 | curl exit=7 + netstat 无 LISTEN ✓ closed |
| 临时 profile | `%TEMP%/chrome-0304-profile` rm -rf 后 `-d` 检测不存在 ✓ removed |

## 本资产语义新增面（vs 030.3 差异记档）

- **powder 幼相特化卡**（moso powder 同型第二例——ageT 重映射 mix(0.0, 0.40) 幼龄主导，方向与 nigra mature 相反）——8 组合含 powder × 4 level 全编译；
- **幼相双特征双门控**（白粉带状近节窗 + 基部暗紫 ageT 低段 × 节位低段——族内唯一键 culmBasePurple）跨档在位（Low 亦编译节相位——vs nigra Low 去节相位的族内差异，缺口候选⑦记档归族门）；
- **节相位跨档恒注入**经真实编译验证（low/powder 组合 node phase 函数在编译链内）。
