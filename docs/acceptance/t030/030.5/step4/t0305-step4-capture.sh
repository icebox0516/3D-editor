#!/usr/bin/env bash
# T030.5 Step 4 视觉验证拍摄（视觉验收员·D30 增量口径三必做 + 疑点触发 + 语境横照
# 〔盆景丛林式特写主位 + 庭院/假山点缀孤丛次位——任务书位 7 裁定；生产配方归 T003 记档〕
# + 风动三证据）。派生自 030.4 t0304-step4-capture.sh（__propinqua→__ventricosa + 机位
# M4 特写档〔1.88m 级盆栽小丛 @4m ≈ ×2.13 族体量带外特写档——Stage view() 缺省即本参，
# 与 3c step-00-baseline-default 同参保证 retake 差分成对〕；风动段含 unfreezeTime——
# 030.2 O-11 教训修正版沿袭）；差异段：
#   · 单卡成员（族内首例——位 3）：无 powder 基线/双卡并排差分段（色卡链差分帧消费面
#     缺位记档），cards 段保留单行对照面；
#   · 近帧特写 d2（佛肚畸形节间细读——瓶状膨大段 + 两段式续接判读主位，3c step-03 同参）；
#   · 跨资产同机位比例帧（030.3 O-6 比例法）：__multiplex / __nigra 各自 M4 同参帧
#     （view {distance:4,az35,el8} + freeze）——判读员量丛体像素高比 vs 构造包络账
#     1.8828 / 6.3528 / 6.7762（M12 口径对 1.9m 小丛像素过小，本批全 M4）；
#   · 语境横照主位 盆景丛林式：mountSlots({spacing: 2.0})——丛林式 5/7/9 株合栽口径
#     （Single-source）工程布置定档：8 丛 × 2m 间距密合栽带（冠幅 2.47–2.79 > 2m ⇒
#     冠带交叠成林相——密合栽读向）；az35 主位 / az90 沿带纵深 / az0 正面；竹石图山石
#     配置无石材资产取证口径记档归 T003；北方盆栽室内语境记档注记；
#   · 语境次位 点缀孤丛：庭院/假山/水滨点缀孤丛单丛中近帧 d=6（030.4 accent 同构位）；
#   · 各语境空参照 = 同机位 unmount 后连拍（相机不位移）。
# 用法：bash t0305-step4-capture.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.5/step4"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
mkdir -p "$FRAMES" "$TOOLS"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__ventricosa" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__ventricosa not ready"; exit 1; }

# 金丝雀：主视口 canvas 拓扑（与 030.3/030.4 逐位一致才可信——错绑小地图即弃用）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>{const r=c.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y)}}))" > "$TOOLS/canary-canvas.txt"

# ⓪ 空参照（M4 先定再卸——coverage 差分对的天空/地面参照帧，本批同光源）
ab eval "window.__ventricosa.mount(); window.__ventricosa.view(); window.__ventricosa.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-empty-ref.png" >/dev/null

# ① 基线复拍 + 冻结内二连拍（批内确定性——与 3c step-00-baseline-default 同参数逐位 diff：
#    预期全落叶簇区 = freezeTime 冻结当下 uTime 相位时点差设计内读向〔precedents/bamboo.md〕）
ab eval "window.__ventricosa.mount(); window.__ventricosa.freezeTime(); window.__ventricosa.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-baseline-retake.png" >/dev/null
ab screenshot "$FRAMES/4-frozen-a.png" >/dev/null
ab wait 400
ab screenshot "$FRAMES/4-frozen-b.png" >/dev/null
ab eval "window.__ventricosa.stats()" --json > "$TOOLS/stats-default.json"

# ② 重挂载确定性对（mount→unmount→mount 同参数——同批冻结时钟下应逐位零差）
ab eval "window.__ventricosa.unmount()" >/dev/null
ab eval "window.__ventricosa.mount(); window.__ventricosa.freezeTime(); window.__ventricosa.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-a.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null
ab eval "window.__ventricosa.mount(); window.__ventricosa.freezeTime(); window.__ventricosa.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-b.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null

# ③ 单卡排（族四件式结构保留——单行 default 对照面；单卡几何恒等 F5 的页面读数）
ab eval "window.__ventricosa.mountCards(); window.__ventricosa.freezeTime(); window.__ventricosa.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-cards-7m.png" >/dev/null
ab eval "window.__ventricosa.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__ventricosa.unmount()" >/dev/null

# ④ LOD 档间视觉复查（三构建档同框——体量连续无跳变判读 + A4 stats）
ab eval "window.__ventricosa.mountLevels(); window.__ventricosa.freezeTime(); window.__ventricosa.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-levels-11m.png" >/dev/null
ab eval "window.__ventricosa.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__ventricosa.unmount()" >/dev/null

# ⑤ 近帧特写 d2（佛肚畸形节间细读主位——瓶状膨大段/两段式续接/抱团小丛基盘/线状披针垂挂卡）
ab eval "window.__ventricosa.mount(); window.__ventricosa.freezeTime(); window.__ventricosa.view({ distance: 2, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-near-2m.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null

# ⑥ 尺度侧向帧（5m 地面网格对照——构造账秆高域仲裁位；az90 侧向；1.9m 级小丛取 8m）
ab eval "window.__ventricosa.mount(); window.__ventricosa.freezeTime(); window.__ventricosa.view({ distance: 8, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-scale-8m-az90.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null

# ⑦ 跨资产同机位比例帧（M4 同参 4/35/8 + freeze 逐丛单挂；ventricosa 侧 = 4-baseline-retake；
#    构造包络账 ventricosa 1.8828 / multiplex 6.3528 / nigra 6.7762）
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view({ distance: 4, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-multiplex-4m.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null
ab wait 600
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view({ distance: 4, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-nigra-4m.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null

# ⑧ 语境次位 点缀孤丛（庭院/假山/水滨点缀孤丛——单丛中近位观相帧 d=6，030.4 accent 同构）
ab eval "window.__ventricosa.mount(); window.__ventricosa.freezeTime(); window.__ventricosa.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-accent-6m.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null

# ⑨ 语境横照主位 盆景丛林式（mountSlots spacing 2.0——密合栽带：冠幅 2.47–2.79 > 2m ⇒
#     冠带交叠成林相；网格跨 = 3×2+2.8 ≈ 8.8m → d=9 留边；az35 主位 / az90 / az0 + 空参照）
ab eval "window.__ventricosa.mountSlots({ spacing: 2.0 }); window.__ventricosa.freezeTime(); window.__ventricosa.viewSlots({ distance: 9, azimuthDeg: 35, elevationDeg: 16 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-bonsai-9m-az35.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-bonsai-empty-az35.png" >/dev/null
ab eval "window.__ventricosa.mountSlots({ spacing: 2.0 }); window.__ventricosa.freezeTime(); window.__ventricosa.viewSlots({ distance: 9, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-bonsai-9m-az90.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-bonsai-empty-az90.png" >/dev/null
ab eval "window.__ventricosa.mountSlots({ spacing: 2.0 }); window.__ventricosa.freezeTime(); window.__ventricosa.viewSlots({ distance: 9, azimuthDeg: 0, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-bonsai-9m-az0.png" >/dev/null
ab eval "window.__ventricosa.stats()" --json > "$TOOLS/stats-bonsai.json"
ab eval "window.__ventricosa.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-bonsai-empty-az0.png" >/dev/null

# ⑩ 风动证据 a/c：mount → unfreezeTime() 解冻 → 三时刻（两两差分非零互异 + 全落丛区）
ab eval "window.__ventricosa.mount(); window.__ventricosa.view(); window.__ventricosa.unfreezeTime()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-wind-t1.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t2.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t3.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null
ab wait 500
ab console > "$TOOLS/4-wind-console.txt" 2>&1 || true

# ⑪ 转台检视一轮 + 多机位（console 零错误零警告判定源——含转台 0.5rad/s + 逆光 az245 +
#     侧方位 az110；解冻态转台 = 风动+旋转双活体）
ab console --clear >/dev/null 2>&1 || true
ab eval "window.__ventricosa.mount(); window.__ventricosa.unfreezeTime(); window.__ventricosa.turntable(0.5)" >/dev/null
ab wait 4000
ab eval "window.__ventricosa.turntable(0); window.__ventricosa.view({ distance: 4, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__ventricosa.view({ distance: 4, azimuthDeg: 110, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__ventricosa.unmount()" >/dev/null
ab wait 800

# console / errors / warns 回读（零错误零警告判定源）
ab console > "$TOOLS/4-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/4-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/4-warns-dump.txt" 2>&1 || true
echo "step4 capture done"
