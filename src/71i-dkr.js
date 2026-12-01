/* ---------- 71i: DKR interior (Darrell K Royal Texas Memorial Stadium). Runs after 71b2-moody.js.
   Hook: wraps gymAct so the gate prompt offers 'Go inside DKR' (a Concourse / Field sheet) and registers CUSTOM_IN.DKR. No other file is edited.
   One scene and one `world` group that slides vertically with the floor height (me.y stays 0), like 71b2-moody.js.
   Local frame: origin = field centre, x east, z SOUTH. Field 48.8 x 109.7 m (53.3 x 120 yd) plus end zones, long axis N-S. West = Longhorn sideline, north = horseshoe + Hall of Fame, south = end zone building + video board.
   Levels: 0 field + lower bowl, 1 lower concourse / lobbies / Hall of Fame, 2 suites + press box + club + upper deck, 4 team level (tunnel, locker room), 5 south end zone suites.
   Sources and doubts: data-prep/dkr-interior.md ---------- */
{
const DKRI=(()=>{
const PI=Math.PI,hyp=Math.hypot,ab=Math.abs,sg=Math.sign;
LN.dkr=`Welcome to Darrell K Royal Texas Memorial Stadium. Please keep your hands inside the horns.|About a hundred thousand people fit in here. Right now it feels like all of them are in the nacho line.|The north end is a horseshoe and the south end is a very big video board. Pick a side.|Hook 'em! Fingers up, thumb in, no questions.|Sections count up around the lower bowl. I still ask an usher every single time.|The aisles are steep. Your calves just got a free scholarship.|Burnt orange is not a color, it is a lifestyle.|The band starts early so you can find your seat by following the drums.|Look up at the board. It is the size of a small neighborhood.|I got here three hours early. My snacks were gone in two.|Halftime is when everyone gets the same idea about the restroom.|The Hall of Fame is at the north end. Go see the Heisman cases, they are very shiny.|Two Heisman winners, four national titles, one very patient groundskeeper.|The tunnel is where the team walks out. I get goosebumps and I am not even playing.|The field is one hundred twenty yards counting the end zones. My step counter agrees.|Cold lemonade here, hot pretzels there, a ticket in my pocket. That is a good day.|Alumni tip: arrive early, sing the song, stay for the fourth quarter.|I met my best friend in line for a pretzel. We still argue about the mustard.|The suites are tiny living rooms with a huge window and very comfortable couches.|The press box is up there. Those folks are typing very fast about everything.|Please keep the aisles clear. Dancing is allowed only in designated dancing areas, which is everywhere.|Visitors say the stadium is quiet. They find out about the roar later.|For night games the whole bowl glows like a lantern.|Make some noise! Press E in your seat. The crowd is listening.|The cannon is for touchdowns. Cover your ears and your snacks.|The wave starts in the student section. It always starts there, no matter who claims it.|Bevo is the big guy in the corner. Do not wave anything red. Do not wave anything.|Concourse tip: the ramps are steeper than they look. Bring your good shoes.|The locker room has a glowing wall of orange lockers. I would like to rent one for my lunch.|If you wear blue today you are brave, and we respect that.|Show your ticket at the gate. Show your smile at the snack stand.|The students stand the whole game. Sitting is for people who like peace.|That is the south end zone. The seats look right down at the goal line.|Yes, the upper deck is high. Yes, the view is worth it. No, I will not carry your cooler.|The first game here was in 1924, in a much smaller bowl. Today it is a very big bowl.|Hot dogs, popcorn, cold water. Cash, card, or a really nice compliment.|The national title years are on the fascia up there. Read them out loud.|When the team runs out, the whole place lifts off the ground. Try it from the tunnel.|Please stay behind the railing. The people on the field do not need help from you or me.|My grandparents sat in these same rows. The seats are bigger now and so are the stories.|Every section has a portal and every portal has a number. Follow the numbers.`.split('|');
const CK={},col=h=>typeof h!=='string'?h:CK[h]||(CK[h]=C(h)),mul=(c,f)=>({r:Math.min(1,c.r*f),g:Math.min(1,c.g*f),b:Math.min(1,c.b*f)});
const rng=(seed=7)=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const Qd=(G,a,b,c,d,cc,u0=0,u1=0,v0=0,v1=0)=>G.quad(a,b,c,d,UP,cc,u0,u1,v0,v1);
/* box with shading, optional rotation about Y */
const bx=(G,x,y,z,w,h,d,c,r=0,bt=false)=>{c=col(c);const c0=Math.cos(r),s0=Math.sin(r),W=w/2,D=d/2,Pt=(u,v,q)=>[x+u*c0-q*s0,y+v,z+u*s0+q*c0],q=[[-W,-D],[W,-D],[W,D],[-W,D]];
 for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];Qd(G,Pt(a[0],0,a[1]),Pt(a[0],h,a[1]),Pt(b[0],h,b[1]),Pt(b[0],0,b[1]),mul(c,i%2?.8:.9))}
 Qd(G,Pt(-W,h,-D),Pt(-W,h,D),Pt(W,h,D),Pt(W,h,-D),c);if(bt)Qd(G,Pt(-W,0,-D),Pt(W,0,-D),Pt(W,0,D),Pt(-W,0,D),mul(c,.7))};
const dsh=(a,b)=>.8+.2*ab(Math.cos(Math.atan2(b[1]-a[1],b[0]-a[0])-.7));
const wallQ=(G,a,b,y0,y1,c,k=1,u=null)=>{const cc=mul(col(c),dsh(a,b)*k);if(u)Qd(G,[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],cc,u[0],u[1],u[2],u[3]);else Qd(G,[a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],cc)};
const flatQ=(G,a,b,c,d,y,cc,u)=>{if(u)Qd(G,[a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],[d[0],y,d[1]],cc,u[0],u[1],u[2],u[3]);else Qd(G,[a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],[d[0],y,d[1]],cc)};
/* axis rects: floor/ceiling (up faces +Y; ceiling is double-sided material anyway) and wall boxes in plan */
const fl=(G,x0,z0,x1,z1,y,c,u)=>flatQ(G,[x0,z0],[x1,z0],[x1,z1],[x0,z1],y,col(c),u);
const wl=(G,x0,z0,x1,z1,y0,y1,c)=>wallQ(G,[x0,z0],[x1,z1],y0,y1,c);
const sgm=(L,a,b)=>L.push([a[0],a[1],b[0],b[1]]);
const polySeg=(L,pts,close)=>{for(let i=0;i<pts.length-(close?0:1);i++)sgm(L,pts[i],pts[(i+1)%pts.length])};
const rectSeg=(L,x0,z0,x1,z1)=>polySeg(L,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],true);
const lineSeg=(L,x0,z0,x1,z1)=>L.push([x0,z0,x1,z1]);
/* a collidable, drawn wall with optional door gaps along x (horizontal) or z (vertical): gaps = [[a,b],...] in the running coordinate */
const wallH=(G,L,x0,x1,z,y0,y1,c,gaps=[])=>{let a=x0;for(const g of[...gaps.slice().sort((p,q)=>p[0]-q[0]),[x1,x1]]){if(g[0]>a+.01){wl(G,a,z,g[0],z,y0,y1,c);L&&lineSeg(L,a,z,g[0],z)}a=Math.max(a,g[1])}};
const wallV=(G,L,z0,z1,x,y0,y1,c,gaps=[])=>{let a=z0;for(const g of[...gaps.slice().sort((p,q)=>p[0]-q[0]),[z1,z1]]){if(g[0]>a+.01){wl(G,x,a,x,g[0],y0,y1,c);L&&lineSeg(L,x,a,x,g[0])}a=Math.max(a,g[1])}};
const SHN=['#bf5700','#f4f1ea','#2f5fa8','#3f6138','#d9a520','#6b2c4f','#2d2d30','#c9302c','#4a8f8c'],SKN=['#f0c8a4','#d9a27c','#b57b52','#8a5a3a','#5f3d28'],HRN=['#2b1b12','#4a2f1c','#6b4423','#a9793f','#151112','#8c3f1f'],PTN=['#2d2d30','#2d3f5e','#3b3b42','#6b6f73','#1f3b2c'];
const FANC=['#bf5700','#bf5700','#bf5700','#e0701f','#f4f1ea','#f4f1ea','#2b2b2e','#d8c7a8','#8a3d00'];
const OR='#bf5700',OR2='#d4690f',CRM='#e9e1cf',CON='#a9a69e',DK='#2b3036';
/* ---- textures ---- */
const TX={};const tex=(k,f)=>TX[k]||(TX[k]=f());
const rep=t=>{t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const FNT='"Public Sans",Arial,sans-serif';
const paintHorns=(g,cx,cy,s,fill)=>{/* the shared original steer emblem (12f-steer.js); falls back to two crescents */if(typeof drawSteer==='function'){g.save();g.translate(cx,cy-.1*s);g.scale(s*.8,-s*.8);drawSteer(g,fill,false,false);g.restore();return}g.fillStyle=fill;for(const d of[-1,1]){g.beginPath();g.moveTo(cx+d*.12*s,cy+.1*s);g.bezierCurveTo(cx+d*.5*s,cy+.22*s,cx+d*.95*s,cy+.02*s,cx+d*1.05*s,cy-.5*s);g.bezierCurveTo(cx+d*.84*s,cy-.12*s,cx+d*.5*s,cy-.02*s,cx+d*.1*s,cy-.04*s);g.closePath();g.fill()}};
const seatTex=()=>tex('seat',()=>rep(canvas(64,104,(g,w,h)=>{g.clearRect(0,0,w,h);const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#fff');q.addColorStop(1,'#cfcfcf');g.fillStyle=q;g.beginPath();g.roundRect(6,6,52,64,9);g.fill();g.fillStyle='#e4e4e4';g.beginPath();g.roundRect(5,70,54,24,6);g.fill();g.fillStyle='rgba(0,0,0,.35)';g.fillRect(5,69,54,2);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,98,64,6)})));
const benchTex=()=>tex('bench',()=>rep(canvas(64,64,(g,w,h)=>{g.fillStyle='#c9ccd0';g.fillRect(0,0,w,h);g.fillStyle='#e8eaec';g.fillRect(0,4,w,14);g.fillStyle='#9aa0a6';g.fillRect(0,20,w,3);g.fillStyle='#b4b8bd';g.fillRect(0,34,w,14);g.fillStyle='#868b91';g.fillRect(0,50,w,3);for(let x=0;x<w;x+=16){g.fillStyle='rgba(60,60,60,.3)';g.fillRect(x,0,1,h)}})));
const concTex=()=>tex('conc',()=>rep(canvas(128,128,(g,w,h)=>{g.fillStyle='#aaa8a0';g.fillRect(0,0,w,h);for(let i=0;i<160;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'60,60,60'},.06)`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*14,2+Math.random()*14)}g.strokeStyle='rgba(60,58,54,.5)';g.lineWidth=2;g.strokeRect(0,0,w,h)})));
const lockTex=()=>tex('lock',()=>rep(canvas(64,128,(g,w,h)=>{g.fillStyle='#3a1a05';g.fillRect(0,0,w,h);g.fillStyle='#e0701f';g.fillRect(3,3,w-6,h-6);const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(255,230,160,.5)');q.addColorStop(1,'rgba(255,230,160,0)');g.fillStyle=q;g.fillRect(3,3,w-6,h-6);g.fillStyle='rgba(0,0,0,.45)';for(let i=0;i<5;i++)g.fillRect(14,10+i*4,36,2);g.fillStyle='#2b1406';g.fillRect(w-12,h*.5,5,12)})));
const hornPat=()=>tex('hornpat',()=>rep(canvas(128,128,(g,w,h)=>{g.fillStyle='#1c1d21';g.fillRect(0,0,w,h);for(const[x,y]of[[32,32],[96,96]])paintHorns(g,x,y,26,'#bf5700');g.strokeStyle='rgba(255,255,255,.08)';g.strokeRect(0,0,w,h)})));
/* field + aprons: 62 x 122 m canvas, top = north. end zones lettered TEXAS (north) and LONGHORNS (south), original plain lettering */
const fieldTex=()=>tex('field',()=>canvas(512,1024,(g,W,H)=>{const sx=W/62,sy=H/122,X=x=>(x+31)*sx,Z=z=>(z+61)*sy;g.fillStyle='#276026';g.fillRect(0,0,W,H);
 for(let i=0;i<24;i++){g.fillStyle=i%2?'#2f6c2d':'#2a6429';g.fillRect(X(-24.4),Z(-54.86+i*4.572),48.8*sx,4.572*sy)}
 g.fillStyle='#bf5700';g.fillRect(X(-24.4),Z(-54.86),48.8*sx,9.14*sy);g.fillRect(X(-24.4),Z(45.72),48.8*sx,9.14*sy);
 g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(X(-24.4),Z(-54.86),48.8*sx,109.72*sy);
 for(let i=0;i<=20;i++){const z=-45.72+i*4.572,big=i%2===0;g.lineWidth=big?2:1;g.beginPath();g.moveTo(X(-24.4),Z(z));g.lineTo(X(24.4),Z(z));g.stroke()}
 g.lineWidth=1;for(let i=0;i<100;i++){const z=-45.72+i*.9144;for(const x of[-9.3,-8.7,8.7,9.3]){g.beginPath();g.moveTo(X(x),Z(z));g.lineTo(X(x+(x<0?.5:-.5)),Z(z));g.stroke()}for(const x of[-24.4,24.4]){g.beginPath();g.moveTo(X(x),Z(z));g.lineTo(X(x+(x<0?.9:-.9)),Z(z));g.stroke()}}
 g.fillStyle='rgba(255,255,255,.88)';g.textAlign='center';g.textBaseline='middle';g.font=`800 ${3.2*sx}px ${FNT}`;
 for(let i=1;i<10;i++){const z=-45.72+i*9.144,n=i<=5?i*10:(10-i)*10;for(const x of[-17.8,17.8]){g.save();g.translate(X(x),Z(z));g.rotate(x<0?PI/2:-PI/2);g.fillText(String(n),0,0);g.restore()}}
 g.fillStyle='#fff';for(const[t,z,fl_]of[['TEXAS',-50.3,1],['LONGHORNS',50.3,-1]]){g.save();g.translate(X(0),Z(z));if(fl_<0)g.rotate(PI);g.font=`900 ${4.6*sx}px ${FNT}`;const k=Math.min(1,44*sx/g.measureText(t).width);g.scale(k,1);g.fillText(t,0,0);g.restore()}
 g.save();g.translate(X(0),Z(0));g.rotate(PI/2);{const k=22*sx/2.5;g.scale(k,-k);if(typeof drawSteer==='function')drawSteer(g,'#bf5700','#ffffff','#ffffff',.035);else{g.restore();g.save();g.translate(X(0),Z(0));g.fillStyle='#bf5700';g.beginPath();g.arc(0,0,5.2*sx,0,TAU);g.fill()}}g.restore();
 g.fillStyle='#8a8d91';g.fillRect(0,0,W,Z(-57.5));g.fillRect(0,Z(57.5),W,H);g.fillStyle='#1e4f1e';g.fillRect(0,Z(-57.5),W,Z(-54.86)-Z(-57.5));g.fillRect(0,Z(54.86),W,Z(57.5)-Z(54.86));
 g.fillStyle='#6f7479';g.fillRect(0,0,X(-28),H);g.fillRect(X(28),0,W,H);g.fillStyle='#1e4f1e';g.fillRect(X(-28),0,X(-24.4)-X(-28),H);g.fillRect(X(24.4),0,X(28)-X(24.4),H);
 g.fillStyle='#bf5700';g.fillRect(X(-24.4)-5,Z(-45.72)-1,5,2);g.fillStyle='#fff';g.font=`700 ${1.7*sx}px ${FNT}`;g.save();g.translate(X(-27),Z(0));g.rotate(-PI/2);g.fillText('TEXAS LONGHORNS',0,0);g.restore();g.save();g.translate(X(27),Z(0));g.rotate(PI/2);g.fillText('TEXAS LONGHORNS',0,0);g.restore()}));
/* ---- atlas of sign plates and murals: one texture, one mesh (FrontSide, readable from the front only; paired plates for both sides) ---- */
const plate=(text,bg,fg,x,y,z,nx,nz,w,h)=>{S.pl.push({key:'t|'+text+'|'+bg+'|'+fg+'|'+Math.round(w/h*2),pw:clamp(Math.round(64*w/h),96,768),ph:64,draw:(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=fg;g.globalAlpha=.45;g.lineWidth=3;g.strokeRect(4,4,W-8,H-8);g.globalAlpha=1;g.fillStyle=fg;g.font='800 40px '+FNT;g.textAlign='center';g.textBaseline='middle';const k=Math.min(1,(W-22)/Math.max(1,g.measureText(text).width));g.save();g.translate(W/2,H/2+2);g.scale(k,1);g.fillText(text,0,0);g.restore()},x,y,z,nx,nz,w,h})};
const plate2=(text,bg,fg,x,y,z,nx,nz,w,h)=>{plate(text,bg,fg,x+nx*.02,y,z+nz*.02,nx,nz,w,h);plate(text,bg,fg,x-nx*.02,y,z-nz*.02,-nx,-nz,w,h)};
const art=(key,pw,ph,draw,x,y,z,nx,nz,w,h)=>S.pl.push({key,pw,ph,draw,x,y,z,nx,nz,w,h});
/* a multi-line text card: title + lines */
const wrapFit=(g,txt,x,y,w,h,fnt,maxPx,fill)=>{let px=Math.round(maxPx),lines=[String(txt)];for(;px>=14;px-=2){g.font=fnt.replace('#',px);const out=[];let cur='';for(const wd of String(txt).split(' ')){const t=cur?cur+' '+wd:wd;if(g.measureText(t).width>w&&cur){out.push(cur);cur=wd}else cur=t}out.push(cur);lines=out;if(out.length*px*1.18<=h)break}g.fillStyle=fill;g.textAlign='center';g.textBaseline='middle';const lh=px*1.18,y0=y+h/2-lines.length*lh/2+lh/2;lines.forEach((t,i)=>g.fillText(t,x+w/2,y0+i*lh))};
const card=(title,lines,x,y,z,nx,nz,w,h,bg='#17120e',fg='#f4f1ea',ac='#d9b24c')=>art('c|'+title+'|'+lines.join('|'),512,Math.max(64,Math.round(512*h/w)),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=ac;g.lineWidth=5;g.strokeRect(8,8,W-16,H-16);const th=H*(lines.length?.3:1);wrapFit(g,title,20,10,W-40,th-6,'800 #px '+FNT,H*.2,ac);if(lines.length)wrapFit(g,lines.join('. '),24,th+4,W-48,H-th-20,'600 #px '+FNT,H*.14,fg)},x,y,z,nx,nz,w,h);
const artFlat=(key,pw,ph,draw,x,y,z,w,d,down)=>S.pl.push({key,pw,ph,draw,flat:{x,y,z,w,d,down}});
const packAtlas=(list)=>{const U=new Map();for(const p of list)if(!U.has(p.key))U.set(p.key,p);const items=[...U.values()],W=touch?2048:4096;let sc=1,lay;
 for(let it=0;it<8;it++){let x=0,y=0,rh=0;lay=[];for(const p of items){const w=Math.max(16,Math.round(p.pw*sc)),h=Math.max(16,Math.round(p.ph*sc));if(x+w>W){x=0;y+=rh;rh=0}lay.push({p,x,y,w,h});x+=w;rh=Math.max(rh,h)}const H=y+rh;if(H<=W||it===7)break;sc*=.85}
 const Hn=Math.max(64,...lay.map(l=>l.y+l.h)),Hh=Math.pow(2,Math.ceil(Math.log2(Hn))),uv={};
 const t=canvas(W,Hh,(g)=>{g.fillStyle='#222';g.fillRect(0,0,W,Hh);for(const l of lay){g.save();g.translate(l.x,l.y);g.beginPath();g.rect(0,0,l.w,l.h);g.clip();g.scale(l.w/l.p.pw,l.h/l.p.ph);try{l.p.draw(g,l.p.pw,l.p.ph)}catch(e){}g.restore();uv[l.p.key]=[(l.x+1)/W,(l.x+l.w-1)/W,1-(l.y+l.h-1)/Hh,1-(l.y+1)/Hh]}});
 return{t,uv,H:Hh}};
const atlasMesh=(list)=>{if(!list.length)return null;const{t,uv}=packAtlas(list),G=new Geo();for(const p of list){const u=uv[p.key];if(p.flat){const f=p.flat,x0=f.x-f.w/2,x1=f.x+f.w/2,z0=f.z-f.d/2,z1=f.z+f.d/2,n=[0,f.down?-1:1,0];if(f.down){G.tri([x0,f.y,z0],[x1,f.y,z0],[x1,f.y,z1],n,WH,[u[0],u[3]],[u[1],u[3]],[u[1],u[2]]);G.tri([x0,f.y,z0],[x1,f.y,z1],[x0,f.y,z1],n,WH,[u[0],u[3]],[u[1],u[2]],[u[0],u[2]])}else{G.tri([x0,f.y,z1],[x1,f.y,z1],[x1,f.y,z0],n,WH,[u[0],u[2]],[u[1],u[2]],[u[1],u[3]]);G.tri([x0,f.y,z1],[x1,f.y,z0],[x0,f.y,z0],n,WH,[u[0],u[2]],[u[1],u[3]],[u[0],u[3]])}continue}const rx=p.nz,rz=-p.nx,px=p.x+p.nx*.03,pz=p.z+p.nz*.03,y0=p.y-p.h/2,y1=p.y+p.h/2,Lx=px-rx*p.w/2,Lz=pz-rz*p.w/2,Rx=px+rx*p.w/2,Rz=pz+rz*p.w/2,n=[p.nx,0,p.nz];G.tri([Lx,y0,Lz],[Rx,y0,Rz],[Rx,y1,Rz],n,WH,[u[0],u[2]],[u[1],u[2]],[u[1],u[3]]);G.tri([Lx,y0,Lz],[Rx,y1,Rz],[Lx,y1,Lz],n,WH,[u[0],u[2]],[u[1],u[3]],[u[0],u[3]])}
 return new T.Mesh(G.build(),new T.MeshBasicMaterial({map:t,side:T.FrontSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))};
const softTex=()=>canvas(64,64,(g,w)=>{const r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.55,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,w)});
/* live canvases */
const live=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return{c,g:c.getContext('2d'),t}};
const fmtClock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
/* ================= plan: a U-shaped ring around the apron (west straight, north semicircle, east straight), south end zone structure closes it ================= */
const AX=31,AZ=61,RC=31,CZ=AZ-RC,VS=59,SWL=VS+CZ,ARC=PI*RC,SL=SWL*2+ARC;
const rs=s=>{if(s<=SWL)return[-AX,VS-s,-1,0];if(s<=SWL+ARC){const a=PI+(s-SWL)/RC;return[Math.cos(a)*RC,-CZ+Math.sin(a)*RC,Math.cos(a),Math.sin(a)]}return[AX,-CZ+(s-SWL-ARC),1,0]};
const RP=(s,d)=>{const q=rs(s);return[q[0]+q[2]*d,q[1]+q[3]*d]};
const inArc=s=>s>SWL&&s<SWL+ARC,sf=(s,d)=>inArc(s)?RC/(RC+d):1;
const ringOf=(x,z)=>{if(z>=-CZ){return x<0?{s:VS-z,d:-x-AX}:{s:SWL+ARC+(z+CZ),d:x-AX}}let a=Math.atan2(z+CZ,x);if(a<0)a+=2*PI;return{s:SWL+(a-PI)*RC,d:hyp(x,z+CZ)-RC}};
/* profile: lower bowl rows, concourse band, suite band, upper deck */
const D0=2.2,NRL=36,DEPL=.944,RISL=.297,Y0L=1.8,DLT=D0+NRL*DEPL,YLT=Y0L+NRL*RISL,LCY=12.5,CEIL1=16.2,SLY=17,CEIL2=20.4,DC0=36.6,DC1=47.2,DS0=37.2,DS1=42.8,DC2=46.4,DU0=52,NRU=28,DEPU=.93,RISU=.589,YU0=21,DUT=DU0+NRU*DEPU,YUT=YU0+NRU*RISU;
const f0=d=>d<1.2?0:d<D0?Y0L*(d-1.2)/(D0-1.2):d<DLT?Y0L+(d-D0)*RISL/DEPL:YLT;
const f2=d=>d<DC2?SLY:d<DU0?SLY+(YU0-SLY)*(d-DC2)/(DU0-DC2):d<DUT?YU0+(d-DU0)*RISU/DEPU:YUT;
const bounds=(a,b,c)=>{const r=[];for(let i=0;i<a;i++)r.push(SWL*i/a);for(let i=0;i<b;i++)r.push(SWL+ARC*i/b);for(let i=0;i<c;i++)r.push(SWL+ARC+SWL*i/c);r.push(SL);return r};
const LB=bounds(8,16,8),UB=bounds(9,14,9),upNum=i=>i<9?101+i:i<23?110+(i-9):124+(i-23);
const SEZ=[-32.2,32.2],SX=(SEZ[1]-SEZ[0])/7;/* south end zone lower stand: sections 33-39 over x -31.4..31.4, rows run in +z */
const TUNX=[-12.8,-5.6],TUNZ=70;
/* south geometry: concourse band z 97.6..108.4, suites band, board behind */
const SC0=AZ+DC0,SC1=AZ+DC1,SS0=AZ+DS0,SS1=AZ+DS1;
const kind0=(x,z)=>{/* which plan zone: 'S' south stand, 'R' ring */return(z>AZ+.4&&ab(x)<AX+.4)?'S':'R'};
/* Numbered ramps in the round towers. Tower centers and radii are surveyed
   (DKR_RAMP_TOWERS). The levels each ramp serves come from the UT Athletics
   information card. Pitch, turn count and the links to this simplified bowl
   are modeled. */
const fieldEast=FIELD[0].map((p,i)=>(p-FIELD[3][i])/hyp(FIELD[0][0]-FIELD[3][0],FIELD[0][1]-FIELD[3][1]));
const dkrLocal=(x,z)=>[(x-FC[0])*fieldEast[0]+(z-FC[1])*fieldEast[1],-(x-FC[0])*fieldEast[1]+(z-FC[1])*fieldEast[0]];
const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a));
const rampBore=1.65,dockAngle=.42,rampEnd=.46,upperTurns=6;
const SE_DOOR=[SL-6.6,SL-1.8],SE_UPPER=[SL-9,SL-4.5];
const makeRamp=(spec)=>{
 const tower=DKR_RAMP_TOWERS[spec.tower],[cx,cz]=dkrLocal(tower.x,tower.z),edge=tower.r-.22,ring=ringOf(cx,cz);
 const inward=Math.atan2(-CZ-cz,-cx),half=edge*Math.sin(dockAngle);
 /* width of the opening a straight dock needs where it meets the ring at distance d */
 const door=d=>{if(spec.corner)return SE_DOOR;const h=Math.asin(half/(RC+d))*RC;return[ring.s-h,ring.s+h]};
 const ringEnd=(d)=>{const[a,b]=door(d);return[RP(a,d-.08),RP(b,d-.08)]};
 const ends=spec.corner?[
  [[AX+DC1-.08,cz-half],[AX+DC1-.08,cz+half]],
  ringEnd(DC2),
  [RP(SL-.05,DUT+.8),RP(SL-.05,DUT+4.6)],
 ]:[ringEnd(DC1),ringEnd(DC2),ringEnd(DUT+.3)];
 const ramp={...spec,cx,cz,edge,ring,door,stops:[]};
 const heads=ends.map(([a,b])=>spec.corner?Math.atan2((a[1]+b[1])/2-cz,(a[0]+b[0])/2-cx):inward);
 ramp.base=heads[0];
 ramp.point=(a,r)=>[cx+r*Math.cos(a+ramp.base),cz+r*Math.sin(a+ramp.base)];
 ramp.angleOf=(x,z)=>Math.atan2(z-cz,x-cx)-ramp.base;
 const turns=[0,1,1+upperTurns],ys=[LCY,SLY,YUT],lvs=[1,2,10];
 spec.levels.forEach((level,i)=>{
  let off=wrapAngle(heads[i]-ramp.base);if(off<-.01)off+=TAU;
  const angle=TAU*turns[i]+(i?off:0),m=ramp.point(angle+dockAngle,edge),n=ramp.point(angle-dockAngle,edge);
  let[l,r]=ends[i];if(hyp(l[0]-m[0],l[1]-m[1])+hyp(r[0]-n[0],r[1]-n[1])>hyp(r[0]-m[0],r[1]-m[1])+hyp(l[0]-n[0],l[1]-n[1]))[l,r]=[r,l];
  ramp.stops.push({lv:lvs[i],y:ys[i],angle,level,name:spec.names[i],l,r,m,n,walls:[[...l,...m],[...r,...n]]});
 });
 ramp.top=ramp.stops.at(-1).angle;
 ramp.near=a=>a<0?ramp.stops[0]:a>ramp.top?ramp.stops.at(-1):ramp.stops.find(q=>ab(a-q.angle)<dockAngle+.015);
 ramp.y=a=>{const q=ramp.near(a);if(q)return q.y;if(a<=0)return LCY;if(a>=ramp.top)return YUT;
  const i=a<ramp.stops[1].angle?0:1,lo=ramp.stops[i],hi=ramp.stops[i+1];
  return lerp(lo.y,hi.y,clamp((a-lo.angle-dockAngle)/(hi.angle-lo.angle-2*dockAngle),0,1))};
 /* the Level 6 and 7 link: from the corridor edge to just inside the tower */
 const b=ramp.stops[1],cross=(p,q,x,z)=>(q[0]-p[0])*(z-p[1])-(q[1]-p[1])*(x-p[0]),poly=[b.l,b.m,b.n,b.r];
 ramp.onLink=(x,z)=>{let pos=0,neg=0;for(let i=0;i<4;i++){const c=cross(poly[i],poly[(i+1)%4],x,z);if(c>.05)pos++;else if(c<-.05)neg++}return!(pos&&neg)||hyp(x-cx,z-cz)<edge+.3};
 return ramp};
const DKR_RAMPS=[
 {id:1,tower:0,key:'NW',levels:['1','6','10'],names:['North concourse','Terrace Club concourse','Upper deck concourse']},
 {id:2,tower:2,key:'SB',levels:['1','6','10'],names:['North concourse','North Level 6','Upper deck concourse']},
 {id:3,tower:3,levels:['1','6 and 7','10'],names:['Northeast concourse','East side club levels','Upper deck concourse']},
 {id:4,tower:4,corner:true,levels:['1','7','10'],names:['Southeast lobby','East side Level 7','Upper deck concourse']},
].map(makeRamp);
const rampDoors=d=>DKR_RAMPS.filter(r=>!r.corner).map(r=>r.door(d));
const linkDoors=d=>DKR_RAMPS.map(r=>r.door(d));
const upperDoors=[...rampDoors(DUT+.3),SE_UPPER].sort((a,b)=>a[0]-b[0]);
const between=(doors)=>{const out=[];let a=0;for(const[p,q]of doors.slice().sort((x,y)=>x[0]-y[0])){if(p>a)out.push([a,p]);a=Math.max(a,q)}if(a<SL)out.push([a,SL]);return out};

/* shared state */
let S=null,ACT=null,GBB=null;
const nz2=(x,z)=>{const r=ringOf(x,z);return r};
/* ramps (rect, axis 'z' or 'x', from/to coordinate, y from/to) */
const RMP={A:{x0:-77.4,x1:-73.8,z0:59.5,z1:80,ya:LCY,yb:SLY,ax:'z',rev:1},A2:{x0:73.8,x1:77.4,z0:59.5,z1:80,ya:LCY,yb:SLY,ax:'z',rev:1},D:{x0:-56,x1:-50,z0:66,z1:92,ya:LCY,yb:0,ax:'z',rev:0}};
const rampY=(r,x,z)=>{const u=clamp((r.ax==='z'?(r.rev?(r.z1-z):(z-r.z0)):(x-r.x0))/((r.ax==='z'?r.z1-r.z0:r.x1-r.x0)),0,1);return r.ya+(r.yb-r.ya)*u};
const rampU=(r,z)=>clamp(r.rev?(r.z1-z)/(r.z1-r.z0):(z-r.z0)/(r.z1-r.z0),0,1);
const inR=(r,x,z)=>x>r.x0-.01&&x<r.x1+.01&&z>r.z0-.01&&z<r.z1+.01;
/* ================= build helpers ================= */
const NEWZ=()=>({G:new Geo(),GS:new Geo(),GB:new Geo(),GF:new Geo(),GG:new Geo(),GR:new Geo(),GL:new Geo(),GK:new Geo(),GH:new Geo(),GC:new Geo(),sg:{0:[],1:[],2:[],4:[],5:[],10:[]},fans:[],busts:[],PP:[],spots:[],cards:[],bld:{}});
const seatCol=(kind,i,r)=>{if(kind==='L'){const sec=i+1;if(sec<=8)return r<22?'#c9600c':'#4a4d54';if(sec>=25)return(sec>=27&&sec<=30)?'#c9600c':(r<10?'#c9600c':'#4a4d54');if(sec>=13&&sec<=19)return r>=26?'#d4690f':(r%12<9?'#c9600c':'#4a4d54');return(sec+Math.floor(r/9))%3===0?'#c9600c':'#4a4d54'}if(kind==='S')return(i+Math.floor(r/8))%2?'#c9600c':'#4a4d54';return null};
const rail=(G,pa,pb,y0,y1,c)=>{c=col(c);Qd(G,[pa[0],y0+.92,pa[1]],[pa[0],y0+1.03,pa[1]],[pb[0],y1+1.03,pb[1]],[pb[0],y1+.92,pb[1]],c);Qd(G,[pa[0],y0+.5,pa[1]],[pa[0],y0+.56,pa[1]],[pb[0],y1+.56,pb[1]],[pb[0],y1+.5,pb[1]],mul(c,.8))};
/* one stand of rows along a path: B = section bounds, kind L/U, number fn */
function standRows(Z,o){const R=o.R,PF=o.pf||RP,SFF=o.sf||sf,IAA=o.ia||inArc;for(let i=0;i<o.B.length-1;i++){const s0=o.B[i],s1=o.B[i+1];
 for(let r=0;r<o.n;r++){const da=o.d0+r*o.dep,db=da+o.dep,y=o.y0+r*o.rise,yp=r?y-o.rise:o.yf,dm=da+o.dep/2,hw=.75*SFF((s0+s1)/2,dm),sa=s0+(i?hw:.15),sb=s1-(i<o.B.length-2?hw:.15),len=(sb-sa)*(IAA((s0+s1)/2)?(RC+dm)/RC:1),nj=Math.max(1,Math.round(len/5)),bc=o.col(i,r),bench=!bc;if(o.skip&&o.skip(i,r))continue;
  for(let j=0;j<nj;j++){const ta=sa+(sb-sa)*j/nj,tb=sa+(sb-sa)*(j+1)/nj,a=PF(ta,da),b=PF(tb,da),a2=PF(ta,db),b2=PF(tb,db);
   flatQ(Z.G,a,a2,b2,b,y,mul(col(CON),r%2?.93:1));wallQ(Z.G,a,b,yp,y,'#7e7b74');
   const c0=PF(ta,db-.1),c1=PF(tb,db-.1),L=hyp(c1[0]-c0[0],c1[1]-c0[1]);
   if(bench)Qd(Z.GB,[c0[0],y+.05,c0[1]],[a2[0],y+.42,a2[1]],[b2[0],y+.42,b2[1]],[c1[0],y+.05,c1[1]],mul(col('#ffffff'),1-.05*((r+j)%2)),0,Math.max(1,Math.round(L/1.4)),0,1);
   else Qd(Z.GS,[c0[0],y,c0[1]],[a2[0],y+.9,a2[1]],[b2[0],y+.9,b2[1]],[c1[0],y,c1[1]],mul(col(bc),1+.04*((r+j)%2)),0,Math.max(1,Math.round(L/.55)),0,1);
   if(o.fan&&R()<o.fan(i,r)){const n=Math.max(1,Math.floor(L/.58));for(let q=0;q<n;q++){if(R()>o.fp(i,r))continue;const u=(q+.5)/n,p=PF(ta+(tb-ta)*u,db-.45),yw=Math.atan2(PF(ta+(tb-ta)*u,db-.4)[0]-PF(ta+(tb-ta)*u,db-.5)[0],-(PF(ta+(tb-ta)*u,db-.4)[1]-PF(ta+(tb-ta)*u,db-.5)[1]));Z.fans.push({x:p[0],y,z:p[1],yaw:yw+PI,sec:o.num(i),r,up:o.up,c:pick(FANC),h:R()<.7?pick(SKN):pick(HRN),ph:R()*TAU,i,s:ta+(tb-ta)*u})}}}}
 /* aisle at the section end: stairs + one rail on each side */
 if(i<o.B.length-2){const s=s1,hw=.75*SFF(s,(o.d0+o.n*o.dep/2));for(let r=0;r<o.n;r++){const da=o.d0+r*o.dep,db=da+o.dep,y=o.y0+r*o.rise,yp=r?y-o.rise:o.yf,h=.75*SFF(s,da);
   const a=PF(s-h,da),b=PF(s+h,da),m0=PF(s-h,(da+db)/2),m1=PF(s+h,(da+db)/2),a2=PF(s-h,db),b2=PF(s+h,db),ym=y-o.rise/2,cc=col('#c8c4ba');
   flatQ(Z.G,a,m0,m1,b,ym,mul(cc,r%2?.92:1));wallQ(Z.G,a,b,yp,ym,'#8d8a82');flatQ(Z.G,m0,a2,b2,m1,y,mul(cc,r%2?1:.92));wallQ(Z.G,m0,m1,ym,y,'#8d8a82');
   rail(Z.G,a,a2,y,y,'#d8d4cb');rail(Z.G,b,b2,y,y,'#d8d4cb')}}}}
/* ================= step: bowls, front walls, portals ================= */
const ringStep=(s0,s1,dm,cb,w=3.4)=>{for(let s=s0;s<s1-1e-6;){const t=Math.min(s1,s+w*sf(s,dm));cb(s,t);s=t}};
const aisleGaps=(B,d,hw)=>{const g=[];for(let k=1;k<B.length-1;k++){const h=hw*sf(B[k],d);g.push([B[k]-h,B[k]+h])}return g};
const ringWall=(Z,G,d,y0,y1,c,gaps,L,s0=0,s1=SL,hdr=null)=>{let a=s0;const gs=gaps.slice().sort((p,q)=>p[0]-q[0]);gs.push([s1,s1]);for(const g of gs){if(g[0]>a+.01)ringStep(a,Math.min(g[0],s1),d,(u,v)=>{const p=RP(u,d),q=RP(v,d);wallQ(G,p,q,y0,y1,c);if(L)sgm(L,p,q)},2.6);if(hdr&&g[1]>g[0]){const p=RP(g[0],d),q=RP(g[1],d);wallQ(G,p,q,hdr[0],hdr[1],c)}a=Math.max(a,g[1])}};
const southWall=(Z,G,z,y0,y1,c,gaps,L,hdr=null)=>{let a=SEZ[0];const gs=gaps.slice().sort((p,q)=>p[0]-q[0]);gs.push([SEZ[1],SEZ[1]]);for(const g of gs){if(g[0]>a+.01){wl(G,a,z,g[0],z,y0,y1,c);if(L)lineSeg(L,a,z,g[0],z)}if(hdr&&g[1]>g[0])wl(G,g[0],z,g[1],z,hdr[0],hdr[1],c);a=Math.max(a,g[1])}};
const SB=[];for(let i=0;i<=7;i++)SB.push(SEZ[0]+i*SX);
const stepBowl=(Z,R)=>{
 const cap=T.Vector3?(typeof touch!=='undefined'&&touch?1200:2400):2400;
 /* lower ring */
 standRows(Z,{R,B:LB,n:NRL,d0:D0,dep:DEPL,y0:Y0L,rise:RISL,yf:0,col:(i,r)=>seatCol('L',i,r),num:i=>i+1,up:false,fan:()=>1,fp:(i,r)=>{const sec=i+1;if(sec>=31)return 0;if(sec>=17&&sec<=24)return .55;if(sec<=8)return .2;return .15}});
 /* upper ring: aluminum benches, a few chairback bays on the west */
 standRows(Z,{R,B:UB,n:NRU,d0:DU0,dep:DEPU,y0:YU0,rise:RISU,yf:YU0-.7,col:(i,r)=>(i>=3&&i<=5&&r<6)?'#c9600c':null,num:upNum,up:true,fan:()=>1,fp:()=>.3});
 /* south end zone lower stand, sections 33-39 */
 standRows(Z,{R,B:SB,pf:(s,d)=>[s,AZ+d],sf:()=>1,ia:()=>false,n:NRL,d0:D0,dep:DEPL,y0:Y0L,rise:RISL,yf:0,col:(i,r)=>seatCol('S',i,r),num:i=>33+i,up:false,skip:(i,r)=>i===3&&r<8,fan:()=>1,fp:(i)=>.3});
 /* upper-deck approach: 6 stair steps from the suite corridor (y 17) to the first row (y 21) around the whole ring */
 {const n=6,dd=(DU0-DC2)/n;for(let k=0;k<n;k++){const da=DC2+k*dd,db=da+dd,y=SLY+(k+1)*(YU0-SLY)/n;for(const [start,end] of between(linkDoors(da+dd/2)))ringStep(start,end,da+dd/2,(u,v)=>{const a=RP(u,da),b=RP(v,da),a2=RP(u,db),b2=RP(v,db);flatQ(Z.G,a,a2,b2,b,y,mul(col('#b7b2a6'),k%2?.94:1));wallQ(Z.G,a,b,y-(YU0-SLY)/n,y,k===n-1?OR:'#7e7b74')},3.6)}}
 /* upper deck rear wall, rail, front lip */
 ringWall(Z,Z.G,DUT+.3,YUT,YUT+3.4,'#8d8a82',upperDoors,Z.sg[2]);
 Z.sg[10].push(...Z.sg[2]);
 /* guard walls where the club-level links pass under the upper-deck steps */
 for(const ramp of DKR_RAMPS){const [a,b]=ramp.door(DC2),[c,d]=ramp.door(DU0);for(const[p,q]of[[a,c],[b,d]]){sgm(Z.sg[2],RP(p,DC2),RP(q,DU0));wallQ(Z.G,RP(p,DC2),RP(q,DU0),SLY,YU0+1.05,'#8d8a82')}sgm(Z.sg[2],RP(c,DU0),RP(d,DU0));rail(Z.G,RP(c,DU0),RP(d,DU0),YU0,YU0,'#d8d4cb')}
 ringStep(0,SL,DUT+.3,(u,v)=>{const a=RP(u,DUT+.3),b=RP(v,DUT+.3);wallQ(Z.G,a,b,YUT+3.4,YUT+3.6,OR)},4);
 /* lower front wall (padded, orange cap) and animated sideline ribbon; collision with aisle gaps */
 {const g=aisleGaps(LB,1.2,.75);ringWall(Z,Z.G,1.2,0,1.5,'#2c2f35',g,Z.sg[0]);ringStep(0,SL,1.2,(u,v)=>{const a=RP(u,1.2-.02),b=RP(v,1.2-.02);wallQ(Z.G,a,b,1.5,1.62,OR)},4);
  let uu=0;for(const gp of[[0,SL]]){ringStep(gp[0],gp[1],1.2,(u,v)=>{const a=RP(u,1.16),b=RP(v,1.16),L=hyp(b[0]-a[0],b[1]-a[1]);if(!g.some(q=>u>=q[0]-.01&&v<=q[1]+.01))Qd(Z.GR,[a[0],.35,a[1]],[a[0],1.25,a[1]],[b[0],1.25,b[1]],[b[0],.35,b[1]],WH,uu,uu+L/20,0,1);uu+=L/20},4)}
  const g2=[];for(let k=1;k<7;k++)g2.push([SB[k]-.75,SB[k]+.75]);g2.push(TUNX);for(const x of TUNX)lineSeg(Z.sg[0],x,AZ+1.2,x,AZ+3.2);southWall(Z,Z.G,AZ+1.2,0,1.5,'#2c2f35',g2,Z.sg[0]);wl(Z.G,SEZ[0],AZ+1.18,SEZ[1],AZ+1.18,1.5,1.62,OR);
  for(let x=SEZ[0];x<SEZ[1]-.1;x+=4)if(!g2.some(q=>x>=q[0]-.01&&x+4<=q[1]+.01)&&!(x+4>TUNX[0]&&x<TUNX[1]))Qd(Z.GR,[x,.35,AZ+1.16],[x,1.25,AZ+1.16],[Math.min(x+4,SEZ[1]),1.25,AZ+1.16],[Math.min(x+4,SEZ[1]),.35,AZ+1.16],WH,uu,uu+.2,0,1)}
 /* end walls of the west and east stands and the south stand flanks */
 for(const s of[0,SL]){const a=RP(s,1.2),b=RP(s,DC0);wallQ(Z.G,a,b,0,s===0?18:18,'#6f6c66');sgm(Z.sg[0],a,b)}
 for(const sx of[-1,1]){const x=sx*SEZ[1];lineSeg(Z.sg[0],x,59,x,AZ+DC0);lineSeg(Z.sg[0],x,59,x,AZ+1.2);wl(Z.G,x,59,x,AZ+DC0,0,12.5+2,'#6f6c66')}
 /* portal walls between bowl and concourse: height to 16.2, openings 2.4 m wide, 3.2 m high; lower ring and south stand */
 {const pg=aisleGaps(LB,DC0,1.2);ringWall(Z,Z.G,DC0,YLT-.1,CEIL1,'#4a4d55',pg,Z.sg[0],0,SL,[YLT+3.1,CEIL1]);
  for(let k=1;k<LB.length-1;k++){const s=LB[k],p=RP(s,DC0),n=rs(s),nn=[n[2],n[3]],a=lowNum(k-1),b=lowNum(k);plate('SECTIONS '+a+' - '+b,OR,'#ffffff',p[0]-nn[0]*.04,YLT+3.55,p[1]-nn[1]*.04,-nn[0],-nn[1],2.6,.5);plate('TO SECTIONS '+a+' - '+b,'#14233a','#ffffff',p[0]+nn[0]*.06,YLT+3.55,p[1]+nn[1]*.06,nn[0],nn[1],2.8,.5);Z.bld.portals=(Z.bld.portals||[]).concat([{k,s,p,a,b}])}
  const sg=[];for(let k=1;k<7;k++)sg.push([SB[k]-1.2,SB[k]+1.2]);southWall(Z,Z.G,AZ+DC0,YLT-.1,CEIL1,'#4a4d55',sg,Z.sg[0],[YLT+3.1,CEIL1]);
  for(let k=1;k<7;k++){const x=SB[k];plate('SECTIONS '+(32+k)+' - '+(33+k),OR,'#ffffff',x,YLT+3.55,AZ+DC0-.04,0,-1,2.6,.5);plate('TO SECTIONS '+(32+k)+' - '+(33+k),'#14233a','#ffffff',x,YLT+3.55,AZ+DC0+.06,0,1,2.8,.5);Z.bld.portals.push({k:100+k,s:null,p:[x,AZ+DC0],a:32+k,b:33+k})}}
 /* a cross-aisle at the top of the lower bowl */
 Z.fansCap=cap};
const lowNum=i=>i+1;
/* ================= step: lower concourse (lv 1), gates, stands, lobbies, ramps ================= */
const GW6=6;/* gate opening width */
/* ring positions follow the 2026 stadium map, scaled on the field corners. Gates whose
   mapped spot falls outside the modeled ring sit at its nearest end. */
const GSR=[{n:'Gate 2B',k:'G2B',s:3.2},{n:'Gate 3',k:'G3',s:19.5},{n:'Gate 4',k:'G4',s:37.5},{n:'Gate 5',k:'W',s:68.6},{n:'Gate 6',k:'G6',s:85},{n:'Gate 7',k:'G7',s:99.5},
 {n:'Hall of Fame',k:'N',s:SWL+ARC/2},{n:'Gate 27',k:'G27',s:178.9},{n:'Gate 28',k:'E',s:217},{n:'Gate 29',k:'G29',s:241.6},{n:'Gate 30',k:'G30',s:256.3},{n:'Gate 31',k:'G31',s:270}];
const lobbyGates=[{n:'Gate 1',k:'G1',sx:-1,z:101.9,w:4},{n:'LLH Gate',k:'LLH',sx:1,z:86.5,w:5}];
const rampSpot=r=>{const[x,z]=r.point(0,r.edge+3);return{x,z,yaw:Math.atan2(Math.cos(r.base),-Math.sin(r.base))}};
const hallGates=[{key:'N',x:-18,z:-141.5,yaw:0},{key:'N16',x:18,z:-141.5,yaw:0}];
const gateSpot={
 ...Object.fromEntries(GSR.map(g=>{const p=RP(g.s,DC1-4.6),n=rs(g.s);return[g.k,{x:p[0],z:p[1],yaw:Math.atan2(-n[2],n[3])-PI}]})),
 ...Object.fromEntries(lobbyGates.map(g=>[g.k,{x:g.sx*(AX+DC1-4.6),z:g.z,yaw:g.sx*PI/2}])),
 S:{x:-9,z:AZ+DC1-4.6+.2,yaw:PI},
 ...Object.fromEntries(DKR_RAMPS.filter(r=>r.key).map(r=>[r.key,rampSpot(r)])),
 ...Object.fromEntries(hallGates.map(g=>[g.key,g])),
};
const outDir={W:[-1,0],N:[0,-1],E:[1,0],S:[0,1]};
const stepConc=(Z,R)=>{const G=Z.G,GF=Z.GF,L=Z.sg[1],cm=mul(col('#b9b3a6'),1);
 /* ring band floor, ceiling, outer wall with gates and window glass */
 ringStep(0,SL,(DC0+DC1)/2,(u,v)=>{const a=RP(u,DC0),b=RP(v,DC0),c=RP(v,DC1),d=RP(u,DC1);flatQ(GF,a,d,c,b,LCY,WH,a[0]/5,d[0]/5,a[1]/5,b[1]/5);flatQ(G,a,d,c,b,CEIL1,col('#6b6f78'))},3.6);
 const gp=rampDoors(DC1);for(const g of GSR)gp.push([g.s-GW6/2*sf(g.s,DC1),g.s+GW6/2*sf(g.s,DC1)]);
 ringWall(Z,G,DC1,LCY,LCY+1.0,'#454953',gp,L);
 const glassCuts=[0,...gp.flat().sort((a,b)=>a-b),SL];
 for(let i=0;i<glassCuts.length-1;i+=2)ringStep(glassCuts[i],glassCuts[i+1],DC1,(u,v)=>{const a=RP(u,DC1),b=RP(v,DC1);Qd(Z.GG,[a[0],LCY+1,a[1]],[a[0],CEIL1,a[1]],[b[0],CEIL1,b[1]],[b[0],LCY+1,b[1]],WH);const p=a;bx(G,p[0],LCY,p[1],.4,CEIL1-LCY,.16,'#202226',Math.atan2(b[1]-a[1],b[0]-a[0]))},3.4);
 for(const g of GSR){const p=RP(g.s,DC1),n=rs(g.s),nn=[n[2],n[3]];plate2(g.n.toUpperCase(),OR,'#ffffff',p[0]-nn[0]*.1,CEIL1-.55,p[1]-nn[1]*.1,-nn[0],-nn[1],4.2,.8);const q=RP(g.s,DC1-.4);for(const sd of[-1,1]){const w=RP(g.s+sd*GW6/2*sf(g.s,DC1),DC1-.4);bx(G,w[0],LCY,w[1],.5,CEIL1-LCY,.5,'#2b2f36')}Z.bld['gate'+g.k]={p:RP(g.s,DC1-4.6),s:g.s};if(g.k!=='N'){const h=GW6/2*sf(g.s,DC1),p0=RP(g.s-h,DC1),p1=RP(g.s+h,DC1),q0=RP(g.s-h,DC1+1.6),q1=RP(g.s+h,DC1+1.6);sgm(L,p0,q0);sgm(L,p1,q1);sgm(L,q0,q1)}}
 /* the north gate leads to the Hall of Fame: no outdoor opening there, see stepHall */
 /* ring-edge: back-of-bowl lights */
 ringStep(0,SL,DC0+3,(u,v)=>{const m=RP((u+v)/2,DC0+3);bx(G,m[0],CEIL1-.07,m[1],.5,.06,1.6,'#fff3d6',Math.atan2(RP(v,DC0+3)[1]-RP(u,DC0+3)[1],RP(v,DC0+3)[0]-RP(u,DC0+3)[0]))},6);
 /* concession stands, restrooms, merch, first aid, water on the outer wall; kinds drive the colours and sign text */
 const KS={taco:['TACOS & NACHOS','#8a3d00','#ffd9a8'],burg:['BURGERS & FRIES','#6b2c18','#ffe0b0'],pretz:['PRETZELS & POPCORN','#5a3d1c','#fff0c8'],lemon:['LEMONADE & DRINKS','#c9a21a','#ffffff'],rest:['RESTROOMS','#1d2a44','#ffffff'],merch:['TEXAS TEAM STORE','#bf5700','#ffffff'],aid:['FIRST AID','#a82a2a','#ffffff'],water:['WATER & ATM','#1f5f7a','#ffffff'],cafe:['COFFEE & TREATS','#5b3a22','#ffe9c8']};
 const mkStand=(s,kind,half=3.4)=>{const k=KS[kind],dd=DC1-1.7,a=RP(s-half*sf(s,dd),dd),b=RP(s+half*sf(s,dd),dd),mid=RP(s,dd),n=rs(s),nn=[n[2],n[3]];
  const isR=kind==='rest'||kind==='aid';const c0=col(k[1]);
  wallQ(G,a,b,LCY,LCY+(isR?3:1.1),k[1]);Qd(G,[a[0],LCY+1.1,a[1]],[b[0],LCY+1.1,b[1]],[b[0]+nn[0]*.5,LCY+1.1,b[1]+nn[1]*.5],[a[0]+nn[0]*.5,LCY+1.1,a[1]+nn[1]*.5],mul(c0,1.15));
  const a2=RP(s-half*sf(s,dd),DC1),b2=RP(s+half*sf(s,dd),DC1);wallQ(G,a,a2,LCY,LCY+(isR?3:3.2),k[1]);wallQ(G,b,b2,LCY,LCY+(isR?3:3.2),k[1]);flatQ(G,a,a2,b2,b,LCY+(isR?3:3.2),mul(c0,.8));
  if(!isR){const h=RP(s,dd+.2);Qd(G,[a[0],LCY+2.4,a[1]],[b[0],LCY+2.4,b[1]],[b[0]+nn[0]*.3,LCY+2.4,b[1]+nn[1]*.3],[a[0]+nn[0]*.3,LCY+2.4,a[1]+nn[1]*.3],mul(c0,1.1));wallQ(G,a,b,LCY+2.4,LCY+2.6,OR)}
  plate(k[0],k[1],k[2],mid[0]-nn[0]*.1,LCY+(isR?2.35:2.9),mid[1]-nn[1]*.1,-nn[0],-nn[1],isR?3.0:5.4,.8);
  if(!isR&&kind!=='merch')for(let i=0;i<3;i++){const q=RP(s-3+i*3,dd+.05);art('m'+kind+i,160,200,(g,W,H)=>{g.fillStyle='#16181b';g.fillRect(0,0,W,H);g.fillStyle='#e07a1a';g.fillRect(0,0,W,30);g.fillStyle='#fff';g.font='800 20px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText('MENU',W/2,16);const it=[['NACHOS','7'],['BURGER','9'],['FRIES','5'],['PRETZEL','6'],['LEMONADE','5'],['TACOS','8'],['POPCORN','6'],['COOKIE','4']];g.font='700 16px '+FNT;for(let r=0;r<5;r++){const q2=it[(r+i*2)%it.length];g.fillStyle='#f3efe6';g.textAlign='left';g.fillText(q2[0],10,50+r*28);g.textAlign='right';g.fillStyle='#ffb25a';g.fillText('$'+q2[1],W-10,50+r*28)}},q[0]-nn[0]*.12,LCY+1.5+.0,q[1]-nn[1]*.12,-nn[0],-nn[1],.9,1.1)}
  if(kind==='merch'){for(let i=0;i<5;i++){const q=RP(s-2.6+i*1.3,dd+.5);bx(Z.GH,q[0],LCY+1.2,q[1],.8,.9,.15,['#bf5700','#f4f1ea','#2b2b2e','#e0701f','#8a3d00'][i],Math.atan2(RP(s+1,dd)[1]-RP(s-1,dd)[1],RP(s+1,dd)[0]-RP(s-1,dd)[0]))}}
  sgm(L,a,b);sgm(L,a,a2);sgm(L,b,b2);Z.spots.push({k:kind,lv:1,x:RP(s,dd-1.3)[0],z:RP(s,dd-1.3)[1],r:3.3,lab:k[0]})};
 const SP=[[10.2,'taco'],[28,'rest'],[45,'burg'],[53,'aid'],[61,'pretz'],[77,'rest'],[92.5,'water'],[113,'merch'],[124,'lemon'],[151,'cafe'],[172.5,'rest'],[189.5,'burg'],[205,'taco'],[228,'rest'],[249,'pretz'],[263,'aid']];for(const q of SP)mkStand(q[0],q[1]);
 /* trophy wall: glass cases with gold, on the outer wall of the north arc */
 {const s=162,dd=DC1-.3,a=RP(s-5*sf(s,dd),dd),b=RP(s+5*sf(s,dd),dd),n=rs(s),nn=[n[2],n[3]];wallQ(G,a,b,LCY,CEIL1,'#2a1a10');for(let i=0;i<4;i++){const q=RP(s-4.2+i*2.8,dd-.15),yr=['1963','1969','1970','2005'][i];card('NATIONAL CHAMPIONS '+yr,['Texas Football','Plain name plate'],q[0]-nn[0]*.02,LCY+1.9,q[1]-nn[1]*.02,-nn[0],-nn[1],2.3,1.7,'#17120e','#f4f1ea','#d9b24c');cyl(Z.GH,q[0]-nn[0]*.5,LCY,q[1]-nn[1]*.5,.32,.32,.9,col('#2a2a2e'),8);cyl(Z.GH,q[0]-nn[0]*.5,LCY+.9,q[1]-nn[1]*.5,.18,.3,.5,col('#d9b24c'),8);cyl(Z.GH,q[0]-nn[0]*.5,LCY+1.4,q[1]-nn[1]*.5,.3,.12,.25,col('#d9b24c'),8)}
  plate2('TROPHY WALL','#17120e','#d9b24c',RP(s,DC1-.5)[0],CEIL1-.55,RP(s,DC1-.5)[1],-nn[0],-nn[1],3.4,.7);Z.cards.push({x:RP(s,DC1-2)[0],z:RP(s,DC1-2)[1],lv:1,t:'Trophy wall',tx:'National championships: 1963, 1969, 1970 and 2005. Two Heisman winners: Earl Campbell in 1977 and Ricky Williams in 1998.'});sgm(L,a,b)}
 /* lobbies (SW team lobby, SE club lobby) and the south band; all floor y = LCY, ceiling higher */
 const LOB=(sx)=>{const xa=sx<0?-AX-DC1:AX+DLT-4.8,xb=sx<0?-AX-DLT+4.8:AX+DC1;return[Math.min(xa,xb),Math.max(xa,xb)]};
 const X0=-AX-DC1,X1=AX+DC1,ZB=AZ+DC1;/* outer faces: -78.2..78.2, z up to 108.2 */
 {const hole=(x0,z0,x1,z1)=>{return{x0,z0,x1,z1}};
  /* SW lobby floor around ramp D hole (x -56..-50, z 66..92) */
  const D=RMP.D;fl(GF,X0,59,D.x0,ZB,LCY,WH,X0/5,D.x0/5,59/5,ZB/5);fl(GF,D.x1,59,-AX-1.2,ZB,LCY,WH,D.x1/5,-AX/5,59/5,ZB/5);fl(GF,D.x0,59,D.x1,D.z0,LCY,WH,D.x0/5,D.x1/5,59/5,D.z0/5);fl(GF,D.x0,D.z1,D.x1,ZB,LCY,WH,D.x0/5,D.x1/5,D.z1/5,ZB/5);
  fl(GF,-AX-1.2,SC0,AX+1.2,ZB,LCY,WH,-AX/5,AX/5,SC0/5,ZB/5);fl(GF,AX+1.2,59,X1,ZB,LCY,WH,AX/5,X1/5,59/5,ZB/5);
  for(const[x0,x1]of[[X0,-AX-1.2],[AX+1.2,X1]])fl(G,x0,59,x1,ZB,19,'#6b6f78');fl(G,-AX-1.2,SC0,AX+1.2,ZB,CEIL1,'#6b6f78');
  /* walls: outer (west/east/south), stand flanks (done in the bowl step), band inner wall already portal wall */
  const gS=[-9-3,-9+3];wallH(G,L,X0,X1,ZB,LCY,19,'#454953',[gS]);const se=DKR_RAMPS.find(r=>r.corner),lg=sx=>lobbyGates.filter(g=>g.sx===sx).map(g=>[g.z-g.w/2,g.z+g.w/2]);
  wallV(G,L,59,ZB,X0,LCY,19,'#454953',lg(-1));wallV(G,L,59,ZB,X1,LCY,19,'#454953',[...lg(1),[se.stops[0].l[1],se.stops[0].r[1]].sort((a,b)=>a-b)]);
  wl(G,X1,se.cz-2.7,X1,se.cz+2.7,LCY+3.4,19,'#454953');
  for(const g of lobbyGates){const x=g.sx*(AX+DC1),o=x+g.sx*1.6,a=g.z-g.w/2,b=g.z+g.w/2;lineSeg(L,x,a,o,a);lineSeg(L,x,b,o,b);lineSeg(L,o,a,o,b);wl(G,x,a,x,b,LCY+4,19,'#454953');plate2(g.n.toUpperCase(),OR,'#ffffff',x-g.sx*.12,LCY+4.6,g.z,-g.sx,0,3.6,.8);for(const z of[a,b])bx(G,x-g.sx*.3,LCY,z,.5,4,.5,'#2b2f36');Z.bld['gate'+g.k]={p:[x-g.sx*3.6,g.z]}}
  wallV(G,L,59,SC0,-AX-1.2,LCY,19,'#454953');wallV(G,L,59,SC0,AX+1.2,LCY,19,'#454953');
  lineSeg(L,-AX-1.2,59,-AX-DC0,59);lineSeg(L,AX+1.2,59,AX+DC0,59);
  lineSeg(L,-12,ZB,-12,ZB+1.6);lineSeg(L,-6,ZB,-6,ZB+1.6);lineSeg(L,-12,ZB+1.6,-6,ZB+1.6);plate2('SOUTH GATE',OR,'#ffffff',-9,CEIL1-.1,ZB-.1,0,-1,4.2,.8);Z.bld.gateS={p:[-9,ZB-4.6]};for(const sd of[-1,1])bx(G,-9+sd*3,LCY,ZB-.5,.5,6.5,.5,'#2b2f36');
  /* team lobby sign and trophy cases */
  art('lobby',1024,300,(g,W,H)=>{g.fillStyle='#bf5700';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='900 86px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText('HOOK EM',W/2,H*.36);g.font='800 52px '+FNT;g.fillText('WELCOME TO THE FORTY',W/2,H*.7);paintHorns(g,100,H*.55,70,'#fff');paintHorns(g,W-100,H*.55,70,'#fff')},-66,10.8+LCY-5,59.8+.4,0,1,12,3.5);
  for(let i=0;i<6;i++){const x=-72+i*4.4;bx(Z.GH,x,LCY,106,2.6,1.1,1.2,'#2a1a10');bx(Z.GH,x,LCY+1.1,106,2.6,1.8,1.2,'#bcd7e6');cyl(Z.GH,x,LCY+1.1,106,.35,.2,.7,col('#d9b24c'),8);if(i<3)card(['1963','1969','1970'][i]+' NATIONAL TITLE',['Texas Football'],x,LCY+2.3,105.3,0,-1,2.4,.9,'#17120e','#fff','#d9b24c')}
  lineSeg(L,-74.6,105.4,-69.6,105.4);
  /* Hall of fame / legends plaques (words only): pedestals with plaques */
  const PL=[['DARRELL K ROYAL','Head coach 1957 to 1976. National titles in 1963, 1969 and 1970. The stadium bears his name.'],['EARL CAMPBELL','Running back. Heisman Trophy winner in 1977. Number 20.'],['RICKY WILLIAMS','Running back. Heisman Trophy winner in 1998. Number 34.'],['VINCE YOUNG','Quarterback. Led the 2005 national championship team. Number 10.']];
  PL.forEach((q,i)=>{const x=-72+i*4.4-1.2;const px=[-45,-45,-45,-45][i],pz=[70,78,86,94][i];bx(Z.GH,px,LCY,pz,1.2,1.0,1.2,'#3a2a1c');card(q[0],[q[1].slice(0,40),q[1].slice(40,80)],px+.62,LCY+1.4,pz,1,0,1.3,1.0,'#17120e','#f4f1ea','#d9b24c');Z.cards.push({x:px+1.4,z:pz,lv:1,t:'Plaque: '+q[0],tx:q[1]})});
  lineSeg(L,-44.4,68.4,-44.4,95.6);
  /* sofas in lobby */
  for(let i=0;i<4;i++){bx(Z.GH,-70+i*3.6,LCY,66,2.4,.5,.9,'#a84f0a');bx(Z.GH,-70+i*3.6,LCY+.5,65.7,2.4,.6,.25,'#8a3d00')}
  /* SE club lobby: bar, round tables */
  plate2('LONGHORN CLUB LOBBY','#14233a','#ffd9a8',66,LCY+3.2,59.7,0,1,6,.9);bx(Z.GH,66,LCY,100,12,1.1,1.4,'#3a2a1c');for(let i=0;i<5;i++){cyl(Z.GH,48+i*5,LCY,80,.5,.5,1.05,col('#d9d9d9'),8)}
  Z.cards.push({x:-66,z:63,lv:1,t:'Team lobby',tx:'The lobby of the athletic center side of the stadium. A ramp down leads to the team level, the locker room and the tunnel.'});
  /* ramp A (and mirror): channel walls and slab */
  for(const k of['A','A2']){const r=RMP[k],yb=r.ya,yt=r.yb,n=12,sx=k==='A'?-1:1;for(let i=0;i<n;i++){const z0=r.z1-(r.z1-r.z0)*i/n,z1=r.z1-(r.z1-r.z0)*(i+1)/n,y0=yb+(yt-yb)*i/n,y1=yb+(yt-yb)*(i+1)/n;Qd(G,[r.x0,y0,z0],[r.x0,y1,z1],[r.x1,y1,z1],[r.x1,y0,z0],mul(col('#8c8f94'),i%2?.9:1));Qd(G,[r.x0,y0-.5,z0],[r.x0,y1-.5,z1],[r.x1,y1-.5,z1],[r.x1,y0-.5,z0],col('#555'))}
   wallV(G,L,r.z0,r.z1,r.x0,LCY,CEIL2+2,'#454953');wallV(G,L,r.z0,r.z1,r.x1,LCY,CEIL2+2,'#454953');lineSeg(L,r.x0,r.z0,r.x1,r.z0);plate2('RAMP TO SUITES AND UPPER DECK','#14233a','#ffffff',(r.x0+r.x1)/2,LCY+3.3,r.z1-.1,0,1,3.4,.7);
   /* the same channel in the level-2 floor: the slab is the floor of lv 2 near the top */
  }
  /* ramp D: down to the team level */
  {const r=RMP.D,n=14;for(let i=0;i<n;i++){const z0=r.z0+(r.z1-r.z0)*i/n,z1=r.z0+(r.z1-r.z0)*(i+1)/n,y0=LCY*(1-i/n),y1=LCY*(1-(i+1)/n);Qd(G,[r.x0,y0,z0],[r.x0,y1,z1],[r.x1,y1,z1],[r.x1,y0,z0],mul(col('#6a6d73'),i%2?.9:1))}wallV(G,L,r.z0,r.z1,r.x0,0,LCY+1,'#3b3e45');wallV(G,L,r.z0,r.z1,r.x1,0,LCY+1,'#3b3e45');lineSeg(L,r.x0,r.z1,r.x1,r.z1);
   for(const x of[r.x0,r.x1])Qd(G,[x,LCY+.9,r.z0],[x,LCY+1.05,r.z0],[x,LCY+1.05,r.z1],[x,LCY+.9,r.z1],col('#d8d4cb'));plate2('TEAM LEVEL: LOCKER ROOM AND TUNNEL','#14233a','#ffffff',(r.x0+r.x1)/2,LCY+3.1,r.z0-.1,0,-1,4.2,.7);Z.bld.rampD=r}
  Z.bld.lobbyX=[X0,X1]}
 Z.bld.stands=SP};
/* ================= step: level 2 (suites, press box, north club, stair approach) and level 5 (south end zone suites) ================= */
const SUN=n=>String(n);
const suiteRoom=(Z,xw,xb,za,zb,num,sx,doorAt)=>{/* xw = window plane x, xb = back wall x; window to field is at xw. sx = +1 when the field is toward +x */
 const G=Z.G,L=Z.sg[2],zc=(za+zb)/2;
 Qd(Z.GG,[xw,SLY+1.0,za],[xw,CEIL2,za],[xw,CEIL2,zb],[xw,SLY+1.0,zb],WH);wl(G,xw,za,xw,zb,SLY,SLY+1.0,'#3b3e45');lineSeg(L,xw,za,xw,zb);
 wallH(G,L,Math.min(xw,xb),Math.max(xw,xb),za,SLY,CEIL2,'#6a5a4a');wallH(G,L,Math.min(xw,xb),Math.max(xw,xb),zb,SLY,CEIL2,'#6a5a4a');
 /* back wall with door gap (collision), sign above the door facing the corridor */
 {const gz=[[zc-.8,zc+.8]];wallV(G,L,za,zb,xb,SLY,CEIL2,'#5a4a3a',gz);wl(G,xb,zc-.8,xb,zc+.8,SLY+2.3,CEIL2,'#5a4a3a');plate('SUITE '+num,'#14233a','#ffd9a8',xb+sg(xb-xw)*.06,SLY+2.75,zc,sg(xb-xw),0,1.6,.4)}
  /* furniture: orange curved sofa, round ottomans, marble bar with stools, two rows of leather theater seats facing the window */
 {const f=Z.GH,dw=sg(xw-xb),X=o=>xb+dw*o;
  for(const[o,z,w,d,r]of[[.55,-1.6,.8,1.5,0],[1.0,-1.1,.8,1.0,.4],[1.0,-2.1,.8,1.0,-.4]]){bx(f,X(o),SLY,zc+z,w,.5,d,'#d4690f',r);bx(f,X(o-dw*.0-dw*.3),SLY+.5,zc+z,.22,.55,d,'#a84f0a',r)}
  for(const z of[-.2,.4])cyl(f,X(1.7),SLY,zc+z+.3,.34,.34,.42,col('#8a3d00'),10);
  bx(f,X(.5),SLY,zc+1.55,.8,1.05,2.4,'#ebe7df');bx(f,X(.5),SLY+1.05,zc+1.55,.9,.05,2.5,'#2a2a2e');for(let i=0;i<3;i++){cyl(f,X(1.2),SLY,zc+.8+i*.8,.17,.17,.7,col('#2a1a10'),8);cyl(f,X(1.2),SLY+.7,zc+.8+i*.8,.24,.24,.06,col('#bf5700'),8)}
  bx(f,xb,SLY+1.1,za+.5,.06,1.0,1.6,'#0e1014');bx(Z.GL,xb+dw*.05,SLY+1.15,za+.5,.02,.9,1.5,'#274a8a');
  for(let row=0;row<2;row++)for(let i=0;i<4;i++){const z=za+.6+i*((zb-za-1.2)/3),o=3.9+row*(-.0);bx(f,xw-dw*(.55+row*.95),SLY+row*.2,z,.55,.5,.55,'#3a2a22');bx(f,xw-dw*(.8+row*.95),SLY+row*.2+.5,z,.14,.75,.55,'#2a1c16')}
  bx(Z.GL,xw-dw*.2,CEIL2-.05,zc,.1,.04,zb-za-.6,'#d9a94a')}
Z.spots.push({k:'suite',lv:2,x:(xw+xb)/2,z:zc,r:2.2,num})};
const stepSuites=(Z,R)=>{const G=Z.G,L=Z.sg[2];
 /* ring floors/ceilings: corridor + suite band; arcs get the north club */
 ringStep(0,SL,(DS0+DC2)/2,(u,v)=>{const a=RP(u,DS0),b=RP(v,DS0),c=RP(v,DC2),d=RP(u,DC2);flatQ(Z.GF,a,d,c,b,SLY,col('#cfc6b6'),a[0]/4,d[0]/4,a[1]/4,b[1]/4);flatQ(G,a,d,c,b,CEIL2,col('#7a5a38'));const m=RP((u+v)/2,(DS1+DC2)/2);bx(G,m[0],CEIL2-.07,m[1],.4,.06,1.4,'#fff3d6',Math.atan2(RP(v,DS1)[1]-RP(u,DS1)[1],RP(v,DS1)[0]-RP(u,DS1)[0]))},3.6);
 /* facade: ribbon parapet toward the field, glass */
 ringStep(0,SL,DS0-.4,(u,v)=>{const a=RP(u,DS0-.4),b=RP(v,DS0-.4);wallQ(G,a,b,CEIL1,SLY+1.0,'#3b3e45')},3);
 {let uu=0;ringStep(0,SL,DS0-.42,(u,v)=>{const a=RP(u,DS0-.42),b=RP(v,DS0-.42),L2=hyp(b[0]-a[0],b[1]-a[1]);Qd(Z.GR,[a[0],CEIL1+.15,a[1]],[a[0],SLY+.8,a[1]],[b[0],SLY+.8,b[1]],[b[0],CEIL1+.15,b[1]],WH,uu,uu+L2/24,0,1);uu+=L2/24},4)}
 ringStep(0,SL,DS0,(u,v)=>{const a=RP(u,DS0),b=RP(v,DS0);Qd(Z.GG,[a[0],SLY+1,a[1]],[a[0],CEIL2,a[1]],[b[0],CEIL2,b[1]],[b[0],SLY+1,b[1]],WH);wallQ(G,a,b,SLY,SLY+1,'#3b3e45');if(inArc((u+v)/2)||true)bx(G,a[0],SLY,a[1],.16,CEIL2-SLY,.16,'#202226')},4);
 /* collision: glass line at DS0 along the whole ring, the stair zone has no walls */
 {const pts=[];for(let s=0;s<SL;s+=2.4)pts.push(RP(s,DS0));pts.push(RP(SL,DS0));polySeg(Z.sg[2],pts)}
 /* ring end walls of lv2 at the south ends (corridor continues to the ramp tops) */
 for(const s of[0,SL]){for(const[d0,d1]of[[DS0,DS1],[DC2,DUT+.3]]){const a=RP(s,d0),b=RP(s,d1);lineSeg(Z.sg[2],a[0],a[1],b[0],b[1])}}
 for(const k of['A','A2']){const r=RMP[k];lineSeg(Z.sg[2],r.x0,r.z0,r.x0,r.z1+.5);lineSeg(Z.sg[2],r.x1,r.z0,r.x1,r.z1+.5)}
 /* suites west and east (axis aligned): window planes at x = +-(AX+DS0), backs at +-(AX+DS1) */
 const xW=-(AX+DS0),xWb=-(AX+DS1);
 for(let i=0;i<8;i++){const z1=59-4-i*5,z0=z1-5;suiteRoom(Z,xW,xWb,z0,z1,801+i,1)}
 for(let i=0;i<3;i++){const z1=-18-i*4.6,z0=z1-4.6;suiteRoom(Z,xW,xWb,z0-(i===2?0:0),z1,809+i,1)}
 for(let i=0;i<8;i++){const z1=59-4-i*5,z0=z1-5;suiteRoom(Z,-xW,-xWb,z0,z1,901+i,-1)}
 for(let i=0;i<3;i++){const z1=-18-i*4.6,z0=z1-4.6;suiteRoom(Z,-xW,-xWb,z0,z1,909+i,-1)}
 /* press box: z -14..14 on the west; long window desk, partitions, screens */
 {const za=-14,zb=14,xw=xW,xb=xWb;Qd(Z.GG,[xw,SLY+1.0,za],[xw,CEIL2,za],[xw,CEIL2,zb],[xw,SLY+1.0,zb],WH);wl(G,xw,za,xw,zb,SLY,SLY+1.0,'#3b3e45');lineSeg(L,xw,za,xw,zb);
  wallV(G,L,za,zb,xb,SLY,CEIL2,'#3f4148',[[-1,1]]);wl(G,xb,-1,xb,1,SLY+2.4,CEIL2,'#3f4148');wallH(G,L,xb,xw,za,SLY,CEIL2,'#6a5a4a');wallH(G,L,xb,xw,zb,SLY,CEIL2,'#6a5a4a');
  const f=Z.GH;
  for(let i=0;i<3;i++){bx(f,xb+.2,SLY+1.1,-9+i*9,.06,1.1,2.8,'#0e1014');bx(f,xb+.14,SLY+1.1,-9+i*9,.04,1.0,2.6,'#1d3f7a')}
  for(const z of[-7,7])wallH(G,L,xb,xb+2.2,z,SLY,CEIL2,'#6a5a4a');
  plate2('PRESS BOX','#14233a','#ffffff',xb-.05,SLY+2.9,0,-1,0,2.4,.5);Z.bld.press=[(xw+xb)/2,0];Z.cards.push({x:xw+1.9,z:0,lv:2,t:'Press box',tx:'Writers, radio and TV crews watch every play from this long window. The desk is crowded and the snacks are shared.'})}
 /* north club on the arc: bar counters and high tables in the suite band */
 for(const u of[SWL+ARC*.25,SWL+ARC*.5,SWL+ARC*.75]){const p=RP(u,(DS0+DS1)/2),q=RP(u+4,(DS0+DS1)/2),a=Math.atan2(q[1]-p[1],q[0]-p[0]);bx(Z.GH,p[0],SLY,p[1],4,1.1,.8,'#3a2a1c',a);bx(Z.GH,p[0],SLY+1.1,p[1],4,.05,.8,'#d8d4cb',a)}
 for(let i=0;i<9;i++){const p=RP(SWL+ARC*(.1+i*.1),DS0+1.6);cyl(Z.GH,p[0],SLY,p[1],.4,.4,1.05,col('#d9d9d9'),8);cyl(Z.GH,p[0],SLY+1.05,p[1],.45,.45,.05,col('#f4f1ea'),8)}
 {const p=RP(SWL+ARC/2,DS0+.8),n=rs(SWL+ARC/2);plate2('LONGHORN CLUB','#14233a','#ffd9a8',p[0],SLY+2.6,p[1],-n[2],-n[3],4.4,.7);Z.spots.push({k:'club',lv:2,x:RP(SWL+ARC/2,(DS0+DC2)/2)[0],z:RP(SWL+ARC/2,(DS0+DC2)/2)[1],r:5})}
 /* the stair approach labels */
 for(const q of[[SWL*.35,'UPPER DECK 101-109'],[SWL+ARC*.5,'UPPER DECK 110-123'],[SWL+ARC+SWL*.65,'UPPER DECK 124-132']]){const p=RP(q[0],DC2-.1),n=rs(q[0]);bx(G,p[0]+n[2]*.3,SLY,p[1]+n[3]*.3,.2,3.4,.2,'#2b2f36');bx(G,p[0]+n[2]*.3,SLY+3.0,p[1]+n[3]*.3,.5,.12,.5,'#2b2f36');plate2(q[1],OR,'#ffffff',p[0]+n[2]*.3,SLY+3.05,p[1]+n[3]*.3,-n[2],-n[3],3.6,.6)}
 /* level 2 ramp tops: slab edges are in the ramp quads. Press/suite plates */
 /* ================= south end zone suites (lv 5) and the board structure ================= */
 {const z0=SS0,z1=SS1,zc=DC2+AZ,zb=AZ+DC1;const x0=-60,x1=60;
  fl(Z.GF,x0,z0-.4,x1,zb-.2,SLY,'#cfc6b6',x0/4,x1/4,z0/4,zb/4);fl(G,x0,z0-.4,x1,zb-.2,CEIL2,'#4d4f57');wallV(G,Z.sg[5],z0-.4,zb-.2,x0,SLY,CEIL2,'#3b3e45');wallV(G,Z.sg[5],z0-.4,zb-.2,x1,SLY,CEIL2,'#3b3e45');
  wl(G,x0,zb-.2,x1,zb-.2,SLY,CEIL2,'#3b3e45');lineSeg(Z.sg[5],x0,zb-.2,x1,zb-.2);
  wl(G,x0,z0,x1,z0,SLY,SLY+1,'#3b3e45');Qd(Z.GG,[x0,SLY+1,z0],[x0,CEIL2,z0],[x1,CEIL2,z0],[x1,SLY+1,z0],WH);lineSeg(Z.sg[5],x0,z0,x1,z0);
  for(let i=0;i<12;i++){const xa=x0+i*10,xb2=xa+10,xm=(xa+xb2)/2;wl(G,xa,z0,xa,SS1,SLY,CEIL2,'#6a5a4a');if(i>0)lineSeg(Z.sg[5],xa,z0,xa,SS1);
   wallH(G,Z.sg[5],xa,xb2,SS1,SLY,CEIL2,'#5a4a3a',[[xm-.8,xm+.8]]);wl(G,xm-.8,SS1,xm+.8,SS1,SLY+2.3,CEIL2,'#5a4a3a');plate('SOUTH SUITE '+(301+i),'#14233a','#ffd9a8',xm,SLY+2.75,SS1+.06,0,1,1.8,.4);
   const f=Z.GH;bx(f,xm-2.5,SLY,z0+1.6,2.2,.5,.9,'#a84f0a');bx(f,xm+2,SLY,z0+3.2,.9,1.05,1.8,'#3a2a1c');for(let k=0;k<4;k++)bx(f,xm-2+k*1.1,SLY,z0+.6,.5,.5,.5,'#2a1a10')}
  wl(G,x0,SS1,x0,zb,SLY,CEIL2,'#3b3e45');plate2('SOUTH END ZONE SUITES AND LOGES','#14233a','#ffd9a8',0,SLY+2.9,SS1+.1,0,1,7,.7);
  /* elevator box to the south suites from the south concourse (lv1) */
  bx(G,50,LCY,SC0+3,3,3.2,.2,'#8c8f94');plate2('ELEVATOR: SUITES','#14233a','#ffffff',50,LCY+3.5,SC0+3.2,0,1,2.4,.4);Z.spots.push({k:'elev',lv:1,x:50,z:SC0+5,r:3});Z.spots.push({k:'elev',lv:5,x:50,z:zb-3,r:3});Z.bld.elev5=[50,zb-3];lineSeg(Z.sg[1],48.5,SC0+3,51.5,SC0+3);
  /* loge terrace along the south end: open-air rail on the glass front */
  bx(G,0,SLY,z0-1.6,60,.15,.1,'#d3d7dc');
 }};
/* ================= step: team level (lv 4): foot hall, locker room, staging and tunnel ================= */
const CE4=3.6;
const stepTeam=(Z,R)=>{const G=Z.G,L=Z.sg[4],GF=Z.GF,D=RMP.D;
 /* floors and ceilings (carpet/concrete); the foot of ramp D meets the hall at z 92 */
 fl(GF,D.x0,92,-14,98,0,WH,D.x0/4,-14/4,92/4,98/4);fl(G,D.x0,92,-14,98,CE4,'#3a3d44');fl(GF,D.x0,D.z0,D.x1,92,0,WH,0,1,0,1);
 fl(GF,-14,62.3,-2,98,0,WH,-14/4,-2/4,62.3/4,98/4);fl(G,-14,62.3,-2,98,CE4,'#2b2e34');
 fl(GF,-48,76,-20,92,.01,col('#35363c'),-12,-5,19,23);
 /* hall walls */
 wallH(G,L,D.x0,-14,98,0,CE4,'#3f4148');wallV(G,L,92,98,D.x0,0,CE4,'#3f4148');wallH(G,L,D.x1,-14,92,0,CE4,'#3f4148',[[-34,-30]]);
 wallV(G,L,66,92,D.x0,0,CE4+1,'#3f4148');wallV(G,L,66,92,D.x1,0,CE4+1,'#3f4148');lineSeg(L,D.x0,66,D.x1,66);
 plate2('LOCKER ROOM  >','#14233a','#ffffff',-32,2.6,92.05,0,1,2.6,.5);plate2('TUNNEL AND FIELD  >','#bf5700','#ffffff',-20,2.6,97.95,0,-1,3.2,.5);plate2('LOBBY  UP THE RAMP','#14233a','#ffffff',-53,2.8,97.95,0,-1,3.2,.5);
 /* staging + tunnel: walls */
 wallV(G,L,76,98,-14,0,CE4,'#2b2e34',[[92,98]]);wallV(G,L,62.3,98,-2,0,CE4,'#2b2e34');wallH(G,L,-14,-2,98,0,CE4,'#2b2e34');
 wallV(G,L,61.2,76,TUNX[0],0,CE4,'#2b2e34');wallV(G,L,61.2,76,TUNX[1],0,CE4,'#2b2e34');wallH(G,L,-14,TUNX[0],76,0,CE4,'#2b2e34');wallH(G,L,TUNX[1],-2,76,0,CE4,'#2b2e34');
 /* tunnel dressing: orange stripe, lights, the sign to tap, the smoke bank */
 for(let z=64;z<76;z+=3)bx(G,(TUNX[0]+TUNX[1])/2,CE4-.1,z,5,.06,.3,'#fff3d6');
 Qd(G,[TUNX[0]+.05,.0,62.3],[TUNX[0]+.05,.6,62.3],[TUNX[0]+.05,.6,76],[TUNX[0]+.05,.0,76],col(OR));Qd(G,[TUNX[1]-.05,.0,62.3],[TUNX[1]-.05,.6,62.3],[TUNX[1]-.05,.6,76],[TUNX[1]-.05,.0,76],col(OR));
 art('tapsign',512,256,(g,W,H)=>{g.fillStyle='#0e0b09';g.fillRect(0,0,W,H);g.strokeStyle=OR;g.lineWidth=10;g.strokeRect(10,10,W-20,H-20);g.fillStyle='#fff';g.font='900 52px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText('TAP THE HORNS',W/2,H*.27);paintHorns(g,W/2,H*.68,70,OR);g.font='700 26px '+FNT;g.fillStyle='#ffd9a8';g.fillText('EARN THE ORANGE',W/2,H*.9)},TUNX[1]-.1,1.9,66.5,-1,0,2.4,1.2);
 Z.bld.tapSign=[TUNX[1]-1.4,66.5];plate2('TEXAS FOOTBALL  TO THE FIELD','#17120e','#ffd9a8',(TUNX[0]+TUNX[1])/2,CE4-.5,63.2,0,-1,4,.4);
 Z.bld.tunnelRun={z0:92,z1:60,x:(TUNX[0]+TUNX[1])/2};
 /* locker room: continuous rows of open wide stalls, centre island, dark carpet, stainless ceiling with one big steer emblem */
 {const x0=-48,x1=-20,z0=76,z1=92,cx=-34,cz=84;wallH(G,L,x0,x1,z0,0,CE4,'#202228');wallV(G,L,z0,z1,x0,0,CE4,'#202228');wallV(G,L,z0,z1,x1,0,CE4,'#202228');wallH(G,L,x0,x1,z1,0,CE4,'#202228',[[-34,-30]]);wl(G,-34,z1,-30,z1,2.6,CE4,'#202228');
  fl(G,x0,z0,x1,z1,CE4-.02,'#a4aab0');for(let x=x0+2;x<x1;x+=4)for(let z=z0+2;z<z1;z+=4)bx(Z.GL,x,CE4-.05,z,2.4,.04,.5,'#fff3dc');
  artFlat('ceilsteer',512,512,(g,W,H)=>{g.fillStyle='#8f959b';g.fillRect(0,0,W,H);g.fillStyle='rgba(40,44,50,.5)';for(let i=0;i<W;i+=12)for(let j=0;j<H;j+=12)g.fillRect(i+4,j+4,3,3);g.save();g.translate(W/2,H/2);g.scale(190,-190);if(typeof drawSteer==='function')drawSteer(g,'#bf5700','#ffffff','#ffffff',.03);g.restore()},cx,CE4-.035,cz,13,13,true);
  const used={};let nn=0;const numFor=()=>{let n;do{n=1+((nn++*7+3)%99)}while(used[n]);used[n]=1;return n};
  const stall=(px,pz,nxx,nzz,w=1.5)=>{const tx=nzz,tz=-nxx,r=Math.atan2(tz,tx),W=(u,v)=>[px+tx*u+nxx*v,pz+tz*u+nzz*v],B=(u,v,y,bw,bh,bd,c,gl)=>{const q=W(u,v);bx(gl?Z.GL:G,q[0],y,q[1],(Math.abs(tx)*bw+Math.abs(nxx)*bd)*1,bh,(Math.abs(tz)*bw+Math.abs(nzz)*bd),c,0)};
   B(0,.04,0,w,2.4,.08,'#17181c');B(-w/2,.4,0,.05,2.4,.8,'#25262b');B(w/2,.4,0,.05,2.4,.8,'#25262b');B(0,.4,1.95,w,.06,.8,'#2c2d33');B(0,.45,.1,w-.2,.4,.4,'#34353b');B(0,.6,.5,w-.2,.06,.12,'#bf5700');
   B(0,.1,.15,w-.15,1.75,.02,'#ff8f33',1);B(0,.1,2.3,w,.05,.1,'#ffe7bd',1);B(-w/2+.35,.4,2.01,.34,.26,.36,'#bf5700');B(-w/2+.35,.4,2.28,.06,.02,.3,'#ffffff');
   const n=numFor(),q=W(0,.1);art('jer'+n,96,112,(g,W2,H2)=>{g.fillStyle='#ffd9a8';g.fillRect(0,0,W2,H2);g.fillStyle='#bf5700';g.beginPath();g.moveTo(14,8);g.lineTo(34,2);g.quadraticCurveTo(48,16,62,2);g.lineTo(82,8);g.lineTo(94,34);g.lineTo(78,40);g.lineTo(74,110);g.lineTo(22,110);g.lineTo(18,40);g.lineTo(2,34);g.closePath();g.fill();g.fillStyle='#fff';g.font='900 52px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),48,66)},q[0]+nxx*.045,1.05,q[1]+nzz*.045,nxx,nzz,.85,.98);
   const q2=W(0,.1);art('phs'+(n%4),192,72,(g,W2,H2)=>{g.fillStyle='#14233a';g.fillRect(0,0,W2,H2);g.fillStyle='#e8e2d4';g.beginPath();g.arc(W2*.3,H2*.4,16,0,TAU);g.fill();g.beginPath();g.ellipse(W2*.3,H2*.95,28,26,0,0,TAU);g.fill();g.fillStyle='#fff';g.font='800 22px '+FNT;g.textAlign='left';g.textBaseline='middle';g.fillText('TEXAS',W2*.52,H2*.35);g.fillStyle='#ff9d3d';g.fillRect(W2*.52,H2*.55,W2*.4,5)},q2[0]+nxx*.06,2.72,q2[1]+nzz*.06,nxx,nzz,w-.1,.52)};
  const pitch=1.52;for(let i=0;i<17;i++)stall(x0+1.3+i*pitch,z0+.02,0,1);
  for(let i=0;i<8;i++){stall(x0+.02,z0+2.2+i*pitch,1,0);stall(x1-.02,z0+2.2+i*pitch,-1,0)}
  for(let i=0;i<9;i++){stall(-41.2+i*pitch,cz-.85,0,-1);stall(-41.2+i*pitch,cz+.85,0,1)}
  bx(G,cx-.0,0,cz,14.6,2.4,1.7,'#17181c');rectSeg(L,-42.2,cz-.9,-26,cz+.9);lineSeg(L,x0+.9,z0+.9,x1-.9,z0+.9);lineSeg(L,x0+.9,z0+2,x0+.9,z1-1.7);lineSeg(L,x1-.9,z0+2,x1-.9,z1-1.7);
  for(const zz of[80.9,87.2])bx(Z.GH,cx,0,zz,10,.45,.5,'#8c8f94');
  plate('1 - 0','#bf5700','#ffffff',-41,2.3,z1-.05,0,-1,9,2.6);plate('EARN THE ORANGE','#14233a','#ffd9a8',-25,2.3,z1-.05,0,-1,8,1.4);plate('TEXAS','#bf5700','#ffffff',-32,3.1,z1-.05,0,-1,3.2,.55);plate('EXIT','#1f6a2a','#ffffff',-32,2.8,z1+.05,0,1,1.4,.35);
  Z.cards.push({x:-34,z:84,lv:4,t:'Locker room',tx:'Rows of open stalls, each with a helmet on the top shelf and a numbered jersey. The ceiling emblem is an original steer design.'});Z.cards.push({x:-34,z:90,lv:4,t:'Wall message',tx:'Earn the orange. One game at a time.'})}
 /* tunnel dressing: banner panels, light arches, orange carpet, mouth smoke */
 for(let z=64.5;z<76;z+=2.9){for(const sd of[0,1]){const x=sd?TUNX[1]-.06:TUNX[0]+.06,nxx=sd?-1:1;art('tb'+((z*3|0)%4),128,160,(g,W2,H2)=>{g.fillStyle='#14233a';g.fillRect(0,0,W2,H2);g.fillStyle='#bf5700';g.fillRect(0,0,W2,H2*.12);paintHorns(g,W2/2,H2*.42,40,'#fff');g.fillStyle='#fff';g.font='800 20px '+FNT;g.textAlign='center';g.fillText(['TEXAS','HOOK EM','FORTY ACRES','ORANGE'][(z*3|0)%4],W2/2,H2*.82)},x,1.8,z,nxx,0,1.7,2.1)}
  for(const x of[TUNX[0]+.3,TUNX[1]-.3])bx(G,x,0,z+1.4,.25,3.2,.25,'#2b2e34');bx(Z.GL,(TUNX[0]+TUNX[1])/2,3.15,z+1.4,TUNX[1]-TUNX[0]-.4,.08,.16,'#ffcf8a')}
 fl(G,TUNX[0]+.4,61.5,TUNX[1]-.4,76,.02,'#a94a0a');
 Z.spots.push({k:'run',lv:4,x:-8.5,z:86,r:3.2},{k:'tap',lv:4,x:Z.bld.tapSign[0],z:Z.bld.tapSign[1],r:2.2},{k:'locker',lv:4,x:-34,z:84,r:5})};
/* ================= step: north Hall of Fame (lv 1): vestibule, gallery A, timeline rotunda ================= */
const circP=(cx,cz,r,n)=>{const p=[];for(let i=0;i<=n;i++){const a=i/n*TAU;p.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r])}return p};
const stepHall=(Z,R)=>{const GH=Z.GH,G=Z.G,L=Z.sg[1],GF=Z.GF,H=5.2,Y=LCY;
 const zv=-(AZ+DC1);/* outer wall at the north gate */
 /* vestibule x -3..3, z -108.2..-114, gallery A x -26..26, z -140..-114 */
 fl(GF,-3,-114,3,zv+.2,Y,WH,0,2,0,2);fl(G,-3,-114,3,zv+.2,Y+H,'#d8d4cb');wallV(G,L,-114,zv+.2,-3,Y,Y+H,'#e6dfcf');wallV(G,L,-114,zv+.2,3,Y,Y+H,'#e6dfcf');
 wallH(G,L,-26,26,-114,Y,Y+H,'#26262a',[[-1.6,1.6]]);plate2('HALL OF FAME','#bf5700','#ffffff',0,Y+4.4,-114.06,0,1,4.6,.7);plate2('FRANK DENIUS FAMILY UT ATHLETICS HALL OF FAME','#17120e','#ffd9a8',0,Y+3.6,-114.08,0,1,5.6,.4);
 fl(GF,-26,-140,26,-114,Y,col('#8d8b86'),-26/4,26/4,-140/4,-114/4);fl(GF,-6,-140,6,-114,Y+.01,col('#f4f1ea'),0,3,0,6);fl(G,-26,-140,26,-114,Y+H,'#0b0b0d');for(const z of[-120,-127,-134]){bx(G,0,Y+H-.12,z,50,.08,.12,'#2a2a2e');for(let x=-23;x<=23;x+=4.6)bx(Z.GL,x,Y+H-.3,z,.3,.18,.3,'#fff3d6')}
 wallV(G,L,-140,-114,-26,Y,Y+H,'#b5300f');
 wallV(G,L,-140,-114,26,Y,Y+H,'#26262a');
 wallH(G,L,-26,26,-140,Y,Y+H,'#26262a',[[-1.8,1.8],...hallGates.map(g=>[g.x-1.9,g.x+1.9])]);
 for(const gate of hallGates){
  const {key,x,z}=gate,name=GATES.find(g=>g.key===key).n;
  fl(GF,x-1.9,-144,x+1.9,-140,Y,WH,0,1,0,1);
  fl(G,x-1.9,-144,x+1.9,-140,Y+H,'#d8d4cb');
  for(const offset of [-1.9,1.9])wallV(G,L,-144,-140,x+offset,Y,Y+H,'#d4cbbb');
  wallH(G,L,x-1.9,x+1.9,-144,Y,Y+H,'#454953');
  plate2(name.toUpperCase(),OR,'#ffffff',x,Y+3.6,-140,0,1,3.4,.65);
  plate('HALL OF FAME  ·  CONCOURSE','#14233a','#ffffff',x,Y+2.9,-140.1,0,-1,3.4,.45);
  Z.bld['gate'+key]={p:[x,z]};
 }

 /* gallery A: black plinths with bronze figures, crystal footballs, glass cases, framed All-Americans, hanging Bevo banners, orange feature wall, benches */
 const bronze=(x,y,z,k=1)=>{const c='#8f5d2c';bx(GH,x-.12*k,y,z,.14*k,.5*k,.14*k,c);bx(GH,x+.12*k,y,z,.14*k,.5*k,.14*k,c);bx(GH,x,y+.5*k,z,.42*k,.55*k,.22*k,c);bx(GH,x,y+1.05*k,z,.2*k,.22*k,.2*k,c);bx(GH,x+.34*k,y+.9*k,z,.34*k,.1*k,.1*k,c);bx(GH,x-.32*k,y+.7*k,z,.3*k,.1*k,.1*k,c);bx(GH,x+.55*k,y+.86*k,z,.18*k,.16*k,.16*k,'#7a4a20')};
 const gcase=(x,z,w,h,d)=>{const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2;for(const[a,b2,c,e]of[[x0,z0,x1,z0],[x1,z0,x1,z1],[x1,z1,x0,z1],[x0,z1,x0,z0]])Qd(Z.GG,[a,Y,b2],[a,Y+h,b2],[c,Y+h,e],[c,Y,e],WH);Qd(Z.GG,[x0,Y+h,z0],[x1,Y+h,z0],[x1,Y+h,z1],[x0,Y+h,z1],WH);lineSeg(L,x0,z0,x1,z0);lineSeg(L,x1,z0,x1,z1);lineSeg(L,x1,z1,x0,z1);lineSeg(L,x0,z1,x0,z0)};
 for(const[x,nm,yr]of[[-6,'EARL CAMPBELL',1977],[6,'RICKY WILLIAMS',1998]]){bx(GH,x,Y,-126,2.2,1.0,2.2,'#0b0b0d');bronze(x,Y+1.0,-126,1.25);gcase(x,-126,2.2,3.0,2.2);card('HEISMAN TROPHY',[nm+', '+yr],x,Y+3.6,-124.7,0,1,3.0,1.3,'#0b0b0d','#ffffff','#d9b24c');Z.cards.push({x:x,z:-123.4,lv:1,t:'Heisman Trophy: '+nm,tx:nm+' won the Heisman Trophy in '+yr+'. Texas has two Heisman winners: Earl Campbell (1977) and Ricky Williams (1998).'})}
 [1963,1969,1970,2005].forEach((y,i)=>{const x=-18+i*12,z=-134.6;bx(GH,x,Y,z,1.5,.9,1.5,'#0b0b0d');cyl(GH,x,Y+.9,z,.34,.14,.8,col('#d9b24c'),8);cyl(GH,x,Y+1.7,z,.2,.4,.35,col('#d9b24c'),8);bx(GH,x,Y+2.05,z,.55,.34,.34,'#cfe8ff');gcase(x,z,1.5,2.6,1.5);card('NATIONAL CHAMPIONS',[String(y)+', Texas Football'],x,Y+3.5,-139.88,0,1,3.0,1.3,'#0b0b0d','#ffffff','#d9b24c');Z.cards.push({x:x,z:z+2.2,lv:1,t:'National title '+y,tx:'Texas football national championship, '+y+'. Texas claims four: 1963, 1969, 1970 and 2005.'})});
 for(const[x,z]of[[-22,-118],[22,-118],[-22,-136],[22,-136]]){bx(GH,x,Y,z,.9,.9,.9,'#0b0b0d');bx(GH,x,Y+.9,z,.3,.5,.3,'#cfe8ff');bx(GH,x,Y+.9,z,.4,.12,.4,'#9ec9ee')}
 for(const x of[-14,14])for(const z of[-118,-132]){bx(GH,x,Y,z,2.6,.45,.7,'#5a3a1c');lineSeg(L,x-1.3,z-.35,x+1.3,z-.35);lineSeg(L,x-1.3,z+.35,x+1.3,z+.35);lineSeg(L,x-1.3,z-.35,x-1.3,z+.35);lineSeg(L,x+1.3,z-.35,x+1.3,z+.35)}
 /* consensus All-Americans: framed grid on the east wall (generic silhouettes, no names) */
 art('aagrid',1024,384,(g,W,H)=>{g.fillStyle='#26262a';g.fillRect(0,0,W,H);g.fillStyle='#ffd9a8';g.font='800 40px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText('CONSENSUS ALL-AMERICANS',W/2,34);for(let r=0;r<3;r++)for(let c=0;c<10;c++){const x=18+c*98,y=64+r*104;g.fillStyle='#d9b24c';g.fillRect(x,y,86,96);g.fillStyle='#14100d';g.fillRect(x+4,y+4,78,88);g.fillStyle='#8c8f94';g.beginPath();g.arc(x+43,y+34,15,0,TAU);g.fill();g.beginPath();g.ellipse(x+43,y+88,28,28,0,0,TAU);g.fill();g.fillStyle='#bf5700';g.fillRect(x+4,y+76,78,16)}},25.9,Y+2.6,-127,-1,0,18,6.75);
 art('feat',512,512,(g,W,Hh)=>{g.fillStyle='#b5300f';g.fillRect(0,0,W,Hh);g.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<6;i++){g.beginPath();g.moveTo(i*100,0);g.lineTo(i*100+40,0);g.lineTo(i*100-160,Hh);g.lineTo(i*100-200,Hh);g.fill()}if(typeof drawSteer==='function'){g.save();g.translate(W/2,Hh*.4);g.scale(150,-150);drawSteer(g,'#ffffff','#b5300f',false);g.restore()}g.fillStyle='#fff';g.font='900 62px '+FNT;g.textAlign='center';g.fillText('HALL OF FAME',W/2,Hh*.8)},-25.9,Y+2.6,-127,1,0,12,5.6);
 for(let i=0;i<15;i++){const x=-23.5+i*3.36,rn=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV'][i];for(const sd of[1,-1])art('bv'+i,200,420,(g,W,Hh)=>{g.fillStyle='#bf5700';g.fillRect(0,0,W,Hh);g.fillStyle='#8a3d00';g.fillRect(0,Hh-30,W,30);g.fillStyle='#fff';if(typeof drawSteer==='function'){g.save();g.translate(W/2,Hh*.3);g.scale(62,-62);drawSteer(g,'#fff',false,false);g.restore()}g.font='800 44px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText('BEVO',W/2,Hh*.6);g.font='900 62px '+FNT;g.fillText(rn,W/2,Hh*.8)},x,Y+H-1.75,-120+sd*.03,0,sd,1.5,3.2);bx(G,x,Y+H-3.45,-120,.04,.02,.05,'#000');bx(G,x,Y+H-3.5,-120,1.5,.06,.06,'#2a2a2e')}
 plate2('LEGENDS OF THE FORTY ACRES','#0b0b0d','#d9b24c',0,Y+4.55,-139.8,0,1,0.01,0.01);
 Z.cards.push({x:0,z:-116,lv:1,t:'Hall of Fame',tx:'The Frank Denius Family University of Texas Athletics Hall of Fame. Heisman winners, national title trophies, framed All-Americans and banners for Bevo I through XV fill this gallery.'});
 /* the passage to the timeline rotunda and the rotunda itself: centre (0,-162), outer r 18, inner timeline wall r 9.5 */
 const cx=0,cz=-162,Ro=18,Ri=9.5;
 fl(GF,-3,-144,3,-140,Y,WH,0,1,0,1);fl(G,-3,-144,3,-140,Y+H,'#d8d4cb');wallV(G,L,-144,-140,-3,Y,Y+H,'#e6dfcf');wallV(G,L,-144,-140,3,Y,Y+H,'#e6dfcf');
 {const n=30;for(let i=0;i<n;i++){const a0=i/n*TAU,a1=(i+1)/n*TAU,p0=[cx+Math.cos(a0)*Ro,cz+Math.sin(a0)*Ro],p1=[cx+Math.cos(a1)*Ro,cz+Math.sin(a1)*Ro],q0=[cx+Math.cos(a0)*Ri,cz+Math.sin(a0)*Ri],q1=[cx+Math.cos(a1)*Ri,cz+Math.sin(a1)*Ri],m=(a0+a1)/2;
   flatQ(GF,p0,p1,q1,q0,Y,col('#d8d0bf'),0,1,0,1);flatQ(G,p0,p1,q1,q0,Y+H,col('#2d2a26'));
   if(!(Math.sin(m)>.97&&false)){const south=(i===7);if(!south){wallQ(G,p0,p1,Y,Y+H,'#e6dfcf');sgm(L,p0,p1)}else{wallQ(G,p0,p1,Y+3,Y+H,'#e6dfcf')}}
   const north=(i===22);
   if(!north){wallQ(G,q1,q0,Y,Y+H,'#20262e');sgm(L,q0,q1);/* glowing timeline strips */Qd(Z.GL,[q0[0]*.995+cx*.005,Y+.5,q0[1]*.995+cz*.005],[q0[0]*.995+cx*.005,Y+.9,q0[1]*.995+cz*.005],[q1[0]*.995+cx*.005,Y+.9,q1[1]*.995+cz*.005],[q1[0]*.995+cx*.005,Y+.5,q1[1]*.995+cz*.005],col('#ffcf8a'))}
   if(i%2===0)bx(G,(p0[0]+q0[0])/2,Y+H-.12,(p0[1]+q0[1])/2,.5,.06,.5,'#fff3d6')}}
 /* timeline panels, curved around the inner wall, facing outward into the walkway */
 const TL=[['1893','Texas plays its first football season.'],['1924','Memorial Stadium opens on the Forty Acres.'],['1957','Darrell K Royal becomes head coach.'],['1963','Texas wins its first national championship.'],['1969','Second national title after the Big Shootout.'],['1970','Third national championship for Royal.'],['1977','Earl Campbell wins the Heisman Trophy.'],['1998','Ricky Williams wins the Heisman Trophy.'],['2005','Vince Young leads Texas to the national title.'],['2019','The stadium grows to about 100,000 seats.'],['2021','South end zone and video board open.'],['2024','Texas joins the Southeastern Conference.']];
 const LONG=['Football begins at the university in 1893.','Memorial Stadium opens in 1924 as a campus bowl.','Darrell K Royal takes over in 1957 and builds a title program.','The 1963 team goes unbeaten and wins the first national title.','The 1969 team beats Arkansas 15 to 14 and wins the second title.','The 1970 team wins the third national championship.','Earl Campbell wins the 1977 Heisman Trophy.','Ricky Williams wins the 1998 Heisman Trophy.','Vince Young and the 2005 team win the Rose Bowl and the national title.','A 2019 expansion brings capacity to about 100,000.','The south end zone building and the video board open in 2021.','Texas joins the SEC for the 2024 season.'];
 [1,3,5,7,9,11,13,15,17,19,21,25].forEach((si,i)=>{const m=(si+.5)/30*TAU,r=Ri+.05,x=cx+Math.cos(m)*r,z=cz+Math.sin(m)*r,nx=Math.cos(m),nz=Math.sin(m),q=TL[i];art('tl'+i,416,416,(g,W2,H2)=>{g.fillStyle='#0d0b09';g.fillRect(0,0,W2,H2);g.fillStyle='#bf5700';g.fillRect(0,0,W2,12);g.fillStyle='#ff9d3d';g.font='900 110px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText(q[0],W2/2,86);wrapFit(g,q[1],24,150,W2-48,H2-170,'700 #px '+FNT,46,'#ffffff')},x+nx*.03,Y+2.3,z+nz*.03,nx,nz,1.9,1.9);Z.cards.push({x:cx+Math.cos(m)*(Ri+1.6),z:cz+Math.sin(m)*(Ri+1.6),lv:1,t:'Timeline '+q[0],tx:LONG[i]})});
 for(let i=0;i<30;i++){if(i===22)continue;const a0=i/30*TAU,a1=(i+1)/30*TAU,q0=[cx+Math.cos(a0)*(Ri+.06),cz+Math.sin(a0)*(Ri+.06)],q1=[cx+Math.cos(a1)*(Ri+.06),cz+Math.sin(a1)*(Ri+.06)];Qd(Z.GL,[q0[0],Y,q0[1]],[q0[0],Y+1.0,q0[1]],[q1[0],Y+1.0,q1[1]],[q1[0],Y,q1[1]],col('#d4690f'))}
 plate2('TIMELINE','#bf5700','#ffffff',cx,Y+H-.6,cz+Ro-.2,0,-1,3,.5);
 /* core: opening on the north side of the inner wall; Longhorn hall with banners and a trophy ring */
 fl(GF,cx-Ri,cz-Ri,cx+Ri,cz+Ri,Y,col('#bfb7a6'),0,4,0,4);for(let i=0;i<4;i++){const a=i/4*TAU+.4,x=cx+Math.cos(a)*4.3,z=cz+Math.sin(a)*4.3;cyl(Z.GH,x,Y,z,.4,.4,1.0,col('#2a1a10'),8);cyl(Z.GH,x,Y+1,z,.2,.3,.5,col('#d9b24c'),8)}
 art('rot',512,512,(g,W,Hh)=>{g.fillStyle='#bf5700';g.fillRect(0,0,W,Hh);g.fillStyle='#fff';g.beginPath();g.arc(W/2,Hh/2,W*.46,0,TAU);g.fill();g.fillStyle='#bf5700';g.beginPath();g.arc(W/2,Hh/2,W*.42,0,TAU);g.fill();paintHorns(g,W/2,Hh*.56,150,'#fff')},cx,Y+.03,cz,0,0,0,0);
 Z.cards.push({x:cx,z:cz+13,lv:1,t:'Timeline wall',tx:'A curved wall tells the story from the first season in 1893 to the SEC years. Walk the ring and read each year.'},{x:cx,z:cz,lv:1,t:'Hall of Honor',tx:'Retired numbers and honored jerseys: 10 Vince Young, 12 Colt McCoy, 20 Earl Campbell, 22 Bobby Layne, 34 Ricky Williams, 60 Tommy Nobis.'});
 Z.bld.hall={x:0,z:-127};Z.bld.rot={x:cx,z:cz+13};Z.bld.hallA=[0,-116];Z.bld.gateN=Z.bld.gateN||{}};
/* ================= step: field, goalposts, light towers, board, Smokey, Bevo ================= */
const mtB=c=>new T.MeshBasicMaterial({color:c});
/* The same points define the treads, handrails and collision boundaries. */
const stepRamp=(Z,ramp)=>{
 const G=Z.G,metal='#dbd5c8',concrete='#b5aea1',{point,edge,stops,top}=ramp;
 const angles=new Set([-rampEnd,top+rampEnd]);
 for(const q of stops)for(const e of[-dockAngle,dockAngle])angles.add(q.angle+e);
 const nStep=Math.round(top/TAU*32);for(let i=0;i<=nStep;i++)angles.add(top*i/nStep);
 const cuts=[...angles].filter(a=>a>=-rampEnd&&a<=top+rampEnd).sort((a,b)=>a-b);
 for(let i=0;i<cuts.length-1;i++){
  const a=cuts[i],b=cuts[i+1];if(b-a<1e-5)continue;
  const inA=point(a,rampBore),inB=point(b,rampBore),outA=point(a,edge),outB=point(b,edge),ya=ramp.y(a),yb=ramp.y(b);
  Qd(G,[inA[0],ya,inA[1]],[inB[0],yb,inB[1]],[outB[0],yb,outB[1]],[outA[0],ya,outA[1]],col(concrete));
  Qd(G,[inA[0],ya-.23,inA[1]],[inB[0],yb-.23,inB[1]],[outB[0],yb-.23,outB[1]],[outA[0],ya-.23,outA[1]],col('#8f897f'));
  Qd(G,[inA[0],ya-.23,inA[1]],[inB[0],yb-.23,inB[1]],[inB[0],yb,inB[1]],[inA[0],ya,inA[1]],col('#797268'));
  rail(G,inA,inB,ya,yb,metal);
  if(!stops.some(q=>ab((a+b)/2-q.angle)<dockAngle)){
   Qd(G,[outA[0],ya-.23,outA[1]],[outB[0],yb-.23,outB[1]],[outB[0],yb+1.02,outB[1]],[outA[0],ya+1.02,outA[1]],col('#a39b8e'));
  }
  if(i%3===0)bx(G,inA[0],ya,inA[1],.08,1.02,.08,'#858178');
 }
 for(const a of[-rampEnd,top+rampEnd])wallQ(G,point(a,rampBore),point(a,edge),ramp.y(a),ramp.y(a)+1.05,metal);
 /* round shell: piers with open bays between them, clear of every landing, and a roof */
 const heads=stops.map(q=>q.angle),roof=YUT+3.8,bays=14;
 for(let i=0;i<bays;i++){const a=i*TAU/bays;if(heads.some(h=>ab(wrapAngle(a-h))<dockAngle+.06))continue;const p=point(a,edge+.28);bx(G,p[0],LCY-8.5,p[1],.55,roof-LCY+8.5,.5,'#a5623c',-(a+ramp.base))}
 for(let i=0;i<24;i++){const a=i*TAU/24,b=(i+1)*TAU/24,p=point(a,edge+.5),q=point(b,edge+.5);
  wallQ(G,p,q,roof,roof+1.1,'#e9e3d4');G.tri([ramp.cx,roof,ramp.cz],[p[0],roof,p[1]],[q[0],roof,q[1]],[0,-1,0],col('#6d675f'));G.tri([ramp.cx,roof+1.1,ramp.cz],[p[0],roof+1.1,p[1]],[q[0],roof+1.1,q[1]],[0,1,0],col('#8b857b'));wallQ(G,p,q,LCY-8.5,LCY-.2,'#cfc6b3')}
 /* landings: a covered walk from the spiral to each level */
 for(const q of stops){
  const{l,r,m,n}=q,y=q.y;
  flatQ(G,l,r,n,m,y,col(concrete));flatQ(G,l,r,n,m,y-.3,col('#7d776d'));
  for(const[p,e]of[[l,m],[r,n]]){
   const L=hyp(e[0]-p[0],e[1]-p[1]),k=Math.max(2,Math.round(L/5));
   wallQ(G,p,e,y-.3,y+1.05,'#a39b8e');
   if(q.lv!==10){for(let i=1;i<k;i++){const x=lerp(p[0],e[0],i/k),z=lerp(p[1],e[1],i/k);bx(G,x,y,z,.4,3.2,.4,'#a5623c',-Math.atan2(e[1]-p[1],e[0]-p[0]))}wallQ(G,p,e,y+2.9,y+3.5,'#cfc6b3')}
  }
  if(q.lv!==10){flatQ(G,l,r,n,m,y+3.2,col('#696b6b'));flatQ(G,l,r,n,m,y+3.5,col('#8b857b'))}
  const ox=Math.cos(q.angle+ramp.base),oz=Math.sin(q.angle+ramp.base),c=point(q.angle,edge+1.45),e=[(l[0]+r[0])/2,(l[1]+r[1])/2];
  plate2('RAMP '+ramp.id,OR,'#fff',e[0]+ox*.2,y+2.75,e[1]+oz*.2,ox,oz,2.9,.55);
  plate2('LEVEL '+q.level+'  ·  '+q.name.toUpperCase(),'#14233a','#fff',c[0],y+2.65,c[1],-ox,-oz,3.9,.5);
  if(q.lv!==2)for(const w of q.walls)Z.sg[q.lv].push(w);
 }
 if(ramp.key)Z.bld['gate'+ramp.key]={p:point(0,edge+6)};
 const inner=[],outer=[];
 for(let i=0;i<32;i++){const a=i*TAU/32,b=(i+1)*TAU/32;sgm(inner,point(a,rampBore),point(b,rampBore));sgm(outer,point(a,edge),point(b,edge))}
 const atStop=stops.map(q=>{
  const list=[...inner,...q.walls],edges=[q.angle+dockAngle];
  for(let i=0;i<64;i++){const a=q.angle+i*TAU/32;if(a>q.angle+dockAngle&&a<q.angle+TAU-dockAngle)edges.push(a)}
  edges.push(q.angle+TAU-dockAngle);
  for(let i=1;i<edges.length;i++)sgm(list,point(edges[i-1],edge),point(edges[i],edge));
  const end=q===stops[0]?-rampEnd:q===stops.at(-1)?top+rampEnd:null;
  if(end!==null)sgm(list,point(end,rampBore),point(end,edge));
  return list});
 ramp.segs={closed:[...inner,...outer],atStop,link:stops[1].walls};
};
/* the open walk behind the top row, outside the rear wall of the north and east decks */
const stepUpperWalk=Z=>{
 const G=Z.G,out=rampDoors(DUT+5);
 ringStep(SWL,SL,DUT+3,(a,b)=>{flatQ(G,RP(a,DUT+.3),RP(b,DUT+.3),RP(b,DUT+5),RP(a,DUT+5),YUT,col('#b5aea1'));flatQ(G,RP(a,DUT+.3),RP(b,DUT+.3),RP(b,DUT+5),RP(a,DUT+5),YUT-.4,col('#7d776d'))},3.4);
 ringWall(Z,G,DUT+5,YUT-.4,YUT+1.05,'#b7b0a4',out,Z.sg[10],SWL,SL);
 {const a=RP(SWL,DUT+.3),b=RP(SWL,DUT+5);wallQ(G,a,b,YUT,YUT+1.05,'#b7b0a4');sgm(Z.sg[10],a,b)}
 /* at the southeast end the wall opens onto the Ramp 4 landing */
 for(const[p,q]of[[DUT+.3,DUT+.8],[DUT+4.6,DUT+5]]){const a=RP(SL,p),b=RP(SL,q);wallQ(G,a,b,YUT,YUT+1.05,'#b7b0a4');sgm(Z.sg[10],a,b)}
 for(const[a,b]of upperDoors){const s=(a+b)/2,p=RP(s,DUT+.2),n=rs(s);plate2('TO RAMPS','#14233a','#fff',p[0],YUT+3,p[1],-n[2],-n[3],2.2,.5)}
};

/* ================= step: dressing (concourse, gates, lobbies, press box, coach cameo) ================= */
const stepDress=(Z,R)=>{const ZB=AZ+DC1,G=Z.G,GH=Z.GH,L1=Z.sg[1],mid=(DC0+DC1)/2,nrm=s=>{const n=rs(s);return[n[2],n[3]]},near=(s,l,r)=>l.some(v=>ab(v-s)<r),gs=GSR.map(g=>g.s),PP=Z.PP;
 const pers=o=>{const p=Object.assign({x:0,y:LCY,z:0,yaw:0,ph:R()*6,sh:pick(SHN),sk:pick(SKN),hr:pick(HRN),pt:pick(PTN),f:null,talk:false,role:'fan',A:0,B:0,sw:0,hop:0,hide:false,sit:0,lv:1},o);PP.push(p);return p};
 /* columns with orange bands, floor stripe, ceiling pipes */
 for(let s=12;s<SL-8;s+=15.5){if(near(s,LB,2.8)||near(s,gs,7))continue;const p=RP(s,DC0+4.2);bx(G,p[0],LCY,p[1],.7,CEIL1-LCY,.7,'#3d4047');bx(G,p[0],LCY+1.0,p[1],.76,.12,.76,OR);rectSeg(L1,p[0]-.36,p[1]-.36,p[0]+.36,p[1]+.36)}
 ringStep(0,SL,mid,(u,v)=>{if((Math.floor(u/3.4))%2)return;const a=RP(u,mid-.15),b=RP(v,mid-.15),c=RP(v,mid+.15),d=RP(u,mid+.15);flatQ(G,a,d,c,b,LCY+.012,col('#d4690f'))},3.4);
 for(const dd of[DC0+1,DC1-1.2])ringStep(0,SL,dd,(u,v)=>{const a=RP(u,dd),b=RP(v,dd);bx(G,(a[0]+b[0])/2,CEIL1-.3,(a[1]+b[1])/2,hyp(b[0]-a[0],b[1]-a[1])+.05,.16,.16,dd<mid?'#7e848c':'#bf5700',Math.atan2(b[1]-a[1],b[0]-a[0]))},3.4);
 /* murals and section wayfinding on the bowl-side wall, concourse face */
 const mural=i=>['mu'+i,512,300,(g,W,H)=>{if(i===0){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#f6b46a');q.addColorStop(.6,'#e07a1a');q.addColorStop(1,'#7a2f0a');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='#fff3d0';g.beginPath();g.arc(W*.72,H*.34,38,0,TAU);g.fill();g.fillStyle='#2d1608';for(let k=0;k<8;k++){g.fillRect(24+k*62,H*.55,10,H*.45);g.beginPath();g.arc(29+k*62,H*.55,16+k%3*5,0,TAU);g.fill()}}else if(i===1){g.fillStyle='#14233a';g.fillRect(0,0,W,H);for(let k=0;k<22;k++){g.strokeStyle=['#ff9d3d','#ffd27a','#4fb3c8','#f4f1ea'][k%4];g.lineWidth=4;g.beginPath();for(let x=0;x<=W;x+=8)g.lineTo(x,H*.5+Math.sin(x*.02+k*.5)*(18+k*3));g.stroke()}paintHorns(g,W/2,H*.52,70,'#fff')}else{g.fillStyle='#f1e6cf';g.fillRect(0,0,W,H);const cs=['#bf5700','#2f5fa8','#3f6138','#d9a520','#6b2c4f'];for(let k=0;k<30;k++){g.fillStyle=cs[k%5];g.globalAlpha=.85;g.beginPath();g.arc((k*83)%W,(k*47)%H,14+(k*13)%30,0,TAU);g.fill()}g.globalAlpha=1;g.fillStyle='#14233a';g.font='900 54px '+FNT;g.textAlign='center';g.fillText('GAME DAY',W/2,H*.55)}}];
 for(let i=0;i<32;i++){const s=(LB[i]+LB[i+1])/2,p=RP(s,DC0+.06),n=nrm(s),m=mural(i%3);art(m[0],m[1],m[2],m[3],p[0],LCY+1.75,p[1],n[0],n[1],2.7,1.55);plate('SECTION '+(i+1),'#14233a','#ffffff',p[0]+n[0]*.01,LCY+3.15,p[1]+n[1]*.01,n[0],n[1],2.0,.5)}
 for(let i=0;i<7;i++){const x=(SB[i]+SB[i+1])/2,m=mural(i%3);art(m[0],m[1],m[2],m[3],x,LCY+1.75,SC0+.06,0,1,2.7,1.55);plate('SECTION '+(33+i),'#14233a','#ffffff',x,LCY+3.15,SC0+.07,0,1,2.0,.5)}
 /* welcome signs facing each gate, turnstiles, banners */
 for(const g of GSR){const s=g.s+3.2,p=RP(s,DC0+.08),n=nrm(s);if(g.k==='N')plate('WELCOME TO DKR',OR,'#ffffff',p[0],LCY+2.6,p[1],n[0],n[1],5.2,1.0);for(const k of[-2.2,2.2]){const q=RP(g.s+k,DC1-2.8),t=Math.atan2(RP(g.s+1,DC1-2.8)[1]-RP(g.s-1,DC1-2.8)[1],RP(g.s+1,DC1-2.8)[0]-RP(g.s-1,DC1-2.8)[0]);bx(G,q[0],LCY,q[1],.5,1.05,1.1,'#2b2f36',t);bx(Z.GL,q[0],LCY+1.06,q[1],.2,.03,.5,'#3fbf5a',t)}}
 {const p=[-9.2,SC0+.08];plate('WELCOME TO DKR',OR,'#ffffff',p[0],LCY+2.6,p[1],0,1,5.2,1.0)}
 for(let s=18;s<SL-10;s+=22){if(near(s,gs,6))continue;const p=RP(s,mid),n=nrm(s);bx(G,p[0],CEIL1-2.4,p[1],.05,2.4,.05,'#2a2a2e');for(const sd of[1,-1])art('bn',160,360,(g,W,H)=>{g.fillStyle='#bf5700';g.fillRect(0,0,W,H);g.fillStyle='#8a3d00';g.fillRect(0,H-26,W,26);if(typeof drawSteer==='function'){g.save();g.translate(W/2,H*.38);g.scale(56,-56);drawSteer(g,'#fff',false,false);g.restore()}g.fillStyle='#fff';g.font='900 34px '+FNT;g.textAlign='center';g.fillText('HOOK EM',W/2,H*.72)},p[0]-n[1]*sd*.02,CEIL1-1.3,p[1]+n[0]*sd*.02,-n[1]*sd,n[0]*sd,1.0,2.2)}
 /* vendors behind stands and queues in front */
 for(const q of Z.bld.stands){const s=q[0],n=nrm(s),b=RP(s,DC1-.7);pers({x:b[0],z:b[1],yaw:Math.atan2(-n[0],n[1]),sh:'#bf5700',role:'vendor',talk:q[1]!=='rest',f:(p,dt,t)=>{p.A=Math.sin(t*1.4+p.ph)*.5;p.B=-p.A}});if(q[1]!=='rest'&&q[1]!=='aid')for(let k=0;k<2;k++){const f=RP(s+(k?-1.1:.9),DC1-4.4-k*.9);pers({x:f[0],z:f[1],yaw:Math.atan2(n[0],-n[1])+(k?.2:-.1),role:'fan',talk:k===0,f:(p,dt,t)=>{p.A=Math.sin(t*.7+p.ph)*.05;p.B=-p.A}})}}
 /* lobby: orange accent wall with slashes, LED wall, 3D TEXAS letters, honeycomb ceiling, floor emblem, trophy counters */
 art('accent',1024,256,(g,W,H)=>{g.fillStyle='#bf5700';g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.2)';for(let i=0;i<9;i++){g.beginPath();g.moveTo(i*130,0);g.lineTo(i*130+30,0);g.lineTo(i*130-140,H);g.lineTo(i*130-170,H);g.fill()}if(typeof drawSteer==='function'){g.save();g.translate(W*.82,H*.5);g.scale(95,-95);drawSteer(g,'#fff','#bf5700',false);g.restore()}g.fillStyle='#fff';g.font='900 78px '+FNT;g.textAlign='left';g.textBaseline='middle';g.fillText('HOOK EM',40,H*.36);g.font='800 42px '+FNT;g.fillText('WELCOME TO THE FORTY',40,H*.74)},-AX-DC1+.12,LCY+3.2,80,1,0,38,5.2);
 art('ledwall',1024,128,(g,W,H)=>{const q=g.createLinearGradient(0,0,W,0);q.addColorStop(0,'#0e1a30');q.addColorStop(.5,'#1d3f7a');q.addColorStop(1,'#0e1a30');g.fillStyle=q;g.fillRect(0,0,W,H);g.fillStyle='#ffd9a8';g.font='800 56px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText('TEXAS FOOTBALL  -  FORTY ACRES  -  GAME DAY',W/2,H/2);g.fillStyle='rgba(255,255,255,.18)';for(let x=0;x<W;x+=8)g.fillRect(x,0,1,H)},-52,LCY+2.0,ZB-.08,0,-1,24,3);
 {const gl={T:'111010010010010',E:'111100110100111',X:'101101010101101',A:'010101111101101',S:'111100111001111'};let x=-67;for(const ch of'TEXAS'){const pt=gl[ch];for(let r=0;r<5;r++)for(let c=0;c<3;c++)if(pt[r*3+c]==='1')bx(G,x+c*.42,LCY+1.0+(4-r)*.42,59.5,.42,.42,.3,'#f4f1ea');x+=1.26+.45}plate2('TEXAS','#bf5700','#ffffff',-60,LCY+3.4,59.2,0,1,.01,.01)}
 artFlat('honey',512,512,(g,W,H)=>{g.fillStyle='#1b1c20';g.fillRect(0,0,W,H);const r=18;for(let y=0;y<H+r;y+=r*1.5)for(let x=0;x<W+r*2;x+=r*1.74){const ox=(Math.round(y/(r*1.5))%2)*r*.87;g.fillStyle=((x+y)/10|0)%7===0?'#bf5700':'#2c2e34';g.beginPath();for(let k=0;k<6;k++){const a=k/6*TAU+TAU/12;g.lineTo(x+ox+Math.cos(a)*(r-1.5),y+Math.sin(a)*(r-1.5))}g.closePath();g.fill()}},-55,18.98,83,44,48,true);
 artFlat('lfloor',512,512,(g,W,H)=>{g.fillStyle='#1d1f24';g.fillRect(0,0,W,H);const q=g.createRadialGradient(W/2,H/2,10,W/2,H/2,W/2);q.addColorStop(0,'rgba(255,255,255,.28)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.rotate(PI/2);g.scale(120,-120);if(typeof drawSteer==='function')drawSteer(g,'#bf5700','#ffffff','#ffffff',.03);g.restore()},-62,LCY+.02,92,10,10,false);
 for(let i=0;i<3;i++){const x=-60+i*8;bx(GH,x,LCY,98,6,1.0,1.0,'#2a1a10');Qd(Z.GG,[x-3,LCY+1,97.5],[x-3,LCY+2.0,97.5],[x+3,LCY+2.0,97.5],[x+3,LCY+1,97.5],WH);cyl(GH,x-1.5,LCY+1.0,98,.18,.3,.5,col('#d9b24c'),8);cyl(GH,x+1.5,LCY+1.0,98,.18,.3,.5,col('#d9b24c'),8);lineSeg(L1,x-3,97.5,x+3,97.5)}
 /* press box: desks, monitors, stools, notepads (inside, west of the window plane) */
 {const xw=-(AX+DS0),dx=-1;for(let r=0;r<2;r++){const x=xw-.9-r*1.4;bx(GH,x,SLY,0,.8,.8,26,'#3a2a1c');bx(GH,x,SLY+.8,0,.9,.05,26.2,'#d8d4cb')}
  for(let i=0;i<13;i++){const z=-12.5+i*2.08;cyl(GH,xw-1.5,SLY,z,.2,.2,.62,col('#1b1d22'),8);cyl(GH,xw-1.5,SLY+.62,z,.26,.26,.06,col('#bf5700'),8);bx(GH,xw-1.0,SLY+.85,z+.4,.3,.02,.22,'#fbfbf5');bx(GH,xw-.95,SLY+.85,z-.2,.5,.03,.4,'#cfd2d6');bx(GH,xw-.8,SLY+.85,z-.2,.04,.34,.42,'#0e1014');bx(Z.GL,xw-.83,SLY+1.0,z-.2,.02,.26,.36,'#7fb2ff')}
  bx(GH,xw-4.9,SLY+1.4,0,.1,.5,24,'#bf5700')}
 /* backdrop walls just outside the outer glass: no more flat ground and boxes visible from the gates */
 {const g=rampDoors(DC1+1.7);for(const q of GSR)if(q.k==='N')g.push([q.s-3.2*sf(q.s,DC1),q.s+3.2*sf(q.s,DC1)]);ringWall(Z,G,DC1+1.7,LCY-1,CEIL1+2.2,'#8d5a3e',g,null);
  for(let s=4;s<SL;s+=12){const p=RP(s,DC1+1.66),n=nrm(s);if(near(s,[...gs,...DKR_RAMPS.map(r=>r.ring.s)],8))continue;art('sky',256,128,(gg,W,H)=>{const q=gg.createLinearGradient(0,0,0,H);q.addColorStop(0,'#8fbfe6');q.addColorStop(1,'#dce9f2');gg.fillStyle=q;gg.fillRect(0,0,W,H);gg.fillStyle='#e9eef2';gg.beginPath();gg.ellipse(70,50,40,14,0,0,TAU);gg.ellipse(180,70,50,16,0,0,TAU);gg.fill()},p[0]-n[0]*.02,LCY+2.5,p[1]-n[1]*.02,-n[0],-n[1],5,1.8)}
  wallH(G,null,X0w(),X1w(),ZB+1.7,LCY-1,19,'#8d5a3e');wallV(G,null,59,ZB+1.7,X0w()-1.7,LCY-1,19,'#8d5a3e');const se=DKR_RAMPS.find(r=>r.corner);wallV(G,null,59,ZB+1.7,X1w()+1.7,LCY-1,19,'#8d5a3e',[[se.cz-2.9,se.cz+2.9]])}
 /* head coach on the west sideline: friendly 'cameo, parody' (Sarkisian confirmed as Texas head coach, November 2026) */
 pers({x:-27.4,y:0,z:6,yaw:PI/2,sh:'#bf5700',pt:'#2d2d30',hr:'#f4f1ea',role:'head coach (cameo, parody)',talk:true,lv:0,gd:true,say:['Cameo, parody: I only have the visor and the headset. The play call is: one game at a time.','Cameo, parody: Great crowd. Tell the band the volume is perfect.','Cameo, parody: Hydrate, stretch, and keep your hands up for the horns.'],f:(p,dt,t)=>{p.A=2.6+Math.sin(t*.8)*.2;p.B=.1}})};
const X0w=()=>-AX-DC1,X1w=()=>AX+DC1;
const stepField=(Z,R)=>{const G=Z.G,GH=Z.GH,world=S.world;
 const fm=new T.Mesh(new T.PlaneGeometry(62,122),new T.MeshBasicMaterial({map:fieldTex(),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));fm.rotation.x=-PI/2;fm.position.y=.03;S.field=fm;world.add(fm);
 fl(G,-33,-62.5,33,62.5,-.02,'#6f7479');
 for(const sx of[-1,1]){const x=sx*27.2;for(let i=0;i<3;i++){const z=-16+i*16;bx(G,x,0,z,.8,.12,12,'#c9ccd0');bx(G,x+sx*.4,.12,z,.08,.75,12,'#aeb2b8');for(const k of[-5,5])bx(G,x,0,z+k,.5,.45,.12,'#8c8f94')}}
 for(const z of[-57.4,57.4]){cyl(GH,0,0,z,.12,.1,3.1,col('#d9a520'),6);bx(GH,0,3.0,z,5.6,.1,.1,'#d9a520');for(const x of[-2.8,2.8])bx(GH,x,3.05,z,.09,6.1,.09,'#d9a520')}
 for(const x of[-24.4,24.4])for(const z of[-45.72,45.72,-54.86,54.86])bx(GH,x,0,z,.25,.45,.25,'#e0701f');
 for(const[x,z]of[[-112,-95],[112,-95],[-112,70],[112,70],[0,-170],[-60,-150],[60,-150]]){bx(G,x,0,z,1.2,70,1.2,'#8c8f94');bx(G,x,70,z,9,3.2,.8,'#e8e6dc');for(let r=0;r<2;r++)for(let c=0;c<5;c++)bx(Z.GL,x-3.6+c*1.8,70.2+r*1.5,z-.4,1.2,1.1,.2,'#fff7d6')}
 S.flags=[];{const fg=new Geo(),y0=YUT+3.6;for(const[x,z]of[[-120,0],[120,0],[-100,-70],[100,-70],[0,-125],[-38,-118],[38,-118]]){bx(G,x,y0-1,z,.12,9,.12,'#d8d4cb');Qd(fg,[x,y0+4.7,z],[x+4,y0+4.7,z+.4],[x+4,y0+7.3,z+.2],[x,y0+7.3,z],WH,0,1,0,1)}
  const ft=canvas(64,40,(g,w,h)=>{g.fillStyle=OR;g.fillRect(0,0,w,h);if(typeof drawSteer==='function'){g.save();g.translate(w/2,h/2);g.scale(10,-10);drawSteer(g,'#fff',false,false);g.restore()}});world.add(new T.Mesh(fg.build(),new T.MeshBasicMaterial({map:ft,side:T.DoubleSide})))}
 S.sb=live(1024,384);{const bz=AZ+DC1+2.2,bm=new T.Mesh(new T.PlaneGeometry(50,18.75),new T.MeshBasicMaterial({map:S.sb.t,side:T.DoubleSide}));bm.position.set(0,35,bz);bm.rotation.y=PI;world.add(bm);S.board=bm;
  bx(G,0,22,bz+.4,52.4,1.2,.6,'#202226');bx(G,0,43.8,bz+.4,52.4,2.0,.6,'#202226');for(const x of[-26.3,26.3])bx(G,x,17,bz+.4,1.3,29,1.2,'#202226');for(const x of[-16,0,16])bx(G,x,17,bz+1.6,1.0,26,1.0,'#454953');
  plate2('DARRELL K ROYAL','#14233a','#ffffff',-37.5,26.3,bz-.4,0,-1,12,1.6);plate2('TEXAS MEMORIAL STADIUM','#14233a','#ffffff',37.5,26.3,bz-.4,0,-1,12,1.2)}
 {const gm=new T.Mesh(new T.CircleGeometry(900,32),mtB('#8f8a7d'));gm.rotation.x=-PI/2;gm.position.y=4;world.add(gm);S.ground=gm;
  const tw=new Geo();bx(tw,-352,4,-144,9,50,9,'#cdbf9d');bx(tw,-352,54,-144,6,10,6,'#d6c9a6');bx(tw,-352,64,-144,3,6,3,'#b8aa88');bx(tw,-352,70,-144,.6,10,.6,'#9a8f78');
  const Rr=rng(3);for(let i=0;i<50;i++){const a=Rr()*TAU,d=260+Rr()*350,h=8+Rr()*40;bx(tw,Math.cos(a)*d,4,Math.sin(a)*d,14+Rr()*16,h,14+Rr()*16,['#8a8f96','#a39a8c','#7e8a84'][i%3])}world.add(new T.Mesh(tw.build(),new T.MeshBasicMaterial({vertexColors:true})))}
 /* Smokey the Cannon, southeast corner of the south end zone: honey-oak wheels, black barrel, crew in white shirts, red bandanas, black hats, chaps */
 {const sx=27.6,sz=58.6,grp=new T.Group();grp.position.set(sx,0,sz);world.add(grp);S.smk={grp,t:0,rec:0,puffs:[],x:sx,z:sz,cd:0,shot:0,boom:0};const sg=new Geo(),hc=col('#c98a3f'),dc=col('#8a5a22');
  const disc=(x,r,w,c)=>{const n=14;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,p=[x,.85,0];Qd(sg,[x-w/2,.85+Math.cos(a)*r,Math.sin(a)*r],[x+w/2,.85+Math.cos(a)*r,Math.sin(a)*r],[x+w/2,.85+Math.cos(b)*r,Math.sin(b)*r],[x-w/2,.85+Math.cos(b)*r,Math.sin(b)*r],mul(c,i%2?.9:1));sg.tri([x+w/2,.85,0],[x+w/2,.85+Math.cos(a)*r,Math.sin(a)*r],[x+w/2,.85+Math.cos(b)*r,Math.sin(b)*r],UP,mul(c,.8));sg.tri([x-w/2,.85,0],[x-w/2,.85+Math.cos(b)*r,Math.sin(b)*r],[x-w/2,.85+Math.cos(a)*r,Math.sin(a)*r],UP,mul(c,.8))}};
  disc(-.8,.85,.16,hc);disc(.8,.85,.16,hc);for(const d of[-1,1]){bx(sg,d*.8,.2,0,.2,1.3,.12,'#a9702d');bx(sg,d*.8,.85-.06,0,.2,.12,1.4,'#a9702d')}bx(sg,0,.8,0,1.7,.1,.1,'#3a2a1c');bx(sg,0,.9,.9,.5,.2,2.6,'#7a5a32');
  grp.add(new T.Mesh(sg.build(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
  const bar=new T.Group();bar.position.set(0,1.5,-.3);const bg=new Geo();bx(bg,0,-.3,-1.9,.6,.6,2.4,'#141416');bx(bg,0,-.35,-2.15,.8,.7,.3,'#222');bar.add(new T.Mesh(bg.build(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));grp.add(bar);S.smk.bar=bar;
  for(let i=0;i<4;i++)Z.PP.push({x:sx-1.8+i*1.2,y:0,z:sz+2.8+(i%2)*.8,yaw:.2,sh:'#f4f1ea',sk:pick(SKN),hr:'#111111',pt:'#7a5230',role:'Texas Cowboy',talk:i<2,A:0,B:0,sw:0,hop:0,hide:false,sit:0,ph:R()*6,f:(p,dt,t)=>{p.A=Math.sin(t*.7+p.ph)*.06;p.B=-p.A}});
  const f1=new T.Sprite(new T.SpriteMaterial({color:'#ffd27a',blending:T.AdditiveBlending,transparent:true,opacity:0,depthWrite:false}));f1.position.set(sx,1.5,sz-2.6);f1.scale.set(5,5,1);f1.visible=false;world.add(f1);S.smk.fl=f1;
  for(let i=0;i<5;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:softTex(),color:'#dcd8d0',transparent:true,opacity:0,depthWrite:false}));sp.visible=false;world.add(sp);S.smk.puffs.push(sp)}
  Z.spots.push({k:'smokey',lv:0,x:sx,z:sz-1,r:4.5},{k:'smokeyCard',lv:0,x:sx-3.6,z:sz+3.6,r:2.6})}
 /* Bevo at the southwest corner: plain longhorn steer, handlers */
 {const bx0=-27.6,bz0=58.6,grp=new T.Group();grp.position.set(bx0,0,bz0);world.add(grp);const bg=new Geo();bx(bg,0,.9,0,1.1,1.2,2.6,'#a8501c');bx(bg,0,.9,.5,1.12,.5,1.2,'#f1ece0');bx(bg,0,1.15,-1.6,.6,.6,.8,'#a8501c');bx(bg,0,1.7,-1.6,2.6,.1,.12,'#efe6cf');bx(bg,-1.35,1.7,-1.6,.1,.6,.12,'#efe6cf');bx(bg,1.35,1.7,-1.6,.1,.6,.12,'#efe6cf');for(const x of[-.4,.4])for(const z of[-.9,.9])bx(bg,x,0,z,.2,.8,.2,'#8a4416');grp.add(new T.Mesh(bg.build(),new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
  grp.rotation.y=.3;S.bevo=grp;for(let i=0;i<2;i++)Z.PP.push({x:bx0+2+i,y:0,z:bz0-1+i*1.3,yaw:-1.2,sh:'#bf5700',sk:pick(SKN),hr:'#2b1b12',pt:'#2d3f5e',role:'Bevo handler',talk:i===0,A:0,B:0,sw:0,hop:0,hide:false,sit:0,ph:R()*6,f:null});
  Z.spots.push({k:'bevo',lv:0,x:bx0,z:bz0-2.5,r:3.6})}};
/* ================= step: people (players, refs, cheer, band, talkers, walkers) ================= */
const stepPeople=(Z,R)=>{const PP=Z.PP,pers=o=>{const p=Object.assign({x:0,y:0,z:0,yaw:0,ph:R()*6,sh:pick(SHN),sk:pick(SKN),hr:pick(HRN),pt:pick(PTN),f:null,talk:false,role:'',A:0,B:0,sw:0,hop:0,hide:false,sit:0,gd:false},o);PP.push(p);return p};
 const face=(p,x,z)=>{p.yaw=Math.atan2(x-p.x,-(z-p.z))};
 /* warm-up players: two squads in orange and white, jogging and throwing */
 const pl=[];for(let i=0;i<22;i++){const h=i<11,p=pers({x:(R()-.5)*40,y:0,z:(h?-1:1)*(10+R()*30),sh:h?'#bf5700':'#f4f1ea',pt:h?'#f4f1ea':'#bf5700',hr:'#2b1b12',role:'player',talk:i%9===0,gd:true});p.h=h?0:1;p.tx=p.x;p.tz=p.z;p.wait=R()*2;pl.push(p)}
 S.pl8=pl;S.balls=[0,1,2,3].map(i=>({a:pl[i*2],b:pl[i*2+1],t:R(),m:null}));
 for(let i=0;i<3;i++)pers({x:-8+i*8,y:0,z:-20+i*20,yaw:1.2,sh:'#f4f1ea',pt:'#2d2d30',hr:'#151112',role:'official',talk:i===0,gd:true,f:(p,dt,t)=>{p.A=Math.sin(t*.6+p.ph)*.05;p.B=-p.A}});
 for(let i=0;i<8;i++){const p=pers({x:-29.4,y:0,z:-36+i*1.1,yaw:PI/2,sh:i%2?'#f4f1ea':'#bf5700',pt:'#bf5700',role:'cheerleader',talk:i===1,gd:true});p.f=(p,dt,t)=>{const k=Math.sin(t*3.2+i*.3);p.A=2.7+k*.3;p.B=2.7-k*.3;p.hop=Math.max(0,Math.sin(t*3.2+i))*.16}}
 /* band: east lower stand sections 31-32 */
 for(let i=0;i<16;i++){const r=3+(i%4)*2.2,s=LB[30]+2.5+Math.floor(i/4)*5.2,d=D0+r*DEPL+.5,q=RP(s,d),yw=Math.atan2(q[0]-RP(s,d-1)[0],-(q[1]-RP(s,d-1)[1]))+PI,y=Y0L+r*RISL;pers({x:q[0],y,z:q[1],yaw:yw,sh:'#f4f1ea',pt:'#bf5700',hr:'#111',role:i%3?'band member':'drummer',talk:i<2,gd:true,f:(p,dt,t)=>{p.A=1.2+Math.sin(t*9+p.ph)*.5;p.B=1.2+Math.sin(t*9+p.ph+PI)*.5;p.hop=Math.abs(Math.sin(t*4.5+p.ph))*.04}})}
 /* talkers across the levels */
 const C1=(s,d)=>RP(s,d),L1=LCY,mid=(DC0+DC1)/2;
 const TK=[[1,C1(VS+27,DC1-3.4),'usher',3],[1,C1(10,DC1-3.5),'vendor',3],[1,C1(30,mid),'fan'],[1,C1(60,mid+2),'alumni'],[1,C1(SWL+ARC/2-12,DC1-3.5),'security'],[1,C1(112,DC1-3.5),'vendor'],[1,C1(LB[4],DC0+1.6),'usher'],[1,C1(170,mid),'student'],[1,C1(214,mid),'alumni'],[1,C1(238,DC1-3.5),'vendor'],[1,C1(SWL+ARC+29,DC1-3.5),'usher'],[1,[-30,103],'fan'],[1,[-60,76],'fan'],[1,[-12,-124],'alumni'],[1,[6,-152],'usher'],[2,[-71,6],'sportswriter'],[2,[-71,37],'suite host'],[4,[-30,81],'equipment manager'],[4,[-9,88],'trainer'],[0,[20,18],'groundskeeper']];
 for(const[lv,q,role]of TK){const p=pers({x:q[0],z:q[1],y:lv===1?L1:lv===2?SLY:0,role,talk:true,yaw:R()*TAU,sh:role==='usher'?'#14233a':role==='security'?'#2d2d30':role==='vendor'?'#bf5700':pick(SHN),gd:lv===0});p.lv=lv;p.f=(p,dt,t)=>{p.A=Math.sin(t*.7+p.ph)*.06;p.B=-p.A}}
 /* concourse walkers loop the ring */
 for(let i=0;i<6;i++){const dir=i%2?1:-1,sp=1.1+R()*.5,u0=R()*SL,off=(i%3-1)*1.6;const p=pers({role:['fan','student','fan','family','fan','alumni'][i],talk:i<4,y:LCY});p.lv=1;p.f=(p,dt,t)=>{p.u=(p.u===undefined?u0:p.u)+dir*sp*dt;if(p.u>SL-1)p.u=1;if(p.u<1)p.u=SL-1;const q=RP(p.u,mid+off),q2=RP(p.u+dir*.5,mid+off);p.x=q[0];p.z=q[1];p.y=LCY;p.yaw=Math.atan2(q2[0]-q[0],-(q2[1]-q[1]));p.ph+=dt*sp*3;const s=Math.sin(p.ph);p.sw=s*.8;p.A=-s*.7;p.B=s*.7}}
 Z.rec=pers({role:'receiver',hide:true,sh:'#bf5700',pt:'#f4f1ea',hr:'#2b1b12',x:0,z:0,gd:true});Z.bld.talkers=TK.length};
/* ================= build ================= */
const matCache=[];
function build(){
 const nt=typeof NIGHT!=='undefined'&&NIGHT&&typeof NIGHT.value==='number'?NIGHT.value:0;
 const sc=new T.Scene(),skyC=new T.Color('#8fbfe6').lerp(new T.Color('#0a1226'),nt);sc.background=skyC;{const dl=new T.DirectionalLight('#fff4e0',1.1);dl.position.set(4,10,5);sc.add(new T.HemisphereLight('#ffffff','#a9a08e',2.4),dl)}sc.fog=new T.Fog(skyC.clone().lerp(new T.Color('#9fb7c9'),.35*(1-nt)),180,900);
 const world=new T.Group();sc.add(world);
 S={scene:sc,world,pl:[],anim:[],t:0,noise:0,noiseShow:0,lv:0,H:LCY,hi:6,sitT:0,seat:null,sitOff:0,game:{h:24,v:17,clock:512,q:3,play:22,ev:0,dn:'2ND & 6'},wave:{on:0,t:0},crowdOn:true,night:nt,run:null,cards:[],spots:[],drawT:0};
 const Z=NEWZ(),R=rng(11);S.Z=Z;
 stepBowl(Z,R);stepConc(Z,R);stepSuites(Z,R);stepTeam(Z,R);stepHall(Z,R);for(const ramp of DKR_RAMPS)stepRamp(Z,ramp);stepUpperWalk(Z);stepField(Z,R);stepPeople(Z,R);stepDress(Z,R);
 S.spots=Z.spots;S.cards=Z.cards;S.PP=Z.PP;S.bld=Z.bld;S.rec=Z.rec;
 const dim=[],mk=(geo,mat,name,d)=>{const m=new T.Mesh(geo.build?geo.build():geo,mat);m.name=name||'';world.add(m);if(d)dim.push(mat);return m};
 const mV=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 mk(Z.G,mV,'main',1);mk(Z.GH,mV,'props',0);
 const mF=new T.MeshBasicMaterial({map:rep(concTex()),vertexColors:true,side:T.DoubleSide});mk(Z.GF,mF,'floor',1);
 const mS=new T.MeshBasicMaterial({map:seatTex(),vertexColors:true,alphaTest:.45,side:T.DoubleSide});mk(Z.GS,mS,'seats',1);
 const mB=new T.MeshBasicMaterial({map:benchTex(),vertexColors:true,side:T.DoubleSide});mk(Z.GB,mB,'bench',1);
 {const m=mk(Z.GG,new T.MeshBasicMaterial({color:'#bcd7e6',transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false}),'glass');m.renderOrder=3}
 {const rt=canvas(2048,64,(g,W,H)=>{g.fillStyle='#0d0f12';g.fillRect(0,0,W,H);const w=['TEXAS FOOTBALL','HOOK EM','GAME DAY','DARRELL K ROYAL TEXAS MEMORIAL STADIUM','GO LONGHORNS','SECTIONS 1 TO 32','ALL IN ORANGE'];g.font='800 38px '+FNT;g.textBaseline='middle';let x=20;for(let i=0;i<14&&x<W;i++){const s=w[i%w.length];g.fillStyle=i%3===0?'#ffb25a':i%3===1?'#f4f1ea':'#ff8a2a';g.fillText(s,x,H/2+2);x+=g.measureText(s).width+34;g.fillStyle=OR;g.fillRect(x-20,H*.3,8,H*.4)}});rt.wrapS=T.RepeatWrapping;S.ribbonTex=rt;mk(Z.GR,new T.MeshBasicMaterial({map:rt,side:T.DoubleSide}),'ribbon')}
 mk(Z.GL,new T.MeshBasicMaterial({color:'#ffffff',vertexColors:true,side:T.DoubleSide}),'lights');
 mk(Z.GK,new T.MeshBasicMaterial({map:lockTex(),side:T.DoubleSide}),'lockers');
 mk(Z.GC,new T.MeshBasicMaterial({map:hornPat(),vertexColors:true,side:T.DoubleSide}),'ceilpat');
 S.dim=dim;for(const m of dim)m.color.setScalar(1-.5*nt);
 {const a=atlasMesh(S.pl);if(a)world.add(a)}
 /* instanced crowd */
 {let fans=Z.fans.filter(f=>!f.up),busts=Z.fans.filter(f=>f.up);const cap=Z.fansCap||2400,tch=typeof touch!=='undefined'&&touch;const sh=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
  if(fans.length>cap)fans=sh(fans).slice(0,cap);if(busts.length>(tch?1500:4500))busts=sh(busts).slice(0,tch?1500:4500);S.fans=fans;
  const tg=new Geo();bx(tg,0,-.25,0,.44,.5,.26,'#ffffff');const n=fans.length,tor=new T.InstancedMesh(tg.build(),new T.MeshBasicMaterial({vertexColors:true}),Math.max(1,n)),head=new T.InstancedMesh(new T.IcosahedronGeometry(.13,0),new T.MeshBasicMaterial(),Math.max(1,n)),m4=new T.Matrix4(),cc=new T.Color(),q=new T.Quaternion(),ax=new T.Vector3(0,1,0),pos=new T.Vector3(),s3=new T.Vector3(1,1,1);
  const base=new Float32Array(n*2);fans.forEach((f,i)=>{const stand=f.sec>=17&&f.sec<=24&&!f.up;f.st=stand;q.setFromAxisAngle(ax,-f.yaw);s3.set(1,stand?2.1:1,1);pos.set(f.x,f.y+(stand?1.02:.72),f.z);m4.compose(pos,q,s3);tor.setMatrixAt(i,m4);tor.setColorAt(i,cc.set(f.c));pos.set(f.x,f.y+(stand?1.76:1.12),f.z);s3.set(1,1,1);m4.compose(pos,q,s3);head.setMatrixAt(i,m4);head.setColorAt(i,cc.set(f.h));base[i*2]=f.y+(stand?1.02:.72);base[i*2+1]=f.y+(stand?1.76:1.12)});
  tor.instanceMatrix.setUsage(T.DynamicDrawUsage);head.instanceMatrix.setUsage(T.DynamicDrawUsage);tor.frustumCulled=false;head.frustumCulled=false;S.fTor=tor;S.fHead=head;S.fBase=base;world.add(tor,head);
  const bt=canvas(64,80,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();g.ellipse(32,22,14,16,0,0,TAU);g.fill();g.fillStyle='#d4d4d4';g.beginPath();g.moveTo(4,80);g.quadraticCurveTo(6,40,32,40);g.quadraticCurveTo(58,40,60,80);g.fill()});
  const bm=new T.InstancedMesh(new T.PlaneGeometry(.55,.68),new T.MeshBasicMaterial({map:bt,alphaTest:.5,side:T.DoubleSide}),Math.max(1,busts.length));busts.forEach((b,i)=>{q.setFromAxisAngle(ax,-b.yaw+PI);pos.set(b.x,b.y+.8,b.z);s3.set(1,1,1);m4.compose(pos,q,s3);bm.setMatrixAt(i,m4);bm.setColorAt(i,cc.set(b.c))});bm.frustumCulled=false;world.add(bm);S.bust=bm}
 /* person meshes */
 {const PP=S.PP,n=PP.length,mkI=(geo,cnt)=>{const m=new T.InstancedMesh(geo,new T.MeshBasicMaterial(),cnt);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;world.add(m);return m},bg=(w,h,d,y)=>new T.BoxGeometry(w,h,d).translate(0,y,0);
  S.pT=mkI(bg(.42,.62,.22,1.15),n);S.pH=mkI(new T.IcosahedronGeometry(.125,0).translate(0,1.62,0),n);S.pR=mkI(bg(.25,.1,.26,1.72),n);S.pL=mkI(bg(.15,.84,.17,-.42),n*2);S.pA=mkI(bg(.12,.6,.12,-.3),n*2);
  const cc=new T.Color();PP.forEach((p,i)=>{S.pT.setColorAt(i,cc.set(p.sh));S.pH.setColorAt(i,cc.set(p.sk));S.pR.setColorAt(i,cc.set(p.hr));S.pL.setColorAt(i*2,cc.set(p.pt));S.pL.setColorAt(i*2+1,cc.set(p.pt));S.pA.setColorAt(i*2,cc.set(p.sk));S.pA.setColorAt(i*2+1,cc.set(p.sk))});
  S.ballM=new T.SphereGeometry(.14,8,6);for(const b of S.balls){b.m=new T.Mesh(S.ballM,new T.MeshBasicMaterial({color:'#8a4a1c'}));world.add(b.m)}}
 /* tunnel smoke sprites */
 S.smoke=[];for(let i=0;i<4;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:softTex(),color:'#e8ecf2',transparent:true,opacity:.26,depthWrite:false}));sp.scale.set(4.5,2.8,1);sp.position.set(-9.2+(i%2?1:-1)*.6,.9+((i*37)%10)*.1,64+i*3.4);world.add(sp);S.smoke.push(sp)}
 S.flash=null;
 S.segs={};for(const k in Z.sg)S.segs[k]=Z.sg[k];
 S.segsCache={};for(const k in TX)delete TX[k];
 return S}
/* ================= runtime: levels, floors, ceilings, transitions ================= */
const RK=['A','A2','D'],inRamp=(x,z)=>{for(const k of RK)if(inR(RMP[k],x,z))return k;return null};
const linkAt=(x,z)=>{if(S?.lv!==2)return null;
 if(S.link)return S.link.onLink(x,z)?S.link:null;
 if(S.ramp)return S.ramp;
 if(S.H>SLY+2)return null;
 return DKR_RAMPS.find(r=>r.onLink(x,z)&&ringOf(x,z).d>=DC2-.1)||null};
const fyOf=(lv,x,z)=>{const rk=inRamp(x,z);if(rk&&((lv===1)||(lv===2&&rk!=='D')||(lv===4&&rk==='D')))return rampY(RMP[rk],x,z);
 if(lv===10)return YUT;
 if(lv===0){if(kind0(x,z)==='S'){if(x>TUNX[0]&&x<TUNX[1]&&z<AZ+14)return 0;return f0(z-AZ)}return f0(ringOf(x,z).d)}if(lv===1)return LCY;if(lv===2){if(z>VS+.5)return SLY;return linkAt(x,z)?SLY:f2(ringOf(x,z).d)}if(lv===4)return 0;return SLY};
const updateRamps=()=>{
 if(!S.ramp){
  const bowl=ringOf(me.x,me.z),inDoor=upperDoors.some(([a,b])=>bowl.s>a&&bowl.s<b);
  if(S.lv===2&&!S.link&&S.H>YUT-1&&inDoor&&bowl.d>DUT+.36){S.lv=10;ins.segs=S.segs[10]}
  else if(S.lv===10&&inDoor&&bowl.d<DUT+.24){S.lv=2;ins.segs=S.segs[2]}
  const link=linkAt(me.x,me.z);
  if(link!==S.link){S.link=link;if(S.lv===2)ins.segs=link?link.segs.link:S.segs[2]}
  for(const ramp of DKR_RAMPS){
   if(hyp(me.x-ramp.cx,me.z-ramp.cz)>=ramp.edge-.06)continue;
   const a=ramp.angleOf(me.x,me.z),stop=ramp.stops.find(q=>q.lv===S.lv&&ab(wrapAngle(a-q.angle))<=dockAngle);
   if(!stop||(stop.lv===2&&S.link!==ramp))return;
   S.ramp=ramp;S.rampAngle=clamp(stop.angle+wrapAngle(a-stop.angle),-rampEnd,ramp.top+rampEnd);break}
  if(!S.ramp)return;
 }else S.rampAngle=clamp(S.rampAngle+wrapAngle(S.ramp.angleOf(me.x,me.z)-S.rampAngle),-rampEnd,S.ramp.top+rampEnd);
 const ramp=S.ramp,stop=ramp.near(S.rampAngle);
 if(stop&&hyp(me.x-ramp.cx,me.z-ramp.cz)>ramp.edge+.06){
  S.ramp=null;S.rampAngle=null;S.lv=stop.lv;S.link=stop.lv===2?ramp:null;ins.segs=S.link?ramp.segs.link:S.segs[S.lv];
 }else{S.link=null;ins.segs=stop?ramp.segs.atStop[ramp.stops.indexOf(stop)]:ramp.segs.closed}
};
const ceilAt=(lv,x,z)=>{const H=fyOf(lv,x,z);const rk=inRamp(x,z);if(rk&&lv!==0)return rk==='D'?H+3.6+(lv===1?1.6:0):CEIL2+2.4;
 if(lv===0||lv===10)return 70;if(lv===1){if(z<-108)return LCY+5.2;if(z>59&&ab(x)>32.2)return 19;return CEIL1}if(lv===2){if(linkAt(x,z))return SLY+3.2;if(z<=VS){const d=ringOf(x,z).d;if(d<DC2)return CEIL2;return 70}return CEIL2}if(lv===4)return 3.6;return CEIL2};
const nextLv=(lv,x,z)=>{
 if(lv===0){if(z>AZ+2.6&&x>TUNX[0]&&x<TUNX[1])return 4;if(kind0(x,z)==='S'){if(z-AZ>DC0+.25)return 1}else if(z<=VS){const r=ringOf(x,z);if(r.d>DC0+.25)return 1}return 0}
 if(lv===1){const rk=inRamp(x,z);if(rk==='D'){if(rampU(RMP.D,z)>.9)return 4;return 1}if(rk){if(rampU(RMP[rk],z)>.9)return 2;return 1}
  if(z>AZ+1&&z<AZ+DC0-.25&&ab(x)<AX+1.2)return 0;if(z<=VS&&z>-100){const r=ringOf(x,z);if(r.d<DC0-.25)return 0}return 1}
 if(lv===2){const rk=inRamp(x,z);if(rk&&rk!=='D'&&rampU(RMP[rk],z)<.1)return 1;return 2}
 if(lv===4){const rk=inRamp(x,z);if(rk==='D'&&rampU(RMP.D,z)<.1)return 1;if(z<AZ+1.3&&x>TUNX[0]&&x<TUNX[1])return 0;return 4}
 return lv};
/* ================= animated board ================= */
const drawBoard=()=>{const L=S.sb,g=L.g,W=1024,H=384,G=S.game,t=S.t,ph=Math.floor(t/7)%3;g.fillStyle='#06080b';g.fillRect(0,0,W,H);
 const hdr=()=>{g.fillStyle=OR;g.fillRect(0,0,W,54);g.fillStyle='#fff';g.font='800 30px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText('DARRELL K ROYAL',W*.3,28);g.fillText('TEXAS MEMORIAL STADIUM',W*.72,28)};
 if(S.fx>0){g.fillStyle=`hsl(${(t*200)%360},80%,40%)`;g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='900 96px '+FNT;g.textAlign='center';g.textBaseline='middle';g.fillText(S.fxText||'TOUCHDOWN TEXAS',W/2,H*.4);paintHorns(g,W/2,H*.82,60,'#fff');L.t.needsUpdate=true;return}
 hdr();
 if(ph===0){g.fillStyle='#ffb25a';g.font='900 120px '+FNT;g.fillText(String(G.h),230,170);g.fillStyle='#f4f1ea';g.fillText(String(G.v),794,170);g.font='800 34px '+FNT;g.fillStyle='#ffd9a8';g.fillText('TEXAS',230,250);g.fillText('VISITORS',794,250);g.fillStyle='#ff4b3a';g.font='900 90px '+FNT;g.fillText(fmtClock(G.clock),W/2,150);g.fillStyle='#f4f1ea';g.font='800 34px '+FNT;g.fillText('QTR '+G.q+'   '+G.dn,W/2,220);g.fillStyle='#ffd24a';g.fillText('PLAY CLOCK '+G.play,W/2,268);
  const lv=clamp(S.noise,0,1);g.fillStyle='#14171c';g.fillRect(40,300,W-80,56);g.fillStyle='#f4f1ea';g.font='800 26px '+FNT;g.textAlign='left';g.fillText(S.noise>.02?'MAKE SOME NOISE':'GO LONGHORNS',56,328);for(let i=0;i<30;i++){g.fillStyle=i/30<lv?(i<15?'#3fbf5a':i<24?'#ffd24a':'#ff4b3a'):'#2a2e35';g.fillRect(360+i*20,310,16,36)}}
 else if(ph===1){const q=g.createLinearGradient(0,54,W,H);q.addColorStop(0,'#8a3a00');q.addColorStop(.5,'#e07a1a');q.addColorStop(1,'#8a3a00');g.fillStyle=q;g.fillRect(0,54,W,H-54);g.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<9;i++){g.beginPath();g.arc(((t*80+i*160)%(W+240))-120,230+Math.sin(t+i)*60,70,0,TAU);g.fill()}paintHorns(g,W*.25,250+Math.sin(t*2)*6,130,'#fff');g.fillStyle='#fff';g.font='900 110px '+FNT;g.textAlign='left';g.fillText('HOOK EM',W*.42,170);g.font='800 44px '+FNT;g.fillText('ALL IN ORANGE',W*.42,260)}
 else{g.fillStyle='#14233a';g.fillRect(0,54,W,H-54);g.fillStyle='#ffd9a8';g.font='800 44px '+FNT;g.textAlign='center';g.fillText('STADIUM FACTS',W/2,110);g.fillStyle='#fff';g.font='700 38px '+FNT;g.fillText('Capacity about 100,119',W/2,185);g.fillText('National titles 1963, 1969, 1970, 2005',W/2,245);g.fillText('Heisman: Campbell 1977, Williams 1998',W/2,305)}
 L.t.needsUpdate=true};
/* ================= people and crowd updates ================= */
const M4=new T.Matrix4(),L4=new T.Matrix4(),Z4=new T.Matrix4().makeScale(0,0,0),V3=new T.Vector3();
function updPersons(dt,t){const PP=S.PP,n=PP.length;
 for(const p of S.pl8){p.wait-=dt;const d=hyp(p.tx-p.x,p.tz-p.z);if(d<.5&&p.wait<0){p.tx=(R2()-.5)*44;p.tz=(p.h?1:-1)*(8+R2()*40);p.wait=.2+R2()*1.5}const v=d>.5?3.6:0;if(d>.5){p.x+=(p.tx-p.x)/d*v*dt;p.z+=(p.tz-p.z)/d*v*dt;p.yaw=Math.atan2(p.tx-p.x,-(p.tz-p.z))}p.ph+=v*dt*2.4;const s=Math.sin(p.ph)*(v?1:0);p.sw=s*.9;p.A=-s*.7;p.B=s*.7;p.hop=Math.abs(s)*.05}
 for(const b of S.balls){b.t+=dt*.9;const k=b.t%1,a=b.a,c=b.b;if(b.t>1&&(b.t|0)!==(b.last|0)){b.last=b.t}b.m.position.set(a.x+(c.x-a.x)*k,1.3+Math.sin(k*PI)*(1.2+.04*hyp(c.x-a.x,c.z-a.z))-0,a.z+(c.z-a.z)*k);if(((b.t|0)&1)){b.m.position.set(c.x+(a.x-c.x)*k,1.3+Math.sin(k*PI)*1.4,c.z+(a.z-c.z)*k)}}
 for(let i=0;i<n;i++){const p=PP[i];if(p.f)p.f(p,dt,t);const si=i*2;if(p.hide){for(const m of[S.pT,S.pH,S.pR])m.setMatrixAt(i,Z4);S.pL.setMatrixAt(si,Z4);S.pL.setMatrixAt(si+1,Z4);S.pA.setMatrixAt(si,Z4);S.pA.setMatrixAt(si+1,Z4);continue}
  const y=p.y+(p.hop||0);M4.makeRotationY(-p.yaw).setPosition(p.x,y,p.z);S.pT.setMatrixAt(i,M4);S.pH.setMatrixAt(i,M4);S.pR.setMatrixAt(i,M4);
  for(let sd=0;sd<2;sd++){L4.makeRotationX(sd?-p.sw:p.sw);L4.setPosition(sd?.1:-.1,.84,0);L4.premultiply(M4);S.pL.setMatrixAt(si+sd,L4);L4.makeRotationX(sd?p.B:p.A);L4.setPosition(sd?.27:-.27,1.42,0);L4.premultiply(M4);S.pA.setMatrixAt(si+sd,L4)}}
 for(const m of[S.pT,S.pH,S.pR,S.pL,S.pA])m.instanceMatrix.needsUpdate=true}
const R2=Math.random;
function updCrowd(dt,t){const f=S.fans,A=.012+S.noise*.1,a1=S.fTor.instanceMatrix.array,a2=S.fHead.instanceMatrix.array,b=S.fBase,wv=S.wave,wp=(wv.t*16)%SL;
 for(let i=0;i<f.length;i++){const q=f[i];let w=Math.sin(t*(2+(q.ph%1.3))+q.ph),bob=w*(q.st?(.04+A*2.2):(.006+A*.25));if(wv.on>0){const ds=Math.min(ab(q.s-wp),SL-ab(q.s-wp)),k=Math.max(0,1-ds/14);bob+=k*k*.7}a1[i*16+13]=b[i*2]+bob;a2[i*16+13]=b[i*2+1]+bob*1.1}
 S.fTor.instanceMatrix.needsUpdate=true;S.fHead.instanceMatrix.needsUpdate=true}
/* ================= actions ================= */
const put=(x,z,yaw,lv)=>{S.lv=lv||0;S.ramp=null;S.rampAngle=null;S.link=null;S.seat=null;ACT=null;S.run=null;me.x=x;me.z=z;me.v=0;me.y=0;me.vy=0;me.air=false;if(yaw!==undefined)me.yaw=camYaw=yaw;S.H=fyOf(S.lv,x,z);S.world.position.y=-S.H;S.sitOff=0;ins.segs=S.segs[S.lv]||[]};
const faceMid=(x,z)=>Math.atan2(-x,z);
const bump=()=>{const o=S.noise;S.noise=Math.min(1.05,S.noise+.14);S.noiseShow=3.5;blip(260+S.noise*260,.07);if(o<.5&&S.noise>=.5)chime([392,523]);if(o<.9&&S.noise>=.9){chime([523,659,784]);toast('The whole bowl is on its feet.',2.2);try{if(typeof roar==='function')roar()}catch{}}};
const seatAt=(kind,i,row,label)=>{let x,z,y,lv=0,ox,oz;
 if(kind==='L'){const s=(LB[i]+LB[i+1])/2,d=D0+(row+.42)*DEPL,p=RP(s,d),o=RP(LB[i+1],d);x=p[0];z=p[1];y=Y0L+row*RISL;ox=o[0];oz=o[1]}
 else if(kind==='S'){x=(SB[i]+SB[i+1])/2;z=AZ+D0+(row+.42)*DEPL;y=Y0L+row*RISL;ox=SB[i+1];oz=z}
 else{const s=(UB[i]+UB[i+1])/2,d=DU0+(row+.42)*DEPU,p=RP(s,d),o=RP(UB[i+1],d);x=p[0];z=p[1];y=YU0+row*RISU;ox=o[0];oz=o[1];lv=2}
 S.lv=lv;S.ramp=null;S.rampAngle=null;S.link=null;S.sitT=0;S.run=null;ACT=null;S.seat={x,z,y,out:{x:ox,z:oz,lv},label};me.x=x;me.z=z;me.v=0;me.y=0;me.vy=0;me.yaw=camYaw=faceMid(x,z);S.H=y;S.sitOff=.34;S.world.position.y=-(y-.34);ins.segs=S.segs[lv];toast(label+'. Walk to stand up. Press E to make some noise.',4.5)};
const standUp=()=>{const o=S.seat&&S.seat.out;S.seat=null;S.sitOff=0;if(o)put(o.x,o.z,me.yaw,o.lv)};
const suiteAt=(num)=>{const sp=S.spots.find(q=>q.k==='suite'&&q.num===num);if(!sp)return;const w=sp.x<0?PI/2:-PI/2;put(sp.x,sp.z,w,2);toast('Suite '+num+'. Warm lights, a very big window. Walk out the door when you are ready.',4.5)};
const gateOut=(k)=>{const g=GATES.find(q=>q.key===k);return g?{x:g.x,z:g.z,y:typeof Y==='function'?Y(g.x,g.z):0,yaw:Math.atan2(g.x-FC[0],-(g.z-FC[1]))}:{x:me.x,z:me.z,y:me.y,yaw:me.yaw}};
const leaveAt=(k)=>{ACT=null;ins.out=gateOut(k);leave()};
const fire=()=>{const m=S.smk;if(!m||m.cd>0)return;m.cd=6;m.t=0;toast('Ready on the cannon. Cover your ears!',1.2);blip(520,.08);setTimeout(()=>blip(520,.08),380)};
const boom=()=>{const m=S.smk;m.boom=1.6;m.rec=1;blip(70,.5);blip(48,.7);S.noise=1.05;S.noiseShow=4;S.game.h+=7;S.fx=3.4;S.fxText='TOUCHDOWN TEXAS';m.puffs.forEach((p,i)=>{p.userData={a:1,x:m.x+(i-4)*.25,y:1.5,z:m.z-2.6,vx:(R2()-.5)*2,vy:.6+R2()*.8,vz:-1-R2()*2.2};p.material.opacity=.7;p.visible=true});chime([392,523,659]);try{if(typeof roar==='function')roar()}catch{}};
const readSmokey=()=>{if(typeof SMOKEY!=='undefined'&&SMOKEY&&typeof SMOKEY.card==='function'){mode='card';release();try{SMOKEY.card()}catch{mode='play'}}else toast('Smokey the Cannon: fired by the Texas Cowboys after Texas scores.',5)};
const showCard=(c)=>{mode='card';release();sheet(`<h2>${esc(c.t)}</h2><p>${esc(c.tx)}</p>`,[['Close',()=>{mode='play'}]])};
const runOut=()=>{S.run={t:0,dur:4.4};put(TUNX[0]/2+TUNX[1]/2,89,0,4);S.run={t:0,dur:4.4};S.noise=1.05;S.noiseShow=5;S.fx=4.4;S.fxText='HOOK EM';toast('The tunnel is dark. The crowd is a wall of sound.',2.2);chime([262,330,392,523]);try{if(typeof roar==='function')roar()}catch{}};
const startWave=()=>{S.wave.on=16;S.wave.t=0;toast('The wave starts in the student section and goes all the way around.',3.5)};
const lightBoard=()=>{S.fx=4;S.fxText='LIGHT IT UP';chime([523,659,784,1047]);toast('The board lights up.',2.2)};
const setCrowd=(on)=>{S.crowdOn=on;S.fTor.visible=S.fHead.visible=S.bust.visible=on;for(const p of S.PP)if(p.gd)p.hide=!on&&!(p.role==='groundskeeper')&&p.role!=='receiver'&&false;toast(on?'Game day. The bowl is full.':'Empty stadium. A quiet Tuesday.',2.6)};
/* kick and pass minigames on the field */
const startKick=()=>{ACT={k:'kick',n:0,made:0,ph:'ready',t:0,fl:0,yd:[22,27,32,37,42]};kickSpot()};
const kickSpot=()=>{const a=ACT,zy=-54.86+a.yd[a.n]*.9144;put(0,zy+1.6,0,0);ACT=a;toast(`Kick ${a.n+1} of 5: ${a.yd[a.n]} yards. Press E, then E again when the marker is in the green.`,3.4)};
const meterStr=(t)=>{const m=Math.sin(t*3.4),p=Math.round((m+1)/2*14);let s='';for(let i=0;i<15;i++)s+=i===p?'|':(i>=5&&i<=9?'=':'-');return '['+s+']'};
const kickPress=()=>{const a=ACT;if(!a||a.fl>0)return;if(a.ph==='ready'){a.ph='meter';a.tt=0;return}
 const m=Math.sin(a.tt*3.4),q=1-ab(m),zy=-54.86+a.yd[a.n]*.9144;a.ok=Math.random()<clamp(.1+.9*Math.pow(q,1.5)-a.yd[a.n]*.004,.05,.95);a.fl=1.5;a.t=0;a.ph='fly';a.p0=[me.x,me.z];a.side=m;blip(220,.08)};
const startPass=()=>{put(12,26,0,0);ACT={k:'pass',n:0,made:0,ph:'ready',fl:0,t:0};S.rec.hide=false;S.rec.dir=1;S.rec.z=4;S.rec.x=-14;toast('Five throws. The receiver runs across the field. Press E to throw, and lead him.',4)};
const passPress=()=>{const a=ACT;if(!a||a.fl>0)return;a.fl=.9;a.tx=S.rec.x;a.tz=S.rec.z;a.p0=[me.x,me.z];a.t=0;a.n++;blip(300,.06)};
const endAct=()=>{if(ACT&&ACT.k==='pass')S.rec.hide=true;ACT=null;S.kb.visible=false};
/* menus */
const menu=()=>{mode='card';release();const b=(t,f)=>[t,()=>{mode='play';f()}];
 const secs=(title,items)=>{mode='card';release();sheet(`<h2>${title}</h2><p>Pick a section. The aisle stairs are steep.</p>`,[...items,b('Back',menu)])};
 const L=(a,z2)=>{const o=[];for(let i=a;i<z2;i++)o.push(b('Section '+(i+1),()=>seatAt('L',i,i>=8&&i<24?16:18,'Section '+(i+1))));return o};
 const sec=(lbl,kind,a,z2,num,row)=>{const o=[];for(let i=a;i<z2;i++)o.push(b(lbl+num(i),()=>seatAt(kind,i,row,lbl+num(i))));return o};
 const placesM=()=>{mode='card';release();sheet('<h2>Places</h2><p>Elevators and ramps reach every level.</p>',[b('Field level',()=>put(0,34,0,0)),b('Concourse (west)',()=>put(gateSpot.W.x,gateSpot.W.z,PI/2,1)),...DKR_RAMPS.map(r=>b('Ramp '+r.id+', Level 1',()=>{const q=rampSpot(r);put(q.x,q.z,q.yaw+PI,1)})),b('Team lobby',()=>put(-60,72,0,1)),b('Hall of Fame',()=>put(0,-122,0,1)),b('Timeline rotunda',()=>put(0,-150,0,1)),b('Locker room',()=>put(-34,86,0,4)),b('Players tunnel',()=>put(-9.2,90,0,4)),b('Suite level',()=>put(-75.6,30,0,2)),b('Press box',()=>put(-70.8,3,PI/2,2)),b('Upper deck, west',()=>{const p=RP(VS-20,DU0+10);put(p[0],p[1],PI/2,2)}),b('South end zone suites',()=>put(50,104,0,5)),b('Back',menu)])};
 sheet('<h2>Darrell K Royal Texas Memorial Stadium</h2><p>About 100,000 seats. Pick a view or an action.</p>',[
  b('Walk onto the field',()=>put(0,36,0,0)),
  b('Sit: west sideline (1-8)',()=>secs('West sideline',sec('Section ','L',0,8,i=>i+1,12))),
  b('Sit: north horseshoe (9-24)',()=>secs('North horseshoe',sec('Section ','L',8,24,i=>i+1,12))),
  b('Sit: east sideline (25-32)',()=>secs('East sideline',sec('Section ','L',24,32,i=>i+1,12))),
  b('Sit: south end zone (33-39)',()=>secs('South end zone',sec('Section ','S',0,7,i=>33+i,10))),
  b('Student section (north-east)',()=>seatAt('L',18,10,'Student section')),
  b('Upper deck: west and north',()=>secs('Upper deck',sec('Upper deck ','U',0,23,upNum,8))),
  b('Upper deck: east',()=>secs('Upper deck east',sec('Upper deck ','U',23,32,upNum,8))),
  b('A suite',()=>{mode='card';release();sheet('<h2>Suites</h2><p>West and east sides, plus the press box.</p>',[...[801,803,805,807,810,901,903,905,907,910].map(n=>b('Suite '+n,()=>suiteAt(n))),b('Press box',()=>put(-70.8,3,PI/2,2)),b('Back',menu)])}),
  b('Places and elevators',placesM),
  b(S.crowdOn?'Empty the stadium':'Game day crowd',()=>setCrowd(!S.crowdOn)),
  b('Start the wave',startWave),b('Light the board',lightBoard),b('Never mind',()=>{})])};
/* ================= per frame ================= */
let GBB2=0;
function chatTick(dt){S.ch=(S.ch||0)-dt;for(const q of GBB){q.t-=dt;if(q.n){if(q.t<0){q.b.s.visible=false;q.n.mute=6;q.n=null}else{q.b.s.position.set(q.n.x,q.n.y-S.H+2.45,q.n.z);fitB(q.b)}}}
 if(S.ch>0||S.seat)return;S.ch=3+Math.random()*2;const q=GBB.find(q=>!q.n);if(!q)return;const c=S.PP.filter(p=>p.talk&&!p.hide&&!(p.mute>0)&&!GBB.some(g=>g.n===p)).map(p=>[hyp(p.x-me.x,p.z-me.z),p]).filter(a=>a[0]<13&&a[0]>.8&&ab(a[1].y-S.H)<4.5).sort((a,b)=>a[0]-b[0]).slice(0,4);if(!c.length)return;const n=pick(c)[1];q.n=n;q.t=3.8;q.b.s.visible=true;write(q.b,deal('dkr'));for(const x of S.PP)if(x.mute>0)x.mute-=2}
function tick(){if(!S||!ins||ins.scene!==S.scene)return null;const now=performance.now()/1000,dt=Math.min(.1,S.last?now-S.last:.016);S.last=now;S.t+=dt;const t=S.t;
 if(S.run){const r=S.run;r.t+=dt;const k=clamp(r.t/r.dur,0,1),e=k*k*(3-2*k);me.x=(TUNX[0]+TUNX[1])/2;me.z=89+(40-89)*e;me.v=0;me.yaw=camYaw=0;if(r.t>.1)me.yaw=0;S.noise=1.05;if(k>=1){S.run=null;toast('You are on the field. Hook em.',2.4)}}
 if(!S.seat){updateRamps();const n=S.rampAngle===null?nextLv(S.lv,me.x,me.z):S.lv;if(n!==S.lv){S.lv=n;ins.segs=S.segs[n]||[]}}
 if(S.seat){S.sitT+=dt;if(S.sitT>.7&&me.v>1.2)standUp();else{me.x=S.seat.x;me.z=S.seat.z}}
 const target=S.seat?S.seat.y:S.rampAngle===null?fyOf(S.lv,me.x,me.z):S.ramp.y(S.rampAngle);S.H+=(target-S.H)*Math.min(1,dt*(S.seat?6:13));if(ab(S.H-target)<.01)S.H=target;S.world.position.y=-(S.H-(S.sitOff||0));ins.hi=S.rampAngle===null?Math.max(2.6,ceilAt(S.lv,me.x,me.z)-S.H):3.1;ins.n=S.lv===0?0:S.lv===4?-1:S.lv;
 if(S.seat){me.L.rotation.x=me.R.rotation.x=1.4;me.A.rotation.x=me.B.rotation.x=.9+Math.sin(t*8)*S.noise*1.4}
 {const g=S.game;g.ev+=dt;if(g.ev>=1){g.ev-=1;g.clock=g.clock>0?g.clock-1:900;g.play=g.play>0?g.play-1:25;if(g.clock%23===0){if(Math.random()<.55)g.h+=Math.random()<.3?3:7;else g.v+=Math.random()<.3?3:7}}}
 S.noise=Math.max(0,S.noise-dt*.17);S.noiseShow=Math.max(0,S.noiseShow-dt);S.fx=Math.max(0,(S.fx||0)-dt);if(S.wave.on>0){S.wave.on-=dt;S.wave.t+=dt}
 S.drawT-=dt;if(S.drawT<=0){S.drawT=.15;drawBoard()}S.ribbonTex.offset.x=(t*.04)%1;
 updPersons(dt,t);S.crowdT=(S.crowdT||0)+1;if(S.crowdT%2===0&&S.crowdOn)updCrowd(dt,t);
 for(let i=0;i<S.flags.length;i++){}
 for(const [i,sp] of S.smoke.entries()){sp.position.x=-9.2+Math.sin(t*.6+i)*1.2;sp.position.y=.8+((t*.15+i*.13)%1)*1.6;sp.material.opacity=.12+.06*Math.sin(t+i)}
  {const m=S.smk;if(m){if(m.cd>0){m.cd-=dt;m.t+=dt;if(!m.shot&&m.t>=.9){m.shot=1;boom()}}else m.shot=0;
  m.rec=Math.max(0,(m.rec||0)-dt*1.4);m.bar.position.z=-.3+m.rec*.8;m.boom=Math.max(0,(m.boom||0)-dt*4);m.fl.material.opacity=Math.min(1,m.boom||0);m.fl.visible=m.boom>.02;
  for(const p of m.puffs){const u=p.userData;if(u&&u.a>0){u.x+=u.vx*dt;u.y+=u.vy*dt;u.z+=u.vz*dt;u.a-=dt*.25;p.position.set(u.x,u.y,u.z);const sz=1.6+(1-u.a)*5;p.scale.set(sz,sz,1);p.material.opacity=Math.max(0,u.a*.6);p.visible=true}else p.visible=false}}}
 /* minigames */
 const a=ACT;if(a){if(S.lv!==0){endAct()}else if(a.k==='kick'){a.tt=(a.tt||0)+dt;if(a.ph==='meter'){a.mt=(a.mt||0)-dt;if(a.mt<=0){a.mt=.12;toast(meterStr(a.tt),.3)}}
  if(a.fl>0){a.t+=dt;const k=clamp(a.t/1.5,0,1),gz=-57.4,sx=a.side*6*(k);S.kb.visible=true;S.kb.position.set(a.p0[0]+(a.ok?0:a.side*7)*k,.4+Math.sin(k*PI)*(7+Math.abs(gz-a.p0[1])*.06),a.p0[1]+(gz-a.p0[1])*k);a.fl-=dt;
   if(a.fl<=0){S.kb.visible=false;if(a.ok){a.made++;chime([523,659]);toast('It is good. '+a.made+' of '+(a.n+1),1.8)}else toast('Wide of the post. '+a.made+' of '+(a.n+1),1.8);a.n++;a.ph='ready';if(a.n>=5){toast(`${a.made} of 5. ${a.made>=3?'Reliable. Coach would approve.':'The goalposts are very narrow today.'}`,3.4);endAct();put(0,36,0,0)}else kickSpot2()}}}
  else if(a.k==='pass'){const r=S.rec;r.x+=r.dir*4.6*dt;if(r.x>15)r.dir=-1;if(r.x<-15)r.dir=1;r.yaw=r.dir>0?PI/2:-PI/2;r.ph+=dt*9;const s=Math.sin(r.ph);r.sw=s*.9;r.A=-s*.7;r.B=s*.7;
   if(a.fl>0){a.t+=dt;const k=clamp(a.t/.9,0,1);S.kb.visible=true;S.kb.position.set(a.p0[0]+(a.tx-a.p0[0])*k,1.5+Math.sin(k*PI)*3,a.p0[1]+(a.tz-a.p0[1])*k);a.fl-=dt;
    if(a.fl<=0){S.kb.visible=false;if(Math.abs(r.x-a.tx)<2){a.made++;chime([523,659]);toast('Caught! '+a.made+' of '+a.n,1.8)}else toast('Incomplete. Lead him a little. '+a.made+' of '+a.n,1.8);if(a.n>=5){toast(`${a.made} of 5. ${a.made>=3?'Heisman buzz.':'The receiver is faster than he looks.'}`,3.4);endAct()}}}}}
 chatTick(dt);
 return prompt()}
const kickSpot2=()=>{const a=ACT;if(!a)return;const zy=-54.86+a.yd[a.n]*.9144;me.x=0;me.z=zy+1.6;me.yaw=camYaw=0;toast(`Kick ${a.n+1} of 5: ${a.yd[a.n]} yards. Press E, then E again in the green.`,3)};
function prompt(){
 if(S.run)return null;
 if(S.seat)return['E  Make some noise  (walk to stand up)',bump];
 if(ACT&&ACT.k==='kick'){if(ACT.fl>0)return null;return ACT.ph==='meter'?['E  Kick now',kickPress]:[`E  Line up the kick  (${ACT.made}/${ACT.n})`,kickPress]}
 if(ACT&&ACT.k==='pass'){if(ACT.fl>0)return null;return[`E  Throw  (${ACT.made}/${ACT.n})`,passPress]}
 const B=S.bld;
 if(S.rampAngle!==null)return null;
 if(S.lv===1)for(const {key,n} of GATES){const g=B['gate'+key];if(g&&hyp(g.p[0]-me.x,g.p[1]-me.z)<4.2)return['E  Exit • '+n,()=>leaveAt(key)]}
 if(S.lv===4){for(const sp of S.spots){if(sp.lv!==4)continue;if(hyp(sp.x-me.x,sp.z-me.z)<sp.r){if(sp.k==='run')return['E  Run out of the tunnel',runOut];if(sp.k==='tap')return['E  Tap the horns plaque',()=>{toast('You tap the plaque. Luck, speed, swagger.',2.6);chime([392,523]);S.noise=Math.min(1,S.noise+.3)}]}}}
 if(S.lv===0){for(const sp of S.spots){if(sp.lv!==0)continue;if(hyp(sp.x-me.x,sp.z-me.z)<sp.r){if(sp.k==='smokey')return S.smk.cd>0?null:['E  Fire Smokey the Cannon',fire];if(sp.k==='smokeyCard')return['E  Read about Smokey and the Cowboys',readSmokey];if(sp.k==='bevo')return['E  Say hello to Bevo',()=>toast('Bevo is the live mascot. Stay behind the handlers and keep your hands to yourself.',4)]}}
  if(hyp(me.x-0,me.z+18)<4)return['E  Kick a field goal',startKick];if(hyp(me.x-12,me.z-26)<4)return['E  Throw a pass',startPass];
  if(hyp(me.x+9,me.z+40)<3)return['E  Make some noise',bump]}
 for(const sp of S.spots)if(sp.k==='elev'&&sp.lv===S.lv&&hyp(sp.x-me.x,sp.z-me.z)<sp.r)return['E  Elevator and views',menu];
 for(const c of S.cards)if(c.lv===S.lv&&hyp(c.x-me.x,c.z-me.z)<2.6)return['E  Read: '+c.t,()=>showCard(c)];
 let near=null,nd=2.7;for(const p of S.PP)if(p.talk&&!p.hide){const d=hyp(p.x-me.x,p.z-me.z);if(d<nd&&ab(p.y-S.H)<2.4){nd=d;near=p}}
 if(near)return['E  Talk to the '+near.role,()=>{toast(near.role+': '+(near.say?near.say[Math.random()*near.say.length|0]:deal('dkr')),5)}];
 for(const sp of S.spots)if(sp.k==='run2')return null;
 if(S.lv===1){let nearP=false;for(const q of S.bld.portals)if(hyp(q.p[0]-me.x,q.p[1]-me.z)<3.2)nearP=true;if(nearP||hyp(me.x+60,me.z-72)<5)return['E  Choose a seat or a view',menu]}
 if(S.lv===0&&(kind0(me.x,me.z)==='R'?ringOf(me.x,me.z).d<2.2:me.z>AZ&&me.z<AZ+2.5))return['E  Choose a seat or a view',menu];
 if(S.lv===0&&me.z<-30&&ab(me.x)<20)return['E  Choose a seat or a view',menu];
 if(S.lv===2&&S.H>SLY-.3){const d=me.x<-60?0:1;for(const sp of S.spots)if(sp.k==='club'&&hyp(sp.x-me.x,sp.z-me.z)<sp.r)return['E  Choose a seat or a view',menu]}
 return null}
/* ================= enter / leave / hooks ================= */
const nearGate=()=>{let b=null,bd=1e9;for(const g of GATES){const d=hyp(g.x-me.x,g.z-me.z);if(d<bd){bd=d;b=g}}return b};
function enter(opt){opt=opt||{};if(typeof T==='undefined'||!T.Scene)return false;
 const gk=opt.gate||nearGate()?.key||'W';
 try{build()}catch(e){console.warn('DKR interior build failed',e);S=null;return false}
 const sc=S.scene,keep=ins?ins.out:gateOut(gk);if(ins)dispose();hideBubbles();st.fly=false;speedUi();
 GBB=[0,1].map(i=>({b:bubble(i?'#14233a':'#bf5700'),n:null,t:0}));for(const q of GBB){q.b.s.removeFromParent();sc.add(q.b.s);q.b.s.visible=false}
 S.kb=new T.Mesh(new T.SphereGeometry(.16,8,6),new T.MeshBasicMaterial({color:'#8a4a1c'}));S.kb.visible=false;S.world.add(S.kb);S.rec.hide=true;
 sc.add(me.g);ACT=null;
 ins={k:'DKR',b:{name:'Darrell K Royal Texas Memorial Stadium'},f:{},list:[1],out:keep,want:null,n:1,len:120,segs:[],cells:[],hi:6,tick,scene:sc};
 st.ride=0;me.sc.visible=false;$('mini').hidden=true;
 if(opt.field)put(0,36,0,0);else{const g=gateSpot[gk]||gateSpot.W;put(g.x,g.z,g.yaw+PI,1)}
 drawBoard();toast(opt.field?'On the field at Darrell K Royal Texas Memorial Stadium. Walk to the wall and press E to pick a seat.':'Inside DKR. About 100,000 seats. Take a portal to your section, follow the ramps up, or press E at a portal for the full menu.',5);return true}
function dkrAct(){if(ins||st.fly||st.leg)return null;const g=nearGate();if(!g||hyp(g.x-me.x,g.z-me.z)>=6)return null;
 return['E  Enter DKR • '+g.n,()=>{mode='card';release();const k=g.key;sheet('<h2>Darrell K Royal Texas Memorial Stadium</h2><p>Inside: concourses, portals into every section, suites, the press box, the Hall of Fame, the locker room and the tunnel.</p>',[[hallGates.some(h=>h.key===k)?'Enter Hall of Fame':'Enter concourse',()=>{mode='play';if(!DKRI.enter({gate:k}))goFld(g)}],['Field',()=>{mode='play';if(!DKRI.enter({gate:k,field:true}))goFld(g)}],['Never mind',()=>{mode='play'}]])}]}
const goFld=(g)=>{/* fallback: the old outdoor 'Go onto the field' */const t=TUN.slice().sort((a,b)=>Math.hypot(a.x-g.x,a.z-g.z)-Math.hypot(b.x-g.x,b.z-g.z))[0];st.ride=0;me.sc.visible=false;place({x:t.x+t.nx*2,z:t.z+t.nz*2},Math.atan2(t.nx,-t.nz));toast('You are on the field at DKR. Press G for game day.',3.5);chime([392,523,659,784])};
return{enter,tick,dkrAct,fyOf,ceilAt,nextLv,ringOf,RP,get S(){return S},build:()=>S,ent:{LCY,SLY,GATES:gateSpot,LB,UB,SB,RMP,TUNX,AX,AZ,DC0,DC1,DU0,CEIL2,f0,f2},test:{put,seatAt,menu,ramps:DKR_RAMPS}}
})();
window.__dkr=DKRI;
CUSTOM_IN.DKR=(room)=>{const ok=DKRI.enter({});return ok!==false};
function dkrAct(){return DKRI.dkrAct()}
{const _ga=gymAct;gymAct=function(){const r=_ga();if(r)return r;try{return dkrAct()}catch{return null}}}
}
