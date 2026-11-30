/* ---------- 71b: gym and sports-building interiors: Gregory Gym, Recreational Sports Center, Jamail Swimming Center, Bellmont, Anna Hiss (now an engineering lab), Moody Center, the basketball practice building that replaced Cooley Pavilion, Moncrief-Neuhaus.
   Entry points: enterGym(key), gymAct() (outdoors prompt), gymIns() (indoors prompt: call from insTick when ins.gym), gymTick(dt). Sources and doubts: data-prep/gyms.md ---------- */
LN.gym=`Spot me? I mean emotionally.|It's not a PR until you tell three strangers.|Leg day is every day if you skip it every day.|Please re-rack the weights. The weights have feelings.|I came for one set and stayed for the vibes.|That treadmill is going nowhere, and so am I.|Protein shake? It's mostly chalk and hope.|The mirror says I look great. The mirror works here.|My gym bag has seen things.|I'm not sweating. My eyes are just working hard.|Wipe the bench. Be the person you want to see.|Four courts and somehow still a line for the left one.|Please don't drop the dumbbell. I just got over the last one.|I hit my goal. It was walking in the door.|Cardio is just running away from your problems in place.|The squat rack is my emotional support rack.|Rest day? I only have rest days.|The climbing wall is just a ladder with attitude.|I lift so my backpack feels light.|Your form is great. Mine is mostly optimism.|Hydrate or die-drate.|Gregory Gym has been here since 1930. It has witnessed worse form than yours.|Do you work out here? I'm mostly decorative.|Just one more set. I said that two sets ago.|Pickup is a team sport. Elbows are a team sport.|Call next! Call next! Call next!|Bro, the three-point line is a suggestion?|The track up there is one-seventh of a mile. Count the laps like a hero.|I lift heavy things and put them down. Professionals.|Free weights, free advice, free eye contact.|Be kind. Everyone here is also tired.|You got this. Seriously. Just the next rep.|Nice shot. Okay, nice try.|Is anyone using this bench or is it a coat rack?|The vending machine is my pre-workout.|I only came for the air conditioning and ended up deadlifting.|If you see me on the floor, I'm stretching.|Warm up first. Your hamstrings are not a surprise party.|It's day one. Again. I love day one.|Some people have gym anxiety. I have gym excitement and a bad knee.|The rower and I are on speaking terms. Barely.|I stretched. That counts as cardio today.|Burnt orange shorts. Maximum confidence.|If you smile at the people on the treadmill they speed up.|Sorry, I thought that was my towel.|Racquetball is just angry handball with a plan.|I do my best thinking between sets.|Thank you for spotting me. I will name my first plant after you.|Sixty seconds rest. Not sixty-five. Not a minute and a snack.`.split('|');
LN.swim=`Lane etiquette: circle swim, no passing on the left, no singing.|I've been doing the same flip turn since freshman year.|The water is the only quiet place on campus.|Fifty meters. One breath. Don't ask me about the other forty-nine.|Is it chlorine or is it just my eyes crying?|Sharing a lane is a love language.|Tap my foot if you want to pass. Gently.|Goggles are just fancy tears.|I swim like I study: panicked, but with great technique.|Backstroke is just ceiling appreciation.|I'm not drowning, I'm practicing my hold.|That's a ten-meter platform. I'm a five-meter person. In spirit.|The diving well is deeper than my plans for the semester.|Kickboards are a lifestyle.|Pull buoys: for people who've given up on legs.|I get out of the pool with extra gravity.|Lifeguards: they watch, they hope, they whistle.|Splash zone starts at the second lane.|Cold water builds character. Warm water builds happiness.|Count your laps. I lost count at 'a few'.|Stay hydrated. Yes, even here.|Stroke, stroke, breathe. That's the whole spiritual journey.`.split('|');

function enterGym(k){return GYMK.enter(k)}
function gymAct(){return GYMK.act()}
function gymIns(){return GYMK.insAct()}
function gymTick(dt){GYMK.tick(dt)}
const GYMK=(()=>{
const PI=Math.PI,KEYS={GRE:'gre',BEL:'bel',AHG:'ahg',MOODY:'moody','Recreational Sports Center':'rsc','Lee and Joe Jamail Texas Swimming Center':'jam','Basketball and Rowing Training Facility':'bbr','Moncrief-Neuhaus Athletic Center':'mnh'},
 NAMES={gre:'Gregory Gymnasium',bel:'Bellmont Hall',ahg:'Anna Hiss Gymnasium',moody:'Moody Center',rsc:'Recreational Sports Center',jam:'Lee and Joe Jamail Texas Swimming Center',bbr:'Basketball and Rowing Training Facility',mnh:'Moncrief-Neuhaus Athletic Center'};
const CCa={},col=h=>CCa[h]||(CCa[h]=C(h)),tex={},GC={};
const SKN=['#f0c8a4','#d9a27c','#b57b52','#8a5a3a','#5f3d28'],HRN=['#2b1b12','#4a2f1c','#6b4423','#a9793f','#151112','#8c3f1f'],SHN=['#bf5700','#f4f1ea','#2f5fa8','#3f6138','#d9a520','#6b2c4f','#2d2d30','#c9302c','#4a8f8c'],PTN=['#2d2d30','#2d3f5e','#3b3b42','#bf5700','#6b6f73','#1f3b2c'];
const VM=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
let B=null,ACT=null,GB=null,chatT=2,ph=0;
const pg=(k,f)=>GC[k]||(GC[k]=f());
const g2=(a,b)=>Math.hypot(a,b);

/* ---------- build context helpers ---------- */
const bx=(x,y,z,w,h,d,c,r=0)=>box(B.G,x,y,z,w,h,d,col(c),r);
const seg=(x0,z0,x1,z1)=>B.segs.push([x0,z0,x1,z1]);
const blk=(x,z,w,d,r=0)=>{const c=Math.cos(r),s=Math.sin(r),p=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+u*c-v*s,z+u*s+v*c]);for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4];seg(a[0],a[1],b[0],b[1])}};
const wall=(x0,z0,x1,z1,h,c)=>B.W.push([x0,z0,x1,z1,h,c]);
const door=(x,z,ax,w=2.4)=>B.D.push({x,z,ax,w});
const quadF=(x0,z0,x1,z1,y,c,up=true)=>B.G.quad([x0,y,z0],[x0,y,z1],[x1,y,z1],[x1,y,z0],up?UP:[0,-1,0],col(c));
function room(x0,z0,x1,z1,h,o={}){const wc=o.wc||B.wc;wall(x0,z0,x1,z0,h,wc);wall(x0,z1,x1,z1,h,wc);wall(x0,z0,x0,z1,h,wc);wall(x1,z0,x1,z1,h,wc);if(o.holes)floorHoles(x0,z0,x1,z1,o.fy||0,o.fc||'#b9b3a6',o.holes);else quadF(x0,z0,x1,z1,o.fy||0,o.fc||'#b9b3a6');if(!o.open){quadF(x0,z0,x1,z1,h,o.cc||'#eeeae0',false);const nx=Math.max(1,Math.round((x1-x0)/7)),nz=Math.max(1,Math.round((z1-z0)/7));if(o.lights!==false)for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)bx(x0+(i+.5)*(x1-x0)/nx,h-.1,z0+(j+.5)*(z1-z0)/nz,1.8,.06,.5,'#fffdf0')}B.len=Math.max(B.len,x1)}
function walls(){/* cut doors out of walls, draw pieces with collision */const{W,D}=B,seen=new Set();for(const w of W){const[x0,z0,x1,z1,h,c]=w,hz=Math.abs(z1-z0)<.01,a=hz?Math.min(x0,x1):Math.min(z0,z1),b=hz?Math.max(x0,x1):Math.max(z0,z1),L=hz?z0:x0,key=(hz?'h':'v')+L.toFixed(2)+'|'+a.toFixed(2)+'|'+b.toFixed(2);if(seen.has(key))continue;seen.add(key);
  const gaps=D.filter(d=>hz?d.ax==='x'&&Math.abs(d.z-L)<.06&&d.x>a-.01&&d.x<b+.01:d.ax==='z'&&Math.abs(d.x-L)<.06&&d.z>a-.01&&d.z<b+.01).map(d=>{const p=hz?d.x:d.z;return[Math.max(a,p-d.w/2),Math.min(b,p+d.w/2)]}).sort((u,v)=>u[0]-v[0]);let cur=a;const P=[];for(const q of gaps){if(q[0]>cur+.01)P.push([cur,q[0]]);cur=Math.max(cur,q[1])}if(cur<b-.01)P.push([cur,b]);
  for(const[p,q]of P){const m=(p+q)/2,l=q-p;if(hz){bx(m,0,L,l,h,.3,c);seg(p,L,q,L)}else{bx(L,0,m,.3,h,l,c);seg(L,p,L,q)}}
  if(h>3.2)for(const q of gaps){const m=(q[0]+q[1])/2,l=q[1]-q[0];if(hz)bx(m,2.7,L,l,h-2.7,.3,c);else bx(L,2.7,m,.3,h-2.7,l,c);
   /* door frame posts */for(const e of[q[0]-.06,q[1]+.06]){if(hz)bx(e,0,L,.12,2.72,.38,'#6b4a30');else bx(L,0,e,.38,2.72,.12,'#6b4a30')}}}}
const signMat=(t,bg,fg)=>{const k='s'+t+bg+fg;return tex[k]||(tex[k]=new T.MeshBasicMaterial({map:canvas(512,128,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font='800 62px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const k2=Math.min(1,(w-26)/g.measureText(t).width);g.save();g.translate(w/2,h/2+3);g.scale(k2,1);g.fillText(t,0,0);g.restore()})}))};
const sign=(t,x,y,z,ry,w=3,bg='#15233f',fg='#ffffff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,w/4),signMat(t,bg,fg));m.position.set(x,y,z);m.rotation.y=ry;B.s.add(m);return m};
const board=(lines,x,y,z,ry,w,h,bg,fg,title)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:canvas(512,Math.round(512*h/w),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.textAlign='left';g.textBaseline='top';g.font='800 40px "Public Sans",Arial,sans-serif';g.fillText(title,24,14);g.font='700 28px "Public Sans",Arial,sans-serif';lines.forEach((l,i)=>g.fillText(l,24,72+i*38))})}));m.position.set(x,y,z);m.rotation.y=ry;B.s.add(m)};
const texPlane=(cx,cz,w,d,y,map,ry=0)=>{const mt=new T.MeshLambertMaterial({map,polygonOffset:true,polygonOffsetFactor:-(y>.03?3:1.5),polygonOffsetUnits:-2});const m=new T.Mesh(new T.PlaneGeometry(w,d),mt);m.rotation.order='YXZ';m.rotation.x=-PI/2;m.rotation.y=ry;m.position.set(cx,y,cz);B.s.add(m);return m};
const courtTex=()=>tex.court||(tex.court=canvas(1024,566,(g,w,h)=>{const m=w/30,cx=w/2,cy=h/2;g.fillStyle='#c79a5c';g.fillRect(0,0,w,h);g.fillStyle='#d9ac6c';g.fillRect(cx-14.325*m,cy-7.62*m,28.65*m,15.24*m);for(let x=0;x<w;x+=17){g.fillStyle=(x/17)%2?'rgba(110,60,15,.07)':'rgba(255,235,180,.09)';g.fillRect(x,0,17,h)}
  g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(cx-14.325*m,cy-7.62*m,28.65*m,15.24*m);g.beginPath();g.moveTo(cx,cy-7.62*m);g.lineTo(cx,cy+7.62*m);g.stroke();g.beginPath();g.arc(cx,cy,1.8*m,0,TAU);g.stroke();
  for(const s of[-1,1]){const bx0=cx+s*14.325*m,kx=bx0-s*5.8*m;g.fillStyle='#bf5700';g.fillRect(Math.min(bx0,kx),cy-2.45*m,5.8*m,4.9*m);g.strokeRect(Math.min(bx0,kx),cy-2.45*m,5.8*m,4.9*m);g.beginPath();g.arc(kx,cy,1.8*m,0,TAU);g.stroke();const hx=bx0-s*1.575*m;g.beginPath();g.moveTo(bx0,cy-6.6*m);g.lineTo(hx-s*0,cy-6.6*m);g.stroke();g.beginPath();g.moveTo(bx0,cy+6.6*m);g.lineTo(hx,cy+6.6*m);g.stroke();const a0=Math.asin(6.6/6.75);g.beginPath();g.arc(hx,cy,6.75*m,s>0?PI-a0:-a0,s>0?PI+a0:a0,false);g.stroke()}}));
const woodTex=()=>tex.wood||(tex.wood=canvas(256,256,(g,w,h)=>{g.fillStyle='#cfa467';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){g.fillStyle=(x/16)%2?'rgba(110,60,15,.09)':'rgba(255,235,180,.1)';g.fillRect(x,0,16,h)}for(let i=0;i<40;i++){g.fillStyle='rgba(90,50,10,.07)';g.fillRect(Math.random()*w,Math.random()*h,18,2)}}));
const woodFloor=(x0,z0,x1,z1,y=.02)=>{const t=woodTex().clone();t.needsUpdate=true;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set((x1-x0)/6,(z1-z0)/6);return texPlane((x0+x1)/2,(z0+z1)/2,x1-x0,z1-z0,y,t)};
const mirrorM=()=>tex.mir||(tex.mir=new T.MeshLambertMaterial({color:'#bcd6de',emissive:'#2a4048',side:T.DoubleSide}));
const mirror=(x0,z0,x1,z1,y0,h)=>{const L=g2(x1-x0,z1-z0),m=new T.Mesh(new T.PlaneGeometry(L,h),mirrorM());m.position.set((x0+x1)/2,y0+h/2,(z0+z1)/2);m.rotation.y=Math.atan2(-(z1-z0),x1-x0)+0;m.rotation.y=-Math.atan2(z1-z0,x1-x0);B.s.add(m);bx((x0+x1)/2,y0-.04,(z0+z1)/2,L,.05,.08,'#4b4f55',Math.atan2(z1-z0,x1-x0))};

/* ---------- hoops, courts ---------- */
function hoop(x,z,dir){/* backboard at x, rim dir*.5 inside the court; dir=+1 means the court is to +x */bx(x-dir*.9,0,z,.14,2.6,.14,'#3b3f44');bx(x-dir*.45,2.55,z,.9,.1,.1,'#3b3f44');bx(x,2.9,z,.06,1.05,1.8,'#f2f2ee');bx(x+dir*.03,3.0,z,.03,.45,.59,'#bf5700');const rx=x+dir*.5;for(let i=0;i<8;i++){const a=i/8*TAU;bx(rx+Math.cos(a)*.23,3.05,z+Math.sin(a)*.23,.18,.03,.05,'#e0561a',-a+PI/2)}B.hoops.push({x:rx,z,y:3.05,dir})}
function court(cx,cz,o={}){const L=28.65*(o.s||1),Wd=15.24*(o.s||1);texPlane(cx,cz,30*(o.s||1),16.6*(o.s||1),.04,courtTex());hoop(cx-L/2,cz,1);hoop(cx+L/2,cz,-1);if(o.vb){bx(cx,0,cz-Wd/2-.1,.1,2.4,.1,'#555');bx(cx,0,cz+Wd/2+.1,.1,2.4,.1,'#555');bx(cx,1.55,cz,.03,.9,Wd+.2,'#e8e8e8')}if(o.num)sign('COURT '+o.num,cx,8.2,cz,0,3.2,'#15233f','#fff');B.courts.push({cx,cz,L,Wd})}

/* ---------- equipment ---------- */
const DKc='#2b2d31',STc='#8c9399',RBc='#1f2125';
function tread(x,z,r=0){bx(x,0,z,1.9,.2,.75,DKc,r);bx(x,.2,z,1.6,.04,.58,'#0e0e10',r);const c=Math.cos(r),s=Math.sin(r),p=u=>[x+u*c,z+u*s];for(const e of[-.32,.32]){const q=[x+Math.cos(r+PI/2)*e+.78*c,z+Math.sin(r+PI/2)*e+.78*s];bx(q[0],.2,q[1],.06,1.0,.06,STc)}const f=p(.82);bx(f[0],1.0,f[1],.16,.3,.62,'#1c1f23',r);bx(f[0],1.08,f[1],.02,.18,.5,'#5fa8d3',r);B.spots.push({x,z,r:1.1,k:'tread',yaw:Math.atan2(c,-s),lab:'Run on the treadmill',y:.2})}
function bike(x,z,r=0){bx(x,0,z,.9,.08,.5,DKc,r);bx(x-Math.cos(r)*.2,.08,z-Math.sin(r)*.2,.1,.6,.1,STc,r);bx(x-Math.cos(r)*.3,.68,z-Math.sin(r)*.3,.34,.08,.22,'#1c1f23',r);bx(x+Math.cos(r)*.28,.5,z+Math.sin(r)*.28,.1,.62,.1,STc,r);bx(x+Math.cos(r)*.28,1.1,z+Math.sin(r)*.28,.1,.12,.5,'#1c1f23',r);bx(x+Math.cos(r)*.05,.38,z+Math.sin(r)*.05,.12,.12,.9,'#555a60',r+PI/2);B.spots.push({x:x-Math.cos(r)*.3,z:z-Math.sin(r)*.3,r:1,k:'bike',yaw:Math.atan2(Math.cos(r),-Math.sin(r)),lab:'Spin on the bike',y:.1})}
function rower(x,z,r=0){bx(x,.2,z,2.1,.08,.14,STc,r);bx(x+Math.cos(r)*1.0,0,z+Math.sin(r)*1.0,.5,.55,.6,DKc,r);bx(x,.3,z,.34,.08,.3,'#1c1f23',r);B.spots.push({x,z,r:1,k:'rower',yaw:Math.atan2(Math.cos(r),-Math.sin(r)),lab:'Row a short piece',y:.3})}
function stairm(x,z,r=0){bx(x,0,z,.9,1.2,.9,DKc,r);bx(x,1.2,z,.4,.9,.5,'#1c1f23',r);bx(x+Math.cos(r)*.3,1.5,z+Math.sin(r)*.3,.1,.1,.6,STc,r);blk(x,z,.9,.9,r);B.spots.push({x:x-Math.cos(r)*.9,z:z-Math.sin(r)*.9,r:1,k:'bike',yaw:Math.atan2(Math.cos(r),-Math.sin(r)),lab:'Climb the stair machine',y:.1})}
function plates(x,y,z,n,r=0){for(let i=0;i<n;i++)bx(x,y+i*.06,z,.45,.05,.45,i%2?'#222428':'#a02c2c',r)}
function barbell(x,y,z,r=0,pl=2){const c=Math.cos(r),s=Math.sin(r);bx(x,y,z,2.2,.03,.03,'#c8ccd0',r);for(const e of[-1,1])for(let i=0;i<pl;i++)bx(x+c*e*(.78-i*.07),y-.2,z+s*e*(.78-i*.07),.05,.4,.4,i%2?'#222428':'#c9302c',r)}
function rack(x,z,r=0){/* squat rack with a loaded bar */const c=Math.cos(r),s=Math.sin(r);for(const[u,v]of[[-.6,-.7],[-.6,.7],[.6,-.7],[.6,.7]])bx(x+u*c-v*s,0,z+u*s+v*c,.1,2.3,.1,'#c33a20');bx(x,2.2,z,1.3,.08,1.5,'#c33a20',r);barbell(x,1.5,z,r,3);blk(x,z,1.5,1.7,r);B.spots.push({x:x+Math.cos(r+PI/2)*1.4,z:z+Math.sin(r+PI/2)*1.4,r:1.4,k:'lift',yaw:Math.atan2(-Math.cos(r+PI/2),Math.sin(r+PI/2)),lab:'Squat under the bar',y:0})}
function bench(x,z,r=0){const c=Math.cos(r),s=Math.sin(r);bx(x,.42,z,1.3,.12,.34,'#1c1f23',r);for(const u of[-.55,.55])bx(x+u*c,0,z+u*s,.08,.42,.5,STc,r);for(const e of[-.38,.38])bx(x-.7*c+e*-s,0,z-.7*s+e*c,.07,1.25,.07,'#c33a20');bx(x-.7*c,1.2,z-.7*s,.07,.07,.9,'#c33a20',r+PI/2);barbell(x-.7*c,1.28,z-.7*s,r+PI/2,2);blk(x,z,1.8,1.0,r);B.spots.push({x:x+Math.cos(r+PI/2)*1.1,z:z+Math.sin(r+PI/2)*1.1,r:1.3,k:'lift',yaw:Math.atan2(-Math.cos(r+PI/2),Math.sin(r+PI/2)),lab:'Bench press',y:0})}
function dbRack(x,z,r=0,len=4){const c=Math.cos(r),s=Math.sin(r);for(const t of[0,1]){bx(x,.35+t*.55,z,len,.06,.5,'#2a2d31',r)}for(let i=0;i<len*2.5;i++){const u=-len/2+.2+i*.4;for(const t of[0,1]){bx(x+u*c,.41+t*.55,z+u*s,.28,.17,.17,i%2?'#1a1c1f':'#3a3d42',r)}}bx(x,0,z,len,.35,.4,'#2a2d31',r);blk(x,z,len,.6,r)}
function machine(x,z,r=0,cc='#bf5700'){bx(x,0,z,.9,.1,1.3,DKc,r);const c=Math.cos(r),s=Math.sin(r);bx(x-.35*c,0,z-.35*s,.18,2.2,.4,STc,r);bx(x-.35*c,.3,z-.35*s,.2,1.0,.34,'#6a6f76',r);bx(x+.1*c,.4,z+.1*s,.5,.14,.45,'#1c1f23',r);bx(x-.1*c,.55,z-.1*s,.14,.7,.45,'#1c1f23',r);bx(x,1.6,z,.8,.06,.06,cc,r);blk(x,z,.9,1.3,r);B.spots.push({x:x+Math.cos(r)*.9,z:z+Math.sin(r)*.9,r:1.2,k:'lift',yaw:Math.atan2(-c,s),lab:'Try the machine',y:0})}
function mat(x,z,w,d,c='#3a6ea5'){bx(x,0,z,w,.06,d,c)}
function bag(x,z){bx(x,0,z,.05,.05,.05,'#000');cyl(B.G,x,.2,z,.2,.2,1.1,col('#c33a20'),8);bx(x,1.3,z,.02,1.6,.02,'#555')}
function climbWall(x0,x1,z,h,dirz){/* panel wall on plane z, facing dirz; coloured holds */const w=x1-x0;bx((x0+x1)/2,0,z-dirz*.15,w,h,.3,'#a39a8c');bx((x0+x1)/2,0,z+dirz*.5,w,.18,1.2,'#3a6ea5');const cs=['#d63a2a','#f2b21a','#2f8f4e','#2f6bb0','#8a3fa5','#f4f4f0','#e07a1a','#1a1a1a'];let n=0;for(let i=0;i<5;i++)for(let k=0;k<Math.floor(w*3);k++)for(let j=0;j<Math.floor(h*1.8);j++){if(((k*7+j*13+i*3)%5)!==0)continue;if(n++>420)break;const cc=cs[(k+i)%cs.length],ux=x0+.3+k/3+Math.sin(j*2+k)*.1,uy=.4+j/1.8+Math.cos(k*3)*.1;bx(ux,uy,z+dirz*.02,.2,.12,.12,cc)}
  const cap=Math.floor(w/4);for(let i=0;i<cap;i++){const xx=x0+2+i*4;sign('ROUTE '+(i+1),xx,.8,z+dirz*.04,dirz>0?0:PI,1.4,'#15233f','#fff')}B.spots.push({x:(x0+x1)/2,z:z+dirz*.55,r:3.5,k:'climb',yaw:dirz>0?PI:0,lab:'Climb the wall',y:0,top:h-1.5,lane:[x0+1,x1-1]})}
function benchP(x,z,w,r=0){bx(x,.42,z,w,.08,.4,'#8a5a3a',r);for(const e of[-.45,.45])bx(x+e*w*.95/1*Math.cos(r)*.5,0,z+e*w*.95*Math.sin(r)*.5,.08,.42,.35,'#444')}
function lockers(x0,z0,x1,z1,r=0){const L=g2(x1-x0,z1-z0),n=Math.floor(L/.4),c=Math.cos(Math.atan2(z1-z0,x1-x0)),s=Math.sin(Math.atan2(z1-z0,x1-x0));for(let i=0;i<n;i++)bx(x0+c*(i+.5)*.4,0,z0+s*(i+.5)*.4,.38,2,.5,i%3?'#46525e':'#5b6a78',Math.atan2(z1-z0,x1-x0))}
function trusses(x0,z0,x1,z1,h,step=8){for(let x=x0+step/2;x<x1;x+=step)bx(x,h-1.1,(z0+z1)/2,.45,.7,z1-z0,'#585d64')}

/* ---------- people ---------- */
function person(o={}){const sh=o.sh||pick(SHN),pt=o.pt||pick(PTN),sk=o.sk||pick(SKN),hr=o.hair||pick(HRN),lg=!!o.long;
 const body=pg('b'+sh+sk+hr+lg,()=>{const P=[[CL(.2,.36),M(0,1.16,0,1.18,1,.74),sh],[SL,M(0,1.4,0,.3,.13,.16),sh],[SL,M(0,1.75,0,.14,.18,.16),sk],[CYL(.06,.07,.14,8),M(0,1.57,0),sk],[SL,M(0,1.81,.03,.155,.15,.165),hr]];if(lg)P.push([CL(.115,.2),M(0,1.57,.115,1.15,1,.5),hr]);return mergeS(P)});
 const leg=pg('l'+pt,()=>mergeS([[CL(.095,.58),M(0,-.4,0,1,1,1.05),pt],[SL,M(0,-.8,-.07,.1,.07,.18),'#f2f2f2']])),arm=pg('a'+sh+sk,()=>mergeS([[CL(.07,.3),M(0,-.2,0),sh],[CL(.05,.2),M(0,-.5,0),sk]]));
 const g=new T.Group(),m=new T.Mesh(body,VM);g.add(m);const pv=(geo,x,y)=>{const p=new T.Group();p.position.set(x,y,0);p.add(new T.Mesh(geo,VM));g.add(p);return p};
 const n={g,L:pv(leg,-.13,.84),R:pv(leg,.13,.84),A:pv(arm,-.33,1.46),B:pv(arm,.33,1.46),x:0,z:0,y:0,yaw:0,ph:Math.random()*6,f:null,s:Math.random()*6};B.s.add(g);B.npcs.push(n);return n}
const gput=(n,x,z,y=0,yaw=n.yaw)=>{n.x=x;n.z=z;n.y=y;n.yaw=yaw;n.g.position.set(x,y,z);n.g.rotation.y=-yaw};
const aim=(n,tx,tz)=>{n.yaw=Math.atan2(tx-n.x,-(tz-n.z))};
const poseLift=(n,t)=>{const k=2.2+Math.sin(t*2.2+n.s)*.8;n.A.rotation.x=k;n.B.rotation.x=k};
function npcLift(x,z,yaw,y=0){const n=person();gput(n,x,z,y,yaw);n.f=(dt,t)=>{poseLift(n,t);n.g.position.y=y+Math.max(0,Math.sin(t*2.2+n.s))*.04};return n}
function npcRun(x,z,yaw,sp=8,y=0){const n=person();gput(n,x,z,y,yaw);n.f=(dt)=>{n.ph+=dt*sp;const s=Math.sin(n.ph);n.L.rotation.x=s*.9;n.R.rotation.x=-s*.9;n.A.rotation.x=-s*.8;n.B.rotation.x=s*.8;n.g.position.y=y+Math.abs(s)*.05};return n}
function npcBike(x,z,yaw){const n=person();gput(n,x,z,.35,yaw);n.f=(dt)=>{n.ph+=dt*6;n.L.rotation.x=-1.0+Math.sin(n.ph)*.6;n.R.rotation.x=-1.0-Math.sin(n.ph)*.6;n.A.rotation.x=1.3;n.B.rotation.x=1.3};return n}
function npcRow(x,z,yaw){const n=person();gput(n,x,z,.35,yaw);n.f=(dt)=>{n.ph+=dt*2.2;const k=(Math.sin(n.ph)+1)/2;n.L.rotation.x=-1.3+k*.5;n.R.rotation.x=-1.3+k*.5;n.A.rotation.x=1.2+k*.9;n.B.rotation.x=1.2+k*.9;n.g.rotation.x=0};return n}
function npcStand(x,z,yaw,o){const n=person(o);gput(n,x,z,0,yaw);n.f=(dt,t)=>{n.A.rotation.x=Math.sin(t*.7+n.s)*.05;n.B.rotation.x=-Math.sin(t*.7+n.s)*.05};return n}
function npcSwim(x0,x1,z,yw=-.18,sp=1.5,axis='x'){const n=person({sh:'#222',pt:'#222'});n.swim=true;n.d=1;n.u=x0+Math.random()*(x1-x0);gput(n,0,0,yw);n.g.rotation.order='YXZ';n.f=(dt)=>{n.u+=n.d*sp*dt;if(n.u>x1){n.u=x1;n.d=-1}if(n.u<x0){n.u=x0;n.d=1}n.ph+=dt*5;const s=Math.sin(n.ph);n.A.rotation.x=n.ph;n.B.rotation.x=n.ph+PI;n.L.rotation.x=s*.35;n.R.rotation.x=-s*.35;n.yaw=axis==='x'?(n.d>0?PI/2:-PI/2):(n.d>0?PI:0);n.x=axis==='x'?n.u:z;n.z=axis==='x'?z:n.u;n.g.position.set(n.x,yw+Math.sin(n.ph*.5)*.03,n.z);n.g.rotation.y=-n.yaw;n.g.rotation.x=-1.45};return n}
function npcClimb(x,z,top,faceYaw){const n=person({sh:'#d9a520'});gput(n,x,z,0,faceYaw);n.u=Math.random()*top;n.d=1;n.f=(dt)=>{n.u+=n.d*.42*dt;if(n.u>top){n.u=top;n.d=-1}if(n.u<0){n.u=0;n.d=1}n.ph+=dt*2.6;const s=Math.sin(n.ph);n.A.rotation.x=2.6+s*.5;n.B.rotation.x=2.6-s*.5;n.L.rotation.x=.5+s*.4;n.R.rotation.x=.5-s*.4;n.g.position.y=n.u};return n}
function npcJog(poly,y,sp=3.4,rev=false){const n=person();let len=0;const Ls=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],l=g2(b[0]-a[0],b[1]-a[1]);Ls.push(l);len+=l}n.u=Math.random()*len;n.f=(dt)=>{n.u=(n.u+sp*dt*(rev?-1:1)+len)%len;let u=n.u,i=0;while(u>Ls[i]){u-=Ls[i];i++}const a=poly[i],b=poly[(i+1)%poly.length],t=u/Ls[i];n.x=a[0]+(b[0]-a[0])*t;n.z=a[1]+(b[1]-a[1])*t;n.yaw=Math.atan2(b[0]-a[0],-(b[1]-a[1]))+(rev?PI:0);n.ph+=dt*sp*2.6;const s=Math.sin(n.ph);n.L.rotation.x=s*.9;n.R.rotation.x=-s*.9;n.A.rotation.x=-s*.8;n.B.rotation.x=s*.8;n.g.position.set(n.x,y+Math.abs(s)*.05,n.z);n.g.rotation.y=-n.yaw};n.f(0);return n}
/* pickup game: players trot between spots, one ball arcs to the hoops every few seconds */
function pickup(c,nPl=6){const ball=new T.Mesh(pg('ball',()=>new T.SphereGeometry(.12,10,8)),pg('ballM',()=>new T.MeshLambertMaterial({color:'#d2691e'})));B.s.add(ball);const P=[];for(let i=0;i<nPl;i++){const n=person({sh:i%2?'#f4f1ea':'#2d2d30'});gput(n,c.cx+rnd(-8,8),c.cz+rnd(-5,5));n.tx=n.x;n.tz=n.z;n.wait=rnd(0,2);P.push(n)}
 const S={ph:'dr',t:0,h:null,sx:0,sz:0,hx:0,hz:0,ok:true};const pickH=P[0];S.h=pickH;
 B.anim.push((dt)=>{S.t+=dt;for(const n of P){n.wait-=dt;if(n.wait<0&&g2(n.x-n.tx,n.z-n.tz)<.4){n.tx=c.cx+rnd(-c.L/2+2,c.L/2-2);n.tz=c.cz+rnd(-c.Wd/2+1,c.Wd/2-1);n.wait=rnd(.2,1.8)}const d=g2(n.tx-n.x,n.tz-n.z),v=d>.4?(n===S.h?3.2:4.4):0;if(d>.4){n.x+=(n.tx-n.x)/d*v*dt;n.z+=(n.tz-n.z)/d*v*dt;aim(n,n.tx,n.tz)}n.ph+=v*dt*2.4;const s=Math.sin(n.ph)*(v?1:0);n.L.rotation.x=s*.9;n.R.rotation.x=-s*.9;n.A.rotation.x=-s*.7;n.B.rotation.x=s*.7;n.g.position.set(n.x,Math.abs(s)*.05,n.z);n.g.rotation.y=-n.yaw}
  const h=S.h;if(S.ph==='dr'){ball.position.set(h.x+Math.sin(h.yaw)*.4,.5+Math.abs(Math.sin(S.t*7))*.55,h.z-Math.cos(h.yaw)*.4);h.A.rotation.x=1.2;if(S.t>2.6){const hp=B.hoops.filter(q=>Math.abs(q.z-c.cz)<2&&Math.abs(q.x-c.cx)<c.L/2+1).sort((a,b)=>g2(a.x-h.x,a.z-h.z)-g2(b.x-h.x,b.z-h.z))[0];if(hp){S.ph='sh';S.t=0;S.sx=ball.position.x;S.sz=ball.position.z;S.hx=hp.x;S.hz=hp.z;S.ok=Math.random()<.55;aim(h,hp.x,hp.z);h.tx=h.x;h.tz=h.z}else S.t=0}}
  else if(S.ph==='sh'){const k=Math.min(1,S.t/1.05);h.A.rotation.x=h.B.rotation.x=2.8;ball.position.set(S.sx+(S.hx-S.sx)*k,2.0+1.05*k+Math.sin(k*PI)*2.6,S.sz+(S.hz-S.sz)*k);if(k>=1){S.ph='fall';S.t=0}}
  else if(S.ph==='fall'){ball.position.set(S.hx+(S.ok?0:Math.sign(S.hx-c.cx)*-.7*Math.min(1,S.t*3)),Math.max(.12,3.05-S.t*S.t*4.9),S.hz);if(ball.position.y<=.13){S.ph='dr';S.t=0;S.h=P[(P.indexOf(S.h)+1+(Math.random()*(P.length-1)|0))%P.length];S.h.tx=S.hx-(S.hx>c.cx?4:-4);S.h.tz=c.cz;ball.position.y=.5}}});
 return S}

/* ---------- pools ---------- */
function floorHoles(x0,z0,x1,z1,y,c,holes){const xs=[x0,x1],zs=[z0,z1];for(const h of holes){xs.push(h[0],h[2]);zs.push(h[1],h[3])}xs.sort((a,b)=>a-b);zs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i++)for(let j=0;j+1<zs.length;j++){const a=xs[i],b=xs[i+1],e=zs[j],f=zs[j+1];if(b-a<.01||f-e<.01)continue;const mx=(a+b)/2,mz=(e+f)/2;if(holes.some(h=>mx>h[0]&&mx<h[2]&&mz>h[1]&&mz<h[3]))continue;quadF(a,e,b,f,y,c)}}
const waterM=()=>tex.water||(tex.water=new T.MeshLambertMaterial({color:'#49b4d0',transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide}));
function pool(x0,z0,x1,z1,o={}){const d=o.depth||2.2,lanes=o.lanes||0,ax=o.axis||'x',G=B.G,bed=col(o.bed||'#8fd2e0'),wl=col('#bfe3ea');
 G.quad([x0,-d,z0],[x1,-d,z0],[x1,-d,z1],[x0,-d,z1],UP,bed);
 for(const[a,b,c2,e,n]of[[x0,z0,x1,z0,[0,0,1]],[x0,z1,x1,z1,[0,0,-1]],[x0,z0,x0,z1,[1,0,0]],[x1,z0,x1,z1,[-1,0,0]]])G.quad([a,0,b],[a,-d,b],[c2,-d,e],[c2,0,e],n,wl);
 bx((x0+x1)/2,0,z0-.12,x1-x0+.5,.07,.24,'#eeeae0');bx((x0+x1)/2,0,z1+.12,x1-x0+.5,.07,.24,'#eeeae0');bx(x0-.12,0,(z0+z1)/2,.24,.07,z1-z0,'#eeeae0');bx(x1+.12,0,(z0+z1)/2,.24,.07,z1-z0,'#eeeae0');
 const w=ax==='x'?z1-z0:x1-x0,len=ax==='x'?x1-x0:z1-z0,lw=lanes?w/lanes:0;
 for(let i=0;i<lanes;i++){const c=(ax==='x'?z0:x0)+(i+.5)*lw;if(ax==='x'){bx((x0+x1)/2,-d+.01,c,len-2,.01,.24,'#1b2b3f');bx(x0+.7,-d+.01,c,.24,.01,1,'#1b2b3f');bx(x1-.7,-d+.01,c,.24,.01,1,'#1b2b3f')}else{bx(c,-d+.01,(z0+z1)/2,.24,.01,len-2,'#1b2b3f');bx(c,-d+.01,z0+.7,1,.01,.24,'#1b2b3f');bx(c,-d+.01,z1-.7,1,.01,.24,'#1b2b3f')}}
 for(let i=1;i<lanes;i++){const c=(ax==='x'?z0:x0)+i*lw,n=Math.floor(len/2.5);for(let k=0;k<n;k++){const u=(ax==='x'?x0:z0)+(k+.5)*len/n,cc=k%2?'#c33a20':'#f4f1ea';if(ax==='x')bx(u,-.2,c,len/n-.04,.1,.1,cc);else bx(c,-.2,u,.1,.1,len/n-.04,cc)}}
 const wm=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),waterM());wm.rotation.x=-PI/2;wm.position.set((x0+x1)/2,-.22,(z0+z1)/2);wm.renderOrder=3;B.s.add(wm);
 seg(x0-.2,z0-.2,x1+.2,z0-.2);seg(x1+.2,z0-.2,x1+.2,z1+.2);seg(x1+.2,z1+.2,x0-.2,z1+.2);seg(x0-.2,z1+.2,x0-.2,z0-.2);
 const P={x0,z0,x1,z1,axis:ax,d,lanes,lw};B.pools.push(P);return P}
const laneC=(P,i)=>(P.axis==='x'?P.z0:P.x0)+(i+.5)*P.lw;
function swimSpot(P,i=0,side=-1){if(P.axis==='x'){const c=laneC(P,i);B.spots.push({x:P.x0+1.6,z:side<0?P.z0-1.1:P.z1+1.1,r:1.7,k:'swim',yaw:side<0?PI:0,lab:'Swim a few laps',y:0,sw:{axis:'x',c,u0:P.x0+.9,u1:P.x1-.9,ex:P.x0+1.6,ez:side<0?P.z0-1.1:P.z1+1.1}})}else{}}

/* ---------- rooms with stuff ---------- */
function weightsRoom(x0,z0,x1,z1,o={}){room(x0,z0,x1,z1,o.h||5,{fc:'#2a2d31',wc:o.wc});mirror(x0+3,z0+.22,x1-3,z0+.22,.3,2.4);const w=x1-x0,d=z1-z0;
 dbRack(x0+1.3,z0+8,PI/2,5);dbRack(x0+1.3,z0+14,PI/2,5);for(let i=0;i<Math.min(3,Math.floor((w-8)/4.2));i++){rack(x0+8+i*4.2,z0+4.5);bench(x0+8+i*4.2,z0+9.5)}
 const nm=Math.min(5,Math.floor((w-8)/3.6));for(let i=0;i<nm;i++)machine(x0+6+i*3.6,z1-1.7,-PI/2,i%2?'#bf5700':'#2f6bb0');
 mat(x0+w*.6,z0+d*.55,5,3,'#3a6ea5');for(let i=0;i<6;i++)bx(x0+w*.6-2+i*.8,0,z0+d*.55-1.5,.3,.3,.3,'#1a1c1f');plates(x1-2,0,z0+5,6);plates(x1-2,0,z0+7,4);
 return{lift:(n)=>{for(let i=0;i<n;i++)npcLift(x0+8+i*4.2+(i%2?.2:0),z0+8.2+(i?0:0),0)}}}
function cardioRoom(x0,z0,x1,z1,o={}){room(x0,z0,x1,z1,o.h||5,{fc:'#33363b',wc:o.wc});mirror(x0+2,z0+.22,x1-2,z0+.22,.3,2.4);const w=x1-x0,nt=Math.min(4,Math.floor((w-3)/5.2));
 for(let i=0;i<nt;i++){tread(x0+3.2+i*5.2,z0+4,PI/2);tread(x0+3.2+i*5.2,z0+9,PI/2)}for(let i=0;i<nt;i++)bike(x0+3.2+i*5.2,z0+15,PI/2);for(let i=0;i<Math.min(4,nt);i++)rower(x0+3.2+i*5.2,z0+20,PI/2);for(let i=0;i<3;i++)stairm(x1-1.9,z0+5+i*4.2,PI);
 return{run:()=>{for(const i of[0,1,2]){npcRun(x0+3.2+i*5.2,z0+4+.12,Math.PI,7+i*.8,.2)}npcRun(x0+3.2+5.2,z0+9.1,PI,9,.2);npcBike(x0+3.2-.3,z0+15,PI);npcBike(x0+3.2+5.2-.3,z0+15,PI);npcRow(x0+3.2+10.4,z0+20,PI)}}}
function studio(x0,z0,x1,z1,o={}){room(x0,z0,x1,z1,o.h||5,{fc:'#c7a06a',wc:o.wc});woodFloor(x0,z0,x1,z1);mirror(x0+1.5,z0+.22,x1-1.5,z0+.22,.3,2.6);for(let z=z0+3;z<z1-2;z+=3)bx(x0+.35,1.0,z,.08,.06,2.6,'#8a8f96',0);bx(x0+.4,1.0,(z0+z1)/2,.1,.06,z1-z0-4,'#9aa0a6')}
function rehabRoom(x0,z0,x1,z1,o={}){room(x0,z0,x1,z1,o.h||4.5,{fc:'#d5dadf',wc:o.wc});for(let i=0;i<4;i++){bx(x0+4+i*3.4,0,z0+4,1.0,.7,2.0,'#f2f4f6');bx(x0+4+i*3.4,.7,z0+3.5,.9,.1,.5,'#6aa5d6')}for(let i=0;i<2;i++){bx(x1-3,0,z0+4+i*3.2,2.0,.9,1.2,'#9fcbe0');bx(x1-3,.9,z0+4+i*3.2,1.8,.04,1.0,'#59a6c8')}for(let i=0;i<3;i++)bike(x0+3+i*3,z1-3,PI/2);bx((x0+x1)/2,0,z1-.9,w2(x0,x1),1.0,.5,'#8a6b4a')}
const w2=(a,b)=>Math.max(2,(b-a)-4);
function racquet(x0,z0,n,w=6.1,dpt=12.2,cw='#f0efe9'){for(let i=0;i<n;i++){const a=x0+i*w;room(a,z0,a+w,z0+dpt,6,{fy:.02,fc:'#d9b97f',wc:cw,cc:'#f4f4f0'});bx(a+w/2,0,z0+dpt*.5,w-.2,.012,.1,'#c33a20');bx(a+w/2,0,z0+dpt*.22,w-.2,.012,.1,'#c33a20');door(a+w/2,z0+dpt,'x',1.2)}}
function squash(x0,z0,n){for(let i=0;i<n;i++){const a=x0+i*7.4;room(a,z0,a+6.4,z0+9.75,5.6,{fy:.02,fc:'#d9b97f',wc:'#f4f4f0',cc:'#f4f4f0'});bx(a+3.2,0,z0+4.8,6.2,.012,.1,'#c33a20');bx(a+3.2,.48,z0+.15,6.2,.1,.03,'#c33a20');door(a+3.2,z0+9.75,'x',1.2)}}

/* ---------- facility builders ---------- */
function gre(){B.wc='#e8dfc9';B.hi=14;
 room(0,-18,14,18,6,{fc:'#cdbfa0'});bx(.05,0,0,.1,2.9,3.9,'#86a6b6');bx(.1,0,0,.14,2.9,.1,'#444');sign('GREGORY GYMNASIUM',.25,4.6,0,PI/2,7,'#15233f','#ffffff');sign('EST. 1930',.25,3.5,0,PI/2,3,'#bf5700','#fff');
 for(const z of[-6,0,6]){for(const e of[-.5,.5])bx(6,0,z+e,.14,1.05,.14,'#555');bx(6,1.0,z,.5,.08,.12,'#888');bx(6,.9,z,.1,.1,.1,'#2fa05a')}for(const[a,b]of[[-18,-6.5],[-5.5,-.5],[.5,5.5],[6.5,18]])bx(6,0,(a+b)/2,.3,1.1,b-a,'#6a5a46');seg(6,-18,6,-6.5);seg(6,-5.5,6,-.5);seg(6,.5,6,5.5);seg(6,6.5,6,18);
 bx(2.5,0,-14,2,1.1,5,'#7a5a3a');bx(2.5,0,14,2,1.1,5,'#7a5a3a');bx(10,0,-17.3,3,2.2,.5,'#8a6a42');bx(10,1.4,-17.02,2.6,.8,.02,'#c9d7de');sign('TROPHY CASE',10,2.6,-17.6,0,2.6,'#6b4a30','#fff');
 npcStand(2.5,-12,Math.PI/2,{sh:'#bf5700'});npcStand(2.5,12,Math.PI/2,{sh:'#bf5700'});
 door(14,0,'z',8);door(7,-18,'x',3);door(7,18,'x',3);sign('WEIGHTS · CARDIO · CLIMBING',7,3.8,-17.7,0,3.4,'#2f6bb0','#fff');sign('POOL · SQUASH · GAMES',7,3.8,17.7,PI,3.4,'#2f6bb0','#fff');
 /* main gym */room(14,-18,76,18,14,{fc:'#b28850',cc:'#9a9ea3',lights:false});woodFloor(14,-18,76,18);trusses(14,-18,76,18,14,6);for(let i=0;i<5;i++)for(let j=0;j<2;j++)bx(20+i*13,11.2,-8+j*16,4.5,.2,.9,'#fffdf0');
 court(33,-7.5,{s:.9,num:1});court(59.5,-7.5,{s:.9,num:2});court(33,7.5,{s:.9,num:3,vb:true});court(59.5,7.5,{s:.9,num:4,vb:true});
 const RO='#b8452a',FA='#cdbf9f';bx(45,4.0,-16.5,56,.2,3,RO);bx(45,0,-15.1,56,4.2,.3,FA);bx(74.5,4.0,0,3,.2,36,RO);bx(73.15,0,0,.3,4.2,30,FA);bx(45,4.0,16.5,56,.2,3,RO);bx(45,0,15.1,56,4.2,.3,FA);for(const z of[-15,15]){bx(45,5.1,z,56,.06,.06,'#3b3f44');for(let x=19;x<73;x+=4)bx(x,4.2,z,.06,.9,.06,'#3b3f44')}bx(73,5.1,0,.06,.06,30,'#3b3f44');for(let i=0;i<6;i++)bx(73,4.2,-14+i*5.6,.06,.9,.06,'#3b3f44');for(const z of[-16.5,16.5])bx(45,4.21,z,56,.01,.12,'#fff');
 B.G.quad([17,0,13],[17,4.2,-15],[19.5,4.2,-15],[19.5,0,13],[0,.97,.25],col('#8d8b86'));for(const x of[17.05,19.45]){B.G.quad([x,1,13],[x,5.2,-15],[x,5.0,-15],[x,.8,13],[1,0,0],col('#3b3f44'))}
 seg(17,-15,17,13);seg(19.5,-15,19.5,13);seg(19.5,-15,73,-15);seg(73,-15,73,15);seg(17,15,73,15);seg(17,-18,17,-15);
 B.hy=(x,z)=>{if(x>=17&&x<=19.5&&z>=-15&&z<=13)return clamp((13-z)/28*4.2,0,4.2);if(x>=17&&x<=76&&(z<-15&&z>=-18||z>15&&z<=18)||x>73&&x<=76&&Math.abs(z)<=18)return 4.2;return 0};
 for(let i=0;i<7;i++)sign(['INTRAMURALS','FITNESS','AQUATICS','CLUB SPORTS','OUTDOOR','YOGA','SPIKEBALL'][i],24+i*7.2,9.2,-17.75,0,3.6,i%2?'#bf5700':'#15233f','#fff');
 for(const z of[-17.2,17.2])for(let i=0;i<5;i++)benchP(26+i*10,z,3,0);
 /* north wing */const WR=weightsRoom(0,-42,34,-18,{h:5.5});const CR=cardioRoom(34,-42,58,-18,{h:5.5});room(58,-42,76,-18,12,{fc:'#4a4f57',cc:'#9a9ea3'});door(34,-30,'z',6);door(58,-30,'z',4);climbWall(59.5,74.5,-41.85,11,1);sign('CLIMBING WALL',66,11.6,-41.75,0,6,'#15233f','#fff');sign('WEIGHT ROOM',17,4.6,-41.75,0,5,'#15233f','#fff');
 /* south wing: pool deck, games and squash */room(0,18,28,42,8,{fc:'#d6cdbb',cc:'#cfd6da',wc:'#d7e3e8',holes:[[2.5,20,25.4,34.7],[8,36,24,41.2]]});
 const P1=pool(2.5,20,25.4,34.7,{lanes:7,depth:1.8});pool(8,36,24,41.2,{depth:1.1,bed:'#b7e3ea'});swimSpot(P1,0,-1);[1,2,4,5].forEach((l,i)=>npcSwim(P1.x0+1,P1.x1-1,laneC(P1,l),-.16,1.1+i*.25,'x'));
 for(let i=0;i<7;i++){bx(2.2,0,laneC(P1,i),.5,.7,.5,'#f2f2ee')}
 door(28,30,'z',3);door(14,42,'x',2.4);sign('TO OUTDOOR POOLS',14,3.6,41.75,PI,3.2,'#2f6bb0','#fff');B.spots.push({x:14,z:40.7,r:1.5,k:'out',yaw:PI,lab:'Walk out to the outdoor pool deck',y:0});sign('LAP POOL: 7 LANES, 25 YARDS',14.5,5.2,18.2,0,6,'#15233f','#fff');
 for(let i=0;i<3;i++)bx(4+i*4,0,38.2,.6,1.2,.6,'#e8e4da');
 room(28,18,76,42,6,{fc:'#7b6d5a',wc:'#e8dfc9'});squash(30,19,2);racquet(46,19,3);sign('SQUASH',33,4.8,18.2,0,3,'#2f6bb0','#fff');sign('RACQUETBALL / HANDBALL',55,4.8,18.2,0,5,'#2f6bb0','#fff');
 for(let i=0;i<2;i++){bx(34+i*6,0,36,2.7,.8,1.4,'#2e6b4a');bx(34+i*6,.8,36,2.5,.04,1.2,'#1f8a52');blk(34+i*6,36,2.9,1.6)}for(let i=0;i<3;i++){bx(52+i*5,0,38,2.7,.76,1.5,'#3b3f44');bx(52+i*5,.76,38,.04,.15,1.5,'#fff')}sign('GAMES ROOM',48,4.6,41.8,PI,4,'#15233f','#fff');
 WR.lift(3);CR.run();npcClimb(63,-41.3,8.5,0);npcClimb(70,-41.3,9.5,0);
 const S=pickup(B.courts[0],6);pickup(B.courts[3],4);
 npcJog([[19,-16.5],[74.5,-16.5],[74.5,16.5],[19,16.5],[74.5,16.5],[74.5,-16.5]],4.2,3.4);npcJog([[19,-16.5],[74.5,-16.5],[74.5,16.5],[19,16.5],[74.5,16.5],[74.5,-16.5]],4.2,2.6,true);npcJog([[19,-16.5],[74.5,-16.5],[74.5,16.5],[19,16.5],[74.5,16.5],[74.5,-16.5]],4.2,4.1);
 for(let i=0;i<3;i++){const n=npcStand(41+i*2,28+((i%2)?.6:0),0);n.g.position.y=0}
 B.note='Gregory Gym: lobby, four wood courts with the raised track above, weights and cardio to the north, pool, squash and games to the south.'}
function rsc(){B.wc='#e7e4dc';B.hi=10;
 room(0,-17,12,17,5,{fc:'#d0c7b4'});sign('RECREATIONAL SPORTS CENTER',.25,4.1,0,PI/2,7,'#15233f','#fff');bx(.05,0,0,.1,2.9,3.9,'#86a6b6');bx(3,0,6.8,2.4,1.1,3,'#7a5a3a');npcStand(3.5,6.8,PI/2,{sh:'#bf5700'});
 door(12,0,'z',6);door(6,17,'x',3);door(6,-17,'x',3);sign('WEIGHTS AND CARDIO',6,3.8,16.7,PI,3.6,'#2f6bb0','#fff');sign('RACQUETBALL',6,3.8,-16.7,0,3.6,'#2f6bb0','#fff');
 room(12,-17,68,17,10,{fc:'#b28850',cc:'#9a9ea3',lights:false});woodFloor(12,-17,68,17);trusses(12,-17,68,17,10,7);for(let i=0;i<4;i++)for(let j=0;j<2;j++)bx(22+i*14,8.4,-8+j*16,4.5,.2,.9,'#fffdf0');
 court(27.5,-8.2,{s:.9,num:1,vb:true});court(53.5,-8.2,{s:.9,num:2});court(27.5,8.2,{s:.9,num:3});court(53.5,8.2,{s:.9,num:4,vb:true});for(const z of[-16.5,16.5])for(let i=0;i<4;i++)benchP(22+i*12,z,3,0);
 weightsRoom(0,17,34,41,{h:4.6});sign('WEIGHT ROOM',17,4.0,17.3,0,5,'#15233f','#fff');weightsRoomNPC(0,17,34,41);
 const CR=cardioRoom(34,17,56,41,{h:4.6});door(34,29,'z',4);studio(56,17,70,35);door(56,26,'z',3);sign('TRAINING STUDIO',56.3,3.8,22,PI/2,4,'#bf5700','#fff');
 room(0,-41,40,-17,6,{fc:'#7b6d5a',wc:'#e7e4dc'});racquet(3,-41,6);sign('RACQUETBALL / HANDBALL / WALLYBALL',39.7,4.4,-22,-PI/2,6,'#2f6bb0','#fff');
 npcStand(10,-22,0,{});pickup(B.courts[1],6);pickup(B.courts[2],4);CR.run();
 B.note='Recreational Sports Center: four courts, weights and cardio, racquetball courts and a studio. The indoor track is at Gregory, not here.'}
function weightsRoomNPC(x0,z0,x1,z1){for(let i=0;i<3;i++)npcLift(x0+8+i*4.2+.2,z0+8.3,0);npcLift(x0+8,z0+3.2,0)}
function jam(){B.wc='#dfe3e6';B.hi=16;
 room(0,-8,14,8,5,{fc:'#cfc7b6'});sign('LEE AND JOE JAMAIL TEXAS SWIMMING CENTER',.25,4.1,0,PI/2,8,'#15233f','#fff');bx(.05,0,0,.1,2.9,3.9,'#86a6b6');
 board(['50 FREE   THE SQUIRREL RELAY','100 BACK  SOMEBODY ELSE','200 FLY   ONE BRAVE SOUL','DIVING    10 M, NO NOTES'],7,2.3,-7.8,0,5.4,2.3,'#10243b','#f2c84b','RECORD BOARD');
 door(14,0,'z',5);
 const H=[[22,-11.43,72,11.43],[74,-9,92,9]];room(14,-24,100,24,16,{fc:'#cdc6b8',cc:'#9a9ea3',lights:false,holes:H});trusses(14,-24,100,24,16,7);for(let i=0;i<8;i++)for(let j=0;j<3;j++)bx(22+i*11,13.8,-12+j*12,5,.2,.9,'#fffdf0');
 const P=pool(22,-11.43,72,11.43,{lanes:10,depth:2.0});const Q=pool(74,-9,92,9,{depth:5,bed:'#6fc0d8'});bx(71.4,-.1,0,1.2,.4,22.86,'#2f6bb0');
 for(let i=0;i<10;i++){const c=laneC(P,i);bx(21.3,0,c,.5,.5,.5,'#e8e4da');bx(21.2,.5,c,.5,.06,.6,'#e8e4da');if(i%3!==2)npcSwim(P.x0+1,P.x1-1,c,-.16,[1.2,1.5,1.0,1.7,1.4,.9,1.6,1.3,1.1,1.8][i],'x')}
 swimSpot(P,0,-1);B.spots[B.spots.length-1].x=24;
 /* stands, south side: 12 rows */for(let r=0;r<12;r++){const z=15+r*.75,h=.4*(r+1);bx(47,0,z,50,h,.75,'#8b9097');for(let k=0;k<24;k++)bx(23+k*2+1,h,z+.2,1.9,.35,.35,(k+r)%7<4?'#bf5700':'#d8d4c8')}seg(21,14.5,73,14.5);seg(21,14.5,21,24);seg(73,14.5,73,24);
 for(let r=0;r<4;r++){const z=-15-r*.75,h=.4*(r+1);bx(46,0,z,30,h,.75,'#8b9097');for(let k=0;k<14;k++)bx(31+k*2+1,h,z-.2,1.9,.3,.3,k%3?'#d8d4c8':'#2f6bb0')}seg(30,-14.5,62,-14.5);
 board(['LANE 1   CAMPUS SQUIRRELS   21.37','LANE 2   MIDTERM MIDDLE         22.90','LANE 3   TAN LINES              23.04','LANE 4   FLIP TURN FAN CLUB       23.11','LANE 5   TIRED TIGERS             23.40'],46,10.4,-23.8,0,10,3.8,'#0a1a2c','#7de3ff','SCOREBOARD (SAMPLE)');sign('50 METERS · 25 YARDS WIDE',47,13.2,-23.8,0,10,'#15233f','#fff');
 board(['4 x 1 m SPRINGBOARDS','2 x 3 m SPRINGBOARDS','PLATFORMS 1 3 5 7.5 10 m','THE TOWER IS CALLED THE TOWER'],83,9.5,23.8,PI,9,3,'#10243b','#f2c84b','DIVING WELL');
 /* springboards on the north side of the well and the platform tower on its east end */for(let i=0;i<4;i++){const x=77+i*2.6;bx(x,0,-10.3,.9,1.0,1.4,'#9aa3a8');bx(x,1.0,-8.2,.55,.08,4.8,'#e4e2d8')}for(let i=0;i<2;i++){const x=86+i*2.6;bx(x,0,-10.3,.9,3.0,1.4,'#9aa3a8');bx(x,3.0,-8.2,.55,.08,4.8,'#e4e2d8')}
 bx(95.5,0,0,3,10.2,6,'#b9b6ac');for(const[h,l]of[[1,1],[3,1.6],[5,2.2],[7.5,2.8],[10,3.4]]){bx(93.9-l/2+.8,h,0,l,.18,2.8,'#d8d4c8');bx(92.5-l/2+1.6,h+.05,-1.4,l,.9,.05,'#3b3f44');sign(String(h)+(h===7.5?'':'')+' M',94,h+.55,-1.45,0,.9,'#15233f','#fff')}blk(95.5,0,3,6);seg(98.5,-3,98.5,3);
 B.spots.push({x:78,z:-11.2,r:1.8,k:'dive',yaw:0,lab:'Dive from the springboard',y:0,bd:{x:78,z0:-9.3,z1:-5.3,h:1.0}});
 const dv=npcDiver(81,-9.3,1.1);const dv2=npcDiver(89,-9.3,3.1);
 npcStand(18,-6,Math.PI/2,{sh:'#f2c84b'});npcStand(20,12,0,{});
 for(let i=0;i<6;i++){const r=2+(i*3)%6,n=npcStand(26+i*7,15+r*.75+.4,PI,{});n.y=.4*(r+1);n.g.position.y=n.y}
 B.hy=null;B.note='Jamail Swimming Center: 50 m pool with ten lanes, diving well with a platform tower, stands.'}
function npcDiver(x,z0,h){const n=person({sh:'#222',pt:'#c33a20'});n.swim=true;gput(n,x,z0-.2,h);n.t=Math.random()*5;n.f=(dt)=>{n.t+=dt;const c=n.t%6;if(c<2.4){n.g.visible=true;n.g.rotation.x=0;n.g.position.set(x,h,z0-.2);n.A.rotation.x=n.B.rotation.x=0;n.yaw=0;n.g.rotation.y=0}else if(c<3.5){const k=(c-2.4)/1.1,y=h+Math.sin(k*PI)*1.1-(k>.5?(k-.5)*(k-.5)*4*(h+1.4):0);n.g.visible=true;n.g.position.set(x,y,z0+k*4.2);n.g.rotation.x=-.2-k*2.4;n.A.rotation.x=n.B.rotation.x=2.9;if(y<-.2)n.g.visible=false}else n.g.visible=false};return n}
function moody(){B.wc='#2d3036';B.hi=30;const cx=74,cz=0,N=72;
 room(0,-8,16,8,5,{fc:'#cfc7b6',wc:'#dfe3e6'});sign('MOODY CENTER',.25,4.1,0,PI/2,7,'#2d3036','#ffffff');bx(.05,0,0,.1,2.9,3.9,'#86a6b6');door(16,0,'z',6);
 room(16,-4,52,4,4.2,{fc:'#2e3238',wc:'#3a3e45',lights:true});bx(34,4.2,0,36,.4,9,'#22252a');sign('TO THE COURT',30,3.2,-3.8,0,3,'#bf5700','#fff');
 quadF(50,-70,130,70,-.01,'#2e3238');quadF(50,-70,130,70,30,'#2f3237',false);
 /* wood court, hoops */const L=28.65,Wd=15.24;texPlane(cx,cz,30,16.6,.04,courtTex());hoop(cx-L/2,cz,1);hoop(cx+L/2,cz,-1);B.courts.push({cx,cz,L,Wd});
 bx(cx,0,Wd/2+1.6,6,.9,.8,'#3b3f44');for(const s of[-1,1]){for(let i=0;i<8;i++)bx(cx-7+i*2,0,s*(Wd/2+2.4),.5,.5,.5,'#9aa0a6')}
 const el=(r,i)=>[cx+Math.cos(i/N*TAU)*(22+r),cz+Math.sin(i/N*TAU)*(16+r)];
 /* lower bowl: 22 rows */const rows=22,rise=.46,dep=.85,sc=[col('#bf5700'),col('#d8d0c0'),col('#9c4800'),col('#b9b2a2')];let yTop=0;
 for(let r=0;r<rows;r++){const y0=r*rise,y1=(r+1)*rise;for(let i=0;i<N;i++){const mid=el(r*dep+dep/2,i+.5);if(mid[0]<cx-12&&Math.abs(mid[1])<4.4)continue;const sec=Math.floor(i/6)%2,c=sc[sec*1+(i%2?2:0)];const a=el(r*dep,i),b=el(r*dep,i+1),a2=el(r*dep+dep,i),b2=el(r*dep+dep,i+1);const nx=Math.cos((i+.5)/N*TAU),nz=Math.sin((i+.5)/N*TAU);B.G.quad([a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],[-nx,0,-nz],col('#5a5f66'));B.G.quad([a[0],y1,a[1]],[a2[0],y1,a2[1]],[b2[0],y1,b2[1]],[b[0],y1,b[1]],UP,c)}}
 yTop=rows*rise;const ro=22*.85+0;
 /* suite level: dark glass band and a balcony rail */const sOut=rows*dep;for(let i=0;i<N;i++){const a=el(sOut,i),b=el(sOut,i+1),a2=el(sOut+2.6,i),b2=el(sOut+2.6,i+1),x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,ang=Math.atan2(b[1]-a[1],b[0]-a[0]);B.G.quad([a[0],yTop,a[1]],[a2[0],yTop,a2[1]],[b2[0],yTop,b2[1]],[b[0],yTop,b[1]],UP,col('#44484f'));bx((a2[0]+b2[0])/2,yTop,(a2[1]+b2[1])/2,g2(b2[0]-a2[0],b2[1]-a2[1])+.1,3.0,.2,i%3?'#222a33':'#cfa56a',Math.atan2(b2[1]-a2[1],b2[0]-a2[0]));if(i%6===0)bx(a[0],yTop,a[1],.3,1.1,.3,'#bf5700')}
 /* upper bowl: 16 rows set back and steeper */const base=yTop+3.0,u0=sOut+2.6;for(let r=0;r<16;r++){const y0=base+r*.52,y1=base+(r+1)*.52;for(let i=0;i<N;i++){const sec=Math.floor(i/6)%2,c=sc[sec*1+(i%2?2:0)],q=(k)=>{const t=u0+k*.8;return[cx+Math.cos(i/N*TAU)*(22+t),cz+Math.sin(i/N*TAU)*(16+t)]},q1=(k)=>{const t=u0+k*.8;return[cx+Math.cos((i+1)/N*TAU)*(22+t),cz+Math.sin((i+1)/N*TAU)*(16+t)]};const a=q(r),b=q1(r),a2=q(r+1),b2=q1(r+1);B.G.quad([a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],UP,col('#5a5f66'));B.G.quad([a[0],y1,a[1]],[a2[0],y1,a2[1]],[b2[0],y1,b2[1]],[b[0],y1,b[1]],UP,c)}}
 /* outer wall, ceiling truss rings */const wo=u0+16*.8,yW=base+16*.52;for(let i=0;i<N;i++){const a=el(wo,i),b=el(wo,i+1);B.G.quad([a[0],0,a[1]],[a[0],30,a[1]],[b[0],30,b[1]],[b[0],0,b[1]],[0,0,1],col(i%12<6?'#2d3036':'#353940'))}
 for(let k=0;k<6;k++)for(let i=0;i<N;i+=1){const a=el(k*7+2,i),b=el(k*7+2,i+1);bx((a[0]+b[0])/2,27.5,(a[1]+b[1])/2,g2(b[0]-a[0],b[1]-a[1])+.05,.5,.5,'#4a4f57',Math.atan2(b[1]-a[1],b[0]-a[0]))}
 for(let i=0;i<10;i++){const a=i/10*TAU;bx(cx+Math.cos(a)*14,26,cz+Math.sin(a)*8,2,.2,1,'#fffdf0')}
 /* centre-hung board: four faces */bx(cx,18,cz,9,.5,9,'#15181c');bx(cx,22.2,cz,9,.5,9,'#15181c');for(let k=0;k<4;k++){const a=k*PI/2,ox=Math.cos(a)*4.55,oz=Math.sin(a)*4.55;board(['TEXAS   0','VISITORS   0','1ST HALF   20:00','SHOT CLOCK  30'],cx+ox,20.1,cz+oz,-a+PI/2,8.6,4,'#0a0a0c','#ffb25a','MOODY CENTER');}
 for(let k=0;k<4;k++){const a=k*PI/2+PI/4;bx(cx+Math.cos(a)*3.4,22.7,cz+Math.sin(a)*3.4,.05,3.5,.05,'#555')}
 /* collision: ring just outside the apron, tunnel left open */const ex=(i)=>[cx+Math.cos(i/36*TAU)*22.3,cz+Math.sin(i/36*TAU)*16.3];for(let i=0;i<36;i++){const a=ex(i),b=ex(i+1);if(a[0]<cx-18&&Math.abs(a[1])<5.5&&b[0]<cx-18)continue;seg(a[0],a[1],b[0],b[1])}
 B.spots.push({x:cx-L/2+5,z:cz,r:6,k:'shoot',yaw:PI/2,lab:'Shoot a basket',y:0},{x:cx+L/2-5,z:cz,r:6,k:'shoot',yaw:-PI/2,lab:'Shoot a basket',y:0});
 pickup(B.courts[0],6);for(let i=0;i<14;i++){const r=3+((i*5)%14),a=(i*37%N)/N*TAU,t=r*.85,x=cx+Math.cos(a)*(22+t+.4),z=cz+Math.sin(a)*(16+t+.4),n=npcStand(x,z,Math.atan2(cx-x,-(cz-z)),{sh:i%2?'#bf5700':'#f4f1ea'});n.y=(r+1)*.46;n.g.position.y=n.y}
 B.note='Moody Center: the arena floor, a lower bowl, a suite ring and the upper seats. Capacity about 10,800 for basketball, 15,000 for shows.'}
function bel(){B.wc='#e8e4da';B.hi=9;
 room(0,-8,14,8,5,{fc:'#cfc7b6'});sign('BELLMONT HALL',.25,4.1,0,PI/2,5.5,'#15233f','#fff');sign('BUILT 1972 INSIDE THE STADIUM',.25,3.2,0,PI/2,4.2,'#bf5700','#fff');bx(.05,0,0,.1,2.9,3.9,'#86a6b6');door(14,0,'z',5);
 room(14,-14,54,14,9,{fc:'#b28850',cc:'#9a9ea3',lights:false});woodFloor(14,-14,54,14);trusses(14,-14,54,14,9,6);for(let i=0;i<5;i++)bx(20+i*7,7.6,0,4,.2,.9,'#fffdf0');court(34,0,{s:.9,vb:true,num:1});
 studio(14,-30,32,-14);studio(32,-30,50,-14);door(23,-14,'x',3);door(41,-14,'x',3);sign('DANCE STUDIO A',23,3.8,-14.3,0,3.6,'#6b2c4f','#fff');sign('DANCE STUDIO B',41,3.8,-14.3,0,3.6,'#6b2c4f','#fff');
 weightsRoom(14,14,40,32,{h:4.6});door(27,14,'x',3);sign('WEIGHTS AND CARDIO',27,3.8,14.3,PI,3.6,'#2f6bb0','#fff');
 room(40,14,54,32,4.6,{fc:'#33363b',wc:'#e8e4da'});for(let i=0;i<2;i++)mat(44+i*5.4,23,5,12,i?'#c33a20':'#2f6bb0');bag(52.5,17);bag(52.5,20);bag(52.5,23);door(47,14,'x',3);sign('MARTIAL ARTS',47,3.8,14.3,PI,3.2,'#c33a20','#fff');
 room(54,-5,60.4,4.75,5.6,{fy:.02,fc:'#d9b97f',wc:'#f4f4f0',cc:'#f4f4f0'});door(54,0,'z',1.2);sign('SQUASH',53.8,3.4,0,-PI/2,1.8,'#2f6bb0','#fff');
 pickup(B.courts[0],6);const nm=[[18,-22],[20,-21],[22,-23]];for(let i=0;i<6;i++){const n=npcStand(16+i*2.4,-24+(i%2)*3,0,{long:i%2===0});n.f=(dt,t)=>{n.A.rotation.x=1.2+Math.sin(t*1.6+i)*1.1;n.B.rotation.x=1.2+Math.sin(t*1.6+i+1)*1.1;n.g.position.y=Math.abs(Math.sin(t*3.2+i))*.04}}
 for(let i=0;i<2;i++){const n=person();gput(n,44+i*3,22,0,i?-PI/2:PI/2);n.f=(dt,t)=>{const k=Math.max(0,Math.sin(t*3+i*3));n.A.rotation.x=1.2+k*.3;n.B.rotation.x=1.2+(1-k)*.3}}
 npcLift(20,19,0);npcLift(28,19,0);B.note='Bellmont Hall: drop-in gym floor, two dance studios, weights and cardio, a martial arts room and a squash court. No racquetball courts here.'}
function ahg(){B.wc='#d9c9a8';B.hi=9.5;
 room(0,-5,8,5,4,{fc:'#cdbfa0'});sign('ANNA HISS GYMNASIUM',.25,3.4,0,PI/2,4.6,'#15233f','#fff');bx(.05,0,0,.1,2.9,2.6,'#86a6b6');door(8,0,'z',4);
 room(8,-11,44,11,9.5,{fc:'#b28850',cc:'#bcb6a6',lights:false});woodFloor(8,-11,44,11);for(let x=12;x<44;x+=6)bx(x,8.3,0,.5,.8,22,'#4d4a45');for(let i=0;i<6;i++)for(let j=0;j<2;j++)bx(13+i*6,7.6,-5+j*10,1.4,.2,.9,'#fffdf0');
 for(let i=0;i<6;i++){for(const s of[-1,1]){bx(14+i*5.4,2.0,s*10.78,2.4,5.2,.1,'#8fb4c8');bx(14+i*5.4,7.2,s*10.78,2.6,.6,.12,'#d9c9a8');bx(14+i*5.4,2.0,s*10.74,.08,5.2,.08,'#6a4a30');bx(14+i*5.4,4.5,s*10.74,2.4,.08,.08,'#6a4a30')}}
 court(26,0,{s:.9});bx(40.2,0,0,.3,2.5,2,'#8a5a3a');sign('ENGINEERING LAB',10.2,6.2,-10.8,0,4.8,'#2f6bb0','#fff');sign('THE WOMEN\'S GYM, 1931',10.2,5.0,10.8,PI,4.6,'#6b2c4f','#fff');
 /* lab: taped arena, benches, robot arms and little wheeled robots */for(const z of[-3,3])bx(35.5,.02,z,7,.01,.15,'#f2c84b');bx(32,.02,0,.15,.01,6,'#f2c84b');bx(39,.02,0,.15,.01,6,'#f2c84b');
 for(let i=0;i<4;i++){bx(12+i*5,0,-9.6,3,.9,1.3,'#9aa0a6');bx(12+i*5,.9,-9.9,1.0,.7,.06,'#0d0f12');bx(12+i*5,.9,-9.9,.9,.6,.02,'#5fa8d3')}
 bx(40,0,-9,.1,2.4,5,'#f4f4ef');bx(40,0,-9,.12,.02,5,'#c33a20');
 const mkb=(w,h,d,c)=>{const m=new T.Mesh(pg('b1',()=>new T.BoxGeometry(1,1,1)),pg('m'+c,()=>new T.MeshLambertMaterial({color:c})));m.scale.set(w,h,d);return m};
 for(const[x,z]of[[34,-1.5],[37,1.5]]){const g=new T.Group(),b=mkb(.8,.5,.8,'#555'),a1=new T.Group(),u=mkb(.2,1.3,.2,'#e07a1a'),a2=new T.Group(),f=mkb(.16,1.0,.16,'#d8d4c8');b.position.y=.25;u.position.y=.65;a1.position.y=.5;a1.add(u);a2.position.y=1.3;f.position.y=.5;a2.add(f);a1.add(a2);g.add(b,a1);g.position.set(x,0,z);B.s.add(g);B.anim.push((dt,t)=>{a1.rotation.z=Math.sin(t*.9+x)*.7;a2.rotation.x=Math.sin(t*1.3+z)*1.0;g.rotation.y=Math.sin(t*.5+x)*1.2})}
 for(let i=0;i<3;i++){const r=mkb(.5,.25,.6,i?'#2f6bb0':'#c33a20');r.position.y=.2;B.s.add(r);B.anim.push((dt,t)=>{const a=t*.5+i*2.1;r.position.set(35.5+Math.cos(a)*2.6,.2,Math.sin(a*1.2)*2.2);r.rotation.y=-a*1.2})}
 for(let i=0;i<3;i++){const n=npcStand(12+i*5,-8.4,0,{sh:'#f4f1ea'});n.f=(dt,t)=>{n.A.rotation.x=1.0+Math.sin(t*7+i)*.15;n.B.rotation.x=1.0-Math.sin(t*7+i)*.15}}npcStand(30,6,PI,{sh:'#2f6bb0'});
 B.note='Anna Hiss Gymnasium (1931) now works as an engineering lab. The old gym floor and tall windows are still the room.'}
function bbr(){B.wc='#e8e4da';B.hi=12;
 room(0,-8,14,8,5,{fc:'#cfc7b6'});sign('BASKETBALL PRACTICE FACILITY',.25,4.1,0,PI/2,7,'#15233f','#fff');bx(.05,0,0,.1,2.9,3.9,'#86a6b6');door(14,0,'z',5);
 room(14,-20,64,20,12,{fc:'#b28850',cc:'#9a9ea3',lights:false});woodFloor(14,-20,64,20);trusses(14,-20,64,20,12,6);for(let i=0;i<6;i++)for(let j=0;j<2;j++)bx(20+i*8,10.2,-8+j*16,4.5,.2,.9,'#fffdf0');court(39,-9.2,{s:1,num:1});court(39,9.2,{s:1,num:2});
 weightsRoom(14,20,44,44,{h:5});door(24,20,'x',3);rehabRoom(44,20,66,44);door(44,32,'z',3);room(0,-26,14,-8,4.5,{fc:'#b9b3a6'});door(7,-8,'x',3);bx(4,0,-21,6,1.0,1.2,'#8a6b4a');for(let i=0;i<3;i++)bx(10,0,-20+i*3,1.4,.9,1.4,'#f4f1ea');sign('NUTRITION CENTER',7,3.6,-8.3,PI,3.2,'#3f6138','#fff');
 B.spots.push({x:20,z:-9.2,r:6,k:'shoot',yaw:PI/2,lab:'Shoot a basket',y:0},{x:58,z:9.2,r:6,k:'shoot',yaw:-PI/2,lab:'Shoot a basket',y:0});
 pickup(B.courts[0],6);pickup(B.courts[1],4);npcStand(30,0,Math.PI,{sh:'#222'});npcLift(22,26.5,0);npcLift(30,26.5,0);npcStand(48,24,0,{sh:'#fff'});
 B.note='Basketball and Rowing Training Facility: two full practice courts, weights, training room and a nutrition counter. It replaced Denton A. Cooley Pavilion.'}
function mnh(){B.wc='#e8e4da';B.hi=7;
 room(0,-8,14,8,5,{fc:'#cfc7b6'});sign('MONCRIEF-NEUHAUS ATHLETIC CENTER',.25,4.1,0,PI/2,7.4,'#15233f','#fff');bx(.05,0,0,.1,2.9,3.9,'#86a6b6');door(14,0,'z',5);
 weightsRoom(14,-16,56,16,{h:6});sign('STRENGTH ROOM',34,4.8,-15.7,0,6,'#bf5700','#fff');rehabRoom(56,-12,76,12);door(56,0,'z',3);
 npcLift(23,-5.4,0);npcLift(27.2,-5.4,0);npcLift(31.4,-5.4,0);npcStand(62,-4,0,{});
 B.note='Moncrief-Neuhaus: strength room and training room (layout is a plan, not a survey).'}
const BUILD={gre,rsc,jam,moody,bel,ahg,bbr,mnh};

/* ---------- enter, prompts, activities ---------- */
const SHORT={gre:'Gregory Gym',rsc:'the Recreational Sports Center',jam:'the Jamail Swimming Center',bel:'Bellmont Hall',ahg:'Anna Hiss Gym',moody:'Moody Center',bbr:'the basketball practice building',mnh:'Moncrief-Neuhaus'};
function enter(k){const key=KEYS[k],t=targets[k];if(!key||!t)return false;
 const s=new T.Scene();s.background=C(key==='moody'?'#1b1e23':'#d3d6d8');s.add(new T.HemisphereLight('#fffaf0','#d2c7b4',key==='moody'?2.6:3.1));const dl=new T.DirectionalLight('#fff',.7);dl.position.set(3,9,4);s.add(dl);
 B={s,key,G:new Geo(),segs:[],W:[],D:[],spots:[],npcs:[],anim:[],hoops:[],courts:[],pools:[],len:30,t:0,wc:'#e8dfc9',hi:6,hy:null,note:''};ACT=null;
 BUILD[key]();for(const c of B.courts)for(const e of[-1,1]){const x=c.cx+e*(c.L/2-4);if(!B.spots.some(q=>q.k==='shoot'&&g2(q.x-x,q.z-c.cz)<8))B.spots.push({x,z:c.cz,r:5,k:'shoot',yaw:-e*PI/2,lab:'Shoot a basket',y:0})}walls();s.add(new T.Mesh(B.G.build(),VM));
 B.ball=new T.Mesh(pg('ball',()=>new T.SphereGeometry(.12,10,8)),pg('ballM',()=>new T.MeshLambertMaterial({color:'#d2691e'})));B.ball.visible=false;s.add(B.ball);
 if(!GB){GB=[0,1].map(i=>({b:bubble(i?'#2f5fa8':'#bf5700'),n:null,t:0}));for(const q of GB)q.b.s.removeFromParent()}for(const q of GB){q.n=null;q.t=0;q.b.s.visible=false;s.add(q.b.s)}
 const keep=ins?ins.out:{x:me.x,z:me.z,yaw:me.yaw,y:me.y};if(ins)dispose();hideBubbles();st.fly=false;speedUi();
 ins={k,b:t.b,f:{},list:[1],out:keep,want:null,scene:s,segs:B.segs,cells:[],n:1,len:B.len,room:null,gym:key,hi:B.hi};
 st.ride=0;me.sc.visible=false;s.add(me.g);$('mini').hidden=true;me.x=1.6;me.z=0;me.y=0;me.vy=0;me.v=0;me.yaw=camYaw=PI/2;chatT=2.5;toast(B.note,6);return true}
function act(){if(ins||st.leg||st.guide)return null;let best=null,bd=5;for(const k in KEYS){const t=targets[k];if(!t)continue;const d=t.b.door||[t.n.x,t.n.z],q=g2(d[0]-me.x,d[1]-me.z);if(q<bd&&Math.abs(me.y-Y(d[0],d[1]))<5){bd=q;best=k}}return best?['E  Go inside '+SHORT[KEYS[best]].replace(/^the /,''),()=>enter(best)]:null}
const ACTL={lift:'Rep',tread:'Run faster',bike:'Pedal harder',rower:'Pull harder',shoot:'Shoot',climb:'Climb down',swim:'Stop swimming',dive:'Dive'};
function insAct(){if(ACT){const a=ACT;return['E  '+(a.k==='lift'?`Rep ${a.reps+1} of 10`:a.k==='climb'&&a.dir>0?'Hold on  (move to drop)':a.k==='climb'?'Climb down':ACTL[a.k]||'Stop')+(a.k==='shoot'?`  (${a.made}/${a.shots})`:''),press]}
 if(g2(me.x-.6,me.z)<1.8)return['E  Go outside',()=>{ACT=null;leave()}];let b=null,bd=1e9;for(const sp of B.spots){const d=g2(sp.x-me.x,sp.z-me.z);if(d<sp.r&&d<bd&&Math.abs((sp.y||0)-me.y)<1.8){bd=d;b=sp}}return b?['E  '+b.lab,()=>start(b)]:null}
function start(sp){const k=sp.k;if(k==='out'){ACT=null;leave();const a=window.__aqua;if(a){me.x=a.x0-1.6;me.z=a.z1-6;me.yaw=camYaw=PI/2}return}
 ACT={k,sp,t:0,grace:.45,reps:0,sets:0,spd:5,dist:0,laps:0,shots:0,made:0,pulse:0,fl:0,dir:1,u:0,hp:null};
 if(k==='shoot'){const hp=B.hoops.filter(h=>Math.abs(h.x-me.x)<40).sort((a,b)=>g2(a.x-me.x,a.z-me.z)-g2(b.x-me.x,b.z-me.z))[0];if(!hp){ACT=null;return}ACT.hp=hp;ACT.grace=0;aim(me,hp.x,hp.z);me.yaw=camYaw=Math.atan2(hp.x-me.x,-(hp.z-me.z));toast('Five shots. Press E to shoot. Walk away when you are done.',3);return}
 me.x=sp.x;me.z=sp.z;me.v=0;me.yaw=camYaw=sp.yaw;me.y=sp.y||0;me.vy=0;me.air=false;
 if(k==='lift')toast('Ten reps a set. Press E for each rep. Move to rack it.',3.4);
 else if(k==='tread'||k==='bike'||k==='rower')toast('Steady pace. Press E to go faster. Move to stop.',3.2);
 else if(k==='climb'){toast('Coloured holds are the route. Orange is confidence. Move to let go.',3.4)}
 else if(k==='swim'){ACT.u=sp.sw.u0;ACT.d=1;toast('Circle swim. Move to get out.',2.6)}
 else if(k==='dive'){toast('Arms up, toes pointed.',2)}}
function end(msg){const a=ACT;ACT=null;if(!a)return;me.g.rotation.x=0;if(a.k==='swim'||a.k==='dive'){me.x=a.sp.x;me.z=a.sp.z;me.y=0;me.vy=0;me.air=false}if(a.k==='climb'&&a.cy>.1){me.y=a.cy;me.air=true;me.vy=0}if(msg)toast(msg,2.8)}
function press(){const a=ACT;if(!a)return;a.grace=Math.max(a.grace,.2);
 if(a.k==='lift'){a.reps++;a.pulse=1;blip(300+a.reps*25,.06);if(a.reps>=10){a.reps=0;a.sets++;chime([392,523,659]);toast(a.sets>=3?'Three sets. Your arms have filed a complaint. Go eat.':`Set ${a.sets} done. Take a breath. Not a nap.`,2.8);if(a.sets>=3)end()}else toast('Rep '+a.reps,.6)}
 else if(a.k==='tread'||a.k==='bike'||a.k==='rower'){a.spd=Math.min(12,a.spd+1);toast(a.k==='tread'?`${a.spd} mph. Bold.`:`Level ${a.spd-4}.`,1.2)}
 else if(a.k==='shoot'){if(a.fl>0)return;a.fl=1;a.p0=[me.x,me.z];a.ok=Math.random()<.3+.45*Math.max(0,1-g2(a.hp.x-me.x,a.hp.z-me.z)/16);a.shots++;blip(240,.05)}
 else if(a.k==='climb'){if(a.dir>0)return;a.dir=-1}
 else if(a.k==='swim')end('You got out. The towel is that way.')}
function actTick(dt){const a=ACT;if(!a)return;a.t+=dt;a.grace-=dt;if(a.grace<0&&me.v>1.2&&a.k!=='dive'&&a.k!=='shoot'){end(a.k==='lift'?(a.reps||a.sets?`${a.sets*10+a.reps} reps. The bar says thanks.`:null):a.k==='tread'||a.k==='bike'||a.k==='rower'?`${Math.round(a.dist)} m. Cooldown walk.`:a.k==='climb'?'Let go. Padded floor, very kind.':'You got out.');return}
 const sp=a.sp;
 if(a.k==='shoot'){if(g2(me.x-sp.x,me.z-sp.z)>sp.r+2.5){end(a.shots?`${a.made} of ${a.shots}. ${a.made*2>=a.shots?'Dangerous.':'The rim is also a person.'}`:null);return}
  if(a.fl>0){a.fl-=dt*1.0;const k=1-Math.max(0,a.fl),hp=a.hp,x=a.p0[0]+(hp.x-a.p0[0])*k,z=a.p0[1]+(hp.z-a.p0[1])*k,d=g2(hp.x-a.p0[0],hp.z-a.p0[1]);B.ball.visible=true;B.ball.position.set(x,1.9+(hp.y-1.9)*k+Math.sin(k*PI)*(1.6+d*.12),z);me.A.rotation.x=me.B.rotation.x=2.7;if(a.fl<=0){B.ball.visible=false;if(a.ok){a.made++;chime([523,659]);toast('Swish. '+a.made+' of '+a.shots,1.6)}else toast('Off the rim. '+a.made+' of '+a.shots,1.6);if(a.shots>=5){end(`${a.made} of 5. ${a.made>=3?'Pickup captain energy.':'Free throws are just practice for patience.'}`)}}}return}
 if(a.k!=='climb'){me.x=sp.x;me.z=sp.z;me.y=sp.y||0;me.vy=0;me.air=false}else{me.x=sp.x;me.z=sp.z}
 if(a.k==='lift'){a.pulse=Math.max(0,a.pulse-dt*2.2);me.A.rotation.x=me.B.rotation.x=1.5+Math.sin(a.pulse*PI)*1.5;me.g.position.y=me.y+Math.sin(a.pulse*PI)*.04}
 else if(a.k==='tread'||a.k==='bike'||a.k==='rower'){const sp2=a.spd;a.dist+=sp2*.44*dt;a.ph=(a.ph||0)+dt*sp2*1.7;const s=Math.sin(a.ph);if(a.k==='tread'){me.L.rotation.x=s*.9;me.R.rotation.x=-s*.9;me.A.rotation.x=-s*.8;me.B.rotation.x=s*.8;me.g.position.y=me.y+Math.abs(s)*.05}else if(a.k==='bike'){me.g.position.y=me.y+.3;me.L.rotation.x=-1.0+s*.6;me.R.rotation.x=-1.0-s*.6;me.A.rotation.x=me.B.rotation.x=1.3}else{me.g.position.y=me.y+.25;const q=(s+1)/2;me.L.rotation.x=me.R.rotation.x=-1.3+q*.5;me.A.rotation.x=me.B.rotation.x=1.2+q*.9}if(Math.floor(a.t)!==Math.floor(a.t-dt)&&Math.floor(a.t)%5===4)toast(`${Math.round(a.dist)} m so far`+(a.k==='tread'&&a.dist>400?'. A quarter-mile. Respect.':'.'),1.4)}
 else if(a.k==='climb'){a.cy=a.cy||0;if(a.dir>0){a.cy=Math.min(sp.top,a.cy+dt*1.0);if(a.cy>=sp.top-.01){a.dir=0;toast('Top! Press E to climb down.',3);chime([523,659,784])}}else if(a.dir<0){a.cy=Math.max(0,a.cy-dt*1.4);if(a.cy<=.01){end('Back on the pad. Chalk is optional.');return}}me.y=a.cy;me.vy=0;me.air=false;a.ph=(a.ph||0)+(a.dir?dt*3:0);const s=Math.sin(a.ph||0);me.A.rotation.x=2.7+s*.5;me.B.rotation.x=2.7-s*.5;me.L.rotation.x=.5+s*.4;me.R.rotation.x=.5-s*.4;me.g.position.y=me.y}
 else if(a.k==='swim'){const w=sp.sw;a.u+=a.d*1.7*dt;if(a.u>w.u1){a.u=w.u1;a.d=-1;a.laps++;toast('Lap '+a.laps+(a.laps%2===0?'. Nice flip turn.':''),1.2)}if(a.u<w.u0){a.u=w.u0;a.d=1;a.laps++;toast('Lap '+a.laps,1.2)}a.ph=(a.ph||0)+dt*5;const s=Math.sin(a.ph);me.x=w.axis==='x'?a.u:w.c;me.z=w.axis==='x'?w.c:a.u;me.yaw=w.axis==='x'?(a.d>0?PI/2:-PI/2):(a.d>0?PI:0);camYaw=me.yaw;me.y=-.2+Math.sin(a.ph*.5)*.03;me.vy=0;me.air=false;me.g.rotation.order='YXZ';me.g.rotation.x=-1.45;me.g.rotation.y=-me.yaw;me.A.rotation.x=a.ph;me.B.rotation.x=a.ph+PI;me.L.rotation.x=s*.35;me.R.rotation.x=-s*.35;me.g.position.set(me.x,me.y,me.z)}
 else if(a.k==='dive'){const b=sp.bd;me.vy=0;me.air=false;const t=a.t;me.x=b.x;if(t<.8){me.z=b.z0-1.1+t*(1.1/.8);me.y=b.h;me.A.rotation.x=me.B.rotation.x=.3}else if(t<1.9){const k=(t-.8)/1.1,y=b.h+Math.sin(k*PI)*1.2-(k>.5?(k-.5)*(k-.5)*4*(b.h+1.6):0);me.z=b.z1-.4+k*3.5;me.y=y;me.A.rotation.x=me.B.rotation.x=2.9;me.g.rotation.order='YXZ';me.g.rotation.x=-.2-k*2.3;me.g.rotation.y=-me.yaw}else if(t<2.6){me.y=-.9;me.z=b.z1+3.2;me.g.rotation.order='YXZ';me.g.rotation.x=-1.5;me.A.rotation.x=me.B.rotation.x=2.9}else{end('Judges hold up cards. The cards say "wet".');return}me.g.position.set(me.x,me.y,me.z)}}
function chatTick(dt){chatT-=dt;for(const q of GB){q.t-=dt;if(q.n){if(q.t<0){q.b.s.visible=false;q.n.mute=6;q.n=null}else{const p=q.n.g.position;q.b.s.position.set(p.x,p.y+2.5,p.z);fitB(q.b)}}}
 if(chatT>0)return;chatT=rnd(2.4,4.2);const q=GB.find(q=>!q.n);if(!q)return;const c=B.npcs.filter(n=>n.g.visible&&!n.mute&&!GB.some(g=>g.n===n)).map(n=>[g2(n.g.position.x-me.x,n.g.position.z-me.z),n]).filter(a=>a[0]<13&&a[0]>.8&&Math.abs(a[1].g.position.y-me.y)<4.5).sort((a,b)=>a[0]-b[0]).slice(0,4);if(!c.length)return;const n=pick(c)[1];q.n=n;q.t=3.6;write(q.b,deal(n.swim?'swim':'gym'));for(const x of B.npcs)if(x.mute>0)x.mute-=2}
function tick(dt){if(!ins||!ins.gym||!B||B.key!==ins.gym){ACT=null;return}B.t+=dt;const t=B.t;for(const f of B.anim)f(dt,t);for(const n of B.npcs)if(n.f)n.f(dt,t);
 if(!ACT&&B.hy){const h=B.hy(me.x,me.z);me.y=h;me.vy=0;me.air=false;me.g.position.y=h}
 actTick(dt);chatTick(dt)}
return{enter,act,tick,insAct}})();
