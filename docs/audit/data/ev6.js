const {chromium}=require('playwright');const {DEV,PAGES}=require('./cfg');const red='4px solid #FF1F4B';
const settle=async p=>{await p.waitForTimeout(2500);await p.evaluate(()=>{const f=document.querySelector('.float-notify-area');if(f&&f.getBoundingClientRect().height>150)f.style.display='none'});await p.evaluate(()=>{const t=window.__t;scrollTo(0,t.getBoundingClientRect().top+scrollY-innerHeight*0.6)});await p.waitForTimeout(1500)};
(async()=>{const b=await chromium.launch();
for(const dev of ['mini','p17']){const ctx=await b.newContext({...DEV[dev],deviceScaleFactor:2});const p=await ctx.newPage();
 await p.goto(PAGES.catalog,{waitUntil:'load',timeout:60000}).catch(()=>{});await p.waitForTimeout(4000);await p.getByText('Хорошо',{exact:true}).click({timeout:2000}).catch(()=>{});
  // names
 await p.evaluate(red=>{const cs=[...document.querySelectorAll('.product-card')].filter(c=>/Медицинское изделие: подушка/.test(c.innerText));const c=cs[0];const t=[...c.querySelectorAll('*')].filter(e=>e.childElementCount===0&&/^Медицинское изделие: подушка/.test((e.innerText||'').trim()))[0];(t.closest('a')||t).style.outline=red;window.__t=t;scrollTo(0,t.getBoundingClientRect().top+scrollY-innerHeight*0.62)},red);
 await settle(p);await p.screenshot({path:`ev/names-${dev}.png`});
 await p.evaluate(()=>document.querySelectorAll('[style*="outline"]').forEach(e=>e.style.outline=''));
 // oldp-card
 await p.evaluate(red=>{const c=[...document.querySelectorAll('.product-card')].find(c=>/Повязка на ногу S1/.test(c.innerText));const pr=[...c.querySelectorAll('*')].filter(e=>/9\s?960/.test(e.innerText||'')&&e.getBoundingClientRect().height>0).pop();pr.style.outline=red;pr.style.outlineOffset='4px';window.__t=pr;scrollTo(0,pr.getBoundingClientRect().top+scrollY-innerHeight*0.6)},red);
 await settle(p);await p.screenshot({path:`ev2/oldp-card-${dev}.png`});await ctx.close();}
await b.close()})();
