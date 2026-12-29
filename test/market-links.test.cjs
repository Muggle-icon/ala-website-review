'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const {resolve}=require('node:path');
const {runInNewContext}=require('node:vm');

const file=name=>resolve(__dirname,'..',name);
const source=['market-data.js','bench-data.js','market.js']
  .map(name=>readFileSync(file(name),'utf8')).join('\n');
const {marketProfiles,topics,topicPage,topicCell,brandColumn}=runInNewContext(
  source+'\n({marketProfiles,topics,topicPage,topicCell,brandColumn})',
  {escapeText:String,translationFrame:()=>''}
);

test('Brand labels show static Mexican site menus in their own navigation order',()=>{
  const menus={
    tala:['贷款','与 Tala 一起成长','邀请好友','博客','帮助中心'],
    nu:['信用卡','Nu 账户','担保信用卡','个人贷款','用户权益','Nubank','联系与帮助'],
    baubap:['首页','产品','博客','帮助','招聘'],
    cred:['贷款','监管信息','反欺诈','博客','帮助','关于我们'],
    duxi:['贷款','监管与安全','我们的承诺','帮助','关于我们']
  };
  for(const brand of marketProfiles){
    const html=brandColumn(brand).match(/<div class="brand-modules"[^>]*>.*?<\/div>/)?.[0];
    assert.ok(html,brand.key);
    assert.doesNotMatch(html,/<button|<a\b|href=|tabindex|onclick|data-jump-topic|aria-controls|role="(button|link|tab)"/);
    assert.deepEqual(Array.from(html.matchAll(/<span role="listitem">([^<]+)<\/span>/g),m=>m[1]),menus[brand.key]);
  }
});

test('Mexico comparison links match the brand, topic, source and screenshot',()=>{
  for(const topic of topics)for(const brand of marketProfiles){
    const entry=topic.entries[brand.key];
    const page=topicPage(topic,brand.key);
    const cell=topicCell(topic,brand);
    if(!entry.verified){
      assert.equal(page,undefined);
      assert.match(cell,/class="no-page"><strong>[^<]+<\/strong><\/div>/);
      assert.doesNotMatch(cell,/data-open-profile|href=|查看相关材料/);
      continue;
    }
    const id=brand.key+'-'+topic.id;
    assert.equal(page?.id,id);
    assert.equal(page.url,entry.url);
    assert.ok(cell.includes('data-open-profile="'+page.key+'"'));
    for(const size of ['','-sm'])assert.ok(existsSync(file('images/view-'+id+size+'.webp')),id+size);
    if(page.sourceFile)assert.ok(existsSync(file('images/'+page.sourceFile)),page.sourceFile);
  }
});

test('Nu About links to the Spanish group profile and retains the source image',()=>{
  const page=topicPage(topics.find(t=>t.id==='about'),'nu');
  assert.equal(page.url,'https://nu.com/es/sobre-nosotros');
  assert.match(page.topicName,/集团/);
  assert.equal(page.sourceFile,'view-nu-about-es.webp');
});

test('An incorrect capture cannot replace an independent company news page',()=>{
  const press=topics.find(t=>t.id==='press');
  const brand=marketProfiles.find(b=>b.key==='tala');
  for(const image of ['tala-blog','nu-press','tala-share','unknown']){
    const bad={...press,entries:{tala:{...press.entries.tala,image}}};
    assert.doesNotMatch(topicCell(bad,brand),/data-open-profile|href=/);
  }
});
