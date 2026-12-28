// Kuvitus: lihaskartta ja levypaino. Ei tilaa, pelkkiä SVG-merkkijonoja.
const BODY = {
  front:{base:'M50 27H55C55 33 58 35 66 37C74 39 78 45 79 54L81 67C84 75 87 86 88 97L90 104C91 110 86 111 84 106L80 97C76 88 73 79 72 71L69 61C69 71 67 79 66 87C68 94 70 100 70 108C70 122 69 133 67 142C68 153 66 165 63 178L65 186C66 190 59 191 57 188L56 178C54 166 53 154 54 144C53 130 52 119 50 111Z',
    m:{Olkapäät:'M66.500 38.500C74 40 78 46 77.500 54.500C73 54 69.500 50 67.500 45Z',Rinta:'M51 41C57 38.500 62 39.500 65.500 42C68 47 68 52.500 64.500 55.500C60 58.500 54 57.500 51 54.500Z',
      Hauikset:'M70.500 54.500C75 55.500 78 59 79 65C80 70 79.500 73.500 77.500 75C74 71 71 63 70.500 54.500Z',
      Epäkkäät:'M55.500 32.500L64 36.800L56 38.500Z',Kyynärvarret:'M79.500 68C83.500 74 86 84 87 96L84.500 97C80 88 77.500 81 76.800 76.500Z',Lähentäjät:'M50.800 104L55.500 103C53.500 111 53.300 119 54 129C52.300 123 51 116 50.800 110Z',Vatsa:'M51 58.500L58 60V67H51ZM51 69H58V76H51ZM51 78H58L57.500 85.500H51ZM51 87.500H57L55 97L51 101ZM60 60.500L66.500 58C67 68 65.500 77 64 85L60 88Z',
      Etureidet:'M59 97C65 93 69 101 69 110C69 122 67 132 64 139C62 138 61 128 60.500 120C60 111 59 104 59 97ZM56 103C58.500 113 59.500 126 60.500 138C57 138 55.500 130 54.500 122C53.500 114 54 108 56 103Z'}},
  back:{m:{Epäkkäät:'M50.700 30L55 33.500L64.500 38.500L57 49L50.700 63Z',Kyynärvarret:'M79.500 68C83.500 74 86 84 87 96L84.500 97C80 88 77.500 81 76.800 76.500Z',Selkä:'M58.500 50L66.500 47C69 58 67 69 60 78L52 66Z',Alaselkä:'M50.700 67.500L58.500 80L61 87C57 86.500 53 87.500 50.700 89.500Z',Takaolkapäät:'M67 39C74.500 40 78 46 77.500 54.500C73 54 69 50.500 67 45Z',
      Ojentajat:'M70 53.500C75 55 78.500 59 79.500 65C80.500 70 79.500 73.500 77.500 75C73.500 71 70.500 62 70 53.500Z',Pakarat:'M51 90C58 86 67 91 68.500 101C67 108 57 110 51 106Z',
      Takareidet:'M60.500 111L68.500 107C69.500 119 67.500 131 64.500 141L61 141ZM53 110L59 111.500L59.500 141H56C54.500 129 53 119 53 110Z',Pohkeet:'M57 145C62 142 67 147 66.500 155C66 163 64 169 61 172C57 167 55 155 57 145Z'}}
};
BODY.back.base=BODY.front.base;
/* Käyttäjän omat kasvot. FACE = tallennettu kuva, FCH = lihaskuvan sävyihin ja FCA = animaatiohahmon ihoon sovitettu kuva häivytetyin reunoin. */
let FACE='',FCH='',FCA='';
function blendFace(img){
  const W=180,H=232,c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});c.width=W;c.height=H;g.drawImage(img,0,0,W,H);
  const src=g.getImageData(0,0,W,H).data,lum=(r,g,b)=>.3*r+.59*g+.11*b,L=[],mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
  // ihon sävy: kirkkausjärjestyksessä keskimmäiset pisteet poskien ja nenän alueelta
  for(let y=H*.4|0;y<H*.72;y+=2)for(let x=W*.28|0;x<W*.72;x+=2){const i=(y*W+x)*4;L.push([lum(src[i],src[i+1],src[i+2]),src[i],src[i+1],src[i+2]])}
  L.sort((a,b)=>a[0]-b[0]);const M=L.slice(L.length*.45|0,L.length*.8|0),av=k=>Math.max(24,M.reduce((a,x)=>a+x[k],0)/M.length),skin=[av(1),av(2),av(3)],sl=lum(...skin);
  const make=fn=>{const o=g.createImageData(W,H),d=o.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,u=(x/W-.5)*2,v=(y/H-.5)*2,r=Math.hypot(u,v),q=fn(src[i],src[i+1],src[i+2],u,v,r);d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255*q[3]}g.putImageData(o,0,0);return c.toDataURL('image/png')};
  // liekin valo: tumma ruskea -> hiillos -> vaalea, valo tulee alhaalta rinnan hehkusta
  const R=[[0,[22,11,9]],[.35,[66,31,22]],[.7,[150,76,46]],[1,[226,142,92]],[1.5,[255,208,160]]];
  const ramp=t=>{t=Math.max(0,Math.min(1.5,t));let k=1;while(R[k][0]<t&&k<R.length-1)k++;const [a,A]=R[k-1],[b,B]=R[k];return A.map((z,i)=>mix(z,B[i],(t-a)/(b-a)))};
  FCH=make((r,gg,b,u,v,q)=>{const t=lum(r,gg,b)/sl,li=1.02+.22*v-.36*q*q,z=ramp(t*li);return[mix(z[0],r*li*.8,.14),mix(z[1],gg*li*.6,.14),mix(z[2],b*li*.5,.14),1-ss(.7,.98,q)]});
  // animaation iho #a5806e, kasvot hieman vaaleammat
  const T=[182,143,123];
  FCA=make((r,gg,b,u,v,q)=>{const l=lum(r,gg,b),e=ss(.45,.9,q);return[[r,0],[gg,1],[b,2]].map(([z,i])=>{const n=mix(l,z,.75-.55*e)*T[i]/mix(sl,skin[i],.75-.55*e);return Math.max(0,Math.min(255,(n-128)*1.08+128))}).concat(1-ss(.66,.94,q))});
}
const faceImg=(x,y,rx,ry,g=0,src=FCH)=>`<g transform="translate(${x} ${y}) rotate(${g})"><image class="fc" href="${src}" x="${-rx}" y="${-ry}" width="${2*rx}" height="${2*ry}" preserveAspectRatio="none"/></g>`;
const muscleSide=m=>BODY.front.m[m]&&m!=='Epäkkäät'?'front':'back';
/** lv: {lihas: 0..1}. crop rajaa pikkukuvan lihaksen kohdalle. */
function body(side,lv,crop){
  const B=BODY[side],half=`<path d="${B.base}" fill="var(--b0)"/>`+Object.entries(B.m).map(([m,d])=>{const v=lv[m]||0;return`<path d="${d}" fill="${v?`color-mix(in srgb,var(--b2) ${Math.round(28+72*Math.min(1,v))}%,var(--b1))`:'var(--b1)'}"/>`}).join('');
  return`<svg class="body" viewBox="${crop||'8 2 84 190'}" aria-hidden="true"><ellipse cx="50" cy="16" rx="8.500" ry="11" fill="var(--b0)"/><g>${half}</g><g transform="matrix(-1 0 0 1 100 0)">${half}</g>${FCH&&!crop&&side==='front'?faceImg(50,16,8.7,11.2):''}</svg>`;
}
const CROP={Rinta:'18 22 64 64',Selkä:'18 24 64 64',Olkapäät:'18 22 64 64',Hauikset:'16 28 68 68',Ojentajat:'16 28 68 68',Vatsa:'18 42 64 64',Epäkkäät:'18 16 64 64',Takaolkapäät:'18 22 64 64',Kyynärvarret:'10 44 80 80',Lähentäjät:'14 84 72 72',Alaselkä:'16 46 68 68',Etureidet:'14 84 72 72',Takareidet:'14 84 72 72',Pakarat:'16 68 68 68',Pohkeet:'16 122 68 68'};
/** Liikkeen pikkukuva: päälihas punaisena, apulihakset haaleampina. */
function thumb(pat){
  const w=PAT[pat]?.[1]||{},main=Object.keys(w).sort((a,b)=>w[b]-w[a])[0]||'Vatsa';
  return`<span class="th">${body(muscleSide(main),w,CROP[main])}</span>`;
}

/** Iso hehkuva lihaskuva. lv: {lihas: kuorma}. one: aina yksi kuva, muuten koko kehon päivä näkyy edestä ja takaa. */
const LOW=['Etureidet','Takareidet','Pakarat','Pohkeet','Lähentäjät'];
let hotN=0;
function hot(lv,one){
  const mx=Math.max(...Object.values(lv),0)||1,sum=(s,lo)=>Object.keys(BODY[s].m).reduce((a,m)=>a+(LOW.includes(m)===lo?lv[m]||0:0),0);
  const F=[sum('front',false),sum('front',true)],K=[sum('back',false),sum('back',true)],up=F[0]+K[0],lo=F[1]+K[1],full=!one&&Math.min(up,lo)>(up+lo)*.25,z=lo>up?1:0;
  const fig=(side,box,fit)=>{const n=++hotN,B=BODY[side],col=v=>v>.62?`url(#hA${n})`:v>.3?`url(#hB${n})`:v>.08?'#8a3a22':'#46291f';
    const P=on=>Object.entries(B.m).filter(([m])=>((lv[m]||0)/mx>.3)===on).map(([m,d])=>`<path d="${d}" fill="${col((lv[m]||0)/mx)}"/>`).join('');
    const two=x=>`<g>${x}</g><g transform="matrix(-1 0 0 1 100 0)">${x}</g>`;
    const G=(i,s)=>`<radialGradient id="${i}${n}" cx=".5" cy=".45" r=".7">${s.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
    return`<svg viewBox="${box}" preserveAspectRatio="${fit}" aria-hidden="true"><defs>${G('hA',[[0,'#ffd27a'],[.45,'#ff8a3d'],[1,'#f0371c']])}${G('hB',[[0,'#ff9a55'],[1,'#c22e18']])}</defs><path d="M45 20H55V28H45Z" fill="#2b1a16"/><ellipse cx="50" cy="16" rx="8.500" ry="11" fill="#2b1a16"/>${two(`<path d="${B.base}" fill="#2b1a16"/>`+P(false))}<g class="glow">${two(P(true))}</g>${FCH&&side==='front'?faceImg(50,16,8.7,11.2):''}${one?'':`${!FACE&&side==='front'?'<path d="M50 12.5V19.5M46.5 16H53.5" stroke="#ff9a5c" stroke-width="1.1" stroke-linecap="round"/>':''}<ellipse class="fhit" data-a="faceS" cx="50" cy="15" rx="13" ry="15" fill="#0000"><title>Omat kasvot nukelle</title></ellipse>`}</svg>`};
  if(full)return`<div class="hot two2">${fig('front','8 2 84 190','xMidYMid meet')}${fig('back','8 2 84 190','xMidYMid meet')}</div>`;
  return`<div class="hot">${fig(K[z]>F[z]?'back':'front',z?'14 84 72 72':one?FCH&&K[0]<=F[0]?'14 2 72 88':'14 22 72 68':'14 3 72 74',one?'xMidYMid slice':'xMidYMin slice')}</div>`;
}
/** Hehkuva rengas, v 0..1. */
function ring(sz,w,v){
  const n=++hotN,r=(sz-w)/2,c=2*Math.PI*r,q=`cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke-width="${w}"`;
  return`<svg class="ring" viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}" aria-hidden="true"><defs><linearGradient id="hR${n}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb35c"/><stop offset="1" stop-color="#ff4a26"/></linearGradient></defs><circle ${q} stroke="#4a2c24"/>${v>0?`<circle ${q} class="glow" stroke="url(#hR${n})" stroke-linecap="round" stroke-dasharray="${(c*Math.min(1,v)).toFixed(1)} ${(c+1).toFixed(1)}" transform="rotate(-90 ${sz/2} ${sz/2})"/>`:''}</svg>`;
}
