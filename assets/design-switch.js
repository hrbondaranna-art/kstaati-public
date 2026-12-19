(()=>{const s=document.getElementById('liquid-glass'),b=document.getElementById('design-switch'),m=document.querySelector('.header .menu'),n=document.querySelector('.header .nav');if(!s||!b)return;function set(v){v=v==='liquid'?'liquid':'white';s.media=v==='liquid'?'all':'not all';b.setAttribute('aria-checked',String(v==='liquid'));try{sessionStorage.setItem('kstaati-design',v)}catch(e){}}b.addEventListener('click',()=>{const v=b.getAttribute('aria-checked')==='true'?'white':'liquid';set(v);if(window.parent!==window)parent.postMessage({kstaatiDesign:v},'*')});set(s.media==='all'?'liquid':'white');document.addEventListener('click',e=>{if(m?.getAttribute('aria-expanded')==='true'&&!e.target.closest('.header-controls')){n.classList.remove('open');m.setAttribute('aria-expanded','false')}});})();
;(()=>{
 const cards='.service,.paper,.trust,.editorial-journal,.independent-candidate,.pricing-panel,.course,.candidate,.jcard,.process-step,.product-topics article,.product-note,.product-intro,.price-block,.dash-panel,.crystal-channel,.task-picks button';
 const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 let active, frame, x;
 function reset(){
   cancelAnimationFrame(frame);frame=0;
   active?.style.removeProperty('--pointer-x'); active=null;
 }
 document.addEventListener('pointermove',e=>{
   if(!fine.matches||e.pointerType==='touch')return;
   const card=e.target.closest(cards);
   if(active!==card){reset();active=card}
   if(!active)return;
   x=e.clientX;
   if(!frame)frame=requestAnimationFrame(()=>{
     frame=0;
     const r=active.getBoundingClientRect();
     active.style.setProperty('--pointer-x',Math.round(15+70*Math.min(1,Math.max(0,(x-r.left)/r.width)))+'%');
   });
 },{passive:true});
 document.documentElement.addEventListener('pointerleave',reset);
 window.addEventListener('blur',reset);
 fine.addEventListener('change',reset);
})();
