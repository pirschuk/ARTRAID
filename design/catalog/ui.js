/* Каталог ARTRAID, прототип v2: данные, фильтр, карточки, шторки, избранное, корзина.
   Цены и число отзывов — с npotpz.ru (12.2026). Рейтинги, скидки у пояса и маски, срок акции — пример.
   Старая цена S1 — с сайта. Описания — черновые, у медизделий сверить с инструкцией. */
window.U = (() => {
const PHONE = '8 800 333-16-60', TEL = 'tel:88003331660';
const RU = 'РУ № РЗН 2024/24297 от 23.12.2024';
/* части тела — перечень с npotpz.ru: Голова, Тело, Руки, Ноги, Сон */
const ZONES = [
  { id: 'head', name: 'Голова', full: 'Голова' },
  { id: 'body', name: 'Тело', full: 'Тело: шея, спина, поясница' },
  { id: 'arms', name: 'Руки', full: 'Руки' },
  { id: 'legs', name: 'Ноги', full: 'Ноги и стопы' },
  { id: 'sleep', name: 'Сон', full: 'Сон' }
];
/* назначение — через комфорт, без болезней: такой фильтр допустим и для бытовых изделий */
const TASKS = [
  { id: 'joints', name: 'Тепло для суставов' },
  { id: 'veins', name: 'Лёгкость в ногах' },
  { id: 'sleep', name: 'Крепкий сон' },
  { id: 'warm', name: 'Тепло каждый день' },
  { id: 'care', name: 'Уход за лежачими' }
];
const GROUPS = [
  { id: 'pillow', name: 'Подушки' },
  { id: 'wear', name: 'Повязки и пояса' },
  { id: 'shoes', name: 'Обувь и стельки' },
  { id: 'sleep', name: 'Для сна' },
  { id: 'clothes', name: 'Одежда' }
];
const PRICES = [
  { id: 'p1', name: 'До 5 000 ₽', f: p => p < 5000 },
  { id: 'p2', name: '5–10 тыс. ₽', f: p => p >= 5000 && p <= 10000 },
  { id: 'p3', name: '10–30 тыс. ₽', f: p => p > 10000 && p <= 30000 },
  { id: 'p4', name: 'Дороже 30 тыс. ₽', f: p => p > 30000 }
];
const SORTS = [
  { id: 'pop', name: 'Популярные', sh: 'Популярные', f: (a, b) => b.reviews - a.reviews },
  { id: 'rate', name: 'С высоким рейтингом', sh: 'По рейтингу', f: (a, b) => b.rating - a.rating || b.reviews - a.reviews },
  { id: 'sale', name: 'Со скидкой', sh: 'Со скидкой', f: (a, b) => !!b.old - !!a.old || b.reviews - a.reviews },
  { id: 'cheap', name: 'Сначала дешевле', sh: 'Дешевле', f: (a, b) => a.price - b.price },
  { id: 'exp', name: 'Сначала дороже', sh: 'Дороже', f: (a, b) => b.price - a.price }
];
const S = (n, p, sh) => ({ n, p, sh: sh || n });
const sz = (L, p) => L.map(n => S(n, p));
const P = [
  { id: 'pod32', name: 'Подушка 32×32 см', about: 'Под шею, поясницу или в дорогу — повторяет форму тела', price: 7390, group: 'pillow', zones: ['neck', 'back', 'head'], tasks: ['sleep', 'joints', 'care'], med: true, reviews: 112, rating: 4.9, hit: true, sizes: [S('½ наполнения', 7390, '½'), S('Полное', 10590, 'Полное')], szLabel: 'Наполнение' },
  { id: 'povyazka', name: 'Универсальная повязка', about: 'Оборачивает колено, спину или плечо и держит тепло весь день', price: 9960, group: 'wear', zones: ['neck', 'back', 'arms', 'legs', 'feet'], tasks: ['joints', 'warm', 'care'], med: true, reviews: 86, rating: 4.8, hit: true, sizes: [S('38×45 см', 9960)] },
  { id: 'maska', name: 'Маска для сна', about: 'Темнота и мягкое тепло для глаз', price: 3930, old: 4370, group: 'sleep', zones: ['head'], tasks: ['sleep'], med: true, reviews: 95, rating: 4.8, sizes: [S('Универсальный', 3930)] },
  { id: 'tapki', name: 'Тапки', about: 'Домашние тапки, в которых ногам тепло', price: 7800, group: 'shoes', zones: ['feet'], tasks: ['warm', 'veins'], med: false, reviews: 68, rating: 4.8, hit: true, sizes: sz(['36–37', '38–39', '40–41', '42–43', '44–46'], 7800) },
  { id: 'boty', name: 'Тапки-боты', about: 'Закрывают стопу и щиколотку', price: 8700, group: 'shoes', zones: ['feet', 'legs'], tasks: ['warm', 'veins'], med: false, reviews: 68, rating: 4.7, sizes: sz(['36–37', '38–39', '40–41', '42–43', '44–46'], 8700) },
  { id: 'shapka', name: 'Шапка', about: 'Мягкая шапка для дома и сна', price: 6900, group: 'clothes', zones: ['head'], tasks: ['warm', 'sleep'], med: false, reviews: 62, rating: 4.7, sizes: [S('Универсальный', 6900)] },
  { id: 'poyas', name: 'Пояс поясничный', about: 'Тонкий, носится под одеждой и греет поясницу', price: 5500, old: 5900, group: 'wear', zones: ['back'], tasks: ['warm', 'joints'], med: false, reviews: 45, rating: 4.7, hit: true, sizes: sz(['S', 'M', 'L', 'XL', 'XXL'], 5500) },
  { id: 'matras', name: 'Матрас двуспальный', about: 'Для сна и ухода за лежачими', price: 89700, group: 'sleep', zones: ['back', 'head', 'legs'], tasks: ['care', 'sleep'], med: false, reviews: 39, rating: 4.9, sizes: [S('140×200', 89700, '140'), S('160×200', 95700, '160'), S('180×200', 101670, '180')], szLabel: 'Ширина, см' },
  { id: 'zhilet', name: 'Жилет', about: 'Греет спину и грудь, носится под одеждой', price: 12890, group: 'clothes', zones: ['back', 'neck'], tasks: ['warm'], med: false, reviews: 27, rating: 4.7, sizes: sz(['S', 'M', 'L', 'XL'], 12890) },
  { id: 's1', name: 'Повязка на ногу S1', about: 'Облегает голень от щиколотки до колена', price: 9960, old: 10657, group: 'wear', zones: ['legs'], tasks: ['veins', 'warm'], med: true, reviews: 24, rating: 4.7, sizes: [S('S1', 9960)] },
  { id: 'sidushka', name: 'Подушка-сидушка', about: 'На стул, в машину или коляску', price: 7390, group: 'pillow', zones: ['back'], tasks: ['care', 'joints'], med: true, reviews: 23, rating: 4.8, sizes: [S('38×45 см', 7390)] },
  { id: 'bandazh', name: 'Шейный бандаж', about: 'Греет шею и плечи, не стесняет движений', price: 3590, group: 'wear', zones: ['neck'], tasks: ['warm', 'joints'], med: false, reviews: 22, rating: 4.6, sizes: [S('Универсальный', 3590)] },
  { id: 'nakolennik', name: 'Наколенник', about: 'На липучках, легко надеть самому', price: 5890, group: 'wear', zones: ['legs'], tasks: ['joints', 'warm'], med: false, reviews: 13, rating: 4.6, sizes: sz(['S–M', 'L–XL'], 5890) },
  { id: 'stelki', name: 'Стельки', about: 'В любую обувь — тепло на каждом шагу', price: 2490, group: 'shoes', zones: ['feet'], tasks: ['warm'], med: false, reviews: 10, rating: 4.5, sizes: sz(['36–41', '42–46'], 2490) },
  { id: 'pod4050', name: 'Подушка 40×50 см', about: 'Для сна: мягко поддерживает голову и шею', price: 21490, group: 'pillow', zones: ['head', 'neck'], tasks: ['sleep'], med: true, reviews: 112, rating: 4.9, sizes: [S('40×50 см', 21490)] },
  { id: 'pod5070', name: 'Подушка 50×70 см', about: 'Большая подушка для сна, держит форму', price: 29490, group: 'pillow', zones: ['head', 'neck'], tasks: ['sleep'], med: true, reviews: 112, rating: 4.8, sizes: [S('50×70 см', 29490)] }
];
const UNTIL = 'Скидка до 31 декабря';
P.forEach(p => {
  p.img = 'photo/' + p.id + '-1.webp';
  p.photos = Array.from({ length: p.id === 'sidushka' ? 5 : 6 }, (_, i) => `photo/${p.id}-${i + 1}.webp`);   // оригинальные фото с сайта, с инфографикой
  p.zones = [...new Set(p.zones.map(z => ({ neck: 'body', back: 'body', feet: 'legs' }[z] || z)).concat(p.tasks.includes('sleep') || p.group === 'sleep' ? ['sleep'] : []))];
  p.priced = p.sizes.length > 1 && new Set(p.sizes.map(s => s.p)).size > 1;   // цена зависит от размера: выбор прямо в карточке
  p.pick = p.sizes.length > 1 && !p.priced;                                       // размер нужен, цена одна: спросим при нажатии «В корзину»
});
const byId = id => P.find(p => p.id === id);
const name = (L, id) => (L.find(x => x.id === id) || {}).name;
const fmt = n => n.toLocaleString('ru-RU').replace(/[\s,]/g, ' ') + ' ₽';
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
const izd = n => `${n} ${plural(n, 'изделие', 'изделия', 'изделий')}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* фильтр: «или» внутри группы, «и» между группами */
const blank = () => ({ zones: [], tasks: [], groups: [], prices: [], med: false, sale: false, hit: false, sort: 'pop', q: '' });
const hay = p => (p.name + ' ' + p.about + ' ' + p.zones.map(z => name(ZONES, z)).join(' ') + ' ' + p.tasks.map(t => name(TASKS, t)).join(' ') + ' ' + name(GROUPS, p.group)).toLowerCase();
const match = (p, st, skip) => (skip === 'zones' || !st.zones.length || st.zones.some(z => p.zones.includes(z)))
  && (skip === 'tasks' || !st.tasks.length || st.tasks.some(t => p.tasks.includes(t)))
  && (skip === 'groups' || !st.groups.length || st.groups.includes(p.group))
  && (skip === 'prices' || !st.prices.length || st.prices.some(id => PRICES.find(x => x.id === id).f(p.price)))
  && (skip === 'med' || !st.med || p.med)
  && (!st.sale || !!p.old) && (!st.hit || !!p.hit)
  && (!st.q || st.q.toLowerCase().split(/\s+/).every(w => hay(p).includes(w.slice(0, Math.max(3, w.length - 2)))));
const list = st => P.filter(p => match(p, st)).sort(SORTS.find(s => s.id === st.sort).f);
const countIn = (st, key, id) => P.filter(p => match(p, st, key) && (key === 'zones' ? p.zones.includes(id) : key === 'tasks' ? p.tasks.includes(id) : key === 'groups' ? p.group === id : PRICES.find(x => x.id === id).f(p.price))).length;
const active = st => st.zones.length + st.tasks.length + st.groups.length + st.prices.length + (st.med ? 1 : 0) + (st.sale ? 1 : 0) + (st.hit ? 1 : 0);
const toggle = (arr, id) => arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id];
const chipsOf = st => [
  ...st.zones.map(id => ['zones', id, name(ZONES, id)]), ...st.tasks.map(id => ['tasks', id, name(TASKS, id)]),
  ...st.groups.map(id => ['groups', id, name(GROUPS, id)]), ...st.prices.map(id => ['prices', id, name(PRICES, id)]),
  ...(st.med ? [['med', 1, 'Медицинские изделия']] : []), ...(st.sale ? [['sale', 1, 'Со скидкой']] : []), ...(st.hit ? [['hit', 1, 'Хиты']] : [])];

/* избранное, корзина, выбранный размер, раскрытый выбор размера */
const fav = new Set(), cart = [], sel = {};
const subs = [];
const emit = () => { subs.forEach(f => f()); refreshTop(); };

const I = {
  star: '<svg class="st" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
  heartO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11h11l2-8H6.3"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  tune: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>',
  sort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M3 8l4-4 4 4M17 20V4M13 16l4 4 4-4"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m7 10 5 5 5-5"/></svg>',
  one: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="4"/></svg>',
  two: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  med: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4" stroke-linecap="round"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9H4z"/></svg>',
  person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5" stroke-linecap="round"/></svg>'
};

/* верхняя панель */
/* шапка — копия npotpz.ru (без знака «Сколково»: не подтверждён); закреплена, строка с телефоном прячется при прокрутке */
const top = () => `<header class="top" id="top"><div class="r1">
  <a class="lg" href="#" aria-label="ARTRAID — на главную"><img src="site/logo-artraid-full.svg" alt="ARTRAID" width="152" height="36"></a>
  <div class="hb"><button class="sq" data-favs aria-label="Избранное"><img src="site/heart-2.svg" alt="" width="18" height="16"><span class="n" id="nFav"></span></button>
  <button class="sq" data-search aria-label="Поиск">${I.search}</button>
  <button class="sq" data-cart aria-label="Корзина"><img src="site/cart.svg" alt="" width="20" height="18"><span class="n" id="nCart"></span></button>
  <button class="sq red" aria-label="Меню"><img src="site/menu.svg" alt="" width="18" height="14"></button></div></div>
 <div class="r2"><a href="#" aria-label="Telegram"><img src="site/tg.svg" alt="" width="36" height="36"></a><a href="#" aria-label="WhatsApp"><img src="site/wa.svg" alt="" width="36" height="36"></a>
  <a class="tel" href="${TEL}"><b>8 800 333 16 60</b><span>Бесплатный звонок по России</span></a></div></header>`;
function refreshTop() {
  const f = document.getElementById('nFav'), c = document.getElementById('nCart');
  if (f) f.textContent = fav.size || ''; if (c) c.textContent = cart.reduce((a, x) => a + x.q, 0) || '';
}

/* части тела: буквально голова, тело, рука, нога; потом заменим на картинки */
const PART = {
  head: '<circle cx="32" cy="27" r="15"/><path d="M17 27c-3 0-3 7 0 7M47 27c3 0 3 7 0 7M26 42v8M38 42v8M18 58c3-5 8-8 14-8s11 3 14 8"/>',
  body: '<path d="M27 6v5c-7 2-14 4-16 9l-2 34M37 6v5c7 2 14 4 16 9l2 34M17 22c1 12 2 20 0 32h30c-2-12-1-20 0-32M32 24v26"/>',
  arms: '<path d="M10 14c6 4 10 10 12 18l4 12c1 4 4 7 8 8l12 2c3 1 6-1 7-4l2-8M18 10c6 4 10 10 12 18l3 10"/><path d="M47 54c2-4 3-9 2-13"/>',
  legs: '<path d="M24 4c-1 14-1 26 1 36 1 6 1 10-1 14-1 3 1 5 4 5h16c3 0 4-3 1-5l-8-4c-1-3-1-7 0-12 2-10 3-22 3-34"/>',
  sleep: '<path d="M8 40c0-8 4-12 24-12s24 4 24 12c0 6-4 9-24 9S8 46 8 40z"/><path d="M40 8h10l-10 10h10M30 16h6l-6 6h6"/>'
};
const part = id => `<svg class="part" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PART[id]}</svg>`;

/* карточка */
const curSize = p => p.sizes[sel[p.id] ?? 0];
const curPrice = p => p.sizes[0].p;
const inCart = p => cart.filter(x => x.id === p.id).reduce((a, x) => a + x.q, 0);
const off = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
const kind = p => p.med
  ? `<div class="kind med">${I.med}<div><b>Медицинское изделие</b><span>${RU}</span></div></div>`
  : `<div class="kind home">${I.home}<div>Не является медицинским изделием</div></div>`;
const stars = p => `<span class="s">★</span><b>${String(p.rating).replace('.', ',')}</b>`;
const vname = p => p.szLabel || 'Размер';
const range = p => `${p.sizes[0].n.split('–')[0]}–${p.sizes[p.sizes.length - 1].n.split('–').pop()}`;
/* фото как рилс: листаются вбок, на 2-м и 3-м слайде — инфо крупно */
function slides(p) {
  return `<div class="gal" data-open="${p.id}">${p.photos.map((f, i) => `<div class="sl"><img src="${f}" alt="${i ? '' : esc(p.name)}" loading="lazy"></div>`).join('')}</div>`;
}
const dots = p => `<div class="dots">${p.photos.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`;
function buyArea(p, two) {
  const n = inCart(p);
  if (n) return `<div class="step"><button data-dec="${p.id}" aria-label="Убрать одну">${I.minus}</button><span>В корзине${two ? '<br>' : ': '}${n} шт.</span><button data-inc="${p.id}" aria-label="Добавить ещё">${I.plus}</button></div>`;
  return `<button class="btn pri" data-buy="${p.id}">${I.cart}В корзину</button>`;
}
function card(p, two) {
  const price = Math.min(...p.sizes.map(s => s.p)), sale = !!p.old;  // есть варианты — минимальная цена
  // теги на фото: рейтинг и «Медицинское изделие» (номер РУ — на странице товара)
  const tags = [`<span class="tg-r">${I.star}${String(p.rating).replace('.', ',')}</span>`];
  if (p.med) tags.push(`<span class="tg-m" title="Медицинское изделие">${two ? 'Медизделие' : 'Медицинское изделие'}</span>`);  // в два столбика — коротко, чтобы не закрывать фото
  return `<article class="card" data-card="${p.id}">
   <div class="ph">${slides(p)}<div class="bdg">${tags.join('')}</div>
    <button class="fav" data-fav="${p.id}" aria-pressed="${fav.has(p.id)}" aria-label="${fav.has(p.id) ? 'Убрать из избранного' : 'В избранное'}">${I.heartO}</button></div>
   ${dots(p)}
   <div class="cb">
    <div class="pr${sale ? ' sale' : ''}"><b>${fmt(price)}</b>${sale ? `<s>${fmt(p.old)}</s>` : ''}</div>
    <a class="nm" href="#" data-open="${p.id}">${esc(p.name)}</a>
    <div class="act">${buyArea(p, two)}</div>
   </div></article>`;
}
/* выбор варианта при добавлении в корзину: первый вариант уже выбран */
function varSheet(p) {
  let i0 = sel[p.id] ?? 0;
  const body = () => `<p class="pad mut" style="margin:0 0 14px">${p.priced ? vname(p) : 'Размер'}. Не уверены — консультант подскажет по телефону.</p>
   <div class="vsheet">${p.sizes.map((s, i) => `<button data-vput="${i}" aria-pressed="${i === i0}"><b>${esc(s.n)}</b>${p.priced ? `<span>${fmt(s.p)}</span>` : ''}</button>`).join('')}</div>`;
  const foot = () => `<button class="btn pri" data-vgo>${I.cart}В корзину · ${fmt(p.sizes[i0].p)}</button>`;
  const o = sheet(p.name, body(), foot());
  o.onclick = e => {
    const x = e.target.closest('[data-vput],[data-vgo]'); if (!x) return;
    if (x.dataset.vput) { i0 = +x.dataset.vput; o.querySelector('.sh-b').innerHTML = body(); o.querySelector('.sh-f').innerHTML = foot(); return; }
    sel[p.id] = i0; close(); add(p, p.sizes[i0]);
  };
}
const redraw = id => document.querySelectorAll(`[data-card="${id}"]`).forEach(el => { el.outerHTML = card(byId(id), !!el.closest('.two')); });

const help = () => `<section class="help">
 <div class="t">Расскажите, что беспокоит, — подберём изделие и размер</div><div class="htags"><span>Ежедневно 8:00–21:00</span><span>Звонок бесплатный</span></div>
 <a class="btn pri w" href="${TEL}">${I.phone}${PHONE}</a><button class="btn out w" data-callback>Перезвоните мне</button></section>`;
/* подвал — как на npotpz.ru (без знаков «Сколково» и «Запатентовано»: не подтверждены) */
const FOOT_MENU = ['Отзывы', 'О компании', 'Новости', 'Документы', 'Статьи', 'Контакты', 'Вопрос/ответ', 'Доставка и оплата', 'Кабинет партнёра', 'Категории товаров Артрейд', 'Политика обработки персональных данных'];
const FOOT_CAT = ['Для головы', 'Для животных', 'Для ног', 'Для сна', 'Для области малого таза', 'Для рук', 'Для шейно-грудного отдела и позвоночника', 'Капсулы', 'Матрасы', 'Одеяла', 'Подушки', 'Универсальные изделия', 'Чехлы из ткани Дюспо', 'Чехлы из ткани Страйп-Сатин'];
const FOOT_PAY = [['card.svg', 'Банковской картой'], ['yoomoney.webp', 'Кошельком или картой ЮMoney'], ['sber-pay.webp', 'SberPay'], ['cash.svg', 'Наличными']];
const foot = () => `<footer class="ft"><div class="ft-c">
  <p>Производитель: Общество с ограниченной ответственностью НПО Технологии и продукты здоровья</p>
  <p>127572, г. Москва, Вн. Тер. Г. Муниципальный округ Лианозово, ул. Абрамцевская д. 30, стр. 4 (Прием по записи)</p>
  <div class="ft-r"><span class="ic"><img src="site/delivery.svg" alt="" width="29" height="18"></span>Доставка по всей России</div>
  <div class="ft-r"><span class="ic"><img src="site/time-2.svg" alt="" width="22" height="22"></span>График работы: с 8:00 до 20:00</div>
  <div class="ft-r ft-t"><a href="#" aria-label="Telegram"><img src="site/tg.svg" alt="" width="28" height="28"></a><a href="#" aria-label="WhatsApp"><img src="site/wa.svg" alt="" width="28" height="28"></a><a href="${TEL}">8 800 333 16 60</a></div>
  <div class="ft-r ft-t"><span class="ic"><img src="site/f-phone.svg" alt="" width="28" height="32"></span><a href="tel:+79801488815">8 980 148 88 15</a></div>
  <div class="ft-r ft-t"><span class="ic"><img src="site/f-email.svg" alt="" width="28" height="21"></span><a href="mailto:artraid@npotpz.ru">artraid@npotpz.ru</a></div>
  <button class="ft-cons" data-callback><span><img src="site/f-chat.svg" alt="" width="32" height="32"></span>Получить консультацию</button>
  <nav class="ft-l" aria-label="О компании">${FOOT_MENU.map(m => `<a href="#">${m}</a>`).join('')}</nav>
  <nav class="ft-l" aria-label="Категории">${FOOT_CAT.map(m => `<a href="#">${m}</a>`).join('')}</nav>
  <div class="ft-pay"><div class="t">Способы оплаты:</div><div class="g">${FOOT_PAY.map(([f, n]) => `<div><img src="site/${f}" alt="" height="32">${n}</div>`).join('')}</div></div>
  <button class="ft-cat" data-top>Каталог${I.down}</button>
 </div>
 <div class="ft-b"><p>ООО НПО Технологии и Продукты Здоровья © 2018–2026</p><a href="#">Политика конфиденциальности</a></div></footer>`;
const legal = () => `<div class="legal"><p><b>Медицинские изделия</b> отмечены тегом «Медицинское изделие». Номер регистрационного удостоверения и инструкция — на странице товара. Имеются противопоказания: перед применением ознакомьтесь с инструкцией или проконсультируйтесь со специалистом.</p>
 <p>Изделия без тега — бытовые, для тепла и комфорта.</p>
 <p>Зачёркнутая цена — цена, по которой изделие продавалось до скидки. Рейтинг и отзывы — оценки покупателей ARTRAID.</p>
 <p>Продавец: ООО НПО «Технологии и продукты здоровья». Оплата при получении.</p></div>`;
const empty = () => `<div class="empty"><h2>Ничего не нашлось</h2><p class="mut">Уберите один из выбранных пунктов или позвоните — подберём вместе.</p><button class="btn pri" data-reset>Сбросить всё</button></div>`;

/* шторка: обычная снизу или на весь экран */
let ov;
function sheet(title, body, foot, full) {
  if (!ov) { ov = document.createElement('div'); ov.className = 'ov'; document.body.appendChild(ov); ov.addEventListener('click', e => { if (e.target === ov) close(); }); }
  ov.classList.toggle('full', !!full);
  ov.innerHTML = `<div class="sh" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sh-g"></div><div class="sh-h"><b>${title}</b><button class="ib" data-close aria-label="Закрыть">${I.close}</button></div><div class="sh-b">${body}</div>${foot ? `<div class="sh-f">${foot}</div>` : ''}</div>`;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => ov.classList.add('open'));
  return ov;
}
const close = () => { if (ov) ov.classList.remove('open'); document.body.style.overflow = ''; };
const isOpen = () => ov && ov.classList.contains('open');

let tEl, tT;
function toast(msg, act) {
  if (!tEl) { tEl = document.createElement('div'); tEl.className = 'toast'; tEl.setAttribute('role', 'status'); document.body.appendChild(tEl); }
  tEl.innerHTML = `<span>${msg}</span>${act ? `<button class="txt" ${act[1]}>${act[0]}</button>` : ''}`;
  tEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('on'), 2200);
}

function add(p, s) {
  const x = cart.find(c => c.id === p.id && c.s === s.n);
  if (x) x.q++; else cart.push({ id: p.id, s: s.n, p: s.p, q: 1 });
  emit(); redraw(p.id);
  toast(`${esc(p.name)}${p.sizes.length > 1 ? `, ${esc(s.n)}` : ''} — в корзине`, ['Оформить', 'data-cart']);
}
const line = (p, sub, right) => `<div class="line"><div class="ph t-${p.group}"><img src="${p.img}" alt=""></div><div><b>${esc(p.name)}</b><div class="mut" style="font-size:15px">${sub}</div>${right || ''}</div></div>`;
function favSheet() {
  const L = [...fav].map(byId);
  sheet(`Избранное`, L.length ? L.map(p => line(p, fmt(curPrice(p)), `<button class="txt" data-fav="${p.id}" style="padding-left:0">Убрать</button>`)).join('') : '<div class="empty"><p class="mut">Нажмите ♡ на фото изделия, чтобы отложить его и вернуться позже.</p></div>');
}
function cartSheet() {
  const sum = cart.reduce((a, x) => a + x.p * x.q, 0);
  sheet('Корзина', cart.length ? cart.map(x => line(byId(x.id), `${esc(x.s)} · ${x.q} шт.`, `<div style="font-weight:700;margin-top:2px">${fmt(x.p * x.q)}</div>`)).join('') + '<p class="pad mut" style="font-size:15px">Оплата при получении. Консультант перезвонит и уточнит размер.</p>' : '<div class="empty"><p class="mut">Корзина пока пуста</p></div>',
    cart.length ? `<div><div class="mut" style="font-size:14px">Итого</div><b style="font-size:20px">${fmt(sum)}</b></div><button class="btn pri">Оформить</button>` : '');
}
function callback() {
  sheet('Перезвоним за 15 минут', `<div class="pad"><p class="mut" style="margin:0 0 16px">Подберём изделие и размер. Звонок бесплатный.</p>
   <input type="tel" placeholder="+7 (___) ___-__-__" aria-label="Телефон" style="width:100%;height:60px;border:0;border-radius:16px;background:var(--s2);padding:0 18px;font-size:20px">
   <label style="display:flex;gap:12px;margin-top:16px;align-items:flex-start;font-size:16px"><input type="checkbox" style="width:24px;height:24px;flex:none;margin:0"> Согласен на обработку персональных данных</label></div>`, '<button class="btn pri" data-close>Жду звонка</button>');
}

/* нажатия: волна на кнопках */
document.addEventListener('pointerdown', e => {
  const b = e.target.closest('.btn'); if (!b) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement('span');
  s.className = 'rip'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
  b.appendChild(s); setTimeout(() => s.remove(), 520);
});
document.addEventListener('click', e => {
  const t = e.target.closest('[data-fav],[data-buy],[data-inc],[data-dec],[data-sel],[data-favs],[data-cart],[data-close],[data-callback],[data-top],[data-open]');
  if (!t) return;
  const d = t.dataset;
  if (d.open !== undefined) { e.preventDefault(); toast('Страница товара — следующий этап'); return; }
  if (d.fav) { const id = d.fav, on = !fav.has(id); on ? fav.add(id) : fav.delete(id); redraw(id); refreshTop(); if (isOpen() && !on) favSheet(); else toast(on ? 'Отложено в избранное' : 'Убрано из избранного', on ? ['Открыть', 'data-favs'] : null); return; }
  if (d.sel) { const [id, i] = d.sel.split(':'); sel[id] = sel[id] === +i && byId(id).pick ? undefined : +i; redraw(id); return; }
  if (d.buy) { const p = byId(d.buy); if (p.sizes.length > 1) varSheet(p); else add(p, curSize(p)); return; }
      if (d.inc) { const p = byId(d.inc), s0 = curSize(p), x = cart.find(c => c.id === p.id && c.s === s0.n) || [...cart].reverse().find(c => c.id === p.id); x.q++; emit(); redraw(p.id); return; }
  if (d.dec) { const i = cart.map(x => x.id).lastIndexOf(d.dec); if (i > -1) { cart[i].q--; if (!cart[i].q) cart.splice(i, 1); } emit(); redraw(d.dec); return; }
  if (d.favs !== undefined) { favSheet(); return; }
  if (d.cart !== undefined) { cartSheet(); return; }
  if (d.callback !== undefined) { callback(); return; }
  if (d.top !== undefined) { scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (d.close !== undefined) { close(); return; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
document.addEventListener('scroll', e => { const g = e.target; if (!g.classList || !g.classList.contains('gal')) return; const i = Math.round(g.scrollLeft / g.clientWidth); g.closest('.card').querySelectorAll('.dots i').forEach((d, k) => d.classList.toggle('on', k === i)); }, { capture: true, passive: true });
/* шапка уходит при прокрутке вниз и возвращается при прокрутке вверх */
let lastY = scrollY;
addEventListener('scroll', () => { const t = document.getElementById('topw'); if (!t) return; const y = scrollY; if (Math.abs(y - lastY) < 6) return; const hide = y > lastY && y > t.offsetHeight; t.classList.toggle('hid', hide); document.documentElement.classList.toggle('hdr-hid', hide); lastY = y; }, { passive: true });

return { foot, PHONE, TEL, RU, ZONES, TASKS, GROUPS, PRICES, SORTS, P, byId, name, fmt, izd, plural, esc, blank, list, match, countIn, active, toggle, chipsOf, fav, cart, subs, emit, I, top, refreshTop, part, card, help, legal, empty, sheet, close, isOpen, toast };
})();
