'use strict';
(()=>{
// The service only accepts versioned text patches. No repository credentials.
const api='https://script.google.com/macros/s/AKfycbzWwBwb1cWLmu2x7Tg48rSRcLD1I7FUAcJ9dD8VRsURY_K1XrHamx3UkTXEueQgAaU/exec';
const secondary='https://ala-website-review.pages.dev/api/copy';
let writeApi=api;
const releaseVersion=132;
const offline=location.protocol==='file:',cacheKey='ala-mx-review/published-v1';
const nodes=$$('[data-key]'), refs=Object.fromEntries(nodes.map(e=>[e.dataset.key,e]));
const listSelector='.point-list,.compare-list';
const isList=el=>el?.matches(listSelector);
const isCompare=el=>el?.classList.contains('compare-list');
const lists=nodes.filter(isList);
// Each introduction has its own published field. A JSON array keeps deleting
// the last line ("[]") separate from changing a heading or the other section.
const subtitleFields={'points-ala-subtitle':'part-01','points-market-subtitle':'bench-lede'};
const subtitleEntries=Object.entries(subtitleFields);
function toPublishedFields(changes){
 let result=changes;
 for(const [key,field] of subtitleEntries){
   if(!Object.hasOwn(changes,key))continue;
   if(result===changes)result={...changes};
   const value=changes[key];
   result[field]=JSON.stringify(value?value.split('\n'):[]);
   delete result[key];
 }
 return result;
}
function fromPublishedFields(changes){
 let result=changes;
 for(const [key,field] of subtitleEntries){
   if(!Object.hasOwn(changes,field))continue;
   if(result===changes)result={...changes};
   delete result[field];
   // Old bench-lede paragraphs were removed from the report. Keep the
   // original log untouched and only display newly saved lists.
   try{
     const items=JSON.parse(changes[field]);
     if(Array.isArray(items)&&items.every(s=>typeof s==='string'))result[key]=items.join('\n');
   }catch{}
 }
 return result;
}
// Shared revisions use LF between items (two fields per comparison row).
// Reserve U+2028 for breaks inside an item and restore normal LF for editing.
const cell=text=>text.trim().replace(/\r\n?|\n/g,'\u2028');
const displayText=text=>text.replaceAll('\u2028','\n');
const itemValue=el=>cell(el.innerText);
const fields=li=>Array.from(li.querySelectorAll('[data-item]'),itemValue);
function valueOf(el){
 if(isCompare(el))return Array.from(el.querySelectorAll('li'),fields).filter(pair=>pair.some(Boolean)).flat().join('\n');
 if(isList(el))return Array.from(el.querySelectorAll('[data-item]'),itemValue).filter(Boolean).join('\n');
 return el.textContent;
}
const snapshot=()=>Object.fromEntries(nodes.map(e=>[e.dataset.key,valueOf(e)]));
const legacy=new Map();
for(const el of lists)el.dataset.legacy.split(' ').forEach((key,i)=>{if(key)legacy.set(key,[el.dataset.key,i])});
function migrate(copy,parent){
 const result={...copy};
 for(const [key,[id,i]] of legacy){
   if(copy[key]===undefined||copy[key]===parent[key]||copy[id]!==undefined)continue;
   const lines=(result[id]??initial[id]).split('\n');
   if(isCompare(refs[id])){lines[i]=cell(copy[key]);result[id]=lines.join('\n')}
   else{lines[i]=cell(copy[key]);result[id]=lines.filter(Boolean).join('\n')}
 }
 return result;
}
function setEditable(el,on){
 if(on)el.setAttribute('contenteditable','plaintext-only');else el.removeAttribute('contenteditable');
}
function layoutCompare(group){
 const rows=group.querySelector('ol').children;
 group.style.setProperty('--own-rows',rows.length);
 const count=Math.max(...$$('#balance ol').map(ol=>ol.children.length));
 $('#balance').style.setProperty('--compare-rows',count);
 $('#balance').style.setProperty('--number-space',Math.max(2,String(count).length)*.55+.87+'em');
 for(const [i,row] of Array.from(rows).entries()){
   const label='第'+(i+1)+'条'+group.dataset.label;
   row.querySelector('[data-remove]').setAttribute('aria-label','删除'+label);
   for(const el of row.querySelectorAll('[data-item]')){
     if(mode==='edit')el.setAttribute('aria-label',label+el.dataset.part);
     else el.removeAttribute('aria-label');
   }
 }
}
function labelSubtitles(group){
 if(mode!=='edit'||!Object.hasOwn(subtitleFields,group.dataset.key))return;
 group.querySelectorAll('li').forEach((row,index)=>{
   const label='第'+(index+1)+'条副文案';
   const item=row.querySelector('[data-item]');
   item.setAttribute('role','textbox');
   item.setAttribute('aria-label',label);
   const remove=row.querySelector('[data-remove]');
   remove.setAttribute('aria-label','删除'+label);
   remove.title='删除'+label;
 });
}
function renderList(group,value){
 const lines=value?value.split('\n').map(displayText):[];
 if(isCompare(group)){
   const rows=[];
   for(let i=0;i<lines.length;i+=2)rows.push(contrastRow(lines[i],lines[i+1]));
   group.querySelector('ol').innerHTML=rows.join('');
   layoutCompare(group);
 }else group.querySelector('ul').innerHTML=lines.filter(t=>t.trim()).map(pointRow).join('');
 for(const el of group.querySelectorAll('[data-item]'))setEditable(el,mode==='edit');
 labelSubtitles(group);
}
const initial=snapshot(), draftKey='ala-mx-review/draft-v1';
let versions=[],live={...initial},working={...initial},undo=[],mode='read',timer,busy=false;
let base=-1,archive,reading,updated=0,draftOK=true,unsynced=false;
function notify(message){const t=$('#toast');clearTimeout(timer);t.hidden=false;t.textContent=message;timer=setTimeout(()=>t.hidden=true,4900)}
function show(title,content){$('#topic').textContent=title;$('#body').innerHTML=content;if(!$('#panel').open)$('#panel').showModal()}
function close(){$('#panel').close()}
function apply(doc){
 for(const [id,el] of Object.entries(refs)){
   if(isList(el)){renderList(el,doc[id]);continue}
   if(el.textContent!==doc[id])el.textContent=doc[id];
 }
}
const diff=(a,b)=>Object.keys(b).filter(k=>Object.hasOwn(initial,k)&&a[k]!==b[k]);
const fetchFile=async url=>{
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
 try{
  const r=await fetch(url,{cache:'no-store',credentials:'omit',signal:controller.signal});
  if(!r.ok)throw Error('版本未同步');
  return await r.text();
 }finally{clearTimeout(timeout)}
};
const dateText=key=>new Date(Number(key.slice(0,13))).toLocaleString('zh-CN',{hour12:false});
// The published HTML includes the repository's public revision files. A slow
// GitHub connection must not block either of the live text feeds.
const archiveFiles=JSON.parse(document.getElementById?.('report-archive')?.textContent||'null');
const readFile=async name=>{
const raw=archiveFiles?.[name]??await fetchFile('./revisions/'+name);
const rows=raw.replaceAll('\r','').trim().split('\n');
if(rows.shift()!=='ALA 官网改版汇报 · 文案修订')throw Error('修订文件格式不正确');
let list=[],p=null;
for(const row of rows){
const match=row.match(/^【([a-zA-Z0-9-]+) · ([a-zA-Z0-9-]+)】$/);
if(match){p={key:match[1],parent:match[2],lines:[]};list.push(p)}
else if(p&&row.startsWith('｜'))p.lines.push(row.slice(1))
}
return {name,id:name.slice(0,-4),list};
};
async function readArchive(){
if(location.protocol==='file:')return {data:{...initial},stamp:{},history:[{name:'离线会议稿',data:initial}],rejects:[],id:'base'};
const paths=archiveFiles?Object.keys(archiveFiles):JSON.parse(await fetchFile('./history.json?check='+Date.now()));
const selected=paths.filter(n=>/^\d{13}-[a-z0-9]{6}\.txt$/.test(n)).sort();
const docs=await Promise.all(selected.map(readFile));
let data={...initial},stamp={},history=[{name:'初始评审稿',data:initial}],rejects=[];
for(const v of docs){
let next={...data},invalid=false;
for(const entry of v.list){
const {key,parent,lines}=entry;
const [id,index]=legacy.get(key)||[key,-1];
if(!Object.hasOwn(initial,id))continue;
if((stamp[key]||'base')!==parent||(!isList(refs[id])&&!lines.join('').trim())){invalid=true;break}
if(isCompare(refs[id])){
 // An old row index is unsafe after a whole-column edit may have moved rows.
 if(index>=0&&stamp[id]||index<0&&lines.join('\n')&&lines.length%2){invalid=true;break}
}
if(index>=0){
 const prior=next[id].split('\n');
 prior[index]=isCompare(refs[id])?cell(lines.join('\n')):lines.join(' ');next[id]=prior.join('\n');
}else next[id]=lines.join('\n');
}
if(invalid){rejects.push(v.name);continue}
for(const e of v.list)if(Object.hasOwn(initial,e.key)||legacy.has(e.key))stamp[e.key]=v.id;
data=next;history.push({name:dateText(v.id)+'　·　'+v.list.length+' 处修订',data})
}
return {data,stamp,history,rejects,id:selected.at(-1)||'base'};
}
// Read the original GitHub revision archive first. New versions are independent
// of Pages deployments and overlay only the fields the editor actually changed.
function baseline(){
 if(!archive)archive=readArchive().catch(e=>{archive=null;throw e});
 return archive;
}
async function request(patch,url=writeApi,controller=new AbortController()){
 const timeout=setTimeout(()=>controller.abort(),20000);
 try{
  const options={credentials:'omit',cache:'no-store',signal:controller.signal};
  if(patch)Object.assign(options,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},
    body:JSON.stringify({...patch,changes:toPublishedFields(patch.changes)})});
  const response=await fetch(url,options);
  if(!response.ok)throw Error('network');
  const value=await response.json();
  if(value.ok!==true)throw Error(value.code||'network');
  return value;
 }finally{clearTimeout(timeout)}
}
function compose(seed,payload){
 const {version,revisions}=payload;
 if(!Number.isSafeInteger(version)||version<0||!Array.isArray(revisions)||version!==(revisions.at(-1)?.id??0))throw Error('data');
 let data=seed.data,history=seed.history.slice(),previous;
 for(const r of revisions){
  if(!Number.isSafeInteger(r.id)||r.id<1||(previous!==undefined&&r.id!==previous+1)||!Number.isFinite(r.at)||
     !r.changes||typeof r.changes!=='object'||Array.isArray(r.changes)||!Object.keys(r.changes).length)throw Error('data');
  previous=r.id;
  const next={...data};
  let count=0;
  for(const [key,text] of Object.entries(fromPublishedFields(r.changes))){
   if(!Object.hasOwn(initial,key))continue;
   if(typeof text!=='string'||(!isList(refs[key])&&!text.trim())||
      (isCompare(refs[key])&&text&&text.split('\n').length%2))throw Error('data');
   next[key]=text;
   count++;
  }
  data=next;
  history.push({name:dateText(String(r.at))+'　·　'+(r.checkpoint?'早期汇总':count+' 处修改'),data});
 }
 return {version,data,history,payload};
}
// Both routes reach one ledger. Race only reads, and only after a slow or
// failed direct request. An invalid or stale reply cannot win the race.
async function readOnline(){
 const main=new AbortController(),backup=new AbortController();
 let start,timer;
 const delay=new Promise(resolve=>{start=resolve;timer=setTimeout(resolve,1500)});
 async function read(url,controller){
  const [seed,payload]=await Promise.all([baseline(),request(null,url,controller)]);
  if(payload.version<Math.max(base,releaseVersion))throw Error('stale');
  return {url,state:compose(seed,payload)};
 }
 const direct=read(api,main);
 direct.catch(start);
 try{
  const winner=await Promise.any([direct,delay.then(()=>read(secondary,backup))]);
  writeApi=winner.url;
  return winner.state;
 }finally{
  clearTimeout(timer);
  main.abort();
  backup.abort();
 }
}
async function readAll(){
 if(offline)return compose(await baseline(),{version:0,revisions:[]});
 if(!reading)reading=readOnline().finally(()=>{reading=null});
 return reading;
}
function setLive(x,cached=false){
 live=x.data;versions=x.history;base=x.version;unsynced=cached;
 if(!cached&&!offline){
  updated=Date.now();
  try{localStorage.setItem(cacheKey,JSON.stringify(x.payload))}catch{}
 }
}
function mark(){
 const num=diff(live,working).length;
 $('#status').textContent=busy?'正在同步…':offline?'离线草稿':unsynced?'暂未连上同步服务':
  num?num+' 处改动 · '+(draftOK?'草稿已自动保存':'草稿未保存'):'有链接的人都可编辑和发布';
 $('#undo').disabled=!undo.length||busy;$('#publish').disabled=!num||busy;
 $('#publish').textContent=busy?'发布中…':'发布';
 $('#edit').disabled=$('#history').disabled=$('#preview').disabled=busy;
}
function switchMode(to){
// Edit controls also change the height of the comparison above ALA. Keep
// the introduction in view when switching to edit, preview or read mode.
const heading=$('#ala>h2'),bounds=heading?.getBoundingClientRect();
const keepIntro=bounds&&bounds.top>=$('header').offsetHeight-1&&bounds.top<innerHeight&&
 (location.hash==='#ala'||bounds.top<innerHeight/2);
mode=to;
document.body.classList.toggle('writing',to==='edit');
for(const el of nodes){
 if(isList(el)){renderList(el,working[el.dataset.key]);continue}
 setEditable(el,to==='edit');
}
$('#bar').hidden=to==='read';$('#edit span').textContent=to==='read'?'编辑文案':'结束编辑';
$('#edit').setAttribute('aria-label',$('#edit span').textContent);
$('#preview').textContent=to==='preview'?'继续编辑':'预览';
document.documentElement.style.scrollPaddingTop=($('header').offsetHeight+20)+'px';mark();
if(keepIntro)heading.scrollIntoView({block:'start',behavior:'instant'});
}
// Each editor tab has a private backup. The shared fallback permits recovery
// after closing a tab and is only cleared if it still holds this tab's draft.
let lastDraft=null;
function loadDraft(){
 lastDraft=null;
 try{lastDraft=sessionStorage.getItem(draftKey)}catch{}
 if(!lastDraft)try{lastDraft=localStorage.getItem(draftKey)}catch{}
 try{return JSON.parse(lastDraft)}catch{return null}
}
function persist(){
 const draft=diff(live,working).length?JSON.stringify({data:working,parent:live,base}):null;
 draftOK=false;
 for(const type of ['sessionStorage','localStorage']){
  try{
   const storage=window[type];
   if(draft)storage.setItem(draftKey,draft);
   else if(lastDraft&&storage.getItem(draftKey)===lastDraft)storage.removeItem(draftKey);
   draftOK=true;
  }catch{}
 }
 lastDraft=draft;
 mark();
 return draftOK;
}
function refreshDoc(next){undo.push({...working});working=next;apply(working);mark();persist()}
function merge(parent,copy,current){
let data={...current},collide=[];
for(const k of diff(parent,copy)){
if(current[k]!==parent[k]&&current[k]!==copy[k])collide.push(k);
data[k]=copy[k];
}
return {data,collide};
}
function conflictFlow(parent,copy,fresh){
 const current=fresh?.data||live;
 const {data,collide}=merge(parent,copy,current);
 const choose=()=>{
  if(!collide.length){
   if(fresh)setLive(fresh);
   undo=[];working=data;switchMode('edit');apply(working);persist();close();
   return;
  }
  const key=collide.shift();
  show('这段文字有两份修改','<small>已发布</small><p>'+escapeText(displayText(current[key]))+'</p><small>你的改动</small><p>'+escapeText(displayText(copy[key]))+'</p><div class="row"><button id="theirs">采用已发布版本</button><button class="primary" id="mine">保留我的修改</button></div>');
  $('#theirs').onclick=()=>{data[key]=current[key];choose()};
  $('#mine').onclick=choose;
 };
 choose();
}
async function openEditor(){
 if(busy)return;
 busy=true;mark();$('#edit span').textContent='同步中…';
 try{
  if(base<0||unsynced||Date.now()-updated>15000){
   try{setLive(await readAll())}catch{unsynced=true}
  }
  apply(live);working={...live};undo=[];const saved=loadDraft();
  if(saved?.parent&&saved?.data){
   saved.data=migrate(saved.data,saved.parent);
   for(const el of lists)if(saved.parent[el.dataset.key]===undefined)saved.parent[el.dataset.key]=initial[el.dataset.key];
  }
  if(saved?.parent&&saved?.data&&diff(live,merge(saved.parent,saved.data,live).data).length){
   show('发现本机草稿','<p>继续上次的修改，或从已发布版本开始。</p><div class="row"><button id="discard">放弃草稿</button><button id="resume" class="primary">继续编辑</button></div>');
   $('#discard').onclick=()=>{close();switchMode('edit');persist()};
   $('#resume').onclick=()=>conflictFlow(saved.parent,saved.data);
  }else{
   switchMode('edit');persist();
   if(unsynced)notify('暂时无法读取共享文案。可先修改，发布时会重试同步。');
  }
 }finally{
  busy=false;mark();
  if(mode==='read')$('#edit span').textContent='编辑文案';
 }
}
function exit(){if(mode==='read')return;const ok=persist();if(!ok&&diff(live,working).length&&!confirm('浏览器无法保存草稿，确认退出并放弃修改？'))return;const hadDraft=diff(live,working).length;working={...live};apply(live);switchMode('read');undo=[];if(hadDraft&&ok)notify('已切回公开版本，本机草稿已保留。')}
$('#edit').onclick=()=>mode==='read'?openEditor():exit();
$('#preview').onclick=()=>switchMode(mode==='edit'?'preview':'edit');
const report=$('#report');
let lastFocus=null;
function undoEdit(){
 if(busy||!undo.length)return;
 // List rows are rebuilt when a revision is applied. Return the caret to
 // the same field so typing can continue without clicking the page again.
 const active=document.activeElement;
 const group=active?.isContentEditable?active.closest('[data-key]'):null;
 const index=isList(group)?Array.from(group.querySelectorAll('[data-item]')).indexOf(active):-1;
 lastFocus=null;
 working=undo.pop();
 apply(working);
 persist();
 if(!group)return;
 const items=group.querySelectorAll('[data-item]');
 const target=index<0?group:items[Math.min(index,items.length-1)];
 if(target)placeCaret(target,target.textContent.length);
}
$('#undo').onclick=undoEdit;
document.addEventListener('keydown',e=>{
 if(mode!=='edit'||busy||e.defaultPrevented||e.isComposing||e.keyCode===229)return;
 if(e.metaKey===e.ctrlKey||e.shiftKey||e.altKey||e.key.toLowerCase()!=='z')return;
 if(e.target.closest('input,textarea,select')||(e.target.closest('dialog')&&!e.target.isContentEditable))return;
 // The browser's native undo stack cannot restore deleted rows and can
 // include stale text from a previous session. Use the report's stack only.
 e.preventDefault();
 if(!e.repeat)undoEdit();
});
function record(key,value,token){
 if(busy||working[key]===value)return;
 if(lastFocus!==token){undo.push({...working});if(undo.length>150)undo.shift();lastFocus=token}
 working[key]=value;mark();persist();
}
function placeCaret(el,offset=0){
 el.focus();
 const sel=window.getSelection();
 if(sel&&el.firstChild)sel.collapse(el.firstChild,Math.min(offset,el.firstChild.length));
}
function insertRow(group,after,text=''){
 const compare=isCompare(group),list=group.querySelector(compare?'ol':'ul');
 const row=compare?contrastRow(text):pointRow(text);
 if(after)after.insertAdjacentHTML('afterend',row);else list.insertAdjacentHTML('beforeend',row);
 const items=(after?after.nextElementSibling:list.lastElementChild).querySelectorAll('[data-item]');
 for(const el of items)setEditable(el,true);
 if(compare)layoutCompare(group);
 labelSubtitles(group);
 return items[0];
}
function removeRow(li,move){
 const group=li.closest(listSelector);
 const next=(li.nextElementSibling||li.previousElementSibling)?.querySelector('[data-item]');
 li.remove();
 if(isCompare(group))layoutCompare(group);
 labelSubtitles(group);
 record(group.dataset.key,valueOf(group),li);
 if(move){if(next)placeCaret(next,next.textContent.length);else group.querySelector('[data-add]').focus()}
}
report.addEventListener('focusin',e=>{if(e.target.matches('[data-key],[data-item]'))lastFocus=null});
report.addEventListener('input',e=>{
 const group=e.target.closest('[data-key]');if(!group||mode!=='edit')return;
 if(!e.isComposing&&['insertFromPaste','deleteByCut','insertLineBreak','insertParagraph'].includes(e.inputType))lastFocus=null;
 record(group.dataset.key,isList(group)?valueOf(group):group.innerText.replaceAll('\r','').trimEnd(),e.target);
});
report.addEventListener('focusout',e=>{
 if(mode!=='edit')return;
 const el=e.target;
 if(el.matches('[data-item]')){
   const li=el.closest('li');if(!li)return;
   if(!fields(li).some(Boolean)){
     // Let the adjacent remove button receive its click before discarding an empty row.
     requestAnimationFrame(()=>{if(!busy&&mode==='edit'&&li.isConnected&&!fields(li).some(Boolean)&&!li.contains(document.activeElement))removeRow(li,false)});
   }else el.textContent=displayText(itemValue(el));
   return;
 }
 if(!el.matches('[data-key]')||isList(el))return;
 const k=el.dataset.key;
 if(!working[k].trim()){working[k]=live[k];notify('文案不能为空，已恢复这一段。')}
 el.textContent=working[k];mark();persist();
});
report.addEventListener('click',e=>{
 const btn=e.target.closest('[data-add],[data-remove]');
 if(!btn||mode!=='edit')return;
 const group=btn.closest(listSelector);
 if(!group)return;
 if(btn.hasAttribute('data-remove'))removeRow(btn.closest('li'),false);
 else placeCaret(insertRow(group));
});
function splitPoint(el,parts){
 const group=el.closest('.point-list'),selection=window.getSelection();
 const range=selection.rangeCount?selection.getRangeAt(0):null;
 let left=el.textContent,right='';
 if(range&&el.contains(range.commonAncestorContainer)){
   const head=document.createRange(),tail=document.createRange();
   head.selectNodeContents(el);head.setEnd(range.startContainer,range.startOffset);
   tail.selectNodeContents(el);tail.setStart(range.endContainer,range.endOffset);
   left=head.toString();right=tail.toString();
 }
 el.textContent=left+parts[0];
 let dest=el;
 for(const t of parts.slice(1))dest=insertRow(group,dest.closest('li'),t);
 const offset=dest.textContent.length;
 dest.textContent+=right;
 record(group.dataset.key,valueOf(group),parts);
 placeCaret(dest,offset);
}
function nextItem(el){
 const group=el.closest(listSelector);
 if(!isCompare(group)){if(el.textContent.trim())splitPoint(el,['','']);return}
 const row=el.closest('li');
 if(el.matches('strong'))placeCaret(row.querySelector('p'));
 else if(fields(row).some(Boolean))placeCaret(insertRow(group,row));
 else placeCaret(row.querySelector('strong'));
}
report.addEventListener('keydown',e=>{
 if(mode!=='edit'||!e.target.matches('[data-item]')||e.isComposing||e.keyCode===229)return;
 // Keep Shift+Enter native, including the caret and browser undo history.
 if(e.key==='Enter'&&!e.shiftKey){
   e.preventDefault();
   nextItem(e.target);
 }else if(e.key==='Backspace'&&!e.target.textContent.trim()){
   const row=e.target.closest('li');
   if(!fields(row).some(Boolean)){e.preventDefault();removeRow(row,true)}
   else if(e.target.matches('p')){
     e.preventDefault();const title=row.querySelector('strong');placeCaret(title,title.textContent.length);
   }
 }
});
report.addEventListener('beforeinput',e=>{
 if(mode==='edit'&&e.target.matches('[data-item]')&&!e.isComposing&&e.inputType==='insertParagraph'){
  e.preventDefault();nextItem(e.target);
 }
});
report.addEventListener('paste',e=>{
 if(mode!=='edit'||!e.target.matches('[data-item]')||e.target.hasAttribute('data-part'))return;
 const raw=e.clipboardData?.getData('text/plain');
 if(raw&&/[\r\n]/.test(raw)){
  e.preventDefault();const parts=raw.split(/\r?\n|\r/).map(s=>s.trim()).filter(Boolean);
  if(parts.length)splitPoint(e.target,parts);
 }
});
$('#history').onclick=()=>{
 show('已发布版本','<p>选择版本载入编辑区，点「发布」后才会同步给其他人。</p>'+
  versions.map((v,i)=>'<button class="revision" data-number="'+i+'">'+escapeText(v.name)+(i===versions.length-1?'　·　当前':'')+'</button>').reverse().join(''));
 $$('.revision').forEach(b=>b.onclick=()=>{
  const next=versions[Number(b.dataset.number)];
  refreshDoc({...next.data});close();switchMode('edit');notify('已载入所选版本，可撤销或重新发布。');
 });
};
function published(state){
 setLive(state);working={...live};undo=[];lastFocus=null;
 apply(live);switchMode('read');persist();notify('已发布，其他人打开原链接即可看到。');
}
$('#publish').onclick=async()=>{
 if(busy||offline||!diff(live,working).length)return;
 const previous=mode,parent=live,copy={...working};
 busy=true;persist();switchMode('preview');
 try{
  const seed=await baseline();
  // A server-side lock compares base and version in a single write. If another
  // tab won the race, retry only non-overlapping edits against its revision.
  let state=unsynced||base<0?await readAll():{version:base,data:live};
  for(let attempt=0;attempt<3;attempt++){
   const proposal=merge(parent,copy,state.data);
   if(proposal.collide.length){
    switchMode(previous);conflictFlow(parent,copy,state);return;
   }
   const keys=diff(state.data,proposal.data);
   if(!keys.length){published(state);return}
   const changes=Object.fromEntries(keys.map(k=>[k,proposal.data[k]]));
   try{
    const result=compose(seed,await request({base:state.version,changes}));
    if(result.version!==state.version+1||!keys.every(k=>result.data[k]===changes[k]))throw Error('unverified');
    published(result);return;
   }catch(error){
    if(error.message==='size'||error.message==='invalid')throw error;
    // A write may have committed even if its response was lost. Verify by
    // reading; only an explicit version conflict permits an automatic retry.
    unsynced=true;
    const fresh=await readAll();
    if(fresh.version<=state.version)throw error;
    if(keys.every(k=>fresh.data[k]===changes[k])){published(fresh);return}
    if(error.message!=='conflict')throw error;
    state=fresh;
   }
  }
  throw Error('busy');
 }catch(error){
  switchMode(previous);persist();
  const reason=error.message==='size'||error.message==='invalid'?'请检查文案长度与格式。':'暂未确认发布，请重试。';
  notify(reason+(draftOK?'修改已保留在本机。':'请先保留此窗口。'));
 }finally{busy=false;mark()}
};
// Keep the template out of view until a published version is on screen.
// Restore only the published log. Private drafts stay in the editor.
const gate=$('#copyGate'),retry=$('#retryCopy');
function revealCopy(){
 if(gate)gate.hidden=true;
 report.inert=false;
 $('#edit').disabled=false;
}
function restorePublished(){
 try{
  const saved=JSON.parse(localStorage.getItem(cacheKey));
  if(!saved?.ok||!saved.version||saved.version<releaseVersion)return;
  const seed={data:initial,history:[{name:'初始评审稿',data:initial}]};
  const cached=compose(seed,saved);
  setLive(cached,true);
  apply(live);
  revealCopy();
 }catch{} // Missing, disabled or damaged storage must not expose the template.
}
// Only ever display a verified release. A network failure cannot turn a
// static fallback into a publishable base or supersede a newer live version.
let release;
function loadRelease(){
 const bundled=document.getElementById?.('released-copy')?.textContent;
 if(!release)release=(bundled?Promise.resolve(bundled):fetchFile('./published.json')).then(raw=>{
   const item=JSON.parse(raw);
   if(item.ok!==true || item.version!==releaseVersion || item.revisions.length!==1 ||
      !item.revisions[0].checkpoint || !item.revisions[0].changes.headline)throw Error('checkpoint');
   return compose({data:initial,history:[{name:'初始评审稿',data:initial}]},item);
 }).catch(()=>{release=null;return null});
 return release;
}
async function showRelease(warn=true){
 if(base>=0||offline)return;
 const cached=await loadRelease();
 if(!cached||base>=0||mode!=='read'||busy)return;
 setLive(cached,true);
 apply(live);
 revealCopy();
 if(warn)notify('暂时未能获取最新文案，正在显示已发布的第 '+base+' 版。');
}
async function sync(first=false){
 if(mode!=='read'||busy||(!first&&document.hidden)||$('#panel').open)return;
 try{
  const fresh=await readAll();
  if(mode!=='read'||busy||$('#panel').open||fresh.version<base)return;
  const changed=base!==fresh.version||unsynced;
  setLive(fresh);
  if(changed)apply(live);
  revealCopy();
 }catch{
  if(mode!=='read'||busy)return;
  if(base<0&&gate){
   await showRelease();
   if(base>=0||mode!=='read'||busy)return;
  }
  const warn=!unsynced||first;
  unsynced=true;
  if(base<0&&gate){
   $('#copyMessage').textContent='暂时无法读取已发布文案，请检查网络后重试。';
   retry.hidden=false;
  }else if(warn)notify('暂时无法同步，当前显示上次读取的版本。');
 }
}
if(offline){$('#publish').hidden=true;revealCopy()}
else{
 report.inert=true;
 $('#edit').disabled=true;
 if(retry)retry.onclick=()=>{
   retry.hidden=true;
   $('#copyMessage').textContent='正在读取已发布文案…';
   return sync(true);
 };
 restorePublished();
 if(base<0){
   // Render the bundled checkpoint immediately, even on the first visit.
   // A cached snapshot is never accepted as a confirmed publishing base.
   showRelease(false);
   setTimeout(()=>{
     if(base>=0&&unsynced&&mode==='read'&&reading)notify('正在同步，暂时显示已发布的第 '+base+' 版。');
   },6000);
 }
 setInterval(sync,45000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)return sync()});
 window.addEventListener('online',()=>sync());
}
sync(true);
})();
