#!/usr/bin/env bash
# T015.3 出图驱动（agent-browser CLI 通道——t0152-capture-cli.sh 逐行镜像派生：
# __hemerocallis→__ophiopogon + OUT 015.3 + 机位距离档换麦冬 **M3 草本档消费实数**〔view 3 /
# viewCards 1 / viewSlots 2.5 / viewLevels 1.8——Stage 常量缺省即档；015.2 M8 档的地被
# 最小端对位：体量 0.2m ×~7 ≈ 1.4m < M3 3m——密丛毯观感〕；判读与 coverage 口径换
# **净蓝果轴**主读数〔ophiopogon 果色 B 通道主导——coverage-ophiopogon.mjs skyRef 空帧
# 采样护栏沿 iris 蓝紫轴教训〔day 天空同 B 主导〕，信号窗 b−r≥30 ∧ b−g≥30〕；
# **近帧 1m = 果级判读位**〔地被更近变体协议：果级 7.5mm @1m ≈15px 可辨——iris 1.5m
# 协议的体量最小端收缩；<1m 不拍——近剪面伪影协议执规〕；cards 帧距离按体量收缩记档
# （1m〔015.2 2m——slot-0 冠幅 0.213m 双卡总跨 0.81m 上取留边〕）；3c 预验帧命名带 3c-
# 前缀——Step 4 正式帧另拍）。
# 用法：bash t0153-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t015/015.3"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__ophiopogon" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__ophiopogon not ready"; exit 1; }

# 空场（M3 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__ophiopogon.mount()" >/dev/null
ab eval "window.__ophiopogon.view()" >/dev/null
ab eval "window.__ophiopogon.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M3 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__ophiopogon.mount(); window.__ophiopogon.freezeTime(); window.__ophiopogon.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__ophiopogon.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__ophiopogon.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——双帧差分减数项：净蓝果轴 = default − foliage）
ab eval "window.__ophiopogon.mount({ preset: \"foliage\" }); window.__ophiopogon.freezeTime(); window.__ophiopogon.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__ophiopogon.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__ophiopogon.unmount()" >/dev/null

# 双卡并排（A default 盛果钴蓝密丛 ∥ B foliage 纯叶深绿毯——总面互异型双卡 400 ∥ 160）
ab eval "window.__ophiopogon.mountCards(); window.__ophiopogon.freezeTime(); window.__ophiopogon.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-1m.png" >/dev/null
ab eval "window.__ophiopogon.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__ophiopogon.unmount()" >/dev/null

# 8 槽全景（herb 第三例 8 槽横读——4×2 网格 2.5m 档〔015.2 4.5m 的体量收缩档〕）
ab eval "window.__ophiopogon.mountSlots(); window.__ophiopogon.freezeTime(); window.__ophiopogon.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots-2p5m.png" >/dev/null
ab eval "window.__ophiopogon.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__ophiopogon.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口）
ab eval "window.__ophiopogon.mountLevels(); window.__ophiopogon.freezeTime(); window.__ophiopogon.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels-1p8m.png" >/dev/null
ab eval "window.__ophiopogon.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__ophiopogon.unmount()" >/dev/null

# 果级判读近帧 1m（default ∥ foliage 双帧——近帧协议 1m 地被变体：果盘卡 @1m ≈15px
# 可辨〔iris 1.5m 协议的体量收缩端〕；<1m 不拍）
for preset in default foliage; do
  ab eval "window.__ophiopogon.mount({ preset: \"$preset\" }); window.__ophiopogon.freezeTime(); window.__ophiopogon.view({ distance: 1, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-1m-$preset.png" >/dev/null
  ab eval "window.__ophiopogon.unmount()" >/dev/null
done

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；3b GLSL 活体验证收口面）
ab eval "window.__ophiopogon.mount(); window.__ophiopogon.freezeTime(); window.__ophiopogon.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__ophiopogon.turntable(0); window.__ophiopogon.view({ distance: 3, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__ophiopogon.view({ distance: 3, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__ophiopogon.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
