'use strict';
// Compare the 28 December baseline with the proposed website. Each pair shares a row.
const contrasts=[
 ['brand',
  '品牌卖点缺少辨识度','首屏同时展示额度、下载量和评分。“快、灵活”说得多，却很少说明 ALA 能帮用户解决哪种资金周转问题。',
  '用日常开支讲清服务价值','首屏突出额度和下载。博客用“离发薪日还有 7 天，只剩 700 比索”的例子，讲清怎么安排餐费和通勤费。'],
 ['company',
  '知道品牌名，仍然难核实公司','用户看到的是 ALA，查询登记却要用另一家公司名称。运营主体藏在问答和页脚，首页缺少核实方法。',
  '把运营方和登记资料放在一起','首页明确 ALA 由 Quantum Wealth Solutions 运营，提供公司名称复制和 SIPRES 查询。关于我们介绍当地团队，公司动态列出报道来源。'],
 ['cost',
  '看得见额度，算不清分期成本','申请流程讲到了获批和到账，却没用同一笔借款解释每期要还多少、延长期限后总共要多付多少。',
  '把分期差异算给用户看','申请步骤提醒先核对总成本和还款日期。博客以到账 2,000 比索为例，分 4 期共还 2,200，分 6 期共还 2,280，多付 80 比索。'],
 ['support',
  '遇到异常，用户得自己拼凑答案','安全说明强调数据保护，却少有识别假客服的具体方法。已还款但余额没更新，还要到催款问答里找解释。',
  '按用户遇到的问题给出处理步骤','安全页说明授权用途和预付费骗局。帮助中心解释还款未更新时该保留哪些凭证，催收专题另列身份核验和投诉办法。']
];
function overview(){
 return '<div id="balance">'+['问题','优化后'].map((title,i)=>{
   const side=i?'after':'before',offset=i?3:1;
   return '<div class="ala-side '+side+'">'+field('compare-'+side,title,'h3')+
    '<ol>'+contrasts.map(row=>{
      const key='ala-'+row[0]+'-'+side;
      return '<li>'+field(key+'-title',row[offset],'strong')+field(key+'-detail',row[offset+1],'p')+'</li>';
    }).join('')+'</ol></div>';
 }).join('')+'</div>';
}
const liveRoot='https://muggle-icon.github.io/ala-official-website-demo-v5/';
function demoUrl(){return liveRoot+'?lang=zh'}
function demoPanel(){
 return '<div id="demo">'+field('demo-title','ALA 新版官网预览','h3')+
   '<iframe id="live-demo" title="ALA 新版官网交互预览" loading="lazy" src="'+demoUrl()+'" allow="fullscreen" referrerpolicy="no-referrer"></iframe></div>';
}
function setupDemo(){
 // The website owns its own navigation and language selector.
}
