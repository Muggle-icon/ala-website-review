'use strict';
// Six overview designs plus the separate collection proposal. Originals stay intact.
const alaPages=[
 [1,'首页'],[7,'科技与安全'],[3,'博客'],[8,'常见问题'],
 [4,'公司动态'],[2,'关于我们'],[9,'催收专题']
];
function artboard(id,label){
 if(id===9)return '<img class="collection-art" loading="lazy" src="images/ala-collection-zh.webp" alt="催收、逾期与还款帮助专题设计" width="1920" height="3964">';
 const h=pages[id-1][1];
 return '<span class="board" data-page="'+id+'" style="aspect-ratio:1920/'+h+'">'+
  '<span class="canvas" style="width:1640px;height:'+h*1640/1920+'px;top:0"><img loading="lazy" decoding="async" src="'+pageImage(id)+'" alt="'+label+'中文设计稿" width="1920" height="'+h+'"><span class="layers" aria-hidden="true"></span></span></span>';
}
function renderBoards(){
 return '<div class="ala-boards" id="designs">'+alaPages.map(([id,label])=>
   '<figure><figcaption>'+field('ala-page-'+id,label)+'</figcaption>'+
   '<button type="button" data-enlarge="'+id+'" aria-haspopup="dialog" aria-label="放大'+label+'长图">'+artboard(id,label)+'</button></figure>'
 ).join('')+'</div>';
}
function renderEnlargement(){
 return '<dialog id="alaZoom" aria-labelledby="artName"><div class="row"><b id="artName"></b>'+
 '<div id="artLang" role="group" aria-label="图片语言"><button data-lang="zh">中文</button><button data-lang="es">Español</button><button data-lang="src">原稿</button></div>'+
 '<button data-close aria-label="关闭长图">×</button></div><div id="artPage" tabindex="0"></div></dialog>';
}
function setupDesign(){
 const zoom=$('#alaZoom'), page=$('#artPage');
 function paint(board,lang='zh'){
   const layer=board.querySelector('.layers');
   if(layer.dataset.painted===lang)return;
   layer.dataset.painted=lang;
   layer.replaceChildren();
   if(lang==='src')return;
   const id=Number(board.dataset.page);
   const nodes=[];
   for(const {x,y,w,h,size,style:s,...labels} of copyLayers.get(id)){
     if(labels[lang]==null)continue;
     const fill=document.createElement('span'),content=document.createElement('span');
     content.textContent=labels[lang];
     const font=lang==='es'&&s.esSize?s.esSize:size;
     fill.className='ink';fill.lang=lang==='es'?'es-MX':'zh-CN';
     fill.style.cssText='left:'+x*2+'px;top:'+y*2+'px;width:'+w*2+'px;height:'+h*2+'px;background:'+(s.bg||'#fff')+';color:'+(s.color||'#171b25')+';font-size:'+font*2+'px;font-weight:'+(s.weight||400)+';line-height:'+(s.lh||1.36)+';text-align:'+(s.align||'left')+';border-radius:'+(s.radius||0)*2+'px;padding:0 '+(s.pad||0)*2+'px';
     fill.append(content);nodes.push(fill);
   }
   layer.append(...nodes);
   let measure=nodes;
   for(let pass=0;pass<8;pass++){
     measure=measure.filter(box=>box.firstElementChild.scrollHeight>box.clientHeight+1||box.firstElementChild.scrollWidth>box.clientWidth+1);
     if(!measure.length)break;
     for(const box of measure)box.style.fontSize=parseFloat(box.style.fontSize)*.92+'px';
   }
 }
 function scale(board){
   const width=board.getBoundingClientRect().width;
   if(width>0){board.querySelector('.canvas').style.transform='scale('+width/1640+')';paint(board,board.dataset.lang||'zh')}
 }
 const observer=new ResizeObserver(entries=>entries.forEach(e=>scale(e.target)));
 for(const board of $$('.ala-boards .board')){observer.observe(board);scale(board)}
 function switchLanguage(lang){
   const board=page.querySelector('.board');
   if(!board)return;
   board.dataset.lang=lang;scale(board);
   for(const btn of $$('#artLang button'))btn.setAttribute('aria-pressed',String(btn.dataset.lang===lang));
 }
 for(const btn of $$('#artLang button'))btn.onclick=()=>switchLanguage(btn.dataset.lang);
 for(const btn of $$('[data-enlarge]'))btn.onclick=()=>{
   const old=page.querySelector('.board');if(old)observer.unobserve(old);
   $('#artName').textContent=btn.parentElement.querySelector('figcaption').textContent;
   $('#artLang').hidden=btn.dataset.enlarge==='9';
   page.replaceChildren(btn.firstElementChild.cloneNode(true));
   openLayer(zoom);
   const board=page.querySelector('.board');
   if(board){observer.observe(board);switchLanguage('zh')}
   page.scrollTo(0,0);page.focus({preventScroll:true});
 };
}
