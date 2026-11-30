import fs from 'fs';
const src=fs.readFileSync(new URL('./src/79-sky.js',import.meta.url),'utf8');
const code=src.split('/*SOLAR-BEGIN*/')[1].split('/*SOLAR-END*/')[0];
const {solarAt,sunTimes}=new Function(code+';return{solarAt,sunTimes}')();
const pub={'2026-06-21':['6:29','20:35'],'2026-11-29':['7:08','17:30'],'2027-01-15':['7:28','17:52'],'2027-03-13':['6:43','18:37'],'2027-03-14':['7:42','19:38']};
const mm=t=>{const[a,b]=t.split(':').map(Number);return a*60+b};let bad=0;
for(const[d,[r,s]]of Object.entries(pub)){const t=sunTimes(d),dr=t.rise-mm(r),ds=t.set-mm(s),f=m=>Math.floor(m/60)+':'+String(Math.round(m%60)).padStart(2,'0');
 const ok=Math.abs(dr)<=3&&Math.abs(ds)<=3;if(!ok)bad++;console.log(d,'rise',f(t.rise),'pub',r,dr.toFixed(1),'set',f(t.set),'pub',s,ds.toFixed(1),ok?'OK':'FAIL','noon el',t.max.toFixed(1))}
const n=solarAt('2026-11-29',720);console.log('noon dir',n.x.toFixed(2),n.y.toFixed(2),n.z.toFixed(2));process.exit(bad?1:0);
