#!/usr/bin/env python3
"""Широкая версия баннера 1+1 для десктопа из тех же элементов, что в banner-rating.svg (720×300) → 900×310 (крупный баннер карусели)."""
import re, pathlib
ph = pathlib.Path(__file__).parent / '../../catalog/photo'
s = (ph / 'banner-rating.svg').read_text()
head, rest = s.split('<g clip-path="url(#clip0_223_13904)">\n', 1)
body, defs = rest.rsplit('</g>\n<defs>', 1)
i = body.index('<g clip-path="url(#clip1'); j = body.index('<path d="M720 -127V477'); k = body.index('<rect x="32" y="81')
logo, snow, photo, left = body[:i].split('\n', 1)[1], body[i:j], body[j:k], body[k:]
t = left.index('<path d="M33.344'); pill, text = left[:t], left[t:].replace(' fill-opacity="0.8"', '')
W, H, R = 900, 310, 158
out = head.replace('width="720" height="300" viewBox="0 0 720 300"', f'width="{W}" height="{H}" viewBox="0 0 {W} {H}"')
out += f'''<rect width="{W}" height="{H}" fill="#486CF0"/>
<g transform="translate(8 8)">{logo}</g>
<g transform="translate(0 -2)">{pill}</g>
<g transform="translate(-24 -160) scale(1.7)">{text}</g>
<g transform="translate({R-6} 4)">{snow}</g>
<rect x="{R+719}" width="{W-R-719}" height="{H}" fill="#fff"/>
<g transform="translate({R} 4)">{photo}</g>
<defs>''' + defs
(ph / 'banner-rating-wide.svg').write_text(out)
