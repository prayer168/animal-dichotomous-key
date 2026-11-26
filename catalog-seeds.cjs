// Adult observation cards. Sex/caste is explicit where the illustration depends on it.
// Fields: id | display name | scientific name | morphology | sampling environment | diagnostic observation | colours
const taiwan = `
tw-magpie|臺灣藍鵲|Urocissa caerulea|bird|air|藍色身體，長尾末端白色|2864a0,192e39
tw-pheasant|藍腹鷴（雄鳥）|Lophura swinhoii|pheasant|air|藍黑色腹部，背上有白色區塊|203b70,b73a38
tw-mikado|帝雉（雄鳥）|Syrmaticus mikado|pheasant|air|深藍身體，長尾有白色橫帶|24314b,c13a3c
tw-barbet|臺灣擬啄木|Psilopogon nuchalis|bird|air|綠色身體，頭部有紅黃藍色塊|57975c,e8ba45
tw-bulbul|白頭翁|Pycnonotus sinensis|bird|air|黑色頭頂後方有白色區塊|829078,f3eedc
tw-blackbulbul|紅嘴黑鵯|Hypsipetes leucocephalus|bird|air|黑色身體，嘴和腳紅色|344149,c54c3d
tw-tit|黃山雀|Machlolophus holsti|bird|air|黃色腹部，黑色頭冠高起|ddc64f,263b43
tw-partridge|臺灣竹雞|Bambusicola sonorivox|bird|air|胸前栗色，腹側有黑色斑點|a88961,8e4e35
swallow|家燕|Hirundo rustica|bird|air|尾端像剪刀一樣分叉|274e68,dfc6a0
egret|大白鷺|Ardea alba|wader|air|全身白色，黃色長嘴與黑色長腿|f4efdc,d8af47
kingfisher|普通翠鳥|Alcedo atthis|bird|air|有亮藍色的背和橙色的腹|3e99b2,c47d44
sparrow|麻雀|Passer montanus|bird|air|白色臉頰有黑斑|927052,eee6d4
tw-dove|珠頸斑鳩|Spilopelia chinensis|bird|air|頸側黑底上有白色細點|ad9884,51504e
tw-drongo|大卷尾|Dicrurus macrocercus|bird|air|全身黑色，尾端深分叉|283c44,384e53
butterfly|樺斑蝶|Danaus chrysippus|butterfly|air|橙色翅膀有黑邊與白點|d89a46,2b3537
dragonfly|薄翅蜻蜓|Pantala flavescens|dragonfly|air|兩對透明狹長翅膀，身體黃褐色|c39b4b,d1dfd6
tw-swallowtail|烏鴉鳳蝶（雄蝶）|Papilio bianor|butterfly|air|黑色翅膀帶綠色光澤，後翅有尾突|304149,4c9170
tw-butterfly|大白斑蝶|Idea leuconoe|butterfly|air|白色翅膀布滿黑色脈紋和斑點|eee8d4,344044
tw-rhino-beetle|獨角仙（雄蟲）|Trypoxylus dichotomus|beetle|air|頭部向上伸出一支分叉長角|775139,4b392f
tw-stag|高砂深山鍬形蟲（雄蟲）|Lucanus dybowski taiwanus|beetle|air|頭前有一對像鹿角的大顎|694631,3f3028
tw-macaque|臺灣獼猴|Macaca cyclopis|monkey|land|灰褐色毛，臉部裸露而尾巴長|8e8267,c4a88e
tw-bear|臺灣黑熊|Ursus thibetanus formosanus|bear|land|胸前有白色 V 形斑紋|303937,e8dfbf
tw-serow|臺灣野山羊|Capricornis swinhoei|hoof|land|深褐色毛，頭上有一對短而後彎的角|665443,b7a48b
tw-muntjac|山羌|Muntiacus reevesi micrurus|deer|land|褐色身體，雄獸額前有短角|ad8252,ddd0b2
tw-leopardcat|石虎|Prionailurus bengalensis|cat|land|身體有深色斑點，耳背有白斑|c5a775,4b4437
tw-pangolin|穿山甲|Manis pentadactyla|pangolin|land|身體披覆重疊的褐色角質鱗片|a18b65,c2ac82
tw-squirrel|赤腹松鼠|Callosciurus erythraeus|squirrel|land|背部灰褐色，腹部赤褐色，尾蓬鬆|807c63,b46d45
tw-civet|白鼻心|Paguma larvata|civet|land|臉上黑色面罩中有白色鼻樑|8d8874,e9dfc9
tw-mongoose|食蟹獴|Urva urva|civet|land|頸側有白色斜帶，尾巴長|80735b,e6dcc4
tw-badger|鼬獾|Melogale subaurantiaca|civet|land|臉部有白色縱紋，身體低矮|6d6758,eee2c8
snake|赤尾青竹絲|Trimeresurus stejnegeri|snake|land|有綠色長身體和紅褐色尾端|71a36b,a66e51
gecko|鉛山壁虎|Gekko hokouensis|lizard|land|趾端寬扁，尾巴細長|b7b18b,7f8467
tw-lizard|斯文豪氏攀蜥（雄蜥）|Diploderma swinhonis|lizard|land|背上有一列鋸齒狀突起|7d9970,b4c183
tw-skink|麗紋石龍子|Plestiodon elegans|lizard|land|身體有淺色縱線，尾巴細長|7a6b4d,e1cf97
tw-turtle|食蛇龜|Cuora flavomarginata|tortoise|land|高拱暗色龜殼邊緣帶黃色|6f6540,d6b76b
tw-ratsnake|黑眉錦蛇|Elaphe taeniura|snake|land|眼後有黑色短紋，身體黃褐色|b49a58,3f4133
spider|人面蜘蛛（雌蛛）|Nephila pilipes|spider|land|黑色腹部帶黃色縱紋，步足細長|424331,d8bf57
tw-snail|臺灣蝸牛|Nesiohelix swinhoei|snail|land|背上有褐色圓錐螺旋殼|b89970,7c6043
tw-cricket|臺灣大蟋蟀（成蟲）|Tarbinskiellus portentosus|cricket|land|黑褐色身體，後腿粗大而觸角長|4f4233,8d7350
tw-mantis|大刀螳螂（成蟲）|Tenodera sinensis|mantis|land|前足彎折成鐮刀狀，胸部細長|8ca66a,b6c492
tw-frog|臺北樹蛙|Zhangixalus taipeianus|frog|water|綠色身體，趾端有圓形吸盤|88ad66,d8ce91
tw-moltrecht|莫氏樹蛙|Zhangixalus moltrechti|frog|water|圖示綠色背部，後腿內側紅色帶黑斑|72a260,c26b42
tw-jadefrog|翡翠樹蛙|Zhangixalus prasinatus|frog|water|鮮綠色背部，體側有白色細帶|6bab73,ede5bf
tw-toad|盤古蟾蜍|Bufo bankorensis|toad|water|褐色皮膚上有許多疣粒|9b8664,c0ac86
tw-salamander|阿里山山椒魚|Hynobius arisanensis|salamander|water|暗褐色細長身體，有四肢與長尾|625a4d,aa9876
tw-salmon|櫻花鉤吻鮭|Oncorhynchus masou formosanus|fish|water|體側有橢圓形暗斑與細小黑點|a3a891,626d61
tw-bitterling|臺灣石鮒|Paratanakia himantegus|fish|water|銀色側扁身體，體側有深色縱帶|b4bca4,61786a
tw-chub|臺灣馬口魚|Opsariichthys pachycephalus|fish|water|體側有一列深色橫帶|a0ad99,4f6b65
tw-goby|明潭吻鰕虎|Rhinogobius candidianus|goby|water|頭寬而身體低，腹鰭形成吸盤|a89871,675c48
tw-mudskipper|彈塗魚|Periophthalmus modestus|mudskipper|water|兩眼突出頭頂，胸鰭可撐起身體|9b9271,5c644e
tw-eel|日本鰻鱺|Anguilla japonica|eel|water|細長身體像蛇，頭後有胸鰭|7c8570,d3ccb0
tw-mullet|烏魚|Mugil cephalus|fish|water|銀灰色長身體，有兩個分離背鰭|9caaa3,465c59
tw-milkfish|虱目魚|Chanos chanos|fish|water|銀色身體，尾鰭深分叉|b5c4bc,5c7c7c
tw-lionfish|魔鬼簑鮋|Pterois volitans|lionfish|water|紅褐與白色條紋，鰭條向外長伸|a75e44,ede0c2
tw-clown|克氏雙鋸魚|Amphiprion clarkii|fish|water|深色身體有白色寬帶，尾鰭黃色|6c5840,e4bf59
turtle|綠蠵龜|Chelonia mydas|sea-turtle|water|有扁平龜殼和槳狀前肢|819367,c1bd8e
tw-cuttlefish|虎斑烏賊|Sepia pharaonis|cuttlefish|water|寬橢圓外套膜兩側有裙狀鰭|b4a78a,6c6256
tw-lobster|錦繡龍蝦|Panulirus ornatus|lobster|water|觸角很長，腹部有深淺色環帶|638e7d,d5b675
tw-crab|招潮蟹（弧邊招潮蟹雄蟹）|Tubuca arcuata|crab|water|雄蟹一隻螯特別大|b06d43,e2c892
tw-horseshoe|三棘鱟|Tachypleus tridentatus|horseshoe|water|前方盾狀硬殼，後方有細長劍尾|8f805f,b4a37c
`.trim();

const world = `
w-eagle|白頭海鵰|Haliaeetus leucocephalus|raptor|air|白色頭部，黃色鉤嘴，深褐色身體|665443,eee7ce
w-vulture|安地斯神鷹（雄鳥）|Vultur gryphus|raptor|air|裸露頭部有肉冠，頸部有白色羽領|383d39,e4dfcd
w-owl|倉鴞|Tyto alba|owl|air|白色臉盤呈心形|c3ab7e,eee7d1
w-snowyowl|雪鴞（雌鳥）|Bubo scandiacus|owl|air|白色羽毛上有褐色橫斑|e9e4d2,6c6150
w-toucan|鵎鵼（巨嘴鳥）|Ramphastos toco|toucan|air|橙色巨嘴末端黑色|313e3c,dfa048
w-hornbill|雙角犀鳥|Buceros bicornis|hornbill|air|黃色長嘴上方有大型盔突|35433c,d9ad42
w-macaw|緋紅金剛鸚鵡|Ara macao|parrot|air|紅色身體，翅膀帶黃與藍色|c4513f,3f8aa6
w-cockatoo|葵花鳳頭鸚鵡|Cacatua galerita|parrot|air|白色身體，黃色頭冠向後彎|eee8d6,d4bf49
w-flamingo|大紅鶴|Phoenicopterus roseus|flamingo|air|粉紅色羽毛，長腿和彎折粗嘴|dba29b,43403b
w-pelican|白鵜鶘|Pelecanus onocrotalus|pelican|air|長嘴下方有大型喉囊|e8e2cd,d6b35b
w-hummingbird|紅喉蜂鳥（雄鳥）|Archilochus colubris|hummingbird|air|綠色背部，喉部紅色，嘴細長|598368,b45444
w-kiwi|北島褐鷸鴕|Apteryx mantelli|kiwi|land|褐色蓬鬆羽毛，嘴細長，翅膀很小|8d7352,b4a079
w-penguin|國王企鵝|Aptenodytes patagonicus|penguin|water|黑背白腹，頸側有橙黃色區塊|303e43,d9a651
w-puffin|大西洋海鸚|Fratercula arctica|bird|air|黑白羽毛，嘴呈三角形且帶橙色|344046,d38249
w-birdofparadise|大極樂鳥（雄鳥）|Paradisaea apoda|bird|air|栗褐色身體，體側有蓬鬆黃色飾羽|955c3c,dfbd55
w-bat|印度狐蝠|Pteropus medius|bat|air|翼膜連接細長手指，頭像狐狸|705038,3c3c32
w-monarch|黑脈金斑蝶|Danaus plexippus|butterfly|air|橙色翅膀有粗黑色翅脈|d68b3f,303834
w-morpho|美奈藍閃蝶（雄蝶）|Morpho menelaus|butterfly|air|翅膀正面亮藍，外緣黑色|418fb6,303c46
w-atlas|皇蛾|Attacus atlas|moth|air|紅褐色翅膀，翅面有透明窗斑|a96d44,dec7a0
w-orchidmantis|蘭花螳螂（雌蟲）|Hymenopus coronatus|mantis|land|白粉色身體，步足有花瓣狀擴張|e9d9cf,d4a8ba
w-lion|非洲獅（雄獅）|Panthera leo|lion|land|頭部和頸部有濃密棕色鬃毛|c8a16c,89623f
w-leopard|花豹|Panthera pardus|cat|land|金黃色毛上有黑色玫瑰花斑|caa66a,473b2e
w-cheetah|獵豹|Acinonyx jubatus|cat|land|黃色毛上有黑圓點，眼下有黑色淚痕|cfaf74,423b2f
w-jaguar|美洲豹|Panthera onca|cat|land|大型玫瑰花斑內還有黑點|bf985e,403c2e
w-snowleopard|雪豹|Panthera uncia|cat|land|灰白毛有深色環斑，尾巴粗長|bcb7a4,6e6b5c
w-redpanda|小貓熊|Ailurus fulgens|squirrel|land|紅褐色毛，白臉，尾巴有深淺環紋|b46b43,e5d7b9
w-polarbear|北極熊|Ursus maritimus|bear|land|全身乳白色毛，耳朵小而圓|e7dfc7,b4a990
w-brownbear|棕熊|Ursus arctos|bear|land|全身棕色，肩部隆起|8b6b4b,baa078
w-wolf|灰狼|Canis lupus|canid|land|灰褐色毛，立耳，尾巴蓬鬆|9b9784,c4bda4
w-fox|赤狐|Vulpes vulpes|canid|land|橙紅色毛，尖耳，尾尖白色|bd7845,e8dec2
w-fennec|耳廓狐|Vulpes zerda|canid|land|淡沙色毛，耳朵特別大|d6c29a,ece0c2
w-gorilla|西部大猩猩（成年雄性）|Gorilla gorilla|ape|land|身體粗壯，背部帶銀灰色毛|4d5047,989a8c
w-orangutan|婆羅洲紅毛猩猩（成年雄性）|Pongo pygmaeus|ape|land|紅褐長毛，雄性臉頰有大片頰墊|b06f3f,6f4935
w-lemur|環尾狐猴|Lemur catta|monkey|land|長尾有黑白相間環紋|9d9b87,e8e1cb
w-sloth|褐喉三趾樹懶|Bradypus variegatus|sloth|land|前肢各有三支長而彎的爪|a39a79,ddd0b2
w-anteater|大食蟻獸|Myrmecophaga tridactyla|anteater|land|吻部細長，尾巴蓬大，肩有黑白斜帶|9b957c,484b3c
w-armadillo|九帶犰狳|Dasypus novemcinctus|armadillo|land|背部硬甲中間有多道橫帶|ad9c7d,d1bf98
w-kangaroo|赤大袋鼠（雄獸）|Osphranter rufus|kangaroo|land|後腿粗長，前肢短，尾巴粗大|bb8c5c,dec9a3
w-zebra|細紋斑馬|Equus grevyi|hoof|land|黑白條紋細密，耳朵大而圓|e4dfcc,3c4239
w-okapi|㺢㹢狓|Okapia johnstoni|hoof|land|褐色身體，四肢上方有黑白條紋|82563e,e6dcc1
w-orca|虎鯨|Orcinus orca|dolphin|water|黑白身體，眼後白斑，背鰭高|303f43,ede7d1
w-beluga|白鯨|Delphinapterus leucas|whale|water|全身白色，額頭隆起，沒有背鰭|e4e1cd,b5b8a8
w-humpback|大翅鯨|Megaptera novaeangliae|whale|water|胸鰭特別長，下顎有瘤狀突起|52666a,c8cec1
w-sperm|抹香鯨|Physeter macrocephalus|whale|water|頭部巨大呈長方形，下顎細窄|5f716f,a3b0a3
w-manatee|西印度海牛|Trichechus manatus|manatee|water|身體灰色，尾部像圓形槳|89978b,b4bdac
w-dugong|儒艮|Dugong dugon|dugong|water|灰色圓胖身體，尾鰭分成左右兩葉|9aa293,c2c4af
w-walrus|海象（雄獸）|Odobenus rosmarus|walrus|water|嘴邊有兩支長牙和濃密鬚毛|b39477,ede0bb
w-sealion|加州海獅|Zalophus californianus|sealion|water|可見小耳殼，前鰭肢長|826a4b,b59b72
w-seal|港海豹|Phoca vitulina|seal|water|身體有斑點，外觀沒有耳殼|a7ab97,5c6659
w-platypus|鴨嘴獸|Ornithorhynchus anatinus|platypus|water|嘴寬扁像鴨，尾巴扁平|92744f,b09b76
w-axolotl|墨西哥鈍口螈|Ambystoma mexicanum|axolotl|water|頭兩側各有三束羽毛狀外鰓|a7987e,78684e
w-salamander|日本大鯢|Andrias japonicus|salamander|water|頭寬而扁，褐色皮膚有皺褶|9c8a63,645b46
w-crocodile|尼羅鱷|Crocodylus niloticus|crocodile|water|長吻呈 V 形，背部有凸起鱗甲|82906a,bdba8d
w-gavial|恆河鱷（雄鱷）|Gavialis gangeticus|gavial|water|吻部極細長，雄鱷吻端有膨大突起|929774,bcb991
w-whaleshark|鯨鯊|Rhincodon typus|shark|water|灰藍背部有許多白色斑點|628b96,e8e3ca
w-sawfish|綠鋸鰩|Pristis zijsron|sawfish|water|吻部延伸成兩側有齒的長鋸|9fae97,657e70
w-manta|鬼蝠魟|Mobula birostris|ray|water|胸鰭像大翅膀，嘴邊有一對頭鰭|4b6267,ccd0be
w-nautilus|鸚鵡螺|Nautilus pompilius|nautilus|water|外殼螺旋捲曲，有褐色條帶|dfcfaa,a76e45
w-starfish|冠棘海星|Acanthaster planci|starfish|water|多條腕向外輻射，體表有長棘|9f8a89,6a5966
w-leafy|葉海龍|Phycodurus eques|seadragon|water|細長身體伸出許多葉片狀突起|b4ad65,7a854d
`.trim();

const commonScience = `Hirundo rustica|Ardea alba|Alcedo atthis|Passer montanus|Columba livia|Danaus chrysippus|Pantala flavescens|Apis mellifera|Coccinella septempunctata|Actias selene|Trimeresurus stejnegeri|Lissachatina fulica|Lumbricus terrestris|Polyrhachis dives|Trichonephila pilipes|Scolopendra subspinipes|Narceus americanus|Alligator mississippiensis|Gekko hokouensis|Aldabrachelys gigantea|Elephas maximus|Giraffa camelopardalis|Equus quagga|Panthera tigris tigris|Ailuropoda melanoleuca|Capra hircus|Camelus dromedarius|Ceratotherium simum|Hippopotamus amphibius|Struthio camelus|Sphyrna lewini|Taeniura lymma|Hippocampus abdominalis|Amphiprion ocellaris|Thunnus albacares|Arothron nigropunctatus|Tursiops truncatus|Chelonia mydas|Octopus vulgaris|Aurelia aurita`.split('|');
const commonTypes = `bird,wader,bird,bird,bird,butterfly,dragonfly,bee,beetle,moth,snake,snail,worm,ant,spider,centipede,millipede,crocodile,lizard,tortoise,elephant,giraffe,hoof,cat,bear,hoof,camel,rhino,hippo,ostrich,hammerhead,ray,seahorse,fish,fish,puffer,dolphin,sea-turtle,octopus,jelly`.split(',');
function parse(text,bank) {
  return text.split('\n').map(line=>{
    const [id,name,scientificName,type,environment,clue,colours] = line.split('|');
    return {id,name,scientificName,type,environment,clue,colours:colours.split(','),bank};
  });
}
module.exports = {seeds:[...parse(taiwan,'taiwan'),...parse(world,'world')],commonScience,commonTypes};
