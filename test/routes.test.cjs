'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const read=file=>fs.readFileSync(require('node:path').resolve(__dirname,'..',file),'utf8');
function simulate(){
 const images=[],timers=new Set();
 class Image{
   isConnected=true;
   events=new Map();
   constructor(){images.push(this)}
   addEventListener(type,fn){this.events.set(type,fn)}
   removeEventListener(type){this.events.delete(type)}
   removeAttribute(name){delete this[name]}
   ok(){this.naturalWidth=300;this.onload?.();this.events.get('load')?.()}
 }
 const routes=vm.runInNewContext(read('routes.js')+'\nreportRoutes',{
   Image,location:{hostname:'muggle-icon.github.io'},
   setTimeout(fn,ms){const task={fn,ms};timers.add(task);return task},
   clearTimeout(task){timers.delete(task)}
 });
 return {routes,images,Image,tick(ms){for(const task of [...timers])if(task.ms===ms){timers.delete(task);task.fn()}}};
}
const paint=()=>new Promise(resolve=>setImmediate(resolve));
const name='images/view-tala-home-sm.webp';
test('A healthy connection fetches each long image on only the winning route',async()=>{
 for(const i of [0,1]){
   const {routes,images,Image,tick}=simulate();
   images[i].ok();
   const img=new Image();routes.image(img,name);await paint();
   assert.equal(img.src,(i?'https://ala-website-review.pages.dev/':'')+name);
   img.ok();tick(2400);
   assert.equal(images.length,3);
 }
});
test('A hanging probe never blocks the image, late completions cannot overwrite another language',async()=>{
 const {routes,images,Image,tick}=simulate(),img=new Image();
 routes.image(img,name);tick(450);await paint();
 assert.equal(img.src,name);tick(2400);
 const second=images.at(-1);assert(second.src.endsWith(name));
 routes.image(img,'images/page-03.jpg');await paint();
 second.ok();assert.equal(img.src,'images/page-03.jpg');
});
test('On a stall, retain the original request until the replacement works',async()=>{
 const {routes,images,Image,tick}=simulate(),img=new Image();
 images[0].ok();routes.image(img,name);await paint();tick(2400);
 assert.equal(img.src,name);images.at(-1).ok();assert.equal(img.src,'https://ala-website-review.pages.dev/'+name);
});
test('Exhaust both routes exactly once before using original artwork',async()=>{
 const {routes,images,Image,tick}=simulate(),img=new Image();
 images[1].ok();let failed=0;
 routes.image(img,name,()=>failed++);await paint();
 img.onerror();assert.equal(failed,0);images.at(-1).onerror();tick(2400);
 assert.equal(images.length,4);assert.equal(failed,1);
});
test('Bundled snapshot is plain data, identical to the public checkpoint',()=>{
 const html=read('index.html');
 const src=html.split('id="released-copy">')[1].split('</script>')[0];
 assert(!src.includes('<'));assert.deepEqual(JSON.parse(src),JSON.parse(read('published.json')));
 assert(!html.includes('<script src=')&&!html.includes('<link rel="stylesheet"'));
});
