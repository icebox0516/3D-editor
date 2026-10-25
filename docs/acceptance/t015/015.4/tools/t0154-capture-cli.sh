#!/usr/bin/env bash
# T015.4 出图驱动（agent-browser CLI 通道——t0153-capture-cli.sh 逐行镜像派生：
# __ophiopogon→__hosta + OUT 015.4 + 机位距离档换玉簪 **M3 草本档消费实数**〔view 3 /
# viewCards 1.5 / viewSlots 4.5 / viewLevels 3.5——Stage 常量缺省即档；0.6m 主体
# ×~7 ≈ 4.2m 近 M3 端——宽叶中丛观感〕；判读与 coverage 口径换 **白花覆盖轴**
# 主读数〔hosta 白花 = 高 luma 低饱和白端——gardenia 014.10 三重护栏承接 herb
# 首例：coverage-hosta.mjs 高亮低饱双阈 mean≥185 ∧ spread≤75 + skyRef 空帧采样
# 护栏 + default−foliage 双帧差分〕；**近帧 1.5m = 朵级细读位**〔iris 同判大花端
# 协议：朵级 10-13cm @1.5m ≈130px 细读可辨 + 冷白修活体读数位；<1.5m 不拍——
# 近剪面伪影协议执规〕；cards 帧距离 1.5m〔slot-0 冠幅 0.582m 双卡总跨 ≈1.48m
# 上取留边〕；3c 预验帧命名带 3c- 前缀——Step 4 正式帧另拍。
# 用法：bash t0154-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t015/015.4"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__hosta" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__hosta not ready"; exit 1; }

# 空场（M3 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__hosta.mount()" >/dev/null
ab eval "window.__hosta.view()" >/dev/null
ab eval "window.__hosta.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M3 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__hosta.mount(); window.__hosta.freezeTime(); window.__hosta.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__hosta.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__hosta.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——双帧差分减数项：净白花轴 = default − foliage）
ab eval "window.__hosta.mount({ preset: \"foliage\" }); window.__hosta.freezeTime(); window.__hosta.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__hosta.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__hosta.unmount()" >/dev/null

# 双卡并排（A default 夜开盛花白花高出层 ∥ B foliage 纯叶亮绿宽叶丛——总面互异型双卡 462 ∥ 32）
ab eval "window.__hosta.mountCards(); window.__hosta.freezeTime(); window.__hosta.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-1p5m.png" >/dev/null
ab eval "window.__hosta.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__hosta.unmount()" >/dev/null

# 8 槽全景（herb 第四例 8 槽横读——4×2 网格 4.5m 档〔slot 冠幅带 0.41-0.87 的宽叶档〕）
ab eval "window.__hosta.mountSlots(); window.__hosta.freezeTime(); window.__hosta.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots-4p5m.png" >/dev/null
ab eval "window.__hosta.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__hosta.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口）
ab eval "window.__hosta.mountLevels(); window.__hosta.freezeTime(); window.__hosta.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels-3p5m.png" >/dev/null
ab eval "window.__hosta.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__hosta.unmount()" >/dev/null

# 朵级细读近帧 1.5m（default ∥ foliage 双帧——近帧协议 1.5m iris 同判大花端：
# 朵级 10-13cm @1.5m ≈130px 细读可辨 + 冷白修 b−r 活体读数位；<1.5m 不拍）
for preset in default foliage; do
  ab eval "window.__hosta.mount({ preset: \"$preset\" }); window.__hosta.freezeTime(); window.__hosta.view({ distance: 1.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-1p5m-$preset.png" >/dev/null
  ab eval "window.__hosta.unmount()" >/dev/null
done

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；3b GLSL 活体验证收口面：
# 白短波吸收修 + 三参 max 教训位的活体编译验证重点）
ab eval "window.__hosta.mount(); window.__hosta.freezeTime(); window.__hosta.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__hosta.turntable(0); window.__hosta.view({ distance: 3, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__hosta.view({ distance: 3, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__hosta.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
