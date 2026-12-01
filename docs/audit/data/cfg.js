const {devices}=require('playwright');
const ua=devices['iPhone 15 Pro'].userAgent;
exports.DEV={
 mini:{...devices['iPhone 13 Mini']},
 p17:{viewport:{width:402,height:681},screen:{width:402,height:874},deviceScaleFactor:3,isMobile:true,hasTouch:true,userAgent:ua},
 d1366:{viewport:{width:1366,height:768}},
 d1920:{viewport:{width:1920,height:1080}},
};
exports.NAME={mini:'iPhone 13 mini · 375×812',p17:'iPhone 17 Pro · 402×874',d1366:'Десктоп 1366×768',d1920:'Десктоп 1920×1080'};
const B='https://npotpz.ru';
exports.PAGES={
 catalog:B+'/catalog/',
 category:B+'/catalog/dlya-poyasnicy/',
 longname:B+'/product/medicinskoe-izdelie-podushka-dlja-reabilitacii-i-lechenija-dvenadcatimodulnaja-40-sm-h-50-sm-10-sht-v-komplekte-zashhitnyj-chehol/',
 kith1:B+'/product/maska-dlja-sna-artraid-dlja-povsednevnogo-ispolzovanija/',
 matras:B+'/product/matras-dvuspalnyj-artraid-v-assortimente-dlja-sna-i-otdyha/',
 chehol:B+'/product/chehol-dlja-matrasa-artraid/',
 univ:B+'/product/povjazka-artraid-universalnaja-9-variantov-primenenija/',
};
