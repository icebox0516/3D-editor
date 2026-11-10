# T030.2 Step 3b 材质 GLSL 真实编译验证取证（nigraMaterials）

> 任务：tasks/030.2-nigra.md Step 3b（park-shader-agent）｜日期：2026-11-10｜
> 工具：030.1 `_step3b-tools/` 先例派生（verify.html + verify-page.mjs + cdp-verify.mjs）。

## 环境

| 项 | 值 |
|---|---|
| Vite dev | http://localhost:5173（bare 'three' 经 Vite 解析） |
| 浏览器 | Chrome for Testing **151.0.7922.34** headless=new（`--enable-unsafe-swiftshader`——Chrome 137+ headless 软件 WebGL 必需；首跑带 `--disable-gpu` 无 GL 已复跑修正） |
| CDP | :9334（裸 WebSocket，t006 先例） |
| 渲染 | WebGL2 ✓ / MSAA 开（alphaToCoverage 路径）/ shadowMap PCF 开（customDepthMaterial depth pass） |
| 临时 profile | `C:\Users\admin\AppData\Local\Temp\nigra-cdp-profile`（验证完已清） |

## 验证面

- **8 组合全过**：level { high, mid, low, canopy } × preset { default, mature } × 三材质件
  （culm / canopy / canopyDepth——customDepthMaterial 挂 mesh 走 shadow depth pass）。
- 每组合 30 帧 uTime 推进（风动顶点路径）+ 逆光方位（NUM_DIR_LIGHTS 透射分支 + ramp 双向路径编译）。
- 测试几何 = 双组 BufferGeometry（组 0 秆管域 v∈[0,0.97] + 组 1 卡域 v∈[2,2.97]，aBend/aLeafRand 按 3a 烘焙语义——管组 (弧长)² + ageT 常值 / 卡组挂点弧长 + per-card posHash；aSeed 缺省 0 安全路径；**normal attribute 恒在位**——3a 真实几何契约模拟，见裁定 3）。

## 判定表

| # | 检查项 | 结果 | 证据 |
|---|---|---|---|
| 1 | `window.__nigraVerify.ok` | **true** | console-readout.txt `=== window.__nigraVerify ===` |
| 2 | 页内 shader issues | **0 条** | 同上 `issues: []` |
| 3 | GL 错误 | **glError 0（NO_ERROR）** | 同上 |
| 4 | console 错误/异常 | **0 条** | 判定行（全量仅 2 条 `[console.debug]` vite 连接日志——非错误非警告） |
| 5 | console 警告 | **0 条** | 判定行 |
| 6 | WebGL2 | **true** | 同上 |
| 7 | 8 组合渲染账目 | 全过（每组合 lastFrame `calls=4 tris=44`——主 canvas 渲染有效 + uTime 30 帧推进） | combos 全表 |
| 8 | customProgramCacheKey 结构 | **12 键** = culm 6（level × preset，mature 只进 culm）+ leaf 3 + depth 3（leaf/depth 不随卡 = 双卡共享程序结构性保证；canopy → low 最近配方） | combos cacheKeys 全表 |
| 9 | 金丝雀 | **PASS**——独立验证页 canvas 720×480（非编辑器视口，无小地图错绑面）；渲染目标正确性由 lastInfo.triangles 44 > 0 + 8 组合逐组合非零帧账承证 | lastInfo + combos |

## 过程裁定记档（3 项——两工具修正一材质守卫）

1. **030.1 工具死代码修复（onShaderError）**：moso verify-page.mjs 的错误回调用
   `renderer.debug.getShaderInfoLog(program)`（不存在的 API——moso 零编译错误从未执行）；
   本轮派生改为 `gl.getShaderInfoLog(glVertexShader/glFragmentShader)` + `gl.getProgramInfoLog`
   参数直读——首轮即真实捕获编译错误（见 2），回调从死代码转为有效证据面。
2. **首轮 4 issue 实录（已闭合）**：culm High/Mid × 双卡 `'vNormal' : undeclared identifier`。
   根因 = **verify 测试几何缺 normal attribute** → three `WebGLPrograms.getParameters`
   （node_modules/three/src/renderers/webgl/WebGLPrograms.js:319）对 Standard 材质判
   `flatShading = true` → prefix `#define FLAT_SHADED` → `normal_pars_fragment` 的
   `#ifndef FLAT_SHADED` 剔除 vNormal 声明 → ramp 段消费爆红。030.1 moso 工具同缺
   normal 但其 GLSL 零 vNormal 消费故侥幸通过——**非 nigra 材质缺陷**（产品路径 3a
   秆管/卡几何 normal 恒在位——MeshStandardMaterial 光照依赖）。
3. **双修复**：①verify 几何补 normal attribute（真实契约模拟——(0,0,1) 面法线，attribute
   在位承重值不承重）；②nigraMaterials ramp 段加 `#ifndef FLAT_SHADED` 优雅退化守卫
   （几何异常缺 normal 时 ramp 整段静默跳过不炸编译——测试补守卫断言）。复跑 ok:true。

## 复现

```bash
# 1) vite dev :5173（仓库根）
npx vite --port 5173 --strictPort
# 2) headless Chrome（临时 profile）
"C:/Users/admin/.agent-browser/chrome-for-testing/chrome.exe" --headless=new \
  --remote-debugging-port=9334 --no-first-run --no-default-browser-check \
  --enable-unsafe-swiftshader --user-data-dir="<tmp-profile>" about:blank
# 3) 驱动 + 落盘 console-readout.txt
node docs/acceptance/t030/030.2/_step3b/cdp-verify.mjs
```

## 文件清单

- `verify.html` / `verify-page.mjs` / `cdp-verify.mjs`（tools——030.1 派生 + 修正 2 项）
- `console-readout.txt`（验证全量输出 + 判定行）
