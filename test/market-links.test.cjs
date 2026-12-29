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

test('Mexico comparison links match the brand, topic, source and screenshot',()=>{
  for(const topic of topics)for(const brand of marketProfiles){
    const entry=topic.entries[brand.key];
    const page=topicPage(topic,brand.key);
    const cell=topicCell(topic,brand);
    const tag='data-jump-topic="'+topic.id+'"';
    assert.equal(brandColumn(brand).includes(tag),entry.verified,brand.key+' '+topic.id);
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
