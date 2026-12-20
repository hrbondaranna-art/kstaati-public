(()=>{
const policy=new URL('../privacy/',document.currentScript.src).href;
if(document.querySelector('.privacy-copy')){
 const menu=document.querySelector('.header .menu'),nav=document.querySelector('.header .nav');
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
}
const key='kstaati-theme-choice',theme='kstaati-design';
function saved(){try{return sessionStorage.getItem(key)}catch{return null}}
const style=document.createElement('style');style.textContent=`
html body :where(h1,h2,h3,h4,h5,p,li,span,div,section,summary,strong,em,article,blockquote,small,td,th,time,header,footer,label){cursor:default}
html body :is(a,button,summary,select,[role=button],[role=checkbox],.order-demo,.order-demo *){cursor:pointer!important}
html body :is(a,button,summary,[role=button],[role=checkbox]) *{cursor:pointer!important}
input,textarea,[contenteditable=true]{cursor:text}
.pref-sheet{position:fixed;inset:auto 16px 16px auto;width:min(450px,calc(100% - 32px));max-height:70dvh;overflow:auto;z-index:500;padding:18px 20px;border-radius:22px;border:1px solid #d5e6ec;background:#fafffffa;color:#192f43;box-shadow:0 12px 45px #143d5730,inset 0 -3px 6px #b5dce747;font:14px/1.48 var(--sans,Arial)}
.pref-sheet strong{font-size:16px}.pref-sheet p{font:inherit;margin:5px 0 12px;color:#36516a}.pref-sheet a{text-decoration:underline;color:#12545e}
.pref-sheet div{display:flex;gap:8px;flex-wrap:wrap}
.pref-sheet button,.pref-settings{font:600 13px/1.25 var(--sans,Arial);color:#144957;background:transparent;padding:10px 12px;border:1px solid #a9c5cc;border-radius:13px;min-height:42px}
.pref-sheet button{flex:auto;background:#edf8fb}.pref-sheet button:last-child{background:#154f60;color:white}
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
const settings=document.createElement('button');settings.type='button';settings.className='pref-settings';settings.textContent='Настройки сайта';
(document.querySelector('.footer-bottom')||document.body).append(settings);
const note=document.createElement('aside');note.className='pref-sheet';note.setAttribute('aria-label','Настройки сайта');
note.innerHTML='<strong>Запомнить оформление?</strong><p>С вашего разрешения сохраним выбранную тему до закрытия вкладки. Рекламные и аналитические cookie не используем. <a href="'+policy+'">Политика конфиденциальности</a></p><div><button type="button">Не запоминать</button><button type="button">Разрешить</button></div>';
let manual=false;
function open(){document.body.append(note)}
function choose(yes){
 try{
  sessionStorage.setItem(key,yes?'yes':'no');
  if(yes)sessionStorage.setItem(theme,document.querySelector('#design-switch')?.getAttribute('aria-checked')==='true'?'liquid':'white');
  else sessionStorage.removeItem(theme);
 }catch{}
 note.remove();if(manual)settings.focus({preventScroll:true});manual=false;
}
settings.onclick=()=>{manual=true;open();note.querySelector('button').focus()};
note.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>choose(i===1));
if(!saved()&&!document.querySelector('.privacy-copy'))open();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&note.isConnected&&!document.querySelector('.menu[aria-expanded=true]'))choose(false)});
window.addEventListener('pageshow',()=>{if(saved()&&!manual)note.remove()});
})();
