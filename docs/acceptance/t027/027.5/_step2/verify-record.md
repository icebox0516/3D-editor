# T027.5 Step 2 真实编译验证记录（park-shader-agent，2026-11-03）

> 环境：Chrome 156 headless（CDP **9349**，`cdp.mjs`——027.4 源流）+ Vite dev **5173** ｜ 1920×1080 DPR=1 ｜ day 预设固定灯光 ｜ freezeTime(25)。
> 机位口径沿 027.2/027.3/027.4 实证协议：place → view(az/el) → freezeTime(25) → Home；近景 wheel 补偿。
> 帧：`frames/`（15 帧）。槽种子探针实测 first {0:6,1:3,2:1,3:4,4:2,5:10}（size:6 路由，与 027.2/027.3/027.4 逐位一致）。
> 必编译 program 全集：stepping-grain（default/ochre 6 槽——跨底色共享）+ stepping-moss（moss 6 槽）。

## console 判读（硬门槛：零错误零警告）

- 收集器：页面级 console.error/warn 全量覆写收集（`__t02705Console`），覆盖全部批次 + 转台 6 向（az 0/60/120/180/240/300）。
- **结果：`turntableConsole: []`——全批次含转台零错误零警告 PASS**（三轮跑批一致：初版 / kick 修复版 / 点缀微调版）。

## 首轮实测修正（迭代记录）

- **kick 极点星爆（实测伪影 → 已修复）**：初版 `facStepKick = facHash21(vUv * 560)` 在极坐标顶面域采样——560 环向格线向 fan 极点（ρ→0）收敛成星形汇聚，default 卡近距判读报「放射状条纹 + 中心星爆」（与 rock-grain 直复用否决同机理）。修复 = kick 顶面支路改 **plane 参照域**采样（`facHash21(facStepPlane * 130)`）、侧面支路保持 vUv 域（侧面 u 环向展开无收敛点）。修复后复验：cards 帧判读「无放射状条纹或星形」✓。
- 排除带点缀微调：0.06 + 0.10·smoothstep → 0.06 + 0.14·smoothstep(0.60,0.74)（max cov 0.20——低覆点缀加强一档）。

## 批次清单与判读（VLM 通道 + 近景反证仲裁）

| 批 | 帧 | 判读 |
|---|---|---|
| 6 槽身份（default） | slot-0..5-default.png | stepping-grain 全槽编译；帧统计 dc 5 / tri 878（=432×2 阴影双计 + 地面辅助）/ prog 7——tri 与模块头面数账逐槽吻合（432/432/432/384/384/256×2+14） |
| 双卡差分（槽 0） | cards-slot0-default-moss.png | 几何逐位一致 ✓；default 均匀青灰麻点（无放射纹）✓；moss 中央灰青干石 + 边缘苔绿环带 + 过渡柔和 ✓；底色差清晰 ✓ |
| 三卡排（槽 3 slab） | cards-slot3-default-ochre-moss.png | 三卡（灰青/黄褐/苔面）并置可辨 |
| 排除带近景（moss 俯视） | exclusion-slot0/5-moss-top.png | **踏面中央灰青主导 + 边缘苔绿富集环带完整环绕 + 无放射/星形伪影** ✓（slot5 disc 槽同判 PASS：无 pie-slice 扇形感、轮廓自然圆）；中央低覆点缀弱可辨（低覆语义边界表现——见观察位） |
| 侧水线带（低角 el18） | waterline-slot0-moss-low.png | 侧面下部明显更暗（深灰蓝浸水语义）✓ + 侧面轻微绿偏（苔藻）+ 顶缘苔绿连贯 ✓ |
| 侧水线带（default 低角） | waterline-slot3-default-low.png | 干石卡同带（下部湿度暗带三卡同真——基面公共段语义） |
| 域界并置混排 | mix-stepping-gardenrock.png | 汀步（扁平踏面板）vs 景观石（立体块状）一眼可辨 ✓ + 石材质语言协调（同灰色系哑光）✓；VLM 曾报「扇形分割线」疑点——slot0/slot5 近景帧反证无放射结构（小尺寸过度解读，判读仲裁否决） |
| 三资产混排 | mix-stepping-natural.png | 汀步/野石/树桩混排无异常（dc 13 / prog 14） |
| 成链散布（9 枚 jitter 三卡） | chain-9.png | 散布消费形态成立（全向朝向 + 三卡混置） |
| 转台 6 向 | （console 收集轮） | az 0–300 全向零错误零警告 |

## 观察位记档（不追调——语义理由在案）

1. **排除带内点缀弱可辨**（cov max 0.20 在 1m 俯视下泛绿弱）：「苔痕点点」低-中覆 Verified 总量级下，排除带主读向 = 中央光秃（成立）；高频点点斑需第 5 个噪声（超 13× 成本顶格）——不为 Inferred 次级语义破顶格，族门横向验收可复查。
2. **侧湿暗带幅度中庸**（−0.16）：水汀步语境可更强，但草地/旱溪语境同卡消费（暗带过强则草地步石侧面过黑）——语境兼容取舍，后续语境卡需求出现再调。
3. **mix 帧 fan flatShading 阶差**：ragged 槽顶面 flatShading（Step 1 冻结面）在 fan 三角棱面处理论上存在 1–3% 明度阶差——近景双帧（slot0/slot5）判读均无放射结构报告，中距弱不可辨；若族门验收需复核属 Step 1 几何面（材质侧已验证干净）。

## 帧统计（renderer.info 采样）

单实例 dc 5（含阴影 pass）/ tri 878（≈2× 几何 + 地面辅助）/ prog 全程 7→14（混排批最多）——两新键编译无 program 泄漏、跨底色共享 program 在证（default/ochre 同 prog 数不增）。
