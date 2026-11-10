#!/usr/bin/env bash
# T030.2 Step 4 风动轮补拍（视觉验证员——首拍脚本 ⑨ 段缺 unfreezeTime() 调用：
# TimeUniformService.freeze 为全局旗标〔freeze→恒 frozen 至 unfreeze〕，前段取证
# 冻结后时钟未解冻 ⇒ t1/t2/t3 同相位逐位同帧（361741B 同尺寸即征）——风动证据无效。
# 本脚本重拍 ⑨ 风动轮 + ⑩ 转台轮，覆盖同名帧与 console dump。）
set -euo pipefail
OUT="docs/acceptance/t030/030.2/step4"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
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

# ⑨ 风动证据 a/c：mount → **unfreezeTime() 解冻** → 三时刻（两两差分非零互异 + 全落丛区）
ab eval "window.__nigra.mount(); window.__nigra.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 }); window.__nigra.unfreezeTime()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-wind-t1.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t2.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t3.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null
ab wait 500
ab console > "$TOOLS/4-wind-console.txt" 2>&1 || true

# ⑩ 转台检视一轮 + 多机位（console 零错误零警告判定源——含转台；解冻态转台 = 风动+旋转双活体）
ab console --clear >/dev/null 2>&1 || true
ab eval "window.__nigra.mount(); window.__nigra.turntable(0.5)" >/dev/null
ab wait 4000
ab eval "window.__nigra.turntable(0); window.__nigra.view({ distance: 12, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__nigra.view({ distance: 12, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__nigra.unmount()" >/dev/null
ab wait 800
ab console > "$TOOLS/4-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/4-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/4-warns-dump.txt" 2>&1 || true
ab close >/dev/null 2>&1 || true
echo "wind reshoot done"
