#!/usr/bin/env bash
# T014.10R Step 4 白花身份轴终判补拍（park-shader-agent · 轻量取证——零 src 改动）：
# ①顶视 80° 疑点帧补拍（gardenia 2.5m/35°/80° default ∥ foliage 双帧——判读表疑点位，
#   原「顶视净白差 36px」为修复前数据）②crownBlossom 远读复验 M8 帧组（7/35/8——
#   014.10 遗留观察项③）③3m 近帧（VLM 主判读帧）④rosa M8 default（白端 warm 目检帧）。
# step3b1/3b2-recapture.sh 同通道派生（near 协议已回补口径）。帧落
# docs/acceptance/t014/014.10/（step4- 前缀——不碰历史在档帧）。
# 用法：bash step4-recapture.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t014/014.10"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true
for i in $(seq 1 40); do
  ok=$(ab eval "['__gardenia','__rosa'].every(function(k){return typeof window[k]==='object'})" | tr -d '"')
  [ "$ok" = "true" ] && break
  sleep 1
done
[ "$ok" = "true" ] || { echo "species handles not ready"; exit 1; }

# 金丝雀（主视口 canvas ≈ 1292×712 才可信——错绑小地图即弃用）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>({w:c.width,h:c.height,cw:c.clientWidth,ch:c.clientHeight})).sort((a,b)=>b.w*b.h-a.w*a.h))" --json > "$OUT/tools/step4-canary.json"

# 清场核验：cache key 产品态（修复后预期 gardenia/rosa 均 canopy+dither+fat+warm）
for sp in gardenia rosa; do
  K=$(ab eval "window['__${sp}'].mount(); window['__${sp}'].unmount(); window['__${sp}'].mount(); (function(){var m=null;window.__envProbe.scene.traverse(function(n){if(!m&&n.isMesh&&n.geometry&&n.geometry.attributes&&n.geometry.attributes.aLeafRand&&n.geometry.attributes.aLeafRand.array.some(function(v){return v>0}))m=n;});var mats=Array.isArray(m.material)?m.material:[m.material];var k='';for(var i=0;i<mats.length;i++){if(mats[i].customProgramCacheKey&&mats[i].customProgramCacheKey().indexOf('canopy')>=0&&mats[i].customProgramCacheKey().indexOf('depth')<0)k=mats[i].customProgramCacheKey();}return k;})()" | tr -d '"')
  echo "$sp canopy cache key: $K"
  case "$K" in *petviz*|*magenta*|*rawalpha*) echo "PROBE RESIDUE: $K"; exit 1;; esac
  case "$K" in *+warm*) ;; *) echo "UNEXPECTED KEY (no +warm): $K"; exit 1;; esac
  ab eval "window['__${sp}'].unmount()" >/dev/null
done

# day 预设固定灯光（产品路径钉死）
ab eval "window.__envProbe.setPreset('day')" >/dev/null

# ── M8 组（7/35/8）——crownBlossom 远读复验帧 ───────────────────────────────
ab eval "window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step4-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step4-baseline.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step4-baseline-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 顶视 80° 组（2.5/35/80）——疑点帧补拍（花面投影最大化位）──────────────────
ab eval "window.__gardenia.view({ distance: 2.5, azimuthDeg: 35, elevationDeg: 80 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step4-topdown-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2.5, azimuthDeg: 35, elevationDeg: 80 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step4-topdown.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2.5, azimuthDeg: 35, elevationDeg: 80 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step4-topdown-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 3m 近帧（3/35/8）——VLM 朵级判读主帧（default 单帧）──────────────────────
ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step4-near-3m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── rosa M8 default（8/35/8）——白稀端 warm 目检帧 ───────────────────────────
ab eval "window.__rosa.mount(); window.__rosa.freezeTime(); window.__rosa.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step4-rosa-m8-default.png" >/dev/null
ab eval "window.__rosa.unmount()" >/dev/null

# ── 转台 GLSL 冒烟（console 判据承载——gardenia default/foliage + rosa default）──
ab eval "window.__gardenia.mount(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 1200
ab eval "window.__gardenia.turntable(0); window.__gardenia.unmount(); window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 1000
ab eval "window.__gardenia.turntable(0); window.__gardenia.unmount()" >/dev/null
ab eval "window.__rosa.mount(); window.__rosa.turntable(0.3)" >/dev/null
ab wait 1000
ab eval "window.__rosa.turntable(0); window.__rosa.unmount()" >/dev/null

# console / 页面错误回读（零错误零警告判据）
ab console > "$OUT/tools/step4-console-dump.txt" 2>&1 || true
ab errors > "$OUT/tools/step4-errors-dump.txt" 2>&1 || true
echo "step4 recapture done"
