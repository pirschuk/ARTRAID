/* Широкий экран (от 768 px): колонка фильтров, выпадающие списки вместо шторок, чипы выбранного, стрелки на фото.
   Состояние — то же fst из filters-state.js, поэтому выбор сохраняется при переходе телефон ↔ компьютер. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const A=document.body.classList.contains('d-a'),wide=matchMedia('(min-width:768px)'),flt=$('.filters'),cards=$('.cards'),picked=$('.picked');
const has=(k,id)=>fst.items.some(p=>matchProduct(p,{...fst.sel,[k]:[id]}));
const rows=k=>FILTER_GROUPS[k].opts.map(([id,n])=>`<label class="opt"><input type="checkbox" data-f="${k}" value="${id}"><span>${n}</span></label>`).join('');
const set=(k,id)=>{const s={};FILTER_ALL.forEach(g=>s[g]=[...fst.sel[g]]);const i=s[k].indexOf(id);i<0?s[k].push(id):s[k].splice(i,1);fst.apply(s);};
const reset=()=>fst.apply(Object.fromEntries(FILTER_ALL.map(k=>[k,[]])));

/* A: колонка */
const side=$('.side');
if(side){side.innerHTML=FILTER_ALL.map((k,i)=>`<details${i<2?' open':''}><summary>${FILTER_GROUPS[k].title}<span class="badge red" data-n="${k}" hidden></span><i class="chev" data-icon="chevron-down"></i></summary><div class="in">${rows(k)}</div></details>`).join('');hydrateIcons(side);}
/* B: один фильтр «Часть тела», появляется, когда плитки ушли вверх */
const seg=$('.zchip');
if(seg){seg.addEventListener('click',e=>{if(fst.count('zone')&&e.target.closest('.ico:last-child'))fst.clear('zone');else openSheet('zone',fst,seg);});
 seg.addEventListener('transitionend',()=>place());}

/* выпадающий список вместо шторки (кроме «все фильтры» на планшете) */
let pop=null,from=null;
const shut=f=>{if(!pop)return;pop.remove();pop=null;from.setAttribute('aria-expanded',false);if(f)from.focus();};
/* список держится у своего чипа, даже если строка фильтров сдвинулась */
const place=()=>{if(!pop)return;const f=flt.getBoundingClientRect(),b=from.getBoundingClientRect(),max=b.right-pop.offsetWidth,left=b.left+pop.offsetWidth>document.documentElement.clientWidth-24?max:b.left;pop.style.left=left-f.left+'px';};
const sheet=window.openSheet;
window.openSheet=(kind,state,btn)=>{
 if(!wide.matches||kind==='all')return sheet(kind,state,btn);
 const same=pop&&from===btn;shut();if(same)return;
 from=btn;btn.setAttribute('aria-expanded',true);
 pop=document.createElement('div');pop.className='pop';
 pop.innerHTML=kind==='sort'?SORTS.map(s=>`<label class="opt"><input type="radio" name="so" value="${s.id}"${s.id===fst.sort?' checked':''}><span>${s.name}</span></label>`).join(''):rows(kind);
 flt.append(pop);
 place();
 sync();$('input:checked,input',pop)?.focus({preventScroll:true});
};
document.addEventListener('click',e=>{if(pop&&!e.target.closest('.pop,.chip'))shut();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop)shut(true);});
document.addEventListener('change',e=>{const i=e.target;if(i.dataset.f)set(i.dataset.f,i.value);else if(i.name==='so'){fst.setSort(i.value);shut(true);}});

picked.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.dataset.u?set(...b.dataset.u.split(':')):reset();});

function sync(){
 $$('input[data-f]').forEach(i=>{const k=i.dataset.f;i.checked=fst.sel[k].includes(i.value);i.closest('.opt').classList.toggle('off',!i.checked&&!has(k,i.value));});
 $$('[data-n]').forEach(b=>{const n=fst.count(b.dataset.n);b.textContent=n;b.hidden=!n;});
 if(seg){const n=fst.count('zone');seg.setAttribute('aria-pressed',n>0);$('.badge',seg)?.remove();if(n)seg.lastElementChild.insertAdjacentHTML('beforebegin',`<span class="badge red">${n}</span>`);
  const ic=seg.lastElementChild,want=n?'close':'chevron-down';if(ic.dataset.icon!==want){ic.dataset.icon=want;hydrateIcons(seg);}}
 const h=FILTER_ALL.flatMap(k=>fst.sel[k].map(id=>`<button class="chip" type="button" data-u="${k}:${id}"><span>${FILTER_GROUPS[k].opts.find(o=>o[0]===id)[1]}</span><i data-icon="close"></i></button>`));
 picked.innerHTML=h.length?h.join('')+'<button class="btn btn-text m" type="button">Сбросить всё</button>':'';hydrateIcons(picked);place();
}
let first=true;
fst.on(()=>{sync();if(first||!wide.matches)return;
 /* если список уехал вверх — вернуть его начало под шапку */
 const bar=flt.offsetHeight,t=(!A&&picked.firstChild?picked:cards).getBoundingClientRect().top;
 if(t<bar)scrollTo({top:scrollY+t-$('.hdr').offsetHeight-bar-8,behavior:'instant'});});

/* стрелки на фото: для мыши */
const arrows=c=>{if(c.querySelector('.pc-nav'))return;const g=$('.pc-gal',c);
 $('.pc-photo',c).insertAdjacentHTML('beforeend','<button class="pc-nav l w" type="button" aria-label="Предыдущее фото" disabled><i data-icon="chevron-left"></i></button><button class="pc-nav r w" type="button" aria-label="Следующее фото"><i data-icon="chevron-right"></i></button>');
 hydrateIcons($('.pc-photo',c));const[l,r]=$$('.pc-nav',c),go=d=>g.scrollTo({left:(Math.round(g.scrollLeft/g.clientWidth)+d)*g.clientWidth,behavior:'smooth'});
 l.onclick=()=>go(-1);r.onclick=()=>go(1);
 g.addEventListener('scroll',()=>{l.disabled=g.scrollLeft<8;r.disabled=g.scrollLeft>g.scrollWidth-g.clientWidth-8;},{passive:true});};

/* колонки по ширине; на телефоне — вид, выбранный переключателем */
let mode='';
const fit=()=>{const w=innerWidth,n=!wide.matches?0:A?(w>=1240?3:2):(w>=960?3:2),m=n+'';if(m===mode)return;mode=m;shut();
 if(n){cards.style.setProperty('--n',n);cat.setCols(n,true);$$('.pcard',cards).forEach(arrows);}
 else cat.setCols(+$('#vs [aria-pressed=true]').dataset.cols);};
addEventListener('resize',fit);
fst.on(()=>{if(mode>'0')$$('.pcard',cards).forEach(arrows);});

/* Карусель баннеров по Material 3 (multi-browse). pos — дробный номер крупного баннера; место 0 — крупный, 1 — средний, 2 — узкий.
   Лента зациклена: баннеры удвоены, уходящий сужается до нуля слева, новый вырастает справа. Тянуть мышью или пальцем, нажать на соседний, колесо вбок, ← →. */
const still=matchMedia('(prefers-reduced-motion: reduce)');
const car=$('#mcar');
if(car){
 const B=PROMO_BANNERS,WIDE=['banner-rating-wide.svg'],n=B.length*2,G=8;
 car.setAttribute('role','region');car.setAttribute('aria-label','Акции и предложения');
 car.innerHTML=[...B,...B].map((b,i)=>{const k=i%B.length;return `<a class="mc-i s${k}" href="${b.href||'#'}" draggable="false" aria-label="${b.alt}">${WIDE[k]?`<img src="${PHOTO_BASE}${WIDE[k]}" alt="" draggable="false">`:`<span class="mc-stub">${b.label}<small>Место под баннер</small></span>`}<span class="promo-tag">реклама</span></a>`;}).join('');
 const it=$$('.mc-i',car);let pos=0,key=[],L=0,raf=0;
 const mod=(a,m)=>((a%m)+m)%m,mix=(a,b,t)=>a+(b-a)*t;
 const draw=()=>{let x=0;
  it.map((e,i)=>{let s=mod(i-pos,n);if(s>n-1)s-=n;return{e,i,s};}).sort((a,b)=>a.s-b.s).forEach(({e,s})=>{
   /* входящий справа занимает остаток строки, поэтому промежутки всегда 8 */
   const w=s<=-1||s>=3?0:s<0?mix(key[0],0,-s):s<2?mix(key[Math.floor(s)],key[Math.floor(s)+1],s%1):Math.max(0,car.clientWidth-x);
   const g=Math.min(1,w/40);e.style.visibility=w<1?'hidden':'visible';e.style.width=w+'px';e.style.transform=`translateX(${x}px)`;
   e.tabIndex=Math.abs(s-Math.round(s))<.01&&s>-.5&&s<2.5?0:-1;
   const c=e.querySelector('.mc-stub'),t=e.querySelector('.promo-tag');if(c)c.style.opacity=Math.max(0,Math.min(1,(w-160)/80));t.style.opacity=Math.max(0,Math.min(1,(w-90)/40));
   if(w>0)x+=w+G*g;});};
 const size=()=>{const W=car.clientWidth;if(!W)return;const S=W>1000?72:48,M=Math.round(W*(W>1000?.24:.18));L=W-S-M-2*G;key=[L,M,S,0];car.style.height=Math.round(L*310/900)+'px';$$('img',car).forEach(i=>i.style.width=L+'px');draw();};
 const go=to=>{cancelAnimationFrame(raf);const a=pos,t0=performance.now(),d=still.matches?1:480;const f=t=>{const k=Math.min(1,(t-t0)/d),q=1-Math.pow(1-k,4);pos=mix(a,to,q);if(k<1)raf=requestAnimationFrame(f);else pos=mod(Math.round(to),n);draw();};raf=requestAnimationFrame(f);};
 let d=null,moved=false;
 car.addEventListener('pointerdown',e=>{if(e.button)return;cancelAnimationFrame(raf);d={x:e.clientX,p:pos,v:0,l:e.clientX};moved=false;});
 addEventListener('pointermove',e=>{if(!d)return;if(!moved&&Math.abs(e.clientX-d.x)>6){moved=true;car.classList.add('drag');}if(moved){d.v=e.clientX-d.l;d.l=e.clientX;pos=d.p-(e.clientX-d.x)/L*1.4;draw();}});
 const up=()=>{if(!d)return;const q=d;d=null;car.classList.remove('drag');if(moved){const m=pos-q.p;go(Math.abs(m)<.08?Math.round(q.p):m>0?Math.ceil(q.p-.01+Math.max(m-.5,0)+.02):Math.floor(q.p+.01+Math.min(m+.5,0)-.02));}else if(pos%1)go(Math.round(pos));};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 car.addEventListener('click',e=>{if(moved){e.preventDefault();return;}const i=it.indexOf(e.target.closest('.mc-i'));if(i<0)return;const s=mod(i-Math.round(pos),n);if(s){e.preventDefault();go(Math.round(pos)+s);}else if(it[i].getAttribute('href')==='#')e.preventDefault();});
 let lock=0;car.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();if(e.timeStamp<lock||Math.abs(e.deltaX)<8)return;lock=e.timeStamp+600;go(Math.round(pos)+Math.sign(e.deltaX));},{passive:false});
 car.addEventListener('keydown',e=>{const s=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!s)return;e.preventDefault();const to=Math.round(pos)+s;go(to);it[mod(to,n)].focus({preventScroll:true});});
 new ResizeObserver(size).observe(car);size();
}

const onS=()=>{if(!wide.matches)return;if(!still.matches&&scrollY<1400)document.documentElement.style.setProperty('--sy',scrollY);
 if(seg)flt.classList.toggle('seg-on',$('.filter-cards').getBoundingClientRect().bottom<$('.hdr').offsetHeight);};
addEventListener('scroll',()=>requestAnimationFrame(onS),{passive:true});
sync();fit();onS();first=false;
}
