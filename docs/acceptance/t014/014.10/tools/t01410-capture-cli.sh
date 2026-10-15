#!/usr/bin/env bash
# T014.10 出图驱动（agent-browser CLI 通道——t0149-capture-cli.sh 逐行镜像派生：
# __cercis→__gardenia + OUT 014.10 + 机位距离档换栀子 M8 档实数〔view 7 = M8 /
# viewCards 5 / viewSlots 11 / viewLevels 8 / 近帧 3m/2m——gardeniaStage 常量：
# VIEW_DISTANCE 7 / CARDS_VIEW_DISTANCE 5 / SLOTS_VIEW_DISTANCE 11 /
# LEVELS_VIEW_DISTANCE 8〕）；
# 判读与 coverage 口径换白花主轴〔白轴双帧差分——白为信号非伪影，default ∥ foliage
# 双帧白轴净差 + 高亮低饱双阈信号窗 + 行带护栏，见 coverage-gardenia.mjs〕。
# 用法：bash t01410-capture-cli.sh（须先起 dev server :5173）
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

# 金丝雀：主视口 canvas 尺寸 ≈ 主视口才可信（三渲染器拓扑——最大 canvas = 主视口；
# 200×140 级 = 小地图错绑征兆，结构化读数弃用判据 docs/threejs-debugging.md §1.2）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>({w:c.width,h:c.height,cw:c.clientWidth,ch:c.clientHeight})).sort((a,b)=>b.w*b.h-a.w*a.h))" --json > "$OUT/tools/canary.json"

# day 预设固定灯光（产品路径 setPreset——环境状态走正道；缺省即 day，显式钉死防漂）
ab eval "window.__envProbe.setPreset('day')" >/dev/null

# 空场（M8 档主方位先定再卸）
ab eval "window.__gardenia.mount()" >/dev/null
ab eval "window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/empty.png" >/dev/null

# baseline default（M8 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline.png" >/dev/null
ab eval "window.__gardenia.stats()" --json > "$OUT/tools/stats-default.json"
ab eval "window.__gardenia.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧）
ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 7, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/baseline-foliage.png" >/dev/null
ab eval "window.__gardenia.stats()" --json > "$OUT/tools/stats-foliage.json"
ab eval "window.__gardenia.unmount()" >/dev/null

# 双卡并排（A default 盛花白花 ∥ B foliage 纯叶）
ab eval "window.__gardenia.mountCards(); window.__gardenia.freezeTime(); window.__gardenia.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/cards-5m.png" >/dev/null
ab eval "window.__gardenia.stats()" --json > "$OUT/tools/stats-cards.json"
ab eval "window.__gardenia.unmount()" >/dev/null

# 8 槽全景
ab eval "window.__gardenia.mountSlots(); window.__gardenia.freezeTime(); window.__gardenia.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/slots-11m.png" >/dev/null
ab eval "window.__gardenia.stats()" --json > "$OUT/tools/stats-slots.json"
ab eval "window.__gardenia.unmount()" >/dev/null

# 三档
ab eval "window.__gardenia.mountLevels(); window.__gardenia.freezeTime(); window.__gardenia.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/levels-8m.png" >/dev/null
ab eval "window.__gardenia.stats()" --json > "$OUT/tools/stats-levels.json"
ab eval "window.__gardenia.unmount()" >/dev/null

# 近帧 3m 双卡（朵级判读主帧——5–8cm 花径 @3m 判读位〔任务书位 8〕）
ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-3m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null
ab eval "window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 3, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-foliage-3m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# 近帧 2m（花构型判读位：高脚碟 6 裂旋转/冠管/黄柱头端〔任务书位 8 + 位 9〕）
ab eval "window.__gardenia.mount(); window.__gardenia.freezeTime(); window.__gardenia.view({ distance: 2, azimuthDeg: 35, elevationDeg: 4 })" >/dev/null
ab wait 1500
ab screenshot "$OUT/near-2m.png" >/dev/null
ab eval "window.__gardenia.unmount()" >/dev/null

# 转台遍历（console 五段 GLSL 冒烟：两卡程序 + 双卡并排 + 8 槽 + 三档 + 影 pass 深度链）
ab eval "window.__gardenia.mount(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 3000
ab eval "window.__gardenia.turntable(0); window.__gardenia.mount({ preset: \"foliage\" }); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.mountCards(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.mountSlots(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.mountLevels(); window.__gardenia.turntable(0.3)" >/dev/null
ab wait 2000
ab eval "window.__gardenia.turntable(0); window.__gardenia.dispose()" >/dev/null
ab wait 500

# console / 页面错误回读（零错误零警告判据）
ab console > "$OUT/tools/console-dump.txt" 2>&1 || true
ab errors > "$OUT/tools/errors-dump.txt" 2>&1 || true
echo "capture done"
