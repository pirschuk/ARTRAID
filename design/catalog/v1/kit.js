/* Общая логика прототипов каталога: данные, фильтр, карточки, шторки, избранное, корзина.
   Цены и число отзывов — с npotpz.ru (12.2026). Старая цена только там, где она есть на сайте (S1).
   Рейтинги — пример для черновика. */
window.K = (() => {
const PHONE = '8 800 333-16-60', TEL = 'tel:88003331660';
const ZONES = [
  { id: 'head', name: 'Голова', full: 'Голова и сон' },
  { id: 'neck', name: 'Шея и плечи', full: 'Шея и плечи' },
  { id: 'arms', name: 'Руки', full: 'Руки и локти' },
  { id: 'back', name: 'Спина', full: 'Спина и поясница' },
  { id: 'legs', name: 'Колени и ноги', full: 'Колени и ноги' },
  { id: 'feet', name: 'Стопы', full: 'Стопы' }
];
const TASKS = [
  { id: 'joints', name: 'Суставы' },
  { id: 'veins', name: 'Тяжесть в ногах' },
  { id: 'sleep', name: 'Сон и отдых' },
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
  { id: 'p2', name: '5 000 – 10 000 ₽', f: p => p >= 5000 && p <= 10000 },
  { id: 'p3', name: '10 000 – 30 000 ₽', f: p => p > 10000 && p <= 30000 },
  { id: 'p4', name: 'Дороже 30 000 ₽', f: p => p > 30000 }
];
const SORTS = [
  { id: 'pop', name: 'Популярные', f: (a, b) => b.reviews - a.reviews },
  { id: 'rate', name: 'С высоким рейтингом', f: (a, b) => b.rating - a.rating || b.reviews - a.reviews },
  { id: 'cheap', name: 'Сначала дешевле', f: (a, b) => a.price - b.price },
  { id: 'exp', name: 'Сначала дороже', f: (a, b) => b.price - a.price }
];
const S = (n, p) => ({ n, p });
const P = [
  { id: 'povyazka', name: 'Универсальная повязка', for: 'Колени, спина, шея, плечи', price: 9960, group: 'wear', zones: ['neck', 'back', 'arms', 'legs', 'feet'], tasks: ['joints', 'warm', 'care'], med: true, reviews: 86, rating: 4.8, hit: true, sizes: [S('38×45 см', 9960)] },
  { id: 'poyas', name: 'Пояс поясничный', for: 'Поясница, под одежду', price: 5500, group: 'wear', zones: ['back'], tasks: ['warm', 'joints'], med: false, reviews: 45, rating: 4.7, hit: true, sizes: ['S', 'M', 'L', 'XL', 'XXL'].map(n => S(n, 5500)) },
  { id: 'pod32', name: 'Подушка 32×32 см', for: 'Шея, спина, в дорогу', price: 7390, group: 'pillow', zones: ['neck', 'back', 'head'], tasks: ['sleep', 'joints', 'care'], med: true, reviews: 112, rating: 4.9, hit: true, sizes: [S('½ наполнения', 7390), S('Полное наполнение', 10590)] },
  { id: 'pod4050', name: 'Подушка 40×50 см', for: 'Для сна, шея и голова', price: 21490, group: 'pillow', zones: ['head', 'neck'], tasks: ['sleep'], med: true, reviews: 112, rating: 4.9, sizes: [S('40×50 см', 21490)] },
  { id: 'pod5070', name: 'Подушка 50×70 см', for: 'Большая, для сна', price: 29490, group: 'pillow', zones: ['head', 'neck'], tasks: ['sleep'], med: true, reviews: 112, rating: 4.8, sizes: [S('50×70 см', 29490)] },
  { id: 'maska', name: 'Маска для сна', for: 'Глаза и лоб', price: 3930, group: 'sleep', zones: ['head'], tasks: ['sleep'], med: true, reviews: 95, rating: 4.8, hit: true, sizes: [S('Универсальный', 3930)] },
  { id: 's1', name: 'Повязка на ногу S1', for: 'Голень от щиколотки до колена', price: 9960, old: 10657, group: 'wear', zones: ['legs'], tasks: ['veins', 'warm'], med: true, reviews: 24, rating: 4.7, sizes: [S('S1', 9960)] },
  { id: 'tapki', name: 'Тапки', for: 'Стопы, дома', price: 7800, group: 'shoes', zones: ['feet'], tasks: ['warm', 'veins'], med: false, reviews: 68, rating: 4.8, hit: true, sizes: ['36–37', '38–39', '40–41', '42–43', '44–46'].map(n => S(n, 7800)) },
  { id: 'boty', name: 'Тапки-боты', for: 'Стопы и щиколотки', price: 8700, group: 'shoes', zones: ['feet', 'legs'], tasks: ['warm', 'veins'], med: false, reviews: 68, rating: 4.7, sizes: ['36–37', '38–39', '40–41', '42–43', '44–46'].map(n => S(n, 8700)) },
  { id: 'nakolennik', name: 'Наколенник', for: 'Колено, на липучках', price: 5890, group: 'wear', zones: ['legs'], tasks: ['joints', 'warm'], med: false, reviews: 13, rating: 4.6, sizes: [S('S–M', 5890), S('L–XL', 5890)] },
  { id: 'shapka', name: 'Шапка', for: 'Голова, дома и во сне', price: 6900, group: 'clothes', zones: ['head'], tasks: ['warm', 'sleep'], med: false, reviews: 62, rating: 4.7, sizes: [S('Универсальный', 6900)] },
  { id: 'bandazh', name: 'Шейный бандаж', for: 'Шея и плечи', price: 3590, group: 'wear', zones: ['neck'], tasks: ['warm', 'joints'], med: false, reviews: 22, rating: 4.6, sizes: [S('Универсальный', 3590)] },
  { id: 'sidushka', name: 'Подушка-сидушка', for: 'Для стула и коляски', price: 7390, group: 'pillow', zones: ['back'], tasks: ['care', 'joints'], med: true, reviews: 23, rating: 4.8, sizes: [S('38×45 см', 7390)] },
  { id: 'stelki', name: 'Стельки', for: 'В любую обувь', price: 2490, group: 'shoes', zones: ['feet'], tasks: ['warm'], med: false, reviews: 10, rating: 4.5, sizes: [S('36–41', 2490), S('42–46', 2490)] },
  { id: 'zhilet', name: 'Жилет', for: 'Спина и грудь', price: 12890, group: 'clothes', zones: ['back', 'neck'], tasks: ['warm'], med: false, reviews: 27, rating: 4.7, sizes: ['S', 'M', 'L', 'XL'].map(n => S(n, 12890)) },
  { id: 'matras', name: 'Матрас двуспальный', for: 'Сон и уход за лежачими', price: 89700, group: 'sleep', zones: ['back', 'head', 'legs'], tasks: ['care', 'sleep'], med: false, reviews: 39, rating: 4.9, sizes: [S('140×200', 89700), S('160×200', 95700), S('180×200', 101670)] }
];
P.forEach(p => { p.img = '../img/' + p.id + '.webp'; p.from = p.sizes.length > 1 && new Set(p.sizes.map(s => s.p)).size > 1; });
const byId = id => P.find(p => p.id === id);
const name = (L, id) => (L.find(x => x.id === id) || {}).name;
const fmt = n => n.toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₽';
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
const izd = n => `${n} ${plural(n, 'изделие', 'изделия', 'изделий')}`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* фильтр: зоны и назначения — «или» внутри группы, «и» между группами */
const blank = () => ({ zones: [], tasks: [], groups: [], prices: [], med: false, sort: 'pop', q: '' });
const match = (p, st, skip) => (skip === 'zones' || !st.zones.length || st.zones.some(z => p.zones.includes(z)))
  && (skip === 'tasks' || !st.tasks.length || st.tasks.some(t => p.tasks.includes(t)))
  && (skip === 'groups' || !st.groups.length || st.groups.includes(p.group))
  && (skip === 'prices' || !st.prices.length || st.prices.some(id => PRICES.find(x => x.id === id).f(p.price)))
  && (skip === 'med' || !st.med || p.med)
  && (!st.q || (p.name + ' ' + p.for + ' ' + p.zones.map(z => name(ZONES, z)).join(' ') + ' ' + p.tasks.map(t => name(TASKS, t)).join(' ')).toLowerCase().includes(st.q.toLowerCase()));
const list = st => P.filter(p => match(p, st)).sort(SORTS.find(s => s.id === st.sort).f);
/* сколько будет, если добавить вариант в группу: для счётчиков на кнопках */
const countWith = (st, key, id) => { const t = { ...st, [key]: [id] }; return P.filter(p => match(p, t)).length; };
const countIn = (st, key, id) => P.filter(p => match(p, st, key) && (key === 'zones' ? p.zones.includes(id) : key === 'tasks' ? p.tasks.includes(id) : key === 'groups' ? p.group === id : PRICES.find(x => x.id === id).f(p.price))).length;
const active = st => st.zones.length + st.tasks.length + st.groups.length + st.prices.length + (st.med ? 1 : 0);
const toggle = (arr, id) => arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id];
const chipsOf = st => [
  ...st.zones.map(id => ['zones', id, name(ZONES, id)]), ...st.tasks.map(id => ['tasks', id, name(TASKS, id)]),
  ...st.groups.map(id => ['groups', id, name(GROUPS, id)]), ...st.prices.map(id => ['prices', id, name(PRICES, id)]),
  ...(st.med ? [['med', 1, 'Мед. изделия']] : [])];

/* избранное и корзина: в памяти страницы */
const fav = new Set(), cart = [];
const subs = [];
const emit = () => { subs.forEach(f => f()); refreshHeader(); };

/* иконки */
const I = {
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h2l2.4 11h11l2-8H6.3"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  filter: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>'
};

/* шапка: логотип, поиск, телефон, избранное, корзина, меню */
const header = (opts = {}) => `<header class="hdr">${opts.back ? `<button class="ib" data-back aria-label="Назад">${I.back}</button>` : ''}<span class="logo">ARTRAID</span>
 ${opts.search === false ? '' : `<button class="ib" data-search aria-label="Поиск">${I.search}</button>`}
 <a class="ib" href="${TEL}" aria-label="Позвонить ${PHONE}">${I.phone}</a>
 <button class="ib" data-favs aria-label="Избранное">${I.heart.replace('<svg', '<svg fill="none" stroke="currentColor" stroke-width="2"')}<span class="n" id="nFav"></span></button>
 <button class="ib" data-cart aria-label="Корзина">${I.cart}<span class="n" id="nCart"></span></button>
 <button class="ib" aria-label="Меню">${I.menu}</button></header>`;
function refreshHeader() {
  const f = document.getElementById('nFav'), c = document.getElementById('nCart');
  if (f) f.textContent = fav.size || ''; if (c) c.textContent = cart.reduce((a, x) => a + x.q, 0) || '';
}

/* фигура человека: зоны кликабельны */
const figure = (sel = [], opts = {}) => {
  const cnt = opts.counts || {}, z = (id, d) => `<g class="z${sel.includes(id) ? ' on' : ''}${cnt[id] === 0 ? ' off' : ''}" data-zone="${id}" role="button" aria-label="${name(ZONES, id)}" aria-pressed="${sel.includes(id)}">${d}</g>`;
  return `<svg class="fig" viewBox="0 0 120 262" width="${opts.w || 120}" aria-label="Выберите, где беспокоит">
  ${z('head', '<circle cx="60" cy="22" r="17"/>')}
  ${z('neck', '<path d="M51 38h18v8l17 5c3 1 5 3 5 6v6H29v-6c0-3 2-5 5-6l17-5z"/>')}
  ${z('arms', '<rect x="14" y="64" width="15" height="84" rx="7.5"/><rect x="91" y="64" width="15" height="84" rx="7.5"/>')}
  ${z('back', '<path d="M31 64h58v56c0 8-4 14-10 14H41c-6 0-10-6-10-14z"/>')}
  ${z('legs', '<rect x="38" y="136" width="20" height="96" rx="10"/><rect x="62" y="136" width="20" height="96" rx="10"/>')}
  ${z('feet', '<ellipse cx="46" cy="246" rx="13" ry="9"/><ellipse cx="74" cy="246" rx="13" ry="9"/>')}
  </svg>`;
};

/* карточки */
const favBtn = p => `<button class="fav" data-fav="${p.id}" aria-pressed="${fav.has(p.id)}" aria-label="${fav.has(p.id) ? 'Убрать из избранного' : 'В избранное'}">${I.heart}</button>`;
const badges = p => { const b = []; if (p.old) b.push(`<span class="sale">−${Math.round((1 - p.price / p.old) * 100)} %</span>`); if (p.hit) b.push('<span class="hit">Хит</span>'); return b.length ? `<div class="bdg">${b.join('')}</div>` : ''; };
const kind = p => p.med ? '<span class="kind med">Мед. изделие · РУ</span>' : '<span class="kind home">Для дома</span>';
const rating = p => `<div class="rt"><span class="s">★</span><b>${String(p.rating).replace('.', ',')}</b><span class="mut">· ${p.reviews} ${plural(p.reviews, 'отзыв', 'отзыва', 'отзывов')}</span></div>`;
const price = p => `<div class="pr${p.old ? ' sale' : ''}"><b>${p.from ? 'от ' : ''}${fmt(p.price)}</b>${p.old ? `<s>${fmt(p.old)}</s>` : ''}</div>`;
const inCart = p => cart.some(x => x.id === p.id);
const buy = p => inCart(p) ? `<button class="btn incart" data-cart>В корзине ✓</button>` : p.sizes.length > 1 ? `<button class="btn" data-size="${p.id}">Выбрать размер</button>` : `<button class="btn pri" data-add="${p.id}">В корзину</button>`;
const row = p => `<article class="row"><a class="ph" href="#" data-open="${p.id}"><img src="${p.img}" alt="" loading="lazy">${badges(p)}</a>
 <div><a href="#" data-open="${p.id}" style="color:inherit;text-decoration:none"><div class="nm">${esc(p.name)}</div></a><div class="for">${esc(p.for)}</div>${kind(p)}${rating(p)}${price(p)}<div class="act">${buy(p)}</div></div>${favBtn(p)}</article>`;
const card = p => `<article class="card"><div class="ph"><a href="#" data-open="${p.id}"><img src="${p.img}" alt="" loading="lazy"></a>${badges(p)}${favBtn(p)}</div>
 <div class="nm">${esc(p.name)}</div><div class="for">${esc(p.for)}</div>${rating(p)}${price(p)}<div>${kind(p)}</div><div class="act">${buy(p)}</div></article>`;

/* блоки */
const help = () => `<div class="help"><div class="t">Не знаете, что выбрать?</div><p class="sm mut" style="margin:6px 0 12px">Консультант подберёт изделие и размер. Звонок бесплатный, ежедневно 8:00–21:00.</p>
 <div style="display:flex;gap:8px"><a class="btn ink" style="flex:1;text-decoration:none" href="${TEL}">${I.phone.replace('<svg', '<svg width="18" height="18"')} Позвонить</a><button class="btn" style="flex:1" data-callback>Перезвоните мне</button></div></div>`;
const legal = () => `<div class="legal"><p><b>Медицинские изделия</b> отмечены «Мед. изделие · РУ». Номер регистрационного удостоверения и инструкция — на странице товара. Имеются противопоказания: перед применением ознакомьтесь с инструкцией или проконсультируйтесь со специалистом.</p>
 <p><b>«Для дома»</b> — бытовые изделия для тепла и комфорта, не являются медицинскими изделиями.</p>
 <p>Старая цена показана, только если товар раньше продавался по ней. Рейтинг и отзывы — оценки покупателей ARTRAID.</p>
 <p>Продавец: ООО НПО «Технологии и продукты здоровья». Оплата при получении, гарантия 1 год.</p></div>`;
const empty = () => `<div class="empty"><h2>Ничего не нашлось</h2><p class="mut">Попробуйте убрать один из выбранных фильтров или позвоните — подберём вручную.</p><button class="btn pri" data-reset>Сбросить фильтры</button></div>`;

/* шторка */
let ov;
function sheet(title, body, foot) {
  if (!ov) { ov = document.createElement('div'); ov.className = 'ov'; document.body.appendChild(ov); ov.addEventListener('click', e => { if (e.target === ov) close(); }); }
  ov.innerHTML = `<div class="sh" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sh-h"><b>${title}</b><button class="ib" data-close aria-label="Закрыть">${I.close}</button></div><div class="sh-b">${body}</div>${foot ? `<div class="sh-f">${foot}</div>` : ''}</div>`;
  requestAnimationFrame(() => ov.classList.add('open'));
  return ov;
}
const close = () => ov && ov.classList.remove('open');
const isOpen = () => ov && ov.classList.contains('open');

/* тост */
let tEl, tT;
function toast(msg, act) {
  if (!tEl) { tEl = document.createElement('div'); tEl.className = 'toast'; document.body.appendChild(tEl); }
  tEl.innerHTML = `<span>${msg}</span>${act ? `<button class="link" ${act[1]}>${act[0]}</button>` : ''}`;
  tEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => tEl.classList.remove('on'), 2600);
}

/* размеры, избранное, корзина, звонок */
function sizeSheet(p) {
  let pick = null;
  const o = sheet(p.name, `<p class="pad mut sm" style="margin:8px 0 12px">Выберите размер. Не уверены — консультант подскажет по телефону.</p>
   <div class="size">${p.sizes.map((s, i) => `<button class="chip" data-pick="${i}" aria-pressed="false">${esc(s.n)}${new Set(p.sizes.map(x => x.p)).size > 1 ? ` <span class="c">${fmt(s.p)}</span>` : ''}</button>`).join('')}</div>`,
   `<button class="btn pri" id="szGo" disabled style="opacity:.5">Выберите размер</button>`);
  o.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => { pick = +b.dataset.pick; o.querySelectorAll('[data-pick]').forEach(x => x.setAttribute('aria-pressed', x === b)); const g = o.querySelector('#szGo'); g.disabled = false; g.style.opacity = ''; g.textContent = `В корзину · ${fmt(p.sizes[pick].p)}`; });
  o.querySelector('#szGo').onclick = () => { if (pick == null) return; add(p, p.sizes[pick]); close(); };
}
function add(p, s) { s = s || p.sizes[0]; const x = cart.find(c => c.id === p.id && c.s === s.n); if (x) x.q++; else cart.push({ id: p.id, s: s.n, p: s.p, q: 1 }); emit(); toast(`${esc(p.name)} в корзине`, ['Оформить', 'data-cart']); }
function favSheet() {
  const L = [...fav].map(byId);
  sheet(`Избранное · ${L.length}`, L.length ? L.map(row).join('') : '<div class="empty"><p class="mut">Нажмите ♡ на товаре, чтобы отложить его и сравнить позже.</p></div>');
}
function cartSheet() {
  const sum = cart.reduce((a, x) => a + x.p * x.q, 0);
  sheet('Корзина', cart.length ? cart.map(x => { const p = byId(x.id); return `<div class="row" style="grid-template-columns:72px 1fr"><div class="ph"><img src="${p.img}" alt=""></div><div><div class="nm">${esc(p.name)}</div><div class="for">${esc(x.s)} · ${x.q} шт.</div><div class="pr"><b>${fmt(x.p * x.q)}</b></div></div></div>`; }).join('') + `<p class="pad sm mut">Оплата при получении. Консультант перезвонит и уточнит размер.</p>` : '<div class="empty"><p class="mut">Корзина пуста</p></div>',
    cart.length ? `<div><div class="xs mut">Итого</div><b>${fmt(sum)}</b></div><button class="btn pri">Оформить заказ</button>` : '');
}
function callback() {
  const o = sheet('Перезвоним за 15 минут', `<div class="pad"><p class="mut sm" style="margin:6px 0 14px">Подберём изделие и размер. Звонок бесплатный.</p>
   <input type="tel" placeholder="+7 (___) ___-__-__" style="width:100%;min-height:52px;border:1px solid var(--line);border-radius:12px;padding:0 14px;font-size:18px">
   <label class="sm" style="display:flex;gap:10px;margin-top:14px;align-items:flex-start"><input type="checkbox" style="width:22px;height:22px;flex:none"> Согласен на обработку персональных данных</label>
   <p class="xs mut">Отдельное согласие, без предустановленной галочки (152-ФЗ с 01.09.2025).</p></div>`, '<button class="btn pri" data-close>Жду звонка</button>');
}

/* общие клики */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-fav],[data-add],[data-size],[data-favs],[data-cart],[data-close],[data-callback],[data-open]');
  if (!t) return;
  if (t.dataset.open !== undefined) { e.preventDefault(); toast('Страница товара — следующий этап'); return; }
  if (t.dataset.fav) { const id = t.dataset.fav; fav.has(id) ? fav.delete(id) : fav.add(id); const on = fav.has(id); document.querySelectorAll(`[data-fav="${id}"]`).forEach(b => { b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', on ? 'Убрать из избранного' : 'В избранное'); }); refreshHeader(); toast(on ? 'Добавлено в избранное' : 'Убрано из избранного', on ? ['Открыть', 'data-favs'] : null); return; }
  if (t.dataset.add) { add(byId(t.dataset.add)); return; }
  if (t.dataset.size) { sizeSheet(byId(t.dataset.size)); return; }
  if (t.dataset.favs !== undefined) { favSheet(); return; }
  if (t.dataset.cart !== undefined) { cartSheet(); return; }
  if (t.dataset.callback !== undefined) { callback(); return; }
  if (t.dataset.close !== undefined) { close(); return; }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

return { PHONE, TEL, ZONES, TASKS, GROUPS, PRICES, SORTS, P, byId, name, fmt, izd, plural, esc, blank, list, match, countWith, countIn, active, toggle, chipsOf, fav, cart, subs, emit, I, header, refreshHeader, figure, row, card, help, legal, empty, sheet, close, isOpen, toast };
})();
