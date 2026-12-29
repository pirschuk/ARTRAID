/* Variant_Picker_Component: выбор варианта по кнопке «В корзину» на карточке. Какое окно открыть, решают данные товара:
   · нет ни sizes, ни fills — окна нет, товар сразу в корзине (счётчик на карточке, product-card.js);
   · fills — «Выберите наполнение»; · sizes — «Выберите размер»; · sizes, у размера третьим полем свои fills — «Выберите размер и наполнение».
   sizes=[[название, цена, fills?]], fills=[[название, пояснение, цена]].
   Заранее ничего не выбрано: иначе легко получить не свой размер. Добавленное считается по вариантам; на карточке — общее количество, нажатие снова открывает окно.
   Телефон — снизу, от 768 px — по центру. Событие cart-change на карточке: detail {qty — всего, variant:{size,fill,price,qty}}. */
{
const byId=new Map(PRODUCTS.map(p=>[p.id+'',p])),CART={};
const nice=s=>s.replace(/(\d+) см [хx] (\d+) см/,'$1×$2 см').replace(/(\d)-(\d)/,'$1–$2').replace(/(\S)\(/,'$1 (');
const total=p=>Object.values(CART[p.id]||{}).reduce((a,b)=>a+b,0);
const has=p=>p&&(p.sizes||p.fills);
document.body.insertAdjacentHTML('beforeend',`<dialog class="vp" data-c="Variant_Picker_Component" aria-labelledby="vpT"><form class="vp-in" method="dialog">
 <header class="vp-head"><h2 id="vpT"></h2><button class="btn btn-text ink m only" type="button" data-x aria-label="Закрыть"><i data-icon="close"></i></button></header>
 <div class="vp-body"><div class="vp-p"><img alt=""><div><span class="vp-n"></span><span class="vp-pr" aria-live="polite"></span></div></div><div class="vp-g"></div></div>
 <footer class="vp-foot"><p class="vp-err" role="alert"></p><div class="vp-act"></div></footer></form></dialog>`);
const d=document.querySelector('.vp'),$=s=>d.querySelector(s);hydrateIcons(d);
let p,card,si,fi;
const fills=()=>p.sizes?p.sizes[si]?.[2]:p.fills;
/* наполнение спрашиваем и до выбора размера: берём первый размер, у которого оно есть */
const fillsShown=()=>fills()||(p.sizes&&si<0?p.sizes.find(s=>s[2])?.[2]:null);
const ready=()=>(!p.sizes||si>=0)&&(!fills()||fi>=0);
const key=()=>[p.sizes?.[si]?.[0]||'',fills()?.[fi]?.[0]||''].join('|');
const price=()=>fills()?fills()[fi][2]:p.sizes[si][1];
const op=(name,i,on,t,x,pr,q)=>`<label class="op"><input type="radio" name="${name}" value="${i}"${on?' checked':''}><b>${t}</b>${x?`<span>${x}</span>`:''}${pr?`<span class="vp-op">${fmtPrice(pr)}</span>`:''}${q?`<em aria-label="в корзине: ${q}">${q}</em>`:''}</label>`;
const inCart=(s,f)=>Object.entries(CART[p.id]||{}).reduce((n,[k,q])=>{const[a,b]=k.split('|');return n+((s==null||a===s)&&(f==null||b===f)?q:0);},0);
const draw=()=>{
 const S=p.sizes,F=fillsShown(),same=S&&S.every(s=>s[1]===S[0][1]),two=S&&F,g=[];
 if(S)g.push(`<fieldset><legend${two?'':' class="sr"'}>Размер</legend><div class="vp-o${same||two?' s':''}" style="--k:${S.length===4&&S[0][0].length<8?4:S.length%2||S.length>4?3:2}">${S.map((s,i)=>op('vs',i,i===si,nice(s[0]),'',same||two?0:s[1],inCart(s[0]))).join('')}</div></fieldset>`);
 if(F)g.push(`<fieldset><legend${two?'':' class="sr"'}>Наполнение</legend><div class="vp-o">${F.map((f,i)=>op('vf',i,i===fi,f[0],f[1],two&&si<0?0:f[2],inCart(S?S[si]?.[0]??' ':null,f[0]))).join('')}</div></fieldset>`);
 $('.vp-g').innerHTML=g.join('');foot();};
const foot=()=>{const ok=ready(),flat=!fillsShown()&&p.sizes?.every(s=>s[1]===p.price),pr=ok?price():flat?p.price:0,old=p.old&&pr===p.price?p.old:0;
 $('.vp-pr').innerHTML=pr?`<b${old?' class="sale"':''}>${fmtPrice(pr)}</b>${old?`<s><span class="sr">Старая цена </span>${fmtPrice(old)}</s>`:''}`:'';
 const q=ok?CART[p.id]?.[key()]||0:0;$('.vp-act').innerHTML=pcBuyHTML(q)+(q?'<button class="btn btn-primary" type="button" data-x>Готово</button>':'');$('.vp-act').classList.toggle('two',q>0);hydrateIcons($('.vp-act'));};
const put=q=>{const c=CART[p.id]??={},k=key();q?c[k]=q:delete c[k];paint(card,p);
 card.dispatchEvent(new CustomEvent('cart-change',{bubbles:true,detail:{qty:total(p),variant:{size:p.sizes?.[si]?.[0]||null,fill:fills()?.[fi]?.[0]||null,price:price(),qty:q}}}));};
/* карточка: красная «В корзину» или зелёная «В корзине: N шт.», обе открывают окно */
const paint=(c,p)=>{const a=c.querySelector('.pc-act'),q=total(p);a.dataset.qty=q;
 a.innerHTML=q?`<button class="btn pc-in" type="button" data-buy aria-haspopup="dialog"><span><span class="pc-step-l">В корзине: </span>${q}&nbsp;шт.</span><i data-icon="chevron-right"></i></button>`:pcBuyHTML(0);a.firstElementChild.setAttribute('aria-haspopup','dialog');hydrateIcons(a);};
const open=(c,x)=>{card=c;p=x;si=fi=-1;
 /* уже что-то добавлено — показываем этот вариант */
 const last=Object.keys(CART[p.id]||{}).pop();if(last){const[s,f]=last.split('|');si=p.sizes?p.sizes.findIndex(z=>z[0]===s):-1;fi=(fills()||[]).findIndex(z=>z[0]===f);}
 const F=p.fills||p.sizes?.some(s=>s[2]);$('h2').textContent='Выберите '+(p.sizes?F?'размер и наполнение':'размер':'наполнение');
 $('img').src=p.base+p.id+'-1.webp';$('.vp-n').textContent=p.name;$('.vp-err').textContent='';draw();
 d.showModal();$('.vp-body').scrollTop=0;document.documentElement.style.overflow='hidden';($('input:checked')||$('input')).focus({preventScroll:true});};
d.addEventListener('close',()=>{document.documentElement.style.overflow='';card.querySelector('.pc-act button').focus({preventScroll:true});});
d.addEventListener('submit',e=>e.preventDefault());
d.addEventListener('change',e=>{const i=+e.target.value,n=e.target.name;if(n==='vs'){si=i;if(!fills()?.[fi])fi=-1;}else fi=i;$('.vp-err').textContent='';draw();$(`[name=${n}][value="${i}"]`).focus({preventScroll:true});});
d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))return d.close();
 const b=e.target.closest('.vp-act button');if(!b)return;
 if(!ready()){const s=p.sizes&&si<0,f=fillsShown()&&fi<0;$('.vp-err').textContent='Сначала выберите '+(s?f?'размер и наполнение':'размер':'наполнение');$(`[name=${s?'vs':'vf'}]`).focus();return;}
 const q=CART[p.id]?.[key()]||0;
 if(b.dataset.buy!==undefined){put(1);d.close();return;}
 put(Math.min(PC_MAX,q+ +b.dataset.d));draw();($(`.vp-act [data-d="${b.dataset.d}"]:not(:disabled)`)||$('.vp-act button')).focus({preventScroll:true});});
/* раньше обработчика карточек: товар с вариантами не добавляется вслепую */
document.addEventListener('click',e=>{const b=e.target.closest?.('.pcard .pc-act button');if(!b)return;const c=b.closest('.pcard'),x=byId.get(c.dataset.id);if(!has(x))return;e.stopPropagation();open(c,x);},true);
window.openVariants=open;
}
