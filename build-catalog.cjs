const fs=require('node:fs');
const vm=require('node:vm');
const {seeds,commonScience,commonTypes}=require('./catalog-seeds.cjs');
const sources=JSON.parse(fs.readFileSync('species-sources.json','utf8'));
const descriptions=fs.existsSync('description-sources.json')?JSON.parse(fs.readFileSync('description-sources.json','utf8')):{};
const overrides=JSON.parse(fs.readFileSync('source-overrides.json','utf8'));
const original=vm.runInNewContext(fs.readFileSync('animals.js','utf8')+';animals');

// Values are explicit positive observations. Unknown fields remain null, never false.
// Classification uses illustrated adult structures, not inferred habitat or diet.
const morphology={};
function profile(types,cover,limbs,shape,flags,lineage) {
  for(const type of types.split(' ')) morphology[type]={cover,limbs,shape,flags:flags.split(' ').filter(Boolean),lineage};
}
profile('bird pheasant wader raptor owl toucan hornbill parrot flamingo pelican hummingbird kiwi penguin ostrich','有羽毛','有兩隻腳和一對翅膀','有喙、頸部與尾羽','wings feather two legs backbone','鳥類');
profile('butterfly moth','體表有外骨骼','有六隻腳和兩對翅膀','身體分頭、胸、腹三部','wings six legs antenna exoskeleton','昆蟲');
profile('dragonfly bee beetle cricket mantis','體表有外骨骼','有六隻腳和兩對翅膀','身體分頭、胸、腹三部','wings six legs antenna exoskeleton','昆蟲');
profile('ant','體表有外骨骼','有六隻腳，圖示工蟻無翅','身體分頭、胸、腹三部','six legs antenna exoskeleton','昆蟲');
profile('spider','體表有外骨骼','有八隻步足','身體分頭胸部和腹部','eight legs exoskeleton','蛛形類');
profile('centipede','體表有外骨骼','多數體節各有一對足','身體細長而分多節','legs antenna exoskeleton many','唇足類');
profile('millipede','體表有外骨骼','多數複合體節各有兩對足','身體呈圓筒狀而分多節','legs antenna exoskeleton many','倍足類');
profile('monkey ape bear cat lion squirrel civet canid sloth anteater','有毛髮','有四肢，末端有爪或指','頭、軀幹與四肢可區分','four legs fur backbone','哺乳類');
profile('hoof deer camel giraffe','有毛髮','有四隻腳，腳端有蹄','頭、軀幹與四肢可區分','four legs fur hoof backbone','哺乳類');
profile('hippo','有稀疏毛髮的厚皮','有四隻腳，腳趾末端有蹄','頭、軀幹與四肢可區分','four legs hoof backbone','哺乳類');
profile('rhino elephant','有稀疏毛髮的厚皮','有四隻腳','頭、軀幹與四肢可區分','four legs backbone','哺乳類');
profile('kangaroo','有毛髮','後腿長而粗，前肢短','有粗尾與強壯後腿','four two legs fur backbone','哺乳類');
profile('pangolin','有重疊的角質鱗片','有四隻腳，末端有爪','身體細長且尾巴長','four legs scales backbone','哺乳類');
profile('armadillo','背部有帶狀硬甲','有四隻腳，末端有爪','身體低矮，尾部細長','four legs armor backbone','哺乳類');
profile('bat','有毛髮','前肢形成翅膀，後肢有爪','細長手指撐開翼膜','wings fur backbone','哺乳類');
profile('snake','有角質鱗片','沒有四肢','身體細長','zero scales backbone','爬蟲類');
profile('lizard crocodile gavial','有角質鱗片','有四隻腳，末端有爪','身體細長且尾巴長','four legs scales backbone','爬蟲類');
profile('tortoise','背腹有硬殼','有四隻步行用的腳','軀幹包在龜殼中','four legs shell scales backbone','爬蟲類');
profile('sea-turtle','背腹有硬殼','四肢呈鰭肢狀','軀幹包在龜殼中','zero shell scales backbone','爬蟲類');
profile('frog','皮膚濕潤、無鱗片','有四肢，後肢較長','成蛙沒有尾巴','four legs pads backbone','兩生類');
profile('toad','皮膚有明顯疣粒','有四肢，後肢較長','成蟾沒有尾巴','four legs backbone','兩生類');
profile('salamander','皮膚濕潤、無鱗片','有四隻短腳','身體細長且尾巴長','four legs backbone','兩生類');
profile('axolotl','皮膚濕潤、無鱗片','有四隻短腳','身體細長，頭側有外鰓','four legs externalgills backbone','兩生類');
profile('fish goby mudskipper eel seahorse seadragon lionfish puffer','體表有皮膚及黏液','有魚類的鰭，沒有步行足','頭、軀幹與尾部連續','fin zero backbone','硬骨魚類');
profile('shark hammerhead ray sawfish','有細小盾鱗','有魚類的鰭，沒有步行足','身體後方接尾部','fin zero backbone','軟骨魚類');
profile('dolphin whale dugong','體表平滑','前肢呈鰭狀，尾鰭水平','身體流線形','zero horizontal backbone','哺乳類');
profile('manatee','體表平滑','前肢呈鰭狀，尾部呈圓槳狀','身體圓胖','zero backbone','哺乳類');
profile('walrus seal sealion','有短毛','四肢形成鰭肢','身體流線形','zero fur backbone','哺乳類');
profile('platypus','有毛髮','有四隻腳，趾間有蹼','嘴扁平，尾部寬扁','four legs fur webbed backbone','哺乳類');
profile('snail','有螺旋硬殼','腹面有肌肉質的足','軟體部分可縮入殼內','zero shell antenna','腹足類');
profile('worm','皮膚柔軟而濕潤','沒有步行用的腳','身體呈圓筒狀而分多節','zero','環節動物');
profile('octopus','體表柔軟','有八條帶吸盤的腕','頭部下方伸出多條腕','zero arms','頭足類');
profile('cuttlefish','體表柔軟','有八腕和兩條較長觸腕','外套膜橢圓，兩側有鰭','zero arms','頭足類');
profile('nautilus','有螺旋硬殼','有多條觸手','軟體部分伸出螺旋殼口','zero shell','頭足類');
profile('jelly','傘體柔軟半透明','有觸手','身體呈傘狀','zero','刺胞動物');
profile('starfish','體表有棘','腕的腹面有管足','多條腕呈輻射狀','zero spines','棘皮動物');
profile('crab','體表有外骨骼','有十隻步足，第一對形成螯','頭胸甲寬扁','legs antenna exoskeleton ten','甲殼類');
profile('lobster','體表有外骨骼','有十隻步足','身體分節，腹部細長','legs antenna exoskeleton ten','甲殼類');
profile('horseshoe','體表有外骨骼','有五對步足，腹面另有其他附肢','前方盾形硬殼，後有劍尾','legs ten exoskeleton','肢口類');

const common=original.map((a,i)=>({...a,name:a.id==='centipede'?'模棘蜈蚣':a.name,scientificName:commonScience[i],type:commonTypes[i],environment:i<10?'air':i<30?'land':'water',bank:'common'}));
const byId=new Map(common.map(a=>[a.id,{...a,banks:['common']}]));
for(const seed of seeds){
  const existing=byId.get(seed.id);
  byId.set(seed.id,{...existing,...seed,banks:[...(existing?.banks||[]),seed.bank]});
}
const records=[...byId.values()].map(a=>{
  const p=morphology[a.type];
  if(!p) throw Error('Missing morphology '+a.type);
  const s=sources[a.id];
  const t=s?.taxon;
  const native=s?.source.includes('taicol') && t?.alien_type==='native';
  if(a.banks.includes('taiwan') && !native) throw Error('Native status not confirmed: '+a.id);
  const introduced=['pigeon','bee','snail'].includes(a.id);
  const origin=native ? t.is_endemic ? (t.rank==='Subspecies'?'臺灣特有亞種':'臺灣特有種') : '臺灣原生種' : introduced ? '臺灣外來／引入動物' : '世界動物／家養動物';
  const idSource=t?.taxon_id ? 'https://taicol.tw/zh-hant/taxon/'+t.taxon_id : t?.usageKey ? 'https://www.gbif.org/species/'+t.usageKey : s?.source;
  const description=descriptions[a.id];
  const detailSource=overrides[a.id] || (description?.found ? description.url : null);
  if(!detailSource) throw Error('Missing description reference: '+a.id);
  const known=['wings','legs','six','feather','four','shell','fin','eight','two','fur','backbone','scales','hoof','antenna','many','arms','externalgills','horizontal','pads','ten'];
  const observations=Object.fromEntries(known.map(id=>[id,p.flags.includes(id)]));
  // Webbing is not fully annotated across birds and amphibians. Keep it unknown.
  observations.webbed=a.type==='platypus'?true:['fish','eel','shark','ray'].includes(a.type)?false:null;
  if(['monkey','ape'].includes(a.type)) observations.two=true;
  return {...a,flags:p.flags,observations,group:a.environment==='air'?0:a.environment==='water'?3:1,
    profile:{lineage:p.lineage,cover:p.cover,limbs:p.limbs,shape:p.shape,diagnostic:a.clue},origin,
    sources:[{label:'物種名錄',url:idSource},{label:'外形參考',url:detailSource}],sourceChecked:s?.checked||null};
});
const text='// Generated by build-catalog.cjs; edit catalog-seeds.cjs and morphology profiles.\n'+
  'const speciesCatalog = '+JSON.stringify(records,null,2)+';\n'+
  'animals.splice(0, animals.length, ...speciesCatalog);\n'+
  'const questionTraits = '+JSON.stringify({fur:'體表明顯覆蓋毛髮',backbone:'有脊椎（需參考動物類群）',scales:'有角質鱗片',hoof:'腳端有蹄',antenna:'有觸角',many:'有超過十隻步足',arms:'有帶吸盤的腕',externalgills:'頭側有羽毛狀外鰓',horizontal:'尾鰭呈水平展開',pads:'趾端有圓形吸盤',webbed:'腳趾之間有蹼',ten:'有十隻步足'},null,2)+';\n';
fs.writeFileSync('catalog.js',text);
fs.writeFileSync('species-list.csv','\ufeff'+['題庫,中文名,學名,身分,類群,取樣環境,辨識特徵,名錄來源,延伸查詢',...records.map(a=>[a.banks.join('/'),a.name,a.scientificName,a.origin,a.profile.lineage,a.environment,a.clue,...a.sources.map(s=>s.url)].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(','))].join('\n'));
console.log('Catalog',records.length,'unique records;', ['common','taiwan','world'].map(bank=>bank+':'+records.filter(a=>a.banks.includes(bank)).length).join(', '));
module.exports={records,morphology};
