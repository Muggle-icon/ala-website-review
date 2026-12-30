'use strict';
// The gallery is also the filtered view. Each image and each editable list
// exists only once, so changing category never loses unpublished edits.
const helpHeight=5249;
const alaPages=[
 [1,'首页',10437,[
  '把借款额度和下载入口留在首屏，评分、下载量和用户评价移到后面。',
  '增加运营公司全称、登记编号和 SIPRES 查询入口，让用户能自己核实 ALA 的身份。']],
 [7,'科技与安全',7000,[
  '分别解释身份验证、额度评估和数据保护，让用户知道为什么要授权。',
  '列出假客服和预付费骗局的识别方法，发现异常时可按步骤停转、核实、留证。']],
 [3,'博客',3024,[
  '按日常预算、金融知识和防诈分类，用户可以从自己的问题找文章。',
  '用发薪前只剩 700 比索、同利率借款总成本不同等例子，讲清预算和借款成本。']],
 [8,'常见问题',helpHeight,[
  '把 WhatsApp 咨询入口放在常见问题前面，用户可以直接联系客服。',
  '常见问题分为六类，用户可展开查看答案、反馈是否有用，也可在下方查找客服电话和服务时间。']],
 [4,'公司动态',3760,[
  '单独发布公司公告和媒体报道，标明日期，保留新闻原文入口。',
  '把“墨西哥制造”标识授权和 UNAM 校园招聘写成独立新闻，说明 ALA 在当地做了什么。']],
 [2,'关于我们',9207,[
  '集中展示办公地址、电话、邮箱和运营主体，让用户知道谁在提供服务、如何联系。',
  '补充本地团队照片、工作场景和招聘信息，让服务承诺对应到真实的团队。']],
 [9,'催收专题',3964,[
  '把逾期前后会发生什么、暂时还不上时如何联系 ALA，整理成独立专题。',
  '先说明怎么核实来电身份，再列出还款未入账、遭遇威胁等情况需要保留的投诉凭证。']]
];
// These coordinates belong to the archived artwork, also used by the
// help page and shared footers. The live Demo captures have their own footer.
const homeHeight=16004,footerTop=14694;
const footerHeight=homeHeight-footerTop,collectionEnd=3058;
const blogHeight=alaPages.find(([id])=>id===3)[2]+footerHeight;
function proof(id,label,h,footer=false){
 if(id===9)return '<span class="collection-body" style="aspect-ratio:1920/'+collectionEnd+'"><img class="collection-art" decoding="async" alt="催收、逾期与还款帮助专题设计" width="1920" height="'+h+'"></span>';
 return '<span class="board'+(footer?' shared-foot':'')+'" data-page="'+id+'" style="aspect-ratio:1920/'+(footer?footerHeight:h)+'">'+
  '<span class="canvas" style="width:1920px;height:'+h+'px;top:0"><img decoding="async" alt="'+label+'设计稿" width="1920" height="'+h+'"><span class="layers" aria-hidden="true"></span></span></span>';
}
function artboard(id,label,h){
 // The new home captures already contain the translated lettering.
 if(id===1)return '<img class="home-capture" decoding="async" alt="ALA 首页长图" width="1920" height="'+h+'">';
 return proof(id,label,h)+(id===1||id===8?'':proof(1,'ALA 页尾',homeHeight,true));
}
function renderBoards(){
 const filters=[[0,'全部'],...alaPages].map(([id,label])=>
  '<button type="button" id="ala-design-'+id+'" aria-pressed="'+(id===0)+'" aria-controls="ala-sheets" data-category="'+id+'">'+label+'</button>').join('');
 return '<div id="designs"><div class="ala-controls"><div class="ala-filters" role="group" aria-label="ALA 页面分类">'+filters+'</div>'+
  '<button type="button" id="alaLength" aria-pressed="true" aria-controls="ala-sheets">显示完整长图</button></div>'+
  '<div class="ala-boards compact" id="ala-sheets" style="--blog-limit:'+(100*blogHeight/1920)+'cqw;--blog-ratio:1920/'+blogHeight+'">'+alaPages.map(([id,label,h,changes])=>
   '<figure data-sheet="'+id+'"><figcaption>'+field('ala-page-'+id,label,'h4')+
    pointList('ala-changes-'+id,label+'改动点',changes)+'</figcaption>'+
   '<div class="art-window"><button type="button" data-enlarge="'+id+'" aria-haspopup="dialog" aria-label="放大'+label+'长图">'+artboard(id,label,h)+'</button></div></figure>'
 ).join('')+'</div></div>';
}
function renderEnlargement(){
 return '<dialog id="alaZoom" aria-labelledby="artName"><div class="row"><b id="artName"></b>'+
 '<div id="artLang" role="group" aria-label="图片语言"><button data-lang="zh">中文</button><button data-lang="es">Español</button><button data-lang="src">原稿</button></div>'+
 '<button data-close aria-label="关闭长图">×</button></div><div id="artPage" tabindex="0"></div></dialog>';
}
function setupDesign(){
 const zoom=$('#alaZoom'),page=$('#artPage'),grid=$('#ala-sheets'),area=$('#designs');
 const filters=$$('.ala-filters button'),sheets=$$('.ala-boards figure');
 const length=$('#alaLength'),windows=$$('#ala-sheets .art-window');
 // Overlay the indicator so a native scrollbar cannot change the blog ratio.
 const tracks=new ResizeObserver(rows=>rows.forEach(row=>updateColumnThumb(row.target)));
 for(const el of windows){
   tracks.observe(el);
   el.addEventListener('scroll',()=>updateColumnThumb(el),{passive:true});
   el.addEventListener('keydown',e=>{
     if(el.scrollHeight<=el.clientHeight||e.altKey||e.ctrlKey||e.metaKey)return;
     const h=el.clientHeight;
     const delta={ArrowDown:55,ArrowUp:-55,PageDown:h*.9,PageUp:-h*.9,Home:-el.scrollHeight,End:el.scrollHeight}[e.key];
     if(delta!==undefined){e.preventDefault();el.scrollTop+=delta}
   });
 }
 length.onclick=()=>{
   const compact=grid.classList.toggle('compact');
   length.setAttribute('aria-pressed',String(compact));
   length.textContent=compact?'显示完整长图':'分列滚动';
   for(const el of windows){el.scrollTop=0;updateColumnThumb(el)}
 };
 function syncNames(){
   sheets.forEach((sheet,i)=>{
     const title=sheet.querySelector('h4').textContent;
     filters[i+1].textContent=title;
     sheet.querySelector('[data-enlarge]').setAttribute('aria-label','放大'+title+'长图');
   });
 }
 const names=new MutationObserver(syncNames);
 for(const sheet of sheets)names.observe(sheet.querySelector('h4'),{childList:true,subtree:true,characterData:true});
 for(const btn of filters)btn.onclick=()=>{
   if(btn.getAttribute('aria-pressed')==='true')return;
   const active=btn.dataset.category,top=area.getBoundingClientRect().top;
   if(location.hash.startsWith('#ala-design-'))history.replaceState(history.state,'','#'+btn.id);
   for(const b of filters)b.setAttribute('aria-pressed',String(b===btn));
   for(const s of sheets)s.hidden=active!=='0'&&s.dataset.sheet!==active;
   grid.classList.toggle('single',active!=='0');
   length.hidden=active!=='0';
   for(const el of windows){el.scrollTop=0;updateColumnThumb(el)}
   for(const sheet of sheets){
     if(sheet.hidden)continue;
     if(active!=='0'||!near)loadArt(sheet,active!=='0');
     else near.observe(sheet);
   }
   if(top<$('header').offsetHeight||top>window.innerHeight*.36)area.scrollIntoView({block:'start'});
 };
 // Reuse the same image URL and only the footer's typeset nodes. No additional
 // image export, and no six copies of the rest of the homepage's lettering.
 const footerLayers=new Map();
 function scale(board){
   const width=board.getBoundingClientRect().width;
   if(width<=0)return;
   const canvas=board.querySelector('.canvas');
   const footer=board.classList.contains('shared-foot');
   canvas.style.transform='scale('+width/1920+')'+(footer?' translateY(-'+footerTop+'px)':'');
   const img=canvas.querySelector('img');
   if(!img.complete||!img.naturalWidth)return;
   const lang=board.dataset.lang||'zh',layer=board.querySelector('.layers');
   if(layer.dataset.painted===lang)return;
   const prepared=img.hasAttribute('data-prepared');
   if(footer&&prepared&&footerLayers.has(lang)){
     layer.replaceChildren(...footerLayers.get(lang).map(node=>node.cloneNode(true)));
     layer.dataset.painted=lang;
     return;
   }
   paintWords(board,lang);
   if(board.dataset.page!=='1')return;
   const nodes=Array.from(layer.children).filter(node=>parseFloat(node.style.top)>=footerTop);
   if(footer)layer.replaceChildren(...nodes);
   if(prepared&&!footerLayers.has(lang))footerLayers.set(lang,nodes.map(node=>node.cloneNode(true)));
 }
 const observer=new ResizeObserver(entries=>entries.forEach(e=>scale(e.target)));
 // The small and large images share the exact same 1920-unit type layer.
 // Only an explicit request for the original should fetch the full source.
 function loadArt(container,large,lang='zh'){
   const home=container.querySelector('.home-capture');
   if(home){
     // Only the report origin has this edition. Keep the previous original
     // available under 原稿 and use the other Chinese size on network errors.
     const zh='./images/ala-home-1230-zh.webp',small='./images/ala-home-1230-zh-sm.webp';
     const src='images/page-01.jpg';
     const paths=lang==='src'?[src]:lang==='es'?['./images/ala-home-1230-es.webp',src]:large?[zh,small]:[small,zh];
     if(!large&&reportRoutes.current(home)===zh&&home.naturalWidth>=1920)return;
     const next=()=>reportRoutes.image(home,paths.shift(),paths.length?next:undefined);
     next();
     return;
   }
   for(const img of container.querySelectorAll('.canvas>img, .collection-art'))loadImage(img,large,lang);
 }
 function loadImage(img,large,lang){
   const board=img.closest('.board');
   const id=board?.dataset.page||'9';
   const source=id==='9'?'images/ala-collection-zh.webp':'images/page-0'+id+(id==='8'?'.png':'.jpg');
   const version=id==='8'?'?v=2':'';
   const asset=lang==='src'?source:'images/view-ala-'+id+'-'+lang+(large?'':'-sm')+'.webp'+version;
   if(reportRoutes.current(img)===asset)return;
   if(!large&&img.naturalWidth>=1500)return;
   if(board){
     if(board.dataset.lang&&board.dataset.lang!==lang)board.style.visibility='hidden';
     board.dataset.lang=lang;
     img.onload=()=>{scale(board);board.style.removeProperty('visibility')};
   }
   img.toggleAttribute('data-prepared',asset!==source);
   reportRoutes.image(img,asset,()=>{
     if(asset!==source){
       img.removeAttribute('data-prepared');
       if(board)delete board.querySelector('.layers').dataset.painted;
       reportRoutes.image(img,source);
     }
   });
 }
 const near='IntersectionObserver' in window?new IntersectionObserver(entries=>{
   for(const entry of entries){
     if(!entry.isIntersecting||entry.target.hidden)continue;
     loadArt(entry.target,grid.classList.contains('single'));
     near.unobserve(entry.target);
   }
 },{rootMargin:'400px 0px'}):null;
 for(const sheet of sheets){
   for(const board of sheet.querySelectorAll('.board'))observer.observe(board);
   if(near)near.observe(sheet);else loadArt(sheet,false);
 }
 window.addEventListener('beforeprint',()=>sheets.forEach(s=>{if(!s.hidden)loadArt(s,true)}));
 function switchLanguage(lang){
   loadArt(page,true,lang);
   for(const btn of $$('#artLang button'))btn.setAttribute('aria-pressed',String(btn.dataset.lang===lang));
 }
 for(const btn of $$('#artLang button'))btn.onclick=()=>switchLanguage(btn.dataset.lang);
 for(const btn of $$('[data-enlarge]'))btn.onclick=()=>{
   const [id,label,h]=alaPages.find(([id])=>String(id)===btn.dataset.enlarge);
   $('#artName').textContent=btn.closest('figure').querySelector('h4').textContent;
   $('#artLang').hidden=id===9;
   page.innerHTML=artboard(id,label,h);
   openLayer(zoom);
   for(const board of page.querySelectorAll('.board')){observer.observe(board);scale(board)}
   switchLanguage('zh');
   page.scrollTo(0,0);page.focus({preventScroll:true});
 };
 zoom.addEventListener('close',()=>{
   for(const board of page.querySelectorAll('.board'))observer.unobserve(board);
   page.replaceChildren();
 });
}
