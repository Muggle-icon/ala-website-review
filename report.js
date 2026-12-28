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
['Nu','nu','https://nubank.com.mx/','用银行身份带动注册','开始注册','¡Ya somos banco!','我们已经是银行了','https://nubank.com.mx/promociones/','注册之后，权益给了用户回访的理由','首页先让新用户注册，再用卡与账户、用户规模和安全说明建立信任。活动页给老用户一个回访理由，例如 Cinépolis 电影票买一送一。','ALA 保留新客下载入口，把公司查询和还款帮助留给需要核实信息的用户。','查看权益页'],
['Tala','tala','https://talamobile.mx/','让用户看到信用成长路径','查看成长路径','Su futuro sigue creciendo','你的未来持续成长','https://talamexico.zendesk.com/hc/es-mx/articles/49451023594644--Por-qu%C3%A9-no-se-refleja-mi-pago','首页讲成长，帮助中心讲处理步骤','首页轮播引导用户了解信用成长或下载申请。还款未更新时，帮助文章解释不同渠道的入账差异，提醒避免重复付款，并给出提交凭证的办法。','ALA 可用用户的说法做标题，再写清先查什么、找谁处理、需要准备什么。','查看还款指引'],
['Duxi','duxi','https://www.duxifinanzas.com/','把安全和费用说在前面','前往应用商店','Préstamo seguro y conveniente','安全、便捷的借款','https://www.duxifinanzas.com/#/regulation','把安全和费用放在申请步骤之前','个人顾问、还款方式和费用说明都排在三步申请之前。用户评价之后，还能分别查看机构登记、安全保护和防诈指引。','ALA 可把安全承诺变成核验动作，告诉用户查哪家公司、遇到可疑联系人找谁。','查看安全说明'],
['Credmex','cred','https://credmex.mx/','用节日场景带出额度与分期','选择商店下载','Esta Navidad, cuenta con Credmex','这个圣诞节，Credmex 在你身边','https://credmex.mx/antiFraud','场景引导下载，真假对照帮助防诈','圣诞场景带出最高 5 万比索和灵活还款，紧接着是应用商店。防诈页示范如何辨认仿冒应用并提供举报渠道，邀请活动则面向已有用户。','ALA 可在下载入口附近提示如何辨认官方应用，先帮用户找对渠道。','查看防诈页']
];
const mx=[
['对比维度','Nu','Tala','Duxi','Credmex'],
['首屏主张','银行身份、信用卡与账户','借款与信用成长','安全便利，兼顾生活场景','圣诞场景、额度与灵活还款'],
['主要行动','输入邮箱，开始注册','查看成长路径或下载申请','下载应用，活动帧另设参与入口','选择应用商店下载'],
['首页前三组内容','银行身份与注册 → App 管理 → 信用卡与账户','成长与借款轮播 → 用户规模与防诈提醒 → 到账与额度','活动与产品轮播 → 产品优势 → 申请步骤','节日借款与参数 → 产品优势 → 申请步骤'],
['信任依据','产品展示后接用户规模、安全透明说明和媒体报道','使用规模、官方渠道与防诈提醒','先讲安全和费用，再提供登记、防诈与客服入口','用户规模、商店评分与防诈示例'],
['遇到问题','按产品查帮助，转联系渠道','按问题查文章，提交凭证求助','在帮助页查申请、还款与安全说明','比对真假应用，通过官方渠道举报'],
['再次访问的理由','查优惠条件与适用商户','查还款入账说明与信用成长规则','核对费用、还款渠道与额度规则','查活动、邀请规则或核验渠道']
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
const homepages={
 nu:['nu-long.webp','先明确身份，再给信任依据','银行与注册 → 卡与账户 → 用户规模 → 安全与媒体 → 问答和帮助'],
 tala:['tala-long.webp','先讲借款体验，再讲信用成长','借款与掌控 → 信用成长 → 客服与安全 → 真实故事栏目 → 新闻'],
 duxi:['duxi-long.webp','先解释费用，再引导申请','安全与费用 → 还款和成长 → 申请步骤 → 评价与防诈 → 问答'],
 cred:['cred-long.webp','用节日场景引出借款需求','额度与分期 → 申请步骤 → 用户评价 → 防诈与邀请 → 博客及问答']
};
const moreImage=(src,name)=>'<button class="viewlong" data-src="images/'+src+'" data-label="'+escapeText(name==='长图'?({nu:'Nu',tala:'Tala',duxi:'Duxi',cred:'Credmex'})[src.split('-')[0]]+' 墨西哥官网长图':name)+'">'+name+' <span aria-hidden="true">↗</span></button>';
let html='<section id="market">'+chapter('01','竞品官网分析','墨西哥市场　 |　 2026.12.28')+
'<div class="row intro">'+field('headline','四家官网，四种沟通策略','h1')+
'<div class="segments" aria-label="竞品对比方式"><button aria-pressed="true" data-look="hero">首屏对比</button><button aria-pressed="false" data-look="long">全页对比</button></div></div>'+
field('summary','ALA 保留额度和下载入口，把用户决定借款前要核实的信息、还款后要找的答案，放到更容易找到的位置。','p');
html+='<div class="longonly source-note">'+field('long-note','以下为四家墨西哥官网参考长图，按从上到下的顺序阅读。首屏对比采用当日网站截图，轮播内容和统计数字可能不同。')+'</div>';
html+='<div class="brands">'+brands.map(([name,key,url,title,action,es,cn])=>{
const [file,role,route]=homepages[key];
return '<article class="brand-'+key+'"><div class="row">'+field(key+'-name',name,'h4')+'<div class="brandlinks">'+moreImage(file,'长图')+ext(url,globe+'官网')+'</div>'+'</div>'+
'<div class="firstonly">'+shot(key+'.jpg',name+' 墨西哥官网首屏',key+'.jpg',true)+field(key+'-claim',title,'h5')+'<div class="act">'+pointer+field(key+'-act',action)+'</div></div>'+
'<div class="longonly"><div class="route-head">'+field(key+'-role',role,'h5')+field(key+'-route',route,'small')+'</div>'+shot(file,name+' 官网长图')+'</div></article>'
}).join('')+'</div>';
html+='<div id="matrix">'+label('table-title','从第一眼到再次访问','对比首屏、申请、信任和服务')+compare('mx',mx)+field('note','2026 年 12 月 28 日桌面端采集。轮播内容会变化，首屏以采集时可见画面为准。','small')+'</div>';
html+='<div id="paths">'+label('cases','官网还能帮用户做什么','从官网入口到具体任务')+'<div class="cases">'+brands.map(([name,key,url,title,action,es,cn,src,head,fact,choice,link])=>'<article><div class="row">'+field(key+'-case',name,'b')+ext(src,link+' ↗')+'</div>'+field(key+'-head',head,'h4')+'<div class="path-body">'+shot(key+'-detail.jpg',link)+'<div>'+field(key+'-fact',fact,'p')+'</div></div><div class="take">'+field(key+'-choice',choice)+'</div><div class="truth">'+field(key+'-quote',es+'　/　'+cn,'small')+moreImage(homepages[key][0],name+' 全页')+'</div></article>').join('')+'</div></div>';
html+='<aside id="didi" class="didi"><div>'+field('didi-kicker','补充案例　/　DiDi Préstamos','b')+field('didi-head','同样强调额度，下一步却不同','h3')+field('didi-body','DiDi 在首屏同时给出最高 46,800 比索、分钟级到账和手机号注册框。Credmex 把用户送到应用商店。一个让用户当场填写信息，一个让用户先选择下载渠道。','p')+field('didi-position','ALA 的申请从 App 开始。首屏保留商店入口，借鉴 DiDi 对费用和还款的说明，让用户先判断是否适合自己。','p')+moreImage('didi-long.webp','DiDi 参考长图')+'</div>'+
'<div class="contrast">'+[['didi-long.webp','DiDi','填写手机号'],['cred.jpg','Credmex','选择应用商店']].map(([f,n,t],j)=>'<figure>'+shot(f,n+' 申请入口')+'<figcaption><b>'+n+'</b>'+field('didi-action-'+j,t)+'</figcaption></figure>').join('')+'</div></aside></section>';
html+='<section id="ala">'+chapter('02','ALA 官网改版','现网快照　 /　 12 月 28 日评审稿')+field('ala-head','保留下载入口，也让用户有依据做决定','h2')+field('ala-lead','早期访谈中，有人觉得产品入口好找，却看不清具体的借款条件。也有人更在意使用场景和评价是否真实。新版首页把产品说明、公司核验和问题处理串在一起。','p');
const insight=[
['看得懂产品','从“借款很快”到每期怎么还','展示额度、还款日历和实际申请步骤，帮助用户在下载前判断是否合适。'],
['能核实身份','从“安全可靠”到自己查登记','首页提供运营主体和查询路径。公司资料、媒体报道、用户评价分别说明不同的事。'],
['遇事有回应','从浏览一串常见问题到找到下一步','用“已付款，余额没变”等具体问题引导用户自查，再提供人工协助。']
];
html+='<div id="insights" class="insights">'+insight.map(([a,b,c],i)=>'<article>'+field('insight-k'+i,a,'b')+field('insight-h'+i,b,'h4')+field('insight-p'+i,c,'p')+'</article>').join('')+'</div>'+field('research-base','研究依据为 2026 年 5 月的本地访谈和首屏偏好反馈。样本反映当时的具体顾虑，不能代表全部墨西哥用户。','small');
const walk=[
['首屏认知','先讲额度，也让人看到产品','m01.jpg','额度、产品界面和下载入口同屏','上轮反馈中，生活场景更容易让人感到亲切，清晰的应用界面有助于理解产品。新版让人物直接展示手机，并把额度和商店入口留在同一屏。','Credmex 用消费场景引入需求，DiDi 让用户直接注册。ALA 保留 App 申请路径。',0,18,'ala.jpg','对照现网首屏'],
['理解借款','用户需要看懂每一期怎么还','m05.jpg','还款安排和服务时间','先解释到账、额度、分期和客服，再说明如何申请。日历把金额和还款日放在一起，帮助用户对照自己的用款安排。','Duxi 先回应费用顾虑。ALA 的下一步是核对期数示例和总成本，避免把示意金额看成承诺。',18,49,'m04.jpg','查看到账与额度'],
['建立信任','从看到品牌，到查到运营主体','m07.jpg','公司名称、登记信息和查询入口','首页先展示能独立查询的公司信息，再给媒体与用户评价。读者可以通过登记入口查公司，进一步阅读技术保护说明。','Nu 先展示规模，再给出安全说明和媒体报道。ALA 进一步标出公司登记名，让用户知道去哪里查、查什么。',49,78,'m08.jpg','查看媒体报道'],
['解决疑虑','用用户遇到的事情来组织答案','m11.png','按主题查看常见问题，保留求助入口','首页回答常见问题，帮助中心集中处理具体情形。用户知道自己已经付款，未必知道该去哪个栏目找答案。','借鉴 Tala 的问答方式。还款异常应说明先查哪里、何时求助、准备什么材料。',78,86,'page-08.jpg','查看帮助中心'],
['再次下载','看完解释，往下就能继续申请','m12.jpg','页尾再次提供下载渠道','首页顶部服务已有明确意向的人。愿意继续了解的用户读完产品、安全和常见问题后，也可以从当前位置进入商店。','Credmex 在下半页再次介绍产品。ALA 收尾只保留下载选择，页脚继续提供核验与联系入口。',86,100,'m13.png','查看页脚']
];
html+='<div id="journey"><div class="journey-head">'+field('walk-title','顺着新版首页，看五个关键选择','h3')+moreImage('page-01.jpg','查看完整首页')+'</div>'+
'<div class="waypoints" role="group" aria-label="选择首页区域">'+walk.map(([n],i)=>'<button aria-pressed="'+(i===0)+'" aria-controls="walk-'+i+'" data-step="'+i+'"><span>0'+(i+1)+'</span>'+field('walk-tab'+i,n)+'</button>').join('')+'</div>'+
'<div class="focus-grid"><div class="mini"><img src="images/guide.webp" alt="新版首页位置示意" loading="lazy">'+walk.map((item,i)=>'<button aria-label="查看'+item[0]+'" data-step="'+i+'" style="top:'+item[6]+'%;height:'+(item[7]-item[6])+'%" aria-pressed="'+(i===0)+'"></button>').join('')+'</div>'+
'<div class="frames">'+walk.map(([n,title,pic,caption,desc,choice,from,to,link,linkName],i)=>'<div id="walk-'+i+'" class="walkshow" '+(i?'hidden':'')+'><figure>'+shot(pic,caption)+field('walk-cap'+i,caption,'figcaption')+'</figure><div class="walkcopy">'+field('walk-h'+i,title,'h4')+field('walk-main'+i,desc,'p')+field('walk-why'+i,choice,'p')+moreImage(link,linkName)+'</div></div>').join('')+'</div></div></div>';
html+='<div id="scope">'+label('range','哪些是新增，哪些是把原有信息讲清楚','现网与设计稿逐项核对')+compare('scope',scope)+field('scope-footnote','“新增”限于本次可核对的页面结构。设计稿展示预期体验，具体功能和运营结果以上线验证为准。','small')+'</div>';
const ala='https://www.alaprestamo.com/';
const helpUrl=ala+'article/estoy-al-corriente-por-que-recibo-mensajes-de-cobranza';
const changes=[
['apply','借款决策','把四步写成三步，给最后的确认留出位置','现网把下载和注册分开讲。新版把这两个动作合在第一步，第二步完成资料与身份核验，第三步核对获批方案、总成本和还款日期。页面少了一步，业务流程是否缩短仍需产品验证。','官网首屏保留额度和商店下载。借鉴 Credmex 的参数表达，ALA 还要让用户看懂每期何时还、还多少。','oldsteps.jpg','申请流程分成四步','m06.jpg','核对方案后再确认',ala,'查看现网首页',[['oldsteps4.jpg','现网第四步'],['ala.jpg','现网首屏'],['m01.jpg','新版首屏'],['m04.jpg','到账与额度'],['m05.jpg','还款与客服']]],
['trust','品牌核验','用户看到 ALA，也能查到背后的运营公司','现网安全说明和公司介绍已提供主体信息。新稿把 Quantum Wealth Solutions、登记信息与 SIPRES 查询入口并排放在首页，用户可以复制公司名称，再到登记系统核对。','借鉴 Duxi 对机构职责的拆解。把登记查询、技术保护、媒体报道、用户体验分开说明，避免用媒体报道或用户好评代替公司核验。','oldtrust.jpg','安全与公司信息已有出处','m07.jpg','查询入口和登记资料放在一起',ala+'channel/loan_protection','查看安全说明',[['thumb-07.jpg','科技与安全','page-07.jpg'],['m08.jpg','媒体报道'],['m10.jpg','用户评价'],['m13.png','页尾信息']]],
['support','自助服务','还了款，余额没变，用户该从哪里查起','首页可见提前还款等常见问题。站内另有“按时还款为何仍收到催款消息”的相关文章，说明系统更新和凭证问题。新版帮助中心把“我已付款，为什么余额没变”放在高频问题首位，下方可联系 WhatsApp。','Tala 的答案拆分了等待、核对和提交凭证三个动作。ALA 新稿已展示入口，仍需客服确认各渠道的入账时间、异常判断与联系办法。现网帮助中心完整目录未核实。','oldhelp.jpg','首页提前还款答疑与帮助入口','help.jpg','用户可以从自己的问题出发',helpUrl,'查看相关答疑',[['tala-detail.jpg','Tala 处理指引'],['m11.png','首页常见问题'],['thumb-08.jpg','帮助中心全页','page-08.jpg']]],
['content','持续运营','新闻记录公司动态，博客回答借款问题','关于我们解释谁在经营 ALA。新闻中心记录公司的具体行动，博客围绕借款、还款和防诈提供常用知识。列表帮助选择主题，详情页让用户可以分享和回查。','Nu 用可反复访问的权益维持联系。ALA 可以先从重复出现的客服问题选题，每次规则调整时同步检查相关文章，再逐步增加新闻更新频率。','oldblognav.jpg','现网导航已提供博客入口','thumb-04.jpg','独立新闻频道承接公司动态',ala,'查看现网入口',[['oldblog.jpg','现网推荐文章'],['thumb-02.jpg','关于我们','page-02.jpg'],['m09.jpg','博客列表'],['thumb-05.jpg','博客详情','page-05.jpg'],['thumb-06.jpg','新闻详情','page-06.jpg']]]
];
for(const [i,[key,group,title,desc,thought,old,before,now,after,url,link,more]] of changes.entries()){
html+='<article id="'+key+'" class="change"><div class="row"><b>0'+(i+1)+'　'+field(key+'-group',group)+'</b>'+ext(url,link+' ↗')+'</div>'+field(key+'-title',title,'h3')+'<div class="pair">'+[old,now].map((f,j)=>'<figure><figcaption><b>'+(j?'新版':'现网')+'</b>'+field(key+'-cap'+j,j?after:before)+'</figcaption>'+shot(f,j?after:before)+'</figure>').join('')+'</div><div class="explain">'+field(key+'-desc',desc,'p')+field(key+'-thought',thought,'p')+'</div><div class="more">'+more.map(([f,name,src],j)=>'<button data-src="images/'+(src||f)+'">'+field(key+'-more'+j,name)+' ↗</button>').join('')+'</div></article>'}
const gallery=['首页','关于我们','博客','新闻中心','博客详情','新闻详情','科技与安全','帮助中心'];
html+='<div id="gallery">'+label('gallery-title','首页给出重点，二级页让用户查到细节','点击查看完整设计稿')+'<div class="gallery">'+gallery.map((n,i)=>'<figure>'+shot('thumb-0'+(i+1)+'.jpg',n,'page-0'+(i+1)+'.jpg')+field('page-'+i,n,'figcaption')+field('mission-'+i,['看额度、选下载渠道','了解主体与本地团队','查找借款和还款知识','查公司公告与进展','读懂一项规则或方法','核对事件详情与日期','了解信息如何被保护','自查问题与联系人工'][i],'small')+'</figure>').join('')+'</div></div>';
html+='<div id="launch">'+label('launch-h','先开放可用的服务，再扩充持续更新的栏目','上线建议')+'<div class="launch">'+[['首批','首页与关键入口','优先确认商店跳转、公司登记查询、还款答疑与人工渠道。每条路径都要有可用的落点。'],['随后','公司与安全说明','关于我们、科技与安全页分别说明谁在运营、如何保护信息，涉及资质的原文与法务核对。'],['持续','新闻与博客','指定栏目负责人、首批选题与复核时间。规则变化时同步检查帮助文章，避免多个页面给出不同答案。']].map(([p,n,d],i)=>'<article>'+field('phase-'+i,p,'b')+field('phase-h'+i,n,'h4')+field('phase-p'+i,d,'p')+'</article>').join('')+'</div></div>';
html+='<div id="check">' +label('confirm','上线前还需确认四组信息','设计评审稿 · 待业务核对')+'<div class="checks">'+[
['产品','核对“3 分钟”指审批还是到账，与帮助中心的时间示例统一。确认 4、6、8 期适用范围和每期金额，避免把示例理解为所有人的条件。'],
['法务','复核主体全称、登记信息、各标识的使用范围及 SIPRES 跳转。照录获批原文，区分公司登记、监管职责与品牌授权。'],
['客服','区分全天可留言和人工 9:00–18:00 的服务范围。补齐还款未更新的处理步骤、等待时限、凭证清单和升级渠道。'],
['品牌与运营','核对 4.8 与 4.7 的来源及统计时间、媒体链接与评价授权。清理重复问题、示例文字和商店拼写，确定新闻、博客和帮助文章负责人。']
].map(([n,t],i)=>'<div>'+field('team-'+i,n,'b')+field('action-'+i,t,'p')+'</div>').join('')+'</div>'+
field('end-title','上线后，用三项任务验证改版价值','h3')+field('end','保留申请入口，补足核验与还款求助。上线后分别观察下载入口点击率、受测用户独立完成公司核验的比例、还款答疑后的同问题重复咨询率。先建立可比基线，再判断变化。','p')+'<div class="sources">'+ext(ala,'ALA 现网 ↗')+ext(ala+'channel/about-ala','公司介绍 ↗')+ext(ala+'channel/help-center','帮助中心 ↗')+ext(brands[1][7],'Tala 还款指引 ↗')+'</div></div></section>';
$('#report').innerHTML=html;
for(const btn of $$('[data-look]'))btn.onclick=()=>{
 const full=btn.dataset.look==='long';
 $('#market').classList.toggle('show-long',full);
 for(const b of $$('[data-look]'))b.setAttribute('aria-pressed',String(b===btn));
};
for(const btn of $$('[data-step]'))btn.onclick=e=>{
 if(e.target.closest('[contenteditable]'))return;
 const step=btn.dataset.step;
 for(const b of $$('[data-step]'))b.setAttribute('aria-pressed',String(step===b.dataset.step));
 $$('.walkshow').forEach((f,i)=>f.hidden=String(i)!==step);
};

const toc=[['market','01　竞品官网分析'],['matrix','首页内容对比'],['paths','四条代表路径'],['didi','补充案例 · DiDi'],['ala','02　ALA 官网改版'],['insights','本地用户的顾虑'],['journey','首页五个设计选择'],['scope','改版范围'],...changes.map(c=>[c[0],c[1]]),['gallery','完整设计稿'],['launch','上线顺序建议'],['check','上线前核对']];
$('#toc').innerHTML=toc.map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join('');
$('#toc').onclick=()=>$('#drawer').close();
$('#menu').onclick=()=>$('#drawer').showModal();
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$$('dialog').forEach(d=>{d.onclick=e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()}});
const stage=$('#stage');
$('#report').addEventListener('click',e=>{
let el=e.target.closest('[data-src]');if(!el||e.target.closest('[contenteditable]'))return;
$('#caption').textContent=el.dataset.label||el.querySelector('img')?.alt||el.textContent;
stage.className=el.dataset.src.includes('-long.webp')?'narrow':'';$('#zoom').textContent='放大';$('#stage img').src=el.dataset.src;$('#lightbox').showModal();stage.scrollTo(0,0);
});
$('#zoom').onclick=()=>{$('#zoom').textContent=stage.classList.toggle('large')?'缩小':'放大'};
stage.onclick=()=>$('#zoom').click();
function activeTab(){let a=$('#ala').getBoundingClientRect().top<innerHeight*.32;$$('nav a').forEach((l,i)=>l.classList.toggle('on',i===Number(a)))}
window.addEventListener('scroll',activeTab,{passive:true});activeTab();
if(location.hash&&document.getElementById(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).scrollIntoView();

