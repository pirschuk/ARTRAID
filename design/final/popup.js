/* Callback_Popup_Component: поп-ап «Заказать звонок» — как «Заказ в 1 клик» на странице товара npotpz.ru:
   синяя карточка, имя, телефон, два согласия, красная кнопка, красный крестик в углу.
   Открывается по любому элементу с data-callback. Закрытие: крестик, фон, Esc. Фокус возвращается на кнопку, с которой открыли. */
(()=>{
 const fmt=v=>{let d=v.replace(/\D/g,'');if(d[0]==='7'||d[0]==='8')d=d.slice(1);d=d.slice(0,10);
  let r='+7';if(d.length)r+=' ('+d.slice(0,3);if(d.length>=3)r+=')';if(d.length>3)r+=' '+d.slice(3,6);if(d.length>6)r+='-'+d.slice(6,8);if(d.length>8)r+='-'+d.slice(8,10);return d.length?r:''};
 const html=`<div class="popup-overlay" role="presentation"><div class="popup" role="dialog" aria-modal="true" aria-labelledby="puT">
  <button class="btn btn-primary accent m icon popup-close" type="button" aria-label="Закрыть"><i data-icon="close"></i></button>
  <form class="popup-form" novalidate>
   <h2 class="popup-title" id="puT">Заказать звонок</h2>
   <div class="popup-fields">
    <label class="popup-field"><input name="name" type="text" autocomplete="name" placeholder="Введите ваше имя" aria-label="Имя"><i data-icon="user"></i></label>
    <div><label class="popup-field"><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 (912) 345-67-89" aria-label="Телефон" required><i data-icon="phone"></i></label><p class="popup-err" data-e="phone" hidden>Введите номер полностью</p></div>
   </div>
   <div class="popup-checks">
    <div><label class="popup-check"><input type="checkbox" name="pd" required><span>Даю <a href="#">согласие</a> на обработку персональных данных</span></label><p class="popup-err" data-e="pd" hidden>Без согласия мы не сможем перезвонить</p></div>
    <label class="popup-check"><input type="checkbox" name="ads"><span>Даю <a href="#">согласие</a> на получение рекламных и информационных рассылок от компании</span></label>
   </div>
   <button class="btn btn-primary accent block" type="submit">Заказать звонок</button>
  </form>
  <div class="popup-done" hidden><h2 class="popup-title">Спасибо!</h2><p class="popup-text">Перезвоним в течение 15 минут. Звонок бесплатный.</p><button class="btn btn-primary accent block" type="button" data-close>Закрыть</button></div>
 </div></div>`;
 let ov=null,opener=null;
 const close=()=>{if(!ov)return;ov.remove();ov=null;document.documentElement.style.overflow='';document.removeEventListener('keydown',key);opener&&opener.focus&&opener.focus();};
 const key=e=>{if(e.key==='Escape'){close();return;}if(e.key!=='Tab'||!ov)return;
  const f=[...ov.querySelectorAll('button,input,a[href]')].filter(x=>x.offsetParent&&!x.disabled);if(!f.length)return;
  const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}};
 window.openCallbackPopup=(from)=>{if(ov)return;opener=from||document.activeElement;
  const t=document.createElement('div');t.innerHTML=html;ov=t.firstElementChild;document.body.appendChild(ov);hydrateIcons(ov);
  document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);
  const form=ov.querySelector('form'),ph=form.phone;
  ov.addEventListener('mousedown',e=>{if(e.target===ov)close();});
  ov.querySelector('.popup-close').addEventListener('click',close);
  ov.querySelector('[data-close]').addEventListener('click',close);
  ph.addEventListener('input',()=>{ph.value=fmt(ph.value);ov.querySelector('[data-e=phone]').hidden=true;ph.closest('.popup-field').classList.remove('bad')});
  form.pd.addEventListener('change',()=>{ov.querySelector('[data-e=pd]').hidden=true});
  form.addEventListener('submit',e=>{e.preventDefault();
   const okP=ph.value.replace(/\D/g,'').length===11,okC=form.pd.checked;
   ov.querySelector('[data-e=phone]').hidden=okP;ph.closest('.popup-field').classList.toggle('bad',!okP);ov.querySelector('[data-e=pd]').hidden=okC;
   if(!okP){ph.focus();return;}if(!okC){form.pd.focus();return;}
   form.hidden=true;const d=ov.querySelector('.popup-done');d.hidden=false;d.querySelector('button').focus();});
  setTimeout(()=>ov&&ov.querySelector('input[name=name]').focus(),0);};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-callback]');if(b){e.preventDefault();openCallbackPopup(b);}});
})();
