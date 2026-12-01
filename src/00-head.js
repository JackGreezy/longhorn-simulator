(async()=>{'use strict';
const $=id=>document.getElementById(id),T=THREE,TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const C=h=>new T.Color(h);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,touch=matchMedia('(pointer: coarse)').matches;
const store={get(k,d){try{return JSON.parse(localStorage.getItem('pp.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('pp.'+k,JSON.stringify(v))}catch{}}};
const loading=window.campusLoading;
const X0=-1360,X1=1250,Z0=-1400,Z1=1580;

/* ---------- title form ---------- */
const YEARS={Freshman:'Route painted on the ground. Generous clock.',Junior:'Class marked on the map. Fair clock.',Senior:'Building code only. Tight clock.'};
const SHIRTS=['#bf5700','#f4f4f0','#2f5fa8','#3f6138','#d9a520','#6b2c4f'];
let year=store.get('year','Freshman'),shirt=store.get('shirt',SHIRTS[0]);
$('name').value=store.get('name','');
function opts(){
  $('year').replaceChildren(...Object.keys(YEARS).map(y=>{const b=document.createElement('button');b.textContent=y;b.setAttribute('aria-pressed',y===year);b.onclick=()=>{year=y;store.set('year',y);opts()};return b}));
  $('shirt').replaceChildren(...SHIRTS.map((s,i)=>{const b=document.createElement('button');b.className='sw';b.style.setProperty('--c',s);b.setAttribute('aria-label','Shirt colour '+(i+1));b.setAttribute('aria-pressed',s===shirt);b.onclick=()=>{shirt=s;store.set('shirt',s);opts();if(me&&me.body){LOOK={...LOOK,sh:s};store.set('look',LOOK);me.body.set(LOOK)}};return b}));
  $('yearnote').textContent=YEARS[year];
  const b=store.get('best',{})[year];$('best').textContent=b!==undefined?`Best ${year} GPA: ${b.toFixed(2)}`:'';
}
let me=null;opts();

