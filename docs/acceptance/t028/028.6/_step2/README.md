# T028.6 景观桥 Step 2 材质取证（park-shader-agent）

> 2026-11-07 ｜ 资产 `asset_garden_bridge`（单孔圆弧石拱桥 1376 tri / 2 材质组）｜ Spec `garden-bridge-reference.md` @1.0
> 真实编译验证：Vite 5173 + CDP 9363（`cdp.mjs` 源流 …→028.4（9361）→028.5（9362）→028.6（9363））｜ console 零错误零警告含转台 6 向

## 一、Step 2 两裁定（做法域按 Spec §5 石桥主调 Verified）

| 材质组 | 部件/tri | 裁定 | 键 | 底材（Step 1 冻结） |
|---|---|---|---|---|
| 0 桥身石面组（桥身 Extrude + 拱圈块石 ×16） | 17 部件 / 464 tri | **新键**（三级否决 ⇒ 分基面，帧域检验链第六案例〔世界尺度帧〕） | `stone-course` | `<色卡>/0/0.85`（跨卡共享 program） |
| 1 石栏杆组（望柱/帽/地袱/栏板/寻杖） | 64 部件 / 912 tri | **直复用**（细料石机切微颗粒——做法域中性键第五消费者：灯壳→翻盖板→配电柜百叶/基座→亭宝顶→桥石栏杆） | `grain-fine` | `<色卡>/0/0.8` |

三级否决记档（`stone-course` 新键依据，详见 facilityMaterials.ts 配方注释）：

1. **rock-grain 否决**——①语义：竖向侵蚀槽 = 风化立石语言（028.3/028.5/028.6 假山三连否决先例）；石砌桥身 = 人工砌筑构造体（Spec §5「拱券块石 + 侧墙条石」）。②**帧域双失真（承重位）**：ROCK 段设计帧 =「u 环绕/v 全高归一」（garden_rock 柱面 0–1 域）；桥身 Extrude WorldUVGenerator = **世界米尺度帧**（盖面 u=x/v=y、侧带 v=1−z）——u×34 在世界域 = 34 周期/m（9.5m 侧面 320+ 条高频竖纹，风化竖纹尺度失真 ~10×）+ facRockSoil 基部暗带画在 v=y 米域 = 拱脚 8.7cm 窄带且埋土语义落在拱脚贴水位（P1）语义错误。③共享 program 约束（ROCK 段正服务 garden_rock）。
2. **tile-course 否决**——构造周期律族内方向互异：瓦垄条纹沿 u（檐口向）+ 陶瓦搭接/垂脊构造层；条石 bed joint = v 向水平行 + 灰缝语义。
3. **grain-fine 否决〔组 0〕**——全各向同性零方向槽，侧墙条石层理第一读向零承载（028.4 瓦面否决同型）。

`stone-course` 结构：bed joint 水平行 fract(v/0.32)（0.32m 层高工程定档记档，桥高 2.75 ≈ 8.6 层）+ 行位扰动（per-course vnoise ±0.22 周期，可数性保持）+ 错缝竖缝 fract(u/0.52 + per-course hash 相位)（running bond；head −9% 弱于 bed −14% 主次缝层级）+ 块间色差/矿物斑（vUv×0.8：世界域 ~1.2m 斑 + Box 0–1 副域每拱圈块色调——同参数双域双重合理）+ 细凿颗粒 hash 480× + 拱脚湿暗带（v<0.55 −8%，拱脚贴水 P1）。成本 9× hash21 等效（2× vnoise + 3× hash，stepping-grain 10× 同档内）。

Box 副域取舍记档：拱圈块石各面 0–1 上 ~3 行/面读作拱腹镶边层理（Spec §4 层级 1「拱边镶边石层叠收分」/P1「拱券层理」现实读向兼容）；竖直边侧带 u=y 错域竖缝画成端面水平线（次级面两组水平纹叠加记档）；拱腹弧带纹向随边摆动读作弧面砌缝兼容。

## 二、真实编译验证（step2-verify.mjs，2026-11-07）

- **金丝雀过**：canvases [1292×932 主视口级, 88×88 轴指示器, 200×140 小地图]——主 canvas ≈ 主视口，结构化数据可信。
- **console 零错误零警告**：`turntableConsole = []`（转台 6 向 az 0/60/120/180/240/300 × 双桥并置；含全部 7 静帧批次）。
- **契约对账**（stats() 实测）：单桥 tri **2766 = 14 + 2×1376** 逐位 / dc **7**（3 基线 + 2 材质组 × 2）/ programs **8**（基线 5 + stone-course + grain-fine + instanced-depth，028.5 连廊同口径 8）；双桥 tri **5518 = 14 + 4×1376** + dc 7 逐位不增（同槽合批）+ prog 8 恒；**汉白玉卡 tri/dc/prog 逐位同**（跨卡共享 program——整桥换石材 D44 退化态）。
- **VLM 四帧判读全过**：侧视（az90 正对桥纵剖大面）——侧墙 **8 层水平层理可数**（bed joint 第一消费面身份承重）+ 拱券放射缝 + 栏杆质感更细腻均匀（两组分立注入差分可读）+ 零渲染错误；中距——拱洞轮廓/台阶蹬道/望柱栏板带可读（Spec §8 中距主读向全几何承载）；汉白玉——白/暖白观感判然有别 + 层理/分段仍可辨 + 同色系整桥换石材 + 零异常；栏杆近景——五件套可辨 + 细料石微颗粒无方向条纹（grain-fine 直复用读向）+ 零异常；桥下仰视——拱腹块石分段层理可见（Box 副域演绎位）+ 拱脚湿痕轻微自然 + 桥下干净零异常。

## 三、观察位（非阻塞）

- **O-1 中距层理对比度偏弱**（VLM 观感建议「提高砌缝明暗对比」）——Spec §8 把「侧墙条石砌缝」归**近距**保留档（中距主读向 = 拱券曲线轮廓/桥面线形/望柱栏板节奏/桥台接地，全几何承载已成立）；侧视第一消费面（az90 正对大面）已证 8 层可数。不触发校准轮（028.1 O-2「一轮校准后两轮封顶」同则——本轮无首轮校准，幅度 0.14 与 tile-course 0.16 同量级）；中距弱读归族门横向复核。

## 四、测试与门槛（本会话实测）

- `npx vitest run tests/runtime/procedural/assets/facilityMaterials.test.ts tests/runtime/procedural/assets/asset_garden_bridge.test.ts` → **85 passed**（facilityMaterials 75 = 71+4 新 it；桥资产 10 零破坏）。
- `npm run check:layers` → OK 1056 文件（1054 + 2 新文件：facilityMaterials.test 行数不变非新文件——实测 1056 = 前轮 1054 + asset_garden_bridge.asset.ts + asset_garden_bridge.test.ts〔Step 1 落地文件，本会话首次恒检〕）。
- `npm run typecheck` → 零错。
- `npx vitest run tests/runtime/procedural` → 6377 passed + **2 failed 全为 Step 3a 待接线缺口**（assetTaxonomy/assetColorPresets EXPECTED 表缺 `asset_garden_bridge` 行——diff 逐位确认 `+ "asset_garden_bridge"`、计数差恰 1；归 Step 3a 主代理机械面，与 028.5「改动前红态基线全为待接线缺口零意外红」同型，非材质面引入）。

## 五、文件清单

- `frames/` 7 帧：bridge-mid / bridge-side / bridge-two / bridge-rail-near / bridge-soffit / bridge-topview / bridge-marble
- `tools/` 4 件：cdp.mjs（9363）/ step2-verify.mjs / dev-server.log / chrome.log
- `tools/step2-verify.result.json`：验证结果原始 JSON
