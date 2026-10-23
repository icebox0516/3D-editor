# T015.2 萱草（Hemerocallis fulva）3c 取证包

Step 3c 续作（2026-10-23 会话——前位 3c 代理 15:09 配额切断后续作）。
出图驱动 = `tools/t0152-capture-cli.sh`（agent-browser CLI 通道，t0151-capture-cli.sh
镜像派生：`__hemerocallis` + M8 机位档实数〔view 7 / viewCards 2 / viewSlots 4.5 /
viewLevels 3.5〕）；像素量化 = `tools/coverage-hemerocallis.mjs`（coverage-iris.mjs
派生：skyRef 空帧采样护栏沿用 iris 教训 + **橙红花轴换装**——信号窗
`r−b≥30 ∧ r−g≥30`，flowerOrange #e07b2d r−g 101 / throatGold r−g 61 /
eyePatch r−g 74 三锚入窗；styleCream r−g 14 / filamentPale r−g 23 蕊柱件落余项）。

## 帧清单（1920×1080，canvas 视口区 ≈ x∈[628,1920]）

| 文件 | 内容 | stats |
| --- | --- | --- |
| 3c-empty.png | 空场参照（M8 方位先定再卸——差分对天空/地面参照） | — |
| 3c-baseline.png | M8 7m 基线 default（day 预设 + freezeTime 冻风相位） | stats-default.json |
| 3c-baseline-foliage.png | M8 7m baseline foliage（双帧差分减数项） | stats-foliage.json |
| 3c-cards-2m.png | 双卡并排 2m（A default 盛花橙红高葶 ∥ B foliage 纯叶亮绿丛） | stats-cards.json |
| 3c-slots-4p5m.png | 8 槽全景 4.5m（4×2 网格——herb 第二例 8 槽横读） | stats-slots.json |
| 3c-levels-3p5m.png | 档位三连 3.5m（high 左 / mid 中 / low 右） | stats-levels.json |
| 3c-near-1p5m-default/foliage.png | 朵级判读近帧 1.5m（超近帧协议 ≥1.5m 下沿执行） | — |
| 3c-baseline-backlit/side.png | 逆光 az245 / 侧位 az118 多机位 | — |

（2026-10-23 复验轮：除 3c-empty / 3c-baseline-foliage / 3c-near-1p5m-foliage
三帧复用首捕获〔不依赖 default canopy 程序〕外，其余七帧 + stats-default/
cards/slots/levels + console 双 dump 均为缺陷修复后重捕获——见下节闭环记档。）

stats 账目（default：管 1200 + 卡 270〔fan 126 + 苞片 60 + 花 84〕= 1470；
foliage：fan 126、管 0——葶系统全链关闭）与基线 JSON
（herb-engineering-baseline.json hemerocallis 成员行）逐位一致。

## ⛔→✅ 缺陷闭环（3b 交付——发现/修复/复验记档，[1308] 中断恢复链补缺）

**发现**（首捕获 console dump 实证）：HEM_FLOWER_ALPHA（High 档 default canopy
专属 GLSL）三参 `max` 编译错误——

```
THREE.WebGLProgram: Shader Error — Fragment shader is not compiled
ERROR: 0:343: 'max' : no matching overloaded function found
> float hemDisc = mix(-1.0, max(hemEdgeT, hemEdgeO, hemEdgeI), hemFSi.w);
```

GLSL ES 仅双参 `max` 重载 → High 档 default 卡整个 canopy 程序失效（fan 叶丛/
苞片/花卡全不渲染，只剩葶管）；Mid/Low（SIMPLE 版）不受影响（缺陷态 levels 帧
Mid 1078 / Low 2956 暖 px 橙花正常——材质色锚与色合成路径无缺陷的对照证据）。

**修复**（主代裁 A——机械修正类留痕 T015.2 完成记录，2026-10-23）：
`hemerocallisMaterials.ts` L684 `max(hemEdgeT, hemEdgeO, hemEdgeI)` →
`max(hemEdgeT, max(hemEdgeO, hemEdgeI))`（嵌套双参——max 结合律语义逐位一致；
全文件扫描确认无其他三参 max/min 同型残留）。

**复验**（修复后重捕获 3c-baseline / 3c-cards-2m / 3c-slots-4p5m /
3c-levels-3p5m / 3c-near-1p5m-default / 3c-baseline-backlit / 3c-baseline-side
七帧——default 依赖帧全组 + levels/多机位顺带保持整包一致；foliage 与 empty
帧不受缺陷影响复用原捕获）：

- **console 双 dump 轮巡复验 = 全清零**（0 error / 0 warning / 0 log——含 M8
  基线、双卡、8 槽、档位三连、近帧、转台、逆光 az245、侧位 az118 全机位）；
  首捕获的 7 行同签名 error 清零——**3b GLSL 活体验证正式收口**。
- 近帧 sanity：canvas 区暖像素净植株 ~3202 px（缺陷态 0；4323 总量含 UI 常量
  污染 1121）、绿 14651 px（缺陷态 5704——fan 丛恢复 +2.6×）。

## 像素量化（修复后有效读数——2026-10-23 复验轮）

coverage-default.json / coverage-foliage.json（M8 7m 双帧差分；foliage/empty
帧复用原捕获——缺陷态 foliage 全帧读数 2843 / 29.4% 与复验轮逐位一致，复用
合法性实证）：

| 读数 | default | foliage | 差分 |
| --- | --- | --- | --- |
| 全帧 diff px | 4455（缺陷态 3805——恢复 +650 fan 丛卡面） | 2843 | — |
| 绿支（全帧） | **28.9%**（缺陷态 17%） | **29.4%** | 双卡绿覆盖同带（fan 丛两卡同渲的结构性印证） |
| **净橙红轴（植株带口径\*）** | **253 px（8.4% 植株带）** | 0 px | **253 px——观花覆盖主读数** |

\* 植株带口径 = 剔除帧底状态栏污染带（y ≥ 1020，iris 同款底带护栏）；default
全帧橙红 351 px 中 98 px 落底带（文字污染），植株带 253 px 全部落葶阵顶带
（行带 360–419 orangePct 33%——花位在高出葶阵的物理正确分布；行带 420+ 零橙红）。

- default orangeMean (182, 119, 74)，r−g 62.7 / r−b 108.4——flowerOrange
  #e07b2d × 阴影/AA 混合谱位吻合（纯锚 r−g 101）。
- 植株带绿支：default 41.3% vs foliage 55.5%——default 带葶阵/花位/苞片遮挡
  故绿占比低于纯叶态，读向合理。
- 数量级对照：iris 净蓝紫轴 1837 px @M3 3m；萱草 253 px @M8 7m（机位远一档 +
  蕾串橙深端入窗的密蕾串身份）——观花覆盖净差读数同数量级成立。

## 交付对账（3c 续作会话）

- tests/app/bootstrap.test.ts：有序资产数组补 `asset_herb_hemerocallis` 行
  （字典序 asset_ev_charger < hemerocallis < herb_iris）+ 注释链。
- tests/app/phase1.acceptance.test.ts：资产总数 71→72（+58→+59）+ id 数组行
  + 注释链。
- tests/runtime/procedural/assets/assetColorPresets.test.ts：canopy 键总数
  59→61 + it 标题计数 54→59 + 两处注释链（T015.2 双卡条目）。
- tests/runtime/procedural/assets/assetTaxonomy.test.ts：表头计数 55→59 +
  herb 第二例链注（物种行 registry 派生自动收，零手维）。
- tests/runtime/procedural/assets/treeCanopyChain.test.ts：42/42 绿（registry
  派生免改）。
- 新增 tests/runtime/procedural/assets/asset_herb_hemerocallis.test.ts
  （iris 入口 7 it 同构——meta 契约/triangleCount 1470/presets 双卡
  ANCHORS 单源/proceduralProfile 实测带/无参缺省/InstanceSource 契约
  （含 foliage 管组空 count 0 组仍在）/preset 路由 + low 管面 144 + slot 路由）。
