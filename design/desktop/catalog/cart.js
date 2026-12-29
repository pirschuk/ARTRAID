/* Корзина: что добавлено, общая для каталога и страницы товара. Хранится в браузере (localStorage), пока не подключена корзина сайта.
   Ключ — «id|размер|наполнение». Количества здесь нет, оно выбирается на странице корзины.
   Кнопка на карточке: первое нажатие добавляет (у товара с вариантами сначала окно выбора, variants.js), второе убирает.
   Каждое изменение — событие cart-change на document: detail {key, on, count}. Число на корзине — сколько разных товаров добавлено. */
{
const NAME='artraid-cart';let set=new Set();
const load=()=>{try{set=new Set(JSON.parse(localStorage.getItem(NAME))||[]);}catch(e){}};load();
const of=id=>[...set].filter(k=>k.startsWith(id+'|'));
const fire=(key,on)=>document.dispatchEvent(new CustomEvent('cart-change',{detail:{key,on,count:set.size}}));
window.Cart={has:k=>set.has(k),of,get count(){return set.size;},
 set(k,on){on?set.add(k):set.delete(k);try{localStorage.setItem(NAME,JSON.stringify([...set]));}catch(e){}fire(k,on);}};
/* карточки: перерисовываем только те, у которых состояние изменилось */
const paint=()=>document.querySelectorAll('.pcard[data-id] .pc-act').forEach(a=>{const c=a.closest('.pcard'),q=of(c.dataset.id).length?1:0;if(+a.dataset.qty===q)return;
 const f=a.contains(document.activeElement);a.dataset.qty=q;a.innerHTML=pcBuyHTML(q);hydrateIcons(a);if(f)a.firstElementChild.focus({preventScroll:true});});
const badge=()=>document.querySelectorAll('a[aria-label^="Корзина"]').forEach(b=>{const n=set.size;b.setAttribute('aria-label','Корзина'+(n?', товаров: '+n:''));
 let e=b.querySelector('.badge');if(!n)return e?.remove();if(!e){e=document.createElement('b');e.className='badge red cart-n';b.append(e);}e.textContent=n>99?'99+':n;});
const sync=()=>{paint();badge();};
document.addEventListener('cart-change',sync);
/* раньше обработчика счётчика в product-card.js */
document.addEventListener('click',e=>{const b=e.target.closest?.('.pcard[data-id] .pc-act button');if(!b)return;e.stopPropagation();
 const c=b.closest('.pcard'),p=PRODUCTS.find(x=>x.id==c.dataset.id),keys=of(p.id);
 if(keys.length)keys.forEach(k=>Cart.set(k,false));else if(p.sizes||p.fills)openVariants(p,b);else Cart.set(p.id+'||',true);},true);
addEventListener('storage',e=>{if(e.key===NAME){load();fire('',false);}});
addEventListener('pageshow',e=>{if(e.persisted){load();fire('',false);}});
/* карточки, которые появились после фильтра или «Показать ещё» */
document.addEventListener('DOMContentLoaded',()=>{sync();const l=document.querySelector('.cards');if(l)new MutationObserver(paint).observe(l,{childList:true});});
}
