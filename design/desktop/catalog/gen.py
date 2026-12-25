#!/usr/bin/env python3
"""Собирает catalog.html («По части тела») из утверждённой мобильной страницы ../../final/index.html.
Один стиль на всех экранах — макет Pixso 47:5946: шапка, подвал и меню свои, остальное из мобилки (класс w — на телефоне скрыто).
Нет избранного и рейтинга. Запуск: python3 design/desktop/catalog/gen.py"""
import re, pathlib
here = pathlib.Path(__file__).parent
src = (here / '../../final/index.html').read_text()
def rep(s, a, b):
    assert a in s, a
    return s.replace(a, b, 1)
links = lambda t: ''.join(f'<a href="#">{x.strip()}</a>' for x in t.split('|'))
# те же ссылки экземплярами Button Text: S на телефоне, M от 768 (как в макете)
blinks = lambda t, k='': ''.join(f'<a class="btn btn-text s m-up {k}" href="#">{x.strip()}</a>' for x in t.split('|'))
# Шапка и подвал по макету Pixso 47:5946, одни на все экраны (что видно на каком — wide.css); меню «Каталог» — разделы npotpz.ru
MENU = {
 'По назначению': 'Варикоз и отёки ног|Боли в суставах|Боли в спине и шее|Восстановление после инсульта|Пролежни и уход за лежачими|Бессонница и стресс|Гипертония и скачки давления|Головная боль и мигрень',
 'По категориям': 'Медицинские изделия|Для сна|Для головы|Для шеи и спины|Для рук|Для ног|Для области малого таза|Для поясницы|Для стоп|Для шеи',
 'По типу изделия': 'Повязки и бандажи|Подушки и валики|Матрасы и одеяла|Обувь и стельки|Шапки и маски|Жилеты, шорты, накладки|Капсулы-наполнители|Чехлы и наволочки|Для животных'}
S = '../../catalog/site/'
HOME = 'https://npotpz.ru/'  # логотипы и крошка «Главная»; на боевом сайте заменить на /
# Telegram и WhatsApp — Tabler 3.62.0 (MIT), как в компоненте Icon в Pixso
TG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4"/></svg>'
WA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9"/><path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1"/></svg>'
TELS = '<div class="df-tels"><a href="tel:88003331660">8 800 333 16 60</a><a href="tel:+79801488815">8 980 148 88 15</a><a class="mail" href="mailto:artraid@npotpz.ru">artraid@npotpz.ru</a></div>'
SOC = f'<div class="df-soc"><a href="#" aria-label="Telegram">{TG}</a><a href="#" aria-label="WhatsApp">{WA}</a></div>'
DHDR = f'''<div class="dh">
  <a class="dh-logo" href="{HOME}" aria-label="ARTRAID — на главную"><img src="{S}logo-artraid-full.svg" alt="ARTRAID" width="168" height="40"></a>
  <div class="dh-sub"><a class="btn btn-primary m dh-cat" href="#" aria-current="page"><i data-icon="view-2" data-size="20"></i>Каталог</a><div class="dh-pop">{''.join(f'<div><b>{k}</b>{links(v)}</div>' for k, v in MENU.items())}<a class="dh-all" href="#">Весь каталог</a></div></div>
  <nav class="dh-nav" aria-label="Меню">{blinks('Отзывы|Документы|Контакты', 'ink')}</nav>
  <a class="dh-tel" href="tel:88003331660">8 800 333 16 60</a>
  <div class="dh-act"><button class="btn btn-ghost m only dh-btn find" type="button" aria-label="Поиск"><i data-icon="search" data-size="20"></i></button><a class="btn btn-ghost m only dh-btn cart" href="#" aria-label="Корзина"><i data-icon="cart" data-size="20"></i><span>Корзина</span></a><button class="btn btn-ghost m only dh-btn burger" type="button" aria-label="Меню" aria-expanded="false" aria-controls="dhMenu"><i data-icon="menu" data-size="20"></i></button></div>
 </div>'''
# боковое меню телефона и планшета — макет Pixso 47:25662, выезжает справа
MENUHTML = f'''<dialog class="dm" id="dhMenu" aria-labelledby="dmT">
 <div class="dm-head"><h2 id="dmT">Меню</h2><div class="dh-act"><button class="btn btn-ghost m only dh-btn find" type="button" aria-label="Поиск"><i data-icon="search" data-size="20"></i></button><a class="btn btn-ghost m only dh-btn" href="#" aria-label="Корзина"><i data-icon="cart" data-size="20"></i></a><button class="btn btn-ghost m only dh-btn soft dm-x" type="button" aria-label="Закрыть меню"><i data-icon="close" data-size="20"></i></button></div></div>
 <nav class="dm-nav" aria-label="Разделы">{blinks('Каталог|Отзывы|Контакты|Вопросы и ответы|Доставка и оплата|О компании|Документы|Статьи|Новости|Кабинет партнёра', 'ink')}</nav>
 <div class="dm-con">{TELS}{SOC}</div>
 <button class="btn btn-primary accent" type="button" data-callback><i data-icon="phone"></i>Заказать звонок</button>
</dialog>'''
DFTR = f'''<div class="df">
 <div class="df-top">
  <div class="df-brand"><a class="df-logo" href="{HOME}" aria-label="ARTRAID — на главную"><img src="{S}logo-artraid-white.svg" alt="ARTRAID" width="265" height="63"></a><button class="btn btn-primary accent" type="button" data-callback><i data-icon="phone"></i>Заказать звонок</button></div>
  <div class="df-nav"><nav class="df-links" aria-label="Разделы">{blinks('Каталог|Отзывы|Контакты|Вопросы и ответы|Доставка и оплата', 'on')}</nav>
  <nav class="df-links" aria-label="О компании">{blinks('О компании|Документы|Статьи|Новости|Кабинет партнёра', 'on')}</nav></div>
  <div class="df-con">{TELS}{SOC}</div>
 </div>
 <div class="df-bot"><span>ООО НПО Технологии и Продукты Здоровья © 2018–2026</span><a href="#">Политика обработки персональных данных</a><a href="#">Политика конфиденциальности</a></div>
 <img class="df-word" src="{S}logo-artraid-white.svg" alt="" aria-hidden="true">
</div>'''
# блок звонка: заголовок и текст из макета, без плашек со временем
CALL = """callBlockHTML=(f=>s=>f(s).replace(/(<h2[^>]*>).*?<\\/h2>/,'$1Нужна помощь в подборе?</h2><p class="cbl-d">Получите консультацию нашего специалиста. Он ответит на все ваши вопросы и расскажет, какое изделие лучше выбрать в вашем случае</p>').replace(/<div class="cbl-tags">.*?<\\/div>/,'').replace('data-callback>','data-callback><i data-icon="phone"></i>'))(callBlockHTML);"""
s = src
s = re.sub(r'<title>.*?</title>', '<title>Каталог ARTRAID</title>', s)
s = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', s)
s = rep(s, '<body>', '<body class="d-b">')
s = s.replace('"../catalog/', '"../../catalog/').replace("'../catalog/", "'../../catalog/")
s = re.sub(r'(src|href)="([\w-]+\.(?:js|css))"', r'\1="../../final/\2"', s)
s = rep(s, 'components.css">', 'components.css"><link rel="stylesheet" href="../../final/grid.css"><link rel="stylesheet" href="wide.css">')
s = rep(s, '<div class="bgfx" aria-hidden="true"></div>\n', '')
s, n = re.subn(r'<!-- Header.*?<header class="hdr">.*?</header>', lambda m: f'<header class="hdr">\n {DHDR}\n</header>\n{MENUHTML}', s, flags=re.S); assert n == 1, n
s = rep(s, '<div id="promo"></div>', '<div class="mcar" id="mcar"></div>')
picked = '<div class="picked w" aria-live="polite"></div>'
zchip = '<button class="chip zchip" type="button" aria-pressed="false"><span>Часть тела</span><i data-icon="chevron-down"></i></button>'
s = rep(s, '<div class="filters" data-c="Filters">', '<div class="filters" data-c="Filters">\n  ' + zchip)
s = rep(s, ' <section class="cards"', f' {picked}\n <section class="cards"')
s, n = re.subn(r'<!-- Footer.*?<footer class="ftr">.*?</footer>', lambda m: f'<footer class="ftr">\n{DFTR}\n</footer>', s, flags=re.S); assert n == 1, n
s = s.replace('wght@400;500;700', 'wght@400;500;600;700')
s = rep(s, '<script>const items=', "<script>" + CALL + "CARD_PLAIN=MED_TOGGLE=true;FILTER_GROUPS.category.opts.shift();SORTS.splice(SORTS.findIndex(s=>s.name==='По рейтингу'),1);const items=")
# пока готов один баннер — он же во всех местах карусели
s = rep(s, "document.getElementById('promo').outerHTML=promoBannersHTML();initPromoBanners();", "PROMO_BANNERS.fill(PROMO_BANNERS[0]);")
# 16 настоящих изделий без повторов (в мобилке список удлинён для проверки «Показать ещё»)
s = rep(s, 'Array.from({length:32},(_,i)=>PRODUCTS[i%PRODUCTS.length])', 'PRODUCTS')
s = rep(s, '</script></body>', '</script><script src="wide.js"></script></body>')
s = rep(s, '<a href="#">Главная</a>', f'<a href="{HOME}">Главная</a>')
(here / 'catalog.html').write_text(s)
