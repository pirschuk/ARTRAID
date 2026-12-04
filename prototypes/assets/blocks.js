/* Общие блоки v2: плитка товара, блок помощи, галерея, доверие, аккордеон, отзывы */
{
const A = window.ART, e = s => A.esc(s);
A.info = p => 'img/' + p.id + '-info.webp';
A.from = p => (p.sizes.some(s => s.p !== p.price) ? 'от ' : '') + A.fmt(A.minPrice(p));

/* плитка товара. o: {add:'cart'|'call'|false, meta:true, badges:true} */
A.tile = (p, o) => {
  o = Object.assign({ add: 'cart', meta: true, badges: true }, o || {});
  const qa = o.add === 'call'
    ? `<button class="qa" data-call="${p.id}" aria-label="Заказать по телефону: ${e(p.name)}"><i class="bi bi-telephone"></i></button>`
    : o.add ? `<button class="qa" data-add="${p.id}" aria-label="В корзину: ${e(p.name)}"><i class="bi bi-plus-lg"></i></button>` : '';
  const b = o.badges ? `<div class="badges">${p.hit ? '<span class="badge-hit">Часто берут</span>' : p.med ? '<span class="badge-hit">Есть мед. версия</span>' : ''}</div>` : '';
  return `<article class="tile">
   <div class="ph"><a href="#p-${p.id}" class="ph-link" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy"></a>${b}${qa}</div>
   <div><h3><a class="plain" href="#p-${p.id}">${e(p.name)}</a></h3>
    ${o.meta ? `<div class="meta mt-1">${e(p.sub)}</div>` : ''}
    <div class="d-flex align-items-baseline gap-2 mt-2 flex-wrap"><span class="price">${A.from(p)}</span><span class="meta">★ ${String(p.rating).replace('.', ',')} · ${p.reviews}</span></div>${o.extra ? o.extra(p) : ''}</div>
  </article>`;
};

/* блок помощи с консультантом */
A.helpHTML = (o) => {
  o = o || {};
  return `<div class="help ${o.cls || ''}">
   <div class="d-flex gap-3 align-items-center mb-3"><div class="ava">ОК</div><div><div class="fw-7">${o.title || 'Не знаете, что выбрать?'}</div><div class="text-2 small">${o.text || 'Ольга, консультант. Подберёт изделие и размер за 5 минут'}</div></div></div>
   <div class="d-grid gap-2" style="grid-template-columns:1fr 1fr"><button class="btn btn-call" data-call${o.pid ? `="${o.pid}"` : ''}><i class="bi bi-telephone"></i> Позвонить</button><button class="btn btn-soft" data-callback${o.pid ? `="${o.pid}"` : ''}>Перезвоните</button></div>
   <div class="note mt-2 text-center">${A.PHONE} · бесплатно · ${A.HOURS}</div></div>`;
};

A.trustHTML = (cls) => `<div class="trust ${cls || ''}">
  <div><i class="bi bi-wallet2"></i><span><b>Оплата при получении.</b> Сначала посмотрите изделие</span></div>
  <div><i class="bi bi-arrow-repeat"></i><span><b>Возврат в течение года</b> без объяснения причин</span></div>
  <div><i class="bi bi-box-seam"></i><span><b>Доставка 2–5 дней.</b> СДЭК, Почта или курьер</span></div>
  <div><i class="bi bi-shield-check"></i><span><b>Гарантия 1 год,</b> служит от 5 лет</span></div></div>`;

A.medLine = p => p.med ? `<span class="badge-med"><i class="bi bi-patch-check"></i> Есть версия «медизделие»</span>` : '';

A.legalHTML = p => p.med
  ? `<p class="legal mb-0">Медицинская версия: РУ ${A.RU}. Имеются противопоказания. Перед применением ознакомьтесь с инструкцией или проконсультируйтесь со специалистом.</p>`
  : `<p class="legal mb-0">Бытовое изделие для тепла и комфорта. Не является медицинским изделием.</p>`;

A.accHTML = (p, id) => {
  id = id || 'acc';
  const items = [
    ['Как пользоваться', `<p>${e(p.sub)}. Когда удобно: ${e(p.use.toLowerCase())}.</p><p class="mb-0">Наполнитель — полые стеклянные микросферы. Изделие принимает форму тела и держит тепло. Чехол снимается и стирается.</p>`],
    ['Размеры', p.sizes.length > 1 ? `<table class="table table-sm mb-2"><tbody>${p.sizes.map(s => `<tr><td>${e(s.n)}</td><td class="text-end price">${A.fmt(s.p)}</td></tr>`).join('')}</tbody></table><p class="note mb-0">Не уверены в размере? Консультант подскажет по телефону.</p>` : `<p class="mb-0">${e(p.sizes[0].n)}</p>`],
    ['Доставка и оплата', `<p>СДЭК — 2–5 дней, бесплатно. Почта России — 5–10 дней, бесплатно. Курьер — 2–4 дня.</p><p class="mb-0">Оплата при получении наличными или картой. Можно оплатить онлайн.</p>`],
    ['Документы', p.med ? `<p>Медицинская версия поставляется с инструкцией и копией РУ ${A.RU}.</p><a href="#" onclick="return false" class="btn btn-line btn-sm"><i class="bi bi-file-earmark-text"></i> Инструкция, PDF</a>` : `<p class="mb-0">Декларация соответствия. Производство — Тверь, Россия.</p>`]
  ];
  return `<div class="accordion" id="${id}">${items.map((it, i) => `<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#${id}${i}" aria-expanded="false">${it[0]}</button></h3><div id="${id}${i}" class="accordion-collapse collapse" data-bs-parent="#${id}"><div class="accordion-body">${it[1]}</div></div></div>`).join('')}</div>`;
};

const SAMPLE = [
  ['Татьяна, 59 лет', 'Пользуюсь каждый вечер, очень тёплая и мягкая. Курьер привёз за три дня, платила при получении.'],
  ['Галина Петровна', 'Заказывала по телефону, консультант подсказал размер. Удобно, что чехол можно снять.'],
  ['Сергей, сын покупательницы', 'Брал маме. Она довольна, говорит, что спать стало уютнее.']
];
A.reviewsHTML = (p, n) => `<div class="d-flex align-items-end justify-content-between gap-3 flex-wrap mb-4"><div><h2 class="section-title">Отзывы</h2><div class="text-2 mt-1">★ ${String(p.rating).replace('.', ',')} из 5 · ${A.revs(p.reviews)}</div></div><a href="#" onclick="return false" class="btn btn-line btn-sm">Все отзывы и видео</a></div>
 <div class="row g-3">${SAMPLE.slice(0, n || 3).map(r => `<div class="col-md-4"><div class="panel p-4 h-100"><div class="mb-2" aria-label="5 из 5">★★★★★</div><p class="mb-3">${e(r[1])}</p><div class="text-2 small">${e(r[0])}</div></div></div>`).join('')}</div>
 <p class="note mt-3">Пример отзывов для прототипа.</p>`;

/* галерея: фото на плитке, фото «в деле», видео */
A.galleryHTML = (p, id) => {
  id = id || 'gal';
  const slides = [
    `<div class="ph" style="aspect-ratio:1/1"><img src="${p.img}" alt="${e(p.name)}"></div>`,
    `<div class="ph cover" style="aspect-ratio:1/1"><img src="${A.info(p)}" alt="${e(p.name)}: как выглядит на человеке" style="object-position:top"></div>`,
    `<div class="ph" style="aspect-ratio:1/1;background:#1b1d23"><div class="position-absolute top-50 start-50 translate-middle text-center text-white"><span class="d-inline-grid rounded-circle bg-white text-dark mb-3" style="width:72px;height:72px;place-items:center;font-size:1.8rem"><i class="bi bi-play-fill"></i></span><div class="fw-7">Как надеть и ухаживать</div><div class="small opacity-75">Видео · 1:20</div></div></div>`
  ];
  const th = [p.img, A.info(p), null];
  return `<div class="position-relative"><div class="gallery" id="${id}" tabindex="0" aria-label="Фото и видео">${slides.map(s => `<div>${s}</div>`).join('')}</div>
   <span class="gal-n" id="${id}N">1 / 3</span></div>
   <div class="gal-thumbs desk-only">${th.map((t, i) => `<button class="${i ? '' : 'on'}" data-galto="${id}" data-i="${i}" aria-label="Слайд ${i + 1}">${t ? `<img src="${t}" alt="">` : '<i class="bi bi-play-fill fs-4"></i>'}</button>`).join('')}</div>
   <div class="dots mob-only" id="${id}D">${slides.map((s, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`;
};
A.bindGallery = id => {
  id = id || 'gal';
  const g = document.getElementById(id); if (!g) return;
  const n = document.getElementById(id + 'N'), d = document.getElementById(id + 'D');
  const idx = () => Math.round(g.scrollLeft / g.clientWidth);
  const mark = () => { const i = idx(); n.textContent = (i + 1) + ' / ' + g.children.length; d && [...d.children].forEach((x, k) => x.classList.toggle('on', k === i)); document.querySelectorAll(`[data-galto="${id}"]`).forEach(b => b.classList.toggle('on', +b.dataset.i === i)); };
  g.addEventListener('scroll', mark, { passive: true });
  const to = i => g.scrollTo({ left: i * g.clientWidth, behavior: 'smooth' });
  document.querySelectorAll(`[data-galto="${id}"]`).forEach(b => b.addEventListener('click', () => to(+b.dataset.i)));
  g.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') to(Math.min(g.children.length - 1, idx() + 1)); if (ev.key === 'ArrowLeft') to(Math.max(0, idx() - 1)); });
};

/* липкий бар, когда основная кнопка ушла с экрана */
A.stickyWhenGone = (targetSel, barSel) => {
  const t = document.querySelector(targetSel), b = document.querySelector(barSel); if (!t || !b) return;
  b.hidden = true;
  const io = new IntersectionObserver(([en]) => { b.hidden = en.isIntersecting || en.boundingClientRect.top > 0; });
  io.observe(t);
};

/* шапка: logo + произвольные кнопки справа */
A.logo = () => `<a class="logo" href="#catalog"><span class="mk" aria-hidden="true"></span>ARTRAID</a>`;
A.cartBtn = () => `<a href="#cart" class="btn btn-soft btn-icon position-relative" aria-label="Корзина"><i class="bi bi-bag"></i><span class="position-absolute top-0 start-100 translate-middle badge rounded-pill" style="background:var(--brand)" data-cart-count hidden>0</span></a>`;
A.back = () => `<a href="#catalog" class="plain text-2 d-inline-flex align-items-center gap-2 mb-3"><i class="bi bi-arrow-left"></i> Каталог</a>`;
}
