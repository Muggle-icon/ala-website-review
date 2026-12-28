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
const ala='https://www.alaprestamo.com/';
const ref={
 company:ala+'article/que-empresa-opera-ala',
 help:ala+'article/estoy-al-corriente-por-que-recibo-mensajes-de-cobranza',
 delay:ala+'article/que-pasa-si-tengo-un-atraso-en-mi-prestamo-ala',
 dates:ala+'article/donde-puedo-ver-mi-fecha-de-pago-y-monto-a-pagar',
 approve:ala+'article/cuanto-tiempo-tarda-la-aprobacion-del-prestamo',
 pay:ala+'article/cuando-llegara-el-prestamo-a-mi-cuenta-bancaria'
};
const scope=[
['用户要找的答案','现网快照','12 月设计稿','改动','对标与判断'],
['最多能借多少','100 至 50,000 比索，两个商店入口','额度与下载保留，人物手里的手机展示应用界面','保留','Baubap 把申请条件和额度放在一起。ALA 也应说明个人额度要经审核。'],
['每期还多少','提到灵活分期，没列逐期账单','日历画出一期账单，申请末步提醒核对总额与日期','补充说明','日历能看到首期，看不到其余各期和总额。建议补一笔完整示例。'],
['由谁运营','公司答疑里写有 Quantum Wealth Solutions','首页增加公司名、登记编号和 SIPRES 查询按钮','入口前移','参考 Duxi，把查公司与举报冒名行为分开。'],
['评价从哪来','下载量、评分和满意度在首屏','数据移到首屏后，新增地图短评和媒体报道区','重新排序','参考 Nu，媒体链接与公司登记分开。评分要写明来源。'],
['已还款，余额没变','催款答疑中已有处理办法','帮助中心把余额问题列在第一项，另设 WhatsApp 入口','换标题与位置','参考 Tala，打开后还要交代何时联系、带什么凭证。'],
['哪里看公司公告','首页已有博客入口和推荐文章','新闻和博客各有列表、详情页','新增新闻模板','Tala 把媒体报道和金融知识分开。ALA 的公告注明生效日期，媒体报道链接原文。']
];
const walk=[
 ['额度与下载','同样的额度，首屏换了什么','额度、应用界面与下载入口','现网把下载量、评分和满意度放在下载按钮下方。新版把这组数字移到下一屏，右侧换成手持 ALA 的手机。','建议把“实际额度以审核结果为准”留在金额旁。手机画面上的最高额容易被当成个人获批结果。',0,1280,'ala.jpg','看现网首屏'],
 ['分期与费用','日历画出了首期，还缺整笔账','4 期示例与客服时间','图里选中 4 期，只显示 6 月 15 日应还 1,338.45 比索。6 期、8 期只露出选项，无法从这一张图算出总还款额。','若要比较不同期限，需补同一笔本金的每期金额、还款日和合计。没有完整账单时，只把这张图作为界面示意。',4740,6180, [1,2860],'看到账与额度'],
 ['登记查询','查登记时要搜公司名','运营主体与登记查询入口','用户记住的是 ALA。登记卡给出 Quantum Wealth Solutions 和复制入口，旁边是前往 SIPRES 的按钮。','用手机从复制名称走到查询结果，再返回原页面。若外部系统不能直达结果，按钮旁要写明检索词。',7772,9129,[1,9190],'看媒体区'],
 ['常见问题','先判断用户在等哪一笔钱','首页问题列表与帮助入口','“借款获批但没收到钱”和“已经还了款但余额没变”分别对应放款和还款。原稿第一问又把审批时长和到账混在一起。','建议首页拆开审批与到账，帮助中心第一项保留还款未更新。三个问题分别指向对应答案。',12552,13734,[8,0],'看帮助中心首屏'],
 ['下载与联系','页尾要同时照顾两类人','第二个下载入口和页尾联系信息','第一次来的人读完介绍，可以从页尾进入商店。已有借款的人更可能需要客服、合同或隐私声明。','下载按钮留在蓝色区域，客服与法律文件留在页脚。上线前核对两处商店链接是否指向同一官方应用。',13734,15115,[1,14694],'看页尾完整信息']
];
const changes=[
 ['apply','申请与还款','申请说明从四步并为三步，最后提醒核对总额',
 '现网分开写下载、注册，第四步说明获批后入账。新版把前两步合并，结尾提醒用户选择期限、核对还款总额和日期。这只能说明页面合并了步骤。真实申请耗时还得看 App 数据。',
 'Baubap 的问答把能借多少、多久还清分开讲。ALA 的日历还可以再往前走一步，用同一笔借款列出每期金额、日期和合计，让读者能核对整笔账。',
 'oldsteps.jpg','前 3 步，第四步见下方',[1,6200,7772],'第 3 步核对方案后再确认',ala,'现网申请步骤',
 [['oldsteps4.jpg','现网第四步'],['ala.jpg','现网首屏'],[[1,0],'新版首屏'],[[1,2860],'到账与额度'],[[1,4740],'还款与客服']]],
 ['trust','公司登记','把 ALA 和登记用的公司名放在一起',
 '现网的安全说明介绍机构，另一篇答疑写了运营公司。新版首页把公司名、登记编号和查询入口放到同一张登记卡附近。',
 '借鉴 Duxi，把“查公司”和“举报冒名”分开。建议让第一次接触 ALA 的人独立完成查询，观察他是否知道要搜索 Quantum Wealth Solutions。',
 'oldtrust.jpg','安全说明提到 CONDUSEF',[1,7772,9129],'公司名和查询入口同屏',ref.company,'现网运营主体答疑',
 [[[7,0],'科技与安全'],[[1,9190],'媒体报道'],[[1,11472],'用户评价'],[[1,14694],'页尾信息']]],
 ['support','还款求助','把“已还款，余额没变”放到帮助中心第一项',
 '现网首页示例讲提前还款。站内已有答疑解释还款后仍收到催款消息的情况。新版把“已还款，余额为什么没变”放在帮助中心首位，读者看到的标题与自己的问题一致。',
 '这张图只展示问题标题。还要确认点开后能否看到等待时间、核对办法和人工联系方式。第一项是排版位置，不能当作咨询量排名。',
 'oldhelp.jpg','首页展示提前还款答疑',[8,0,1030],'帮助中心首项直指余额未更新',ref.help,'现网催款答疑',
 [['tala-detail.jpg','Tala 处理指引'],[[1,12552],'首页常见问题'],[[8,0],'帮助中心全页']]],
 ['content','新闻与博客','新闻发布公司公告，博客解答日常借款问题',
 '现网已有博客。新稿把公司公告放进新闻中心，把“离发薪日还有一周，700 比索怎么花”放进博客。左图是原有导航，右图是新增频道的设计。',
 'Tala 的报道能点到外部原文，Nu 的新闻室能查发布日期。ALA 每条新闻应写清来源和日期，指定更新人。日常预算和防骗文章由博客维护。',
 'oldblognav.jpg','导航里已有博客入口',[4,0,1140],'新闻中心单列公司公告',ala,'现网首页',
 [['oldblog.jpg','现网推荐文章'],[[2,0],'关于我们'],[[3,0],'博客列表'],[[5,0],'博客详情'],[[6,0],'新闻详情']]]
];
const insights=[
 ['申请前','能借多少，不等于最终要还多少','用一笔账看懂利息和费用。'],
 ['核验时','查 ALA 的登记信息要用运营公司名','把复制名称和查询入口放在一起。'],
 ['还款后','余额还没变，下一步该做什么','先查交易状态，再确认何时联系客服。']
];
const judge=[
 ['产品','现网分别写资料无误最快 3 分钟收到审批答复、获批后通常约 3 分钟到账。设计稿的审批问答却写获批后通常 5 分钟到账，插图又写 3 分钟。先拆成两题，再核准时长。',[1,2860],[1,12552],'时钟插图','原稿问答'],
 ['法务','公司卡与页尾对 CNBV 职责的表述范围不同。核对登记名称、编号、查询地址和获批原文。新闻封面和列表的“墨西哥制造”标识语言也不同。',[1,7772],[1,14694],'登记卡','页尾'],
 ['客服','现网卖点写全天客服，页脚和新稿写每天 9:00 至 18:00。帮助中心两行电话相同，页脚却有两个号码。逐个核对渠道、时区、人工服务时段和号码。',[8,3630],[1,14694],'客服渠道','页尾电话'],
 ['品牌与运营','首页两处评分为 4.8 和 4.7，评价区另有“158M opiniones”。核对平台、日期、数量单位和引用授权。同一条新闻的列表标注 2026 年 1 月，正文称 11 月获批，先查发布记录。',[1,1280],[1,11472],'评分区','评价区']
];
const targetAttr=x=>Array.isArray(x)?'data-design="'+x[0]+'" data-y="'+x[1]+'"':'data-src="images/'+x+'"';
const viewButton=(target,t,key,raw=false)=>'<button class="review-link" '+targetAttr(target)+(raw?' data-proof':'')+' data-label="'+escapeText(t)+'">'+(key?field(key,t):t)+' <span aria-hidden="true">↗</span></button>';
const picture=(arr,caption)=>'<button class="shot localized" '+targetAttr(arr)+' aria-label="查看新版'+escapeText(caption)+'">'+artboard(...arr)+'</button>';
// Present each problem and its matching design response on the same line.
const priorities=[
  ['内容','已还款却没更新，首页问答没有直接入口。','站内已有说明，收在“还款后仍收到催款消息”的答疑里。','帮助中心首屏直接列出还款、放款和登录问题。','首项直写“已还款，余额为什么没变”，下面保留人工联系入口。',[8,0],'看帮助中心'],
  ['设计','首屏同时展示申请入口和多组口碑数据。','额度旁同时列下载量、评分和满意度，申请条件要继续往下找。','首屏突出额度和下载，把评分和评价往后放。','下载量和评分移到下一屏，用户评价放在公司登记和媒体报道之后。',[1,0],'看首屏顺序'],
  ['信息披露','写了“灵活分期”，却看不到每期要还多少钱。','分期介绍没用同一笔借款列出各期日期、金额和合计。','新增首期还款日和金额示例，申请步骤提醒核对总额。','尚缺同一笔借款后续各期的日期、金额与合计。仅看首期，无法比较不同期限的总成本。',[1,4740],'看分期示例'],
  ['品牌与公司','想核实 ALA 的登记信息，首页没说该搜哪家公司。','运营公司全称写在公司问答里，和首页的安全说明分开了。','把 ALA、运营公司全称和登记查询入口放在同一处。','用户可复制 Quantum Wealth Solutions 查询登记。媒体报道与评价单列，方便区分信息来源。',[1,7772],'看公司登记']
];
function problemPairs(){
  return '<div id="priorities" class="issue-map"><div class="issue-heading"><h3>'+field('issue-title','现网的四个问题')+'</h3><h3>'+field('response-title','新版做了哪些调整')+'</h3></div>'+
    priorities.map(([theme,a,b,c,d,dest,name],i)=>{
      const line='priority-'+i+'-';
      return '<article class="issue-line"><div class="issue-id"><span>'+ordinal(i)+'</span>'+field(line+'theme',theme,'b')+'</div>'+
        '<div class="issue-side"><small>现网问题</small>'+field(line+'observation',a,'h4')+field(line+'context',b,'p')+'</div>'+
        '<div class="issue-side response"><small>新版调整</small>'+field(line+'change',c,'h4')+field(line+'detail',d,'p')+viewButton(dest,name)+'</div></article>';
    }).join('')+'</div>';
}
const galleryOrder=[1,7,3,5,8,4,6,2];
const pageNotes=[
  [1,'调整顺序','额度和下载优先',['把申请说明从四步并成三步，末步提醒核对总额。','登记查询放在媒体和评价之前，先让用户查公司。'],[1,6200],'看申请三步'],
  [7,'单独成页','数据使用与防骗指引',['把申请评估、个人信息保护、识别诈骗分开讲。','遇到异常时，列出停止转账、联系核验、保留凭证的步骤。'],[7,4960],'看紧急处理'],
  [3,'保留并扩充','围绕真实开销写文章',['现网已有博客。新稿用头条和列表区分推荐与往期文章。','详情页用“发薪前一周，700 比索怎么花”演示预算分配。'],[5,0],'博客详情'],
  [8,'重排问题','常见问题和人工求助',['已还款没更新、获批后没到账、收不到验证码分开问。','答案旁能反馈是否有用，找不到答案可转 WhatsApp。'],[8,2010],'看分类问答'],
  [4,'新增栏目','公司公告和媒体报道',['公司消息有了单独的列表和详情页，日常理财文章留在博客。','以“墨西哥制造”授权稿为例，发布前还要统一日期和标识。'],[6,0],'新闻详情'],
  [2,'补充公司信息','运营公司与本地团队',['把公司名称、墨西哥办公地址和联系方式放在一页。','补充团队生活与招聘，用户能看到品牌背后由谁提供服务。'],[2,5990],'看团队与招聘']
];
const demoURL='https://muggle-icon.github.io/ala-official-website-demo/cobranza/';
function collectionExample(){
  return '<article class="ala-topic previous-topic" id="collectionDemo"><div class="topic-name">'+field('collection-name','催收专题','h4')+field('collection-type','前期独立方案','small')+'</div>'+
    field('collection-subject','先核验来电，再处理还款和投诉','h5')+
    '<ul><li>'+field('collection-description','现网已有逾期和投诉文章。专题把查来电、还款困难和投诉材料放在同一页。')+'</li>'+
    '<li>'+field('collection-example','“已经还钱还收到催款”单独列出，用户可从目录直接找到核对办法。')+'</li></ul>'+
    '<a href="'+demoURL+'" target="_blank" rel="noreferrer" class="demo-sample" aria-label="打开前期催收专题西语演示">'+
    '<div class="demo-intro"><div><b class="demo-zh">催收、逾期与还款帮助</b><b class="demo-es" lang="es-MX">Cobranza, pagos atrasados y soluciones</b></div><img width="768" height="576" src="images/collection-hero.webp" alt=""></div>'+
    '<div class="demo-body"><b class="demo-zh">核实联系你的人</b><b class="demo-es" lang="es-MX">Verifica un contacto de cobranza</b>'+
    '<span class="demo-zh">收到来电或消息，付款前请先通过 ALA 官方渠道核验对方身份。</span><span class="demo-es" lang="es-MX">Si recibes una llamada o un mensaje, verifica quién te contactó por un canal oficial de ALA antes de hacer un pago.</span></div></a>'+
    '<div class="page-extra">'+ext(demoURL,'专题演示（西语）↗')+ext(ref.delay,'现网逾期答疑 ↗')+'</div></article>';
}
function designColumn([id,kind,task,points,dest,link]){
  const name=pages[id-1][0],article=[5,6].includes(dest[0]),key='page-note-'+id+'-';
  return '<article class="ala-topic" id="design-'+id+'"><div class="topic-name">'+field('page-'+(id-1),name,'h4')+field(key+'kind',kind,'small')+'</div>'+
    field('mission-'+(id-1),task,'h5')+'<ul>'+points.map((txt,i)=>'<li>'+field(key+i,txt)+'</li>').join('')+'</ul>'+
    picture([id,0,Math.min(pages[id-1][1],3940)],name)+
    '<div class="page-extra">'+viewButton([id,0],'整页设计稿')+
    viewButton(dest,link,article?'page-'+(dest[0]-1):null)+'</div>'+
    (article?field('mission-'+(dest[0]-1),id===3?'详情示例 · 一周预算':'详情示例 · 授权公告','small'):'')+'</article>';
}
function galleryOverview(){
  return '<div id="gallery">'+label('gallery-title','七类页面及主要改动','本轮 8 张设计稿含两张文章详情，催收沿用前期专题')+
    '<div class="ala-pages">'+pageNotes.slice(0,4).map(designColumn).join('')+'</div>'+
    '<div class="ala-pages extra-pages">'+pageNotes.slice(4).map(designColumn).join('')+collectionExample()+'</div>'+
    '<small class="gallery-note">'+field('gallery-note','催收专题展示前期方案节选，可打开西语演示。它与本轮设计稿分开交付，实际发布状态待核。')+'</small></div>';
}
let html=renderMarket();
html+='<section id="ala">'+chapter('02','ALA 官网改版','现网快照与设计稿　 /　 2026.12.28')+
 field('ala-head','ALA 官网改版，补齐借款前后的关键信息','h2')+
 field('ala-lead','新版保留额度和下载入口，把公司登记前移，单列还款异常。当前设计仍缺一笔完整的分期账单示例。','p')+
 problemPairs()+
 '<div class="langbar"><div><b>新版设计稿</b><small>中西文为评审建议，原稿保留原文</small></div>'+langButtons()+'</div>'+
 galleryOverview()+
 '<details id="appendix"><summary>查看现网对照、上线核对项与验证方法</summary><div class="ala-shortcuts"><a href="#scope">对照现网和新版 ↓</a><a href="#journey">逐段看首页 ↓</a><a href="#check">上线前待核对 ↓</a></div><div id="scope">'+label('range','从六个用户问题看新旧差别','点击问题定位到对应画面')+
 compare('scope',scope).replace(/<th><span data-key="scope-([1-6])-0">([^<]*)<\/span><\/th>/g,(_,i,t)=>'<th><a '+(i<=2?'data-walk-link="'+(i-1)+'" ':'')+'href="#'+['journey','journey','trust','trust','support','content'][i-1]+'">'+field('scope-'+i+'-0',t)+' ↓</a></th>')+
 field('scope-footnote','现网栏只记录本次核对到的内容。右栏描述设计稿，尚未验证按钮是否接通、用户是否找得到。','small')+'</div>';
html+='<div id="insights"><div class="insights">'+insights.map(([a,b,c],i)=>'<article>'+field('insight-k'+i,a,'b')+field('insight-h'+i,b,'h4')+field('insight-p'+i,c,'p')+'</article>').join('')+'</div>'+
 field('research-base','5 月本地访谈中，有人提到借款条件看不清，也有人质疑评价的真实性。上面三项是结合访谈和页面提出的评审问题，先后顺序不代表用户需求占比。','small')+'</div>';

html+='<div id="journey"><div class="journey-head">'+field('walk-title','沿着首页，查看五处关键改动','h3')+viewButton([1,0],'查看完整首页')+'</div>'+
 '<div class="waypoints" role="group" aria-label="选择首页区域">'+walk.map(([n],i)=>'<button aria-pressed="'+(i===0)+'" aria-controls="walk-'+i+'" data-step="'+i+'"><span>0'+(i+1)+'</span>'+field('walk-tab'+i,n)+'</button>').join('')+'</div>'+
 '<div class="frames">'+walk.map(([n,title,cap,desc,choice,from,to,link,name],i)=>'<div id="walk-'+i+'" class="walkshow" '+(i?'hidden':'')+'><figure>'+picture([1,from,to],cap)+field('walk-cap'+i,cap,'figcaption')+'</figure><div class="walkcopy">'+field('walk-h'+i,title,'h4')+field('walk-main'+i,desc,'p')+field('walk-why'+i,choice,'p')+viewButton(link,name)+'</div></div>').join('')+'</div></div>';
const caseStudy='<div class="case-study">'+field('payment-title','已经还了款，下一步该查什么','h4')+
 [['Tala 帮助文章','超过 24 小时仍未显示，文章提醒不要重复付款。准备交易号、金额和时间，再通过表单或邮件联系。',marketProfiles.find(p=>p.key==='tala').proof[3],'查看 Tala 原文'],
 ['ALA 已有答疑','催款答疑写明通常约 2 小时更新。超过 24 小时未收到确认，或已入账仍收到催款通知，可提交凭证联系核查。',ref.help,'查看 ALA 原文'],
 ['ALA 新版建议','把现有答疑改成用户会搜的问题。先提醒核实状态、避免重复付款，再说明何时找客服。各渠道时限由支付和客服共同确认。',ref.delay,'查看防重复付款说明']].map(([a,b,url,n],i)=>'<div>'+field('payment-h'+i,a,'b')+field('payment-p'+i,b,'p')+ext(url,n+' ↗')+'</div>').join('')+'</div>';
for(const [i,[key,group,title,desc,thought,old,before,now,after,url,link,more]] of changes.entries()){
 html+='<article id="'+key+'" class="change"><div class="row"><b>0'+(i+1)+'　'+field(key+'-group',group)+'</b>'+ext(url,link+' ↗')+'</div>'+field(key+'-title',title,'h3')+
 '<div class="pair">'+[old,now].map((f,j)=>'<figure><figcaption><b>'+(j?'新版':'现网')+'</b>'+field(key+'-cap'+j,j?after:before)+'</figcaption>'+(j?picture(now,after):shot(old,before))+'</figure>').join('')+
 '</div><div class="explain"><div><b>页面变化</b>'+field(key+'-desc',desc,'p')+'</div><div><b>评审建议</b>'+field(key+'-thought',thought,'p')+'</div></div><div class="more">'+more.map(([f,name],j)=>viewButton(f,name,key+'-more'+j)).join('')+'</div>'+(key==='support'?caseStudy:key==='apply'?'<div class="case-links">'+ext('https://www.baubap.com/preguntas-frecuentes','Baubap 额度与期限问答 ↗')+ext(ref.dates,'ALA 现网还款计划说明 ↗')+'</div>':'')+'</article>';
}
html+='<div id="check">'+label('confirm','发布前，先核对这四组信息','点击图名核对未经修改的原稿')+'<div class="checks">'+judge.map(([n,t,a,b,x,y],i)=>'<div>'+field('team-'+i,n,'b')+field('action-'+i,t,'p')+'<div>'+viewButton(a,x,null,true)+viewButton(b,y,null,true)+'</div></div>').join('')+'</div>'+
 '<div class="sources">'+ext(ref.approve,'审批时间 ↗')+ext(ref.pay,'放款到账 ↗')+ext(ref.dates,'还款计划 ↗')+viewButton([4,0],'新闻列表',null,true)+viewButton([6,0],'新闻详情',null,true)+'</div></div>';
html+='<div id="launch">'+label('launch-h','首页先上线，前提是点进去能办完事','建议发布顺序')+'<div class="launch">'+[
 ['首批','下载、查登记、找客服','用两种手机逐个测试商店、SIPRES 和客服入口。没有落地页的按钮先隐藏。还款未更新可先接到核对过的现网文章。'],
 ['核对后','公司和安全说明','法务确认登记与标识原文，技术团队复核安全能力。变更公司资料或客服电话时，首页、帮助中心、页脚一起更新。'],
 ['有人维护后','新闻与博客','新闻逐条核实发布日期与原文。博客从客服常见问题选题，规则有变化时，由对应业务负责人复查旧文章。']
 ].map(([p,n,d],i)=>'<article>'+field('phase-'+i,p,'b')+field('phase-h'+i,n,'h4')+field('phase-p'+i,d,'p')+'</article>').join('')+'</div></div>'+
 '<div id="measure">'+field('end-title','改版是否有用，先看用户能不能独立完成任务','h3')+
 field('end','补齐账单示例后，请新用户说出总额和首期还款日，再独立查到运营公司。让老用户找出还款未更新时的下一步。新旧版使用同一组任务，记录完成率和卡住的位置。','p')+
 field('measure-limit','下载点击还要按设备和流量来源分开看。投放活动会改变来访人群，单看点击量无法判断改版效果。','p')+
 '<div class="sources">'+ext(ala,'ALA 现网 ↗')+ext(ref.company,'运营主体 ↗')+ext(ref.help,'还款答疑 ↗')+ext(marketProfiles.find(p=>p.key==='tala').proof[3],'Tala 还款指引 ↗')+'</div></div></details>'+renderDesignViewer()+'</section>';
$('#report').innerHTML=html;
