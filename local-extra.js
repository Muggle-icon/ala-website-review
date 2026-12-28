'use strict';
// Coordinates refer to the original 820-wide proof. Contact information remains subject to review.
(()=>{
const white='#fff',blue='#173cff',muted='#425069',tint='#f4f7ff',pale='#f6f7f9';
const bold={weight:700,lh:1.17},centre={align:'center'},centered={...bold,...centre};
const onBlue={color:white,...bold},light={color:white},body={color:muted,lh:1.47};
function contact(box,top){
  const bg='#f3f6ff';
  box(64,top+3,343,137,'联系客服','Canales de\natención',39,{bg,...bold,color:blue,esSize:37});
  box(65,top+143,316,66,'也可以在 ALA App 内通过在线聊天联系我们。\n服务时间为周一至周日 9:00–18:00。','También puedes escribirnos en el chat de la app de ALA. Atendemos de lunes a domingo de 9:00 a 18:00.',11,{bg,...body,esSize:10});
  box(473,top+6,259,23,'客服电话','Atención telefónica',11,bold);
  box(472,top+29,263,37,'800 953 0794','800 953 0794',14,bold);
  box(472,top+67,265,36,'其他联系电话待核实','Segundo número por confirmar',10,{color:muted});
  box(472,top+139,260,30,'contacto-ala@alaprestamo.com  ↗','contacto-ala@alaprestamo.com  ↗',11,{color:blue,weight:600});
  box(472,top+170,260,27,'www.alaprestamo.com  ↗','www.alaprestamo.com  ↗',11,{color:blue,weight:600});
}
registerCopy(2,({box})=>{
  box(0,43,420,230,'关于我们','Sobre ALA',39,{...onBlue,pad:66,esSize:38,bg:'linear-gradient(90deg,#0c52f5 0%,#1578f6 67%,#1578f6 82%,transparent 100%)'});
  box(63,177,288,43,'Av. Paseo de la Reforma 295, piso 6, oficina 1503, Col. Cuauhtémoc, C.P. 06500, Ciudad de México.','Av. Paseo de la Reforma 295, piso 6, oficina 1503, Col. Cuauhtémoc, C.P. 06500, Ciudad de México.',9,{...light,bg:'transparent',pad:5});
  [[105,125,'客服邮箱','Correo de atención','contacto-ala@alaprestamo.com'],[279,127,'客服电话','Teléfono de atención','800 953 0794'],[452,124,'官方网站','Sitio oficial','www.alaprestamo.com'],[626,139,'下载 ALA','Descarga ALA','官网或 Google Play']].forEach(([x,w,z,e,v],i)=>{
    box(x,305,w,19,z,e,9,{color:muted,esSize:8});
    box(x,324,w,21,v,i===3?'Sitio oficial o Google Play':v,8,{weight:600,esSize:8});
  });
  const intro=(x,y,z,e,zh,es)=>{
    box(x,y,326,64,z,e,34,{...bold,esSize:31});
    box(x,y+64,326,141,zh,es,12,{...body,esSize:11});
  };
  intro(439,417,'谁在运营 ALA','Quiénes somos',
    'ALA 在墨西哥提供线上借款服务。运营公司是 Quantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R.。\n\n从提交申请到按期还款，产品、技术、风险管理和客服团队共同负责每个环节。',
    'ALA ofrece préstamos en línea en México. La empresa que opera ALA es Quantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R.\n\nNuestros equipos de producto, tecnología, riesgos y atención trabajan juntos desde que envías tu solicitud hasta que terminas de pagar.');
  intro(66,763,'我们的使命','Nuestra misión',
    '让更多人能在线申请借款，在确认前看懂费用、还款日期和每期金额，判断自己能否按时还款。',
    'Facilitar el acceso al crédito y explicar los costos, las fechas y el monto de cada pago para que decidas si el préstamo se ajusta a tu presupuesto.');
  intro(439,1090,'我们的愿景','Nuestra visión',
    '我们希望在墨西哥赢得长期信任。无论是第一次申请，还是再次借款，用户都能了解自己的选择，遇到问题也能找到人帮忙。',
    'Queremos ganarnos la confianza de quienes viven en México. Desde tu primer préstamo, buscamos que puedas comparar opciones y encontrar ayuda cuando la necesites.');
  box(134,1412,552,100,'我们对用户的五项承诺','Cinco compromisos contigo',34,{bg:pale,...centered,color:blue,esSize:33});
  [
    ['说清费用','Costos claros','在你决定借款前，说明利率、费用和还款条件。','Te explicamos la tasa, las comisiones y los plazos antes de que aceptes.'],
    ['公平评估申请','Una evaluación justa','即使没有信用记录，也有机会提交申请。','Buscamos que puedas solicitar un préstamo aunque aún no tengas historial crediticio.'],
    ['在线办理','Solicitud en línea','直接在手机上填写资料，完成申请。','Completa tu solicitud desde el celular, sin trámites en papel.'],
    ['考虑还款能力','Crédito responsable','评估你能承担的还款金额，作为确定额度的依据。','Tomamos en cuenta tu capacidad de pago al evaluar el monto del préstamo.'],
    ['借款后也有帮助','Apoyo durante el préstamo','还款时有疑问，也可以联系 ALA 客服。','Si tienes dudas sobre tus pagos, puedes comunicarte con nuestro equipo.']
  ].forEach(([z,e,d,s],i)=>{
    const y=1554+106*i;
    box(210,y,453,35,z,e,15,{bg:pale,...bold});
    box(210,y+35,453,37,d,s,11,{bg:pale,...body,esSize:10.4});
  });
  const second=1665.625,third=3331.25;
  const b=(x,y,...args)=>box(x,y+second,...args);
  // Replace unverified statistics with labelled review slots, without changing the evidence file.
  b(0,485,820,92,'ALA 业务数据 · 待核实','Cifras de ALA por verificar',24,{...onBlue,...centre,bg:'linear-gradient(140deg,#0a207f,#163cf5)'});
  [['Google Play 评分','Calificación en Google Play'],['在墨西哥的服务天数','Días de servicio en México'],['累计服务人数','Personas atendidas'],['五星评价数','Reseñas de cinco estrellas'],['客服满意度','Satisfacción con el servicio'],['最高申请金额','Monto máximo de solicitud']].forEach(([z,e],i)=>{
    const x=820*(i%3)/3,y=577+156*Math.floor(i/3),width=820/3+.25;
    b(x,y,width,64,z,e,12,{...light,...centre,bg:i>2?'#163df5':'#1638ed',esSize:11});
    b(x,y+63.8,width,93,i===5?'50,000 MXN':'待核实',i===5?'$50,000 MXN':'Por verificar',20,{...centered,...light,bg:i>2?'linear-gradient(180deg,#163df5,#4365fb)':'linear-gradient(180deg,#1638ed,#163df5)'});
  });
  b(177,937,465,73,'在 ALA 工作','La vida en ALA',36,centered);
  [['不同的经历，同一个团队','Un equipo diverso'],['一起解决用户的问题','Trabajamos para ti'],['在合作中成长','Aprendemos en equipo'],['工作之余','Fuera del trabajo']].forEach(([z,e],i)=>b(65,[1060,1152,1201,1250][i],304,40,z,e,15,bold));
  b(65,1094,321,49,'团队成员来自不同的行业和文化背景。我们一起讨论用户遇到的问题，也从彼此的经验中学习。','Venimos de distintas profesiones y culturas. Al trabajar juntos, aprendemos de la experiencia de los demás.',10,{...body,esSize:10});
  b(148,1398,524,64,'加入我们','Únete a ALA',35,centered);
  b(148,1462,524,34,'和我们一起改进借款体验','Ayúdanos a mejorar la experiencia de pedir un préstamo.',12,centered);
  const c=(x,y,...args)=>box(x,y+third,...args);
  c(76,22,668,69,'在 ALA，你将和不同专业背景的同事一起工作。我们需要有人改进申请流程，有人把还款规则写得更清楚，也有人在用户遇到问题时提供帮助。','En ALA trabajarás con colegas de distintas disciplinas. Buscamos personas que quieran simplificar la solicitud, explicar mejor las condiciones de pago y apoyar a quienes necesitan ayuda.',11,{bg:'#101d32f7',color:white,pad:12,radius:7,esSize:10.5});
  [
    ['为用户解决具体问题','Resuelve problemas reales','让申请更容易操作，让账单更容易读懂。','Facilita las solicitudes y haz más claros los estados de cuenta.'],
    ['与不同背景的同事合作','Colabora con un equipo diverso','和不同文化和专业背景的同事交流经验。','Comparte experiencias con colegas de distintas culturas y profesiones.'],
    ['在项目中学习','Aprende con cada proyecto','在真实的业务问题中积累经验。','Desarrolla nuevas habilidades al abordar retos del día a día.'],
    ['让建议变成产品改进','Propón mejoras','发现用户遇到的困难，和团队一起试验解决办法。','Identifica dificultades y prueba soluciones con tu equipo.']
  ].forEach(([z,e,d,s],i)=>{
    const x=i%2?433:85,y=i<2?193:346;
    c(x,y,307,33,z,e,15,{bg:'#f7f7f7',...bold,esSize:14});
    c(x,y+33,307,41,d,s,10.6,{bg:'#f7f7f7',...body,esSize:10});
  });
  c(146,460,528,32,'请将简历发至官方招聘邮箱','Envía tu CV al correo oficial de reclutamiento.',11,centre);
  c(146,492,528,30,'在 LinkedIn 查看招聘信息  ↗','Consulta nuestras vacantes en LinkedIn  ↗',11,{...centre,color:blue});
});
registerCopy(7,({box})=>{
  box(0,43,456,230,'科技与安全','Tecnología y\nseguridad',37,{...onBlue,pad:67,bg:'linear-gradient(90deg,#1838f8 0%,#194afa 68%,transparent 100%)'});
  [[157,98,'技术应用','Tecnología'],[258,130,'数据与隐私','Datos y privacidad'],[394,147,'防范诈骗','Prevención de fraudes'],[545,122,'紧急求助','Ayuda urgente']].forEach(([x,w,z,e],i)=>box(x,279,w,54,z,e,12,{...centre,bg:pale,weight:i?400:700,color:i?'#344157':blue,esSize:10}));
  box(96,375,632,94,'ALA 如何评估借款申请','Cómo evaluamos tu solicitud',34,{...centered,color:blue});
  [
    [126,493,'辅助评估还款能力','Evaluación con IA','模型会分析申请资料，评估还款能力，协助确定额度。','Nuestros modelos analizan tu solicitud y tu capacidad de pago para estimar el monto disponible.'],
    [505,493,'额度和期限因人而异','Monto y plazo disponibles','可申请 100 至 50,000 墨西哥比索。可选金额与期限取决于评估结果及还款记录。','Puedes solicitar de $100 a $50,000 MXN. El monto y el plazo dependen de la evaluación y de tu historial de pagos.'],
    [126,594,'核实申请人身份','Verificación de identidad','核对人脸、有效的 INE 选民证和设备信息，识别可能冒用身份的申请。','Revisamos tu rostro, tu credencial del INE y tu dispositivo para detectar posibles suplantaciones de identidad.'],
    [505,594,'监测异常交易','Monitoreo de operaciones','持续监测申请、放款和还款。每次更新前进行安全测试。','Monitoreamos las solicitudes, los depósitos y los pagos. Hacemos pruebas de seguridad antes de cada actualización.']
  ].forEach(([x,y,z,e,d,s])=>{
    box(x,y,257,30,z,e,13,bold);
    box(x,y+30,257,52,d,s,10.4,{...body,esSize:9.6,lh:1.31});
  });
  box(84,762,656,88,'个人信息如何受到保护','Cómo protegemos tus datos',34,{...centered,bg:tint,color:blue});
  [[902,'传输与存储加密','Cifrado de datos'],[990,'App 申请哪些权限','Permisos de la app'],[1030,'如何识别异常交易','Detección de operaciones inusuales'],[1070,'你对个人数据享有哪些权利','Tus derechos sobre los datos personales']].forEach(([y,z,e])=>box(64,y,290,36,z,e,12,{...bold,bg:tint,esSize:11}));
  box(65,928,316,55,'传输时使用 TLS/SSL 加密。身份信息、银行账户识别码（CLABE）和交易数据分开存储，并采用脱敏和 AES-256 加密。',null,10,{...body,bg:tint,lh:1.33});
  const night={bg:'#172340',color:white};
  box(47,1218,348,43,'防范冒充 ALA 的诈骗','Evita las suplantaciones de identidad',11,{...night,pad:18,weight:600});
  box(47,1261,348,93,'防骗要记住的三件事','Tres reglas para\nevitar fraudes',30,{...night,...bold,pad:18,esSize:31});
  box(47,1354,348,64,'如有人冒用 ALA 的名义威胁你或骚扰亲友，请通过官方渠道联系我们。','Si alguien te amenaza o acosa a tus familiares en nombre de ALA, repórtalo por nuestros canales oficiales.',11,{...night,pad:18,esSize:10.5});
  [[1435,'不要提前转账','No pagues por adelantado'],[1508,'不要打开可疑链接或文件','Evita enlaces y archivos sospechosos'],[1547,'不要透露验证码或密码','No compartas códigos ni contraseñas']].forEach(([y,z,e])=>box(85,y,270,36,z,e,12,{...night,...bold,esSize:10.6}));
  box(85,1461,290,43,'ALA 不收取放款前的预付款。请核对金额、期限、利率和年度总成本（CAT）。还款时只使用官方 App 生成的付款参考号。',null,9.8,{...night,lh:1.32});
  const b=(x,y,...args)=>box(x,y+1665.625,...args);
  b(64,28,342,107,'识别冒充 ALA\n的常见骗局','Alertas de fraude\nde ALA',32,{...bold,color:blue});
  const fg={bg:'#f7f7f7'};
  b(462,39,284,24,'放款前不要转账','Sin cobros antes del desembolso',11.5,{...bold,...fg});
  b(461,63,282,58,'放款前，ALA 不会要求你先转钱。确认借款前，请在官方 App 中核对借款金额、期限、利率和年度总成本（CAT）。','ALA no te pedirá dinero antes de darte el préstamo. Revisa el monto, el plazo, la tasa y el Costo Anual Total (CAT) en la app oficial antes de aceptar.',10,{...fg,lh:1.29,esSize:9.3});
  b(461,137,283,26,'认准官方 App 和联系方式','Identifica los canales oficiales de ALA',11.3,{...fg,...bold,esSize:10.5});
  ['下载渠道','官网','客服邮箱','客服电话'].forEach((z,i)=>b(461,166+13.55*i,141,13.55,z,['Descarga la app','Sitio oficial','Correo de atención','Teléfono'][i],9.2,fg));
  b(602,205,142,18,'800 953 0794','800 953 0794',9.6,{...fg,align:'right',color:blue,pad:6});
  b(461,232,282,64,'付款参考号由官方 App 生成。ALA 不会通过私信发送 APK 文件。不要打开陌生链接，也不要安装来源不明的应用。','Las referencias de pago se generan en la app oficial. ALA no envía archivos APK por mensaje privado. No abras enlaces ni instales apps de fuentes desconocidas.',10,{...fg,lh:1.28,esSize:9.4});
  b(461,312,282,24,'隐私保护与催收规范','Privacidad y prácticas de cobranza',11,{...fg,...bold});
  b(461,336,282,68,'ALA 按墨西哥个人数据保护法规及催收规范处理信息，仅收集必要的数据。如有人自称 ALA 并威胁你或骚扰亲友，请向 ALA 反映。',null,10,{...fg,lh:1.31});
  const banner={bg:'linear-gradient(90deg,#0e2ad1,#153bfa 70%,transparent)',color:white};
  b(40,498,393,154,'遇到异常时，\n先做这三件事','Qué hacer en una\nemergencia',32,{...banner,...bold,pad:26,esSize:31});
  b(68,661,313,88,'怀疑遇到诈骗、发现账户有异常操作，或手机丢失时，尽快联系 ALA。','Si sospechas de un fraude, notas movimientos inusuales o pierdes tu celular, comunícate con ALA.',12,{...light,bg:'#3658ec',radius:12,pad:12,esSize:11});
  [
    [527,'停止联系，不再转账','Interrumpe el contacto y los pagos','不要再回复对方或转账。如果泄露了密码，立即修改。','Deja de responder y no envíes más dinero. Si compartiste tu contraseña, cámbiala de inmediato.'],
    [643,'通过官方渠道核查账户','Verifica tu cuenta por canales oficiales','通过 App 内客服或 ALA 官网列明的电话、邮箱联系，说明异常情况。','Usa el chat de la app, el teléfono o el correo del sitio oficial de ALA para reportar lo ocurrido.'],
    [768,'保存凭证并报案','Conserva las pruebas y denuncia','保留对话、电话号码、收款账户和转账凭证。如有损失，尽快向当地警方报案。','Guarda los mensajes, teléfonos, cuentas de destino y comprobantes. Si perdiste dinero, denuncia ante la policía local.']
  ].forEach(([y,z,e,d,s])=>{
    b(481,y,284,35,z,e,14,{...onBlue,bg:'#173dee',pad:6,esSize:12});
    b(481,y+34.8,284,55,d,s,10.8,{...light,bg:'#173dee',pad:6,esSize:10,lh:1.32});
  });
  contact(box,1665.625+1014);
});
registerCopy(8,({box})=>{
  box(0,43,337,230,'帮助中心','Centro de ayuda',36,{...onBlue,bg:'linear-gradient(90deg,#0643f7,#1039ab 78%,transparent)',pad:58,esSize:24});
  [
    ['还款与余额','Pagos y saldo','我已经还款，为什么余额没有更新？','Ya pagué, ¿por qué no cambia mi saldo?'],
    ['借款到账','Depósito del préstamo','借款已获批，为什么还没到账？','Mi préstamo fue aprobado, ¿por qué no llega el dinero?'],
    ['登录验证码','Código de acceso','收不到验证码怎么办？','¿Qué hago si no recibo el código de acceso?']
  ].forEach(([z,e,d,s],i)=>{
    const x=79+232.5*i;
    box(x,306,179,22,z,e,9.2,{bg:'#f7f7f7',color:muted});
    box(x,328,179,36,d,s,11.2,{bg:'#f7f7f7',...bold,esSize:10.4});
  });
  box(78,603,665,62,'还有问题想咨询？','¿Necesitas más ayuda?',35,{...centered,bg:tint});
  box(154,665,512,28,'告诉我们你遇到了什么问题，我们会协助你处理。','Cuéntanos qué pasó para que podamos ayudarte.',11,{...centre,bg:tint});
  box(344,701,132,29,'通过 WhatsApp 联系','Abrir WhatsApp',10,{...centered,...light,bg:'#088813',radius:18});
  box(64,903,650,82,'按主题查找答案','Busca por tema',34,{...bold,color:blue});
  [[68,88,'申请与到账','Solicitud y depósito'],[166,113,'还款与再次借款','Pagos y nuevos préstamos'],[289,67,'使用 App','Uso de la app'],[367,149,'安全与防诈','Seguridad y prevención de fraudes'],[526,60,'活动','Eventos']].forEach(([x,w,z,e],i)=>{
    box(x+2,996,w-4,18,z,e,9.2,{...centre,bg:i?white:blue,color:i?blue:white,radius:11,esSize:7.8});
  });
  const fill='#f1f2f4';
  box(91,1042,614,31,'借款获批后，钱什么时候到账？','¿Cuándo recibiré el dinero después de la aprobación?',12.5,{...bold,bg:fill});
  box(91,1073,643,45,'申请获批后，ALA 会安排转账。具体到账时间取决于收款银行。请核对申请中填写的银行账户信息是否正确。','Una vez aprobada tu solicitud, ALA procesa la transferencia. El tiempo de depósito depende de tu banco. Revisa que los datos de tu cuenta bancaria sean correctos.',11,{bg:fill,...body,esSize:10.4});
  box(95,1125,53,23,'有帮助','Sí, me sirvió',9,{bg:blue,...centre,...light,radius:5,esSize:7.5});
  box(154,1125,62,23,'没帮助','No me sirvió',9,{...centre,color:'#43526b',radius:5,esSize:8});
  [
    ['借款审批需要多久？','¿Cuánto tarda la aprobación de mi solicitud?'],
    ['可以同时申请多笔借款吗？','¿Puedo solicitar varios préstamos a la vez?'],
    ['怎样提高可借额度？','¿Cómo puedo aumentar mi límite de crédito?'],
    ['申请时需要哪些资料？','¿Qué documentos necesito para solicitar un préstamo?'],
    ['如何核对收款账户？','¿Cómo verifico los datos de mi cuenta bancaria?']
  ].forEach(([z,e],i)=>box(91,1176+61.5*i,610,40,z,e,12,bold));
  contact(box,1636);
});
})();
