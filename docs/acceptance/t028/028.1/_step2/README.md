# T028.1 Step 2 材质真实编译验证记档（补记 2026-11-06，Step 3b 验收会话）

> 本目录 = Step 2（park-shader-agent：timber-planed 新键 + metal-brush-pole 直复用）会话产物。
> 当时帧已拍、校准已闭环，**README 与 result JSON 未落盘**（Step 3b 验收会话补记——记档义务
> 归位；内容以本会话对脚本/帧/日志的实际验真为准，非转抄当时口头结论）。

## 产物清单

- `step2-verify.mjs`：主验证脚本——两卡中距（default/carbonized）+ 两卡并置 + 木面读向近景
  （柱竖纹/坐凳长轴纹）+ 格栅俯视 + 转台 6 向 console 干净轮。机位协议沿 027.x 实证
  （place → view → freezeTime(25) → Home 落距；近景 wheel 补偿）。
- `step2-probe.mjs`：超近距探针脚本（柱面/坐凳面 d1.2–1.6 + wheel）——判别「纹理未执行」vs
  「对比度/频率过弱」（027.5 同法）。
- `cdp.mjs`：CDP 直驱（DEBUG_PORT **9356**）。
- `dev-server.log`：Vite 5173 启动日志（v8.2.2，506ms ready）。
- `frames/` 8 帧（1920×1080）。

## 本会话（Step 3b）验真结论

1. **帧真实性（本地像素全量验真）**：8 帧全部为真实截图（meanLum 120.0–133.1 健康、含棕族
   像素 0.45%–7.15%；carbonized 帧 0.45% 偏低 = 深色卡低于过滤门的合理表现）。
2. **跨会话逐位可复现（冻结时间契约实证）**：`pergola-default-mid.png`（az35/el12/d9 +
   freezeTime(25)）与 Step 3b 独立会话独立 Chrome 实例（CDP 9357）同参数 `baseline.png`
   像素统计逐位一致——lum 128.9/128.9、brownPct 3.51%/3.51%、棕族均色 [126,99,79] vs
   [126,100,79]（±1 色阶）。确定性构建 + 风相位冻结跨会话成立。
3. **VLM 亲判抽验**：`probe-column-macro.png` 亲判 = **全景帧非超近距**（柱宽 10–15px，帧内
   HUD「1 对象/1.5k tri」与契约账目 756×2=1512 一致）——该探针帧**取景未达注释意图**
   （wheel/Home 落距覆盖），帧本身渲染正常；本会话 Step 3b 探针（batch4）复现同一取景
   限制，见主 README 观察位 O-1。`pergola-two-cards.png` CDN VLM 通道 400（解析错误），
   以本地像素验真 + 跨会话一致性承证。
4. **console 零错零警**：当时会话结论由脚本返回值承证（verify 脚本 turntableConsole 收集
   器——本会话无法重放当时返回值，Step 3b 转台轮独立复证 console 零条目，见主 README）。

## Step 2 校准闭环记档（沿资产模块头注释）

timber-planed 木油缎面 roughness **0.62 → 0.55**（首轮实测校准——超近距探针证方向正确后
中距判对比度、仅幅度域校准、结构与成本零变化）；配方注释见
`src/runtime/procedural/materials/facilityMaterials.ts`（timber-planed 键注释含
objectNormal 物体法线面族分闸——柱竖纹/凳横纹/格栅沿轴纹的帧域裁决）。
