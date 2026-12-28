/* Tekniikka-animaatiot. Hahmo lasketaan nivelistä: raajojen pituudet pysyvät samoina koko liikkeen ajan.
   Sivukuva: h lantio, t vartalon kulma (0 pysty, + eteen), f/f2 nilkka, l/l2 reiden ja säären kulma,
   w/w2 käsi, wr käsi suhteessa olkapäähän, a/a2 olka- ja kyynärvarren kulma (0 alas, 90 eteen, 180 ylös),
   r/r2 jalkaterän kierto. Etukuva (v:'f'): sy, hy, e, w, k, f puolikkaan etäisyyksinä keskilinjasta. */
const AN={};
{
const st={h:[108,88.5],t:2,f:[110,172]},hang={wr:[0,55]},sit={h:[90,130],t:-4,f:[134,172]};
const A=(id,o,...k)=>{AN[id]={...o,k}};
const V={n:['Nosta','Laske'],p:['Ponnista ylös','Laskeudu'],t:['Työnnä','Palauta'],v:['Vedä','Palauta'],o:['Ojenna','Palauta'],k:['Koukista','Palauta'],r:['Rutista','Palauta'],a:['Avaa','Palauta'],y:['Purista yhteen','Avaa']};
/* Jalat */
const sqA={...st,a:[-38,146]},sqB={h:[84,139],t:36,f:[110,172],a:[-66,116]};
A('squat',{p:['barB'],c:0,s:V.p},sqA,sqB);A('smsq',{p:['rail108','barB'],c:0,s:V.p},sqA,{...sqB,h:[86,139],t:33});
A('fsq',{p:['bar'],c:0,s:V.p},{...st,wr:[12,-3],eb:1},{h:[92,141],t:17,f:[110,172],wr:[12,-3],eb:1});
A('gob',{p:['dbv'],c:0,s:V.p},{...st,wr:[17,12]},{h:[88,141],t:24,f:[110,172],wr:[17,12]});AN.kbsq={...AN.gob,p:['kb']};
A('bwsq',{p:[],c:0,s:V.p},{...st,a:[8,12]},{h:[84,139],t:34,f:[110,172],a:[84,88]});
A('hack',{p:['sled'],c:0,s:V.p},{h:[100,96],t:-20,f:[136,165],r:12,wr:[8,6]},{h:[113,132],t:-20,f:[136,165],r:12,wr:[8,6]});
A('legp',{p:['press'],c:0,s:V.t},{h:[78,152],t:-48,f:[134,93],r:-135,wr:[22,48]},{h:[78,152],t:-48,f:[110,118],r:-135,wr:[22,48]});
A('pcalf',{p:['press'],c:1,s:V.t},{h:[78,152],t:-48,f:[133,94],r:-158,wr:[22,48]},{h:[78,152],t:-48,f:[136,91],r:-108,wr:[22,48]});
const luA={h:[106,95],t:3,f:[138,172],f2:[74,168],r2:35},luB={h:[106,133],t:5,f:[138,172],f2:[74,166],r2:55};
A('dlun',{p:['db'],c:0,s:V.p},{...luA,...hang},{...luB,...hang});A('blun',{p:['barB'],c:0,s:V.p},{...luA,a:[-38,146]},{...luB,a:[-40,144]});A('bwlun',{p:[],c:0,s:V.p},{...luA,wr:[2,38]},{...luB,wr:[2,38]});
A('bss',{p:['box40,150,40','db'],c:0,s:V.p},{h:[112,96],t:6,f:[130,172],f2:[62,143],r2:80,...hang},{h:[106,133],t:14,f:[130,172],f2:[62,143],r2:80,...hang});
A('step',{p:['box118,148,52','db'],c:1,s:['Astu ylös','Laskeudu']},{h:[104,97],t:14,f:[138,140],f2:[92,172],...hang},{h:[136,58],t:3,f:[138,140],f2:[134,140],...hang});
A('lege',{p:['seat','padF'],c:1,s:V.o},{h:[92,122],t:-10,l:[88,-8],wr:[4,46]},{h:[92,122],t:-10,l:[88,84],wr:[4,46]});
A('legc',{p:['seat','padB'],c:1,s:V.k},{h:[92,122],t:-10,l:[88,78],wr:[4,46]},{h:[92,122],t:-10,l:[88,-28],wr:[4,46]});
A('llegc',{p:['flat84,134,110','padB'],c:1,s:V.k},{h:[112,122],t:88,l:[-88,-92],wr:[6,34]},{h:[112,122],t:88,l:[-86,-192],wr:[6,34]});AN.dlegc={...AN.llegc,p:['flat84,134,110','dbf']};
A('ghr',{p:['ghd'],c:1,s:V.n},{h:[132,125],t:66,f:[55,142],r:90,wr:[12,18]},{h:[116,109],t:33,f:[55,142],r:90,wr:[12,18]},{h:[95,102],t:2,f:[55,142],r:90,wr:[12,18]});
A('slide',{p:[],c:1,s:V.k},{h:[122,158],t:-98,f:[202,170],r:-25,a:[-88,-88]},{h:[116,140],t:-116,f:[152,170],r:0,a:[-60,-88].map((x,i)=>i?-272+360:80)});
/* Lantio */
const dlB={h:[80,122],t:67,f:[108,172],wr:[-6,55]},rdB={h:[74,101],t:74,f:[108,172],wr:[-7,54]};
A('dl',{p:['bar'],c:1,s:V.n},dlB,{...st,...hang});A('rdl',{p:['bar'],c:0,s:V.n},{...st,...hang},rdB);A('drdl',{p:['db'],c:0,s:V.n},{...st,...hang},rdB);A('smrdl',{p:['rail114','bar'],c:0,s:V.n},{...st,...hang},{...rdB,h:[72,101]});
A('gm',{p:['barB'],c:0,s:V.n},sqA,{...rdB,a:[-102,78]});
A('kbsw',{p:['kb'],c:1,fast:1,s:['Heilauta lantiolla','Anna laskeutua']},{h:[76,106],t:62,f:[108,172],a:[-38,-34]},{...st,t:-2,a:[84,86]});
A('cpt',{p:['cab14,164'],c:1,s:['Työnnä lantio eteen','Palauta']},{h:[76,106],t:62,f:[108,172],a:[-42,-42]},{...st,t:-4,a:[16,22]});
A('slegb',{p:[],c:0,s:V.n},{...st,f2:[104,170],...hang},{h:[98,91],t:78,f:[108,172],f2:[18,86],r2:85,...hang});
const htA={h:[118,157],t:-52,f:[164,172],wr:[34,30]},htB={h:[124,127],t:-88,f:[164,172],wr:[42,-2]};
A('hipt',{p:['box34,138,50','barH'],c:1,s:V.n},htA,htB);A('dhip',{p:['box34,138,50','dbH'],c:1,s:V.n},htA,htB);A('hipm',{p:['box34,138,50','padH'],c:1,s:V.n},htA,htB);
A('bridge',{p:[],c:1,s:V.n},{h:[120,167],t:-92,f:[162,172],f2:[192,132],r2:-40,a:[86,88]},{h:[118,150],t:-109,f:[162,172],f2:[191,110],r2:-40,a:[72,88]});
A('bext',{p:['hyper'],c:1,s:V.n},{h:[108,112],t:128,f:[50,166],r:-20,wr:[-14,16]},{h:[108,112],t:47,f:[50,166],r:-20,wr:[12,20]});
A('super',{p:[],c:1,s:V.n},{h:[108,166],t:90,l:[-90,-90],r:90,a:[92,92]},{h:[108,166],t:77,l:[-98,-100],r:95,a:[108,108]});
A('ytw',{p:[],c:1,s:V.n},{h:[108,166],t:88,l:[-90,-90],r:90,a:[90,90]},{h:[108,166],t:85,l:[-90,-90],r:90,a:[116,116]});
A('lowm',{p:['seat','padU'],c:1,s:V.o},{...sit,t:46,wr:[16,28]},{...sit,t:-16,wr:[16,28]});
A('bird',{p:[],c:1,s:['Ojenna vastakkaiset','Palauta']},{h:[84,130],t:80,f:[42,171],r:90,f2:[44,171],r2:90,w:[136,171],w2:[134,171]},{h:[84,130],t:80,f:[3,122],r:70,f2:[44,171],r2:90,w:[186,106],w2:[134,171]});
/* Työntö */
const be={h:[136,119],t:-90,f:[178,172]},flat='flat66,130,84';
const bpA={...be,w:[88,65]},bpB={...be,w:[98,106],eb:1};bpA.eb=1;
A('bp',{p:[flat,'bar'],c:0,s:V.t},bpA,bpB);A('dbp',{p:[flat,'db'],c:0,s:V.t},bpA,{...bpB,w:[94,108]});A('smbp',{p:['rail92',flat,'bar'],c:0,s:V.t},{...bpA,w:[92,65]},{...bpB,w:[92,106]});
A('floor',{p:['db'],c:0,s:V.t},{h:[136,166],t:-90,f:[180,172],w:[88,112],eb:1},{h:[136,166],t:-90,f:[180,172],w:[106,142],eb:1});
A('chp',{p:['seatb','lev'],c:1,s:V.t},{...sit,wr:[17,14]},{...sit,wr:[53,12]});
const ic={h:[126,134],t:-52,f:[170,172],eb:1};
A('ibp',{p:['inc','bar'],c:0,s:V.t},{...ic,w:[94,49]},{...ic,w:[104,92]});A('idbp',{p:['inc','db'],c:0,s:V.t},{...ic,w:[94,49]},{...ic,w:[102,94]});A('smi',{p:['rail98','inc','bar'],c:0,s:V.t},{...ic,w:[98,49]},{...ic,w:[98,91]});
A('dip',{p:['dipb'],c:0,s:V.p},{h:[104,75],t:7,l:[8,-60],r:30,w:[112,78],eb:-1},{h:[98,102],t:26,l:[14,-66],r:30,w:[112,78],eb:-1});AN.adip={...AN.dip,p:['dipb','plat']};
A('push',{p:[],c:0,s:V.t},{h:[110,135],t:69,f:[32,165],r:62,w:[160,171],eb:-1},{h:[112,155],t:83,f:[32,165],r:62,w:[160,171],eb:-1});AN.diam=AN.push;
A('dpush',{p:['box10,142,36'],c:0,s:V.t},{h:[112,128],t:87,f:[30,132],r:62,w:[166,171],eb:-1},{h:[112,146],t:101,f:[30,132],r:62,w:[164,171],eb:-1});
A('pike',{p:[],c:0,s:V.t},{h:[100,92],t:128,f:[62,166],r:35,w:[158,171],eb:-1},{h:[110,99],t:138,f:[62,166],r:35,w:[158,171],eb:-1});
A('ohp',{p:['bar'],c:1,s:V.t},{...st,wr:[13,-2],eb:1},{...st,t:0,wr:[2,-55],eb:1});A('dshp',{p:['db'],c:1,s:V.t},{...st,wr:[9,-6],eb:1},{...st,t:0,wr:[2,-55],eb:1});A('kbp',{p:['kb'],c:1,s:V.t},{...st,wr:[11,-4],eb:1,a2:[12,8]},{...st,t:0,wr:[2,-55],eb:1,a2:[12,8]});
A('shp',{p:['seatb','lev'],c:1,s:V.t},{...sit,wr:[14,-4],eb:1},{...sit,wr:[8,-54],eb:1});A('smsh',{p:['rail100','seatb','bar'],c:1,s:V.t},{...sit,wr:[13,-4],eb:1},{...sit,wr:[13,-53],eb:1});
/* Veto */
const bo={h:[78,102],t:60,f:[108,172]};
A('brow',{p:['bar'],c:1,s:V.v},{...bo,wr:[0,55]},{...bo,wr:[-14,24]});A('ddrow',{p:['db'],c:1,s:V.v},{...bo,wr:[0,55]},{...bo,wr:[-16,24]});
A('drow',{p:['box128,140,62','db'],c:1,s:V.v},{h:[84,100],t:72,f:[104,172],f2:[72,172],wr:[-2,55],w2:[146,133]},{h:[84,100],t:72,f:[104,172],f2:[72,172],wr:[-20,20],w2:[146,133]});
A('csrow',{p:['incp','db'],c:1,s:V.v},{h:[86,122],t:52,f:[62,170],r:25,wr:[2,55]},{h:[86,122],t:52,f:[62,170],r:25,wr:[-14,24]});
const ro={h:[74,146],t:2,f:[138,154],r:-60};
A('crow',{p:['low50,158,56','foot','cab226,118'],c:1,s:V.v},{...ro,t:10,wr:[51,18]},{...ro,t:-3,wr:[17,28]});A('mrow',{p:['seat','padC','lev'],c:1,s:V.v},{...sit,t:4,wr:[53,14]},{...sit,t:0,wr:[14,24]});
A('carow',{p:['cab226,90'],c:1,s:V.v},{h:[92,95],t:10,f:[108,172],f2:[78,170],wr:[53,14]},{h:[92,95],t:2,f:[108,172],f2:[78,170],wr:[12,28]});
A('irow',{p:['hbar70,78'],c:1,s:V.v},{h:[114,144],t:-75,f:[197,168],r:-35,w:[70,78],eb:1},{h:[120,124],t:-61,f:[197,168],r:-35,w:[70,78],eb:1});
A('brw',{p:['bandf'],c:1,s:V.v},{h:[66,166],t:4,f:[148,166],r:-80,wr:[51,20]},{h:[66,166],t:-3,f:[148,166],r:-80,wr:[14,28]});
A('towel',{p:['tow'],c:1,s:V.v},{h:[100,166],t:85,l:[-90,-90],r:90,wr:[53,2],eb:-1},{h:[100,166],t:80,l:[-90,-90],r:90,wr:[14,4],eb:-1});
A('pull',{p:['hbar112,-18'],c:1,s:V.v},{h:[107,88],t:1,l:[8,-42],r:40,w:[112,-18],eb:1},{h:[98,55],t:4,l:[14,-46],r:40,w:[112,-18],eb:1});AN.chin=AN.pull;AN.apull={...AN.pull,p:['hbar112,-18','plat']};
A('latp',{p:['seat','thp','cab112,-32'],c:1,s:V.v},{h:[90,130],t:-2,f:[134,172],wr:[14,-53],eb:1},{h:[90,130],t:-13,f:[134,172],wr:[20,-4],eb:1});
A('sapd',{p:['cab222,-24'],c:1,s:V.v},{h:[98,92],t:22,f:[104,172],a:[128,124]},{h:[98,92],t:12,f:[104,172],a:[8,14]});
A('dpo',{p:[flat,'dbv'],c:0,s:V.v},{...be,a:[186,180]},{...be,a:[262,246]});
A('face',{p:['cab226,28'],c:1,s:V.v},{h:[86,92],t:4,f:[100,172],f2:[72,170],wr:[54,-6],eb:-1},{h:[86,92],t:-2,f:[100,172],f2:[72,170],wr:[13,-14],eb:-1});
/* Kädet */
const cu=[{...st,a:[-2,6]},{...st,a:[6,146]}];
A('curl',{p:['bar'],c:1,s:V.k},...cu);A('dcurl',{p:['db'],c:1,s:V.k},...cu);A('ham',{p:['dbv'],c:1,s:V.k},...cu);A('ccurl',{p:['cab222,166'],c:1,s:V.k},...cu);A('bcurl',{p:['bandf'],c:1,s:V.k},...cu);
A('icurl',{p:['inc','db'],c:1,s:V.k},{...ic,a:[-6,4]},{...ic,a:[0,138]});
A('mcurl',{p:['seat','prea','lev'],c:1,s:V.k},{...sit,t:12,a:[52,56]},{...sit,t:12,a:[52,160]});
A('skull',{p:[flat,'bar'],c:0,s:V.o},{...be,a:[186,182]},{...be,a:[192,290]});
A('tpd',{p:['cab150,-28'],c:1,s:V.o},{...st,t:8,a:[-2,112]},{...st,t:8,a:[-4,6]});
A('otri',{p:['cab14,150'],c:1,s:V.o},{...st,a:[172,296]},{...st,a:[174,178]});A('dtri',{p:['dbv'],c:1,s:V.o},{...st,a:[172,304]},{...st,a:[176,180]});
A('mtri',{p:['seatb','lev'],c:1,s:V.o},{...sit,a:[-34,62]},{...sit,a:[-6,8]});
const wA={...sit,t:24,a:[8,84],q:46},wB={...wA,q:128};
A('wrc',{p:['seat','dbw'],c:1,s:['Koukista ranne','Laske']},wA,wB);A('cwrc',{p:['seat','cab222,166'],c:1,s:['Koukista ranne','Laske']},wA,wB);
A('sqz',{p:['tow'],c:1,hold:1,s:['Purista','Hellitä']},{...st,a:[14,92]},{...st,a:[16,96]});
A('hang',{p:['hbar112,-18'],hold:1,c:1,s:['Roiku ja pidä ote','Hengitä rauhassa']},{h:[107,88],t:1,l:[2,-6],r:40,w:[112,-18]},{h:[107,86],t:2,l:[3,-6],r:40,w:[112,-18]});
/* Pohkeet */
const caA={h:[108,82.5],t:2,f:[110,166],r:-16},caB={h:[108,72.5],t:1,f:[110,156],r:34},cab=x=>[{...caA,...x},{...caB,...x}];
A('scalf',{p:['stp','padS'],c:1,s:V.n},...cab({wr:[13,4]}));A('smcalf',{p:['rail106','stp','barB'],c:1,s:V.n},...cab({a:[-38,146]}));A('dcalf',{p:['stp','db'],c:1,s:V.n},...cab(hang));
A('bwcalf',{p:['stp'],c:1,s:V.n},{...caA,...hang,l2:[12,-62],r2:30},{...caB,...hang,l2:[12,-62],r2:30});
A('secalf',{p:['seat','stp2','padK'],c:1,s:V.n},{h:[90,128],t:-2,f:[132,166],r:-16,wr:[34,40]},{h:[90,128],t:-2,f:[132,155],r:32,wr:[34,34]});
/* Keskivartalo */
A('crm',{p:['seatb','padU2'],c:1,s:V.r},{...sit,t:-8,wr:[14,0]},{...sit,t:36,wr:[14,0]});
A('ccr',{p:['cab216,-24'],c:1,s:V.r},{h:[88,131],t:22,f:[54,171],r:90,wr:[14,-14]},{h:[86,132],t:92,f:[54,171],r:90,wr:[18,2]});
A('crun',{p:[],c:1,s:V.r},{h:[118,166],t:-90,f:[162,172],wr:[24,-9],eb:-1},{h:[118,166],t:-60,f:[162,172],wr:[25,3],eb:-1});
A('legr',{p:['hbar112,-18'],c:1,s:V.n},{h:[107,88],t:1,l:[0,-4],r:35,w:[112,-18]},{h:[104,87],t:-8,l:[96,86],r:20,w:[112,-18]});
A('dead',{p:[],c:0,s:['Palauta','Ojenna vastakkaiset']},{h:[124,166],t:-90,l:[176,92],l2:[180,96],r:-60,r2:-60,a:[180,180],a2:[184,184]},{h:[124,166],t:-90,l:[98,94],l2:[180,96],r:-60,r2:-60,a:[180,180],a2:[262,262]});
const plk={h:[112,154],t:84,f:[30,165],r:62,a:[0,92]};
A('plank',{p:[],hold:1,c:1,s:['Pidä suora linja','Hengitä rauhassa']},plk,{...plk,h:[112,152.5]});
A('splank',{p:[],hold:1,c:1,s:['Pidä suora linja','Hengitä rauhassa']},{...plk,f:[30,170],r:0,a2:[180,180]},{...plk,h:[112,152.5],f:[30,170],r:0,a2:[180,180]});
A('cope',{p:['box8,146,44'],hold:1,c:1,s:['Paina jalkaa penkkiin','Hengitä rauhassa']},{h:[112,146],t:92,f:[30,138],r:0,f2:[34,158],r2:0,a:[0,92],a2:[180,180]},{h:[112,143],t:94,f:[30,138],r:0,f2:[34,152],r2:0,a:[0,92],a2:[180,180]});
A('wheel',{p:['whl'],c:0,s:V.v},{h:[80,132],t:68,f:[30,171],r:90,w:[128,163]},{h:[104,150],t:84,f:[30,171],r:90,w:[202,163]});
A('pallof',{p:['cab14,78'],c:1,s:V.t},{...st,f:[118,172],f2:[98,172],wr:[15,26]},{...st,f:[118,172],f2:[98,172],wr:[53,14]});
/* Etukuvat */
const F={v:'f'},fs={sy:44,hy:92,e:[24,72],w:[27,99],k:[13,131],f:[14,172]},se={sy:62,hy:112,k:[21,128],f:[19,172]};
A('lat',{...F,p:['db'],c:1,s:V.n},fs,{...fs,e:[47,46],w:[73,48]});A('mlat',{...F,p:['stool','padE'],c:1,s:V.n},{...se,e:[26,88],w:[24,100]},{...se,e:[48,64],w:[52,76]});
A('blat',{...F,p:['bandF'],c:1,s:V.n},fs,{...fs,e:[47,46],w:[73,48]});A('clat',{...F,p:['cabL'],c:1,s:V.n},{...fs,wl:[-22,96],el:[-27,72]},{...fs,e:[47,46],w:[73,48],wl:[-22,96],el:[-27,72]});
A('dfly',{...F,p:['bchF','db'],c:0,top:1,s:V.y},{...fs,e:[19,42],w:[8,42]},{...fs,e:[46,48],w:[71,42]});
A('cfly',{...F,p:['cabs','hnd'],c:1,s:V.y},{...fs,e:[45,50],w:[70,42]},{...fs,e:[30,64],w:[5,74]});
A('pec',{...F,p:['stool','bchS','hnd'],c:1,s:V.y},{...se,e:[46,66],w:[66,60]},{...se,e:[27,68],w:[7,66]});
A('rpec',{...F,p:['stool','bchS','hnd'],c:1,s:V.a},{...se,e:[25,68],w:[9,66]},{...se,e:[46,64],w:[70,62]});
const rb={sy:100,hy:94,hd:103,k:[14,133],f:[15,172]};
A('rfly',{...F,p:['db'],c:1,s:V.n},{...rb,e:[22,126],w:[12,150]},{...rb,e:[46,96],w:[70,90]});
A('bface',{...F,p:['bandH'],c:1,s:V.a},{...fs,e:[23,52],w:[14,50]},{...fs,e:[46,48],w:[72,46]});
const sh=[fs,{...fs,sy:36,e:[23,64],w:[26,91],nk:1}];A('dshr',{...F,p:['db'],c:1,s:V.n},...sh);A('bshr',{...F,p:['barF'],c:1,s:V.n},...sh);A('sshr',{...F,p:['railF','barF'],c:1,s:V.n},...sh);
A('abdm',{...F,p:['stool','padO'],c:1,s:V.a},{...se,k:[13,128],f:[13,172],e:[27,88],w:[24,112]},{...se,k:[44,128],f:[42,170],e:[27,88],w:[24,112]});
A('addm',{...F,p:['stool','padI'],c:1,s:V.y},{...se,k:[44,128],f:[42,170],e:[27,88],w:[24,112]},{...se,k:[13,128],f:[13,172],e:[27,88],w:[24,112]});
A('cadd',{...F,p:['cabA'],c:1,s:V.v},{...fs,e:[30,70],w:[17,90],k:[32,127],f:[47,162],kl:[-10,131],fl:[-10,172]},{...fs,e:[30,70],w:[17,90],k:[6,132],f:[-1,169],kl:[-10,131],fl:[-10,172]});
A('sumo',{...F,p:['dbc'],c:0,s:V.p},{...fs,e:[17,70],w:[5,96],k:[28,130],f:[40,172]},{sy:78,hy:126,e:[17,104],w:[5,130],k:[46,135],f:[40,172]});
A('twist',{...F,p:['twb'],alt:1,c:1,s:['Kierrä puolelle','Kierrä toiselle']},{sy:102,hy:154,k:[24,144],f:[14,172],e:[34,122],w:[40,146],el:[-4,128],wl:[34,146]},{sy:102,hy:154,k:[24,144],f:[14,172],e:[4,128],w:[-34,146],el:[-34,122],wl:[-40,146]});
}
AN.sq=AN.squat;AN.ezc=AN.curl;AN.bskull=AN.skull;
/* ---------- Piirto ---------- */
const animOf=e=>AN[e.id]||AN[{squat:'legp',lunge:'dlun',quad:'lege',hinge:'rdl',ham:'legc',glute:'hipm',hpush:'chp',incl:'idbp',fly:'pec',vpush:'shp',side:'lat',rear:'rpec',hpull:'mrow',vpull:'latp',bi:'dcurl',tri:'tpd',calf:'scalf',core:'crm',ext:'lowm',hipab:'abdm',addu:'addm',trap:'dshr',fore:'wrc'}[e.p]]||AN.dcurl;
const Rd=Math.PI/180,pol=(p,ang,l)=>[p[0]+Math.sin(ang*Rd)*l,p[1]+Math.cos(ang*Rd)*l];
const ik=(a,b,l1,l2,s)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01;const m=Math.min(d,l1+l2-.2),k=(l1*l1-l2*l2+m*m)/(2*m),z=Math.sqrt(Math.max(0,l1*l1-k*k));dx/=d;dy/=d;return[[a[0]+dx*k-dy*z*s,a[1]+dy*k+dx*z*s],[a[0]+dx*m,a[1]+dy*m]]};
const mix=(a,b,u)=>Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*u):typeof a==='number'?a+(b-a)*u:a;
const N=x=>Math.round(x*10)/10;
/** Kapeneva raaja kahden nivelen välille. */
const limb=(a,b,ra,rb,c)=>{const g=Math.atan2(b[1]-a[1],b[0]-a[0]),x=Math.sin(g),y=-Math.cos(g);return`<path d="M${N(a[0]+x*ra)} ${N(a[1]+y*ra)}L${N(b[0]+x*rb)} ${N(b[1]+y*rb)}A${rb} ${rb} 0 0 1 ${N(b[0]-x*rb)} ${N(b[1]-y*rb)}L${N(a[0]-x*ra)} ${N(a[1]-y*ra)}A${ra} ${ra} 0 0 1 ${N(a[0]+x*ra)} ${N(a[1]+y*ra)}Z" fill="${c}"/>`};
/* Hahmon osat omassa koordinaatistossaan: y raajaa pitkin alaspäin, x hahmon eteen. Muodot ovat vakioita, vain muunnos vaihtuu. */
const SK='url(#aSk)',SF='url(#aSf)';
const Z={
  th:'M-10 -4C-13.5 7 -12.5 19 -9 29C-7.8 34 -7 38 -6.8 43L6.8 43C7.6 38 9.5 32 11 24C13.2 13 12.2 3 9 -6Z',
  sh:'M-6.8 -2C-10.6 7 -11 15 -7.6 24C-5.4 31 -4.2 37 -4 43L4 43C4.2 34 5.6 24 6.8 14C7.3 7 7 2 6.8 -2Z',
  ua:'M-6.3 -2C-8.6 6 -8.2 14 -5.8 22C-5.1 25 -4.9 27 -4.7 29L4.7 29C5.6 25 7.7 17 7.4 11C7.2 5 6.6 1 6 -3Z',
  fa:'M-4.8 -1.5C-6.8 5 -6.2 11 -4.2 19C-3.3 23 -2.9 26 -2.9 28L2.9 28C3.1 24 4.2 16 5.7 9C6.2 5 5.2 1 4.7 -1.5Z',
  ha:'M-3 -5.5C-4.8 -3 -5 2.5 -3 4.800C-.5 6.5 4 5.6 4.9 2.600C5.6 -.5 4.6 -4 2.9 -5.5Z',
  st:'M-11 -6C-14.6 3 -14.3 11 -13 17.5Q0 20 12.8 16.5C13.9 8 12.3 0 9.5 -7Z',
  to:'M-5 -57C-9 -54 -13.5 -48 -14 -39C-14 -30 -9.5 -23 -8.5 -16C-8.5 -10 -13 -6 -13 2C-12.5 7 -8 9 -3 9L6 8C9 4 9.2 -3 8.8 -10C8.8 -18 9.8 -23 11.2 -29C14 -34 14.5 -41 11 -47C8.5 -51 5.5 -53 4.5 -57Z',
  bs:'M-8.9 -11C-10.5 -7 -13.9 -5 -13.8 2C-13.3 8 -8 10 -3 10L6.5 9C9.6 4 9.9 -4 9.3 -10Q0 -8 -8.9 -11Z',
  de:'M-7.8 2C-9 -6 -2.5 -10 3 -9C9 -7.5 9.5 0 7 6C5 10.5 1.5 13 -.5 13C-4 11 -7.3 7 -7.8 2Z',
  hd:'M-2 -12.5C5 -13 9.5 -9 9.8 -4C10 -2.5 10.4 -1.6 11.9 1C12.1 2 11 2.4 10.2 2.600C10.6 4 10.4 5 9.6 6C9.6 8.8 8 10.8 5.5 10.800C3 10.8 1 10 -1 8.5L-8 8.5C-11 4 -11.5 -3 -9.5 -7C-8 -10.5 -5 -12.3 -2 -12.5Z',
  hr:'M-2 -13.400C4 -14.2 9.2 -10.8 9.8 -6.200C6.5 -7.6 3 -7.8 1.4 -5C.4 -3 .8 -1 -.8 0L-2.4 3C-4 5.5 -8 8 -9.5 6C-12.3 1 -12.3 -5 -9.7 -8.700C-7.7 -11.7 -5 -13.1 -2 -13.400Z',
  fth:'M-8.5 -4C-9.5 9 -7.6 28 -6.3 43L6.3 43C8.6 34 12.2 18 10 -4Z',
  fsh:'M-6.2 -2C-8.4 8 -7.8 16 -5.2 26C-4.1 33 -3.7 38 -3.7 43L3.7 43C3.9 36 5.3 28 7.3 18C8.9 10 7.8 4 6.2 -2Z',
  fst:'M-9.5 -7C-10.5 3 -10 11 -9.2 17.5Q1 20 12.3 16.5C13 8 12 0 10.5 -7Z'
};
/* Lihakset samoissa koordinaatistoissa */
const Y={
  Etureidet:'M3 3C10.5 5 12.6 16 9.9 27C8.8 33 7 37.5 5 38.5C3 30 1.3 16 3 3Z',Takareidet:'M-4 4C-11 7 -12 18 -8.5 29C-7.3 34 -6.2 38 -4.6 40C-2.8 30 -1.8 16 -4 4Z',Lähentäjät:'M-1 4C3.5 12 3.5 22 0 31C-2.8 22 -3.3 12 -1 4Z',
  Pohkeet:'M-3 2C-9.7 6 -10.4 15 -6.7 23.5C-5 27.5 -3 30 -2 30C-.6 20 -.3 10 -3 2Z',
  Hauikset:'M1.5 5C7.2 6.5 8.2 15 4.8 23C2.6 25 1 22.5 .8 18C.6 13 .4 9 1.5 5Z',Ojentajat:'M-1.5 3C-7.9 5.5 -8.4 14 -5.3 23C-3 25 -1.3 21.5 -1.1 16C-.9 11 -.6 6 -1.5 3Z',Kyynärvarret:'M.5 1C5.7 2 5.9 10 3.2 18C1 21 -1.5 20 -3.2 17C-5.8 10 -5.2 3 -3 1Z',
  Olkapäät:'M-3 -7.5C2 -10 8.5 -7 8.6 -1C8.6 5 4.5 11 .5 12.5C-2.5 8 -4 0 -3 -7.5Z',Takaolkapäät:'M-3 -7.800C-8 -6 -8.6 1 -6.6 5.5C-5 8.5 -3 10.5 -1 11.5C-3 6 -3.8 0 -3 -7.800Z',
  Rinta:'M3 -47.5C9.5 -49.5 14 -43 13.5 -37C13 -31.5 8 -28.5 3 -30C.8 -36 .8 -43 3 -47.5Z',Vatsa:'M4.5 -27.5C8.2 -28 9.7 -25 9.1 -20C8.2 -13 8.3 -6 7.2 1C5 3 3.5 0 3.4 -4C3 -12 3 -20 4.5 -27.5Z',
  Selkä:'M-3 -43.5C-10 -45 -13.5 -38.5 -13 -32C-11.5 -25 -8.3 -20 -5 -14.5C-.8 -22 1.2 -34 -3 -43.5Z',Epäkkäät:'M-4 -56.5C-8 -53.5 -12.3 -49 -13 -43C-9 -42.5 -4 -45.5 .5 -50C.5 -53 -1 -55.5 -1.5 -57Z',Alaselkä:'M-4.5 -21C-8.3 -18 -8.8 -12 -8.6 -7C-5 -4.5 -2.8 -8 -2.3 -12Z',Pakarat:'M-4 -8.5C-12.5 -9.5 -15 -1 -13 4C-10.5 9.5 -3 9.5 1 5C3 0 1 -6.5 -4 -8.5Z'
};
const YF={Etureidet:'M1.5 6C6 5 10.5 9 10 19C9.3 28 7.3 35 5.8 37C3.5 38 2.8 33 1.5 33C-.5 35 -2.5 39.5 -4.5 37.5C-6.5 33 -4.5 25 -3 18C-2.3 12 -1 7.5 1.5 6Z',Lähentäjät:'M-7.8 1C-8.3 11 -7.2 19 -5.6 26C-3.3 19 -2.6 8 -4 0Z',
  Rinta:'M1.3 4C7 1 14 1.5 17.5 6C19.5 12 16 18.5 11 20C7 21 3 19.5 1.3 16.5Z',Vatsa:'M1 23H7.800V29H1ZM1 30.5H7.600V36.5H1ZM1 38H7L5.5 46L1 47.5Z',Epäkkäät:'M3 -8C6 -4.5 12 -4 16.5 -3C12 0 7 1.5 2.5 1.5Z',Pakarat:'M2 38C10 36 17 40 16 48C13 53 5 53 2 50Z'};
const g1=(x,y,g)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(g)})">`;
/** Osa nivelestä a niveleen b. L on muodon oma pituus, w=-1 peilaa. */
const part=(a,b,L,html,w=1)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01,k=Math.max(.2,d/L),n=x=>Math.round(x*1e3)/1e3;return`<g transform="matrix(${n(dy/d*w)} ${n(-dx/d*w)} ${n(dx/d*k)} ${n(dy/d*k)} ${N(a[0])} ${N(a[1])})">${html}</g>`};
const ci=(r,f)=>`<circle r="${r}" fill="${f}"/>`;
const pt=(d,f)=>`<path d="${d}" fill="${f}"/>`;
/** Lihas: levossa haalea ääriviiva, työssä hehkuva. */
const glow=(d,z)=>z?`<path d="${d}" fill="none" stroke="#ff5a22" stroke-width="5" stroke-linejoin="round" opacity="${N(z*30)/100}"/><path d="${d}" fill="url(#${z>.6?'aHot':'aHot2'})" opacity="${N(Math.min(1,z*(z>.6?1.05:1.5))*100)/100}"/>`:'';
const rest0=d=>`<path d="${d}" fill="#2a130c" opacity=".2"/>`;
const PR={
  plate:p=>`<g transform="translate(${N(p[0])} ${N(p[1])})"><circle r="20" fill="#0c2f73"/><circle r="19" fill="url(#aPl)"/><circle r="14.5" fill="none" stroke="#0c2f73" stroke-width="1.2" opacity=".7"/><circle r="8" fill="#0d3580"/><circle r="5" fill="url(#aMetR)"/><path d="M-13 -11.5A17.5 17.5 0 0 1 4 -17" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".45"/></g>`,
  db:(p,g=0,z=1)=>`<g transform="translate(${N(p[0])} ${N(p[1])}) rotate(${N(g)}) scale(${z})"><rect x="-7" y="-2" width="14" height="4" fill="url(#aMet)"/>${[-15,5.5].map(x=>`<rect x="${x}" y="-7.5" width="9.5" height="15" rx="2.5" fill="url(#aRub)"/><path d="M${x+2} -5.5V5.5" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".3"/>`).join('')}</g>`,
  kb:(p,g)=>`<g transform="translate(${N(p[0])} ${N(p[1])}) rotate(${N(g)})"><path d="M-5 9C-9 -3 9 -3 5 9" fill="none" stroke="#b9a69c" stroke-width="3.5"/><circle cy="15.5" r="10" fill="url(#aRubR)"/><circle cy="16" r="4" fill="none" stroke="#ff8a3d" stroke-width="1.2"/></g>`
};
const PA={'var(--mc)':'url(#aMet)','var(--pr)':'url(#aPad)'};
const box=(x,y,w,h,c='var(--mc)',r=4)=>`<rect x="${N(x)}" y="${N(y)}" width="${N(w)}" height="${N(h)}" rx="${Math.min(r,w/2,h/2)}" fill="${PA[c]||c}"/>`+(c==='var(--pr)'&&w>h*1.5?`<path d="M${N(x+3)} ${N(y+1.5)}H${N(x+w-3)}" stroke="#ffb48a" stroke-width="1" stroke-linecap="round" opacity=".45"/>`:'');
const ln=(a,b,w=3,c='var(--st)')=>{const d=`M${a.map(N)}L${b.map(N)}`;return`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`+(w>3.5?`<path d="${d}" stroke="#ffd9c2" stroke-width="${N(w*.22)}" stroke-linecap="round" fill="none" opacity=".35"/>`:'')};
const padC=(p,r=7)=>`<circle cx="${N(p[0])}" cy="${N(p[1])}" r="${r}" fill="url(#aRubR)"/>`;
const stack=(x,y,u)=>{const l=x<120?0:222,Y0=128-u*26;let pl='';for(let i=0;i<4;i++)pl+=box(l+3,Y0+i*6.5,12,5.5,'url(#aRub)',1.5)+(i?'':'');for(let i=0;i<4;i++)pl+=box(l+3,154+i*6.5,12,5.5,'url(#aRub)',1.5);
  return box(l,-30,18,212,'var(--mc)',3)+box(l+2,-26,14,204,'#1d110e',2)+`<path d="M${l+9} -26V${N(Y0)}" stroke="#c0a498" stroke-width="1"/>`+pl+(y<0?ln([x,y-4],[l+9,y-4],6,'var(--mc)'):'')+`<circle cx="${N(x)}" cy="${N(y)}" r="5.5" fill="url(#aMetR)"/><circle cx="${N(x)}" cy="${N(y)}" r="1.8" fill="#2a1a15"/>`};
const shoe=(p,g,far)=>g1(p[0],p[1],g)+`<path d="M-5.5 -5C-8 0 -8.3 4 -7.5 6.5H20C20.3 3 16.5 2 12.5 .5C9 -1 7 -3.5 5 -5.5Z" fill="${far?'#2c1c18':'url(#aShoe)'}"/><path d="M-7.7 6H20.200C21 8.2 20 8.8 18 8.800H-6C-8 8.8 -8.2 7.5 -7.7 6Z" fill="${far?'#6b5148':'#f3e4da'}"/>${far?'':'<path d="M5.5 -1.5L9 1.800M8.5 -.6L12 2.3" stroke="#f3e4da" stroke-width="1" stroke-linecap="round"/>'}</g>`;
/** Pää sivulta. Omien kasvojen kanssa piirretään vain pään pohja. */
const headS=(p,g)=>FCA?'':g1(p[0],p[1],g)+pt(Z.hd,SK)+pt(Z.hr,'url(#aHair)')+'<ellipse cx="-1.2" cy="1.5" rx="1.9" ry="2.7" fill="#8a5a47"/><ellipse cx="7.3" cy="-1.8" rx=".9" ry="1.2" fill="#24120d"/><path d="M5.5 -4.600L8.7 -4.800M7.4 5.600L9.7 5.3" stroke="#3a2018" stroke-width=".9" stroke-linecap="round"/></g>';
const headF=(x,y)=>FCA?'':g1(x,y,0)+'<ellipse cx="-8.6" cy=".5" rx="1.7" ry="2.7" fill="#8a5a47"/><ellipse cx="8.6" cy=".5" rx="1.7" ry="2.7" fill="#8a5a47"/>'+pt('M-8.5 -3C-8.5 -10 -5 -12.5 0 -12.5C5 -12.5 8.5 -10 8.5 -3C8.5 4 6 11.5 0 12C-6 11.5 -8.5 4 -8.5 -3Z',SK)+pt('M-9 -1.5C-10.3 -11 -5 -14.2 0 -14.200C5 -14.2 10.3 -11 9 -1.5C8.2 -5 6.5 -7.5 3 -7.300C0 -7.2 -3 -8.2 -5.5 -7C-7.5 -6 -8.2 -4 -9 -1.5Z','url(#aHair)')+'<ellipse cx="-3.3" cy="-.3" rx="1" ry="1.2" fill="#24120d"/><ellipse cx="3.3" cy="-.3" rx="1" ry="1.2" fill="#24120d"/><path d="M-5 -3H-2M2 -3H5M-2.2 7Q0 8 2.2 7M0 1.5L-.8 3.800H.6" stroke="#3a2018" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>';
const shade=(x,r=48)=>`<ellipse cx="${N(x)}" cy="181" rx="${N(r)}" ry="4" fill="#000" opacity=".38"/>`;
/** Viimeksi piirretyn kuvan nivelet liikerataa varten. */
let JP={};
/** Liikerata: katkoviiva sille nivelelle, joka liikkuu eniten, ja nuoli työvaiheen suuntaan. */
function trail(an){
  if(an._tr!=null)return an._tr;if(an.hold||an.alt)return an._tr='';
  const ps=[];for(let i=0;i<=12;i++){frameRaw(an,i/12,{},0);ps.push(JP)}
  const len=k=>!ps[0][k]?0:ps.reduce((a,p,i)=>i&&p[k]?a+Math.hypot(p[k][0]-ps[i-1][k][0],p[k][1]-ps[i-1][k][1]):a,0),ks=Object.keys(ps[0]),h=len('w')>14?'w':len('h')>14?'h':ks.sort((a,b)=>len(b)-len(a))[0];
  if(!h||len(h)<9)return an._tr='';
  let q=ps.map(p=>p[h]);if(!an.c)q=q.slice().reverse();
  const one=q=>{const e=q[q.length-1],b=q[q.length-3],g=Math.atan2(e[1]-b[1],e[0]-b[0])/Rd;return`<path d="M${q.map(x=>x.map(N)).join('L')}" fill="none" stroke="#ffe0c4" stroke-width="1.5" stroke-dasharray="1 4" stroke-linecap="round" opacity=".6"/>`+g1(e[0],e[1],g)+'<path d="M-4 -4L2 0L-4 4" fill="none" stroke="#ffe0c4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/></g>'};
  return an._tr=one(q)+(an.v==='f'&&!an.k[0].wl&&!an.k[0].kl?one(q.map(p=>[240-p[0],p[1]])):'');
}
/** Yksi kuva animaatiosta. q 0..1 = kohta avainkuvien välillä, act = lihasten korostus. */
const frameSvg=(an,q,w,act)=>{const t=trail(an);return frameRaw(an,q,w,act)+t};
function frameRaw(an,q,w,act){
  const n=an.k.length-1,i=Math.min(n-1,Math.floor(q*n)),u=q*n-i,a=an.k[i],b=an.k[i+1],o={};
  for(const k in a)o[k]=k in b?mix(a[k],b[k],u):a[k];
  return an.v==='f'?frontSvg(an,o,w,act,q):sideSvg(an,o,w,act,q);
}
function sideSvg(an,o,w,act,q){
  const S=pol(o.h,180-o.t,50),H=o.h,far='var(--b1)',near='var(--b0)';
  const leg=(l,f)=>l?(k=>[k,pol(k,l[1],42)])(pol(H,l[0],42)):ik(H,f,42,42,-1);
  const arm=(ang,ww,wr,s)=>ang?(e=>[e,pol(e,ang[1],27)])(pol(S,ang[0],28)):ik(S,ww||[S[0]+wr[0],S[1]+wr[1]],28,27,s);
  const eb=o.eb??1,[K,F]=leg(o.l,o.f),[K2,F2]=o.l2||o.f2?leg(o.l2,o.f2):[K,F],[E,W]=arm(o.a,o.w,o.wr,eb),[E2,W2]=o.a2||o.w2?arm(o.a2,o.w2,null,eb):[E,W];
  const hd=pol(S,180-o.t*(Math.abs(o.t)>40?1:.6)-(an.hd||0),20),nk=pol(S,180-o.t,4);
  const foot=(p,r,c)=>`<path transform="translate(${N(p[0])} ${N(p[1])}) rotate(${N(r||0)})" d="M-6 -3C-7 3 -7 8 -5 8H17C20 8 19 4 15 3L5 -3Z" fill="${c}"/>`;
  const fA=Math.atan2(W[0]-E[0],W[1]-E[1])/Rd,hand=o.q!=null?pol(W,o.q,9):W;
  const tn=[Math.cos(o.t*Rd),Math.sin(o.t*Rd)],T=(v,x)=>{const p=pol(H,180-o.t,50*v);return[N(p[0]+tn[0]*x),N(p[1]+tn[1]*x)]};
  let back='',mid='',top='';
  for(const s of an.p){
    const m=s.match(/^([a-zA-Z]+?)(\d.*|-\d.*)?$/),t=/^(padU2|stp2)$/.test(s)?s:m[1],v=(m[2]||'').split(',').map(Number);
    if(t==='bar')top+=PR.plate(hand);
    else if(t==='barB'){const p=[S[0]-13*tn[0]+3*tn[1],S[1]-13*tn[1]-4*tn[0]];back+=PR.plate(p);top+=padC(p,4.5)}
    else if(t==='barH')top+=PR.plate([H[0]+tn[0]*0+4,H[1]-17]);
    else if(t==='dbH')top+=PR.db([H[0]+4,H[1]-17]);
    else if(t==='padH')top+=box(H[0]-9,H[1]-22,26,11,'var(--pr)',5);
    else if(t==='db'){if(an.p.length&&!o.a2&&!o.w2)back+=PR.db([W2[0]+5,W2[1]-2],0,.9);top+=PR.db(hand)}
    else if(t==='dbv')top+=PR.db(hand,fA?90-fA+90:90);
    else if(t==='dbw')top+=PR.db(hand,0,.8);
    else if(t==='dbf')top+=PR.db([F[0],F[1]],-fA*0+90);
    else if(t==='kb')top+=PR.kb(hand,-fA);
    else if(t==='rail')back+=box(v[0]-2,-30,4,210,'var(--mc)',2);
    else if(t==='cab'){back+=stack(v[0],v[1],an.c?q:1-q);top+=ln([v[0],v[1]],hand,2)+ln([hand[0]-3,hand[1]-5],[hand[0]+3,hand[1]+5],4,'var(--pr)')}
    else if(t==='box')back+=box(v[0],v[1],v[2],180-v[1]);
    else if(t==='low')back+=box(v[0],v[1],v[2],6,'var(--pr)')+box(v[0]+v[2]/2-4,v[1]+6,8,16);
    else if(t==='flat')back+=box(v[0],v[1],v[2],8,'var(--pr)')+box(v[0]+10,v[1]+8,6,180-v[1]-8)+box(v[0]+v[2]-16,v[1]+8,6,180-v[1]-8);
    else if(t==='inc'||t==='incp'){const g=t==='inc'?-52:52,c=t==='inc'?H:[H[0]+14,H[1]+10],p=pol(c,180-g,56);back+=t==='inc'?`<g transform="translate(${N(-11)} 9)">${ln(c,p,8,'var(--pr)')}</g>`+box(c[0]-14,c[1]+11,34,7,'var(--pr)')+box(c[0]-2,c[1]+18,7,180-c[1]-18):ln([c[0]-4,c[1]+4],p,8,'var(--pr)')+ln([c[0]+22,c[1]-12],[c[0]+34,178],6,'var(--mc)')}
    else if(t==='seat'||t==='seatb')back+=box(H[0]-18,142,44,8,'var(--pr)')+box(H[0]-2,150,8,30)+(t==='seatb'||an.k[0].l?`<g transform="rotate(${N(-6)} ${H[0]-16} 142)">${box(H[0]-22,82,8,60,'var(--pr)')}</g>`:'');
    else if(t==='thp')top+=box(112,110,20,9,'var(--pr)',4);
    else if(t==='lev'){const p=[190,170];back+=box(182,-6,10,186)+ln([187,Math.min(120,W[1]+(W[1]<40?0:10))],W,5,'var(--st)');top+=ln([hand[0],hand[1]-7],[hand[0],hand[1]+7],5,'var(--pr)')}
    else if(t==='padF')top+=padC([F[0]+Math.cos(o.l[1]*Rd)*10,F[1]-Math.sin(o.l[1]*Rd)*10])
    else if(t==='padB')top+=padC([F[0]-Math.cos(o.l[1]*Rd)*10,F[1]+Math.sin(o.l[1]*Rd)*10])
    else if(t==='padU')back+=ln(T(.9,-15),T(.55,-14),9,'var(--pr)');
    else if(t==='padU2')top+=ln(T(1,17),T(.72,17),8,'var(--pr)');
    else if(t==='padC')back+=box(118,78,9,38,'var(--pr)')+box(120,116,5,64);
    else if(t==='padS')top+=box(S[0]-12,S[1]-9,30,8,'var(--pr)',4)+ln([S[0]+14,S[1]-5],[178,S[1]-5],5)+(back+=box(176,-10,8,190),'');
    else if(t==='padK')top+=box(K[0]-14,K[1]-19,24,9,'var(--pr)',4);
    else if(t==='stp')back+=box(112,170,44,12);else if(t==='stp2')back+=box(134,170,44,12);
    else if(t==='prea')back+=ln([108,102],[136,124],10,'var(--pr)')+box(118,116,6,64);
    else if(t==='sled')back+=ln(T(-.1,-16),T(1.15,-16),9,'var(--pr)')+ln([60,20],[122,180],4,'var(--mc)')+ln([122,180],[176,168],9,'var(--mc)')+box(S[0]-9,S[1]-10,20,7,'var(--pr)');
    else if(t==='press'){const c=pol(F,135,12),d=[.707,.707];back+=ln([c[0]-24*d[0],c[1]-24*d[1]],[c[0]+24*d[0],c[1]+24*d[1]],8,'var(--pr)')+ln([110,176],[214,72],5,'var(--mc)')+ln(T(-.15,-15),T(1.1,-15),9,'var(--pr)')+ln([50,172],[110,176],8,'var(--mc)')+PR.plate([c[0]+18,c[1]-2])}
    else if(t==='ghd')back+=box(82,146,34,12,'var(--pr)',6)+box(94,158,8,22)+padC([54,132])+padC([54,152])+ln([54,152],[54,178],6,'var(--mc)')+ln([54,178],[98,178],6,'var(--mc)');
    else if(t==='hyper')back+=ln([84,150],[106,128],13,'var(--pr)')+ln([98,138],[116,178],6,'var(--mc)')+ln([40,178],[130,178],6,'var(--mc)')+padC([54,152])+ln([36,176],[66,172],6,'var(--mc)');
    else if(t==='dipb')back+=box(96,79,46,6,'var(--st)',3)+box(130,84,6,96);
    else if(t==='plat')back+=box(K[0]-34,Math.max(K[1],F[1])+6,46,8,'var(--pr)')+box(176,-30,8,210)+ln([K[0]+10,Math.max(K[1],F[1])+10],[178,Math.max(K[1],F[1])+10],5);
    else if(t==='hbar'){back+=v[1]<0?box(v[0]+44,-30,7,210)+ln([v[0],v[1]],[v[0]+46,v[1]],5):box(v[0]-30,v[1]-6,6,186-v[1])+ln([v[0]-28,v[1]],[v[0],v[1]],5);top+=`<circle cx="${v[0]}" cy="${v[1]}" r="5.5" fill="var(--st)"/>`}
    else if(t==='foot')back+=ln([150,134],[150,168],7,'var(--mc)');
    else if(t==='bandf')top+=ln([F[0]+4,F[1]+6],hand,3,'var(--bl)');
    else if(t==='tow')top+=ln([hand[0]-5,hand[1]+(an.hold?-10:0)],[hand[0]+7,hand[1]+(an.hold?10:2)],7,'var(--bl)');
    else if(t==='whl')top+=`<circle cx="${N(W[0])}" cy="${N(W[1]+4)}" r="13" fill="none" stroke="var(--pr)" stroke-width="6"/>`;
  }
  const v=m=>(w[m]||0)*(w[m]===1?1:.55)*act,gl=(...l)=>l.map(m=>glow(Y[m],v(m))).join(''),dim=(...l)=>l.map(m=>rest0(Y[m])).join('');
  JP={w:hand,h:H,f:F,s:S};
  const single=!(o.l2||o.f2),bar=['bar','barB','barH'].some(x=>an.p.includes(x));
  const c2=[(H[0]-S[0])/50,(H[1]-S[1])/50],trunk=x=>`<g transform="matrix(${N(tn[0]*1e3)/1e3} ${N(tn[1]*1e3)/1e3} ${N(c2[0]*1e3)/1e3} ${N(c2[1]*1e3)/1e3} ${N(H[0])} ${N(H[1])})">${x}</g>`;
  const armP=(e,wr,near)=>part(S,e,28,pt(Z.ua,near?SK:SF)+(near?dim('Hauikset','Ojentajat')+gl('Ojentajat','Hauikset'):''))+part(e,wr,27,ci(4.8,near?SK:SF)+pt(Z.fa,near?SK:SF)+(near?dim('Kyynärvarret')+gl('Kyynärvarret'):''));
  const legP=(k,f,near)=>part(H,k,42,pt(Z.th,near?SK:SF)+(near?dim('Etureidet','Takareidet'):''))+part(k,f,42,ci(6.9,near?SK:SF)+pt(Z.sh,near?SK:SF)+(near?dim('Pohkeet')+gl('Pohkeet'):''));
  const fist=(p,from,near)=>g1(p[0],p[1],-Math.atan2(p[0]-from[0],p[1]-from[1])/Rd)+pt(Z.ha,near?SK:SF)+(near?'<path d="M-3.8 -.5H3.5M-3.2 2.5H3.2" stroke="#5a382c" stroke-width=".7" opacity=".6"/>':'')+'</g>';
  const hg=Math.atan2(hd[0]-S[0],S[1]-hd[1])/Rd;
  return shade((H[0]+F[0]+S[0])/3)+back+`<g>`+armP(E2,W2)+fist(W2,E2)+(single?'':legP(K2,F2)+part(H,K2,42,pt(Z.st,'#241512'))+shoe(F2,o.r2||0,1))+
  limb(nk,hd,5.6,5.6,'#8f6b5c')+headS(hd,hg)+fcAt(hd,hg,1)+
  trunk(pt(Z.to,SK)+dim('Selkä','Epäkkäät','Rinta','Vatsa','Alaselkä')+'<path d="M4 -21H9M3.6 -14.5H8.6" stroke="#2a130c" stroke-width=".8" opacity=".35"/>'+gl('Selkä','Epäkkäät','Alaselkä','Rinta','Vatsa'))+
  legP(K,F,1)+trunk(pt(Z.bs,'url(#aShort)'))+part(H,K,42,pt(Z.st,'url(#aShort)')+'<path d="M-.5 -6Q1 6 0 18.5" stroke="#ff8a3d" stroke-width="1.3" fill="none" opacity=".8"/>'+gl('Takareidet','Lähentäjät','Etureidet'))+trunk(gl('Pakarat'))+shoe(F,o.r||0)+
  mid+(bar?top:'')+
  armP(E,W,1)+part(S,E,28,pt(Z.de,SK)+dim('Olkapäät','Takaolkapäät')+gl('Takaolkapäät','Olkapäät'))+(o.q!=null?limb(W,hand,3.5,3.5,'#a5806e'):'')+(v('Rinta')?`<g opacity=".55">${trunk(gl('Rinta'))}</g>`:'')+(bar?'':top)+fist(hand,o.q!=null?W:E,1)+`</g>`;
}
function frontSvg(an,o,w,act,q){
  const X=120,near='var(--b0)',P=(p,s)=>[X+p[0]*s,p[1]],L=o.el?(p)=>[X+p[0],p[1]]:null;
  const sd=[1,-1].map(s=>({s,S:[X+17*s,o.sy],H:[X+9*s,o.hy],E:s<0&&o.el?[X+o.el[0],o.el[1]]:P(o.e,s),W:s<0&&o.wl?[X+o.wl[0],o.wl[1]]:P(o.w,s),K:s<0&&o.kl?[X+o.kl[0],o.kl[1]]:P(o.k,s),F:s<0&&o.fl?[X+o.fl[0],o.fl[1]]:P(o.f,s)}));
  const [R,Lf]=sd,v=m=>(w[m]||0)*(w[m]===1?1:.55)*act,M=(m,s)=>v(m)?sd.map(d=>s(d,v(m))).join(''):'';
  let back='',top='';
  for(const t of an.p){
    if(t==='db')top+=sd.map(d=>PR.db(d.W,an.top?90:0,.95)).join('');
    else if(t==='dbc')top+=PR.db([X,o.w[1]+9],90,1.2);
    else if(t==='twb')top+=PR.db([(R.W[0]+Lf.W[0])/2,o.w[1]],0,1);
    else if(t==='hnd')top+=sd.map(d=>ln([d.W[0],d.W[1]-6],[d.W[0],d.W[1]+6],5,'var(--pr)')).join('');
    else if(t==='barF')top+=ln([30,o.w[1]],[210,o.w[1]],4)+[34,48].map((x,i)=>box(x-6,o.w[1]-(i?14:20),9,i?28:40,'#185bc9',3)+box(237-x-0,o.w[1]-(i?14:20),9,i?28:40,'#185bc9',3)).join('');
    else if(t==='railF')back+=box(20,-30,5,210)+box(215,-30,5,210);
    else if(t==='stool')back+=box(X-26,o.hy+6,52,8,'var(--pr)')+box(X-4,o.hy+14,8,180-o.hy-14);
    else if(t==='bchS')back+=box(X-14,o.sy-14,28,o.hy-o.sy+10,'var(--mc)',6);
    else if(t==='bchF')back+=box(X-17,8,34,106,'var(--mc)',8);
    else if(t==='padE')top+=sd.map(d=>padC([d.E[0]+7*d.s,d.E[1]-1],7)).join('');
    else if(t==='padO')top+=sd.map(d=>box(d.K[0]+(d.s>0?6:-15),d.K[1]-13,9,28,'var(--pr)')).join('');
    else if(t==='padI')top+=sd.map(d=>box(d.K[0]+(d.s>0?-15:6),d.K[1]-13,9,28,'var(--pr)')).join('');
    else if(t==='bandF')top+=sd.map(d=>ln([d.F[0],d.F[1]+4],d.W,3,'var(--bl)')).join('');
    else if(t==='bandH')top+=ln(R.W,Lf.W,4,'var(--bl)');
    else if(t==='cabs'){back+=stack(16,8,q)+stack(224,8,q);top+=ln([16,8],Lf.W,2)+ln([224,8],R.W,2)}
    else if(t==='cabL'){back+=stack(16,164,q);top+=ln([16,164],R.W,2)}
    else if(t==='cabA'){back+=stack(224,166,q);top+=ln([224,166],[R.F[0]+3,R.F[1]-3],2)+padC([R.F[0],R.F[1]-4],6)}
  }
  const sy=o.sy,hy=o.hy,bent=hy<sy,hdY=o.hd??(sy-(o.nk?16:22)),y=k=>N(bent?hy-6+(sy+16-hy)*k:sy+(hy-sy)*k);
  JP={w:R.W,k:R.K};
  const gl=(l,T)=>l.map(m=>glow((T||Y)[m],v(m))).join(''),dim=(l,T)=>l.map(m=>rest0((T||Y)[m])).join(''),two=x=>`<g>${x}</g><g transform="scale(-1 1)">${x}</g>`;
  const TM=['Epäkkäät','Rinta','Vatsa'];
  const torso=bent?`<g transform="translate(${X} ${N(hy)})">${pt('M-15 -10C-22 -7 -25 4 -24 14C-22 24 -10 27 0 27C10 27 22 24 24 14C25 4 22 -7 15 -10Z',SK)}${two(rest0('M2 -7C9 -7 17 -3 19 5C16 14 7 17 2 15Z')+glow('M2 -7C9 -7 17 -3 19 5C16 14 7 17 2 15Z',Math.max(v('Epäkkäät'),v('Selkä'))))}</g>`
    :`<g transform="matrix(1 0 0 ${N((hy-sy)/48*1e3)/1e3} ${X} ${N(sy)})">${pt('M-5 -9C-7 -4.5 -14 -5 -19 -4C-24 0 -23 6 -20.5 11C-19 20 -14.5 28 -14.5 36C-14.5 41 -16 45 -17 50H17C16 45 14.5 41 14.5 36C14.5 28 19 20 20.5 11C23 6 24 0 19 -4C14 -5 7 -4.5 5 -9Z',SK)}${two(dim(TM,YF)+gl(TM,YF))}</g>`;
  const shoeF=d=>an.top?`<ellipse cx="${N(d.F[0])}" cy="${N(d.F[1]+2)}" rx="6" ry="9" fill="url(#aShoe)"/>`:`<g transform="matrix(${d.s} 0 0 1 ${N(d.F[0])} ${N(d.F[1])})"><path d="M-4.5 -6C-6.5 0 -7 4 -6.5 6.5H9C9.3 3 6.5 -1 4.5 -6Z" fill="url(#aShoe)"/><path d="M-6.8 6H9.300V7.5Q9 8.8 7.5 8.800H-5Q-6.8 8.8 -6.8 7.5Z" fill="#f3e4da"/><path d="M-2 -1.5H4M-2.3 1.200H5" stroke="#f3e4da" stroke-width="1" stroke-linecap="round"/></g>`;
  const LM=['Lähentäjät','Etureidet'];
  const legs=sd.map(d=>part(d.H,d.K,41,pt(Z.fth,SK)+dim(LM,YF),d.s)+part(d.K,d.F,41,ci(6.4,SK)+pt(Z.fsh,SK)+gl(['Pohkeet']),d.s)+shoeF(d)).join('')+
    `<path d="M${X-17.5} ${N(hy-9)}H${X+17.5}L${X+19} ${N(hy+7)}H${X-19}Z" fill="url(#aShort)"/>`+sd.map(d=>part(d.H,d.K,41,pt(Z.fst,'url(#aShort)')+'<path d="M10.5 -5Q12.5 6 11 17" stroke="#ff8a3d" stroke-width="1.3" fill="none" opacity=".8"/>'+gl(LM,YF)+(v('Pakarat')?glow('M2 -3C9 -4 12 3 10 11C6 14 1 11 0 5Z',v('Pakarat')):''),d.s)).join('');
  const head=limb([X,sy-2],[X,hdY],5.6,5.6,'#8f6b5c')+headF(X,hdY)+fcAt([X,hdY],0,0);
  const AM=['Ojentajat','Hauikset'];
  return shade(X,54)+back+(bent?legs+torso:head+torso+legs)+(bent?head:'')+sd.map(d=>part(d.S,d.E,28,pt(Z.ua,SK)+dim(AM)+gl(AM),-d.s)+part(d.E,d.W,27,ci(4.8,SK)+pt(Z.fa,SK)+dim(['Kyynärvarret'])+gl(['Kyynärvarret']),-d.s)+part(d.S,d.E,28,pt(Z.de,SK)+dim(['Olkapäät'])+gl(['Takaolkapäät','Olkapäät']),d.s)).join('')+
  top+sd.map(d=>g1(d.W[0],d.W[1],-Math.atan2(d.W[0]-d.E[0],d.W[1]-d.E[1])/Rd)+pt(Z.ha,SK)+'<path d="M-3.8 -.5H3.5M-3.2 2.5H3.2" stroke="#5a382c" stroke-width=".7" opacity=".6"/></g>').join('');
}
/* Omat kasvot: kuva pysyy sivulla koko ajan ja vain siirtyy, jotta se ei välky. Merkki jakaa ruudun pään taakse ja eteen jääviin osiin. */
const fcAt=(p,g,w)=>FCA?`<ellipse cx="${N(p[0])}" cy="${N(p[1])}" rx="11" ry="14" fill="#a5806e" transform="rotate(${N(g)} ${N(p[0])} ${N(p[1])})"/>`+(w?'</g>':'')+`<!--F${N(p[0])},${N(p[1])},${N(g)}-->`+(w?'<g>':''):'';
function putFrame(s,html){
  const m=html.match(/<!--F([^>]*?)-->/);
  if(!m){s.innerHTML=html;return}
  if(s.children.length!==3||!s.children[1].dataset.fc)s.innerHTML=`<g></g><g data-fc="1">${faceImg(0,0,11,14,0,FCA)}</g><g></g>`;
  const [x,y,g]=m[1].split(','),c=s.children;
  c[0].innerHTML=html.slice(0,m.index);c[1].setAttribute('transform',`translate(${x} ${y}) rotate(${g})`);c[2].innerHTML=html.slice(m.index+m[0].length);
}
const stage=x=>`<rect x="0" y="180.3" width="240" height="1.4" fill="url(#aFl)"/>`+x;
/* Liukuvärit kerran sivulle, jotta ruutuja ei tarvitse kasvattaa */
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+[
  ['aSk','x2="1"','0:#6f4c40,.45:#a5806e,1:#d3ab96'],['aSf','x2="1"','0:#38241e,1:#64483d'],['aShort','x2="1"','0:#1b100d,1:#3d2823'],['aHair','y2="1" x2="0"','0:#4a2c20,1:#1f110c'],['aShoe','y2="1" x2="0"','0:#4d3a35,1:#241613'],
  ['aMet','x2="1"','0:#8b766c,.35:#d8c8be,1:#6a574e'],['aPad','y2="1" x2="0"','0:#8a4231,1:#4a2018'],['aRub','x2="1"','0:#5b4a44,.4:#8a766d,1:#3a2c27'],['aFl','x2="1"','0:#c0a49800,.5:#c0a498cc,1:#c0a49800']
 ].map(([i,a,c])=>`<linearGradient id="${i}" x1="0" y1="0" ${a.includes('y2')?a:a+' y2="0"'}>${c.split(',').map(z=>{const[o,k]=z.split(':');return`<stop offset="${o}" stop-color="${k}"/>`}).join('')}</linearGradient>`).join('')+
 [['aHot','0:#ffe08a,.5:#ff8a35,1:#f2391b'],['aHot2','0:#ff9a55,1:#c93a1c'],['aPl','0:#4b8df2,1:#154ba8'],['aMetR','0:#f0e4dc,1:#8b766c'],['aRubR','0:#9a857b,1:#3a2c27']].map(([i,c])=>`<radialGradient id="${i}" cx=".45" cy=".4" r=".65">${c.split(',').map(z=>{const[o,k]=z.split(':');return`<stop offset="${o}" stop-color="${k}"/>`}).join('')}</radialGradient>`).join('')+'</defs></svg>');
/* ---------- Toisto ---------- */
const h2=s=>String(s).replace(/[&<>"]/g,'');
const TK={play:null,slow:false,pos:{},act:{},last:0,raf:0,find:null};
/** Kuvan yläreuna on mitattu liikkeen korkeimmasta kohdasta. */
const TOP={squat:0,smsq:0,fsq:2,gob:2,kbsq:2,bwsq:2,hack:13,legp:56,pcalf:56,dlun:9,blun:0,bwlun:9,bss:10,step:-28,lege:36,legc:36,llegc:69,dlegc:63,ghr:16,slide:115,dl:2,rdl:2,drdl:2,smrdl:2,gm:0,kbsw:2,cpt:2,slegb:2,hipt:85,dhip:97,hipm:97,bridge:90,bext:48,super:128,ytw:127,lowm:44,bird:96,bp:40,dbp:53,smbp:40,floor:100,chp:44,ibp:24,idbp:37,smi:24,dip:-11,adip:-11,push:93,diam:93,dpush:107,pike:74,ohp:-36,dshp:-28,kbp:-42,shp:14,smsh:2,brow:51,ddrow:51,drow:62,csrow:62,crow:60,mrow:44,carow:9,irow:67,brw:80,towel:123,pull:-31,chin:-31,apull:-31,latp:-36,sapd:-29,dpo:51,face:2,curl:2,dcurl:2,ham:2,ccurl:2,bcurl:2,icurl:64,mcurl:45,skull:39,tpd:-33,otri:-27,dtri:-31,mtri:44,wrc:49,cwrc:49,sqz:2,hang:-29,scalf:-18,smcalf:-18,dcalf:-18,bwcalf:-18,secalf:42,crm:44,ccr:-29,crun:107,legr:-29,dead:96,plank:129,splank:83,cope:82,wheel:89,pallof:2,lat:5,mlat:23,blat:5,clat:5,dfly:4,cfly:-6,pec:23,rpec:23,rfly:62,bface:5,dshr:2,bshr:2,sshr:-3,abdm:23,addm:23,cadd:5,sumo:5,twist:62,sq:0,ezc:2,bskull:39};
const topOf=an=>an._y??(an._y=TOP[Object.keys(AN).find(k=>AN[k]===an)]??-36);
function animHtml(e,mini){
  const an=animOf(e),y=topOf(an)-(FCA?4:0);
  return`<div class="tk ${mini?'mini-tk':''}"><svg data-tk="${h2(e.id)}" viewBox="0 ${N(y)} 240 ${N(186-y)}" role="img" aria-label="Animaatio: ${h2(e.name)}">${stage(frameSvg(an,0,PAT[e.p]?.[1]||{},.75))}</svg>${an.top?'<small>Kuvattu ylhäältä</small>':''}${mini?'':`<div class="tkb"><b data-tkp></b><button data-a="tkSlow" aria-pressed="${TK.slow}">Hidasta</button><button data-a="tkPlay">${TK.play===false?'Toista':'Pysäytä'}</button></div>`}</div>`;
}
function animKick(find){
  TK.find=find;if(TK.play===null)TK.play=!matchMedia('(prefers-reduced-motion:reduce)').matches;
  cancelAnimationFrame(TK.raf);TK.last=0;TK.raf=requestAnimationFrame(animTick);
}
function animTick(now){
  const dlg=document.querySelector('dialog[open]'),L=(dlg||document).querySelectorAll('svg[data-tk]');
  if(!L.length)return;
  const dt=TK.last&&TK.play?Math.min(.1,(now-TK.last)/1000)*(TK.slow?.4:1):0;TK.last=now;
  const ease=u=>.5-Math.cos(Math.PI*u)/2,P=.3;
  L.forEach(s=>{
    const e=TK.find(s.dataset.tk),an=animOf(e),w=PAT[e.p]?.[1]||{};
    const work=an.hold?1.8:an.fast?.6:1,ret=an.hold?1.8:an.fast?.9:an.alt?1:1.7,ab=an.c?work:ret,ba=an.c?ret:work,t=TK.pos[e.id]=((TK.pos[e.id]||0)+dt)%(ab+ba+2*P);
    let q,to;if(t<P){q=0;to=1}else if(t<P+ab){q=ease((t-P)/ab);to=1}else if(t<2*P+ab){q=1;to=0}else{q=1-ease((t-2*P-ab)/ba);to=0}
    const wk=an.alt||an.hold||(to===1)===!!an.c;
    if(dt||!s.dataset.on){s.dataset.on=1;const g=wk?1:.42,ac=TK.act[e.id]=(TK.act[e.id]??g)+(g-(TK.act[e.id]??g))*Math.min(1,dt*7);putFrame(s,stage(frameSvg(an,q,w,ac)))}
    const p=s.parentNode.querySelector('[data-tkp]');
    if(p){const l=an.alt||an.hold?an.s[to?0:1]:an.s[wk?0:1]+(wk?', hengitä ulos':', hengitä sisään');if(p.textContent!==l)p.textContent=l}
  });
  TK.raf=TK.play?requestAnimationFrame(animTick):0;
}
