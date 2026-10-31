# T026 人物与车辆生产任务集合（行人/工作人员 + 园区车辆）

> 状态：**done（epic 收官 2026-10-31——026.1 轿车 done 2026-10-29 + 026.2 行人/工作人员 done 2026-10-30 + 026.3 车辆批二 done 2026-10-30 + 026.4 自行车 done 2026-10-31 + 026.5 族门 done 2026-10-31〔七件套全 PASS + 承接 A–C 全量裁定〕；测试基线 470 文件 8814 全绿；增补轮候选 = D33.7 用户排期〔电动自行车 bicycle 第二消费者 ∥ 骑行者组合 PeopleShapeProfile 姿态位〕）** ｜ 前置：T024 色卡 ✅（车辆复用 preset 车身色——立项必答 2 的消费基座）/ T021 表示链 ✅ ｜ 候选面：行人/工作人员（少量高复用姿态变体）+ 轿车/SUV/接驳车/货车/自行车（少量高复用外形变体）——本域无植物志式池，**逐资产立项过 Research Gate + Family 判定（TASKS 占位行原注，D37）** ｜ Workflow：**已裁定——车辆域 = `vehicle` 剖面〔026.1 首例 2026-10-29 创建〕+ 人物域 = `people` 剖面〔026.2 首例 2026-10-30 创建：契约层需求〔人体比例/分件/姿态参数位〕+ 姿态变体轴 + 尺度横照承重——simple-asset 分裂信号，真实消费者触发 D43〕** ｜ 裁定真相源：D26 / D30+D43 / D44 / D50。
>
> 本文件口径（D24/D36 瘦身）：只维护族级规则、成员清单、勾选表与族门口径。

## Goal

人物与车辆资产域从零建立：园区语境的静态人物（行人/工作人员——少量姿态变体高复用）与车辆（轿车/SUV/接驳车/货车/自行车——少量外形变体高复用，车身色复用 preset 色卡）。目标不是个体真实人像，是**中距可辨的园区人群/车流语义填充**。

## 立项必答与待裁决位（≤10 行）

1. **resolvePoolKey 扩展（TASKS 占位行立项必答承接——首例前必须收口）**：车辆「有卡无形态族」（preset 车身色 × 单一几何）超出当前 pool key 语义——扩展设计归本 epic 首个色卡消费子任务的 Step 1，记 DECISIONS 留痕。**已收口 2026-10-29（026.1——D50：零扩展裁定，「有卡无形态族」正式语义 = shapeFamily size:1 单槽声明闸门，锥/伞/轿车三消费者同构；立项预判「超出 pool key 语义」修正为「未识别锥先例标准解」）**。
2. **人物形态域判定（归首成员裁定）**：静态低模姿态（billboard 化风险裁定）vs 可动 rig——动画联动 T005（冻结），**静态版先行**（沿 T025 道闸同口径：静态先行不丢动画位声明）。
3. **车辆族 Family 判定（归首成员，D37 六步）**：轿车/SUV/接驳车/货车共享车身契约候选（轮组/底盘/车壳参数位）——单样本不预建。
4. **人形/车辆 Research Gate 档位（归首成员判定）**：车型比例/尺寸硬数值需溯源（真实车型域调研）；人物以通用比例为准（Gate 强度首例裁定留痕）。
5. **taxonomy family 扩展**：`people` / `vehicle` 等值按 metadata-taxonomy §7 消费者证据先行扩展，不预防性建值。
6. **自行车架停放姿态联动在档**（T025.2 批 B 记档）：自行车资产立项时与既有自行车架的姿态匹配消费。
7. **人车与散布**：人群/车流为散布候选消费者——静态单资产先行，散布消费归 T003 恢复后承接。

## 成员清单与增补规则（D33 · 当前成员唯一维护点）

| # | 成员 | 子任务 | 资产入口 | Spec | 状态 |
|---|------|--------|----------|------|------|
| 1 | 轿车（中型三厢 + 车身色卡组） | 026.1 | `asset_sedan`（+ `vehicle/vehicleShapeProfile` 契约草案） | `docs/research/sedan-reference.md` @1.0 | **done 2026-10-29（车辆域首例：vehicle Workflow 首例消费者〔新剖面由本任务触发创建〕+ resolvePoolKey 必答收口 = D50 零扩展〔size:1 闸门第三消费者〕+ automobile family 首例 + 六卡车身色链；三门槛 464 文件 8749 全绿）** → [026.1-sedan.md](026.1-sedan.md) |
| 2 | 行人/工作人员（双身份姿态变体组） | 026.2 | `asset_people_standing` / `asset_people_walking` / `asset_people_worker`（+ `people/peopleShapeProfile` 契约草案） | `docs/research/pedestrian-reference.md` @1.0 | **done 2026-10-30（人物域首例：people Workflow 首例消费者〔新剖面由本任务触发创建〕+ 双轴变体首证〔姿态/身份 = 多 id ∥ 服装色 = preset 卡——size:1 闸门第四消费者 D50〕+ PeopleShapeProfile 契约草案 32 字段 + taxonomy people family 首例值〔character 大类零扩〕+ 人 = 园区尺度锚；三门槛 465 文件 8774 全绿）** → [026.2-pedestrian.md](026.2-pedestrian.md) |
| 3 | 车辆批二（SUV/接驳车/货车） | 026.3 | `asset_suv` / `asset_shuttle` / `asset_truck`（+ `vehicle/vehicleLoft` 共享工具 + `tests/support/procedural-vehicle/vehicleFamilyHarness.ts` Phase H） | `docs/research/vehicle-batch2-reference.md` @1.0 | **done 2026-10-30（车辆批二：**VehicleShapeProfile 27 字段契约转正定稿**〔D37 六步第 6 步——27/27 家族共性、零结构改动零增档、谱位注释记档〕+ vehicleFamilyHarness 第二/三/四消费者〔D49 #2 前置门解除〕+ size:1 闸门第五/六/七消费者〔D50〕+ S-1 透窗座椅遮挡缺陷「裁定→修复→复证」闭环；三门槛 469 文件 8805 全绿）** → [026.3-vehicle-batch2.md](026.3-vehicle-batch2.md) |
| 4 | 自行车 | [026.4](026.4-bicycle.md) | `asset_bicycle` | `docs/research/bicycle-reference.md` @1.0 | **done 2026-10-31（契约定稿后首个纯消费新成员·单会话全链〔D47〕+ S-2 修复恢复轮：零契约层〔不建 BicycleShapeProfile〕+ bicycle family 首例值〔vehicle 大类零扩〕+ 六卡车架色〔size:1 闸门第八消费者 D50〕+ **S-2 环面胎修复闭环**〔辐条轮读向兑现——空腔 bg 0%→74.7%/91.3% + 10 角带节距 36.4° 结构判据 + VLM 双帧终审〕+ bike_rack 尺寸兼容联动承重 + harness 族界首例〔鸭子类型 8/9，⑧ 显式跳过记档〕+ 几何 API 反查调研新方法；2228 tri；三门槛 470 文件 8814 全绿）** → [026.4-bicycle.md](026.4-bicycle.md) |
| — | 族门 | [026.5](026.5-acceptance.md) | —（验收门，非资产生产） | —（spine §5 七件套 + family-specific 两项） | **done 2026-10-31（七件套全 PASS：预算全表 40/40 + meta/同构/非空/单档四断言 + 尺度谱单调连续 ±3.1% + 拼图双问主代理亲判成立 + 色卡链横向〔车变轮不变/车变厢不变/工装恒反光条三同则定量承证〕+ 人车树设施混植五倍尺度谱无漂出 + perf 预算账 dc 1.1%/tri 22% 逐位对账 + 承接 A–C 全量裁定〔维持 ×11 + 确认 ×2 + 上收 ×1 + 暂缓 ×1——零修复零阻塞〕；三门槛 src/tests 零改动 + layers 1031 + typecheck 零错 + check:tasks 通过）→ [026.5-acceptance.md](026.5-acceptance.md) |

- 后续成员任务书于各自动工会话立项（D16 会话粒度），本表为选型排布记档。

## Requirements（族级口径）

- 逐资产 Research Gate 留痕（D26）+ presets 出生即带（D44——车辆车身色卡为首个「有卡无形态族」消费者）。
- 视觉验收分层（D30/D43）：首例按所属 Workflow 首例验收深度；族门在 epic 末。
- 人车混植场景的尺度对照（与既有树族/设施同场——人=尺度锚）。

## Scope

- 每成员一组：几何/材质模块 + 资产入口 + Spec + 新测试；族级共享面增行沿惯例；resolvePoolKey 扩展触碰公共面时走三门槛全量回归（D31 公共能力口径）。

## Acceptance（族门骨架——epic 末编号顺延）

七项骨架 = spine §5；本域 family-specific：车身色卡链横向（同车多色）+ 人车与树/设施混植尺度横照。

## 完成记录

- 026.1 轿车 done 2026-10-29（车辆域首例——详见 [026.1-sedan.md](026.1-sedan.md) 完成记录）。
- 026.2 行人/工作人员 done 2026-10-30（人物域首例——详见 [026.2-pedestrian.md](026.2-pedestrian.md) 完成记录；凌晨定时任务「继续当前任务进度」触发单会话全链 D47）。
- 026.3 车辆批二 done 2026-10-30（**VehicleShapeProfile 27 字段契约转正定稿**〔D37 六步第 6 步收口〕+ vehicleFamilyHarness 第二/三/四消费者——详见 [026.3-vehicle-batch2.md](026.3-vehicle-batch2.md) 完成记录；单会话全链 D47 + 「重验+补缺」恢复轮）。
- 026.4 自行车 done 2026-10-31（契约定稿后首个纯消费新成员——零契约层 + bicycle family 首例 + S-2 环面胎修复闭环 + bike_rack 联动承重 + harness 族界首例——详见 [026.4-bicycle.md](026.4-bicycle.md) 完成记录；单会话全链 D47 + 「重验+补缺」恢复轮）。
- 026.5 族门 done 2026-10-31（七件套全 PASS + 承接 A–C 全量裁定——详见 [026.5-acceptance.md](026.5-acceptance.md) 完成记录；**T026 epic 收官**——双取证代理并行 + 判读双问主代理亲判）。
- （立项 2026-10-01——用户指令五 epic 批量立项；epic 收官 2026-10-31）
