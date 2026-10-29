# Herb 族级 Visual Probe（地被/草本族常驻探针集）

> 建立：T015.10 族级验收门（2026-10-29，D46 四件套补齐——Baseline ✅ `docs/procedural-assets/baselines/herb-engineering-baseline.json` + Harness ✅ `tests/support/procedural-tree/herbFamilyHarness.ts` + **本 Probe** + 旧探针冻结清单〔见下〕）。
> 定位（conifer 模式同构，T031 先例）：族级横照/预算/perf/档间体量的**常驻可复跑工具集**——族门（015.10）与增补轮新成员（D33.7 排期）消费，勿在单成员任务内重建。
> 族门取证原件与裁定表 = `docs/acceptance/t015/015.10/`（历史证据冻结，勿改）；本目录工具的后续产物落 `out/`（gitignore 视需要）。

## 环境口径（conifer/014.13/015.10 同构）

- Vite dev（默认 5173）+ Chrome `--headless --remote-debugging-port=9333 --window-size=1920,1080 --disable-gpu-vsync --disable-frame-rate-limit`
- 运行（仓库根）：`node docs/procedural-assets/probes/herb/tools/cdp.mjs docs/procedural-assets/probes/herb/tools/<script>.mjs`（**必须仓库相对路径**——Windows 绝对路径报 ESM loader 错）
- 金丝雀：首跑记录 window 1920×1080 + 主画布 client ≈1292×932 才可信；console 零错误零警告（双 dump 惯例）
- 判读纪律：VLM 输出仅导航、结论以本地像素/几何真值为准；拼图格内疑点单帧原尺寸复核（014.13 A8 / 015.10 两代判例）

## 工具清单（015.10 族门工具的常驻化——OUT 已改指本目录 out/）

| 工具 | 用途 | 增补轮消费 |
|---|---|---|
| `probe-budget-probe.mjs` | 预算全表：N 成员 × 双卡 × 三档运行时实数 vs lod-spec 草本带 + baseline 对账 + rng 恒等 + presets D44 + w/h 涌现账 | 新成员：members 数组加行 + baseline 行就位即可复跑 |
| `probe-contact-sheet.mjs` + `probe-contact-montage.mjs` + `probe-contact-pixels.mjs` | 基线帧拼图（各成员主距离档 day+freezeTime+az35/el8）+ montage + HSV 像素签名 | DISTANCES 表加行 |
| `probe-ortho-levels.mjs` + `probe-ortho-pixels.mjs` | **herb 族门新探针**：levels 正交机位（az90/el0 正交等效）档间体量比——几何/像素双源 vs baseline spanRatio（斜视「右株大数倍」读向根治，iris/hem 判例） | 新成员加行；档间连续判定唯一口径 |
| `probe-perf.mjs` | 泛化 perf：资产 × 档位（place 产品路径）+ 资源契约 + Shadow A/B | members 加行 |
| `cdp.mjs` / `pnglite.mjs` | CDP 运行器（T009 血统）/ 纯 Python 无依赖 PNG 缩图配套（node 侧） | 共用 |

混植/密度横照/分层场景类工具（族门一次性横照）未常驻——增补轮需要时从 `docs/acceptance/t015/015.10/tools/gate-*.mjs` 派生。

## 旧探针冻结清单（T031 conifer 同型纪律）

- `docs/acceptance/t015/015.1`–`015.9/`：九成员单资产取证（各成员 coverage/stats/帧集 + 工具）——**冻结为成员级历史证据**，增补轮勿改勿复用其内工具（从本 README 工具集或 015.10 gate 工具派生）。
- `docs/acceptance/t015/015.10/`：族门七件套证据 + 裁定表（件⑥⑦ 终态 README）——冻结。

## 族门要点速查（015.10 终态——详见族门 README）

- LOD 草本带：High ≤2000 / Mid 400-600 / Low 130-300；bandPolicy 按卡分（measured-only 例外行在 baseline）
- w/h：双带口径——家族带 [0.53,1.235] = default 身份卡参考带；成员级 recorded-band = 判定带（baseline whBand 唯一源）
- 判读协议：净色轴 = 双帧净差 + materialPixels 归一；档间体量 = 正交机位；拼图疑点 = 单帧复核；coverage 量化域 = 主视口画布域
