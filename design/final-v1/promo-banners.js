/* Promo_Banners_Component — карусель рекламных баннеров вверху каталога.
   promoBannersHTML(list): list = [{kind:'primary'|'soft'|'white', tag, title, text, img?, href}]
   initPromoBanners(root): синхронизирует точки с прокруткой. */
window.PROMO_BANNERS=[
 {kind:'primary',tag:'Акция',title:'1+1',text:'Второе изделие — в&nbsp;подарок',img:'pod32-1.webp',href:'#'},
 {kind:'soft',title:'Оплата при получении',text:'Платите, когда изделие у вас в руках',href:'#'},
 {kind:'white',title:'Гарантия 1 год',text:'Заменим изделие, если оно повредится',href:'#'}
];
window.promoBannersHTML=(list=window.PROMO_BANNERS,base=window.PHOTO_BASE||'')=>`<section class="promo" data-c="Promo_Banners_Component" aria-label="Акции и предложения"><div class="promo-track">${list.map((b,i)=>`<a class="promo-b ${b.kind}${b.img?' has-img':''}" href="${b.href||'#'}" aria-label="${(b.tag?b.tag+' ':'')+b.title}. ${b.text}"><span class="pb-text">${b.tag?`<span class="pb-tag">${b.tag}</span>`:''}<b class="pb-title">${b.title}</b><span class="pb-sub">${b.text}</span></span>${b.img?`<img class="pb-img" src="${base}${b.img}" alt="" loading="${i?'lazy':'eager'}">`:''}</a>`).join('')}</div><div class="pc-dots promo-dots" aria-hidden="true">${list.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div></section>`;
window.initPromoBanners=(root=document)=>root.querySelectorAll('.promo').forEach(p=>{
 const tr=p.querySelector('.promo-track'),dots=[...p.querySelectorAll('.promo-dots i')],sl=[...tr.children];
 const on=()=>{let k=0,best=1e9;sl.forEach((s,i)=>{const d=Math.abs(s.offsetLeft-tr.scrollLeft-parseFloat(getComputedStyle(tr).paddingLeft));if(d<best){best=d;k=i}});dots.forEach((d,i)=>d.classList.toggle('on',i===k));};
 tr.addEventListener('scroll',()=>requestAnimationFrame(on),{passive:true});on();});
