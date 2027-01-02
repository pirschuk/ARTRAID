/* Variant_Picker_Component: выбор варианта по кнопке «В корзину» на карточке. Какое окно открыть, решают данные товара:
   · нет ни sizes, ни fills — окна нет, товар сразу в корзине (счётчик на карточке, product-card.js);
   · fills — «Выберите комплект»; · sizes — «Выберите размер»; · sizes, у размера третьим полем свои fills — «Выберите размер и комплект».
   sizes=[[название, цена, fills?]], fills=[[название, пояснение, цена]]; пояснение — чем отличается и кому подойдёт, 1–2 короткие фразы, можно пустое. Больше 10 вариантов — сверху поиск по ним.
   Варианты — от дешёвого к дорогому, сразу выбран самый дешёвый. Если цена у всех одна (обувь, пояс), не выбрано ничего: иначе легко получить не свой размер. Добавляет в Cart (cart.js); убрать — вторым нажатием на кнопку карточки.
   Cart.set может вернуть Promise<boolean> (корзина на сервере): окно закрывается после ответа true, при false остаётся открытым с сообщением.
   Фото — p.images[0], если есть, иначе p.base+id. Телефон — снизу, от 768 px — по центру. */
{
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const nice=s=>esc(s).replace(/(\d+) см [хx] (\d+) см/,'$1×$2 см').replace(/(\d)-(\d)/,'$1–$2').replace(/(\S)\(/,'$1 (');
document.body.insertAdjacentHTML('beforeend',`<dialog class="vp" data-c="Variant_Picker_Component" aria-labelledby="vpT"><form class="vp-in" method="dialog">
 <header class="vp-head"><h2 id="vpT"></h2><button class="btn btn-text ink m only" type="button" data-x aria-label="Закрыть"><i data-icon="close"></i></button></header>
 <div class="vp-body"><div class="vp-p"><img alt=""><div><span class="vp-n"></span><span class="vp-pr" aria-live="polite"></span></div></div><div class="vp-g"></div></div>
 <footer class="vp-foot"><p class="vp-err" role="alert"></p><div class="vp-act"></div></footer></form></dialog>`);
const d=document.querySelector('.vp'),$=s=>d.querySelector(s);$('.vp-act').innerHTML=pcBuyHTML(0);hydrateIcons(d);
let p,from,si,fi;
const fills=()=>p.sizes?p.sizes[si]?.[2]:p.fills;
/* наполнение спрашиваем и до выбора размера: берём первый размер, у которого оно есть */
const fillsShown=()=>fills()||(p.sizes&&si<0?p.sizes.find(s=>s[2])?.[2]:null);
const ready=()=>(!p.sizes||si>=0)&&(!fills()||fi>=0);
const key=()=>[p.id,p.sizes?.[si]?.[0]||'',fills()?.[fi]?.[0]||''].join('|');
const price=()=>fills()?fills()[fi][2]:p.sizes[si][1];
const op=(name,i,on,t,x,pr)=>`<label class="op${x?' row':''}"><input type="radio" name="${name}" value="${i}"${on?' checked':''}><b>${t}</b>${x?`<span>${x}</span>`:''}${pr?`<span class="vp-op">${fmtPrice(pr)}</span>`:''}</label>`;
/* самый дешёвый — первый (sortVariants в products.js) */
const cheap=(a,i)=>a&&a.some(x=>x[i]!==a[0][i])?0:-1;
const draw=()=>{
 const S=p.sizes,F=fillsShown(),same=S&&S.every(s=>s[1]===S[0][1]),two=S&&F,g=[];
 if(S)g.push(`<fieldset><legend${two?'':' class="sr"'}>Размер</legend><div class="vp-o${same||two?' s':''}" style="--k:${S.length===4&&S[0][0].length<8?4:S.length%2||S.length>4?3:2}">${S.map((s,i)=>op('vs',i,i===si,nice(s[0]),'',same||two?0:s[1])).join('')}</div></fieldset>`);
 if(F)g.push(`<fieldset><legend${two?'':' class="sr"'}>Комплект</legend><div class="vp-o">${F.map((f,i)=>op('vf',i,i===fi,esc(f[0]),esc(f[1]),two&&si<0?0:f[2])).join('')}</div></fieldset>`);
 $('.vp-g').innerHTML=g.join('');optFind($('.vp-g'));foot();};
const foot=()=>{const ok=ready(),flat=!fillsShown()&&p.sizes?.every(s=>s[1]===p.price),pr=ok?price():flat?p.price:0,old=p.old&&pr===p.price?p.old:0;
 $('.vp-pr').innerHTML=pr?`<b${old?' class="sale"':''}>${fmtPrice(pr)}</b>${old?`<s><span class="sr">Старая цена </span>${fmtPrice(old)}</s>`:''}`:'';};
window.openVariants=(x,btn)=>{p=x;from=btn;si=cheap(p.sizes,1);fi=cheap(fills(),2);
 const F=p.fills||p.sizes?.some(s=>s[2]);$('h2').textContent='Выберите '+(p.sizes?F?'размер и комплект':'размер':'комплект');
 $('img').src=p.images?.[0]||p.base+p.id+'-1.webp';$('.vp-n').textContent=p.name;$('.vp-err').textContent='';draw();
 d.showModal();$('.vp-body').scrollTop=0;document.documentElement.style.overflow='hidden';d.classList.remove('kbd');($('input:checked')||$('input')).focus({preventScroll:true});};
/* рамка фокуса — только при выборе с клавиатуры */
d.addEventListener('keydown',e=>/^(Tab|Arrow|Home|End)/.test(e.key)&&d.classList.add('kbd'));d.addEventListener('pointerdown',()=>d.classList.remove('kbd'));
d.addEventListener('close',()=>{document.documentElement.style.overflow='';(from.isConnected?from:document.querySelector(`.pcard[data-id="${p.id}"] .pc-act button`))?.focus({preventScroll:true});});
d.addEventListener('submit',e=>e.preventDefault());
d.addEventListener('change',e=>{const i=+e.target.value,n=e.target.name;if(n==='vs'){si=i;if(!fills()?.[fi])fi=cheap(fills(),2);}else fi=i;$('.vp-err').textContent='';draw();$(`[name=${n}][value="${i}"]`).focus({preventScroll:true});});
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))return d.close();
 const b=e.target.closest('.vp-act button');if(!b)return;
 if(!ready()){const s=p.sizes&&si<0,f=fillsShown()&&fi<0;$('.vp-err').textContent='Сначала выберите '+(s?f?'размер и комплект':'размер':'комплект');$(`[name=${s?'vs':'vf'}]`).focus();return;}
 const r=Cart.set(key(),true);if(!r?.then)return d.close();
 $('.vp-err').textContent='';b.disabled=true;r.then(ok=>{b.disabled=false;if(ok)d.close();else $('.vp-err').textContent='Не получилось добавить. Проверьте интернет и попробуйте ещё раз';});});
}
/* поиск по вариантам внутри окна: появляется, когда их больше 10 */
function optFind(box){const ops=[...box.querySelectorAll('.op')],old=box.parentNode.querySelector('.og-f');if(ops.length<=10){old?.remove();return;}
 const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[×x]/g,'х').replace(/\s+/g,' ');
 const f=old||Object.assign(document.createElement('label'),{className:'srch-f og-f',innerHTML:'<i data-icon="search"></i><input type="search" placeholder="Найти вариант" aria-label="Найти вариант" autocomplete="off">'});
 if(!old){box.before(f);hydrateIcons(f);f.after(Object.assign(document.createElement('p'),{className:'og-0',hidden:true,textContent:'Такого варианта нет. Попробуйте другое слово или позвоните нам.'}));}
 const run=()=>{const q=norm(f.querySelector('input').value).trim().split(' ');let n=0;ops.forEach(o=>n+=!(o.hidden=!q.every(w=>norm(o.textContent).includes(w))));f.nextElementSibling.hidden=!!n;};
 f.oninput=run;f.onchange=e=>e.stopPropagation();run();}
/* Option_Group_Component: выбор варианта на странице товара — одинаково для размера, наполнения, комплекта, чего угодно.
   items=[{v,n,text?,price?}]: n — короткое название (кнопка); text — 1–2 фразы «чем отличается и кому подойдёт», в панели; price — в панели.
   Компьютер (от 1000 px) — все варианты кнопками в одной строке; не поместились — строка листается вбок. Планшет и телефон — поле-селект: нажатие открывает ту же панель, выбор одним нажатием (o.ask — её заголовок). Вариант один — выбора нет (скрывает страница). Ссылка «Чем отличаются?» есть, если хоть у одного варианта заполнен text. o.table=[подписи двух колонок] и val у вариантов — вместо неё «Таблица размеров» (обувь).
   Панель Option_Panel_Component — то же окно, что у выбора в каталоге (.vp): телефон снизу, от 768 по центру. Выбор действует после «Выбрать». */
{
document.body.insertAdjacentHTML('beforeend',`<dialog class="vp og-p" data-c="Option_Panel_Component" aria-labelledby="ogT"><form class="vp-in" method="dialog">
 <header class="vp-head"><h2 id="ogT"></h2><button class="btn btn-text ink m only" type="button" data-x aria-label="Закрыть"><i data-icon="close"></i></button></header>
 <div class="vp-body"><div class="vp-o"></div></div>
 <footer class="vp-foot"><button class="btn btn-primary" type="button" data-ok>Выбрать</button><button class="btn btn-secondary" type="button" data-callback><i data-icon="phone"></i>Помогите выбрать</button></footer></form></dialog>`);
const d=document.querySelector('.og-p'),$=s=>d.querySelector(s);hydrateIcons(d);let act=null,from=null;
const open=(o,btn,quick)=>{act=o;from=btn;d.classList.toggle('quick',!!quick);$('h2').textContent=quick?o.ask:o.help;d.querySelector('.og-f')?.remove();d.querySelector('.og-0')?.remove();
 $('.vp-o').innerHTML=(o.table?`<div class="og-t">${o.table.map(c=>`<span>${c}</span>`).join('')}</div>`:'')+o.items.map(x=>`<label class="op row"><input type="radio" name="ogp" value="${x.v}"${x.v===o.sel?' checked':''}><b>${x.n}</b>${x.text?`<span>${x.text}</span>`:''}${o.table?`<span class="vp-op">${x.val}</span>`:x.price?`<span class="vp-op">${fmtPrice(x.price)}</span>`:''}</label>`).join('');
 optFind($('.vp-o'));d.showModal();document.documentElement.style.overflow='hidden';d.classList.remove('kbd');const c=$('input:checked');c?.focus({preventScroll:true});$('.vp-body').scrollTop=c?Math.max(0,c.parentNode.offsetTop-$('.vp-body').offsetTop-120):0;};
d.addEventListener('keydown',e=>/^(Tab|Arrow|Home|End)/.test(e.key)&&d.classList.add('kbd'));d.addEventListener('pointerdown',()=>d.classList.remove('kbd'));
d.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.name==='ogp'){e.preventDefault();$('[data-ok]').click();}});d.addEventListener('submit',e=>e.preventDefault());d.addEventListener('change',e=>e.stopPropagation());
d.addEventListener('close',()=>{document.documentElement.style.overflow='';from?.focus({preventScroll:true});});
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x],[data-callback]'))return d.close();
 const op=e.target.closest('.op'),on=op&&$('input:checked');
 if(e.target.closest('[data-ok]')||on&&on.parentNode===op&&d.classList.contains('quick')&&!d.classList.contains('kbd')){const v=$('input:checked')?.value;d.close();if(v!=null)act.pick(act.items.find(x=>String(x.v)===v).v);}});
window.optionGroup=(box,o)=>{
 const id='og-'+o.name;box.classList.add('og');box.dataset.c='Option_Group_Component';box.setAttribute('aria-labelledby',id);
 const ask=o=>o.table||o.items.some(x=>x.text);
 const draw=(items,sel)=>{const same=o.items&&o.items.map(x=>x.v)+''===items.map(x=>x.v)+'';o.items=items;o.sel=sel;
  if(!same){
   box.innerHTML=`<div class="og-h"><span id="${id}">${o.title}</span>${ask(o)?`<button class="btn btn-text m og-q" type="button">${o.table?'Таблица размеров':'Чем отличаются?'}</button>`:''}</div>`+
    `<button class="og-s" type="button" aria-haspopup="dialog" aria-labelledby="${id} ${id}-v"><b id="${id}-v"></b><i data-icon="chevron-down"></i></button><div class="og-w"><div class="og-o">${items.map(x=>`<label class="op"><input type="radio" name="${o.name}" value="${x.v}"><b>${x.n}</b></label>`).join('')}</div>${['left','right'].map(d=>`<button class="og-a ${d}" type="button" tabindex="-1" aria-hidden="true" hidden><i data-icon="chevron-${d}"></i></button>`).join('')}</div>`;
   hydrateIcons(box);const q=box.querySelector('.og-q');if(q)q.onclick=()=>open(o,q);const f=box.querySelector('.og-s');f.onclick=()=>open(o,f,true);
   /* не поместились — строка листается вбок; мышью — стрелками у края */
   const r=box.querySelector('.og-o'),[a,b]=box.querySelectorAll('.og-a'),st=()=>{const m=r.scrollWidth-r.clientWidth;a.hidden=r.scrollLeft<4;b.hidden=r.scrollLeft>m-4;};
   r.onscroll=st;box.ro?.disconnect();(box.ro=new ResizeObserver(st)).observe(r);[a,b].forEach((x,i)=>x.onclick=()=>r.scrollBy({left:(i*2-1)*r.clientWidth*.7,behavior:'smooth'}));}
  const cur=items.find(x=>x.v===sel),f=box.querySelector('.og-s');f.firstChild.textContent=cur?cur.n:o.ask;f.classList.toggle('none',!cur);
  box.querySelectorAll('.op input').forEach(r=>r.checked=r.value===String(sel));
  const r=box.querySelector('.og-o'),l=r.querySelector(':checked')?.parentNode;if(l)r.scrollTo({left:l.offsetLeft-(r.clientWidth-l.offsetWidth)/2,behavior:'smooth'});};
 box.addEventListener('change',e=>{if(e.target.name===o.name){e.stopPropagation();o.pick(o.items.find(x=>String(x.v)===e.target.value).v);}});
 return draw;};
}
