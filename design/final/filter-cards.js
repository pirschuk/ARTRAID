/* Filter_Cards_Component: лента карточек фильтра. Выбранные идут в начало (последняя выбранная — первой), остальные в исходном порядке.
   Перестановка с анимацией (FLIP), лента прокручивается к началу. */
window.FILTER_CARDS=[['head','Голова'],['body','Тело'],['arms','Руки'],['legs','Ноги'],['sleep','Сон']];
window.initFilterCards=(root,onChange)=>{
 const order=window.FILTER_CARDS.map(([id])=>id),label=Object.fromEntries(window.FILTER_CARDS),picked=[];
 const still=matchMedia('(prefers-reduced-motion: reduce)');
 root.innerHTML=window.FILTER_CARDS.map(([id,name])=>`<button class="filter-card" type="button" data-id="${id}" aria-pressed="false"><span class="fc-pic"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${window.BODY_ICONS[id]}</svg></span><span class="fc-name">${name}</span></button>`).join('');
 const sequence=()=>[...picked.slice().reverse(),...order.filter(i=>!picked.includes(i))];
 root.addEventListener('click',e=>{
  const b=e.target.closest('.filter-card');if(!b)return;const id=b.dataset.id,i=picked.indexOf(id);
  i<0?picked.push(id):picked.splice(i,1);b.setAttribute('aria-pressed',i<0);
  const cards=[...root.children],first=new Map(cards.map(c=>[c,c.getBoundingClientRect().left]));
  sequence().forEach(k=>root.appendChild(root.querySelector(`[data-id="${k}"]`)));
  if(!still.matches)cards.forEach(c=>{const d=first.get(c)-c.getBoundingClientRect().left;if(d)c.animate([{transform:`translateX(${d}px)`},{transform:'none'}],{duration:280,easing:'cubic-bezier(.2,.8,.2,1)'})});
  root.scrollTo({left:0,behavior:still.matches?'auto':'smooth'});
  onChange&&onChange(picked.slice());
 });
};
