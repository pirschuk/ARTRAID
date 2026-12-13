/* View_Switch_Component: переключатель вида каталога (1 или 2 столбца) */
window.initViewSwitch=(root,onChange)=>root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 root.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 onChange&&onChange(+b.dataset.cols);});
