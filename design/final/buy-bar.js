/* Buy_Bar_Component: нижняя панель покупки страницы товара, закреплена внизу экрана.
   Две кнопки Button L в одну линию, равной ширины, через 12: слева «Купить в 1 клик» (Secondary, открывает Callback_Popup — data-callback), справа «В корзину» (Primary accent; после нажатия — счётчик, как в карточке).
   Подложка белая на всю ширину (max 480), скругление сверху 24, отступы 12 / 16 (+ safe-area), тень. buyBarHTML(qty, подпись левой кнопки) → строка; .pp-act синхронизируется со счётчиком страницы. */
window.buyBarHTML=(qty,call='Купить в 1 клик')=>`<div class="buy-bar" data-c="Buy_Bar_Component"><button class="btn btn-secondary" type="button" data-callback>${call}</button><div class="pp-act">${pcBuyHTML(qty)}</div></div>`;
