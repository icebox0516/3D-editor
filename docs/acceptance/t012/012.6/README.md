# T012.6 龙柏（kaizuka）取证目录 —— 轻轨试点首例 · Step 3c/4 视觉与量化证据

> 生成：2026-10-01（Step 3c 中断续做 + Step 4 收口会话）｜ 复现工具：族级 Visual Probe（`docs/procedural-assets/probes/conifer/`，`--extra asset_tree_kaizuka`——零探针重建）｜ 环境口径：Vite dev :5193 + Chrome headless CDP :9333（vsync-off），主视口 clip 1292×932（金丝雀 58.1% 全帧一致）。

## 文件清单

| 文件 | 内容 |
|---|---|
| `baseline-diff-step1.md` | Step 1 Baseline Diff 对账报告（2026-09-30——8 维判定：命中 6 / 超带 1 / 新维度 1） |
| `{cedrus,metasequoia,juniperus,bungeana,kaizuka}-baseline.png` | 五成员 M25 基线帧（25m/az35°/el8° · day · freezeTime · Stage 面）——kaizuka 行 = 本任务三必做基线帧 |
| `empty.png` | 同机位空场帧（crownband 差分对基准） |
| `mixed/mixed-planting-46m.png` / `mixed-planting-90m.png` | 混植双距帧（5 成员 + 夏栎 + 朴 round-robin×4 = 28 棵，间距 12m）——90m 帧 = Low 超带项剪影证据（012.5 #11 口径） |

## 三必做记录

**① 身份判定（含与圆柏横向对照）——PASS**。三判据轴在 M25 基线帧全部可辨（机器读数 + 视觉模型双确认）：

| 轴 | kaizuka | juniperus（最近缘对照组） |
|---|---|---|
| 冠形 | 狭长圆柱、上下近等宽顶部收窄（bbox 78×313px——五成员最窄） | 窄圆柱略宽、顶部收窄（bbox 121×331px） |
| 色相 | 鲜绿/翠绿（自然绿受光面亮）——族内第 5 色相数据点 | 暗绿带蓝灰霜调（0x4a5d47 读向） |
| 密实度 | 密实连续柱冠（crownProjection 52.4% 五成员最高） | 团块状疏透观感（37.6%） |

机器读数（conifer-crownband 双口径，2026-10-01）：固定窗 cedrus 0〔绿判据局限——蓝绿/灰绿不命中，谱系局限记档〕/ metasequoia 2.4 / juniperus 31.9 / bungeana 4.2〔25m 大冠溢窗体量稀释〕/ **kaizuka 42.6** ∈ 族带 [22.8, 45.2]；树冠投影带（#19 升级口径）cedrus 0.3 / metasequoia 19.9 / juniperus 37.6 / bungeana 28.3 / **kaizuka 52.4**。kaizuka 整页 1920×1080 历史口径交叉帧：固定窗 42.6 / 投影带 52.2（与 clip 口径 ±0.2pp 一致）。Step 2 预记「6–9m 小树体量稀释 caveat」未触发（33.0 起步 → 42.6 终值）。

**② baseline.png M25 机位——在档**：`kaizuka-baseline.png`（Stage 面 `__kaizuka.view()` 缺省 M25，与四先例同源口径）。

**③ 契约缺口记档（归 D33.7 增补后族级复核）**：a) Stage 低目标机位能力缺口第五例同位记档（单色皮无需近干机位补拍——kaizukaStage 模块头「取证机位能力缺口评估」节）；b) twistedBranchIdentity 新维度（Step 1 Diff 记档——是否立族级带归 D33.7 裁定）；c) 绿判据谱系局限对蓝绿/灰绿成员不命中（cedrus crownProjection 0.3 = 判据局限非密度缺陷——正式对账口径由对账任务书声明）。

## Step 3c 验证记录（2026-10-01）

- **GLSL 真实编译 console 验证——零错误零警告（含转台）**：mount（全材质编译）/ turntable 0.6rad/s × 3s / mountSlots 8 槽 + viewSlots/viewSlot / mountLevels 三档 + viewLevel / mountWindDemo 4 实例（aSeed 实例路径 + 真实风动 uniform）/ dispose 全路径，console.error/warn 捕获 = **空**。账目与 Stage 头注记逐位一致（皮组 18186 = 皮 16918 + 浆果 317×4 / 叶卡 14906 / 7453 卡）。
- **预算与表示对账（conifer-budget --extra）**：五成员 `baselineMatch: true` 全对（kaizuka slot-0 33092/7920/2344 与基线逐位一致）；canopy 表示链 d250/d450 正常落 canopy 桶 + shadowCaster 1；console 零噪声。
- **混植 90m 剪影（conifer-mixed --extra）**：28 棵 round-robin 混植，90m 帧（Mid 档域——highToMid≈64m/midToCanopy≈172m）kaizuka 狭柱剪影清晰可辨（vs 圆柏略宽柱/雪松分层塔形/白皮松开张伞形），无冠透明/塌缩——**Step 1 Low 超带项闭环**（2344 低于旧参考带 2418 = 3.1%；Step 4 升档后族参考带重锁 [2344, 2734]，note-kaizuka-low-band-relock）。

## 复现

```bash
npx vite --port 5193 &
"$CHROME" --headless --remote-debugging-port=9333 --window-size=1920,1080 --disable-gpu-vsync --disable-frame-rate-limit about:blank &
node docs/procedural-assets/probes/conifer/tools/cdp.mjs docs/procedural-assets/probes/conifer/tools/conifer-baseline-shot.mjs --extra asset_tree_kaizuka --out docs/acceptance/t012/012.6
node docs/procedural-assets/probes/conifer/tools/conifer-crownband.mjs docs/acceptance/t012/012.6/empty.png docs/acceptance/t012/012.6/kaizuka-baseline.png
node docs/procedural-assets/probes/conifer/tools/cdp.mjs docs/procedural-assets/probes/conifer/tools/conifer-budget.mjs --extra asset_tree_kaizuka
node docs/procedural-assets/probes/conifer/tools/cdp.mjs docs/procedural-assets/probes/conifer/tools/conifer-mixed.mjs --extra asset_tree_kaizuka --out docs/acceptance/t012/012.6/mixed
# 进程用完即清（vite / chrome）
```
