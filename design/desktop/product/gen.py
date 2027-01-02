"""Собирает product.html: шапка, боковое меню, подвал и блок звонка — из ../catalog/catalog.html, содержимое — body.html.
   Запуск: python3 design/desktop/product/gen.py (после ../catalog/gen.py). product.html руками не править."""
import re, pathlib
here = pathlib.Path(__file__).parent
cat = (here / '../catalog/catalog.html').read_text()
def grab(p):
    m = re.search(p, cat, re.S); assert m, p; return m.group(0)
hdr, menu, ftr = grab(r'<header class="hdr">.*?</header>'), grab(r'<dialog class="dm".*?</dialog>'), grab(r'<footer class="ftr">.*?</footer>')
call = grab(r'callBlockHTML=\(f=>.*?\)\(callBlockHTML\);')
hdr = hdr.replace('dh-cat" href="#" aria-current="page"', 'dh-cat" href="../catalog/catalog.html"')
menu = menu.replace('href="#">Каталог<', 'href="../catalog/catalog.html">Каталог<'); ftr = ftr.replace('href="#">Каталог<', 'href="../catalog/catalog.html">Каталог<')
F = '../../final/'
js = "<script>GOODS='../catalog/'</script>" + ''.join(f'<script src="{x}"></script>' for x in [F + 'icons.js', F + 'body-icons.js', F + 'filters-state.js', F + 'product-card.js', '../catalog/products.js', '../catalog/cart.js', F + 'catalog.js', F + 'popup.js', F + 'mini-product.js', F + 'buy-bar.js'])
(here / 'product.html').write_text(f'''<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Изделие Артрейд</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{F}tokens.css"><link rel="stylesheet" href="{F}components.css"><link rel="stylesheet" href="{F}grid.css"><link rel="stylesheet" href="../catalog/wide.css"><link rel="stylesheet" href="product.css">
</head><body class="d-b glow">
<!-- собрано gen.py, руками не править -->
<div class="page">
{hdr}
{menu}
{(here / 'body.html').read_text()}
{ftr}
</div>
{js}
<script>CARD_PLAIN=true;NO_QTY=true;CATALOG_URL='../catalog/catalog.html';FILTER_GROUPS.category.opts.shift();{call}</script>
<script src="../catalog/search-data.js"></script><script src="../catalog/search.js"></script><script src="../catalog/shell.js"></script><script src="../catalog/variants.js"></script><script src="items.js"></script><script src="product.js"></script>
</body></html>
''')
