#!/usr/bin/env bash
# T014.10R Step 3b-2 复测驱动（四资产铺开后五资产同会话复验——各拍 default ∥ foliage
# 主判读机位 + cardsdiff 花轴读数帧；gardenia M8 7m / rosa M8 8m / rhododendron M8 8m /
# hibiscus M14 14m / camellia M14 14m——各 Stage VIEW_DISTANCE 主判读机位；camellia
# 红轴重拉为判读重点〔014.8 红轴 16k px 地面伪影对照——真花 = 花卡投影带内聚类〕；
# VLM 通道故障中——像素量化为准、帧留档）。帧落 docs/acceptance/t014/014.10/
#（step3b2- 前缀——不碰 step3b1 与历史在档帧）。
# 用法：bash step3b2-recapture.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t014/014.10"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true
for i in $(seq 1 40); do
  ok=$(ab eval "['__gardenia','__rosa','__rhododendron','__hibiscus','__camellia'].every(function(k){return typeof window[k]==='object'})" | tr -d '"')
  [ "$ok" = "true" ] && break
  sleep 1
done
[ "$ok" = "true" ] || { echo "species handles not ready"; exit 1; }

# 金丝雀（主视口 canvas ≈ 1292×712 才可信——错绑小地图即弃用）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>({w:c.width,h:c.height,cw:c.clientWidth,ch:c.clientHeight})).sort((a,b)=>b.w*b.h-a.w*a.h))" --json > "$OUT/tools/step3b2-canary.json"

# 清场核验：五资产 cache key 产品态（预期 gardenia/rosa +dither+fat+warm；三资产 +dither+fat）
for sp in gardenia rosa rhododendron hibiscus camellia; do
  K=$(ab eval "window['__${sp}'].mount(); window['__${sp}'].unmount(); window['__${sp}'].mount(); (function(){var m=null;window.__envProbe.scene.traverse(function(n){if(!m&&n.isMesh&&n.geometry&&n.geometry.attributes&&n.geometry.attributes.aLeafRand&&n.geometry.attributes.aLeafRand.array.some(function(v){return v>0}))m=n;});var mats=Array.isArray(m.material)?m.material:[m.material];var k='';for(var i=0;i<mats.length;i++){if(mats[i].customProgramCacheKey&&mats[i].customProgramCacheKey().indexOf('canopy')>=0&&mats[i].customProgramCacheKey().indexOf('depth')<0)k=mats[i].customProgramCacheKey();}return k;})()" | tr -d '"')
  echo "$sp canopy cache key: $K"
  case "$K" in *petviz*|*magenta*|*rawalpha*) echo "PROBE RESIDUE: $K"; exit 1;; esac
  case "$K" in *+fat*) ;; *) echo "UNEXPECTED KEY (no +fat): $K"; exit 1;; esac
  ab eval "window['__${sp}'].unmount()" >/dev/null
done

# day 预设固定灯光（产品路径钉死）
ab eval "window.__envProbe.setPreset('day')" >/dev/null

# ── 五资产主判读机位 default ∥ foliage 双帧 ──────────────────────────────────
shoot() { # <species> <distance>
  local sp=$1 dist=$2
  ab eval "window['__${sp}'].unmount()" >/dev/null
  ab wait 600
  ab eval "window['__${sp}'].mount(); window['__${sp}'].freezeTime(); window['__${sp}'].view({ distance: ${dist}, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/step3b2-${sp}-default.png" >/dev/null
  ab eval "window['__${sp}'].unmount()" >/dev/null
  ab eval "window['__${sp}'].mount({ preset: \"foliage\" }); window['__${sp}'].freezeTime(); window['__${sp}'].view({ distance: ${dist}, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/step3b2-${sp}-foliage.png" >/dev/null
  ab eval "window['__${sp}'].unmount()" >/dev/null
}

shoot gardenia 7
shoot rosa 8
shoot rhododendron 8
shoot hibiscus 14
shoot camellia 14

# ── cardsdiff 花轴读数（五对——红/紫/warm 三支 + 行带聚类）────────────────────
for sp in gardenia rosa rhododendron hibiscus camellia; do
  node "$OUT/tools/step3b2-cardsdiff.mjs" "$OUT/step3b2-${sp}-default.png" "$OUT/step3b2-${sp}-foliage.png" "$sp" > "$OUT/tools/step3b2-cardsdiff-${sp}.json"
done

# ── 转台 GLSL 冒烟（五资产 default/foliage 两段——console 判据承载）────────────
for sp in gardenia rosa rhododendron hibiscus camellia; do
  ab eval "window['__${sp}'].mount(); window['__${sp}'].turntable(0.3)" >/dev/null
  ab wait 1200
  ab eval "window['__${sp}'].turntable(0); window['__${sp}'].unmount(); window['__${sp}'].mount({ preset: \"foliage\" }); window['__${sp}'].turntable(0.3)" >/dev/null
  ab wait 1000
  ab eval "window['__${sp}'].turntable(0); window['__${sp}'].unmount()" >/dev/null
done

# console / 页面错误回读（零错误零警告判据）
ab console > "$OUT/tools/step3b2-console-dump.txt" 2>&1 || true
ab errors > "$OUT/tools/step3b2-errors-dump.txt" 2>&1 || true
echo "step3b2 recapture done"
