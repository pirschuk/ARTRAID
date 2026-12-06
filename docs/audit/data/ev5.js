// Новые баги: избранное, кнопки покупки. Снимки ev2/<id>-<dev>.png
const {chromium}=require('playwright');const {DEV,PAGES}=require('./cfg');const fs=require('fs');
const S1b='https://npotpz.ru/product/povyazka-artraid-s1/';const red='4px solid #FF1F4B';const R={};
async function open(b,dev,url){const ctx=await b.newContext({...DEV[dev],deviceScaleFactor:2});const p=await ctx.newPage();await p.goto(url,{waitUntil:'load',timeout:60000}).catch(()=>{});await p.waitForTimeout(4000);await p.getByText('Хорошо',{exact:true}).click({timeout:2000}).catch(()=>{});return {ctx,p}}
const HEART=()=>[...document.querySelectorAll('button.wp-block-bevdev-button')].find(b=>{const s=b.getBoundingClientRect(),i=b.querySelector('img');return s.height>0&&s.left<innerWidth&&s.top<120&&i&&i.getAttribute('width')==='16'});
async function run(b,dev){const r=R[dev]={};const W=DEV[dev].viewport.width;const mob=W<600;
 {const {ctx,p}=await open(b,dev,PAGES.catalog);
  r.heart=await p.evaluate(([H,red])=>{const h=eval(H)();if(!h)return 'none';h.style.outline=red;h.style.outlineOffset='4px';const s=h.getBoundingClientRect();
   const sib=[...document.querySelectorAll('header .wp-block-bevdev-button, .wp-block-bevdev-button')].filter(e=>{const q=e.getBoundingClientRect();return q.height>0&&q.top<120&&q.left<innerWidth}).map(e=>{const q=e.getBoundingClientRect();return Math.round(q.width)+'x'+Math.round(q.height)+'@'+Math.round(q.top)});
   return {size:Math.round(s.width)+'x'+Math.round(s.height),top:Math.round(s.top),src:h.querySelector('img').src.split('/').pop(),label:h.getAttribute('aria-label'),sib}},['('+HEART+')',red]);
  await p.screenshot({path:`ev2/fav-hdr-${dev}.png`,clip:{x:0,y:0,width:W,height:mob?300:180}});
  const u0=p.url();const n0=await p.evaluate(()=>document.body.innerHTML.length);
  await p.evaluate(H=>{const h=eval(H)();h.style.outline='';h.click()},'('+HEART+')');await p.waitForTimeout(2500);
  r.click={url:p.url(),changed:p.url()!==u0,domDelta:(await p.evaluate(()=>document.body.innerHTML.length))-n0,
   overlay:await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>{const c=getComputedStyle(e);const s=e.getBoundingClientRect();return (c.position==='fixed'||c.position==='absolute')&&s.width>200&&s.height>150&&s.top<innerHeight&&s.bottom>0&&c.visibility!=='hidden'&&c.display!=='none'&&+c.opacity>0}).map(e=>e.className.toString().slice(0,40)).slice(0,5))};
  r.favPage=await p.evaluate(async()=>{const o={};for(const u of ['/favorites/','/wishlist/','/izbrannoe/']){const x=await fetch(u);o[u]=x.status}return o});
  // карточка в каталоге: «Купить»
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}});
  r.card=await p.evaluate(red=>{const c=document.querySelector('.product-card');const a=[...c.querySelectorAll('a')].find(a=>a.innerText.trim()==='Купить');a.style.outline=red;a.style.outlineOffset='3px';const rc=c.getBoundingClientRect(),ra=a.getBoundingClientRect();scrollTo(0,rc.height<innerHeight-40?rc.top+scrollY-(innerHeight-rc.height)/2:ra.bottom+scrollY-innerHeight+110);
   const fav=[...c.querySelectorAll('*')].some(e=>/fav|wish|heart|izbr/i.test(e.className+' '+(e.getAttribute('src')||'')));return {href:a.getAttribute('href'),fav}},red);
  await p.waitForTimeout(1200);await p.screenshot({path:`ev2/buy-card-${dev}.png`});await ctx.close();}
 {const {ctx,p}=await open(b,dev,S1b);
  r.pdp=await p.evaluate(red=>{const bs=[...document.querySelectorAll('button')].filter(b=>/^(Добавить в корзину|Купить в 1 клик)$/.test(b.innerText.trim())&&b.getBoundingClientRect().height>0);bs.forEach(b=>{b.style.outline=red;b.style.outlineOffset='3px'});
   const fav=[...document.querySelectorAll('main *, .wp-site-blocks *')].filter(e=>e.getBoundingClientRect().top+scrollY>200&&/fav|wish|heart|izbr/i.test(e.className+' '+(e.getAttribute('src')||''))&&e.getBoundingClientRect().height>0).length;
   const t=bs[0].getBoundingClientRect().top+scrollY;scrollTo(0,t-innerHeight*0.55);return {btns:bs.map(b=>b.innerText.trim()+' '+Math.round(b.getBoundingClientRect().width)+'x'+Math.round(b.getBoundingClientRect().height)),fav}},red);
  await p.waitForTimeout(900);await p.screenshot({path:`ev2/buy-pdp-${dev}.png`});await ctx.close();}
}
(async()=>{fs.mkdirSync('ev2',{recursive:true});const b=await chromium.launch();await Promise.all(Object.keys(DEV).map(d=>run(b,d).catch(e=>console.log(d,'FAIL',e.message.slice(0,200)))));fs.writeFileSync('ev2/r5.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R));await b.close()})();
