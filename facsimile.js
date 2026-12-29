'use strict';
// The full-width Chinese layer is clipped to the same original coordinates
// as the photograph. It is shared by the five-up view and annotated reader.
function translationFrame(id,offset=0,limit=Infinity){
  if(!translations[id]?.length)return '';
  return '<span class="cn-grid" aria-hidden="true" lang="zh-CN" data-cn="'+id+'" data-offset="'+offset+'" data-limit="'+limit+'"></span>';
}
function localizeScreens(){
  function scale(el){
    const width=el.parentElement.querySelector("img").getBoundingClientRect().width;
    if(width<1)return;
    el.style.transform='scale('+width/1200+')';
    if(el.childElementCount)return;
    const start=+el.dataset.offset, end=+el.dataset.limit;
    const nodes=[];
    for(const [x,y,w,h,label,size,bg,fg,bold,align,line=1.34,deg=0] of translations[el.dataset.cn]){
      if(y+h<=start||y>=end)continue;
      const box=document.createElement('span'),copy=document.createElement('span');
      box.style.cssText='left:'+x+'px;top:'+(y-start)+'px;width:'+w+'px;height:'+h+'px;font-size:'+size+'px;line-height:'+line+';font-weight:'+bold+';color:'+fg+';text-align:'+align+';background:'+bg;
      if(deg)box.style.transform='rotate('+deg+'deg)';
      copy.textContent=label;box.append(copy);nodes.push(box);
    }
    el.append(...nodes);
    let measure=nodes;
    for(let pass=0;pass<14;pass++){
      measure=measure.filter(box=>{
        const t=box.firstElementChild;
        return t.scrollHeight>box.clientHeight+1||t.scrollWidth>box.clientWidth+1;
      });
      if(!measure.length)break;
      for(const box of measure)box.style.fontSize=parseFloat(box.style.fontSize)*.92+'px';
    }
  }
  const ro=new ResizeObserver(rows=>rows.forEach(row=>{
    for(const n of row.target.children)if(n.dataset.cn)scale(n);
  }));
  function use(el){ro.observe(el.parentElement);scale(el)}
  for(const el of $$('.cn-grid'))use(el);
  return ()=>$$('.cn-grid').forEach(el=>{if(el.offsetWidth)scale(el)});
}
