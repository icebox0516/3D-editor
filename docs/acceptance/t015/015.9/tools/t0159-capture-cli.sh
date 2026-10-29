#!/usr/bin/env bash
# T015.9 出图驱动（agent-browser CLI 通道——t0158-capture-cli.sh 逐行镜像派生：
# __coreopsis→__cosmos + OUT 015.9 + 机位距离档换波斯菊 **M8 大体量端·消费成员**
# 〔view 8 缺省——slot-0 default 涌现 0.93 ×~7 ≈ 6.5m / 0.85m 主体带 ×~7 ≈ 6m
# 距 M8 差 1.5-2m 一档半内 ⇒ 最近标准档 = M8（hem 7m 邻段 / misc 8m 谱系对位
# 第三点——iris/hyl「邻标准档取档」同法；M3 不开记档〔距 M3 3-3.5m 远 2×+〕；
# 帧占位 ≈13% ⊂ 先例带（hosta M3 21% 上沿 / hyl M3 13% / zeph M3 ~7%——7-21% 带内〕〕；
# viewCards 1.6 / viewSlots 4.0 / viewLevels 3.0 随冠幅取距（slot-0 冠幅 ≈0.61 /
# 全槽最大 ≈0.72）〕；判读与 coverage 口径沿 **粉白 population 三调首例口径**
# 〔花层仅 default——default−foliage 双帧差分主读数 + **粉紫窗 r−g ≥ 25 ∧ b−g ≥ 20
# 双正**（rayPurple (142,53,104) r−g 89/b−g 51 深端 ∧ rayPink (220,95,138) r−g 125/
# b−g 43 主档——hyl 弱双正的饱和升级版）+ **白窗 luma ≥ 200 ∧ chroma ≤ 30 高亮
# 低饱双阈**（rayWhite (243,236,239) luma 237.6/chroma 7——hosta/zeph 白窗链承接）
# + **黄盘心子窗 r−g ≥ 25 ∧ g−b ≥ 80**（discGold (240,197,60) r−g 43/g−b 137——
# coreopsis 黄端窗近邻的子窗可分性判定——coverage-cosmos.mjs 承载〕；**三窗并存
# 判定**（Step 1 裁定 4——misc 双窗先例同构扩展三窗）+ **014.10R 白短波吸收修
# 活体判定位**（白窗 rayWhiteMean b−r 未翻冷 ⇒ 修生效确认——饱和玫红/紫红端结构
# 性免疫绕过）；**近帧 1m = 大花端细读位**〔花径 4-5.5cm @1m ≈ 90-130px 全形可辨
# （头状双域卡六层细读：舌轮 cos8θ 八瓣 + obovate 宽差 + 端部平截钝齿 + 盘心
# 点阵 40 + 总苞环 8 齿 + 蕾-开双态 + 三调 population）；<1m 不拍〕；
# 3c 帧命名沿 015.8 3c- 前缀（正式命名 README 注明）。
# 用法：bash t0159-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t015/015.9"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__cosmos" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__cosmos not ready"; exit 1; }

# 空场（M8 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__cosmos.mount()" >/dev/null
ab eval "window.__cosmos.view()" >/dev/null
ab eval "window.__cosmos.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M8 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__cosmos.mount(); window.__cosmos.freezeTime(); window.__cosmos.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__cosmos.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__cosmos.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——双帧差分减数项：净粉白花轴 = default − foliage）
ab eval "window.__cosmos.mount({ preset: \"foliage\" }); window.__cosmos.freezeTime(); window.__cosmos.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__cosmos.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__cosmos.unmount()" >/dev/null

# 双卡并排（A default 盛花粉白花层 ∥ B foliage 纯茎叶丝裂灰绿丛——总面互异型双卡 336 ∥ 256）
ab eval "window.__cosmos.mountCards(); window.__cosmos.freezeTime(); window.__cosmos.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-1p6m.png" >/dev/null
ab eval "window.__cosmos.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__cosmos.unmount()" >/dev/null

# 8 槽全景（herb 第九例 8 槽横读——Stage 缺省档 0.95m 网格 @4.0m）
ab eval "window.__cosmos.mountSlots(); window.__cosmos.freezeTime(); window.__cosmos.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots.png" >/dev/null
ab eval "window.__cosmos.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__cosmos.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口：
# 头状双域卡 High 全形/Mid·Low SIMPLE + 羽裂透空叶 SDF + 蕾-开门 + 三调门 +
# 12 键链 + '+fat' A2C 距离侵蚀补偿 + '+warm' 白短波吸收修〔014.10R 交付即注入〕
# 的活体编译验证重点）
ab eval "window.__cosmos.mountLevels(); window.__cosmos.freezeTime(); window.__cosmos.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels.png" >/dev/null
ab eval "window.__cosmos.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__cosmos.unmount()" >/dev/null

# 大花端细读近帧 1m（default ∥ foliage 双帧——近帧协议 1m：花径 4-5.5cm @1m ≈
# 90-130px 全形可辨〔头状双域卡六层细读 + 三调 population 混生谱 + 盘心黄亮
# 双色读向 @1m ≈ 16-22px 盘径可辨带〕；<1m 不拍〔<1m 近剪面伪影协议执规〕）
for preset in default foliage; do
  ab eval "window.__cosmos.mount({ preset: \"$preset\" }); window.__cosmos.freezeTime(); window.__cosmos.view({ distance: 1, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-1m-$preset.png" >/dev/null
  ab eval "window.__cosmos.stats()" --json > "$TOOLS/stats-near-$preset.json"
  ab eval "window.__cosmos.unmount()" >/dev/null
done

# 近帧 1m 空场（近帧差分的天空/地面参照帧——帧底 UI 污染带剔除同口径）
ab eval "window.__cosmos.mount(); window.__cosmos.view({ distance: 1, azimuthDeg: 35, elevationDeg: 8 }); window.__cosmos.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-near-1m-empty.png" >/dev/null

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；3b GLSL 活体验证收口面：
# cos8θ z⁸ 三重平方链 + obovate 宽差 + 端部平截钝齿 + 盘心点阵 40 + 总苞环齿 +
# 蕾-开门 + 三调门 + 羽裂梳齿透空 SDF + max/min 双参纪律的活体编译重点）
ab eval "window.__cosmos.mount(); window.__cosmos.freezeTime(); window.__cosmos.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__cosmos.turntable(0); window.__cosmos.view({ distance: 8, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__cosmos.view({ distance: 8, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__cosmos.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
