# T030.5 Step 3b —— ventricosaMaterials GLSL 真实编译验证

> 派遣：park-shader-agent（T030.5 Step 3b 材质）｜ 2026-11-12 ｜ 工具 = 030.4 `_step3b/` 先例派生（verify.html + verify-page.mjs + cdp-verify.mjs——最小挂载：材质置于双组测试几何〔组 0 秆管域 v∈[0,0.97] + 组 1 卡域 v∈[2,2.97]，aBend/aLeafRand 按 3a 烘焙语义填充，normal attribute 恒在位——030.2 工具教训沿承〕）。

## 结论

**PASS**：**4 组合（level high/mid/low/canopy × preset default——单卡成员 presets = ['default'] 唯一，位 3）** × 三材质件（culm / canopy / canopyDepth——customDepthMaterial 挂 mesh 走 shadow depth pass）× 30 帧 uTime 推进（风动顶点路径——含 vntStiff 畸形段刚度衰减 + 满秆门控）+ 逆光方位（NUM_DIR_LIGHTS 透射分支编译）——**页内 issues 0 / glError 0（NO_ERROR）/ webgl2 true / tris 44 > 0（渲染有输出）**；console 全量仅 2 条 vite debug 连接日志（030.2/030.3/030.4 同型），**零错误零警告**。

## 关键对账

| 面 | 值 |
|---|---|
| cacheKeys **9 键互异**（单卡零 preset 维） | culm 3（`ventricosa:culm`[:level]+dither——high 空 / :mid / :low）+ leaf 3（`:mid`/`:low`）+ depth 3（裸无 dither）；canopy level = 最近配方 low（`ventricosa:culm:low…`——非构建档不建独立配方，与 low 组合键一致运行时共享 program） |
| 单卡零分叉 | 全组合 preset 维仅 default——三件 GLSL 恒同（结构性零分支，位 3；vs 030.4 8 组合 powder 维） |
| 每组合恒 tris 44 | 测试几何 22 tri × 2 pass（主 + shadow depth）——渲染管线双 pass 均走通 |
| 环境基线 | clear 前环境无残留对象；每组合 dispose 后重建（D17 所有权随调用移交路径实测）；ageT 样本 0.47（弱-中谱中段） |
| **1.6m 树高锚域** | 测试几何 y = v × 1.6（slot-0 heightDomain [1.2, 0.8] 域中值直读——VENTRICOSA_TREE_HEIGHT 同源，**族内最小锚第五数据点**；v ∈ [0.02, 0.95] ⇒ 风动畸形段窗 [0,0.32] 满幅段 + 衰减段 + 上段正常段顶点路径均走到） |

## 环境

| 项 | 值 |
|---|---|
| Vite dev | :5175（strictPort——**端口避让**：030.2/030.3 5173 / 030.4 5174） |
| 浏览器 | Chrome for Testing **151.0.7922.34** headless=new（`--enable-unsafe-swiftshader`——Chrome 137+ headless 软件 WebGL 必需，030.2 首跑教训沿承；路径 `C:/Users/admin/.agent-browser/chrome-for-testing/chrome.exe`——030.3/030.4 跨会话基线同版 151） |
| CDP | :9338（**端口避让**——030.3 9336 / 030.4 9337；临时 profile `%TEMP%/chrome-0305-profile`——验证后已删） |

## 复现

```bash
# 1) vite dev
npx vite --port 5175 --strictPort
# 2) headless Chrome（临时 profile）
"C:/Users/admin/.agent-browser/chrome-for-testing/chrome.exe" --headless=new \
  --remote-debugging-port=9338 --no-first-run --no-default-browser-check \
  --enable-unsafe-swiftshader --user-data-dir="<tmp-profile>" about:blank
# 3) 驱动 + 落盘 console-readout.txt
node docs/acceptance/t030/030.5/_step3b/cdp-verify.mjs
```

## 验证后进程全清（三项核验留痕）

| 项 | 核验 |
|---|---|
| vite :5175 | taskkill 后 curl exit=000（connection refused）+ netstat 无 LISTEN ✓ closed |
| Chrome CDP :9338 | curl exit=000 + netstat 无 LISTEN ✓ closed |
| 临时 profile | `%TEMP%/chrome-0305-profile` rm -rf 后 `-d` 检测不存在 ✓ removed |

## 本资产语义新增面（vs 030.4 差异记档）

- **单卡成员（族内首例——位 3）**：presets = ['default'] 唯一——4 组合（vs 030.4 8 组合），三件零 preset 分支经真实编译验证；
- **畸形段节位门控色差（族内唯二键）**：畸形段窗 [0, 0.32]→0.58（与 3a BULGE_FULL/BULGE_END 派生常量逐位同值的本地字面量——双锁）主色 culmBulb + 白斑痕（High）+ **节环深褐 mix 颜色锚 culmNodeRing（族内首例节环深色键）** + 绢毛白环（High）跨档编译；
- **两态响应域差异摆幅节位门控**：vntStiff = 1 − 0.75×畸形段窗（畸形矮秆挠度可忽略 ↔ 上段悬臂——位 8）进风动顶点路径，30 帧推进全档走到；
- **1.6m 树高锚族内最小**（×0.625 同源字面量 + 满秆门控 smoothstep(0.0, 0.72) 丛生式适配 + 空间波 1.82/1.21 抱团密丛适配 + 沿秆滞后 1.09375 rad/m 归一秆高）；
- **5 叶谱 SDF 工程定档**（每小枝叶数 Unknown——在场 ∈ [3,5]）+ 单叶 aspect 4.5–18.0（族内叶长域上限档）三档（5 叶带弧 / 5 叶去弧 / 团）× 表面/深度同串编译。
