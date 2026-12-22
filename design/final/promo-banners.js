/* Promo_Banners_Component — зацикленная лента рекламных баннеров в каталоге: под крошками, над заголовком.
   Баннер = картинка 12:5 шириной с карточку (экран − 32), между баннерами 8, края соседних видны. Точек и стрелок нет.
   PROMO_BANNERS: [{img:'путь к картинке 720×300', alt, href}] — wide — широкая картинка для экранов от 768 px (ставит только десктоп); без img показывается серая заглушка «место под баннер». */
window.PROMO_BANNERS=[
 {img:'banner-rating.svg',alt:'Акция 1+1. При покупке одного товара второй в подарок',href:'#'},
 {alt:'Баннер 2',label:'Баннер 2',href:'#'},
 {alt:'Баннер 3',label:'Баннер 3',href:'#'}
];
window.promoBannersHTML=(list=window.PROMO_BANNERS)=>{
 const url=f=>/^(https?:|\/|\.)/.test(f)?f:(window.PHOTO_BASE||'')+f;
 const one=(b,i,c)=>`<a class="promo-b${c?' cl':''}" href="${b.href||'#'}" aria-label="${b.alt||''}"${c?' tabindex="-1" aria-hidden="true"':''}>${b.img?`<picture>${b.wide?`<source media="(min-width:768px)" srcset="${url(b.wide)}">`:''}<img src="${url(b.img)}" alt="" loading="${i?'lazy':'eager'}"></picture>`:`<span class="stub promo-stub">${b.label||'Место под баннер'}<small>720×300 px · 12:5</small></span>`}<span class="promo-tag">${b.tag||'реклама'}</span></a>`;
 return `<section class="promo" data-c="Promo_Banners_Component" aria-label="Акции и предложения"><div class="promo-track">${[0,1,2].map(k=>list.map((b,i)=>one(b,i,k!==1)).join('')).join('')}</div></section>`;};
window.initPromoBanners=(root=document)=>root.querySelectorAll('.promo').forEach(p=>{
 const tr=p.querySelector('.promo-track'),n=tr.children.length/3;
 const step=()=>tr.children[1].offsetLeft-tr.children[0].offsetLeft;
 const jump=d=>{tr.style.scrollSnapType='none';tr.scrollLeft+=d;requestAnimationFrame(()=>tr.style.scrollSnapType='');};
 const home=()=>{tr.style.scrollSnapType='none';tr.scrollLeft=n*step();requestAnimationFrame(()=>tr.style.scrollSnapType='');};
 let t;const fix=()=>{const s=step(),i=Math.round(tr.scrollLeft/s);if(i<n)jump(n*s);else if(i>=2*n)jump(-n*s);};
 tr.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(fix,120);},{passive:true});
 if('onscrollend' in window)tr.addEventListener('scrollend',fix);
 addEventListener('resize',home);home();});
