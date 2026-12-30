'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const origin='https://muggle-icon.github.io',root=origin+'/ala-website-review/';
const html=v=>'<html>'+v+'<script id="released-copy"></script><script data-source="editor.js"></script></html>';
function response(text,status=200,kind='text/html'){
  const value=new Response(text,{status,headers:{'Content-Type':kind}});
  return Object.defineProperty(value,'type',{value:'basic'});
}
function simulate(){
  const events={},saved=new Map(),timers=[];
  const cache={match:async k=>saved.get(k)?.clone(),put:async(k,r)=>saved.set(k,r)};
  const self={location:{origin},addEventListener:(name,fn)=>{events[name]=fn}};
  let network;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../report-sw.js'),'utf8'),{
    URL,Response,self,caches:{open:async()=>cache},fetch:r=>network(r),setTimeout:fn=>timers.push(fn)
  });
  return {saved,serve:fn=>{network=fn},tick:()=>timers.splice(0).forEach(fn=>fn()),
    request(url,options={}){
      const request={url,method:'GET',mode:'navigate',headers:new Headers(),...options};
      const result={};
      events.fetch({request,respondWith:p=>{result.body=p},waitUntil:p=>{result.done=p}});
      return result;
    },
    async prime(images){
      let done;
      events.message({source:{url:root},data:{type:'report-open',images},waitUntil:p=>{done=p}});
      await done;
    }
  };
}
test('An interrupted navigation including a shared anchor restores the report and opened images',async()=>{
  const s=simulate(),image=root+'images/ala-home-1230-zh.webp';
  s.serve(url=>url===root?response(html('ok')):response('image',200,'image/webp'));
  await s.prime([image,root+'published.json','https://example.org/images/other.webp']);
  assert.deepEqual([...s.saved.keys()].sort(),[root,image].sort());
  s.serve(()=>Promise.reject(Error('offline')));
  for(const address of [root,root+'#market',root+'#ala-design-1',root+'index.html']){
    assert.equal(await (await s.request(address).body).text(),html('ok'));
  }
  assert.equal(await (await s.request(image,{mode:'cors',destination:'image'}).body).text(),'image');
});
test('Slow responses refresh the next visit. Error or truncated HTML never replace the saved report',async()=>{
  const s=simulate();
  s.saved.set(root,response(html('old')));
  let finish;
  s.serve(()=>new Promise(resolve=>{finish=resolve}));
  const visit=s.request(root);
  s.tick();
  assert.equal(await (await visit.body).text(),html('old'));
  finish(response(html('new')));
  await visit.done;
  for(const invalid of [response('unavailable',503),response('<html>truncated')]){
    s.serve(()=>invalid);
    const retry=s.request(root);
    assert.equal(await (await retry.body).text(),html('new'));
    await retry.done;
    assert.equal(await s.saved.get(root).clone().text(),html('new'));
  }
});
test('Publishing, live text, the demo and other origins are outside the cache',()=>{
  const s=simulate();
  for(const url of [root+'history.json',root+'published.json',root+'api/copy',origin+'/ala-official-website-demo-v5/','https://example.org/']){
    assert.deepEqual(s.request(url),{});
  }
  assert.deepEqual(s.request(root,{method:'POST'}),{});
  assert.deepEqual(s.request(root,{headers:new Headers({range:'bytes=0-5'})}),{});
});
