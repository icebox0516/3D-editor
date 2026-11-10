#!/usr/bin/env bash
# T030.2 Step 3c 出图驱动（agent-browser CLI 通道——t0301-3c-capture-cli.sh 逐行镜像派生：
# __moso→__nigra + OUT t030/030.2/_step3c + 机位换紫竹 **M12 中型丛体量档**〔view 12
# 缺省——6.78m 包络主体 ×~1.77 缩放档（moso M25 @13.67m ≈ ×1.8 的体量同构）；
# 012.3 教训「机位按包围球体量校验」——4–8m 级丛取 M12 非 M25；M12 = 半身视角秆身
# 带 = 观秆语境机位双承〕；viewCards 10 / viewSlots 24 / viewLevels 16 随冠幅取距〕；
# 判读与 coverage 口径沿 **竹族观秆色卡口径**〔绿支主读数（紫竹秆色 S2–S4 非绿支 ⇒
# greenPct = 叶幕绿 + 幼秆绿段非全株绿覆盖）+ 紫黑秆暗端窗〔culmOld #574f53 低饱双阈
# ——净紫黑差 = mature − default 双帧差分（双卡几何恒等 F5 ⇒ 差分 = 纯色层信号）〕〕
# ——coverage-nigra.mjs 承载〕；**转台 + 多机位一轮 = console 零错误零警告判定源**
# （含逆光/侧方位——3b GLSL 活体编译收口面：披针簇生 3 叶谱收紧卡 SDF + 亚像素退化
# 门 + S1–S4 四点谱分段插值 + 转色斑相场 + 受光灰紫∥背光黑紫 ramp + 两尺度风动
# + 密丛空间波）；3c 预验帧命名带 3c- 前缀——Step 4 正式帧另拍。
# 用法：bash t0302-3c-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.2/_step3c"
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

# 空场（M12 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__nigra.mount()" >/dev/null
ab eval "window.__nigra.view()" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-empty.png" >/dev/null

# baseline default（M12 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-default.png" >/dev/null
ab eval "window.__nigra.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__nigra.unmount()" >/dev/null

# baseline mature（紫黑秆暗端窗量化帧——净紫黑差的 mature 侧：双卡几何恒等 ⇒ 差分 = 纯色层）
ab eval "window.__nigra.mount({ preset: \"mature\" }); window.__nigra.freezeTime(); window.__nigra.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-mature.png" >/dev/null
ab eval "window.__nigra.stats()" --json > "$TOOLS/stats-mature.json"
ab eval "window.__nigra.unmount()" >/dev/null

# 双卡并排（A default 常态混龄点缀丛 ∥ B mature 成熟紫黑观秆丛——色层对照帧）
ab eval "window.__nigra.mountCards(); window.__nigra.freezeTime(); window.__nigra.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-cards-10m.png" >/dev/null
ab eval "window.__nigra.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__nigra.unmount()" >/dev/null

# 8 槽全景（竹族第二例 8 槽横读——体量 × 姿态 × 龄相三差异轴；Stage 缺省档 6m 网格 @24m）
ab eval "window.__nigra.mountSlots(); window.__nigra.freezeTime(); window.__nigra.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-slots-24m.png" >/dev/null
ab eval "window.__nigra.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__nigra.unmount()" >/dev/null

# 档位三连（三构建档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口：
# 披针 SDF 三档〔3 叶全形/3 叶简/团〕+ S1–S4 谱档位递减 + 斑相场 High only 的活体编译验证重点）
ab eval "window.__nigra.mountLevels(); window.__nigra.freezeTime(); window.__nigra.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-levels-16m.png" >/dev/null
ab eval "window.__nigra.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__nigra.unmount()" >/dev/null

# 观秆近帧 6m（观秆语境机位——紫黑秆身份承重：三色秆线混读 + 节环两道等强 + 秆径细读位；
# @6m 距 6.78m 丛 = 近半身视角秆身带）
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-near-6m-default.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；两尺度风动活体观察）
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__nigra.turntable(0); window.__nigra.view({ distance: 12, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-baseline-backlit-12m.png" >/dev/null
ab eval "window.__nigra.view({ distance: 12, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-baseline-side-12m.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/3c-warns-dump.txt" 2>&1 || true

echo "capture done → $OUT"
