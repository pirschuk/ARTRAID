const {chromium}=require('playwright');const fs=require('fs');const {DEV,PAGES}=require('./cfg');
const [dev,...pages]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();
for(const pg of (pages.length?pages:Object.keys(PAGES))){
 const ctx=await b.newContext({...DEV[dev],deviceScaleFactor:1});const p=await ctx.newPage();const dir=`raw/${dev}/${pg}`;fs.mkdirSync(dir,{recursive:true});
 try{await p.goto(PAGES[pg],{waitUntil:'load',timeout:60000});}catch(e){console.log('goto',e.message.slice(0,60))}
 await p.waitForTimeout(7000);
 await p.screenshot({path:`${dir}/s0-asis.png`});
 await p.getByText('Хорошо',{exact:true}).click({timeout:2000}).catch(()=>{});
 // close chat if open
 await p.evaluate(()=>{const els=[...document.querySelectorAll('button,div,span,a')].filter(e=>{const r=e.getBoundingClientRect();return r.width<60&&r.height<60&&r.width>15&&/^(×|✕|✖)?$/.test(e.innerText.trim())&&e.closest('[style*=fixed],[class*=chat],[class*=widget],[class*=assist]')});}).catch(()=>{});
 const vh=p.viewportSize().height;const H=await p.evaluate(()=>document.documentElement.scrollHeight);
 const n=Math.min(Math.ceil(H/vh),dev.startsWith('d')?6:10);
 for(let i=0;i<n;i++){await p.evaluate(y=>scrollTo(0,y),i*vh);await p.waitForTimeout(500);await p.screenshot({path:`${dir}/s${String(i+1).padStart(2,'0')}.png`});}
 fs.writeFileSync(`${dir}/meta.json`,JSON.stringify({H,vh}));
 console.log(dev,pg,H);await ctx.close();}
await b.close()})();
