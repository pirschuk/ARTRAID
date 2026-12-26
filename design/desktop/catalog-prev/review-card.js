/* Review_Card_Component: карточка отзыва. reviewCardHTML({name,text,idx},{full}) → строка; initReviewCards(root) — показывает «Читать полностью», только если текст не поместился.
   Состав сверху вниз: видео · 12 · 5 звёзд · 12 · имя автора (до 2 строк, дальше «…») · 8 · сообщение (до 4 строк, дальше «…») · 8 · «Читать полностью» (Button Text, слева).
   page:true — карточка на странице «Все отзывы»: белая подложка, весь текст без обрезки, без кнопки; full:true — без обрезки и без видео-превью обрезки (для шторки «Все отзывы»); клик по кнопке — событие через data-rv-full="<idx>". */
window.reviewCardHTML=(r,o={})=>{
 const ic=(n,s)=>`<i data-icon="${n}"${s?` data-size="${s}"`:''}></i>`;
 return `<article class="rv${o.full?' full':''}${o.page?' page':''}" data-c="Review_Card_Component"><div class="rv-vid" role="img" aria-label="Видеоотзыв"><span>${ic('play')}</span></div>
  <div class="rv-stars" role="img" aria-label="Оценка 5 из 5">${ic('star',16).repeat(5)}</div>
  <h3 class="rv-name">${r.name}</h3><p class="rv-text">${r.text}</p>
  <button class="btn btn-text m rv-more" type="button" data-rv-full="${r.idx}" hidden>Читать полностью</button></article>`};
window.initReviewCards=root=>{const run=()=>root.querySelectorAll('.rv:not(.full):not(.page)').forEach(c=>{const t=c.querySelector('.rv-text');c.querySelector('.rv-more').hidden=!(t.scrollHeight>t.clientHeight+1)});
 run();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run);addEventListener('resize',run)};
