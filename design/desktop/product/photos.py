"""Чистые фото для страницы товара: убирает рекламный текст с инфографики сайта (сам снимок не меняется)
   и кладёт всё на один ровный фон #E4E9F7 (--pd-photo в product.css).
   Запуск: python3 design/desktop/product/photos.py"""
import pathlib
import numpy as np
from PIL import Image
from scipy import ndimage as nd
I = pathlib.Path(__file__).parent / 'img'
BG = (228, 233, 247)

def clean(name):
    """оставить только самый большой предмет (человек с подушкой), остальное залить фоном"""
    im = Image.open(I / f'{name}.webp').convert('RGB'); a = np.asarray(im).astype(int)
    m = np.abs(a - BG).max(2) > 9
    lab, n = nd.label(nd.binary_opening(m, iterations=1))
    size = nd.sum(m, lab, range(1, n + 1)); keep = lab == 1 + int(np.argmax(size))
    keep = nd.binary_dilation(nd.binary_fill_holes(keep), iterations=3)
    al = nd.gaussian_filter(keep.astype(float), .8)[..., None]
    out = Image.fromarray((a * al + np.array(BG) * (1 - al)).round().astype('uint8'))
    ys, xs = np.where(keep); return out, (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)

def frame(name, out, w, h, fill=.92, right=False):
    """человек в кадре w×h: стоит на нижнем краю, по центру или у правого края"""
    im, b = clean(name); c = im.crop(b); k = h * fill / c.height
    c = c.resize((round(c.width * k), round(c.height * k)), Image.LANCZOS)
    f = Image.new('RGB', (w, h), BG); f.paste(c, (w - c.width if right else (w - c.width) // 2, max(h - c.height, round(h * .06))))
    f.save(I / out, quality=88, method=6)

def item(name, out, w, h, k=.86):
    im, b = clean(name); c = im.crop(b); r = min(w * k / c.width, h * k / c.height)
    c = c.resize((round(c.width * r), round(c.height * r)), Image.LANCZOS)
    f = Image.new('RGB', (w, h), BG); f.paste(c, ((w - c.width) // 2, (h - c.height) // 2)); f.save(I / out, quality=90, method=6)

for s in ('32', '4050', '6040', '5070', '40160'):
    item(f'{s}-1', f'{s}-a.webp', 1240, 1000, 1 if s == '5070' else .86)  # главное фото 5:4; 50×70 в исходнике обрезана по бокам, ставим от края до края
    im, b = clean(f'{s}-1'); im.crop(b).save(I / f'{s}-cut.webp', quality=90, method=6)  # для сравнения размеров
    if s != '40160':
        frame(f'{s}-4', f'{s}-b.webp', 1240, 1000, 1.3 if s == '32' else .94, right=s == '32')
        if s != '32': frame(f'{s}-5', f'{s}-c.webp', 1240, 1000, .9, right=True)
