/* ---------- 71b2: Moody Center interior (replaces the old oval build in 71b-gyms.js). Runs right after 71b-gyms.js.
   Hook: it re-assigns gymAct (so the Moody door prompt opens this build) and registers CUSTOM_IN.MOODY; no edit to 71b is needed.
   One scene, one `world` group that slides down as the floor height changes (me.y stays 0), like 71d-eer.js.
   Local frame: origin = centre of the court, x east along the court, z south. Court floor y=0, concourse and lobby y=HC.
   Sources and doubts: data-prep/moody-interior.md ---------- */
{
const MOODY=(()=>{
const PI=Math.PI;
LN.moody=`Welcome to Moody Center. Shoes are optional for walking and mandatory for dunking.|Basketball nights hold about ten thousand people. Right now it feels like all of them are in the nacho line.|Look up. The scoreboard has four faces and zero secrets.|The lobby ceiling is wood. Please do not carve your initials. Carve your popcorn.|This site used to be the Erwin Center. Now it is a very good looking bowl.|Lower bowl, suites, upper deck. It is a seat sandwich.|The aisle stairs count as cardio. I am logging them.|Section number first, snacks second. That is my system.|Burnt orange seats are for people who want to be spotted from the moon.|A free throw is a tiny speech to a metal circle.|The court is ninety-four feet long. My attention span is shorter.|I came for the game and stayed for the people watching.|Try the shot meter. It is mostly timing and a little prayer.|Make some noise! The scoreboard is listening and judging.|The Corral is loud on purpose. Bring earplugs and optimism.|Players warm up hours early. I warm up my thumbs.|Concert night turns this room into a different building. Bring a jacket.|The catwalk up there holds the lights. Please do not wave at the lights.|The glass wall in the lobby is the best seat in the house at sunset.|Everything here has a number. Sections, rows, seats, tickets, regrets.|Walk the whole concourse. It is a circle. You will end up back at the snacks.|The suites are small living rooms with a very big window.|The security gates are friendly. They only want your bag and your smile.|The tunnel is where the team walks out. Try it and feel like a main character.|I left my ticket in my other jacket. Which is also my other personality.|Halftime is the best time to find the restroom and the worst time to find the end of the line.|The ribbon board runs all the way around. It never gets dizzy.|Curtains on the upper deck make a big room feel cozy. It is a stage trick.|Water station is on your left. Hydration is also a team sport.|Great shot. Okay, great attempt.`.split('|');
const CK={},col=h=>typeof h!=='string'?h:CK[h]||(CK[h]=C(h)),mul=(c,f)=>({r:Math.min(1,c.r*f),g:Math.min(1,c.g*f),b:Math.min(1,c.b*f)});
const hyp=Math.hypot,sg=Math.sign,ab=Math.abs;
/* ---- plan: a rounded-rectangle bowl (superellipse), 16 sections, aisles on the section lines ---- */
const A0=30.5,B0=17,NX=3,NS=16,M=6,PH=PI/NS,NSUB=NS*M;
const RR=28,DEP=.74,RISE=.405,Y0=.9,HC=Y0+RR*RISE,KT=RR*DEP,CWID=8.5,KO=KT+CWID,HCW=HC+4.2,SY=HC+4.9,SHT=3.2,UR=14,UDEP=.8,URISE=.55,UK0=KT+6.3,UY0=SY+SHT+.6,UKT=UK0+UR*UDEP,UYT=UY0+UR*URISE,ROOF=34,CAT=30.8;
const sp=c=>sg(c)*Math.pow(ab(c),2/NX),P=(th,k)=>[(A0+k)*sp(Math.cos(th)),(B0+k)*sp(Math.sin(th))];
const fk=(x,z,k)=>Math.pow(ab(x)/(A0+k),NX)+Math.pow(ab(z)/(B0+k),NX);
const kOf=(x,z)=>{let lo=-B0+.5,hi=120;if(fk(x,z,lo)<1)return lo;for(let i=0;i<18;i++){const m=(lo+hi)/2;if(fk(x,z,m)>1)lo=m;else hi=m}return(lo+hi)/2};
const thOf=(x,z,k)=>Math.atan2(sg(z)*Math.pow(ab(z)/(B0+k),NX/2),sg(x)*Math.pow(ab(x)/(A0+k),NX/2));
const TH=s=>-PH+s*2*PH,AH=(()=>{const a=[];for(let j=0;j<NS;j++){const t=TH(j),p=P(t,12),q=P(t+1e-3,12);a.push(1.0/(hyp(q[0]-p[0],q[1]-p[1])*1e3));const p2=P(t,-1.2),q2=P(t+1e-3,-1.2);a[j]=Math.max(a[j],.85/(hyp(q2[0]-p2[0],q2[1]-p2[1])*1e3))}return a})();
const secOf=(th)=>{let u=((th+PH)/(2*PI))%1;if(u<0)u+=1;return Math.min(NS-1,Math.floor(u*NS))};
const secNum=s=>100+(s+8)%NS+1;
const XG=z=>-86+6*(z/28)*(z/28),XR=z=>-(A0+KO)*Math.pow(Math.max(.001,1-Math.pow(Math.min(ab(z),B0+KO-.5)/(B0+KO),NX)),1/NX);
const VPROF=[[0,7.6],[.18,10],[.4,11.3],[.65,9.7],[.85,6.6],[1,4.2]];
const vh=u=>{u=clamp(u,0,1);for(let i=1;i<VPROF.length;i++){if(u<=VPROF[i][0]){const a=VPROF[i-1],b=VPROF[i],t=(u-a[0])/(b[0]-a[0]),s=t*t*(3-2*t);return a[1]+(b[1]-a[1])*s}}return 4.2};
const MZ=4.6,RX0=-63.5,RX1=-72.5,RZ0=-21.8,RZ1=-18.2;
let S=null,ACT=null,GBB=null;
const rng=(seed=7)=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const SHN=['#bf5700','#f4f1ea','#2f5fa8','#3f6138','#d9a520','#6b2c4f','#2d2d30','#c9302c','#4a8f8c'],SKN=['#f0c8a4','#d9a27c','#b57b52','#8a5a3a','#5f3d28'],HRN=['#2b1b12','#4a2f1c','#6b4423','#a9793f','#151112','#8c3f1f'],PTN=['#2d2d30','#2d3f5e','#3b3b42','#6b6f73','#1f3b2c'];
const FANC=['#bf5700','#bf5700','#bf5700','#e0701f','#f4f1ea','#f4f1ea','#2b2b2e','#d8c7a8','#8a3d00'];
/* ---- shaded geometry helpers (all materials are unlit, so shading is baked into vertex colours) ---- */
const Qd=(G,a,b,c,d,cc,u0=0,u1=0,v0=0,v1=0)=>G.quad(a,b,c,d,UP,cc,u0,u1,v0,v1);
const bx=(G,x,y,z,w,h,d,c,r=0,bt=false)=>{c=col(c);const c0=Math.cos(r),s0=Math.sin(r),W=w/2,D=d/2,Pt=(u,v,q)=>[x+u*c0-q*s0,y+v,z+u*s0+q*c0],q=[[-W,-D],[W,-D],[W,D],[-W,D]];
 for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];Qd(G,Pt(a[0],0,a[1]),Pt(a[0],h,a[1]),Pt(b[0],h,b[1]),Pt(b[0],0,b[1]),mul(c,i%2?.8:.9))}
 Qd(G,Pt(-W,h,-D),Pt(-W,h,D),Pt(W,h,D),Pt(W,h,-D),c);if(bt)Qd(G,Pt(-W,0,-D),Pt(W,0,-D),Pt(W,0,D),Pt(-W,0,D),mul(c,.7))};
const dsh=(a,b)=>.78+.2*ab(Math.cos(Math.atan2(b[1]-a[1],b[0]-a[0])-.7));
const wallQ=(G,a,b,y0,y1,c,k=1,u=null)=>{const cc=mul(col(c),dsh(a,b)*k);if(u)Qd(G,[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],cc,u[0],u[1],u[2],u[3]);else Qd(G,[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],cc)};
const flatQ=(G,a,b,c,d,y,cc,u)=>{if(u)Qd(G,[a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],[d[0],y,d[1]],cc,u[0],u[1],u[2],u[3]);else Qd(G,[a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],[d[0],y,d[1]],cc)};
const nrm=(th,k,out)=>{const a=P(th-.002,k),b=P(th+.002,k),tx=b[0]-a[0],tz=b[1]-a[1],L=hyp(tx,tz)||1;let nx=tz/L,nz=-tx/L;const p=P(th,k);if(nx*p[0]+nz*p[1]<0){nx=-nx;nz=-nz}return out?[nx,nz]:[-nx,-nz]};
const tang=(th,k)=>{const a=P(th-.002,k),b=P(th+.002,k);return Math.atan2(b[1]-a[1],b[0]-a[0])};
/* ---- textures ---- */
const TX={};const tex=(k,f)=>TX[k]||(TX[k]=f());
const rep=t=>{t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const seatTex=()=>tex('seat',()=>rep(canvas(64,104,(g,w,h)=>{g.clearRect(0,0,w,h);const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#fff');q.addColorStop(1,'#cfcfcf');g.fillStyle=q;g.beginPath();g.roundRect(6,6,52,64,9);g.fill();g.fillStyle='#e4e4e4';g.beginPath();g.roundRect(5,70,54,24,6);g.fill();g.fillStyle='rgba(0,0,0,.35)';g.fillRect(5,69,54,2);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,98,64,6)})));
const floorTex=()=>tex('floor',()=>rep(canvas(256,256,(g,w,h)=>{g.fillStyle='#a3a5a8';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'60,60,70'},.05)`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*30,2+Math.random()*30)}g.strokeStyle='rgba(50,52,58,.55)';g.lineWidth=2;g.strokeRect(0,0,w,h);const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'rgba(255,255,255,.18)');q.addColorStop(.5,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(255,255,255,.12)');g.fillStyle=q;g.fillRect(0,0,w,h)})));
const walnutTex=()=>tex('walnut',()=>rep(canvas(512,512,(g,w,h)=>{const tones=['#7b4a29','#85542f','#6f4224','#8a5a34','#774626'];for(let x=0;x<w;x+=64){g.fillStyle=tones[(x/64)%5];g.fillRect(x,0,64,h)}for(let i=0;i<500;i++){g.fillStyle=`rgba(${Math.random()<.5?'40,20,8':'200,140,90'},.07)`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,20+Math.random()*120)}g.fillStyle='rgba(30,15,6,.55)';for(let x=0;x<w;x+=64)g.fillRect(x,0,2,h);g.fillStyle='rgba(20,10,4,.8)';g.fillRect(0,0,w,4);g.fillRect(0,h/2-2,w,4)})));
const slatTex=()=>tex('slat',()=>rep(canvas(128,128,(g,w,h)=>{g.fillStyle='#22160d';g.fillRect(0,0,w,h);const tn=['#7a5232','#6b4527','#835836','#70492a'];for(let x=0;x<w;x+=16){g.fillStyle=tn[(x/16)%4];g.fillRect(x+2,0,12,h);g.fillStyle='rgba(255,220,170,.14)';g.fillRect(x+3,0,2,h)}})));
const paintHorns=(g,cx,cy,s,fill)=>{/* an original simplified pair of horns: two mirrored crescents and a small crown, not the university mark */g.fillStyle=fill;for(const d of[-1,1]){g.beginPath();g.moveTo(cx+d*.12*s,cy+.1*s);g.bezierCurveTo(cx+d*.5*s,cy+.22*s,cx+d*.95*s,cy+.02*s,cx+d*1.05*s,cy-.5*s);g.bezierCurveTo(cx+d*.84*s,cy-.12*s,cx+d*.5*s,cy-.02*s,cx+d*.1*s,cy-.04*s);g.closePath();g.fill()}g.beginPath();g.ellipse(cx,cy+.04*s,.17*s,.12*s,0,0,TAU);g.fill()};
const courtTex=()=>tex('court',()=>canvas(1024,594,(g,w,h)=>{const m=w/32,cx=w/2,cy=h/2,OR='#bf5700',WD='#dcb77f',LN_='#ffffff';g.fillStyle=OR;g.fillRect(0,0,w,h);
 const x0=cx-14.325*m,y0=cy-7.62*m,cw=28.65*m,ch=15.24*m;g.fillStyle=WD;g.fillRect(x0,y0,cw,ch);for(let y=y0;y<y0+ch;y+=m*.12){g.fillStyle=((y/m*8|0)%2)?'rgba(110,60,15,.07)':'rgba(255,240,200,.1)';g.fillRect(x0,y,cw,m*.12)}
 g.strokeStyle=LN_;g.lineWidth=3;g.strokeRect(x0,y0,cw,ch);g.beginPath();g.moveTo(cx,y0);g.lineTo(cx,y0+ch);g.stroke();
 g.fillStyle=OR;g.beginPath();g.arc(cx,cy,1.83*m,0,TAU);g.fill();g.stroke();g.save();g.translate(cx,cy+.08*m);g.scale(1.22*m,-1.22*m);drawSteer(g,'#ffffff',OR,false);g.restore();
 for(const s of[-1,1]){const bl=cx+s*14.325*m,kx=bl-s*5.79*m;g.fillStyle=OR;g.fillRect(Math.min(bl,kx),cy-1.83*m,5.79*m,3.66*m);g.strokeRect(Math.min(bl,kx),cy-1.83*m,5.79*m,3.66*m);g.beginPath();g.arc(kx,cy,1.83*m,s>0?PI/2:-PI/2,s>0?PI*1.5:PI/2,false);g.stroke();
  const hx=bl-s*1.6*m,R3=6.75*m,zc=6.71*m,a0=Math.asin(zc/R3);g.beginPath();g.moveTo(bl,cy-zc);g.lineTo(hx,cy-zc);g.stroke();g.beginPath();g.moveTo(bl,cy+zc);g.lineTo(hx,cy+zc);g.stroke();g.beginPath();g.arc(hx,cy,R3,s>0?PI-a0:-a0,s>0?PI+a0:a0,false);g.stroke();
  g.beginPath();g.arc(hx,cy,.45*m,0,TAU);g.stroke();g.fillStyle='#fff';g.fillRect(bl-s*1.22*m-1.5,cy-.9*m,3,1.8*m)}
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';for(const[s,t]of[[-1,'TEXAS'],[1,'LONGHORNS']]){g.save();g.translate(cx+s*15.2*m,cy);g.rotate(-s*PI/2);const f=1.25*m;g.font=`900 ${f}px "Public Sans",Arial,sans-serif`;const k=Math.min(1,10.5*m/g.measureText(t).width);g.scale(k,1);g.fillText(t,0,0);g.restore()}}));
/* ---- atlas of sign plates, menu boards and murals: one texture, one mesh ---- */
const plate=(text,bg,fg,x,y,z,nx,nz,w,h)=>{S.pl.push({key:'t|'+text+'|'+bg+'|'+fg+'|'+Math.round(w/h*2),pw:clamp(Math.round(64*w/h),96,768),ph:64,draw:(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=fg;g.globalAlpha=.45;g.lineWidth=3;g.strokeRect(4,4,W-8,H-8);g.globalAlpha=1;g.fillStyle=fg;g.font='800 40px "Public Sans",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';const k=Math.min(1,(W-22)/Math.max(1,g.measureText(text).width));g.save();g.translate(W/2,H/2+2);g.scale(k,1);g.fillText(text,0,0);g.restore()},x,y,z,nx,nz,w,h})};
const art=(key,pw,ph,draw,x,y,z,nx,nz,w,h)=>S.pl.push({key,pw,ph,draw,x,y,z,nx,nz,w,h});
const packAtlas=(list)=>{const U=new Map();for(const p of list)if(!U.has(p.key))U.set(p.key,p);const items=[...U.values()],W=1536;let sc=1,lay;
 for(let it=0;it<8;it++){let x=0,y=0,rh=0;lay=[];for(const p of items){const w=Math.max(16,Math.round(p.pw*sc)),h=Math.max(16,Math.round(p.ph*sc));if(x+w>W){x=0;y+=rh;rh=0}lay.push({p,x,y,w,h});x+=w;rh=Math.max(rh,h)}const H=y+rh;if(H<=1024||it===7)break;sc*=.82}
 const Hn=Math.max(64,...lay.map(l=>l.y+l.h)),Hh=Math.pow(2,Math.ceil(Math.log2(Hn))),uv={};
 const t=canvas(W,Hh,(g)=>{g.fillStyle='#222';g.fillRect(0,0,W,Hh);for(const l of lay){g.save();g.translate(l.x,l.y);g.beginPath();g.rect(0,0,l.w,l.h);g.clip();try{l.p.draw(g,l.w,l.h)}catch(e){}g.restore();uv[l.p.key]=[(l.x+1)/W,(l.x+l.w-1)/W,1-(l.y+l.h-1)/Hh,1-(l.y+1)/Hh]}});
 return{t,uv,H:Hh}};
const atlasMesh=(list)=>{if(!list.length)return null;const{t,uv}=packAtlas(list),G=new Geo();for(const p of list){const u=uv[p.key],rx=p.nz,rz=-p.nx,px=p.x+p.nx*.03,pz=p.z+p.nz*.03,L=[px-rx*p.w/2,pz-rz*p.w/2],R=[px+rx*p.w/2,pz+rz*p.w/2];Qd(G,[L[0],p.y-p.h/2,L[1]],[L[0],p.y+p.h/2,L[1]],[R[0],p.y+p.h/2,R[1]],[R[0],p.y-p.h/2,R[1]],WH,u[0],u[1],u[2],u[3])}
 return new T.Mesh(G.build(),new T.MeshBasicMaterial({map:t,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))};
const menuArt=(i)=>[`m${i}`,192,240,(g,W,H)=>{g.fillStyle='#16181b';g.fillRect(0,0,W,H);g.fillStyle='#e07a1a';g.fillRect(0,0,W,34);g.fillStyle='#fff';g.font='800 24px "Public Sans",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(['MENU','TODAY','FAVORITES','GAME DAY'][i%4],W/2,18);g.textAlign='left';const it=[['NACHOS','7'],['BURGER','9'],['FRIES','5'],['PRETZEL','6'],['LEMONADE','5'],['TACOS','8'],['SLICE','6'],['COFFEE','4'],['COOKIE','4'],['WATER','3']];g.font='700 19px "Public Sans",Arial';for(let r=0;r<6;r++){const q=it[(r+i*3)%it.length];g.fillStyle='#f3efe6';g.textAlign='left';g.fillText(q[0],12,58+r*29);g.textAlign='right';g.fillStyle='#ffb25a';g.fillText('$'+q[1],W-12,58+r*29)}}];
const muralArt=(i)=>[`mu${i}`,512,192,(g,W,H)=>{const q=g.createLinearGradient(0,0,0,H);if(i===0){q.addColorStop(0,'#f6b46a');q.addColorStop(.55,'#e07a1a');q.addColorStop(1,'#7a2f0a');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='#fff3d0';g.beginPath();g.arc(W*.72,H*.36,34,0,TAU);g.fill();for(let l=0;l<4;l++){g.fillStyle=['#a9541a','#8a3f10','#5c2a0c','#2d1608'][l];g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=8)g.lineTo(x,H*(.52+l*.12)+Math.sin(x*.02+l*2)*12);g.lineTo(W,H);g.fill()}g.fillStyle='#2d1608';for(let k=0;k<7;k++){const x=40+k*66;g.fillRect(x,H*.5,3,H*.5);g.beginPath();g.arc(x+1,H*.5,9+k%3*3,0,TAU);g.fill()}}
 else if(i===1){g.fillStyle='#14233a';g.fillRect(0,0,W,H);for(let k=0;k<26;k++){g.strokeStyle=['#ff9d3d','#ffd27a','#4fb3c8','#f4f1ea'][k%4];g.lineWidth=3;g.beginPath();for(let x=0;x<=W;x+=6)g.lineTo(x,H*.5+Math.sin(x*.015+k*.5)*(24+k*3)*Math.cos(k*.3));g.stroke()}g.fillStyle='#f4f1ea';g.beginPath();g.ellipse(W*.5,H*.5,46,46,0,0,TAU);g.fill();g.fillStyle='#14233a';g.fillRect(W*.5-3,H*.5-60,6,70);g.fillStyle='#bf5700';g.beginPath();g.ellipse(W*.5,H*.62,30,18,.4,0,TAU);g.fill()}
 else{g.fillStyle='#f1e6cf';g.fillRect(0,0,W,H);const cs=['#bf5700','#2f5fa8','#3f6138','#d9a520','#6b2c4f'];for(let k=0;k<34;k++){g.fillStyle=cs[k%5];g.globalAlpha=.85;g.beginPath();const x=(k*83)%W,y=(k*47)%H,r=14+(k*13)%34;if(k%3===0)g.rect(x,y,r*1.6,r);else if(k%3===1)g.arc(x,y,r,0,TAU);else{g.moveTo(x,y);g.lineTo(x+r*1.4,y+r*.4);g.lineTo(x+r*.3,y+r*1.4)}g.fill()}g.globalAlpha=1;g.fillStyle='#14233a';for(let x=0;x<W;x+=24)g.fillRect(x,H-22-(x*7%30),10,52)}}];
/* ---- animated canvases: scoreboard faces, lower screens, upper LED panels, ribbon boards ---- */
const live=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return{c,g:c.getContext('2d'),t}};
const fmtClock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const drawSB=()=>{const L=S.sb,g=L.g,W=512,H=256,G=S.game,n=S.noise;g.fillStyle='#07080a';g.fillRect(0,0,W,H);
 if(S.mode==='co'){g.fillStyle='#14102a';g.fillRect(0,0,W,H);for(let i=0;i<9;i++){g.fillStyle=`hsl(${(S.t*40+i*40)%360},90%,60%)`;g.fillRect(i*57+((S.t*30)%57)-57,0,28,H)}g.fillStyle='#fff';g.font='900 64px "Public Sans",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('LIVE TONIGHT',W/2,H/2);L.t.needsUpdate=true;return}
 g.fillStyle='#bf5700';g.fillRect(0,0,W,40);g.fillStyle='#fff';g.font='800 26px "Public Sans",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('MOODY CENTER',W/2,21);
 g.font='900 76px "Public Sans",Arial';g.textAlign='center';g.fillStyle='#ffb25a';g.fillText(String(G.h),120,112);g.fillStyle='#f4f1ea';g.fillText(String(G.v),392,112);g.font='800 22px "Public Sans",Arial';g.fillStyle='#ffd9a8';g.fillText('TEXAS',120,168);g.fillText('VISITORS',392,168);
 g.fillStyle='#ff4b3a';g.font='900 52px "Public Sans",Arial';g.fillText(fmtClock(G.clock),W/2,98);g.fillStyle='#f4f1ea';g.font='800 22px "Public Sans",Arial';g.fillText(G.half===1?'1ST HALF':'2ND HALF',W/2,138);g.fillStyle='#ffd24a';g.font='800 30px "Public Sans",Arial';g.fillText('SHOT '+G.shot,W/2,170);
 const nb=S.noiseShow>0||n>.02;g.fillStyle='#14171c';g.fillRect(24,196,W-48,44);g.fillStyle='#f4f1ea';g.font='800 20px "Public Sans",Arial';g.textAlign='left';g.fillText(nb?'MAKE SOME NOISE':'GO TEXAS',34,210);const lv=clamp(n,0,1);for(let i=0;i<20;i++){g.fillStyle=i/20<lv?(i<10?'#3fbf5a':i<16?'#ffd24a':'#ff4b3a'):'#2a2e35';g.fillRect(212+i*13,204,10,28)}L.t.needsUpdate=true};
const drawLow=()=>{const L=S.low,g=L.g,W=512,H=128,G=S.game;g.fillStyle='#0b0c0f';g.fillRect(0,0,W,H);g.fillStyle='#ffb25a';g.font='800 36px "Public Sans",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(S.mode==='co'?'WELCOME TO AUSTIN':`TEXAS ${G.h}   VISITORS ${G.v}`,W/2,40);g.fillStyle='#f4f1ea';g.font='700 26px "Public Sans",Arial';g.fillText(S.mode==='co'?'ENJOY THE SHOW':`FOULS ${G.fh}   TIMEOUTS ${G.to}`,W/2,92);L.t.needsUpdate=true};
const drawLED=()=>{const L=S.led,g=L.g,W=768,H=192,t=S.t;const q=g.createLinearGradient(0,0,W,0);q.addColorStop(0,'#8a3a00');q.addColorStop(.5,'#e07a1a');q.addColorStop(1,'#8a3a00');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<8;i++){g.beginPath();g.arc(((t*60+i*140)%(W+200))-100,H*.5+Math.sin(t+i)*40,60,0,TAU);g.fill()}paintHorns(g,W*.2,H*.62,82+Math.sin(t*2)*4,'#fff');g.fillStyle='#fff';g.font='900 74px "Public Sans",Arial';g.textAlign='left';g.textBaseline='middle';g.fillText(S.mode==='co'?'LIVE MUSIC':'TEXAS',W*.38,H*.38);g.font='800 34px "Public Sans",Arial';g.fillText(S.mode==='co'?'AUSTIN, TEXAS':'BASKETBALL  '+S.game.h+' - '+S.game.v,W*.38,H*.74);L.t.needsUpdate=true};
const ribbonArt=()=>canvas(2048,64,(g,W,H)=>{g.fillStyle='#0d0f12';g.fillRect(0,0,W,H);const w=['TEXAS BASKETBALL','GAME DAY','SECTIONS 101 TO 116','CONCERTS ALL YEAR','GO TEXAS','WELCOME','MOODY CENTER','AUSTIN TEXAS'];g.font='800 38px "Public Sans",Arial';g.textBaseline='middle';g.textAlign='left';let x=20;for(let i=0;i<14&&x<W;i++){const s=w[i%w.length];g.fillStyle=i%3===0?'#ffb25a':i%3===1?'#f4f1ea':'#ff8a2a';g.fillText(s,x,H/2+2);x+=g.measureText(s).width+34;g.fillStyle='#bf5700';g.fillRect(x-20,H*.3,8,H*.4)}});
/* ================= static build ================= */
const sgm=(L,a,b)=>L.push([a[0],a[1],b[0],b[1]]);
const polySeg=(L,pts,close)=>{for(let i=0;i<pts.length-(close?0:1);i++)sgm(L,pts[i],pts[(i+1)%pts.length])};
const blkS=(L,x,z,w,d,r)=>{const c=Math.cos(r),s=Math.sin(r),p=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[x+u*c-v*s,z+u*s+v*c]);polySeg(L,p,true)};
const fyL=k=>k<0?Y0*clamp((k+1.2)/1.2,0,1):Y0+k/DEP*RISE;
const rail=(G,th,k0,k1,fy,c='#d3d7dc')=>{const p=P(th,k0),q=P(th,k1),a=fy(k0),b=fy(k1),cc=col(c);Qd(G,[p[0],a+.92,p[1]],[p[0],a+1.03,p[1]],[q[0],b+1.03,q[1]],[q[0],b+.92,q[1]],cc);Qd(G,[p[0],a+.5,p[1]],[p[0],a+.56,p[1]],[q[0],b+.56,q[1]],[q[0],b+.5,q[1]],mul(cc,.8))};
const seatLow=(s,r)=>(s%4===0||s===5||s===6)?(r<16||s%4!==0?'#d4690f':'#474a52'):'#474a52';
const seatUp=(s,r)=>(s===3||s===13)&&r<4?'#d4690f':'#3d4048';
const CURT=[0,1,15,7,8,9];
function build(){
 const sc=new T.Scene();sc.background=C('#a9c2d4');sc.fog=new T.Fog('#444952',150,380);
 const world=new T.Group();sc.add(world);{const dl=new T.DirectionalLight('#fff4e0',.7);dl.position.set(3,9,4);sc.add(new T.HemisphereLight('#fff4e0','#c9bfae',3),dl)}
 S={scene:sc,world,pl:[],sg0:[],sg1:[],hoops:[],PP:[],anim:[],t:0,mode:'bb',noise:0,noiseShow:0,lv:0,H:HC,hi:5,doorA:0,doorB:0,sitT:0,seat:null,game:{h:62,v:58,clock:754,half:2,shot:21,fh:3,to:2,ev:0},spots:[],ch:2,bub:[],doors:[]};
 const G=new Geo(),GF=new Geo(),GW=new Geo(),GN=new Geo(),GS=new Geo(),GG=new Geo(),GR=new Geo(),GL=new Geo(),GM=new Geo();S.G=G;
 const sg0=S.sg0,sg1=S.sg1,R=rng(11);
 const oran='#d4690f',wallD='#555963';
 /* ---- arena floor, tunnel ---- */
 for(let i=0;i<NSUB;i++){const a=P(i/NSUB*TAU,0),b=P((i+1)/NSUB*TAU,0);G.tri([0,0,0],[a[0],0,a[1]],[b[0],0,b[1]],UP,col('#767981'))}
 {const w=2*PH-AH[8]-AH[9],tA=TH(8)+AH[8]+w*2/M,tB=TH(8)+AH[8]+w*4/M,tLo=Math.min(tA,tB),tHi=Math.max(tA,tB);
  for(const th of[tLo,tHi])for(let r=0;r<6;r++){const a=P(th,r*DEP),b=P(th,(r+1)*DEP),yy=Y0+r*RISE;Qd(G,[a[0],0,a[1]],[a[0],yy,a[1]],[b[0],yy,b[1]],[b[0],0,b[1]],col('#2c2e33'))}
  const a=P(tLo,0),b=P(tHi,0),c=P(tHi,6*DEP),d=P(tLo,6*DEP);flatQ(G,a,b,c,d,0,col('#33363c'));flatQ(G,a,b,c,d,3.0,col('#26282d'));wallQ(G,d,c,0,2.93,'#3a3d44');
  for(let i=0;i<4;i++){const p=P((tLo+tHi)/2,.9+i*1.2);bx(G,p[0],2.95,p[1],.8,.05,.4,'#fff3d6')}
  plate('PLAYERS TUNNEL','#15233f','#ffffff',-30.7,3.5,0,1,0,3.8,.62);plate('TO THE LOBBY','#bf5700','#ffffff',-34.9,2.2,0,1,0,2.4,.42);
  polySeg(sg0,[P(tLo,-.2),P(tLo,6*DEP)]);polySeg(sg0,[P(tHi,-.2),P(tHi,6*DEP)]);sgm(sg0,P(tLo,6*DEP),P(tHi,6*DEP));S.tun={x0:P(tLo,6*DEP)[0],z0:Math.min(a[1],b[1],c[1],d[1]),z1:Math.max(a[1],b[1],c[1],d[1])}}
 /* ---- lower and upper bowl ---- */
 const bowl=(o)=>{for(let s=0;s<NS;s++){const t0=TH(s)+AH[s],t1=TH(s+1)-AH[(s+1)%NS];if(o.curt&&o.curt.includes(s)){for(let j=0;j<M;j++){const ta=t0+(t1-t0)*j/M,tb=t0+(t1-t0)*(j+1)/M,a=P(ta,o.k0),b=P(tb,o.k0),a2=P(tb,o.k0+o.rows*o.dep),b2=P(ta,o.k0+o.rows*o.dep);Qd(G,[a[0],o.y0-.4,a[1]],[b2[0],o.y0+o.rows*o.rise,b2[1]],[a2[0],o.y0+o.rows*o.rise,a2[1]],[b[0],o.y0-.4,b[1]],col(j%2?'#2b2e35':'#32353c'))}continue}
  for(let r=0;r<o.rows;r++){const ka=o.k0+r*o.dep,kb=ka+o.dep,y=o.y0+r*o.rise,yp=r?y-o.rise:o.yFront;
   for(let j=0;j<M;j++){if(o.skip&&o.skip(s,r,j))continue;const ta=t0+(t1-t0)*j/M,tb=t0+(t1-t0)*(j+1)/M,a=P(ta,ka),b=P(tb,ka),a2=P(ta,kb),b2=P(tb,kb);
    flatQ(G,a,a2,b2,b,y,mul(col(o.tread),r%2?.93:1));wallQ(G,a,b,yp,y,o.riser);
    const c0=P(ta,kb-.1),c1=P(tb,kb-.1),L=hyp(c1[0]-c0[0],c1[1]-c0[1]),n=Math.max(1,Math.round(L/.55)),sc2=mul(col(o.seat(s,r)),1+.04*((r+j)%2));
    Qd(GS,[c0[0],y,c0[1]],[a2[0],y+.9,a2[1]],[b2[0],y+.9,b2[1]],[c1[0],y,c1[1]],sc2,0,n,0,1)}}}};
 bowl({rows:RR,dep:DEP,rise:RISE,y0:Y0,k0:0,yFront:0,tread:'#8b8e95',riser:'#62656c',seat:seatLow,skip:(s,r,j)=>(s===8&&r<6&&(j===2||j===3))||(s===12&&r>=22)});
 bowl({rows:UR,dep:UDEP,rise:URISE,y0:UY0,k0:UK0,yFront:UY0-.7,tread:'#62656d',riser:'#4a4d55',seat:seatUp,curt:CURT});
 /* club terrace in section 12: flat floor at concourse height, glass rail at the front edge */
 {const s=12,t0=TH(s)+AH[s],t1=TH(s+1)-AH[(s+1)%NS],kf=22*DEP;for(let j=0;j<M;j++){const ta=t0+(t1-t0)*j/M,tb=t0+(t1-t0)*(j+1)/M,a=P(ta,kf),b=P(tb,kf),a2=P(ta,KT),b2=P(tb,KT);flatQ(GF,a,a2,b2,b,HC,WH,a[0]/5,a2[0]/5,a[1]/5,b[1]/5);wallQ(G,a,b,Y0+21*RISE,HC,'#3d4047');Qd(G,[a[0],HC+.95,a[1]],[a[0],HC+1.05,a[1]],[b[0],HC+1.05,b[1]],[b[0],HC+.95,b[1]],col('#d3d7dc'));Qd(GG,[a[0],HC+.05,a[1]],[a[0],HC+1.0,a[1]],[b[0],HC+1.0,b[1]],[b[0],HC+.05,b[1]],WH)}
  polySeg(sg0,Array.from({length:M+1},(_,j)=>P(t0+(t1-t0)*j/M,kf+.1)));
  const mid=(t0+t1)/2;for(let i=0;i<5;i++){const th=t0+(t1-t0)*(i+.5)/5,p=P(th,kf+1.6);cyl(G,p[0],HC,p[1],.05,.05,1.05,col('#d9d9d9'),6);cyl(G,p[0],HC+1.05,p[1],.38,.38,.05,col('#f4f1ea'),10);for(const a of[-1,1]){const q=P(th+a*.012,kf+2.5);cyl(G,q[0],HC,q[1],.04,.04,.7,col('#2d2f34'),5);bx(G,q[0],HC+.7,q[1],.35,.06,.35,'#bf5700')}}
  const cp=P(mid,KT-2.2),cn=nrm(mid,KT-2.2,true);plate('CLUB TERRACE','#14233a','#ffd9a8',cp[0],HC+2.6,cp[1],-cn[0],-cn[1],4.4,.7);S.terr=P(mid,KT-2.6);S.terrTh=mid}
 /* aisle stairs, rails, side collision */
 const stairs=(j,o)=>{const tl=TH(j)-AH[j],tr=TH(j)+AH[j],skipR=(sd,k)=>o.low&&((j===12&&sd===1)||(j===13&&sd===-1))&&k>KT-1.45;
  if(o.low)for(let i=0;i<4;i++){const k0=-1.2+.3*i,k1=k0+.3,y=.225*(i+1);flatQ(G,P(tl,k0),P(tl,k1),P(tr,k1),P(tr,k0),y,col('#9a9da3'));wallQ(G,P(tl,k0),P(tr,k0),.225*i,y,'#6f7278')}
  for(let r=0;r<o.rows;r++){const ka=o.k0+r*o.dep,km=ka+o.dep/2,kb=ka+o.dep,y=o.y0+r*o.rise;
   flatQ(G,P(tl,ka),P(tl,km),P(tr,km),P(tr,ka),y+o.rise/2,col(r%2?'#8f9298':'#a0a3a9'));wallQ(G,P(tl,ka),P(tr,ka),y,y+o.rise/2,'#6f7278');
   flatQ(G,P(tl,km),P(tl,kb),P(tr,kb),P(tr,km),y+o.rise,col(r%2?'#a0a3a9':'#8f9298'));wallQ(G,P(tl,km),P(tr,km),y+o.rise/2,y+o.rise,'#6f7278');
   for(const sd of[-1,1])if(!skipR(sd,ka))rail(G,sd<0?tl:tr,ka,kb,o.fy)}
  if(o.low){for(const sd of[-1,1])rail(G,sd<0?tl:tr,-1.2,0,o.fy);for(const sd of[-1,1]){const th=sd<0?tl:tr,tr2=(j===12&&sd===1||j===13&&sd===-1),ks=tr2?[-1.2,0,6,12,18,KT-1.4]:[-1.2,0,6,12,18,22*DEP,KT+.9],pts=[];for(const k of ks)pts.push(P(th,k));polySeg(sg0,pts)}}};
 for(let j=0;j<NS;j++){stairs(j,{low:true,rows:RR,dep:DEP,rise:RISE,y0:Y0,k0:0,fy:fyL});stairs(j,{low:false,rows:UR,dep:UDEP,rise:URISE,y0:UY0,k0:UK0,fy:k=>UY0+(k-UK0)/UDEP*URISE})}
 /* court-edge collision: block the front wall except at aisles and the tunnel */
 for(let s=0;s<NS;s++){const t0=TH(s)+AH[s],t1=TH(s+1)-AH[(s+1)%NS],pts=[];for(let j=0;j<=M;j++)pts.push(P(t0+(t1-t0)*j/M,-.15));if(s===8){polySeg(sg0,pts.slice(0,3));polySeg(sg0,pts.slice(4))}else polySeg(sg0,pts)}
 /* back wall of the lower bowl with portals and numbered headers */
 for(let s=0;s<NS;s++){const t0=TH(s)+AH[s],t1=TH(s+1)-AH[(s+1)%NS];for(let j=0;j<M;j++){const ta=t0+(t1-t0)*j/M,tb=t0+(t1-t0)*(j+1)/M,a=P(ta,KT),b=P(tb,KT);if(s===12&&(j===2||j===3)){wallQ(G,a,b,HC+3.4,HCW,'#454953');continue}wallQ(G,a,b,HC,HCW,wallD);wallQ(G,a,b,HC+1.0,HC+1.14,oran);sgm(sg0,a,b)}}
 for(const s3 of[5,6]){const th=TH(s3)+PH,p=P(th,KT-.05),n=nrm(th,KT,false);plate('THE CORRAL','#bf5700','#ffffff',p[0],HC+2.2,p[1],n[0],n[1],3.4,.6)}
 for(let j=0;j<NS;j++){const a=P(TH(j)-AH[j],KT),b=P(TH(j)+AH[j],KT);wallQ(G,a,b,HC+3.0,HCW,'#454953');const th=TH(j),p=P(th,KT),n=nrm(th,KT,false),no=nrm(th,KT,true),ns=secNum(j)+0;
  plate('SEC '+ns,'#bf5700','#ffffff',p[0],HC+3.55,p[1],n[0],n[1],2.1,.5);plate('PORTAL '+ns,'#15233f','#ffffff',p[0],HC+3.55,p[1],no[0],no[1],2.1,.5);S.portals=(S.portals||[]).concat([{j,th,p,ns}])}
 {const s=12,t0=TH(s)+AH[s],t1=TH(s+1)-AH[(s+1)%NS],ta=t0+(t1-t0)*2/M,tm=t0+(t1-t0)*3/M,tb=t0+(t1-t0)*4/M,a=P(ta,KT),b=P(tb,KT),m=P(tm,KT),n=nrm(tm,KT,true);
  S.clubDoor={a,b,m,len:hyp(b[0]-a[0],b[1]-a[1]),rot:Math.atan2(b[1]-a[1],b[0]-a[0]),n,seg:[a[0],a[1],b[0],b[1]]};
  plate('CLUB','#1d1f23','#ffffff',m[0]+n[0]*.1,HC+3.7,m[1]+n[1]*.1,n[0],n[1],2.6,.6);plate('CLUB TERRACE','#14233a','#ffd9a8',m[0]-n[0]*.1,HC+3.7,m[1]-n[1]*.1,-n[0],-n[1],2.6,.6)}
 /* ---- concourse: floor, ceiling, outer glass wall ---- */
 for(let i=0;i<NSUB;i++){const t0=TH(0)+i*2*PH/M,t1=t0+2*PH/M,a=P(t0,KT),b=P(t1,KT),c=P(t1,KO),d=P(t0,KO);flatQ(GF,a,d,c,b,HC,WH,a[0]/5,d[0]/5,a[1]/5,b[1]/5);flatQ(G,a,d,c,b,HCW,col('#6b6f78'));
  const lobby=(ab(c[1])<28.2&&ab(d[1])<28.2&&c[0]<0&&d[0]<0);
  if(!lobby){wallQ(G,d,c,HC,HC+.9,'#454953');Qd(GG,[d[0],HC+.9,d[1]],[d[0],HCW,d[1]],[c[0],HCW,c[1]],[c[0],HC+.9,c[1]],WH);bx(G,d[0],HC,d[1],.5,HCW-HC,.16,'#202226',Math.atan2(c[1]-d[1],c[0]-d[0]));sgm(sg0,d,c)}
  if(i%2===0){const th=(t0+t1)/2,p=P(th,KT+CWID/2);bx(G,p[0],HCW-.08,p[1],.5,.06,2.4,'#fff3d6',tang(th,KT)+PI/2)}}
 /* ---- ribbon boards (animated) and suites ---- */
 {let u=0,u2=0;for(let i=0;i<NSUB;i++){const t0=TH(0)+i*2*PH/M,t1=t0+2*PH/M,a=P(t0,KT-.04),b=P(t1,KT-.04),L=hyp(b[0]-a[0],b[1]-a[1]);Qd(GR,[a[0],16.5,a[1]],[a[0],17.35,a[1]],[b[0],17.35,b[1]],[b[0],16.5,b[1]],WH,u,u+L/18,0,1);u+=L/18;
   const c=P(t0,UK0-.04),d=P(t1,UK0-.04),L2=hyp(d[0]-c[0],d[1]-c[1]);Qd(GR,[c[0],UY0-.62,c[1]],[c[0],UY0-.05,c[1]],[d[0],UY0-.05,d[1]],[d[0],UY0-.62,d[1]],WH,u2,u2+L2/30,0,1);u2+=L2/30}}
 for(let i=0;i<NSUB;i++){const t0=TH(0)+i*2*PH/M,t1=t0+2*PH/M,a=P(t0,KT-.05),b=P(t1,KT-.05),a2=P(t0,KT+.25),b2=P(t1,KT+.25);wallQ(G,a,b,HCW,16.5,'#3d4048');wallQ(G,a,b,17.35,SY+1.0,'#3d4048');flatQ(G,a,a2,b2,b,SY+1.0,col('#3b3e45'));
  Qd(GG,[a2[0],SY+1.0,a2[1]],[a2[0],SY+SHT,a2[1]],[b2[0],SY+SHT,b2[1]],[b2[0],SY+1.0,b2[1]],WH);const a3=P(t0,KT+6),b3=P(t1,KT+6);flatQ(G,a2,a3,b3,b2,SY,col('#7a6a58'));flatQ(G,a2,a3,b3,b2,SY+SHT,col('#3a3228'));wallQ(G,a3,b3,SY,SY+SHT,'#6a5a4a');
  const ee=P(t0,UK0-.04),ff=P(t1,UK0-.04);wallQ(G,ee,ff,SY+SHT,UY0-.62,'#34373e');if(i%2===0){const th=(t0+t1)/2,p=P(th,KT+5.4);bx(G,p[0],SY+SHT-.1,p[1],1.6,.06,.5,'#ffe7b0',tang(th,KT))}}
 S.suites=[];{const NSU=40;for(let i=0;i<NSU;i++){const tb=i/NSU*TAU,tc=(i+.5)/NSU*TAU,a=P(tb,KT+.3),b=P(tb,KT+6),p=P(tb,KT+3.15),rot=Math.atan2(b[1]-a[1],b[0]-a[0]);bx(G,p[0],SY,p[1],5.7,SHT,.14,'#5b4a3a',rot);const q=P(tc,KT+4.6),r2=tang(tc,KT);bx(G,q[0],SY,q[1],2.2,.5,.8,i%2?'#bf5700':'#2d2f34',r2);const q2=P(tc,KT+2.6);bx(G,q2[0],SY,q2[1],.9,.7,.9,'#d8d0c0',r2);const pp=P(tc,KT+1.6);bx(G,pp[0],SY,pp[1],.5,.5,.5,'#2d2f34',r2);S.suites.push({n:201+i,th:tc,p:P(tc,KT+2.4),nsu:NSU})}}
 /* ---- upper deck back wall, roof ---- */
 for(let i=0;i<NSUB;i++){const t0=TH(0)+i*2*PH/M,t1=t0+2*PH/M,a=P(t0,UKT+.3),b=P(t1,UKT+.3);wallQ(G,a,b,UYT-.5,ROOF,i%2?'#2f323a':'#383b43')}
 flatQ(G,[-130,-110],[-130,110],[130,110],[130,-110],ROOF,col('#2e3139'));
 /* catwalk grid and trusses */
 for(let z=-38;z<=38;z+=3.8){const hw=(A0+UK0-3)*Math.pow(Math.max(0,1-Math.pow(ab(z)/(B0+UK0-3),NX)),1/NX);bx(G,0,CAT,z,2*hw,.35,.35,'#101214',0,true)}
 for(let x=-52;x<=52;x+=4.5){const h=(B0+UK0-3)*Math.pow(Math.max(0,1-Math.pow(ab(x)/(A0+UK0-3),NX)),1/NX);bx(G,x,CAT,0,.35,.35,2*h,'#101214',0,true)}
 for(const z of[-24,-12,0,12,24])for(let x=-46;x<46;x+=6){bx(G,x+3,CAT+.7,z,6.2,.14,.14,'#5a5f67');bx(G,x+3,CAT-.7,z,6.2,.14,.14,'#5a5f67');bx(G,x+3,CAT-.7,z,.14,1.4,.14,'#5a5f67')}
 for(let i=0;i<28;i++){const a=i/28*TAU,p=P(a,UK0-6-(i%3)*1.4);bx(G,p[0],CAT-.65,p[1],.9,.5,.9,'#1b1d21');bx(G,p[0],CAT-.7,p[1],.7,.06,.7,'#fff3d6')}
 for(let i=0;i<10;i++){const a=i/10*TAU,x=Math.cos(a)*20,z=Math.sin(a)*9;bx(G,x,CAT-.65,z,1.2,.5,.8,'#1b1d21');bx(G,x,CAT-.7,z,1.0,.06,.6,'#fff3d6')}
 /* centre-hung scoreboard: four faces, inner lower screens */
 S.sb=live(512,256);S.low=live(512,128);S.led=live(768,192);
 {const SBY0=19.8,SBH=4.4,hx=4.5,hz=3.0,gb=new Geo(),gl=new Geo();bx(G,0,SBY0+SBH,0,hx*2+.4,1.0,hz*2+.4,'#15171b');bx(G,0,SBY0-.2,0,hx*2-1.8,.25,hz*2-1.6,'#15171b');for(const[sx,sz]of[[-3,-2],[3,-2],[-3,2],[3,2]])bx(G,sx,SBY0+SBH+1,sz,.14,CAT-SBY0-SBH-1,.14,'#444850');
  const face=(a,b,y0,y1,uv)=>Qd(gb,[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],WH,uv[0],uv[1],uv[2],uv[3]);
  face([-hx,hz],[hx,hz],SBY0,SBY0+SBH,[0,1,0,1]);face([hx,-hz],[-hx,-hz],SBY0,SBY0+SBH,[0,1,0,1]);face([hx,hz],[hx,-hz],SBY0,SBY0+SBH,[.12,.88,0,1]);face([-hx,-hz],[-hx,hz],SBY0,SBY0+SBH,[.12,.88,0,1]);
  const low=(a,b,n)=>{const o=1.1;Qd(gl,[a[0]-n[0]*o,SBY0-1.7,a[1]-n[1]*o],[a[0],SBY0,a[1]],[b[0],SBY0,b[1]],[b[0]-n[0]*o,SBY0-1.7,b[1]-n[1]*o],WH,0,1,0,1)};
  low([-hx,hz],[hx,hz],[0,1]);low([hx,-hz],[-hx,-hz],[0,-1]);low([hx,hz],[hx,-hz],[1,0]);low([-hx,-hz],[-hx,hz],[-1,0]);
  S.sbMesh=new T.Mesh(gb.build(),new T.MeshBasicMaterial({map:S.sb.t,side:T.DoubleSide}));S.lowMesh=new T.Mesh(gl.build(),new T.MeshBasicMaterial({map:S.low.t,side:T.DoubleSide}));world.add(S.sbMesh,S.lowMesh)}
 /* LED panels on the upper-deck back wall (long sides) */
 for(const[s0,s1]of[[2,5],[10,13]]){const nn=s1-s0+1;for(let s=s0;s<=s1;s++)for(let j=0;j<M;j++){const t0=TH(s)+2*PH*j/M,t1=t0+2*PH/M,a=P(t0,UKT),b=P(t1,UKT),u0=((s-s0)*M+j)/(nn*M),u1=u0+1/(nn*M);Qd(GL,[a[0],UYT+.6,a[1]],[a[0],UYT+4.2,a[1]],[b[0],UYT+4.2,b[1]],[b[0],UYT+.6,b[1]],WH,u0,u1,0,1)}}
 /* championship banners on the end walls (plain text; years verified in data-prep/moody-interior.md) */
 const BAN=[['NCAA FINAL FOUR','1943 1947 2003'],['BIG 12 TOURNAMENT CHAMPIONS','2021 2023'],['WOMEN\'S NATIONAL CHAMPIONS','1986']];
 for(const th0 of[0,PI])for(let i=0;i<3;i++){const th=th0+(i-1)*.085,p=P(th,UKT),n=nrm(th,UKT,false);art('ban'+i,160,224,(g,W,H)=>{g.fillStyle='#bf5700';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.fillRect(8,8,W-16,H-16);g.fillStyle='#bf5700';g.fillRect(14,14,W-28,H-28);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 19px "Public Sans",Arial';const L=BAN[i][0].split(' ');L.forEach((t,q)=>g.fillText(t,W/2,60+q*24));g.font='900 24px "Public Sans",Arial';BAN[i][1].split(' ').forEach((t,q)=>g.fillText(t,W/2,140+q*28))},p[0]+n[0]*.05,UYT+3.0,p[1]+n[1]*.05,n[0],n[1],2.6,3.6)}
 /* ---- concourse stands: slatted wood fronts, menu boards, restrooms, water, ATMs, bars, team store, merch ---- */
 const slatQ=(a,b,y0,y1)=>{const L=hyp(b[0]-a[0],b[1]-a[1]);Qd(GW,[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],WH,0,L/.9,0,(y1-y0)/.9)};
 const STY=['CONCESSIONS','CONCESSIONS','WATER','RESTROOMS','CONCESSIONS','BAR','TEAM STORE','CONCESSIONS','RESTROOMS','MERCH'];
 {const NM=40;let mi=0;for(let i=0;i<NM;i++){const th=TH(0)+(i+.5)*TAU/NM,c=P(th,KO-1.5);if(c[0]<0&&ab(c[1])<31)continue;const no=nrm(th,KO,true),r=Math.atan2(-no[0],no[1]),cr=Math.cos(r),sr=Math.sin(r),loc=(u,v)=>[c[0]+u*cr-v*sr,c[1]+u*sr+v*cr],ty=STY[mi%STY.length];mi++;
  const inn=[-no[0],-no[1]],W7=7;blkS(sg0,loc(0,.2)[0],loc(0,.2)[1],W7,2.6,r);(S.stands=S.stands||[]).push({ty,pos:loc(0,.55),yaw:Math.atan2(inn[0],-inn[1])});
  const board=(u,h,w,k)=>{const q=loc(u,.88);art('m'+k,192,240,menuArt(k)[3],q[0],HC+2.3,q[1],inn[0],inn[1],w,h)};
  if(ty==='CONCESSIONS'||ty==='BAR'||ty==='MERCH'){const q=loc(0,-.35);bx(G,q[0],HC,q[1],W7,.55,.9,'#2e3036',r);bx(G,q[0],HC+.55,q[1],W7,.5,.9,ty==='MERCH'?'#e9e4d8':'#d8d4ca',r);const t=loc(0,-.35);bx(G,t[0],HC+1.05,t[1],W7+.1,.06,1.0,'#f4f1ea',r);slatQ(loc(-W7/2,.9),loc(W7/2,.9),HC+1.05,HC+3.35);const so=loc(0,.2);bx(G,so[0],HC+3.35,so[1],W7,.4,2.6,'#2a1a10',r);
   if(ty==='BAR'){for(let k=0;k<5;k++){const q2=loc(-2.5+k*1.25,-1.0);cyl(G,q2[0],HC,q2[1],.17,.17,.75,col('#2d2f34'),7)}for(let k=0;k<6;k++){const q3=loc(-2.6+k*1.05,.7);bx(G,q3[0],HC+1.5,q3[1],.18,.5,.18,['#2f6a3a','#a8782a','#c9d4d8','#7a2a2a'][k%4],r)}plate('BAR','#1d1f23','#ffd9a8',loc(0,-.2)[0],HC+3.95,loc(0,-.2)[1],inn[0],inn[1],2.4,.55);board(-2.2,1.5,1.2,3);board(2.2,1.5,1.2,1)}
   else if(ty==='MERCH'){for(let k=0;k<6;k++){const q2=loc(-2.6+k*1.05,-.35);bx(G,q2[0],HC+1.11,q2[1],.6,.12,.5,['#bf5700','#f4f1ea','#2d2f34','#bf5700','#d9c9a8','#e0701f'][k],r)}plate('MERCH','#bf5700','#ffffff',loc(0,-.2)[0],HC+3.95,loc(0,-.2)[1],inn[0],inn[1],2.4,.55);board(-2,1.5,1.2,2)}
   else{plate('CONCESSIONS','#14233a','#ffd9a8',loc(0,-.2)[0],HC+3.95,loc(0,-.2)[1],inn[0],inn[1],3.4,.55);board(-2.3,1.5,1.2,mi);board(0,1.5,1.2,mi+1);board(2.3,1.5,1.2,mi+2);for(let k=0;k<3;k++){const q2=loc(-2.3+k*2.3,-.35);bx(G,q2[0],HC+1.11,q2[1],.5,.35,.4,'#a9a49a',r)}}}
  else if(ty==='RESTROOMS'){const q=loc(0,.2);bx(G,q[0],HC,q[1],W7,3.9,2.6,'#cfc9bb',r);slatQ(loc(-W7/2,-1.12),loc(W7/2,-1.12),0+HC+1.0,HC+3.4);plate('RESTROOMS','#14233a','#ffffff',loc(0,-1.14)[0],HC+3.7,loc(0,-1.14)[1],inn[0],inn[1],3.2,.5);const a1=loc(-1.9,-1.15),a2=loc(1.9,-1.15);plate('MEN','#2f5fa8','#ffffff',a1[0],HC+2.1,a1[1],inn[0],inn[1],1.3,.42);plate('WOMEN','#8a3f7a','#ffffff',a2[0],HC+2.1,a2[1],inn[0],inn[1],1.3,.42);bx(G,a1[0]+inn[0]*.0,HC,a1[1],1.2,2.0,.06,'#1c1e22',r);bx(G,a2[0],HC,a2[1],1.2,2.0,.06,'#1c1e22',r)}
  else if(ty==='WATER'){for(const u of[-2,2]){const q=loc(u,.3);bx(G,q[0],HC,q[1],1.1,1.0,.7,'#b9c4cc',r);bx(G,q[0],HC+1.0,q[1],.7,.1,.5,'#2f6bb0',r);const p2=loc(u,-.2);plate('WATER','#2f6bb0','#ffffff',p2[0],HC+2.6,p2[1],inn[0],inn[1],1.4,.4)}const q=loc(0,.5);bx(G,q[0],HC,q[1],1.0,2.0,.7,'#23262b',r);const p2=loc(0,.12);plate('ATM','#15233f','#ffffff',p2[0],HC+2.2,p2[1],inn[0],inn[1],.9,.35);bx(G,q[0],HC+1.4,q[1],.6,.4,.05,'#5fa8d3',r);slatQ(loc(-W7/2,1.3),loc(W7/2,1.3),HC,HC+3.4)}
  else{/* TEAM STORE */const q=loc(0,.2);bx(G,q[0],HC,q[1],W7,.2,2.6,'#e9e4d8',r);slatQ(loc(-W7/2,1.3),loc(W7/2,1.3),HC,HC+3.4);plate('TEAM STORE','#bf5700','#ffffff',loc(0,.3)[0],HC+3.8,loc(0,.3)[1],inn[0],inn[1],3.6,.7);for(let k=0;k<5;k++){const q2=loc(-2.8+k*1.4,.4);bx(G,q2[0],HC,q2[1],.9,1.3,.5,'#e9e4d8',r);for(let m=0;m<3;m++){const q3=loc(-2.8+k*1.4,.1);bx(G,q3[0],HC+.2+m*.4,q3[1],.8,.3,.12,['#bf5700','#f4f1ea','#2d2f34','#d9c9a8'][(k+m)%4],r)}}for(const u of[-3,3]){const q2=loc(u,-.3);bx(G,q2[0],HC,q2[1],.5,1.6,.5,'#2d2f34',r);bx(G,q2[0],HC+1.6,q2[1],.4,.4,.4,'#d9a27c',r)}}
 }}
 /* ---- entrance lobby: glass wall with dark fins, walnut vault and walls, concrete floor ---- */
 for(let z=-28;z<28;z+=2){const z1=z+2,a=[XG(z),z],b=[XG(z1),z1],c=[XR(z1)+.4,z1],d=[XR(z)+.4,z];flatQ(GF,a,b,c,d,HC+.01,WH,a[0]/5,d[0]/5,a[1]/5,b[1]/5);
  Qd(GG,[a[0],HC+.3,a[1]],[a[0],HC+vh(0),a[1]],[b[0],HC+vh(0),b[1]],[b[0],HC+.3,b[1]],WH);wallQ(G,a,b,HC,HC+.3,'#23262b');sgm(sg0,a,b);bx(G,a[0],HC,a[1],.7,vh(0),.16,'#1b1d21');
  const nu=14;for(let i=0;i<nu;i++){const u0=i/nu,u1=(i+1)/nu,x00=XG(z)+u0*(XR(z)-XG(z)),x01=XG(z)+u1*(XR(z)-XG(z)),x10=XG(z1)+u0*(XR(z1)-XG(z1)),x11=XG(z1)+u1*(XR(z1)-XG(z1));
   Qd(GN,[x00,HC+vh(u0),z],[x01,HC+vh(u1),z],[x11,HC+vh(u1),z1],[x10,HC+vh(u0),z1],mul(WH,.95),z/4,z1/4,x00/4,x01/4)}}
 for(const zz of[-28,28]){const nz=zz<0?1:-1;for(let i=0;i<14;i++){const u0=i/14,u1=(i+1)/14,xa=XG(zz)+u0*(XR(zz)-XG(zz)),xb=XG(zz)+u1*(XR(zz)-XG(zz));Qd(GN,[xa,HC,zz],[xa,HC+vh(u0),zz],[xb,HC+vh(u1),zz],[xb,HC,zz],mul(WH,.85),xa/4,xb/4,0,vh(u0)/4)}sgm(sg0,[XG(zz),zz],[XR(zz),zz])}
 /* door gap at the centre of the glass wall: frame and exit sign */
 plate('EXIT','#b3261e','#ffffff',XG(0)+.3,HC+3.3,0,1,0,1.8,.4);plate('MOODY CENTER','#1b1d21','#ffffff',-71,HC+8.4,0,-1,0,9,1.4);bx(G,-71,HC+9.1,-3.6,.1,2.0,.1,'#777');bx(G,-71,HC+9.1,3.6,.1,2.0,.1,'#777');
 plate('SECTIONS 101 TO 116','#bf5700','#ffffff',-63.4,HC+5.0,0,-1,0,6,.8);plate('EXIT','#15233f','#ffffff',-63.25,HC+5.0,0,1,0,6,.8);plate('GAME DAY ENTRANCE','#15233f','#ffffff',XG(0)+2.2,HC+5.2,0,1,0,6.4,.8);
 for(const z of[-9,-3,3,9]){const x=-76.5;for(const e of[-.5,.5]){bx(G,x,HC,z+e,.14,2.2,.4,'#3b3f46');blkS(sg0,x,z+e,.2,.5,0)}bx(G,x,HC+2.1,z,.16,.2,1.4,'#3b3f46');bx(G,x,HC+2.12,z,.18,.08,.8,'#4fd06a')}
 plate('SECURITY CHECK','#15233f','#ffffff',-76.5,HC+3.6,0,-1,0,5.4,.7);plate('BAGS LEFT   GUESTS THIS WAY','#2d2f34','#ffd9a8',-76.5,HC+3.0,0,-1,0,5.4,.5);
 /* murals of original art, a ticket desk, planters */
 art('mu0',512,192,muralArt(0)[3],-74,HC+2.9,27.84,0,-1,10,3.75);art('mu1',512,192,muralArt(1)[3],-63.5,HC+2.7,27.84,0,-1,8,3.0);art('mu2',512,192,muralArt(2)[3],-66,HC+2.5,-27.84,0,1,8,3.0);
 {const q=[-69,23.6];bx(G,q[0],HC,q[1],5.5,1.0,1.0,'#6b4a30');bx(G,q[0],HC+1.0,q[1],5.7,.08,1.2,'#e9e4d8');plate('TICKETS','#15233f','#ffffff',q[0],HC+2.6,q[1]+.8,0,-1,2.8,.55);plate('WILL CALL','#bf5700','#ffffff',q[0],HC+2.0,q[1]+.8,0,-1,2.2,.45);blkS(sg0,q[0],q[1],5.7,1.2,0)}
 for(const[x,z]of[[-82,-9],[-82,9],[-82,-24],[-82,24],[-60.5,-25],[-60.5,25]]){bx(G,x,HC,z,1.1,.6,1.1,'#2d2f34');bx(G,x,HC+.6,z,.9,.7,.9,'#3f7a3a');bx(G,x,HC+1.1,z,.6,.5,.6,'#5c9a4a');blkS(sg0,x,z,1.1,1.1,0)}
 for(const z of[-14,14]){bx(G,-79.5,HC,z,.7,.45,2.4,'#6b4a30');blkS(sg0,-79.5,z,.7,2.4,0)}
 /* mezzanine club level over the lobby, with a pair of escalators, and the club lounge behind the barn door */
 {const y=HC+MZ;flatQ(GF,[-80,-28],[-80,-12],[-72.5,-12],[-72.5,-28],y,col('#b9bbbf'),-16,-14.5,-5.6,-2.4);flatQ(G,[-80,-28],[-72.5,-28],[-72.5,-12],[-80,-12],y-.45,col('#6a6d73'));
  wallQ(G,[-80,-12],[-72.5,-12],y-.45,y,'#4a4d53');wallQ(G,[-80,-28],[-80,-12],y-.45,y,'#4a4d53');wallQ(G,[-72.5,-28],[-72.5,-21.8],y-.45,y,'#4a4d53');wallQ(G,[-72.5,-18.2],[-72.5,-12],y-.45,y,'#4a4d53');
  for(const[a,b]of[[[-80,-12],[-72.5,-12]],[[-80,-28],[-80,-12]],[[-72.5,-28],[-72.5,-21.8]],[[-72.5,-18.2],[-72.5,-12]]]){Qd(GG,[a[0],y+.05,a[1]],[a[0],y+1.0,a[1]],[b[0],y+1.0,b[1]],[b[0],y+.05,b[1]],WH);wallQ(G,a,b,y+1.0,y+1.08,'#d3d7dc')}
  polySeg(sg1,[[-80,-28],[-80,-12],[-72.5,-12],[-72.5,-18.2]]);sgm(sg1,[-72.5,-21.8],[-72.5,-28]);
  for(const x of[-79,-73.5])for(const z of[-26,-13.5]){bx(G,x,HC,z,.5,MZ-.45,.5,'#5a5d63');blkS(sg0,x,z,.5,.5,0)}
  /* escalators: stepped ramp, balustrades, rails */
  const NS_=18;for(let i=0;i<NS_;i++){const t0=i/NS_,t1=(i+1)/NS_,x0=RX0+(RX1-RX0)*t0,x1=RX0+(RX1-RX0)*t1,y0=HC+MZ*t0,y1=HC+MZ*t1;for(const[za,zb]of[[RZ0+.15,-20.1],[-19.9,RZ1-.15]]){flatQ(G,[x0,za],[x1,za],[x1,zb],[x0,zb],y1,col(i%2?'#3d4047':'#2b2d32'));wallQ(G,[x0,za],[x0,zb],y0,y1,'#757a82')}}
  for(const zz of[RZ0,-20,RZ1]){Qd(G,[RX0,HC,zz],[RX0,HC+1.0,zz],[RX1,HC+MZ+1.0,zz],[RX1,HC+MZ,zz],col('#23262b'));Qd(G,[RX0,HC+.98,zz],[RX0,HC+1.08,zz],[RX1,HC+MZ+1.08,zz],[RX1,HC+MZ+.98,zz],col('#c9ced3'))}
  for(const zz of[RZ0,-20,RZ1])for(const k of[sg0,sg1])sgm(k,[RX1,zz],[RX0,zz]);
  plate('TO THE CLUB LEVEL','#15233f','#ffffff',RX0+.3,HC+3.0,-20,1,0,3.2,.55);plate('CLUB LEVEL','#14233a','#ffd9a8',-76,y+3.0,-12.4,0,-1,3.2,.55);plate('ESCALATOR','#2d2f34','#ffffff',RX0+.6,HC+1.3,-20,1,0,1.4,.3);
  /* lounge */
  const yl=y;flatQ(GF,[-85,-43],[-85,-28],[-68,-28],[-68,-43],yl,col('#a79a88'),-17,-14,-8.6,-5.6);flatQ(G,[-85,-43],[-68,-43],[-68,-28],[-85,-28],yl+3.4,col('#3a2a1c'));
  wallQ(G,[-85,-28],[-85,-43],yl,yl+3.4,'#2a2c31');Qd(GG,[-85,yl+.5,-28.2],[-85,yl+3.2,-28.2],[-85,yl+3.2,-42.8],[-85,yl+.5,-42.8],WH);wallQ(G,[-85,-43],[-68,-43],yl,yl+3.4,'#4a3a2c');wallQ(G,[-68,-43],[-68,-28],yl,yl+3.4,'#4a3a2c');wallQ(G,[-85,-28],[-77.6,-28],yl,yl+3.4,'#3b3e45');wallQ(G,[-74.4,-28],[-68,-28],yl,yl+3.4,'#3b3e45');wallQ(G,[-77.6,-28],[-74.4,-28],yl+2.9,yl+3.4,'#3b3e45');
  polySeg(sg1,[[-77.6,-28],[-85,-28],[-85,-43],[-68,-43],[-68,-28],[-74.4,-28]]);
  slatQ([-84.5,-42.6],[-69,-42.6],yl,yl+2.8);bx(G,-76,yl,-41.0,10,1.1,.8,'#2d2f34');bx(G,-76,yl+1.1,-41.0,10.2,.06,1.0,'#e9e4d8');blkS(sg1,-76,-41,10,.8,0);for(let k=0;k<8;k++)bx(G,-80.5+k*1.4,yl+1.9,-42.3,.2,.55,.2,['#2f6a3a','#a8782a','#c9d4d8','#7a2a2a'][k%4]);
  for(let k=0;k<5;k++){cyl(G,-80+k*1.7,yl,-39.4,.17,.17,.75,col('#2d2f34'),7)}
  for(const[x,z]of[[-82,-33],[-82,-36.5],[-72,-33],[-72,-36.5]]){bx(G,x,yl,z,2.2,.45,.9,'#bf5700');bx(G,x,yl+.45,z+(x<-77?-.35:.35),2.2,.5,.2,'#bf5700');blkS(sg1,x,z,2.2,.9,0)}
  for(const[x,z]of[[-78,-33],[-78,-37]]){cyl(G,x,yl,z,.4,.4,.75,col('#f4f1ea'),10);blkS(sg1,x,z,.8,.8,0)}
  plate('CLUB LOUNGE','#14233a','#ffd9a8',-76,yl+2.4,-42.5,0,1,4,.7);plate('CLUB','#1d1f23','#ffffff',-76,yl+3.2,-27.9,0,1,3.0,.55);bx(G,-69.6,yl,-35,.4,2.5,1.8,'#9aa0a6');plate('TERRACE ELEVATOR','#15233f','#ffffff',-69.35,yl+2.3,-35,-1,0,2.2,.4);
  S.lounge={yl}}
 /* ---- court level: maple court with orange border, hoops, table, benches, media row (basketball props are toggled as a group) ---- */
 const GH=new Geo(),sgBb=[],sgCo=[];S.sgBb=sgBb;S.sgCo=sgCo;
 for(const s of[-1,1]){const x=s*12.65,bb=s*13.1,ar=s*15.8;
  bx(GH,s*15.8,0,0,1.5,1.0,1.2,'#1b1c20');bx(GH,s*15.8,1.0,0,.34,1.6,.34,'#2d2f34');bx(GH,s*14.5,2.45,0,2.6,.26,.3,'#2d2f34');bx(GH,bb,2.9,0,.07,1.07,1.83,'#dfe9ee');bx(GH,bb-s*.04,2.98,0,.02,.45,.59,'#bf5700');bx(GH,bb,2.9,0,.075,.04,1.83,'#fff');bx(GH,bb,3.93,0,.075,.04,1.83,'#fff');
  bx(GH,s*12.85,3.0,0,.5,.05,.08,'#d4541a');for(let i=0;i<10;i++){const a=i/10*TAU;bx(GH,x+Math.cos(a)*.23,3.03,Math.sin(a)*.23,.16,.04,.08,'#e0561a',-a+PI/2)}
  for(let i=0;i<8;i++){const a=i/8*TAU;bx(GH,x+Math.cos(a)*.2,2.62,Math.sin(a)*.2,.02,.42,.02,'#f4f1ea')}
  blkS(sgBb,s*15.8,0,1.5,1.2,0);S.hoops.push({x,z:0,y:3.05,s})}
 bx(GH,0,0,9.5,6.2,.9,1.1,'#2d2f34');bx(GH,0,.9,9.5,6.4,.06,1.2,'#e9e4d8');for(let i=0;i<4;i++){bx(GH,-2.2+i*1.5,.96,9.4,.5,.34,.04,'#0e0e10');bx(GH,-2.2+i*1.5,.96,9.4,.46,.3,.02,'#5fa8d3')}plate('SCORERS TABLE','#15233f','#ffffff',0,.5,10.06,0,1,2.8,.5);blkS(sgBb,0,9.5,6.4,1.2,0);
 for(const bxx of[-9,9]){bx(GH,bxx,0,10.4,5.4,.45,.6,'#2d2f34');bx(GH,bxx,.45,10.7,5.4,.5,.12,'#2d2f34');bx(GH,bxx,0,9.3,5.4,.9,.04,bxx<0?'#bf5700':'#2f5fa8');blkS(sgBb,bxx,10.4,5.4,.8,0)}
 bx(GH,0,0,-10.2,12,.8,.9,'#2d2f34');bx(GH,0,.8,-10.2,12.2,.05,1.0,'#e9e4d8');for(let i=0;i<7;i++){bx(GH,-5+i*1.7,.86,-10.2,.5,.3,.4,'#1c1e22');bx(GH,-5+i*1.7,1.0,-10.5,.5,.3,.02,'#5fa8d3')}blkS(sgBb,0,-10.2,12.2,1.0,0);
 for(const s of[-1,1]){const x=s*18.7;bx(GH,x,0,-9,.1,1.5,.1,'#555');bx(GH,x,1.5,-9,.4,.3,.5,'#1c1e22');blkS(sgBb,x,-9,.4,.4,0)}
 const court=new T.Mesh(new T.PlaneGeometry(32,18.56),new T.MeshBasicMaterial({map:courtTex(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));court.rotation.x=-PI/2;court.position.y=.03;S.courtMesh=court;
 /* ---- concert setup: end stage with trusses, LED wall, moving lights, floor seats ---- */
 {const x0=16.8,x1=30.3,y=1.6;bx(GM,(x0+x1)/2,0,0,x1-x0,y,24,'#16181c');flatQ(GM,[x0,-12],[x1,-12],[x1,12],[x0,12],y+.01,col('#23262b'));bx(GM,x0,y-.12,0,.1,.12,24,'#ffb25a');
  for(const x of[19,24,28.2]){bx(GM,x,13,0,.5,.28,25,'#4d535b');bx(GM,x,12.2,0,.5,.28,25,'#4d535b');for(let z=-12;z<=12;z+=2)bx(GM,x,12.2,z,.12,.9,.12,'#4d535b')}
  for(const x of[18.2,29.8])for(const z of[-12.4,12.4]){bx(GM,x,0,z,.45,13.4,.45,'#3a3f46');}
  bx(GM,29.4,2.2,0,.5,.3,23,'#101214');
  S.stageLed=new T.Mesh((()=>{const g=new Geo();Qd(g,[29.55,2.0,12],[29.55,11.0,12],[29.55,11.0,-12],[29.55,2.0,-12],WH,0,1,0,1);for(const sd of[-1,1]){Qd(g,[27.8,2.4,sd*(12.3)],[27.8,9.4,sd*12.3],[28.9,9.4,sd*(12.3+(sd>0?4.5:-4.5))],[28.9,2.4,sd*(12.3+(sd>0?4.5:-4.5))],WH,0,.3,0,1)}return g.build()})(),new T.MeshBasicMaterial({map:S.led.t,side:T.DoubleSide}));
  for(const x of[18.8,23.8,27.8])for(let k=0;k<5;k++)bx(GM,x,11.7,-10+k*5,.5,.5,.6,'#101214');
  blkS(sgCo,(x0+x1)/2,0,x1-x0,24,0);
  for(let i=0;i<6;i++){bx(GM,22,y,-6+i*2.4,.6,1.1,.5,'#2d2f34');}bx(GM,24.5,y,0,1.6,.8,2.4,'#bf5700');bx(GM,21,y,3,.6,1.8,.1,'#555');bx(GM,21,y+1.7,3,.4,.1,.5,'#222');bx(GM,26.5,y,-3.2,1.8,.4,1.8,'#9aa0a6');for(let i=0;i<5;i++){cyl(GM,25+(i%3)*.8,y,-1.4+i*.6,.28,.28,.55,col('#2d2f34'),9)}}
 bx(G,-29.4,0,5.4,.5,1.3,.8,'#9aa0a6');
 flatQ(G,[-320,-120],[-320,120],[-84.5,120],[-84.5,-120],HC-.04,col('#8f949b'));
 /* ---- batched meshes ---- */
 const matV=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});S.matV=matV;
 const add=(geo,mat,name)=>{const m=new T.Mesh(geo.build?geo.build():geo,mat);m.name=name||'';world.add(m);return m};
 add(G,matV,'main');S.bbProps=add(GH,matV,'bb');S.stage=new T.Group();S.stage.add(new T.Mesh(GM.build(),matV),S.stageLed);world.add(S.stage);world.add(court);
 add(GF,new T.MeshBasicMaterial({map:floorTex(),vertexColors:true,side:T.DoubleSide}),'floor');
 add(GW,new T.MeshBasicMaterial({map:slatTex(),side:T.DoubleSide}),'slats');add(GN,new T.MeshBasicMaterial({map:walnutTex(),side:T.DoubleSide}),'walnut');
 add(GS,new T.MeshBasicMaterial({map:seatTex(),vertexColors:true,alphaTest:.45,side:T.DoubleSide}),'seats');
 {const m=add(GG,new T.MeshBasicMaterial({color:'#bcd7e6',transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false}),'glass');m.renderOrder=3}
 {const rt=ribbonArt();rt.wrapS=T.RepeatWrapping;S.ribbonTex=rt;add(GR,new T.MeshBasicMaterial({map:rt,side:T.DoubleSide}),'ribbon')}
 add(GL,new T.MeshBasicMaterial({map:S.led.t,side:T.DoubleSide}),'led');
 {const co=new T.Mesh(new T.PlaneGeometry(32,18.56),new T.MeshBasicMaterial({color:'#30333a'}));co.rotation.x=-PI/2;co.position.y=.035;S.coFloor=co;co.visible=false;world.add(co)}
 /* ---- chairs (instanced): courtside for basketball, floor seats for concerts ---- */
 {const cg=new Geo();bx(cg,0,0,0,.5,.45,.5,'#2d2f34');bx(cg,0,.45,.22,.5,.5,.08,'#2d2f34');const mk=(list,name)=>{const m=new T.InstancedMesh(cg.build(),matV,list.length);const mt=new T.Matrix4();list.forEach((q,i)=>{mt.makeRotationY(-q[2]).setPosition(q[0],0,q[1]);m.setMatrixAt(i,mt)});m.instanceMatrix.needsUpdate=true;m.frustumCulled=false;m.name=name;world.add(m);return m};
  const bb=[];for(const s of[-1,1])for(let r=0;r<2;r++)for(let z=-6.6;z<=6.7;z+=.62)if(ab(z)<2.6||ab(z)>4.9)bb.push([s*(17.2+r*.95),z,s>0?-PI/2:PI/2]);for(let x=-11;x<=11;x+=.62)bb.push([x,-12.3,PI]),bb.push([x,-13.3,PI]);for(let x=-14;x<=14;x+=.62)bb.push([x,12.6,0]);
  S.chBb=mk(bb,'chBb');const co=[];for(let x=-25;x<=9.5;x+=1.2)for(const[a,b]of[[-13,-2.4],[2.4,13]])for(let z=a;z<=b;z+=.56)co.push([x,z,PI/2]);S.chCo=mk(co,'chCo');S.chCo.visible=false;S.nCo=co.length;
  for(const q of bb)if(ab(q[0])<19&&ab(q[1])<8)blkS(sgBb,q[0],q[1],.4,.4,0)}
 S.spots.push({k:'shoot',x:-8.6,z:0,r:5.2,yaw:-PI/2,hp:0,lab:'Shoot a basket',bb:true},{k:'shoot',x:8.6,z:0,r:5.2,yaw:PI/2,hp:1,lab:'Shoot a basket',bb:true},{k:'noise',x:0,z:0,r:3.4,lab:'Make some noise',bb:true},{k:'tog',x:-28.6,z:5.4,r:2.4,lab:'Switch the setup',bb:false});
 plate('EVENT SETUP','#15233f','#ffffff',-29.1,1.1,5.4,1,0,.95,.4);
 S.build={G,GS,GR,GL,GW,GN,GF,GG,GH,GM};
 /* ---- doors: club barn doors (sliding steel, plain text) ---- */
 {const steel=new T.MeshBasicMaterial({color:'#7d838b'}),mkLeaf=(w,h)=>{const m=new T.Mesh(new T.BoxGeometry(1,1,1),steel);m.scale.set(w,h,.12);world.add(m);return m};
  const cd=S.clubDoor;S.dc={a:mkLeaf(cd.len/2,3.35),b:mkLeaf(cd.len/2,3.35),open:0};S.dc.a.rotation.y=S.dc.b.rotation.y=-cd.rot;
  S.dl={m:mkLeaf(3.2,2.9),open:0};S.dl.m.position.set(-76,HC+MZ+1.45,-27.88);
  bx(G,-76,HC+MZ+2.9,-27.9,6.6,.12,.14,'#2d2f34')}
 /* ---- people: instanced bodies (torso, head, hair, legs, arms), a few talk ---- */
 const PP=S.PP,pers=(o)=>{const p=Object.assign({x:0,y:0,z:0,yaw:0,ph:Math.random()*6,sh:pick(SHN),sk:pick(SKN),hr:pick(HRN),pt:pick(PTN),f:null,talk:false,role:'',A:0,B:0,sw:0,hop:0,hide:false,bb:false,sit:0},o);PP.push(p);return p};
  const stand=(x,y,z,yaw,o)=>pers(Object.assign({x,y,z,yaw,f:(p,dt,t)=>{p.A=Math.sin(t*.7+p.ph)*.06;p.B=-p.A}},o));
 /* lobby, desks, gates */
 stand(-75,HC,6.2,-PI/2,{role:'usher',talk:true,sh:'#bf5700',pt:'#2d2d30'});stand(-77.6,HC,-6,PI/2,{role:'security officer',talk:true,sh:'#2d3f5e'});stand(-73,HC,-5,0,{role:'ticket taker',talk:true,sh:'#bf5700'});stand(-69,HC,25.2,PI,{role:'ticket agent',talk:true,sh:'#15233f'});
 stand(-83,HC,0,PI/2,{role:'greeter',talk:true,sh:'#bf5700'});
 {const q=(ty)=>(S.stands||[]).find(s=>s.ty===ty);for(const[ty,role]of[['CONCESSIONS','concession worker'],['BAR','bartender'],['TEAM STORE','team store clerk'],['MERCH','merch seller']]){const s=q(ty);if(s)stand(s.pos[0],HC,s.pos[1],s.yaw,{role,talk:true,sh:ty==='BAR'?'#2d2d30':'#bf5700',pt:'#2d2d30'})}
  const sx=(S.stands||[]).filter(s=>s.ty==='CONCESSIONS');if(sx[3])stand(sx[3].pos[0]+1.2,HC,sx[3].pos[1],sx[3].yaw,{role:'concession worker',talk:true,sh:'#bf5700'});
  const ws=(S.stands||[]).find(s=>s.ty==='WATER');if(ws)stand(ws.pos[0]-.5,HC,ws.pos[1]-1.5,ws.yaw+PI,{role:'fan at the ATM',talk:true})}
 stand(-76,HC+MZ,-30.6,PI,{role:'club host',talk:true,sh:'#14233a'});stand(-79,HC+MZ,-35,0,{role:'club guest',talk:true});stand(-80.2,HC+MZ,-36.2,1,{role:'club guest',talk:true});
 /* concourse walkers loop the whole ring */
 for(let i=0;i<7;i++){const k=KT+2.6+(i%3)*.9,dir=i%2?1:-1,sp2=1.1+R()*.6,u0=R()*TAU;const p=pers({role:['fan','student','fan','vendor','student','family','fan'][i],talk:i<5});p.f=(p,dt,t)=>{p.u=(p.u===undefined?u0:p.u)+dir*sp2*dt/55;let th=p.u;const q=P(th,k),q2=P(th+dir*.01,k);p.x=q[0];p.z=q[1];p.y=HC;p.yaw=Math.atan2(q2[0]-q[0],-(q2[1]-q[1]));p.ph+=dt*sp2*3.2;const s=Math.sin(p.ph);p.sw=s*.8;p.A=-s*.7;p.B=s*.7;if(p.x<-58&&ab(p.z)<27)p.y=HC;if(p.x<-58&&ab(p.z)<27){/* lobby: keep clear of the glass wall */const lim=(p.x<-60)?1:0}}}
 /* court: photographer, scorer, coach, band, cheer, players */
 stand(-19,0,8.6,-PI/2.4,{role:'photographer',talk:true,sh:'#2d2d30',bb:true});stand(-1.5,0,10.6,PI,{role:'scorekeeper',talk:true,sh:'#15233f',bb:true});stand(8.8,0,9.0,PI,{role:'coach',talk:true,sh:'#bf5700',bb:true});
 for(let i=0;i<5;i++){const p=pers({x:-11+i*.9,y:0,z:10.8,yaw:PI,sit:1,sh:'#bf5700',bb:true,role:'bench player',talk:i===2})}
 for(let i=0;i<4;i++)pers({x:-3+i*2,y:0,z:-12.8,yaw:0,sit:1,sh:'#2d2d30',bb:true,f:(p,dt,t)=>{p.A=.9+Math.sin(t*2+p.ph)*.1;p.B=.9}});
 {const S0=S.bb||(S.bb=[]);const cz=P(TH(3)+PH,5.2);for(let i=0;i<6;i++){const a=P(TH(3)+PH+(i-2.5)*.016,5.6),y=fyL(5.6);const p=pers({x:a[0],y:y-.0,z:a[1],yaw:Math.atan2(-a[0],a[1]),role:i%2?'drummer':'band member',talk:i<3,sh:'#f4f1ea',pt:'#bf5700',bb:false});p.f=(p,dt,t)=>{p.A=1.2+Math.sin(t*9+p.ph)*.5;p.B=1.2+Math.sin(t*9+p.ph+PI)*.5;p.hop=Math.abs(Math.sin(t*4.5+p.ph))*.03*(1+S.noise*3)}}
  for(let i=0;i<5;i++){const a=P(TH(3)+PH+(i-2)*.018,5.6);cyl(G,a[0]+Math.sin(0)*0,fyL(5.6)+.8,a[1],.25,.25,.1,col('#bf5700'),10)}
  for(let i=0;i<6;i++){const p=pers({x:19+i*1.1,y:0,z:9.6,yaw:-PI/2.5,role:'cheerleader',talk:i<2,sh:i%2?'#f4f1ea':'#bf5700',pt:'#bf5700',bb:true});p.f=(p,dt,t)=>{const k=Math.sin(t*3.2+p.ph*.3);p.A=2.7+k*.3;p.B=2.7-k*.3;p.hop=Math.max(0,Math.sin(t*3.2+i))*.18}}}
 const pl=[];for(let i=0;i<8;i++){const h=i<4?0:1,p=pers({x:(h?1:-1)*(5+R()*5),y:0,z:(R()-.5)*8,yaw:0,sh:i%2?'#f4f1ea':'#bf5700',pt:i%2?'#bf5700':'#f4f1ea',role:'player',talk:i%4===0,bb:true});p.h=h;p.tx=p.x;p.tz=p.z;p.wait=R()*2;pl.push(p)}
 S.pl8=pl;S.balls=[0,1].map(h=>({h,ph:'dr',t:0,hold:pl[h*4],sx:0,sz:0,ok:true,m:null}));
 /* fans: instanced torsos and heads in the lower bowl, flat busts in the upper deck */
 const fans=[],busts=[];{const FR=rng(5);
  for(let s=0;s<NS;s++){const t0=TH(s)+AH[s],t1=TH(s+1)-AH[(s+1)%NS];
   for(let r=0;r<RR;r++){const k=(r+.42)*DEP,y=Y0+r*RISE,L=hyp(...[P(t1,k)[0]-P(t0,k)[0],P(t1,k)[1]-P(t0,k)[1]])*1.06,n=Math.floor(L/.56),corral=(s===5||s===6)&&r>=3&&r<22;
    for(let i=0;i<n;i++){const th=t0+(t1-t0)*(i+.5)/n,pr=corral?.9:(s%4===0?.34:.26)*(r<3?.6:1);if(FR()>pr)continue;if(s===8&&r<6&&ab(th-Math.PI)<.07)continue;if(s===12&&r>=22)continue;if(s===8&&r<6)continue;const q=P(th,k);fans.push({x:q[0],z:q[1],y,yaw:Math.atan2(-q[0],q[1]),st:corral&&FR()<.85,c:corral?(FR()<.7?'#bf5700':'#f4f1ea'):pick(FANC),h:FR()<.7?pick(SKN):pick(HRN),ph:FR()*TAU,a:0})}}}
  for(let s=0;s<NS;s++){if(CURT.includes(s))continue;const t0=TH(s)+AH[s],t1=TH(s+1)-AH[(s+1)%NS];for(let r=0;r<UR;r++){const k=UK0+(r+.42)*UDEP,y=UY0+r*URISE,L=hyp(P(t1,k)[0]-P(t0,k)[0],P(t1,k)[1]-P(t0,k)[1])*1.06,n=Math.floor(L/.56);for(let i=0;i<n;i++){if(FR()>.42)continue;const th=t0+(t1-t0)*(i+.5)/n,q=P(th,k);busts.push({x:q[0],z:q[1],y,yaw:Math.atan2(-q[0],q[1]),c:pick(FANC)})}}}
  const CAP=2400;if(fans.length>CAP){for(let i=fans.length-1;i>0;i--){const j=FR()*(i+1)|0;[fans[i],fans[j]]=[fans[j],fans[i]]}fans.length=CAP}}
 S.fans=fans;
 {const tg=new Geo();bx(tg,0,-.25,0,.44,.5,.26,'#ffffff');const mt=new T.MeshBasicMaterial({vertexColors:true}),hm=new T.MeshBasicMaterial({vertexColors:true});const n=fans.length;
  const tor=new T.InstancedMesh(tg.build(),mt,Math.max(1,n)),head=new T.InstancedMesh(new T.IcosahedronGeometry(.13,1),new T.MeshBasicMaterial(),Math.max(1,n)),m4=new T.Matrix4(),cc=new T.Color(),sc3=new T.Vector3(1,1,1),q=new T.Quaternion(),ax=new T.Vector3(0,1,0),pos=new T.Vector3();
  const base=new Float32Array(n*2);fans.forEach((f,i)=>{q.setFromAxisAngle(ax,-f.yaw);sc3.set(1,f.st?2.1:1,1);pos.set(f.x,f.y+(f.st?1.02:.72),f.z);m4.compose(pos,q,sc3);tor.setMatrixAt(i,m4);tor.setColorAt(i,cc.set(f.c));sc3.set(1,1,1);pos.set(f.x,f.y+(f.st?1.76:1.12),f.z);m4.compose(pos,q,sc3);head.setMatrixAt(i,m4);head.setColorAt(i,cc.set(f.h));base[i*2]=f.y+(f.st?1.02:.72);base[i*2+1]=f.y+(f.st?1.76:1.12)});
  tor.instanceMatrix.setUsage(T.DynamicDrawUsage);head.instanceMatrix.setUsage(T.DynamicDrawUsage);tor.frustumCulled=false;head.frustumCulled=false;S.fTor=tor;S.fHead=head;S.fBase=base;world.add(tor,head);
  const bt=canvas(64,80,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();g.ellipse(32,22,14,16,0,0,TAU);g.fill();g.fillStyle='#d4d4d4';g.beginPath();g.moveTo(4,80);g.quadraticCurveTo(6,40,32,40);g.quadraticCurveTo(58,40,60,80);g.fill()});
  const bn=busts.length,bm=new T.InstancedMesh(new T.PlaneGeometry(.55,.68),new T.MeshBasicMaterial({map:bt,alphaTest:.5,side:T.DoubleSide}),Math.max(1,bn));busts.forEach((b,i)=>{q.setFromAxisAngle(ax,-b.yaw+PI);pos.set(b.x,b.y+.8,b.z);sc3.set(1,1,1);m4.compose(pos,q,sc3);bm.setMatrixAt(i,m4);bm.setColorAt(i,cc.set(b.c))});bm.frustumCulled=false;world.add(bm);S.bust=bm}
 /* person meshes */
 {const n=PP.length,M4=new T.Matrix4(),mkI=(geo,cnt)=>{const m=new T.InstancedMesh(geo,new T.MeshBasicMaterial(),cnt);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;world.add(m);return m};
  const bg=(w,h,d,y)=>new T.BoxGeometry(w,h,d).translate(0,y,0);
  S.pT=mkI(bg(.42,.62,.22,1.15),n);S.pH=mkI(new T.IcosahedronGeometry(.125,1).translate(0,1.62,0),n);S.pR=mkI(bg(.25,.1,.26,1.72),n);S.pL=mkI(bg(.15,.84,.17,-.42),n*2);S.pA=mkI(bg(.12,.6,.12,-.3),n*2);
  const cc=new T.Color();PP.forEach((p,i)=>{S.pT.setColorAt(i,cc.set(p.sh));S.pH.setColorAt(i,cc.set(p.sk));S.pR.setColorAt(i,cc.set(p.hr));S.pL.setColorAt(i*2,cc.set(p.pt));S.pL.setColorAt(i*2+1,cc.set(p.pt));S.pA.setColorAt(i*2,cc.set(p.sk));S.pA.setColorAt(i*2+1,cc.set(p.sk))});
  S.ball=new T.Mesh(new T.SphereGeometry(.12,8,6),new T.MeshBasicMaterial({color:'#d2691e'}));S.ball.visible=false;world.add(S.ball);S.balls.forEach(b=>{b.m=new T.Mesh(S.ball.geometry,S.ball.material);world.add(b.m)})}
 /* concert beams */
 {const cg=new T.ConeGeometry(.9,14,8,1,true).translate(0,-7,0),bm=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.16,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}),n=14,im=new T.InstancedMesh(cg,bm,n),cc=new T.Color();for(let i=0;i<n;i++)im.setColorAt(i,cc.setHSL(i/n,.9,.6));im.frustumCulled=false;S.beams=im;S.stage.add(im)}
 S.stage.visible=false;S.chBb.visible=true;
 /* sign atlas */
 {const m=atlasMesh(S.pl);if(m)world.add(m)}
 S.segsCache={};
 for(const k in TX)delete TX[k];
 return S}
/* ================= runtime ================= */
const M4=new T.Matrix4(),L4=new T.Matrix4(),Z4=new T.Matrix4().makeScale(0,0,0),QQ=new T.Quaternion(),AX=new T.Vector3(0,1,0),V3=new T.Vector3(),V1=new T.Vector3(1,1,1);
const inRamp=(x,z)=>z>RZ0&&z<RZ1&&x>RX1-.01&&x<RX0+.01;
const inTun=(x,z)=>S.tun&&x<-30.2&&x>S.tun.x0-.4&&z>S.tun.z0-.3&&z<S.tun.z1+.3;
const fy=(x,z)=>{if(S.seat)return S.seat.y;if(S.lv===2)return SY;if(inRamp(x,z))return HC+MZ*clamp((RX0-x)/(RX0-RX1),0,1);if(S.lv===1)return HC+MZ;if(inTun(x,z))return 0;
 const k=kOf(x,z);if(k<=-1.2)return 0;if(k<0)return Y0*(k+1.2)/1.2;if(k<KT){if(k>22*DEP&&secOf(thOf(x,z,k))===12){const th=thOf(x,z,k),a=TH(12)+AH[12]+.03,b=TH(13)-AH[13]-.03;let u=th;while(u<a-PI)u+=TAU;while(u>a+PI)u-=TAU;if(u>a&&u<b)return HC}return Y0+k/DEP*RISE}return HC};
const ceilAt=(x,z,y)=>{if(S.seat)return ROOF-.3;if(S.lv===2)return SY+SHT;if(S.lv===1)return z<-28?HC+MZ+3.4:HC+vh(clamp((x-XG(z))/(XR(z)-XG(z)),0,1));if(inTun(x,z))return 3.0;if(ab(z)<28&&x<XR(z)&&x>XG(z)-.5)return HC+vh(clamp((x-XG(z))/(XR(z)-XG(z)),0,1));return kOf(x,z)<KT?ROOF-.3:HCW};
const getSegs=()=>{if(S.lv===2)return S.suiteSegs;const k=S.lv+'|'+S.mode+'|'+(S.dc.open<.5?1:0)+'|'+(S.dl.open<.5?1:0);let L=S.segsCache[k];if(!L){if(S.lv===1)L=S.sg1.concat(S.dl.open<.5?[[-77.6,-28,-74.4,-28]]:[]);else L=S.sg0.concat(S.mode==='bb'?S.sgBb:S.sgCo,S.dc.open<.5?[S.clubDoor.seg]:[]);S.segsCache[k]=L}return L};
const setSegs=()=>{if(ins&&S)ins.segs=getSegs()};
const place=(x,z,yaw,lv)=>{S.lv=lv||0;S.seat=null;me.x=x;me.z=z;me.v=0;me.y=0;me.vy=0;me.air=false;if(yaw!==undefined)me.yaw=camYaw=yaw;S.H=fy(x,z);S.world.position.y=-S.H;S.sitOff=0;setSegs()};
const faceCourt=(x,z)=>Math.atan2(-x,z);
const face=(p,x,z)=>{p.yaw=Math.atan2(x-p.x,-(z-p.z))};
const setMode=(m)=>{S.mode=m;const bb=m==='bb';S.courtMesh.visible=bb;S.coFloor.visible=!bb;S.bbProps.visible=bb;S.stage.visible=!bb;S.chBb.visible=bb;S.chCo.visible=!bb;for(const p of S.PP)if(p.bb)p.hide=!bb;S.noise=0;S.segsCache={};
 if(!bb&&(me.x>14||(S.lv===0&&me.y<1&&kOf(me.x,me.z)<-.5&&me.x>-26)))place(-28,0,PI/2*0+PI/2);setSegs();ACT=null;toast(bb?'Basketball setup. Maple court, two hoops, courtside seats.':'Concert setup. End stage, LED wall, moving lights and floor seats. No haze, just lights.',5);drawSB();drawLow();drawLED();chime([392,523])};
const bump=()=>{const o=S.noise;S.noise=Math.min(1.05,S.noise+.14);S.noiseShow=3.5;blip(260+S.noise*260,.07);if(o<.5&&S.noise>=.5)chime([392,523]);if(o<.9&&S.noise>=.9){chime([523,659,784]);toast('The crowd is on its feet.',2.2)}};
/* seat views */
const seatAt=(s,upper,row,label)=>{const t0=TH(s)+AH[s],t1=TH(s+1)-AH[(s+1)%NS],th=(t0+t1)/2+(t1-t0)*.08,k=upper?UK0+(row+.42)*UDEP:(row+.42)*DEP,p=P(th,k),y=upper?UY0+row*URISE:Y0+row*RISE;
 const out=upper?{x:P(TH(s),KT+2.4)[0],z:P(TH(s),KT+2.4)[1],y:HC}:(()=>{const q=P(TH(s),k);return{x:q[0],z:q[1],y}})();
 S.lv=0;S.sitT=0;S.seat={x:p[0],z:p[1],y,out,label};me.x=p[0];me.z=p[1];me.v=0;me.y=0;me.vy=0;me.yaw=camYaw=faceCourt(p[0],p[1]);S.H=y;S.sitOff=.34;S.world.position.y=-(y-.34);setSegs();toast(label+'. Walk to stand up. Press E to make some noise.',4.5)};
const courtside=(side)=>{const q=side==='n'?[-3,-11.6]:side==='w'?[-17.6,2]:[17.6,-2];const yaw=side==='n'?PI:side==='w'?-PI/2:PI/2;place(q[0],q[1],faceCourt(q[0],q[1]));S.sitT=0;S.seat={x:q[0],z:q[1],y:0,out:{x:q[0]*.8,z:q[1]*.8,y:0},label:'Courtside'};S.sitOff=.34;S.world.position.y=.34;toast('Courtside. Close enough to hear the shoes squeak. Walk to stand up.',4)};
const standUp=()=>{const o=S.seat&&S.seat.out;S.seat=null;S.sitOff=0;if(o)place(o.x,o.z,me.yaw,0)};
const suiteAt=(i)=>{const su=S.suites[i],NSU=su.nsu,tb0=i/NSU*TAU,tb1=(i+1)/NSU*TAU,c=[P(tb0,KT+.75),P(tb1,KT+.75),P(tb1,KT+5.9),P(tb0,KT+5.9)],L=[];polySeg(L,c,true);S.suiteSegs=L;S.suiteN=su.n;S.seat=null;const q=P(su.th,KT+2.6);place(q[0],q[1],faceCourt(q[0],q[1]),2);toast('Suite '+su.n+'. Warm lights, a very big window. Press E to step back out.',5)};
const leaveSuite=()=>{const j=Math.round((S.suites[S.suiteN-201].th-TH(0))/(2*PH))%NS,q=P(TH((j+NS)%NS),KT+1.6);place(q[0],q[1],faceCourt(q[0],q[1])+PI,0)};
const terrace=()=>{const q=S.terr;place(q[0],q[1],faceCourt(q[0],q[1]),0);toast('Club terrace. High tables over the lower bowl.',4)};
const menu=()=>{mode='card';release();const b=(t,f)=>[t,()=>{mode='play';f()}];
 const secM=(up)=>{mode='card';release();const L=[];for(let s=0;s<NS;s++){if(up&&CURT.includes(s))continue;L.push(b((up?'Upper deck ':'Section ')+(up?secNum(s)+100:secNum(s)),()=>seatAt(s,up,up?6:11,(up?'Upper deck ':'Section ')+(up?secNum(s)+100:secNum(s)))))}L.push(b('Back',menu));sheet(`<h2>${up?'Upper deck':'Lower bowl'}</h2><p>${up?'Dark curtains close off the ends for basketball.':'Pick any section. 101 is behind the west basket.'}</p>`,L)};
 const suM=()=>{mode='card';release();const L=[2,7,12,17,22,27,32,37].map(i=>b('Suite '+(201+i),()=>suiteAt(i)));L.push(b('Back',menu));sheet('<h2>Suites</h2><p>About forty suites ring the arena between the lower bowl and the upper deck.</p>',L)};
 const L=[b('Walk onto the court',()=>{place(-5.5,0,PI/2,0)}),b('Courtside, north',()=>courtside('n')),b('Courtside, behind the west basket',()=>courtside('w')),b('Lower bowl: pick a section',()=>secM(false)),b('The Corral, student section',()=>seatAt(5,false,12,'The Corral')),b('Club terrace',terrace),b('A suite',suM),b('Upper deck: pick a section',()=>secM(true)),b(S.mode==='bb'?'Switch to concert setup':'Switch to basketball setup',()=>setMode(S.mode==='bb'?'co':'bb')),b('Never mind',()=>{})];
 sheet('<h2>Moody Center</h2><p>Choose a view. About 10,700 seats for basketball and more for shows.</p>',L)};
/* shooting minigame */
const startShoot=(sp)=>{ACT={k:'shoot',sp,hp:S.hoops[sp.hp],shots:0,made:0,ph:'ready',t:0,fl:0,tt:0};toast('Five shots. Press E, then E again when the marker is in the green.',3.6)};
const shootPress=()=>{const a=ACT;if(!a||a.fl>0)return;if(a.ph==='ready'){a.ph='meter';a.tt=0;return}
 if(a.ph==='meter'){const m=Math.sin(a.tt*3.4),q=1-ab(m),d=hyp(a.hp.x-me.x,a.hp.z-me.z);a.ok=Math.random()<clamp(.1+.85*Math.pow(q,1.6)-d*.012,.05,.93);a.ph='ready';a.fl=1;a.p0=[me.x,me.z];a.shots++;face0(a.hp);blip(240,.05)}};
const face0=(h)=>{me.yaw=camYaw=Math.atan2(h.x-me.x,-(h.z-me.z))};
const meterStr=(t)=>{const m=Math.sin(t*3.4),p=Math.round((m+1)/2*14);let s='';for(let i=0;i<15;i++)s+=i===p?'|':(i>=5&&i<=9?'=':'-');return '['+s+']'};
/* ---- per-frame ---- */
const poseMe=(dt)=>{if(S.seat){me.L.rotation.x=me.R.rotation.x=1.4;me.A.rotation.x=me.B.rotation.x=.9+Math.sin(S.t*8)*S.noise*1.4;me.g.position.y=-.45+S.sitOff*0;me.g.position.y=me.y-.0}};
function updPersons(dt,t){const PP=S.PP,n=PP.length;
 for(const p of S.pl8){p.wait-=dt;const d=hyp(p.tx-p.x,p.tz-p.z);if(d<.4&&p.wait<0){p.tx=(p.h?1:-1)*(2+Math.random()*11);p.tz=(Math.random()-.5)*12;p.wait=.3+Math.random()*1.8}const v=d>.4?(S.balls[p.h].hold===p?3.2:4.4):0;if(d>.4){p.x+=(p.tx-p.x)/d*v*dt;p.z+=(p.tz-p.z)/d*v*dt;face(p,p.tx,p.tz)}p.ph+=v*dt*2.4;const s=Math.sin(p.ph)*(v?1:0);p.sw=s*.9;p.A=-s*.7;p.B=s*.7;p.hop=Math.abs(s)*.05}
 for(const b of S.balls){const hp=S.hoops[b.h],h=b.hold,m=b.m;b.t+=dt;m.visible=S.mode==='bb';if(b.ph==='dr'){m.position.set(h.x+Math.sin(h.yaw)*.4,.5+Math.abs(Math.sin(b.t*7))*.55,h.z-Math.cos(h.yaw)*.4);h.A=1.2;if(b.t>2.6){b.ph='sh';b.t=0;b.sx=m.position.x;b.sz=m.position.z;b.ok=Math.random()<.55;face(h,hp.x,hp.z);h.tx=h.x;h.tz=h.z}}
  else if(b.ph==='sh'){const k=Math.min(1,b.t/1.1),d=hyp(hp.x-b.sx,hp.z-b.sz);m.position.set(b.sx+(hp.x-b.sx)*k,1.9+(hp.y-1.9)*k+Math.sin(k*PI)*(1.5+d*.1),b.sz+(hp.z-b.sz)*k);h.A=h.B=2.7;if(k>=1){b.ph='fl';b.t=0}}
  else if(b.ph==='fl'){const k=Math.min(1,b.t/.7);m.position.set(hp.x+(b.ok?0:(b.h?.5:-.5)*k*-1),hp.y-(hp.y-.12)*k*k,hp.z+(b.ok?0:.5*k));if(k>=1){b.ph='pa';b.t=0;b.from=[m.position.x,m.position.z];const o=S.pl8.filter(q=>q.h===b.h&&q!==h);b.to=o[Math.random()*o.length|0]||h}}
  else{const k=Math.min(1,b.t/.7);m.position.set(b.from[0]+(b.to.x-b.from[0])*k,.4+Math.sin(k*PI)*.5,b.from[1]+(b.to.z-b.from[1])*k);if(k>=1){b.hold=b.to;b.ph='dr';b.t=0}}}
 for(let i=0;i<n;i++){const p=PP[i];if(p.f)p.f(p,dt,t);const si=i*2;if(p.hide){for(const m of[S.pT,S.pH,S.pR])m.setMatrixAt(i,Z4);S.pL.setMatrixAt(si,Z4);S.pL.setMatrixAt(si+1,Z4);S.pA.setMatrixAt(si,Z4);S.pA.setMatrixAt(si+1,Z4);continue}
  const y=p.y+(p.hop||0)-(p.sit?.45:0);M4.makeRotationY(-p.yaw).setPosition(p.x,y,p.z);S.pT.setMatrixAt(i,M4);S.pH.setMatrixAt(i,M4);S.pR.setMatrixAt(i,M4);
  for(let sd=0;sd<2;sd++){const sx=sd?.1:-.1;L4.makeRotationX(p.sit?1.45:(sd?-p.sw:p.sw));L4.setPosition(sx,.84,0);L4.premultiply(M4);S.pL.setMatrixAt(si+sd,L4);L4.makeRotationX(sd?p.B:p.A);L4.setPosition(sd?.27:-.27,1.42,0);L4.premultiply(M4);S.pA.setMatrixAt(si+sd,L4)}}
 for(const m of[S.pT,S.pH,S.pR,S.pL,S.pA])m.instanceMatrix.needsUpdate=true}
function updCrowd(dt,t){const f=S.fans,A=.012+S.noise*.1,a1=S.fTor.instanceMatrix.array,a2=S.fHead.instanceMatrix.array,b=S.fBase;for(let i=0;i<f.length;i++){const q=f[i],w=Math.sin(t*(2+(q.ph%1.3))+q.ph),bob=w*(q.st?(.04+A*2.2):(.006+A*.25));a1[i*16+13]=b[i*2]+bob;a2[i*16+13]=b[i*2+1]+bob*1.1}S.fTor.instanceMatrix.needsUpdate=true;S.fHead.instanceMatrix.needsUpdate=true}
function tick(){if(!S||!ins||ins.scene!==S.scene)return null;const now=performance.now()/1000,dt=Math.min(.1,S.last?now-S.last:.016);S.last=now;S.t+=dt;const t=S.t;
 /* escalator level switch */
 if(!S.seat&&S.lv<2){if(inRamp(me.x,me.z)){const u=clamp((RX0-me.x)/(RX0-RX1),0,1);if(S.lv===0&&u>.96){S.lv=1;setSegs()}else if(S.lv===1&&u<.04){S.lv=0;setSegs()}}else if(S.lv===1&&!((me.x>-80.4&&me.x<-72.1&&me.z>-28.1&&me.z<-11.6)||(me.x>-85.4&&me.x<-67.6&&me.z>-43.4&&me.z<-27.6))){S.lv=0;setSegs()}}
 /* doors */
 {const cd=S.clubDoor,near=S.lv===0&&!S.seat&&hyp(me.x-cd.m[0],me.z-cd.m[1])<5.4&&kOf(me.x,me.z)>KT-3.6,dn=S.lv===1&&hyp(me.x+76,me.z+28)<4.8;const o0=S.dc.open>.5,o1=S.dl.open>.5;S.dc.open+=((near?1:0)-S.dc.open)*Math.min(1,dt*3);S.dl.open+=((dn?1:0)-S.dl.open)*Math.min(1,dt*3);
  const ux=(cd.b[0]-cd.a[0])/cd.len,uz=(cd.b[1]-cd.a[1])/cd.len,sl=cd.len/2*.94*S.dc.open;S.dc.a.position.set((cd.a[0]+cd.m[0])/2-ux*sl,HC+1.675,(cd.a[1]+cd.m[1])/2-uz*sl);S.dc.b.position.set((cd.b[0]+cd.m[0])/2+ux*sl,HC+1.675,(cd.b[1]+cd.m[1])/2+uz*sl);S.dl.m.position.x=-76+3.1*S.dl.open;
  if((S.dc.open>.5)!==o0||(S.dl.open>.5)!==o1)setSegs()}
 /* floor, ceiling, camera clamp */
 if(S.seat){S.sitT+=dt;if(S.sitT>.7&&me.v>1.2){standUp()}else{me.x=S.seat.x;me.z=S.seat.z}}
 const target=fy(me.x,me.z);S.H+=(target-S.H)*Math.min(1,dt*(S.seat?6:13));if(ab(S.H-target)<.01)S.H=target;S.world.position.y=-(S.H-(S.sitOff||0));ins.hi=Math.max(2.6,ceilAt(me.x,me.z)-S.H);ins.n=1;
 poseMe(dt);
 /* game, screens, crowd */
 {const g=S.game;g.ev+=dt;if(g.ev>=1){g.ev-=1;g.clock=g.clock>0?g.clock-1:1200;g.shot=g.shot>0?g.shot-1:30;if(g.clock%7===0){if(Math.random()<.5)g.h+=Math.random()<.3?3:2;else g.v+=Math.random()<.3?3:2}if(g.clock===0){g.half=g.half===1?2:1}}}
 S.noise=Math.max(0,S.noise-dt*.17);S.noiseShow=Math.max(0,S.noiseShow-dt);S.drawT=(S.drawT||0)-dt;if(S.drawT<=0){S.drawT=.16;drawSB();drawLow();drawLED()}
 S.ribbonTex.offset.x=(t*.04)%1;
 updPersons(dt,t);S.crowdT=(S.crowdT||0)+1;if(S.crowdT%2===0)updCrowd(dt,t);
 if(S.mode==='co'){const hx=[18.8,23.8,27.8],n=14;for(let i=0;i<n;i++){M4.makeRotationZ(Math.sin(t*.8+i)*.7);L4.makeRotationX(Math.cos(t*.7+i*1.3)*.55);M4.multiply(L4);M4.setPosition(hx[i%3],11.5,-10+(i%5)*5);S.beams.setMatrixAt(i,M4)}S.beams.instanceMatrix.needsUpdate=true}
 /* ball in the shooting game, bubbles */
 const a=ACT;if(a){if(S.mode!=='bb'||hyp(me.x-a.sp.x,me.z-a.sp.z)>a.sp.r+2.5||S.lv!==0){const msg=a.shots?`${a.made} of ${a.shots}. ${a.made*2>=a.shots?'Dangerous.':'The rim is also a person.'}`:null;ACT=null;S.ball.visible=false;if(msg)toast(msg,2.8)}
  else{a.tt+=dt;if(a.ph==='meter'){a.mt=(a.mt||0)-dt;if(a.mt<=0){a.mt=.12;toast(meterStr(a.tt),.3)}}
   if(a.fl>0){a.fl-=dt;const k=1-Math.max(0,a.fl),hp=a.hp,x=a.p0[0]+(hp.x-a.p0[0])*k,z=a.p0[1]+(hp.z-a.p0[1])*k,d=hyp(hp.x-a.p0[0],hp.z-a.p0[1]);S.ball.visible=true;S.ball.position.set(x,1.9+(hp.y-1.9)*k+Math.sin(k*PI)*(1.6+d*.12),z);me.A.rotation.x=me.B.rotation.x=2.7;
    if(a.fl<=0){S.ball.visible=false;if(a.ok){a.made++;chime([523,659]);toast('Swish. '+a.made+' of '+a.shots,1.6)}else toast('Off the rim. '+a.made+' of '+a.shots,1.6);if(a.shots>=5){toast(`${a.made} of 5. ${a.made>=3?'Pickup captain energy.':'Free throws are just practice for patience.'}`,3.2);ACT=null}}}}}
 chatTick(dt);
 return prompt()}
function chatTick(dt){S.ch-=dt;for(const q of GBB){q.t-=dt;if(q.n){if(q.t<0){q.b.s.visible=false;q.n.mute=6;q.n=null}else{q.b.s.position.set(q.n.x,q.n.y-S.H+2.45+(q.n.sit?-.4:0),q.n.z);fitB(q.b)}}}
 if(S.ch>0||S.seat)return;S.ch=3+Math.random()*2;const q=GBB.find(q=>!q.n);if(!q)return;const c=S.PP.filter(p=>p.talk&&!p.hide&&!(p.mute>0)&&!GBB.some(g=>g.n===p)).map(p=>[hyp(p.x-me.x,p.z-me.z),p]).filter(a=>a[0]<13&&a[0]>.8&&ab(p0(a[1])-S.H)<4.5).sort((a,b)=>a[0]-b[0]).slice(0,4);if(!c.length)return;const n=pick(c)[1];q.n=n;q.t=3.8;q.b.s.visible=true;write(q.b,deal('moody'));for(const x of S.PP)if(x.mute>0)x.mute-=2}
const p0=p=>p.y;
function prompt(){
 if(S.seat)return['E  Make some noise  (walk to stand up)',bump];
 if(S.lv===2)return['E  Step out of the suite',leaveSuite];
 if(ACT&&ACT.k==='shoot'){if(ACT.fl>0)return null;return ACT.ph==='meter'?['E  Release now',shootPress]:[`E  Shoot  (${ACT.made}/${ACT.shots})`,shootPress]}
 if(S.lv===0&&me.x<XG(0)+3.6&&ab(me.z)<5)return['E  Go outside',()=>{ACT=null;leave()}];
 if(S.lv===1&&hyp(me.x+70.4,me.z+35)<2.4)return['E  Take the club elevator to the terrace',terrace];
 if(S.lv===0&&inTun(me.x,me.z)&&me.x<S.tun.x0+2.4)return['E  Walk out the tunnel to the lobby',()=>{place(-62,6,-PI/2,0);toast('You walk out through the service corridor into the lobby.',3.2)}];
 if(S.lv===0&&S.H<1.4){for(const sp of S.spots){if(sp.bb&&S.mode!=='bb')continue;if(sp.k==='tog'&&hyp(sp.x-me.x,sp.z-me.z)<sp.r)return['E  '+(S.mode==='bb'?'Switch to concert setup':'Switch to basketball setup'),()=>setMode(S.mode==='bb'?'co':'bb')];
   if(sp.k==='noise'&&hyp(sp.x-me.x,sp.z-me.z)<sp.r)return['E  Make some noise',bump];if(sp.k==='shoot'&&hyp(sp.x-me.x,sp.z-me.z)<sp.r)return['E  '+sp.lab,()=>startShoot(sp)]}}
 let near=null,nd=2.7;for(const p of S.PP)if(p.talk&&!p.hide){const d=hyp(p.x-me.x,p.z-me.z);if(d<nd&&ab(p.y-S.H)<2.4){nd=d;near=p}}
 if(near)return['E  Talk to the '+near.role,()=>{const l=deal('moody');toast(near.role+': '+l,5)}];
 if(S.lv===0&&me.x<-55&&S.H>HC-.6)return['E  Go down to the court',()=>{place(-5.5,0,PI/2,0);toast('You are on the court. Walk anywhere, or press E to shoot.',3)}];
 if(S.lv===0){const k=kOf(me.x,me.z);let nearP=false;for(const q of S.portals)if(hyp(q.p[0]-me.x,q.p[1]-me.z)<3.2)nearP=true;if((k>.5&&k<KT+.2)||nearP||(S.terr&&hyp(S.terr[0]-me.x,S.terr[1]-me.z)<6&&S.H>HC-.5))return['E  Choose a seat or a view',menu]}
 return null}
/* ---- enter ---- */
function enter(){if(typeof T==='undefined'||!T.Scene||!targets.MOODY)return false;
 try{build()}catch(e){console.warn('Moody build failed',e);S=null;return false}
 const sc=S.scene,keep=ins?ins.out:{x:me.x,z:me.z,yaw:me.yaw,y:me.y};if(ins)dispose();hideBubbles();st.fly=false;speedUi();
 GBB=[0,1].map(i=>({b:bubble(i?'#2f5fa8':'#bf5700'),n:null,t:0}));for(const q of GBB){q.b.s.removeFromParent();sc.add(q.b.s);q.b.s.visible=false}
 sc.add(me.g);ACT=null;
 ins={k:'MOODY',b:{name:'Moody Center'},f:{},list:[1],out:keep,want:null,n:1,len:120,segs:getSegs(),cells:[],hi:6,tick,scene:sc};
 st.ride=0;me.sc.visible=false;$('mini').hidden=true;me.x=XG(0)+2.4;me.z=0;me.y=0;me.vy=0;me.v=0;me.yaw=camYaw=PI/2;me.air=false;S.H=HC;S.world.position.y=-HC;
 drawSB();drawLow();drawLED();toast('Moody Center. Basketball about 10,700, shows about 15,000. Walk the concourse, take any aisle down to the court, or press E to go straight there.',4.5);return true}
return{enter,P,kOf,fy,ceilAt,getSegs,build:()=>S,tick,setMode,get S(){return S},ent:{HC,KT,KO,A0,B0,secOf,thOf,secNum}}
})();
CUSTOM_IN.MOODY=()=>{const ok=MOODY.enter();if(ok===false)return enterGym('MOODY');return true};
{const _ga=gymAct,_eg=enterGym;
 gymAct=function(){const r=_ga();if(r&&/Moody/.test(r[0]))return[r[0],()=>CUSTOM_IN.MOODY()];return r};
 enterGym=function(k){if(k==='MOODY')return CUSTOM_IN.MOODY();return _eg(k)}}
}
