# asset_tree_3a 渲染取证（T034 质量审计 · 现行形态确认——渲染复检候选闭合）

> 取证 + 判读：2026-11-16（渲染取证员·1）。取证原因：**全资产级视觉证据散布多时代且无自有 README 判读表**——t008/008.2 仅 3 帧（2026-09 时代口径内）、t009/009.6 档位帧、t021/021.8 标定、t024/024.3 contact-sheet（2026-09-28 含秋卡判读表）为最近一次；其后 **T032 阶段三 speciesRegistry 单源化重构（接线面）后无当帧复验**。任务书按时代口径不追溯拔高；外观维度以**一张现行形态确认帧（default + autumn 双卡）**低成本闭合。
> 通道：自建最小页 verify.html（共享 vite `:5175`）+ headless Chrome for Testing CDP `:9348`（swiftshader）——day 环境复刻（parkbench 同源）。金丝雀：单 WebGLRenderer 最小页 canvas 1280×800 唯一视口（audit-data.json canary，先例同款）。

## 裁定：现行形态成立（双卡确认帧 + 三面判读全过，T032 重构后当帧复验闭合）

| 面 | 帧 | 判定 | 证据 |
|---|---|---|---|
| **双卡主闭合帧** | 01-dual-cards-26m（26m 双树并排：左 default ∥ 右 autumn） | **PASS** | VLM 五问全过：双树完整可辨（干+冠连续无破面）；左树健康绿叶乔木（绿主导受光/背光层次）；右树黄橙秋色相（金黄主调局部橙红、与左树一眼可辨）；双树骨架形态一致（同形态仅叶色差）；零渲染缺陷（阴影完整/无异常色块） |
| **双卡色轴分离（像素）** | 02/03 单株 14m 同机位 | **PASS** | 树区 r−g：default **−41.4**（绿主导）∥ autumn **−2.2**（黄橙）——Δ(r−g) = **39.2** 色轴分离清晰；树像素 76,306 vs 76,381（差 0.1%——**双卡同骨架几何一致的运行时实证**，F5 型 preset 纯色层路由） |
| **近距皮叶身份** | 04-default-6m-bark（6m/az100/中仰） | **PASS** | VLM：树皮质感自然（纵向纹理无平铺重复、受背光过渡、分枝点鼓节）；叶幕多层次叶簇（团状可辨非平涂、受光黄绿→背光深绿渐变、簇间透光无塑料实心感）；枝叶衔接自然（叶簇沿枝末分布、冠内通透、无悬浮叶块）；零缺陷 |
| **账目对账** | audit-data.json | **PASS** | tri **70,130 = 35,058×2（主+shadow）+14**（meta.triangleCount 逐位）；双卡帧 140,246（≈2×单株−底账）✓；bbox slot-0 实测树高见 audit-data |

观察位（非缺陷）：05-autumn-backlit-14m 逆光帧树区 r−g −10.0 vs 顺光 −2.2——逆光方位背景混入主导，透光暖调方向读数不作为判据记档；autumn 卡透光语义以 01/03 帧色轴分离承证。

## 帧清单（5 帧）与数据

| # | 帧 | 机位 | 用途 |
|---|---|---|---|
| 01 | dual-cards-26m | 26m/az35/el8，双树 x=±4.5 | **主闭合帧**（简报口径：default+autumn 双卡现行形态确认） |
| 02 | default-14m | 14m/az35/el10 单株 | 绿叶卡单株（色轴量化帧） |
| 03 | autumn-14m | 同 02 | 秋色卡单株（色轴量化帧） |
| 04 | default-6m-bark | 6m/az100/el4 | 近距皮+叶身份 |
| 05 | autumn-backlit-14m | 14m/az215/el10 | 逆光秋卡（观察位） |

- **renderer.info**（1280×800）：单株 7 calls / **70,130 tri**；双卡 11 calls / 140,246；geometries 16 / textures 5 / programs 9（5 帧恒定）。
- **build()**（slot-0）：default cold **139ms** / warm 111ms；autumn cold 81.7ms；mid cold 54.3ms / low cold 19.7ms。
- **console**：error 1 = favicon 404（页固有）；X4122 编译器噪声——**零资产相关错误，shader issues 0，glError 0**（T032 接线面重构后 GLSL 链路健康）。
- 修复轮次如实 2 次（均非出图失败）：shoot.mjs 派生时 sed 相对路径打错一次修正；console-readout.txt 头部标签残留 sed 修正。

## 复现

```bash
# 共享 vite :5175 + chrome :9348 后：
node tools/shoot.mjs   # 5 帧 + audit-data.json + console-readout.txt
```
