const {chromium}=require('playwright');const {DEV,PAGES}=require('./cfg');const fs=require('fs');
const B='https://npotpz.ru';const S1=B+'/product/povjazka-artraid-s1-dlja-povsednevnogo-ispolzovanija/';const S1b=B+'/product/povyazka-artraid-s1/';
const R={};
const red='4px solid #FF1F4B';
async function open(b,dev,url){const ctx=await b.newContext({...DEV[dev],deviceScaleFactor:2});const p=await ctx.newPage();await p.goto(url,{waitUntil:'load',timeout:60000}).catch(()=>{});await p.waitForTimeout(4000);await p.getByText('Хорошо',{exact:true}).click({timeout:2000}).catch(()=>{});return {ctx,p}}
const lazy=p=>p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)});
async function run(b,dev){const r=R[dev]={};const W=DEV[dev].viewport.width;const mob=W<600;
 // 1 collapsed filter gap
 {const {ctx,p}=await open(b,dev,PAGES.catalog);await lazy(p);
  await p.click('.catalog-filter__toggle').catch(e=>r.err1=e.message.slice(0,80));await p.waitForTimeout(1200);
  r.gap=await p.evaluate(()=>{const t=[...document.querySelectorAll('*')].find(e=>e.childElementCount===0&&/Показано товаров/.test(e.innerText));const c=document.querySelector('.product-card');return Math.round(c.getBoundingClientRect().top-t.getBoundingClientRect().bottom)});
  const y=await p.evaluate(()=>{const e=document.querySelector('.catalog-filter__toggle');const y=e.getBoundingClientRect().top+scrollY-(innerWidth<600?140:180);scrollTo(0,y);return y});
  await p.waitForTimeout(500);await p.evaluate(()=>{const t=[...document.querySelectorAll('*')].find(e=>e.childElementCount===0&&/Показано товаров/.test(e.innerText));const c=document.querySelector('.product-card');const d=document.createElement('div');const a=t.getBoundingClientRect().bottom+scrollY,z=c.getBoundingClientRect().top+scrollY;d.style.cssText=`position:absolute;left:8px;right:8px;top:${a+6}px;height:${z-a-12}px;border:3px dashed #FF1F4B;border-radius:12px;z-index:9999;display:flex;align-items:center;justify-content:center;font:700 16px sans-serif;color:#FF1F4B;background:rgba(255,31,75,.06)`;d.textContent='пустое место '+Math.round(z-a)+' px';document.body.appendChild(d)});
  await p.screenshot({path:`ev2/gap-${dev}.png`});
  // 2 badges: reopen filters, select head+arms
  await p.click('.catalog-filter__toggle').catch(()=>{});await p.waitForTimeout(800);
  for(const t of ['ГОЛОВА','РУКИ']){await p.locator('button,a,div',{hasText:new RegExp('^\\s*'+t+'\\s*$','i')}).last().click({timeout:3000}).catch(e=>r['errb'+t]=e.message.slice(0,60));await p.waitForTimeout(800)}
  r.bodyCounts=await p.evaluate(()=>[...document.querySelectorAll('.catalog-filter button,.catalog-filter [class*=item]')].filter(e=>/ГОЛОВА|ТЕЛО|РУКИ|НОГИ|СОН/i.test(e.innerText)&&e.innerText.length<30).map(e=>e.innerText.trim().replace(/\s+/g,' ')).slice(0,6));
  await p.evaluate(()=>{const e=document.querySelector('.catalog-filter__tab');scrollTo(0,e.getBoundingClientRect().top+scrollY-20)});await p.waitForTimeout(500);
  await p.evaluate(r=>{document.querySelectorAll('.catalog-filter__tab').forEach(e=>{e.style.outline=r;e.style.outlineOffset='3px'})},red);
  await p.screenshot({path:`ev2/badge-body-${dev}.png`});
  await p.evaluate(()=>document.querySelectorAll('.catalog-filter__tab').forEach(e=>e.style.outline=''));
  await p.locator('.catalog-filter__tab',{hasText:'заболеван'}).click().catch(()=>{});await p.waitForTimeout(800);
  for(const t of ['ВЕНЫ','СУСТАВЫ']){await p.locator('button,a,label,div',{hasText:new RegExp('^\\s*'+t+'\\s*\\d*\\s*$','i')}).last().click({timeout:3000}).catch(e=>r['errd'+t]=e.message.slice(0,60));await p.waitForTimeout(800)}
  r.disCounts=await p.evaluate(()=>[...document.querySelectorAll('.catalog-filter button,.catalog-filter label,.catalog-filter [class*=item]')].filter(e=>/ВЕНЫ|СПИНА|СУСТАВЫ/i.test(e.innerText)&&e.innerText.length<30).map(e=>e.innerText.trim().replace(/\s+/g,' ')).slice(0,4));
  await p.evaluate(()=>{const e=document.querySelector('.catalog-filter__tab');scrollTo(0,e.getBoundingClientRect().top+scrollY-20)});await p.waitForTimeout(500);
  await p.screenshot({path:`ev2/badge-dis-${dev}.png`});
  await ctx.close();}
 // 3 dropdown navigates
 {const {ctx,p}=await open(b,dev,PAGES.catalog);
  r.before={url:p.url(),h1:await p.$eval('h1',e=>e.innerText),body:await p.$$eval('.catalog-filter__tab',e=>e.length)};
  await p.getByText('По типу изделия',{exact:false}).first().click().catch(e=>r.err3=e.message.slice(0,80));await p.waitForTimeout(800);
  await p.evaluate(()=>{const e=[...document.querySelectorAll('a')].find(a=>/Матрасы и одеяла/.test(a.innerText)&&a.getBoundingClientRect().height>0);if(e){e.style.outline='4px solid #FF1F4B'}});
  await p.screenshot({path:`ev2/dd-open-${dev}.png`});
  await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),p.evaluate(()=>{const e=[...document.querySelectorAll('a')].find(a=>/Матрасы и одеяла/.test(a.innerText)&&a.getBoundingClientRect().height>0);e&&e.click()})]);
  await p.waitForTimeout(3000);await p.getByText('Хорошо',{exact:true}).click({timeout:1500}).catch(()=>{});
  r.after={url:p.url(),h1:await p.$eval('h1',e=>e.innerText).catch(()=>''),body:await p.$$eval('.catalog-filter__tab',e=>e.length)};
  await p.evaluate(r=>{const h=document.querySelector('h1');h.style.outline=r;h.style.outlineOffset='4px'},red);
  await p.screenshot({path:`ev2/dd-after-${dev}.png`});await ctx.close();}
 // 4 chevron + 5 header sticky
 {const {ctx,p}=await open(b,dev,PAGES.catalog);
  if(!mob){await p.evaluate(r=>{const a=[...document.querySelectorAll('a.wp-block-navigation-item__content')].find(a=>a.innerText.trim()==='Каталог'&&a.getBoundingClientRect().height>0);const li=a.closest('li');a.style.outline=r;const btn=li.querySelector('button');if(btn){btn.style.outline=r;btn.style.outlineOffset='2px'}},red);
   await p.screenshot({path:`ev2/chev-${dev}.png`,clip:{x:0,y:0,width:Math.min(W,1000),height:180}});}
  r.headerPos=await p.evaluate(()=>getComputedStyle(document.querySelector('header')).position);
  await p.evaluate(()=>scrollTo(0,1600));await p.waitForTimeout(800);
  r.headerVisibleAfterScroll=await p.evaluate(()=>{const h=document.querySelector('header');const r=h.getBoundingClientRect();return r.bottom>0});
  r.anyStickyTel=await p.evaluate(()=>[...document.querySelectorAll('a[href^="tel:"]')].some(a=>{const r=a.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight&&r.height>0}));
  await p.screenshot({path:`ev2/sticky-${dev}.png`});await ctx.close();}
 // 6 old price card vs page
 {const {ctx,p}=await open(b,dev,PAGES.catalog);await lazy(p);
  await p.evaluate(r=>{const c=[...document.querySelectorAll('.product-card')].find(c=>/Повязка на ногу S1/.test(c.innerText));c.scrollIntoView({block:'center'});const pr=[...c.querySelectorAll('*')].find(e=>e.childElementCount<=2&&/9\s?960/.test(e.innerText));(pr||c).style.outline=r;(pr||c).style.outlineOffset='4px'},red);await p.waitForTimeout(800);
  await p.screenshot({path:`ev2/oldp-card-${dev}.png`});
  r.cardHasOld=await p.evaluate(()=>{const c=[...document.querySelectorAll('.product-card')].find(c=>/Повязка на ногу S1/.test(c.innerText));return /10\s?657/.test(c.innerText)});
  await p.goto(S1b,{waitUntil:'load'});await p.waitForTimeout(3500);
  await p.evaluate(r=>{const e=[...document.querySelectorAll('*')].filter(e=>e.childElementCount===0&&/10\s?657/.test(e.innerText)&&e.getBoundingClientRect().height>0)[0];if(e){const blk=e.parentElement;blk.style.outline=r;blk.style.outlineOffset='4px';scrollTo(0,blk.getBoundingClientRect().top+scrollY-innerHeight/2)}},red);await p.waitForTimeout(800);
  await p.screenshot({path:`ev2/oldp-page-${dev}.png`});
 // 7 Подробнее
  await p.evaluate(()=>{const e=[...document.querySelectorAll('a,button,span')].find(e=>e.innerText.trim()==='Подробнее'&&e.getBoundingClientRect().height>0);e&&e.click()});await p.waitForTimeout(1200);
  r.collapse=await p.evaluate(()=>[...document.querySelectorAll('a,button,span')].some(e=>/^(Свернуть|Скрыть|Свернуть описание)$/.test(e.innerText.trim())&&e.getBoundingClientRect().height>0));
  r.descH=await p.evaluate(()=>{const d=document.querySelector('.product-data .content, .content');return d&&Math.round(d.getBoundingClientRect().height)});
  await p.evaluate(r=>{const d=[...document.querySelectorAll('*')].filter(e=>e.childElementCount===0&&/Бытовое изделие, не является/.test(e.innerText))[0];if(d){d.style.outline=r;d.style.outlineOffset='4px';scrollTo(0,d.getBoundingClientRect().top+scrollY-innerHeight*0.55)}},red);await p.waitForTimeout(600);
  await p.screenshot({path:`ev2/more-${dev}.png`});
 // 8 icons block
  await p.evaluate(()=>{const h=[...document.querySelectorAll('h2')].filter(h=>/Заказ, доставка/.test(h.innerText)&&h.getBoundingClientRect().height>0);const t=h[h.length-1];scrollTo(0,t.getBoundingClientRect().top+scrollY-20)});await p.waitForTimeout(700);
  await p.evaluate(r=>{const h=[...document.querySelectorAll('h2')].filter(h=>/Заказ, доставка/.test(h.innerText)&&h.getBoundingClientRect().height>0);const sec=h[h.length-1].parentElement;sec.querySelectorAll('img,svg').forEach(i=>{if(i.getBoundingClientRect().width>20){i.style.outline='3px solid #FF1F4B';i.style.outlineOffset='3px'}})},red);
  r.icons=await p.evaluate(()=>{const h=[...document.querySelectorAll('h2')].filter(h=>/Заказ, доставка/.test(h.innerText));const sec=h[h.length-1].parentElement;return [...sec.querySelectorAll('img,svg')].filter(i=>i.getBoundingClientRect().width>20).map(i=>Math.round(i.getBoundingClientRect().width)+'x'+Math.round(i.getBoundingClientRect().height)+' '+(i.src||'svg').split('/').pop().slice(0,30))});
  r.h2dup=await p.evaluate(()=>[...document.querySelectorAll('h2,h3')].filter(h=>/Заказ, доставка и гарантия/.test(h.innerText)).length);
  await p.screenshot({path:`ev2/icons-${dev}.png`});
  await ctx.close();}
}
(async()=>{const b=await chromium.launch();await Promise.all(Object.keys(DEV).map(d=>run(b,d).catch(e=>console.log(d,'FAIL',e.message.slice(0,200)))));fs.writeFileSync('ev2/r.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R,null,1));await b.close()})();
