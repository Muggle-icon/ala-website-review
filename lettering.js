'use strict';
// The JPG is always the bottom layer. Recover the surface only under the
// original letter strokes, working in small, native-resolution text runs.
// Nothing is written back to the artwork. All decorative artwork, gradients,
// marks, store badges, image edges and pre-existing Chinese copy stay in place.
function clearType(rgba,w,h,light){
 const n=w*h,marks=new Uint8Array(n);
 // Detect light letters on the ink-blue or photographic surfaces, and
 // dark / blue letters on the white, pale and metallic surfaces.
 for(let k=0;k<n;k++){
   const i=k*4,r=rgba[i],g=rgba[i+1],b=rgba[i+2];
   if(light ? Math.min(r,g,b)>158 || (r>180&&r>g+25) ||
          (r>76 && Math.abs(r-b)<65 && Math.abs(g-b)<65)
       : Math.min(r,g)<194 || (r>210 && g<180 && b<165)) marks[k]=1;
 }
 // Include the anti-aliased edges and the colour fringe from JPEG compression.
 const mask=new Uint8Array(n);
 for(let y=0;y<h;y++){
   for(let x=0,count=0;x<w+2;x++){
     if(x<w)count+=marks[y*w+x];
     if(x>=5)count-=marks[y*w+x-5];
     if(x>=2&&count)mask[y*w+x-2]=1;
   }
 }
 marks.fill(0);
 for(let x=0;x<w;x++){
   for(let y=0,count=0;y<h+2;y++){
     if(y<h)count+=mask[y*w+x];
     if(y>=5)count-=mask[(y-5)*w+x];
     if(y>=2&&count)marks[(y-2)*w+x]=1;
   }
 }
 // Interpolate only the selected pixels from nearby original colours.
 // Four integral channels allow even large headlines to use a local sample.
 const pitch=(w+1)*4,table=new Int32Array((h+1)*pitch);
 for(let y=0,k=0;y<h;y++){
   let r=0,g=0,b=0,t=0;
   for(let x=0,j=(y+1)*pitch+4;x<w;x++,j+=4,k++){
     if(!marks[k]){r+=rgba[k*4];g+=rgba[k*4+1];b+=rgba[k*4+2];t++}
     table[j]=r+table[j-pitch];table[j+1]=g+table[j+1-pitch];
     table[j+2]=b+table[j+2-pitch];table[j+3]=t+table[j+3-pitch];
   }
 }
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k++){
   if(!marks[k])continue;
   for(let radius=4;radius<=Math.max(64,w*2,h*2);radius*=2){
     const l=4*Math.max(0,x-radius),r=4*Math.min(w,x+radius+1);
     const t=pitch*Math.max(0,y-radius),b=pitch*Math.min(h,y+radius+1);
     const count=table[b+r+3]-table[b+l+3]-table[t+r+3]+table[t+l+3];
     if(count<12)continue;
     for(let c=0;c<3;c++)rgba[k*4+c]=(table[b+r+c]-table[b+l+c]-table[t+r+c]+table[t+l+c])/count;
     break;
   }
 }
}
function paintWords(board,lang){
 const layer=board.querySelector('.layers'),source=board.querySelector('img');
 if(layer.dataset.painted===lang)return;
 const id=+board.dataset.page,S=1920/820;
 const masks=[],words=[];
 function erase(x,y,w,h,mode='dark'){
   // The compressed backgrounds already include the same masks. Only
   // the untouched JPG fallback needs to do pixel work in the browser.
   if(source.hasAttribute('data-prepared')||mode==='none')return;
   const left=Math.max(0,Math.floor(x*S)),top=Math.floor(y*S);
   const width=Math.min(1920,Math.ceil((x+w)*S))-left,height=Math.ceil((y+h)*S)-top;
   const tile=document.createElement('canvas');
   tile.className='letter-mask';
   tile.width=width;tile.height=height;
   tile.style.cssText='top:'+top+'px;left:'+left+'px';
   const ctx=tile.getContext('2d',{willReadFrequently:true});
   ctx.drawImage(source,left,top,width,height,0,0,width,height);
   const data=ctx.getImageData(0,0,width,height);
   clearType(data.data,width,height,mode==='light');
   ctx.putImageData(data,0,0);
   masks.push(tile);
 }
 // For the blog cover use the same, unlettered photograph from the website.
 // Clip the overlay to the copy area. The original CTA and artwork stay visible.
 function feature(){
   const patch=document.createElement('span');
   patch.className='photo-copy';
   patch.style.cssText='left:160px;top:760px;width:1600px;height:630px;clip-path:inset(16% 55% 31% 3%);background:linear-gradient(90deg,rgb(0 0 0 / 50%),transparent 44%),url("images/view-feature.webp") center/cover no-repeat';
   masks.push(patch);
 }
 function text(x,y,w,h,label,size,s={}){
   erase(x,y,w,h,s.mode);
   if(!label)return;
   const node=document.createElement('span'),copy=document.createElement('span');
   node.className='ink';node.lang=lang==='es'?'es-MX':'zh-CN';
   node.style.cssText='left:'+x*S+'px;top:'+y*S+'px;width:'+w*S+'px;height:'+h*S+'px;color:'+(s.color||'#171b25')+';font-size:'+size*S+'px;font-weight:'+(s.weight||400)+';line-height:'+(s.lh||1.28)+';text-align:'+(s.align||'left')+';padding:0 '+(s.pad||0)*S+'px';
   if(s.background)node.style.backgroundColor=s.background;
   copy.innerHTML=escapeText(label).replace(/\*([^*]+)\*/g,'<em>$1</em>').replaceAll('|','<i>.</i>');
   node.append(copy);words.push(node);
 }
 if(lang!=='src')pageWords(id,lang,{text,erase,feature});
 layer.replaceChildren(...masks,...words);layer.dataset.painted=lang;
 let measure=words;
 for(let pass=0;pass<16&&measure.length;pass++){
   measure=measure.filter(box=>box.firstElementChild.scrollHeight>box.clientHeight+1||box.firstElementChild.scrollWidth>box.clientWidth+1);
   for(const box of measure)box.style.fontSize=parseFloat(box.style.fontSize)*.94+'px';
 }
}
