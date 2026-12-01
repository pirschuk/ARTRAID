const {chromium}=require('playwright');const {DEV,PAGES}=require('./cfg');
(async()=>{const b=await chromium.launch();const out={};
await Promise.all(Object.keys(DEV).map(async dev=>{
for(const pg of Object.keys(PAGES)){const ctx=await b.newContext({...DEV[dev],deviceScaleFactor:1});const p=await ctx.newPage();
 await p.goto(PAGES[pg],{waitUntil:'load',timeout:60000}).catch(()=>{});await p.waitForTimeout(4000);
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,50))}scrollTo(0,0)});
 const r=await p.evaluate(()=>{const W=innerWidth,VH=innerHeight;const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&s.opacity!=='0'};
  const Y=e=>Math.round(e.getBoundingClientRect().top+scrollY);const d=e=>(e.tagName+'.'+[...e.classList].slice(0,2).join('.')).slice(0,50)+' «'+e.innerText.trim().replace(/\s+/g,' ').slice(0,40)+'»';
  // clipped text: content overflows box and overflow hidden
  const clip=[...document.querySelectorAll('h1,h2,h3,h4,p,a,button,span,div')].filter(e=>vis(e)&&e.innerText&&e.innerText.trim().length>3&&e.childElementCount<3).filter(e=>{const s=getComputedStyle(e);return (s.overflow.includes('hidden')||s.overflowX==='hidden'||s.textOverflow==='ellipsis'||s.webkitLineClamp!=='none')&&(e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+2)}).slice(0,12).map(e=>Y(e)+' '+d(e));
  // text wider than parent (overflow visible) 
  const spill=[...document.querySelectorAll('h1,h2,h3,p,a,button,span,li')].filter(e=>vis(e)&&e.childElementCount===0&&e.innerText.trim()).filter(e=>{const r=e.getBoundingClientRect();const pr=e.parentElement.getBoundingClientRect();return r.right>pr.right+4&&r.right<=W+50&&getComputedStyle(e.parentElement).overflow==='visible'}).slice(0,10).map(e=>Y(e)+' '+d(e));
  const btnwrap=[...document.querySelectorAll('button,a[class*=btn],a[class*=button],.wp-block-bevdev-button')].filter(vis).filter(e=>{const lh=parseFloat(getComputedStyle(e).lineHeight)||20;return e.innerText.trim()&&e.getBoundingClientRect().height>lh*2.6&&e.innerText.trim().length<40}).slice(0,8).map(e=>Y(e)+' '+d(e));
  const fixed=[...document.querySelectorAll('body *')].filter(e=>vis(e)&&['fixed','sticky'].includes(getComputedStyle(e).position)).map(e=>{const r=e.getBoundingClientRect();return {d:d(e).slice(0,70),top:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),pct:Math.round(r.height*Math.min(r.width,W)/(W*VH)*100)}}).filter(x=>x.pct>=2&&x.top<VH);
  const h1=document.querySelector('h1');const buy=[...document.querySelectorAll('a,button')].find(e=>vis(e)&&/Добавить в корзину/.test(e.innerText));
  const tiny=[...document.querySelectorAll('p,span,a,li,div,button')].filter(e=>vis(e)&&e.childElementCount===0&&e.innerText.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).slice(0,6).map(e=>getComputedStyle(e).fontSize+' '+d(e));
  const tap=[...document.querySelectorAll('a,button,input,[role=button]')].filter(vis).filter(e=>{const r=e.getBoundingClientRect();return r.height<24&&r.width<44&&!e.closest('header,footer,nav,[class*=bread]')}).slice(0,6).map(e=>Math.round(e.getBoundingClientRect().width)+'x'+Math.round(e.getBoundingClientRect().height)+' '+d(e));
  return {W,VH,H:document.documentElement.scrollHeight,h1Y:h1&&Y(h1),h1:h1&&h1.innerText.slice(0,120),buyY:buy&&Y(buy),clip,spill,btnwrap,fixed,tiny,tap}});
 out[dev+'/'+pg]=r;await ctx.close();}}));
require('fs').writeFileSync('checks.json',JSON.stringify(out,null,1));await b.close()})();
