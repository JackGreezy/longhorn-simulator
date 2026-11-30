await loading?.phase(86,'Preparing the planner and controls…');
/* ---------- map ---------- */
const MS=.8;
let mapc;
function campusMap(){
 if(mapc)return mapc;
 mapc=document.createElement('canvas');mapc.width=(X1-X0)*MS;mapc.height=(Z1-Z0)*MS;
 const g=mapc.getContext('2d'),P=p=>{g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo']((q[0]-X0)*MS,(q[1]-Z0)*MS))};
 g.fillStyle='#d9dcb4';g.fillRect(0,0,mapc.width,mapc.height);
 for(const q of ground){P(q.p);g.fillStyle={g:'#b3cb8b',p:'#93bd78',k:'#d08a6c',a:'#efe4cc',w:'#6fb4c8'}[q.k];g.fill()}
 for(const [loops,color] of [[PMA_LAWNS,'#b3cb8b'],[[PMA_COURT],'#d8cdb9'],[[PMA_PARKING],'#a9abac']]){g.fillStyle=color;for(const loop of loops){P(loop);g.fill()}}
 g.lineCap=g.lineJoin='round';for(const w of ways){P(w.p);g.strokeStyle=w.cls==='r'?'#a9abac':w.cls==='p'?'#dba27e':'#f4ecda';g.lineWidth=Math.max(1.2,w.w*MS*.8);g.stroke()}
 g.fillStyle='rgba(80,120,60,.45)';for(const t of inTrees){g.beginPath();g.arc((t[0]-X0)*MS,(t[1]-Z0)*MS,2.4,0,TAU);g.fill()}
 for(const[n,sd,f]of OLOTS){P(pts(f));g.closePath();g.fillStyle='#c4c6c8';g.fill();g.strokeStyle='#8d9296';g.lineWidth=.6;g.stroke()}
 for(const b of blds){P(b.poly);g.closePath();g.fillStyle=b.garage?'#8fa9c9':b.code?'#cfa27e':'#c3b59b';g.fill();g.strokeStyle='#15233f';g.lineWidth=.7;g.stroke()}
 return mapc;
}
const NAMED=ways.filter(w=>(w.cls==='r'||w.cls==='p')&&w.name&&w.w<14),short=n=>n.replace(/^(West|East|North|South) /,m=>m[0]+' ').replace(/ Street$/,' St').replace(/ Avenue$/,' Ave').replace(/ Boulevard$/,' Blvd').replace(/ Drive$/,' Dr').replace(/ Lane$/,' Ln');
const LABS=(()=>{const o=[];for(const w of NAMED.slice().sort((a,b)=>b.w-a.w)){let L=0;const seg=[];for(let i=0;i+1<w.p.length;i++){const d=Math.hypot(w.p[i+1][0]-w.p[i][0],w.p[i+1][1]-w.p[i][1]);seg.push(d);L+=d}if(L<28)continue;let t=L/2;for(let i=0;i<seg.length;i++){if(t<=seg[i]){const a=w.p[i],b=w.p[i+1],x=lerp(a[0],b[0],t/seg[i]),z=lerp(a[1],b[1],t/seg[i]);if(!o.some(q=>q.n===w.name&&Math.hypot(q.x-x,q.z-z)<150)&&!o.some(q=>Math.hypot(q.x-x,q.z-z)<22)){let r=Math.atan2(b[1]-a[1],b[0]-a[0]);o.push({n:w.name,s:short(w.name),x,z,r})}break}t-=seg[i]}}return o})();
function streetAt(x,z){let b='',m=34;for(const w of NAMED)for(let i=0;i+1<w.p.length;i++){const a=w.p[i],c=w.p[i+1];if(Math.min(a[0],c[0])-m>x||Math.max(a[0],c[0])+m<x||Math.min(a[1],c[1])-m>z||Math.max(a[1],c[1])+m<z)continue;const d=segDist(x,z,[a[0],a[1],c[0],c[1]])[0]-w.w/2;if(d<m){m=d;b=w.name}}return b}
const lab2=(g,x,y,r,t,px)=>{while(r>Math.PI/2)r-=Math.PI;while(r<-Math.PI/2)r+=Math.PI;g.save();g.translate(x,y);g.rotate(r);g.font=`700 ${px}px "Public Sans",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=px/3.2;g.strokeStyle='#f6f3ea';g.lineJoin='round';g.strokeText(t,0,0);g.fillStyle='#15233f';g.fillText(t,0,0);g.restore()};
const mc=$('mini').firstElementChild,mg=mc.getContext('2d');
let stT=0;function mini(){if((stT-=1)<0){stT=15;const n=streetAt(me.x,me.z);$('street').textContent=n?short(n):'Off street'}const R=130,s=380/(2*R);mg.save();mg.fillStyle='#d9dcb4';mg.fillRect(0,0,380,380);mg.translate(190,190);mg.rotate(-camYaw);mg.scale(s/MS,s/MS);mg.drawImage(campusMap(),-(me.x-X0)*MS,-(me.z-Z0)*MS);mg.restore();
  {const c=Math.cos(-camYaw),n=Math.sin(-camYaw);const used=[],hit=(x,y,w,h)=>used.some(q=>Math.abs(q[0]-x)<(q[2]+w)/2&&Math.abs(q[1]-y)<(q[3]+h)/2);
   const sp2=SPINS.map(p=>[(p.x-me.x)**2+(p.z-me.z)**2,p]).filter(q=>q[0]<2.2e4).sort((p,q)=>p[0]-q[0]).map(q=>q[1]);for(const p of PINS.concat(sp2)){const u=p.x-me.x,v=p.z-me.z;let a=190+(u*c-v*n)*s,b=190+(u*n+v*c)*s;if(a<-20||a>400||b<-20||b>400)continue;const q0=pill(mg,0,0,p.s,p.bg,p.fg,15);a=clamp(a,q0.W/2+3,377-q0.W/2);b=clamp(b,q0.H/2+3,377-q0.H/2);if(hit(a,b,q0.W,q0.H))continue;used.push([a,b,q0.W,q0.H]);pill(mg,a,b,p.s,p.bg,p.fg,15).draw()}
   const seenS={};for(const l of (SET.d.mapNames?LABS:[]).map(l=>[(l.x-me.x)**2+(l.z-me.z)**2,l]).sort((p,q)=>p[0]-q[0]).map(q=>q[1])){const u=l.x-me.x,v=l.z-me.z;let a=190+(u*c-v*n)*s,b=190+(u*n+v*c)*s;if(a<-10||a>390||b<-10||b>390||seenS[l.s])continue;mg.font='700 17px "Public Sans",Arial,sans-serif';const tw=mg.measureText(l.s).width+8,r=l.r-camYaw,w=Math.abs(Math.cos(r))*tw+Math.abs(Math.sin(r))*18,h=Math.abs(Math.sin(r))*tw+Math.abs(Math.cos(r))*18;if(w>372||h>372)continue;/* slide along the street until the whole name fits */const dx=Math.cos(r),dy=Math.sin(r);let ox=a<w/2+3?w/2+3-a:a>377-w/2?377-w/2-a:0,oy=b<h/2+3?h/2+3-b:b>377-h/2?377-h/2-b:0,t=Math.abs(dx)>Math.abs(dy)?ox/dx:oy/dy;a+=dx*t;b+=dy*t;if(a<w/2-2||a>382-w/2||b<h/2-2||b>382-h/2)continue;if(hit(a,b,w*.8,h*.8))continue;seenS[l.s]=1;used.push([a,b,w*.8,h*.8]);lab2(mg,a,b,r,l.s,17)}for(const q of stops){const u=q[1]-me.x,v=q[2]-me.z,a=(u*c-v*n)*s,b=(u*n+v*c)*s;if(Math.abs(a)<180&&Math.abs(b)<180){mg.fillStyle='#1f5fa8';mg.fillRect(190+a-8,190+b-8,16,16);mg.fillStyle='#fff';mg.font='800 12px Arial';mg.textAlign='center';mg.textBaseline='middle';mg.fillText('B',190+a,190+b+1)}}}
  const put=(x,z,col,r,cl)=>{let u=x-me.x,v=z-me.z;const c=Math.cos(-camYaw),n=Math.sin(-camYaw);let a=(u*c-v*n)*s,b=(u*n+v*c)*s;const m=Math.max(Math.abs(a),Math.abs(b));if(m>175){if(!cl)return;a*=175/m;b*=175/m}mg.fillStyle=col;mg.strokeStyle='#15233f';mg.lineWidth=3;mg.beginPath();mg.arc(190+a,190+b,r,0,TAU);mg.fill();mg.stroke()};
  if(MP)put(MP.x,MP.z,'#2f5fa8',11,true);
  for(const i of items)if(i.cd<=0&&(SET.p.powerups||i.k==='scooter'))put(i.x,i.z,i.col,6);
  if(typeof NET!=='undefined'&&NET.on)for(const p of NET.peers.values()){put(p.x,p.z,'#19e3ff',11,true);const u=p.x-me.x,v=p.z-me.z,c=Math.cos(-camYaw),n=Math.sin(-camYaw),a=(u*c-v*n)*s,b=(u*n+v*c)*s;if(Math.abs(a)<165&&Math.abs(b)<160){const t=clamp(190+a,50,330),q=pill(mg,t,190+b-24,p.nm||'Student','#083a52','#8ff3ff',15);q.draw()}}
  if(st.guide)put(st.guide.x,st.guide.z,'#ff6a00',13,true);if(st.leg&&year!=='Senior')put(st.leg.t.b.cx,st.leg.t.b.cz,'#ff6a00',13,true);
  if(st.wander)for(const l of SPOTS)if(!st.seen.has(l.n))put(l.x,l.z,'#ff6a00',9,true);
  mg.save();mg.translate(190,190);mg.rotate(me.yaw-camYaw);mg.fillStyle='#fff';mg.strokeStyle='#15233f';mg.lineWidth=4;mg.beginPath();mg.moveTo(0,-18);mg.lineTo(13,14);mg.lineTo(0,7);mg.lineTo(-13,14);mg.closePath();mg.fill();mg.stroke();mg.restore()}
/* chapter, spirit and garage labels */
const PINS=[];for(const b of GARS)PINS.push({x:b.cx,z:b.cz,s:b.garage==='Parking garage'?'P':'P '+b.garage.replace('University Co-op Parking','Co-op').replace('State Parking ',''),bg:'#1f5fa8',fg:'#ffffff'});for(const[n,sd,f]of OLOTS){const p=pts(f),a=Math.abs(areaOf(p));if(!sd&&(n||a>900))PINS.push({x:p.reduce((s,q)=>s+q[0],0)/p.length,z:p.reduce((s,q)=>s+q[1],0)/p.length,s:n||'P',bg:'#5b87bd',fg:'#ffffff'})}
if(window.__pins)PINS.push(...window.__pins);
/* apartments and businesses: second in line for space, nearest first */
const SPINS=[];{const seen=new Set(),add=(s,x,z,bg,fg)=>{const k=s+'|'+Math.round(x/40)+'|'+Math.round(z/40);if(!s||seen.has(k))return;seen.add(k);SPINS.push({x,z,s:s.length>30?s.slice(0,29)+'…':s,bg,fg})};
 if(typeof WC_LABELS!=='undefined')for(const[n,x,z]of WC_LABELS)add(n,x,z,'#e8f0dc','#1f3a1c');
 for(const b of blds)if(b.name&&!b.code&&!b.garage&&!b.house&&b.cx<-180&&b.cz<700&&Math.abs(areaOf(b.poly))>350&&!/Garage|Parking|^The Diner/.test(b.name)&&!pois.some(q=>q[3]===b.name))add(b.name,b.cx,b.cz,'#e8f0dc','#1f3a1c');
 add('Victory Lap',-327,-207,'#fff1df','#8a3b00');for(const[n,x,z,k]of(typeof SHOP_LABELS!=='undefined'?SHOP_LABELS:pois.map(q=>[q[3],q[1],q[2],q[4]])))if(!/Victory Lap/.test(n))add(n,x,z,'#fff1df','#8a3b00')}
const pill=(g,x,y,t,bg,fg,px)=>{g.font=`800 ${px}px "Public Sans",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';const L=[''];for(const w of t.split(' ')){const q=L.at(-1)?L.at(-1)+' '+w:w;if(L.at(-1)&&q.length>11)L.push(w);else L[L.length-1]=q}const W=Math.max(...L.map(l=>g.measureText(l).width))+9,H=L.length*px*1.1+6;return{W,H,draw(){g.fillStyle=bg;g.strokeStyle='#15233f';g.lineWidth=1.5;g.beginPath();g.roundRect(x-W/2,y-H/2,W,H,4);g.fill();g.stroke();g.fillStyle=fg;L.forEach((l,i)=>{g.font=`800 ${px}px "Public Sans",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(l,x,y+(i-(L.length-1)/2)*px*1.1+1)})}}};
/* where you are on campus: the door you came in by while you are inside a building */
const outP=()=>ins&&ins.out?ins.out:me;
const view={x:120,z:0,s:1.05};let pickMode=null;
function bigMap(){const c=$('bigc'),g=c.getContext('2d'),s=view.s,at=(x,z)=>[700+(x-view.x)*s,500+(z-view.z)*s];g.fillStyle='#d9dcb4';g.fillRect(0,0,1400,1000);const o=at(X0,Z0);g.drawImage(campusMap(),o[0],o[1],(X1-X0)*s,(Z1-Z0)*s);
  g.textAlign='center';g.textBaseline='middle';const lab=(x,z,k,on,big)=>{const[a,b]=at(x,z);if(a<0||a>1400||b<0||b>1000)return;g.font=(big?'800 15px ':'600 12px ')+'Besley,Georgia,serif';const w=g.measureText(k).width+8;g.fillStyle=on?'#bf5700':'#eef5fa';g.fillRect(a-w/2,b-10,w,20);g.fillStyle=on?'#fff':'#15233f';g.fillText(k,a,b+1)};
  for(const k in targets){const t=targets[k],on=(st.leg&&st.leg.code===k&&year!=='Senior')||(st.guide&&st.guide.to.key===k);if(t.b.code)lab(t.b.cx,t.b.cz,k,on,true);else if(s>2.2||on)lab(t.b.cx,t.b.cz,k.slice(0,26),on)}
  for(const l of SET.d.mapNames?LABS:[])if(s>.75||NAMED.find(w=>w.name===l.n).w>=10){const[a,b]=at(l.x,l.z);if(a>0&&a<1400&&b>0&&b<1000)lab2(g,a,b,l.r,s>1.6?l.n:l.s,clamp(11*Math.sqrt(s),10,17))}
  if(s>1.1)for(const q of stops){const[a,b]=at(q[1],q[2]);g.fillStyle='#1f5fa8';g.fillRect(a-7,b-7,14,14);g.fillStyle='#fff';g.font='800 11px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('B',a,b+1)}
  if(s>1)for(const p of PINS){const[a,b]=at(p.x,p.z);if(a>0&&a<1400&&b>0&&b<1000)pill(g,a,b,p.s,p.bg,p.fg,clamp(9*Math.sqrt(s),10,15)).draw()}
  if(s>1.5){const U=[];for(const p of SPINS){const[a,b]=at(p.x,p.z);if(a<0||a>1400||b<0||b>1000)continue;const q=pill(g,a,b,p.s,p.bg,p.fg,11);if(U.some(o=>Math.abs(o[0]-a)<(o[2]+q.W)/2&&Math.abs(o[1]-b)<(o[3]+q.H)/2))continue;U.push([a,b,q.W,q.H]);q.draw()}}
  if(st.route){g.strokeStyle='#ff6a00';g.lineWidth=5;g.lineJoin='round';g.beginPath();st.route.forEach((n,i)=>g[i?'lineTo':'moveTo'](...at(n.x,n.z)));g.stroke()}
  if(st.wander)for(const l of SPOTS){const[x,y]=at(l.x,l.z);g.fillStyle=st.seen.has(l.n)?'#3f6138':'#ff6a00';g.beginPath();g.arc(x,y-16,8,0,TAU);g.fill()}
  for(const p of plan.items)if(p.pin){const[x,y]=at(p.pin.x,p.pin.z);g.fillStyle='#2f5fa8';g.beginPath();g.arc(x,y,8,0,TAU);g.fill()}
  pinOnBigMap(g,at);
  if(typeof NET!=='undefined'&&NET.on)for(const p of NET.peers.values()){const[x,y]=at(p.x,p.z);g.fillStyle='#19e3ff';g.strokeStyle='#083a52';g.lineWidth=4;g.beginPath();g.arc(x,y,11,0,TAU);g.fill();g.stroke();pill(g,x,y-26,p.nm||'Student','#083a52','#8ff3ff',15).draw()}
  if(mode!=='title'&&!pickMode){const[x,y]=at(outP().x,outP().z);g.save();g.translate(x,y);g.rotate(me.yaw);g.fillStyle='#fff';g.strokeStyle='#15233f';g.lineWidth=4;g.beginPath();g.moveTo(0,-17);g.lineTo(12,13);g.lineTo(0,6);g.lineTo(-12,13);g.closePath();g.stroke();g.fill();g.restore()}}
{const c=$('bigc');let d=null,moved=0;const P=new Map();const rel=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*1400/r.width,(e.clientY-r.top)*1000/r.height]},world=q=>[view.x+(q[0]-700)/view.s,view.z+(q[1]-500)/view.s];
 const zoom=(f,q)=>{const w=world(q);view.s=clamp(view.s*f,.5,6);view.x=w[0]-(q[0]-700)/view.s;view.z=w[1]-(q[1]-500)/view.s;bigMap()};
 c.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?1.18:.85,rel(e))},{passive:false});
 c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);P.set(e.pointerId,rel(e));d=rel(e);if(P.size===1)moved=0});
 c.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const q=rel(e);if(P.size===2){const[a,b]=[...P.values()],o=Math.hypot(a[0]-b[0],a[1]-b[1]);P.set(e.pointerId,q);const[a2,b2]=[...P.values()],n=Math.hypot(a2[0]-b2[0],a2[1]-b2[1]);moved=99;if(o>5)zoom(n/o,[(a2[0]+b2[0])/2,(a2[1]+b2[1])/2]);return}
  const o=P.get(e.pointerId);moved+=Math.hypot(q[0]-o[0],q[1]-o[1]);view.x-=(q[0]-o[0])/view.s;view.z-=(q[1]-o[1])/view.s;P.set(e.pointerId,q);bigMap()});
 const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(e.type==='pointerup'&&moved<9&&!P.size){const[x,z]=world(rel(e));if(x<westWalkBound(z,20)||x>X1-20||z<Z0+20||z>Z1-20)return;if(pickMode){const f=pickMode;pickMode=null;$('big').hidden=true;f({x:Math.round(x),z:Math.round(z)});return}dropPin(x,z)}};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);$('zin').onclick=()=>zoom(1.35,[700,500]);$('zout').onclick=()=>zoom(.74,[700,500])}
function teleport(x,z){if(ins)leave();const o=onField(x,z)?{x,z}:safeSpot(x,z);place(o,camYaw);st.ride=0;me.sc.visible=false;st.slow=0;if(st.leg)st.tele=true;for(const n of npcs)n.a=null;$('big').hidden=true;if(mode==='map')mode='play';if(st.guide)reroute();const t=Object.values(targets).filter(t=>t.b.code).map(t=>[polyDist(t.b,o.x,o.z),t.b.name]).sort((a,b)=>a[0]-b[0])[0];toast('You are by '+(t&&t[0]<160?t[1]:'West Campus')+'.')}
/* ---------- sound ---------- */
let ac=null,sndVol=1,snd=store.get('snd',true);const audio=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}};
function tone(f,d,v,t0=0,type='sine'){if(!ac||!snd)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+t0;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*sndVol+1e-5,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const blip=(f,d=.1)=>tone(f,d,.08,0,'triangle'),chime=l=>l.forEach((f,i)=>tone(f,.5,.08,i*.11,'triangle')),toll=n=>{for(let i=0;i<n;i++)for(const[k,v]of[[1,.12],[2.01,.05],[2.76,.04],[.5,.07]])tone(196*k,2.4,v,i*1.1)};
const step=()=>{if(!ac||!snd)return;tone(rnd(90,120),.06,.035,0,'square')};

