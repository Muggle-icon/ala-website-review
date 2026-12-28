'use strict';
// Each design has one immutable original and a set of live, language-specific text layers.
// The artboard retains identical dimensions across all three modes.
let language='zh';
const langButtons=()=>'<div class="segments lang" role="group" aria-label="新版设计稿语言">'+
 [['zh','中文'],['es','Español'],['src','原稿']].map(([k,n])=>'<button data-lang="'+k+'" aria-pressed="'+(language===k)+'">'+n+'</button>').join('')+'</div>';
function artboard(id,start=0,end=pages[id-1][1]){
 const height=pages[id-1][1];
 return '<span class="board" data-page="'+id+'" data-from="'+start+'" data-to="'+end+'" style="aspect-ratio:1920/'+(end-start)+'">'+
 '<span class="canvas" style="width:1640px;height:'+height*1640/1920+'px;top:'+(-100*start/(end-start))+'%"><img loading="lazy" src="'+pageImage(id)+'" alt="'+pages[id-1][0]+'设计稿" width="1920" height="'+height+'"><span class="layers" aria-hidden="true"></span></span></span>';
}
function renderDesignViewer(){
 const options=galleryOrder.map(id=>'<option value="'+id+'">'+pages[id-1][0]+'</option>').join('');
 return '<dialog id="design" aria-label="ALA 新版设计稿"><div class="designbar">'+
 '<div class="view-select"><select id="choosePage" aria-label="选择完整设计稿">'+options+'</select><select aria-label="跳转到模块" id="choosePart"></select></div>'+
 langButtons()+'<div class="view-actions"><button id="readCopy">读文案</button><button id="artZoom">放大</button><button data-close aria-label="关闭设计稿">×</button></div></div>'+
 '<div class="designline"><span id="viewHint"></span><div id="viewLinks"></div></div>'+
 '<div id="artScroller" tabindex="0"><div id="artArea"></div></div>'+
 '<div id="copyText" tabindex="0" hidden>'+pages.map(([name,height,marks],i)=>{
   const id=i+1;
   return '<div data-text="'+id+'" hidden>'+marks.map(([y,title],j)=>{
     const rows=copyLayers.get(id).map((b,k)=>[b,k]).filter(([b])=>b.zh&&b.y>=42&&b.y*1920/820>=y&&b.y*1920/820<(marks[j+1]?.[0]||height)).sort(([a],[b])=>a.y-b.y||a.x-b.x);
     if(!rows.length)return '';
     return '<div data-text-part="'+j+'"><h4>'+title+'</h4>'+rows.map(([b,k])=>'<div class="translation">'+field('copy-'+id+'-'+k+'-zh',b.zh,'p')+(b.es?'<div lang="es-MX">'+field('copy-'+id+'-'+k+'-es',b.es,'p')+'</div>':'<small>西文保留原稿</small>')+'</div>').join('')+'</div>';
   }).join('')+'</div>'
 }).join('')+'</div></dialog>';
}
function setupDesign(){
 const viewer=$('#design'),area=$('#artArea'),scroller=$('#artScroller'),copy=$('#copyText'),read=$('#readCopy');
 const select=$('#choosePage'),part=$('#choosePart');
 let current=1,zoomed=false,showCopy=false,returnLang=null,originY=0,originPart=0;
 const journeyBack=[];
 let landing=null;
 const sources=new Map($$('#copyText [data-key]').map(el=>[el.dataset.key,el]));
 function paint(board){
  const layer=board.querySelector('.layers');
  if(layer.dataset.painted===language)return;
  layer.dataset.painted=language;
  layer.replaceChildren();
  if(language==='src')return;
  const id=+board.dataset.page,from=+board.dataset.from,to=+board.dataset.to;
  const nodes=[];
  copyLayers.get(id).forEach(({x,y,w,h,size,style:s,...labels},i)=>{
    if(y*1920/820>=to || (y+h)*1920/820<=from||labels[language]==null)return;
    const fill=document.createElement('span'),content=document.createElement('span');
    const key='copy-'+id+'-'+i+'-'+language;
    content.textContent=sources.get(key)?.textContent||labels[language];
    const font=language==='es'&&s.esSize?s.esSize:size;
    fill.className='ink';fill.lang=language==='es'?'es-MX':'zh-CN';
    fill.style.cssText='left:'+x*2+'px;top:'+y*2+'px;width:'+w*2+'px;height:'+h*2+'px;background:'+(s.bg||'#fff')+';color:'+(s.color||'#171b25')+';font-size:'+font*2+'px;font-weight:'+(s.weight||400)+';line-height:'+(s.lh||1.36)+';text-align:'+(s.align||'left')+';border-radius:'+(s.radius||0)*2+'px;padding:0 '+(s.pad||0)*2+'px';
    fill.append(content);nodes.push(fill);
  });
  layer.append(...nodes);
  fit(layer);
 }
 function fit(layer){
  // Text is measured on the unscaled grid. Even edited strings stay within their own module.
  let nodes=Array.from(layer.children);
  for(let pass=0;pass<4;pass++){
    const overflow=nodes.filter(box=>box.firstElementChild.offsetHeight>box.offsetHeight+1);
    if(!overflow.length)break;
    for(const el of overflow)el.style.fontSize=parseFloat(el.style.fontSize)*.89+'px';
    nodes=overflow;
  }
 }
 function scale(board){
   const width=board.getBoundingClientRect().width;if(!width)return;
   board.querySelector('.canvas').style.transform='scale('+width/1640+')';
   paint(board);
 }
 const observer=new ResizeObserver(entries=>entries.forEach(e=>scale(e.target)));
 for(const board of $$('.board'))observer.observe(board);
 new MutationObserver(()=>{
   for(const layer of $$('.layers'))delete layer.dataset.painted;
   $$('.board').forEach(scale);
 }).observe(copy,{childList:true,subtree:true,characterData:true});
 function setLang(code){
   language=code;$('#collectionDemo').dataset.view=code;viewer.classList.toggle('is-original',code==='src');
   for(const b of $$('[data-lang]'))b.setAttribute('aria-pressed',String(code===b.dataset.lang));
   $$('.board').forEach(scale);
   $('#viewHint').textContent=showCopy?'中文与墨西哥西语建议稿 · 可在编辑模式下修改':code==='src'?'12 月 28 日原稿 · 静态设计图':'文案预览 · 可点导航与示例文章，不办理业务';
 }
 const pos=()=>scroller.scrollTop*1920/Math.max(1,area.clientWidth);
 const indexAt=y=>Math.max(0,pages[current-1][2].findLastIndex(m=>m[0]<=y+1));
 function whichPart(){
   if(landing&&landing.copy===showCopy&&Math.abs((showCopy?copy:scroller).scrollTop-landing.top)<1)return landing.n;
   landing=null;
   if(showCopy){
     const items=Array.from(copy.querySelectorAll('[data-text]:not([hidden])>[data-text-part]'));
     return +(items.filter(el=>el.getBoundingClientRect().top<=copy.getBoundingClientRect().top+85).at(-1)?.dataset.textPart||0);
   }
   return indexAt(pos()+Math.min(scroller.clientHeight*.28,140)*1920/Math.max(1,area.clientWidth));
 }
 function track(){
   if(!viewer.open)return;
   part.value=String(whichPart());
 }
 function jumpY(y,left=0,n=indexAt(y)){
   scroller.scrollTo(left,Math.round(y*area.clientWidth/1920));
   landing={n,top:scroller.scrollTop,copy:false};
   track();
 }
 function setZoom(z){
   const n=whichPart(),y=pos(),basis=area.clientWidth||1;
   const middle=(scroller.scrollLeft+scroller.clientWidth/2)/basis;
   zoomed=z;area.classList.toggle('magnified',z);
   $('#artZoom').textContent=z?'适宽':'放大';
   scale(area.querySelector('.board'));
   jumpY(z?Math.max(y,pages[current-1][2][n][0]):y,middle*area.clientWidth-scroller.clientWidth/2,n);
 }
 function scrollText(n){
   const page=copy.querySelector('[data-text="'+current+'"]');
   const destination=page.querySelector('[data-text-part="'+n+'"]')||page;
   copy.scrollTop+=destination.getBoundingClientRect().top-copy.getBoundingClientRect().top-18;
   landing={n,top:copy.scrollTop,copy:true};
   track();
 }
 function toggleText(flag){
   if(flag===showCopy)return;
   const n=whichPart();
   if(flag){originY=pos();originPart=n}
   showCopy=flag;copy.hidden=!flag;scroller.hidden=flag;$('#artZoom').hidden=flag;
   viewer.querySelector('.lang').hidden=flag;
   read.textContent=flag?'看画面':'读文案';read.setAttribute('aria-pressed',String(flag));
   if(flag){scrollText(n);originPart=whichPart()}
   else {scale(area.querySelector('.board'));jumpY(n===originPart?originY:pages[current-1][2][n][0],scroller.scrollLeft,n)}
   setLang(language);
 }
 const related={1:[8,'帮助中心'],2:[1,'首页'],3:[5,'打开预算文章'],4:[6,'打开授权公告'],5:[3,'返回博客列表'],6:[4,'返回新闻中心'],7:[8,'帮助中心'],8:[1,'首页']};
 function showPage(id,y=0,n=null){
   if(showCopy)toggleText(false);
   const old=area.querySelector('.board');if(old)observer.unobserve(old);
   current=id;select.value=String(id);
   for(const group of document.querySelectorAll("#copyText [data-text]"))group.hidden=+group.dataset.text!==current;
   part.innerHTML=pages[id-1][2].map((m,i)=>'<option value="'+i+'">'+m[1]+'</option>').join('');
   const [dest,title]=related[id];
   $('#viewLinks').innerHTML='<button data-related="'+dest+'">'+title+' →</button>';
   if(journeyBack.length&&journeyBack.at(-1).id!==dest)$('#viewLinks').insertAdjacentHTML('afterbegin','<button id="designBack">← 上一页</button>');
   area.innerHTML=artboard(id);
   const board=area.querySelector('.board');observer.observe(board);
   if(!viewer.open)openLayer(viewer);
   scale(board);setLang(language);
   makeLinks(board,id);
   jumpY(y,0,n??indexAt(y));
   scroller.focus({preventScroll:true});
 }
 function follow(id,y=0){
   const previous=journeyBack.at(-1);
   if(previous&&previous.id===id&&y===0){back();return}
   if(id===current){jumpY(y);return}
   journeyBack.push({id:current,y:showCopy?pages[current-1][2][whichPart()][0]:pos(),n:whichPart()});
   showPage(id,y);
 }
 function back(){
   const prior=journeyBack.pop();if(prior)showPage(prior.id,prior.y,prior.n);
 }
 function makeLinks(board,id){
   const canvas=board.querySelector('.canvas');
   function add(x,y,w,h,dest,top=0){
     const b=document.createElement('button');
     b.className='hotlink';
     b.setAttribute('aria-label','预览'+(top?'首页登记信息':pages[dest-1][0]));
     b.style.cssText='left:'+x*2+'px;top:'+y*2+'px;width:'+w*2+'px;height:'+h*2+'px';
     b.onclick=()=>follow(dest,top);
     canvas.append(b);
   }
   copyLayers.get(id).slice(0,7).forEach(({x,y,w,h},i)=>add(x,y,w,h,[1,1,7,3,4,8,2][i],i===1?7772:0));
   if(id===1){
     add(65,3331.25+1226,224,244,5);
     add(365,3331.25+1476,104,44,3);
     add(64,4996.875+579,120,46,8);
     add(418,4996.875+758,333,61,8);
   }
   if(id===3)add(66,985,224,239,5);
   if(id===4)add(66,320,690,243,6);
   if(id===5||id===6)add(62,47,125,42,id===5?3:4);
 }
 select.onchange=()=>{journeyBack.length=0;showPage(+select.value)};
 part.onchange=()=>showCopy?scrollText(+part.value):jumpY(pages[current-1][2][+part.value][0]);
 read.onclick=()=>toggleText(!showCopy);
 $('#artZoom').onclick=()=>setZoom(!zoomed);
 scroller.addEventListener('scroll',track,{passive:true});
 copy.addEventListener('scroll',track,{passive:true});
 viewer.addEventListener('close',()=>{
   if(returnLang){setLang(returnLang);returnLang=null}
 });
 function open(id,y=0,proof=false){
   if(showCopy)toggleText(false);
   journeyBack.length=0;
   if(proof){returnLang=language;setLang('src')}
   zoomed=false;area.classList.remove('magnified');$('#artZoom').textContent='放大';
   showPage(id,y);
 }
 $('#report').addEventListener('click',e=>{
   if(e.target.closest('[contenteditable]'))return;
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.design)open(+b.dataset.design,+b.dataset.y,b.hasAttribute('data-proof'));
   if(b.dataset.lang){
     if(viewer.open&&returnLang&&b.dataset.lang!=='src')returnLang=null;
     setLang(b.dataset.lang);
   }
   if(b.dataset.related)follow(+b.dataset.related);
   if(b.id==='designBack')back();
 });
 setLang(language);
 return open;
}
