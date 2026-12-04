const { chromium, devices } = require('playwright');
const fs=require('fs'); const path=require('path');
const sites=JSON.parse(fs.readFileSync(__dirname+'/sites.json'));
const only=process.argv.slice(2);
const OUT=path.join(__dirname,'../shots');
const profiles={m:{...devices['iPhone 13 Mini']}, d:{viewport:{width:1366,height:768},deviceScaleFactor:1}};
const probe=()=>{
  const H=innerHeight, W=innerWidth;
  const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!='hidden'&&s.display!='none'&&s.opacity!='0'};
  const all=[...document.querySelectorAll('body *')];
  // text sizes
  let small=0,total=0;
  for(const e of all){ if(!e.childNodes.length) continue; const t=[...e.childNodes].filter(n=>n.nodeType==3).map(n=>n.textContent.trim()).join(''); if(t.length<3||!vis(e)) continue; total++; if(parseFloat(getComputedStyle(e).fontSize)<14) small++; }
  const taps=[...document.querySelectorAll('a,button,input,select,[role=button],label')].filter(vis).filter(e=>{const r=e.getBoundingClientRect();return r.top+scrollY<H*3});
  const smallTaps=taps.filter(e=>{const r=e.getBoundingClientRect();return r.height<44||r.width<44}).length;
  const tel=[...document.querySelectorAll('a[href^="tel:"]')].filter(vis);
  const telTop=tel.length?Math.round(Math.min(...tel.map(e=>e.getBoundingClientRect().top+scrollY))):null;
  const fixed=all.filter(e=>{const p=getComputedStyle(e).position;return (p=='fixed'||p=='sticky')&&vis(e)}).map(e=>{const r=e.getBoundingClientRect();return {tag:e.tagName,cls:(e.className+'').slice(0,40),top:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),tel:!!e.querySelector('a[href^="tel:"]')||(e.href||'').startsWith('tel:'),txt:e.innerText.replace(/\s+/g,' ').slice(0,60)}}).filter(f=>f.h>20&&f.w>W*0.3);
  const priceRe=/\d[\d\s ]{1,7}\s?(₽|руб)/;
  let firstPrice=null; for(const e of all){ if(e.children.length==0 && priceRe.test(e.textContent)&&vis(e)){firstPrice=Math.round(e.getBoundingClientRect().top+scrollY);break;} }
  const buy=[...document.querySelectorAll('a,button,input[type=submit]')].filter(vis).filter(e=>/(в корзину|купить|заказать|оформить)/i.test(e.innerText||e.value||''));
  const buyTop=buy.length?Math.round(buy[0].getBoundingClientRect().top+scrollY):null;
  const h1=document.querySelector('h1');
  const oneClick=/(1|один|одн)\s*клик/i.test(document.body.innerText);
  const callback=/(перезвон|обратн\w* звон|заказать звонок)/i.test(document.body.innerText);
  const fsBody=parseFloat(getComputedStyle(document.querySelector('p')||document.body).fontSize);
  return {url:location.href,title:document.title.slice(0,90),pageH:document.documentElement.scrollHeight,vh:H,h1:h1?h1.innerText.trim().slice(0,80):null,h1Top:h1?Math.round(h1.getBoundingClientRect().top+scrollY):null,firstPrice,buyTop,buyTxt:buy[0]?(buy[0].innerText||buy[0].value).trim().slice(0,30):null,telCount:tel.length,telTop,fixed,smallTextPct:total?Math.round(100*small/total):null,smallTapPct:taps.length?Math.round(100*smallTaps/taps.length):null,taps:taps.length,oneClick,callback,fsBody};
};
async function shoot(ctx,url,base,res){
  const p=await ctx.newPage();
  try{
    await p.goto(url,{waitUntil:'load',timeout:45000});
    await p.waitForTimeout(5000);
    res.status='ok';
    await p.screenshot({path:base+'_1.jpg',type:'jpeg',quality:70});
    res.probe=await p.evaluate(probe);
    // scrolled state: after 2 screens, check for sticky CTA/tel
    await p.evaluate(()=>scrollTo(0,innerHeight*2.5)); await p.waitForTimeout(1200);
    res.afterScroll=await p.evaluate(()=>{const W=innerWidth;return [...document.querySelectorAll('body *')].filter(e=>{const s=getComputedStyle(e);return (s.position=='fixed'||s.position=='sticky')&&s.display!='none'&&s.visibility!='hidden'}).map(e=>{const r=e.getBoundingClientRect();return {top:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),tel:!!e.querySelector('a[href^="tel:"]'),txt:e.innerText.replace(/\s+/g,' ').slice(0,70)}}).filter(f=>f.h>20&&f.w>W*0.3&&f.top>-5&&f.top<innerHeight)});
    await p.screenshot({path:base+'_2.jpg',type:'jpeg',quality:70});
    await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(500);
    const H=await p.evaluate(()=>document.documentElement.scrollHeight);
    const vp=p.viewportSize();
    await p.screenshot({path:base+'_full.jpg',type:'jpeg',quality:55,fullPage:true,clip:{x:0,y:0,width:vp.width,height:Math.min(H,vp.height*6)}});
    return p;
  }catch(e){res.status='err '+e.message.split('\n')[0].slice(0,120); await p.screenshot({path:base+'_err.jpg',type:'jpeg',quality:50}).catch(()=>{}); return p;}
}
(async()=>{
  const b=await chromium.launch();
  const results={};
  for(const s of sites){ if(only.length&&!only.includes(s.id)) continue;
    results[s.id]={name:s.name};
    for(const [pk,prof] of Object.entries(profiles)){
      const ctx=await b.newContext({...prof,locale:'ru-RU'});
      const r={}; const p=await shoot(ctx,s.catalog,`${OUT}/${s.id}_${pk}_cat`,r);
      results[s.id][pk+'_cat']=r;
      let prod=s.product;
      if(!prod&&s.pick&&r.status=='ok'){ const re=s.pick; prod=await p.evaluate(re=>{const R=new RegExp(re);const a=[...document.querySelectorAll('a[href]')].map(a=>a.href).filter(h=>h.startsWith(location.origin)&&R.test(new URL(h).pathname)&&h!=location.href);return a[0]||null},re).catch(()=>null);}
      if(prod){ const r2={}; await shoot(ctx,prod,`${OUT}/${s.id}_${pk}_prod`,r2); results[s.id][pk+'_prod']=r2; s.product=prod; }
      await ctx.close();
      console.log(s.id,pk,r.status,prod||'-');
    }
    fs.writeFileSync(`${__dirname}/probe_${only.join('_')||'all'}.json`,JSON.stringify(results,null,1));
  }
  await b.close();
})();
