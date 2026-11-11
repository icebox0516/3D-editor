# T030.3 Step 4 A 对差异归因可视化（retake vs 3c-baseline-default——030.2 darkmap 同型派生：
# 差异像素红标 + y 直方图 + 分区计数；判定分散差异 = 网格线亚像素抖动 or 丛体/阴影区）
# 用法：python -I diff-map-A.py
import json, os
from PIL import Image

ROOT = r'D:\3D-editor\docs\acceptance\t030\030.3'
A = os.path.join(ROOT, 'step4', 'frames', '4-baseline-retake.png')
B = os.path.join(ROOT, '_step3c', 'frames', '3c-baseline-default.png')
OUT = os.path.join(ROOT, 'step4', 'frames', 'crops', '4-retake-vs-3c-diffmap.png')

a = Image.open(A).convert('RGB'); ap = a.load()
b = Image.open(B).convert('RGB'); bp = b.load()
w, h = a.size
canvas = Image.new('RGB', (w, h), (16, 16, 16)); cp = canvas.load()

yhist = [0] * ((h // 64) + 1)
clump = 0; outside = 0
outside_pts = []
for y in range(h):
    for x in range(w):
        if ap[x, y] != bp[x, y]:
            yhist[y // 64] += 1
            inClumpX = 832 <= x <= 1087
            if inClumpX:
                clump += 1; cp[x, y] = (255, 80, 80)
            else:
                outside += 1; cp[x, y] = (255, 220, 60)
                if len(outside_pts) < 4000:
                    outside_pts.append((x, y))
os.makedirs(os.path.dirname(OUT), exist_ok=True)
canvas.save(OUT)
print('clump(x832-1087):', clump, ' outside:', outside)
print('yHist64:', {f'y{i*64}-{i*64+63}': v for i, v in enumerate(yhist) if v})
# 外区差异像素的 y 分布（区分：地面网格区 y>600 vs 天空区 y<220）
sky = sum(1 for _, y in outside_pts if y < 220)
gnd = sum(1 for _, y in outside_pts if y >= 600)
mid = len(outside_pts) - sky - gnd
print(f'outside sample(≤4000): sky(y<220)={sky} ground(y>=600)={gnd} mid={mid}')
