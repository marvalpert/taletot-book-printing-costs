const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const go=async w=>{const c=await b.newContext({viewport:{width:w,height:850}});const g=await c.newPage();g.on('pageerror',e=>console.log(w,'ERR',e.message));await g.goto('http://localhost:8199/index.html');await g.click('#startBtn');await g.fill('#childName','Maya');await g.click('#step1Next');return g};
const lone=g=>g.evaluate(()=>{const o=[];document.querySelectorAll('.screen.active .wizard-step.active :is(h2,p,label),#storyText,#pageTitle').forEach(e=>{if(!e.offsetParent)return;const L={};const tw=document.createTreeWalker(e,4);let n;while(n=tw.nextNode())for(const m of n.data.matchAll(/\S+/g)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const y=Math.round(r.getBoundingClientRect().bottom/8);(L[y]=L[y]||[]).push(m[0])}const v=Object.values(L);if(v.length>1&&v.some(x=>x.length==1))o.push(v.map(x=>x.join(' ')).join(' / '))});return o});
await Promise.all([360,390,430,1200].map(async w=>{const g=await go(w);
 const n=await g.$eval('#homeCountry',s=>[s.options.length,s.selectedOptions[0].text]);
 console.log(w,'countries',n.join(),'LONE2',await lone(g),'overflow',await g.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
 if(w==390)await g.screenshot({path:'test-output/t2.png'});
 await g.selectOption('#homeCountry',w==360?{label:'Philippines'}:w==1200?{label:'United States (USA)'}:{label:'Italy'});
 await g.click('#step2 .grow2');await g.click('#step3 .grow2');await g.click('#step4 .grow2');
 console.log(w,'LONE5',await lone(g));
 await g.fill('#hardLately',"She won't go to bed");
 console.log(w,await g.textContent('#hardLatelyHint'),await g.inputValue('#storyTopic'),'LONE5b',await lone(g));
 if(w==390)await g.screenshot({path:'test-output/t5.png'});
 if(w==390){const T={"hits her brother when mad":"control-tantrums","grandma forgets my name":"memory-loss","won't share toys":"manners-share","afraid of the dentist":"dentist","picky eater":"habits-food","cries for toys at the store":"control-store-toy","doesn't listen":"manners-listen","nervous about starting kindergarten":"first-day","forgets his homework":"school-focus","talks back":"manners-please","leaves toys everywhere":"manners-tidy","gives up easily":"school-try","new baby brother":"new-baby","moving to a new house":"","screams a lot":"control-tantrums","gets frustrated":"control-calm","no friends":"social-friend"};
  for(const [k,v] of Object.entries(T)){const r=await g.evaluate(k=>storyForHard(k),k);if(r!==v)console.log('MISS',k,r)}}
 await g.click('#generateBtn');await g.waitForSelector('#readerScreen.active');
 const p=await g.evaluate(()=>[bookPages.length,bookPages[0].title,bookPages[0].text,JSON.stringify(bookPages[17].blocks).slice(-150)]);console.log(w,p);
 if(w==360){console.log('FIT',await g.evaluate(async()=>{const o=drawBlocks,bad=[];let cur;drawBlocks=function(){const r=o.apply(this,arguments);if(!r)bad.push(cur);return r};for(const k in STORIES){$('storyTopic').value=k;$('customStoryIdea').value='';buildBook();for(const f of ['full','border','photo'])for(const i of [0,17]){cur=k+' '+f+' '+i;await paintPage(bookPages[i],i,f)}}return bad}))}
 if(w==390){for(const i of [0,17]){const u=await g.evaluate(async i=>(await paintPage(bookPages[i],i,'full')).toDataURL('image/jpeg',.8),i);require('fs').writeFileSync('test-output/pg'+i+'.jpg',Buffer.from(u.split(',')[1],'base64'))}}
}));await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
