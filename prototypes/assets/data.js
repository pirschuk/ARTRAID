/* Данные прототипов. Цены и число отзывов взяты с npotpz.ru (04.12.2026);
   рейтинги и сроки доставки — пример для черновика. */
window.ART = window.ART || {};
ART.PHONE = '8 800 333-16-60';
ART.PHONE_TEL = 'tel:88003331660';
ART.HOURS = 'ежедневно 8:00–21:00 МСК';
ART.RU = 'РЗН 2024/24297 от 23.12.2024';

ART.ZONES = [
  { id: 'head', name: 'Голова и сон', icon: 'bi-moon-stars' },
  { id: 'neck', name: 'Шея и плечи', icon: 'bi-person' },
  { id: 'back', name: 'Спина и поясница', icon: 'bi-person-standing' },
  { id: 'arms', name: 'Руки и локти', icon: 'bi-hand-index' },
  { id: 'legs', name: 'Колени и ноги', icon: 'bi-person-walking' },
  { id: 'feet', name: 'Стопы', icon: 'bi-thermometer-half' }
];

ART.TASKS = [
  { id: 'joints', name: 'Суставы' },
  { id: 'veins', name: 'Тяжесть в ногах' },
  { id: 'sleep', name: 'Сон и отдых' },
  { id: 'warm', name: 'Тепло каждый день' },
  { id: 'care', name: 'Уход за лежачими' }
];

ART.GROUPS = [
  { id: 'pillow', name: 'Подушки' },
  { id: 'wear', name: 'Повязки и пояса' },
  { id: 'shoes', name: 'Обувь и стельки' },
  { id: 'sleep', name: 'Для сна' },
  { id: 'clothes', name: 'Одежда' }
];

ART.P = [
  { id: 'povyazka', name: 'Универсальная повязка', sub: '9 способов закрепить: колени, спина, шея, плечи', price: 9960, group: 'wear',
    zones: ['neck', 'back', 'arms', 'legs', 'feet'], tasks: ['joints', 'warm', 'care'], med: true, reviews: 86, rating: 4.8, hit: true,
    sizes: [{ n: '38×45 см', p: 9960 }], use: 'Днём и ночью' },
  { id: 'poyas', name: 'Пояс поясничный', sub: 'Мягкий пояс на липучке для поясницы', price: 5500, group: 'wear',
    zones: ['back'], tasks: ['warm', 'joints'], med: false, reviews: 45, rating: 4.7, hit: true,
    sizes: [{ n: 'S', p: 5500 }, { n: 'M', p: 5500 }, { n: 'L', p: 5500 }, { n: 'XL', p: 5500 }, { n: 'XXL', p: 5500 }], use: 'Днём, под одежду' },
  { id: 'pod32', name: 'Подушка 32×32 см', sub: 'Компактная, для шеи, спины и в дорогу', price: 10590, group: 'pillow',
    zones: ['neck', 'back', 'head'], tasks: ['sleep', 'joints', 'care'], med: true, reviews: 112, rating: 4.9, hit: true,
    sizes: [{ n: 'Полное наполнение', p: 10590 }, { n: '½ наполнения', p: 7390 }], use: 'Сон, отдых, дорога' },
  { id: 'pod4050', name: 'Подушка 40×50 см', sub: 'Для сна, принимает форму шеи и головы', price: 21490, group: 'pillow',
    zones: ['head', 'neck'], tasks: ['sleep'], med: true, reviews: 112, rating: 4.9,
    sizes: [{ n: '40×50 см', p: 21490 }], use: 'Сон' },
  { id: 'pod5070', name: 'Подушка 50×70 см', sub: 'Большая подушка для сна', price: 29490, group: 'pillow',
    zones: ['head', 'neck'], tasks: ['sleep'], med: true, reviews: 112, rating: 4.8,
    sizes: [{ n: '50×70 см', p: 29490 }], use: 'Сон' },
  { id: 'maska', name: 'Маска для сна', sub: 'Мягкая маска на глаза и лоб', price: 3930, group: 'sleep',
    zones: ['head'], tasks: ['sleep'], med: true, reviews: 95, rating: 4.8, hit: true,
    sizes: [{ n: 'Универсальный', p: 3930 }], use: 'Сон, отдых' },
  { id: 's1', name: 'Повязка на ногу S1', sub: 'Охватывает голень от щиколотки до колена', price: 9960, group: 'wear',
    zones: ['legs'], tasks: ['veins', 'warm'], med: true, reviews: 24, rating: 4.7,
    sizes: [{ n: 'S1', p: 9960 }], use: 'Вечером и ночью' },
  { id: 'tapki', name: 'Тапки', sub: 'Домашние тапки с тёплой стелькой', price: 7800, group: 'shoes',
    zones: ['feet'], tasks: ['warm', 'veins'], med: false, reviews: 68, rating: 4.8, hit: true,
    sizes: ['36–37', '38–39', '40–41', '42–43', '44–46'].map(n => ({ n, p: 7800 })), use: 'Дома' },
  { id: 'boty', name: 'Тапки-боты', sub: 'Закрывают щиколотку, держат тепло', price: 8700, group: 'shoes',
    zones: ['feet', 'legs'], tasks: ['warm', 'veins'], med: false, reviews: 68, rating: 4.7,
    sizes: ['36–37', '38–39', '40–41', '42–43', '44–46'].map(n => ({ n, p: 8700 })), use: 'Дома' },
  { id: 'nakolennik', name: 'Наколенник', sub: 'Мягкий наколенник на липучках', price: 5890, group: 'wear',
    zones: ['legs'], tasks: ['joints', 'warm'], med: false, reviews: 13, rating: 4.6,
    sizes: [{ n: 'S–M', p: 5890 }, { n: 'L–XL', p: 5890 }], use: 'Днём' },
  { id: 'shapka', name: 'Шапка', sub: 'Тёплая шапка для дома и сна', price: 6900, group: 'clothes',
    zones: ['head'], tasks: ['warm', 'sleep'], med: false, reviews: 62, rating: 4.7,
    sizes: [{ n: 'Универсальный', p: 6900 }], use: 'Дома, сон' },
  { id: 'bandazh', name: 'Шейный бандаж', sub: 'Мягкий воротник на шею и плечи', price: 3590, group: 'wear',
    zones: ['neck'], tasks: ['warm', 'joints'], med: false, reviews: 22, rating: 4.6,
    sizes: [{ n: 'Универсальный', p: 3590 }], use: 'Днём и вечером' },
  { id: 'sidushka', name: 'Подушка-сидушка', sub: 'Восемь модулей, для стула и коляски', price: 7390, group: 'pillow',
    zones: ['back'], tasks: ['care', 'joints'], med: true, reviews: 23, rating: 4.8,
    sizes: [{ n: '38×45 см', p: 7390 }], use: 'Сидя' },
  { id: 'stelki', name: 'Стельки', sub: 'В любую обувь, вырезаются по размеру', price: 2490, group: 'shoes',
    zones: ['feet'], tasks: ['warm'], med: false, reviews: 10, rating: 4.5,
    sizes: [{ n: '36–41', p: 2490 }, { n: '42–46', p: 2490 }], use: 'На улице' },
  { id: 'zhilet', name: 'Жилет', sub: 'Согревает спину и грудь', price: 12890, group: 'clothes',
    zones: ['back', 'neck'], tasks: ['warm'], med: false, reviews: 27, rating: 4.7,
    sizes: ['S', 'M', 'L', 'XL'].map(n => ({ n, p: 12890 })), use: 'Дома, на улице' },
  { id: 'matras', name: 'Матрас двуспальный', sub: 'Для лежачих и для крепкого сна', price: 89700, group: 'sleep',
    zones: ['back', 'head', 'legs'], tasks: ['care', 'sleep'], med: false, reviews: 39, rating: 4.9, big: true,
    sizes: [{ n: '140×200', p: 89700 }, { n: '160×200', p: 95700 }, { n: '180×200', p: 101670 }], use: 'Сон, уход' }
];
ART.P.forEach(p => { p.img = 'img/' + p.id + '.webp'; });
ART.byId = id => ART.P.find(p => p.id === id);
