#!/usr/bin/env bash
# T014.7 出图驱动（agent-browser CLI 通道——t0146-capture-cli.sh 逐行镜像派生：
# __rosa→__rhododendron + OUT 014.7 + 机位距离档换杜鹃实数〔viewSlots 12 / 其余
# 同档〕；IAB tab.screenshot() 存在捕获滞后竞态〔014.6 记档〕，本脚本用
# agent-browser CDP 截图；判读与 coverage 口径不变。用法：bash t0147-capture-cli.sh
# （须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t014/014.7"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__rhododendron" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__rhododendron not ready"; exit 1; }

# 空场（M8 主方位先定再卸）
ab eval "window.__rhododendron.mount()" >/dev/null
ab eval "window.__rhododendron.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__rhododendron.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/empty.png" >/dev/null

# baseline default（M8 基线）
ab eval "window.__rhododendron.mount(); window.__rhododendron.freezeTime(); window.__rhododendron.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline.png" >/dev/null
ab eval "window.__rhododendron.stats()" --json > "$OUT/tools/stats-default.json"
ab eval "window.__rhododendron.unmount()" >/dev/null

# baseline foliage
ab eval "window.__rhododendron.mount({ preset: \"foliage\" }); window.__rhododendron.freezeTime(); window.__rhododendron.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline-foliage.png" >/dev/null
ab eval "window.__rhododendron.stats()" --json > "$OUT/tools/stats-foliage.json"
ab eval "window.__rhododendron.unmount()" >/dev/null

# 双卡并排
ab eval "window.__rhododendron.mountCards(); window.__rhododendron.freezeTime(); window.__rhododendron.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/cards-5m.png" >/dev/null
ab eval "window.__rhododendron.stats()" --json > "$OUT/tools/stats-cards.json"
ab eval "window.__rhododendron.unmount()" >/dev/null

# 8 槽全景
ab eval "window.__rhododendron.mountSlots(); window.__rhododendron.freezeTime(); window.__rhododendron.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/slots-12m.png" >/dev/null
ab eval "window.__rhododendron.stats()" --json > "$OUT/tools/stats-slots.json"
ab eval "window.__rhododendron.unmount()" >/dev/null

# 三档
ab eval "window.__rhododendron.mountLevels(); window.__rhododendron.freezeTime(); window.__rhododendron.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/levels-9m.png" >/dev/null
ab eval "window.__rhododendron.stats()" --json > "$OUT/tools/stats-levels.json"
ab eval "window.__rhododendron.unmount()" >/dev/null

# 近帧 3m 双卡
ab eval "window.__rhododendron.mount(); window.__rhododendron.freezeTime(); window.__rhododendron.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-3m.png" >/dev/null
ab eval "window.__rhododendron.unmount()" >/dev/null
ab eval "window.__rhododendron.mount({ preset: \"foliage\" }); window.__rhododendron.freezeTime(); window.__rhododendron.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-foliage-3m.png" >/dev/null
ab eval "window.__rhododendron.unmount()" >/dev/null

# 近帧 2m
ab eval "window.__rhododendron.mount(); window.__rhododendron.freezeTime(); window.__rhododendron.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-2m.png" >/dev/null
ab eval "window.__rhododendron.unmount()" >/dev/null

# 转台遍历（console 四段 GLSL 冒烟：两卡程序 + 三档 + 影 pass 深度链）
ab eval "window.__rhododendron.mount(); window.__rhododendron.turntable(0.3)" >/dev/null
ab wait 3000
ab eval "window.__rhododendron.turntable(0); window.__rhododendron.mount({ preset: \"foliage\" }); window.__rhododendron.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__rhododendron.turntable(0); window.__rhododendron.mountCards(); window.__rhododendron.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__rhododendron.turntable(0); window.__rhododendron.mountSlots(); window.__rhododendron.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__rhododendron.turntable(0); window.__rhododendron.mountLevels(); window.__rhododendron.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__rhododendron.turntable(0); window.__rhododendron.dispose()" >/dev/null
ab wait 500

# console / 页面错误回读（零错误零警告判据）
ab console > "$OUT/tools/console-dump.txt" 2>&1 || true
ab errors > "$OUT/tools/errors-dump.txt" 2>&1 || true
echo "capture done"
