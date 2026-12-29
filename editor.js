'use strict';
(()=>{
const repo='https://github.com/Muggle-icon/ala-website-review';
const nodes=$$('[data-key]'), refs=Object.fromEntries(nodes.map(e=>[e.dataset.key,e]));
const listSelector='.point-list,.compare-list';
const isList=el=>el?.matches(listSelector);
const isCompare=el=>el?.classList.contains('compare-list');
const lists=nodes.filter(isList);
// One revision per column. Keep the two lines for each title/detail pair together,
// including empty fields. Soft line breaks inside a field are not row delimiters.
const cell=text=>text.trim().replace(/\r\n?|\n/g,'\u2028');
const fields=li=>Array.from(li.querySelectorAll('[data-item]'),p=>cell(p.textContent));
function valueOf(el){
 if(isCompare(el))return Array.from(el.querySelectorAll('li'),fields).filter(pair=>pair.some(Boolean)).flat().join('\n');
 if(isList(el))return Array.from(el.querySelectorAll('[data-item]'),p=>p.textContent.trim()).filter(Boolean).join('\n');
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
   else{lines[i]=copy[key];result[id]=lines.filter(Boolean).join('\n')}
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
function renderList(group,value){
 if(isCompare(group)){
   const lines=value?value.split('\n'):[],rows=[];
   for(let i=0;i<lines.length;i+=2)rows.push(contrastRow(lines[i],lines[i+1]));
   group.querySelector('ol').innerHTML=rows.join('');
   layoutCompare(group);
 }else group.querySelector('ul').innerHTML=value?value.split('\n').filter(t=>t.trim()).map(pointRow).join(''):'';
 for(const el of group.querySelectorAll('[data-item]'))setEditable(el,mode==='edit');
}
const initial=snapshot(), draftKey='ala-mx-review/draft-v1';
let versions=[],live={...initial},working={...initial},undo=[],mode='read',timer,busy=false;
let base='base',seen={},conflicts=[];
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
const fetchFile=async url=>{const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error('版本未同步');return r.text()};
const dateText=key=>new Date(Number(key.slice(0,13))).toLocaleString('zh-CN',{hour12:false});
const readFile=async name=>{
const raw=await fetchFile('./revisions/'+name);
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
async function readAll(){
if(location.protocol==='file:')return {data:{...initial},stamp:{},history:[{name:'离线会议稿',data:initial}],rejects:[],id:'base'};
const paths=JSON.parse(await fetchFile('./history.json?check='+Date.now()));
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
function setLive(x){live=x.data;versions=x.history;seen=x.stamp;base=x.id;conflicts=x.rejects}
function mark(){
const num=diff(live,working).length;
$('#status').textContent=(mode==='preview'?'预览':'编辑')+'　'+(num?num+' 处改动 · 尚未发布':'只有仓库协作者可发布');
$('#undo').disabled=!undo.length;$('#publish').disabled=!num||busy;
}
function switchMode(to){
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
}
function persist(){
try{if(diff(live,working).length)localStorage.setItem(draftKey,JSON.stringify({data:working,parent:live,base}));else localStorage.removeItem(draftKey);return true}catch{return false}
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
function conflictFlow(parent,copy){
let {data,collide}=merge(parent,copy,live);
const choose=()=>{
if(!collide.length){undo=[];working=data;switchMode('edit');apply(working);persist();close();return}
const k=collide.shift();
show('同一段有两次修改','<small>线上最新</small><p>'+escapeText(live[k])+'</p><small>你的改动</small><p>'+escapeText(copy[k])+'</p><div class="row"><button id="theirs">采用线上</button><button class="primary" id="mine">保留我的修改</button></div>');
$('#theirs').onclick=()=>{data[k]=live[k];choose()};$('#mine').onclick=choose;
};choose()
}
async function openEditor(){
if(busy)return;busy=true;
try{
const now=await readAll();setLive(now);apply(live);working={...live};undo=[];let saved;
try{saved=JSON.parse(localStorage.getItem(draftKey))}catch{}
if(saved?.parent&&saved?.data){
 saved.data=migrate(saved.data,saved.parent);
 for(const el of lists)if(saved.parent[el.dataset.key]===undefined)saved.parent[el.dataset.key]=initial[el.dataset.key];
}
if(saved?.parent&&saved?.data&&diff(live,merge(saved.parent,saved.data,live).data).length){
show('发现本机草稿','<p>继续上次的改稿，或从当前公开版本开始。</p><div class="row"><button id="discard">放弃草稿</button><button id="resume" class="primary">继续改稿</button></div>');
$('#discard').onclick=()=>{close();switchMode('edit');persist()};$('#resume').onclick=()=>conflictFlow(saved.parent,saved.data);
}else{switchMode('edit');persist();notify(conflicts.length?'有并发修订待核对，请查看历史版本。':'点击文字改稿，回车新增一条，点 × 删除。草稿仅存本机。')}
}catch{notify('暂时无法读取线上版本，为防止覆盖改稿，请联网后重试。')}finally{busy=false;mark()}
}
function exit(){if(mode==='read')return;const ok=persist();if(!ok&&diff(live,working).length&&!confirm('浏览器无法保存草稿，确认退出并放弃修改？'))return;const hadDraft=diff(live,working).length;working={...live};apply(live);switchMode('read');undo=[];if(hadDraft)notify('已切回公开版本，本机草稿已保留。')}
$('#edit').onclick=()=>mode==='read'?openEditor():exit();$('#exit').onclick=exit;
$('#preview').onclick=()=>switchMode(mode==='edit'?'preview':'edit');
$('#save').onclick=()=>notify(persist()?'草稿已保存在此浏览器，发布后才会同步给其他人。':'此浏览器无法保存草稿。');
$('#undo').onclick=()=>{if(undo.length){lastFocus=null;working=undo.pop();apply(working);mark();persist()}};
const report=$('#report');
let lastFocus=null;
function record(key,value,token){
 if(working[key]===value)return;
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
 return items[0];
}
function removeRow(li,move){
 const group=li.closest(listSelector);
 const next=(li.nextElementSibling||li.previousElementSibling)?.querySelector('[data-item]');
 li.remove();
 if(isCompare(group))layoutCompare(group);
 record(group.dataset.key,valueOf(group),li);
 if(move){if(next)placeCaret(next,next.textContent.length);else group.querySelector('[data-add]').focus()}
}
report.addEventListener('focusin',e=>{if(e.target.matches('[data-key],[data-item]'))lastFocus=null});
report.addEventListener('input',e=>{
 const group=e.target.closest('[data-key]');if(!group||mode!=='edit')return;
 record(group.dataset.key,isList(group)?valueOf(group):group.innerText.replaceAll('\r','').trimEnd(),e.target);
});
report.addEventListener('focusout',e=>{
 if(mode!=='edit')return;
 const el=e.target;
 if(el.matches('[data-item]')){
   const li=el.closest('li');if(!li)return;
   if(!fields(li).some(Boolean)){
     // Let the adjacent remove button receive its click before discarding an empty row.
     requestAnimationFrame(()=>{if(li.isConnected&&!fields(li).some(Boolean)&&!li.contains(document.activeElement))removeRow(li,false)});
   }else el.textContent=cell(el.textContent);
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
 if(e.key==='Enter'){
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
 if(mode==='edit'&&e.target.matches('[data-item]')&&!e.isComposing&&['insertParagraph','insertLineBreak'].includes(e.inputType)){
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
show('已发布版本','<p>选取一个版本恢复到编辑区。再次发布后才会更新公开页面。</p>'+versions.map((v,i)=>'<button class="revision" data-number="'+i+'">'+escapeText(v.name)+(i===versions.length-1?'　·　当前':'')+'</button>').reverse().join('')+
(conflicts.length?'<p>以下修订与前一版本冲突，未覆盖正文。请对照原文重新提交。</p>'+conflicts.map(f=>'<a target="_blank" rel="noreferrer" href="'+repo+'/blob/main/revisions/'+f+'">'+f+'</a>').join(''):'')+
'<div class="row"><a target="_blank" rel="noreferrer" href="'+repo+'/commits/main/">GitHub 提交历史 ↗</a></div>');
$$('.revision').forEach(b=>b.onclick=()=>{const next=versions[Number(b.dataset.number)];refreshDoc({...next.data});close();switchMode('edit');notify('已载入所选版本，可撤销或重新发布。')})
};
let oldObjectUrl;
function preparePublish(){
const keys=diff(live,working);if(!keys.length)return;
const name=Date.now()+'-'+Math.random().toString(36).slice(2,8).padEnd(6,'0')+'.txt';
const note=['ALA 官网改版汇报 · 文案修订',...keys.map(k=>'【'+k+' · '+(seen[k]||'base')+'】\n｜'+working[k].split('\n').join('\n｜'))].join('\n\n')+'\n';
const params=new URLSearchParams({filename:'revisions/'+name,value:note});
const url=repo+'/new/main?'+params.toString();
const short=url.length<=7000;
if(oldObjectUrl)URL.revokeObjectURL(oldObjectUrl);oldObjectUrl=URL.createObjectURL(new Blob([note],{type:'text/plain;charset=utf-8'}));
const alt='<p>下载修订文件，原名上传到已指定的文件夹。点击 GitHub 的 Commit changes 确认。</p><div class="row"><a download="'+name+'" href="'+oldObjectUrl+'">下载修订文件</a><a target="_blank" rel="noreferrer" href="'+repo+'/upload/main/revisions">前往上传 ↗</a></div>';
show('发布 '+keys.length+' 处改动','<p>发布后所有访客都能看到。请使用有写入权限的 GitHub 账号确认。无需向本页提供账号或密钥。</p><div class="diff">'+keys.map(k=>'<div><small>'+escapeText(live[k])+'</small>'+escapeText(working[k]||'（删除本组全部观点）')+'</div>').join('')+'</div>'+
(short?'<div class="row"><a id="confirmGit" class="primary" target="_blank" rel="noreferrer" href="'+escapeText(url)+'">在 GitHub 确认发布 ↗</a><button id="copy">复制修订内容</button></div><p>新窗口会预填修订。确认文字齐全后，点击 Commit changes，直接提交到 main。若内容为空，可复制后粘贴。</p><details><summary>改用修订文件上传</summary>'+alt+'</details>':alt)+
'<div class="row"><button id="checkLive">检查公开版本</button></div><small id="syncInfo">GitHub 部署需要一些时间。确认完成后，在此检查同步状态。</small>');
if($('#copy'))$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(note);$('#copy').textContent='已复制'}catch{$('#syncInfo').textContent='剪贴板不可用，请改用修订文件上传。'}};
$('#checkLive').onclick=async()=>{
try{let now=await readAll();if(now.rejects.includes(name)){$('#syncInfo').textContent='已收到其他人对同一段的修改。请关闭此窗口并再次点发布，逐段核对。';return}
if(keys.every(k=>now.data[k]===working[k])){setLive(now);working={...live};apply(live);persist();close();switchMode('read');notify('已核对公开版本，所有改动都已同步。')}
else $('#syncInfo').textContent='尚未检测到全部改动。请确认 GitHub 已提交，稍后再检查。'}catch{$('#syncInfo').textContent='版本暂时不可用，请稍后重试。'}
};
}
$('#publish').onclick=async()=>{
if(busy)return;busy=true;mark();
try{
const data=await readAll();
if(data.id!==base){let parent=live;setLive(data);conflictFlow(parent,working);notify('已合并最新版本。请核对后再发布。');return}
preparePublish();
}catch{notify('无法核对当前版本，未发布。请稍后再试。')}finally{busy=false;mark()}
};
async function sync(){
if(mode!=='read'||busy)return;
try{const data=await readAll();if(mode==='read'&&!busy){setLive(data);apply(live)}}catch{notify('暂时无法读取修订记录，当前展示基准稿。')}
}
if(location.protocol==='file:')$('#publish').hidden=true;
sync();document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
})();
