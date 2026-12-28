'use strict';
// The original artwork remains untouched. Coordinates use a common 820-unit grid.
const pages = [
 ['首页',16004,[[0,'额度与下载'],[1280,'评分与用户短评'],[2860,'到账与额度'],[4740,'分期与客服'],[6200,'申请三步'],[7772,'公司登记'],[9190,'媒体报道'],[10342,'博客精选'],[11472,'用户评价'],[12552,'常见问题'],[13734,'下载入口'],[14694,'页尾']]],
 ['关于我们',9207,[[0,'联系信息'],[875,'公司、使命与愿景'],[3210,'五项承诺'],[5035,'数据'],[5990,'团队生活'],[7120,'招聘']]],
 ['博客',3024,[[0,'推荐文章'],[1430,'文章列表']]],
 ['新闻中心',3760,[[0,'头条'],[1400,'新闻列表']]],
 ['博客详情',2119,[[0,'文章封面'],[825,'正文与预算示例']]],
 ['新闻详情',1706,[[0,'报道封面'],[825,'授权说明']]],
 ['科技与安全',7000,[[0,'概览'],[800,'技术应用'],[1720,'数据保护'],[2800,'防诈提醒'],[3880,'渠道识别'],[4960,'紧急处理'],[6050,'联系方式']]],
 ['帮助中心',4556,[[0,'还款、放款与登录'],[930,'人工联系'],[2010,'按主题找答案'],[3630,'客服渠道']]]
];
const copyLayers = new Map();
const pageImage=id=>'images/page-0'+id+'.jpg';
function registerCopy(id,build) {
 const boxes=[];
 function box(x,y,w,h,zh,es,size,style={}){boxes.push({x,y,w,h,zh,es,size,style})}
 const navs=['首页','登记信息','科技与安全','博客','新闻中心','帮助中心','关于我们'];
 const names=['Inicio','Regulación','Tecnología y seguridad','Blog','Noticias','Ayuda','Sobre ALA'];
 const active=[0,6,3,4,3,4,2,5][id-1];
 const widths=[39,59,109,39,56,58,64];
 let x=198;
 widths.forEach((width,i)=>{
   box(x,2,width+.3,39,navs[i]+(i===active?' •':''),names[i]+(i===active?' •':''),9,
   {weight:i===active?750:450,bg:'#173cff',align:'center',color:'#fff',esSize:8.2});
   x+=width;
 });
 build({box});
 copyLayers.set(id,boxes);
}
registerCopy(1,({box})=>{
 const ink='#141921', blue='#173cff', white='#fff', pale='#f5f7fa', gray='#455167';
 const strong={weight:730,lh:1.21},mid={align:'center'},light={color:white},btn={...mid,color:blue,bg:pale,radius:16,weight:650};
 const title=(y,h,zh,es,size=34,opts={})=>box(45,y,730,h,zh,es,size,{...strong,...mid,...opts});
 const paragraph=(x,y,w,h,z,e,size=12,s={})=>box(x,y,w,h,z,e,size,{color:gray,...s});
 const chip=(x,y,z='下载 ALA  →',e='Descargar ALA  →')=>{box(x-4,y-11,107,55,'','',8);box(x,y,99,30,z,e,10,{...btn,esSize:9})};
 // Header band and original device mockup are separate from the copy.
 const hero='linear-gradient(109deg,#e2ebfe,#d2e0fc 74%,#c9dafe)';
 box(0,44,440,414,'','',8,{bg:hero});
 const heroStyle={bg:'transparent',...strong};
 box(68,117,352,28,'个人借款  /  墨西哥','Préstamos personales en México',12,{color:'#1739ad',weight:560,bg:'transparent'});
 box(68,153,365,81,'先看额度，\n再决定借多少','Revisa tu límite y\nelige cuánto pedir',35,{...heroStyle,esSize:34,lh:1.1});
 box(68,235,370,55,'100 至 50,000 比索','De $100 a $50,000 MXN',34,{...heroStyle,color:blue,esSize:29});
 paragraph(68,291,350,39,'下载 ALA 查看可借额度。实际金额以审核结果为准。','Consulta tu límite en la app. El monto depende de la evaluación de tu solicitud.',11.2,{bg:'transparent',esSize:10.6});
 const stores=y=>['Google Play','App Store'].forEach((t,i)=>box((y>800?314:68)+i*104,y,96,29,t,t,10,{...mid,bg:y>800?white:blue,color:y>800?ink:white,radius:19,weight:650}));
 stores(340);
 title(612,76,'用户如何评价 ALA','ALA en cifras',35);
 box(171,699,481,61,'应用评分  4.8      /      下载量  100 万+      /      满意度  96%','Calificación  4.8      /      Descargas  1,000,000+      /      Satisfacción  96%',14.6,{...mid,weight:720,esSize:12.2});
 box(220,760,380,23,'设计稿示例 · 统计来源及日期待核','Cifras del diseño. Fuente y fecha por confirmar.',9.4,{...mid,color:gray});
 [[232,829,'一开始就知道总共要还多少钱，这点很好。','Desde el inicio supe cuánto iba a pagar en total.'],[434,955,'利率对我来说有点高，但确实解了燃眉之急。','La tasa me pareció algo alta, pero salí del apuro.'],[325,1021,'钱到账时刚好赶上交房租。','Me llegó justo a tiempo para pagar la renta.']].forEach(([x,y,z,e])=>box(x,y,153,40,z,e,9.5,{bg:'linear-gradient(125deg,#1535bc,#193eff)',...light,radius:9,pad:9,esSize:8.6}));
 title(1278,76,'借款前，先看这四件事','Antes de solicitar tu préstamo');
 const section=(x,y,z,e,a,b,hh=40,extra=0)=>{
   const w=x>300?323:315;
   box(x,y,w,hh,z,e,21,{...strong,esSize:18.8});
   paragraph(x,y+hh,w,51+extra,a,b,12.1,{esSize:11.6});
   chip(x,y+hh+59+extra);
 };
 section(444,1486,'获批后，钱何时到账','Depósito después de la aprobación','申请获批后，ALA 会发起转账。实际到账时间取决于收款银行的处理进度。','Si se aprueba tu solicitud, ALA inicia la transferencia. El tiempo de depósito depende de tu banco.');
 box(109,1595,259,42,'放款到账提醒','Aviso de depósito',17,{...mid,...strong,bg:'linear-gradient(170deg,#f4f7ff,#dbe6ff)',radius:17,color:'#1432aa'});
 const b=(x,y,w,h,z,e,s,o)=>box(x,1665.625+y,w,h,z,e,s,o);
 section(68,1665.625+134,'在可借额度内选金额','Elige cuánto pedir','先查看审核通过的额度，再按实际需要选择借款金额。','Consulta tu límite aprobado y elige solo la cantidad que necesitas.');
 section(444,1665.625+438,'比较每期还款日和金额','Compara los plazos','选择可用期数，逐期核对还款日和金额。确认前，再看一眼总共要还多少。','Compara cuánto pagarías en cada fecha y revisa el total antes de confirmar.');
 section(68,1665.625+745,'周末也可以联系客服','Atención en fin de semana','申请或还款遇到问题，可每天 9:00 至 18:00 联系客服。','Si tienes dudas sobre tu solicitud o tus pagos, te atendemos todos los días de 9:00 a 18:00.',51);
 b(500,747,235,70,'周日可以咨询吗？',null,19,{bg:blue,...light,radius:16,pad:14,weight:700});
 b(421,814,220,69,'可以，每天 9:00 至 18:00。',null,15,{bg:'#eef3ff',color:'#1639d9',radius:16,pad:11,weight:700});
 title(1665.625+1031,88,'申请借款，分三步','Solicita tu préstamo en 3 pasos');
 const steps=[
 [1210,'下载 ALA 并注册','Descarga ALA y regístrate','在应用商店下载 ALA，输入手机号并用短信验证码完成注册。','Descarga ALA, ingresa tu número de celular y confirma el código que recibas por SMS.'],
 [1328,'填写资料，核对身份','Completa tu solicitud','使用有效的 INE 核验身份，确认收款账户在本人名下，再提交申请。','Verifica tu identidad con tu INE vigente y confirma que la cuenta bancaria esté a tu nombre antes de enviar la solicitud.'],
 [1446,'看清总额和还款日，再确认','Revisa la oferta y confirma','获批后选择金额和期限。确认前，核对总共要还多少、每次还多少、哪天还。','Si se aprueba tu solicitud, elige el monto y el plazo. Revisa el total, cada pago y sus fechas antes de aceptar.']];
 steps.forEach(([y,z,e,a,c],i)=>{
 b(476,y,297,39,z,e,18.4,{...strong,color:i?ink:blue,esSize:17.5});
 b(476,y+39,297,i===0?38:60,a,c,10.7,{color:gray,esSize:10});
 });
 chip(475,1665.625+1287);b(575,1286,106,30,'查看申请条件','Ver requisitos',10,{color:blue,...mid});
 const c=(x,y,w,h,z,e,s,o)=>box(x,3331.25+y,w,h,z,e,s,o);
 const acc={...light,bg:'linear-gradient(115deg,#082198,#1235e7)',pad:14};
 c(44,21,406,198,'','',12,{...acc,radius:14});
 c(66,30,364,95,'核对 ALA 在墨西哥的\n登记信息','Verifica el registro\nde ALA en México',31,{bg:'transparent',...light,...strong});
 c(66,126,370,45,'ALA 由 Quantum Wealth Solutions 运营。打开 SIPRES，核对公司的登记名称和编号。','Busca a Quantum Wealth Solutions, la empresa que opera ALA, en el SIPRES. Verifica su nombre y su clave.',11,{bg:'transparent',...light,esSize:10.6});
 c(66,179,144,31,'前往 SIPRES 查询 ↗','Consultar el SIPRES ↗',10,{...btn,bg:white});
 c(676,52,65,19,'复制公司名称',null,8,{bg:'#ebf0fa',color:blue,...mid});
 c(490,136,193,26,'SIPRES 登记编号',null,10,{bg:'#edf2fa'});
 const legal=[
 ['CONDUSEF','在 SIPRES 核对运营公司的登记信息。','查询登记'],
 ['SIPRES','可按公司名称检索金融服务提供商。','进入查询'],
 ['CNBV 的监督范围','查看与反洗钱和反恐融资相关的监督说明。','了解职责'],
 ['费用与投诉','查阅金融机构的收费、投诉及处罚记录。','查看记录'],
 ['墨西哥制造','查看标识的授权说明及适用范围。','了解 ALA']];
 legal.forEach(([t,d,l],i)=>{
   const x=76+139*i;
   c(x,320,114,22,t,null,10,{weight:720,bg:'#fafbfe'});c(x,342,114,33,d,null,8.7,{color:gray,bg:'#fafbfe'});
   c(x,375,114,18,l+' ↗',null,8.8,{color:blue,bg:'#fafbfe'});
 });
 [['个人信息如何使用','我们使用你的资料核验身份，评估借款申请。你可以在隐私声明中查看自己的权利。','查看隐私声明','Cómo usamos tus datos'],['有人冒用 ALA 的名义联系你？','ALA 不会要求你向个人账户转账。如收到可疑消息，请通过官方渠道核实。','联系 ALA','¿Te contactaron en nombre de ALA?']].forEach(([t,d,l,e],i)=>{
   const x=i?505:82;
   c(x,468,304,26,t,e,12,{...strong,bg:pale,esSize:11.5});
   c(x,494,304,32,d,null,10,{bg:pale});c(x,526,304,21,l+' ↗',null,9.3,{color:blue,bg:pale});
 });
 c(64,618,588,82,'媒体眼中的 ALA','ALA en los medios',35,strong);
 c(85,758,295,142,'ALA 如何用自动化技术处理小额借款申请','Cómo usa ALA la tecnología para procesar solicitudes de microcrédito',22,{bg:'#0637b8',...light,pad:5,esSize:19});
 c(84,925,298,52,'报道示例  ·  来源与日期待核','Ejemplo editorial · Fuente y fecha por verificar',11,{bg:'#0637b8',...light,pad:5});
 c(676,756,144,208,'数字金融服务…','Servicios financieros…',15,{bg:'#065724',...light,pad:9});
 c(676,926,144,51,'来源待核','Fuente por verificar',10,{bg:'#065724',...light,pad:9});
 c(375,1004,95,34,'查看更多  →','Ver más  →',11,btn);
 c(64,1095,610,87,'ALA 借款与生活指南','Explora el blog de ALA',34,strong);
 c(64,1184,630,33,'全部　　　　日常预算　　　　借款知识　　　　安全与防诈　　　　活动',null,11,{weight:620,color:blue});
 [['日常预算','还有 700 比索，怎么用到发薪日？','先留出吃饭和通勤的钱，再分配每天能花的金额。'],['借款知识','利率相同，为什么总共要还的钱不同？','利息和手续费都会影响还款总额。'],['借款知识','错过还款日后，先查什么？','先查看待还余额，再核对是否产生额外费用。']].forEach(([k,t,d],i)=>{
  const x=75+i*231,back={bg:'#f7f8fa'};
  c(x,1365,208,18,k,null,9,{...back,color:blue});
  c(x,1383,208,30,t,null,11.4,{...back,weight:720});
  c(x,1413,208,30,d,null,9.6,{...back,color:gray});
  c(x,1443,100,18,'阅读全文 →',null,9.4,{...back,color:blue});
 });
 c(374,1482,92,35,'更多文章 →','Ver más →',11,btn);
 c(58,1582,483,76,'用户评价','Reseñas de usuarios',34,{...acc,...strong,radius:9});
 const d=(x,y,w,h,z,e,s,o)=>box(x,4996.875+y,w,h,z,e,s,o);
 d(64,0,318,28,'评价节选 · 发布前核对来源与授权','Reseñas de ejemplo · Verificar fuente y permisos',10,{bg:'#0c2dcc',...light,pad:6});
 d(628,-3,166,38,'评分与评价数待核','Datos por verificar',10,{bg:'#1536da',...light,...mid});
 [['填表很方便，我也有时间仔细看合同。还款期限对我来说合适。','家庭主妇'],['这是我第一次用手机申请借款。之前以为得交很多材料，或者要亲自跑一趟。','首次借款'],['家里有两个孩子，学费、伙食费和水电费都要记。以前我记在本子上，有时还是会忘记日期。','家庭主妇'],['第一次还款时我担心操作出错。看完应用里的说明还有些不明白，就联系了客服。','出租车司机']].forEach(([t,n],i)=>{
   const x=138+i*193;
   d(x,65,Math.min(161,820-x),161,t,null,12.3,{pad:5});
   d(x+42,228,Math.min(82,820-x-42),44,n,null,9.5,{weight:680});
 });
 d(0,65,106,196,'…填表很方便，我也有时间仔细看合同。还款期限对我来说合适。',null,12.3,{pad:6});
 d(64,394,327,181,'借款与还款\n常见问题','Preguntas\nfrecuentes',36,{...strong,esSize:34});
 d(65,582,112,38,'进入帮助中心  →','Centro de ayuda  →',10,btn);
 d(78,703,116,44,'还需要帮助？\n可以直接联系我们。','¿Tienes dudas?\nEscríbenos.',9,{weight:600});
 d(78,750,114,29,'通过 WhatsApp 联系','Abrir WhatsApp',9.5,btn);
 const questions=[
 ['审批需要多久？','¿Cuánto tarda la aprobación?'],
 ['获批后，钱什么时候到账？','¿Cuándo recibiré el depósito?'],
 ['我可以同时申请多笔借款吗？','¿Puedo solicitar varios préstamos a la vez?'],
 ['怎样才有机会提高额度？','¿Cómo puedo aumentar mi límite?'],
 ['在哪里查每期金额和还款日？','¿Dónde consulto cuánto y cuándo pagar?'],
 ['已经还款，余额为什么没变？','Ya pagué. ¿Por qué no cambia mi saldo?']];
 questions.forEach(([t,e],i)=>d(425,[416,551,608,663,718,773][i],297,34,t,e,12.6,{bg:i?white:'#f2f4f6',weight:700,esSize:11.7}));
 d(425,449,317,48,'审核时间取决于资料是否完整、准确。需要补充核验时，处理时间可能会延长。','El tiempo de evaluación depende de que tus datos estén completos y sean correctos. Si necesitamos verificarlos, la respuesta puede tardar más.',10.5,{bg:'#f2f4f6',color:gray,esSize:9.5});
 d(424,498,135,28,'有帮助　 /　 没有帮助','Útil   /   No me ayudó',10,btn);
 d(39,899,743,111,'打开 ALA，查看你的借款方案','Consulta tus opciones en ALA',31,{...mid,...strong,...light,bg:'linear-gradient(90deg,#09239f,#1034eb)',radius:12});
 d(134,975,562,32,'下载应用，查看可申请的金额和期限。','Descarga la app para consultar los montos y plazos disponibles.',12,{...mid,...light,bg:'#1031d9'});
 stores(4996.875+1019);
 const footer={bg:'#1f2024',color:white};
 [['联系我们','在线客服\n电话及邮箱请以官方联系方式为准\n服务时间　每天 9:00 至 18:00\n\n请说明遇到的问题，方便客服跟进。'],['关于我们','运营主体\nQuantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R.\n\n墨西哥城 · 改革大道 295 号\n用户服务专线　/　催收机构'],['法律文件','借款合同\n隐私声明\n使用条款\n\n关注我们']].forEach(([t,v],i)=>{
   let x=[65,301,552][i];
   d(x,1352,208,29,t,null,12,{...footer,weight:700});
   d(x,1381,218,i===2?71:140,v,null,9.7,{...footer,lh:1.45});
 });
 ['CONDUSEF 提供金融服务用户权益保护信息。','在 SIPRES 查询运营公司的登记资料。','查看 CNBV 的监督职责和适用范围。','查阅金融机构服务、费用及投诉信息。','查看“墨西哥制造”标识的授权范围。'].forEach((z,i)=>d([65,302,536][i%3],i<3?1587:1710,222,65,z,null,9.7,{...footer,color:'#f3f4ff'}));
});
