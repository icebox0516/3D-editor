#!/usr/bin/env bash
# T014.10R Step 2 复测驱动（单朵卡心锚定修复后像素复验——三机位 default ∥ foliage
# 双帧 + camellia M14 对照帧 + console 冒烟；t01410-recapture.sh 同通道派生）。
# 帧落 docs/acceptance/t014/014.10/（step2- 前缀——覆盖写本步帧位，不碰历史在档帧）。
# 用法：bash step2-recapture.sh（须先起 dev server :5173）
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
c=$(ab eval "typeof window.__camellia" | tr -d '"')
[ "$c" = "object" ] || { echo "__camellia not ready"; exit 1; }

# 金丝雀（主视口 canvas ≈ 1292×712 才可信——错绑小地图即弃用）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>({w:c.width,h:c.height,cw:c.clientWidth,ch:c.clientHeight})).sort((a,b)=>b.w*b.h-a.w*b.h))" --json > "$OUT/tools/step2-canary.json"

# 清场核验：探针残留检查（缓存键不得含探针标记）
K=$(ab eval "window.__gardenia.mount(); window.__gardenia.unmount(); window.__gardenia.mount(); (function(){let m=null;window.__envProbe.scene.traverse(function(n){if(!m&&n.isMesh&&n.geometry&&n.geometry.attributes&&n.geometry.attributes.aLeafRand&&n.geometry.attributes.aLeafRand.array.some(function(v){return v>0}))m=n;});return (Array.isArray(m.material)?m.material:[m.material])[1].customProgramCacheKey();})()" | tr -d '"')
echo "canopy cache key: $K"
case "$K" in *petviz*|*magenta*|*rawalpha*) echo "PROBE RESIDUE: $K"; exit 1;; esac

# day 预设固定灯光（产品路径钉死）
ab eval "window.__envProbe.setPreset('day')" >/dev/null

# ── M8 组（7/35/8）───────────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-baseline.png" >/dev/null
ab eval "window.__gardenia.stats()" --json > "$OUT/tools/step2-stats-default.json"
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-baseline-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 3m 近帧组（3/35/8）───────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-near-3m-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-near-3m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-near-3m-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 2m 超近帧组（2/35/4）─────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-near-2m-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-near-2m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-near-2m-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── camellia M14 对照帧（14/35/8——未修资产零变化核验；历史帧 probe-camellia.png
#    逐位 diff 判据在 step2 后续像素读数中执行）────────────────────────────────
ab eval "window.__camellia.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-camellia.png" >/dev/null

ab eval "window.__camellia.mount(); window.__camellia.freezeTime(); window.__camellia.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step2-camellia-mounted.png" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null

# ── 转台 GLSL 冒烟（console 判据承载——default / foliage 两段）────────────────
ab eval "window.__gardenia.mount(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2500
ab eval "window.__gardenia.turntable(0); window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.dispose()" >/dev/null
ab wait 500

# console / 页面错误回读（零错误零警告判据）
ab console > "$OUT/tools/step2-console-dump.txt" 2>&1 || true
ab errors > "$OUT/tools/step2-errors-dump.txt" 2>&1 || true
echo "step2 recapture done"
