/* Шесть вариантов каталога на общей механике. Вариант задаёт <body class="vN">.
   Данные и правила фильтра — ../../final/product-card.js и filters-state.js («или» внутри группы, «и» между группами). */
{
const V=+document.body.className.match(/v(\d)/)[1],$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mob=matchMedia('(max-width:900px)'),G=FILTER_GROUPS,KEYS=FILTER_ALL;
const empty=()=>Object.fromEntries(KEYS.map(k=>[k,[]])),copy=s=>Object.fromEntries(KEYS.map(k=>[k,[...s[k]]]));
let sel=empty(),draft=empty(),sort='pop',cart=0;
const added=new Set,liked=new Set;
const ic=(n,s=24,c='')=>`<i data-icon="${n}" data-size="${s}"${c?` class="${c}"`:''}></i>`;
const nameOf=(k,id)=>G[k].opts.find(o=>o[0]===id)[1];
const total=s=>KEYS.reduce((n,k)=>n+s[k].length,0);
const list=s=>PRODUCTS.filter(p=>matchProduct(p,s)).sort(SORTS.find(x=>x.id===sort).f);
/* есть ли товары, если добавить этот вариант к остальным группам */
const avail=(s,k,id)=>PRODUCTS.some(p=>matchProduct(p,{...s,[k]:[id]}));
const TEL='<a class="tel" href="tel:88003331660">8 800 333 16 60</a>';

/* --- части --- */
const opts=k=>`<ul>${G[k].opts.map(([id,n])=>`<li><label class="opt"><input type="checkbox" data-k="${k}" value="${id}"><span>${n}</span></label></li>`).join('')}</ul>`;
const acc=(k,open)=>`<details${open?' open':''}><summary>${G[k].title}<span class="cnt" data-cnt="${k}" hidden></span>${ic('chevron-down',24,'chev')}</summary>${opts(k)}</details>`;
const drop=(k)=>`<div class="dd"><button class="pill" type="button" aria-expanded="false" data-dd data-pill="${k}">${G[k].title}<span class="cnt" data-cnt="${k}" hidden></span>${ic('chevron-down',20,'chev')}</button><div class="pop" hidden>${opts(k)}</div></div>`;
const sortDd=(cls='plain',r=1)=>`<div class="dd"><button class="${cls}" type="button" aria-expanded="false" data-dd aria-label="Сортировка">${ic('sort')}<span data-sortname></span></button><div class="pop${r?' r':''}" hidden><ul>${SORTS.map(s=>`<li><label class="opt"><input type="radio" name="sort" value="${s.id}"${s.id===sort?' checked':''}><span>${s.name}</span></label></li>`).join('')}</ul></div></div>`;
const allBtn=(cls='pill',t='Фильтры')=>`<button class="${cls}" type="button" data-open data-pill="*">${ic('filters')}${t}<span class="cnt" data-cnt="*" hidden></span></button>`;
const mobBar=`<div class="bar m-only" style="width:100%"><div class="row" style="width:100%">${allBtn()}<div class="end">${sortDd()}</div></div></div>`;
const LEAD='Изделия с полыми стеклянными микросферами. Нашими изделиями пользуются с 2013 года. Гарантия 1 год.';
const head=(t='Каталог изделий')=>`<div class="w head"><h1>${t}</h1><p class="lead">${LEAD}</p></div>`;
const picked='<div class="picked" aria-live="polite"></div>';
const typeName=p=>G.type.opts.find(o=>o[0]===p.g)[1];
const card=(p,c='')=>`<article class="card ${c}"><div class="ph"><button class="fav" type="button" data-fav="${p.id}" aria-pressed="${liked.has(p.id)}" aria-label="В избранное: ${p.name}">${ic('heart')}</button></div>
 <div class="inf"><h3><a class="nm" href="#" data-no>${p.name}</a></h3><div class="meta">${ic('star',20)}<span>${p.rating}</span><span class="ty">· ${typeName(p)}</span></div>
 <div class="buy"><div class="pr">${p.old?`<s><span class="sr">Старая цена </span>${fmtPrice(p.old)}</s>`:''}${fmtPrice(p.price)}</div><button class="add" type="button" data-add="${p.id}" aria-pressed="${added.has(p.id)}">${added.has(p.id)?'В корзине':'В корзину'}</button></div></div></article>`;
const help=`<section class="help"><div><h2>Поможем выбрать изделие</h2><p>Расскажем, чем отличаются размеры и формы. Ежедневно 8:00–21:00, звонок бесплатный.</p></div>${TEL}</section>`;
const none='<div class="none"><h2>Таких изделий нет</h2><p>Уберите часть фильтров или позвоните, подскажем замену.</p><button class="pill on" type="button" data-reset>Сбросить фильтры</button></div>';
const facts=`<div class="facts">${[['Гарантия 1 год','Заменим, если повредится. Вернём деньги в течение года'],['Служит 5 лет','Нашими изделиями пользуются с 2013 года'],['Оплата при получении','После того как вы проверите посылку'],['Доставка 1–7 дней','По всей России: СДЭК или Почтой России']].map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
const grid='<div class="grid" id="grid"></div>';

/* --- раскладки --- */
/* короткие названия вкладок: только типы, где есть товары */
const TABS=[['','Все'],['pillow','Подушки'],['wrap','Повязки'],['shoes','Обувь'],['hats','Шапки и маски'],['mattress','Матрасы'],['vests','Жилеты']];
const SECS=[['pillow','Подушки','Для сна, кресла и поездок',['pillow']],['wrap','Повязки и пояса','Для спины, шеи, рук и ног',['wrap']],['shoes','Обувь и стельки','Для дома и на каждый день',['shoes']],['hats','Шапки и маски','Для отдыха и сна',['hats']],['big','Матрасы и жилеты','Для всего тела',['mattress','vests']]];
const zoneBtns=c=>FILTER_CARDS.map(([id,n])=>`<button type="button" class="${c}" data-tog="zone:${id}">${c==='tile'?`<svg viewBox="0 0 32 32" aria-hidden="true">${BODY_ICONS[id]}</svg>`:''}<span>${n}</span></button>`).join('');
const PAGE={
1:()=>`${head()}<div class="w">${mobBar}<div class="lay"><aside aria-label="Фильтры">${KEYS.map((k,i)=>acc(k,i<2)).join('')}</aside><div><div class="tools">${picked}${sortDd()}</div>${grid}</div></div>${facts}</div>`,
2:()=>`${head()}<div class="bar"><div class="w"><div class="row">${allBtn('pill m-only')}${KEYS.map(k=>drop(k).replace('"dd"','"dd d-only"')).join('')}<div class="end d-only">${sortDd()}</div>${['zone','purpose','type'].map(k=>`<button class="pill m-only" type="button" data-open="${k}" data-pill="${k}">${G[k].title}<span class="cnt" data-cnt="${k}" hidden></span>${ic('chevron-down',20,'chev')}</button>`).join('')}</div></div></div><div class="w">${picked}${grid}${facts}</div>`,
3:()=>`${head()}<div class="bar"><div class="w"><div class="row"><button class="pill d-only" type="button" aria-expanded="false" data-panel data-pill="*">${ic('filters')}Фильтры<span class="cnt" data-cnt="*" hidden></span>${ic('chevron-down',20,'chev')}</button>${allBtn('pill m-only')}<div class="end">${sortDd()}</div></div></div><div class="panel" hidden><div class="w"><div class="cols">${KEYS.map(k=>`<div><h3>${G[k].title}</h3>${opts(k)}</div>`).join('')}</div></div></div></div><div class="w">${picked}${grid}${facts}</div>`,
4:()=>`${head('Каталог')}<div class="bar"><div class="w"><div class="row"><div class="tabs">${TABS.map(([id,n])=>`<button type="button" data-tab="${id}">${n}</button>`).join('')}</div><div class="end d-only">${sortDd()}</div>${allBtn('plain')}<div class="end m-only">${sortDd()}</div></div></div></div><div class="w">${picked}</div>${grid}<div class="w">${facts}</div>`,
5:()=>`${head()}<div class="w"><div class="lay"><nav class="nav" aria-label="Разделы">${SECS.map(([id,n])=>`<a href="#s-${id}" data-sec="${id}">${n}</a>`).join('')}<div class="ctl">${allBtn('pill')}${sortDd('plain',0)}</div></nav><div>${picked}<div id="grid"></div></div></div>${facts}</div>`,
6:()=>`${head('Где нужна поддержка?')}<div class="w"><div class="tiles">${zoneBtns('tile')}</div></div><div class="bar" id="sbar"><div class="w"><div class="row"><div class="seg">${zoneBtns('')}</div>${allBtn('pill m-only')}${['purpose','category','type'].map(k=>drop(k).replace('"dd"','"dd d-only"')).join('')}<div class="end">${sortDd()}</div></div></div></div><div class="w">${picked}${grid}${facts}</div>`};

document.body.insertAdjacentHTML('afterbegin',`<header class="hdr"><div class="w"><a href="#" data-no aria-label="ARTRAID"><img src="${window.SITE_BASE||'../../catalog/site/'}logo-artraid-full.svg" alt="ARTRAID" width="168" height="40"></a><nav aria-label="Меню"><a href="#" data-no aria-current="page">Каталог</a><a href="#" data-no>Технология</a><a href="#" data-no>Доставка</a><a href="#" data-no>Отзывы</a><a href="#" data-no>Контакты</a></nav>${TEL}<a class="sq mob" href="tel:88003331660" aria-label="Позвонить">${ic('phone')}</a><button class="sq fv" type="button" aria-label="Избранное">${ic('heart')}</button><button class="sq" type="button" aria-label="Корзина">${ic('cart')}<span class="n" id="cn" hidden></span></button></div></header>
<main>${PAGE[V]()}</main>
<footer class="ftr"><div class="w"><span>ООО НПО «Технологии и продукты здоровья»</span><a href="mailto:artraid@npotpz.ru">artraid@npotpz.ru</a><a href="#" data-no>Политика конфиденциальности</a></div></footer>
<dialog id="dlg" aria-labelledby="dt"><div class="d-h"><h2 id="dt">Фильтры</h2><button type="button" data-close aria-label="Закрыть">${ic('close')}</button></div><div class="d-b">${V===2||V===5?`<details class="d-sort"><summary>Сортировка${ic('chevron-down',24,'chev')}</summary><ul>${SORTS.map(s=>`<li><label class="opt"><input type="radio" name="dsort" value="${s.id}"><span>${s.name}</span></label></li>`).join('')}</ul></details>`:''}${KEYS.map((k,i)=>acc(k,i<1).replace('<details','<details data-g="'+k+'"')).join('')}</div><div class="d-f"><button type="button" data-dreset>Сбросить</button><button type="button" class="go" data-apply>Применить</button></div></dialog>`);
hydrateIcons();
const dlg=$('#dlg'),box=$('#grid');

/* --- отрисовка --- */
const cols=()=>mob.matches?({2:1,6:1}[V]||2):V===6?2:V===3?(innerWidth<1240?3:4):V===1&&innerWidth<1240?2:3;
function drawGrid(){
 const L=list(sel);
 if(V===5){
  box.innerHTML=L.length?SECS.map(([id,n,d,t])=>{const x=L.filter(p=>t.includes(p.g));return x.length?`<section class="sec" id="s-${id}"><h2>${n}</h2><p>${d}</p><div class="grid shelf">${x.map((p,i)=>card(p,x.length%2&&i===0?'solo':'')).join('')}</div></section>`:''}).join('')+help:none;
  $$('.nav a').forEach(a=>a.hidden=!$('#s-'+a.dataset.sec));spy();
 }else{
  const c=cols(),hero=V===3&&!total(sel)&&sort==='pop'&&!mob.matches;
  const cells=L.length+(hero?3:0),r=cells%c;
  box.style.setProperty('--cols',c);box.style.setProperty('--rest',r?c-r:c);
  box.innerHTML=L.length?L.map((p,i)=>card(p,V===3&&i===0&&!total(sel)&&sort==='pop'?'hero':'')).join('')+help:none;
 }
 hydrateIcons(box);
}
function sync(){
 $$('input[data-k]').forEach(i=>{const s=i.closest('dialog')?draft:sel,{k}=i.dataset;i.checked=s[k].includes(i.value);i.closest('.opt').classList.toggle('off',!i.checked&&!avail(s,k,i.value));});
 $$('[data-cnt]').forEach(b=>{const s=b.closest('dialog')?draft:sel,k=b.dataset.cnt,n=k==='*'?total(sel):s[k].length;b.textContent=n;b.hidden=!n;});
 $$('[data-pill]').forEach(b=>{const k=b.dataset.pill;if(b.classList.contains('pill'))b.classList.toggle('on',(k==='*'?total(sel):sel[k].length)>0);});
 $$('[data-tog]').forEach(b=>{const[k,id]=b.dataset.tog.split(':');b.setAttribute('aria-pressed',sel[k].includes(id));});
 $$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab?sel.type.length===1&&sel.type[0]===b.dataset.tab:!sel.type.length));
 $$('[data-sortname]').forEach(b=>b.textContent=SORTS.find(s=>s.id===sort).name);
 $$('input[name=sort]').forEach(i=>i.checked=i.value===sort);
 $('[data-dreset]').disabled=!total(draft);
 const h=KEYS.flatMap(k=>V===4&&k==='type'&&sel.type.length===1?[]:sel[k].map(id=>`<button class="p" type="button" data-un="${k}:${id}" aria-label="Убрать фильтр ${nameOf(k,id)}">${nameOf(k,id)}${ic('close',20)}</button>`));
 const pk=$('.picked');pk.innerHTML=h.length?h.join('')+'<button class="link" type="button" data-reset>Сбросить всё</button>':'';hydrateIcons(pk);
}
/* после смены фильтра возвращаем к началу списка, если он ушёл вверх */
function toTop(){const st=V===5?(mob.matches?$('.nav'):null):$('.bar'),h=$('.hdr').offsetHeight+(st?st.offsetHeight:0)+(V===4||st&&V!==5?0:16);
 const y=$('.picked').getBoundingClientRect().top+scrollY-h;if(scrollY>y)scrollTo({top:Math.max(0,y),behavior:'instant'});}
const change=()=>{draft=copy(sel);sync();drawGrid();toTop();};
const flip=(s,k,id)=>{const i=s[k].indexOf(id);i<0?s[k].push(id):s[k].splice(i,1);};

/* --- события --- */
const shut=x=>$$('[aria-expanded=true]').forEach(b=>{if(b===x)return;b.setAttribute('aria-expanded',false);(b.matches('[data-panel]')?$('.panel'):b.nextElementSibling).hidden=true;});
document.addEventListener('click',e=>{
 const q=s=>e.target.closest(s);let b;
 if(q('[data-no]'))e.preventDefault();
 if(b=q('[data-dd],[data-panel]')){const o=b.getAttribute('aria-expanded')==='true';shut(b);b.setAttribute('aria-expanded',!o);const t=b.matches('[data-panel]')?$('.panel'):b.nextElementSibling;t.hidden=o;
  if(!o&&t.matches('.pop')){t.classList.remove('r');if(t.getBoundingClientRect().right>document.documentElement.clientWidth-8)t.classList.add('r');}return;}
 if(!q('.pop,.panel'))shut();
 if(b=q('[data-open]')){draft=copy(sel);sync();const ds=$(`input[name=dsort][value=${sort}]`);if(ds)ds.checked=true;const g=b.dataset.open;if(g)$$('details',dlg).forEach(d=>d.open=d.dataset.g===g);dlg.showModal();return;}
 if(q('[data-close]')||e.target===dlg)return dlg.close();
 if(q('[data-apply]')){sort=$('input[name=dsort]:checked')?.value||sort;sel=copy(draft);dlg.close();return change();}
 if(q('[data-dreset]')){draft=empty();return sync();}
 if(q('[data-reset]')){sel=empty();return change();}
 if(b=q('[data-un]')){flip(sel,...b.dataset.un.split(':'));return change();}
 if(b=q('[data-tog]')){flip(sel,...b.dataset.tog.split(':'));return change();}
 if(b=q('[data-tab]')){sel.type=b.dataset.tab?[b.dataset.tab]:[];b.scrollIntoView({inline:'center',block:'nearest'});return change();}
 if(b=q('[data-add]')){const id=b.dataset.add,on=!added.has(id);on?added.add(id):added.delete(id);b.setAttribute('aria-pressed',on);b.textContent=on?'В корзине':'В корзину';const n=$('#cn');n.textContent=added.size;n.hidden=!added.size;return;}
 if(b=q('[data-fav]')){const id=b.dataset.fav,on=!liked.has(id);on?liked.add(id):liked.delete(id);b.setAttribute('aria-pressed',on);}
});
document.addEventListener('change',e=>{const i=e.target;
 if(i.name==='sort'){sort=i.value;shut();return change();}
 if(!i.dataset.k)return;
 if(i.closest('dialog')){flip(draft,i.dataset.k,i.value);return sync();}
 flip(sel,i.dataset.k,i.value);change();});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||dlg.open)return;const b=$('[aria-expanded=true]');if(b){shut();b.focus();}});

/* --- прокрутка: шапка уходит вниз и возвращается вверх, липкие части едут следом --- */
let last=scrollY;
function spy(){if(V!==5)return;let cur;const line=innerHeight*.35;$$('.sec').forEach(s=>{if(!cur||s.getBoundingClientRect().top<line)cur=s.id.slice(2);});
 $$('.nav a').forEach(a=>{const on=a.dataset.sec===cur,was=a.classList.contains('cur');a.classList.toggle('cur',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');
  if(on&&!was&&mob.matches){const n=$('.nav'),c=$('.ctl');n.scrollTo({left:a.offsetLeft-c.offsetWidth-16,behavior:'smooth'});}});}
function onScroll(){
 const y=Math.max(0,scrollY),root=document.documentElement;
 if(Math.abs(y-last)>6||y<8){const hide=y>last&&y>160;root.classList.toggle('hide-h',hide);root.style.setProperty('--top',hide?'0px':getComputedStyle(root).getPropertyValue('--hdr'));last=y;}
 const b=$('#sbar');if(b)b.classList.toggle('stuck',$('.tiles').getBoundingClientRect().bottom<60);
 spy();
}
addEventListener('scroll',onScroll,{passive:true});
let c0=cols();addEventListener('resize',()=>{const c=cols();if(c!==c0){c0=c;drawGrid();}onScroll();});
mob.addEventListener('change',()=>{shut();if(dlg.open)dlg.close();drawGrid();document.documentElement.style.setProperty('--top',mob.matches?'64px':'88px');});
document.documentElement.style.setProperty('--top',mob.matches?'64px':'88px');
sync();drawGrid();onScroll();
}
