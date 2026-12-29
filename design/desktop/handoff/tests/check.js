/* Приёмка каталога. Нужен Node и Playwright (npm i playwright && npx playwright install chromium).
   node tests/check.js <адрес каталога>            — проверить страницу, на которой правки уже стоят (тестовый стенд)
   node tests/check.js <адрес каталога> --local    — примерить файлы из integration/ к странице, ничего на ней не меняя
   Корзина, CRM и Метрика подменены: настоящая корзина и заявки не создаются. Адрес API корзины — /wp-json/wc/store/v1/cart. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const url=process.argv[2],local=process.argv.includes('--local'),I=path.join(__dirname,'..','integration');
if(!url){console.log('Укажите адрес каталога');process.exit(2);}
let bad=0;const T=(w,ok,name,x='')=>{if(!ok)bad++;console.log((ok?'ok  ':'!!  ')+w+'  '+name+(ok?'':'  '+JSON.stringify(x)));};
const FILES={'js/product-card.js':'js/product-card.js','js/store.js':'js/store.js','js/variants.js':'js/variants.js','css/wide.css':'css/wide.css','css/store.css':'css/store.css'};
const patch=h=>{const r=(a,b)=>{if(h.split(a).length!==2)throw Error('в HTML не найдено один раз: '+a);h=h.replace(a,()=>b);};
 r('const items=PRODUCTS;','const items=PRODUCTS.filter(p=>!p.inside);');
 r('<script src="/site/catalog/js/shell.js"></script>','<script src="/site/catalog/js/shell.js"></script>\n<script src="/site/catalog/js/variants.js"></script>');return h;};

async function open(b,w,h){
 const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<1000,ignoreHTTPSErrors:!!process.env.HTTPS_PROXY}),p=await c.newPage();p.setDefaultTimeout(15000);
 const cart={items:[],fail:false,log:[]};let data=null;p.errors=[];p.on('pageerror',e=>p.errors.push(e.message));
 await p.route(/mc\.yandex|\/widget\/|artraid_crm_integration/,r=>r.abort());
 await p.route('**/wp-json/wc/store/v1/cart**',async r=>{
  const u=r.request().url(),body=r.request().postDataJSON?.();
  if(r.request().method()==='POST'){cart.log.push([u.split('/cart')[1],body]);
   if(cart.fail)return r.fulfill({status:500,contentType:'application/json',body:'{}'});
   if(u.endsWith('/add-item')){const v=body.variation?.[0]?.value,p0=data.items.find(x=>x.id===body.id),s=p0.sizes.find(x=>x.slug===v);
    if(p0.sizes.length&&!s)return r.fulfill({status:400,contentType:'application/json',body:'{"code":"нет размера"}'});
    cart.items.push({key:'k'+body.id+(v||''),id:body.id,quantity:1,variation:s?[{attribute:'Размер',value:s.name}]:[]});}
   if(u.endsWith('/remove-item'))cart.items=cart.items.filter(x=>x.key!==body.key);}
  await r.fulfill({contentType:'application/json',body:JSON.stringify({items:cart.items,items_count:cart.items.reduce((a,x)=>a+x.quantity,0)})});});
 if(local){
  for(const [to,from] of Object.entries(FILES))await p.route(new RegExp('/site/catalog/'+to.replace('.','\\.')+'(\\?|$)'),r=>r.fulfill({contentType:to.endsWith('css')?'text/css':'text/javascript',body:fs.readFileSync(path.join(I,from),'utf8')}));
  await p.route(x=>x.href.split('#')[0]===url,async r=>{const a=await r.fetch();await r.fulfill({response:a,body:patch(await a.text())});});}
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForSelector('.pcard .pc-act button');
 data=await p.evaluate(()=>JSON.parse(document.getElementById('store-data').textContent));
 return Object.assign(p,{cart,data});
}
const card=(p,id)=>p.locator(`.pcard[data-id="${id}"]`);
/* карточка может быть ниже «Показать ещё» */
const show=async(p,id)=>{for(let i=0;i<20&&!await card(p,id).count();i++)await p.locator('.more-btn').click();await card(p,id).scrollIntoViewIfNeeded();};
const badge=p=>p.locator('.hdr a[href="/cart/"]').first().getAttribute('data-count');
const text=(p,id)=>card(p,id).locator('.pc-act').innerText();
const settle=p=>p.waitForFunction(()=>!document.querySelector('.cards').hasAttribute('aria-busy'));

async function run(b,w,h){
 const p=await open(b,w,h),t=(...a)=>T(w,...a),it=p.data.items,simple=it.find(x=>x.buy&&!x.sizes.length&&![6883,978].includes(x.id)&&x.price);
 const flat=it.find(x=>x.buy&&x.sizes.length&&x.sizes.every(s=>s.price===x.sizes[0].price)),dear=it.find(x=>x.buy&&new Set(x.sizes.map(s=>s.price)).size>1);
 await settle(p);
 const vp=p.locator('.vp'),add=vp.locator('.vp-act button');
 t(!await p.locator('.pc-size').count(),'списка размеров на карточке нет');
 t(!(await p.locator('.pc-price').allInnerTexts()).some(x=>/от/.test(x)),'цены без «от»');
 /* без вариантов */
 await show(p,simple.id);await card(p,simple.id).locator('.pc-act button').click();await settle(p);
 t(await text(p,simple.id)==='В корзине'&&await badge(p)==='1','без вариантов: сразу в корзине, число 1',[await text(p,simple.id),await badge(p)]);
 p.cart.items[0].quantity=3; /* в корзине выбрали 3 штуки */
 await card(p,simple.id).locator('.pc-act button').click();await settle(p);
 t(await text(p,simple.id)==='В корзину'&&!p.cart.items.length&&await badge(p)==='','второе нажатие убирает строку целиком',p.cart.items);
 /* размеры, цены разные */
 await show(p,dear.id);await card(p,dear.id).locator('.pc-act button').click();
 const prices=(await vp.locator('.vp-op').allInnerTexts()).map(x=>+x.replace(/\D/g,''));
 t(prices.length===dear.sizes.length&&prices.every((x,i)=>!i||x>=prices[i-1]),'размеры от дешёвого к дорогому',prices);
 t(await vp.locator('input').first().isChecked(),'самый дешёвый выбран');
 await p.waitForTimeout(400);const box=await vp.boundingBox();t(w<768?Math.abs(box.y+box.height-h)<2:box.width<=480&&box.y>0&&box.y+box.height<h,'окно '+(w<768?'снизу':'по центру'),box);
 await add.click();await settle(p);await vp.waitFor({state:'hidden'});
 const cheap=dear.sizes.reduce((a,s)=>s.price<a.price?s:a),sent=p.cart.log.at(-1);
 t(sent[0]==='/add-item'&&sent[1].id===dear.id&&sent[1].variation[0].value===cheap.slug,'на сервер ушёл самый дешёвый размер',sent);
 t(await text(p,dear.id)==='В корзине','карточка с размером зелёная');
 await card(p,dear.id).locator('.pc-act button').click();await settle(p);
 t(!await vp.isVisible()&&!p.cart.items.length,'второе нажатие убирает без окна');
 /* размеры, цена одна */
 await show(p,flat.id);await card(p,flat.id).locator('.pc-act button').click();
 t(!await vp.locator('input:checked').count()&&!await vp.locator('.vp-op').count(),'цена одна: ничего не выбрано, цен в вариантах нет');
 await add.click();t(/Сначала выберите размер/.test(await vp.locator('.vp-err').innerText()),'подсказка «Сначала выберите размер»');
 await vp.locator('.op').nth(1).click();p.cart.fail=true;await add.click();await p.waitForFunction(()=>/Не получилось/.test(document.querySelector('.vp-err').textContent)).then(()=>t(true,'ошибка сервера видна в окне'),()=>t(false,'ошибка сервера видна в окне'));
 p.cart.fail=false;await add.click();await vp.waitFor({state:'hidden'});await settle(p);t(await text(p,flat.id)==='В корзине','после ошибки добавляется');
 /* наполнение */
 const a=it.find(x=>x.id===6883),c=it.find(x=>x.id===978);
 if(a?.buy&&c?.buy){await show(p,6883);
  t(!await card(p,978).count(),'подушка 32×32 — одна карточка');
  t(+(await card(p,6883).locator('.pc-price').innerText()).replace(/\D/g,'')===Math.min(a.price,c.price),'на карточке минимальная цена');
  await card(p,6883).locator('.pc-act button').click();t(await vp.locator('h2').innerText()==='Выберите наполнение','окно «Выберите наполнение»');
  await add.click();await vp.waitFor({state:'hidden'});await settle(p);t(p.cart.log.at(-1)[1].id===(a.price<c.price?6883:978),'наполнение добавляет свой товар WooCommerce',p.cart.log.at(-1));}
 /* состояние с сервера */
 await p.locator('.quick-filters .med-tg').click();await p.locator('.quick-filters .med-tg').click();await show(p,flat.id);t(await text(p,flat.id)==='В корзине','фильтр не сбрасывает состояние');
 t(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,'нет прокрутки вбок');
 if(process.env.SHOTS){await card(p,dear.id).count()||await show(p,dear.id);await card(p,dear.id).locator('.pc-act button').click();await p.waitForTimeout(500);await p.screenshot({path:`${process.env.SHOTS}/int-${w}.png`});}
 t(!p.errors.length,'нет ошибок в консоли',p.errors);await p.context().close();
}
(async()=>{const o=process.env.HTTPS_PROXY?{proxy:{server:process.env.HTTPS_PROXY}}:{},b=await chromium.launch(o);
 await Promise.all([[1920,1080],[1366,768],[820,1180],[393,852],[320,640]].map(([w,h])=>run(b,w,h).catch(e=>T(w,false,'прервано',e.message.slice(0,400)))));
 await b.close();console.log(bad?`\nНе прошло: ${bad}`:'\nВсё прошло');process.exit(bad?1:0);})();
