const fs = require('node:fs');
const vm = require('node:vm');
const {seeds,commonScience,commonTypes} = require('./catalog-seeds.cjs');
const old = vm.runInNewContext(fs.readFileSync('animals.js','utf8')+';animals');
const common = old.map((a,i)=>({...a,scientificName:commonScience[i],type:commonTypes[i],bank:'common'}));
const entries = [...new Map([...common,...seeds].map(a=>[a.id,a])).values()];
const cacheFile = 'species-sources.json';
const cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile,'utf8')) : {};
async function get(url) {
  const response = await fetch(url,{signal:AbortSignal.timeout(25000)});
  if (!response.ok) throw Error(response.status+' '+url);
  return response.json();
}
async function check(a) {
  if (cache[a.id]?.query===a.scientificName && (a.bank!=='taiwan' || cache[a.id].source.includes('taicol'))) return;
  try {
    if (a.bank==='taiwan') {
      const source='https://api.taicol.tw/v2/taxon?scientific_name='+encodeURIComponent(a.scientificName);
      const data=await get(source);
      const taxon=data.data?.find(t=>t.taxon_status==='accepted' && t.simple_name===a.scientificName) || data.data?.find(t=>t.taxon_status==='accepted');
      cache[a.id]={query:a.scientificName,checked:'2026-11-26',source,taxon};
      if (!taxon || taxon.alien_type!=='native') console.log('REVIEW',a.id,a.scientificName,taxon?.alien_type,taxon?.simple_name);
    } else {
      const source='https://api.gbif.org/v1/species/match?name='+encodeURIComponent(a.scientificName);
      const taxon=await get(source);
      cache[a.id]={query:a.scientificName,checked:'2026-11-26',source,taxon};
      if (taxon.matchType!=='EXACT') console.log('REVIEW',a.id,taxon.matchType,taxon.scientificName);
    }
  } catch (e) {console.log('ERROR',a.id,e.message);}
  fs.writeFileSync(cacheFile,JSON.stringify(cache,null,2)+'\n');
}
(async()=>{
  let next=0;
  while(next<entries.length) {
    const a=entries[next++];
    if (cache[a.id]?.query===a.scientificName && (a.bank!=='taiwan' || cache[a.id].source.includes('taicol'))) continue;
    await check(a);
    await new Promise(resolve=>setTimeout(resolve,2200));
  }
  console.log('Banks',seeds.filter(a=>a.bank==='taiwan').length,seeds.filter(a=>a.bank==='world').length,'source records',Object.keys(cache).length);
  const wanted=new Set(entries.map(a=>a.id));
  for(const id of Object.keys(cache)) if(!wanted.has(id)) delete cache[id];
  fs.writeFileSync(cacheFile,JSON.stringify(cache,null,2)+'\n');
  const issues=entries.filter(a=>cache[a.id]?.query!==a.scientificName ||
    (a.bank==='taiwan' ? cache[a.id]?.taxon?.alien_type!=='native' : cache[a.id]?.taxon?.matchType!=='EXACT'));
  if(issues.length) {console.error('Unverified records:',issues.map(a=>a.id));process.exitCode=1;}
})();
