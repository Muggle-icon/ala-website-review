'use strict';
// The live V5 preview is a separate project. Navigation here never writes to its repo.
const liveRoot='https://muggle-icon.github.io/ala-official-website-demo-v5/';
const demoSections=[
 ['home','','首页',
  '首屏同时放额度、下载、评分和满意度。用户想查放款公司，还要到另一篇问答找公司全称。',
  '首屏保留额度和下载。首页增加金额滑块，把公司全称、登记编号和 SIPRES 查询入口放在一起。滑块仅展示金额，仍缺完整的分期账单。'],
 ['security','tecnologia/','科技与安全',
  '现网介绍资质和数据安全。有人冒充客服、要求先转钱时，用户还需要知道怎么辨别、怎么处理。',
  '把申请评估、权限用途和防骗分开讲。遇到可疑联系，页面依次提示停止转账、通过官方渠道核实、保留证据。'],
 ['blog','blog/','博客',
  '现网首页有推荐文章，读者要逐篇看标题，才能判断哪篇讲费用、哪篇讲防骗。',
  '按日常预算、金融知识和防骗等主题筛选。比如用“发薪前还剩 700 比索”讲怎么分配交通费和餐费。'],
 ['news','noticias/','公司动态',
  '从现网首页找不到集中查看公司公告和媒体报道的入口，核对一条消息的发布时间和出处不方便。',
  '新闻中心单独展示公司消息和媒体报道，保留日期与来源。借款指南和预算建议继续放在博客。'],
 ['help','ayuda/','帮助中心',
  '“付了款，余额没变”的说明在催款答疑里。首页写全天客服，联系区又写每天 9:00–18:00，用户难判断何时有人接听。',
  '在还款分类单列余额未更新的处理办法，保留 WhatsApp 入口。首页与帮助中心统一写明 9:00–18:00，实际服务时间仍需客服确认。'],
 ['about','nosotros/','关于我们',
  '用户在广告里看到 ALA，查登记时却要用 Quantum Wealth Solutions。现网把两者的关系放在问答里，不易找到。',
  '集中介绍 ALA 的运营公司、墨西哥办公地址、本地团队与招聘信息，首页另设官方登记查询入口。']
];
function overview(){
  const strengths=['首屏给出 100 至 50,000 比索的借款范围和两个应用商店入口，用户能直接下载。','申请流程列出身份证件、银行账户等材料，借款人可以提前准备。','现网已有帮助中心、电话和邮箱，借款后也有官方渠道可以求助。'];
  const gaps=['分期介绍没有列出同一笔借款每期要还多少、合计多少，用户难以比较方案。','公司全称、登记和品牌介绍分散，用户只记得 ALA 时，很难独立核验。','用户按“已还款但余额没变”找答案，容易错过放在催款问答里的说明。'];
  return '<div class="balance" id="balance">'+[['strength','现网优势',strengths],['gap','现网不足',gaps]].map(([key,title,points])=>
    '<div>'+field('ala-'+key+'-title',title,'h3')+pointList('ala-'+key,title,points)+'</div>').join('')+'</div>';
}
function demoPanel(){
 const tabs=demoSections.map(([key,,label],i)=>'<button role="tab" data-demo="'+key+'" aria-selected="'+(!i)+'" tabindex="'+(i?-1:0)+'" id="tab-demo-'+key+'" aria-controls="panel-demo-'+key+'">'+label+'</button>').join('');
 const panels=demoSections.map(([key,,label,before,after],i)=>
   '<div class="delta" role="tabpanel" id="panel-demo-'+key+'" aria-labelledby="tab-demo-'+key+'"'+(i?' hidden':'')+'>'+
     '<div><h4>现网问题</h4>'+field('demo-'+key+'-before',before,'p')+'</div>'+
     '<div><h4>新版改动</h4>'+field('demo-'+key+'-after',after,'p')+'</div></div>').join('');
 return '<div id="demo"><div class="demo-line"><h3>新版官网 Demo</h3><a id="visit-demo" target="_blank" rel="noopener noreferrer" href="'+liveRoot+'?lang=zh">独立打开 ↗</a></div>'+
    '<div id="priorities"><div role="tablist" aria-label="ALA 改版分类" class="demo-tabs">'+tabs+'</div>'+panels+'</div>'+
    '<div class="demo-stage"><iframe title="ALA 新版官网交互演示" id="live-demo" loading="lazy" src="'+liveRoot+'?lang=zh" allow="fullscreen" referrerpolicy="no-referrer"></iframe></div></div>';
}
function setupDemo(){
 const frame=$('#live-demo'),link=$('#visit-demo'),tabs=$$('.demo-tabs button'),panels=$$('.delta');
 let lang='zh';
 function select(index){
   tabs.forEach((button,i)=>{
     const on=i===index;
     button.setAttribute('aria-selected',String(on));button.tabIndex=on?0:-1;
     panels[i].hidden=!on;
   });
 }
 function syncFrame(){
   // Production report and V5 are served by the same GitHub Pages origin.
   try{
     const url=new URL(frame.contentWindow.location.href);
     if(!url.href.startsWith(liveRoot))return;
     const part=url.pathname.slice(new URL(liveRoot).pathname.length);
     const i=demoSections.findIndex(([,path])=>path?part.startsWith(path):!part||part==='index.html');
     if(i<0)return;
     lang=frame.contentDocument.documentElement.lang.startsWith('es')?'es':'zh';
     url.searchParams.set('lang',lang);
     link.href=url.href;
     select(i);
   }catch{ /* In a local preview on a separate origin the parent tabs still navigate. */ }
 }
 frame.addEventListener('load',()=>{
   syncFrame();
   try{
     const doc=frame.contentDocument;if(!doc)return;
     doc.addEventListener('ala:language',syncFrame);
     frame.contentWindow.addEventListener('hashchange',syncFrame);
     frame.contentWindow.addEventListener('pageshow',syncFrame);
     doc.addEventListener('click',()=>requestAnimationFrame(syncFrame));
   }catch{}
 });
 function navigate(index){
   const url=liveRoot+demoSections[index][1]+'?lang='+lang;
   select(index);link.href=url;
   if(frame.loading==='lazy')frame.loading='eager';
   frame.src=url;
   tabs[index].focus({preventScroll:true});
 }
 tabs.forEach((button,i)=>{
   button.onclick=()=>navigate(i);
   button.onkeydown=e=>{
     const n=tabs.length;
     const dest={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key];
     if(dest!==undefined){e.preventDefault();navigate(dest)}
   };
 });
 link.addEventListener('click',syncFrame);
 syncFrame();
}
