'use strict';
// Original images are kept intact. Each crop uses the same coordinate system as the original.
function cropInFlow(profile, top, bottom, cover = false) {
  const height=bottom-top;
  const style=cover?'':'style="aspect-ratio:'+profile.w+'/'+height+'"';
  return '<span class="'+(cover?'fold':'sliver')+'" '+style+'><img alt="'+profile.name+(cover?' 首页首屏':' 首页局部')+'" width="'+profile.w+'" height="2048" src="images/'+profile.key+'-long.webp" draggable="false" style="transform:translateY(-'+top/2048*100+'%)"></span>';
}
const ordinal=n=>String(n+1).padStart(2,'0');
function marketCover(p){
  const key=p.key;
  return '<article class="profile" id="profile-'+key+'" style="--tone:'+p.color+'">'+
    '<div class="row">'+field(key+'-name',p.name,'h4')+ext(p.url,globe+(key==='didi'?'产品说明':'官网'))+'</div>'+
    '<button class="cover" data-open-profile="'+key+'" aria-label="查看 '+p.name+' 首页长图与分模块解读">'+cropInFlow(p,0,p.hero,true)+
    '<span class="open-cue"><svg viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></span></button>'+
    field(key+'-claim',p.hook,'h5')+'<div class="cover-action">'+pointer+field(key+'-act',p.action)+'</div>'+
    '<button class="open-text" data-open-profile="'+key+'">查看长图与标注 <span>'+p.modules.length+' 段</span></button></article>';
}
function fieldMatrix(){
  const rows=[['首屏表达','quote'],['第一步','action'],['内容顺序','order'],['信任依据','trust'],['后续服务','service'],['核心侧重','priority'],['ALA 可借鉴','lesson']];
  return '<div class="scroll" role="region" tabindex="0" aria-label="五家官网横向对照"><table class="five-matrix"><thead><tr><th scope="col">'+field('mx-0-0','对比维度')+'</th>'+
  marketProfiles.map((p,i)=>'<th scope="col"><button data-open-profile="'+p.key+'" aria-label="打开 '+p.name+' 逐段解读"><i style="background:'+p.color+'"></i>'+field('mx-0-'+(i+1),p.name)+'<span aria-hidden="true">↗</span></button></th>').join('')+'</tr></thead><tbody>'+
  rows.map(([name,prop],i)=>'<tr><th scope="row">'+field('mx-'+(i+1)+'-0',name)+'</th>'+
    marketProfiles.map((p,j)=>'<td>'+(prop==='quote'?field(p.key+'-quote',p.quote,'small')+field('mx-1-'+(j+1),p.translation):field('mx-'+(i+1)+'-'+(j+1),p[prop]))+'</td>').join('')+'</tr>').join('')+
  '</tbody></table></div>';
}
function deepProof(p){
  if(!p.proof)return '';
  const [photo,title,body,url,name]=p.proof;
  return '<div class="deeper">'+shot(photo,p.name+' · '+name)+'<div><small>延伸案例　/　站内页面</small>'+field(p.key+'-head',title,'h4')+field(p.key+'-fact',body,'p')+ext(url,name+' ↗')+'</div></div>';
}
function sheet(p,index) {
  const key=p.key, next=marketProfiles[index+1];
  let menu='',blocks='',start=0;
  p.modules.forEach(([bottom,title,what,why],i)=>{
    const prefix=key+'-section-'+ordinal(i);
    menu+='<button class="jump" data-jump="'+i+'"><span>'+ordinal(i)+'</span><span>'+escapeText(title)+'</span></button>';
    blocks+='<div class="annotated" data-band="'+i+'">'+cropInFlow(p,start,bottom)+
      '<div class="note-block"><div class="label-line"><b>'+ordinal(i)+'</b>'+field(prefix+'-title',title,'h4')+'</div>'+
      '<div class="explanation"><strong>内容</strong>'+field(prefix+'-what',what,'p')+'</div>'+
      '<div class="explanation reasoning"><strong>意图</strong>'+field(prefix+'-why',why,'p')+'</div></div></div>';
    start=bottom;
  });
  return '<div class="sheet" data-profile="'+key+'" style="--tone:'+p.color+'" hidden>'+
    '<aside class="chapter-jumps"><small>模块导航</small>'+menu+'<button class="jump conclude" data-jump="end"><span>↓</span><span>ALA 的取舍</span></button></aside>'+
    '<div class="sheet-inner"><div class="sheet-heading">'+field(key+'-premise',p.premise,'h3')+ext(p.url,p.name+' '+(key==='didi'?'产品说明':'官网')+' ↗')+'</div>'+
    '<div class="continuous">'+blocks+'</div><div class="original" hidden><img alt="'+p.name+' 未分段的完整首页" width="'+p.w+'" height="2048" src="images/'+key+'-long.webp"></div>'+
    '<div class="insight-end" data-band="end">'+deepProof(p)+'<div class="brand-lesson">'+field(key+'-takeaway-title','ALA 的取舍','b')+field(key+'-choice',p.choice,'p')+'</div>'+
    '<div class="reader-end"><button data-overview>查看五家横向总结 ↓</button>'+(next?'<button class="primary" data-switch="'+next.key+'">下一家　'+next.name+' →</button>':'<button class="primary" data-go-ala>继续看 ALA 改版 →</button>')+
    '</div></div></div></div>';
}
function renderMarket(){
  return '<section id="market">'+chapter('01','竞品官网分析','墨西哥市场　 |　 2026.12.28')+
    field('headline','五家官网，两种首屏入口','h1')+
    field('market-standfirst','Nu 和 DiDi 先让用户填写邮箱或手机号。Tala、Duxi 和 Credmex 先引导下载，再到应用里申请。','p')+
    '<div id="paths" class="five-covers">'+marketProfiles.map(marketCover).join('')+'</div>'+
    '<div id="matrix">'+label('table-title','五家各有侧重，ALA 可以借鉴什么','点击品牌名可回看原图和标注')+fieldMatrix()+
    field('note','首屏与内容顺序按本次提供的墨西哥站截图归纳，后续服务结合站内页面。排布原因是设计分析，实际效果需用数据验证。','small')+'</div>'+
    '<div class="decision"><b>'+field('market-verdict','ALA 的选择')+'</b><div>'+field('summary','ALA 保留额度和下载入口，让用户借款前能看懂条件、核实公司，遇到还款问题时能找到求助入口。','p')+
    field('market-decision','申请在 App 内完成，首页可以把位置留给还款示例和主体查询。对已借款的用户，优先给出入账异常的处理办法。','p')+'</div></div>'+
    '<dialog id="reader" aria-label="竞品首页逐段解读"><div class="reader-bar"><div class="reader-brands" role="group" aria-label="切换竞品">'+marketProfiles.map(p=>'<button data-switch="'+p.key+'" style="--tone:'+p.color+'">'+p.name+'</button>').join('')+
    '</div><div class="reader-options"><button id="rawMode" aria-pressed="false">只看原图</button><button data-close aria-label="关闭长图">×</button></div></div>'+
    '<div class="reader-line" aria-hidden="true"><i></i></div><div id="readerViewport" tabindex="0" aria-label="上下滚动查看长图与模块标注">'+marketProfiles.map(sheet).join('')+'</div></dialog></section>';
}
function setupMarket(){
  const dlg=$('#reader'), viewport=$('#readerViewport'), raw=$('#rawMode');
  let current=null,original=false,sections=[],jumps=[],pending=0,active=-1;
  const rail=$('.reader-line i');
  function sync(){
    pending=0;
    const limit=viewport.scrollHeight-viewport.clientHeight;
    rail.style.width=(limit>0?100*viewport.scrollTop/limit:100)+'%';
    if(original||!current||!dlg.open)return;
    const mark=viewport.getBoundingClientRect().top+Math.min(185,viewport.clientHeight*.32);
    let n=0;
    for(let i=1;i<sections.length;i++){if(sections[i].getBoundingClientRect().top<=mark)n=i;else break}
    if(viewport.scrollTop>0&&viewport.scrollTop>=limit-2)n=sections.length-1;
    if(active===n)return;
    active=n;
    jumps.forEach((btn,i)=>{if(i===n)btn.setAttribute('aria-current','step');else btn.removeAttribute('aria-current')});
    const link=jumps[n],menu=link.parentElement;
    if(link.offsetTop<menu.scrollTop||link.offsetTop+link.offsetHeight>menu.scrollTop+menu.clientHeight)menu.scrollTop=link.offsetTop-menu.clientHeight/2;
  }
  function schedule(){if(!pending)pending=requestAnimationFrame(sync)}
  function gotoBand(band){
    const target=sections.find(e=>e.dataset.band===band);
    if(!target)return;
    viewport.scrollTop=band==='0'?0:viewport.scrollTop+target.getBoundingClientRect().top-viewport.getBoundingClientRect().top-8;
    schedule();
  }
  function mode(flag){
    original=flag;
    raw.textContent=flag?'看标注':'只看原图';
    raw.setAttribute('aria-pressed',String(flag));
    current.classList.toggle('raw',flag);
    current.querySelector('.continuous').hidden=flag;
    current.querySelector('.original').hidden=!flag;
    current.querySelector('.chapter-jumps').hidden=flag;
    current.querySelector('.insight-end').hidden=flag;
  }
  function show(key){
    const page=marketProfiles.find(b=>b.key===key);if(!page)return;
    if(current)current.hidden=true;
    current=dlg.querySelector('[data-profile="'+key+'"]');current.hidden=false;
    dlg.style.setProperty('--tone',page.color);
    sections=Array.from(current.querySelectorAll('[data-band]'));
    jumps=Array.from(current.querySelectorAll('[data-jump]'));
    jumps.forEach((link,i)=>{if(i<sections.length-1)link.lastChild.textContent=sections[i].querySelector('h4').textContent});
    for(const b of $$('.reader-brands button'))b.setAttribute('aria-pressed',String(b.dataset.switch===key));
    active=-1;mode(false);
    if(!dlg.open)dlg.showModal();
    viewport.scrollTop=0;current.querySelector('aside').scrollTop=0;
    viewport.focus({preventScroll:true});sync();
  }
  $('#market').addEventListener('click',e=>{
    if(e.target.closest('[contenteditable]'))return;
    const cmd=e.target.closest('button');if(!cmd)return;
    if(cmd.dataset.openProfile)show(cmd.dataset.openProfile);
    else if(cmd.dataset.switch)show(cmd.dataset.switch);
    else if(cmd.dataset.jump)gotoBand(cmd.dataset.jump);
    else if(cmd===raw){
      const percent=viewport.scrollTop/Math.max(1,viewport.scrollHeight-viewport.clientHeight);
      mode(!original);viewport.scrollTop=(viewport.scrollHeight-viewport.clientHeight)*percent;
      viewport.focus({preventScroll:true});schedule();
    }else if(cmd.hasAttribute('data-overview')||cmd.hasAttribute('data-go-ala')){
      dlg.close();$(cmd.hasAttribute('data-overview')?'#matrix':'#ala').scrollIntoView();
    }
  });
  viewport.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);
  dlg.addEventListener('keydown',event=>{
    if(event.target.closest('[contenteditable]')||event.altKey||event.metaKey||event.ctrlKey)return;
    const i=marketProfiles.findIndex(b=>b.key===current.dataset.profile);
    if(event.key==='ArrowLeft'&&i>0){event.preventDefault();show(marketProfiles[i-1].key)}
    if(event.key==='ArrowRight'&&i<marketProfiles.length-1){event.preventDefault();show(marketProfiles[i+1].key)}
  });
}
