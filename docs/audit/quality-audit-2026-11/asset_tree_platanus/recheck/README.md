# R-asset_tree_platanus-1 整改复检（渲染复检员·B1，2026-11-17）

> 整改：platanusGeometry 果序 bear 阈值 0.22 → 0.22×w(q) 冠缘承重加权（内位 ×0.46 →
> 冠缘 q≥1.2 ×1.35，预算重分布非增量）。本目录 = 整改后重新出图取证；对照对象 =
> 上级目录（2026-11-16 审计前帧）。
> **结论：整改达成（几何重分布账目多源闭合 + 渲染面局部新增可读果对像素实证 +
> 零回归）；平视可读性提升幅度受 5px 亚像素物理限制为弱-中量级——与整改遗留声明
> 一致（发现原文即 low 级设计参数位，非未达项）。**

## 环境与金丝雀

- Vite dev `:5191` + Chrome for Testing headless CDP `:9361`（并行会话 5173/5175/5180 避让）。
- 金丝雀 PASS：三 canvas 拓扑 1292×932 主画布 + 88×88 轴 + 198×138 小地图，与审计记录逐位；
  截图按 canvas rect clip。裸判页复检版单 canvas 1292×932。取证毕 vite/Chrome 已停、
  临时 profile 已删、端口复核 closed。

## 账目复核（与整改声明逐位）

- 探针（tools/fruit-probe.mjs，同审计同法 0.14m 聚类）：簇 176→171、果球 115→112、
  组 0 bark 27090 = 24178 + 112×26 ✓ = meta triangleCount 30458（= 27090 + 3368 叶）✓。
- 8 槽 bark [27090, 27298, 26674, 26518, 26934, 26596, 26726, 27246] → 带 26518–27298 ✓
  （果球/槽 [112,120,96,90,106,93,98,118] ⊆ 90–120 锁定带）。
- 重分布几何实证：簇径向 min 0.167→0.336（最内位果清除）、radialMean 2.071、
  radialRange max 3.793 不变；top-12 大簇位置高度连续（最大簇 (0.693,4.032,-0.922) 内位消失）。
- 定向测试本会话复跑：platanus 五件 + treePresetBatch 115/115 绿
  （= 整改自检 104 + 11 算术闭合）；celtisLod/camphorLod 16/16 绿（B1-F2 两锁）。

## 渲染面判定（12 帧 + 裸判页 6 帧 + 拼图 9 幅）

- **零回归**：cmp-full-az35 VLM——两图整体形态/冠轮廓/叶幕/干枝/阴影一致，零破面零悬浮
  零错位；console 0 error（仅 X4122 编译器噪声 + favicon 404 已知非资产信号）；
  baseline-25m 拍摄正常；slots-42m 8 槽全景正常。
- **新增可读果对（直接像素证据）**：cmp-zoom-hits-az245 第 4 行（≈画布 (300-360,705-765)）
  VLM 亲判「左（前）= 光秃细枝无果实；右（后）= 清晰出现 2 个褐色小球成对悬挂，轮廓清晰」。
- **幅度如实**：az35 顶带 3× 放大前后果点位置数量基本一致（top-12 大簇本就保留）；
  az110 命中域仅 1 处两态一致果点、无增减（色类 4 命中系 AA 边缘像素不作数）；
  全帧 0.6 缩尺 VLM 两态冠缘弱可辨小点 3-6 → 4-7（同量级）。11m 处球径 ≈5px 物理限制。
- **冠下仰视位无回归**（整改前唯一可读机位）：under-canopy-leaf VLM 亲判 5-8 颗带细梗
  绿褐果球可辨（中/右部叶幕下缘）、零渲染缺陷——可读性保持。
- **方法记档（重要）**：①新旧空帧跨会话差分 49k px（环境云/光照漂移）→ 跨会话帧差分
  不可作基线，改会话内自洽口径；②审计前帧画布在全页 (308,66)（边缘相关定位实测），
  原 README 金丝雀注记「(0,0)」为 offsetLeft 口径非页坐标——复算审计侧数字时须按 (308,66) 裁剪；
  ③审计的 autumn 对照帧与默认帧实测**零差分**（叶色未变）——该对照轨两侧同废，
  「果序跨卡不变」的帧级隔离未成立（记观察位归档，不影响其果色/形态结论——后者由
  裸帧+特写承证）；④果悬于簇心下方 0.10-0.18m（11m ≈6-12px），簇心采样口径天然
  偏采细枝——审计「0/12 brown」与本次会话内同法复算不可直接对表，判读以拼图亲判为准。

## 帧与数据清单

帧 12：baseline-25m / crown-edge-11m-az35·110·245 / fruit-near-6m·4m /
autumn-crown-11m-az35 / empty-11m-az35 / slots-42m / under-canopy-leaf·bare /
bare-11m-az35（+裸判页补拍 az35/110/245 × leaf/bare 六帧）。
拼图 9：cmp-full-az35·110·245·baseline / cmp-zoom-topband-az35·110·245 /
cmp-zoom-hits-az110·az245。数据：fruit-probe.json / all-clusters.json /
fruit-visibility.json / fruit-visibility-all.json / readability-diff.json /
readability-skygated.json / readability-final.json / readability-strict-az35.json /
editor-data.json / console-readout.txt。工具：tools/（探针/驱动/量化脚本/裸判页复检版）。
