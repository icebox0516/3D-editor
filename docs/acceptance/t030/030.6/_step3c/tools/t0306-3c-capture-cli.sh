#!/usr/bin/env bash
# T030.6 Step 3c 出图驱动（agent-browser CLI 编辑器通道——t0304-3c-capture-cli.sh 逐行镜像派生：
# __propinqua→__fortunei + OUT t030/030.6/_step3c + 机位菲白竹 **地被近地面特写机位档**
# 〔view 3 缺省——0.49m 级地被矮丛主体 × 展幅口径 ×~2.7（包围球 ≈1.12m @3m——
# 族体量同构缩放带外特写档第二例〔ventricosa 1.88m @4m ≈ ×2.13 后——草本尺度档
# 体量再缩 + 展幅/体量比 ≈4.9 族内最大 ⇒ 距离按展幅口径 distance ≈ 冠幅 2.19m
# ×1.4〕；012.3 教训「机位按包围球体量校验」；地被消费语境近地面读向：机位高
# ≈0.67m 人立地被旁俯视带；viewCards 7 / viewSlots 13 / viewLevels 10 随冠幅取距〕；
# 判读与 coverage 口径沿 **竹族观叶条纹卡口径**〔绿支主读数（default 绿底叶幕 +
# 弱谱绿秆全材质面皆绿 moso 同型）+ 条纹白亮窗〔leafStripeWhite #dfe8d8 亮端低饱和
# ——净条纹差 = striped − default 双帧差分（双卡几何恒等 F5 ⇒ 差分 = 纯色层信号
# ——「叶变秆弱变」观叶主位读向〕〕——coverage-fortunei.mjs 承载〕；
# **基线帧走编辑器通道**（030.5 偏差①流程注记——Step 4 跨批像素对同构前提）；
# **转台 + 多机位一轮 = console 零错误零警告判定源**（含逆光/侧方位——3b GLSL
# 活体编译收口面：披针 7 叶谱 SDF + 条纹载波（band × rd + 远距混调残量）+ 两面色
# 叶背密毛灰绿 + 弱谱秆色 + 宿存箨节部浅色带 + 节相位反解 + 两尺度风动矮化再平衡 +
# 圆丘空间波 + 满秆门控）；**registry independentCanopy 通道页面内验证**（动态
# import speciesRegistry → fortunei 行工厂直调 → 328 恒值账——CanopySourceCache/
# proxy/materials 三处 registry 派生零代码改动的运行时承证）；3c 预验帧命名带
# 3c- 前缀——Step 4 正式帧另拍。
# 用法：bash t0306-3c-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.6/_step3c"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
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

# 空场（特写档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__fortunei.mount()" >/dev/null
ab eval "window.__fortunei.view()" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-empty.png" >/dev/null

# baseline default（地被近地面特写档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-default.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__fortunei.unmount()" >/dev/null

# baseline striped（条纹强化相量化帧——净条纹差的 striped 侧：双卡几何恒等 ⇒ 差分 = 纯色层）
ab eval "window.__fortunei.mount({ preset: \"striped\" }); window.__fortunei.freezeTime(); window.__fortunei.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-striped.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-striped.json"
ab eval "window.__fortunei.unmount()" >/dev/null

# 双卡并排（A default 常态白纹地被 ∥ B striped 条纹强化——观叶色层对照帧）
ab eval "window.__fortunei.mountCards(); window.__fortunei.freezeTime(); window.__fortunei.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-cards-7m.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__fortunei.unmount()" >/dev/null

# 8 槽全景（竹族第六例 8 槽横读——体量 × 姿态 × 龄相差异轴；Stage 缺省档 3.5m 网格 @13m）
ab eval "window.__fortunei.mountSlots(); window.__fortunei.freezeTime(); window.__fortunei.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-slots-13m.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__fortunei.unmount()" >/dev/null

# 档位三连（三构建档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口：
# 披针 7 叶谱 SDF 三档〔7 叶全形 / 7 叶简 / 团〕+ 条纹载波档位递减〔High 条带全读向 →
# Mid 降载 ×0.75 → Low 整体花叶混色〕的活体编译验证重点）
ab eval "window.__fortunei.mountLevels(); window.__fortunei.freezeTime(); window.__fortunei.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-levels-10m.png" >/dev/null
ab eval "window.__fortunei.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__fortunei.unmount()" >/dev/null

# 地被近帧 1.5m（观叶条纹身份主位承重——白条纹载波近距细读：5–10 条/叶 × 单条 1–5mm
# 条带逐条可辨档 + 密集圆丘丛相 + 秆被叶幕遮蔽读向）
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.view({ distance: 1.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-near-1p5-default.png" >/dev/null
ab eval "window.__fortunei.mount({ preset: \"striped\" }); window.__fortunei.freezeTime(); window.__fortunei.view({ distance: 1.5, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-near-1p5-striped.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；两尺度风动矮化再平衡活体观察）
ab eval "window.__fortunei.mount(); window.__fortunei.freezeTime(); window.__fortunei.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__fortunei.turntable(0); window.__fortunei.view({ distance: 3, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-backlit-3m-az245.png" >/dev/null
ab eval "window.__fortunei.view({ distance: 3, azimuthDeg: 110, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-side-3m-az110.png" >/dev/null
ab eval "window.__fortunei.unmount()" >/dev/null

# registry independentCanopy 通道页面内验证（动态 import——fortunei 行工厂直调
# 328 恒值账 + 双卡 geometry FNV 同源；CanopySourceCache/proxy/materials 三处
# registry 派生零代码改动的运行时承证）
ab eval "(async () => { const reg = await import('/src/runtime/procedural/tree/speciesRegistry.ts'); const dom = await import('/src/domain/assets/index.ts'); const row = reg.SPECIES_REGISTRY.fortunei; const seed = dom.morphSeedOf('asset_bamboo_fortunei', 0); const a = row.independentCanopy(seed, 'default'); const b = row.independentCanopy(seed, 'striped'); const culmA = a.geometry.groups[0].count / 3, cardA = a.geometry.groups[1].count / 3; const pos = a.geometry.getAttribute('position'); let hA = 2166136261; for (let i = 0; i < pos.array.length; i++) { hA ^= pos.array[i]; hA = Math.imul(hA, 16777619) >>> 0; } const posB = b.geometry.getAttribute('position'); let hB = 2166136261; for (let i = 0; i < posB.array.length; i++) { hB ^= posB.array[i]; hB = Math.imul(hB, 16777619) >>> 0; } return JSON.stringify({ assetId: row.assetId, independentCanopy: typeof row.independentCanopy, culmLines: culmA, shellCards: cardA, total: culmA + cardA, geoFnvA: hA, geoFnvB: hB, geometryIdentical: hA === hB, depthIdentical: a.customDepthMaterial === undefined ? 'n/a' : 'two-instances', materialArray: Array.isArray(a.material) ? a.material.length : 1 }); })()" --json > "$TOOLS/stats-canopy-registry.json" 2>&1 || true

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/3c-warns-dump.txt" 2>&1 || true

echo "capture done → $OUT"
