# T013.2 Step 3c 取证落档——紫叶李（cerasifera）DEV 出图面 + 像素量化交付

> 3c 交付面（Step 4 主代理判读的量化输入）。生产链：Step 3a 几何 ∥ 3b 材质已合并（中断恢复后主代理全量重验：cerasifera 四测 98 + 共享面四测 53 全绿），本档 = 3c threejs-runtime-agent 交付。
> Spec：`docs/research/cerasifera-reference.md` @1.0（消费摘要区紫叶色域 / 花叶比读数）。

## 环境

- Chromium Chrome/154.0.8037 headless（CDP 直驱 9333——复用 `../013.1/tools/cdp.mjs` 零改动）｜Vite dev localhost:5173｜1920×1080 DPR=1｜day 预设固定灯光（启动缺省）｜freezeTime 冻结风相位｜连续渲染。
- 量化工具：`tools/crownband-cerasifera.mjs`（本地 node 零依赖；013.1 crownband-white 族先例手法派生 + **紫红带判据扩展**——彩叶 identity 首例无现成紫覆盖工具，最小新建记档；两轮判据修正见「量化口径」）。
- 机位体量校验（012.3 教训承接）：6m 级树 @ M25 视心 4.0——树全高 ≈235px 屏占比，无远机位剔除；包围球完整入画（bbox 875–1099 × 454–636）。

## 判定表

| 项 | 证据 | 判定 |
|---|---|---|
| baseline.png（default 紫叶满冠 M25 基线帧） | 本目录 `baseline.png`（M25 = 25m/az35/el8 + day + freezeTime；D30 统一基线帧） | ✓ 已落档 |
| baseline-blossom.png（blossom 花叶同放相同参数） | `baseline-blossom.png` | ✓ 已落档 |
| **default 紫覆盖量化（主对账口径）** | `coverage-default.json`：紫红带像素/冠带材料 = **78.2%** | ✓ **落 profile 带 CERASIFERA_M25_PURPLE_COVERAGE_BAND [0.75, 0.90]** |
| default 四分账目（枝干透现读向） | 紫 78.2 / 花 0（零花卡断言）/ 绿 0 / 枝+深荫 21.8 | ✓ 花 0 = default 零花卡结构性自证；枝 = 冠内通透干柱透现 + 深荫/边混（保守位） |
| **blossom 花覆盖量化（主对账口径）** | `coverage-blossom.json`：花像素/冠带材料 = **41.7%** | ✓ **落 profile 带 CERASIFERA_M25_FLOWER_COVERAGE_BAND [0.40, 0.60]**（Spec 花叶比 50–60:40–50 承重带的工程化下沿内） |
| blossom 四分账目（花叶同放混布读向） | 花 41.7 / 嫩叶宝石红 24.7 / 绿 0 / 枝+深荫 33.6 | ✓ 花间见紫红幼叶混布相成立（非满壳）；枝位偏高记档（见待裁定 ③） |
| 双卡并排载体（Step 4 预验） | `cards-16m.png`（mountCards 缺省 default 左 / blossom 右，viewCards 16m——冠幅缩档版）：左紫叶满冠/右花叶混布、骨架一致（同 seed rng 恒等 76514）、无交叠、无渲染异常 | ✓ 载体可用 |
| console 零错误零警告（含转台检视） | 取证脚本全程收集（挂载/双卡/转台 0.3rad/s × 2 段遍历）：`console: []` | ✓ 零错误零警告 |
| 树高锚核对（3b 材质 6.0 预定锚） | slot-0 实测 default h=6.0135 / blossom 6.0617（3c 探针；冠域 1.97–6.01 / 2.02–6.06 → VIEW_TARGET_Y=4.0） | 记档：偏差 +0.2%/+1.0%——**材质侧零动**（高度锚 0.16667 维持；3a 回调轮「s0 6.01/6.06 贴 ≈6 m 目标锚」记档一致） |
| stats 锚点账目（Stage 与资产锁定一致） | default 皮 20782 / 卡 5740 / 2870（= triangleCount 26522）；blossom 卡 5340 / 2670；cards 双卡合计对账 | ✓ 逐位一致（3c 探针 + 取证脚本 stats 双源） |
| 取证机位能力缺口评估 | 第 18 皮语言横纹带（同系变体）= 干侧显纹连续衰减型（cerBand 门控 1.9–3.1m 连续衰减 62%——非限带型/非高度门控，同 yedoensis 013.1 口径） | 记档：冠心 4.0 取景机位可拍全干皮孔横纹身份（红褐-暗灰基变体）；Stage 低目标机位本轮不补（缺口 D 维持榉树单例，归族门 011.13 收口） |

## 量化口径（crownband-cerasifera.mjs 头注释全文记档，要点）

- 树材料 = 同机位空场帧差分掩膜（d ≥ 10，空场先 mount→view→unmount 再拍——013.1 修正口径承接）；天空透缝不进分子分母。
- **shadowBg 双剔除（本环境修正 ①）**：day 预设地面/雾地为蓝灰系（空场 (207,221,241) bl−r=34 vs 013.1 暖灰地面 bl−r≤21），树影 = 变暗蓝灰横带落 y≥~650（远景地面在树后）——013.1 蓝移花判据直用会把整条地面影带误计为花（default 帧首轮 flower 43.9% 假值即此）→ 蓝簇（bl−r>20 || g−r>8）自分子分母双剔除（本资产树体材料全暖系）。
- **冠带窗 y ≤ 636（修正 ②a）**：slot-0 冠基 1.97/2.02m 在 M25/视心 4.0 投影的屏行 ≈634——「紫红带/花覆盖」= 冠带语义（Spec 花叶比 50–60:40–50 为分支级/冠面口径，干柱不入带分母）；窗界 ±5px 敏感性 <1pp。
- **判据（修正 ②b）**：default 紫 = 亮暖支（mean>165 && r≥g——零花卡帧阳面紫叶/亮混边）∪ 红主支 r−g≥6（claret r−g 73 / 嫩叶红 118 / 背光红紫透射 / 暗荫紫叶全档同序；混色接受率 f≥0.23 = **013.1 亮支判据对称口径**——白花亮支同覆率边混像素彼侧亦接受）。blossom 花 = 亮暖支（纯 #f3dfe6 均值 232/边混恒亮）∪ 荫档低饱和粉花支（r−g∈[8,32]——粉花纯 r−g 20 荫档去饱和仍暖）；嫩叶宝石红 = 高饱和支 r−g>32（纯 r−g 118——与荫档粉花以**饱和度**分离）∪ 深荫支。
- **敏感性记档（主对账判据面的诚实边界）**：红主支严判据 r−g≥10（混色接受率降至 f≥0.28）下 default 紫 = **72.4%**（差 2.6pp 出带下沿）；r−g≥6 对称口径 78.2% 落带。判据选择依据 = 与 013.1 亮支覆率对称（非单侧放宽）；两值并记，终裁归主代理（见待裁定 ①）。
- green 判据沿 t0122-coverage 逐字（实证 0——紫叶资产无绿相，判据面保留）。

## 复现

```bash
# 1) dev server + headless chrome（CDP 9333）
npm run dev &
chrome --headless=new --remote-debugging-port=9333 --user-data-dir=<tmp> --window-size=1920,1080 about:blank
# 2) 取证批（空场 + 双卡基线 + 双卡并排 + 转台 console；cdp.mjs 复用 013.1 目录零改动）
node docs/acceptance/t013/013.1/tools/cdp.mjs docs/acceptance/t013/013.2/tools/t0132-visual.mjs   # 仓库根运行（输出路径相对根）
# 3) 覆盖量化（双模式）
node docs/acceptance/t013/013.2/tools/crownband-cerasifera.mjs docs/acceptance/t013/013.2/empty.png docs/acceptance/t013/013.2/baseline.png default
node docs/acceptance/t013/013.2/tools/crownband-cerasifera.mjs docs/acceptance/t013/013.2/empty.png docs/acceptance/t013/013.2/baseline-blossom.png blossom
```

## 待主代理裁定 / 归 Step 4 判读（3c 回传项）

1. **default 紫覆盖判据口径终裁**：主对账 78.2% @ r−g≥6（013.1 亮支覆率对称口径——白花彼侧同接受率边混像素）落带 ✓；严判据 r−g≥10 下 72.4%（差 2.6pp 出带）。若主代理裁定取严口径 → 出带值流入 Step 4 校准轮（回调杠杆 CERASIFERA_CARD_POPULATIONS.default 配比/地板 + canopyDensity——均在 3c 冻结面未动，沿 yedoensis 校准轮 1 先例归主代理授权）。
2. **材质树高锚零动确认**：实测 6.0135/6.0617 vs 材质 6.0 预定锚（×0.16667）偏差 +0.2%/+1.0%——维持零动（3a 回调轮记档口径一致）；canopy 物种表行 heightScale 0.16667 随材质现值 drift-lock（材质改则 CI 拦截）。
3. **blossom 冠带枝位 33.6% 偏高读向**（vs default 21.8%）：blossom 无壳带地板 + 单生花小卡（0.10–0.16m——vs yedoensis 簇卡 0.36–0.48m 三档小）的设计性通透，干柱透现多一档——花覆盖主对账带内非阻塞，观感复核归 Step 4（中距花间见叶读向与 Spec 分支级照片带一致）。
4. **契约缺口重申（归族门，非阻塞）**：散布 provideSource 不携 preset → 散布实例恒 default 紫叶相（物种表 crownColor = 0x6f2637 紫叶兜底——yedoensis 花相白兜底的镜像同口径记档）。
5. **canopy 快颤取档镜像记档**：物种表 cerasifera 行快颤取**叶档**（default 卡相 = 紫叶满冠——yedoensis 取花档的镜像）；提取器 FLUTTER_TIER 分支限测试文件内（broadleafCanopyMaterials.test）。
