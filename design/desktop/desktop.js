/* Десктоп каталога: сборка страницы из компонентов ../final/. Фильтры слева (Klarna), баннеры в ряд, сетка по 3. */
window.PHOTO_BASE='../catalog/photo/';
const items=Array.from({length:32},(_,i)=>PRODUCTS[i%PRODUCTS.length]);
const st=createFiltersState(items);
document.getElementById('promo').outerHTML=promoBannersHTML();initPromoBanners();
{const p=document.querySelector('.promo'),tr=p.querySelector('.promo-track');
 const step=()=>tr.children[1].offsetLeft-tr.children[0].offsetLeft;
 ['prev','next'].forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.className='dpromo-arrow '+k;b.setAttribute('aria-label',i?'Дальше':'Назад');b.innerHTML=`<i data-icon="chevron-${i?'right':'left'}"></i>`;b.onclick=()=>tr.scrollBy({left:(i?1:-1)*step(),behavior:'smooth'});p.append(b);});}
initFilterCards(document.getElementById('fcs'),st);

/* Фильтры слева */
const side=document.getElementById('dside'),GROUPS=['purpose','type','category','disease'],OPEN=new Set(['purpose','type']),ALLSHOWN=new Set(),LIM=5;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const renderSide=()=>{
 side.innerHTML=`<div class="dside-h"><h2>Фильтры</h2><button class="btn btn-text dclear" type="button" data-reset ${st.total()?'':'disabled'}>Сбросить</button></div>`+GROUPS.map(k=>{
  const g=FILTER_GROUPS[k],sel=st.sel[k],all=ALLSHOWN.has(k),opts=all?g.opts:g.opts.filter((o,i)=>i<LIM||sel.includes(o[0]));
  return `<div class="dgrp${OPEN.has(k)||sel.length?' open':''}" data-k="${k}"><button class="dgrp-h" type="button" aria-expanded="${OPEN.has(k)||sel.length?'true':'false'}">${g.title}${sel.length?`<span class="bdg">${sel.length}</span>`:''}<i data-icon="chevron-down" data-size="20"></i></button><div class="dgrp-b">${opts.map(([id,n])=>`<label class="dck"><input type="checkbox" data-k="${k}" value="${id}"${sel.includes(id)?' checked':''}><span class="box"></span><span>${esc(n)}</span></label>`).join('')}${g.opts.length>opts.length||all&&g.opts.length>LIM?`<button class="dgrp-more" type="button" data-more="${k}">${all?'Свернуть':'Показать все ('+g.opts.length+')'}</button>`:''}</div></div>`;}).join('');
 hydrateIcons(side);
};
side.addEventListener('click',e=>{
 if(e.target.closest('[data-reset]')){[...FILTER_KEYS,'zone'].forEach(k=>st.sel[k].length&&st.clear(k));return;}
 const m=e.target.closest('[data-more]');if(m){const k=m.dataset.more;ALLSHOWN.has(k)?ALLSHOWN.delete(k):ALLSHOWN.add(k);renderSide();return;}
 const h=e.target.closest('.dgrp-h');if(h){const g=h.parentElement,k=g.dataset.k,o=!g.classList.contains('open');o?OPEN.add(k):OPEN.delete(k);g.classList.toggle('open',o);h.setAttribute('aria-expanded',o);}
});
side.addEventListener('change',e=>{const i=e.target.closest('input[data-k]');if(!i)return;const k=i.dataset.k,a=st.sel[k].slice(),j=a.indexOf(i.value);j<0?a.push(i.value):a.splice(j,1);const sel={};FILTER_ALL.forEach(x=>sel[x]=st.sel[x].slice());sel[k]=a;st.apply(sel);});

/* Панель над сеткой: выбранное чипами и сортировка */
const bar=document.getElementById('dsel'),sortEl=document.getElementById('dsort');
const labelOf=(k,id)=>(FILTER_GROUPS[k].opts.find(o=>o[0]===id)||[])[1]||id;
const renderBar=()=>{
 const chips=['zone',...FILTER_KEYS].flatMap(k=>st.sel[k].map(id=>[k,id]));
 bar.innerHTML=chips.length?`<span class="dsel-t">Выбрано:</span>`+chips.map(([k,id])=>`<button class="dchip" type="button" data-k="${k}" data-id="${id}">${esc(labelOf(k,id))}<i data-icon="close" data-size="20"></i></button>`).join('')+`<button class="dclear" type="button" data-all>Сбросить всё</button>`:'';
 hydrateIcons(bar);
};
bar.addEventListener('click',e=>{
 if(e.target.closest('[data-all]')){[...FILTER_KEYS,'zone'].forEach(k=>st.sel[k].length&&st.clear(k));return;}
 const c=e.target.closest('.dchip');if(!c)return;const k=c.dataset.k,id=c.dataset.id;
 if(k==='zone')return st.togglePart(id);
 const sel={};FILTER_ALL.forEach(x=>sel[x]=st.sel[x].slice());sel[k]=sel[k].filter(x=>x!==id);st.apply(sel);
});
const renderSort=()=>{
 const cur=SORTS.find(s=>s.id===st.sort);
 sortEl.innerHTML=`<button class="dsort-b" type="button" aria-haspopup="true" aria-expanded="false"><i data-icon="sort"></i><span class="lbl">Сортировка:</span> ${cur.name}<i data-icon="chevron-down" data-size="20"></i></button><div class="dsort-m" role="menu">${SORTS.map(s=>`<button type="button" role="menuitemradio" aria-checked="${s.id===st.sort}" data-s="${s.id}">${s.name}${s.id===st.sort?'<i data-icon="check" data-size="20"></i>':''}</button>`).join('')}</div>`;hydrateIcons(sortEl);
};
sortEl.addEventListener('click',e=>{
 const s=e.target.closest('[data-s]');if(s){sortEl.classList.remove('open');st.setSort(s.dataset.s);return;}
 if(e.target.closest('.dsort-b')){const o=sortEl.classList.toggle('open');sortEl.querySelector('.dsort-b').setAttribute('aria-expanded',o);}
});
document.addEventListener('click',e=>{if(!sortEl.contains(e.target))sortEl.classList.remove('open');});
document.addEventListener('keydown',e=>{if(e.key==='Escape')sortEl.classList.remove('open');});

/* Сетка: 6 карточек · блок звонка · 6 · «Показать ещё» */
const grid=document.getElementById('dcards'),holder=document.createElement('div');
holder.innerHTML=items.map(productCardHTML).join('')+callBlockHTML()+'<button class="btn btn-secondary more-btn" type="button">Показать ещё<i data-icon="chevron-down"></i></button><div class="cat-empty" hidden><h2>Ничего не нашлось</h2><p>Попробуйте убрать часть фильтров.</p><button class="btn btn-secondary" type="button">Сбросить фильтры</button></div>';
const cards=[...holder.children].slice(0,items.length),call=holder.children[items.length],more=holder.children[items.length+1],empty=holder.children[items.length+2];
hydrateIcons(holder);
const cols=()=>innerWidth>=1200?3:2;let vis=[],extra=0;
const layout=()=>{
 const n=cols()*2,shown=Math.min(vis.length,2*n+extra),frag=document.createDocumentFragment(),show=vis.slice(0,shown).map(i=>cards[i]);
 if(!vis.length){frag.append(empty);empty.hidden=false;}
 else{show.slice(0,n).forEach(c=>frag.append(c));frag.append(call);show.slice(n).forEach(c=>frag.append(c));if(shown<vis.length)frag.append(more);}
 grid.replaceChildren(frag);
};
const refresh=()=>{const so=SORTS.find(s=>s.id===st.sort);vis=items.map((p,i)=>i).filter(i=>matchProduct(items[i],st.sel)).sort((a,b)=>so.f(items[a],items[b]));extra=0;layout();};
more.addEventListener('click',()=>{extra+=cols()*2;layout();});
empty.querySelector('button').addEventListener('click',()=>[...FILTER_KEYS,'zone'].forEach(k=>st.sel[k].length&&st.clear(k)));
initProductCards(grid);
addEventListener('resize',()=>layout());
st.on(()=>{renderSide();renderBar();renderSort();refresh();});
renderSide();renderBar();renderSort();refresh();
