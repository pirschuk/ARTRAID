// Собирает вайрфрейм из живого прототипа: замеряет блоки и отступы, пишет wireframe.html
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const SRC='file://'+path.resolve(__dirname,'../catalog/catalog.html');
(async()=>{const b=await chromium.launch();const frames=[];
for(const view of [1,2]){
 const c=await b.newContext({viewport:{width:375,height:900}});const p=await c.newPage();
 await p.addInitScript(v=>{try{localStorage.setItem('artraid-view1',v)}catch(e){}},String(view));
 await p.goto(SRC);await p.waitForTimeout(500);
 frames.push(await p.evaluate((view)=>{
  const R=e=>{const r=e.getBoundingClientRect();return {x:r.left,y:r.top+scrollY,w:r.width,h:r.height,r:Math.round(parseFloat(getComputedStyle(e).borderTopLeftRadius)||0)}};
  const q=s=>document.querySelector(s), qa=s=>[...document.querySelectorAll(s)];
  const boxes=[], ann=[];
  const add=(e,d,label)=>{if(!e)return;const r=R(e);boxes.push({...r,d,label});return r};
  const V=(a,b,x)=>{if(a&&b)ann.push({t:'v',x:x??(Math.max(a.x,b.x)+Math.min(a.x+a.w,b.x+b.w))/2,y1:a.y+a.h,y2:b.y})};
  const H=(a,b,y,auto)=>{if(a&&b)ann.push({t:'h',y:y??(Math.max(a.y,b.y)+Math.min(a.y+a.h,b.y+b.h))/2,x1:a.x+a.w,x2:b.x,auto})};
  const TX=(e,d,label)=>{if(!e)return;const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect();const E=e.getBoundingClientRect(),cs=getComputedStyle(e);const o={x:r.left,y:E.top+scrollY+parseFloat(cs.paddingTop),w:r.width,h:E.height-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),r:0};boxes.push({...o,d,label});return o};
  const IN=(p,c,sides)=>{if(!p||!c)return;for(const s of sides){
   if(s==='l')ann.push({t:'h',y:c.y+c.h/2,x1:p.x,x2:c.x});
   if(s==='r')ann.push({t:'h',y:c.y+c.h/2,x1:c.x+c.w,x2:p.x+p.w});
   if(s==='t')ann.push({t:'v',x:c.x+c.w/2,y1:p.y,y2:c.y});
   if(s==='b')ann.push({t:'v',x:c.x+c.w/2,y1:c.y+c.h,y2:p.y+p.h});}};
  const SCR={x:0,y:0,w:375,h:1e5};
  // шапка
  const top=add(q('.top'),1,'Шапка');
  const lg=add(q('.top .lg'),2,'Лого'); const sq=qa('.top .sq').map(e=>add(e,2,''));
  const r2=qa('.top .r2>a').map((e,i)=>add(e,2,i<2?'':'Телефон'));
  IN(top,lg,['l','t']); IN(top,sq[3],['r']); H(sq[0],sq[1]); H(lg,sq[0],undefined,1);
  const R1=R(q('.top .r1')),R2=R(q('.top .r2'));V(R1,R2,lg.x+18); H(r2[0],r2[1]); H(r2[1],r2[2]); IN(top,R2,['b']);
  // крошки, заголовок, части тела
  const cr=TX(q('.crumbs'),1,'Крошки'); const tt=TX(q('.ttl'),1,'Заголовок');
  const zs=qa('.zones>button').map(e=>add(e,1,'Часть тела'));
  qa('.zones>button').forEach(z=>{[...z.children].forEach(ch=>add(ch,2,''))});
  IN(SCR,cr,['l']); IN(SCR,tt,['l']); IN(SCR,zs[0],['l']); H(zs[0],zs[1]);
  const zi=R(q('.zones>button').children[0]); IN(zs[0],zi,['l','t']);
  // панель
  const seg=add(q('.row1 .seg'),1,'Вид'); const sb=qa('.row1 .seg>button').map(e=>add(e,2,''));
  const so=add(q('#sortBtn'),1,'Сортировка'); const fb=add(q('.fbtn'),1,'Фильтры');
  IN(SCR,seg,['l']); IN(SCR,fb,['r']); H(seg,so,undefined,1); H(so,fb,undefined,1); IN(seg,sb[0],['l','t']); H(sb[0],sb[1]);
  const ch=qa('#chips>*').slice(0,3).map(e=>add(e,1,'Чип')); IN(SCR,ch[0],['l']); H(ch[0],ch[1]); V(seg,ch[0],ch[0].x+ch[0].w/2);
  // вертикальный ритм страницы
  if(view===1){V(top,cr,300);V(cr,tt,300);V(tt,zs[1],300);V(zs[1],so,so.x+so.w/2);}
  // карточки
  const cards=qa('.card').slice(0,view===1?1:4);
  cards.forEach((cd,i)=>{const C=add(cd,1,i?'':'Карточка');
   const ph=add(cd.querySelector('.ph'),2,'Фото 3:4'); const tg=[...cd.querySelectorAll('.bdg>span')].map(e=>add(e,3,''));
   const fv=add(cd.querySelector('.fav'),3,''); const dt=add(cd.querySelector('.dots'),2,'Точки');
   const pr=add(cd.querySelector('.pr'),2,'Цена'); const nm=add(cd.querySelector('.nm'),2,'Название'); const bt=add(cd.querySelector('.act .btn,.act .step'),2,'В корзину');
   if(i===0){IN(C,ph,['l','t','r']); V(ph,dt); V(dt,pr,pr.x+12); V(pr,nm,nm.x+12); V(nm,bt,bt.x+bt.w/2); IN(C,bt,['l','b']);
    if(tg.length){IN(ph,tg[tg.length-1],['l','b']); if(tg.length>1)V(tg[0],tg[1],tg[0].x+8);} if(fv)IN(ph,fv,['t','r']);}
  });
  if(view===1)V(ch[1],R(cards[0]),R(cards[0]).x+R(cards[0]).w/2); else {const a=R(cards[0]),b2=R(cards[1]),c3=R(cards[2]);H(a,b2);V(a,c3,a.x+a.w/2);IN(SCR,a,['l']);IN(SCR,b2,['r']);V(ch[1],a,a.x+a.w/2)}
  const last=view===1?R(cards[0]):R(cards[3]||cards[2]);
  const y0=view===1?0:R(q('.row1')).y-16, y1=last.y+last.h+24;
  return {view,y0,y1,boxes:boxes.filter(b=>b.y<y1&&b.y+b.h>y0),ann:ann.filter(a=>(a.y??a.y1)<y1&&(a.y??a.y2)>y0).map(a=>({...a,v:Math.round((a.t==='v'?a.y2-a.y1:a.x2-a.x1)*10)/10})).filter(a=>a.v>0.4)};
 },view));
 await c.close();}
await b.close();
const tpl=fs.readFileSync(path.join(__dirname,'tpl.html'),'utf8');
fs.writeFileSync(path.join(__dirname,'wireframe.html'),tpl.replace('/*DATA*/null',JSON.stringify(frames)));
console.log(frames.map(f=>[f.view,f.boxes.length,f.ann.length,Math.round(f.y1-f.y0)]));
})();
