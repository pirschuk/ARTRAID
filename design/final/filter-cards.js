/* Filter_Cards_Component: лента карточек частей тела. Выбранные идут в начало в порядке выбора: новая выбранная встаёт
   сразу за уже выбранными, а не в самое начало. Остальные — в исходном порядке. Снятая карточка возвращается на своё место.
   Перестановка с анимацией (FLIP). Состояние общее с быстрыми фильтрами (filters-state.js). */
window.FILTER_CARDS=[['head','Голова'],['body','Тело'],['arms','Руки'],['legs','Ноги'],['sleep','Сон']];
window.initFilterCards=(root,state)=>{
 state=state||createFiltersState();
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 root.innerHTML=window.FILTER_CARDS.map(([id,name])=>`<button class="filter-card" type="button" data-id="${id}" aria-pressed="false"><span class="fc-pic"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${window.BODY_ICONS[id]}</svg></span><span class="fc-name">${name}</span></button>`).join('');
 const el=id=>root.querySelector(`[data-id="${id}"]`);
 const render=()=>{
  const cards=[...root.children],first=new Map(cards.map(c=>[c,c.getBoundingClientRect().left])),before=cards.map(c=>c.dataset.id).join();
  cards.forEach(c=>c.setAttribute('aria-pressed',state.parts.includes(c.dataset.id)));
  [...state.parts,...state.ALL.filter(i=>!state.parts.includes(i))].forEach(k=>root.appendChild(el(k)));
  if([...root.children].map(c=>c.dataset.id).join()===before)return;
  if(!still.matches)cards.forEach(c=>{const d=first.get(c)-c.getBoundingClientRect().left;if(d)c.animate([{transform:`translateX(${d}px)`},{transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'})});
  root.scrollTo({left:0,behavior:still.matches?'auto':'smooth'});
 };
 root.addEventListener('click',e=>{const b=e.target.closest('.filter-card');if(b)state.togglePart(b.dataset.id);});
 state.on(render);render();
 return state;
};
