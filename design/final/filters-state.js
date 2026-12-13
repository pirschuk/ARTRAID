/* Общее состояние фильтров. Карточки частей тела (Filter_Cards_Component) и быстрый фильтр «Часть тела» (Quick_Filters_Component)
   — одно и то же: выбор в одном сразу виден в другом. parts — выбранные части тела в порядке выбора;
   chipOrder — выбранные быстрые фильтры в порядке выбора (у «Часть тела» ключ zone); other — число выбранных вариантов в остальных чипах. */
window.createFiltersState=()=>{
 const s={parts:[],other:{},chipOrder:[],subs:[],ALL:(window.FILTER_CARDS||[]).map(c=>c[0])};
 s.count=k=>k==='zone'?s.parts.length:(s.other[k]||0);
 s.total=()=>s.parts.length+Object.values(s.other).reduce((a,b)=>a+b,0);
 s.on=f=>s.subs.push(f);
 const emit=()=>s.subs.forEach(f=>f(s));
 const mark=(k,on)=>{const i=s.chipOrder.indexOf(k);if(on&&i<0)s.chipOrder.push(k);if(!on&&i>=0)s.chipOrder.splice(i,1);};
 s.togglePart=id=>{const i=s.parts.indexOf(id);i<0?s.parts.push(id):s.parts.splice(i,1);mark('zone',s.parts.length>0);emit();};
 s.clear=k=>{if(k==='zone')s.parts.length=0;else delete s.other[k];mark(k,false);emit();};
 /* демо вместо шторки с вариантами: нажатие на чип добавляет следующий вариант */
 s.bump=(k,max=9)=>{if(k==='zone'){const n=s.ALL.find(i=>!s.parts.includes(i));if(n)s.togglePart(n);return;}
  s.other[k]=Math.min((s.other[k]||0)+1,max);mark(k,true);emit();};
 return s;
};
