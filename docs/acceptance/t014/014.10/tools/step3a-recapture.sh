#!/usr/bin/env bash
# T014.10R Step 3a 复测驱动（a_symclamp 花域 A2C fwidth 侵蚀补偿后像素复验——
# 三机位 default ∥ foliage 双帧 + camellia M14 对照 + 18cm 真 hug 瓣缘帧 + console 冒烟；
# step2-recapture.sh 同通道派生，hug 段先降 OrbitControls minDistance 0.05 拍后恢复 2.0
# ——复验轮 1 协议勘误的修正口径）。
# 帧落 docs/acceptance/t014/014.10/（step3a- 前缀——不碰 step2 与历史在档帧）。
# 用法：bash step3a-recapture.sh（须先起 dev server :5173）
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
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>({w:c.width,h:c.height,cw:c.clientWidth,ch:c.clientHeight})).sort((a,b)=>b.w*b.h-a.w*a.h))" --json > "$OUT/tools/step3a-canary.json"

# 清场核验：探针残留检查 + 产品键确认（a_symclamp 后预期 gardenia:canopy+dither+fat）
K=$(ab eval "window.__gardenia.mount(); window.__gardenia.unmount(); window.__gardenia.mount(); (function(){let m=null;window.__envProbe.scene.traverse(function(n){if(!m&&n.isMesh&&n.geometry&&n.geometry.attributes&&n.geometry.attributes.aLeafRand&&n.geometry.attributes.aLeafRand.array.some(function(v){return v>0}))m=n;});return (Array.isArray(m.material)?m.material:[m.material])[1].customProgramCacheKey();})()" | tr -d '"')
echo "canopy cache key: $K"
case "$K" in *petviz*|*magenta*|*rawalpha*) echo "PROBE RESIDUE: $K"; exit 1;; esac
case "$K" in *+fat*) ;; *) echo "UNEXPECTED KEY (no +fat): $K"; exit 1;; esac

# day 预设固定灯光（产品路径钉死）
ab eval "window.__envProbe.setPreset('day')" >/dev/null

# ── M8 组（7/35/8）───────────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-baseline.png" >/dev/null
ab eval "window.__gardenia.stats()" --json > "$OUT/tools/step3a-stats-default.json"
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-baseline-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 3m 近帧组（3/35/8）───────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-near-3m-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-near-3m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-near-3m-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 2m 超近帧组（2/35/4）─────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-near-2m-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-near-2m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-near-2m-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 18cm 真 hug 瓣缘帧（minDistance 临时降 0.05 → hug.js 正对花卡定位 → 拍 → 恢复 2.0；
#    瓣缘质量目检帧——对称窗钳位只作用 w>1 远距亚像素花，近景 w≈0.17 不触钳）────────
ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__envProbe.controls.minDistance = 0.05" >/dev/null
ab wait 500
HUG=$(cat "$OUT/tools/flower-probes/hug.js")
ab eval "$HUG" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-hug-card1-18cm.png" >/dev/null
ab eval "window.__envProbe.controls.minDistance = 2.0; window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── camellia M14 对照帧（14/35/8——未修资产零变化核验；与 step2/历史帧 diff 判据
#    在读数步执行）─────────────────────────────────────────────────────────────
ab eval "window.__camellia.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-camellia.png" >/dev/null

ab eval "window.__camellia.mount(); window.__camellia.freezeTime(); window.__camellia.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3a-camellia-mounted.png" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null

# ── 转台 GLSL 冒烟（console 判据承载——default / foliage 两段）────────────────
ab eval "window.__gardenia.mount(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2500
ab eval "window.__gardenia.turntable(0); window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.dispose()" >/dev/null
ab wait 500

# console / 页面错误回读（零错误零警告判据）
ab console > "$OUT/tools/step3a-console-dump.txt" 2>&1 || true
ab errors > "$OUT/tools/step3a-errors-dump.txt" 2>&1 || true
echo "step3a recapture done"
