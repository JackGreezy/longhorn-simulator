/* ---------- Texas State Capitol, interior. Runs after 70-inside.js. Uses the same `ins` fields (scene, segs, n, out) plus ins.tick, ins.hi ---------- */
let enterCapitol=()=>{};
if(Z1>1400){{
 /* light, non-partisan lines: facts about the building and gentle jokes about tourists */
 LN.capGuide='Welcome to the Texas Capitol. The granite is called sunset red, and yes, it is the right color.|Finished in 1888, and the dome stands about 14 feet taller than the one in Washington. Texas noticed.|Look down. The rotunda floor has the seals of six governments that have flown flags over Texas.|The Capitol is a cross shape. If you are lost, head back to the middle and look up. The middle is easy to find.|The big star up in the dome is easier to spot than your parking space.|The Legislature meets in regular session every two years. Between sessions the building mostly hosts tour groups, and tour groups are louder.|The House has 150 members and the Senate has 31. The Senate is the one with the smaller chamber and the shorter lines for lunch.|The builders paid for this place with land, about three million acres in the Panhandle. Imagine the receipt.|Please keep your voices at hallway level. The portraits are very good listeners.|Yes, you may take photographs. No, the dome will not fit in your phone. Everyone tries.|The building has hundreds of rooms. Please do not try them all today.|Fun fact: nobody has ever found the end of the hallway on the first try.'.split('|');
 LN.capVis='I came for the architecture and stayed for the air conditioning.|My phone says I walked four thousand steps and I have not left the lobby.|Is it okay to look up this long? My neck says yes.|I wanted a photo of the dome and got a photo of my thumb.|The floor is so shiny I can see my homework not being done.|I think the portraits are judging my posture. They have great posture.|My group is supposed to meet at the star. Which star?|I love a building where the ceiling has its own weather.|Shh. I am pretending I understand the floor plan.|Everything here is so tall. Even the doors have ambition.'.split('|');
 LN.capGuard='Welcome. Please keep your bag where I can see it, and your elbows where you can.|Stairs are on your left, history is on your right.|The rotunda is not a track. Walking is fine, sprinting is a tourist move.|Happy to point you to the Senate, the House, or the nearest water fountain. Same distance, honestly.|If you drop something, it will echo. Please enjoy the echo.'.split('|');
 const HW=7.4,RR=11,RB=8,DH=3.5,GB=8.2,WALL='#e3d5b6',WOOD='#6a4630',TRIMC='#c9b78f',GLD='#d6b04a',REDG='#b4604d',CEILC='#f1e9d6';
 const M4={E:(a,b)=>[a,b],W:(a,b)=>[-a,-b],S:(a,b)=>[-b,a],N:(a,b)=>[b,-a]},rot4=(d,a,b)=>{const[x,z]=M4[d](a,b);return Math.atan2(z,x)};
 const TX={},tx=(k,f)=>TX[k]||(TX[k]=f()),PM={},plateMat=(t,bg,fg)=>{const k=t+bg+fg;return PM[k]||(PM[k]=new T.MeshBasicMaterial({map:signTex(t,bg,fg)}))};
 const starPath=(g,x,y,R,r)=>{g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()};
 const texTile=id=>tx('tile'+id,()=>rep(canvas(256,256,(g,w,h)=>{const a=id==='E'?['#c98f78','#b97e68']:['#e8dec6','#c7a27c'];for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=a[(i+j)%2];g.fillRect(i*64,j*64,64,64)}g.strokeStyle='rgba(60,40,20,.28)';g.lineWidth=3;g.strokeRect(0,0,w,h);for(let i=1;i<4;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,h);g.moveTo(0,i*64);g.lineTo(w,i*64);g.lineWidth=1.5;g.stroke()}})));
 const texSeals=()=>tx('seals',()=>canvas(1024,1024,(g,w)=>{const R=w/2,ring=(r0,r1,c)=>{g.beginPath();g.arc(R,R,r1,0,TAU);g.arc(R,R,r0,0,TAU,true);g.fillStyle=c;g.fill()};g.fillStyle='#dccfb3';g.fillRect(0,0,w,w);ring(R*.95,R,'#4a2f22');ring(R*.9,R*.93,REDG);ring(R*.80,R*.84,'#caa24a');ring(R*.40,R*.43,'#caa24a');
  const S=[['SPAIN','1519-1821','#8a1f24','#f2d27a',(x,y,r)=>{g.fillStyle='#f2d27a';g.fillRect(x-r*.5,y-r*.05,r,r*.55);for(const k of[-.5,-.12,.28])g.fillRect(x+r*k,y-r*.3,r*.22,r*.28);g.fillStyle='#8a1f24';g.fillRect(x-r*.1,y+r*.2,r*.2,r*.3)}],
   ['FRANCE','1685-1690','#1b3a73','#f2d27a',(x,y,r)=>{g.fillStyle='#f2d27a';g.beginPath();g.moveTo(x,y-r*.6);g.lineTo(x+r*.25,y);g.lineTo(x-r*.25,y);g.fill();for(const k of[-.32,0,.32]){g.beginPath();g.arc(x+r*k,y+r*.1,r*.15,0,TAU);g.fill()}g.fillRect(x-r*.3,y+r*.28,r*.6,r*.1)}],
   ['MEXICO','1821-1836','#f4f1ea','#2f7a3c',(x,y,r)=>{g.fillStyle='#2f7a3c';g.fillRect(x-r*.08,y-r*.5,r*.16,r);g.fillRect(x-r*.4,y-r*.2,r*.12,r*.4);g.fillRect(x-r*.4,y+r*.15,r*.4,r*.1);g.fillRect(x+r*.28,y-r*.35,r*.12,r*.4);g.fillRect(x,y+r*.0,r*.4,r*.1);g.fillStyle='#b3262c';g.beginPath();g.arc(x,y-r*.55,r*.12,0,TAU);g.fill()}],
   ['REPUBLIC OF TEXAS','1836-1845','#1b3a73','#ffffff',(x,y,r)=>{g.fillStyle='#ffffff';starPath(g,x,y,r*.7,r*.28);g.fill()}],
   ['CONFEDERATE STATES','1861-1865','#6d6d66','#f4f1ea',(x,y,r)=>{g.fillStyle='#f4f1ea';for(let k=0;k<13;k++){const a=k/13*TAU;g.beginPath();g.arc(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5,r*.09,0,TAU);g.fill()}}],
   ['UNITED STATES','1845-1861, 1865-','#f4f1ea','#1b3a73',(x,y,r)=>{for(let k=0;k<7;k++){g.fillStyle=k%2?'#f4f1ea':'#b3262c';g.fillRect(x-r*.45+k*r*.13,y-r*.2,r*.13,r*.7)}g.fillStyle='#1b3a73';g.fillRect(x-r*.45,y-r*.45,r*.91,r*.27)}]];
  S.forEach(([nm,yr,bg,fg,fn],k)=>{const a=-Math.PI/2+k*TAU/6,x=R+Math.cos(a)*R*.62,y=R+Math.sin(a)*R*.62,r=R*.17;g.beginPath();g.arc(x,y,r*1.22,0,TAU);g.fillStyle='#caa24a';g.fill();g.beginPath();g.arc(x,y,r*1.1,0,TAU);g.fillStyle=bg;g.fill();fn(x,y-r*.1,r);g.fillStyle='#2b2623';g.font='800 26px "Public Sans",Arial';g.textAlign='center';g.fillText(nm,x,y+r*1.55,r*3);g.font='600 22px "Public Sans",Arial';g.fillText(yr,x,y+r*1.55+26,r*3)});
  g.beginPath();g.arc(R,R,R*.37,0,TAU);g.fillStyle='#1b3a73';g.fill();g.fillStyle='#f4f1ea';starPath(g,R,R+R*.015,R*.28,R*.11);g.fill()}));
 const texPort=()=>tx('port',()=>canvas(128,168,(g,w,h)=>{g.fillStyle='#3a2a1e';g.fillRect(0,0,w,h);g.fillStyle='#1c1c24';g.beginPath();g.moveTo(14,h-24);g.quadraticCurveTo(64,74,114,h-24);g.lineTo(114,h-24);g.lineTo(14,h-24);g.fill();g.fillStyle='#ece6d8';g.beginPath();g.moveTo(52,90);g.lineTo(76,90);g.lineTo(64,118);g.fill();g.fillStyle='#d4b896';g.beginPath();g.ellipse(64,62,21,28,0,0,TAU);g.fill();g.fillStyle='#4a3524';g.beginPath();g.ellipse(64,44,22,13,0,Math.PI,TAU);g.fill();g.fillStyle='#c9a24a';g.fillRect(34,h-22,60,14)}));
 const texFlag=k=>tx('flag'+k,()=>canvas(192,128,(g,w,h)=>{if(k==='tx'){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#bf0a30';g.fillRect(64,h/2,128,h/2);g.fillStyle='#002868';g.fillRect(0,0,64,h);g.fillStyle='#fff';starPath(g,32,64,24,9);g.fill()}else{for(let i=0;i<13;i++){g.fillStyle=i%2?'#fff':'#b22234';g.fillRect(0,i*h/13,w,h/13+1)}g.fillStyle='#3c3b6e';g.fillRect(0,0,w*.42,h*.54);g.fillStyle='#fff';for(let r=0;r<4;r++)for(let c=0;c<6;c++){g.fillRect(8+c*12,8+r*12,3,3)}}}));
 const shapeMesh=(pts,holes,y,mat,col)=>{const sh=new T.Shape(pts.map(p=>new T.Vector2(p[0],p[1])));for(const h of holes){const p=typeof h[0]==='number'?(()=>{const q=new T.Path();q.absarc(h[0],h[1],h[2],0,TAU,true);return q})():new T.Path(h.map(p2=>new T.Vector2(p2[0],p2[1])));sh.holes.push(p)}const gm=new T.ShapeGeometry(sh,48);gm.rotateX(Math.PI/2);gm.translate(0,y,0);const P=gm.attributes.position,uv=[],cc=[];for(let i=0;i<P.count;i++){uv.push(P.getX(i)/4,P.getZ(i)/4);if(col)cc.push(col.r,col.g,col.b)}gm.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(col)gm.setAttribute('color',new T.Float32BufferAttribute(cc,3));return new T.Mesh(gm,mat)};
 const vmat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 const bubSpr=()=>{const c=document.createElement('canvas');c.width=512;c.height=144;const s=new T.Sprite(new T.SpriteMaterial({map:Object.assign(new T.CanvasTexture(c),{colorSpace:T.SRGBColorSpace}),fog:false,depthTest:false}));s.scale.set(3.6,1.01,1);s.renderOrder=9;s.userData.c=c;s.visible=false;return s};
 const sayTo=(s,txt)=>{const c=s.userData.c,g=c.getContext('2d');g.clearRect(0,0,512,144);g.fillStyle='rgba(255,255,255,.96)';g.strokeStyle='#15233f';g.lineWidth=4;g.beginPath();g.roundRect(4,4,504,122,18);g.fill();g.stroke();g.fillStyle='#15233f';g.font='600 25px "Public Sans",Arial';g.textAlign='left';g.textBaseline='top';const w=txt.split(' ');let ln='',y=14;const L=[];for(const q of w){if(g.measureText(ln+' '+q).width>470){L.push(ln);ln=q}else ln=(ln?ln+' ':'')+q}L.push(ln);for(const l of L.slice(0,3)){g.fillText(l,16,y);y+=36}s.material.map.needsUpdate=true;s.visible=true};
 const npcMesh=o=>new T.Mesh(mergeS(folk(o)),vmL);
 /* ================= build one level: '1' first floor, '2' second floor, 'E' Extension E1 =================
    plan coordinates: x east, z south, rotunda at 0,0. Wing frame (a,b): a runs outward from the rotunda, M4 maps it to x,z for E W S N. */
 const build=id=>{
  const sc=new T.Scene();sc.background=C(id==='E'?'#8fc3ea':'#d9d6cd');sc.add(new T.HemisphereLight('#fffaf0','#d2c7b4',3.3));const dl=new T.DirectionalLight('#fff',.6);dl.position.set(3,9,4);sc.add(dl);
  const V=new Geo(),PT=new Geo(),SD=new Geo(),segs=[],trig=[],cells=[],npcs=[],tall=[],L={s:sc,segs,trig,cells,npcs,tall,t:0,sp:2,cur:null},EX=id==='E',wc=EX?'#cf9d86':WALL,HE=EX?5.8:HW,PI=Math.PI;
  const wall=(x0,z0,x1,z1,gaps=[],h=HE,c=wc,solid=true)=>{const Ln=Math.hypot(x1-x0,z1-z0);if(Ln<.05)return;const r=Math.atan2(z1-z0,x1-x0),dx=(x1-x0)/Ln,dz=(z1-z0)/Ln,cc=C(c),th=.32,piece=(a,b,y,hh,sg)=>{if(b-a<.04)return;const m=(a+b)/2;box(V,x0+dx*m,y,z0+dz*m,b-a,hh,th,cc,r);if(sg){if(solid)segs.push([x0+dx*a,z0+dz*a,x0+dx*b,z0+dz*b]);box(V,x0+dx*m,0,z0+dz*m,b-a,1.25,th+.08,C(EX?'#8c5a49':WOOD),r);box(V,x0+dx*m,1.25,z0+dz*m,b-a,.1,th+.14,C(EX?'#a36b58':'#8a6140'),r)}};let p=0;
   for(const[a,b]of gaps.slice().sort((q,w)=>q[0]-w[0])){piece(p,a,0,h,1);piece(a,b,DH+.6,h-DH-.6,0);for(const e of[a,b])box(V,x0+dx*e,0,z0+dz*e,.16,DH+.6,th+.1,C(WOOD),r);box(V,x0+dx*(a+b)/2,DH+.5,z0+dz*(a+b)/2,b-a,.2,th+.12,C(WOOD),r);p=b}piece(p,Ln,0,h,1)};
  const Wd=(d,a0,b0,a1,b1,gaps,h,c,so)=>{const p=M4[d](a0,b0),q=M4[d](a1,b1);wall(p[0],p[1],q[0],q[1],gaps,h,c,so)};
  const Bd=(d,a,y,b,w,h,dd,c,ex=0)=>{const[x,z]=M4[d](a,b);box(V,x,y,z,w,h,dd,C(c),rot4(d,1,0)+ex)};
  const plate=(txt,x,y,z,nx,nz,w=2.4,bg='#15233f',fg='#fff')=>{const m=new T.Mesh(new T.PlaneGeometry(w,w*96/512),plateMat(txt,bg,fg));m.position.set(x+nx*.06,y,z+nz*.06);m.rotation.y=Math.atan2(nx,nz);sc.add(m)};
  const Pd=(d,txt,a,y,b,na,nb,w,bg,fg)=>{const[x,z]=M4[d](a,b),[nx,nz]=M4[d](na,nb);plate(txt,x,y,z,nx,nz,w,bg,fg)};
  const flag=(x,z,k)=>{box(V,x,0,z,.08,3.8,.08,C('#8a6a2a'));const m=new T.Mesh(new T.PlaneGeometry(1.6,1.07),new T.MeshBasicMaterial({map:texFlag(k),side:T.DoubleSide}));m.position.set(x+.82,3.1,z);sc.add(m)};
  const desk=(d,a,b)=>{Bd(d,a,0,b,1.5,.74,.8,'#7c6149');Bd(d,a-.9,0,b,.5,.5,.5,'#3d4a57')};
  const colm=(x,z,h=HE,r=.5)=>{cyl(V,x,0,z,r*1.3,r*1.3,.5,C(TRIMC),12);cyl(V,x,.5,z,r,r*.92,h-1.4,C('#e7dcc0'),12);cyl(V,x,h-.9,z,r*.95,r*1.4,.9,C(TRIMC),12)};
  const cellAt=(x0,x1,z0,z1,name,msg)=>cells.push({x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1),name,msg});
  const star=(Gx,x,y,z,R,c,ny)=>{for(let i=0;i<5;i++){const a=-PI/2+i/5*TAU,b=a+TAU/10,c2=a-TAU/10,p=(t,q)=>[x+Math.cos(t)*q,y,z+Math.sin(t)*q];Gx.tri(p(0,0),p(a,R),p(b,R*.4),[0,ny,0],c);Gx.tri(p(0,0),p(c2,R*.4),p(a,R),[0,ny,0],c)}};
  const fl=EX?[[-30,-80],[30,-80],[30,6],[-30,6]]:[[-87,-43],[87,-43],[87,43],[-87,43]],holes=EX?[[0,-38,7.2]]:[[0,0,RR]];
  /* ---- rotunda ---- */
  if(!EX){const yr=id==='1'?0:-GB,n=96,l2=id==='2',open=m=>[0,PI/2,PI,PI*1.5,TAU].some(ax=>Math.abs(m-ax)<.33);
   for(let i=0;i<n;i++){const a0=i/n*TAU,a1=(i+1)/n*TAU,m=(a0+a1)/2,x0=Math.cos(a0)*RR,z0=Math.sin(a0)*RR,x1=Math.cos(a1)*RR,z1=Math.sin(a1)*RR,op=open(m),yb=op?DH+.6:yr,nrm=[-Math.cos(m),0,-Math.sin(m)],cw=C(i%2?'#e6d9bb':'#dfd1b1');
    V.quad([x0,yb,z0],[x0,yr+16,z0],[x1,yr+16,z1],[x1,yb,z1],nrm,cw);if(op&&l2)V.quad([x0,yr,z0],[x0,0,z0],[x1,0,z1],[x1,yr,z1],nrm,cw);
    if(!op&&!l2)V.quad([x0*.995,0,z0*.995],[x0*.995,1.3,z0*.995],[x1*.995,1.3,z1*.995],[x1*.995,0,z1*.995],nrm,C(WOOD));
    if(!op)segs.push([x0,z0,x1,z1]);
    const xa=Math.cos(a0)*RB,za=Math.sin(a0)*RB,xb=Math.cos(a1)*RB,zb=Math.sin(a1)*RB,gy=l2?0:GB,ang=Math.atan2(zb-za,xb-xa),bl=Math.hypot(xb-xa,zb-za)+.02;
    if(!l2){V.quad([xa,GB-.3,za],[x0,GB-.3,z0],[x1,GB-.3,z1],[xb,GB-.3,zb],[0,-1,0],C('#e9dfc8'));V.quad([xa,GB,za],[x0,GB,z0],[x1,GB,z1],[xb,GB,zb],UP,C('#d8c9a8'))}
    V.quad([xa,gy-.35,za],[xa,gy,za],[xb,gy,zb],[xb,gy-.35,zb],[Math.cos(m),0,Math.sin(m)],C(TRIMC));box(V,(xa+xb)/2,gy,(za+zb)/2,bl,.5,.28,C(TRIMC),ang);box(V,(xa+xb)/2,gy+.5,(za+zb)/2,bl,.12,.34,C('#8a6140'),ang);if(i%3===0)box(V,xa,gy+.5,za,.1,.55,.1,C(TRIMC));
    if(l2)segs.push([xa,za,xb,zb])}
   for(let k=0;k<24;k++){const a=k/24*TAU+TAU/48;if(!open(a))box(V,Math.cos(a)*(RR-.25),yr,Math.sin(a)*(RR-.25),.5,16,.95,C('#cfbf9a'),a)}
   cyl(V,0,yr+15.4,0,RR-.1,RR-.7,.8,C(TRIMC),96);cyl(V,0,yr+16,0,RR-.7,RR-1.3,.5,C('#caa24a'),96);
   /* governors' portraits: plain framed panels in two rings, plus a brass plate under each */
   for(let ring=0;ring<2;ring++){const y0=ring?GB+yr+2.1:yr+2.5;for(let q=0;q<4;q++)for(let k=0;k<3;k++){const a=q*PI/2+.52+k*.3,rr=RR-.12,x=Math.cos(a)*rr,z=Math.sin(a)*rr,tx2=-Math.sin(a),tz2=Math.cos(a),nx=-Math.cos(a),nz=-Math.sin(a),y=y0+1.6;
     box(V,x,y-1.65,z,2.7,3.3,.14,C('#b8903a'),a+PI/2);const p=(s,t)=>[x+tx2*s*1.15+nx*.09,y+t*1.5,z+tz2*s*1.15+nz*.09];PT.quad(p(-1,-1),p(-1,1),p(1,1),p(1,-1),[nx,0,nz],WH,0,1,0,1);box(V,x+nx*.08,y-1.95,z+nz*.08,.8,.2,.18,C(GLD),a+PI/2)}}
   /* dome: coffered, with a gold star in a blue oculus far overhead */
   const pr=[];for(let j=0;j<=9;j++){const ph=j*.1512;pr.push([10.4*Math.cos(ph),yr+17+17.4*Math.sin(ph)])}
   for(let j=0;j<pr.length-1;j++){const[r0,y0]=pr[j],[r1,y1]=pr[j+1],Ln=Math.hypot(r0-r1,y1-y0)||1,nr=-(y1-y0)/Ln,ny=-(r0-r1)/Ln;for(let i=0;i<32;i++){const a=i/32*TAU,b=(i+1)/32*TAU,m=(a+b)/2,cc=j%3===1?'#caa24a':(i%2?'#efe4cb':'#e2d3b0');V.quad([Math.cos(b)*r0,y0,Math.sin(b)*r0],[Math.cos(b)*r1,y1,Math.sin(b)*r1],[Math.cos(a)*r1,y1,Math.sin(a)*r1],[Math.cos(a)*r0,y0,Math.sin(a)*r0],[Math.cos(m)*nr,ny,Math.sin(m)*nr],C(cc))}}
   {const yt=yr+34.2,rt=pr[9][0]+.05;for(let i=0;i<24;i++){const a=i/24*TAU,b=(i+1)/24*TAU;V.tri([0,yt,0],[Math.cos(a)*rt,yt,Math.sin(a)*rt],[Math.cos(b)*rt,yt,Math.sin(b)*rt],[0,-1,0],C('#1f3a6e'))}star(V,0,yt-.05,0,1.75,C(GLD),-1)}
   {const nS=64,yy=yr+.03,uv=a=>[.5+Math.cos(a)*.5,.5-Math.sin(a)*.5];for(let i=0;i<nS;i++){const a=i/nS*TAU,b=(i+1)/nS*TAU;SD.tri([0,yy,0],[Math.cos(b)*RR,yy,Math.sin(b)*RR],[Math.cos(a)*RR,yy,Math.sin(a)*RR],UP,WH,[.5,.5],uv(b),uv(a))}}
   for(const[d,txt]of l2?[['E','EAST WING'],['S','HOUSE CHAMBER'],['W','WEST WING'],['N','SENATE AND LIBRARY']]:[['E','EAST WING'],['S','SOUTH ENTRANCE'],['W','WEST WING'],['N','NORTH ENTRANCE, EXTENSION']]){const[ux,uz]=M4[d](1,0);plate(txt,ux*(RR-.3),5.9,uz*(RR-.3),-ux,-uz,3.8,'#15233f','#fff')}
   cellAt(-RR,RR,-RR,RR,'The Rotunda','Look up: the star in the dome is far overhead. Underfoot are the seals of six governments that have ruled Texas.');tall.push({x0:-RR,x1:RR,z0:-RR,z1:RR,h:l2?26:30})}
  /* ---- wings E and W: corridor, seven rooms a side, a stairs and elevator pocket ---- */
  if(!EX)for(const d of['E','W']){const A1=85.5,AW=22.4,cw=(A1-AW)/7,rel=a=>a-10.4,lab=(i,sd)=>id+d+'.'+(i*2+(sd>0?1:2)+2);
   const gp=sd=>{const g=sd>0?[[rel(11.4),rel(21.4)]]:[];for(let i=0;i<7;i++){const ac=AW+(i+.5)*cw;if(id==='2'&&d==='E'&&sd>0&&i===2)continue;g.push([rel(ac)-.95,rel(ac)+.95])}return g};
   for(const sd of[1,-1]){Wd(d,10.4,sd*3.4,A1,sd*3.4,gp(sd));Wd(d,10.4,sd*10,AW,sd*10);Wd(d,AW,sd*26.5,A1,sd*26.5)}
   Wd(d,A1,-26.5,A1,26.5);
   Pd(d,'STAIRS AND ELEVATOR',16,3.7,3.24,0,-1,3,'#15233f','#fff');Pd(d,'RESTROOMS',16,2.2,-3.24,0,1,1.8,'#15233f','#fff');
   for(let k=0;k<8;k++)Bd(d,12.2+k*.55,0,6.4,.5,.2+k*.28,3.2,'#a89a88');Bd(d,19.6,0,9.7,2.2,2.6,.3,'#8c8f92');{const[tx2,tz2]=M4[d](16,6.4);trig.push({x:tx2,z:tz2,r:3,label:'E  Stairs and elevator',fn:()=>menu(id)})}
   for(const sd of[1,-1])for(let i=0;i<7;i++){const a0=AW+i*cw,a1=a0+cw,ac=a0+cw/2,gov=id==='2'&&d==='E'&&sd>0&&(i===1||i===2);
    if(!(gov&&i===2))Wd(d,a0,sd*3.4,a0,sd*26.5);if(gov&&i===2)continue;
    if(!gov){Wd(d,a0,sd*12,a1,sd*12,[[cw/2-.95,cw/2+.95]]);Pd(d,'ROOM '+lab(i,sd),ac+1.4,1.95,sd*3.24,0,-sd,1.5);desk(d,ac,sd*7.5);desk(d,ac+.4,sd*17.5);Bd(d,ac-2,0,sd*25.9,2.6,2.2,.5,'#7c6149')}
    else{const w0=a0+.4,w1=a1+cw-.4,mid=(w0+w1)/2;Wd(d,a0,sd*17.4,a1+cw,sd*17.4);Bd(d,mid,0,sd*10.4,w1-w0-5,.8,3.4,'#5a3a24');for(let k=0;k<9;k++){Bd(d,w0+3.2+k*1.8,0,sd*8.2,.5,.55,.5,'#8a1f24');Bd(d,w0+3.2+k*1.8,0,sd*12.6,.5,.55,.5,'#8a1f24')}
     Pd(d,"GOVERNOR'S PUBLIC RECEPTION ROOM",ac+1.4,4.75,sd*3.24,0,-sd,4.4,'#6b2f22','#f4e9cf');
     for(let k=0;k<5;k++){const pa=w0+2.4+k*3.3,[px,pz]=M4[d](pa,sd*17.2);box(V,px,1.2,pz,2.1,2.7,.1,C('#b8903a'),rot4(d,1,0));const p=(s,t)=>{const[x,z]=M4[d](pa+s*.9,sd*17.1);return[x,2.55+t*1.15,z]};PT.quad(p(-1,-1),p(-1,1),p(1,1),p(1,-1),[0,0,1],WH,0,1,0,1)}
     const[gx,gz]=M4[d](mid,sd*10.4);cyl(V,gx,HW-1.2,gz,1.1,.2,.5,C(GLD),12);cyl(V,gx,HW-.8,gz,.03,.03,.8,C(GLD),4);cellAt(gx-9,gx+9,gz-6,gz+6,"Governor's Public Reception Room",'Governors have welcomed visitors in rooms like this since the building opened in 1888.')}}
   for(let k=0;k<8;k++){const[lx,lz]=M4[d](14+k*9.3,0);cyl(V,lx,HW-.9,lz,.05,.05,.9,C('#444'),4);cyl(V,lx,HW-1.3,lz,.45,.2,.45,C('#f7e9b8'),10)}
   Pd(d,(d==='E'?'EAST':'WEST')+' WING',A1-.4,5.2,0,-1,0,2.6)}
  /* ---- arms S and N ---- */
  const exitDoor=(d,label,a)=>{Wd(d,a,-22.4,a,22.4,[[22.4-2.8,22.4+2.8]],HW+.4);const[gx,gz]=M4[d](a+.5,0),[nx,nz]=M4[d](1,0),m=new T.Mesh(new T.PlaneGeometry(5.6,4.1),new T.MeshBasicMaterial({color:'#fff3c8'}));m.position.set(gx,2.05,gz);m.rotation.y=Math.atan2(-nx,-nz);sc.add(m);Wd(d,a+1.2,-2.8,a+1.2,2.8);Pd(d,label,a-.2,5.5,0,-1,0,4.4,'#6b2f22','#f4e9cf')};
  if(id==='1')for(const d of['S','N']){const A1=41.2,r0=4.6;
   Wd(d,r0,-10,A1,-10,[[14.4,16.6],[28.4,30.6]]);Wd(d,r0,10,A1,10,[[14.4,16.6],[28.4,30.6]]);Wd(d,11,-22.4,A1,-22.4);Wd(d,11,22.4,A1,22.4);Wd(d,26,-22.4,26,-10);Wd(d,26,10,26,22.4);Wd(d,11,-22.4,11,-10);Wd(d,11,10,11,22.4);
   exitDoor(d,d==='S'?'SOUTH ENTRANCE':'NORTH ENTRANCE',A1);
   for(const[a,b]of[[18,-7],[18,7],[27,-7],[27,7],[35.5,-7],[35.5,7]])colm(...M4[d](a,b),HW,.55);
   for(const sd of[1,-1]){const[fx,fz]=M4[d](38.4,sd*6.4);flag(fx,fz,sd>0?'tx':'us')}
   for(const[a,b,k]of[[17.6,-9.76,1],[31.6,-9.76,2],[17.6,9.76,3],[31.6,9.76,4]])Pd(d,'ROOM 1'+d+'.'+k,a,1.95,b,0,-Math.sign(b),1.5);
   Bd(d,23,0,-6.6,.9,1.15,4.6,'#6a4630');Pd(d,'CAPITOL TOURS',23.6,1.9,-6.6,1,0,2.2,'#8a3d2e','#fff');
   {const[fx,fz]=M4[d](28,0);cellAt(fx-12,fx+12,fz-12,fz+12,d==='S'?'South Foyer':'North Foyer','Visitors have walked in through these doors since 1888.')}
   if(d==='N'){for(let k=0;k<8;k++)Bd(d,30.4+k*.55,0,0,.5,.05,5.2,k%2?'#2a2723':'#47403a');Bd(d,34.8,0,0,4.5,.02,5.2,'#1d1b19');for(const[a,b,w,dd]of[[34.3,-2.7,8.6,.12],[34.3,2.7,8.6,.12],[38.6,0,.12,5.4]])Bd(d,a,0,b,w,.9,dd,'#8a6140');
    Pd(d,'STAIRS DOWN TO THE EXTENSION',36,3.2,-2.75,0,1,3.4,'#15233f','#fff');{const[sx,sz]=M4[d](28,0);trig.push({x:sx,z:sz,r:2.6,label:'E  Stairs down to the Extension',fn:()=>go('E',0,-8.6,0)})}
    for(const[a0,b0,a1,b1]of[[30,-2.7,38.6,-2.7],[30,2.7,38.6,2.7],[38.6,-2.7,38.6,2.7]]){const p=M4[d](a0,b0),q=M4[d](a1,b1);segs.push([p[0],p[1],q[0],q[1]])}}
   {const[ex,ez]=M4[d](39.4,0);trig.push({x:ex,z:ez,r:2.4,label:'E  Go outside',fn:()=>capLeave(d)})}}
  if(id==='2'){
   for(const d of['S','N']){const lobby=d==='S'?[[22.4-4,22.4+4],[22.4+14.4,22.4+18.4]]:[[22.4-4,22.4+4],[22.4-18.4,22.4-14.4]];Wd(d,11,-22.4,11,22.4,[[22.4-3.4,22.4+3.4]],HW);Wd(d,15.5,-22.4,15.5,22.4,lobby,HW);Wd(d,11,-22.4,41,-22.4);Wd(d,11,22.4,41,22.4);Wd(d,41,-22.4,41,22.4)}
   {const d='S',a0=15.5,a1=40.5,bh=12,Hc=11;Wd(d,a0,-bh,a0,bh,[[bh-4,bh+4]],Hc,wc,false);for(const sg of[-1,1])Wd(d,a0,sg*bh,a1,sg*bh,[],Hc);Wd(d,a1,-bh,a1,bh,[],Hc,'#d9c9a2');
    const[c0x,c0z]=M4[d](a0,-bh),[c1x,c1z]=M4[d](a1,bh);tall.push({x0:Math.min(c0x,c1x),x1:Math.max(c0x,c1x),z0:Math.min(c0z,c1z),z1:Math.max(c0z,c1z),h:Hc});cellAt(c0x,c1x,c0z,c1z,'House Chamber','The House has 150 members. Each has a desk, a chair, and a view of the Speaker.');
    Bd(d,a1-1.6,0,0,3.2,1.1,10,'#6a4630');Bd(d,a1-2.4,1.1,0,1.2,1.1,2.4,'#8a6140');
    for(let r=0;r<9;r++){const rr=5.2+r*1.35,mx=Math.min(1.32,Math.asin(Math.min(.97,(bh-1.3)/rr))),n=Math.floor(2*mx*rr/1.55);for(let k=0;k<n;k++){const ps=-mx+(k+.5)/n*2*mx,a=a1-1.0-rr*Math.cos(ps),b=rr*Math.sin(ps);if(a<a0+1.6)continue;Bd(d,a,0,b,1.25,.78,.75,'#7c6149',PI/2-ps);Bd(d,a-.75*Math.cos(ps),0,b+.75*Math.sin(ps),.5,.45,.5,'#3d4a57',PI/2-ps)}}
    for(const sg of[-1,1]){Bd(d,(a0+a1)/2,5,sg*(bh-1.2),a1-a0,.3,2.4,'#8a6140');Bd(d,(a0+a1)/2,5.3,sg*(bh-2.4),a1-a0,.9,.08,'#6a4630')}Bd(d,a0+1.2,5,0,2.4,.3,2*bh,'#8a6140');
    {const[fx,fz]=M4[d](a1-.8,-5.5);flag(fx,fz,'tx');const[gx,gz]=M4[d](a1-.8,5.5);flag(gx,gz,'us')}
    Pd(d,'HOUSE CHAMBER',a0-.3,5.7,0,-1,0,4,'#6b2f22','#f4e9cf');Pd(d,'HOUSE OF REPRESENTATIVES',a1-.3,8.6,0,-1,0,6,'#15233f','#fff');
    Pd(d,"GOVERNOR'S PUBLIC RECEPTION ROOM",15.2,4.6,16.4,-1,0,4,'#6b2f22','#f4e9cf');{const[gx,gz]=M4[d](28,17.6);cellAt(gx-12,gx+12,gz-5,gz+5,"Governor's Public Reception Room",'Open to visitors on tours. Please admire the chairs from a polite distance.');
     for(let k=0;k<5;k++)Bd(d,19+k*4.4,0,17.6,1.1,.8,5,'#5a3a24');Bd(d,28,0,17.6,24,.8,1.6,'#5a3a24')}}
   {const d='N',a0=15.5,a1=34,bh=9,Hc=10;Wd(d,a0,-bh,a0,bh,[[bh-4,bh+4]],Hc,wc,false);for(const sg of[-1,1])Wd(d,a0,sg*bh,a1,sg*bh,[],Hc);Wd(d,a1,-bh,a1,bh,[],Hc,'#d9c9a2');
    const[c0x,c0z]=M4[d](a0,-bh),[c1x,c1z]=M4[d](a1,bh);tall.push({x0:Math.min(c0x,c1x),x1:Math.max(c0x,c1x),z0:Math.min(c0z,c1z),z1:Math.max(c0z,c1z),h:Hc});cellAt(c0x,c1x,c0z,c1z,'Senate Chamber','The Senate has 31 members, so the chamber is cozier than the House.');
    Bd(d,a1-1.4,0,0,2.8,1.1,6,'#6a4630');Bd(d,a1-2.1,1.1,0,1.1,1.1,2.2,'#8a6140');
    for(const[rr,n]of[[4.2,9],[5.9,10],[7.6,12]])for(let k=0;k<n;k++){const mx=Math.min(1.25,Math.asin(Math.min(.97,(bh-1.2)/rr))),ps=-mx+(k+.5)/n*2*mx,a=a1-1.0-rr*Math.cos(ps),b=rr*Math.sin(ps);Bd(d,a,0,b,1.25,.78,.75,'#7c6149',PI/2-ps);Bd(d,a-.75*Math.cos(ps),0,b+.75*Math.sin(ps),.5,.45,.5,'#3d4a57',PI/2-ps)}
    {const[fx,fz]=M4[d](a1-.8,-4);flag(fx,fz,'tx');const[gx,gz]=M4[d](a1-.8,4);flag(gx,gz,'us')}
    Pd(d,'SENATE CHAMBER',a0-.3,5.7,0,-1,0,4,'#6b2f22','#f4e9cf');Pd(d,'SENATE',a1-.3,7.6,0,-1,0,4,'#15233f','#fff');
    /* Legislative Reference Library, west side of the north arm */
    Wd(d,a0,-bh-.6,41,-bh-.6);Pd(d,'LEGISLATIVE REFERENCE LIBRARY',15.2,5.2,-16.4,-1,0,4.2,'#15233f','#fff');Pd(d,'ROOM 2N.3',15.2,3.9,-16.4,-1,0,1.7,'#15233f','#fff');
    for(let r=0;r<4;r++)for(let q=0;q<8;q++){const a=a0+2.4+q*2.6,b=-13-r*2.2;Bd(d,a,0,b,2.2,2.5,.5,'#6a4630');for(let y=0;y<5;y++)Bd(d,a,.2+y*.45,b+.28,2.0,.32,.06,['#8a1f24','#1b3a73','#2f7a3c','#c9a24a','#5a3a24'][(q+y+r)%5])}
    Bd(d,a0+1.4,0,-20.2,.8,1.1,4,'#8a6140');{const[lx,lz]=M4[d](27,-16.5);cellAt(lx-12,lx+12,lz-5,lz+5,'Legislative Reference Library','Staff here help find Texas laws, bills, and the stories behind them.')}}}
  /* ---- Extension level E1: concourse, open-air rotunda, committee rooms ---- */
  if(EX){const Zs=-5,Zn=-76;
   wall(-9,Zs,-9,Zn,[[12.5,17.5],[43.5,48.5]]);wall(9,Zs,9,Zn,[[12.5,17.5],[43.5,48.5]]);wall(-9,Zs,9,Zs);wall(-9,Zn,9,Zn,[[6.2,11.8]],HE);
   for(const sg of[-1,1])for(const[z0,z1,lb]of[[-12,-28,'E1.010'],[-42,-60,'E1.012']]){const x1=sg*27,zm=(z0+z1)/2;wall(sg*9,z0,x1,z0);wall(sg*9,z1,x1,z1);wall(x1,z0,x1,z1);
    box(V,sg*25.6,0,zm,1.4,.5,Math.abs(z0-z1)*.8,C('#6a4630'));for(let r=0;r<3;r++)for(let k=0;k<5;k++)box(V,sg*(13+r*2.2),0,zm-5+k*2.5,.5,.45,1.6,C('#3d4a57'));for(let k=0;k<7;k++)box(V,sg*24.5,.5,zm-4.5+k*1.5,.8,.7,.8,C('#7c6149'));
    plate('COMMITTEE HEARING ROOM '+lb,sg*8.6,4.85,zm,-sg,0,4.2,'#6b2f22','#f4e9cf');cellAt(sg*9,x1,z0,z1,'Committee Hearing Room '+lb,'Citizens come here to speak at public hearings. The microphones are on; the coffee is optional.')}
   cyl(V,0,0,-38,3.3,3.3,.9,C('#8c8479'),24);cyl(V,0,.9,-38,2.9,2.9,.12,C('#f4f1ea'),24);star(V,0,1.03,-38,2.4,C(GLD),1);
   for(let i=0;i<28;i++){const a0=i/28*TAU,a1=(i+1)/28*TAU;segs.push([Math.cos(a0)*3.4,-38+Math.sin(a0)*3.4,Math.cos(a1)*3.4,-38+Math.sin(a1)*3.4])}
   plate('CAPITOL EXTENSION  LEVEL E1',0,4.2,Zs-.4,0,-1,3.8,'#15233f','#fff');
   cellAt(-9,9,-76,-5,'The Capitol Extension','Built underground in the early 1990s so the 1888 building could stay as it was. The rotunda in the middle is open to the sky.');
   trig.push({x:0,z:-8.2,r:2.4,label:'E  Stairs up to the Capitol',fn:()=>go('1',0,-27,PI)});trig.push({x:0,z:-71.5,r:2.8,label:'E  Climb out to the north lawn',fn:()=>capLeave('X')});
   for(let k=0;k<8;k++)box(V,0,0,-70-k*.45,5.4,.04,.4,C(k%2?'#a89a88':'#bfb09c'));
   for(let z=-14;z>-72;z-=14)for(const sx of[-8.2,8.2]){cyl(V,sx,HE-.9,z,.05,.05,.9,C('#444'),4);cyl(V,sx,HE-1.3,z,.45,.2,.45,C('#f7e9b8'),10)}
   tall.push({x0:-7.5,x1:7.5,z0:-45.5,z1:-30.5,h:9.5})}
  /* ---- floors, ceilings ---- */
  sc.add(shapeMesh(fl,id==='2'?[[0,0,RB]]:[],0,new T.MeshLambertMaterial({map:texTile(id),side:T.DoubleSide})));
  {const ch=holes.slice();if(!EX)for(const t of tall)if(t.h<12)ch.push([[t.x0,t.z0],[t.x0,t.z1],[t.x1,t.z1],[t.x1,t.z0]]);sc.add(shapeMesh(fl,ch,HE,vmat,C(EX?'#d8b09c':CEILC)));
   if(!EX)for(const t of tall)if(t.h<12){sc.add(shapeMesh([[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]],[],t.h,vmat,C('#e9dcc0')));star(V,(t.x0+t.x1)/2,t.h-.04,(t.z0+t.z1)/2,2.2,C(GLD),-1)}}
  if(!EX){for(const[a,b,c,e]of[[-87,-43,87,-43],[87,-43,87,43],[87,43,-87,43],[-87,43,-87,-43]])segs.push([a,b,c,e])}else segs.push([-9,-76.5,9,-76.5]);
  sc.add(new T.Mesh(V.build(),vmat));if(PT.p.length)sc.add(new T.Mesh(PT.build(),new T.MeshLambertMaterial({map:texPort(),side:T.DoubleSide})));if(SD.p.length)sc.add(new T.Mesh(SD.build(),new T.MeshLambertMaterial({map:texSeals(),side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})));
  /* ---- people: a tour guide, a guard, visitors (each their own mesh, bubbles use the capGuide, capGuard and capVis line pools) ---- */
  const shirt=['#bf5700','#2d6a4f','#2d4a73','#8a3d2e','#6a4c93','#c9a24a'],P=(o,pool,path,ex={})=>npcs.push(Object.assign({o,pool,path,x:0,z:0,yaw:0,say:0},ex)),gd={sh:'#8a1f24',pt:'#2f3340',hat:'band',hatc:'#f2f2f2',long:true,hair:'#4a2f1c',sk:'#d9a27c'},gu={sh:'#1b2a4a',pt:'#1b2a4a',hat:'band',hatc:'#1b2a4a'},vs=()=>({sh:pick(shirt),pt:pick(['#2d3f5e','#4b4b4f','#6b5a3e']),hat:pick([null,'cap','visor',null])});
  if(id==='1'){P(gd,'capGuide',{fixed:[-5.5,6.5]},{guide:1});P(gu,'capGuard',{fixed:[-3.4,35]});for(let k=0;k<5;k++)P(vs(),'capVis',{c:[0,0],r:5+k*.9,w:(k%2?-1:1)*(.12+k*.01),ph:k*1.3});for(let k=0;k<2;k++)P(vs(),'capVis',{pace:1,x0:-45+k*70,z0:1.4,x1:-24+k*70,z1:-1.2,w:.2+k*.05});P(vs(),'capVis',{pace:1,x0:-3,z0:16,x1:3,z1:32,w:.2})}
  if(id==='2'){for(let k=0;k<4;k++)P(vs(),'capVis',{c:[0,0],r:9.4,w:(k%2?-1:1)*.14,ph:k*1.5});P({...gd,sh:'#2d4a73'},'capGuide',{fixed:[0,-14]},{guide:1});P(vs(),'capVis',{pace:1,x0:25,z0:-1.5,x1:70,z1:1.5,w:.15})}
  if(EX){for(let k=0;k<4;k++)P(vs(),'capVis',{c:[0,-38],r:4.6+k*.5,w:(k%2?-1:1)*.15,ph:k*1.7});P(gd,'capGuide',{fixed:[3.5,-17]},{guide:1});P(gu,'capGuard',{fixed:[-2,-69]})}
  for(const n of npcs){n.m=npcMesh(n.o);sc.add(n.m);n.b=bubSpr();sc.add(n.b)}
  L.hiAt=(x,z)=>{for(const t of tall)if(x>t.x0&&x<t.x1&&z>t.z0&&z<t.z1)return t.h-.5;return HE-.6};
  return L};
 /* ---- level change, leaving, stairs menu ---- */
 const go=(id,x,z,yaw)=>{if(ins.scene)dispose();const L=build(id);ins.scene=L.s;ins.segs=L.segs;ins.cells=[];ins.n=id==='E'?'E1':+id;ins.lv=L;L.s.add(me.g);me.x=x;me.z=z;me.y=0;me.vy=0;me.v=0;me.yaw=camYaw=yaw;ins.room=null;ins.hi=L.hiAt(x,z);const nm={1:'First floor',2:'Second floor',E:'Capitol Extension, level E1'}[id];toast(nm+'.',2.2)};
 const menu=from=>{mode='card';release();const ro=from==='2'?'1':'2',btn=(t,f)=>[t,()=>{mode='play';f()}],B=[];if(from!=='1')B.push(btn('First floor: rotunda, wings, entrances',()=>go('1',14.2,0,Math.PI/2)));if(from!=='2')B.push(btn('Second floor: House, Senate, Governor’s Room, Library',()=>go('2',14.2,0,Math.PI/2)));B.push(btn('Extension E1: committee rooms and the open-air rotunda',()=>go('E',0,-8.6,0)));B.push(['Stay here',()=>mode='play']);sheet('<h2>Stairs and elevator</h2><p>Texas State Capitol. Room positions are simplified, not surveyed.</p>',B)};
 const capLeave=k=>{const d=CAPDOORS.find(q=>q.k===k)||CAPDOORS[0],o={S:[0.06,1.7,0],N:[-.06,-1.7,Math.PI],X:[0,-7,Math.PI]}[k];ins.out={x:d.x+o[0],z:d.z+o[1],y:Y(d.x+o[0],d.z+o[1]),yaw:o[2]};leave()};
 enterCapitol=(k)=>{const keep=ins?ins.out:{x:me.x,z:me.z,yaw:me.yaw,y:me.y};if(ins)dispose();hideBubbles();st.fly=false;speedUi();ins={k:'CAPITOL',b:{name:'Texas State Capitol'},f:{},list:[1],out:keep,want:null,n:1,segs:[],cells:[],hi:6.8,tick:capTick,scene:null,capK:k};st.ride=0;me.sc.visible=false;$('mini').hidden=true;
  if(k==='N')go('1',0,-38,Math.PI);else if(k==='X')go('E',0,-72.5,Math.PI);else go('1',0,38,0);
  toast('Texas State Capitol, built 1888. Walk in. Stairs and elevators are marked.',5)};
 const capTick=()=>{const L=ins.lv,now=performance.now()/1000,dt=Math.min(.1,L.t?now-L.t:.016);L.t=now;ins.hi=L.hiAt(me.x,me.z);let near=null,nd=4.6;
  for(const n of L.npcs){const p=n.path;if(p.fixed){n.x=p.fixed[0];n.z=p.fixed[1];const dx=me.x-n.x,dz=me.z-n.z;if(Math.hypot(dx,dz)<9)n.yaw=Math.atan2(dx,-dz)}
   else if(p.pace){const q=(1-Math.cos(now*p.w))/2;n.x=lerp(p.x0,p.x1,q);n.z=lerp(p.z0,p.z1,q);n.yaw=Math.atan2(p.x1-p.x0,-(p.z1-p.z0))+(Math.sin(now*p.w)<0?Math.PI:0)}
   else{const a=p.ph+now*p.w,sg=Math.sign(p.w);n.x=p.c[0]+Math.cos(a)*p.r;n.z=p.c[1]+Math.sin(a)*p.r;n.yaw=Math.atan2(-Math.sin(a)*sg,-Math.cos(a)*sg)}
   n.m.position.set(n.x,Math.abs(Math.sin(now*3+n.x))*.03,n.z);n.m.rotation.y=-n.yaw;n.b.position.set(n.x,2.55,n.z);const d=Math.hypot(me.x-n.x,me.z-n.z);if(d<nd){nd=d;near=n}n.say-=dt;if(n.say<=0)n.b.visible=false}
  L.sp-=dt;if(near&&L.sp<=0&&nd<4.4){sayTo(near.b,deal(near.pool));near.say=6;L.sp=9}
  if(near&&near.guide&&nd<2.8)return['E  Ask the guide for a fact',()=>{const q=deal('capGuide');toast(q,7);sayTo(near.b,q);near.say=7}];
  for(const t of L.trig)if(t.fn&&Math.hypot(t.x-me.x,t.z-me.z)<t.r)return[t.label,t.fn];
  const c=L.cells.find(c=>me.x>c.x0&&me.x<c.x1&&me.z>c.z0&&me.z<c.z1);if(c&&L.cur!==c){L.cur=c;toast(c.name+'. '+c.msg,5)}else if(!c)L.cur=null;return null};
}}
