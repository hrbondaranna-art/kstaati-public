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

;(()=>{
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const motion=(el,frames,duration=420,delay=0)=>{
 if(el&&!quiet.matches&&el.animate)el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.7,.25,1)',fill:'backwards'});
};
const css=document.createElement('style');
css.textContent=`
.k-rail,.k-ticket,.k-copy{color:#14374e;font:600 14px/1.35 var(--sans,Arial);border:1px solid #d2e3ec;border-radius:20px;background:linear-gradient(155deg,#ffffffed,#edf9ffdf);box-shadow:inset 0 2px 3px #fff,inset 0 -2px 3px #a4d5dd50,0 2px 1px #b5cfdc88,0 7px 17px -9px #32758570}
.k-rail{position:sticky;top:10px;display:grid;grid-template-columns:repeat(4,1fr);margin:0 auto 30px;padding:5px;width:min(100%,720px);z-index:16;isolation:isolate;backdrop-filter:blur(20px)}
.k-rail a{padding:12px 3px;display:grid;place-items:center;text-align:center;border-radius:15px;text-decoration:none;color:inherit}
.k-rail a[aria-current]{color:#064948}
.k-rail i{position:absolute;inset:5px auto auto 5px;width:calc((100% - 10px)/4);height:calc(100% - 10px);background:linear-gradient(155deg,#ecfffa,#bce6e6 70%,#b1d6e7);border:1px solid #a7d6df;box-shadow:inset 0 2px 2px #fff,0 2px 4px #27557222;border-radius:15px;z-index:-1}
.tariff-layout>section{scroll-margin-top:96px}
.k-ticket{padding:13px 15px;display:grid;gap:6px;min-width:0;overflow-wrap:anywhere}
.k-ticket small{font-size:12px;color:#376578;font-weight:500}
.k-ticket div{display:flex;gap:5px}
.k-ticket i{flex:1;height:3px;border-radius:4px;background:#d4e5ed;position:relative}
.k-ticket i:after{content:'';position:absolute;inset:0;border-radius:4px;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#23887e,#48afc0)}
.k-ticket i.on:after{transform:scaleX(1)}
body .k-copy{justify-self:start;align-self:start;display:inline-flex;align-items:center;gap:7px;cursor:pointer;padding:9px 13px;font-size:13px;width:fit-content;max-width:100%;min-height:40px}
.k-copy svg{width:16px;height:16px;flex:none}
.k-copy:hover{border-color:#76bbb9}
.k-copy:focus-visible,.k-rail a:focus-visible{outline:2px solid #167174;outline-offset:2px}
.prose+.k-copy,.article-shell .k-copy{margin:18px 0}
#main .toc summary:before{background:linear-gradient(90deg,#126676,#3bbfb4)}
#main .toc .toc-links a[aria-current]{color:#104852;background:#dff5f4;border-radius:10px}
.k-read{position:fixed;top:0;left:0;right:0;height:3px;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#245779,#169d95,#88ebe2);z-index:35;pointer-events:none}
.k-rail a:hover,.footer .footer-nav a:hover{color:#096160}
@media(min-width:761px){.k-rail{top:16px}}
@media(max-width:600px){.k-rail{font-size:12px;border-radius:17px;margin-bottom:20px;grid-template-columns:repeat(2,1fr)}.k-rail a{padding:9px 2px}.k-rail i{width:calc((100% - 10px)/2);height:calc((100% - 10px)/2)}.tariff-layout>section{scroll-margin-top:115px}}
@media(prefers-reduced-motion:no-preference){
 .k-rail i,.k-ticket i:after{transition:transform .42s cubic-bezier(.22,.74,.22,1)}
 .footer .footer-nav a,.footer-bottom a,.k-copy{transition:translate .35s,color .3s,box-shadow .3s}
 .footer .footer-nav a:is(:hover,:focus-visible){translate:4px 0}
 .footer-bottom a:hover,.k-copy:hover{translate:0 -2px}
 .k-copy:active{translate:0 1px}
 .k-read,#main .toc summary:before{transition:transform .14s linear}
 .action-slot .btn:hover,#draft:hover,.tariff-layout .btn:hover{translate:0 -2px}
 .action-slot .btn,#draft,.tariff-layout .btn{transition:translate .35s,box-shadow .35s}
}`;
document.head.append(css);
const rise=(el,delay=0)=>motion(el,[{opacity:.42,translate:'0 14px',filter:'blur(2px)'},{opacity:1,translate:'0 0',filter:'blur(0px)'}],530,delay);
const roll=el=>motion(el,[{opacity:.4,translate:'0 5px'},{opacity:1,translate:'0 0'}],310);
const seen=new IntersectionObserver(entries=>{
 let delay=0;
 for(const entry of entries)if(entry.isIntersecting){
  seen.unobserve(entry.target);rise(entry.target,delay);delay=Math.min(180,delay+65);
 }
},{threshold:0});
all('.page-head h1,.article-hero h1,.journal-mast h1,.course h2,.course h3,.tariff-layout h2,.product-topics article,.benefit-grid>div,.related .jcard,.footer .brand,.footer-nav,.legal,.footer-bottom,.inner-scene h2,.seo-reading h2').forEach(el=>seen.observe(el));
all('.process-step,details.toc').forEach(el=>el.addEventListener('toggle',()=>{
 if(el.open)rise(el.querySelector('.detail-body,.toc-links'));
}));
const sections=all('.tariff-layout>section');
if(sections.length===4){
 const rail=document.createElement('div'),lens=document.createElement('i');
 rail.className='k-rail';rail.role='navigation';rail.setAttribute('aria-label','Перейти к тарифу');rail.append(lens);
 const links=sections.map((section,i)=>{
  section.id||=['selection','support','psychology','automation'][i];
  const a=document.createElement('a');a.href='#'+section.id;
  a.textContent=['Подбор','Сопровождение','Психология','Автоматизация'][i];
  rail.append(a);return a;
 });
 one('.tariff-layout').before(rail);
 let raf=0;
 function track(){
  raf=0;
  let idx=0;
  sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=Math.max(145,innerHeight*.32))idx=i});
  const cols=innerWidth<=600?2:4;
  lens.style.transform='translate('+(idx%cols)*100+'%,'+Math.floor(idx/cols)*100+'%)';
  links.forEach((a,i)=>i===idx?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 }
 const update=()=>{if(!raf)raf=requestAnimationFrame(track)};
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);addEventListener('load',update);track();
}
const enrol=one('.enrol');
if(enrol){
 const ticket=document.createElement('div');
 ticket.className='k-ticket';ticket.setAttribute('role','status');
 ticket.innerHTML='<small>В письме</small><span></span><div aria-hidden="true"><i></i><i></i></div>';
 one('.enrol-actions').before(ticket);
 const refresh=()=>{
  const values=[one('#course').value,one('#format').value];
  const text=ticket.querySelector('span');
  text.textContent=(values[0]||'Помощь с выбором программы')+' · '+(values[1]||'Обсуждение формата');
  ticket.querySelectorAll('i').forEach((el,i)=>el.classList.toggle('on',!!values[i]));
  roll(text);
 };
 enrol.addEventListener('change',refresh);
 all('.action-slot a').forEach(el=>el.addEventListener('click',()=>requestAnimationFrame(refresh)));
 refresh();
}
const filters=one('.filters');
if(filters&&one('.journal-index-list')){
 filters.addEventListener('change',()=>requestAnimationFrame(()=>{
  roll(one('.result-count'));
  all('.journal-row:not([hidden])').slice(0,6).forEach((el,i)=>rise(el,i*42));
 }));
}
function copyAfter(el,title,value){
 if(!el||!navigator.clipboard?.writeText)return;
 const b=document.createElement('button');b.type='button';b.className='k-copy';
 const icon='<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M5 16H4q-2 0-2-2V5q0-3 3-3h9q2 0 2 2v1"/>';
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">'+icon+'</svg><span aria-live="polite"></span>';
 const label=b.lastChild;label.textContent=title;
 let reset;
 b.onclick=async()=>{
  clearTimeout(reset);
  try{await navigator.clipboard.writeText(value);label.textContent='Скопировано';b.firstChild.innerHTML='<path d="m4 12 5 5 11-11"/>';roll(b.firstChild)}
  catch{label.textContent='Скопируйте вручную';window.prompt('Скопируйте текст',value)}
  reset=setTimeout(()=>{label.textContent=title;b.firstChild.innerHTML=icon},2300);
 };
 el.after(b);
}
const mail=one('.footer .legal a[href^="mailto:"]');
if(mail)copyAfter(mail,'Скопировать почту',mail.href.slice(7).split('?')[0]);
const prose=one('.article-shell .prose');
if(prose){
 copyAfter(prose.lastElementChild,'Скопировать ссылку на статью',location.origin+location.pathname);
 const toc=one('.toc');
 if(toc){
  const count=one('.toc .count');
  const observer=new MutationObserver(records=>{if(records.some(r=>r.target.matches?.('.count,.chapter-label')))roll(one('.toc .count'))});
  observer.observe(toc.querySelector('summary'),{childList:true,subtree:true});
 }
}
if(!one('.article-shell')&&document.querySelector('main')){
 const line=document.createElement('div');line.className='k-read';line.setAttribute('aria-hidden','true');document.body.append(line);
 let pending=false;
 function scroll(){if(pending)return;pending=true;requestAnimationFrame(()=>{
  pending=false;line.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+')';
 })}
 addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll();
}
})();
