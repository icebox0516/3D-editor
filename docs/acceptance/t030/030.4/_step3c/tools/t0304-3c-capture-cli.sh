#!/usr/bin/env bash
# T030.4 Step 3c 出图驱动（agent-browser CLI 通道——t0303-3c-capture-cli.sh 逐行镜像派生：
# __multiplex→__propinqua + OUT t030/030.4/_step3c + 机位早园竹 **M12 散生中型丛体量档**
# 〔view 12 缺省——7.93m 包络主体 ×~1.51 缩放带内档（moso M25 @13.67m ≈ ×1.83 /
# nigra M12 @6.78m ≈ ×1.77 / multiplex M12 @6.35m ≈ ×1.89 的体量同构带内档；
# 任务书位 3 预定位 M12——6m 级中型丛半身视角丛身带，观秆白粉/裸秆段/中密散布
# 秆列读向双承；012.3 教训「机位按包围球体量校验」〕；viewCards 10 / viewSlots 24 /
# viewLevels 16 随冠幅取距〕；判读与 coverage 口径沿 **竹族观秆幼相卡口径**
# 〔绿支主读数（default 绿秆全材质面皆绿——moso/multiplex 同型）+ 白粉亮窗
# 〔powder culmPowder #c6cdb8 亮端低饱和——净白粉差 = powder − default 双帧差分
# （双卡几何恒等 F5 ⇒ 差分 = 纯色层信号）〕〕——coverage-propinqua.mjs 承载〕；
# **转台 + 多机位一轮 = console 零错误零警告判定源**（含逆光/侧方位——3b GLSL
# 活体编译收口面：披针大叶 3 叶 SDF + 亚像素退化门 + 弱龄相谱两点 lerp + powder
# ageT 重映射白粉带状/基部暗紫双门控 + 节相位反解 + 两尺度风动 + 中密空间波 +
# 梢段门控）；**registry independentCanopy 通道页面内验证**（动态 import
# speciesRegistry → propinqua 行工厂直调 → 396 恒值账——CanopySourceCache/proxy/
# materials 三处 registry 派生零代码改动的运行时承证）；3c 预验帧命名带 3c- 前缀
# ——Step 4 正式帧另拍。
# 用法：bash t0304-3c-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.4/_step3c"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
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

# 空场（M12 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__propinqua.mount()" >/dev/null
ab eval "window.__propinqua.view()" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-empty.png" >/dev/null

# baseline default（M12 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__propinqua.mount(); window.__propinqua.freezeTime(); window.__propinqua.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-default.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__propinqua.unmount()" >/dev/null

# baseline powder（幼相白粉特化相量化帧——净白粉差的 powder 侧：双卡几何恒等 ⇒ 差分 = 纯色层）
ab eval "window.__propinqua.mount({ preset: \"powder\" }); window.__propinqua.freezeTime(); window.__propinqua.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-powder.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-powder.json"
ab eval "window.__propinqua.unmount()" >/dev/null

# 双卡并排（A default 常态混龄三调相 ∥ B powder 幼相白粉特化——色层对照帧）
ab eval "window.__propinqua.mountCards(); window.__propinqua.freezeTime(); window.__propinqua.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-cards-10m.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__propinqua.unmount()" >/dev/null

# 8 槽全景（竹族第四例 8 槽横读——体量 × 姿态 × 龄相三差异轴；Stage 缺省档 6m 网格 @24m）
ab eval "window.__propinqua.mountSlots(); window.__propinqua.freezeTime(); window.__propinqua.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-slots-24m.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__propinqua.unmount()" >/dev/null

# 档位三连（三构建档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口：
# 披针大叶 3 叶 SDF 三档〔3 叶全形/3 叶简/团〕+ 弱龄相谱 + powder 白粉/暗紫双门控
# 档位递减的活体编译验证重点）
ab eval "window.__propinqua.mountLevels(); window.__propinqua.freezeTime(); window.__propinqua.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-levels-16m.png" >/dev/null
ab eval "window.__propinqua.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__propinqua.unmount()" >/dev/null

# 散生中密近帧 6m（散生式中位谱位承重位——中密散布秆列 + 裸秆段 + 白粉带状/基部
# 暗紫秆身细读；@6m 距 7.93m 丛 = 近半身视角丛身带）
ab eval "window.__propinqua.mount(); window.__propinqua.freezeTime(); window.__propinqua.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-near-6m-default.png" >/dev/null
ab eval "window.__propinqua.mount({ preset: \"powder\" }); window.__propinqua.freezeTime(); window.__propinqua.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-near-6m-powder.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；两尺度风动活体观察）
ab eval "window.__propinqua.mount(); window.__propinqua.freezeTime(); window.__propinqua.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__propinqua.turntable(0); window.__propinqua.view({ distance: 12, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-baseline-backlit-12m.png" >/dev/null
ab eval "window.__propinqua.view({ distance: 12, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-baseline-side-12m.png" >/dev/null
ab eval "window.__propinqua.unmount()" >/dev/null

# registry independentCanopy 通道页面内验证（动态 import——propinqua 行工厂直调
# 396 恒值账 + 双卡 geometry FNV 同源；CanopySourceCache/proxy/materials 三处
# registry 派生零代码改动的运行时承证）
ab eval "(async () => { const reg = await import('/src/runtime/procedural/tree/speciesRegistry.ts'); const dom = await import('/src/domain/assets/index.ts'); const row = reg.SPECIES_REGISTRY.propinqua; const seed = dom.morphSeedOf('asset_bamboo_propinqua', 0); const a = row.independentCanopy(seed, 'default'); const b = row.independentCanopy(seed, 'powder'); const culmA = a.geometry.groups[0].count / 3, cardA = a.geometry.groups[1].count / 3; const pos = a.geometry.getAttribute('position'); let hA = 2166136261; for (let i = 0; i < pos.array.length; i++) { hA ^= pos.array[i]; hA = Math.imul(hA, 16777619) >>> 0; } const posB = b.geometry.getAttribute('position'); let hB = 2166136261; for (let i = 0; i < posB.array.length; i++) { hB ^= posB.array[i]; hB = Math.imul(hB, 16777619) >>> 0; } return JSON.stringify({ assetId: row.assetId, independentCanopy: typeof row.independentCanopy, culmLines: culmA, shellCards: cardA, total: culmA + cardA, geoFnvA: hA, geoFnvB: hB, geometryIdentical: hA === hB, depthIdentical: a.customDepthMaterial === undefined ? 'n/a' : 'two-instances', materialArray: Array.isArray(a.material) ? a.material.length : 1 }); })()" --json > "$TOOLS/stats-canopy-registry.json" 2>&1 || true

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/3c-warns-dump.txt" 2>&1 || true

echo "capture done → $OUT"
