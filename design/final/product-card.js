/* Product_Card_Component: карточка товара в каталоге. productCardHTML(p) → строка; initProductCards(root) — синхронизация точек с листанием.
   p = {id,name,price,photos:n}. Путь к фото — window.PHOTO_BASE. */
window.PRODUCTS=[
 {id:'pod32',name:'Подушка 32×32 см',price:7390,photos:6,rating:'4,9',med:1},
 {id:'maska',name:'Маска для сна',price:3930,photos:6,rating:'4,8',med:1},
 {id:'tapki',name:'Тапки',price:7800,photos:6,rating:'4,8'},
 {id:'poyas',name:'Пояс поясничный',price:5500,photos:6,rating:'4,7'}];
window.fmtPrice=n=>n.toLocaleString('ru-RU').replace(/[\s,]/g,'\u00a0')+'\u00a0₽';
window.productCardHTML=p=>`<article class="pcard" data-c="Product_Card_Component">
 <div class="pc-photo"><div class="pc-gal">${Array.from({length:p.photos},(_,i)=>`<div class="pc-sl"><img src="${PHOTO_BASE}${p.id}-${i+1}.webp" alt="${i?'':p.name}" loading="lazy"></div>`).join('')}</div>
  <div class="pc-tags"><span class="tag tag-rating"><i data-icon="star" data-size="20"></i>${p.rating}</span>${p.med?'<span class="tag tag-med"><span class="long">Медицинское изделие</span><span class="short">Медизделие</span></span>':''}</div>
  <button class="pc-fav" type="button" aria-pressed="false" aria-label="В избранное"><i data-icon="heart"></i></button></div>
 <div class="pc-dots" aria-hidden="true">${Array.from({length:p.photos},(_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>
 <div class="pc-body"><div class="pc-text"><b class="pc-price">${fmtPrice(p.price)}</b><a class="pc-name" href="#">${p.name}</a></div>
 <button class="pc-buy" type="button"><i data-icon="cart"></i>В корзину</button></div></article>`;
window.initProductCards=root=>{root.addEventListener('click',e=>{const b=e.target.closest('.pc-fav');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Убрать из избранного':'В избранное');});
 root.addEventListener('scroll',e=>{
 const g=e.target;if(!g.classList||!g.classList.contains('pc-gal'))return;
 const i=Math.round(g.scrollLeft/g.clientWidth);
 g.closest('.pcard').querySelectorAll('.pc-dots i').forEach((d,k)=>d.classList.toggle('on',k===i));},{capture:true,passive:true});};
