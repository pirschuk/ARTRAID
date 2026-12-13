/* Sheet_Component: шторка снизу. Три вида:
   · «Фильтры» (kind='all') — все четыре группы подряд;
   · одна группа (kind='zone' | 'purpose' | 'type' | 'price') — открывается из быстрого фильтра;
   · «Сортировка» (kind='sort') — один вариант из списка.
   Сверху: стрелка назад и заголовок слева, справа текстовая кнопка «Сбросить» — только если в этой шторке уже есть применённые фильтры;
   нажатие сбрасывает их сразу. Ниже теги XL: белые с обводкой, выбранный — синяя обводка и синий текст.
   Внизу кнопка «Применить» с красным бейджем — сколько нашлось товаров. Кнопка есть только когда в шторке что-то выбрано;
   если товаров 0 — кнопка неактивна, бейдж «0». Выбор в шторке — черновик: в каталог он попадает по «Применить», стрелка назад закрывает без изменений. */
(()=>{
 let ov=null,opener=null;
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const close=()=>{if(!ov)return;const o=ov;ov=null;document.removeEventListener('keydown',key);document.documentElement.style.overflow='';
  const done=()=>o.remove();if(matchMedia('(prefers-reduced-motion: reduce)').matches){done();}else{o.classList.add('closing');setTimeout(done,200);}
  opener&&opener.focus&&opener.focus();};
 const key=e=>{if(e.key==='Escape'){close();return;}if(e.key!=='Tab'||!ov)return;
  const f=[...ov.querySelectorAll('button:not([disabled])')].filter(x=>x.offsetParent&&!x.closest('[inert]'));if(!f.length)return;
  const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}};
 const tags=(k,sel)=>FILTER_GROUPS[k].opts.map(([id,n])=>`<button class="tag-xl" type="button" data-k="${k}" data-id="${id}" aria-pressed="${sel.includes(id)}">${esc(n)}</button>`).join('');
 window.openSheet=(kind,state,from)=>{
  if(ov)return;opener=from||document.activeElement;
  const sort=kind==='sort',keys=kind==='all'?FILTER_KEYS:sort?[]:[kind];
  const draft={zone:[...state.sel.zone],purpose:[...state.sel.purpose],type:[...state.sel.type],price:[...state.sel.price]};let dSort=state.sort;
  const title=kind==='all'?'Фильтры':sort?'Сортировка':FILTER_GROUPS[kind].title;
  const body=sort?`<div class="xl-tags" role="radiogroup" aria-label="Сортировка">${SORTS.map(s=>`<button class="tag-xl" type="button" role="radio" data-sort="${s.id}" aria-checked="${s.id===dSort}" aria-pressed="${s.id===dSort}">${esc(s.name)}</button>`).join('')}</div>`
   :keys.map(k=>`<section class="sheet-sec">${kind==='all'?`<h3 class="sheet-h">${FILTER_GROUPS[k].title}</h3>`:''}<div class="xl-tags" data-g="${k}">${tags(k,draft[k])}</div></section>`).join('');
  const t=document.createElement('div');
  t.innerHTML=`<div class="sheet-overlay"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="shT">
   <header class="sheet-head"><button class="sheet-back" type="button" aria-label="Назад"><i data-icon="arrow-left"></i></button><h2 class="sheet-title" id="shT">${title}</h2><button class="sheet-reset" type="button" inert>Сбросить</button></header>
   <div class="sheet-body">${body}</div>
   <footer class="sheet-foot"><button class="btn-l btn-main sheet-apply" type="button">Применить<span class="badge red" hidden></span></button></footer></div></div>`;
  ov=t.firstElementChild;document.body.appendChild(ov);hydrateIcons(ov);
  document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
  const apply=ov.querySelector('.sheet-apply'),bd=apply.querySelector('.badge'),foot=ov.querySelector('.sheet-foot'),reset=ov.querySelector('.sheet-reset'),sheet=ov.querySelector('.sheet');
  /* место под кнопки занято всегда: скрытая кнопка невидима и недоступна, но не двигает остальное */
  const off=(el,v)=>{el.classList.toggle('is-off',v);el.toggleAttribute('inert',v);};
  const appliedAny=()=>sort?state.sort!=='pop':keys.some(k=>state.sel[k].length);
  const refresh=()=>{
   off(reset,!appliedAny());
   if(sort){off(foot,dSort===state.sort);return;}
   off(foot,!keys.some(k=>draft[k].length));
   const n=state.matching(draft);bd.hidden=false;bd.textContent=n;apply.disabled=n===0;apply.setAttribute('aria-label','Применить, найдено '+n);};
  refresh();
  ov.addEventListener('mousedown',e=>{if(e.target===ov)close();});
  ov.querySelector('.sheet-back').addEventListener('click',close);
  reset.addEventListener('click',()=>{
   if(sort){dSort='pop';state.setSort('pop');}
   else{const sel={zone:[...state.sel.zone],purpose:[...state.sel.purpose],type:[...state.sel.type],price:[...state.sel.price]};keys.forEach(k=>{sel[k]=[];draft[k]=[];});state.apply(sel);}
   ov.querySelectorAll('.tag-xl').forEach(b=>{const on=sort?b.dataset.sort===dSort:false;b.setAttribute('aria-pressed',on);if(sort)b.setAttribute('aria-checked',on);});refresh();});
  ov.querySelector('.sheet-body').addEventListener('click',e=>{
   const b=e.target.closest('.tag-xl');if(!b)return;
   if(sort){dSort=b.dataset.sort;ov.querySelectorAll('.tag-xl').forEach(x=>{const on=x===b;x.setAttribute('aria-pressed',on);x.setAttribute('aria-checked',on);});refresh();return;}
   const a=draft[b.dataset.k],id=b.dataset.id,i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);b.setAttribute('aria-pressed',i<0);refresh();});
  apply.addEventListener('click',()=>{if(apply.disabled)return;if(sort)state.setSort(dSort);else state.apply(draft);close();});
  setTimeout(()=>ov&&ov.querySelector('.sheet-back').focus(),0);
 };
 /* чип сортировки: открывает шторку и показывает выбранный вариант */
 window.initSortChip=(chip,state)=>{
  const upd=()=>{chip.querySelector('span').textContent=SORTS.find(s=>s.id===state.sort).name;chip.setAttribute('aria-label','Сортировка: '+SORTS.find(s=>s.id===state.sort).name);};
  chip.addEventListener('click',()=>openSheet('sort',state,chip));state.on(upd);upd();
 };
})();
