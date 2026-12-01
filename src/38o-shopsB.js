/* ---------- shopsB: hand-built Drag fronts (Hole in the Wall 2538, the old Varsity Theatre block with its film mural and CVS, University Co-op 2246, Target + CVS in Dobie Twenty21 at 2021).
   Every front is laid on the true edge of the mapped building, picked by a point at runtime. Original drawing, plain lettering, no logos, the murals are original scenes in the same spirit.
   Evidence and what was seen: data-prep/shops-B.md. SHB exports the frames for 59g-shopsB.js. ---------- */
const SHB={};
{
const cc=h=>C(h),NZ=[0,1,0];
const Q=(g,a,b,c,d,n,col,uv=[0,1,0,1])=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],k=(u[1]*v[2]-u[2]*v[1])*n[0]+(u[2]*v[0]-u[0]*v[2])*n[1]+(u[0]*v[1]-u[1]*v[0])*n[2];k>=0?g.quad(a,b,c,d,n,col,...uv):g.quad(d,c,b,a,n,col,uv[1],uv[0],uv[2],uv[3])};
const inP=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const bAt=(x,z)=>blds.find(b=>inP(b.poly,x,z));
/* frame of the building edge whose outward normal points along (dx,dz): u runs to the viewer's right, d outward, h up from the high ground at the wall */
const mkF=(b,dx,dz)=>{let best=null;const p=b.poly;for(let i=0;i<p.length;i++){const a=p[i],c=p[(i+1)%p.length],L=Math.hypot(c[0]-a[0],c[1]-a[1]);if(L<6)continue;const nx=(c[1]-a[1])/L,nz=-(c[0]-a[0])/L;if(nx*dx+nz*dz>.8&&(!best||L>best.L))best={a,c,L,nx,nz}}
 if(!best)return null;const{c,L,nx,nz}=best,tx=nz,tz=-nx,o=c;let hi=-1e9,lo=1e9;for(let u=0;u<=L;u+=2){const y=Y(o[0]+tx*u+nx*.3,o[1]+tz*u+nz*.3);hi=Math.max(hi,y);lo=Math.min(lo,y)}
 const F={b,L,n:[nx,0,nz],t:[tx,0,tz],o,yb:hi,ymin:lo,P:(u,d,h)=>[o[0]+tx*u+nx*d,F.yb+h,o[1]+tz*u+nz*d],xz:(u,d)=>[o[0]+tx*u+nx*d,o[1]+tz*u+nz*d],low:-(hi-lo)-.4};return F};
const KIT=F=>{const nl=[-F.t[0],0,-F.t[2]],nr=F.t;
 return{W:(g,u0,u1,h0,h1,d,col,uv)=>Q(g,F.P(u0,d,h0),F.P(u0,d,h1),F.P(u1,d,h1),F.P(u1,d,h0),F.n,cc(col),uv),
 BX(g,u0,u1,h0,h1,d0,d1,col){const c=cc(col);Q(g,F.P(u0,d1,h0),F.P(u0,d1,h1),F.P(u1,d1,h1),F.P(u1,d1,h0),F.n,c);Q(g,F.P(u0,d0,h1),F.P(u0,d1,h1),F.P(u1,d1,h1),F.P(u1,d0,h1),NZ,c);Q(g,F.P(u0,d0,h0),F.P(u0,d0,h1),F.P(u0,d1,h1),F.P(u0,d1,h0),nl,c);Q(g,F.P(u1,d0,h0),F.P(u1,d0,h1),F.P(u1,d1,h1),F.P(u1,d1,h0),nr,c)},
 SL(g,u0,u1,hh,hl,d,col){const c=cc(col),k=Math.hypot(hh-hl,d)||1,n=[F.n[0]*(hh-hl)/k,d/k,F.n[2]*(hh-hl)/k];Q(g,F.P(u0,.08,hh),F.P(u1,.08,hh),F.P(u1,d,hl),F.P(u0,d,hl),n,c);for(const[u,nn]of[[u0,nl],[u1,nr]]){const a=F.P(u,.08,hh),b=F.P(u,d,hl),e=F.P(u,.08,hl);g.tri(a,b,e,nn,c);g.tri(a,e,b,[-nn[0],0,-nn[2]],c)}}}};
const atlas=(W,H,fn)=>{let tex=canvas(W,H,(g,w,h)=>{fn((x,y,rw,rh,draw)=>{g.save();g.translate(x,y);g.beginPath();g.rect(0,0,rw,rh);g.clip();draw(g,rw,rh);g.restore()},g)});return{tex,uv:(x,y,w,h)=>[x/W,(x+w)/W,1-(y+h)/H,1-y/H]}};
const FONT='"Public Sans",Arial,sans-serif';
const addTex=(G,tex,glow)=>addG(G,new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,emissive:glow||0x1a1a1a,emissiveMap:glow?tex:null}),false);
const vmat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
const road=(x,z)=>typeof onRoadAt==='function'&&onRoadAt(x,z,.3);
const hoop=(K,G,F,u,d)=>{K.BX(G,u-.4,u-.35,0,.85,d,d+.05,'#3a3d40');K.BX(G,u+.35,u+.4,0,.85,d,d+.05,'#3a3d40');K.BX(G,u-.4,u+.4,.8,.85,d,d+.05,'#3a3d40')};

/* ===== Hole in the Wall, 2538 Guadalupe ===== */
try{const b=bAt(-213,-437),F=b&&mkF(b,1,0);if(!F)throw'no face';
 const L=F.L,H=Math.max(5.6,b.roof-F.yb),G=new Geo(),TG=new Geo(),K=KIT(F),low=F.low;
 K.W(G,0,L,low,1,.08,'#3c2a1f');K.W(G,0,L,1,H,.08,'#f0cf12');K.BX(G,-.04,L+.04,H,H+.45,0,.42,'#d3b30c');
 K.BX(G,.7,5.1,.95,3.5,.08,.17,'#4a3022');K.W(G,.9,4.9,1.15,3.3,.19,'#14181b');K.W(G,2.5,2.8,1.15,3.3,.2,'#252d33');K.W(G,3.1,3.6,2.3,2.6,.21,'#d6362c');
 K.BX(G,5.35,7.05,0,2.75,.08,.2,'#2b1c13');
 K.BX(G,7.3,9.4,.95,3.1,.08,.17,'#4a3022');K.W(G,7.5,9.2,1.15,2.9,.19,'#1a1d20');K.W(G,7.65,8.05,1.5,2.35,.21,'#e8e3d0');K.W(G,8.15,8.55,1.75,2.55,.21,'#b52a2a');K.W(G,8.65,9.05,1.4,2.15,.21,'#3d6d9c');
 const A=atlas(2048,1024,(R)=>{
  R(0,0,1024,420,(g,w,h)=>{g.fillStyle='#f0cf12';g.fillRect(0,0,w,h);g.strokeStyle='#fff8e0';g.lineWidth=10;g.beginPath();g.moveTo(40,h-20);g.lineTo(40,150);g.arc(w/2,150,w/2-40,Math.PI,0);g.lineTo(w-40,h-20);g.stroke();
   const sk=[['#8a2336',60,130,170],['#e08a2e',200,200,100],['#d2557f',310,110,140],['#c9a36a',430,180,120],['#8a2336',560,70,190],['#e08a2e',690,160,110],['#d2557f',800,120,130],['#c9a36a',900,190,90]];
   for(const[c,x,y,bw]of sk){g.fillStyle=c;g.fillRect(x,y+20,bw,h-y-30);g.fillStyle='rgba(255,236,180,.8)';for(let wy=y+34;wy<h-50;wy+=34)for(let wx=x+12;wx<x+bw-18;wx+=30)g.fillRect(wx,wy,15,20)}
   g.fillStyle='#fff8e0';g.beginPath();g.arc(120,70,28,0,7);g.fill();g.fillStyle='#4a90b8';g.fillRect(40,h-26,w-80,8)});
  R(0,430,640,340,(g,w,h)=>{g.fillStyle='#f2d21a';g.fillRect(0,0,w,h);g.fillStyle='rgba(150,110,0,.28)';for(let x=0;x<w;x+=16)g.fillRect(x,0,5,h);g.strokeStyle='#2e7d46';g.lineWidth=14;g.beginPath();g.ellipse(w/2,130,190,62,0,0,7);g.stroke();g.fillStyle='#b0287a';g.textAlign='center';g.textBaseline='middle';g.font='900 70px '+FONT;g.fillText('HOLE IN THE WALL',w/2,128,w-60);g.fillStyle='#2a2216';g.font='800 40px '+FONT;g.fillText('ARCADE RESTAURANT',w/2,262,w-50)});
  R(660,430,640,230,(g,w,h)=>{g.fillStyle='#d8cf34';g.fillRect(0,0,w,h);g.fillStyle='rgba(120,100,0,.25)';for(let x=0;x<w;x+=16)g.fillRect(x,0,5,h);g.fillStyle='#4a3f50';g.textAlign='center';g.textBaseline='middle';g.font='900 54px '+FONT;g.fillText('WHEN YOU’RE HERE',w/2,70,w-50);g.fillText('YOU’RE HOLE',w/2,150,w-50)});
  R(0,800,1024,60,(g,w,h)=>{g.fillStyle='#101010';g.fillRect(0,0,w,h);g.fillStyle='#d8b24a';g.font='800 34px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('2538 GUADALUPE ST. AUSTIN, TX',w/2,26,w-40);for(let x=0;x<w;x+=26){g.beginPath();g.arc(x+13,h-6,13,0,Math.PI);g.fill()}});
  R(1100,0,200,330,(g,w,h)=>{g.fillStyle='#7b4e2c';g.fillRect(0,0,w,h);g.strokeStyle='#5a381d';g.lineWidth=3;for(let x=26;x<w;x+=34){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}g.fillStyle='#2b1c13';g.beginPath();g.ellipse(w/2,95,38,56,0,0,7);g.fill();g.fillStyle='#8fa0a4';g.beginPath();g.ellipse(w/2,95,30,48,0,0,7);g.fill();g.fillStyle='#d8b24a';g.fillRect(w-34,h*.5,10,18)});
  R(1100,360,200,260,(g,w,h)=>{g.fillStyle='#1d2420';g.fillRect(0,0,w,h);g.strokeStyle='#8b6a3c';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8);g.fillStyle='#f1eee4';g.textAlign='center';g.textBaseline='middle';g.font='800 34px '+FONT;g.fillText('OPEN',w/2,50,w-30);g.font='700 22px '+FONT;g.fillText('FOOD',w/2,110);g.fillText('ARCADE',w/2,150);g.fillText('LIVE MUSIC',w/2,190,w-30)});
  R(660,700,520,52,(g,w,h)=>{g.fillStyle='#101010';g.fillRect(0,0,w,h);g.fillStyle='#d8b24a';for(let x=0;x<w;x+=26){g.beginPath();g.arc(x+13,h-6,13,0,Math.PI);g.fill()}})});
 const muralH=Math.min(2.6,H-.5-3.75);
 if(muralH>1.2)K.W(TG,.9,6.5,3.75,3.75+muralH,.1,'#ffffff',A.uv(0,0,1024,420));
 K.W(TG,5.5,6.9,0,2.6,.22,'#ffffff',A.uv(1100,0,200,330));
 K.SL(G,.1,6.5,3.5,2.65,1.35,'#121212');K.SL(G,6.5,L+.25,3.1,2.45,1.0,'#121212');
 K.W(TG,.1,6.5,2.3,2.66,1.36,'#ffffff',A.uv(0,800,1024,60));K.W(TG,6.5,L+.25,2.12,2.46,1.01,'#ffffff',A.uv(660,700,520,52));
 const sx=[[7.1,1.9],[9.75,1.9]];if(sx.every(([u,d])=>{const p=F.xz(u,d);return!road(p[0],p[1])})){for(const[u,d]of sx){const p=F.xz(u,d);cyl(G,p[0],Y(p[0],p[1])-.1,p[1],.07,.07,5.1,cc('#2e2e2e'),6)}
 K.BX(G,6.4,10.2,3.55,4.85,1.78,2.04,'#c9b82a');K.W(TG,6.45,10.15,3.6,4.8,2.05,'#ffffff',A.uv(660,430,640,230));
 K.BX(G,6.8,9.95,4.95,6.85,1.78,2.04,'#c9b82a');K.W(TG,6.85,9.9,5,6.8,2.05,'#ffffff',A.uv(0,430,640,340));
 for(const u of[6.6,10.0])K.BX(G,u-.05,u+.05,4.8,5,1.9,1.95,'#2e2e2e')}
 {const p=F.xz(8.5,1.35);if(!road(p[0],p[1])){const a=F.P(7.95,1.5,0),b=F.P(7.95,1.05,1.05),c=F.P(8.75,1.05,1.05),d=F.P(8.75,1.5,0),n=[F.n[0],.4,F.n[2]];Q(TG,a,b,c,d,n,cc('#ffffff'),A.uv(1100,360,200,260));Q(G,a,b,c,d,[-F.n[0],.4,-F.n[2]],cc('#1d2420'))}}
 for(const u of[2.3,3.3,4.3]){const p=F.xz(u,1.25);if(!road(p[0],p[1]))hoop(K,G,F,u,1.25)}
 for(const u of[.6,6.2,9.8]){const p=F.P(u,.3,3.95);cyl(G,p[0],p[1],p[2],.05,.05,.3,cc('#2e2e2e'),6);G.quad(F.P(u-.09,.45,4.25),F.P(u-.09,.45,3.95),F.P(u+.09,.45,3.95),F.P(u+.09,.45,4.25),F.n,cc('#ffe2a0'),0,0,0,0)}
 addG(G,vmat,false);addTex(TG,A.tex,0x555555);SHB.hole=F;SHB.holeOk=true;
}catch(e){console.error('shopsB hole',e)}

/* ===== Calamity and the south patio, 2513 San Antonio ===== */
try{
 const b=blds.find(o=>o.name==='Calamity at Hole in the Wall');
 const west=b&&mkF(b,-1,0),south=b&&mkF(b,0,1);
 if(!west||!south)throw Error('Calamity facades are missing');
 const G=new Geo(),TG=new Geo(),brick='#815849',cap='#726e60';
 const A=atlas(1024,512,(R)=>{
  R(0,0,512,256,(g,w,h)=>{
   g.fillStyle='#ac9076';g.fillRect(0,0,w,h);
   const shades=['#88644f','#946c54','#a77960','#8f5947','#ac8169'];
   for(let y=0,row=0;y<h;y+=11,row++)for(let x=-29+(row%2)*24;x<w;x+=48){
    g.fillStyle=shades[(Math.abs(x*7+row*19)|0)%shades.length];
    g.fillRect(x,y,46,9.4);
   }
  });
  R(0,272,512,112,(g,w,h)=>{
   g.fillStyle='#eec765';g.fillRect(0,0,w,h);
   g.fillStyle='#852f27';g.textAlign='center';g.textBaseline='middle';
   g.font='900 55px '+FONT;g.fillText('CALAMITY',w/2,36);
   g.fillStyle='#292421';g.font='800 23px '+FONT;g.fillText('COFFEE · BAR · KARAOKE',w/2,83);
  });
 });
 for(const [F,isWest] of [[west,true],[south,false]]){
  const K=KIT(F),H=b.roof-F.yb;
  const opening=isWest?clamp((b.entrance[0]-F.o[0])*F.t[0]+(b.entrance[1]-F.o[1])*F.t[2],1.55,F.L-1.55):F.L*.30;
  K.W(TG,0,F.L,F.low,H-.17,.042,'#ffffff',A.uv(0,0,512,256));
  K.BX(G,0,F.L,H-.22,H,0,.16,cap);
  K.BX(G,opening-.78,opening+.78,0,2.40,.06,.14,'#403731');
  K.W(G,opening-.65,opening+.65,.08,2.31,.16,'#242c2b');
  K.BX(G,opening-.06,opening+.06,0,2.34,.16,.19,'#71624e');
  K.BX(G,opening-.91,opening+.91,2.35,2.56,.07,.26,brick);
  if(isWest){
   K.W(TG,opening-1.26,opening+1.26,2.87,3.43,.18,'#ffffff',A.uv(0,272,512,112));
   K.SL(G,opening-1.43,opening+1.43,2.77,2.54,1.05,'#4b4a42');
  }
 }

 // Preserve the open outdoor room between the stage and the neighboring storefront.
 const main=blds.find(o=>o.name==='Hole in the Wall');
 const cover=main&&mkF(main,0,1);
 if(cover){
  const K=KIT(cover),span=Math.min(cover.L-.7,16.1);
  K.SL(G,.23,span,3.25,2.67,2.22,'#8b473d');
  K.BX(G,.23,span,2.54,2.69,2.16,2.24,'#6f352e');
  for(const u of [.36,5.2,10.4,span-.13]){
   if(u>span)continue;
   const [x,z]=cover.xz(u,2.18);
   cyl(G,x,Y(x,z)-.04,z,.055,.055,cover.yb+2.69-Y(x,z),cc('#6f5146'),6);
  }
 }
 for(const [x,z] of [[-237.3,-429.0],[-234.4,-428.75],[-231.2,-428.45],
                       [-237.6,-423.0],[-234.6,-422.75],[-231.6,-422.48]]){
  const y=Y(x,z);
  box(G,x,y+.72,z,1.71,.09,.62,cc('#98704a'),.08);
  for(const dx of [-.65,.65])box(G,x+dx,y,z,.09,.72,.82,cc('#594a3e'),.08);
  for(const side of [-1,1])box(G,x,y+.44,z+side*.51,1.72,.08,.25,cc('#98704a'),.08);
 }
 addG(G,vmat,false);addTex(TG,A.tex);SHB.calamity=west;SHB.calamityOk=true;
}catch(e){console.error('shopsB Calamity',e)}

/* ===== old Varsity Theatre block, 2402 Guadalupe (CVS, mural, rebuilt blade sign) ===== */
try{const b=bAt(-246,-198),F=b&&mkF(b,0,1);if(!F)throw'no face';
 const L=F.L,top0=b.__roof0||b.roof,H0=top0-F.yb,Hb=b.roof-F.yb,G=new Geo(),TG=new Geo(),K=KIT(F),low=F.low,wh='#ebe8e0';
 K.W(G,0,L,low,Hb,.08,wh);
 if(b.__roof0){for(const[u0,u1,h]of[[8,18,H0-1.3],[18,30,H0-.6],[30,L,H0]]){K.BX(G,u0,u1,Hb-.02,h,-15.8,.08,wh);K.BX(G,u0-.02,u1+.02,h,h+.28,-15.8,.2,'#d5d1c7')}K.BX(G,0,8,Hb,Hb+.28,-15.8,.2,'#d5d1c7')}
 else K.BX(G,0,L,Hb,Hb+.28,-.2,.2,'#d5d1c7');
 const A=atlas(2048,1024,(R)=>{
  R(0,0,2048,230,(g,w,h)=>{g.fillStyle=wh;g.fillRect(0,0,w,h);
   const scene=(k,x,y,fw,fh)=>{g.save();g.translate(x,y);g.fillStyle='#10161c';g.fillRect(-5,-5,fw+10,fh+10);g.beginPath();g.rect(0,0,fw,fh);g.clip();const gr=g.createLinearGradient(0,0,0,fh);gr.addColorStop(0,['#dfe7ee','#c8d3de','#e9e4d8','#bcc8d6','#d4dde6','#e3e0d6','#c3ceda'][k%7]);gr.addColorStop(1,'#7e93a8');g.fillStyle=gr;g.fillRect(0,0,fw,fh);g.fillStyle='#1e2b38';
    if(k%7===0){for(let i=0;i<7;i++){const bw=fw/8,bh=fh*(.3+((i*37)%50)/100);g.fillRect(i*bw+6,fh-bh,bw-3,bh)}}
    else if(k%7===1){g.fillRect(0,fh*.78,fw,fh*.22);g.beginPath();g.ellipse(fw*.5,fh*.55,fw*.16,fh*.12,0,0,7);g.fill();g.fillRect(fw*.42,fh*.3,fw*.06,fh*.25);g.beginPath();g.arc(fw*.45,fh*.27,fh*.07,0,7);g.fill()}
    else if(k%7===2){g.beginPath();g.arc(fw*.35,fh*.5,fh*.26,0,7);g.arc(fw*.65,fh*.5,fh*.26,0,7);g.fill();g.fillStyle='#e8edf2';g.fillRect(fw*.46,fh*.2,fw*.08,fh*.6)}
    else if(k%7===3){g.beginPath();g.arc(fw*.7,fh*.3,fh*.14,0,7);g.fill();for(let i=0;i<9;i++)g.fillRect((i*53)%fw,(i*29)%(fh*.5),3,3);g.beginPath();g.moveTo(0,fh);g.lineTo(fw*.4,fh*.55);g.lineTo(fw*.75,fh);g.fill()}
    else if(k%7===4){g.fillRect(0,fh*.7,fw,fh*.08);g.fillRect(fw*.12,fh*.35,fw*.5,fh*.35);g.fillRect(fw*.62,fh*.5,fw*.2,fh*.2);for(let i=0;i<4;i++){g.beginPath();g.arc(fw*(.2+i*.12),fh*.8,fh*.07,0,7);g.fill()}}
    else if(k%7===5){g.beginPath();g.arc(fw*.5,fh*.45,fw*.3,Math.PI,0);g.fill();g.fillRect(fw*.49,fh*.45,fw*.02,fh*.4)}
    else{g.fillRect(fw*.46,fh*.12,fw*.08,fh*.75);g.beginPath();g.moveTo(fw*.3,fh*.9);g.lineTo(fw*.5,fh*.1);g.lineTo(fw*.7,fh*.9);g.fill();g.fillStyle='#f3f0e6';g.beginPath();g.arc(fw*.5,fh*.2,fh*.07,0,7);g.fill()}
    g.restore()};
   for(let i=0;i<6;i++)scene(i,24+i*158,150-i*17,128,74);
   for(let i=0;i<3;i++)scene(6+i,1010+i*200,30-i*0+((i===1)?-4:6),176,100);
   g.fillStyle='#a8452a';g.fillRect(980,150,640,26);g.fillStyle='#1b2630';for(let i=0;i<16;i++){const fx=1000+i*38;g.beginPath();g.arc(fx,133,9,0,7);g.fill();g.fillRect(fx-8,142,16,10)}
   scene(10,1650,40,150,92);
   g.fillStyle='#a9c2dd';g.beginPath();g.arc(1900,46,16,0,7);g.fill();g.fillRect(1884,60,32,92);g.fillRect(1886,150,12,64);g.fillRect(1902,150,12,64);g.fillRect(1868,32,64,6);
   g.fillStyle='#1b2630';g.fillRect(1976,30,56,160)});
  R(0,260,1024,70,(g,w,h)=>{g.fillStyle='#f4f1ea';g.fillRect(0,0,w,h);g.fillStyle='#cc1b24';g.textAlign='left';g.textBaseline='middle';g.font='800 56px '+FONT;g.fillText('CVS pharmacy',60,40,640)});
  R(1100,260,80,300,(g,w,h)=>{g.fillStyle='#b3262b';g.fillRect(0,0,w,h);g.fillStyle='#f3e8dc';for(let y=10;y<h;y+=24){g.fillRect(8,y,12,14);g.fillRect(w-20,y,12,14)}});
  R(1500,260,190,720,(g,w,h)=>{g.fillStyle='#c4161c';g.fillRect(0,0,w,h);g.strokeStyle='#ffd9d2';g.lineWidth=6;g.strokeRect(6,6,w-12,h*.66);g.fillStyle='#fff3e0';g.textAlign='center';g.textBaseline='middle';g.font='900 84px '+FONT;'VARSITY'.split('').forEach((c,i)=>g.fillText(c,w/2,56+i*68));g.fillStyle='#f7f3ea';g.fillRect(10,h*.7,w-20,70);g.fillStyle='#cc1b24';g.font='800 30px '+FONT;g.fillText('CVS',w/2,h*.7+24);g.font='700 22px '+FONT;g.fillText('pharmacy',w/2,h*.7+52);g.fillStyle='#8f1d1d';g.fillRect(10,h*.7+78,w-20,60);g.fillStyle='#f6d36a';g.font='800 22px '+FONT;g.fillText('WELLS',w/2,h*.7+98);g.fillText('FARGO',w/2,h*.7+124)})});
 const mh=Math.min(5.3,Hb-.5-4.5);K.W(TG,0,L,4.5,4.5+mh,.1,'#ffffff',A.uv(0,0,2048,230));
 K.W(G,.6,13,.5,3.5,.14,'#222a30');for(const u of[.9,4.5,8.1,11.7])K.W(TG,u,u+.95,0,3.8,.2,'#ffffff',A.uv(1100,260,80,300));
 K.W(G,13,28.6,low,.9,.12,'#b3262b');K.W(G,13,28.6,3.45,4.45,.14,'#f4f1ea');K.W(TG,13.4,19.4,3.5,4.4,.16,'#ffffff',A.uv(0,260,1024,70));
 for(const[u0,u1]of[[17.3,19.8],[25.1,27.6]])K.BX(G,u0,u1,0,3.45,.0,.3,'#b3262b');
 K.W(G,19.9,25,.2,3.2,.16,'#394850');K.W(G,22.4,22.6,.2,3.2,.18,'#e8ebe9');K.W(G,13.2,17.2,.9,3.3,.12,'#f2efe8');
 K.W(G,28,37,.5,3.2,.14,'#222d33');for(const u of[30.5,33.5])K.W(G,u,u+.15,.5,3.2,.16,'#cfd3d3');K.SL(G,27.8,37.2,3.3,2.7,1.4,'#d9c590');
 K.BX(G,37.2,L,low,4.5,0,.55,'#6e3a32');K.BX(G,37.2,L,4.5,4.78,0,.72,'#cfc4ad');K.W(G,38,45.4,.5,3.4,.58,'#222d33');for(let u=39;u<45.5;u+=1.6)K.W(G,u,u+.12,.5,3.4,.6,'#8a6a52');K.BX(G,37.4,L,3.5,3.8,0,1.5,'#aeb3b8');for(let u=37.7;u<L-.1;u+=.55)K.BX(G,u,u+.1,3.38,3.48,1.36,1.46,'#fff1c0');
 if(Hb>8.8){K.W(G,36.8,38.5,6.2,7.9,.12,'#3d7bc7');K.W(G,39.4,40.8,5.6,7.0,.12,'#33414e');K.W(G,42.6,43.9,6.0,7.4,.12,'#2f3c49')}
 {const u=L-.35,d0=.35,d1=[2.75,2.2,1.7,1.3].find(d=>{const q=F.xz(u,d);return!road(q[0],q[1])}),h0=4.6,h1=h0+9.1;if(d1){const uvv=A.uv(1500,260,190,720);
  for(const[s,east]of[[.06,true],[-.06,false]]){const l=east?d1:d0,r=east?d0:d1,t=F.t,nn=east?[t[0],0,t[2]]:[-t[0],0,-t[2]],o=(d,h)=>F.P(u+s,d,h);Q(TG,o(l,h0),o(l,h1),o(r,h1),o(r,h0),nn,cc('#ffffff'),uvv)}
  K.BX(G,u-.05,u+.05,h0-.2,h0,d0,d1,'#2a2a2a');K.BX(G,u-.05,u+.05,h1,h1+.2,d0,d1,'#2a2a2a');K.BX(G,u-.08,u+.08,h0,h1,d0-.02,d0+.08,'#2a2a2a');K.BX(G,u-.08,u+.08,h0,h1,d1-.08,d1+.02,'#2a2a2a')}}
 for(const u of[16.4,23,32]){const p=F.xz(u,1.5);if(!road(p[0],p[1]))hoop(K,G,F,u,1.5)}
 addG(G,vmat,false);addTex(TG,A.tex,0x666666);SHB.vars=F;SHB.varsOk=true;
}catch(e){console.error('shopsB varsity',e)}

/* ===== University Co-op, 2246 Guadalupe ===== */
try{const b=bAt(-255,0),F=b&&mkF(b,1,0);if(!F)throw'no face';
 const L=F.L,H=Math.max(9,b.roof-F.yb),G=new Geo(),TG=new Geo(),K=KIT(F),low=F.low,st='#d8cdbb';
 K.W(G,0,L,low,.6,.08,'#6a625a');K.W(G,0,L,.6,H,.08,st);K.BX(G,-.04,L+.04,H,H+.4,0,.4,'#bfb4a2');
 K.BX(G,10,20.2,H,H+1.7,-6,.1,st);K.BX(G,9.9,20.3,H+1.7,H+2,-6,.3,'#bfb4a2');
 const A=atlas(1536,768,(R)=>{
  R(0,0,1024,230,(g,w,h)=>{g.fillStyle='#f6f3ec';g.fillRect(0,0,w,h);g.strokeStyle='#1f2f4a';g.lineWidth=6;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#1f2f4a';g.textAlign='center';g.textBaseline='middle';g.font='800 100px '+FONT;g.fillText('UNIVERSITY CO-OP',w/2,100,w-70);g.font='700 38px '+FONT;g.fillText('EST. 1896',w/2,185)});
  const ph=(k,x,y)=>R(x,y,256,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);const pal=[['#f7e6cf','#bf5700'],['#e9eef2','#35506e'],['#f2e2c8','#7a3d12']][k];gr.addColorStop(0,pal[0]);gr.addColorStop(1,pal[1]);g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(25,22,20,.82)';
   if(k===0){g.fillRect(104,40,48,120);g.fillRect(114,20,28,24);g.beginPath();g.moveTo(104,40);g.lineTo(128,6);g.lineTo(152,40);g.fill();g.fillRect(40,170,176,50)}
   else if(k===1){for(let i=0;i<14;i++){const px=20+i*16;g.beginPath();g.arc(px,150+(i%3)*8,8,0,7);g.fill();g.fillRect(px-7,158+(i%3)*8,14,50)}g.fillStyle='rgba(255,255,255,.7)';g.fillRect(20,60,216,5)}
   else{g.beginPath();g.ellipse(128,150,70,30,.3,0,7);g.fill();g.fillStyle='#f6f1e6';for(let i=0;i<6;i++)g.fillRect(100+i*9,138+i*2,3,16)}
   g.strokeStyle='#f6f3ec';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8)});
  ph(0,0,260);ph(1,280,260);ph(2,560,260)});
 for(const u0 of[.7,3.6,6.5,20.8,23.7,26.6]){K.BX(G,u0-.1,u0+2.7,.55,3.55,.08,.2,'#e5e0d4');K.W(G,u0+.05,u0+2.55,.75,3.35,.22,'#24323b');K.W(TG,u0+.15,u0+2.45,.9,3.2,.24,'#ffffff',A.uv(((u0*3|0)%3)*280,260,256,256))}
 K.BX(G,0,L,3.55,3.95,0,.18,'#bfb4a2');
 K.BX(G,10.3,19.9,0,3.2,.0,.3,'#2a2f33');K.W(G,10.55,19.65,.05,3.05,.32,'#2d3b44');for(const u of[11.8,13.7,15.2,16.8,18.4])K.W(G,u,u+.1,.05,3.05,.34,'#e6e9ea');K.BX(G,10.1,20.1,3.4,3.7,0,2.5,'#e9e5dc');
 for(const[r0,r1]of[[4.9,6.7],[8.2,10]]){if(r1>H-.7)continue;for(let u=1;u<L-1.5;u+=2.5){const tw=u>9.6&&u<20.4;if(tw&&r1>H-2.8)continue;K.BX(G,u,u+1.5,r0,r1,.08,.15,'#e5e0d4');K.W(G,u+.12,u+1.38,r0+.12,r1-.12,.17,'#2b3944')}}
 K.W(TG,10.5,19.7,H-.3,H+1.5,.14,'#ffffff',A.uv(0,0,1024,230));
 for(const u of[2,26.5]){const p=F.xz(u,1.4);if(!road(p[0],p[1])){hoop(K,G,F,u,1.4);hoop(K,G,F,u+.9,1.4)}}
 addG(G,vmat,false);addTex(TG,A.tex,0x555555);SHB.coop=F;SHB.coopOk=true;
}catch(e){console.error('shopsB coop',e)}

/* ===== cream limestone Art Deco front north of the Varsity block (mapped Einstein Bros. Bagels): photo = Yelp street shot of the Drag at 24th ===== */
try{const b=bAt(-232,-211),F=b&&mkF(b,1,0);if(!F)throw'no face';
 const L=F.L,H=Math.max(5,b.roof-F.yb),G=new Geo(),TG=new Geo(),K=KIT(F),low=F.low,cr='#dccfae';
 const A=atlas(512,256,(R)=>{R(0,0,128,128,(g,w,h)=>{g.fillStyle='#c9a23a';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.fillStyle='#17140f';g.beginPath();g.arc(64,64,50,0,7);g.fill();g.fillStyle='#f0e2b0';g.textAlign='center';g.textBaseline='middle';g.font='800 22px '+FONT;g.fillText('BAGELS',64,56);g.font='700 14px '+FONT;g.fillText('BREAKFAST',64,82)})});
 K.W(G,0,L,low,H,.08,cr);K.W(G,0,L,H-1.1,H-.2,.14,'#cdbf9a');K.BX(G,-.05,L+.05,H,H+.4,0,.3,'#c9bb94');
 for(let u=.2;u<L-.5;u+=1.1)K.BX(G,u,u+.45,H-.2,H+.22,.0,.2,'#d3c5a0');
 const nb=3,bw=L/nb;for(let i=0;i<nb;i++){const u0=i*bw;K.BX(G,u0-.1,u0+.5,0,H-.2,.0,.22,'#d3c6a6');K.W(G,u0+.7,u0+bw-.4,.5,2.9,.14,'#25323a');K.W(G,u0+bw/2-.05,u0+bw/2+.05,.5,2.9,.16,'#e9e6dc');K.SL(G,u0+.55,u0+bw-.25,3.4,2.75,1.0,'#141414');K.W(TG,u0+bw/2-.35,u0+bw/2+.35,2.75,3.3,1.02,'#ffffff',A.uv(0,0,128,128))}
 K.BX(G,L-.5,L+.1,0,H-.2,0,.22,'#d3c6a6');
 addG(G,vmat,false);addTex(TG,A.tex,0x555555);SHB.einst=F;
}catch(e){console.error('shopsB einstein',e)}

/* ===== Target + CVS in Dobie Twenty21, 2021 Guadalupe (photo: Patch/Daily Texan 2017 street view of the west face) ===== */
try{const b=bAt(-190,290),F=b&&mkF(b,-1,0);if(!F)throw'no face';
 const L=F.L,H=Math.max(7,b.roof-F.yb),G=new Geo(),TG=new Geo(),K=KIT(F),low=F.low,hg=Math.min(4.3,H-2.4),red='#c8102e';
 K.W(G,0,L,low,.4,.08,'#b9b5ac');K.W(G,0,L,.4,hg,.08,'#eceae4');K.W(G,0,L,hg,H,.08,'#e6cfb4');K.BX(G,-.04,L+.04,H,H+.3,0,.3,'#d5c4aa');
 const A=atlas(1536,512,(R)=>{
  R(0,0,512,110,(g,w,h)=>{g.fillStyle='#f6f4ee';g.fillRect(0,0,w,h);g.fillStyle=red;g.textAlign='center';g.textBaseline='middle';g.font='900 82px '+FONT;g.fillText('TARGET',w/2,58,w-30)});
  R(0,130,640,120,(g,w,h)=>{g.fillStyle='#f3efe6';g.fillRect(0,0,w,h);g.textAlign='center';g.textBaseline='middle';g.font='900 62px '+FONT;'DOBIE'.split('').forEach((c,i)=>{g.fillStyle=['#c8102e','#2a8c9e','#6aa84f','#2e63b8','#c8102e'][i];g.fillRect(70+i*74,18,66,70);g.fillStyle='#fff';g.fillText(c,103+i*74,54)});g.fillStyle='#3a3836';g.font='italic 700 34px Georgia,serif';g.textAlign='left';g.fillText('Twenty21',460,66)});
  R(0,270,512,110,(g,w,h)=>{g.fillStyle='#f4f1ea';g.fillRect(0,0,w,h);g.fillStyle='#cc1b24';g.textAlign='left';g.textBaseline='middle';g.font='800 62px '+FONT;g.fillText('CVS pharmacy',20,56,470)});
  R(600,270,200,60,(g,w,h)=>{g.fillStyle='#eceae4';g.fillRect(0,0,w,h);g.fillStyle='#1e1e1e';g.textAlign='center';g.textBaseline='middle';g.font='800 50px '+FONT;g.fillText('2021',w/2,32)})});
 const gl='#1f2c36';K.W(G,21,39,hg,H-.35,.1,gl);for(let u=22.5;u<39;u+=2.6)K.W(G,u,u+.12,hg,H-.35,.12,'#7d8a92');
 K.W(G,14.2,20.6,.4,hg,.12,red);K.W(G,39.4,45.8,.4,hg,.12,red);
 K.BX(G,20,40,hg-.3,hg+.05,0,2.6,'#2c2e30');K.W(G,21.4,38.6,.1,hg-.35,.14,'#22262a');for(let u=21.4;u<38.7;u+=1.7)K.W(G,u,u+.1,.1,hg-.35,.16,'#8d979d');
 if(H-hg>1.9)K.W(TG,26,33,hg+.4,hg+1.5,.14,'#ffffff',A.uv(0,0,512,110));
 if(H-hg>2.4)K.W(TG,22.5,35.5,H-1.7,H-.25,.12,'#ffffff',A.uv(0,130,640,120));
 K.W(TG,47,48.8,hg-.6,hg-.1,.1,'#ffffff',A.uv(600,270,200,60));
 K.W(TG,49,58.5,hg-1.1,hg-.1,.1,'#ffffff',A.uv(0,270,512,110));K.W(G,48.5,61.5,.5,hg-1.3,.12,'#2a3640');for(const u of[52,55.5,59])K.W(G,u,u+.12,.5,hg-1.3,.14,'#cfd3d3');
 for(const u of[2.5,8,66-3]){if(u>L-1)continue;K.BX(G,u,u+1.6,hg+.5,Math.min(H-.5,hg+2.1),.08,.15,'#d9bf9d');K.W(G,u+.12,u+1.48,hg+.62,Math.min(H-.62,hg+1.98),.17,'#2d3a45')}
 for(const u of[5,12,44,48])cyl(G,...F.P(u,.45,hg-.6).map((v,i)=>i===1?v:v),.05,.05,.35,cc('#2a2a2a'),6);
 for(const u of[8,42,60]){const p=F.xz(u,1.6);if(!road(p[0],p[1]))hoop(K,G,F,u,1.6)}
 addG(G,vmat,false);addTex(TG,A.tex,0x555555);SHB.dobie=F;SHB.dobieOk=true;
}catch(e){console.error('shopsB dobie',e)}
}
