#!/bin/bash
# Архив каталога для разработчиков: bash design/desktop/handoff/pack.sh <папка> → <папка>/ARTRAID-catalog (снимки screens/ кладёт shots.js)
set -e
cd "$(dirname "$0")/.."; A="$1/ARTRAID-catalog"; O="$A/prototype"; rm -rf "$A"; mkdir -p "$O"/{css,js,photo,site}
cp ../final/{tokens.css,components.css,grid.css} catalog/wide.css "$O/css/"
for j in icons body-icons filters-state filter-cards view-switch quick-filters product-card promo-banners catalog popup sheet page-scroll; do cp "../final/$j.js" "$O/js/"; done
cp catalog/{products,search-data,search,shell,variants,cart,wide}.js "$O/js/"
cp -r catalog/goods "$O/"; cp ../catalog/site/{logo-artraid-full,logo-artraid-white,mark}.svg "$O/site/"; cp ../catalog/photo/banner-rating-{wide,mid,phone}.svg "$O/photo/"
sed 's|href="\(\.\./\.\./final/\)\?\([a-z]*\.css\)"|href="css/\2"|g;s|src="\(\.\./\.\./final/\)\?\([a-z-]*\.js\)"|src="js/\2"|g;s|\.\./\.\./catalog/||g' catalog/catalog.html > "$O/index.html"
sed -i 's| (../../final), страница — catalog.html||;s|\.\./\.\./catalog/|../|g' "$O/css/wide.css"
python3 -I - "$O" <<'P'
import re,sys,pathlib
o=pathlib.Path(sys.argv[1]);p=o/'js/products.js';t=p.read_text()
# страница товара в архив не входит: карточки ведут на товар текущего сайта
t,n=re.subn(r'/\* семейство «Подушка.*?\n.*?\n?$','/* ссылка карточки: страница товара по slug */\nPRODUCTS.forEach(p=>p.href=\'https://npotpz.ru/product/\'+p.slug+\'/\');\n',t,flags=re.S);assert n==1
p.write_text(t)
for f in [*o.glob('css/*'),*o.glob('js/*')]:
    s=f.read_text();s=re.sub(r'(решение|просьба) пользователя',r'\1',s).replace(' (решение 27.12, было 320 и 1280)','');s=re.sub(r' \(просьба[^)]*\)','',s);f.write_text(s)
P
cp catalog/variants.js handoff/integration/js/variants.js # одно окно выбора для макета и сайта
cp handoff/{README,CLAUDE,INTEGRATION,SPEC}.md "$A/"; cp -r handoff/{integration,tests} "$A/"
