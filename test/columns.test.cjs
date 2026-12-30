const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const load=name=>fs.readFileSync(require('node:path').join(__dirname,'..',name),'utf8');
const update=require('node:vm').runInNewContext('('+load('flow.js').match(/function updateColumnThumb[\s\S]*?\n\}/)[0]+')');
test('Column thumb never creates additional scroll range, even on elastic fling',()=>{
 const s={};
 const el={clientHeight:490,firstElementChild:{offsetHeight:1800},style:{
   setProperty(k,v){s[k]=parseFloat(v)},removeProperty(k){delete s[k]}
 },toggleAttribute(k,b){s.active=b},get scrollHeight(){throw Error('measured indicator instead of image')}};
 for(const y of [-111,0,450,1309.8,1310,1600,3000]){
   el.scrollTop=y;update(el);
   assert(s.active);assert(s['--pos']>=0);
   assert(s['--pos']+s['--size']<1800);
   if(y>=1310)assert.equal(s['--pos']+s['--size'],1799);
 }
 for(const h of [500,490,310,0]){
   el.firstElementChild.offsetHeight=h;update(el);
   if(h>490)assert(s['--pos']+s['--size']<h);
   else assert.deepEqual(s,{active:false});
 }
});
test('Only overflowing columns use touch containment',()=>{
 const css=load('revision.css');
 assert.match(css,/\.compact-shots \.full-scroll\[data-scrollable\],\s*\.ala-boards\.compact:not\(\.single\) \.art-window\[data-scrollable\]\{\s*overscroll-behavior-y:none/);
});
