# T041 中国大城市写字楼 4 资产验收证据集

- 任务：资产库新增 4 个程序化写字楼资产（用户指令 2026-12-03：参考 three.js `webgpu_generator_city` 的体量学与
  `15_glass_curtain_wall.glsl` 幕墙材质，中国大城市写字楼风格，质感真实，反复迭代至完成）。
- 执行位置：worktree `D:/3D-editor/.worktrees/park-editor-rebuild` 的 `park-editor/`；未提交 git，提交与否由用户裁定。
- 测试范围（用户指令 2026-12-04「本次任务测试，只涉及这几个楼」）：只跑 `tests/unit/buildingAssets.test.ts`、
  `tests/unit/assetCatalog.test.ts`、`tests/unit/viewerZip.test.ts` 与 `tests/e2e/office-buildings.spec.ts`；
  `tsc -b`、`lint` 照跑。**全量 unit / 全量 e2e / build / check:isolation / verify:isolation 本轮未跑。**
- 本 README 是证据总入口；截图在 `probe/`（探针页）、`app/`（真实编辑器）、`lod/`（三档同机位并排），
  命令输出在 `logs/`，复拍与取样脚本在 `tools/`。

## 1. 交付物

| 资产 id | 名称 | 预设卡 | 三档三角形数（high / mid / low） |
|---|---|---|---|
| `asset_office_glass_tower` | 玻璃幕墙塔楼 | default / smoke / dusk | 272 / 272 / 272 |
| `asset_office_ribbed_tower` | 竖纹幕墙塔楼 | default / champagne | 1160 / 1160 / 84 |
| `asset_office_band_block` | 横带窗板楼 | default / white | 252 / 252 / 252 |
| `asset_office_podium_complex` | 裙楼综合体 | default / grey | 312 / 312 / 312 |

产品文件：

- 新建 `src/assets/building/`：`officeMaterials.ts`（幕墙与金属件 shader，991 行）、四个构建器
  `officeGlassTower.ts` / `officeRibbedTower.ts` / `officeBandBlock.ts` / `officePodiumComplex.ts`、
  `officeGeometryKit.ts`、`officePresets.ts`（色卡域单源，零依赖叶子）。
- 接线（仅新增行）：`src/assets/catalog.ts:128–137`、`src/assets/geometryRegistry.ts:206–217` 与 `:1008–1035`、
  `src/assets/materialRegistry.ts:122–135` 与 `:1459–1480`、`src/snapshot/viewerZip.ts:35–39` 与 `:281–282`
  （材质与色卡源码按 raw 打入导出查看器）。
- 测试：`tests/unit/buildingAssets.test.ts`（19 条）、`tests/e2e/office-buildings.spec.ts`（2 条，新建）；
  `assetCatalog.test.ts` / `viewerZip.test.ts` 增量断言。

## 2. 设计要点

- **材质模型**：反射为主（Schlick F0 0.40 + 镀膜色）；程序化昼间环境 `ofEnv`（天空渐变 + 远近两层城市剪影带窗格 +
  地面 + 地平雾霭，对应参考 GLSL 的 `exterior(r)`），不依赖 envMap（场景无 PMREM）；逐板倾斜马赛克、自顶降下的遮帘、
  吊顶灯带点亮格、大堂清玻璃、框料缝、three 直接镜面日光；金属件读同一环境的「无窗格平均」方向（刷纹金属）。
- **辐射标定**：显示色 → 场景辐射按曝光 5 逆解 ACES（`ofToScene`）；缩略图管线经 `TONE_MAPPING` 分支读渲染器曝光，
  主视口走 `uExposure = OFFICE_DISPLAY_EXPOSURE`（= `PROJECT_TONE_MAPPING_EXPOSURE`，assets 层禁止 import runtime，
  「复制 + 单测互证」先例）。
- **抗锯齿**：玻璃反射入口按屏幕足迹把窗格细节连续淡出到均值（远景 / 掠射面不闪烁）；分格线宽按屏幕足迹
  连续展宽（淡出过程中框料覆盖率上升，锐线过渡为平均读向——不是面积守恒）。
- **程序缓存键**：注入的 GLSL 只有幕墙 / solid 两种，`customProgramCacheKey` 收敛为两枚（`office-facade` / `office-solid`）；
  uniform 值逐材质各带（three r187：`onBeforeCompile` 逐材质调用、`acquireProgram` 按 cacheKey 跨材质共享程序），换卡 / 换档
  不再触发新程序编译。前提「同变体注入 GLSL 逐字相同」由单测 GLSL 等价守卫钉住。
- **已知近似**：`ofToScene`（显示色 → 场景辐射）对高亮度近白暖色有往返残差、出图偏白——点亮格实测 default `0xffe2b0`
  往返 B +24.7 / G +10.7 级，dusk `0xffd08a` 往返 B +44.4 / G +22.1 级（曝光 5，`tools/building-probe-r5-aces.mjs`）；中亮度暖色
  几乎精确（≤ 0.4 级）。残差来自两轮逐通道乘性修正的收敛不足（R 饱和的高亮暖色上收敛很慢；目标色本身在 ACES 可达色域内
  ——3×3 数值解残差为 0）：default 点亮格 B 残差 2 轮 +24.7 → 8 轮 +7.8 → 16 轮 +0.7 级，dusk 点亮格 2 轮 +44.4 → 8 轮
  +30.3 → 32 轮 +18.2 级（`tools/office-aces-iter.mjs`）。轮数定为 2 是每像素成本取舍（`ofToScene` 每像素多次调用），
  lookdev 按实际出图定档——点亮格实际读向比调色板偏白，属既定观感。若日后要求调色板逐色精确，可改用带解析 Jacobian 的
  牛顿步求解（未做，记为可选后续）。
- **LOD 连续性（第四轮定稿）**：三个盒体楼三档同几何（切档零跳变）；竖纹塔 mid = high，low = 塔身盒 + 冠圈 + 机盒 +
  roof slab（84 三角形）并由 shader 把翼板画在立面（`uFinPaint`，翼板常量在材质侧复制、单测与几何互证——材质模块
  不得 import 几何模块，否则查看器 raw 闭包破）。
- **既有系统约束（本单不改，待用户裁定）**：导出查看器按「相机到块球面距离」切档，阈值 high<35 m / mid<80 m
  （`src/instancing/instancedPool.ts:19`，滞后系数 1.2）按植物体量定；编辑器恒取 high 档。写字楼在查看器里超过约 96 m
  即 low 档——本轮在楼这一侧收敛，未动阈值：三个盒体楼 low 与 high 同几何（切档零跳变）；竖纹塔 low 档省略桅杆 /
  冷却塔 / 百叶等薄壁件并把翼板画在立面，切档仍有轻微可见变化（冻结时间同机位 low−high 通道均差约 1–2 级）。

## 3. 最终源码验证（主代理，2026-12-04）

| 项 | 命令（cwd = `park-editor/`） | 结果 |
|---|---|---|
| 类型检查 | `npx tsc -b --pretty false` | exit 0 |
| Lint | `npm run lint` | 0 errors；4 warnings 均在 `src/assets/legacy/`（既有，非本单） |
| 写字楼文件 Lint | `npx oxlint <写字楼相关 14 文件>` | 0 warnings 0 errors |
| 单测 | `npm run test:unit -- tests/unit/buildingAssets.test.ts tests/unit/assetCatalog.test.ts tests/unit/viewerZip.test.ts` | 43 passed（19 + 14 + 10） |
| 查看器编译配置 | `npx tsc -p temp/office-viewer-tsconfig.json --pretty false` | exit 0 |
| 定向 e2e | `npm run test:e2e -- tests/e2e/office-buildings.spec.ts --project=default --reporter=list` | 2 passed（57.7s；用例 1 12.2s、用例 2 43.2s） |

e2e 两条用例覆盖：①资产库四张写字楼卡片与预设选项 = 目录声明，缩略图经材质内色调映射管线渲染、楼体非纯色且不成片过曝白化
（近白像素 ≤ 2%——首轮「玻璃白板」回归会成片近白）；②四栋写字楼 + dusk 卡第五栋经生成链构建后以 InstancedMesh 上屏（帧差只在
取景口内比），卡位切换换到画面，dusk 卡近景暖色点亮格占比 ≥ 8% 且 ≥ default 卡的 2 倍（实测 dusk 0.318 / default 0.009）。
「经 Worker 构建」由应用硬接线保证（`Viewport.tsx` `getWorkerClient()`），用例以生成日志 ready 间接覆盖，不断言传输实现。

真实编辑器 App 取证（`app/`，最终代码重拍）：九张卡经资产库点击放置全部上屏（生成日志 9/9 ready、console clean），
资产库四张缩略图出图（`thumbs-drawer.png`、`thumb-*.png`）。

## 4. 视觉迭代与判读

四轮迭代（固定 seed / 机位 / 环境 / 时间，近—中—远逐张人工判读 + 像素差分辅助）：

1. 一、二轮：4 资产全链落地；目视定位四病灶——玻璃白板（辐射标定错误：场景是曝光 5 的后处理 ACES）、层间带藏青、
   掠射面细节消失（`facadeLod` 取 `min(panelPx)`）、翼板橄榄色（大气地面反照率反弹光）。
2. 运行时 shader 原型 v5 定稿（反射为主模型 + 程序化环境 + 逆 ACES 标定），第三轮由 builder 移植进产品代码，
   主代理逐张目视复核 14 视图通过。
3. 四轮打磨：金属件改「无窗格平均」读向（雨棚 / 压顶 / 翼板上的锐窗格点阵消除）；玻璃反射按屏幕足迹抗锯齿。

LOD 同机位像素差（`lod/`，冻结时间戳、空帧作掩膜、只比楼体像素；low−high 通道均差，单位「级」；最终代码）：

| 资产 | 45 m | 110 m | 300 m |
|---|---|---|---|
| 玻璃塔 | 0.06 | 0.16 | 0.76 |
| 横带楼 | 0 | 0.03 | 0.44 |
| 裙楼综合体 | 0.04 | 0.08 | 0.64 |
| 竖纹塔（low 画翼板） | 1.92 | 1.21 | 1.28 |

三个盒体楼三档几何与 uniforms 逐位相同，残差就是测量底噪——reviewer 以「high 对 high」同档对照测得底噪 0–0.06（45 m）/
0.01–0.13（110 m）/ 0.25–0.51（300 m）级；竖纹塔 mid ≡ high（≤ 0.34），low 画出来的翼板与几何翼板条纹周期 11.78 / 11.80 px、
相位差 −0.01 px（reviewer `tools/review/fin-phase.mjs`）。读数口径：以同档对照为底噪基准，不用固定容差。

## 5. 证据索引

- `probe/`：探针页 14 视图（1280×720）——`overview` / `facade` / `corner` / `street` 及其 B 机位（第二排）、`lobby`、
  `glassFar`、`ribbedNear`、 `bandNear`、`duskNear`、`podiumNear`。
- `app/`：真实编辑器 1600×900——`app-lineup-page`（九卡全景，含资产库）、`app-street-glass`、`app-mid-glass-default`、
  `app-near-<资产>-<预设>`×9、`thumbs-drawer`、`thumb-<资产>`×4。
- `lod/`：`<资产>-d<距离>-row.png`，low | mid | high 同机位并排（12 张）。
- `logs/`：`checks-final.log`（最终源码门检）、`e2e-final.log`（最终 e2e）、`app-shots-final.log`、`lod-ab-final.log`、
  `checks-round4-pre-e2e-fix.log`（历史：四轮后、e2e 取样缺陷修复前）。
- `tools/`：复拍与取样脚本留档——`probe/`（探针页两文件原件）、`*.mjs`（复拍 / 取样 / 像素差 / ACES 残差实测）、
  `office-viewer-tsconfig.json`（查看器编译配置类型检查）、`office-lookdev-patch.js`（运行时原型，设计过程留档）、
  `review/`（reviewer 的 33 个取样框表与翼板相位 / LOD 对照脚本）。产品树与 `temp/` 中的原件已在收口时删除，复现方法见下。

复现命令（先把 `tools/probe/` 的两个文件放回 `park-editor/building-probe.html` 与 `park-editor/src/dev/buildingProbe.ts`，
`tools/*.mjs` 放回 `park-editor/temp/`，起 `npm run dev -- --port 5183`）：

```bash
node temp/building-probe-shots.mjs 5183 temp/building-probe/r4 all   # 探针 14 视图
node temp/office-app-shots.mjs 5183                                  # 真实 App 截图
node temp/office-lod-ab.mjs                                          # LOD 三档同机位像素差
node temp/office-sample.mjs <png> name:x0,y0,x1,y1 ...              # 区域均值取样
```

## 6. 交叉验收

模型归属（用户规则「同模型的自我复核不算交叉审查」，如实披露）：

- builder（GLM-5.3-Flash）施工件 ← reviewer（GLM-5.4）交叉验收。
- 主代理（GLM-5.4，与 reviewer 同模型）起草件——`tests/e2e/office-buildings.spec.ts`、`officeMaterials.ts` 的
  `ofEnvCore` / `ofEnv` 抗锯齿写法——← builder 新实例（GLM-5.3-Flash）异模型复核；reviewer 对这两处的意见属同模型复核，
  单列不计入交叉验收结论。

**reviewer（GLM-5.4）结论：有条件通过**——阻断 0、应修 2、建议 9。

- V1–V8 全部重跑：`tsc -b` 0；`lint` 0 errors（4 warnings 既有）+ 定向 0/0；单测 43 passed；查看器 tsconfig 0；
  e2e 2 passed（1.2m）；探针 14 视图复拍——33 个楼体框通道差 0，逐像素仅零星 ≤2 级（差异全来自云）；LOD 像素差复测
  freeze check = 0；翼板画法相位——条纹周期 low 11.78 px / high 11.80 px，相位差 −0.01 px。
- 审查重点 A–J：A / B / C / D / H / J 符合；E 符合（附 2 条建议）；F 基本符合（1 处恒真）；I 部分不准（注释）。
- 应修 2 处：① `geometryRegistry.ts` 注释「查看器 35/80 m 切档阈值下不跳变」对竖纹塔 low 档夸大；② `buildingAssets.test.ts`
  一条断言对产品代码恒真（测试自己的表对字面量，注释却称与构建器常量互证）。
- 建议 9 条：程序缓存键按 style×preset×level 切成 60 键而 shader 源只有 2 种；`SOLID_MAIN` 在分支内取 `fwidth`；
  `ofToScene` 对高饱和暖色有残差；裙楼顶机房盒 80% 埋入塔身；`ROOF_MIN_Y` 单测只对字面量；恒等类用例只比数量；
  四处注释与代码不符；README 状态表述；LOD 像素差的 0.1 容差低于底噪。
- reviewer 实测底噪：同档（high 对 high）两帧之差 0–0.06（45 m）/ 0.01–0.13（110 m）/ 0.25–0.51（300 m）级——
  三个盒体楼 low−high 残差即底噪；竖纹塔 low−high 扣底噪后 1.92 / 1.18 / 0.91 级。

**builder（GLM-5.3-Flash，新实例）对主代理起草件结论：通过**——无必须修项；4 条建议：e2e 前后帧差把 UI 面板变化
计入 strong；「经 Worker 构建」非直接断言（由应用硬接线保证）；`SOLID_MAIN` 分支内 `fwidth`；`ofEnv` 在 ±π 方位接缝列
退平均读向。独立复算验收截图：dusk 近景暖色占比 0.10–0.21、default 0.003–0.005（40–54 倍）。

**第五轮处置**（builder 落地；主代理在最终源码上独立复验）：

| 验收意见 | 处置 |
|---|---|
| 应修-1 注释「切档不跳变」对竖纹塔 low 夸大 | 已改：`geometryRegistry.ts` 注释如实描述 |
| 应修-2 单测断言对产品代码恒真 | 已改：期望表与四个构建器导出的 `*_TOTAL_HEIGHT` 互证 |
| 建议-3 程序缓存键按 style×preset×level 切 60 键 | 已改：收敛为 `office-facade` / `office-solid` 两键，单测加 GLSL 等价守卫 |
| 建议-4 `SOLID_MAIN` 在分支内取 `fwidth` | 已改：提到分支外；探针 33 框通道差 0（像素中性） |
| 建议-5 `ofToScene` 高饱和暖色残差 | 算法不改；文件头记档为已知近似并写入实测收敛数据（主代理数值核查纠正了初版注释「增加迭代亦无效」的错误因果） |
| 建议-6 裙楼顶机房盒 80% 埋入塔身 | 几何不改；文件头「碰撞记档」如实描述 |
| 建议-7 `ROOF_MIN_Y` 单测只对字面量 | 已改：期望值取自构建器导出 `*_ROOF_TOP`（板楼 / 裙楼综合体补导出常量） |
| 建议-8 恒等类用例只比数量 | 已改：几何 position / normal / uv / index 逐位比较；两次构建 uniforms 表键集与值深相等 |
| 建议-9 四处注释与代码不符 | 已改（含收口时补正的 `SOLID_UNIFORMS` 段注释） |
| 建议-10 / 11 README 状态、LOD 容差低于底噪 | 已改：LOD 读数以同档对照为底噪基准 |
| 异模型复核建议 ×4 | e2e 帧差限定取景口、缩略图加不过曝断言；Worker 传输非直接断言、`ofEnv` ±π 接缝列记档（注释） |

**增量复验状态（如实记录）**：第五轮改动面由主代理独立复验——最终源码 `tsc -b` 0、`lint` 0 errors + 写字楼文件 0/0、单测 43 passed、
查看器 tsconfig 0、e2e 2 passed（57.7s）；第四轮与第五轮代码的探针截图 33 个楼体框通道差全为 0；App 九卡重拍 9/9 ready。
reviewer（GLM-5.4）的增量复验已启动并读完全部改动文件，按用户指示（2026-12-04「测试太过度了，直接清理收口」）**提前停止、
未出完整报告**——第五轮改动面因此没有完整的异模型增量验收，风险由上述主代理独立复验与 builder 自检覆盖；reviewer 中途指出的
`SOLID_UNIFORMS` 注释遗漏已随收口订正。

**收口记录**：探针页（`building-probe.html`、`src/dev/buildingProbe.ts`）与 `temp/` 原件已删除（`tools/` 留档）；本任务的 5183 dev
服务已停；删除后 `tsc -b` exit 0；未提交 git，提交与否由用户裁定。

## 7. 未验证项与待裁定

- **未验证**：导出查看器实机 LOD 切档（按用户测试范围未跑查看器；仅代码走查 + 探针三档同机位模拟）；查看器 vite build
  与独立运行；全量 unit、全量 e2e、build、check:isolation、verify:isolation；核显档性能；程序缓存键收敛后的实际编译次数
  与首帧耗时（仅由 three 源码与单测推断）；第五轮改动面的异模型增量验收未完成（按用户指示提前停止，见第 6 节）。
- **待用户裁定**：查看器 / 实例池 LOD 阈值（35 / 80 m）是否按资产体量缩放。本轮不改阈值，已在楼这一侧收敛——不会再
  出现「素盒式」跳变（竖纹塔 low 档仍有轻微可见变化）；缩放属既有系统策略，需用户决定。
- **待用户过目**：质感是否达标以用户判读 `probe/` 与 `app/` 截图为准。
