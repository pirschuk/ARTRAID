/* Search_Component — поиск по симптомам и изделиям. Механика как у поиска на npotpz.ru: примеры фраз → подсказки при вводе → ответ на вопрос, вкладки «Изделия» и «Отзывы», внизу помощь специалиста.
   Открывается любой кнопкой .find. Данные — search-data.js (снимок поиска сайта); на боевом сайте find() и hints() заменить запросами к /api/search и /api/search/suggest. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const EXAMPLES=['Болят колени','Гудят ноги к вечеру','Плохо сплю','Для поясницы','После инсульта','Мёрзнут ноги'];
/* ответы — с сайта («Вопросы и ответы», «Доставка и оплата»), короче. Ответ про помощь при боли не берём: обещание лечения */
const ANSWERS=[
 [/стир|мыть|чист|уход за изд|намок/,'Как ухаживать за изделиями?','Съёмный чехол можно стирать, как указано на его бирке. Сам модуль с наполнителем стирать и прокалывать нельзя.'],
 [/достав|сдэк|почт|привез|пункт/,'Как доставляете заказы?','По всей России: курьером СДЭК, в пункт выдачи СДЭК или Почтой России. Стоимость и срок для вашего города подскажем по телефону 8 800 333 16 60.'],
 [/оплат|картой|налич|рассроч/,'Как оплатить заказ?','При получении, после того как проверите посылку. На сайте можно оплатить картой, ЮMoney или SberPay.'],
 [/возврат|вернуть|не подойд|обмен/,'Можно ли вернуть, если не подойдёт?','Да, в течение года с даты покупки. Вернём полную стоимость и не будем спрашивать причину.'],
 [/гарант|порв|сломал|повред|служит/,'Что делать, если изделие порвётся?','В течение года бесплатно заменим его на новое, даже если чехол порвался случайно.'],
 [/противопоказ/,'Есть ли противопоказания?','Индивидуальная непереносимость материалов. Если сомневаетесь, сначала посоветуйтесь со специалистом.'],
 [/сертиф|удостов|медицинск|мед изд|декларац|документ/,'Это медицинское изделие?','Зависит от товара. Медицинские изделия с удостоверением РЗН 2024/24297 отмечены в каталоге зелёным знаком «Мед. изделие», остальные товары бытовые.'],
 [/микросфер|как работа|внутри|наполнит|ковелос/,'Как работают изделия с микросферами?','Внутри полые стеклянные шарики и диоксид кремния. Изделие не греет само: часть тепла тела отражается обратно.']];
const MED=/^Медицинское изделие:\s*/,norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9×/ ]+/g,' ').replace(/\s+/g,' ').trim();
const SKIP=new Set('у меня мне я и в во на не для при после от к ко с со за по очень сильно что как чтобы нужен нужна нужно хочу купить вечеру ночам ночью или из'.split(' '));
/* разные корни одного слова */
const SAME=[[/^(сплю|спать|спит|спится|сна|уснуть|засып[а-я]*|высп[а-я]*)$/,'сон'],[/^(ног[аеу]|ножк[а-я]*)$/,'ноги'],[/^(рук[аеу])$/,'руки'],[/^(колен[а-я]*|коленк[а-я]*)$/,'колени'],[/^(поясни[а-я]*)$/,'поясница'],[/^(спин[а-я]*)$/,'спина'],[/^(ше[яеию][а-я]*)$/,'шея'],[/^(мерз[а-я]*|замерз[а-я]*|зяб[а-я]*|холодн[а-я]*)$/,'мерзнут'],[/^(бол[ьияе][а-я]*|болят|болит|ноет|ноют|ломит)$/,'боль'],[/^(отек[а-я]*|опух[а-я]*)$/,'отеки'],[/^(ступн[а-я]*|стоп[а-я]*)$/,'стопы'],[/^(пят[а-я]*)$/,'пятка']];
const word=w=>{const s=SAME.find(([r])=>r.test(w.replace(/[^а-я]/g,'')));return s?s[1]:w;};
const words=s=>norm(s).split(' ').filter(w=>w&&!SKIP.has(w)).map(word);
/* одно слово: точно — 1, та же основа — 0.8 */
const near=(a,b)=>{if(a===b)return 1;const n=Math.min(a.length,b.length);let i=0;while(i<n&&a[i]===b[i])i++;return i>=3&&i>=Math.max(a.length>4?4:3,a.length-3)&&i>=Math.min(b.length-3,5)?.8:0;};
const typo=(a,b)=>{if(a.length<5||Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue;}if(++e>1)return false;if(a[i+1]===b[j]&&a[i]===b[j+1]){i+=2;j+=2;}else if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++;}}return e+(a.length-i)+(b.length-j)<=1;};
const TOPICS=SEARCH_TOPICS.map(([t,k,about,ps,rs])=>({t,k,about,ps,rs,w:words(t)})),byId=new Map(PRODUCTS.map(p=>[p.id,p]));
const GOODS_W=PRODUCTS.map(p=>[p,words(p.name.replace(MED,''))]),VOC=new Set([...TOPICS.flatMap(t=>t.w),...GOODS_W.flatMap(g=>g[1])]),LONG=[...VOC].filter(w=>w.length>4);

function find(q){
 let w=words(q),fixed='';if(!w.length)w=norm(q).split(' ').filter(Boolean);
 const f=w.map(x=>VOC.has(x)||LONG.some(v=>near(x,v))?x:LONG.find(v=>typo(x,v))||x);if(f.join()!==w.join()){w=f;fixed=f.join(' ');}
 /* незнакомые слова («маме», «бабушке») не мешают, если остальные понятны */
 const known=w.filter(x=>VOC.has(x)||[...VOC].some(v=>near(x,v)));if(known.length)w=known;
 const answer=ANSWERS.find(([r])=>r.test(norm(q)));
 /* «боль» есть почти в каждой теме, поэтому весит мало */
 const weight=x=>x==='боль'?.3:1,sum=w.reduce((a,x)=>a+weight(x),0);
 const hits=TOPICS.map(t=>({t,s:w.reduce((a,x)=>a+weight(x)*Math.max(0,...t.w.map(y=>near(x,y))),0)/sum-.04*Math.max(0,t.w.length-w.length)})).filter(h=>h.s>=.5).sort((a,b)=>b.s-a.s);
 const best=hits.filter(h=>h.s>=hits[0].s-.12).slice(0,3).map(h=>h.t),out=new Map();
 /* сначала те, у кого слово есть в названии */
 GOODS_W.filter(([,g])=>w.every(x=>g.some(y=>near(x,y)))).slice(0,8).forEach(([p])=>out.set(p,0));
 /* ищут само изделие, а не симптом — только совпавшие названия */
 if(!(out.size&&(best[0]?.k===1||/\d/.test(q))))best.forEach(t=>t.ps.forEach(([id,n])=>{const p=byId.get(id);if(p)out.set(p,Math.max(out.get(p)||0,n));}));
 const about=best.find(t=>t.about)?.about||'';
 return{fixed,answer,about,goods:answer?[]:[...out].slice(0,8),reviews:answer?[]:[...new Set(best.flatMap(t=>t.rs))].slice(0,8).map(id=>SEARCH_REVIEWS[id])};
}
/* подсказки: последнее слово ещё пишут, поэтому сравниваем по началу */
function hints(q){const l=norm(q).split(' ').at(-1);if(l.length<2)return[];const seen=new Set([words(q).sort().join()]);
 return TOPICS.filter(t=>t.k<2&&norm(t.t)!==norm(q)).map(t=>{const n=norm(t.t),i=n.startsWith(l)?0:n.includes(' '+l)?1:near(word(l),t.w[0]||'')?2:9;return[i,t];}).filter(h=>h[0]<9).sort((a,b)=>a[0]-b[0]||a[1].t.length-b[1].t.length).map(h=>h[1].t).filter(t=>{const k=words(t).sort().join();return!seen.has(k)&&seen.add(k);}).slice(0,6);}

const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const plural=n=>n%10===1&&n%100!==11?'отзыв':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'отзыва':'отзывов';
const chip=t=>`<button class="chip" type="button" data-q="${esc(t)}"><span>${esc(t)}</span></button>`;
document.body.insertAdjacentHTML('beforeend',`<dialog class="srch" aria-label="Поиск">
 <form class="srch-top" role="search"><label class="srch-f"><i data-icon="search"></i><input type="text" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Что беспокоит?" aria-label="Что беспокоит или какое изделие ищете"><button class="srch-c" type="button" aria-label="Очистить" hidden><i data-icon="close" data-size="20"></i></button></label><button class="btn btn-text m srch-x" type="button">Закрыть</button></form>
 <div class="srch-b"></div></dialog>`);
const dlg=$('.srch'),inp=$('input',dlg),body=$('.srch-b',dlg),clr=$('.srch-c',dlg),root=document.documentElement;hydrateIcons(dlg);
let tab='goods',timer=0,opener=null;
const help='<div class="srch-help"><div><b>Не нашли нужное?</b><span>Расскажите, что беспокоит, и мы подберём изделие</span></div><div class="srch-btns"><button class="btn btn-primary accent" type="button" data-callback><i data-icon="phone"></i>Заказать звонок</button><a class="btn btn-secondary white" href="tel:88003331660">Позвонить</a></div></div>';
const goodHTML=([p,n],about)=>{const med=MED.test(p.name),name=p.name.replace(MED,'');
 return`<a class="srch-i" href="${p.href||`https://npotpz.ru/product/${p.slug}/`}"${p.href?'':' target="_blank" rel="noopener"'}><img src="${p.base}${p.id}-1.webp" alt="" loading="lazy" width="72" height="96"><span class="srch-t"><b>${med?'П'+name.slice(1):name}</b>${med?'<small class="ok"><i data-icon="shield" data-size="16"></i>Мед. изделие</small>':n&&about?`<small>${n} ${plural(n)} про «${about}»</small>`:''}<span class="srch-pr"><strong${p.old?' class="sale"':''}>${p.from?'<span class="pc-from">от</span> ':''}${fmtPrice(p.price)}</strong>${p.old?`<s aria-label="Старая цена ${fmtPrice(p.old)}">${fmtPrice(p.old)}</s>`:''}</span></span></a>`;};
const reviewHTML=([t,v,g])=>`<a class="srch-i" href="https://player.vimeo.com/video/${v}" target="_blank" rel="noopener"><span class="srch-p"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg></span><span class="srch-t"><b>${esc(t)}</b><small>${g.length?esc(g.join(', ')):'Видеообзор'}</small></span></a>`;
function draw(){
 const q=inp.value.trim();clr.hidden=!inp.value;
 if(norm(q).length<2){body.innerHTML=`<p class="srch-h">Напишите своими словами, что беспокоит, или название изделия. Например:</p><div class="srch-s wrap">${EXAMPLES.map(chip).join('')}</div>`;return;}
 const r=find(q),h=hints(q),none=!r.goods.length&&!r.reviews.length;
 if(!r.goods.length&&r.reviews.length)tab='reviews';else if(!r.reviews.length)tab='goods';
 const btn=(k,t,off)=>`<button class="btn btn-text m" type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}"${off?' disabled':''}>${t}</button>`;
 body.innerHTML=(h.length?`<div class="srch-s" role="group" aria-label="Подсказки">${h.map(chip).join('')}</div>`:'')
  +(r.fixed?`<p class="srch-h">Исправили опечатку, ищем «${esc(r.fixed)}»</p>`:'')
  +(r.answer?`<div class="srch-a"><b>${r.answer[1]}</b><p>${r.answer[2]}</p></div>`:none&&!h.length?`<p class="srch-h">По запросу «${esc(q)}» ничего не нашлось. Попробуйте написать проще, например «спина» или «подушка».</p>`:'')
  +(none?'':`<div class="srch-tabs" role="tablist">${btn('goods','Изделия',!r.goods.length)}${btn('reviews','Видеообзоры',!r.reviews.length)}</div><div class="srch-l">${tab==='goods'?r.goods.map(g=>goodHTML(g,r.about)).join(''):r.reviews.map(reviewHTML).join('')}</div>`)+(none&&!r.answer&&h.length?'':help);
 hydrateIcons(body);
}
const run=t=>{inp.value=t;tab='goods';draw();body.scrollTop=0;};
/* закрытие ждёт анимацию через transition на display */
const open=b=>{opener=b;$('.dm')?.close();dlg.showModal();root.style.overflow='hidden';draw();inp.focus();inp.select();};
$$('.find').forEach(b=>b.addEventListener('click',()=>open(b)));
dlg.addEventListener('close',()=>{root.style.overflow='';if(opener?.offsetParent)opener.focus({preventScroll:true});});
inp.addEventListener('input',()=>{clr.hidden=!inp.value;clearTimeout(timer);timer=setTimeout(()=>{tab='goods';draw();body.scrollTop=0;},150);});
$('form',dlg).addEventListener('submit',e=>{e.preventDefault();clearTimeout(timer);draw();if(matchMedia('(hover:none)').matches)inp.blur();});
dlg.addEventListener('click',e=>{const t=e.target;
 if(t===dlg&&e.clientY>dlg.getBoundingClientRect().bottom||t.closest('.srch-x')){dlg.close();return;}
 if(t.closest('[data-callback]')){opener=null;dlg.close();return;}
 if(t.closest('.srch-c')){e.preventDefault();run('');inp.focus();return;}
 const c=t.closest('[data-q]');if(c){run(c.dataset.q);if(matchMedia('(hover:hover)').matches)inp.focus();return;}
 const b=t.closest('[data-tab]');if(b){tab=b.dataset.tab;draw();$(`[data-tab=${tab}]`,body).focus();return;}
 /* ссылка на другой размер той же страницы товара: закрываем поиск */
 if(t.closest('.srch-i')&&!t.closest('[target]')){dlg.close();}});
}
