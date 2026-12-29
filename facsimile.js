'use strict';
// Keep all translations in the original 1200-unit coordinate system.
function translationFrame(id,offset=0,limit=Infinity){
  if(!translations[id]?.length)return '';
  return '<span class="cn-grid" aria-hidden="true" lang="zh-CN" data-cn="'+id+'" data-offset="'+offset+'" data-limit="'+limit+'"></span>';
}
function localizeScreens(){
  // Layout only the active tab and the open sheet. Read all widths before
  // writing any labels, then fit them together in one pass per font size.
  function fit(frames){
    const sizes=frames.map(el=>[el,el.parentElement.getBoundingClientRect().width]);
    let measure=[];
    for(const [el,width] of sizes){
      if(width<1)continue;
      const scale='scale('+width/1200+')';
      if(el.style.transform!==scale)el.style.transform=scale;
      if(el.childElementCount)continue;
      const start=+el.dataset.offset,end=+el.dataset.limit;
      const nodes=[];
      for(const [x,y,w,h,label,size,bg,fg,bold,align,line=1.34,deg=0] of translations[el.dataset.cn]){
        if(y+h<=start||y>=end)continue;
        const box=document.createElement('span'),copy=document.createElement('span');
        box.style.cssText='left:'+x+'px;top:'+(y-start)+'px;width:'+w+'px;height:'+h+'px;font-size:'+size+'px;line-height:'+line+';font-weight:'+bold+';color:'+fg+';text-align:'+align+';background:'+bg;
        if(deg)box.style.transform='rotate('+deg+'deg)';
        copy.textContent=label;box.append(copy);nodes.push(box);
      }
      el.append(...nodes);measure.push(...nodes);
    }
    for(let pass=0;pass<14&&measure.length;pass++){
      measure=measure.filter(box=>{
        const t=box.firstElementChild;
        return t.scrollHeight>box.clientHeight+1||t.scrollWidth>box.clientWidth+1;
      });
      for(const box of measure)box.style.fontSize=parseFloat(box.style.fontSize)*.92+'px';
    }
  }
  const ro=new ResizeObserver(rows=>fit(rows.filter(r=>r.contentRect.width>0).map(r=>r.target.querySelector('.cn-grid'))));
  for(const el of $$('.cn-grid'))ro.observe(el.parentElement);
  function refresh(){
    fit($$('.topic-view:not([hidden]) .cn-grid, #reader[open] .sheet:not([hidden]) .cn-grid'));
  }
  refresh();
  return refresh;
}
