'use strict';
// Original images are kept intact. Each crop uses the same coordinate system as the original.
function cropInFlow(profile, top, bottom, cover = false) {
  const height=bottom-top;
  const style='style="aspect-ratio:'+profile.w+'/'+height+'"';
  return '<span class="'+(cover?'fold':'sliver')+'" '+style+'><img alt="'+profile.name+(cover?' 首页首屏':' 首页局部')+'" width="'+profile.w+'" height="2048" src="images/'+profile.key+'-long.webp" draggable="false" style="transform:translateY(-'+top/2048*100+'%)"></span>';
}
const ordinal=n=>String(n+1).padStart(2,'0');
function marketCover(p){
  const key=p.key;
  return '<article class="profile" id="profile-'+key+'" style="--tone:'+p.color+'">'+
    '<div class="row">'+field(key+'-name',p.name,'h4')+ext(p.url,globe+(key==='didi'?'借款产品页':'官网'))+'</div>'+
    '<button class="cover" data-open-profile="'+key+'" aria-label="查看 '+p.name+' 首页长图与分模块解读">'+cropInFlow(p,0,p.hero,true)+
    '<span class="open-cue"><svg viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></span></button>'+
    field(key+'-claim',p.hook,'h5')+'<div class="cover-action">'+pointer+field(key+'-act',p.action)+'</div>'+
    '<button class="open-text" data-open-profile="'+key+'">查看长图与标注 <span>'+p.modules.length+' 段</span></button></article>';
}
function fieldMatrix(){
  const rows=[['首屏摘录','quote'],['首屏操作','action'],['页面顺序','order'],['信任信息','trust'],['后续服务','service'],['侧重判断','priority'],['ALA 可借鉴','lesson']];
  return '<div class="matrix-hint" hidden>左右滑动表格，查看全部五家 <span aria-hidden="true">↔</span></div><div class="scroll" role="region" tabindex="0" aria-label="五家官网横向对照"><table class="five-matrix"><thead><tr><th scope="col">'+field('mx-0-0','对比维度')+'</th>'+
  marketProfiles.map((p,i)=>'<th scope="col"><button data-open-profile="'+p.key+'" aria-label="打开 '+p.name+' 逐段解读"><i style="background:'+p.color+'"></i>'+field('mx-0-'+(i+1),p.name)+'<span aria-hidden="true">↗</span></button></th>').join('')+'</tr></thead><tbody>'+
  rows.map(([name,prop],i)=>'<tr><th scope="row">'+field('mx-'+(i+1)+'-0',name)+'</th>'+
    marketProfiles.map((p,j)=>'<td>'+(prop==='quote'?field(p.key+'-quote',p.quote,'small')+field('mx-1-'+(j+1),p.translation):field('mx-'+(i+1)+'-'+(j+1),p[prop]))+'</td>').join('')+'</tr>').join('')+
  '</tbody></table></div>';
}
function deepProof(p){
  if(!p.proof)return '';
  const [photo,title,body,url,name]=p.proof;
  return '<div class="deeper">'+shot(photo,p.name+' · '+name)+'<div><small>延伸案例　/　官网其他页面</small>'+field(p.key+'-head',title,'h4')+field(p.key+'-fact',body,'p')+ext(url,name+' ↗')+'</div></div>';
}
function sheet(p,index) {
  const key=p.key, next=marketProfiles[index+1];
  let menu='',blocks='',start=0;
  p.modules.forEach(([bottom,title,what,why],i)=>{
    const prefix=key+'-section-'+ordinal(i);
    menu+='<button class="jump" data-jump="'+i+'"><span>'+ordinal(i)+'</span><span>'+escapeText(title)+'</span></button>';
    blocks+='<div class="annotated" data-band="'+i+'">'+cropInFlow(p,start,bottom)+
      '<div class="note-block"><div class="label-line"><b>'+ordinal(i)+'</b>'+field(prefix+'-title',title,'h4')+'</div>'+
      '<div class="explanation"><strong>页面</strong>'+field(prefix+'-what',what,'p')+'</div>'+
      '<div class="explanation reasoning"><strong>解读</strong>'+field(prefix+'-why',why,'p')+'</div></div></div>';
    start=bottom;
  });
  return '<div class="sheet" data-profile="'+key+'" style="--tone:'+p.color+'" hidden>'+
    '<aside class="chapter-jumps"><small>模块导航</small>'+menu+'<button class="jump conclude" data-jump="end"><span>↓</span><span>给 ALA 的建议</span></button></aside>'+
    '<div class="sheet-inner"><div class="sheet-heading">'+field(key+'-premise',p.premise,'h3')+ext(p.url,p.name+' '+(key==='didi'?'借款产品页':'官网')+' ↗')+'</div>'+
    '<div class="continuous">'+blocks+'</div><div class="original" hidden><img alt="'+p.name+' 未分段的完整首页" width="'+p.w+'" height="2048" src="images/'+key+'-long.webp"></div>'+
    '<div class="insight-end" data-band="end">'+deepProof(p)+'<div class="brand-lesson">'+field(key+'-takeaway-title','给 ALA 的建议','b')+field(key+'-choice',p.choice,'p')+'</div></div>'+
    '<div class="reader-end">'+(next?'<button data-overview>查看五家横向总结 ↓</button><button class="primary" data-switch="'+next.key+'">下一家　'+next.name+' →</button>':'<button class="primary" data-overview>查看五家横向总结 →</button>')+
    '</div></div></div>';
}
function renderMarket(){
  return '<section id="market">'+chapter('01','竞品官网分析','墨西哥市场　 |　 2026.12.28')+
    field('headline','两家首屏可开始注册，三家引导下载','h1')+
    field('market-standfirst','Nu 请用户填邮箱，DiDi 请用户填手机号。同样是引导下载，Tala 用家庭场景，Duxi 强调安全，Credmex 突出圣诞活动。','p')+
    '<div id="paths" class="five-covers">'+marketProfiles.map(marketCover).join('')+'</div>'+
    '<div id="matrix">'+label('table-title','五家官网各自强调什么，ALA 可以怎么做','点击品牌名可回看原图和标注')+fieldMatrix()+
    field('note','对比依据为四家墨西哥站首页和 DiDi 借款产品页截图。Tala 首屏存在不同版本，Credmex 为圣诞版。延伸案例另附原文。仅凭页面顺序无法判断哪种做法转化率更高。','small')+'</div>'+
    '<div class="decision"><b>'+field('market-verdict','ALA 的选择')+'</b><div>'+field('summary','ALA 保留额度和下载入口，让用户借款前能看懂条件、核实公司，遇到还款问题时能找到求助入口。','p')+
    field('market-decision','建议先补两处。用一笔完整账单说明每期还多少、哪天还。再把现有还款答疑接到“我已还款，余额为什么没变”这个新入口。','p')+'</div></div>'+
    '<div class="market-next"><a class="primary" href="#ala">对照 ALA 现网与新版 →</a></div>'+
    '<dialog id="reader" aria-label="竞品首页逐段解读"><div class="reader-bar"><div class="reader-brands" role="group" aria-label="切换竞品">'+marketProfiles.map(p=>'<button data-switch="'+p.key+'" style="--tone:'+p.color+'">'+p.name+'</button>').join('')+
    '</div><div class="reader-options"><select id="readerSection" aria-label="跳到当前品牌的指定模块"></select><button id="rawMode" aria-pressed="false">只看原图</button><button class="quick-matrix" data-overview>横向总结</button><button data-close aria-label="关闭长图">×</button></div></div>'+
    '<div class="reader-line" aria-hidden="true"><i></i></div><div id="readerViewport" tabindex="0" aria-label="上下滚动查看长图与模块标注">'+marketProfiles.map(sheet).join('')+'</div></dialog></section>';
}
function setupMarket(){
  const dlg=$('#reader'),viewport=$('#readerViewport'),raw=$('#rawMode');
  const rail=$('.reader-line i'),picker=$('#readerSection'),positions=new Map();
  const table=$('#matrix .scroll'),hint=$('#matrix .matrix-hint');
  const showHint=()=>{hint.hidden=table.scrollWidth<=table.clientWidth+1};
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(showHint).observe(table);
  else window.addEventListener('resize',showHint);
  showHint();

  let current=null,profile=null,original=false,sections=[],jumps=[],slices=[],photo;
  let active=-1,pending=0,landing=null;
  const rect=el=>el.getBoundingClientRect();
  const mark=()=>rect(viewport).top+12;
  const clamp=t=>Math.min(1,Math.max(0,t));
  const startY=i=>i?profile.modules[i-1][0]:0;
  const sourceHeight=()=>profile.modules.at(-1)[0];
  function rawTop(i){
    const image=rect(photo);
    return image.top+startY(i)*image.height/sourceHeight();
  }
  function activeIndex(){
    if(landing&&Math.abs(viewport.scrollTop-landing.top)<1)return landing.index;
    landing=null;
    if(viewport.scrollTop+viewport.clientHeight>=viewport.scrollHeight-1)
      return original?slices.length-1:sections.length-1;
    const line=mark(),count=original?slices.length:sections.length;
    let i=0;
    while(i+1<count&&(original?rawTop(i+1):rect(sections[i+1]).top)<=line)i++;
    return i;
  }
  // Use source-image coordinates. On phones the note below an image has
  // no equivalent pixels, so remember both the row offset and the image.
  function remember(){
    if(!current||!dlg.open)return;
    const prev=positions.get(profile.key);
    if(prev&&prev.raw===original&&Math.abs(prev.top-viewport.scrollTop)<1
      &&prev.width===viewport.clientWidth&&prev.height===viewport.clientHeight)return;
    const index=activeIndex(),line=mark(),end=index===slices.length;
    const frame=rect(original?photo:end?sections[index]:slices[index]);
    const proportion=clamp((line-frame.top)/Math.max(1,frame.height));
    const item={index,top:viewport.scrollTop,raw:original,width:viewport.clientWidth,height:viewport.clientHeight};
    if(!original){
      const band=rect(sections[index]);
      item.row=clamp((line-band.top)/Math.max(1,band.height));
    }
    const from=startY(index);
    item.y=original?proportion*sourceHeight():end?sourceHeight():
      from+(profile.modules[index][0]-from)*(line>frame.bottom ? .5 : proportion);
    positions.set(profile.key,item);
  }
  function setTop(target,index){
    viewport.scrollTop=target;
    // If the last section cannot reach the top, keep the selected link
    // highlighted until the reader actually scrolls.
    landing={top:viewport.scrollTop,index};
    sync();
  }
  function restore(){
    const pos=positions.get(profile.key);
    if(!pos||pos.top<1){setTop(0,0);return}
    const i=original?Math.min(pos.index,slices.length-1):pos.index;
    let dest;
    if(original){
      const image=rect(photo);
      dest=image.top+image.height*pos.y/sourceHeight();
    }else if(pos.row!==undefined){
      const band=rect(sections[i]);
      dest=band.top+band.height*pos.row;
    }else{
      const slice=rect(slices[i]),start=startY(i);
      dest=slice.top+slice.height*clamp((pos.y-start)/(profile.modules[i][0]-start));
    }
    setTop(viewport.scrollTop+dest-mark(),original?Math.min(i,slices.length-1):i);
    pos.top=viewport.scrollTop;
    pos.raw=original;
    pos.width=viewport.clientWidth;
    pos.height=viewport.clientHeight;
  }
  function sync(){
    if(!current||!dlg.open)return;
    const limit=viewport.scrollHeight-viewport.clientHeight;
    rail.style.width=(limit>0?100*clamp(viewport.scrollTop/limit):100)+'%';
    const n=activeIndex();
    if(active===n)return;
    active=n;
    picker.selectedIndex=n;
    jumps.forEach((btn,i)=>{if(i===n)btn.setAttribute('aria-current','step');else btn.removeAttribute('aria-current')});
    const link=jumps[n],menu=link.parentElement;
    if(menu.clientHeight&&(link.offsetTop<menu.scrollTop||link.offsetTop+link.offsetHeight>menu.scrollTop+menu.clientHeight))
      menu.scrollTop=link.offsetTop-menu.clientHeight/2;
  }
  function schedule(){if(!pending)pending=requestAnimationFrame(()=>{pending=0;sync()})}
  function gotoBand(band){
    const i=sections.findIndex(e=>e.dataset.band===band);
    if(i<0||(original&&i>=slices.length))return;
    const top=original?rawTop(i):rect(sections[i]).top;
    positions.delete(profile.key);
    setTop(i===0?0:viewport.scrollTop+top-mark(),i);
    viewport.focus({preventScroll:true});
  }
  function updateMenu(){
    const options=[];
    jumps.forEach((link,i)=>{
      const end=i===slices.length;
      if(end&&original)return;
      const title=sections[i].querySelector(end?'.brand-lesson b':'h4').textContent;
      link.lastChild.textContent=title;
      options.push(new Option((end?'':ordinal(i)+' ')+title,link.dataset.jump));
    });
    picker.replaceChildren(...options);
    if(active>=0)picker.selectedIndex=active;
  }
  function mode(flag){
    original=flag;
    active=-1;
    raw.textContent=flag?'看标注':'只看原图';
    raw.setAttribute('aria-pressed',String(flag));
    dlg.classList.toggle('raw-mode',flag);
    current.classList.toggle('raw',flag);
    current.querySelector('.continuous').hidden=flag;
    current.querySelector('.original').hidden=!flag;
    current.querySelector('.chapter-jumps').hidden=flag;
    current.querySelector('.insight-end').hidden=flag;
    updateMenu();
  }
  function show(key){
    const page=marketProfiles.find(b=>b.key===key);
    if(!page||dlg.open&&profile===page)return;
    if(dlg.open)remember();
    else positions.clear();
    if(current)current.hidden=true;
    profile=page;
    current=dlg.querySelector('[data-profile="'+key+'"]');
    current.hidden=false;
    dlg.style.setProperty('--tone',page.color);
    sections=Array.from(current.querySelectorAll('[data-band]'));
    jumps=Array.from(current.querySelectorAll('[data-jump]'));
    slices=Array.from(current.querySelectorAll('.sliver'));
    photo=current.querySelector('.original img');
    for(const b of $$('.reader-brands button'))b.setAttribute('aria-pressed',String(b.dataset.switch===key));
    mode(false);
    if(!dlg.open)openLayer(dlg);
    current.querySelector('aside').scrollTop=0;
    restore();
    viewport.focus({preventScroll:true});
  }
  $('#market').addEventListener('click',e=>{
    if(e.target.closest('[contenteditable]'))return;
    const cmd=e.target.closest('button');if(!cmd)return;
    if(cmd.dataset.openProfile)show(cmd.dataset.openProfile);
    else if(cmd.dataset.switch)show(cmd.dataset.switch);
    else if(cmd.dataset.jump)gotoBand(cmd.dataset.jump);
    else if(cmd===raw){
      remember();mode(!original);restore();
      viewport.focus({preventScroll:true});
    }else if(cmd.hasAttribute('data-overview'))leaveFor('matrix');
  });
  picker.addEventListener('change',()=>gotoBand(picker.value));
  dlg.addEventListener('focusout',e=>{
    if(e.target.closest('.label-line h4,.brand-lesson b')&&dlg.open)updateMenu();
  });
  viewport.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  dlg.addEventListener('keydown',event=>{
    if(event.target.closest('[contenteditable],select,input,textarea')||event.altKey||event.metaKey||event.ctrlKey)return;
    const i=marketProfiles.indexOf(profile);
    if(event.key==='ArrowLeft'&&i>0){event.preventDefault();show(marketProfiles[i-1].key)}
    if(event.key==='ArrowRight'&&i<marketProfiles.length-1){event.preventDefault();show(marketProfiles[i+1].key)}
  });
}
