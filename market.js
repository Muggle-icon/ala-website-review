'use strict';
// Web previews use smaller, proportional copies. Annotations use full-resolution source coordinates.
function marketImage(p,preview=false){
  return 'images/view-'+p.id+(preview?'-sm':'')+'.webp'+(p.imageVersion?'?v='+p.imageVersion:'');
}
function cropInFlow(p,top,bottom,cover=false){
  const h=p.h;
  return '<span class="'+(cover?'fold':'sliver')+'" style="aspect-ratio:'+p.w+'/'+(bottom-top)+'"><img loading="lazy" decoding="async" alt="'+p.name+' '+p.topicName+(cover?'预览':'局部')+'" width="'+p.w+'" height="'+h+'" data-photo="'+marketImage(p,cover)+'" draggable="false" style="transform:translateY(-'+top/h*100+'%)">'+translationFrame(p.id,top*1200/p.w,bottom*1200/p.w)+'</span>';
}
const ordinal=n=>String(n+1).padStart(2,'0');
// A group is saved as one line per point. Earlier revision keys remain importable.
function pointRow(text){
  return '<li><span data-item>'+escapeText(text)+'</span><button type="button" data-remove aria-label="删除此条" title="删除此条">×</button></li>';
}
function pointList(key,label,points,legacy=[],addLabel='添加观点'){
  return '<div class="point-list" data-key="points-'+key+'" data-legacy="'+legacy.join(' ')+'" role="group" aria-label="'+escapeText(label)+'">'+
    '<ul>'+points.map(pointRow).join('')+'</ul><button type="button" data-add>＋ '+addLabel+'</button></div>';
}
function brandHeader(p){
  return '<div class="brand-head" id="brand-'+p.key+'">'+
    '<img class="brand-icon" src="'+(p.key==='tala'?'images/brand-tala.svg':'images/view-'+p.key+'.webp')+'" alt="">'+
    field(p.key+'-name',p.name,'h3')+field(p.key+'-region',brandNotes[p.key].tag,'small')+'</div>';
}
function brandColumn(p){
  const b=brandNotes[p.key];
  const links=topics.filter(t=>topicPage(t,p.key)).map(t=>
    '<button type="button" data-jump-topic="'+t.id+'" aria-controls="view-'+t.id+'" aria-label="'+p.name+' · '+t.name+'">'+t.name+'</button>'
  ).join('');
  return '<article class="brand-column" id="profile-'+p.key+'" aria-labelledby="brand-'+p.key+'">'+
    pointList(p.key+'-site',p.name+' 官网总结',b.points,[0,1,2].map(i=>p.key+'-point-'+i),'添加官网总结')+
    '<div class="brand-links" role="group" aria-label="'+p.name+' 的官网页面">'+links+'</div></article>';
}
function imageButton(id,label){
  const p=getPage(id);
  return '<button data-open-profile="'+p.key+'">'+(label||p.topicName)+'</button>';
}
function topicCell(t,b){
  const e=t.entries[b.key],p=topicPage(t,b.key),name=b.name+' · '+t.name;
  const old=t.id==='home'?b.key:b.key+'-'+t.id;
  const lines=pointList(b.key+'-'+t.id,name,e.points,e.points.map((_,i)=>old+(i?'-detail-'+i:'-claim')));
  const cover=p?'<div class="full-scroll"><button class="cover" data-open-profile="'+p.key+'" aria-label="'+b.name+' '+t.name+' · 查看长图与标注">'+
    '<img loading="lazy" decoding="async" alt="'+b.name+' '+p.topicName+'预览" width="'+p.w+'" height="'+p.h+'" data-photo="'+marketImage(p,true)+'">'+translationFrame(p.id)+
    '<span class="open-cue"><svg viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></span></button></div>':'';
  const empty=e.verified?'暂无对应截图':'无独立'+t.name+'页';
  return '<article class="topic-cell'+(p?' has-capture':'')+'" aria-label="'+name+'">'+lines+
    (cover||'<div class="no-page"><strong>'+empty+'</strong></div>')+'</article>';
}
function topicTab(t,i){
  const total=topicEntries(t).filter(e=>e.verified).length;
  return '<button role="tab" id="topic-'+t.id+'" aria-controls="view-'+t.id+'" aria-selected="'+(!i)+'" tabindex="'+(i?-1:0)+'" data-topic="'+t.id+'" aria-label="'+t.name+'，'+total+' 家">'+t.name+'<span>'+total+'</span></button>';
}
function topicView(t,i){
  return '<div class="topic-view" id="view-'+t.id+'" role="tabpanel" tabindex="0" aria-labelledby="topic-'+t.id+'"'+(i?' hidden':'')+'>'+marketProfiles.map(b=>topicCell(t,b)).join('')+'</div>';
}
function captureList(){
  const primary=topics.reduce((count,t)=>count+marketProfiles.filter(b=>topicPage(t,b.key)).length,0);
  const groups=marketProfiles.map(b=>{
    const pages=readerPages.filter(p=>p.brand===b.key);
    const links=pages.sort((p,q)=>Number(q.topic==='home')-Number(p.topic==='home')).map(p=>imageButton(p.id)).join('');
    return '<div class="capture-group"><h4>'+b.name+'<small>'+pages.length+' 张</small></h4><div>'+links+'</div></div>';
  }).join('');
  return '<dialog id="captures" aria-labelledby="capture-title"><div class="row capture-head"><h3 id="capture-title">截图与官网来源</h3><button data-close aria-label="关闭清单">×</button></div>'+
    '<p>五家品牌共 '+readerPages.length+' 张，含 '+primary+' 张栏目长图和 '+(readerPages.length-primary)+' 张补充材料。点击可查看长图和官网来源。</p>'+groups+
    '<details class="support-materials"><summary>官网链接与统计口径</summary>'+sourcesByBrand()+'<div class="bench-notes"><small>'+field('market-standfirst','对照以墨西哥官网与当地官方子站为主，Nu 的公司介绍取自集团西语官网。品牌地区沿用项目分组，星号不代表股权核验。原截图采于 12 月 28 日，12 月 29 日补录 7 页并补全 Credmex 博客。页面数据和活动仅反映各自截图。')+'</small>'+
    '<p>每家每类只计一个独立网页。「关于我们」包含 Nu 集团介绍和 Baubap 官方招聘站的公司介绍。Nu 的全球客户数不计作墨西哥客户数。安全类含防诈、应急及监管保护。公司动态须有新闻或媒体列表，催收须为专门网页或名录。单篇文章、问答、PDF、站内筛选和跳转至其他服务均不计。“无独立页”指本次未在公开入口及检索结果中找到对应独立页。</p><p>中文仅供评审，保留商标、专名、应用商店标识和部分插图内小字。Credmex 反诈和 Baubap 公司介绍使用提供的中文原图。其他页面可切回采集原图。</p></div></details></dialog>';
}
function renderBench(){
  return '<div id="paths"><div class="bench-lead"><b>官网总结</b><div class="matrix-hint bench-hint" hidden>左右滑动对比五家</div>'+
    '</div>'+
    '<div class="brand-dock"><div class="brand-heads">'+marketProfiles.map(brandHeader).join('')+'</div></div>'+
    '<div class="bench-rail compact-shots" role="region" aria-label="五家官网并排对照">'+
    '<div class="brand-strip">'+marketProfiles.map(brandColumn).join('')+'</div>'+
    '<div class="topic-tabs" role="tablist" aria-label="官网页面类型">'+topics.map(topicTab).join('')+'</div>'+
    '<div class="page-heading"><b>页面特色</b><button id="lengthView" aria-pressed="true">显示完整长图</button></div>'+
    topics.map(topicView).join('')+'</div></div>'+captureList();
}
// Hidden tabs and closed readers must never queue images on the network.
function showPhotos(parent){
  for(const img of parent.querySelectorAll('img[data-photo]')){
    img.src=img.dataset.photo;
    img.removeAttribute('data-photo');
  }
}
function scrollToTopics(){
  const offset=$('header').getBoundingClientRect().height+$('.brand-dock').getBoundingClientRect().height;
  window.scrollTo({top:window.scrollY+$('.topic-tabs').getBoundingClientRect().top-offset,behavior:'instant'});
}
function setupTopics(){
  const buttons=$$('.topic-tabs button'),rail=$('.bench-rail'),hint=$('.bench-hint');
  // The sticky row sits outside the horizontal scroller so it sticks to the
  // viewport. Both scrollers share the same five-column geometry.
  const dock=$('.brand-dock');
  function syncX(source,target){
    if(Math.abs(target.scrollLeft-source.scrollLeft)>.5)target.scrollLeft=source.scrollLeft;
  }
  rail.addEventListener('scroll',()=>syncX(rail,dock),{passive:true});
  dock.addEventListener('scroll',()=>syncX(dock,rail),{passive:true});
  const hintState=()=>{
    syncX(rail,dock);
    hint.hidden=rail.scrollWidth<=rail.clientWidth+1;
    rail.tabIndex=hint.hidden?-1:0;
  };
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(hintState).observe(rail);
  else window.addEventListener('resize',hintState);
  hintState();
  const lengthView=$('#lengthView');
  showPhotos(rail.querySelector('.topic-view:not([hidden])'));
  function setLength(flag){
    rail.classList.toggle('compact-shots',flag);
    lengthView.setAttribute('aria-pressed',String(flag));
    lengthView.textContent=flag?'显示完整长图':'分列滚动';
    $$('.full-scroll').forEach(el=>{el.scrollTop=0;showScroll(el)});
  }
  // Overlay a position indicator without taking any width from the image.
  function showScroll(el){
    const h=el.clientHeight,full=el.scrollHeight;
    if(!h||full<=h){el.style.removeProperty('--pos');el.style.removeProperty('--size');return}
    el.style.setProperty('--size',h*h/full+'px');
    el.style.setProperty('--pos',el.scrollTop*(1+h/full)+'px');
  }
  const resize=typeof ResizeObserver!=='undefined'?new ResizeObserver(rows=>{
    for(const row of rows)showScroll(row.target);
  }):null;
  for(const el of $$('.full-scroll')){
    el.addEventListener('scroll',()=>showScroll(el),{passive:true});
    el.querySelector('img').addEventListener('load',()=>showScroll(el));
    resize?.observe(el);
    el.addEventListener('keydown',e=>{
      if(el.scrollHeight<=el.clientHeight||e.altKey||e.ctrlKey||e.metaKey)return;
      const h=el.clientHeight,delta={ArrowDown:55,ArrowUp:-55,PageDown:h*.9,PageUp:-h*.9,Home:-el.scrollHeight,End:el.scrollHeight}[e.key];
      if(delta!==undefined){e.preventDefault();el.scrollTop+=delta}
    });

  }
  lengthView.onclick=()=>setLength(!rail.classList.contains('compact-shots'));
  lengthView.setAttribute('aria-controls','view-home');
  function select(i,preferredColumn){
    const panel=document.getElementById('view-'+topics[i].id);
    const columns=Array.from(panel.querySelectorAll('.has-capture'));
    lengthView.hidden=!columns.length;
    lengthView.setAttribute('aria-controls',panel.id);
    const left=rail.scrollLeft;
    buttons.forEach((b,j)=>{
      const on=i===j;
      b.tabIndex=on?0:-1;
      b.setAttribute('aria-selected',String(on));
      document.getElementById(b.getAttribute('aria-controls')).hidden=!on;
    });
    showPhotos(panel);
    rail.scrollLeft=left;
    // Keep the current columns unless they would show only missing pages.
    const frame=rail.getBoundingClientRect();
    const visible=column=>{
      const rect=column.getBoundingClientRect();
      return rect.left>=frame.left-1&&rect.right<=frame.right+1;
    };
    const target=preferredColumn||columns.find(visible)||columns[0];
    if(target&&!visible(target))rail.scrollLeft+=target.getBoundingClientRect().left-frame.left;
    syncX(rail,dock);
    if(location.hash.startsWith('#view-')&&location.hash!=='#'+panel.id)
      history.replaceState(history.state,'','#'+panel.id);
  }
  buttons.forEach((b,i)=>{
    b.onclick=()=>select(i);
    b.onkeydown=event=>{
      const n=buttons.length;
      const dest={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[event.key];
      if(dest!==undefined){
        event.preventDefault();
        select(dest);
        buttons[dest].focus({preventScroll:true});
      }
    };
  });
  for(const chip of $$('[data-jump-topic]')){
    chip.onclick=()=>{
      const i=buttons.findIndex(b=>b.dataset.topic===chip.dataset.jumpTopic);
      select(i,chip.closest('.brand-column'));
      buttons[i].focus({preventScroll:true});
      scrollToTopics();
    };
  }
}

function sourcesByBrand(){
  const proof={
    tala:[['借款条件',pictures['tala-loan'].url],['额度成长',pictures['tala-growth'].url],['推荐条件',pictures['tala-share'].url],['帮助中心',pictures['tala-help'].url]],
    nu:[['关于我们（集团官网）',pictures['nu-about'].url],['道德与合规',pictures['nu-ethics'].url],['用卡权益','https://nubank.com.mx/promociones/'],['催收名录',pictures['nu-collection'].url]],
    baubap:[['贷款说明',pictures['baubap-loan'].url],['返现条款','https://www.baubap.com/va-de-vuelta-terminos-y-condiciones'],['推荐条件',pictures['baubap-share'].url]],
    cred:[['借款与还款常见问题',pictures['cred-help'].url],['Credmex 首页',pictures['cred-home'].url]],
    duxi:[['关于我们',pictures['duxi-about'].url]]
  };
  return marketProfiles.map(b=>{
    const urls=new Map(proof[b.key].map(([label,href])=>[href,label]));
    for(const t of topics){
      const item=t.entries[b.key];
      if(!item.verified&&item.url)urls.set(item.url,item.label);
      if(item.aux)urls.set(...item.aux);
    }
    return '<div class="capture-group"><h4>'+b.name+'</h4><div>'+[...urls].map(([url,title])=>ext(url,title+' ↗')).join('')+'</div></div>';
  }).join('');
}
function sheet(p) {
  const peers=readerPages.filter(b=>b.topic===p.topic);
  const key=p.key, next=peers[peers.indexOf(p)+1];
  let menu='',blocks='',start=0;
  p.modules.forEach(([bottom,title,what,why],i)=>{
    const prefix=key+'-section-'+ordinal(i);
    menu+='<button class="jump" data-jump="'+i+'"><span>'+escapeText(title)+'</span></button>';
    blocks+='<div class="annotated" data-band="'+i+'">'+cropInFlow(p,start,bottom)+
      '<div class="note-block"><div class="label-line">'+field(prefix+'-title',title,'h4')+'</div>'+
      '<div class="explanation"><strong>页面</strong>'+field(prefix+'-what',what,'p')+'</div>'+
      '<div class="explanation reasoning"><strong>解读</strong>'+field(prefix+'-why',why,'p')+'</div></div></div>';
    start=bottom;
  });
  return '<div class="sheet" data-profile="'+key+'" style="--tone:'+p.color+'" hidden>'+
    '<aside class="chapter-jumps"><small>模块导航</small>'+menu+'<button class="jump conclude" data-jump="end"><span>↓</span><span>给 ALA 的建议</span></button></aside>'+
    '<div class="sheet-inner"><div class="sheet-heading">'+field(key+'-premise',p.premise,'h3')+ext(p.url,p.name+' '+p.topicName+' ↗')+'</div>'+
    (p.note?'<div class="partial-warning">'+escapeText(p.note)+'</div>':'')+'<div class="continuous">'+blocks+'</div><div class="original" hidden><img loading="lazy" alt="'+p.name+' '+p.topicName+'整页截图'+'" width="'+p.w+'" height="'+(p.h||2048)+'" data-photo="'+marketImage(p)+'">'+translationFrame(p.id)+'</div>'+
    '<div class="insight-end" data-band="end"><div class="brand-lesson">'+field(key+'-takeaway-title','给 ALA 的建议','b')+field(key+'-choice',p.choice,'p')+'</div></div>'+
    '<div class="reader-end">'+(next?'<button data-overview>查看 ALA 改版 ↓</button><button class="primary" data-switch="'+next.key+'">下一家　'+next.name+' →</button>':'<button class="primary" data-overview>查看 ALA 改版 →</button>')+
    '</div></div></div>';
}
function renderMarket(){
  return '<section id="market">'+chapter('01','竞品官网分析','墨西哥　 /　 2026.12.29')+
    field('headline','五家金融官网如何回答借款人的顾虑','h1')+
    field('bench-lede','五家官网都在谈信任，给出的依据各不相同。Tala 让人看到下次提额的条件，Baubap 解释如何举报不当催收，Credmex 给出可复算的账例，Duxi 把放款方写清楚。Nu 的产品更广，值得对照的是它如何让客户核实催收来电。','p')+
    renderBench()+
    '<dialog id="reader" aria-label="竞品页面逐段解读"><div class="reader-bar"><div class="reader-brands" role="group" aria-label="切换竞品">'+readerPages.map(p=>'<button data-switch="'+p.key+'" style="--tone:'+p.color+'">'+p.name+'</button>').join('')+
    '</div><div class="reader-options"><select id="readerSection" aria-label="跳到当前品牌的指定模块"></select><button id="readerLang" aria-pressed="false">看原图</button><button id="rawMode" aria-pressed="true">看标注</button><button id="readZoom" aria-pressed="false">放大</button><button data-close aria-label="关闭长图">×</button></div></div>'+
    '<div class="reader-line" aria-hidden="true"><i></i></div><div id="readerViewport" tabindex="0" aria-label="上下滚动查看长图与模块标注">'+readerPages.map(sheet).join('')+'</div></dialog></section>';
}
function setupMarket(){
  setupTopics();
  const dlg=$('#reader'),viewport=$('#readerViewport'),raw=$('#rawMode');
  const rail=$('.reader-line i'),picker=$('#readerSection'),positions=new Map();
  const langButton=$('#readerLang'),magnify=$('#readZoom');
  const refresh=localizeScreens();
  function translate(on){
    dlg.classList.toggle('show-source',!on);
    langButton.textContent=on?'看原图':'看中文';
    langButton.setAttribute('aria-pressed',String(!on));
    // Pretranslated images use the same language switch in both reader modes.
    if(profile.sourceFile){
      const src=on?marketImage(profile):'images/'+profile.sourceFile;
      for(const img of current.querySelectorAll('.original img,.sliver img')){
        if(img.hasAttribute('data-photo'))img.dataset.photo=src;
        else if(img.getAttribute('src')!==src)img.src=src;
      }
    }
    if(on)refresh();
  }
  langButton.onclick=()=>translate(dlg.classList.contains('show-source'));
  magnify.onclick=()=>{
    remember();const pos=positions.get(profile.key);
    const enlarged=dlg.classList.toggle('large-cn');
    magnify.setAttribute('aria-pressed',String(enlarged));magnify.textContent=enlarged?'适宽':'放大';
    if(pos)pos.width=-1;
    refresh();restore();if(!enlarged)viewport.scrollLeft=0;
  };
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
      options.push(new Option(title,link.dataset.jump));
    });
    picker.replaceChildren(...options);
    if(active>=0)picker.selectedIndex=active;
  }
  function mode(flag){
    original=flag;
    active=-1;
    raw.textContent=flag?'看标注':'整页看';magnify.hidden=!flag;
    raw.setAttribute('aria-pressed',String(flag));
    dlg.classList.toggle('raw-mode',flag);
    current.classList.toggle('raw',flag);
    current.querySelector('.continuous').hidden=flag;
    current.querySelector('.original').hidden=!flag;
    showPhotos(current.querySelector(flag?'.original':'.continuous'));
    current.querySelector('.chapter-jumps').hidden=flag;
    current.querySelector('.insight-end').hidden=flag;
    updateMenu();
  }
  function show(key){
    const page=readerPages.find(b=>b.key===key);
    if(!page||dlg.open&&profile===page)return;
    if(dlg.open)remember();
    else positions.clear();
    if(current){current.hidden=true;current.querySelector('[aria-current]')?.removeAttribute('aria-current')}
    profile=page;
    current=dlg.querySelector('[data-profile="'+key+'"]');
    current.hidden=false;
    dlg.style.setProperty('--tone',page.color);
    sections=Array.from(current.querySelectorAll('[data-band]'));
    jumps=Array.from(current.querySelectorAll('[data-jump]'));
    slices=Array.from(current.querySelectorAll('.sliver'));
    photo=current.querySelector('.original img');
    for(const b of document.querySelectorAll('.reader-brands button')){
      b.hidden=readerPages.find(it=>it.key===b.dataset.switch).topic!==page.topic;
      b.setAttribute('aria-pressed',String(b.dataset.switch===key));
    }
    dlg.setAttribute('aria-label',page.name+' '+page.topicName+'逐段解读');
    const opening=!dlg.open;
    if(opening){dlg.classList.remove('large-cn');magnify.textContent='放大';magnify.setAttribute('aria-pressed','false')}
    mode(opening||original);
    if(opening)openLayer(dlg);
    langButton.hidden=!page.sourceFile&&!translations[page.id]?.length;
    translate(opening||langButton.hidden||!dlg.classList.contains('show-source'));
    current.querySelector('aside').scrollTop=0;
    restore();
    viewport.focus({preventScroll:true});
  }
  $('#report').addEventListener('click',e=>{
    if(e.target.closest('[contenteditable]'))return;
    const cmd=e.target.closest('button');if(!cmd)return;
    if(cmd.dataset.openProfile)show(cmd.dataset.openProfile);
    else if(cmd.dataset.switch)show(cmd.dataset.switch);
    else if(cmd.dataset.jump)gotoBand(cmd.dataset.jump);
    else if(cmd===raw){
      remember();mode(!original);refresh();restore();
      viewport.focus({preventScroll:true});
    }else if(cmd.hasAttribute('data-overview'))leaveFor('ala');
  });
  picker.addEventListener('change',()=>gotoBand(picker.value));
  dlg.addEventListener('focusout',e=>{
    if(e.target.closest('.label-line h4,.brand-lesson b')&&dlg.open)updateMenu();
  });
  viewport.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  dlg.addEventListener('keydown',event=>{
    if(event.target.closest('[contenteditable],select,input,textarea')||event.altKey||event.metaKey||event.ctrlKey)return;
    const peers=readerPages.filter(p=>p.topic===profile.topic),i=peers.indexOf(profile);
    if(event.key==='ArrowLeft'&&i>0){event.preventDefault();show(peers[i-1].key)}
    if(event.key==='ArrowRight'&&i<peers.length-1){event.preventDefault();show(peers[i+1].key)}
  });
}
