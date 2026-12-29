/* Данные каталога и корзина сайта (WooCommerce Store API).
   Наружу: PRODUCTS, SECTIONS, Cart и connectCart(root,cards) — его вызывает catalog.js. */
const {items:PRODUCTS,groups:SECTIONS}=JSON.parse(document.getElementById('store-data').textContent);
window.MORE_STEP=2;

/* Одно изделие с разным наполнением на сайте заведено двумя товарами. В каталоге это одна карточка с выбором.
   {id карточки: [[название, пояснение, id товара WooCommerce]]}. Если хотя бы одного товара нет в данных или его нельзя купить, карточки остаются раздельными. */
const FILLS={6883:[['Плотнее и выше','2/3 объёма',6883],['Мягче и ниже','1/2 объёма',978]]};

{
 const byId=new Map(PRODUCTS.map(p=>[p.id,p]));
 PRODUCTS.forEach((p,i)=>{
  p.med=SECTIONS.category.med.ids.includes(p.id);
  p.r=PRODUCTS.length-i;
  /* из {name,slug,price} в вид, который понимает variants.js: [название, цена, наполнения, slug]; от дешёвого к дорогому */
  p.sizes=p.sizes.length?p.sizes.map(s=>[s.name,s.price,null,s.slug]).sort((a,b)=>a[1]-b[1]):null;
  if(p.sizes)p.price=p.sizes[0][1];
 });
 for(const [id,list] of Object.entries(FILLS)){
  const card=byId.get(+id),parts=list.map(f=>byId.get(f[2]));
  if(!card||!parts.every(p=>p?.buy&&p.price))continue;
  card.fills=list.map(([name,note,pid])=>[name,note,byId.get(pid).price,pid]).sort((a,b)=>a[2]-b[2]);
  card.price=card.fills[0][2];
  parts.forEach(p=>{
   if(p===card)return;
   p.inside=card.id; /* в каталоге не показываем, в поиске остаётся */
   Object.values(SECTIONS).forEach(g=>Object.values(g).forEach(s=>{if(s.ids.includes(p.id)&&!s.ids.includes(card.id))s.ids.splice(s.ids.indexOf(p.id),0,card.id);}));
  });
 }
}

/* Cart — корзина для карточек и окна выбора. Ключ варианта: «id карточки|размер|наполнение», пустые части остаются пустыми.
   Источник правды — сервер: после каждого запроса состояние берётся из ответа. */
const Cart=(()=>{
 const endpoint='/wp-json/wc/store/v1/cart';
 const byId=new Map(PRODUCTS.map(p=>[p.id,p]));
 let rows=[],busy=false,count=0;const subs=[];
 const parse=key=>{const [id,size,fill]=key.split('|'),p=byId.get(+id);
  return {p,size:p.sizes?.find(s=>s[0]===size),fill:p.fills?.find(f=>f[0]===fill)};};
 const row=key=>{const {p,size,fill}=parse(key),id=fill?fill[3]:p.id;
  return rows.find(x=>x.id===id&&(x.variation[0]?.value||'')===(size?.[0]||''));};
 const keys=p=>p.fills?p.fills.map(f=>p.id+'||'+f[0]):p.sizes?p.sizes.map(s=>p.id+'|'+s[0]+'|'):[p.id+'||'];
 const emit=()=>subs.forEach(f=>f());
 async function send(action,body){
  const response=await fetch(endpoint+action,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'});
  const cart=await response.json();
  if(!response.ok||!Array.isArray(cart.items))throw Error();
  rows=cart.items;count=cart.items_count;
 }
 /* запросы идут по одному; true — сервер подтвердил все */
 async function run(list){
  if(busy)return false;
  busy=true;emit();
  let ok=true;
  try{for(const [action,body] of list)await send(action,body);}catch{ok=false;}
  busy=false;emit();
  return ok;
 }
 return {
  get busy(){return busy;},
  get count(){return count;},
  on:f=>subs.push(f),
  has:key=>!!row(key),
  of:id=>keys(byId.get(+id)).filter(row),
  refresh:()=>run([['']]),
  set(key,on){
   const {p,size,fill}=parse(key),found=row(key);
   if(on)return found?Promise.resolve(true):run([['/add-item',{id:fill?fill[3]:p.id,quantity:1,variation:size?[{attribute:'Размер',value:size[3]}]:[]}]]);
   return this.remove([key]);
  },
  /* строка удаляется целиком, сколько бы штук ни выбрали в корзине */
  remove:list=>run(list.map(row).filter(Boolean).map(r=>['/remove-item',{key:r.key,quantity:0}]))
 };
})();

function connectCart(root,cards){
 const byId=new Map(PRODUCTS.map(p=>[p.id,p]));
 const message=(card,text)=>{const box=card.querySelector('.cart-message');box.textContent=text;box.hidden=!text;};
 function paint(card){
  const p=byId.get(+card.dataset.id),act=card.querySelector('.pc-act'),state=p.buy?(Cart.of(p.id).length?'1':'0'):'link';
  if(act.dataset.qty===state)return;
  const keep=act.contains(document.activeElement);
  act.dataset.qty=state;
  act.innerHTML=p.buy?pcBuyHTML(+state):'<a class="btn btn-secondary" href="'+escHTML(p.href)+'">Подробнее</a>';
  hydrateIcons(act);
  if(keep)act.firstElementChild.focus({preventScroll:true});
 }
 Cart.on(()=>{
  if(Cart.busy){root.setAttribute('aria-busy','true');return;}
  root.removeAttribute('aria-busy');
  cards.forEach(paint);
  for(const a of document.querySelectorAll('a[href="/cart/"]')){
   a.dataset.count=Cart.count||'';
   a.setAttribute('aria-label','Корзина, товаров '+Cart.count);
  }
 });
 cards.forEach(paint);
 root.addEventListener('click',async e=>{
  const btn=e.target.closest('.pcard .pc-act button');
  if(!btn||Cart.busy)return;
  const card=btn.closest('.pcard'),p=byId.get(+card.dataset.id),inCart=Cart.of(p.id);
  message(card,'');
  if(!inCart.length&&(p.sizes||p.fills)){openVariants(p,btn);return;}
  const ok=inCart.length?await Cart.remove(inCart):await Cart.set(p.id+'||',true);
  if(!ok)message(card,'Не удалось обновить корзину. Проверьте соединение и попробуйте ещё раз.');
 });
 Cart.refresh();
 window.addEventListener('pageshow',e=>{if(e.persisted)Cart.refresh();});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)Cart.refresh();});
}
