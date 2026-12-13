/* Иконки 24×24, штрих 2, цвет currentColor. Использование: <i data-icon="chevron-right" data-size="20"></i>
   Список растёт по мере сборки компонентов; страница components.html показывает все. */
window.ICONS={
 'chevron-right':'<path d="m9 6 6 6-6 6"/>',
 'chevron-left':'<path d="m15 6-6 6 6 6"/>',
 'chevron-down':'<path d="m6 9 6 6 6-6"/>',
 'chevron-up':'<path d="m6 15 6-6 6 6"/>',
 'close':'<path d="M6 6l12 12M18 6 6 18"/>',
 'sort':'<path d="M8 5v14M4 15l4 4 4-4M16 19V5M12 9l4-4 4 4"/>',
 'view-1':'<rect x="5" y="5" width="14" height="14" rx="3"/>',
 'view-2':'<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>',
 'filters':'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 'cart':'<path d="M3 4h2l2.4 11h11l2-8H6.3"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
 'search':'<circle cx="11" cy="11" r="6"/><path d="m20 20-4-4"/>'
};
window.hydrateIcons=(root=document)=>root.querySelectorAll('[data-icon]').forEach(el=>{
 const p=window.ICONS[el.dataset.icon];if(!p)return;const s=el.dataset.size||24;
 el.innerHTML=`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
 el.classList.add('ico');});
hydrateIcons();
