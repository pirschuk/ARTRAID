/* Страница товара «Подушка из микросфер»: один товар, внутри размер и наполнение (решение встречи 16.12).
   Цены и размеры — npotpz.ru, 25.12. Размер в блоке покупки меняет цену, фото, применение и характеристики. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
/* иконки Lucide 0.468.0 */
Object.assign(ICONS,{play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 hand:'<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
 droplet:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
 wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
 truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
 undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>'});
/* рейтинг и число отзывов — как на npotpz.ru 29.12: 5.0, «Все отзывы о подушке · 112». Настоящие оценки даст заказчик — поменять здесь */
const RATE={v:'5,0',n:112};
/* тексты дословно с карточек npotpz.ru (29.12), не переписывать: text — описание, about — «Что это за изделие», cap — слова из описания */
const SIZES=[
 {k:'32',n:'32×32',w:32,h:32,price:10590,med:976,cap:'Компактная подушка',text:'Компактная подушка Артрейд 32×32 см – для отдыха шеи, поясницы и ног и для поездок. Мягко подстраивается под тело, помогает расслабить мышцы шеи и спины и уменьшить боль при напряжении. Внутри – функциональный наполнитель с микросферами, который использует собственное тепло тела.',about:'Подушка состоит из модуля с функциональным наполнителем из полых стеклянных микросфер и диоксида кремния (Ковелос®) и съёмного чехла. Наполнитель сыпучий: подушка принимает форму той части тела, под которую её положили, и равномерно распределяет нагрузку. Не пружинит, как поролон или латекс.',
  fills:[{k:'',n:'Плотнее и выше',d:'Наполнение 2/3',v:'2/3',price:10590,med:976},{k:'-soft',n:'Мягче и ниже',d:'Наполнение 1/2',v:'1/2',price:7390}]},
 {k:'4050',n:'40×50',w:50,h:40,price:21490,med:235,cap:'Для сна и отдыха',text:'Подушка Артрейд 40×50 см – для сна и отдыха, когда к вечеру напряжены шея и плечи. Принимает форму головы и шеи, помогает расслабить мышцы и уменьшить боль при напряжении. Можно класть и валиком под ноги. Внутри – функциональный наполнитель с микросферами.',about:'Подушка с функциональным наполнителем из полых стеклянных микросфер и диоксида кремния (Ковелос®) в съёмном чехле. Наполнитель принимает форму головы, шеи и плеч и равномерно распределяет нагрузку.'},
 {k:'6040',n:'60×40',w:60,h:40,price:23490,cap:'Для сна и отдыха',text:'Подушка Артрейд 60×40 см – для сна и отдыха, когда к вечеру напряжены шея, плечи и спина. Принимает форму головы и плеч, помогает расслабить мышцы и уменьшить боль при напряжении в шее. Внутри – функциональный наполнитель с микросферами, который использует собственное тепло тела.',about:'Подушка состоит из модуля с функциональным наполнителем из полых стеклянных микросфер и диоксида кремния (Ковелос®) и съёмного чехла. Сыпучий наполнитель принимает форму головы, шеи и плеч и равномерно распределяет нагрузку.'},
 {k:'5070',n:'50×70',w:70,h:50,price:29490,cap:'Полноразмерная подушка для сна',text:'Подушка Артрейд 50×70 см – полноразмерная подушка для сна. Принимает форму головы, шеи и плеч, помогает расслабить мышцы и уменьшить боль при напряжении в шее. Внутри – функциональный наполнитель с микросферами, который использует собственное тепло тела.',about:'Спальная подушка стандартного размера с функциональным наполнителем из полых стеклянных микросфер и диоксида кремния (Ковелос®) в съёмном чехле. Наполнитель равномерно распределяет нагрузку.'},
 {k:'40160',n:'40×160',w:160,h:40,price:32190,med:4149,photos:1,cap:'Для удобного положения тела в постели',text:'Длинная подушка Артрейд 40×160 см – для удобного положения тела в постели. Её кладут вдоль спины, под ноги или между коленями, чтобы опереться и расслабиться. Внутри – функциональный наполнитель с микросферами, который использует собственное тепло тела.',about:'Длинная подушка с функциональным наполнителем из полых стеклянных микросфер и диоксида кремния (Ковелос®) в съёмном чехле. Наполнитель принимает форму тела и равномерно распределяет нагрузку.'}];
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
const cmp=$('#cmp');cmp.innerHTML=SIZES.map((s,i)=>`<li><button type="button" data-size="${i}" style="--w:${s.w}"><span><img src="img/${s.k}-cut.webp" alt="" loading="lazy"></span><b>${s.n} см</b></button></li>`).join('');
/* нажатие выбирает размер: цена и вариант сразу видны в закреплённой плашке */
cmp.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sz=SIZES[b.dataset.size];fl=0;save();sync();});

const rate=`<i data-icon="star"></i><b>${RATE.v}</b>`;$('#rate').innerHTML=rate+`<span>${RATE.n} отзывов</span>`;$('#rvRate').innerHTML=`<b>${RATE.v}</b><span class="stars" role="img" aria-label="Оценка ${RATE.v} из 5">${'<i data-icon="star"></i>'.repeat(5)}</span><p>${RATE.n} отзывов о подушке</p>`;
$('#docList').innerHTML=[[2,'Регистрационное удостоверение на медицинское изделие'],[5,'Патент на изобретение'],[1,'Исследование МГУ им. Ломоносова'],[6,'Выписка из Государственного реестра медицинских изделий'],[3,'Свидетельство на ноу-хау'],[4,'Свидетельство на товарный знак']].map(([i,t])=>`<button type="button" data-doc="${i}"><img src="img/doc-${i}.webp" alt="" loading="lazy"><span>${t}</span></button>`).join('');
/* вопросы и ответы — дословно с сайта */
const faq=()=>(med?[
 ['Это медицинское изделие?','Да. Это подушка для реабилитации и лечения с противопролежневым эффектом по ТУ 32.50.50-033-17968585-2022, регистрационное удостоверение № РЗН 2024/24297 от 23.12.2024.'],
 ['Чем она отличается от ортопедической подушки?','Подушка мягко прилегает к телу и распределяет нагрузку. Кроме того, исследованы свойства её наполнителя: он рассеивает собственное инфракрасное излучение тела и возвращает часть его обратно.'],
 ['Она сама нагревается?','Нет, внутри нет нагревателя. Подушка работает только с собственным теплом тела.']]:[
 ['Можно ли спать на подушке?','Подушка подходит для отдыха и сна. Режим использования для вашего варианта уточнит специалист.'],
 ...(sz.fills?[['Какое наполнение выбрать?','Подушка с наполнением 2/3 плотнее и выше, с наполнением 1/2 мягче и ниже. Специалист поможет выбрать.']]:[]),
 ...(sz.k==='5070'?[['Подойдёт ли обычная наволочка?','Да, размер 50×70 см – стандартный.']]:[]),
 ['Она сама нагревается?','Нет, внутри нет нагревателя. Подушка работает только с собственным теплом тела.'],
 ['Чем она отличается от ортопедической подушки?','Подушка мягко прилегает к телу и распределяет нагрузку. Кроме того, исследованы свойства её наполнителя: он рассеивает собственное инфракрасное излучение тела и возвращает часть его обратно.'],
 ['Это медицинское изделие?',sz.med?'Подушка этого размера есть и в варианте медицинского изделия. Специалист расскажет, какой вариант подойдёт вам.':'Бытовое изделие, не является медицинским изделием.']]
);

const sc=$('#sc'),th=$('#th');let shown='',ph=0;
/* фото, их порядок и вид — как на сайте, файлы не менять */
const gallery=()=>{if(shown===sz.k)return;shown=sz.k;const n=sz.photos||6,src=i=>`img/${sz.k}-${i+1}.webp`;
 const alt=['Подушка '+sz.n+' см с микросферами','Не стряхивайте изделие','Размер '+sz.n+' см','Когда применяется','Принципы воздействия','Преимущества наружной ткани'];
 sc.innerHTML=Array.from({length:n},(_,i)=>`<img src="${src(i)}" alt="${alt[i]}" width="900" height="1200"${i?' loading="lazy"':''}>`).join('');sc.scrollLeft=0;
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
$('#buyBar').outerHTML=buyBarHTML(0,'<i data-icon="phone"></i><span>Заказать звонок</span>').replace('data-c="Buy_Bar_Component">','data-c="Buy_Bar_Component"><p class="bb-p" aria-live="polite"><b></b><span></span></p>');
const nav=$('#nav'),acts=$$('.pp-act'),mini=$('#mini'),topBar=$('#buyTop');
const drawCart=()=>acts.forEach(a=>{a.innerHTML=pcBuyHTML(Cart.has(cartKey())?1:0);hydrateIcons(a);});
document.addEventListener('cart-change',drawCart);
acts.forEach(a=>a.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;Cart.set(cartKey(),!Cart.has(cartKey()));a.querySelector('.btn').focus({preventScroll:true});}));
const drawMini=()=>{const n=med?MED_NAME:NAME;$('.bb-p b').textContent=fmtPrice(cur().price);$('.bb-p span').textContent=sz.n+(!med&&sz.fills?', '+sz.fills[fl].n.split(' ')[0].toLowerCase():' см');mini.innerHTML=miniProductHTML({img:`img/${sz.k}-1.webp`,name:n,price:cur().price,note:sz.n+(!med&&sz.fills?', '+sz.fills[fl].n.split(' ')[0].toLowerCase():' см')}).replace(' off"','"').replace(' aria-hidden="true"','').replace('Наверх, к фото',n+', вернуться к выбору размера');};
/* нажатие на мини-карточку — назад к выбору размера */
mini.addEventListener('click',()=>scrollTo({top:innerWidth<1000?buy.getBoundingClientRect().top+scrollY-hdr.offsetHeight-12:0,behavior:calm()}));
mini.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mini.click();}});
/* купить можно всегда: цена ушла под шапку — сверху плашка с ценой (от 1000 px и с кнопками); на планшете и телефоне кнопки внизу экрана */
const quick=()=>{const h=hdrH();
 topBar.classList.toggle('off',$('.buy-price').getBoundingClientRect().bottom>h);
 /* меню доехало до плашки — срастаются в один блок (телефон: меню не прилипает) */
 const st=getComputedStyle(nav).position==='sticky'&&nav.getBoundingClientRect().top<=h+8+topBar.offsetHeight+1;topBar.classList.toggle('join',st);nav.classList.toggle('join',st);};

function sync(){
 const c=cur(),i=SIZES.indexOf(sz);
 $('#name').textContent=med?MED_NAME+(sz.k==='40160'?' трехмодульная':' одномодульная'):NAME;$('#medTag').hidden=!med;$('#crumb').textContent=med?MED_NAME:NAME;document.title=(med?MED_NAME:'Подушка из микросфер')+' ARTRAID';
 $('#price').textContent=fmtPrice(c.price);drawSizes();$$('[name=fill]').forEach((x,k)=>x.checked=k===fl);$('#fillBox').hidden=!sz.fills||med;
 /* переход между версиями: только там, где пара подтверждена (то же изделие, та же цена) */
 const a=$('#med');a.hidden=!med&&!c.med;a.href='#'+sz.k+(med?'':'-med');a.classList.toggle('back',med);
 a.innerHTML=med?'<i data-icon="chevron-left"></i><span><b>Вернуться к обычной версии</b><span>Тот же размер и та же цена</span></span>':'<i data-icon="shield"></i><span><b>Есть медицинская версия</b><span>Для ухода и реабилитации, цена та же</span></span><i data-icon="chevron-right"></i>';hydrateIcons(a);
 $$('button',cmp).forEach((x,k)=>{x.setAttribute('aria-pressed',k===i);x.disabled=med&&!SIZES[k].med;});
 $('#useText').textContent=med?'Подушка для реабилитации и лечения с противопролежневым эффектом – зарегистрированное медицинское изделие для ухода и реабилитации.':sz.text;
 const how=med?'Расположите подушку под нужной частью тела и придайте ей удобную форму руками. Время и порядок применения – по инструкции и рекомендации специалиста.':'Положите подушку в нужное положение и придайте ей удобную форму. Для первого знакомства начните с короткого отдыха.';
 const care=med?'Модуль с наполнителем нельзя стирать, мочить, прокалывать и подвергать сильному механическому воздействию. Уход за чехлом – по инструкции.':'Модуль с наполнителем нельзя стирать и мочить. Чехол стирайте по маркировке на нём.';
 /* две независимые колонки: открытый ответ сдвигает только свою */
 const f=$('#faqList'),qs=[...faq(),['Как использовать?',how],['Как ухаживать?',care],['Что делать, если изделие затвердело?','Не стряхивайте изделие! Изделие во время транспортировки может затвердеть, стать «пластилиновым». Положите изделие на 40 минут на теплую поверхность и оно станет пригодным к использованию.']].map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}<i data-icon="chevron-down"></i></summary><p>${a}</p></details>`),mid=Math.ceil(qs.length/2);f.innerHTML=`<div>${qs.slice(0,mid).join('')}</div><div>${qs.slice(mid).join('')}</div>`;hydrateIcons(f);
 /* описание с сайта делится на две части: из чего сделана — в характеристиках, чем отличается — у цены */
 const cut=sz.about.indexOf('. ')+1;$('#aboutText').textContent=med?'':sz.about.slice(0,cut);$('#dif').textContent=med?'Подушка мягко прилегает к телу и распределяет нагрузку.':sz.about.slice(cut+1);
 $('#legal').textContent=med?'Медицинское изделие. Регистрационное удостоверение № РЗН 2024/24297 от 23.12.2024. Противопоказание – индивидуальная непереносимость компонентов изделия, возможны аллергические реакции. Перед применением ознакомьтесь с инструкцией и проконсультируйтесь со специалистом.':'Бытовое изделие, не является медицинским изделием. Не используйте при индивидуальной непереносимости материалов. Если у вас есть заболевание, перед применением проконсультируйтесь со специалистом.';
 const maker=['Производитель','ООО НПО «ТехПродЗдрав», Россия'],filler=['Наполнитель','Полые стеклянные микросферы и диоксид кремния (Ковелос®)'];
 const wide=new Set(['Наполнитель',med?'Наименование':sz.fills?'':'Производитель']);/* ровно две строки по 4 колонки */
 $('#specList').innerHTML=(med?[['Наименование','Подушка для реабилитации и лечения с противопролежневым эффектом по ТУ 32.50.50-033-17968585-2022'],['Исполнение',(sz.k==='40160'?'Трёхмодульная, размер 160×40 см':'Одномодульная, размер '+sz.n+' см')],['Регистрационное удостоверение','№ РЗН 2024/24297 от 23.12.2024'],filler,['Комплект','Подушка и защитный чехол, инструкция по применению'],maker]
  :[['Размер',sz.n+' см'+(sz.k==='5070'?' – подходит под стандартную наволочку':'')],...(sz.fills?[['Наполнение',sz.fills[fl].v]]:[]),filler,['Комплект','Подушка и съёмный чехол'],maker,['Срок службы','Не менее 5 лет'],['Гарантия','1 год']]).map(([k,v])=>`<div${wide.has(k)?' class="w2"':''}><dt>${k}</dt><dd>${v}</dd></div>`).join('');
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
function place(){const h=hdrH(),b=document.body.style,t=hero.getBoundingClientRect().top+scrollY;b.setProperty('--gs',Math.round(t)+'px');b.setProperty('--ph',Math.round(t+hero.offsetHeight)+'px');document.documentElement.style.setProperty('--vw',document.documentElement.clientWidth+'px');document.documentElement.style.setProperty('--hh',h+'px');document.documentElement.style.setProperty('--bt',topBar.offsetHeight+'px');quick();}
const upd=()=>{tick=false;const y=scrollY;if(Math.abs(y-last)>=6||hdrFixed()&&hdr.classList.contains('hid')){hdr.classList.toggle('hid',!hdrFixed()&&(y>last||performance.now()<lock)&&y>hdr.offsetHeight);last=y;place();}hdr.classList.toggle('lift',y>0);quick();};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});addEventListener('resize',place);new ResizeObserver(place).observe(buy);
/* Section_Nav_Component: меню разделов. Всё открыто, меню ведёт к разделу; от 768 px держится под плашкой с ценой до конца страницы и срастается с ней. Активный — тот, что сейчас под меню */
const links=$$('a',nav),secs=links.map(a=>$(a.getAttribute('href')));let onSec=0;
/* пока едем к разделу, шапка не возвращается: длинный переход идёт дольше секунды; первые 0,4 с окончания не считаем — это хвост прошлой прокрутки */
addEventListener('scrollend',()=>{if(lock&&lock-performance.now()<3600){last=scrollY;lock=0;}});
const toSec=s=>{lock=performance.now()+4000;if(!hdrFixed()){hdr.classList.add('hid');place();}/* сразу к высоте закреплённой полосы, иначе промах на разницу шапок */s.scrollIntoView({behavior:calm()});s.tabIndex=-1;s.focus({preventScroll:true});};
const spy=()=>{const y=innerHeight*.4;let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<=y)k=i;});if(k===onSec)return;links[onSec].removeAttribute('aria-current');links[onSec=k].setAttribute('aria-current','true');
 const a=links[k];nav.scrollTo({left:a.offsetLeft-(nav.clientWidth-a.offsetWidth)/2,behavior:calm()});};
/* адрес страницы хранит размер (#32), поэтому переходы к разделам его не меняют */
document.addEventListener('click',e=>{const a=e.target.closest('.pd-nav a,.buy-rate');if(a){e.preventDefault();toSec($(a.getAttribute('href')));}});
addEventListener('scroll',spy,{passive:true});
/* документ или видео поверх страницы */
const dlg=$('#dlg'),box=$('div',dlg);
document.addEventListener('click',e=>{const d=e.target.closest('[data-doc]'),v=e.target.closest('[data-video]');if(!d&&!v)return;if(v&&window.NO_EMBED)return;/* просмотр на claude.ai не пускает чужое видео внутрь — открываем ссылкой */e.preventDefault();
 box.innerHTML=d?`<img src="img/doc-${d.dataset.doc}.webp" alt="${d.textContent}">`:`<iframe src="https://player.vimeo.com/video/${v.dataset.video}?autoplay=1" title="Видеообзор" allow="autoplay; fullscreen" allowfullscreen></iframe>`;if(!dlg.open)dlg.showModal();});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('button'))dlg.close();});dlg.addEventListener('close',()=>box.innerHTML='');

/* ленты (отзывы, документы): начинаются в колонке и уходят вправо до края экрана; стрелки — на компьютере */
$$('.rb').forEach(r=>{const [p,n]=$$('.rb-nav button',r.closest('.pd-s')),st=()=>{const m=r.scrollWidth-r.clientWidth;p.parentNode.hidden=r.lastElementChild.getBoundingClientRect().right-r.firstElementChild.getBoundingClientRect().left<=r.clientWidth-parseFloat(getComputedStyle(r).paddingRight)+4;p.disabled=r.scrollLeft<4;n.disabled=r.scrollLeft>m-4;},go=d=>r.scrollBy({left:d*(r.children[1].offsetLeft-r.children[0].offsetLeft),behavior:calm()});
 p.onclick=()=>go(-1);n.onclick=()=>go(1);r.addEventListener('scroll',st,{passive:true});new ResizeObserver(st).observe(r);});
/* отзыв: 4 строки, дальше «…» и «Подробнее» — весь текст в окне */
const revs=$$('.pd-rev'),clampRev=()=>revs.forEach(r=>{const p=$('p',r);$('.rv-more',r).hidden=p.scrollHeight<=p.clientHeight+2;});
new ResizeObserver(clampRev).observe($('.pd-revs'));if(document.fonts)document.fonts.ready.then(clampRev);
revs.forEach(r=>$('.rv-more',r).addEventListener('click',()=>{const a=$('a',r);box.innerHTML=`<div class="dlg-t"><h2>Отзыв</h2><p>${$('p',r).textContent}</p><span>${$('span',r).textContent}</span><a class="btn btn-primary" href="${a.href}" target="_blank" rel="noopener" data-video="${a.dataset.video}"><i data-icon="play"></i>Смотреть видео</a></div>`;hydrateIcons(box);dlg.showModal();}));

const call=$('#call');call.innerHTML=callBlockHTML();call.firstElementChild.classList.add('strip');
const more=$('#more');more.innerHTML=[2200,1479,6884,6878].map(id=>PRODUCTS.find(p=>p.id===id)).map(p=>productCardHTML(p)).join('');
/* телефон: по две в ряд */
const moreM=matchMedia('(max-width:767px)'),dense=()=>$$('.pcard',more).forEach(c=>c.classList.toggle('m',moreM.matches));dense();moreM.addEventListener('change',dense);
initProductCards(more);hydrateIcons(document);$$('.pcard',more).forEach(photoArrows);
if(!location.hash)save();sync();upd();
if(document.fonts)document.fonts.ready.then(place);
}
