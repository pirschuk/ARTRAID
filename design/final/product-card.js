/* Product_Card_Component: карточка товара в каталоге. productCardHTML(p) → строка; initProductCards(root) — синхронизация точек с листанием.
   p = {id,name,price,photos:n}. Путь к фото — window.PHOTO_BASE. */
/* z — части тела, t — назначение, g — тип изделия, r — число отзывов (для «Популярные») */
window.PRODUCTS=[
 {id:'pod32',name:'Подушка 32×32 см',price:7390,photos:6,rating:'4,9',med:1,z:['body','head','sleep'],g:'pillow',t:['insomnia','spine','bedsores'],c:['med','sleep','neckback'],d:['spine','hyper','care'],r:112},
 {id:'maska',name:'Маска для сна',price:3930,photos:6,rating:'4,8',med:1,z:['head','sleep'],g:'hats',t:['insomnia','headache'],c:['med','sleep','head'],d:['hyper'],r:95},
 {id:'tapki',name:'Тапки',price:7800,photos:6,rating:'4,8',z:['legs'],g:'shoes',t:['varicose'],c:['legs','feet'],d:['veins'],r:68},
 {id:'poyas',name:'Пояс поясничный',price:5500,photos:6,rating:'4,7',z:['body'],g:'wrap',t:['spine','joints'],c:['lumbar'],d:['spine','joints'],r:45},
 {id:'povyazka',name:'Универсальная повязка',price:9960,photos:6,rating:'4,8',med:1,z:['body','arms','legs'],g:'wrap',t:['joints','varicose','bedsores'],c:['med','legs','arms'],d:['joints','veins','care'],r:86},
 {id:'boty',name:'Тапки-боты',price:8700,photos:6,rating:'4,7',z:['legs'],g:'shoes',t:['varicose'],c:['legs','feet'],d:['veins'],r:68},
 {id:'shapka',name:'Шапка',price:6900,photos:6,rating:'4,7',z:['head','sleep'],g:'hats',t:['headache','insomnia'],c:['head','sleep'],d:['hyper'],r:62},
 {id:'matras',name:'Матрас двуспальный',price:89700,photos:6,rating:'4,9',z:['body','head','legs','sleep'],g:'mattress',t:['bedsores','insomnia'],c:['sleep'],d:['bedsores','care'],r:39},
 {id:'zhilet',name:'Жилет',price:12890,photos:6,rating:'4,7',z:['body'],g:'vests',t:['spine','joints'],c:['neckback','lumbar'],d:['spine'],r:27},
 {id:'s1',name:'Повязка на ногу S1',price:9960,photos:6,rating:'4,7',med:1,z:['legs'],g:'wrap',t:['varicose'],c:['med','legs'],d:['veins'],r:24},
 {id:'sidushka',name:'Подушка-сидушка',price:7390,photos:5,rating:'4,8',med:1,z:['body'],g:'pillow',t:['bedsores','spine'],c:['med','pelvis'],d:['bedsores','care','spine'],r:23},
 {id:'bandazh',name:'Шейный бандаж',price:3590,photos:6,rating:'4,6',z:['body'],g:'wrap',t:['spine'],c:['neck','neckback'],d:['spine'],r:22},
 {id:'nakolennik',name:'Наколенник',price:5890,photos:6,rating:'4,6',z:['legs'],g:'wrap',t:['joints'],c:['legs'],d:['joints'],r:13},
 {id:'stelki',name:'Стельки',price:2490,photos:6,rating:'4,5',z:['legs'],g:'shoes',t:['varicose'],c:['feet','legs'],d:['veins'],r:10},
 {id:'pod4050',name:'Подушка 40×50 см',price:21490,photos:6,rating:'4,9',med:1,z:['head','body','sleep'],g:'pillow',t:['insomnia','stroke','headache'],c:['med','sleep','head'],d:['stroke','cns','hyper'],r:112},
 {id:'pod5070',name:'Подушка 50×70 см',price:29490,photos:6,rating:'4,8',med:1,z:['head','body','sleep'],g:'pillow',t:['insomnia','stroke','headache'],c:['med','sleep','head'],d:['stroke','cns','hyper'],r:112}];
PRODUCTS.forEach(x=>x.rate=parseFloat(x.rating.replace(',','.')));
/* Витрина тегов категорий: по карточке на каждую категорию и на каждую пару категорий (10 + 45), чтобы посмотреть все теги и их пересечения.
   Фото и остальные поля берутся у реальных товаров, поэтому у них реальные названия цены и фото, а имя показывает набор тегов. */
window.TAG_DEMO=(()=>{const ids=Object.keys(CAT_TAGS),lab=c=>CAT_TAGS[c][0],out=[];let n=0;
 const add=cs=>{const b=PRODUCTS[n++%PRODUCTS.length];out.push({...b,id:b.id,name:'Теги: '+cs.map(lab).join(' + '),med:cs.includes('med')?1:0,c:cs,r:1});};
 ids.forEach(c=>add([c]));ids.forEach((a,i)=>ids.slice(i+1).forEach(b=>add([a,b])));return out;})();

window.fmtPrice=n=>n.toLocaleString('ru-RU').replace(/[\s,]/g,'\u00a0')+'\u00a0₽';
/* Кнопка «В корзину» и её состояния. qty 0 — красная кнопка; qty ≥ 1 — счётчик «− В корзине: N шт. +».
   Максимум 99 (плюс неактивен). Минус при 1 убирает товар — возвращается красная кнопка. */
window.PC_MAX=99;
window.pcBuyHTML=q=>q<1?'<button class="btn btn-primary accent" data-buy type="button"><i data-icon="cart"></i>В корзину</button>'
 :`<div class="pc-step" role="group" aria-label="Количество в корзине"><button class="btn btn-secondary white ok" type="button" data-d="-1" aria-label="${q===1?'Убрать из корзины':'Убрать одну'}"><i data-icon="minus"></i></button><span class="pc-step-t" aria-live="polite"><span class="pc-step-l">В корзине: </span><b>${q}&nbsp;шт.</b></span><button class="btn btn-secondary white ok" type="button" data-d="1" aria-label="Добавить ещё"${q>=PC_MAX?' disabled':''}><i data-icon="plus"></i></button></div>`;
window.pcSetQty=(card,q)=>{const a=card.querySelector('.pc-act'),was=+a.dataset.qty;a.dataset.qty=q;a.innerHTML=pcBuyHTML(q);hydrateIcons(a);
 if(was===0&&q>0)a.firstElementChild.classList.add('grow');
 const keep=q>0?(was>q?a.querySelector('[data-d="-1"]'):a.querySelector('[data-d="1"]:not(:disabled)')||a.querySelector('[data-d="-1"]')):a.querySelector('[data-buy]');
 if(keep&&was>0&&q>0)keep.focus({preventScroll:true});
 card.dispatchEvent(new CustomEvent('cart-change',{bubbles:true,detail:{qty:q}}));};
window.productCardHTML=p=>`<article class="pcard" data-c="Product_Card_Component">
 <div class="pc-photo"><div class="pc-gal">${Array.from({length:p.photos},(_,i)=>`<div class="pc-sl"><img src="${PHOTO_BASE}${p.id}-${i+1}.webp" alt="${i?'':p.name}" loading="lazy"></div>`).join('')}</div>
  <div class="pc-tags"><span class="tag tag-rating"><i data-icon="star" data-size="20"></i>${p.rating}</span>${p.c.slice(0,2).map(c=>{const n=CAT_TAGS[c];return `<span class="tag tag-cat" data-cat="${c}">${n[1]?`<span class="long">${n[0]}</span><span class="short">${n[1]}</span>`:n[0]}</span>`;}).join('')}</div>
  <button class="pc-fav" type="button" aria-pressed="false" aria-label="В избранное"><i data-icon="heart"></i></button></div>
 <div class="pc-dots" aria-hidden="true">${Array.from({length:p.photos},(_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>
 <div class="pc-body"><div class="pc-text"><b class="pc-price">${fmtPrice(p.price)}</b><a class="pc-name" href="#">${p.name}</a></div>
 <div class="pc-act" data-qty="0">${pcBuyHTML(0)}</div></div></article>`;
window.initProductCards=root=>{root.addEventListener('click',e=>{const buy=e.target.closest('[data-buy]'),st=e.target.closest('.pc-step button');if(buy||st){const c=(buy||st).closest('.pcard'),q=+c.querySelector('.pc-act').dataset.qty;pcSetQty(c,buy?1:Math.min(PC_MAX,Math.max(0,q+ +st.dataset.d)));return;}
  const b=e.target.closest('.pc-fav');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Убрать из избранного':'В избранное');});
 root.addEventListener('scroll',e=>{
 const g=e.target;if(!g.classList||!g.classList.contains('pc-gal'))return;
 const i=Math.round(g.scrollLeft/g.clientWidth);
 g.closest('.pcard').querySelectorAll('.pc-dots i').forEach((d,k)=>d.classList.toggle('on',k===i));},{capture:true,passive:true});};
