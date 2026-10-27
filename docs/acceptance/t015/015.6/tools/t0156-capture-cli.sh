#!/usr/bin/env bash
# T015.6 出图驱动（agent-browser CLI 通道——t0155-capture-cli.sh 逐行镜像派生：
# __zephyranthes→__hylotelephium + OUT 015.6 + 机位距离档换八宝 **M3 草本档第五消费
# 成员**〔view 3 缺省 / viewCards 0.8 / viewSlots/viewLevels Stage 缺省即档——0.372m
# 锚点主体 ×~8 ≈ 3m 主体带读向定档〕；判读与 coverage 口径沿 **净粉轴首例口径**
# 〔herb 粉花首例：coverage-hylotelephium.mjs 弱双正窗 r−g≥8 ∧ b−g≥5〔冷粉近白端
# R/B 双微高于 G 的弱信号窗——vs iris B 主导/hem R 主导/oph 果 B 主导/hosta 白亮饱
# 双阈四窗型的第五种〕+ skyRef 空帧采样护栏主承重 + default−foliage 双帧差分〕；
# **近帧 1m = 序级细读位**〔花点 1cm @1m ≈30px 弱可辨序级主读向——zeph 花径回摆
# 协议同判；<1m 不拍〕；cards 帧距离 0.8m〔slot-0 冠幅 0.242m 双卡总跨 ≈0.73m 上取
# 留边〕；3c 预验帧命名带 3c- 前缀——Step 4 正式帧另拍。
# 用法：bash t0156-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t015/015.6"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__hylotelephium" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__hylotelephium not ready"; exit 1; }

# 空场（M3 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__hylotelephium.mount()" >/dev/null
ab eval "window.__hylotelephium.view()" >/dev/null
ab eval "window.__hylotelephium.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M3 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__hylotelephium.mount(); window.__hylotelephium.freezeTime(); window.__hylotelephium.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__hylotelephium.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__hylotelephium.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——双帧差分减数项：净粉轴 = default − foliage）
ab eval "window.__hylotelephium.mount({ preset: \"foliage\" }); window.__hylotelephium.freezeTime(); window.__hylotelephium.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__hylotelephium.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__hylotelephium.unmount()" >/dev/null

# 双卡并排（A default 盛花冷粉序冠 ∥ B foliage 纯茎叶蓝绿密叶柱——总面互异型双卡 616 ∥ 296）
ab eval "window.__hylotelephium.mountCards(); window.__hylotelephium.freezeTime(); window.__hylotelephium.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-0p8m.png" >/dev/null
ab eval "window.__hylotelephium.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__hylotelephium.unmount()" >/dev/null

# 8 槽全景（herb 第六例 8 槽横读——Stage 缺省档）
ab eval "window.__hylotelephium.mountSlots(); window.__hylotelephium.freezeTime(); window.__hylotelephium.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots.png" >/dev/null
ab eval "window.__hylotelephium.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__hylotelephium.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口）
ab eval "window.__hylotelephium.mountLevels(); window.__hylotelephium.freezeTime(); window.__hylotelephium.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels.png" >/dev/null
ab eval "window.__hylotelephium.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__hylotelephium.unmount()" >/dev/null

# 序级细读近帧 1m（default ∥ foliage 双帧——近帧协议 1m：花点 1cm @1m ≈30px 弱可辨
# 序级主读向 + 冷粉 b−r/b−g 活体读数位；<1m 不拍）
for preset in default foliage; do
  ab eval "window.__hylotelephium.mount({ preset: \"$preset\" }); window.__hylotelephium.freezeTime(); window.__hylotelephium.view({ distance: 1, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-1m-$preset.png" >/dev/null
  ab eval "window.__hylotelephium.unmount()" >/dev/null
done

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；3b GLSL 活体验证收口面：
# cos5θ 五瓣统计卡链 + 长圆肉质叶 SDF 第五位 + 三参 max 教训位的活体编译验证重点）
ab eval "window.__hylotelephium.mount(); window.__hylotelephium.freezeTime(); window.__hylotelephium.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__hylotelephium.turntable(0); window.__hylotelephium.view({ distance: 3, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__hylotelephium.view({ distance: 3, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__hylotelephium.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
