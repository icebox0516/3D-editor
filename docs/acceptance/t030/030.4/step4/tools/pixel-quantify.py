# T030.4 Step 4 像素量化（030.3 step4/tools/pixel-quantify.py 派生——帧对换早园竹 030.4
# step4 集：A retake vs 3c / B 冻结二连拍 / C 重挂载对 / D 风动三对 / E 竹径列植×3 机位 vs 空参照
# / F 园区背景密植带×2 机位 vs 空参照）
# 用法：python -I pixel-quantify.py <dir>  （dir = docs/acceptance/t030/030.4）
# 输出：stdout 人读摘要 + step4/tools/pixel-quantify.result.json（README 判读表数据源）
import json, sys, os
from PIL import Image

def load(p):
    im = Image.open(p).convert('RGB')
    return im, im.load(), im.size

def diff_pair(a_path, b_path):
    a, ap, size = load(a_path)
    b, bp, _ = load(b_path)
    w, h = size
    minx, miny, maxx, maxy = None, None, None, None
    n = 0
    # x 直方图（64px 桶）——差异归因（右缘天空带/UI 区/视口区）不依赖矩形硬编码
    xhist = [0] * ((w // 64) + 1)
    for y in range(h):
        for x in range(w):
            pa, pb = ap[x, y], bp[x, y]
            if pa != pb:
                n += 1
                xhist[x // 64] += 1
                if minx is None or x < minx: minx = x
                if maxx is None or x > maxx: maxx = x
                if miny is None or y < miny: miny = y
                if maxy is None or y > maxy: maxy = y
    return {
        'diffPixels': n,
        'total': w * h,
        'bbox': [minx, miny, maxx, maxy] if n else None,
        'xHistBuckets64': {f'x{i*64}-{i*64+63}': v for i, v in enumerate(xhist) if v},
    }

def luma_stats(path):
    im, _, (w, h) = load(path)
    # 视口中心裁剪（中央 60%）与全图两口径——lum 均值/灰均值
    out = {}
    for name, box in [('full', (0, 0, w, h)), ('center60', (int(w*0.2), int(h*0.2), int(w*0.8), int(h*0.8)))]:
        crop = im.crop(box)
        px = list(crop.getdata())
        n = len(px)
        lum = sum(0.299*r + 0.587*g + 0.114*b for r, g, b in px) / n
        grey = sum((r + g + b) / 3 for r, g, b in px) / n
        out[name] = {'lum': round(lum, 3), 'greyMean': round(grey, 3)}
    return out

def main(root):
    s4 = os.path.join(root, 'step4', 'frames')
    s3c = os.path.join(root, '_step3c', 'frames')
    pairs = {
        'A-baseline-retake-vs-3c-baseline': (os.path.join(s4, '4-baseline-retake.png'), os.path.join(s3c, '3c-baseline-default.png')),
        'B-frozen-a-vs-b': (os.path.join(s4, '4-frozen-a.png'), os.path.join(s4, '4-frozen-b.png')),
        'C-det-a-vs-b': (os.path.join(s4, '4-det-a.png'), os.path.join(s4, '4-det-b.png')),
        'C-det-a-vs-retake': (os.path.join(s4, '4-det-a.png'), os.path.join(s4, '4-baseline-retake.png')),
        'D-wind-t1-vs-t2': (os.path.join(s4, '4-wind-t1.png'), os.path.join(s4, '4-wind-t2.png')),
        'D-wind-t2-vs-t3': (os.path.join(s4, '4-wind-t2.png'), os.path.join(s4, '4-wind-t3.png')),
        'D-wind-t1-vs-t3': (os.path.join(s4, '4-wind-t1.png'), os.path.join(s4, '4-wind-t3.png')),
        'E-path-az90-vs-empty': (os.path.join(s4, '4-path-14m-az90.png'), os.path.join(s4, '4-path-empty-az90.png')),
        'E-path-az0-vs-empty': (os.path.join(s4, '4-path-14m-az0.png'), os.path.join(s4, '4-path-empty-az0.png')),
        'E-path-az45-vs-empty': (os.path.join(s4, '4-path-14m-az45.png'), os.path.join(s4, '4-path-empty-az45.png')),
        'F-grove-az90-vs-empty': (os.path.join(s4, '4-grove-14m-az90.png'), os.path.join(s4, '4-grove-empty-az90.png')),
        'F-grove-az0-vs-empty': (os.path.join(s4, '4-grove-14m-az0.png'), os.path.join(s4, '4-grove-empty-az0.png')),
    }
    result = {'pairs': {}, 'luma': {}}
    for name, (a, b) in pairs.items():
        result['pairs'][name] = diff_pair(a, b)
        print(f"{name}: diff={result['pairs'][name]['diffPixels']}px / {result['pairs'][name]['total']}  bbox={result['pairs'][name]['bbox']}")
        if result['pairs'][name]['xHistBuckets64']:
            print(f"   xHist: {result['pairs'][name]['xHistBuckets64']}")
    for name, p in [
        ('4-baseline-retake', os.path.join(s4, '4-baseline-retake.png')),
        ('4-baseline-powder', os.path.join(s4, '4-baseline-powder.png')),
        ('3c-baseline-default', os.path.join(s3c, '3c-baseline-default.png')),
        ('3c-baseline-powder', os.path.join(s3c, '3c-baseline-powder.png')),
    ]:
        result['luma'][name] = luma_stats(p)
        print(f"luma {name}: {result['luma'][name]}")
    outp = os.path.join(root, 'step4', 'tools', 'pixel-quantify.result.json')
    with open(outp, 'w', encoding='utf-8') as f:
        json.dump(result, f, ensure_ascii=False, indent=2)
    print('written:', outp)

if __name__ == '__main__':
    main(sys.argv[1])
