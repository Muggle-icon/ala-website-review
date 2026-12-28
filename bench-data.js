'use strict';
// One column per brand. Keep the former matrix keys attached to their original brands.
const brandNotes={
  tala:{column:2,tag:'全球',points:['讲清还款期限如何选择','从费用说明直达帮助中心','还款未入账有单独指引']},
  nu:{column:1,tag:'拉美',points:['信用卡和账户分开介绍','持卡人能查优惠与细则','紧急求助和日常问答分开']},
  baubap:{column:'baubap',tag:'墨西哥本土',points:['面向没有信用记录的人','公开说明如何评估和催收','按时还款有奖励计划']},
  cred:{column:4,tag:'中国出海',points:['借款和邀请奖励分开推广','区分申请额度和实际借款','用真假图标教人辨认应用']},
  duxi:{column:3,tag:'中国出海',points:['把费用透明列为产品优势','写明个人顾问服务时间','查登记和防骗各有入口']}
};
// Count independently reachable pages, never images. Related material is evidence of a
// different kind (an embedded block, redirect or single article), not a missing capture.
const sitePage=(url,feature,label,other={})=>({url,feature,label,verified:true,...other});
const related=(feature,status,url,label)=>({feature,status,url,label,verified:false});
const topics=[
  {id:'home',name:'首页',entries:Object.fromEntries(marketProfiles.map(p=>[p.key,
    sitePage(p.url,p.hook,'首页',{capture:p,subtitle:p.action})
  ]))},
  {id:'safety',name:'科技与安全',entries:{
    tala:sitePage('https://talamobile.mx/tala-seguridad-y-confianza/','说明个人数据怎么用、是否会联系亲友','安全与信任'),
    nu:sitePage('https://blog.nu.com.mx/ayuda-nu/','按丢手机、遇诈骗等情形给出应急步骤','Ayuda Nu 应急专题'),
    baubap:sitePage('https://www.baubap.com/sos','先受理冒名、欺诈和催收投诉，再解释评估方式','SOS 防诈与举报'),
    cred:sitePage('https://credmex.mx/antiFraud','把相似的应用图标并排放，让用户辨认官方版本','防骗指南',{detail:'cred-detail.jpg',detailLabel:'真假应用辨认'}),
    duxi:sitePage('https://www.duxifinanzas.com/#/regulation','同一页分开讲机构登记、信息保护和防骗','监管与安全',{detail:'duxi-detail.jpg',detailLabel:'机构说明'})
  }},
  {id:'blog',name:'Blog',entries:{
    tala:sitePage('https://talamobile.mx/blog/','从家庭理财、小生意和用 App 的场景选题','博客列表'),
    nu:sitePage('https://blog.nu.com.mx/','产品操作、金融术语和安全问题都能按主题查','博客列表'),
    baubap:related('导航写着 Blog，点开后进入客服页面','入口转向客服','https://blog.baubap.com/','核对跳转'),
    cred:sitePage('https://credmex.mx/blog','围绕消费季、家庭预算和常见骗局写文章','博客列表'),
    duxi:related('可在安全页查防骗指南，暂未核实独立博客','仅见专题内容','https://www.duxifinanzas.com/#/regulation','查看安全页')
  }},
  {id:'press',name:'公司动态',entries:{
    tala:sitePage('https://talamobile.mx/press/','汇集外部媒体报道，标题直接链接报道原文','媒体报道'),
    nu:sitePage('https://nu.com/es/sala-de-prensa','集团新闻室提供官方消息、媒体素材和联系邮箱','集团新闻室'),
    baubap:related('已核对官网导航与页脚，暂未找到新闻列表','独立页待核实','https://www.baubap.com/','查看首页'),
    cred:related('公司大事记放在品牌介绍里，按时间讲发展历程','关于我们内的模块','https://credmex.mx/about-us','查看关于我们'),
    duxi:related('公益赞助有专题，暂未核实汇总公司消息的栏目','仅见单项专题','https://www.duxifinanzas.com/#/public-welfare','查看公益专题')
  }},
  {id:'about',name:'关于我们',entries:{
    tala:sitePage('https://talamobile.mx/nosotros/','先讲服务谁、怎么做，再介绍背后的团队','公司与团队'),
    nu:sitePage('https://nu.com/es/sobre-nosotros','用业务覆盖、发展历程和团队介绍整个集团','集团介绍'),
    baubap:related('品牌介绍收在常见问题里，招聘站另有团队简介','问答中的介绍','https://www.baubap.com/preguntas-frecuentes','查看相关问答'),
    cred:sitePage('https://credmex.mx/about-us','用运营数据和时间线介绍品牌发展','品牌介绍'),
    duxi:sitePage('https://www.duxifinanzas.com/#/about','从品牌故事讲到在墨西哥运营的公司','品牌故事')
  }},
  {id:'help',name:'常见问题',entries:{
    tala:sitePage('https://talamexico.zendesk.com/hc/es-mx','可以搜索和分类找答案，仍有问题可提交工单','帮助中心首页'),
    nu:sitePage('https://nubank.com.mx/ayuda/','先搜索，再按信用卡、账户或申请条件找问题','产品问答'),
    baubap:sitePage('https://www.baubap.com/preguntas-frecuentes','把申请时查不查征信、借后是否影响信用分开答','常见问题'),
    cred:sitePage('https://credmex.mx/faq','按借款、还款和其他问题分组，分别列操作步骤','借款与还款帮助'),
    duxi:sitePage('https://www.duxifinanzas.com/#/help','从首页常见问题进入对应答案，也可按借还款分类查找','帮助中心')
  }}
];
const topicEntries=topic=>marketProfiles.map(p=>topic.entries[p.key]);
const missingCaptures=topic=>topicEntries(topic).filter(e=>e.verified&&(!e.capture||e.capture.partial));
const readerPages=topics.flatMap(t=>marketProfiles.flatMap(p=>{
  const item=t.entries[p.key];
  if(!item.capture)return [];
  return [{...item.capture,key:t.id==='home'?p.key:p.key+'-'+t.id,brand:p.key,color:p.color,
           name:p.name,url:item.url,topic:t.id,topicName:t.name}];
}));
const pageKey=(topic,brand)=>readerPages.find(p=>p.topic===topic&&p.brand===brand)?.key;
