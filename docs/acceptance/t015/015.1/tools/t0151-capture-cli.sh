#!/usr/bin/env bash
# T015.1 出图驱动（agent-browser CLI 通道——t01412-capture-cli.sh 逐行镜像派生：
# __nerium→__iris + OUT 015.1 + 机位距离档换鸢尾 **M3 草本档首定义实数**〔view 3 /
# viewCards 1.6 / viewSlots 4 / viewLevels 3——Stage 常量〕；判读与 coverage 口径换
# **蓝紫花轴**主读数〔iris 花色 B 通道主导——coverage-iris.mjs 天空护栏经空帧采样
# 换装，硬编码 bl−r 护栏会误剔蓝紫花〕；**近帧 1.5m = 朵级细读位**〔超近帧协议
# > near(1m)+丛半径(0.25m)=1.25m 满足——irisStage 模块头「<1.5m 帧不拍」执规〕
# ；3c 预验帧命名带 3c- 前缀——Step 4 正式帧另拍）。
# 用法：bash t0151-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t015/015.1"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__iris" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__iris not ready"; exit 1; }

# 空场（M3 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__iris.mount()" >/dev/null
ab eval "window.__iris.view()" >/dev/null
ab eval "window.__iris.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M3 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__iris.mount(); window.__iris.freezeTime(); window.__iris.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__iris.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__iris.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——双帧差分减数项：净蓝紫轴 = default − foliage）
ab eval "window.__iris.mount({ preset: \"foliage\" }); window.__iris.freezeTime(); window.__iris.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__iris.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__iris.unmount()" >/dev/null

# 双卡并排（A default 盛花蓝紫花簇 ∥ B foliage 纯叶黄绿丛——总面互异型双卡）
ab eval "window.__iris.mountCards(); window.__iris.freezeTime(); window.__iris.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-1p6m.png" >/dev/null
ab eval "window.__iris.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__iris.unmount()" >/dev/null

# 8 槽全景（herb 首例 8 槽横读——4×2 网格 4m 档）
ab eval "window.__iris.mountSlots(); window.__iris.freezeTime(); window.__iris.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots-4m.png" >/dev/null
ab eval "window.__iris.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__iris.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口）
ab eval "window.__iris.mountLevels(); window.__iris.freezeTime(); window.__iris.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels-3m.png" >/dev/null
ab eval "window.__iris.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__iris.unmount()" >/dev/null

# 朵级判读近帧 1.5m（default ∥ foliage 双帧——超近帧协议 1.5 > 1.25 满足；朵级
# 三层花被 @1.5m ≈130px 可辨〔irisStage 模块头判读位记档〕；<1.5m 不拍）
for preset in default foliage; do
  ab eval "window.__iris.mount({ preset: \"$preset\" }); window.__iris.freezeTime(); window.__iris.view({ distance: 1.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-1p5m-$preset.png" >/dev/null
  ab eval "window.__iris.unmount()" >/dev/null
done

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；3b GLSL 活体验证收口面）
ab eval "window.__iris.mount(); window.__iris.freezeTime(); window.__iris.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__iris.turntable(0); window.__iris.view({ distance: 3, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__iris.view({ distance: 3, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__iris.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
