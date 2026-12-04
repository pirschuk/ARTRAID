const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const u of process.argv.slice(2)){try{await p.goto(u,{waitUntil:'load',timeout:40000});await p.waitForTimeout(3000);
const l=await p.evaluate(()=>[...new Set([...document.querySelectorAll('a[href]')].map(a=>a.href).filter(h=>h.startsWith(location.origin)))]);
console.log('##',u);console.log(l.filter(h=>h.split('/').length>5).slice(0,60).join('\n'));}catch(e){console.log('ERR',u,e.message.slice(0,80))}}
await b.close();})();
