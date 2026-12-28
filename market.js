'use strict';
// The preview and the annotated bands share an original file and its pixel coordinates.
function cropInFlow(p,top,bottom,cover=false){
  const h=p.h||2048;
  return '<span class="'+(cover?'fold':'sliver')+'" style="aspect-ratio:'+p.w+'/'+(bottom-top)+'"><img alt="'+p.name+' '+p.topicName+(cover?'首屏':'局部')+'" width="'+p.w+'" height="'+h+'" src="images/'+(p.file||p.key+'-long.webp')+'" draggable="false" style="transform:translateY(-'+top/h*100+'%)"></span>';
}
const ordinal=n=>String(n+1).padStart(2,'0');
function brandColumn(p){
  const b=brandNotes[p.key];
  return '<article class="brand-column" id="profile-'+p.key+'"><div class="brand-head">'+
    '<img class="brand-icon" src="images/brand-'+p.key+(p.key==='tala'?'.svg':'.png')+'" alt="">'+
    field(p.key+'-name',p.name,'h3')+field(p.key+'-region',b.tag,'small')+'</div>'+
    b.points.map((value,i)=>'<div class="brand-point"><i aria-hidden="true">'+(i+1)+'</i>'+field(p.key+'-point-'+i,value)+'</div>').join('')+'</article>';
}
function topicCell(t,b){
  const e=t.entries[b.key],home=t.id==='home',key=pageKey(t.id,b.key);
  const p=readerPages.find(item=>item.key===key);
  const topicKey=home?b.key:b.key+'-'+t.id;
  const lines=e.points.map((line,i)=>'<li>'+field(topicKey+(i?'-detail-'+i:'-claim'),line)+'</li>').join('');
  const note=home?field(b.key+'-act',e.subtitle):e.verified?e.label:e.status;
  const source=ext(e.url,(e.verified?'原页':e.label)+' ↗');
  const extra=e.aux?ext(e.aux[0],e.aux[1]+' ↗'):'';
  let cover,foot;
  if(p){
    const label=p.partial?'查看'+p.partial+'标注':'查看长图与标注';
    const original='<img alt="" class="compare-full" width="'+p.w+'" height="'+(p.h||2048)+'" src="images/'+(p.file||p.key+'-long.webp')+'">';
    cover='<button class="cover" data-open-profile="'+key+'" aria-label="'+b.name+' '+t.name+' · '+label+'">'+
      cropInFlow(p,0,p.hero,true)+(home?original:'')+'<span class="open-cue"><svg viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></span></button>';
    foot='<button class="open-text" data-open-profile="'+key+'">'+label+'<span>'+(p.partial?'待补长图':p.modules.length+' 段')+'</span></button>';
  }else if(e.verified){
    const action=e.detail?'<button class="sample-shot" data-src="images/'+e.detail+'" data-label="'+b.name+' · '+e.detailLabel+'（局部）" aria-label="放大'+b.name+e.detailLabel+'局部"><img alt="'+e.detailLabel+'" src="images/'+e.detail+'"><span>局部图 ↗</span></button>':'';
    cover=action||'<a class="need-image" href="'+e.url+'" target="_blank" rel="noreferrer"><b>查看'+e.label+' ↗</b><span>'+new URL(e.url).hostname.replace(/^www\./,'')+'</span></a>';
    foot='<div class="awaiting"><span>待补整页图</span>'+extra+'</div>';
  }else{
    cover='<div class="not-counted"><b>未核实独立页面</b><span>本栏不计数</span></div>';
    foot='<div class="awaiting">'+extra+'</div>';
  }
  return '<article class="topic-cell" aria-label="'+b.name+' · '+t.name+'"><ol class="page-points">'+lines+'</ol><div class="page-sub"><span>'+note+'</span>'+source+'</div>'+cover+foot+'</article>';
}
function topicTab(t,i){
  const total=topicEntries(t).filter(e=>e.verified).length;
  return '<button role="tab" id="topic-'+t.id+'" aria-controls="view-'+t.id+'" aria-selected="'+(!i)+'" tabindex="'+(i?-1:0)+'" data-topic="'+t.id+'" aria-label="'+t.name+'，'+total+' 家">'+t.name+'<span>'+total+'</span></button>';
}
function topicView(t,i){
  return '<div class="topic-view" id="view-'+t.id+'" role="tabpanel" tabindex="0" aria-labelledby="topic-'+t.id+'"'+(i?' hidden':'')+'>'+marketProfiles.map(b=>topicCell(t,b)).join('')+'</div>';
}
function captureList(){
  let total=0;
  const groups=marketProfiles.map(b=>{
    const marks=topics.filter(t=>missingCaptures(t).includes(t.entries[b.key]));
    if(!marks.length)return '';
    const name=b.name+(['tala','nu'].includes(b.key)?' México':'');
    const links=marks.map(t=>{
      const e=t.entries[b.key];
      const index=ordinal(total++);
      const title=t.id==='home'?'首页完整长图':e.label;
      return '<a class="ext" rel="noreferrer" target="_blank" href="'+e.url+'" aria-label="'+index+' '+name+' · '+title+'"><i>'+index+'</i><span>'+title+' ↗</span></a>';
    }).join('');
    return '<div class="capture-group"><h4>'+name+'<small>'+marks.length+' 张</small></h4><div>'+links+'</div></div>';
  }).join('');
  return '<dialog id="captures" aria-labelledby="capture-title"><div class="row capture-head"><h3 id="capture-title">待补整页截图 · '+total+' 张</h3><button data-close aria-label="关闭清单">×</button></div>'+
   '<p>按品牌分组，点击蓝色页名直达墨西哥站。使用桌面端西语版，每页从页头截到页脚，可按编号传图。</p>'+
   groups+'<small>Nu 的公司动态和品牌介绍取自墨西哥业务栏目及银行转型专题。Credmex 如显示英文，请切到 ES。长名录可分段截图，前后保留少量重叠。</small></dialog>';
}
function renderBench(){
  return '<div id="paths"><div class="bench-lead"><b>官网总结</b><div class="matrix-hint bench-hint" hidden>横滑查看五家 ↔</div>'+
    '<span class="business-key">① 客户需求　② 产品特点　③ 老客经营　④ 服务与信任</span><button data-list>补图清单 ↗</button><a href="#matrix">横向总结 ↓</a></div>'+
    '<div class="bench-rail" role="region" aria-label="五家官网并排对照">'+
    '<div class="brand-strip">'+marketProfiles.map(brandColumn).join('')+'</div>'+
    '<div class="topic-tabs" role="tablist" aria-label="官网页面类型">'+topics.map(topicTab).join('')+'</div>'+
    '<div class="page-heading"><b>页面特点</b><span>标签数字为设有独立页面的品牌数</span><button id="lengthView" aria-controls="view-home" aria-pressed="false">并排看长图 ↓</button></div>'+topics.map(topicView).join('')+'</div>'+
    '<div class="bench-notes"><small>'+field('market-standfirst','全部取自墨西哥市场。全球、拉美等标签仅为品牌分组。* 中资沿用项目分类，股权未独立核实。Credmex 为圣诞版截图。')+'</small>'+
    '<details><summary>计数说明</summary><p>每家在每类最多计一次。安全类含防诈、应急及监管保护专题，常见问题含帮助中心。公司动态含业务动态、新闻室和媒体报道列表。Nu 的公司动态取自墨西哥业务文章列表，关于我们取自当地银行转型专题。两者均为墨西哥站的独立栏目。催收只计独立专题或机构名录。单篇问答、PDF 文件、其他页面内的段落、转到客服的入口均不计。缺图不影响计数。</p></details></div></div>'+captureList();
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
  const lengthView=$('#lengthView'),home=$('#view-home');
  function setLength(flag){
    home.classList.toggle('show-full',flag);
    lengthView.setAttribute('aria-pressed',String(flag));
    lengthView.textContent=flag?'收起长图 ↑':'并排看长图 ↓';
  }
  lengthView.onclick=()=>setLength(!home.classList.contains('show-full'));
  const more=$('#matrixRows');
  more.onclick=()=>{
    const flag=more.getAttribute('aria-expanded')!=='true';
    more.setAttribute('aria-expanded',String(flag));
    more.textContent=flag?'收起首页细节 ↑':'展开 5 项首页细节 ↓';
    $('#matrix').classList.toggle('details-on',flag);
  };
  function select(i){
    lengthView.hidden=i!==0;
    if(i!==0)setLength(false);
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

function fieldMatrix(){
  const proof={
    tala:[['信用成长计划','https://talamobile.mx/crece-con-tala/'],['帮助中心',topics[5].entries.tala.url]],
    nu:[['用卡权益','https://nubank.com.mx/promociones/'],['银行转型',topics[4].entries.nu.url]],
    baubap:[['申请与奖励',topics[0].entries.baubap.url],['客户保护',topics[1].entries.baubap.url]],
    cred:[['试算与再借',topics[5].entries.cred.url],['邀请奖励',topics[0].entries.cred.url]],
    duxi:[['运营公司',topics[4].entries.duxi.url],['借款服务',topics[5].entries.duxi.url]]
  };
  const evidence='<tr class="business-proof"><th scope="row">内容依据</th>'+marketProfiles.map(p=>'<td><div>'+proof[p.key].map(([title,url])=>ext(url,title+' ↗')).join('')+'</div></td>').join('')+'</tr>';
  const rows=[['首屏摘录','quote'],['首屏操作','action'],['页面顺序','order'],['信任信息','trust'],['后续服务','service'],['业务侧重','priority'],['ALA 可借鉴','lesson']];
  return '<div class="matrix-hint" hidden>左右滑动表格，查看全部五家 <span aria-hidden="true">↔</span></div><div class="scroll" role="region" tabindex="0" aria-label="五家官网横向对照"><table id="comparison" class="five-matrix"><thead><tr><th scope="col">'+field('mx-0-0','对比维度')+'</th>'+
  marketProfiles.map((p,i)=>'<th scope="col"><button data-open-profile="'+p.key+'" aria-label="打开 '+p.name+' 首页解读"><i style="background:'+p.color+'"></i>'+field('mx-0-'+brandNotes[p.key].column,p.name)+'<span aria-hidden="true">↗</span></button></th>').join('')+'</tr></thead><tbody>'+
  rows.map(([name,prop],i)=>(prop==='lesson'?evidence:'')+'<tr><th scope="row">'+field('mx-'+(i+1)+'-0',name)+'</th>'+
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
    menu+='<button class="jump" data-jump="'+i+'"><span>'+ordinal(i)+'</span><span>'+escapeText(title)+'</span></button>';
    blocks+='<div class="annotated" data-band="'+i+'">'+cropInFlow(p,start,bottom)+
      '<div class="note-block"><div class="label-line"><b>'+ordinal(i)+'</b>'+field(prefix+'-title',title,'h4')+'</div>'+
      '<div class="explanation"><strong>页面</strong>'+field(prefix+'-what',what,'p')+'</div>'+
      '<div class="explanation reasoning"><strong>解读</strong>'+field(prefix+'-why',why,'p')+'</div></div></div>';
    start=bottom;
  });
  return '<div class="sheet" data-profile="'+key+'" style="--tone:'+p.color+'" hidden>'+
    '<aside class="chapter-jumps"><small>模块导航</small>'+menu+'<button class="jump conclude" data-jump="end"><span>↓</span><span>给 ALA 的建议</span></button></aside>'+
    '<div class="sheet-inner"><div class="sheet-heading">'+field(key+'-premise',p.premise,'h3')+ext(p.url,p.name+' '+p.topicName+' ↗')+'</div>'+
    (p.partial?'<div class="partial-warning">当前仅有'+p.partial+'截图，完整长图待补。</div>':'')+'<div class="continuous">'+blocks+'</div><div class="original" hidden><img alt="'+p.name+' '+p.topicName+(p.partial||'整页')+'" width="'+p.w+'" height="'+(p.h||2048)+'" src="images/'+(p.file||key+'-long.webp')+'"></div>'+
    '<div class="insight-end" data-band="end">'+deepProof(p)+'<div class="brand-lesson">'+field(key+'-takeaway-title','给 ALA 的建议','b')+field(key+'-choice',p.choice,'p')+'</div></div>'+
    '<div class="reader-end">'+(next?'<button data-overview>查看五家横向总结 ↓</button><button class="primary" data-switch="'+next.key+'">下一家　'+next.name+' →</button>':'<button class="primary" data-overview>查看五家横向总结 →</button>')+
    '</div></div></div>';
}
function renderMarket(){
  return '<section id="market">'+chapter('01','竞品官网分析','仅比较墨西哥站　 |　 2026.12.28')+
    field('headline','五家金融官网如何吸引新客户、服务老客户','h1')+
    renderBench()+
    '<div id="matrix">'+label('table-title','ALA 应先讲清借款成本、谁在放款、遇到问题找谁','点击品牌名查看首页，蓝色链接直达墨西哥官网')+'<button id="matrixRows" aria-expanded="false" aria-controls="comparison">展开 5 项首页细节 ↓</button>'+fieldMatrix()+
    field('note','官网内容能说明品牌强调什么。要判断哪个渠道带来更多新客、复借或更少投诉，还要对照实际业务数据。Baubap 首屏后的顺序依据官网整理。','small')+'</div>'+
    '<div class="decision"><b>'+field('market-verdict','ALA 的选择')+'</b><div>'+field('summary','ALA 保留额度和下载入口，让用户借款前能看懂条件、核实公司，遇到还款问题时能找到求助入口。','p')+
    field('market-decision','Nu 有存款和日常刷卡场景，ALA 更值得优先投入的是借款和还款服务。先统一官网、App 和客服对费用、时限和异常处理的说法，再用申请完成率和重复咨询率验证效果。','p')+'</div></div>'+
    '<div class="market-next"><a class="primary" href="#ala">对照 ALA 现网与新版 →</a></div>'+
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
    const page=readerPages.find(b=>b.key===key);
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
