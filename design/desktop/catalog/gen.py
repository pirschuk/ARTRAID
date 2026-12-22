#!/usr/bin/env python3
"""Собирает a.html и b.html из утверждённой мобильной страницы ../../final/index.html.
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
   <a class="dh-logo" href="#" aria-label="ARTRAID — на главную"><img src="{S}logo-artraid-full.svg" alt="ARTRAID" width="184"><span>Производитель изделий с микросферами</span></a>
   <span class="dh-del"><img src="{S}delivery.svg" alt="" width="36" height="22">Доставка по<br>всей России</span>
   <div class="dh-tel"><a href="#" aria-label="Telegram"><img src="{S}tg.svg" alt="" width="36" height="36"></a><a href="#" aria-label="WhatsApp"><img src="{S}wa.svg" alt="" width="36" height="36"></a><a class="tel" href="tel:88003331660"><b>8 800 333 16 60</b><span>Бесплатный звонок по России</span></a></div>
   <button class="dh-btn" type="button"><i data-icon="search"></i>Поиск по симптомам</button>
   <a class="dh-btn" href="#"><img src="{S}cart.svg" alt="" width="24" height="22">Корзина</a>
  </div>
  <nav class="dh-nav" aria-label="Меню"><a href="#">Главная</a>
   <div class="dh-sub"><a class="dh-cat" href="#" aria-current="page"><i data-icon="view-2"></i>Каталог</a><i data-icon="chevron-down" data-size="20"></i><div class="dh-pop big">{''.join(f'<div><b>{k}</b>{links(v)}</div>' for k, v in MENU.items())}</div></div>
   <div class="dh-sub"><a href="#">Отзывы</a><i data-icon="chevron-down" data-size="20"></i><div class="dh-pop"><div>{links(REV)}</div></div></div>
   {links('О компании|Документы|Статьи|Контакты|Вопрос/ответ|Доставка и оплата')}</nav>
 </div>'''
FACTS = '''<div class="end"><section class="outro w" aria-label="Гарантии"><div class="facts">
  <div><b>Гарантия 1 год</b><span>Заменим, если повредится. Вернём деньги в течение года</span></div>
  <div><b>Служит 5 лет</b><span>Нашими изделиями пользуются с 2013 года</span></div>
  <div><b>Оплата при получении</b><span>После того как вы проверите посылку</span></div>
  <div><b>Доставка 1–7 дней</b><span>По всей России: СДЭК или Почтой России</span></div>
 </div></section>
'''
for v, name in (('a', 'фильтры слева'), ('b', 'по части тела')):
    s = src
    s = re.sub(r'<title>.*?</title>', f'<title>Каталог ARTRAID · {name}</title>', s)
    s = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', s)
    s = rep(s, '<body>', f'<body class="d-{v}">')
    s = s.replace('"../catalog/', '"../../catalog/').replace("'../catalog/", "'../../catalog/")
    s = re.sub(r'(src|href)="([\w-]+\.(?:js|css))"', r'\1="../../final/\2"', s)
    s = rep(s, 'components.css">', 'components.css"><link rel="stylesheet" href="wide.css">')
    s, n = re.subn(r'\n[^\n]*aria-label="Избранное"[^\n]*', '', s); assert n == 1, n
    s = rep(s, ' <div class="hdr-contact">', f' {DHDR}\n <div class="hdr-contact">')
    s = rep(s, '<div id="promo"></div>', '<div id="promo"></div>\n  <div class="mcar w" id="mcar"></div>')
    picked = '<div class="picked w" aria-live="polite"></div>'
    if v == 'b':
        s = rep(s, '<div class="filters" data-c="Filters">', '<div class="filters" data-c="Filters">\n  <button class="chip zchip w" type="button" aria-pressed="false"><span>Часть тела</span><i data-icon="chevron-down"></i></button>')
        s = rep(s, ' <section class="cards"', f' {picked}\n <section class="cards"')
    else:
        # col — правая колонка (на телефоне display:contents); выбранное и сортировка в одной прилипающей строке
        s = rep(s, ' <div class="filters" data-c="Filters">', f' <aside class="side w" aria-label="Фильтры"></aside>\n <div class="col">\n <div class="filters" data-c="Filters">\n  {picked}')
        s = rep(s, ' </section>\n </section>\n</main>', ' </section>\n </div>\n </section>\n</main>')
    s = rep(s, '<!-- Footer: копия сайта -->', FACTS + '<!-- Footer: копия сайта -->')
    s = rep(s, '</footer>', '</footer></div>')
    s = rep(s, '<script>const items=', "<script>CARD_PLAIN=true;SORTS.splice(SORTS.findIndex(s=>s.name==='По рейтингу'),1);const items=")
    # пока готов один баннер — он же во всех местах карусели
    s = rep(s, "document.getElementById('promo').outerHTML", "PROMO_BANNERS.fill(PROMO_BANNERS[0]);document.getElementById('promo').outerHTML")
    # 16 настоящих изделий без повторов (в мобилке список удлинён для проверки «Показать ещё»)
    s = rep(s, 'Array.from({length:32},(_,i)=>PRODUCTS[i%PRODUCTS.length])', 'PRODUCTS')
    s = rep(s, '</script></body>', '</script><script src="wide.js"></script></body>')
    (here / f'{v}.html').write_text(s)
