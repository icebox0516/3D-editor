#!/usr/bin/env bash
# T015.5 出图驱动（agent-browser CLI 通道——t0154-capture-cli.sh 逐行镜像派生：
# __hosta→__zephyranthes + OUT 015.5 + 机位距离档换葱兰 **M3 草本档消费实数**〔view 3 /
# viewCards 0.8 / viewSlots 2 / viewLevels 1.5——Stage 常量缺省即档；0.2m 主体 ×~7 ≈
# 1.4m 密丛毯观感 oph 同判〕；判读与 coverage 口径沿 **净白花轴第二数据点**〔hosta 后
# herb 白花第二例：coverage-zephyranthes.mjs 高亮低饱双阈 mean≥185 ∧ spread≤75 +
# skyRef 空帧采样护栏主承重 + default−foliage 双帧差分——净白花轴族门观花带白花端
# 两点成带候选的第二点〕；**近帧 1m = 朵级细读位**〔oph 同判地被更近变体协议：白花
# 开幅 4-5cm @1m ≈90px 大花端可辨（vs oph 果级 15px 的花径回摆）+ 冷白修 b−r 活体
# 读数位；<1m 不拍——近剪面伪影协议执规〕；cards 帧距离 0.8m〔slot-0 冠幅 0.165m
# 双卡总跨 ≈0.67m 上取留边〕；3c 预验帧命名带 3c- 前缀——Step 4 正式帧另拍。
# 用法：bash t0155-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t015/015.5"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__zephyranthes" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__zephyranthes not ready"; exit 1; }

# 空场（M3 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__zephyranthes.mount()" >/dev/null
ab eval "window.__zephyranthes.view()" >/dev/null
ab eval "window.__zephyranthes.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M3 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__zephyranthes.mount(); window.__zephyranthes.freezeTime(); window.__zephyranthes.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__zephyranthes.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__zephyranthes.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——双帧差分减数项：净白花轴 = default − foliage）
ab eval "window.__zephyranthes.mount({ preset: \"foliage\" }); window.__zephyranthes.freezeTime(); window.__zephyranthes.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__zephyranthes.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__zephyranthes.unmount()" >/dev/null

# 双卡并排（A default 盛花白花葶点阵 ∥ B foliage 纯叶亮绿丝丛毯——总面互异型双卡 218 ∥ 50）
ab eval "window.__zephyranthes.mountCards(); window.__zephyranthes.freezeTime(); window.__zephyranthes.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-0p8m.png" >/dev/null
ab eval "window.__zephyranthes.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__zephyranthes.unmount()" >/dev/null

# 8 槽全景（herb 第五例 8 槽横读——4×2 网格 2m 档〔slot 冠幅带 0.122-0.280 细线小丛档〕）
ab eval "window.__zephyranthes.mountSlots(); window.__zephyranthes.freezeTime(); window.__zephyranthes.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots-2m.png" >/dev/null
ab eval "window.__zephyranthes.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__zephyranthes.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口）
ab eval "window.__zephyranthes.mountLevels(); window.__zephyranthes.freezeTime(); window.__zephyranthes.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels-1p5m.png" >/dev/null
ab eval "window.__zephyranthes.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__zephyranthes.unmount()" >/dev/null

# 朵级细读近帧 1m（default ∥ foliage 双帧——近帧协议 1m oph 同判地被更近变体：
# 白花开幅 4-5cm @1m ≈90px 大花端细读可辨 + 冷白修 b−r 活体读数位；<1m 不拍）
for preset in default foliage; do
  ab eval "window.__zephyranthes.mount({ preset: \"$preset\" }); window.__zephyranthes.freezeTime(); window.__zephyranthes.view({ distance: 1, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-1m-$preset.png" >/dev/null
  ab eval "window.__zephyranthes.unmount()" >/dev/null
done

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；3b GLSL 活体验证收口面：
# 白短波吸收修第二强制消费 + cos6θ 六瓣链 + 三参 max 教训位的活体编译验证重点）
ab eval "window.__zephyranthes.mount(); window.__zephyranthes.freezeTime(); window.__zephyranthes.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__zephyranthes.turntable(0); window.__zephyranthes.view({ distance: 3, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__zephyranthes.view({ distance: 3, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__zephyranthes.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
