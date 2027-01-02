/* Каталог с npotpz.ru/catalog/ (снято 25.12.2026): 65 товаров, названия, цены, фото и порядок — как на сайте. Подключается после product-card.js и заменяет демо-список.
   id и slug — с сайта (страница товара: https://npotpz.ru/product/<slug>/), фото — goods/<id>-N.webp; price — минимальная цена, max — максимальная, sizes — размеры с ценами;
   z — части тела (разметка сайта), t — назначение, c — категория, g — тип изделия, r — порядок сайта («Популярные»).
   Медицинские версии (med:1) — отдельные товары со своей карточкой. pair — id второй версии того же изделия (бытовая ↔ медицинская): то же изделие и та же цена; по нему на странице товара будет переход.
   Одной цены мало: 7 390 ₽ стоят и сидушка, и подушка 32×32 (1/2), 9 960 ₽ — две повязки. У 199 категории head и sleep взяты у её пары 6875 (на сайте не заполнены). check — изделие то же, но цены на сайте разные: переход не делаем, пока заказчик не подтвердит. */
window.PRODUCTS=[
 {id:6878,name:"Универсальная Повязка с Микросферами Артрейд",price:9960,photos:6,z:["head","body","arms","legs","sleep"],g:"wrap",t:["varicose","joints","spine","bedsores"],c:["neckback","arms","legs","pelvis"],r:65,pair:205,slug:"povjazka-artraid-universalnaja-9-variantov-primenenija"},
 {id:800,name:"Подушка для структурирования с наполнителем из микросфер Артрейд",price:1690,photos:2,z:[],g:"pillow",t:[],c:[],r:64,slug:"podushka-dlja-strukturirovanija-s-napolnitelem-iz-mikrosfer"},
 {id:205,name:"Медицинское изделие: подушка для реабилитации и лечения (1 шт). — Чехол «Универсальный» (1 шт).",price:9960,photos:6,z:["head","body","arms","legs","sleep"],g:"wrap",t:["hyper","stroke","spine","varicose","bedsores"],c:["med","neckback","arms","legs","pelvis"],r:63,med:1,pair:6878,slug:"artraid-universalnaja-9-variantov-primenenija"},
 {id:6914,name:"Подушка из микросфер Артрейд",price:32190,photos:1,z:["head","body","sleep"],g:"pillow",t:["insomnia"],c:["sleep"],r:62,pair:4149,slug:"podushka-iz-mikrosfer-40x160-sm-artraid"},
 {id:6884,name:"Подушка-сидушка из микросфер Артрейд",price:7390,photos:5,z:["body"],g:"pillow",t:["bedsores","spine"],c:["pelvis"],r:61,pair:1214,slug:"podushka-sidushka-vosmimodulnaya"},
 {id:6883,name:"Подушка из микросфер 32×32 см Артрейд",price:10590,photos:6,z:["head","body","sleep"],g:"pillow",t:["insomnia","spine","bedsores"],c:["sleep"],r:60,pair:976,slug:"podushka-artraid-32sm-h-32sm"},
 {id:6882,name:"Подушка из микросфер 40×50 см Артрейд",price:21490,photos:6,z:["head","body","sleep"],g:"pillow",t:["insomnia","stroke","headache"],c:["sleep"],r:59,pair:235,slug:"podushka-artraid-40-sm-h-50-sm"},
 {id:6881,name:"Подушка из микросфер 50×70 см Артрейд",price:29490,photos:6,z:["head","body","sleep"],g:"pillow",t:["insomnia","stroke","headache"],c:["sleep"],r:58,check:238,slug:"podushka-artraid-50-70"},
 {id:6879,name:"Подушка из микросфер 60×40 см Артрейд",price:23490,photos:6,z:["head","body","sleep"],g:"pillow",t:["insomnia","stroke","headache"],c:["sleep"],r:57,check:6225,slug:"podushka-artraid-40-60"},
 {id:6225,name:"Медицинское изделие: подушка для реабилитации и лечения одномодульная (в комплекте защитный чехол)",price:21300,photos:5,z:["head","body","sleep"],g:"pillow",t:["varicose","spine","hyper","stroke","bedsores"],c:["med","sleep"],r:56,med:1,check:6879,slug:"medicinskoe-izdelie-podushka-dlja-reabilitacii-i-lechenija-odnomodulnaja-v-komplekte-zashhitnyj-chehol"},
 {id:4149,name:"Медицинское изделие: подушка для реабилитации и лечения трехмодульная, 160×40 см (в комплекте защитный чехол)",price:32190,photos:1,z:["head","body","sleep"],g:"pillow",t:["varicose","spine","hyper","stroke","bedsores"],c:["med","sleep"],r:55,med:1,pair:6914,slug:"podushka-40-160-sm"},
 {id:238,name:"Медицинское изделие: подушка для реабилитации и лечения одномодульная (в комплекте защитный чехол)",price:26430,photos:6,z:["head","body","sleep"],g:"pillow",t:["varicose","spine","hyper","stroke","bedsores"],c:["med","sleep"],r:54,med:1,check:6881,slug:"podushka-artraid-50sm-h-70sm-dlja-sna-i-otdyha"},
 {id:976,name:"Медицинское изделие: подушка для реабилитации и лечения одномодульная (в комплекте защитный чехол)",price:10590,photos:6,z:["head","body","sleep"],g:"pillow",t:["varicose","spine","hyper","stroke","bedsores"],c:["med","sleep"],r:53,med:1,pair:6883,slug:"podushka-artraid-32sm-h-32sm-dlja-sna-i-otdyha"},
 {id:978,name:"Подушка 32×32см из микросфер Артрейд (1/2 наполнения)",price:7390,photos:2,z:["head","body","sleep"],g:"pillow",t:["insomnia","spine","bedsores"],c:["sleep"],r:52,slug:"podushka-artraid-32sm-h-32sm-1-2-napolnenija"},
 {id:1214,name:"Медицинское изделие: подушка для реабилитации и лечения восьмимодульная (в комплекте защитный чехол)",price:7390,photos:5,z:["body"],g:"pillow",t:["varicose","spine","hyper","stroke","bedsores"],c:["med","pelvis"],r:51,med:1,pair:6884,slug:"podushka-sidushka-vosmimodulnaja"},
 {id:233,name:"Двуспальный матрас с микросферами Артрейд",price:89700,max:101670,photos:6,z:["sleep"],g:"mattress",t:["bedsores","insomnia"],c:["sleep"],r:50,sizes:[["160 см х 200 см",89700],["180 см х 200 см",99600],["200 см x 200 см",101670]],slug:"matras-dvuspalnyj-artraid-v-assortimente-dlja-sna-i-otdyha"},
 {id:231,name:"Односпальный матрас с микросферами 80×180 см Артрейд",price:25900,max:49200,photos:6,z:["sleep"],g:"mattress",t:["insomnia"],c:["sleep"],r:49,sizes:[["60 см х 140 см",29490],["70 см х 100 см",25900],["80 см х 180 см",45600],["80 см х 200 см",49200]],slug:"matras-odnospalnyj-artraid-80sm-h-180sm-dlja-sna-i-otdyha"},
 {id:1438,name:"Одеяла с микросферами Артрейд",price:59100,max:74900,photos:4,z:["sleep"],g:"mattress",t:["insomnia"],c:["sleep"],r:48,sizes:[["150 см х 215 см",59900],["180 см х 215 см",74900],["200 см х 150 см",59100]],slug:"odejalo-artraid"},
 {id:1455,name:"Капсула с микросферами 180*240 см Артрейд",price:116900,photos:4,z:["sleep"],g:"capsules",t:["insomnia"],c:["sleep"],r:47,slug:"kapsula-180h200-sm-artraid"},
 {id:229,name:"Капсула с микросферами 180х200 см Артрейд",price:99600,photos:3,z:["sleep"],g:"capsules",t:["insomnia"],c:["sleep"],r:46,slug:"kapsula-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:6877,name:"Повязка на ногу S1 Артрейд",price:9960,photos:6,z:["legs"],g:"wrap",t:["varicose"],c:["legs"],r:45,pair:209,slug:"povyazka-artraid-s1"},
 {id:207,name:"Повязка на ногу M1 Артрейд",price:13920,photos:6,z:["legs"],g:"wrap",t:["varicose"],c:["legs"],r:44,slug:"povjazka-artraid-m1-dlja-povsednevnogo-ispolzovanija"},
 {id:201,name:"Наколенник с микросферами Артрейд",price:5890,photos:6,z:["legs"],g:"wrap",t:["joints"],c:["legs"],r:43,slug:"nakolennik-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:213,name:"Сапог с микросферами Артрейд",price:15990,photos:5,z:["legs"],g:"shoes",t:["joints"],c:["legs","feet"],r:42,sizes:[["35-42",15990],["43-46",15990]],slug:"sapogi-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:1476,name:"Тапки-боты с микросферами Артрейд",price:8700,photos:6,z:["legs","sleep"],g:"shoes",t:["joints","varicose"],c:["legs","feet"],r:41,slug:"tapki-boty-artraid"},
 {id:215,name:"Тапки с микросферами Артрейд",price:7800,photos:6,z:["legs","sleep"],g:"shoes",t:["joints","varicose"],c:["legs","feet"],r:40,sizes:[["35-42",7800],["43-46",7800]],slug:"tapki-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:2910,name:"Тапки с микросферами с открытым носом Артрейд",price:6900,photos:6,z:["legs","sleep"],g:"shoes",t:["joints","varicose"],c:["legs","feet"],r:39,sizes:[["36-37",6900],["38-39",6900],["40-41",6900],["42-43",6900],["44-45",6900]],slug:"tapki-s-otkrytym-nosom-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:1444,name:"Стельки с микросферами Артрейд",price:2490,photos:6,z:["legs"],g:"shoes",t:["joints","varicose"],c:["legs","feet"],r:38,sizes:[["36-37",2490],["38-39",2490],["40-41",2490],["42-43",2490]],slug:"stelki-artraid"},
 {id:6875,name:"Маска для сна с микросферами Артрейд",price:3930,photos:6,z:["head","sleep"],g:"hats",t:["insomnia","headache"],c:["head","sleep"],r:37,pair:199,slug:"maska-dlja-sna-artraid"},
 {id:138,name:"Бандана с микросферами Артрейд",price:6900,photos:6,z:["head"],g:"hats",t:[],c:["head"],r:36,slug:"bandana-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:217,name:"Шапка с микросферами Артрейд",price:6900,photos:6,z:["head","sleep"],g:"hats",t:["hyper","headache","insomnia"],c:["head"],r:35,slug:"shapka-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:1592,name:"Шапка с микросферами G1 Артрейд",price:5900,photos:4,z:["head","sleep"],g:"hats",t:["hyper","insomnia"],c:["head"],r:34,slug:"shapka-artraid-model-g1"},
 {id:783,name:"Повязка 01 с микросферами на голову",price:3390,photos:6,z:["head"],g:"wrap",t:[],c:["head"],r:33,slug:"povjazka-artraid-obodok-na-golovu-01"},
 {id:197,name:"Рогалик на шею с микросферами Артрейд",price:8610,photos:6,z:["head","body"],g:"pillow",t:[],c:["neckback","neck"],r:32,slug:"rogalik-na-sheju-artraid-dlja-povsednevnego-ispolzovanija"},
 {id:1450,name:"Шейный бандаж с микросферами",price:3590,photos:6,z:["head","body"],g:"wrap",t:["spine"],c:["neckback","neck"],r:31,slug:"shejnyj-bandazh-artraid"},
 {id:140,name:"Шейный бандаж с микросферами Артрейд",price:9290,photos:6,z:["head","body"],g:"wrap",t:["spine"],c:["neckback","neck"],r:30,slug:"bandazh-shejnyj-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:227,name:"Женский пушап с микросферами Артрейд",price:3030,photos:6,z:["body"],g:"vests",t:[],c:["neckback"],r:29,slug:"pushap-zhenskij-artraid-dlja-povsednevnogo-primenenija"},
 {id:1459,name:"Жилет с микросферами модели U Артрейд",price:12890,photos:6,z:["body"],g:"vests",t:["spine","joints"],c:["neckback"],r:28,slug:"zhilet-model-u-artraid"},
 {id:211,name:"Пояс поясничный с микросферами Артрейд",price:5500,photos:6,z:["body","sleep"],g:"wrap",t:["joints","spine"],c:["neckback","lumbar"],r:27,sizes:[["120 см х 14 см",5500],["150 см х 14 см",5500],["170 см х 14 см",5500]],slug:"pojas-pojasnichnyj-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:219,name:"Шорты с микросферами Артрейд",price:19500,photos:6,z:["body"],g:"vests",t:[],c:["pelvis"],r:26,sizes:[["S(44-46)",19500],["M(48-50)",19500],["U(52-54)",19500]],slug:"shorty-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:223,name:"Мужская накладка с микросферами Артрейд",price:4690,photos:3,z:["body"],g:"vests",t:[],c:["pelvis"],r:25,slug:"nakladka-muzhskaja-artraid-povsednevnogo-primenenija"},
 {id:225,name:"Накладка женская с микросферами Артрейд",price:4690,photos:4,z:["body"],g:"vests",t:[],c:["pelvis"],r:24,slug:"nakladka-zhenskaja-artraid-povsednevnogo-primenenija"},
 {id:203,name:"Налокотник с микросферами Артрейд",price:5900,photos:6,z:["arms"],g:"wrap",t:["joints"],c:["arms"],r:23,slug:"nalokotnik-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:148,name:"Муфта с микросферами Артрейд",price:8610,photos:6,z:["arms"],g:"wrap",t:[],c:["arms"],r:22,slug:"mufta-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:144,name:"Варежка с микросферами Артрейд",price:4920,photos:6,z:["arms"],g:"wrap",t:[],c:["arms"],r:21,slug:"varezhki-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:221,name:"Напульсник с микросферами Артрейд",price:1950,photos:6,z:["arms"],g:"wrap",t:["hyper"],c:["arms"],r:20,slug:"napulsnik-artraid-dlja-povsednevnogo-ispolzovanija"},
 {id:1586,name:"Подушка Артрейд для животных с бортом (d 60 см)",price:10590,photos:4,z:[],g:"pets",t:[],c:[],r:19,slug:"podushka-artraid-dlja-zhivotnyh-s-bortom-d-60-sm"},
 {id:1583,name:"Подушка для животных (d 60 см) Артрейд",price:7620,photos:3,z:[],g:"pets",t:[],c:[],r:18,slug:"podushka-artraid-dlja-zhivotnyh-d-60-sm"},
 {id:1590,name:"Накидка на сиденье с микросферами Артрейд",price:18490,photos:1,z:[],g:"pillow",t:[],c:[],r:17,slug:"nakidka-na-sidene-artraid"},
 {id:1464,name:"Чехол для телефона с микросферами Артрейд",price:2200,photos:3,z:[],g:"covers",t:[],c:[],r:16,slug:"chehol-dlja-telefona-artraid"},
 {id:1488,name:"Чехол для матраса Артрейд",price:2130,max:7890,photos:1,z:[],g:"covers",t:[],c:[],r:15,sizes:[["60 см х 140 см",2850],["70 см х 100 см",2130],["80 см х 180 см",3660],["80 см х 200 см",4110],["150 см х 215 см",5820],["160 см х 180 см",6630],["160 см х 200 см",7890],["180 см х 215 см",7620]],slug:"chehol-dlja-matrasa-artraid"},
 {id:1484,name:"Чехол для одеяла Артрейд",price:4740,max:5820,photos:1,z:[],g:"covers",t:[],c:[],r:14,sizes:[["150 см х 215 см",4740],["180 см х 215 см",5820]],slug:"chehol-dlja-odejala-artraid"},
 {id:1479,name:"Чехол для подушки Артрейд",price:600,max:1320,photos:1,z:[],g:"covers",t:[],c:[],r:13,sizes:[["32 см х 32 см",600],["40 см х 50 см",870],["40 см х 60 см",780],["50 см х 70 см",1320]],slug:"chehol-dlja-podushki-artraid"},
 {id:2200,name:"Чехол на подушку из ткани страйп-сатин",price:600,max:1500,photos:1,z:[],g:"covers",t:[],c:[],r:12,sizes:[["32 см х 32 см",600],["40 см х 50 см",1320],["50 см х 70 см",1500]],slug:"chehol-na-podushku-iz-tkani-strajp-satin"},
 {id:2195,name:"Чехол на одеяло из ткани страйп-сатин",price:12900,max:13500,photos:1,z:[],g:"covers",t:[],c:[],r:11,sizes:[["150 см х 215 см",12900],["180 см х 215 см",13500]],slug:"chehol-na-odejalo-iz-tkani-strajp-satin"},
 {id:2193,name:"Чехол на матрас двуспальный из ткани страйп-сатин Артрейд",price:13650,photos:1,z:[],g:"covers",t:[],c:[],r:10,slug:"chehol-na-matras-dvuspalnyj-iz-tkani-strajp-satin"},
 {id:2191,name:"Чехол на матрас односпальный из ткани страйп-сатин",price:8700,photos:1,z:[],g:"covers",t:[],c:[],r:9,slug:"chehol-na-matras-odnospalnyj-iz-tkani-strajp-satin"},
 {id:2189,name:"Чехол на маску из ткани страйп-сатин Артрейд",price:1500,photos:1,z:[],g:"covers",t:[],c:[],r:8,slug:"chehol-na-masku-iz-tkani-strajp-satin"},
 {id:2187,name:"Чехол на тапки из ткани страйп сатин Артрейд",price:3990,photos:1,z:[],g:"covers",t:[],c:[],r:7,sizes:[["35-42",3990],["43-46",3990]],slug:"chehol-na-tapki-iz-tkani-strajp-satin"},
 {id:2185,name:"Чехол на универсальную повязку Артрейд",price:2670,photos:1,z:[],g:"covers",t:[],c:[],r:6,slug:"chehol-na-universalnuju-povjazku-artraid-iz-tkani-strajp-satin"},
 {id:2183,name:"Чехол для повязки на ногу из ткани стайп сатин Артрейд",price:2220,photos:1,z:[],g:"covers",t:[],c:[],r:5,slug:"chehol-dlja-povjazki-na-nogu-iz-tkani-strajp-satin"},
 {id:2177,name:"Чехол на шапку из ткани страйп-сатин Артрейд",price:2220,photos:2,z:[],g:"covers",t:[],c:[],r:4,slug:"chehol-na-shapku-iz-tkani-strajp-satin"},
 {id:235,name:"Медицинское изделие: подушка для реабилитации и лечения одномодульная (в комплекте защитный чехол)",price:21490,photos:6,z:["head","body","sleep"],g:"pillow",t:["varicose","spine","hyper","stroke","bedsores"],c:["med","sleep"],r:3,med:1,pair:6882,slug:"podushka-artraid-40sm-h-50sm-dlja-sna-i-otdyha"},
 {id:209,name:"Медицинское изделие: подушка для реабилитации и лечения (1 шт). — Чехол «Повязка на ногу S1» (1 шт).",price:9960,photos:6,z:["legs"],g:"wrap",t:["stroke","varicose","bedsores"],c:["med","legs"],r:2,med:1,pair:6877,slug:"povjazka-artraid-s1-dlja-povsednevnogo-ispolzovanija"},
 {id:199,name:"Медицинское изделие: подушка для реабилитации и лечения (1 шт). — Чехол «Маска» (1 шт).",price:3930,photos:6,z:["head","sleep"],g:"hats",t:["hyper","stroke","varicose","bedsores"],c:["med","head","sleep"],r:1,med:1,pair:6875,slug:"maska-dlja-sna-artraid-dlja-povsednevnogo-ispolzovanija"}];
PRODUCTS.forEach(p=>{p.base=(window.GOODS||'')+'goods/';
 p.rating='5,0';}); /* рейтинг с npotpz.ru (27.12): в разметке всех 65 страниц товара одно и то же — 5 из 5, 96 отзывов; своих оценок у товаров на сайте нет */
/* ПРИМЕР СКИДКИ, не настоящие цены: показываем, как выглядит карточка со скидкой (просьба 27.12). Перед запуском убрать или заменить ценами заказчика */
Object.entries({800:1890,6884:8210,233:99700,207:15470,2910:7670}).forEach(([id,old])=>{PRODUCTS.find(p=>p.id==id).old=old;});
/* варианты — от дешёвого к дорогому */
window.sortVariants=p=>{const F=f=>f&&f.sort((a,b)=>a[2]-b[2]);F(p.fills);p.sizes?.forEach(s=>F(s[2]));p.sizes?.sort((a,b)=>a[1]-b[1]);};
window.MORE_STEP=2; /* телефон: «Показать ещё» добавляет вдвое больше — 8 карточек в один столбец, 16 в два */
/* вторая версия товара или null */
window.pairOf=p=>p.pair?PRODUCTS.find(x=>x.id===p.pair):null;
/* Наполнение относится к размеру: подушка 32×32 — одна карточка, 2/3 или 1/2 объёма выбирается по кнопке «В корзину» (variants.js). На сайте это две карточки, 6883 и 978;
   вернуть вторую в каталог — удалить блок. inside — товар в каталоге отдельно не показывается, но находится поиском */
{const a=PRODUCTS.find(p=>p.id===6883),b=PRODUCTS.find(p=>p.id===978);a.fills=[['Плотнее и выше','Заполнена на 2/3, держит форму. Подойдёт, если вы привыкли к высокой подушке.',a.price],['Мягче и ниже','Заполнена наполовину, легко сминается. Подойдёт, если вы привыкли к низкой подушке.',b.price]];a.price=b.price;b.inside=a.id;}
/* short — короткое название для карточки: сначала то, чем изделие отличается (размер — с первого фото товара на сайте). Полное название с сайта — в подсказке, в поиске и для юристов в name;
   order — порядок фото: у 6225 первым на сайте стоит предупреждение, ставим первым фото самой подушки */
Object.entries({205:'Подушка с чехлом «Универсальный» для реабилитации и лечения',6225:'Подушка 60×40 см для реабилитации и лечения',4149:'Подушка 160×40 см для реабилитации и лечения',238:'Подушка 50×70 см для реабилитации и лечения',976:'Подушка 32×32 см для реабилитации и лечения',1214:'Подушка 38×45 см для реабилитации и лечения',235:'Подушка 40×50 см для реабилитации и лечения',209:'Подушка с чехлом «Повязка на ногу S1» для реабилитации и лечения',199:'Подушка с чехлом «Маска» для реабилитации и лечения'}).forEach(([id,s])=>{PRODUCTS.find(p=>p.id==id).short=s;});
PRODUCTS.find(p=>p.id===6225).order=[4,1,2,3,5];
PRODUCTS.forEach(sortVariants);
/* семейство «Подушка из микросфер»: одна страница товара, размер и наполнение выбираются на ней */
Object.entries({6883:'32-soft',978:'32-soft',6882:'4050',6879:'6040',6881:'5070',6914:'40160',976:'32-med',235:'4050-med',4149:'40160-med'}).forEach(([id,h])=>{PRODUCTS.find(p=>p.id==id).href='../product/product.html#'+h;});
/* страницы других товаров (../product/items.js) */
Object.entries({6875:'maska',199:'maska-med',6878:'povyazka',205:'povyazka-med',211:'poyas',231:'matras',2910:'tapki',1459:'zhilet',1488:'chehol',1586:'lezhanka'}).forEach(([id,h])=>{PRODUCTS.find(p=>p.id==id).href='../product/product.html#'+h;});
