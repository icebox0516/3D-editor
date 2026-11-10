#!/usr/bin/env bash
# T030.2 Step 4 视觉验证拍摄（视觉验证员·D30 增量口径三必做 + 疑点触发 + 点缀丛/列植语境横照 + 风动三证据）
# 派生自 030.1 t0301-step4-capture.sh（__moso→__nigra + 机位换紫竹体量档 M12〔6.78m 包络 ×~1.77——
# moso M25 @13.67m ≈ ×1.8 的体量同构缩放；012.3 教训「机位按包围球体量校验」——统一基线帧与 3c 同参
# 12m/35°/8° 保证 retake 差分成立〕；列植间距 1.5m = Spec §8 列植锚 0.9–1.5m 上沿）。
# 用法：bash t0302-step4-capture.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.2/step4"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
mkdir -p "$FRAMES" "$TOOLS"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__nigra" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__nigra not ready"; exit 1; }

# 金丝雀：主视口 canvas 拓扑（尺寸 ≈ 主视口才可信——错绑小地图即弃用）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>{const r=c.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y)}}))" > "$TOOLS/canary-canvas.txt"

# ⓪ 空参照（M12 先定再卸——coverage 差分对的天空/地面参照帧，本批同光源）
ab eval "window.__nigra.mount(); window.__nigra.view(); window.__nigra.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-empty-ref.png" >/dev/null

# ① 基线复拍 + 冻结内二连拍（批内确定性——与 3c-baseline-default 同参数逐位 diff：预期全落叶簇区
#    = freezeTime 冻结当下 uTime 的相位时点差设计内读向〔precedents/bamboo.md 判读纪律〕）
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-baseline-retake.png" >/dev/null
ab screenshot "$FRAMES/4-frozen-a.png" >/dev/null
ab wait 400
ab screenshot "$FRAMES/4-frozen-b.png" >/dev/null
ab eval "window.__nigra.stats()" --json > "$TOOLS/stats-default.json"

# ② 重挂载确定性对（mount→unmount→mount 同参数——同批冻结时钟下应逐位零差）
ab eval "window.__nigra.unmount()" >/dev/null
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-a.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-b.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null

# ③ mature 基线（紫黑秆暗端窗 coverage 的 mature 侧；同批冻结时钟 ⇒ 与 retake 差分 = 纯色层信号）
ab eval "window.__nigra.mount({ preset: \"mature\" }); window.__nigra.freezeTime(); window.__nigra.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-baseline-mature.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null

# ④ 双卡并排（跨卡几何恒等 stats + 视口裁剪帧 VLM「秆变叶不变」判读位）
ab eval "window.__nigra.mountCards(); window.__nigra.freezeTime(); window.__nigra.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-cards-10m.png" >/dev/null
ab eval "window.__nigra.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__nigra.unmount()" >/dev/null

# ⑤ LOD 档间视觉复查（三构建档同框——体量连续无跳变判读 + A4 stats）
ab eval "window.__nigra.mountLevels(); window.__nigra.freezeTime(); window.__nigra.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-levels-16m.png" >/dev/null
ab eval "window.__nigra.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__nigra.unmount()" >/dev/null

# ⑥ 尺度侧向帧（5m 地面网格对照——构造账秆高域仲裁位；az90 侧向）
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view({ distance: 20, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-scale-20m-az90.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null

# ⑦ 点缀丛特写（nigra 主消费语境——庭园点缀丛：单丛近位观秆帧）
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-accent-8m.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null

# ⑧ 观赏列植语境（列植锚 0.9–1.5m 上沿 1.5m——屏障/条带密植适用档；侧向纵深 az90 + 沿轴 az0 + 空参照）
ab eval "window.__nigra.mountSlots({ spacing: 1.5 }); window.__nigra.freezeTime(); window.__nigra.viewSlots({ distance: 14, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-row-14m-az90.png" >/dev/null
ab eval "window.__nigra.viewSlots({ distance: 14, azimuthDeg: 0, elevationDeg: 5 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-row-14m-az0.png" >/dev/null
ab eval "window.__nigra.stats()" --json > "$TOOLS/stats-row.json"
ab eval "window.__nigra.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-row-empty-ref.png" >/dev/null

# ⑨ 风动证据 a/c：运转三时刻（不 freeze——uTime 流动；两两差分非零互异 + 全落丛区）
ab eval "window.__nigra.mount(); window.__nigra.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-wind-t1.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t2.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t3.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null
ab wait 500
ab console > "$TOOLS/4-wind-console.txt" 2>&1 || true

# ⑩ 转台检视一轮 + 多机位（console 零错误零警告判定源——含转台）
ab console --clear >/dev/null 2>&1 || true
ab eval "window.__nigra.mount(); window.__nigra.turntable(0.5)" >/dev/null
ab wait 4000
ab eval "window.__nigra.turntable(0); window.__nigra.view({ distance: 12, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__nigra.view({ distance: 12, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__nigra.unmount()" >/dev/null
ab wait 800

# console / errors / warns 回读（零错误零警告判定源——四 dump 之三）
ab console > "$TOOLS/4-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/4-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/4-warns-dump.txt" 2>&1 || true
ab close >/dev/null 2>&1 || true
echo "step4 capture done"
