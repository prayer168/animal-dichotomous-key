// Run after: python -m http.server 8765
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const output=process.env.QA_OUTPUT || require('node:path').join(require('node:os').tmpdir(),'animal-expanded-qa');
fs.mkdirSync(output,{recursive:true});
const url=process.env.QA_URL || 'http://127.0.0.1:8765';
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const context=await browser.newContext({viewport:{width:1440,height:900}});
 const page=await context.newPage();
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);
 await page.waitForSelector('#question-bank');
 const report={pairs:0,rounds:[],edgeCases:[],errors};
 const data=await page.evaluate(()=>{
   let count=0;
   const issues=[];
   const saved=[...pair];
   for(const bankId of ['common','taiwan','world']) {
     const pool=animals.filter(a=>a.banks.includes(bankId));
     for(let i=0;i<pool.length;i++) for(let j=i+1;j<pool.length;j++) {
       pair.splice(0,2,pool[i].id,pool[j].id);
       const result=comparison();
       if(result.labels.some(region=>!region.length)) issues.push([bankId,pool[i].id,pool[j].id]);
       if(result.labels.some(region=>region.length>4)) issues.push('too many facts');
       count++;
     }
   }
   pair.splice(0,2,...saved);
   return {count,issues,counts:['common','taiwan','world'].map(b=>animals.filter(a=>a.banks.includes(b)).length),unique:new Set(animals.map(a=>a.scientificName)).size,total:animals.length};
 });
 assert.deepEqual(data.counts,[40,60,60]);
 assert.equal(data.unique,data.total);
 assert.deepEqual(data.issues,[]);
 report.pairs=data.count;
 const imageFailures=await page.evaluate(async()=>{
   const results=await Promise.all(animals.map(animal=>new Promise(resolve=>{
     const image=new Image(); image.onload=()=>resolve(image.naturalWidth>0?null:animal.id);
     image.onerror=()=>resolve(animal.id); image.src='assets/'+animal.id+'.svg';
   })));
   return results.filter(Boolean);
 });
 assert.deepEqual(imageFailures,[]);
 const unknownWorks=await page.evaluate(()=>{
   const a={...animals[0],observations:{...animals[0].observations,webbed:null}};
   return features.webbed.test(a)===null && !availableQuestions({cards:[a,animals.find(a=>a.id==='w-platypus')],path:[]}).includes('webbed');
 });
 assert.ok(unknownWorks,'unknown must not be treated as false');
 async function finishRound() {
   let splits=0;
   while(await page.evaluate(()=>Boolean(activeBranch))) {
     assert.ok(splits<100,'classification must terminate');
     const assignments=await page.evaluate(()=>activeBranch.cards.map(a=>({id:a.id,side:answer(a,activeBranch.question||questionId)})));
     for(const a of assignments) await page.locator(`[data-action="answer-card"][data-value="${a.id}:${a.side}"]`).click();
     await page.locator('[data-action="next-branch"]').click();
     splits++;
   }
   await page.locator('[data-action="check"]').click();
   await page.getByText('恭喜你分類成功！',{exact:true}).first().waitFor();
   const fit=await page.evaluate(()=>{
     const panel=document.querySelector('.tree-diagram'),bounds=panel.getBoundingClientRect(),tree=panel.firstElementChild.getBoundingClientRect();
     const deepest=Math.max(...[...panel.querySelectorAll('.diagram-node')].map(el=>el.getBoundingClientRect().bottom));
     return {page:document.documentElement.scrollHeight<=innerHeight+1,width:tree.width<=bounds.width+1,height:tree.height<=bounds.height+1 && deepest<=bounds.bottom};
   });
   assert.ok(fit.page&&fit.width&&fit.height,JSON.stringify(fit));
   return splits;
 }
 for(const bank of ['common','taiwan','world']) {
   await page.selectOption('#question-bank',bank);
   for(const count of [9,10,11,12]) {
     await page.locator('[data-tab="deck"]').click();
     await page.selectOption('#draw-count',String(count));
     await page.locator('[data-action="draw"]').click();
     const sample=await page.evaluate(()=>({size:batch.length,counts:samplingPools().map(pool=>batch.filter(a=>pool.includes(a)).length),inBank:batch.every(a=>a.banks.includes(bank))}));
     assert.equal(sample.size,count); assert.ok(sample.inBank);
     assert.ok(Math.max(...sample.counts)-Math.min(...sample.counts)<=1);
     await page.locator('[data-action="go"][data-value="tree"]').click();
     const splits=await finishRound();
     assert.equal(splits,count-1);
     report.rounds.push({bank,count,splits});
     if(count===12) await page.screenshot({path:output+'/'+bank+'-tree.png'});
   }
   await page.locator('[data-tab="venn"]').click();
   const choices=await page.locator('#left option').evaluateAll(options=>options.map(o=>o.value));
   assert.equal(choices.length,bank==='common'?39:59);
   for(const id of choices.slice(0,6)) {
     await page.selectOption('#left',id);
     assert.equal(await page.locator('.venn section ul').count(),3);
     const zone=await page.evaluate(()=>comparison().correctZone);
     await page.locator(`[data-action="zone"][data-value="${zone}"]`).click();
     assert.ok(await page.evaluate(()=>vennSolved()));
   }
   await page.screenshot({path:output+'/'+bank+'-venn.png'});
 }
 // Returning a card, a deliberately one-sided split, and correcting final results.
 await page.selectOption('#question-bank','taiwan');
 await page.locator('[data-action="draw"]').click();
 await page.locator('[data-action="go"][data-value="tree"]').click();
 const first=await page.evaluate(()=>activeBranch.cards[0].id);
 await page.locator(`[data-action="answer-card"][data-value="${first}:no"]`).click();
 await page.locator(`[data-action="return-card"][data-value="${first}"]`).click();
 assert.ok(await page.locator(`[data-action="answer-card"][data-value="${first}:yes"]`).isVisible());
 report.edgeCases.push('return-card');
 const ids=await page.evaluate(()=>activeBranch.cards.map(a=>a.id));
 for(const id of ids) await page.locator(`[data-action="answer-card"][data-value="${id}:no"]`).click();
 assert.ok(await page.locator('[data-action="next-branch"]').isEnabled());
 await page.locator('[data-action="next-branch"]').click();
 assert.equal(await page.evaluate(()=>rootBranch.children[0].cards.length),0);
 report.edgeCases.push('empty-side');
 // Finish the tree, then correct every highlighted misplaced animal through the UI.
 while(await page.evaluate(()=>Boolean(activeBranch))) {
   const assignments=await page.evaluate(()=>activeBranch.cards.map(a=>({id:a.id,side:answer(a,activeBranch.question||questionId)})));
   for(const a of assignments) await page.locator(`[data-action="answer-card"][data-value="${a.id}:${a.side}"]`).click();
   await page.locator('[data-action="next-branch"]').click();
 }
 await page.locator('[data-action="check"]').click();
 assert.ok(await page.locator('.correction-card').count()>0);
 // Exercise actual drag/drop once, then accessible click-to-move for remaining cards.
 const wrong=await page.evaluate(()=>reviewBranch.cards.find(a=>reviewBranch.placements.get(a.id)!==answer(a,reviewBranch.question)).id);
 const correct=await page.evaluate(id=>answer(animals.find(a=>a.id===id),reviewBranch.question),wrong);
 await page.locator(`.correction-card[data-value="${wrong}"]`).dragTo(page.locator(`[data-correction-side="${correct}"]`));
 while(await page.evaluate(()=>Boolean(reviewBranch))) {
   const next=await page.evaluate(()=>{
     const a=reviewBranch.cards.find(a=>reviewBranch.placements.get(a.id)!==answer(a,reviewBranch.question));
     return {id:a.id,side:answer(a,reviewBranch.question)};
   });
   await page.locator(`.correction-card[data-value="${next.id}"]`).click();
   await page.locator(`[data-action="move-correction"][data-value="${next.side}"]`).click();
 }
 await finishRound();
 report.edgeCases.push('drag-final-correction','click-final-correction');
 // Phone layout checks all three libraries and long comparison text.
 await page.setViewportSize({width:390,height:844});
 for(const bank of ['common','taiwan','world']) {
   await page.selectOption('#question-bank',bank);
   await page.locator('[data-tab="venn"]').click();
   const fits=await page.evaluate(()=>({page:document.documentElement.scrollHeight<=innerHeight+1,width:document.documentElement.scrollWidth<=innerWidth+1,
     regions:[...document.querySelectorAll('.venn section')].map(el=>({height:el.scrollHeight,visible:el.clientHeight}))}));
   assert.ok(fits.page&&fits.width,bank+JSON.stringify(fits));
   for(const region of fits.regions) assert.ok(region.height<=region.visible+1,bank+' clipped comparison text');
   await page.screenshot({path:output+'/'+bank+'-phone.png'});
 }
 await page.setViewportSize({width:844,height:390});
 await page.locator('[data-tab="venn"]').click();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1 && document.documentElement.scrollWidth<=innerWidth+1));
 await page.screenshot({path:output+'/landscape.png'});
 assert.deepEqual(errors,[]);
 fs.writeFileSync(output+'/report.json',JSON.stringify(report,null,2));
 console.log(JSON.stringify(report,null,2));
 await browser.close();
})().catch(error=>{console.error(error);process.exit(1);});
