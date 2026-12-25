/* Все экраны: карусель баннеров, меню шапки, фильтр «Часть тела». От 768 px ещё выпадающие списки вместо шторок, чипы выбранного, стрелки на фото.
   Состояние — то же fst из filters-state.js, поэтому выбор сохраняется при переходе телефон ↔ компьютер. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const wide=matchMedia('(min-width:768px)'),flt=$('.filters'),cards=$('.cards'),picked=$('.picked');
const has=(k,id)=>fst.items.some(p=>matchProduct(p,{...fst.sel,[k]:[id]}));
/* короткие подписи: заголовок группы уже говорит «Назначение», поэтому без «Боли в…»; полная формулировка — в подсказке. Всё в одну строку */
const SHORT={purpose:{varicose:'Варикоз и отёки',joints:'Суставы',spine:'Спина и шея',stroke:'После инсульта',bedsores:'Пролежни',insomnia:'Сон и стресс',hyper:'Давление',headache:'Головная боль'},
 type:{wrap:'Повязки',pillow:'Подушки',mattress:'Матрасы',shoes:'Обувь',hats:'Шапки и маски',vests:'Жилеты и шорты',capsules:'Капсулы',covers:'Чехлы',pets:'Для животных'},
 category:{med:'Медицинские',sleep:'Сон',head:'Голова',neckback:'Шея и спина',arms:'Руки',legs:'Ноги',pelvis:'Малый таз',lumbar:'Поясница',feet:'Стопы',neck:'Шея'}};
const label=(k,id)=>SHORT[k]?.[id]||(k==='zone'?FILTER_CARDS:FILTER_GROUPS[k].opts).find(o=>o[0]===id)[1];
const rows=k=>FILTER_GROUPS[k].opts.map(([id,n])=>`<label class="opt" title="${n}"><input type="checkbox" data-f="${k}" value="${id}"><span>${label(k,id)}</span></label>`).join('');
const set=(k,id)=>{const s={};FILTER_ALL.forEach(g=>s[g]=[...fst.sel[g]]);const i=s[k].indexOf(id);i<0?s[k].push(id):s[k].splice(i,1);fst.apply(s);};
const reset=()=>fst.apply({...Object.fromEntries(FILTER_ALL.map(k=>[k,[]])),med:false});

/* тоггл «Только медицинские»: последний в ленте фильтров; на телефоне он внизу шторки «Фильтры» */
const lane=$('.quick-filters');
lane.append(Object.assign(document.createElement('div'),{className:'mt w',innerHTML:medToggleHTML()}));
const med=$('[data-med]',lane);med.addEventListener('click',()=>fst.setMed(!fst.sel.med));
/* «Часть тела» — первым в ленте (на телефоне сразу после кнопки всех фильтров) */
lane.querySelector('.filter-btn').after($('.zchip'));
/* края ленты растворяются там, где есть что листать */
const fade=()=>{const l=lane.scrollLeft,r=lane.scrollWidth-lane.clientWidth-l;lane.classList.toggle('fl',wide.matches&&l>4);lane.classList.toggle('fr',wide.matches&&r>4);};
lane.addEventListener('scroll',()=>{fade();place();},{passive:true});new ResizeObserver(fade).observe(lane);
lane.addEventListener('click',e=>{if(wide.matches)e.target.closest('.chip,.med-tg')?.scrollIntoView({block:'nearest',inline:'nearest'});});
/* фильтр «Часть тела»: всегда первый в строке, выбор общий с плитками; «Сон» — только плиткой, чип его не считает и не сбрасывает */
const seg=$('.zchip'),zn=()=>fst.sel.zone.filter(z=>z!=='sleep').length;
if(seg){seg.addEventListener('click',e=>{if(zn()&&e.target.closest('.ico:last-child'))fst.apply({...fst.sel,zone:fst.sel.zone.filter(z=>z==='sleep')});else openSheet('zone',fst,seg);});
}

/* выпадающий список вместо шторки (от 768 px) */
let pop=null,from=null;
const shut=f=>{if(!pop)return;pop.remove();pop=null;from.setAttribute('aria-expanded',false);if(f)from.focus();};
/* список держится у своего чипа, даже если строка фильтров сдвинулась */
const place=()=>{if(!pop)return;const f=flt.getBoundingClientRect(),b=from.getBoundingClientRect(),W=document.documentElement.clientWidth,m=24,left=Math.max(m,Math.min(b.left,Math.max(b.right,W-m)-pop.offsetWidth,W-m-pop.offsetWidth));pop.style.left=left-f.left+'px';pop.style.top=b.bottom-f.top+8+'px';};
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
 med.setAttribute('aria-checked',fst.sel.med);med.classList.toggle('off',!fst.sel.med&&!fst.items.some(p=>matchProduct(p,{...fst.sel,med:true})));fade();
 if(seg){const n=zn();seg.setAttribute('aria-pressed',n>0);$('.badge',seg)?.remove();if(n)seg.lastElementChild.insertAdjacentHTML('beforebegin',`<span class="badge red">${n}</span>`);
  const ic=seg.lastElementChild,want=n?'close':'chevron-down';if(ic.dataset.icon!==want){ic.dataset.icon=want;hydrateIcons(seg);}}
 const h=FILTER_ALL.flatMap(k=>fst.sel[k].map(id=>`<button class="chip" type="button" data-u="${k}:${id}"><span>${label(k,id)}</span><i data-icon="close"></i></button>`));
 picked.innerHTML=h.length?h.join('')+'<button class="btn btn-text m" type="button">Сбросить всё</button>':'';hydrateIcons(picked);place();
}
let first=true;
fst.on(()=>{sync();if(first||!wide.matches)return;
 /* если список уехал вверх — вернуть его начало под шапку */
 const bar=flt.offsetHeight,t=(picked.offsetHeight?picked:cards).getBoundingClientRect().top;
 if(t<bar)scrollTo({top:scrollY+t-$('.hdr').offsetHeight-bar-8,behavior:'instant'});});

/* стрелки на фото: для мыши */
const arrows=c=>{if(c.querySelector('.pc-nav'))return;const g=$('.pc-gal',c);
 $('.pc-photo',c).insertAdjacentHTML('beforeend','<button class="pc-nav l w" type="button" aria-label="Предыдущее фото" disabled><i data-icon="chevron-left"></i></button><button class="pc-nav r w" type="button" aria-label="Следующее фото"><i data-icon="chevron-right"></i></button>');
 hydrateIcons($('.pc-photo',c));const[l,r]=$$('.pc-nav',c),go=d=>g.scrollTo({left:(Math.round(g.scrollLeft/g.clientWidth)+d)*g.clientWidth,behavior:'smooth'});
 l.onclick=()=>go(-1);r.onclick=()=>go(1);
 g.addEventListener('scroll',()=>{l.disabled=g.scrollLeft<8;r.disabled=g.scrollLeft>g.scrollWidth-g.clientWidth-8;},{passive:true});};

/* колонки по ширине; на телефоне — вид, выбранный переключателем */
let mode='';
/* планшет: переключатель вида — 2 или 4 карточки в ряд */
const vs=$('#vs'),names=$$('button',vs).map(b=>b.ariaLabel);
/* ширина окна без полосы прокрутки: иначе на Windows рабочая область теряет 15 px */
const root=document.documentElement,vw=()=>root.style.setProperty('--g-vw',root.clientWidth+'px');vw();new ResizeObserver(vw).observe(root);
const fit=()=>{const w=innerWidth,tab=wide.matches&&w<1000,n=!wide.matches?0:tab?+$('[aria-pressed=true]',vs).dataset.cols*2:+getComputedStyle(root).getPropertyValue('--g-cols');$$('button',vs).forEach((b,i)=>{b.ariaLabel=tab?['Две карточки в ряд','Четыре карточки в ряд'][i]:names[i];b.firstElementChild.dataset.icon=tab?['cols-2','cols-4'][i]:['view-1','view-2'][i];});hydrateIcons(vs);const m=n+(tab?'.0':'');if(m===mode)return;mode=m;shut();
 if(n){cards.style.setProperty('--n',n);cat.setCols(n,true);$$('.pcard',cards).forEach(arrows);}
 else cat.setCols(+$('#vs [aria-pressed=true]').dataset.cols);strip();};
addEventListener('resize',fit);
vs.addEventListener('click',()=>{if(wide.matches){mode='';fit();}});
/* блок звонка занял целый ряд → низкая полоса (strip), одну ячейку → узкий вид (slim) */
const strip=()=>{const c=$('.call-block',cards),n=+mode;if(n)$$('.pcard',cards).forEach(p=>p.classList.toggle('m',n===4&&innerWidth<1000));if(!c)return;const rest=n?+cards.style.getPropertyValue('--rest'):0;c.classList.toggle('strip',n>0&&rest===n);c.classList.toggle('slim',n>2&&rest===1);};
fst.on(()=>{if(mode>'0')$$('.pcard',cards).forEach(arrows);strip();});

/* Карусель баннеров по Material 3 (center-aligned hero): маленький · большой · маленький. pos — дробный номер большого баннера, место 0 — большой, ±1 — маленькие.
   Телефон: баннер шириной с карточку (экран − 32, 12:5), края соседних видны по 8. Лента зациклена: баннеры удвоены. Картинка всегда в натуральный размер (без масштаба): прежний баннер уезжает влево, новый открывается справа налево, как из-за шторки. Листается сама раз в 5 с; пауза — курсор или фокус на карусели,
   карусель не видна, вкладка скрыта; при «меньше движения» автопрокрутки нет. Вручную: тянуть, нажать на соседний, колесо вбок, ← →. */
const still=matchMedia('(prefers-reduced-motion: reduce)');
const car=$('#mcar');
if(car){
 const B=PROMO_BANNERS,n=B.length*2,SRC=()=>PHOTO_BASE+(!wide.matches?'banner-rating-phone.svg':innerWidth>=1000?'banner-rating-wide.svg':'banner-rating-mid.svg');
 car.setAttribute('role','region');car.setAttribute('aria-label','Акции и предложения');
 car.innerHTML=[...B,...B].map(b=>`<a class="mc-i" href="${b.href||'#'}" draggable="false" aria-label="${b.alt}"><img alt="" draggable="false"><span class="promo-tag">реклама</span></a>`).join('');
 const it=$$('.mc-i',car);let pos=0,key=[],L=0,raf=0,O=0,G=8;/* O — на телефоне соседние баннеры уходят за край экрана на 16, видно по 8 */
 const mod=(a,m)=>((a%m)+m)%m,mix=(a,b,t)=>a+(b-a)*t;
 const norm=s=>{s=mod(s,n);return s>=n/2?s-n:s;};
 const draw=()=>{let x=-O;const[Lg,S]=key;
  it.map((e,i)=>({e,s:norm(i-pos)})).sort((a,b)=>a.s-b.s).forEach(({e,s})=>{
   /* входящий справа занимает остаток строки, поэтому промежутки всегда одинаковые */
   const w=s<=-2||s>=2?0:s<-1?S*(s+2):s<0?mix(S,Lg,s+1):s<=1?mix(Lg,S,s):Math.max(0,car.clientWidth+O-x),g=Math.min(1,w/24);
   e.style.visibility=w<1?'hidden':'visible';e.style.width=w+'px';e.style.transform=`translateX(${x}px)`;
   e.tabIndex=Math.abs(s)<1.01&&w>1?0:-1;e.querySelector('.promo-tag').style.opacity=Math.max(0,Math.min(1,(w-80)/30));
   /* как на samolet.ru: по краям — фрагменты соседних баннеров (слева конец предыдущего, справа начало следующего), приглушены; ярче — ближе к центру или при наведении (.pv/.nx в wide.css) */
   e.style.setProperty('--near',Math.max(0,1-Math.abs(s)).toFixed(3));e.firstElementChild.style.right=s>0?w-Lg+'px':'0';
   e.classList.toggle('pv',s<=-.99&&s>-1.01);e.classList.toggle('nx',s>=.99&&s<1.01);
   if(w>0)x+=w+G*g;});};
 const size=()=>{const W=car.clientWidth;if(!W)return;const big=innerWidth>=1000,ph=!wide.matches,S=big?50:ph?24:40;G=ph?8:12;O=ph?16:0;L=W+2*O-2*S-2*G;key=[L,S];car.style.height=Math.round(big?L*200/996:ph?L*5/12:L*160/660)+'px';$$('img',car).forEach(i=>{i.style.width=L+'px';if(i.getAttribute('src')!==SRC())i.src=SRC();});draw();};
 const go=to=>{cancelAnimationFrame(raf);const a=pos,t0=performance.now(),d=still.matches?1:900;const f=t=>{const k=Math.min(1,(t-t0)/d),q=k<.5?4*k*k*k:1-Math.pow(2-2*k,3)/2;pos=mix(a,to,q);if(k<1)raf=requestAnimationFrame(f);else pos=mod(Math.round(to),n);draw();};raf=requestAnimationFrame(f);};
 let d=null,moved=false;
 car.addEventListener('pointerdown',e=>{if(e.button)return;cancelAnimationFrame(raf);d={x:e.clientX,p:pos,v:0,l:e.clientX};moved=false;});
 addEventListener('pointermove',e=>{if(!d)return;if(!moved&&Math.abs(e.clientX-d.x)>6){moved=true;car.classList.add('drag');}if(moved){d.v=e.clientX-d.l;d.l=e.clientX;pos=d.p-(e.clientX-d.x)/L*1.2;draw();}});
 const up=()=>{if(!d)return;const q=d;d=null;car.classList.remove('drag');if(moved){const m=pos-q.p;go(Math.abs(m)<.08?Math.round(q.p):m>0?Math.ceil(q.p-.01+Math.max(m-.5,0)+.02):Math.floor(q.p+.01+Math.min(m+.5,0)-.02));}else if(pos%1)go(Math.round(pos));};
 addEventListener('pointerup',up);addEventListener('pointercancel',up);
 car.addEventListener('click',e=>{if(moved){e.preventDefault();return;}const i=it.indexOf(e.target.closest('.mc-i'));if(i<0)return;const s=norm(i-Math.round(pos));if(s){e.preventDefault();go(Math.round(pos)+s);}else if(it[i].getAttribute('href')==='#')e.preventDefault();});
 let lock=0;car.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)<=Math.abs(e.deltaY))return;e.preventDefault();if(e.timeStamp<lock||Math.abs(e.deltaX)<8)return;lock=e.timeStamp+600;go(Math.round(pos)+Math.sign(e.deltaX));},{passive:false});
 car.addEventListener('keydown',e=>{const s=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!s)return;e.preventDefault();const to=Math.round(pos)+s;go(to);it[mod(to,n)].focus({preventScroll:true});});
 let over=false,seen=true;
 car.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true;});car.addEventListener('pointerleave',()=>over=false);
 new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.5}).observe(car);
 let last=performance.now();car.addEventListener('pointerdown',()=>last=performance.now());
 setInterval(()=>{const t=performance.now();if(over||d||!seen||document.hidden||still.matches||car.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')){last=t;return;}if(t-last>=5000){last=t;go(Math.round(pos)+1);}},250);
 new ResizeObserver(size).observe(car);size();
}

/* шапка до 1000 px: «Каталог» открывается нажатием, бургер — меню на весь экран под шапкой */
{const sub=$('.dh-sub'),cat=$('.dh-cat'),burger=$('.burger'),menu=$('.dm'),touch=matchMedia('(max-width:999px),(hover:none)');
 const openCat=v=>{sub.classList.toggle('open',v);cat.setAttribute('aria-expanded',v);};
 /* боковое меню: <dialog> сам держит фокус внутри, закрывается по Esc и возвращает фокус на кнопку */
 const openMenu=v=>{if(v===menu.open)return;if(v){openCat(false);menu.showModal();menu.scrollTop=0;}else menu.close();root.style.overflow=v?'hidden':'';burger.setAttribute('aria-expanded',v);};
 cat.addEventListener('click',e=>{if(touch.matches){e.preventDefault();sub.classList.remove('shut');openCat(!sub.classList.contains('open'));}});
 burger.addEventListener('click',()=>openMenu(true));
 menu.addEventListener('close',()=>{root.style.overflow='';burger.setAttribute('aria-expanded',false);});
 menu.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left)openMenu(false);}else if(e.target.closest('a,.dm-x,[data-callback]'))openMenu(false);});
 /* меню «Каталог» = фильтры страницы: те же группы, порядок и подписи (label). Нажатие показывает в каталоге только этот раздел */
 const pop=$('.dh-pop');
 pop.innerHTML=FILTER_ALL.map(k=>`<div><b>${FILTER_GROUPS[k].title}</b>${FILTER_GROUPS[k].opts.map(([id,n])=>`<a href="#" data-g="${k}:${id}" title="${n}">${label(k,id)}</a>`).join('')}</div>`).join('')+'<div class="dh-all"><a href="#" data-g="med">Только медицинские</a><a href="#" data-g="">Весь каталог</a></div>';
 const pick=g=>{const s={zone:[],purpose:[],category:[],type:[],med:g==='med'};if(g.includes(':')){const [k,id]=g.split(':');s[k]=[id];}return s;};
 pop.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();fst.apply(pick(a.dataset.g));openCat(false);a.blur();sub.classList.add('shut');$('.catalog-sheet').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});
 sub.addEventListener('pointerleave',()=>sub.classList.remove('shut'));cat.addEventListener('focus',()=>sub.classList.remove('shut'));
 const mark=()=>pop.querySelectorAll('a').forEach(a=>{const g=a.dataset.g,[k,id]=g.split(':'),on=g==='med'?fst.sel.med:!!id&&fst.sel[k].includes(id);a.toggleAttribute('data-on',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');a.classList.toggle('off',!on&&!!g&&!fst.items.some(p=>matchProduct(p,pick(g))));});
 fst.on(mark);mark();
 document.addEventListener('click',e=>{if(!e.composedPath().includes(sub))openCat(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')openCat(false);});
 addEventListener('scroll',()=>{if(touch.matches)openCat(false);},{passive:true});
 matchMedia('(min-width:1000px)').addEventListener('change',()=>{openMenu(false);openCat(false);});}
document.addEventListener('touchstart',()=>{},{passive:true}); /* iOS: без этого не видно нажатого вида кнопок */
sync();fit();first=false;
}
