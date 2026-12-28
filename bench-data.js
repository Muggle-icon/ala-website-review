'use strict';
const brandNotes={
  "tala": {
    "column": 2,
    "tag": "全球",
    "points": [
      "信用记录少也能申请。客户故事讲家庭应急和小店进货。",
      "借款人可在获批条件内选还款日，也可提前还一部分。",
      "老客户可查连续按时还款次数、额度评估结果和下次评估条件。",
      "还款未入账时，帮助中心说明等待时间、所需凭证和求助渠道。"
    ]
  },
  "nu": {
    "column": 1,
    "tag": "拉美",
    "points": [
      "用免年费信用卡和计息账户，覆盖日常消费和储蓄。",
      "信用卡列年化总成本，储蓄账户列年化收益，分别提供明细。",
      "向持卡人提供商户优惠，例如电影票买一送一，附使用条件。",
      "公开催收机构名录、电话及邮箱，方便客户核对来电。"
    ]
  },
  "baubap": {
    "column": "baubap",
    "tag": "本土",
    "points": [
      "主打申请时不查征信，借款后仍会报送按时还款记录。",
      "用手机数据评估申请，仍需身份证件和银行账户。",
      "还款返现限指定客户。推荐奖励要等好友首笔借款到账。",
      "承诺不骚扰催收，设专门渠道受理身份冒用和不当催收举报。"
    ]
  },
  "cred": {
    "column": 4,
    "tag": "中资*",
    "points": [
      "主推分期还款，用同一笔借款列出每期金额和总还款额。",
      "申请时先看试算结果，确认借款信息后才进入放款环节。",
      "圣诞活动引导新客下载，老客户可查邀请好友的奖励。",
      "提醒用户回到 App 核实还款折扣，并提供诈骗举报渠道。"
    ]
  },
  "duxi": {
    "column": 3,
    "tag": "中资*",
    "points": [
      "用临时开支和计划消费举例，强调借款前无需预付费用。",
      "写明可转账或到 OXXO 门店还款，方便借款人选择渠道。",
      "老客户可在成长专区查看还款记录和信用额度的变化。",
      "公布墨西哥运营公司、登记查询入口、顾问电话和服务时段。"
    ]
  }
};
// Verified counts independent pages, even when only an official link is available.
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
        "verified": true
      },
      "nu": {
        "url": "https://blog.nu.com.mx/ayuda-nu/",
        "points": [
          "手机丢了、怀疑被骗，分别给处理步骤。",
          "把识别骗局和举报放在一起。",
          "用视频演示卡片和账户的保护措施。"
        ],
        "label": "Ayuda Nu 应急专题",
        "verified": true
      },
      "baubap": {
        "url": "https://www.baubap.com/sos",
        "points": [
          "开头就给举报邮箱。",
          "身份冒用、欺诈交易、不当催收都可反映。",
          "再解释评估时会用到哪些资料。"
        ],
        "label": "SOS 防诈与举报",
        "verified": true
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
          "点击博客后实际进入客服页，未见文章列表。",
          "可通过 WhatsApp 或网页聊天咨询借款、还款和账户。"
        ],
        "status": "实际跳转至客服",
        "url": "https://blog.baubap.com/",
        "label": "核对跳转",
        "verified": false,
        "image": "baubap-contact"
      },
      "cred": {
        "url": "https://credmex.mx/blog",
        "points": [
          "博客内设新闻稿栏目，也收录贷款指南和生活预算文章。",
          "单列谁在运营平台、怎样核验资质和未还款的后果。",
          "文章列表可按财务、生活、新闻稿和活动筛选。"
        ],
        "label": "博客 · 列表节选",
        "verified": true,
        "aux": [
          "https://credmex.mx/blog/detail/identificar-aplicaciones-falsas-fraudes",
          "看防骗文章"
        ],
        "image": "cred-blog"
      },
      "duxi": {
        "points": [
          "想了解常见骗局，可进防骗指南。",
          "借款和还款操作放在帮助中心，未查到独立博客。"
        ],
        "status": "防骗内容在安全页",
        "url": "https://www.duxifinanzas.com/#/regulation",
        "label": "看安全页",
        "verified": false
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
        "verified": true
      },
      "nu": {
        "url": "https://blog.nu.com.mx/acerca-de-nu/prensa/",
        "points": [
          "发布墨西哥信用卡发卡进展等业务消息。",
          "本地客户研究另有栏目，介绍现金使用和储蓄习惯。",
          "研究基于客户自述，无法代表全体墨西哥居民。"
        ],
        "label": "墨西哥媒体栏目",
        "verified": true,
        "aux": [
          "https://blog.nu.com.mx/nu-mexico-una-financeira-solida-y-regulada-acerca-de-nu/",
          "客户研究"
        ]
      },
      "baubap": {
        "points": [
          "防骗页收录三篇外部报道。",
          "选题集中在问题借贷应用，未见独立新闻列表。"
        ],
        "status": "报道放在防骗页",
        "url": "https://www.baubap.com/sos",
        "label": "看报道出处",
        "verified": false
      },
      "cred": {
        "points": [
          "公司历程写在品牌介绍里，博客可筛选新闻稿。",
          "资质页收录媒体报道，未核实独立的新闻列表。"
        ],
        "status": "大事记在公司介绍里",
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
        ]
      },
      "duxi": {
        "points": [
          "单独介绍对墨西哥青少年足球赛的支持及参与对象。",
          "这是单项活动专题，未核实独立的新闻列表。"
        ],
        "status": "单项活动专题",
        "url": "https://www.duxifinanzas.com/#/public-welfare",
        "label": "看公益专题",
        "verified": false,
        "image": "duxi-community"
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
          "说明信用记录有限的人也能申请。",
          "介绍如何用手机数据评估申请。",
          "用团队和普惠金融目标交代业务背景。"
        ],
        "label": "公司与团队",
        "verified": true
      },
      "nu": {
        "url": "https://nubank.com.mx/etica-y-compliance/",
        "points": [
          "墨西哥站分别公开员工和供应商行为准则，列出违规举报渠道。",
          "当地银行转型专题解释客户权益。两页均未计为独立公司简介。"
        ],
        "label": "道德与合规",
        "verified": false,
        "aux": [
          "https://blog.nu.com.mx/nubank/",
          "银行转型"
        ],
        "status": "公司治理相关页",
        "image": "nu-ethics"
      },
      "baubap": {
        "points": [
          "常见问题先介绍公司和服务。",
          "想看团队介绍要去招聘站，未核实独立的公司介绍页。"
        ],
        "status": "公司介绍在问答里",
        "url": "https://www.baubap.com/preguntas-frecuentes",
        "label": "查品牌问答",
        "verified": false,
        "aux": [
          "https://careers.baubap.com/",
          "看招聘站"
        ],
        "more": [
          "baubap-help"
        ]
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
          "问答解释逾期后谁会联系、如何协商。",
          "提醒按 App 内的收款信息付款。",
          "合作催收机构另用公告列出。"
        ],
        "status": "帮助文章与机构公告",
        "url": "https://talamexico.zendesk.com/hc/es-mx/articles/49449061616276--Qu%C3%A9-pasa-si-mi-cuenta-es-enviada-a-cobranza",
        "label": "读催收问答",
        "verified": false,
        "aux": [
          "https://talamobile.mx/wp-content/uploads/sites/5/2026/07/AVISO-DE-DATOS-DE-DESPACHOS-DE-COBRANZA-junio-eliminacion-delta.pdf",
          "机构名单 PDF"
        ],
        "more": [
          "tala-help"
        ]
      },
      "nu": {
        "url": "https://nubank.com.mx/despachos-de-cobranza/",
        "points": [
          "机构简称下面列出公司注册全称。",
          "可对照电话号码和电子邮箱。",
          "列出可联系客户的人员姓名。",
          "标出更新日期，方便核对来电者身份。"
        ],
        "label": "催收机构名录",
        "verified": true,
        "aux": [
          "https://nubank.com.mx/une/",
          "看申诉渠道"
        ]
      },
      "baubap": {
        "points": [
          "说明会通过邮件和通知提醒还款。",
          "承诺不用威胁、骚扰的方式追款。",
          "遇到不当催收，可从 SOS 页举报。"
        ],
        "status": "防骗页受理举报",
        "url": "https://www.baubap.com/sos",
        "label": "看举报入口",
        "verified": false
      },
      "cred": {
        "points": [
          "提醒警惕威胁来电，不向陌生账户转账。",
          "有人称还款可以打折，要回 App 核实。",
          "未查到催收机构名录。"
        ],
        "status": "防骗页提示风险",
        "url": "https://credmex.mx/antiFraud",
        "label": "看防骗说明",
        "verified": false,
        "more": [
          "cred-safety"
        ]
      },
      "duxi": {
        "points": [
          "已付款但状态未变，可以先查还款问答。",
          "投诉可从 App 提交，说明事由和借款信息。",
          "未查到专门核验催收来电的页面。"
        ],
        "status": "帮助中心受理投诉",
        "url": "https://www.duxifinanzas.com/#/help",
        "label": "看帮助中心",
        "verified": false,
        "more": [
          "duxi-help"
        ]
      }
    }
  }
];
const topicEntries=topic=>marketProfiles.map(p=>topic.entries[p.key]);
const missingCaptures=topic=>topicEntries(topic).filter(e=>e.verified&&!e.image);
const readerPages=Object.entries(pictures).map(([id,c])=>{
  const b=marketProfiles.find(b=>b.key===c.brand);
  const tab=topics.find(t=>t.entries[c.brand].image===id);
  const primary=tab?.entries[c.brand].verified;
  const topic=primary?tab.id:id.split('-')[1];
  const key=topic==='home'?c.brand:id;
  return {...c,id,key,name:b.name,color:b.color,topic,topicName:topic==='home'?'首页':c.name,proof:topic==='home'?b.proof:null};
}).sort((a,b)=>marketProfiles.findIndex(p=>p.key===a.brand)-marketProfiles.findIndex(p=>p.key===b.brand));
const getPage=id=>readerPages.find(p=>p.id===id);
const pageKey=(topic,brand)=>getPage(topics.find(t=>t.id===topic)?.entries[brand].image)?.key;
