(()=>{const s=document.getElementById('liquid-glass'),b=document.getElementById('design-switch'),m=document.querySelector('.header .menu'),n=document.querySelector('.header .nav');if(!s||!b)return;function set(v){v=v==='liquid'?'liquid':'white';s.media=v==='liquid'?'all':'not all';b.setAttribute('aria-checked',String(v==='liquid'));try{if(sessionStorage.getItem('kstaati-design'))sessionStorage.setItem('kstaati-design',v)}catch(e){}}b.addEventListener('click',()=>{const v=b.getAttribute('aria-checked')==='true'?'white':'liquid';set(v);try{sessionStorage.setItem("kstaati-design",v)}catch{}if(window.parent!==window)parent.postMessage({kstaatiDesign:v},'*')});set(s.media==='all'?'liquid':'white');document.addEventListener('click',e=>{if(m?.getAttribute('aria-expanded')==='true'&&!e.target.closest('.header-controls')){n.classList.remove('open');m.setAttribute('aria-expanded','false')}});})();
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

;(()=>{
 const style=document.createElement('style');
 style.textContent=`
html body #main#main#main a.k-action.k-action{
  --rim:#abc9d7;--floor:#98bac9;--aura:rgba(22,87,117,.24);--reflex:#ffffffc9;
  position:relative!important;isolation:isolate;overflow:hidden!important;box-sizing:border-box;
  display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:11px!important;
  min-height:46px!important;max-width:100%!important;min-width:0!important;height:auto!important;
  padding:7px 9px 7px 18px!important;border-radius:20px!important;
  font:600 14px/1.32 var(--sans,Arial)!important;letter-spacing:-.012em!important;white-space:normal!important;text-align:center;text-decoration:none!important;
  color:#123653!important;text-shadow:0 1px #fff9!important;
  background:radial-gradient(ellipse at 68% 115%,#96e4e74d,transparent 58%),linear-gradient(172deg,#fff 4%,#f2faff 51%,#d1e6f4 93%,#e9ffff)!important;
  border:1px solid var(--rim)!important;
  box-shadow:inset 0 2px 2px #ffffff90,inset 0 -2px 3px #79d8ec38,0 2px 0 var(--floor),0 7px 15px -6px var(--aura)!important;
  transition:translate .36s ease,box-shadow .45s ease,filter .35s ease!important;
 }
 html body #main#main#main a.k-action.k-main{
  --rim:#20576b;--floor:#10344d;--aura:#06596969;--reflex:#bafdfa59;
  background:radial-gradient(ellipse at 72% 132%,#1a9d9b 0,transparent 59%),linear-gradient(167deg,#30797d 0%,#15516a 47%,#112f49 91%,#225a67)!important;
  color:#fff!important;text-shadow:0 1px 2px #09243480!important;
  box-shadow:inset 0 1px 2px #cfffff91,inset 0 -2px 3px #64e7e944,0 2px 0 var(--floor),0 8px 18px -6px var(--aura)!important
 }
 html body #main#main#main a.k-action.k-action:before{
  content:''!important;display:block!important;position:absolute!important;inset:-10% auto -10% -55%!important;
  width:44%!important;height:auto!important;background:linear-gradient(105deg,transparent 15%,var(--reflex),transparent 82%)!important;
  mask:none!important;box-shadow:none!important;border:none!important;pointer-events:none;z-index:-1!important;opacity:1!important;transform:none!important;animation:none!important;
 }
 html body #main#main#main a.k-action.k-action:after{
  content:''!important;display:block!important;position:static!important;flex:0 0 28px!important;margin:0!important;padding:0!important;
  width:28px!important;height:28px!important;border-radius:50%!important;opacity:1!important;mask:none!important;
  background-color:#ffffffcc!important;background-image:var(--k-arrow)!important;background-size:16px 16px!important;background-repeat:no-repeat!important;background-position:center!important;
  box-shadow:inset 0 1px 2px #fff,0 1px 3px #174b6540!important;border:1px solid #fff9!important;transform:none!important;
  transition:translate .42s ease,rotate .42s ease,background-color .42s ease!important;animation:none!important;
 }
 html body #main#main#main a.k-action.k-main:after{background-color:#cdf7f2!important}
 html body #main#main#main a.k-action.journal-read{font-size:13px!important;min-height:40px!important;padding:5px 7px 5px 13px!important;gap:7px!important}
 html body #main#main#main a.k-action.journal-read:after{width:24px!important;height:24px!important;flex-basis:24px!important}
 html body #main#main#main a.k-action:focus-visible{outline:3px solid #13898b!important;outline-offset:4px}
 html body #main#main#main a.k-action.k-action:active{translate:0 1px!important;box-shadow:inset 0 2px 4px #0e4b6133,0 1px 0 var(--floor)!important}
 #main .k-action>svg{display:none!important}
 @keyframes kPrism{from{translate:0 0}to{translate:375% 0}}
 @media(prefers-reduced-motion:no-preference){
 html body #main#main#main a.k-action.k-action:is(:focus-visible,:active):before{animation:kPrism .82s ease-out!important}
 .journal-row.expanded .journal-row-detail{animation:kExcerpt .53s ease-out both}
 .journal-row.expanded .journal-expand img{animation:kCover .68s .06s ease-out both}
 @keyframes kExcerpt{from{opacity:0;translate:0 9px}to{opacity:1;translate:0 0}}
 @keyframes kCover{from{opacity:0;translate:8px 4px;rotate:4deg}to{opacity:1;translate:0 0;rotate:0deg}}
 }
 @media(hover:hover) and (prefers-reduced-motion:no-preference){
 html body #main#main#main a.k-action.k-action:hover:not(:active){translate:0 -2px!important;filter:brightness(1.035);box-shadow:inset 0 1px 3px #ffffff94,inset 0 -2px 4px #81e1eb44,0 3px 0 var(--floor),0 10px 19px -5px var(--aura)!important}
 html body #main#main#main a.k-action.k-action:hover:before{animation:kPrism .86s ease-out!important}
 html body #main#main#main a.k-action.k-action:hover:after{rotate:-28deg;translate:1px 0;background-color:#fff!important}
 html body #main#main#main a.k-action.k-down:hover:after{rotate:42deg}
 html body #main#main#main a.k-action.k-comm:hover:after{rotate:-9deg}
 }
 @media(max-width:600px){
 html body #main#main#main a.k-action.k-action{padding:7px 8px 7px 13px!important;font-size:13px!important;gap:7px!important}
 html body #main#main#main a.k-action.k-action:after{width:25px!important;height:25px!important;flex-basis:25px!important}
 }
 @media(prefers-reduced-motion:reduce){
 html body #main#main#main a.k-action.k-action,html body #main#main#main a.k-action.k-action:after{transition:none!important;translate:none!important}
 }
 `;
 document.head.append(style);
 const paths={
  next:'M5 12h14m-7-7 7 7-7 7',
  down:'M5 5l14 14m-12 0h12V7',
  mail:'M3 5h18v14H3z M3 6l9 7 9-7',
  phone:'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4q0 3-5 1C9 18 5 14 3 7Q2 3 5 3Z',
  chat:'M21 3 3 11l7 3 3 7 8-18ZM10 14 21 3'
 };
 for(const a of document.querySelectorAll('main a.btn,main a.brief,main a.text-action')){
  const href=a.getAttribute('href')||'';
  const type=href.startsWith('mailto:')?'mail':href.startsWith('tel:')?'phone':href.includes('t.me/')?'chat':href.startsWith('#')||href.startsWith('./#')?'down':'next';
  const comm=['phone','chat','mail'].includes(type);
  if(a.classList.contains('journal-read'))a.textContent=a.textContent.replace(/\s*↗$/,'');
  a.classList.add('k-action');
  if(type==='down')a.classList.add('k-down');
  if(comm)a.classList.add('k-comm');
  if((comm&&type!=='phone')||href.includes('#request')||href.includes('#contact')||a.matches('.text-action,.dark,[data-course]'))a.classList.add('k-main');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#154d61" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[type]+'"/></svg>';
  a.style.setProperty('--k-arrow','url("data:image/svg+xml,'+encodeURIComponent(svg)+'")');
 }
})();
;(()=>{
const main=document.querySelector('#services');if(!main)return;
const style=document.createElement('style');style.textContent=`
body #main #request.request{display:grid!important;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr)!important;gap:clamp(20px,3vw,54px)!important;align-items:start;position:relative;padding:clamp(20px,3vw,44px)!important;min-height:0!important}
#request #contact{scroll-margin:40px;min-width:0}
#request .contact-directory{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:18px!important;align-self:center;min-width:0}
#request .crystal-channel{min-height:162px!important;padding:17px!important;min-width:0;display:flex!important;flex-direction:column;align-items:start;justify-content:center;gap:8px;white-space:normal!important;text-align:left!important}
#request .crystal-channel strong{font:600 clamp(14px,1.4vw,18px)/1.2 var(--sans);color:#182c42}
#request .crystal-channel small{font:400 13px/1.35 var(--sans);overflow-wrap:anywhere;max-width:100%;color:#385267}
#request .channel-arrow{display:none}
#request .task-picks{margin:19px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
#request .task-picks button{white-space:normal;line-height:1.28;min-height:50px;min-width:0;font-size:14px;padding:10px 12px}
body #main #request .task-picks button[aria-pressed=true]{background:linear-gradient(145deg,#227479,#163f5c)!important;color:white!important;text-shadow:none!important}
#request .pick-result{display:block;min-height:0;padding:0 0 0 16px;border-left:2px solid #30948f}
#request .pick-result p{font:400 16px/1.5 var(--sans);margin:0;color:#253f53;max-width:66ch}
#process .process-layout{align-items:start}
#process .process-step summary{line-height:1.3;font-size:clamp(17px,1.5vw,21px)}
#process .process-step .detail-body{max-height:none!important;height:auto}
#process .process-step .detail-body p{margin:10px 0 0;line-height:1.55}
#process .step-out{border-top:1px solid #217b852e;padding:12px 0 2px;color:#11565b;font-weight:600}
#team .paper{position:relative;transform-origin:98% 8%}
#team .paper+ .paper{transform-origin:2% 8%}
#services .service .art-frame{perspective:700px;overflow:visible!important}
@media(min-width:961px){#process .trust{position:sticky;top:24px}}
@media(max-width:960px){body #main #request.request{grid-template-columns:1fr!important}#request .contact-directory{width:100%}}
@media(max-width:570px){
body #main #request.request{padding:17px 12px!important}#request .contact-directory,#request .task-picks{gap:12px 9px!important}
#request .crystal-channel{padding:12px 8px!important;min-height:146px!important}
#request .task-picks button{font-size:clamp(11px,3.3vw,14px);padding:8px 4px;overflow-wrap:anywhere}
#request .crystal-channel small{font-size:clamp(10px,2.9vw,13px)}
#request .pick-result p{font-size:15px}
}
@media(prefers-reduced-motion:no-preference){
#main #services .service,#main #team .paper{transition:translate .62s cubic-bezier(.2,.7,.25,1),rotate .68s,box-shadow .65s!important}
#main #services .service .art-frame,#team .paper-top{transition:translate .68s cubic-bezier(.2,.7,.2,1),rotate .75s,filter .6s!important}
#team .paper h3:after{content:'';display:block;width:60px;height:2px;background:linear-gradient(90deg,#15877e,#80c6e4);margin-top:12px;transform-origin:left;transform:scaleX(.35);transition:transform .65s}
#main #team .paper:is(:hover,:focus-within,.touched) h3:after{transform:scaleX(1)}
#main #team .paper:is(:hover,:focus-within,.touched){translate:0 -6px;rotate:.65deg;box-shadow:0 4px 1px #b1ced9,0 20px 34px -15px #1c547850!important}
#main #team .paper+.paper:is(:hover,:focus-within,.touched){rotate:-.65deg}
#team .paper:is(:hover,:focus-within,.touched) .paper-top{translate:0 -4px}
#main #services .service:is(:hover,:focus-within,.touched){translate:0 -5px}
#main #services .service:is(:hover,:focus-within,.touched) .art-frame{translate:0 -10px;rotate:4deg;filter:drop-shadow(0 11px 9px #15577936)}
#main #services .service:nth-child(even):is(:hover,:focus-within,.touched) .art-frame{rotate:-4deg}
}
`;document.head.append(style);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const io=new IntersectionObserver(entries=>{
 let delay=0;
 for(const {target:card,isIntersecting} of entries){
  if(!isIntersecting||reduce.matches)continue;
  io.unobserve(card);
  const paper=card.matches('.paper'),dir=card.previousElementSibling?1:-1;
  const opt={duration:paper?960:780,delay,easing:'cubic-bezier(.18,.7,.25,1)',fill:'backwards'};
  card.animate([{opacity:.35,translate:(paper?dir*24:0)+'px '+(paper?20:38)+'px',rotate:(paper?dir*2.5:0)+'deg'},{opacity:1,translate:'0px 0px',rotate:'0deg'}],opt);
  const face=card.querySelector('.art-frame,.paper-top');
  face?.animate([{opacity:.2,transform:paper?'translateY(16px)':'perspective(650px) translateY(24px) rotateY('+dir*18+'deg) rotateZ('+dir*6+'deg)'},{opacity:1,transform:'none'}],{...opt,delay:delay+100,duration:950});
  delay=Math.min(240,delay+135);
 }
},{rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('#services .service,#team .paper').forEach(card=>{
 io.observe(card);
 let timer;
 card.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){clearTimeout(timer);card.classList.add('touched');timer=setTimeout(()=>card.classList.remove('touched'),1050)}});
});
})();
;(()=>{
const ss=document.createElement('style');ss.textContent=`
#process details.process-step>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding-right:7px;overflow-wrap:anywhere}
#process details.process-step>summary::-webkit-details-marker{display:none}
#process details.process-step>summary:after{content:'';flex:0 0 26px;height:26px;border-radius:50%;background:linear-gradient(#20636d,#20636d) center/12px 1.5px no-repeat,linear-gradient(#20636d,#20636d) center/1.5px 12px no-repeat,linear-gradient(150deg,#fff,#d5edf3);box-shadow:0 2px 6px #19395726,inset 0 1px 2px white;transition:rotate .35s}
#process details.process-step[open]>summary:after{rotate:45deg}
@media(prefers-reduced-motion:reduce){#process details.process-step>summary:after{transition:none}}
`;document.head.append(ss);
})();

/* Interaction accents for the compact layout */
;(()=>{
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 const run=(node,frames,duration=700,delay=0)=>{
  if(!node?.animate||calm.matches||document.hidden)return;
  node.getAnimations().filter(a=>a.id==='kstaati-accent').forEach(a=>a.cancel());
  const a=node.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.72,.28,1)',fill:'backwards'});a.id='kstaati-accent';
 };
 const intro=new IntersectionObserver(entries=>{
  for(const {target:e,isIntersecting} of entries){
   if(!isIntersecting)continue;intro.unobserve(e);
   if(e.matches('.paper')){
    run(e.querySelector('.paper-role'),[{opacity:.4,translate:'0 10px'},{opacity:1,translate:'0 0'}],670,310);
    run(e.querySelector('h3'),[{opacity:.55,translate:'-13px 0'},{opacity:1,translate:'0 0'}],760,160);
   }else if(e.matches('.process-step')){
    run(e.querySelector('summary'),[{translate:'-12px 0',opacity:.6},{translate:'0 0',opacity:1}],550,Math.min(280,[...e.parentNode.children].indexOf(e)*75));
   }else run(e,[{opacity:.55,translate:'0 13px'},{opacity:1,translate:'0 0'}],620);
  }
 },{threshold:.12});
 document.querySelectorAll('#team .paper,#process .process-step,#main .section-head h2,.course h2,.journal-row-title').forEach(n=>intro.observe(n));
 for(const host of document.querySelectorAll('#services .service,#journal,.inner-scene,.trust,.paper,.course,.crystal-channel')){
  const img=host.querySelector('.art-frame img,.product-art img,.scene img');
  const light=()=>{
   if(img)run(img,[{filter:'brightness(1)'},{filter:'brightness(1.13) saturate(1.12)',offset:.38},{filter:'brightness(1)'}],950);
   const portrait=host.querySelector('.paper-top img');
   if(portrait)run(portrait,[{translate:'0 0'},{translate:'0 -5px',offset:.42},{translate:'0 0'}],1050);
   run(host.querySelector('.btn svg,.btn .arrow,.channel-icon,.paper-role'),[{translate:'0 0'},{translate:'4px 0',offset:.4},{translate:'0 0'}],720);
  };
  host.addEventListener('pointerenter',light);host.addEventListener('focusin',light);
 }
 const demo=document.querySelector('.order-demo');
 if(demo)demo.addEventListener('click',ev=>{
  const panel=ev.target.closest('.dash-panel:not(.metric-panel)');if(!panel)return;
  const item=ev.target.closest('[role=checkbox]');
  (item?[item]:[...panel.querySelectorAll('[role=checkbox]')]).forEach((el,i)=>run(el.querySelector('i'),[{scale:'.84',opacity:.65},{scale:'1',opacity:1}],330,i*58));
  run(demo.querySelector('.demo-count'),[{translate:'0 4px',opacity:.55},{translate:'0 0',opacity:1}],410);
  run(demo.querySelector('.ideas'),[{opacity:.3,translate:'0 6px'},{opacity:1,translate:'0 0'}],430,120);
 });
 const css=document.createElement('style');css.textContent=`
 @media(prefers-reduced-motion:no-preference){
 #main .service-copy .btn,#main .course .btn,#main .brief{position:relative;isolation:isolate;overflow:hidden}
 #main :is(.service-copy .btn,.course .btn,.brief)::before{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(112deg,transparent 30%,#ffffff54 50%,transparent 70%);transform:translateX(-110%)}
 #main :is(.service-copy .btn,.course .btn,.brief):is(:hover,:focus-visible,:active)::before{transform:translateX(110%);transition:transform .85s ease}
 #main .dash-panel .dash-title{transition:color .4s}
 #main .dash-panel .dash-title[aria-pressed=true]{color:#056664}
 #main .journal-row-title{transition:color .4s}
 #main .journal-row:hover .journal-row-title{color:#075e69}
 }`;document.head.append(css);
})();