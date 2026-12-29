'use strict';
// Coordinates reference the supplied 820-unit proofs. Do not redraw buttons,
// pictograms, contact identifiers or regions which are already in Chinese.
function pageWords(id,lang,api){
 const {text:t,feature}=api;
 if(id===8)return helpWords(lang,t);
 const white={color:'#fff',mode:'light'},blue={color:'#173cff'},muted={color:'#484c58'};
 const center={align:'center'},bold={weight:700,lh:1.16},head={...bold,...white};

 if(lang==='es'){
   // Most proofs are already Spanish. Translate only the originally Chinese sections.
   if(id===2)aboutSpanish(t);
   if(id===7)t(66,1232,240,22,'Tres reglas contra el fraude',10,{...head});
   return;
 }
 const current={1:0,2:6,3:3,4:4,7:2}[id];
 [[258,26,'首页'],[291,39,'监管信息'],[338,76,'科技与安全'],[422,20,'博客'],[445,37,'新闻中心'],[487,28,'帮助中心'],[521,39,'关于我们']].forEach(([x,w,str],i)=>
   t(x,14,w,12,str,7.6,{...center,...white,weight:current===i?700:450,lh:1.1}));
 function tabs(y,entries){
   entries.forEach(([x,w,label],i)=>t(x,y,w,13,label,8.1,{...center,...(i?blue:white),lh:1.13}));
 }
 function more(y){t(384,y,38,15,'查看更多',8.6,{...center,weight:600})}
 function contact(y){
   const put=(x,dy,...args)=>t(x,y+dy,...args);
   put(66,0,311,130,'客户服务\n*联系方式*|',38,bold);
   put(66,145,287,53,'可以通过 ALA 应用内的在线聊天联系我们。\n服务时间为周一至周日 9:00 至 18:00。',10.4,{lh:1.52});
   put(474,6,148,17,'客服热线',10.6,bold);
   [48,86].forEach(d=>put(475,d,53,12,'复制号码',7.9));
 }
 if(id===1){homeWords(api);return}
 if(id===2){
   // All other text including the entire sky hero, figures and team stories
   // is Chinese or is an address, phone number, URL or other proper name.
   [[108,'客服邮箱'],[281,'客服电话'],[454,'官方网站']].forEach(([x,label])=>t(x,312,105,12,label,7.3,muted));
   t(627,308,108,12,'官方应用',7.4,muted);
   t(627,320,137,23,'可从 ALA 官网或 Google Play 下载。',8.1,{weight:600});
   return;
 }
 if(id===3){
   t(67,110,202,49,'ALA 博客',39,head);
   t(67,166,285,44,'学会打理日常开支，\n更好地了解信贷。',15,white);
   feature();
   t(98,372,170,17,'2026 年 1 月 25 日',8.6,{...white,mode:'none'});
   t(98,394,255,60,'小额贷款如何\n推动普惠金融',26,{...head,mode:'none',lh:1.1});
   t(98,458,282,38,'11 月 13 日，ALA 及其运营公司 Quantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R. 参加了……',8.5,{...white,mode:'none',lh:1.42});
   t(104,521,66,15,'下载应用',8.7,{...bold,...center});
   t(65,629,259,52,'热门*文章*|',38,bold);
   tabs(700,[[75,45,'全部 (24)'],[143,89,'日常预算 (12)'],[254,90,'金融教育 (8)'],[369,136,'安全与防诈 (6)'],[528,46,'活动 (4)']]);
   t(666,700,65,14,'按相关度排序',8,center);
   [
    ['金融教育','怎样在墨西哥申请个人贷款？','申请条件、所需资料和放款流程。'],
    ['安全与防诈','卸载应用后，你的个人数据会怎样？','了解应用权限和可用的隐私设置。'],
    ['安全与防诈','有人让你先交钱再放款？','转账前，先学会识别这些预警信号。'],
    ['日常预算','怎样让 700 比索撑到下个发薪日？','合理安排餐费、交通和其他临时开支。'],
    ['金融教育','利率相同的两笔借款，为什么总成本不同？','利息和手续费都会影响你最后要还的总金额。'],
    ['金融教育','错过还款日该怎么办？','查看最新的应还余额，了解可能产生的逾期费用。']
   ].forEach(([tag,title,desc],i)=>{
     const x=[77,308,538][i%3],y=i<3?878:1126;
     t(x,y,201,15,tag,7.6,{...blue,weight:600});
     t(x,y+15,204,29,title,10.4,bold);
     t(x,y+29+15,204,27,desc,9.2,muted);
     t(x,y+73,40,16,'阅读全文',8.8,blue);
     t(x+149,y+73,49,16,'2026 年 9 月 7 日',6.1,{...muted,align:'right'});
   });
   more(1251);
   return;
 }
 if(id===4){
   t(67,117,314,48,'ALA 新闻中心',38,head);
   t(67,172,231,23,'公司公告与媒体报道',13.6,white);
   t(467,320,119,18,'2026 年 1 月 25 日',10,muted);
   t(466,339,301,130,'ALA 获准使用\n“墨西哥制造”\n标识',26,{...bold,lh:1.24});
   t(467,472,303,57,'2026 年 11 月 10 日，墨西哥经济部批准 ALA 的运营公司 Quantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R. 在广告中使用“墨西哥制造”标识……',10.4,{...muted,lh:1.26});
   t(467,538,65,20,'阅读新闻',10.2,blue);
   t(65,620,315,54,'更多*动态*|',38,bold);
   [
    ['1 月 25 日','ALA 三次到访墨西哥国立自治大学，招募当地人才','11 月 13 日，ALA 及其运营公司 Quantum Wealth Solutions 参加了校园活动……'],
    ['1 月 25 日','用技术让更多人获得信贷服务','报道介绍了数字化评估和逐步建立信用如何帮助信用记录较少或没有信用记录的人获得借款。'],
    ['1 月 23 日','为墨西哥劳动者提供信贷','该介绍强调了在线申请的便利，以及用户在应对突发开支或发薪前资金周转时需要的及时支持。'],
    ['9 月 24 日','提交申请前，先核对个人信息','确认手机号和电子邮箱准确无误。发现错误时，请先更正，再核对更新后的信息。'],
    ['8 月 27 日','客服团队如何提供帮助','求助时，请说明在哪一步遇到问题，并准备好需要核查的通知或账单。']
   ].forEach(([date,title,desc],i)=>{
     const y=[713,853,992,1131,1271][i];
     t(66,y-1,63,31,date+'\n2026',9.5);
     t(332,y+12,419,23,title,10,bold);
     t(332,y+35,419,35,desc,9.4,muted);
     t(332,y+72,i?41:58,16,i?'阅读更多':'阅读新闻',8.3,blue);
   });
   more(1557);
   return;
 }
 if(id===7)securityWords(t,contact);
}

// The new proof uses a six-item navigation bar and includes its own footer.
// Keep the positions in the PNG's native pixels, then use the common type layer.
function helpWords(lang,text){
 const unit=820/1920;
 const put=(x,y,w,h,label,size,style)=>text(x*unit,y*unit,w*unit,h*unit,label,size*unit,style);
 const white={mode:'light',color:'#fff'},blue={color:'#173cff'};
 const center={align:'center'},heading={weight:700,lh:1.14,color:'#1e1f22'};
 put(174,308,696,126,lang==='es'?'Ayuda de ALA':'ALA 帮助中心',94,{...heading,...white});
 if(lang==='es')return;

 [[655,72,'首页'],[733,184,'科技与安全'],[927,60,'博客'],[991,84,'新闻中心'],[1079,78,'帮助中心'],[1161,98,'关于我们']]
   .forEach(([x,w,label],i)=>put(x,24,w,27,label,16,{...white,...center,background:'#173cff',mode:'none',weight:i===4?700:400}));

 put(283,1034,1354,121,'没找到答案？',94,{...heading,...center});
 put(669,1156,582,42,'告诉我们你遇到了什么问题，我们会帮你解决。',24,{...center,color:'#58595c'});
 put(839,1250,242,43,'通过 WhatsApp 咨询',21,{...white,...center,weight:500});

 put(159,1590,969,130,'常见*问题*|',94,heading);
 [[174,97,'关于 ALA'],[322,179,'申请与放款'],[550,240,'还款与再次借款'],[838,133,'使用 App'],[1021,323,'安全与防诈（6）'],[1394,113,'活动（4）']]
   .forEach(([x,w,label],i)=>put(x,1763,w,34,label,18,{...center,...(i===1?white:blue)}));

 const question={weight:600,color:'#000'};
 put(222,1882,1427,51,'贷款审批需要多长时间？',28,question);
 put(222,1940,1481,98,'申请获批后，ALA 会立即安排转账。款项通常会在 5 分钟内到达你的银行账户，特殊情况下可能会延迟。\n请确认银行账户信息准确无误，以免转账出错。如果信息有误，我们会联系你核实。',20,{color:'#1e1f22',lh:1.5});
 put(280,2071,40,34,'有用',18,{...white,...center});
 put(412,2071,53,34,'没用',18,{...blue,...center});
 // Repeated questions and the two phone numbers match the supplied proof.
 ['贷款什么时候能到我的银行账户？','我可以同时申请多笔贷款吗？',...Array(3).fill('怎样提高贷款额度？')]
   .forEach((label,i)=>put(222,2203+i*144,1430,52,label,28,question));

 put(158,3234,550,290,'客户服务\n*渠道*|',94,heading);
 put(158,3564,582,128,'你可以通过 ALA App 内的在线聊天联系我们。\n服务时间为周一至周日 9:00 至 18:00。',24,{lh:1.5,color:'#1e1f22'});
 put(1113,3238,250,46,'客服热线',24,heading);
 for(const y of [3339,3428])put(1114,y,123,31,'复制号码',18,{color:'#1e1f22'});
 footerWords(text,(helpHeight-homeHeight)*unit);
}

function securityWords(t,contact){
 const bold={weight:700,lh:1.16},center={align:'center'},white={color:'#fff',mode:'light'},body={color:'#494d58',lh:1.25};
 const head={...bold,...white};
 t(66,108,270,104,'科技与安全|',40,head);
 [[158,99,'技术'],[258,130,'数据与隐私'],[394,147,'防范诈骗'],[545,122,'紧急求助']].forEach(([x,w,str],i)=>t(x,295,w,24,str,10.6,{...center,color:i?'#373c42':'#173cff',weight:i?400:700}));
 t(124,394,577,60,'借款背后的*技术*|',38,{...bold,...center});
 [
  [128,507,'人工智能评估','模型会分析你的申请和还款能力，帮助确定额度，缩短等待时间。'],
  [507,504,'适合你的额度','可申请 100 至 50,000 墨西哥比索，期限为 61 至 154 天。按时还款后，可选方案可能有所变化。'],
  [128,609,'身份核验','核对你的人脸、INE 选民证的有效性和设备安全性，识别冒用身份的行为。'],
  [507,605,'全天候监测','持续监测申请、放款和还款。每次更新前都会进行安全测试。']
 ].forEach(([x,y,title,desc])=>{
   t(x,y,248,18,title,10.7,bold);
   t(x,y+18,248,36,desc,9.2,body);
 });
 t(137,781,549,54,'银行级*安全保障*|',38,{...center,...bold});
 [[908,'全流程银行级加密'],[997,'公开说明应用权限'],[1039,'实时监测异常操作'],[1078,'保护你的个人数据权利']].forEach(([y,s])=>t(66,y,289,y===997?21:17,s,10.5,bold));
 t(66,926,308,51,'传输中的数据采用 TLS/SSL 加密。你的身份信息、CLABE 银行账户和信用记录等关键数据经加密后存储，并通过访问控制和 AES-256 提供保护。',9,body);
 // This small Chinese heading and the angled phone are already part of the proof.
 t(66,1264,317,91,'防范诈骗的\n三条原则|',38,{...head,lh:1.08});
 t(66,1356,312,47,'ALA 只收集必要数据，不会非法获取隐私信息，也不会威胁或骚扰你的亲友进行催收。遇到这些情况，请向 ALA 举报。',10,{...white,lh:1.35});
 t(87,1441,261,21,'不要提前付费',10.5,head);
 t(87,1462,284,33,'接受借款前，请核对金额、期限、利率和年化总成本（CAT）。不要向个人账户转账，只使用官方应用生成的付款参考号。',8.6,{...white,lh:1.21});
 t(87,1514,264,23,'不要点击可疑链接或打开陌生文件',10.1,head);
 t(87,1554,264,23,'不要透露验证码或密码',10.1,head);
 const b=(x,y,...args)=>t(x,1665.625+y,...args);
 b(65,34,292,96,'ALA *防诈*\n*提醒*|',38,bold);
 b(463,42,274,21,'放款前不收取费用',10.3,bold);
 b(463,64,278,53,'ALA 绝不会要求你在放款前转账。确认借款前，官方应用会显示金额、期限、利率和年化总成本（CAT）。如果有人要求先付款再放款，那就是诈骗。',8.9,body);
 b(463,141,277,21,'认准 ALA 应用和官方渠道',10.4,bold);
 ['下载 ALA 请认准','唯一官网','电子邮箱','客服电话'].forEach((s,i)=>b(463,167+i*13.6,136,12,s,8.8,body));
 b(676,208,8,12,'和',7,center);
 b(463,237,278,53,'付款参考号只会在官方应用中实时生成。ALA 从不发送 APK 文件。不要点击陌生链接，也不要允许安装来源不明的应用。如果装了可疑应用，请立即卸载，使用杀毒软件检查手机并修改密码。',8.8,body);
 b(463,315,278,21,'保护隐私，防范不当催收',10.4,bold);
 b(463,338,278,62,'ALA 遵守墨西哥《私人持有个人数据保护联邦法》（LFPDPPP）及适用的催收规定，只收集必要的数据。我们不会非法获取隐私信息，也不会采取威胁、骚扰亲友等恶意催收手段。',8.9,body);
 b(66,515,347,136,'紧急情况\n安全指南|',39,head);
 b(77,668,290,35,'怀疑遭遇诈骗、发现账户异常，\n或遗失了手机？',10.2,head);
 b(77,714,291,26,'请保持冷静，立即按以下三步减少损失，联系 ALA 官方安全团队。',8.9,white);
 [
  [530,22,'停止联系和转账','停止与可疑人员联系，不要再转账。若已点击可疑链接或透露了密码，请立即修改密码。'],
  [646,39,'通过官方渠道核实并保护账户','通过应用内聊天、官网列出的电话或邮箱联系我们。提供注册手机号，以便核查异常情况或拦截高风险操作。'],
  [768,39,'保留证据并报案','请勿删除聊天记录、电话号码、收款账号和转账凭证。如已发生损失，请尽快向当地警方报案。']
 ].forEach(([y,h,title,desc])=>{
   b(486,y,270,h,title,13.5,head);
   b(486,y+h+1,268,43,desc,9.2,white);
 });
 contact(1665.625+1020);
}

function aboutSpanish(t){
 const b={weight:700,lh:1.16},light={color:'#fff',mode:'light'},center={align:'center'},body={color:'#484c58',lh:1.38};
 t(64,115,345,60,'Sobre ALA',39,{...b,...light});
 [
  [438,423,'Quiénes somos','ALA es una marca de préstamos digitales para el mercado mexicano. Nuestra empresa, Quantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R., presta servicios financieros accesibles y responsables. Nuestro equipo combina producto, ingeniería, gestión de riesgos y atención al cliente. Utilizamos análisis de datos para evaluar la capacidad de pago y proteger a nuestros usuarios.'],
  [66,790,'Nuestra misión','Hacer que los servicios financieros sean sencillos, transparentes y responsables. Usamos la tecnología para ayudar a más personas a cubrir necesidades cotidianas y tomar sus propias decisiones.'],
  [438,1122,'Nuestra visión','Ser una de las marcas de préstamos digitales más confiables de México. Queremos ofrecer alternativas para afrontar los imprevistos económicos en distintas etapas de la vida.']
 ].forEach(([x,y,a,d],i)=>{
   t(x,y,323,56,a,33,b);t(x,y+56,323,i?58:139,d,10.1,body);
 });
 t(150,1435,520,66,'Nuestros *cinco compromisos*|',31,{...b,...center});
 const later=(x,y,...args)=>t(x,y+1665.625,...args);
 [
  ['Transparencia','Costos, tasas y plazos visibles desde antes de solicitar el préstamo.'],
  ['Equidad','Consideramos a cada persona, incluso si no tiene historial crediticio.'],
  ['Accesibilidad','Un proceso digital sencillo y una aprobación ágil.'],
  ['Responsabilidad','Evaluamos tu capacidad de pago y te ofrecemos un monto adecuado.'],
  ['Acompañamiento','Te apoyamos desde la solicitud y durante el pago para cuidar tus finanzas.']
 ].forEach(([a,d],i)=>{later(211,-98+i*105.8,433,23,a,13,b);later(211,-75+i*105.8,433,18,d,8.5,body)});
 [['Calificación en Google Play',''],['Días con usuarios de México','787 días'],['Personas atendidas','1.5 millones+'],['Reseñas de cinco estrellas','120 mil+'],['Satisfacción con la atención',''],['Monto máximo del préstamo','']].forEach(([a,d],i)=>{
   const x=[84,312,542][i%3],y=i<3?565:724;
   later(x,y,193,27,a,10,{...light,...center,...b});
   if(d)later(x,y+39,193,43,d,24,{...light,...center,...b});
 });
 later(212,939,396,66,'La vida en ALA',36,{...center,...b});
 ['Unidos por una idea','Trabajamos para ti','Crecemos con confianza','Más allá del trabajo'].forEach((s,i)=>later(67,[1067,1157,1206,1256][i],277,27,s,14,b));
 later(66,1095,320,38,'En ALA trabajamos con personas de distintas profesiones y trayectorias. Aprendemos de las perspectivas de los demás y avanzamos juntos.',8.8,body);
 later(232,1409,355,54,'Únete a ALA',36,{...center,...b});
 later(241,1465,341,20,'Mejoremos juntos los servicios financieros',10,{...center,...b});
 const end=(x,y,...args)=>t(x,y+3331.25,...args);
 end(87,31,645,56,'Buscamos personas que compartan nuestra convicción de que la tecnología puede mejorar la vida diaria. Trabajarás con colegas de distintas culturas y especialidades para resolver retos reales. Si quieres desarrollar tu experiencia en tecnología financiera, te invitamos a unirte a ALA.',8.8,light);
 [['Trabajo con propósito','Mejora la vida diaria con tu talento.'],['Equipo diverso','Amplía tu perspectiva con colegas de distintos ámbitos.'],['Aprendizaje continuo','Aprende en proyectos reales y explora nuevas oportunidades.'],['Espacio para nuevas ideas','Comparte propuestas y encuentra nuevas formas de hacer las cosas.']].forEach(([h,d],i)=>{
   const x=i%2?436:87,y=i<2?197:354;
   end(x,y,301,27,h,14,b);end(x,y+28,301,43,d,9.7,body);
 });
 end(304,470,88,17,'Envía tu CV a',8.2,body);
 end(350,494,110,18,'Vacantes en LinkedIn',8.3,{color:'#173cff'});
}
