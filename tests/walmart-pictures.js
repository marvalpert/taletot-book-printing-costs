// Saves the Walmart zip, builds every story, and looks for lone words in the printing steps.
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch();
await Promise.all([360,390,430,1200].map(async w=>{const g=await(await b.newContext({viewport:{width:w,height:850}})).newPage();
g.on('pageerror',e=>console.log(w,'ERR',e.message));
await g.goto('http://localhost:8199/index.html');await g.click('#startBtn');await g.fill('#childName','Maya');await g.click('#step1Next');
for(const s of [2,3,4])await g.click('#step'+s+' .grow2');
await g.click('#generateBtn');await g.waitForSelector('#readerScreen.active');
console.log(w,'lone words',JSON.stringify(await g.evaluate(()=>{for(let e=document.getElementById('printBox');e;e=e.parentElement){e.hidden=false;if(getComputedStyle(e).display==='none')e.style.display='block'}
const o=[];document.querySelectorAll('#printBox :is(p,li,h3,h4,button)').forEach(e=>{if(!e.offsetParent)return;const L={},t=document.createTreeWalker(e,4);let n;while(n=t.nextNode())for(const m of n.data.matchAll(/[^\s]+/g)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const y=Math.round(r.getClientRects()[0].bottom/8);(L[y]=L[y]||[]).push(m[0])}const v=Object.values(L);if(v.length>1&&v.some(x=>x.length==1&&!/\u00a0/.test(x[0])))o.push(v.map(x=>x.join(' ')).join(' / '))});return o})),'sideways',await g.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
if(w==390)await g.locator('#printBox').screenshot({path:'test-output/print-box.png'});
if(w==1200){console.log('stories',await g.evaluate(()=>{const r=[];for(const k in STORIES){$('storyTopic').value=k;$('customStoryIdea').value='';buildBook();r.push(bookPages.length+'/'+walmartPages().length)}$('storyTopic').selectedIndex=1;buildBook();return r.length+' stories, pages/pictures: '+[...new Set(r)].join()}));
fs.mkdirSync('test-output/walmart',{recursive:true});
for(let i=0;i<22;i++){const u=await g.evaluate(async i=>{const s=walmartPages()[i],c=await paintPage(s.page,s.number,'photo');return [c.width+'x'+c.height,c.toDataURL('image/jpeg',.6)]},i);if(i==0)console.log('picture size',u[0]);fs.writeFileSync('test-output/walmart/'+String(i+1).padStart(2,'0')+'.jpg',Buffer.from(u[1].split(',')[1],'base64'))}}
}));await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
