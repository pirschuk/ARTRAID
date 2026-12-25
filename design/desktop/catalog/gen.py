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
# Шапка и подвал для компьютера и ноутбука (от 1000 px) — по макету Pixso 47:5946; меню «Каталог» — разделы npotpz.ru
MENU = {
 'По назначению': 'При варикозе и отёках ног|При болях в суставах|При болях в спине и шее|Восстановление после инсульта|Пролежни и уход за лежачими|При бессоннице и стрессе|При гипертонии и скачках давления|При головной боли и мигрени',
 'По типу изделия': 'Повязки и бандажи|Подушки и валики|Матрасы и одеяла|Обувь и стельки|Шапки и маски|Жилеты, шорты, накладки|Капсулы-наполнители|Чехлы и наволочки|Для животных',
 'По категориям': 'Медицинские изделия|Для сна|Для головы|Для шеи и спины|Для рук|Для ног|Для области малого таза|Для поясницы|Для стоп|Для шеи'}
S = '../../catalog/site/'
# Telegram и WhatsApp — Tabler 3.62.0 (MIT), как в компоненте Icon в Pixso
TG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4"/></svg>'
WA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9"/><path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1"/></svg>'
DHDR = f'''<div class="dh w">
  <a class="dh-logo" href="#" aria-label="ARTRAID — на главную"><img src="{S}logo-artraid-full.svg" alt="ARTRAID" width="168" height="40"></a>
  <div class="dh-sub"><a class="btn btn-primary m dh-cat" href="#" aria-current="page"><i data-icon="view-2" data-size="20"></i>Каталог</a><div class="dh-pop">{''.join(f'<div><b>{k}</b>{links(v)}</div>' for k, v in MENU.items())}<a class="dh-all" href="#">Весь каталог</a></div></div>
  <nav class="dh-nav" aria-label="Меню">{links('Отзывы|Документы|Контакты')}</nav>
  <a class="dh-tel" href="tel:88003331660">8 800 333 16 60</a>
  <div class="dh-act"><button class="dh-btn sqr" type="button" aria-label="Поиск"><i data-icon="search" data-size="20"></i></button><a class="dh-btn" href="#"><i data-icon="cart" data-size="20"></i>Корзина</a></div>
 </div>'''
DFTR = f'''<div class="df w">
 <div class="df-top">
  <div class="df-brand"><img src="{S}logo-artraid-white.svg" alt="ARTRAID" width="265" height="63"><button class="btn btn-primary accent" type="button" data-callback><i data-icon="phone"></i>Заказать звонок</button></div>
  <nav class="df-links" aria-label="Разделы">{links('Каталог|Отзывы|Контакты|Вопросы и ответы|Доставка и оплата')}</nav>
  <nav class="df-links" aria-label="О компании">{links('О компании|Документы|Статьи|Новости|Кабинет партнёра')}</nav>
  <div class="df-con"><a href="tel:88003331660">8 800 333 16 60</a><a href="tel:+79801488815">8 980 148 88 15</a><a class="mail" href="mailto:artraid@npotpz.ru">artraid@npotpz.ru</a><div class="df-soc"><a href="#" aria-label="Telegram">{TG}</a><a href="#" aria-label="WhatsApp">{WA}</a></div></div>
 </div>
 <div class="df-bot"><span>ООО НПО Технологии и Продукты Здоровья © 2018–2026</span><a href="#">Политика обработки персональных данных</a><a href="#">Политика конфиденциальности</a></div>
 <img class="df-word" src="{S}logo-artraid-white.svg" alt="" aria-hidden="true">
</div>'''
# блок звонка для компьютера: заголовок и текст из макета; плашки со временем остаются на планшете и телефоне
CALL = """callBlockHTML=(f=>s=>f(s).replace(/<h2.*?<\\/h2>/,m=>m.replace('>','><span class="nw">').replace('</h2>','</span><span class="w wd">Нужна помощь в подборе?</span></h2><p class="cbl-d w wd">Получите консультацию нашего специалиста. Он ответит на все ваши вопросы и расскажет, какое изделие лучше выбрать в вашем случае</p>')).replace('data-callback>','data-callback><i class="wd w" data-icon="phone"></i>'))(callBlockHTML);"""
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
s = rep(s, '<footer class="ftr">', '<footer class="ftr">\n' + DFTR)
s = rep(s, '</footer>', '</footer></div>')
s = s.replace('wght@400;500;700', 'wght@400;500;600;700')
s = rep(s, '<script>const items=', "<script>" + CALL + "CARD_PLAIN=MED_TOGGLE=true;FILTER_GROUPS.category.opts.shift();SORTS.splice(SORTS.findIndex(s=>s.name==='По рейтингу'),1);const items=")
# пока готов один баннер — он же во всех местах карусели
s = rep(s, "document.getElementById('promo').outerHTML=promoBannersHTML();initPromoBanners();", "PROMO_BANNERS.fill(PROMO_BANNERS[0]);")
# 16 настоящих изделий без повторов (в мобилке список удлинён для проверки «Показать ещё»)
s = rep(s, 'Array.from({length:32},(_,i)=>PRODUCTS[i%PRODUCTS.length])', 'PRODUCTS')
s = rep(s, '</script></body>', '</script><script src="wide.js"></script></body>')
(here / 'catalog.html').write_text(s)
