/* Quick_Filters_Component: кнопка всех фильтров (всегда первая, не двигается) + быстрые фильтры (Chip_Component с шевроном).
   Выбранный чип: синяя обводка, красный бейдж, крестик вместо шеврона. Выбранные чипы встают влево сразу за кнопкой фильтров
   в порядке выбора (новый — после уже выбранных), остальные в исходном порядке; снятый возвращается на место.
   «Часть тела» связана с карточками частей тела (общее состояние, filters-state.js). Бейдж на кнопке фильтров = сумма выбранного.
   Клик по чипу или по кнопке фильтров открывает шторку (sheet.js), клик по крестику сбрасывает фильтр. */
window.QUICK_FILTERS=FILTER_KEYS.map(k=>[k,FILTER_GROUPS[k].title]);
window.initQuickFilters=(root,state)=>{
 state=state||createFiltersState();
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 root.innerHTML='<button class="filter-btn" type="button" aria-label="Все фильтры"><i data-icon="filters"></i></button>'+
  QUICK_FILTERS.map(([k,t])=>`<button class="chip" type="button" data-k="${k}" aria-pressed="false"><span>${t}</span><i data-icon="chevron-down"></i></button>`).join('');
 hydrateIcons(root);
 const btn=root.querySelector('.filter-btn'),chip=k=>root.querySelector(`[data-k="${k}"]`),keys=QUICK_FILTERS.map(q=>q[0]);
 const render=()=>{
  const chips=[...root.querySelectorAll('.chip[data-k]')],first=new Map(chips.map(c=>[c,c.getBoundingClientRect().left])),before=chips.map(c=>c.dataset.k).join();
  chips.forEach(c=>{const k=c.dataset.k,n=state.count(k),on=n>0;
   c.setAttribute('aria-pressed',on);
   let b=c.querySelector('.badge');
   if(on){if(!b){b=document.createElement('span');b.className='badge red';c.insertBefore(b,c.lastElementChild);}b.textContent=n;}else if(b)b.remove();
   const ic=c.lastElementChild,want=on?'close':'chevron-down';
   if(ic.dataset.icon!==want){ic.dataset.icon=want;hydrateIcons(c);}});
  if(!window.FILTERS_FIXED) /* FILTERS_FIXED: порядок не меняется */
  [...state.chipOrder.filter(k=>keys.includes(k)),...keys.filter(k=>!state.chipOrder.includes(k))].forEach(k=>root.appendChild(chip(k)));
  const t=state.total(),bd=btn.querySelector('.badge');
  if(t){if(bd)bd.textContent=t;else btn.insertAdjacentHTML('beforeend',`<span class="badge red">${t}</span>`);}else if(bd)bd.remove();
  btn.setAttribute('aria-label','Все фильтры'+(t?': выбрано '+t:''));
  if([...root.querySelectorAll('.chip[data-k]')].map(c=>c.dataset.k).join()===before)return;
  if(!still.matches)chips.forEach(c=>{const d=first.get(c)-c.getBoundingClientRect().left;if(d)c.animate([{transform:`translateX(${d}px)`},{transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'})});
  root.scrollTo({left:0,behavior:still.matches?'auto':'smooth'});
 };
 root.addEventListener('click',e=>{
  const c=e.target.closest('.chip[data-k]');if(!c)return;const k=c.dataset.k;
  if(state.count(k)&&e.target.closest('.ico:last-child'))state.clear(k);else openSheet(k,state,c);
 });
 btn.addEventListener('click',()=>openSheet('all',state,btn));
 state.on(render);render();
 return state;
};
