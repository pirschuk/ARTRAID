/* Страница товара «Подушка из микросфер»: один товар, внутри размер и наполнение (решение встречи 16.12).
   Цены и размеры — npotpz.ru, 25.12. Размер в блоке покупки меняет цену, фото, применение и характеристики. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
/* иконки Lucide 0.468.0 */
Object.assign(ICONS,{play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
 wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
 truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
 undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>'});
/* рейтинг и число отзывов — как сейчас на npotpz.ru: у всех товаров 5 из 5; 24 — видеоотзывы на странице «Отзывы о подушке» (29.12). Настоящие оценки даст заказчик — поменять здесь */
const RATE={v:'5,0',n:24};
const NECK=['neck','Под шею','Или под поясницу: за столом и в кресле'],LEGS=['legs','Под ноги','Под голени или между коленями, когда отдыхаете'],HAND=['hand','Под руку','Чтобы рука лежала свободно'],SLEEP=['head','Под голову','Для сна: принимает форму головы и шеи'];/* кадры img/pos-*.webp */
const SIZES=[
 {k:'32',n:'32×32',w:32,h:32,price:10590,med:976,text:'Самая компактная. Одна на всё: под шею, поясницу и ноги.',use:[NECK,LEGS,HAND],
  fills:[{k:'',n:'Плотнее и выше',d:'Держит шею и поясницу',v:'2/3 объёма',price:10590,med:976},{k:'-soft',n:'Мягче и ниже',d:'Под ноги и в дорогу',v:'1/2 объёма',price:7390}]},
 {k:'4050',n:'40×50',w:50,h:40,price:21490,med:235,text:'Небольшая подушка для сна и отдыха: под голову, шею или ноги.',use:[SLEEP,NECK,LEGS]},
 {k:'6040',n:'60×40',w:60,h:40,price:23490,text:'Шире, чем 40×50: удобнее поворачиваться во сне. Подходит и под спину.',use:[SLEEP,LEGS,HAND]},
 {k:'5070',n:'50×70',w:70,h:50,price:29490,text:'Как обычная подушка для сна. Подходит стандартная наволочка.',use:[SLEEP,LEGS,HAND]},
 {k:'40160',n:'40×160',w:160,h:40,price:32190,med:4149,text:'Длинная, во весь рост: обнять, положить вдоль тела или между коленями.',use:[['hand','Вдоль тела','Под руку или вдоль спины, когда лежите на боку'],['legs','Под ноги','Или между коленями во сне'],['head','Под голову','Длины хватает на всю ширину кровати']]}];
/* состояние: размер, наполнение, версия. Адрес: #32, #32-soft, #32-med. Медицинская версия — та же страница: меняются название, пометка, характеристики; «назад» в браузере возвращает обычную */
const NAME='Подушка из\u00a0микросфер\u00a0Artraid',MED_NAME='Подушка для\u00a0реабилитации и\u00a0лечения';
let sz=SIZES[0],fl=0,med=false;
/* id обычной версии в каталоге: корзина общая (cart.js) */
const ID={32:6883,4050:6882,6040:6879,5070:6881,40160:6914},cartKey=()=>med?sz.med+'||':ID[sz.k]+'||'+(sz.fills?sz.fills[fl].n:'');
/* синяя рамка фокуса — только когда выбирают с клавиатуры */
addEventListener('keydown',()=>document.body.classList.add('kbd'),true);addEventListener('pointerdown',()=>document.body.classList.remove('kbd'),true);
const hash=()=>{const m=location.hash.slice(1).match(/^(\d+)(-soft|-med)?$/),s=m&&SIZES.find(x=>x.k===m[1]);if(!s)return false;sz=s;fl=m[2]==='-soft'&&s.fills?1:0;med=m[2]==='-med'&&!!s.med;return true;};
hash();
const cur=()=>sz.fills?sz.fills[fl]:sz,key=()=>sz.k+(med?'-med':sz.fills?sz.fills[fl].k:'');

const opt=(name,v,on,t,d)=>`<label class="op"><input type="radio" name="${name}" value="${v}"${on?' checked':''}><b>${t}</b>${d?`<span>${d}</span>`:''}</label>`;
$('#fillOpts').innerHTML=SIZES[0].fills.map((f,i)=>opt('fill',i,i===fl,f.n,f.d)).join('');
/* размеры — одна строка, листается вбок; у медицинской версии только те, что выпускаются */
const sizes=$('#sizeOpts');let drawn=null;
const drawSizes=()=>{if(drawn!==med){drawn=med;sizes.innerHTML=SIZES.map((s,i)=>med&&!s.med?'':opt('size',i,s===sz,s.n)).join('');}
 const c=$(`[value="${SIZES.indexOf(sz)}"]`,sizes);c.checked=true;const l=c.parentNode;sizes.scrollTo({left:l.offsetLeft-(sizes.clientWidth-l.offsetWidth)/2,behavior:calm()});};

/* все размеры в одном масштабе: ширина рисунка = сантиметры (--w), размер в продаже выбран — подпись синяя */
const cmp=$('#cmp');cmp.innerHTML=SIZES.map(s=>`<li style="--w:${s.w}"><span><img src="img/${s.k}-cut.webp" alt="" loading="lazy"></span><div><b>${s.n} см</b>${s.text.split(/[.:]/)[0]}</div></li>`).join('');

const rate=`<i data-icon="star"></i><b>${RATE.v}</b>`;$('#rate').innerHTML=rate+`<span>${RATE.n} видеоотзыва</span>`;$('#rvRate').innerHTML=`<b>${RATE.v}</b><i data-icon="star"></i><span>${RATE.n} видеоотзыва о подушках</span>`;
$('#docList').innerHTML=[[1,'Исследование на физфаке МГУ'],[2,'Удостоверение на медицинскую версию'],[3,'Свидетельство на ноу-хау'],[4,'Свидетельство на товарный знак']].map(([i,t])=>`<button type="button" data-doc="${i}"><img src="img/doc-${i}.webp" alt="" loading="lazy"><span>${t}</span></button>`).join('');
$('#faqList').innerHTML=[
 ['Подушка пришла твёрдой. Что делать?','Так бывает после перевозки. Не стряхивайте её: положите на 40 минут на тёплую поверхность, и она снова станет мягкой.'],
 ['Можно ли спать на подушке?','Да, она подходит для отдыха и сна. Для сна обычно берут 40×50, 60×40 или 50×70.'],
 ['Какое наполнение выбрать?','Плотное (2/3 объёма) выше и лучше держит шею и поясницу. Мягкое (1/2 объёма) ниже, его удобно класть под ноги и брать в дорогу. Мягкое есть только у размера 32×32.'],
 ['Это медицинское изделие?','<span id="faqMed"></span>'],
 ['Как вернуть, если не подойдёт?','В течение года вернём деньги без объяснения причин. Позвоните <a href="tel:88003331660">8 800 333 16 60</a>, подскажем, как отправить подушку обратно.'],
 ['Есть ли противопоказания?','Не используйте при индивидуальной непереносимости материалов. Если у вас есть заболевание, сначала посоветуйтесь со специалистом.']
].map(([q,a],i)=>`<details name="faq"${i?'':' open'}><summary>${q}<i data-icon="chevron-down"></i></summary><p>${a}</p></details>`).join('');

const sc=$('#sc'),th=$('#th');let shown='',ph=0;
/* фото без рекламного текста: собирает photos.py; дальше — как лежит подушка и чем её наполняют */
const gallery=()=>{if(shown===sz.k)return;shown=sz.k;const f=[[sz.k+'-a','Подушка '+sz.n+' см'],...(sz.k==='40160'?[]:[[sz.k+'-b','Подушка в руках']]),...(sz.k==='40160'||sz.k==='32'?[]:[[sz.k+'-c','Подушка в руках, крупнее']]),['pos-'+sz.use[0][0],sz.use[0][1]],['make-4','Наполнение микросферами на производстве']],n=f.length,src=i=>`img/${f[i][0]}.webp`,alt=f.map(x=>x[1]);
 sc.innerHTML=Array.from({length:n},(_,i)=>`<img src="${src(i)}" alt="${alt[i]}" width="1240" height="1000"${i?' loading="lazy"':''}>`).join('');sc.scrollLeft=0;
 th.innerHTML=n<2?'':Array.from({length:n},(_,i)=>`<button type="button" aria-label="Фото ${i+1}: ${alt[i]}"${i?'':' aria-current="true"'}><img src="${src(i)}" alt=""></button>`).join('');
 $('#dots').innerHTML=Array.from({length:n},(_,i)=>`<i${i?'':' class="on"'}></i>`).join('');
 th.parentNode.classList.toggle('one',n<2);ph=0;arrows();};
$('.pg-main').insertAdjacentHTML('beforeend','<button class="pc-nav l" type="button" aria-label="Предыдущее фото"><i data-icon="chevron-left"></i></button><button class="pc-nav r" type="button" aria-label="Следующее фото"><i data-icon="chevron-right"></i></button>');
const [pl,pr]=$$('.pg-main .pc-nav');
const arrows=()=>{pl.disabled=ph<1;pr.disabled=ph>=sc.children.length-1;};
const go=i=>sc.scrollTo({left:i*sc.clientWidth,behavior:calm()});
pl.onclick=()=>go(ph-1);pr.onclick=()=>go(ph+1);
th.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...th.children].indexOf(b));});
sc.addEventListener('scroll',()=>{const i=Math.round(sc.scrollLeft/sc.clientWidth);if(i===ph)return;ph=i;[...$('#dots').children].forEach((d,k)=>d.classList.toggle('on',k===i));[...th.children].forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));arrows();},{passive:true});
sc.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(ph+d);}});

const hdrH=()=>hdr.classList.contains('hid')?56:hdr.offsetHeight; /* 56 = --pin */
/* быстрая покупка при прокрутке: сверху Buy_Top (на компьютере с кнопками); на планшете и телефоне Buy_Bar всегда внизу экрана. «В корзине» — во всех местах сразу */
$('#buyBar').outerHTML=buyBarHTML(0,'Заказать звонок');
const nav=$('#nav'),acts=$$('.pp-act'),mini=$('#mini'),topBar=$('#buyTop');
const drawCart=()=>acts.forEach(a=>{a.innerHTML=pcBuyHTML(Cart.has(cartKey())?1:0);hydrateIcons(a);});
document.addEventListener('cart-change',drawCart);
acts.forEach(a=>a.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;Cart.set(cartKey(),!Cart.has(cartKey()));a.querySelector('.btn').focus({preventScroll:true});}));
const drawMini=()=>{const n=med?MED_NAME:NAME;mini.innerHTML=miniProductHTML({img:`img/${sz.k}-a.webp`,name:n,price:cur().price,note:sz.n+(!med&&sz.fills?', '+sz.fills[fl].n.split(' ')[0].toLowerCase():' см')}).replace(' off"','"').replace(' aria-hidden="true"','').replace('Наверх, к фото',n+', вернуться к выбору размера');};
/* нажатие на мини-карточку — назад к выбору размера */
mini.addEventListener('click',()=>scrollTo({top:innerWidth<1000?buy.getBoundingClientRect().top+scrollY-hdr.offsetHeight-12:0,behavior:calm()}));
mini.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mini.click();}});
/* купить можно всегда: цена ушла под шапку — сверху плашка с ценой (от 1000 px и с кнопками); на планшете и телефоне кнопки внизу экрана */
const quick=()=>{const h=hdrH();
 topBar.classList.toggle('off',$('.buy-price').getBoundingClientRect().bottom>h);
 /* меню доехало до плашки — срастаются в один блок (телефон: меню не прилипает) */
 const st=innerWidth>=768&&nav.getBoundingClientRect().top<=h+8+topBar.offsetHeight+1;topBar.classList.toggle('join',st);nav.classList.toggle('join',st);};

function sync(){
 const c=cur(),i=SIZES.indexOf(sz);
 $('#name').textContent=med?MED_NAME+(sz.k==='40160'?' трехмодульная':' одномодульная'):NAME;$('#medTag').hidden=!med;$('#crumb').textContent=med?MED_NAME:NAME;document.title=(med?MED_NAME:'Подушка из микросфер')+' ARTRAID';
 $('#price').textContent=fmtPrice(c.price);drawSizes();$$('[name=fill]').forEach((x,k)=>x.checked=k===fl);$('#fillBox').hidden=!sz.fills||med;
 /* переход между версиями: только там, где пара подтверждена (то же изделие, та же цена) */
 const a=$('#med');a.hidden=!med&&!c.med;a.href='#'+sz.k+(med?'':'-med');a.classList.toggle('back',med);
 a.innerHTML=med?'<i data-icon="chevron-left"></i><span><b>Вернуться к обычной версии</b><span>Тот же размер и та же цена</span></span>':'<i data-icon="shield"></i><span><b>Есть медицинская версия</b><span>Та же цена, есть удостоверение</span></span><i data-icon="chevron-right"></i>';hydrateIcons(a);
 $('#faqMed').textContent=med?'Да. Регистрационное удостоверение РЗН 2024/24297 от 23.12.2024. Такая же подушка есть и в обычной версии, цена та же.':'Нет, это обычная подушка. Размеры 32×32, 40×50 и 40×160 выпускаются и как медицинское изделие, регистрационное удостоверение РЗН 2024/24297 от 23.12.2024, цена та же.';
 [...cmp.children].forEach((x,k)=>x.classList.toggle('on',k===i));
 $('#useText').textContent=sz.text+' Разровняйте наполнитель руками и положите подушку туда, где нужна опора. Начните с короткого отдыха, потом увеличивайте время.';
 $('#useList').innerHTML=sz.use.map(([ic,t,d])=>`<figure><img src="img/pos-${ic}.webp" alt="" width="1280" height="720"><figcaption><b>${t}</b>${d}</figcaption></figure>`).join('');
 $('#specList').innerHTML=[...(med?[['Вид','Медицинское изделие'],['Удостоверение','РЗН 2024/24297 от 23.12.2024']]:[]),['Размер',sz.n+' см'],...(sz.fills&&!med?[['Наполнение',sz.fills[fl].v]]:[]),['Наполнитель','Полые стеклянные микросферы и диоксид кремния (Ковелос®)'],['Ткань модуля','Отталкивает воду и грязь, пропускает воздух'],['Комплект',med?'Подушка и защитный чехол':'Подушка и съёмный чехол'],['Уход','Чехол снимается и стирается. Саму подушку стирать и мочить нельзя'],['Срок службы','Не менее 5 лет'],['Производитель','ООО НПО «Технологии и продукты здоровья», Россия'],...(med?[['Важно','Есть противопоказания. Перед применением посоветуйтесь со специалистом']]:[])].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
 gallery();drawCart();drawMini();place();}
const save=()=>history.replaceState(null,'','#'+key());
document.addEventListener('change',e=>{const n=e.target.name;if(n==='size'){sz=SIZES[e.target.value];fl=0;}else if(n==='fill')fl=+e.target.value;else return;save();sync();});
/* переход «обычная ↔ медицинская» — новая запись в истории, страница остаётся на месте */
$('#med').addEventListener('click',e=>{e.preventDefault();history.pushState(null,'',e.currentTarget.getAttribute('href'));hash();sync();$('#name').tabIndex=-1;$('#name').focus({preventScroll:true});const y=buy.getBoundingClientRect().top;if(y<0)scrollBy({top:y-hdr.offsetHeight-12,behavior:calm()});});
addEventListener('hashchange',()=>{if(hash())sync();});addEventListener('popstate',()=>{if(hash())sync();});

/* шапка: вниз — остаётся полоса с номером (--pin), вверх — возвращается целиком. */
const hdr=$('.hdr'),buy=$('#buy');let last=scrollY,tick=false,lock=0;
/* фон как в каталоге: градиент уходит в белый по высоте первого блока */
const hero=$('.pd-hero');
function place(){const h=hdrH(),b=document.body.style,t=hero.getBoundingClientRect().top+scrollY;b.setProperty('--gs',Math.round(t)+'px');b.setProperty('--ph',Math.round(t+hero.offsetHeight)+'px');document.documentElement.style.setProperty('--hh',h+'px');document.documentElement.style.setProperty('--bt',topBar.offsetHeight+'px');quick();}
const upd=()=>{tick=false;const y=scrollY;if(Math.abs(y-last)>=6||hdrFixed()&&hdr.classList.contains('hid')){hdr.classList.toggle('hid',!hdrFixed()&&(y>last||performance.now()<lock)&&y>hdr.offsetHeight);last=y;place();}hdr.classList.toggle('lift',y>0);quick();};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});addEventListener('resize',place);new ResizeObserver(place).observe(buy);
/* Section_Nav_Component: меню разделов. Всё открыто, меню ведёт к разделу; от 768 px держится под плашкой с ценой до конца страницы и срастается с ней. Активный — тот, что сейчас под меню */
const links=$$('a',nav),secs=links.map(a=>$(a.getAttribute('href')));let onSec=0;
const toSec=s=>{lock=performance.now()+1200;if(!hdrFixed()){hdr.classList.add('hid');place();}/* сразу к высоте закреплённой полосы, иначе промах на разницу шапок */s.scrollIntoView({behavior:calm()});s.tabIndex=-1;s.focus({preventScroll:true});};
const spy=()=>{const y=innerHeight*.4;let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<=y)k=i;});if(k===onSec)return;links[onSec].removeAttribute('aria-current');links[onSec=k].setAttribute('aria-current','true');
 const a=links[k];nav.scrollTo({left:a.offsetLeft-(nav.clientWidth-a.offsetWidth)/2,behavior:calm()});};
/* адрес страницы хранит размер (#32), поэтому переходы к разделам его не меняют */
document.addEventListener('click',e=>{const a=e.target.closest('.pd-nav a,.buy-rate');if(a){e.preventDefault();toSec($(a.getAttribute('href')));}});
addEventListener('scroll',spy,{passive:true});
/* документ или видео поверх страницы */
const dlg=$('#dlg'),box=$('div',dlg);
document.addEventListener('click',e=>{const d=e.target.closest('[data-doc]'),v=e.target.closest('[data-video]');if(!d&&!v)return;if(v&&window.NO_EMBED)return;/* просмотр на claude.ai не пускает чужое видео внутрь — открываем ссылкой */e.preventDefault();
 box.innerHTML=d?`<img src="img/doc-${d.dataset.doc}.webp" alt="${d.textContent}">`:`<iframe src="https://player.vimeo.com/video/${v.dataset.video}?autoplay=1" title="Видеообзор" allow="autoplay; fullscreen" allowfullscreen></iframe>`;dlg.showModal();});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('button'))dlg.close();});dlg.addEventListener('close',()=>box.innerHTML='');

const call=$('#call');call.innerHTML=callBlockHTML();call.firstElementChild.classList.add('strip');
const more=$('#more');more.innerHTML=[2200,1479,6884,6878].map(id=>PRODUCTS.find(p=>p.id===id)).map(p=>productCardHTML(p)).join('');
initProductCards(more);hydrateIcons(document);$$('.pcard',more).forEach(photoArrows);
if(!location.hash)save();sync();upd();
if(document.fonts)document.fonts.ready.then(place);
}
