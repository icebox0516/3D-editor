# T026.2 行人/工作人员 · 验收记录

> 人物域首例（people Workflow 首例消费者，2026-10-30 创建本剖面）。
> Spec：`docs/research/pedestrian-reference.md` @1.0（终审 PASS 2026-10-30——curl 独立重拉 book118 GB 10000-88 表行 / baike.so 肩宽节选 / 卫健委 2020 均值锚句，承重锚逐位一致零修正）。
> 风格化档位：写实低模（2026-10-01 用户裁定——真实头身比、简单衣褶、面部留白，执行时不复议）。

## 三必做

### ① 身份判定（对照 Spec §1 双身份 + 姿态相）

| 特征 | 判读 | 帧 |
|---|---|---|
| 便装行人身份（中性低饱和上下装 + 无制服语义） | **成立**——深藏青主卡 + 中性卡组，无反光条/工装语义读向 | close-standing + people-6cards |
| 工作人员身份（高可视背心荧光色块 + 银灰反光条——中距第一辨识信号） | **成立**——荧光黄绿高醒目 + 躯干反光条可辨；环卫橘红/保安深蓝/保洁灰三身份卡全可辨 | close-worker + worker-4cards |
| 站立姿态相（直立 + 双臂垂侧 + 微差非立正僵硬） | **成立**——GB 立姿协议帧读向自然 | close-standing |
| 行走姿态相（支撑/摆动腿区分 + 对侧臂腿协调 + 双足一前一后——走姿静止帧可信度判据全项） | **成立**——前支撑腿近伸直全掌着地 + 后蹬离足跟离地 + 双臂反向微摆，读作自然行走瞬间非僵硬摆拍 | close-walking + walking-side-foot |
| 头身比真实（7–8 带——写实低模不夸张） | **成立**——几何构造性保证（headHeight = H/7.5，测试锁 7–8 带）+ 本地像素量化实测 ≈7.0–8.0（总高 502px/头 63–72px）；VLM 目测 6–6.5 为头部质量过计（发盖+颈+肩过渡计入「头」）——014.13 VLM 下采样误判同型，以像素+几何双证仲裁证伪 | close-standing（像素分段） |
| 面部留白（写实低模风格档真值——人像边界） | **成立**——素色头块无五官细节，非缺陷 | 全帧 |

### ② 统一基线验证（固定机位 az35/el12 + 冻结 freezeTime(25)；人物距离档 6m 近景/10m 卡组/26m 横照——16m 车距档按人体量缩放，口径差记档）

| 帧 | 判定 | 要点 |
|---|---|---|
| close-asset_people_standing.png | PASS | 站立剪影/比例/贴地/分件全可辨；无穿插断裂 |
| close-asset_people_walking.png | PASS | 行走瞬间帧全判据成立（见①）；无穿地悬浮 |
| close-asset_people_worker.png | PASS | 荧光背心醒目 + 反光条可辨；贴地干净 |
| people-6cards.png（+wide 补帧） | PASS* | **六色全可辨、同几何仅色不同**（default 深藏青/black/white/gray/khaki/blue）——池分桶端到端实证；*窄帧（10m/az35）第 6 实例出画幅（VLM 计数 5 + 像素簇 5），**场景对象数权威仲裁 = 6**（CDP stats）+ 加宽补帧（14m/az55）六实例全可辨——画幅裁剪记档非放置缺陷 |
| worker-4cards.png | PASS | 四身份卡全可辨（荧光黄绿/橘红/深蓝/灰）；保安深蓝 vs 保洁灰弱光对比依赖光照角度（观察位 O-2） |
| people-scale-context.png | PASS | **尺度横照承重**：人/轿车/香樟/路灯/长椅同场比例协调——人高 ≈ 1.14× 车高（1.68/1.47）、路灯 ≈ 2.5× 人高、树 ≈ 3–4× 人高、长椅座 ≈ 0.27× 人高，全部符合人体工程学对照；无巨人感/玩具感 |
| walking-side-foot.png | PASS | 疑点观察位（Step 1 疑点 7）：后足蹬离趾尖 ~1% 身高离地 + 前掌临界触地——与几何自报（趾 1.5cm/足心 3.5cm）同量级；读作自然蹬离非缺陷 |
| people-group.png | PASS | 12 实例混排自然感（站立+行走混合、朝向随机、无重叠踩踏）；荧光背心人群第一眼可辨；objects=12 权威确认 |
| ui-01…ui-06 | PASS | 冒烟判据链见下节 |

stats：单人近景 dc 13–15 / tri ~2k（runtime 口径含阴影双计）；六卡帧 objects=6；组帧 objects=12 / dc 35。

### ③ 契约缺口记档（有无都记）

零阻断缺口。观察位三项（亚阈值不修，沿 025.2/026.1 O-x 体例）：

- **O-1 行走帧 bbox 高 0.952H（步态降高 4.8%）**：姿态几何事实非失真（测试带 [1.47,1.57] 记档）；尺度横照以 standing 1.678 为人锚主读向——已记 metadata-taxonomy §5。
- **O-2 保安深蓝 vs 保洁灰卡间区分依赖光照**：深色低饱和两卡在弱光下对比度低（当前帧可辨）；身份主辨识承重 = 荧光黄绿 default + 橘红环卫高饱和卡，深色带为次级身份——不修。
- **O-3 walking widthRange 0.97（步幅纵深主导）**：max(X,Z) 通用口径下浏览侧「宽」读向偏大（X 肩宽 0.43）——口径记档（§5 表已注），浏览分组不承重此值。

## UI 冒烟（cdp.mjs + ui-smoke.mjs，1920×1080 headless，端口 5262/CDP 9336）

判据链全绿（DOM 数据 + 像素双证）：

1. `asset_people_worker` 四色点渲染（titles：当前色卡：荧光黄绿 / 切换到环卫橘红/保安深蓝/保洁灰——与 presets 声明序一致），干净链 storeBefore=null；
2. 点第二点（环卫橘红）→ localStorage = `{"asset_people_worker":"sanitation"}`；
3. 点卡片 → Ghost 带卡（ui-03）→ 左键落地橘红像素（ui-04 远景 8 采样 px + ui-06 近景 875 采样 px——像素验证）；
4. 重载激活态补读 active=[false,true,false,false]（afterClick React 滞后旧态已知现象沿 025.2/026.1，以 store + 重载双证为准）；
5. 持久化橘红卡端到端：重载 → UI 点击放置 → Home 近景（ui-06）——storage → preset → 池分桶 → 渲染全链；
6. console 全动作零错误零警告：visual-batch + ui-smoke 两批 consoleLog 全 `[]`。

## tri 契约

standing 976 / walking 976 / worker 1040（= standing + 反光条环带 64）三角面，≤2500 线（主代理简报定档：写实低模中距消费，轿车 2556 同量级参照）。三入口共享 people/ 生成器；跨卡几何逐位同构测试锁。

## 契约层与接线

- `people/peopleShapeProfile.ts` 契约草案（D37 六步第 3 步）：32 字段全标【家族共性候选】（Profile 19 = 比例位 7 + 分件尺寸位 12 + 姿态位 13〔单侧肢角 6×左右 + 躯干前倾〕），数值零出现、零运行时、颜色零字段（结构性保证 preset 不进 profile）；T003 人群散布 / 026.4 骑行姿态候选 / T005 行走动画位声明为转正路径。
- **双轴变体首证**：姿态/身份 = 多资产 id（三入口共享生成器）∥ 服装色 = preset 卡链——「有卡无形态族」size:1 闸门**第四消费者**（D50 零扩展纯消费；锥/伞/轿车先例链延续）。
- taxonomy：`people` family 首例值（character 大类零扩——GLB manifest person.glb 证据在案，沿 vehicle 同型）+ FAMILY_MAJOR/EXPECTED_TAXONOMY/PRESETS 锁行（Step 1）+ 文档表 §3/§4/§5 同步（Step 3 主代理）+ app 侧计数锁（phase1 67→70 + bootstrap 清单，Step 3 主代理）。
- 人像边界记档（任务书待裁决位 9）：目标 = 中距可辨人群语义填充，**不做个体人像/人脸识别语义**；面部留白为风格档真值——Spec §5 + 各入口模块头双留痕。

## 工具与复现

`tools/cdp.mjs`（CDP 9336）+ `tools/visual-batch.mjs`（9 帧）+ `tools/ui-smoke.mjs`（6 帧）；dev server `npx vite --port 5262`。帧目录 frames/（15 帧：9 视觉 + 6 UI）。
