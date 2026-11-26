const fs=require('node:fs'),vm=require('node:vm');
const animals=vm.runInNewContext(fs.readFileSync('catalog.js','utf8').replace('animals.splice(0, animals.length, ...speciesCatalog);','')+';speciesCatalog');
const cacheFile='description-sources.json';
const cache=fs.existsSync(cacheFile)?JSON.parse(fs.readFileSync(cacheFile,'utf8')):{};
const taxonSources=JSON.parse(fs.readFileSync('species-sources.json','utf8'));
const adwNames={'w-snowyowl':'Nyctea_scandiaca','w-bat':'Pteropus_giganteus','w-snowleopard':'Uncia_uncia','w-kangaroo':'Macropus_rufus','w-sperm':'Physeter_catodon','w-manta':'Manta_birostris'};
async function check(a){
 if(cache[a.id]?.found) return;
 const isTaiwan=a.banks.includes('taiwan');
 const title=taxonSources[a.id]?.taxon?.common_name_c || a.name.replace(/（.*）/,'');
 const url=isTaiwan ? 'https://pedia.cloud.edu.tw/Entry/Detail?title='+encodeURIComponent(title):adwNames[a.id]?'https://animaldiversity.org/accounts/'+adwNames[a.id]+'/':a.sources[1].url;
 try {
  const response=await fetch(url,{signal:AbortSignal.timeout(20000)});
  const html=await response.text();
  const taieol=html.match(/href="(https?:\/\/taieol.tw\/[^" ]+)"/);
  const found=isTaiwan?(Boolean(taieol)||(response.ok&&html.includes(a.scientificName.split(' ').slice(0,2).join(' ')))):response.ok&&!html.includes('Page not found')&&html.includes('Physical Description');
  cache[a.id]={url,original:taieol?.[1]?.replace('http:','https:'),found,status:response.status,checked:'2026-11-26'};
  if(!found) console.log('DESCRIPTION REVIEW',a.id,title,response.status);
 }catch(e){console.log('DESCRIPTION ERROR',a.id,e.message);}
 fs.writeFileSync(cacheFile,JSON.stringify(cache,null,2)+'\n');
}
(async()=>{
 let next=0;
 await Promise.all(Array.from({length:3},async()=>{while(next<animals.length){await check(animals[next++]);await new Promise(r=>setTimeout(r,600));}}));
 console.log('Description accounts',Object.values(cache).filter(a=>a.found).length,'/',animals.length);
})();
