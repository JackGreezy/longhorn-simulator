/* ---------- Texas State Capitol, exterior. Built only when the map reaches it (Z1>1400). Runs after 38-built.js ---------- */
const CAPDOORS=[];let capAct=()=>null;
const capTube=(G,a,b,r0,r1,c,n=8)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],L=Math.hypot(d[0],d[1],d[2])||1,k=d.map(v=>v/L),u=Math.abs(k[1])<.9?[0,1,0]:[1,0,0],X=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];let p=X(k,u);const pl=Math.hypot(p[0],p[1],p[2])||1;p=p.map(v=>v/pl);const q=X(k,p),R=(c0,r,i)=>{const t=i/n*TAU,ct=Math.cos(t),st=Math.sin(t);return[c0[0]+(p[0]*ct+q[0]*st)*r,c0[1]+(p[1]*ct+q[1]*st)*r,c0[2]+(p[2]*ct+q[2]*st)*r]};
 for(let i=0;i<n;i++){const t=(i+.5)/n*TAU,ct=Math.cos(t),st=Math.sin(t);G.quad(R(a,r0,i+1),R(b,r1,i+1),R(b,r1,i),R(a,r0,i),[p[0]*ct+q[0]*st,p[1]*ct+q[1]*st,p[2]*ct+q[2]*st],c);G.tri(a,R(a,r0,i+1),R(a,r0,i),[-k[0],-k[1],-k[2]],c);G.tri(b,R(b,r1,i),R(b,r1,i+1),k,c)}};
if(Z1>1400){{
 /* centre of the rotunda (OSM footprint, cross-checked with the Goddess of Liberty node), axis tilted like the Austin street grid (Goddess to Tejano Monument line) */
 const CX=-91,CZ=1264,R0=-.037,cr=Math.cos(R0),sr=Math.sin(R0),Pw=(e,s)=>[CX+e*cr-s*sr,CZ+e*sr+s*cr];
 let gmin=1e9,gmax=-1e9;for(const[e,s]of[[-86,-27],[86,-27],[-86,27],[86,27],[0,-44],[0,44],[-30,44],[30,44],[0,0]]){const[x,z]=Pw(e,s),y=Y(x,z);gmin=Math.min(gmin,y);gmax=Math.max(gmax,y)}
 const g=gmax-.4,YB=gmin-3,DK=g+4.2,TOP=g+21.4;/* grade, foundation base, portico deck (first floor), main cornice */
 const GR='#b9796a',GRD='#a06656',GRL='#c98d7c',TRM='#d6c3a8',DM1='#c9a08e',DM2='#b98c7a',GLS='#2c3844',GOLD='#dcb84e',BRZ='#3d372f',CRM='#e6e0d0',IRON='#232527';
 const G=new Geo(),GG=new Geo(),WK=new Geo();
 const bx=(e,y,s,w,h,d,c)=>{const[x,z]=Pw(e,s);box(G,x,y,z,w,h,d,C(c),R0)};
 const FM={S:(a,b)=>[a,b],N:(a,b)=>[a,-b],E:(a,b)=>[b,a],W:(a,b)=>[-b,a]},FR={S:R0,N:R0,E:R0+Math.PI/2,W:R0+Math.PI/2};
 const fb=(f,a,y,b,w,h,d,c)=>{const[e,s]=FM[f](a,b),[x,z]=Pw(e,s);box(G,x,y,z,w,h,d,C(c),FR[f])};
 const fq=(f,P,n,c)=>{const q=P.map(([a,b,y])=>{const[e,s]=FM[f](a,b),[x,z]=Pw(e,s);return[x,y,z]}),[ne,ns]=FM[f](n[0],n[1]);G.quad(q[0],q[1],q[2],q[3],[ne*cr-ns*sr,n[2],ne*sr+ns*cr],C(c))};
 const ft=(f,P,n,c)=>{const q=P.map(([a,b,y])=>{const[e,s]=FM[f](a,b),[x,z]=Pw(e,s);return[x,y,z]}),[ne,ns]=FM[f](n[0],n[1]);G.tri(q[0],q[1],q[2],[ne*cr-ns*sr,n[2],ne*sr+ns*cr],C(c))};
 const fcol=(f,a,b,y,h,r)=>{const[e,s]=FM[f](a,b),[x,z]=Pw(e,s);cyl(G,x,y,z,r*1.25,r*1.25,.5,C(GRL),12);cyl(G,x,y+.5,z,r,r*.9,h-1.5,C(GRL),12);cyl(G,x,y+h-1,z,r*.9,r*1.3,1,C(TRM),12);fb(f,a,y+h-.02,b,r*3,.45,r*3,GRL)};
 const lathe=(cx,cz,pr,n,cf)=>{for(let j=0;j<pr.length-1;j++){const[r0,y0]=pr[j],[r1,y1]=pr[j+1],L=Math.hypot(r0-r1,y1-y0)||1,nr=(y1-y0)/L,ny=(r0-r1)/L;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,m=(a+b)/2;G.quad([cx+Math.cos(b)*r0,y0,cz+Math.sin(b)*r0],[cx+Math.cos(b)*r1,y1,cz+Math.sin(b)*r1],[cx+Math.cos(a)*r1,y1,cz+Math.sin(a)*r1],[cx+Math.cos(a)*r0,y0,cz+Math.sin(a)*r0],[Math.cos(m)*nr,ny,Math.sin(m)*nr],C(cf(i,j)))}}};
 /* ---- main block: rusticated basement, two floors, cornice, parapet ---- */
 bx(0,YB,0,173,DK-YB-.6,54.2,GRD);
 for(let k=0;k<4;k++){const y=g+k*.86+.3;if(y>YB+.5){bx(0,y,0,173.4,.12,54.6,'#7e3f32')}}
 bx(0,DK-.6,0,173.4,.7,54.6,TRM);/* string course */
 bx(0,DK,0,172.5,TOP-DK,54,GR);
 bx(0,TOP-1.4,0,174.6,1.4,56.4,GRL);bx(0,TOP-.1,0,173.6,.5,55.2,TRM);
 for(const[a,s,w,d]of[[0,-27.6,173.6,.5],[0,27.6,173.6,.5],[-86.8,0,.5,55.2],[86.8,0,.5,55.2]])bx(a,TOP+.4,s,w,1.1,d,GRD);
 for(const sx of[-1,1])for(const sz of[-1,1])bx(sx*85.4,YB,sz*26.6,2.4,TOP-YB,2.4,GRL);/* corner quoins */
 for(const sx of[-1,1])for(const sz of[-1,1])for(let k=0;k<5;k++)bx(sx*85.4,DK+k*3.4,sz*26.6,2.9,.5,2.9,TRM);
 /* windows: basement slits, then two tall rows */
 const win=(f,a,b,y,w,h)=>{fb(f,a,y-.3,b+.08,w+.8,h+.8,.18,TRM);fb(f,a,y,b+.2,w,h,.16,GLS);fb(f,a,y+h*.5,b+.3,w,.14,.08,TRM)};
 for(const f of['S','N'])for(const sg of[-1,1])for(let k=0;k<10;k++){const a=sg*(29.5+5.7*k);win(f,a,27,g+1,1.5,1.7);win(f,a,27,DK+1.4,2.1,4.9);win(f,a,27,DK+9.4,2.1,5.2);fb(f,a,DK+14.8,27.1,2.5,.8,.22,TRM)}
 for(const f of['E','W'])for(const sg of[-1,1])for(let k=0;k<3;k++){const a=sg*(15.5+4*k);win(f,a,86.4,g+1,1.5,1.7);win(f,a,86.4,DK+1.4,2.0,4.9);win(f,a,86.4,DK+9.4,2.0,5.2)}
 /* ---- pedimented porticos: arms N and S (6 columns), wing ends E and W (4 columns) ---- */
 const portico=(f,wh,b0,bw,nc,sp,ch,steps)=>{const bf=b0+bw,yc=DK,ye=yc+ch,pr=wh>20?5.4:3.1;
  fb(f,0,YB,(b0+bf)/2,wh*2+2,DK-YB,bf-b0,GRD);/* deck */
  for(let k=1;k<=steps;k++)fb(f,0,YB,bf+k*.95-.45,wh*1.5+k*1.4,DK-YB-k*(4.2/(steps+.4)),.95,k%2?GRL:GR);
  fb(f,0,DK,b0+(bw-3.3)/2,wh*2-1,ch+2.4,bw-3.3,GR);/* recessed wall */
  for(let k=0;k<nc;k++)fcol(f,(k-(nc-1)/2)*sp,bf-1.7,DK,ch,wh>20?.95:.7);
  fb(f,0,ye,(b0+bf)/2,wh*2,2.4,bf-b0,GRL);fb(f,0,ye+2.4,(b0+bf)/2,wh*2+.6,.5,bf-b0+.6,TRM);
  const y1=ye+2.9,yr=y1+pr,hw=wh+.3,n=[0,1,0];
  ft(f,[[-hw,bf+.3,y1],[hw,bf+.3,y1],[0,bf+.3,yr]],[0,1,0],GRL);/* tympanum face */
  ft(f,[[-hw+1.2,bf+.35,y1+.5],[hw-1.2,bf+.35,y1+.5],[0,bf+.35,yr-.9]],[0,1,0],GRD);
  fb(f,0,y1+1.2,bf+.5,pr*.9,.9,.2,GOLD);/* star in the pediment */
  fq(f,[[-hw,b0,y1],[0,b0,yr],[0,bf+.3,yr],[-hw,bf+.3,y1]],[-pr,0,hw],GRD);fq(f,[[hw,b0,y1],[0,b0,yr],[0,bf+.3,yr],[hw,bf+.3,y1]],[pr,0,hw],GRD);
  for(let k=0;k<3;k++)fb(f,(k-1)*sp*.8,DK+.1,b0+bw-3.3+.05,2.6,5.4,.18,BRZ)};/* doorways */
 portico('S',24,27,14.7,6,6.6,12.6,6);portico('N',24,27,14.7,6,6.6,12.6,6);
 portico('E',12,86,3.9,4,4.8,10.4,3);portico('W',12,86,3.9,4,4.8,10.4,3);
 /* ---- dome: tall granite base, colonnaded drum, ribbed dome, lantern, spire, Goddess of Liberty ---- */
 const cx=CX,cz=CZ;
 cyl(G,cx,TOP,cz,17,16,g+30-TOP,C(GR),32);cyl(G,cx,g+29.4,cz,17.6,17.6,1,C(GRL),32);
 for(let i=0;i<8;i++){const a=i/8*TAU+Math.PI/8;box(G,cx+Math.cos(a)*16.4,TOP,cz+Math.sin(a)*16.4,1.6,g+29-TOP,2.8,C(GRL),a)}
 cyl(G,cx,g+30.3,cz,14.8,14.8,.9,C(TRM),32);
 cyl(G,cx,g+31.2,cz,12.2,12.2,10.4,C(DM1),32);
 for(let i=0;i<16;i++){const a=i/16*TAU,x=cx+Math.cos(a)*13.4,z=cz+Math.sin(a)*13.4;cyl(G,x,g+31.2,z,.7,.7,.5,C(TRM),8);cyl(G,x,g+31.7,z,.55,.5,8.9,C(DM1),8);cyl(G,x,g+40.5,z,.5,.75,1.1,C(TRM),8);box(G,cx+Math.cos(a+TAU/32)*12.25,g+33.2,cz+Math.sin(a+TAU/32)*12.25,1.5,5.2,.2,C(GLS),a+TAU/32+Math.PI/2)}
 cyl(G,cx,g+41.6,cz,14.4,14.4,1.7,C(TRM),32);cyl(G,cx,g+43.3,cz,13.9,13.4,.7,C(DM2),32);
 lathe(cx,cz,[[12.6,g+44],[12.5,g+45.2],[11.9,g+48.6],[10.8,g+52.2],[9.2,g+56],[7.4,g+59.7],[5.5,g+62.8],[4.1,g+65],[3.6,g+66.3]],32,(i,j)=>i%2?DM1:DM2);
 for(let k=0;k<8;k++){const a=k/8*TAU+TAU/16,r=11.4;box(G,cx+Math.cos(a)*r,g+49.2,cz+Math.sin(a)*r,1.1,1.9,.5,C(GLS),a+Math.PI/2)}
 cyl(G,cx,g+66.3,cz,3.9,3.9,.5,C(TRM),16);cyl(G,cx,g+66.8,cz,3.2,3.2,6.2,C(DM1),16);
 for(let i=0;i<8;i++){const a=i/8*TAU,x=cx+Math.cos(a)*3.5,z=cz+Math.sin(a)*3.5;cyl(G,x,g+66.8,z,.22,.2,6.2,C(TRM),6)}
 cyl(G,cx,g+72.8,cz,4.2,4.2,.5,C(TRM),16);
 lathe(cx,cz,[[3.6,g+73.3],[3.2,g+74.3],[2.2,g+75.7],[1.1,g+77],[.55,g+78.2]],16,(i)=>i%2?DM1:DM2);
 cyl(G,cx,g+78.2,cz,.5,.28,8.2,C(DM1),8);cyl(G,cx,g+82.5,cz,.9,.9,.5,C(GOLD),8);
 {const y=g+86.4;cyl(G,cx,y,cz,.7,.55,.9,C(TRM),8);const yy=y+.9;
  cyl(G,cx,yy,cz,.55,.3,2.4,C(CRM),10);/* gown */
  cyl(G,cx,yy+2.4,cz,.3,.22,.55,C(CRM),8);cyl(G,cx,yy+2.95,cz,.17,.14,.34,C(CRM),8);
  capTube(G,[cx+.1,yy+2.55,cz],[cx+.55,yy+3.05,cz+.02],.09,.07,C(CRM),6);capTube(G,[cx+.55,yy+3.05,cz],[cx+.75,yy+3.5,cz],.07,.06,C(CRM),6);
  const sc=[cx+.78,yy+3.85,cz+.05],rr=.7;for(let i=0;i<5;i++){const a=i/5*TAU+Math.PI/2,b=a+TAU/10,c2=a-TAU/10;const p=(t,q)=>[sc[0]+Math.cos(t)*q,sc[1]+Math.sin(t)*q,sc[2]];G.tri(p(a,rr),p(b,rr*.42),p(c2,rr*.42),[0,0,1],C(GOLD));G.tri(p(0,0),p(b,rr*.42),p(a,rr),[0,0,1],C(GOLD));G.tri(p(0,0),p(a,rr),p(c2,rr*.42),[0,0,1],C(GOLD))}}
 /* ---- grounds ---- */
 const strip=(Gx,x0,z0,x1,z1,w,dy,col,tile=0)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.ceil(L/6)),nx=-(z1-z0)/L*w/2,nz=(x1-x0)/L*w/2;for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,ax=lerp(x0,x1,t0),az=lerp(z0,z1,t0),bx2=lerp(x0,x1,t1),bz=lerp(z0,z1,t1),P=(x,z)=>[x,Y(x,z)+dy,z],v0=tile?t0*L/tile:0,v1=tile?t1*L/tile:0;Gx.quad(P(ax-nx,az-nz),P(ax+nx,az+nz),P(bx2+nx,bz+nz),P(bx2-nx,bz-nz),UP,col,v0,v1,0,tile?w/tile:0)}};
 {const[ax,az]=Pw(0,47),[bx2,bz]=Pw(0,247);strip(WK,ax,az,bx2,bz,10,.1,WH,4);/* the Great Walk: black and white paving */
  for(const sg of[-1,1]){const[px,pz]=Pw(sg*5.8,47),[qx,qz]=Pw(sg*5.8,247);strip(G,px,pz,qx,qz,1.6,.09,C('#b9aa90'))}
  const[a2,b2]=Pw(0,-47),[c2,d2]=Pw(0,-47),[nx,nz]=[-56.7,1160.5];strip(G,a2,b2,nx,nz+5.6,5,.09,C('#c8bda6'));/* north walk to the Extension */
  const[sx0,sz0]=Pw(-30,47),[sx1,sz1]=Pw(30,47);strip(G,sx0,sz0+7.5,sx1,sz1+7.5,15,.09,C('#c4b79e'))}/* apron at the south steps */
 /* cannons beside the south lawn */
 for(const sg of[-1,1]){const[x,z]=Pw(sg*30,64),y=Y(x,z)+.1,d=sg;capTube(G,[x,y+1.15,z],[x+d*2.7*.3,y+1.6,z+2.7],.3,.24,C('#2a2a2a'),10);box(G,x,y+.3,z,.9,.55,2.4,C('#5b4128'),R0);for(const w of[-1,1])capTube(G,[x+w*.55,y+.75,z+.1],[x+w*.7,y+.75,z+.1],.72,.72,C('#5b4128'),12)}
 /* monuments (OSM positions); plain granite plinths with bronze figures, no Confederate soldier figures */
 const fig=(x,y,z,h,c)=>{const k=h/1.8;cyl(G,x,y,z,.22*k,.2*k,.9*k,C(c),8);cyl(G,x,y+.9*k,z,.3*k,.22*k,.7*k,C(c),8);cyl(G,x,y+1.58*k,z,.13*k,.12*k,.24*k,C(c),8);capTube(G,[x+.26*k,y+1.45*k,z],[x+.45*k,y+1.95*k,z],.06*k,.05*k,C(c),5)};
 const plinth=(x,z,w,d,h)=>{const y=Y(x,z);box(G,x,y-.2,z,w,.8,d,C('#a89a88'));box(G,x,y+.6,z,w*.8,.6,d*.8,C('#b4a591'));box(G,x,y+1.2,z,w*.62,h,d*.62,C('#8f8173'));return y+1.2+h};
 const plq=(t,x,y,z,w)=>{const m=new T.Mesh(new T.PlaneGeometry(w,w*96/512),new T.MeshBasicMaterial({map:signTex(t,'#2b2623','#e9dcc0')}));m.position.set(x,y,z);scene.add(m)};
 if(typeof CAPMON_OLD!=='undefined'){let y=plinth(-105,1360,7.6,5.4,3.2);for(let k=0;k<4;k++)fig(-105+(k-1.5)*1.3,y,1360,1.9+(k%2)*.2,BRZ);plq('HEROES OF THE ALAMO',-105,Y(-105,1360)+.8,1360+2.9,3.6)}
 if(typeof CAPMON_OLD!=='undefined'){const y=plinth(-135,1351,5.6,3.8,2.4);plq('TEXAS RANGERS',-135,Y(-135,1351)+.7,1351+2,3.1)}
 if(typeof CAPMON_OLD!=='undefined'){const y=plinth(-157,1432,3.6,3.6,1.8);fig(-157,y,1432,2.1,BRZ);cyl(G,-157,y+2.12,1432,.28,.18,.3,C('#5a1f18'),8);plq('VOLUNTEER FIREMEN',-157,Y(-157,1432)+.7,1432+2.1,3.1)}
 if(typeof CAPMON_OLD!=='undefined'){const x=-84,z=1457,y=Y(x,z);cyl(G,x,y-.2,z,5.6,5.6,.7,C('#a89a88'),24);cyl(G,x,y+.5,z,4.8,4.8,.3,C('#b4a591'),24);for(let k=0;k<6;k++){const a=k/6*TAU;fig(x+Math.cos(a)*2.6,y+.8,z+Math.sin(a)*2.6,1.7+(k%3)*.25,BRZ)}box(G,x,y+.8,z,1.2,3.2,1.2,C('#8f8173'));plq('TEJANO MONUMENT',x,y+.7,z+5.8,3.1)}
 if(typeof CAPMON_OLD!=='undefined'){const x=-199,z=1419,y=Y(x,z);for(let k=0;k<9;k++){const a=-.9+k*.225,wx=x+Math.sin(a)*7,wz=z-Math.cos(a)*7+7;box(G,wx,Y(wx,wz),wz,1.7,1.9,.7,C('#8f8173'),-a)}for(let k=0;k<5;k++)fig(x-4+k*2,y+.4,z-.5+Math.abs(k-2)*.5,1.9+(k===2?.5:0),BRZ);plq('TEXAS AFRICAN AMERICAN HISTORY MEMORIAL',x,y+.8,z+3.7,4.4)}
 /* Great Walk gate, piers, iron fence along 11th Street, tilted with the street grid */
 {const Fs=247,fe=(e)=>Pw(e,Fs),post=(e)=>{const[x,z]=fe(e),y=Y(x,z);capTube(G,[x,y,z],[x,y+2.3,z],.05,.05,C(IRON),5);cyl(G,x,y+2.3,z,.1,0,.34,C(IRON),5);return[x,y,z]};
  let prev=null;const spans=[[-150,-7.5],[7.5,95]];for(const[a,b]of spans){const n=Math.ceil((b-a)/2.4);prev=null;for(let k=0;k<=n;k++){const p=post(lerp(a,b,k/n));if(prev)for(const h of[.45,1.85])capTube(G,[prev[0],prev[1]+h,prev[2]],[p[0],p[1]+h,p[2]],.04,.04,C(IRON),4);prev=p}}
  for(const e of[-7.5,7.5]){const[x,z]=fe(e),y=Y(x,z);box(G,x,y-.3,z,1.4,3.9,1.4,C('#a89a88'),R0);box(G,x,y+3.5,z,1.8,.4,1.8,C('#b4a591'),R0);cyl(G,x,y+3.9,z,.4,0,.7,C('#a89a88'),6)}
  for(const sg of[-1,1]){const[x,z]=fe(sg*7.5),[x2,z2]=Pw(sg*7.5,Fs-6.5),y=Y(x,z),y2=Y(x2,z2);for(const h of[.45,1.85])capTube(G,[x,y+h,z],[x2,y2+h,z2],.04,.04,C(IRON),4);for(let k=1;k<=6;k++){const q=k/6.5,vx=lerp(x,x2,q),vz=lerp(z,z2,q),vy=Y(vx,vz);capTube(G,[vx,vy,vz],[vx,vy+2.2,vz],.04,.04,C(IRON),4)}}/* gate leaves swung open */
  const[gx,gz]=fe(-2.5);plq('TEXAS STATE CAPITOL',gx,Y(gx,gz)+1.0,gz+1.2,3.2)}
 /* Extension: open-air rotunda and skylights on the north lawn */
 {const x0=-56.7,z0=1160.5,y=Y(x0,z0);for(let k=0;k<24;k++){const a=k/24*TAU;box(G,x0+Math.cos(a)*5.6,y-.2,z0+Math.sin(a)*5.6,2.4,1.2,.7,C('#a89a88'),a+Math.PI/2)}
  for(let k=0;k<40;k++){const a=k/40*TAU;box(G,x0+Math.cos(a)*5.0,y+1.05,z0+Math.sin(a)*5.0,.09,.5,.09,C(IRON))}
  cyl(G,x0,y+.04,z0,5,5,.04,C('#8b8479'),24);cyl(G,x0,y+.1,z0,3.3,3.3,.04,C('#cfc4ad'),24);
  for(let k=0;k<5;k++){const a=k/5*TAU+Math.PI/2,b=a+TAU/10,c2=a-TAU/10,p=(t,q)=>[x0+Math.cos(t)*q,y+.16,z0+Math.sin(t)*q];G.tri(p(0,0),p(a,2.6),p(b,1.1),UP,C(GOLD));G.tri(p(0,0),p(c2,1.1),p(a,2.6),UP,C(GOLD))}
  for(const t of[.1,.24,.76,.9]){const sx=lerp(-51.9,-61.5,t),sz=lerp(1145.7,1175.2,t),yy=Y(sx,sz),h=1.5,w=2.2,A=[sx-w,yy,sz-w],B=[sx+w,yy,sz-w],Cc=[sx+w,yy,sz+w],D=[sx-w,yy,sz+w],T0=[sx,yy+h,sz];box(G,sx,yy-.2,sz,w*2+.8,.5,w*2+.8,C('#a89a88'));for(const[p,q]of[[A,B],[B,Cc],[Cc,D],[D,A]]){GG.tri([p[0],yy+.3,p[2]],[q[0],yy+.3,q[2]],T0,[0,.7,0],C('#8cc3d9'));GG.tri([q[0],yy+.3,q[2]],[p[0],yy+.3,p[2]],T0,[0,.7,0],C('#8cc3d9'))}}}
 addG(G,mats.r);
 {const m=new T.Mesh(WK.build(),new T.MeshLambertMaterial({map:rep(canvas(128,128,(g2,w,h)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){g2.fillStyle=(i+j)%2?'#1d1c1b':'#ebe6da';g2.fillRect(i*32,j*32,32,32)}g2.strokeStyle='rgba(0,0,0,.25)';g2.strokeRect(0,0,w,h)}))}));m.receiveShadow=true;scene.add(m)}
 {const m=new T.Mesh(GG.build(),new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.62,side:T.DoubleSide}));scene.add(m)}
 /* doors for the loop: capAct() gives the prompt */
 {const dr=(e,s,label,k)=>{const[x,z]=Pw(e,s);CAPDOORS.push({x,z,label,k})};dr(0,46,'South entrance','S');dr(0,-49,'North entrance','N');CAPDOORS.push({x:-56.7,z:1160.5,label:'Capitol Extension, open-air rotunda','k':'X'})}
 capAct=()=>{if(ins)return null;for(const d of CAPDOORS)if(Math.hypot(d.x-me.x,d.z-me.z)<4)return['E  Go inside the Capitol',()=>enterCapitol(d.k)];return null};
 (window.__pins=window.__pins||[]).push({x:CX,z:CZ,s:'Texas Capitol',bg:'#8a3d2e',fg:'#ffffff'});
}}
