const {chromium,devices}=require('playwright');const fs=require('fs');
const dir=process.argv[2];
const urls=fs.readFileSync(dir+'/urls.tsv','utf8').trim().split('\n').map(l=>l.split('\t'));
(async()=>{const b=await chromium.launch();const out=[];let i=0;
async function worker(){const ctx=await b.newContext({...devices['iPhone 13'],deviceScaleFactor:1});
 await ctx.addCookies([]);
 while(i<urls.length){const k=i++;const [type,url]=urls[k];const p=await ctx.newPage();
  const errs=[],failed=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
  p.on('requestfailed',r=>failed.push(r.url().slice(0,150)));
  const rec={type,url};
  try{const r=await p.goto(url,{waitUntil:'networkidle',timeout:45000});rec.status=r&&r.status();rec.final=p.url();
   await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80))}window.scrollTo(0,0)});
   await p.waitForTimeout(800);
   Object.assign(rec,await p.evaluate(()=>{const W=innerWidth;const vis=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};
    const over=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return vis(e)&&r.right>W+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('.swiper,.swiper-wrapper,[class*=slider],[class*=carousel],[class*=scroll]')}).slice(0,5).map(e=>(e.tagName+'.'+[...e.classList].join('.')).slice(0,80)+' →'+Math.round(e.getBoundingClientRect().right));
    const imgs=[...document.images].filter(im=>im.complete&&im.naturalWidth===0&&im.src&&!im.src.startsWith('data:')).map(im=>im.src.slice(0,150));
    const noalt=[...document.images].filter(im=>vis(im)&&!im.alt).length;
    const txt=document.body.innerText;
    const h1=[...document.querySelectorAll('h1')].map(h=>h.innerText.trim());
    const price=(document.querySelector('.price,[class*=price]')||{}).innerText;
    const small=[...document.querySelectorAll('a,button,input,select')].filter(e=>{if(!vis(e))return false;const r=e.getBoundingClientRect();return (r.height<32||r.width<32)&&e.innerText.trim().length<40}).length;
    const tels=[...document.querySelectorAll('a[href^="tel:"]')].filter(vis).map(a=>Math.round(a.getBoundingClientRect().top+scrollY));
    const tiny=[...document.querySelectorAll('p,span,a,li,div')].filter(e=>vis(e)&&e.childElementCount===0&&e.innerText.trim()&&parseFloat(getComputedStyle(e).fontSize)<12).length;
    return {title:document.title,h1,scrollW:document.documentElement.scrollWidth,W,height:document.documentElement.scrollHeight,over,brokenImgs:imgs,noalt,
     templateLeak:(txt.match(/\{\{[^}]*\}\}/g)||[]).slice(0,5),price:price&&price.trim().slice(0,60),small,tels,tiny,
     hasBuy:/Купить|В корзину|Добавить в корзину/.test(txt),words:txt.split(/\s+/).length}}));
   const slug=url.replace(/https:\/\/npotpz\.ru\//,'').replace(/\/$/,'').replace(/\//g,'__')||'home';
   rec.shot=`shots/${slug}.jpg`;
   await p.screenshot({path:`${dir}/${rec.shot}`,type:'jpeg',quality:60});
  }catch(e){rec.error=e.message.slice(0,200)}
  rec.consoleErrors=errs.slice(0,5);rec.failed=failed.filter(u=>!/metrika|yandex|mc\.|google|jivo|top-fwz/.test(u)).slice(0,5);
  out[k]=rec;await p.close();process.stdout.write('.');}
 await ctx.close();}
await Promise.all([worker(),worker(),worker(),worker()]);
fs.writeFileSync(dir+'/results.json',JSON.stringify(out,null,1));await b.close();console.log('\ndone',out.length)})();
