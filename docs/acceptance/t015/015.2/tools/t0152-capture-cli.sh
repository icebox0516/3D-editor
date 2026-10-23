#!/usr/bin/env bash
# T015.2 出图驱动（agent-browser CLI 通道——t0151-capture-cli.sh 逐行镜像派生：
# __iris→__hemerocallis + OUT 015.2 + 机位距离档换萱草 **M8 灌木档消费实数**〔view 7 /
# viewCards 2 / viewSlots 4.5 / viewLevels 3.5——Stage 常量缺省即档〕；判读与 coverage
# 口径换**橙红花轴**主读数〔hemerocallis 花色 R 通道主导——coverage-hemerocallis.mjs
# skyRef 空帧采样护栏沿用 iris 教程，信号窗 r−b≥30 ∧ r−g≥30〕；**近帧 1.5m = 朵级
# 细读位**〔超近帧协议 > near(1m)+丛半径(0.44m) 满足——hemerocallisStage 模块头
# 「<1.5m 帧不拍」执规——皱波缘/瓣端反曲/管基漏斗 @1.5m ≈130px 可辨〕；3c 预验帧
# 命名带 3c- 前缀——Step 4 正式帧另拍）。
# 用法：bash t0152-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t015/015.2"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__hemerocallis" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__hemerocallis not ready"; exit 1; }

# 空场（M8 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__hemerocallis.mount()" >/dev/null
ab eval "window.__hemerocallis.view()" >/dev/null
ab eval "window.__hemerocallis.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M8 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__hemerocallis.mount(); window.__hemerocallis.freezeTime(); window.__hemerocallis.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__hemerocallis.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__hemerocallis.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——双帧差分减数项：净橙红轴 = default − foliage）
ab eval "window.__hemerocallis.mount({ preset: \"foliage\" }); window.__hemerocallis.freezeTime(); window.__hemerocallis.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__hemerocallis.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__hemerocallis.unmount()" >/dev/null

# 双卡并排（A default 盛花橙红高葶 ∥ B foliage 纯叶亮绿丛——总面互异型双卡）
ab eval "window.__hemerocallis.mountCards(); window.__hemerocallis.freezeTime(); window.__hemerocallis.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-2m.png" >/dev/null
ab eval "window.__hemerocallis.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__hemerocallis.unmount()" >/dev/null

# 8 槽全景（herb 第二例 8 槽横读——4×2 网格 4.5m 档）
ab eval "window.__hemerocallis.mountSlots(); window.__hemerocallis.freezeTime(); window.__hemerocallis.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots-4p5m.png" >/dev/null
ab eval "window.__hemerocallis.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__hemerocallis.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口）
ab eval "window.__hemerocallis.mountLevels(); window.__hemerocallis.freezeTime(); window.__hemerocallis.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels-3p5m.png" >/dev/null
ab eval "window.__hemerocallis.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__hemerocallis.unmount()" >/dev/null

# 朵级判读近帧 1.5m（default ∥ foliage 双帧——超近帧协议 1.5 > 1.44 满足；朵级
# 漏斗花被 @1.5m ≈130px 可辨〔hemerocallisStage 模块头判读位记档〕；<1.5m 不拍）
for preset in default foliage; do
  ab eval "window.__hemerocallis.mount({ preset: \"$preset\" }); window.__hemerocallis.freezeTime(); window.__hemerocallis.view({ distance: 1.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-1p5m-$preset.png" >/dev/null
  ab eval "window.__hemerocallis.unmount()" >/dev/null
done

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；3b GLSL 活体验证收口面）
ab eval "window.__hemerocallis.mount(); window.__hemerocallis.freezeTime(); window.__hemerocallis.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__hemerocallis.turntable(0); window.__hemerocallis.view({ distance: 7, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__hemerocallis.view({ distance: 7, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__hemerocallis.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
