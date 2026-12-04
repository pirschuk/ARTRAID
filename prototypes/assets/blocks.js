/* Общие блоки карточки товара: описание, доверие, отзывы, юр. подпись */
{
const A = window.ART, e = s => A.esc(s);

A.trustHTML = (cls) => `<div class="trust ${cls || ''}">
  <div><i class="bi bi-wallet2"></i><span><b>Оплата при получении</b> — сначала посмотрите изделие</span></div>
  <div><i class="bi bi-arrow-counterclockwise"></i><span><b>Возврат в течение года</b> без объяснения причин</span></div>
  <div><i class="bi bi-truck"></i><span><b>Доставка по России</b> — пункт СДЭК, Почта или курьер</span></div>
  <div><i class="bi bi-shield-check"></i><span><b>Гарантия 1 год</b>, служит от 5 лет</span></div></div>`;

A.medLine = p => p.med
  ? `<span class="badge-med"><i class="bi bi-patch-check-fill"></i> Есть версия «медизделие»</span>`
  : '';

A.legalHTML = p => p.med
  ? `<p class="legal mb-0">Медицинская версия: регистрационное удостоверение ${A.RU}. Имеются противопоказания. Перед применением ознакомьтесь с инструкцией или проконсультируйтесь со специалистом.</p>`
  : `<p class="legal mb-0">Бытовое изделие для тепла и комфорта. Не является медицинским изделием.</p>`;

A.accHTML = (p, id) => {
  id = id || 'acc';
  const items = [
    ['Как пользоваться', `<p>${e(p.sub)}. Когда удобно: ${e(p.use.toLowerCase())}.</p><p class="mb-0">Наполнитель — полые стеклянные микросферы. Изделие принимает форму тела и держит тепло. Чехол снимается.</p>`],
    ['Размеры', p.sizes.length > 1 ? `<table class="table table-sm mb-0"><tbody>${p.sizes.map(s => `<tr><td>${e(s.n)}</td><td class="text-end price">${A.fmt(s.p)}</td></tr>`).join('')}</tbody></table><p class="note mt-2 mb-0">Не уверены в размере? Консультант подскажет по телефону.</p>` : `<p class="mb-0">${e(p.sizes[0].n)}</p>`],
    ['Доставка и оплата', `<p>Пункт выдачи СДЭК — 2–5 дней, бесплатно. Почта России — 5–10 дней, бесплатно. Курьер — 2–4 дня.</p><p class="mb-0">Оплата при получении: наличными или картой. Можно оплатить онлайн.</p>`],
    ['Документы', p.med ? `<p>Медицинская версия поставляется с инструкцией и копией регистрационного удостоверения ${A.RU}.</p><a href="#" onclick="return false" class="btn btn-soft btn-sm"><i class="bi bi-file-earmark-pdf"></i> Инструкция, PDF</a>` : `<p class="mb-0">Декларация соответствия. Производство — Тверь, Россия.</p>`]
  ];
  return `<div class="accordion" id="${id}">${items.map((it, i) => `<div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button ${i ? 'collapsed' : ''} fw-7" type="button" data-bs-toggle="collapse" data-bs-target="#${id}${i}" aria-expanded="${!i}">${it[0]}</button></h3><div id="${id}${i}" class="accordion-collapse collapse ${i ? '' : 'show'}" data-bs-parent="#${id}"><div class="accordion-body">${it[1]}</div></div></div>`).join('')}</div>`;
};

const SAMPLE = [
  ['Татьяна, 59 лет', 'Пользуюсь каждый вечер, очень тёплая и мягкая. Курьер привёз за три дня, платила при получении.'],
  ['Галина Петровна', 'Заказывала по телефону, консультант подсказал размер. Удобно, что чехол можно снять.'],
  ['Сергей, сын покупательницы', 'Брал маме. Она довольна, говорит, что спать стало уютнее.']
];
A.reviewsHTML = (p, n) => `<div class="d-flex align-items-baseline gap-3 flex-wrap mb-3"><h2 class="section-title">Отзывы</h2><span>${A.stars(p.rating)} · ${A.revs(p.reviews)}</span></div>
 <div class="row g-3">${SAMPLE.slice(0, n || 3).map(r => `<div class="col-md-4"><div class="card-p p-3 h-100"><div class="stars mb-1">★★★★★</div><p class="mb-2">${e(r[1])}</p><div class="text-2 small">${e(r[0])}</div></div></div>`).join('')}</div>
 <div class="mt-3"><a href="#" onclick="return false" class="btn btn-outline-primary">Все ${A.revs(p.reviews)} и видео</a></div>
 <p class="note mt-2">Пример отзывов для прототипа. На сайте показываются отзывы именно об этом изделии.</p>`;

/* картинки-заглушки для галереи: фото + «видео» + «в упаковке» */
A.galleryHTML = (p, id) => {
  id = id || 'gal';
  const slides = [
    `<img src="${p.img}" alt="${e(p.name)}" class="thumb">`,
    `<div class="thumb d-flex flex-column align-items-center justify-content-center text-center p-4" style="background:#1d2333;color:#fff"><i class="bi bi-play-circle-fill" style="font-size:3.5rem"></i><div class="fw-7 mt-2">Видео: как надеть</div><div class="small opacity-75">1:20</div></div>`,
    `<div class="thumb d-flex flex-column align-items-center justify-content-center text-center p-4" style="background:var(--brand-l)"><i class="bi bi-rulers" style="font-size:3rem;color:var(--brand)"></i><div class="fw-7 mt-2">Размеры на схеме</div></div>`
  ];
  return `<div class="position-relative"><div class="gallery" id="${id}" tabindex="0" aria-label="Фото и видео">${slides.map(s => `<div>${s}</div>`).join('')}</div>
   <span class="badge text-bg-light position-absolute top-0 end-0 m-2 fs-6" id="${id}N">1 / 3</span>
   <button class="btn btn-light btn-sm position-absolute top-50 start-0 translate-middle-y ms-2 rounded-circle desk-only" style="width:44px;height:44px" data-gal="${id}" data-d="-1" aria-label="Назад"><i class="bi bi-chevron-left"></i></button>
   <button class="btn btn-light btn-sm position-absolute top-50 end-0 translate-middle-y me-2 rounded-circle desk-only" style="width:44px;height:44px" data-gal="${id}" data-d="1" aria-label="Вперёд"><i class="bi bi-chevron-right"></i></button></div>`;
};
A.bindGallery = id => {
  const g = document.getElementById(id || 'gal'); if (!g) return;
  const n = document.getElementById((id || 'gal') + 'N');
  const idx = () => Math.round(g.scrollLeft / g.clientWidth);
  g.addEventListener('scroll', () => { n.textContent = (idx() + 1) + ' / ' + g.children.length; }, { passive: true });
  const go = d => g.scrollTo({ left: Math.max(0, Math.min(g.children.length - 1, idx() + d)) * g.clientWidth, behavior: 'smooth' });
  document.querySelectorAll(`[data-gal="${id || 'gal'}"]`).forEach(b => b.addEventListener('click', () => go(+b.dataset.d)));
  g.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') go(1); if (ev.key === 'ArrowLeft') go(-1); });
};

/* Показать липкий бар, когда основная кнопка ушла с экрана */
A.stickyWhenGone = (targetSel, barSel) => {
  const t = document.querySelector(targetSel), b = document.querySelector(barSel); if (!t || !b) return;
  b.hidden = true;
  const io = new IntersectionObserver(([en]) => { b.hidden = en.isIntersecting || en.boundingClientRect.top > 0; });
  io.observe(t);
};

/* ленивый вывод «Показать ещё» */
A.more = (list, step, render, box, btn) => {
  let n = step;
  const draw = () => { box.innerHTML = list.slice(0, n).map(render).join(''); btn.hidden = n >= list.length; btn.textContent = 'Показать ещё ' + Math.min(step, list.length - n); };
  btn.onclick = () => { n += step; draw(); };
  draw();
};
}
