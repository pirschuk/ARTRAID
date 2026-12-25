#!/usr/bin/env python3
"""Собирает catalog.html («По части тела») из утверждённой мобильной страницы ../../final/index.html.
Разметка мобилки сохраняется, добавляются элементы для широкого экрана (класс w — на телефоне скрыты).
Отличие от мобилки на всех ширинах: нет избранного и рейтинга. Запуск: python3 design/desktop/catalog/gen.py"""
import re, pathlib
here = pathlib.Path(__file__).parent
src = (here / '../../final/index.html').read_text()
def rep(s, a, b):
    assert a in s, a
    return s.replace(a, b, 1)
links = lambda t: ''.join(f'<a href="#">{x.strip()}</a>' for x in t.split('|'))
# Шапка npotpz.ru (десктоп, от 1200 px), без знаков «Сколково» и «Запатентовано» и без избранного
MENU = {
 'По назначению': 'При варикозе и отёках ног|При болях в суставах|При болях в спине и шее|Восстановление после инсульта|Пролежни и уход за лежачими|При бессоннице и стрессе|При гипертонии и скачках давления|При головной боли и мигрени',
 'По типу изделия': 'Повязки и бандажи|Подушки и валики|Матрасы и одеяла|Обувь и стельки|Шапки и маски|Жилеты, шорты, накладки|Капсулы-наполнители|Чехлы и наволочки|Для животных',
 'По категориям': 'Медицинские изделия|Для сна|Для головы|Для шеи и спины|Для рук|Для ног|Для области малого таза|Для поясницы|Для стоп|Для шеи'}
REV = 'Все отзывы|При болях в суставах и спине|При варикозе и отёках ног|Восстановление после инсульта|При бессоннице и стрессе|Уход за лежачими (пролежни)|Травмы, ушибы и ожоги'
S = '../../catalog/site/'
DHDR = f'''<div class="dh w">
  <div class="dh-top">
   <nav class="dh-info" aria-label="О компании">{links('О компании|Документы|Статьи|Контакты|Вопрос/ответ|Доставка и оплата')}</nav>
   <span class="dh-del"><img src="{S}delivery.svg" alt="" width="26" height="16">Доставка по всей России</span>
   <span class="dh-soc"><a href="#" aria-label="Telegram"><img src="{S}tg.svg" alt="" width="28" height="28"></a><a href="#" aria-label="WhatsApp"><img src="{S}wa.svg" alt="" width="28" height="28"></a></span>
  </div>
  <div class="dh-main">
   <a class="dh-logo" href="#" aria-label="ARTRAID — на главную"><img src="{S}logo-artraid-full.svg" alt="ARTRAID" width="160"><span>Производитель изделий с микросферами</span></a>
   <div class="dh-sub big"><a class="dh-cat" href="#" aria-current="page"><i data-icon="view-2"></i>Каталог<i data-icon="chevron-down" data-size="20"></i></a><div class="dh-pop">{''.join(f'<div><b>{k}</b>{links(v)}</div>' for k, v in MENU.items())}<a class="dh-all" href="#">Весь каталог</a></div></div>
   <nav class="dh-nav" aria-label="Меню"><a href="#">Главная</a><div class="dh-sub"><a href="#">Отзывы<i data-icon="chevron-down" data-size="20"></i></a><div class="dh-pop"><div>{links(REV)}</div></div></div></nav>
   <button class="dh-search" type="button"><i data-icon="search"></i><span>Поиск по симптомам</span></button>
   <a class="dh-tel" href="tel:88003331660"><b>8 800 333 16 60</b><span>Бесплатный звонок по России</span></a>
   <a class="dh-btn" href="#"><img src="{S}cart.svg" alt="" width="24" height="22">Корзина</a>
  </div>
 </div>'''
s = src
s = re.sub(r'<title>.*?</title>', '<title>Каталог ARTRAID</title>', s)
s = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', s)
s = rep(s, '<body>', '<body class="d-b">')
s = s.replace('"../catalog/', '"../../catalog/').replace("'../catalog/", "'../../catalog/")
s = re.sub(r'(src|href)="([\w-]+\.(?:js|css))"', r'\1="../../final/\2"', s)
s = rep(s, 'components.css">', 'components.css"><link rel="stylesheet" href="../../final/grid.css"><link rel="stylesheet" href="wide.css">')
s, n = re.subn(r'\n[^\n]*aria-label="Избранное"[^\n]*', '', s); assert n == 1, n
s = rep(s, ' <div class="hdr-contact">', f' {DHDR}\n <div class="hdr-contact">')
s = rep(s, '<div id="promo"></div>', '<div class="mcar" id="mcar"></div>')
picked = '<div class="picked w" aria-live="polite"></div>'
zchip = '<button class="chip zchip w" type="button" aria-pressed="false"><span>Часть тела</span><i data-icon="chevron-down"></i></button>'
s = rep(s, '<div class="filters" data-c="Filters">', '<div class="filters" data-c="Filters">\n  ' + zchip)
s = rep(s, ' <section class="cards"', f' {picked}\n <section class="cards"')
s = rep(s, '<!-- Footer: копия сайта -->', '<div class="end">\n<!-- Footer: копия сайта -->')
s = rep(s, '</footer>', '</footer></div>')
s = rep(s, '<script>const items=', "<script>CARD_PLAIN=MED_TOGGLE=true;FILTER_GROUPS.category.opts.shift();SORTS.splice(SORTS.findIndex(s=>s.name==='По рейтингу'),1);const items=")
# пока готов один баннер — он же во всех местах карусели
s = rep(s, "document.getElementById('promo').outerHTML=promoBannersHTML();initPromoBanners();", "PROMO_BANNERS.fill(PROMO_BANNERS[0]);")
# 16 настоящих изделий без повторов (в мобилке список удлинён для проверки «Показать ещё»)
s = rep(s, 'Array.from({length:32},(_,i)=>PRODUCTS[i%PRODUCTS.length])', 'PRODUCTS')
s = rep(s, '</script></body>', '</script><script src="wide.js"></script></body>')
(here / 'catalog.html').write_text(s)
