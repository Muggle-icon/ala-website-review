'use strict';
// The four slices of the original 1920 px artwork share the 820 px coordinate system.
// Erase only the lettering. Keep the real store badges, figures, illustrations and icons.
function homeWords({text,erase}){
 const blue='#173cff', bold={weight:730,lh:1.15}, center={align:'center'};
 const muted={color:'#646875'}, white={color:'#fff',mode:'light'}, link={color:blue};
 const slice=i=>(x,y,...rest)=>text(x,i*1665.625+y,...rest);
 const a=slice(0),b=slice(1),c=slice(2),d=slice(3);
 const chip=(put,x,y,label='下载应用',w=66)=>put(x,y,w,16,label,8.7,{...center,weight:600});

 // Front cover and rating map.
 a(84,131,122,17,'受 CONDUSEF 监管',10);
 a(67,155,372,83,'灵活借款\n随时按需申请',38,{...bold,lh:1.05});
 a(66,243,347,45,'100 至 50,000 比索',36,{...bold,color:blue});
 a(66,291,228,16,'无需担保人，无需证明文件，手续简单',9.5,muted);
 a(207,624,404,53,'用户对 *ALA* 的信任|',37,{...bold,...center});
 a(380,738,61,16,'下载量',8.8,{...center,...muted});
 a(538,738,73,16,'满意度',8.8,{...center,...muted});
 a(241,834,135,25,'一开始就知道总共要还多少钱，这点我很喜欢。',8.8,{...white,weight:500});
 a(443,962,137,25,'利率对我来说有点高，但确实解了燃眉之急。',8.8,{...white,weight:500});
 a(335,1028,131,25,'钱到账的时候，刚好赶上交房租。',8.8,{...white,weight:500});
 a(161,1290,507,58,'选择 *ALA* 的四个理由|',37,{...bold,...center});

 // Product features. Labels within metal objects exclude bevels and shadows.
 a(443,1496,310,27,'几分钟内收到借款',19,bold);
 a(443,1524,309,50,'申请获批后，借款可在几分钟内到账。实际到账时间取决于你的银行。',11.8,muted);
 chip(a,451,1589);
 a(151,1604,213,24,'借款已到账，用时 *3 分钟*',16.6,{...bold,...center});
 b(67,144,302,30,'只借你需要的金额',19,bold);
 b(67,175,309,34,'可申请 100 至 50,000 墨西哥比索。了解你的额度后，再选择要借多少。',11.8,muted);
 chip(b,75,224);
 b(443,444,308,31,'选择适合你的还款方式',19,bold);
 b(443,476,309,45,'比较可选期限，查看每个还款日应付的金额，选择最适合自己预算的方案。',11.8,muted);
 chip(b,451,539);
 b(108,423,63,18,'2026 年 6 月',10.3,{weight:600});
 [233,281,328].forEach((x,i)=>b(x,425,39,12,[4,6,8][i]+' 期',8.4,{...center,weight:650,...(i?{}:white)}));
 b(277,461,73,19,'第 1 期 / 共 4 期',10,{...white,weight:600});
 b(252,516,88,18,'6 月 15 日到期',10.4,white);
 b(67,747,304,52,'周末也可以\n随时联系我们',19.5,{...bold,lh:1.2});
 b(67,801,308,35,'对申请或还款有疑问？我们的团队每天 9:00 至 18:00 为你服务。',11.8,muted);
 chip(b,75,851);
 b(493,711,110,24,'ALA 客服',15.6,bold);
 b(528,753,159,50,'周日也有\n客服吗？',20,{...bold,...white,lh:1.02});
 b(441,823,180,45,'有的，每天\n*9:00 至 18:00*。',19,{...bold,lh:1.04});
 b(110,1052,607,59,'申请借款只需 *3 步*|',38,{...bold,...center});
 b(198,1355,87,14,'我们是合法的 SOFOM 机构',5.9,center);
 b(217,1387,49,16,'立即查看',7.3,{...center,...white});
 [
   [1220,'下载 ALA 并注册','从 Google Play 或 App Store 安装应用。输入手机号码，再输入短信验证码完成验证。'],
   [1338,'填写申请资料','填写个人资料，使用有效的 INE 选民证验证身份，确认银行账户在本人名下，然后提交申请。'],
   [1456,'核对借款方案并确认','申请获批后，选择金额和期限。确认前，请核对总成本和每个还款日。']
 ].forEach(([y,title,description],i)=>{
   b(477,y,277,28,title,18.7,{...bold,...(i?{}:link)});
   b(477,y+30,278,27,description,9.2,{color:'#4d5159'});
 });
 chip(b,485,1294,'下载 ALA',62);
 b(580,1294,51,16,'查看申请条件',7.7,link);

 // Registration. Keep the registered entity, original key, institution marks and arrows.
 c(66,31,351,94,'核实 ALA 在墨西哥\n的登记信息|',36,{...white,...bold});
 c(66,134,351,29,'ALA 由 Quantum Wealth Solutions 运营。请在 CONDUSEF 的 SIPRES 系统中核对公司名称和登记编号。',8.9,white);
 c(76,184,81,16,'查询 SIPRES',8.6,{...center,...link,weight:600});
 c(682,55,47,15,'复制名称',7.4,{...center,...link});
 c(492,145,143,17,'SIPRES 登记编号',9.1,muted);
 [
   [78,'','ALA 由 Quantum Wealth Solutions 运营，该公司已在 CONDUSEF 的 SIPRES 系统登记。','查询 SIPRES',56],
   [218,'','墨西哥金融消费者保护委员会（CONDUSEF）的金融服务提供商登记系统。','',0],
   [360,'CNBV 的监管范围','CNBV 的监管仅限于反洗钱和防范恐怖融资。','了解 CNBV',54],
   [497,'费用与投诉','在金融机构信息局比较各家机构的费用、投诉及处罚记录。','查询记录',48],
   [635,'墨西哥制造','2026 年，墨西哥经济部授予 ALA “墨西哥制造”标识。','了解 ALA',39]
 ].forEach(([x,title,desc,more,w])=>{
    if(title)c(x-1,323,109,15,title,8.7,bold);
    c(x-1,339,111,34,desc,6.8,{color:'#424858'});
    if(more)c(x-1,376,w,13,more,6.8,link);
 });
 [98,508].forEach((x,i)=>{
   c(x,476,243,18,'有人以 ALA 的名义联系你吗？',10.5,bold);
   c(x,495,243,26,i?'ALA 绝不会要求你向个人账户转账。如果收到可疑消息，请联系我们。':'我们使用你的资料核验身份并评估申请。请查阅隐私声明，了解你享有的权利。',9,{color:'#454953'});
   c(x,525,i?56:88,15,i?'联系 ALA':'阅读隐私声明',8.1,link);
 });

 // News and blog. The next article is partially visible in the original carousel.
 c(63,635,365,55,'媒体眼中的 *ALA*|',38,bold);
 c(87,761,280,89,'墨西哥金融科技公司 ALA Préstamos 以自动化技术重新定义小额信贷体验',16,{...white,lh:1.33});
 c(677,765,143,67,'Quantum 子公司以数字优先的方式推动普惠金融…',15.4,white);
 [87,677].forEach(x=>c(x,938,93,17,'2026 年 1 月 15 日',8.5,{...white,color:'#cbd6ef'}));
 chip(c,396,1016,'查看更多',37);
 c(66,1115,440,56,'探索 *ALA 博客*|',37,bold);
 [[74,47,'全部 (24)'],[145,87,'日常预算 (12)'],[261,88,'金融教育 (8)'],[379,134,'安全与防诈 (6)'],[541,47,'活动 (4)']].forEach(([x,w,t],i)=>{
   c(x,1190,w,14,t,7.9,{...center,...(i?link:white)});
 });
 [
  ['日常预算','怎样让 700 比索撑到下个发薪日？','安排餐费、交通费和其他意外开支的实用建议。'],
  ['金融教育','两笔贷款利率相同，为什么总费用不同？','利息和手续费都会影响你最终要还的总金额。'],
  ['金融教育','错过还款日后，该怎么办？','查看最新的应还余额，了解可能产生的逾期费用。']
 ].forEach(([tag,title,desc],i)=>{
   const x=77+231*i;
   c(x,1367,197,15,tag,7.7,{...link,weight:600});
   c(x,1383,201,28,title,10.4,bold);
   c(x,1412,201,25,desc,9.1,{color:'#525566'});
   c(x,1441,39,17,'阅读全文',8.7,link);
   c(x+149,1441,49,17,'2026 年 9 月 7 日',6.2,{align:'right',...muted});
 });
 chip(c,385,1492,'查看更多',36);

 // User feedback. Keep every photo, numerical rating and star in the source.
 c(67,1610,356,54,'我们的用户|',37,{...white,...bold});
 d(88,5,172,17,'Google Play 评价摘要',8.6,white);
 d(673,1,64,12,'158M 条评价',7.6,{...white,...center});
 const first='填表很简单，也有时间仔细阅读合同。还款期限很合适。我之前从没在应用上借过钱，总以为要准备很多材料，或者得亲自去办手续。';
 [
   [0,103,'…'+first,'家庭主妇',0,43],
   [139,156,first,'家庭主妇',179,66],
   [332,155,'我从没在应用上借过钱，总以为要准备很多材料，或者得亲自跑一趟。一个周日下午，我下载了 ALA。','首次借款',372,69],
   [525,157,'我有两个孩子，每个月都有学费、餐费和家里的水电费，所以我尽量记下每一笔开销。以前我会把要办的事写在本子上，但有时还是会错过日期。','家庭主妇',563,72],
   [718,102,'第一次还款时，我不太确定该怎么操作，怕出错。我在应用里查了说明，但还有几处没弄明白，于是决定联系客户服务。','出租车司机',758,59]
 ].forEach(([x,w,quote,who,left,width])=>{
   erase(x,4996.875+68,w,151);
   d(x,68,w,151,quote,11.5,{mode:'none',weight:500,lh:1.52,align:'left'});
   d(left,236,width,14,who,8.3,bold);
   d(left,250,width,12,'3 周前',6.7,muted);
 });

 // The three repeated prompts below are intentionally identical in the original.
 d(66,432,269,143,'常见问题\n*解答*|',39,{...bold,lh:1.2});
 chip(d,75,592,'帮助中心',67);
 d(80,707,103,15,'还有疑问？',8.9,bold);
 d(80,723,105,24,'联系我们，获取申请或还款帮助。',7.4,muted);
 d(93,756,81,15,'通过 WhatsApp 联系',7.6,{...link,...center});
 const prompts=['审批需要多久？','借款何时能到我的银行账户？','可以同时申请多笔借款吗？','如何提高借款额度？'];
 [419,557,612,668,724,779].forEach((y,i)=>d(426,y,292,25,prompts[Math.min(i,3)],12.1,bold));
 d(426,447,314,44,'申请获批后，ALA 会立即处理转账，通常 5 分钟内到账，特殊情况可能延迟。请确保银行账户信息准确，以免转账出错。若资料有误，我们会与你联系核实。',7.9,{color:'#535862',lh:1.37});
 d(452,505,21,15,'有用',7.8,{...white,...center});
 d(509,505,23,15,'无用',7.8,{...link,...center});
 d(112,930,598,51,'需要时，打开 ALA|',38,{...white,...bold,...center});
 d(226,985,366,21,'下载应用，查看你可选择的借款方案',11.4,{...white,...center});

 footerWords(text);
}

// The two complete proofs carry the same footer at different heights.
function footerWords(text,offsetY=0){
 const bold={weight:730,lh:1.15};
 const footer=(x,y,w,h,label,size=6.6,style={})=>text(x,6345+y+offsetY,w,h,label,size,{mode:'light',color:'#d0d1d4',...style});
 [[67,'联系我们'],[304,'关于我们'],[554,'法律文件']].forEach(([x,t])=>footer(x,9,113,17,t,10.4,{...bold,color:'#fff'}));
 footer(67,31,184,20,'如需帮助，请拨打客服热线或发送电子邮件。');
 footer(79,55,51,12,'在线客服',6.3);
 ['电话','电子邮箱','服务时间'].forEach((t,i)=>footer(67,79+i*15,55,11,t));
 footer(129,108,122,11,'周一至周日，9:00 至 18:00',6.8,{color:'#fff'});
 footer(67,130,184,30,'请通过邮件说明遇到的问题，并附上电话号码，方便我们向你核实并尽快解决。');
 footer(304,31,54,11,'公司全称');
 footer(304,64,84,12,'公司地址');
 footer(304,116,169,13,'用户服务专门部门（UNE）');
 footer(352,131,76,13,'催收机构',7.1);
 [[31,72,'借款合同'],[45,64,'隐私声明'],[58,101,'使用条款及条件']].forEach(([y,w,t])=>footer(554,y,w,11,t,6.7,{color:'#fff'}));
 footer(554,86,73,15,'关注我们',10.2,{...bold,color:'#fff'});
 footer(67,244,174,32,'墨西哥国家金融服务用户保护委员会（CONDUSEF）是负责提供咨询、推动和保护金融服务用户权益、维护用户在与金融机构交往中合法利益的公共机构。',5.8);
 footer(67,279,159,12,'更多信息请查阅 CONDUSEF 官网。',5.8);
 footer(304,244,168,32,'ALA 已在金融服务提供商登记系统（SIPRES）登记。该登记证明机构获官方认可，并供第三方核实其实际存在及正常运营情况。',5.8);
 footer(304,279,136,12,'可直接在 SIPRES - CONDUSEF 网站查询。',5.8);
 footer(554,243,170,26,'ALA 受墨西哥国家银行和证券委员会（CNBV）监管。该机构与 CONDUSEF 共同监管我们的业务和财务运作。',5.8);
 footer(554,270,176,12,'可在 CNBV 官网核实我们的监管情况。',5.8);
 footer(67,369,171,33,'金融机构信息局汇总 ALA 的合规历史、运营表现和重要动态，让用户了解更多信息。',5.8);
 footer(67,404,163,18,'可前往金融机构信息局网站查询。',5.8);
 footer(304,371,130,19,'2026 年，墨西哥经济部授予我们这一标识。',5.8);
}
