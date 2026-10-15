#!/usr/bin/env bash
# T014.9 出图驱动（agent-browser CLI 通道——t0148-capture-cli.sh 逐行镜像派生：
# __camellia→__cercis + OUT 014.9 + 机位距离档换紫荆 M14 档实数〔view 17 /
# viewCards 10 / viewSlots 20 / viewLevels 12 / 近帧 3m/2m——Stage 常量〕；
# 判读与 coverage 口径不变〔紫红花轴主读数——白端伪影不入花读数〕。
# 用法：bash t0149-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t014/014.9"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__cercis" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__cercis not ready"; exit 1; }

# 空场（M14 档主方位先定再卸）
ab eval "window.__cercis.mount()" >/dev/null
ab eval "window.__cercis.view({ distance: 17, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__cercis.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/empty.png" >/dev/null

# baseline default（M14 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__cercis.mount(); window.__cercis.freezeTime(); window.__cercis.view({ distance: 17, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline.png" >/dev/null
ab eval "window.__cercis.stats()" --json > "$OUT/tools/stats-default.json"
ab eval "window.__cercis.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧）
ab eval "window.__cercis.mount({ preset: \"foliage\" }); window.__cercis.freezeTime(); window.__cercis.view({ distance: 17, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline-foliage.png" >/dev/null
ab eval "window.__cercis.stats()" --json > "$OUT/tools/stats-foliage.json"
ab eval "window.__cercis.unmount()" >/dev/null

# 双卡并排（A default 裸枝满花 ∥ B foliage 无花）
ab eval "window.__cercis.mountCards(); window.__cercis.freezeTime(); window.__cercis.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/cards-10m.png" >/dev/null
ab eval "window.__cercis.stats()" --json > "$OUT/tools/stats-cards.json"
ab eval "window.__cercis.unmount()" >/dev/null

# 8 槽全景
ab eval "window.__cercis.mountSlots(); window.__cercis.freezeTime(); window.__cercis.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/slots-20m.png" >/dev/null
ab eval "window.__cercis.stats()" --json > "$OUT/tools/stats-slots.json"
ab eval "window.__cercis.unmount()" >/dev/null

# 三档
ab eval "window.__cercis.mountLevels(); window.__cercis.freezeTime(); window.__cercis.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/levels-12m.png" >/dev/null
ab eval "window.__cercis.stats()" --json > "$OUT/tools/stats-levels.json"
ab eval "window.__cercis.unmount()" >/dev/null

# 近帧 3m 双卡（干生束簇中距判读位）
ab eval "window.__cercis.mount(); window.__cercis.freezeTime(); window.__cercis.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-3m.png" >/dev/null
ab eval "window.__cercis.unmount()" >/dev/null
ab eval "window.__cercis.mount({ preset: \"foliage\" }); window.__cercis.freezeTime(); window.__cercis.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-foliage-3m.png" >/dev/null
ab eval "window.__cercis.unmount()" >/dev/null

# 近帧 2m（束簇五要素判读位：束簇成组性/紫红花色/干生贴枝位/反向梯度/老干灰白皮背景）
ab eval "window.__cercis.mount(); window.__cercis.freezeTime(); window.__cercis.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-2m.png" >/dev/null
ab eval "window.__cercis.unmount()" >/dev/null

# 转台遍历（console 四段 GLSL 冒烟：两卡程序 + 三档 + 影 pass 深度链）
ab eval "window.__cercis.mount(); window.__cercis.turntable(0.3)" >/dev/null
ab wait 3000
ab eval "window.__cercis.turntable(0); window.__cercis.mount({ preset: \"foliage\" }); window.__cercis.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__cercis.turntable(0); window.__cercis.mountCards(); window.__cercis.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__cercis.turntable(0); window.__cercis.mountSlots(); window.__cercis.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__cercis.turntable(0); window.__cercis.mountLevels(); window.__cercis.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__cercis.turntable(0); window.__cercis.dispose()" >/dev/null
ab wait 500

# console / 页面错误回读（零错误零警告判据）
ab console > "$OUT/tools/console-dump.txt" 2>&1 || true
ab errors > "$OUT/tools/errors-dump.txt" 2>&1 || true
echo "capture done"
