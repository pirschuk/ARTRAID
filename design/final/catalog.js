/* Catalog_Component: лента каталога (Cards). Порядок: N карточек · Call_Block · N карточек · «Показать ещё».
   N = 4 в один столбец и 8 в два. «Показать ещё» добавляет ещё N карточек (без блока звонка), пока не кончатся.
   Блок звонка и кнопка занимают всю ширину контейнера, и в два столбца тоже. Карточки не пересоздаются: их состояние (избранное, корзина) сохраняется. */
window.PHONE_TEXT='8 800 333-16-60';window.PHONE_TEL='tel:88003331660';
window.callBlockHTML=()=>`<section class="call-block" data-c="Call_Block_Component" aria-labelledby="cbT">
 <h2 class="cbl-title" id="cbT">Расскажите, что беспокоит, — подберём изделие и размер</h2>
 <div class="cbl-tags"><span class="tag tag-soft"><i data-icon="clock" data-size="20"></i>Ежедневно 8:00–21:00</span><span class="tag tag-soft"><i data-icon="phone-call" data-size="20"></i>Звонок бесплатный</span></div>
 <div class="cbl-btns"><button class="btn-l btn-main" type="button" data-callback>Заказать звонок</button><a class="btn-l btn-soft" href="${PHONE_TEL}"><i data-icon="phone"></i>Позвонить</a></div></section>`;
window.initCatalog=(root,list)=>{
 const holder=document.createElement('div');holder.innerHTML=list.map(productCardHTML).join('');
 const cards=[...holder.children];
 holder.innerHTML=callBlockHTML()+'<button class="more-btn" type="button">Показать ещё<i data-icon="chevron-down"></i></button>';
 const call=holder.children[0],more=holder.children[1];
 hydrateIcons(holder);cards.forEach(c=>hydrateIcons(c));
 let cols=1,extra=0;const batch=()=>cols===2?8:4;
 const layout=()=>{
  const n=batch(),shown=Math.min(cards.length,2*n+extra),frag=document.createDocumentFragment();
  cards.forEach((c,i)=>{c.classList.toggle('m',cols===2);});
  cards.slice(0,Math.min(n,shown)).forEach(c=>frag.append(c));
  frag.append(call);
  cards.slice(n,shown).forEach(c=>frag.append(c));
  if(shown<cards.length)frag.append(more);
  root.replaceChildren(frag);root.dataset.cols=cols;
 };
 more.addEventListener('click',()=>{const was=root.querySelectorAll('.pcard').length;extra+=batch();layout();const f=root.querySelectorAll('.pcard')[was];if(f)f.querySelector('.pc-buy,.pc-step button,.pc-name')?.focus({preventScroll:false});});
 initProductCards(root);layout();
 return {setCols:n=>{cols=n;layout();}};
};
