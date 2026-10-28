#!/usr/bin/env bash
# T015.8 出图驱动（agent-browser CLI 通道——t0157-capture-cli.sh 逐行镜像派生：
# __miscanthus→__coreopsis + OUT 015.8 + 机位距离档换金鸡菊 **M3 体量中端带·消费成员第六例**
# 〔view 3 缺省——slot-0 default 涌现 0.532 ×~7 ≈ 3.7m / 全典型带 [0.40,0.70] 中值
# 0.55 ×~7 ≈ 3.85m 最近标准档 M3（距 M3 差 0.7-0.85m 一档内——iris 2.7/hyl 3.5/
# hosta ~4.1 消费带内）；M8 不开记档（距 M8 差 3.5m+——×7 定档法不开远档）；帧占位
# ≈17% ⊂ 先例带（hosta M3 21% 上沿 / hyl M3 13%）〕；viewCards 1.2 / viewSlots 3.5 /
# viewLevels 2.5 随冠幅取距（slot-0 冠幅 ≈0.414 / 全槽最大 ≈0.598）〕；
# 判读与 coverage 口径沿 **净黄花轴首例口径**〔花层仅 default——default−foliage 双帧
# 差分主读数 + **黄端双正窗 r−g ≥ 25 ∧ g−b ≥ 80**（族内第七种信号窗型——黄 =
# R>G>B 阶梯双差：flowerGold (245,194,17) r−g 51/g−b 177 + discBronze (168,117,28)
# r−g 51/g−b 89 同窗双端；day 天空 B 主导物理排除 + 绿叶 r−g 负值物理排除双向护栏
# ——coverage-coreopsis.mjs 承载〕+ 盘心深色层读向（discBronze luma ≈122 深于舌片
# flowerGold ≈194 的窗口内二分读向——S2 双问「盘心深于舌片」验证位〕；
# **近帧 1m = 大花端细读位**〔花径 4-6cm @1m ≈ 90-130px 全形可辨（zeph 花径回摆
# 同判的更近端大花档：舌轮 8 瓣 + 楔形宽差 + 端部缺刻 + 盘心点阵 + 总苞环 +
# 蕾-开双态六层细读）；<1m 不拍〕；3c 预验帧命名带 3c- 前缀——Step 4 正式帧另拍。
# 用法：bash t0158-capture-cli.sh（须先起 dev server :5173）
set -euo pipefail
OUT="docs/acceptance/t015/015.8"
TOOLS="$OUT/tools"
ab() { agent-browser "$@"; }

ab open http://localhost:5173
ab set viewport 1920 1080
ab console --clear >/dev/null 2>&1 || true

for i in $(seq 1 40); do
  t=$(ab eval "typeof window.__coreopsis" | tr -d '"')
  [ "$t" = "object" ] && break
  sleep 1
done
[ "$t" = "object" ] || { echo "__coreopsis not ready"; exit 1; }

# 空场（M3 档主方位先定再卸——coverage 差分对的天空/地面参照帧）
ab eval "window.__coreopsis.mount()" >/dev/null
ab eval "window.__coreopsis.view()" >/dev/null
ab eval "window.__coreopsis.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-empty.png" >/dev/null

# baseline default（M3 档基线——像素量化帧：day 预设固定灯光 + freezeTime 冻结风相位）
ab eval "window.__coreopsis.mount(); window.__coreopsis.freezeTime(); window.__coreopsis.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline.png" >/dev/null
ab eval "window.__coreopsis.stats()" --json > "$TOOLS/stats-default.json"
ab eval "window.__coreopsis.unmount()" >/dev/null

# baseline foliage（绿覆盖量化帧——双帧差分减数项：净黄花轴 = default − foliage）
ab eval "window.__coreopsis.mount({ preset: \"foliage\" }); window.__coreopsis.freezeTime(); window.__coreopsis.view()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-baseline-foliage.png" >/dev/null
ab eval "window.__coreopsis.stats()" --json > "$TOOLS/stats-foliage.json"
ab eval "window.__coreopsis.unmount()" >/dev/null

# 双卡并排（A default 盛花金黄花层 ∥ B foliage 纯叶开展中绿丛——总面互异型双卡 440 ∥ 60）
ab eval "window.__coreopsis.mountCards(); window.__coreopsis.freezeTime(); window.__coreopsis.viewCards()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-cards-1p2m.png" >/dev/null
ab eval "window.__coreopsis.stats()" --json > "$TOOLS/stats-cards.json"
ab eval "window.__coreopsis.unmount()" >/dev/null

# 8 槽全景（herb 第八例 8 槽横读——Stage 缺省档 0.8m 网格 @3.5m）
ab eval "window.__coreopsis.mountSlots(); window.__coreopsis.freezeTime(); window.__coreopsis.viewSlots()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-slots.png" >/dev/null
ab eval "window.__coreopsis.stats()" --json > "$TOOLS/stats-slots.json"
ab eval "window.__coreopsis.unmount()" >/dev/null

# 档位三连（三档键分档 GLSL 真实编译冒烟——high/mid/low 同框；console 回读收口：
# 头状双域卡 High 全形/Mid·Low SIMPLE + 披针-匙形长柄叶 SDF + 柄叶二段 + 蕾-开门 +
# 12 键链 + 零 atan z⁸ 链 + '+fat' 补偿层的活体编译验证重点）
ab eval "window.__coreopsis.mountLevels(); window.__coreopsis.freezeTime(); window.__coreopsis.viewLevels()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-levels.png" >/dev/null
ab eval "window.__coreopsis.stats()" --json > "$TOOLS/stats-levels.json"
ab eval "window.__coreopsis.unmount()" >/dev/null

# 大花端细读近帧 1m（default ∥ foliage 双帧——近帧协议 1m：花径 4-6cm @1m ≈ 90-130px
# 全形可辨〔舌轮 8 瓣 + 楔形宽差 + 端部缺刻 + 盘心点阵 48 + 总苞环 8 齿 + 蕾-开双态
# 六层细读〕+ 盘心深于舌片双色读向 @1m ≈ 24-40px 盘径可辨带；<1m 不拍〔<1m 近剪面
# 伪影协议执规〕）
for preset in default foliage; do
  ab eval "window.__coreopsis.mount({ preset: \"$preset\" }); window.__coreopsis.freezeTime(); window.__coreopsis.view({ distance: 1, azimuthDeg: 35, elevationDeg: 8 })" >/dev/null
  ab wait 1500
  ab screenshot "$OUT/3c-near-1m-$preset.png" >/dev/null
  ab eval "window.__coreopsis.unmount()" >/dev/null
done

# 近帧 1m 空场（近帧差分的天空/地面参照帧——帧底 UI 污染带剔除同口径）
ab eval "window.__coreopsis.mount(); window.__coreopsis.view({ distance: 1, azimuthDeg: 35, elevationDeg: 8 }); window.__coreopsis.unmount()" >/dev/null
ab wait 1500
ab screenshot "$OUT/3c-near-1m-empty.png" >/dev/null

# 转台 + 多机位（console 零错误零警告回读——含逆光/侧方位；3b GLSL 活体验证收口面：
# cos8θ z⁸ 三重平方链 + cuneate 宽差 + 端部缺刻 + 盘心点阵 + 总苞环齿 + 蕾-开门 +
# 披针-匙形长柄叶柄叶二段 SDF + max/min 双参纪律的活体编译重点）
ab eval "window.__coreopsis.mount(); window.__coreopsis.freezeTime(); window.__coreopsis.turntable(0.5)" >/dev/null
ab wait 2000
ab eval "window.__coreopsis.turntable(0); window.__coreopsis.view({ distance: 3, azimuthDeg: 245, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-backlit.png" >/dev/null
ab eval "window.__coreopsis.view({ distance: 3, azimuthDeg: 118, elevationDeg: 8 })" >/dev/null
ab wait 1200
ab screenshot "$OUT/3c-baseline-side.png" >/dev/null
ab eval "window.__coreopsis.unmount()" >/dev/null

# console / errors 回读（零错误零警告判定源）
ab console > "$TOOLS/3c-console-dump.txt" 2>&1 || true
ab console --type error > "$TOOLS/3c-errors-dump.txt" 2>&1 || true

echo "capture done → $OUT"
