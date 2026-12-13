/* Product_Sheet: белая подложка со всей шапкой страницы товара — карточка размера L из каталога (Product_Card_Component).
   productSheetHTML({name,price,old,desc,photos,photoBase,rating,reviews,more}) → строка; после вставки — hydrateIcons + initProductCards.
   photoBase — путь к фото (<photoBase>-N.webp); more — значение data-sheet кнопки «Подробнее». */
window.productSheetHTML=p=>{
 const ic=(n,s)=>`<i data-icon="${n}"${s?` data-size="${s}"`:''}></i>`,n=p.photos||1;
 return `<section class="product-sheet" data-c="Product_Sheet"><article class="pcard" data-c="Product_Card_Component · L">
  <div class="pc-photo"><div class="pc-gal">${Array.from({length:n},(_,i)=>`<div class="pc-sl"><img src="${p.photoBase}-${i+1}.webp" alt="${i?'':p.name}"${i?' loading="lazy"':''}></div>`).join('')}</div>
   <div class="pc-tags"><a class="tag tag-rating" href="#reviews" aria-label="Рейтинг ${p.rating}, ${p.reviews} отзывов">${ic('star',20)}${p.rating}</a></div>
   <button class="pc-fav" type="button" aria-pressed="false" aria-label="В избранное">${ic('heart')}</button></div>
  <div class="pc-dots" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i${i?'':' class="on"'}></i>`).join('')}</div>
  <div class="pc-body"><div class="pc-text"><div class="pc-pr"><b class="pc-price${p.old?' sale':''}">${fmtPrice(p.price)}</b>${p.old?`<s class="pc-old"><span class="sr">Старая цена </span>${fmtPrice(p.old)}</s>`:''}</div>
   <h1 class="pc-name">${p.name}</h1><p class="ps-desc">${p.desc}</p></div>
   <div class="ps-more"><button class="btn btn-text" type="button" data-sheet="${p.more||'full'}">Подробнее</button></div></div></article></section>`};
