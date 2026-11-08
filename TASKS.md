# TASKS

> 任务地图（D24）：Current / Next / Done + 状态摘要 + 链接，仅导航用途。epic 总纲 = `tasks/0XX-*.md`（子任务勾选表 + epic 内依赖），子任务 = `tasks/0XX.N-*.md`（头部状态/前置字段 + 完成记录）——**状态与依赖的事实源是任务文件，本文件摘要与之冲突时以任务文件为准；修改依赖只改任务书，不动本文件**。

## Current

- [ ] T025 园区设施扩充（**❄ 冻结 2026-10-01——用户在自有分支上进行批 D/道闸/收官门，主线会话不触碰本 epic**；恢复入口 = 分支合入后按 D33.7 重估：批 A 交通静态六件〔simple-asset workflow 首例〕+ 批 B 休憩四件套 + 批 C 设备 P1 三件 done 已合入 main）→ [tasks/025-facility-expansion.md](tasks/025-facility-expansion.md)
  - [x] T025.1 批 A 交通静态六件（done 2026-09-29：六件交付 + shapeFamily 缺口发现→修复→验证闭环〔锥双卡黄卡生效〕+ 冒烟/取证/README；四门槛 280 文件/4348 测全绿）→ [tasks/025.1-traffic-static.md](tasks/025.1-traffic-static.md)
  - [x] T025.2 批 B 休憩四件套（done 2026-09-29：四件交付 + 遮阳伞三卡色卡链〔设施第二色卡消费〕+ Spec 终审四路硬数值重拉 + 冒烟/取证/README；四门槛 285 文件/4486 测全绿）→ [tasks/025.2-rest-static.md](tasks/025.2-rest-static.md)
  - [x] T025.3 批 C 设备 P1 三件（done 2026-09-29：三件交付〔cctv 768 / ev_charger 616 / manhole 1224 tri，零新配方〕+ family 裁定收口〔井盖 road-facility；摄像头/充电桩 family 缺席归 T028〕+ Spec 终审三路硬数值重拉逐字一致 + manhole 总高语义修正 + 冒烟/取证/README；四门槛 285 文件/4507 测全绿）→ [tasks/025.3-device-p1.md](tasks/025.3-device-p1.md)

- [ ] T028 建筑/设备（**in-progress——028.1 廊架 done 2026-11-06 + 028.2 岗亭 done 2026-11-07 + 028.3 配电柜 done 2026-11-07 + 028.4 亭 done 2026-11-07 + 028.5 花架连廊 done 2026-11-07 + 028.6 景观桥 done 2026-11-07 + 028.7 景墙 done 2026-11-08 + 028.8 入口门架 done 2026-11-08**：Workflow 已裁定 architecture 剖面〔新剖面首例消费者触发创建 D43〕+ 与 T025 域界定档三线判据已定档回写候选文档 §4 + 契约第八消费者对账完〔组库十六组 50 → 十九组 60 → 二十一组 66 字段——跨空 + 竖向界面两次域外拓后第八消费者纯交集零新组收敛证据 +1；转正定稿/文件名归并/合并形定稿裁定窗再延 028.9 族门前——八消费者证据集齐〕+ **028.6 遗留 G-1 栏杆柱位楔形豁口 1 项几何待修归桥修复轮延续**；族门 028.9 规划中〔待立项——按用户排期〕）→ [tasks/028-buildings-equipment.md](tasks/028-buildings-equipment.md)
  - [x] T028.1 廊架（done 2026-11-06 全链：**建筑件域首例——architecture 大类首消费者〔值域 8→9〕+ structure family 首例值 + 构件组合结构语言首证〔ArchitectureShapeProfile 契约草案 23 字段全【家族共性候选】+ 净高/柱距/架深/格栅间距四域关系约束——柱/梁/±檩层/格栅参数化阵列〕+ 与 T025 域界定档三线定档首例锚〔体量档人可通行净高 2.5≥2.2 天津导则官方锚 + 多构件组合关系约束 + 家族契约层〕+ architecture Workflow 新剖面首例消费者 + timber-planed 新键〔wood-slats 直复用否决——盒式六面帧轴向混向 ⇒ 物体法线面族分闸；帧域检验链第四案例〕+ metal-brush-pole 螺栓直复用 + 木色卡双卡〔default 红棕/carbonized 碳化棕——木变栓不变〕+ 人可通行横照验证〔026.2 行人同场〕**；Spec @1.0 终审 PASS 零修正 + 验收 PASS 零待修项〔观察位 4 条记档非阻塞〕；四门槛 477 文件/9012 全绿）→ [tasks/028.1-pergola.md](tasks/028.1-pergola.md)
  - [x] T028.2 岗亭（done 2026-11-07 全链：**建筑件第二成员三重身份——构件契约第二消费者〔Frame 全四字段消费含 clearHeight 语义位移记档 + Column 双字段 + 围护四组 13 新增字段全候选 + 廊架特有四组不消费 + 合并接口组交集不扩并——转正定稿/文件名归并裁定留主代理窗〕+ 有人值守语义首证〔内部可视性低配：玻璃半透空亭暗腔 + GB 10000 站姿眼高带 1.454–1.568 整带落窗洞带视域对位首证 + 值守人差分像素承证 74.2% 落亭体 bbox〕+ 围护面材质语言〔零新键三直复用 paint-matte-fade/metal-brush-pole/cast-iron + 玻璃半透 plain 不注入最小集纪律〕**；双卡「板变框玻不变」玻璃带跨卡差 0 逐位；372 tri 五段合并 31 部件 + 高度链 2.80 直合双人档；Spec @1.0 独立终审 PASS + 验收 PASS 零待修项〔观察位 5 条记档〕+ 三门槛 478 文件 9022 全绿；**GAP-H architectureFamilyHarness 未交付——D49 #2 前置门未解除，第三例轻轨前提不成立，归 Phase H 承接**）→ [tasks/028.2-guard-booth.md](tasks/028.2-guard-booth.md)
  - [x] T028.3 配电柜（done 2026-11-07 全链：**建筑件第三成员三重身份——金属语言主调首证〔全金属基调面零新键零注入：paint-matte-fade 板面〔静电喷塑同构直复用〕+ grain-fine ×2 异底材共享 program + metal-brush-pole 把手 + 警示黄/牌面白 plain——「全金属」由 metalness uniform 承载〕+ 设备大件域界对照〔与 T025 批 C 设备小件同场对照帧 PASS——大件/小件三线判据可读 + 通行/入驻/检修三谱位分化落档（clearHeight 不消费承重）〕+ 构件契约第三消费者〔组交集 + 字段级部分消费首证：不消费七组 + Enclosure/Door/Roofline/Louver 字段级消费 + 新增 Body/LouverBand/Signage 三组 7 字段——十一组→十四组 43 字段；转正定稿/文件名归并留 028.4/028.5 第四消费者证据〕**；216 tri/6 groups 高度链 1.96〔基座 ≥0.2 GB 强条 + 高宽比 2.36 P2〕；双卡「板变框不变」bbox 外零差〔D44 #1 第三例〕；Spec @1.0 终审 PASS + 验收 PASS 零待修项〔观察位 7 条记档〕+ 三门槛 479 文件 9031 全绿；GAP-H 维持资产侧重轨〔裁定留痕收口轮追认〕）→ [tasks/028.3-power-cabinet.md](tasks/028.3-power-cabinet.md)
  - [x] T028.4 亭（done 2026-11-07 全链：**建筑件第四成员三重身份——屋顶语言首证〔攒尖连续曲线面：每坡参数网格 g(u)=0.72u+0.28u² 五段弦坡角 28.8°→40.9° 严格递增〔檐缓顶陡·清式举架工程近似〕+ 翼角冲三翘四〔翘 0.30/冲 0.24 C¹ 渐变段 0.29〕+ 宝顶三件高链闭合——域内首例曲面屋顶〔折面近似否决〕；凹曲屋面像素双帧弦残差全正 + 起翘三通道闭合 + 近缘差分三向〔≠廊架实体屋面无透光/≠岗亭开敞四面临空/≠遮阳伞建筑构件谱〕**+ 构件契约第四消费者〔组交集 + 字段级：消费五既有组〔Frame clearHeight 回归通行位——四例谱位链闭合/Column 柱径 = 柱高 1/10 首例比例锚定档/Beam 额枋环箍/Bench 坐憩联动跨成员复用首证/Roofline eaveOverhang〕+ 不消费九组〔Louver = 实体屋面↔通透格栅域界差分①结构承证〕+ PyramidRoof/Finial 两新组 7 字段〔屋顶曲面语言首例承载组〕——十四组→十六组 50 字段；转正定稿/文件名归并留 028.5 第五消费者〕+ tile-course 新键〔grain-fine/rock-grain/wood-slats 三否决——帧域检验链第五案例自建 uv 网格帧；fract(u×26) 等距垄沟 ≈0.18m 垄距 + 搭接缝 + 垂脊暗带〕+ timber-planed/grain-fine 直复用；**id 撞名让名改名轮〔GLB asset_pavilion 真撞名 → 主代理裁定 B 程序化侧让名 garden_pavilion，14 文件同步；GLB 并存策展归 T004〕**；单卡青灰瓦 #667079〔琉璃 Inferred 不建卡 D44 #7；瓦变木不变 D44 #1 第四例——未知卡回退逐位零差〕；1436 tri/3 groups 高度链 4.60 净高 2.40∈2.4–3.0 带 + 无台基 minY=0；Spec @1.0 独立终审 PASS + 验收 PASS 零待修项〔观察位 9 条记档〕+ 三门槛 480 文件 9044 全绿；GAP-H 维持资产侧重轨〔裁定留痕收口轮追认——归 Phase H〕）→ [tasks/028.4-pavilion.md](tasks/028.4-pavilion.md)
  - [x] T028.5 花架连廊（done 2026-11-07 全链：**建筑件第五成员三重身份——廊架构件语言直线复用〔同语言不同形制差分像素级承证：4 开间 10 柱总长 16.15m vs 廊架 2 开间 6.5m〔2.5:1 开间数/总长比 VLM+像素可读〕+ 87 vs 43 部件 + 梁位谱位差〔每柱线横梁 + 三道纵梁 vs 长轴通长〕+ 截面带同源测试锁——「同一套构件语言体系下的两种组合」「无重复摆放观感」非换皮〕+ 构件契约第五消费者〔**合并形整体消费首证后第二全形消费者**——七组 22 字段全消费 + **檩层条件位首例真分支**〔hasPurlinLayer=true + purlinSpacing/Width/Height 三条件位补齐真实消费点——五消费者并集下组库无零消费字段悬空〕+ 零新增组/字段〔组库十六组 50 字段第三/四/五消费者连续三例零扩收敛〕+ clearHeight 通行位五例谱位链第五数据点闭合 + Bench 组第三消费者〔坐憩联动复用第二证〕；**转正裁定窗三结论〔转正定稿/文件名归并/合并形定稿〕延 028.6 开工前——证据面齐备〔评估留痕四点〕不因延后损失**〕+ 长向连续通行语义〔净高 3.2∈大尺度长廊档 3.0–3.5 + 廊宽 2.4 + 净通行带 1.45∈1.2–1.5 工程链闭合——人沿廊通行三机位可读 + 净空 1.90 倍身高精确命中〕**；材质零新键两直复用〔timber-planed 木面组 67 部件〔028.1 键零改动〕+ metal-brush-pole 螺栓廊架同值——programs 恒 8 跨实例跨卡共享〕+ 双卡沿承 028.1〔木变栓不变 D44 #1 建筑件第五例——双卡帧差全落资产 bbox + 未知卡回退逐位零差〕；1444 tri/2 groups〔木 804 + 金 640〕高度链 3.645 双层四段 + **开间数上界定档 4**〔每开间 ≈308 tri，5 开间 1752 超线——更长连廊 = 多实例并置 or 合并档记模块头〕 + id 两轮核对零撞名〔028.4 教训不复现〕；Spec @1.0 终审 PASS 附 6 项修正〔**文件名分歧收口轮裁定归并连字符域惯例**〕+ 验收 PASS 零几何/零材质待修项〔观察位 9 条记档；基线帧跨会话口径弱一档如实记档〕+ 三门槛 481 文件 9054 全绿；GAP-H 维持资产侧重轨〔裁定留痕收口轮追认——第四例归 Phase H〕）→ [tasks/028.5-pergola-corridor.md](tasks/028.5-pergola-corridor.md)
  - [x] T028.6 景观桥（done 2026-11-07 全链：**建筑件第六成员三重身份——园桥语义首证〔域内首例跨空通行构筑物：通行语义「其上通过」新谱位 + **桥台接地跨段悬空首例非全底贴地就位**〔minY=0 精确零 + 跨中悬空双断言〕+ 水域消费语境〔水体未立项记档——桥台衔接形制承证〕〕+ 拱曲线结构语言首证〔单孔圆弧石拱桥主形制：16 段楔形块石拱圈放射砌缝 + 等截面圆弧几何探针〔环带顶点距圆心恒∈径向厚带〕+ 拱洞宽高比 3.66 vs 构造 3.636 差 0.7% 矢跨比像素命中 + **拱承重曲线 vs 亭覆盖曲线分立判据** VLM 对偶承证〔「洞在下实在上 ↔ 顶在上空在下」〕；平桥/曲桥/多孔/亭廊桥/敞肩变体读向记档〕+ 构件契约第六消费者〔组交集 + 新三组：Column 全双**望柱语义位移**〔跨定档源复用同一截面位首例〕+ 不消费十五组〔**clearHeight 第六谱位**——「人从其上通过」使头顶结构组全部失位 = 通行位移结构承证；Beam/Purlin 失位 = 受弯↔受压承重语言位移〕+ **Arch/Bridge/Parapet 三新组 10 字段**〔拱曲线结构语言首证承载组 + 临空安全锚位〕——十六组 50 → **十九组 60 字段**〔零扩三连例后新组第四例·跨空语义域外拓〕；**转正裁定窗三结论再延 028.7 开工前——六消费者证据集齐**〕**；stone-course 新键〔三级否决——帧域检验链第六案例世界尺度帧：bed joint 0.32m 层高 + running bond 错缝 + 拱脚湿暗带；facilityMaterials 24→25〕+ grain-fine 直复用第五消费者〔灯壳→翻盖板→配电柜→亭宝顶→桥石栏杆〕；双卡青灰 #8d908b/汉白玉 #dcd6c8〔#24 域 Verified 色值 Inferred D44 #7 建卡——**全石两组同值同变「整桥换石材」D44 #1 退化态**：双卡帧差 80,991px 全落资产区 Δ 同向 + 未知卡回退逐位零差 + geometriesIdentical 测试锁〕；1376 tri/2 groups〔464+912〕高度链 3.87〔台顶 1.55+10×0.12+望柱 1.06+帽 0.06〕+ 台阶 0.12×0.34×10 级 #5 强条 + 栏高 1.08 ≥1.05 GB 51192 临空强条 + 净通行带 1.96；Spec @1.0 终审 PASS 附 5 项修正〔连字符文件名前置 028.5 分歧未复现〕+ 验收整体 PASS〔**G-1 栏杆柱位楔形豁口 1 项几何待修遗留归修复轮**——0.150>0.075 嵌深三帧复现非身份阻塞；材质零待修；观察位 10 条记档〕+ 三门槛 482 文件 9068 全绿；GAP-H 维持资产侧重轨〔裁定留痕收口轮追认——第五例归 Phase H〕）→ [tasks/028.6-garden-bridge.md](tasks/028.6-garden-bridge.md)
  - [x] T028.7 景墙（done 2026-11-08 全链：**建筑件第七成员三重身份——竖向界面语义首证〔域内首例纯围合分隔界面：非通行非入驻非值守——前六成员语义链外新开；通行语义链第三位「其侧通过」+ clearHeight 第七谱位；障景全遮语义墙顶高过人头 0.72m 账目吻合 + vs T025 护栏段「面式阻断↔线式限定」域界差分成立 + 六件同场 VLM「唯一以连续实面竖立阻隔视线的墙体」唯一性横向承证〕+ 镂空语言首证〔文化景墙主形制 Spec §3 定档：漏窗贯通洞 Extrude holes 几何挖洞非贴图〔+z 射线探针棂间贯通区零命中几何证 + 透见地平线远景〕+ 直棂窗芯 5 条均布〔像素积分计数命中〕+ 外框凸出 0.06 + **与 028.6 拱洞「装饰性负空间↔结构功能负空间」分立判据 VLM 独立承证**〔悬空+格条观眺 ↔ 落地+通透承重〕〕+ 构件契约第七消费者〔组交集 + 字段级交集：Enclosure baseHeight/panelThickness〔围护本体语义位移板厚 0.03↔墙厚 0.24〕+ Roofline eaveOverhang/capHeight〔压顶出挑第四数据点〕+ Louver slatWidth/slatHeight/slatSpacing〔条板阵列三谱位链闭合：顶面漏光↔立面散热↔立面透景〕+ 不消费十六组〔clearHeight 第七谱位 + Body 不消费裁定 + Glazing 谱位分立〕+ **Wall/LatticeWindow 两新组 6 字段**〔hasLatticeWindow 开关真实分支 + windowSillHeight 视平位锚〕——十九组 60 → **二十一组 66 字段**竖向界面域外拓第二例；**转正裁定窗三结论再延 028.8 开工前——七消费者证据集齐**〕**；材质零新键零注入 grain-fine ×2 直复用〔四级否决 stone-course/砖缝新键/rock-grain/plain；消费者序第六资产；**两材质共享 1 program 运行时实证 prog 7〔对照双键 8〕**；facilityMaterials 维持 25〕；双卡 default 白粉墙 #e8e6de + sesame-grey 芝麻灰 #8d908b〔#29/#30 域 Verified 色值 Inferred D44 #7 建卡；**墙变带不变 D44 #1 建筑件第七例**——0 组随卡变/1 组横带恒定；双卡帧差 85,201px 全落墙区 Δ 同向变暗 + 未知卡回退逐位零差〕；164 tri/2 groups〔140+24〕高度链 2.40 三段〔勒脚 0.30+墙身 1.95+压顶 0.15〕+ 下框 1.30=#11 视平位锚像素级吻合 + 虚实比 8.2% + 12 部件界面构筑物极简档 + minY≈0 基座贴地〔float32 残差 −5.96e-9 记档〕；Spec @1.0 终审 PASS 零修正〔34 锚独立复核；连字符前置定名未复现〕+ 验收整体 PASS〔零几何/零材质待修；观察位 7 条记档；基线帧批内复拍视口区 0px 逐位零差强于 028.6 一档，跨会话右缘天空带 249px 同型第五例如实记档〕——续作采信收口〔三门槛 483 文件 9077〕；GAP-H 维持资产侧重轨〔裁定留痕收口轮追认第六例——归 Phase H〕；G-1 桥栏杆豁口未修延续归桥修复轮）→ [tasks/028.7-garden-wall.md](tasks/028.7-garden-wall.md)
  - [x] T028.8 入口门架（done 2026-11-08 全链：**建筑件第八成员三重身份——入口锚点语义首证〔域内首例入口标识构筑物：边界宣告 + 导向锚点 + 人车穿越口——通行语义链第四位「其间通过」+ clearHeight 第八谱位〔车行门洞净高·消防强条锚〕；八件同场 VLM「唯一大门/入口标识」域内唯一性横向承证 + vs 岗亭值守/vs 景墙围合/vs 护栏〔T025 道闸域界注记——「无门扇无启闭机静态标识构筑物」VLM 独立复述〕分立成立〕+ 门洞语言定档承载〔通行功能负空间·几何开放非挖洞——与 028.6 拱洞〔结构承重〕/028.7 漏窗〔装饰观眺〕负空间三分立判据 VLM 双帧独立承证；牌匾位以构件形制承证文字/LOGO 不建模〕+ 构件契约第八消费者〔组交集 + 字段级交集·**纯交集零新组**——组库维持二十一组 66 字段连廊后第二例零新增〔两次域外拓后既有组库覆盖入口标识域收敛证据 +1〕；Frame 字段级〔bays=1 单跨退化 + columnSpacing 门洞开口模数 + clearHeight 第八谱位〕/Column 全双/Beam 全三门楣语义位移/Signage 全三 hasSignage=true 真分支第二例/Enclosure baseHeight 第五数据点/Roofline 字段级；Door 不消费记档「门」= 通行负空间非门扇构件；**转正裁定窗三结论第四轮再延 028.9 族门前——八消费者证据集齐**〕**；材质零新键一换键一直复用一 plain〔paint-matte-fade 换键〔消费者链 标识牌→岗亭→配电柜→门架〕+ grain-fine 第七资产 + plain 牌位；facilityMaterials 维持 25〕+ 双卡银白 #c9cdd1/深灰 #3f4347〔#21 域 Verified 色值 Inferred D44 #7 建卡；**柱楣变硷边不变 D44 #1 建筑件第八例**——双卡帧差 42,768px 全落涂装面 Δ 同向 + 未知卡回退逐位同〕；84 tri/3 groups〔36+36+12〕高度链 5.0 三段〔4.0+0.94+0.06〕+ 净宽 8.0 车行带 + 净高 4.0 消防强条双锚同值闭合 + minY 0 精确〔O-9 保守记档修正〕；Spec @1.0 终审 PASS 附 3 修正项〔锚 22〕+ 验收整体 PASS〔零几何/零材质待修；**独立终审两推翻项均取证缺陷非资产缺陷经补拍/复跑闭合**——尺度人锚布局失实 spacing 0.5 终版补拍 + 批 3 console 复跑补齐；观察位 9 条记档〕+ 三门槛 484 文件 9086 全绿；GAP-H 维持资产侧重轨〔收口轮追认第八例——归 Phase H〕；G-1 桥栏杆豁口未修延续归桥修复轮）→ [tasks/028.8-entrance-gate.md](tasks/028.8-entrance-gate.md)

## Done（近）

- [x] T027 自然小物（**epic 收官 2026-11-05〔立项 2026-10-01〕**：027.1 景观石〔自然小物域首例：nature 大类转现役 + natural-prop family + 埋深语义首例 + size:6 多槽 + rock-grain/rock-moss 石材质语言首证〕+ 027.2 树桩〔木本衍生残体：皮引用 camphor + 径裂真几何 + stump 三新配方〕+ 027.3 野石〔散布消费主力：粒径两段离散 + 磨圆四级谱 + 单值材质零分组 + pebble 两新配方〕+ 027.4 枯倒木〔躺卧残体轴：DB44 45° 域界 + 长轴接触第四种 minY + 域内首次跨资产材质承接〕+ 027.5 汀步石〔园路铺装功能轴：人机工程锚全 Verified + 功能踏面第五种 minY + 双新键 stepping-grain/-moss〕+ 027.6 假山叠石〔组景构筑轴：多石复合结构语言首例 + 整体拉底第六种 minY + 缝场语义 uv 帧 + 双新键 rockery-grain/-moss + GAP-1 修复闭环〕+ **027.7 族门〔done 2026-11-05 七件套全 PASS + [1308]×2 截断恢复轮——minY 六语义谱 6/6×6 落带 + 苔覆五数据点量化分立〔覆位语境链族级收口〕+ 六资产域界并置 + perf dc 1.5%/tri 7.6% + 承接裁定〔维持 ×13 + 确认 ×6 + 上收 ×2 + 暂缓 ×1〕——零修复零阻塞〕**；测试基线 476 文件 9000 全绿；增补轮候选 = 太湖石条件位 D33.7 用户排期）→ [tasks/027-natural-props.md](tasks/027-natural-props.md)
  - （027.1–027.7 子任务明细见 epic 文件勾选表）
- [x] T026 人物与车辆（**epic 收官 2026-10-31〔立项 2026-10-01〕**：026.1 轿车〔车辆域首例：vehicle 剖面 + D50 + automobile family + 六卡车身色〕+ 026.2 行人/工作人员〔人物域首例：people 剖面 + 双轴变体首证 + PeopleShapeProfile 契约草案 32 字段 + people family〕+ 026.3 车辆批二〔**VehicleShapeProfile 27 字段契约转正定稿** + vehicleFamilyHarness〔D49 #2〕+ vehicleLoft 共享工具 + SUV/接驳车/货车〕+ 026.4 自行车〔契约定稿后首个纯消费新成员：零契约层 + bicycle family + S-2 环面胎修复闭环 + bike_rack 联动承重〕+ **026.5 族门〔done 2026-10-31 七件套全 PASS——预算全表 40/40 + 尺度谱单调连续 + 拼图双问亲判成立 + 色卡链横向三同则定量承证 + 人车树设施混植五倍尺度谱无漂出 + perf 预算账 dc 1.1%/tri 22% + 承接 A–C 全量裁定〔维持 ×11 + 确认 ×2 + 上收 ×1 + 暂缓 ×1——零修复零阻塞〕〕**；测试基线 470 文件 8814 全绿；增补轮候选 D33.7 用户排期〔电动自行车 ∥ 骑行者组合〕〕）→ [tasks/026-people-vehicles.md](tasks/026-people-vehicles.md)
  - （026.1–026.5 子任务明细见 epic 文件勾选表）
- [x] T015 地被/草本族生产任务集合（**epic 收官 2026-10-29〔立项 2026-10-01〕**：015.1 鸢尾〔族首例：草本株型首证 + tree+herb 列第三次同型加列 + 花卡跨域承接首证〕+ 015.1h herbFamilyHarness〔D49 #2〕+ 015.2 萱草〔HerbShapeProfile 契约转正定稿 D37.2——第三例起轻轨 D46〕+ 015.3 麦冬〔轻轨首例消费者 + 果>花视效反转首例·herb 果卡线开线〕+ 015.4 玉簪〔白花身份轴 herb 首例 + 014.10R herb 首个强制消费〕+ 015.5 葱兰〔石蒜科新科 + 单葶单花新端〕+ 015.6 八宝景天〔景天科新科 + 茎生体首例 + 冷粉轴 + scapeClosesAtAlt 例外行〕+ 015.7 芒草〔禾本科新科 + 穗轴语言首例 + 银白穗轴 + 体量/密度/摆幅/透射四新高〕+ 015.8 金鸡菊〔菊科新科 + 头状双域卡首例 + 黄花轴首人口 + 叶形谱空档填补〕+ 015.9 波斯菊〔菊科同科第二成员 + 头状双域卡第二消费者 + 二回羽裂叶裂叶首例 + 粉白 population 轴〕+ **015.10 族门〔done 2026-10-29 七件套全 PASS + 族特有两项承证 + probes/herb/ 常驻件（D46 四件套补齐）+ 承接清单 A–D 全量裁定〔闭合×6/维持×10/上收×2/双带×1〕——零阻塞遗留，[1308]×2 恢复〕**；测试基线 463 文件 8734 全绿；增补轮入口 = D33.7 用户排期〔条件行：二月兰补园艺文献 ∥ 结缕草/高羊茅最低优先 ∥ 草坪归表面配方线〕）→ [tasks/015-groundcover-herbs.md](tasks/015-groundcover-herbs.md)
  - （015.1–015.10 子任务明细见 epic 文件勾选表）


- [x] T014 灌木族生产任务集合（**epic 收官 2026-10-21〔立项 2026-10-01〕**：014.1 冬青卫矛〔族首例——ShrubShapeProfile 契约草案 D37.2 + 多干丛发射骨架身份轴 + 修剪双形 + 修复轮叶卡灾难缺陷〕+ 014.2 海桐〔契约转正例 + 轮盘簇卡 + 花身份反转首例〕+ 014.3 珊瑚树〔纯消费首例 + 圆锥序跨族第二消费者 + M25 大灌木〕+ 014.4 南天竹〔复叶首例 + 果卡线开线首例 + 观叶季相键控首例〕+ 014.5 木槿〔观花子域首例 + 朵级真比例花卡 + 卡序反转〕+ 014.6 月季〔半重瓣首开 + 卡序反转第二例 ⇒ 惯例成立 + 蔷薇科新科〕+ 014.7 杜鹃〔漏斗花型 + 春花轴 + 覆盖带判失效首证 + 轻轨三首例〕+ 014.8 山茶〔最大花档 + 冬春花轴 + 暗红衰减数据点〕+ 014.9 紫荆〔干生花挂点首例 + 先花后叶减载双卡 + 心形叶〕+ 014.10 栀子〔白花首例 + 014.10R 修复线三公共修五资产铺开 + 白花身份轴终判〕+ 014.11 紫丁香〔紫色谱位 + 圆锥序第三消费者 + M14-2m 近剪面协议〕+ 014.12 夹竹桃〔轮生节列叶序三态集齐 + 副花冠第十式 + 新科 Apocynaceae〕+ **014.13 族门〔done 2026-10-21 七件套全 PASS——预算 81 组合零意外越带 + w/h 同源实测全族入带〔候选新带撤销〕+ 观花覆盖数字带退役→三层读法族级常轨〔rosa 4.7→22.7pp = 014.10R 功效终验〕+ 判读协议五数据点两轴谱终态 + place 分源桶账验证 + 拼图/混植/绿篱色块横照全过 + 承接清单 A–E 全量裁定 + VLM 下采样误判第四例仲裁〕**；族级交付：契约定稿 51/51 纯消费十例 + 12 科 27 卡族语言全谱 + shrubFamilyHarness + registry 单源；测试基线 352/6264 → 416/7805 全绿；增补轮入口 = D33.7 用户排期〔留池：金森女贞/红花檵木/红叶石楠〕）→ [tasks/014-shrubs.md](tasks/014-shrubs.md)
  - （014.1–014.13 子任务明细见 epic 文件勾选表）
- [x] T032 流程评审二轮：资产生产体系优化（**done 2026-10-21 随 T014 收官勾选**——四阶段全交付：阶段一〔文档面〕+ 阶段二〔shared/ 几何工具收敛 + thinStations 索引判版 + shrubFamilyHarness + 测试迁移〕+ 阶段三〔speciesRegistry 注册面单源化〕+ 阶段四〔D48 偏差式完成记录 + 轻轨三首例消费者 014.7 起常轨化〕；决策锚 D48 收口记录单源 / D49 轻轨基建推广——014.8–014.12 五成员轻轨常轨 + 014.13 族门探针工具链复用 013.9 派生体系均为两决策后续实证）→ [tasks/032-process-review-2.md](tasks/032-process-review-2.md)
- [x] T033 动态工作流编排试点复盘（**done 2026-10-15 单会话轻量收口**：014.9 试点偏差与教训落盘〔终跑 63.05M/单步 32.1M 占 51%——会话内全量 ×2 为最大浪费源 + 3 次 [1308] journal 恢复零损耗 + 2 起 Amend + nul commit 停机〕+ 模板加固清单归档〔本地私有不入 git〕+ 同步缺口第二起补齐〔014.9 任务书完成记录未随运行回填——模板同步步补丁落地〕+ **两问已裁定 2026-10-15（用户）**〔①升格时点＝014.10 实测对照后再议〔采纳提案〕 ∥ ②MODE 默认＝改全自决双 true 常设默认〔推翻保守提案〕——spine §7 最高档；模板本地同步落地〕；零代码执行面按 D40 不触发 npm test）→ [tasks/033-dwf-pilot-retrospective.md](tasks/033-dwf-pilot-retrospective.md)
- [x] T013 花木族生产任务集合（**epic 收官 2026-10-04〔立项 2026-10-01〕**：013.1 东京樱花〔花卡语言首证 + Family 复用裁定 + presetSplitsGeometry 双卡几何分源首例 + 皮 18 横纹带 + `precedents/flowering.md` 跨族索引首建〕+ 013.2 紫叶李〔彩叶 identity 首例 + 双卡语义翻转首例 + 单生朵卡〕+ 013.3 碧桃〔重瓣花语言首例 + 淡红系第三系 + 近帧仲裁纪律先例〕+ 013.4 梅花〔zigzag 强表达首例 + 皮 19 + heightDomain 前置首例〕+ 013.5 海棠花〔苹果属首例 + 团簇卡首消费 + 越带重标先例 + 对照组仲裁法〕+ 013.6 西府海棠〔粉系首例 + 色锚单源 profile 新先例 + 冠色同绿对例外〕+ 013.7 紫薇〔圆锥序卡第四式 + 六瓣皱波 + 紫端三带分立 + 前置对照组纪律〕+ 013.8 桂花〔秋花轴 + 常绿首例 + 腋生簇第四式 + 淡黄系第九点 + 香花视觉代理〕+ **013.9 族门〔七件套全 PASS——预算 48/48 + 谱系单调 + 拼图双问零新增类别 + 混植双距协调 + perf 预算账承重〔vsync 环境钳制记档〕+ 四问分流 12 项〔维持×9/上收×2/开线×1 果卡线〕+ 扩充池条件开线建议 + 排序九种〕**；测试基线 311/5205 → 收口 346 文件 6128 全绿；增补轮入口 = D33.7 用户排期〔池 §3 扩充 15 行评估完毕 + 果卡线三候选同评〕）→ [tasks/013-flowering-trees.md](tasks/013-flowering-trees.md)
  - （013.1–013.9 子任务明细见 epic 文件勾选表）

- [x] T031 树资产生产流程轻量化基建（**done 2026-09-30〔立项同日，四 Step 四会话段收口〕**：①规则修订 8 项〔D46 决策锚——轻轨规则 tree.md §1.1 + spine 恒真句 / D26·D30 修订子节 + D37 限定注 / 先验句改 Baseline / 立项差异面 ≤10 行 / 准入补 Harness / 已否决项分流（流程级 ×5 落 D46 §9 + 语义级 ×3 落 conifer.md）；012.5 承接 4 项裁定（#1/#26 维持、#8 新成员同源口径、#4 转下个触碰）〕②ConiferBaseline + Diff 生成器〔`docs/procedural-assets/baselines/` 双源三产物 + `scripts/conifer-baseline.mjs`；#19 crownProjection 槽位预留〕③共享 Harness〔`coniferFamilyHarness.ts` 族级断言面——Baseline↔代码双向对账 + 4 成员全绿 + mutation 四类必红；juniperus band 带缘实测重锁（主代理裁定）〕④族级 Visual Probe〔`docs/procedural-assets/probes/conifer/` README+9 支工具——基线帧/拼图/混植/预算/perf/密度量化双口径；旧 t012 目录 57 件冻结清单记档；冒烟 5/6 实测（perf 同构记档）〕；**门内验收 = 四件套就位零补建 ✓**；三门槛 302 份/4961 条全绿 + layers 688 + typecheck 零错 + check:tasks 56 持平；**后继 = 第五成员龙柏轻轨试点 ✅ + 事后被动成本对账 ✅ done 2026-10-01**〔三选二达成：停点 10→2（核验停点 9→0）+ 用户占用 ≈6h→1h50m（≥63% 改善）；Token 85.10M→84.49M 打平不恶化（子代理 -16.4%/主会话 +56.5% 责任再分配相抵）——报告 = `docs/process-baseline/cost-reconciliation-t0124-vs-t0126.md`，caveat 九条逐条消化〕）→ [tasks/031-process-lightweight.md](tasks/031-process-lightweight.md)

- [x] T012 针叶乔木族生产任务集合（**epic 收官 2026-09-30〔立项 2026-09-28〕**：012.1 雪松〔新 Family 首例——契约草案 + 预算锁定 + conifer 索引首建〕+ 012.2 水杉〔契约转正定稿 80 位 + 羽状第 2 叶语言〕+ 012.3 圆柏〔鳞叶第 3 叶语言 + 散生第三骨架型 + T030 试金石关闭〕+ 012.4 白皮松〔松属针束第 4 叶语言 + 白斑驳第 17 树皮 + 9 停点零返工零校准〕+ **012.5 族门〔七项全过 + 零 D31.2 修订，28 主题裁定——uv 帧域族级规范落索引 + 密度谱系定量带闭合〕**；测试基线 299 文件 4890 → T012.5 收口 299 文件全绿〔门内零代码改动〕；R3-Q1 后续执行序承接：T031 ✅ → **第五成员龙柏轻轨试点〔增补轮 2026-09-30 重开 → **012.6 done 2026-10-01 增补轮收官**：轻轨试点首例成功——四件套真实消费零补建 + 绳卡同语言第二成员零新 SDF + #19 crownProjection 口径首采落基线〔五成员升档 + Low 带重锁〕+ 密度零校准 + 增补后族级复核裁定横向对照足够〕→ 事后被动成本对账 ✅ done 2026-10-01〔报告 = `docs/process-baseline/cost-reconciliation-t0124-vs-t0126.md`——三选二达成（停点+被动时长），Token 打平记档〕**；增补轮走 D33.7）→ [tasks/012-conifer-trees.md](tasks/012-conifer-trees.md)
  - （012.1–012.5 子任务明细见 epic 文件勾选表）

- [x] T030 资产生产流程优化（**三阶段 done 2026-09-30 关闭**：阶段一 grill 框架 + 7 项实施 / 阶段二 9 项按推荐 + N4/N5 记档 / 第二轮差分 P1–P4 落盘〔累计 18 项试行〕/ **阶段三 = 012.3 试金石回访**——18 项 15 定稿 3 维持〔C7-a/tier-2/P1 无新证据〕+ D1 数据缺失维持分立派遣 + D2 夜间长尾三例升格候选 + N4 无复发 + N5 定性第三点支持 fresh+简报；定稿项 spine/tree 试行标注已清、维持项保留标注）→ [tasks/030-process-optimization.md](tasks/030-process-optimization.md)

- [x] T024 资产色卡预设（**5/5 epic 收官 2026-09-28**：024.1 契约层+缓存几何共享+ginkgo 试点 → 024.2 批一 6 树+卡 id 域 {'default','autumn'} → 024.3 批二 4 树+13 树卡集终态+Contact Sheet → 024.4 浏览器色点 UI+四放置入口 → **024.5 验收门五面全 PASS**〔契约收口/横向一致性〔干区跨卡 11/11〕/资源与性能/回归〔默认卡 13/13 跨构建逐位相等〕/冒烟六用例〕+ 附带交付：fade-out 静止冻结修复〔D45 #1：T021.3 设计缺口非 T024 回归〕+ drawCallBudget 1500→2000〔D45 #2〕+ p95/shadow 双卡包络档〔D45 #3〕，4291 全绿）→ [tasks/024-color-presets.md](tasks/024-color-presets.md)

- [x] T023 生产脊柱 spine 提取（done 2026-09-28：spine + 方法剖面两层 / D36 边界句 + D30 最低可信证据原则 D43 记档 / AGENTS 新族首例两句式同步〔P0〕/ SKILL 路由两步化 + 新 Workflow 创建纪律；layers 625 + typecheck 零错 + check:tasks 53 持平，npm test 判据不触发）→ [tasks/023-spine-extraction.md](tasks/023-spine-extraction.md)

- [x] T022 资产库清理（done 2026-09-28：浏览器一行大分类 + v1 四低模植物删除 + D42 记档；三门槛 4159 全绿）→ [tasks/022-asset-library-cleanup.md](tasks/022-asset-library-cleanup.md)

- [x] T021 LOD → Representation 运行体系重构（9/9 epic 收官 2026-09-28；D41——运行面真相源 docs/procedural-assets/representation-runtime.md）→ [tasks/021-lod-representation.md](tasks/021-lod-representation.md)
  - [x] T021.8 标定与验收门（done 2026-09-28：九项标定全维持 + T006.6 Step 3 吸收〔平移量 ≤0.42%〕+ 六面验收全 PASS + 预算四线重锁〔DC 1500 / p95 10ms / tri 12M / shadow ≤15%〕+ 收官双修复〔koe X4000 / drawCallBudget 1500〕，4243 全绿）→ [tasks/021.8-calibration-acceptance.md](tasks/021.8-calibration-acceptance.md)
  - [x] T021.7 两链接线 + 编辑态 pin（done 2026-09-24）→ [tasks/021.7-wiring-editing-pin.md](tasks/021.7-wiring-editing-pin.md)
  - （021.0–021.6 见 epic 子任务表）

- [x] T020 任务执行体系收敛（第二批：执行协议整体切换；两阶段均 done 2026-09-23——阶段一 rule 层原子切换 / 阶段二 code 面独立提交）→ [tasks/020-task-system-reform.md](tasks/020-task-system-reform.md)
  - [x] 阶段二 code 面（done 2026-09-23：共享 harness 三模块 + 39 文件去重 / O(n²) 碰撞断言收容 assetTaxonomy / 16 软跳过清除——宽读法经审核追认记档任务书）→ [tasks/020-task-system-reform.md](tasks/020-task-system-reform.md)

- [x] T018 真实程序化天空与环境光照（5/5 epic 收官 2026-09-23）→ [tasks/018-real-sky-environment.md](tasks/018-real-sky-environment.md)
  - [x] T018.5 验收门（done 2026-09-23）→ [tasks/018.5-acceptance.md](tasks/018.5-acceptance.md)
  - [x] T018.4 DEV 调参面（done 2026-09-23）→ [tasks/018.4-dev-tuning.md](tasks/018.4-dev-tuning.md)
  - [x] T018.3 预设面 + fallback（done 2026-09-23）→ [tasks/018.3-preset-fallback.md](tasks/018.3-preset-fallback.md)
  - [x] T018.2 PMREM / IBL（done 2026-09-23）→ [tasks/018.2-pmrem-ibl.md](tasks/018.2-pmrem-ibl.md)
  - [x] T018.1 Sky + Sun + Cloud Core（done 2026-09-23）→ [tasks/018.1-sky-sun-cloud-core.md](tasks/018.1-sky-sun-cloud-core.md)

- [x] T011 阔叶乔木族生产任务集合（13/13 epic 收官 2026-09-23，D33 开放式集合）→ [tasks/011-broadleaf-trees.md](tasks/011-broadleaf-trees.md)
  - [x] T011.13 族级验收门（done 2026-09-23：七项全过；族门方法首跑升格提案待用户确认）→ [tasks/011.13-acceptance.md](tasks/011.13-acceptance.md)
  - [x] T011.12 垂柳（done 2026-09-23；垂枝域应力位实证）→ [tasks/011.12-salix.md](tasks/011.12-salix.md)
  - [x] T011.11 女贞（done 2026-09-22；常绿第二例）→ [tasks/011.11-ligustrum.md](tasks/011.11-ligustrum.md)
  - [x] T011.10 白蜡树（done 2026-09-22）→ [tasks/011.10-fraxinus.md](tasks/011.10-fraxinus.md)
  - [x] T011.9 国槐（done 2026-09-22）→ [tasks/011.9-sophora.md](tasks/011.9-sophora.md)
  - [x] T011.8 重阳木（done 2026-09-22；三出复叶第二型）→ [tasks/011.8-bischofia.md](tasks/011.8-bischofia.md)
  - [x] T011.7 乌桕（done 2026-09-22）→ [tasks/011.7-triadica.md](tasks/011.7-triadica.md)
  - [x] T011.6 栾树（done 2026-09-21；复叶首例）→ [tasks/011.6-koelreuteria.md](tasks/011.6-koelreuteria.md)
  - [x] T011.5 悬铃木（done 2026-09-20；掌状裂新叶形）→ [tasks/011.5-platanus.md](tasks/011.5-platanus.md)
  - [x] T011.4 银杏（done 2026-09-20）→ [tasks/011.4-ginkgo.md](tasks/011.4-ginkgo.md)
  - [x] T011.3 榉树（done 2026-09-20；D30 增量口径首跑）→ [tasks/011.3-zelkova.md](tasks/011.3-zelkova.md)
  - [x] T011.2 香樟（done 2026-09-20；常绿第一例）→ [tasks/011.2-camphor.md](tasks/011.2-camphor.md)
  - [x] T011.1 朴树（done 2026-09-20；家族契约第一实例化）→ [tasks/011.1-celtis.md](tasks/011.1-celtis.md)

（T006/T010/T008/T009 以下为此前 Done 条目）

- [x] T006 Asset Runtime LOD（5/5 epic 收官 2026-09-19；**D41 2026-09-23 部分取代**——level 统一语义由 T021 Representation 体系接替，既有交付保留为技术基线）→ [tasks/006-lod-chunking.md](tasks/006-lod-chunking.md)
  - [x] T006.5 验收门（done 2026-09-19：双档达标 + 常量锁定）→ [tasks/006.5-acceptance.md](tasks/006.5-acceptance.md)
  - [x] T006.6 LOD 选档稳定基准（done 2026-09-23 收口：Step 1/2 done 2026-09-20〔稳定基准球〕；Step 3 迁 T021.8 承接——D41）→ [tasks/006.6-lod-reference-bounds.md](tasks/006.6-lod-reference-bounds.md)
  - [x] T006.1 LOD 公共语义层（done 2026-09-19）→ [tasks/006.1-lod-semantics.md](tasks/006.1-lod-semantics.md)
  - [x] T006.2 非植物第二资产档位验证（done 2026-09-19）→ [tasks/006.2-second-asset-levels.md](tasks/006.2-second-asset-levels.md)
  - [x] T006.3 块×档分桶+换档（done 2026-09-19）→ [tasks/006.3-chunk-lod-bucketing.md](tasks/006.3-chunk-lod-bucketing.md)
  - [x] T006.4 批次控制（done 2026-09-19）→ [tasks/006.4-batch-control.md](tasks/006.4-batch-control.md)

- [x] T010 程序化资产公共能力与规范（5/5 epic 收官 2026-09-19）→ [tasks/010-asset-capability.md](tasks/010-asset-capability.md)
  - [x] T010.5 模板固化验收门（done 2026-09-19：夏栎零回退复核全过）→ [tasks/010.5-acceptance.md](tasks/010.5-acceptance.md)
  - [x] T010.1 家族契约提炼与文件组织规范（done 2026-09-19）→ [tasks/010.1-family-contract.md](tasks/010.1-family-contract.md)
  - [x] T010.2 元数据与分类契约（done 2026-09-19）→ [tasks/010.2-metadata-taxonomy.md](tasks/010.2-metadata-taxonomy.md)
  - [x] T010.3 LOD 声明规范固化（done 2026-09-19）→ [tasks/010.3-lod-spec.md](tasks/010.3-lod-spec.md)
  - [x] T010.4 Shadow 公共能力规范 + 视觉验收 SOP（done 2026-09-19）→ [tasks/010.4-shadow-visual-sop.md](tasks/010.4-shadow-visual-sop.md)

- [x] T008 程序化树木（6/6 epic 收官 2026-09-19；树协议冻结为稳定基线）→ [tasks/008-procedural-tree.md](tasks/008-procedural-tree.md)
  - [x] T008.5 收官验收门（done 2026-09-19）→ [tasks/008.5-acceptance.md](tasks/008.5-acceptance.md)
  - [x] T008.6 夏栎视觉参考研究（done 2026-09-18；异议窗口开放见任务书处置记档）→ [tasks/008.6-plant-reference.md](tasks/008.6-plant-reference.md)
  - [x] T008.4 放置全链路集成（done 2026-09-18）→ [tasks/008.4-placement-integration.md](tasks/008.4-placement-integration.md)
  - [x] T008.3 叶/树皮材质+风动（done 2026-09-18；锚点门过）→ [tasks/008.3-leaf-shader-wind.md](tasks/008.3-leaf-shader-wind.md)
  - [x] T008.2 树几何生成器·slot-0 锚点形态（done 2026-09-17）→ [tasks/008.2-tree-geometry.md](tasks/008.2-tree-geometry.md)
  - [x] T008.1 契约增量+uTime 基建（done 2026-09-17）→ [tasks/008.1-contract-infra.md](tasks/008.1-contract-infra.md)
- [x] T009 夏栎结构真实性与生产化（7/7 epic 收官 2026-09-19）→ [tasks/009-tree-realism.md](tasks/009-tree-realism.md)
  - [x] T009.7 四类验收门（done 2026-09-19）→ [tasks/009.7-acceptance.md](tasks/009.7-acceptance.md)
  - [x] T009.5 公共 Shadow 能力（done 2026-09-19）→ [tasks/009.5-shadow-path.md](tasks/009.5-shadow-path.md)
  - [x] T009.1 枝干结构真实性（done 2026-09-18）→ [tasks/009.1-branch-structure.md](tasks/009.1-branch-structure.md)
  - [x] T009.2 夏栎叶簇生成（done 2026-09-18）→ [tasks/009.2-leaf-cluster.md](tasks/009.2-leaf-cluster.md)
  - [x] T009.3 8 槽形态向量表（done 2026-09-18；用户裁定门定稿）→ [tasks/009.3-shape-slots.md](tasks/009.3-shape-slots.md)
  - [x] T009.4 树皮近景微起伏（done 2026-09-18）→ [tasks/009.4-bark-relief.md](tasks/009.4-bark-relief.md)
  - [x] T009.6 夏栎 LOD 三档（done 2026-09-19；预算锁定）→ [tasks/009.6-lod-levels.md](tasks/009.6-lod-levels.md)
- [❄] T003 Scatter Styles（3/6；003.3 收官 2026-09-19，冻结其余——恢复入口见任务书；003.4 终态收口 2026-09-28：v1 四植物资产已删〔T022/D42〕，无返工对象）→ [tasks/003-scatter-styles.md](tasks/003-scatter-styles.md)
  - [x] T003.3 Style 配方+序列化（done 2026-09-19）→ [tasks/003.3-style-recipe.md](tasks/003.3-style-recipe.md)
  - [~] T003.4 植物资产 4 种（代码完成；资产已删 2026-09-28 T022——终态收口）→ [tasks/003.4-plant-assets.md](tasks/003.4-plant-assets.md)
  - [x] T003.2 分块实例化管线（done 2026-09-16）→ [tasks/003.2-chunk-pipeline.md](tasks/003.2-chunk-pipeline.md)
  - [x] T003.1 撒点纯函数（done 2026-09-16）→ [tasks/003.1-scatter-function.md](tasks/003.1-scatter-function.md)
- [x] T002 Procedural Assets（5/5，epic 收官 2026-09-16）→ [tasks/002-procedural-assets.md](tasks/002-procedural-assets.md)
  - [x] T002.5 验收门（done 2026-09-16）→ [tasks/002.5-acceptance.md](tasks/002.5-acceptance.md)
  - [x] T002.4 设施资产包 5 种（done 2026-09-16）→ [tasks/002.4-facility-assets.md](tasks/002.4-facility-assets.md)
  - [x] T002.3 放置+烘焙式变体（done 2026-09-16）→ [tasks/002.3-placement-variation.md](tasks/002.3-placement-variation.md)
  - [x] T002.2 资产库混排+缩略图（done 2026-09-16）→ [tasks/002.2-browser-mixing.md](tasks/002.2-browser-mixing.md)
  - [x] T002.1 注册与生成契约（done 2026-09-16）→ [tasks/002.1-asset-contract.md](tasks/002.1-asset-contract.md)

## Next

> Next 仅表示已排入路线图的后续任务，不代表执行顺序；实际启动顺序由任务文件中的依赖、当前项目状态及有效架构裁定决定（D31.8）。

- [ ] T019 颜色管线（Tone Mapping 应急出口 / ACES 素材指针——D29.3 / D39 语义保留；占位行 2026-09-23 补登，D41 会话核实此前未同步）【占位】
- [ ] T003 收官路径（冻结 2026-09-17；剩余 003.3 验收续走 / 003.5 / 003.6 / 设施返工）→ [tasks/003-scatter-styles.md](tasks/003-scatter-styles.md)
- [ ] T004 Style Gallery（0/3）→ [tasks/004-style-gallery.md](tasks/004-style-gallery.md)
- [ ] T005 Animation Pathway（0/3）→ [tasks/005-animation-pathway.md](tasks/005-animation-pathway.md)
- [ ] T007 Bake Scatter（可选；启动前 grill 拷问门见任务书）→ [tasks/007-bake-scatter.md](tasks/007-bake-scatter.md)
- [ ] T027 自然小物（**epic 收官 2026-11-05〔立项 2026-10-01 · 027.1–027.6 六成员 + 027.7 族门全 done——Done 区记档〕**：石档位裁定 = 抽象打底 + 石种变体读向；simple-asset 承载确认；砾石端 ≤6cm 归表面配方线；枯倒木/汀步/假山三例材质直复用三问范式成型〔帧域检验链三案例〕；覆位语境链五数据点集齐 + minY 六语义谱族级收口；**增补轮候选 = 太湖石条件位〔D33.7 用户排期〕**；上收线 = N1 place({preset}) 桶装配竞态〔触发 = 用户失效报告 or T003 带卡散布立项〕）→ [tasks/027-natural-props.md](tasks/027-natural-props.md)
- [ ] T028 建筑/设备（**立项 2026-10-01 · in-progress——028.1 廊架 done 2026-11-06 + 028.2 岗亭 done 2026-11-07〔Current 区进行中〕**：设备库 §2 三线承接——A 户外线由 T025 消费、B 室内线暂缓〔依赖室内场景线未立项〕、C 嵌入式点位归 T029；与 T025 域界三线判据已由 028.1 定档回写〔体量档/构件复杂度/家族契约层〕；Workflow 已裁定 architecture 剖面；规划 8 成员 + 族门〔028.9 随成员顺延〕）→ [tasks/028-buildings-equipment.md](tasks/028-buildings-equipment.md)
- [ ] T030 竹族（**立项 2026-10-01——用户指令「常见竹子和竹径、竹林背景、竹篱、点缀丛等常见」**：D33 形态域超契约立族——独秆中空有节 + 披针叶簇 + 丛生/散生双式〔植物学为禾本科草本，资产组织按生产方法聚类〕；**消费场景四式** = 竹林背景/竹径/竹篱/点缀丛——资产侧丛簇单元 + 散布侧 T003 联动记档，四式为族门必验场景；Workflow 倾向新 `bamboo` 剖面〔归首例裁定〕；**首成员书已立 [030.1 毛竹](tasks/030.1-moso.md)**，规划 6 成员〔毛竹/紫竹/孝顺竹/早园竹/佛肚竹/菲白竹〕+ 族门——候选池外选型，逐成员过 Research Gate）→ [tasks/030-bamboo.md](tasks/030-bamboo.md)
- [ ] T029 设备点位注册机制【占位·**用户裁定 2026-10-01 = 继续占位**（触发信号 = T025 设备可视层在分支线稳定合入 + 数字孪生数据面真实需求出现——届时再立项机制设计）；需求来自设备库 §2.C——约 12 类嵌入式传感/遥测点位（地磁/电气火灾抄表/光纤感温/工况/配电遥测组等）无独立几何，需设备类型注册表 + 场景挂点/标记表示（图标 billboard 或列表定位），非 *.asset.ts 几何资产线，对接数字孪生数据面】
- [ ] T017 多边形区域生成重构 · Feature Generator 体系（启动前独立拷问门 D21）【占位】

## Done

- [x] T001 Docs Bootstrap → [tasks/001-docs-bootstrap.md](tasks/001-docs-bootstrap.md)
