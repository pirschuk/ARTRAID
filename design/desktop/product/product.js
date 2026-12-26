/* Страница товара «Подушка из микросфер»: один товар, внутри размер и наполнение (решение встречи 16.12).
   Цены и размеры — npotpz.ru, 25.12. Размер в блоке покупки меняет цену, фото, применение и характеристики. Выбор во вкладке «Размеры» — только для сравнения, товар не меняет. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* иконки Lucide 0.468.0 */
Object.assign(ICONS,{play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
 wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
 truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
 undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'});
const NECK=['head','Под шею','Или под голову, чтобы расслабиться перед сном'],LEGS=['legs','Под ноги','Под голени или между коленями на отдыхе'],BACK=['body','Под поясницу','За столом или в кресле, для опоры'],SLEEP=['sleep','Для сна','Принимает форму головы и шеи'];
const SIZES=[
 {k:'32',n:'32×32',w:32,h:32,price:10590,med:976,text:'Самая компактная. Одна на всё: под шею, поясницу и ноги.',use:[NECK,BACK,LEGS],
  fills:[{k:'',n:'Плотнее и выше',d:'Держит шею и поясницу',v:'2/3 объёма',price:10590,med:976},{k:'-soft',n:'Мягче и ниже',d:'Под ноги и в дорогу',v:'1/2 объёма',price:7390}]},
 {k:'4050',n:'40×50',w:50,h:40,price:21490,med:235,text:'Небольшая подушка для сна и отдыха: под голову, шею или ноги.',use:[SLEEP,NECK,LEGS]},
 {k:'6040',n:'60×40',w:60,h:40,price:23490,text:'Шире, чем 40×50: удобнее поворачиваться во сне. Подходит и под спину.',use:[SLEEP,BACK,LEGS]},
 {k:'5070',n:'50×70',w:70,h:50,price:29490,text:'Как обычная подушка для сна. Подходит стандартная наволочка.',use:[SLEEP,['body','Под спину','Когда отдыхаете лёжа или полулёжа'],LEGS]},
 {k:'40160',n:'40×160',w:160,h:40,price:32190,med:4149,photos:1,text:'Длинная, во весь рост: обнять, положить вдоль тела или между коленями.',use:[['sleep','Сон на боку','Между коленями и вдоль тела'],['legs','Отдых лёжа','Под ноги или под спину'],['body','Уход за близким','Помогает удобно уложить того, кто много лежит']]}];
let sz=SIZES[0],fl=0;const qty={};
const hash=()=>{const h=location.hash.slice(1),soft=h.endsWith('-soft'),s=SIZES.find(x=>x.k===h.replace('-soft',''));if(!s)return false;sz=s;fl=soft&&s.fills?1:0;return true;};
hash();
const cur=()=>sz.fills?sz.fills[fl]:sz,key=()=>sz.k+(sz.fills?sz.fills[fl].k:'');

const opt=(name,v,on,t,d)=>`<label class="op"><input type="radio" name="${name}" value="${v}"${on?' checked':''}><b>${t}</b><span>${d}</span></label>`;
$('#sizeOpts').innerHTML=SIZES.map((s,i)=>opt('size',i,s===sz,s.n,fmtPrice(s.fills?Math.min(...s.fills.map(f=>f.price)):s.price).replace(/^/,s.fills?'от ':''))).join('')+'<button class="btn btn-text m" type="button" data-tab="sizes">Сравнить</button>';
$('#fillOpts').innerHTML=SIZES[0].fills.map((f,i)=>opt('fill',i,i===fl,f.n,f.d)).join('');

/* сравнение: все размеры в одном масштабе от общего угла, выбранный — залит */
$('#cmp').innerHTML=SIZES.map((s,i)=>`<i data-i="${i}" style="--w:${s.w};--h:${s.h}"></i>`).join('')+'<i class="a4" style="--w:21;--h:29.7">Лист А4</i>';
$('#cmpCh').innerHTML=SIZES.map((s,i)=>`<button class="chip" type="button" data-i="${i}"><span>${s.n}</span></button>`).join('');

$('#docList').innerHTML=[[1,'Исследование на физфаке МГУ'],[2,'Удостоверение на медицинскую версию'],[3,'Свидетельство на ноу-хау'],[4,'Свидетельство на товарный знак']].map(([i,t])=>`<button type="button" data-doc="${i}"><img src="img/doc-${i}.webp" alt="" loading="lazy"><span>${t}</span></button>`).join('');
$('#faqList').innerHTML=[
 ['Подушка пришла твёрдой. Что делать?','Так бывает после перевозки. Не стряхивайте её: положите на 40 минут на тёплую поверхность, и она снова станет мягкой.'],
 ['Можно ли спать на подушке?','Да, она подходит для отдыха и сна. Для сна обычно берут 40×50, 60×40 или 50×70.'],
 ['Какое наполнение выбрать?','Плотное (2/3 объёма) выше и лучше держит шею и поясницу. Мягкое (1/2 объёма) ниже, его удобно класть под ноги и брать в дорогу. Мягкое есть только у размера 32×32.'],
 ['Это медицинское изделие?','Нет, на этой странице бытовые подушки. Размеры 32×32, 40×50 и 40×160 выпускаются и как медицинское изделие, регистрационное удостоверение РЗН 2024/24297 от 23.12.2024, цена та же.'],
 ['Как вернуть, если не подойдёт?','В течение года вернём деньги без объяснения причин. Позвоните <a href="tel:88003331660">8 800 333 16 60</a>, подскажем, как отправить подушку обратно.'],
 ['Есть ли противопоказания?','Не используйте при индивидуальной непереносимости материалов. Если у вас есть заболевание, сначала посоветуйтесь со специалистом.']
].map(([q,a])=>`<details name="faq"><summary>${q}<i data-icon="chevron-down"></i></summary><p>${a}</p></details>`).join('');

const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
const sc=$('#sc'),th=$('#th');let shown='',ph=0;
const gallery=()=>{if(shown===sz.k)return;shown=sz.k;const n=sz.photos||5,src=i=>`img/${sz.k}-${i+1}.webp`;
 const alt=['Подушка '+sz.n+' см','Подушка в руках','Ткань чехла и наполнитель','Что делать, если подушка затвердела','Когда применяется'];
 sc.innerHTML=Array.from({length:n},(_,i)=>`<img src="${src(i)}" alt="${alt[i]}" width="900" height="1200"${i?' loading="lazy"':''}>`).join('');sc.scrollLeft=0;
 th.innerHTML=n<2?'':Array.from({length:n},(_,i)=>`<button type="button" aria-label="Фото ${i+1}: ${alt[i]}"${i?'':' aria-current="true"'}><img src="${src(i)}" alt=""></button>`).join('');
 th.parentNode.classList.toggle('one',n<2);ph=0;arrows();};
$('.pg-main').insertAdjacentHTML('beforeend','<button class="pc-nav l" type="button" aria-label="Предыдущее фото"><i data-icon="chevron-left"></i></button><button class="pc-nav r" type="button" aria-label="Следующее фото"><i data-icon="chevron-right"></i></button>');
const [pl,pr]=$$('.pg-main .pc-nav');
const arrows=()=>{pl.disabled=ph<1;pr.disabled=ph>=sc.children.length-1;};
const go=i=>sc.scrollTo({left:i*sc.clientWidth,behavior:calm()});
pl.onclick=()=>go(ph-1);pr.onclick=()=>go(ph+1);
th.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...th.children].indexOf(b));});
sc.addEventListener('scroll',()=>{const i=Math.round(sc.scrollLeft/sc.clientWidth);if(i===ph)return;ph=i;[...th.children].forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));arrows();},{passive:true});
sc.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(ph+d);}});

/* быстрая покупка при прокрутке: сверху Buy_Top (на компьютере с кнопками), на планшете и телефоне ещё Buy_Bar снизу. Количество во всех местах одно */
$('#buyBar').outerHTML=buyBarHTML(0,'Заказать звонок').replace('class="buy-bar"','class="buy-bar off"');
const acts=$$('.pp-act'),mini=$('#mini'),topBar=$('#buyTop'),bar=$('.buy-bar');
const drawCart=()=>acts.forEach(a=>{a.innerHTML=pcBuyHTML(qty[key()]||0);hydrateIcons(a);});
acts.forEach(a=>a.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const q=qty[key()]||0,d=b.dataset.d?+b.dataset.d:1;qty[key()]=Math.min(PC_MAX,Math.max(0,q+d));drawCart();(a.querySelector(`[data-d="${d}"]:not(:disabled)`)||a.querySelector('button')).focus({preventScroll:true});}));
const drawMini=()=>{mini.innerHTML=miniProductHTML({img:`img/${sz.k}-1.webp`,name:'Подушка из микросфер Artraid',price:cur().price,note:sz.n+(sz.fills?', '+sz.fills[fl].n.split(' ')[0].toLowerCase():' см')}).replace(' off"','"').replace(' aria-hidden="true"','').replace('Наверх, к фото','Подушка из микросфер Artraid, вернуться к выбору размера');};
/* нажатие на мини-карточку — назад к выбору размера */
mini.addEventListener('click',()=>scrollTo({top:innerWidth<1000?buy.getBoundingClientRect().top+scrollY-hdr.offsetHeight-12:0,behavior:calm()}));
mini.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mini.click();}});
/* кнопки покупки на экране всегда и в одном экземпляре: обычные ушли — появляются быстрые */
const quick=()=>{const b=$('.buy-btns').getBoundingClientRect(),h=hdr.classList.contains('hid')?0:hdr.offsetHeight,pc=innerWidth>=1000;
 topBar.classList.toggle('off',pc?b.top>=h+(topBar.classList.contains('off')?0:8):$('.buy-price').getBoundingClientRect().bottom>h);
 bar.classList.toggle('off',pc||(b.bottom<=innerHeight&&b.top>=h));};

/* вкладка «Размеры»: выбор только здесь, на товар не влияет */
function compare(i){$$('#cmp i[data-i]').forEach((x,k)=>{x.classList.toggle('on',k===i);x.textContent=k===i&&k?SIZES[k].n+' см':'';});$$('#cmpCh .chip').forEach((x,k)=>x.setAttribute('aria-pressed',k===i));$('#szText').textContent=SIZES[i].text;
 $('#cmpInfo').innerHTML=[['Размер',SIZES[i].n+' см'],['Для чего',SIZES[i].use.map(([,t],k)=>k?t.toLowerCase():t).join(', ')]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');}

function sync(){
 const c=cur(),i=SIZES.indexOf(sz);
 $('#price').textContent=fmtPrice(c.price);$('#variant').textContent=sz.n+' см'+(sz.fills?', '+sz.fills[fl].n.toLowerCase():'');
 $$('[name=size]').forEach((x,k)=>x.checked=k===i);$$('[name=fill]').forEach((x,k)=>x.checked=k===fl);$('#fillBox').hidden=!sz.fills;
 const m=c.med&&PRODUCTS.find(p=>p.id===c.med),a=$('#med');a.hidden=!m;if(m)a.href=`https://npotpz.ru/product/${m.slug}/`;
 compare(i);
 $('#useText').textContent=sz.text+' Разровняйте наполнитель руками и положите подушку туда, где нужна опора. Начните с короткого отдыха, потом увеличивайте время.';
 $('#useList').innerHTML=sz.use.map(([ic,t,d])=>`<div><svg viewBox="0 0 32 32" aria-hidden="true">${BODY_ICONS[ic]}</svg><b>${t}</b><span>${d}</span></div>`).join('');
 $('#specList').innerHTML=[['Размер',sz.n+' см'],...(sz.fills?[['Наполнение',sz.fills[fl].v]]:[]),['Наполнитель','Полые стеклянные микросферы и диоксид кремния (Ковелос®)'],['Ткань модуля','Отталкивает воду и грязь, пропускает воздух'],['Комплект','Подушка и съёмный чехол'],['Уход','Чехол снимается и стирается. Саму подушку стирать и мочить нельзя'],['Срок службы','Не менее 5 лет'],['Производитель','ООО НПО «Технологии и продукты здоровья», Россия']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
 gallery();drawCart();drawMini();place();}
const save=()=>history.replaceState(null,'','#'+key());
document.addEventListener('change',e=>{const n=e.target.name;if(n==='size'){sz=SIZES[e.target.value];fl=0;}else if(n==='fill')fl=+e.target.value;else return;save();sync();});
$('#cmpCh').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)compare(+b.dataset.i);});
addEventListener('hashchange',()=>{if(hash())sync();});

/* шапка: вниз — прячется, вверх — возвращается. Блок покупки держится под ней */
const hdr=$('.hdr'),buy=$('#buy');let last=scrollY,tick=false,lock=0;
/* блок выше экрана — прилипает нижним краем, чтобы кнопки были видны */
function place(){const h=hdr.classList.contains('hid')?0:hdr.offsetHeight;document.documentElement.style.setProperty('--hh',h+'px');buy.style.top=Math.min(h+20,innerHeight-buy.offsetHeight-20)+'px';quick();}
const upd=()=>{tick=false;const y=scrollY;if(Math.abs(y-last)>=6){hdr.classList.toggle('hid',(y>last||performance.now()<lock)&&y>hdr.offsetHeight);last=y;place();}hdr.classList.toggle('lift',y>0);quick();};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});addEventListener('resize',place);new ResizeObserver(place).observe(buy);
/* Switcher_Component: вкладки «О подушке». Название вкладки = заголовок внутри; ← → Home End */
const tabs=$$('.pd-sw-tabs [role=tab]');
const tab=(b,focus)=>{tabs.forEach(t=>{const on=t===b;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;$('#'+t.getAttribute('aria-controls')).classList.toggle('on',on);});if(focus)b.focus({preventScroll:true});};
$('.pd-sw-tabs').addEventListener('click',e=>{const b=e.target.closest('[role=tab]');if(b)tab(b);});
$('.pd-sw-tabs').addEventListener('keydown',e=>{const i=tabs.indexOf(e.target),n=tabs.length,k={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key];if(i>=0&&k!==undefined){e.preventDefault();tab(tabs[k],true);}});
/* «Сравнить» в блоке покупки открывает вкладку «Размеры» */
document.addEventListener('click',e=>{const a=e.target.closest('[data-tab]');if(!a)return;tab($('#t-'+a.dataset.tab),true);lock=performance.now()+900;hdr.classList.add('hid');place();$('#about').scrollIntoView({behavior:calm()});});

/* документ или видео поверх страницы */
const dlg=$('#dlg'),box=$('div',dlg);
document.addEventListener('click',e=>{const d=e.target.closest('[data-doc]'),v=e.target.closest('[data-video]');if(!d&&!v)return;if(v&&window.NO_EMBED)return;/* просмотр на claude.ai не пускает чужое видео внутрь — открываем ссылкой */e.preventDefault();
 box.innerHTML=d?`<img src="img/doc-${d.dataset.doc}.webp" alt="${d.textContent}">`:`<iframe src="https://player.vimeo.com/video/${v.dataset.video}?autoplay=1" title="Видеообзор" allow="autoplay; fullscreen" allowfullscreen></iframe>`;dlg.showModal();});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('button'))dlg.close();});dlg.addEventListener('close',()=>box.innerHTML='');

const call=$('#call');call.innerHTML=callBlockHTML();call.firstElementChild.classList.add('strip');
const more=$('#more');more.innerHTML=[2200,1479,6884,6878].map(id=>PRODUCTS.find(p=>p.id===id)).map(p=>productCardHTML(p.max?{...p}:p)).join('');
PRODUCTS.filter(p=>p.max).forEach(p=>{const b=$$('.pc-name',more).find(a=>a.title===p.name);if(b){const x=b.closest('.pcard').querySelector('.pc-price');x.textContent='от '+x.textContent;}});
initProductCards(more);hydrateIcons(document);$$('.pcard',more).forEach(photoArrows);
sync();upd();
if(document.fonts)document.fonts.ready.then(place);
}
