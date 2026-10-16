#!/usr/bin/env bash
# T014.10 复验轮 Phase B 出图驱动（修复守卫后像素复验——四机位基线帧组 + console 冒烟；
# t01410-capture-cli.sh 同通道派生，仅重拍白花判定相关帧组：M8 / 3m / 2m / 顶视 80°）。
# 帧命名沿用 README 帧清单（覆盖写入 docs/acceptance/t014/014.10/ 帧位）。
# 用法：bash t01410-recapture.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t014/014.10"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true
for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__gardenia" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__gardenia not ready"; exit 1; }

# 金丝雀（复验轮复跑——主视口 canvas ≈ 主视口才可信）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>({w:c.width,h:c.height,cw:c.clientWidth,ch:c.clientHeight})).sort((a,b)=>b.w*b.h-a.w*a.h))" --json > "$OUT/tools/canary-recapture.json"

# 清场核验：petviz 残留检查（缓存键不得含探针标记）
K=$(ab eval "window.__gardenia.mount(); window.__gardenia.unmount(); window.__gardenia.mount(); (function(){let m=null;window.__envProbe.scene.traverse(function(n){if(!m&&n.isMesh&&n.geometry&&n.geometry.attributes&&n.geometry.attributes.aLeafRand&&n.geometry.attributes.aLeafRand.array.some(function(v){return v>0}))m=n;});return (Array.isArray(m.material)?m.material:[m.material])[1].customProgramCacheKey();})()" | tr -d '"')
echo "canopy cache key: $K"
case "$K" in *petviz*|*magenta*|*rawalpha*) echo "PROBE RESIDUE: $K"; exit 1;; esac

# day 预设固定灯光（产品路径钉死）
ab eval "window.__envProbe.setPreset('day')" >/dev/null

# ── M8 组（7/35/8）───────────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline.png" >/dev/null
ab eval "window.__gardenia.stats()" --json > "$OUT/tools/stats-default-recapture.json"
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 3m 近帧组（3/35/8）───────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-3m-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-3m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-foliage-3m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 2m 超近帧组（2/35/4）─────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-2m-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-2m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-2m-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 顶视组（2.5/35/80）───────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 2.5, azimuthDeg: 35, elevationDeg: 80 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/probe-topdown-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2.5, azimuthDeg: 35, elevationDeg: 80 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/probe-topdown.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2.5, azimuthDeg: 35, elevationDeg: 80 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/probe-topdown-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 转台五段 GLSL 冒烟（console 判据承载）────────────────────────────────────
ab eval "window.__gardenia.mount(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 3000
ab eval "window.__gardenia.turntable(0); window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.mountCards(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.mountSlots(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.mountLevels(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.dispose()" >/dev/null
ab wait 500

# console / 页面错误回读（复验轮——零错误零警告判据）
ab console > "$OUT/tools/console-dump-recapture.txt" 2>&1 || true
ab errors > "$OUT/tools/errors-dump-recapture.txt" 2>&1 || true
echo "recapture done"
