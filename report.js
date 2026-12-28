'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const escapeText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const field=(key,t,tag='span')=>'<'+tag+' data-key="'+key+'">'+escapeText(t)+'</'+tag+'>';
const ext=(link,label)=>'<a class="ext" rel="noreferrer" target="_blank" href="'+link+'">'+label+'</a>';
const globe='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c-6 5-6 14 0 19 6-5 6-14 0-19Z"/></svg>';
const pointer='<svg viewBox="0 0 24 24"><path d="M8 8l13 5-6 2-2 6zM3 3l2 2m4-4v3M1 9h3m-2 6 3-3m7-7 3-3"/></svg>';
const shot=(file,alt,full=file,hot=false)=>'<button class="shot" data-src="images/'+full+'" aria-label="放大查看 '+escapeText(alt)+'"><img src="images/'+file+'" alt="'+escapeText(alt)+'" loading="'+(hot?'eager':'lazy')+'"></button>';
const compare=(id,arr)=>'<div class="scroll" role="region" tabindex="0" aria-label="对比表"><table class="'+id+'">'+arr.map((row,i)=>'<tr>'+row.map((t,j)=>{let tag=i&&j?'td':'th';return '<'+tag+'>'+(i===0&&j&&id==='mx'?'<i></i>':'')+field(id+'-'+i+'-'+j,t)+'</'+tag+'>'}).join('')+'</tr>').join('')+'</table></div>';
const label=(id,title,note='')=>'<div class="row label">'+field(id,title,'h3')+(note?field(id+'-note',note,'small'):'')+'</div>';
const chapter=(n,name,date)=>'<div class="row chapter"><b>'+n+'<em></em>'+field('part-'+n,name)+'</b><small>'+field('date-'+n,date)+'</small></div>';
const brands=[
['Nu','nu','https://nubank.com.mx/','用银行身份带动注册','开始注册','¡Ya somos banco!','我们已经是银行了','https://nubank.com.mx/promociones/','注册之后，权益给了用户回访的理由','首页借银行身份介绍信用卡和账户，输入邮箱即可开始注册。进入活动页，现有用户可以按消费场景找优惠，例如 Cinépolis 电影票买一送一。','Nu 有多种产品和可持续更新的权益。ALA 可先区分新客申请、老客查规则两种任务，再决定哪些内容值得长期维护。','查看权益页'],
['Tala','tala','https://talamobile.mx/','让用户看到信用成长路径','查看成长路径','Su futuro sigue creciendo','你的未来持续成长','https://talamexico.zendesk.com/hc/es-mx/articles/49451023594644--Por-qu%C3%A9-no-se-refleja-mi-pago','首页讲成长，帮助中心讲处理步骤','首页轮播引导用户了解信用成长或下载申请。还款未更新时，帮助文章解释不同渠道的入账差异，提醒避免重复付款，并给出提交凭证的办法。','ALA 可按用户的说法设置问题标题。答案需要交代先查什么、什么时候联系谁、需要准备什么。具体时限由 ALA 客服核定。','查看还款指引'],
['Duxi','duxi','https://www.duxifinanzas.com/','把安全和费用说在前面','前往应用商店','Préstamo seguro y conveniente','安全、便捷的借款','https://www.duxifinanzas.com/#/regulation','先让用户判断这笔钱能不能放心借','这帧先讲安全便利，金额放在小字里。后续内容说明费用、额度成长和无需预付，安全页再分别解释金融机构的职责。','把笼统的安全承诺改成用户能执行的核验动作。对 ALA 来说，告诉用户该查哪家公司、遇到可疑联系人该找谁，价值更直接。','查看安全说明'],
['Credmex','cred','https://credmex.mx/','用节日场景带出额度与分期','选择商店下载','Esta Navidad, cuenta con Credmex','这个圣诞节，Credmex 在你身边','https://credmex.mx/antiFraud','场景引导下载，真假对照帮助防诈','圣诞场景带出最高 5 万比索和灵活还款，紧接着是应用商店。防诈页示范如何辨认仿冒应用并提供举报渠道，邀请活动则面向已有用户。','ALA 可以把下载入口和核验提示放在相邻位置。活动内容要注明对象、有效期和下线责任人，避免旧承诺继续流传。','查看防诈页']
];
const mx=[
['对比维度','Nu','Tala','Duxi','Credmex'],
['首屏主张','银行身份与两款核心产品','借款与信用成长','安全便利，兼顾生活场景','圣诞场景、额度与灵活还款'],
['主要行动','输入邮箱，开始注册','查看成长路径或下载申请','下载应用，活动帧另设参与入口','选择应用商店下载'],
['首页前三组内容','银行身份与注册 → App 管理 → 信用卡与账户','成长与借款轮播 → 用户规模与防诈提醒 → 到账与额度','活动与产品轮播 → 产品优势 → 申请步骤','节日借款与参数 → 产品优势 → 申请步骤'],
['信任依据','银行身份、产品条件和安全信息','使用规模、官方渠道与防诈提醒','费用说明、无需预付与机构职责','用户规模、商店评分与防诈示例'],
['遇到问题','按产品查帮助，转联系渠道','按问题查文章，提交凭证求助','在帮助页查申请、还款与安全说明','比对真假应用，通过官方渠道举报'],
['再次访问的理由','查优惠条件与适用商户','查还款进度与信用成长规则','核对费用、还款渠道与额度规则','查活动、邀请规则或核验渠道']
];
const scope=[
['用户问题','现网可见','新版设计稿','变化类型','参考对象与取舍'],
['能借多少，去哪申请','显示额度及下载入口','继续突出额度，手机画面与下载操作并列','保留 · 视觉优化','参考 Credmex 的直接表达，保留 ALA 常规借款场景'],
['要做哪些准备','四步介绍下载、注册、申请与放款','合并下载与注册，最后一步先核对方案再确认','顺序调整','沿用简明步骤，把注意力放在总成本和还款日'],
['谁在运营 ALA','安全说明及二级页已有公司资料','在首页展示主体、登记信息和 SIPRES 查询入口','入口前移','参考 Duxi，补充可直接用于查询的公司名称'],
['如何判断是否可信','安全信息和用户评价分布在不同位置','集中呈现登记信息、媒体报道与用户评价，另设科技与安全页','内容深化','把可查证的信息放在前面，评价补充使用体验'],
['还款后余额没变','有相关催收答疑，帮助中心全量目录待核实','将余额未更新列为首个高频问题，保留人工渠道','入口前移','参考 Tala 的问题路径，处理时限按 ALA 规则另核'],
['哪里看公司动态','已有公司介绍、博客入口，本次未找到同结构新闻频道','新闻、博客分栏，各有列表与详情页','新增页面模板','借鉴 Nu 的持续更新机制，按公司动态和用户问题分工']
];
let html='<section id="market">'+chapter('01','竞品官网分析','墨西哥市场　 |　 2026.12.28')+field('headline','四家官网，四种沟通策略','h1')+field('summary','ALA 保留额度和下载入口，把用户决定借款前要核实的信息、还款后要找的答案，放到更容易找到的位置。','p');
html+='<div class="brands">'+brands.map(([name,key,url,title,action])=>'<article><div class="row">'+field(key+'-name',name,'h4')+ext(url,globe+'官网')+'</div>'+shot(key+'.jpg',name+' 墨西哥官网首屏',key+'.jpg',true)+field(key+'-claim',title,'h5')+'<div class="act">'+pointer+field(key+'-act',action)+'</div></article>').join('')+'</div>';
html+='<div id="matrix">'+label('table-title','首页内容对比','首屏主张与站内服务分开比较')+compare('mx',mx)+field('note','观察基准为 2026 年 12 月 28 日桌面端。轮播和活动可能变化，点击截图可放大，点击官网可回查。','small')+'</div>';
html+='<div id="paths">'+label('cases','四条路径，看官网在下载之外做什么')+'<div class="cases">'+brands.map(([name,key,url,title,action,es,cn,src,head,fact,choice,link])=>'<article><div class="row">'+field(key+'-case',name,'b')+ext(src,link+' ↗')+'</div>'+field(key+'-head',head,'h4')+shot(key+'-detail.jpg',link)+field(key+'-quote',es+'　/　'+cn,'small')+field(key+'-fact',fact,'p')+'<div class="take">'+field(key+'-choice',choice)+'</div></article>').join('')+'</div></div></section>';
html+='<section id="ala">'+chapter('02','ALA 官网改版','现网快照　 /　 12 月 28 日评审稿')+field('ala-head','保留申请入口，把核验和求助放到用户需要的地方','h2')+field('ala-lead','借款前，用户要看懂条件、确认自己找对了公司。借款后，官网要能回答具体问题。两种任务决定了首页的信息顺序。','p')+label('range','本次改版范围','按现网与设计稿可见内容归类')+compare('scope',scope)+field('range-note','表中“新增”限于本次可核对的页面结构。设计稿展示预期体验，具体功能和运营结果以上线验证为准。','small');
const ala='https://www.alaprestamo.com/';
const helpUrl=ala+'article/estoy-al-corriente-por-que-recibo-mensajes-de-cobranza';
const changes=[
['apply','借款决策','把四步写成三步，给最后的确认留出位置','现网把下载和注册分开讲。新版把这两个动作合在第一步，第二步完成资料与身份核验，第三步核对获批方案、总成本和还款日期。页面少了一步，业务流程是否缩短仍需产品验证。','官网首屏保留额度和商店下载。借鉴 Credmex 的参数表达，ALA 还要让用户看懂每期何时还、还多少。','oldsteps.jpg','申请流程分成四步','m06.jpg','核对方案后再确认',ala,'查看现网首页',[['oldsteps4.jpg','现网第四步'],['ala.jpg','现网首屏'],['m01.jpg','新版首屏'],['m04.jpg','到账与额度'],['m05.jpg','还款与客服']]],
['trust','品牌核验','用户看到 ALA，也能查到背后的运营公司','现网安全说明和公司介绍已提供主体信息。新稿把 Quantum Wealth Solutions、登记信息与 SIPRES 查询入口并排放在首页，用户可以复制公司名称，再到登记系统核对。','借鉴 Duxi 对机构职责的拆解。把登记查询、技术保护、媒体报道、用户体验分开说明，避免用媒体报道或用户好评代替公司核验。','oldtrust.jpg','安全与公司信息已有出处','m07.jpg','查询入口和登记资料放在一起',ala+'channel/loan_protection','查看安全说明',[['thumb-07.jpg','科技与安全','page-07.jpg'],['m08.jpg','媒体报道'],['m10.jpg','用户评价'],['m13.png','页尾信息']]],
['support','自助服务','还了款，余额没变，用户该从哪里查起','首页可见提前还款等常见问题。站内另有“按时还款为何仍收到催款消息”的相关文章，说明系统更新和凭证问题。新版帮助中心把“我已付款，为什么余额没变”放在高频问题首位，下方可联系 WhatsApp。','Tala 的答案拆分了等待、核对和提交凭证三个动作。ALA 新稿已展示入口，仍需客服确认各渠道的入账时间、异常判断与联系办法。现网帮助中心完整目录未核实。','oldhelp.jpg','首页提前还款答疑与帮助入口','help.jpg','用户可以从自己的问题出发',helpUrl,'查看相关答疑',[['tala-detail.jpg','Tala 处理指引'],['m11.png','首页常见问题'],['thumb-08.jpg','帮助中心全页','page-08.jpg']]],
['content','持续运营','公司动态和借款知识，分开回答两类问题','关于我们解释谁在经营 ALA。新闻中心记录公司的具体行动，博客围绕借款、还款和防诈提供常用知识。列表帮助选择主题，详情页让用户可以分享和回查。','Nu 用可反复访问的权益维持联系。ALA 可以先从重复出现的客服问题选题，每次规则调整时同步检查相关文章，再逐步增加新闻更新频率。','oldblognav.jpg','现网导航已提供博客入口','thumb-04.jpg','独立新闻频道承接公司动态',ala,'查看现网入口',[['oldblog.jpg','现网推荐文章'],['thumb-02.jpg','关于我们','page-02.jpg'],['m09.jpg','博客列表'],['thumb-05.jpg','博客详情','page-05.jpg'],['thumb-06.jpg','新闻详情','page-06.jpg']]]
];
for(const [i,[key,group,title,desc,thought,old,before,now,after,url,link,more]] of changes.entries()){
html+='<article id="'+key+'" class="change"><div class="row"><b>0'+(i+1)+'　'+field(key+'-group',group)+'</b>'+ext(url,link+' ↗')+'</div>'+field(key+'-title',title,'h3')+'<div class="pair">'+[old,now].map((f,j)=>'<figure><figcaption><b>'+(j?'新版':'现网')+'</b>'+field(key+'-cap'+j,j?after:before)+'</figcaption>'+shot(f,j?after:before)+'</figure>').join('')+'</div><div class="explain">'+field(key+'-desc',desc,'p')+field(key+'-thought',thought,'p')+'</div><div class="more">'+more.map(([f,name,src],j)=>'<button data-src="images/'+(src||f)+'">'+field(key+'-more'+j,name)+' ↗</button>').join('')+'</div></article>'}
const gallery=['首页','关于我们','博客','新闻中心','博客详情','新闻详情','科技与安全','帮助中心'];
html+='<div id="gallery">'+label('gallery-title','八个页面，沿着同一条用户路径展开','点击查看完整设计稿')+'<div class="gallery">'+gallery.map((n,i)=>'<figure>'+shot('thumb-0'+(i+1)+'.jpg',n,'page-0'+(i+1)+'.jpg')+field('page-'+i,n,'figcaption')+'</figure>').join('')+'</div></div>';
html+='<div id="check">'+label('confirm','上线前还需确认四组信息','设计评审稿 · 待业务核对')+'<div class="checks">'+[
['产品','核对“3 分钟”指审批还是到账，与帮助中心的时间示例统一。确认 4、6、8 期适用范围和每期金额，避免把示例理解为所有人的条件。'],
['法务','复核主体全称、登记信息、各标识的使用范围及 SIPRES 跳转。照录获批原文，区分公司登记、监管职责与品牌授权。'],
['客服','区分全天可留言和人工 9:00–18:00 的服务范围。补齐还款未更新的处理步骤、等待时限、凭证清单和升级渠道。'],
['品牌与运营','核对 4.8 与 4.7 的来源及统计时间、媒体链接与评价授权。清理重复问题、示例文字和商店拼写，确定新闻、博客和帮助文章负责人。']
].map(([n,t],i)=>'<div>'+field('team-'+i,n,'b')+field('action-'+i,t,'p')+'</div>').join('')+'</div>'+
field('end-title','上线后，用三项任务验证改版价值','h3')+field('end','保留申请入口，补足核验与还款求助。上线后分别观察下载入口点击率、受测用户独立完成公司核验的比例、还款答疑后的同问题重复咨询率。先建立可比基线，再判断变化。','p')+'<div class="sources">'+ext(ala,'ALA 现网 ↗')+ext(ala+'channel/about-ala','公司介绍 ↗')+ext(ala+'channel/help-center','帮助中心 ↗')+ext(brands[1][7],'Tala 还款指引 ↗')+'</div></div></section>';
$('#report').innerHTML=html;
const toc=[['market','01　竞品官网分析'],['matrix','首页内容对比'],['paths','四条代表路径'],['ala','02　ALA 官网改版'],...changes.map(c=>[c[0],c[1]]),['gallery','完整设计稿'],['check','上线前核对']];
$('#toc').innerHTML=toc.map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join('');
$('#toc').onclick=()=>$('#drawer').close();
$('#menu').onclick=()=>$('#drawer').showModal();
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$$('dialog').forEach(d=>{d.onclick=e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}});
const stage=$('#stage');
$('#report').addEventListener('click',e=>{
let el=e.target.closest('[data-src]');if(!el||e.target.closest('[contenteditable]'))return;
$('#caption').textContent=el.querySelector('img')?.alt||el.textContent;
stage.className='';$('#zoom').textContent='放大';$('#stage img').src=el.dataset.src;$('#lightbox').showModal();stage.scrollTo(0,0);
});
$('#zoom').onclick=()=>{$('#zoom').textContent=stage.classList.toggle('large')?'缩小':'放大'};
stage.onclick=()=>$('#zoom').click();
function activeTab(){let a=$('#ala').getBoundingClientRect().top<innerHeight*.32;$$('nav a').forEach((l,i)=>l.classList.toggle('on',i===Number(a)))}
window.addEventListener('scroll',activeTab,{passive:true});activeTab();
if(location.hash&&document.getElementById(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).scrollIntoView();

