const {chromium}=require('playwright');const {DEV,PAGES}=require('./cfg');const fs=require('fs');
const HL=(sel,txt)=>({sel,txt});
// highlight elements: by CSS selector or by exact-ish text match
async function mark(p,marks){await p.evaluate(marks=>{
 const find=m=>{if(m.sel)return [...document.querySelectorAll(m.sel)].filter(e=>e.getBoundingClientRect().height>0).slice(0,m.n||1);
  const all=[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().height>0&&(e.innerText||'').trim().startsWith(m.txt));
  const leaf=all.filter(e=>!all.some(o=>o!==e&&e.contains(o)));return leaf.slice(0,m.n||1).map(e=>m.up?e.closest(m.up)||e:e)};
 for(const m of marks)for(const e of find(m)){e.style.outline='4px solid #FF1F4B';e.style.outlineOffset='2px';e.style.boxShadow='0 0 0 9999px rgba(0,0,0,0)';}
},marks)}
async function shot(b,o){const ctx=await b.newContext({...DEV[o.dev],deviceScaleFactor:2});const p=await ctx.newPage();
 await p.goto(PAGES[o.page],{waitUntil:'load',timeout:60000}).catch(()=>{});await p.waitForTimeout(5000);
 if(!o.keepCookie)await p.getByText('Хорошо',{exact:true}).click({timeout:2000}).catch(()=>{});
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)});await p.waitForTimeout(600);
 if(o.scrollTxt){await p.evaluate(([t,off])=>{const all=[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().height>0&&(e.innerText||'').trim().startsWith(t));const e=all.filter(e=>!all.some(o=>o!==e&&e.contains(o)))[0];if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY-off)},[o.scrollTxt,o.off||100]);}
 if(o.scrollSel){await p.evaluate(([s,off])=>{const e=document.querySelector(s);if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY-off)},[o.scrollSel,o.off||100]);}
 if(o.scrollY!=null)await p.evaluate(y=>scrollTo(0,y),o.scrollY);
 await p.waitForTimeout(800);
 if(o.marks)await mark(p,o.marks);
 if(o.js)await p.evaluate(o.js);
 await p.waitForTimeout(300);
 const opt={path:`ev/${o.id}.png`};
 if(o.full){opt.fullPage=true;opt.clip={x:0,y:0,width:p.viewportSize().width,height:o.full};}
 await p.screenshot(opt);console.log('ok',o.id);await ctx.close();}
const S=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
(async()=>{const b=await chromium.launch();const q=[...S];await Promise.all([0,1,2,3].map(async()=>{while(q.length){const o=q.shift();try{await shot(b,o)}catch(e){console.log('fail',o.id,e.message.slice(0,100))}}}));await b.close()})();
