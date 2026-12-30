'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const editor=read('editor.js');
const codec=editor.slice(editor.indexOf('const subtitleKey='),editor.indexOf('// Shared revisions'));
const {encode,decode,key}=vm.runInNewContext(codec+'\n({encode:toPublishedFields,decode:fromPublishedFields,key:subtitleKey})');
const plain=x=>JSON.parse(JSON.stringify(x));

test('The optional introduction starts empty between the title and comparison',()=>{
 const report={};
 vm.runInNewContext([read('market.js'),"renderMarket=()=>'';",read('report.js')].join('\n'),{
   document:{querySelector:()=>report},overview:()=>'<div id="balance"></div>',
   renderBoards:()=>'',demoPanel:()=>'',renderEnlargement:()=>''
 });
 const html=report.innerHTML;
 assert.match(html,/<h2 data-key="part-02">ALA 官网改版<\/h2><div class="point-list" data-key="points-ala-subtitle"/);
 assert.match(html,/<ul><\/ul><button type="button" data-add>＋ 添加副文案<\/button><\/div><div id="balance">/);
});
test('Introduction edits and a full deletion round-trip independently of title and comparison',()=>{
 const old={'part-02':'自定义标题','points-ala-before':'甲\n乙','points-ala-after':'丙\n丁'};
 for(const value of ['一行','第一条\n第二条\u2028换行','[]','<标题>、"引号"','']){
   const patch=plain(encode({[key]:value}));
   assert.deepEqual(Object.keys(patch),['part-01']);
   assert.ok(patch['part-01'].trim());
   if(!value)assert.equal(patch['part-01'],'[]');
   assert.deepEqual(plain(decode({...old,...patch})),{...old,[key]:value});
 }
 assert.equal(encode(old),old);
 assert.equal(decode(old),old);
 assert.deepEqual(plain(decode({...old,'part-01':'旧栏目'})),old);
});
