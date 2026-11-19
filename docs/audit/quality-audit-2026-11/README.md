# T034 程序化资产全量质量审计 · 库级总报告（quality-audit-2026-11）

> **收口 2026-11-17（总收口会话）** ｜ 对象：注册在库全部 **94 个程序化资产 × 七审计维度**（D1 注册元数据 / D2 Spec 现实锚 / D3 几何预算 / D4 材质色卡 / D5 表示链接线 / D6 测试判别力 / D7 验收遗留）+ 公共系统共享面 ｜ 组织：11 资产批（B1–B11，tasks/034.1–034.11）+ 公共整改 034.0（首轮 C-1/C-2/C-5/C-6/C-7，2026-11-16）｜ epic：[tasks/034-asset-quality-audit.md](../../../tasks/034-asset-quality-audit.md)
>
> 本报告为 T034 库级总报告的**落盘位**：epic 声明的 `docs/acceptance/t034/` 目录经十一批收口轮与总收口轮实测**不存在**（十一批同型偏差，见 §5.2），各批逐资产结论表落各任务书完成记录（tasks/034.N-*.md），本报告汇聚总账并代行库级总报告位——补档/目录迁移归主代理裁定。本目录内 `asset_*/` 子目录含各批渲染取证与像素裁定原始证据。

---

## 0. 总结论（数字总账）

| 五态 | 数量 | 占比 |
|---|---|---|
| 合格（七维全过零整改零存疑） | **58** | 61.7% |
| 整改后合格（批内整改 + 复验通过闭环） | **28** | 29.8% |
| 基本合格（非阻塞遗留带归属线，生产消费不受影响） | **8** | 8.5% |
| 不合格（阻塞缺陷升级返工） | **0** | 0 |
| 待验证（证据不足待补证） | **0** | 0 |
| **合计** | **94** | 100% |

- 批次覆盖：B1 阔叶常规 12 / B2 阔叶花木+早期 10 / B3 针叶 5 / B4 灌木 12 / B5 草本 9 / B6 竹 6 / B7 自然道具 6 / B8 构筑物 8 / B9 设施杂族 9 / B10 道路设施 9 / B11 人车 8 = **94，与独立盘点数一致（§7）**。
- 分诊总账（派遣数据）：总发现 **38 条**（公共 7 / 未确认 4 / 降级 0），**已处理 28 条**；处置全景见 §2。
- 渲染取证：派遣计 **13 项**（产物落本目录）；总收口轮实测本目录含 **15 个取证子目录**（部分为像素裁定/审计取证而非渲染复检帧，差异如实注记，见 §3.2）。
- 最终门禁（脚本统一回归，2026-11-17）：`npm test` **exit=0（1 轮）**；`check:layers` **exit=0**；`typecheck` **exit=0**。整改前外部基线（2026-11-14）：`npm test` 510 文件 9626 全绿（131.64s）+ 三 gate 同日 exit=0。总收口会话独立复跑：**npm test 506 文件 9670 全绿（143.10s）+ check:layers OK 1114 + typecheck exit=0**——双账算术逐位闭合（§4）。
- **epic 未整体收官**：B1–B11 批次轮全数关闭 + 本总报告落盘；**034.0 收官轮未开**（公共登记清单终验闭环 + 公共问题总账落 `docs/acceptance/t034/034.0/`——按用户排期），待裁定项清单见 §2.3。

---

## 1. 资产总表（94 资产逐资产五态 + 一句话依据）

> 依据 = 各批收口汇总（派遣数据）+ 各任务书完成记录（tasks/034.N-*.md，D48 偏差式）；「零指向」= 批发现清单零条目指向该资产（七维证据齐备）。

### B1 · 阔叶乔木常规批（T011 系 12 资产，[034.1](../../../tasks/034.1-broadleaf-core.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_tree_celtis | 整改后合格 | B1-F2 meta.triangleCount 缺身份回归锁 → celtisLod +1 it 锁 39366（皮 24178 + 叶簇卡 7594×2 实测吻合），定向 16/16 两轮绿 |
| asset_tree_camphor | 整改后合格 | 同 B1-F2：camphorLod +1 it 锁 33702（20782 + 6460×2），两轮定向绿 |
| asset_tree_zelkova | 合格 | 七维零发现（批发现清单全集四条不含） |
| asset_tree_ginkgo | 合格 | 七维零发现（ginkgoPresetPipeline 试点链单列核无信号） |
| asset_tree_platanus | 整改后合格 | R-platanus-1 宿存果序冠缘平视不可读 → 冠缘承重加权根因修复（bear 0.22→0.22×w(q)、0.46→1.35@q≥1.2，meta 30458 = 24178+112×26 多源闭合）+ 渲染复检四轨达成（含 az245 VLM 亲判可读果对）；遗留亚像素因子 = Spec 物理限制 |
| asset_tree_koelreuteria | 合格 | 七维零发现 |
| asset_tree_triadica | 合格 | 七维零发现 |
| asset_tree_bischofia | 合格 | 七维零发现 |
| asset_tree_sophora | 合格 | 七维零发现 |
| asset_tree_fraxinus | 合格 | 七维零发现（fraxinusLod meta 锁为既有在位纪律——B1-F2 仅前两早期成员缺） |
| asset_tree_ligustrum | 合格 | 七维零发现 |
| asset_tree_salix | 基本合格 | R-salix-2 两条近距观感位 unconfirmed 零改动裁定（三理由在案）归微调轮候选；B1-F1 由复检补帧闭合（复拍 3 帧 stats 逐位同值 26180/11152/5576） |

### B2 · 阔叶花木与早期管线批（T013 八种 + tree_3a + seedstack，[034.2](../../../tasks/034.2-broadleaf-flowering-legacy.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_tree_yedoensis | 整改后合格 | B2-F3 入口 swatch 手写字面量无测试锁 → toSwatchHex(YEDOENSIS_*) import 锚定（asset_tree_yedoensis.asset.ts:175-176），六色值逐位同串零视觉变化 |
| asset_tree_cerasifera | 整改后合格 | B2-F3 同款（asset_tree_cerasifera.asset.ts:183-184 → cerasiferaMaterials.ts:265/270） |
| asset_tree_persica | 整改后合格 | B2-F3 + 模块头「3a 工程起步值换值」待办清账 + broadleafCanopyMaterials.test 陈旧题注清账（纯注释） |
| asset_tree_mume | 合格 | 七维零发现；import 锚定结构性免疫先例本体（mume.asset.ts:188-189） |
| asset_tree_spectabilis | 合格 | 七维零发现；import 锚定结构性免疫 |
| asset_tree_micromalus | 合格 | 七维零发现；同上 |
| asset_tree_lagerstroemia | 合格 | 七维零发现；同上 |
| asset_tree_osmanthus | 合格 | 七维零发现；同上 |
| asset_tree_3a | 合格 | R-asset_tree_3a-1 非缺陷结案：T032 speciesRegistry 单源化后无当帧复验缺口——渲染取证四 PASS（docs/audit/quality-audit-2026-11/asset_tree_3a/；单株 70130 = 35058×2+14 算术复核吻合） |
| asset_seedstack | 合格 | 简化口径：D1/D3/D5/D6 四维实查零发现 + D2/D4/D7 不适用记档（T008.1 DEV 管线验证资产） |

### B3 · 针叶乔木批（双源基线族 5 资产，[034.3](../../../tasks/034.3-conifer.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_tree_cedrus | 合格 | 批发现四条零指向；审计轮定向门禁全过（派遣数据） |
| asset_tree_metasequoia | 基本合格 | B3-F2 rngLedger 双源数值面未闭合（基线双 null vs 代码锁值 50463/17136，前提已被代码锁值超越）归 034.0 生成器数据面回填；生产消费不受影响（代码侧锁值在位） |
| asset_tree_juniperus | 整改后合格 | B3-F5 012.5 族门 #23 回评闭环：双帧亲判 + 龙柏侧构造账 → 维持记档不修（亚像素设计权衡非基座缺陷）；资产本体零改动 |
| asset_tree_bungeana | 合格 | 批发现零指向（同 cedrus） |
| asset_tree_kaizuka | 整改后合格 | B3-F3 五成员唯一无 Stage 单测件 → kaizukaStage.test.ts 新建 21 it（数值锚 :63-65/:243/:269），收口轮亲跑 21/21 绿 |

### B4 · 灌木批（观花覆盖带族 12 资产，[034.4](../../../tasks/034.4-shrub.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_shrub_euonymus | 整改后合格 | B4-F1 零断言纯 console.log 探针滞留 → 删除（断言承接面 = 基线 12 成员行 + Structure/Lod 分件 + shrubFamilyHarness 核验在位） |
| asset_shrub_pittosporum | 整改后合格 | B4-F1 同型删除；B4-F2 涉及位复核非缺陷（入口 :38,120,243 出处注释静态记载不动） |
| asset_shrub_viburnum | 合格 | B4-F2 复核不坐实零缺陷：对称差分 1,990/2,196px 无侵蚀 cliff（花 alpha 程序化 SDF 无纹理 mip 链） |
| asset_shrub_nandina | 合格 | 批发现零指向 + 基线 nandina 行在位（收口轮亲核） |
| asset_shrub_hibiscus | 合格 | 批发现零指向 |
| asset_shrub_rosa | 合格 | 批发现零指向；D4 两抽核代表之一（014.10R 覆盖带判失效首证位）零新发现 |
| asset_shrub_rhododendron | 合格 | 批发现零指向 |
| asset_shrub_camellia | 整改后合格 | B4-F1 五件探针（Dist/FlowerArea/Overlap/R2/Raster）删除；附带移除 camelliaProbeDist 负载敏感 120s 超时源 |
| asset_shrub_cercis | 合格 | B4-F2 不坐实：对称差分 620/715px 无 cliff + 补 fat 反破坏 FOC 1–1.3cm 朵径锚（红轴 +53.5% 副作用实锤）→ 不应补 |
| asset_shrub_gardenia | 合格 | 批发现零指向；D4 两抽核代表之一 |
| asset_shrub_syringa | 合格 | B4-F2 已接线侧非缺陷：fat 系各自亚像素小花校准非统计卡族义务（fwidth 收口轮亲测 12 处） |
| asset_shrub_nerium | 合格 | 同 syringa（fwidth 亲测 13 处；记档口径闭合非缺陷） |

### B5 · 草本批（herb 基线族 9 资产，[034.5](../../../tasks/034.5-herb.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_herb_iris | 合格 | 批发现零指向；D7 预判斜视机位遗留经核对 = 015.10 族门终态①已收口（herb.md:153「读向根源消除」）不降态 |
| asset_herb_hemerocallis | 合格 | 同 iris（herb.md:135 归档行）；无 Stage 件按预裁定 1 记「当时有效口径」非缺口 |
| asset_herb_ophiopogon | 合格 | 批发现零指向，七维零发现 |
| asset_herb_hosta | 整改后合格 | B5-F1 唯一承证成员（lowH [0.94,1.19] 下沿越出族包络 0.01）→ familyEnvelope.lowH 0.95→0.94 机械重算 + harness 载入执法断言 + mutation 必红例；九成员行零触碰 |
| asset_herb_zephyranthes | 合格 | 批发现零指向，七维零发现 |
| asset_herb_hylotelephium | 基本合格 | D7 已知遗留 cards 单株呈现（家族 Stage mountCards 共性局限，herb.md:145）015.10 族门未收口——按预裁定 2 登记 034.0 归属线重定（herb 族门已收官无后续排期） |
| asset_herb_miscanthus | 合格 | 批发现零指向，七维零发现 |
| asset_herb_coreopsis | 合格 | 批发现零指向，七维零发现 |
| asset_herb_cosmos | 合格 | 批发现零指向；B5-F1 为族包络行缺陷，九成员行全零触碰 |

### B6 · 竹批（族门未开族 · 工作区现状口径 6 资产，[034.6](../../../tasks/034.6-bamboo.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_bamboo_moso | 合格 | 批发现零指向（B6-F1 限定小体量宽冠两成员）；树高锚 +9.4% 谱系首点 = epic 立项即登记公共种子（主代理裁定窗）不降态 |
| asset_bamboo_nigra | 合格 | 批发现零指向；树高锚 +12.9% 公共种子行同口径 |
| asset_bamboo_multiplex | 合格 | 批发现零指向；伞形壳 y 带 [1.000,1.003] 天然满足 = B6-F1 根因分析对照组 |
| asset_bamboo_propinqua | 基本合格 | D7 开放偏差位 = 中部节间 1.74–1.80×（030.4 A6 锁工程值带 [34,37]cm 不伪造现实锚——节数自然值 52–61 撞族带硬冲突）归族门 030.7/主代理复核；生产消费不受影响 |
| asset_bamboo_ventricosa | 整改后合格 | B6-F1 唯一坐实承证成员（canopy 远档 y 比 slot-1 构造 +37.3% 渲染坐实 +31.3%@48m）→ SHELL_RATIO_CAP 0.85→2.3 + 上带壳顶下限钳（ventricosaGeometry.ts:308/:1149-1157/:1162），渲染复检达成（ab@48m Δ0px/换档 Δ+1px/VLM 三帧闭合）；遗留基线行重产待裁定（§2.3-B1） |
| asset_bamboo_fortunei | 基本合格 | B6-F1 fortunei 面亚像素未坐实零改动确认（残余 1.2736 在消费距带渲染 Δ0–2px 远读不可读）+ R-fortunei-2 非缺陷记档 + R-fortunei-3 观感位两条 unconfirmed 零改动裁定（三层依据链）+ 密度谱系新最高端/卡尺度域界开放核对位归族门 030.7 |

### B7 · 自然道具批（minY 六语义谱族 6 资产，[034.7](../../../tasks/034.7-natural-props.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_garden_rock | 合格 | 批发现零指向；D3 minY 埋深语义带 / D4 rock-grain·rock-moss 键单源在位 |
| asset_tree_stump | 整改后合格 | B7-F2 萌条 14 < Spec #11 Verified 带下界 15 且模块头名实不符 → shootCount 14→15（asset_tree_stump.asset.ts:235）面数 1048→1068 ≤1500 + 6 处记档 + 3 测试锁；渲染复检达成（构造账 1068 = [416,352,300] 三源同值 + VLM 三帧零破相） |
| asset_field_rock | 合格 | 批发现零指向 |
| asset_deadwood | 合格 | 批发现零指向；stump-bark/stump-face 跨资产材质承接链不断链 |
| asset_stepping_stone | 整改后合格 | B7-F3 非整数频率纪律偏离未记档坐实、视觉危害渲染复检未坐实不可辨 → 记档在位闭合（:332-339 纯注释零行为改动；recheck-2026-11-17 15/15 帧字节级全等坐实零视觉变化）；整数采样可选修复未采护证据链 |
| asset_rockery | 合格 | 批发现零指向；D6 主位核对 027.6 GAP-1 修复后「实现落位断言」范式在位 |

### B8 · 园林构筑物批（契约八消费者族 8 资产 · 全批零代码改动，[034.8](../../../tasks/034.8-structures.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_pergola | 合格 | 批发现零指向；B8-F5 契约转正公共裁定位如实状态记录非资产缺陷不降态 |
| asset_guard_booth | 基本合格 | B8-F3 d95 远距与配电柜明度+剪影趋同——028.9 族门 A3/O-4 已裁定默认维持（0xc9ced4 沙光板银白现实锚）；呈报位开放归主代理，升格门 = 用户异议 or 近景档立项 |
| asset_power_cabinet | 基本合格 | B8-F3 同簇同判；「调深灰」经读码证伪为高成本降质项（0xc5c7c4 = RAL 7035 电气灰 Verified 锚，深灰仅 Inferred 未达建卡门槛） |
| asset_garden_pavilion | 合格 | 批发现零指向 |
| asset_pergola_corridor | 合格 | 批发现零指向 |
| asset_garden_bridge | 基本合格 | B8-F1 G-1 栏杆柱位楔形豁口（medium·verified——根因数值账读码复核：台阶段 19.4° 端面水平投影 0.150 > 嵌深 0.075，asset_garden_bridge.asset.ts:335-360）任务书三处明文批内不修 → 034.0 裁定是否并入独立桥修复轮（修复方向已记档 028.6/028.9） |
| asset_garden_wall | 合格 | 批发现零指向 |
| asset_entrance_gate | 合格 | 批发现零指向 |

### B9 · 园区设施杂族批（public-facility 6 + fire-safety 1 + facility 未分族 2 = 9 资产，[034.9](../../../tasks/034.9-facility-misc.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_parkbench | 整改后合格 | B9-F1 T002 终验未自评通过 → 渲染复检 VLM 亲判四帧（身份/木纹/金属/语境）全过 + 002.5 :68 状态行回写闭合 |
| asset_trashbin | 整改后合格 | B9-F1 同簇：14 验收帧零近景特写 → vlm-recheck2 独立复核头注分层表全项成立零新增缺陷 + 状态行回写 |
| asset_planter | 合格 | 批发现零指向（批 B 合并 Spec + facilityAssets.test 127 it 专属性承载） |
| asset_leisure_table | 合格 | 批发现零指向（同批 B Spec 承载） |
| asset_parasol | 合格 | 批发现零指向；D4 色卡链历史取证核对位无缺口 |
| asset_bike_rack | 合格 | 批发现零指向（批 B Spec + bicycle-reference 联动承载） |
| asset_hydrant | 整改后合格 | B9-F1 三身份轴渲染终验补帧全过 + R-asset_hydrant-2 缘磨损三幅度 +30%（0.45→0.58/0.28→0.36/0.10→0.13）复检像素兑现 maxAmp +32.5% 分布零变化；残余观感位归微调轮非缺陷 |
| asset_cctv_camera | 合格 | 批发现零指向；family 缺席 = T025.3 裁定合法态复核维持（归 034.0 公共裁定种子第一笔）不降态 |
| asset_ev_charger | 整改后合格 | B9-F3 头注 ≈51% 失实改实测 47.9% + 弱锚不入带如实记档（几何零触碰——e01–e05 tris 恒 1246；VLM e04 目测 45–50% 带内含） |

### B10 · 道路交通设施批（批 A 合并 Spec 族 9 资产，[034.10](../../../tasks/034.10-road-facilities.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_bollard | 整改后合格 | B10-F4 无专属性测试件 → roadFacilityAssets.test.ts 12 槽分层序账 + 反光带 y ∈ [0.56,0.59] 锚 + 面数 474 专锁（:252-268） |
| asset_pedestrian_barrier | 整改后合格 | B10-F4 横杆 3 道结构锁（三杆心 0.14/0.58/1.02 ±0.0165）+ 面数 216（:283-299）；B10-F3 引用失准为任务书文档缺陷非资产面缺陷 |
| asset_road_barrier | 整改后合格 | B10-F4 组段账（82 部件压缩 3 组段 count [4824,72,72] 连续覆盖）+ 竖杆 24 根对称 + 面数 1656（:122-159） |
| asset_speedbump | 整改后合格 | B10-F4 手工构面绕序（法线恒外向）+ 段式组账 [75,54,54,75] + minY 精确 0（:168-186） |
| asset_trafficcone | 整改后合格 | B10-F2 头注补 GB/T 24720-2009 5.2.3 内切圆径 Strong 锚对账（实现 0.543H 偏离标准带 28–40% + 市场簇取舍留痕）——纯注释零代码（:11-16/:97-98） |
| asset_wheelstop | 整改后合格 | B10-F4 手工构面绕序 + 梯形棱柱 distinct 法线恰 6 种 + 组账 24 面/maxY 0.108（:195-210） |
| asset_manhole | 整改后合格 | B10-F4 环带 8 孔位让位角锁（112 顶点极角距最近浇筑孔位角 k·45° ≥ asin(0.013/0.4075)−容差）+ 面数 1224（:221-242） |
| asset_signpost | 整改后合格 | B10-F4 四分层组账 + 牌面朝 +Z + 面数 84（:308-319）；无 Spec 历史豁免种子维持归 034.0 |
| asset_streetlamp | 合格 | 批发现零指向；B10-F5 两档例外明文（streetlamp.asset.ts:62）+ streetlampLevels 13 it 收口轮亲跑绿 |

### B11 · 人物与车辆批（T026 同域并批 8 资产，[034.11](../../../tasks/034.11-people-vehicles.md)）

| 资产 | 五态 | 一句话依据 |
|---|---|---|
| asset_sedan | 合格 | 批发现零指向；D3/D6 vehicle 族三层重点核查位无缺口；dispose 家族纪律参照件 :417 在位 |
| asset_suv | 合格 | 批发现零指向；:425 dispose 纪律在位 |
| asset_shuttle | 合格 | 批发现零指向；:392 dispose 纪律在位 |
| asset_truck | 合格 | 批发现零指向；:364 dispose 纪律在位 |
| asset_bicycle | 整改后合格 | B11-F2 dispose 循环由 upright 陈旧快照改 dispose 时点内联展开五组全量（asset_bicycle.asset.ts:404-406，与四车同型根因消除）；纯 CPU 侧零视觉面（合并产物 :398-403 消费数组不变） |
| asset_people_standing | 合格 | 批发现零指向；D1 双轴变体核查位（PeopleShapeProfile 草案 32 字段合法态不降态）无缺口 |
| asset_people_walking | 合格 | 批发现零指向；O-3 walking widthRange 口径归档 026.2/README §③ :42 在位 |
| asset_people_worker | 合格 | 批发现零指向；O-2 深色卡光照依赖归档 026.2/README §③ :41 在位 |

---

## 2. 问题清单与处理结果

### 2.1 分诊总账（派遣数据）

**总发现 38 条：公共 7 / 未确认 4 / 降级 0；已处理 28 条。** 未全闭环面以「公共登记 / 待裁定 / 未确认观感位」形态列于 §2.3。

口径注记（如实）：批次汇总可指认的编号发现 30 条（B1 四 / B2 一 / B3 四 / B4 两 / B5 一 / B6 三 / B7 两 / B8 三 / B9 五 / B10 四 / B11 一——B10-F1 编号未出现于派遣数据，如实记档不虚构）+ 公共 7 条（C-1/C-2/C-5/C-6/C-7 处置 + C-3/C-4 编号未随简报下发，见 [034.0 完成记录](../../../tasks/034.0-common-systems.md):47）= **37 条，与分诊总账 38 差 1 条**——差值不虚构补齐，以派遣分诊数据 38 为准；§2.3 遗留清单另含发现之外的观察位/预判位，不与 38−28 强行对账。

### 2.2 逐条发现处置表

| 编号 | 批 | 发现 | 严重度 | 处置 | 证据/归属 |
|---|---|---|---|---|---|
| B1-F1 | B1 | platanus/salix 011.13 族门后视觉优化无存档验收证据 | medium→low 下调 | 2026-11 渲染复检补帧闭合 + 011.5/011.12 README 指针注记 | docs/audit/.../asset_tree_{platanus,salix}/；011.5/011.12 README |
| B1-F2 | B1 | celtis/camphor meta.triangleCount 缺身份回归锁 | low | 批内整改：两 Lod 测试各 +1 it（39366/33702 实测吻合）+ 定向 16/16 两轮绿 | celtisLod/camphorLod；B1 收口 git diff 核实在位 |
| R-asset_tree_platanus-1 | B1 | 宿存果序冠缘平视不可读 | low·verified | 根因修复：冠缘承重加权 0.46→1.35@q≥1.2 + 预算重分布（rng 消费序零变化）；渲染复检四轨达成 | asset_tree_platanus/recheck/；meta 30458 多源闭合；定向 104+115 it 两轮 |
| R-asset_tree_salix-2 | B1 | 两条近距观感位（垂帘末梢断续 + 叶片质感单薄） | low·unconfirmed | 零改动裁定非缺陷（三理由：无量化佐证 + 「缺双面差」与代码事实相反〔SALIX_LEAF_BACK 在位〕+ 末梢稀疏为几何侧簇位分布）→ 微调轮候选 | asset_tree_salix/recheck/（复拍逐位同值维持） |
| B2-F3 | B2 | yedoensis/cerasifera/persica 入口 swatch 手写字面量无测试锁 | low | 批内整改：toSwatchHex 常量 import 锚定（六色值逐位同串零视觉变化）+ persica 待办清账 + 旧题注清账 | 三入口 :175-176/:183-184/:335；批定向 50 文件 1211 it 绿 |
| B3-F2 | B3 | metasequoia rngLedger 双源数值面未闭合（基线双 null vs 代码锁值 50463/17136） | low | 公共登记归 034.0（回填须改 scripts/conifer-baseline.mjs 数据面再生成，基线产物勿手改）；代码侧锁值在位生产不受影响 | tasks/034.0:11 种子线；metasequoia 保持基本合格 |
| B3-F3 | B3 | kaizuka 五成员唯一无 Stage 单测件 | low | 批内整改：kaizukaStage.test.ts 21 it（juniperusStage 同构换龙柏实数） | tests/runtime/procedural/tree/kaizukaStage.test.ts；收口轮亲跑 21/21 |
| B3-F4 | B3 | conifer-perf 冒烟未全量跑通（同构推断非实测） | low | 公共登记归 034.0（其余八支工具 README 冒烟/实跑/真实消费先例承证） | tasks/034.0 承接面 |
| B3-F5 | B3 | juniperus 012.5 族门 #23 回评触发而缺席 | low | 批内闭环：双帧亲判（calib-near-8m-r2 + crop-crown-4x 一致）+ 龙柏侧构造账 → 维持记档不修（亚像素设计权衡）；012.5 README #23 闭环句落档；刺叶近景强化留微调轮 | 012.5 README #23 git diff 亲核；012.6 表述 grep 亲核 |
| B4-F1 | B4 | 七件零断言纯 console.log 探针滞留（euonymus 1 + pittosporum 1 + camellia 5） | low | 批内整改：全数删除（断言承接面 = 基线 12 成员行 + Structure/Lod 分件 + shrubFamilyHarness 核验在位）；附带移除 camelliaProbeDist 负载敏感 120s 超时源 | git show expect 全 0 / it 4/0/2/2/0/2/2 逐位；收口轮定向 16 文件 423 it 绿 |
| B4-F2 | B4 | fat 距离侵蚀补偿铺开口径分叉（先建统计卡三资产无补偿 vs 后建 syringa/nerium 已接线） | medium→low 下调 | 像素仲裁三资产不坐实（对称差分无侵蚀 cliff）+ fat 近距副作用实锤（cercis 红轴 +53.5% 反破坏 FOC 朵径锚）→ 不应补；flowering.md:73 族级记档一句闭合零代码 | precedents/flowering.md:73；fwidth 收口轮亲测 cercis/pittosporum/viburnum 0 处 vs syringa 12 / nerium 13 |
| B5-F1 | B5 | herb 族包络 familyEnvelope.lowH 0.95 非成员带机械包络（hosta [0.94,1.19] 越出 0.01） | low | 批内整改：0.95→0.94 机械重算 + rule 口径统一注 + harness 载入执法断言 + mutation 必红例；九成员行零触碰。**触面超任务书 Scope「不碰基线/harness」声明——自主执行判断记档，主代理复核位（§5.2）** | herb-engineering-baseline.json:715-718/:724；收口轮定向 6 文件 125 it + python 包络三键 MATCH |
| B6-F1 | B6 | ventricosa/fortunei canopy 远档 bbox 高度越近档包络（壳卡族常数未按体量分档） | medium | ventricosa 面批内整改（SHELL_RATIO_CAP 0.85→2.3 + 上带壳顶下限钳，渲染复检达成）；fortunei 面亚像素未坐实零改动确认（消费距带 Δ0–2px）；修带类（族常数分档化）明文归族门 030.7 | ventricosaGeometry.ts:308/:1149-1157/:1162；asset_bamboo_ventricosa/recheck/ 23 项 |
| R-fortunei-2 | B6 | xzCanopy 锁定带内族设计语义 | low | 非缺陷记档闭合（零改动） | B6 任务书完成记录 |
| R-fortunei-3 | B6 | 观感位两条（canopy 远景色调偏蓝灰 / 片植外缘壳底浮贴感） | low·unconfirmed | 零改动裁定归族门横照/微调轮观察位——三层依据链（蓝灰根因在审计场景冷色环境光 / minY 冻结契约挡死微下沉 / 干基暗化家族配方纪律挡死根部遮蔽） | B6 任务书完成记录；moso O-2/O-3、nigra O-4 先例同型 |
| B7-F2 | B7 | tree_stump 萌条 14 < Spec #11 Verified 带下界 15 且模块头「15–25 预算内减配」名实不符 | low·verified | 批内整改：shootCount 14→15 + 面数 1048→1068 ≤1500 + 6 处记档 + 3 测试锁同步；渲染复检达成（构造账 1068 = [416,352,300] 三源同值 + VLM 三帧零破相） | asset_tree_stump.asset.ts:235/:611；:106/:317/:420 测试锁；asset_tree_stump/recheck |
| B7-F3 | B7 | stepping_stone 轮廓波非整数频率 θ 缝相位不连续偏离族内整数频率纪律且未记档 | low·verified | 记档闭合纯注释零行为改动（:332-339）；视觉危害渲染复检未坐实不可辨（三 ragged 槽 seam dr 全 < 同槽 drP95）；整数采样可选修复未采护证据链 | asset_stepping_stone/recheck-2026-11-17 15/15 帧字节级全等（md5+buffer.equals 双口径） |
| B8-F1 | B8 | garden_bridge G-1 栏杆柱位楔形豁口（f6cee10 后零改动） | medium·verified | 零改动处置：任务书 :27/:34/:42 三处明文 + 034.0:12⑤/:18 + C-1 先例「维持不修即为正确处置」→ 034.0 裁定是否并入独立桥修复轮（修复方向已记档：构件端部延长全嵌柱体 + 端面竖直切，或每级踏步一段折线布置） | asset_garden_bridge.asset.ts:335-360 根因数值账；git log 单提交 |
| B8-F3 | B8 | guard_booth/power_cabinet d95 远距明度+剪影趋同 | low·verified | 零改动处置：028.9 族门 A3/O-4 已裁定默认维持 + RAL 7035/沙光板银白现实锚降质否决；呈报位开放归主代理（升格门 = 用户异议 or 近景档立项） | 028.9 README :21/:77/:80/:93；power_cabinet.asset.ts:122 / guard_booth.asset.ts:140 |
| B8-F5 | B8 | pergolaShapeProfile 契约转正裁定窗三结论未走（仍草案形态） | low | 零改动登记：公共裁定位如实状态非资产缺陷 → 034.0 承接的独立裁定轮（文件名归并涉代码重命名 + 八资产 import 链须独立派遣） | 034.0:11 种子 + 028.9 README:80 双点闭合；pergolaShapeProfile.ts:2-4 草案头注 |
| B9-F1 | B9 | T002 三件（parkbench/trashbin/hydrant）视觉终验未自评通过 + trashbin 零近景特写 | medium→low 下调 | 渲染复检三件独立补帧全过（parkbench VLM 四帧 / trashbin 分层表全项 / hydrant 三身份轴）+ 002.5 :68/:69 状态行回写闭合 | parkbench/vlm-recheck/README.md（「002.5 遗留疑点已排除」）；asset_trashbin/vlm-recheck2/；asset_hydrant/README.md |
| B9-F3 | B9 | ev_charger 头注/行内注释「≈51%/带内」失实 | low | 批内整改：两处改实测 47.9% + 弱锚不入带如实记档（几何零触碰，e01–e05 tris 恒 1246） | git diff 实读两处；asset_ev_charger/recheck 5 帧 |
| B9-F5 | B9 | GLB asset_bench 与程序化 asset_parkbench 并存策展位无归宿 | low | 纯登记不代裁：034 种子第六笔双点登记（epic 种子段 + 034.0:7/:11 镜像）；manifest 与资产零触碰 | epic :73；034.0:11；assets/manifest.json:271 |
| R-asset_hydrant-2 | B9 | 缘磨损三幅度偏弱 | low | 批内整改：PATTERN_EDGE_WORN_PAINT +30%（0.45→0.58/0.28→0.36/0.10→0.13，分布位与 key 零变化）；复检像素兑现 maxAmp 40→53 = +32.5%；残余「近景偏弱」读向归微调轮（中距不可辨 = 判读衰减沿 C-7 口径不作 FAIL） | facilityMaterials.ts；asset_hydrant/recheck 7 帧 |
| R-asset_hydrant-3 | B9 | 三条 VLM 观感建议（铸铁颗粒 +10–20%/顶帽小尖 3/4 可读性/栓口直径略粗） | low·unconfirmed | 零改动归微调轮（非缺陷） | B9 任务书完成记录 |
| B10-F2 | B10 | trafficcone 头注 D2 对账记档缺失 | low·verified | 批内整改：:11-16 补 GB/T 24720-2009 5.2.3 内切圆径 Strong 锚对账（0.543H 偏离标准带 28–40% + 市场簇 0.50–0.61 优先取舍）+ :97-98 同步——纯注释零代码 | asset_trafficcone.asset.ts:11-16/:97-98 收口轮 grep 实读 |
| B10-F3 | B10 | 任务书证据链引用失准（pedestrian-reference.md 人物域零护栏内容） | low | 任务书 :3/:14 两处纯文档修正；数值锚实现侧全源 traffic-static-reference.md §2 正确——态由 F4 承载不双重计数 | tasks/034.10 :3/:14 收口轮实读 |
| B10-F4 | B10 | 七件道路设施无资产专属性测试件 | low·verified | 批内整改：roadFacilityAssets.test.ts 新建 17 it（组段账/竖杆排布/手工构面绕序/环带让位角/分层序账/横杆道数/牌面朝向——期望值全取头注工程记录零发明） | tests/runtime/procedural/assets/roadFacilityAssets.test.ts；收口轮亲跑 17/17 |
| B10-F5 | B10 | road-facility 族级 LOD 中间档候选带缺席（八件单档无 6–60m 中间降档路径） | low | 公共裁定位路由 034.0 零改动不降态：T025 epic:34 + 025.1 裁定5 明文设计决策；超远裁剪路径在位（lodPolicy.ts:58 canopyToCulled 60 + lodEvaluation.ts:221 单档可裁剪）；单档现状有恒单档键测试锁 + 模块头注双承载 | lodPolicy/lodEvaluation 收口轮实读（行号微漂 1 处如实记档 :60→:58） |
| B11-F2 | B11 | bicycle dispose 循环用 upright 陈旧快照漏脚撑两件（违反「合并后即弃」纪律，实际影响零） | low·verified | 批内整改：:404-406 dispose 时点内联展开五组全量 + 两行注释；与 sedan:417/suv:425/shuttle:392/truck:364 逐件同型；零视觉面（合并产物 :398-403 不变） | asset_bicycle.asset.ts:404-406；定向 9/9 亲跑绿 |
| C-1 | 公共 | 散布链 provideSource 不携 preset（共享散布链源解析无 preset 维度） | low | **按在案裁定跳过修复**：根因复核成立（grep -cn preset ScatterChunkManager.ts = 0 实测）但 013.9 README:23 已裁定「维持（记档归 T003 恢复评估）」+ 034.0:11 N1 place({preset}) 竞态上收线在案——批内单点修公共运行时位违反公共问题单独组织原则；零代码改动 | docs/acceptance/t013/013.9/README.md:23；tasks/034.0:48 |
| C-2 | 公共 | 分层表模式 draw call 放大 3–11×（10 设施资产） | medium | **根因修复（fixScope=common）**：新建 mergePartsByMaterial 公共工具（材质实例去重 + 相邻同材质组段合并，顶点/索引零改动渲染等价）+ 10 资产改造消费（组段数 17/16/14/18/14/15/8/22/16/82 → 2/5/3/2/4/2/2/5/8/3）+ 16 it 量化锁防回归 + facilityMaterials 6 处旧断言适配；cctv/ev 非相邻段保持分段为设计决策（重排顶点改渲染顺序，1 DC 收益不抵视觉风险） | src/runtime/procedural/assets/mergePartsByMaterial.ts + tests/.../mergePartsByMaterial.test.ts:178-186；定向 10 文件 348 it 绿 |
| C-5 | 公共 | 注释/记档漂移十组 | low | 全数按现行可执行锁/基线/接口直数收口（ginkgo 序列外注记 / bischofia 第六例 / yedoensis 76844 / spectabilis (level,preset) 三处 / juniperus 八处重锁 / herb cosmos [0.46,0.74] / multiplex Σ盘 154–208 / deadwood ≤0.75R0 / pergola 8 字段 / phase1 bicycle 2228 与 meta 1.789/0.947）——零视觉零行为变化 | tasks/034.0:55 逐组锚点；定向三批 127+35+17 it 绿 |
| C-6 | 公共 | 灌木风动树高锚谱系 7 行越/贴 ±2% 一次锚准带 | low | 纯归属登记各值零触碰：并入 epic 种子 :73 竹族同款主代理裁定窗 + 034.0:11 同步（发现 assetIds 写 camellia 但 :2696 实为 cercis——按行证据登记 cercis 并注明） | speciesRegistry.ts:1819/1919/2026/2140/2249/2696/2826 |
| C-7 | 公共 | 覆盖类亮度判据跨会话读数口径风险 | low | 公共归档两条注意位（本 README 附录）+ 回指 cercis/viburnum 两份在盘裁定记录全证据链 | 本文件附录 §8；asset_shrub_{cercis,viburnum}/ |
| （缺位） | — | B10-F1 / C-3 / C-4 编号未随派遣数据下发 | — | 如实记档不虚构：处置状态以工作流清单为准 | tasks/034.10 / tasks/034.0:47 |

### 2.3 未处理 / 遗留 / 待裁定项（按归属线汇总——零无主条目）

**A. 归 034.0 收官轮 / 主代理·用户公共裁定（epic 收官前置条件）**

1. B3-F2 metasequoia rngLedger 双源回填（须改 scripts/conifer-baseline.mjs 数据面再生成；基线产物勿手改）
2. B3-F4 conifer-perf 冒烟未全量跑通（其余八支工具承证）
3. B8-F1 garden_bridge G-1 豁口：裁定是否并入独立桥修复轮（修复方向已记档 028.6/028.9；顺带评估 O-2 帽出檐档）
4. B8-F5 契约转正裁定窗三结论（转正定稿 / 文件名归并涉代码重命名 + 八资产 import 链须独立派遣 / 合并形定稿）
5. B10-F5 road-facility 族级 LOD 中间档候选带公共裁定
6. B9-F5 GLB asset_bench 策展位归宿（T004 Style Gallery 承接或库内去留）
7. cctv_camera / ev_charger taxonomy family 缺席补族与否（种子第一笔，T025.3 合法态）
8. T002 五件（parkbench/trashbin/signpost/streetlamp/hydrant）无 research Spec 历史豁免种子维持（signpost/streetlamp 归 B10 承接）
9. C-1 / N1 place({preset}) 桶装配竞态上收线维持挂起（触发 = 用户失效报告 or T003 带卡散布立项）+ 归 T003 恢复评估
10. hylotelephium cards 单株呈现归属线重定（herb 族门已收官无后续排期）
11. GAP-H architectureFamilyHarness 欠账维持 034.0 种子登记（Phase H）
12. broadleaf familyHarness / 工程基线行欠账（工程基线 JSON 四族无 broadleaf 行——B1 登记 034.0 公共问题候选）
13. spectabilis tree/ 侧两处同型注释漂移（spectabilisGeometry.ts:90 / spectabilisMaterials.ts:16——C-5 修复范围外残留，后续轮顺带微修）
14. 竹族树高锚谱系系统性偏差六点（+9.4%→+21.7% 递增）+ 灌木族 7 行同窗——主代理裁定窗回调位（与族门 030.7 联动不代裁；各值 drift-lock 锁定 ⊂ ±10% 宽带）

**B. 归族门 030.7 / 竹族复核（族级裁定项）**

1. 基线 ventricosa 行重产 + familyEnvelope.y 机械重算（spanRatio.y 上沿在盘 1.372816 缺陷旧值冻结 → 修复后实测 1.013944，机械重算目标 1.273613 fortunei 决定）——生成器对既有行无重产通道（冻结条款设计内信号）；裁定前 `npm run bamboo:baseline verify` 持续 exit 1 恰 1 项差异
2. propinqua 中部节间 1.74–1.80× 开放偏差位（缓解候选三档 030.4 已记档未代裁——族级修带须主代理）
3. fortunei 密度谱系新最高端 28.6 株/m² + 卡尺度域界首例偏离族卡宽带（leafCardWidth 0.16–0.24）
4. B6-F1 修带类部分：壳卡族常数按体量分档化（本轮仅 fortunei 先例式资产级适配）
5. 竹族六成员观察位 40+ 条汇总面移交 030.7 立项消费（各成员任务书 O- 清单归档状态核对有效）
6. R-fortunei-3 观感位两条归族门横照/微调轮观察位

**C. 微调轮候选（观感位，非缺陷，不阻塞生产消费）**

- salix：垂帘末梢断续偏稀 + 叶片近距质感单薄（基本合格态遗留本体）
- platanus：平视可读性提升弱-中量级（亚像素因子 = 果径 5–6.4cm@11m≈5px Spec 物理限制不可再放大）
- juniperus（B3-F5）：刺叶近景强化（012.5 #23 观察位本体维持记档）
- hydrant：R2-RC-1 残余「近景偏弱」读向 + R-asset_hydrant-3 三条 unconfirmed 建议
- tree_stump：根盘外扩读向偏弱（flare 裙边 +2cm 亚厘米级）+ 细萌条地面阴影斑点状（自建最小页 shadow 采样口径，产品 Renderer 未验）
- B8-F3 远距趋同呈报位开放（升格门 = 用户异议 or 近景档立项；若承载需先过深灰卡证据级 Inferred→Verified 再动，波及面已查明：测试 hex 锁 asset_power_cabinet.test.ts:222 / swatch :199 等）

**D. 归 T003 场景配方线（联动）**

- 竹径/园区背景/地被片植/竹篱/盆景等消费语境生产配方（B6 各成员消费语境承证后的生产参数归 T003；多族「归 T003 联动」观察位只核对归属线记档有效性）

**E. 流程/归档类**

1. audit-report.md 十一批同型偏差：`docs/acceptance/t034/` 目录整体不存在（十一批收口轮 ls 实测）——各批结论表落任务书完成记录，本报告代行库级总报告位；补档/目录迁移归主代理
2. 034 系列任务书（含 epic）为 git 未跟踪文件；全部 034 整改为未提交态（工作区现状口径）——落 commit 归主代理/脚本，commit 锚后补记
3. 工作区既有未提交 hunk 归因注记（非 034 各批产物）：yedoensis rng 快照注释 76624→76844 / ev_charger 两源 diff（034.0 C-2 + B9-F3）/ pergolaShapeProfile 头注计数 7→8

---

## 3. 修改前后证据引用

### 3.1 代码整改清单（资产自有面 + 公共面）

| 整改 | 文件 | 前后证据 |
|---|---|---|
| platanus 冠缘承重加权 | src/runtime/procedural/tree/platanusGeometry.ts | bear 0.22→0.22×w(q)、内位 0.46→0.46×w(q)、冠缘 q≥1.2 ×1.35（E[w]≈1.0 预算重分布非增量、rng 消费序零变化）；meta 30536→30458 = 24178+112×26；果球 90–120/槽全落锁定带 [84,131] |
| celtis/camphor meta 身份锁 | tests celtisLod/camphorLod 各 +1 it | 39366 = 24178+7594×2 / 33702 = 20782+6460×2 实测吻合；B1-F2 16/16 两轮 |
| B2 swatch import 锚定 | asset_tree_{yedoensis,cerasifera,persica}.asset.ts | 六常量导出源 :225/:227/:265/:270/:335/:308 逐值同串（色值零变化→渲染复检不适用成立） |
| juniperus #23 回评 | 012.5 README #23 闭环句 | git diff 亲核在位；资产零改动 |
| kaizuka Stage 测试 | tests/runtime/procedural/tree/kaizukaStage.test.ts | 21 it；18186/14906/7453 = 33092 + 皮组带 17974–18398；收口轮亲跑 21/21 (7.83s) |
| B4 探针删除 | tests 七件删除 | git show expect 全 0 / it 4/0/2/2/0/2/2；收口轮定向 16 文件 423 it 绿；check:layers 1120→1113（−7 件） |
| B4-F2 记档 | precedents/flowering.md:73 | 族级记档一句（对齐 :72 单朵锚定统计卡豁免口径）；零代码 |
| hosta 族包络 | docs/procedural-assets/baselines/herb-engineering-baseline.json:715-718/:724 + herbFamilyHarness + herbFamily.mutation | lowH 0.95→0.94；收口轮 python 包络三键独立复核全 MATCH；定向 6 文件 125 it |
| ventricosa canopy 修复 | src/runtime/procedural/tree/ventricosaGeometry.ts:308/:1149-1157/:1162 | SHELL_RATIO_CAP 0.85→2.3 + 上带壳顶下限钳；修复后全槽 yCanopy [1.00933,1.013944]；渲染复检 ab@48m Δ0px / 换档 pop Δ+1px / grove 场带高 47/48px 不变 / renderer.info 逐位同值 |
| tree_stump 萌条 | asset_tree_stump.asset.ts:235 + :611 + 6 处记档 + 3 测试锁(:106/:317/:420) | shootCount 14→15、面数 1048→1068 ≤1500；构造账 1068 = [416,352,300] 三源同值 |
| stepping_stone 记档 | asset_stepping_stone.asset.ts:332-339 | freq: lerp([1.8,7.0],rng()) 零改动纯注释；recheck 15/15 帧字节级全等（md5+buffer.equals） |
| hydrant 缘磨损 | src/runtime/procedural/materials/facilityMaterials.ts | 0.45→0.58 / 0.28→0.36 / 0.10→0.13（+30%，分布位与 key 零变化）；复检 maxAmp 40→53 = +32.5% |
| ev_charger 头注 | asset_ev_charger.asset.ts :11 区/:117 区 | ≈51% → 实测 47.9%；e01–e05 tris 恒 1246（几何零触碰实证） |
| T002 视觉终验 | docs/acceptance/t002/002.5 :68/:69 状态行回写 | parkbench vlm-recheck 四帧 / trashbin vlm-recheck2 分层表 / hydrant 三身份轴全过 |
| B10 专属性测试 | tests/runtime/procedural/assets/roadFacilityAssets.test.ts | 17 it 期望值全取头注工程记录零发明；收口轮亲跑 17/17 |
| trafficcone 头注 | asset_trafficcone.asset.ts:11-16/:97-98 | GB/T 24720-2009 5.2.3 对账（0.75H/0.9H→0.70 档应 0.525/0.63 vs 实现 0.543H）；纯注释 |
| bicycle dispose | asset_bicycle.asset.ts:404-406 | upright 陈旧快照 → dispose 时点内联展开五组；合并产物 :398-403 不变（零视觉面） |
| C-2 公共工具 | src/runtime/procedural/assets/mergePartsByMaterial.ts + tests 16 it | 10 资产组段数（=draw call）17→2/16→5/14→3/18→2/14→4/15→2/8→2/22→5/16→8/82→3；渲染等价性 = 组区间首尾相接 + Σcount=index.count（three r0.186 BufferGeometryUtils.js:234 实测） |
| C-5 注释漂移十组 | 见 [034.0:55](../../../tasks/034.0-common-systems.md) | 全部纯注释/记档字符串（唯一涉可执行面 = 测试标题/失败消息字符串，阈值未动复跑绿） |
| C-6 归属登记 | epic 034:73 + 034.0:11 | 各值零触碰纯登记 |

### 3.2 渲染取证与像素裁定证据（本目录）

总收口轮 `ls docs/audit/quality-audit-2026-11/` 实测 **15 个取证子目录**：asset_bamboo_fortunei / asset_bamboo_ventricosa / asset_ev_charger / asset_hydrant / asset_shrub_cercis / asset_shrub_pittosporum / asset_shrub_viburnum / asset_signpost / asset_stepping_stone / asset_trashbin / asset_tree_3a / asset_tree_platanus / asset_tree_salix / asset_tree_stump / parkbench。派遣计「渲染取证 13 项」——差 2 为部分目录系像素裁定/审计取证（非渲染复检帧）口径差异，如实注记不强行对齐。

关键帧/复检产物指针：platanus recheck 四轨（含 az245 冠缘可读果对）、salix recheck 复拍 3 帧、ventricosa recheck 23 项、tree_stump/stepping_stone recheck-2026-11-17（15/15 帧字节级全等）、hydrant recheck 7 帧、ev_charger recheck 5 帧、tree_3a 四 PASS + audit-data.json、parkbench vlm-recheck、trashbin vlm-recheck2、cercis/viburnum/pittosporum 像素裁定（B4-F2）。

### 3.3 基线对比

- 工程基线：herb 包络 lowH 0.95→0.94（B5-F1）；bamboo 基线 ventricosa 行 spanRatio.y 上沿 1.372816 缺陷旧值冻结在盘（行重产待裁定——verify exit 1 恰 1 项）；conifer 基线 metasequoia rngLedger 双 null（归 034.0 回填）。
- 测试基线：整改前 510 文件 9626（2026-11-14）→ 最终回归见 §4；B4 删除 7 探针件算术预期 503 文件 −12 it（9614），B3/B10/C-2 各 +1 测试文件。
- 色值/常量类零视觉面整改（B2 六色值逐位同串、B9-F3 纯注释、B11 纯 CPU 侧）：渲染复检不适用判定成立，均有差分或字节级全等证据。

---

## 4. 全量回归结果

| 门禁 | 时点 | 命令 | 结果 |
|---|---|---|---|
| 整改前外部基线 | 2026-11-14 | npm test | **exit=0：510 文件 9626 全绿**（131.64s，tests 88%/import 7%/transform 5%）|
| 整改前基线（同日） | 2026-11-14 | check:layers / typecheck / check:tasks | 均 exit=0 |
| 最终门禁（脚本统一回归） | 2026-11-17 | npm test | **exit=0（1 轮）**——各批「归脚本统一回归」欠账全数清偿 |
| 最终门禁（同轮） | 2026-11-17 | check:layers / typecheck | **均 exit=0** |
| 总收口独立复跑 | 2026-11-17（本会话） | npm test | **exit=0：506 文件 9670 全绿**（143.10s，tests 88%/import 7%/transform 5%，506 workers） |
| 总收口独立复跑（同会话） | 2026-11-17 | check:layers | **OK：1114 个 TS/TSX 文件，分层 DAG 与 three 白名单全部通过** |
| 总收口独立复跑（同会话） | 2026-11-17 | typecheck（tsc --noEmit） | **exit=0 零错** |
| 总收口独立复跑（同会话） | 2026-11-17 | check:tasks | **exit=0：187 份 warning 112 / normal 253（report-only 零 error，DECISIONS 索引集合相等）**——文档同步（epic/TASKS/PROGRESS/034.0/本报告）后终跑 |

### 总收口独立复跑实测记录（2026-11-17，本会话）

- `npm test`（后台全量）：exit 0 → `Test Files 506 passed (506)` ／ `Tests 9670 passed (9670)` ／ Duration 143.10s。
- `npm run check:layers`：`[check-layer-deps] OK：已检查 1114 个 TS/TSX 文件，分层 DAG 与 three 白名单全部通过`。
- `npm run typecheck`：`tsc --noEmit` exit=0 零错。
- `npm run check:tasks`：文档同步（epic/TASKS/PROGRESS/034.0/本报告）后终跑，exit=0——扫描任务书 187 份，warning 112 / normal 253（report-only 零 error，DECISIONS 索引集合相等）；较 B11 收口 110/251 增量 = 本轮总收口完成记档增行同型信号。

**算术核对（双账逐位闭合）**：

- 文件账：510（基线）− 7（B4 探针删除）+ 3（新测试文件 kaizukaStage / roadFacilityAssets / mergePartsByMaterial）= **506 = 实测** ✓
- 用例账：9626（基线）− 12（探针）+ 2（celtis/camphor meta 锁各 +1）+ 21（kaizukaStage）+ 17（roadFacilityAssets）+ 16（mergePartsByMaterial）= **9670 = 实测** ✓（B5 harness 执法断言与 mutation 必红例、B7 测试锁同步均为既有件内改值/改断言，零净增 it；B2/B6/B9/B11 亦零净增文件）

---

## 5. 偏差与运行事件（D48 偏差式如实收录）

### 5.1 运行事件：公共整改门禁连续误报（必须收录项）

公共整改轮门禁曾**连续误报失败**，根因 = 脚本定向 vitest 命令的测试路径并集（≈25.7k 字符）**超过 cmd.exe ≈8191 字符命令行上限**——命令被截断导致**零测试执行**、门禁红灯为假信号。处置：整改修复员先实证仓库侧同作用面 **120 文件 / 2129 测试全绿**后裁定放行；脚本已改为**按字符预算分块执行**，此后门禁为真实退码。教训：Windows 下超长路径清单命令必须分块。

### 5.2 流程偏差记档（各批如实汇总）

1. **audit-report.md 未落声明路径（十一批同型）**：epic 批次关闭条款①要求逐批落 `docs/acceptance/t034/<子任务>/audit-report.md`——十一批收口轮 ls 实测 `docs/acceptance/t034/` 目录整体不存在，各批结论表落任务书完成记录（D48 单源），本报告代行库级总报告位；补档/目录迁移归主代理。
2. **B5 整改触面超 Scope 声明**：任务书 Scope 明示「不碰基线结构/harness（→034.0）」而 B5-F1 整改实触基线派生包络行 + harness 断言——审计轮自主执行判断已记档，主代理复核位。
3. **各批全量 npm test 归脚本统一回归**（B1–B11 逐批记档）——已由最终门禁 1 轮 exit=0 清偿 + 总收口独立复跑对拍（§4）。
4. **B1 platanus 平视可读性提升幅度如实弱-中量级**（发现原 low 级设计参数位）；亚像素因子为 Spec 尺寸锚物理限制。
5. **B6 ventricosa 基线行旧值冻结**：整改后 `npm run bamboo:baseline verify` exit 1 恰 1 项（spanRatio.y 1.372816 旧值 vs 修复后实测）——生成器无既有行重产通道（冻结条款设计内信号），行重产须主代理/族门 030.7 裁定。
6. **B7 工作区现状口径**：整改均为未提交态，结论表按现状记档，commit 锚待主代理落 commit 后补记；取证通道断点 1 次如实（chrome DevTools 端口丢失重启）。
7. **B9 复检预期值口径偏差**：~75/255 vs 实测 53/255（推算基数偏大）——常量→像素传导线性闭合（+30% 常量 → +32.5% 像素）非整改缺口，如实记档。
8. **B10-F1 编号未出现于派遣数据**，如实记档不虚构；B10-F5 派遣数据行号微漂 1 处（lodPolicy :60→实测 :58）如实记档。
9. **分诊总账 38 vs 批次可指认 37 差 1 条**（§2.1 口径注记）——不虚构补齐。
10. **渲染取证计 13 项 vs 目录实测 15 个**（§3.2 口径差异注记）。

---

## 6. 遗留与建议

遗留全景见 §2.3（零无主条目，全部带归属线）。建议（总收口视角，不代裁）：

1. **034.0 收官轮尽快排期**——epic 整体收官的唯一前置：§2.3-A 14 项公共登记终验 + 公共问题总账（问题→处置→证据）落 `docs/acceptance/t034/034.0/` + 回填 epic 034.0 行状态；其中 metasequoia rngLedger 回填（改生成器数据面再生成）与 ventricosa 基线行重产可同轮评估（后者须 030.7 联动裁定）。
2. **竹族族门 030.7 与 034.0 收官轮联动**——修带类（propinqua 节间/壳卡分档化）与树高锚回调位均在主代理裁定窗，宜同窗裁定避免二次修带。
3. **落 commit**——94 资产审计结论与全部整改目前为未提交态（034 系列任务书亦未跟踪）；建议主代理分批落 commit（批粒度或专项一揽子）后补 commit 锚。
4. **微调轮候选池**（§2.3-C 六项观感位）按用户排期，建议与族门横照合并取证降成本。
5. **可信度注记**：本审计的「零不合格零待验证」建立在七维证据链 + 十一批审计-整改-验证闭环 + 最终回归全绿之上；8 个基本合格态均为带归属线的非阻塞遗留，生产消费不受影响。

---

## 7. 资产总数核对

- **独立盘点（总收口会话实测）**：`ls src/runtime/procedural/assets/*.asset.ts | wc -l` = **94**（注册面 = routes.ts import.meta.glob 收割 94 入口，与 epic 立项盘点一致）。
- **批次覆盖求和**：12+10+5+12+9+6+6+8+9+9+8 = **94**；逐批五态求和：合格 8+7+2+9+7+3+4+5+5+1+7 = 58 / 整改后合格 3+3+2+3+1+1+2+0+4+8+1 = 28 / 基本合格 1+0+1+0+1+2+0+3+0+0+0 = 8 → **58+28+8 = 94**。
- **结论覆盖数 = 94 = 盘点数，零缺漏零重复**（id 唯一性为 epic 立项四项核对之一，批次成员唯一维护点 = epic 批次划分表）。
- GLB manifest（assets/manifest.json，13 条）与本审计对象（程序化资产）零交集——GLB asset_bench 策展位为公共裁定项（§2.3-A6）。

---

## 8. 附录：覆盖类亮度判据口径注意位（C-7 公共归档，2026-11-16）

来源：asset_shrub_cercis（跨会话读数差异记档节）与 asset_shrub_viburnum（白轴百分比 = 弱代理记档节）两例像素裁定；两资产裁定本身均「疑点未坐实——不需补 fat」。

1. **亚像素小基数覆盖百分比跨会话绝对值不可比**——cercis M14 redAxis 本审计 0.5%（≈12–18px）vs 014.9 验收录 2.8%（≈68px），而源零改动 + 地面/天空亮度带逐位一致，且同判据在 014.9 在盘帧丛区实测红轴仅 4–8px：红轴/白轴人口是亚像素小基数统计量，对风相位（freezeTime 冻结时点）、全页/clip 坐标映射、AA 混色敏感。**覆盖类判读应做帧内单变量对照（同帧同机位同 seed 只改目标参数），绝对值不作跨会话/跨口径基准**（cercis README「跨会话读数差异记档」节全证据链）。
2. **M25 白轴百分比 = 弱代理**——viburnum default 卡（无花）whitePct 底噪即 46.2%，白轴读数大部分为亮背景/亮叶/AA 混色；且 fat 掩膜扩张下 whitePct 51.0→39.2 不升反降（像素重新分桶淹没单变量响应）。**白花覆盖审计以 blossom−default 净差（本次口径 +4.8pp）+ 帧内对照/掩膜绝对像素为准；大体量深色叶幕 @25m 的 VLM 密度读向有衰减（判读衰减第四数据点），单帧 VLM 密度不作 FAIL 依据**（viburnum README「白轴百分比 = 弱代理记档」节全证据链）。
