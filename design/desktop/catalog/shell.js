/* Общее для всех страниц компьютера: шапка с меню «Каталог», боковое меню, ширина окна, стрелки на фото, короткие подписи фильтров.
   В каталоге (есть fst) пункт меню фильтрует страницу, на остальных ведёт в каталог с этим фильтром: CATALOG_URL#группа:значение. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const CAT=typeof fst!=='undefined',CATALOG_URL=window.CATALOG_URL||'#';
/* короткие подписи: заголовок группы уже говорит «Назначение», поэтому без «Боли в…»; полная формулировка — в подсказке. Всё в одну строку */
const SHORT={purpose:{varicose:'Варикоз и отёки',joints:'Суставы',spine:'Спина и шея',stroke:'После инсульта',bedsores:'Пролежни',insomnia:'Сон и стресс',hyper:'Давление',headache:'Головная боль'},
 type:{wrap:'Повязки',pillow:'Подушки',mattress:'Матрасы',shoes:'Обувь',hats:'Шапки и маски',vests:'Жилеты и шорты',capsules:'Капсулы',covers:'Чехлы',pets:'Для животных'},
 category:{med:'Медицинские',sleep:'Сон',head:'Голова',neckback:'Шея и спина',arms:'Руки',legs:'Ноги',pelvis:'Малый таз',lumbar:'Поясница',feet:'Стопы',neck:'Шея'}};
const label=window.filterLabel=(k,id)=>SHORT[k]?.[id]||(k==='zone'?FILTER_CARDS:FILTER_GROUPS[k].opts).find(o=>o[0]===id)[1];
/* ширина окна без полосы прокрутки: иначе на Windows рабочая область теряет 15 px */
const root=document.documentElement,vw=()=>root.style.setProperty('--g-vw',root.clientWidth+'px');vw();new ResizeObserver(vw).observe(root);
/* компьютер и ноутбук: шапка при прокрутке всегда на месте целиком; до 1000 px остаётся строка с номером */
window.hdrFixed=()=>matchMedia('(min-width:1000px)').matches;
/* стрелки на фото: для мыши, видны при наведении; всегда обе, листают по кругу (с последнего — на первое) */
window.photoArrows=c=>{if(c.querySelector('.pc-nav')||$$('.pc-sl',c).length<2)return;const g=$('.pc-gal',c);
 $('.pc-photo',c).insertAdjacentHTML('beforeend','<button class="pc-nav l w" type="button" aria-label="Предыдущее фото"><i data-icon="chevron-left"></i></button><button class="pc-nav r w" type="button" aria-label="Следующее фото"><i data-icon="chevron-right"></i></button>');
 hydrateIcons($('.pc-photo',c));const[l,r]=$$('.pc-nav',c),go=d=>{const n=g.children.length,i=Math.round(g.scrollLeft/g.clientWidth)+d;g.scrollTo({left:(i+n)%n*g.clientWidth,behavior:i<0||i>=n?'auto':'smooth'});};
 l.onclick=()=>go(-1);r.onclick=()=>go(1);};
/* рисунок варианта: подушка сбоку, высота и число микросфер — по наполнению (доля 0…1). Разница видна без текста, на телефоне так же */
window.fillIcon=v=>{const hi=v>.6,rows=hi?[10,17,24]:[23];
 return`<svg class="op-i" viewBox="0 0 48 34" width="48" height="34" aria-hidden="true"><path d="${hi?'M4 5Q24 0 44 5Q40 17 44 29Q24 34 4 29Q8 17 4 5Z':'M4 17Q24 12 44 17Q41 23 44 29Q24 34 4 29Q7 23 4 17Z'}" fill="#fff" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>${rows.map(y=>[14,24,34].map(x=>`<circle cx="${x}" cy="${y}" r="2.500" fill="currentColor" opacity=".4"/>`).join('')).join('')}</svg>`;};
/* «Недавно смотрели»: id товаров, последний — первым; хранится в браузере. Запоминаем открытую страницу товара (product.js) и нажатие на карточку */
window.Viewed={get list(){try{return(JSON.parse(localStorage.getItem('artraid-viewed'))||[]).filter(id=>PRODUCTS.some(p=>p.id===id));}catch(e){return[];}},
 add(id){if(!id)return;const l=[id,...this.list.filter(x=>x!==id)].slice(0,13);try{localStorage.setItem('artraid-viewed',JSON.stringify(l));}catch(e){}}};
document.addEventListener('click',e=>{const a=e.target.closest?.('.pcard[data-id] .pc-name');if(a)Viewed.add(+a.closest('.pcard').dataset.id);},true);
/* шапка до 1000 px: «Каталог» открывается нажатием, бургер — меню на весь экран под шапкой */
{const sub=$('.dh-sub'),cat=$('.dh-cat'),burger=$('.burger'),menu=$('.dm'),touch=matchMedia('(max-width:999px),(hover:none)');
 const openCat=v=>{sub.classList.toggle('open',v);cat.setAttribute('aria-expanded',v);};
 /* боковое меню: <dialog> сам держит фокус внутри, закрывается по Esc и возвращает фокус на кнопку */
 const openMenu=v=>{if(v===menu.open)return;if(v){openCat(false);menu.showModal();menu.scrollTop=0;}else menu.close();root.style.overflow=v?'hidden':'';burger.setAttribute('aria-expanded',v);};
 cat.addEventListener('click',e=>{if(touch.matches){e.preventDefault();sub.classList.remove('shut');openCat(!sub.classList.contains('open'));}});
 burger.addEventListener('click',()=>openMenu(true));
 menu.addEventListener('close',()=>{root.style.overflow='';burger.setAttribute('aria-expanded',false);});
 menu.addEventListener('click',e=>{if(e.target===menu){const r=menu.getBoundingClientRect();if(e.clientX<r.left)openMenu(false);}else if(e.target.closest('a,.dm-x,[data-callback]'))openMenu(false);});
 /* меню «Каталог» = фильтры страницы: те же группы, порядок и подписи (label). Нажатие показывает в каталоге только этот раздел */
 const pop=$('.dh-pop');
 pop.innerHTML=FILTER_KEYS.map(k=>`<div><b>${FILTER_GROUPS[k].title}</b>${FILTER_GROUPS[k].opts.map(([id,n])=>`<a href="${CAT?"#":CATALOG_URL+"#"+k+":"+id}" data-g="${k}:${id}" title="${n}">${label(k,id)}</a>`).join('')}</div>`).join('')+'<div class="dh-all"><a href="'+(CAT?"#":CATALOG_URL)+'" data-g="">Весь каталог</a></div>';
 const pick=g=>{const s={zone:[],purpose:[],category:[],type:[],med:false};if(g.includes(':')){const [k,id]=g.split(':');s[k]=[id];}return s;};
 pop.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(!CAT)return;e.preventDefault();fst.apply(pick(a.dataset.g));openCat(false);a.blur();sub.classList.add('shut');$('.catalog-sheet').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});
 sub.addEventListener('pointerleave',()=>sub.classList.remove('shut'));cat.addEventListener('focus',()=>sub.classList.remove('shut'));
 const mark=()=>pop.querySelectorAll('a').forEach(a=>{const g=a.dataset.g,[k,id]=g.split(':'),on=!!id&&fst.sel[k].includes(id);a.toggleAttribute('data-on',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');a.classList.toggle('off',!on&&!!g&&!fst.items.some(p=>matchProduct(p,pick(g))));});
 if(CAT){fst.on(mark);mark();const h=location.hash.slice(1).split(":");if(FILTER_GROUPS[h[0]]?.opts.some(o=>o[0]===h[1]))fst.apply(pick(h.join(":")));}
 document.addEventListener('click',e=>{if(!e.composedPath().includes(sub))openCat(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')openCat(false);});
 addEventListener('scroll',()=>{if(touch.matches)openCat(false);},{passive:true});
 matchMedia('(min-width:1000px)').addEventListener('change',()=>{openMenu(false);openCat(false);});}
/* закреплённый номер: насколько сдвинуть номер и MAX, чтобы MAX встал к правому краю сетки */
{const dh=$('.dh'),mx=$('.dh-max'),tx=()=>{const r=dh.offsetWidth-parseFloat(getComputedStyle(dh).paddingRight);dh.style.setProperty('--tx',r-mx.offsetLeft-mx.offsetWidth+'px');};tx();new ResizeObserver(tx).observe(dh);document.fonts?.ready.then(tx);}
document.addEventListener('touchstart',()=>{},{passive:true}); /* iOS: без этого не видно нажатого вида кнопок */
}
