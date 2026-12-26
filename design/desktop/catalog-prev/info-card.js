/* Info_Card_Component: карточка с иконкой — иконка 24 синяя в белой плашке 48 (r12) · 12 · заголовок 18/24 Bold · 4 · текст 14/20.
   infoCardHTML({icon,title,text}) → строка; после вставки — hydrateIcons. Лежит на светлой подложке (цвет фона страницы), радиус 16, отступы 16.
   Content_Sheet_Component — класс .content-sheet: белая подложка на всю ширину экрана, скругление 32, отступы 24 / 16; заголовок секции 24/32 Bold, под ним 16. */
window.infoCardHTML=c=>`<div class="info-card" data-c="Info_Card_Component"><span class="ic-box"><i data-icon="${c.icon}"></i></span><b>${c.title}</b><span class="ic-text">${c.text}</span></div>`;
/* Image_Card_Component: карточка с картинкой — белая, r24, отступы 16; картинка 180×180 по центру (r16, вписана) · 12 · заголовок 16/24 Bold · 4 · текст 16/24 серым; текст слева.
   imageCardHTML({img,title,text}) → строка. */
window.imageCardHTML=c=>`<div class="img-card" data-c="Image_Card_Component"><img src="${c.img}" alt="" width="180" height="180" loading="lazy"><b>${c.title}</b><span>${c.text}</span></div>`;
