const {chromium}=require('playwright');const {DEV,PAGES}=require('./cfg');const fs=require('fs');
const S1b='https://npotpz.ru/product/povyazka-artraid-s1/';const red='4px solid #FF1F4B';const R={};
async function open(b,dev,url){const ctx=await b.newContext({...DEV[dev],deviceScaleFactor:2});const p=await ctx.newPage();await p.goto(url,{waitUntil:'load',timeout:60000}).catch(()=>{});await p.waitForTimeout(4000);await p.getByText('Хорошо',{exact:true}).click({timeout:2000}).catch(()=>{});return {ctx,p}}
async function run(b,dev){const r=R[dev]={};
 {const {ctx,p}=await open(b,dev,PAGES.catalog);
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}});
  r.card=await p.evaluate(r=>{const c=[...document.querySelectorAll('.product-card')].find(c=>/Повязка на ногу S1/.test(c.innerText));if(!c)return 'nocard';const pr=[...c.querySelectorAll('*')].filter(e=>/9\s?960/.test(e.innerText)&&e.getBoundingClientRect().height>0).pop();(pr||c).style.outline=r;(pr||c).style.outlineOffset='4px';const rc=c.getBoundingClientRect();scrollTo(0,rc.top+scrollY-Math.max(10,(innerHeight-rc.height)/2));return c.innerText.replace(/\s+/g,' ').slice(0,120)},red);
  await p.waitForTimeout(1500);await p.screenshot({path:`ev2/oldp-card-${dev}.png`});await ctx.close();}
 {const {ctx,p}=await open(b,dev,S1b);
  const more=p.locator('.product-data').getByText('Подробнее',{exact:true}).first();
  r.moreTag=await more.evaluate(e=>e.tagName+' '+(e.getAttribute('href')||'')).catch(e=>'none '+e.message.slice(0,50));
  await more.click().catch(e=>r.e=e.message.slice(0,60));await p.waitForTimeout(1200);r.url=p.url();
  r.collapse=await p.evaluate(()=>[...document.querySelectorAll('.product-data *')].filter(e=>e.childElementCount===0&&/^(Свернуть|Скрыть)/.test(e.innerText.trim())&&e.getBoundingClientRect().height>0).length);
  r.dataH=await p.evaluate(()=>Math.round(document.querySelector('.product-data').getBoundingClientRect().height));
  await p.evaluate(r=>{const d=[...document.querySelectorAll('.product-data *')].filter(e=>e.childElementCount===0&&/Бытовое изделие, не является/.test(e.innerText))[0];const t=d||document.querySelector('.product-data');t.style.outline=r;t.style.outlineOffset='4px';scrollTo(0,t.getBoundingClientRect().top+scrollY-innerHeight*0.5)},red);
  await p.waitForTimeout(700);await p.screenshot({path:`ev2/more-${dev}.png`});await ctx.close();}
}
(async()=>{const b=await chromium.launch();await Promise.all(Object.keys(DEV).map(d=>run(b,d).catch(e=>console.log(d,'FAIL',e.message.slice(0,200)))));console.log(JSON.stringify(R));await b.close()})();
