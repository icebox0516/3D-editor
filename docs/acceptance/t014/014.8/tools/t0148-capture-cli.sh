#!/usr/bin/env bash
# T014.8 出图驱动（agent-browser CLI 通道——t0147-capture-cli.sh 逐行镜像派生：
# __rhododendron→__camellia + OUT 014.8 + 机位距离档换山茶 M14 实数〔view 14 /
# viewCards 7 / viewSlots 16 / viewLevels 10 / 近帧 3m/2m——Stage 常量〕；
# IAB tab.screenshot() 存在捕获滞后竞态〔014.6 记档〕，本脚本用 agent-browser CDP
# 截图；判读与 coverage 口径不变。用法：bash t0148-capture-cli.sh
# （须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t014/014.8"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__camellia" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__camellia not ready"; exit 1; }

# 空场（M14 主方位先定再卸）
ab eval "window.__camellia.mount()" >/dev/null
ab eval "window.__camellia.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/empty.png" >/dev/null

# baseline default（M14 基线——像素量化帧）
ab eval "window.__camellia.mount(); window.__camellia.freezeTime(); window.__camellia.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline.png" >/dev/null
ab eval "window.__camellia.stats()" --json > "$OUT/tools/stats-default.json"
ab eval "window.__camellia.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧）
ab eval "window.__camellia.mount({ preset: \"foliage\" }); window.__camellia.freezeTime(); window.__camellia.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline-foliage.png" >/dev/null
ab eval "window.__camellia.stats()" --json > "$OUT/tools/stats-foliage.json"
ab eval "window.__camellia.unmount()" >/dev/null

# 双卡并排（A default 盛花 ∥ B foliage 无花）
ab eval "window.__camellia.mountCards(); window.__camellia.freezeTime(); window.__camellia.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/cards-7m.png" >/dev/null
ab eval "window.__camellia.stats()" --json > "$OUT/tools/stats-cards.json"
ab eval "window.__camellia.unmount()" >/dev/null

# 8 槽全景
ab eval "window.__camellia.mountSlots(); window.__camellia.freezeTime(); window.__camellia.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/slots-16m.png" >/dev/null
ab eval "window.__camellia.stats()" --json > "$OUT/tools/stats-slots.json"
ab eval "window.__camellia.unmount()" >/dev/null

# 三档
ab eval "window.__camellia.mountLevels(); window.__camellia.freezeTime(); window.__camellia.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/levels-10m.png" >/dev/null
ab eval "window.__camellia.stats()" --json > "$OUT/tools/stats-levels.json"
ab eval "window.__camellia.unmount()" >/dev/null

# 近帧 3m 双卡（朵级大花判读位——族内最大花档 @3m 全辨）
ab eval "window.__camellia.mount(); window.__camellia.freezeTime(); window.__camellia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-3m.png" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null
ab eval "window.__camellia.mount({ preset: \"foliage\" }); window.__camellia.freezeTime(); window.__camellia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-foliage-3m.png" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null

# 近帧 2m（单瓣六瓣/蕊环连杯/苞萼/单叶锯齿/皮两段判读位）
ab eval "window.__camellia.mount(); window.__camellia.freezeTime(); window.__camellia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-2m.png" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null

# 转台遍历（console 四段 GLSL 冒烟：两卡程序 + 三档 + 影 pass 深度链）
ab eval "window.__camellia.mount(); window.__camellia.turntable(0.3)" >/dev/null
ab wait 3000
ab eval "window.__camellia.turntable(0); window.__camellia.mount({ preset: \"foliage\" }); window.__camellia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__camellia.turntable(0); window.__camellia.mountCards(); window.__camellia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__camellia.turntable(0); window.__camellia.mountSlots(); window.__camellia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__camellia.turntable(0); window.__camellia.mountLevels(); window.__camellia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__camellia.turntable(0); window.__camellia.dispose()" >/dev/null
ab wait 500

# console / 页面错误回读（零错误零警告判据）
ab console > "$OUT/tools/console-dump.txt" 2>&1 || true
ab errors > "$OUT/tools/errors-dump.txt" 2>&1 || true
echo "capture done"
