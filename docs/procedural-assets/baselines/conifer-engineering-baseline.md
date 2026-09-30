# Conifer 工程基线（针叶乔木族 · 工程数值）

> GENERATOR: scripts/conifer-baseline.mjs（生成产物——修改数据请改脚本后 `npm run conifer:baseline` 重新生成，勿手改）
> Schema Version: 1.0 ｜ Baseline Version: 1.0 ｜ 机读主体：[conifer-engineering-baseline.json](conifer-engineering-baseline.json)
> 定位：**工程基线** = T012 四成员重轨收官 + T012.6 增补轮第五成员龙柏（轻轨试点）升档后的工程数值——后续成员 Step 2 参数化初值先验（D46 #5 / tree.md Step 2 先验句：**Baseline 工程基线带优先、先例索引终值带兜底**）、Step 1 Baseline Diff 对账、Step 3 共享 Harness 消费。T012.6 龙柏（第五成员）Step 3a–4 全链回填并升档入 members（triBands/presets/cardScale〔3a〕+ canopyProxy〔3c〕+ 密度双分母〔Step 4 #19——fixedWindow 42.6 + crownProjection 五成员首采〕；dormant 机制与升档记档见 notes）。现实事实在 [conifer-reality-baseline.md](conifer-reality-baseline.md)——双源分离。

## 字段语义（schema 字段表）

| 字段 | 语义 | 来源体系 | 覆盖成员数 |
|---|---|---|---|
| `budgetRow` | 家族预算行（High 单上限 / Mid、Low 区间 / Canopy 上限，三角形实数） | lod-spec §5.2 conifer 行 | 族级（5 成员全落带） |
| `triBands.<id>.band` | 8 槽 × 3 档实测带（High/Mid/Low 各 [min,max]） | 各任务书完成记录（juniperus band 2026-09-30 T031 Step 3 实测重锁；kaizuka Step 3a 探针 + Step 4 升档——见 notes） | 5 |
| `triBands.<id>.slot0` / `.meta` | slot-0 三档实数 + meta triangleCount（= High 逐位一致 ×5） | 012.5 ④ 预算探针 + T012.6 Step 3a | 5 |
| `canopyProxy` | 远景冠层代理表示（同一 BroadleafCanopyProxy 通道，恒 487） | lod-spec §5.2 + 012.1 Step 3c（kaizuka = T012.6 Step 3c 实测 + Step 4 升档） | 5 |
| `densitySpectrum.fixedWindowHistorical` | 密度谱系定量带——固定窗历史口径（%M25 冠带绿）×5 值 + min–max 带 + 归因 + caveat | precedents/conifer.md「校准终值带」+ 012.5 ⑥ #19（kaizuka 42.6 = T012.6 Step 4 整页口径补拍） | 5 |
| `densitySpectrum.crownProjection` | **树冠投影带口径（升级口径）五成员首采**（012.5 #19 口径升级落点：T012.6 龙柏试点同机位同帧域一次采集——cedrus 绿判据局限注记在 note） | 012.5 ⑥ #19 + T012.6 Step 4 采集 | 5 |
| `cardScale` | 卡尺度终值带（族带 [0.24,0.32] + 成员值 + 三杠杆②规则） | 012.5 ⑥ #12 + precedents 三杠杆节（kaizuka Step 4 升档） | 5 |
| `uvFrameDomains` | uv 帧域族级规范（「从 1.0 起连续分域」+ 雪松 1.5 历史例外注 + 成员帧域清单） | precedents「uv 帧域族级规范」+ 012.5 ⑥ #2（kaizuka Step 4 升档——三帧同圆柏判别结构） | 5 |
| `rngLedger` | rng 账目约束（三档恒等 + 器官零 rng + 皮面恒等；成员恒等数值——水杉 null 记档） | 5 任务书完成记录 + lod-spec §2.3 | 5（数值 4） |
| `lowShellBand` | Low 壳卡带（slot-0 Low 实测分布带 [2344,2734]——参考带；硬门为 budgetRow.low；五成员重锁见 notes） | 012.5 ④ + ⑥ #11 + T012.6 Step 4 | 5 |
| `slotAnchor` | slot-0 工程锚（树高/冠幅比/干高比/层数/膨大——初值先验锚点带） | 各任务书完成记录 Step 1/2 | 5 |
| `familyLanguageIndex` | 族级语言谱系索引（叶语言 4 型/树皮第 14–17/骨架型/冠包络 4 型/果形态 4 型/风动成分——方法先例编号） | precedents/conifer.md 各维度节（kaizuka 同语言第二成员注记） | 5 |
| `presets` | presets 声明（D44 承接：常绿四树单卡 + 水杉双卡） | 012.5 ⑥ presets 非空段（kaizuka Step 4 升档） | 5 |
| `newMemberRulings` | 新成员生产裁定（#1 层数轴不扩位 / #8 树高锚同源推导 / #26 皮年龄轴 y-ramp 承载） | DECISIONS D46 第 8 条 + precedents 记档句 | 族级 |
| `notes` | 事实源冲突记档（不取舍——如水杉密度 34.3 vs 34.2） | 本生成器编写期对账 | — |

## 来源锚体系

工程数值五类源（JSON 内每个数值块带 `source` 字段）：

1. **任务书完成记录**（`tasks/012.{1-4}-*.md`）——tri 带 / rng 恒等 / 皮面恒等 / slot 锚 / 密度校准过程值；
2. **先例索引**（`docs/procedural-assets/precedents/conifer.md`）——密度谱系定量带 / 卡尺度终值带 / uv 帧域规范 / 语言谱系；
3. **族门取证**（`docs/acceptance/t012/012.5/README.md`）——slot-0 预算实数 / meta=High / Low 壳卡带 / 裁定表（#2/#11/#12/#19/#25）；
4. **预算规范**（`docs/procedural-assets/lod-spec.md` §5.2）——家族预算行 + §2.3 档间不变量义务；
5. **决策锚**（`DECISIONS.md` D46）——轻轨规则与新成员裁定。

规则：**数值零发明**（只抄录不推导，带由成员值 min–max 机械派生）；事实源冲突记 `notes` 不取舍；Spec（现实源）不进本基线。

## 密度谱系双口径说明

- `fixedWindowHistorical`：4 成员校准终值（33.0 层板 / 34.3 密羽 / 22.8 小树稀释 / 45.2 疏散半透光）——固定窗对体量敏感为口径特性，族门已闭合「差异归因 = 体量 + 叶语言结构差，非密度缺陷」；
- `crownProjection`：树冠投影带口径（012.5 #19 裁定的口径升级）——**旧值不重测**，数值留给第五成员（龙柏）试点采集后回填；新成员密度先验仍从固定窗带起步、双口径并行判读直至投影带积累成谱。

## Diff 生成器用法

```bash
# 新成员数据 vs 族基线（MD 报告到 stdout）
node scripts/conifer-baseline.mjs diff path/to/new-member.json
# 以既有成员数据自比（门内自测通道）
node scripts/conifer-baseline.mjs diff --member bungeana
# 报告落盘
node scripts/conifer-baseline.mjs diff path/to/new-member.json --out report.md
```

输入模板（单成员 JSON——字段全部可选，缺省维度不判定）：

```json
{
  "member": "<新成员 id（如 kaizuka）>",
  "tri": {
    "slot0": {
      "high": 0,
      "mid": 0,
      "low": 0
    }
  },
  "density": {
    "fixedWindowM25": 0
  },
  "cardScale": [
    0.24,
    0.32
  ],
  "uvFrameThresholds": [
    1,
    2
  ],
  "rngConstantAcrossLods": 0,
  "_新维度示例_可选": {
    "note": "顶层键不在基线维度注册表 → 判「基线未覆盖（新维度）」"
  }
}
```

判定三类：**命中带内**（值 ∈ 族带/满足族规则）/ **超带**（带外或违规则——密度超带自动附体量口径 caveat）/ **基线未覆盖（新维度）**（输入含基线维度注册表之外的顶层键——新成员新增语义面信号，非缺陷判定）。

## 再生成

```bash
npm run conifer:baseline   # = node scripts/conifer-baseline.mjs generate docs/procedural-assets/baselines
```

生成完全确定（无时间戳）：同数据再生成逐位一致（tests/scripts/conifer-baseline.test.mjs 锁）。
