// Builds books with TaleTot's cast. Checks the page counts and that every page keeps the same child.
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch();
const books=[['girl-haitian','new-baby'],['boy-chinese','control-tantrums'],['girl-mexican','dentist']];
await Promise.all(books.map(async([kid,topic],n)=>{const g=await(await b.newContext({viewport:{width:390,height:850}})).newPage();g.on('pageerror',e=>console.log('ERR',e.message));
await g.goto('http://localhost:8199/index.html');for(let i=0;i<60&&await g.evaluate(()=>!!document.getElementById('loading')||typeof PEOPLE==='undefined'||typeof people==='undefined');i++)await g.waitForTimeout(400);
if(!n){console.log(JSON.stringify(await g.evaluate(()=>{const bad=[],mix=[],sz=new Set();let count=0;const all=STARS.concat(ANIMALS);S.name='Maya';
for(const k of all)for(const t in STORIES){S.look=k.id;S.mode=isAnimal(k.id)?'animals':'likeness';S.animal=k.id;S.star=k.girl?'girl':'boy';S.gender=S.star;S.topic=t;S.family='mom-dad';buildBook();count++;sz.add(bookPages.length+'/'+walmartPages().length);bookPages.forEach((p,i)=>{if(!p.img.includes('|'+k.id+'|'))mix.push([k.id,t,i,p.img.slice(0,80)])})}
return {children:STARS.length,animals:ANIMALS.length,people:Object.fromEntries(Object.entries(PEOPLE).map(([a,v])=>[a,v.length])),backgrounds:ROOTS.length,stories:Object.keys(STORIES).length,books:count,sizes:[...sz],pagesWithAnotherChild:mix.length,example:mix.slice(0,3)}})));}
fs.mkdirSync('test-output/'+n,{recursive:true});
await g.evaluate(([kid,topic])=>{const k=kidById(kid);S.name=k.girl?'Maya':'Leo';S.look=kid;S.mode='likeness';S.star=S.gender=k.girl?'girl':'boy';S.topic=topic;S.family='mom-dad';buildBook()},[kid,topic]);
for(let i=0;i<20;i++){const u=await g.evaluate(async i=>{const c=await paintPage(bookPages[i],i,'photo'),d=document.createElement('canvas');d.width=440;d.height=320;d.getContext('2d').drawImage(c,0,0,440,320);return d.toDataURL('image/jpeg',.85)},i);fs.writeFileSync('test-output/'+n+'/'+String(i).padStart(2,'0')+'.jpg',Buffer.from(u.split(',')[1],'base64'))}
}));await b.close()})().catch(e=>{console.log(e.message);process.exit(1)})
