/* Общее состояние фильтров и данные для них.
   Карточки частей тела (Filter_Cards_Component) и быстрый фильтр «Часть тела» — один и тот же выбор (sel.zone): что выбрано в одном, видно в другом.
   Остальные фильтры выбираются в шторках. Внутри группы «или», между группами «и».
   sel.med — тоггл «Только медицинские» (Med_Toggle_Component): отдельное условие «и» ко всем группам. Показывается на страницах с MED_TOGGLE=true. */
window.FILTER_CARDS=[['head','Голова'],['body','Тело'],['arms','Руки'],['legs','Ноги'],['sleep','Сон']];
/* Группы — с npotpz.ru, правки заказчика 26.12: без «Заболеваний» (дублируют «Назначение»), «Категория» перед «Типом изделия», в назначениях без «При». «Сон» — только большой плиткой, в фильтре «Часть тела» его нет. «Часть тела» (zone) — карточки на странице и группа в шторке «Фильтры»; отдельного быстрого фильтра нет.
   ZONE_CATS={плитка:[категории]} (десктоп-каталог, 27.12) — большая плитка выбирает значения фильтра «Категория»: выбор один, отдельного sel.zone нет. Плитка нажата, когда выбраны все её категории
   NO_ZONE=true (десктоп-каталог, 27.12) — фильтра «Часть тела» нет ни в строке, ни в шторке, ни в меню «Каталог»: части тела выбираются только большими плитками */
window.FILTER_KEYS=['purpose','category','type'];
window.FILTER_ALL=['zone',...FILTER_KEYS];
window.FILTER_GROUPS={
 zone:{title:'Часть тела',opts:FILTER_CARDS.filter(c=>c[0]!=='sleep')},
 purpose:{title:'Назначение',opts:[['varicose','Варикоз и отёки ног'],['joints','Боли в суставах'],['spine','Боли в спине и шее'],['stroke','Восстановление после инсульта'],['bedsores','Пролежни и уход за лежачими'],['insomnia','Бессонница и стресс'],['hyper','Гипертония и скачки давления'],['headache','Головная боль и мигрень']]},
 category:{title:'Категория',opts:[['med','Медицинские изделия'],['sleep','Для сна'],['head','Для головы'],['neckback','Для шеи и спины'],['arms','Для рук'],['legs','Для ног'],['pelvis','Для области малого таза'],['lumbar','Для поясницы'],['feet','Для стоп'],['neck','Для шеи']]},
 type:{title:'Тип изделия',opts:[['wrap','Повязки и бандажи'],['pillow','Подушки и валики'],['mattress','Матрасы и одеяла'],['shoes','Обувь и стельки'],['hats','Шапки и маски'],['vests','Жилеты, шорты, накладки'],['capsules','Капсулы-наполнители'],['covers','Чехлы и наволочки'],['pets','Для животных']]}};
window.SORTS=[
 {id:'pop',name:'Популярные',f:(a,b)=>b.r-a.r},
 {id:'rate',name:'По рейтингу',f:(a,b)=>b.rate-a.rate||b.r-a.r},
 {id:'cheap',name:'Сначала дешевле',f:(a,b)=>a.price-b.price},
 {id:'exp',name:'Сначала дороже',f:(a,b)=>b.price-a.price}];
window.matchProduct=(p,s)=>(!s.med||!!p.med)&&(!s.zone.length||s.zone.some(z=>p.z.includes(z)))&&(!s.purpose.length||s.purpose.some(t=>p.t.includes(t)))
 &&(!s.type.length||s.type.includes(p.g))&&(!s.category.length||s.category.some(c=>p.c.includes(c)));
window.medToggleHTML=()=>'<button class="med-tg" type="button" role="switch" aria-checked="false" data-med><i data-icon="shield"></i><span>Только медицинские</span><i class="sw" aria-hidden="true"></i></button>';
window.createFiltersState=items=>{
 const s={sel:{zone:[],purpose:[],type:[],category:[],med:false},sort:'pop',chipOrder:[],subs:[],items:items||[],ALL:FILTER_CARDS.map(c=>c[0])};
 s.parts=()=>{const m=window.ZONE_CATS,c=s.sel.category;return m?s.ALL.filter(z=>m[z].every(x=>c.includes(x))).sort((a,b)=>c.indexOf(m[a][0])-c.indexOf(m[b][0])):s.sel.zone;};
 s.count=k=>s.sel[k].length;
 s.total=()=>(window.NO_ZONE?FILTER_KEYS:FILTER_ALL).reduce((a,k)=>a+s.sel[k].length,0)+(s.sel.med?1:0);
 s.matching=sel=>s.items.filter(p=>matchProduct(p,sel||s.sel)).length;
 s.on=f=>s.subs.push(f);
 const emit=()=>s.subs.forEach(f=>f(s));
 const sync=()=>FILTER_KEYS.forEach(k=>{const i=s.chipOrder.indexOf(k),on=s.sel[k].length>0;if(on&&i<0)s.chipOrder.push(k);if(!on&&i>=0)s.chipOrder.splice(i,1);});
 s.togglePart=id=>{const m=window.ZONE_CATS;if(m){const on=s.parts().includes(id);s.sel.category=on?s.sel.category.filter(c=>!m[id].includes(c)):[...new Set([...s.sel.category,...m[id]])];sync();emit();return;}
  const a=s.sel.zone,i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);sync();emit();};
 s.clear=k=>{s.sel[k]=[];sync();emit();};
 s.setMed=v=>{s.sel.med=!!v;emit();};
 s.apply=sel=>{FILTER_ALL.forEach(k=>{s.sel[k]=sel[k].slice();});if('med' in sel)s.sel.med=!!sel.med;sync();emit();};
 s.setSort=id=>{s.sort=id;emit();};
 return s;
};
