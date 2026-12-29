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
          "把第一次借款和下一次提额连起来",
          "用 App 里的还款记录对照上次额度和下次评估条件，借款人能看到按时还款的长期价值。",
          "从小店补货到毕业开支，客户故事讲钱用在哪。页尾再分两款产品列出利率和年化总成本。"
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
          "同时回答“借钱花多少”和“存钱赚多少”",
          "首页以成为银行的消息开场，信用卡和储蓄账户并排展示，分别能查年化总成本和年化总收益。",
          "新客可留邮箱注册，已有客户能找到 App 客服，合同、投诉和催收也有专门入口。"
        ],
        "label": "墨西哥首页",
        "verified": true,
        "subtitle": "填写邮箱开始注册",
        "image": "nu-home"
      },
      "baubap": {
        "url": "https://www.baubap.com/",
        "points": [
          "回应两种顾虑，能否借到、会否被骚扰",
          "首屏强调不查征信，接着解释怎样用手机信息评估，以及平台如何使用个人资料。",
          "Tala 强调下次额度，Baubap 则把按时还款的好处写成返还部分利息，并配上用户经历。"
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
          "把“灵活分期”拆成一笔可以复算的账",
          "从节日用款讲到金额、期限和期数怎么选，再分开说明申请额度、借款和收款。",
          "页尾举例，借 1,000 比索，分 8 期，每期 207.50 比索，合计还 1,660 比索。每期负担和总支出一目了然。"
        ],
        "label": "首页",
        "verified": true,
        "subtitle": "选择应用商店下载",
        "image": "cred-home"
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/",
        "points": [
          "申请之前就能判断还款是否方便",
          "从临时周转和小生意备货讲起，提前说明无需预付费用，可转账或到 OXXO 门店还款。",
          "顾问服务是产品卖点之一。页面还给出工作时间、电话、办公地址和地图，下载前就能先咨询。"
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
          "把隐私承诺讲到“会联系谁”",
          "在公司登记和数据保护说明之后，明确借款事务只与本人沟通，回应通讯录里的亲友会不会被打扰。",
          "墨西哥区负责人出镜讲防骗，从辨认仿冒应用到识别预付费要求，最后给出核实渠道。"
        ],
        "label": "安全与信任",
        "verified": true,
        "image": "tala-safety"
      },
      "nu": {
        "url": "https://blog.nu.com.mx/ayuda-nu/",
        "points": [
          "像一个处理紧急情况的工具箱",
          "丢卡、陌生消费和转账受阻可按事件查。收到可疑消息，也能从电话或短信等接触渠道查骗局。",
          "再按信用卡、账户筛选可用的保护工具，用户能找到与自己产品对应的处置方法。"
        ],
        "label": "应急与反诈",
        "verified": true,
        "image": "nu-safety"
      },
      "baubap": {
        "url": "https://www.baubap.com/sos",
        "points": [
          "连平台自身的催收行为也能举报",
          "身份冒用、欺诈交易和不当催收共用首屏举报入口，借款人可以直接反映自己遇到的事。",
          "后文从收费、资料使用和催款方式辨别违规平台，再说明怎么向应用商店举报仿冒应用。"
        ],
        "label": "防诈与举报",
        "verified": true,
        "image": "baubap-safety"
      },
      "cred": {
        "url": "https://credmex.mx/antiFraud",
        "points": [
          "让用户拿着收到的消息逐项比对",
          "假应用图标、聊天记录和收款提示都有实例，连催款时承诺减免的情形也单独说明。",
          "页面提醒用户回到 App 核实收款信息。开头有举报电话和服务时间，末尾可核对官方账号。"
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
          "从核实公司身份一直讲到正式投诉",
          "分别说明 CNBV 和 CONDUSEF 的职责，提供登记查询，再解释信息、账户和资金如何受保护。",
          "页脚把用户服务专员部门（UNE）与普通客服并排列出，直接展示负责人、电话和邮箱。"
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
          "把家庭理财做成能跟着练的日常任务",
          "从父母的理财习惯、育儿和假期开销切入，用财务压力自测和借款前五问帮助读者判断是否该借。",
          "“每月挑战”给出具体任务，读者还可以继续练习储蓄、准备应急金和管理债务。"
        ],
        "label": "墨西哥博客",
        "verified": true,
        "image": "tala-blog"
      },
      "nu": {
        "url": "https://blog.nu.com.mx/",
        "points": [
          "教客户用好产品，也解释银行转型",
          "信用卡年费、免息分期和年度财务回顾都有使用指南。银行转型另设专题，集中回答变化对客户的影响。",
          "墨西哥专栏用客户数据讨论现金使用、女性客户占比和财务压力，呈现当地人的用钱习惯。"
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
          "把用户最犹豫的问题放进必读推荐",
          "“平台合法吗”“停止还款会怎样”直接出现在选题里，读者可继续查运营公司、信用记录和还款能力。",
          "新闻稿和借款指南共用文章库，还能按类别查找假应用辨别、个人资料保护和节日预算等文章。"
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
          "把外部媒体的报道集中给读者看",
          "按媒体来源展示报道，既有融资和榜单，也有墨西哥女性创业、小商户用款等本地话题。",
          "读完报道后，记者可直接联系媒体团队，求职者也能转到招聘和公司介绍。"
        ],
        "label": "媒体报道",
        "verified": true,
        "image": "tala-press"
      },
      "nu": {
        "url": "https://blog.nu.com.mx/acerca-de-nu/prensa/",
        "points": [
          "用自己的博客持续记录墨西哥业务",
          "Tala 汇集外部报道，Nu 在自有栏目发布发卡、融资和团队故事，每篇都带日期与摘要。",
          "发卡量文章在摘要中就写明统计季度，读者可以对照时间看业务进展。"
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
          "先讲传统信贷遗漏了哪些人",
          "用“做什么、怎么做、为什么”解释信用记录有限的人如何通过手机申请，以及平台如何评估。",
          "再介绍墨西哥区负责人、团队和投资方，把服务理念落实到负责这项业务的人。"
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
        "url": "https://careers.baubap.com/",
        "points": [
          "从员工视角介绍公司和工作方式",
          "官方招聘页把小额信贷使命和办公室实景放在一起，再写远程协作、带薪休假和设备补贴。",
          "岗位列表后接团队分布地图、成立年份和人员规模。暂无合适空缺时，求职者仍可留下联系方式。"
        ],
        "label": "招聘站的公司介绍",
        "verified": true,
        "image": "baubap-about",
        "aux": [
          "https://www.baubap.com/preguntas-frecuentes",
          "查品牌问答"
        ],
        "more": [
          "baubap-help"
        ]
      },
      "cred": {
        "url": "https://credmex.mx/about-us",
        "points": [
          "用一条时间线讲清公司怎么走到今天",
          "先列经营天数、累计服务人数等数据，再按时间展示应用上架、公司登记、品牌更新和客户体验委员会成立。",
          "末尾开放品牌资源中心，需要引用品牌的媒体和合作方可以查标志与配色规范。"
        ],
        "label": "关于 Credmex",
        "verified": true,
        "image": "cred-about"
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/#/about",
        "points": [
          "先说清谁在运营，再讲服务了谁",
          "开篇把 Duxi 和运营公司 Vertrauen Financiera 对应起来，交代办公地点、团队及借款条件。",
          "媒体报道和品牌承诺之后，用经营、学习和门店备货的短视频，说明“陪伴成长”具体指哪些需求。"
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
          "查不到答案也能直接发起求助",
          "顶部有搜索框和留言入口，中间按安全、账户、申请、收付款、活动权益和技术支持分成六类。",
          "还款未入账单独列题，写明何时求助、准备哪些凭证。页面底部可直接提交请求。"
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
          "产品多，问题也能按具体事项查",
          "信用卡、账户和贷款各有入口，手机钱包、税务证明等跨产品事项也能单独查找。",
          "热门问题覆盖申请条件、审批依据和免息分期，页尾还列出 App 聊天、电话和正式申诉渠道。"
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
          "把延期和操作失败后的选择讲得最细",
          "仅延期就能分别查怎么办理、能否取消、是否收费和能否再次延期。提前还款也按日期与次数拆开。",
          "从权限卡住、证件过期到手机遗失和冒名来电，都有对应问题和后续求助入口。"
        ],
        "label": "常见问题",
        "verified": true,
        "image": "baubap-help"
      },
      "cred": {
        "url": "https://credmex.mx/faq",
        "points": [
          "围绕借款决定还能不能改来组织问答",
          "按申请、审核、被拒、到账和提额展开，申请人可以直接找自己卡住的那一步。",
          "试算和确认借款有明确区分，被拒多久能再申请、放款能否取消、到账金额不符怎么办也分别列出。"
        ],
        "label": "帮助中心",
        "verified": true,
        "image": "cred-help"
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/#/help",
        "points": [
          "先回答“Duxi 是谁”，再讲怎么办理",
          "默认展开公司身份问题，一条回答里就能看到运营主体、借款额度及费用，再按借款或还款查具体操作。",
          "问答后先给顾问电话和服务时间，页脚另列用户服务专员部门（UNE）的负责人和联系方式。"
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
          "五家中只有 Nu 把催收机构做成独立网页名录",
          "先提醒客户核对来电方，再列出四家获授权机构。展开名称就能查公司和联系方式，无需先下载文件。",
          "名录后提供 REDECO 公告和协商入口，从辨认来电到继续处理欠款都能在这一页找到下一步。"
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
