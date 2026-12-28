'use strict';
// Old table identifiers stay with their brand, even when the columns are reordered.
const brandNotes={
  tala:{column:2,tag:'全球',points:[
    "家庭应急和小生意周转",
    "借款人可以选择还款期限",
    "按时还款有机会提高额度",
    "申请到还款都有自助答疑"
  ]},
  nu:{column:1,tag:'拉美',points:[
    "覆盖储蓄、消费和借款",
    "信用卡免年费，储蓄有收益",
    "用商户优惠鼓励日常刷卡",
    "说明存款保障和防骗措施"
  ]},
  baubap:{column:'baubap',tag:'本土',points:[
    "没有信用记录也能申请",
    "用手机数据评估借款申请",
    "按时还款和推荐朋友有奖励",
    "承诺不骚扰，也受理举报"
  ]},
  cred:{column:4,tag:'中资*',points:[
    "用分期缓解一次还清的压力",
    "自选金额和期数，先看利息",
    "结清可再申请，推荐有奖励",
    "提醒客户在应用内核实优惠"
  ]},
  duxi:{column:3,tag:'中资*',points:[
    "线上借款也有专人答疑",
    "借之前说明费用和还款条件",
    "按时还款有机会提额降息",
    "公开运营公司和登记信息"
  ]}
};
// A standalone topic page counts once. An article, PDF, embedded block or redirect
// provides context but is never counted as a standalone section.
const sitePage=(url,label,points,other={})=>({url,points,label,verified:true,...other});
const related=(status,url,label,points,other={})=>({points,status,url,label,verified:false,...other});
const opening={
  tala:['用家庭场景引出借款需求','多处卖点下都有下载按钮','用户故事后才列借款条件'],
  nu:['宣布成为银行，邀请注册','卡和账户各有详情入口','再列信用卡成本和账户收益'],
  baubap:['把“不查征信”放进大标题','列出 500–10,000 比索额度','下方给出两个商店入口'],
  cred:['圣诞主图下放下载入口','再讲额度、利率和分期','防骗提醒之后再讲邀请奖励'],
  duxi:['先讲安全、收费和还款方式','介绍顾问后再讲申请三步','评价后可查登记和防骗指南']
};
const topics=[
  {id:'home',name:'首页',entries:Object.fromEntries(marketProfiles.map(p=>[p.key,
    sitePage(p.url,'首页',opening[p.key],{capture:p,subtitle:p.action})
  ]))},
  {id:'safety',name:'科技与安全',entries:{
    tala:sitePage('https://talamobile.mx/tala-seguridad-y-confianza/','安全与信任',[
      '列出登记机构，说明各自管什么','明确说不会用通讯录联系亲友','有疑问可以直接发邮件或看问答']),
    nu:sitePage('https://blog.nu.com.mx/ayuda-nu/','Ayuda Nu 应急专题',[
      '手机丢了、怀疑被骗，分别给处理步骤','把识别骗局和举报放在一起','用视频演示卡片和账户的保护措施']),
    baubap:sitePage('https://www.baubap.com/sos','SOS 防诈与举报',[
      '开头就给举报邮箱','身份冒用、欺诈交易、强硬催收都可反映','再解释评估时会用到哪些资料']),
    cred:sitePage('https://credmex.mx/antiFraud','防骗指南',[
      '用六个相似图标考用户能否认出官方应用','收到私信优惠，要回 App 核对','单独提醒别把验证码交给对方'],{detail:'cred-detail.jpg',detailLabel:'真假应用辨认'}),
    duxi:sitePage('https://www.duxifinanzas.com/#/regulation','监管与安全',[
      '机构、保护措施、防骗指南各有入口','登记类型旁边就有查询链接','分别解释 CNBV 和 CONDUSEF 的职责'],{detail:'duxi-detail.jpg',detailLabel:'机构说明'})
  }},
  {id:'blog',name:'博客',entries:{
    tala:sitePage('https://talamobile.mx/blog/','博客列表',[
      '按家庭理财、经营生意和安全等主题找文章','把“借钱前先问自己五件事”写成清单','也讨论假期消费和家庭开销']),
    nu:sitePage('https://blog.nu.com.mx/','博客列表',[
      '从信用卡、账户等产品找使用说明','按节日选题，年底讲怎么安排一月开销','遇到陌生术语可查金融词典']),
    baubap:related('入口转向客服','https://blog.baubap.com/','核对跳转',[
      '首页导航和页脚都标有 Blog','本次点开进入客服页，未看到文章列表']),
    cred:sitePage('https://credmex.mx/blog','博客列表',[
      '用订阅等小额支出讲日常预算','防骗文既讲怎么认出假 App，也讲装错后怎么办'],{aux:['https://credmex.mx/blog/detail/identificar-aplicaciones-falsas-fraudes','看防骗文章']}),
    duxi:related('防骗内容在安全页','https://www.duxifinanzas.com/#/regulation','看安全页',[
      '想了解常见骗局，可进防骗指南','借款和还款操作放在帮助中心，未查到独立博客'])
  }},
  {id:'press',name:'公司动态',entries:{
    tala:sitePage('https://talamobile.mx/press/','媒体报道',[
      '用第三方报道介绍墨西哥借贷市场','当地小商家如何用贷款经营是其中一个选题','标明媒体和时间，可点开原报道']),
    nu:sitePage('https://blog.nu.com.mx/nu-mexico-una-financeira-solida-y-regulada-acerca-de-nu/','墨西哥业务动态',[
      '把墨西哥客户调研拆成几篇独立报道','分别讲谁在用、现金使用和储蓄习惯','调研数据来自客户自述，不能代替交易记录'],{aux:['https://blog.nu.com.mx/acerca-de-nu/prensa/','墨西哥媒体栏目']}),
    baubap:related('报道放在防骗页','https://www.baubap.com/sos','看报道出处',[
      '防骗页收录三篇外部报道','选题集中在问题借贷应用，未见独立新闻列表']),
    cred:related('大事记在公司介绍里','https://credmex.mx/about-us','看公司介绍',[
      '关于我们用时间线回顾公司发展','媒体曝光另放在资质页，未见独立新闻室'],{aux:['https://credmex.mx/complianceQualifications','看资质页']}),
    duxi:related('另设公益专题','https://www.duxifinanzas.com/#/public-welfare','看公益专题',[
      '单独介绍支持青少年足球赛的项目','这是一项活动的介绍，未见按日期汇总的新闻列表'])
  }},
  {id:'about',name:'关于我们',entries:{
    tala:sitePage('https://talamobile.mx/nosotros/','公司与团队',[
      '说明信用记录有限的人也能申请','介绍如何用手机数据评估申请','用团队和普惠金融目标交代业务背景']),
    nu:sitePage('https://blog.nu.com.mx/nubank/','墨西哥银行转型专题',[
      '介绍 Nu 在墨西哥如何成为银行','解释老客户的账户和用卡有什么变化','单列存款保护、信息安全和常见疑问'],{aux:['https://nubank.com.mx/gobierno-corporativo/','墨西哥公司治理']}),
    baubap:related('公司介绍在问答里','https://www.baubap.com/preguntas-frecuentes','查品牌问答',[
      '常见问题先介绍公司和服务','想看团队介绍要去招聘站，未核实独立的公司介绍页'],{aux:['https://careers.baubap.com/','看招聘站']}),
    cred:sitePage('https://credmex.mx/about-us','品牌介绍',[
      '公布品牌做事原则和经营数据','服务人数、最长借款期限和商店好评分开列','用大事记介绍品牌发展']),
    duxi:sitePage('https://www.duxifinanzas.com/#/about','品牌故事',[
      '交代由哪家墨西哥公司推出 Duxi','用品牌视频和团队介绍补充公司背景'])
  }},
  {id:'help',name:'常见问题',entries:{
    tala:sitePage('https://talamexico.zendesk.com/hc/es-mx','帮助中心首页',[
      '既可直接搜问题，也可按业务分类查','还款未显示的答复先提醒别重复付款','列出交易号、金额和时间等凭证要求','需要客服核查时，可以接着提交工单'],{aux:[marketProfiles.find(p=>p.key==='tala').proof[3],'看还款指引']}),
    nu:sitePage('https://nubank.com.mx/ayuda/','产品问答',[
      '搜索框放在产品分类之前','信用卡和账户分开查，申请条件也单列','遇到诈骗可另查紧急处理专题'],{aux:['https://blog.nu.com.mx/ayuda-nu/','看应急专题']}),
    baubap:sitePage('https://www.baubap.com/preguntas-frecuentes','常见问题',[
      '申请时查不查征信、借后是否影响信用分两题','额度、期限、月利率和年度总成本各有答案','获批金额不够怎么办也有单独一问']),
    cred:sitePage('https://credmex.mx/faq','借款与还款帮助',[
      '把借款和还款问题分组','解释点“申请”先看金额、期数和利息','再次确认才会放款，避免把试算当成借款']),
    duxi:sitePage('https://www.duxifinanzas.com/#/help','帮助中心',[
      '银行转账和 OXXO 门店缴费都有说明','已付款但状态没更新单独回答','有异议可从 App 内提交意见'])
  }},
  {id:'collection',name:'催收',entries:{
    tala:related('帮助文章与机构公告','https://talamexico.zendesk.com/hc/es-mx/articles/49449061616276--Qu%C3%A9-pasa-si-mi-cuenta-es-enviada-a-cobranza','读催收问答',[
      '问答解释逾期后谁会联系、如何协商','提醒按 App 内的收款信息付款','合作催收机构另用公告列出'],{aux:['https://talamobile.mx/wp-content/uploads/sites/5/2026/07/AVISO-DE-DATOS-DE-DESPACHOS-DE-COBRANZA-junio-eliminacion-delta.pdf','机构名单 PDF']}),
    nu:sitePage('https://nubank.com.mx/despachos-de-cobranza/','催收机构名录',[
      '机构简称下面列出公司注册全称','可对照电话号码和电子邮箱','列出可联系客户的人员姓名','标出更新日期，方便核对来电者身份'],{aux:['https://nubank.com.mx/une/','看申诉渠道']}),
    baubap:related('防骗页受理举报','https://www.baubap.com/sos','看举报入口',[
      '说明会通过邮件和通知提醒还款','承诺不用威胁、骚扰的方式追款','遇到强硬催收，可从 SOS 页举报']),
    cred:related('防骗页提示风险','https://credmex.mx/antiFraud','看防骗说明',[
      '提醒警惕威胁来电，不向陌生账户转账','有人称还款可以打折，要回 App 核实','未查到催收机构名录']),
    duxi:related('帮助中心受理投诉','https://www.duxifinanzas.com/#/help','看帮助中心',[
      '已付款但状态未变，可以先查还款问答','投诉可从 App 提交，说明事由和借款信息','未查到专门核验催收来电的页面'])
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
