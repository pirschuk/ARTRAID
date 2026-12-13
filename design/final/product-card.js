/* Product_Card_Component: карточка товара в каталоге. productCardHTML(p) → строка; initProductCards(root) — синхронизация точек с листанием.
   p = {id,name,price,photos:n}. Путь к фото — window.PHOTO_BASE. */
window.PRODUCTS=[
 {id:'pod32',name:'Подушка 32×32 см',price:7390,photos:6},
 {id:'maska',name:'Маска для сна',price:3930,photos:6},
 {id:'tapki',name:'Тапки',price:7800,photos:6},
 {id:'poyas',name:'Пояс поясничный',price:5500,photos:6}];
window.fmtPrice=n=>n.toLocaleString('ru-RU').replace(/[\s,]/g,'\u00a0')+'\u00a0₽';
window.productCardHTML=p=>`<article class="pcard" data-c="Product_Card_Component">
 <div class="pc-photo"><div class="pc-gal">${Array.from({length:p.photos},(_,i)=>`<div class="pc-sl"><img src="${PHOTO_BASE}${p.id}-${i+1}.webp" alt="${i?'':p.name}" loading="lazy"></div>`).join('')}</div></div>
 <div class="pc-dots" aria-hidden="true">${Array.from({length:p.photos},(_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>
 <div class="pc-body"><div class="pc-text"><b class="pc-price">${fmtPrice(p.price)}</b><a class="pc-name" href="#">${p.name}</a></div>
 <button class="pc-buy" type="button"><i data-icon="cart"></i>В корзину</button></div></article>`;
window.initProductCards=root=>root.addEventListener('scroll',e=>{
 const g=e.target;if(!g.classList||!g.classList.contains('pc-gal'))return;
 const i=Math.round(g.scrollLeft/g.clientWidth);
 g.closest('.pcard').querySelectorAll('.pc-dots i').forEach((d,k)=>d.classList.toggle('on',k===i));},{capture:true,passive:true});
