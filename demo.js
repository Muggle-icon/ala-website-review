'use strict';
// Seed the two independently editable lists from the 28 December comparison.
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
function contrastRow(title='',detail=''){
 return '<li><strong data-item data-part="标题">'+escapeText(title)+'</strong>'+
   '<p data-item data-part="说明">'+escapeText(detail)+'</p>'+
   '<button type="button" data-remove aria-label="删除此条" title="删除此条">×</button></li>';
}
function overview(){
 return '<div id="balance">'+['问题','优化后'].map((title,i)=>{
   const side=i?'after':'before',offset=i?3:1,label=i?'优化项':'问题';
   const keys=contrasts.flatMap(([name])=>['title','detail'].map(part=>'ala-'+name+'-'+side+'-'+part));
   return '<div class="ala-side '+side+'">'+field('compare-'+side,title,'h3')+
    '<div class="compare-list" data-key="points-ala-'+side+'" data-legacy="'+keys.join(' ')+'" data-label="'+label+'">'+
    '<ol>'+contrasts.map(row=>contrastRow(row[offset],row[offset+1])).join('')+'</ol>'+
    '<button type="button" data-add>＋ 添加'+label+'</button></div></div>';
 }).join('')+'</div>';
}
const liveRoot='https://muggle-icon.github.io/ala-official-website-demo-v5/';
function demoUrl(){return liveRoot+'?lang=zh'}
function demoPanel(){
 return '<div class="demo-slot"><div id="demo"><div class="row demo-toolbar">'+field('demo-title','ALA 新版官网预览','h3')+
   '<button id="demo-full" type="button" aria-controls="live-demo" aria-pressed="false">'+
   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/></svg><span>全屏预览</span></button></div>'+
   '<iframe id="live-demo" title="ALA 新版官网交互预览" loading="lazy" data-site="'+demoUrl()+'" allow="fullscreen" referrerpolicy="no-referrer"></iframe></div></div>';
}
function setupDemo(){
 // Keep the same iframe mounted so the website retains its page, language and scroll.
 const panel=$('#demo'),button=$('#demo-full');
 const frame=$('#live-demo');
 function loadSite(){
   if(!frame.dataset.site)return;
   reportRoutes.demo(frame,frame.dataset.site);
   delete frame.dataset.site;
 }
 if('IntersectionObserver' in window){
   const near=new IntersectionObserver(entries=>{
     if(entries.some(e=>e.isIntersecting)){near.disconnect();loadSite()}
   },{rootMargin:'600px 0px'});
   near.observe(panel);
 }else loadSite();
 let previewTop=0;
 const native=()=>document.fullscreenElement===panel;
 const expanded=()=>panel.classList.contains('expanded');
 function update(on){
   const closed=!on&&expanded();
   panel.classList.toggle('expanded',on);
   button.setAttribute('aria-pressed',String(on));
   button.querySelector('span').textContent=on?'退出全屏':'全屏预览';
   button.querySelector('path').setAttribute('d',on?'M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3':'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6');
   if(!on)panel.parentElement.style.removeProperty('min-height');
   if(closed){
     button.focus({preventScroll:true});
     // Restore the preview relative to the viewport, even if full screen
     // changed the width and reflowed the long boards above it.
     const restore=()=>{
       if(expanded())return;
       const delta=panel.getBoundingClientRect().top-previewTop;
       if(Math.abs(delta)>0.5)window.scrollBy({top:delta,behavior:'instant'});
     };
     restore();
     requestAnimationFrame(()=>requestAnimationFrame(restore));
   }
 }
 button.addEventListener('click',async()=>{
   if(expanded()){
     if(native())await document.exitFullscreen();
     else update(false);
     return;
   }
   loadSite();
   // Leave the original space in the report while the preview is taken out of flow.
   previewTop=panel.getBoundingClientRect().top;
   panel.parentElement.style.minHeight=panel.offsetHeight+'px';
   if(document.fullscreenEnabled&&panel.requestFullscreen){
     try{await panel.requestFullscreen();update(native());return}
     catch{/* Full-window preview remains available in embedded browsers. */}
   }
   update(true);
 });
 document.addEventListener('fullscreenchange',()=>update(native()));
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&expanded()&&!native())update(false);
 });
}
