'use strict';
const brandNotes={
  "tala": {
    "column": 2,
    "tag": "墨西哥地区",
    "points": [
      "把首次借款和下一次额度评估连起来。",
      "信用记录少也可以申请。借款人能选还款日、查看连续按时还款次数和下次评估条件。",
      "帮助中心把还款未入账单独列题，写明何时求助、需要哪些凭证。"
    ]
  },
  "nu": {
    "column": 1,
    "tag": "墨西哥地区",
    "points": [
      "把获客入口和老客户的日常服务放在同一个官网。",
      "信用卡讲消费成本，账户讲储蓄收益。优惠和产品变化给客户再次访问的理由。",
      "遇到可疑交易或催收来电，客户可查应急步骤和合作机构。"
    ]
  },
  "baubap": {
    "column": "baubap",
    "tag": "本土",
    "points": [
      "先回答两种顾虑，申请时查什么，借款后会不会被骚扰。",
      "区分申请时不查征信和借款后报送还款记录，说明如何用手机数据评估。",
      "防骗页接受身份冒用、欺诈交易和不当催收举报，让客户知道承诺落空时找谁。"
    ]
  },
  "cred": {
    "column": 4,
    "tag": "中资*",
    "points": [
      "把分期卖点解释成一笔可以自己核算的账。",
      "首页示例列出本金、每期金额和合计。帮助中心区分查看试算和确认放款。",
      "反诈页还提醒借款人，接到减免通知要回到应用核实收款信息。"
    ]
  },
  "duxi": {
    "column": 3,
    "tag": "中资*",
    "points": [
      "在申请前交代谁提供贷款，借款后还能找谁。",
      "应急用钱与计划开支对应不同需求。明确无需预付，并说明转账和便利店还款方式。",
      "把运营公司、登记入口和顾问服务时间公开，方便对照来电与平台身份。"
    ]
  }
};
const topics=[
  {
    "id": "home",
    "name": "首页",
    "entries": {
      "tala": {
        "url": "https://talamobile.mx/",
        "points": [
          "首屏引导下载，紧接着提醒只向 App 指定的账户付款。",
          "借款人能选还款日，也能查看后续提额条件。",
          "在客户故事后列出申请材料和年化总成本。"
        ],
        "label": "墨西哥首页",
        "verified": true,
        "subtitle": "下载 App 并申请",
        "image": "tala-home",
        "more": [
          "tala-loan",
          "tala-growth",
          "tala-share"
        ]
      },
      "nu": {
        "url": "https://nubank.com.mx/",
        "points": [
          "首屏宣布成为银行，并邀请用户用邮箱注册。",
          "信用卡可查年化总成本，储蓄账户可查年化总收益。",
          "现有客户可在 App 内咨询，其他访客可通过社交账号联系。"
        ],
        "label": "墨西哥首页",
        "verified": true,
        "subtitle": "填写邮箱开始注册",
        "image": "nu-home"
      },
      "baubap": {
        "url": "https://www.baubap.com/",
        "points": [
          "首屏强调不查征信，后文说明仍需用手机完成评估。",
          "介绍手机评估时一并承诺不骚扰催收。",
          "按时还款返现和好友推荐各有单独入口。"
        ],
        "label": "首页",
        "verified": true,
        "subtitle": "点击“申请借款”",
        "image": "baubap-home",
        "more": [
          "baubap-loan",
          "baubap-share"
        ]
      },
      "cred": {
        "url": "https://credmex.mx/",
        "points": [
          "圣诞主图介绍最高 5 万比索的贷款与分期选择。",
          "把申请额度、选择借款和收款分成三步。",
          "页脚用借款 1,000 比索举例，列出 8 期还款额和合计。"
        ],
        "label": "首页",
        "verified": true,
        "subtitle": "选择应用商店下载",
        "image": "cred-home"
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/",
        "points": [
          "先说应急和计划用款，再说明费用与还款渠道。",
          "把申请、审核和收款分开讲，提醒先备好身份证件。",
          "首页同时提供顾问电话、登记资料和反诈指南入口。"
        ],
        "label": "首页",
        "verified": true,
        "subtitle": "选择应用商店下载",
        "image": "duxi-home"
      }
    }
  },
  {
    "id": "safety",
    "name": "科技与安全",
    "entries": {
      "tala": {
        "url": "https://talamobile.mx/tala-seguridad-y-confianza/",
        "points": [
          "列出登记机构，说明各自管什么。",
          "明确说不会用通讯录联系亲友。",
          "有疑问可以直接发邮件或看问答。"
        ],
        "label": "安全与信任",
        "verified": true,
        "image": "tala-safety"
      },
      "nu": {
        "url": "https://blog.nu.com.mx/ayuda-nu/",
        "points": [
          "应急指南按具体事件提供处理步骤，诈骗识别按接触渠道查找。",
          "按产品筛选安全工具，问答覆盖假客服、陌生消费和手机丢失。"
        ],
        "label": "应急与反诈",
        "verified": true,
        "image": "nu-safety"
      },
      "baubap": {
        "url": "https://www.baubap.com/sos",
        "points": [
          "先选身份冒用、欺诈交易或不当催收，再提交举报。",
          "说明如何评估还款能力，并承诺不以威胁、骚扰等方式催收。"
        ],
        "label": "防诈与举报",
        "verified": true,
        "image": "baubap-safety"
      },
      "cred": {
        "url": "https://credmex.mx/antiFraud",
        "points": [
          "接到催款或折扣通知，先在 App 内核对还款信息。",
          "用假应用图标、诈骗消息和转账要求演示骗局。",
          "提供举报电话、服务时段和官方社交账号。"
        ],
        "label": "反欺诈 · 中文译图",
        "verified": true,
        "image": "cred-safety",
        "more": [
          "cred-register"
        ]
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/#/regulation",
        "points": [
          "区分公司登记和反洗钱监管，附登记查询入口。",
          "分开讲信息、账户和资金保护，列出防骗做法和核实电话。"
        ],
        "label": "监管与安全",
        "verified": true,
        "image": "duxi-safety"
      }
    }
  },
  {
    "id": "blog",
    "name": "博客",
    "entries": {
      "tala": {
        "url": "https://talamobile.mx/blog/",
        "points": [
          "用家庭开支和财务压力切入借款前的判断。",
          "栏目还覆盖小生意、账户安全和 App 使用。"
        ],
        "label": "墨西哥博客",
        "verified": true,
        "image": "tala-blog"
      },
      "nu": {
        "url": "https://blog.nu.com.mx/",
        "points": [
          "从节日消费、家庭预算等场景讲如何管钱。",
          "用专题解释转为银行，另设本地公司报道栏目。",
          "信用卡年费、分期和用卡问题进入热门阅读。"
        ],
        "label": "墨西哥博客",
        "verified": true,
        "image": "nu-blog"
      },
      "baubap": {
        "points": [
          "博客入口跳转至客服，未见可浏览的文章列表。"
        ],
        "url": "https://blog.baubap.com/",
        "label": "核对跳转",
        "verified": false,
        "related": "baubap-contact"
      },
      "cred": {
        "url": "https://credmex.mx/blog",
        "points": [
          "博客内设新闻稿栏目，也收录贷款指南和生活预算文章。",
          "单列谁在运营平台、怎样核验资质和未还款的后果。",
          "文章列表可按财务、生活、新闻稿和活动筛选。"
        ],
        "label": "博客",
        "verified": true,
        "aux": [
          "https://credmex.mx/blog/detail/identificar-aplicaciones-falsas-fraudes",
          "看防骗文章"
        ],
        "image": "cred-blog"
      },
      "duxi": {
        "points": [
          "防骗指南放在监管与安全页，借还款操作见帮助中心。"
        ],
        "url": "https://www.duxifinanzas.com/#/regulation",
        "label": "看安全页",
        "verified": false,
        "related": "duxi-safety"
      }
    }
  },
  {
    "id": "press",
    "name": "公司动态",
    "entries": {
      "tala": {
        "url": "https://talamobile.mx/press/",
        "points": [
          "用第三方报道介绍墨西哥借贷市场。",
          "当地小商家如何用贷款经营是其中一个选题。",
          "标明媒体和时间，可点开原报道。"
        ],
        "label": "媒体报道",
        "verified": true,
        "image": "tala-press"
      },
      "nu": {
        "url": "https://blog.nu.com.mx/acerca-de-nu/prensa/",
        "points": [
          "在墨西哥博客单设新闻与媒体列表，涵盖发卡、融资与企业动态。",
          "文章卡片显示日期和摘要，报道时间与事件发生时间需要分开看。"
        ],
        "label": "新闻与媒体",
        "verified": true,
        "aux": [
          "https://blog.nu.com.mx/nu-mexico-una-financeira-solida-y-regulada-acerca-de-nu/",
          "客户研究"
        ],
        "image": "nu-press"
      },
      "baubap": {
        "points": [
          "防诈页引用外部媒体报道，没有独立的公司动态列表。"
        ],
        "url": "https://www.baubap.com/sos",
        "label": "看报道出处",
        "verified": false,
        "related": "baubap-safety"
      },
      "cred": {
        "points": [
          "新闻稿可在博客内筛选，公司历程收在品牌介绍中。"
        ],
        "url": "https://credmex.mx/about-us",
        "label": "看公司介绍",
        "verified": false,
        "aux": [
          "https://credmex.mx/complianceQualifications",
          "看资质页"
        ],
        "more": [
          "cred-blog",
          "cred-register"
        ],
        "related": "cred-blog"
      },
      "duxi": {
        "points": [
          "官网有社区足球赞助专题，未见汇集多条动态的列表。"
        ],
        "url": "https://www.duxifinanzas.com/#/public-welfare",
        "label": "看公益专题",
        "verified": false,
        "related": "duxi-community"
      }
    }
  },
  {
    "id": "about",
    "name": "关于我们",
    "entries": {
      "tala": {
        "url": "https://talamobile.mx/nosotros/",
        "points": [
          "交代服务对象、手机评估方式和团队。",
          "这里写 300 至 10,000 比索，首页写累积借款记录后最高 22,000 比索。",
          "两页适用条件没有放在一起，容易让人混淆首次额度和成长上限。"
        ],
        "label": "关于 Tala",
        "verified": true,
        "image": "tala-about"
      },
      "nu": {
        "url": "https://nubank.com.mx/etica-y-compliance/",
        "points": [
          "墨西哥站有道德与合规说明，未找到独立的当地公司介绍页。"
        ],
        "label": "道德与合规",
        "verified": false,
        "aux": [
          "https://blog.nu.com.mx/nubank/",
          "银行转型"
        ],
        "related": "nu-ethics"
      },
      "baubap": {
        "points": [
          "公司介绍收在常见问题中，招聘站另有团队资料。"
        ],
        "url": "https://www.baubap.com/preguntas-frecuentes",
        "label": "查品牌问答",
        "verified": false,
        "aux": [
          "https://careers.baubap.com/",
          "看招聘站"
        ],
        "more": [
          "baubap-help"
        ],
        "related": "baubap-help"
      },
      "cred": {
        "url": "https://credmex.mx/about-us",
        "points": [
          "披露运营时长、累计服务客户数和满意度等自报数据。",
          "按时间回顾应用上线、公司登记、品牌更新和客服改进。",
          "提供品牌资料入口，供外部查找标识和使用规范。"
        ],
        "label": "关于 Credmex",
        "verified": true,
        "image": "cred-about"
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/#/about",
        "points": [
          "交代 Duxi 和运营公司的关系，以及公司在墨西哥的业务。",
          "用媒体文章和用款场景介绍品牌如何服务个人借款人。"
        ],
        "label": "关于我们",
        "verified": true,
        "image": "duxi-about"
      }
    }
  },
  {
    "id": "help",
    "name": "常见问题",
    "entries": {
      "tala": {
        "url": "https://talamexico.zendesk.com/hc/es-mx",
        "points": [
          "可直接搜问题，也可按申请、收款与还款等六类查找。",
          "账号、活动权益和技术故障都有单独入口。",
          "查不到答案可以提交求助请求。",
          "还款指引按凭证日期认定还款，超过 24 小时仍未入账时提醒别重复付款。"
        ],
        "label": "帮助中心",
        "verified": true,
        "aux": [
          "https://talamexico.zendesk.com/hc/es-mx/articles/49451023594644--Por-qu%C3%A9-no-se-refleja-mi-pago",
          "看还款指引"
        ],
        "image": "tala-help"
      },
      "nu": {
        "url": "https://nubank.com.mx/ayuda/",
        "points": [
          "信用卡、储蓄账户、个人贷款各有问答入口。",
          "另列申请要求、手机钱包和税务证明等具体事项。",
          "热门问题列出申请条件、审批依据和分期付款。"
        ],
        "label": "常见问题",
        "verified": true,
        "aux": [
          "https://blog.nu.com.mx/ayuda-nu/",
          "看应急专题"
        ],
        "image": "nu-help"
      },
      "baubap": {
        "url": "https://www.baubap.com/preguntas-frecuentes",
        "points": [
          "把还款入账、延期和提前还款分开解答。",
          "具体列出权限卡住、申请被拒、假冒应用和账号找回等问题。"
        ],
        "label": "常见问题",
        "verified": true,
        "image": "baubap-help"
      },
      "cred": {
        "url": "https://credmex.mx/faq",
        "points": [
          "先分借款、还款和其他问题，再按申请进度细分。",
          "单列申请被拒后如何再次申请、到账金额不符和能否取消借款。",
          "官网答复说明，查看试算结果后还需要确认放款。"
        ],
        "label": "帮助中心",
        "verified": true,
        "image": "cred-help"
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/#/help",
        "points": [
          "把公司、借款、还款和其他问题分为四类。",
          "先展开公司说明，问答下方列出顾问电话和服务时间。"
        ],
        "label": "帮助中心",
        "verified": true,
        "image": "duxi-help"
      }
    }
  },
  {
    "id": "collection",
    "name": "催收",
    "entries": {
      "tala": {
        "points": [
          "帮助中心有催收问答，合作机构名单以 PDF 公告提供。"
        ],
        "url": "https://talamexico.zendesk.com/hc/es-mx/articles/49449061616276--Qu%C3%A9-pasa-si-mi-cuenta-es-enviada-a-cobranza",
        "label": "读催收问答",
        "verified": false,
        "aux": [
          "https://talamobile.mx/wp-content/uploads/sites/5/2026/07/AVISO-DE-DATOS-DE-DESPACHOS-DE-COBRANZA-junio-eliminacion-delta.pdf",
          "机构名单 PDF"
        ],
        "more": [
          "tala-help"
        ],
        "related": "tala-help"
      },
      "nu": {
        "url": "https://nubank.com.mx/despachos-de-cobranza/",
        "points": [
          "默认列出四家合作机构，展开可核对机构全称和联系方式。",
          "另有 REDECO 公告下载及协商入口。"
        ],
        "label": "催收机构名录",
        "verified": true,
        "aux": [
          "https://nubank.com.mx/une/",
          "看申诉渠道"
        ],
        "image": "nu-collection"
      },
      "baubap": {
        "points": [
          "不当催收举报和联络原则收在防诈页。"
        ],
        "url": "https://www.baubap.com/sos",
        "label": "看举报入口",
        "verified": false,
        "related": "baubap-safety"
      },
      "cred": {
        "points": [
          "反诈页指导用户核实可疑催款、还款折扣和收款账户。"
        ],
        "url": "https://credmex.mx/antiFraud",
        "label": "看防骗说明",
        "verified": false,
        "more": [
          "cred-safety"
        ],
        "related": "cred-safety"
      },
      "duxi": {
        "points": [
          "还款状态和投诉渠道收在帮助中心，未见独立催收名录。"
        ],
        "url": "https://www.duxifinanzas.com/#/help",
        "label": "看帮助中心",
        "verified": false,
        "more": [
          "duxi-help"
        ],
        "related": "duxi-help"
      }
    }
  }
];
const topicEntries=topic=>marketProfiles.map(p=>topic.entries[p.key]);
const missingCaptures=topic=>topicEntries(topic).filter(e=>e.verified&&!e.image);
// Keep the archived group screenshot out of the Mexico report and reader.
const readerPages=Object.entries(pictures).filter(([id])=>id!=='nu-group').map(([id,c])=>{
  const b=marketProfiles.find(b=>b.key===c.brand);
  const tab=topics.find(t=>t.entries[c.brand].image===id);
  const primary=tab?.entries[c.brand].verified;
  const topic=primary?tab.id:id.split('-')[1];
  const key=topic==='home'?c.brand:id;
  return {...c,id,key,name:b.name,color:b.color,topic,topicName:topic==='home'?'首页':c.name,proof:topic==='home'?b.proof:null};
}).sort((a,b)=>marketProfiles.findIndex(p=>p.key===a.brand)-marketProfiles.findIndex(p=>p.key===b.brand));
const getPage=id=>readerPages.find(p=>p.id===id);
const pageKey=(topic,brand)=>getPage(topics.find(t=>t.id===topic)?.entries[brand].image)?.key;
