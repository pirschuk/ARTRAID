/* Catalog_Component: лента каталога (Cards). Порядок: N карточек · Call_Block · N карточек · «Показать ещё».
   N = 4 в один столбец и 8 в два. «Показать ещё» добавляет ещё N карточек (без блока звонка), пока не кончатся.
   Десктоп (setCols(n,true), design/desktop/catalog): 4 ряда карточек, «Показать ещё» добавляет ещё 4; размер L; блок звонка — полосой после 2-го ряда, при малом числе товаров занимает остаток последнего ряда (--rest).
   Блок звонка и кнопка занимают всю ширину контейнера, и в два столбца тоже. Карточки не пересоздаются: их состояние (избранное, корзина) сохраняется. */
window.PHONE_TEXT='8 800 333-16-60';window.PHONE_TEL='tel:88003331660';
window.callBlockHTML=(soft)=>`<section class="call-block" data-c="Call_Block_Component" aria-labelledby="cbT">
 <h2 class="cbl-title" id="cbT">Поможем выбрать изделие</h2>
 <div class="cbl-tags"><span class="tag${soft?' tag-soft':''}"><i data-icon="clock" data-size="20"></i>Ежедневно 8:00–21:00</span><span class="tag${soft?' tag-soft':''}"><i data-icon="phone-call" data-size="20"></i>Звонок бесплатный</span></div>
 <div class="cbl-btns"><button class="btn btn-primary" type="button" data-callback>Заказать звонок</button><a class="btn btn-secondary${soft?'':' white'}" href="${PHONE_TEL}">Позвонить</a></div></section>`;
window.initCatalog=(root,list,state)=>{
 const holder=document.createElement('div');holder.innerHTML=list.map(productCardHTML).join('');
 const cards=[...holder.children];
 holder.innerHTML=callBlockHTML()+'<button class="btn btn-secondary more-btn" type="button">Показать ещё<i data-icon="chevron-down"></i></button><div class="cat-empty" hidden><h2>Ничего не нашлось</h2><p>Попробуйте убрать часть фильтров.</p><button class="btn btn-secondary" type="button">Сбросить фильтры</button></div>';
 const call=holder.children[0],more=holder.children[1],empty=holder.children[2];
 hydrateIcons(holder);cards.forEach(c=>hydrateIcons(c));
 let cols=1,wide=false,extra=0,vis=cards.map((_,i)=>i);const batch=()=>wide?4*cols:cols===2?8:4;
 const layout=()=>{
  const n=batch(),shown=Math.min(vis.length,(wide?n:2*n)+extra),frag=document.createDocumentFragment(),show=vis.slice(0,shown).map(i=>cards[i]);
  cards.forEach(c=>c.classList.toggle('m',cols===2&&!wide));
  if(!vis.length){frag.append(empty);empty.hidden=false;}
  else if(wide){/* блок звонка — внутри каталога: полосой после 2-го ряда; товаров не больше двух рядов — в свободных ячейках последнего ряда */
   const L=shown,band=L>2*cols||L%cols===0,at=L>2*cols?2*cols:band&&L>cols?cols:L;
   show.forEach((c,k)=>{if(k===at)frag.append(call);frag.append(c);});if(at===L)frag.append(call);if(shown<vis.length)frag.append(more);
   root.style.setProperty('--rest',band?cols:cols-L%cols);}
  else{show.slice(0,n).forEach(c=>frag.append(c));frag.append(call);show.slice(n).forEach(c=>frag.append(c));if(shown<vis.length)frag.append(more);}
  root.replaceChildren(frag);root.dataset.cols=cols;
 };
 const refresh=()=>{
  const sort=SORTS.find(s=>s.id===state.sort);
  vis=list.map((p,i)=>i).filter(i=>matchProduct(list[i],state.sel)).sort((a,b)=>sort.f(list[a],list[b]));
  extra=0;layout();
 };
 empty.querySelector('button').addEventListener('click',()=>{state.sel.med=false;[...FILTER_KEYS,'zone'].forEach(k=>state.clear(k));});
 more.addEventListener('click',()=>{const was=root.querySelectorAll('.pcard').length;extra+=batch()*(wide?1:window.MORE_STEP||1);layout();const f=root.querySelectorAll('.pcard')[was];if(f)f.querySelector('[data-buy],.pc-step button,.pc-name')?.focus({preventScroll:false});});
 initProductCards(root);state.on(refresh);refresh();
 return {setCols:(n,w=false)=>{cols=n;wide=w;layout();}};
};
