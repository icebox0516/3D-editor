# R-asset_tree_salix-2 整改复检（渲染复检员·B1，2026-11-17）

> 整改裁定：零代码改动（逐证据核对后不改——原 finding confirmed=unconfirmed、
> 观感位无像素量化坐实、代码面双面色调/明暗渐变/末梢密度均有在位证据与定档依据）。
> 复检目标 = **现状维持确认**（裁定后视觉态与审计帧一致、无意外回归）。
> **结论：维持确认 PASS。**

## 证据

- 代码零改动复核：`git status --porcelain -- src/runtime/procedural/tree/salix
  src/runtime/procedural/assets/asset_tree_salix.asset.ts` 零输出（本会话实测）。
- 轻量复拍 3 帧（tools/reshoot.mjs，__salix 产品句柄 + __envProbe day + freezeTime，
  机位 25/18/38m 与审计帧同参；vite :5191 + CDP :9361 避让并行会话）：
  - mountStats 逐位同值：皮 26180 + 叶 11152（叶卡 5576 ⊂ 回调后带 [4,715,6,192]）；
  - renderer.info 逐位同值：单树 7 calls / 74,678 tris（=37,332×2+14）、三档排 15/96,930；
  - console 0 error。
- 帧差分（对审计在盘帧）：baseline 20,970px (1.74%) / curtain-18m 43,071px (3.58%) /
  lod-38m 23,430px (1.95%)——**lum 三对逐位同值**（205.5/205.5、203.1/203.1、212.7/212.7），
  差分 92–100% 落树体垂帘带、UI/天空/地面零差 ⇒ 跨会话 freezeTime 风相位口径
  （030 系先例同型读向），非形态差异。
- VLM 亲判（cmp-curtain-18m）：两图树形/垂帘轮廓/密度/颜色高度一致；差异仅细枝末端
  摆动相位；双侧零破面零悬浮零色块异常；垂帘中段连续成帘无稀疏断续带
  （与审计 PASS 读向一致）。

## 清单

帧 3：r-baseline-25m / r-curtain-18m / r-lod-levels-38m。拼图 1：cmp-curtain-18m。
数据：reshoot-data.json / console-readout.txt。取证毕 vite :5191 / Chrome CDP :9361
已停、临时 profile 已删、端口复核 closed（在役 5173/5175/5180 为并行会话所有未触碰）。
