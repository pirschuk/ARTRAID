const {chromium}=require('playwright');const {DEV,PAGES}=require('./cfg');const fs=require('fs');
const S1b='https://npotpz.ru/product/povyazka-artraid-s1/';const red='4px solid #FF1F4B';const R={};
async function open(b,dev,url){const ctx=await b.newContext({...DEV[dev],deviceScaleFactor:2});const p=await ctx.newPage();await p.goto(url,{waitUntil:'load',timeout:60000}).catch(()=>{});await p.waitForTimeout(4000);await p.getByText('Хорошо',{exact:true}).click({timeout:2000}).catch(()=>{});return {ctx,p}}
const top=(p,sel,off=20)=>p.evaluate(([s,o])=>{const e=document.querySelector(s);scrollTo(0,e.getBoundingClientRect().top+scrollY-o)},[sel,off]);
async function run(b,dev){const r=R[dev]={};
 {const {ctx,p}=await open(b,dev,PAGES.catalog);
  for(const t of ['Голова','Руки'])await p.locator('label.catalog-filter__btn',{hasText:t}).first().click().catch(e=>r.e1=e.message.slice(0,60));
  await p.waitForTimeout(1000);
  r.body=await p.$$eval('.body-selector .catalog-filter__btn',l=>l.map(e=>e.innerText.trim().replace(/\s+/g,' ')+(e.querySelector('.ms-zone__n')?'(n)':'')));
  r.tabBadge=await p.$$eval('.catalog-filter__tab',l=>l.map(e=>e.innerText.trim().replace(/\s+/g,' ')));
  r.countA=await p.evaluate(()=>([...document.querySelectorAll('*')].find(e=>e.childElementCount===0&&/Показано товаров/.test(e.innerText))||{}).innerText);
  await top(p,'.catalog-filter__tab');await p.waitForTimeout(500);
  await p.evaluate(r=>{document.querySelectorAll('.body-selector .catalog-filter__btn').forEach(e=>{e.style.outline=r;e.style.outlineOffset='2px'})},red);
  await p.screenshot({path:`ev2/badge-body-${dev}.png`});
  await p.evaluate(()=>document.querySelectorAll('.body-selector .catalog-filter__btn').forEach(e=>e.style.outline=''));
  await p.locator('.catalog-filter__tab',{hasText:'заболеван'}).click();await p.waitForTimeout(800);
  for(const t of ['Вены','Суставы'])await p.locator('label.catalog-filter__btn',{hasText:t}).first().click().catch(e=>r.e2=e.message.slice(0,60));
  await p.waitForTimeout(1000);r.tabBadge2=await p.$$eval('.catalog-filter__tab',l=>l.map(e=>e.innerText.trim().replace(/\s+/g,' ')));
  r.countB=await p.evaluate(()=>([...document.querySelectorAll('*')].find(e=>e.childElementCount===0&&/Показано товаров/.test(e.innerText))||{}).innerText);
  await top(p,'.catalog-filter__tab');await p.waitForTimeout(500);
  await p.evaluate(r=>{document.querySelectorAll('.catalog-filter__pane:not(.body-selector) .ms-zone__n').forEach(e=>{e.style.outline=r;e.style.outlineOffset='2px'})},red);
  await p.screenshot({path:`ev2/badge-dis-${dev}.png`});await ctx.close();}
 {const {ctx,p}=await open(b,dev,PAGES.catalog);
  r.before={h1:await p.$eval('h1',e=>e.innerText),tabs:await p.$$eval('.catalog-filter__tab',e=>e.length)};
  await p.locator('details.cf-g summary',{hasText:'По типу'}).first().click().catch(e=>r.e3=e.message.slice(0,60));await p.waitForTimeout(800);
  const link=p.locator('details.cf-g[open] a',{hasText:'Матрасы и одеяла'}).first();r.href=await link.getAttribute('href').catch(()=>null);
  await link.evaluate((e,r)=>{e.style.outline=r;e.style.outlineOffset='2px'},red).catch(()=>{});
  await top(p,'details.cf-g',120);await p.waitForTimeout(400);
  await p.screenshot({path:`ev2/dd-open-${dev}.png`});
  await Promise.all([p.waitForNavigation({timeout:20000}).catch(()=>{}),link.click().catch(()=>{})]);await p.waitForTimeout(3500);
  await p.getByText('Хорошо',{exact:true}).click({timeout:1500}).catch(()=>{});
  r.after={url:p.url(),h1:await p.$eval('h1',e=>e.innerText).catch(()=>''),tabs:await p.$$eval('.catalog-filter__tab',e=>e.length)};
  await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:`ev2/dd-after-${dev}.png`});await ctx.close();}
 {const {ctx,p}=await open(b,dev,S1b);
  const info=await p.evaluate(()=>{const s=document.querySelector('.px-order');if(!s)return null;scrollTo(0,s.getBoundingClientRect().top+scrollY-10);
   const icons=[...s.querySelectorAll('*')].filter(e=>{const cs=getComputedStyle(e);const r=e.getBoundingClientRect();return r.width>=20&&r.width<=90&&r.height>=20&&(e.tagName==='IMG'||e.tagName==='svg'||cs.backgroundImage!=='none')});
   icons.forEach(e=>{e.style.outline='3px solid #FF1F4B';e.style.outlineOffset='3px'});
   const heads=[...s.querySelectorAll('*')].filter(e=>e.childElementCount===0&&/^[А-ЯЁ0-9 ]{6,}$/.test(e.innerText.trim()));
   return {icons:icons.map(e=>e.tagName+' '+Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)),heads:heads.map(h=>Math.round(h.getBoundingClientRect().left)+'/'+Math.round(h.getBoundingClientRect().top))}});
  r.icons=info;await p.waitForTimeout(600);await p.screenshot({path:`ev2/icons-${dev}.png`});await ctx.close();}
}
(async()=>{const b=await chromium.launch();await Promise.all(Object.keys(DEV).map(d=>run(b,d).catch(e=>console.log(d,'FAIL',e.message.slice(0,200)))));fs.writeFileSync('ev2/r3.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R));await b.close()})();
