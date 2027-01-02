#!/usr/bin/env python3
"""Собирает catalog.html («По части тела») из утверждённой мобильной страницы ../../final/index.html.
Один стиль на всех экранах — макет Pixso 47:5946: шапка, подвал и меню свои, остальное из мобилки (класс w — на телефоне скрыто).
Нет избранного. Запуск: python3 design/desktop/catalog/gen.py"""
import re, pathlib
here = pathlib.Path(__file__).parent
src = (here / '../../final/index.html').read_text()
def rep(s, a, b):
    assert a in s, a
    return s.replace(a, b, 1)
links = lambda t: ''.join(f'<a href="#">{x.strip()}</a>' for x in t.split('|'))
# те же ссылки экземплярами Button Text: S на телефоне, M от 768 (как в макете)
blinks = lambda t, k='': ''.join(f'<a class="btn btn-text s m-up {k}" href="#">{x.strip()}</a>' for x in t.split('|'))
# Шапка и подвал по макету Pixso 47:5946, одни на все экраны (что видно на каком — wide.css); меню «Каталог» собирает wide.js из фильтров страницы (FILTER_GROUPS), чтобы названия всегда совпадали
S = '../../catalog/site/'
HOME = 'https://npotpz.ru/'  # логотипы и крошка «Главная»; на боевом сайте заменить на /
# Соцсети — пока только MAX (решение пользователя 27.12; Telegram и WhatsApp убраны). Знак — с max.ru. Адреса канала нет ни на npotpz.ru, ни у нас: ждём ссылку
MAX = '<svg width="24" height="24" viewBox="0 0 100 100" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M50.76 0c27.53 0 49.12 22.34 49.12 49.89S77.61 99.23 51.02 99.23c-9.43 0-14.01-1.33-21.37-6.54-.5-.36-1.2-.26-1.63.19-5.66 6.04-20.17 10.28-20.83 2.03C7.19 80.53 0 71.18 0 49.61 0 21.3 23.22 0 50.76 0m.77 24.55c-13.07-.68-23.26 8.39-25.51 22.58-1.86 11.75 1.44 26.07 4.26 26.8 1.2.3 4.08-1.9 6.18-3.88.4-.37.99-.44 1.45-.15 3.27 2 6.97 3.5 11.05 3.71 13.42.7 25.3-9.8 26-23.21.71-13.42-10.01-25.14-23.43-25.85"/></svg>'
TELS = '<div class="df-tels"><a href="tel:88003331660">8 800 333 16 60</a><a href="tel:+79801488815">8 980 148 88 15</a><a class="mail" href="mailto:artraid@npotpz.ru">artraid@npotpz.ru</a></div>'
SOC = f'<div class="df-soc"><a href="#" aria-label="MAX">{MAX}</a></div>'
DHDR = f'''<div class="dh">
  <a class="dh-logo" href="{HOME}" aria-label="АРТРЕЙД — на главную"><img src="{S}logo-artraid-full.svg" alt="АРТРЕЙД" width="168" height="48"></a>
  <div class="dh-sub"><a class="btn btn-primary m dh-cat" href="#" aria-current="page"><i data-icon="view-2" data-size="20"></i>Каталог</a><div class="dh-pop"></div></div>
  <nav class="dh-nav" aria-label="Меню">{blinks('Отзывы|Документы|Статьи|О компании|Контакты', 'ink')}</nav>
  <a class="dh-tel" href="tel:88003331660">8 800 333 16 60</a>
  <a class="dh-max" href="#" aria-label="MAX">{MAX}</a>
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
  <div class="df-brand"><a class="df-logo" href="{HOME}" aria-label="АРТРЕЙД — на главную"><img src="{S}logo-artraid-white.svg" alt="АРТРЕЙД" width="265" height="75"></a><button class="btn btn-primary accent" type="button" data-callback><i data-icon="phone"></i>Заказать звонок</button></div>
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
s = re.sub(r'<title>.*?</title>', '<title>Каталог Артрейд</title>', s)
s = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', s)
s = rep(s, '<body>', '<body class="d-b glow">')
s = s.replace('"../catalog/', '"../../catalog/').replace("'../catalog/", "'../../catalog/")
s = re.sub(r'(src|href)="([\w-]+\.(?:js|css))"', r'\1="../../final/\2"', s)
s = rep(s, 'components.css">', 'components.css"><link rel="stylesheet" href="../../final/grid.css"><link rel="stylesheet" href="wide.css">')
s = rep(s, '<div class="bgfx" aria-hidden="true"></div>\n', '')
s, n = re.subn(r'<!-- Header.*?<header class="hdr">.*?</header>', lambda m: f'<header class="hdr">\n {DHDR}\n</header>\n{MENUHTML}', s, flags=re.S); assert n == 1, n
s = rep(s, '<div id="promo"></div>', '<div class="mcar" id="mcar"></div>')
picked = '<div class="picked w" aria-live="polite"></div>'
s = rep(s, ' <section class="cards"', f' {picked}\n <section class="cards"')
s, n = re.subn(r'<!-- Footer.*?<footer class="ftr">.*?</footer>', lambda m: f'<footer class="ftr">\n{DFTR}\n</footer>', s, flags=re.S); assert n == 1, n
s = s.replace('wght@400;500;700', 'wght@400;500;600;700')
s = rep(s, '<script>const items=', "<script>" + CALL + "CARD_PLAIN=NO_QTY=MED_TOGGLE=NO_ZONE=FILTERS_FIXED=true;ZONE_CATS={head:['head'],body:['neckback','pelvis','lumbar'],arms:['arms'],legs:['legs'],sleep:['sleep']};FILTER_GROUPS.category.opts.shift();SORTS.splice(SORTS.findIndex(s=>s.name==='По рейтингу'),1);const items=")
# пока готов один баннер — он же во всех местах карусели
s = rep(s, "document.getElementById('promo').outerHTML=promoBannersHTML();initPromoBanners();", "PROMO_BANNERS.fill(PROMO_BANNERS[0]);")
# весь каталог сайта — products.js (в мобилке демо-список)
s = rep(s, 'Array.from({length:32},(_,i)=>PRODUCTS[i%PRODUCTS.length])', 'PRODUCTS.filter(p=>!p.inside)')
s = rep(s, '<script src="../../final/product-card.js"></script>', '<script src="../../final/product-card.js"></script><script src="products.js"></script><script src="cart.js"></script>')
s = rep(s, '</script></body>', '</script><script src="search-data.js"></script><script src="search.js"></script><script src="shell.js"></script><script src="variants.js"></script><script src="wide.js"></script></body>')
s = rep(s, '<a href="#">Главная</a>', f'<a href="{HOME}">Главная</a>')
(here / 'catalog.html').write_text(s)
