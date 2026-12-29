/* Product_Card_Component: карточка товара в каталоге. productCardHTML(p) → строка; initProductCards(root) — синхронизация точек с листанием.
   p = {id,name,price,photos:n}. Путь к фото — p.base или window.PHOTO_BASE. */
/* z — части тела, t — назначение, g — тип изделия, r — число отзывов (для «Популярные») */
window.PRODUCTS=[
 {id:'pod32',name:'Подушка 32×32 см',price:7390,photos:6,rating:'4,9',med:1,z:['body','head','sleep'],g:'pillow',t:['insomnia','spine','bedsores'],c:['med','sleep','neckback'],r:112},
 {id:'maska',name:'Маска для сна',price:3930,old:4370,photos:6,rating:'4,8',med:1,z:['head','sleep'],g:'hats',t:['insomnia','headache'],c:['med','sleep','head'],r:95},
 {id:'tapki',name:'Тапки',price:7800,photos:6,rating:'4,8',z:['legs'],g:'shoes',t:['varicose'],c:['legs','feet'],r:68},
 {id:'poyas',name:'Пояс поясничный',price:5500,old:5900,photos:6,rating:'4,7',z:['body'],g:'wrap',t:['spine','joints'],c:['lumbar'],r:45},
 {id:'povyazka',name:'Универсальная повязка',price:9960,photos:6,rating:'4,8',med:1,z:['body','arms','legs'],g:'wrap',t:['joints','varicose','bedsores'],c:['med','legs','arms'],r:86},
 {id:'boty',name:'Тапки-боты',price:8700,photos:6,rating:'4,7',z:['legs'],g:'shoes',t:['varicose'],c:['legs','feet'],r:68},
 {id:'shapka',name:'Шапка',price:6900,photos:6,rating:'4,7',z:['head','sleep'],g:'hats',t:['headache','insomnia'],c:['head','sleep'],r:62},
 {id:'matras',name:'Матрас двуспальный',price:89700,photos:6,rating:'4,9',z:['body','head','legs','sleep'],g:'mattress',t:['bedsores','insomnia'],c:['sleep'],r:39},
 {id:'zhilet',name:'Жилет',price:12890,photos:6,rating:'4,7',z:['body'],g:'vests',t:['spine','joints'],c:['neckback','lumbar'],r:27},
 {id:'s1',name:'Повязка на ногу S1',price:9960,old:10657,photos:6,rating:'4,7',med:1,z:['legs'],g:'wrap',t:['varicose'],c:['med','legs'],r:24},
 {id:'sidushka',name:'Подушка-сидушка',price:7390,photos:5,rating:'4,8',med:1,z:['body'],g:'pillow',t:['bedsores','spine'],c:['med','pelvis'],r:23},
 {id:'bandazh',name:'Шейный бандаж',price:3590,photos:6,rating:'4,6',z:['body'],g:'wrap',t:['spine'],c:['neck','neckback'],r:22},
 {id:'nakolennik',name:'Наколенник',price:5890,photos:6,rating:'4,6',z:['legs'],g:'wrap',t:['joints'],c:['legs'],r:13},
 {id:'stelki',name:'Стельки',price:2490,photos:6,rating:'4,5',z:['legs'],g:'shoes',t:['varicose'],c:['feet','legs'],r:10},
 {id:'pod4050',name:'Подушка 40×50 см',price:21490,photos:6,rating:'4,9',med:1,z:['head','body','sleep'],g:'pillow',t:['insomnia','stroke','headache'],c:['med','sleep','head'],r:112},
 {id:'pod5070',name:'Подушка 50×70 см',price:29490,photos:6,rating:'4,8',med:1,z:['head','body','sleep'],g:'pillow',t:['insomnia','stroke','headache'],c:['med','sleep','head'],r:112}];
PRODUCTS.forEach(x=>x.rate=parseFloat(x.rating.replace(',','.')));
window.fmtPrice=n=>n.toLocaleString('ru-RU').replace(/[\s,]/g,'\u00a0')+'\u00a0₽';
/* Кнопка «В корзину» и её состояния. qty 0 — красная кнопка; qty ≥ 1 — счётчик «− В корзине: N шт. +».
   Максимум 99 (плюс неактивен). Минус при 1 убирает товар — возвращается красная кнопка. */
window.PC_MAX=99;
/* NO_QTY=true (десктоп-страницы): количества нет, оно выбирается в корзине; после добавления — зелёная ссылка «В корзине» на CART_URL */
window.pcBuyHTML=q=>q>0&&window.NO_QTY?`<a class="btn pc-in" href="${window.CART_URL||'#'}"><i data-icon="check"></i>В корзине</a>`:q<1?'<button class="btn btn-primary accent" data-buy type="button"><i data-icon="cart"></i>В корзину</button>'
 :`<div class="pc-step" role="group" aria-label="Количество в корзине"><button class="btn btn-secondary white ok" type="button" data-d="-1" aria-label="${q===1?'Убрать из корзины':'Убрать одну'}"><i data-icon="minus"></i></button><span class="pc-step-t" aria-live="polite"><span class="pc-step-l">В корзине: </span><b>${q}&nbsp;шт.</b></span><button class="btn btn-secondary white ok" type="button" data-d="1" aria-label="Добавить ещё"${q>=PC_MAX?' disabled':''}><i data-icon="plus"></i></button></div>`;
window.pcSetQty=(card,q)=>{const a=card.querySelector('.pc-act'),was=+a.dataset.qty;a.dataset.qty=q;a.innerHTML=pcBuyHTML(q);hydrateIcons(a);
 if(was===0&&q>0)a.firstElementChild.classList.add('grow');
 const keep=q>0?(was>q?a.querySelector('[data-d="-1"]'):a.querySelector('[data-d="1"]:not(:disabled)')||a.querySelector('[data-d="-1"]')):a.querySelector('[data-buy]');
 if(window.NO_QTY)a.firstElementChild.focus({preventScroll:true});else if(keep&&was>0&&q>0)keep.focus({preventScroll:true});
 card.dispatchEvent(new CustomEvent('cart-change',{bubbles:true,detail:{qty:q}}));};
/* CARD_PLAIN=true — карточка без избранного (десктоп-каталог); на фото снизу рейтинг, у медицинских над ним через 8 зелёный тег */
window.productCardHTML=p=>`<article class="pcard${p.med?' is-med':''}" data-c="Product_Card_Component" data-id="${p.id}">
 <div class="pc-photo"><div class="pc-gal">${Array.from({length:p.photos},(_,i)=>`<div class="pc-sl"><img src="${p.base||PHOTO_BASE}${p.id}-${i+1}.webp" alt="${i?'':p.name}" loading="lazy"></div>`).join('')}</div>
  ${window.CARD_PLAIN?`<div class="pc-tags">${p.med?'<span class="tag-med s"><i data-icon="shield"></i>Мед. изделие</span>':''}${p.rating?`<span class="tag tag-rating s" role="img" aria-label="Рейтинг ${p.rating}"><i data-icon="star"></i>${p.rating}</span>`:''}</div>`:`<div class="pc-tags"><span class="tag tag-rating"><i data-icon="star" data-size="20"></i>${p.rating}</span></div>
  <button class="pc-fav" type="button" aria-pressed="false" aria-label="В избранное"><i data-icon="heart"></i></button>`}</div>
 <div class="pc-dots" aria-hidden="true">${Array.from({length:p.photos},(_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>
 <div class="pc-body"><div class="pc-text"><div class="pc-pr"><b class="pc-price${p.old?' sale':''}">${fmtPrice(p.price)}</b>${p.old?`<s class="pc-old"><span class="sr">Старая цена </span>${fmtPrice(p.old)}</s>`:''}</div><a class="pc-name" href="${p.href||'#'}" title="${p.name}">${p.name}</a></div>
 <div class="pc-act" data-qty="0">${pcBuyHTML(0)}</div></div></article>`;
window.initProductCards=root=>{root.addEventListener('click',e=>{const buy=e.target.closest('[data-buy]'),st=e.target.closest('.pc-step button');if(buy||st){const c=(buy||st).closest('.pcard'),q=+c.querySelector('.pc-act').dataset.qty;pcSetQty(c,buy?1:Math.min(PC_MAX,Math.max(0,q+ +st.dataset.d)));return;}
  const b=e.target.closest('.pc-fav');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Убрать из избранного':'В избранное');});
 root.addEventListener('scroll',e=>{
 const g=e.target;if(!g.classList||!g.classList.contains('pc-gal'))return;
 const i=Math.round(g.scrollLeft/g.clientWidth);
 g.closest('.pcard').querySelectorAll('.pc-dots i').forEach((d,k)=>d.classList.toggle('on',k===i));},{capture:true,passive:true});};
