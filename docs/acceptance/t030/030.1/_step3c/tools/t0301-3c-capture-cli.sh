#!/usr/bin/env bash
# T030.1 Step 3c 出图驱动（agent-browser CLI 通道——t0157-capture-cli.sh 逐行镜像派生：
# __miscanthus→__moso + OUT t030/030.1/_step3c + 机位换毛竹 **M25 树级体量档**〔view 25
# 缺省——13.67m 包络主体 ×~1.8；M25 = 统一基线帧参数 25m/35°/8° 的像素量化主位；N12
# 近距档 @12m < 丛高不适主体帧，竹秆/节间细读归近帧〕；viewCards 16 / viewSlots 32 /
# viewLevels 24 随冠幅取距〕；判读与 coverage 口径沿 **竹族冠带绿覆盖口径**
# 〔绿支主读数（毛竹全材质面皆绿——裸秆竖线列 + 枝盘披垂层整体绿覆盖）+ 白粉亮端窗
# 〔culmPowder #aebfaa 高亮低饱双阈——净白粉差 = powder − default 双帧差分（双卡几何
# 恒等 F5 ⇒ 差分 = 纯色层信号〕〕——coverage-moso.mjs 承载〕；**转台 + 多机位一轮 =
# console 零错误零警告判定源**（含逆光/侧方位——3b GLSL 活体编译收口面：披针簇生
# 聚合卡 SDF + 亚像素退化门 + 节相位反解 + 双环带 + 白粉统计 + 两尺度风动 + 12 键链）；
# 3c 预验帧命名带 3c- 前缀——Step 4 正式帧另拍。
# 用法：bash t0301-3c-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.1/_step3c"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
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

# 空场（M25 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__moso.mount()" >/dev/null
ab eval "window.__moso.view()" >/dev/null
ab eval "window.__moso.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-empty.png" >/dev/null

# baseline default（M25 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__moso.mount(); window.__moso.freezeTime(); window.__moso.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-default.png" >/dev/null
ab eval "window.__moso.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__moso.unmount()" >/dev/null

# baseline powder（白粉亮端窗量化帧——净白粉差的 powder 侧：双卡几何恒等 ⇒ 差分 = 纯色层）
ab eval "window.__moso.mount({ preset: \"powder\" }); window.__moso.freezeTime(); window.__moso.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-powder.png" >/dev/null
ab eval "window.__moso.stats()" --json > "$TOOLS/stats-powder.json"
ab eval "window.__moso.unmount()" >/dev/null

# 双卡并排（A default 常态混龄竹林丛 ∥ B powder 新竹白粉观秆丛——色层对照帧）
ab eval "window.__moso.mountCards(); window.__moso.freezeTime(); window.__moso.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-cards-16m.png" >/dev/null
ab eval "window.__moso.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__moso.unmount()" >/dev/null

# 8 槽全景（bamboo 首例 8 槽横读——体量 × 姿态〔弯垂〕 × 龄相三差异轴；Stage 缺省档 8m 网格 @32m）
ab eval "window.__moso.mountSlots(); window.__moso.freezeTime(); window.__moso.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-slots-32m.png" >/dev/null
ab eval "window.__moso.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__moso.unmount()" >/dev/null

# 档位三连（三构建档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口：
# 披针 SDF 三档〔4 叶/3 叶/团〕+ 节相位双环/单环/去环 + 12 键链的活体编译验证重点）
ab eval "window.__moso.mountLevels(); window.__moso.freezeTime(); window.__moso.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-levels-24m.png" >/dev/null
ab eval "window.__moso.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__moso.unmount()" >/dev/null

# 竹秆近帧 12m（N12 档——观秆语境机位：节间分段感 + 节环两道环 + 白粉统计细读位）
ab eval "window.__moso.mount(); window.__moso.freezeTime(); window.__moso.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-near-12m-default.png" >/dev/null
ab eval "window.__moso.unmount()" >/dev/null

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；两尺度风动活体观察）
ab eval "window.__moso.mount(); window.__moso.freezeTime(); window.__moso.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__moso.turntable(0); window.__moso.view({ distance: 25, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-baseline-backlit-25m.png" >/dev/null
ab eval "window.__moso.view({ distance: 25, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-baseline-side-25m.png" >/dev/null
ab eval "window.__moso.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/3c-warns-dump.txt" 2>&1 || true

echo "capture done → $OUT"
