/* Страница товара: один движок на все товары. Данные — items.js (ITEMS), цены и размеры — каталог; товар, размер, комплект и версия стоят в адресе (#poyas-120x14, #32-soft, #maska-med).
   Нет данных для блока — блок и его пункт в меню скрываются. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';
/* иконки Lucide 0.468.0 */
Object.assign(ICONS,{help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 hand:'<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
 droplet:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
 wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
 truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
 undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/>'});
/* рейтинг — как на npotpz.ru 29.12: у всех товаров 5.0. Настоящие оценки даст заказчик — поменять здесь; число отзывов — в items.js */
const RATE='5,0';
/* состояние: товар, размер (−1 — ещё не выбран), комплект, версия. Медицинская версия — та же страница: меняются название, пометка, характеристики; «назад» в браузере возвращает обычную */
let it=ITEMS[0],si=0,fl=0,med=false,sz;
/* цена у размеров одна — размер заранее не выбираем, иначе легко купить не свой; разная — сразу самый дешёвый */
const start=t=>t.sizes.length>1&&t.sizes.every(s=>s.price===t.sizes[0].price)?-1:0;
const setSize=i=>{si=i;sz=i<0?{...it.sizes[0],k:'',n:'',raw:''}:it.sizes[i];};
const many=()=>it.sizes.length>1;
const pid=()=>med?it.med.id||sz.med:it.ids?it.ids[sz.k]:it.id;
const cartKey=()=>[pid(),med||it.ids?'':sz.raw,!med&&sz.fills?sz.fills[fl].n:''].join('|');
const nm=()=>med?it.med.name:it.name;
/* все адреса страницы: «товар-размер-комплект» */
const addr=(t,i,f,m)=>[t.h,i<0||t.sizes.length<2?'':t.sizes[i].k].filter(Boolean).join('-')+(m?'-med':i>=0&&t.sizes[i].fills?t.sizes[i].fills[f].k:'');
const ROUTES={};
ITEMS.forEach(t=>[...(start(t)<0?[-1]:[]),...t.sizes.keys()].forEach(i=>{const s=t.sizes[i]||{};(s.fills||[0]).forEach((x,f)=>ROUTES[addr(t,i,f,false)]=[t,i,f,false]);if(t.med&&(i<0||s.med))ROUTES[addr(t,i,0,true)]=[t,i,0,true];if(t.h)ROUTES[t.h]??=[t,start(t),0,false];}));
/* синяя рамка фокуса — только когда выбирают с клавиатуры */
addEventListener('keydown',e=>/^(Tab|Arrow|Home|End)/.test(e.key)&&document.body.classList.add('kbd'),true);addEventListener('pointerdown',()=>document.body.classList.remove('kbd'),true);
const hash=()=>{const r=ROUTES[decodeURIComponent(location.hash.slice(1))];if(!r)return false;it=r[0];setSize(r[1]);fl=r[2];med=r[3];return true;};
if(!hash())setSize(start(it));
const cur=()=>sz.fills?sz.fills[fl]:sz,key=()=>addr(it,si,fl,med);

/* размер и наполнение — Option_Group_Component (catalog/variants.js). У медицинской версии только те размеры, что выпускаются */
const pick=f=>v=>{f(v);save();sync();};
const oS={name:'size',title:'',help:'Выберите размер',row:true,pick:pick(v=>{setSize(v);fl=0;})};
const drawS=optionGroup($('#sizeBox'),oS);
const drawF=optionGroup($('#fillBox'),{name:'fill',title:'Комплект',help:'Чем отличаются комплекты',pick:pick(v=>fl=v)});
const drawOpts=()=>{$('#sizeBox').hidden=!many();if(many())drawS(it.sizes.map((s,v)=>({v,n:s.n,price:v===si&&!med?cur().price:s.price,med:s.med})).filter(x=>!med||x.med),si);
 $('#fillBox').hidden=!sz.fills||med;if(sz.fills)drawF(sz.fills.map((f,v)=>({...f,v})),fl);};

const stars=`<span class="stars" role="img" aria-label="Оценка ${RATE} из 5">${'<i data-icon="star"></i>'.repeat(5)}</span>`,show=(s,on)=>{$(s).hidden=!on;return on;};
/* всё, что зависит от товара, но не от размера; пустые блоки скрываются вместе с пунктом меню */
let mounted=null;
function mount(){if(mounted===it)return;mounted=it;const t=it;
 oS.title=t.sizeTitle||'Размер';oS.items=null;shown='';
 const ic=x=>x.body?`<i class="ico bi"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${BODY_ICONS[x.body]}</svg></i>`:`<i data-icon="${x.icon}"></i>`;
 if(show('#use',t.uses)){const im=t.uses[0][2].img;$('#useBox').innerHTML=im?`<div class="pd-use">${t.uses.map(([h,x,g])=>`<figure><img src="${g.img}" alt="" width="1600" height="900" loading="lazy"><figcaption><h3>${h}</h3><p>${x}</p></figcaption></figure>`).join('')}</div>`:`<ul class="g4 facts${t.uses.length===2?' two':''}">${t.uses.map(([h,x,g])=>`<li class="plate">${ic(g)}<b>${h}</b><p>${x}</p></li>`).join('')}</ul>`;}
 const rated=t.rate!=null,n=t.rate?t.rate+' отзывов':'';
 if(show('#rate',rated))$('#rate').innerHTML=stars+`<b>${RATE}</b><span>${n||'Отзывы'}</span>`;
 if(show('#reviews',rated&&t.revs)){$('#revAll').href='https://npotpz.ru/reviews-cat/'+(t.revAll?t.revAll+'/':'');
  $('#revBox').dataset.n=t.revs.length;
  $('#revBox').innerHTML=`<div class="rv-score"><b>${RATE}</b>${stars}<p>${n?n+' '+t.about:'Средняя оценка'}</p></div>`+t.revs.map(([v,x,g={}])=>`<article class="pd-rev"><a href="https://player.vimeo.com/video/${v}" target="_blank" rel="noopener" data-video="${v}" aria-label="Смотреть видео"><img src="${g.img||`img/rv-${v}.webp`}" alt="" loading="lazy"${g.pos?` style="object-position:${g.pos}"`:''}><i data-icon="play"></i></a><p>${x}</p><button class="btn btn-secondary m rv-more" type="button">Подробнее</button></article>`).join('');}
 show('#how',t.tech);
 if(show('#docs',t.docs)){const l=show('#labBox',t.labs);$('#docHead').classList.toggle('sub',!!l);$('#navDocs').textContent=l?'Испытания и документы':'Документы';
  $('#docList').innerHTML=t.docs.map(i=>`<button type="button" data-doc="${i}"><img src="img/doc-${i}.webp" alt="" loading="lazy"><span>${DOCS[i]}</span></button>`).join('');}
 $$('a',bt).forEach(a=>a.hidden=$(a.getAttribute('href')).hidden);
 goods(more,t.more);hydrateIcons(document);}

const sc=$('#sc'),th=$('#th');let shown='',ph=0;
/* фото, их порядок и вид — как на сайте, файлы не менять */
const gallery=()=>{const k=it.ids?it.h+sz.k:it.h;if(shown===k&&sc.children.length)return;shown=k;const p=it.p,n=(it.ids?sz.photos:it.photos)||(it.ids?6:p.photos),src=i=>photo(i+1);
 const alt=i=>it.alt?it.alt[i]:it.title+(i?', фото '+(i+1):'');
 sc.innerHTML=Array.from({length:n},(_,i)=>`<img src="${src(i)}" alt="${alt(i)}" width="900" height="1200"${i?' loading="lazy"':''}>`).join('');sc.scrollLeft=0;
 th.innerHTML=Array.from({length:n},(_,i)=>`<button type="button" aria-label="Фото ${i+1}: ${alt(i)}"${i?'':' aria-current="true"'}><img src="${src(i)}" alt=""></button>`).join('');
 $('#dots').innerHTML=Array.from({length:n},(_,i)=>`<i${i?'':' class="on"'}></i>`).join('');
 $('.pg-main').classList.toggle('one',n<2);ph=0;};
/* фото подушки лежат по размерам, остальных товаров — в каталоге */
const photo=i=>it.ids?`img/${sz.k}-${i}.webp`:`${it.p.base}${it.id}-${i}.webp`;
$('.pg-main').insertAdjacentHTML('beforeend','<button class="pc-nav l" type="button" aria-label="Предыдущее фото"><i data-icon="chevron-left"></i></button><button class="pc-nav r" type="button" aria-label="Следующее фото"><i data-icon="chevron-right"></i></button>');
const [pl,pr]=$$('.pg-main .pc-nav');
/* стрелки всегда обе, листают по кругу; видны при наведении (product.css) */
const go=i=>{const n=sc.children.length;sc.scrollTo({left:(i+n)%n*sc.clientWidth,behavior:i<0||i>=n?'auto':calm()});};
pl.onclick=()=>go(ph-1);pr.onclick=()=>go(ph+1);
th.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...th.children].indexOf(b));});
sc.addEventListener('scroll',()=>{const i=Math.round(sc.scrollLeft/sc.clientWidth);if(i===ph)return;ph=i;[...$('#dots').children].forEach((d,k)=>d.classList.toggle('on',k===i));[...th.children].forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));const t=th.children[i];if(th.scrollWidth>th.clientWidth&&t)th.scrollTo({left:t.offsetLeft-(th.clientWidth-t.offsetWidth)/2,behavior:calm()});},{passive:true});
sc.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();go(ph+d);}});

const hdrH=()=>hdr.classList.contains('hid')?56:hdr.offsetHeight; /* 56 = --pin */
/* быстрая покупка при прокрутке: сверху Buy_Top (на компьютере с кнопками); на планшете и телефоне Buy_Bar всегда внизу экрана. «В корзине» — во всех местах сразу */
$('#buyBar').outerHTML=buyBarHTML(0,'<i data-icon="phone"></i><span>Заказать звонок</span>').replace('data-c="Buy_Bar_Component">','data-c="Buy_Bar_Component"><button class="bb-p" type="button"><img alt=""><span class="bb-n"></span><b></b><span class="bb-s"></span></button>');
const bt=$('#btNav'),acts=$$('.pp-act'),mini=$('#mini'),topBar=$('#buyTop');
/* размер не выбран — показываем, где выбрать */
const sized=()=>{if(si>=0)return true;const b=$('#sizeBox');$('#sizeErr').textContent='Сначала выберите размер';const r=b.getBoundingClientRect();if(r.top<hdrH()+12||r.bottom>innerHeight-100)scrollTo({top:r.top+scrollY-hdrH()-40,behavior:calm()});($('input',b)||$('.og-s',b)).focus({preventScroll:true});return false;};
const drawCart=()=>acts.forEach(a=>{a.innerHTML=pcBuyHTML(Cart.has(cartKey())?1:0);hydrateIcons(a);});
document.addEventListener('cart-change',drawCart);
acts.forEach(a=>a.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!sized())return;Cart.set(cartKey(),!Cart.has(cartKey()));a.querySelector('.btn').focus({preventScroll:true});}));
const note=()=>si<0?'Нужен размер':many()?sz.n+it.unit:'',oldP=()=>!med&&it.p.old&&cur().price===it.p.price?it.p.old:0;
const drawMini=()=>{const n=nm(),pr=cur().price;$('.bb-p b').textContent=fmtPrice(pr);$('.bb-p b').classList.toggle('sale',!!oldP());$('.bb-s').textContent=note();$('.bb-n').textContent=n;$('.bb-p img').src=photo(1);$('.bb-p').setAttribute('aria-label',[n,fmtPrice(pr),note(),'вернуться к выбору'].filter(Boolean).join(', '));mini.innerHTML=miniProductHTML({img:photo(1),name:n,price:pr,old:oldP(),note:note()}).replace(' off"','"').replace(' aria-hidden="true"','').replace('Наверх, к фото',n+', вернуться наверх');};
/* нажатие на мини-карточку — назад к выбору размера */
const toBuy=()=>scrollTo({top:innerWidth<768?buy.getBoundingClientRect().top+scrollY-hdr.offsetHeight-12:0,behavior:calm()});
mini.addEventListener('click',toBuy);$('.bb-p').addEventListener('click',toBuy);
mini.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mini.click();}});
/* купить можно всегда. Телефон и планшет — нижняя панель с товаром и кнопками. Компьютер: «В корзину» ушла под шапку — сверху плашка, сразу в одном виде: разделы слева, весь товар справа. Меню страницы в этот момент прячется — оно переехало в плашку */
const center=n=>{const a=$('[aria-current]',n);n.scrollTo({left:a.offsetLeft-(n.clientWidth-a.offsetWidth)/2,behavior:calm()});};
const quick=()=>{const k=$('.buy-btns'),on=(k.offsetHeight?k.firstElementChild:$('.buy-price')).getBoundingClientRect().bottom<=hdrH();
 if(on===!topBar.classList.contains('off'))return;topBar.classList.toggle('off',!on);if(on)center(bt);};

function sync(){mount();
 const c=cur(),M=med?it.med:it,old=oldP();
 $('#name').textContent=nm()+(med&&M.full?M.full(sz):'');$('#medTag').hidden=!med;$('#crumb').textContent=nm();document.title=med?M.name+' Артрейд':it.title;
 $('#price').textContent=fmtPrice(c.price);$('#price').classList.toggle('sale',!!old);$('#old').hidden=!old;$('#old').innerHTML=old?'<span class="sr">Старая цена </span>'+fmtPrice(old):'';$('#sizeErr').textContent='';drawOpts();
 /* переход между версиями: только там, где пара подтверждена (то же изделие, та же цена) */
 const a=$('#med'),has=it.med&&(it.med.id||c.med);$('#medRow').hidden=!med&&!has;$('#medHint').hidden=med;$('#medRow').classList.toggle('back',med);a.href='#'+addr(it,si,0,!med);a.classList.toggle('back',med);
 a.innerHTML=med?'<i data-icon="chevron-left"></i>Вернуться к обычной версии':'<i data-icon="shield"></i>Есть медицинская версия';hydrateIcons(a);
 $('#useText').textContent=typeof M.use==='function'?M.use(sz):M.use;
 const faq=typeof M.faq==='function'?M.faq(sz):M.faq;
 const f=$('#faqList'),qs=[...faq,...(M.how?[['Как использовать?',M.how]]:[]),...(M.care?[['Как ухаживать?',M.care]]:[]),...(it.stiff?[['Что делать, если изделие затвердело?','Не стряхивайте изделие! Изделие во время транспортировки может затвердеть, стать «пластилиновым». Положите изделие на 40 минут на теплую поверхность и оно станет пригодным к использованию.']]:[])].map(([q,a],i)=>`<details${i?'':' open'}><summary>${q}<i data-icon="chevron-down"></i></summary><p>${a}</p></details>`);f.innerHTML=qs.join('');hydrateIcons(f);
 const rows=M.rows(sz,sz.fills&&sz.fills[fl]);
 const sl=$('#specList');sl.innerHTML=rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
 gallery();drawCart();drawMini();place();Viewed.add(pid());drawSeen();}
/* Hint_Component: «?» и короткая подсказка. Мышь — наведение, палец и клавиатура — нажатие; закрывают повторное нажатие, нажатие мимо и Esc */
const hintOff=()=>$$('.hint.on').forEach(h=>{h.classList.remove('on');$('button',h).setAttribute('aria-expanded','false');});
document.addEventListener('click',e=>{const b=e.target.closest('.hint button'),h=b&&b.parentNode,was=h&&h.classList.contains('on');if(!b&&e.target.closest('.hint'))return;hintOff();if(h&&!was){h.classList.add('on');b.setAttribute('aria-expanded','true');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hintOff();});
const save=()=>history.replaceState(null,'','#'+key());
/* переход «обычная ↔ медицинская» — новая запись в истории, страница остаётся на месте */
$('#med').addEventListener('click',e=>{e.preventDefault();history.pushState(null,'',e.currentTarget.getAttribute('href'));hash();sync();$('#name').tabIndex=-1;$('#name').focus({preventScroll:true});const y=buy.getBoundingClientRect().top;if(y<0)scrollBy({top:y-hdr.offsetHeight-12,behavior:calm()});});
/* другой товар из ленты или адреса — как новая страница: с самого верха */
const route=()=>{const was=it;if(!hash())return;sync();if(it!==was){scrollTo(0,0);onSec=0;links.forEach((a,i)=>i?a.removeAttribute('aria-current'):a.setAttribute('aria-current','true'));}};
addEventListener('hashchange',route);addEventListener('popstate',route);

/* шапка: вниз — остаётся полоса с номером (--pin), вверх — возвращается целиком. */
const hdr=$('.hdr'),buy=$('#buy');let last=scrollY,tick=false,lock=0;
/* фон как в каталоге: градиент уходит в белый по высоте первого блока */
const hero=$('.pd-hero');
function place(){const h=hdrH(),b=document.body.style,t=hero.getBoundingClientRect().top+scrollY;b.setProperty('--gs',Math.round(t)+'px');b.setProperty('--ph',Math.round(t+hero.offsetHeight)+'px');document.documentElement.style.setProperty('--vw',document.documentElement.clientWidth+'px');document.documentElement.style.setProperty('--hh',h+'px');document.documentElement.style.setProperty('--bt',topBar.offsetHeight+'px');quick();}
const upd=()=>{tick=false;const y=scrollY;if(Math.abs(y-last)>=6||hdrFixed()&&hdr.classList.contains('hid')){hdr.classList.toggle('hid',!hdrFixed()&&(y>last||performance.now()<lock)&&y>hdr.offsetHeight);last=y;place();}hdr.classList.toggle('lift',y>0);quick();};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});addEventListener('resize',place);new ResizeObserver(place).observe(buy);
/* Section_Nav_Component: меню разделов. Всё открыто, меню ведёт к разделу; от 768 px держится под плашкой с ценой до конца страницы и срастается с ней. Активный — тот, что сейчас под меню */
const links=$$('a',bt),secs=links.map(a=>$(a.getAttribute('href')));let onSec=0;
/* пока едем к разделу, шапка не возвращается: длинный переход идёт дольше секунды; первые 0,4 с окончания не считаем — это хвост прошлой прокрутки */
addEventListener('scrollend',()=>{if(lock&&lock-performance.now()<3600){last=scrollY;lock=0;}});
const toSec=s=>{lock=performance.now()+4000;if(!hdrFixed()){hdr.classList.add('hid');place();}/* сразу к высоте закреплённой полосы, иначе промах на разницу шапок */s.scrollIntoView({behavior:calm()});s.tabIndex=-1;s.focus({preventScroll:true});};
const spy=()=>{const y=innerHeight*.4;let k=0;secs.forEach((s,i)=>{if(!s.hidden&&s.getBoundingClientRect().top<=y)k=i;});if(k===onSec)return;links[onSec].removeAttribute('aria-current');links[k].setAttribute('aria-current','true');onSec=k;center(bt);};
/* адрес страницы хранит размер (#32), поэтому переходы к разделам его не меняют */
document.addEventListener('click',e=>{const a=e.target.closest('.bt-nav a,.buy-rate');if(a){e.preventDefault();toSec($(a.getAttribute('href')));}});
addEventListener('scroll',spy,{passive:true});
/* документ или видео поверх страницы */
const dlg=$('#dlg'),box=$('div',dlg);
document.addEventListener('click',e=>{const d=e.target.closest('[data-doc]'),v=e.target.closest('[data-video]');if(!d&&!v)return;if(v&&window.NO_EMBED)return;/* просмотр на claude.ai не пускает чужое видео внутрь — открываем ссылкой */e.preventDefault();
 box.innerHTML=d?`<img src="img/doc-${d.dataset.doc}.webp" alt="${d.textContent}">`:`<iframe src="https://player.vimeo.com/video/${v.dataset.video}?autoplay=1" title="Видеообзор" allow="autoplay; fullscreen" allowfullscreen></iframe>`;if(!dlg.open)dlg.showModal();});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('button'))dlg.close();});dlg.addEventListener('close',()=>box.innerHTML='');

/* ленты (документы, «С этим покупают», «Недавно смотрели»): начинаются по сетке и уходят вправо до края экрана; стрелки — от 768 px */
const ribbons=()=>$$('.rb').forEach(r=>{const [p,n]=$$('.rb-nav button',r.closest('section')),st=()=>{if(!r.children.length)return;const m=r.scrollWidth-r.clientWidth;p.parentNode.hidden=r.lastElementChild.getBoundingClientRect().right-r.firstElementChild.getBoundingClientRect().left<=r.clientWidth-parseFloat(getComputedStyle(r).paddingRight)+4;p.disabled=r.scrollLeft<4;n.disabled=r.scrollLeft>m-4;},go=d=>r.scrollBy({left:d*(r.children[1].offsetLeft-r.children[0].offsetLeft),behavior:calm()});
 p.onclick=()=>go(-1);n.onclick=()=>go(1);r.addEventListener('scroll',st,{passive:true});new ResizeObserver(st).observe(r);});
/* отзыв: 4 строки, «Подробнее» — весь текст в окне */
$('#revBox').addEventListener('click',e=>{const b=e.target.closest('.rv-more');if(!b)return;const r=b.parentNode,a=$('a',r);box.innerHTML=`<div class="dlg-t"><h2>Отзыв</h2><p>${$('p',r).textContent}</p><a class="btn btn-primary" href="${a.href}" target="_blank" rel="noopener" data-video="${a.dataset.video}"><i data-icon="play"></i>Смотреть видео</a></div>`;hydrateIcons(box);dlg.showModal();});

const call=$('#call');call.innerHTML=callBlockHTML();call.firstElementChild.classList.add('strip');
/* ленты товаров — одна логика: карточки каталога, прокрутка вбок. Телефон: карточка размера M */
const more=$('#more'),seen=$('#seen'),moreM=matchMedia('(max-width:767px)'),dense=()=>$$('.rb-goods .pcard').forEach(c=>c.classList.toggle('m',moreM.matches));moreM.addEventListener('change',dense);
const goods=(box,ids)=>{const k=ids.join();if(box.dataset.k===k)return;box.dataset.k=k;box.innerHTML=ids.filter(id=>PRODUCTS.some(p=>p.id===id)).map(id=>productCardHTML(PRODUCTS.find(p=>p.id===id))).join('');box.scrollLeft=0;dense();hydrateIcons(box);$$('.pcard',box).forEach(photoArrows);box.dispatchEvent(new Event('scroll'));document.dispatchEvent(new CustomEvent('cart-change',{detail:{key:'',on:false,count:Cart.count}}));};
[more,seen].forEach(initProductCards);ribbons();
/* «Недавно смотрели» — Viewed (shell.js), без открытого сейчас товара. SEEN_DEMO — ПРИМЕР: дополняет историю до 8, чтобы блок был виден при первом заходе. Перед запуском очистить: пустой блок скрывается сам */
const SEEN_DEMO=[211,6875,1476,6877,201,217,1590,231];
function drawSeen(){const now=pid(),l=Viewed.list.filter(id=>id!==now);SEEN_DEMO.forEach(id=>{if(l.length<8&&!l.includes(id))l.push(id);});$('#seenBox').hidden=!l.length;goods(seen,l.slice(0,12));}
if(!location.hash)save();sync();upd();
if(document.fonts)document.fonts.ready.then(place);
}
