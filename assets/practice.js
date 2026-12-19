(()=>{
const enrol=document.querySelector('.enrol');
if(enrol){
const course=enrol.querySelector('#course'),format=enrol.querySelector('#format');
function draft(){
const name=course.value||'Помогите выбрать программу', mode=format.value||'Хочу обсудить формат';
const text='Здравствуйте! Меня интересует обучение в КСТААТИ.\n\n'+name+'\n'+mode+'\n\nПодскажите, пожалуйста, стоимость и '+(format.selectedIndex===1?'условия доступа к материалам.':'даты ближайшего набора.');
enrol.querySelector('#draft').href='mailto:info.kstaati@mail.ru?subject='+encodeURIComponent('Обучение в КСТААТИ · '+name)+'&body='+encodeURIComponent(text);
}
document.querySelector('.study .hint').hidden=false;
enrol.addEventListener('change',draft);
document.querySelectorAll('.action-slot a').forEach(a=>a.addEventListener('click',()=>{
const key=a.hasAttribute('data-course')?'course':'format';
enrol.querySelector('#'+key).selectedIndex=Number(a.dataset[key])+1;draft();
}));
draft();
}
const toc=document.querySelector('details.toc');if(!toc)return;
const links=[...toc.querySelectorAll('a')],sections=links.map(a=>document.getElementById(a.hash.slice(1))),sum=toc.querySelector('summary'),pane=toc.querySelector('.toc-links'),prose=document.querySelector('.prose');
const label=document.createElement('span'),count=document.createElement('span');
label.className='chapter-label';count.className='count';sum.append(label,count);
let current=-2,queued=false;
function refresh(){
queued=false;
const rect=prose.getBoundingClientRect();
const read=Math.min(1,Math.max(0,(86-rect.top)/Math.max(1,rect.height-innerHeight+86)));
toc.style.setProperty('--read',read);
let i=sections.findLastIndex(e=>e&&e.getBoundingClientRect().top<=100);
if(i===current)return;
current=i;
links.forEach((a,j)=>j===i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
label.textContent=i<0?'':links[i].textContent;
count.textContent=i<0?links.length+' '+(links.length%10===1&&links.length!==11?'раздел':links.length<5?'раздела':'разделов'):(i+1)+' / '+links.length;
}
function close(){toc.open=false}
links.forEach((a,i)=>{a.dataset.no=String(i+1).padStart(2,'0');a.addEventListener('click',e=>{
if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!sections[i])return;
e.preventDefault();close();const target=sections[i];target.tabIndex=-1;target.focus({preventScroll:true});
if(location.hash!==a.hash)history.pushState(null,'',a.hash);
target.scrollIntoView({block:'start'});
})});
toc.addEventListener('toggle',()=>{refresh();if(toc.open){let a=links[current];pane.scrollTop=a?a.getBoundingClientRect().top-pane.getBoundingClientRect().top+pane.scrollTop-48:0}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toc.open){close();sum.focus({preventScroll:true})}});
document.addEventListener('click',e=>{if(toc.open&&!toc.contains(e.target))close()});
addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(refresh)}},{passive:true});
addEventListener('resize',refresh);addEventListener('load',refresh);refresh();
})();
