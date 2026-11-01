# T027.4 Step 2 真实编译验证记录（park-shader-agent，2026-11-01）

> 环境：Chrome 156 headless（CDP **9347**，`tools/cdp.mjs`——027.3 源流）+ Vite dev **5297**
>（IPv6-only，页面 URL `http://localhost:5297/`）｜ 1920×1080 DPR=1 ｜ day 预设固定灯光（boot 缺省）｜ freezeTime(25)。
> 机位口径沿 027.2/027.3 实证协议：place → view(az/el 定方向) → freezeTime(25) → Home；近景 wheel 补偿。
> 帧：`frames/step2/`（14 帧）。槽种子探针实测 first {0:6,1:3,2:1,3:4,4:2,5:10}（size:6 路由资产无关，与 027.2/027.3 逐位一致）。

## console 判读（硬门槛：零错误零警告）

- 收集器：页面级 console.error/warn 全量覆写收集（`__t02704Console`），覆盖全部批次 + 转台 6 向（az 0/60/120/180/240/300）。
- **结果：`turntableConsole: []`——全批次含转台零错误零警告 PASS**。

## 批次清单（必编译 program 全集：stump-bark〔default 6 槽〕/ deadwood-bark-decayed〔decayed 槽〕/ stump-face〔全端面+弦面〕）

| 批 | 帧 | 判读 |
|---|---|---|
| 6 槽身份（default） | slot-0..5-default.png | 逐槽可辨（折倒/风倒根盘/纵裂两半/锯切×2/碎段）；锯切端面同心年轮 + 中心心材略深 + 边缘暗化可辨（stump-face 直消费帧在证）；无渲染异常 |
| 双卡差分（槽 0/3 连续对） | cards-slot0/3-default-decayed.png | 几何逐位一致 ✓；decayed = 顶面苔带 + 剥落灰白斑 vs default 干净灰褐皮 ✓；断面恒色——VLM 感知差异经浏览器内材质探针仲裁否决（双卡组 1 color hex `c8b892` 同值 / 同键 `facility:stump-face` / 同糙度，`tools/face-ab-probe.mjs`） |
| 苔覆梯度带（decayed 近景） | moss-gradient-slot0/2/1-plate.png | 槽 0：**上面 ~80–90% → 侧面 ~30–50% 递减 → 底面 ≈0–10%**（Spec §6 带内）；槽 2 半壳：劈缘（朝天棱）苔 > 弧面下缘近零（半壳物理正确）；槽 1 根盘：上缘苔带（直立盘 u=0.5 恒重力上侧） |
| 与树桩/野石混排 | mix-deadwood-stump/rock.png | 跨资产皮语言协调（同 camphor 灰褐纵裂）；苔覆位各自语境（倒木顶带 ∥ 树桩侧下带 ∥ 野石上部带）；无异常 |
| 林下散置组景（9 枚 jitter + 双卡） | scatter-9.png | 散布消费形态成立（全向朝向 + 比例散布 + 双卡混置） |

- 帧统计（renderer.info 采样）：单实例 dc 7（含阴影 pass）/ tri ≈ 2×几何数（阴影双计）；prog 全程 ≤ 12——新键编译无 program 泄漏。
