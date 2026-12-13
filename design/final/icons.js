/* Иконки 24×24, штрих 2, цвет currentColor. Использование: <i data-icon="chevron-right" data-size="20"></i>
   Список растёт по мере сборки компонентов; страница components.html показывает все. */
window.ICONS={
 'chevron-right':'<path d="m9 6 6 6-6 6"/>',
 'chevron-left':'<path d="m15 6-6 6 6 6"/>',
 'chevron-down':'<path d="m6 9 6 6 6-6"/>',
 'chevron-up':'<path d="m6 15 6-6 6 6"/>',
 'close':'<path d="M6 6l12 12M18 6 6 18"/>',
 'search':'<circle cx="11" cy="11" r="6"/><path d="m20 20-4-4"/>'
};
window.hydrateIcons=(root=document)=>root.querySelectorAll('[data-icon]').forEach(el=>{
 const p=window.ICONS[el.dataset.icon];if(!p)return;const s=el.dataset.size||24;
 el.innerHTML=`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 el.classList.add('ico');});
hydrateIcons();
