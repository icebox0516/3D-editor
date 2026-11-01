# T027.4 枯倒木 · [1308] 恢复轮简报（2026-11-01 18:29 落盘）

> **⚠ 20:55 恢复轮状态记档（21:30 追加）——双链路冲突与交棒**：恢复自动化触发时发现**并行执行者已在推进同一链路**（Spec 20:34 落盘〔含其自填终审〕→ 并行 Step 1 21:14–21:17 修复 → Step 2 配方已写入 facilityMaterials.ts〔deadwood-bark-decayed 新键 + stump-bark/stump-face 直复用〕）。本自动化 Step 1 派遣与并行执行者发生过**同文件双派遣冲突**（Step 1 代理报告：双方诊断一致、并行版修复为准、重验 30/30 绿零分歧——见其偏离记档 1）。处置：**本自动化按自带防重复纪律停止后续派遣、交棒并行执行者**。交棒时只读核验：定向测试 deadwood+facilityMaterials 78/78 绿 + typecheck 零错 + 21:21–21:29 文件静默无进程（并行 Step 2 真实编译/browser 取证未见——属其未完成面）。**后续恢复者注意**：接手前先以 `git log`/完成记录/文件静默窗口判定并行链路是否已收口或停滞；Step 0/1/2(配方面) 交付物在盘可信（本轮全量重验过），剩余面 = Step 2 真实编译取证 → Step 3 接线 → Step 4 视觉验收 → 收口。

> 用途：配额阻塞期主代理派遣简报落盘（spine §1 恒真规则）。恢复轮（automation-51b66e55，20:55 触发，或用户手动「继续」）按本文件执行；与任务书冲突时以任务书为准。已交付物：任务书 + epic/TASKS 登记（18:2x 轮）——**Spec 及之后全部未开始**。

## 全链执行序（D47 连续至收口）

### Step 0 Research（通用子代理 · asset-research）

- 技能：`D:\3D-editor\.zcode\skills\asset-research\SKILL.md`（full-read）
- 任务书 §Research Gate/§重点调研面/§待裁决位（point-read）
- 格式先例：`docs/research/field-rock-reference.md` @1.0（骨架照抄：消费摘要 + 硬数值锚表 + 来源表 + 照片明细 + 终审占位）
- 豁免面引用：`docs/research/tree-stump-reference.md`（stump 材质相/腐朽相链——承接不重研）
- 输出：`docs/research/deadwood-reference.md` @1.0 待终审
- 通道：WebSearch 试一次（11-04 重置前预期不可用）→ 搜狗/360 SERP + curl 直拉 + 360 图搜 JSON API；暂存 screenshots/ref-tmp/dw027 收尾清理
- **主代理轻量终审**：承重锚独立重拉逐位比对（curl，不抄调研稿）+ 终审记录回填 + 状态行改「终审 PASS」；裁决位 1（枯枝簇归宿）/3（苔覆位语境）结论确认

### Step 1 几何（procedural-asset-agent）

- read-set 解析：simple-asset.md §Step 1 + §3 ｜ organization.md §2–2.2/§4 ｜ lod-spec.md §2.2/§7 ｜ 直接先例 full-read：`asset_tree_stump.asset.ts`（木本残体最近先例——皮/断面/埋深）+ `asset_field_rock.asset.ts`（散布件先例——槽带间隙测试锁/性能位）｜ 测试组织先例：`tests/runtime/procedural/assets/asset_tree_stump.test.ts` ｜ 任务书 full ｜ Spec 消费摘要 point-read
- 交付：`src/runtime/procedural/assets/asset_deadwood.asset.ts` + `tests/runtime/procedural/assets/asset_deadwood.test.ts`
- 要点：taxonomy nature/natural-prop（零扩）｜ size:N 按证据（槽差异轴 = 形态类 × 径级 × 腐朽度）｜ 面数线 ≤1500/槽、材质组数最简恒定 ｜ 躺卧接触语义 = 第四种 minY 语义（长轴贴地/微陷——与竖埋/比值带差异记模块头）｜ 与 tree_stump 域界记档（裁决位 7）｜ 不碰共享锁表
- 验证：定向 vitest + typecheck

### Step 2 材质（park-shader-agent）

- read-set：simple-asset.md §Step 2 ｜ facilityMaterials.ts + facilityGlsl.ts full ｜ facilityMaterials.test.ts full ｜ 本资产 full ｜ 任务书裁决位 3/4 ｜ Spec 材质相
- 核心裁决：**stump-bark/-decayed/-face 全承接评估**——苔覆位语境判据（027.3 precedents 先例：语境不同即新键——树桩侧面带 vs 倒木上面+全周〔按 Spec 证据〕）；零新配方成立 = 域内首例记档
- 真实编译硬门槛：console 零错误零警告（vite localhost 勿 127.0.0.1；cdp.mjs api 形状；setPointerCapture 伪影排除）+ 进程清理

### Step 3 接线（主代理机械面——本会话 027.3 同型六处）

1. `tests/runtime/procedural/assets/assetTaxonomy.test.ts`：EXPECTED_TAXONOMY 追加 `asset_deadwood` 行（时序排在 asset_field_rock 行后）
2. `tests/runtime/procedural/assets/assetColorPresets.test.ts`：EXPECTED_PRESETS 加行 + 标题计数 77→78
3. `tests/app/bootstrap.test.ts`：幂等清单插行——字典序 **asset_cctv_camera < asset_deadwood < asset_ev_charger**（c < d < e）
4. `tests/app/phase1.acceptance.test.ts`：计数 77→78（+ 注释前缀）+ 全量 id 清单同位插行（cctv_camera 与 ev_charger 之间）
5. `docs/procedural-assets/metadata-taxonomy.md`：§3 nature 计数 3→4 ｜ §4 natural-prop 行追加第四消费者 + 近期消费者去 027.4 ｜ §5 资产行（heightRange/triangleCount 按实测）
6. `docs/procedural-assets/precedents/simple-asset.md`：域段第四行 + 配方谱系（零新配方则谱系数不变、记全承接首例注）+ 结构先例 + 导航

### Step 4 视觉验收（取证代理 + 主代理终审）

- 判定表：身份 ×N 槽（躺卧姿态/断口/皮周向/腐朽读向）+ Contact Sheet + **与 tree_stump 域界并置帧**（竖桩 vs 躺倒——族门预埋验收位）+ 苔覆位证据帧（v 向扫描沿 027.3 范式）+ 尺度横照（人锚 + 树石木野组景）+ tri/dc 对账 + UI 冒烟 + console 多批
- 环境知识：view+Home 机位协议（027.2 O-1）/ 像素反馈自愈闭环（027.3 O-1 兜底法）/ LOD 超远剔除留意（027.3 O-2）/ 金丝雀先行
- 主代理终审：关键帧亲判（VLM CDN 1210 偶发由像素证据补承证——027.1/027.3 既例）+ 至少一项独立像素复核

### 收口

- 四门槛：npm test 全量（基线 473 文件 8896）+ check:layers（基线 1037）+ typecheck + check:tasks
- 同步：TASKS Current 027.4 勾 done ｜ PROGRESS（基线行/当前任务/最近任务/下一步——下一候选 027.5 汀步石）｜ epic 勾选表 + 完成记录 ｜ 027.4 任务书完成记录回填
- commit（T027.x 消息风格）+ 进程零残留复核（端口 5173/5293/9345 类 + ref-tmp dw027）

## 中断处置

再次撞 [1308]：盘点在盘产物（git status --porcelain + 目标目录）→ 任务书/本文件记中断点 → 不重排自动化（用户「继续」恢复）；恢复轮对已交付物全量重验（spine「中断即未验证」）。
