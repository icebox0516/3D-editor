#!/usr/bin/env bash
# T030.1 Step 4 视觉验证拍摄（主代理·三必做 + 竹林/竹径语境横照 + 风动三证据）
# 用法：bash t0301-step4-capture.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.1/step4"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
mkdir -p "$FRAMES" "$TOOLS"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__moso" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__moso not ready"; exit 1; }

# ① 基线复拍（批内确定性——与 3c-baseline-default 同参数逐位 diff 预期零差）
ab eval "window.__moso.mount(); window.__moso.freezeTime(); window.__moso.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-baseline-retake.png" >/dev/null
# 冻结内二连拍（风动证据 b：冻结全零的帧对）
ab screenshot "$FRAMES/4-frozen-a.png" >/dev/null
ab wait 400
ab screenshot "$FRAMES/4-frozen-b.png" >/dev/null
ab eval "window.__moso.unmount()" >/dev/null

# ② 竹林背景语境（8 丛 × 5m 网格 ≈ 列植锚 4–6m——远距林相 + 上叶幕/下裸秆二段式读向）
ab eval "window.__moso.mountSlots({ spacing: 5 }); window.__moso.freezeTime(); window.__moso.viewSlots({ distance: 55, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-grove-55m.png" >/dev/null
ab eval "window.__moso.stats()" --json > "$TOOLS/stats-grove.json"
ab eval "window.__moso.unmount()" >/dev/null

# ③ 竹径语境（沿网格轴纵深——列植列线读向）
ab eval "window.__moso.mountSlots({ spacing: 5 }); window.__moso.freezeTime(); window.__moso.viewSlots({ distance: 42, azimuthDeg: 0, elevationDeg: 5 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-path-42m.png" >/dev/null
ab eval "window.__moso.unmount()" >/dev/null

# ④ 风动证据 a/c：运转两时刻（不 freeze——uTime 流动；t1/t2 差分非零 + 分区非同步）
ab eval "window.__moso.mount(); window.__moso.view({ distance: 25, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-wind-t1.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t2.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t3.png" >/dev/null
ab eval "window.__moso.unmount()" >/dev/null

# ⑤ 转台检视一轮（console 判定源）
ab eval "window.__moso.mount(); window.__moso.turntable(0.4)" >/dev/null
ab wait 6000
ab eval "window.__moso.stop?.() ?? 0" >/dev/null 2>&1 || true
ab eval "window.__moso.unmount()" >/dev/null
ab wait 800

ab console > "$TOOLS/4-console-dump.txt" 2>&1 || true
ab close >/dev/null 2>&1 || true
echo "step4 capture done"
