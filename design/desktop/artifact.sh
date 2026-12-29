#!/bin/bash
# Плоская копия десктоп-страниц для просмотра на claude.ai: bash design/desktop/artifact.sh <папка>
# <папка>/catalog — каталог и страница товара внутри него; <папка>/product — только страница товара. index.html — просмотр с выбором экрана.
set -e
cd "$(dirname "$0")"; O="$1"; mkdir -p "$O/catalog/photo"; C="$O/catalog"
cp ../final/{tokens.css,components.css,grid.css} "$C/"
for j in icons body-icons filters-state filter-cards view-switch quick-filters product-card promo-banners catalog popup mini-product buy-bar sheet page-scroll; do cp "../final/$j.js" "$C/"; done
cp -r catalog/goods ../catalog/site "$C/"; cp ../catalog/photo/banner-*.svg "$C/photo/"; cp catalog/spheres.svg "$C/"; cp -r product/img "$C/"
for f in catalog/{wide.css,wide.js,shell.js,search.js,search-data.js,variants.js,cart.js,products.js,catalog.html} product/{product.html,product.css,product.js}; do
 sed 's|\.\./\.\./catalog/||g;s|\.\./\.\./final/||g;s|\.\./catalog/||g;s|\.\./product/||g;s|<script>CARD_PLAIN=true|<script>NO_EMBED=true;CARD_PLAIN=true|' "$f" > "$C/$(basename "$f")"; done
cp catalog/index.html "$C/index.html"
# страница товара отдельно: только её файлы, ссылки на каталог ведут в просмотр каталога на claude.ai
P="$O/product"; mkdir -p "$P/goods"; CAT=https://claude.ai/artifact/P7JaUWddedu5Cts7Q6tfkV
cp "$C"/{tokens.css,components.css,grid.css,icons.js,body-icons.js,filters-state.js,product-card.js,products.js,catalog.js,popup.js,mini-product.js,buy-bar.js,shell.js,search.js,search-data.js,variants.js,cart.js,wide.css,product.html,product.css,product.js} "$P/"
cp -r "$C/img" "$P/"; mkdir "$P/site"; cp "$C"/site/{logo-artraid-full,logo-artraid-white,mark}.svg "$P/site/"
cp "$C"/goods/{2200,1479,6884,6878}-[2-9].webp "$C"/goods/*-1.webp "$P/goods/" 2>/dev/null || true  # первые фото всех товаров — для поиска
sed -i "s|href=\"catalog.html[^\"]*\"|href=\"$CAT\" target=\"_blank\"|g;s|CATALOG_URL='catalog.html'|CATALOG_URL='$CAT'|" "$P/product.html"
sed -i 's|<a href="${CAT?|<a${CAT?"":" target=_blank"} href="${CAT?|' "$P/shell.js"
cp product/index.html "$P/index.html"
