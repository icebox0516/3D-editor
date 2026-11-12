#!/usr/bin/env bash
# T030.4 Step 4 视觉验证拍摄（取证员·D30 增量口径三必做 + 疑点触发 + 语境横照双主位〔竹径列植 +
# 园区背景密植带——任务书位 5 裁定〕+ 点缀丛次位 + 风动三证据）。
# 派生自 030.3 t0303-step4-capture.sh（__multiplex→__propinqua + 机位早园竹 M12 体量档——
# 7.93m 包络 @12m ≈ ×1.51，与 3c 同参 12/35/8 保证 retake 差分成对；风动段含 unfreezeTime
# ——030.2 O-11 教训修正版沿袭）；差异段：
#   · 双卡 = default 常态混龄三调相 ∥ powder 幼相白粉特化（moso powder 同型第二例）；
#   · 近帧特写 6m 双卡各一（白粉带状近节/基部暗紫/裸秆段/中密散布秆列细读位——3c 判读缺口
#     归 Step 4 承接）；
#   · 跨资产同机位比例帧（030.3 O-6 比例法）：__nigra / __multiplex 各自 M12 同参帧
#     （12/35/8 + day + freeze——各 Stage view() 缺省即本参）——判读员量丛体像素高比
#     vs 构造包络账 7.9258/6.7762/6.3528；
#   · 语境横照主位① 竹径列植：mountSlots({spacing: 3.0})——工程列植间距定档记档
#     （Spec §8 数值 Unknown：moso 竹径锚 4–6m 大型竹口径 × 体量折减 0.5–0.6 → 2.4–3.0m
#     上沿取 3.0m；行间通道即竹径走道）；az90 沿列线纵深位 / az0 正面带形位 / az45 透视位；
#   · 语境横照主位② 园区背景密植带：mountSlots({spacing: 2.0})——11 秆/(2×2)m² = 2.75 株/m²
#     ⊂ 园林密植轨 2–8 株/m²（DB11 5–8 / 苗圃 3.0–3.7 / 园艺 2–4 三源带内）；az90 沿带纵深
#     （绿屏连续体——冠幅 3.9 > 行距 2 上部合并）+ az0 正面近连续竖向遮挡体；
#   · 语境次位 点缀丛特写 8m（030.2 同构留档）；
#   · 各语境空参照 = 同机位 unmount 后连拍（相机不位移——030.3 hedge-empty 同法）。
# 用法：bash t0304-step4-capture.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.4/step4"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
mkdir -p "$FRAMES" "$TOOLS"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__propinqua" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__propinqua not ready"; exit 1; }

# 金丝雀：主视口 canvas 拓扑（与 030.3 逐位一致才可信——错绑小地图即弃用）
ab eval "JSON.stringify(Array.from(document.querySelectorAll('canvas')).map(c=>{const r=c.getBoundingClientRect();return {w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x),y:Math.round(r.y)}}))" > "$TOOLS/canary-canvas.txt"

# ⓪ 空参照（M12 先定再卸——coverage 差分对的天空/地面参照帧，本批同光源）
ab eval "window.__propinqua.mount(); window.__propinqua.view(); window.__propinqua.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-empty-ref.png" >/dev/null

# ① 基线复拍 + 冻结内二连拍（批内确定性——与 3c-baseline-default 同参数逐位 diff：预期全落
#    叶簇区 = freezeTime 冻结当下 uTime 相位时点差设计内读向〔precedents/bamboo.md 判读纪律〕）
ab eval "window.__propinqua.mount(); window.__propinqua.freezeTime(); window.__propinqua.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-baseline-retake.png" >/dev/null
ab screenshot "$FRAMES/4-frozen-a.png" >/dev/null
ab wait 400
ab screenshot "$FRAMES/4-frozen-b.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-default.json"

# ② 重挂载确定性对（mount→unmount→mount 同参数——同批冻结时钟下应逐位零差）
ab eval "window.__propinqua.unmount()" >/dev/null
ab eval "window.__propinqua.mount(); window.__propinqua.freezeTime(); window.__propinqua.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-a.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null
ab eval "window.__propinqua.mount(); window.__propinqua.freezeTime(); window.__propinqua.view()" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/4-det-b.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null

# ③ powder 基线（幼相白粉特化相量化帧；同批冻结时钟 ⇒ 与 retake 差分 = 纯色层信号）
ab eval "window.__propinqua.mount({ preset: \"powder\" }); window.__propinqua.freezeTime(); window.__propinqua.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-baseline-powder.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null

# ④ 双卡并排（跨卡几何恒等 stats + 视口裁剪帧「秆变叶不变」判读位）
ab eval "window.__propinqua.mountCards(); window.__propinqua.freezeTime(); window.__propinqua.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-cards-10m.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__propinqua.unmount()" >/dev/null

# ⑤ LOD 档间视觉复查（三构建档同框——体量连续无跳变判读 + A4 stats）
ab eval "window.__propinqua.mountLevels(); window.__propinqua.freezeTime(); window.__propinqua.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-levels-16m.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__propinqua.unmount()" >/dev/null

# ⑥ 近帧特写 6m 双卡（白粉带状近节/基部暗紫/裸秆段 0.40–0.50×h/中密散布秆列细读——
#    M12 白粉带亚厘米档弱可读 ⇒ 近帧细读承证；030.2 accent-8m 同构位前移 6m）
ab eval "window.__propinqua.mount(); window.__propinqua.freezeTime(); window.__propinqua.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-near-6m-default.png" >/dev/null
ab eval "window.__propinqua.mount({ preset: \"powder\" }); window.__propinqua.freezeTime(); window.__propinqua.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-near-6m-powder.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null

# ⑦ 尺度侧向帧（5m 地面网格对照——构造账秆高域仲裁位；az90 侧向）
ab eval "window.__propinqua.mount(); window.__propinqua.freezeTime(); window.__propinqua.view({ distance: 20, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-scale-20m-az90.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null

# ⑧ 跨资产同机位比例帧（030.3 O-6 比例法——M12 同参 12/35/8 + day + freeze 逐丛单挂；
#    判读员量丛体本体像素高：propinqua 侧 = 4-baseline-retake；构造包络账 7.9258/6.7762/6.3528）
ab eval "window.__nigra.mount(); window.__nigra.freezeTime(); window.__nigra.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-nigra-12m.png" >/dev/null
ab eval "window.__nigra.unmount()" >/dev/null
ab wait 600
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-xasset-multiplex-12m.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null

# ⑨ 点缀丛特写（次位消费语境——孤植/丛植点缀庭院：单丛近位观丛帧，030.2 同构）
ab eval "window.__propinqua.mount(); window.__propinqua.freezeTime(); window.__propinqua.view({ distance: 8, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-accent-8m.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null

# ⑩ 语境横照主位① 竹径列植（spacing 3.0 = moso 4–6m 锚 × 体量折减上沿；行间 3m 通道 = 竹径
#    走道；三机位各挂各拍 + unmount 后同机位空参照〔相机不位移——在场差分对〕）
ab eval "window.__propinqua.mountSlots({ spacing: 3.0 }); window.__propinqua.freezeTime(); window.__propinqua.viewSlots({ distance: 14, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-path-14m-az90.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-path-empty-az90.png" >/dev/null
ab eval "window.__propinqua.mountSlots({ spacing: 3.0 }); window.__propinqua.freezeTime(); window.__propinqua.viewSlots({ distance: 14, azimuthDeg: 0, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-path-14m-az0.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-path-empty-az0.png" >/dev/null
ab eval "window.__propinqua.mountSlots({ spacing: 3.0 }); window.__propinqua.freezeTime(); window.__propinqua.viewSlots({ distance: 14, azimuthDeg: 45, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-path-14m-az45.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-path.json"
ab eval "window.__propinqua.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-path-empty-az45.png" >/dev/null

# ⑪ 语境横照主位② 园区背景密植带（spacing 2.0 → 2.75 株/m² ⊂ 园林密植轨 2–8；
#     az90 沿带纵深 = 绿屏连续体读向 / az0 正面近连续竖向遮挡体 + 同机位空参照）
ab eval "window.__propinqua.mountSlots({ spacing: 2.0 }); window.__propinqua.freezeTime(); window.__propinqua.viewSlots({ distance: 14, azimuthDeg: 90, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-grove-14m-az90.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-grove-empty-az90.png" >/dev/null
ab eval "window.__propinqua.mountSlots({ spacing: 2.0 }); window.__propinqua.freezeTime(); window.__propinqua.viewSlots({ distance: 14, azimuthDeg: 0, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-grove-14m-az0.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-grove.json"
ab eval "window.__propinqua.unmount()" >/dev/null
ab wait 1000
ab screenshot "$FRAMES/4-grove-empty-az0.png" >/dev/null

# ⑫ 风动证据 a/c：mount → **unfreezeTime() 解冻** → 三时刻（两两差分非零互异 + 全落丛区）
#    （030.2 O-11 教训修正版沿袭：缺 unfreezeTime ⇒ 全局冻结旗标残留 ⇒ 三帧同相位无效）
ab eval "window.__propinqua.mount(); window.__propinqua.view({ distance: 12, azimuthDeg: 35, elevationDeg: 8 }); window.__propinqua.unfreezeTime()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/4-wind-t1.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t2.png" >/dev/null
ab wait 900
ab screenshot "$FRAMES/4-wind-t3.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null
ab wait 500
ab console > "$TOOLS/4-wind-console.txt" 2>&1 || true

# ⑬ 转台检视一轮 + 多机位（console 零错误零警告判定源——含转台 0.5rad/s + 逆光 az245 +
#     侧方位 az118；解冻态转台 = 风动+旋转双活体）
ab console --clear >/dev/null 2>&1 || true
ab eval "window.__propinqua.mount(); window.__propinqua.unfreezeTime(); window.__propinqua.turntable(0.5)" >/dev/null
ab wait 4000
ab eval "window.__propinqua.turntable(0); window.__propinqua.view({ distance: 12, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__propinqua.view({ distance: 12, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1000
ab eval "window.__propinqua.unmount()" >/dev/null
ab wait 800

# console / errors / warns 回读（零错误零警告判定源——四 dump 之三）
ab console > "$TOOLS/4-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/4-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/4-warns-dump.txt" 2>&1 || true
ab close >/dev/null 2>&1 || true
echo "step4 capture done"
