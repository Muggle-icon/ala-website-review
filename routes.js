'use strict';
// The report URL stays fixed. Only public bitmaps and the embedded preview
// participate in route selection. Drafts and writes never pass through here.
const reportRoutes=(()=>{
 const mirror='https://ala-website-review.pages.dev/';
 const direct='https://muggle-icon.github.io/ala-official-website-demo-v5/';
 const enabled=location.hostname==='muggle-icon.github.io';
 const requests=new WeakMap();
 let preferred=0,failures=0;
 // The same 5.5 KB image exists in both copies of this V5 release. The old
 // mirror lacks it. Never block rendering on the probe or trust a failed one.
 const available=[false,false];
 const ready=enabled?new Promise(resolve=>{
   let won=false;
   const limit=setTimeout(resolve,450);
   [direct,mirror+'demo/'].forEach((root,i)=>{
     const probe=new Image();
     const expired=setTimeout(()=>probe.removeAttribute('src'),8000);
     probe.onload=()=>{
       clearTimeout(expired);
       if(!probe.naturalWidth)return;
       available[i]=true;
       if(!won){won=true;preferred=i;clearTimeout(limit);resolve()}
     };
     probe.onerror=()=>clearTimeout(expired);
     probe.src=root+'assets/screen/banner-noticias-960.webp';
   });
 }):Promise.resolve();

 // Native lazy images don't start a timer until they approach the viewport.
 const near=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries)if(isIntersecting){
     near.unobserve(target);
     requests.get(target)?.start();
   }
 },{rootMargin:'900px'}):null;
 function current(img){return requests.get(img)?.path}
 function image(img,path,failed){
   const old=requests.get(img);
   if(old?.path===path)return;
   old?.stop();
   if(!enabled||!/^images\/[a-z0-9_-]+\.(?:webp|png|jpg)(?:\?v=[0-9]+)?$/i.test(path)){
     requests.set(img,{path,stop:()=>{img.onerror=null}});
     img.onerror=()=>{requests.delete(img);failed?.()};
     img.src=path;
     return;
   }
   let timer,other,primaryFailed=false,secondaryFailed=false;
   function stop(){
     clearTimeout(timer);
     near?.unobserve(img);
     img.removeEventListener('load',stop);
     img.onerror=null;
     if(other){other.onload=other.onerror=null;other.removeAttribute('src')}
   }
   const job={path,stop,start:async()=>{
     await ready;
     if(requests.get(img)!==job||!img.isConnected)return;
     const first=preferred,second=1-first;
     const urls=[path,mirror+path];
     function giveUp(){
       if(!primaryFailed||!secondaryFailed)return;
       stop();
       requests.delete(img);
       failed?.();
     }
     // On a stall keep the first request alive. The alternate must actually
     // decode before replacing it. Repeated slices share the browser cache.
     function alternate(){
       if(other||!img.isConnected||requests.get(img)!==job)return;
       other=new Image();
       other.crossOrigin='anonymous';
       other.onload=()=>{
         if(requests.get(img)!==job||!img.isConnected)return;
         // One missing file is not evidence of an outage for the whole origin.
         if(preferred===first&&(!primaryFailed||++failures>=2)){
           preferred=second;failures=0;
         }
         stop();
         img.onerror=()=>{requests.delete(img);failed?.()};
         img.src=urls[second];
       };
       other.onerror=()=>{secondaryFailed=true;giveUp()};
       other.src=urls[second];
     }
     img.crossOrigin='anonymous';
     img.addEventListener('load',stop,{once:true});
     img.onerror=()=>{primaryFailed=true;alternate();giveUp()};
     timer=setTimeout(alternate,path.includes('-sm.')?2400:4800);
     img.src=urls[first];
   }};
   requests.set(img,job);
   if(near&&img.loading==='lazy'&&!img.hasAttribute('src'))near.observe(img);
   else job.start();
 }

 // Start a second frame only when the first fails or stalls. Do not reload
 // either the current page or language after the first usable preview.
 async function demo(frame,site){
   if(!enabled){frame.src=site;return}
   await ready;
   const urls=[site,mirror+'demo/?lang=zh&embed=472'];
   const first=preferred===1&&available[1]?1:0;
   const frames=[];
   let finished=false,delay,check,expiry,retry;
   const host=frame.parentNode;
   function finish(winner){
     if(finished)return;
     finished=true;
     retry?.remove();
     clearTimeout(delay);clearInterval(check);clearTimeout(expiry);
     window.removeEventListener('message',receive);
     for(const el of frames)if(el){
       el.onload=null;
       if(el!==winner)el.remove();
     }
     winner.id='live-demo';
     winner.hidden=false;
     winner.removeAttribute('aria-hidden');
   }
   function receive(event){
     if(event.origin===new URL(mirror).origin&&event.source===frames[1]?.contentWindow&&
        event.data==='ala-preview-ready-474a25f')finish(frames[1]);
   }
   function checkDirect(){
     const doc=frames[0]?.contentDocument;
     if(doc?.querySelector('.site-nav')&&doc.querySelector('main')&&doc.readyState!=='loading')finish(frames[0]);
   }
   function backup(){
     if(finished||frames[1-first])return;
     const extra=frame.cloneNode(false);
     extra.removeAttribute('id');extra.removeAttribute('src');
     extra.hidden=true;extra.setAttribute('aria-hidden','true');
     start(extra,1-first);
     host.append(extra);
   }
   function start(el,i){
     frames[i]=el;
     el.loading='eager';
     el.onload=()=>{checkDirect();if(i===first&&!finished)backup()};
     el.src=urls[i];
   }
   window.addEventListener('message',receive);
   start(frame,first);
   check=setInterval(checkDirect,150);
   delay=setTimeout(backup,3500);
   expiry=setTimeout(()=>{
     if(finished)return;
     clearInterval(check);
     // Both requests may still succeed. Keep the load handlers active.
     // A browser error page must not strand the viewer or trigger a reload loop.
     retry=document.createElement('button');
     retry.textContent='重新加载官网预览';
     retry.className='primary';
     retry.onclick=()=>{
       finished=true;window.removeEventListener('message',receive);
       frame.onload=null;
       retry.remove();
       frames[1-first]?.remove();
       frame.removeAttribute('src');
       demo(frame,site);
     };
     host.querySelector('.demo-toolbar').append(retry);
   },22000);
 }
 return {image,current,demo};
})();
