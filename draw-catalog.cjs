// Program-authored observation illustrations, consistent with the original 40 cards.
const fs=require('node:fs');
const vm=require('node:vm');
const {seeds}=require('./catalog-seeds.cjs');
const helpers=fs.readFileSync('draw-animals.cjs','utf8').split('const art =')[0];
const h=vm.runInNewContext(helpers+';({path,oval,dot,eye,repeat,mirror,bird,insect,fish,fur,shell})',{require,__dirname});
const {path:p,oval:o,dot:d,eye:e,repeat:r,mirror:m,bird,fish,fur,shell}=h;
const ink='#24342c',cream='#eee4c8';
const line=(s,w=2,c=ink)=>p(s,'none',c,w);
const spot=(x,y,rx=3,ry=2)=>o(x,y,rx,ry,ink,'none');
const marks=(a)=>{
  const id=a.id;
  if(['w-leopard','w-jaguar','w-snowleopard'].includes(id)) return r(16,i=>{
    const x=66+i%6*14,y=65+Math.floor(i/6)*12;
    return o(x,y,5,3.5,'none',ink)+(id==='w-jaguar'?d(x,y,1.3):'');
  });
  if(['w-cheetah','tw-leopardcat'].includes(id)) return r(19,i=>spot(65+i%7*12,65+Math.floor(i/7)*12,2.8,1.7))+(id==='w-cheetah'?line('M185 68l4 9',2.5):'');
  if(id==='w-zebra') return r(15,i=>line(`M${62+i*6} ${65+(i%3)*2}l9 28`,2.1));
  if(id==='w-okapi') return r(5,i=>line(`M67 ${101+i*4}l9 1m68 -1 9 1m12 -3 8 1`,2.5,cream));
  if(id==='tw-civet') return p('M175 53l13 1 9 19-10 3-13-10z',ink)+line('M184 52l3 18',4,cream);
  if(id==='tw-badger') return line('M179 51l6 20m-15-16 5 17',4,cream);
  if(id==='tw-mongoose') return line('M161 68l-13 18',6,cream);
  return '';
};

function birdArt(a,c,b) {
  let tail='M74 78L23 88l13 13 49-12Z',bill='M188 48l19 8-19 3z',head=c,body=c,wing=b,detail='';
  if(a.id==='tw-magpie') tail='M82 78L12 119l7 5 71-34Z';
  if(a.id==='tw-drongo') tail='M80 78L20 117l8-23-18-4 70-21Z';
  if(a.type==='pheasant') tail='M83 84L5 130l9-19 69-38Z';
  if(a.id==='tw-mikado') detail=r(7,i=>line(`M${15+i*8} ${119-i*4}l4 3`,3,cream));
  if(a.id==='tw-pheasant') detail=p('M70 77q28-24 56-14l-13 18z',cream);
  if(a.id==='tw-magpie') {head=ink;wing=c;detail=p('M14 117l4 5 12-6-4-4z',cream);bill='M187 48l18 8-17 4z';}
  if(a.type==='pheasant') {wing=c;detail+=p('M177 41l9 4-1 12-10-3z',b);}
  if(a.id==='tw-barbet') {wing=c;detail=p('M154 42q14-10 27-2l-12 7z','#dfbd42')+p('M155 48l12 5-10 8z','#ba5141')+p('M174 53l12-4-3 14-14-3z','#4b90a9');}
  if(a.id==='tw-bulbul') {head=ink;detail=p('M157 41q9-4 17-2l-5 16-13 2z',cream);}
  if(a.id==='tw-blackbulbul') {wing=c;bill='M187 48l19 7-18 4z';detail=line('M121 108l-2 13m-19-14-2 14',3,b);}
  if(a.id==='tw-tit') {head=ink;detail=p('M155 41l5-22 14 20z',ink);}
  if(a.id==='tw-partridge') detail=p('M143 70l17 2-12 12-14-4z',b)+r(13,i=>spot(75+i%5*13,92+Math.floor(i/5)*5,2,2));
  if(a.id==='tw-dove') detail=p('M145 62l17 1-8 16-13-7z',ink)+r(8,i=>d(147+i%3*4,66+Math.floor(i/3)*4,1,cream));
  if(a.type==='raptor') {wing=c;head=a.id==='w-eagle'?cream:'#a68f78';bill='M187 47q27 0 19 20l-6-8-13-2z';if(a.id==='w-vulture') detail=p('M158 43l-3-13 16 2 5 9z','#ad8e73')+line('M149 62l9 7 9-7',7,cream);}
  if(a.type==='toucan') {wing=c;bill='M179 42Q219 22 231 46L227 62l-41-4Z';detail=p('M152 60l31 1-24 19-10-4z',cream);}
  if(a.type==='hornbill') {wing=c;bill='M182 46q35-14 48 2l-10 13-35-4z';detail=p('M180 43l4-14 36 3 6 11z',b)+line('M92 72l-7 18',6,cream);}
  if(a.type==='parrot') {bill='M184 44q26-1 17 20l-14-4z';tail='M81 82L26 130l13-30 48-29Z';if(a.id==='w-cockatoo') detail=p('M154 40l8-24 7 20 4-17 8 20z',b);if(a.id==='w-macaw') detail=p('M67 81l36-17 25 4-33 19z','#d9ba49');}
  if(a.type==='hummingbird') {wing=c;bill='M187 48l45 4-45 3z';detail=p('M158 56l21 4-14 15-13-6z',b);}
  if(a.id==='w-puffin') {wing=c;body=cream;head=cream;bill='M184 43l23 19-22 2z';}
  if(a.id==='w-birdofparadise') detail=p('M80 86Q42 88 18 134q33-3 75-38Q56 107 31 139q51-6 74-47Z',b);
  let out=bird(body,wing,head,bill,tail,detail);
  if(a.id==='tw-blackbulbul') out+=p(bill,b);
  if(a.type==='toucan') out+=p('M220 37q16 6 7 24l-10-2z',ink);
  if(a.type==='owl') out=p('M66 121l-3 8m30-8 4 8',b)+o(116,87,43,42,c)+p('M76 86l8 33 25-11M148 85l-8 35-19-12',b)+
    (a.id==='w-owl'?p('M84 49Q80 24 105 34L116 42Q146 19 151 48Q151 69 116 86Q82 68 84 49Z',cream):o(116,52,34,30,cream))+
    e(102,51)+e(131,51)+p('M112 57l5 12 5-12z','#b99b54')+(a.id==='w-snowyowl'?r(15,i=>line(`M${87+i%4*17} ${82+Math.floor(i/4)*10}l8 2`,1.8,b)):'');
  if(a.type==='kiwi') out=o(111,92,61,38,c)+o(164,68,22,22,c)+p('M180 69l52 17-51-7z',b)+line('M91 119l-3 17 12 1m35-18-1 17 12 0',4)+e(170,64)+r(12,i=>line(`M${65+i*8} 88l7 19`,1,b))+line('M102 81q16 1 17 13',1.5);
  if(a.type==='penguin') out=o(120,89,37,55,c)+o(120,100,24,40,cream)+o(120,41,24,24,c)+p('M139 37l24 5-24 5z','#cc9948')+p('M94 64q-24 28-16 57l14-21m56-36q23 29 16 55l-15-20',c)+p('M99 141l-15 7h27l4-7m15 0 10 7h17l-13-7',ink)+line('M134 62l-4 19',8,b)+e(133,38);
  if(['flamingo','pelican','wader'].includes(a.type)) {
    out=line('M93 105l-8 38 13 0m26-39 1 39h15',3,b)+o(95,90,48,26,c)+p('M128 88Q165 92 148 53Q137 32 165 27Q182 23 183 37Q181 47 166 45Q173 75 157 94Z',c)+e(175,33);
    out+=a.type==='flamingo'?p('M181 34l15 3 7 18-8 2-10-13z',b):p('M181 30l51 9-51 5z',b);
    if(a.type==='pelican') out+=p('M182 44l42-3q-14 27-42 3Z','#d2b780');
  }
  return out;
}

function insectArt(a,c,b) {
  const legs=m(r(3,i=>line(`M112 ${68+i*12}l-22 ${-17+i*15} -15 ${-5+i*10}`,2.5)));
  if(['butterfly','moth'].includes(a.type)) {
    const side=p(a.type==='moth'?'M116 64Q81 17 23 37Q20 61 68 80Q32 106 72 127Q99 129 117 87Z':'M117 69Q92 22 48 24Q17 29 35 54L75 81Q41 89 59 115Q92 137 118 86Z',c)+
      line('M111 74L48 36m60 43-41 29m35-39-19-27',1.7,b);
    let detail='';
    if(a.id==='tw-butterfly') detail=m(r(15,i=>spot(43+i%5*12,36+Math.floor(i/5)*21,3,4)));
    if(a.id==='w-monarch') detail=m(line('M112 76L37 36m76 42L68 114m26-53L59 28m34 56-35 15',3,b)+r(9,i=>d(38+i%3*9,40+Math.floor(i/3)*25,2,cream)));
    if(a.id==='w-atlas') detail=m(p('M55 53l18-5 6 16-15 3z',cream)+p('M76 97l13-6 9 13-13 6z',cream));
    if(a.id==='tw-swallowtail') detail=m(line('M81 114l-11 23',5,c)+r(8,i=>d(49+i*6,42+i*4,2,b)));
    return m(side)+legs+o(120,86,5,25,b)+o(120,59,7,10,b)+line('M116 51l-10-20m18 20 10-20',1.5)+detail;
  }
  if(a.type==='mantis') return legs+p('M115 64l-4 61h14l-2-61z',c)+p('M114 61l-5-26 11-11 12 11-7 25z',c)+p('M108 59L75 41 66 56l23 8m38-5 29-18 11 17-22 8',c)+line('M116 30l-12-17m21 17 10-17',1.5)+e(112,35)+e(128,35)+(a.id==='w-orchidmantis'?m(o(91,86,12,8,b)+o(79,104,11,6,b)):'');
  if(a.type==='cricket') return legs+o(120,88,18,34,c)+o(120,52,17,15,b)+m(line('M106 88L75 62 63 112l20 10',5,c))+line('M109 43Q79 11 52 16m79 27q31-32 58-28',1.2);
  return legs+o(120,87,29,35,c)+o(120,51,20,17,b)+line('M120 58v64',2)+line('M109 41l-16-14m39 14 17-14',2)+
    (a.id==='tw-stag'?m(p('M105 41Q65 11 93 8L96 23l15-4-2 16z',b)):p('M112 41l-2-19 9-15 2 15 10-10-4 22-5 13z',b));
}

function mammalArt(a,c,b) {
  let out=fur(c,marks(a));
  if(a.type==='bear') out=o(113,84,66,32,c)+p('M67 92v35h18l9-32m43 0 5 32h19l-3-38',c)+o(174,65,29,25,c)+o(157,41,9,10,c)+o(189,41,9,10,c)+o(189,73,13,9,b)+e(182,61)+d(199,70,4)+(a.id==='tw-bear'?p('M145 83l17 11 12-12-11 24z',cream):'');
  if(a.type==='lion') out=fur(c)+o(174,64,33,34,b)+o(180,63,22,21,c)+e(188,57)+d(200,68,4);
  if(['hoof','deer'].includes(a.type)) out+=line('M64 122h9m70 2h12m12-2h9',4,ink);
  if(a.type==='deer') out+=p('M172 48l-4-19 7 12 3-16 4 21m-15-8-9-5',b);
  if(a.id==='tw-serow') out+=p('M171 47q-10-21-3-27l9 25m8 2q-5-18 3-22l2 25',b);
  if(a.type==='canid') out+=p(a.id==='w-fennec'?'M163 50l-4-37 20 29m3 1 14-31 4 45':'M162 52l3-28 15 21m3-1 13-18-1 33',c)+p('M53 77Q22 51 15 81Q19 113 53 94Z',c)+(a.id==='w-fox'?p('M16 79q-1 16 16 21l2-20z',cream):'');
  if(a.type==='squirrel') out=p('M63 87Q10 82 18 43Q32 14 66 38Q86 58 58 75',c,'#24342c',2)+fur(c)+
    (a.id==='tw-squirrel'?p('M85 93q25 12 55 0l-9-10-43 0z',b):line('M22 45l35 10m-33 9 29 7m-22 9 21 5',7,b)+p('M168 47l10 4-10 10z',cream));
  if(a.type==='monkey'||a.type==='ape') {
    out=p('M76 86Q47 42 80 34Q104 31 106 56Q87 43 79 59Q75 73 94 78',c)+o(121,84,35,34,c)+p('M101 91l-12 38h15l16-30m18-2 11 30h17l-15-40',c)+p('M101 70l-30 34 8 7 35-25m25-14 32 34 8-6-27-35',c)+o(128,44,29,26,c)+o(129,49,21,19,b)+e(119,43)+e(139,43)+line('M122 57q8 4 15-1',1.5);
    if(a.type==='ape') out=p('M72 87Q84 63 109 62L148 65Q175 76 180 125h-20l-17-37-4 40h-27l-10-40-19 38H63Z',c)+o(127,49,31,30,c)+o(129,54,23,19,b)+e(118,49)+e(140,49)+line('M116 65h25');
    if(a.id==='w-orangutan') out+=o(100,50,12,23,b)+o(155,50,12,23,b);
    if(a.id==='w-lemur') out+=r(6,i=>line(`M${72-i*6} ${60-i*3}l-6 9`,6,i%2?cream:ink));
  }
  if(a.type==='sloth') out=o(113,89,53,33,c)+o(171,67,27,23,c)+o(175,68,21,16,b)+p('M85 103l-7 24m45-23 5 23m24-36 7 31','none',c,14)+r(3,i=>line(`M${75+i*4} 125l-2 10m${53+i*4} 0 0-10`,2.2,cream))+e(179,65);
  if(a.type==='anteater') out=o(105,82,53,29,c)+p('M54 77Q11 61 11 116q23 8 51-25Z',b)+p('M142 68l37-14 43 25-55 4-17 11z',c)+p('M74 81l10 45h15l1-34m36-9 10 42h15l-7-37',c)+p('M105 57l28 13-23 27-14-1z',ink)+line('M107 59l24 13',3,cream)+e(168,67);
  if(a.type==='armadillo'||a.type==='pangolin') out=p('M50 91Q60 41 124 54Q153 56 164 80l42 7-9 12-42-1Q92 112 50 91Z',c)+p('M56 88L18 120l48-14m19-8-5 27h13l9-24m36-7 7 30h12l-2-26',c)+e(181,86)+
    (a.type==='armadillo'?r(9,i=>line(`M${72+i*8} ${61-Math.sin(i/8*Math.PI)*7}q-10 22 0 40`,1.4,b)):r(24,i=>p(`M${62+i%8*11} ${68+Math.floor(i/8)*10}l7-5 7 7-7 4z`,b,ink,0.6)));
  if(a.type==='kangaroo') out=p('M99 96Q96 65 139 63l25-31 12 2-9 35Q152 85 146 103l34 29-1 7-43-23-14 18H99l21-33Q85 123 19 134Q72 109 99 96Z',c)+p('M161 33l-8-25 9 8 8 17m0-1 10-24 4 9-7 20',c)+p('M136 75l25 16 8-5','none',b,5)+e(167,44);
  return out;
}

function waterArt(a,c,b) {
  let out=fish(c,b);
  if(a.type==='goby'||a.type==='mudskipper') out=p('M42 90l-24-21 4 37 23-4Q98 119 190 94Q210 83 189 71Q112 59 42 90Z',c)+p('M110 79l-10 32 20-18m-31-21 11-26 30 21',b)+o(179,66,8,9,c)+e(180,64);
  if(a.type==='eel') out=p('M24 97Q76 118 130 71Q181 33 212 66Q203 87 173 76Q137 114 83 116Q44 118 24 97Z',c)+p('M169 73l-6 17 14-10z',b)+e(201,62);
  if(a.type==='lionfish') out=fish(c,b)+r(10,i=>line(`M${72+i*10} 69l${-12+i*3} -36`,2.6,b))+r(8,i=>line(`M${76+i*13} 62l-5 35`,4,cream))+p('M152 80l-28 52 45-32z',c)+r(6,i=>line(`M155 85l${-23+i*7} 39`,1.6,b));
  if(a.type==='shark') out=p('M26 53l18 33-19 31 27-20Q108 118 196 88l24-10-23-6Q145 48 128 63l-16-30-9 30Q71 61 51 75Z',c)+p('M126 89l-20 24 32-15z',b)+e(197,76)+r(30,i=>d(62+i%10*12,73+Math.floor(i/10)*10,1.8,cream));
  if(a.type==='ray') out=p('M120 39Q84 72 23 95Q83 110 121 97Q154 109 215 94Q153 72 120 39Z',c)+line('M120 91q-5 25 12 52',3,b)+p('M111 43l-8-15 11 9m13 5 9-14-4 19',c)+e(110,58)+e(130,58);
  if(a.type==='sawfish') out=p('M30 107l53-33 20-24 19 25 64 4 0 11-63 4-19 28-21-26z',c)+p('M182 79l50 3v6l-49 2z',b)+r(8,i=>line(`M${187+i*6} 80v-6m0 15v6`,1.5))+e(165,82);
  if(a.type==='seadragon') out=p('M133 34l27 4 2 17-22 4-4 34q5 24-17 27l-17-8 4-7 10 8q14-8-1-26l7-25-8-12z',c)+r(10,i=>p(`M${i<5?124:137} ${52+i%5*13}q${i<5?-22:24} -16 ${i<5?-29:31} -4q7 13 ${i<5?29:-31} 4`,b))+e(145,42);
  if(['dolphin','whale','dugong','manatee'].includes(a.type)) {
    const nose=a.id==='w-sperm'?'M38 81Q103 42 207 46l5 45Q110 115 38 92Z':'M39 83Q97 40 180 64Q203 67 212 86Q195 102 164 97Q100 116 39 93Z';
    out=p(nose,c)+p(a.type==='manatee'?'M45 82Q4 65 13 99Q24 119 48 95Z':'M46 84l-27-17 5 24-7 18 32-15z',b)+p('M137 91l-20 23 35-17z',b)+e(188,77);
    if(!['w-beluga','w-dugong','w-manatee','w-sperm'].includes(a.id)) out+=p('M106 62l14-32 15 32z',c);
    if(a.id==='w-orca') out+=o(175,71,12,6,cream,'none')+p('M65 99q61 5 102-7l5-10q-28-1-46 10z',cream);
    if(a.id==='w-humpback') out+=p('M145 89l-17 44q-12 12-11-5l9-37z',cream)+r(6,i=>d(181+i*4,91,2.3,b));
  }
  if(['sealion','seal','walrus'].includes(a.type)) {
    out=o(106,98,62,31,c)+p('M47 101l-31 22 33-5m53-10-5 25 23-14',b)+p('M146 100q30 13 43-8l-4-25-19-2-20 13z',c)+o(174,66,24,24,c)+e(181,60)+o(190,72,8,6,b)+line('M185 73l27-3m-26 6 28 4m-26-2 23 10',1.2);
    if(a.type==='walrus') out+=p('M181 78q-1 37 9 40l-2-42m6 0q2 36 10 37l-4-39',cream);
    if(a.type==='sealion') out+=p('M154 63l-6-12-5 13z',b)+p('M117 106l-14 39 28-15z',c);
    if(a.type==='seal') out+=r(19,i=>spot(56+i%7*14,86+Math.floor(i/7)*10,3,2));
  }
  if(a.type==='platypus') out=o(115,83,58,31,c)+p('M62 75Q14 67 20 98Q38 117 68 94Z',b)+p('M151 72q63-17 63 5 0 17-51 14z',b)+p('M76 101l-12 20 21 1 7-18m39-4 5 21 23-2-14-16',c)+e(166,71);
  if(a.type==='nautilus') out=o(105,76,46,43,cream)+r(9,i=>p(`M${96+Math.cos(i*.6)*39} ${75+Math.sin(i*.6)*37}l-8-16 13 7z`,c,'none'))+p('M105 39Q61 39 66 79Q74 113 111 104Q140 94 125 68Q109 49 93 64Q80 80 100 87Q113 91 114 78','none',b,2)+r(14,i=>line(`M139 ${79+i%4*3}q${22+i} ${i*3-21} ${51+i%4*5} ${i*4-28}`,1.4,c))+o(143,86,8,7,c)+e(145,83);
  if(a.type==='starfish') out=p('M120 24l8 32 23-27-8 34 34-15-23 26 39 3-36 14 34 18-40-4 15 28-29-20-8 30-10-31-23 25 9-32-34 13 22-25-37-5 34-12-32-21 36 6-14-28 26 22z',c)+r(40,i=>line(`M${77+i%9*11} ${57+Math.floor(i/9)*13}l-4-8`,1.4,b));
  if(a.type==='cuttlefish') out=p('M56 49Q87 27 139 45l18 45q-32 39-83 15L49 83Z',b)+o(107,74,45,32,c)+r(9,i=>line(`M${78+i*7} 51l8 42`,2,b))+r(10,i=>line(`M147 ${64+i*2}q${26+i} ${i*3-12} ${51+i%3*4} ${i*4-18}`,2,c))+e(150,74);
  if(a.type==='crab') out=m(r(4,i=>line(`M105 ${73+i*9}l-${25+i*3} ${-15+i*10} -17 6`,3,c)))+o(120,85,32,23,c)+line('M108 67v-14m24 14V53',3)+e(108,52)+e(132,52)+line('M101 73L69 39l-22 2m94 35 27-18',5,c)+p('M48 42Q15 36 27 14l17 12 12-19Q80 28 48 42Z',b)+p('M169 60l-3-16 8 6 7-10 3 15z',b);
  if(a.type==='lobster') out=r(5,i=>o(115,107+i*5,13-i,5,c))+o(120,78,20,32,c)+m(r(5,i=>line(`M108 ${59+i*9}l-28 ${-7+i*6} -17 5`,2.3,c)))+m(line('M111 53Q98 14 37 15',2,b))+p('M105 133l-12 11 27-4 24 4-12-12z',b)+e(112,50)+e(128,50)+r(4,i=>line(`M105 ${104+i*7}h23`,2,b));
  if(a.type==='horseshoe') out=r(5,i=>line(`M108 ${77+i*8}l-16-10m40 10 16-10`,3,b))+p('M121 19Q55 21 57 82l17 19 90-1 21-20Q184 26 121 19Z',c)+p('M75 98l10 27 34-6 38 6 9-27z',b)+p('M116 119l4 34 5-34z',c)+e(95,62)+e(149,62);
  const details={
    'tw-salmon':r(6,i=>o(72+i*17,81,5,10,b,'none'))+r(16,i=>d(73+i%8*14,65+Math.floor(i/8)*26,1.6)),
    'tw-bitterling':line('M65 80h106',3,b),
    'tw-chub':r(7,i=>line(`M${72+i*15} 64v33`,3,b)),
    'tw-mullet':p('M77 62l8-19 15 16m26 0 16-19 15 22z',b),
    'tw-clown':line('M175 62l-3 31m-44-36-4 44',9,cream),
    'tw-milkfish':p('M58 73L26 48l10 31-9 31 31-24z',b),
  };
  return out+(details[a.id]||'');
}

function reptileArt(a,c,b) {
  if(a.type==='snake') return line('M30 111C-4 72 147 126 171 83S72 50 84 79S207 108 195 45',18,ink)+line('M30 111C-4 72 147 126 171 83S72 50 84 79S207 108 195 45',15,c)+p('M184 44q7-16 20-13l14 8-10 14-20 1z',c)+e(205,40)+line('M207 43l-16 3',3,ink);
  if(a.type==='snail') return p('M31 111Q69 88 147 98l24-19 20 2-4 20q-37 22-156 10Z',b)+line('M174 81l-7-24m17 25 15-23',2)+d(167,56,3)+d(199,58,3)+o(105,74,39,35,c)+line('M119 100Q69 104 74 69Q84 43 114 53Q140 65 122 85Q105 103 92 84Q83 66 105 64Q121 68 111 77',2.7,b);
  if(['frog','toad'].includes(a.type)) return p('M92 93Q54 59 37 98l36 24 28-12m40-20q40-35 60 9l-35 23-26-12',c)+o(119,81,48,35,c)+p('M92 103l-17 26-23 4m91-30 18 27 23 3',c)+o(93,53,13,14,c)+o(145,53,13,14,c)+e(93,51)+e(145,51)+line('M92 76q27 14 52 0',1.5,b)+
    (a.type==='toad'?r(22,i=>o(84+i%7*10,70+Math.floor(i/7)*11,2.3,2,b,'none')):
      r(3,i=>d(52+i*6,133+i%2*3,3,c)+d(175+i*6,133+i%2*3,3,c)))+
    (a.id==='tw-moltrecht'?p('M44 97l27 19 11-9-27-20z',b)+p('M158 105l15 13 23-17-13-11z',b)+r(5,i=>d(55+i*5,98+i*3,2))+r(5,i=>d(169+i*5,107-i*2,2)):'')+
    (a.id==='tw-jadefrog'?line('M80 77q36 30 78-1',3,cream):'');
  if(['lizard','salamander','axolotl','crocodile','gavial'].includes(a.type)) {
    let out=p('M30 103Q7 80 62 81Q100 61 154 71l28-16 33 11-6 18-52 7Q97 106 62 94Q22 88 30 103Z',c)+p('M81 85l-11 26-18 5m64-23 11 25 21 2m13-36 12 20 20 1m-88-32-11-21-18-2',c)+e(192,67);
    if(a.type==='axolotl') out+=m('')+r(3,i=>line(`M181 ${57+i*7}l-12 ${-15+i*15}`,4,b))+r(3,i=>line(`M174 ${58+i*7}l-10 ${-10+i*10}`,2,b));
    if(a.id==='tw-lizard') out+=r(12,i=>p(`M${73+i*7} ${77-Math.sin(i/12*Math.PI)*8}l4-9 3 9z`,b));
    if(a.id==='tw-skink') out+=line('M55 86q49-13 112-9',2.7,cream);
    if(a.type==='crocodile'||a.type==='gavial') out+=p(a.type==='gavial'?'M202 63l33 4v5l-34 4z':'M201 62l30 7-6 12-29 1z',c)+r(9,i=>p(`M${73+i*10} 73l5-8 4 8z`,b));
    if(a.type==='gavial') out+=o(231,66,5,6,c);
    return out;
  }
  return '';
}

const originalIds=new Set(vm.runInNewContext(fs.readFileSync('animals.js','utf8')+';animals.map(a=>a.id)'));
let count=0;
for(const a of seeds) {
  if(originalIds.has(a.id)) continue;
  const [c,b]=a.colours.map(x=>'#'+x);
  let drawing;
  if(['bird','pheasant','wader','raptor','owl','toucan','hornbill','parrot','flamingo','pelican','hummingbird','kiwi','penguin'].includes(a.type)) drawing=birdArt(a,c,b);
  else if(['butterfly','moth','mantis','beetle','cricket'].includes(a.type)) drawing=insectArt(a,c,b);
  else if(['frog','toad','salamander','axolotl','lizard','crocodile','gavial','snake','snail'].includes(a.type)) drawing=reptileArt(a,c,b);
  else if(a.type==='tortoise') drawing=p('M70 83l-18 34h23l13-24m48-4 10 28h23l-13-32',b)+o(178,79,21,13,b)+shell(c,b)+e(189,75);
  else if(['fish','goby','mudskipper','eel','lionfish','shark','ray','sawfish','seadragon','dolphin','whale','manatee','dugong','walrus','seal','sealion','platypus','nautilus','starfish','cuttlefish','crab','lobster','horseshoe'].includes(a.type)) drawing=waterArt(a,c,b);
  else if(a.type==='bat') drawing=m(p('M119 66Q74 9 19 38l23 19 8 25 21-9 21 30 26-13Z',b)+line('M119 67L23 38m95 30L49 81m68-11-25 32',1.5,c))+o(120,82,12,25,c)+o(120,53,15,14,c)+p('M109 44l-3-17 12 13m6-1 11-13-2 20',c)+e(114,51)+e(126,51);
  else drawing=mammalArt(a,c,b);
  if(!drawing) throw Error('Missing illustration '+a.id);
  const title=a.name.replaceAll('&','&amp;');
  fs.writeFileSync('assets/'+a.id+'.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 160"><title>${title}</title><desc>${a.clue}</desc><g stroke-linecap="round" stroke-linejoin="round">${drawing}</g></svg>\n`);
  count++;
}
console.log('New independent SVG cards:',count);
