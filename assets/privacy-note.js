(()=>{
const policy=new URL('../privacy/',document.currentScript.src).href;
if(document.querySelector('.privacy-copy')){
 const menu=document.querySelector('.header .menu'),nav=document.querySelector('.header .nav');
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
}
const style=document.createElement('style');style.textContent=`
html body :where(h1,h2,h3,h4,h5,p,li,span,div,section,summary,strong,em,article,blockquote,small,td,th,time,header,footer,label){cursor:default}
html body :is(a,button,summary,select,[role=button],[role=checkbox],.order-demo,.order-demo *){cursor:pointer!important}
html body :is(a,button,summary,[role=button],[role=checkbox]) *{cursor:pointer!important}
input,textarea,[contenteditable=true]{cursor:text}
.pref-sheet{position:fixed;inset:auto 18px max(18px,env(safe-area-inset-bottom)) auto;width:min(390px,calc(100% - 36px));box-sizing:border-box;max-height:85vh;overflow:auto;z-index:500;padding:15px 17px 16px;border-radius:22px;border:1px solid #ffffffeb;background:linear-gradient(146deg,#fffffff5,#eefbffed 62%,#dbf5f2ed);color:#17324a;box-shadow:inset 0 2px 2px #fff,inset 0 -3px 1px #fff9,inset 0 -5px 9px #75bfd52b,0 0 0 1px #6196ae47,0 3px 1px #70a6be55,0 8px 18px #319fa424,0 14px 36px #123b5921;font:14px/1.45 var(--sans,Arial)}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.pref-sheet{-webkit-backdrop-filter:blur(24px) saturate(145%);backdrop-filter:blur(24px) saturate(145%);background:linear-gradient(150deg,#ffffffea,#f4fcffcc 60%,#d9f7f2bf)}}
.pref-sheet p{font:inherit;margin:0 0 12px;color:inherit;letter-spacing:normal}.pref-sheet a{color:#075963;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.pref-sheet div{display:flex;gap:9px;flex-wrap:wrap}
.pref-sheet button,.pref-settings{font:600 13px/1.25 var(--sans,Arial);color:#144957;background:transparent;padding:9px 10px;border:1px solid #a9c5cc;border-radius:13px;min-height:42px}
.pref-sheet button{flex:1 0 104px;border-color:#8eb7c57d;background:linear-gradient(#ffffffef,#d9edf5b8);box-shadow:inset 0 1px 1px white,inset 0 -2px 2px #81acc740,0 2px 3px #2250771a;transition:filter .2s}
.pref-sheet button:last-child{color:white;border-color:#145a68;background:linear-gradient(165deg,#257a7d,#10475b);box-shadow:inset 0 1px 2px #d8ffff80,inset 0 -2px 3px #082f4a70,0 3px 6px #0b64642b}
.pref-sheet button:hover{filter:brightness(1.05)}.pref-sheet button:active{filter:brightness(.94)}
.footer-bottom{flex-wrap:wrap;gap:12px}
.footer .pref-settings{font-weight:400;border:0;text-decoration:underline;text-underline-offset:3px;padding:3px 0;min-height:32px}
@media(max-width:500px){.pref-sheet{padding:14px;inset:auto 10px 10px;width:auto;font-size:13px}.pref-sheet button{padding:9px;font-size:12px}}
html body #main.article-shell .article-hero{display:grid!important;grid-template-columns:minmax(0,1fr) clamp(128px,18vw,178px)!important;gap:clamp(16px,3vw,34px)!important;align-items:center!important;padding:clamp(16px,3vw,34px) 0!important;margin:0 0 20px!important;border-bottom:1px solid #217b852b!important}
html body #main.article-shell .article-hero>div{min-width:0}
html body #main.article-shell .article-hero .article-topic{font:600 12px/1.45 var(--sans,Arial)!important;letter-spacing:.04em;color:#146669;margin-bottom:12px}
html body #main.article-shell .article-hero h1{font:400 clamp(29px,3vw,42px)/1.09 var(--serif)!important;letter-spacing:-.033em!important;text-wrap:balance;overflow-wrap:normal;hyphens:auto;margin:0 0 17px!important}
html body #main.article-shell .article-hero .lead{font:400 clamp(15px,1.3vw,17px)/1.56 var(--sans,Arial)!important;color:#364f63;max-width:64ch;margin:0!important}
html body #main.article-shell .article-hero .article-meta{display:grid!important;place-items:center;margin:0!important;padding:0!important;align-self:start;position:relative;inset:auto}
html body #main.article-shell .article-hero .article-meta img.cutout-art{position:static!important;display:block;width:100%!important;height:auto!important;max-width:100%!important;max-height:190px!important;object-fit:contain!important;margin:0!important;filter:drop-shadow(0 10px 10px #144d6c18)}
@media(max-width:720px){
html body #main.article-shell .article-hero{grid-template-columns:minmax(0,1fr) 76px!important;gap:10px 12px!important}
html body #main.article-shell .article-hero>div:first-child{display:contents!important}
html body #main.article-shell .article-hero .article-meta{grid-column:2;grid-row:1}
html body #main.article-shell .article-hero .article-topic{grid-column:1;grid-row:1;margin:0!important}
html body #main.article-shell .article-hero h1,html body #main.article-shell .article-hero .lead{grid-column:1/-1;margin:0!important}
html body #main.article-shell .article-hero h1{font-size:clamp(24px,6.6vw,32px)!important;overflow-wrap:anywhere}
}
`;
document.head.append(style);
document.querySelectorAll('.article-hero time').forEach(t=>{
 const next=t.nextSibling;
 if(next?.nodeType===3&&/^\s*[·•]?\s*(обновлено|изменено)?\s*$/i.test(next.textContent))next.remove();
 t.remove();
});
const counterId=115227400; // Set only to the verified kstaati.ru counter
const consentKey='kstaati-metrics-v1', lifetime=180*86400000;
let active=false,manual=false,volatile=null,timer;
function read(){
 try{return JSON.parse(localStorage.getItem(consentKey))||volatile}catch{return volatile}
}
function valid(v){return v && typeof v.yes==='boolean' && Number.isFinite(v.until) && v.until>Date.now()}
function allowed(){const v=read();return valid(v)&&v.yes}
const settings=document.createElement('button');
settings.type='button';settings.className='pref-settings';settings.textContent='Настройки cookie';
(document.querySelector('.footer-bottom')||document.body).append(settings);
const note=document.createElement('aside');
note.className='pref-sheet';note.setAttribute('aria-label','Аналитические cookie');
note.innerHTML='<p>Мы используем файлы cookie для анализа посещаемости и улучшения работы сайта. <a target="_blank" rel="noopener noreferrer" href="'+policy+'#cookies">Подробнее</a></p><div><button type="button">Отказаться</button><button type="button">Принять</button></div>';
function open(){document.body.append(note)}
function stop(){
 clearTimeout(timer);
 if(!active)return;
 active=false;
 try{window.ym?.(counterId,'destruct')}catch{}
 for(const key of document.cookie.split(';').map(x=>x.trim().split('=')[0]).filter(k=>/^_ym_[a-z0-9_]+$/i.test(k))){
  for(const domain of ['','; Domain=kstaati.ru'])document.cookie=key+'=; Max-Age=0; Path=/'+domain;
 }
 location.reload();
}
function start(){
 if(active||!counterId||!allowed()||!['kstaati.ru','www.kstaati.ru'].includes(location.hostname))return;
 active=true;
 const dest=new URL(location.pathname,location.origin);
 for(const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','yclid']){
  const value=new URLSearchParams(location.search).get(key);
  if(value&&/^[\p{L}\p{N}_.: +~-]{1,160}$/u.test(value))dest.searchParams.set(key,value);
 }
 let referer='';
 try{const u=new URL(document.referrer);if(/^https?:$/.test(u.protocol))referer=u.origin+'/'}catch{}
 const script=document.createElement('script');
 script.async=true;script.referrerPolicy='origin';
 script.src='https://mc.yandex.ru/metrika/tag.js?id='+counterId;
 const ym=window.ym=window.ym||function(){(ym.a=ym.a||[]).push(arguments)};
 ym.l=Date.now();
 ym(counterId,'init',{defer:true,clickmap:false,webvisor:false,trackLinks:false,accurateTrackBounce:false,trackHash:false});
 ym(counterId,'hit',dest.href,{referer,title:document.title});
 document.head.append(script);
}
function sync(){
 clearTimeout(timer);
 const v=read();
 if(!valid(v)){stop();if(!document.querySelector('.privacy-copy'))open();return}
 if(!manual)note.remove();
 if(v.yes)start();else stop();
 timer=setTimeout(sync,Math.min(86400000,v.until-Date.now()+10));
}
function choose(yes){
 volatile={yes,until:Date.now()+lifetime};
 try{localStorage.setItem(consentKey,JSON.stringify(volatile))}catch{try{localStorage.removeItem(consentKey)}catch{}}
 note.remove();if(manual)settings.focus({preventScroll:true});manual=false;
 if(!yes)stop();else sync();
}
settings.onclick=()=>{manual=true;open();note.querySelector('button').focus()};
note.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>choose(i===1));
note.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!manual)return choose(false);manual=false;note.remove();settings.focus()}});
document.addEventListener('click',e=>{
 if(!active||!allowed())return;
 const a=e.target.closest('a[href]');if(!a)return;
 const goal=a.protocol==='tel:'?'contact_phone':a.protocol==='mailto:'?'contact_email':a.hostname==='t.me'?'contact_telegram':null;
 if(goal)window.ym(counterId,'reachGoal',goal);
},true);
window.addEventListener('storage',e=>{if(!e.key||e.key===consentKey){volatile=null;sync()}});
window.addEventListener('pageshow',sync);
sync();
})();
