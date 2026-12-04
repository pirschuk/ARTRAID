/* Общие компоненты прототипов: звонок, обратный звонок, корзина, оформление, тосты, роутер */
{
const A = window.ART;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
A.esc = esc;
A.fmt = n => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₽';
A.stars = r => '<span class="stars" aria-label="Оценка ' + r + '">★</span> <b>' + String(r).replace('.', ',') + '</b>';
A.plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; return m10 === 1 && m100 !== 11 ? a : (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? b : c); };
A.revs = n => n + ' ' + A.plural(n, 'отзыв', 'отзыва', 'отзывов');
A.minPrice = p => Math.min(...p.sizes.map(s => s.p));

/* хранилище */
const store = {
  get(k, d) { try { const v = localStorage.getItem('art_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('art_' + k, JSON.stringify(v)); } catch (e) {} }
};
A.store = store;

/* корзина */
let cart = store.get('cart', []);
A.cart = {
  items: () => cart,
  count: () => cart.reduce((s, i) => s + i.q, 0),
  total: () => cart.reduce((s, i) => s + i.q * i.price, 0),
  add(p, size) {
    const s = size || p.sizes[0];
    const key = p.id + '|' + s.n;
    const f = cart.find(i => i.key === key);
    if (f) f.q++; else cart.push({ key, id: p.id, name: p.name, size: s.n, price: s.p, q: 1 });
    store.set('cart', cart); A.updateCart();
    A.toast('<b>' + esc(p.name) + '</b> в корзине', '<a href="#cart" class="btn btn-sm btn-primary ms-auto">Оформить</a>');
  },
  setQ(key, q) { const f = cart.find(i => i.key === key); if (!f) return; f.q = Math.max(0, q); cart = cart.filter(i => i.q > 0); store.set('cart', cart); A.updateCart(); },
  clear() { cart = []; store.set('cart', cart); A.updateCart(); }
};
A.updateCart = () => document.querySelectorAll('[data-cart-count]').forEach(el => { const c = A.cart.count(); el.textContent = c; el.hidden = !c; });

/* модальные окна и тосты */
function inject() {
  const d = document.createElement('div');
  d.innerHTML = `
<div class="modal fade" id="mCall" tabindex="-1" aria-labelledby="mCallT" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-fullscreen-sm-down"><div class="modal-content p-2 p-md-3">
 <div class="modal-header border-0"><h2 class="modal-title fs-4 fw-7" id="mCallT">Позвоните нам</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Закрыть"></button></div>
 <div class="modal-body pt-0">
  <p class="text-2 mb-2">Консультант поможет выбрать изделие и размер, оформит заказ по телефону.</p>
  <a class="d-block fs-2 fw-7 text-decoration-none mb-1 nowrap" href="${A.PHONE_TEL}" style="color:var(--ink)">${A.PHONE}</a>
  <div class="text-2 mb-3">Бесплатно по России · ${A.HOURS}</div>
  <a class="btn btn-call btn-lg w-100 mb-2" href="${A.PHONE_TEL}"><i class="bi bi-telephone"></i> Позвонить</a>
  <button class="btn btn-soft btn-lg w-100" data-open-callback>Лучше перезвоните мне</button>
  <p class="note mt-3 mb-0" id="mCallCtx"></p>
 </div></div></div></div>
<div class="modal fade" id="mCb" tabindex="-1" aria-labelledby="mCbT" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-fullscreen-sm-down"><div class="modal-content p-2 p-md-3">
 <div class="modal-header border-0"><h2 class="modal-title fs-4 fw-7" id="mCbT">Перезвоним за 15 минут</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Закрыть"></button></div>
 <div class="modal-body pt-0">
  <form id="cbForm" novalidate>
   <div id="cbProd" class="d-flex gap-3 align-items-center mb-3"></div>
   <label for="cbPhone" class="form-label fw-7">Ваш телефон</label>
   <input id="cbPhone" class="form-control mb-1" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (___) ___-__-__" required>
   <div class="invalid-feedback">Введите 10 цифр номера</div>
   <label for="cbName" class="form-label fw-7 mt-3">Как к вам обращаться <span class="text-2 fw-normal">— необязательно</span></label>
   <input id="cbName" class="form-control" autocomplete="name">
   <div class="fw-7 mt-3 mb-2">Когда удобно?</div>
   <div class="d-flex gap-2 time-opts mb-3" role="radiogroup">
    <span class="chip on" role="radio" aria-checked="true" tabindex="0" data-t="Сейчас">Сейчас</span>
    <span class="chip" role="radio" aria-checked="false" tabindex="0" data-t="Через час">Через час</span>
    <span class="chip" role="radio" aria-checked="false" tabindex="0" data-t="Вечером">Вечером</span>
   </div>
   <div class="form-check mb-3"><input class="form-check-input" type="checkbox" id="cbAgree" required><label class="form-check-label" for="cbAgree">Согласен(на) на <a href="#" onclick="return false">обработку персональных данных</a></label><div class="invalid-feedback">Нужно согласие, чтобы мы могли позвонить</div></div>
   <button class="btn btn-cta btn-lg w-100" type="submit">Жду звонка</button>
   <p class="note mt-2 mb-0">Звонок бесплатный. Номер не передаём третьим лицам. Не спрашиваем о диагнозах.</p>
  </form>
  <div id="cbDone" hidden class="text-center py-3">
   <div class="mx-auto mb-3 d-grid rounded-circle" style="width:64px;height:64px;place-items:center;background:var(--ink);color:#fff;font-size:1.8rem"><i class="bi bi-check-lg"></i></div>
   <h3 class="fs-4 fw-7">Заявка принята</h3>
   <p class="mb-1" id="cbDoneTxt"></p>
   <p class="text-2">Звонок будет с номера <b class="nowrap">+7 980 148-88-15</b> — пожалуйста, возьмите трубку.</p>
   <button class="btn btn-soft w-100" data-bs-dismiss="modal">Хорошо</button>
   <p class="note mt-2 mb-0">Прототип: заявка никуда не отправляется.</p>
  </div>
 </div></div></div></div>
<div class="toast-container position-fixed top-0 end-0 p-3"><div id="tst" class="toast align-items-center border-0 shadow" role="status" aria-live="polite"><div class="d-flex align-items-center gap-2 p-3"><i class="bi bi-check-circle-fill text-success fs-5"></i><div id="tstB" class="flex-grow-1"></div><div id="tstA"></div><button type="button" class="btn-close ms-1" data-bs-dismiss="toast" aria-label="Закрыть"></button></div></div></div>
<a class="proto-flag" href="index.html"><i class="bi bi-grid"></i> Все варианты</a>`;
  document.body.append(d);

  const phone = d.querySelector('#cbPhone');
  phone.addEventListener('input', () => {
    let v = phone.value.replace(/\D/g, ''); if (v[0] === '8' || v[0] === '7') v = v.slice(1); v = v.slice(0, 10);
    const p = ['+7 (', v.slice(0, 3), v.length > 3 ? ') ' + v.slice(3, 6) : '', v.length > 6 ? '-' + v.slice(6, 8) : '', v.length > 8 ? '-' + v.slice(8, 10) : ''];
    phone.value = v.length ? p.join('') : '';
  });
  d.querySelectorAll('.time-opts .chip').forEach(c => c.addEventListener('click', () => {
    d.querySelectorAll('.time-opts .chip').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-checked', 'false'); });
    c.classList.add('on'); c.setAttribute('aria-checked', 'true');
  }));
  d.querySelector('#cbForm').addEventListener('submit', e => {
    e.preventDefault();
    const digits = phone.value.replace(/\D/g, '').length;
    const ok1 = digits >= 11, ok2 = d.querySelector('#cbAgree').checked;
    phone.classList.toggle('is-invalid', !ok1); d.querySelector('#cbAgree').classList.toggle('is-invalid', !ok2);
    if (!ok1 || !ok2) return;
    const t = d.querySelector('.time-opts .on').dataset.t;
    d.querySelector('#cbDoneTxt').textContent = (t === 'Сейчас' ? 'Перезвоним в течение 15 минут' : t === 'Через час' ? 'Перезвоним примерно через час' : 'Перезвоним сегодня вечером') + ' на ' + phone.value + '.';
    d.querySelector('#cbForm').hidden = true; d.querySelector('#cbDone').hidden = false;
  });
  d.querySelector('[data-open-callback]').addEventListener('click', () => { bootstrap.Modal.getOrCreateInstance('#mCall').hide(); A.callback(A._ctx); });
}

A.call = p => {
  A._ctx = p;
  document.getElementById('mCallCtx').textContent = p ? 'Скажите консультанту: «' + p.name + '» — он сразу откроет нужное изделие.' : '';
  bootstrap.Modal.getOrCreateInstance('#mCall').show();
};
A.callback = (p, title) => {
  A._ctx = p;
  const f = document.getElementById('cbForm'); f.hidden = false; document.getElementById('cbDone').hidden = true;
  document.getElementById('mCbT').textContent = title || 'Перезвоним за 15 минут';
  document.getElementById('cbProd').innerHTML = p ? `<img src="${p.img}" alt="" width="64" height="64" style="object-fit:contain;border-radius:12px;background:var(--surface);padding:4px"><div><div class="fw-7">${esc(p.name)}</div><div class="text-2">от ${A.fmt(A.minPrice(p))}</div></div>` : '';
  bootstrap.Modal.getOrCreateInstance('#mCb').show();
};
A.toast = (html, action) => {
  document.getElementById('tstB').innerHTML = html;
  document.getElementById('tstA').innerHTML = action || '';
  bootstrap.Toast.getOrCreateInstance('#tst', { delay: 3500 }).show();
};

/* делегирование: data-call, data-callback, data-add */
document.addEventListener('click', e => {
  const c = e.target.closest('[data-call]'); if (c) { e.preventDefault(); A.call(A.byId(c.dataset.call)); return; }
  const cb = e.target.closest('[data-callback]'); if (cb) { e.preventDefault(); A.callback(A.byId(cb.dataset.callback), cb.dataset.title); return; }
  const ad = e.target.closest('[data-add]'); if (ad) {
    e.preventDefault(); const p = A.byId(ad.dataset.add);
    const sz = ad.dataset.size ? p.sizes.find(s => s.n === ad.dataset.size) : null;
    if (!sz && p.sizes.length > 1 && !ad.dataset.any) { location.hash = 'p-' + p.id; A.toast('Выберите размер'); return; }
    A.cart.add(p, sz);
  }
});

/* выбор размера: контейнер [data-sizes=id] */
A.sizesHTML = (p, cls) => p.sizes.length < 2 ? '' :
  `<div class="d-flex flex-wrap gap-2 ${cls || ''}" role="radiogroup" aria-label="Размер" data-sizes="${p.id}">` +
  p.sizes.map((s, i) => `<button type="button" class="size-btn${i === 0 ? ' on' : ''}" role="radio" aria-checked="${i === 0}" data-s="${esc(s.n)}">${esc(s.n)}${s.p !== p.sizes[0].p ? `<div class="small text-2 fw-normal">${A.fmt(s.p)}</div>` : ''}</button>`).join('') + '</div>';
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sizes] .size-btn'); if (!b) return;
  const box = b.parentElement, p = A.byId(box.dataset.sizes), s = p.sizes.find(x => x.n === b.dataset.s);
  box.querySelectorAll('.size-btn').forEach(x => { x.classList.remove('on'); x.setAttribute('aria-checked', 'false'); });
  b.classList.add('on'); b.setAttribute('aria-checked', 'true');
  document.querySelectorAll(`[data-add="${p.id}"]`).forEach(x => x.dataset.size = s.n);
  document.querySelectorAll(`[data-price="${p.id}"]`).forEach(x => x.textContent = A.fmt(s.p));
});
A.initSizes = p => { const s = p.sizes[0]; document.querySelectorAll(`[data-add="${p.id}"]`).forEach(x => x.dataset.size = s.n); };

/* корзина и оформление — общий экран */
A.cartHTML = () => {
  const items = A.cart.items();
  if (!items.length) return `<div class="text-center py-5"><div class="mx-auto mb-3 d-grid rounded-circle panel" style="width:72px;height:72px;place-items:center;font-size:1.8rem"><i class="bi bi-bag"></i></div><h1 class="h1x mb-2">Корзина пуста</h1><p class="text-2 mb-4">Выберите изделие в каталоге или закажите по телефону.</p><a href="#catalog" class="btn btn-primary btn-lg me-2 mb-2">В каталог</a><button class="btn btn-soft btn-lg mb-2" data-call>Позвонить</button></div>`;
  return `<h1 class="h1x mb-3">Оформление заказа</h1>
  <div class="row g-4">
   <div class="col-lg-7">
    <div class="panel p-3 p-md-4 mb-3">${items.map(i => `<div class="d-flex gap-3 align-items-center py-3 border-bottom"><img src="img/${i.id}.webp" alt="" width="76" height="76" style="object-fit:contain;border-radius:14px;background:var(--surface);padding:6px"><div class="flex-grow-1"><div class="fw-7">${esc(i.name)}</div><div class="text-2 small">${esc(i.size)}</div><div class="price mt-1">${A.fmt(i.price * i.q)}</div></div><div class="d-flex align-items-center gap-1"><button class="btn btn-soft btn-sm px-3" data-q="${esc(i.key)}" data-d="-1" aria-label="Меньше">−</button><span class="px-2 fw-7">${i.q}</span><button class="btn btn-soft btn-sm px-3" data-q="${esc(i.key)}" data-d="1" aria-label="Больше">+</button></div></div>`).join('')}
     <div class="d-flex justify-content-between pt-3 fs-5"><span>Итого</span><span class="price">${A.fmt(A.cart.total())}</span></div></div>
    <div class="help d-flex gap-3 align-items-center"><div class="ava">ОК</div><div class="flex-grow-1"><div class="fw-7">Удобнее по телефону?</div><div class="text-2 small">Оформим заказ за 5 минут, подскажем размер</div></div><button class="btn btn-call" data-call><i class="bi bi-telephone"></i><span class="d-none d-sm-inline"> Позвонить</span></button></div>
   </div>
   <div class="col-lg-5">
    <form id="coForm" class="card-p p-3 p-md-4" novalidate>
     <h2 class="fs-5 fw-7 mb-3">Куда доставить</h2>
     <label class="form-label" for="coName">Имя и фамилия</label><input id="coName" class="form-control mb-3" autocomplete="name" required>
     <label class="form-label" for="coPhone">Телефон</label><input id="coPhone" class="form-control mb-3" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7" required>
     <label class="form-label" for="coCity">Город</label><input id="coCity" class="form-control mb-3" autocomplete="address-level2" required>
     <div class="fw-7 mb-2">Способ получения</div>
     ${[['pvz', 'Пункт выдачи СДЭК', '2–5 дней · бесплатно'], ['post', 'Почта России', '5–10 дней · бесплатно'], ['cour', 'Курьер до двери', '2–4 дня · 390 ₽']].map((o, i) => `<label class="opt mb-2" for="dl${o[0]}"><input type="radio" name="dl" id="dl${o[0]}" ${i ? '' : 'checked'}><span class="ck"><i class="bi bi-check-lg"></i></span><span class="fw-7 d-block">${o[1]}</span><span class="small text-2">${o[2]}</span></label>`).join('')}
     <div class="alert alert-success d-flex gap-3 align-items-start mt-3 mb-3"><i class="bi bi-wallet2 fs-5"></i><div><b>Оплата при получении</b><div class="small">Сначала посмотрите изделие, потом платите. Возврат в течение года.</div></div></div>
     <div class="form-check mb-3"><input class="form-check-input" type="checkbox" id="coAgree" required><label class="form-check-label" for="coAgree">Согласен(на) на обработку персональных данных</label></div>
     <button class="btn btn-cta btn-lg w-100" type="submit">Заказать · ${A.fmt(A.cart.total())}</button>
     <p class="note mt-2 mb-0">После заказа консультант позвонит, чтобы подтвердить размер и адрес.</p>
    </form>
   </div>
  </div>`;
};
A.cartDone = () => `<div class="text-center py-5"><div class="mx-auto mb-3 d-grid rounded-circle" style="width:72px;height:72px;place-items:center;background:var(--ink);color:#fff;font-size:2rem"><i class="bi bi-check-lg"></i></div><h1 class="h1x mb-2">Спасибо, заказ принят</h1><p class="fs-5 mb-1">Консультант позвонит в течение 15 минут, чтобы подтвердить заказ.</p><p class="text-2">Звонок будет с номера <b>+7 980 148-88-15</b>. Вопросы — <b class="nowrap">${A.PHONE}</b>.</p><a href="#catalog" class="btn btn-primary btn-lg mt-2">Вернуться в каталог</a><p class="note mt-3">Прототип: заказ никуда не отправляется.</p></div>`;
A.bindCart = root => {
  root.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => { const it = A.cart.items().find(i => i.key === b.dataset.q); A.cart.setQ(b.dataset.q, it.q + (+b.dataset.d)); root.innerHTML = A.cartHTML(); A.bindCart(root); }));
  const f = root.querySelector('#coForm'); if (!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault(); let ok = true;
    f.querySelectorAll('[required]').forEach(i => { const bad = i.type === 'checkbox' ? !i.checked : !i.value.trim(); i.classList.toggle('is-invalid', bad); if (bad) ok = false; });
    if (!ok) return; A.cart.clear(); root.innerHTML = A.cartDone(); scrollTo(0, 0);
  });
};

/* cookie-баннер в одну строку */
function cookie() {
  if (store.get('cookie', false)) return;
  const c = document.createElement('div'); c.className = 'cookie'; c.setAttribute('role', 'region'); c.setAttribute('aria-label', 'Файлы cookie');
  c.innerHTML = '<span class="flex-grow-1">Используем cookie для работы сайта и статистики. <a href="#" onclick="return false">Подробнее</a></span><button class="btn btn-sm btn-primary">Принять</button><button class="btn btn-sm btn-soft">Только нужные</button>';
  c.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { store.set('cookie', 1); c.remove(); }));
  document.body.append(c);
}

/* роутер: #catalog, #p-<id>, #cart */
A.route = handlers => {
  const go = () => {
    const h = location.hash.slice(1) || 'catalog';
    if (h.startsWith('p-') && A.byId(h.slice(2))) handlers.product(A.byId(h.slice(2)));
    else if (h === 'cart') handlers.cart();
    else handlers.catalog();
    A.updateCart();
  };
  addEventListener('hashchange', () => { go(); scrollTo(0, 0); });
  go();
};

document.addEventListener('DOMContentLoaded', () => { inject(); cookie(); A.updateCart(); });
}
