/* Страница товара — черновики. Контент — с npotpz.ru/product/podushka-artraid-32sm-h-32sm/ (бытовое изделие).
   Блоки собраны из токенов и компонентов каталога (design/final): Button, Tag, Product_Card (M), Call_Block, Callback_Popup, Sheet.
   Вариант страницы = список блоков: renderProduct(['title','hero',…]). */
const SITE='../catalog/site/';
window.PHOTO_BASE='../catalog/photo/';
Object.assign(window.ICONS,{
 truck:'<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
 undo:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
 wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
 hourglass:'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
 play:'<polygon points="6 3 20 12 6 21 6 3"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
 package:'<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 8.7 5 8.7-5"/>',
 ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
 sparkles:'<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.13-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.13a.5.5 0 0 1 .96 0L14.06 8.5A2 2 0 0 0 15.5 9.94l6.13 1.58a.5.5 0 0 1 0 .96L15.5 14.06a2 2 0 0 0-1.44 1.44l-1.58 6.13a.5.5 0 0 1-.96 0z"/>',
 car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>',
 footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>'
});

const P={
 name:'Подушка из микросфер 32×32 см Artraid',price:10590,old:11331,rating:'5,0',reviews:112,photos:6,
 crumbs:['Главная','Каталог'],
 lead:'Компактная подушка Артрейд 32×32 см — для отдыха шеи, поясницы и ног и для поездок. Мягко подстраивается под тело, помогает расслабить мышцы шеи и спины.',
 what:'Подушка состоит из модуля с функциональным наполнителем из полых стеклянных микросфер и диоксида кремния (Ковелос®) и съёмного чехла. Наполнитель сыпучий: подушка принимает форму той части тела, под которую её положили, и равномерно распределяет нагрузку. Не пружинит.',
 who:[['armchair','Шея и голова','При напряжении мышц шеи, тяжести в затылке, когда трудно расслабиться перед сном.'],
  ['moon','Поясница и спина','При усталости и напряжении после долгого сидения за столом или за рулём.'],
  ['footprints','Ноги и колени','Валиком под голени или между коленями во время отдыха.'],
  ['car','В дорогу','Компактный формат помещается в сумку.']],
 how:[['Источник — ваше тело','Голова, шея и спина постоянно излучают собственное инфракрасное тепло.'],
  ['Наполнитель','Внутри — полые стеклянные микросферы и диоксид кремния (Ковелос®).'],
  ['Рассеяние и отражение','Наполнитель рассеивает излучение и отражает часть его обратно к телу. Оптические свойства наполнителя исследованы на физическом факультете МГУ.'],
  ['Поддержка и прилегание','Подушка повторяет форму тела и равномерно распределяет нагрузку.']],
 specs:[['Размер','32×32 см'],['Наполнитель','Полые стеклянные микросферы и диоксид кремния (Ковелос®)'],['Наполнение','2/3 (есть вариант 1/2)'],['Чехол','Съёмный'],['Комплект','Подушка и съёмный чехол'],['Производитель','ООО НПО «ТехПродЗдрав», Россия'],['Срок службы','Не менее 5 лет']],
 use:['Положите подушку под шею, поясницу или ноги и придайте ей удобную форму руками.','Для первого знакомства начните с короткого отдыха на подушке и прислушайтесь к ощущениям.'],
 care:'Модуль с наполнителем нельзя стирать, мочить и прокалывать. Чехол стирайте по маркировке на нём.',
 disc:'Бытовое изделие, не является медицинским изделием. Не используйте при индивидуальной непереносимости материалов. Если у вас есть заболевание, перед применением проконсультируйтесь со специалистом.',
 faq:[['Можно ли спать на подушке?','Подушка подходит для отдыха и сна. Режим использования для вашего варианта уточнит специалист.'],
  ['Какое наполнение выбрать?','Подушка с наполнением 2/3 плотнее и выше, с наполнением 1/2 мягче и ниже. Специалист поможет выбрать.'],
  ['Это медицинское изделие?','Подушка этого размера есть и в варианте медицинского изделия. Специалист расскажет, какой вариант подойдёт вам.']],
 deliv:[['wallet','Оплата при получении','После того как вы проверите посылку'],
  ['truck','Доставка по всей России','Курьером СДЭК, в пункт выдачи СДЭК или Почтой России'],
  ['shield','Гарантия 1 год','Если изделие повредится, бесплатно заменим его на новое'],
  ['undo','Возврат в течение года','Если изделие не подойдёт, вернём деньги без объяснения причин'],
  ['hourglass','Срок службы 5 лет','Не менее 5 лет, нашими изделиями пользуются с 2013 года'],
  ['phone-call','Бесплатная консультация','<a href="tel:88003331660">8 800 333 16 60</a>']],
 revs:[['Светлана','Пояс','Меня зовут Светлана, у меня была киста в почке, и полгода я каждый день ношу пояс Артрейд. Он согревает и снимает боли — и в животе, и при головной боли. Боль уходит за 5–7 минут.'],
  ['Покупательница из Краснодара','Универсальная повязка','Я живу в Краснодаре и месяц пользуюсь изделиями с микросферами. С универсальной повязкой за ночь прошла многомесячная заложенность носа, улучшился сон, появилась энергия. А после капсулы кожа стала упругой и разгладились морщины.'],
  ['Татьяна, 59 лет','Универсальная повязка','Меня зовут Татьяна, мне 59 лет, микросферами пользуюсь больше 5 лет. Первой купила универсальную повязку из-за варикоза и отёков: постепенно ушли отёки, в течение полугода ушли вены. Изделия поднимают настроение, успокаивают и помогают жить.'],
  /* ЗАГЛУШКИ для вида (не настоящие отзывы) — заменить настоящими отзывами на подушку; без обещаний лечения */
  ['Ирина, 62 года','Подушка','Купила подушку 32×32 в дорогу и пользуюсь ею дома в кресле. Она мягкая, принимает форму шеи, не давит и не шуршит. Чехол приятный к коже, стирается без проблем. Теперь беру её с собой в каждую поездку на поезде — очень удобно.'],
  ['Покупатель из Казани','Подушка','Размер подходит и под спину, и под шею. Лёгкая, компактная, помещается в сумку.'],
  ['Покупатель','Подушка','У меня болела левая нога: тянуло от бедра и до конца стопы. Поездил с подушкой больше часа, и уже через 10–15 минут боль ушла, появилось облегчение. Сейчас эта подушка — зона моего комфорта.']],
 lead2:'Компактная подушка Артрейд 32×32 см – для отдыха шеи, поясницы и ног и для поездок. Мягко подстраивается под тело, помогает расслабить мышцы шеи и спины и уменьшить боль при напряжении. Внутри – функциональный наполнитель с микросферами, который использует собственное тепло тела.',
 tiles:[['wallet','Оплата при получении','После того как вы проверите посылку'],['truck','Доставка 1–7 дней','По всей России: СДЭК или Почтой России'],['shield','Гарантия 1 год','Заменим, если повредится. Вернём деньги в течение года'],['hourglass','Служит 5 лет','Нашими изделиями пользуются с 2013 года']],
 tech:[['Отражение тепла организма','Ваше тело излучает инфракрасное тепло, как маленькое солнце и микросферы в аппликаторе поглощают это тепло и возвращают его обратно в ваше тело.'],
  ['Повышение температуры тканей','Возвращенное тепло повышает температуру внутренних тканей и органов примерно на 1-2 градуса на глубину до 7 см. Это похоже на легкое прогревание.'],
  ['Улучшение кровообращения','Тепло помогает расширить кровеносные сосуды, улучшая кровоснабжение. Ваша кровь начинает циркулировать лучше, что помогает доставлять больше кислорода и питательных веществ к клеткам.'],
  ['Ускорение восстановления','Улучшенное кровообращение также помогает быстрее выводить продукты распада клеток. Это ускоряет процесс восстановления тканей и органов, которые были повреждены или воспалены.']],
 clinic:[['clinic-1.png','Тверской Государственный Медицинский Университет','Клинические испытания по воздействию продукции Artraid при варикозном расширении вен.'],
  ['clinic-2.png','Областной клинический лечебно-реабилитационный центр Тверской области','Клинические испытания по воздействию медицинских изделий «Матрас» и «Подушка» бренда “Artraid” при реабилитации после инсульта.']],
 docs:['Результат исследования на физическом факультете МГУ им. Ломоносова','Регистрационное удостоверение на медицинское изделие','Свидетельство на ноу-хау','Свидетельство на товарный знак','Патент на изобретение','Выписка из Государственного реестра медицинских изделий','Декларация о соответствии. Мягкие модули','Декларация о соответствии. Маты напольные'],
 together:[{id:'nakolennik',name:'Наколенник',price:5890,photos:6,rating:'4,6'}],
 similar:[{id:'pod32',name:'Подушка 32×32 см, наполнение 1/2',price:7390,photos:6,rating:'4,9'},{id:'pod4050',name:'Медицинское изделие: подушка для реабилитации',price:21300,photos:6,rating:'4,9'},{id:'pod5070',name:'Подушка 50×70 см',price:26900,photos:6,rating:'4,9'}]
};
const ic=(n,s)=>`<i data-icon="${n}"${s?` data-size="${s}"`:''}></i>`;
const stars=s=>`<span class="pp-stars" aria-hidden="true">${ic('star',s||16).repeat(5)}</span>`;

/* Шапка и подвал — копия design/final/index.html */
const HDR=`<header class="hdr"><div class="hdr-top"><a href="#" aria-label="ARTRAID — на главную"><img src="${SITE}logo-artraid-full.svg" alt="ARTRAID" width="152" height="36" class="logo"></a>
 <div class="hdr-icons"><button class="sq" aria-label="Избранное"><img src="${SITE}heart-2.svg" alt="" width="18" height="16"></button><button class="sq" aria-label="Поиск"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4-4"/></svg></button><button class="sq" aria-label="Корзина"><img src="${SITE}cart.svg" alt="" width="20" height="18"></button><button class="sq red" aria-label="Меню"><img src="${SITE}menu.svg" alt="" width="18" height="14"></button></div></div>
 <div class="hdr-contact"><a href="#" aria-label="Telegram"><img class="ci" src="${SITE}tg.svg" alt="" width="36" height="36"></a><a href="#" aria-label="WhatsApp"><img class="ci" src="${SITE}wa.svg" alt="" width="36" height="36"></a><a class="tel" href="tel:88003331660"><b>8 800 333 16 60</b><span>Бесплатный звонок по России</span></a></div></header>`;
const FTR=`<footer class="ftr"><div class="ftr-card"><div class="f-info">
 <p>Производитель: Общество с ограниченной ответственностью НПО Технологии и продукты здоровья</p>
 <p>127572, г. Москва, Вн. Тер. Г. Муниципальный округ Лианозово, ул. Абрамцевская д. 30, стр. 4 (Прием по записи)</p>
 <div class="f-row"><span class="f-ic"><img src="${SITE}delivery.svg" alt="" width="29" height="18"></span>Доставка по всей России</div>
 <div class="f-row"><span class="f-ic"><img src="${SITE}time-2.svg" alt="" width="22" height="22"></span>График работы: с 8:00 до 20:00</div>
 <div class="f-row f-big"><a href="#" aria-label="Telegram"><img src="${SITE}tg.svg" alt="" width="28" height="28"></a><a href="#" aria-label="WhatsApp"><img src="${SITE}wa.svg" alt="" width="28" height="28"></a><a href="tel:88003331660">8 800 333 16 60</a></div>
 <div class="f-row f-big"><span class="f-ic"><img src="${SITE}f-email.svg" alt="" width="28" height="21"></span><a href="mailto:artraid@npotpz.ru">artraid@npotpz.ru</a></div>
 <button class="btn btn-primary accent" type="button" data-callback>${ic('message')}Получить консультацию</button></div>
 <nav class="f-links" aria-label="О компании"><a href="#">Отзывы</a><a href="#">О компании</a><a href="#">Документы</a><a href="#">Контакты</a><a href="#">Вопрос/ответ</a><a href="#">Доставка и оплата</a><a href="#">Политика обработки персональных данных</a></nav>
 <div class="f-pay"><h3>Способы оплаты:</h3><div><span><img src="${SITE}card.svg" alt="" height="32">Банковской картой</span><span><img src="${SITE}yoomoney.webp" alt="" height="32">Кошельком или картой ЮMoney</span><span><img src="${SITE}sber-pay.webp" alt="" height="32">SberPay</span><span><img src="${SITE}cash.svg" alt="" height="32">Наличными</span></div></div>
 <button class="btn btn-primary accent" type="button">Каталог${ic('chevron-down')}</button></div>
 <div class="ftr-bot"><p>ООО НПО Технологии и Продукты Здоровья © 2018–2026</p><a href="#">Политика конфиденциальности</a></div></footer>`;

/* Покупка: одна корзина на странице, все кнопки «В корзину» показывают одно количество */
let QTY=0;
const actHTML=()=>`<div class="pp-act">${pcBuyHTML(QTY)}</div>`;
const syncAct=()=>document.querySelectorAll('.pp-act').forEach(a=>{a.innerHTML=pcBuyHTML(QTY);hydrateIcons(a);});
const priceHTML=()=>`<div class="pp-price"><b>${fmtPrice(P.price)}</b><s><span class="sr">Старая цена </span>${fmtPrice(P.old)}</s></div>`;
const oneClick=cls=>`<button class="btn btn-secondary${cls||''}" type="button" data-callback>Купить в 1 клик</button>`;
const accs=list=>list.map(([t,b],i)=>`<details class="pp-acc"${i===0&&list.open?' open':''}><summary>${t}${ic('chevron-down')}</summary><div class="pp-acc-b">${b}</div></details>`).join('');

/* Контент разделов описания — используется в аккордеонах, табах и шторках */
const D={
 what:()=>`<p class="pp-p">${P.what}</p>`,
 who:()=>`<ul class="pp-ul">${P.who.map(([,t,d])=>`<li><b>${t}:</b> ${d.charAt(0).toLowerCase()+d.slice(1)}</li>`).join('')}</ul>`,
 how:cls=>`<ol class="pp-steps${cls||''}">${P.how.map(([t,d])=>`<li><div><b>${t}</b><span>${d}</span></div></li>`).join('')}</ol>`,
 specs:()=>`<dl class="pp-specs">${P.specs.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`,
 use:()=>`<ul class="pp-ul">${P.use.map(t=>`<li>${t}</li>`).join('')}</ul><div class="pp-note">${ic('info')}<span>${P.care}</span></div>`,
 deliv:()=>`<ul class="pp-ilist">${P.deliv.map(([i,t,d])=>`<li><span class="pp-ic">${ic(i)}</span><div><b>${t}</b><span>${d}</span></div></li>`).join('')}</ul>`,
 faq:()=>`<div>${accs(P.faq.map(([q,a])=>[q,`<p class="pp-p">${a}</p>`]))}</div>`,
 disc:()=>`<p class="pp-disc">${P.disc}</p>`
};
const SECTIONS=[['what','Что это за изделие','sparkles','Состав и устройство'],['who','Кому подойдёт','user','Шея, спина, ноги, дорога'],['how','Как работает','info','Микросферы и тепло тела'],['specs','Характеристики','ruler','32×32 см, наполнение 2/3'],['use','Как использовать и ухаживать','check','Применение и стирка чехла'],['deliv','Доставка, оплата, гарантия','truck','Оплата при получении'],['faq','Частые вопросы','message','3 вопроса']];

/* Отзывы товара: только на подушку, независимо от размера (на сайте общая лента отзывов — берём те, что про подушку) */
const PREVS=()=>P.revs.filter(r=>r[1]==='Подушка').map(([name,,text],idx)=>({name,text,idx}));
const revCard=r=>reviewCardHTML(r);
const revSum=()=>`<div class="pp-rsum"><div class="pp-rbig"><b>${P.rating}</b>${stars()}<span>${P.reviews} отзывов</span></div><p class="pp-s">Средняя оценка покупателей. Есть видеоотзывы.</p></div>`;
const revNote='';
const cards=list=>`<div class="pp-hs">${list.map(p=>productCardHTML(p).replace('class="pcard"','class="pcard m"')).join('')}</div>`;

const galHTML=kind=>{const imgs=Array.from({length:P.photos},(_,i)=>`<img src="photo/p32-${i+1}.webp" alt="${i?'':P.name}"${i?' loading="lazy"':''}>`).join('');
 return `<div class="pp-gal${kind==='thumbs'?' thumbs':''}"><div class="pp-gal-track">${imgs}</div>
  <button class="fav" type="button" aria-pressed="false" aria-label="В избранное">${ic('heart')}</button>
  ${kind==='thumbs'?`<div class="pp-thumbs">${Array.from({length:P.photos},(_,i)=>`<button type="button" data-i="${i}" aria-label="Фото ${i+1}" aria-current="${!i}"><img src="photo/p32-${i+1}.webp" alt="" loading="lazy"></button>`).join('')}</div>`
  :`<span class="pp-gal-cnt">1 / ${P.photos}</span><div class="pc-dots" aria-hidden="true">${Array.from({length:P.photos},(_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>`}</div>`};
const rateHTML=()=>`<a class="pp-rate" href="#reviews">${ic('star',20)}<b>${P.rating}</b><span>${P.reviews} отзывов</span>${ic('chevron-right',20)}</a>`;
const hero=o=>`<section class="pp-hero" data-c="Product_Hero">${galHTML(o.gal)}<div class="pp-hero-b">
 ${priceHTML()}<h1 class="pp-h1">${P.name}</h1>${rateHTML()}
 ${o.lead?`<p class="pp-p">${P.lead}</p><button class="pp-link" type="button" data-sheet="what">Подробнее${ic('chevron-right',20)}</button>`:''}
 ${o.chips?`<div class="pp-chips"><span class="tag tag-soft">${ic('wallet',20)}Оплата при получении</span><span class="tag tag-soft">${ic('shield',20)}Гарантия 1 год</span><span class="tag tag-soft">${ic('undo',20)}Возврат в течение года</span></div>`:''}
 ${o.buy==='stack'?`<div class="pp-buy">${actHTML()}${oneClick()}</div>`:o.buy==='row'?`<div class="pp-buy two">${actHTML()}${oneClick()}</div>`:''}
 ${o.trust?`<ul class="pp-mini">${P.deliv.slice(0,4).map(([i,t,d])=>`<li>${ic(i,20)}<span><b>${t}.</b> ${d}</span></li>`).join('')}</ul>`:''}</div></section>`;

/* Блоки страницы. Ключ — имя варианта блока */
const BLOCKS={
 'title':()=>`<nav class="breadcrumbs" aria-label="Хлебные крошки">${P.crumbs.map(c=>`<a href="#">${c}</a>${ic('chevron-right',20)}`).join('')}<b aria-current="page">Подушка 32×32 см</b></nav>`,
 /* Product_Hero: фото, цена, название, рейтинг и покупка — одна белая карточка, как на маркетплейсах.
    gal: dots | thumbs; lead: короткое описание + «Подробнее»; chips: гарантии тегами; buy: stack | row | none (покупка в панели снизу) */
 'hero':()=>hero({gal:'dots',lead:1,buy:'stack'}),
 'hero-thumbs':()=>hero({gal:'thumbs',chips:1,buy:'none'}),
 'hero-trust':()=>hero({gal:'dots',buy:'stack',trust:1}),
 'hero-row':()=>hero({gal:'dots',buy:'row',chips:1}),
 'lead-more':()=>`<section class="pp-card"><p class="pp-p">${P.lead}</p><button class="pp-link" type="button" data-sheet="what">Подробнее${ic('chevron-right',20)}</button></section>`,
 /* Сборка по правкам: только блоки сайта */
 /* Product_Sheet_Component — final/product-sheet.js */
 'hero-final':()=>productSheetHTML({name:P.name,price:P.price,old:P.old,desc:P.lead2,photos:P.photos,photoBase:'photo/p32',rating:P.rating,reviews:P.reviews}),
 'title-rev':()=>`<nav class="breadcrumbs" aria-label="Хлебные крошки">${P.crumbs.map(c=>`<a href="#">${c}</a>${ic('chevron-right',20)}`).join('')}<a href="page.html">Подушка 32×32 см</a>${ic('chevron-right',20)}<b aria-current="page">Отзывы</b></nav>`,
 'rev-all':()=>`<section class="pp-sec" id="reviews"><div class="pp-row"><h1 class="pp-h2">Отзывы <span class="pp-bl">на изделие</span></h1><span class="tag tag-rating">${ic('star',20)}${P.rating}</span></div>${PREVS().map(r=>reviewCardHTML(r,{page:true})).join('')}</section>`,
 'faq-sheet':()=>`<section class="pp-sec"><h2 class="pp-h2">Частые <span class="pp-bl">вопросы</span></h2><div class="pp-rows">${P.faq.map(([q],i)=>`<button class="pp-rowbtn" type="button" data-faq="${i}"><span>${q}</span>${ic('chevron-right')}</button>`).join('')}</div></section>`,
 'deliv-sheet':()=>`<section class="content-sheet" data-c="Content_Sheet_Component"><h2 class="cs-title">Доставка и <span>гарантии</span></h2><div class="info-grid">${P.tiles.map(([icon,title,text])=>infoCardHTML({icon,title,text})).join('')}</div></section>`,
 'deliv-4':()=>`<section class="pp-sec"><h2 class="pp-h2">Заказ, доставка и гарантия</h2><div class="pp-tiles">${P.tiles.map(([i,t,d])=>`<div class="pp-tile"><span class="pp-ic">${ic(i)}</span><b>${t}</b><span>${d}</span></div>`).join('')}</div>${D.disc()}</section>`,
 'tech':()=>`<section class="pp-tech" data-c="Tech_Steps"><h2 class="pp-h2">Как работает технология микросфер</h2><ol class="pp-tech-l">${P.tech.map(([t,d],i)=>`<li><img src="img/how-${i+1}.webp" alt="${t}" loading="lazy"><b>${t}</b><span>${d}</span></li>`).join('')}</ol></section>`,
 'clinic':()=>`<section class="pp-sec"><div class="sec-head"><h2 class="pp-h2">Проведены <span class="pp-bl">клинические испытания</span></h2><p class="sec-sub">В аккредитованных Росздравнадзором лечебно-профилактических учреждениях</p></div>${P.clinic.map(([im,title,text])=>imageCardHTML({img:'img/'+im,title,text})).join('')}</section>`,
 'docs':()=>`<section class="content-sheet" data-c="Content_Sheet_Component"><h2 class="cs-title">Документы и <span>научная деятельность</span></h2><div class="pp-hs">${P.docs.map((t,i)=>`<a class="pp-doc" href="img/doc-${i+1}.webp"><img src="img/doc-${i+1}.webp" alt="" loading="lazy"><span>${t}</span></a>`).join('')}</div></section>`,
 'bar-buy':()=>buyBarHTML(QTY),
 'about':()=>`<section class="pp-card"><h2 class="pp-h2">О товаре</h2><p class="pp-p pp-clamp">${P.lead} ${P.what}</p><button class="pp-link" type="button" data-sheet="what">Читать полностью${ic('chevron-right',20)}</button></section>`,
 'specs-short':()=>`<section class="pp-card"><h2 class="pp-h2">Характеристики</h2><dl class="pp-specs">${P.specs.slice(0,4).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><button class="btn btn-secondary m" type="button" data-sheet="specs">Все характеристики</button></section>`,
 'who-list':()=>`<section class="pp-card"><h2 class="pp-h2">Кому подойдёт</h2>${D.who()}</section>`,
 'lead':()=>`<section class="pp-card"><h2 class="pp-h2">Об изделии</h2><p class="pp-p">${P.lead}</p>${D.what()}</section>`,
 'trust-chips':()=>`<div class="pp-chips"><span class="tag">${ic('wallet',20)}Оплата при получении</span><span class="tag">${ic('shield',20)}Гарантия 1 год</span><span class="tag">${ic('truck',20)}Доставка по России</span></div>`,
 'desc-acc':()=>{const l=[['Что это за изделие',D.what()],['Кому подойдёт и как применять',D.who()],['Как работает',D.how()],['Характеристики и комплектация',D.specs()],['Как использовать и как ухаживать',D.use()]];l.open=1;
  return `<section class="pp-sec"><h2 class="pp-h2">Описание</h2><div class="pp-accs">${accs(l)}</div>${D.disc()}</section>`},
 'desc-tabs':()=>{const t=[['Описание',`${D.what()}${D.who()}<h3 class="pp-h3">Как работает</h3>${D.how()}`],['Характеристики',D.specs()],['Уход',D.use()]];
  return `<section class="pp-card" data-tabs><div class="pp-tabs" role="tablist">${t.map(([n],i)=>`<button type="button" role="tab" aria-selected="${!i}" data-t="${i}">${n}</button>`).join('')}</div>${t.map(([,b],i)=>`<div class="pp-tab pp-sec" role="tabpanel"${i?' hidden':''}>${b}</div>`).join('')}${D.disc()}</section>`},
 'desc-rows':()=>`<section class="pp-sec"><h2 class="pp-h2">Всё об изделии</h2><div class="pp-rows">${SECTIONS.map(([k,t,i,s])=>`<button class="pp-rowbtn" type="button" data-sheet="${k}">${ic(i)}<span>${t}<small>${s}</small></span>${ic('chevron-right')}</button>`).join('')}</div>${D.disc()}</section>`,
 'scenarios':()=>`<section class="pp-sec"><h2 class="pp-h2">Кому подойдёт</h2><div class="pp-hs">${P.who.map(([i,t,d])=>`<div class="pp-scn"><span class="pp-scn-ic">${ic(i)}</span><b class="pp-h3">${t}</b><span class="pp-s">${d}</span></div>`).join('')}</div></section>`,
 'how-steps':()=>`<section class="pp-sec"><h2 class="pp-h2">Как работает</h2>${D.how(' blue')}</section>`,
 'specs':()=>`<section class="pp-card"><h2 class="pp-h2">Характеристики</h2>${D.specs()}</section>`,
 'use':()=>`<section class="pp-card"><h2 class="pp-h2">Как использовать</h2>${D.use()}${D.disc()}</section>`,
 'deliv-list':()=>`<section class="pp-card"><h2 class="pp-h2">Заказ, доставка и гарантия</h2>${D.deliv()}</section>`,
 'deliv-tiles':()=>`<section class="pp-sec"><h2 class="pp-h2">Заказ, доставка и гарантия</h2><div class="pp-tiles">${P.deliv.slice(0,4).map(([i,t,d])=>`<div class="pp-tile"><span class="pp-ic">${ic(i)}</span><b>${t}</b><span>${d}</span></div>`).join('')}</div></section>`,
 'faq':()=>`<section class="pp-sec"><h2 class="pp-h2">Частые вопросы</h2><div class="pp-accs">${accs(P.faq.map(([q,a])=>[q,`<p class="pp-p">${a}</p>`]))}</div></section>`,
 'rev-cards':()=>`<section class="pp-sec" id="reviews"><div class="pp-row"><h2 class="pp-h2">Отзывы <span class="pp-bl">на изделие</span></h2><span class="tag tag-rating">${ic('star',20)}${P.rating}</span></div><div class="pp-hs">${PREVS().slice(0,3).map(revCard).join('')}</div><a class="btn btn-secondary white" href="reviews.html">Все отзывы${ic('chevron-right')}</a></section>`,
 'rev-list':()=>`<section class="pp-card" id="reviews"><h2 class="pp-h2">Отзывы</h2>${revSum()}<div class="pp-list">${PREVS().slice(0,3).map(revCard).join('')}</div>${revNote}<button class="btn btn-secondary" type="button">Все отзывы · ${P.reviews}</button></section>`,
 'together':()=>`<section class="pp-sec"><h2 class="pp-h2">С этим <span class="pp-bl">покупают</span></h2>${cards(P.together)}</section>`,
 'similar':()=>`<section class="pp-sec"><h2 class="pp-h2">Похожие <span class="pp-bl">изделия</span></h2>${cards(P.similar)}</section>`,
 'call':()=>callBlockHTML(),
 'bar':()=>`<div class="pp-bar" data-c="Sticky_Buy_Bar"><div class="pp-bar-pr"><b>${fmtPrice(P.price)}</b><s><span class="sr">Старая цена </span>${fmtPrice(P.old)}</s></div>${actHTML()}</div>`,
 'bar-late':()=>BLOCKS.bar().replace('class="pp-bar"','class="pp-bar off" data-late')
};

/* Шторка раздела (Sheet_Component без «Сбросить» и «Применить») */
function openSheet(k){if(k==='full'){const sec=(t,h)=>`<section><h3 class="pp-h3">${t}</h3>${h}</section>`;return sheet('Описание изделия',`<div class="pp-full"><section><p class="pp-p pp-lead">${P.lead2}</p></section>${sec('Что это за изделие',D.what())}${sec('Кому подойдёт и как применять',D.who())}${sec('Как работает',D.how())}${sec('Характеристики и комплектация',D.specs())}${sec('Как использовать и как ухаживать',D.use())}<section>${D.disc()}</section></div>`)}
 const s=SECTIONS.find(x=>x[0]===k);return sheet(s[1],(k==='how'?D.how():D[k]())+(k==='what'?D.who()+D.disc():''));}
function sheet(title,html){const t=document.createElement('div');
 t.innerHTML=`<div class="sheet-overlay"><div class="sheet pp-sheet" role="dialog" aria-modal="true" aria-labelledby="ppT"><header class="sheet-head"><button class="sheet-back" type="button" aria-label="Назад">${ic('arrow-left')}</button><h2 class="sheet-title" id="ppT">${title}</h2></header><div class="sheet-body">${html}</div></div></div>`;
 const ov=t.firstElementChild;document.body.append(ov);hydrateIcons(ov);document.body.style.overflow='hidden';
 const close=()=>{ov.classList.add('closing');document.body.style.overflow='';setTimeout(()=>ov.remove(),200);};
 ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.sheet-back'))close();});
 document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',esc);}});}

window.renderProduct=list=>{
 const page=document.querySelector('.page');
 page.innerHTML=HDR+`<main class="main" id="main">${list.filter(k=>!k.startsWith('bar')).map(k=>BLOCKS[k]()).join('')}</main>`+FTR;
 const bar=list.find(k=>k.startsWith('bar'));if(bar){page.insertAdjacentHTML('beforeend',BLOCKS[bar]());document.body.classList.add('has-bar');}
 if(list.includes('hero-final')){page.insertAdjacentHTML('beforeend',miniProductHTML({img:'photo/p32-1.webp',name:P.name,rating:P.rating,price:P.price,old:P.old}));
  const mini=page.querySelector('.mini-prod'),ph=page.querySelector('.product-sheet .pc-photo'),hdr=page.querySelector('.hdr'),root=document.documentElement;
  const setH=()=>root.style.setProperty('--hh',hdr.offsetHeight+'px');setH();addEventListener('resize',setH);
  /* шапка прячется при прокрутке вниз и возвращается при прокрутке вверх (как в каталоге) */
  let lastY=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-lastY)>=6){const hide=y>lastY&&y>hdr.offsetHeight;hdr.classList.toggle('hid',hide);root.classList.toggle('hdr-hid',hide);lastY=y;}hdr.classList.toggle('lift',y>0);},{passive:true});
  mini.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
  /* мини-блок появляется, когда блок с фото ушёл за верх экрана */
  new IntersectionObserver(([en])=>{const gone=!en.isIntersecting&&en.boundingClientRect.top<0;mini.classList.toggle('off',!gone);mini.setAttribute('aria-hidden',!gone);}).observe(ph);}
 hydrateIcons(document);
 page.querySelectorAll('.product-sheet').forEach(initProductCards);
 initReviewCards(page);
 page.querySelectorAll('.pp-hs').forEach(h=>{if(h.querySelector('.pcard'))initProductCards(h)});
 page.addEventListener('click',e=>{
  const act=e.target.closest('.pp-act');
  if(act){const buy=e.target.closest('[data-buy]'),st=e.target.closest('.pc-step button');if(buy||st){QTY=buy?1:Math.min(99,Math.max(0,QTY+ +st.dataset.d));syncAct();}return;}
  const rf=e.target.closest('[data-rv-full]');if(rf)return sheet('Отзыв',reviewCardHTML(PREVS()[rf.dataset.rvFull],{full:true}));
  const fq=e.target.closest('[data-faq]');if(fq){const [q,a]=P.faq[fq.dataset.faq];return sheet(q,`<p class="pp-p">${a}</p>`);}
  const sh=e.target.closest('[data-sheet]');if(sh)return openSheet(sh.dataset.sheet);
  const tb=e.target.closest('[data-tabs] [role=tab]');if(tb){const r=tb.closest('[data-tabs]');r.querySelectorAll('[role=tab]').forEach(b=>b.setAttribute('aria-selected',b===tb));r.querySelectorAll('.pp-tab').forEach((p,i)=>p.hidden=i!=tb.dataset.t);return;}
  const th=e.target.closest('.pp-thumbs button');if(th){const g=th.closest('.pp-gal').querySelector('.pp-gal-track');g.scrollTo({left:g.clientWidth*th.dataset.i,behavior:'smooth'});return;}
  const fav=e.target.closest('.pp-gal .fav');if(fav){const on=fav.getAttribute('aria-pressed')!=='true';fav.setAttribute('aria-pressed',on);fav.setAttribute('aria-label',on?'Убрать из избранного':'В избранное');}
 });
 page.querySelectorAll('.pp-gal-track').forEach(g=>g.addEventListener('scroll',()=>{const i=Math.round(g.scrollLeft/g.clientWidth),w=g.closest('.pp-gal');
  w.querySelectorAll('.pc-dots i').forEach((d,k)=>d.classList.toggle('on',k===i));w.querySelectorAll('.pp-thumbs button').forEach((b,k)=>b.setAttribute('aria-current',k===i));
  const c=w.querySelector('.pp-gal-cnt');if(c)c.textContent=`${i+1} / ${P.photos}`;},{passive:true}));
 /* Панель покупки, которая появляется, когда блок с ценой ушёл за верх экрана */
 const late=page.querySelector('.pp-bar[data-late]'),head=page.querySelector('.pp-price');
 if(late&&head)new IntersectionObserver(([en])=>late.classList.toggle('off',en.isIntersecting||en.boundingClientRect.top>0)).observe(head);
 if(window.initPageScroll)initPageScroll();
};
