/* Variant_Picker_Component: выбор варианта по кнопке «В корзину» на карточке. Какое окно открыть, решают данные товара:
   · нет ни sizes, ни fills — окна нет, товар сразу в корзине (счётчик на карточке, product-card.js);
   · fills — «Выберите наполнение»; · sizes — «Выберите размер»; · sizes, у размера третьим полем свои fills — «Выберите размер и наполнение».
   sizes=[[название, цена, fills?]], fills=[[название, пояснение, цена, доля наполнения 0…1 для рисунка — необязательно]].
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
const op=(name,i,on,t,x,pr,v)=>`<label class="op${v?' ic':''}">${v?fillIcon(v):''}<input type="radio" name="${name}" value="${i}"${on?' checked':''}><b>${t}</b>${x?`<span>${x}</span>`:''}${pr?`<span class="vp-op">${fmtPrice(pr)}</span>`:''}</label>`;
/* самый дешёвый — первый (sortVariants в products.js) */
const cheap=(a,i)=>a&&a.some(x=>x[i]!==a[0][i])?0:-1;
const draw=()=>{
 const S=p.sizes,F=fillsShown(),same=S&&S.every(s=>s[1]===S[0][1]),two=S&&F,g=[];
 if(S)g.push(`<fieldset><legend${two?'':' class="sr"'}>Размер</legend><div class="vp-o${same||two?' s':''}" style="--k:${S.length===4&&S[0][0].length<8?4:S.length%2||S.length>4?3:2}">${S.map((s,i)=>op('vs',i,i===si,nice(s[0]),'',same||two?0:s[1])).join('')}</div></fieldset>`);
 if(F)g.push(`<fieldset><legend${two?'':' class="sr"'}>Наполнение</legend><div class="vp-o">${F.map((f,i)=>op('vf',i,i===fi,esc(f[0]),esc(f[1]),two&&si<0?0:f[2],f[3])).join('')}</div></fieldset>`);
 $('.vp-g').innerHTML=g.join('');foot();};
const foot=()=>{const ok=ready(),flat=!fillsShown()&&p.sizes?.every(s=>s[1]===p.price),pr=ok?price():flat?p.price:0,old=p.old&&pr===p.price?p.old:0;
 $('.vp-pr').innerHTML=pr?`<b${old?' class="sale"':''}>${fmtPrice(pr)}</b>${old?`<s><span class="sr">Старая цена </span>${fmtPrice(old)}</s>`:''}`:'';};
window.openVariants=(x,btn)=>{p=x;from=btn;si=cheap(p.sizes,1);fi=cheap(fills(),2);
 const F=p.fills||p.sizes?.some(s=>s[2]);$('h2').textContent='Выберите '+(p.sizes?F?'размер и наполнение':'размер':'наполнение');
 $('img').src=p.images?.[0]||p.base+p.id+'-1.webp';$('.vp-n').textContent=p.name;$('.vp-err').textContent='';draw();
 d.showModal();$('.vp-body').scrollTop=0;document.documentElement.style.overflow='hidden';d.classList.remove('kbd');($('input:checked')||$('input')).focus({preventScroll:true});};
/* рамка фокуса — только при выборе с клавиатуры */
d.addEventListener('keydown',()=>d.classList.add('kbd'));d.addEventListener('pointerdown',()=>d.classList.remove('kbd'));
d.addEventListener('close',()=>{document.documentElement.style.overflow='';(from.isConnected?from:document.querySelector(`.pcard[data-id="${p.id}"] .pc-act button`))?.focus({preventScroll:true});});
d.addEventListener('submit',e=>e.preventDefault());
d.addEventListener('change',e=>{const i=+e.target.value,n=e.target.name;if(n==='vs'){si=i;if(!fills()?.[fi])fi=cheap(fills(),2);}else fi=i;$('.vp-err').textContent='';draw();$(`[name=${n}][value="${i}"]`).focus({preventScroll:true});});
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))return d.close();
 const b=e.target.closest('.vp-act button');if(!b)return;
 if(!ready()){const s=p.sizes&&si<0,f=fillsShown()&&fi<0;$('.vp-err').textContent='Сначала выберите '+(s?f?'размер и наполнение':'размер':'наполнение');$(`[name=${s?'vs':'vf'}]`).focus();return;}
 const r=Cart.set(key(),true);if(!r?.then)return d.close();
 $('.vp-err').textContent='';b.disabled=true;r.then(ok=>{b.disabled=false;if(ok)d.close();else $('.vp-err').textContent='Не получилось добавить. Проверьте интернет и попробуйте ещё раз';});});
}
