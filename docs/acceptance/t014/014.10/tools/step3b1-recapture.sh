#!/usr/bin/env bash
# T014.10R Step 3b-1 复测驱动（白瓣蜡质短波吸收后像素复验——三机位 default ∥ foliage
# 同会话双帧〔foliage 基线同会话重拍——Step 3a 跨会话漂移 63→16 教训〕+ 18cm 真 hug
# 卡 1/卡 2 瓣缘帧 + camellia M14 对照 + console 冒烟；step3a-recapture.sh 同通道派生，
# hug 段先降 OrbitControls minDistance 0.05 拍后恢复 2.0——复验轮 1 协议勘误口径）。
# 帧落 docs/acceptance/t014/014.10/（step3b1- 前缀——不碰 step3a 与历史在档帧）。
# 用法：bash step3b1-recapture.sh（须先起 dev server :5173）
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
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>({w:c.width,h:c.height,cw:c.clientWidth,ch:c.clientHeight})).sort((a,b)=>b.w*b.h-a.w*a.h))" --json > "$OUT/tools/step3b1-canary.json"

# 清场核验：探针残留检查 + 产品键确认（短波吸收后预期 gardenia:canopy+dither+fat+warm）
K=$(ab eval "window.__gardenia.mount(); window.__gardenia.unmount(); window.__gardenia.mount(); (function(){let m=null;window.__envProbe.scene.traverse(function(n){if(!m&&n.isMesh&&n.geometry&&n.geometry.attributes&&n.geometry.attributes.aLeafRand&&n.geometry.attributes.aLeafRand.array.some(function(v){return v>0}))m=n;});return (Array.isArray(m.material)?m.material:[m.material])[1].customProgramCacheKey();})()" | tr -d '"')
echo "canopy cache key: $K"
case "$K" in *petviz*|*magenta*|*rawalpha*) echo "PROBE RESIDUE: $K"; exit 1;; esac
case "$K" in *+warm*) ;; *) echo "UNEXPECTED KEY (no +warm): $K"; exit 1;; esac

# day 预设固定灯光（产品路径钉死）
ab eval "window.__envProbe.setPreset('day')" >/dev/null

# ── M8 组（7/35/8）───────────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-baseline.png" >/dev/null
ab eval "window.__gardenia.stats()" --json > "$OUT/tools/step3b1-stats-default.json"
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-baseline-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 3m 近帧组（3/35/8）───────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-near-3m-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-near-3m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-near-3m-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 2m 超近帧组（2/35/4）─────────────────────────────────────────────────────
ab eval "window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-near-2m-empty.png" >/dev/null

ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-near-2m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-near-2m-foliage.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── 18cm 真 hug 瓣缘帧（minDistance 临时降 0.05 + camera.near 临时降 0.05〔收口轮
#    发现：产品相机 near=1m 近剪面吞掉 0.18m 定位卡——历史「18cm」帧实为 ≥1m 弹回稳态
#    帧，near 降后才是真 18cm 特写〕→ hug3.js 风补偿正对定位〔hash 验证开朵——hug.js/
#    hug2.js REST 位瞄准的会话风位移盲区修正，收口轮换用〕→ 拍 → 恢复 near=1/min 2.0；
#    卡 2 = WANT 1〔第二花卡块〕/ 卡 1 = WANT 0〔首卡〕+ __gardHugInfo 记档）──────────
ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__envProbe.controls.minDistance = 0.05; window.__envProbe.camera.near = 0.05; window.__envProbe.camera.updateProjectionMatrix()" >/dev/null
ab wait 500
HUG3=$(cat "$OUT/tools/flower-probes/hug3.js")
ab eval "window.__gardHugWant = 1; $HUG3" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-hug-card2-18cm.png" >/dev/null
ab eval "JSON.stringify(window.__gardHugInfo)" --json > "$OUT/tools/step3b1-hug-info-card2.json"

ab eval "window.__gardHugWant = 0; $HUG3" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-hug-card1-18cm.png" >/dev/null
ab eval "JSON.stringify(window.__gardHugInfo)" --json > "$OUT/tools/step3b1-hug-info-card1.json"
ab eval "window.__envProbe.camera.near = 1; window.__envProbe.camera.updateProjectionMatrix(); window.__envProbe.controls.minDistance = 2.0; window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# ── camellia M14 对照帧（14/35/8——未修资产零变化核验；与 step3a 帧 diff 判据
#    在读数步执行）─────────────────────────────────────────────────────────────
ab eval "window.__camellia.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-camellia.png" >/dev/null

ab eval "window.__camellia.mount(); window.__camellia.freezeTime(); window.__camellia.view({ distance: 14, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/step3b1-camellia-mounted.png" >/dev/null
ab eval "window.__camellia.unmount()" >/dev/null

# ── 转台 GLSL 冒烟（console 判据承载——default / foliage 两段）────────────────
ab eval "window.__gardenia.mount(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2500
ab eval "window.__gardenia.turntable(0); window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.dispose()" >/dev/null
ab wait 500

# console / 页面错误回读（零错误零警告判据）
ab console > "$OUT/tools/step3b1-console-dump.txt" 2>&1 || true
ab errors > "$OUT/tools/step3b1-errors-dump.txt" 2>&1 || true
echo "step3b1 recapture done"
