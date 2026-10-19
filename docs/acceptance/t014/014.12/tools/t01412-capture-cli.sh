#!/usr/bin/env bash
# T014.12 出图驱动（agent-browser CLI 通道——t01411-capture-cli.sh 逐行镜像派生：
# __syringa→__nerium + OUT 014.12 + 机位距离档换夹竹桃 M14 档实数〔view 14.5 /
# viewCards 9 / viewSlots 19 / viewLevels 14——Stage 常量〕；判读与 coverage 口径
# 换红粉花轴主读数〔红轴白端伪影不入花读数——山茶红轴先例口径〕；**M14 体量资产
# 不拍 2m 超近帧**（近剪面伪影协议第三数据点执规——syringa 教训；朵级判读 3m 帧
# 留 Step 4 主代理）；3c 预验帧命名带 3c- 前缀——Step 4 正式帧另拍）。
# 用法：bash t01412-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t014/014.12"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__nerium" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__nerium not ready"; exit 1; }

# 空场（M14 档主方位先定再卸）
ab eval "window.__nerium.mount()" >/dev/null
ab eval "window.__nerium.view({ distance: 14.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__nerium.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M14 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__nerium.mount(); window.__nerium.freezeTime(); window.__nerium.view({ distance: 14.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__nerium.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__nerium.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——净红粉轴差分减数项）
ab eval "window.__nerium.mount({ preset: \"foliage\" }); window.__nerium.freezeTime(); window.__nerium.view({ distance: 14.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__nerium.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__nerium.unmount()" >/dev/null

# 双卡并排（A default 盛花红粉花簇 ∥ B foliage 无花）
ab eval "window.__nerium.mountCards(); window.__nerium.freezeTime(); window.__nerium.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-9m.png" >/dev/null
ab eval "window.__nerium.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__nerium.unmount()" >/dev/null

# 8 槽全景
ab eval "window.__nerium.mountSlots(); window.__nerium.freezeTime(); window.__nerium.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots-19m.png" >/dev/null
ab eval "window.__nerium.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__nerium.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口）
ab eval "window.__nerium.mountLevels(); window.__nerium.freezeTime(); window.__nerium.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels-14m.png" >/dev/null
ab eval "window.__nerium.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__nerium.unmount()" >/dev/null

# 朵级判读近帧 3m（default ∥ foliage 双帧——Step 4 主代理判读输入；2m 超近不拍：
# M14 体量资产近剪面伪影协议——相机 near 1m + 冠半径 ~1.4m）
for preset in default foliage; do
  ab eval "window.__nerium.mount({ preset: \"$preset\" }); window.__nerium.freezeTime(); window.__nerium.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-3m-$preset.png" >/dev/null
  ab eval "window.__nerium.unmount()" >/dev/null
done

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位）
ab eval "window.__nerium.mount(); window.__nerium.freezeTime(); window.__nerium.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__nerium.turntable(0); window.__nerium.view({ distance: 14.5, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__nerium.view({ distance: 14.5, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__nerium.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
