(()=>{
 if(document.querySelector('.privacy-copy')){
  const menu=document.querySelector('.header .menu'),nav=document.querySelector('.header .nav');
  menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
  return;
 }
 const key='kstaati-notice-v1';
 try{if(sessionStorage.getItem(key)==='closed')return}catch{}
 const note=document.createElement('aside');
 note.className='privacy-note';
 note.setAttribute('aria-label','Конфиденциальность');
 note.innerHTML='<div>Для загрузки страниц хостинг получает технические данные. Выбор оформления и закрытие уведомления запоминаются во вкладке.<a href="'+new URL('../privacy/',document.currentScript.src).href+'">Политика конфиденциальности</a></div><button type="button">Понятно</button>';
 document.body.append(note);
 const spacer=document.createElement('div');
 spacer.setAttribute('aria-hidden','true');
 document.body.append(spacer);
 const reserve=()=>{spacer.style.height=note.offsetHeight+36+'px'};
 reserve();
 window.addEventListener('resize',reserve);
 function close(){
  try{sessionStorage.setItem(key,'closed')}catch{}
  window.removeEventListener('resize',reserve);
  document.removeEventListener('keydown',escape);
  note.remove();spacer.remove()
 }
 function escape(e){if(e.key==='Escape'&&!document.querySelector('.menu[aria-expanded="true"]'))close()}
 document.addEventListener('keydown',escape);
 note.querySelector('button').addEventListener('click',close);
 window.addEventListener('pageshow',()=>{try{if(sessionStorage.getItem(key)==='closed')close()}catch{}})
})();
