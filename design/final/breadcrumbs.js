/* Breadcrumbs_Component, поведение: все крошки занимают максимум 2 строки.
   breadcrumbsHTML([[текст, ссылка], …, [текст текущей страницы]]) → строка; после вставки — initBreadcrumbs(root).
   Не влезло в 2 строки → сокращаем: Главная › … › предыдущая страница › текущая в одну строку, длинные названия (предыдущая и текущая) обрезаются «…».
   Если скрывать нечего (3 крошки и меньше) — крошки остаются, длинные названия обрезаются «…». Название последней крошки = название страницы/товара. */
(()=>{
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 const sep='<i data-icon="chevron-right" data-size="20"></i>';
 const item=(c,last)=>last?`<b aria-current="page">${c[0]}</b>`:`<a href="${c[1]||'#'}">${c[0]}</a>`;
 const build=(items,short)=>{let it=items.map((c,i)=>[c,i===items.length-1]);
  if(short&&items.length>=4){const n=items.length;return [item(items[0]),'<span class="bc-more" aria-label="Скрытые страницы">…</span>',item(items[n-2]),item(items[n-1],1)].join(sep)}
  return it.map(([c,l])=>item(c,l)).join(sep)};
 window.breadcrumbsHTML=items=>`<nav class="breadcrumbs" aria-label="Хлебные крошки" data-bc="${esc(JSON.stringify(items))}">${build(items,false)}</nav>`;
 const fit=nav=>{const items=JSON.parse(nav.dataset.bc),lh=parseFloat(getComputedStyle(nav).lineHeight)||20;
  nav.classList.remove('bc-clip','bc-short');nav.innerHTML=build(items,false);hydrateIcons(nav);
  if(nav.scrollHeight>lh*2+1){nav.innerHTML=build(items,true);hydrateIcons(nav);nav.classList.add('bc-clip');nav.classList.toggle('bc-short',items.length>=4)}};
 window.initBreadcrumbs=root=>{const run=()=>root.querySelectorAll('.breadcrumbs[data-bc]').forEach(fit);run();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run);let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;run()}})};
})();
