/* Поведение при прокрутке:
   · шапка прячется при прокрутке вниз и возвращается при прокрутке вверх;
   · блок Filters прилипает: под шапкой, а когда шапка спрятана — к самому верху; под ним фон слегка размыт;
   · крошки, заголовок и карточки фильтра просто уходят вверх вместе со страницей. */
(()=>{
 const hdr=document.querySelector('.hdr'),fl=document.querySelector('.filters');if(!hdr||!fl)return;
 const root=document.documentElement;let lastY=scrollY,tick=false;
 const setH=()=>root.style.setProperty('--hh',hdr.offsetHeight+'px');
 const upd=()=>{tick=false;const y=scrollY;
  if(Math.abs(y-lastY)>=6||window.hdrFixed?.()){const hide=!window.hdrFixed?.()&&y>lastY&&y>hdr.offsetHeight;hdr.classList.toggle('hid',hide);root.classList.toggle('hdr-hid',hide);lastY=y;}
  hdr.classList.toggle('lift',y>0);
  const top=parseFloat(getComputedStyle(fl).top)||0;
  fl.classList.toggle('stuck',y>0&&fl.getBoundingClientRect().top<=top+0.5);};
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd);}},{passive:true});
 addEventListener('resize',()=>{setH();upd();});
 setH();upd();
})();
