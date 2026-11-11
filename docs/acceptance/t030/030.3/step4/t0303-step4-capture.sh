#!/usr/bin/env bash
# T030.3 Step 4 视觉验证拍摄（视觉验证员·D30 增量口径三必做 + 疑点触发 + 竹篱密植带语境横照主位
# + 点缀丛特写次位 + 风动三证据）。
# 派生自 030.2 t0302-step4-capture.sh + t0302-step4-wind-reshoot.sh（O-11 修正版合流——⑨ 风动段
# mount 后显式 unfreezeTime()，030.2 首拍教训不重蹈）；__nigra→__multiplex + 机位孝顺竹 M12 密丛
# 体量档（6.35m 包络——与 3c 同参 12m/35°/8° 保证 retake 差分成对）；**竹篱密植带 = 本成员语境横照
# 主位**：mountSlots({ spacing: 0.3 }) = 每米 ~3.3 丛 ⊂ Spec §8 竹篱密植锚 3–5 丛/m
# （株距 20–30cm——Single-source [7]，位 5 裁定不进 config、Step 4 布置面参数）；带形读向三机位
# az90 侧向 / az0 沿轴 / az45 透视 + 空参照（资产在场差分）。
# 用法：bash t0303-step4-capture.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.3/step4"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
mkdir -p "$FRAMES" "$TOOLS"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__multiplex" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__multiplex not ready"; exit 1; }

# 金丝雀：主视口 canvas 拓扑（尺寸 ≈ 主视口才可信——错绑小地图即弃用）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>{const r=c.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y)}}))" > "$TOOLS/canary-canvas.txt"

# ⓪ 空参照（M12 先定再卸——coverage 差分对的天空/地面参照帧，本批同光源）
ab eval "window.__multiplex.mount(); window.__multiplex.view(); window.__multiplex.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-empty-ref.png" >/dev/null

# ① 基线复拍 + 冻结内二连拍（批内确定性——与 3c-baseline-default 同参数逐位 diff：预期全落叶簇区
#    = freezeTime 冻结当下 uTime 的相位时点差设计内读向〔precedents/bamboo.md 判读纪律〕）
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-baseline-retake.png" >/dev/null
ab screenshot "$FRAMES/4-frozen-a.png" >/dev/null
ab wait 400
ab screenshot "$FRAMES/4-frozen-b.png" >/dev/null
ab eval "window.__multiplex.stats()" --json > "$TOOLS/stats-default.json"

# ② 重挂载确定性对（mount→unmount→mount 同参数——同批冻结时钟下应逐位零差）
ab eval "window.__multiplex.unmount()" >/dev/null
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-a.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-b.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null

# ③ alphonse 基线（花秆品种相量化帧；同批冻结时钟 ⇒ 与 retake 差分 = 纯色层信号）
ab eval "window.__multiplex.mount({ preset: \"alphonse\" }); window.__multiplex.freezeTime(); window.__multiplex.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-baseline-alphonse.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null

# ④ 双卡并排（跨卡几何恒等 stats + 视口裁剪帧 VLM「秆变叶不变」判读位）
ab eval "window.__multiplex.mountCards(); window.__multiplex.freezeTime(); window.__multiplex.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-cards-10m.png" >/dev/null
ab eval "window.__multiplex.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__multiplex.unmount()" >/dev/null

# ⑤ LOD 档间视觉复查（三构建档同框——体量连续无跳变判读 + A4 stats）
ab eval "window.__multiplex.mountLevels(); window.__multiplex.freezeTime(); window.__multiplex.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-levels-16m.png" >/dev/null
ab eval "window.__multiplex.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__multiplex.unmount()" >/dev/null

# ⑥ 尺度侧向帧（5m 地面网格对照——构造账秆高域仲裁位；az90 侧向）
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view({ distance: 20, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-scale-20m-az90.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null

# ⑦ 点缀丛特写（次位消费语境——庭园密丛单放置：单丛近位观丛帧）
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-accent-8m.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null

# ⑧ 竹篱密植带语境（本成员主位横照——Spec §8 密植锚 3–5 丛/m → spacing 0.3；多丛密植成带读向：
#     侧向带形 az90 + 沿轴纵深 az0 + 透视 az45 + 空参照；竹篱成相高度无数值源〔Spec §8 Unknown〕
#     ——取景按丛高锚 6.35m 级工程定档非篱高独立锚，记档不外推）
ab eval "window.__multiplex.mountSlots({ spacing: 0.3 }); window.__multiplex.freezeTime(); window.__multiplex.viewSlots({ distance: 12, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-hedge-12m-az90.png" >/dev/null
ab eval "window.__multiplex.viewSlots({ distance: 12, azimuthDeg: 0, elevationDeg: 5 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-hedge-12m-az0.png" >/dev/null
ab eval "window.__multiplex.viewSlots({ distance: 16, azimuthDeg: 45, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-hedge-16m-az45.png" >/dev/null
ab eval "window.__multiplex.stats()" --json > "$TOOLS/stats-hedge.json"
ab eval "window.__multiplex.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-hedge-empty-ref.png" >/dev/null

# ⑨ 风动证据 a/c：mount → **unfreezeTime() 解冻** → 三时刻（两两差分非零互异 + 全落丛区）
#    （030.2 O-11 教训：缺 unfreezeTime ⇒ 全局冻结旗标残留 ⇒ 三帧同相位无效——本段修正版）
ab eval "window.__multiplex.mount(); window.__multiplex.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 }); window.__multiplex.unfreezeTime()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-wind-t1.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t2.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t3.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null
ab wait 500
ab console > "$TOOLS/4-wind-console.txt" 2>&1 || true

# ⑩ 转台检视一轮 + 多机位（console 零错误零警告判定源——含转台；解冻态转台 = 风动+旋转双活体）
ab console --clear >/dev/null 2>&1 || true
ab eval "window.__multiplex.mount(); window.__multiplex.unfreezeTime(); window.__multiplex.turntable(0.5)" >/dev/null
ab wait 4000
ab eval "window.__multiplex.turntable(0); window.__multiplex.view({ distance: 12, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__multiplex.view({ distance: 12, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__multiplex.unmount()" >/dev/null
ab wait 800

# console / errors / warns 回读（零错误零警告判定源——四 dump 之三）
ab console > "$TOOLS/4-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/4-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/4-warns-dump.txt" 2>&1 || true
ab close >/dev/null 2>&1 || true
echo "step4 capture done"
