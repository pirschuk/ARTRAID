/* Mini_Product_Component: мини-блок товара, появляется под шапкой, когда блок с фото ушёл за верх экрана.
   Слева фото 48×64 (3:4, r8), справа: название (16/24 Medium, 1 строка) · 4 · звезда с рейтингом и цена (18/24 Bold, красная при скидке) в одну строку через 12.
   Белая подложка на всю ширину, отступы 8 / 16, скругление снизу 24; под шапкой, а когда шапка спрятана — у самого верха.
   miniProductHTML({img,name,rating,price,old}) → строка. По нажатию страница плавно прокручивается наверх, к фото (обработчик — на странице). */
window.miniProductHTML=p=>`<div class="mini-prod off" data-c="Mini_Product_Component" role="button" tabindex="0" aria-label="Наверх, к фото" aria-hidden="true"><img src="${p.img}" alt="" width="48" height="64"><div class="mp-t"><b class="mp-name">${p.name}</b><div class="mp-row"><span class="mp-rate"><i data-icon="star" data-size="16"></i>${p.rating}</span><span class="mp-price${p.old?' sale':''}">${fmtPrice(p.price)}</span></div></div></div>`;
