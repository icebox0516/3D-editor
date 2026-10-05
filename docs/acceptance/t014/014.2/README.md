# T014.2 海桐 取证与判定（014.2 · 契约转正例）

> 会话轨迹：2026-10-05 16:30 触发会话 Step 0–3c 全链（含 18:04 配额中断——3a 收口轮四项已落地验证）→ 22:30 触发会话 Step 4 判读 + 收口。

## Step 4 视觉验证判定表（2026-10-05 终判）

| 判定项 | 结果 | 证据 |
|---|---|---|
| **身份判定·多干丛生 + 近地面密生** | **PASS**〔经对照组仲裁〕 | baseline.png 单帧远程判读 FAIL（裸腿/透空<30%）**被三路证据推翻**（013.7 仲裁纪律第四战）：①同协议同 prompt 对像素更疏的已验收 euonymus 对照帧判「~85% 密实 PASS」（control-euonymus-baseline.png）——判读自相矛盾；②同资产同距 cards-8m.png 左株（default）判「叶幕连续密实 ~85% PASS」；③逐高度段暗物质对比两丛结构等价（上段 10.9% vs 6.6% / 中下段同档）+ 像素差分 0.62% ≥ euonymus 验收态 0.49%。近距帧「大叶明显大于小叶灌木」大叶种读向成立 |
| **身份判定·深绿革质光亮** | **PASS** | cards/near 判读 + greenMean g−r 27.9（叶锚 0x31623e 方向一致）；单帧「偏灰浅绿」读向属同次矛盾判读一并推翻 |
| **身份判定·圆头丛生轮廓** | **PASS** | cards 帧（宣城「圆形」树冠读向） |
| **blossom 花相（族内首例观花常绿灌木）** | **PASS** | baseline-blossom.png——深绿冠面浅色花簇点缀可辨 + 顶生分布 + 白/乳黄系 + 中距身份成立；cards 中株 vs 左株花期分化清晰 |
| **variegata 银边** | **PASS** | baseline-variegata.png + cards 右株——灰绿/银绿观感与 default 纯深绿清晰区分 |
| **近距叶语言** | **PASS** | near-2m.png——倒卵形大叶轮廓清晰可读 + 先端圆钝 + 大叶种读向（微凹亚像素档归 SDF 注释记档） |
| **LOD 档间连续** | **PASS** | levels.png + 测试锁（Mid \|Δ\|≤0.05 / Low \|Δh\|≤0.10；blossom Low 与 default 逐位恒等——远距花相亚像素省略记档） |
| **8 槽形态向量** | **PASS** | slots.png——体量三段 + 宽端冠形 + 疏密 + 偏丛差量可读 |
| **canopy 产品路径** | **PASS** | canopy-far.png @80m vs canopy-empty 直接差分 0.31% 可见 + distribution canopy 桶 = 1 |
| **canopy 代理字节连续** | **PASS** | broadleafCanopyProxy 测试 8/8（28 树种含 shrub 第二例簇场散列重建分支） |
| **缺陷扫描** | **PASS** | 四帧零缺陷类别命中（矩形面片/条纹/重复图案/纸片感/悬浮碎片） |
| **console 口径** | **PASS** | 四段（加载/双卡+variegata/转台/卸载）零错误零警告（run-log console 空） |
| **对照组参照** | 已消费 | control-euonymus-baseline.png（族内已验收资产同档 M8——本轮仲裁承重消费） |

## 像素量化（coverage-pittosporum.mjs——014.1 同法派生）

| 帧 | 物质像 | 绿支 % | 绿支均值 RGB | g−r |
|---|---|---|---|---|
| default 8m | 3528 | 24.2 | (84, 111, 94) | 27.9 |
| blossom 8m | 4235 | 18.3 | (123, 148, 133) | 25.8 |
| variegata 8m | 3532 | 23.2 | (86, 114, 97) | 27.5 |
| cards 8m（三株） | 10880 | 26.1 | (95, 122, 105) | 26.6 |
| canopy 80m | 5920 | 1.5 | (108, 132, 104) | 23.3 |

> 灌木族覆盖口径第二数据点（blossom 白簇支 = 新增口径位——绿支下降 6pt + 掩膜提亮即花相信号；族带待族门定档）。

## 判读纪律记档（对照组仲裁第四战——013.7 纪律再验证）

单株 M8 基线帧的远程判读出现「同资产多帧矛盾 + 对照组反向矛盾」型伪缺陷（单帧 FAIL vs cards/near/对照全 PASS）——**对照组前置纪律有效拦截**：凡单帧身份判读 FAIL，必须先打同档对照组 + 同资产多帧交叉，三路矛盾即推翻。教训上收 precedents/shrub.md 判读纪律节。

## 帧清单与工具

empty / baseline / baseline-blossom / baseline-variegata / cards-8m（三卡）/ slots / levels / near-2m / canopy-empty + canopy-far（80m 产品路径）/ control-euonymus-baseline（对照仲裁承重帧）。tools：cdp.mjs / t0142-visual.mjs / coverage-pittosporum.mjs / t0142-run-log.json + coverage-\*.json ×5。
