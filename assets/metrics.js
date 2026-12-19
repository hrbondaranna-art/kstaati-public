(()=>{
 const article=document.querySelector('article[data-id]');
 const journal=document.querySelector('.journal-index-list');
 let enabled=false;
 const send=(event,params={})=>{
   if(enabled)window.dispatchEvent(new CustomEvent('kstaati:metric',{detail:{event,article:article?.dataset.id,topics:article?.dataset.theme,...params}}));
 };
 const seen=new Set();
 function measure(){
   if(!enabled||!article)return;
   const box=article.getBoundingClientRect();
   for(const percent of [50,90])if(!seen.has(percent)&&(innerHeight-box.top)*100>=box.height*percent){
     seen.add(percent);send('article_read_'+percent);
   }
 }
 window.addEventListener('kstaati:consent',e=>{
   const start=!enabled&&e.detail===true;
   enabled=e.detail===true;
   if(start&&(article||journal)){send(article?'article_view':'journal_view');measure()}
 });
 window.addEventListener('scroll',measure,{passive:true});
 document.addEventListener('change',e=>{if(e.target.matches('.filters select'))send('journal_filter_used',{filter:e.target.id,value:e.target.value})});
 document.addEventListener('click',e=>{
   const link=e.target.closest('a');if(!link)return;
   for(const [selector,event] of [['.related','article_related_click'],['.source-list','article_source_click'],['.quiet-links','article_service_click'],['.direct-contact','contact_click']]){
     if(link.closest(selector))send(event)
   }
 });
})();
