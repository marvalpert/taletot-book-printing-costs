const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:360,height:800}});const g=await c.newPage();g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('http://localhost:8199/index.html');
await g.click('#startBtn');await g.fill('#childName','Maya');await g.selectOption('#childAge','toddler');await g.click('#step1Next');
const r=await g.evaluate(()=>{const out={bad:[],plural:[],long:[],lone:[],shift:[]};readStep1();showScreen('readerScreen');
 for(const fam of ['mom-dad','single-mom'])for(const k of [...Object.keys(STORIES),'custom']){S.family=fam;$('customStoryIdea').value=k=='custom'?'Learning to ride a bike':'';if(k!='custom')$('storyTopic').value=k;
  $('childAge').value='preschool';buildBook();const a=bookPages.map(p=>pageKey=p.img.length);$('childAge').value='toddler';buildBook();
  if(bookPages.length!=20)out.bad.push(k+bookPages.length);
  bookPages.slice(1,16).forEach((p,i)=>{if(!p.text||/[{}]|undefined/.test(p.text))out.bad.push(k+i+p.text);if(p.text.split(/\s+/).length>11)out.long.push(p.text);
   if(fam=='mom-dad'&&/Mom and Dad [a-z]+/.test(p.text))out.plural.push(p.text.match(/Mom and Dad [a-z]+/)[0]);
   currentPage=i+2;renderPage();const e=$('storyText'),n=e.firstChild,L={};for(const m of n.data.matchAll(/\S+/g)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const y=Math.round(r.getBoundingClientRect().bottom/8);(L[y]=L[y]||[]).push(m[0])}const v=Object.values(L);if(v.length>1&&v.some(x=>x.length==1))out.lone.push(p.text)})}
 out.plural=[...new Set(out.plural)];out.lone=[...new Set(out.lone)];out.long=[...new Set(out.long)];return out});
console.log(JSON.stringify(r,null,1));
const w=await g.evaluate(async()=>{S.family='single-mom';$('customStoryIdea').value='';const o=[];for(const [k,i] of [['habits-bedtime',3],['control-tantrums',3],['memory-loss',10],['dentist',10]]){$('storyTopic').value=k;buildBook();const cv=await paintPage(bookPages[i],i,'full');o.push(cv.toDataURL('image/jpeg',.7))}return o});
w.forEach((u,i)=>fs.writeFileSync('test-output/td'+i+'.jpg',Buffer.from(u.split(',')[1],'base64')));await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
