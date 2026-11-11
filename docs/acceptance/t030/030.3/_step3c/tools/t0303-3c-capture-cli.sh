#!/usr/bin/env bash
# T030.3 Step 3c 出图驱动（agent-browser CLI 通道——t0302-3c-capture-cli.sh 逐行镜像派生：
# __nigra→__multiplex + OUT t030/030.3/_step3c + 机位孝顺竹 **M12 密丛体量档**〔view 12
# 缺省——6.35m 包络主体 ×~1.89 缩放档（moso M25 @13.67m ≈ ×1.8 / nigra M12 @6.78m
# ≈ ×1.77 的体量同构档）；012.3 教训「机位按包围球体量校验」——4–7m 级丛取 M12；
# M12 = 半身视角丛身带 = 丛构式判读语境机位双承〕；viewCards 10 / viewSlots 24 /
# viewLevels 16 随冠幅取距〕；判读与 coverage 口径沿 **竹族观秆品种卡口径**
# 〔绿支主读数（default 绿秆全材质面皆绿——moso 同型）+ 花秆黄调亮窗〔alphonse
# 黄底条纹 #cec16e/#d8d9c4 亮端 r−b ≥ 20——净花秆差 = alphonse − default 双帧
# 差分（双卡几何恒等 F5 ⇒ 差分 = 纯色层信号）〕〕——coverage-multiplex.mjs 承载〕；
# **转台 + 多机位一轮 = console 零错误零警告判定源**（含逆光/侧方位——3b GLSL
# 活体编译收口面：线形密簇 5–9 叶 SDF + 亚像素退化门 + 弱龄相谱 lerp + alphonse
# 轴向条纹图案 + 节间连续/过节变化 + 两尺度风动 + 密丛空间波 + 满秆门控）；
# **registry independentCanopy 通道页面内验证**（动态 import speciesRegistry →
# multiplex 行工厂直调 → 328 恒值账——CanopySourceCache/proxy/materials 三处
# registry 派生零代码改动的运行时承证）；3c 预验帧命名带 3c- 前缀——Step 4
# 正式帧另拍。
# 用法：bash t0303-3c-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t030/030.3/_step3c"
FRAMES="$OUT/frames"
TOOLS="$OUT/tools"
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

# 空场（M12 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__multiplex.mount()" >/dev/null
ab eval "window.__multiplex.view()" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-empty.png" >/dev/null

# baseline default（M12 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-default.png" >/dev/null
ab eval "window.__multiplex.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__multiplex.unmount()" >/dev/null

# baseline alphonse（花秆品种相量化帧——净花秆差的 alphonse 侧：双卡几何恒等 ⇒ 差分 = 纯色层）
ab eval "window.__multiplex.mount({ preset: \"alphonse\" }); window.__multiplex.freezeTime(); window.__multiplex.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-alphonse.png" >/dev/null
ab eval "window.__multiplex.stats()" --json > "$TOOLS/stats-alphonse.json"
ab eval "window.__multiplex.unmount()" >/dev/null

# 双卡并排（A default 原变种绿秆常态 ∥ B alphonse 花秆品种相——色层对照帧）
ab eval "window.__multiplex.mountCards(); window.__multiplex.freezeTime(); window.__multiplex.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-cards-10m.png" >/dev/null
ab eval "window.__multiplex.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__multiplex.unmount()" >/dev/null

# 双卡差分帧（净花秆信号——coverage-multiplex.mjs 双帧输入对面）
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view()" >/dev/null
ab wait 1500
ab eval "window.__multiplex.mount({ preset: \"alphonse\" }); window.__multiplex.freezeTime(); window.__multiplex.view()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-baseline-alphonse.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null

# 8 槽全景（竹族第三例 8 槽横读——体量 × 姿态 × 龄相三差异轴 + branchStart 域槽差异；
# Stage 缺省档 6m 网格 @24m）
ab eval "window.__multiplex.mountSlots(); window.__multiplex.freezeTime(); window.__multiplex.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-slots-24m.png" >/dev/null
ab eval "window.__multiplex.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__multiplex.unmount()" >/dev/null

# 档位三连（三构建档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口：
# 线形密簇 SDF 三档〔9 叶全形/9 叶简/团〕+ 弱龄相谱 + alphonse 条纹 High 档位
# 递减的活体编译验证重点）
ab eval "window.__multiplex.mountLevels(); window.__multiplex.freezeTime(); window.__multiplex.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-levels-16m.png" >/dev/null
ab eval "window.__multiplex.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__multiplex.unmount()" >/dev/null

# 丛构式近帧 6m（丛生式首证承重位——抱团密丛基部秆列密置 + 伞形上宽下窄轮廓 +
# 满秆枝叶通体绿量 + 花秆条纹秆身细读；@6m 距 6.35m 丛 = 近半身视角丛身带）
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-near-6m-default.png" >/dev/null
ab eval "window.__multiplex.mount({ preset: \"alphonse\" }); window.__multiplex.freezeTime(); window.__multiplex.view({ distance: 6, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
ab wait 1500
ab screenshot "$FRAMES/3c-near-6m-alphonse.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；两尺度风动活体观察）
ab eval "window.__multiplex.mount(); window.__multiplex.freezeTime(); window.__multiplex.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__multiplex.turntable(0); window.__multiplex.view({ distance: 12, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-baseline-backlit-12m.png" >/dev/null
ab eval "window.__multiplex.view({ distance: 12, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$FRAMES/3c-baseline-side-12m.png" >/dev/null
ab eval "window.__multiplex.unmount()" >/dev/null

# registry independentCanopy 通道页面内验证（动态 import——multiplex 行工厂直调
# 328 恒值账 + 双卡 geometry/depth FNV 同源；CanopySourceCache/proxy/materials
# 三处 registry 派生零代码改动的运行时承证）
ab eval "(async () => { const reg = await import('/src/runtime/procedural/tree/speciesRegistry.ts'); const dom = await import('/src/domain/assets/index.ts'); const row = reg.SPECIES_REGISTRY.multiplex; const seed = dom.morphSeedOf('asset_bamboo_multiplex', 0); const a = row.independentCanopy(seed, 'default'); const b = row.independentCanopy(seed, 'alphonse'); const culmA = a.geometry.groups[0].count / 3, cardA = a.geometry.groups[1].count / 3; const pos = a.geometry.getAttribute('position'); let hA = 2166136261; for (let i = 0; i < pos.array.length; i++) { hA ^= pos.array[i]; hA = Math.imul(hA, 16777619) >>> 0; } const posB = b.geometry.getAttribute('position'); let hB = 2166136261; for (let i = 0; i < posB.array.length; i++) { hB ^= posB.array[i]; hB = Math.imul(hB, 16777619) >>> 0; } return JSON.stringify({ assetId: row.assetId, independentCanopy: typeof row.independentCanopy, culmLines: culmA, shellCards: cardA, total: culmA + cardA, geoFnvA: hA, geoFnvB: hB, geometryIdentical: hA === hB, depthIdentical: a.customDepthMaterial === undefined ? 'n/a' : 'two-instances', materialArray: Array.isArray(a.material) ? a.material.length : 1 }); })()" --json > "$TOOLS/stats-canopy-registry.json" 2>&1 || true

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true
ab console --type warn > "$TOOLS/3c-warns-dump.txt" 2>&1 || true

echo "capture done → $OUT"
