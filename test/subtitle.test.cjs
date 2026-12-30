'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const editor=read('editor.js');
const codec=editor.slice(editor.indexOf('const subtitleFields='),editor.indexOf('// Shared revisions'));
const {encode,decode}=vm.runInNewContext(codec+'\n({encode:toPublishedFields,decode:fromPublishedFields})');
const plain=x=>JSON.parse(JSON.stringify(x));

test('Optional introductions sit immediately below their respective titles',()=>{
 const report={};
 vm.runInNewContext([read('market.js'),"renderBench=()=>'<div id=\"paths\"></div>';",read('report.js')].join('\n'),{
   document:{querySelector:()=>report},readerPages:[],overview:()=>'<div id="balance"></div>',
   renderBoards:()=>'',demoPanel:()=>'',renderEnlargement:()=>''
 });
 const html=report.innerHTML;
 assert.match(html,/<h1 data-key="headline">[^<]+<\/h1><div class="point-list" data-key="points-market-subtitle"/);
 assert.match(html,/<h2 data-key="part-02">ALA 官网改版<\/h2><div class="point-list" data-key="points-ala-subtitle"/);
 for(const id of ['paths','balance']){
   assert.ok(html.includes('<ul></ul><button type="button" data-add>＋ 添加副文案</button></div><div id="'+id+'">'));
 }
});
const old={headline:'五家消费金融官网分析','part-02':'自定义标题','points-ala-before':'甲\n乙','points-ala-after':'丙\n丁'};
for(const [key,field] of [['points-ala-subtitle','part-01'],['points-market-subtitle','bench-lede']]){
 test(key+' can be edited and cleared without sending other fields',()=>{
   for(const value of ['一行','第一条\n第二条\u2028换行','[]','<标题>、"引号"','']){
     const patch=plain(encode({[key]:value}));
     assert.deepEqual(Object.keys(patch),[field]);
     assert.ok(patch[field].trim());
     if(!value)assert.equal(patch[field],'[]');
     assert.deepEqual(plain(decode({...old,...patch})),{...old,[key]:value});
   }
 });
}
test('Legacy prose stays archived. Editing the analysis leaves ALA unchanged',()=>{
 const saved=Object.freeze({...old,'part-01':'["已有的说明"]','bench-lede':'已移除的旧导语'});
 assert.equal(encode(old),old);
 assert.equal(decode(old),old);
 assert.deepEqual(plain(decode(saved)),{...old,'points-ala-subtitle':'已有的说明'});
 const updated={...saved,...encode({'points-market-subtitle':'第一行\n第二行'})};
 assert.equal(updated['part-01'],saved['part-01']);
 assert.deepEqual(plain(decode(updated)),{...old,'points-ala-subtitle':'已有的说明','points-market-subtitle':'第一行\n第二行'});
 const both={...old,'points-market-subtitle':'','points-ala-subtitle':'第二段'};
 assert.deepEqual(plain(decode(encode(both))),both);
 assert.deepEqual(plain(decode({...old,'part-01':'旧栏目','bench-lede':'[1]'})),old);
});
