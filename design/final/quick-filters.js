/* Quick_Filters_Component: Filter_Button_Component + быстрые фильтры (Chip_Component с шевроном).
   initQuickFilters(root, onChange): демо-логика. Клик по крестику — сбросить, клик по чипу — «выбрать ещё один вариант» (в боевой версии тут шторка).
   Бейдж на кнопке всех фильтров = сумма выбранных. */
window.QUICK_FILTERS=['Часть тела','Назначение','Тип изделия','Цена'];
window.initQuickFilters=(root,onChange)=>{
 const st=QUICK_FILTERS.map(()=>0);
 const render=()=>{
  const total=st.reduce((a,b)=>a+b,0);
  root.innerHTML=`<button class="filter-btn" type="button" aria-label="Все фильтры${total?': выбрано '+total:''}"><i data-icon="filters"></i>${total?'<span class="badge red">'+total+'</span>':''}</button>`+
  QUICK_FILTERS.map((t,k)=>{const n=st[k];return `<button class="chip" type="button" data-k="${k}" aria-pressed="${!!n}"><span>${t}</span>${n?'<span class="badge red">'+n+'</span>':''}<i data-icon="${n?'close':'chevron-down'}"></i></button>`}).join('');
  hydrateIcons(root);onChange&&onChange(total);
 };
 root.addEventListener('click',e=>{
  const c=e.target.closest('.chip');if(!c)return;const k=+c.dataset.k;
  if(st[k]&&e.target.closest('.ico:last-child'))st[k]=0;else st[k]=Math.min(st[k]+1,9);
  render();
 });
 render();
};
