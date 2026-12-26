const {chromium}=require('playwright'),fs=require('fs');const D='test-output/';fs.mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();const vals=['0','1'];await Promise.all(vals.map(async v=>{const c=await b.newContext({viewport:{width:1200,height:900}});const g=await c.newPage();
await g.exposeFunction('gotFile',(n,s)=>fs.writeFileSync(D+v+'.pdf',Buffer.from(s,'base64')));
await g.addInitScript(()=>{Object.defineProperty(window,'claude',{value:{use:async()=>({save:async o=>{const u=new Uint8Array(await o.data.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));await gotFile(o.filename,btoa(s))}})},writable:false})});
await g.goto('http://localhost:8199/index.html');
const size=await g.evaluate(i=>{document.getElementById('childName').value='Maya';readStep1();document.getElementById('storyTopic').value='memory-loss';buildBook();showScreen('readerScreen');currentPage=1;renderPage();const r=document.querySelectorAll('input[name=pageSize]')[i];r.checked=true;document.getElementById('pdfBookBtn').click();return r.value},+v);
for(let i=0;i<45&&!fs.existsSync(D+v+'.pdf');i++)await g.waitForTimeout(1000);console.log(v,size,await g.textContent('#saveStatus'))}));await b.close()})().catch(e=>console.log('ERR',e.message))
