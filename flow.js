'use strict';
// A dialog adds one browser step. Switching a view within a dialog never adds a step.
const layers=[];
let closing=false;
function openLayer(dialog){
 if(dialog.open)return;
 const trigger=document.activeElement;
 history.pushState({alaLayer:dialog.id},'',dialog.id==='captures'?'#captures':location.href);
 layers.push({dialog,trigger,x:window.scrollX,y:window.scrollY});
 dialog.showModal();
}
function closeLayer(){
 if(closing)return;
 const layer=layers.at(-1);if(!layer)return;
 if(history.state?.alaLayer===layer.dialog.id){closing=true;history.back()}
 else unwind();
}
function unwind(){
 const layer=layers.pop();if(!layer)return;
 layer.dialog.close();
 if(layer.trigger?.isConnected)layer.trigger.focus({preventScroll:true});
 scrollTo(layer.x,layer.y);
}
function goSection(id){
 const target=document.getElementById(id);if(!target)return;
 for(let parent=target.parentElement?.closest('details');parent;parent=parent.parentElement?.closest('details'))parent.open=true;
 if(location.hash!=='#'+id)history.pushState(null,'','#'+id);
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
 if(layers.length&&layers.at(-1).dialog.id!==next)unwind();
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
const toc=[['market','竞品官网分析'],['paths','五家官网与页面对照'],['matrix','横向总结与 ALA 借鉴'],['ala','ALA 官网改版'],['balance','现网优势与不足'],['demo','分类改动与官网 Demo'],['gallery','设计稿存档'],['scope','现网与新版对照表'],['journey','首页改动'],['check','发布前待核事项'],['measure','上线后如何验证']];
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
 if(a.hasAttribute("data-walk-link")){const b=document.querySelectorAll(".waypoints button")[+a.dataset.walkLink];b.click()}
 if(layers.length)leaveFor(id);else goSection(id);
});
const stage=$('#stage');
$('#report').addEventListener('click',e=>{
 if(e.target.closest('[contenteditable]'))return;
 const el=e.target.closest('[data-src]');if(!el)return;
 const title=el.dataset.label||el.querySelector('img')?.alt||el.textContent;
 $('#caption').textContent=title;stage.className='';$('#zoom').textContent='放大';
 $('#stage img').src=el.dataset.src;$('#stage img').alt=title;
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
for(const btn of $$('[data-step]'))btn.onclick=e=>{
 if(e.target.closest('[contenteditable]'))return;
 const n=btn.dataset.step;
 for(const b of $$('[data-step]'))b.setAttribute('aria-pressed',String(n===b.dataset.step));
 $$('.walkshow').forEach((f,i)=>f.hidden=String(i)!==n);
 if(e.isTrusted&&btn.getBoundingClientRect().top<$('header').offsetHeight+$('.langbar').offsetHeight)$('#journey').scrollIntoView();
};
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
 document.documentElement.style.setProperty('--lang-room',$('.langbar').offsetHeight+'px');
 document.documentElement.style.scrollPaddingTop=head+18+'px';
}).observe($('header'));
new ResizeObserver(()=>document.documentElement.style.setProperty('--lang-room',$('.langbar').offsetHeight+'px')).observe($('.langbar'));
setupMarket();
setupDemo();
const openDesign=setupDesign();
window.addEventListener('scroll',activeTab,{passive:true});activeTab();
const target=document.getElementById(location.hash.slice(1));
if(target===$('#captures')){
  history.replaceState(null,'','#paths');
  requestAnimationFrame(()=>{goSection('paths');openLayer(target)});
}else if(target)requestAnimationFrame(()=>goSection(target.id));
