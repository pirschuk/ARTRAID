/* Общее состояние фильтров и данные для них.
   Карточки частей тела (Filter_Cards_Component) и быстрый фильтр «Часть тела» — один и тот же выбор (sel.zone): что выбрано в одном, видно в другом.
   Остальные фильтры выбираются в шторках. Внутри группы «или», между группами «и». */
window.FILTER_CARDS=[['head','Голова'],['body','Тело'],['arms','Руки'],['legs','Ноги'],['sleep','Сон']];
window.FILTER_KEYS=['zone','purpose','type','price'];
window.FILTER_GROUPS={
 zone:{title:'Часть тела',opts:window.FILTER_CARDS},
 purpose:{title:'Назначение',opts:[['joints','Тепло для суставов'],['veins','Лёгкость в ногах'],['sleep','Крепкий сон'],['warm','Тепло каждый день'],['care','Уход за лежачими']]},
 type:{title:'Тип изделия',opts:[['pillow','Подушки'],['wear','Повязки и пояса'],['shoes','Обувь и стельки'],['sleep','Для сна'],['clothes','Одежда']]},
 price:{title:'Цена',opts:[['p1','До 5 000 ₽'],['p2','5–10 тыс. ₽'],['p3','10–30 тыс. ₽'],['p4','Дороже 30 тыс. ₽']]}};
window.PRICE_TEST={p1:p=>p<5000,p2:p=>p>=5000&&p<=10000,p3:p=>p>10000&&p<=30000,p4:p=>p>30000};
window.SORTS=[
 {id:'pop',name:'Популярные',f:(a,b)=>b.r-a.r},
 {id:'rate',name:'По рейтингу',f:(a,b)=>b.rate-a.rate||b.r-a.r},
 {id:'cheap',name:'Сначала дешевле',f:(a,b)=>a.price-b.price},
 {id:'exp',name:'Сначала дороже',f:(a,b)=>b.price-a.price}];
window.matchProduct=(p,s)=>(!s.zone.length||s.zone.some(z=>p.z.includes(z)))&&(!s.purpose.length||s.purpose.some(t=>p.t.includes(t)))
 &&(!s.type.length||s.type.includes(p.g))&&(!s.price.length||s.price.some(id=>PRICE_TEST[id](p.price)));
window.createFiltersState=items=>{
 const s={sel:{zone:[],purpose:[],type:[],price:[]},sort:'pop',chipOrder:[],subs:[],items:items||[],ALL:FILTER_CARDS.map(c=>c[0])};
 s.parts=()=>s.sel.zone;
 s.count=k=>s.sel[k].length;
 s.total=()=>FILTER_KEYS.reduce((a,k)=>a+s.sel[k].length,0);
 s.matching=sel=>s.items.filter(p=>matchProduct(p,sel||s.sel)).length;
 s.on=f=>s.subs.push(f);
 const emit=()=>s.subs.forEach(f=>f(s));
 const sync=()=>FILTER_KEYS.forEach(k=>{const i=s.chipOrder.indexOf(k),on=s.sel[k].length>0;if(on&&i<0)s.chipOrder.push(k);if(!on&&i>=0)s.chipOrder.splice(i,1);});
 s.togglePart=id=>{const a=s.sel.zone,i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);sync();emit();};
 s.clear=k=>{s.sel[k]=[];sync();emit();};
 s.apply=sel=>{FILTER_KEYS.forEach(k=>{s.sel[k]=sel[k].slice();});sync();emit();};
 s.setSort=id=>{s.sort=id;emit();};
 return s;
};
