window.fmtPrice=n=>n.toLocaleString('ru-RU').replace(/[\s,]/g,'\u00a0')+'\u00a0₽';
/* Кнопка карточки: 0 — красная «В корзину», 1 — зелёная «В корзине» (второе нажатие убирает). Количество выбирается на странице корзины. */
window.pcBuyHTML=q=>q?'<button class="btn pc-in" type="button" aria-label="В корзине, убрать"><i data-icon="check"></i>В корзине</button>'
 :'<button class="btn btn-primary accent" data-buy type="button"><i data-icon="cart"></i>В корзину</button>';
window.productCardHTML=p=>`<article class="pcard${p.med?' is-med':''}" data-id="${p.id}">
 <div class="pc-photo"><div class="pc-gal">${p.images.map((img,i)=>`<a href="${escHTML(p.href)}" class="pc-sl" ${i?'tabindex="-1" aria-hidden="true"':''}><img src="${escHTML(img)}" alt="${escHTML(p.name)}" loading="lazy"></a>`).join('')}</div>
 ${p.med?'<div class="pc-tags"><span class="tag-med s"><i data-icon="shield"></i>Мед. изделие</span></div>':''}</div>
 <div class="pc-dots" aria-hidden="true">${p.images.map((_,i)=>i?'<i></i>':'<i class="on"></i>').join('')}</div>
 <div class="pc-body"><div class="pc-text"><div class="pc-pr"><b class="pc-price${p.old?' sale':''}">${p.price?fmtPrice(p.price):'Цена уточняется'}</b>
 ${p.old?'<s class="pc-old">'+fmtPrice(p.old)+'</s>':''}</div>
 <a class="pc-name" href="${escHTML(p.href)}" title="${escHTML(p.name)}">${escHTML(p.name)}</a></div>
 <div class="pc-act"></div><p class="cart-message" role="alert" hidden></p></div></article>`;
window.initProductCards=root=>{
 root.addEventListener('scroll',e=>{
 const g=e.target;if(!g.classList||!g.classList.contains('pc-gal'))return;
 const i=Math.round(g.scrollLeft/g.clientWidth);
 g.closest('.pcard').querySelectorAll('.pc-dots i').forEach((d,k)=>d.classList.toggle('on',k===i));},{capture:true,passive:true});};
