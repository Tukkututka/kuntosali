// Liikkeet, laitteet ja ohjelmapohjat.
// Älä muuta olemassa olevia tunnuksia: tallennetut treenit viittaavat niihin.
const EQ = {
  bb:'Levytanko ja levyt', rack:'Kyykkyteline', bench:'Säädettävä penkki', db:'Käsipainot', kb:'Kahvakuula', ez:'Mutkatanko',
  cable:'Taljalaite', lat:'Ylätalja', row:'Soutulaite tai alatalja', smith:'Smith-laite', chest:'Rintaprässi', shoulder:'Olkapääprässi',
  pec:'Pec deck / ristikkäislaite', latr:'Vipunostolaite', legp:'Jalkaprässi', hack:'Hack-kyykky', lege:'Reiden ojennus', legc:'Reiden koukistus',
  calf:'Pohjelaite', hip:'Lantionnostolaite', abd:'Loitontaja-/lähentäjälaite', back:'Selkäpenkki', abs:'Vatsalaite', lowb:'Alaselkälaite', wheel:'Vatsapyörä', bic:'Hauislaite', tri:'Ojentajalaite',
  bar:'Leuanvetotanko', dip:'Dippiteline', assist:'Avustettu leuka- ja dippilaite', band:'Vastuskuminauha'
};
const EQG = [['Vapaat painot',['bb','rack','bench','db','kb','ez']],['Taljat ja prässit',['cable','lat','row','smith','chest','shoulder','pec','latr']],
  ['Jalkalaitteet',['legp','hack','lege','legc','calf','hip','abd']],['Keskivartalo ja kädet',['back','lowb','abs','wheel','bic','tri']],['Kehonpaino',['bar','dip','assist','band']]];
const PRESET = {
  full:['Täysi kuntosali',Object.keys(EQ)],
  mach:['Laitesali ja käsipainot',['bench','db','cable','lat','row','smith','chest','shoulder','pec','legp','lege','legc','calf','back','abs','assist']],
  home:['Käsipainot ja penkki',['db','bench']],
  body:['Vain kehonpaino',[]]
};
// Liikemalli: [nimi, {lihas: osuus}, suoritusvihje, lähimmät korvaavat mallit]
const PAT = {
  squat:['Kyykky',{Etureidet:1,Pakarat:.5,Lähentäjät:.5},'Koko jalkapohja maassa, polvet varpaiden suuntaan, selkä jäykkänä. Laskeudu niin syvälle kuin asento pysyy hallinnassa.',['lunge','quad']],
  lunge:['Askelkyykky',{Etureidet:1,Pakarat:.5,Lähentäjät:.5},'Laskeudu suoraan alas ja työnnä etujalan kantapäällä ylös. Toistot kummallekin jalalle.',['squat','quad']],
  quad:['Reiden ojennus',{Etureidet:1},'Ojenna rauhassa loppuun asti ja jarruta alas noin kaksi sekuntia.',['squat','lunge']],
  hinge:['Lantiosarana',{Takareidet:1,Pakarat:1,Alaselkä:.5,Epäkkäät:.5,Kyynärvarret:.5},'Työnnä lantiota taakse, pidä selkä suorana ja paino lähellä sääriä.',['ham','glute','ext']],
  ham:['Reiden koukistus',{Takareidet:1},'Pidä lantio paikallaan, koukista loppuun asti ja jarruta paluu.',['hinge','glute']],
  glute:['Lantionnosto',{Pakarat:1,Takareidet:.5},'Purista pakarat ylhäällä yhteen ja pidä kylkiluut alhaalla.',['hinge','ham']],
  hpush:['Vaakapunnerrus',{Rinta:1,Ojentajat:.5,Olkapäät:.5},'Lapaluut yhdessä ja alhaalla, kyynärpäät noin 45 asteen kulmassa vartaloon.',['incl','fly']],
  incl:['Vinopunnerrus',{Rinta:1,Olkapäät:.5,Ojentajat:.5},'Penkki noin 30 asteessa. Laske paino hallitusti ylärinnalle.',['hpush','fly']],
  fly:['Ristikkäistalja / vipunosto',{Rinta:1},'Kyynärpäissä pieni kulma koko ajan. Hae venytys, älä heilauta.',['hpush','incl']],
  vpush:['Pystypunnerrus',{Olkapäät:1,Ojentajat:.5},'Pakarat ja vatsa tiukkana. Vältä selän notkistamista.',['side','incl']],
  side:['Vipunosto sivulle',{Olkapäät:1},'Nosta kyynärpäillä olkapään korkeudelle. Kevyt paino riittää.',['vpush','rear']],
  rear:['Takaolkapäät',{Takaolkapäät:1,Epäkkäät:.5},'Vedä kyynärpäät leveälle ja taakse, pysähdy hetkeksi lopussa.',['hpull','side']],
  hpull:['Soutu',{Selkä:1,Takaolkapäät:.5,Epäkkäät:.5,Hauikset:.5,Kyynärvarret:.5},'Aloita veto lapaluista ja vie kyynärpäät taakse. Vartalo pysyy paikallaan.',['vpull','rear']],
  vpull:['Ylätaljat ja leuat',{Selkä:1,Hauikset:.5,Kyynärvarret:.5},'Vedä kyynärpäät kylkiin, rinta ylös. Palauta käsivarret täysin suoriksi.',['hpull']],
  bi:['Hauiskääntö',{Hauikset:1,Kyynärvarret:.5},'Kyynärpäät paikallaan, jarruta alas.',['vpull','hpull']],
  tri:['Ojentajat',{Ojentajat:1},'Olkavarret paikallaan, ojenna loppuun asti.',['hpush']],
  calf:['Pohkeet',{Pohkeet:1},'Täysi venytys alhaalla, pysähdys ylhäällä.',[]],
  core:['Vatsalihakset',{Vatsa:1},'Pidä alaselkä hallinnassa ja hengitä ulos rutistuksessa.',[]],
  ext:['Alaselkä',{Alaselkä:1,Pakarat:.5,Takareidet:.5},'Nouse suoraksi linjaksi, älä yliojenna selkää.',['hinge','glute']],
  hipab:['Lonkan loitonnus',{Pakarat:1},'Rauhallinen liike koko matkalla.',['glute']],
  addu:['Lähentäjät',{Lähentäjät:1},'Rauhallinen liike koko matkalla, älä anna painon heilahtaa takaisin.',['lunge']],
  trap:['Olankohautus',{Epäkkäät:1,Kyynärvarret:.5},'Nosta hartiat suoraan kohti korvia, pysähdy ylhäällä. Älä pyöritä.',['rear']],
  fore:['Kyynärvarret',{Kyynärvarret:1},'Kevyt paino, liike vain ranteesta tai tiukka puristus.',[]]
};
const MUS = ['Rinta','Selkä','Epäkkäät','Alaselkä','Olkapäät','Takaolkapäät','Hauikset','Ojentajat','Kyynärvarret','Etureidet','Takareidet','Lähentäjät','Pakarat','Pohkeet','Vatsa'];
// tunnus: nimi | malli | laitteet | laji (bb tanko, db käsipaino/käsi, d1 yksi paino, m laite, c talja, bw kehonpaino, as avustus, t aika)
const EXS = `sq|Takakyykky|squat|bb,rack|bb
fsq|Etukyykky|squat|bb,rack|bb
hack|Hack-kyykky|squat|hack|m
legp|Jalkaprässi|squat|legp|m
smsq|Smith-kyykky|squat|smith|bb
gob|Maljakyykky|squat|db|d1
kbsq|Kahvakuulakyykky|squat|kb|d1
bwsq|Kehonpainokyykky|squat||bw
blun|Askelkyykky tangolla|lunge|bb|bb
dlun|Askelkyykky käsipainoilla|lunge|db|db
bss|Bulgarialainen askelkyykky|lunge|db,bench|db
step|Penkille nousu käsipainoilla|lunge|db,bench|db
bwlun|Askelkyykky kehonpainolla|lunge||bw
lege|Reiden ojennus|quad|lege|m
dl|Maastaveto|hinge|bb|bb
rdl|Romanialainen maastaveto|hinge|bb|bb
drdl|Romanialainen maastaveto käsipainoilla|hinge|db|db
smrdl|Romanialainen maastaveto Smithissä|hinge|smith|bb
kbsw|Kahvakuulaheilautus|hinge|kb|d1
cpt|Taljaveto jalkojen välistä|hinge|cable|c
slegb|Yhden jalan lantiosarana|hinge||bw
legc|Reiden koukistus istuen|ham|legc|m
llegc|Reiden koukistus maaten|ham|legc|m
ghr|Pohje-pakaranosto (GHR)|ham|back|bw
dlegc|Reiden koukistus käsipainolla|ham|db,bench|d1
slide|Liukuva reiden koukistus lattialla|ham||bw
hipt|Lantionnosto tangolla|glute|bb,bench|bb
hipm|Lantionnostolaite|glute|hip|m
dhip|Lantionnosto käsipainolla|glute|db,bench|d1
bridge|Yhden jalan lantionnosto|glute||bw
abdm|Lonkan loitonnus laitteessa|hipab|abd|m
addm|Lonkan lähennys laitteessa|addu|abd|m
bp|Penkkipunnerrus|hpush|bb,rack,bench|bb
dbp|Penkkipunnerrus käsipainoilla|hpush|db,bench|db
chp|Rintaprässi|hpush|chest|m
smbp|Penkkipunnerrus Smithissä|hpush|smith,bench|bb
floor|Lattiapunnerrus käsipainoilla|hpush|db|db
dip|Dippi|hpush|dip|bw
adip|Avustettu dippi|hpush|assist|as
push|Etunojapunnerrus|hpush||bw
ibp|Vinopenkkipunnerrus|incl|bb,rack,bench|bb
idbp|Vinopenkkipunnerrus käsipainoilla|incl|db,bench|db
smi|Vinopenkki Smithissä|incl|smith,bench|bb
dpush|Punnerrus jalat korokkeella|incl||bw
cfly|Ristikkäistalja|fly|cable|c
pec|Pec deck|fly|pec|m
dfly|Vipunosto penkillä|fly|db,bench|db
ohp|Pystypunnerrus tangolla|vpush|bb,rack|bb
shp|Olkapääprässi|vpush|shoulder|m
dshp|Pystypunnerrus käsipainoilla|vpush|db|db
smsh|Pystypunnerrus Smithissä|vpush|smith|bb
kbp|Kahvakuulapunnerrus|vpush|kb|d1
pike|Haukipunnerrus|vpush||bw
lat|Vipunosto sivulle|side|db|db
clat|Vipunosto sivulle taljassa|side|cable|c
mlat|Vipunostolaite|side|latr|m
blat|Vipunosto sivulle kuminauhalla|side|band|bw
face|Face pull|rear|cable|c
rpec|Käänteinen pec deck|rear|pec|m
rfly|Vipunosto taakse käsipainoilla|rear|db|db
bface|Kuminauhan levitys|rear|band|bw
ytw|Y-nosto päinmakuulla|rear||bw
brow|Kulmasoutu tangolla|hpull|bb|bb
crow|Alataljasoutu|hpull|row|c
mrow|Soutulaite istuen|hpull|row|m
drow|Käsipainosoutu yhdellä kädellä|hpull|db,bench|d1
ddrow|Kulmasoutu käsipainoilla|hpull|db|db
csrow|Rintatuettu käsipainosoutu|hpull|db,bench|db
carow|Soutu taljassa|hpull|cable|c
irow|Vaakaleuka|hpull|bar|bw
brw|Soutu kuminauhalla|hpull|band|bw
towel|Pyyheveto päinmakuulla|hpull||bw
pull|Leuanveto|vpull|bar|bw
chin|Leuanveto vastaotteella|vpull|bar|bw
latp|Ylätalja|vpull|lat|c
apull|Avustettu leuanveto|vpull|assist|as
sapd|Suorin käsin ylätalja|vpull|cable|c
dpo|Pullover käsipainolla|vpull|db,bench|d1
curl|Hauiskääntö tangolla|bi|bb|bb
ezc|Hauiskääntö mutkatangolla|bi|ez|bb
dcurl|Hauiskääntö käsipainoilla|bi|db|db
icurl|Hauiskääntö vinopenkillä|bi|db,bench|db
ham|Vasarakääntö|bi|db|db
ccurl|Hauiskääntö taljassa|bi|cable|c
mcurl|Hauislaite|bi|bic|m
bcurl|Hauiskääntö kuminauhalla|bi|band|bw
skull|Ranskalainen punnerrus|tri|ez,bench|bb
bskull|Ranskalainen punnerrus tangolla|tri|bb,bench|bb
tpd|Ojentajapunnerrus taljassa|tri|cable|c
otri|Ojentajat pään yli taljassa|tri|cable|c
dtri|Ojentajat pään yli käsipainolla|tri|db|d1
mtri|Ojentajalaite|tri|tri|m
diam|Kapea punnerrus|tri||bw
scalf|Pohjenousu seisten|calf|calf|m
secalf|Pohjenousu istuen|calf|calf|m
pcalf|Pohjeprässi jalkaprässissä|calf|legp|m
smcalf|Pohjenousu Smithissä|calf|smith|bb
dcalf|Pohjenousu käsipainolla|calf|db|d1
bwcalf|Yhden jalan pohjenousu|calf||bw
crm|Vatsalaite|core|abs|m
ccr|Vatsarutistus taljassa|core|cable|c
plank|Lankku|core||t
crun|Vatsarutistus|core||bw
legr|Jalkojen nosto roikkuen|core|bar|bw
dead|Dead bug|core||bw
splank|Sivulankku|core||t
wheel|Vatsapyörä|core|wheel|bw
pallof|Pallof-punnerrus|core|cable|c
twist|Venäläinen kierto|core||bw
bext|Selän ojennus|ext|back|bw
super|Selän ojennus lattialla|ext||bw
lowm|Alaselkälaite|ext|lowb|m
gm|Hyvää huomenta -liike|ext|bb,rack|bb
bird|Bird dog|ext||bw
cadd|Lonkan lähennys taljassa|addu|cable|c
sumo|Leveä kyykky käsipainolla|addu|db|d1
cope|Copenhagen-lankku|addu||t
dshr|Olankohautus käsipainoilla|trap|db|db
bshr|Olankohautus tangolla|trap|bb|bb
sshr|Olankohautus Smithissä|trap|smith|bb
wrc|Ranteen koukistus käsipainoilla|fore|db|db
cwrc|Ranteen koukistus taljassa|fore|cable|c
hang|Roikkuminen tangosta|fore|bar|t
sqz|Pyyhkeen puristus|fore||t`;
const EX = {};
EXS.split('\n').forEach(l=>{const [id,name,p,eq,k]=l.split('|');EX[id]={id,name,p,eq:eq?eq.split(','):[],k}});

// Paikka: liike|sarjat|alaraja|yläraja|kehitystapa|lepo s|huomio
// Kehitystavat: linb, lin = painoa lisää joka kerta; dbl = ensin toistot, sitten paino; g1 g2 g3 = GZCLP-tasot
const PROGS = [
{id:'koko3',name:'Koko keho 3',split:'Koko keho joka kerralla, A/B/C',days:3,min:2,max:4,lvl:0,goals:{lihas:3,voima:2,terveys:4,paino:4},own1:1,
 src:['ACSM:n vuoden 2026 suositukset','https://acsm.org/resistance-training-guidelines-update-2026/'],
 info:'Jokaisella kerralla jalat, työntö, veto, kädet, vatsa ja selkä. Viikossa käydään läpi kaikki lihasryhmät pohkeista kyynärvarsiin. Tämän sovelluksen oma ohjelma.',
 rule:'Lisää ensin toistoja. Kun kaikki sarjat ovat ylärajalla, paino nousee.',
 d:[['A','sq|3|6|10|dbl|150;bp|3|6|10|dbl|120;crow|3|8|12|dbl|120;legc|3|10|15|dbl|75;lat|3|12|15|dbl|60;dcurl|2|10|15|dbl|60;scalf|3|10|15|dbl|60;ccr|3|10|15|dbl|60;bext|3|10|15|dbl|60'],
    ['B','rdl|3|6|10|dbl|150;ohp|3|6|10|dbl|120;latp|3|8|12|dbl|120;legp|3|10|15|dbl|90;face|3|12|20|dbl|60;tpd|3|10|15|dbl|60;addm|3|10|15|dbl|60;bext|3|10|15|dbl|60'],
    ['C','dlun|3|8|12|dbl|120;idbp|3|8|12|dbl|120;drow|3|8|12|dbl|90;hipt|3|8|12|dbl|90;secalf|3|12|20|dbl|60;dshr|3|10|15|dbl|60;wrc|2|12|20|dbl|45;legr|3|8|15|dbl|60']]},
{id:'kone2',name:'Laitealoitus',split:'Koko keho, A/B',days:2,min:2,max:3,lvl:0,goals:{terveys:3,lihas:1,voima:0,paino:2},
 src:['StrengthLog: Beginner Machine Program','https://www.strengthlog.com/beginner-machine-program/'],
 info:'Laiteliikkeitä 10 toiston sarjoilla. Helpoin tapa aloittaa, kun tekniikka ja salin laitteet ovat vielä uusia.',
 rule:'Kun jokainen sarja menee 10 toistoon, painoa lisätään pienin askel.',
 d:[['A','legp|3|10|10|dbl|120;lege|2|10|10|dbl|90;chp|3|10|10|dbl|120;mrow|3|10|10|dbl|120;crm|3|10|10|dbl|60'],
    ['B','legp|3|10|10|dbl|120;legc|2|10|10|dbl|90;shp|3|10|10|dbl|120;latp|3|10|10|dbl|120;bext|3|10|10|dbl|60']]},
{id:'bbr3',name:'Perusvoima 3×5',split:'Koko keho, A/B',days:3,min:3,max:3,lvl:0,goals:{voima:3,terveys:2,lihas:1,paino:1},
 src:['r/Fitness Basic Beginner Routine','https://thefitness.wiki/routines/r-fitness-basic-beginner-routine/'],
 info:'Kolme isoa liikettä kerralla ja muutama täydentävä. Viimeisessä sarjassa tehdään niin monta puhdasta toistoa kuin pystyy, 1–2 toistoa varastoon jättäen. Tekijöiden mukaan ohjelmaa kannattaa jatkaa enintään kolme kuukautta.',
 rule:'Painoa lisätään joka kerta. Yli 10 toistoa viimeisessä sarjassa tuplaa lisäyksen. Alle 15 toistoa yhteensä pudottaa painoa 10 %.',
 d:[['A','brow|3|5|5|linb|180;bp|3|5|5|linb|180;sq|3|5|5|linb|180;bext|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan;ccr|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],['B','chin|3|5|5|linb|180;ohp|3|5|5|linb|180;dl|3|5|5|linb|180;legr|3|8|15|dbl|60|Lisätty alkuperäiseen ohjelmaan']]},
{id:'kasi3',name:'Käsipaino-ohjelma',split:'Koko keho, A/B',days:3,min:2,max:3,lvl:0,goals:{terveys:3,lihas:1,voima:1,paino:2},
 src:['Dumbbell Stopgap (r/Fitness)','https://thefitness.wiki/reddit-archive/dumbbell-stopgap/'],
 info:'Koko keho pelkillä käsipainoilla. Toimii kotona ja pienellä salilla. Tekijän mukaan tämä on väliaikainen ratkaisu, kunnes käytössä on enemmän välineitä.',
 rule:'Jokaisessa sarjassa enintään 10 toistoa. Kun 3×10 täyttyy, paino nousee. Kolme samanlaista kertaa pudottaa painoa kaksi askelta.',
 d:[['A','bss|3|1|10|dbl|60;floor|3|1|10|dbl|60;drdl|3|1|10|dbl|60;plank|3|20|60|dbl|60'],['B','bss|3|1|10|dbl|60;dshp|3|1|10|dbl|60;ddrow|3|1|10|dbl|60;plank|3|20|60|dbl|60;super|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan']]},
{id:'gzclp',name:'GZCLP',split:'Koko keho, neljä treeniä kierrossa',days:3,min:3,max:4,lvl:1,goals:{voima:3,lihas:2,terveys:1,paino:1},
 src:['GZCLP (Cody Lefever), r/Fitness Wiki','https://thefitness.wiki/routines/gzclp/'],
 info:'Jokaisessa treenissä yksi raskas, yksi keskiraskas ja yksi kevyt liike sekä täydentävät liikkeet. Sopii, kun 3×5 alkaa jumittaa.',
 rule:'Kun toistot jäävät vajaaksi, sovellus siirtää liikkeen seuraavaan vaiheeseen: 5×3, 6×2, 10×1 tai 3×10, 3×8, 3×6.',
 d:[['1 Kyykky','sq|5|3|3|g1|240;bp|3|10|10|g2|150;latp|3|15|15|g3|75;ccr|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],['2 Pystypunnerrus','ohp|5|3|3|g1|240;dl|3|10|10|g2|150;drow|3|15|15|g3|75;legr|3|8|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],
    ['3 Penkki','bp|5|3|3|g1|240;sq|3|10|10|g2|150;latp|3|15|15|g3|75;bext|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],['4 Maastaveto','dl|5|3|3|g1|240;ohp|3|10|10|g2|150;drow|3|15|15|g3|75;plank|3|20|60|dbl|60|Lisätty alkuperäiseen ohjelmaan']]},
{id:'phul',name:'PHUL',split:'Ylä- ja alakroppa',days:4,min:4,max:4,lvl:1,goals:{lihas:3,voima:3,terveys:1,paino:2},
 src:['PHUL, Muscle & Strength','https://www.muscleandstrength.com/workouts/phul-workout'],
 info:'Kaksi voimapäivää ja kaksi lihaskasvupäivää. Jokainen lihasryhmä tulee kahdesti viikossa. Alkuperäisessä on 3–4 sarjaa, tässä aloitetaan pääosin kolmesta.',
 rule:'Lisää ensin toistoja. Kun kaikki sarjat ovat ylärajalla, paino nousee.',
 d:[['Yläkroppa, voima','bp|3|3|5|dbl|180;idbp|3|6|10|dbl|120;brow|3|3|5|dbl|180;latp|3|6|10|dbl|120;ohp|2|5|8|dbl|120;curl|2|6|10|dbl|90;skull|2|6|10|dbl|90'],
    ['Alakroppa, voima','sq|3|3|5|dbl|180;dl|3|3|5|dbl|180;legp|3|10|15|dbl|120;legc|3|6|10|dbl|90;scalf|4|6|10|dbl|60;ccr|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],
    ['Yläkroppa, lihaskasvu','ibp|3|8|12|dbl|120;dfly|3|8|12|dbl|75;crow|3|8|12|dbl|90;drow|3|8|12|dbl|90;lat|3|8|12|dbl|60;icurl|3|8|12|dbl|60;tpd|3|8|12|dbl|60;legr|3|8|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],
    ['Alakroppa, lihaskasvu','fsq|3|8|12|dbl|120;blun|3|8|12|dbl|120;lege|3|10|15|dbl|75;legc|3|10|15|dbl|75;secalf|3|8|12|dbl|60;pcalf|3|8|12|dbl|60;bext|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan']]},
{id:'pplul',name:'PPLUL',split:'Työntö, veto, jalat, ylä, ala',days:5,min:5,max:5,lvl:1,goals:{lihas:3,voima:1,terveys:1,paino:2},
 src:['Hevy: PPLUL Split','https://www.hevyapp.com/pplul-split/'],
 info:'Viiden päivän jako, jossa jokainen lihasryhmä tulee noin kahdesti viikossa ilman kuudetta salipäivää.',
 rule:'Lisää ensin toistoja. Kun kaikki sarjat ovat ylärajalla, paino nousee ja aloitat alarajalta.',
 d:[['Työntö','bp|3|6|10|dbl|150;dshp|3|10|12|dbl|120;cfly|3|12|15|dbl|75;dtri|3|12|15|dbl|75;tpd|3|12|15|dbl|75;legr|3|8|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],
    ['Veto','brow|3|6|10|dbl|150;latp|3|8|12|dbl|120;dcurl|3|12|15|dbl|75;ham|3|12|15|dbl|75;face|3|15|25|dbl|60;bext|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],
    ['Jalat','sq|3|6|10|dbl|180;ghr|3|8|12|dbl|120;dlun|3|10|15|dbl|90;llegc|3|12|15|dbl|75;smcalf|3|8|12|dbl|60'],
    ['Yläkroppa','pull|3|5|10|dbl|150;idbp|3|8|10|dbl|120;sapd|3|10|15|dbl|75;shp|3|10|12|dbl|90;push|2|12|20|dbl|75'],
    ['Alakroppa','legp|3|8|12|dbl|150;rdl|3|8|10|dbl|150;lege|3|12|15|dbl|75;secalf|4|12|20|dbl|60;ccr|4|12|15|dbl|60']]},
{id:'ppl6',name:'Työntö, veto, jalat',split:'PPL kahdesti viikossa',days:6,min:6,max:6,lvl:1,goals:{lihas:3,voima:2,terveys:0,paino:1},
 src:['Metallicadpa PPL (r/Fitness)','https://thefitness.wiki/reddit-archive/a-linear-progression-based-ppl-program-for-beginners/'],
 info:'Kuusi salipäivää ja paljon sarjoja. Joka treeni alkaa raskaalla perusliikkeellä. Vaatii hyvää palautumista ja säännöllistä arkea.',
 rule:'Pääliikkeessä painoa lisätään joka kerta, muissa kun sarjat ovat ylärajalla. Kolme epäonnistunutta kertaa pudottaa 10 %.',
 d:[['Veto A','dl|2|5|5|lin|210;latp|3|8|12|dbl|120;crow|3|8|12|dbl|120;face|5|15|20|dbl|60;ham|4|8|12|dbl|75;dcurl|4|8|12|dbl|75'],
    ['Työntö A','bp|5|5|5|lin|210;ohp|3|8|12|dbl|120;idbp|3|8|12|dbl|120;tpd|3|8|12|dbl|60|Supersarja vipunoston kanssa;lat|3|15|20|dbl|60;otri|3|8|12|dbl|60|Supersarja vipunoston kanssa;lat|3|15|20|dbl|60'],
    ['Jalat A','sq|3|5|5|lin|210;rdl|3|8|12|dbl|120;legp|3|8|12|dbl|120;llegc|3|8|12|dbl|90;scalf|5|8|12|dbl|60;ccr|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],
    ['Veto B','brow|5|5|5|lin|210;latp|3|8|12|dbl|120;crow|3|8|12|dbl|120;face|5|15|20|dbl|60;ham|4|8|12|dbl|75;dcurl|4|8|12|dbl|75;bext|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],
    ['Työntö B','ohp|5|5|5|lin|210;bp|3|8|12|dbl|120;idbp|3|8|12|dbl|120;tpd|3|8|12|dbl|60|Supersarja vipunoston kanssa;lat|3|15|20|dbl|60;otri|3|8|12|dbl|60|Supersarja vipunoston kanssa;lat|3|15|20|dbl|60;legr|3|8|15|dbl|60|Lisätty alkuperäiseen ohjelmaan'],
    ['Jalat B','sq|3|5|5|lin|210;rdl|3|8|12|dbl|120;legp|3|8|12|dbl|120;llegc|3|8|12|dbl|90;scalf|5|8|12|dbl|60;ccr|3|10|15|dbl|60|Lisätty alkuperäiseen ohjelmaan']]}
];
PROGS.forEach(p=>p.d=p.d.map(([n,s])=>({n,x:s.split(';').map(q=>{const [e,a,lo,hi,sch,r,nt]=q.split('|');return{e,s:+a,lo:+lo,hi:+hi,sch,r:+r,nt:nt||''}})})));
const GOALS = {
  lihas:['Lihaskasvu','Noin 10 sarjaa viikossa lihasryhmää kohden.'],
  voima:['Voima','Raskaat perusliikkeet, pienet toistomäärät.'],
  terveys:['Yleiskunto','Koko keho vähintään kahdesti viikossa.'],
  paino:['Painonpudotus','Salilla säilytetään lihasta, ruokavalio laskee painoa.']
};
const LVL = ['Alle puoli vuotta','Puolesta vuodesta kahteen','Yli kaksi vuotta'];

/* Koko kehon täydennys: lisää liikkeen jokaiselle lihasryhmälle, joka jää alle viikon vähimmäismäärän. */
const FILL={Rinta:'chp',Selkä:'crow',Epäkkäät:'dshr',Alaselkä:'bext',Olkapäät:'lat',Takaolkapäät:'face',Hauikset:'dcurl',Ojentajat:'tpd',Kyynärvarret:'wrc',Etureidet:'lege',Takareidet:'legc',Lähentäjät:'addm',Pakarat:'hipm',Pohkeet:'scalf',Vatsa:'ccr'};
const LOWER=['Etureidet','Takareidet','Lähentäjät','Pakarat','Pohkeet'];
const minSets=m=>['Kyynärvarret','Lähentäjät','Epäkkäät'].includes(m)?2:4;
function weekSets(days,perWeek,patOf){
  const o=Object.fromEntries(MUS.map(m=>[m,0]));
  days.forEach(d=>d.x.forEach(s=>{for(const [m,v] of Object.entries(PAT[patOf(s.e)]?.[1]||{}))o[m]+=v*s.s*perWeek/days.length}));
  return o;
}
const gaps=(days,perWeek,patOf)=>{const w=weekSets(days,perWeek,patOf);return MUS.filter(m=>w[m]<minSets(m)-.01)};
const FILL_DB={...FILL,Rinta:'floor',Selkä:'ddrow',Alaselkä:'super',Takaolkapäät:'rfly',Ojentajat:'dtri',Etureidet:'dlun',Takareidet:'drdl',Lähentäjät:'sumo',Pakarat:'dhip',Pohkeet:'dcalf',Vatsa:'crun'};
function fillBody(days,perWeek,patOf,nt='',F=FILL){
  for(let k=0;k<30;k++){
    const g=gaps(days,perWeek,patOf)[0];if(!g)break;
    const low=LOWER.includes(g),e=F[g];
    const fit=d=>d.x.some(s=>LOWER.includes(Object.keys(PAT[patOf(s.e)]?.[1]||{})[0])===low)?0:100;
    const c=days.map((d,i)=>[fit(d)+d.x.filter(s=>s.e===e).length*50+d.x.reduce((a,s)=>a+s.s,0),i]).sort((a,b)=>a[0]-b[0])[0][1];
    days[c].x.push({e,s:3,lo:10,hi:15,sch:'dbl',r:60,nt});
  }
  return days;
}
PROGS.forEach(p=>fillBody(p.d,p.min,id=>EX[id].p,'Lisätty alkuperäiseen ohjelmaan',p.id==='kasi3'?FILL_DB:FILL));
