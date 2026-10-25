# T015.4 玉簪（hosta）Step 3c 取证——DEV 出图面 + registry 入册 + 五锁表

> 2026-10-25 ｜ threejs-runtime-agent Step 3c ｜ 机位档 = **M3 草本档第三消费成员**（0.6m 主体 ×~7 ≈ 4.2m 近 M3 3m 端——任务书 Step 1 裁定 7 消费不新开）｜ 近帧协议 **1.5m**（iris 同判大花端——朵级 10-13cm @1.5m ≈130px 细读位 + 冷白修活体读数位；<1.5m 不拍）｜ VIEW_TARGET_Y = **0.30**（3c 探针实测定档：slot-0 default 涌现 0.5872 中点 0.2936 → 0.05 步进近取；vs 任务书预估 ≈0.35 域中值口径——实测涌现按步进取整记档）｜ 本 README = **身份七位判定表骨架（Step 4 主代理三必做回填位）** + 3c 机器读数交接。

## 交付面

- `src/runtime/procedural/tree/hosta/hostaStage.ts`（DEV 出图面——先例同构：mount / mountCards / mountWindDemo / mountSlots / mountLevels / view×6 / stats 三分项 / freezeTime / turntable；`window.__hosta` 经 speciesRegistry 表驱动装配，生产零痕迹）
- `speciesRegistry.ts` hosta 行（herb 第四键）：canopy（trunkVertical + subset）/ canopyMaterial **HOS_WIND 十常数转录**（heightScale 1.69492 = 1/0.59、sway 0.034/1.55、hash 89.527+3.3 / 71.349+5.6、canopy 单式取 fan 叶卡档 flutter 0.048/5+5——**面积主载续例**：16 大卡面积 ≫ 90 小件）/ variation（hue 中心阻尼 ∥ luma 单边直录第十二例 + 莱姆绿域限幅）/ 透射 fan 叶域 0.32（三域 0.32∥0.24∥0.16）/ crownPresets 双行（crownBlossom 0xbdd28a / crownFoliage 0xadd158——profile 锚单源 import）
- 五锁表 + canopyMaterials 链四锁：bootstrap 清单 +hosta（herb 段第二位 h-e<h-o<h-i）/ phase1 61（+hosta）/ taxonomy·presets（registry 单源派生——注释计数回填）/ canopyProxy **42** + 例外行 51 面 + ASPECT override 0.68 + 序对排除 / canopyMaterials 42 树种 + cache key 126 + drift-lock 第十六 it + 冠色混相分层第十二例分支 + 冠色互异 41
- canopy proxy 判定：**例外行记档**（少大卡构型第七例——fan 即结构 4 簇 ⇒ 51 面 ≤ 500；ASPECT/XZ 带按实测：override 0.68 + 序对排除 + **Mid XZ 带压线内 0.666 ≤ 0.7——herb 四例首个无需跨度带覆写者**）

## 机位与排距（Stage 常量——3c 探针实测记档）

| 项 | 值 | 依据 |
|---|---|---|
| VIEW_DISTANCE | 3 m | M3 草本档（slot-0 default 涌现 0.5872 @3m ≈ 5.1×） |
| VIEW_TARGET_Y | 0.30 m | slot-0 涌现 0.5872 中点 0.2936 → 0.05 步进近取 |
| CARDS / viewCards | 0.9 / 1.5 m | slot-0 冠幅 0.582 防交叠余量 0.32；双卡总跨 ≈1.48 上取 |
| SLOTS / viewSlots | 1.1 / 4.5 m | 8 槽冠幅最大 0.871（slot-2）防交叠余量 0.23 |
| LEVELS / viewLevels | 1.1 / 3.5 m | 三丛跨 2×1.1+0.87 ≈ 3.07 上取 |
| WIND_DEMO | 1.1 m | 同排距档 |
| 近帧 | 1.5 m | iris 同判大花端协议 |

## 10 帧清单（day 预设 + freezeTime；tools/t0154-capture-cli.sh 复现）

| 帧 | 机位 | 用途 |
|---|---|---|
| 3c-empty.png | M3 主方位空场 | coverage 差分天空/地面参照帧 |
| **3c-baseline.png** | M3 3m/35°/8° default | **Step 4 三必做统一基线帧**（M3 + day + freezeTime） |
| 3c-baseline-foliage.png | 同上 foliage | 绿覆盖量化帧（双帧差分减数项） |
| 3c-baseline-backlit.png | 3m/245°/8° | 逆光（透射 0.32 高透端 + 转台后回读） |
| 3c-baseline-side.png | 3m/118°/8° | 侧方位 |
| 3c-cards-1p5m.png | viewCards 1.5m | 双卡对照（default 462 ∥ foliage 32） |
| 3c-slots-4p5m.png | viewSlots 4.5m | 8 槽横读 |
| 3c-levels-3p5m.png | viewLevels 3.5m | 三档同框（键分档 GLSL 真实编译冒烟） |
| 3c-near-1p5m-default.png | 1.5m/35°/8° | 朵级细读位（长管骤扩钟 + 开/蕾二态） |
| 3c-near-1p5m-foliage.png | 同上 | 近帧差分减数项 |

## stats ×5（+canopy）——与模块头账目逐位对账

| 模式 | 管 | fan 叶 | 葶系统卡 | 花卡 | 合计 | 对照 |
|---|---|---|---|---|---|---|
| default High | 250 | 32 | 100 | 80 | **462** | meta.triangleCount 同值 ✓ |
| foliage High | 0 | 32 | 0 | 0 | **32** | 总面互异型 ✓ |
| cards A/B | 250/0 | 32/32 | 100/0 | 80/0 | 462 ∥ 32 | default.卡面 106 = foliage.16 + 葶系统 90 ✓ |
| levels high/mid/low | 250/250/120 | 32/16/16 | 100/50/0 | 80/80/80 | 462/396/216 | Mid 非花卡掩码 + 花卡全量 + Low 管降档/大苞不烘焙 ✓ |
| slots ×8 | 2000 | 256 | 800 | 640 | 3696 | 跨槽结构恒等 ✓ |
| canopy（proxy） | 35 | — | — | 16 | **51** | 例外行锁（4 簇 fan 即结构）✓ |

## 白花覆盖轴（gardenia 014.10 三重护栏承接——herb 首例；coverage-hosta.mjs）

**口径**：default − foliage 双帧差分 + 高亮低饱双阈信号窗（mean ≥ 185 ∧ spread ≤ 75——白花 = 高 luma 低饱和；flowerWhite (247,246,242) mean 245/spread 5 + 蕾淡绿端 mean 196/spread 56 全入窗）+ skyRef 空帧采样护栏（day 天空与白花同高亮谱位——护栏主承重）+ 行带剖面分离（白花层行带 ⊂ 高出葶阵带）。

| 读数 | M3 基线 | 1.5m 近帧 |
|---|---|---|
| default 白轴 | 630 px / 9.2% | 2255 px / 13.8% |
| foliage 白轴（残值） | 102 px / 2.4% | 1123 px / 9.9% |
| **净白花轴（差分）** | **528 px** | **1132 px** |
| 白花行带落位 | 上部两带（300-419）507/630 = **80% 集中**；下部叶丛带（480-539）**零白轴** | 上部两带 2073/2255 = **92% 集中** |
| 绿覆盖 greenPct | 70.6%（default）/ 96.5%（foliage） | 66.8% |
| greenMean | (150,196,120) g−r 45.3 亮绿-莱姆主调 | — |

行带剖面结论：**白花层 ⊂ 高出葶阵带 ✓**（花位 = 葶顶段 t∈[0.65,1.00] 几何真值——叶丛上方像素落位；贴地行带零白轴）。帧底 1020+ 带白轴 49 px = 状态栏文字污染（foliage 帧同源残值，差分减除——族先例底带口径）。

## 冷白修（014.10R 白短波吸收修）活体读数——herb 首个强制消费的像素证据位

| 帧 | whiteMean.rgb | **b−r** | 判读 |
|---|---|---|---|
| M3 default | (218.6, 219.1, 193.4) | **−25.1** | 暖端——未修冷白为 b−r +38（gardenia 实测链）；修生效 ⇒ 翻转暖侧（waxy 白 ramp b 强衰减）✓ |
| 1.5m default | (214.5, 219.5, 205.6) | **−8.9** | 近帧朵级细读位收敛近锚（flowerWhite b−r = −5 微暖）✓ |
| M3 foliage（残值参照） | (196.1, 214.0, 206.5) | +10.4 | 纯叶帧白轴残值性质（高光/天空边缘）——净差分减除项 |

**day IBL 下花域 b−r 收敛确认**：default 白轴均值 b−r 恒 ≤ 0（−25/−8.9）——冷白缺陷（+38 蓝谱）不存在，warm 层活体生效。

## console 双 dump

`tools/3c-console-dump.txt` / `3c-errors-dump.txt` **双文件 0 字节 = 全机位 0 错误 / 0 警告 / 0 异常**（含转台 0.5 rad/s 运转 2s + 逆光 245° + 侧位 118° + levels 三档键分档编译 + 双卡 + 8 槽 + 近帧——**014.10R 白短波吸收修 + 多参 max 教训位的 GLSL 活体编译验证全清零**）。

## 身份七位判定表（Step 4 主代理回填 2026-10-25）

| # | 判位 | 3c 机器读数（交接） | Step 4 判定 |
|---|---|---|---|
| 1 | 株型体量 | slot-0 涌现 0.5872 高 × 0.582 冠幅（8 槽 0.309-0.776 × 0.411-0.871）；w/h default 0.819-1.154 ⊂ 族带 | **PASS**——VLM 基线帧「低叶丛 + 高出葶 2-3×」读向 ⊂ Spec 1.5-2.5 域上段；少叶大丛宽幅相 ✓ |
| 2 | 宽卵心形大叶（柄叶二段 + 拱曲外弯放射） | 真比例大卡 0.33-0.65m @M3 ≈110-215px；greenMean g−r 45 亮绿-莱姆（叶锚 #9dbe50 同谱） | **PASS**——VLM 近帧三特征一帧全中（cordate notched base + veins curving in arcs + long thin petioles——心形基/弧脉/长柄正向直证）✓ |
| 3 | 叶色亮绿-莱姆绿 | greenPct default 70.6% / foliage 96.5%；greenMean (150,196,120) | **PASS**——VLM「yellowish-green tint」+ 像素 g−r 45 同谱双证（vs oph 深绿/iris 黄绿端互异）✓ |
| 4 | 高出葶（葶恒为最高构件，高出比 1.5-2.5×） | 探针：default 0.5872 vs foliage 0.3839（葶段 +0.20m = 叶丛 1.53×）；基线帧竖线剪影 | **PASS**——几何真值 1.53×（default−foliage 涌现差）+ VLM 2-3× 视觉读 ⊂ Spec 带；葶顶=包络顶高出型第二数据点 ✓ |
| 5 | 白花高出层（夜开盛花身份） | 净白花轴 528 px @M3 / 1132 px @1.5m；行带上部 80-92% 集中；b−r −25/−8.9 暖白 | **PASS**——VLM「narrow base flaring bell mouth」长管骤扩钟 + 开/蕾二态直证 + **暖白非冷蓝（白短波修视觉直证）** + 行带 ⊂ 上部葶阵带（叶丛下带零白轴）✓ |
| 6 | 双卡互异同足迹 | stats 462 ∥ 32（冠变管不变）；cards 帧同骨架对照 | **PASS**——总面互异型第四例 + 净白花轴差分 528px（default-only 花层）+ fan 同足迹 ✓ |
| 7 | console 全机位 | 0/0/0（双 dump 空文件） | **PASS**——含转台/逆光/侧位/三档/双卡/8 槽/近帧全清零；VLM 双帧无渲染缺陷（z-fighting/断剪影/色带零）✓ |

**Step 4 判定结论（2026-10-25 主代理）**：三必做全 PASS；花朝向 VLM 弱读（mostly upward）记档不承重——几何俯角 25-45° + 测试锁承重（斜视角 8° 压缩俯垂观感——015.2 叶姿态距离纪律同判）；净白花轴 528px 无先验带归族门观花带第二数据点；canopy margin +103% 归 D33.7。

## 契约缺口候选（归 015 族级收口；3c 记档）

1. 柄段绝对宽远端亚像素软化（3b 契约缺口②同款——实测疑点归 3c 记档：@1.5m 近帧柄读向并入 AA 软边可辨）；
2. canopy proxy margin 比例化候选（hosta +103% 相对加宽——iris/hem/oph 同源第四例，归 D33.7 族级复核）；
3. herb 白花轴落带（净白花轴 528 px @M3——gardenia 白轴先例的 herb 首数据点，带归 Step 4/族门观花带重定）。

## 复现

```bash
# dev server :5173 后
bash docs/acceptance/t015/015.4/tools/t0154-capture-cli.sh
node docs/acceptance/t015/015.4/tools/coverage-hosta.mjs docs/acceptance/t015/015.4/3c-empty.png docs/acceptance/t015/015.4/3c-baseline.png default
```
