#!/usr/bin/env python3
"""Собирает a.html и b.html из утверждённой мобильной страницы ../../final/index.html.
Разметка мобилки не меняется, добавляются только элементы для широкого экрана (на телефоне скрыты). Запуск: python3 design/desktop/catalog/gen.py"""
import re, pathlib
here = pathlib.Path(__file__).parent
src = (here / '../../final/index.html').read_text()
def rep(s, a, b):
    assert a in s, a
    return s.replace(a, b, 1)
NAV = '<nav class="hdr-nav w" aria-label="Меню"><a href="#" aria-current="page">Каталог</a><a href="#">О компании</a><a href="#">Отзывы</a><a href="#">Доставка и оплата</a><a href="#">Контакты</a></nav>'
FACTS = '''<section class="outro w" aria-label="Гарантии"><div class="facts">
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
    s = rep(s, ' <div class="hdr-contact">', f' {NAV}\n <div class="hdr-contact">')
    s = rep(s, '</h1>', '</h1>\n  <p class="lead w">Изделия с полыми стеклянными микросферами. Гарантия 1&nbsp;год, оплата после проверки посылки.</p>')
    if v == 'b':
        s = rep(s, ' <section class="filter-cards"', ' <h2 class="ask w">Где нужна поддержка?</h2>\n <section class="filter-cards"')
        s = rep(s, '<div class="filters" data-c="Filters">', '<div class="filters" data-c="Filters">\n  <div class="zseg w" role="group" aria-label="Часть тела"></div>')
    else:
        s = rep(s, ' <div class="filters" data-c="Filters">', ' <aside class="side w" aria-label="Фильтры"></aside>\n <div class="filters" data-c="Filters">')
    s = rep(s, ' <section class="cards"', ' <div class="picked w" aria-live="polite"></div>\n <section class="cards"')
    s = rep(s, '<!-- Footer: копия сайта -->', FACTS + '<!-- Footer: копия сайта -->')
    s = rep(s, '</script></body>', '</script><script src="wide.js"></script></body>')
    s = rep(s, "window.PHOTO_BASE='../../catalog/photo/';", "window.PHOTO_BASE='../../catalog/photo/';PROMO_BANNERS[0].wide='banner-rating-wide.svg';")
    # 16 настоящих изделий без повторов (в мобилке список удлинён для проверки «Показать ещё»)
    s = rep(s, 'Array.from({length:32},(_,i)=>PRODUCTS[i%PRODUCTS.length])', 'PRODUCTS')
    (here / f'{v}.html').write_text(s)
