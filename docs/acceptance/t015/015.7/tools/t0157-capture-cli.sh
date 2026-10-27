#!/usr/bin/env bash
# T015.7 出图驱动（agent-browser CLI 通道——t0156-capture-cli.sh 逐行镜像派生：
# __hylotelephium→__miscanthus + OUT 015.7 + 机位距离档换芒草 **M8 体量最大端谱系第二点**
# 〔view 8 缺省——1.573m 锚点主体最近标准档〔主体带中值 1.5 ×~7 = 10.5m 距 M8 差 2.5 <
# 距 M14 差 3.5——iris/hyl「邻标准档取档」同法〕+ hem M8 邻段后谱系第二点 + 帧占位 21%
# ⊂ 先例带；M13 自定档不开记档〕；viewCards 3 / viewSlots 8 / viewLevels 6 随冠幅取距〕；
# 判读与 coverage 口径沿 **净穗轴首例口径**〔穗层仅 default——default−foliage 双帧差分
# 主读数 + **双窗分别量化**：银白端高亮低饱双阈〔spikeSilvery 0xd8d5cc——hosta/zeph
# 白窗先例沿承〕+ 粉紫端弱双正窗〔spikeCopper 0xc59a92 r−g 43 ∧ g−b 8 暖灰粉序——
# hyl 净粉窗 r−g/b−g 双正的暖端近邻〕——coverage-miscanthus.mjs 承载〕；
# **近帧 2m = 大序细读位**〔穗 15-40cm 大序 @2m ≈ 139-174px 全形可辨——族近帧协议体量
# 最大端上探（herb 首个 2m 档）；<2m 不拍〕；3c 预验帧命名带 3c- 前缀——Step 4 正式帧另拍。
# 用法：bash t0157-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t015/015.7"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__miscanthus" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__miscanthus not ready"; exit 1; }

# 空场（M8 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__miscanthus.mount()" >/dev/null
ab eval "window.__miscanthus.view()" >/dev/null
ab eval "window.__miscanthus.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M8 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__miscanthus.mount(); window.__miscanthus.freezeTime(); window.__miscanthus.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__miscanthus.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__miscanthus.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——双帧差分减数项：净穗轴 = default − foliage）
ab eval "window.__miscanthus.mount({ preset: \"foliage\" }); window.__miscanthus.freezeTime(); window.__miscanthus.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__miscanthus.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__miscanthus.unmount()" >/dev/null

# 双卡并排（A default 盛穗银白穗冠 ∥ B foliage 纯叶弓垂喷泉密丛——总面互异型双卡 504 ∥ 192）
ab eval "window.__miscanthus.mountCards(); window.__miscanthus.freezeTime(); window.__miscanthus.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-3m.png" >/dev/null
ab eval "window.__miscanthus.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__miscanthus.unmount()" >/dev/null

# 8 槽全景（herb 第七例 8 槽横读——Stage 缺省档 2.0m 网格 @8m）
ab eval "window.__miscanthus.mountSlots(); window.__miscanthus.freezeTime(); window.__miscanthus.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots.png" >/dev/null
ab eval "window.__miscanthus.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__miscanthus.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口：
# 穗面卡三档 SIMPLE/毛缘 + 长带叶 SDF + 穗双色门 + 12 键链 + 零 atan 的活体编译验证重点）
ab eval "window.__miscanthus.mountLevels(); window.__miscanthus.freezeTime(); window.__miscanthus.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels.png" >/dev/null
ab eval "window.__miscanthus.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__miscanthus.unmount()" >/dev/null

# 大序细读近帧 2m（default ∥ foliage 双帧——近帧协议 2m：穗 15-40cm 大序 @2m ≈ 139-174px
# 全形可辨〔梳齿 14 条带 + 84 小穗点阵 + 丝毛毛缘 + 双色门四层细读〕+ 银白/粉紫双端
# 活体读数位；<2m 不拍〔<1m 近剪面伪影协议执规〕）
for preset in default foliage; do
  ab eval "window.__miscanthus.mount({ preset: \"$preset\" }); window.__miscanthus.freezeTime(); window.__miscanthus.view({ distance: 2, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-2m-$preset.png" >/dev/null
  ab eval "window.__miscanthus.unmount()" >/dev/null
done

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；3b GLSL 活体验证收口面：
# 羽穗扇形包络 + 梳齿/点阵链 + 长带状禾草叶 SDF + 双色门 + max/min 双参纪律的活体编译重点）
ab eval "window.__miscanthus.mount(); window.__miscanthus.freezeTime(); window.__miscanthus.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__miscanthus.turntable(0); window.__miscanthus.view({ distance: 8, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__miscanthus.view({ distance: 8, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__miscanthus.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
