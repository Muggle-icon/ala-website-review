'use strict';
// A dialog adds one browser step. Switching a view within a dialog never adds a step.
const layers=[];
let closing=false;
function openLayer(dialog){
 if(dialog.open)return;
 const trigger=document.activeElement;
 history.pushState({alaLayer:dialog.id},'',dialog.id==='captures'?'#'+dialog.id:location.href);
 layers.push({dialog,trigger,x:window.scrollX,y:window.scrollY});
 dialog.showModal();
}
function closeLayer(){
 if(closing)return;
 const layer=layers.at(-1);if(!layer)return;
 if(history.state?.alaLayer===layer.dialog.id){closing=true;history.back()}
 else unwind();
}
function unwind(fromHistory=false){
 const layer=layers.pop();if(!layer)return;
 const parent=layers.at(-1);
 layer.dialog.close();
 const restore=()=>{
   if(layer.dialog.open||layers.at(-1)!==parent)return;
   if(layer.trigger?.isConnected)layer.trigger.focus({preventScroll:true});
   scrollTo(layer.x,layer.y);
 };
 // The browser can scroll back to the initial fragment after popstate.
 if(fromHistory)requestAnimationFrame(restore);else restore();
}
function goSection(id){
 const fallback={scope:'balance',matrix:'ala',journey:'demo',trust:'balance',support:'balance',content:'balance',apply:'balance',check:'balance',launch:'balance',measure:'balance',insights:'balance',gallery:'designs',collectionDemo:'designs',appendix:'ala','design-issues':'balance'};
 id=fallback[id]||id;
 let target=document.getElementById(id);if(!target)return;
 if(target.tagName==='DIALOG'){openLayer(target);return}
 for(let parent=target.parentElement?.closest('details');parent;parent=parent.parentElement?.closest('details'))parent.open=true;
 if(location.hash!=='#'+id)history.pushState(null,'','#'+id);
 if(target.matches('.ala-filters [data-category]')){
   target.click();
   target=$('#designs');
 }
 if(target.matches('.topic-view')){
   document.getElementById(target.getAttribute('aria-labelledby')).click();
   scrollToTopics();
   return;
 }
 target.scrollIntoView({block:'start'});
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
 activeTab();
}
function leaveFor(id){
 if(!layers.length){goSection(id);return}
 while(layers.length)unwind();
 history.replaceState(null,'','#'+id);goSection(id);
}
window.addEventListener('popstate',e=>{
 closing=false;
 const next=e.state?.alaLayer;
 if(layers.length&&layers.at(-1).dialog.id!==next)unwind(true);
 if(next&&!layers.some(l=>l.dialog.id===next)){
   const dialog=document.getElementById(next);
   if(dialog&&dialog.tagName==='DIALOG'){
     layers.push({dialog,trigger:document.activeElement,x:scrollX,y:scrollY});
     dialog.showModal();
   }
 }
 requestAnimationFrame(activeTab);
});
if(history.state?.alaLayer)history.replaceState(null,'',location.href);
const toc=[['market','竞品官网分析'],['paths','五家官网与七类页面'],['ala','ALA 官网改版'],['demo','新版官网预览']];
$('#toc').innerHTML=toc.map(([id,t])=>'<a class="'+(['market','ala'].includes(id)?'major':'')+'" href="#'+id+'">'+t+'</a>').join('');
$('#menu').onclick=()=>openLayer($('#drawer'));
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}};
if(!document.fullscreenEnabled)$('#full').hidden=true;
for(const dialog of $$('dialog')){
 dialog.addEventListener('cancel',e=>{if(dialog===layers.at(-1)?.dialog){e.preventDefault();closeLayer()}});
 dialog.addEventListener('click',e=>{
   const box=dialog.getBoundingClientRect();
   const backdrop=e.target===dialog&&(e.clientX<box.left||e.clientX>=box.right||e.clientY<box.top||e.clientY>=box.bottom);
   if(!backdrop&&!e.target.closest('[data-close]'))return;
   if(dialog===layers.at(-1)?.dialog)closeLayer();else dialog.close();
 });
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 if(e.target.closest('[contenteditable]')){e.preventDefault();return}
 const id=a.hash.slice(1);if(!document.getElementById(id))return;
 e.preventDefault();
 if(layers.length)leaveFor(id);else goSection(id);
});
const stage=$('#stage');
$('#report').addEventListener('click',e=>{
 if(e.target.closest('[contenteditable]'))return;
 const el=e.target.closest('[data-src]');if(!el)return;
 const title=el.dataset.label||el.querySelector('img')?.alt||el.textContent;
 $('#caption').textContent=title;stage.className='';$('#zoom').textContent='放大';
 reportRoutes.image($('#stage img'),el.dataset.src);$('#stage img').alt=title;
 openLayer($('#lightbox'));stage.scrollTo(0,0);
});
function zoomPhoto(event){
 const img=$('#stage img'),rect=img.getBoundingClientRect(),frame=stage.getBoundingClientRect();
 if(!rect.width||!rect.height)return;
 const x=event?.clientX??frame.left+stage.clientWidth/2;
 const y=event?.clientY??frame.top+stage.clientHeight/2;
 const fx=(x-rect.left)/rect.width,fy=(y-rect.top)/rect.height;
 $('#zoom').textContent=stage.classList.toggle('large')?'缩小':'放大';
 const next=img.getBoundingClientRect();
 stage.scrollBy(next.left+fx*next.width-x,next.top+fy*next.height-y);
}
$('#zoom').onclick=()=>zoomPhoto();
$('#stage img').onclick=e=>zoomPhoto(e);
function activeTab(){
 const isAla=$('#ala').getBoundingClientRect().top<Math.max(innerHeight*.32,$('header').offsetHeight+40);
 $$('header nav a').forEach((l,i)=>{
    const active=i===Number(isAla);l.classList.toggle('on',active);
    if(active)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current');
 });
}
new ResizeObserver(()=>{
 const head=$('header').offsetHeight;
 document.documentElement.style.setProperty('--head-room',head+'px');
 document.documentElement.style.scrollPaddingTop=head+18+'px';
}).observe($('header'));
// Measure the actual artwork, never scrollHeight. The translated indicator
// itself contributes to scrollHeight during elastic scrolling and resizing.
function updateColumnThumb(el){
 const h=el.clientHeight,full=el.firstElementChild.offsetHeight;
 const range=full-h;
 const scrollable=h>0&&range>1;
 el.toggleAttribute('data-scrollable',scrollable);
 if(!scrollable){
   el.style.removeProperty('--pos');
   el.style.removeProperty('--size');
   return;
 }
 const size=Math.floor(h*h/full);
 const y=Math.max(0,Math.min(range,el.scrollTop));
 // Leave a pixel for rounded CSS dimensions at fractional zoom.
 const pos=Math.min(full-size-1,Math.floor(y*(1+h/full)));
 el.style.setProperty('--size',size+'px');
 el.style.setProperty('--pos',pos+'px');
}
setupMarket();
setupDemo();
setupDesign();
window.addEventListener('scroll',activeTab,{passive:true});activeTab();
window.addEventListener('hashchange',()=>{
  if(!layers.length&&/^#(view-|ala-design-)/.test(location.hash))goSection(location.hash.slice(1));
});
const hash=location.hash.slice(1);
if(hash==='captures'){
  const anchor='paths';
  history.replaceState(null,'','#'+anchor);
  requestAnimationFrame(()=>{goSection(anchor);openLayer(document.getElementById(hash))});
}else if(hash){
 // Wait for the browser's initial anchor scroll before aligning the sticky headings.
 document.addEventListener('DOMContentLoaded',()=>requestAnimationFrame(()=>goSection(hash)),{once:true});
}
