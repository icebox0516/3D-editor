# 件① 预算全表 + 件⑤ 泛化 perf（草稿节，主代理重验汇编——原探针代理 [1308] 中断后恢复轮重验）

> 证据：`budget-matrix.json`（54 组合运行时实数）+ `perf-raw.json` / `perf-run.log` + console 双 dump 全零。
> 重验说明：件①⑤ 探针代理于 16:16 [1308] 撞限中断，产物在盘完整；本节为恢复轮全量重验后汇编（对账逐位核对，零补缺）。

## 件① 预算全表（gate-budget-probe.mjs——014.13 派生）

- **54 组合（9 成员 × 2 卡 × 三档）：34 落带 / 0 越上 / 0 越下 / 20 measured-only 例外行**——bandViolations 空，零意外越带。
- **baseline 对账三线全过**：totals 54/54 逐位 = herb-engineering-baseline.json triSweep；tube 54/54 逐位（tubeTopology 例外行 hyl 200 恒 / cosmos 双层管语义在册如一）；meta.triangleCount 9/9 = 运行时 = baseline。
- **rng 恒等**：9 成员六组合恒等（393/818/581/…与 baseline rngLedger 全等，iris 393 复证）。
- **presets 非空断言（D44 族门承接）**：18 卡集全部非空 + default 居首 + 与 baseline presets.members 全等。
- **B1 w/h 同源涌现账（144 槽 = 9 成员 × 8 槽 × 双卡 High bbox）**：全族 144/144 落各自在册带（outOfOwnBand = 0）。单一家族带 [0.53,1.235] 下 32 槽越带**全部为 foliage 卡与 default 下沿微出**（hem foliage 1.27-1.48 ∥ hosta foliage 至 1.98 ∥ misc foliage 至 2.28 ∥ coreopsis/cosmos default 下沿 0.494/0.522）——baseline 成员级 recorded-band（五员在册例外行）全覆盖。**B1 终态：双带口径维持**——家族带 = default 身份卡参考带；成员级 recorded-band = 判定带（baseline 唯一源）；不回调、不立新带（014.13 B1「同源实测升格为带判定口径」同法结论的 herb 版）。

## 件⑤ 泛化 perf（gate-perf.mjs——place 产品路径）

- 环境：RTX 2080 Ti Chrome 156 headless，vsync 未钳（空基线 913.5fps——并发取证期读数，预算账主承重既例）；金丝雀主画布 1292×932。
- **9 资产 × 5 档（50/200/500/1000/2000 棵，spacing 3m——misc 最大丛宽 1.58m 防交叠下限；2000 棵 45×45 ≈132m ⊂ shadow ±160 视锥）**：
  - **dc 峰 59 ≪ 2000 预算**（misc 200 棵档）；**tri 峰 0.152M ≪ 12M**；**全档最低 fps 388（misc 2000 棵）≫ 30 目标一个数量级以上**。
  - LOD 收敛行为正常：高密档 dc 降（35→15）= 表示分布收敛预期（014.13 同型）。
- **资源契约三员**（hem 双卡 / misc 大体量 / hyl 最大面）：place↔clear 10 循环 geometries/textures/programs 逐位 stable + clear 后 objects=0——三线全过。
- **Shadow A/B**（1000 棵档）：off 515 ↔ on 475fps（**−7.8% 同会话**）无恶化（014.13 −4.3% 同量级）。
- console 双 dump 零噪声（budget/perf 两组四文件全 0 字节）。
