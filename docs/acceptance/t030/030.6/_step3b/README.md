# T030.6 Step 3b GLSL 真实编译验证取证（菲白竹材质）

> 2026-11-13 ｜ 工具 = 030.5 `_step3b/` 先例工具派生（verify.html + verify-page.mjs + cdp-verify.mjs——030.2 工具链第三代复制）

## 环境

| 项 | 值 |
|---|---|
| Vite dev | `:5176`（**端口避让实测**——030.2/3 5173 / 030.4 5174 / 030.5 5175；netstat 预检 5173–5179/9334–9339 全空闲） |
| 浏览器 | Chrome for Testing **151.0.7922.34** headless=new（`--enable-unsafe-swiftshader`——Chrome 137+ headless 软件 WebGL 必需；路径 `C:/Users/admin/.agent-browser/chrome-for-testing/chrome.exe`——跨会话基线同版 151） |
| CDP | `:9339`（端口避让 9334–9338；临时 profile `%TEMP%/chrome-0306-profile`——验证后已删） |

## 面

- **8 组合** = 4 level（high / mid / low / canopy）× **2 preset（default ∥ striped——双卡成员位 3）**，每组合 **30 帧** uTime 推进（风动顶点路径：满秆门控 + 矮化域悬臂弱化/细颤增强 + 条纹龄相门）；
- 三材质件全编译：culm / canopy（MeshStandardMaterial）+ **canopyDepth 挂 mesh.customDepthMaterial 走 shadow depth pass**（RGBADepthPacking + SDF 域路由；caster castShadow + PCFShadowMap 512）；
- **逆光方位**（sun 背向相机——`NUM_DIR_LIGHTS` 透射分支编译：叶域 0.30 草质带 + 秆域 0.06）；
- 测试网格 = 双组 BufferGeometry（组 0 秆管域 v∈[0,0.97] + 组 1 卡域 v∈[2,2.97]；aBend/aLeafRand 按 3a 烘焙语义〔管组弧长² + ageT 常值 / 卡组挂点弧长 + per-card posHash〕；aSeed 不设 = 缺省 0 安全路径；normal attribute 恒在位——030.2 工具教训沿承）；**0.4m 树高锚域几何**（族内最小第六数据点体量——满秆门控与条纹龄相「上强下弱」门全段走到）；
- 8 组合 cacheKeys 逐组采集（15 键互异面的运行时实证：culm 6 + leaf 6 + depth 3——depth 跨卡恒等零 preset 维）。

## 结果（console-readout.txt 全量）

| 判据 | 值 |
|---|---|
| `ok` | **true** |
| 页内 issues（onShaderError 收集） | **0** |
| `glError` | **0** |
| webgl2 | true（fwidth/alphaToCoverage 路径） |
| console 错误/异常 | **0 条** |
| console 警告 | **0 条**（全量仅 2 条 `[console.debug] [vite] connecting/connected`——连接日志，030.2–030.5 同口径） |
| lastInfo | calls=4 tris=44 programs=4（每组合末帧） |
| elapsedMs | 1290 |

## 进程清理（用完即清留痕）

| 项 | 结果 |
|---|---|
| Chrome headless | taskkill //F（PID 24288/26140）✓ |
| Vite dev :5176 | taskkill //F //PID 10012 ✓ |
| 临时 profile | `$TEMP/chrome-0306-profile` rm -rf 后 ls 检测不存在 ✓ |
| 端口复核 | netstat 5173–5176 / 9334–9339 全无 LISTENING（grep exit=1）✓ |
