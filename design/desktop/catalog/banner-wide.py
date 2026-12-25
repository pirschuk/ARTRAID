#!/usr/bin/env python3
"""Узкие по высоте версии баннера 1+1 для карусели десктопа из тех же элементов, что в banner-rating.svg (720×300):
banner-rating-wide.svg 996×200 (от 1000 px, по макету Pixso: плашка, логотип с текстом, снежинки, без фото)
banner-rating-mid.svg 660×160 (планшет) и banner-rating-phone.svg 720×300 (телефон): те же элементы, текст крупнее, чтобы читался."""
import re, pathlib
ph = pathlib.Path(__file__).parent / '../../catalog/photo'
s = (ph / 'banner-rating.svg').read_text()
head, rest = s.split('<g clip-path="url(#clip0_223_13904)">\n', 1)
body, defs = rest.rsplit('</g>\n<defs>', 1)
i = body.index('<g clip-path="url(#clip1'); j = body.index('<path d="M720 -127V477'); k = body.index('<rect x="32" y="81')
logo, snow, photo, left = body[:i].split('\n', 1)[1], body[i:j], body[j:k], body[k:]
t = left.index('<path d="M33.344'); pill, text = left[:t], left[t:].replace(' fill-opacity="0.8"', '')
def at(g, k, x, y, x0, y0):  # точку (x0,y0) исходника поставить в (x,y) с масштабом k
    return f'<g transform="translate({x-x0*k:.2f} {y-y0*k:.2f}) scale({k})">{g}</g>\n'
def make(name, W, H, parts, white):
    out = head.replace('width="720" height="300" viewBox="0 0 720 300"', f'width="{W}" height="{H}" viewBox="0 0 {W} {H}"')
    out += f'<rect width="{W}" height="{H}" fill="#486CF0"/>\n<rect x="{white}" width="{W-white}" height="{H}" fill="#fff"/>\n' + ''.join(parts) + '<defs>' + defs
    (ph / name).write_text(out)
make('banner-rating-wide.svg', 996, 200, [at(pill, .9, 40, 40, 32, 81.5), at(logo, 1.1, 330, 40, 23, 20), at(text, 1.85, 330, 103, 33, 231),
     at(snow, .75, 877, -4, 297, 6)], 996)
make('banner-rating-mid.svg', 660, 160, [at(pill, .75, 28, 30, 32, 81.5), at(logo, .95, 266, 32, 23, 20), at(text, 1.45, 266, 86, 33, 231),
     at(snow, .6, 573, -3, 297, 6)], 660)
make('banner-rating-phone.svg', 720, 300, [at(pill, 1, 32, 32, 32, 81.5), at(logo, 1.4, 344, 72, 23, 20), at(text, 2.35, 34, 190, 33, 231),
     at(snow, 1, 590, 0, 297, 6)], 720)
