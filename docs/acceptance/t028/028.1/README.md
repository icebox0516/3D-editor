# T028.1 廊架（pergola）视觉验收取证 —— 建筑件域首例 · 新 Family 首例完整档（D30/D37）

> 验收深度 = architecture Workflow §5 首例验收深度（三必做 + 色卡链横向 + 尺度横照含人可通行 +
> 冒烟）。Spec @1.0（`docs/research/pergola-reference.md`，主代理终审 PASS）。取证 = Step 3b 会话
> （2026-11-06）；Step 2 记档补录见 `_step2/README.md`。
>
> **环境**：Vite dev **5173** ∥ chrome-for-testing **151.0.7922.34** headless（CDP **9357** 直驱，
> `tools/cdp.mjs`；旧式 `--headless`——`--headless=new` 在 151 静默退出，027.5 环境记档沿用）+
> `--disable-gpu-vsync --disable-frame-rate-limit`（FPS 2672–3646 为 vsync-off 健康指示，非验收值）；
> 1920×1080 **DPR=1**；day 预设固定灯光；freezeTime(25)。**金丝雀过**：canvas 拓扑
> 1292×932（主视口）/ 88×88（轴指示）/ 200×140（小地图）——主 canvas 非小地图错绑。
> 机位协议沿 027.x 实证：place → view(az/el) → freezeTime(25) → Home（落距者）。

## 一、判读表（三必做 + 首例附加项）

| # | 项 | 判定 | 证据（帧 + 判读路径） |
|---|---|---|---|
| 1 | **三必做①身份判定** | **PASS** | Spec §1 三要素全证：**通透格架顶**（`identity-az245-backlit.png` 背光剪影条间透亮 + `identity-az215-shadow.png` 地影条状光斑 8–12 暗带可数——第一身份面双证；`identity-slats-zenith.png` 俯视等距单向阵列 + 两端出挑 + 主梁搁置关系）；**柱列+顶梁骨架**（`identity-az110-side.png` 6 柱双排等距 + 主梁贯通对称出挑 + 坐凳贴柱通长 + 格栅垂直主梁）；**人可通行净空**（见 #4）。近缘差分：透空格栅 ≠ 廊（实体屋面，Spec Q3 判据）；线式柱列延展 ≠ 亭（点式对称）；多开间柱列+格架双要件 ≠ 花门（单跨装饰门架）。中距不退化为「通用构筑物」（剪影保留通透栅顶特征） |
| 2 | **三必做②统一基线帧** | **PASS** | `baseline.png`（az35/el12/d9 + freezeTime(25)，M25 同构口径建筑件适配距）。**跨会话逐位可复现实证**：与 `_step2/frames/pergola-default-mid.png`（同参数、独立会话、独立 Chrome 实例）像素统计逐位一致——lum 128.9/128.9、brownPct 3.51%/3.51%、棕族均色 [126,99,79]/[126,100,79]（±1 色阶）＝确定性构建 + 风相位冻结跨会话成立 |
| 3 | **三必做③问题与契约缺口** | **PASS（无阻塞缺口）** | 契约对账全表精算（§二）；观察位 O-1–O-4 记档（§四）——均非缺陷、无 family 级上收项 |
| 4 | **尺度横照含人可通行**（待裁决位 4 / workflow Step 3） | **PASS** | 主帧 `scale-passage-stand-az35.png`：行人（1.68m）立于通道正中——**在架下**（格栅越过头顶）+ **净空可读**（头顶至梁底空隙 ≈ 人高一半以上 ↔ 设计净高 2.5−1.68=0.82m）+ 无玩具/巨人感 + 双侧柱列构成通道读向。仲裁帧：`scale-passage-stand-az90.png`（纵深框景 + 条影节奏 + 比例正常）+ `scale-passage-walk-az55.png`（步态通行进行时 + 无穿模）+ `scale-passage-near-az120.png`/`scale-passage-two-people.png`（近场坐憩联动语境）。**与树比例**：`scale-with-tree.png` 香樟 ≈2.5–3× 廊高、无失调、光影一致。**与设施比例**：`scale-with-parasol.png` 伞顶 2.43 与梁底 2.5 同档并置协调 |
| 5 | **色卡链横向**（同件多卡 Contact Sheet 逐卡可辨） | **PASS** | `cards-pair-az90.png` 两卡并置：VLM 判左红棕亮/右碳化暗**逐卡可辨** + 几何同构（跨卡共享几何）+ **金属连接件跨卡恒定**（D44 #1「木变栓不变」建筑件移植视觉验证）。单卡帧 `card-default.png`/`card-carbonized.png`。**本地像素量化**（`tools/pixel-quantify2.result.json`）：同机位中央窗口 default (121,96,81) vs carbonized (99,80,73)——dR=22/dG=16/dB=8，与 swatch 差值（#8a5a3a vs #5e3a28 → 44/32/18）**同向**。六架混排 `six-buckets-az35.png`：六架形制一致 + 双卡分布可辨 + 远距剪影仍通透非实心 |
| 6 | **冒烟（放置链真实消费 + 色点 UI 换卡放置一轮）** | **PASS** | `tools/batch3-ui-smoke.result.json`：① DOM 断言——廊架卡渲染（building 分栏 + 2 色点 swatch `rgb(138,90,58)`/`rgb(94,58,40)` 与 meta.presets 逐位一致）；② 点碳化棕色点 → `--on` 激活 + localStorage 持久化 `{"asset_pergola":"carbonized"}`；③ 激活卡 → canvas 点击放置 ×2（真实命令管线 CreateObjectCommand）→ **tri 3038 = 14 + 2×756×2 两架落地精算** + dc 11 = 3+2×4 + HUD `OBJECTS 2 / TRIANGLES 2.3k`；④ 双帧仲裁：`ui-place-two-cards.png` 两架同框**左深（碳化棕）右浅（红棕）**与换卡顺序一致（`ui-place-two-cards-framed.png` 取景裁掉近景一架，原始帧仲裁不矛盾）；⑤ console 零 |
| 7 | **console 零错误零警告（含转台）** | **PASS** | 转台轮 az 0/60/120/180/240/300 ×6 向双卡 + 批 1–4 全部收集器 **0 条目**（`batch1-identity.result.json` turntableConsole / batch2/batch3/batch4 console 全空） |
| 8 | **就位语义**（建筑件接地承重面） | **PASS** | 基线/侧位/近景帧柱脚贴地零悬浮（VLM 多帧一致）；minY=0 构造值 + 全部机位无悬浮判读 |

## 二、契约对账全表（tri/dc 精算）

环境基线（空场景）：dc 3 / tri 14 / geo 14 / prog 5。

| 场景 | 实测 | 精算 | 判定 |
|---|---|---|---|
| 单架（place 1） | dc **7** / tri **1526** / geo 15 / prog 8 | dc = 3 + 2 材质组 × 2 pass（主+影）；tri = 14 + 2×**756**（meta.triangleCount 声明 ✓）；geo = 14+1（43 部件 mergeGeometries 两段合并 → **单几何** ✓）；prog = 5+3（timber-planed 新键 + metal-brush-pole 直复用 + 影变体） | ✓ |
| 六架同槽（place 6, s12） | dc **7** / tri **9086** | **dc 与单架逐位相同 = 同槽合 1 桶 dc 不增**；tri = 14 + 6×756×2（InstancedMesh ×6 实例） | ✓ |
| 廊架+站立行人 | tri 3478 | 14 + 2×(756+976)（people_standing 976） | ✓ |
| 廊架+双人（立+行） | tri 5430 | 14 + 2×(756+976+976) | ✓ |
| 廊架+香樟 | tri 68930 | 14 + 2×(756+33580)（camphor 槽） | ✓ |
| 廊架+遮阳伞 | tri 3174 | 14 + 2×(756+824)（parasol） | ✓ |
| UI 放置两架（换卡 ×2） | tri 3038 / dc 11 | 14 + 2×756×2；dc = 3+2×4 | ✓ |
| clear 后 | tri 14 / dc 3 / obj 0 | 回环境基线 | ✓ |

帧内 HUD 旁证：six 帧 `TRIANGLES 9.1k`、UI 帧 `2.3k`、_step2 帧 `1.5k`——与 CDP stats 三方一致。

## 三、域界定档判据留痕（任务书待裁决位 1 —— 首例定档锚）

**判定：廊架 = architecture 域（T028 侧）；与 T025 facility 域正交分界。** 三线判据（workflow
`architecture.md` §1，本资产为首例定档载体）：

| 判据 | 廊架实证 | 设施小件对照（本次同场取证） |
|---|---|---|
| ① 体量档（人可通行/其下空间语义） | **成立**——净高 2.5 ≥ 2.2 官方下限（天津导则 A.5.3）；「人从其下通过」横照语义可读（#4 主帧） | 遮阳伞 2.43m 同高度档但**其下无通行语义**（单体占用空间）——`scale-with-parasol.png` 即两域判据的同场视觉对照 |
| ② 构件复杂度（多构件组合 + 关系约束） | **成立**——柱/梁/格栅/坐凳/螺栓 43 部件阵列 + 净高/柱距/架深/格栅间距四域关系约束承重 | 伞 = 单体/部件式（伞面+杆），无构件间关系约束域 |
| ③ 家族契约层需求 | **成立**——ArchitectureShapeProfile 草案 23 字段全【家族共性候选】（`src/runtime/procedural/architecture/pergolaShapeProfile.ts`，D37 六步第 3 步） | simple-asset 定位明文无契约层（契约层需求 = 其分裂信号） |

三线全成立 → 廊架定档 architecture；判据回写 `docs/research/facility-device-candidates.md` §4
（Step 3a 已落，岗亭/配电柜已按判据归 T028）。**构件结构语言结论（待裁决位 3，2026-10-01 用户
已裁定）**：构件库参数化——本验收为该裁定后的首例视觉承证（43 部件参数化阵列 + 关系域可读）。

## 四、观察位（非阻塞，记档分流）

- **O-1 螺栓头像素级特写未取得**：Φ12mm 连接件在消费距（≥3.6m）不可辨 = 12mm 部件的物理视觉
  极限（现实廊架螺栓同距同样不可辨——非缺陷）。三轮取证：中距 VLM 不可辨（预期）；数字放大 ×4
  两金属灰小体候选经 VLM 证伪（结构边缘误检：格栅端头锯齿/梁缘）；超近距机位受驱动面限制
  （`view()` target 固定 (0,3.6,0) + 梁柱节点横向偏置 ≥1.8m → 超画框；_step2 探针与 batch4 探针
  均复现）。**渲染存在性由契约账目承证**：tri 1512=2×756 必含金属组 384 tri（否则对不上账）、
  dc 7 必含金属组 2 pass。几何实存另由 `asset_pergola.test.ts` 断言承重。候选去向：后续任务需
  螺栓视觉证据时需临时相机句柄（超出本任务范围）。
- **O-2 木油缎面偏哑光**：VLM 近景单帧「轻微高光、偏哑光」读向。Step 2 已完成一轮幅度域校准
  （roughness 0.62→0.55，`_step2/README.md`）；中距缎面读向存在、无结构性问题信号——不触发
  第二轮（校准护栏两轮封顶纪律）。
- **O-3 探针帧取景限制**：`view()` 落距 target 固定 (0,3.6,0)（树半高标定，对 2.8m 建筑件的
  顶部/节点特写存在画框约束）——_step2 probe 帧与 batch4 复现同一现象；帧本身渲染正常。驱动面
  层观察，非资产缺陷；若建筑件域后续高频需要节点特写可提案句柄扩展。
- **O-4 az90 纵深层次有限**：沿长轴正视的消透视自然表现（帧判读「纵深层次感有限」）——机位
  物理属性，非缺陷。

## 五、产物清单

- `frames/`：28 帧（baseline、身份 ×6、色卡 ×3、尺度横照 ×7、六架、UI ×3、螺栓探针 ×4、数字放大 ×3、裁剪中间产物 ×1）
- `tools/`：`cdp.mjs`（9357 + clip 扩展）、`batch1-identity.mjs`（三必做+色卡+转台）、
  `batch2-scale.mjs`（尺度横照+合桶）、`batch3-ui-smoke.mjs`（冒烟）、`batch4-bolt-probe.mjs`、
  `batch5-bolt-zoom.mjs`、`pixel-quantify.mjs`/`pixel-quantify2.mjs` + `_png.mjs`（本地像素量化）；
  result JSON ×4（batch1/2/3/quantify2）
- `_step2/`：Step 2 材质验证记档（本会话补录 README + 验真结论）
- `dev-server.log`、`tools/chrome.log`

## 六、判定

**整体 PASS**——三必做 + 首例附加四项（色卡链横向 / 尺度横照含人可通行 / 冒烟 / 域界定档留痕）
全过；console 零错零警（含转台）；契约对账全表精算命中；无 S 级问题；观察位 4 条记档非阻塞。
进程收尾：dev server 5173 / Chrome CDP 9357 / 临时 profile 已清理（复检记录见任务书完成记录）。
