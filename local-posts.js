'use strict';

// Coordinates follow the 820 px review renders. Images and numeric charts stay intact.
(() => {
  const blue='#173cff', gray='#596171', dark='#171b25';
  const head={weight:700, lh:1.18};
  const link={color:blue,weight:600};
  const white={color:'#fff'};
  const center={align:'center'};
  const footer=box=>box(380,1247,41,21,'查看更多','Ver más',8,{...center,bg:'#f5f5f8',weight:600});
  registerCopy(3,({box})=>{
    const banner='linear-gradient(90deg,#254ffc,#2e65ff 57%,#468afe)';
    box(58,99,323,64,'ALA 博客',null,36,{...head,...white,pad:10,bg:banner});
    box(58,163,323,56,'从每月开支到借款还款，\n把每一笔钱算清楚。',null,15,{...white,pad:10,bg:'linear-gradient(90deg,#334df6,#2d64ff 57%,#4487fe)'});

    const feature={bg:'#151b23',...white,pad:14};
    box(83,362,284,30,'专题文章　·　日期待核','Especial · Fecha por confirmar',9,feature);
    box(83,392,284,66,'小额贷款如何帮助\n更多人获得借款机会','Microcréditos e\ninclusión financiera',22,{...feature,...head});
    box(83,458,284,47,'缺少信用记录的人在申请贷款时会遇到哪些难题？这篇文章介绍小额贷款能发挥的作用。','¿Qué obstáculos enfrenta quien tiene poco historial de crédito? Conoce el papel de los microcréditos.',10,{...feature,esSize:9.4});
    box(98,515,95,28,'下载应用  →','Descarga la app  →',9,{...center,radius:15,weight:700,esSize:8});
    box(65,619,376,66,'热门文章','Lo más leído',34,{...head,pad:3});
    const tabs=[
      [68,59,'全部','Todos'],[136,102,'日常预算','Presupuesto diario'],
      [247,105,'金融知识','Educación financiera'],[361,151,'安全与防诈','Seguridad y prevención de fraudes'],
      [520,62,'活动','Eventos'],[659,94,'按相关度排序 ▾','Más relevantes ▾']
    ];
    tabs.forEach(([x,w,z,e],i)=>{
      const selected=i===0, sort=i===5;
      box(x-1,695,w+2,24,z,e,9,{...center,esSize:8.2,weight:selected?700:500,
        color:selected?'white':sort?dark:blue,bg:selected?blue:sort?'#f4f5f9':'#f0f4ff',radius:sort?4:13});
    });
    const cards=[
      ['金融知识','Educación financiera','在墨西哥申请个人贷款，需要准备什么？','Cómo solicitar un préstamo personal en México','从准备资料到收到款项，按顺序看每一步要做什么。','Revisa los requisitos y los pasos desde la solicitud hasta el depósito.'],
      ['安全与防诈','Seguridad y prevención de fraudes','卸载借款应用后，个人资料会一起删除吗？','¿Qué pasa con tus datos al borrar una app de préstamos?','了解应用权限和个人资料的区别，看看有哪些隐私设置可以调整。','Conoce los permisos de la app y las opciones para proteger tus datos.'],
      ['安全与防诈','Seguridad y prevención de fraudes','有人要求先转账才放款，怎么办？','¿Te piden un anticipo para liberar un préstamo?','转账之前，先核实对方身份，留意这几种常见的诈骗手法。','Antes de depositar, verifica quién te escribe e identifica señales de fraude.'],
      ['日常预算','Presupuesto diario','离发薪日还有一周，700 比索怎么花？','Cómo estirar $700 hasta la quincena','先留出买菜、交通和应急的钱，再算每天还能花多少。','Separa el dinero para comida, pasajes e imprevistos y calcula tu gasto diario.'],
      ['金融知识','Educación financiera','两笔贷款利率相同，为什么总还款额不同？','¿Por qué dos préstamos con la misma tasa pueden costar diferente?','比较总还款额时，别忘了把利息和手续费都算进去。','Revisa cómo influyen los intereses y las comisiones en el total que pagas.'],
      ['金融知识','Educación financiera','错过还款日，下一步该做什么？','¿Qué hago si ya pasó la fecha de pago de mi préstamo?','先查最新的应还余额，再核对是否产生了逾期费用。','Consulta tu saldo actualizado y revisa si hay cargos por atraso.']
    ];
    cards.forEach(([tag,categ,tit,title,txt,text],i)=>{
      const x=[69,300,531][i%3],y=i<3?872:1120;
      const bg='#f6f7f9', card={bg,pad:9};
      box(x,y,220,21,tag,categ,8,{...card,...link,esSize:7.8});
      box(x,y+21,220,29,tit,title,10.8,{...card,...head,esSize:9.9});
      box(x,y+50,220,28,txt,text,9,{...card,color:'#414856',lh:1.22,esSize:8.7});
      box(x+5,y+78,106,19,'阅读全文  →','Leer más  →',8.5,{...link,bg,pad:4});
      box(x+111,y+78,104,19,'2026 年 9 月 7 日','7 SEP 2026',7.5,{bg,pad:8,align:'right',color:gray});
    });
    footer(box);
  });

  registerCopy(4,({box})=>{
    box(53,109,354,60,'ALA 新闻中心',null,35,{...head,...white,pad:15,bg:'linear-gradient(90deg,#0643fe,#0b52ff 54%,#1b72ff)'});
    box(53,169,354,36,'公司公告与媒体报道',null,15,{...white,pad:15,bg:'linear-gradient(90deg,#0648ff,#0c55ff 54%,#1e76ff)'});
    box(466,316,307,24,'发布日期待核','Fecha de publicación por confirmar',10,{color:gray,pad:2});
    box(466,340,307,128,'ALA 获准使用\n“墨西哥制造”标识','ALA obtiene autorización para usar el distintivo «HECHO EN MÉXICO»',25,{...head,pad:2,esSize:23});
    box(466,468,307,63,'根据公告，墨西哥经济部授权 ALA 在墨西哥的运营公司 Quantum Wealth Solutions 使用该标识。','Según el comunicado, la Secretaría de Economía autorizó a Quantum Wealth Solutions, empresa operadora de ALA en México, a usar el distintivo.',11,{color:'#394252',pad:2,esSize:10.4});
    box(466,536,240,25,'查看公告  ↗','Leer el comunicado  ↗',10.5,{...link,pad:2});
    box(66,614,346,66,'更多动态','Más novedades',34,{...head,pad:2});
    const rows=[
      ['日期待核','Por confirmar','ALA 第三次走进墨西哥国立自治大学招聘','ALA visita la UNAM por tercera vez para reclutar talento local','ALA 和运营公司 Quantum Wealth Solutions 参加了墨西哥国立自治大学的校园招聘会。','ALA y su operadora, Quantum Wealth Solutions, participaron en una feria de empleo de la UNAM.'],
      ['1 月 25 日\n2026','25 ENE\n2026','数字化评估怎样帮助信用记录较少的人申请贷款','Tecnología para ampliar el acceso al crédito','这篇报道介绍数字化评估和逐步积累信用记录的做法。','El reportaje explica la evaluación digital y la creación gradual de un historial de crédito.'],
      ['1 月 23 日\n2026','23 ENE\n2026','发薪前遇到临时开支，如何安排资金','Crédito para trabajadores en México','这份公告介绍了 ALA 针对家庭临时开支和发薪前资金不足等情况的服务。','El comunicado presenta la propuesta de ALA para gastos familiares imprevistos o faltantes antes del día de pago.'],
      ['1 月 17 日\n2026','17 ENE\n2026','为较难获得金融服务的人提供线上借款渠道','Inclusión financiera con crédito digital','公告介绍了线上借款如何满足短期资金需求。','El comunicado describe un modelo de crédito digital para personas con acceso limitado a servicios financieros.'],
      ['9 月 24 日\n2026','24 SEP\n2026','提交申请前，先核对个人资料','Revisa tus datos antes de enviar la solicitud','逐项确认姓名、手机号和邮箱。修改后，请再检查一遍申请摘要。','Confirma tu nombre, celular y correo. Si corriges un dato, revisa el resumen actualizado.'],
      ['8 月 27 日\n2026','27 AGO\n2026','联系客服前，可以先准备哪些信息','Qué tener a la mano al contactar a atención al cliente','说明在哪一步遇到问题，并准备好相关提示或付款信息。','Explica en qué paso surgió la duda y ten a la mano el aviso o los datos del pago que necesitas consultar.']
    ];
    rows.forEach(([date,fecha,zh,es,desc,summary],i)=>{
      const y=[713,852,991,1130,1270,1409][i];
      box(65,y-6,77,37,date,fecha,9.7,{pad:3,color:'#30384a',esSize:9.3,weight:600});
      box(331,y+10,432,26,zh,es,12,{...head,pad:4,esSize:11});
      box(331,y+36,432,29,desc,summary,10,{pad:4,color:'#424958',esSize:9.1,lh:1.25});
      box(331,y+68,175,23,'阅读全文  →','Leer más  →',9.5,{...link,pad:4});
    });
    box(380,1554,41,21,'查看更多','Ver más',8,{...center,bg:'#f5f5f8',weight:600});
  });

  function articleNav(box,news){
    box(66,54,155,27,news?'←  返回新闻中心':'←  返回博客',news?'←  Volver a noticias':'←  Volver al blog',9,{...link,pad:2});
    box(65,88,67,25,'分享','Compartir',10,{...head,pad:3});
    box(558,88,190,26,news?'更多新闻':'更多文章',news?'Más noticias':'Más artículos',11,{...head,pad:2});
    const list=news?[
      ['如何在线申请 ALA 贷款','Cómo solicitar un crédito en ALA'],
      ['用一笔贷款换台新烤箱','Un crédito para cambiar el horno'],
      ['线上贷款与家庭开支','Crédito digital y economía familiar']
    ]:[
      ['每周采购，怎样少花冤枉钱','La despensa semanal sin gastar de más'],
      ['算算每周的交通费','¿Cuánto gastas en pasajes por semana?'],
      ['找出容易忽略的小额开支','Cómo detectar tus gastos hormiga']
    ];
    list.forEach(([z,e],i)=>{
      const y=news?[116,191,266][i]:[117,193,269][i];
      // Keep external outlet names and source dates in their original language.
      if(!news)box(661,y,108,16,'日常预算','Presupuesto diario',7.8,{...link,esSize:7.3,pad:3});
      box(661,y+16,108,25,z,e,9.2,{...head,pad:3,esSize:8.6});
      box(661,y+41,108,18,'阅读全文  →','Leer más  →',8.3,{...link,pad:3});
    });
  }
  registerCopy(5,({box})=>{
    articleNav(box,false);
    const para={lh:1.34,pad:3,esSize:10.2};
    box(133,353,420,80,'离发薪日还有一周，\n700 比索怎么花？','Cómo estirar $700 hasta la quincena',27,{...head,pad:3,esSize:29});
    box(133,433,420,25,'日常预算　·　2026 年 9 月 7 日　·　约 1 分钟读完','Presupuesto diario　·　7 SEP 2026　·　1 min de lectura',8.7,{color:gray,pad:3});
    box(133,464,421,39,'还有 7 天发工资，手里剩 700 比索。今天能花多少，才不至于周五连车费都不够？','Faltan siete días para que te paguen y te quedan $700. ¿Cuánto puedes gastar hoy sin que te falte para los pasajes del viernes?',11,para);
    box(133,503,421,24,'先列出这周必须花的钱','Anota los gastos de la semana',14,{...head,pad:3});
    box(133,527,421,34,'买菜前先看看家里还剩什么，只记下缺的东西。再算一算，到发薪日之前还要坐几趟车。','Antes de ir al mercado, revisa tu despensa y anota lo que te falta. Luego cuenta cuántos viajes harás de aquí al día de pago.',11,para);
    box(133,561,421,24,'这 700 比索可以这样分','Cómo repartir los $700',14,{...head,pad:3});
    box(133,585,421,35,'假设房租和水电费已经付清，可以留 350 比索买菜、140 比索坐车，再留 70 比索应急。还剩 140 比索。','Si ya pagaste la renta y los servicios, aparta $350 para la despensa, $140 para los pasajes y $70 para imprevistos. Te quedan $140.',11,para);
    const bg='#f4f7fe';
    box(151,631,270,33,'一周预算示例','Ejemplo de presupuesto semanal',12,{bg,pad:2,weight:600});
    ['买菜','交通','应急备用','可支配'].forEach((z,i)=>box([162,258,356,451][i],692,79,21,z,['Despensa','Pasajes','Imprevistos','Disponible'][i],9.6,{bg,pad:2}));
    box(133,762,421,26,'每天还能花 20 比索','Te quedan $20 al día',14,{...head,pad:3});
    box(133,788,421,34,'扣掉买菜、交通和应急备用金，把剩下的 140 比索分到 7 天，每天就有 20 比索可以自由安排。','Una vez cubiertos la comida, los pasajes y los imprevistos, divide los $140 restantes entre siete días. Puedes gastar $20 al día.',11,para);
    box(133,822,421,23,'查看 CONDUSEF 的预算编制指南  ↗','Guía de la CONDUSEF para elaborar un presupuesto  ↗',9.4,{...link,pad:3});
  });
  registerCopy(6,({box})=>{
    articleNav(box,true);
    const para={lh:1.38,pad:3,esSize:10.25};
    box(133,355,423,114,'ALA 获准使用\n“墨西哥制造”标识','ALA obtiene autorización para usar el distintivo «HECHO EN MÉXICO»',29,{...head,pad:3,esSize:27});
    box(133,469,423,26,'ALA 公告　·　稿载授权日期为 2026 年 11 月 10 日　·　约 1 分钟读完','Comunicado de ALA　·　Fecha de autorización según el texto　·　10 NOV 2026',8.6,{color:gray,pad:3});
    box(133,501,423,50,'据公告，墨西哥经济部于 2026 年 11 月 10 日授权 ALA 在墨西哥的运营公司 Quantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R. 使用“墨西哥制造”标识。','El 10 de noviembre de 2026, la Secretaría de Economía autorizó a Quantum Wealth Solutions, S.A.P.I. de C.V., SOFOM, E.N.R., empresa que opera ALA en México, a utilizar el distintivo «HECHO EN MÉXICO».',11,para);
    box(133,551,423,50,'授权类别为“通过移动应用提供金融服务”。用户可以在 ALA 应用中申请借款，也能查看下一次还款日期。','La autorización corresponde a la categoría «Prestación de servicios financieros a través de una aplicación móvil». Desde la app de ALA se pueden solicitar préstamos y consultar las próximas fechas de pago.',11,para);
    box(133,601,423,26,'ALA 将在哪些地方使用该标识','Dónde se usará el distintivo',14,{...head,pad:3});
    box(133,627,423,43,'ALA 将按照墨西哥经济部的使用规范，在官网、应用以及墨西哥市场的宣传材料中使用这一标识。','ALA incorporará el distintivo en su sitio web, su aplicación y sus materiales de comunicación en México, de acuerdo con los lineamientos de la Secretaría de Economía.',11,para);
  });
})();
