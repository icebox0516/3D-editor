#!/usr/bin/env bash
# T030.6 Step 4 视觉验证拍摄（视觉验收员·D30 增量口径三必做 + 疑点触发 + 语境横照
# 〔地被片植主位 + 镶边窄带次位——Step 1 位 7 裁定；生产配方归 T003 记档〕
# + 风动三证据）。派生自 030.5 t0305-step4-capture.sh（__ventricosa→__fortunei + 机位
# M3 地被近地面特写档〔0.49m 级地被矮丛 @3m ≈ ×2.7 族体量带外特写档第二例——Stage
# view() 缺省即本参，与 3c 3c-baseline-default 同参保证 retake 跨批差分成对〔030.6 3c
# = 编辑器通道——030.5 偏差①流程注记落地，跨批像素对前提恢复〕〕；风动段含
# unfreezeTime——030.2 O-11 教训修正版沿袭）；差异段：
#   · 双卡成员（default 常态白纹 ∥ striped 条纹强化——位 2/3 观叶主位）：cards 双卡排
#     + 近帧 1.5m 双卡对照段（白条纹载波细读主位 = 观叶身份主位承重——5–10 条/叶
#     单条 1–5mm 级 @1.5m 可辨档 vs @3m/6m 档位递减读向）；
#   · 跨资产同机位比例帧（030.3 O-6 比例法）：M6 主量位（fortunei 0.4866 / ventricosa
#     1.8828 两小体量资产 @6m 像素可量不裁剪；multiplex 6.35 @6m 裁剪留档）
#     + M12 留档帧三资产（fortunei/ventricosa/multiplex/nigra——量级对照非量化位，
#     030.5 M4 留档法同型）；
#   · LOD 双方位（030.5 教训：az35 档 high 丛被 mid 丛视线遮挡——补 az90 侧向帧）；
#   · 语境横照主位 地被片植：mountSlots({spacing: 1.4})——8 丛 × 1.4m「冠带交叠成片」
#     工程布置（冠幅 2.11–2.30 > 1.4m ⇒ 圆丘冠带交叠成连续地被毯——Spec §3「水平
#     扩展成片」读向；DB11/T 1128「10–12 丛/m²」= 分株栽植密度锚〔繁殖单元 3–5 茎秆
#     /小株丛〕非成龄丛锚——成龄资产丛 11 秆 × 冠幅 2.2m 布置取交叠成片读向，生产
#     配方归 T003 记档）；az35 俯瞰主位（el16 地被俯视带）/ az90 沿带纵深 / az0 正面
#     + 空参照；
#   · 语境次位 镶边窄带：mountSlots({spacing: 0.9}) az0 正面 + az35 留档（花坛镶边
#     双排密带读向——Spec §7 五式）；林下覆盖语境无上层乔木资产记档归 T003；
#   · 各语境空参照 = 同机位 unmount 后连拍（相机不位移）。
# 用法：bash t0306-step4-capture.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.6/step4"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
mkdir -p "$FRAMES" "$TOOLS"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__fortunei" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__fortunei not ready"; exit 1; }

# 金丝雀：主视口 canvas 拓扑（与 030.3/030.4/030.5 逐位一致才可信——错绑小地图即弃用）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>{const r=c.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y)}}))" > "$TOOLS/canary-canvas.txt"

# ⓪ 空参照（M3 先定再卸——coverage 差分对的天空/地面参照帧，本批同光源）
ab eval "window.__fortunei.mount(); window.__fortunei.view(); window.__fortunei.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-empty-ref.png" >/dev/null

# ① 基线复拍 + 冻结内二连拍（批内确定性——与 3c 3c-baseline-default 同参数逐位 diff：
#    编辑器通道同构跨批对恢复；预期全落叶簇区 = freezeTime 冻结当下 uTime 相位时点差
#    设计内读向〔precedents/bamboo.md〕）
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-baseline-retake.png" >/dev/null
ab screenshot "$FRAMES/4-frozen-a.png" >/dev/null
ab wait 400
ab screenshot "$FRAMES/4-frozen-b.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-default.json"

# ② 重挂载确定性对（mount→unmount→mount 同参数——同批冻结时钟下应逐位零差）
ab eval "window.__fortunei.unmount()" >/dev/null
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-a.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-b.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null

# ③ 双卡排（族四件式结构——default ∥ striped 观叶色层对照；双卡几何恒等 F5 的页面读数）
ab eval "window.__fortunei.mountCards(); window.__fortunei.freezeTime(); window.__fortunei.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-cards-7m.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__fortunei.unmount()" >/dev/null

# ④ 近帧 1.5m 双卡对照（白条纹载波细读主位——观叶身份主位承重；3c step-06/07 同参复证）
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.view({ distance: 1.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-near-1p5-default.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 600
ab eval "window.__fortunei.mount({ preset: 'striped' }); window.__fortunei.freezeTime(); window.__fortunei.view({ distance: 1.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-near-1p5-striped.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null

# ⑤ LOD 档间视觉复查双方位（三构建档同框——体量连续无跳变判读 + A4 stats；
#    az35 + az90 侧向〔030.5 教训：az35 档 high 丛可能被 mid 丛视线遮挡〕）
ab eval "window.__fortunei.mountLevels(); window.__fortunei.freezeTime(); window.__fortunei.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-levels-10m.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 600
ab eval "window.__fortunei.mountLevels(); window.__fortunei.freezeTime(); window.__fortunei.viewLevels({ distance: 10, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-levels-10m-az90.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null

# ⑥ 尺度侧向帧（5m 地面网格对照——构造账仲裁位；az90 侧向；0.49m 级地被丛取 6m 近档）
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.view({ distance: 6, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-scale-6m-az90.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null

# ⑦ 跨资产 M6 主量位（6/35/8 + freeze 逐丛单挂；fortunei 侧 = 4-xasset-fortunei-6m；
#    构造包络账 fortunei 0.4866 / ventricosa 1.8828——两小体量可量；multiplex 6.3528 裁剪留档）
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-fortunei-6m.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 600
ab eval "window.__ventricosa.mount(); window.__ventricosa.freezeTime(); window.__ventricosa.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-ventricosa-6m.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null
ab wait 600
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-multiplex-6m.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null

# ⑧ 跨资产 M12 留档帧（12/35/8 + freeze 逐丛单挂——量级对照非量化位；nigra 一并留档）
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-fortunei-12m.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 600
ab eval "window.__ventricosa.mount(); window.__ventricosa.freezeTime(); window.__ventricosa.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-ventricosa-12m.png" >/dev/null
ab eval "window.__ventricosa.unmount()" >/dev/null
ab wait 600
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-multiplex-12m.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null
ab wait 600
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-nigra-12m.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null
ab wait 600
ab eval "window.__fortunei.mount(); window.__fortunei.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 }); window.__fortunei.unmount()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-empty-12m.png" >/dev/null

# ⑨ 语境横照主位 地被片植（mountSlots spacing 1.4——冠带交叠成片：冠幅 2.11–2.30 > 1.4m
#     ⇒ 圆丘冠带交叠成连续地被毯；网格跨 = 3×1.4+2.3 ≈ 6.5m → d=8 留边；
#     az35 el16 俯瞰主位 / az90 沿带纵深 / az0 正面 + 空参照）
ab eval "window.__fortunei.mountSlots({ spacing: 1.4 }); window.__fortunei.freezeTime(); window.__fortunei.viewSlots({ distance: 8, azimuthDeg: 35, elevationDeg: 16 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-groundcover-8m-az35.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-groundcover-empty-az35.png" >/dev/null
ab eval "window.__fortunei.mountSlots({ spacing: 1.4 }); window.__fortunei.freezeTime(); window.__fortunei.viewSlots({ distance: 8, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-groundcover-8m-az90.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-groundcover-empty-az90.png" >/dev/null
ab eval "window.__fortunei.mountSlots({ spacing: 1.4 }); window.__fortunei.freezeTime(); window.__fortunei.viewSlots({ distance: 8, azimuthDeg: 0, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-groundcover-8m-az0.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-groundcover.json"
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-groundcover-empty-az0.png" >/dev/null

# ⑩ 语境次位 镶边窄带（mountSlots spacing 0.9——双排密带：跨 = 3×0.9+2.3 ≈ 5m → d=6；
#     az0 正面 / az35 留档；花坛镶边双排密带读向 Spec §7；空参照 az0）
ab eval "window.__fortunei.mountSlots({ spacing: 0.9 }); window.__fortunei.freezeTime(); window.__fortunei.viewSlots({ distance: 6, azimuthDeg: 0, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-edging-6m-az0.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-edging-empty-az0.png" >/dev/null
ab eval "window.__fortunei.mountSlots({ spacing: 0.9 }); window.__fortunei.freezeTime(); window.__fortunei.viewSlots({ distance: 6, azimuthDeg: 35, elevationDeg: 16 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-edging-6m-az35.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-edging.json"
ab eval "window.__fortunei.unmount()" >/dev/null

# ⑪ 风动证据 a/c：mount → unfreezeTime() 解冻 → 三时刻（两两差分非零互异 + 全落丛区）
ab eval "window.__fortunei.mount(); window.__fortunei.view(); window.__fortunei.unfreezeTime()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-wind-t1.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t2.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t3.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 500
ab console > "$TOOLS/4-wind-console.txt" 2>&1 || true

# ⑫ 转台检视一轮 + 多机位（console 零错误零警告判定源——含转台 0.5rad/s + 逆光 az245 +
#     侧方位 az110；解冻态转台 = 风动+旋转双活体）
ab console --clear >/dev/null 2>&1 || true
ab eval "window.__fortunei.mount(); window.__fortunei.unfreezeTime(); window.__fortunei.turntable(0.5)" >/dev/null
ab wait 4000
ab eval "window.__fortunei.turntable(0); window.__fortunei.view({ distance: 3, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__fortunei.view({ distance: 3, azimuthDeg: 110, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 800

# console / errors / warns 回读（零错误零警告判定源）
ab console > "$TOOLS/4-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/4-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/4-warns-dump.txt" 2>&1 || true
echo "step4 capture done"
