'use strict';
{
const $=i=>document.getElementById(i), clone=o=>JSON.parse(JSON.stringify(o));
const h=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=s=>{const n=parseFloat(String(s).replace('−','-').replace(',','.').replace(/\s/g,''));return isFinite(n)?n:null};
const f=(n,d=2)=>n==null?'–':(+n).toLocaleString('fi-FI',{maximumFractionDigits:d});
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const dstr=(t,o)=>new Date(t).toLocaleDateString('fi-FI',o||{weekday:'short',day:'numeric',month:'numeric'});
const day0=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d};
const monday=t=>{const d=day0(t);d.setDate(d.getDate()-(d.getDay()+6)%7);return d};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};

/* ---------- Tallennus: selain heti, tietokanta perässä ---------- */
/* Sama koodi toimii Claudessa ja itsenäisenä selainsovelluksena (OWN), jossa tiedot ovat vain laitteessa. */
const OWN=!!document.querySelector('link[rel=manifest]');
const LS='kuntosali1';
let S={uid:null,docs:{},dirty:{},blank:false};
try{const x=JSON.parse(localStorage.getItem(LS));if(x&&x.docs)S=x}catch(e){}
let col=null,synced=false,busy=false,state='wait',tm=0,seq=Date.now(),loaded=!!S.docs.profile;
const keep=()=>{try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){if(OWN)setTimeout(()=>toast('Tallennus ei onnistunut. Puhelimen selaimessa ei ole tilaa.'))}};
function put(id,doc){
  if(doc)S.docs[id]=doc;else delete S.docs[id];
  if(id==='profile'&&!synced&&!S.uid)S.blank=true;
  S.dirty[id]=++seq;keep();soon(id==='active'?1500:300);paintState();
}
let due=0;const soon=ms=>{const t=Date.now()+ms;if(due>Date.now()&&due<=t)return;clearTimeout(tm);due=t;tm=setTimeout(flush,ms)};
async function flush(){
  if(!col||!synced||busy)return;
  busy=true;let bad=false;
  for(const id of Object.keys(S.dirty)){
    const v=S.dirty[id];
    try{const d=S.docs[id];if(d)await col.doc(id).set(clone(d));else await col.doc(id).delete();
      if(S.dirty[id]===v)delete S.dirty[id];state='ok'}
    catch(e){bad=true;state='err'}
  }
  busy=false;keep();paintState();
  if(Object.keys(S.dirty).length){clearTimeout(tm);due=0;soon(bad?20000:500)}
}
function onSnap(q){
  const cache=q.metadata&&q.metadata.fromCache,seen={};let ch=false;
  if(cache&&!loaded&&!q.docs.length)return;
  if(!cache&&!synced&&S.blank&&q.docs.some(d=>d.id==='profile'))delete S.dirty.profile;
  if(cache&&!synced&&S.blank)return;
  q.docs.forEach(d=>{seen[d.id]=1;if(S.dirty[d.id])return;const x=d.data();
    if(JSON.stringify(x)!==JSON.stringify(S.docs[d.id])){S.docs[d.id]=clone(x);ch=true}});
  if(!cache){
    for(const id of Object.keys(S.docs))if(!seen[id]&&!S.dirty[id]){delete S.docs[id];ch=true}
    synced=true;S.blank=false;if(state!=='err')state='ok';flush();
  }
  const first=!loaded;loaded=true;keep();paintState();
  const ae=document.activeElement;
  if(first||(ch&&!$('sh').open&&!(ae&&ae.tagName==='INPUT')))render();
}
async function boot(){
  setTimeout(()=>{if(!loaded){loaded=true;render()}},10000);
  if(loaded)render();
  if(OWN){
    dl={async save({filename,data}){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([data]));a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}};
    S.dirty={};navigator.storage?.persist?.().catch(()=>{});
    addEventListener('storage',e=>{if(e.key!==LS||!e.newValue)return;try{S=JSON.parse(e.newValue)}catch(_){return}seq++;if(!$('sh').open&&document.activeElement?.tagName!=='INPUT')render()});
  }
  const c=OWN?null:window.claude;
  if(!c||!c.use){state='local';loaded=true;render();return}
  c.use('sample').then(async s=>{if(!s)return;const l=await s.limits().catch(()=>null);est={img:!!l?.images,run:(p,o)=>s.json(p,o)};if(loaded&&P()&&!inS&&!$('sh').open)keepY()}).catch(()=>{});
  c.use('downloads').then(d=>{dl=d}).catch(()=>{});
  try{
    const [db,user]=await Promise.all([c.use('db'),c.use('user')]);
    const id=db&&user?await user.id():null;
    if(!id){state='local';if(!loaded)loaded=true;render();return}
    if(S.uid&&S.uid!==id){S={uid:id,docs:{},dirty:{},blank:false};loaded=false}
    if(S.uid!==id){S.uid=id}
    keep();col=db.collection('data/users/'+id);
    col.onSnapshot(onSnap,()=>{state='err';if(!loaded)loaded=true;render()});
  }catch(e){state='local';loaded=true;render()}
}
let dl=null,est=null; // est: aterian arvio Claudella, vain Claudessa toimivassa versiossa
const stText=()=>OWN?'Tallennettu tähän puhelimeen':state==='local'?'Tallennus vain tähän selaimeen':state==='err'?'Ei yhteyttä. Tiedot ovat tässä puhelimessa ja lähetetään myöhemmin.':state==='wait'?'Yhdistetään…':Object.keys(S.dirty).length?'Tallennetaan…':'Tallennettu tilillesi';
const paintState=()=>{const e=$('st');if(e)e.textContent=stText()};

/* ---------- Varmuuskopio ---------- */
const backup=()=>{const d=clone(S.docs);delete d.face;if(d.active?.editId)delete d.active;return JSON.stringify({app:'kuntosaliohjelma',v:1,at:Date.now(),docs:d})};
/** Tarkistaa kopion. Palauttaa asiakirjat tai null. Merkit <>" poistetaan, jotta kopio ei voi sisältää sivun koodia. */
function readBackup(t){
  try{
    const b=JSON.parse(String(t).trim(),(k,v)=>typeof v==='string'?v.replace(/[<>"]/g,''):v),o={};
    if(b?.app!=='kuntosaliohjelma'||b.v!==1||!b.docs)return null;
    const ses=w=>w&&isFinite(w.start)&&typeof w.dayName==='string'&&Array.isArray(w.ex)&&w.ex.every(x=>typeof x?.e==='string'&&Array.isArray(x.sets))&&(w.q===undefined||Array.isArray(w.q)&&w.q.every(x=>Array.isArray(x)&&typeof x[0]==='string'&&Number.isFinite(x[1])));
    for(const [k,d] of Object.entries(b.docs)){if(/^w_\w+$/.test(k)?ses(d)&&isFinite(d.end):/^r_\d{8}$/.test(k)?Array.isArray(d?.l)&&d.l.every(x=>typeof x?.n==='string'&&Number.isFinite(x.g)&&MEALS[x.m]&&Array.isArray(x.b)&&x.b.length===4&&x.b.every(Number.isFinite)):k==='active'&&ses(d))o[k]=d}
    for(const k in o)if(o[k].hw!==undefined){const w=cleanHw(o[k].hw);if(w)o[k].hw=w;else delete o[k].hw}
    const p=b.docs.profile;if(!p||!GOALS[p.goal]||!Array.isArray(p.equip)||typeof p.prog!=='string'||!isFinite(p.days))return null;
    for(const k in o)if(k.startsWith('r_')&&!Number.isFinite(o[k].g))delete o[k].g;
    p.bwlog=(Array.isArray(p.bwlog)?p.bwlog:[]).map(cleanBody).filter(Boolean);
    if(p.foods)p.foods=(Array.isArray(p.foods)?p.foods:[]).filter(x=>typeof x?.n==='string'&&Array.isArray(x.b)&&x.b.length===4&&x.b.every(Number.isFinite));
    if(p.nut&&!['k','p','c','f'].every(i=>Number.isFinite(p.nut[i])))delete p.nut;
    o.profile=p;return o;
  }catch(e){return null}
}
const saved=()=>{try{localStorage.setItem(LS+'b',JSON.stringify({t:Date.now(),n:works().length}))}catch(e){}};
const lastB=()=>{try{return JSON.parse(localStorage.getItem(LS+'b'))}catch(e){return null}};
/** Muistutus, kun edellisen kopion jälkeen on tehty kahdeksan treeniä. */
const bkNote=()=>OWN&&works().length-(lastB()?.n||0)>=8?'<section><h2>Ota varmuuskopio</h2><p>Kirjauksesi ovat vain tässä puhelimessa. Tallenna niistä kopio, niin ne eivät katoa puhelimen mukana.</p><button class="p w" data-a="bkFile">Lataa varmuuskopio</button></section>':'';

/* ---------- Asennus puhelimeen (vain itsenäinen versio) ---------- */
let inst=null;const APPLE=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const installed=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
if(OWN){
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;if(!$('sh').open&&!inS)keepY()});
  addEventListener('appinstalled',()=>{inst=null;toast('Sovellus asennettu')});
}
const instBox=()=>!OWN||installed()?'':`<section><h2>Asenna puhelimeen</h2>${inst?'<p>Saat kuvakkeen aloitusnäytölle, ja sovellus toimii myös ilman nettiä.</p><button class="p w" data-a="inst">Asenna</button>':APPLE?'<p>Avaa tämä sivu Safarissa, paina <b>Jaa</b>-painiketta ja valitse <b>Lisää Koti-valikkoon</b>. Asenna ennen kuin aloitat kirjaamisen, sillä asennetulla sovelluksella on oma tallennustila.</p>':'<p>Avaa Chromen valikko <b>⋮</b> ja valitse <b>Lisää aloitusnäytölle</b> tai <b>Asenna sovellus</b>. Sen jälkeen sovellus toimii myös ilman nettiä.</p>'}</section>`;

/* ---------- Tiedot ---------- */
const P=()=>S.docs.profile;
const setP=fn=>{const p=clone(P());fn(p);put('profile',p)};
let wc=null,wk='';
const works=()=>{const a=Object.keys(S.docs).filter(i=>i.startsWith('w_'));const k=seq+'|'+a.length+'|'+(a.length?a.map(i=>S.docs[i].start+':'+(S.docs[i].at||0)).join():'');
  if(k!==wk){wk=k;wc=a.map(i=>({id:i,...S.docs[i]})).sort((x,y)=>y.start-x.start)}return wc};
const ex=id=>EX[id]||((P()||{}).custom||[]).find(c=>c.id===id)||{id,name:'Poistettu liike',p:'core',eq:[],k:'m'};
const allEx=()=>[...Object.values(EX),...(P().custom||[])];
const has=(e,p=P())=>!(p.noex||[]).includes(e.id)&&e.eq.every(q=>p.equip.includes(q));
const progs=()=>[...PROGS,...(P().own||[])];
const progOf=id=>progs().find(p=>p.id===id)||PROGS[0];
const daysOf=id=>(P().edits||{})[id]||progOf(id).d;
function alts(e,p=P()){
  const pats=[e.p,...(PAT[e.p]?.[3]||[])],w=x=>['bw','t'].includes(x.k)?2:x.k===e.k?0:1;
  return [...Object.values(EX),...(p.custom||[])].filter(x=>x.id!==e.id&&pats.includes(x.p)&&has(x,p))
    .map((x,i)=>[x,pats.indexOf(x.p)*10+w(x)*3+i/1000]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]);
}
function resolve(day,p=P()){ // päivän liikkeet salin laitteilla
  const used=new Set(day.x.filter(s=>has(ex(s.e),p)).map(s=>s.e)),map={};
  return day.x.map((s,i)=>{const o=ex(s.e);
    if(has(o,p))return{...s,i};
    let a=map[s.e];
    if(!a){const l=alts(o,p);a=l.find(x=>!used.has(x.id))||l[0];if(a){used.add(a.id);map[s.e]=a}}
    if(!a)return{...s,i,miss:true};
    const r={...s,i,e:a.id,from:s.e};
    if(a.k==='t'&&o.k!=='t')Object.assign(r,{lo:20,hi:60,sch:'dbl'});
    if(o.k==='t'&&a.k!=='t')Object.assign(r,{lo:10,hi:15,sch:'dbl'});
    if(a.k==='bw'&&o.k!=='bw'&&s.sch!=='dbl')Object.assign(r,{lo:Math.max(5,s.lo),hi:Math.max(12,s.hi),sch:'dbl'});
    return r});
}
const nextDay=()=>{const p=P(),n=daysOf(p.prog).length,l=works().find(w=>w.prog===p.prog);return n?(l?(l.day+1)%n:0):0};

/* ---------- Kehitys ja painoehdotukset ---------- */
const amr=s=>['lin','linb','g1','g3'].includes(s);
const step=e=>{const s=(P().steps||{});return({bb:s.bb??2.5,db:s.db??2,d1:s.db??2,m:s.m??5,c:s.c??2.5,bw:s.bb??2.5,as:s.m??5,t:0})[e.k]??2.5};
const rnd=(k,e)=>{const s=step(e)||1;return Math.max(e.k==='bb'?Math.min(P().bar??20,k):0,Math.round(k/s)*s)};
const e1=(k,r)=>r===1?k:k*(1+Math.min(r,15)/30);
const byReps=e=>['bw','as','t'].includes(e.k);
const met=(e,sets)=>{let b=null;sets.forEach(s=>{if(!s.d)return;const v=byReps(e)?s.r:(s.k>0?e1(s.k,s.r):null);if(v!=null&&(b==null||v>b))b=v});return b};
const unit=e=>e.k==='t'?'s':byReps(e)?'toistoa':'kg';
const hist=id=>works().flatMap(w=>w.ex.filter(x=>x.e===id&&x.sets.some(s=>s.d)).map(x=>({...x,w})));
const best=(id,skip)=>{let b=null;hist(id).forEach(x=>{if(x.w.id===skip)return;const v=met(ex(id),x.sets);if(v!=null&&(b==null||v>b))b=v});return b};
const key=s=>[s.sch,s.lo0??s.lo,s.hi0??s.hi].join('|');
const G1=[[5,3],[6,2],[10,1]],G2=[[3,10],[3,8],[3,6]];
function suggest(s){
  const e=ex(s.e),st=step(e),all=hist(s.e),same=all.filter(x=>x.key===key(s)),l=same[0],sg=e.k==='as'?-1:1;
  const T={k:null,s:s.s,lo:s.lo,hi:s.hi,stage:0,why:''},g=s.sch==='g1'?G1:s.sch==='g2'?G2:null;
  const add=n=>Math.max(0,l0+sg*n);let l0=0;
  if(e.k==='t'){T.why=l?'Viimeksi '+l.sets.filter(x=>x.d).map(x=>x.r).join(', ')+' s. Yritä pidempään.':'Pidä asento niin kauan kuin se pysyy hyvänä.';return T}
  if(!l){
    const b=byReps(e)?null:best(s.e);
    if(e.k==='bw'){T.k=0;T.why='Ensimmäinen kerta: tee kehonpainolla.'}
    else if(b){T.k=rnd(b/(1+(s.hi+2)/30),e);T.why='Arvio aiempien treeniesi perusteella.'}
    else T.why=e.k==='as'?'Ensimmäinen kerta: valitse avustus, jolla jää 2–3 toistoa varaa.':'Ensimmäinen kerta: valitse paino, jolla jää 2–3 toistoa varaa.';
    return T}
  const d=l.sets.filter(x=>x.d),tot=d.reduce((a,x)=>a+x.r,0),ls=d[d.length-1];
  l0=d.reduce((a,x)=>sg>0?Math.max(a,x.k||0):Math.min(a,x.k||0),sg>0?0:1e9);T.k=l0;
  const up=n=>{T.k=add(n);T.why='Viimeksi kaikki toistot onnistuivat, joten '+(e.k==='as'?'avustus kevenee.':'paino nousee.')};
  const down=()=>{T.k=sg>0?Math.max(0,Math.min(rnd(l0*.9,e),l0-st)):l0+st;T.why='Jumitti, joten kevennetään noin 10 % ja noustaan uudelleen.'};
  const big=['squat','hinge'].includes(e.p)&&e.k==='bb';
  if(g){
    T.stage=l.stage||0;const need=g[T.stage][0]*g[T.stage][1];
    if(d.length<g[T.stage][0]&&tot<need&&d.every(x=>x.r>=g[T.stage][1]))T.why='Viimeksi jäi kesken, sama paino uudelleen.';
    else if(tot>=need)up(Math.max(st,big?5:2.5));
    else if(T.stage<2){T.stage++;T.why='Toistot jäivät vajaaksi: sama paino, uusi sarjamalli.'}
    else{T.stage=0;
      if(s.sch==='g1'){T.k=rnd(best(s.e)/(1+5/30)*.85,e);T.why='Uusi kierros: 85 % arvioidusta viiden toiston maksimista.'}
      else{const z=same.find(x=>!x.stage);T.k=rnd((z?Math.max(...z.sets.filter(x=>x.d).map(x=>x.k||0)):l0*.85)+7.5,e);T.why='Uusi kierros 3×10-sarjoilla.'}}
    [T.s,T.lo]=g[T.stage];T.hi=T.lo;return T}
  if(s.sch==='g3'){if(ls.r>=25)up(st);else T.why='Sama paino, kunnes viimeisessä sarjassa menee 25 toistoa.';return T}
  if(d.length<s.s){T.why='Viimeksi jäi kesken, sama paino uudelleen.';return T}
  if(amr(s.sch)){
    const ok=x=>{const q=x.sets.filter(y=>y.d);return s.sch==='linb'?q.reduce((a,y)=>a+y.r,0)>=s.s*s.lo:q.every(y=>y.r>=s.lo)};
    const inc=Math.max(st,s.sch==='lin'&&s.e==='dl'?5:2.5);
    if(ok(l))up(s.sch==='linb'&&ls.r>10?2*inc:inc);
    else if(s.sch==='linb'||(same.length>2&&same.slice(0,3).every(x=>!ok(x))))down();
    else T.why='Toistot jäivät vajaaksi, sama paino uudelleen.';
    return T}
  if(d.every(x=>x.r>=s.hi)){up(st);return T}
  const t3=same.slice(0,3).map(x=>x.sets.filter(y=>y.d));
  if(t3.length===3&&l0>0&&t3.every(q=>Math.max(...q.map(y=>y.k||0))===l0)&&t3[0].reduce((a,y)=>a+y.r,0)<=t3[2].reduce((a,y)=>a+y.r,0)){T.k=Math.max(0,l0-sg*2*st);T.why='Kolme samanlaista kertaa: kaksi askelta kevyemmäksi.';return T}
  T.why=`Viimeksi ${d.map(x=>x.r).join(', ')}. Lisää toistoja ennen painoa.`;return T;
}
const tgt=t=>`${t.s} × ${t.lo===1&&t.hi>1?'enint. '+t.hi:t.lo===t.hi?t.lo:t.lo+'–'+t.hi}`;
const tg2=(s,t)=>tgt(t)+(amr(s.sch)?'+':'')+(ex(s.e).k==='t'?' s':'');
const kgL=(e,k)=>k==null?'–':e.k==='t'?'':e.k==='bw'?(k?'+'+f(k)+' kg':'oma paino'):e.k==='as'?'avustus '+f(k)+' kg':f(k)+' kg'+(e.k==='db'?' / käsi':'');
/** Kerran raskain paino, avustetuissa pienin avustus. */
const topK=(e,sets)=>{const l=sets.filter(x=>x.d&&x.k!=null).map(x=>x.k);return l.length?Math[e.k==='as'?'min':'max'](...l):null};
const setsT=(e,sets)=>sets.filter(x=>x.d).map(x=>e.k==='t'?x.r+' s':byReps(e)&&!x.k?x.r:f(x.k)+'×'+x.r).join(', ');
/** Ehdotuksen ero edelliseen kertaan kiloina, kun liike on tehty samalla sarjamallilla. */
const jump=(s,t)=>{const e=ex(s.e),l=hist(s.e).find(x=>x.key===key(s)),k=l&&topK(e,l.sets);return t.k==null||k==null||!step(e)?0:t.k-k};
const chip=(e,d)=>!d?'':`<span class="chip ${(e.k==='as')===(d<0)?'up':''}">${d>0?'+':'−'}${f(Math.abs(d))} kg</span>`;
function sets7(xs,mult=1){const m={};MUS.forEach(k=>m[k]=0);xs.forEach(([id,n])=>{for(const [k,v] of Object.entries(PAT[ex(id).p]?.[1]||{}))m[k]+=v*n*mult});return m}
const heat=m=>Object.fromEntries(MUS.map(k=>[k,Math.min(1,m[k]/12)]));
const figs=m=>`<div class="figs"><figure>${body('front',heat(m))}<figcaption>Edestä</figcaption></figure><figure>${body('back',heat(m))}<figcaption>Takaa</figcaption></figure></div>`;
const bars=m=>MUS.map(k=>`<div class="bar"><span>${k}</span><div><i style="width:${Math.min(100,m[k]/15*100)}%"></i><u></u></div><span>${f(m[k],1)}</span></div>`).join('')+'<p class="m">Sarjoja viikossa. Pystyviiva on 10 sarjaa, ACSM:n vuoden 2026 suositus lihaskasvuun. Kun lihas auttaa toisen lihaksen liikkeessä, sarja lasketaan puolikkaana.</p>';
const mins=xs=>Math.round((xs.reduce((a,s)=>a+s.s*(40+s.r),0)/60+5)/5)*5;

/* ---------- Kuvat ---------- */
const PL=[[25,'#d5261e',26,134],[20,'#1a5fd0',23,134],[15,'#ffc800',20,120],[10,'#17914a',17,102],[5,'#fff',13,78],[2.5,'#d5261e',10,62],[1.25,'#c9c9c5',8,50]];
const plates=k=>{let r=(k-(P()?.bar??20))/2;const o=[];for(const p of PL)while(r>=p[0]-.001){o.push(p);r-=p[0]}return{o,r}};
const plTxt=k=>{const bar=P().bar??20,{o,r}=plates(k);if(k<bar)return'Kevyempi kuin tanko ('+f(bar)+' kg)';if(k===bar)return'Pelkkä tanko';return'Yhdelle puolelle '+o.map(p=>f(p[0])).join(' + ')+(r>.01?' (jää '+f(r)+' kg vajaaksi)':'')};
function pic(e,k){
  const st='stroke="#00000040" stroke-width="1"';let b='';
  if(e.k==='bb'){
    let x=118;const {o}=plates(k??0);
    b=`<rect x="-5" y="71" width="110" height="10" fill="#d9d9d5" ${st}/><rect x="100" y="60" width="13" height="32" rx="2" fill="#a9a9a5" ${st}/><rect x="113" y="67" width="${Math.max(200,o.reduce((a,p)=>a+p[2]+1,0)+40)}" height="18" rx="2" fill="#eeeeea" ${st}/>`;
    o.slice(0,10).forEach(p=>{b+=`<rect x="${x}" y="${76-p[3]/2}" width="${p[2]}" height="${p[3]}" rx="4" fill="${p[1]}" ${st}/><rect x="${x+3.5}" y="${76-p[3]/2+7}" width="3" height="${p[3]-14}" rx="1.5" fill="#fff" opacity=".45"/>`;
      if(p[2]>15)b+=`<text transform="translate(${x+p[2]/2+3},${76}) rotate(-90)" text-anchor="middle" dy="2" font-size="14" font-weight="700" fill="${p[0]===15?'#151515':'#fff'}">${p[0]}</text>`;x+=p[2]+1});
    b+=`<rect x="${x+2}" y="62" width="9" height="28" rx="2" fill="#c9b3a8"/>`;
  }else if(e.k==='db'||e.k==='d1'){
    const z=Math.min(1,.55+(k||8)/70),H=112*z,W=54*z;
    b=`<rect x="110" y="66" width="140" height="20" rx="8" fill="#d9d9d5" ${st}/>`+[0,1].map(i=>{const X=i?236:124-W;return`<path d="M${X} ${76-H/2+14}l12-14h${W-24}l12 14v${H-28}l-12 14h${24-W}l-12-14z" fill="#2b2b2a" ${st}/><rect x="${X+6}" y="${76-H/2+18}" width="4" height="${H-36}" rx="2" fill="#fff" opacity=".3"/><text x="${X+W/2+3}" y="83" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${k!=null?f(k):''}</text>`}).join('');
  }else if(e.k==='m'||e.k==='c'||e.k==='as'){
    const n=9,pin=k==null?1:Math.max(1,Math.min(n,Math.ceil(k/12)));
    b=`<rect x="118" y="2" width="6" height="146" fill="#a9a9a5" ${st}/><rect x="236" y="2" width="6" height="146" fill="#a9a9a5" ${st}/><path d="M180 0V22" ${st}/>`;
    for(let i=0;i<n;i++){const y=(i<pin?8:20)+i*14;b+=`<rect x="98" y="${y}" width="164" height="13" rx="2" fill="${i<pin?'#2b2b2a':'#8b8b86'}" ${st}/><circle cx="180" cy="${y+6.5}" r="2.6" fill="#ffc800"/>`}
    const y=14.5+(pin-1)*14;b+=`<path d="M180 ${y}H292" stroke="#d5261e" stroke-width="6" stroke-linecap="round"/><circle cx="296" cy="${y}" r="9" fill="#d5261e" ${st}/>`;
  }else b=`<path d="M40 150V22H320V150" fill="none" stroke="#151515" stroke-width="15" stroke-linejoin="round"/><path d="M40 150V22H320V150" fill="none" stroke="#a9a9a5" stroke-width="10" stroke-linejoin="round"/><path d="M118 22h46M196 22h46" stroke="#2b2b2a" stroke-width="15"/>`;
  return`<svg viewBox="0 0 360 152" aria-hidden="true" font-family="Sora,sans-serif">${b}</svg>`;
}
const IC={ravinto:'M3.500 11.500h17a8.500 8 0 0 1-17 0zM8.500 20h7M9 4.500c-1 1.500 1 2 0 3.500M14 4.500c-1 1.500 1 2 0 3.500',tanaan:'M3 12h3M18 12h3M6 7v10M9 5v14M15 5v14M18 7v10M9 12h6',ohjelma:'M5 4h14v16H5zM9 9h6M9 13h6M9 17h3',kehitys:'M4 20V4M4 20h16M7 15l4-5 3 3 5-7',asetukset:'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5'};
const ico=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="${d}"/></svg>`;
const CK=ico('M5 12.500l4.500 4.500L19 7.500');

/* ---------- Näkymät ---------- */
function setFace(u){
  if(u===FACE)return;FACE=u;FCH=FCA='';if(!u)return;
  const i=new Image();i.onload=()=>{if(FACE!==u)return;try{blendFace(i)}catch(e){return}if(!$('sh').open&&document.activeElement?.tagName!=='INPUT')keepY()};i.src=u;
}
const TABS=[['tanaan','Treeni'],['ohjelma','Ohjelma'],['ravinto','Ravinto'],['kehitys','Kehitys'],['asetukset','Asetukset']];
const tabNow=()=>{const t=location.hash.slice(1);return TABS.some(x=>x[0]===t)?t:'tanaan'};
let selDay=null,pDay=0,chEx=null,O=null,inS=false,lastV='';
function render(){
  if(!loaded)return;
  const p=P(),a=S.docs.active,t=tabNow(),fd=S.docs.face?.d;let v;
setFace(typeof fd==='string'&&/^data:image\/jpeg;base64,[\w+/=]+$/.test(fd)?fd:'');
  if(!p){v='alku';$('nav').hidden=true;$('v').innerHTML=vStart()}
  else if(a&&inS){v='s';$('nav').hidden=true;$('v').innerHTML=vSession(a)}
  else{v=t;$('nav').hidden=false;
    $('nav').innerHTML=TABS.map(([i,n])=>`<button data-a="tab" data-x="${i}" ${i===t?'aria-current="page"':''}>${ico(IC[i])}${n}</button>`).join('');
    $('v').innerHTML=({tanaan:vToday,ohjelma:vProg,ravinto:vFood,kehitys:vStats,asetukset:vSet})[t]();
    if(t==='kehitys')drawCharts()}
  if(v!==lastV){scrollTo(0,0);lastV=v}
  paintRest();animKick(ex);
}
function score(p,o){
  const dd=o.days<p.min?p.min-o.days:o.days>p.max?o.days-p.max:0;
  const pr={equip:o.equip,noex:[],custom:[]},sl=p.d.flatMap(d=>d.x),miss=sl.filter(s=>!has(ex(s.e),pr)).length/sl.length;
  return p.goals[o.goal]*3-dd*4-Math.abs(p.lvl-Math.min(1,o.level))*3-miss*7;
}
const rank=o=>PROGS.map(p=>[p,score(p,o)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
const opt=(a,x,on,b,s)=>`<button class="opt" data-a="${a}" data-x="${x}" aria-pressed="${on}"><b>${h(b)}</b>${s?`<small>${h(s)}</small>`:''}</button>`;
function vStart(){
  O=O||{goal:'lihas',level:0,days:3,pre:'full',equip:PRESET.full[1]};
  const r=rank(O),b=r[0],me=O.pick?PROGS.find(p=>p.id===O.pick):b;
  return`<div class="hero start"><div class="in"><h1>Mitä haet salilta?</h1><p>Kerro tavoitteesi, niin saat sopivan ohjelman.</p></div>${hot(Object.fromEntries(MUS.map(k=>[k,1])),1)}</div><div class="in">${instBox()}
  <section><h2>Tavoite</h2><div class="opts">${Object.entries(GOALS).map(([k,g])=>opt('oGoal',k,O.goal===k,g[0],g[1])).join('')}</div>
  <h2>Salipäiviä viikossa</h2><div class="seg">${[2,3,4,5,6].map(n=>`<button data-a="oDays" data-x="${n}" aria-pressed="${O.days===n}">${n}</button>`).join('')}</div>
  <h2>Salikokemus</h2><div class="opts">${LVL.map((l,i)=>opt('oLvl',i,O.level===i,l)).join('')}</div>
  <h2>Missä treenaat?</h2><div class="opts">${Object.entries(PRESET).map(([k,x])=>opt('oPre',k,O.pre===k,x[0])).join('')}</div>
  <p class="m">Yksittäiset laitteet voit valita tarkemmin asetuksista.</p></section>
  <section><h2>Sinulle sopisi ${h(b.name)}</h2>
  ${r.slice(0,3).map(p=>opt('oPick',p.id,me.id===p.id,p.name,`${p.split}, ${p.min===p.max?p.min:p.min+'–'+p.max} päivää viikossa. ${p.info}`)).join('<div style="height:8px"></div>')}
  <div style="height:16px"></div><button class="y w" data-a="oGo" data-x="${me.id}">Aloita: ${h(me.name)}</button>
  <p class="m" style="margin-top:12px">Jos sinulla on sairaus, vamma tai kipua liikkeissä, kysy ensin lääkäriltä tai fysioterapeutilta. Tekniikkaohjeet ovat suuntaa antavia, eikä valmentaja ole tarkistanut niitä.</p></section>
  <section><h2>Onko sinulla jo kirjauksia?</h2><p>Tuo ohjelmasi ja treenisi varmuuskopiosta.</p><button class="w" data-a="bkIn">Tuo varmuuskopio</button></section></div>`;
}
/** Päivän tunnus: kirjain, jos treenillä on sellainen, muuten järjestysnumero. */
const ltr=(n,i)=>{const t=n.replace(/^Treeni /,'');return h(t.length<3?t:i+1)};
const wkStrip=(ws,mon)=>{const today=(new Date().getDay()+6)%7;return`<div class="wk">${['ma','ti','ke','to','pe','la','su'].map((d,i)=>{const dt=addD(mon,i),w=ws.find(w=>+day0(w.start)===+dt);return`<div class="${w?'d':''} ${i===today?'n':''}">${d}<i>${w?CK:dt.getDate()}</i></div>`}).join('')}</div>`};
/** Lihasryhmien sarjat yhdestä treenistä. Tehdyksi merkityssä treenissä käytetään ohjelman sarjamääriä. */
const wSets=w=>w.q||w.ex.map(x=>[x.e,x.sets.filter(s=>s.d).length]);
const dayNm=n=>n.length<3?'Treeni '+n:n;
/** Ohjelman treenit järjestyksessä: milloin kukin on viimeksi tehty ja mikä on seuraava. */
function trackCard(ds,nx,wks,mon){
  const p=P(),ws=works().filter(w=>w.prog===p.prog);
  return`<section class="trk"><div class="top"><h2>Treeniseuranta</h2><span class="num">${wks.length}/${p.days} tällä viikolla</span></div>${wkStrip(wks,mon)}
  <div class="days" role="group" aria-label="Ohjelman treenit">${ds.map((d,i)=>{const w=ws.find(w=>w.day===i),n=w?Math.round((day0(Date.now())-day0(w.start))/864e5):0;return`<button class="row" data-a="day" data-x="${i}" aria-pressed="${i===selDay}"><i class="${w&&n===0?'d':''}">${w&&n===0?CK:i+1}</i><span class="nm"><b>${h(dayNm(d.n))}</b><small>${w?'Tehty '+(n===0?'tänään':n===1?'eilen':dstr(w.start)):'Ei vielä tehty'}</small></span>${i===nx?'<span class="nx">Seuraava</span>':''}</button>`}).join('')}</div></section>`;
}
function vToday(){
  const p=P(),a=S.docs.active,pr=progOf(p.prog),ds=daysOf(p.prog),nx=nextDay();
  if(selDay==null||selDay>=ds.length)selDay=nx;
  const D=ds[selDay];
  if(!D)return`<div class="in"><section><h2>Ohjelmassa ei ole treenejä</h2><button class="p" data-a="tab" data-x="ohjelma">Muokkaa ohjelmaa</button></section></div>`;
  const xs=resolve(D),sg=xs.map(suggest),f0=xs.findIndex(s=>!s.miss),e0=f0>=0?ex(xs[f0].e):null,k0=f0>=0?sg[f0].k:null;
  const mon=monday(Date.now()),wks=works().filter(w=>w.start>=+mon),big=k0&&e0.k!=='t'?f(k0):null;
  const dn=works().find(w=>+day0(w.start)===+day0(Date.now()));
  return`<div class="hero day">${hot(sets7(xs.filter(s=>!s.miss).map(s=>[s.e,s.s]),4))}<div class="in tpills"><button class="pgb" data-a="progs" aria-label="Vaihda ohjelma, nyt ${h(pr.name)}">${h(pr.name)}</button><span class="pill">${wks.length} / ${p.days} viikolla</span></div></div>
  <div class="sheet"><div class="in">
  ${dn&&!a?`<p class="dn">${CK}<span>${h(dn.dayName)} tehty tänään</span></p>${dn.hw?'':`<button class="t hwb" data-a="hwOpen" data-x="${dn.id}">Lisää kellon tiedot</button>`}`:selDay===nx&&!a?'<span class="eb">Seuraava treeni</span>':''}<h1>${h(dayNm(D.n))}</h1><p class="sub">${xs.length} liikettä, ${mins(xs)} minuuttia</p>
  <button class="p go" data-a="${a?'resume':'start'}">${a?'Jatka: '+h(a.dayName):'Aloita treeni'}</button>${a?'':'<div class="fx two"><button class="alt" data-a="doneT">Merkitse tehdyksi</button><button class="alt" data-a="swapT">Vaihda treeni</button></div>'}
  ${e0?`<div class="first"><div><span>Ensimmäinen liike</span><b>${h(e0.name)}</b>${big?`<span>${e0.k==='bb'?plTxt(k0):e0.k==='db'?'Kummassakin kädessä':e0.k==='bw'?'Lisäpainoa':''}</span>`:`<span>${k0===0?'Oma paino riittää':'Valitset painon treenissä'}</span>`}</div><strong>${big?big+' kg':tg2(xs[f0],sg[f0])}</strong></div>`:''}
  ${mealCard()}${trackCard(ds,nx,wks,mon)}
  <section class="tight"><h2>${h(dayNm(D.n))}, liikkeet</h2>${xs.map((s,i)=>exRow(s,selDay,tg2(s,sg[i]),kgL(ex(s.e),sg[i].k))).join('')}${coreBtn()}</section>
  ${bkNote()}</div></div>`;
}
function exRow(s,di,t,sub,all){
  return`<button class="row ex-r" data-a="slot" data-x="${di}:${s.i}">${thumb(ex(s.e).p)}<span class="nm"><b>${h(ex(s.e).name)}</b>${s.miss?'<span class="sw">Ei sopivaa välinettä. Valitse liike itse.</span>':s.from?`<span class="sw">Vaihdettu, oli ${h(ex(s.from).name)}</span>`:`<small>${h(musOf(s.e))}</small>`}${s.nt&&(all||s.nt.startsWith('Super'))?`<small>${h(s.nt)}</small>`:''}</span><span class="num">${t}<small>${sub==='–'?'':sub}</small></span></button>`;
}
const musOf=id=>{const w=PAT[ex(id).p]?.[1]||{};return Object.keys(w).filter(k=>w[k]===1).join(', ')};
const week7=n=>`<span class="w7" aria-hidden="true">${[...Array(7)].map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
function vProg(){
  const p=P(),pr=progOf(p.prog),ds=daysOf(p.prog),ed=(p.edits||{})[p.prog];
  if(pDay>=ds.length)pDay=0;const D=ds[pDay],wkF=ds.length?p.days/ds.length:0;
  const m=sets7(ds.flatMap(d=>resolve(d).filter(s=>!s.miss).map(s=>[s.e,s.s])),wkF);
  return`<div class="hero prog"><div class="in"><div class="hd"><div><h1>${h(pr.name)}</h1><p>${h(pr.split)}</p><p class="meta">${p.days} treeniä viikossa</p>${week7(p.days)}</div>${figs(m)}</div><div class="fx"><button data-a="progs">Vaihda ohjelma</button><button data-a="styles">Sarjat ja toistot</button></div></div></div><div class="in">
  <div class="scr days">${ds.map((d,i)=>`<button data-a="pday" data-x="${i}" aria-pressed="${i===pDay}">${h(d.n)}</button>`).join('')}<button data-a="addDay">Lisää päivä</button></div>
  <section class="tight">${D?resolve(D).map(s=>exRow(s,pDay,tg2(s,s),'lepo '+s.r+' s',1)).join(''):'<p>Lisää ensimmäinen päivä.</p>'}
  ${coreBtn()}${D?`<div class="fx" style="margin-top:16px"><button data-a="addEx">Lisää liike</button><button data-a="editDay">Muokkaa päivää</button></div>`:''}
  ${ed?'<button class="t" data-a="resetProg">Palauta ohjelma alkuperäiseksi</button>':''}</section>
  <section><h2>Näin ohjelma toimii</h2><p>${h(pr.info)}</p>${pr.rule?`<p>${h(pr.rule)}</p><p class="m">Pohjana: <a href="${h(pr.src[1])}" target="_blank" rel="noopener">${h(pr.src[0])}</a>. Lepoajat ja vaihtoliikkeet ovat tämän sovelluksen valintoja, samoin liikkeet, joiden kohdalla lukee Lisätty alkuperäiseen ohjelmaan.</p>`:''}</section>
  <section><h2>Sarjat lihasryhmittäin</h2><p>${(z=>z.length?`Ohjelmasta puuttuu: <b>${z.map(k=>k.toLowerCase()).join(', ')}</b>.`:`Kaikki ${MUS.length} lihasryhmää ovat mukana.`)(MUS.filter(k=>!m[k]))}</p>${bars(m)}</section>
  <section><h2>Liikkeet ja tekniikka</h2><p>Animaatio ja ohje jokaisesta liikkeestä.</p><button class="w" data-a="lib">Selaa liikkeitä</button></section>
  <section><h2>Omat ohjelmat</h2><div class="fx"><button data-a="copyProg">Kopioi nykyinen omaksi</button><button data-a="newProg">Luo tyhjästä</button></div></section></div>`;
}
const CHART={};let chMode='k';
function vStats(){
  const p=P(),ws=works(),mon=monday(Date.now());
  const tg=(p.targets||[]).map(t=>{const e=t.e&&ex(t.e),cur=t.bw?(p.bwlog||[]).slice(-1)[0]?.k:best(t.e),from=t.from??cur??0;
    const pc=cur==null?0:t.to===from?(cur===t.to?100:0):Math.max(0,Math.min(100,(cur-from)/(t.to-from)*100)),u=t.bw?'kg':unit(e);
    return`<div class="tg"><div class="top"><b>${t.bw?'Kehonpaino':h(e.name)}</b><button class="t" style="min-height:44px;margin:-10px 0" data-a="delTg" data-x="${t.id}">Poista</button></div><div class="tr"><i style="width:${pc}%"></i></div><small>${cur==null?'Ei vielä kirjauksia':'Nyt '+f(cur,1)+' '+u}, tavoite ${f(t.to)} ${u}${t.by?', '+dstr(t.by+'T12:00',{day:'numeric',month:'numeric',year:'numeric'})+' mennessä':''}</small></div>`}).join('');
  const goal=`<section><h2>Tavoitteet</h2><p>Päätavoite: <b>${GOALS[p.goal][0]}</b>, ${p.days} treeniä viikossa.</p>${tg}<div class="fx" style="margin-top:14px"><button data-a="addTg">Aseta uusi tavoite</button></div></section>`;
  const bw=`<section><h2>Kehonpaino</h2>${(p.bwlog||[]).length>1?'<div class="rd" id="rd2"></div><svg class="ch" id="c2" role="img" aria-label="Kehonpainon kehitys"></svg>':(p.bwlog||[]).length?`<p>${f(p.bwlog[0].k)} kg, ${dstr(p.bwlog[0].d+'T12:00')}</p>`:''}${bwForm()}</section>`+bcCard();
  if(!ws.length)return`<div class="hero"><div class="in"><h1>Kehitys alkaa ensimmäisestä treenistä</h1><p>Kun kirjaat sarjat, tänne piirtyvät voimatasot, ennätykset ja viikkomäärät.</p></div></div><div class="in">${goal}${bw}</div>`;
  const cnt={};ws.forEach(w=>w.ex.forEach(x=>{if(x.sets.some(s=>s.d))cnt[x.e]=(cnt[x.e]||0)+1}));
  const ids=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);if(!ids.includes(chEx))chEx=ids[0];
  const hs=`<section><h2>Treenihistoria</h2>${ws.slice(0,histN).map(w=>`<button class="row ex-r" data-a="viewW" data-x="${w.id}"><i class="ltr">${ltr(w.dayName,w.day||0)}</i><span class="nm"><b>${h(w.dayName)}</b><small>${dstr(w.start)}${w.q?'':`, ${Math.max(1,Math.round((w.end-w.start)/60000))} min`}</small></span><span class="num">${w.q?'Tehty':w.ex.reduce((a,x)=>a+x.sets.filter(s=>s.d).length,0)+' sarjaa'}</span></button>`).join('')}${ws.length>histN?'<button class="t" data-a="moreH">Näytä lisää</button>':''}</section>`;
  const e=ex(chEx),H=hist(chEx),vol=w=>w.ex.reduce((a,x)=>{const q=ex(x.e);return byReps(q)?a:a+x.sets.reduce((b,s)=>b+(s.d?(s.k||0)*s.r*(q.k==='db'?2:1):0),0)},0);
  const m30=ws.filter(w=>w.start>Date.now()-30*864e5),w7=ws.filter(w=>w.start>Date.now()-7*864e5);
  const wkN=[...Array(8)].map((_,i)=>{const a=addD(mon,-7*(7-i)),b=addD(a,7);return[a,ws.filter(w=>w.start>=+a&&w.start<+b).length]});
  const mk=ids.length&&!byReps(e)&&chMode==='k';
  CHART.c1=!ids.length?null:{pts:H.map(x=>[x.w.start,mk?topK(e,x.sets):met(e,x.sets)]).filter(x=>x[1]!=null).reverse(),u:unit(e),rd:'rd1',goal:mk?null:(p.targets||[]).find(t=>t.e===chEx)?.to};
  const wl=ids.map(ex).filter(q=>step(q)).map(q=>{const l=hist(q.id).map(x=>topK(q,x.sets)).filter(k=>k!=null);return l.length&&(q.k!=='bw'||l.some(k=>k))?`<button class="row ex-r" data-a="pickEx" data-x="${h(q.id)}">${thumb(q.p)}<span class="nm"><b>${h(q.name)}</b><small>${l.length===1?'1 kerta':l.length+' kertaa, alussa '+kgL(q,l[l.length-1])}</small></span><span class="num">${kgL(q,l[0])}${chip(q,l[0]-l[l.length-1])}</span></button>`:''}).join('');
  const mv=!ids.length?'<section><h2>Liikkeen kehitys</h2><p>Käyrä tulee tähän, kun kirjaat sarjojen painot treenin aikana.</p></section>':`<section><h2>Liikkeen kehitys</h2><select id="chs" aria-label="Liike">${ids.map(i=>`<option value="${h(i)}" ${i===chEx?'selected':''}>${h(ex(i).name)}</option>`).join('')}</select>
  ${byReps(e)?'':`<div class="seg" style="margin-top:10px"><button data-a="chM" data-x="k" aria-pressed="${mk}">Käytetty paino</button><button data-a="chM" data-x="m" aria-pressed="${!mk}">Arvioitu maksimi</button></div>`}
  <div class="rd" id="rd1" style="margin-top:12px"></div><svg class="ch" id="c1" role="img" aria-label="Liikkeen kehitys"></svg>
  <p class="m">${byReps(e)?'Paras sarja kullakin kerralla.':mk?'Raskain sarja kullakin kerralla.':'Arvioitu ykkösmaksimi painosta ja toistoista (Epleyn kaava).'}</p>
  <details><summary>Viimeiset kerrat</summary>${H.slice(0,10).map(x=>`<div class="row"><span>${dstr(x.w.start)}</span><span>${x.sets.filter(s=>s.d).map(s=>byReps(e)?s.r:f(s.k)+'×'+s.r).join(', ')}</span></div>`).join('')}</details></section>`;
  return`<div class="hero"><div class="in"><h1>Kehitys</h1><p>Viimeiset 30 päivää</p></div></div><div class="in"><div class="kpi" style="margin-top:14px"><div><b>${m30.length}</b>treeniä</div><div><b>${m30.reduce((n,w)=>n+w.ex.reduce((a,x)=>a+x.sets.filter(q=>q.d).length,0),0)}</b>sarjaa</div><div><b>${f(m30.reduce((a,w)=>a+vol(w),0)/1000,1)}</b>tonnia nostettu</div></div>
  ${mv}
  ${wl?`<section><h2>Painot liikkeittäin</h2><p>Viimeksi käytetty paino ja muutos ensimmäisestä kerrasta.</p>${wl}</section>`:''}
  ${goal}
  <section><h2>Treenit viikoittain</h2><div class="wkb">${wkN.map(([a,n],i)=>`<div class="${i===7?'now':''}"><b>${n||''}</b><div style="height:${n*20}px"></div><div class="m">${a.getDate()}.${a.getMonth()+1}.</div></div>`).join('')}</div></section>
  <section><h2>Treenatut lihakset, 7 päivää</h2>${(m=>figs(m)+bars(m))(sets7(w7.flatMap(wSets)))}</section>
  ${hwCard(ws)}
  ${bw}
  ${hs}</div>`;
}
let histN=10;
function drawCharts(){
  const p=P(),b=p.bwlog||[];CHART.c2={pts:b.map(x=>[+new Date(x.d+'T12:00'),x.k]),u:'kg',rd:'rd2',goal:(p.targets||[]).find(t=>t.bw)?.to};
  const M=BM[bcSel];CHART.c3={pts:b.filter(x=>bodyVal(x,bcSel)!=null).map(x=>[+new Date(x.d+'T12:00'),bodyVal(x,bcSel)]),u:M.u,rd:'rd3',d:M.d};
  const hm=HW.find(m=>m[0]===hwSel);CHART.c4={pts:works().filter(w=>w.hw?.[hwSel]!=null).map(w=>[w.start,w.hw[hwSel]]).reverse(),u:hm[5],rd:'rd4'};
  ['c1','c2','c3','c4'].forEach(id=>{const s=$(id);if(s)drawLine(s,CHART[id])});
}
function drawLine(svg,c){
  const W=svg.clientWidth||340,H=210,L=44,R=14,T=14,B=26,P0=c.pts,rd=$(c.rd);if(!P0.length){svg.style.display='none';return}
  const ys=P0.map(p=>p[1]).concat(c.goal??[]),mn=Math.min(...ys),mx=Math.max(...ys),pad=(mx-mn)*.12||Math.max(1,mx*.05);
  const y0=Math.max(0,mn-pad),y1=mx+pad,x0=P0[0][0],x1=P0[P0.length-1][0];
  const X=t=>x1===x0?(L+W-R)/2:L+(t-x0)/(x1-x0)*(W-L-R),Y=v=>T+(1-(v-y0)/(y1-y0))*(H-T-B);
  let g='';for(let i=0;i<4;i++){const v=y0+(y1-y0)*i/3;g+=`<path d="M${L} ${Y(v)}H${W-R}" stroke="var(--line)"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end">${f(v,c.d>2?3:y1-y0<.6?2:y1-y0<5?1:0)}</text>`}
  if(c.goal!=null)g+=`<path d="M${L} ${Y(c.goal)}H${W-R}" stroke="var(--ink)" stroke-dasharray="5 4"/><text x="${L+4}" y="${Y(c.goal)-5}">Tavoite</text>`;
  const ds=t=>dstr(t,{day:'numeric',month:'numeric'});
  g+=`<text x="${L}" y="${H-6}">${x1===x0?'':ds(x0)}</text><text x="${W-R}" y="${H-6}" text-anchor="end">${ds(x1)}</text>`;
  if(P0.length>1)g+=`<path d="M${X(x0)} ${H-B}${P0.map(p=>'L'+X(p[0])+' '+Y(p[1])).join('')}L${X(x1)} ${H-B}Z" fill="var(--blue)" opacity=".12"/>`;
  g+=`<path d="${P0.map((p,i)=>(i?'L':'M')+X(p[0])+' '+Y(p[1])).join('')}" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/>`;
  if(P0.length<25)P0.forEach(p=>g+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="var(--blue)" stroke="var(--bg)" stroke-width="2"/>`);
  svg.innerHTML=g+'<g class="cur"></g>';
  const show=i=>{const p=P0[i],d=p[1]-P0[0][1];rd.innerHTML=`<b>${f(p[1],c.d||1)} ${c.u}</b> ${dstr(p[0])}${i?`, ${d>=0?'+':'−'}${f(Math.abs(d),c.d||1)} alusta`:''}`;
    svg.querySelector('.cur').innerHTML=`<path d="M${X(p[0])} ${T}V${H-B}" stroke="var(--mut)"/><circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="var(--blue)" stroke="var(--bg)" stroke-width="2"/>`};
  show(P0.length-1);
  svg.onpointermove=svg.onpointerdown=ev=>{const x=ev.clientX-svg.getBoundingClientRect().left;let b=0;P0.forEach((p,i)=>{if(Math.abs(X(p[0])-x)<Math.abs(X(P0[b][0])-x))b=i});show(b)};
}
function vSet(){
  const p=P(),s=p.steps||{};
  return`<div class="hero"><div class="in"><h1>Asetukset</h1><p id="st">${stText()}</p></div></div><div class="in">
  <section><h2>Tavoite</h2><div class="opts">${Object.entries(GOALS).map(([k,g])=>opt('goal',k,p.goal===k,g[0],g[1])).join('')}</div>
  <p class="m">Tavoite muuttaa ohjelmien suositusjärjestystä, ei nykyistä ohjelmaasi.</p>
  <h3 style="margin:18px 0 8px">Treenejä viikossa</h3><div class="seg">${[1,2,3,4,5,6,7].map(n=>`<button data-a="days" data-x="${n}" aria-pressed="${p.days===n}">${n}</button>`).join('')}</div>
  <h3 style="margin:18px 0 8px">Salikokemus</h3><div class="opts">${LVL.map((l,i)=>opt('lvl',i,p.level===i,l)).join('')}</div></section>
  <section><h2>Paino, pituus ja kalorit</h2><p>${wNow()?`Paino ${f(wNow(),1)} kg${wGoal()?`, tavoite ${f(wGoal(),1)} kg`:''}${p.nut?`, ${kc(p.nut.k)} kcal päivässä`:''}.`:'Täytä tietosi, niin saat arvion päivän kaloritarpeesta.'}</p><button data-a="fGoal">Muokkaa tietoja</button></section>
  <section class="fset">${FACE?`<img src="${FACE}" alt="Nykyiset kasvot">`:''}<div><h2>Omat kasvot nukelle</h2><p>${FACE?'Kasvosi näkyvät lihaskuvassa ja tekniikka-animaatioissa.':'Lisää kuva kasvoistasi, niin nukke näyttää sinulta.'}</p><div class="fx"><button data-a="faceS">${FACE?'Vaihda':'Lisää kasvot'}</button>${FACE?'<button class="dan" data-a="faceDel">Poista</button>':''}</div></div></section>
  <section><h2>Salini laitteet</h2><p>Poista rasti laitteesta, jota salilla ei ole. Ohjelman liikkeet vaihtuvat heti lähimpään vastaavaan.</p>
  <div class="seg">${Object.entries(PRESET).map(([k,x])=>`<button data-a="pre" data-x="${k}">${x[0]}</button>`).join('')}</div>
  ${EQG.map(([g,l])=>`<h3 style="margin:16px 0 4px">${g}</h3>${l.map(q=>`<label class="chk"><input type="checkbox" id="q-${q}" data-eq="${q}" ${p.equip.includes(q)?'checked':''}>${EQ[q]}</label>`).join('')}`).join('')}
  ${(p.noex||[]).length?`<h3 style="margin:20px 0 4px">Piilotetut liikkeet</h3>${p.noex.map(i=>`<div class="row"><span>${h(ex(i).name)}</span><button data-a="unhide" data-x="${h(i)}">Palauta</button></div>`).join('')}`:''}</section>
  <section><h2>Painojen askeleet</h2><p>Pienin lisäys, jonka salisi painoilla voi tehdä, kilogrammoina.</p><div class="g2">
  ${[['bar','Tangon paino',p.bar??20],['bb','Levytanko',s.bb??2.5],['db','Käsipaino',s.db??2],['m','Laitteet',s.m??5],['c','Taljat',s.c??2.5]].map(([k,n,v])=>`<label>${n}<input id="s-${k}" data-step="${k}" inputmode="decimal" value="${f(v)}"></label>`).join('')}</div></section>
  ${instBox()}<section><h2>Varmuuskopio ja siirto</h2><p>${OWN?'Kirjauksesi ovat vain tässä puhelimessa. Jos tyhjennät selaimen tiedot, ne katoavat, joten ota kopio säännöllisesti.':'Kopiolla siirrät ohjelmasi ja kaikki treenisi itsenäiseen sovellukseen.'}</p>
  <div class="opts">${dl?'<button class="p" data-a="bkFile">Lataa varmuuskopio</button>':''}<button data-a="bkCopy">Kopioi varmuuskopio</button><button data-a="bkIn">Tuo varmuuskopio</button></div>${lastB()?`<p class="m">Viimeisin kopio ${dstr(lastB().t,{day:'numeric',month:'numeric',year:'numeric'})}.</p>`:''}</section>
  <section><h2>Omat tiedot</h2><p>${OWN?'Kirjauksesi eivät lähde puhelimestasi mihinkään.':'Kirjauksesi ovat yksityisiä. Muut, joille jaat tämän sivun, eivät näe niitä.'}</p><div class="fx">${dl?'<button data-a="csv">Lataa treenit CSV-tiedostona</button>':''}<button data-a="copyCsv">Kopioi treenit</button></div>${OWN?'':'<p style="margin-top:14px"><claude-share></claude-share></p>'}</section></div>`;
}
/* ---------- Ravinto ---------- */
const MEALS=['Aamupala','Lounas','Päivällinen','Välipalat'],MAC=['Proteiini','Hiilihydraatit','Rasva'];
let wOff=0; // ravinnon viikko: 0 = viimeiset 7 päivää
let fOff=0; // näytettävä päivä: 0 = tänään, -1 = eilen
const dKey=o=>{const d=addD(day0(Date.now()),o);return'r_'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')};
const dayL=o=>S.docs[dKey(o)]?.l||[];
const setDay=(fn,o=fOff)=>{const l=clone(dayL(o));fn(l);const g=o===0?P().nut?.k:dayG(o);put(dKey(o),l.length?{l,at:Date.now(),...(g?{g}:{})}:null)};
/** Päivän kaloritavoite. Menneille päiville käytetään sitä tavoitetta, joka oli silloin voimassa. */
const dayG=o=>(o&&S.docs[dKey(o)]?.g)||P().nut?.k;
const wNow=()=>(P().bwlog||[]).slice(-1)[0]?.k??P().nut?.w,wGoal=()=>(P().targets||[]).find(t=>t.bw)?.to;
/** Ero tavoitteeseen sanoina. Alle 50 kalorin ero on tavoitteessa. */
const offTxt=d=>Math.abs(d)<50?'tavoitteessa':d<0?kc(-d)+' alle':kc(d)+' yli';
const today=()=>dKey(0).slice(2).replace(/(....)(..)(..)/,'$1-$2-$3');
const logW=(p,k,r)=>{const d=today(),o=(p.bwlog||[]).find(x=>x.d===d),q=r??o?.r;p.bwlog=(p.bwlog||[]).filter(x=>x.d!==d);p.bwlog.push({d,k,...(q?{r:q}:{}),...(o?.m?{m:o.m}:{})});p.bwlog.sort((a,b)=>a.d<b.d?-1:1);p.targets?.forEach(t=>{if(t.bw&&t.from==null)t.from=k})};
const kc=n=>f(Math.round(n),0),gr=n=>f(n,n<10?1:0);
const gTxt=x=>x.q1?'':gr(x.g)+' g';
function vFood(){
  const L=dayL(fOff),t=sumOf(L),G=P().nut,gk=dayG(fOff),left=G?gk-t[0]:0;
  const name=fOff===0?'Tänään':fOff===-1?'Eilen':dstr(addD(Date.now(),fOff),{weekday:'long',day:'numeric',month:'numeric'});
  return`<div class="hero food"><div class="in"><div class="dnav"><button data-a="fDay" data-x="-1" aria-label="Edellinen päivä">‹</button><h1>${h(name[0].toUpperCase()+name.slice(1))}</h1><button data-a="fDay" data-x="1" aria-label="Seuraava päivä" ${fOff>=0?'disabled':''}>›</button></div>
  <div class="rw">${ring(240,24,G?t[0]/gk:0)}<div><b class="big">${kc(t[0])}</b><p>${G?left>=0?(fOff?`kcal, ${kc(left)} alle tavoitteen`:`kcal, jäljellä ${kc(left)}`):`kcal, ${kc(-left)} yli tavoitteen`:'kcal syöty'}</p></div></div>
  <button class="pill" data-a="fGoal">${G?`Tavoite ${kc(gk)} kcal`:'Aseta tavoite'}</button></div></div><div class="sheet"><div class="in">
  <div class="nsum"><div class="mac">${MAC.map((m,i)=>{const g=G&&[G.p,G.c,G.f][i];return`<div><span>${m}</span><b>${kc(t[i+1])}${g?`<small> / ${g}</small>`:''} g</b>${g?`<div class="pbar"><i style="width:${Math.min(100,t[i+1]/g*100)}%"></i></div>`:''}</div>`}).join('')}</div></div>
  ${est?`<button class="p w shot" data-a="fEst">${ico('M4 8h3l1.500-2.500h7L17 8h3v11H4zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z')}${est.img?'Arvioi ateria kuvasta':'Arvioi ateria kuvauksesta'}</button>`:''}
  ${MEALS.map((m,i)=>{const l=L.map((x,j)=>[x,j]).filter(x=>x[0].m===i),y=!l.length&&dayL(fOff-1).some(x=>x.m===i);return`<section class="meal"><div class="top"><h2>${m}</h2>${l.length?`<span class="num">${kc(sumOf(l.map(x=>x[0]))[0])} kcal</span>`:''}</div>
  ${l.map(([x,j])=>`<button class="row" data-a="fItem" data-x="${j}"><span class="nm"><b>${h(x.n)}</b><small>${[gTxt(x),'proteiinia '+gr(totOf(x)[1])+' g'].filter(Boolean).join(', ')}</small></span><span class="num">${kc(totOf(x)[0])}</span></button>`).join('')}
  <div class="fx" style="margin-top:${l.length?12:0}px"><button data-a="fAdd" data-x="${i}">Lisää</button>${y?`<button data-a="fCopy" data-x="${i}">Sama kuin edellisenä päivänä</button>`:''}</div></section>`}).join('')}
  ${weekCard()}${bodyCard()}
  <p class="m src">Ravintoarvot: Terveyden ja hyvinvoinnin laitos, <a href="https://fineli.fi" target="_blank" rel="noopener">Fineli</a>, versio 18, <a href="https://creativecommons.org/licenses/by/4.0/deed.fi" target="_blank" rel="noopener">CC BY 4.0</a>. Arvot on pyöristetty.</p></div></div>`;
}
/** Etusivun kortti: päivän kalorit ja suora kirjaus jokaiselle aterialle. */
function mealCard(){
  const L=dayL(0),t=sumOf(L),G=P().nut;
  return`<section class="mcard"><div class="top"><h2>Ateriat tänään</h2><button data-a="tab" data-x="ravinto">Näytä kaikki</button></div>
  <div class="mr">${ring(64,9,G?t[0]/G.k:0)}<p><b>${kc(t[0])}${G?` / ${kc(G.k)}`:''} kcal</b><span>${G?(t[0]>G.k?kc(t[0]-G.k)+' yli tavoitteen':'Jäljellä '+kc(G.k-t[0]))+', p':'P'}roteiinia ${kc(t[1])}${G?.p?` / ${G.p}`:''} g</span></p></div>
  <div class="mq">${MEALS.map((m,i)=>{const k=sumOf(L.filter(x=>x.m===i))[0];return`<button data-a="fAdd" data-x="${i}" aria-label="Lisää: ${m}"><span><b>${m}</b><small>${k?kc(k)+' kcal':'Lisää ruoka'}</small></span><i aria-hidden="true">+</i></button>`}).join('')}</div>
  ${est?`<button class="w" style="margin-top:8px" data-a="fEst">${est.img?'Arvioi ateria kuvasta':'Arvioi ateria kuvauksesta'}</button>`:''}</section>`;
}
/** Seitsemän päivän syönti ja ero päivätavoitteeseen. Kesken oleva päivä ei ole mukana erossa. */
function weekCard(){
  const G=P().nut,wk=[...Array(7)].map((_,i)=>{const o=wOff*7-6+i;return{o,d:addD(Date.now(),o),s:sumOf(dayL(o)),g:dayG(o)}}),on=wk.filter(x=>x.s[0]>0),done=on.filter(x=>x.o<0),mx=Math.max(G?.k||0,...wk.map(x=>x.s[0]),1);
  const df=done.reduce((a,x)=>a+x.s[0]-x.g,0),sd=d=>dstr(d,{day:'numeric',month:'numeric'}),avg=i=>kc(on.reduce((a,x)=>a+x.s[i],0)/on.length);
  return`<section><div class="top wnav"><button data-a="fWk" data-x="-1" aria-label="Edellinen viikko">‹</button><h2>${wOff?sd(wk[0].d)+'–'+sd(wk[6].d):'Viimeiset 7 päivää'}</h2><button data-a="fWk" data-x="1" aria-label="Seuraava viikko" ${wOff>=0?'disabled':''}>›</button></div>
  ${on.length?`${G&&done.length?`<div class="dsum"><b>${Math.abs(df)<50?'Tavoitteessa':kc(Math.abs(df))+' kcal '+(df<0?'alle':'yli')}</b><span>${Math.abs(df)<50?'':'tavoitteen '}yhteensä, ${done.length===1?'yksi kirjattu päivä':done.length+' kirjattua päivää'}</span></div>`:''}
  <p>Keskimäärin <b>${avg(0)} kcal</b> ja <b>${avg(1)} g</b> proteiinia päivässä.</p>
  <div class="wkn">${G?`<u style="bottom:${G.k/mx*110+22}px"></u>`:''}${wk.map(({d,s})=>`<div><b>${s[0]?kc(s[0]):''}</b><i style="height:${s[0]/mx*110}px"></i><span>${['su','ma','ti','ke','to','pe','la'][d.getDay()]}</span></div>`).join('')}</div>${G?'<p class="m">Viiva on nykyinen päivätavoitteesi.</p>':''}
  ${G?`<h3 style="margin:18px 0 2px">Ero päivätavoitteeseen</h3>${wk.slice().reverse().map(x=>`<button class="row" data-a="fGo" data-x="${x.o}"><span class="nm"><b>${x.o===0?'Tänään':x.o===-1?'Eilen':h(dstr(x.d))}</b><small>${x.s[0]?`${kc(x.s[0])} / ${kc(x.g)} kcal`:'Ei kirjauksia'}</small></span><span class="num">${!x.s[0]?'–':x.o===0?(x.s[0]>x.g?kc(x.s[0]-x.g)+' yli':'jäljellä '+kc(x.g-x.s[0])):offTxt(x.s[0]-x.g)}</span></button>`).join('')}<p class="m">Tämä päivä on vielä kesken, joten se ei ole mukana yhteissummassa. Yksittäisen päivän ero ei haittaa, viikko ratkaisee.</p>`:'<p class="m">Aseta tavoite, niin näet, paljonko jäät sen alle tai menet yli.</p>'}`:'<p>Ei kirjattuja aterioita näiltä päiviltä.</p>'}</section>`;
}
/** Painon ja rasvaprosentin kirjaus sekä aiemmat mittaukset. */
function bwForm(){
  const l=(P().bwlog||[]).slice().reverse();
  return`<div class="g2 bwf"><label>Paino tänään, kg<input id="bw" inputmode="decimal"></label><label>Rasvaprosentti<input id="br" inputmode="decimal" placeholder="Vapaaehtoinen"></label></div><button class="w" data-a="saveBw">Tallenna mittaus</button><button class="w" style="margin-top:8px" data-a="bcOpen">Lisää InBody-mittaus</button>
  ${l.length?`<details><summary>Mittaukset (${l.length})</summary>${l.map(x=>{const n=Object.keys(x.m||{}).length;return`<button class="row" data-a="bcOpen" data-x="${h(x.d)}"><span class="nm"><b>${f(x.k,1)} kg${x.r?`, rasvaa ${f(x.r,1)} %`:''}</b><small>${dstr(x.d+'T12:00',{weekday:'short',day:'numeric',month:'numeric',year:'numeric'})}${n?`, ${n} muuta arvoa`:''}</small></span><span class="lnk">Muokkaa</span></button>`}).join('')}</details>`:''}`;
}
/** Kehonkoostumuksen arvot: viimeisin, muutos edelliseen ja valitun arvon käyrä. */
let bcSel='r';
function bcCard(){
  const b=P().bwlog||[],ids=Object.keys(BM).filter(i=>b.some(x=>bodyVal(x,i)!=null));
  if(!ids.length)return'';if(!ids.includes(bcSel))bcSel=ids[0];
  const row=i=>{const v=b.filter(x=>bodyVal(x,i)!=null),z=v[v.length-1],a=v[v.length-2],M=BM[i],df=a?bodyVal(z,i)-bodyVal(a,i):0;return`<button class="row" data-a="bcSel" data-x="${i}" aria-pressed="${i===bcSel}"><span class="nm"><b>${M.n}</b><small>${a?(Math.abs(df)<.5*10**-M.d?'Ei muutosta':(df>0?'+':'−')+f(Math.abs(df),M.d)+' edellisestä'):'Ensimmäinen mittaus'}</small></span><span class="num">${f(bodyVal(z,i),M.d)} ${M.u}</span></button>`};
  const top=BCG[0][1].map(x=>x[0]).filter(i=>ids.includes(i)),rest=ids.filter(i=>!top.includes(i));
  return`<section><h2>Kehonkoostumus</h2><h3 style="margin:4px 0">${BM[bcSel].n}</h3><div class="rd" id="rd3"></div><svg class="ch" id="c3" role="img" aria-label="${BM[bcSel].n}, kehitys"></svg><p class="m">Paina arvoa, niin näet sen kehityksen käyränä.</p>
  ${top.map(row).join('')}${rest.length?`<details ${rest.includes(bcSel)?'open':''}><summary>Kaikki arvot (${ids.length})</summary>${rest.map(row).join('')}</details>`:''}
  <p class="m" style="margin-top:12px">Vertaa mittauksia, jotka on tehty samalla laitteella ja samaan aikaan päivästä. Laitteiden arvoissa on eroja, joten suunta kertoo enemmän kuin yksi luku.</p></section>`;
}
const bcRead=()=>{const o={d:$('bd').value,k:num($('bk').value),m:{}};for(const i in BM){const v=num($('b-'+i).value);if(v!=null){if(i==='r')o.r=v;else o.m[i]=v}}return o};
/** Mittauksen lomake. x = täytettävät arvot, old = muokattavan mittauksen päivä. */
function bcSheet(x,old,note){
  ctx={old};const inp=([i,n,ab,u,lo],g)=>`<label>${n}${u?', '+u:''}${(g<3&&ab!=='InBody Score')||g===7?`<small>${ab}</small>`:''}<input id="b-${i}" inputmode="${lo<0?'text':'decimal'}" value="${bodyVal(x,i)!=null?f(bodyVal(x,i),3).replace(/\s/g,''):''}"></label>`;
  open(old?'Muokkaa mittausta':'Lisää mittaus',`${note?`<p class="tip"><span>${h(note)}</span></p>`:''}${est?.img&&!old?`<label class="btn w pickb">Lue arvot raportin kuvasta<input type="file" id="bi" accept="image/*"></label><p class="m">Kuva lähetetään Claudelle lukemista varten. Sitä ei tallenneta sovellukseen. Peitä nimesi, jos et halua lähettää sitä.</p>`:''}
  <p>Täytä ne arvot, jotka raportissasi on. Vain päivä ja paino ovat pakollisia.</p><div class="g2"><label>Päivä<input id="bd" type="date" max="${today()}" value="${h(x.d||today())}"></label><label>Paino, kg<input id="bk" inputmode="decimal" value="${x.k!=null?f(x.k):''}"></label></div>
  ${BCG.map(([g,l],i)=>{const has=l.some(z=>bodyVal(x,z[0])!=null),b=`<div class="g2 bcg">${l.map(z=>inp(z,i)).join('')}</div>`;return i?`<details ${has?'open':''}><summary>${g}</summary>${b}</details>`:`<h3 style="margin:16px 0 8px">${g}</h3>${b}`}).join('')}
  <button class="p w" style="margin-top:16px" data-a="bcSave">Tallenna</button>${old?`<button class="t dan w" data-a="delBw" data-x="${h(old)}">Poista mittaus</button>`:''}`);
}
async function bcScan(file){
  const C=estC=new AbortController(),keepV=bcRead(),me=ctx;let g;
  try{g=await shrink(file,2000)}catch(e){return toast('Kuvaa ei voitu avata. Kokeile toista kuvaa.')}
  if(ctx!==me)return;const cx=ctx={scan:1};
  open('Luetaan raporttia',`<div class="pick"><img src="${g.url}" alt="Valittu kuva raportista"></div><p role="status">Claude lukee arvot kuvasta. Tässä voi mennä minuutti.</p><button class="w" data-a="bcStop">Keskeytä</button>`);
  let r;try{r=await est.run(READ(),{images:g.blob,signal:C.signal})}catch(e){if(C.signal.aborted||ctx!==cx)return;bcSheet(keepV);return toast(ERR[e?.code]||'Lukeminen ei onnistunut. Yritä uudelleen.')}
  if(C.signal.aborted||ctx!==cx||!$('sh').open)return;
  const x={d:/^\d{4}-\d\d-\d\d$/.test(r?.pvm)&&!isNaN(new Date(r.pvm+'T12:00'))&&r.pvm<=today()?r.pvm:keepV.d,k:typeof r?.paino==='number'&&r.paino>=20&&r.paino<=400?r.paino:keepV.k,r:keepV.r,m:{...keepV.m}};let n=0;
  for(const i in BM){const v=r?.arvot?.[i];if(inR(i,v)){n++;if(i==='r')x.r=v;else x.m[i]=v}}
  bcSheet(x,null,n?`Claude luki kuvasta ${n===1?'yhden arvon':n+' arvoa'}. Vertaa lukuja raporttiin ennen tallennusta.`:'Kuvasta ei löytynyt arvoja. Kokeile tarkempaa kuvaa tai täytä arvot itse.');
}
/** Paino, tavoitepaino ja arvioitu kaloritarve. */
function bodyCard(){
  const G=P().nut,w=wNow(),tw=wGoal(),ok=G?.age&&G.h&&G.act&&w&&G.age>=18,use=ok?needOf({...G,w}):null,wks=use&&tw?weeksTo(w,tw,G.k-use):null;
  const r=(a,b,c)=>`<div class="row"><span class="nm"><b>${a}</b>${c?`<small>${c}</small>`:''}</span><span class="num">${b}</span></div>`;
  const fl=(P().bwlog||[]).filter(x=>x.r),fz=fl[fl.length-1],fd=fl.length>1?fz.r-fl[0].r:0;
  return`<section><div class="top"><h2>Paino ja kaloritarve</h2><button data-a="fGoal">${G||w?'Muokkaa':'Täytä'}</button></div>
  ${w||G?`${w?r('Paino',f(w,1)+' kg',G?.h?'Pituus '+f(G.h)+' cm':''):''}${tw?r('Tavoitepaino',f(tw,1)+' kg',w?(Math.abs(tw-w)<.05?'Saavutettu':`${f(Math.abs(tw-w),1)} kg jäljellä${wks?`, tällä tavoitteella noin ${wks===1?'viikko':wks+' viikkoa'}`:''}`):''):''}${fz?r('Rasvaprosentti',f(fz.r,1)+' %',`Rasvatonta painoa ${f(fz.k*(1-fz.r/100),1)} kg${Math.abs(fd)>=.05?`, ${f(Math.abs(fd),1)} prosenttiyksikköä ${fd<0?'vähemmän':'enemmän'} kuin alussa`:''}`):''}${use?r('Kaloritarve päivässä','noin '+kc(use),'Arvio, jolla paino pysyy samana'):''}${G?r('Päivätavoite',kc(G.k),use?(Math.abs(G.k-use)<50?'Sama kuin tarve':`${kc(Math.abs(G.k-use))} ${G.k<use?'alle':'yli'} tarpeen`):''):''}
  ${ok&&G.w&&Math.abs(w-G.w)>=2?`<p class="tip" style="margin-top:12px"><span>Painosi on muuttunut ${f(Math.abs(w-G.w),1)} kg tavoitteen laskemisen jälkeen.</span></p><button class="w" data-a="fGoal" data-x="uusi">Laske tavoite uudelleen</button>`:''}`:'<p>Täytä paino, pituus ja tavoitepaino, niin saat arvion päivän kaloritarpeesta.</p>'}
  ${bwForm()}</section>`;
}
/** Laskee kaloritarpeen lomakkeen tiedoista. Käsin muutettuja tavoitelukuja ei korvata. */
function goalCalc(force){
  const v={age:num($('ga').value),h:num($('gh').value),w:num($('gw').value),tw:num($('gt').value),sex:$('gs').value,act:+$('gc').value,goal:P().goal},b=$('gn'),full=v.age&&v.h>=120&&v.h<=230&&v.w>=30&&v.w<=300&&v.age<=100;
  ctx.calc=null;
  if(!full){b.innerHTML='<span>Täytä ikä, pituus ja paino, niin näet arvion kaloritarpeestasi.</span>';return}
  if(v.age<18){b.innerHTML='<span>Laskuri on tehty aikuisille. Kasvavan energiantarve on yksilöllinen, joten kysy sopiva määrä kouluterveydenhoitajalta tai ravitsemusterapeutilta.</span>';return}
  const g=ctx.calc=calcGoal(v),low=v.tw&&v.tw<minW(v.h),d=g.k-g.use,n=v.tw?weeksTo(v.w,v.tw,d):null;
  if(force||!ctx.own){for(const [i,k] of [['tk','k'],['tp','p'],['tc','c'],['tf','f']])$(i).value=g[k];ctx.own=false}
  b.innerHTML=`<span><b>Kaloritarpeesi on noin ${kc(g.use)} kcal päivässä.</b> ${low?`Tavoitepaino on pituudellesi alle normaalipainon alarajan (${minW(v.h)} kg), joten sovellus ei laske sille kalorivajetta. Keskustele tavoitteesta lääkärin tai ravitsemusterapeutin kanssa.`:`Ehdotus tavoitteeksi: ${kc(g.k)} kcal${Math.abs(d)<50?'':`, eli ${kc(Math.abs(d))} ${d<0?'alle':'yli'} tarpeen`}${n?`. Tavoitepainoon menee arviolta ${n===1?'viikko':n+' viikkoa'}`:''}.`}</span>`;
}
/** Viimeksi syödyt ruoat, samalla aterialla syödyt ensin. */
function recent(m){
  const seen={},r=[];
  for(let o=0;o>-45&&r.length<60;o--)for(const x of dayL(o).slice().reverse())if(!x.q1&&!seen[x.n]){seen[x.n]=1;r.push(x)}
  return[...r.filter(x=>x.m===m),...r.filter(x=>x.m!==m)].slice(0,12);
}
let fHits=[];
const mealSel=m=>`<label>Ateria<select id="fm">${MEALS.map((x,i)=>`<option value="${i}" ${i===m?'selected':''}>${x}</option>`).join('')}</select></label>`;
function fillFood(){
  const q=$('fq').value.trim();
  fHits=q?findFood(q,P().foods||[]):recent(ctx.fm);
  $('fl').innerHTML=(q||!fHits.length?'':'<h3 style="margin:16px 0 2px">Viimeksi syödyt</h3>')+(fHits.map((x,i)=>`<button class="row" data-a="fPick" data-x="${i}"><span class="nm"><b>${h(x.n)}</b><small>${q?`${kc(x.b[0])} kcal / 100 g, proteiinia ${gr(x.b[1])} g`:`${gr(x.g)} g, proteiinia ${gr(totOf(x)[1])} g`}</small></span><span class="num">${q?'':kc(totOf(x)[0])}</span></button>`).join('')||(q?'<p style="margin-top:14px">Ei osumia. Kokeile lyhyempää hakua tai lisää oma ruoka.</p>':'<p style="margin-top:14px">Hae esimerkiksi kaurapuuro, kananmuna tai banaani.</p>'));
}
/** Määrän valinta. x = ruoka, j = muokattavan rivin numero. */
function amtSheet(x,j){
  const F=x.u?x:foods().find(y=>y.n===x.n)||x,u=(F.u||[]).filter((a,i,l)=>l.findIndex(b=>b[1]===a[1])===i).slice(0,6),g=x.g||u[0]?.[1]||100;
  ctx={...ctx,food:{n:x.n,b:x.b,q1:x.q1},fj:j,own:(P().foods||[]).some(o=>o.n===x.n)};
  open(x.n,`${x.q1?'':`${u.length?`<div class="seg">${u.map(([n,w])=>`<button data-a="fG" data-x="${w}" aria-pressed="${w===g}">${n}<small>${gr(w)} g</small></button>`).join('')}</div>`:''}<label>Määrä grammoina<input id="fg" inputmode="decimal" value="${f(g,1)}"></label>`}<div class="kpi4" id="fp"></div>${mealSel(x.m??ctx.fm??0)}
  <button class="p w" data-a="fSave">${j==null?'Lisää':'Tallenna'}</button>${j==null?'':'<button class="t dan w" data-a="fDel">Poista</button>'}${j==null&&ctx.own?'<button class="t dan w" data-a="fDelOwn">Poista omista ruoista</button>':''}`);
  fPrev();
}
const fGram=()=>ctx.food.q1?100:num($('fg')?.value);
function fPrev(){const t=totOf({b:ctx.food.b,g:fGram()||0});$('fp').innerHTML=['kcal','proteiinia','hiilihydr.','rasvaa'].map((n,i)=>`<div><b>${i?gr(t[i])+' g':kc(t[0])}</b>${n}</div>`).join('');document.querySelectorAll('[data-a=fG]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.x===fGram()))}
/* Aterian arvio kuvasta tai kuvauksesta */
let shot=null,estC=null;
async function shrink(file,max=1280){
  const i=await createImageBitmap(file,{imageOrientation:'from-image'}),z=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');
  c.width=Math.round(i.width*z);c.height=Math.round(i.height*z);c.getContext('2d').drawImage(i,0,0,c.width,c.height);
  return{url:c.toDataURL('image/jpeg',.85),blob:await new Promise(r=>c.toBlob(r,'image/jpeg',.85))};
}
/* Omat kasvot: kuva rajataan soikioon siirtämällä ja suurentamalla. Talteen jää vain pieni rajattu kuva. */
const FW=240,FH=310;let fcs=null;
function faceSheet(){
  open('Omat kasvot nukelle',`${fcs?`<p>Siirrä ja suurenna kuvaa, kunnes kasvot täyttävät soikion. Reunat ja sävyt sulautetaan nuken päähän.</p><canvas id="fcv" width="${FW}" height="${FH}" role="img" aria-label="Rajattu kasvokuva"></canvas><label>Koko<input type="range" id="fz" min="1" max="6" step="0.01" value="${fcs.z}"></label>`:''}
  <label class="${fcs?'pickb':'pick'}">${fcs?'Valitse toinen kuva':'<b>Ota tai valitse kuva</b><span>Suoraan edestä otettu kuva sopii parhaiten</span>'}<input type="file" id="fcf" accept="image/*"></label>
  ${fcs?'<button class="p w go" style="margin-top:12px" data-a="faceOk">Käytä näitä kasvoja</button>':FACE?'<button class="t dan w" data-a="faceDel">Poista nykyiset kasvot</button>':''}<p class="m" style="margin-top:12px">${OWN?'Kuva jää vain tähän laitteeseen.':'Kuva tallentuu omiin tietoihisi. Muut eivät näe sitä.'} Se ei ole mukana varmuuskopiossa.</p>`);
  drawFace();
}
function drawFace(){
  const c=$('fcv');if(!c||!fcs)return;
  const {i}=fcs,k=Math.max(FW/i.width,FH/i.height)*fcs.z,w=i.width*k,h=i.height*k,mx=(w-FW)/2,my=(h-FH)/2;
  fcs.x=Math.max(-mx,Math.min(mx,fcs.x));fcs.y=Math.max(-my,Math.min(my,fcs.y));
  c.getContext('2d').drawImage(i,(FW-w)/2+fcs.x,(FH-h)/2+fcs.y,w,h);
}
async function pickFace(file){
  try{const b=await createImageBitmap(file,{imageOrientation:'from-image'}),z=Math.min(1,1200/Math.max(b.width,b.height)),i=document.createElement('canvas');
    i.width=Math.max(1,Math.round(b.width*z));i.height=Math.max(1,Math.round(b.height*z));const g=i.getContext('2d');g.fillStyle='#4a3028';g.fillRect(0,0,i.width,i.height);g.drawImage(b,0,0,i.width,i.height);fcs={i,x:0,y:0,z:1};if($('sh').open)faceSheet()}
  catch(e){toast('Kuvaa ei voitu avata. Kokeile toista kuvaa.')}
}
let fdr=null;
document.addEventListener('pointerdown',ev=>{if(ev.target.id!=='fcv'||!ev.isPrimary)return;const s=FW/ev.target.clientWidth;fdr={id:ev.pointerId,s,x:ev.clientX*s-fcs.x,y:ev.clientY*s-fcs.y};try{ev.target.setPointerCapture(ev.pointerId)}catch(_){}});
document.addEventListener('pointermove',ev=>{if(!fdr||ev.pointerId!==fdr.id||!fcs)return;fcs.x=ev.clientX*fdr.s-fdr.x;fcs.y=ev.clientY*fdr.s-fdr.y;drawFace()});
for(const t of ['pointerup','pointercancel'])document.addEventListener(t,ev=>{if(fdr&&ev.pointerId===fdr.id)fdr=null});
function estSheet(){
  open('Arvioi ateria',`${est.img?`<label class="pick" id="pk">${shot?`<img src="${shot.url}" alt="Valittu kuva ateriasta">`:'<b>Ota tai valitse kuva</b><span>Koko lautanen näkyviin, mieluiten vinosti ylhäältä</span>'}<input type="file" id="fi" accept="image/*"></label>`:''}
  <label>${est.img?'Lisätiedot, jos haluat':'Mitä söit?'}<input id="ft" maxlength="300" placeholder="${est.img?'Esim. paistettu voissa, kastikkeena kermaa':'Esim. 2 ruisleipää juustolla ja lasi maitoa'}" value="${h(ctx.ft||'')}"></label>
  <button class="p w" data-a="fRun">Arvioi</button><p class="m" style="margin-top:12px">${est.img?'Kuva lähetetään Claudelle arviota varten. Sitä ei tallenneta sovellukseen. ':''}Arvio käyttää Claude-tilisi käyttörajaa.</p>`);
}
const ERR={not_granted:'Claude ei saanut lupaa arvioida. Avaa sovellus uudelleen, jos haluat antaa luvan.',rate_limited:'Claude-tilisi käyttöraja on täynnä tai pyyntöjä tuli liikaa. Yritä myöhemmin uudelleen.',image_rejected:'Kuvaa ei voitu käyttää. Kokeile toista kuvaa.',session_expired:'Kirjaudu Claudeen uudelleen.',images_unavailable:'Kuvia ei voi lähettää tässä näkymässä. Kirjoita kuvaus.',sampling_disabled:'Claude ei ole käytettävissä tällä tilillä.'};
function estList(){
  const {l,v,t}=ctx.est;
  $('el2').innerHTML=l.map((x,i)=>`<div class="erow"><span class="nm"><b>${h(x.n)}</b><small id="ek${i}">${kc(totOf(x)[0])} kcal</small></span><input id="eg${i}" data-eg="${i}" inputmode="decimal" aria-label="${h(x.n)}, grammaa" value="${x.g}"><span>g</span><button data-a="eDel" data-x="${i}" aria-label="Poista ${h(x.n)}">×</button></div>`).join('');estSum();
}
const estSum=()=>{const s=sumOf(ctx.est.l);$('es').innerHTML=['kcal','proteiinia','hiilihydr.','rasvaa'].map((n,i)=>`<div><b>${i?gr(s[i])+' g':kc(s[0])}</b>${n}</div>`).join('')};
/* ---------- Treenin kirjaus ---------- */
function mkEx(s){const t=suggest(s);return{e:s.e,key:key(s),sch:s.sch,stage:t.stage,s:t.s,lo:t.lo,hi:t.hi,r:s.r,why:t.why,up:jump(s,t),nt:s.nt||'',slot:s.i??-1,sets:Array.from({length:t.s},()=>({k:t.k,r:null,d:false}))}}
let openI=null;
const curI=a=>{if(openI!=null&&a.ex[openI])return openI;if(openI===-1)return-1;const i=a.ex.findIndex(x=>x.sets.some(s=>!s.d));return openI=i};
function vSession(a){
  const dn=a.ex.reduce((n,x)=>n+x.sets.filter(s=>s.d).length,0),tot=a.ex.reduce((n,x)=>n+x.sets.length,0),c=curI(a);
  return`<div class="shead"><div class="in"><div class="top"><div><h1>${h(a.dayName)}</h1><p>${a.editId?'Muokkaat treeniä '+dstr(a.start):`<b>${dn}</b>/${tot} sarjaa, <span id="el">${elapsed(a)}</span>`}</p></div><button data-a="leave">${a.editId?'Peruuta':'Takaisin'}</button></div>
  <div class="pips">${a.ex.map(x=>`<i style="flex:${x.sets.length||1}"><u style="width:${x.sets.length?x.sets.filter(s=>s.d).length/x.sets.length*100:0}%"></u></i>`).join('')}</div></div></div>
  <div class="in" style="padding-top:14px">${a.ex.map((x,i)=>i===c?exCard(x,i):exMini(x,i)).join('')}
  <div class="fx" style="margin-top:14px"><button data-a="sAdd">Lisää liike</button>${a.editId?'':'<button data-a="swapT">Vaihda treeni</button>'}</div><label style="margin-top:16px">Muistiinpano<input id="note" value="${h(a.note||'')}" placeholder="Esim. olo, uni, kivut"></label>
  <button class="${dn&&dn===tot||a.editId?'y':''} w go" data-a="finish">${a.editId?'Tallenna muutokset':'Lopeta ja tallenna treeni'}</button>${a.editId?'':'<button class="t dan w" data-a="discard">Hylkää treeni</button>'}</div>`;
}
const elapsed=a=>Math.max(0,Math.floor((Date.now()-a.start)/60000))+' min';
setInterval(()=>{const e=$('el'),a=S.docs.active;if(e&&a)e.textContent=elapsed(a)},15000);
function exMini(x,i){
  const e=ex(x.e),n=x.sets.filter(s=>s.d).length,all=n&&n===x.sets.length;
  return`<button class="row ex-r mini ${all?'ok':''}" data-a="sOpen" data-x="${i}">${thumb(e.p)}<span class="nm"><b>${h(e.name)}</b><small>${all?x.sets.map(s=>byReps(e)?s.r:f(s.k)+'×'+s.r).join(', '):tg2({sch:x.sch,e:x.e},x)+(x.sets[0]?.k?', '+kgL(e,x.sets[0].k):'')}</small></span>${all?`<span class="done">${CK}</span>`:`<span class="num">${n}/${x.sets.length}</span>`}</button>`;
}
const a0=()=>S.docs.active.editId;
/** Vinkki kesken liikkeen: seuraavaan sarjaan enemmän tai vähemmän painoa. */
function tipHtml(x,i,e,ni){
  const l=x.sets[ni-1],n=x.sets[ni],st=step(e);if(a0()||!l||!n||!st||e.k==='t'||amr(x.sch)||l.k==null||n.k!==l.k)return'';
  const easy=l.r>=x.hi+2,hard=l.r<x.lo;if(!easy&&!hard||e.k==='bw'&&hard&&!l.k)return'';
  const g=easy===(e.k!=='as')?1:-1;
  return`<div class="tip"><span>${easy?`${l.r} toistoa on yli tavoitteen. Paino voi olla liian kevyt.`:`${l.r} toistoa jäi alle tavoitteen ${x.lo}. Paino voi olla liian raskas.`}</span><button data-a="kst" data-x="${i}:${g}">${g>0?'Lisää':'Vähennä'} ${f(st)} kg</button></div>`;
}
/* Painoasteikko: viivojen väli on liikkeen painon nousu. Vetäminen muuttaa kaikkia tekemättömiä sarjoja kuten + ja −. */
const RW=17,rulK=(e,k)=>k??(e.k==='bb'?P().bar??20:0);
function ruler(k,st,dx=0){
  const ev=[1.25,2.5,5].includes(st)?4:5,on=Math.abs(k/st-Math.round(k/st))<.01;let o='';
  for(let i=-12;i<=12;i++){const v=k+i*st;if(v<-.001)continue;const M=on?Math.round(v/st)%ev===0:i%ev===0,x=170+i*RW+dx;
    o+=`<rect x="${x-1.5}" y="${M?14:24}" width="3" height="${M?26:16}" rx="1.5" fill="#8d6152"/>${M?`<text x="${x}" y="58" text-anchor="middle">${f(v)}</text>`:''}`}
  return`<svg viewBox="0 0 340 62">${o}<rect x="168" y="0" width="4" height="40" rx="2" fill="#ffc06a"/></svg>`;
}
let rl=null;
document.addEventListener('pointerdown',ev=>{const el=ev.target.closest?.('.rul');if(!el||!ev.isPrimary)return;
  document.activeElement?.blur?.();
  const i=+el.dataset.i,j=+el.dataset.j,X=S.docs.active?.ex[i];if(!X)return;
  const k=rulK(ex(X.e),X.sets[j].k);rl={i,j,id:ev.pointerId,st:+el.dataset.st,k,v:k,x:ev.clientX,s:340/el.clientWidth};try{el.setPointerCapture(ev.pointerId)}catch(_){}});
document.addEventListener('pointermove',ev=>{if(!rl||ev.pointerId!==rl.id)return;
  const el=document.querySelector('.rul'),inp=$(`k-${rl.i}-${rl.j}`);if(!el||!inp){rl=null;return}
  const d=(ev.clientX-rl.x)*rl.s,n=Math.max(Math.ceil(-rl.k/rl.st),Math.round(-d/RW));rl.v=Math.max(0,rl.k+n*rl.st);
  const r=Math.max(-RW/2,Math.min(RW/2,d+n*RW));el.innerHTML=ruler(rl.v,rl.st,r);inp.value=f(rl.v)});
document.addEventListener('pointerup',ev=>{if(!rl||ev.pointerId!==rl.id)return;const q=rl;rl=null;if(q.v===q.k){render();return}act(a=>a.ex[q.i].sets.forEach(s=>{if(!s.d)s.k=q.v}))});
document.addEventListener('pointercancel',ev=>{if(rl&&ev.pointerId===rl.id){rl=null;render()}});
function exCard(x,i){
  const e=ex(x.e),ni=x.sets.findIndex(s=>!s.d),nx=x.sets[ni]||x.sets[x.sets.length-1],all=x.sets.length&&ni<0,ti=e.k==='t';
  const last=hist(x.e).find(q=>q.w.id!==S.docs.active.editId);
  return`<article class="ex" id="ex-${i}"><header><div class="nm"><h3>${h(e.name)}</h3><span class="m">${tg2({sch:x.sch,e:x.e},x)}, lepo ${x.r} s</span></div><button data-a="techS" data-x="${h(x.e)}">Ohje</button></header><div class="stage">${hot(PAT[e.p]?.[1]||{},1)}<button class="tkbtn" data-a="techS" data-x="${h(x.e)}" aria-label="Näytä tekniikka: ${h(e.name)}">${animHtml(e,1)}</button></div>
  <p class="why">${chip(e,x.up)}${h(x.why)}${last?` <span class="m">${dstr(last.w.start,{day:'numeric',month:'numeric'})}: ${setsT(e,last.sets)}</span>`:''}${x.nt&&!x.nt.startsWith('Lis')?' '+h(x.nt)+'.':''}</p>
  ${x.sets.map((s,j)=>{const am=amr(x.sch)&&j===x.sets.length-1,cu=j===ni&&!a0(),st=step(e),K=`<input id="k-${i}-${j}" data-k="${i}:${j}" inputmode="decimal" autocomplete="off" aria-label="Sarja ${j+1}, ${e.k==='as'?'avustus':'paino'} kg" value="${s.k==null?'':f(s.k)}" placeholder="–">`,R=`<input id="r-${i}-${j}" data-r="${i}:${j}" inputmode="numeric" autocomplete="off" aria-label="Sarja ${j+1}, ${ti?'sekunnit':'toistot'}" value="${s.r??''}" placeholder="${am?x.lo+'+':x.hi}">`;
    if(!cu)return`<div class="set ${s.d?'d':''}"><b>${j+1}</b>${ti?'<span></span><i></i>':K+'<i>kg ×</i>'}${R}<button class="ck" data-a="ck" data-x="${i}:${j}" aria-pressed="${s.d}" aria-label="Sarja ${j+1} tehty">${CK}</button></div>`;
    const b=s.r??(am?x.lo:x.hi),u=ti?5:1;
    return`<div class="set cur"><b>Sarja ${j+1} / ${x.sets.length}</b>${ti?'':`<div class="kg">${st?`<button data-a="kst" data-x="${i}:-1" aria-label="Vähennä ${f(st)} kg">−${f(st)}</button>`:'<span></span>'}${K}${st?`<button data-a="kst" data-x="${i}:1" aria-label="Lisää ${f(st)} kg">+${f(st)}</button>`:'<span></span>'}</div><small>${e.k==='as'?'Avustus, kg':e.k==='bw'?'Lisäpaino, kg':e.k==='db'?'kg kummassakin kädessä':'kg'}</small>${st?`<div class="rul" data-i="${i}" data-j="${j}" data-st="${st}" aria-hidden="true">${ruler(rulK(e,s.k),st)}</div>`:''}${e.k==='bb'&&s.k!=null?`<div class="rackp">${pic(e,s.k)}<p>${plTxt(s.k)}</p></div>`:''}`}
    <div class="rp">${[-2,-1,0,1,2].map(g=>g?b+g*u>0?`<button data-a="rst" data-x="${i}:${g*u}" aria-label="${b+g*u} ${ti?'sekuntia':'toistoa'}">${b+g*u}</button>`:'<span></span>':R).join('')}</div><small>${ti?'Sekunnit':'Toistot'}</small><button class="ck go" data-a="ck" data-x="${i}:${j}" aria-pressed="false">Sarja ${j+1} tehty</button></div>`}).join('')}
 ${tipHtml(x,i,e,ni)}${works().length||all?'':`<p class="m" style="margin:8px 0">Jos toistoja tuli eri määrä kuin tavoite, valitse oikea luku ennen kuin merkitset sarjan tehdyksi.</p>`}
  <div class="fx" style="margin-top:8px"><button data-a="addSet" data-x="${i}">Lisää sarja</button><button data-a="sMenu" data-x="${i}">Vaihda liike</button></div></article>`;
}
const act=(fn,re=true)=>{const a=clone(S.docs.active);fn(a);a.at=Date.now();put('active',a);if(re){const y=scrollY;render();scrollTo(0,y)}};
/* Lepoajastin */
let rest=null,rti=0,ac=null;
try{rest=JSON.parse(localStorage.getItem(LS+'r'))}catch(e){}
if(rest&&rest.end<Date.now()-6e4)rest=null;
const saveR=()=>{try{localStorage.setItem(LS+'r',JSON.stringify(rest))}catch(e){}};
function startRest(s){rest={end:Date.now()+s*1000,tot:s,rang:false};saveR();paintRest()}
function beep(){try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}
  try{[0,.25].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.2;o.connect(g).connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.15)})}catch(e){}}
function paintRest(){
  const el=$('rest');clearTimeout(rti);
  if(!rest||!inS||!S.docs.active){el.hidden=true;return}
  const l=Math.ceil((rest.end-Date.now())/1000);
  if(l<=0&&!rest.rang){rest.rang=true;saveR();if(l>-3)beep()}
  if(l<-60){rest=null;saveR();el.hidden=true;return}
  el.hidden=false;el.className=l<=0?'go':'';
  if(!el.firstChild)el.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27"/><circle class="pg" cx="32" cy="32" r="27" pathLength="100"/></svg><b></b><button data-a="rAdd" data-x="-15" aria-label="Lyhennä lepoa 15 sekuntia">−15</button><button data-a="rAdd" data-x="15" aria-label="Pidennä lepoa 15 sekuntia">+15</button><button data-a="rEnd">Ohita</button>';
  el.querySelector('.pg').style.strokeDashoffset=100-Math.max(0,Math.min(100,(rest.end-Date.now())/10/(rest.tot||90)));
  el.querySelector('b').textContent=l>0?Math.floor(l/60)+':'+String(l%60).padStart(2,'0'):'Nosta!';
  rti=setTimeout(paintRest,250);
}
/* ---------- Ikkunat ---------- */
let ctx={};
const open=(t,b)=>{const d=$('sh');d.innerHTML=`<div class="top"><h2 style="margin:0">${h(t)}</h2><button data-a="close">Sulje</button></div>${b}`;if(!d.open)d.showModal();d.scrollTop=0;animKick(ex)};
const close=()=>{if($('sh').open)$('sh').close()};
let tt=0,undo=null;
function toast(m,u){undo=u||null;$('toast').innerHTML=`<span>${h(m)}</span>${u?'<button data-a="undo">Kumoa</button>':''}`;$('toast').className='on';clearTimeout(tt);tt=setTimeout(()=>$('toast').className='',u?7000:3500)}
const tech=(e,mid='')=>`${animHtml(e)}${mid}${techHtml(e)}<p class="m">Lihakset: ${h(Object.keys(PAT[e.p]?.[1]||{}).join(', ').toLowerCase())}. <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.name+' tekniikka')}" target="_blank" rel="noopener">Etsi myös video</a></p>`;
function techSheet(id,back){const e=ex(id);open(e.name,tech(e)+(back?'<button class="w" data-a="lib">Takaisin liikkeisiin</button>':''))}
/** Liikkeen seuraava paino, viimeiset kerrat ja siirtyminen kirjaukseen. */
function weightBox(s,di){
  const e=ex(s.e),t=suggest(s),H=hist(s.e).slice(0,3),a=S.docs.active,d=daysOf(P().prog)[di];
  const here=a&&a.prog===P().prog&&a.day===di;
  return`<div class="wt"><div class="top"><div><small>Seuraava kerta</small><b>${e.k==='t'||t.k==null?tg2(s,t):kgL(e,t.k)}</b></div>${chip(e,jump(s,t))}</div><p>${h(t.why)}</p>
  ${H.map(x=>`<div class="row"><span>${dstr(x.w.start,{day:'numeric',month:'numeric'})}</span><span class="num">${setsT(e,x.sets)}</span></div>`).join('')}
  <button class="y w" data-a="logS">${here?'Jatka treeniä ja kirjaa':a?'Jatka kesken olevaa treeniä: '+h(a.dayName):'Aloita '+h(d.n.length<3?'Treeni '+d.n:d.n)+' ja kirjaa painot'}</button></div>`;
}
function slotSheet(di,i){
  const s=daysOf(P().prog)[di].x[i],r=resolve(daysOf(P().prog)[di])[i],e=ex(r.e);ctx={m:'slot',di,i};
  open(e.name,`${tech(e,r.miss?'':weightBox(r,di))}<h3 style="margin:22px 0 10px">Muokkaa ohjelmaa</h3><button class="w" data-a="pickAlt">Vaihda liike</button>
  <div class="g2" style="margin-top:16px"><label>Sarjat<input id="xs" inputmode="numeric" value="${s.s}"></label><label>Lepo, sekuntia<input id="xr" inputmode="numeric" value="${s.r}"></label><label>${e.k==='t'?'Sekunnit':'Toistot'} vähintään<input id="xlo" inputmode="numeric" value="${r.lo}"></label><label>Enintään<input id="xhi" inputmode="numeric" value="${r.hi}"></label></div>
  <label>Painon nousu<select id="xsch">${[['dbl','Ensin toistot, sitten paino'],['lin','Lisää painoa joka kerta'],['linb','Joka kerta, nopea kevennys'],['g1','GZCLP, raskas'],['g2','GZCLP, keskiraskas'],['g3','GZCLP, kevyt']].map(([k,n])=>`<option value="${k}" ${r.sch===k?'selected':''}>${n}</option>`).join('')}</select></label>
  <button class="p w" data-a="saveSlot">Tallenna</button><div class="fx" style="margin-top:10px"><button data-a="mv" data-x="-1">Siirrä ylös</button><button data-a="mv" data-x="1">Siirrä alas</button><button class="dan" data-a="rmSlot">Poista</button></div>`);
}
let altQ='';
function altSheet(cur){ // liikkeen valinta: vastaavat ensin
  ctx.cur=cur;altQ='';const e=cur?ex(cur):null;
  open(e?'Vaihda: '+e.name:'Lisää liike',`<input id="aq" type="search" placeholder="Hae liikettä tai laitetta" aria-label="Hae liikettä"><div id="al" style="margin:8px 0 14px"></div>
  <details><summary>Lisää oma liike tai laite</summary><label>Nimi<input id="cn" placeholder="Esim. Technogym rintaprässi"></label><label>Liikkeen tyyppi<select id="cp">${Object.entries(PAT).map(([k,x])=>`<option value="${k}" ${e&&e.p===k?'selected':''}>${x[0]}</option>`).join('')}</select></label><label>Vastus<select id="ck">${[['m','Laite'],['c','Talja'],['bb','Levytanko'],['db','Kaksi käsipainoa'],['d1','Yksi paino'],['bw','Kehonpaino'],['t','Aika']].map(([k,n])=>`<option value="${k}">${n}</option>`).join('')}</select></label><button class="p w" data-a="addCustom">Lisää ja valitse</button></details>
  ${e?`<button class="w dan" style="margin-top:12px" data-a="hideEx" data-x="${h(e.id)}">Tätä ei ole salillani</button><p class="m" style="margin-top:6px">Liike vaihtuu kaikissa ohjelmissa. Voit palauttaa sen asetuksista.</p>`:''}`);
  fillAlt();
}
function fillAlt(){
  const p=P(),q=altQ.toLowerCase().trim(),e=ctx.cur?ex(ctx.cur):null;let l;
  if(q)l=allEx().filter(x=>(x.name+' '+(PAT[x.p]?.[0]||'')+' '+x.eq.map(k=>EQ[k]).join(' ')).toLowerCase().includes(q));
  else l=e?alts(e):ctx.m==='view'?allEx():allEx().filter(x=>has(x));
  l=l.filter(x=>x.id!==ctx.cur);
  $('al').innerHTML=l.slice(0,q||e?40:200).map(x=>`<button class="row ex-r" data-a="choose" data-x="${h(x.id)}">${thumb(x.p)}<span class="nm"><b>${h(x.name)}</b><small>${h(PAT[x.p]?.[0]||'')}${x.eq.length?', '+x.eq.map(k=>EQ[k]).join(', '):''}</small></span>${has(x)?'':'<small>ei salillasi</small>'}</button>`).join('')||'<p>Ei osumia. Voit lisätä oman liikkeen alta.</p>';
}
/* Treenin vaihto: oman ohjelman muu päivä tai kertatreeni toisesta ohjelmasta */
const dayRow=(id,d,i,note)=>`<button class="row ex-r" data-a="pickT" data-x="${h(id)}:${i}"><i class="ltr">${ltr(d.n,i)}</i><span class="nm"><b>${h(d.n.length<3?'Treeni '+d.n:d.n)}</b><small>${h(d.x.length?resolve(d).filter(s=>!s.miss).slice(0,3).map(s=>ex(s.e).name).join(', '):'Ei liikkeitä')}</small></span>${note?`<span class="num"><small>${note}</small></span>`:''}</button>`;
const cards=()=>{const p=P();return`<div class="cards">${[...rank(p),...(p.own||[])].filter(x=>x.id!==p.prog).map(x=>{const n=x.min?x.min===x.max?x.min:x.min+'–'+x.max:x.d.length;return`<button class="card" data-a="viewProg" data-x="${x.id}"><b>${h(x.name)}</b><span>${h(x.split)}</span><span class="n"><strong>${n}</strong> päivää viikossa</span></button>`}).join('')}</div>`};
/* Sarja- ja toistotyyli koko ohjelmaan. Isot liikkeet, eristävät liikkeet: [sarjat, ala, ylä, tapa, lepo] */
const STYLES={
  s55:['Voima, 5 × 5','Raskas paino ja pitkät lepotauot.',[5,5,5,'lin',180],[3,8,12,'dbl',75]],
  s35:['Voima, 3 × 5','Lyhyempi voimatreeni, painoa lisää joka kerta.',[3,5,5,'lin',180],[3,8,12,'dbl',75]],
  s46:['Voima ja lihas, 4 × 6–8','Raskasta, mutta enemmän toistoja.',[4,6,8,'dbl',150],[3,8,12,'dbl',75]],
  s38:['Lihaskasvu, 3 × 8–12','Keskiraskas paino, enemmän työtä lihakselle.',[3,8,12,'dbl',90],[3,10,15,'dbl',60]],
  s312:['Kestävyys, 3 × 12–15','Kevyt paino ja lyhyt lepo.',[3,12,15,'dbl',60],[3,15,20,'dbl',45]]
};
const BIG=['squat','lunge','hinge','hpush','incl','vpush','hpull','vpull','glute'];
function styleSheet(){
  const c=(P().styles||{})[P().prog]||'';
  open('Sarjat ja toistot',`<p>Muuttaa ohjelman <b>${h(progOf(P().prog).name)}</b> kaikki treenit. Liikkeet pysyvät samoina, ja painot lasketaan uudelle toistomäärälle.</p>
  <div class="stl">${opt('setStyle','',!c,'Ohjelman omat','Alkuperäiset sarjat ja toistot.')}${Object.entries(STYLES).map(([k,x])=>opt('setStyle',k,c===k,x[0],x[1])).join('')}</div>
  <p class="m" style="margin-top:12px">Voimatyyleissä pienet liikkeet, kuten hauiskääntö, tehdään 8–12 toistolla.</p>`);
}
const patOf=id=>ex(id).p;
const lacks=()=>{const p=P(),d=daysOf(p.prog);return d.length?gaps(d,progOf(p.prog).min||p.days,patOf):[]};
const coreBtn=()=>{const l=lacks();return l.length?`<div class="gap"><p><b>Vähän tai ei lainkaan:</b> ${l.map(m=>m.toLowerCase()).join(', ')}</p><button class="p w" data-a="addCore">Täydennä koko kehon ohjelmaksi</button></div>`:''};
function swapSheet(){
  const p=P(),nx=nextDay(),a=S.docs.active,on=inS&&a,cur=on?a.prog+':'+a.day:p.prog+':'+selDay;
  open('Vaihda treeni',`${on?'':`<div class="g2" style="margin-bottom:22px"><button class="y" data-a="progs">Vaihda koko ohjelma</button><button class="p" data-a="styles">Vaihda sarjat ja toistot</button></div>`}<h3>${h(progOf(p.prog).name)}</h3>${daysOf(p.prog).map((d,i)=>dayRow(p.prog,d,i,p.prog+':'+i===cur?'valittuna':i===nx?'seuraava':'')).join('')}
  <h3 style="margin-top:24px">Kertatreeni toisesta ohjelmasta</h3><p class="m" style="margin:4px 0 0">Oma ohjelmasi jatkuu tämän jälkeen samasta kohdasta.</p>
  ${[...rank(p),...(p.own||[])].filter(x=>x.id!==p.prog).map(x=>`<details><summary>${h(x.name)}</summary>${daysOf(x.id).map((d,i)=>dayRow(x.id,d,i,x.id+':'+i===cur?'valittuna':'')).join('')}</details>`).join('')}`);
}
function startDay(id,i){const d=daysOf(id)[i];rest=null;saveR();close();lastV='';begin(d.n.length<3?'Treeni '+d.n:d.n,i,resolve(d).filter(s=>!s.miss).map(mkEx),id)}
const editDays=fn=>{let r;setP(p=>{p.edits=p.edits||{};const d=p.edits[p.prog]||clone([...PROGS,...(p.own||[])].find(x=>x.id===p.prog).d);r=fn(d);p.edits[p.prog]=d});return r};
/* Kellon tiedot (esim. Huawei Health) treenille: hw {c: kcal, a: keskisyke, t: minuutit} */
let hwSel='c';
function hwSheet(id,x,note){
  const w=works().find(y=>y.id===id);if(!w)return;ctx={hw:id};x=x||w.hw||{};
  open('Kellon tiedot',`<p>${h(w.dayName)}, ${dstr(w.start)} Katso luvut kellosta tai esimerkiksi Huawei Healthista. Täytä ne, jotka tiedät.</p>${note?`<p class="tip"><span>${h(note)}</span></p>`:''}
  ${est?.img?'<label class="pickb" style="margin-bottom:10px">Lue luvut kuvakaappauksesta<input type="file" id="hwf" accept="image/*"></label><p class="m">Kuva lähetetään Claudelle lukemista varten. Sitä ei tallenneta sovellukseen.</p>':''}
  ${HW.map(m=>`<label>${m[1]}, ${m[5]}<input id="hw-${m[0]}" inputmode="numeric" autocomplete="off" value="${x[m[0]]??''}"></label>`).join('')}
  <button class="p w" data-a="hwSave">Tallenna</button>${w.hw?'<button class="t dan w" data-a="hwDel">Poista kellon tiedot</button>':''}<p class="m" style="margin-top:12px">Kaloreita ei lisätä päivän ruokatavoitteeseen, sillä treenit ovat mukana jo kaloritarpeen arviossa.</p>`);
}
const hwRead=()=>Object.fromEntries(HW.map(m=>[m[0],num($('hw-'+m[0]).value)]).filter(x=>x[1]!=null));
async function hwScan(file){
  const id=ctx.hw,keepV=hwRead(),me=ctx;let g;
  try{g=await shrink(file,2000)}catch(e){return toast('Kuvaa ei voitu avata. Kokeile toista kuvaa.')}
  if(ctx!==me)return;const C=estC=new AbortController(),cx=ctx={hwid:id,keepV};
  open('Luetaan kuvaa',`<div class="pick"><img src="${g.url}" alt="Valittu kuvakaappaus"></div><p role="status">Claude lukee luvut kuvasta. Tässä voi mennä minuutti.</p><button class="w" data-a="hwStop">Keskeytä</button>`);
  let r;try{r=await est.run(HWREAD,{images:g.blob,signal:C.signal})}catch(e){if(C.signal.aborted||ctx!==cx)return;hwSheet(id,keepV);return toast(ERR[e?.code]||'Lukeminen ei onnistunut. Yritä uudelleen.')}
  if(C.signal.aborted||ctx!==cx||!$('sh').open)return;
  const v=cleanHw({c:r?.kalorit,a:r?.keskisyke,t:typeof r?.minuutit==='number'?Math.round(r.minuutit):null}),w=works().find(y=>y.id===id),wd=w&&new Date(w.start),day=wd&&`${wd.getFullYear()}-${String(wd.getMonth()+1).padStart(2,'0')}-${String(wd.getDate()).padStart(2,'0')}`;
  const other=/^\d{4}-\d\d-\d\d$/.test(r?.pvm)&&day&&r.pvm!==day&&!isNaN(new Date(r.pvm+'T12:00'));
  hwSheet(id,{...keepV,...v},v?`Vertaa lukuja kuvaan ennen tallennusta.${other?` Huomaa, että kuvan päivä on ${dstr(r.pvm+'T12:00')}, mutta treeni on eri päivältä.`:''}`:'Kuvasta ei löytynyt treenin lukuja. Kokeile toista kuvaa tai täytä luvut itse.');
}
/** Kellon tietojen kehitys Kehitys-välilehdellä. */
function hwCard(ws){
  const l=ws.filter(w=>w.hw),last=ws[0];
  if(!l.length)return`<section><h2>Kellon tiedot</h2><p>Lisää treeniin kellon mittaamat kalorit, keskisyke ja kesto, niin näet niiden kehityksen tässä.</p><button class="w" data-a="hwOpen" data-x="${last.id}">Lisää viimeisimpään treeniin</button></section>`;
  const ms=HW.filter(m=>l.some(w=>w.hw[m[0]]!=null));if(!ms.some(m=>m[0]===hwSel))hwSel=ms[0][0];const M=HW.find(m=>m[0]===hwSel),v=l.filter(w=>w.hw[hwSel]!=null&&w.start>Date.now()-30*864e5).map(w=>w.hw[hwSel]);
  return`<section><h2>Kellon tiedot</h2><div class="seg">${ms.map(m=>`<button data-a="hwM" data-x="${m[0]}" aria-pressed="${m[0]===hwSel}">${m[1]}</button>`).join('')}</div><div class="rd" id="rd4"></div><svg class="ch" id="c4" role="img" aria-label="${M[1]} treeneittäin"></svg>${v.length?`<p class="m">Keskimäärin ${f(v.reduce((a,b)=>a+b,0)/v.length,0)} ${M[5]} treenissä, viimeiset 30 päivää.</p>`:''}${last.hw?'':`<button class="w" data-a="hwOpen" data-x="${last.id}">Lisää viimeisimpään treeniin</button>`}</section>`;
}
function wSheet(id){const w=works().find(x=>x.id===id);if(!w)return;ctx={id};
  open(w.dayName,`<p>${dstr(w.start,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}${w.note?'<br>'+h(w.note):''}</p>${w.q?`<p>Merkitty tehdyksi ilman painoja. Kun kirjaat painot, sovellus osaa ehdottaa niitä ensi kerralla.</p>${w.q.map(([e,n])=>`<div class="row"><span><b>${h(ex(e)?.name||'Poistettu liike')}</b></span><span>${n} sarjaa</span></div>`).join('')}`:''}${w.ex.map(x=>`<div class="row"><span><b>${h(ex(x.e).name)}</b>${x.sets.filter(s=>s.d).map(s=>ex(x.e).k==='t'?s.r+' s':(byReps(ex(x.e))&&!s.k?s.r:f(s.k)+'×'+s.r)).join(', ')}</span></div>`).join('')}${w.hw?`<div class="kpi" style="margin-top:14px">${HW.filter(m=>w.hw[m[0]]!=null).map(m=>`<div><b>${f(w.hw[m[0]])}</b>${m[4]}</div>`).join('')}</div>`:''}<button class="w" style="margin-top:14px" data-a="hwOpen" data-x="${h(id)}">${w.hw?'Muokkaa kellon tietoja':'Lisää kellon tiedot'}</button><div class="fx" style="margin-top:14px">${w.q?'<button data-a="fillW">Kirjaa painot</button>':'<button data-a="editW">Muokkaa</button>'}<button class="dan" data-a="delW">Poista</button></div>`)}
function begin(name,day,xs,prog){openI=null;inS=true;put('active',{start:Date.now(),prog:prog||P().prog,day,dayName:name,ex:xs,note:'',at:Date.now()});render()}
function csv(){const q=s=>'"'+String(s??'').replace(/^[=+@-]/,"'$&").replace(/"/g,'""')+'"';return'\ufeffPäivä;Treeni;Liike;Sarja;Paino kg;Toistot tai sekunnit\n'+works().slice().reverse().flatMap(w=>w.ex.flatMap(x=>x.sets.map((s,j)=>[dstr(w.start,{day:'numeric',month:'numeric',year:'numeric'}),q(w.dayName),q(ex(x.e).name),j+1,String(s.k??'').replace('.',','),s.r].join(';')))).join('\n')}

/* ---------- Toiminnot ---------- */
const A={
  tab(x){fOff=wOff=0;if(location.hash.slice(1)!==x)location.hash=x;selDay=null;lastV='';render()},
  close,undo(){if(undo)undo();undo=null;$('toast').className='';render()},
  oGoal(x){O.goal=x;O.pick=null;render()},oDays(x){O.days=+x;O.pick=null;render()},oLvl(x){O.level=+x;O.pick=null;render()},
  oPre(x){O.pre=x;O.equip=PRESET[x][1];O.pick=null;render()},oPick(x){O.pick=x;render()},
  oGo(x){put('profile',{goal:O.goal,level:O.level,days:O.days,equip:[...O.equip],prog:x,edits:{},own:[],targets:[],steps:{},bar:20,custom:[],noex:[],bwlog:[]});selDay=null;location.hash='tanaan';render()},
  day(x){selDay=+x;const y=scrollY;render();scrollTo(0,y)},pday(x){pDay=+x;const y=scrollY;render();scrollTo(0,y)},
  slot(x){const [d,i]=x.split(':').map(Number);slotSheet(d,i)},
  saveSlot(){const n=(i,a,b)=>Math.max(a,Math.min(b,Math.round(num($(i).value)||a)));const s=n('xs',1,12),r=n('xr',0,900);let lo=n('xlo',1,600),hi=n('xhi',1,600);if(hi<lo)[lo,hi]=[hi,lo];const sch=$('xsch').value,{di,i}=ctx;
    const rs=resolve(daysOf(P().prog)[di])[i];
    editDays(d=>{const o=d[di].x[i];if(rs.from&&(rs.lo!==lo||rs.hi!==hi||rs.sch!==sch))o.e=rs.e;Object.assign(o,{s,r,lo,hi,sch});delete o.o});close();render();toast('Tallennettu')},
  rmSlot(){const {di,i}=ctx,b=clone(P());editDays(d=>d[di].x.splice(i,1));close();render();toast('Liike poistettu',()=>put('profile',b))},
  mv(x){const {di,i}=ctx,j=i+ +x;const n=daysOf(P().prog)[di].x.length;if(j<0||j>=n)return;editDays(d=>{const a=d[di].x;[a[i],a[j]]=[a[j],a[i]]});ctx.i=j;render();toast('Siirretty paikkaan '+(j+1)+'/'+n)},
  pickAlt(){altSheet(resolve(daysOf(P().prog)[ctx.di])[ctx.i].e)},
  addEx(){ctx={m:'add',di:pDay};altSheet(null)},
  choose(id){
    if(ctx.m==='view')return techSheet(id,1);
    const e=ex(id),{m}=ctx;
    if(!has(e))setP(p=>{p.noex=(p.noex||[]).filter(x=>x!==id);e.eq.forEach(q=>p.equip.includes(q)||p.equip.push(q))});
    const fit=(o,was)=>{const w=was&&ex(was);if(e.k==='t'&&w?.k!=='t')Object.assign(o,{lo:20,hi:60,sch:'dbl'});else if(w?.k==='t'&&e.k!=='t')Object.assign(o,{lo:8,hi:12,sch:'dbl'})};
    const nw=()=>{const o={e:id,s:3,lo:8,hi:12,sch:'dbl',r:90,nt:''};fit(o);return o};
    if(m==='slot')editDays(d=>{const o=d[ctx.di].x[ctx.i],was=o.e;o.e=id;fit(o,was)});
    else if(m==='add')editDays(d=>d[ctx.di].x.push(nw()));
    else if(m==='sadd'){act(a=>a.ex.push(mkEx(nw())),false);openI=S.docs.active.ex.length-1}
    else if(m==='ses'){
      const c=S.docs.active.ex[ctx.i],o={e:id,s:c.s,lo:c.lo,hi:c.hi,sch:c.sch,r:c.r,nt:'',i:c.slot},was=c.e;
      const src=daysOf(S.docs.active.prog)[S.docs.active.day]?.x[c.slot];if(src)Object.assign(o,{s:src.s,lo:src.lo,hi:src.hi,sch:src.sch});fit(o,was);
      act(a=>{const n=mkEx(o),dn=a.ex[ctx.i].sets.some(s=>s.d);if(dn){a.ex[ctx.i].sets=a.ex[ctx.i].sets.filter(s=>s.d);a.ex.splice(ctx.i+1,0,n);openI=ctx.i+1}else a.ex[ctx.i]=n},false);
      if(ctx.perm&&src&&S.docs.active.prog===P().prog)editDays(d=>{const q=d[S.docs.active.day].x[c.slot];if(q){q.e=id;fit(q,was)}});
    }
    close();render();toast(e.name+(m==='add'||m==='sadd'?' lisätty':' vaihdettu'))},
  addCustom(){const n=$('cn').value.trim();if(!n){$('cn').focus();return toast('Anna liikkeelle nimi')}const id='o_'+uid();setP(p=>{p.custom=p.custom||[];p.custom.push({id,name:n.slice(0,60),p:$('cp').value,k:$('ck').value,eq:[]})});A.choose(id)},
  hideEx(id){const b=clone(P());setP(p=>{p.noex=[...(p.noex||[]),id]});
    if(ctx.m==='ses'){const al=alts(ex(id))[0];if(al){ctx.perm=false;return A.choose(al.id)}}
    close();render();toast('Liike piilotettu ja korvattu',()=>put('profile',b))},
  unhide(id){setP(p=>{p.noex=p.noex.filter(x=>x!==id)});render()},
  addDay(){const n=daysOf(P().prog).length;editDays(d=>d.push({n:'Päivä '+(n+1),x:[]}));pDay=n;render();A.editDay()},
  editDay(){const d=daysOf(P().prog)[pDay];open('Muokkaa päivää',`<label>Nimi<input id="dn" value="${h(d.n)}"></label><button class="p w" data-a="saveDay">Tallenna</button><div class="fx" style="margin-top:10px"><button data-a="mvDay" data-x="-1">Aiemmaksi</button><button data-a="mvDay" data-x="1">Myöhemmäksi</button><button class="dan" data-a="rmDay">Poista päivä</button></div>`)},
  saveDay(){const v=$('dn').value.trim().slice(0,40);if(v)editDays(d=>d[pDay].n=v);close();render()},
  mvDay(x){const j=pDay+ +x;if(j<0||j>=daysOf(P().prog).length)return;editDays(d=>{[d[pDay],d[j]]=[d[j],d[pDay]]});pDay=j;selDay=null;close();render()},
  rmDay(){const b=clone(P());editDays(d=>d.splice(pDay,1));pDay=0;selDay=null;close();render();toast('Päivä poistettu',()=>put('profile',b))},
  resetProg(){const b=clone(P());setP(p=>{delete p.edits[p.prog];if(p.styles)delete p.styles[p.prog]});pDay=0;selDay=null;render();toast('Ohjelma palautettu',()=>put('profile',b))},
  viewProg(id){const p=progOf(id);open(p.name,`<p>${h(p.split)}. ${h(p.info)}</p>${p.rule?`<p>${h(p.rule)}</p>`:''}<button class="y w" data-a="useProg" data-x="${id}">Ota käyttöön</button>${daysOf(id).map(d=>`<h3 style="margin:18px 0 2px">${h(d.n)}</h3>${resolve(d).map(s=>`<div class="row"><span>${h(ex(s.e).name)}${s.from?`<span class="sw">Alun perin ${h(ex(s.from).name)}</span>`:''}</span><span class="num">${tg2(s,s)}</span></div>`).join('')}`).join('')}${p.src?`<p class="m" style="margin-top:14px">Pohjana: <a href="${h(p.src[1])}" target="_blank" rel="noopener">${h(p.src[0])}</a></p>`:`<button class="dan w" style="margin-top:14px" data-a="rmProg" data-x="${id}">Poista ohjelma</button>`}`)},
  useProg(id){const p=progOf(id);setP(q=>{q.prog=id;if(p.min!=null)q.days=Math.max(p.min,Math.min(p.max,q.days))});pDay=0;selDay=null;close();lastV='';render();toast(p.name+' käytössä')},
  rmProg(id){const b=clone(P());setP(p=>{p.own=p.own.filter(x=>x.id!==id);delete p.edits[id]});close();render();toast('Ohjelma poistettu',()=>put('profile',b))},
  copyProg(){A.newProg(null,1)},
  newProg(_,c){ctx={copy:!!c};open(c?'Kopioi omaksi ohjelmaksi':'Uusi ohjelma',`<label>Nimi<input id="pn" value="${c?h(progOf(P().prog).name+', oma'):'Oma ohjelma'}"></label><button class="p w" data-a="mkProg">Luo ohjelma</button>`)},
  mkProg(){const n=$('pn').value.trim().slice(0,40)||'Oma ohjelma',id='o_'+uid(),d=ctx.copy?clone(daysOf(P().prog)):[{n:'Päivä 1',x:[]}],r=ctx.copy?progOf(P().prog):{};setP(p=>{p.own=[...(p.own||[]),{id,name:n,split:'Oma ohjelma',info:'Muokkaa päiviä ja liikkeitä vapaasti.',d,...(r.rule?{rule:r.rule,src:r.src}:{})}];p.prog=id});if(ctx.copy&&r.rule)setP(p=>{const o=p.own.find(x=>x.id===id);o.own=true});pDay=0;selDay=null;close();lastV='';render()},
  start(){const d=daysOf(P().prog)[selDay],xs=resolve(d).filter(s=>!s.miss);if(!xs.length)return toast('Lisää päivään ensin liikkeitä');begin(d.n.length<3?'Treeni '+d.n:d.n,selDay,xs.map(mkEx))},
  techS(id){techSheet(id)},
  logS(){const {di,i}=ctx,go=()=>{const a=S.docs.active,n=a.prog===P().prog&&a.day===di?a.ex.findIndex(x=>x.slot===i):-1;inS=true;openI=n<0?null:n;lastV='';close();render();
      const el=n<0?null:$('ex-'+n);if(el)scrollTo(0,Math.max(0,el.getBoundingClientRect().top+scrollY-130))};
    if(!S.docs.active){selDay=di;A.start()}if(S.docs.active)go()},
  rst(x){const [i,g]=x.split(':').map(Number);act(a=>{const X=a.ex[i],j=X.sets.findIndex(s=>!s.d),q=X.sets[j<0?X.sets.length-1:j];if(q)q.r=Math.max(0,(q.r??(amr(X.sch)&&j===X.sets.length-1?X.lo:X.hi))+g)})},
  pickEx(id){chEx=id;const y=scrollY;render();scrollTo(0,y);$('chs').scrollIntoView({block:'center'})},chM(x){chMode=x;keepY()},
  tkPlay(){TK.play=!TK.play;document.querySelectorAll('[data-a=tkPlay]').forEach(b=>b.textContent=TK.play?'Pysäytä':'Toista');animKick(ex)},
  tkSlow(){TK.slow=!TK.slow;document.querySelectorAll('[data-a=tkSlow]').forEach(b=>b.setAttribute('aria-pressed',TK.slow));},
  lib(){ctx={m:'view'};altSheet(null);$('sh').querySelector('h2').textContent='Liikkeet ja tekniikka';$('sh').querySelector('details').hidden=true},
  swapT:swapSheet,styles:styleSheet,
  progs(){open('Vaihda ohjelma',`<p>Nyt käytössä: <b>${h(progOf(P().prog).name)}</b>, ${h(progOf(P().prog).split)}. Kirjauksesi säilyvät, kun vaihdat.</p>${cards()}<button class="w" style="margin-top:14px" data-a="styles">Pidä ohjelma, vaihda sarjat ja toistot</button>`)},
  addCore(){const b=clone(P()),y=scrollY,w=progOf(P().prog).min||P().days,n0=daysOf(P().prog).reduce((a,d)=>a+d.x.length,0);
    editDays(d=>fillBody(d,w,patOf,'',P().prog==='kasi3'?FILL_DB:FILL));const n=daysOf(P().prog).reduce((a,d)=>a+d.x.length,0)-n0;
    render();scrollTo(0,y);toast(n===1?'Lisätty 1 liike':`Lisätty ${n} liikettä`,()=>put('profile',b))},
  setStyle(k){const b=clone(P()),st=STYLES[k];
    editDays(d=>d.forEach(q=>q.x.forEach(o=>{const e=ex(o.e);if(e.k==='t'||['core','ext','fore','calf'].includes(e.p))return;
      if(!st){if(o.o){Object.assign(o,o.o);delete o.o}return}
      if(!o.o)o.o={s:o.s,lo:o.lo,hi:o.hi,sch:o.sch,r:o.r};
      const v=st[BIG.includes(e.p)?2:3];Object.assign(o,{s:v[0],lo:v[1],hi:v[2],sch:v[3],r:v[4]})})));
    setP(p=>{p.styles={...(p.styles||{})};if(k)p.styles[p.prog]=k;else delete p.styles[p.prog]});
    close();render();toast(st?st[0]+' käytössä':'Ohjelman omat sarjat palautettu',()=>put('profile',b))},
  pickT(x){
    const c=x.lastIndexOf(':'),id=x.slice(0,c),i=+x.slice(c+1),d=daysOf(id)[i],a=S.docs.active,xs=resolve(d).filter(s=>!s.miss);
    if(!xs.length)return toast('Tässä treenissä ei ole vielä liikkeitä');
    if(inS&&a){
      if(a.prog===id&&a.day===i)return close();
      const n=a.ex.reduce((t,q)=>t+q.sets.filter(s=>s.d).length,0);
      if(!n){startDay(id,i);return toast('Treeni vaihdettu',()=>{openI=null;put('active',a)})}
      ctx={id,i};return open('Vaihdetaanko kesken treenin?',`<p>Olet tehnyt jo ${n} ${n===1?'sarjan':'sarjaa'}. Uusi treeni: <b>${h(d.n)}</b>.</p><button class="y w" data-a="swapSave">Tallenna tehdyt sarjat ja vaihda</button><button class="dan w" style="margin-top:8px" data-a="swapDrop">Hylkää tehdyt sarjat ja vaihda</button>`)}
    if(id===P().prog){selDay=i;close();lastV='';return render()}
    ctx={id,i};open(d.n.length<3?'Treeni '+d.n:d.n,`<p>${h(progOf(id).name)}, noin ${mins(xs)} min</p>${xs.map(s=>{const t=suggest(s);return`<div class="row ex-r">${thumb(ex(s.e).p)}<span class="nm"><b>${h(ex(s.e).name)}</b><small>${h(musOf(s.e))}</small></span><span class="num">${tg2(s,t)}<small>${t.k!=null?kgL(ex(s.e),t.k):''}</small></span></div>`}).join('')}<button class="y w go" style="margin-top:16px" data-a="swapGo">Aloita tämä treeni</button><button class="w" style="margin-top:8px" data-a="swapT">Takaisin</button>`)},
  swapGo(){startDay(ctx.id,ctx.i)},
  swapSave(){const {id,i}=ctx;A.finish();startDay(id,i);toast('Tehdyt sarjat tallennettu, treeni vaihdettu')},
  swapDrop(){const b=S.docs.active;startDay(ctx.id,ctx.i);toast('Treeni vaihdettu',()=>{openI=null;put('active',b)})},
  resume(){inS=true;openI=null;render()},
  leave(){const a=S.docs.active;inS=false;if(a&&a.editId)put('active',null);lastV='';render()},
  ck(x){const [i,j]=x.split(':').map(Number),X=S.docs.active.ex[i],s=X.sets[j],e=ex(X.e);
    try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(_){}
    if(!s.d&&s.k==null&&!['bw','t'].includes(e.k)){$(`k-${i}-${j}`).focus();return toast('Kirjaa ensin paino')}
    const on=!s.d;
    act(a=>{const q=a.ex[i].sets[j];q.d=on;if(on){if(q.r==null)q.r=amr(X.sch)&&j===X.sets.length-1?X.lo:X.hi;if(e.k==='bw'&&q.k==null)q.k=0;a.last=Date.now();for(const n of a.ex[i].sets)if(!n.d&&n.k==null)n.k=q.k}});
    if(on){const a=S.docs.active;if(a.ex[i].sets.every(q=>q.d)){openI=null;const c=curI(a);render();const el=$('ex-'+c);if(el)scrollTo({top:Math.max(0,el.getBoundingClientRect().top+scrollY-130),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
      if(!a.editId&&X.r)startRest(X.r)}},
  sOpen(x){openI=+x;const y=scrollY;render();scrollTo(0,y);const el=$('ex-'+x),t=el.getBoundingClientRect().top;if(t<120)scrollTo(0,scrollY+t-130)},
  kst(x){const [i,g]=x.split(':').map(Number);act(a=>{const X=a.ex[i],e=ex(X.e);X.sets.forEach(s=>{if(!s.d)s.k=Math.max(0,(s.k??(e.k==='bb'?(P().bar??20)-(g>0?step(e):0):0))+g*step(e))})})},
  addSet(x){act(a=>{const l=a.ex[x].sets,z=l[l.length-1];l.push({k:z?z.k:null,r:null,d:false})})},
  sAdd(){ctx={m:'sadd'};altSheet(null)},
  sMenu(x){const X=S.docs.active.ex[x],e=ex(X.e);ctx={m:'ses',i:+x};open(e.name,`${tech(e)}<button class="y w" data-a="sSwap" data-x="0">Vaihda tähän treeniin</button>${X.slot>=0?'<button class="w" style="margin-top:8px" data-a="sSwap" data-x="1">Vaihda pysyvästi ohjelmaan</button>':''}<div class="fx" style="margin-top:8px"><button data-a="rmSet">Poista viimeinen sarja</button><button class="dan" data-a="sDel">Poista liike</button></div>`)},
  sSwap(x){ctx.perm=x==='1';altSheet(S.docs.active.ex[ctx.i].e)},
  rmSet(){act(a=>a.ex[ctx.i].sets.pop());close()},
  sDel(){const b=clone(S.docs.active);openI=null;act(a=>a.ex.splice(ctx.i,1));close();toast('Liike poistettu',()=>put('active',b))},
  rAdd(x){rest.end+=x*1000;if(rest.end>Date.now())rest.rang=false;saveR();paintRest()},rEnd(){rest=null;saveR();paintRest()},
  discard(){const b=S.docs.active;put('active',null);inS=false;rest=null;saveR();render();toast('Treeni hylätty',()=>{put('active',b);inS=true})},
  doneT(){const d=daysOf(P().prog)[selDay],q=resolve(d).filter(s=>!s.miss).map(s=>[s.e,s.s]);if(!q.length)return toast('Lisää päivään ensin liikkeitä');
    const now=Date.now(),id='w_'+now.toString(36)+uid().slice(-4),n=dayNm(d.n);put(id,{start:now,end:now,prog:P().prog,day:selDay,dayName:n,note:'',ex:[],q,at:now});selDay=null;lastV='';render();
    toast(`${n} tehty. Seuraavaksi: ${dayNm(daysOf(P().prog)[nextDay()].n)}.`,()=>{put(id,null);selDay=null})},
  /** Avaa tehdyksi merkityn treenin, jotta siihen voi kirjata painot jälkikäteen. */
  fillW(){if(S.docs.active)return toast('Lopeta ensin kesken oleva treeni');const w=works().find(x=>x.id===ctx.id),d=daysOf(w.prog)[w.day],xs=d&&resolve(d).filter(s=>!s.miss);if(!xs?.length)return toast('Treeniä ei ole enää ohjelmassa');
    put('active',{start:w.start,end:w.end,prog:w.prog,day:w.day,dayName:w.dayName,note:w.note||'',ex:xs.map(mkEx),editId:w.id});close();inS=true;openI=0;render()},
  finish(){
    const a=S.docs.active,xs=a.ex.map(x=>({e:x.e,key:x.key,stage:x.stage||0,sch:x.sch,s:x.s,lo:x.lo,hi:x.hi,r:x.r,slot:x.slot,why:'',nt:'',sets:x.sets.filter(s=>s.d&&s.r>0)})).filter(x=>x.sets.length);
    if(!xs.length)return toast('Merkitse vähintään yksi sarja tehdyksi');
    const now=Date.now(),id=a.editId||'w_'+a.start.toString(36)+uid().slice(-4);
    const pr=a.editId?[]:xs.map(x=>{const e=ex(x.e),o=best(x.e),n=met(e,x.sets);return o!=null&&n>o+.01?`${e.name}: ${f(n,1)} ${unit(e)}${byReps(e)?'':' (arvioitu maksimi)'}, ennen ${f(o,1)}`:null}).filter(Boolean);
    const end=a.editId?a.end:(a.last&&now-a.last>18e5?a.last:now);
    put(id,{start:a.start,end,prog:a.prog,day:a.day,dayName:a.dayName,note:a.note||'',...(a.editId&&S.docs[id]?.hw?{hw:S.docs[id].hw}:{}),ex:xs,at:now});put('active',null);inS=false;rest=null;saveR();selDay=null;lastV='';render();
    if(a.editId)return toast('Muutokset tallennettu');
    const n=xs.reduce((t,x)=>t+x.sets.length,0),wn=works().filter(w=>w.start>=+monday(now)).length;
    ctx={id};open('Treeni tallennettu',`<div class="fin">${figs(sets7(xs.map(x=>[x.e,x.sets.length*2])))}</div><div class="kpi"><div><b>${n}</b>sarjaa</div><div><b>${Math.max(1,Math.round((end-a.start)/60000))}</b>minuuttia</div><div><b>${wn}/${P().days}</b>viikon treeni</div></div>${pr.length?'<h3 style="margin-bottom:8px">Uudet ennätykset</h3>'+pr.map(x=>`<div class="pr">${h(x)}</div>`).join(''):''}<h3 style="margin:16px 0 4px">Ensi kerralla</h3>${xs.map(x=>{const o=resolve(daysOf(a.prog)[a.day]||{x:[]}).find(s=>s.i===x.slot&&s.e===x.e&&key(s)===x.key)||x,e=ex(x.e),t=suggest(o);return`<div class="row ex-r">${thumb(e.p)}<span class="nm"><b>${h(e.name)}</b><small>${h(t.why)}</small></span><span class="num">${e.k==='t'?'':kgL(e,t.k)}${chip(e,jump(o,t))}</span></div>`}).join('')}<button class="w" style="margin:16px 0 8px" data-a="hwOpen" data-x="${id}">Lisää kellon tiedot</button><button class="p w" data-a="seeStats">Katso kehitys</button>`)},
  seeStats(){close();A.tab('kehitys')},
  moreH(){histN+=20;const y=scrollY;render();scrollTo(0,y)},viewW:wSheet,
  editW(){if(S.docs.active)return toast('Lopeta ensin kesken oleva treeni');const w=works().find(x=>x.id===ctx.id);put('active',{...clone(S.docs[ctx.id]),editId:w.id});close();inS=true;openI=0;render()},
  delW(){const id=ctx.id,b=S.docs[id];put(id,null);close();render();toast('Treeni poistettu',()=>put(id,b))},
  saveBw(){const r=num($('br').value),t=(P().bwlog||[]).slice(-1)[0],k=num($('bw').value)??(r!=null&&t?.d===today()?t.k:null);
    if(!k||k<20||k>400)return toast('Anna paino kilogrammoina');if(r!=null&&(r<2||r>75))return toast('Anna rasvaprosentti väliltä 2–75');setP(p=>logW(p,k,r));keepY();toast('Mittaus tallennettu')},
  delBw(d){const b=clone(P());setP(p=>{p.bwlog=p.bwlog.filter(x=>x.d!==d)});close();toast('Mittaus poistettu',()=>put('profile',b))},
  bcOpen(d){const x=d&&(P().bwlog||[]).find(x=>x.d===d);bcSheet(x||{},x?d:null)},
  bcSel(i){bcSel=i;keepY()},bcStop(){estC?.abort();bcSheet({})},
  bcSave(){const x=bcRead(),bad=Object.keys(BM).find(i=>bodyVal(x,i)!=null&&!inR(i,bodyVal(x,i)));
    if(!/^\d{4}-\d\d-\d\d$/.test(x.d)||x.d>today())return toast('Valitse päivä, enintään tämä päivä');if(!x.k||x.k<20||x.k>400)return toast('Anna paino kilogrammoina');
    if(bad){const e=$('b-'+bad);e.closest('details')?.setAttribute('open','');e.focus();return toast(`Tarkista: ${BM[bad].n}. Sallittu väli on ${f(BM[bad].lo,3)}–${f(BM[bad].hi,3)}.`)}
    const c=cleanBody(x),old=ctx.old,b=clone(P()),o=(b.bwlog||[]).find(y=>y.d===x.d&&y.d!==old);
    setP(p=>{p.bwlog=(p.bwlog||[]).filter(y=>y.d!==x.d&&y.d!==old);p.bwlog.push(o?{...o,...c,...(o.m||c.m?{m:{...o.m,...c.m}}:{})}:c);p.bwlog.sort((a,b)=>a.d<b.d?-1:1);p.targets?.forEach(t=>{if(t.bw&&t.from==null)t.from=c.k})});
    close();toast('Mittaus tallennettu',()=>put('profile',b))},
  addTg(){const used=[...new Set([...daysOf(P().prog).flatMap(d=>resolve(d).map(s=>s.e)),...works().flatMap(w=>w.ex.map(x=>x.e))])];
    open('Uusi tavoite',`<label>Mitä tavoittelet?<select id="te"><option value="bw">Kehonpaino</option>${used.map(i=>`<option value="${h(i)}" ${i===(chEx||used[0])?'selected':''}>${h(ex(i).name)}</option>`).join('')}</select></label><p class="m" id="tn"></p><div class="g2"><label>Tavoite<input id="tv" inputmode="decimal"></label><label>Mihin mennessä<input id="tb" type="date"></label></div><button class="p w" data-a="mkTg">Tallenna tavoite</button>`);tgNote()},
  mkTg(){const e=$('te').value,to=num($('tv').value);if(!to||to<=0)return toast('Anna tavoite numerona');const bw=e==='bw';setP(p=>{p.targets=(p.targets||[]).filter(t=>bw?!t.bw:t.e!==e);p.targets.push({id:uid(),...(bw?{bw:true}:{e}),to,by:$('tb').value||'',from:(bw?(p.bwlog||[]).slice(-1)[0]?.k:best(e))??null})});if(!bw&&best(e)!=null)chEx=e;close();render();toast('Tavoite asetettu')},
  delTg(id){const b=clone(P());setP(p=>{p.targets=p.targets.filter(t=>t.id!==id)});render();toast('Tavoite poistettu',()=>put('profile',b))},
  goal(x){setP(p=>{p.goal=x});keepY()},days(x){setP(p=>{p.days=+x});keepY()},lvl(x){setP(p=>{p.level=+x});keepY()},
  pre(x){const b=clone(P());setP(p=>{p.equip=[...PRESET[x][1]]});keepY();toast('Laitteet: '+PRESET[x][0],()=>put('profile',b))},
  fDay(x){fOff=Math.min(0,fOff+ +x);keepY()},
  fAdd(x){ctx={fm:+x};open('Lisää: '+MEALS[x],`<input id="fq" type="search" placeholder="Hae ruokaa" aria-label="Hae ruokaa" autocomplete="off"><div class="fx" style="margin-top:10px">${est?`<button data-a="fEst">${est.img?'Arvioi kuvasta':'Arvioi kuvauksesta'}</button>`:''}<button data-a="fOwn">Oma ruoka</button><button data-a="fQuick">Pelkät kalorit</button></div><div id="fl"></div>`);fillFood()},
  fPick(i){amtSheet(fHits[i])},fItem(j){ctx={};amtSheet(dayL(fOff)[j],+j)},
  fG(g){$('fg').value=f(+g,1);fPrev()},
  fSave(){const g=fGram(),{food:x,fj:j}=ctx;if(!g||g<=0||g>5000)return toast('Anna määrä grammoina');const o={m:+$('fm').value,n:x.n,g,b:x.b,...(x.q1?{q1:1}:{})};
    setDay(l=>{if(j==null)l.push(o);else l[j]=o});close();toast(j==null?x.n+' lisätty':'Tallennettu')},
  fDel(){const b=S.docs[dKey(fOff)],k=dKey(fOff),j=ctx.fj;setDay(l=>l.splice(j,1));close();toast('Poistettu',()=>put(k,b))},
  fDelOwn(){const b=clone(P()),n=ctx.food.n;setP(p=>{p.foods=p.foods.filter(x=>x.n!==n)});close();toast('Oma ruoka poistettu',()=>put('profile',b))},
  fCopy(m){const k=dKey(fOff),b=S.docs[k];setDay(l=>l.push(...clone(dayL(fOff-1).filter(x=>x.m===+m))));keepY();toast('Ateria kopioitu',()=>put(k,b||null))},
  fOwn(){const q=$('fq')?.value.trim()||'';open('Oma ruoka',`<p>Katso arvot pakkauksesta. Ruoka tallentuu hakuun.</p><label>Nimi<input id="on" maxlength="60" value="${h(q)}"></label><p class="m">100 grammassa:</p><div class="g2">${[['ok','Kalorit, kcal'],['op','Proteiini, g'],['oc','Hiilihydraatit, g'],['of','Rasva, g']].map(([i,n])=>`<label>${n}<input id="${i}" inputmode="decimal"></label>`).join('')}</div><button class="p w" data-a="fMk">Jatka</button>`)},
  fMk(){const n=$('on').value.trim(),b=['ok','op','oc','of'].map(i=>num($(i).value));if(!n)return toast('Anna ruoalle nimi');if(b[0]==null||b[0]<0||b[0]>900)return toast('Anna kalorit 100 grammaa kohti, enintään 900');
    const x={n,b:b.map((v,i)=>i?Math.max(0,Math.min(100,v||0)):v)};setP(p=>{p.foods=[...(p.foods||[]).filter(o=>o.n!==n),x]});amtSheet(x)},
  fQuick(){open('Pelkät kalorit',`<label>Kalorit, kcal<input id="qk" inputmode="numeric"></label><label>Proteiini, g (vapaaehtoinen)<input id="qp" inputmode="decimal"></label><label>Nimi (vapaaehtoinen)<input id="qn" maxlength="60"></label>${mealSel(ctx.fm)}<button class="p w" data-a="fQs">Lisää</button>`)},
  fQs(){const k=num($('qk').value);if(!k||k<=0||k>10000)return toast('Anna kalorit');const n=$('qn').value.trim()||'Pikakirjaus',m=+$('fm').value;setDay(l=>l.push({m,n,g:100,b:[k,Math.max(0,num($('qp').value)||0),0,0],q1:1}));close();toast('Lisätty')},
  fWk(x){wOff=Math.min(0,wOff+ +x);keepY()},
  fGo(o){fOff=+o;render();scrollTo(0,0)},
  fGoal(x){const g=P().nut||{},w=wNow(),tw=wGoal();ctx={own:!!g.k};
    open('Omat tiedot ja tavoite',`<div class="g2"><label>Paino, kg<input id="gw" data-gc="1" inputmode="decimal" value="${w?f(w):''}"></label><label>Tavoitepaino, kg<input id="gt" data-gc="1" inputmode="decimal" placeholder="Vapaaehtoinen" value="${tw?f(tw):''}"></label><label>Pituus, cm<input id="gh" data-gc="1" inputmode="numeric" value="${g.h??''}"></label><label>Ikä<input id="ga" data-gc="1" inputmode="numeric" value="${g.age??''}"></label></div>
    <label>Sukupuoli<select id="gs" data-gc="1">${[['x','En kerro'],['n','Nainen'],['m','Mies']].map(([k,n])=>`<option value="${k}" ${k===g.sex?'selected':''}>${n}</option>`).join('')}</select></label>
    <label>Arki ja liikunta yhteensä<select id="gc" data-gc="1">${[[1.4,'Istumista, vähän liikuntaa'],[1.6,'Istumista ja 2–4 treeniä viikossa'],[1.75,'Paljon liikkumista tai 5–6 treeniä'],[1.9,'Raskas työ ja treenit']].map(([k,n])=>`<option value="${k}" ${k===(g.act||1.6)?'selected':''}>${n}</option>`).join('')}</select></label>
    <p class="tip" id="gn" role="status"></p>
    <h3 style="margin:18px 0 8px">Päivätavoite</h3><div class="g2">${[['tk','Kalorit, kcal',g.k],['tp','Proteiini, g',g.p],['tc','Hiilihydraatit, g',g.c],['tf','Rasva, g',g.f]].map(([i,n,v])=>`<label>${n}<input id="${i}" data-gt="1" inputmode="numeric" value="${v??''}"></label>`).join('')}</div>
    <button class="w" data-a="gCalc" style="margin-bottom:10px">Käytä ehdotusta</button><button class="p w" data-a="gSave">Tallenna</button>${g.k?'<button class="t dan w" data-a="gDel">Poista päivätavoite</button>':''}
    <p class="m" style="margin-top:12px">Tarve lasketaan Mifflin–St Jeorin kaavalla ja on lähtöarvo. Jos paino ei muutu toivotusti parissa viikossa, säädä kaloreita 100–200 kerrallaan. Raskaana, imettäessä tai sairauden kanssa kysy tavoite ammattilaiselta.</p>`);goalCalc(x==='uusi')},
  gCalc(){goalCalc(true);if(!ctx.calc)toast('Täytä ikä, pituus ja paino')},
  gSave(){const k=num($('tk').value),w=num($('gw').value),tw=num($('gt').value),hh=num($('gh').value),age=num($('ga').value);
    if(!k||k<800||k>8000)return toast('Anna päivän kalorit väliltä 800–8000');if(w!=null&&(w<20||w>400))return toast('Tarkista paino');if(tw!=null&&(tw<20||tw>400))return toast('Tarkista tavoitepaino');
    if(tw&&w&&hh&&tw<w&&tw<minW(hh))return toast(`Tavoitepaino on liian matala. Pituudellesi alaraja on ${minW(hh)} kg.`);
    const n=i=>Math.max(0,Math.round(num($(i).value)||0)),v={k:Math.round(k),p:n('tp'),c:n('tc'),f:n('tf'),age,h:hh,w,sex:$('gs').value,act:+$('gc').value},ow=wNow(),t0=S.docs[dKey(0)];
    setP(p=>{const last=(p.bwlog||[]).slice(-1)[0]?.k;p.nut=v;if(w&&w!==last)logW(p,w);if(tw!==(wGoal()??null)){p.targets=(p.targets||[]).filter(t=>!t.bw);if(tw)p.targets.push({id:uid(),bw:true,to:tw,by:'',from:w??ow??null})}});
    if(t0)put(dKey(0),{...t0,g:v.k});close();toast('Tiedot tallennettu')},
  gDel(){const b=clone(P());setP(p=>{delete p.nut});close();toast('Tavoite poistettu',()=>put('profile',b))},
  fEst(){shot=null;const t=new Date().getHours();ctx={fm:ctx.fm!=null&&$('sh').open?ctx.fm:t<10?0:t<15?1:t<20?2:3};estSheet()},
  async fRun(){const txt=$('ft').value.trim();if(!shot&&!txt)return toast(est.img?'Valitse kuva tai kirjoita, mitä söit':'Kirjoita, mitä söit');
    ctx.ft=txt;const C=estC=new AbortController(),me=ctx,url=shot?.url;
    open('Arvioidaan ateriaa',`${url?`<div class="pick"><img src="${url}" alt="Valittu kuva ateriasta"></div>`:''}<p role="status">Claude tunnistaa ruokia ja arvioi annoksia. Tässä voi mennä minuutti.</p><button class="w" data-a="eStop">Keskeytä</button>`);
    let r;try{r=readEst(await est.run(EST(txt,!!shot),{signal:C.signal,...(shot?{images:shot.blob}:{})}))}
    catch(e){if(C.signal.aborted||ctx!==me)return;estSheet();return toast(ERR[e?.code]||'Arvio ei onnistunut. Yritä uudelleen.')}
    if(C.signal.aborted||ctx!==me||!$('sh').open)return;
    if(!r.l.length){estSheet();return toast('Ruokaa ei tunnistettu. Kokeile toista kuvaa tai kirjoita kuvaus.')}
    ctx.est=r;open('Tarkista arvio',`<p>Korjaa grammat, jos tiedät ne tarkemmin. Kuvasta ei näe piilossa olevaa rasvaa eikä tarkkaa painoa.</p>${r.t?`<p class="tip"><span><b>Varmuus: ${r.v}.</b> ${h(r.t)}</span></p>`:''}<div id="el2"></div><div class="kpi4" id="es"></div>${mealSel(ctx.fm)}<button class="p w" data-a="eSave">Lisää ateriaan</button>`);estList()},
  eStop(){estC?.abort();estSheet()},
  eDel(i){ctx.est.l.splice(i,1);if(!ctx.est.l.length)return close();estList()},
  eSave(){const l=ctx.est.l.filter(x=>x.g>0),m=+$('fm').value,k=dKey(fOff),b=S.docs[k];if(!l.length)return toast('Anna grammat');setDay(d=>d.push(...l.map(x=>({m,n:x.n,g:x.g,b:x.b,e:1}))));shot=null;close();toast('Ateria lisätty',()=>put(k,b||null))},
  async inst(){const e=inst;inst=null;if(e){e.prompt();await e.userChoice.catch(()=>{});keepY()}},
  hwOpen(id){hwSheet(id)},hwM(m){hwSel=m;keepY()},hwStop(){estC?.abort();hwSheet(ctx.hwid,ctx.keepV)},
  hwSave(){const x=hwRead(),id=ctx.hw,bad=HW.find(m=>$('hw-'+m[0]).value.trim()&&!(x[m[0]]>=m[2]&&x[m[0]]<=m[3])||/:/.test($('hw-'+m[0]).value));
    if(bad){$('hw-'+bad[0]).focus();return toast(`Tarkista ${bad[1].toLowerCase()}. Anna luku väliltä ${bad[2]}–${bad[3]}.`)}
    const v=cleanHw(x),b=S.docs[id];if(!v)return toast('Anna vähintään yksi luku');put(id,{...clone(b),hw:v,at:Date.now()});close();toast('Kellon tiedot tallennettu',()=>put(id,{...b,at:Date.now()}))},
  hwDel(){const id=ctx.hw,b=S.docs[id],d=clone(b);delete d.hw;d.at=Date.now();put(id,d);close();toast('Kellon tiedot poistettu',()=>put(id,{...b,at:Date.now()}))},
  faceS(){fcs=null;faceSheet()},
  faceOk(){const u=$('fcv').toDataURL('image/jpeg',.85);fcs=null;put('face',{d:u,at:Date.now()});close();keepY();toast('Nukke sai kasvosi')},
  faceDel(){const o=S.docs.face;put('face',null);close();keepY();toast('Kasvot poistettu',()=>{put('face',o);keepY()})},
  async bkFile(){const d=new Date(),n=`kuntosali-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;
    try{await dl.save({filename:n,data:backup()});saved();keepY();toast('Varmuuskopio ladattu')}catch(e){if(e.code!=='declined')toast('Lataus ei onnistunut. Käytä kopiointia.')}},
  async bkCopy(){try{await navigator.clipboard.writeText(backup());saved();keepY();toast('Varmuuskopio kopioitu. Liitä se toiseen sovellukseen.')}catch(e){open('Kopioi varmuuskopio',`<p>Valitse koko teksti ja kopioi se.</p><textarea id="bt" readonly>${h(backup())}</textarea>`);$('bt').select()}},
  bkIn(){open('Tuo varmuuskopio',`<p>Liitä kopioitu teksti tai valitse ladattu tiedosto.</p><label>Teksti<textarea id="bt" autocomplete="off" spellcheck="false"></textarea></label><button class="p w" data-a="bkRead">Jatka</button><label style="margin-top:18px">Tiedosto<input type="file" id="bf" accept=".json,application/json"></label>`)},
  bkRead(){const o=readBackup($('bt').value);if(!o)return toast('Tämä ei ole kokonainen varmuuskopio. Kopioi se uudelleen.');
    const n=Object.keys(o).filter(k=>k.startsWith('w_')).length,rn=Object.keys(o).filter(k=>k.startsWith('r_')).length,pr=[...PROGS,...(o.profile.own||[])].find(x=>x.id===o.profile.prog);ctx={bk:o};
    open('Tuodaanko nämä tiedot?',`<p><b>${n} ${n===1?'treeni':'treeniä'}</b>${rn?`, ravinto ${rn} päivältä`:''}${pr?`, ohjelma <b>${h(pr.name)}</b>`:''}.</p>${P()?'<p>Kirjaukset lisätään nykyisten joukkoon. Ohjelma ja asetukset korvataan kopion tiedoilla.</p>':''}<button class="p w" data-a="bkGo">Tuo tiedot</button>`)},
  bkGo(){const o=ctx.bk,b=clone(S.docs);for(const [k,d] of Object.entries(o)){if(k==='active'?S.docs.active:k!=='profile'&&(S.docs[k]?.at||0)>=(d.at||1))continue;put(k,d)}
    selDay=null;pDay=0;close();location.hash='tanaan';lastV='';render();toast('Tiedot tuotu',()=>{for(const k of Object.keys(o))put(k,b[k]||null)})},
  async csv(){try{await dl.save({filename:'treenit.csv',data:csv()})}catch(e){if(e.code!=='declined')toast('Lataus ei onnistunut tässä. Käytä kopiointia.')}},
  async copyCsv(){try{await navigator.clipboard.writeText(csv());toast('Kopioitu')}catch(e){toast('Kopiointi ei onnistunut')}}
};
const keepY=()=>{const y=scrollY;render();scrollTo(0,y)};
function tgNote(){const v=$('te').value,b=v==='bw'?(P().bwlog||[]).slice(-1)[0]?.k:best(v),e=v!=='bw'&&ex(v);$('tn').textContent=(v==='bw'?'Kilogrammoina.':byReps(e)?(e.k==='t'?'Sekunteina yhdessä sarjassa.':'Toistoina yhdessä sarjassa.'):'Arvioituna ykkösmaksimina, kg.')+(b!=null?' Nyt '+f(b,1)+'.':'')}
document.addEventListener('click',ev=>{const d=$('sh');if(ev.target===d)return close();const b=ev.target.closest('[data-a]');if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset.x)});
document.addEventListener('input',ev=>{const t=ev.target,d=t.dataset;if(t.id==='fz'&&fcs){const r=+t.value/fcs.z;fcs.z=+t.value;fcs.x*=r;fcs.y*=r;return drawFace()}
  if(t.id==='fq')return fillFood();
  if(t.id==='fg')return fPrev();
  if(d.gc)return goalCalc();
  if(d.gt){ctx.own=true;return}
  if(d.eg){const x=ctx.est.l[d.eg];x.g=Math.max(0,Math.min(5000,num(t.value)||0));$('ek'+d.eg).textContent=kc(totOf(x)[0])+' kcal';return estSum()}
  if(t.id==='aq'){altQ=t.value;return fillAlt()}
  if(t.id==='note')return act(a=>{a.note=t.value.slice(0,500)},false);
  if(d.k){const [i,j]=d.k.split(':').map(Number),v=num(t.value);act(a=>{const l=a.ex[i].sets,o=l[j].k;l[j].k=v==null?null:Math.max(0,v);for(let n=j+1;n<l.length;n++)if(!l[n].d&&l[n].k===o){l[n].k=l[j].k;const z=$(`k-${i}-${n}`);if(z)z.value=l[n].k==null?'':f(l[n].k)}},false)}
  if(d.r){const [i,j]=d.r.split(':').map(Number),v=num(t.value);act(a=>{a.ex[i].sets[j].r=v==null?null:Math.max(0,Math.round(v))},false)}
});
document.addEventListener('change',ev=>{const t=ev.target,d=t.dataset;if(t.id==='fz')return;if(t.id==='fcf'){if(t.files[0])pickFace(t.files[0]);return}
  if(t.id==='hwf'&&t.files[0])return hwScan(t.files[0]);
  if(t.id==='bi'&&t.files[0])return bcScan(t.files[0]);
  if(t.id==='fi'&&t.files[0]){const me=ctx;ctx.ft=$('ft').value;shrink(t.files[0]).then(x=>{if(ctx===me){shot=x;estSheet()}}).catch(()=>toast('Kuvaa ei voitu avata. Kokeile toista kuvaa.'))}
  if(t.id==='bf'&&t.files[0])t.files[0].text().then(x=>{$('bt').value=x;A.bkRead()});
  if(t.id==='chs'){chEx=t.value;keepY()}
  if(t.id==='te')tgNote();
  if(d.eq)setP(p=>{p.equip=p.equip.filter(q=>q!==d.eq);if(t.checked)p.equip.push(d.eq)});
  if(d.step){const v=num(t.value);if(v==null||v<=0){t.value='';return toast('Anna luku, joka on yli nolla')}setP(p=>{if(d.step==='bar')p.bar=v;else p.steps={...(p.steps||{}),[d.step]:v}});toast('Tallennettu')}
});
$('sh').addEventListener('close',()=>{if(loaded)keepY()});
addEventListener('hashchange',()=>{if(!inS)render()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else paintRest()});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;if(P()&&!inS&&tabNow()==='kehitys')drawCharts()}});
boot();
}
