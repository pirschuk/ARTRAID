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
/* B: части тела в строке */
const seg=$('.zseg');
if(seg){seg.innerHTML=FILTER_CARDS.map(([id,n])=>`<button type="button" data-z="${id}">${n}</button>`).join('');seg.addEventListener('click',e=>{const b=e.target.closest('button');if(b)fst.togglePart(b.dataset.z);});}

/* выпадающий список вместо шторки (кроме «все фильтры» на планшете) */
let pop=null,from=null;
const shut=f=>{if(!pop)return;pop.remove();pop=null;from.setAttribute('aria-expanded',false);if(f)from.focus();};
/* список держится у своего чипа, даже если строка фильтров сдвинулась */
const place=()=>{if(!pop)return;const f=flt.getBoundingClientRect(),b=from.getBoundingClientRect(),max=b.right-pop.offsetWidth,left=b.left+pop.offsetWidth>document.documentElement.clientWidth-24?max:b.left;pop.style.left=left-f.left+'px';};
if(seg)seg.addEventListener('transitionend',place);
const sheet=window.openSheet;
window.openSheet=(kind,state,btn)=>{
 if(!wide.matches||kind==='all')return sheet(kind,state,btn);
 const same=pop&&from===btn;shut();if(same)return;
 from=btn;btn.setAttribute('aria-expanded',true);
 pop=document.createElement('div');pop.className='pop';
 pop.innerHTML=kind==='sort'?SORTS.map(s=>`<label class="opt"><input type="radio" name="so" value="${s.id}"${s.id===fst.sort?' checked':''}><span>${s.name}</span></label>`).join(''):rows(kind);
 flt.append(pop);
 place();if(A&&innerWidth>=1000)pop.style.top='calc(100% + 8px)';
 sync();$('input:checked,input',pop)?.focus({preventScroll:true});
};
document.addEventListener('click',e=>{if(pop&&!e.target.closest('.pop,.chip'))shut();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pop)shut(true);});
document.addEventListener('change',e=>{const i=e.target;if(i.dataset.f)set(i.dataset.f,i.value);else if(i.name==='so'){fst.setSort(i.value);shut(true);}});

picked.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.dataset.u?set(...b.dataset.u.split(':')):reset();});

function sync(){
 $$('input[data-f]').forEach(i=>{const k=i.dataset.f;i.checked=fst.sel[k].includes(i.value);i.closest('.opt').classList.toggle('off',!i.checked&&!has(k,i.value));});
 $$('[data-n]').forEach(b=>{const n=fst.count(b.dataset.n);b.textContent=n;b.hidden=!n;});
 $$('[data-z]').forEach(b=>b.setAttribute('aria-pressed',fst.sel.zone.includes(b.dataset.z)));
 const h=FILTER_ALL.flatMap(k=>fst.sel[k].map(id=>`<button class="chip" type="button" data-u="${k}:${id}"><span>${FILTER_GROUPS[k].opts.find(o=>o[0]===id)[1]}</span><i data-icon="close"></i></button>`));
 picked.innerHTML=h.length?h.join('')+'<button class="btn btn-text m" type="button">Сбросить всё</button>':'';hydrateIcons(picked);place();
}
let first=true;
fst.on(()=>{sync();if(first||!wide.matches)return;
 /* если список уехал вверх — вернуть его начало под шапку */
 const bar=A&&innerWidth>=1000?0:flt.offsetHeight,t=(picked.firstChild?picked:cards).getBoundingClientRect().top;
 const need=$('.hdr').offsetHeight+bar+16;if(t<bar)scrollTo({top:scrollY+t-need,behavior:'instant'});});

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

const still=matchMedia('(prefers-reduced-motion: reduce)');
const onS=()=>{if(!wide.matches)return;if(!still.matches&&scrollY<1400)document.documentElement.style.setProperty('--sy',scrollY);
 if(seg)flt.classList.toggle('seg-on',$('.filter-cards').getBoundingClientRect().bottom<$('.hdr').offsetHeight);};
addEventListener('scroll',()=>requestAnimationFrame(onS),{passive:true});
sync();fit();onS();first=false;
}
