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
          "把按时还款的好处讲到下一笔借款",
          "页面用上次 2,000 比索、下次 3,200 比索做示例，同时注明提额仍需审批。",
          "店主的补货故事解释了提额的用途。对反复进货的人，下一笔能否周转也是选平台的理由。"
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
          "产品能对照，机构身份却有两种说法",
          "免年费信用卡和计息账户并排展示。用户可分别查用卡的年化总成本和存款的年化总收益。",
          "首屏宣布成为银行，问答仍写“大众金融公司”。仅凭这张首页截图，读者无法判断哪种表述适用。"
        ],
        "label": "墨西哥首页",
        "verified": true,
        "subtitle": "填写邮箱开始注册",
        "image": "nu-home"
      },
      "baubap": {
        "url": "https://www.baubap.com/",
        "points": [
          "申请前就回答“借了会不会被骚扰”",
          "介绍怎样用手机评估时，平台同时承诺不滥用资料催收，直接回应用户对授权的顾虑。",
          "首页选用的老客评价也谈到没被催款、按时还款拿到返现。评论回应了借款后的体验。"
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
          "分期要多付多少钱，到页脚才算得清",
          "正文强调分期能减轻单次还款负担，却没在选择金额和期限的地方展示总支出。",
          "页脚举例，借 1,000 比索，每半月还 207.50，8 期共还 1,660，多付 660 比索。"
        ],
        "label": "首页",
        "verified": true,
        "subtitle": "选择应用商店下载",
        "image": "cred-home"
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/",
        "points": [
          "还款渠道写得清楚，客服时间却对不上",
          "申请步骤前就写清可转账或到 OXXO 门店还款，习惯线下付款的人能提前判断是否方便。",
          "首页写工作日 9:30 至 19:00，帮助页写工作日 9:00 至 18:00、周六也有人接听。两页列的电话号码也不同。"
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
          "隐私承诺具体到是否会联系亲友",
          "页面解释手机数据用于建立信用档案，并承诺只和借款人本人沟通，不联系通讯录里的亲友。",
          "遇到代办贷款或放款前收费，用户能对照官方列出的行为判断对方是否可疑。"
        ],
        "label": "安全与信任",
        "verified": true,
        "image": "tala-safety"
      },
      "nu": {
        "url": "https://blog.nu.com.mx/ayuda-nu/",
        "points": [
          "按事件查应急办法，按渠道识别诈骗",
          "丢卡或发现陌生消费，可以按事件找处理步骤。收到可疑消息，则从接触渠道排查骗局。",
          "用户还可按所持产品查防护工具。页尾提醒，阅读指引后仍需另行提交正式举报。"
        ],
        "label": "应急与反诈",
        "verified": true,
        "image": "nu-safety"
      },
      "baubap": {
        "url": "https://www.baubap.com/sos",
        "points": [
          "“零骚扰”有明确标准，也有举报入口",
          "页面写明只用邮件和通知提醒还款，把威胁、勒索和公开羞辱列为不可接受的做法。",
          "遭遇不当催收，首屏就能提交举报。发现仿冒应用，还可按应用商店查举报方法。"
        ],
        "label": "防诈与举报",
        "verified": true,
        "image": "baubap-safety"
      },
      "cred": {
        "url": "https://credmex.mx/antiFraud",
        "points": [
          "用截图教人识别假应用和假催款",
          "六个相似的应用图标并排让人辨认，聊天截图还原骗子诱导下载的话术。",
          "遇到还款折扣或催款消息，用户可以回到 App 核对付款编号，也能打首屏热线求证。"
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
          "能查到投诉负责人，联系方式与客服相同",
          "借款前，用户可点进登记资料核实公司。还款时，可对照 OXXO 门店和 SPEI 转账两种官方渠道。",
          "页脚单列用户服务专员部门（UNE）及负责人。Credmex 另设专用邮箱，Duxi 则沿用同页的客服电话和邮箱。"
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
          "帮读者判断，这笔钱到底该不该借",
          "从育儿和度假开销谈起，用财务压力自测和借款前五问，引导读者衡量自己的负担。",
          "存钱挑战、应急金和债务管理提供了借款以外的选择，没有借款计划时也用得上。"
        ],
        "label": "墨西哥博客",
        "verified": true,
        "image": "tala-blog"
      },
      "nu": {
        "url": "https://blog.nu.com.mx/",
        "points": [
          "既解读个人账单，也研究当地消费习惯",
          "年度回顾解释 App 如何计算个人收支，圣诞消费专题教用户从最近的花销安排下一次预算。",
          "墨西哥专栏引用客户调研，比较现金使用变化和财务压力，读者能对照自己的经历。"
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
          "把“平台合法吗”放进博客必读区",
          "必读区直接问“Credmex 合法吗”“停止还款会怎样”。两篇文章分别回应平台身份和违约风险。",
          "读完企业新闻，还能查如何识别冒牌应用、查询金融机构信息，自己核实平台身份。"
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
          "用外部报道说明品牌在当地服务谁",
          "融资和榜单体现行业关注度，墨西哥媒体报道则讲到女性创业者如何靠融资经营生意。",
          "标明来源和年月，方便追溯原文。截图中的本地报道集中在 2023 年，更适合看品牌历程。"
        ],
        "label": "媒体报道",
        "verified": true,
        "image": "tala-press"
      },
      "nu": {
        "url": "https://blog.nu.com.mx/acerca-de-nu/prensa/",
        "points": [
          "文章日期容易让人把往年业绩当成近况",
          "Tala 汇集外部报道，Nu 在自有博客发布发卡和融资消息，也让员工讲述职场经历。",
          "“发行 76 万张信用卡”标注 2026 年，摘要谈的却是 2021 年第三季度，容易被当成新业绩。"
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
          "从信用记录不足讲起，解释公司为何存在",
          "Tala 先说传统信用记录会漏掉哪些人，再解释如何用手机上的其他数据评估借款申请。",
          "团队介绍单列墨西哥区负责人，页脚写明当地公司，让读者能把服务和具体的团队联系起来。"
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
          "团队介绍以求职者最关心的工作条件为主",
          "办公室实景、团队分布地图和远程办公制度放在一起，求职者还能查到设备和网络补贴。",
          "成立年份和人员规模一目了然。借款人若想核实贷款条件或公司登记，仍需另查资料。"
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
          "公司历程有时间可查，服务成效难判断",
          "时间线分别标明应用上架和公司登记的月份，读者能区分 2021 年 2 月上线和 6 月完成登记。",
          "后来更新了品牌，还成立了客户体验委员会。具体解决过哪些客户问题，页上没有实例。"
        ],
        "label": "关于 Credmex",
        "verified": true,
        "image": "cred-about"
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/#/about",
        "points": [
          "品牌名与公司名的关系，开篇就讲清",
          "Duxi 由 Vertrauen Financiera 运营。用户想核实登记，一开始就知道该搜哪家公司。",
          "报道谈应急和计划支出，短片讲孩子踢球、店铺备货。“陪伴成长”有了具体的生活场景。"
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
          "找不到答案时，用户可以直接求助",
          "收付款和技术故障各有入口。碰到“付了钱但余额没变”，用户未必知道该选哪一类。",
          "页首有留言入口，六类问题之后又给出求助入口。分不清问题属于哪一类，也能直接联系平台。"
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
          "既能按产品找，也能按要办的事找",
          "手机钱包和税务证明与信用卡、账户并列。用户不用先判断一件事归哪款产品管。",
          "热门问题集中讲申请和审批，已有客户则能从页脚找到 App 聊天、电话和专门受理部门。"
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
          "延期要付什么代价，申请前就能查",
          "延期单列六问。是否收费、生效后能否取消、同一笔能否再延，都能在申请前查。",
          "提前分次还款另有一组问答，把改日期、调频率和漏还一期分开，照顾到计划再次变动的情况。"
        ],
        "label": "常见问题",
        "verified": true,
        "image": "baubap-help"
      },
      "cred": {
        "url": "https://credmex.mx/faq",
        "points": [
          "围绕“借款还能不能改”组织问答",
          "申请中能查怎么改金额。被拒后，能否再申请和需要等多久分成两个问题。",
          "到账后能否取消、实收金额不符怎么办也单独列出。需要申诉时，页脚给出独立的 UNE 邮箱。"
        ],
        "label": "帮助中心",
        "verified": true,
        "image": "cred-help"
      },
      "duxi": {
        "url": "https://www.duxifinanzas.com/#/help",
        "points": [
          "借款条件集中，最低额度却有两种说法",
          "默认展开的公司介绍同时写明登记情况、额度和起始利率，用户不用逐条翻问答。",
          "截图里答案写最低 500 比索，页脚写 200 比索。只想小额周转的人仍需向顾问确认。"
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
          "接到催收电话，先查授权，再谈还款",
          "Tala 用 PDF 公布名单，Nu 则在网页列出四家机构。接到电话就能按公司名展开核对。",
          "名录下方附催收机构登记系统（REDECO）公告和求助入口。认不出来电方时，用户有官方渠道可询问。"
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
