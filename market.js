'use strict';
// Web previews use smaller, proportional copies. Annotations use full-resolution source coordinates.
function cropInFlow(p,top,bottom,cover=false){
  const h=p.h;
  return '<span class="'+(cover?'fold':'sliver')+'" style="aspect-ratio:'+p.w+'/'+(bottom-top)+'"><img loading="lazy" decoding="async" alt="'+p.name+' '+p.topicName+(cover?'预览':'局部')+'" width="'+p.w+'" height="'+h+'" src="images/'+(cover?p.preview:p.file)+'" draggable="false" style="transform:translateY(-'+top/h*100+'%)"></span>';
}
const ordinal=n=>String(n+1).padStart(2,'0');
// A group is saved as one line per point. Earlier revision keys remain importable.
function pointRow(text){
  return '<li><span data-item>'+escapeText(text)+'</span><button type="button" data-remove aria-label="删除此条" title="删除此条">×</button></li>';
}
function pointList(key,label,points,legacy=[]){
  return '<div class="point-list" data-key="points-'+key+'" data-legacy="'+legacy.join(' ')+'" role="group" aria-label="'+escapeText(label)+'">'+
    '<ul>'+points.map(pointRow).join('')+'</ul><button type="button" data-add>＋ 添加观点</button></div>';
}
function brandColumn(p){
  const b=brandNotes[p.key];
  return '<article class="brand-column" id="profile-'+p.key+'"><div class="brand-head">'+
    '<img class="brand-icon" src="images/brand-'+p.key+(p.key==='tala'?'.svg':'.png')+'" alt="">'+
    field(p.key+'-name',p.name,'h3')+field(p.key+'-region',b.tag,'small')+'</div>'+
    pointList(p.key+'-site',p.name+' 官网总结',b.points,b.points.map((_,i)=>p.key+'-point-'+i))+'</article>';
}
function imageButton(id,label){
  const p=getPage(id);
  return '<button data-open-profile="'+p.key+'">'+(label||p.topicName)+'</button>';
}
function topicCell(t,b){
  const e=t.entries[b.key],p=getPage(e.image),name=b.name+' · '+t.name;
  const old=t.id==='home'?b.key:b.key+'-'+t.id;
  const lines=pointList(b.key+'-'+t.id,name,e.points,e.points.map((_,i)=>old+(i?'-detail-'+i:'-claim')));
  const cover=p?'<div class="full-scroll"><button class="cover" data-open-profile="'+p.key+'" aria-label="'+b.name+' '+t.name+' · 查看长图与标注">'+
    '<img loading="lazy" decoding="async" alt="'+b.name+' '+p.topicName+'预览" width="'+p.w+'" height="'+p.h+'" src="images/'+p.preview+'">'+
    '<span class="open-cue"><svg viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></span></button></div>':'';
  return '<article class="topic-cell" aria-label="'+name+'">'+lines+cover+'</article>';
}
function topicTab(t,i){
  const total=topicEntries(t).filter(e=>e.verified).length;
  return '<button role="tab" id="topic-'+t.id+'" aria-controls="view-'+t.id+'" aria-selected="'+(!i)+'" tabindex="'+(i?-1:0)+'" data-topic="'+t.id+'" aria-label="'+t.name+'，'+total+' 家">'+t.name+'<span>'+total+'</span></button>';
}
function topicView(t,i){
  return '<div class="topic-view" id="view-'+t.id+'" role="tabpanel" tabindex="0" aria-labelledby="topic-'+t.id+'"'+(i?' hidden':'')+'>'+marketProfiles.map(b=>topicCell(t,b)).join('')+'</div>';
}
function captureList(){
  const groups=marketProfiles.map(b=>{
    const pages=readerPages.filter(p=>p.brand===b.key&&p.id!=='nu-group');
    const links=pages.sort((p,q)=>Number(q.topic==='home')-Number(p.topic==='home')).map(p=>imageButton(p.id)).join('');
    return '<div class="capture-group"><h4>'+b.name+'<small>'+pages.length+' 张</small></h4><div>'+links+'</div></div>';
  }).join('');
  const others=marketProfiles.map(b=>{
    const missing=topics.filter(t=>missingCaptures(t).includes(t.entries[b.key]));
    if(!missing.length)return '';
    const links=missing.map(t=>ext(t.entries[b.key].url,t.entries[b.key].label+' ↗')).join('');
    return '<div class="capture-group"><h4>'+b.name+'</h4><div>'+links+'</div></div>';
  }).join('');
  return '<dialog id="captures" aria-labelledby="capture-title"><div class="row capture-head"><h3 id="capture-title">截图与官网来源</h3><button data-close aria-label="关闭清单">×</button></div>'+
    '<p>墨西哥站材料 · '+(readerPages.length-1)+' 张。点击名称查看原图和分段解读。</p>'+groups+
    '<div class="capture-group"><h4>另存材料</h4><div>'+imageButton('nu-group','Nu 集团介绍（不计入）')+'</div></div>'+
    (others?'<p>已核对官网，附件未含对应截图 · '+topics.flatMap(missingCaptures).length+' 页</p>'+others:'')+'<details class="support-materials"><summary>内容依据与统计口径</summary>'+sourcesByBrand()+'<div class="bench-notes"><small>'+field('market-standfirst','仅比较墨西哥站。星号为项目内部品牌分组，未独立核实股权。截图反映采集时的版本，活动、额度和条款可能调整。')+'</small>'+
    '<details><summary>统计口径</summary><p>一个品牌在同一类最多计一次。安全类含应急、防骗与监管保护专题。公司动态统计独立媒体或新闻列表。常见问题包括帮助中心，催收只计独立专题或名录。独立页面有原文链接即可核对，不以截图数量计。单篇文章、PDF、页内模块和跳转到客服的入口不计。Nu 的墨西哥行为准则、银行转型专题与集团简介均不计为当地公司简介。未核实不代表没有。</p></details></div>'+'</details></dialog>';
}
function renderBench(){
  return '<div id="paths"><div class="bench-lead"><b>官网总结</b><div class="matrix-hint bench-hint" hidden>左右滑动对比五家</div>'+
    '<button data-list>截图与来源</button><a href="#matrix">横向总结 ↓</a></div>'+
    '<div class="bench-rail" role="region" aria-label="五家官网并排对照">'+
    '<div class="brand-strip">'+marketProfiles.map(brandColumn).join('')+'</div>'+
    '<div class="topic-tabs" role="tablist" aria-label="官网页面类型">'+topics.map(topicTab).join('')+'</div>'+
    '<div class="page-heading"><b>页面特点</b><button id="lengthView" aria-pressed="false">分列滚动</button></div>'+
    topics.map(topicView).join('')+'</div></div>'+captureList();
}
function setupTopics(){
  const buttons=$$('.topic-tabs button'),rail=$('.bench-rail'),hint=$('.bench-hint');
  const hintState=()=>{
    hint.hidden=rail.scrollWidth<=rail.clientWidth+1;
    rail.tabIndex=hint.hidden?-1:0;
  };
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(hintState).observe(rail);
  else window.addEventListener('resize',hintState);
  hintState();
  const lengthView=$('#lengthView');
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
  const more=$('#matrixRows');
  more.onclick=()=>{
    const flag=more.getAttribute('aria-expanded')!=='true';
    more.setAttribute('aria-expanded',String(flag));
    more.textContent=flag?'收起首页细节 ↑':'展开首页细节 ↓';
    $('#matrix').classList.toggle('details-on',flag);
  };
  function select(i){
    lengthView.hidden=!topicEntries(topics[i]).some(e=>e.image);
    lengthView.setAttribute('aria-controls','view-'+topics[i].id);
    const left=rail.scrollLeft;
    buttons.forEach((b,j)=>{
      const on=i===j;
      b.tabIndex=on?0:-1;
      b.setAttribute('aria-selected',String(on));
      document.getElementById(b.getAttribute('aria-controls')).hidden=!on;
    });
    rail.scrollLeft=left;
    buttons[i].focus({preventScroll:true});
  }
  buttons.forEach((b,i)=>{
    b.onclick=()=>select(i);
    b.onkeydown=event=>{
      const n=buttons.length;
      const dest={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[event.key];
      if(dest!==undefined){event.preventDefault();select(dest)}
    };
  });
  $('[data-list]').onclick=()=>openLayer($('#captures'));
}

function sourcesByBrand(){
  const proof={
    tala:[['借款条件',pictures['tala-loan'].url],['额度成长',pictures['tala-growth'].url],['推荐条件',pictures['tala-share'].url],['帮助中心',topics[5].entries.tala.url]],
    nu:[['用卡权益','https://nubank.com.mx/promociones/'],['银行转型',topics[4].entries.nu.aux[0]],['催收名录',topics[6].entries.nu.url]],
    baubap:[['贷款说明',pictures['baubap-loan'].url],['返现条款','https://www.baubap.com/va-de-vuelta-terminos-y-condiciones'],['推荐条件',pictures['baubap-share'].url],['客户保护',topics[1].entries.baubap.url]],
    cred:[['申请与试算',topics[5].entries.cred.url],['邀请奖励',topics[0].entries.cred.url]],
    duxi:[['运营公司',topics[4].entries.duxi.url],['借款服务',topics[5].entries.duxi.url],['登记资料',topics[1].entries.duxi.url]]
  };
  return marketProfiles.map(b=>{
    const urls=new Map(proof[b.key].map(([label,href])=>[href,label]));
    for(const t of topics){
      const item=t.entries[b.key];
      if(!item.image&&!item.verified)urls.set(item.url,item.label);
      if(item.aux)urls.set(...item.aux);
    }
    return '<div class="capture-group"><h4>'+b.name+'</h4><div>'+[...urls].map(([url,title])=>ext(url,title+' ↗')).join('')+'</div></div>';
  }).join('');
}
function fieldMatrix(){
  const rows=[['首屏摘录','quote'],['首屏操作','action'],['页面顺序','order'],['信任信息','trust'],['后续服务','service'],['业务侧重（解读）','priority'],['ALA 建议','lesson']];
  return '<div class="matrix-hint" hidden>左右滑动表格，查看全部五家 <span aria-hidden="true">↔</span></div><div class="scroll" role="region" tabindex="0" aria-label="五家官网横向对照"><table id="comparison" class="five-matrix"><thead><tr><th scope="col">'+field('mx-0-0','对比维度')+'</th>'+
  marketProfiles.map((p,i)=>'<th scope="col"><button data-open-profile="'+p.key+'" aria-label="打开 '+p.name+' 首页解读"><i style="background:'+p.color+'"></i>'+field('mx-0-'+brandNotes[p.key].column,p.name)+'<span aria-hidden="true">↗</span></button></th>').join('')+'</tr></thead><tbody>'+
  rows.map(([name,prop],i)=>'<tr><th scope="row">'+field('mx-'+(i+1)+'-0',name)+'</th>'+
    marketProfiles.map((p,j)=>'<td>'+(prop==='quote'?field(p.key+'-quote',p.quote,'small')+field('mx-1-'+brandNotes[p.key].column,p.translation):field('mx-'+(i+1)+'-'+brandNotes[p.key].column,p[prop]))+'</td>').join('')+'</tr>').join('')+
  '</tbody></table></div>';
}
function deepProof(p){
  if(!p.proof)return '';
  const [photo,title,body,url,name]=p.proof;
  return '<div class="deeper">'+shot(photo,p.name+' · '+name)+'<div><small>延伸案例　/　官网其他页面</small>'+field(p.key+'-head',title,'h4')+field(p.key+'-fact',body,'p')+ext(url,name+' ↗')+'</div></div>';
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
    (p.note?'<div class="partial-warning">'+escapeText(p.note)+'</div>':'')+'<div class="continuous">'+blocks+'</div><div class="original" hidden><img loading="lazy" alt="'+p.name+' '+p.topicName+(p.id==='cred-blog'?'列表截取':'原图')+'" width="'+p.w+'" height="'+(p.h||2048)+'" src="images/'+(p.file)+'"></div>'+
    '<div class="insight-end" data-band="end">'+deepProof(p)+'<div class="brand-lesson">'+field(key+'-takeaway-title','给 ALA 的建议','b')+field(key+'-choice',p.choice,'p')+'</div></div>'+
    '<div class="reader-end">'+(next?'<button data-overview>查看五家横向总结 ↓</button><button class="primary" data-switch="'+next.key+'">下一家　'+next.name+' →</button>':'<button class="primary" data-overview>查看五家横向总结 →</button>')+
    '</div></div></div>';
}
function renderMarket(){
  return '<section id="market">'+chapter('01','竞品官网分析','墨西哥　 /　 2026.12.28')+
    field('headline','墨西哥五家金融官网内容对比','h1')+
    renderBench()+
    '<div id="matrix">'+label('table-title','ALA 应先讲清借款成本、放款主体和还款异常处理办法','横向总结')+'<button id="matrixRows" aria-expanded="false" aria-controls="comparison">展开首页细节 ↓</button>'+fieldMatrix()+
    '<details id="market-limits"><summary>评估方法与限制</summary>'+field('note','Nu 同时经营存款和信用卡，与单一贷款产品的使用频率不同。仅凭官网内容，无法判断各家的获客成本、复借率或客服效率。','small')+
    field('market-decision','上线前，让用户分别尝试计算总还款额、查询公司登记和处理还款未入账。上线后同时看重复咨询率和投诉量，排除客服入口难找带来的影响。','p')+'</details></div>'+
    '<div class="decision"><b>'+field('market-verdict','ALA 的选择')+'</b><div>'+field('summary','ALA 保留额度和下载入口，让用户借款前能看懂条件、核实公司，遇到还款问题时能找到求助入口。','p')+
    '</div></div>'+
    '<dialog id="reader" aria-label="竞品页面逐段解读"><div class="reader-bar"><div class="reader-brands" role="group" aria-label="切换竞品">'+readerPages.map(p=>'<button data-switch="'+p.key+'" style="--tone:'+p.color+'">'+p.name+'</button>').join('')+
    '</div><div class="reader-options"><select id="readerSection" aria-label="跳到当前品牌的指定模块"></select><button id="rawMode" aria-pressed="false">只看原图</button><button class="quick-matrix" data-overview>横向总结</button><button data-close aria-label="关闭长图">×</button></div></div>'+
    '<div class="reader-line" aria-hidden="true"><i></i></div><div id="readerViewport" tabindex="0" aria-label="上下滚动查看长图与模块标注">'+readerPages.map(sheet).join('')+'</div></dialog></section>';
}
function setupMarket(){
  setupTopics();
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
      options.push(new Option(title,link.dataset.jump));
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
    const peers=readerPages.filter(p=>p.topic===profile.topic),i=peers.indexOf(profile);
    if(event.key==='ArrowLeft'&&i>0){event.preventDefault();show(peers[i-1].key)}
    if(event.key==='ArrowRight'&&i<peers.length-1){event.preventDefault();show(peers[i+1].key)}
  });
}
